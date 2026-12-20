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
  x?: number
  y?: number
  width?: number
  height?: number
  alwaysOnTop?: boolean
  nonActivating?: boolean
  entry?: string
}

export interface NotifyOptions {
  id?: string
  title: string
  subtitle?: string
  body: string
}

export interface PickFileOptions {
  multiple?: boolean
  directories?: boolean
  files?: boolean
  allowedExtensions?: string[]
}

export interface PickFileResult {
  canceled: boolean
  paths: string[]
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
  setSize(width: number, height: number): Promise<{ ok: boolean }>
  center(): Promise<{ ok: boolean }>
  minimize(): Promise<{ ok: boolean }>
  close(opts?: { force?: boolean }): Promise<{ ok: boolean }>
}

export interface DSHNativeFloatingAPI {
  show(opts?: FloatingShowOptions): Promise<{ ok: boolean }>
  hide(): Promise<{ ok: boolean }>
  toggle(): Promise<{ ok: boolean; visible?: boolean }>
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
  onTrigger(cb: (payload: { id: string; shortcut: string }) => void): () => void
}

export interface DSHNativeSystemAPI {
  openExternal(url: string): Promise<{ ok: boolean }>
  copyText(text: string): Promise<{ ok: boolean }>
  readClipboard(): Promise<string>
  pickFile(opts?: PickFileOptions): Promise<PickFileResult>
  quit(): Promise<{ ok: boolean }>
}

export interface DSHNativeAppAPI {
  reload(): Promise<{ ok: boolean }>
}

export interface DSHNativeBridge {
  meta: {
    appId: string
    appDir: string
    isFloating: boolean
    isNativeShell: boolean
    shellVersion: string
  }
  invoke(method: string, params?: Record<string, unknown>): Promise<unknown>
  on(event: string, cb: (payload: unknown) => void): () => void
  app: DSHNativeAppAPI
  window: DSHNativeWindowAPI
  floating: DSHNativeFloatingAPI
  tray: DSHNativeTrayAPI
  notify: DSHNativeNotifyAPI
  hotkey: DSHNativeHotkeyAPI
  dsh: {
    getRuntimeConfig(): Promise<DSHRuntimeConfig>
    ensureRunning(timeoutMs?: number): Promise<EnsureDSHResult>
  }
  app?: DSHNativeAppAPI
  system: DSHNativeSystemAPI
}

export interface AgentSessionCreateOptions {
  preset?: string
  title?: string
  cwd?: string
  model?: string
}

export interface AgentPromptOptions {
  text: string
  attachments?: unknown[]
  mode?: string
}

export interface AgentMessageItem {
  role: 'user' | 'assistant'
  text: string
  content?: unknown
  seq?: number
  timestamp?: string
}

export interface AgentMessagesResult {
  ok: boolean
  sessionId: string
  messages: AgentMessageItem[]
  lastAssistantText: string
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
  state: Record<string, unknown> | null
  replyText: string
  messages: AgentMessageItem[]
  records: unknown[]
}

export interface AgentAskAndWaitOptions extends AgentWaitOptions {
  attachments?: unknown[]
  mode?: string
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

export interface STTRecordOptions {
  durationMs?: number
  signal?: AbortSignal
  language?: string
  provider?: string
  targetSampleRate?: number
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

export interface DSHAppClient {
  readonly isNativeShell: boolean
  configure(patch: DSHAppOptions): DSHRuntimeConfig
  getRuntimeConfig(): Promise<DSHRuntimeConfig>
  ensureDSH(opts?: { timeoutMs?: number }): Promise<EnsureDSHResult>
  health(): Promise<Record<string, unknown>>
  me(): Promise<Record<string, unknown>>
  agent: {
    createSession(opts?: AgentSessionCreateOptions): Promise<Record<string, unknown>>
    listSessions(query?: Record<string, string | number | boolean>): Promise<Record<string, unknown>>
    prompt(sessionId: string, opts: AgentPromptOptions): Promise<Record<string, unknown>>
    cancel(sessionId: string): Promise<Record<string, unknown>>
    getState(sessionId: string): Promise<Record<string, unknown>>
    getMessages(sessionId: string, opts?: { maxMessages?: number; throughSeq?: number; beforeSeq?: number }): Promise<AgentMessagesResult>
    getLastReply(sessionId: string): Promise<string>
    wait(sessionId: string, opts?: AgentWaitOptions): Promise<AgentWaitResult>
    askAndWait(sessionId: string, text: string, opts?: AgentAskAndWaitOptions): Promise<AgentWaitResult>
    listModels(): Promise<Record<string, unknown>>
    subscribe(sessionId: string, onEvent: (event: Record<string, unknown>) => void, opts?: AgentSubscribeOptions): Unsubscribe
  }
  stt: {
    catalog(): Promise<Record<string, unknown>>
    transcribe(opts: STTTranscribeOptions): Promise<Record<string, unknown>>
    transcribeWav(wavDataOrBase64: Uint8Array | ArrayBuffer | string, opts?: { language?: string; provider?: string }): Promise<Record<string, unknown>>
    startRecording(opts?: STTRecordOptions): Promise<STTRecordingHandle>
    recordAndTranscribe(opts?: STTRecordOptions): Promise<Record<string, unknown>>
  }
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
  app: DSHNativeAppAPI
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
  }
}
