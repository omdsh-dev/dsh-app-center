/**
 * APP 中心 — DSH Desktop macOS client plugin entry point.
 *
 * Full official DSH Cordis + `dsh-client-ui-slots` + `dsh-client-store` + Typert Remote architecture:
 * - Strictly gates on `document.documentElement.dataset.platform === 'darwin'`.
 * - Mounts `TYPERT_REMOTE` via `ctx.remote.$mount(TYPERT_REMOTE)` so `remote:appCenterApps`,
 *   `remote:appCenterBuilds`, `remote:appCenterHelper`, and `remote:appCenterSettings` are live
 *   Cordis services and dynamically discoverable via `ctx.typert.remotes`.
 * - Owns a reactive `@deepseek-ai/dsh-client-store` (`defineStore`) updated live via the Host
 *   Typert push stream `appCenterSettings/watchEvents(signal)` (ZERO 3s polling & ZERO
 *   `window.CustomEvent` DOM event bus hacks!).
 * - Registers:
 *   1. Component Factory `'app-center.embedded-app'` (`ctx.slots.registerFactory`)
 *   2. `sidebar.panellist` (`id: 'app-center'`, `order: 20`)
 *   3. `main` (`key: 'app-center'`, `store`, `locale: 'app-center'`, `children`, `inject`)
 *   4. `plugins.row.config` (`key: 'dsh-app-center#app-center'`, `SettingsRowEntry`)
 *   5. Dynamic `sidebar.panellist` + `main` (`app-center-app:<id>`) slots rendering
 *      `renderFactorySlot('app-center.embedded-app', ...)`
 * - Provides typed client Cordis services: `ctx.appCenterClient`, `appCenterAskInterceptor`,
 *   and `betterAskScope`.
 */
import React, { useSyncExternalStore } from 'react'
import type { PropsRenderFactories } from '@deepseek-ai/dsh-client-ui-slots/client'
import { TYPERT_REMOTE } from '../shared/typert'
import { AppBundleConfigEntry } from './app-plugin-client'
import { AppCenterPage } from './AppCenterPage'
import {
  APP_CENTER_MAIN_CHILDREN,
  type AppBundleConfigInjected,
  type AppCenterClientService,
  type AppCenterMainInjected,
  type AppPluginBundleRegistration,
  type EmbeddedAppFactoryProps,
  type EmbeddedAppInjected,
  type SettingsRowInjected,
} from './contract/slots'
import { EmbeddedAppView } from './EmbeddedAppView'
import { AppFallbackIcon, SidebarIcon } from './icons'
import { en, NS, zh } from './locale'
import {
  createAppCenterApi,
  createModelBridge,
  createSessionBridge,
  createSpeechBridge,
  getClientService,
  isUserMode,
  openWatchEventsStream,
  readStoredMode,
  readStoredOnboardingVersion,
  registerInjectedLayoutService,
  registerInjectedRemoteNamespace,
  resolveAppIconUrl,
  selectDshPanel,
  sidebarPanelIdForApp,
  writeStoredMode,
  writeStoredOnboardingVersion,
} from './rpc'
import { SettingsRowEntry } from './SettingsRowEntry'
import { createAppCenterStore } from './store'
import {
  DEFAULT_PLUGIN_SCOPES,
  normalizePluginScopes,
  type AppCenterAskInterceptor,
  type AppCenterStreamEvent,
  type AppSummary,
  type AskWaterfallHandler,
  type BetterAskScopeProvider,
  type BetterAskUserClientScopeService,
  type DshClientContext,
  type PendingNavIntent,
  type PluginScopeMode,
  type PluginScopes,
  type TranslateFn,
  type UserMode,
} from './types'

export type {
  AppBundleConfigInjected,
  AppBundleConfigProps,
  AppCenterApi,
  AppCenterChildSlotKey,
  AppCenterClientService,
  AppCenterMainInjected,
  AppCenterMainSlotProps,
  AppCenterRenderFactorySlot,
  AppCenterRenderSlot,
  AppPluginBundleRegistration,
  BetterAskEmbeddedPanelProps,
  EmbeddedAppFactoryProps,
  EmbeddedAppInjected,
  SettingsRowConfigProps,
  SettingsRowInjected,
} from './contract/slots'
export type {
  AppCenterNotice,
  AppCenterPageView,
  AppCenterStoreActions,
  AppCenterStoreHandle,
  AppCenterStoreInstance,
  AppCenterStoreState,
} from './store'
export type { AppCenterLocaleKey, LocaleKey } from './locale'

export const inject = ['slots', 'locale']

const APP_CENTER_REMOTE_NAMESPACES = [
  'appCenterApps',
  'appCenterCapabilities',
  'appCenterBuilds',
  'appCenterHelper',
  'appCenterSettings',
] as const

interface DshWorkspacesClientService {
  readonly list?: {
    getSnapshot(): {
      phase?: string
      archivedSessionIds?: readonly string[]
    }
    subscribe(listener: () => void): () => void
  }
  archiveSession?(sessionId: string): Promise<void>
}

interface DshSessionsClientListSnapshot {
  phase?: string
  byId?: Record<string, { id: string; running?: boolean; title?: string; cwd?: string }>
}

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

  // 1. Reactive dsh-client-store owning all synced backend + UI state
  const appCenterStore = createAppCenterStore({
    initialMode: readStoredMode(),
    initialOnboardingVersion: readStoredOnboardingVersion(),
  })
  const store = appCenterStore.instance

  // Track known App Center build session IDs & Better Ask scope listeners
  const knownAppCenterSessionIds = new Set<string>()
  const scopeListeners = new Set<() => void>()
  let lastScopes: Required<PluginScopes> = { ...DEFAULT_PLUGIN_SCOPES }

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

  // Hide app-internal hidden-tag sessions cleanly from DSH's main chat sidebar:
  // 1) Primary (DSH 0.4.0-rc.1+): sync hidden runtime session IDs into DSH's official
  //    `workspaces.archiveSession(id)` registry-global archive set, which natively excludes them
  //    from grouped workspace trees (`未分组`), flat lists, and sidebar search without affecting
  //    live session execution or delegated (`hidden: false`) sessions.
  // 2) Legacy/fallback CSS: hide DOM elements carrying session ID attributes if present.
  const HIDDEN_SESSIONS_STYLE_ID = 'dsh-app-center-hidden-sessions'
  let lastHiddenKey = ''
  let workspacesServiceRef: DshWorkspacesClientService | undefined
  let sessionsServiceRef: DshClientContext['sessions'] | undefined
  const archivingInFlight = new Set<string>()
  const archiveSkipped = new Set<string>()
  const archiveRetries = new Map<string, number>()

  const syncHiddenSessionsWithWorkspaces = () => {
    const ws = workspacesServiceRef ?? getClientService<DshWorkspacesClientService>(ctx, 'workspaces')
    if (!ws || typeof ws.archiveSession !== 'function') return

    const wsSnap = ws.list?.getSnapshot?.()
    if (wsSnap?.phase !== undefined && wsSnap.phase !== 'ready') return
    const archivedSet = new Set(wsSnap?.archivedSessionIds ?? [])

    const sess = sessionsServiceRef ?? getClientService<DshClientContext['sessions']>(ctx, 'sessions')
    const sessSnap = sess?.list?.getSnapshot?.() as DshSessionsClientListSnapshot | undefined
    if (sessSnap?.phase !== undefined && sessSnap.phase !== 'ready') return
    const knownById = sessSnap?.byId

    const hiddenIds = store.getSnapshot().hiddenSessionIds
    if (!Array.isArray(hiddenIds) || hiddenIds.length === 0) return

    const activeHiddenSet = new Set(hiddenIds)
    for (const id of archiveSkipped) {
      if (!activeHiddenSet.has(id)) archiveSkipped.delete(id)
    }
    for (const id of archiveRetries.keys()) {
      if (!activeHiddenSet.has(id)) archiveRetries.delete(id)
    }

    for (const rawId of hiddenIds) {
      if (typeof rawId !== 'string' || rawId.length === 0) continue
      if (archivedSet.has(rawId) || archivingInFlight.has(rawId) || archiveSkipped.has(rawId)) {
        continue
      }
      // Only archive sessions currently known to DSH's session list so stale/deleted IDs
      // in app-sessions.json do not trigger unknown-session RPC loops.
      if (knownById && !Object.prototype.hasOwnProperty.call(knownById, rawId)) {
        continue
      }

      archivingInFlight.add(rawId)
      void ws
        .archiveSession(rawId)
        .then(() => {
          archiveRetries.delete(rawId)
        })
        .catch((err) => {
          const msg = err instanceof Error ? err.message : String(err ?? '')
          const retries = (archiveRetries.get(rawId) ?? 0) + 1
          archiveRetries.set(rawId, retries)
          if (/unknown session|no such session|not.?found/i.test(msg) || retries >= 3) {
            archiveSkipped.add(rawId)
          }
        })
        .finally(() => {
          archivingInFlight.delete(rawId)
        })
    }
  }

  const applyHiddenSessionCss = (sessionIds: readonly string[]) => {
    syncHiddenSessionsWithWorkspaces()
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
      `[role="tree"] [role="treeitem"][data-session-id="${id}"]`,
      `[role="tree"] [role="treeitem"][data-key="${id}"]`,
      `[role="tree"] [role="treeitem"][data-node-id="${id}"]`,
    ])
    styleEl.textContent = `${selectors.join(',\n')} { display: none !important; }`
  }

  ctx.effect(() => {
    return () => {
      if (typeof document !== 'undefined') {
        document.getElementById(HIDDEN_SESSIONS_STYLE_ID)?.remove()
      }
    }
  }, 'app-center: hidden sessions sidebar filter cleanup')

  let askInterceptorRef: AppCenterAskInterceptor | null = null

  const isBetterAskInScope = (sessionId: string, request?: unknown): boolean => {
    const scopes = store.getSnapshot().pluginScopes
    if (scopes.betterAsk === 'all') return true
    if (askInterceptorRef?.claims(sessionId)) return true
    if (knownAppCenterSessionIds.has(sessionId)) return true
    if (request && typeof request === 'object') {
      const rec = request as Record<string, unknown>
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

  // Forward-declared refresh helper wired into AppCenterApi
  let refreshStateImpl: (silent?: boolean) => Promise<void> = async () => {}

  // Item 6c: Reliable panel switch into 'app-center' even if layout service injects slightly later
  let pendingAppCenterPanelFocus = false
  const ensureAppCenterPanelSelected = (): boolean => {
    if (selectDshPanel(ctx, 'app-center')) {
      pendingAppCenterPanelFocus = false
      return true
    }
    pendingAppCenterPanelFocus = true
    window.setTimeout(() => {
      if (pendingAppCenterPanelFocus && selectDshPanel(ctx, 'app-center')) {
        pendingAppCenterPanelFocus = false
      }
    }, 80)
    window.setTimeout(() => {
      if (pendingAppCenterPanelFocus && selectDshPanel(ctx, 'app-center')) {
        pendingAppCenterPanelFocus = false
      }
    }, 260)
    return false
  }

  const navigateToView = (nav: PendingNavIntent) => {
    store.actions.setPendingNav(nav)
    ensureAppCenterPanelSelected()
  }

  const openOnboarding = () => {
    const snap = store.getSnapshot()
    if (snap.mode !== null && snap.onboardingCompletedVersion >= snap.currentOnboardingVersion) {
      store.actions.setReopenedOnboarding(true)
    }
    ensureAppCenterPanelSelected()
  }

  const isOnboardingRequired = (): boolean => {
    const snap = store.getSnapshot()
    if (!snap.hydrated) return false
    return snap.mode === null || snap.onboardingCompletedVersion < snap.currentOnboardingVersion
  }

  const api = createAppCenterApi(ctx, {
    navigateToView,
    openOnboarding,
    refreshState: (silent = false) => refreshStateImpl(silent),
  })
  const speechBridge = createSpeechBridge(ctx)
  const modelBridge = createModelBridge(ctx, api)
  const sessionBridge = createSessionBridge(ctx, askInterceptor)

  const embeddedAppInjected: EmbeddedAppInjected = {
    api,
    speechBridge,
    sessionBridge,
    getOnboardingRequired: isOnboardingRequired,
    subscribeStore: (listener: () => void) => store.subscribe(listener),
  }

  // 2. Register Component Factory `'app-center.embedded-app'` (embeddable by dynamic panels & 3rd parties)
  function EmbeddedAppFactoryComponent(props: EmbeddedAppFactoryProps) {
    const boundT: TranslateFn = (key, params) =>
      props.t(key as keyof typeof zh, params)
    return React.createElement(EmbeddedAppView, {
      api: props.api,
      speechBridge: props.speechBridge,
      sessionBridge: props.sessionBridge,
      getOnboardingRequired: props.getOnboardingRequired,
      subscribeStore: props.subscribeStore,
      t: boundT,
      app: props.app,
      onAppUpdated: props.onAppUpdated,
      renderSlot: props.renderSlot,
    })
  }

  if (typeof ctx.slots.registerFactory === 'function') {
    ctx.effect(
      () =>
        ctx.slots.registerFactory?.(
          {
            name: 'app-center.embedded-app',
            scope: 'root',
            locale: NS,
            children: {
              'app-center.embedded.toolbar': { kind: 'list', scope: 'root' },
            },
            inject: () => embeddedAppInjected,
          },
          EmbeddedAppFactoryComponent,
        ),
      'app-center: embedded-app component factory',
    )
  }

  // 3. Dynamic Sidebar & Embedded Main View Registry (driven reactively by store.apps)
  interface DynamicSlotEntry {
    sidebarSignature: string
    disposeSidebar: () => void
    disposeMain: () => void
  }
  const dynamicSlots = new Map<string, DynamicSlotEntry>()

  const getAppById = (appId: string): AppSummary | undefined =>
    store.getSnapshot().apps.find((a) => a.id === appId)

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
    const IconComp = renderDynamicSidebarIcon(() => getAppById(appId))
    return ctx.slots.inject('sidebar.panellist', () =>
      ctx.slots.register(
        {
          name: 'sidebar.panellist',
          id: panelId,
          order,
          label: () => getAppById(appId)?.name ?? appId,
          locale: NS,
        },
        IconComp,
      ),
    )
  }

  const registerMainSlotForApp = (appId: string): (() => void) => {
    const panelId = sidebarPanelIdForApp(appId)
    function DynamicEmbeddedMainPanel(
      props: Partial<PropsRenderFactories> & { t?: TranslateFn },
    ) {
      const currentApp = useSyncExternalStore(
        (listener) => store.subscribe(listener),
        () => getAppById(appId),
      )
      if (!currentApp) return null
      const onAppUpdated = (updated: AppSummary) => {
        store.actions.upsertApp(updated)
      }
      const directFallback = React.createElement(EmbeddedAppView, {
        api,
        speechBridge,
        sessionBridge,
        getOnboardingRequired: isOnboardingRequired,
        subscribeStore: (listener: () => void) => store.subscribe(listener),
        t: props?.t ?? t,
        app: currentApp,
        onAppUpdated,
      })
      if (typeof props?.renderFactorySlot === 'function') {
        return props.renderFactorySlot(
          'app-center.embedded-app',
          { app: currentApp, onAppUpdated },
          { fallback: directFallback },
        )
      }
      return directFallback
    }
    return ctx.slots.inject('main', () =>
      ctx.slots.register(
        {
          name: 'main',
          key: panelId,
          locale: NS,
        },
        DynamicEmbeddedMainPanel,
      ),
    )
  }

  const syncSidebarApps = (apps: readonly AppSummary[]) => {
    const eligible = apps.filter(isSidebarEligible)
    const eligibleIds = new Set(eligible.map((a) => a.id))

    for (const [id, entry] of dynamicSlots.entries()) {
      if (!eligibleIds.has(id)) {
        disposeSlotEntry(entry)
        dynamicSlots.delete(id)
      }
    }

    eligible.forEach((app, idx) => {
      const order = 30 + idx
      const sidebarSignature = `${order}|${app.name}|${app.iconDataUrl ?? ''}|${app.iconSvg ?? ''}`
      const existing = dynamicSlots.get(app.id)

      if (!existing) {
        const disposeSidebar = registerSidebarSlotForApp(app.id, order)
        const disposeMain = registerMainSlotForApp(app.id)
        dynamicSlots.set(app.id, { sidebarSignature, disposeSidebar, disposeMain })
      } else if (existing.sidebarSignature !== sidebarSignature) {
        try {
          existing.disposeSidebar()
        } catch {
          // ignore
        }
        existing.disposeSidebar = registerSidebarSlotForApp(app.id, order)
        existing.sidebarSignature = sidebarSignature
      }
    })
  }

  ctx.effect(() => {
    return () => {
      for (const entry of dynamicSlots.values()) {
        disposeSlotEntry(entry)
      }
      dynamicSlots.clear()
    }
  }, 'app-center: dynamic sidebar slots')

  // 3b. Deduplicated per-APP `plugins.bundle.config` registry (native DSH Plugin Settings tab)
  interface BundleConfigSlotEntry {
    appId: string
    title?: string
    fromStore: boolean
    externalRefs: number
    dispose: () => void
  }
  const bundleConfigSlots = new Map<string, BundleConfigSlotEntry>()

  const openAppSmartFromBundleConfig = (target: AppSummary) => {
    if (target.displayMode === 'floating') {
      void api.openAppFloating({ appId: target.id }).catch(() => {})
    } else if (isSidebarEligible(target)) {
      selectDshPanel(ctx, sidebarPanelIdForApp(target.id))
    } else {
      void api.launchApp(target.id).catch(() => {})
    }
  }

  const ensureBundleConfigRegistered = (
    packageName: string,
    appId: string,
    title?: string,
  ): BundleConfigSlotEntry => {
    const existing = bundleConfigSlots.get(packageName)
    if (existing) {
      if (appId) existing.appId = appId
      if (title) existing.title = title
      return existing
    }
    const dispose = ctx.slots.inject('plugins.bundle.config', () =>
      ctx.slots.register(
        {
          name: 'plugins.bundle.config',
          key: packageName,
          store: appCenterStore.handle,
          locale: NS,
          inject: (): AppBundleConfigInjected => ({
            api,
            appId,
            packageName,
            title,
            openAppDetail: (targetAppId: string) => {
              store.actions.setView({ kind: 'detail', appId: targetAppId })
              ensureAppCenterPanelSelected()
            },
            openApp: openAppSmartFromBundleConfig,
            openUpgradeBuildSession: (targetAppId: string, targetAppName: string, sessionId: string) => {
              store.actions.setView({
                kind: 'create',
                appId: targetAppId,
                appName: targetAppName,
                sessionId,
              })
              ensureAppCenterPanelSelected()
            },
          }),
        },
        AppBundleConfigEntry,
      ),
    )
    const entry: BundleConfigSlotEntry = {
      appId,
      title,
      fromStore: false,
      externalRefs: 0,
      dispose,
    }
    bundleConfigSlots.set(packageName, entry)
    return entry
  }

  const syncAppBundleConfigs = (apps: readonly AppSummary[]) => {
    const activePackageNames = new Set<string>()
    for (const app of apps) {
      if (app.source?.kind !== 'npm') continue
      const pkgName = typeof app.packageName === 'string' ? app.packageName.trim() : ''
      if (!pkgName || pkgName === 'dsh-app-center') continue
      activePackageNames.add(pkgName)
      const entry = ensureBundleConfigRegistered(pkgName, app.id, app.name)
      entry.fromStore = true
    }

    for (const [pkgName, entry] of bundleConfigSlots.entries()) {
      if (!activePackageNames.has(pkgName)) {
        entry.fromStore = false
        if (entry.externalRefs <= 0) {
          try {
            entry.dispose()
          } catch {
            // ignore
          }
          bundleConfigSlots.delete(pkgName)
        }
      }
    }
  }

  const registerAppPluginBundleConfig = (options: AppPluginBundleRegistration): (() => void) => {
    const pkgName = typeof options?.packageName === 'string' ? options.packageName.trim() : ''
    if (!pkgName || pkgName === 'dsh-app-center') return () => {}
    const entry = ensureBundleConfigRegistered(pkgName, options.appId, options.title)
    entry.externalRefs += 1
    let disposed = false
    return () => {
      if (disposed) return
      disposed = true
      const current = bundleConfigSlots.get(pkgName)
      if (!current) return
      current.externalRefs = Math.max(0, current.externalRefs - 1)
      if (!current.fromStore && current.externalRefs <= 0) {
        try {
          current.dispose()
        } catch {
          // ignore
        }
        bundleConfigSlots.delete(pkgName)
      }
    }
  }

  ctx.effect(() => {
    return () => {
      for (const entry of bundleConfigSlots.values()) {
        try {
          entry.dispose()
        } catch {
          // ignore
        }
      }
      bundleConfigSlots.clear()
    }
  }, 'app-center: dynamic app bundle config slots')

  // Reactive store subscriber driving dynamic sidebar slots, bundle configs, Better Ask scope, and hidden session CSS
  ctx.effect(() => {
    let lastAppsRef = store.getSnapshot().apps
    let lastHiddenRef = store.getSnapshot().hiddenSessionIds
    return store.subscribe(() => {
      const snap = store.getSnapshot()
      if (snap.apps !== lastAppsRef) {
        lastAppsRef = snap.apps
        syncSidebarApps(snap.apps)
        syncAppBundleConfigs(snap.apps)
      }
      for (const b of snap.activeBuilds) {
        if (b.sessionId) knownAppCenterSessionIds.add(b.sessionId)
      }
      for (const hs of snap.hubSessions) {
        if (hs.id) knownAppCenterSessionIds.add(hs.id)
      }
      if (
        snap.pluginScopes.betterPtc !== lastScopes.betterPtc
        || snap.pluginScopes.betterAsk !== lastScopes.betterAsk
        || snap.pluginScopes.visualChat !== lastScopes.visualChat
      ) {
        lastScopes = snap.pluginScopes
        notifyScopeChanged()
      }
      if (snap.hiddenSessionIds !== lastHiddenRef) {
        lastHiddenRef = snap.hiddenSessionIds
        applyHiddenSessionCss(snap.hiddenSessionIds)
      }
    })
  }, 'app-center: reactive store side effects')

  // 4. Full state hydration via Typert Remote (`appCenterSettings/getState` + `appCenterBuilds/listHiddenSessionIds`)
  refreshStateImpl = async (silent = false) => {
    if (!silent) store.actions.setLoading(true)
    try {
      const state = await api.getState()
      store.actions.applyFullState(state)

      // Sync onboarding version with localStorage
      const hostCompletedVer =
        typeof state.onboardingCompletedVersion === 'number' && state.onboardingCompletedVersion >= 0
          ? state.onboardingCompletedVersion
          : 0
      const localCompletedVer = readStoredOnboardingVersion()
      if (hostCompletedVer > 0) {
        if (localCompletedVer !== hostCompletedVer) {
          writeStoredOnboardingVersion(hostCompletedVer)
        }
      } else if (hostCompletedVer === 0 && localCompletedVer > 0) {
        writeStoredOnboardingVersion(0)
      }

      // Sync user mode between client localStorage and Host state cleanly
      const localMode = readStoredMode()
      if (localMode === null && isUserMode(state.mode)) {
        writeStoredMode(state.mode)
        store.actions.setMode(state.mode)
      } else if (localMode !== null && state.mode !== localMode) {
        store.actions.setMode(localMode)
        void api.setMode(localMode).catch(() => {})
      }

      if (state.pendingNav && typeof state.pendingNav.view === 'string') {
        ensureAppCenterPanelSelected()
      }

      const [hiddenRes, catalogRes] = await Promise.all([
        api.listHiddenSessionIds().catch(() => null),
        api.listCapabilityCatalog({ includeDisabled: true }).catch(() => null),
      ])
      if (Array.isArray(hiddenRes?.sessionIds)) {
        store.actions.setHiddenSessionIds(hiddenRes.sessionIds)
      }
      if (Array.isArray(catalogRes?.apps)) {
        store.actions.setCapabilityCatalog(catalogRes.apps)
      }
    } catch {
      // Non-fatal while Host connection or remotes are initializing
    } finally {
      if (!silent) store.actions.setLoading(false)
    }
  }

  // 5. Handle live Typert stream events from `appCenterSettings/watchEvents(signal)`
  const handleStreamEvent = async (event: AppCenterStreamEvent) => {
    if (!event || typeof event !== 'object') return
    switch (event.type) {
      case 'apps-changed': {
        const [appsRes, builtinsRes, capsRes, catalogRes] = await Promise.all([
          api.listApps().catch(() => null),
          api.listBuiltinApps().catch(() => null),
          api.listCapabilities({ includeDisabled: true }).catch(() => null),
          api.listCapabilityCatalog({ includeDisabled: true }).catch(() => null),
        ])
        if (appsRes && Array.isArray(appsRes.apps)) {
          store.actions.setApps(appsRes.apps)
        }
        if (builtinsRes && Array.isArray(builtinsRes.builtins)) {
          store.actions.setBuiltinApps(builtinsRes.builtins)
        }
        if (capsRes && Array.isArray(capsRes.capabilities)) {
          store.actions.setExposedCapabilities(capsRes.capabilities)
        }
        if (catalogRes && Array.isArray(catalogRes.apps)) {
          store.actions.setCapabilityCatalog(catalogRes.apps)
        }
        break
      }
      case 'plugin-scopes-changed': {
        store.actions.setPluginScopes(normalizePluginScopes(event.pluginScopes))
        break
      }
      case 'hidden-sessions-changed': {
        if (Array.isArray(event.sessionIds)) {
          store.actions.setHiddenSessionIds(event.sessionIds)
        }
        break
      }
      case 'pending-nav': {
        if (event.nav && typeof event.nav.view === 'string') {
          store.actions.setPendingNav(event.nav)
          ensureAppCenterPanelSelected()
        }
        break
      }
      case 'approvals-changed': {
        if (Array.isArray(event.pendingApprovals)) {
          store.actions.setPendingApprovals(event.pendingApprovals)
        }
        break
      }
      case 'hotkeys-changed': {
        store.actions.setHotkeys(event.hotkeys ?? [], event.conflicts ?? [])
        break
      }
      case 'capabilities-changed': {
        if (Array.isArray(event.capabilities)) {
          store.actions.setExposedCapabilities(event.capabilities)
        }
        const catalogRes = await api.listCapabilityCatalog({ includeDisabled: true }).catch(() => null)
        if (catalogRes && Array.isArray(catalogRes.apps)) {
          store.actions.setCapabilityCatalog(catalogRes.apps)
        }
        break
      }
      case 'open-session': {
        if (typeof event.sessionId === 'string' && event.sessionId.length > 0) {
          sessionBridge.openSession(event.sessionId)
        }
        break
      }
      case 'delegated-session-created': {
        if (event.session && typeof event.session.sessionId === 'string') {
          store.actions.upsertDelegatedSession(event.session)
        }
        break
      }
      case 'navigate-app': {
        if (typeof event.appId === 'string' && event.appId.length > 0) {
          if (!getAppById(event.appId)) {
            const appsRes = await api.listApps().catch(() => null)
            if (appsRes && Array.isArray(appsRes.apps)) {
              store.actions.setApps(appsRes.apps)
            }
          }
          const panelId = sidebarPanelIdForApp(event.appId)
          if (!selectDshPanel(ctx, panelId)) {
            window.setTimeout(() => {
              selectDshPanel(ctx, panelId)
            }, 60)
          }
        }
        break
      }
      case 'build-activity': {
        if (event.sessionId) knownAppCenterSessionIds.add(event.sessionId)
        if (Array.isArray(event.activeBuilds)) {
          store.actions.setActiveBuilds(event.activeBuilds)
        }
        const hubRes = await api.listHubSessions().catch(() => null)
        if (hubRes && Array.isArray(hubRes.sessions)) {
          store.actions.setHubSessions(hubRes.sessions)
        }
        break
      }
      case 'state-invalidated': {
        await refreshStateImpl(true)
        break
      }
    }
  }

  // Live watchEvents stream loop with reconnect on `connection/reset` and Cordis 4.3 `fiber.signal`
  let startWatchStream: () => void = () => {}
  let restartWatchStream: () => void = () => {}

  ctx.effect(() => {
    const fiberSignal = ctx.fiber?.signal
    let disposed = Boolean(fiberSignal?.aborted)
    let activeAbort: AbortController | null = null
    let reconnectTimer: number | undefined
    let running = false
    let backoffMs = 500

    const clearReconnectTimer = () => {
      if (reconnectTimer !== undefined) {
        window.clearTimeout(reconnectTimer)
        reconnectTimer = undefined
      }
    }

    const onFiberAbort = () => {
      disposed = true
      clearReconnectTimer()
      activeAbort?.abort()
    }
    fiberSignal?.addEventListener('abort', onFiberAbort, { once: true })

    const scheduleReconnect = () => {
      if (disposed || fiberSignal?.aborted || reconnectTimer !== undefined) return
      const delay = backoffMs
      backoffMs = Math.min(5000, backoffMs * 2)
      reconnectTimer = window.setTimeout(() => {
        reconnectTimer = undefined
        if (!disposed && !fiberSignal?.aborted) void pump()
      }, delay)
    }

    const pump = async () => {
      if (disposed || fiberSignal?.aborted || running) return
      const controller = new AbortController()
      const streamSignal = fiberSignal
        ? AbortSignal.any([controller.signal, fiberSignal])
        : controller.signal
      const handle = openWatchEventsStream(ctx, streamSignal)
      if (!handle) {
        scheduleReconnect()
        return
      }
      activeAbort = controller
      running = true
      try {
        await refreshStateImpl(true)
        for await (const event of handle) {
          if (disposed || streamSignal.aborted) break
          backoffMs = 500
          await handleStreamEvent(event)
        }
      } catch {
        // Reconnect cleanly after transport reset or temporary offline period
      } finally {
        running = false
        try {
          handle.dispose?.()
        } catch {
          // ignore
        }
        if (activeAbort === controller) {
          activeAbort = null
        }
        if (!disposed && !fiberSignal?.aborted) {
          scheduleReconnect()
        }
      }
    }

    startWatchStream = () => {
      if (disposed || fiberSignal?.aborted || running) return
      clearReconnectTimer()
      backoffMs = 500
      void pump()
    }

    restartWatchStream = () => {
      if (disposed || fiberSignal?.aborted) return
      clearReconnectTimer()
      backoffMs = 500
      activeAbort?.abort()
      if (!running) {
        void pump()
      }
    }

    const disposeResetListener =
      typeof ctx.on === 'function'
        ? ctx.on('connection/reset', () => {
            archiveSkipped.clear()
            archiveRetries.clear()
            restartWatchStream()
          })
        : undefined

    return () => {
      disposed = true
      fiberSignal?.removeEventListener('abort', onFiberAbort)
      clearReconnectTimer()
      activeAbort?.abort()
      if (typeof disposeResetListener === 'function') disposeResetListener()
    }
  }, 'app-center: typert watchEvents stream')

  // 6. Mount TYPERT_REMOTE & capture all remote namespaces cleanly (Cordis 4 strict-inject safe)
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

  const mountTypertRemotes = (targetCtx: DshClientContext): (() => Promise<void> | void) => {
    const remote = getClientService<DshClientContext['remote']>(targetCtx, 'remote')
    const fiberSignal = targetCtx.fiber?.signal ?? ctx.fiber?.signal
    let disposed = Boolean(fiberSignal?.aborted)
    let unmount: (() => Promise<void> | void) | undefined

    if (typeof remote?.$mount === 'function') {
      void remote
        .$mount(TYPERT_REMOTE)
        .then((dispose) => {
          if (disposed || fiberSignal?.aborted) {
            void dispose?.()
            return
          }
          unmount = dispose
          // Capture mounted namespaces immediately if already present on context
          for (const ns of APP_CENTER_REMOTE_NAMESPACES) {
            const svc = getClientService(targetCtx, `remote:${ns}`)
            if (svc !== undefined) {
              registerInjectedRemoteNamespace(ctx, ns, svc)
            }
          }
          void refreshStateImpl(false)
          startWatchStream()
        })
        .catch(() => {
          if (disposed || fiberSignal?.aborted) return
          // Graceful fallback when remote.$mount fails or namespaces were pre-mounted
          void refreshStateImpl(false)
          startWatchStream()
        })
    } else if (!disposed) {
      // Minimal test mock without remote.$mount
      void refreshStateImpl(false)
      startWatchStream()
    }

    return () => {
      disposed = true
      return unmount?.()
    }
  }

  if (typeof ctx.inject === 'function') {
    ctx.inject(['remote'], (remoteCtx) => {
      remoteCtx.effect(() => attachRemoteWaterfall(remoteCtx), 'app-center: visual ask waterfall')
      remoteCtx.effect(() => mountTypertRemotes(remoteCtx), 'app-center: mount TYPERT_REMOTE')
    })

    for (const ns of APP_CENTER_REMOTE_NAMESPACES) {
      ctx.inject([`remote:${ns}`], (nsCtx) => {
        const svc = getClientService(nsCtx, `remote:${ns}`)
        if (svc !== undefined) {
          nsCtx.effect(() => {
            const dispose = registerInjectedRemoteNamespace(ctx, ns, svc)
            if (ns === 'appCenterSettings') {
              void refreshStateImpl(true)
              startWatchStream()
            }
            return dispose
          }, `app-center: ${ns} remote capture`)
        }
      })
    }

    ctx.inject(['remote:session'], (sessionRemoteCtx) => {
      const sessionRemote = getClientService(sessionRemoteCtx, 'remote:session')
      if (sessionRemote !== undefined) {
        sessionRemoteCtx.effect(
          () => registerInjectedRemoteNamespace(ctx, 'session', sessionRemote),
          'app-center: session remote capture',
        )
      }
    })

    ctx.inject(['remote:speech'], (speechRemoteCtx) => {
      const speechRemote = getClientService(speechRemoteCtx, 'remote:speech')
      if (speechRemote !== undefined) {
        speechRemoteCtx.effect(
          () => registerInjectedRemoteNamespace(ctx, 'speech', speechRemote),
          'app-center: speech remote capture',
        )
      }
    })

    ctx.inject(['remote:userQuestions'], (uqRemoteCtx) => {
      const uqRemote = getClientService(uqRemoteCtx, 'remote:userQuestions')
      if (uqRemote !== undefined) {
        uqRemoteCtx.effect(
          () => registerInjectedRemoteNamespace(ctx, 'userQuestions', uqRemote),
          'app-center: userQuestions remote capture',
        )
      }
    })

    ctx.inject(['workspaces'], (wsCtx) => {
      const ws = getClientService<DshWorkspacesClientService>(wsCtx, 'workspaces')
      if (ws) {
        wsCtx.effect(() => {
          workspacesServiceRef = ws
          const unsub = ws.list?.subscribe?.(() => {
            syncHiddenSessionsWithWorkspaces()
          })
          syncHiddenSessionsWithWorkspaces()
          return () => {
            unsub?.()
            if (workspacesServiceRef === ws) {
              workspacesServiceRef = undefined
            }
          }
        }, 'app-center: workspaces hidden-session archive sync')
      }
    })

    ctx.inject(['sessions'], (sessCtx) => {
      const sess = getClientService<DshClientContext['sessions']>(sessCtx, 'sessions')
      if (sess) {
        sessCtx.effect(() => {
          sessionsServiceRef = sess
          const unsub = sess.list?.subscribe?.(() => {
            syncHiddenSessionsWithWorkspaces()
          })
          syncHiddenSessionsWithWorkspaces()
          return () => {
            unsub?.()
            if (sessionsServiceRef === sess) {
              sessionsServiceRef = undefined
            }
          }
        }, 'app-center: sessions hidden-session archive sync')
      }
    })

    ctx.inject(['layout'], (layoutCtx) => {
      const svc = getClientService<{ selectPanel?: (panelId: string | null) => void }>(
        layoutCtx,
        'layout',
      )
      if (svc) {
        layoutCtx.effect(() => {
          const dispose = registerInjectedLayoutService(ctx, svc)
          if (pendingAppCenterPanelFocus || store.getSnapshot().pendingNav) {
            ensureAppCenterPanelSelected()
          }
          return dispose
        }, 'app-center: layout service capture')
      }
    })

    ctx.inject(['betterAskUserScope'], (scopeCtx) => {
      const svc = getClientService<BetterAskUserClientScopeService>(
        scopeCtx,
        'betterAskUserScope',
      )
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
    ctx.effect(() => mountTypertRemotes(ctx), 'app-center: mount TYPERT_REMOTE')
  }

  // 7. Provide typed client-side Cordis services (`ctx.appCenterClient`, `appCenterAskInterceptor`, `betterAskScope`)
  const appCenterClientService: AppCenterClientService = {
    store,
    api,
    askInterceptor,
    betterAskScope: betterAskScopeProvider,
    selectApp(appId: string): boolean {
      const target = getAppById(appId)
      if (target && isSidebarEligible(target)) {
        return selectDshPanel(ctx, sidebarPanelIdForApp(appId))
      }
      store.actions.setView({ kind: 'detail', appId })
      return ensureAppCenterPanelSelected()
    },
    openCreate(initialIdea?: string): void {
      store.actions.setView({ kind: 'create', initialIdea })
      ensureAppCenterPanelSelected()
    },
    openSettings(): void {
      store.actions.setView({ kind: 'settings' })
      ensureAppCenterPanelSelected()
    },
    openDetail(appId: string): void {
      store.actions.setView({ kind: 'detail', appId })
      ensureAppCenterPanelSelected()
    },
    openOnboarding(): void {
      openOnboarding()
    },
    registerAppPluginBundleConfig,
  }

  ctx.effect(() => {
    const dispose =
      ctx.reflect?.provide?.('appCenterClient', appCenterClientService)
      ?? ctx.provide?.('appCenterClient', appCenterClientService)
    return () => {
      if (typeof dispose === 'function') dispose()
    }
  }, 'app-center: client service facade')

  ctx.effect(() => {
    const dispose =
      ctx.reflect?.provide?.('appCenterAskInterceptor', askInterceptor)
      ?? ctx.provide?.('appCenterAskInterceptor', askInterceptor)
    return () => {
      if (typeof dispose === 'function') dispose()
    }
  }, 'app-center: ask interceptor')

  ctx.effect(() => {
    const dispose =
      ctx.reflect?.provide?.('betterAskScope', betterAskScopeProvider)
      ?? ctx.provide?.('betterAskScope', betterAskScopeProvider)
    return () => {
      if (typeof dispose === 'function') dispose()
    }
  }, 'app-center: better ask scope')

  // 8. Register Core Slots: `sidebar.panellist`, `main` (`app-center`), and `plugins.row.config`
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

  ctx.slots.inject('main', () =>
    ctx.slots.register(
      {
        name: 'main',
        key: 'app-center',
        store: appCenterStore.handle,
        locale: NS,
        children: APP_CENTER_MAIN_CHILDREN,
        inject: (): AppCenterMainInjected => ({
          api,
          modelBridge,
          speechBridge,
          sessionBridge,
          askInterceptor,
        }),
      },
      AppCenterPage,
    ),
  )

  const createSettingsRowInjected = (): SettingsRowInjected => ({
    setMode: async (nextMode: UserMode) => {
      writeStoredMode(nextMode)
      store.actions.setMode(nextMode)
      await api.setMode(nextMode)
    },
    setPluginScope: async (key: 'betterPtc' | 'betterAsk', value: PluginScopeMode) => {
      const res = await api.setPluginScopes({ [key]: value })
      store.actions.setPluginScopes(res.pluginScopes)
    },
    openAppCenterSettings: () => {
      appCenterClientService.openSettings()
    },
  })

  ctx.slots.inject('plugins.row.config', () =>
    ctx.slots.register(
      {
        name: 'plugins.row.config',
        key: 'dsh-app-center#app-center',
        store: appCenterStore.handle,
        locale: NS,
        inject: createSettingsRowInjected,
      },
      SettingsRowEntry,
    ),
  )

  ctx.slots.inject('plugins.bundle.config', () =>
    ctx.slots.register(
      {
        name: 'plugins.bundle.config',
        key: 'dsh-app-center',
        store: appCenterStore.handle,
        locale: NS,
        inject: createSettingsRowInjected,
      },
      SettingsRowEntry,
    ),
  )
}
