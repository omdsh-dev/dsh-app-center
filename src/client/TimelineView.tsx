/**
 * Frameless Editorial Stream Timeline View (`TimelineView.tsx`):
 * - Subscribes live to `ctx.sessions` projection `'timeline'`
 *   (`binding(sessionId)?.session.projections.faceOf('timeline')` + `sessions.list` snapshot)
 *   with Host RPC `fallbackTimeline` from `getCreationPromptStatus`.
 * - Renders clean borderless vertical step rows (done check circle / active
 *   soft-accent tint row / pending circle), nested stage groups, and parallel
 *   lanes — ZERO double-nested grey boxes or giant retro empty frames.
 * - While `running && no tasks yet`, renders a compact inline working pill.
 */
import React, { useCallback, useMemo, useState, useSyncExternalStore } from 'react'
import {
  BranchIcon,
  CheckIcon,
  ChevronRightIcon,
  QuietSpinner,
} from './icons'
import { formatText } from './locale'
import { getClientService } from './rpc'
import type {
  DshClientContext,
  TimelineTask,
  TimelineTaskStatus,
  TimelineTree,
  TimelineView as SharedTimelineView,
  TranslateFn,
} from './types'

const VALID_STATUSES = new Set<string>(['pending', 'active', 'paused', 'blocked', 'done', 'retired'])
const PROGRESS_PARTS = ['done', 'active', 'pending', 'blocked'] as const

interface ProgressParts {
  done: number
  active: number
  pending: number
  blocked: number
}

interface MeasuredNode {
  progress: number
  status: TimelineTaskStatus
  remaining: number | null
  parts: ProgressParts
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v)
}

function asStatus(v: unknown): TimelineTaskStatus {
  return typeof v === 'string' && VALID_STATUSES.has(v) ? (v as TimelineTaskStatus) : 'pending'
}

function asDone(v: unknown): [number, number] {
  if (
    Array.isArray(v)
    && v.length === 2
    && typeof v[0] === 'number'
    && Number.isFinite(v[0])
    && v[0] >= 0
    && typeof v[1] === 'number'
    && Number.isFinite(v[1])
    && v[1] > 0
  ) {
    return [v[0], v[1]]
  }
  return [0, 1]
}

function parseTimelinePayload(raw: unknown): SharedTimelineView | null {
  if (!isRecord(raw) || !Array.isArray(raw.trees)) return null
  const trees: TimelineTree[] = []
  for (const rawTree of raw.trees) {
    if (!isRecord(rawTree) || typeof rawTree.id !== 'string') continue
    const tasks: TimelineTask[] = []
    if (Array.isArray(rawTree.tasks)) {
      for (const rawTask of rawTree.tasks) {
        if (!isRecord(rawTask) || typeof rawTask.id !== 'string' || typeof rawTask.title !== 'string') {
          continue
        }
        tasks.push({
          id: rawTask.id,
          parent: typeof rawTask.parent === 'string' ? rawTask.parent : null,
          title: rawTask.title,
          description: typeof rawTask.description === 'string' ? rawTask.description : '',
          status: asStatus(rawTask.status),
          done: asDone(rawTask.done),
          timeShare: typeof rawTask.timeShare === 'number' && rawTask.timeShare > 0 ? rawTask.timeShare : 1,
          remaining: typeof rawTask.remaining === 'number' && rawTask.remaining >= 0 ? rawTask.remaining : undefined,
          mode: rawTask.mode === 'parallel' ? 'parallel' : 'serial',
          note: typeof rawTask.note === 'string' ? rawTask.note : '',
          details: typeof rawTask.details === 'string' ? rawTask.details : '',
        })
      }
    }
    trees.push({
      id: rawTree.id,
      title: typeof rawTree.title === 'string' ? rawTree.title : undefined,
      tasks,
      createdAt: typeof rawTree.createdAt === 'number' ? rawTree.createdAt : undefined,
    })
  }
  return {
    trees,
    activeTreeId: typeof raw.activeTreeId === 'string' ? raw.activeTreeId : null,
    error: typeof raw.error === 'string' ? raw.error : null,
  }
}

function remainderKey(status: TimelineTaskStatus): 'active' | 'pending' | 'blocked' {
  return status === 'active' || status === 'blocked' ? status : 'pending'
}

/** Weighted progress + 4-segment breakdown mirroring `@deepseek-ai/dsh-timeline`. */
function measureTasks(tasks: readonly TimelineTask[]): Map<string | null, MeasuredNode> {
  const children = new Map<string | null, TimelineTask[]>()
  for (const task of tasks) {
    if (task.status === 'retired') continue
    const list = children.get(task.parent)
    if (list) list.push(task)
    else children.set(task.parent, [task])
  }

  const result = new Map<string | null, MeasuredNode>()
  const visited = new Set<string | null>()

  const visit = (id: string | null, mode: 'serial' | 'parallel'): MeasuredNode | undefined => {
    if (visited.has(id)) return undefined
    visited.add(id)
    const rows = children.get(id)
    if (!rows || rows.length === 0) return undefined

    const values = rows.map((task) => {
      const donePair = task.done ?? [0, 1]
      const childMeasure = visit(task.id, task.mode ?? 'serial')
      if (childMeasure) {
        result.set(task.id, childMeasure)
        return { task, measure: childMeasure }
      }
      const progress = task.status === 'done' ? 1 : Math.min(1, donePair[0] / donePair[1])
      const parts: ProgressParts = { done: progress, active: 0, pending: 0, blocked: 0 }
      parts[remainderKey(task.status)] = 1 - progress
      const leaf: MeasuredNode = {
        progress,
        status: task.status,
        remaining: task.status === 'done' ? 0 : (task.remaining ?? null),
        parts,
      }
      result.set(task.id, leaf)
      return { task, measure: leaf }
    })

    const largest = Math.max(...rows.map((r) => r.timeShare ?? 1))
    const totalWeight = values.reduce((sum, { task }) => sum + (task.timeShare ?? 1) / largest, 0)
    const states = values.map(({ measure }) => measure.status)
    const status: TimelineTaskStatus = states.every((s) => s === 'done')
      ? 'done'
      : states.includes('active')
        ? 'active'
        : states.includes('blocked')
          ? 'blocked'
          : states.includes('paused')
            ? 'paused'
            : 'pending'

    const progress = status === 'done'
      ? 1
      : Math.min(
          0.9999,
          values.reduce(
            (sum, { task, measure }) => sum + ((task.timeShare ?? 1) / largest) * measure.progress,
            0,
          ) / Math.max(0.0001, totalWeight),
        )

    const durations = values.map(({ measure }) => measure.remaining ?? 0)
    const remaining = values.some(({ measure }) => measure.remaining === null)
      ? null
      : mode === 'parallel'
        ? Math.max(...durations)
        : durations.reduce((sum, d) => sum + d, 0)

    const parts: ProgressParts = { done: progress, active: 0, pending: 0, blocked: 0 }
    for (const { task, measure } of values) {
      const share = ((task.timeShare ?? 1) / largest) / Math.max(0.0001, totalWeight)
      for (const key of PROGRESS_PARTS) {
        parts[key] += share * measure.parts[key]
      }
    }
    parts.done = progress
    const rest = parts.active + parts.pending + parts.blocked
    if (rest > 0) {
      for (const k of ['active', 'pending', 'blocked'] as const) {
        parts[k] = (parts[k] / rest) * (1 - progress)
      }
    } else {
      parts[remainderKey(status)] = 1 - progress
    }

    const node: MeasuredNode = { progress, status, remaining, parts }
    result.set(id, node)
    return node
  }

  visit(null, 'serial')
  return result
}

function statusLabelKey(status: TimelineTaskStatus): string {
  switch (status) {
    case 'active': return 'timelineStatusActive'
    case 'done': return 'timelineStatusDone'
    case 'blocked': return 'timelineStatusBlocked'
    case 'paused': return 'timelineStatusPaused'
    case 'retired': return 'timelineStatusRetired'
    default: return 'timelineStatusPending'
  }
}

const NOOP_SUBSCRIBE = () => () => {}
const EMPTY_SNAPSHOT = () => undefined

/** Subscribe live to `ctx.sessions` timeline projection + fallback RPC view. */
function useSessionTimelineProjection(
  ctx: DshClientContext,
  sessionId: string,
  fallbackTimeline?: unknown,
): { view: SharedTimelineView | null; liveRunning: boolean | undefined } {
  const sessions = getClientService<DshClientContext['sessions']>(ctx, 'sessions')
  const list = sessions?.list

  const listSnapshot = useSyncExternalStore(
    useCallback((listener: () => void) => (list ? list.subscribe(listener) : () => {}), [list]),
    useCallback(() => (list ? list.getSnapshot() : undefined), [list]),
  )

  const face = useMemo(() => {
    try {
      return sessions?.binding?.(sessionId)?.session.projections.faceOf('timeline')
    } catch {
      return undefined
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- listSnapshot triggers re-check when binding attaches
  }, [sessions, sessionId, listSnapshot])

  const liveRaw = useSyncExternalStore(
    useCallback((listener: () => void) => (face ? face.subscribe(listener) : NOOP_SUBSCRIBE()), [face]),
    useCallback(() => (face ? face.getSnapshot() : EMPTY_SNAPSHOT()), [face]),
  )

  const publishedRaw = listSnapshot?.projectionsBySession?.[sessionId]?.values?.timeline
  const liveRunning = listSnapshot?.byId?.[sessionId]?.running
  const raw = liveRaw ?? publishedRaw ?? fallbackTimeline

  const view = useMemo(() => parseTimelinePayload(raw), [raw])
  return { view, liveRunning }
}

export interface TimelineViewProps {
  ctx: DshClientContext
  t: TranslateFn
  sessionId: string
  running: boolean
  fallbackTimeline?: unknown
  /** Suppresses the empty-state working pill when CreateStudio already shows Live Activity Bar. */
  suppressEmptyWorkingPill?: boolean
}

export function TimelineView({
  ctx,
  t,
  sessionId,
  running,
  fallbackTimeline,
  suppressEmptyWorkingPill = false,
}: TimelineViewProps) {
  const { view, liveRunning } = useSessionTimelineProjection(ctx, sessionId, fallbackTimeline)
  const [collapsedIds, setCollapsedIds] = useState<Set<string>>(() => new Set())
  const effectiveRunning = liveRunning ?? running

  const activeTree = useMemo<TimelineTree | null>(() => {
    if (!view || view.trees.length === 0) return null
    if (view.activeTreeId) {
      const match = view.trees.find((tr) => tr.id === view.activeTreeId)
      if (match) return match
    }
    return view.trees[view.trees.length - 1] ?? null
  }, [view])

  const activeTasks = useMemo(
    () => (activeTree ? activeTree.tasks.filter((task) => task.status !== 'retired') : []),
    [activeTree],
  )

  const measures = useMemo(() => measureTasks(activeTasks), [activeTasks])

  const childrenByParent = useMemo(() => {
    const map = new Map<string | null, TimelineTask[]>()
    for (const task of activeTasks) {
      const list = map.get(task.parent)
      if (list) list.push(task)
      else map.set(task.parent, [task])
    }
    return map
  }, [activeTasks])

  const leafCounts = useMemo(() => {
    const cache = new Map<string, { done: number; total: number }>()
    const count = (taskId: string): { done: number; total: number } => {
      const cached = cache.get(taskId)
      if (cached) return cached
      const kids = childrenByParent.get(taskId) ?? []
      if (kids.length === 0) {
        const self = activeTasks.find((item) => item.id === taskId)
        const val = { done: self?.status === 'done' ? 1 : 0, total: 1 }
        cache.set(taskId, val)
        return val
      }
      let done = 0
      let total = 0
      for (const kid of kids) {
        const sub = count(kid.id)
        done += sub.done
        total += sub.total
      }
      const val = { done, total }
      cache.set(taskId, val)
      return val
    }
    let allDone = 0
    let allTotal = 0
    for (const task of activeTasks) {
      const kids = childrenByParent.get(task.id) ?? []
      if (kids.length === 0) {
        allTotal += 1
        if (task.status === 'done') allDone += 1
      }
      count(task.id)
    }
    return { cache, allDone, allTotal }
  }, [activeTasks, childrenByParent])

  const toggleCollapse = useCallback((taskId: string) => {
    setCollapsedIds((prev) => {
      const next = new Set(prev)
      if (next.has(taskId)) next.delete(taskId)
      else next.add(taskId)
      return next
    })
  }, [])

  // Editorial Stream: compact inline working pill when running before tasks arrive (NO giant box!)
  if (!activeTree || activeTasks.length === 0) {
    if (effectiveRunning) {
      if (suppressEmptyWorkingPill) return null
      return (
        <div className="dsh-app-center-inline-working" role="status" aria-live="polite">
          <QuietSpinner size={13} />
          <span>{t('studioWorkingInline')}</span>
        </div>
      )
    }
    return <p className="dsh-app-center-idle-note">{t('timelineIdleEmptyDesc')}</p>
  }

  const rootMeasure = measures.get(null) ?? {
    progress: 0,
    status: effectiveRunning ? ('active' as const) : ('pending' as const),
    remaining: null,
    parts: { done: 0, active: 0, pending: 1, blocked: 0 },
  }
  const overallPct = Math.round(rootMeasure.progress * 100)
  const shimmerWidth = Math.min(1, rootMeasure.parts.done + rootMeasure.parts.active)

  // Unwrap lone root wrapper whose title matches tree title
  const topLevel = childrenByParent.get(null) ?? []
  const loneRoot = topLevel.length === 1 ? topLevel[0] : undefined
  const shouldUnwrap =
    loneRoot !== undefined
    && (childrenByParent.get(loneRoot.id)?.length ?? 0) > 0
    && activeTree.title !== undefined
    && loneRoot.title.trim() === activeTree.title.trim()
  const roots = shouldUnwrap ? (childrenByParent.get(loneRoot.id) ?? []) : topLevel

  const renderStepGlyph = (status: TimelineTaskStatus) => {
    if (status === 'done') {
      return (
        <span className="dsh-app-center-step-icon" data-status="done" aria-hidden="true">
          <CheckIcon size={11} />
        </span>
      )
    }
    if (status === 'active') {
      return (
        <span className="dsh-app-center-step-icon" data-status="active" aria-hidden="true">
          <QuietSpinner size={13} />
        </span>
      )
    }
    if (status === 'blocked' || status === 'paused') {
      return (
        <span className="dsh-app-center-step-icon" data-status={status} aria-hidden="true">
          <span
            className="dsh-app-center-dot"
            data-state={status === 'blocked' ? 'error' : 'warn'}
          />
        </span>
      )
    }
    return <span className="dsh-app-center-step-icon" data-status="pending" aria-hidden="true" />
  }

  const renderTask = (task: TimelineTask, depth: number, inParallelLane = false): React.ReactNode => {
    const kids = childrenByParent.get(task.id) ?? []
    const isGroup = kids.length > 0
    const measure = measures.get(task.id) ?? {
      progress: task.status === 'done' ? 1 : 0,
      status: task.status,
      remaining: task.remaining ?? null,
      parts: { done: 0, active: 0, pending: 1, blocked: 0 },
    }
    const status = measure.status
    const collapsed = isGroup && collapsedIds.has(task.id)
    const subCounts = leafCounts.cache.get(task.id)
    const parallelKids = isGroup && task.mode === 'parallel' && kids.length > 1
    const showNote =
      !isGroup
      && Boolean(task.note)
      && (status === 'active' || status === 'blocked' || status === 'paused')

    const rowInner = (
      <>
        {renderStepGlyph(status)}
        <div className="dsh-app-center-step-content">
          <div className="dsh-app-center-step-primary">
            <span
              className={
                isGroup || status === 'active'
                  ? 'dsh-app-center-step-title dsh-app-center-step-title-strong'
                  : 'dsh-app-center-step-title'
              }
              title={task.title}
            >
              {task.title}
            </span>

            {isGroup && task.mode === 'parallel' && (
              <span className="dsh-app-center-pill" data-tone="business">
                <BranchIcon size={10} />
                <span>{t('timelineParallelTag')}</span>
              </span>
            )}

            <span className="dsh-app-center-step-meta">
              {!isGroup && (status === 'blocked' || status === 'paused') && (
                <span
                  className="dsh-app-center-pill"
                  data-tone={status === 'blocked' ? 'error' : 'warn'}
                >
                  {t(statusLabelKey(status))}
                </span>
              )}
              {isGroup && subCounts && (
                <span>
                  {subCounts.done}/{subCounts.total}
                </span>
              )}
              {isGroup && (
                <span
                  className="dsh-app-center-step-caret"
                  data-open={!collapsed ? 'true' : undefined}
                  aria-hidden="true"
                >
                  <ChevronRightIcon size={12} />
                </span>
              )}
            </span>
          </div>

          {showNote && (
            <span className="dsh-app-center-step-note" title={task.note}>
              {task.note}
            </span>
          )}
        </div>
      </>
    )

    const rowElement = isGroup ? (
      <button
        type="button"
        className="dsh-app-center-step-row dsh-app-center-step-row-btn"
        data-status={status === 'active' && depth > 0 ? 'active' : status === 'blocked' ? 'blocked' : undefined}
        aria-expanded={!collapsed}
        aria-label={`${task.title} (${t(collapsed ? 'timelineExpand' : 'timelineCollapse')})`}
        onClick={() => toggleCollapse(task.id)}
      >
        {rowInner}
      </button>
    ) : (
      <div className="dsh-app-center-step-row" data-status={status}>
        {rowInner}
      </div>
    )

    const renderedKids =
      kids.length > 0 ? (
        <div className="dsh-app-center-collapse" data-open={!collapsed ? 'true' : undefined}>
          <div className="dsh-app-center-collapse-body">
            {parallelKids ? (
              <div className="dsh-app-center-step-parallel-grid">
                {kids.map((child, idx) => (
                  <div key={child.id} className="dsh-app-center-step-lane">
                    <div className="dsh-app-center-step-lane-caption">
                      <BranchIcon size={10} />
                      <span>{formatText(t, 'timelineParallelBranch', { index: idx + 1 })}</span>
                    </div>
                    {renderTask(child, depth + 1, true)}
                  </div>
                ))}
              </div>
            ) : (
              <div className="dsh-app-center-step-children">
                {kids.map((child) => renderTask(child, depth + 1, false))}
              </div>
            )}
          </div>
        </div>
      ) : null

    if (inParallelLane) {
      return (
        <div key={task.id}>
          {rowElement}
          {renderedKids}
        </div>
      )
    }

    return (
      <div key={task.id} className="dsh-app-center-step-group">
        {rowElement}
        {renderedKids}
      </div>
    )
  }

  return (
    <div className="dsh-app-center-step-wrap" role="region" aria-label={t('timelineTitle')}>
      <div className="dsh-app-center-step-overview">
        <div className="dsh-app-center-step-overview-top">
          <span className="dsh-app-center-step-plan-title" title={activeTree.title || t('timelineTitle')}>
            {activeTree.title || t('timelineTitle')}
          </span>
          <span className="dsh-app-center-num">
            {formatText(t, 'timelineProgressSteps', {
              done: leafCounts.allDone,
              total: leafCounts.allTotal,
            })}
            {' · '}
            {overallPct}%
          </span>
        </div>

        <div
          className="dsh-app-center-progress-track"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={overallPct}
          aria-label={activeTree.title || t('timelineTitle')}
        >
          {PROGRESS_PARTS.map((part) => (
            <span
              key={part}
              className="dsh-app-center-progress-seg"
              data-part={part}
              style={{ width: `${Math.max(0, Math.min(1, rootMeasure.parts[part])) * 100}%` }}
            />
          ))}
          {(rootMeasure.status === 'active' || effectiveRunning) && shimmerWidth > 0 && (
            <span
              className="dsh-app-center-progress-shimmer"
              style={{ width: `${shimmerWidth * 100}%` }}
            />
          )}
        </div>
      </div>

      <div className="dsh-app-center-step-list" role="tree" aria-label={t('timelineTitle')}>
        {roots.map((root) => renderTask(root, 0, false))}
      </div>
    </div>
  )
}
