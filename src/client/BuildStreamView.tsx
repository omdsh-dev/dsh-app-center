/**
 * Shared DSH-Native Responsive Build Stream View (`BuildStreamView.tsx`).
 *
 * Single source of truth reused in BOTH:
 *   1. `CreateStudio.tsx` Stage 2 (full-page DSH Desktop view)
 *   2. Standalone Swift floating panel (`dsh-app-shell --build-panel` via `build-panel-entry.tsx`)
 *
 * Authentic DSH Desktop UI/UX:
 * - Message column aligned with DSH `ChatView` (`--dsh-chat-content-width`),
 *   right-aligned `--dsw-specific-bubble` user message, frameless full-width
 *   DSH-native Assistant Markdown response (always surfacing the latest TEXT).
 * - Subtle DSH-native running activity strip (spinner + live tool/subagent +
 *   tabular `MM:SS` timer + recent action), frameless `TimelineView`, inline
 *   Ask / Approval cards, and clean Completion card.
 * - Docked bottom composer matching DSH `InputBar`: `--dsw-specific-input-major`
 *   card (`data-composer-card=""`), auto-growing borderless `<textarea>`,
 *   DSH-native `ModelSelector`, icon `VoiceHoldButton`, and 34×34 circular
 *   Send (`↑`) / Stop (`■`) primary action button.
 * - CSS Container Queries (`container-type: inline-size`) scale seamlessly
 *   across Full, Compact Floating (Swift `--build-panel`), and Mini widths.
 */
import React, { useEffect, useMemo, useRef } from 'react'
import {
  ArrowUpIcon,
  CheckIcon,
  PlayIcon,
  QuietSpinner,
  StopIcon,
} from './icons'
import { formatText } from './locale'
import { ModelSelector } from './ModelSelector'
import { TimelineView } from './TimelineView'
import type {
  DshClientContext,
  LiveBuildActivity,
  ModelCatalogPayload,
  ModelSelectionChoice,
  TranslateFn,
} from './types'
import { VoiceHoldButton } from './VoiceHoldButton'

export function formatElapsedMmSs(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds))
  const mins = Math.floor(safe / 60)
  const secs = safe % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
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

  return { primary: t('activityThinking'), showSubagentPill: false }
}

/* ---------------- Lightweight Safe Markdown Renderer (Zero Deps) ---------------- */

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = []
  const pattern = /(`[^`]+`|\*\*[^*]+\*\*)/g
  let lastIndex = 0
  let match: RegExpExecArray | null
  let keyIdx = 0
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index))
    }
    const token = match[0]
    if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code key={`ic-${keyIdx++}`} className="dsh-app-center-md-code">
          {token.slice(1, -1)}
        </code>,
      )
    } else if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(<strong key={`b-${keyIdx++}`}>{token.slice(2, -2)}</strong>)
    }
    lastIndex = match.index + token.length
  }
  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex))
  }
  return nodes
}

export function CompactMarkdown({ text }: { text: string }) {
  const blocks = useMemo(() => {
    const lines = text.replace(/\r\n/g, '\n').split('\n')
    const out: React.ReactNode[] = []
    let i = 0
    let blockKey = 0
    while (i < lines.length) {
      const line = lines[i] ?? ''
      if (line.trim().startsWith('```')) {
        const codeLines: string[] = []
        i += 1
        while (i < lines.length && !(lines[i] ?? '').trim().startsWith('```')) {
          codeLines.push(lines[i] ?? '')
          i += 1
        }
        i += 1
        out.push(
          <pre key={`pre-${blockKey++}`} className="dsh-app-center-md-pre">
            <code>{codeLines.join('\n')}</code>
          </pre>,
        )
        continue
      }
      if (!line.trim()) {
        i += 1
        continue
      }
      const heading = /^(#{1,3})\s+(.+)$/.exec(line)
      if (heading) {
        out.push(
          <p key={`h-${blockKey++}`} className="dsh-app-center-md-heading">
            {renderInlineMarkdown(heading[2])}
          </p>,
        )
        i += 1
        continue
      }
      if (/^\s*[-*•]\s+/.test(line)) {
        const items: string[] = []
        while (i < lines.length && /^\s*[-*•]\s+/.test(lines[i] ?? '')) {
          items.push((lines[i] ?? '').replace(/^\s*[-*•]\s+/, ''))
          i += 1
        }
        out.push(
          <ul key={`ul-${blockKey++}`} className="dsh-app-center-md-list">
            {items.map((item, idx) => (
              <li key={idx}>{renderInlineMarkdown(item)}</li>
            ))}
          </ul>,
        )
        continue
      }
      if (/^\s*\d+[.)]\s+/.test(line)) {
        const items: string[] = []
        while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i] ?? '')) {
          items.push((lines[i] ?? '').replace(/^\s*\d+[.)]\s+/, ''))
          i += 1
        }
        out.push(
          <ol key={`ol-${blockKey++}`} className="dsh-app-center-md-list">
            {items.map((item, idx) => (
              <li key={idx}>{renderInlineMarkdown(item)}</li>
            ))}
          </ol>,
        )
        continue
      }
      const paraLines: string[] = [line]
      i += 1
      while (
        i < lines.length &&
        (lines[i] ?? '').trim() !== '' &&
        !(lines[i] ?? '').trim().startsWith('```') &&
        !/^(#{1,3})\s+/.test(lines[i] ?? '') &&
        !/^\s*[-*•]\s+/.test(lines[i] ?? '') &&
        !/^\s*\d+[.)]\s+/.test(lines[i] ?? '')
      ) {
        paraLines.push(lines[i] ?? '')
        i += 1
      }
      out.push(
        <p key={`p-${blockKey++}`} className="dsh-app-center-md-p">
          {renderInlineMarkdown(paraLines.join('\n'))}
        </p>,
      )
    }
    return out
  }, [text])

  return <div className="dsh-app-center-md">{blocks}</div>
}

export interface BuildStreamViewProps {
  ctx?: DshClientContext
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
  lastAssistantText?: string
  fallbackNarrative: string
  liveActivity: LiveBuildActivity | null
  fallbackTimeline?: unknown
  /** Optional custom inline approval element rendered above timeline/text. */
  approvalNode?: React.ReactNode
  /** Optional custom inline visual ask element (better-ask or VisualAskCard). */
  askNode?: React.ReactNode
  /** Compact floating panel mode (used in Swift --build-panel). */
  compactMode?: boolean
  /** Steer / follow-up bar props */
  steerText: string
  sendingSteer: boolean
  stopping: boolean
  speechAvailable?: boolean
  /** Optional standalone STT handler (used by Swift --build-panel without DSH Client ctx). */
  transcribeAudioOverride?: (wavBase64: string) => Promise<string>
  onSteerChange: (value: string) => void
  onSendSteer: (event?: React.FormEvent) => void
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
}

const DOCKED_MIN_HEIGHT = 36
const DOCKED_MAX_HEIGHT = 140

export function BuildStreamView({
  ctx,
  t,
  sessionId,
  appName,
  initialPrompt,
  isRunning,
  isCompleted,
  elapsedSec,
  lastError,
  notice,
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
}: BuildStreamViewProps) {
  const steerTextareaRef = useRef<HTMLTextAreaElement | null>(null)
  const streamScrollRef = useRef<HTMLDivElement | null>(null)
  const hadAskRef = useRef(false)

  useEffect(() => {
    const hasAsk = Boolean(askNode)
    if (hasAsk && !hadAskRef.current) {
      const scroller = streamScrollRef.current
      if (scroller) {
        window.requestAnimationFrame(() => {
          scroller.scrollTop = scroller.scrollHeight
        })
      }
    }
    hadAskRef.current = hasAsk
  }, [askNode])

  useEffect(() => {
    const el = steerTextareaRef.current
    if (!el) return
    el.style.height = 'auto'
    const nextHeight = Math.min(DOCKED_MAX_HEIGHT, Math.max(DOCKED_MIN_HEIGHT, el.scrollHeight))
    el.style.height = `${nextHeight}px`
  }, [steerText])

  const showLiveActivityBar = isRunning && !askNode && !approvalNode
  const activityDisplay = formatLiveActivityLabel(liveActivity, t)
  const lastRecentAction =
    liveActivity?.recentActions && liveActivity.recentActions.length > 0
      ? liveActivity.recentActions[liveActivity.recentActions.length - 1]
      : undefined
  const activeSubagentsCount = Math.max(0, Number(liveActivity?.activeSubagents) || 0)
  const canSendSteer = !sendingSteer && steerText.trim().length > 0
  const trimmedAssistant = (lastAssistantText ?? '').trim()

  const appendVoice = (text: string) => {
    const trimmed = steerText.trim()
    onSteerChange(trimmed ? `${trimmed} ${text}` : text)
    steerTextareaRef.current?.focus()
  }

  return (
    <div
      className={
        compactMode
          ? 'dsh-app-center-build-container dsh-app-center-build-container-compact'
          : 'dsh-app-center-build-container'
      }
    >
      <div ref={streamScrollRef} className="dsh-app-center-stream-scroll">
        <div className="dsh-app-center-stream">
          {lastError && (
            <p className="dsh-app-center-notice" data-kind="error" role="alert">
              {lastError}
            </p>
          )}

          {notice && (
            <p
              className="dsh-app-center-notice"
              data-kind={notice.kind}
              role={notice.kind === 'error' ? 'alert' : 'status'}
            >
              {notice.text}
            </p>
          )}

          {initialPrompt && (
            <div className="dsh-app-center-user-row">
              <div className="dsh-app-center-user-bubble">{initialPrompt}</div>
            </div>
          )}

          <div className="dsh-app-center-ai-block">
            {/* Always surface the latest assistant TEXT message cleanly like DSH AssistantMarkdown */}
            {trimmedAssistant ? (
              <div
                className="dsh-app-center-latest-text"
                role="region"
                aria-label={t('studioLatestReplyLabel')}
              >
                <CompactMarkdown text={trimmedAssistant} />
              </div>
            ) : (
              <p className="dsh-app-center-ai-prose">{fallbackNarrative}</p>
            )}

            {/* Inline Approval Slot */}
            {approvalNode}

            {/* Inline Ask Slot OR Timeline + Live Activity + Completion */}
            {askNode ? (
              askNode
            ) : (
              <>
                {ctx ? (
                  <TimelineView
                    ctx={ctx}
                    t={t}
                    sessionId={sessionId}
                    running={isRunning}
                    fallbackTimeline={fallbackTimeline}
                    suppressEmptyWorkingPill={showLiveActivityBar || Boolean(trimmedAssistant)}
                  />
                ) : (
                  fallbackTimeline !== undefined && fallbackTimeline !== null && (
                    <TimelineView
                      ctx={{} as DshClientContext}
                      t={t}
                      sessionId={sessionId}
                      running={isRunning}
                      fallbackTimeline={fallbackTimeline}
                      suppressEmptyWorkingPill={true}
                    />
                  )
                )}

                {showLiveActivityBar && (
                  <div className="dsh-app-center-running-strip" role="status" aria-live="polite">
                    <div className="dsh-app-center-running-divider" aria-hidden="true" />
                    <div className="dsh-app-center-running-row">
                      <div className="dsh-app-center-running-left">
                        <QuietSpinner size={13} className="dsh-app-center-activity-spinner" />
                        <span
                          className="dsh-app-center-running-label"
                          title={activityDisplay.primary}
                        >
                          {activityDisplay.primary}
                        </span>
                        {activityDisplay.showSubagentPill && activeSubagentsCount > 0 && (
                          <span className="dsh-app-center-pill" data-tone="business">
                            {formatText(t, 'activitySubagentsPill', {
                              count: activeSubagentsCount,
                            })}
                          </span>
                        )}
                      </div>
                      <span className="dsh-app-center-activity-timer dsh-app-center-num">
                        {formatElapsedMmSs(elapsedSec)}
                      </span>
                    </div>

                    {lastRecentAction && (
                      <div
                        className="dsh-app-center-activity-recent"
                        title={lastRecentAction}
                      >
                        {formatText(t, 'activityRecentLabel', { action: lastRecentAction })}
                      </div>
                    )}
                  </div>
                )}

                {isCompleted && onLaunchBuiltApp && (
                  <div className="dsh-app-center-tray">
                    <div className="dsh-app-center-tray-inner dsh-app-center-completion-inner">
                      <div className="dsh-app-center-completion-left">
                        <span className="dsh-app-center-completion-icon" aria-hidden="true">
                          <CheckIcon size={16} />
                        </span>
                        <div>
                          <h2 className="dsh-app-center-completion-title">
                            {appName || t('studioCompletionTitle')}
                          </h2>
                          <p className="dsh-app-center-completion-desc">
                            {t('studioCompletionDesc')}
                          </p>
                        </div>
                      </div>
                      <div className="dsh-app-center-detail-actions">
                        <button
                          type="button"
                          className="dsh-app-center-button dsh-app-center-button-primary"
                          disabled={launching}
                          onClick={onLaunchBuiltApp}
                        >
                          <PlayIcon size={12} />
                          <span>{launching ? t('openingApp') : t('studioLaunchNow')}</span>
                        </button>
                        {onOpenAppDetail && (
                          <button
                            type="button"
                            className="dsh-app-center-button dsh-app-center-button-subtle"
                            onClick={onOpenAppDetail}
                          >
                            {t('studioViewDetail')}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* DSH-Native Docked Composer (matches InputBar.module.css) */}
      <div className="dsh-app-center-steer-dock">
        <form
          className="dsh-app-center-composer dsh-app-center-composer-docked"
          data-composer-card=""
          onSubmit={(e) => {
            e.preventDefault()
            if (canSendSteer) onSendSteer(e)
          }}
        >
          <div className="dsh-app-center-composer-scroll">
            <textarea
              ref={steerTextareaRef}
              rows={1}
              className="dsh-app-center-textarea dsh-app-center-textarea-docked"
              value={steerText}
              placeholder={t('studioSteerPlaceholder')}
              disabled={sendingSteer}
              onChange={(e) => onSteerChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.nativeEvent.isComposing) return
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  if (canSendSteer) onSendSteer()
                }
              }}
            />
          </div>

          <div className="dsh-app-center-composer-row">
            <div className="dsh-app-center-composer-tools">
              {/* Quiet space on left — keeps docked composer uncluttered like DSH native */}
            </div>

            <div className="dsh-app-center-composer-trailing">
              <ModelSelector
                ctx={ctx}
                t={t}
                sessionId={sessionId}
                value={selectedModel}
                compact
                disabled={sendingSteer}
                onChange={onModelChange}
                loadCatalogOverride={loadCatalogOverride}
                selectModelOverride={selectModelOverride}
              />

              {(ctx || transcribeAudioOverride) && (
                <VoiceHoldButton
                  ctx={ctx}
                  t={t}
                  speechAvailable={speechAvailable}
                  variant="pill"
                  compact
                  disabled={sendingSteer}
                  transcribeAudioOverride={transcribeAudioOverride}
                  onTranscript={appendVoice}
                />
              )}

              {isRunning && canSendSteer && (
                <button
                  type="button"
                  className="dsh-app-center-composer-stop-secondary"
                  disabled={stopping}
                  aria-label={stopping ? t('studioStopping') : t('studioStopRun')}
                  title={stopping ? t('studioStopping') : t('studioStopRun')}
                  onClick={onStop}
                >
                  {stopping ? <QuietSpinner size={12} /> : <StopIcon size={11} />}
                </button>
              )}

              {isRunning && !canSendSteer ? (
                <button
                  type="button"
                  className="dsh-app-center-composer-send dsh-app-center-composer-send-stop"
                  disabled={stopping}
                  aria-label={stopping ? t('studioStopping') : t('studioStopRun')}
                  title={stopping ? t('studioStopping') : t('studioStopRun')}
                  onClick={onStop}
                >
                  {stopping ? <QuietSpinner size={14} /> : <StopIcon size={12} />}
                </button>
              ) : (
                <button
                  type="submit"
                  className="dsh-app-center-composer-send"
                  disabled={!canSendSteer}
                  aria-busy={sendingSteer || undefined}
                  aria-label={sendingSteer ? t('studioSteerSending') : t('studioSteerSend')}
                  title={sendingSteer ? t('studioSteerSending') : t('studioSteerSend')}
                >
                  {sendingSteer ? <QuietSpinner size={14} /> : <ArrowUpIcon size={16} />}
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
