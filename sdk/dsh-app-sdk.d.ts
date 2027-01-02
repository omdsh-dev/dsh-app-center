export interface DSHRuntimeConfig {
  appId: string
  appToken: string
  appDir: string
  httpUrl: string
  wsUrl: string
  runtimeFile?: string
  pid?: number
  startedAt?: string
}

export interface EnsureDSHResult {
  ok: boolean
  httpUrl: string
  wsUrl: string
  started: boolean
  error?: string
  health?: unknown
}

export interface DSHAppOptions {
  httpUrl?: string
  wsUrl?: string
  appId?: string
  appToken?: string
  appDir?: string
  runtimeFile?: string
  fetch?: typeof fetch
  WebSocket?: typeof WebSocket
  native?: DSHNativeBridge
}

export interface TrayMenuItem {
  id?: string
  label?: string
  type?: 'normal' | 'separator'
  enabled?: boolean
  checked?: boolean
  shortcut?: string
}

export interface FloatingShowOptions {
  windowId?: string
  url?: string
  entry?: string
  query?: Record<string, string | number | boolean>
  title?: string
  x?: number
  y?: number
  width?: number
  height?: number
  minWidth?: number
  minHeight?: number
  opacity?: number
  mode?: 'capsule' | 'panel' | 'spotlight'
  focus?: boolean
  hideOnBlur?: boolean
  alwaysOnTop?: boolean
  nonActivating?: boolean
  resizable?: boolean
  movable?: boolean
}

export interface FloatingResizeOptions {
  animate?: boolean
  windowId?: string
  x?: number
  y?: number
}

export interface FloatingCloseOptions {
  windowId?: string
  closeAll?: boolean
}

export interface FloatingWindowTargetOptions {
  windowId?: string
}

export interface NotifyOptions {
  id?: string
  title: string
  subtitle?: string
  body: string
}

export interface PickFileOptions {
  title?: string
  buttonLabel?: string
  defaultDir?: string
  multiple?: boolean
  directories?: boolean
  files?: boolean
  allowedExtensions?: string[]
}

export interface PickFileResult {
  canceled: boolean
  paths: string[]
}

export interface SaveFileOptions {
  title?: string
  buttonLabel?: string
  defaultName?: string
  defaultDir?: string
  allowedExtensions?: string[]
}

export interface SaveFileResult {
  canceled: boolean
  path: string
}

export interface ReadFileOptions {
  path: string
  encoding?: 'utf8' | 'base64'
  maxBytes?: number
}

export interface ReadFileResult {
  ok: boolean
  path: string
  name: string
  size: number
  encoding: 'utf8' | 'base64'
  content: string
}

export interface WriteFileOptions {
  path: string
  content: string
  encoding?: 'utf8' | 'base64'
}

export interface WriteFileResult {
  ok: boolean
  path: string
  bytes: number
}

export interface ListDirOptions {
  path?: string
  recursive?: boolean
  maxDepth?: number
  includeHidden?: boolean
}

export interface DeleteFileOptions {
  path: string
  recursive?: boolean
}

export interface DeleteFileResult {
  ok: boolean
  path: string
  deleted: boolean
}

export interface RenameFileOptions {
  from: string
  to: string
  overwrite?: boolean
}

export interface RenameFileResult {
  ok: boolean
  from: string
  to: string
}

export interface MkdirOptions {
  path: string
  recursive?: boolean
}

export interface MkdirResult {
  ok: boolean
  path: string
}

export interface ListDirEntry {
  name: string
  path: string
  relativePath: string
  isDirectory: boolean
  size: number
  mtimeMs: number
}

export interface ListDirResult {
  ok: boolean
  path: string
  entries: ListDirEntry[]
}

export interface NetFetchOptions {
  method?: string
  headers?: Record<string, string>
  body?: string
  responseType?: 'text' | 'base64'
  timeoutMs?: number
  signal?: AbortSignal
}

export interface NetFetchResult {
  ok: boolean
  status: number
  statusText: string
  url: string
  contentType: string
  headers: Record<string, string>
  body: string
  byteLength: number
}

export interface ActionExposureFlags {
  allowOtherApps: boolean
  allowDsh: boolean
  allowPlugins: boolean
}

export type CapabilityUiContext = 'screenshot' | 'file' | 'text'

export interface CapabilityScreenshotMeta {
  label?: string
  description?: string
  imageParam?: string
  textParam?: string
  category?: string
}

export interface ExposedCapabilityDescriptor {
  appId: string
  appName: string
  action: string
  title?: string
  description: string
  mode: 'headless' | 'ui-rpc'
  wakeMode?: 'auto' | 'sidebar' | 'floating' | 'app' | 'none'
  timeoutMs?: number
  readOnly: boolean
  inputSchema: Record<string, unknown>
  outputSchema?: Record<string, unknown>
  exposure: ActionExposureFlags
  dshToolName?: string
  uiContexts?: CapabilityUiContext[]
  screenshotMeta?: CapabilityScreenshotMeta
  online: boolean
}

export interface CaptureScreenOptions {
  mode?: 'region' | 'screen'
  maxDimension?: number
  save?: boolean
  filename?: string
}

export interface CaptureScreenRegion {
  x: number
  y: number
  width: number
  height: number
  scaleFactor?: number
  screenX?: number
  screenY?: number
  screenWidth?: number
  screenHeight?: number
}

export interface CaptureScreenResult {
  ok: boolean
  cancelled?: boolean
  dataUrl?: string
  mimeType?: string
  width?: number
  height?: number
  region?: CaptureScreenRegion
  savedPath?: string
  relativePath?: string
  code?: string
  permission?: 'microphone' | 'system-audio' | 'screen-recording' | 'accessibility'
  error?: string
}

export interface CaptureClipboardResult {
  ok: boolean
  kind: 'image' | 'files' | 'text' | 'empty'
  text?: string
  files?: string[]
  imageDataUrl?: string
  imageMimeType?: string
  error?: string
}

export interface DSHCaptureAPI {
  screen(opts?: CaptureScreenOptions): Promise<CaptureScreenResult>
  clipboard(): Promise<CaptureClipboardResult>
}

export interface ScreenshotActionDescriptor {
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

export interface ScreenshotActionInvokePayload {
  imagePath?: string
  imageDataUrl?: string
  prompt?: string
  ocrText?: string
  width?: number
  height?: number
  extra?: Record<string, unknown>
}

export interface ScreenshotActionInvokeResult {
  ok: boolean
  id: string
  kind: 'app-capability' | 'host-plugin'
  result?: unknown
  error?: string
  durationMs: number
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

export interface DSHSettingsChangeMeta {
  changedKeys: string[]
  updatedAt?: string
}

export interface DSHSettingsAPI {
  get(): Promise<Record<string, unknown>>
  get<T = unknown>(key: string): Promise<T | undefined>
  getSchema(): Promise<AppSettingField[]>
  set(patch: Record<string, unknown>): Promise<Record<string, unknown>>
  set(key: string, value: unknown): Promise<Record<string, unknown>>
  onChange(
    cb: (values: Record<string, unknown>, meta: DSHSettingsChangeMeta) => void,
  ): Unsubscribe
}

export interface DSHScreenshotActionsAPI {
  list(): Promise<{ ok: boolean; actions: ScreenshotActionDescriptor[] }>
  invoke(id: string, payload?: ScreenshotActionInvokePayload): Promise<ScreenshotActionInvokeResult>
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

export interface LiveSessionActivity {
  phase: 'thinking' | 'tool' | 'subagent' | 'approval' | 'question' | 'idle'
  toolName?: string
  detail?: string
  activeSubagents: number
  elapsedMs?: number
  lastActivityAt?: number
  recentActions?: string[]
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
  timeline: AgentTimelineView | null
  taskStats: LiveSessionTaskStats
  liveActivity: LiveSessionActivity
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

export interface LiveSessionsResult {
  ok: boolean
  updatedAt: string
  summary: LiveSessionsSummary
  recentWorkspaces: LiveWorkspaceEntry[]
  sessions: LiveSessionItem[]
}

export interface DSHPromptSessionOptions {
  text: string
  mode?: 'steer' | 'queue'
  attachments?: unknown[]
  model?: ModelSelection
}

export interface DSHPromptSessionResult {
  ok: boolean
  sessionId: string
  mode: 'steer' | 'queue'
}

export interface DSHLiveTimelineUpdateEvent {
  type: 'dsh:timeline-update'
  sessionId?: string
  reason: string
  at: string
}

export interface DSHLiveSessionsSubscribeOptions extends AgentSubscribeOptions {
  fallbackPoll?: boolean
  fallbackPollMs?: number
}

export interface DSHDelegatedSession {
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

export interface DSHDelegateSessionOptions {
  title?: string
  prompt: string
  cwd?: string
  createDir?: boolean
  preset?: 'ptc' | 'standard' | 'minimal'
  contextSummary?: string
  metadata?: Record<string, unknown>
  autoOpen?: boolean
  model?: ModelSelection
}

export interface DSHDelegateSessionResult {
  ok: boolean
  session: DSHDelegatedSession
}

export interface DSHDshAPI {
  delegateSession(opts: DSHDelegateSessionOptions): Promise<DSHDelegateSessionResult>
  openSession(sessionId: string): Promise<{ ok: boolean; sessionId: string }>
  listDelegatedSessions(): Promise<{ ok: boolean; sessions: DSHDelegatedSession[] }>
  listLiveSessions(opts?: { includeHidden?: boolean }): Promise<LiveSessionsResult>
  promptSession(sessionId: string, opts: DSHPromptSessionOptions): Promise<DSHPromptSessionResult>
  subscribeLiveSessions(
    onUpdate: (event: DSHLiveTimelineUpdateEvent) => void,
    opts?: DSHLiveSessionsSubscribeOptions,
  ): Unsubscribe
}

export interface CapabilityInvokeOptions {
  autoWake?: boolean
  timeoutMs?: number
}

export interface CapabilityInvokeResult {
  ok: boolean
  appId: string
  action: string
  mode: 'headless' | 'ui-rpc'
  woke?: boolean
  durationMs: number
  result?: unknown
  error?: string
}

export interface DSHCapabilitiesAPI {
  registerHandler<Input = unknown, Output = unknown>(
    action: string,
    fn: (input: Input) => Output | Promise<Output>,
  ): () => void
  unregisterHandler(action: string): void
  list(appId?: string): Promise<{ ok: boolean; capabilities: ExposedCapabilityDescriptor[] }>
  invoke(
    appId: string,
    action: string,
    input?: unknown,
    options?: CapabilityInvokeOptions,
  ): Promise<CapabilityInvokeResult>
}

export interface DSHAppEmbedConfig {
  appId: string
  token: string
  httpUrl: string
  wsUrl: string
  appDir?: string
  embedded: true
}

export type LlmModelRole = 'primary' | 'auxiliary'

export interface ModelSelection {
  provider: string
  model: string
  reasoningEffort?: string
}

export type LlmModelSelection = ModelSelection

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
  supportsVision?: boolean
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

export interface ModelCatalogPayload {
  default: ModelSelection | null
  routableProviders: string[]
  groups: ModelProviderGroup[]
  failures: ModelCatalogFailure[]
}

export type LlmImageMediaType = 'image/png' | 'image/jpeg' | 'image/webp'

export type LlmImageInput =
  | string
  | {
      mediaType?: LlmImageMediaType | 'image/jpg' | string
      data: string
      name?: string
    }

export type LlmMessageContentPart =
  | { type: 'text'; text: string }
  | {
      type: 'image'
      mediaType?: LlmImageMediaType | 'image/jpg' | string
      data: string
      name?: string
    }
  | {
      type: 'image_url'
      image_url: { url: string } | string
      name?: string
    }

export interface LlmMessageInput {
  role: 'user' | 'assistant' | 'system'
  content: string | LlmMessageContentPart[]
}

export type LlmResponseFormat =
  | 'json_object'
  | { type: 'json_object' }
  | { type: 'json_schema'; json_schema: Record<string, unknown> }

export interface LlmCompleteOptions {
  role?: LlmModelRole
  model?: LlmModelSelection
  reasoningEffort?: string
  system?: string
  prompt?: string
  messages?: LlmMessageInput[]
  images?: LlmImageInput[]
  allowImageFallback?: boolean
  temperature?: number
  maxTokens?: number
  stop?: string[]
  json?: boolean
  responseFormat?: LlmResponseFormat
  jsonSchema?: Record<string, unknown>
  jsonMaxRetries?: number
  signal?: AbortSignal
}

export interface LlmTokenUsage {
  inputTokens: number
  outputTokens: number
  totalTokens?: number
  cacheReadTokens?: number
  cacheWriteTokens?: number
  reasoningTokens?: number
}

export interface LlmCompleteResult {
  ok: boolean
  text: string
  parsedJson?: unknown
  jsonMode?: 'native' | 'prompt-fallback'
  jsonRetries?: number
  imageFallbackUsed?: boolean
  reasoning?: string
  finishReason: string
  usage?: LlmTokenUsage
  model: LlmModelSelection
}

export type LlmStreamChunk =
  | { type: 'text-delta'; text: string }
  | { type: 'reasoning-delta'; text: string }
  | { type: 'usage'; usage: LlmTokenUsage }
  | {
      type: 'done'
      text: string
      reasoning?: string
      finishReason: string
      usage?: LlmTokenUsage
      model: LlmModelSelection
      imageFallbackUsed?: boolean
    }
  | { type: 'error'; error: string; code?: string }

export interface LlmQueueStats {
  active: number
  queued: number
  maxConcurrency: number
}

export interface LlmModelsResult {
  ok: boolean
  configured: {
    primary: LlmModelSelection | null
    auxiliary: LlmModelSelection | null
  }
  effective: {
    primary: LlmModelSelection | null
    auxiliary: LlmModelSelection | null
  }
  llmQueue?: LlmQueueStats
  catalog: ModelCatalogPayload
}

export type Unsubscribe = (() => void) & {
  close?: () => void
  unsubscribe?: () => void
  readonly readyState?: number
}

export interface DSHNativeWindowAPI {
  show(): Promise<{ ok: boolean }>
  hide(): Promise<{ ok: boolean }>
  focus(): Promise<{ ok: boolean }>
  setTitle(title: string): Promise<{ ok: boolean }>
  setSize(width: number, height: number, opts?: { animate?: boolean }): Promise<{ ok: boolean }>
  center(): Promise<{ ok: boolean }>
  minimize(): Promise<{ ok: boolean }>
  close(opts?: { force?: boolean }): Promise<{ ok: boolean }>
  startDrag(): Promise<{ ok: boolean }>
  setMovable(movable: boolean): Promise<{ ok: boolean; movable?: boolean }>
  setAlwaysOnTop(alwaysOnTop: boolean): Promise<{ ok: boolean }>
  setLevel(level: 'normal' | 'floating' | 'desktop'): Promise<{ ok: boolean; level?: string }>
}

export interface DSHNativeFloatingAPI {
  open(opts?: FloatingShowOptions): Promise<{ ok: boolean; visible?: boolean }>
  show(opts?: FloatingShowOptions): Promise<{ ok: boolean; visible?: boolean }>
  hide(opts?: FloatingWindowTargetOptions): Promise<{ ok: boolean; visible?: boolean }>
  toggle(opts?: FloatingShowOptions): Promise<{ ok: boolean; visible?: boolean }>
  resize(width: number, height: number, opts?: FloatingResizeOptions): Promise<{ ok: boolean }>
  close(opts?: FloatingCloseOptions): Promise<{ ok: boolean; visible?: boolean }>
  setPosition(x: number, y: number, opts?: FloatingWindowTargetOptions): Promise<{ ok: boolean }>
  setFrame(frame: { x?: number; y?: number; width?: number; height?: number }): Promise<{ ok: boolean }>
  setAlwaysOnTop(alwaysOnTop: boolean): Promise<{ ok: boolean }>
  load(relPath: string): Promise<{ ok: boolean }>
}

export interface DSHNativeTrayAPI {
  setVisible(visible: boolean): Promise<{ ok: boolean }>
  setTitle(title: string): Promise<{ ok: boolean }>
  setTooltip(tooltip: string): Promise<{ ok: boolean }>
  setIcon(relPathOrBase64: string): Promise<{ ok: boolean }>
  setMenu(items: TrayMenuItem[]): Promise<{ ok: boolean }>
  onMenuClick(cb: (payload: { id: string; label: string }) => void): () => void
}

export interface DSHNativeNotifyAPI {
  send(opts: NotifyOptions): Promise<{ ok: boolean; id: string; backend: 'un' | 'osascript'; error?: string }>
  onClick(cb: (payload: { id: string; title?: string; subtitle?: string; body?: string }) => void): () => void
}

export interface DSHNativeHotkeyAPI {
  register(id: string, shortcut: string): Promise<{ ok: boolean; id: string; shortcut: string }>
  unregister(id: string): Promise<{ ok: boolean }>
  onTrigger(cb: (payload: { id: string; bindingId?: string; appId?: string; action?: string; shortcut: string; phase?: string }) => void): () => void
}

export interface DSHNativeSystemAPI {
  openExternal(url: string): Promise<{ ok: boolean }>
  copyText(text: string): Promise<{ ok: boolean }>
  readClipboard(): Promise<string>
  pickFile(opts?: PickFileOptions): Promise<PickFileResult>
  saveFile(opts?: SaveFileOptions): Promise<SaveFileResult>
  readFile(opts: string | ReadFileOptions): Promise<ReadFileResult>
  writeFile(opts: WriteFileOptions): Promise<WriteFileResult>
  listDir(opts?: string | ListDirOptions): Promise<ListDirResult>
  deleteFile(opts: string | DeleteFileOptions): Promise<DeleteFileResult>
  renameFile(opts: RenameFileOptions): Promise<RenameFileResult>
  mkdir(opts: string | MkdirOptions): Promise<MkdirResult>
  revealInFinder(path: string): Promise<{ ok: boolean; path: string }>
  /** Synchronously build an authenticated Bridge `/v1/system/file` URL for `<img src>` (or pass through `http(s):`/`data:image/*`/`blob:`). Returns `null` if runtime config is not yet hydrated. */
  getFileUrlSync(filePath: string): string | null
  /** Asynchronously build an authenticated Bridge `/v1/system/file` URL for `<img src>` (resolving native runtime config if needed). */
  getFileUrl(filePath: string): Promise<string | null>
  quit(): Promise<{ ok: boolean }>
}

export interface DSHNativeAppAPI {
  reload(): Promise<{ ok: boolean }>
  captureScreenshot(): Promise<{ ok: boolean; dataUrl: string; width: number; height: number }>
  saveFeedbackScreenshot(opts: { dataUrl: string; filename?: string }): Promise<{ ok: boolean; path: string; relativePath: string; bytes: number }>
  iterate?(payload: {
    instruction: string
    annotationImagePath?: string
    region?: { x: number; y: number; w: number; h: number; viewportWidth?: number; viewportHeight?: number }
    domHint?: string
    hasAnnotations?: boolean
    skipSelfVerify?: boolean
    openBuildPanel?: boolean
    model?: { provider: string; model: string; reasoningEffort?: string }
  }): Promise<{ ok: boolean; sessionId: string; presetId: string; buildPanelOpened?: boolean }>
  getIterateStatus?(sessionId: string): Promise<Record<string, unknown>>
  openBuildPanel?(sessionId: string): Promise<{ ok: boolean; opened: boolean }>
}

export interface DSHNativeQuickEditAPI {
  setStatus(opts: { state: 'idle' | 'running' | 'question' | 'done' | 'error'; label?: string }): Promise<{ ok: boolean }>
  onToggle(cb: () => void): () => void
}

export interface DSHNativeBridge {
  meta: {
    appId: string
    appDir: string
    isFloating: boolean
    titleBarStyle?: string
    titleBarHeight?: number
    quickEditEnabled?: boolean
    isNativeShell: boolean
    shellVersion: string
  }
  invoke(method: string, params?: Record<string, unknown>): Promise<unknown>
  on(event: string, cb: (payload: unknown) => void): () => void
  app: DSHNativeAppAPI
  quickEdit?: DSHNativeQuickEditAPI
  window: DSHNativeWindowAPI
  floating: DSHNativeFloatingAPI
  tray: DSHNativeTrayAPI
  notify: DSHNativeNotifyAPI
  hotkey: DSHNativeHotkeyAPI
  dsh: {
    getRuntimeConfig(): Promise<DSHRuntimeConfig>
    ensureRunning(timeoutMs?: number): Promise<EnsureDSHResult>
    openTroubleshoot(opts?: { error?: string }): Promise<{ ok: boolean; view: string }>
    openAppCenter(opts?: { view?: string; sessionId?: string; error?: string }): Promise<{ ok: boolean; view: string }>
  }
  system: DSHNativeSystemAPI
}

export interface AgentSessionCreateOptions {
  preset?: string
  title?: string
  cwd?: string
  scopeKey?: string
  hidden?: boolean
  pinned?: boolean
  role?: LlmModelRole
  model?: string | LlmModelSelection
  reasoningEffort?: string
}

export interface AgentSessionSummary {
  id: string
  title: string
  initialPrompt?: string
  scopeKey?: string
  hidden?: boolean
  preview?: string
  pinned?: boolean
  messageCount?: number
  role?: 'build' | 'runtime'
  running?: boolean
  cwd?: string
  agentPreset?: string
  createdAt?: string | number
  updatedAt?: string | number
}

export interface AgentSessionListQuery {
  scopeKey?: string
  q?: string
  limit?: number
  offset?: number
  [key: string]: string | number | boolean | undefined
}

export interface AgentSessionListResult {
  ok: boolean
  sessions: AgentSessionSummary[]
  total?: number
  all?: {
    build: AgentSessionSummary[]
    runtime: AgentSessionSummary[]
  }
}

export interface AgentSessionUpdatePatch {
  title?: string
  scopeKey?: string
  hidden?: boolean
  preview?: string
  pinned?: boolean
  messageCount?: number
}

export type AgentPromptMode = 'queue' | 'steer'

export interface AgentSessionState {
  running?: boolean
  busy?: boolean
  active?: boolean
  model?: ModelSelection | null
  [key: string]: unknown
}

export interface AgentPromptOptions {
  text: string
  attachments?: unknown[]
  mode?: AgentPromptMode
}

export interface AgentPromptResult {
  ok: boolean
  sessionId: string
  requestId?: string
  mode?: AgentPromptMode
  result?: unknown
  [key: string]: unknown
}

export interface AgentModelCatalogResult {
  ok: boolean
  catalog: ModelCatalogPayload
}

export interface AgentSelectModelResult {
  ok: boolean
  model: ModelSelection
}

export interface AgentStateResult {
  ok: boolean
  sessionId: string
  state: AgentSessionState | null
  projections?: Record<string, unknown>
  lastAssistantText?: string
  running?: boolean
  [key: string]: unknown
}

export interface AgentPtcSubCall {
  id: string
  name: string
  summary?: string
  input?: string
  output?: string
  status?: 'running' | 'done' | 'error'
  durationMs?: number
}

export interface AgentToolTrace {
  id?: string
  name: string
  status?: 'running' | 'done' | 'error' | string
  summary?: string
  code?: string
  input?: string
  output?: string
  durationMs?: number
  subCalls?: AgentPtcSubCall[]
}

export interface AgentTimelineTask {
  id: string
  parent: string | null
  title: string
  description?: string
  status: 'pending' | 'active' | 'paused' | 'blocked' | 'done' | 'retired'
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

export interface AgentTimelineTree {
  id: string
  title?: string
  tasks: AgentTimelineTask[]
  createdAt?: number
  updatedAt?: number
}

export interface AgentTimelineView {
  trees: AgentTimelineTree[]
  annotations?: Array<Record<string, unknown>>
  activeTreeId: string | null
  reports?: Array<Record<string, unknown>>
  error: string | null
}

export interface AgentContextInjection {
  id: string
  label: string
  tags?: string[]
  content: string
}

export interface AgentMessageRecord {
  id?: string
  role: 'user' | 'assistant'
  text: string
  reasoning?: string
  reasoningDurationMs?: number
  content?: unknown
  seq?: number
  timestamp?: string
  createdAt?: string
  durationMs?: number
  turnDurationMs?: number
  contextInjections?: AgentContextInjection[]
  tools?: AgentToolTrace[]
  visuals?: Array<Record<string, unknown>>
}

export type AgentMessageItem = AgentMessageRecord

export interface AgentMessagesResult {
  ok: boolean
  sessionId: string
  title?: string
  scopeKey?: string
  pinned?: boolean
  messageCount?: number
  running?: boolean
  state?: AgentSessionState | null
  messages: AgentMessageRecord[]
  lastAssistantText: string
  timeline?: AgentTimelineView | null
  cursor: number
  hasMore: boolean
  records: unknown[]
}

export interface AgentWaitOptions {
  timeoutMs?: number
  afterSeq?: number
  maxMessages?: number
}

export interface AgentWaitResult {
  ok: boolean
  sessionId: string
  reason: string
  turnEndReason?: string
  blocked?: boolean
  error?: string
  state: Record<string, unknown> | null
  replyText: string
  messages: AgentMessageRecord[]
  records: unknown[]
}

export interface AgentAskAndWaitOptions extends AgentWaitOptions {
  attachments?: unknown[]
  mode?: AgentPromptMode
}

export interface AgentSubscribeOptions {
  autoReconnect?: boolean
  reconnectDelayMs?: number
  maxReconnectDelayMs?: number
  onOpen?: () => void
  onClose?: (ev: unknown) => void
  onError?: (err: unknown) => void
}

export interface STTTranscribeOptions {
  wavBase64?: string
  audioBase64?: string
  language?: string
  provider?: string
}

export interface STTAutoListenOptions {
  silenceMs?: number
  minSpeechMs?: number
  preRollMs?: number
  speechThreshold?: number
  maxUtteranceMs?: number
  levelIntervalMs?: number
  bargeIn?: boolean
  transcribe?: boolean
  includeAudio?: boolean
  language?: string
  provider?: string
}

export interface DSHAutoListenStartResult {
  ok: boolean
  listenId?: string
  listening?: boolean
  paused?: boolean
  bargeIn?: boolean
  /** @deprecated Compatibility alias for `listenId`. */
  sessionId?: string
  /** @deprecated Compatibility alias for `listening`. */
  active?: boolean
  [k: string]: unknown
}

export interface DSHAutoListenStateResult {
  ok: boolean
  listening?: boolean
  paused?: boolean
  /** @deprecated Compatibility alias for `listening`. */
  active?: boolean
  [k: string]: unknown
}

export type AutoListenEventKind = 'speech-start' | 'speech-end' | 'utterance' | 'level' | 'error'

export interface DSHAutoListenEvent {
  type: 'stt:auto-listen'
  event: AutoListenEventKind
  appId?: string
  listenId?: string
  speaking?: boolean
  paused?: boolean
  bargeIn?: boolean
  level?: number
  durationMs?: number
  text?: string
  wavBase64?: string
  error?: string
  code?: string
  ts?: number
  /** @deprecated Compatibility alias for `listenId`. */
  sessionId?: string
  /** @deprecated Optional utterance identifier if supplied by a bridge implementation. */
  utteranceId?: string
  /** @deprecated Compatibility alias for `ts`. */
  timestamp?: string | number
  [key: string]: unknown
}

export type AutoListenEvent = DSHAutoListenEvent

export type OcrPurpose = 'text_recognition' | 'rich_layout_recognition'
export type OcrEngine = 'deepseek' | 'apple' | 'auto'

export interface OcrLocalLine {
  text: string
  confidence: number
  box: { x: number; y: number; w: number; h: number }
}

export interface OcrLocalRecognizeOptions {
  filePath?: string
  base64?: string
  dataUrl?: string
  languages?: string[]
  recognitionLevel?: 'accurate' | 'fast'
  usesLanguageCorrection?: boolean
  signal?: AbortSignal
}

export interface OcrLocalRecognizeResult {
  ok: boolean
  engine: 'apple-vision'
  text: string
  fullText: string
  lines: OcrLocalLine[]
  durationMs?: number
  code?: string
  error?: string
}

export interface OcrRecognizeOptions {
  filePath?: string
  base64?: string
  dataUrl?: string
  fileName?: string
  mimeType?: string
  purpose?: OcrPurpose
  engine?: OcrEngine
  languages?: string[]
  recognitionLevel?: 'accurate' | 'fast'
  usesLanguageCorrection?: boolean
  timeoutMs?: number
  signal?: AbortSignal
}

export interface OcrPageResult {
  index: number
  text: string
  finishReason?: string
}

export interface OcrRecognizeResult {
  ok: boolean
  id?: string
  engine?: string
  purpose: OcrPurpose | string
  pageCount: number
  pages: OcrPageResult[]
  text?: string
  fullText: string
  lines?: OcrLocalLine[]
  durationMs?: number
  usage?: Record<string, unknown>
}

export interface DSHOcrAPI {
  recognize(opts: OcrRecognizeOptions): Promise<OcrRecognizeResult>
  recognizeLocal(opts: OcrLocalRecognizeOptions): Promise<OcrLocalRecognizeResult>
}

export type SearchMode = 'text' | 'text_to_image' | 'image_to_image'

export interface SearchWebOptions {
  query: string
  mode?: SearchMode
  imageUrl?: string
  maxResults?: number
  needContent?: boolean
  timeoutMs?: number
  signal?: AbortSignal
}

export type DSHSearchWebOptions = SearchWebOptions

export interface SearchWebResultItem {
  title?: string
  url: string
  snippet?: string
  imageUrl?: string
  publishedAt?: string
}

export interface SearchWebResult {
  ok: boolean
  mode: SearchMode | string
  query: string
  results: SearchWebResultItem[]
  provider?: string
}

export interface DSHSearchAPI {
  web(opts: SearchWebOptions): Promise<SearchWebResult>
}

export interface STTRecordOptions {
  durationMs?: number
  signal?: AbortSignal
  language?: string
  provider?: string
  targetSampleRate?: number
  onLevel?: (level: number) => void
}

export interface STTRecordingHandle {
  readonly isRecording: boolean
  stop(): Promise<Record<string, unknown>>
  cancel(): Promise<void>
}

export interface TTSSynthesizeOptions {
  text: string
  voice?: string
  format?: string
  provider?: string
  rate?: number
}

export interface TTSSpeakOptions extends Omit<TTSSynthesizeOptions, 'text'> {
  volume?: number
  signal?: AbortSignal
}

export interface CUARunOptions {
  code?: string
  action?: string
  params?: Record<string, unknown>
}

export declare class DSHBridgeError extends Error {
  code: string
  status: number
  details: unknown
  constructor(code: string, message: string, status?: number, details?: unknown)
}

export type AudioCaptureSource = 'mic' | 'system' | 'both'

export interface AudioProcessSourceInfo {
  pid: number
  name: string
  bundleId?: string
  isAudioActive?: boolean
}

export interface AudioSourcesResult {
  ok: boolean
  systemAudioSupported: boolean
  systemAudioBackend?: 'coreaudio-tap' | 'screencapturekit'
  micPermission?: string
  screenRecordingGranted?: boolean
  microphones: Array<{ id: string; name: string }>
  apps: AudioProcessSourceInfo[]
}

export interface AudioCaptureStartOptions {
  source?: AudioCaptureSource
  recordId?: string
  targetPid?: number
  silenceMs?: number
  maxSegmentMs?: number
  transcribe?: boolean
  language?: string
  provider?: string
}

export interface AudioCaptureEvent {
  type: 'audio:capture'
  event:
    | 'started'
    | 'level'
    | 'segment-pending'
    | 'segment-transcribed'
    | 'segment-error'
    | 'paused'
    | 'resumed'
    | 'stopped'
    | 'canceled'
    | 'error'
  appId?: string
  captureId?: string
  recordId?: string
  source?: AudioCaptureSource
  track?: 'mic' | 'system'
  segmentIndex?: number
  startMs?: number
  endMs?: number
  durationMs?: number
  micLevel?: number
  systemLevel?: number
  paused?: boolean
  text?: string
  relAudioPath?: string
  audioPath?: string
  error?: string
  ts: number
}

export interface AudioImportSegment {
  index: number
  startMs: number
  endMs: number
  durationMs: number
  text: string
  error?: string
}

export interface AudioImportEvent {
  type: 'audio:import'
  appId?: string
  recordId?: string
  jobId: string
  phase: 'decoding' | 'chunking' | 'transcribing' | 'done' | 'error'
  message?: string
  completedChunks?: number
  totalChunks?: number
  durationMs?: number
  segmentCount?: number
  segment?: AudioImportSegment
  error?: string
  ts: number
}

export interface DSHAudioAPI {
  listSources(): Promise<AudioSourcesResult>
  startCapture(opts?: AudioCaptureStartOptions): Promise<{
    ok: boolean
    captureId?: string
    recordId?: string
    source?: AudioCaptureSource
    relAudioPath?: string
    audioPath?: string
    systemAudioBackend?: 'coreaudio-tap' | 'screencapturekit'
    code?: string
    permission?: 'microphone' | 'system-audio' | 'screen-recording'
    error?: string
  }>
  pauseCapture(): Promise<{ ok: boolean; active?: boolean; paused?: boolean; durationMs?: number }>
  resumeCapture(): Promise<{ ok: boolean; active?: boolean; paused?: boolean; durationMs?: number }>
  stopCapture(): Promise<{
    ok: boolean
    active?: boolean
    captureId?: string
    recordId?: string
    relAudioPath?: string
    audioPath?: string
    durationMs?: number
    byteLength?: number
  }>
  cancelCapture(): Promise<{ ok: boolean }>
  getCaptureStatus(): Promise<{
    ok: boolean
    active: boolean
    paused: boolean
    source?: AudioCaptureSource
    captureId?: string
    recordId?: string
    relAudioPath?: string
    durationMs: number
    micLevel: number
    systemLevel: number
  }>
  onCaptureEvent(listener: (ev: AudioCaptureEvent) => void): Unsubscribe
  uploadFile(
    fileOrBytes: Blob | File | ArrayBuffer | Uint8Array,
    fileName?: string,
    opts?: { recordId?: string },
  ): Promise<{
    ok: boolean
    recordId: string
    fileName: string
    relAudioPath: string
    audioPath: string
    byteLength: number
  }>
  importAndTranscribe(opts: {
    filePath: string
    recordId?: string
    jobId?: string
    language?: string
    provider?: string
    copyOriginal?: boolean
  }): Promise<{
    ok: boolean
    jobId: string
    recordId: string
    relAudioPath: string
    audioPath: string
    fileName: string
    durationMs: number
    decoder: string
    segments: AudioImportSegment[]
    fullText: string
  }>
  onImportEvent(listener: (ev: AudioImportEvent) => void): Unsubscribe
  getStreamUrl(relOrDataPath: string): Promise<string>
  openPermissionSettings(
    permission: 'microphone' | 'system-audio' | 'screen-recording' | 'accessibility',
  ): Promise<{ ok: boolean; permission: string }>
}

export interface DSHAppClient {
  readonly isNativeShell: boolean
  readonly isEmbedded: boolean
  configure(patch: DSHAppOptions): DSHRuntimeConfig
  getRuntimeConfig(): Promise<DSHRuntimeConfig>
  ensureDSH(opts?: { timeoutMs?: number }): Promise<EnsureDSHResult>
  openTroubleshoot(opts?: { error?: string }): Promise<{ ok: boolean; view: string }>
  openAppCenter(opts?: { view?: string; sessionId?: string; error?: string }): Promise<{ ok: boolean; view: string }>
  health(): Promise<Record<string, unknown>>
  me(): Promise<Record<string, unknown>>
  agent: {
    createSession(opts?: AgentSessionCreateOptions): Promise<Record<string, unknown>>
    listSessions(queryOrScopeKey?: string | AgentSessionListQuery): Promise<AgentSessionListResult>
    getSessionMessages(sessionId: string, opts?: { maxMessages?: number; throughSeq?: number; beforeSeq?: number }): Promise<AgentMessagesResult>
    updateSession(sessionId: string, patch: AgentSessionUpdatePatch): Promise<{ ok: boolean; sessionId: string; session: AgentSessionSummary | null }>
    deleteSession(sessionId: string): Promise<Record<string, unknown>>
    prompt(sessionId: string, opts: AgentPromptOptions): Promise<AgentPromptResult>
    steer(sessionId: string, text: string, opts?: { attachments?: unknown[] }): Promise<AgentPromptResult>
    queue(sessionId: string, text: string, opts?: { attachments?: unknown[] }): Promise<AgentPromptResult>
    cancel(sessionId: string): Promise<Record<string, unknown>>
    getState(sessionId: string): Promise<AgentStateResult>
    getMessages(sessionId: string, opts?: { maxMessages?: number; throughSeq?: number; beforeSeq?: number; cursorOnly?: boolean }): Promise<AgentMessagesResult>
    getLastReply(sessionId: string): Promise<string>
    wait(sessionId: string, opts?: AgentWaitOptions): Promise<AgentWaitResult>
    askAndWait(sessionId: string, text: string, opts?: AgentAskAndWaitOptions): Promise<AgentWaitResult>
    getModelCatalog(): Promise<AgentModelCatalogResult>
    selectModel(sessionId: string, selection: ModelSelection): Promise<AgentSelectModelResult>
    listModels(): Promise<Record<string, unknown>>
    subscribe(
      sessionId: string,
      onEvent: (event: Record<string, unknown>) => void,
      opts?: AgentSubscribeOptions,
    ): Unsubscribe & {
      ready?: Promise<boolean>
      close?: () => void
      unsubscribe?: () => void
      readonly readyState?: number
    }
  }
  stt: {
    catalog(): Promise<Record<string, unknown>>
    recordStart(): Promise<{ ok: boolean; recordingId?: string }>
    recordLevel(): Promise<{ ok: boolean; recording: boolean; level: number; durationMs: number }>
    recordStop(opts?: { transcribe?: boolean; language?: string; provider?: string }): Promise<{ ok: boolean; wavBase64: string; durationMs: number; text?: string; [k: string]: unknown }>
    recordCancel(): Promise<{ ok: boolean }>
    startAutoListen(opts?: STTAutoListenOptions): Promise<DSHAutoListenStartResult>
    pauseAutoListen(): Promise<DSHAutoListenStateResult>
    resumeAutoListen(): Promise<DSHAutoListenStateResult>
    stopAutoListen(): Promise<DSHAutoListenStateResult>
    onAutoListenEvent(listener: (ev: DSHAutoListenEvent) => void): Unsubscribe
    transcribe(opts: STTTranscribeOptions): Promise<Record<string, unknown>>
    transcribeWav(wavDataOrBase64: Uint8Array | ArrayBuffer | string, opts?: { language?: string; provider?: string }): Promise<Record<string, unknown>>
    startRecording(opts?: STTRecordOptions): Promise<STTRecordingHandle>
    recordAndTranscribe(opts?: STTRecordOptions): Promise<Record<string, unknown>>
  }
  audio: DSHAudioAPI
  tts: {
    synthesize(opts: TTSSynthesizeOptions): Promise<{ audioBase64: string; mimeType: string; byteLength?: number; [k: string]: unknown }>
    speak(text: string, opts?: TTSSpeakOptions): Promise<{ ok: boolean; mimeType?: string; aborted?: boolean }>
  }
  cua: {
    status(): Promise<Record<string, unknown>>
    run(opts: CUARunOptions): Promise<Record<string, unknown>>
  }
  schedule: {
    list(query?: Record<string, string>): Promise<Record<string, unknown>>
    create(spec: Record<string, unknown>): Promise<Record<string, unknown>>
    update(id: string, patch: Record<string, unknown>): Promise<Record<string, unknown>>
    delete(id: string): Promise<Record<string, unknown>>
  }
  skills: {
    list(): Promise<Record<string, unknown>>
  }
  mcp: {
    list(): Promise<Record<string, unknown>>
  }
  llm: {
    getModels(): Promise<LlmModelsResult>
    complete(opts: LlmCompleteOptions): Promise<LlmCompleteResult>
    stream(opts: LlmCompleteOptions, onChunk?: (chunk: LlmStreamChunk) => void): Promise<LlmCompleteResult>
  }
  ocr: DSHOcrAPI
  search: DSHSearchAPI
  net: {
    fetch(url: string, opts?: NetFetchOptions): Promise<NetFetchResult>
  }
  capabilities: DSHCapabilitiesAPI
  capture: DSHCaptureAPI
  screenshotActions: DSHScreenshotActionsAPI
  settings: DSHSettingsAPI
  dsh: DSHDshAPI
  app: DSHNativeAppAPI
  quickEdit: DSHNativeQuickEditAPI
  window: DSHNativeWindowAPI
  floating: DSHNativeFloatingAPI
  tray: DSHNativeTrayAPI
  notify: DSHNativeNotifyAPI
  hotkey: DSHNativeHotkeyAPI
  system: DSHNativeSystemAPI
  createDSHApp: typeof createDSHApp
  DSHBridgeError: typeof DSHBridgeError
  encodePcm16Wav: typeof encodePcm16Wav
  bytesToBase64: typeof bytesToBase64
  base64ToBytes: typeof base64ToBytes
}

export declare function createDSHApp(options?: DSHAppOptions): DSHAppClient
export declare function encodePcm16Wav(samples: Float32Array | number[], inputSampleRate: number, targetSampleRate?: number): Uint8Array
export declare function bytesToBase64(bytes: Uint8Array | ArrayBuffer): string
export declare function base64ToBytes(base64: string): Uint8Array
export declare const DSHApp: DSHAppClient
export default DSHApp

declare global {
  interface Window {
    DSHApp: DSHAppClient
    dshNative?: DSHNativeBridge
    dshFloating?: {
      windowId?: string
      resize(width: number, height: number): void
      close(): void
      hide?(): void
      setPosition?(x: number, y: number): void
      startDrag?(): void
      onFilesDropped?(cb: (paths: string[]) => void): () => void
    }
    __DSH_APP_EMBED__?: DSHAppEmbedConfig
  }
}
