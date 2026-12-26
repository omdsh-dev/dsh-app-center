/**
 * Fused 34px Sidebar Embedded Main View + Standalone-Identical Quick-Edit (`EmbeddedAppView.tsx`):
 * - Sleek, borderless 34px header naturally fused with DSH chrome (zero top/bottom gap):
 *   * Left: 16×16 app squircle icon + app name only (zero bulky mode pill).
 *   * Right: icon-only ghost buttons with crisp tooltips:
 *     Quick-Edit (`WandIcon`, with live running dot when an iteration build is active),
 *     Floating Capsule (`FloatingPanelIcon` when app supports floating),
 *     Reload (`RefreshIcon`), Open Standalone Window (`AppWindowIcon`),
 *     Settings (`SlidersIcon`).
 * - Standalone-Identical Quick-Edit:
 *   * Clicking Quick-Edit captures a real zero-TCC screenshot from the embedded iframe
 *     via `postMessage({ type: 'dsh-capture-screenshot' })` (with short timeout fallback)
 *     and opens `QuickEditOverlay` (`position="absolute"`) directly over the real screenshot.
 *   * Submitting composites annotations onto PNG and invokes `startIterate` with
 *     `{ screenshotDataUrl, region, domHint, hasAnnotations, skipSelfVerify, openBuildPanel: true }`,
 *     launching the exact same independent Swift Build Panel popup (`dsh-app-shell --build-panel`)
 *     as standalone `.app` windows!
 *   * Lightweight background polling tracks only the running indicator dot (clicking
 *     Quick-Edit while running re-focuses the Swift Build Panel) and automatically reloads
 *     the iframe when the iteration finishes.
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
export declare function EmbeddedAppView({ api, speechBridge, t, app, onAppUpdated, renderSlot, }: EmbeddedAppViewProps): React.JSX.Element;
