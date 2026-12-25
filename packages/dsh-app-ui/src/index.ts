/**
 * `@deepseek-ai/dsh-app-ui` — Unified Production UI Package Entry (`src/index.ts`).
 */

export {
  AgentOutputView,
  formatElapsedMmSs,
  formatLiveActivityLabel,
  formatRelativeTime,
  type AgentOutputViewProps,
} from './AgentOutputView'

export {
  CompactChatDock,
  type CompactChatDockProps,
  type CompactDockAction,
  type CompactDockResponse,
} from './CompactChatDock'

export {
  QuickEditOverlay,
  computeAnnotationRegion,
  type QuickEditOverlayProps,
} from './QuickEditOverlay'

export {
  MarkdownRich,
  extractCitations,
  extractVisualFences,
  parseInlineTokens,
  parseRichMarkdown,
  type InlineToken,
  type MarkdownBlock,
  type MarkdownRichProps,
} from './MarkdownRich'

export {
  TimelineView,
  measureTimelineTasks,
  parseTimelineData,
  type MeasuredTimelineNode,
  type ProgressParts,
  type TimelineViewProps,
} from './TimelineView'

export { VoiceButton, type VoiceButtonProps } from './VoiceButton'

export {
  ResizablePanel,
  ResizeHandle,
  clampWidth,
  useResizableWidth,
  type ResizablePanelProps,
  type ResizableSide,
  type ResizeHandleProps,
  type UseResizableWidthOptions,
} from './ResizableLayout'

export {
  downsampleFloat32,
  encodePcm16Wav,
  startBrowserVoiceRecording,
  uint8ToBase64,
  type BrowserRecorderSession,
  type RecordedWav,
} from './wav'

export * from './icons'
export * from './types'
