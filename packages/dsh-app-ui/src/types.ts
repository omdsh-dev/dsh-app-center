/**
 * Shared TypeScript contracts for `dsh-app-center-ui`.
 * Zero coupling to Cordis or DSH internal client primitives.
 */
import type { ReactNode } from 'react'

export type DuiLocale = 'zh' | 'en'

export type ChatComposerSendMode = 'send' | 'steer' | 'queue'

export interface DuiModelReasoningEffort {
  id: string
  name: string
  description?: string
}

export interface DuiModelInfo {
  id: string
  name: string
  description?: string
  reasoning?: {
    efforts: DuiModelReasoningEffort[]
    defaultEffort?: string
  }
}

export interface DuiModelProviderGroup {
  id: string
  name: string
  models: DuiModelInfo[]
}

export interface DuiModelSelection {
  provider: string
  model: string
  reasoningEffort?: string
}

export interface DuiModelCatalogPayload {
  default?: DuiModelSelection | null
  routableProviders?: string[]
  groups: DuiModelProviderGroup[]
  failures?: Array<{ id: string; name: string; message: string }>
}

export type TimelineTaskStatus = 'pending' | 'active' | 'paused' | 'blocked' | 'done' | 'retired'

export interface TimelineTask {
  id: string
  parent: string | null
  title: string
  description?: string
  status: TimelineTaskStatus
  done?: [number, number]
  timeShare?: number
  remaining?: number
  mode?: 'serial' | 'parallel'
  note?: string
  details?: string
}

export interface TimelineTree {
  id: string
  title?: string
  tasks: TimelineTask[]
  createdAt?: number
}

export interface TimelineData {
  trees: TimelineTree[]
  activeTreeId?: string | null
  error?: string | null
}

export interface LiveActivityState {
  phase: 'thinking' | 'tool' | 'subagent'
  toolName?: string
  detail?: string
  activeSubagents?: number
  recentActions?: string[]
}

/**
 * Structured visual block payload aligned with `@changfenhuang/dsh-genui` (`dsh-ui`)
 * and visual fenced blocks (`visual-svg` / `visual-html` / `visual-diagram` / `visual-chart`).
 */
export interface VisualBlockPayload {
  kind: 'svg' | 'html' | 'diagram' | 'chart' | 'dsh-ui'
  title?: string
  caption?: string
  content: string
  aspectRatio?: string
  height?: number
  rawLanguage?: string
  /** True when the fenced block has a matching closing fence; false while still streaming. */
  closed?: boolean
}

export interface CitationTarget {
  kind: 'page' | 'note'
  raw: string
  label: string
  page?: number
  noteRef?: string
}

export interface ContextInjectionItem {
  id: string
  label: string
  tags?: string[]
  content: string
}

export interface PtcSubCallTrace {
  id: string
  name: string
  summary?: string
  input?: string
  output?: string
  status?: 'running' | 'done' | 'error'
  durationMs?: number
}

export interface ChatToolTrace {
  id: string
  name: string
  summary?: string
  status?: 'running' | 'done' | 'error'
  durationMs?: number
  input?: string
  output?: string
  code?: string
  subCalls?: PtcSubCallTrace[]
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant' | 'system'
  text: string
  createdAt?: string | number
  streaming?: boolean
  tools?: ChatToolTrace[]
  timeline?: TimelineData | unknown
  visuals?: VisualBlockPayload[]
  citations?: CitationTarget[]
  error?: string
  reasoning?: string
  reasoningDurationMs?: number
  turnDurationMs?: number
  isMeta?: boolean
  contextInjections?: ContextInjectionItem[]
  attachments?: ContextChipItem[]
  durationMs?: number
}

export type AgentStepDisplayMode = 'concise' | 'detailed'

export type AgentCollapsedReplyMode = 'final-only' | 'all'

export type TurnWorkStep =
  | {
      id: string
      kind: 'context'
      item: ContextInjectionItem
    }
  | {
      id: string
      kind: 'reasoning'
      text: string
      streaming?: boolean
      durationMs?: number
    }
  | {
      id: string
      kind: 'thought'
      text: string
      createdAt?: string | number
    }
  | {
      id: string
      kind: 'tool'
      trace: ChatToolTrace
    }

export type GroupedChatEntry =
  | {
      kind: 'user'
      id: string
      message: ChatMessage
      text: string
    }
  | {
      kind: 'system'
      id: string
      message: ChatMessage
      text: string
    }
  | {
      kind: 'assistant-turn'
      id: string
      streaming: boolean
      error?: string
      createdAt?: string | number
      durationMs?: number
      workSteps: TurnWorkStep[]
      timeline?: TimelineData | unknown
      finalText: string
      finalVisuals: VisualBlockPayload[]
      messages: ChatMessage[]
    }

export interface HistorySessionItem {
  id: string
  title: string
  preview?: string
  updatedAt?: string | number
  scopeKey?: string
  scopeLabel?: string
  messageCount?: number
  active?: boolean
  pinned?: boolean
  running?: boolean
  unread?: boolean
}

export interface HistoryScopeFilterOption {
  id: string
  label: string
}

export interface ContextChipItem {
  id: string
  kind?: 'note' | 'text' | 'image' | 'file' | 'region'
  label: string
  preview?: string
  imageUrl?: string
  meta?: string
}

export interface QuickPromptItem {
  id: string
  label: string
  prompt: string
}

export interface ComposerTriggerItem {
  id: string
  label: string
  secondaryLabel?: string
  group?: string
  icon?: ReactNode
  value?: string
  description?: string
  meta?: string
  kind?: string
  insertText?: string
  chip?: ContextChipItem
}

export interface ComposerTriggerConfig {
  char: '#' | '@' | '/' | (string & {})
  title?: string
  emptyText?: string
  items?: ComposerTriggerItem[]
  getItems?: (query: string) => ComposerTriggerItem[] | Promise<ComposerTriggerItem[]>
  onSelect?: (item: ComposerTriggerItem) => void | 'insert' | 'consume'
  keepTriggerOnInsert?: boolean
}

export type QuickEditTool = 'box' | 'arrow' | 'pen'

export type QuickEditAnnotation =
  | { type: 'box'; x: number; y: number; w: number; h: number }
  | { type: 'arrow'; x1: number; y1: number; x2: number; y2: number }
  | { type: 'pen'; points: Array<{ x: number; y: number }> }

export interface QuickEditRegion {
  x: number
  y: number
  w: number
  h: number
  viewportWidth: number
  viewportHeight: number
}

export interface QuickEditSubmitPayload {
  instruction: string
  screenshotDataUrl?: string
  annotations: QuickEditAnnotation[]
  region?: QuickEditRegion
  domHint?: string
  hasAnnotations: boolean
  skipSelfVerify: boolean
}

export type VoiceInputMode = 'hybrid' | 'hold' | 'toggle'

export interface DshSttHelperLike {
  recordStart?: () => Promise<{ ok?: boolean; recordingId?: string }>
  recordLevel?: () => Promise<{ ok?: boolean; recording?: boolean; level?: number; durationMs?: number }>
  recordStop?: (opts?: { transcribe?: boolean; language?: string; provider?: string }) => Promise<{
    ok?: boolean
    wavBase64?: string
    text?: string
    transcript?: string
    durationMs?: number
  }>
  recordCancel?: () => Promise<{ ok?: boolean }>
  startRecording?: (opts?: { onLevel?: (level: number) => void }) => Promise<{
    stop: () => Promise<Record<string, unknown>>
    cancel: () => Promise<void>
  }>
  transcribe?: (opts: { wavBase64?: string; audioBase64?: string }) => Promise<Record<string, unknown>>
}

export interface DshAppGlobalLike {
  stt?: DshSttHelperLike
  agent?: {
    getModelCatalog?: () => Promise<unknown>
    listModels?: () => Promise<unknown>
  }
  llm?: {
    models?: () => Promise<unknown>
    getModels?: () => Promise<unknown>
  }
  system?: {
    copyText?: (text: string) => Promise<unknown> | unknown
    readFile?: (opts: string | { path: string; encoding?: 'utf8' | 'base64' }) => Promise<{
      ok?: boolean
      content?: string
    }>
    writeFile?: (opts: {
      path: string
      content: string
      encoding?: 'utf8' | 'base64'
    }) => Promise<{ ok?: boolean; bytes?: number }>
    mkdir?: (opts: string | { path: string; recursive?: boolean }) => Promise<{ ok?: boolean }>
    getFileUrlSync?: (filePath: string) => string | null
    getFileUrl?: (filePath: string) => Promise<string | null>
  }
  window?: {
    setMovable?: (movable: boolean) => Promise<unknown>
  }
}
