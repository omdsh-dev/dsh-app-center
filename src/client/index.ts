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
import { getClientService } from './rpc'
import type {
  AppCenterAskInterceptor,
  AskWaterfallHandler,
  DshClientContext,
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

  if (typeof ctx.inject === 'function') {
    ctx.inject(['remote'], (remoteCtx) => {
      remoteCtx.effect(() => attachRemoteWaterfall(remoteCtx), 'app-center: visual ask waterfall')
    })
  } else {
    ctx.effect(() => attachRemoteWaterfall(ctx), 'app-center: visual ask waterfall')
  }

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
