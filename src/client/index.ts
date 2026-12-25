/**
 * APP 中心 — DSH Desktop macOS client plugin entry point.
 *
 * Strictly gates on `document.documentElement.dataset.platform === 'darwin'`:
 * - Registers core App Center slots:
 *   1. `sidebar.panellist` (`id: 'app-center'`, `order: 20`)
 *   2. keyed `main` (`key: 'app-center'`)
 * - Dynamically registers/disposes DSH sidebar + embedded main slots for every
 *   App Center app where `hasMainView !== false` and `displayMode` is `'sidebar'`
 *   or `'both'` (`id/key: 'app-center-app:<appId>'`, `order: 30 + idx`), synced on
 *   startup and live via `dsh-app-center:apps-updated`.
 * - Provides `appCenterAskInterceptor` & `betterAskScope` so `dsh-better-ask-user`
 *   respects the live `pluginScopes.betterAsk` setting (`app-center-only` vs `all`)
 *   and yields via `next()` to official `ui-user-questions` for out-of-scope sessions.
 */
import React, { useSyncExternalStore } from 'react'
import { AppCenterPage } from './AppCenterPage'
import { EmbeddedAppView } from './EmbeddedAppView'
import { AppFallbackIcon, SidebarIcon } from './icons'
import { en, NS, zh } from './locale'
import {
  APPS_UPDATED_EVENT,
  PLUGIN_SCOPES_UPDATED_EVENT,
  callAppCenterRpc,
  getClientService,
  registerInjectedLayoutService,
  registerInjectedRemoteNamespace,
  resolveAppIconUrl,
  sidebarPanelIdForApp,
} from './rpc'
import {
  DEFAULT_PLUGIN_SCOPES,
  normalizePluginScopes,
  type AppCenterAskInterceptor,
  type AppSummary,
  type AskWaterfallHandler,
  type BetterAskScopeProvider,
  type BetterAskUserClientScopeService,
  type DshClientContext,
  type PendingNavIntent,
  type PluginScopes,
  type TranslateFn,
} from './types'

export const inject = ['slots', 'locale']

export function resolveRequestSessionId(
  ctx: DshClientContext,
  owner: unknown,
  request: Record<string, unknown>,
): string | undefined {
  if (typeof request.sessionId === 'string' && request.sessionId.length > 0) {
    return request.sessionId
  }
  const sessions = getClientService<DshClientContext['sessions']>(ctx, 'sessions')
  if (typeof sessions?.scopeOf === 'function') {
    const fromOwner = sessions.scopeOf(owner)
    if (fromOwner) return fromOwner
    if (request.agent !== undefined) {
      const fromAgent = sessions.scopeOf(request.agent)
      if (fromAgent) return fromAgent
    }
  }
  return undefined
}

export function createAskInterceptor(
  ctx: DshClientContext,
  shouldUseBetterAsk?: (sessionId: string, request?: unknown) => boolean,
): AppCenterAskInterceptor {
  const claimed = new Map<string, { count: number; handler?: AskWaterfallHandler }>()

  return {
    claims(sessionId: string): boolean {
      const entry = claimed.get(sessionId)
      return entry !== undefined && entry.count > 0
    },
    claim(sessionId: string, handler?: AskWaterfallHandler): () => void {
      const prev = claimed.get(sessionId)
      const count = (prev?.count ?? 0) + 1
      claimed.set(sessionId, { count, handler: handler ?? prev?.handler })
      let released = false
      return () => {
        if (released) return
        released = true
        const current = claimed.get(sessionId)
        if (!current) return
        if (current.count <= 1) {
          claimed.delete(sessionId)
        } else {
          claimed.set(sessionId, {
            count: current.count - 1,
            handler: current.handler === handler ? undefined : current.handler,
          })
        }
      }
    },
    release(sessionId: string): void {
      claimed.delete(sessionId)
    },
    async dispatch(
      owner: unknown,
      request: unknown,
      next: () => Promise<unknown>,
    ): Promise<unknown> {
      if (!request || typeof request !== 'object') {
        return next()
      }
      const sessionId = resolveRequestSessionId(ctx, owner, request as Record<string, unknown>)
      if (!sessionId) {
        return next()
      }
      const entry = claimed.get(sessionId)
      if (!entry || entry.count <= 0 || !entry.handler) {
        return next()
      }
      return entry.handler(owner, request, next)
    },
    shouldUseBetterAsk(sessionId: string, request?: unknown): boolean {
      if (shouldUseBetterAsk) {
        return shouldUseBetterAsk(sessionId, request)
      }
      return true
    },
  }
}

function isSidebarEligible(app: AppSummary): boolean {
  return app.hasMainView !== false && (app.displayMode === 'sidebar' || app.displayMode === 'both')
}

function renderDynamicSidebarIcon(
  getApp: () => AppSummary | undefined,
): React.ComponentType<{ size?: number | null }> {
  return function DynamicAppSidebarIcon(props: { size?: number | null }) {
    const edge = props?.size == null ? 18 : props.size
    const app = getApp()
    const iconUrl = resolveAppIconUrl(app)
    if (!iconUrl) {
      return React.createElement(AppFallbackIcon, { size: edge })
    }
    return React.createElement(
      'span',
      {
        style: {
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: `${edge}px`,
          height: `${edge}px`,
          borderRadius: '22%',
          overflow: 'hidden',
          flex: 'none',
        },
        'aria-hidden': 'true',
      },
      React.createElement('img', {
        src: iconUrl,
        alt: '',
        style: {
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
        },
      }),
    )
  }
}

export function apply(ctx: DshClientContext): void {
  if (typeof document === 'undefined' || document.documentElement.dataset.platform !== 'darwin') {
    return
  }

  ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'app-center: dictionaries')
  const t = ctx.locale.bind(NS)

  // Live reactive plugin scope state (drives `betterAskScope` without restart)
  let currentScopes: Required<PluginScopes> = { ...DEFAULT_PLUGIN_SCOPES }
  const knownAppCenterSessionIds = new Set<string>()
  const scopeListeners = new Set<() => void>()

  // Hide app-internal hidden-tag sessions cleanly from DSH's main chat sidebar
  const HIDDEN_SESSIONS_STYLE_ID = 'dsh-app-center-hidden-sessions'
  let lastHiddenKey = ''

  const applyHiddenSessionCss = (sessionIds: readonly string[]) => {
    if (typeof document === 'undefined' || !document.head) return
    const safeIds = sessionIds
      .filter((id): id is string => typeof id === 'string' && /^[a-zA-Z0-9._:-]+$/.test(id))
      .slice(0, 500)
    const nextKey = safeIds.join(',')
    if (nextKey === lastHiddenKey) return
    lastHiddenKey = nextKey

    let styleEl = document.getElementById(HIDDEN_SESSIONS_STYLE_ID) as HTMLStyleElement | null
    if (safeIds.length === 0) {
      styleEl?.remove()
      return
    }
    if (!styleEl) {
      styleEl = document.createElement('style')
      styleEl.id = HIDDEN_SESSIONS_STYLE_ID
      document.head.appendChild(styleEl)
    }
    const selectors = safeIds.flatMap((id) => [
      `aside [data-session-id="${id}"]`,
      `nav [data-session-id="${id}"]`,
      `[data-sidebar] [data-session-id="${id}"]`,
      `[class*="sidebar"] [data-session-id="${id}"]`,
      `[class*="Sidebar"] [data-session-id="${id}"]`,
      `[class*="session-list"] [data-session-id="${id}"]`,
      `[class*="SessionList"] [data-session-id="${id}"]`,
    ])
    styleEl.textContent = `${selectors.join(',\n')} { display: none !important; }`
  }

  const refreshHiddenSessions = async () => {
    try {
      const res = await callAppCenterRpc(ctx, 'listHiddenSessionIds', undefined)
      if (Array.isArray(res?.sessionIds)) {
        applyHiddenSessionCss(res.sessionIds)
      }
    } catch {
      // ignore when Host is unavailable
    }
  }

  ctx.effect(() => {
    return () => {
      if (typeof document !== 'undefined') {
        document.getElementById(HIDDEN_SESSIONS_STYLE_ID)?.remove()
      }
    }
  }, 'app-center: hidden sessions sidebar filter cleanup')

  const notifyScopeChanged = () => {
    for (const listener of scopeListeners) {
      try {
        listener()
      } catch {
        // ignore listener failure
      }
    }
    const betterAskScopeSvc = getClientService<BetterAskUserClientScopeService>(
      ctx,
      'betterAskUserScope',
    )
    try {
      betterAskScopeSvc?.refresh?.()
    } catch {
      // ignore if older service version
    }
  }

  const updatePluginScopes = (next: PluginScopes) => {
    const normalized = normalizePluginScopes(next)
    if (
      normalized.betterPtc === currentScopes.betterPtc
      && normalized.betterAsk === currentScopes.betterAsk
      && normalized.visualChat === currentScopes.visualChat
    ) {
      return
    }
    currentScopes = normalized
    notifyScopeChanged()
  }

  let askInterceptorRef: AppCenterAskInterceptor | null = null

  const isBetterAskInScope = (sessionId: string, request?: unknown): boolean => {
    if (currentScopes.betterAsk === 'all') return true
    if (askInterceptorRef?.claims(sessionId)) return true
    if (knownAppCenterSessionIds.has(sessionId)) return true
    if (request && typeof request === 'object') {
      const rec = request as Record<string, unknown>
      // Host dsh-better-ask-user attaches `better` only for in-scope agents
      if (rec.better !== undefined && rec.better !== null) return true
    }
    return false
  }

  const askInterceptor = createAskInterceptor(ctx, isBetterAskInScope)
  askInterceptorRef = askInterceptor

  const betterAskScopeProvider: BetterAskScopeProvider = {
    shouldHandle: isBetterAskInScope,
    isSessionInScope: isBetterAskInScope,
    subscribe(listener: () => void): () => void {
      scopeListeners.add(listener)
      return () => {
        scopeListeners.delete(listener)
      }
    },
  }

  ctx.effect(() => {
    const dispose = ctx.reflect?.provide?.('appCenterAskInterceptor', askInterceptor)
      ?? ctx.provide?.('appCenterAskInterceptor', askInterceptor)
    return () => {
      if (typeof dispose === 'function') dispose()
    }
  }, 'app-center: ask interceptor')

  ctx.effect(() => {
    const dispose = ctx.reflect?.provide?.('betterAskScope', betterAskScopeProvider)
      ?? ctx.provide?.('betterAskScope', betterAskScopeProvider)
    return () => {
      if (typeof dispose === 'function') dispose()
    }
  }, 'app-center: better ask scope')

  // Dynamic Sidebar & Embedded Main View Registry
  const latestAppsById = new Map<string, AppSummary>()
  const appStoreListeners = new Set<() => void>()
  const emitAppsStore = () => {
    for (const fn of appStoreListeners) {
      try {
        fn()
      } catch {
        // ignore
      }
    }
  }
  const subscribeAppsStore = (listener: () => void) => {
    appStoreListeners.add(listener)
    return () => {
      appStoreListeners.delete(listener)
    }
  }

  interface DynamicSlotEntry {
    sidebarSignature: string
    disposeSidebar: () => void
    disposeMain: () => void
  }

  const dynamicSlots = new Map<string, DynamicSlotEntry>()

  const disposeSlotEntry = (entry: DynamicSlotEntry) => {
    try {
      entry.disposeSidebar()
    } catch {
      // ignore
    }
    try {
      entry.disposeMain()
    } catch {
      // ignore
    }
  }

  const registerSidebarSlotForApp = (appId: string, order: number): (() => void) => {
    const panelId = sidebarPanelIdForApp(appId)
    const IconComp = renderDynamicSidebarIcon(() => latestAppsById.get(appId))
    return ctx.slots.inject('sidebar.panellist', () =>
      ctx.slots.register(
        {
          name: 'sidebar.panellist',
          id: panelId,
          order,
          label: () => latestAppsById.get(appId)?.name ?? appId,
          locale: NS,
        },
        IconComp,
      ),
    )
  }

  const registerMainSlotForApp = (appId: string): (() => void) => {
    const panelId = sidebarPanelIdForApp(appId)
    function EmbeddedPanel(props: { t?: TranslateFn }) {
      const currentApp = useSyncExternalStore(
        subscribeAppsStore,
        () => latestAppsById.get(appId),
      )
      if (!currentApp) return null
      return React.createElement(EmbeddedAppView, {
        ctx,
        t: props?.t ?? t,
        app: currentApp,
        onAppUpdated: (updated: AppSummary) => {
          latestAppsById.set(updated.id, updated)
          emitAppsStore()
        },
      })
    }
    return ctx.slots.inject('main', () =>
      ctx.slots.register(
        {
          name: 'main',
          key: panelId,
          locale: NS,
        },
        EmbeddedPanel,
      ),
    )
  }

  const syncSidebarApps = (apps: readonly AppSummary[]) => {
    const eligible = apps.filter(isSidebarEligible)
    const eligibleIds = new Set(eligible.map((a) => a.id))

    // Remove slots for apps no longer eligible (switched to app-only or deleted)
    for (const [id, entry] of dynamicSlots.entries()) {
      if (!eligibleIds.has(id)) {
        disposeSlotEntry(entry)
        dynamicSlots.delete(id)
        latestAppsById.delete(id)
      }
    }

    // Add or update eligible sidebar apps
    eligible.forEach((app, idx) => {
      latestAppsById.set(app.id, app)
      const order = 30 + idx
      const sidebarSignature = `${order}|${app.name}|${app.iconDataUrl ?? ''}|${app.iconSvg ?? ''}`
      const existing = dynamicSlots.get(app.id)

      if (!existing) {
        const disposeSidebar = registerSidebarSlotForApp(app.id, order)
        const disposeMain = registerMainSlotForApp(app.id)
        dynamicSlots.set(app.id, { sidebarSignature, disposeSidebar, disposeMain })
      } else if (existing.sidebarSignature !== sidebarSignature) {
        // Re-register ONLY sidebar.panellist so name/icon/order update live without reloading iframe!
        try {
          existing.disposeSidebar()
        } catch {
          // ignore
        }
        existing.disposeSidebar = registerSidebarSlotForApp(app.id, order)
        existing.sidebarSignature = sidebarSignature
      }
    })

    emitAppsStore()
  }

  // Dispose all dynamic slots cleanly when plugin unloads
  ctx.effect(() => {
    return () => {
      for (const entry of dynamicSlots.values()) {
        disposeSlotEntry(entry)
      }
      dynamicSlots.clear()
      latestAppsById.clear()
    }
  }, 'app-center: dynamic sidebar slots')

  // Listen to live app list & plugin scope updates from AppCenterPage / SettingsView / Onboarding
  ctx.effect(() => {
    if (typeof window === 'undefined') return undefined
    const onAppsUpdated = (ev: Event) => {
      const detail = (ev as CustomEvent<{ apps?: AppSummary[] }>).detail
      if (Array.isArray(detail?.apps)) {
        syncSidebarApps(detail.apps)
      }
      void refreshHiddenSessions()
    }
    const onScopesUpdated = (ev: Event) => {
      const detail = (ev as CustomEvent<{ pluginScopes?: PluginScopes }>).detail
      if (detail?.pluginScopes) {
        updatePluginScopes(detail.pluginScopes)
      }
    }
    window.addEventListener(APPS_UPDATED_EVENT, onAppsUpdated)
    window.addEventListener(PLUGIN_SCOPES_UPDATED_EVENT, onScopesUpdated)
    return () => {
      window.removeEventListener(APPS_UPDATED_EVENT, onAppsUpdated)
      window.removeEventListener(PLUGIN_SCOPES_UPDATED_EVENT, onScopesUpdated)
    }
  }, 'app-center: live sidebar & scope sync listeners')

  // Initial startup hydration of sidebar apps + pluginScopes (even before user opens App Center)
  const hydrateInitialState = async () => {
    try {
      const state = await callAppCenterRpc(ctx, 'getState', undefined)
      if (Array.isArray(state.apps)) {
        syncSidebarApps(state.apps)
      }
      if (Array.isArray(state.activeBuilds)) {
        for (const b of state.activeBuilds) {
          if (b.sessionId) knownAppCenterSessionIds.add(b.sessionId)
        }
      }
      if (state.pluginScopes) {
        updatePluginScopes(state.pluginScopes)
      }
      await refreshHiddenSessions()
    } catch {
      // ignore if host connection is still initializing
    }
  }

  ctx.effect(() => {
    let disposed = false
    const run = async () => {
      if (disposed) return
      await hydrateInitialState()
    }
    void run()
    const retryTimer = typeof window !== 'undefined'
      ? window.setTimeout(() => {
          if (!disposed && dynamicSlots.size === 0) void run()
        }, 1800)
      : undefined
    return () => {
      disposed = true
      if (retryTimer !== undefined) window.clearTimeout(retryTimer)
    }
  }, 'app-center: initial sidebar & scope hydration')

  // Register waterfall listener at plugin load time (and automatically wait for
  // `remote` via `ctx.inject(['remote'], ...)` when available so late-loaded
  // remotes are caught without violating Cordis 4 strict-inject rules).
  const attachRemoteWaterfall = (targetCtx: DshClientContext): (() => void) | undefined => {
    const remote = getClientService<DshClientContext['remote']>(targetCtx, 'remote')
    if (typeof remote?.$on !== 'function') return undefined
    const dispose = remote.$on(
      'user-questions/request',
      function (this: unknown, request: unknown, next: () => Promise<unknown>) {
        return askInterceptor.dispatch(this, request, next)
      },
    )
    return typeof dispose === 'function' ? dispose : undefined
  }

  let layoutService: { selectPanel?: (panelId: string | null) => void } | null = null

  if (typeof ctx.inject === 'function') {
    ctx.inject(['remote'], (remoteCtx) => {
      remoteCtx.effect(() => attachRemoteWaterfall(remoteCtx), 'app-center: visual ask waterfall')
    })
    ctx.inject(['remote.session'], (sessionRemoteCtx) => {
      const sessionRemote = getClientService(sessionRemoteCtx, 'remote.session')
      if (sessionRemote !== undefined) {
        sessionRemoteCtx.effect(
          () => registerInjectedRemoteNamespace(ctx, 'session', sessionRemote),
          'app-center: session remote capture',
        )
      }
    })
    ctx.inject(['remote.speech'], (speechRemoteCtx) => {
      const speechRemote = getClientService(speechRemoteCtx, 'remote.speech')
      if (speechRemote !== undefined) {
        speechRemoteCtx.effect(
          () => registerInjectedRemoteNamespace(ctx, 'speech', speechRemote),
          'app-center: speech remote capture',
        )
      }
    })
    ctx.inject(['layout'], (layoutCtx) => {
      const svc = getClientService<{ selectPanel?: (panelId: string | null) => void }>(layoutCtx, 'layout')
      if (svc) {
        layoutCtx.effect(() => {
          layoutService = svc
          const disposeReg = registerInjectedLayoutService(ctx, svc)
          return () => {
            disposeReg()
            if (layoutService === svc) layoutService = null
          }
        }, 'app-center: layout service capture')
      }
    })
    ctx.inject(['betterAskUserScope'], (scopeCtx) => {
      const svc = getClientService<BetterAskUserClientScopeService>(scopeCtx, 'betterAskUserScope')
      if (typeof svc?.setSessionScopeFilter === 'function') {
        scopeCtx.effect(() => {
          svc.setSessionScopeFilter?.((sessionId, request) => isBetterAskInScope(sessionId, request))
          return () => {
            svc.setSessionScopeFilter?.(null)
          }
        }, 'app-center: betterAskUserScope bridge')
      }
    })
  } else {
    ctx.effect(() => attachRemoteWaterfall(ctx), 'app-center: visual ask waterfall')
  }

  // Global cross-window navigation bridge (external APP / Swift build panel -> DSH APP Center)
  ctx.effect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return undefined
    let checking = false
    let disposed = false
    const checkPendingNav = async () => {
      if (checking || disposed) return
      checking = true
      try {
        const state = await callAppCenterRpc(ctx, 'getState', undefined)
        if (Array.isArray(state.apps)) {
          syncSidebarApps(state.apps)
        }
        if (Array.isArray(state.activeBuilds)) {
          for (const b of state.activeBuilds) {
            if (b.sessionId) knownAppCenterSessionIds.add(b.sessionId)
          }
        }
        if (state.pluginScopes) {
          updatePluginScopes(state.pluginScopes)
        }
        void refreshHiddenSessions()
        const nav: PendingNavIntent | null | undefined = state.pendingNav
        if (!nav || typeof nav.view !== 'string' || disposed) return
        const layout = layoutService ?? getClientService<{ selectPanel?: (panelId: string | null) => void }>(ctx, 'layout')
        try {
          layout?.selectPanel?.('app-center')
        } catch {
          // ignore if main panel not yet registered
        }
        window.dispatchEvent(new CustomEvent('dsh-app-center:pending-nav', { detail: nav }))
      } catch {
        // ignore transient RPC unavailability
      } finally {
        checking = false
      }
    }
    const onFocus = () => {
      void checkPendingNav()
    }
    const onVisibility = () => {
      if (!document.hidden) void checkPendingNav()
    }
    window.addEventListener('focus', onFocus)
    document.addEventListener('visibilitychange', onVisibility)
    const timer = window.setInterval(() => {
      if (!document.hidden) void checkPendingNav()
    }, 3000)
    return () => {
      disposed = true
      window.removeEventListener('focus', onFocus)
      document.removeEventListener('visibilitychange', onVisibility)
      window.clearInterval(timer)
    }
  }, 'app-center: cross-window navigation')

  ctx.slots.inject('sidebar.panellist', () =>
    ctx.slots.register(
      {
        name: 'sidebar.panellist',
        id: 'app-center',
        order: 20,
        label: () => t('panel'),
        locale: NS,
      },
      SidebarIcon,
    ),
  )

  function MainPanel(props: { t?: TranslateFn }) {
    return React.createElement(AppCenterPage, {
      ctx,
      t: props?.t ?? t,
      askInterceptor,
    })
  }

  ctx.slots.inject('main', () =>
    ctx.slots.register(
      {
        name: 'main',
        key: 'app-center',
        locale: NS,
      },
      MainPanel,
    ),
  )
}
