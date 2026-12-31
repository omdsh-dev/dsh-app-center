export type RecordSourceKind = 'mic' | 'system' | 'both' | 'import'

export type SummaryTemplateId = 'general' | 'meeting' | 'podcast' | 'lecture' | 'interview'

export interface SpeakerMeta {
  id: string
  name: string
  track: 'mic' | 'system' | 'import'
}

export interface TranscriptSegment {
  id: string
  startMs: number
  endMs: number
  track: 'mic' | 'system' | 'import'
  speakerId: string
  speakerName?: string
  rawText: string
  refinedText?: string
  starred?: boolean
  pending?: boolean
  error?: string
}

export interface BookmarkItem {
  id: string
  timeMs: number
  label: string
  createdAt: string
}

export interface SummaryChapter {
  startMs: number
  title: string
  summary: string
}

export interface ActionItem {
  id: string
  text: string
  owner?: string
  due?: string
  done: boolean
  timeMs?: number
}

export interface NoteSummaryDoc {
  template: SummaryTemplateId
  generatedAt: string
  overview: string
  keyPoints: string[]
  chapters: SummaryChapter[]
  quotes: Array<{ text: string; timeMs?: number; speaker?: string }>
  actionItems: ActionItem[]
  markdown?: string
}

export interface QaTurn {
  id: string
  role: 'user' | 'assistant'
  content: string
  quotedSnippet?: string
  quotedTimeMs?: number
  scope?: 'current' | 'global'
  createdAt: string
  delegatedSessionId?: string
}

export interface AudioQaSession {
  id: string
  title: string
  scope: 'current' | 'global'
  recordId?: string
  recordTitle?: string
  pinned?: boolean
  createdAt: string
  updatedAt: string
  turns: QaTurn[]
}

export interface AudioNoteRecord {
  version: 1
  id: string
  title: string
  source: RecordSourceKind
  sourceAppName?: string
  originalFileName?: string
  relAudioPath?: string
  durationMs: number
  createdAt: string
  updatedAt: string
  starred: boolean
  tags: string[]
  speakers: Record<string, SpeakerMeta>
  segments: TranscriptSegment[]
  bookmarks: BookmarkItem[]
  activeTemplate: SummaryTemplateId
  summaries: Partial<Record<SummaryTemplateId, NoteSummaryDoc>>
  qaHistory: QaTurn[]
  refinedAt?: string
}

export interface AudioNoteIndexItem {
  id: string
  title: string
  source: RecordSourceKind
  sourceAppName?: string
  durationMs: number
  relAudioPath?: string
  createdAt: string
  updatedAt: string
  starred: boolean
  tags: string[]
  segmentCount: number
  summaryPreview?: string
}

export interface AppSettingsValues {
  defaultSource: 'mic' | 'system' | 'both'
  defaultLanguage: string
  defaultSummaryTemplate: SummaryTemplateId
  autoSummarizeOnStop: boolean
  customGlossary: string
}

export interface GlobalSearchMatch {
  segmentId: string
  startMs: number
  speaker: string
  snippet: string
}

export interface GlobalSearchRecordHit {
  id: string
  title: string
  source: string
  durationMs: number
  createdAt: string
  tags: string[]
  summary: string
  matches: GlobalSearchMatch[]
}

export interface LiveCaptureState {
  active: boolean
  paused: boolean
  captureId: string | null
  recordId: string | null
  source: 'mic' | 'system' | 'both'
  sourceAppName?: string
  durationMs: number
  micLevel: number
  systemLevel: number
  latestCaption: string
  latestSpeaker: string
}

export interface ImportProgressJob {
  jobId: string
  recordId: string
  fileName: string
  phase: 'uploading' | 'decoding' | 'chunking' | 'transcribing' | 'done' | 'error'
  message: string
  completedChunks: number
  totalChunks: number
  error?: string
}

export const SUMMARY_TEMPLATES: Array<{
  id: SummaryTemplateId
  label: string
  shortLabel: string
  description: string
}> = [
  { id: 'general', label: '智能通用要点', shortLabel: '通用要点', description: '提炼核心结论、时间轴章节与重点摘录' },
  { id: 'meeting', label: '会议纪要与待办', shortLabel: '会议纪要', description: '决策结论、风险分歧、负责人与可执行待办' },
  { id: 'podcast', label: '播客与视频笔记', shortLabel: '播客笔记', description: '核心观点、金句摘录、框架洞察与延伸启发' },
  { id: 'lecture', label: '课程讲义与考点', shortLabel: '课程讲义', description: '知识大纲、核心概念定义、案例与复习自测' },
  { id: 'interview', label: '访谈与调研整理', shortLabel: '访谈整理', description: '受访者核心痛点、关键原话与洞察归纳' },
]

export const DEFAULT_APP_SETTINGS: AppSettingsValues = {
  defaultSource: 'both',
  defaultLanguage: 'auto',
  defaultSummaryTemplate: 'general',
  autoSummarizeOnStop: true,
  customGlossary: '',
}

export function formatTimeMs(ms: number): string {
  const sec = Math.max(0, Math.floor((Number(ms) || 0) / 1000))
  const h = Math.floor(sec / 3600)
  const m = Math.floor((sec % 3600) / 60)
  const s = sec % 60
  if (h > 0) {
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function parseTimestampToMs(label: string): number | null {
  const clean = label.trim().replace(/^\[|\]$/g, '')
  const parts = clean.split(':').map((p) => Number.parseInt(p, 10))
  if (parts.some((n) => !Number.isFinite(n) || n < 0)) return null
  if (parts.length === 2) {
    return (parts[0]! * 60 + parts[1]!) * 1000
  }
  if (parts.length === 3) {
    return (parts[0]! * 3600 + parts[1]! * 60 + parts[2]!) * 1000
  }
  return null
}

export function sourceDisplayLabel(source: RecordSourceKind, appName?: string): string {
  if (source === 'mic') return '麦克风'
  if (source === 'system') return appName ? `内录 · ${appName}` : 'Mac 声音'
  if (source === 'both') return appName ? `组合 · ${appName}` : '组合录制'
  return '导入音视频'
}
