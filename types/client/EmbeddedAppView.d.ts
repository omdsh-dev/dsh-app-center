/**
 * True Single Unified 44px Topbar Embedded View + Standalone-Identical Quick-Edit (`EmbeddedAppView.tsx`):
 * - **True Fused Single-Bar Mode (`unifiedTopbar`)**:
 *   * Active immediately (zero flash) for built-in flagship apps (`app.source?.kind === 'builtin'`
 *     or known flagship IDs) and dynamically for any app posting `{ type: 'dsh-topbar-ready', height? }`.
 *   * The `<iframe>` fills 100% height from `top: 0` — ZERO separate host header row stacked above!
 *   * Host utility cluster (`[Upgrade pill?] [Quick-Edit] [Floating?] [Reload] [Standalone] [Settings]`)
 *     overlays cleanly at `top: 0; right: 0; height: 44px` with a delicate `1px × 16px` left hairline,
 *     measured via `ResizeObserver` and synced to the iframe via `?embedded=1&unifiedTopbar=1&topbarHeight=44&hostRightInset=<px>`
 *     + live `postMessage({ type: 'dsh-embedded', ... })` + same-origin CSS custom properties.
 * - **Legacy Fallback Mode**:
 *   * Quiet 36px stacked topbar retained ONLY for legacy third-party apps that do not opt into
 *     unified topbar, or when showing the uninitialized onboarding gate / unavailable state.
 * - **Item 6a Uninitialized Gate**:
 *   * When App Center has not completed onboarding (`onboardingRequired`), shows a calm centered
 *     prompt card ("请先完成 APP 中心初始化引导") with a primary 1-click jump button.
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
    getOnboardingRequired?: () => boolean;
    subscribeStore?: (listener: () => void) => () => void;
    onboardingRequired?: boolean;
}
export declare function EmbeddedAppView({ api, speechBridge, t, app, onAppUpdated, renderSlot, getOnboardingRequired, subscribeStore, onboardingRequired: onboardingRequiredProp, }: EmbeddedAppViewProps): React.JSX.Element;
