/**
 * Global Collapsible Ingest Task Progress Card (`IngestQueueCard.tsx`):
 * - Anchored bottom-right inside `.sj-center-pane` (never overlaps left sidebar or right AI panel).
 * - Displays per-file/URL real-time step pipeline:
 *     提取/转 MD -> 保存原件 -> 生成标签 -> 写入工作区 -> 完成（直达笔记）/ 失败（一键重试）
 * - Calm neutral surface strictly using `--sj-*` tokens, `lucide-react` icons, and `tabular-nums`.
 */
import React, { useEffect, useState } from 'react'
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Paperclip,
  RotateCcw,
  X,
} from 'lucide-react'
import type { IngestTaskProgress } from '../types'

export interface IngestQueueCardProps {
  tasks: IngestTaskProgress[]
  collapsed: boolean
  onToggleCollapsed: () => void
  onOpenNote: (noteId: string) => void
  onRetryTask: (task: IngestTaskProgress) => void
  onDismissTask: (taskId: string) => void
  onClearFinished: () => void
}

function formatElapsed(startedAt: number, endAt: number): string {
  const sec = Math.max(0, Math.floor((endAt - startedAt) / 1000))
  if (sec < 60) return `${sec}s`
  const mins = Math.floor(sec / 60)
  const rem = sec % 60
  return `${mins}m ${String(rem).padStart(2, '0')}s`
}

export function IngestQueueCard({
  tasks,
  collapsed,
  onToggleCollapsed,
  onOpenNote,
  onRetryTask,
  onDismissTask,
  onClearFinished,
}: IngestQueueCardProps) {
  const runningTasks = tasks.filter(
    (t) => t.stage !== 'done' && t.stage !== 'error',
  )
  const finishedCount = tasks.length - runningTasks.length
  const [nowMs, setNowMs] = useState(() => Date.now())

  useEffect(() => {
    if (runningTasks.length === 0) return undefined
    setNowMs(Date.now())
    const timer = window.setInterval(() => setNowMs(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [runningTasks.length])

  if (tasks.length === 0) return null

  const headerTitle =
    runningTasks.length > 0
      ? `正在入库 (${runningTasks.length}/${tasks.length})`
      : tasks.some((t) => t.stage === 'error')
        ? `入库完成 · ${tasks.filter((t) => t.stage === 'error').length} 项失败`
        : `已完成 ${tasks.length} 项入库`

  return (
    <aside
      className={`sj-ingest-queue ${collapsed ? 'is-collapsed' : ''}`}
      aria-label="入库任务进度"
      role="status"
      aria-live="polite"
    >
      <div className="sj-ingest-queue-head">
        <button
          type="button"
          className="sj-ingest-queue-toggle"
          onClick={onToggleCollapsed}
          aria-expanded={!collapsed}
        >
          {runningTasks.length > 0 ? (
            <span className="sj-spinner sj-ingest-head-spinner" aria-hidden="true" />
          ) : tasks.some((t) => t.stage === 'error') ? (
            <AlertCircle size={13.5} strokeWidth={1.8} className="sj-ingest-icon-err" />
          ) : (
            <CheckCircle2 size={13.5} strokeWidth={1.8} className="sj-ingest-icon-ok" />
          )}
          <span className="sj-ingest-queue-title dui-num">{headerTitle}</span>
          {collapsed ? (
            <ChevronUp size={13} strokeWidth={1.8} className="sj-ingest-chevron" />
          ) : (
            <ChevronDown size={13} strokeWidth={1.8} className="sj-ingest-chevron" />
          )}
        </button>

        <div className="sj-ingest-queue-head-actions">
          {finishedCount > 0 && (
            <button
              type="button"
              className="sj-ingest-clear-btn"
              onClick={onClearFinished}
              title={runningTasks.length > 0 ? '清除已完成项' : '关闭进度卡片'}
            >
              {runningTasks.length > 0 ? '清除已完成' : <X size={13} strokeWidth={1.8} />}
            </button>
          )}
        </div>
      </div>

      {!collapsed && (
        <div className="sj-ingest-queue-list">
          {tasks.map((task) => {
            const isRunning = task.stage !== 'done' && task.stage !== 'error'
            const isDone = task.stage === 'done'
            const isError = task.stage === 'error'
            const ratio = isDone
              ? 100
              : isError
                ? Math.max(18, Math.round((task.stepIndex / Math.max(1, task.totalSteps)) * 100))
                : Math.min(92, Math.max(12, Math.round((task.stepIndex / Math.max(1, task.totalSteps)) * 100)))
            const elapsed = formatElapsed(task.startedAt, isRunning ? nowMs : task.updatedAt)

            return (
              <div
                key={task.taskId}
                className={`sj-ingest-row ${isDone ? 'is-done' : ''} ${isError ? 'is-error' : ''}`}
              >
                <div className="sj-ingest-row-top">
                  <span className="sj-ingest-row-status" aria-hidden="true">
                    {isRunning ? (
                      <span className="sj-spinner" />
                    ) : isDone ? (
                      <CheckCircle2 size={13} strokeWidth={1.8} className="sj-ingest-icon-ok" />
                    ) : (
                      <AlertCircle size={13} strokeWidth={1.8} className="sj-ingest-icon-err" />
                    )}
                  </span>
                  <span className="sj-ingest-row-label" title={task.noteTitle || task.label}>
                    {task.noteTitle || task.label}
                  </span>
                  <span className="sj-ingest-row-meta dui-num">
                    {isRunning && `${task.stepIndex}/${task.totalSteps} · `}
                    {elapsed}
                  </span>
                  {!isRunning && (
                    <button
                      type="button"
                      className="sj-ingest-row-close"
                      aria-label="移除此项"
                      onClick={() => onDismissTask(task.taskId)}
                    >
                      <X size={11.5} strokeWidth={1.8} />
                    </button>
                  )}
                </div>

                <div className="sj-ingest-row-stage" title={task.errorMessage || task.stageLabel}>
                  {task.stageLabel}
                </div>

                {isRunning && (
                  <div className="sj-ingest-bar" aria-hidden="true">
                    <div className="sj-ingest-bar-fill" style={{ width: `${ratio}%` }} />
                  </div>
                )}

                {(isDone || isError || task.attachmentPath) && (
                  <div className="sj-ingest-row-foot">
                    {task.attachmentPath && (
                      <span className="sj-ingest-att-pill" title={task.attachmentPath}>
                        <Paperclip size={11} strokeWidth={1.7} />
                        <span>已留原件</span>
                      </span>
                    )}
                    <div className="sj-ingest-row-actions">
                      {isDone && task.noteId && (
                        <button
                          type="button"
                          className="sj-ingest-action-btn is-primary"
                          onClick={() => onOpenNote(task.noteId!)}
                        >
                          <span>打开笔记</span>
                          <ArrowUpRight size={11.5} strokeWidth={1.8} />
                        </button>
                      )}
                      {isError && task.retryPayload && (
                        <button
                          type="button"
                          className="sj-ingest-action-btn"
                          onClick={() => onRetryTask(task)}
                        >
                          <RotateCcw size={11} strokeWidth={1.8} />
                          <span>重试</span>
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </aside>
  )
}
