/**
 * Local ambient TypeScript declarations for `live-island`.
 * Keeps `tsc --noEmit` self-contained and forward-compatible with the
 * `platform-infra` Bridge & SDK live-session, workspace, and capture contracts.
 */
import type { DuiModelCatalogPayload, DuiModelSelection, TimelineData } from 'dsh-app-center-ui'

declare module '*.css' {}

export interface BridgeLiveActivity {
  phase?: 'thinking' | 'tool' | 'subagent' | 'approval' | 'question' | 'idle' | string
  toolName?: string
  detail?: string
  elapsedMs?: number
  activeSubagents?: number
  recentActions?: string[]
  lastActivityAt?: number
}

export interface BridgeLiveTaskStats {
  total: number
  done: number
  active: number
  pending: number
  blocked: number
}

export interface BridgeLiveSessionItem {
  id?: string
  sessionId?: string
  title?: string
  cwd?: string
  running?: boolean
  hidden?: boolean
  appId?: string
  appName?: string
  delegated?: boolean
  pendingInput?: Array<'approval' | 'question' | 'other' | string> | boolean | string | Record<string, unknown> | null
  needsAttention?: boolean
  updatedAt?: string | number
  createdAt?: string | number
  timeline?: TimelineData | null
  liveActivity?: BridgeLiveActivity | null
  taskStats?: Partial<BridgeLiveTaskStats> | null
  phase?: string
  agentPreset?: string
}

export interface BridgeWorkspaceItem {
  path: string
  name?: string
}

export interface BridgeLiveSessionsSummary {
  totalSessions?: number
  runningCount?: number
  attentionCount?: number
  totalTasks?: number
  doneTasks?: number
  activeTasks?: number
  progressRatio?: number
  latestUpdate?: {
    sessionId?: string
    sessionTitle?: string
    text?: string
    kind?: string
    at?: string | number
  } | null
}

export interface BridgeLiveSessionsResult {
  ok?: boolean
  updatedAt?: string
  summary?: BridgeLiveSessionsSummary
  sessions?: BridgeLiveSessionItem[]
  recentWorkspaces?: BridgeWorkspaceItem[]
}

export interface BridgeTimelineUpdateEvent {
  type?: string
  sessionId?: string
  reason?: string
  at?: string | number
}

export interface BridgeScreenCaptureResult {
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

export interface BridgeClipboardResult {
  ok: boolean
  kind?: 'text' | 'image' | 'files' | 'empty' | string
  text?: string
  files?: string[]
  imageDataUrl?: string
  imageMimeType?: string
  error?: string
}

export interface BridgeModelCatalogResponse {
  ok?: boolean
  configured?: {
    primary?: DuiModelSelection | null
    auxiliary?: DuiModelSelection | null
  }
  effective?: {
    primary?: DuiModelSelection | null
    auxiliary?: DuiModelSelection | null
  }
  catalog?: DuiModelCatalogPayload | null
}

export interface LiveIslandDSHApp {
  isNativeShell?: boolean
  isEmbedded?: boolean
  dsh?: {
    listLiveSessions?: (opts?: { includeHidden?: boolean }) => Promise<BridgeLiveSessionsResult>
    promptSession?: (
      sessionId: string,
      opts: {
        text: string
        mode?: 'steer' | 'queue'
        attachments?: unknown[]
        model?: DuiModelSelection
      },
    ) => Promise<{ ok: boolean; sessionId: string; mode?: string; error?: string }>
    delegateSession?: (opts: {
      title?: string
      prompt: string
      cwd?: string
      createDir?: boolean
      preset?: 'ptc' | 'standard' | 'minimal'
      contextSummary?: string
      metadata?: Record<string, unknown>
      model?: DuiModelSelection
      autoOpen?: boolean
    }) => Promise<{
      ok: boolean
      session?: { sessionId?: string; id?: string; title?: string }
      sessionId?: string
      error?: string
    }>
    openSession?: (sessionId: string) => Promise<{ ok: boolean; sessionId: string }>
    subscribeLiveSessions?: (
      cb: (event: BridgeTimelineUpdateEvent) => void,
      opts?: {
        fallbackPoll?: boolean
        fallbackPollMs?: number
        onOpen?: () => void
        onClose?: (ev?: unknown) => void
        onError?: (err?: unknown) => void
      },
    ) => (() => void) & { close?: () => void; unsubscribe?: () => void }
  }
  stt?: {
    recordStart?: () => Promise<{ ok: boolean; recordingId?: string }>
    recordLevel?: () => Promise<{ ok: boolean; recording: boolean; level: number; durationMs: number }>
    recordStop?: (opts?: {
      transcribe?: boolean
      language?: string
      provider?: string
    }) => Promise<{ ok: boolean; wavBase64?: string; durationMs?: number; text?: string }>
    recordCancel?: () => Promise<{ ok: boolean }>
    transcribe?: (opts: { wavBase64?: string; language?: string; provider?: string }) => Promise<Record<string, unknown>>
    startRecording?: (opts?: { onLevel?: (level: number) => void }) => Promise<{
      stop: () => Promise<Record<string, unknown>>
      cancel: () => Promise<void>
    }>
  }
  capture?: {
    screen?: (opts?: {
      mode?: 'region' | 'screen'
      maxDimension?: number
      save?: boolean
      filename?: string
    }) => Promise<BridgeScreenCaptureResult>
    clipboard?: () => Promise<BridgeClipboardResult>
  }
  llm?: {
    getModels?: () => Promise<BridgeModelCatalogResponse>
  }
  system?: {
    pickFile?: (opts?: {
      title?: string
      buttonLabel?: string
      defaultDir?: string
      multiple?: boolean
      directories?: boolean
      files?: boolean
    }) => Promise<{ canceled: boolean; paths: string[] }>
    writeFile?: (opts: {
      path: string
      content: string
      encoding?: 'utf8' | 'base64'
    }) => Promise<{ ok: boolean; path: string; bytes: number }>
    mkdir?: (opts: string | { path: string; recursive?: boolean }) => Promise<{ ok: boolean; path: string }>
  }
  floating?: {
    open?: (opts?: Record<string, unknown>) => Promise<{ ok: boolean; visible?: boolean }>
    show?: (opts?: Record<string, unknown>) => Promise<{ ok: boolean; visible?: boolean }>
    hide?: () => Promise<{ ok: boolean; visible?: boolean }>
    toggle?: (opts?: Record<string, unknown>) => Promise<{ ok: boolean; visible?: boolean }>
    resize?: (width: number, height: number, opts?: { animate?: boolean }) => Promise<{ ok: boolean }>
    close?: () => Promise<{ ok: boolean; visible?: boolean }>
  }
  capabilities?: {
    registerHandler?: <Input = unknown, Output = unknown>(
      action: string,
      fn: (input: Input) => Output | Promise<Output>,
    ) => () => void
  }
  settings?: {
    get?: () => Promise<Record<string, unknown>>
    getSchema?: () => Promise<unknown[]>
    set?: (patch: Record<string, unknown>) => Promise<Record<string, unknown>>
    onChange?: (
      cb: (values: Record<string, unknown>, meta: { changedKeys: string[]; updatedAt?: string }) => void,
    ) => () => void
  }
}

export interface LiveIslandFloatingBridge {
  resize?: (width: number, height: number) => void
  startDrag?: () => void
  close?: () => void
  setTheme?: (theme: 'light' | 'dark') => void
  setPosition?: (x: number, y: number) => void
}

declare global {
  interface Window {
    DSHApp?: LiveIslandDSHApp
    dshFloating?: LiveIslandFloatingBridge
  }
}
