/**
 * Versioned 2-step Visual Onboarding Wizard (`Onboarding.tsx`, v3):
 *   - Step 1: Collaboration mode (`ordinary` vs `professional`), pre-filled when upgrading.
 *   - Step 2: Interactive visual previews & live scope toggles for Better PTC and Better Ask,
 *     plus an informational note for bundled official GenUI (`@changfenhuang/dsh-genui`).
 *
 * Strictly adheres to `/uiux-design`:
 * - Neutral porcelain/graphite surface hierarchy via `--ui-*` (DSH host tokens)
 * - Concentric double-tray cards, ZERO left vertical colored stripes, ZERO overshoot
 * - Standard density (`13.5px/20px`, `tabular-nums`), accessible stepper & controls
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
