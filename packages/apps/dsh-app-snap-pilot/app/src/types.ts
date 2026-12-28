export type CaptureSource = 'region' | 'screen' | 'clipboard' | 'file' | 'drop'

export type AnnotationTool =
  | 'select'
  | 'crop'
  | 'rect'
  | 'arrow'
  | 'highlight'
  | 'mosaic'
  | 'text'

export interface Point2D {
  x: number
  y: number
}

export interface RectBox {
  x: number
  y: number
  w: number
  h: number
}

export interface BaseAnnotation {
  id: string
  color: string
  strokeWidth: number
}

export interface RectAnnotation extends BaseAnnotation {
  type: 'rect'
  x: number
  y: number
  w: number
  h: number
}

export interface ArrowAnnotation extends BaseAnnotation {
  type: 'arrow'
  x1: number
  y1: number
  x2: number
  y2: number
}

export interface HighlightAnnotation extends BaseAnnotation {
  type: 'highlight'
  points: Point2D[]
}

export interface MosaicAnnotation extends BaseAnnotation {
  type: 'mosaic'
  x: number
  y: number
  w: number
  h: number
  pixelSize: number
}

export interface TextAnnotation extends BaseAnnotation {
  type: 'text'
  x: number
  y: number
  text: string
  fontSize: number
}

export type AnnotationItem =
  | RectAnnotation
  | ArrowAnnotation
  | HighlightAnnotation
  | MosaicAnnotation
  | TextAnnotation

export interface AnnotationState {
  crop: RectBox | null
  items: AnnotationItem[]
}

export interface AnnotationHistory {
  past: AnnotationState[]
  present: AnnotationState
  future: AnnotationState[]
}

export interface ExtractedTable {
  title: string
  headers: string[]
  rows: string[][]
  notes?: string
}

/**
 * Lightweight ephemeral screenshot session held in memory (with single temp PNG on disk
 * only when needed for plugin/agent/DSH delegation handoff).
 */
export interface EphemeralCapture {
  id: string
  title: string
  source: CaptureSource
  dataUrl: string
  width: number
  height: number
  /** Temp disk path for passing imagePath to plugins / Agent / DSH delegation */
  filePath?: string
  ocrText?: string
  createdAt: string
}

export type BuiltinQuickActionId =
  | 'ocr'
  | 'table-csv'
  | 'translate'
  | 'debug-code'
  | 'feishu-task'
  | 'cua-continue'

export interface BuiltinQuickActionDef {
  id: BuiltinQuickActionId
  label: string
  shortLabel: string
  description: string
  tier: 'vision-llm' | 'agent-ptc'
  category: 'productivity' | 'vision' | 'code' | 'automation'
  badge?: string
  promptTemplate: string
}

export interface CustomQuickAction {
  id: string
  label: string
  prompt: string
  mode: 'agent-ptc' | 'vision-llm'
  category?: string
  createdAt: string
}

export interface PluginScreenshotAction {
  id: string
  kind: 'app-capability' | 'host-plugin'
  label: string
  description: string
  category?: string
  icon?: string
  sourceId: string
  sourceName: string
  appId?: string
  action?: string
  imageParam?: string
  textParam?: string
  online: boolean
  displayBadge: string
}

export interface EphemeralResultState {
  id: string
  kind: 'vision-ocr' | 'vision-table' | 'vision-translate' | 'plugin' | 'agent'
  sourceLabel: string
  title: string
  status: 'running' | 'done' | 'error'
  promptUsed?: string
  text: string
  table?: ExtractedTable
  error?: string
  durationMs?: number
  liveToolName?: string
  savedDshSessionId?: string
  savedDshSessionTitle?: string
}

export interface PermissionErrorState {
  code: string
  message: string
  permission?: string
}
