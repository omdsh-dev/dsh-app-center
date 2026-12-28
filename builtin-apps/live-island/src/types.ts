/**
 * Shared domain types for 执行悬浮窗 (`live-island`).
 */
import type { DuiModelSelection, TimelineData, TimelineTask } from '@deepseek-ai/dsh-app-ui'

export type SessionFilter = 'active' | 'visible' | 'all'

export type IslandMode = 'compact' | 'peek' | 'expanded'

export type SessionPhase =
  | 'thinking'
  | 'tool'
  | 'subagent'
  | 'approval'
  | 'question'
  | 'done'
  | 'idle'

export interface WorkspaceOption {
  path: string
  name: string
}

export interface LiveTaskStats {
  total: number
  done: number
  active: number
  pending: number
  blocked: number
  progressRatio: number
  activeTaskTitle?: string
  activeTaskNote?: string
  latestDoneTaskTitle?: string
}

export interface LiveActivityInfo {
  phase: SessionPhase
  toolName?: string
  detail?: string
  elapsedMs?: number
  activeSubagents: number
  recentActions: string[]
}

export interface LiveSession {
  id: string
  title: string
  cwd?: string
  cwdName?: string
  running: boolean
  hidden: boolean
  pendingInput: string[]
  needsAttention: boolean
  attentionKind?: 'approval' | 'question' | 'input'
  updatedAt: number
  updatedAtIso: string
  timeline: TimelineData | null
  liveActivity: LiveActivityInfo
  taskStats: LiveTaskStats
  agentPreset?: string
}

export interface LiveSummary {
  totalSessions: number
  runningCount: number
  attentionCount: number
  totalTasks: number
  doneTasks: number
  activeTasks: number
  blockedTasks: number
  progressRatio: number
  latestUpdate?: {
    sessionId: string
    sessionTitle: string
    text: string
    kind: string
    at: string
  }
}

export interface LiveSessionsSnapshot {
  updatedAt: string
  summary: LiveSummary
  sessions: LiveSession[]
  recentWorkspaces: WorkspaceOption[]
}

export type PeekNoticeKind = 'attention' | 'task-done' | 'step-active' | 'session-done' | 'session-started'

export interface PeekNotice {
  id: string
  sessionId: string
  sessionTitle: string
  kind: PeekNoticeKind
  badge: string
  headline: string
  detail?: string
  progressRatio: number
  doneTasks: number
  totalTasks: number
  at: number
}

export interface IslandState {
  mode: IslandMode
  pinned: boolean
  hovered: boolean
  autoCollapseMs: number
  peekNotice: PeekNotice | null
  peekRemainingMs: number
  peekAnchorAt: number
  selectedSessionId: string | null
}

export type IslandAction =
  | { type: 'DELTA_DETECTED'; notice: PeekNotice; nowMs: number }
  | { type: 'OPEN_EXPANDED'; sessionId?: string | null; nowMs?: number }
  | { type: 'COLLAPSE'; nowMs?: number }
  | { type: 'TOGGLE_EXPANDED'; nowMs?: number }
  | { type: 'POINTER_ENTER'; nowMs: number }
  | { type: 'POINTER_LEAVE'; nowMs: number }
  | { type: 'TICK'; nowMs: number }
  | { type: 'SET_AUTO_COLLAPSE_MS'; ms: number; nowMs: number }
  | { type: 'SET_PINNED'; pinned: boolean; nowMs: number }
  | { type: 'SELECT_SESSION'; sessionId: string | null }
  | { type: 'SHOW_ISLAND_ACTION'; mode: IslandMode; sessionId?: string | null; nowMs: number }

export type ComposerDispatchMode = 'steer' | 'queue'

export type ComposerTarget =
  | { kind: 'new' }
  | { kind: 'session'; sessionId: string; sessionTitle: string; mode: ComposerDispatchMode }

export interface ComposerAttachment {
  id: string
  kind: 'screenshot' | 'clipboard-text' | 'clipboard-image'
  label: string
  text?: string
  dataUrl?: string
  savedPath?: string
  relativePath?: string
  width?: number
  height?: number
}

export interface LiveIslandSettings {
  autoCollapseMs: number
  filter: SessionFilter
  selectedModel: DuiModelSelection | null
  selectedWorkspace: string | null
}

export type FlattenedTimelineTask = TimelineTask & {
  treeId: string
}
