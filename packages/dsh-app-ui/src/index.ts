/**
 * `dsh-app-center-ui` — Unified Production UI Package Entry (`src/index.ts`).
 */

export {
  AgentOutputView,
  buildSelectionQuoteChip,
  buildWorkStepsSummary,
  computeHistoryDrawerPosition,
  computeSelectionPopoverPosition,
  formatElapsedMmSs,
  formatLiveActivityLabel,
  formatRelativeTime,
  groupChatTurns,
  normalizeAgentSessionMessages,
  prependQuotedChipsToMessage,
  stripSystemReminders,
  type AgentOutputViewProps,
  type BuildSelectionQuoteChipOptions,
  type ComputeHistoryDrawerPositionInput,
  type HistoryDrawerPosition,
  type SelectionPopoverPosition,
  type SelectionPopoverRect,
  type SelectionQuoteSource,
  type WorkStepsSummaryInfo,
} from './AgentOutputView'

export {
  TextShimmer,
  activityOf,
  doneActivityTitle,
  extractContextInjections,
  extractContextInjectionsFromText,
  formatTurnDuration,
  formatTurnHeaderLabel,
  humanizeToolAction,
  liveActivityLabel,
  liveToolDetail,
  parsePtcRunCodePayload,
  useStableLiveProcessTitle,
  type ProcessActivity,
  type PtcRunCodePayload,
  type TextShimmerProps,
} from './dsh-process'

export {
  SessionHistoryPanel,
  formatSessionTitle,
  groupHistorySessions,
  type SessionDateGroupKey,
  type SessionHistoryGroup,
  type SessionHistoryPanelProps,
} from './SessionHistoryPanel'

export {
  ChatComposer,
  resolveChatComposerActionState,
  type ChatComposerActionState,
  type ChatComposerProps,
} from './ChatComposer'

export {
  ModelSelectorPopover,
  buildNextModelSelection,
  computeModelPopoverPosition,
  countCatalogModels,
  fetchGlobalModelCatalog,
  filterModelProviderGroups,
  formatReasoningEffortLabel,
  normalizeModelCatalogPayload,
  resolveActiveModelDisplay,
  type ActiveModelDisplay,
  type ComputeModelPopoverPositionInput,
  type ModelPopoverPosition,
  type ModelSelectorPopoverProps,
} from './ModelSelectorPopover'

export {
  ComposerTriggerPopover,
  applyComposerTriggerSelection,
  computeTriggerPopoverPosition,
  detectComposerTrigger,
  filterComposerTriggerItems,
  fuzzyMatchComposerItem,
  groupComposerTriggerItems,
  useComposerTriggers,
  type ActiveComposerTrigger,
  type ComposerTriggerGroupSection,
  type ComposerTriggerPopoverProps,
  type ComputeTriggerPopoverPositionInput,
  type TriggerPopoverPosition,
  type UseComposerTriggersOptions,
  type UseComposerTriggersResult,
} from './ComposerTriggers'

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
  defaultResolveImageUrl,
  extractCitations,
  extractImages,
  extractVisualFences,
  isSafeImageSrc,
  parseInlineTokens,
  parseRichMarkdown,
  type ImageUrlResolver,
  type InlineToken,
  type MarkdownBlock,
  type MarkdownImageInfo,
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
  DEFAULT_MIN_RESIZABLE_WIDTH,
  DEFAULT_MIN_SIBLING_WIDTH,
  ResizablePanel,
  ResizeHandle,
  clampWidth,
  resolveMaxResizableWidth,
  useResizableWidth,
  type ResizablePanelProps,
  type ResizableSide,
  type ResizeHandleProps,
  type UseResizableWidthOptions,
} from './ResizableLayout'

export {
  addChildNodeToDag,
  addParallelBranchToDag,
  computeDagLayout,
  linearStepsToDagGraph,
  removeNodeFromDag,
  runWorkflowDag,
  type DagLayoutEdge,
  type DagLayoutNode,
  type DagLayoutOptions,
  type DagLayoutResult,
  type WorkflowDagEdge,
  type WorkflowDagExecutorContext,
  type WorkflowDagGraph,
  type WorkflowDagNode,
  type WorkflowDagNodeKind,
  type WorkflowDagNodeStatus,
  type WorkflowDagRunOptions,
  type WorkflowDagRunResult,
} from './workflow-dag'

export {
  DAG_FIT_MAX_ZOOM,
  DAG_FIT_MIN_ZOOM,
  DAG_MAX_ZOOM,
  DAG_MIN_ZOOM,
  WorkflowDagCanvas,
  clampDagZoom,
  computeDagFitTransform,
  panDagTransform,
  shouldStartDagPan,
  zoomDagTransformAtPoint,
  type ComputeDagFitTransformInput,
  type DagViewportTransform,
  type WorkflowDagCanvasProps,
} from './WorkflowDagCanvas'

export {
  AppSidebar,
  AppTopbar,
  SidebarListItem,
  UiBadge,
  UiButton,
  UiEmptyState,
  UiRecommendationCard,
  UiRecommendationGrid,
  UiSectionHeader,
  UiSegmented,
  UiTabs,
  type AppSidebarFilter,
  type AppSidebarProps,
  type AppTopbarProps,
  type SidebarListItemProps,
  type UiBadgeProps,
  type UiBadgeTone,
  type UiButtonProps,
  type UiButtonSize,
  type UiButtonVariant,
  type UiEmptyStateProps,
  type UiRecommendationCardProps,
  type UiRecommendationGridProps,
  type UiRecommendationTone,
  type UiRecommendationVariant,
  type UiSectionHeaderProps,
  type UiSegmentedItem,
  type UiSegmentedProps,
  type UiTabItem,
  type UiTabsProps,
} from './AppPrimitives'

export {
  downsampleFloat32,
  encodePcm16Wav,
  startBrowserVoiceRecording,
  uint8ToBase64,
  type BrowserRecorderSession,
  type RecordedWav,
} from './wav'

export {
  applyUnifiedTopbarState,
  initUnifiedTopbar,
  readUnifiedTopbarState,
  type InitUnifiedTopbarOptions,
  type UnifiedTopbarState,
} from './unified-topbar'

export {
  createBridgeStreamTracker,
  type BridgeStreamTracker,
  type BridgeStreamTrackerOptions,
  type BridgeStreamUpdate,
} from './bridge-stream'

export {
  UiInput,
  UiNumberInput,
  UiSelect,
  UiSwitch,
  computeUiSelectMenuPosition,
  type ComputeUiSelectMenuPositionInput,
  type UiInputProps,
  type UiNumberInputProps,
  type UiSelectMenuPosition,
  type UiSelectOption,
  type UiSelectProps,
  type UiSwitchProps,
} from './UiControls'

export {
  createVersionedAppStore,
  scopedStorageKey,
  type AppStorageBridgeLike,
  type AppStorageBridgeSystemLike,
  type AppStorageLike,
  type StorageEventLike,
  type StorageEventTargetLike,
  type VersionedAppStore,
  type VersionedAppStoreOptions,
  type VersionedStorageEnvelope,
  type VersionedStorageSyncMeta,
} from './app-storage'

export * from './icons'
export * from './types'
