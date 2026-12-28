export interface DshCaptureScreenOptions {
  mode?: 'region' | 'screen'
  maxDimension?: number
  save?: boolean
  filename?: string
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

export interface DshCaptureClipboardResult {
  ok: boolean
  kind: 'image' | 'text' | 'files' | 'empty' | string
  text?: string
  files?: string[]
  imageDataUrl?: string
  imageMimeType?: string
  error?: string
}

export interface DshScreenshotActionDescriptor {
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

export interface DshScreenshotActionsListResult {
  ok: boolean
  actions: DshScreenshotActionDescriptor[]
  error?: string
}

export interface DshScreenshotActionInvokePayload {
  imagePath?: string
  imageDataUrl?: string
  prompt?: string
  ocrText?: string
  width?: number
  height?: number
  extra?: Record<string, unknown>
}

export interface DshScreenshotActionInvokeResult {
  ok: boolean
  id: string
  kind: 'app-capability' | 'host-plugin' | string
  result?: unknown
  error?: string
  durationMs: number
}

export interface DshModelSelection {
  provider: string
  model: string
  reasoningEffort?: string
}

export interface DshLlmCompleteOptions {
  role?: 'primary' | 'auxiliary'
  model?: DshModelSelection
  system?: string
  prompt?: string
  messages?: Array<{ role: 'user' | 'assistant' | 'system'; content: unknown }>
  images?: Array<string | { mediaType?: string; data: string; name?: string }>
  allowImageFallback?: boolean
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
  finishReason?: string
  model?: DshModelSelection
}

export interface DshAgentMessageRecord {
  id?: string
  role: 'user' | 'assistant' | 'system'
  text: string
  reasoning?: string
  reasoningDurationMs?: number
  content?: unknown
  seq?: number
  timestamp?: string
  createdAt?: string
  durationMs?: number
  turnDurationMs?: number
  contextInjections?: Array<{ id: string; label: string; tags?: string[]; content: string }>
  tools?: Array<{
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
  }>
  visuals?: Array<Record<string, unknown>>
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

export interface DshOcrRecognizeOptions {
  filePath?: string
  base64?: string
  dataUrl?: string
  fileName?: string
  mimeType?: string
  purpose?: 'text_recognition' | 'rich_layout_recognition'
  timeoutMs?: number
  signal?: AbortSignal
}

export interface DshOcrRecognizeResult {
  ok: boolean
  id?: string
  purpose?: string
  pageCount?: number
  pages?: Array<{ index: number; text: string; finishReason?: string }>
  fullText?: string
  usage?: Record<string, unknown>
}

export interface DshAppBridgeGlobal {
  readonly isNativeShell?: boolean
  readonly isEmbedded?: boolean
  getRuntimeConfig?: () => Promise<{
    appId: string
    appToken: string
    appDir: string
    httpUrl: string
    wsUrl: string
  }>
  openAppCenter?: (opts?: { view?: string; sessionId?: string; error?: string }) => Promise<{ ok: boolean }>
  capture?: {
    screen: (opts?: DshCaptureScreenOptions) => Promise<DshCaptureScreenResult>
    clipboard: () => Promise<DshCaptureClipboardResult>
  }
  screenshotActions?: {
    list: () => Promise<DshScreenshotActionsListResult>
    invoke: (
      id: string,
      payload: DshScreenshotActionInvokePayload,
    ) => Promise<DshScreenshotActionInvokeResult>
  }
  llm?: {
    complete: (opts: DshLlmCompleteOptions) => Promise<DshLlmCompleteResult>
    stream?: (
      opts: DshLlmCompleteOptions,
      onChunk?: (chunk: { type: string; text?: string; error?: string }) => void,
    ) => Promise<DshLlmCompleteResult>
    getModels?: () => Promise<Record<string, unknown>>
  }
  ocr?: {
    recognize: (opts: DshOcrRecognizeOptions) => Promise<DshOcrRecognizeResult>
  }
  settings?: {
    get: () => Promise<Record<string, unknown>>
    getSchema?: () => Promise<unknown[]>
    set?: (patch: Record<string, unknown>) => Promise<Record<string, unknown>>
    onChange?: (
      cb: (values: Record<string, unknown>, meta: { changedKeys: string[]; updatedAt?: string }) => void,
    ) => () => void
  }
  agent?: {
    createSession: (opts?: {
      preset?: string
      title?: string
      cwd?: string
      scopeKey?: string
      hidden?: boolean
      pinned?: boolean
      role?: 'primary' | 'auxiliary'
      model?: string | DshModelSelection
    }) => Promise<{ ok?: boolean; id?: string; sessionId?: string; session?: { id?: string } }>
    listSessions: (query?: string | { scopeKey?: string; limit?: number }) => Promise<{
      ok: boolean
      sessions: Array<{
        id: string
        title: string
        scopeKey?: string
        preview?: string
        pinned?: boolean
        messageCount?: number
        running?: boolean
        updatedAt?: string | number
      }>
    }>
    getSessionMessages?: (sessionId: string, opts?: { maxMessages?: number }) => Promise<{
      ok: boolean
      messages: DshAgentMessageRecord[]
      lastAssistantText?: string
      running?: boolean
      timeline?: unknown
    }>
    getMessages: (sessionId: string, opts?: { maxMessages?: number }) => Promise<{
      ok: boolean
      messages: DshAgentMessageRecord[]
      lastAssistantText?: string
      running?: boolean
      timeline?: unknown
    }>
    prompt: (
      sessionId: string,
      opts: { text: string; attachments?: unknown[]; mode?: 'queue' | 'steer' },
    ) => Promise<{ ok: boolean; sessionId: string }>
    steer?: (sessionId: string, text: string, opts?: { attachments?: unknown[] }) => Promise<{ ok: boolean }>
    queue?: (sessionId: string, text: string, opts?: { attachments?: unknown[] }) => Promise<{ ok: boolean }>
    wait: (
      sessionId: string,
      opts?: { timeoutMs?: number; maxMessages?: number },
    ) => Promise<{
      ok: boolean
      sessionId: string
      replyText: string
      messages: DshAgentMessageRecord[]
      reason?: string
    }>
    cancel: (sessionId: string) => Promise<{ ok: boolean }>
    deleteSession?: (sessionId: string) => Promise<{ ok: boolean }>
    updateSession?: (sessionId: string, patch: { title?: string; pinned?: boolean }) => Promise<{ ok: boolean }>
    getModelCatalog?: () => Promise<{ ok: boolean; catalog: unknown }>
    selectModel?: (sessionId: string, selection: DshModelSelection) => Promise<{ ok: boolean }>
    subscribe: (
      sessionId: string,
      onEvent: (event: Record<string, unknown>) => void,
      opts?: { autoReconnect?: boolean },
    ) => () => void
  }
  dsh?: {
    delegateSession: (opts: {
      title?: string
      prompt: string
      cwd?: string
      createDir?: boolean
      preset?: 'ptc' | 'standard' | 'minimal'
      contextSummary?: string
      metadata?: Record<string, unknown>
      autoOpen?: boolean
      model?: DshModelSelection
    }) => Promise<{ ok: boolean; session: DshDelegatedSession }>
    openSession: (sessionId: string) => Promise<{ ok: boolean; sessionId: string }>
    listDelegatedSessions: () => Promise<{ ok: boolean; sessions: DshDelegatedSession[] }>
  }
  capabilities?: {
    registerHandler: <Input = unknown, Output = unknown>(
      action: string,
      fn: (input: Input) => Output | Promise<Output>,
    ) => () => void
    unregisterHandler: (action: string) => void
    list: (appId?: string) => Promise<{ ok: boolean; capabilities: Array<Record<string, unknown>> }>
    invoke: (
      appId: string,
      action: string,
      input?: unknown,
      options?: { autoWake?: boolean; timeoutMs?: number },
    ) => Promise<{ ok: boolean; result?: unknown; error?: string; durationMs?: number }>
  }
  system?: {
    openExternal?: (url: string) => Promise<{ ok: boolean }>
    copyText: (text: string) => Promise<{ ok: boolean }>
    readClipboard?: () => Promise<string>
    pickFile: (opts?: {
      title?: string
      buttonLabel?: string
      multiple?: boolean
      files?: boolean
      directories?: boolean
      allowedExtensions?: string[]
    }) => Promise<{ canceled: boolean; paths: string[] }>
    saveFile: (opts?: {
      title?: string
      buttonLabel?: string
      defaultName?: string
      defaultDir?: string
      allowedExtensions?: string[]
    }) => Promise<{ canceled: boolean; path: string }>
    readFile: (opts: string | { path: string; encoding?: 'utf8' | 'base64'; maxBytes?: number }) => Promise<{
      ok: boolean
      path: string
      name: string
      size: number
      encoding: 'utf8' | 'base64'
      content: string
    }>
    writeFile: (opts: { path: string; content: string; encoding?: 'utf8' | 'base64' }) => Promise<{
      ok: boolean
      path: string
      bytes: number
    }>
    listDir: (opts?: string | { path?: string; recursive?: boolean }) => Promise<{
      ok: boolean
      path: string
      entries: Array<{ name: string; path: string; relativePath: string; isDirectory: boolean; size: number; mtimeMs: number }>
    }>
    deleteFile: (opts: string | { path: string; recursive?: boolean }) => Promise<{
      ok: boolean
      path: string
      deleted: boolean
    }>
    mkdir?: (opts: string | { path: string; recursive?: boolean }) => Promise<{ ok: boolean; path: string }>
    revealInFinder: (path: string) => Promise<{ ok: boolean; path: string }>
  }
  stt?: {
    recordStart: () => Promise<{ ok?: boolean; recordingId?: string }>
    recordLevel: () => Promise<{ ok?: boolean; recording?: boolean; level?: number; durationMs?: number }>
    recordStop: (opts?: { transcribe?: boolean; language?: string; provider?: string }) => Promise<{
      ok?: boolean
      wavBase64?: string
      durationMs?: number
      text?: string
      transcript?: string
    }>
    recordCancel: () => Promise<{ ok?: boolean }>
    transcribe?: (opts: { wavBase64?: string; audioBase64?: string }) => Promise<{ text?: string; transcript?: string }>
  }
  floating?: {
    open?: (opts?: Record<string, unknown>) => Promise<{ ok: boolean; visible?: boolean }>
    show?: (opts?: Record<string, unknown>) => Promise<{ ok: boolean; visible?: boolean }>
    hide?: () => Promise<{ ok: boolean }>
    toggle?: (opts?: Record<string, unknown>) => Promise<{ ok: boolean; visible?: boolean }>
    resize?: (width: number, height: number, opts?: { animate?: boolean }) => Promise<{ ok: boolean }>
    close?: () => Promise<{ ok: boolean }>
    setAlwaysOnTop?: (alwaysOnTop: boolean) => Promise<{ ok: boolean }>
  }
  window?: {
    show?: () => Promise<{ ok: boolean }>
    focus?: () => Promise<{ ok: boolean }>
    startDrag?: () => Promise<{ ok: boolean }>
    setSize?: (width: number, height: number, opts?: { animate?: boolean }) => Promise<{ ok: boolean }>
    setAlwaysOnTop?: (alwaysOnTop: boolean) => Promise<{ ok: boolean }>
  }
  hotkey?: {
    onTrigger?: (cb: (payload: { id?: string; shortcut?: string; action?: string; preCapture?: 'region' | 'screen' }) => void) => () => void
  }
}

declare global {
  interface Window {
    DSHApp?: DshAppBridgeGlobal
    dshFloating?: {
      resize?: (width: number, height: number) => void
      close?: () => void
      startDrag?: () => void
      setTheme?: (theme: 'light' | 'dark') => void
      onFilesDropped?: (cb: (paths: string[]) => void) => () => void
    }
    __DSH_APP_EMBED__?: {
      appId: string
      token: string
      httpUrl: string
      wsUrl: string
      appDir?: string
      embedded: true
    }
    DSHUI?: {
      renderDelegationCard?: (session: DshDelegatedSession, opts?: { compact?: boolean }) => HTMLElement
    }
  }
}

export {}
