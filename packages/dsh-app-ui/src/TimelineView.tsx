/**
 * Standalone Frameless Editorial Timeline View (`TimelineView.tsx`):
 * - Upgraded from `src/client/TimelineView.tsx` with ZERO Cordis dependency.
 * - Weighted 4-segment progress bar (done / active / pending / blocked),
 *   smooth `grid-template-rows` stage collapse, parallel lanes, tabular counts.
 * - Optional collapsible outer header for inline chat turn traces.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { TextShimmer } from './dsh-process'
import { BranchIcon, CheckIcon, ChevronRightIcon, QuietSpinner } from './icons'
import type { DuiLocale, TimelineData, TimelineTask, TimelineTaskStatus, TimelineTree } from './types'

const VALID_STATUSES = new Set<string>(['pending', 'active', 'paused', 'blocked', 'done', 'retired'])
const PROGRESS_PARTS = ['done', 'active', 'pending', 'blocked'] as const

export interface ProgressParts {
  done: number
  active: number
  pending: number
  blocked: number
}

export interface MeasuredTimelineNode {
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
    Array.isArray(v) &&
    v.length === 2 &&
    typeof v[0] === 'number' &&
    Number.isFinite(v[0]) &&
    v[0] >= 0 &&
    typeof v[1] === 'number' &&
    Number.isFinite(v[1]) &&
    v[1] > 0
  ) {
    return [v[0], v[1]]
  }
  return [0, 1]
}

export function parseTimelineData(raw: unknown): TimelineData | null {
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

export function measureTimelineTasks(tasks: readonly TimelineTask[]): Map<string | null, MeasuredTimelineNode> {
  const children = new Map<string | null, TimelineTask[]>()
  for (const task of tasks) {
    if (task.status === 'retired') continue
    const list = children.get(task.parent)
    if (list) list.push(task)
    else children.set(task.parent, [task])
  }

  const result = new Map<string | null, MeasuredTimelineNode>()
  const visited = new Set<string | null>()

  const visit = (id: string | null, mode: 'serial' | 'parallel'): MeasuredTimelineNode | undefined => {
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
      const leaf: MeasuredTimelineNode = {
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

    const progress =
      status === 'done'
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

    const node: MeasuredTimelineNode = { progress, status, remaining, parts }
    result.set(id, node)
    return node
  }

  visit(null, 'serial')
  return result
}

export interface TimelineViewProps {
  timeline: TimelineData | unknown
  running?: boolean
  title?: string
  locale?: DuiLocale
  collapsible?: boolean
  defaultCollapsed?: boolean
  /** Automatically collapse into a single compact hairline strip once finished (`running: true -> false` or mounted completed). */
  autoCollapseOnComplete?: boolean
  suppressEmptyWorkingPill?: boolean
  className?: string
}

export function TimelineView({
  timeline,
  running = false,
  title,
  locale = 'zh',
  collapsible = false,
  defaultCollapsed = false,
  autoCollapseOnComplete = false,
  suppressEmptyWorkingPill = false,
  className,
}: TimelineViewProps) {
  const view = useMemo(() => parseTimelineData(timeline), [timeline])
  const [collapsedIds, setCollapsedIds] = useState<Set<string>>(() => new Set())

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

  const measures = useMemo(() => measureTimelineTasks(activeTasks), [activeTasks])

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

  const isAllDone =
    activeTasks.length > 0 &&
    ((measures.get(null)?.status === 'done') ||
      (leafCounts.allTotal > 0 && leafCounts.allDone >= leafCounts.allTotal))

  const [outerCollapsed, setOuterCollapsed] = useState<boolean>(
    () => collapsible && (defaultCollapsed || (autoCollapseOnComplete && !running && isAllDone)),
  )
  const prevRunningRef = useRef(running)
  const prevAllDoneRef = useRef(isAllDone)
  const userToggledRef = useRef(false)

  useEffect(() => {
    const wasRunning = prevRunningRef.current
    const wasAllDone = prevAllDoneRef.current
    prevRunningRef.current = running
    prevAllDoneRef.current = isAllDone

    if (!collapsible || !autoCollapseOnComplete) return

    if (wasRunning && !running) {
      setOuterCollapsed(true)
      return
    }
    if (!wasRunning && running && !userToggledRef.current) {
      setOuterCollapsed(false)
      return
    }
    if (!running && !wasAllDone && isAllDone) {
      setOuterCollapsed(true)
    }
  }, [running, isAllDone, collapsible, autoCollapseOnComplete])

  const handleToggleOuter = useCallback(() => {
    userToggledRef.current = true
    setOuterCollapsed((v) => !v)
  }, [])

  const toggleCollapse = useCallback((taskId: string) => {
    setCollapsedIds((prev) => {
      const next = new Set(prev)
      if (next.has(taskId)) next.delete(taskId)
      else next.add(taskId)
      return next
    })
  }, [])

  if (!activeTree || activeTasks.length === 0) {
    if (running) {
      if (suppressEmptyWorkingPill) return null
      return (
        <div className="dui-inline-working" role="status" aria-live="polite">
          <TextShimmer active>{locale === 'en' ? 'Thinking' : '思考中'}</TextShimmer>
        </div>
      )
    }
    return null
  }

  const rootMeasure = measures.get(null) ?? {
    progress: 0,
    status: running ? ('active' as const) : ('pending' as const),
    remaining: null,
    parts: { done: 0, active: 0, pending: 1, blocked: 0 },
  }
  const overallPct = Math.round(rootMeasure.progress * 100)
  const shimmerWidth = Math.min(1, rootMeasure.parts.done + rootMeasure.parts.active)

  const topLevel = childrenByParent.get(null) ?? []
  const loneRoot = topLevel.length === 1 ? topLevel[0] : undefined
  const shouldUnwrap =
    loneRoot !== undefined &&
    (childrenByParent.get(loneRoot.id)?.length ?? 0) > 0 &&
    activeTree.title !== undefined &&
    loneRoot.title.trim() === activeTree.title.trim()
  const roots = shouldUnwrap ? (childrenByParent.get(loneRoot.id) ?? []) : topLevel
  const headingTitle = title || activeTree.title || (locale === 'en' ? 'Execution steps' : '执行步骤')

  const statusText = (status: TimelineTaskStatus) => {
    if (locale === 'en') {
      if (status === 'blocked') return 'Blocked'
      if (status === 'paused') return 'Paused'
      return status
    }
    if (status === 'blocked') return '已阻塞'
    if (status === 'paused') return '已暂停'
    return status
  }

  const renderGlyph = (status: TimelineTaskStatus) => {
    if (status === 'done') {
      return (
        <span className="dui-step-icon" data-status="done" aria-hidden="true">
          <CheckIcon size={10} />
        </span>
      )
    }
    if (status === 'active') {
      return (
        <span className="dui-step-icon" data-status="active" aria-hidden="true">
          <QuietSpinner size={13} />
        </span>
      )
    }
    if (status === 'blocked' || status === 'paused') {
      return (
        <span className="dui-step-icon" data-status={status} aria-hidden="true">
          <span className="dui-dot" data-state={status === 'blocked' ? 'error' : 'warn'} />
        </span>
      )
    }
    return <span className="dui-step-icon" data-status="pending" aria-hidden="true" />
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
      !isGroup && Boolean(task.note) && (status === 'active' || status === 'blocked' || status === 'paused')

    const rowInner = (
      <>
        {renderGlyph(status)}
        <div className="dui-step-content">
          <div className="dui-step-primary">
            <span
              className={isGroup || status === 'active' ? 'dui-step-title dui-step-title-strong' : 'dui-step-title'}
              title={task.title}
            >
              {task.title}
            </span>
            {isGroup && task.mode === 'parallel' && (
              <span className="dui-pill" data-tone="accent">
                <BranchIcon size={10} />
                <span>{locale === 'en' ? 'Parallel' : '并行'}</span>
              </span>
            )}
            <span className="dui-step-meta dui-num">
              {!isGroup && (status === 'blocked' || status === 'paused') && (
                <span className="dui-pill" data-tone={status === 'blocked' ? 'danger' : 'warn'}>
                  {statusText(status)}
                </span>
              )}
              {isGroup && subCounts && (
                <span>
                  {subCounts.done}/{subCounts.total}
                </span>
              )}
              {isGroup && (
                <span className="dui-step-caret" data-open={!collapsed ? 'true' : undefined} aria-hidden="true">
                  <ChevronRightIcon size={12} />
                </span>
              )}
            </span>
          </div>
          {showNote && (
            <span className="dui-step-note" title={task.note}>
              {task.note}
            </span>
          )}
        </div>
      </>
    )

    const rowEl = isGroup ? (
      <button
        type="button"
        className="dui-step-row dui-step-row-btn"
        data-status={status === 'active' && depth > 0 ? 'active' : status === 'blocked' ? 'blocked' : undefined}
        aria-expanded={!collapsed}
        onClick={() => toggleCollapse(task.id)}
      >
        {rowInner}
      </button>
    ) : (
      <div className="dui-step-row" data-status={status}>
        {rowInner}
      </div>
    )

    const renderedKids =
      kids.length > 0 ? (
        <div className="dui-collapse" data-open={!collapsed ? 'true' : undefined}>
          <div className="dui-collapse-body">
            {parallelKids ? (
              <div className="dui-step-parallel-grid">
                {kids.map((child, idx) => (
                  <div key={child.id} className="dui-step-lane">
                    <div className="dui-step-lane-caption">
                      <BranchIcon size={10} />
                      <span>{locale === 'en' ? `Branch ${idx + 1}` : `分支 ${idx + 1}`}</span>
                    </div>
                    {renderTask(child, depth + 1, true)}
                  </div>
                ))}
              </div>
            ) : (
              <div className="dui-step-children">
                {kids.map((child) => renderTask(child, depth + 1, false))}
              </div>
            )}
          </div>
        </div>
      ) : null

    if (inParallelLane) {
      return (
        <div key={task.id}>
          {rowEl}
          {renderedKids}
        </div>
      )
    }

    return (
      <div key={task.id} className="dui-step-group">
        {rowEl}
        {renderedKids}
      </div>
    )
  }

  const stepsLabel =
    locale === 'en'
      ? `${leafCounts.allDone}/${leafCounts.allTotal} steps`
      : `${leafCounts.allDone}/${leafCounts.allTotal} 步`

  const isCompactCollapsed = collapsible && outerCollapsed

  return (
    <div
      className={className ? `dui-step-wrap ${className}` : 'dui-step-wrap'}
      data-collapsed={isCompactCollapsed ? 'true' : undefined}
      role="region"
      aria-label={headingTitle}
    >
      {isCompactCollapsed ? (
        <button
          type="button"
          className="dui-step-compact-strip"
          aria-expanded={false}
          onClick={handleToggleOuter}
        >
          <span className="dui-step-overview-left">
            <span className="dui-step-caret" aria-hidden="true">
              <ChevronRightIcon size={12} />
            </span>
            <span className="dui-step-compact-title" title={headingTitle}>
              {headingTitle}
            </span>
            <span className="dui-step-compact-sep" aria-hidden="true">·</span>
            <span className="dui-step-overview-stat dui-num">
              {stepsLabel} · {overallPct}%
            </span>
          </span>
          <span
            className="dui-progress-track dui-progress-track-inline"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={overallPct}
            aria-label={headingTitle}
          >
            {PROGRESS_PARTS.map((part) => (
              <span
                key={part}
                className="dui-progress-seg"
                data-part={part}
                style={{ width: `${Math.max(0, Math.min(1, rootMeasure.parts[part])) * 100}%` }}
              />
            ))}
          </span>
        </button>
      ) : (
        <>
          <div className="dui-step-overview">
            {collapsible ? (
              <button
                type="button"
                className="dui-step-overview-toggle"
                aria-expanded={true}
                onClick={handleToggleOuter}
              >
                <span className="dui-step-overview-left">
                  <span className="dui-step-caret" data-open="true" aria-hidden="true">
                    <ChevronRightIcon size={12} />
                  </span>
                  <span className="dui-step-plan-title" title={headingTitle}>
                    {headingTitle}
                  </span>
                </span>
                <span className="dui-step-overview-stat dui-num">
                  {stepsLabel} · {overallPct}%
                </span>
              </button>
            ) : (
              <div className="dui-step-overview-top">
                <span className="dui-step-plan-title" title={headingTitle}>
                  {headingTitle}
                </span>
                <span className="dui-step-overview-stat dui-num">
                  {stepsLabel} · {overallPct}%
                </span>
              </div>
            )}

            <div
              className="dui-progress-track"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={overallPct}
              aria-label={headingTitle}
            >
              {PROGRESS_PARTS.map((part) => (
                <span
                  key={part}
                  className="dui-progress-seg"
                  data-part={part}
                  style={{ width: `${Math.max(0, Math.min(1, rootMeasure.parts[part])) * 100}%` }}
                />
              ))}
              {(rootMeasure.status === 'active' || running) && shimmerWidth > 0 && (
                <span className="dui-progress-shimmer" style={{ width: `${shimmerWidth * 100}%` }} />
              )}
            </div>
          </div>

          <div className="dui-collapse" data-open="true">
            <div className="dui-collapse-body">
              <div className="dui-step-list" role="tree" aria-label={headingTitle}>
                {roots.map((root) => renderTask(root, 0, false))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
