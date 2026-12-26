/**
 * Fused 34px Sidebar Embedded Main View + In-Place Quick-Edit (`EmbeddedAppView.tsx`):
 * - Sleek, borderless 34px header naturally fused with DSH chrome:
 *   * Left: 16×16 app squircle icon + app name only (zero bulky mode pill).
 *   * Right: icon-only ghost buttons with crisp tooltips:
 *     Quick-Edit (`WandIcon`), Floating Capsule (`FloatingPanelIcon` when app supports
 *     floating), Reload (`RefreshIcon`), Open Standalone Window (`AppWindowIcon`),
 *     Settings (`SlidersIcon`).
 * - In-Place Quick-Edit:
 *   * Clicking Quick-Edit opens `QuickEditOverlay` (`position="absolute"`) directly over
 *     the iframe body with Box / Arrow / Freehand Pen annotation + `CompactChatDock`
 *     (Helper voice mic + text) + `"跳过自动校验"` switch.
 *   * Submitting calls `startIterate` RPC and opens an inline right-side slide-over drawer
 *     rendering unified `AgentOutputView` (`mode="build"`) live — and automatically
 *     reloads the iframe as soon as the iteration build finishes!
 */
import React from 'react';
import type { AppCenterApi, EmbeddedAppFactoryProps } from './contract/slots';
import type { AppSummary, SessionBridge, SpeechBridge, TranslateFn } from './types';
export interface EmbeddedAppViewProps {
    api: AppCenterApi;
    speechBridge: SpeechBridge;
    sessionBridge: SessionBridge;
    t: TranslateFn;
    app: AppSummary;
    onAppUpdated?: (app: AppSummary) => void;
    renderSlot?: EmbeddedAppFactoryProps['renderSlot'];
}
export declare function EmbeddedAppView({ api, speechBridge, sessionBridge, t, app, onAppUpdated, renderSlot, }: EmbeddedAppViewProps): React.JSX.Element;
