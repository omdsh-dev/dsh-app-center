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
import { CheckIcon, ChevronRightIcon, QuietSpinner } from '@deepseek-ai/dsh-app-ui'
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
  const stepSummary = formatSessionStepSummary(session)
  const phaseLabel = formatPhaseLabel(liveActivity.phase)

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
            <span className="li-row-title" title={session.title}>
              {session.title}
            </span>
            {session.cwdName && (
              <span className="li-row-cwd" title={session.cwd}>
                {session.cwdName}
              </span>
            )}
            {session.needsAttention && (
              <span className="li-attn-pill">
                {session.attentionKind === 'approval' ? '待审批' : '需介入'}
              </span>
            )}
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
            <span className="li-row-sep" aria-hidden="true">·</span>
            <span className="li-row-step" title={stepSummary}>
              {stepSummary}
            </span>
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
