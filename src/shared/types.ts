/**
 * Shared types between dsh-app-center Host, Client UI, and macOS Runtime Bridge.
 */

export type UserMode = 'ordinary' | 'professional'

export type AppCapabilityKey =
  | 'agent'
  | 'stt'
  | 'tts'
  | 'cua'
  | 'schedule'
  | 'mcp'
  | 'skills'
  | 'workspace'

export const ALL_APP_CAPABILITIES: readonly AppCapabilityKey[] = [
  'agent',
  'stt',
  'tts',
  'cua',
  'schedule',
  'mcp',
  'skills',
  'workspace',
] as const

export const HIGH_RISK_CAPABILITIES: readonly AppCapabilityKey[] = ['cua'] as const

export type AppCapabilities = Record<AppCapabilityKey, boolean>

export type CuaPolicy = 'ask' | 'allow_always' | 'deny'
export type DefaultCuaPolicy = 'ask' | 'deny'
export type AppFormFactor = 'window' | 'floating' | 'tray'
export type AppDisplayMode = 'sidebar' | 'app' | 'both'
export type AppSourceKind = 'created' | 'builtin' | 'github' | 'npm' | 'archive' | 'local'
export type InstallSourceType = 'github' | 'npm' | 'archive' | 'local'
export type PluginScopeMode = 'all' | 'app-center-only'

export interface PluginScopes {
  betterPtc: PluginScopeMode
  betterAsk: PluginScopeMode
  visualChat?: PluginScopeMode
}

export type GlobalHotkeyAction = 'toggle-floating' | 'focus-app' | 'custom'

export interface GlobalHotkeyBinding {
  id: string
  appId: string
  shortcut: string
  action: GlobalHotkeyAction
  label: string
  enabled: boolean
}

export interface HotkeyConflictInfo {
  id: string
  shortcut: string
  error: string
}

export interface HelperStatusInfo {
  installed: boolean
  running: boolean
  pid?: number
  port?: number
  bundlePath: string
  binarySha?: string
  micPermission?: 'authorized' | 'denied' | 'notDetermined' | 'unknown'
  accessibilityTrusted?: boolean
  hotkeys?: string[]
  floatingPanels?: string[]
  hotkeyConflicts?: HotkeyConflictInfo[]
  error?: string
}

export interface AppSourceMetadata {
  kind: AppSourceKind
  location?: string
  ref?: string
  subpath?: string
  version?: string
  builtinId?: string
  installedAt?: string
  updatedAt?: string
}

export interface BuiltinAppCatalogItem {
  id: string
  name: string
  description: string
  version: string
  category?: string
  highlights?: string[]
  icon?: string
  iconSvg?: string
  iconDataUrl?: string
  capabilities: AppCapabilities
  hasMainView: boolean
  suggestedDisplayMode: AppDisplayMode
  installed: boolean
  installedAppId?: string
  installedVersion?: string
  hasUpdate: boolean
}

export interface InstallAppCandidate {
  index: number
  id: string
  name: string
  description: string
  version: string
  icon?: string
  iconSvg?: string
  iconDataUrl?: string
  capabilities: AppCapabilities
  hasMainView: boolean
  suggestedDisplayMode: AppDisplayMode
  source: AppSourceMetadata
  subpath?: string
  alreadyInstalled?: boolean
}

export interface InstallPreviewPayload {
  stagingId: string
  candidates: InstallAppCandidate[]
}

export interface VoiceStatusInfo {
  sttAvailable: boolean
  sttProvider: string | null
  sttIsRemote: boolean
  ttsAvailable: boolean
  ttsProvider: string | null
  ttsIsRemote: boolean
}

export type AppTitleBarStyle = 'default' | 'hiddenInset' | 'frameless'
export type AppVibrancyStyle = 'none' | 'hud' | 'popover' | 'sidebar' | 'underWindow'
export type AppWindowLevel = 'normal' | 'floating' | 'desktop'

export interface AppWindowConfig {
  width?: number
  height?: number
  minWidth?: number
  minHeight?: number
  resizable?: boolean
  showOnLaunch?: boolean
  hideOnClose?: boolean
  hideOnBlur?: boolean
  title?: string
  titleBarStyle?: AppTitleBarStyle
  transparent?: boolean
  vibrancy?: AppVibrancyStyle
  cornerRadius?: number
  shadow?: boolean
  alwaysOnTop?: boolean
  windowLevel?: AppWindowLevel
  movableByBackground?: boolean
  quickEdit?: boolean
}

export interface AppFloatingConfig {
  enabled?: boolean
  entry?: string
  width?: number
  height?: number
  x?: number
  y?: number
  alwaysOnTop?: boolean
  windowLevel?: AppWindowLevel
  nonActivating?: boolean
  showOnLaunch?: boolean
  hideOnBlur?: boolean
  title?: string
  shortcut?: string
  titleBarStyle?: AppTitleBarStyle
  transparent?: boolean
  vibrancy?: AppVibrancyStyle
  cornerRadius?: number
  shadow?: boolean
  movableByBackground?: boolean
}

export interface AppTrayConfig {
  enabled?: boolean
  title?: string
  tooltip?: string
  icon?: string
  hideOnClose?: boolean
  popover?: boolean
}

export interface AppHotkeyConfig {
  id: string
  shortcut: string
  action?: string
  label?: string
}

export interface AppRuntimeConfig {
  type: 'native-shell' | 'custom'
  entry?: string
  window?: AppWindowConfig
  floating?: AppFloatingConfig
  tray?: AppTrayConfig
  hotkeys?: AppHotkeyConfig[]
  executable?: string
}

export interface AppManifestV2 {
  schemaVersion: 1 | 2
  id: string
  name: string
  description: string
  version: string
  icon: string
  displayMode?: AppDisplayMode
  hasMainView?: boolean
  source?: AppSourceMetadata
  category?: string
  highlights?: string[]
  createdAt?: string
  updatedAt?: string
  mode?: UserMode
  runtime?: AppRuntimeConfig
  capabilities?: Partial<AppCapabilities>
  permissions?: {
    cuaPolicy?: CuaPolicy
  }
}

export type AppSessionRole = 'build' | 'runtime'

export interface AppSessionInfo {
  id: string
  title: string
  initialPrompt?: string
  scopeKey?: string
  hidden?: boolean
  preview?: string
  pinned?: boolean
  messageCount?: number
  role: AppSessionRole
  running: boolean
  cwd?: string
  agentPreset?: string
  createdAt?: string | number
  updatedAt?: string | number
}

export interface ActiveBuildSummary {
  appId: string
  appName: string
  sessionId: string
  title?: string
  initialPrompt?: string
  running: boolean
  phase?: LiveBuildActivity['phase']
  detail?: string
  updatedAt?: string
}

export interface LiveBuildActivity {
  phase: 'thinking' | 'tool' | 'subagent' | 'approval' | 'question' | 'idle'
  toolName?: string
  detail?: string
  activeSubagents: number
  elapsedMs?: number
  lastActivityAt?: number
  recentActions?: string[]
}

export interface ModelReasoningEffort {
  id: string
  name: string
  description?: string
}

export interface ModelReasoningSpec {
  efforts: ModelReasoningEffort[]
  defaultEffort?: string
}

export interface ModelCatalogItem {
  id: string
  name: string
  description?: string
  reasoning?: ModelReasoningSpec
}

export interface ModelProviderGroup {
  id: string
  name: string
  models: ModelCatalogItem[]
}

export interface ModelCatalogFailure {
  id: string
  name: string
  message: string
}

export interface ModelSelectionChoice {
  provider: string
  model: string
  reasoningEffort?: string
}

export type AppModelRole = 'primary' | 'auxiliary'

export interface AppModelsConfig {
  primary: ModelSelectionChoice | null
  auxiliary: ModelSelectionChoice | null
}

export interface AppModelsState {
  configured: AppModelsConfig
  effective: {
    primary: ModelSelectionChoice | null
    auxiliary: ModelSelectionChoice | null
  }
}

export interface LlmQueueStats {
  active: number
  queued: number
  maxConcurrency: number
}

export interface ModelCatalogPayload {
  default: ModelSelectionChoice | null
  routableProviders: string[]
  groups: ModelProviderGroup[]
  failures: ModelCatalogFailure[]
}

export interface ContextInjectionRecord {
  id: string
  label: string
  tags?: string[]
  content: string
}

export type AgentContextInjection = ContextInjectionRecord

export interface ExtractedPtcSubCall {
  id: string
  name: string
  summary?: string
  input?: string
  output?: string
  status?: 'running' | 'done' | 'error'
  durationMs?: number
}

export interface ExtractedToolTrace {
  id?: string
  name: string
  status?: 'running' | 'done' | 'error' | string
  summary?: string
  code?: string
  input?: string
  output?: string
  durationMs?: number
  subCalls?: ExtractedPtcSubCall[]
}

export interface ExtractedSessionMessage {
  id: string
  role: 'user' | 'assistant'
  text: string
  reasoning?: string
  reasoningDurationMs?: number
  streaming?: boolean
  content?: unknown
  seq?: number
  timestamp?: string
  createdAt?: string
  durationMs?: number
  turnDurationMs?: number
  contextInjections?: ContextInjectionRecord[]
  tools?: ExtractedToolTrace[]
  visuals?: Array<Record<string, unknown>>
}

export interface CreationPromptStatus {
  running: boolean
  timeline: TimelineView | null
  lastError?: string
  lastAssistantText?: string
  messages?: ExtractedSessionMessage[]
  appId?: string
  appName?: string
  title?: string
  initialPrompt?: string
  bundleInstalled?: boolean
  pendingInput?: Array<'approval' | 'question' | 'other'>
  liveActivity?: LiveBuildActivity
}

export type CreationPromptStatusResult = CreationPromptStatus

export interface AppSummary {
  id: string
  name: string
  description: string
  version: string
  icon: string
  iconSvg?: string
  iconDataUrl?: string
  appDir: string
  bundlePath: string
  bundleInstalled: boolean
  running?: boolean
  runtimeType: 'native-shell' | 'custom'
  formFactor: AppFormFactor
  displayMode: AppDisplayMode
  hasMainView: boolean
  source?: AppSourceMetadata
  embedUrl?: string
  primaryShortcut?: string
  capabilities: AppCapabilities
  cuaPolicy: CuaPolicy
  mode?: UserMode
  createdAt: string
  updatedAt: string
  buildSessionCount: number
  runtimeSessionCount: number
  runningSessionCount: number
}

export interface AppDetail {
  app: AppSummary
  manifest: AppManifestV2
  sessions: {
    build: AppSessionInfo[]
    runtime: AppSessionInfo[]
  }
}

export type CapabilityApprovalDecision = 'allow_once' | 'allow_always' | 'deny'

export interface CapabilityApprovalRequest {
  approvalId: string
  appId: string
  appName: string
  capability: AppCapabilityKey
  action: string
  summary: string
  details?: Record<string, unknown>
  createdAt: number
  expiresAt: number
}

export interface BridgeStatusInfo {
  running: boolean
  host: string
  port: number
  httpUrl: string
  wsUrl: string
  startedAt: string
  runtimeFile: string
}

export interface BridgeRuntimeFile {
  version: 1
  pid: number
  host: string
  port: number
  httpUrl: string
  wsUrl: string
  startedAt: string
}

/* ---------------- Timeline Projection (mirrors @deepseek-ai/dsh-timeline) ---------------- */

export type TimelineTaskStatus =
  | 'pending'
  | 'active'
  | 'paused'
  | 'blocked'
  | 'done'
  | 'retired'

export interface TimelineTask {
  id: string
  parent: string | null
  title: string
  description?: string
  status: TimelineTaskStatus
  done?: [number, number]
  timeShare?: number
  remaining?: number
  mode?: 'serial' | 'parallel'
  note?: string
  details?: string
  priority?: 'P0' | 'P1' | 'P2' | 'P3' | null
  createdAt?: number
  updatedAt?: number
  history?: Array<Record<string, unknown>>
}

export interface TimelineTree {
  id: string
  title?: string
  tasks: TimelineTask[]
  createdAt?: number
  updatedAt?: number
}

export interface TimelineView {
  trees: TimelineTree[]
  annotations?: Array<Record<string, unknown>>
  activeTreeId: string | null
  reports?: Array<Record<string, unknown>>
  error: string | null
}

/* ---------------- Visual Ask-User Contract ---------------- */

export interface VisualFilePayload {
  path: string
  resolvedPath?: string
  html?: string
  error?: string
}

export interface VisualAskOption {
  label: string
  description?: string
  visualPath?: string
  visual?: VisualFilePayload
}

export interface VisualAskQuestion {
  id: string
  header?: string
  question: string
  detail?: string
  multiSelect?: boolean
  visualPath?: string
  visualLayout?: 'grid' | 'split' | 'tabs'
  allowTextOnly?: boolean
  visual?: VisualFilePayload
  options: VisualAskOption[]
}

export interface VisualAskRequestEvent {
  sessionId: string
  callId: string
  questions: VisualAskQuestion[]
  better?: Record<string, unknown>
}

/* ---------------- Host <-> Client RPC Contract (`/app-center`) ---------------- */

export interface PendingNavIntent {
  view: 'troubleshoot' | 'create' | 'detail' | 'list'
  appId?: string
  sessionId?: string
  error?: string
  createdAt: string
}

export interface DiagnosticCheckItem {
  id: string
  title: string
  status: 'ok' | 'warn' | 'error'
  summary: string
  detail?: string
  fixable?: boolean
}

export interface DiagnosticsReport {
  checkedAt: string
  overall: 'ok' | 'warn' | 'error'
  checks: DiagnosticCheckItem[]
  bridgeUrl?: string
}

export interface AppCenterStatePayload {
  mode: UserMode | null
  onboardingCompletedVersion: number
  currentOnboardingVersion: number
  pluginScopes: PluginScopes
  appModels: AppModelsState
  llmMaxConcurrency: number
  llmQueue?: LlmQueueStats
  builtinApps: BuiltinAppCatalogItem[]
  hotkeys?: GlobalHotkeyBinding[]
  helper?: HelperStatusInfo
  bridge: BridgeStatusInfo | null
  apps: AppSummary[]
  activeBuilds?: ActiveBuildSummary[]
  pendingApprovals: CapabilityApprovalRequest[]
  pendingNav?: PendingNavIntent | null
  speechAvailable: boolean
  voice: VoiceStatusInfo
  paths: {
    appsDir: string
    applicationsDir: string
  }
  defaultCuaPolicy: DefaultCuaPolicy
}

export type AppCenterRpcMethod =
  | 'getState'
  | 'setMode'
  | 'completeOnboarding'
  | 'setPluginScopes'
  | 'listApps'
  | 'getApp'
  | 'startCreate'
  | 'startIterate'
  | 'launchApp'
  | 'quitApp'
  | 'repackApp'
  | 'deleteApp'
  | 'updateAppMeta'
  | 'updateCapabilities'
  | 'resolveApproval'
  | 'readVisualFile'
  | 'getCreationPromptStatus'
  | 'syncVoiceRemote'
  | 'setDefaultCuaPolicy'
  | 'openPathInFinder'
  | 'runDiagnostics'
  | 'autoFixDiagnostics'
  | 'consumePendingNav'
  | 'getModelCatalog'
  | 'selectSessionModel'
  | 'setAppModels'
  | 'setLlmMaxConcurrency'
  | 'inspectInstallSource'
  | 'confirmInstallApp'
  | 'cancelInstallStaging'
  | 'checkAppUpdate'
  | 'updateInstalledApp'
  | 'listBuiltinApps'
  | 'installBuiltinApp'
  | 'pickLocalInstallPath'
  | 'listHotkeys'
  | 'setHotkey'
  | 'removeHotkey'
  | 'getHelperStatus'
  | 'ensureHelperInstalled'
  | 'openAppFloating'
  | 'closeAppFloating'
  | 'listHiddenSessionIds'

export interface AppCenterRpcParams {
  getState: Record<string, never> | undefined
  setMode: { mode: UserMode }
  completeOnboarding: {
    version: number
    mode: UserMode
    pluginScopes: PluginScopes
  }
  setPluginScopes: {
    pluginScopes: Partial<PluginScopes>
  }
  listApps: Record<string, never> | undefined
  getApp: { appId: string }
  startCreate: {
    idea: string
    mode?: UserMode
    name?: string
    skipSelfVerify?: boolean
    model?: ModelSelectionChoice
  }
  startIterate: {
    appId: string
    instruction?: string
    skipSelfVerify?: boolean
    model?: ModelSelectionChoice
  }
  launchApp: { appId: string }
  quitApp: { appId: string }
  repackApp: { appId: string; relaunch?: boolean }
  deleteApp: { appId: string; removeFiles?: boolean }
  updateAppMeta: {
    appId: string
    name?: string
    description?: string
    iconSvg?: string
    iconDataUrl?: string
    displayMode?: AppDisplayMode
  }
  updateCapabilities: {
    appId: string
    capabilities: Partial<AppCapabilities>
    cuaPolicy?: CuaPolicy
  }
  resolveApproval: {
    approvalId: string
    decision: CapabilityApprovalDecision
  }
  readVisualFile: {
    sessionId?: string
    appId?: string
    visualPath: string
  }
  getCreationPromptStatus: {
    sessionId: string
  }
  syncVoiceRemote: Record<string, never> | undefined
  setDefaultCuaPolicy: {
    policy: DefaultCuaPolicy
  }
  openPathInFinder: {
    target: 'appsDir' | 'applicationsDir' | 'appDir' | 'bundle'
    appId?: string
  }
  runDiagnostics: Record<string, never> | undefined
  autoFixDiagnostics: { checkIds?: string[] } | undefined
  consumePendingNav: Record<string, never> | undefined
  getModelCatalog: Record<string, never> | undefined
  selectSessionModel: {
    sessionId: string
    provider: string
    model: string
    reasoningEffort?: string
  }
  setAppModels: {
    primary?: ModelSelectionChoice | null
    auxiliary?: ModelSelectionChoice | null
  }
  setLlmMaxConcurrency: {
    maxConcurrency: number
  }
  inspectInstallSource: {
    sourceType: InstallSourceType
    location: string
    ref?: string
    subpath?: string
  }
  confirmInstallApp: {
    stagingId: string
    candidateIndex?: number
    appId?: string
    name?: string
    displayMode: AppDisplayMode
    overwrite?: boolean
  }
  cancelInstallStaging: {
    stagingId: string
  }
  checkAppUpdate: {
    appId: string
  }
  updateInstalledApp: {
    appId: string
  }
  listBuiltinApps: Record<string, never> | undefined
  installBuiltinApp: {
    builtinId: string
    displayMode?: AppDisplayMode
    overwrite?: boolean
  }
  pickLocalInstallPath: {
    kind: 'directory' | 'archive'
  }
  listHotkeys: Record<string, never> | undefined
  setHotkey: {
    binding: GlobalHotkeyBinding
  }
  removeHotkey: {
    id: string
  }
  getHelperStatus: Record<string, never> | undefined
  ensureHelperInstalled: {
    relaunch?: boolean
  } | undefined
  openAppFloating: {
    appId: string
    mode?: 'capsule' | 'panel'
    width?: number
    height?: number
    x?: number
    y?: number
    entry?: string
  }
  closeAppFloating: {
    appId: string
  }
  listHiddenSessionIds: Record<string, never> | undefined
}

export interface AppCenterRpcResults {
  getState: AppCenterStatePayload
  setMode: { mode: UserMode }
  completeOnboarding: {
    onboardingCompletedVersion: number
    mode: UserMode
    pluginScopes: PluginScopes
  }
  setPluginScopes: {
    pluginScopes: PluginScopes
  }
  listApps: { apps: AppSummary[] }
  getApp: AppDetail
  startCreate: {
    appId: string
    appDir: string
    sessionId: string
    presetId: string
  }
  startIterate: {
    sessionId: string
    presetId: string
  }
  launchApp: {
    bundlePath: string
    launched: boolean
    mode?: AppDisplayMode
  }
  quitApp: {
    quitAttempted: boolean
    signaledPids: number[]
  }
  repackApp: {
    bundlePath: string
    signed: boolean
    relaunched?: boolean
  }
  deleteApp: {
    deleted: true
  }
  updateAppMeta: {
    app: AppSummary
  }
  updateCapabilities: {
    app: AppSummary
  }
  resolveApproval: {
    ok: true
  }
  readVisualFile: {
    html: string
    resolvedPath: string
  }
  getCreationPromptStatus: CreationPromptStatus
  syncVoiceRemote: {
    voice: VoiceStatusInfo
  }
  setDefaultCuaPolicy: {
    defaultCuaPolicy: DefaultCuaPolicy
  }
  openPathInFinder: {
    opened: boolean
    path: string
  }
  runDiagnostics: DiagnosticsReport
  autoFixDiagnostics: {
    fixed: string[]
    report: DiagnosticsReport
  }
  consumePendingNav: {
    nav: PendingNavIntent | null
  }
  getModelCatalog: ModelCatalogPayload
  selectSessionModel: {
    ok: boolean
  }
  setAppModels: {
    appModels: AppModelsState
  }
  setLlmMaxConcurrency: {
    llmMaxConcurrency: number
    llmQueue: LlmQueueStats
  }
  inspectInstallSource: InstallPreviewPayload
  confirmInstallApp: {
    app: AppSummary
  }
  cancelInstallStaging: {
    canceled: boolean
  }
  checkAppUpdate: {
    hasUpdate: boolean
    currentVersion: string
    latestVersion?: string
    reason?: string
  }
  updateInstalledApp: {
    app: AppSummary
  }
  listBuiltinApps: {
    builtins: BuiltinAppCatalogItem[]
  }
  installBuiltinApp: {
    app: AppSummary
  }
  pickLocalInstallPath: {
    path: string | null
  }
  listHotkeys: {
    hotkeys: GlobalHotkeyBinding[]
    conflicts: HotkeyConflictInfo[]
  }
  setHotkey: {
    binding: GlobalHotkeyBinding
    hotkeys: GlobalHotkeyBinding[]
    conflicts: HotkeyConflictInfo[]
  }
  removeHotkey: {
    removed: boolean
    hotkeys: GlobalHotkeyBinding[]
    conflicts: HotkeyConflictInfo[]
  }
  getHelperStatus: HelperStatusInfo
  ensureHelperInstalled: HelperStatusInfo
  openAppFloating: {
    ok: boolean
    visible: boolean
  }
  closeAppFloating: {
    ok: boolean
    visible: boolean
  }
  listHiddenSessionIds: {
    sessionIds: string[]
  }
}

export interface AppCenterRpcError {
  code: string
  message: string
  details: Record<string, unknown>
}

export type AppCenterRpcResponse<M extends AppCenterRpcMethod> =
  | { ok: true; value: AppCenterRpcResults[M] }
  | { ok: false; error: AppCenterRpcError }

export const APP_CENTER_RPC_CHANNEL = '/app-center'
export const APP_CENTER_MODE_STORAGE_KEY = 'dsh-app-center.mode.v1'
export const APP_CENTER_ONBOARDING_VERSION_STORAGE_KEY = 'dsh-app-center.onboardingVersion.v1'
export const APP_CENTER_SKIP_VERIFY_STORAGE_KEY = 'dsh-app-center.skipSelfVerify.v1'
export const APP_CENTER_AUTO_VERIFY_STORAGE_KEY = 'dsh-app-center.autoVerify.v1'
export const CURRENT_ONBOARDING_VERSION = 3
export const DEFAULT_LLM_MAX_CONCURRENCY = 20
export const MIN_LLM_MAX_CONCURRENCY = 1
export const MAX_LLM_MAX_CONCURRENCY = 100

export function normalizeLlmMaxConcurrency(value: unknown): number {
  const num = typeof value === 'number' ? value : Number(value)
  if (!Number.isFinite(num)) return DEFAULT_LLM_MAX_CONCURRENCY
  return Math.max(MIN_LLM_MAX_CONCURRENCY, Math.min(MAX_LLM_MAX_CONCURRENCY, Math.floor(num)))
}

export const DEFAULT_PLUGIN_SCOPES: Required<PluginScopes> = {
  betterPtc: 'app-center-only',
  betterAsk: 'app-center-only',
  visualChat: 'all',
}
export const PRESET_ORDINARY_ID = 'app-center-ordinary'
export const PRESET_PROFESSIONAL_ID = 'app-center-professional'

export function normalizePluginScopes(input?: Partial<PluginScopes> | null): Required<PluginScopes> {
  return {
    betterPtc: input?.betterPtc === 'all' ? 'all' : 'app-center-only',
    betterAsk: input?.betterAsk === 'all' ? 'all' : 'app-center-only',
    visualChat: input?.visualChat === 'app-center-only' ? 'app-center-only' : 'all',
  }
}

export function deriveHasMainView(manifest: Pick<AppManifestV2, 'hasMainView' | 'runtime'>): boolean {
  if (typeof manifest.hasMainView === 'boolean') return manifest.hasMainView
  const rt = manifest.runtime
  if (!rt) return true
  if (rt.type === 'custom' && !rt.entry) return false
  if (rt.window?.showOnLaunch === false && (rt.tray?.enabled || rt.floating?.enabled)) {
    return false
  }
  return Boolean(rt.entry ?? 'ui/index.html')
}

export function resolveDisplayMode(
  manifest: Pick<AppManifestV2, 'displayMode' | 'hasMainView' | 'runtime'>,
  fallbackForLegacyBundleInstalled = false,
): AppDisplayMode {
  const hasMain = deriveHasMainView(manifest)
  if (!hasMain) return 'app'
  if (
    manifest.displayMode === 'sidebar' ||
    manifest.displayMode === 'app' ||
    manifest.displayMode === 'both'
  ) {
    return manifest.displayMode
  }
  return fallbackForLegacyBundleInstalled ? 'app' : 'sidebar'
}

export function normalizeCapabilities(
  input?: Partial<AppCapabilities> | null,
): AppCapabilities {
  return {
    agent: Boolean(input?.agent ?? true),
    stt: Boolean(input?.stt ?? false),
    tts: Boolean(input?.tts ?? false),
    cua: Boolean(input?.cua ?? false),
    schedule: Boolean(input?.schedule ?? false),
    mcp: Boolean(input?.mcp ?? false),
    skills: Boolean(input?.skills ?? false),
    workspace: Boolean(input?.workspace ?? true),
  }
}
