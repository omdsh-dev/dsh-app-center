/**
 * Inline DSH Tool / Permission Approval Card (`SessionApprovalCard.tsx`):
 * Renders pending `uiSession.pendingInteractions` (`kind === 'approval'`) inline
 * inside CreateStudio's Editorial Build Stream, allowing one-click Allow Once /
 * Reject without leaving Studio or interfering with any other DSH session.
 * Also supports a clean fallback notice when Host `pendingInput` reports a
 * pending approval without a local live `PendingApprovalInteraction` instance.
 */
import React from 'react';
import type { PendingApprovalInteraction, TranslateFn } from './types';
export interface SessionApprovalCardProps {
    resolveLocaleText?: (value: unknown) => string | undefined;
    t: TranslateFn;
    approval: PendingApprovalInteraction | null;
    onOpenFullSession: () => void;
    onResolved?: () => void;
}
export declare function SessionApprovalCard({ resolveLocaleText, t, approval, onOpenFullSession, onResolved, }: SessionApprovalCardProps): React.JSX.Element;
