/**
 * Native macOS Dynamic Island (`ui/floating.html` -> `ui/dist/floating.{js,css}`).
 *
 * Edge-to-edge inside native `FloatingContainerView` (`10px` radius, zero double borders):
 *   1. `compact` (always ultra-crisp single-line pill + quiet `×` close button):
 *        - 0 active sessions (idle):       252 × 40  (`● 空闲 · ⌥⇧I 发指令 [⌄] [×]`)
 *        - 1 active/attention session:     340 × 42  (`[ring] <Title> · <step> [1/4] [⌄] [×]`)
 *        - 2+ concurrent running sessions: 360 × 44  (`[ring] N 个任务运行中 · <top session> [dots] [⌄] [×]`)
 *   2. `peek` (auto on Timeline delta):    350 × 86  (10s auto-shrink, pauses on hover, 1-click jump, `×` close)
 *   3. `expanded` (Linear/Raycast panel):  380 × 420 (all concurrent running pinned at top + flat hairline list + in-bounds Model & Workspace pickers + `×` close)
 */
import 'dsh-app-center-ui/styles.css'
import React, { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { CloseIcon, UiBadge, UiButton, UiEmptyState, UiSegmented, type DuiModelSelection } from 'dsh-app-center-ui'
import {
  CollapseIcon,
  ExpandIcon,
  ExternalOpenIcon,
  GripDotsIcon,
  RefreshIcon,
} from './components/Icons'
import { ProgressRing } from './components/ProgressRing'
import { QuickComposer } from './components/QuickComposer'
import { SessionRow } from './components/SessionRow'
import {
  aggregateSummary,
  computePeekRemainingMs,
  createIslandState,
  filterSessions,
  formatSessionStepSummary,
  getActiveGlanceSessions,
  getIslandDimensions,
  islandReducer,
} from './island-state'
import {
  SETTINGS_STORAGE_KEY,
  initThemeSync,
  loadSettings,
  saveSettings,
} from './settings'
import type { ComposerTarget, IslandMode, LiveSession, PeekNotice } from './types'
import { useLiveSessions } from './use-live-sessions'

type ExpandedTab = 'active' | 'visible'
type DockPosition = 'top-center' | 'top-right' | 'bottom-right'

function applyDockPosition(dock: DockPosition, width: number, height: number): void {
  const setPos = window.dshFloating?.setPosition
  if (typeof setPos !== 'function' || typeof window.screen === 'undefined') return
  const scr = window.screen as Screen & { availLeft?: number; availTop?: number }
  const left = typeof scr.availLeft === 'number' ? scr.availLeft : 0
  const top = typeof scr.availTop === 'number' ? scr.availTop : 0
  const availW = scr.availWidth || 1440
  const availH = scr.availHeight || 900
  const margin = 18

  let x = left + Math.round((availW - width) / 2)
  let y = top + margin
  if (dock === 'top-right') {
    x = left + Math.max(margin, availW - width - margin)
    y = top + margin
  } else if (dock === 'bottom-right') {
    x = left + Math.max(margin, availW - width - margin)
    y = top + Math.max(margin, availH - height - margin)
  }
  try {
    setPos(x, y)
  } catch {
    // ignore
  }
}

function requestFloatingResize(width: number, height: number): void {
  try {
    window.dshFloating?.resize?.(width, height)
  } catch {
    // ignore
  }
  void window.DSHApp?.floating?.resize?.(width, height, { animate: true }).catch(() => {})
}

function closeFloatingWindow(e?: React.MouseEvent): void {
  e?.stopPropagation()
  try {
    window.dshFloating?.close?.()
  } catch {
    // ignore
  }
  void window.DSHApp?.floating?.close?.().catch(() => {})
}

function startWindowDrag(e: React.PointerEvent): void {
  if (e.button !== 0) return
  e.stopPropagation()
  try {
    window.dshFloating?.startDrag?.()
  } catch {
    // ignore
  }
}

function openDshSession(sessionId: string): void {
  if (!sessionId) return
  void window.DSHApp?.dsh?.openSession?.(sessionId).catch(() => {})
}

export function FloatingIslandApp() {
  const initialSettings = useMemo(() => loadSettings(), [])
  const [tab, setTab] = useState<ExpandedTab>(
    initialSettings.filter === 'visible' ? 'visible' : 'active',
  )
  const [onlyActiveSessions, setOnlyActiveSessions] = useState(false)
  const [dockPosition, setDockPosition] = useState<DockPosition>('top-center')
  const [selectedModel, setSelectedModel] = useState<DuiModelSelection | null>(
    initialSettings.selectedModel,
  )
  const [selectedWorkspace, setSelectedWorkspace] = useState<string | null>(
    initialSettings.selectedWorkspace,
  )
  const [state, dispatch] = useReducer(islandReducer, undefined, () =>
    createIslandState({
      autoCollapseMs: initialSettings.autoCollapseMs,
      mode: 'compact',
      nowMs: Date.now(),
    }),
  )
  const [expandedRowIds, setExpandedRowIds] = useState<Set<string>>(() => new Set())
  const [composerTarget, setComposerTarget] = useState<ComposerTarget>({ kind: 'new' })
  const [nowTick, setNowTick] = useState(() => Date.now())

  const stateRef = useRef(state)
  stateRef.current = state

  const handleDelta = useCallback((notice: PeekNotice) => {
    dispatch({ type: 'DELTA_DETECTED', notice, nowMs: Date.now() })
  }, [])

  const { snapshot, loading, refreshing, error, refresh } = useLiveSessions({
    includeHidden: false,
    onDelta: handleDelta,
  })

  const snapshotRef = useRef(snapshot)
  snapshotRef.current = snapshot

  // Reset stale follow-up target cleanly if the targeted session no longer exists
  useEffect(() => {
    if (composerTarget.kind !== 'session') return
    if (snapshot.sessions.length === 0) return
    if (!snapshot.sessions.some((s) => s.id === composerTarget.sessionId)) {
      setComposerTarget({ kind: 'new' })
    }
  }, [composerTarget, snapshot.sessions])

  const activeSessions = useMemo(
    () => getActiveGlanceSessions(snapshot.sessions),
    [snapshot.sessions],
  )

  const activeSummary = useMemo(
    () => aggregateSummary(activeSessions),
    [activeSessions],
  )

  const recentVisibleSessions = useMemo(
    () => filterSessions(snapshot.sessions, 'visible'),
    [snapshot.sessions],
  )

  const effectiveWorkspace = useMemo(() => {
    if (selectedWorkspace) return selectedWorkspace
    if (activeSessions[0]?.cwd) return activeSessions[0].cwd
    if (snapshot.recentWorkspaces[0]?.path) return snapshot.recentWorkspaces[0].path
    return null
  }, [activeSessions, selectedWorkspace, snapshot.recentWorkspaces])

  // Resize native floating window cleanly whenever mode or active count tier changes
  const targetDims = useMemo(
    () => getIslandDimensions(state.mode, activeSessions.length),
    [state.mode, activeSessions.length],
  )
  const lastDimsRef = useRef<{ width: number; height: number } | null>(null)
  useEffect(() => {
    const prev = lastDimsRef.current
    if (prev && prev.width === targetDims.width && prev.height === targetDims.height) return
    lastDimsRef.current = targetDims
    requestFloatingResize(targetDims.width, targetDims.height)
  }, [targetDims])

  // Drive peek countdown & 10s auto-collapse (pauses on hover with zero wasted re-renders)
  useEffect(() => {
    if (state.mode !== 'peek' || state.hovered) return undefined
    setNowTick(Date.now())
    const timer = window.setInterval(() => {
      const now = Date.now()
      setNowTick(now)
      dispatch({ type: 'TICK', nowMs: now })
    }, 100)
    return () => window.clearInterval(timer)
  }, [state.mode, state.hovered])

  // Cross-window localStorage settings sync + DSHApp.settings wiring (`autoCollapseSec`, `dockPosition`, `onlyActiveSessions`)
  useEffect(() => {
    let alive = true
    let unsubSettings: (() => void) | undefined

    const applyHostSettings = (raw: Record<string, unknown> | undefined, reposition: boolean) => {
      if (!raw || typeof raw !== 'object') return
      if (typeof raw.autoCollapseSec === 'number' && Number.isFinite(raw.autoCollapseSec)) {
        const ms = Math.max(3, Math.min(60, Math.round(raw.autoCollapseSec))) * 1000
        dispatch({ type: 'SET_AUTO_COLLAPSE_MS', ms, nowMs: Date.now() })
        saveSettings({ autoCollapseMs: ms })
      }
      if (
        raw.dockPosition === 'top-center' ||
        raw.dockPosition === 'top-right' ||
        raw.dockPosition === 'bottom-right'
      ) {
        setDockPosition(raw.dockPosition)
        if (reposition) {
          const dims = lastDimsRef.current ?? getIslandDimensions(stateRef.current.mode, 0)
          applyDockPosition(raw.dockPosition, dims.width, dims.height)
        }
      }
      if (typeof raw.onlyActiveSessions === 'boolean') {
        setOnlyActiveSessions(raw.onlyActiveSessions)
        if (raw.onlyActiveSessions) {
          setTab('active')
          saveSettings({ filter: 'active' })
        }
      }
    }

    void (async () => {
      try {
        const raw = await window.DSHApp?.settings?.get?.()
        if (alive && raw) {
          applyHostSettings(raw, false)
        }
      } catch {
        // ignore outside Bridge
      }
    })()

    if (typeof window.DSHApp?.settings?.onChange === 'function') {
      try {
        unsubSettings = window.DSHApp.settings.onChange((values, meta) => {
          const dockChanged = Array.isArray(meta?.changedKeys) && meta.changedKeys.includes('dockPosition')
          applyHostSettings(values, dockChanged)
        })
      } catch {
        // ignore
      }
    }

    const onStorage = (ev: StorageEvent) => {
      if (ev.key !== SETTINGS_STORAGE_KEY) return
      const next = loadSettings()
      dispatch({ type: 'SET_AUTO_COLLAPSE_MS', ms: next.autoCollapseMs, nowMs: Date.now() })
      setSelectedModel(next.selectedModel)
      setSelectedWorkspace(next.selectedWorkspace)
    }
    window.addEventListener('storage', onStorage)
    return () => {
      alive = false
      unsubSettings?.()
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  // Release stuck `hovered` state when a borderless NSPanel loses focus or cursor leaves window rapidly
  useEffect(() => {
    const releaseHover = () => {
      if (stateRef.current.hovered) {
        dispatch({ type: 'POINTER_LEAVE', nowMs: Date.now() })
      }
    }
    window.addEventListener('blur', releaseHover)
    document.addEventListener('mouseleave', releaseHover)
    return () => {
      window.removeEventListener('blur', releaseHover)
      document.removeEventListener('mouseleave', releaseHover)
    }
  }, [])

  // Escape collapses expanded/peek -> compact, and closes floating window when already compact
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.preventDefault()
      if (stateRef.current.mode !== 'compact') {
        dispatch({ type: 'COLLAPSE', nowMs: Date.now() })
      } else {
        closeFloatingWindow()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  // Register exposed APP capabilities (`getProgressSummary` & `showIsland`)
  useEffect(() => {
    const reg = window.DSHApp?.capabilities?.registerHandler
    if (!reg) return undefined

    const offSummary = reg('getProgressSummary', async (rawInput: unknown) => {
      const input = (rawInput && typeof rawInput === 'object' ? rawInput : {}) as {
        includeHidden?: boolean
      }
      const cur = snapshotRef.current
      const list = input.includeHidden ? cur.sessions : cur.sessions.filter((s) => !s.hidden)
      const agg = aggregateSummary(list)
      return {
        updatedAt: cur.updatedAt,
        mode: stateRef.current.mode,
        totalSessions: agg.totalSessions,
        runningCount: agg.runningCount,
        attentionCount: agg.attentionCount,
        totalTasks: agg.totalTasks,
        doneTasks: agg.doneTasks,
        activeTasks: agg.activeTasks,
        progressRatio: agg.progressRatio,
        ...(stateRef.current.peekNotice?.headline
          ? { latestHeadline: stateRef.current.peekNotice.headline }
          : cur.summary.latestUpdate?.text
            ? { latestHeadline: cur.summary.latestUpdate.text }
            : {}),
      }
    })

    const offShow = reg('showIsland', async (rawInput: unknown) => {
      const input = (rawInput && typeof rawInput === 'object' ? rawInput : {}) as {
        mode?: IslandMode
        sessionId?: string
      }
      const targetMode: IslandMode =
        input.mode === 'compact' || input.mode === 'peek' || input.mode === 'expanded'
          ? input.mode
          : 'expanded'
      dispatch({
        type: 'SHOW_ISLAND_ACTION',
        mode: targetMode,
        sessionId: input.sessionId || null,
        nowMs: Date.now(),
      })
      if (input.sessionId) {
        setExpandedRowIds((prev) => new Set(prev).add(input.sessionId!))
      }
      return {
        shown: true,
        mode: targetMode,
        ...(input.sessionId ? { sessionId: input.sessionId } : {}),
      }
    })

    return () => {
      offSummary?.()
      offShow?.()
    }
  }, [])

  const handleModelChange = useCallback((next: DuiModelSelection) => {
    setSelectedModel(next)
    saveSettings({ selectedModel: next })
  }, [])

  const handleWorkspaceChange = useCallback((nextPath: string) => {
    setSelectedWorkspace(nextPath)
    saveSettings({ selectedWorkspace: nextPath })
  }, [])

  const handleToggleRowExpand = useCallback((sessionId: string) => {
    setExpandedRowIds((prev) => {
      const next = new Set(prev)
      if (next.has(sessionId)) next.delete(sessionId)
      else next.add(sessionId)
      return next
    })
  }, [])

  const handleSteerSession = useCallback((session: LiveSession) => {
    dispatch({ type: 'SELECT_SESSION', sessionId: session.id })
    setComposerTarget({
      kind: 'session',
      sessionId: session.id,
      sessionTitle: session.title,
      mode: 'steer',
    })
  }, [])

  const handleInspectPeek = useCallback(() => {
    const sid = state.peekNotice?.sessionId ?? null
    dispatch({ type: 'OPEN_EXPANDED', sessionId: sid, nowMs: Date.now() })
    if (sid) {
      setExpandedRowIds((prev) => new Set(prev).add(sid))
    }
  }, [state.peekNotice])

  const summary = snapshot.summary
  const peekRemainingMs = computePeekRemainingMs(state, nowTick)
  const peekRatio =
    state.autoCollapseMs > 0 ? Math.max(0, Math.min(1, peekRemainingMs / state.autoCollapseMs)) : 0
  const peekSecLeft = Math.ceil(peekRemainingMs / 1000)

  const effectiveTab: ExpandedTab = onlyActiveSessions ? 'active' : tab
  const expandedList = effectiveTab === 'active' ? activeSessions : recentVisibleSessions

  return (
    <div
      className="li-island-frame dui-root"
      data-mode={state.mode}
      data-dock={dockPosition}
      onMouseEnter={() => dispatch({ type: 'POINTER_ENTER', nowMs: Date.now() })}
      onMouseLeave={() => dispatch({ type: 'POINTER_LEAVE', nowMs: Date.now() })}
    >
      {/* ===================== STATE 1: COMPACT SINGLE-LINE PILL ===================== */}
      {state.mode === 'compact' && activeSessions.length === 0 && (
        /* 0 active (Idle): 252 × 40 */
        <div className="li-compact-single">
          <button
            type="button"
            className="li-grip"
            aria-label="拖拽悬浮窗位置"
            title="按住拖拽"
            onPointerDown={startWindowDrag}
          >
            <GripDotsIcon size={12} />
          </button>
          <button
            type="button"
            className="li-compact-btn"
            onClick={() => dispatch({ type: 'OPEN_EXPANDED', nowMs: Date.now() })}
            title="点击展开或发起 DSH 主会话"
          >
            <span className="li-idle-dot" aria-hidden="true" />
            <span className="li-compact-idle-text">空闲 · ⌥⇧I 发指令</span>
          </button>
          <div className="li-compact-controls">
            <button
              type="button"
              className="li-icon-sm"
              aria-label="展开面板与快捷指令"
              title="展开面板"
              onClick={() => dispatch({ type: 'OPEN_EXPANDED', nowMs: Date.now() })}
            >
              <ExpandIcon size={12} />
            </button>
            <button
              type="button"
              className="li-close-btn"
              aria-label="关闭悬浮窗"
              title="关闭悬浮窗 (Esc)"
              onClick={closeFloatingWindow}
            >
              <CloseIcon size={11} />
            </button>
          </div>
        </div>
      )}

      {state.mode === 'compact' && activeSessions.length === 1 && (() => {
        /* 1 active/attention session: 340 × 42 */
        const s = activeSessions[0]
        const step = formatSessionStepSummary(s)
        const hasTasks = s.taskStats.total > 0
        return (
          <div className="li-compact-single">
            <button
              type="button"
              className="li-grip"
              aria-label="拖拽悬浮窗位置"
              title="按住拖拽"
              onPointerDown={startWindowDrag}
            >
              <GripDotsIcon size={12} />
            </button>
            <button
              type="button"
              className="li-compact-btn"
              onClick={() => openDshSession(s.id)}
              title={`点击前往 DSH 会话：${s.title}`}
            >
              <ProgressRing
                ratio={s.taskStats.progressRatio}
                hasTasks={hasTasks}
                running={s.running}
                attention={s.needsAttention}
                size={18}
                strokeWidth={2.2}
              />
              <span className="li-compact-title">{s.title}</span>
              <span className="li-compact-sep" aria-hidden="true">·</span>
              <span className="li-compact-step">{step}</span>
              {s.needsAttention ? (
                <UiBadge tone="warning" size="sm">待你确认</UiBadge>
              ) : hasTasks ? (
                <span className="li-compact-ratio dui-num">
                  {s.taskStats.done}/{s.taskStats.total}
                </span>
              ) : null}
            </button>
            <div className="li-compact-controls">
              <button
                type="button"
                className="li-icon-sm"
                aria-label="展开面板与快捷指令"
                title="展开面板"
                onClick={() => dispatch({ type: 'OPEN_EXPANDED', nowMs: Date.now() })}
              >
                <ExpandIcon size={12} />
              </button>
              <button
                type="button"
                className="li-close-btn"
                aria-label="关闭悬浮窗"
                title="关闭悬浮窗"
                onClick={closeFloatingWindow}
              >
                <CloseIcon size={11} />
              </button>
            </div>
          </div>
        )
      })()}

      {state.mode === 'compact' && activeSessions.length >= 2 && (() => {
        /* 2+ concurrent running sessions: 360 × 44 ultra-crisp single-line pill + status dots */
        const lead = activeSessions[0] // attention-first, then latest updated running
        const leadStep = formatSessionStepSummary(lead)
        const dots = activeSessions.slice(0, 5)
        return (
          <div className="li-compact-single">
            <button
              type="button"
              className="li-grip"
              aria-label="拖拽悬浮窗位置"
              title="按住拖拽"
              onPointerDown={startWindowDrag}
            >
              <GripDotsIcon size={12} />
            </button>
            <button
              type="button"
              className="li-compact-btn"
              onClick={() => {
                setTab('active')
                dispatch({ type: 'OPEN_EXPANDED', nowMs: Date.now() })
              }}
              title={`${activeSessions.length} 个任务并行运行中 · 点击展开查看全部`}
            >
              <ProgressRing
                ratio={activeSummary.progressRatio}
                hasTasks={activeSummary.totalTasks > 0}
                running
                attention={activeSummary.attentionCount > 0}
                size={18}
                strokeWidth={2.2}
              />
              <span className="li-compact-count dui-num">
                {activeSessions.length} 个任务运行中
              </span>
              <span className="li-compact-sep" aria-hidden="true">·</span>
              <span className="li-compact-step">
                {lead.title}
                {leadStep ? ` · ${leadStep}` : ''}
              </span>
              <span className="li-multi-dots" aria-hidden="true">
                {dots.map((s) => (
                  <span
                    key={s.id}
                    className="li-status-dot"
                    data-tone={s.needsAttention ? 'warn' : 'accent'}
                  />
                ))}
              </span>
            </button>
            <div className="li-compact-controls">
              <button
                type="button"
                className="li-icon-sm"
                aria-label="展开查看全部并行任务"
                title="展开面板"
                onClick={() => {
                  setTab('active')
                  dispatch({ type: 'OPEN_EXPANDED', nowMs: Date.now() })
                }}
              >
                <ExpandIcon size={12} />
              </button>
              <button
                type="button"
                className="li-close-btn"
                aria-label="关闭悬浮窗"
                title="关闭悬浮窗"
                onClick={closeFloatingWindow}
              >
                <CloseIcon size={11} />
              </button>
            </div>
          </div>
        )
      })()}

      {/* ===================== STATE 2: AUTO-PEEK TOAST (350 × 86) ===================== */}
      {state.mode === 'peek' && (
        <div className="li-peek">
          <div className="li-peek-head">
            <button
              type="button"
              className="li-grip"
              aria-label="拖拽悬浮窗位置"
              onPointerDown={startWindowDrag}
            >
              <GripDotsIcon size={11} />
            </button>
            <ProgressRing
              ratio={state.peekNotice?.progressRatio ?? summary.progressRatio}
              hasTasks={(state.peekNotice?.totalTasks ?? summary.totalTasks) > 0}
              running={state.peekNotice?.kind !== 'session-done'}
              attention={state.peekNotice?.kind === 'attention'}
              done={state.peekNotice?.kind === 'session-done' || state.peekNotice?.kind === 'task-done'}
              size={16}
              strokeWidth={2.2}
            />
            <span className="li-peek-title" title={state.peekNotice?.sessionTitle || 'DSH 动态'}>
              {state.peekNotice?.sessionTitle || 'DSH 动态'}
            </span>
            {state.peekNotice && (
              <UiBadge
                size="sm"
                tone={
                  state.peekNotice.kind === 'attention'
                    ? 'warning'
                    : state.peekNotice.kind === 'task-done' || state.peekNotice.kind === 'session-done'
                      ? 'success'
                      : 'accent'
                }
              >
                {state.peekNotice.badge}
              </UiBadge>
            )}
            {(state.peekNotice?.totalTasks ?? 0) > 0 && (
              <span className="li-peek-count dui-num">
                {state.peekNotice!.doneTasks}/{state.peekNotice!.totalTasks}
              </span>
            )}
            <button
              type="button"
              className="li-icon-xs"
              aria-label="收起为胶囊"
              title="收起 (Esc)"
              onClick={() => dispatch({ type: 'COLLAPSE', nowMs: Date.now() })}
            >
              <CollapseIcon size={11} />
            </button>
            <button
              type="button"
              className="li-close-btn li-close-btn-xs"
              aria-label="关闭悬浮窗"
              title="关闭悬浮窗"
              onClick={closeFloatingWindow}
            >
              <CloseIcon size={10} />
            </button>
          </div>

          <div className="li-peek-bottom">
            <span className="li-peek-step" title={state.peekNotice?.headline || ''}>
              {state.peekNotice?.headline || '任务进度已更新'}
            </span>
            <div className="li-peek-actions">
              <span className="li-peek-timer dui-num">
                {state.hovered ? '已暂停' : `${peekSecLeft}s`}
              </span>
              <UiButton variant="ghost" size="xs" onClick={handleInspectPeek}>
                详情
              </UiButton>
              {state.peekNotice?.sessionId && (
                <UiButton
                  variant="primary"
                  size="xs"
                  iconRight={<ExternalOpenIcon size={10} />}
                  onClick={() => openDshSession(state.peekNotice!.sessionId)}
                >
                  前往 DSH
                </UiButton>
              )}
            </div>
          </div>

          <div className="li-countdown-track" aria-hidden="true">
            <span
              className="li-countdown-fill"
              data-paused={state.hovered ? 'true' : undefined}
              style={{ transform: `scaleX(${peekRatio})` }}
            />
          </div>
        </div>
      )}

      {/* ===================== STATE 3: COMPACT EXPANDED POPOVER (380 × 420) ===================== */}
      {state.mode === 'expanded' && (
        <div className="li-expanded">
          {/* Quiet 36px hairline header */}
          <header className="li-exp-head">
            <div className="li-exp-head-left">
              <button
                type="button"
                className="li-grip"
                aria-label="拖拽悬浮窗位置"
                title="按住拖拽"
                onPointerDown={startWindowDrag}
              >
                <GripDotsIcon size={12} />
              </button>
              <span className="li-exp-stat dui-num">
                <span className="li-live-dot" data-active={activeSessions.length > 0 ? 'true' : undefined} />
                运行中 {activeSessions.length}
              </span>
              {activeSummary.attentionCount > 0 && (
                <UiBadge tone="warning" size="sm">
                  待你确认 {activeSummary.attentionCount}
                </UiBadge>
              )}
            </div>

            <div className="li-exp-head-right">
              {!onlyActiveSessions && (
                <UiSegmented
                  size="sm"
                  className="li-exp-segmented"
                  ariaLabel="会话范围"
                  value={effectiveTab}
                  onChange={(id) => {
                    const next = id === 'visible' ? 'visible' : 'active'
                    setTab(next)
                    saveSettings({ filter: next })
                  }}
                  items={[
                    { id: 'active', label: '运行中' },
                    { id: 'visible', label: '最近' },
                  ]}
                />
              )}

              <button
                type="button"
                className="li-icon-sm"
                aria-label="刷新会话进度"
                title="刷新"
                disabled={refreshing}
                onClick={() => void refresh(true)}
              >
                <RefreshIcon size={12} className={refreshing ? 'li-spin' : undefined} />
              </button>
              <button
                type="button"
                className="li-icon-sm"
                aria-label="收起为胶囊"
                title="收起 (Esc)"
                onClick={() => dispatch({ type: 'COLLAPSE', nowMs: Date.now() })}
              >
                <CollapseIcon size={12} />
              </button>
              <button
                type="button"
                className="li-close-btn"
                aria-label="关闭悬浮窗"
                title="关闭悬浮窗"
                onClick={closeFloatingWindow}
              >
                <CloseIcon size={11} />
              </button>
            </div>
          </header>

          {/* Flat hairline-divided session list (concurrent running sessions pinned at top) */}
          <div className="li-exp-list">
            {loading && expandedList.length === 0 ? (
              <div className="li-empty">正在同步 DSH 会话…</div>
            ) : error && expandedList.length === 0 ? (
              <UiEmptyState
                compact
                title="会话同步失败"
                description={error}
                action={
                  <UiButton
                    variant="secondary"
                    size="xs"
                    loading={refreshing}
                    onClick={() => void refresh(true)}
                  >
                    {refreshing ? '重试中…' : '重新同步'}
                  </UiButton>
                }
              />
            ) : expandedList.length === 0 ? (
              <UiEmptyState
                compact
                title={effectiveTab === 'active' ? '当前无运行中的会话' : '暂无最近会话'}
                description="在下方直接输入指令即可发起新的 DSH 主会话。"
                action={
                  effectiveTab === 'active' && !onlyActiveSessions && recentVisibleSessions.length > 0 ? (
                    <UiButton
                      variant="ghost"
                      size="xs"
                      onClick={() => {
                        setTab('visible')
                        saveSettings({ filter: 'visible' })
                      }}
                    >
                      查看最近会话 ({recentVisibleSessions.length})
                    </UiButton>
                  ) : undefined
                }
              />
            ) : (
              expandedList.map((session) => (
                <SessionRow
                  key={session.id}
                  session={session}
                  targeted={
                    composerTarget.kind === 'session' && composerTarget.sessionId === session.id
                  }
                  expanded={expandedRowIds.has(session.id)}
                  onToggleExpand={handleToggleRowExpand}
                  onOpenInDsh={openDshSession}
                  onSteerSession={handleSteerSession}
                />
              ))
            )}
          </div>

          {/* Flat bottom QuickComposer with In-Bounds Model & Workspace Pickers */}
          <div className="li-exp-composer">
            <QuickComposer
              target={composerTarget}
              sessions={snapshot.sessions}
              workspaces={snapshot.recentWorkspaces}
              selectedWorkspace={effectiveWorkspace}
              selectedModel={selectedModel}
              onWorkspaceChange={handleWorkspaceChange}
              onModelChange={handleModelChange}
              onTargetChange={setComposerTarget}
              onDispatched={(info) => {
                if (info.action === 'delegate') {
                  setTab('active')
                }
                void refresh(true)
                window.setTimeout(() => {
                  void refresh(false)
                }, 650)
              }}
              autoFocus={activeSessions.length === 0}
            />
          </div>
        </div>
      )}
    </div>
  )
}

const mountEl = typeof document !== 'undefined' ? document.getElementById('floating-root') : null
if (mountEl) {
  initThemeSync()
  createRoot(mountEl).render(<FloatingIslandApp />)
}
