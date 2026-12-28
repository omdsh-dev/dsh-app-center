export type StepType = 'cua' | 'agent' | 'app-action' | 'confirm'

export type FlowNodeKind = 'trigger' | 'cua' | 'agent' | 'app-action' | 'confirm' | 'merge'

export type WorkflowCategory = 'files' | 'monitor' | 'batch' | 'capture' | 'custom'

export type CuaSafetyLevel = 'readonly' | 'standard' | 'careful'

export type MergeStrategy = 'concat' | 'markdown-sections' | 'json-map'

/** Legacy linear step shape (kept for seamless automatic migration to DAG nodes[] + edges[]) */
export interface WorkflowStep {
  id: string
  type: StepType
  title: string
  enabled: boolean
  targetApp?: string
  goal?: string
  verifyScreenshot?: boolean
  safetyLevel?: CuaSafetyLevel
  directAction?: string
  prompt?: string
  toolsHint?: string[]
  appId?: string
  action?: string
  paramsJson?: string
  confirmPrompt?: string
  showScreenshot?: boolean
}

export interface FlowNode {
  id: string
  kind: FlowNodeKind
  title: string
  enabled: boolean
  /** CUA node fields */
  targetApp?: string
  goal?: string
  verifyScreenshot?: boolean
  safetyLevel?: CuaSafetyLevel
  directAction?: string
  /** Agent node fields */
  prompt?: string
  toolsHint?: string[]
  /** Cross-app action node fields */
  appId?: string
  action?: string
  paramsJson?: string
  /** Confirm breakpoint node fields */
  confirmPrompt?: string
  showScreenshot?: boolean
  /** Merge / fan-in node fields */
  mergeStrategy?: MergeStrategy
  mergePrompt?: string
}

export interface FlowEdge {
  id: string
  from: string
  to: string
  label?: string
}

export interface WorkflowVariable {
  name: string
  label: string
  defaultValue: string
  placeholder?: string
  required?: boolean
}

export interface WorkflowSchedule {
  enabled: boolean
  cron: string
  label: string
  scheduleId?: string
  lastSyncedAt?: string
}

export interface WorkflowBatchConfig {
  enabled: boolean
  csvText: string
  filename?: string
}

export interface WorkflowDefinition {
  id: string
  name: string
  description: string
  category: WorkflowCategory
  icon: string
  pinned?: boolean
  isStarter?: boolean
  variables: WorkflowVariable[]
  batch: WorkflowBatchConfig
  /** True DAG representation supporting parallel branches & fan-in convergence */
  nodes: FlowNode[]
  edges: FlowEdge[]
  /** Optional legacy linear steps array for backward compatibility during migration */
  steps?: WorkflowStep[]
  schedule: WorkflowSchedule
  createdAt: string
  updatedAt: string
}

export type RunStatus =
  | 'idle'
  | 'running'
  | 'paused'
  | 'takeover'
  | 'awaiting_confirm'
  | 'completed'
  | 'failed'
  | 'cancelled'

export type StepRunStatus = 'pending' | 'running' | 'waiting_confirm' | 'done' | 'failed' | 'skipped'

export interface StepRunRecord {
  stepId: string
  stepTitle: string
  stepType: FlowNodeKind
  status: StepRunStatus
  startedAt?: string
  endedAt?: string
  durationMs?: number
  output?: string
  error?: string
  screenshotDataUrl?: string
  screenshotPath?: string
  rowIndex?: number
}

export interface BatchRowRunStatus {
  rowIndex: number
  rowData: Record<string, string>
  status: 'pending' | 'running' | 'done' | 'failed' | 'skipped'
  summary?: string
  error?: string
  durationMs?: number
}

export interface PendingConfirmState {
  runId: string
  stepId: string
  stepTitle: string
  stepIndex: number
  totalSteps: number
  prompt: string
  prevOutput: string
  screenshotDataUrl?: string
  screenshotPath?: string
  rowIndex?: number
  rowTotal?: number
}

export interface RunRecord {
  id: string
  workflowId: string
  workflowName: string
  status: RunStatus
  trigger: 'manual' | 'floating' | 'capability' | 'retry-failed' | 'schedule'
  inputValues: Record<string, string>
  imagePath?: string
  startedAt: string
  endedAt?: string
  durationMs?: number
  sessionId?: string
  steps: StepRunRecord[]
  batchRows?: BatchRowRunStatus[]
  finalOutput?: string
  error?: string
}

export interface LiveRunSnapshot {
  runId: string | null
  workflowId: string | null
  workflowName: string
  status: RunStatus
  currentStepIndex: number
  totalSteps: number
  currentStepTitle: string
  currentStepType?: FlowNodeKind
  statusLabel: string
  rowIndex?: number
  rowTotal?: number
  pendingConfirm?: PendingConfirmState | null
  progressRatio: number
  updatedAt: number
  error?: string
}

export interface WorkflowQuickSummary {
  id: string
  name: string
  category: WorkflowCategory
  stepCount: number
  pinned?: boolean
}

export type FloatingCommandAction =
  | 'pause'
  | 'resume'
  | 'approve'
  | 'reject'
  | 'takeover'
  | 'stop'
  | 'run-workflow'
  | 'focus-main'

export interface FloatingCommandMessage {
  id: string
  action: FloatingCommandAction
  workflowId?: string
  note?: string
  timestamp: number
}

export interface CuaStatusSnapshot {
  checked: boolean
  available: boolean
  provider: string
  policy: string
  detail: string
}

export interface ParsedCsvTable {
  headers: string[]
  rows: Record<string, string>[]
}
