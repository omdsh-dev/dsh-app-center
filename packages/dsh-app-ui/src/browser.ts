/**
 * Standalone Browser Mount Bundle (`src/browser.ts` -> `dist/browser.js`):
 * Exposes `window.DSHAppUI` for vanilla HTML APPs with zero React setup required.
 */
import React from 'react'
import { createRoot, type Root } from 'react-dom/client'
import {
  AgentOutputView,
  buildSelectionQuoteChip,
  computeSelectionPopoverPosition,
  prependQuotedChipsToMessage,
  type AgentOutputViewProps,
} from './AgentOutputView'
import {
  ChatComposer,
  resolveChatComposerActionState,
  type ChatComposerProps,
} from './ChatComposer'
import { CompactChatDock, type CompactChatDockProps } from './CompactChatDock'
import {
  ComposerTriggerPopover,
  applyComposerTriggerSelection,
  computeTriggerPopoverPosition,
  detectComposerTrigger,
  filterComposerTriggerItems,
  fuzzyMatchComposerItem,
  groupComposerTriggerItems,
  useComposerTriggers,
} from './ComposerTriggers'
import {
  ModelSelectorPopover,
  buildNextModelSelection,
  computeModelPopoverPosition,
  countCatalogModels,
  fetchGlobalModelCatalog,
  filterModelProviderGroups,
  formatReasoningEffortLabel,
  normalizeModelCatalogPayload,
  resolveActiveModelDisplay,
  type ModelSelectorPopoverProps,
} from './ModelSelectorPopover'
import {
  MarkdownRich,
  extractCitations,
  extractVisualFences,
  parseInlineTokens,
  parseRichMarkdown,
  type MarkdownRichProps,
} from './MarkdownRich'
import { QuickEditOverlay, computeAnnotationRegion, type QuickEditOverlayProps } from './QuickEditOverlay'
import {
  ResizablePanel,
  ResizeHandle,
  clampWidth,
  resolveMaxResizableWidth,
  useResizableWidth,
  type ResizablePanelProps,
} from './ResizableLayout'
import { TimelineView, parseTimelineData, type TimelineViewProps } from './TimelineView'
import { VoiceButton, type VoiceButtonProps } from './VoiceButton'
import { WorkflowDagCanvas, type WorkflowDagCanvasProps } from './WorkflowDagCanvas'
import {
  addChildNodeToDag,
  addParallelBranchToDag,
  computeDagLayout,
  linearStepsToDagGraph,
  removeNodeFromDag,
  runWorkflowDag,
} from './workflow-dag'
import { createBridgeStreamTracker } from './bridge-stream'
import {
  UiInput,
  UiNumberInput,
  UiSelect,
  UiSwitch,
  computeUiSelectMenuPosition,
  type UiInputProps,
  type UiNumberInputProps,
  type UiSelectProps,
  type UiSwitchProps,
} from './UiControls'
import { createVersionedAppStore, scopedStorageKey } from './app-storage'

export interface MountedWidgetHandle<P> {
  update: (nextProps: P) => void
  unmount: () => void
}

function mountComponent<P extends object>(
  container: HTMLElement,
  Component: React.ComponentType<P>,
  initialProps: P,
): MountedWidgetHandle<P> {
  const root: Root = createRoot(container)
  root.render(React.createElement(Component, initialProps))
  return {
    update(nextProps: P) {
      root.render(React.createElement(Component, nextProps))
    },
    unmount() {
      root.unmount()
    },
  }
}

export function mountAgentOutputView(
  container: HTMLElement,
  props: AgentOutputViewProps,
): MountedWidgetHandle<AgentOutputViewProps> {
  return mountComponent(container, AgentOutputView, props)
}

export function mountCompactChatDock(
  container: HTMLElement,
  props: CompactChatDockProps,
): MountedWidgetHandle<CompactChatDockProps> {
  return mountComponent(container, CompactChatDock, props)
}

export function mountChatComposer(
  container: HTMLElement,
  props: ChatComposerProps,
): MountedWidgetHandle<ChatComposerProps> {
  return mountComponent(container, ChatComposer, props)
}

export function mountModelSelectorPopover(
  container: HTMLElement,
  props: ModelSelectorPopoverProps,
): MountedWidgetHandle<ModelSelectorPopoverProps> {
  return mountComponent(container, ModelSelectorPopover, props)
}

export function mountQuickEditOverlay(
  container: HTMLElement,
  props: QuickEditOverlayProps,
): MountedWidgetHandle<QuickEditOverlayProps> {
  return mountComponent(container, QuickEditOverlay, props)
}

export function mountTimelineView(
  container: HTMLElement,
  props: TimelineViewProps,
): MountedWidgetHandle<TimelineViewProps> {
  return mountComponent(container, TimelineView, props)
}

export function mountMarkdownRich(
  container: HTMLElement,
  props: MarkdownRichProps,
): MountedWidgetHandle<MarkdownRichProps> {
  return mountComponent(container, MarkdownRich, props)
}

export function mountVoiceButton(
  container: HTMLElement,
  props: VoiceButtonProps,
): MountedWidgetHandle<VoiceButtonProps> {
  return mountComponent(container, VoiceButton, props)
}

export function mountResizablePanel(
  container: HTMLElement,
  props: ResizablePanelProps,
): MountedWidgetHandle<ResizablePanelProps> {
  return mountComponent(container, ResizablePanel, props)
}

export function mountWorkflowDagCanvas(
  container: HTMLElement,
  props: WorkflowDagCanvasProps,
): MountedWidgetHandle<WorkflowDagCanvasProps> {
  return mountComponent(container, WorkflowDagCanvas, props)
}

export function mountUiSelect(
  container: HTMLElement,
  props: UiSelectProps,
): MountedWidgetHandle<UiSelectProps> {
  return mountComponent(container, UiSelect, props)
}

export function mountUiSwitch(
  container: HTMLElement,
  props: UiSwitchProps,
): MountedWidgetHandle<UiSwitchProps> {
  return mountComponent(container, UiSwitch, props)
}

export function mountUiInput(
  container: HTMLElement,
  props: UiInputProps,
): MountedWidgetHandle<UiInputProps> {
  return mountComponent(container, UiInput, props)
}

export function mountUiNumberInput(
  container: HTMLElement,
  props: UiNumberInputProps,
): MountedWidgetHandle<UiNumberInputProps> {
  return mountComponent(container, UiNumberInput, props)
}

export function injectStyles(cssText: string, id = 'dsh-app-ui-styles'): HTMLStyleElement | null {
  if (typeof document === 'undefined') return null
  const existing = document.getElementById(id) as HTMLStyleElement | null
  if (existing) {
    existing.textContent = cssText
    return existing
  }
  const style = document.createElement('style')
  style.id = id
  style.textContent = cssText
  document.head.appendChild(style)
  return style
}

export const DSHAppUI = {
  version: '0.1.1',
  ChatComposer,
  ModelSelectorPopover,
  mountAgentOutputView,
  mountChatComposer,
  mountModelSelectorPopover,
  mountCompactChatDock,
  mountQuickEditOverlay,
  mountTimelineView,
  mountMarkdownRich,
  mountVoiceButton,
  mountResizablePanel,
  mountWorkflowDagCanvas,
  mountUiSelect,
  mountUiSwitch,
  mountUiInput,
  mountUiNumberInput,
  injectStyles,
  createBridgeStreamTracker,
  createVersionedAppStore,
  scopedStorageKey,
  computeUiSelectMenuPosition,
  computeModelPopoverPosition,
  computeTriggerPopoverPosition,
  computeDagLayout,
  runWorkflowDag,
  linearStepsToDagGraph,
  addParallelBranchToDag,
  addChildNodeToDag,
  removeNodeFromDag,
  parseRichMarkdown,
  parseInlineTokens,
  extractVisualFences,
  extractCitations,
  parseTimelineData,
  computeAnnotationRegion,
  buildSelectionQuoteChip,
  prependQuotedChipsToMessage,
  computeSelectionPopoverPosition,
  clampWidth,
  resolveMaxResizableWidth,
  useResizableWidth,
  detectComposerTrigger,
  fuzzyMatchComposerItem,
  filterComposerTriggerItems,
  groupComposerTriggerItems,
  applyComposerTriggerSelection,
  useComposerTriggers,
  resolveChatComposerActionState,
  normalizeModelCatalogPayload,
  fetchGlobalModelCatalog,
  countCatalogModels,
  filterModelProviderGroups,
  formatReasoningEffortLabel,
  resolveActiveModelDisplay,
  buildNextModelSelection,
  Components: {
    AgentOutputView,
    ChatComposer,
    ModelSelectorPopover,
    CompactChatDock,
    ComposerTriggerPopover,
    QuickEditOverlay,
    MarkdownRich,
    TimelineView,
    VoiceButton,
    ResizablePanel,
    ResizeHandle,
    WorkflowDagCanvas,
    UiSelect,
    UiSwitch,
    UiInput,
    UiNumberInput,
  },
}

declare global {
  interface Window {
    DSHAppUI?: typeof DSHAppUI
  }
}

if (typeof globalThis !== 'undefined') {
  ;(globalThis as unknown as { DSHAppUI?: typeof DSHAppUI }).DSHAppUI = DSHAppUI
}

export default DSHAppUI
