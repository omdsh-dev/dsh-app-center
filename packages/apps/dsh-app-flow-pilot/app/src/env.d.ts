export type AppModelRole = 'primary' | 'auxiliary'

export interface ModelSelectionChoice {
  provider: string
  model: string
  reasoningEffort?: string
}

export interface DshLlmCompleteOptions {
  role?: AppModelRole
  model?: ModelSelectionChoice
  reasoningEffort?: string
  system?: string
  prompt?: string
  messages?: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>
  temperature?: number
  maxTokens?: number
  json?: boolean
  responseFormat?: 'json_object' | { type: 'json_object' } | { type: 'json_schema'; json_schema: Record<string, unknown> }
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
  reasoning?: string
  finishReason?: string
  model?: ModelSelectionChoice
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
  subCalls?: Array<{
    id: string
    name: string
    summary?: string
    input?: string
    output?: string
    status?: 'running' | 'done' | 'error'
    durationMs?: number
  }>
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
  messages: DshAgentMessageRecord[]
  lastAssistantText: string
  timeline?: unknown
  cursor?: number
}

export interface DshAgentAskAndWaitResult {
  ok: boolean
  sessionId: string
  reason: string
  state: Record<string, unknown> | null
  replyText: string
  messages: DshAgentMessageRecord[]
}

export interface DshExposedCapability {
  appId: string
  appName: string
  action: string
  title?: string
  description: string
  mode: 'headless' | 'ui-rpc'
  wakeMode?: 'auto' | 'sidebar' | 'floating' | 'app' | 'none'
  readOnly: boolean
  inputSchema: Record<string, unknown>
  outputSchema?: Record<string, unknown>
  online?: boolean
}

export interface DshCapabilityInvokeResult {
  ok: boolean
  appId: string
  action: string
  mode: 'headless' | 'ui-rpc'
  woke?: boolean
  durationMs: number
  result?: unknown
  error?: string
}

export interface DshCaptureScreenResult {
  ok: boolean
  cancelled?: boolean
  dataUrl?: string
  mimeType?: string
  width?: number
  height?: number
  savedPath?: string
  relativePath?: string
  code?: string
  permission?: string
  error?: string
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

export interface DshScheduleEntry {
  id: string
  name?: string
  title?: string
  cron?: string
  schedule?: string
  prompt?: string
  enabled?: boolean
  paused?: boolean
  lastRunAt?: string
  nextRunAt?: string
  [k: string]: unknown
}

export interface DshAppEmbedConfig {
  appId?: string
  token?: string
  httpUrl?: string
  wsUrl?: string
  appDir?: string
  embedded?: boolean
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
  openAppCenter?(opts?: { view?: string; sessionId?: string; error?: string }): Promise<{ ok: boolean; view: string }>
  llm?: {
    getModels(): Promise<Record<string, unknown>>
    complete(opts: DshLlmCompleteOptions): Promise<DshLlmCompleteResult>
    stream?(
      opts: DshLlmCompleteOptions,
      onChunk?: (chunk: { type: string; delta?: string; text?: string; error?: string }) => void,
    ): Promise<DshLlmCompleteResult>
  }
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
    }): Promise<{ sessionId?: string; id?: string; [k: string]: unknown }>
    getMessages(
      sessionId: string,
      opts?: { maxMessages?: number; throughSeq?: number; beforeSeq?: number },
    ): Promise<DshAgentMessagesResult>
    prompt(
      sessionId: string,
      opts: { text: string; attachments?: unknown[]; mode?: 'queue' | 'steer' | string },
    ): Promise<Record<string, unknown>>
    cancel(sessionId: string): Promise<Record<string, unknown>>
    deleteSession?(sessionId: string): Promise<Record<string, unknown>>
    wait(
      sessionId: string,
      opts?: { timeoutMs?: number; afterSeq?: number; maxMessages?: number },
    ): Promise<DshAgentAskAndWaitResult>
    askAndWait(
      sessionId: string,
      text: string,
      opts?: { timeoutMs?: number; afterSeq?: number; maxMessages?: number; attachments?: unknown[] },
    ): Promise<DshAgentAskAndWaitResult>
    subscribe?(
      sessionId: string,
      onEvent: (event: Record<string, unknown>) => void,
      opts?: { autoReconnect?: boolean },
    ): (() => void) & { close?: () => void; ready?: Promise<boolean> }
    getModelCatalog?(): Promise<Record<string, unknown>>
    selectModel?(sessionId: string, selection: ModelSelectionChoice): Promise<Record<string, unknown>>
  }
  cua?: {
    status(): Promise<{
      ok?: boolean
      available?: boolean
      ready?: boolean
      provider?: string
      policy?: string
      reason?: string
      error?: string
      [k: string]: unknown
    }>
    run(opts: { code?: string; action?: string; params?: Record<string, unknown> }): Promise<Record<string, unknown>>
  }
  schedule?: {
    list(query?: Record<string, string>): Promise<{
      ok?: boolean
      schedules?: DshScheduleEntry[]
      items?: DshScheduleEntry[]
      tasks?: DshScheduleEntry[]
      error?: string
      [k: string]: unknown
    }>
    create(spec: Record<string, unknown>): Promise<{ ok?: boolean; id?: string; schedule?: DshScheduleEntry; [k: string]: unknown }>
    update(id: string, patch: Record<string, unknown>): Promise<{ ok?: boolean; [k: string]: unknown }>
    delete(id: string): Promise<{ ok?: boolean; [k: string]: unknown }>
  }
  capabilities?: {
    registerHandler<Input = unknown, Output = unknown>(
      action: string,
      fn: (input: Input) => Output | Promise<Output>,
    ): () => void
    unregisterHandler?(action: string): void
    list(appId?: string): Promise<{ ok: boolean; capabilities: DshExposedCapability[] }>
    invoke(
      appId: string,
      action: string,
      input?: unknown,
      options?: { autoWake?: boolean; timeoutMs?: number },
    ): Promise<DshCapabilityInvokeResult>
  }
  capture?: {
    screen(opts?: {
      mode?: 'region' | 'screen'
      maxDimension?: number
      save?: boolean
      filename?: string
    }): Promise<DshCaptureScreenResult>
    clipboard(): Promise<{
      ok: boolean
      kind: 'image' | 'files' | 'text' | 'empty'
      text?: string
      files?: string[]
      imageDataUrl?: string
      error?: string
    }>
  }
  dsh?: {
    delegateSession(opts: {
      title?: string
      prompt: string
      cwd?: string
      createDir?: boolean
      preset?: 'ptc' | 'standard' | 'minimal'
      contextSummary?: string
      metadata?: Record<string, unknown>
      autoOpen?: boolean
    }): Promise<{ ok: boolean; session: DshDelegatedSession }>
    openSession(sessionId: string): Promise<{ ok: boolean; sessionId: string }>
    listDelegatedSessions(): Promise<{ ok: boolean; sessions: DshDelegatedSession[] }>
  }
  floating?: {
    open(opts?: Record<string, unknown>): Promise<{ ok: boolean; visible?: boolean }>
    show(opts?: Record<string, unknown>): Promise<{ ok: boolean; visible?: boolean }>
    hide(): Promise<{ ok: boolean; visible?: boolean }>
    toggle(opts?: Record<string, unknown>): Promise<{ ok: boolean; visible?: boolean }>
    resize(width: number, height: number, opts?: { animate?: boolean }): Promise<{ ok: boolean }>
    close(): Promise<{ ok: boolean; visible?: boolean }>
  }
  hotkey?: {
    onTrigger(
      cb: (payload: {
        id: string
        bindingId?: string
        appId?: string
        action?: string
        shortcut: string
      }) => void,
    ): () => void
  }
  window?: {
    show?(): Promise<{ ok: boolean }>
    focus?(): Promise<{ ok: boolean }>
  }
  system: {
    openExternal?(url: string): Promise<{ ok: boolean }>
    copyText?(text: string): Promise<{ ok: boolean }>
    pickFile(opts?: {
      title?: string
      buttonLabel?: string
      defaultDir?: string
      multiple?: boolean
      directories?: boolean
      files?: boolean
      allowedExtensions?: string[]
    }): Promise<{ canceled: boolean; paths: string[] }>
    readFile(
      opts: string | { path: string; encoding?: 'utf8' | 'base64'; maxBytes?: number },
    ): Promise<{ ok: boolean; path: string; name: string; size: number; encoding: 'utf8' | 'base64'; content: string }>
    writeFile(opts: {
      path: string
      content: string
      encoding?: 'utf8' | 'base64'
    }): Promise<{ ok: boolean; path: string; bytes: number }>
    revealInFinder?(path: string): Promise<{ ok: boolean; path: string }>
  }
  stt?: {
    recordStart?(): Promise<{ ok?: boolean }>
    recordLevel?(): Promise<{ ok?: boolean; recording?: boolean; level?: number; durationMs?: number }>
    recordStop?(opts?: { transcribe?: boolean; language?: string; provider?: string }): Promise<{
      ok?: boolean
      text?: string
      transcript?: string
    }>
    recordCancel?(): Promise<{ ok?: boolean }>
  }
  settings?: {
    get(): Promise<Record<string, unknown>>
    get<T = unknown>(key: string): Promise<T | undefined>
    getSchema?(): Promise<unknown[]>
    set?(patch: Record<string, unknown>): Promise<Record<string, unknown>>
    onChange?(
      cb: (values: Record<string, unknown>, meta: { changedKeys: string[]; updatedAt?: string }) => void,
    ): () => void
  }
}

export interface DshUiApi {
  toast(message: string, tone?: 'info' | 'success' | 'error', durationMs?: number): void
  renderDelegationCard?(
    session: DshDelegatedSession,
    opts?: { onOpen?: (sessionId: string) => void; compact?: boolean; ctaLabel?: string },
  ): HTMLElement
}

declare global {
  interface Window {
    DSHApp?: DshAppClientLike
    DSHUI?: DshUiApi
    dshFloating?: {
      resize(width: number, height: number): void
      close(): void
      setTheme?(theme: 'light' | 'dark'): void
      startDrag?(): void
    }
    __DSH_APP_EMBED__?: DshAppEmbedConfig
  }
}
