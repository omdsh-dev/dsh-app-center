/**
 * Slide-over History Drawer with cross-session score improvement trend.
 */
import React, { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { UiBadge, UiEmptyState, UiTabs } from 'dsh-app-center-ui'
import { formatSecondsMmSs } from '../analytics.ts'
import { CloseXIcon, TrashBinIcon } from '../icons.tsx'
import type { RehearsalMode, RehearsalSessionRecord } from '../types.ts'

export interface HistoryDrawerProps {
  open: boolean
  sessions: RehearsalSessionRecord[]
  activeSessionId: string
  onClose: () => void
  onSelectSession: (session: RehearsalSessionRecord) => void
  onDeleteSession: (sessionId: string) => void
}

const MODE_LABELS: Record<RehearsalMode, string> = {
  interview: '模拟面试',
  presentation: 'PPT 演讲',
  pitch: '汇报谈判',
}

export function HistoryDrawer({
  open,
  sessions,
  activeSessionId,
  onClose,
  onSelectSession,
  onDeleteSession,
}: HistoryDrawerProps) {
  const [filterMode, setFilterMode] = useState<'all' | RehearsalMode>('all')

  const validSessions = useMemo(
    () => sessions.filter((s) => Boolean(s.scorecard) || s.turns.some((t) => t.role === 'user')),
    [sessions],
  )

  const filtered = useMemo(
    () => (filterMode === 'all' ? validSessions : validSessions.filter((s) => s.mode === filterMode)),
    [validSessions, filterMode],
  )

  const trendPoints = useMemo(() => {
    const scored = [...filtered]
      .filter((s) => typeof s.scorecard?.overallScore === 'number')
      .reverse()
      .slice(-10)
    return scored.map((s) => ({
      id: s.id,
      title: s.title,
      score: s.scorecard!.overallScore,
    }))
  }, [filtered])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open || typeof document === 'undefined') return null

  return createPortal(
    <div className="rc-drawer-backdrop dui-root" onClick={onClose}>
      <aside
        className="rc-drawer"
        role="dialog"
        aria-label="历史演练记录与成长趋势"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="rc-drawer-head">
          <div>
            <div className="rc-drawer-title">演练历史与评分趋势</div>
            <div className="rc-meta-muted dsh-num">共 {validSessions.length} 场记录</div>
          </div>
          <button type="button" className="rc-icon-btn" aria-label="关闭历史抽屉" onClick={onClose}>
            <CloseXIcon size={15} />
          </button>
        </div>

        {/* Score Trend Sparkline */}
        {trendPoints.length >= 2 && (
          <div className="rc-trend-card">
            <div className="rc-trend-head">
              <span>近期综合得分趋势</span>
              <span className="dsh-num">
                最新 {trendPoints[trendPoints.length - 1]?.score} 分
              </span>
            </div>
            <svg viewBox="0 0 280 68" className="rc-trend-svg" role="img" aria-label="综合得分趋势">
              <polyline
                fill="none"
                className="rc-trend-line"
                points={trendPoints
                  .map((pt, idx) => {
                    const x = 14 + (idx / Math.max(1, trendPoints.length - 1)) * 252
                    const y = 58 - (Math.max(0, Math.min(100, pt.score)) / 100) * 46
                    return `${x.toFixed(1)},${y.toFixed(1)}`
                  })
                  .join(' ')}
              />
              {trendPoints.map((pt, idx) => {
                const x = 14 + (idx / Math.max(1, trendPoints.length - 1)) * 252
                const y = 58 - (Math.max(0, Math.min(100, pt.score)) / 100) * 46
                return (
                  <g key={pt.id}>
                    <circle cx={x} cy={y} r="3.2" className="rc-trend-dot" />
                    <title>{`${pt.title}: ${pt.score}分`}</title>
                  </g>
                )
              })}
            </svg>
          </div>
        )}

        <div className="rc-drawer-filters">
          <UiTabs
            variant="pill"
            size="sm"
            ariaLabel="按演练类型筛选历史"
            value={filterMode}
            onChange={(id) => setFilterMode(id as 'all' | RehearsalMode)}
            items={[
              { id: 'all', label: '全部' },
              { id: 'interview', label: MODE_LABELS.interview },
              { id: 'presentation', label: MODE_LABELS.presentation },
              { id: 'pitch', label: MODE_LABELS.pitch },
            ]}
          />
        </div>

        <div className="rc-drawer-list">
          {filtered.length === 0 ? (
            <UiEmptyState
              compact
              title="暂无历史演练记录"
              description="完成一场演练后将自动归档在此。"
            />
          ) : (
            filtered.map((item) => {
              const userTurns = item.turns.filter((t) => t.role === 'user').length
              return (
                <div
                  key={item.id}
                  className={`rc-history-row ${item.id === activeSessionId ? 'is-selected' : ''}`}
                >
                  <button
                    type="button"
                    className="rc-history-main"
                    onClick={() => {
                      onSelectSession(item)
                      onClose()
                    }}
                  >
                    <div className="rc-history-top">
                      <span className="rc-history-title">{item.title}</span>
                      {item.scorecard ? (
                        <UiBadge tone="accent" size="sm">
                          {item.scorecard.overallScore} ({item.scorecard.grade})
                        </UiBadge>
                      ) : (
                        <UiBadge tone="neutral" size="sm">
                          进行中
                        </UiBadge>
                      )}
                    </div>
                    <div className="rc-history-sub dsh-num">
                      <span>{MODE_LABELS[item.mode]}</span>
                      <span>·</span>
                      <span>{userTurns} 轮</span>
                      <span>·</span>
                      <span>{formatSecondsMmSs(item.durationSec)}</span>
                      <span>·</span>
                      <span>{item.updatedAt.slice(0, 10)}</span>
                    </div>
                  </button>
                  <button
                    type="button"
                    className="rc-icon-btn rc-history-del"
                    aria-label={`删除 ${item.title}`}
                    onClick={() => onDeleteSession(item.id)}
                  >
                    <TrashBinIcon size={13} />
                  </button>
                </div>
              )
            })
          )}
        </div>
      </aside>
    </div>,
    document.body,
  )
}
