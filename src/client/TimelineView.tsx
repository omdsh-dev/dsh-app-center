/**
 * Frameless Editorial Stream Timeline View (`TimelineView.tsx`):
 * - Subscribes live to `ctx.sessions` projection `'timeline'`
 *   (`binding(sessionId)?.session.projections.faceOf('timeline')` + `sessions.list` snapshot)
 *   with Host RPC `fallbackTimeline` from `getCreationPromptStatus`.
 * - Delegates rendering to the unified `@deepseek-ai/dsh-app-ui` `TimelineView`
 *   (`packages/dsh-app-ui/src/TimelineView.tsx`), forwarding `collapsible`,
 *   `defaultCollapsed`, and `autoCollapseOnComplete` so active builds remain
 *   prominent while completed builds auto-collapse into a compact expandable bar.
 */
import React, { useCallback, useMemo, useSyncExternalStore } from 'react'
import {
  TimelineView as DuiTimelineView,
  parseTimelineData,
} from '../../packages/dsh-app-ui/src/TimelineView'
import { getClientService } from './rpc'
import type { DshClientContext, TranslateFn } from './types'

const NOOP_SUBSCRIBE = () => () => {}
const EMPTY_SNAPSHOT = () => undefined

/** Subscribe live to `ctx.sessions` timeline projection + fallback RPC view. */
function useSessionTimelineProjection(
  ctx: DshClientContext,
  sessionId: string,
  fallbackTimeline?: unknown,
): { raw: unknown; liveRunning: boolean | undefined } {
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

  return { raw, liveRunning }
}

export interface TimelineViewProps {
  ctx: DshClientContext
  t: TranslateFn
  sessionId: string
  running: boolean
  fallbackTimeline?: unknown
  /** Suppresses the empty-state working pill when CreateStudio already shows Live Activity Bar. */
  suppressEmptyWorkingPill?: boolean
  /** Allow collapsing the timeline into a single compact expandable hairline bar. */
  collapsible?: boolean
  /** Initial collapsed state when `collapsible` is enabled. */
  defaultCollapsed?: boolean
  /** Automatically collapse into a compact hairline bar once the run completes. */
  autoCollapseOnComplete?: boolean
  className?: string
}

export function TimelineView({
  ctx,
  t,
  sessionId,
  running,
  fallbackTimeline,
  suppressEmptyWorkingPill = false,
  collapsible = false,
  defaultCollapsed = false,
  autoCollapseOnComplete = false,
  className,
}: TimelineViewProps) {
  const { raw, liveRunning } = useSessionTimelineProjection(ctx, sessionId, fallbackTimeline)
  const effectiveRunning = liveRunning ?? running
  const locale = useMemo<'zh' | 'en'>(
    () => (t('cancel') === 'Cancel' ? 'en' : 'zh'),
    [t],
  )

  const parsed = useMemo(() => parseTimelineData(raw), [raw])
  const activeTree = useMemo(() => {
    if (!parsed || parsed.trees.length === 0) return null
    if (parsed.activeTreeId) {
      const match = parsed.trees.find((tr) => tr.id === parsed.activeTreeId)
      if (match) return match
    }
    return parsed.trees[parsed.trees.length - 1] ?? null
  }, [parsed])

  const hasActiveTasks = useMemo(
    () => Boolean(activeTree && activeTree.tasks.some((task) => task.status !== 'retired')),
    [activeTree],
  )

  if (!hasActiveTasks && !effectiveRunning) {
    if (suppressEmptyWorkingPill) return null
    return <p className="dsh-app-center-idle-note">{t('timelineIdleEmptyDesc')}</p>
  }

  return (
    <DuiTimelineView
      timeline={parsed ?? raw}
      running={effectiveRunning}
      title={activeTree?.title ? undefined : t('timelineTitle')}
      locale={locale}
      collapsible={collapsible}
      defaultCollapsed={defaultCollapsed}
      autoCollapseOnComplete={autoCollapseOnComplete}
      suppressEmptyWorkingPill={suppressEmptyWorkingPill}
      className={className}
    />
  )
}
