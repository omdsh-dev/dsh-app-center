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

export const CURRENT_LAYOUT_VERSION = 5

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

export type TextAlign = 'left' | 'center' | 'right'

export interface Rect {
  x: number
  y: number
  width: number
  height: number
}

export interface RawTextItem {
  str: string
  x: number
  y: number
  width: number
  height: number
  fontSize: number
  fontName: string
  hasEOL?: boolean
  /** Rotation angle in degrees in [-180, 180], derived from Math.atan2(tx[1], tx[0]) * 180 / Math.PI */
  rotation?: number
}

export type GraphicPrimitiveKind = 'image' | 'hrule' | 'vrule' | 'box' | 'vector'

export interface GraphicPrimitive {
  kind: GraphicPrimitiveKind
  x: number
  y: number
  width: number
  height: number
  paintOp?: 'fill' | 'stroke' | 'fillStroke' | 'image'
}

export type GraphicClusterKind = 'figure' | 'logo' | 'table-frame' | 'callout-box'

export interface GraphicCluster {
  kind: GraphicClusterKind
  x: number
  y: number
  width: number
  height: number
  primitiveCount: number
  hasImage: boolean
  hasVector: boolean
  hruleCount: number
  vruleCount: number
  boxCount: number
}

export interface PageGraphicsData {
  page: number
  width: number
  height: number
  primitives: GraphicPrimitive[]
  hrules: GraphicPrimitive[]
  vrules: GraphicPrimitive[]
  boxes: GraphicPrimitive[]
  images: GraphicPrimitive[]
  vectors: GraphicPrimitive[]
  clusters: GraphicCluster[]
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
  /** Detected horizontal text alignment within the column */
  align?: TextAlign
  /** True when the block sits inside a single-column boxed prompt/dialogue/callout frame */
  boxed?: boolean
  /** Outer bounds of the enclosing box/rule frame when `boxed` is true */
  boxRect?: Rect
  translatable: boolean
  lineCount: number
}

export type NonTextRegionSubtype = 'logo' | 'chart' | 'diagram' | 'equation' | 'table'

export interface NonTextRegion {
  id: string
  x: number
  y: number
  width: number
  height: number
  kind: 'figure' | 'formula' | 'table'
  /** Associated formula or table block ID */
  blockId?: string
  /** Render seamlessly without card chrome/border/padding */
  frameless?: boolean
  /** Fine-grained visual classification for renderer styling */
  subtype?: NonTextRegionSubtype
}

export interface VlmLayoutRefinement {
  regions?: Array<{
    kind: 'figure' | 'table' | 'formula' | 'ignore'
    xNorm: number
    yNorm: number
    wNorm: number
    hNorm: number
    captionBlockId?: string
  }>
  reclassify?: Array<{
    blockId: string
    kind: LayoutBlockKind
    translatable?: boolean
    align?: TextAlign
  }>
  mergeBlockIds?: string[][]
  dropBlockIds?: string[]
}

export type TargetLanguageCode = 'zh-CN' | 'zh-TW' | 'en' | 'ja'

export interface PaperReaderSettings {
  libraryDir: string
  targetLanguage: TargetLanguageCode
  translateConcurrency: number
  autoSummarize: boolean
}

export interface OcrCachedPage {
  page: number
  text: string
  source: 'document' | 'page'
  purpose: 'rich_layout_recognition' | 'text_recognition' | string
  recognizedAt: string
  finishReason?: string
}

export interface PaperOcrCacheStore {
  paperId: string
  version: number
  documentScanned?: boolean
  documentRecognizedAt?: string
  updatedAt: string
  pages: Record<number, OcrCachedPage>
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
  /** True when page layout blocks were reconstructed from DeepSeek Official OCR (e.g. scanned PDF) */
  ocrSourced?: boolean
  /** Rich-layout OCR markdown text cached for this page (for Q&A / complex table/formula context) */
  ocrText?: string
}

export interface PageTranslationCache {
  page: number
  translatedAt: string
  layoutVersion?: number
  targetLanguage?: TargetLanguageCode
  vlmRefined?: boolean
  vlmRefinement?: VlmLayoutRefinement
  ocrEnhanced?: boolean
  blocks: Record<string, string>
}

export interface PaperTranslationStore {
  paperId: string
  updatedAt: string
  layoutVersion?: number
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

export type SelectionPopoverAction = 'add' | 'explain'

export interface PaperDragPayload {
  id: string
  title: string
  zhTitle?: string
  arxivId?: string
}

export interface TextSelectionContext {
  page: number
  text: string
  blockId?: string
  kind?: 'selection' | 'formula' | 'paragraph'
}

export interface QaContextAttachment {
  id: string
  kind: 'region' | 'selection' | 'formula' | 'paragraph' | 'semantic-box' | 'quote' | 'paper'
  page: number
  label: string
  text: string
  translatedText?: string
  imageUrl?: string
  savedPath?: string
  paperId?: string
  meta?: string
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
  enTitle?: string
  authors?: string[]
  zhTitle: string
  summary: string
  highlights: string[]
  tags: string[]
}
