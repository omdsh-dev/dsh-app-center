/**
 * HITL High-Risk Capability Approval Tray (`PermissionBanner.tsx`):
 * Double-tray structure per uiux-design §04: outer tray header displays risk
 * tier & pending count (`--ui-warn`), elevated inner card shows requested action
 * with Deny on the left and Allow Always / Allow Once on the right.
 */
import React, { useState } from 'react'
import { ShieldAlertIcon } from './icons'
import { formatText } from './locale'
import type {
  CapabilityApprovalDecision,
  CapabilityApprovalRequest,
  TranslateFn,
} from './types'

export interface PermissionBannerProps {
  t: TranslateFn
  approvals: readonly CapabilityApprovalRequest[]
  onResolve: (approvalId: string, decision: CapabilityApprovalDecision) => Promise<void>
}

export function PermissionBanner({ t, approvals, onResolve }: PermissionBannerProps) {
  const [busyId, setBusyId] = useState<string | null>(null)

  if (approvals.length === 0) return null

  const handleDecision = async (approvalId: string, decision: CapabilityApprovalDecision) => {
    setBusyId(approvalId)
    try {
      await onResolve(approvalId, decision)
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div
      className="dsh-app-center-approval-stack"
      role="region"
      aria-label={t('approvalBannerTitle')}
    >
      {approvals.map((req) => {
        const busy = busyId === req.approvalId
        const capLabel = t(`cap_${req.capability}`)
        return (
          <div
            key={req.approvalId}
            className="dsh-app-center-tray dsh-app-center-approval-tray"
            role="alert"
          >
            <div className="dsh-app-center-tray-head">
              <div className="dsh-app-center-approval-head">
                <ShieldAlertIcon size={15} className="dsh-app-center-approval-icon" />
                <span>{t('approvalBannerTitle')}</span>
                <span className="dsh-app-center-pill" data-tone="warn">
                  {capLabel} · {t('approvalHighRisk')}
                </span>
                <span className="dsh-app-center-pill">
                  {formatText(t, 'approvalFromApp', { name: req.appName || req.appId })}
                </span>
              </div>
              {approvals.length > 1 && (
                <span className="dsh-app-center-pill dsh-app-center-num">
                  {formatText(t, 'approvalPendingCount', { count: approvals.length })}
                </span>
              )}
            </div>

            <div className="dsh-app-center-tray-inner dsh-app-center-approval-inner">
              <div className="dsh-app-center-approval-body">
                <p className="dsh-app-center-approval-summary">
                  {req.summary || req.action}
                </p>
              </div>
              <div className="dsh-app-center-approval-actions">
                <button
                  type="button"
                  className="dsh-app-center-button dsh-app-center-button-danger dsh-app-center-button-sm"
                  disabled={busy}
                  onClick={() => void handleDecision(req.approvalId, 'deny')}
                >
                  {t('approvalDeny')}
                </button>
                <button
                  type="button"
                  className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                  disabled={busy}
                  onClick={() => void handleDecision(req.approvalId, 'allow_always')}
                >
                  {t('approvalAllowAlways')}
                </button>
                <button
                  type="button"
                  className="dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm"
                  disabled={busy}
                  onClick={() => void handleDecision(req.approvalId, 'allow_once')}
                >
                  {t('approvalAllowOnce')}
                </button>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
