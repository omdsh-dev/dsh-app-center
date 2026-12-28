/**
 * 快捷指令 Floating Takeover HUD (`ui/floating.html` -> `360×132px`).
 *
 * Non-activating always-on-top control bar designed to float over Chrome/Excel/Feishu
 * while CUA operates the desktop:
 *   - Live run state: workflow name, step progress (`步骤 2/4 · CUA 操作中`), pulse indicator,
 *     amber「等待人工确认」banner when paused at a confirm breakpoint, and crisp Pause / Resume /
 *     Approve / Takeover / Stop controls.
 *   - Idle state: quick-launch selector of favorite/saved workflows + Run & Open Main buttons.
 */
import React, { useCallback, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  BoltIcon,
  CheckCircleIcon,
  CloseIcon,
  ExternalLinkIcon,
  HandIcon,
  PauseIcon,
  PlaySolidIcon,
  ShieldCheckIcon,
  StopSolidIcon,
} from './components/Icons.tsx'
import {
  readLiveRunSnapshotDisk,
  readLiveRunSnapshotSync,
  readWorkflowsSummarySync,
  sendFloatingCommand,
  subscribeLiveRunUpdates,
} from './storage.ts'
import type { FloatingCommandAction, LiveRunSnapshot, WorkflowQuickSummary } from './types.ts'

const HUD_W = 360
const HUD_H = 132

function applyHudTheme(theme: 'light' | 'dark'): void {
  document.documentElement.dataset.theme = theme
  document.documentElement.style.colorScheme = theme
  try {
    window.dshFloating?.setTheme?.(theme)
  } catch {
    // ignore
  }
}

function syncHudTheme(): void {
  try {
    const qTheme = new URLSearchParams(window.location.search).get('theme')
    if (qTheme === 'dark' || qTheme === 'light') {
      applyHudTheme(qTheme)
    } else if (typeof window.matchMedia === 'function') {
      const mql = window.matchMedia('(prefers-color-scheme: dark)')
      applyHudTheme(mql.matches ? 'dark' : 'light')
      mql.addEventListener?.('change', (ev) => {
        if (!new URLSearchParams(window.location.search).get('theme')) {
          applyHudTheme(ev.matches ? 'dark' : 'light')
        }
      })
    }
  } catch {
    // ignore
  }
  window.addEventListener('message', (ev: MessageEvent) => {
    const data = ev.data as { type?: string; theme?: string } | null
    if (data && data.type === 'dsh-theme' && (data.theme === 'dark' || data.theme === 'light')) {
      applyHudTheme(data.theme)
    }
  })
}

function closeHud(): void {
  try {
    window.dshFloating?.close?.()
  } catch {
    // ignore
  }
  void window.DSHApp?.floating?.close?.().catch(() => {})
}

function dispatchHudCommand(action: FloatingCommandAction, extra?: { workflowId?: string; note?: string }): void {
  sendFloatingCommand(action, extra)
  // Also write cross-process command file via Bridge for Helper WKWebView <-> Electron iframe sync
  const sys = window.DSHApp?.system
  if (sys?.writeFile) {
    void sys
      .writeFile({
        path: 'data/hud-cmd.json',
        content: JSON.stringify({
          id: `cmd-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
          action,
          workflowId: extra?.workflowId,
          note: extra?.note,
          timestamp: Date.now(),
        }),
        encoding: 'utf8',
      })
      .catch(() => {})
  }
}

function FloatingHudApp() {
  const [live, setLive] = useState<LiveRunSnapshot | null>(() => readLiveRunSnapshotSync())
  const [workflows, setWorkflows] = useState<WorkflowQuickSummary[]>(() => readWorkflowsSummarySync())
  const [pickedWorkflowId, setPickedWorkflowId] = useState<string>(() => readWorkflowsSummarySync()[0]?.id || '')

  useEffect(() => {
    try {
      window.dshFloating?.resize?.(HUD_W, HUD_H)
    } catch {
      // ignore
    }

    const unsub = subscribeLiveRunUpdates({
      onLiveRun(snapshot) {
        setLive(snapshot)
      },
      onWorkflowsSummary(list) {
        setWorkflows(list)
        setPickedWorkflowId((prev) => (list.some((w) => w.id === prev) ? prev : list[0]?.id || ''))
      },
    })

    // Sync initial state + cross-process disk snapshot fallback
    const syncFromDisk = async () => {
      const diskLive = await readLiveRunSnapshotDisk()
      if (diskLive) {
        setLive((prev) => (!prev || diskLive.updatedAt >= prev.updatedAt ? diskLive : prev))
      }
      const sys = window.DSHApp?.system
      if (sys?.readFile) {
        try {
          const wfRes = await sys.readFile({ path: 'data/workflows.json', encoding: 'utf8' })
          if (wfRes?.ok && wfRes.content) {
            const parsed = JSON.parse(wfRes.content)
            if (Array.isArray(parsed) && parsed.length > 0) {
              const summary: WorkflowQuickSummary[] = parsed.map((w: Record<string, unknown>) => ({
                id: String(w.id || ''),
                name: String(w.name || '未命名工作流'),
                category: (w.category as WorkflowQuickSummary['category']) || 'custom',
                stepCount: Array.isArray(w.nodes)
                  ? w.nodes.filter((n: Record<string, unknown>) => n?.kind !== 'trigger').length
                  : Array.isArray(w.steps)
                    ? w.steps.length
                    : 0,
                pinned: Boolean(w.pinned),
              }))
              setWorkflows(summary)
              setPickedWorkflowId((prev) => prev || summary[0]?.id || '')
            }
          }
        } catch {
          // ignore
        }
      }
    }

    void syncFromDisk()
    const poll = window.setInterval(() => {
      void readLiveRunSnapshotDisk().then((diskLive) => {
        if (diskLive) {
          setLive((prev) => (!prev || diskLive.updatedAt >= prev.updatedAt ? diskLive : prev))
        }
      })
    }, 1000)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeHud()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      unsub()
      window.clearInterval(poll)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  const openMain = useCallback(() => {
    dispatchHudCommand('focus-main')
    if (window.DSHApp?.openAppCenter) {
      void window.DSHApp.openAppCenter({ view: 'app' }).catch(() => {})
    }
  }, [])

  const isActiveRun = Boolean(
    live &&
      (live.status === 'running' ||
        live.status === 'paused' ||
        live.status === 'takeover' ||
        live.status === 'awaiting_confirm'),
  )

  const isConfirm = live?.status === 'awaiting_confirm'
  const isPaused = live?.status === 'paused' || live?.status === 'takeover'
  const progressPct = Math.round((live?.progressRatio ?? 0) * 100)

  return (
    <div
      className={`fp-hud ${isConfirm ? 'is-confirm' : ''} ${isActiveRun ? 'is-active' : ''}`}
      onMouseDown={(e) => {
        const tag = (e.target as HTMLElement)?.tagName
        if (tag !== 'BUTTON' && tag !== 'SELECT' && tag !== 'OPTION' && tag !== 'INPUT') {
          try {
            window.dshFloating?.startDrag?.()
          } catch {
            // ignore
          }
        }
      }}
    >
      {/* Top Row: Status indicator + Title + Open/Close */}
      <div className="fp-hud-top">
        <div className="fp-hud-title-group">
          {isActiveRun ? (
            <span
              className={`fp-hud-pulse ${isConfirm ? 'is-amber' : isPaused ? 'is-paused' : 'is-live'}`}
              aria-hidden="true"
            />
          ) : (
            <span className="fp-hud-brand-icon" aria-hidden="true">
              <BoltIcon size={12} />
            </span>
          )}
          <span className="fp-hud-name">
            {isActiveRun ? live?.workflowName : '智流 · 运行浮窗'}
          </span>
        </div>

        <div className="fp-hud-top-btns">
          <button
            type="button"
            className="fp-hud-icon-btn"
            title="打开智流主界面"
            aria-label="打开智流主界面"
            onClick={openMain}
          >
            <ExternalLinkIcon size={12} />
          </button>
          <button
            type="button"
            className="fp-hud-icon-btn"
            title="收起 (Esc)"
            aria-label="收起悬浮条"
            onClick={closeHud}
          >
            <CloseIcon size={12} />
          </button>
        </div>
      </div>

      {/* Middle Row: Live step telemetry OR Idle workflow quick-launch */}
      {isActiveRun && live ? (
        <>
          <div className={`fp-hud-status-line ${isConfirm ? 'is-confirm-banner' : ''}`}>
            {isConfirm ? (
              <>
                <ShieldCheckIcon size={13} />
                <span className="fp-hud-status-text">
                  等待人工确认 · {live.pendingConfirm?.stepTitle || live.currentStepTitle}
                </span>
              </>
            ) : (
              <>
                <span className="fp-hud-step-badge dsh-num">
                  步骤 {live.currentStepIndex + 1}/{Math.max(1, live.totalSteps)}
                  {live.rowIndex !== undefined && live.rowTotal ? ` · 行 ${live.rowIndex + 1}/${live.rowTotal}` : ''}
                </span>
                <span className="fp-hud-status-text" title={live.statusLabel}>
                  {live.status === 'takeover'
                    ? '人工接管中 · 操作完点继续'
                    : live.status === 'paused'
                      ? '已暂停'
                      : live.currentStepTitle}
                </span>
              </>
            )}
          </div>

          <div className="fp-hud-progress-track" aria-hidden="true">
            <div
              className={`fp-hud-progress-fill ${isConfirm ? 'is-amber' : ''}`}
              style={{ width: `${Math.max(6, progressPct)}%` }}
            />
          </div>

          <div className="fp-hud-actions">
            {isConfirm ? (
              <>
                <button
                  type="button"
                  className="fp-hud-btn fp-hud-btn--primary"
                  onClick={() => dispatchHudCommand('approve')}
                >
                  <CheckCircleIcon size={12} />
                  <span>确认放行</span>
                </button>
                <button
                  type="button"
                  className="fp-hud-btn fp-hud-btn--secondary"
                  onClick={openMain}
                >
                  <span>核对详情</span>
                </button>
                <button
                  type="button"
                  className="fp-hud-btn fp-hud-btn--danger"
                  onClick={() => dispatchHudCommand('reject')}
                >
                  <StopSolidIcon size={10} />
                  <span>终止</span>
                </button>
              </>
            ) : (
              <>
                {isPaused ? (
                  <button
                    type="button"
                    className="fp-hud-btn fp-hud-btn--primary"
                    onClick={() => dispatchHudCommand('resume')}
                  >
                    <PlaySolidIcon size={10} />
                    <span>继续</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    className="fp-hud-btn fp-hud-btn--secondary"
                    onClick={() => dispatchHudCommand('pause')}
                  >
                    <PauseIcon size={11} />
                    <span>暂停</span>
                  </button>
                )}
                <button
                  type="button"
                  className="fp-hud-btn fp-hud-btn--secondary"
                  disabled={live.status === 'takeover'}
                  onClick={() => dispatchHudCommand('takeover')}
                >
                  <HandIcon size={12} />
                  <span>人工接管</span>
                </button>
                <button
                  type="button"
                  className="fp-hud-btn fp-hud-btn--danger"
                  onClick={() => dispatchHudCommand('stop')}
                >
                  <StopSolidIcon size={10} />
                  <span>终止运行</span>
                </button>
              </>
            )}
          </div>
        </>
      ) : (
        <>
          <div className="fp-hud-idle-hint">
            {live?.status === 'completed'
              ? `上次「${live.workflowName}」已完成`
              : live?.status === 'failed'
                ? `上次「${live.workflowName}」存在失败节点`
                : '选择常用工作流一键启动，运行中可随时暂停或接管'}
          </div>
          <div className="fp-hud-idle-bar">
            <select
              className="fp-hud-select"
              value={pickedWorkflowId}
              onChange={(e) => setPickedWorkflowId(e.target.value)}
              aria-label="选择要运行的工作流"
            >
              {workflows.map((wf) => (
                <option key={wf.id} value={wf.id}>
                  {wf.name} ({wf.stepCount} 节点)
                </option>
              ))}
            </select>
            <button
              type="button"
              className="fp-hud-btn fp-hud-btn--primary"
              disabled={!pickedWorkflowId}
              onClick={() => {
                if (pickedWorkflowId) {
                  dispatchHudCommand('run-workflow', { workflowId: pickedWorkflowId })
                }
              }}
            >
              <PlaySolidIcon size={10} />
              <span>运行</span>
            </button>
          </div>
        </>
      )}
    </div>
  )
}

syncHudTheme()
const mountEl = document.getElementById('floating-root')
if (mountEl) {
  createRoot(mountEl).render(<FloatingHudApp />)
}
