/**
 * Shared DSH-Native Responsive Build Stream View (`BuildStreamView.tsx`).
 *
 * Wraps the unified `AgentOutputView` (`mode="build"`) from `dsh-app-center-ui`
 * (`packages/dsh-app-ui/src/AgentOutputView.tsx`) so CreateStudio Stage 2,
 * EmbeddedAppView's in-place Quick-Edit drawer, and Swift `--build-panel` all share
 * ONE single-source-of-truth build stream UI while keeping full DSH-native
 * `TimelineView`, `ModelSelector`, `VoiceHoldButton`, `VisualAskCard`, and
 * `SessionApprovalCard` integration.
 */
import React, { useMemo } from 'react'
import {
  AgentOutputView,
  MarkdownRich,
  formatElapsedMmSs,
  formatLiveActivityLabel as formatDuiLiveActivityLabel,
  type ChatComposerSendMode,
  type ChatMessage,
  type ComposerTriggerConfig,
  type ContextChipItem,
  type ImageUrlResolver,
  type LiveActivityState,
} from '../../packages/dsh-app-ui/dist/index.js'
import { formatText } from './locale'
import { ModelSelector } from './ModelSelector'
import { TimelineView, type TimelineSessionSource } from './TimelineView'
import type {
  LiveBuildActivity,
  ModelBridge,
  ModelCatalogPayload,
  ModelSelectionChoice,
  SpeechBridge,
  TranslateFn,
} from './types'
import { VoiceHoldButton } from './VoiceHoldButton'

function toDuiLiveActivity(activity: LiveBuildActivity | null): LiveActivityState | null {
  if (!activity) return null
  const phase: LiveActivityState['phase'] =
    activity.phase === 'tool' || activity.phase === 'subagent' ? activity.phase : 'thinking'
  return {
    phase,
    toolName: activity.toolName,
    detail: activity.detail,
    activeSubagents: activity.activeSubagents,
    recentActions: activity.recentActions,
  }
}

export { AgentOutputView, formatElapsedMmSs }

export interface OptimisticUserState {
  id: string
  text: string
  minCount: number
}

/**
 * Reconcile normalized polled session messages with any pending optimistic user bubble
 * and mark the tail assistant message as `streaming: true` while the session is actively
 * running so `AgentOutputView` renders live 4-layer `TextShimmer` progress without flicker.
 */
export function resolvePolledMessages(
  normalized: ChatMessage[],
  isRunning: boolean,
  optimistic: OptimisticUserState | null,
): { messages: ChatMessage[]; nextOptimistic: OptimisticUserState | null } {
  if (optimistic && normalized.length < optimistic.minCount) {
    if (isRunning) {
      return {
        messages: [
          ...normalized,
          { id: optimistic.id, role: 'user', text: optimistic.text },
        ],
        nextOptimistic: optimistic,
      }
    }
    return {
      messages:
        normalized.length > 0
          ? normalized
          : [{ id: optimistic.id, role: 'user', text: optimistic.text }],
      nextOptimistic: null,
    }
  }

  if (isRunning && normalized.length > 0) {
    const lastIdx = normalized.length - 1
    const last = normalized[lastIdx]
    if (last.role === 'assistant' && !last.streaming) {
      const next = normalized.slice()
      next[lastIdx] = { ...last, streaming: true }
      return { messages: next, nextOptimistic: null }
    }
  }

  return { messages: normalized, nextOptimistic: null }
}

export function formatLiveActivityLabel(
  activity: LiveBuildActivity | null,
  t: TranslateFn,
): { primary: string; showSubagentPill: boolean } {
  if (!activity) {
    return { primary: t('activityThinking'), showSubagentPill: false }
  }
  const subCount = Math.max(0, Number(activity.activeSubagents) || 0)
  const detail = activity.detail?.trim() || ''

  if (activity.phase === 'tool' && activity.toolName) {
    const rawTool = activity.toolName.trim()
    const tool = rawTool.toLowerCase()
    let primary: string

    if (
      tool.includes('write') ||
      tool.includes('edit') ||
      tool.includes('patch') ||
      tool.includes('create')
    ) {
      primary = detail
        ? formatText(t, 'activityWriteFile', { detail })
        : t('activityWriteFallback')
    } else if (
      tool.includes('read') ||
      tool.includes('glob') ||
      tool.includes('grep') ||
      tool.includes('find') ||
      tool.includes('list') ||
      tool.includes('ls')
    ) {
      primary = detail
        ? formatText(t, 'activityReadFile', { detail })
        : t('activityReadFallback')
    } else if (tool.includes('bash') || tool.includes('shell') || tool.includes('exec')) {
      primary = detail
        ? formatText(t, 'activityRunBash', { detail })
        : t('activityRunBashFallback')
    } else if (tool.includes('web') || tool.includes('fetch') || tool.includes('search')) {
      primary = detail
        ? formatText(t, 'activityWebSearchDetail', { detail })
        : t('activityWebSearch')
    } else if (tool.includes('run_code') || tool.includes('ptc')) {
      primary = detail
        ? formatText(t, 'activityRunCodeDetail', { detail })
        : t('activityRunCode')
    } else if (tool.includes('subagent')) {
      primary = subCount > 0
        ? formatText(t, 'activitySubagentsRunning', { count: subCount })
        : t('activitySubagent')
      return { primary, showSubagentPill: false }
    } else {
      primary = detail
        ? formatText(t, 'activityToolGenericDetail', { tool: rawTool, detail })
        : formatText(t, 'activityToolGeneric', { tool: rawTool })
    }

    return { primary, showSubagentPill: subCount > 0 }
  }

  if (activity.phase === 'subagent' || subCount > 0) {
    return {
      primary: subCount > 0
        ? formatText(t, 'activitySubagentsRunning', { count: subCount })
        : t('activitySubagent'),
      showSubagentPill: false,
    }
  }

  // Fallback to shared helper when invoked outside standard phase map
  return formatDuiLiveActivityLabel(toDuiLiveActivity(activity), 'zh')
}

export function CompactMarkdown({ text }: { text: string }) {
  return <MarkdownRich text={text} />
}

export interface BuildStreamViewProps {
  sessionBridge?: TimelineSessionSource
  modelBridge?: ModelBridge
  speechBridge?: SpeechBridge
  t: TranslateFn
  sessionId: string
  appId?: string
  appName: string
  initialPrompt?: string
  isRunning: boolean
  isCompleted: boolean
  elapsedSec: number
  lastError: string | null
  notice?: { kind: 'status' | 'error'; text: string } | null
  /** Unified multi-turn messages for DSH native 4-layer rendering. */
  messages?: ChatMessage[]
  lastAssistantText?: string
  fallbackNarrative: string
  liveActivity: LiveBuildActivity | null
  fallbackTimeline?: unknown
  /** Optional custom inline approval element rendered above timeline/text. */
  approvalNode?: React.ReactNode
  /** Optional custom inline visual ask element (better-ask or VisualAskCard). */
  askNode?: React.ReactNode
  /** Compact floating panel mode (used in Swift --build-panel and Quick-Edit drawer). */
  compactMode?: boolean
  /** Steer / follow-up bar props */
  steerText: string
  sendingSteer: boolean
  stopping: boolean
  speechAvailable?: boolean
  /** Optional standalone STT handler (used by Swift --build-panel without DSH Client ctx). */
  transcribeAudioOverride?: (wavBase64: string) => Promise<string>
  onSteerChange: (value: string) => void
  onSendSteer: (text?: string, mode?: ChatComposerSendMode) => void | Promise<void>
  onStop: () => void
  /** Model selector props */
  selectedModel: ModelSelectionChoice | null
  onModelChange: (next: ModelSelectionChoice) => void | Promise<void>
  loadCatalogOverride?: () => Promise<ModelCatalogPayload>
  selectModelOverride?: (selection: ModelSelectionChoice) => Promise<void>
  /** Completion actions */
  launching?: boolean
  onLaunchBuiltApp?: () => void
  onOpenAppDetail?: () => void
  /** Optional unified `@` / `/` composer triggers and context chips. */
  triggers?: ComposerTriggerConfig[]
  contextChips?: ContextChipItem[]
  onRemoveContextChip?: (id: string) => void
  onAddContextChip?: (chip: ContextChipItem) => void
  /** Optional sync/async resolver for embedded images in markdown replies. */
  resolveImageUrl?: ImageUrlResolver
}

export function BuildStreamView({
  sessionBridge,
  modelBridge,
  speechBridge,
  t,
  sessionId,
  appName,
  initialPrompt,
  isRunning,
  isCompleted,
  elapsedSec,
  lastError,
  notice,
  messages,
  lastAssistantText,
  fallbackNarrative,
  liveActivity,
  fallbackTimeline,
  approvalNode,
  askNode,
  compactMode = false,
  steerText,
  sendingSteer,
  stopping,
  speechAvailable = false,
  transcribeAudioOverride,
  onSteerChange,
  onSendSteer,
  onStop,
  selectedModel,
  onModelChange,
  loadCatalogOverride,
  selectModelOverride,
  launching = false,
  onLaunchBuiltApp,
  onOpenAppDetail,
  triggers,
  contextChips,
  onRemoveContextChip,
  onAddContextChip,
  resolveImageUrl,
}: BuildStreamViewProps) {
  const locale = useMemo<'zh' | 'en'>(
    () => (t('cancel') === 'Cancel' ? 'en' : 'zh'),
    [t],
  )

  const showLiveActivityBar = isRunning && !askNode && !approvalNode
  const trimmedAssistant = (lastAssistantText ?? '').trim()

  const appendVoice = (text: string) => {
    const trimmed = steerText.trim()
    onSteerChange(trimmed ? `${trimmed} ${text}` : text)
  }

  const customTimelineNode = sessionBridge ? (
    <TimelineView
      sessionBridge={sessionBridge}
      t={t}
      sessionId={sessionId}
      running={isRunning}
      fallbackTimeline={fallbackTimeline}
      suppressEmptyWorkingPill={showLiveActivityBar || Boolean(trimmedAssistant)}
      collapsible
      defaultCollapsed={isCompleted && !isRunning}
      autoCollapseOnComplete
    />
  ) : fallbackTimeline !== undefined && fallbackTimeline !== null ? (
    <TimelineView
      t={t}
      sessionId={sessionId}
      running={isRunning}
      fallbackTimeline={fallbackTimeline}
      suppressEmptyWorkingPill={true}
      collapsible
      defaultCollapsed={isCompleted && !isRunning}
      autoCollapseOnComplete
    />
  ) : null

  const composerTrailing = (
    <>
      <ModelSelector
        modelBridge={modelBridge}
        t={t}
        sessionId={sessionId}
        value={selectedModel}
        compact
        disabled={sendingSteer}
        onChange={onModelChange}
        loadCatalogOverride={loadCatalogOverride}
        selectModelOverride={selectModelOverride}
      />
      {(speechBridge || transcribeAudioOverride) && (
        <VoiceHoldButton
          speechBridge={speechBridge}
          t={t}
          speechAvailable={speechAvailable}
          variant="icon"
          compact
          disabled={sendingSteer}
          transcribeAudioOverride={transcribeAudioOverride}
          onTranscript={appendVoice}
        />
      )}
    </>
  )

  return (
    <div
      className={
        compactMode
          ? 'dsh-app-center-build-container dsh-app-center-build-container-compact'
          : 'dsh-app-center-build-container'
      }
    >
      <AgentOutputView
        mode="build"
        locale={locale}
        compactMode={compactMode}
        stepDisplayMode="concise"
        collapsedReplyMode="final-only"
        timelineAutoCollapse={true}
        showHeader={false}
        appName={appName}
        initialPrompt={initialPrompt}
        messages={messages}
        lastAssistantText={lastAssistantText}
        fallbackNarrative={fallbackNarrative}
        liveActivity={toDuiLiveActivity(liveActivity)}
        customTimelineNode={customTimelineNode}
        approvalNode={approvalNode}
        askNode={askNode}
        isRunning={isRunning}
        isCompleted={isCompleted}
        elapsedSec={elapsedSec}
        lastError={lastError}
        notice={notice}
        launching={launching}
        onLaunchBuiltApp={onLaunchBuiltApp}
        onOpenAppDetail={onOpenAppDetail}
        completionTitle={appName || t('studioCompletionTitle')}
        completionDescription={t('studioCompletionDesc')}
        showComposer
        showVoice={false}
        inputValue={steerText}
        onInputChange={onSteerChange}
        onSend={(text, mode) => onSendSteer(text, mode)}
        onStop={onStop}
        sending={sendingSteer}
        stopping={stopping}
        placeholder={t('studioSteerPlaceholder')}
        composerTrailing={composerTrailing}
        triggers={triggers}
        triggerPlacement="above"
        contextChips={contextChips}
        onRemoveContextChip={onRemoveContextChip}
        onAddContextChip={onAddContextChip}
        resolveImageUrl={resolveImageUrl}
      />
    </div>
  )
}
