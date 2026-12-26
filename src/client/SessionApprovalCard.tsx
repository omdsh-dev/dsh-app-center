/**
 * Inline DSH Tool / Permission Approval Card (`SessionApprovalCard.tsx`):
 * Renders pending `uiSession.pendingInteractions` (`kind === 'approval'`) inline
 * inside CreateStudio's Editorial Build Stream, allowing one-click Allow Once /
 * Reject without leaving Studio or interfering with any other DSH session.
 * Also supports a clean fallback notice when Host `pendingInput` reports a
 * pending approval without a local live `PendingApprovalInteraction` instance.
 */
import React, { useState } from 'react'
import { ExternalLinkIcon, QuietSpinner, ShieldAlertIcon } from './icons'
import { formatText } from './locale'
import type {
  PendingApprovalInteraction,
  PendingApprovalOutcome,
  TranslateFn,
} from './types'

function resolveApprovalReason(
  resolveLocaleText: ((value: unknown) => string | undefined) | undefined,
  approval: PendingApprovalInteraction,
  t: TranslateFn,
): string {
  if (approval.displayReason !== undefined && approval.displayReason !== null) {
    try {
      const resolved = resolveLocaleText?.(approval.displayReason)
      if (typeof resolved === 'string' && resolved.trim().length > 0) {
        return resolved.trim()
      }
    } catch {
      /* ignore locale.resolveText failure */
    }
    if (typeof approval.displayReason === 'string' && approval.displayReason.trim().length > 0) {
      return approval.displayReason.trim()
    }
  }
  if (typeof approval.reason === 'string' && approval.reason.trim().length > 0) {
    return approval.reason.trim()
  }
  return t('sessionApprovalFallbackReason')
}

export interface SessionApprovalCardProps {
  resolveLocaleText?: (value: unknown) => string | undefined
  t: TranslateFn
  approval: PendingApprovalInteraction | null
  onOpenFullSession: () => void
  onResolved?: () => void
}

export function SessionApprovalCard({
  resolveLocaleText,
  t,
  approval,
  onOpenFullSession,
  onResolved,
}: SessionApprovalCardProps) {
  const [busyOutcome, setBusyOutcome] = useState<PendingApprovalOutcome | null>(null)
  const [errorText, setErrorText] = useState<string | null>(null)

  const handleAnswer = async (outcome: 'allowed-once' | 'rejected') => {
    if (!approval || !approval.answerable || busyOutcome !== null) return
    setBusyOutcome(outcome)
    setErrorText(null)
    try {
      await approval.answer(outcome)
      onResolved?.()
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setErrorText(formatText(t, 'sessionApprovalError', { error: msg }))
    } finally {
      setBusyOutcome(null)
    }
  }

  // Fallback mode: Host `pendingInput` reports approval/other, but no local live PendingApproval object
  if (!approval) {
    return (
      <section
        className="dsh-app-center-tray dsh-app-center-approval-tray"
        role="alert"
        aria-live="polite"
      >
        <div className="dsh-app-center-tray-inner dsh-app-center-approval-card-inner">
          <div className="dsh-app-center-approval-meta-row">
            <span className="dsh-app-center-pill" data-tone="warn">
              <ShieldAlertIcon size={12} />
              <span>{t('sessionApprovalBadge')}</span>
            </span>
          </div>
          <p className="dsh-app-center-approval-reason">
            {t('sessionApprovalRemoteNotice')}
          </p>
          <div className="dsh-app-center-approval-card-foot">
            <span />
            <button
              type="button"
              className="dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm"
              onClick={onOpenFullSession}
            >
              <span>{t('sessionApprovalGoApprove')}</span>
            </button>
          </div>
        </div>
      </section>
    )
  }

  const reasonText = resolveApprovalReason(resolveLocaleText, approval, t)
  const isBusy = busyOutcome !== null

  return (
    <section
      className="dsh-app-center-tray dsh-app-center-approval-tray"
      role="alert"
      aria-live="polite"
    >
      <div className="dsh-app-center-tray-inner dsh-app-center-approval-card-inner">
        <div className="dsh-app-center-approval-meta-row">
          <div className="dsh-app-center-chip-row">
            <span className="dsh-app-center-pill" data-tone="warn">
              <ShieldAlertIcon size={12} />
              <span>{t('sessionApprovalBadge')}</span>
            </span>
            {approval.toolName && (
              <span className="dsh-app-center-pill dsh-app-center-mono">
                {approval.toolName}
              </span>
            )}
          </div>

          <button
            type="button"
            className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
            onClick={onOpenFullSession}
          >
            <ExternalLinkIcon size={12} />
            <span>{t('studioViewFullSession')}</span>
          </button>
        </div>

        <p className="dsh-app-center-approval-reason">{reasonText}</p>

        {errorText && (
          <p className="dsh-app-center-notice" data-kind="error" role="alert" style={{ margin: 0 }}>
            {errorText}
          </p>
        )}

        <div className="dsh-app-center-approval-card-foot">
          <button
            type="button"
            className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
            disabled={isBusy || !approval.answerable}
            onClick={() => void handleAnswer('rejected')}
          >
            {busyOutcome === 'rejected' && <QuietSpinner size={12} />}
            <span>
              {busyOutcome === 'rejected' ? t('sessionApprovalResolving') : t('sessionApprovalReject')}
            </span>
          </button>

          <button
            type="button"
            className="dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm"
            disabled={isBusy || !approval.answerable}
            onClick={() => void handleAnswer('allowed-once')}
          >
            {busyOutcome === 'allowed-once' && <QuietSpinner size={12} />}
            <span>
              {busyOutcome === 'allowed-once'
                ? t('sessionApprovalResolving')
                : t('sessionApprovalAllowOnce')}
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}
