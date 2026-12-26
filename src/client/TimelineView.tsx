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
} from '../../packages/dsh-app-ui/dist/index.js'
import type { SessionBridge, TranslateFn } from './types'

const NOOP_SUBSCRIBE = () => () => {}
const EMPTY_SNAPSHOT = () => undefined

export type TimelineSessionSource = Pick<
  SessionBridge,
  'subscribeSessions' | 'getSessionsSnapshot' | 'getTimelineFace'
>

/** Subscribe live to session timeline projection + fallback view. */
function useSessionTimelineProjection(
  sessionBridge: TimelineSessionSource | undefined,
  sessionId: string,
  fallbackTimeline?: unknown,
): { raw: unknown; liveRunning: boolean | undefined } {
  const listSnapshot = useSyncExternalStore(
    useCallback(
      (listener: () => void) =>
        sessionBridge ? sessionBridge.subscribeSessions(listener) : NOOP_SUBSCRIBE(),
      [sessionBridge],
    ),
    useCallback(
      () => (sessionBridge ? sessionBridge.getSessionsSnapshot() : undefined),
      [sessionBridge],
    ),
  )

  const face = useMemo(() => {
    try {
      return sessionBridge?.getTimelineFace(sessionId)
    } catch {
      return undefined
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- listSnapshot triggers re-check when binding attaches
  }, [sessionBridge, sessionId, listSnapshot])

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
  sessionBridge?: TimelineSessionSource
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
  sessionBridge,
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
  const { raw, liveRunning } = useSessionTimelineProjection(sessionBridge, sessionId, fallbackTimeline)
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
