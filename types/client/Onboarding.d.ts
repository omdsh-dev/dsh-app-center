/**
 * Versioned 2-step Visual Onboarding Wizard (`Onboarding.tsx`, v4):
 *   - Step 1: Collaboration mode (`ordinary` vs `professional`), pre-filled when upgrading.
 *   - Step 2: Clean top-level Default (`推荐默认`, conservative `'app-center-only'`) vs
 *     Custom (`自定义` checkboxes) scope selection + high-fidelity visual demos:
 *     * Better PTC: Shared vertical `60s 超时红线` spanning both tracks; Ordinary PTC stops
 *       and aborts at 60s while Better PTC's paused segment extends clearly past 60s before
 *       resuming and finishing in 12s!
 *     * Better Ask: Interactive high-fidelity miniature workspace vs bento dashboard preview
 *       with clickable option switching & confirm bar.
 *   - Responsive Narrow-Screen Layout: Scrollable body with sticky bottom action footer so
 *     primary actions are never clipped on small DSH windows.
 *
 * Strictly adheres to `/uiux-design`:
 * - Neutral porcelain/graphite surface hierarchy via `--ui-*` (DSH host tokens ONLY)
 * - Concentric double-tray cards, ZERO left vertical colored stripes, ZERO overshoot
 */
import React from 'react';
import type { PluginScopes, TranslateFn, UserMode } from './types';
export interface OnboardingProps {
    t: TranslateFn;
    headingId: string;
    initialMode?: UserMode | null;
    initialScopes: Required<PluginScopes>;
    isUpgrade?: boolean;
    canCancel?: boolean;
    submitting?: boolean;
    error?: string | null;
    onCancel?: () => void;
    onComplete: (payload: {
        mode: UserMode;
        pluginScopes: Required<PluginScopes>;
    }) => Promise<void> | void;
}
export declare function Onboarding({ t, headingId, initialMode, initialScopes, isUpgrade, canCancel, submitting, error, onCancel, onComplete, }: OnboardingProps): React.JSX.Element;
