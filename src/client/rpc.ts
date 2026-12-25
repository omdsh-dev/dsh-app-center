/**
 * Typed client helpers for Host<->Client RPC (`/app-center`), localStorage mode
 * persistence, DSH session navigation/steering, and speech transcription.
 */

import {
  APP_CENTER_MODE_STORAGE_KEY,
  APP_CENTER_ONBOARDING_VERSION_STORAGE_KEY,
  APP_CENTER_RPC_CHANNEL,
  type AppCenterRpcMethod,
  type AppCenterRpcParams,
  type AppCenterRpcResults,
  type AppSummary,
  type DshClientContext,
  type PluginScopes,
  type UserMode,
} from './types'

const MODE_KEY = APP_CENTER_MODE_STORAGE_KEY
const ONBOARDING_VERSION_KEY = APP_CENTER_ONBOARDING_VERSION_STORAGE_KEY

export const APPS_UPDATED_EVENT = 'dsh-app-center:apps-updated'
export const PLUGIN_SCOPES_UPDATED_EVENT = 'dsh-app-center:plugin-scopes-updated'

export function isUserMode(value: unknown): value is UserMode {
  return value === 'ordinary' || value === 'professional'
}

export function readStoredMode(): UserMode | null {
  try {
    const value = window.localStorage.getItem(MODE_KEY)
    return isUserMode(value) ? value : null
  } catch {
    return null
  }
}

export function writeStoredMode(value: UserMode): boolean {
  try {
    window.localStorage.setItem(MODE_KEY, value)
    return true
  } catch {
    return false
  }
}

export function readStoredOnboardingVersion(): number {
  try {
    const raw = window.localStorage.getItem(ONBOARDING_VERSION_KEY)
    if (!raw) return 0
    const parsed = Number.parseInt(raw, 10)
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0
  } catch {
    return 0
  }
}

export function writeStoredOnboardingVersion(version: number): boolean {
  try {
    window.localStorage.setItem(ONBOARDING_VERSION_KEY, String(Math.max(0, Math.floor(version))))
    return true
  } catch {
    return false
  }
}

export function dispatchAppsUpdatedEvent(apps: readonly AppSummary[]): void {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent(APPS_UPDATED_EVENT, { detail: { apps } }))
}

export function dispatchPluginScopesUpdatedEvent(pluginScopes: PluginScopes): void {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new CustomEvent(PLUGIN_SCOPES_UPDATED_EVENT, { detail: { pluginScopes } }))
}

export function sidebarPanelIdForApp(appId: string): string {
  return `app-center-app:${appId}`
}

const injectedLayoutMap = new WeakMap<DshClientContext, NonNullable<DshClientContext['layout']>>()
let pendingClientNavIntent: import('./types').PendingNavIntent | null = null

export function registerInjectedLayoutService(
  ctx: DshClientContext,
  service: NonNullable<DshClientContext['layout']>,
): () => void {
  injectedLayoutMap.set(ctx, service)
  return () => {
    if (injectedLayoutMap.get(ctx) === service) {
      injectedLayoutMap.delete(ctx)
    }
  }
}

export function selectDshPanel(ctx: DshClientContext, panelId: string): boolean {
  const layout = injectedLayoutMap.get(ctx) ?? getClientService<DshClientContext['layout']>(ctx, 'layout')
  if (typeof layout?.selectPanel === 'function') {
    layout.selectPanel(panelId)
    return true
  }
  return false
}

export function navigateToAppCenterView(
  ctx: DshClientContext,
  nav: import('./types').PendingNavIntent,
): void {
  pendingClientNavIntent = nav
  selectDshPanel(ctx, 'app-center')
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('dsh-app-center:pending-nav', { detail: nav }))
  }
}

export function consumePendingClientNav(): import('./types').PendingNavIntent | null {
  const current = pendingClientNavIntent
  pendingClientNavIntent = null
  return current
}

/**
 * Safely read an optional Cordis 4 client service without triggering
 * `cannot get property "<name>" without inject`.
 * Always prefers `ctx.get(name)` when available; only falls back to direct
 * property access on plain test mocks without `ctx.get`.
 */
export function getClientService<T = unknown>(
  ctx: DshClientContext,
  name: string,
): T | undefined {
  if (typeof ctx.get === 'function') {
    try {
      return ctx.get<T>(name)
    } catch {
      return undefined
    }
  }
  return (ctx as unknown as Record<string, unknown>)[name] as T | undefined
}

const injectedRemoteMap = new WeakMap<DshClientContext, Map<string, unknown>>()
const remoteListenersMap = new WeakMap<DshClientContext, Set<() => void>>()

/**
 * Register a Cordis-injected remote namespace (captured inside `ctx.inject(['remote.<ns>'], ...)`)
 * so child components like `ModelSelector` can call it without triggering Cordis 4's
 * `cannot get property "remote.<ns>" without inject` error, and automatically re-fetch once ready.
 */
export function registerInjectedRemoteNamespace(
  ctx: DshClientContext,
  namespace: string,
  service: unknown,
): () => void {
  let map = injectedRemoteMap.get(ctx)
  if (!map) {
    map = new Map()
    injectedRemoteMap.set(ctx, map)
  }
  if (service !== undefined) {
    map.set(namespace, service)
  } else {
    map.delete(namespace)
  }
  const listeners = remoteListenersMap.get(ctx)
  if (listeners) {
    for (const fn of listeners) fn()
  }
  return () => {
    const cur = injectedRemoteMap.get(ctx)
    if (cur && cur.get(namespace) === service) {
      cur.delete(namespace)
    }
  }
}

export function subscribeRemoteNamespace(
  ctx: DshClientContext | undefined,
  listener: () => void,
): () => void {
  if (!ctx) return () => {}
  let set = remoteListenersMap.get(ctx)
  if (!set) {
    set = new Set()
    remoteListenersMap.set(ctx, set)
  }
  set.add(listener)
  return () => {
    set?.delete(listener)
  }
}

/**
 * Safely read a dotted Remote namespace (e.g. `'speech'`, `'session'`, `'userQuestions'`)
 * checking Cordis-injected captures first, then `ctx.get('remote.<ns>')`, then `remote.<ns>` inside try/catch.
 */
export function getRemoteNamespace<K extends keyof NonNullable<DshClientContext['remote']>>(
  ctx: DshClientContext,
  namespace: K,
): NonNullable<DshClientContext['remote']>[K] | undefined {
  const nsKey = String(namespace)
  const injected = injectedRemoteMap.get(ctx)?.get(nsKey)
  if (injected !== undefined) {
    return injected as NonNullable<DshClientContext['remote']>[K]
  }
  const direct = getClientService<NonNullable<DshClientContext['remote']>[K]>(
    ctx,
    `remote.${nsKey}`,
  )
  if (direct !== undefined) return direct
  const remote = getClientService<DshClientContext['remote']>(ctx, 'remote')
  if (!remote) return undefined
  try {
    return remote[namespace]
  } catch {
    return undefined
  }
}

function getConnection(ctx: DshClientContext): DshClientContext['connection'] {
  return getClientService<DshClientContext['connection']>(ctx, 'connection')
}

function getWorkspace(ctx: DshClientContext): DshClientContext['uiWorkspace'] {
  return getClientService<DshClientContext['uiWorkspace']>(ctx, 'uiWorkspace')
}

function getSessions(ctx: DshClientContext): DshClientContext['sessions'] {
  return getClientService<DshClientContext['sessions']>(ctx, 'sessions')
}

function extractErrorMessage(err: unknown): string {
  if (typeof err === 'string' && err.trim().length > 0) return err
  if (err && typeof err === 'object') {
    const rec = err as Record<string, unknown>
    if (typeof rec.message === 'string' && rec.message.trim().length > 0) return rec.message
    if (typeof rec.error === 'string' && rec.error.trim().length > 0) return rec.error
  }
  return 'RPC request failed'
}

/**
 * Call an authenticated `/app-center` Host RPC method.
 * Unwraps both DSH Connection RPC envelope (`{ ok, value | error }`) and
 * App Center inner payload (`{ ok, data | error }`) cleanly.
 */
export async function callAppCenterRpc<M extends AppCenterRpcMethod>(
  ctx: DshClientContext,
  method: M,
  payload: AppCenterRpcParams[M],
  signal?: AbortSignal,
): Promise<AppCenterRpcResults[M]> {
  const connection = getConnection(ctx)
  if (!connection?.rpc?.call) {
    throw new Error('DSH connection RPC is unavailable')
  }

  const raw = await connection.rpc.call(APP_CENTER_RPC_CHANNEL, method, payload ?? {}, signal)
  if (!raw || typeof raw !== 'object') {
    throw new Error(`Invalid RPC response for ${method}`)
  }

  const outer = raw as Record<string, unknown>
  if (outer.ok === false) {
    throw new Error(extractErrorMessage(outer.error))
  }

  const inner = 'value' in outer ? outer.value : ('data' in outer ? outer.data : outer)
  if (inner && typeof inner === 'object') {
    const rec = inner as Record<string, unknown>
    if (rec.ok === false) {
      throw new Error(extractErrorMessage(rec.error))
    }
    if (rec.ok === true && 'data' in rec) {
      return rec.data as AppCenterRpcResults[M]
    }
    if (rec.ok === true && 'value' in rec) {
      return rec.value as AppCenterRpcResults[M]
    }
  }
  return inner as AppCenterRpcResults[M]
}

/** Open a session in the standard full DSH conversation view. */
export function openDshSession(ctx: DshClientContext, sessionId: string): boolean {
  const workspace = getWorkspace(ctx)
  if (typeof workspace?.openSession === 'function') {
    workspace.openSession(sessionId)
    return true
  }
  return false
}

/** Send a follow-up / steering message into a creation or iteration session. */
export async function steerDshSession(
  ctx: DshClientContext,
  sessionId: string,
  text: string,
  signal?: AbortSignal,
): Promise<boolean> {
  const sessions = getSessions(ctx)
  if (typeof sessions?.using !== 'function') return false
  return sessions.using(sessionId, { source: 'appCenterSteer', signal }, async ({ ready }) => {
    const { session } = await ready
    const snap = session.getSnapshot?.()
    if (snap?.removed || (snap?.openState !== undefined && snap.openState !== 'open')) {
      return false
    }
    if (typeof session.prompt !== 'function') return false
    const result = await session.prompt(
      [{ type: 'text', text }],
      snap?.running === true ? 'steer' : 'queue',
      signal,
    )
    if (!result.ok) {
      throw new Error(result.error?.message || 'Failed to send prompt')
    }
    return true
  })
}

/** Cancel/stop a currently running creation session. */
export async function cancelDshSession(
  ctx: DshClientContext,
  sessionId: string,
  signal?: AbortSignal,
): Promise<boolean> {
  const remoteSession = getRemoteNamespace(ctx, 'session')
  if (typeof remoteSession?.cancel === 'function') {
    await remoteSession.cancel(sessionId, signal)
    return true
  }
  const sessions = getSessions(ctx)
  if (typeof sessions?.using === 'function') {
    return sessions.using(sessionId, { source: 'appCenterCancel', signal }, async ({ ready }) => {
      const { session } = await ready
      if (typeof session.cancel === 'function') {
        await session.cancel(signal)
        return true
      }
      return false
    })
  }
  return false
}

/** Check whether client-side DSH speech remote is reachable. */
export function hasClientSpeechRemote(ctx: DshClientContext): boolean {
  const speech = getRemoteNamespace(ctx, 'speech')
  return typeof speech?.transcribe === 'function'
}

/** Transcribe canonical 16 kHz mono PCM16 WAV base64 via DSH STT (`RemoteResult<Transcript>` or raw `{ text }`). */
export async function transcribeAudioBase64(
  ctx: DshClientContext,
  audioBase64: string,
  signal?: AbortSignal,
): Promise<string> {
  const speech = getRemoteNamespace(ctx, 'speech')
  if (typeof speech?.transcribe !== 'function') {
    throw new Error('SPEECH_UNAVAILABLE')
  }
  const res = await speech.transcribe({ audioBase64 }, signal ?? new AbortController().signal)
  if (!res || typeof res !== 'object') return ''
  const rec = res as Record<string, unknown>
  if (rec.ok === false) {
    throw new Error(extractErrorMessage(rec.error))
  }
  if (rec.ok === true && rec.value && typeof rec.value === 'object') {
    const val = rec.value as Record<string, unknown>
    return typeof val.text === 'string' ? val.text.trim() : ''
  }
  return typeof rec.text === 'string' ? rec.text.trim() : ''
}

/** Safely convert raw SVG markup to a data URL for <img> rendering without innerHTML. */
export function svgToDataUrl(svg?: string): string | null {
  if (!svg || typeof svg !== 'string') return null
  const trimmed = svg.trim()
  if (!trimmed.startsWith('<svg')) return null
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(trimmed)}`
}

/** Resolve the best displayable app icon URL (`iconDataUrl` for PNG/raster or `iconSvg`). */
export function resolveAppIconUrl(
  app?: { iconDataUrl?: string; iconSvg?: string } | null,
): string | null {
  if (!app) return null
  if (typeof app.iconDataUrl === 'string' && app.iconDataUrl.startsWith('data:image/')) {
    return app.iconDataUrl
  }
  return svgToDataUrl(app.iconSvg)
}
