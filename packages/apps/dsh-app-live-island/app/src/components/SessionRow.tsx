/**
 * Flat Linear/Raycast-grade hairline-divided Session Row (`SessionRow.tsx`).
 * ZERO outer card frames or nested boxes!
 *   - Tight 44px–52px scannable row
 *   - Shows real human session title, subtle workspace folder (`basename(cwd)`),
 *     concise Timeline progress (`3/5 · 正在执行…`), amber `需介入` pill
 *   - Expandable inline compact step checklist on row click (when timeline exists)
 *   - 1-click jump to DSH (`↗`) + subtle 「插话」 icon button
 */
import React from 'react'
import { CheckIcon, ChevronRightIcon, QuietSpinner, UiBadge } from 'dsh-app-center-ui'
import {
  formatPhaseLabel,
  formatSessionStepSummary,
  getActiveTimelineTasks,
} from '../island-state'
import type { LiveSession } from '../types'
import { ChatReplyIcon, ExternalOpenIcon } from './Icons'
import { ProgressRing } from './ProgressRing'

export interface SessionRowProps {
  session: LiveSession
  targeted?: boolean
  expanded?: boolean
  onToggleExpand: (sessionId: string) => void
  onOpenInDsh: (sessionId: string) => void
  onSteerSession: (session: LiveSession) => void
}

function formatRelativeUpdated(tsMs: number): string {
  if (!Number.isFinite(tsMs) || tsMs <= 0) return ''
  const diffSec = Math.max(0, Math.floor((Date.now() - tsMs) / 1000))
  if (diffSec < 60) return '刚刚'
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)} 分钟前`
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)} 小时前`
  return `${Math.floor(diffSec / 86400)} 天前`
}

export function SessionRow({
  session,
  targeted = false,
  expanded = false,
  onToggleExpand,
  onOpenInDsh,
  onSteerSession,
}: SessionRowProps) {
  const { taskStats, liveActivity } = session
  const hasTasks = taskStats.total > 0
  const isAllDone = hasTasks && taskStats.done >= taskStats.total && !session.running
  const tasks = getActiveTimelineTasks(session.timeline)
  const hasChecklist = tasks.length > 0 || liveActivity.recentActions.length > 0
  const rawStepSummary = formatSessionStepSummary(session)
  const phaseLabel = formatPhaseLabel(liveActivity.phase)
  const secondaryText =
    !hasTasks && rawStepSummary === phaseLabel
      ? (session.cwdName && !session.title.includes(session.cwdName)
          ? session.cwdName
          : formatRelativeUpdated(session.updatedAt))
      : rawStepSummary

  return (
    <div
      className={[
        'li-row',
        targeted ? 'is-targeted' : '',
        session.needsAttention ? 'is-attention' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div
        className="li-row-main"
        role="button"
        tabIndex={0}
        onClick={() => {
          if (hasChecklist) onToggleExpand(session.id)
          else onOpenInDsh(session.id)
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            if (hasChecklist) onToggleExpand(session.id)
            else onOpenInDsh(session.id)
          }
        }}
      >
        <ProgressRing
          ratio={taskStats.progressRatio}
          hasTasks={hasTasks}
          running={session.running}
          attention={session.needsAttention}
          done={isAllDone}
          size={18}
          strokeWidth={2.2}
        />

        <div className="li-row-body">
          <div className="li-row-line1">
            <span
              className="li-row-title"
              title={session.cwd ? `${session.title} (${session.cwd})` : session.title}
            >
              {session.title}
            </span>
            {session.needsAttention ? (
              <UiBadge tone="warning" size="sm">待你确认</UiBadge>
            ) : isAllDone ? (
              <UiBadge tone="success" size="sm">已完成</UiBadge>
            ) : null}
          </div>

          <div className="li-row-line2">
            {hasTasks ? (
              <span className="li-row-progress dui-num">
                {taskStats.done}/{taskStats.total}
              </span>
            ) : (
              <span className="li-row-phase" data-tone={session.running ? 'accent' : 'neutral'}>
                {phaseLabel}
              </span>
            )}
            {secondaryText && (
              <>
                <span className="li-row-sep" aria-hidden="true">·</span>
                <span className="li-row-step" title={secondaryText}>
                  {secondaryText}
                </span>
              </>
            )}
          </div>
        </div>

        <div className="li-row-actions" onClick={(e) => e.stopPropagation()}>
          {hasChecklist && (
            <button
              type="button"
              className="li-icon-sm"
              aria-expanded={expanded}
              aria-label={expanded ? '收起步骤' : '展开步骤'}
              title={expanded ? '收起步骤' : '展开步骤'}
              onClick={() => onToggleExpand(session.id)}
            >
              <span className="li-caret" data-open={expanded ? 'true' : undefined}>
                <ChevronRightIcon size={11} />
              </span>
            </button>
          )}
          <button
            type="button"
            className={`li-icon-sm ${targeted ? 'is-active' : ''}`}
            aria-label="向此会话插话"
            title="插话 / 追问"
            onClick={() => onSteerSession(session)}
          >
            <ChatReplyIcon size={13} />
          </button>
          <button
            type="button"
            className="li-icon-sm"
            aria-label="在 DSH 中打开会话"
            title="前往 DSH 会话"
            onClick={() => onOpenInDsh(session.id)}
          >
            <ExternalOpenIcon size={12} />
          </button>
        </div>
      </div>

      {/* Inline flat compact step checklist (zero card-in-card borders) */}
      {hasChecklist && (
        <div className="li-collapse" data-open={expanded ? 'true' : undefined}>
          <div className="li-collapse-inner">
            <div className="li-checklist">
              {tasks.slice(0, 8).map((task) => (
                <div key={task.id} className="li-check-item" data-status={task.status}>
                  <span className="li-check-glyph" data-status={task.status} aria-hidden="true">
                    {task.status === 'done' ? (
                      <CheckIcon size={9} />
                    ) : task.status === 'active' ? (
                      <QuietSpinner size={10} />
                    ) : (
                      <span className="li-check-dot" data-status={task.status} />
                    )}
                  </span>
                  <span className="li-check-title" title={task.title}>
                    {task.title}
                  </span>
                </div>
              ))}
              {tasks.length > 8 && (
                <div className="li-check-more dui-num">
                  还有 {tasks.length - 8} 项步骤…
                </div>
              )}
              {tasks.length === 0 && liveActivity.recentActions.length > 0 && (
                liveActivity.recentActions.slice(-3).map((act, idx) => (
                  <div key={idx} className="li-check-item" data-status="active">
                    <span className="li-check-dot" data-status="pending" />
                    <span className="li-check-title">{act}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
