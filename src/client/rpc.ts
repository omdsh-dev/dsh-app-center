/**
 * Typed client helpers for DSH Typert Remotes (`appCenterApps`, `appCenterBuilds`,
 * `appCenterHelper`, `appCenterSettings`), localStorage mode/onboarding persistence,
 * Cordis 4 strict-inject remote namespace capture, and typed UI service bridges
 * (`AppCenterApi`, `ModelBridge`, `SpeechBridge`, `SessionBridge`).
 *
 * ZERO legacy `/app-center` Connection RPC calls and ZERO `window.CustomEvent` bus hacks.
 */
import type { RemoteResult, RemoteStreamHandle } from '@deepseek-ai/dsh-typert-protocol'
import type { AppCenterApi } from './contract/slots'
import {
  APP_CENTER_MODE_STORAGE_KEY,
  APP_CENTER_ONBOARDING_VERSION_STORAGE_KEY,
  type AppCenterAskInterceptor,
  type AppCenterStatePayload,
  type AppCenterStreamEvent,
  type AppDetail,
  type AppFloatingResult,
  type AppResult,
  type AskAnswerBatch,
  type AutoFixDiagnosticsResult,
  type BetterAskUserEmbedService,
  type CancelInstallStagingResult,
  type CapabilityInvokeResult,
  type CheckAppUpdateResult,
  type CompleteOnboardingResult,
  type ConsumePendingNavResult,
  type CreationPromptStatus,
  type DeleteAppResult,
  type DeleteHubSessionResult,
  type DiagnosticsReport,
  type DismissPendingUpgradeResult,
  type DshClientContext,
  type GenerateSmartRecommendationsResult,
  type GetAppSettingsResult,
  type GetCapabilityPolicyResult,
  type GetCapabilitySchemaResult,
  type HelperStatusInfo,
  type InstallPreviewPayload,
  type LaunchAppResult,
  type ListAppsResult,
  type ListBuiltinAppsResult,
  type ListCapabilitiesResult,
  type ListCapabilityCatalogResult,
  type ListHiddenSessionIdsResult,
  type ListHotkeysResult,
  type ListHubSessionsResult,
  type ModelBridge,
  type ModelCatalogItem,
  type ModelCatalogPayload,
  type ModelProviderGroup,
  type ModelSelectionChoice,
  type ModelSlotEntry,
  type OpenBuildPanelResult,
  type OpenHelperPermissionResult,
  type OpenPathInFinderResult,
  type PendingNavIntent,
  type PendingVisualAsk,
  type PickLocalInstallPathResult,
  type PlanHotkeyWorkflowResult,
  type QuitAppResult,
  type ReadVisualFileResult,
  type RemoveHotkeyResult,
  type RepackAppResult,
  type ResetAppToUpstreamResult,
  type ResolveApprovalResult,
  type SelectSessionModelResult,
  type SessionBridge,
  type SetAppModelsResult,
  type SetDefaultCuaPolicyResult,
  type SetHotkeyResult,
  type SetLlmMaxConcurrencyResult,
  type SetModeResult,
  type SetPluginScopesResult,
  type SpeechBridge,
  type StartCreateResult,
  type StartHubChatResult,
  type StartIterateResult,
  type StartUpgradeAppResult,
  type SyncVoiceRemoteResult,
  type TestHotkeyResult,
  type UpdateAppSettingsResult,
  type UpdateCapabilityPolicyResult,
  type UpdateHubSessionResult,
  type UserMode,
  type VisualAskQuestion,
} from './types'

const MODE_KEY = APP_CENTER_MODE_STORAGE_KEY
const ONBOARDING_VERSION_KEY = APP_CENTER_ONBOARDING_VERSION_STORAGE_KEY

const EMPTY_CATALOG: ModelCatalogPayload = {
  default: null,
  routableProviders: [],
  groups: [],
  failures: [],
}

const DELEGATED_SYMBOL = Symbol('app-center-ask-delegated')
const NOOP_SUBSCRIBE = () => () => {}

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

export function sidebarPanelIdForApp(appId: string): string {
  return `app-center-app:${appId}`
}

const injectedLayoutMap = new WeakMap<DshClientContext, NonNullable<DshClientContext['layout']>>()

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
 * Register a Cordis-injected remote namespace (captured inside `ctx.inject(['remote:<ns>'], ...)`)
 * so App Center client services can call it without triggering Cordis 4.3's
 * `cannot get property "remote:<ns>" without inject` error, and notify listeners once ready.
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
 * Safely read a colon-keyed Remote namespace (e.g. `'speech'`, `'session'`, `'userQuestions'`,
 * `'appCenterApps'`, `'appCenterBuilds'`, `'appCenterHelper'`, `'appCenterSettings'`)
 * checking Cordis-injected captures first, then `ctx.get('remote:<ns>')`, then `remote[ns]`.
 */
export function getRemoteNamespace<T = unknown>(
  ctx: DshClientContext,
  namespace: string,
): T | undefined {
  const injected = injectedRemoteMap.get(ctx)?.get(namespace)
  if (injected !== undefined) {
    return injected as T
  }
  const direct = getClientService<T>(ctx, `remote:${namespace}`)
  if (direct !== undefined) return direct
  const remote = getClientService<Record<string, unknown>>(ctx, 'remote')
  if (!remote) return undefined
  try {
    return remote[namespace] as T | undefined
  } catch {
    return undefined
  }
}

function getWorkspace(ctx: DshClientContext): DshClientContext['uiWorkspace'] {
  return getClientService<DshClientContext['uiWorkspace']>(ctx, 'uiWorkspace')
}

function getSessions(ctx: DshClientContext): DshClientContext['sessions'] {
  return getClientService<DshClientContext['sessions']>(ctx, 'sessions')
}

function extractErrorMessage(err: unknown, fallback = 'Remote request failed'): string {
  if (typeof err === 'string' && err.trim().length > 0) return err
  if (err && typeof err === 'object') {
    const rec = err as Record<string, unknown>
    if (typeof rec.message === 'string' && rec.message.trim().length > 0) return rec.message
    if (typeof rec.error === 'string' && rec.error.trim().length > 0) return rec.error
    if (typeof rec.code === 'string' && rec.code.trim().length > 0) return rec.code
  }
  return fallback
}

/**
 * Unwrap a DSH Typert `RemoteResult<T>` (`{ ok: true, value } | { ok: false, error }`)
 * cleanly into `T` or throw a readable `Error`.
 */
export function unwrapRemoteResult<T>(
  raw: RemoteResult<T> | T | unknown,
  endpoint: string,
): T {
  if (raw && typeof raw === 'object' && 'ok' in raw) {
    const rec = raw as { ok?: unknown; value?: unknown; error?: unknown }
    if (rec.ok === false) {
      throw new Error(extractErrorMessage(rec.error, `Remote call ${endpoint} failed`))
    }
    if (rec.ok === true && 'value' in rec) {
      return rec.value as T
    }
  }
  return raw as T
}

type RemoteNamespaceRecord = Record<string, (...args: unknown[]) => unknown>

async function invokeRemote<T>(
  ctx: DshClientContext,
  namespace:
    | 'appCenterApps'
    | 'appCenterCapabilities'
    | 'appCenterBuilds'
    | 'appCenterHelper'
    | 'appCenterSettings',
  method: string,
  args: unknown[],
): Promise<T> {
  const endpoint = `${namespace}/${method}`
  const ns = getRemoteNamespace<RemoteNamespaceRecord>(ctx, namespace)
  const fn = ns?.[method]
  if (typeof fn !== 'function') {
    throw new Error(`DSH Typert remote ${endpoint} is unavailable`)
  }
  const raw = await fn.apply(ns, args)
  return unwrapRemoteResult<T>(raw, endpoint)
}

/**
 * Open the Host Typert live push stream `appCenterSettings/watchEvents(signal)`.
 * Returns `null` if the remote namespace is not yet mounted.
 */
export function openWatchEventsStream(
  ctx: DshClientContext,
  signal?: AbortSignal,
): RemoteStreamHandle<AppCenterStreamEvent, never> | null {
  const ns = getRemoteNamespace<RemoteNamespaceRecord>(ctx, 'appCenterSettings')
  const fn = ns?.watchEvents
  if (typeof fn !== 'function') return null
  return fn.call(ns, signal) as RemoteStreamHandle<AppCenterStreamEvent, never>
}

/**
 * Build the typed `AppCenterApi` backed 100% by the 4 Typert Remote namespaces:
 * `appCenterApps`, `appCenterBuilds`, `appCenterHelper`, `appCenterSettings`.
 */
export function createAppCenterApi(
  ctx: DshClientContext,
  hooks: {
    navigateToView: (nav: PendingNavIntent) => void
    openOnboarding: () => void
    refreshState: (silent?: boolean) => Promise<void>
  },
): AppCenterApi {
  return {
    // ---- appCenterSettings ----
    getState: (signal) =>
      invokeRemote<AppCenterStatePayload>(
        ctx,
        'appCenterSettings',
        'getState',
        signal ? [signal] : [],
      ),
    setMode: (mode) =>
      invokeRemote<SetModeResult>(ctx, 'appCenterSettings', 'setMode', [{ mode }]),
    completeOnboarding: (input) =>
      invokeRemote<CompleteOnboardingResult>(ctx, 'appCenterSettings', 'completeOnboarding', [input]),
    setPluginScopes: (pluginScopes) =>
      invokeRemote<SetPluginScopesResult>(ctx, 'appCenterSettings', 'setPluginScopes', [{ pluginScopes }]),
    setAppModels: (input) =>
      invokeRemote<SetAppModelsResult>(ctx, 'appCenterSettings', 'setAppModels', [input]),
    setLlmMaxConcurrency: (maxConcurrency) =>
      invokeRemote<SetLlmMaxConcurrencyResult>(ctx, 'appCenterSettings', 'setLlmMaxConcurrency', [
        { maxConcurrency },
      ]),
    setDefaultCuaPolicy: (policy) =>
      invokeRemote<SetDefaultCuaPolicyResult>(ctx, 'appCenterSettings', 'setDefaultCuaPolicy', [
        { policy },
      ]),
    resolveApproval: (input) =>
      invokeRemote<ResolveApprovalResult>(ctx, 'appCenterSettings', 'resolveApproval', [input]),
    syncVoiceRemote: () =>
      invokeRemote<SyncVoiceRemoteResult>(ctx, 'appCenterSettings', 'syncVoiceRemote', []),
    openPathInFinder: (input) =>
      invokeRemote<OpenPathInFinderResult>(ctx, 'appCenterSettings', 'openPathInFinder', [input]),
    runDiagnostics: () =>
      invokeRemote<DiagnosticsReport>(ctx, 'appCenterSettings', 'runDiagnostics', []),
    autoFixDiagnostics: (checkIds) =>
      invokeRemote<AutoFixDiagnosticsResult>(ctx, 'appCenterSettings', 'autoFixDiagnostics', [
        checkIds ? { checkIds } : {},
      ]),
    consumePendingNav: () =>
      invokeRemote<ConsumePendingNavResult>(ctx, 'appCenterSettings', 'consumePendingNav', []),

    // ---- appCenterApps ----
    listApps: () => invokeRemote<ListAppsResult>(ctx, 'appCenterApps', 'listApps', []),
    getApp: (appId) => invokeRemote<AppDetail>(ctx, 'appCenterApps', 'getApp', [{ appId }]),
    launchApp: (appId) =>
      invokeRemote<LaunchAppResult>(ctx, 'appCenterApps', 'launchApp', [{ appId }]),
    quitApp: (appId) =>
      invokeRemote<QuitAppResult>(ctx, 'appCenterApps', 'quitApp', [{ appId }]),
    repackApp: (appId, relaunch) =>
      invokeRemote<RepackAppResult>(ctx, 'appCenterApps', 'repackApp', [
        relaunch !== undefined ? { appId, relaunch } : { appId },
      ]),
    deleteApp: (appId, removeFiles) =>
      invokeRemote<DeleteAppResult>(ctx, 'appCenterApps', 'deleteApp', [
        removeFiles !== undefined ? { appId, removeFiles } : { appId },
      ]),
    updateAppMeta: (input) =>
      invokeRemote<AppResult>(ctx, 'appCenterApps', 'updateAppMeta', [input]),
    updateCapabilities: (input) =>
      invokeRemote<AppResult>(ctx, 'appCenterApps', 'updateCapabilities', [input]),
    inspectInstallSource: (input) =>
      invokeRemote<InstallPreviewPayload>(ctx, 'appCenterApps', 'inspectInstallSource', [input]),
    confirmInstallApp: (input) =>
      invokeRemote<AppResult>(ctx, 'appCenterApps', 'confirmInstallApp', [input]),
    cancelInstallStaging: (stagingId) =>
      invokeRemote<CancelInstallStagingResult>(ctx, 'appCenterApps', 'cancelInstallStaging', [
        { stagingId },
      ]),
    checkAppUpdate: (appId) =>
      invokeRemote<CheckAppUpdateResult>(ctx, 'appCenterApps', 'checkAppUpdate', [{ appId }]),
    updateInstalledApp: (appId) =>
      invokeRemote<AppResult>(ctx, 'appCenterApps', 'updateInstalledApp', [{ appId }]),
    listBuiltinApps: () =>
      invokeRemote<ListBuiltinAppsResult>(ctx, 'appCenterApps', 'listBuiltinApps', []),
    installBuiltinApp: (input) =>
      invokeRemote<AppResult>(ctx, 'appCenterApps', 'installBuiltinApp', [input]),
    pickLocalInstallPath: (kind) =>
      invokeRemote<PickLocalInstallPathResult>(ctx, 'appCenterApps', 'pickLocalInstallPath', [
        { kind },
      ]),
    getAppSettings: (appId) =>
      invokeRemote<GetAppSettingsResult>(ctx, 'appCenterApps', 'getAppSettings', [{ appId }]),
    updateAppSettings: (input) =>
      invokeRemote<UpdateAppSettingsResult>(ctx, 'appCenterApps', 'updateAppSettings', [input]),
    startUpgradeApp: (input) =>
      invokeRemote<StartUpgradeAppResult>(ctx, 'appCenterApps', 'startUpgradeApp', [input]),
    resetAppToUpstream: (appId) =>
      invokeRemote<ResetAppToUpstreamResult>(ctx, 'appCenterApps', 'resetAppToUpstream', [
        { appId },
      ]),
    dismissPendingUpgrade: (appId) =>
      invokeRemote<DismissPendingUpgradeResult>(ctx, 'appCenterApps', 'dismissPendingUpgrade', [
        { appId },
      ]),
    generateSmartRecommendations: (input) =>
      invokeRemote<GenerateSmartRecommendationsResult>(
        ctx,
        'appCenterApps',
        'generateSmartRecommendations',
        [input ?? {}],
      ),

    // ---- appCenterCapabilities ----
    listCapabilityCatalog: (input) =>
      invokeRemote<ListCapabilityCatalogResult>(
        ctx,
        'appCenterCapabilities',
        'listCatalog',
        [input ?? {}],
      ),
    listCapabilities: (input) =>
      invokeRemote<ListCapabilitiesResult>(
        ctx,
        'appCenterCapabilities',
        'listCapabilities',
        [input ?? {}],
      ),
    getCapabilitySchema: (appId, action) =>
      invokeRemote<GetCapabilitySchemaResult>(
        ctx,
        'appCenterCapabilities',
        'getCapabilitySchema',
        [{ appId, action }],
      ),
    invokeCapability: (input) =>
      invokeRemote<CapabilityInvokeResult>(
        ctx,
        'appCenterCapabilities',
        'invokeCapability',
        [input],
      ),
    getCapabilityPolicy: (appId) =>
      invokeRemote<GetCapabilityPolicyResult>(ctx, 'appCenterCapabilities', 'getPolicy', [
        { appId },
      ]),
    updateCapabilityPolicy: (input) =>
      invokeRemote<UpdateCapabilityPolicyResult>(ctx, 'appCenterCapabilities', 'updatePolicy', [
        input,
      ]),

    // ---- appCenterBuilds ----
    startCreate: (input) =>
      invokeRemote<StartCreateResult>(ctx, 'appCenterBuilds', 'startCreate', [input]),
    startHubChat: (input) =>
      invokeRemote<StartHubChatResult>(ctx, 'appCenterBuilds', 'startHubChat', [input]),
    listHubSessions: () =>
      invokeRemote<ListHubSessionsResult>(ctx, 'appCenterBuilds', 'listHubSessions', []),
    updateHubSession: (input) =>
      invokeRemote<UpdateHubSessionResult>(ctx, 'appCenterBuilds', 'updateHubSession', [input]),
    deleteHubSession: (input) =>
      invokeRemote<DeleteHubSessionResult>(ctx, 'appCenterBuilds', 'deleteHubSession', [input]),
    startIterate: (input) =>
      invokeRemote<StartIterateResult>(ctx, 'appCenterBuilds', 'startIterate', [input]),
    openBuildPanel: (input) =>
      invokeRemote<OpenBuildPanelResult>(ctx, 'appCenterBuilds', 'openBuildPanel', [input]),
    getCreationPromptStatus: (sessionId) =>
      invokeRemote<CreationPromptStatus>(ctx, 'appCenterBuilds', 'getCreationPromptStatus', [
        { sessionId },
      ]),
    readVisualFile: (input) =>
      invokeRemote<ReadVisualFileResult>(ctx, 'appCenterBuilds', 'readVisualFile', [input]),
    getModelCatalog: () =>
      invokeRemote<ModelCatalogPayload>(ctx, 'appCenterBuilds', 'getModelCatalog', []),
    selectSessionModel: (input) =>
      invokeRemote<SelectSessionModelResult>(ctx, 'appCenterBuilds', 'selectSessionModel', [input]),
    listHiddenSessionIds: () =>
      invokeRemote<ListHiddenSessionIdsResult>(ctx, 'appCenterBuilds', 'listHiddenSessionIds', []),

    // ---- appCenterHelper ----
    getHelperStatus: () =>
      invokeRemote<HelperStatusInfo>(ctx, 'appCenterHelper', 'getHelperStatus', []),
    ensureHelperInstalled: (relaunch) =>
      invokeRemote<HelperStatusInfo>(ctx, 'appCenterHelper', 'ensureHelperInstalled', [
        relaunch !== undefined ? { relaunch } : {},
      ]),
    listHotkeys: () =>
      invokeRemote<ListHotkeysResult>(ctx, 'appCenterHelper', 'listHotkeys', []),
    setHotkey: (binding) =>
      invokeRemote<SetHotkeyResult>(ctx, 'appCenterHelper', 'setHotkey', [{ binding }]),
    removeHotkey: (id) =>
      invokeRemote<RemoveHotkeyResult>(ctx, 'appCenterHelper', 'removeHotkey', [{ id }]),
    openAppFloating: (input) =>
      invokeRemote<AppFloatingResult>(ctx, 'appCenterHelper', 'openAppFloating', [input]),
    closeAppFloating: (appId) =>
      invokeRemote<AppFloatingResult>(ctx, 'appCenterHelper', 'closeAppFloating', [{ appId }]),
    planHotkeyWorkflow: (input) =>
      invokeRemote<PlanHotkeyWorkflowResult>(ctx, 'appCenterHelper', 'planHotkeyWorkflow', [input]),
    testHotkey: (input) =>
      invokeRemote<TestHotkeyResult>(ctx, 'appCenterHelper', 'testHotkey', [input]),
    openHelperPermission: (input) =>
      invokeRemote<OpenHelperPermissionResult>(ctx, 'appCenterHelper', 'openHelperPermission', [input]),

    // ---- UI / Shell Navigation Verbs ----
    selectPanel: (panelId) => selectDshPanel(ctx, panelId),
    selectSidebarApp: (appId) => selectDshPanel(ctx, sidebarPanelIdForApp(appId)),
    navigateToView: hooks.navigateToView,
    openOnboarding: hooks.openOnboarding,
    refreshState: hooks.refreshState,
  }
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

/** Send a follow-up / steering or queued message into a creation or iteration session. */
export async function steerDshSession(
  ctx: DshClientContext,
  sessionId: string,
  text: string,
  signal?: AbortSignal,
  mode?: 'steer' | 'queue',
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
    const resolvedMode: 'steer' | 'queue' =
      mode === 'steer' || mode === 'queue'
        ? mode
        : snap?.running === true
          ? 'steer'
          : 'queue'
    const result = await session.prompt(
      [{ type: 'text', text }],
      resolvedMode,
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
  const remoteSession = getRemoteNamespace<NonNullable<DshClientContext['remote']>['session']>(
    ctx,
    'session',
  )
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
  const speech = getRemoteNamespace<NonNullable<DshClientContext['remote']>['speech']>(ctx, 'speech')
  return typeof speech?.transcribe === 'function'
}

/** Transcribe canonical 16 kHz mono PCM16 WAV base64 via DSH STT. */
export async function transcribeAudioBase64(
  ctx: DshClientContext,
  audioBase64: string,
  signal?: AbortSignal,
): Promise<string> {
  const speech = getRemoteNamespace<NonNullable<DshClientContext['remote']>['speech']>(ctx, 'speech')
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

export function createSpeechBridge(ctx: DshClientContext): SpeechBridge {
  return {
    hasSpeechRemote: () => hasClientSpeechRemote(ctx),
    transcribeAudio: (wavBase64, signal) => transcribeAudioBase64(ctx, wavBase64, signal),
    subscribeRemote: (listener) => subscribeRemoteNamespace(ctx, listener),
  }
}

function normalizeClientCatalog(raw: unknown): ModelCatalogPayload {
  const unwrapped =
    raw && typeof raw === 'object' && 'ok' in raw && (raw as { ok?: boolean }).ok === true
      ? (raw as { value?: unknown }).value
      : raw
  if (!unwrapped || typeof unwrapped !== 'object') return EMPTY_CATALOG
  const rec = unwrapped as Record<string, unknown>
  const defRaw = rec.default && typeof rec.default === 'object' ? (rec.default as Record<string, unknown>) : null
  const defaultSel: ModelSelectionChoice | null =
    defRaw && typeof defRaw.provider === 'string' && typeof defRaw.model === 'string'
      ? {
          provider: defRaw.provider,
          model: defRaw.model,
          ...(typeof defRaw.reasoningEffort === 'string' ? { reasoningEffort: defRaw.reasoningEffort } : {}),
        }
      : null
  const groups: ModelProviderGroup[] = Array.isArray(rec.groups)
    ? rec.groups
        .filter((g): g is Record<string, unknown> => Boolean(g && typeof g === 'object'))
        .map((g) => ({
          id: String(g.id ?? ''),
          name: String(g.name ?? g.id ?? ''),
          models: Array.isArray(g.models)
            ? g.models
                .filter((m): m is Record<string, unknown> => Boolean(m && typeof m === 'object'))
                .map((m): ModelCatalogItem => {
                  const rRaw = m.reasoning && typeof m.reasoning === 'object'
                    ? (m.reasoning as Record<string, unknown>)
                    : null
                  const efforts = rRaw && Array.isArray(rRaw.efforts)
                    ? rRaw.efforts
                        .filter((e): e is Record<string, unknown> => Boolean(e && typeof e === 'object'))
                        .map((e) => ({
                          id: String(e.id ?? ''),
                          name: String(e.name ?? e.id ?? ''),
                          ...(typeof e.description === 'string' ? { description: e.description } : {}),
                        }))
                        .filter((e) => e.id.length > 0)
                    : []
                  return {
                    id: String(m.id ?? ''),
                    name: String(m.name ?? m.id ?? ''),
                    ...(typeof m.description === 'string' ? { description: m.description } : {}),
                    ...(efforts.length > 0
                      ? {
                          reasoning: {
                            efforts,
                            ...(typeof rRaw?.defaultEffort === 'string'
                              ? { defaultEffort: rRaw.defaultEffort }
                              : {}),
                          },
                        }
                      : {}),
                  }
                })
                .filter((m) => m.id.length > 0)
            : [],
        }))
        .filter((g) => g.id.length > 0 && g.models.length > 0)
    : []
  const failures = Array.isArray(rec.failures)
    ? rec.failures
        .filter((f): f is Record<string, unknown> => Boolean(f && typeof f === 'object'))
        .map((f) => ({
          id: String(f.id ?? ''),
          name: String(f.name ?? f.id ?? ''),
          message: String(f.message ?? ''),
        }))
        .filter((f) => f.id.length > 0)
    : []
  return {
    default: defaultSel,
    routableProviders: Array.isArray(rec.routableProviders)
      ? rec.routableProviders.filter((p): p is string => typeof p === 'string')
      : groups.map((g) => g.id),
    groups,
    failures,
  }
}

function getSlotEntriesSafe(ctx: DshClientContext, key: string): readonly ModelSlotEntry[] {
  const slots = getClientService<DshClientContext['slots']>(ctx, 'slots')
  if (!slots) return []
  try {
    if (typeof slots.entriesOfSlot === 'function') {
      const entries = slots.entriesOfSlot(key)
      if (Array.isArray(entries) && entries.length > 0) return entries
    }
    if (typeof slots.entries === 'function') {
      const entries = slots.entries(key)
      if (Array.isArray(entries) && entries.length > 0) return entries
    }
  } catch {
    // ignore strict slot access errors
  }
  return []
}

export function createModelBridge(ctx: DshClientContext, api: AppCenterApi): ModelBridge {
  return {
    async fetchCatalog(): Promise<ModelCatalogPayload> {
      let next: ModelCatalogPayload = EMPTY_CATALOG
      let lastError: unknown = null

      const remoteSession = getRemoteNamespace<NonNullable<DshClientContext['remote']>['session']>(
        ctx,
        'session',
      )
      if (typeof remoteSession?.modelCatalog === 'function') {
        try {
          const raw = await remoteSession.modelCatalog()
          if (raw && typeof raw === 'object' && (raw as { ok?: boolean }).ok === false) {
            const errObj = (raw as { error?: { code?: string; message?: string } }).error
            lastError = new Error(errObj?.message || errObj?.code || 'modelCatalog failed')
          } else {
            next = normalizeClientCatalog(raw)
          }
        } catch (err) {
          lastError = err
        }
      }

      if (next.groups.length === 0) {
        try {
          const viaTypert = await api.getModelCatalog()
          if (viaTypert.groups.length > 0 || viaTypert.failures.length > 0 || !lastError) {
            next = viaTypert
          }
        } catch (err) {
          if (!lastError) lastError = err
        }
      }

      if (next.groups.length === 0 && next.failures.length === 0 && lastError) {
        throw lastError
      }
      return next
    },

    async applySessionModel(sessionId: string, selection: ModelSelectionChoice): Promise<void> {
      const remoteSession = getRemoteNamespace<NonNullable<DshClientContext['remote']>['session']>(
        ctx,
        'session',
      )
      let applied = false
      if (typeof remoteSession?.selectModel === 'function') {
        try {
          const res = await remoteSession.selectModel({
            sessionId,
            provider: selection.provider,
            model: selection.model,
            ...(selection.reasoningEffort ? { reasoningEffort: selection.reasoningEffort } : {}),
          })
          if (!res || res.ok !== false) applied = true
        } catch {
          // fall back to appCenterBuilds.selectSessionModel
        }
      }
      if (!applied) {
        await api.selectSessionModel({
          sessionId,
          provider: selection.provider,
          model: selection.model,
          ...(selection.reasoningEffort ? { reasoningEffort: selection.reasoningEffort } : {}),
        })
      }
    },

    getNativeModelSlotEntry(): ModelSlotEntry | null {
      const head = getSlotEntriesSafe(ctx, 'conversation.input.model')[0]
      return head && typeof head.component === 'function' ? head : null
    },

    getSlotEntries: (key) => getSlotEntriesSafe(ctx, key),

    bindLocale(ns: string) {
      const locale = getClientService<DshClientContext['locale']>(ctx, 'locale')
      if (typeof locale?.bind === 'function') {
        try {
          return locale.bind(ns)
        } catch {
          // fallback below
        }
      }
      return (key: string) => key
    },

    resolveLocaleText(value: unknown) {
      const locale = getClientService<DshClientContext['locale']>(ctx, 'locale')
      return locale?.resolveText?.(value)
    },

    subscribeSessions(listener: () => void) {
      const list = getSessions(ctx)?.list
      return list ? list.subscribe(listener) : NOOP_SUBSCRIBE()
    },

    getSessionsSnapshot() {
      const list = getSessions(ctx)?.list
      return list ? list.getSnapshot() : undefined
    },

    subscribeRemote: (listener) => subscribeRemoteNamespace(ctx, listener),
  }
}

function resolveRequestSessionIdSafe(
  ctx: DshClientContext,
  owner: unknown,
  request: Record<string, unknown>,
): string | undefined {
  if (typeof request.sessionId === 'string' && request.sessionId.length > 0) {
    return request.sessionId
  }
  const sessions = getSessions(ctx)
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

export function createSessionBridge(
  ctx: DshClientContext,
  askInterceptor: AppCenterAskInterceptor,
): SessionBridge {
  return {
    openSession: (sessionId) => openDshSession(ctx, sessionId),
    steerSession: (sessionId, text, signal, mode) =>
      steerDshSession(ctx, sessionId, text, signal, mode),
    cancelSession: (sessionId, signal) => cancelDshSession(ctx, sessionId, signal),

    subscribeSessions(listener: () => void) {
      const list = getSessions(ctx)?.list
      return list ? list.subscribe(listener) : NOOP_SUBSCRIBE()
    },

    getSessionsSnapshot() {
      const list = getSessions(ctx)?.list
      return list ? list.getSnapshot() : undefined
    },

    getTimelineFace(sessionId: string) {
      try {
        return getSessions(ctx)?.binding?.(sessionId)?.session.projections.faceOf('timeline')
      } catch {
        return undefined
      }
    },

    subscribePendingInteractions(listener: () => void) {
      const store = getClientService<DshClientContext['uiSession']>(ctx, 'uiSession')?.pendingInteractions
      return store ? store.subscribe(listener) : NOOP_SUBSCRIBE()
    },

    getPendingInteractionsSnapshot() {
      const store = getClientService<DshClientContext['uiSession']>(ctx, 'uiSession')?.pendingInteractions
      return store ? store.getSnapshot() : undefined
    },

    resolveLocaleText(value: unknown) {
      const locale = getClientService<DshClientContext['locale']>(ctx, 'locale')
      return locale?.resolveText?.(value)
    },

    getBetterAskEmbedService() {
      return getClientService<BetterAskUserEmbedService>(ctx, 'betterAskUserEmbed')
    },

    hasBetterAskPanelFactory() {
      const slots = getClientService<DshClientContext['slots']>(ctx, 'slots')
      try {
        return Boolean(slots?.factory?.('better-ask-user.embedded-panel'))
      } catch {
        return false
      }
    },

    claimFallbackAskWaterfall(sessionId, onAsk) {
      let delegateCurrent: (() => void) | null = null
      const remote = getClientService<DshClientContext['remote']>(ctx, 'remote')
      const remoteUserQuestions = getRemoteNamespace<
        NonNullable<DshClientContext['remote']>['userQuestions']
      >(ctx, 'userQuestions')

      const handleQuestionRequest = async (
        owner: unknown,
        rawRequest: unknown,
        next: () => Promise<unknown>,
      ): Promise<unknown> => {
        if (!rawRequest || typeof rawRequest !== 'object') {
          return next()
        }
        const request = rawRequest as Record<string, unknown>
        const targetSessionId = resolveRequestSessionIdSafe(ctx, owner, request)
        if (targetSessionId !== sessionId) {
          return next()
        }
        const rawQuestions = Array.isArray(request.questions)
          ? (request.questions as VisualAskQuestion[])
          : []
        if (rawQuestions.length === 0) {
          return next()
        }

        const waitInfo = request.wait as { callId?: string; timed?: boolean } | undefined
        const callId =
          typeof waitInfo?.callId === 'string'
            ? waitInfo.callId
            : typeof request.callId === 'string'
              ? request.callId
              : undefined
        const requestSignal = request.signal instanceof AbortSignal ? request.signal : undefined

        const claimAbort = new AbortController()
        const combinedSignal = requestSignal
          ? AbortSignal.any([claimAbort.signal, requestSignal])
          : claimAbort.signal
        let claim: (AsyncIterable<{ remainingMs: number }> & { dispose?(): void }) | undefined
        let claimEnded: Promise<never> | undefined

        try {
          if (
            waitInfo?.timed === true
            && callId !== undefined
            && typeof remoteUserQuestions?.attachWait === 'function'
          ) {
            claim = remoteUserQuestions.attachWait(sessionId, callId, combinedSignal)
            const iter = claim[Symbol.asyncIterator]()
            const opening = await iter.next()
            if (opening.done) {
              return await next()
            }
            claimEnded = (async () => {
              await iter.next()
              throw new Error('foreground wait ended')
            })()
          }

          const askKey = `${sessionId}:${callId ?? Date.now()}:${Math.random().toString(36).slice(2, 8)}`
          let resolveAsk!: (answer: AskAnswerBatch) => void
          let rejectAsk!: (reason?: unknown) => void
          const answerPromise = new Promise<AskAnswerBatch>((res, rej) => {
            resolveAsk = res
            rejectAsk = rej
          })

          const onAbort = () => {
            const err = new Error('ask_user_question was aborted') as Error & { code?: string }
            err.name = 'UserQuestionError'
            err.code = 'ASK_ABORTED'
            rejectAsk(err)
          }
          if (combinedSignal.aborted) {
            onAbort()
          } else {
            combinedSignal.addEventListener('abort', onAbort, { once: true })
          }

          delegateCurrent = () => {
            rejectAsk(DELEGATED_SYMBOL)
          }

          onAsk({
            key: askKey,
            sessionId,
            callId,
            questions: rawQuestions,
            resolve: (answer) => {
              onAsk(null)
              delegateCurrent = null
              resolveAsk(answer)
            },
            reject: (reason) => {
              onAsk(null)
              delegateCurrent = null
              rejectAsk(reason)
            },
          })

          try {
            return await (claimEnded
              ? Promise.race([answerPromise, claimEnded])
              : answerPromise)
          } catch (err) {
            onAsk(null)
            delegateCurrent = null
            if (err === DELEGATED_SYMBOL) {
              claimAbort.abort()
              claim?.dispose?.()
              return await next()
            }
            throw err
          } finally {
            combinedSignal.removeEventListener('abort', onAbort)
          }
        } finally {
          claimAbort.abort()
          claim?.dispose?.()
        }
      }

      const releaseClaim = askInterceptor.claim(sessionId, handleQuestionRequest)
      let disposeDirect: (() => void) | undefined
      if (!releaseClaim && typeof remote?.$on === 'function') {
        const dispose = remote.$on(
          'user-questions/request',
          function (this: unknown, rawRequest: unknown, next: () => Promise<unknown>) {
            return handleQuestionRequest(this, rawRequest, next)
          },
        )
        if (typeof dispose === 'function') disposeDirect = dispose
      }

      return {
        delegate: () => {
          delegateCurrent?.()
          delegateCurrent = null
        },
        dispose: () => {
          releaseClaim?.()
          delegateCurrent?.()
          delegateCurrent = null
          onAsk(null)
          disposeDirect?.()
        },
      }
    },
  }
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
