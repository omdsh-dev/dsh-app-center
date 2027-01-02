export type AppModelRole = 'primary' | 'auxiliary'

export interface ModelSelectionChoice {
  provider: string
  model: string
  reasoningEffort?: string
}

export type DshLlmImageMediaType = 'image/png' | 'image/jpeg' | 'image/webp'

export type DshLlmImageInput =
  | string
  | {
      mediaType?: DshLlmImageMediaType | 'image/jpg' | string
      data: string
      name?: string
    }

export type DshLlmMessageContentPart =
  | { type: 'text'; text: string }
  | {
      type: 'image'
      mediaType?: DshLlmImageMediaType | 'image/jpg' | string
      data: string
      name?: string
    }
  | {
      type: 'image_url'
      image_url: { url: string } | string
      name?: string
    }

export interface DshLlmMessage {
  role: 'system' | 'user' | 'assistant'
  content: string | DshLlmMessageContentPart[]
}

export type DshLlmResponseFormat =
  | 'json_object'
  | { type: 'json_object' }
  | { type: 'json_schema'; json_schema: Record<string, unknown> }

export interface DshLlmCompleteOptions {
  role?: AppModelRole
  model?: ModelSelectionChoice
  system?: string
  prompt?: string
  messages?: DshLlmMessage[]
  images?: DshLlmImageInput[]
  allowImageFallback?: boolean
  temperature?: number
  maxTokens?: number
  reasoningEffort?: string
  stop?: string[]
  json?: boolean
  responseFormat?: DshLlmResponseFormat
  jsonSchema?: Record<string, unknown>
  jsonMaxRetries?: number
  signal?: AbortSignal
}

export interface DshLlmCompleteResult {
  ok: boolean
  text: string
  parsedJson?: unknown
  jsonMode?: 'native' | 'prompt-fallback'
  jsonRetries?: number
  imageFallbackUsed?: boolean
  reasoning?: string
  finishReason?: string
  usage?: Record<string, unknown>
  model?: ModelSelectionChoice
}

export interface DshLlmStreamChunk {
  type: 'text-delta' | 'reasoning-delta' | 'usage' | 'done' | 'error'
  delta?: string
  text?: string
  reasoning?: string
  error?: string
  code?: string
  finishReason?: string
  usage?: Record<string, unknown>
  model?: ModelSelectionChoice
  imageFallbackUsed?: boolean
}

export interface DshLlmModelsResult {
  ok: boolean
  configured: {
    primary: ModelSelectionChoice | null
    auxiliary: ModelSelectionChoice | null
  }
  effective: {
    primary: ModelSelectionChoice | null
    auxiliary: ModelSelectionChoice | null
  }
  llmQueue?: {
    active: number
    queued: number
    maxConcurrency: number
  }
  catalog?: unknown
}

export interface DshNetFetchOptions {
  method?: string
  headers?: Record<string, string>
  body?: string
  responseType?: 'text' | 'base64'
  timeoutMs?: number
}

export interface DshNetFetchResult {
  ok: boolean
  status: number
  statusText: string
  url: string
  contentType: string
  headers: Record<string, string>
  body: string
  byteLength: number
}

export interface DshSystemPickFileOptions {
  title?: string
  buttonLabel?: string
  defaultDir?: string
  multiple?: boolean
  directories?: boolean
  files?: boolean
  allowedExtensions?: string[]
}

export interface DshSystemReadFileOptions {
  path: string
  encoding?: 'utf8' | 'base64'
  maxBytes?: number
}

export interface DshSystemWriteFileOptions {
  path: string
  content: string
  encoding?: 'utf8' | 'base64'
}

export interface DshAgentSessionSummary {
  sessionId?: string
  id?: string
  title?: string
  initialPrompt?: string
  preview?: string
  scopeKey?: string
  hidden?: boolean
  pinned?: boolean
  role?: 'build' | 'runtime'
  running?: boolean
  cwd?: string
  agentPreset?: string
  presetId?: string
  updatedAt?: string | number
  createdAt?: string | number
  messageCount?: number
}

export interface DshAgentPtcSubCall {
  id: string
  name: string
  summary?: string
  input?: string
  output?: string
  status?: 'running' | 'done' | 'error'
  durationMs?: number
}

export interface DshAgentToolTrace {
  id?: string
  name: string
  status?: 'running' | 'done' | 'error' | string
  summary?: string
  code?: string
  input?: string
  output?: string
  durationMs?: number
  subCalls?: DshAgentPtcSubCall[]
}

export interface DshAgentTimelineTask {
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
}

export interface DshAgentTimelineTree {
  id: string
  title?: string
  tasks: DshAgentTimelineTask[]
  createdAt?: number
  updatedAt?: number
}

export interface DshAgentTimelineView {
  trees: DshAgentTimelineTree[]
  activeTreeId: string | null
  error: string | null
}

export interface DshAgentMessageRecord {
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
  contextInjections?: Array<{
    id: string
    label: string
    tags?: string[]
    content: string
  }>
  tools?: DshAgentToolTrace[]
  visuals?: Array<Record<string, unknown>>
}

export interface DshAgentMessagesResult {
  ok: boolean
  sessionId: string
  title?: string
  scopeKey?: string
  pinned?: boolean
  messageCount?: number
  messages: DshAgentMessageRecord[]
  lastAssistantText: string
  timeline?: DshAgentTimelineView | null
  cursor?: number
  hasMore?: boolean
  records?: unknown[]
}

export interface DshAgentAskAndWaitResult {
  ok: boolean
  sessionId: string
  reason: string
  state: Record<string, unknown> | null
  replyText: string
  messages: DshAgentMessageRecord[]
}

export interface DshAppEmbedConfig {
  appId?: string
  token?: string
  httpUrl?: string
  wsUrl?: string
  appDir?: string
  embedded?: boolean
  [k: string]: unknown
}

export interface DshDelegatedSession {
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

export interface DshDelegateSessionOptions {
  title?: string
  prompt: string
  cwd?: string
  createDir?: boolean
  preset?: 'ptc' | 'standard' | 'minimal'
  contextSummary?: string
  metadata?: Record<string, unknown>
  autoOpen?: boolean
}

export type DshOcrPurpose = 'text_recognition' | 'rich_layout_recognition'

export interface DshOcrRecognizeOptions {
  filePath?: string
  base64?: string
  dataUrl?: string
  fileName?: string
  mimeType?: string
  purpose?: DshOcrPurpose
  timeoutMs?: number
  signal?: AbortSignal
}

export interface DshOcrPageResult {
  index: number
  text: string
  finishReason?: string
}

export interface DshOcrRecognizeResult {
  ok: boolean
  id?: string
  purpose: DshOcrPurpose | string
  pageCount: number
  pages: DshOcrPageResult[]
  fullText: string
  usage?: Record<string, unknown>
}

export type DshSearchMode = 'text' | 'text_to_image' | 'image_to_image'

export interface DshSearchWebOptions {
  query: string
  mode?: DshSearchMode
  imageUrl?: string
  maxResults?: number
  needContent?: boolean
  timeoutMs?: number
  signal?: AbortSignal
}

export interface DshSearchWebResultItem {
  title?: string
  url: string
  snippet?: string
  imageUrl?: string
  publishedAt?: string
}

export interface DshSearchWebResult {
  ok: boolean
  mode: DshSearchMode | string
  query: string
  results: DshSearchWebResultItem[]
  provider?: string
}

export interface DshSettingsChangeMeta {
  changedKeys: string[]
  updatedAt?: string
}

export interface DshSettingsApi {
  get(): Promise<Record<string, unknown>>
  get<T = unknown>(key: string): Promise<T | undefined>
  getSchema?(): Promise<unknown[]>
  set?(patch: Record<string, unknown>): Promise<Record<string, unknown>>
  set?(key: string, value: unknown): Promise<Record<string, unknown>>
  onChange?(
    cb: (values: Record<string, unknown>, meta: DshSettingsChangeMeta) => void,
  ): () => void
}

export interface DshAppClientLike {
  readonly isNativeShell?: boolean
  readonly isEmbedded?: boolean
  getRuntimeConfig(): Promise<{
    appId: string
    appToken: string
    appDir: string
    httpUrl: string
    wsUrl: string
  }>
  ensureDSH?(opts?: { timeoutMs?: number }): Promise<{ ok: boolean; error?: string }>
  bytesToBase64?(bytes: Uint8Array | ArrayBuffer): string
  base64ToBytes?(base64: string): Uint8Array
  llm?: {
    getModels(): Promise<DshLlmModelsResult>
    complete(opts: DshLlmCompleteOptions): Promise<DshLlmCompleteResult>
    stream(
      opts: DshLlmCompleteOptions,
      onChunk?: (chunk: DshLlmStreamChunk) => void,
    ): Promise<DshLlmCompleteResult>
  }
  ocr?: {
    recognize(opts: DshOcrRecognizeOptions): Promise<DshOcrRecognizeResult>
  }
  search?: {
    web(opts: DshSearchWebOptions): Promise<DshSearchWebResult>
  }
  settings?: DshSettingsApi
  agent: {
    createSession(opts?: {
      preset?: string
      title?: string
      cwd?: string
      scopeKey?: string
      hidden?: boolean
      pinned?: boolean
      role?: AppModelRole
      model?: string | ModelSelectionChoice
      reasoningEffort?: string
    }): Promise<{ sessionId?: string; id?: string; [k: string]: unknown }>
    listSessions(
      queryOrScopeKey?: string | Record<string, string | number | boolean | undefined>,
    ): Promise<{
      ok?: boolean
      sessions?: DshAgentSessionSummary[]
      total?: number
      [k: string]: unknown
    }>
    getSessionMessages?(
      sessionId: string,
      opts?: { maxMessages?: number; throughSeq?: number; beforeSeq?: number },
    ): Promise<DshAgentMessagesResult>
    getMessages?(
      sessionId: string,
      opts?: { maxMessages?: number; throughSeq?: number; beforeSeq?: number },
    ): Promise<DshAgentMessagesResult>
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
    prompt(sessionId: string, opts: { text: string; attachments?: unknown[]; mode?: 'queue' | 'steer' | string }): Promise<Record<string, unknown>>
    steer?(sessionId: string, text: string, opts?: { attachments?: unknown[] }): Promise<Record<string, unknown>>
    queue?(sessionId: string, text: string, opts?: { attachments?: unknown[] }): Promise<Record<string, unknown>>
    cancel(sessionId: string): Promise<Record<string, unknown>>
    getState?(sessionId: string): Promise<{ ok?: boolean; running?: boolean; state?: Record<string, unknown> | null }>
    wait?(
      sessionId: string,
      opts?: { timeoutMs?: number; afterSeq?: number; maxMessages?: number },
    ): Promise<DshAgentAskAndWaitResult>
    askAndWait(
      sessionId: string,
      text: string,
      opts?: { timeoutMs?: number; afterSeq?: number; maxMessages?: number; attachments?: unknown[] },
    ): Promise<DshAgentAskAndWaitResult>
    getModelCatalog?(): Promise<Record<string, unknown>>
    selectModel?(sessionId: string, selection: ModelSelectionChoice): Promise<Record<string, unknown>>
    subscribe?(
      sessionId: string,
      onEvent: (event: Record<string, unknown>) => void,
      opts?: { autoReconnect?: boolean },
    ): (() => void) & { close?: () => void }
  }
  capabilities?: {
    registerHandler<Input = unknown, Output = unknown>(
      action: string,
      fn: (input: Input) => Output | Promise<Output>,
    ): () => void
    unregisterHandler?(action: string): void
    list?(appId?: string): Promise<Record<string, unknown>>
    invoke?(
      appId: string,
      action: string,
      input?: unknown,
      options?: { autoWake?: boolean; timeoutMs?: number },
    ): Promise<Record<string, unknown>>
  }
  window?: {
    focus?(): Promise<{ ok: boolean }>
  }
  system: {
    openExternal(url: string): Promise<{ ok: boolean }>
    copyText?(text: string): Promise<{ ok: boolean }>
    pickFile(opts?: DshSystemPickFileOptions): Promise<{ canceled: boolean; paths: string[] }>
    saveFile?(opts?: { title?: string; defaultName?: string; defaultDir?: string; allowedExtensions?: string[] }): Promise<{ canceled: boolean; path: string }>
    readFile(opts: string | DshSystemReadFileOptions): Promise<{ ok: boolean; path: string; name: string; size: number; encoding: 'utf8' | 'base64'; content: string }>
    writeFile(opts: DshSystemWriteFileOptions): Promise<{ ok: boolean; path: string; bytes: number }>
    revealInFinder(path: string): Promise<{ ok: boolean; path: string }>
  }
  net?: {
    fetch(url: string, opts?: DshNetFetchOptions): Promise<DshNetFetchResult>
  }
  dsh?: {
    delegateSession(opts: DshDelegateSessionOptions): Promise<{
      ok: boolean
      session: DshDelegatedSession
    }>
    openSession(sessionId: string): Promise<{ ok: boolean; sessionId: string }>
    listDelegatedSessions(): Promise<{ ok: boolean; sessions: DshDelegatedSession[] }>
  }
}

export interface DshUiApi {
  __initialized?: boolean
  toast(message: string, tone?: 'info' | 'success' | 'error', durationMs?: number): void
  renderDelegationCard?(
    session: DshDelegatedSession,
    opts?: { onOpen?: (sessionId: string) => void; compact?: boolean; ctaLabel?: string },
  ): HTMLElement
}

export interface KaTeXGlobal {
  renderToString(
    tex: string,
    opts?: { displayMode?: boolean; throwOnError?: boolean; strict?: boolean | string; output?: string },
  ): string
}

declare global {
  interface Window {
    DSHApp?: DshAppClientLike
    DSHUI?: DshUiApi
    katex?: KaTeXGlobal
    __DSH_APP_EMBED__?: DshAppEmbedConfig
  }
}
