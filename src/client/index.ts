/**
 * APP 中心 — DSH Desktop macOS client plugin entry point.
 *
 * Strictly gates on `document.documentElement.dataset.platform === 'darwin'`
 * and registers ONLY two slots:
 *   1. `sidebar.panellist` (id: 'app-center', order: 20)
 *   2. keyed `main` (key: 'app-center')
 *
 * Also provides `appCenterAskInterceptor` on the Cordis context so
 * `dsh-better-ask-user` yields (`next()`) for active CreateStudio sessions
 * regardless of FIFO waterfall registration order.
 */
import React from 'react'
import { AppCenterPage } from './AppCenterPage'
import { SidebarIcon } from './icons'
import { en, NS, zh } from './locale'
import { callAppCenterRpc, getClientService, registerInjectedRemoteNamespace } from './rpc'
import type {
  AppCenterAskInterceptor,
  AskWaterfallHandler,
  DshClientContext,
  PendingNavIntent,
  TranslateFn,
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

export function createAskInterceptor(ctx: DshClientContext): AppCenterAskInterceptor {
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
  }
}

export function apply(ctx: DshClientContext): void {
  if (typeof document === 'undefined' || document.documentElement.dataset.platform !== 'darwin') {
    return
  }

  ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'app-center: dictionaries')
  const t = ctx.locale.bind(NS)

  const askInterceptor = createAskInterceptor(ctx)
  ctx.effect(() => {
    const dispose = ctx.reflect?.provide?.('appCenterAskInterceptor', askInterceptor)
      ?? ctx.provide?.('appCenterAskInterceptor', askInterceptor)
    return () => {
      if (typeof dispose === 'function') dispose()
    }
  }, 'app-center: ask interceptor')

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
          return () => {
            if (layoutService === svc) layoutService = null
          }
        }, 'app-center: layout service capture')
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
