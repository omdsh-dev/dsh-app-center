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
import React from 'react';
import type { SessionBridge, TranslateFn } from './types';
export type TimelineSessionSource = Pick<SessionBridge, 'subscribeSessions' | 'getSessionsSnapshot' | 'getTimelineFace'>;
export interface TimelineViewProps {
    sessionBridge?: TimelineSessionSource;
    t: TranslateFn;
    sessionId: string;
    running: boolean;
    fallbackTimeline?: unknown;
    /** Suppresses the empty-state working pill when CreateStudio already shows Live Activity Bar. */
    suppressEmptyWorkingPill?: boolean;
    /** Allow collapsing the timeline into a single compact expandable hairline bar. */
    collapsible?: boolean;
    /** Initial collapsed state when `collapsible` is enabled. */
    defaultCollapsed?: boolean;
    /** Automatically collapse into a compact hairline bar once the run completes. */
    autoCollapseOnComplete?: boolean;
    className?: string;
}
export declare function TimelineView({ sessionBridge, t, sessionId, running, fallbackTimeline, suppressEmptyWorkingPill, collapsible, defaultCollapsed, autoCollapseOnComplete, className, }: TimelineViewProps): React.JSX.Element | null;
