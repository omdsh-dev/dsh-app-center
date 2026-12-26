/**
 * HITL High-Risk Capability Approval Tray (`PermissionBanner.tsx`):
 * Double-tray structure per uiux-design §04: outer tray header displays risk
 * tier & pending count (`--ui-warn`), elevated inner card shows requested action
 * with Deny on the left and Allow Always / Allow Once on the right.
 */
import React from 'react';
import type { CapabilityApprovalDecision, CapabilityApprovalRequest, TranslateFn } from './types';
export interface PermissionBannerProps {
    t: TranslateFn;
    approvals: readonly CapabilityApprovalRequest[];
    onResolve: (approvalId: string, decision: CapabilityApprovalDecision) => Promise<void>;
}
export declare function PermissionBanner({ t, approvals, onResolve }: PermissionBannerProps): React.JSX.Element | null;
