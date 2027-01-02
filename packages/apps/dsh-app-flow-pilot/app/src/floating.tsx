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
import 'dsh-app-center-ui/styles.css'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { UiSelect, type UiSelectOption } from 'dsh-app-center-ui'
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
  const sendViaBusAndDisk = () => {
    // Share ONE deterministic command id across BroadcastChannel, localStorage, and disk
    // so main.tsx (`lastHudCmdRef`) deduplicates reliably with zero duplicate triggers!
    const cmd = sendFloatingCommand(action, extra)
    const sys = window.DSHApp?.system
    if (sys?.writeFile) {
      void sys
        .writeFile({
          path: 'data/hud-cmd.json',
          content: JSON.stringify(cmd),
          encoding: 'utf8',
        })
        .catch(() => {})
    }
  }

  // For `run-workflow`, invoke our own `runWorkflow` capability directly over Bridge WS
  // as the SINGLE primary path so we never double/triple-launch the workflow & burn PTC sessions.
  // Only fall back to bus + disk if Bridge capability invocation is unavailable or rejects.
  if (action === 'run-workflow' && extra?.workflowId && window.DSHApp?.capabilities?.invoke) {
    void window.DSHApp.capabilities
      .invoke('flow-pilot', 'runWorkflow', { workflowId: extra.workflowId, autoRun: true }, { autoWake: true })
      .then((res) => {
        if (!res || res.ok === false) {
          sendViaBusAndDisk()
        }
      })
      .catch(() => {
        sendViaBusAndDisk()
      })
    return
  }

  sendViaBusAndDisk()
}

function FloatingHudApp() {
  const [live, setLive] = useState<LiveRunSnapshot | null>(() => readLiveRunSnapshotSync())
  const [workflows, setWorkflows] = useState<WorkflowQuickSummary[]>(() => readWorkflowsSummarySync())
  const [pickedWorkflowId, setPickedWorkflowId] = useState<string>(() => readWorkflowsSummarySync()[0]?.id || '')

  const isActiveRun = Boolean(
    live &&
      (live.status === 'running' ||
        live.status === 'paused' ||
        live.status === 'takeover' ||
        live.status === 'awaiting_confirm'),
  )

  const syncFromDisk = useCallback(async () => {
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
  }, [])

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

    // Sync once on mount + on window focus/visibility restore (ZERO idle polling!)
    void syncFromDisk()

    const onFocusOrVisible = () => {
      if (document.visibilityState === 'hidden') return
      void syncFromDisk()
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeHud()
    }
    window.addEventListener('focus', onFocusOrVisible)
    document.addEventListener('visibilitychange', onFocusOrVisible)
    window.addEventListener('keydown', onKey)

    return () => {
      unsub()
      window.removeEventListener('focus', onFocusOrVisible)
      document.removeEventListener('visibilitychange', onFocusOrVisible)
      window.removeEventListener('keydown', onKey)
    }
  }, [syncFromDisk])

  // Gentle cross-process disk fallback ONLY while a workflow run is actively in progress
  useEffect(() => {
    if (!isActiveRun) return undefined
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'hidden') return
      void readLiveRunSnapshotDisk().then((diskLive) => {
        if (diskLive) {
          setLive((prev) => (!prev || diskLive.updatedAt >= prev.updatedAt ? diskLive : prev))
        }
      })
    }, 2500)
    return () => window.clearInterval(timer)
  }, [isActiveRun])

  const openMain = useCallback(() => {
    dispatchHudCommand('focus-main')
    if (window.DSHApp?.openAppCenter) {
      void window.DSHApp.openAppCenter({ view: 'app' }).catch(() => {})
    }
  }, [])

  const workflowOptions = useMemo<UiSelectOption[]>(
    () =>
      workflows.map((wf) => ({
        value: wf.id,
        label: `${wf.name} (${wf.stepCount} 步)`,
      })),
    [workflows],
  )

  const isConfirm = live?.status === 'awaiting_confirm'
  const isPaused = live?.status === 'paused' || live?.status === 'takeover'
  const progressPct = Math.round((live?.progressRatio ?? 0) * 100)

  return (
    <div
      className={`fp-hud dui-root ${isConfirm ? 'is-confirm' : ''} ${isActiveRun ? 'is-active' : ''}`}
      onMouseDown={(e) => {
        const el = e.target as HTMLElement | null
        if (el?.closest('button, input, textarea, [role="combobox"], [role="listbox"], .dui-ui-select')) {
          return
        }
        try {
          window.dshFloating?.startDrag?.()
        } catch {
          // ignore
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
                ? `上次「${live.workflowName}」存在失败步骤`
                : '选择常用流程一键启动，运行中可随时暂停或接管'}
          </div>
          <div className="fp-hud-idle-bar">
            <UiSelect
              className="fp-hud-select-wrap"
              fullWidth
              size="sm"
              ariaLabel="选择要运行的流程"
              placeholder="选择要运行的流程"
              value={pickedWorkflowId}
              options={workflowOptions}
              onChange={setPickedWorkflowId}
            />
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
