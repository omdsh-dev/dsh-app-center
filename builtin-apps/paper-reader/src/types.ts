export type ReadingMode = 'original' | 'side-by-side' | 'overlay'

export type ZoomMode = 'fit-width' | 'manual'

export type InteractionMode = 'box' | 'select'

export type PaperSource = 'arxiv' | 'local'

export type PaperMetaStatus = 'idle' | 'generating' | 'done' | 'error'

export interface PaperRecord {
  id: string
  title: string
  /** Auto-generated concise Chinese title */
  zhTitle?: string
  authors: string[]
  abstract: string
  /** Auto-generated 1-line Chinese core takeaway */
  summary?: string
  /** Auto-generated 2-3 concise Chinese bullet highlights */
  highlights?: string[]
  /** Auto-generated domain/topic tags (e.g. Transformer, Reasoning, Agent, RL) */
  tags?: string[]
  metaStatus?: PaperMetaStatus
  metaError?: string
  arxivId?: string
  source: PaperSource
  pdfRelPath: string
  pageCount: number
  /** Page numbers that have cached Chinese translations */
  translatedPages?: number[]
  published?: string
  categories?: string[]
  addedAt: string
  lastOpenedAt: string
  lastPage: number
}

export type LayoutBlockKind =
  | 'title'
  | 'heading'
  | 'paragraph'
  | 'caption'
  | 'footnote'
  | 'formula'
  | 'table'
  | 'header-footer'
  | 'list-item'

export interface RawTextItem {
  str: string
  x: number
  y: number
  width: number
  height: number
  fontSize: number
  fontName: string
  hasEOL?: boolean
}

export interface ColumnBound {
  left: number
  right: number
  width: number
}

export interface PageColumnBounds {
  full: ColumnBound
  col0: ColumnBound
  col1?: ColumnBound
}

export interface LayoutBlock {
  id: string
  page: number
  /** -1 = full width spanning, 0 = left column (or single column), 1 = right column */
  column: -1 | 0 | 1
  kind: LayoutBlockKind
  /** Coordinates in unscaled PDF viewport CSS pixels (top-left origin, scale = 1.0) */
  x: number
  y: number
  width: number
  height: number
  /** True column-aligned left edge & full column width so translated text never wraps prematurely */
  columnLeft: number
  columnWidth: number
  fontSize: number
  lineHeight: number
  text: string
  mathRatio: number
  /** Whether a formula block contains English condition words (`where`, `subject to`, `otherwise`, etc.) */
  hasConditionProse?: boolean
  translatable: boolean
  lineCount: number
}

export interface NonTextRegion {
  id: string
  x: number
  y: number
  width: number
  height: number
  kind: 'figure' | 'formula' | 'table'
  /** Associated formula or table block ID */
  blockId?: string
}

export interface PageLayout {
  page: number
  width: number
  height: number
  columnCount: 1 | 2
  columnSplitX?: number
  columnBounds: PageColumnBounds
  medianFontSize: number
  blocks: LayoutBlock[]
  nonTextRegions: NonTextRegion[]
}

export interface PageTranslationCache {
  page: number
  translatedAt: string
  blocks: Record<string, string>
}

export interface PaperTranslationStore {
  paperId: string
  updatedAt: string
  pages: Record<number, PageTranslationCache>
}

export interface SnippedRegion {
  id: string
  page: number
  x: number
  y: number
  width: number
  height: number
  dataUrl: string
  savedPath?: string
  nearbyText: string
}

/**
 * Structured semantic selection produced by dragging a box on EITHER the Left (Original PDF)
 * OR Right (Translated) pane in `框选` (`'box'`) mode — matches blocks/tables/formulas/figures
 * without taking dumb PNG screenshots unless a pure graphical figure is enclosed!
 */
export interface SemanticBoxSelection {
  id: string
  page: number
  sourcePane: 'original' | 'translated'
  rect: { x: number; y: number; width: number; height: number }
  matchedBlocks: Array<{
    id: string
    kind: LayoutBlockKind
    text: string
    translatedText?: string
  }>
  matchedRegionIds: string[]
  /** Concise human label, e.g. `p.3 · 2 段落 + 1 公式` */
  summaryLabel: string
  /** Combined structured EN/ZH semantic text ready for Q&A or精译 */
  structuredText: string
  /** Only populated when the box covers a pure graphical figure with no text representation */
  figureImageUrl?: string
  figureSavedPath?: string
}

export interface TextSelectionContext {
  page: number
  text: string
  blockId?: string
  kind?: 'selection' | 'formula' | 'paragraph'
}

export interface QaContextAttachment {
  id: string
  kind: 'region' | 'selection' | 'formula' | 'paragraph' | 'semantic-box'
  page: number
  label: string
  text: string
  translatedText?: string
  imageUrl?: string
  savedPath?: string
}

export interface QaMessage {
  id: string
  role: 'user' | 'assistant'
  text: string
  createdAt: string
  pageRef?: number
  selectedText?: string
  region?: {
    page: number
    dataUrl: string
    savedPath?: string
  }
  presetKind?: 'guide' | 'explain-formula' | 'explain-figure' | 'translate-selection' | 'free'
}

export type PageTranslateStatus = 'idle' | 'queued' | 'translating' | 'done' | 'error'

export interface GeneratedPaperMetadata {
  zhTitle: string
  summary: string
  highlights: string[]
  tags: string[]
}
