import React, { useCallback, useEffect, useState } from 'react'
import {
  AgentOutputView,
  MarkdownRich,
  ResizablePanel,
  UiBadge,
  UiButton,
  UiEmptyState,
  UiTabs,
  defaultResolveImageUrl,
  type ChatMessage,
  type ImageUrlResolver,
  type LiveActivityState,
  type UiBadgeTone,
  type VisualBlockPayload,
} from 'dsh-app-center-ui'
import type { DshDelegatedSession } from '../env.d.ts'
import type { PendingConfirmState, RunRecord } from '../types.ts'
import { renderGenuiVisualBlock } from './GenuiVisualBlock.tsx'
import {
  AlertIcon,
  CheckCircleIcon,
  CloseIcon,
  ExternalLinkIcon,
  FloatingWindowIcon,
  HandIcon,
  PauseIcon,
  PlaySolidIcon,
  RotateCcwIcon,
  ShieldCheckIcon,
  StopSolidIcon,
} from './Icons.tsx'

export interface RunMonitorPanelProps {
  activeRun: RunRecord | null
  runHistory: RunRecord[]
  liveMessages: ChatMessage[]
  liveActivity: LiveActivityState | null
  pendingConfirm: PendingConfirmState | null
  delegatedSessions: DshDelegatedSession[]
  activeTab?: 'live' | 'history'
  onTabChange?: (tab: 'live' | 'history') => void
  onClose?: () => void
  onPause: () => void
  onResume: () => void
  onTakeover: () => void
  onStop: () => void
  onApproveConfirm: (note?: string) => void
  onRejectConfirm: (reason?: string) => void
  onRetryFailedRows: (run: RunRecord) => void
  onRerunHistory: (run: RunRecord) => void
  onOpenFloatingHud: () => void
  hideFloatingButton?: boolean
  compactHeader?: boolean
  onDelegateToDsh: (run: RunRecord | null) => Promise<void>
  onOpenDelegatedSession: (sessionId: string) => void
}

function formatDuration(ms?: number): string {
  if (ms === undefined || !Number.isFinite(ms)) return '—'
  if (ms < 1000) return `${Math.round(ms)}ms`
  const sec = ms / 1000
  if (sec < 60) return `${sec.toFixed(1)}s`
  const mins = Math.floor(sec / 60)
  const rem = Math.round(sec % 60)
  return `${mins}m ${rem}s`
}

function formatRunStatusLabel(status: RunRecord['status']): string {
  switch (status) {
    case 'running':
      return '运行中'
    case 'paused':
      return '已暂停'
    case 'takeover':
      return '人工接管中'
    case 'awaiting_confirm':
      return '等待确认'
    case 'completed':
      return '已完成'
    case 'failed':
      return '部分/全部失败'
    case 'cancelled':
      return '已终止'
    default:
      return '空闲'
  }
}

function runStatusTone(status: string): UiBadgeTone {
  switch (status) {
    case 'running':
      return 'accent'
    case 'done':
    case 'completed':
      return 'success'
    case 'waiting_confirm':
    case 'awaiting_confirm':
    case 'paused':
    case 'takeover':
      return 'warning'
    case 'failed':
      return 'danger'
    default:
      return 'neutral'
  }
}

export function RunMonitorPanel({
  activeRun,
  runHistory,
  liveMessages,
  liveActivity,
  pendingConfirm,
  delegatedSessions,
  activeTab,
  onTabChange,
  onClose,
  onPause,
  onResume,
  onTakeover,
  onStop,
  onApproveConfirm,
  onRejectConfirm,
  onRetryFailedRows,
  onRerunHistory,
  onOpenFloatingHud,
  hideFloatingButton = false,
  compactHeader = false,
  onDelegateToDsh,
  onOpenDelegatedSession,
}: RunMonitorPanelProps) {
  const [internalTab, setInternalTab] = useState<'live' | 'history'>('live')
  const tab = activeTab ?? internalTab
  const setTab = (next: 'live' | 'history') => {
    setInternalTab(next)
    onTabChange?.(next)
  }
  const [confirmNote, setConfirmNote] = useState('')
  const [selectedHistoryId, setSelectedHistoryId] = useState<string | null>(null)
  const [delegating, setDelegating] = useState(false)
  const [liveElapsedMs, setLiveElapsedMs] = useState<number | undefined>(undefined)

  const isRunningActive =
    activeRun &&
    (activeRun.status === 'running' ||
      activeRun.status === 'paused' ||
      activeRun.status === 'takeover' ||
      activeRun.status === 'awaiting_confirm')

  useEffect(() => {
    if (!isRunningActive || !activeRun?.startedAt) {
      setLiveElapsedMs(undefined)
      return undefined
    }
    const startMs = Date.parse(activeRun.startedAt)
    if (!Number.isFinite(startMs)) return undefined
    const tick = () => setLiveElapsedMs(Math.max(0, Date.now() - startMs))
    tick()
    const timer = window.setInterval(tick, 500)
    return () => window.clearInterval(timer)
  }, [isRunningActive, activeRun?.startedAt])

  const failedRowsCount =
    activeRun?.batchRows?.filter((r) => r.status === 'failed').length ?? 0

  const renderVisual = (payload: VisualBlockPayload, idx: number) =>
    renderGenuiVisualBlock(payload, idx, activeRun?.sessionId)

  const resolveImageUrl = useCallback<ImageUrlResolver>((rawSrc) => {
    const src = rawSrc.trim()
    if (!src) return null
    if (/^(?:https?:|data:|blob:|\/v1\/|\/|~\/|file:)/i.test(src)) return undefined
    const clean = src.replace(/^\.\//, '')
    if (clean.startsWith('captures/')) return `data/${clean}`
    return undefined
  }, [])

  const handleDelegate = async () => {
    setDelegating(true)
    try {
      await onDelegateToDsh(activeRun)
    } finally {
      setDelegating(false)
    }
  }

  return (
    <ResizablePanel
      side="right"
      storageKey="flow-pilot.monitor-width.v2"
      defaultWidth={compactHeader ? 360 : 336}
      minWidth={280}
      maxWidth={500}
      minSiblingWidth={380}
      className="fp-monitor-panel"
      handleLabel="调整运行监控面板宽度（双击重置）"
    >
      <div className="fp-monitor-inner">
        {/* Flat hairline header */}
        <div className="fp-monitor-header">
          <UiTabs
            variant="pill"
            size="sm"
            ariaLabel="运行监控视图"
            value={tab}
            onChange={(id) => setTab(id as 'live' | 'history')}
            items={[
              {
                id: 'live',
                label: compactHeader ? '运行中' : '本次运行',
                icon: isRunningActive ? <span className="fp-live-dot" aria-hidden="true" /> : undefined,
              },
              {
                id: 'history',
                label: compactHeader ? '记录' : '运行记录',
                badge: runHistory.length,
              },
            ]}
          />

          <div className="fp-monitor-head-actions">
            {!hideFloatingButton && (
              <UiButton
                variant="ghost"
                size="xs"
                iconOnly
                icon={<FloatingWindowIcon size={14} />}
                title="呼出悬浮控制条 (⌥⇧F)"
                aria-label="呼出悬浮控制条"
                onClick={onOpenFloatingHud}
              />
            )}
            <UiButton
              variant="ghost"
              size="xs"
              iconOnly={compactHeader}
              icon={<ExternalLinkIcon size={compactHeader ? 13 : 12} />}
              loading={delegating}
              onClick={() => void handleDelegate()}
              title="交给 DSH 主会话继续处理或排查"
              aria-label="交给 DSH 主会话"
            >
              {!compactHeader ? (delegating ? '委派中…' : '交给 DSH') : undefined}
            </UiButton>
            {onClose && (
              <UiButton
                variant="ghost"
                size="xs"
                iconOnly
                icon={<CloseIcon size={13} />}
                title="收起面板"
                aria-label="收起运行记录面板"
                onClick={onClose}
              />
            )}
          </div>
        </div>

        {tab === 'live' ? (
          <div className="fp-monitor-live">
            {activeRun ? (
              <>
                <div className="fp-run-summary-bar">
                  <div className="fp-run-summary-top">
                    <UiBadge tone={runStatusTone(activeRun.status)} size="sm" dot={Boolean(isRunningActive)}>
                      {formatRunStatusLabel(activeRun.status)}
                    </UiBadge>
                    <span className="fp-run-summary-name" title={activeRun.workflowName}>
                      {activeRun.workflowName}
                    </span>
                    <span className="fp-run-summary-dur dsh-num">
                      {formatDuration(activeRun.durationMs ?? liveElapsedMs)}
                    </span>
                  </div>

                  {isRunningActive && (
                    <div className="fp-run-control-row">
                      {activeRun.status === 'paused' || activeRun.status === 'takeover' ? (
                        <UiButton
                          variant="primary"
                          size="xs"
                          icon={<PlaySolidIcon size={11} />}
                          onClick={onResume}
                        >
                          继续执行
                        </UiButton>
                      ) : (
                        <UiButton
                          variant="secondary"
                          size="xs"
                          icon={<PauseIcon size={12} />}
                          disabled={activeRun.status === 'awaiting_confirm'}
                          onClick={onPause}
                        >
                          暂停
                        </UiButton>
                      )}
                      <UiButton
                        variant="secondary"
                        size="xs"
                        icon={<HandIcon size={13} />}
                        disabled={activeRun.status === 'takeover' || activeRun.status === 'awaiting_confirm'}
                        onClick={onTakeover}
                      >
                        人工接管
                      </UiButton>
                      <UiButton
                        variant="danger"
                        size="xs"
                        icon={<StopSolidIcon size={11} />}
                        onClick={onStop}
                      >
                        终止
                      </UiButton>
                    </div>
                  )}
                </div>

                {/* Flat full-bleed Confirm Breakpoint Approval Strip (zero nested card-in-card) */}
                {pendingConfirm && (
                  <div className="fp-confirm-strip" role="alertdialog" aria-label="人工确认断点">
                    <div className="fp-confirm-head">
                      <ShieldCheckIcon size={14} />
                      <strong>等待人工确认 · {pendingConfirm.stepTitle}</strong>
                      <span className="fp-confirm-step dsh-num">
                        {pendingConfirm.stepIndex + 1}/{pendingConfirm.totalSteps}
                      </span>
                    </div>
                    <p className="fp-confirm-prompt">{pendingConfirm.prompt}</p>

                    {pendingConfirm.prevOutput && (
                      <pre className="fp-confirm-output">{pendingConfirm.prevOutput.slice(0, 1200)}</pre>
                    )}

                    {(() => {
                      const shotSrc =
                        pendingConfirm.screenshotDataUrl ||
                        (pendingConfirm.screenshotPath
                          ? defaultResolveImageUrl(pendingConfirm.screenshotPath)
                          : null)
                      return shotSrc ? (
                        <div className="fp-confirm-shot">
                          <img src={shotSrc} alt="步骤验证截图" />
                        </div>
                      ) : null
                    })()}

                    <input
                      type="text"
                      className="fp-input"
                      value={confirmNote}
                      onChange={(e) => setConfirmNote(e.target.value)}
                      placeholder="可选：补充放行备注（将传递给下一步）…"
                    />

                    <div className="fp-confirm-actions">
                      <UiButton
                        variant="primary"
                        size="xs"
                        icon={<CheckCircleIcon size={13} />}
                        onClick={() => {
                          const note = confirmNote.trim()
                          setConfirmNote('')
                          onApproveConfirm(note || undefined)
                        }}
                      >
                        继续执行
                      </UiButton>
                      <UiButton
                        variant="danger"
                        size="xs"
                        onClick={() => {
                          const reason = confirmNote.trim() || '用户在确认断点中止了流程'
                          setConfirmNote('')
                          onRejectConfirm(reason)
                        }}
                      >
                        终止
                      </UiButton>
                    </div>
                  </div>
                )}

                {/* Flat step checklist */}
                <div className="fp-run-steps-list">
                  {activeRun.steps.map((s, idx) => (
                    <div key={`${s.stepId}-${idx}`} className={`fp-run-step-row is-${s.status}`}>
                      <span className="fp-run-step-num dsh-num">{idx + 1}</span>
                      <span className="fp-run-step-title">{s.stepTitle}</span>
                      <span className="fp-run-step-dur dsh-num">{formatDuration(s.durationMs)}</span>
                    </div>
                  ))}
                </div>

                {/* Flat CSV Batch Per-Row Status List + Retry Failed Rows */}
                {activeRun.batchRows && activeRun.batchRows.length > 0 && (
                  <div className="fp-batch-status-box">
                    <div className="fp-batch-status-head">
                      <span className="dsh-num">
                        批量进度：{activeRun.batchRows.filter((r) => r.status === 'done').length}/
                        {activeRun.batchRows.length} 成功
                        {failedRowsCount > 0 ? ` · ${failedRowsCount} 失败` : ''}
                      </span>
                      {failedRowsCount > 0 && !isRunningActive && (
                        <UiButton
                          variant="primary"
                          size="xs"
                          icon={<RotateCcwIcon size={12} />}
                          onClick={() => onRetryFailedRows(activeRun)}
                        >
                          仅重试失败行 ({failedRowsCount})
                        </UiButton>
                      )}
                    </div>
                    <div className="fp-batch-rows-list">
                      {activeRun.batchRows.map((row) => {
                        const preview = Object.values(row.rowData).filter(Boolean).slice(0, 3).join(' · ')
                        return (
                          <div key={row.rowIndex} className={`fp-batch-row-item is-${row.status}`}>
                            <span className="fp-batch-row-num dsh-num">#{row.rowIndex + 1}</span>
                            <span className="fp-batch-row-label" title={row.error || preview}>
                              {preview || `第 ${row.rowIndex + 1} 行`}
                              {row.error && <em className="fp-batch-row-err"> — {row.error}</em>}
                            </span>
                            <UiBadge tone={runStatusTone(row.status)} size="sm">
                              {row.status === 'done'
                                ? '成功'
                                : row.status === 'failed'
                                  ? '失败'
                                  : row.status === 'running'
                                    ? '执行中'
                                    : row.status === 'skipped'
                                      ? '跳过'
                                      : '待执行'}
                            </UiBadge>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}

                {activeRun.error && (
                  <div className="fp-run-error-note">
                    <AlertIcon size={14} />
                    <span>{activeRun.error}</span>
                  </div>
                )}

                {(() => {
                  const shotSteps = activeRun.steps
                    .map((s) => ({
                      stepId: s.stepId,
                      stepTitle: s.stepTitle,
                      src:
                        s.screenshotDataUrl ||
                        (s.screenshotPath ? defaultResolveImageUrl(s.screenshotPath) : null),
                    }))
                    .filter((item): item is { stepId: string; stepTitle: string; src: string } => Boolean(item.src))
                  if (shotSteps.length === 0) return null
                  return (
                    <div className="fp-shots-strip">
                      {shotSteps.map((s) => (
                        <figure key={s.stepId} className="fp-shot-thumb">
                          <img src={s.src} alt={s.stepTitle} />
                          <figcaption>{s.stepTitle}</figcaption>
                        </figure>
                      ))}
                    </div>
                  )
                })()}

                <div className="fp-agent-stream-wrap">
                  <AgentOutputView
                    mode="chat"
                    locale="zh"
                    showHeader={false}
                    showComposer={false}
                    messages={liveMessages}
                    liveActivity={liveActivity}
                    isRunning={activeRun.status === 'running'}
                    renderVisualBlock={renderVisual}
                    resolveImageUrl={resolveImageUrl}
                    emptyTitle="等待步骤输出"
                    emptyDescription="每个步骤的执行结果、截图与人工确认都会实时呈现在这里。"
                  />
                </div>
              </>
            ) : (
              <UiEmptyState
                compact
                title="准备就绪"
                description="点击右上角「运行」即可开始执行，每一步结果、截图与人工确认都会在此展示。"
              />
            )}

            {delegatedSessions.length > 0 && (
              <div className="fp-delegation-list">
                <div className="fp-delegation-list-title">已委派至 DSH 主会话</div>
                {delegatedSessions.slice(0, 3).map((sess) => (
                  <div key={sess.sessionId} className="fp-delegation-row">
                    <span className="fp-delegation-row-title" title={sess.title}>
                      {sess.title}
                    </span>
                    <UiButton
                      variant="ghost"
                      size="xs"
                      onClick={() => onOpenDelegatedSession(sess.sessionId)}
                    >
                      打开
                    </UiButton>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="fp-history-list">
            {runHistory.length === 0 ? (
              <UiEmptyState
                compact
                title="暂无运行记录"
                description="运行任意工作流后，历史耗时与结果会自动归档在此。"
              />
            ) : (
              runHistory.map((item) => {
                const isOpen = selectedHistoryId === item.id
                const failedInHist = item.batchRows?.filter((r) => r.status === 'failed').length ?? 0
                return (
                  <div key={item.id} className="fp-history-item">
                    <button
                      type="button"
                      className="fp-history-head"
                      onClick={() => setSelectedHistoryId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                    >
                      <div className="fp-history-head-main">
                        <UiBadge tone={runStatusTone(item.status)} size="sm">
                          {formatRunStatusLabel(item.status)}
                        </UiBadge>
                        <span className="fp-history-name">{item.workflowName}</span>
                      </div>
                      <div className="fp-history-meta dsh-num">
                        <span>{formatDuration(item.durationMs)}</span>
                        <span>
                          {new Date(item.startedAt).toLocaleString('zh-CN', {
                            month: '2-digit',
                            day: '2-digit',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                    </button>

                    {isOpen && (
                      <div className="fp-history-detail">
                        <div className="fp-history-steps">
                          {item.steps.map((s, idx) => (
                            <div key={`${s.stepId}-${idx}`} className="fp-history-step-item">
                              <span className="dsh-num">
                                {idx + 1}. {s.stepTitle}
                              </span>
                              <span className="dsh-num">{formatDuration(s.durationMs)}</span>
                            </div>
                          ))}
                        </div>
                        {item.finalOutput && (
                          <div className="fp-history-output">
                            <MarkdownRich
                              text={item.finalOutput.slice(0, 2000)}
                              resolveImageUrl={resolveImageUrl}
                            />
                          </div>
                        )}
                        {item.error && <div className="fp-field-error">{item.error}</div>}
                        <div className="fp-history-actions">
                          <UiButton
                            variant="secondary"
                            size="xs"
                            icon={<PlaySolidIcon size={11} />}
                            onClick={() => {
                              setTab('live')
                              onRerunHistory(item)
                            }}
                          >
                            重新运行
                          </UiButton>
                          {failedInHist > 0 && (
                            <UiButton
                              variant="primary"
                              size="xs"
                              icon={<RotateCcwIcon size={12} />}
                              onClick={() => {
                                setTab('live')
                                onRetryFailedRows(item)
                              }}
                            >
                              重试失败行 ({failedInHist})
                            </UiButton>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })
            )}
          </div>
        )}
      </div>
    </ResizablePanel>
  )
}
