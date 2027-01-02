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

export interface DshAppBridgeClient {
  audio: {
    listSources(): Promise<AudioSourcesResult>
    startCapture(opts?: {
      source?: AudioCaptureSource
      recordId?: string
      targetPid?: number
      silenceMs?: number
      maxSegmentMs?: number
      transcribe?: boolean
      language?: string
    }): Promise<{
      ok: boolean
      captureId?: string
      recordId?: string
      source?: AudioCaptureSource
      relAudioPath?: string
      audioPath?: string
      systemAudioBackend?: string
      code?: string
      permission?: 'microphone' | 'system-audio' | 'screen-recording'
      error?: string
    }>
    pauseCapture(): Promise<{ ok: boolean; active?: boolean; paused?: boolean; durationMs?: number }>
    resumeCapture(): Promise<{ ok: boolean; active?: boolean; paused?: boolean; durationMs?: number }>
    stopCapture(): Promise<{
      ok: boolean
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
    onCaptureEvent(listener: (ev: AudioCaptureEvent) => void): () => void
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
    onImportEvent(listener: (ev: AudioImportEvent) => void): () => void
    getStreamUrl(relOrDataPath: string): Promise<string>
    openPermissionSettings(
      permission: 'microphone' | 'system-audio' | 'screen-recording' | 'accessibility',
    ): Promise<{ ok: boolean; permission: string }>
  }
  llm: {
    complete(opts: {
      role?: 'primary' | 'auxiliary'
      reasoningEffort?: string
      system?: string
      prompt?: string
      messages?: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>
      maxTokens?: number
      temperature?: number
      responseFormat?: { type: 'json_object' } | { type: 'json_schema'; name: string; schema: Record<string, unknown> }
    }): Promise<{ ok: boolean; text: string; parsedJson?: unknown; error?: string }>
    stream(
      opts: {
        role?: 'primary' | 'auxiliary'
        model?: { provider: string; model: string; reasoningEffort?: string }
        reasoningEffort?: string
        system?: string
        prompt?: string
        messages?: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>
        maxTokens?: number
        temperature?: number
        signal?: AbortSignal
      },
      onChunk?: (chunk: { type: string; text?: string }) => void,
    ): Promise<{ ok: boolean; text: string; error?: string }>
  }
  system: {
    readFile(opts: string | { path: string; encoding?: 'utf8' | 'base64' }): Promise<{ ok?: boolean; content: string; exists?: boolean }>
    writeFile(opts: { path: string; content: string; encoding?: 'utf8' | 'base64' }): Promise<{ ok: boolean; path?: string }>
    deleteFile(opts: string | { path: string }): Promise<{ ok: boolean }>
    pickFile(opts?: { title?: string; multiple?: boolean; allowedExtensions?: string[] }): Promise<{ canceled: boolean; paths: string[] }>
    saveFile(opts?: { title?: string; defaultName?: string; content: string }): Promise<{ canceled: boolean; path?: string }>
    revealInFinder(path: string): Promise<{ ok: boolean }>
  }
  capabilities: {
    invoke(appId: string, action: string, input?: Record<string, unknown>): Promise<{ ok: boolean; result?: unknown; error?: string }>
    registerHandler(action: string, handler: (input: Record<string, unknown>) => unknown | Promise<unknown>): () => void
  }
  settings: {
    get(): Promise<{ ok?: boolean; values?: Record<string, unknown> }>
    onChange?(listener: (values: Record<string, unknown>) => void): () => void
  }
  dsh: {
    delegateSession(opts: {
      title: string
      prompt: string
      contextSummary?: string
      openInDsh?: boolean
    }): Promise<{ ok: boolean; sessionId?: string; error?: string }>
    openSession(sessionId: string): Promise<{ ok: boolean }>
  }
  floating: {
    open(opts?: Record<string, unknown>): Promise<{ ok: boolean; visible?: boolean }>
    toggle(opts?: Record<string, unknown>): Promise<{ ok: boolean; visible?: boolean }>
    resize(opts: { width: number; height: number; animate?: boolean }): Promise<{ ok: boolean }>
    close(): Promise<{ ok: boolean }>
  }
  window: {
    show?(): Promise<unknown>
    focus?(): Promise<unknown>
  }
  app?: {
    openMainView?(): Promise<unknown>
  }
}

declare global {
  interface Window {
    DSHApp?: DshAppBridgeClient
    __DSH_APP_EMBED__?: {
      appId: string
      token: string
      httpUrl: string
      wsUrl: string
      appDir: string
      embedded?: boolean
    }
  }
}

export {}
