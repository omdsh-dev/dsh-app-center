export type SourceType = 'file' | 'url' | 'topic' | 'note' | 'audio'
export type IngestStatus = 'processing' | 'ready' | 'error'
export type IngestStage = 'saving-attachment' | 'extracting' | 'tagging' | 'writing' | 'done' | 'error'
export type NoteViewMode = 'wysiwyg' | 'source'
export type ActiveCenterView = 'home' | 'graph' | 'note' | 'artifact'
export type PptThemeId = 'porcelain' | 'slate' | 'cobalt'

export interface IngestRetryPayload {
  kind: 'file-path' | 'url' | 'text'
  value: string
  folder: string
}

export interface IngestTaskProgress {
  taskId: string
  label: string
  sourceType: SourceType
  sourceRef: string
  stage: IngestStage
  stageLabel: string
  stepIndex: number
  totalSteps: number
  startedAt: number
  updatedAt: number
  noteId?: string
  noteTitle?: string
  attachmentPath?: string
  errorMessage?: string
  retryPayload?: IngestRetryPayload
}

export interface VaultDescriptor {
  path: string
  name: string
  isDefault?: boolean
  lastOpenedAt: string
}

/**
 * Represents a standard Obsidian Markdown file (`*.md`) inside the active vault.
 * Derived directly from the filesystem & YAML frontmatter — zero proprietary `index.json` needed!
 */
export interface KnowledgeItem {
  id: string
  title: string
  aliases?: string[]
  summary: string
  /** Folder path relative to vault root (e.g. "产品方案" or "" for root). Kept as `topic` for compatibility. */
  topic: string
  tags: string[]
  sourceType: SourceType
  sourceRef: string
  sourceFileName?: string
  /** Optional relative path of saved original non-MD attachment inside vault (e.g. "attachments/report.pdf"). */
  attachmentPath?: string
  /** Path relative to active vault root (e.g. "产品方案/欢迎使用随记.md"). */
  notePath: string
  excerpt: string
  wordCount: number
  status: IngestStatus
  errorMessage?: string
  createdAt: string
  updatedAt: string
}

export type WordBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'bullet_list'; items: string[] }
  | { type: 'numbered_list'; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'callout'; title?: string; text: string }
  | { type: 'quote'; text: string }

export interface WordSection {
  heading: string
  level?: 1 | 2 | 3
  blocks: WordBlock[]
}

export interface WordDocumentSpec {
  title: string
  subtitle?: string
  author?: string
  date?: string
  abstract?: string
  sections: WordSection[]
}

export interface PptMetricCard {
  value: string
  label: string
  delta?: string
}

export type PptSlideLayout = 'title' | 'content' | 'two-column' | 'metrics' | 'summary'

export interface PptSlide {
  layout: PptSlideLayout
  title: string
  kicker?: string
  subtitle?: string
  bullets?: string[]
  callout?: string
  leftTitle?: string
  leftBullets?: string[]
  rightTitle?: string
  rightBullets?: string[]
  metrics?: PptMetricCard[]
  summary?: string
  takeaways?: string[]
  nextSteps?: string[]
  notes?: string
}

export interface PptDeckSpec {
  title: string
  subtitle?: string
  author?: string
  date?: string
  theme?: PptThemeId
  slides: PptSlide[]
}

export type ExportFormat = 'docx' | 'pptx' | 'md'

export interface ExportRecord {
  id: string
  title: string
  format: ExportFormat
  topic?: string
  filePath?: string
  sourceItemIds: string[]
  createdAt: string
  updatedAt: string
  docSpec?: WordDocumentSpec
  deckSpec?: PptDeckSpec
  markdown?: string
}

export interface VaultIndex {
  version: 2
  vaultPath: string
  vaultName: string
  updatedAt: string
  topics: string[]
  folders: string[]
  items: KnowledgeItem[]
  exports: ExportRecord[]
}

export interface FolderTreeNode {
  /** Full relative path from vault root, e.g. "A/B/C" */
  path: string
  /** Leaf folder display name, e.g. "C" */
  name: string
  /** Zero-based nesting depth (0 = top-level folder) */
  depth: number
  /** Nested subfolders sorted alphabetically */
  children: FolderTreeNode[]
  /** Notes residing directly in this folder */
  items: KnowledgeItem[]
  /** Recursive count of notes in this folder and all descendant folders */
  totalCount: number
}

export interface WikilinkRef {
  raw: string
  target: string
  alias?: string
  embed?: boolean
}

export interface BacklinkEntry {
  sourceId: string
  sourceTitle: string
  sourceTopic: string
  snippet: string
}

export interface BacklinkIndex {
  outgoing: Map<string, string[]>
  incoming: Map<string, BacklinkEntry[]>
  unresolvedTargets: Map<string, string[]>
}

export interface ContextAttachment {
  id: string
  kind: 'note' | 'text' | 'file'
  label: string
  noteId?: string
  exportId?: string
  content: string
  meta?: string
}

export type CapsuleIntentKind = 'note' | 'qa'

export interface CapsuleIntentResult {
  intent: CapsuleIntentKind
  rawInput: string
  title?: string
  topic?: string
  tags?: string[]
  summary?: string
  cleanedMarkdown?: string
  suggestedLinks?: string[]
  refinedQuestion?: string
}
