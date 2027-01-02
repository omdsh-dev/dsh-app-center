/**
 * Ambient TypeScript declarations for DSH App Center SDK (`window.DSHApp`) and
 * built-in UI helpers (`window.DSHUI`).
 *
 * Keep in sync with `<pluginRoot>/sdk/dsh-app-sdk.d.ts`.
 */

export type Unsubscribe = (() => void) & {
  close?: () => void
  unsubscribe?: () => void
}

export type OcrPurpose = 'text_recognition' | 'rich_layout_recognition'
export type SearchMode = 'text' | 'text_to_image' | 'image_to_image'
export type AutoListenEventKind = 'speech-start' | 'speech-end' | 'utterance' | 'level' | 'error'

export interface OcrRecognizeOptions {
  filePath?: string
  base64?: string
  dataUrl?: string
  fileName?: string
  mimeType?: string
  purpose?: OcrPurpose
  engine?: 'deepseek' | 'apple' | 'auto'
  languages?: string[]
  recognitionLevel?: 'accurate' | 'fast'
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
  purpose: OcrPurpose | string
  pageCount: number
  pages: OcrPageResult[]
  fullText: string
  usage?: Record<string, unknown>
}

export interface SearchWebOptions {
  query: string
  mode?: SearchMode
  imageUrl?: string
  maxResults?: number
  timeoutMs?: number
  signal?: AbortSignal
}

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

export interface STTAutoListenOptions {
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

export interface AutoListenEvent {
  type: 'stt:auto-listen'
  event: AutoListenEventKind
  sessionId?: string
  utteranceId?: string
  text?: string
  wavBase64?: string
  level?: number
  durationMs?: number
  bargeIn?: boolean
  error?: string
  code?: string
  timestamp?: string | number
  [key: string]: unknown
}

export interface DshSettingsChangeMeta {
  changedKeys: string[]
  updatedAt?: string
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

export interface DshAppClient {
  readonly isNativeShell: boolean
  readonly isEmbedded: boolean
  me(): Promise<{ app?: { id?: string; name?: string; description?: string; version?: string }; [k: string]: unknown }>
  health(): Promise<Record<string, unknown>>
  llm: {
    getModels(): Promise<Record<string, unknown>>
    complete(opts: {
      role?: 'primary' | 'auxiliary'
      model?: { provider: string; model: string; reasoningEffort?: string }
      reasoningEffort?: string
      system?: string
      prompt?: string
      messages?: Array<{ role: 'user' | 'assistant' | 'system'; content: unknown }>
      images?: unknown[]
      temperature?: number
      maxTokens?: number
      json?: boolean
      responseFormat?: unknown
      jsonSchema?: Record<string, unknown>
      jsonMaxRetries?: number
      signal?: AbortSignal
    }): Promise<{
      ok: boolean
      text: string
      parsedJson?: unknown
      jsonMode?: 'native' | 'prompt-fallback'
      jsonRetries?: number
      reasoning?: string
      finishReason: string
      [k: string]: unknown
    }>
    stream(
      opts: Record<string, unknown>,
      onChunk?: (chunk: { type: string; text?: string; error?: string; [k: string]: unknown }) => void,
    ): Promise<{ ok: boolean; text: string; reasoning?: string; finishReason: string; [k: string]: unknown }>
  }
  agent: {
    createSession(opts?: {
      preset?: 'standard' | 'ptc' | 'minimal' | string
      title?: string
      cwd?: string
      scopeKey?: string
      hidden?: boolean
      pinned?: boolean
      role?: 'primary' | 'auxiliary'
      model?: string | { provider: string; model: string; reasoningEffort?: string }
      reasoningEffort?: string
    }): Promise<Record<string, unknown>>
    listSessions(queryOrScopeKey?: string | Record<string, unknown>): Promise<{ ok: boolean; sessions: Array<Record<string, unknown>> }>
    getSessionMessages(sessionId: string, opts?: Record<string, unknown>): Promise<Record<string, unknown>>
    updateSession(sessionId: string, patch: Record<string, unknown>): Promise<Record<string, unknown>>
    deleteSession(sessionId: string): Promise<Record<string, unknown>>
    prompt(sessionId: string, opts: { text: string; attachments?: unknown[]; mode?: 'queue' | 'steer' }): Promise<Record<string, unknown>>
    steer(sessionId: string, text: string, opts?: { attachments?: unknown[] }): Promise<Record<string, unknown>>
    queue(sessionId: string, text: string, opts?: { attachments?: unknown[] }): Promise<Record<string, unknown>>
    cancel(sessionId: string): Promise<Record<string, unknown>>
    getState(sessionId: string): Promise<Record<string, unknown>>
    getMessages(sessionId: string, opts?: Record<string, unknown>): Promise<Record<string, unknown>>
    askAndWait(sessionId: string, text: string, opts?: Record<string, unknown>): Promise<{ ok: boolean; replyText: string; [k: string]: unknown }>
    getModelCatalog(): Promise<Record<string, unknown>>
    selectModel(sessionId: string, selection: { provider: string; model: string; reasoningEffort?: string }): Promise<Record<string, unknown>>
    subscribe(sessionId: string, onEvent: (ev: Record<string, unknown>) => void, opts?: Record<string, unknown>): Unsubscribe
  }
  ocr: {
    recognize(opts: OcrRecognizeOptions): Promise<OcrRecognizeResult>
    recognizeLocal(opts: {
      filePath?: string
      base64?: string
      dataUrl?: string
      languages?: string[]
      recognitionLevel?: 'accurate' | 'fast'
      signal?: AbortSignal
    }): Promise<{ ok: boolean; engine: 'apple-vision'; text: string; fullText: string; [k: string]: unknown }>
  }
  search: {
    web(opts: SearchWebOptions): Promise<SearchWebResult>
  }
  stt: {
    catalog(): Promise<Record<string, unknown>>
    recordStart(): Promise<{ ok: boolean; recordingId?: string }>
    recordLevel(): Promise<{ ok: boolean; recording: boolean; level: number; durationMs: number }>
    recordStop(opts?: { transcribe?: boolean; language?: string; provider?: string }): Promise<{ ok: boolean; wavBase64: string; durationMs: number; text?: string; [k: string]: unknown }>
    recordCancel(): Promise<{ ok: boolean }>
    startAutoListen(opts?: STTAutoListenOptions): Promise<{ ok: boolean; sessionId?: string; active?: boolean; [k: string]: unknown }>
    pauseAutoListen(): Promise<{ ok: boolean; paused?: boolean; [k: string]: unknown }>
    resumeAutoListen(): Promise<{ ok: boolean; paused?: boolean; [k: string]: unknown }>
    stopAutoListen(): Promise<{ ok: boolean; active?: boolean; [k: string]: unknown }>
    onAutoListenEvent(listener: (ev: AutoListenEvent) => void): Unsubscribe
    transcribe(opts: { wavBase64?: string; audioBase64?: string; language?: string; provider?: string }): Promise<Record<string, unknown>>
  }
  tts: {
    synthesize(opts: { text: string; voice?: string; format?: string; provider?: string; rate?: number }): Promise<{ audioBase64: string; mimeType: string; [k: string]: unknown }>
    speak(text: string, opts?: { voice?: string; format?: string; provider?: string; rate?: number; volume?: number; signal?: AbortSignal }): Promise<{ ok: boolean; aborted?: boolean }>
  }
  settings: {
    get(): Promise<Record<string, unknown>>
    get<T = unknown>(key: string): Promise<T | undefined>
    getSchema(): Promise<Array<Record<string, unknown>>>
    set(patch: Record<string, unknown>): Promise<Record<string, unknown>>
    set(key: string, value: unknown): Promise<Record<string, unknown>>
    onChange(cb: (values: Record<string, unknown>, meta: DshSettingsChangeMeta) => void): Unsubscribe
  }
  dsh: {
    delegateSession(opts: {
      title?: string
      prompt: string
      cwd?: string
      createDir?: boolean
      preset?: 'ptc' | 'standard' | 'minimal'
      contextSummary?: string
      metadata?: Record<string, unknown>
      autoOpen?: boolean
      model?: { provider: string; model: string; reasoningEffort?: string }
    }): Promise<{ ok: boolean; session: DshDelegatedSession }>
    openSession(sessionId: string): Promise<{ ok: boolean; sessionId: string }>
    listDelegatedSessions(): Promise<{ ok: boolean; sessions: DshDelegatedSession[] }>
    listLiveSessions(opts?: { includeHidden?: boolean }): Promise<Record<string, unknown>>
    promptSession(sessionId: string, opts: { text: string; mode?: 'steer' | 'queue'; attachments?: unknown[]; model?: { provider: string; model: string; reasoningEffort?: string } }): Promise<Record<string, unknown>>
    subscribeLiveSessions(onUpdate: (ev: Record<string, unknown>) => void, opts?: Record<string, unknown>): Unsubscribe
  }
  capabilities: {
    registerHandler<Input = unknown, Output = unknown>(action: string, fn: (input: Input) => Output | Promise<Output>): () => void
    unregisterHandler(action: string): void
    list(appId?: string): Promise<{ ok: boolean; capabilities: Array<Record<string, unknown>> }>
    invoke(appId: string, action: string, input?: unknown, opts?: { autoWake?: boolean; timeoutMs?: number }): Promise<{ ok: boolean; result?: unknown; error?: string; [k: string]: unknown }>
  }
  capture: {
    screen(opts?: { mode?: 'region' | 'screen'; maxDimension?: number; save?: boolean; filename?: string }): Promise<Record<string, unknown>>
    clipboard(): Promise<Record<string, unknown>>
  }
  screenshotActions: {
    list(): Promise<{ ok: boolean; actions: Array<Record<string, unknown>> }>
    invoke(id: string, payload?: Record<string, unknown>): Promise<Record<string, unknown>>
  }
  system: {
    openExternal(url: string): Promise<{ ok: boolean }>
    copyText(text: string): Promise<{ ok: boolean }>
    readClipboard(): Promise<string>
    pickFile(opts?: Record<string, unknown>): Promise<{ canceled: boolean; paths: string[] }>
    saveFile(opts?: Record<string, unknown>): Promise<{ canceled: boolean; path: string }>
    readFile(opts: string | { path: string; encoding?: 'utf8' | 'base64'; maxBytes?: number }): Promise<{ ok: boolean; path: string; content: string; [k: string]: unknown }>
    writeFile(opts: { path: string; content: string; encoding?: 'utf8' | 'base64' }): Promise<{ ok: boolean; path: string; bytes: number }>
    listDir(opts?: string | Record<string, unknown>): Promise<{ ok: boolean; path: string; entries: Array<Record<string, unknown>> }>
    deleteFile(opts: string | { path: string; recursive?: boolean }): Promise<{ ok: boolean; path: string; deleted: boolean }>
    renameFile(opts: { from: string; to: string; overwrite?: boolean }): Promise<{ ok: boolean; from: string; to: string }>
    mkdir(opts: string | { path: string; recursive?: boolean }): Promise<{ ok: boolean; path: string }>
    revealInFinder(path: string): Promise<{ ok: boolean; path: string }>
    getFileUrlSync(filePath: string): string | null
    getFileUrl(filePath: string): Promise<string | null>
    quit(): Promise<{ ok: boolean }>
  }
  net: {
    fetch(url: string, opts?: Record<string, unknown>): Promise<{ ok: boolean; status: number; body: string; [k: string]: unknown }>
  }
  floating: {
    open(opts?: Record<string, unknown>): Promise<{ ok: boolean; visible?: boolean }>
    show(opts?: Record<string, unknown>): Promise<{ ok: boolean; visible?: boolean }>
    hide(): Promise<{ ok: boolean; visible?: boolean }>
    toggle(opts?: Record<string, unknown>): Promise<{ ok: boolean; visible?: boolean }>
    resize(width: number, height: number, opts?: { animate?: boolean }): Promise<{ ok: boolean }>
    close(): Promise<{ ok: boolean; visible?: boolean }>
  }
  hotkey: {
    onTrigger(cb: (payload: Record<string, unknown>) => void): () => void
  }
  window: {
    show(): Promise<{ ok: boolean }>
    hide(): Promise<{ ok: boolean }>
    focus(): Promise<{ ok: boolean }>
    close(opts?: { force?: boolean }): Promise<{ ok: boolean }>
    startDrag(): Promise<{ ok: boolean }>
  }
  cua: {
    status(): Promise<Record<string, unknown>>
    run(opts: { code?: string; action?: string; params?: Record<string, unknown> }): Promise<Record<string, unknown>>
  }
  schedule: {
    list(query?: Record<string, string>): Promise<Record<string, unknown>>
    create(spec: Record<string, unknown>): Promise<Record<string, unknown>>
    update(id: string, patch: Record<string, unknown>): Promise<Record<string, unknown>>
    delete(id: string): Promise<Record<string, unknown>>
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
    DSHApp: DshAppClient
    DSHUI?: DshUiApi
    dshNative?: {
      meta?: {
        appId?: string
        appDir?: string
        isFloating?: boolean
        titleBarStyle?: string
        titleBarHeight?: number
        quickEditEnabled?: boolean
        isNativeShell?: boolean
      }
    }
    dshFloating?: {
      resize(width: number, height: number): void
      close(): void
      setPosition?(x: number, y: number): void
      startDrag?(): void
      onFilesDropped?(cb: (paths: string[]) => void): () => void
    }
    __DSH_APP_EMBED__?: {
      appId: string
      token: string
      httpUrl: string
      wsUrl: string
      appDir?: string
      embedded: true
    }
  }
}
