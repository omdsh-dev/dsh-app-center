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

export interface DshLlmCompleteOptions {
  role?: AppModelRole
  model?: ModelSelectionChoice
  reasoningEffort?: string
  system?: string
  prompt?: string
  messages?: DshLlmMessage[]
  images?: DshLlmImageInput[]
  allowImageFallback?: boolean
  temperature?: number
  maxTokens?: number
  stop?: string[]
  json?: boolean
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
}

export interface DshScreenCaptureResult {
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

export interface DshClipboardCaptureResult {
  ok: boolean
  kind?: string
  text?: string
  files?: string[]
  imageDataUrl?: string
  imageMimeType?: string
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

export interface DshSttAutoListenOptions {
  silenceMs?: number
  minSpeechMs?: number
  preRollMs?: number
  speechThreshold?: number
  maxUtteranceMs?: number
  bargeIn?: boolean
  transcribe?: boolean
  language?: string
  provider?: string
}

export type DshAutoListenEventKind =
  | 'speech-start'
  | 'speech-end'
  | 'utterance'
  | 'level'
  | 'error'

export interface DshAutoListenEvent {
  type: 'stt:auto-listen'
  event: DshAutoListenEventKind
  sessionId?: string
  listenId?: string
  utteranceId?: string
  text?: string
  wavBase64?: string
  level?: number
  speaking?: boolean
  paused?: boolean
  durationMs?: number
  bargeIn?: boolean
  error?: string
  code?: string
  timestamp?: string | number
  ts?: number
  [key: string]: unknown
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

export interface DshSettingsChangeMeta {
  changedKeys: string[]
  updatedAt?: string
}

export interface DshSettingsApi {
  get(): Promise<Record<string, unknown>>
  get<T = unknown>(key: string): Promise<T | undefined>
  getSchema?(): Promise<Array<Record<string, unknown>>>
  set(patch: Record<string, unknown>): Promise<Record<string, unknown>>
  set(key: string, value: unknown): Promise<Record<string, unknown>>
  onChange(
    cb: (values: Record<string, unknown>, meta: DshSettingsChangeMeta) => void,
  ): () => void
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
    stream(
      opts: DshLlmCompleteOptions,
      onChunk?: (chunk: DshLlmStreamChunk) => void,
    ): Promise<DshLlmCompleteResult>
  }
  stt?: {
    catalog?(): Promise<Record<string, unknown>>
    recordStart(): Promise<{ ok: boolean; recordingId?: string; error?: string }>
    recordLevel(): Promise<{ ok: boolean; recording: boolean; level: number; durationMs: number }>
    recordStop(opts?: {
      transcribe?: boolean
      language?: string
      provider?: string
    }): Promise<{ ok: boolean; wavBase64?: string; durationMs?: number; text?: string; error?: string }>
    recordCancel(): Promise<{ ok: boolean }>
    startAutoListen?(opts?: DshSttAutoListenOptions): Promise<{
      ok: boolean
      sessionId?: string
      listenId?: string
      active?: boolean
      error?: string
      [k: string]: unknown
    }>
    pauseAutoListen?(): Promise<{ ok: boolean; paused?: boolean; error?: string; [k: string]: unknown }>
    resumeAutoListen?(): Promise<{ ok: boolean; paused?: boolean; error?: string; [k: string]: unknown }>
    stopAutoListen?(): Promise<{ ok: boolean; active?: boolean; error?: string; [k: string]: unknown }>
    onAutoListenEvent?(listener: (ev: DshAutoListenEvent) => void): () => void
    transcribe?(opts: { wavBase64?: string; audioBase64?: string; language?: string; provider?: string }): Promise<{ ok?: boolean; text?: string; [k: string]: unknown }>
  }
  ocr?: {
    recognize(opts: DshOcrRecognizeOptions): Promise<DshOcrRecognizeResult>
  }
  settings?: DshSettingsApi
  tts?: {
    synthesize?(opts: { text: string; voice?: string; rate?: number; format?: string; provider?: string }): Promise<{ audioBase64: string; mimeType: string }>
    speak(
      text: string,
      opts?: { voice?: string; rate?: number; volume?: number; signal?: AbortSignal; provider?: string },
    ): Promise<{ ok: boolean; mimeType?: string; aborted?: boolean; error?: string }>
  }
  capture?: {
    screen(opts?: {
      mode?: 'region' | 'screen'
      maxDimension?: number
      save?: boolean
      filename?: string
    }): Promise<DshScreenCaptureResult>
    clipboard(): Promise<DshClipboardCaptureResult>
  }
  cua?: {
    status(): Promise<{ ok?: boolean; available?: boolean; policy?: string; provider?: string; [k: string]: unknown }>
    run(opts: { code?: string; action?: string; params?: Record<string, unknown> }): Promise<Record<string, unknown>>
  }
  agent?: {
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
    askAndWait(
      sessionId: string,
      text: string,
      opts?: { timeoutMs?: number; afterSeq?: number; maxMessages?: number; attachments?: unknown[] },
    ): Promise<{
      ok: boolean
      sessionId: string
      reason: string
      replyText: string
      messages?: Array<{ role: string; text: string }>
    }>
    cancel?(sessionId: string): Promise<Record<string, unknown>>
    deleteSession?(sessionId: string): Promise<Record<string, unknown>>
  }
  capabilities?: {
    registerHandler<Input = unknown, Output = unknown>(
      action: string,
      fn: (input: Input) => Output | Promise<Output>,
    ): () => void
    unregisterHandler?(action: string): void
    list?(appId?: string): Promise<Record<string, unknown>>
    invoke(
      appId: string,
      action: string,
      input?: unknown,
      options?: { autoWake?: boolean; timeoutMs?: number },
    ): Promise<{ ok: boolean; result?: unknown; error?: string; [k: string]: unknown }>
  }
  dsh?: {
    delegateSession(opts: DshDelegateSessionOptions): Promise<{
      ok: boolean
      session: DshDelegatedSession
    }>
    openSession(sessionId: string): Promise<{ ok: boolean; sessionId: string }>
    listDelegatedSessions(): Promise<{ ok: boolean; sessions: DshDelegatedSession[] }>
  }
  floating?: {
    open(opts?: {
      entry?: string
      title?: string
      width?: number
      height?: number
      mode?: 'capsule' | 'panel'
      alwaysOnTop?: boolean
      nonActivating?: boolean
    }): Promise<{ ok: boolean; visible?: boolean }>
    show?(opts?: Record<string, unknown>): Promise<{ ok: boolean }>
    hide?(): Promise<{ ok: boolean }>
    toggle?(opts?: Record<string, unknown>): Promise<{ ok: boolean }>
    resize?(width: number, height: number, opts?: { animate?: boolean }): Promise<{ ok: boolean }>
    close?(): Promise<{ ok: boolean }>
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
    mkdir?(opts: string | { path: string; recursive?: boolean }): Promise<{ ok: boolean; path: string }>
    listDir?(opts?: string | { path?: string; recursive?: boolean; maxDepth?: number }): Promise<{
      ok: boolean
      path: string
      entries: Array<{ name: string; path: string; relativePath: string; isDirectory: boolean; size: number }>
    }>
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

declare global {
  interface Window {
    DSHApp?: DshAppClientLike
    DSHUI?: DshUiApi
    __DSH_APP_EMBED__?: DshAppEmbedConfig
    dshNative?: {
      meta?: {
        appId?: string
        appDir?: string
        isFloating?: boolean
        titleBarStyle?: string
        titleBarHeight?: number
        quickEditEnabled?: boolean
        isNativeShell?: boolean
        shellVersion?: string
      }
    }
    dshFloating?: {
      resize?(width: number, height: number): void
      close?(): void
      setTheme?(theme: 'light' | 'dark'): void
      startDrag?(): void
      onFilesDropped?(cb: (paths: string[]) => void): () => void
    }
  }
}
