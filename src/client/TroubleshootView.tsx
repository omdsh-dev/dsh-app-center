/**
 * Auto-Troubleshoot & System Health View (`TroubleshootView.tsx`):
 * Reached either from Settings Center or directly via cross-window deep-link
 * when an external standalone APP fails to connect to DeepSeek Harness.
 * Uses only DSH theme tokens (no hard-coded hex/rgb colors).
 */
import React, { useCallback, useEffect, useState } from 'react'
import { ArrowLeftIcon, CheckIcon, QuietSpinner, RefreshIcon, ShieldAlertIcon } from './icons'
import { formatText } from './locale'
import { callAppCenterRpc } from './rpc'
import type {
  DiagnosticCheckItem,
  DiagnosticsReport,
  DshClientContext,
  TranslateFn,
} from './types'

export interface TroubleshootViewProps {
  ctx: DshClientContext
  t: TranslateFn
  initialError?: string
  fromAppId?: string
  onBack: () => void
  onFixed?: () => void
}

function statusTone(status: DiagnosticCheckItem['status']): 'success' | 'warn' | 'muted' {
  if (status === 'ok') return 'success'
  if (status === 'warn') return 'warn'
  return 'warn'
}

export function TroubleshootView({
  ctx,
  t,
  initialError,
  fromAppId,
  onBack,
  onFixed,
}: TroubleshootViewProps) {
  const [report, setReport] = useState<DiagnosticsReport | null>(null)
  const [checking, setChecking] = useState(true)
  const [fixing, setFixing] = useState(false)
  const [showTechDetails, setShowTechDetails] = useState(false)
  const [notice, setNotice] = useState<{ kind: 'status' | 'error'; text: string } | null>(null)

  const runCheck = useCallback(async () => {
    setChecking(true)
    try {
      const next = await callAppCenterRpc(ctx, 'runDiagnostics', undefined)
      setReport(next)
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'troubleshootError', { error: msg }) })
    } finally {
      setChecking(false)
    }
  }, [ctx, t])

  useEffect(() => {
    void runCheck()
  }, [runCheck])

  const handleAutoFix = async (checkIds?: string[]) => {
    if (fixing) return
    setFixing(true)
    setNotice(null)
    try {
      const res = await callAppCenterRpc(ctx, 'autoFixDiagnostics', checkIds ? { checkIds } : undefined)
      setReport(res.report)
      setNotice({
        kind: 'status',
        text: res.fixed.length > 0 ? t('troubleshootFixDone') : t('troubleshootNothingToFix'),
      })
      onFixed?.()
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'troubleshootError', { error: msg }) })
    } finally {
      setFixing(false)
    }
  }

  const hasFixableIssue = Boolean(
    report?.checks.some((c) => c.status !== 'ok' && c.fixable),
  )

  return (
    <div className="dsh-app-center-view">
      <header className="dsh-app-center-topbar" data-window-drag="">
        <div className="dsh-app-center-topbar-left">
          <nav className="dsh-app-center-breadcrumb" aria-label="Breadcrumb">
            <button
              type="button"
              className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
              onClick={onBack}
            >
              <ArrowLeftIcon size={13} />
              <span>{t('backToList')}</span>
            </button>
            <span className="dsh-app-center-breadcrumb-sep" aria-hidden="true">/</span>
            <h1 className="dsh-app-center-breadcrumb-current" style={{ margin: 0, fontSize: 'inherit' }}>
              {t('troubleshootTitle')}
            </h1>
          </nav>
        </div>

        <div className="dsh-app-center-topbar-right">
          <button
            type="button"
            className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
            disabled={checking || fixing}
            onClick={() => void runCheck()}
          >
            {checking ? <QuietSpinner size={12} /> : <RefreshIcon size={12} />}
            <span>{checking ? t('troubleshootChecking') : t('troubleshootRecheck')}</span>
          </button>
          <button
            type="button"
            className="dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm"
            disabled={checking || fixing || !report}
            onClick={() => void handleAutoFix()}
          >
            {fixing ? <QuietSpinner size={12} /> : <CheckIcon size={12} />}
            <span>{fixing ? t('troubleshootFixing') : t('troubleshootAutoFixAll')}</span>
          </button>
        </div>
      </header>

      <div className="dsh-app-center-scroll">
        <div className="dsh-app-center-container-settings dsh-app-center-settings">
          {notice && (
            <p
              className="dsh-app-center-notice"
              data-kind={notice.kind}
              role={notice.kind === 'error' ? 'alert' : 'status'}
            >
              {notice.text}
            </p>
          )}

          {initialError && (
            <div className="dsh-app-center-tray">
              <div className="dsh-app-center-tray-inner" style={{ padding: '14px 16px' }}>
                <div className="dsh-app-center-chip-row" style={{ marginBottom: '6px' }}>
                  <ShieldAlertIcon size={14} />
                  <strong>{t('troubleshootIncomingTitle')}</strong>
                  {fromAppId && <span className="dsh-app-center-pill">{fromAppId}</span>}
                </div>
                <p style={{ margin: 0, fontSize: '12.5px', opacity: 0.85 }}>{initialError}</p>
              </div>
            </div>
          )}

          <section className="dsh-app-center-settings-group">
            <div className="dsh-app-center-settings-group-head">
              <h2 className="dsh-app-center-settings-label">
                {report
                  ? report.overall === 'ok'
                    ? t('troubleshootOverallOk')
                    : t('troubleshootOverallAttention')
                  : t('troubleshootChecking')}
              </h2>
              <button
                type="button"
                className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
                onClick={() => setShowTechDetails((prev) => !prev)}
              >
                {showTechDetails ? t('troubleshootHideDetails') : t('troubleshootShowDetails')}
              </button>
            </div>

            {checking && !report ? (
              <div className="dsh-app-center-loading-state">
                <QuietSpinner size={16} />
                <span>{t('troubleshootChecking')}</span>
              </div>
            ) : report ? (
              <div className="dsh-app-center-settings-card">
                {report.checks.map((item) => (
                  <div key={item.id} className="dsh-app-center-settings-row">
                    <div className="dsh-app-center-settings-row-info">
                      <div className="dsh-app-center-settings-row-title">{item.title}</div>
                      <div className="dsh-app-center-settings-row-desc">{item.summary}</div>
                      {showTechDetails && item.detail && (
                        <div className="dsh-app-center-settings-row-desc dsh-app-center-mono" style={{ marginTop: '4px' }}>
                          {item.detail}
                        </div>
                      )}
                    </div>
                    <div className="dsh-app-center-chip-row">
                      {item.status !== 'ok' && item.fixable && (
                        <button
                          type="button"
                          className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                          disabled={fixing}
                          onClick={() => void handleAutoFix([item.id])}
                        >
                          {t('troubleshootFixOne')}
                        </button>
                      )}
                      <span
                        className="dsh-app-center-status-inline"
                        data-tone={statusTone(item.status)}
                      >
                        <span
                          className="dsh-app-center-dot"
                          data-state={item.status === 'ok' ? 'online' : 'warn'}
                          aria-hidden="true"
                        />
                        <span>
                          {item.status === 'ok'
                            ? t('troubleshootStatusOk')
                            : item.status === 'warn'
                              ? t('troubleshootStatusWarn')
                              : t('troubleshootStatusError')}
                        </span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : null}

            {report && !hasFixableIssue && report.overall === 'ok' && (
              <p className="dsh-app-center-settings-row-desc" style={{ marginTop: '8px' }}>
                {t('troubleshootAllGoodHint')}
              </p>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}
