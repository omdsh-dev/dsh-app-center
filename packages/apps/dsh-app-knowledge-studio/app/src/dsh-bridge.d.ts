/**
 * Self-contained ambient declarations for window.DSHApp, window.DSHUI, window.dshNative,
 * and window.dshFloating (v0.6.1 Helper + Hidden Sessions + Direct LLM + Obsidian FS APIs).
 */
export interface DSHRuntimeConfig {
  appId: string
  appToken: string
  appDir: string
  httpUrl: string
  wsUrl: string
}

export type AppModelRole = 'primary' | 'auxiliary'

export interface ModelSelectionChoice {
  provider: string
  model: string
  reasoningEffort?: string
}

export interface LlmMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

export interface LlmCompleteOptions {
  role?: AppModelRole
  model?: ModelSelectionChoice
  system?: string
  prompt?: string
  messages?: LlmMessage[]
  temperature?: number
  maxTokens?: number
  stop?: string[]
  json?: boolean
  signal?: AbortSignal
}

export interface LlmCompleteResult {
  ok?: boolean
  text: string
  parsedJson?: unknown
  jsonMode?: 'native' | 'prompt-fallback'
  jsonRetries?: number
  reasoning?: string
  finishReason?: string
  usage?: Record<string, unknown>
  model?: ModelSelectionChoice
}

export type OcrPurpose = 'text_recognition' | 'rich_layout_recognition'

export interface OcrRecognizeOptions {
  filePath?: string
  base64?: string
  dataUrl?: string
  fileName?: string
  mimeType?: string
  purpose?: OcrPurpose
  timeoutMs?: number
  signal?: AbortSignal
}

export interface OcrRecognizeResult {
  ok: boolean
  id?: string
  purpose: OcrPurpose | string
  pageCount: number
  pages: Array<{ index: number; text: string; finishReason?: string }>
  fullText: string
  usage?: Record<string, unknown>
}

export interface SearchWebOptions {
  query: string
  mode?: 'text' | 'text_to_image' | 'image_to_image'
  imageUrl?: string
  maxResults?: number
  timeoutMs?: number
  signal?: AbortSignal
}

export interface SearchWebResult {
  ok: boolean
  mode: string
  query: string
  results: Array<{
    title?: string
    url: string
    snippet?: string
    imageUrl?: string
    publishedAt?: string
  }>
  provider?: string
}

export interface DSHSettingsAPI {
  get(): Promise<Record<string, unknown>>
  get<T = unknown>(key: string): Promise<T | undefined>
  getSchema(): Promise<Array<Record<string, unknown>>>
  set(patch: Record<string, unknown>): Promise<Record<string, unknown>>
  set(key: string, value: unknown): Promise<Record<string, unknown>>
  onChange(
    cb: (values: Record<string, unknown>, meta: { changedKeys: string[]; updatedAt?: string }) => void,
  ): () => void
}

export interface LlmStreamChunk {
  type: 'text-delta' | 'reasoning-delta' | 'usage' | 'done' | 'error' | string
  delta?: string
  text?: string
  reasoning?: string
  error?: string
  finishReason?: string
  usage?: Record<string, unknown>
  model?: ModelSelectionChoice
}

export interface LlmModelsResponse {
  ok?: boolean
  configured?: { primary: ModelSelectionChoice | null; auxiliary: ModelSelectionChoice | null }
  effective?: { primary: ModelSelectionChoice | null; auxiliary: ModelSelectionChoice | null }
  catalog?: unknown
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

export interface ListDirEntry {
  name: string
  path: string
  relativePath?: string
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

export interface AgentMessageRecord {
  id?: string
  role: 'user' | 'assistant' | 'system' | 'tool'
  text: string
  reasoning?: string
  reasoningDurationMs?: number
  content?: unknown
  seq?: number
  timestamp?: string
  createdAt?: string
  durationMs?: number
  turnDurationMs?: number
  isMeta?: boolean
  contextInjections?: Array<{
    id: string
    label: string
    tags?: string[]
    content: string
  }>
  tools?: AgentToolTrace[]
  visuals?: Array<Record<string, unknown>>
}

export interface AgentMessagesResult {
  ok: boolean
  sessionId: string
  title?: string
  scopeKey?: string
  pinned?: boolean
  messageCount?: number
  running?: boolean
  state?: Record<string, unknown> | null
  messages: AgentMessageRecord[]
  lastAssistantText: string
  timeline?: unknown
  cursor: number
  hasMore: boolean
  records: unknown[]
}

export interface AgentStateResult {
  ok: boolean
  sessionId: string
  state: Record<string, unknown> | null
  projections?: Record<string, unknown>
  lastAssistantText?: string
  running?: boolean
}

export interface AgentWaitResult {
  ok: boolean
  sessionId: string
  reason: string
  state: Record<string, unknown> | null
  replyText: string
  messages: AgentMessageRecord[]
  records: unknown[]
}

export interface AgentSessionSummary {
  sessionId?: string
  id?: string
  title?: string
  initialPrompt?: string
  scopeKey?: string
  hidden?: boolean
  preview?: string
  pinned?: boolean
  running?: boolean
  createdAt?: string | number
  updatedAt?: string | number
  messageCount?: number
}

export interface FloatingShowOptions {
  url?: string
  entry?: string
  title?: string
  width?: number
  height?: number
  mode?: 'capsule' | 'panel'
  alwaysOnTop?: boolean
}

export interface DSHAppClient {
  readonly isNativeShell: boolean
  readonly isEmbedded?: boolean
  getRuntimeConfig(): Promise<DSHRuntimeConfig>
  ensureDSH(opts?: { timeoutMs?: number }): Promise<{ ok: boolean; error?: string }>
  openAppCenter?(opts?: { view?: string; sessionId?: string; error?: string }): Promise<{ ok: boolean; view: string }>
  me(): Promise<{ app?: { id?: string; name?: string; description?: string } }>
  bytesToBase64(bytes: Uint8Array | ArrayBuffer): string
  base64ToBytes(base64: string): Uint8Array
  llm?: {
    getModels(): Promise<LlmModelsResponse>
    complete(opts: LlmCompleteOptions): Promise<LlmCompleteResult>
    stream(
      opts: LlmCompleteOptions,
      onChunk?: (chunk: LlmStreamChunk) => void,
    ): Promise<LlmCompleteResult>
  }
  ocr?: {
    recognize(opts: OcrRecognizeOptions): Promise<OcrRecognizeResult>
  }
  search?: {
    web(opts: SearchWebOptions): Promise<SearchWebResult>
  }
  settings?: DSHSettingsAPI
  agent: {
    createSession(opts?: {
      preset?: string
      title?: string
      cwd?: string
      scopeKey?: string
      hidden?: boolean
      model?: string | ModelSelectionChoice
      role?: AppModelRole
      reasoningEffort?: string
    }): Promise<{ sessionId?: string; id?: string; title?: string; scopeKey?: string }>
    listSessions?(
      queryOrScopeKey?: string | Record<string, string | number | boolean>,
    ): Promise<{ ok?: boolean; sessions?: AgentSessionSummary[]; items?: AgentSessionSummary[]; total?: number }>
    getSessionMessages?(
      sessionId: string,
      opts?: { maxMessages?: number; throughSeq?: number; beforeSeq?: number },
    ): Promise<AgentMessagesResult>
    getMessages?(
      sessionId: string,
      opts?: { maxMessages?: number; throughSeq?: number; beforeSeq?: number },
    ): Promise<AgentMessagesResult>
    updateSession?(
      sessionId: string,
      patch: {
        title?: string
        scopeKey?: string
        hidden?: boolean
        preview?: string
        pinned?: boolean
        messageCount?: number
      },
    ): Promise<Record<string, unknown>>
    deleteSession?(sessionId: string): Promise<Record<string, unknown>>
    prompt?(
      sessionId: string,
      opts: { text: string; attachments?: unknown[]; mode?: 'steer' | 'queue' },
    ): Promise<Record<string, unknown>>
    steer?(sessionId: string, text: string, opts?: { attachments?: unknown[] }): Promise<Record<string, unknown>>
    queue?(sessionId: string, text: string, opts?: { attachments?: unknown[] }): Promise<Record<string, unknown>>
    getState?(sessionId: string): Promise<AgentStateResult>
    wait?(
      sessionId: string,
      opts?: { timeoutMs?: number; afterSeq?: number; maxMessages?: number },
    ): Promise<AgentWaitResult>
    getModelCatalog?(): Promise<{ ok?: boolean; catalog?: unknown }>
    selectModel?(
      sessionId: string,
      selection: ModelSelectionChoice,
    ): Promise<{ ok?: boolean; model?: ModelSelectionChoice }>
    listModels?(): Promise<Record<string, unknown>>
    cancel(sessionId: string): Promise<Record<string, unknown>>
    askAndWait(
      sessionId: string,
      text: string,
      opts?: { timeoutMs?: number; maxMessages?: number; afterSeq?: number; mode?: string },
    ): Promise<AgentWaitResult>
    subscribe?(
      sessionId: string,
      onEvent: (ev: Record<string, unknown>) => void,
      opts?: { autoReconnect?: boolean },
    ): () => void
  }
  stt: {
    recordStart?(): Promise<{ ok: boolean; recordingId?: string }>
    recordLevel?(): Promise<{ ok: boolean; recording: boolean; level: number; durationMs: number }>
    recordStop?(opts?: { transcribe?: boolean; language?: string; provider?: string }): Promise<{
      ok: boolean
      wavBase64?: string
      durationMs?: number
      text?: string
      transcript?: string
    }>
    recordCancel?(): Promise<{ ok: boolean }>
    transcribe(opts: {
      wavBase64?: string
      audioBase64?: string
      language?: string
      provider?: string
    }): Promise<{ text?: string; transcript?: string; value?: { text?: string } }>
  }
  floating?: {
    open?(opts?: FloatingShowOptions): Promise<{ ok: boolean; visible?: boolean }>
    show?(opts?: FloatingShowOptions): Promise<{ ok: boolean; visible?: boolean }>
    hide?(): Promise<{ ok: boolean; visible?: boolean }>
    toggle?(opts?: FloatingShowOptions): Promise<{ ok: boolean; visible?: boolean }>
    resize?(width: number, height: number, opts?: { animate?: boolean }): Promise<{ ok: boolean }>
    close?(): Promise<{ ok: boolean; visible?: boolean }>
  }
  system: {
    openExternal(url: string): Promise<{ ok: boolean }>
    copyText(text: string): Promise<{ ok: boolean }>
    readClipboard(): Promise<string>
    pickFile(opts?: PickFileOptions): Promise<PickFileResult>
    saveFile(opts?: SaveFileOptions): Promise<SaveFileResult>
    readFile(opts: string | ReadFileOptions): Promise<ReadFileResult>
    writeFile(opts: WriteFileOptions): Promise<WriteFileResult>
    deleteFile?(opts: string | { path: string; recursive?: boolean }): Promise<{ ok: boolean; path: string }>
    renameFile?(opts: { from: string; to: string }): Promise<{ ok: boolean; from: string; to: string }>
    mkdir?(opts: string | { path: string }): Promise<{ ok: boolean; path: string }>
    listDir?(opts?: string | ListDirOptions): Promise<ListDirResult>
    revealInFinder(path: string): Promise<{ ok: boolean; path: string }>
    quit(): Promise<{ ok: boolean }>
  }
  net?: {
    fetch(url: string, opts?: NetFetchOptions): Promise<NetFetchResult>
  }
  window?: {
    startDrag(): Promise<{ ok: boolean }>
    focus?(): Promise<{ ok: boolean }>
    show?(): Promise<{ ok: boolean }>
  }
  capabilities?: {
    registerHandler(
      action: string,
      fn: (input: Record<string, unknown>) => unknown | Promise<unknown>,
    ): () => void
    unregisterHandler(action: string): void
    list(appId?: string): Promise<{ ok: boolean; capabilities: Array<Record<string, unknown>> }>
    invoke(
      appId: string,
      action: string,
      input?: unknown,
      options?: { autoWake?: boolean; timeoutMs?: number },
    ): Promise<Record<string, unknown>>
  }
}

export interface DSHUIApi {
  __initialized?: boolean
  toast(message: string, tone?: 'info' | 'success' | 'error', durationMs?: number): void
}

export interface DSHNativeMeta {
  appId: string
  appDir: string
  isFloating?: boolean
  titleBarStyle?: string
  titleBarHeight?: number
  quickEditEnabled?: boolean
  isNativeShell?: boolean
}

export interface DSHFloatingGlobal {
  resize(width: number, height: number): void
  close(): void
  setTheme?(theme: 'light' | 'dark'): void
  setPosition?(x: number, y: number): void
  startDrag?(): void
  onFilesDropped?(cb: (paths: string[]) => void): () => void
}

declare global {
  interface Window {
    DSHApp?: DSHAppClient
    DSHUI?: DSHUIApi
    dshNative?: { meta?: DSHNativeMeta }
    dshFloating?: DSHFloatingGlobal
    __DSH_APP_EMBED__?: { appId?: string; appDir?: string; httpUrl?: string; wsUrl?: string; token?: string; embedded?: true }
  }
}

declare module '*.css' {
  const content: string
  export default content
}
