/**
 * Reactive App Center client store built on official `@deepseek-ai/dsh-client-store` (`defineStore`).
 *
 * Owns both synced Host backend state (apps, activeBuilds, mode, onboarding,
 * pluginScopes, appModels, llmMaxConcurrency, builtinApps, hotkeys, helper,
 * pendingApprovals, pendingNav, hiddenSessionIds, exposedCapabilities, etc.)
 * and UI navigation/modal state (activeView, selectedAppId, modals, notice).
 *
 * Shared between:
 * - `main` (`key: 'app-center'`) slot (`useStore` + `actions` synthesized by ui-renderer)
 * - `plugins.row.config` (`key: 'dsh-app-center#app-center'`) slot
 * - Background `watchEvents` Typert stream & startup hydration in `src/client/index.ts`
 * - Client-side Cordis service `ctx.appCenterClient`
 */
import {
  defineStore,
  type BakedActions,
  type EngineStoreHandle,
  type EngineStoreInstance,
} from '@deepseek-ai/dsh-client-store'
import { enqueueToastItem, type ToastItem } from './Toast'
import {
  CURRENT_ONBOARDING_VERSION,
  DEFAULT_LLM_MAX_CONCURRENCY,
  DEFAULT_PLUGIN_SCOPES,
  normalizeLlmMaxConcurrency,
  normalizePluginScopes,
  type ActiveBuildSummary,
  type AppCapabilityCatalogEntry,
  type AppCenterStatePayload,
  type AppModelsState,
  type AppSummary,
  type BridgeStatusInfo,
  type BuiltinAppCatalogItem,
  type CapabilityApprovalRequest,
  type DefaultCuaPolicy,
  type DelegatedSessionInfo,
  type ExposedCapabilityInfo,
  type GlobalHotkeyBinding,
  type HelperStatusInfo,
  type HotkeyConflictInfo,
  type HubSessionItem,
  type LlmQueueStats,
  type PendingNavIntent,
  type PluginScopes,
  type UserMode,
  type VoiceStatusInfo,
} from './types'

export type AppCenterHomeTab = 'installed' | 'discover'

export type AppCenterPageView =
  | { kind: 'list' }
  | { kind: 'settings' }
  | { kind: 'troubleshoot'; initialError?: string; fromAppId?: string }
  | { kind: 'detail'; appId: string }
  | {
      kind: 'create'
      initialIdea?: string
      initialPrompt?: string
      sessionId?: string
      appId?: string
      appName?: string
      mentionedAppIds?: string[]
      openHistory?: boolean
      iterateApp?: { appId: string; appName: string }
    }

export interface AppCenterNotice {
  kind: 'status' | 'error'
  text: string
}

export interface AppCenterStoreState {
  // Synced backend state
  apps: AppSummary[]
  activeBuilds: ActiveBuildSummary[]
  hubSessions: HubSessionItem[]
  mode: UserMode | null
  onboardingCompletedVersion: number
  currentOnboardingVersion: number
  pluginScopes: Required<PluginScopes>
  appModels: AppModelsState | null
  llmMaxConcurrency: number
  llmQueue: LlmQueueStats | null
  builtinApps: BuiltinAppCatalogItem[]
  hotkeys: GlobalHotkeyBinding[]
  hotkeyConflicts: HotkeyConflictInfo[]
  helper: HelperStatusInfo | null
  bridge: BridgeStatusInfo | null
  voice: VoiceStatusInfo | null
  paths: { appsDir: string; applicationsDir: string } | null
  defaultCuaPolicy: DefaultCuaPolicy
  pendingApprovals: CapabilityApprovalRequest[]
  pendingNav: PendingNavIntent | null
  hiddenSessionIds: string[]
  exposedCapabilities: ExposedCapabilityInfo[]
  capabilityCatalog: AppCapabilityCatalogEntry[]
  delegatedSessions: DelegatedSessionInfo[]
  speechAvailable: boolean

  // UI view & modal state
  loading: boolean
  hydrated: boolean
  reopenedOnboarding: boolean
  activeView: AppCenterPageView
  homeTab: AppCenterHomeTab
  selectedAppId: string | null
  installModalOpen: boolean
  editingApp: AppSummary | null
  notice: AppCenterNotice | null
  toasts: ToastItem[]
}

export type AppCenterStoreActions = {
  applyFullState: (draft: AppCenterStoreState, payload: AppCenterStatePayload) => void
  setApps: (draft: AppCenterStoreState, apps: AppSummary[]) => void
  upsertApp: (draft: AppCenterStoreState, app: AppSummary) => void
  setActiveBuilds: (draft: AppCenterStoreState, builds: ActiveBuildSummary[]) => void
  setHubSessions: (draft: AppCenterStoreState, sessions: HubSessionItem[]) => void
  setHomeTab: (draft: AppCenterStoreState, tab: AppCenterHomeTab) => void
  setMode: (draft: AppCenterStoreState, mode: UserMode | null) => void
  setOnboarding: (
    draft: AppCenterStoreState,
    completedVersion: number,
    currentVersion?: number,
  ) => void
  setReopenedOnboarding: (draft: AppCenterStoreState, open: boolean) => void
  setPluginScopes: (draft: AppCenterStoreState, scopes: Partial<PluginScopes>) => void
  setAppModels: (draft: AppCenterStoreState, appModels: AppModelsState) => void
  setLlmConcurrency: (
    draft: AppCenterStoreState,
    maxConcurrency: number,
    queue?: LlmQueueStats | null,
  ) => void
  setBuiltinApps: (draft: AppCenterStoreState, builtins: BuiltinAppCatalogItem[]) => void
  setHotkeys: (
    draft: AppCenterStoreState,
    hotkeys: GlobalHotkeyBinding[],
    conflicts?: HotkeyConflictInfo[],
  ) => void
  setHelper: (draft: AppCenterStoreState, helper: HelperStatusInfo) => void
  setVoice: (draft: AppCenterStoreState, voice: VoiceStatusInfo) => void
  setDefaultCuaPolicy: (draft: AppCenterStoreState, policy: DefaultCuaPolicy) => void
  setPendingApprovals: (
    draft: AppCenterStoreState,
    approvals: CapabilityApprovalRequest[],
  ) => void
  removePendingApproval: (draft: AppCenterStoreState, approvalId: string) => void
  setPendingNav: (draft: AppCenterStoreState, nav: PendingNavIntent | null) => void
  setHiddenSessionIds: (draft: AppCenterStoreState, sessionIds: string[]) => void
  setExposedCapabilities: (
    draft: AppCenterStoreState,
    capabilities: ExposedCapabilityInfo[],
  ) => void
  setCapabilityCatalog: (
    draft: AppCenterStoreState,
    apps: AppCapabilityCatalogEntry[],
  ) => void
  upsertDelegatedSession: (
    draft: AppCenterStoreState,
    session: DelegatedSessionInfo,
  ) => void
  setLoading: (draft: AppCenterStoreState, loading: boolean) => void
  setView: (draft: AppCenterStoreState, view: AppCenterPageView) => void
  setInstallModalOpen: (draft: AppCenterStoreState, open: boolean) => void
  setEditingApp: (draft: AppCenterStoreState, app: AppSummary | null) => void
  setNotice: (draft: AppCenterStoreState, notice: AppCenterNotice | null) => void
  pushToast: (draft: AppCenterStoreState, kind: 'status' | 'error', text: string) => void
  dismissToast: (draft: AppCenterStoreState, id: string) => void
}

export type AppCenterStoreHandle = EngineStoreHandle<AppCenterStoreState, AppCenterStoreActions>
export type AppCenterStoreInstance = EngineStoreInstance<AppCenterStoreState, AppCenterStoreActions>
export type AppCenterBoundActions = BakedActions<AppCenterStoreState, AppCenterStoreActions>

export interface CreateAppCenterStoreOptions {
  initialMode?: UserMode | null
  initialOnboardingVersion?: number
}

export function createInitialAppCenterState(
  options?: CreateAppCenterStoreOptions,
): AppCenterStoreState {
  return {
    apps: [],
    activeBuilds: [],
    hubSessions: [],
    mode: options?.initialMode ?? null,
    onboardingCompletedVersion: options?.initialOnboardingVersion ?? 0,
    currentOnboardingVersion: CURRENT_ONBOARDING_VERSION,
    pluginScopes: { ...DEFAULT_PLUGIN_SCOPES },
    appModels: null,
    llmMaxConcurrency: DEFAULT_LLM_MAX_CONCURRENCY,
    llmQueue: null,
    builtinApps: [],
    hotkeys: [],
    hotkeyConflicts: [],
    helper: null,
    bridge: null,
    voice: null,
    paths: null,
    defaultCuaPolicy: 'ask',
    pendingApprovals: [],
    pendingNav: null,
    hiddenSessionIds: [],
    exposedCapabilities: [],
    capabilityCatalog: [],
    delegatedSessions: [],
    speechAvailable: false,

    loading: true,
    hydrated: false,
    reopenedOnboarding: false,
    activeView: { kind: 'list' },
    homeTab: 'installed',
    selectedAppId: null,
    installModalOpen: false,
    editingApp: null,
    notice: null,
    toasts: [],
  }
}

/**
 * Create one live `dsh-client-store` instance + shared `EngineStoreHandle` per plugin
 * activation (never module-global so plugin reloads stay clean).
 *
 * `handle.create()` returns the shared root `instance` so Slot components (`main` &
 * `plugins.row.config`), background `watchEvents` stream, dynamic sidebar sync, and
 * `ctx.appCenterClient` all observe the exact same reactive state tree.
 */
export function createAppCenterStore(options?: CreateAppCenterStoreOptions): {
  handle: AppCenterStoreHandle
  instance: AppCenterStoreInstance
} {
  const baseHandle = defineStore<AppCenterStoreState, AppCenterStoreActions>({
    init: () => createInitialAppCenterState(options),
    actions: {
      applyFullState: (draft, payload) => {
        draft.apps = Array.isArray(payload.apps) ? payload.apps : []
        if (Array.isArray(payload.builtinApps)) {
          draft.builtinApps = payload.builtinApps
        }
        draft.activeBuilds = Array.isArray(payload.activeBuilds) ? payload.activeBuilds : []
        if (Array.isArray(payload.hubSessions)) {
          draft.hubSessions = payload.hubSessions
        }
        draft.bridge = payload.bridge ?? null
        draft.voice = payload.voice ?? null
        draft.paths = payload.paths ?? null
        if (payload.defaultCuaPolicy === 'ask' || payload.defaultCuaPolicy === 'deny') {
          draft.defaultCuaPolicy = payload.defaultCuaPolicy
        }
        draft.pendingApprovals = Array.isArray(payload.pendingApprovals)
          ? payload.pendingApprovals
          : []
        draft.speechAvailable = Boolean(payload.speechAvailable)
        draft.pluginScopes = normalizePluginScopes(payload.pluginScopes)
        if (payload.appModels) {
          draft.appModels = payload.appModels
        }
        if (typeof payload.llmMaxConcurrency === 'number') {
          draft.llmMaxConcurrency = normalizeLlmMaxConcurrency(payload.llmMaxConcurrency)
        }
        if (payload.llmQueue) {
          draft.llmQueue = payload.llmQueue
        }
        if (payload.helper) {
          draft.helper = payload.helper
          if (Array.isArray(payload.helper.hotkeyConflicts)) {
            draft.hotkeyConflicts = payload.helper.hotkeyConflicts
          }
        }
        if (Array.isArray(payload.hotkeys)) {
          draft.hotkeys = payload.hotkeys
        }
        if (Array.isArray(payload.exposedCapabilities)) {
          draft.exposedCapabilities = payload.exposedCapabilities
        }
        if (
          typeof payload.currentOnboardingVersion === 'number'
          && payload.currentOnboardingVersion > 0
        ) {
          draft.currentOnboardingVersion = payload.currentOnboardingVersion
        }
        if (
          typeof payload.onboardingCompletedVersion === 'number'
          && payload.onboardingCompletedVersion >= 0
        ) {
          draft.onboardingCompletedVersion = payload.onboardingCompletedVersion
        }
        if (payload.pendingNav && typeof payload.pendingNav.view === 'string') {
          draft.pendingNav = payload.pendingNav
        }
        draft.hydrated = true
        draft.loading = false
      },
      setApps: (draft, apps) => {
        draft.apps = apps
      },
      upsertApp: (draft, app) => {
        const idx = draft.apps.findIndex((item) => item.id === app.id)
        if (idx >= 0) {
          draft.apps[idx] = app
        } else {
          draft.apps.push(app)
        }
      },
      setActiveBuilds: (draft, builds) => {
        draft.activeBuilds = builds
      },
      setHubSessions: (draft, sessions) => {
        draft.hubSessions = sessions
      },
      setHomeTab: (draft, tab) => {
        draft.homeTab = tab
      },
      setMode: (draft, mode) => {
        draft.mode = mode
      },
      setOnboarding: (draft, completedVersion, currentVersion) => {
        draft.onboardingCompletedVersion = completedVersion
        if (typeof currentVersion === 'number' && currentVersion > 0) {
          draft.currentOnboardingVersion = currentVersion
        }
      },
      setReopenedOnboarding: (draft, open) => {
        draft.reopenedOnboarding = open
      },
      setPluginScopes: (draft, scopes) => {
        draft.pluginScopes = normalizePluginScopes({ ...draft.pluginScopes, ...scopes })
      },
      setAppModels: (draft, appModels) => {
        draft.appModels = appModels
      },
      setLlmConcurrency: (draft, maxConcurrency, queue) => {
        draft.llmMaxConcurrency = normalizeLlmMaxConcurrency(maxConcurrency)
        if (queue !== undefined) {
          draft.llmQueue = queue
        }
      },
      setBuiltinApps: (draft, builtins) => {
        draft.builtinApps = builtins
      },
      setHotkeys: (draft, hotkeys, conflicts) => {
        draft.hotkeys = hotkeys
        if (conflicts !== undefined) {
          draft.hotkeyConflicts = conflicts
        }
      },
      setHelper: (draft, helper) => {
        draft.helper = helper
        if (Array.isArray(helper.hotkeyConflicts)) {
          draft.hotkeyConflicts = helper.hotkeyConflicts
        }
      },
      setVoice: (draft, voice) => {
        draft.voice = voice
        draft.speechAvailable = voice.sttAvailable
      },
      setDefaultCuaPolicy: (draft, policy) => {
        draft.defaultCuaPolicy = policy
      },
      setPendingApprovals: (draft, approvals) => {
        draft.pendingApprovals = approvals
      },
      removePendingApproval: (draft, approvalId) => {
        draft.pendingApprovals = draft.pendingApprovals.filter(
          (item) => item.approvalId !== approvalId,
        )
      },
      setPendingNav: (draft, nav) => {
        draft.pendingNav = nav
      },
      setHiddenSessionIds: (draft, sessionIds) => {
        draft.hiddenSessionIds = sessionIds
      },
      setExposedCapabilities: (draft, capabilities) => {
        draft.exposedCapabilities = capabilities
      },
      setCapabilityCatalog: (draft, apps) => {
        draft.capabilityCatalog = apps
      },
      upsertDelegatedSession: (draft, session) => {
        const idx = draft.delegatedSessions.findIndex((s) => s.sessionId === session.sessionId)
        if (idx >= 0) {
          draft.delegatedSessions[idx] = session
        } else {
          draft.delegatedSessions.unshift(session)
        }
      },
      setLoading: (draft, loading) => {
        draft.loading = loading
      },
      setView: (draft, view) => {
        draft.activeView = view
        draft.selectedAppId =
          view.kind === 'detail'
            ? view.appId
            : view.kind === 'create'
              ? view.appId ?? view.iterateApp?.appId ?? null
              : null
      },
      setInstallModalOpen: (draft, open) => {
        draft.installModalOpen = open
      },
      setEditingApp: (draft, app) => {
        draft.editingApp = app
      },
      setNotice: (draft, notice) => {
        draft.notice = notice
        if (notice && notice.text.trim()) {
          draft.toasts = enqueueToastItem(draft.toasts, notice.kind, notice.text)
        }
      },
      pushToast: (draft, kind, text) => {
        draft.toasts = enqueueToastItem(draft.toasts, kind, text)
      },
      dismissToast: (draft, id) => {
        draft.toasts = draft.toasts.filter((item) => item.id !== id)
      },
    },
  })

  const instance = baseHandle.create()
  const handle: AppCenterStoreHandle = {
    spec: baseHandle.spec,
    create: () => instance,
  }
  return { handle, instance }
}
