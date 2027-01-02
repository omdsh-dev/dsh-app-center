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
export type AppDisplayMode = 'sidebar' | 'app' | 'both' | 'floating'
export type AppSourceKind = 'created' | 'builtin' | 'github' | 'npm' | 'archive' | 'local'
export type InstallSourceType = 'github' | 'npm' | 'archive' | 'local'
export type PluginScopeMode = 'all' | 'app-center-only'

export interface PluginScopes {
  betterPtc: PluginScopeMode
  betterAsk: PluginScopeMode
  visualChat?: PluginScopeMode
}

export const SYSTEM_HOTKEY_APP_ID = '__system__'
export const HOTKEY_RUNNER_APP_ID = '__hotkey_runner__'
export const APP_CENTER_HUB_APP_ID = '__app_center_hub__'

export type HotkeyScope = 'system' | 'app'

export type HotkeyInputSource =
  | 'prompt'
  | 'screenshot-screen'
  | 'screenshot-region'
  | 'clipboard'
  | 'selection'
  | 'voice'

export const ALL_HOTKEY_INPUT_SOURCES: readonly HotkeyInputSource[] = [
  'prompt',
  'screenshot-screen',
  'screenshot-region',
  'clipboard',
  'selection',
  'voice',
] as const

export type HotkeyWorkflowStepKind =
  | 'app-capability'
  | 'ai-prompt'
  | 'delegate-dsh'
  | 'clipboard-write'
  | 'open-app'
  | 'toggle-floating'

export type HelperPermissionKind = 'microphone' | 'system-audio' | 'screen-recording' | 'accessibility'

export type AudioCaptureSource = 'mic' | 'system' | 'both'

export interface AudioProcessSourceInfo {
  pid: number
  name: string
  bundleId?: string
  isAudioActive?: boolean
}

export interface AudioDeviceInfo {
  id: string
  name: string
}

export interface AudioSourcesResult {
  ok: boolean
  systemAudioSupported: boolean
  systemAudioBackend?: 'coreaudio-tap' | 'screencapturekit'
  micPermission?: string
  screenRecordingGranted?: boolean
  microphones: AudioDeviceInfo[]
  apps: AudioProcessSourceInfo[]
}

export type GlobalHotkeyAction = 'toggle-floating' | 'focus-app' | 'workflow' | 'custom'

export interface HotkeyWorkflowStep {
  /** Step kind; defaults to 'app-capability' when omitted for backward compatibility. */
  kind?: HotkeyWorkflowStepKind
  /** Target app identifier (for 'app-capability', 'open-app', 'toggle-floating'). */
  appId?: string
  /** Target capability action name (for 'app-capability'). */
  action?: string
  /** Input payload for 'app-capability'; supports {{input.*}}, {{prev.*}}, {{steps[i].*}}. */
  input?: Record<string, unknown>
  /** Prompt template for 'ai-prompt' or 'delegate-dsh'. */
  prompt?: string
  /** Optional system prompt for 'ai-prompt'. */
  systemPrompt?: string
  /** Include collected images in 'ai-prompt' or 'delegate-dsh' (default true when images exist). */
  includeImages?: boolean
  /** Stream/show result in floating runner UI for 'ai-prompt' (default true). */
  showResult?: boolean
  /** Direct LLM model role for 'ai-prompt' (default 'primary'). */
  role?: AppModelRole
  /** Optional title template for 'delegate-dsh'. */
  title?: string
  /** Text template for 'clipboard-write' (e.g. '{{prev.text}}'). */
  text?: string
  /** Human-readable label for this workflow step. */
  label?: string
}

export type HotkeyPreCaptureMode = 'region' | 'screen'

export interface GlobalHotkeyBinding {
  id: string
  /** Hotkey tier: 'system' (universal cross-app) or 'app' (app-scoped). */
  scope?: HotkeyScope
  /** Owning app identifier, or '__system__' for system universal hotkeys. */
  appId: string
  shortcut: string
  action: GlobalHotkeyAction
  label: string
  enabled: boolean
  /** Optional declarative pre-capture executed before opening the app's floating window. */
  preCapture?: HotkeyPreCaptureMode
  /** True for default hotkeys declared in app.json (cannot be deleted, only disabled/rebound/reset). */
  builtin?: boolean
  /** Original default shortcut from app.json so users can reset after rebinding. */
  defaultShortcut?: string
  /** Optional natural-language prompt used to generate a workflow hotkey. */
  prompt?: string
  /** Composable pre-input collectors executed before workflow steps. */
  inputs?: HotkeyInputSource[]
  /** Ordered mixed workflow steps for action === 'workflow'. */
  steps?: HotkeyWorkflowStep[]
}

export type HotkeyRunnerStatus =
  | 'collecting'
  | 'permission_required'
  | 'awaiting_input'
  | 'running'
  | 'streaming'
  | 'completed'
  | 'error'

export interface HotkeyCollectedImage {
  index: number
  source: 'screenshot-screen' | 'screenshot-region' | 'clipboard'
  dataUrl: string
  mimeType: string
  width?: number
  height?: number
}

export interface HotkeyCollectedInputs {
  text: string
  clipboard?: {
    kind: 'image' | 'files' | 'text' | 'empty'
    text?: string
    files?: string[]
    hasImage?: boolean
  }
  selection?: string
  files?: string[]
  images: HotkeyCollectedImage[]
}

export interface HotkeyRunnerStepState {
  index: number
  kind: HotkeyWorkflowStepKind
  label: string
  appId?: string
  action?: string
  status: 'pending' | 'running' | 'done' | 'error'
  summary?: string
  error?: string
}

export interface HotkeyRunnerMessage {
  id: string
  role: 'user' | 'assistant'
  text: string
  streaming?: boolean
  createdAt: number
}

export interface HotkeyRunState {
  runId: string
  bindingId: string
  bindingLabel: string
  shortcut: string
  scope: HotkeyScope
  appId: string
  status: HotkeyRunnerStatus
  hudMode: boolean
  autoRecordVoice: boolean
  inputs: HotkeyInputSource[]
  collected: HotkeyCollectedInputs
  steps: HotkeyRunnerStepState[]
  outputText: string
  summaryText?: string
  messages: HotkeyRunnerMessage[]
  missingPermission?: HelperPermissionKind
  error?: string
  delegatedSessionId?: string
  speechAvailable: boolean
  updatedAt: number
}

export function resolveHotkeyScope(
  binding: Pick<GlobalHotkeyBinding, 'scope' | 'appId'>,
): HotkeyScope {
  if (binding.scope === 'system' || binding.appId === SYSTEM_HOTKEY_APP_ID) {
    return 'system'
  }
  return 'app'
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
  systemAudioBackend?: 'coreaudio-tap' | 'screencapturekit'
  screenRecordingGranted?: boolean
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
  packageName?: string
  category?: string
  highlights?: string[]
  icon?: string
  iconSvg?: string
  iconDataUrl?: string
  primaryShortcut?: string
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
  /** Optional declarative native screen capture performed before opening the floating window. */
  preCapture?: HotkeyPreCaptureMode
}

export type AppHotkeySpec = AppHotkeyConfig

export interface AppRuntimeConfig {
  type: 'native-shell' | 'custom'
  entry?: string
  window?: AppWindowConfig
  floating?: AppFloatingConfig
  tray?: AppTrayConfig
  hotkeys?: AppHotkeyConfig[]
  executable?: string
}

export type AppProvidedActionMode = 'headless' | 'ui-rpc'
export type AppProvidedActionWakeMode = 'auto' | 'sidebar' | 'floating' | 'app' | 'none'
export type AppProvidedActionUiContext = 'screenshot' | 'file' | 'text'

export interface AppProvidedActionScreenshotMeta {
  label?: string
  description?: string
  imageParam?: string
  textParam?: string
  category?: string
}

export interface AppProvidedAction {
  name: string
  /** Optional friendly human-readable label (e.g. "搜索笔记"). */
  title?: string
  description: string
  mode: AppProvidedActionMode
  /** Relative path inside appDir for headless Node handler script (e.g. 'handlers/search-notes.mjs'). */
  handler?: string
  /** Wake strategy when ui-rpc APP is offline (default 'auto'). */
  wakeMode?: AppProvidedActionWakeMode
  /** Execution timeout in ms (default 15000, max 60000). */
  timeoutMs?: number
  /** JSON Schema describing input parameters. */
  inputSchema: Record<string, unknown>
  /** Optional JSON Schema describing the action's output. */
  outputSchema?: Record<string, unknown>
  /** True when the action performs no mutations. */
  readOnly?: boolean
  /** Default exposure to other App Center APPs (default true). */
  allowOtherApps?: boolean
  /** Default exposure as a DSH Agent tool (default false). */
  allowDsh?: boolean
  /** Default exposure to other DSH plugins via appCenterCapabilities (default true). */
  allowPlugins?: boolean
  /** Expose this action as a scoped agent tool ONLY inside this app's own runtime sessions (default false). */
  exposeToSelfRuntime?: boolean
  /** Optional clean tool name (matching /^[a-zA-Z][a-zA-Z0-9_-]{0,63}$/) when exposed to self-runtime sessions. */
  runtimeToolName?: string
  /** UI contexts where this capability should be surfaced as a contextual quick action. */
  uiContexts?: AppProvidedActionUiContext[]
  /** Optional presentation & parameter-mapping hints for the screenshot quick-action bar. */
  screenshotMeta?: AppProvidedActionScreenshotMeta
}

export type AppProvidedActionSpec = AppProvidedAction

export interface ActionExposureFlags {
  allowOtherApps: boolean
  allowDsh: boolean
  allowPlugins: boolean
}

export type ActionExposurePatch = Partial<ActionExposureFlags>

export type CallOtherAppsScope = 'all' | 'selected'

export interface AppAllowedTarget {
  appId: string
  /** Empty or omitted covers all actions in `appId` with allowOtherApps=true; non-empty restricts to listed actions. */
  actions?: string[]
}

export interface AppCapabilityPolicyOverride {
  actions?: Record<string, ActionExposurePatch>
  allowCallOtherApps?: boolean
  callOtherAppsScope?: CallOtherAppsScope
  allowedTargets?: AppAllowedTarget[]
  allowDshDelegation?: boolean
}

export interface ResolvedAppCapabilityPolicy {
  appId: string
  actions: Record<string, ActionExposureFlags>
  allowCallOtherApps: boolean
  callOtherAppsScope: CallOtherAppsScope
  allowedTargets: AppAllowedTarget[]
  allowDshDelegation: boolean
}

export interface AppProvidesConfig {
  actions: AppProvidedAction[]
}

export interface ExposedCapabilityInfo {
  appId: string
  appName: string
  action: string
  title?: string
  description: string
  mode: AppProvidedActionMode
  wakeMode?: AppProvidedActionWakeMode
  timeoutMs?: number
  readOnly: boolean
  inputSchema: Record<string, unknown>
  outputSchema?: Record<string, unknown>
  exposure: ActionExposureFlags
  /** Dynamic DSH Skill name (`dsh-app-<appId>`) exposing this app's callable actions. */
  dshSkillName?: string
  /** Universal DSH tool name (`app_center_call`) when `exposure.allowDsh` is enabled. */
  dshToolName?: string
  exposeToSelfRuntime?: boolean
  runtimeToolName?: string
  uiContexts?: AppProvidedActionUiContext[]
  screenshotMeta?: AppProvidedActionScreenshotMeta
  online: boolean
}

export type ExposedCapabilityDescriptor = ExposedCapabilityInfo

export interface ScreenshotActionInvokeInput {
  imagePath?: string
  imageDataUrl?: string
  prompt?: string
  ocrText?: string
  width?: number
  height?: number
  extra?: Record<string, unknown>
  callerAppId?: string
}

export interface HostScreenshotActionSpec {
  id: string
  pluginId: string
  label: string
  description?: string
  category?: string
  icon?: string
  handler: (input: ScreenshotActionInvokeInput) => Promise<unknown> | unknown
}

export interface ScreenshotActionItem {
  id: string
  kind: 'app-capability' | 'host-plugin'
  label: string
  description: string
  category?: string
  icon?: string
  sourceId: string
  sourceName: string
  appId?: string
  action?: string
  imageParam?: string
  textParam?: string
  online?: boolean
}

export interface ScreenshotActionInvokeResult {
  ok: boolean
  id: string
  kind: 'app-capability' | 'host-plugin'
  result?: unknown
  error?: string
  durationMs: number
}

export interface LiveSessionTaskStats {
  total: number
  done: number
  active: number
  pending: number
  blocked: number
}

export interface LiveSessionLatestUpdate {
  sessionId: string
  sessionTitle: string
  text: string
  kind: 'done' | 'active' | 'attention' | 'update'
  at: string
}

export interface LiveSessionItem {
  sessionId: string
  title: string
  cwd?: string
  running: boolean
  hidden: boolean
  appId?: string
  appName?: string
  delegated?: boolean
  pendingInput: Array<'approval' | 'question' | 'other'>
  needsAttention: boolean
  timeline: TimelineView | null
  taskStats: LiveSessionTaskStats
  liveActivity: LiveBuildActivity
  createdAt?: string
  updatedAt?: string
}

export interface LiveSessionsSummary {
  totalSessions: number
  runningCount: number
  attentionCount: number
  totalTasks: number
  doneTasks: number
  activeTasks: number
  progressRatio: number
  latestUpdate?: LiveSessionLatestUpdate
}

export interface LiveWorkspaceEntry {
  path: string
  name: string
}

export interface LiveSessionsPayload {
  ok: true
  updatedAt: string
  summary: LiveSessionsSummary
  recentWorkspaces: LiveWorkspaceEntry[]
  sessions: LiveSessionItem[]
}

export interface AppCapabilityCatalogEntry {
  appId: string
  appName: string
  description: string
  version: string
  iconSvg?: string
  iconDataUrl?: string
  online: boolean
  capabilities: ExposedCapabilityInfo[]
}

export interface DelegatedSessionInfo {
  sessionId: string
  appId: string
  appName: string
  title: string
  cwd: string
  preset: string
  prompt?: string
  running?: boolean
  createdAt: string
  updatedAt?: string
}

export interface CapabilityInvokeOptions {
  autoWake?: boolean
  timeoutMs?: number
}

export interface CapabilityInvokeResult {
  ok: boolean
  appId: string
  action: string
  mode: AppProvidedActionMode
  woke?: boolean
  durationMs: number
  result?: unknown
  error?: string
}

export type AppSettingFieldType = 'boolean' | 'select' | 'text' | 'number' | 'path'

export interface AppSettingOption {
  value: string
  label: string
  description?: string
}

export interface AppSettingField {
  key: string
  type: AppSettingFieldType
  label: string
  description?: string
  group?: string
  default?: boolean | string | number
  placeholder?: string
  options?: AppSettingOption[]
  min?: number
  max?: number
  step?: number
  pathKind?: 'directory' | 'file'
  secret?: boolean
}

export interface AppPendingUpgradeInfo {
  fromVersion: string
  toVersion: string
  packageName: string
  upstreamDir: string
  baselineCommit: string
  detectedAt: string
  changedFiles: string[]
  dismissed?: boolean
}

export interface AppManifestV2 {
  schemaVersion: 1 | 2
  id: string
  name: string
  description: string
  version: string
  icon: string
  packageName?: string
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
  provides?: AppProvidesConfig
  settings?: AppSettingField[]
  settingsEntry?: string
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

export interface HubSessionItem {
  id: string
  title: string
  appId?: string
  appName?: string
  initialPrompt?: string
  preview?: string
  running: boolean
  pinned?: boolean
  messageCount?: number
  createdAt?: string | number
  updatedAt?: string | number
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
  packageName?: string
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
  exposedActions?: AppProvidedAction[]
  settingsSchema?: AppSettingField[]
  settingsEntry?: string
  pendingUpgrade?: AppPendingUpgradeInfo | null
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

/* ---------------- Host <-> Client Typert Remote Contracts ---------------- */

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
  hubSessions?: HubSessionItem[]
  pendingApprovals: CapabilityApprovalRequest[]
  pendingNav?: PendingNavIntent | null
  speechAvailable: boolean
  voice: VoiceStatusInfo
  paths: {
    appsDir: string
    applicationsDir: string
  }
  defaultCuaPolicy: DefaultCuaPolicy
  exposedCapabilities?: ExposedCapabilityInfo[]
}

export type AppCenterStreamEvent =
  | { type: 'apps-changed'; appId?: string; reason?: string; timestamp: number }
  | { type: 'plugin-scopes-changed'; pluginScopes: PluginScopes; timestamp: number }
  | { type: 'hidden-sessions-changed'; sessionIds: string[]; timestamp: number }
  | { type: 'pending-nav'; nav: PendingNavIntent; timestamp: number }
  | { type: 'approvals-changed'; pendingApprovals: CapabilityApprovalRequest[]; timestamp: number }
  | { type: 'hotkeys-changed'; hotkeys: GlobalHotkeyBinding[]; conflicts: HotkeyConflictInfo[]; timestamp: number }
  | { type: 'capabilities-changed'; appId?: string; capabilities: ExposedCapabilityInfo[]; timestamp: number }
  | { type: 'navigate-app'; appId: string; reason?: string; timestamp: number }
  | { type: 'open-session'; sessionId: string; appId?: string; title?: string; cwd?: string; timestamp: number }
  | { type: 'delegated-session-created'; session: DelegatedSessionInfo; timestamp: number }
  | { type: 'build-activity'; sessionId: string; appId?: string; activeBuilds?: ActiveBuildSummary[]; timestamp: number }
  | { type: 'state-invalidated'; reason?: string; timestamp: number }

/* ---- Domain 1: appCenterApps ---- */

export interface GetAppRequest {
  appId: string
}

export interface LaunchAppRequest {
  appId: string
}

export interface LaunchAppResult {
  bundlePath: string
  launched: boolean
  mode?: AppDisplayMode
}

export interface QuitAppRequest {
  appId: string
}

export interface QuitAppResult {
  quitAttempted: boolean
  signaledPids: number[]
}

export interface RepackAppRequest {
  appId: string
  relaunch?: boolean
}

export interface RepackAppResult {
  bundlePath: string
  signed: boolean
  relaunched?: boolean
}

export interface DeleteAppRequest {
  appId: string
  removeFiles?: boolean
}

export interface DeleteAppResult {
  deleted: true
}

export interface UpdateAppMetaRequest {
  appId: string
  name?: string
  description?: string
  iconSvg?: string
  iconDataUrl?: string
  displayMode?: AppDisplayMode
}

export interface UpdateCapabilitiesRequest {
  appId: string
  capabilities: Partial<AppCapabilities>
  cuaPolicy?: CuaPolicy
}

export interface InspectInstallSourceRequest {
  sourceType: InstallSourceType
  location: string
  ref?: string
  subpath?: string
}

export interface ConfirmInstallAppRequest {
  stagingId: string
  candidateIndex?: number
  appId?: string
  name?: string
  displayMode: AppDisplayMode
  overwrite?: boolean
}

export interface CancelInstallStagingRequest {
  stagingId: string
}

export interface CancelInstallStagingResult {
  canceled: boolean
}

export interface CheckAppUpdateRequest {
  appId: string
}

export interface CheckAppUpdateResult {
  hasUpdate: boolean
  currentVersion: string
  latestVersion?: string
  reason?: string
}

export interface UpdateInstalledAppRequest {
  appId: string
}

export interface InstallBuiltinAppRequest {
  builtinId: string
  displayMode?: AppDisplayMode
  overwrite?: boolean
  preferLocal?: boolean
  preferRemote?: boolean
}

export interface PickLocalInstallPathRequest {
  kind: 'directory' | 'archive' | 'file'
}

export interface PickLocalInstallPathResult {
  path: string | null
}

export interface GetAppSettingsRequest {
  appId: string
}

export interface GetAppSettingsResult {
  appId: string
  schema: AppSettingField[]
  values: Record<string, unknown>
  settingsEntry?: string
}

export interface UpdateAppSettingsRequest {
  appId: string
  values: Record<string, unknown>
}

export interface UpdateAppSettingsResult {
  appId: string
  values: Record<string, unknown>
}

export interface StartUpgradeAppRequest {
  appId: string
  mode?: UserMode
}

export interface StartUpgradeAppResult {
  sessionId: string
  presetId: string
  appId: string
  fromVersion: string
  toVersion: string
}

export interface ResetAppToUpstreamRequest {
  appId: string
}

export interface ResetAppToUpstreamResult {
  app: AppSummary
  backupBranch?: string
  version: string
}

export interface DismissPendingUpgradeRequest {
  appId: string
}

export interface DismissPendingUpgradeResult {
  ok: true
  appId: string
}

export type SmartRecommendationCategory = 'compose' | 'modify' | 'build'

export type SmartRecommendationIconKind =
  | 'layers'
  | 'zap'
  | 'pencil'
  | 'inbox'
  | 'mic'
  | 'compass'
  | 'book'
  | 'timer'
  | 'folder'
  | 'sparkles'

export interface SmartRecommendationDto {
  id: string
  category: SmartRecommendationCategory
  iconKind: SmartRecommendationIconKind
  title: string
  description: string
  badge: string
  actionLabel?: string
  prompt: string
  appIds: string[]
}

export interface GenerateSmartRecommendationsRequest {
  locale?: 'zh' | 'en'
  refresh?: boolean
  recentHint?: string
  excludeTitles?: string[]
}

export interface GenerateSmartRecommendationsResult {
  items: SmartRecommendationDto[]
  usedAi: boolean
  generatedAt: string
}

/* ---- Domain 5: appCenterCapabilities ---- */

export interface ListCapabilityCatalogRequest {
  includeDisabled?: boolean
}

export interface ListCapabilityCatalogResult {
  apps: AppCapabilityCatalogEntry[]
}

export interface ListCapabilitiesRequest {
  appId?: string
  includeDisabled?: boolean
}

export interface ListCapabilitiesResult {
  capabilities: ExposedCapabilityInfo[]
}

export interface GetCapabilitySchemaRequest {
  appId: string
  action: string
}

export interface GetCapabilitySchemaResult {
  capability: ExposedCapabilityInfo
}

export interface InvokeCapabilityRequest {
  appId: string
  action: string
  input?: unknown
  options?: CapabilityInvokeOptions
}

export interface GetCapabilityPolicyRequest {
  appId: string
}

export interface GetCapabilityPolicyResult {
  appId: string
  policy: ResolvedAppCapabilityPolicy
}

export interface UpdateCapabilityPolicyRequest {
  appId: string
  actions?: Record<string, ActionExposurePatch>
  allowCallOtherApps?: boolean
  callOtherAppsScope?: CallOtherAppsScope
  allowedTargets?: AppAllowedTarget[]
  allowDshDelegation?: boolean
}

export interface UpdateCapabilityPolicyResult {
  appId: string
  policy: ResolvedAppCapabilityPolicy
}

export interface ListAppsResult {
  apps: AppSummary[]
}

export interface AppResult {
  app: AppSummary
}

export interface ListBuiltinAppsResult {
  builtins: BuiltinAppCatalogItem[]
}

/* ---- Domain 2: appCenterBuilds ---- */

export interface StartCreateRequest {
  idea: string
  mode?: UserMode
  name?: string
  skipSelfVerify?: boolean
  model?: ModelSelectionChoice
}

export interface StartCreateResult {
  appId: string
  appDir: string
  sessionId: string
  presetId: string
}

export interface StartHubChatRequest {
  prompt: string
  mode?: UserMode
  mentionedAppIds?: string[]
  skipSelfVerify?: boolean
  model?: ModelSelectionChoice
}

export interface StartHubChatResult {
  sessionId: string
  presetId: string
  cwd: string
  title: string
  appId?: string
  appName?: string
}

export interface ListHubSessionsResult {
  sessions: HubSessionItem[]
}

export interface UpdateHubSessionRequest {
  sessionId: string
  title?: string
  pinned?: boolean
}

export interface UpdateHubSessionResult {
  session: HubSessionItem | null
}

export interface DeleteHubSessionRequest {
  sessionId: string
}

export interface DeleteHubSessionResult {
  deleted: boolean
}

export interface StartIterateRegion {
  x?: number
  y?: number
  w?: number
  h?: number
  viewportWidth?: number
  viewportHeight?: number
}

export interface StartIterateRequest {
  appId: string
  instruction?: string
  skipSelfVerify?: boolean
  model?: ModelSelectionChoice
  screenshotDataUrl?: string
  region?: StartIterateRegion
  domHint?: string
  hasAnnotations?: boolean
  openBuildPanel?: boolean
}

export interface StartIterateResult {
  sessionId: string
  presetId: string
  buildPanelOpened?: boolean
  imageFallbackUsed?: boolean
}

export interface OpenBuildPanelRequest {
  appId: string
  sessionId: string
}

export interface OpenBuildPanelResult {
  opened: boolean
}

export interface GetCreationPromptStatusRequest {
  sessionId: string
}

export interface ReadVisualFileRequest {
  sessionId?: string
  appId?: string
  visualPath: string
}

export interface ReadVisualFileResult {
  html: string
  resolvedPath: string
}

export interface SelectSessionModelRequest {
  sessionId: string
  provider: string
  model: string
  reasoningEffort?: string
}

export interface SelectSessionModelResult {
  ok: boolean
}

export interface ListHiddenSessionIdsResult {
  sessionIds: string[]
}

/* ---- Domain 3: appCenterHelper ---- */

export interface EnsureHelperInstalledRequest {
  relaunch?: boolean
}

export interface ListHotkeysResult {
  hotkeys: GlobalHotkeyBinding[]
  conflicts: HotkeyConflictInfo[]
}

export interface SetHotkeyRequest {
  binding: GlobalHotkeyBinding
}

export interface SetHotkeyResult {
  binding: GlobalHotkeyBinding
  hotkeys: GlobalHotkeyBinding[]
  conflicts: HotkeyConflictInfo[]
}

export interface RemoveHotkeyRequest {
  id: string
}

export interface RemoveHotkeyResult {
  removed: boolean
  hotkeys: GlobalHotkeyBinding[]
  conflicts: HotkeyConflictInfo[]
}

export interface OpenAppFloatingRequest {
  appId: string
  mode?: 'capsule' | 'panel' | 'spotlight'
  width?: number
  height?: number
  x?: number
  y?: number
  entry?: string
}

export interface CloseAppFloatingRequest {
  appId: string
}

export interface AppFloatingResult {
  ok: boolean
  visible: boolean
}

export interface PlanHotkeyWorkflowRequest {
  scope?: HotkeyScope
  appId?: string
  instruction: string
  inputsHint?: HotkeyInputSource[]
  existingBinding?: GlobalHotkeyBinding
}

export interface PlanHotkeyWorkflowResult {
  label: string
  summary: string
  action: GlobalHotkeyAction
  inputs: HotkeyInputSource[]
  steps: HotkeyWorkflowStep[]
  usedAi: boolean
}

export interface TestHotkeyRequest {
  id: string
}

export interface TestHotkeyResult {
  ok: boolean
  action: string
  runId?: string
  skipped?: boolean
  error?: string
}

export interface OpenHelperPermissionRequest {
  permission: HelperPermissionKind
}

export interface OpenHelperPermissionResult {
  ok: boolean
  permission: HelperPermissionKind
}

/* ---- Domain 4: appCenterSettings ---- */

export interface SetModeRequest {
  mode: UserMode
}

export interface SetModeResult {
  mode: UserMode
}

export interface CompleteOnboardingRequest {
  version: number
  mode: UserMode
  pluginScopes: PluginScopes
}

export interface CompleteOnboardingResult {
  onboardingCompletedVersion: number
  mode: UserMode
  pluginScopes: PluginScopes
}

export interface SetPluginScopesRequest {
  pluginScopes: Partial<PluginScopes>
}

export interface SetPluginScopesResult {
  pluginScopes: PluginScopes
}

export interface SetAppModelsRequest {
  primary?: ModelSelectionChoice | null
  auxiliary?: ModelSelectionChoice | null
}

export interface SetAppModelsResult {
  appModels: AppModelsState
}

export interface SetLlmMaxConcurrencyRequest {
  maxConcurrency: number
}

export interface SetLlmMaxConcurrencyResult {
  llmMaxConcurrency: number
  llmQueue: LlmQueueStats
}

export interface SetDefaultCuaPolicyRequest {
  policy: DefaultCuaPolicy
}

export interface SetDefaultCuaPolicyResult {
  defaultCuaPolicy: DefaultCuaPolicy
}

export interface ResolveApprovalRequest {
  approvalId: string
  decision: CapabilityApprovalDecision
}

export interface ResolveApprovalResult {
  ok: true
}

export interface SyncVoiceRemoteResult {
  voice: VoiceStatusInfo
}

export interface OpenPathInFinderRequest {
  target: 'appsDir' | 'applicationsDir' | 'appDir' | 'bundle'
  appId?: string
}

export interface OpenPathInFinderResult {
  opened: boolean
  path: string
}

export interface AutoFixDiagnosticsRequest {
  checkIds?: string[]
}

export interface AutoFixDiagnosticsResult {
  fixed: string[]
  report: DiagnosticsReport
}

export interface ConsumePendingNavResult {
  nav: PendingNavIntent | null
}

export const APP_CENTER_MODE_STORAGE_KEY = 'dsh-app-center.mode.v1'
export const APP_CENTER_ONBOARDING_VERSION_STORAGE_KEY = 'dsh-app-center.onboardingVersion.v1'
export const APP_CENTER_SKIP_VERIFY_STORAGE_KEY = 'dsh-app-center.skipSelfVerify.v1'
export const APP_CENTER_AUTO_VERIFY_STORAGE_KEY = 'dsh-app-center.autoVerify.v1'
export const CURRENT_ONBOARDING_VERSION = 4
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
  if (!hasMain) {
    if (manifest.displayMode === 'floating') return 'floating'
    if (manifest.runtime?.floating?.enabled === true && !manifest.runtime?.tray?.enabled) {
      return 'floating'
    }
    return 'app'
  }
  if (
    manifest.displayMode === 'sidebar' ||
    manifest.displayMode === 'app' ||
    manifest.displayMode === 'both' ||
    manifest.displayMode === 'floating'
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

const ACTION_NAME_PATTERN = /^[A-Za-z][A-Za-z0-9_.-]{0,63}$/
const RUNTIME_TOOL_NAME_PATTERN = /^[A-Za-z][A-Za-z0-9_-]{0,63}$/
const RESERVED_RUNTIME_TOOL_NAMES = new Set(['delegate_to_dsh'])

export const DEFAULT_ACTION_EXPOSURE: Readonly<ActionExposureFlags> = {
  allowOtherApps: true,
  allowDsh: false,
  allowPlugins: true,
}

export function resolveActionExposure(
  action: Pick<AppProvidedAction, 'allowOtherApps' | 'allowDsh' | 'allowPlugins'>,
  override?: ActionExposurePatch | null,
): ActionExposureFlags {
  return {
    allowOtherApps:
      typeof override?.allowOtherApps === 'boolean'
        ? override.allowOtherApps
        : typeof action.allowOtherApps === 'boolean'
          ? action.allowOtherApps
          : DEFAULT_ACTION_EXPOSURE.allowOtherApps,
    allowDsh:
      typeof override?.allowDsh === 'boolean'
        ? override.allowDsh
        : typeof action.allowDsh === 'boolean'
          ? action.allowDsh
          : DEFAULT_ACTION_EXPOSURE.allowDsh,
    allowPlugins:
      typeof override?.allowPlugins === 'boolean'
        ? override.allowPlugins
        : typeof action.allowPlugins === 'boolean'
          ? action.allowPlugins
          : DEFAULT_ACTION_EXPOSURE.allowPlugins,
  }
}

function sanitizeToolToken(raw: string): string {
  const cleaned = String(raw || '')
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '')
  return cleaned || 'x'
}

function shortStableHash(input: string): string {
  let h = 2166136261
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return (h >>> 0).toString(36).padStart(7, '0').slice(0, 7)
}

export const APP_CENTER_CALL_TOOL_NAME = 'app_center_call'

/**
 * Builds a deterministic, valid kebab-case DSH Skill name (`dsh-app-<slug>`)
 * matching `/^[a-z0-9]+(?:-[a-z0-9]+)*$/`.
 */
export function buildAppSkillName(appId: string): string {
  const slug = String(appId || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-+/g, '-')
  return `dsh-app-${slug || 'app'}`
}

/**
 * Builds a deterministic DSH Agent tool name matching `[a-zA-Z0-9_-]+` (max 64 chars).
 */
export function buildDshToolName(appId: string, actionName: string): string {
  const appPart = sanitizeToolToken(appId)
  const actionPart = sanitizeToolToken(actionName)
  const raw = `app_${appPart}__${actionPart}`
  if (raw.length <= 64) return raw
  const suffix = `_${shortStableHash(`${appId}::${actionName}`)}`
  const maxBody = 64 - suffix.length
  const appBudget = Math.min(appPart.length, Math.max(8, Math.floor((maxBody - 6) / 2)))
  const actionBudget = Math.max(8, maxBody - 6 - appBudget)
  return `app_${appPart.slice(0, appBudget)}__${actionPart.slice(0, actionBudget)}${suffix}`
}

/**
 * Builds the scoped tool name exposed to an app's own runtime sessions.
 * Uses `action.runtimeToolName` when declared and safe, otherwise `buildDshToolName`.
 */
export function buildSelfRuntimeToolName(
  appId: string,
  action: Pick<AppProvidedAction, 'name' | 'runtimeToolName'>,
): string {
  const custom = typeof action.runtimeToolName === 'string' ? action.runtimeToolName.trim() : ''
  if (custom && RUNTIME_TOOL_NAME_PATTERN.test(custom) && !RESERVED_RUNTIME_TOOL_NAMES.has(custom)) {
    return custom
  }
  return buildDshToolName(appId, action.name)
}

export function normalizeProvidesConfig(raw: unknown): AppProvidesConfig | undefined {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined
  const rec = raw as Record<string, unknown>
  if (!Array.isArray(rec.actions)) return undefined
  const actions: AppProvidedAction[] = []
  const seen = new Set<string>()
  for (const item of rec.actions) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) continue
    const a = item as Record<string, unknown>
    const name = typeof a.name === 'string' ? a.name.trim() : ''
    if (!name || !ACTION_NAME_PATTERN.test(name) || seen.has(name)) continue
    const title = typeof a.title === 'string' && a.title.trim() ? a.title.trim() : undefined
    const mode: AppProvidedActionMode = a.mode === 'ui-rpc' ? 'ui-rpc' : 'headless'
    const description =
      typeof a.description === 'string' && a.description.trim()
        ? a.description.trim()
        : `${name} action`
    const handler =
      typeof a.handler === 'string' && a.handler.trim() ? a.handler.trim() : undefined
    if (mode === 'headless' && !handler) continue
    const wakeMode: AppProvidedActionWakeMode | undefined =
      a.wakeMode === 'auto' ||
      a.wakeMode === 'sidebar' ||
      a.wakeMode === 'floating' ||
      a.wakeMode === 'app' ||
      a.wakeMode === 'none'
        ? a.wakeMode
        : mode === 'ui-rpc'
          ? 'auto'
          : undefined
    const timeoutMs =
      typeof a.timeoutMs === 'number' && Number.isFinite(a.timeoutMs) && a.timeoutMs > 0
        ? Math.min(60_000, Math.max(500, Math.floor(a.timeoutMs)))
        : undefined
    const inputSchema =
      a.inputSchema && typeof a.inputSchema === 'object' && !Array.isArray(a.inputSchema)
        ? (a.inputSchema as Record<string, unknown>)
        : { type: 'object', properties: {}, additionalProperties: true }
    const outputSchema =
      a.outputSchema && typeof a.outputSchema === 'object' && !Array.isArray(a.outputSchema)
        ? (a.outputSchema as Record<string, unknown>)
        : undefined
    const readOnly = a.readOnly === true
    const rawRuntimeToolName =
      typeof a.runtimeToolName === 'string' ? a.runtimeToolName.trim() : ''
    const runtimeToolName =
      rawRuntimeToolName &&
      RUNTIME_TOOL_NAME_PATTERN.test(rawRuntimeToolName) &&
      !RESERVED_RUNTIME_TOOL_NAMES.has(rawRuntimeToolName)
        ? rawRuntimeToolName
        : undefined
    const uiContexts: AppProvidedActionUiContext[] | undefined = Array.isArray(a.uiContexts)
      ? [
          ...new Set(
            a.uiContexts.filter(
              (ctxVal): ctxVal is AppProvidedActionUiContext =>
                ctxVal === 'screenshot' || ctxVal === 'file' || ctxVal === 'text',
            ),
          ),
        ]
      : undefined
    let screenshotMeta: AppProvidedActionScreenshotMeta | undefined
    if (a.screenshotMeta && typeof a.screenshotMeta === 'object' && !Array.isArray(a.screenshotMeta)) {
      const sm = a.screenshotMeta as Record<string, unknown>
      const normalizedMeta: AppProvidedActionScreenshotMeta = {}
      if (typeof sm.label === 'string' && sm.label.trim()) normalizedMeta.label = sm.label.trim()
      if (typeof sm.description === 'string' && sm.description.trim()) {
        normalizedMeta.description = sm.description.trim()
      }
      if (typeof sm.imageParam === 'string' && sm.imageParam.trim()) {
        normalizedMeta.imageParam = sm.imageParam.trim()
      }
      if (typeof sm.textParam === 'string' && sm.textParam.trim()) {
        normalizedMeta.textParam = sm.textParam.trim()
      }
      if (typeof sm.category === 'string' && sm.category.trim()) {
        normalizedMeta.category = sm.category.trim()
      }
      if (Object.keys(normalizedMeta).length > 0) {
        screenshotMeta = normalizedMeta
      }
    }
    seen.add(name)
    actions.push({
      name,
      ...(title ? { title } : {}),
      description,
      mode,
      ...(handler ? { handler } : {}),
      ...(wakeMode ? { wakeMode } : {}),
      ...(timeoutMs !== undefined ? { timeoutMs } : {}),
      inputSchema,
      ...(outputSchema ? { outputSchema } : {}),
      readOnly,
      ...(typeof a.allowOtherApps === 'boolean' ? { allowOtherApps: a.allowOtherApps } : {}),
      ...(typeof a.allowDsh === 'boolean' ? { allowDsh: a.allowDsh } : {}),
      ...(typeof a.allowPlugins === 'boolean' ? { allowPlugins: a.allowPlugins } : {}),
      ...(typeof a.exposeToSelfRuntime === 'boolean'
        ? { exposeToSelfRuntime: a.exposeToSelfRuntime }
        : {}),
      ...(runtimeToolName ? { runtimeToolName } : {}),
      ...(uiContexts && uiContexts.length > 0 ? { uiContexts } : {}),
      ...(screenshotMeta ? { screenshotMeta } : {}),
    })
  }
  return actions.length > 0 ? { actions } : undefined
}

const SETTING_KEY_PATTERN = /^[A-Za-z][A-Za-z0-9_.-]{0,63}$/

export function normalizeAppSettingsSchema(raw: unknown): AppSettingField[] | undefined {
  if (!Array.isArray(raw)) return undefined
  const fields: AppSettingField[] = []
  const seen = new Set<string>()
  for (const item of raw) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) continue
    const rec = item as Record<string, unknown>
    const key = typeof rec.key === 'string' ? rec.key.trim() : ''
    if (!key || !SETTING_KEY_PATTERN.test(key) || seen.has(key)) continue
    const type: AppSettingFieldType | null =
      rec.type === 'boolean' ||
      rec.type === 'select' ||
      rec.type === 'text' ||
      rec.type === 'number' ||
      rec.type === 'path'
        ? rec.type
        : null
    if (!type) continue
    const label =
      typeof rec.label === 'string' && rec.label.trim() ? rec.label.trim() : key
    const description =
      typeof rec.description === 'string' && rec.description.trim()
        ? rec.description.trim()
        : undefined
    const group =
      typeof rec.group === 'string' && rec.group.trim() ? rec.group.trim() : undefined
    const placeholder =
      typeof rec.placeholder === 'string' && rec.placeholder.trim()
        ? rec.placeholder.trim()
        : undefined
    const defaultVal =
      typeof rec.default === 'boolean' ||
      typeof rec.default === 'string' ||
      (typeof rec.default === 'number' && Number.isFinite(rec.default))
        ? rec.default
        : undefined
    let options: AppSettingOption[] | undefined
    if (Array.isArray(rec.options)) {
      const cleanOpts: AppSettingOption[] = []
      const seenOpt = new Set<string>()
      for (const opt of rec.options) {
        if (!opt || typeof opt !== 'object' || Array.isArray(opt)) continue
        const o = opt as Record<string, unknown>
        const val = typeof o.value === 'string' ? o.value : ''
        if (!val || seenOpt.has(val)) continue
        seenOpt.add(val)
        const optLabel = typeof o.label === 'string' && o.label.trim() ? o.label.trim() : val
        const optDesc =
          typeof o.description === 'string' && o.description.trim()
            ? o.description.trim()
            : undefined
        cleanOpts.push({
          value: val,
          label: optLabel,
          ...(optDesc ? { description: optDesc } : {}),
        })
      }
      if (cleanOpts.length > 0) options = cleanOpts
    }
    const min = typeof rec.min === 'number' && Number.isFinite(rec.min) ? rec.min : undefined
    const max = typeof rec.max === 'number' && Number.isFinite(rec.max) ? rec.max : undefined
    const step =
      typeof rec.step === 'number' && Number.isFinite(rec.step) && rec.step > 0
        ? rec.step
        : undefined
    const pathKind =
      rec.pathKind === 'directory' || rec.pathKind === 'file' ? rec.pathKind : undefined
    const secret = rec.secret === true ? true : undefined
    seen.add(key)
    fields.push({
      key,
      type,
      label,
      ...(description ? { description } : {}),
      ...(group ? { group } : {}),
      ...(defaultVal !== undefined ? { default: defaultVal } : {}),
      ...(placeholder ? { placeholder } : {}),
      ...(options ? { options } : {}),
      ...(min !== undefined ? { min } : {}),
      ...(max !== undefined ? { max } : {}),
      ...(step !== undefined ? { step } : {}),
      ...(pathKind ? { pathKind } : {}),
      ...(secret ? { secret: true } : {}),
    })
  }
  return fields.length > 0 ? fields : undefined
}
