export type AppModelRole = 'primary' | 'auxiliary'

export interface ModelSelectionChoice {
  provider: string
  model: string
  reasoningEffort?: string
}

export interface DshLlmMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

export interface DshLlmCompleteOptions {
  role?: AppModelRole
  model?: ModelSelectionChoice
  system?: string
  prompt?: string
  messages?: DshLlmMessage[]
  temperature?: number
  maxTokens?: number
  stop?: string[]
  json?: boolean
  signal?: AbortSignal
}

export interface DshLlmCompleteResult {
  ok: boolean
  text: string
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
  finishReason?: string
  usage?: Record<string, unknown>
  model?: ModelSelectionChoice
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
  preview?: string
  scopeKey?: string
  hidden?: boolean
  updatedAt?: string | number
  createdAt?: string | number
  messageCount?: number
}

export interface DshAgentMessageRecord {
  id?: string
  role: 'user' | 'assistant'
  text: string
  content?: unknown
  seq?: number
  timestamp?: string
  createdAt?: string
  tools?: Array<{ id?: string; name: string; status?: string; summary?: string; durationMs?: number; input?: string; output?: string }>
  visuals?: Array<Record<string, unknown>>
}

export interface DshAgentMessagesResult {
  ok: boolean
  sessionId: string
  title?: string
  scopeKey?: string
  messages: DshAgentMessageRecord[]
  lastAssistantText: string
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
  agent: {
    createSession(opts?: {
      preset?: string
      title?: string
      cwd?: string
      scopeKey?: string
      hidden?: boolean
      role?: AppModelRole
      model?: string | ModelSelectionChoice
    }): Promise<{ sessionId?: string; id?: string; [k: string]: unknown }>
    listSessions(queryOrScopeKey?: string | Record<string, string | number | boolean>): Promise<{
      ok?: boolean
      sessions?: DshAgentSessionSummary[]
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
      patch: { title?: string; scopeKey?: string; hidden?: boolean; preview?: string },
    ): Promise<Record<string, unknown>>
    deleteSession?(sessionId: string): Promise<Record<string, unknown>>
    prompt(sessionId: string, opts: { text: string; attachments?: unknown[]; mode?: string }): Promise<Record<string, unknown>>
    cancel(sessionId: string): Promise<Record<string, unknown>>
    askAndWait(
      sessionId: string,
      text: string,
      opts?: { timeoutMs?: number; afterSeq?: number; maxMessages?: number; attachments?: unknown[] },
    ): Promise<DshAgentAskAndWaitResult>
    subscribe?(
      sessionId: string,
      onEvent: (event: Record<string, unknown>) => void,
      opts?: { autoReconnect?: boolean },
    ): (() => void) & { close?: () => void }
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
}

export interface DshUiApi {
  __initialized?: boolean
  toast(message: string, tone?: 'info' | 'success' | 'error', durationMs?: number): void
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
    __DSH_APP_EMBED__?: Record<string, unknown>
  }
}
