/**
 * Version B Frameless App Detail (`AppDetail.tsx`):
 * - Full-bleed borderless top bar: `‹ APP 中心 / <AppName>` on left;
 *   subtle「重装并重启」(`repackApp({ appId, relaunch: true })`) + `⋯` overflow
 *   menu (`仅重新打包`, `在 Finder 显示源码`, `在 Finder 显示应用`, `卸载删除`).
 * - Frameless Hero (NO outer card box; separated from Conversations by a crisp
 *   `1px solid var(--ui-line-hairline)` divider) with primary blue「打开」+
 *   soft-subtle「继续对话修改」+ quiet read-only AI capability tags (ZERO switches!).
 * - Unified Conversations (`构建与迭代` / `运行记录`):
 *   - Clicking a `构建与迭代` row re-enters `CreateStudio` Stage 2 directly!
 *   - Compact `↗` button on the right of each row opens the raw DSH full chat.
 *   - `运行记录` rows open directly in DSH full chat.
 */
import React, { useCallback, useEffect, useId, useRef, useState } from 'react'
import {
  AppFallbackIcon,
  ArrowLeftIcon,
  CloseIcon,
  ExternalLinkIcon,
  FolderIcon,
  MoreHorizontalIcon,
  PlayIcon,
  QuietSpinner,
  RefreshIcon,
  TrashIcon,
} from './icons'
import { formatText } from './locale'
import { callAppCenterRpc, openDshSession, resolveAppIconUrl } from './rpc'
import {
  HIGH_RISK_CAPABILITIES,
  type AppCapabilityKey,
  type AppDetail as AppDetailData,
  type AppSessionInfo,
  type DshClientContext,
  type TranslateFn,
} from './types'

const DISPLAY_AI_CAPABILITIES: readonly AppCapabilityKey[] = [
  'agent',
  'stt',
  'tts',
  'cua',
  'schedule',
  'mcp',
  'skills',
]

export interface AppDetailProps {
  ctx: DshClientContext
  t: TranslateFn
  appId: string
  onBack: () => void
  onDeleted: (appName: string) => void
  onRequestIterate: (appId: string, appName: string) => void
  onOpenBuildSession: (
    appId: string,
    appName: string,
    sessionId: string,
    initialPrompt?: string,
  ) => void
}

function formatUpdatedAt(value?: string | number): string {
  if (value === undefined || value === null || value === '') return ''
  const ts = typeof value === 'number' ? value : Date.parse(value)
  if (!Number.isFinite(ts)) return ''
  try {
    return new Intl.DateTimeFormat(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(ts))
  } catch {
    return ''
  }
}

export function AppDetail({
  ctx,
  t,
  appId,
  onBack,
  onDeleted,
  onRequestIterate,
  onOpenBuildSession,
}: AppDetailProps) {
  const [detail, setDetail] = useState<AppDetailData | null>(null)
  const [loading, setLoading] = useState(true)
  const [notice, setNotice] = useState<{ kind: 'status' | 'error'; text: string } | null>(null)
  const [busyAction, setBusyAction] = useState<string | null>(null)
  const [sessionTab, setSessionTab] = useState<'build' | 'runtime'>('build')
  const [menuOpen, setMenuOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [removeFiles, setRemoveFiles] = useState(true)

  const menuRef = useRef<HTMLDivElement | null>(null)
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const cancelBtnRef = useRef<HTMLButtonElement | null>(null)
  const confirmTitleId = useId()

  const loadDetail = useCallback(async () => {
    setLoading(true)
    try {
      const data = await callAppCenterRpc(ctx, 'getApp', { appId })
      setDetail(data)
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: msg })
    } finally {
      setLoading(false)
    }
  }, [ctx, appId])

  useEffect(() => {
    void loadDetail()
  }, [loadDetail])

  // Close "More" menu on outside click or Escape
  useEffect(() => {
    if (!menuOpen) return undefined
    const onPointerDown = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false)
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (confirmOpen && !dialog.open) {
      dialog.showModal()
      cancelBtnRef.current?.focus()
    }
    if (!confirmOpen && dialog.open) dialog.close()
  }, [confirmOpen])

  useEffect(() => {
    if (!notice || notice.kind !== 'status') return undefined
    const timer = window.setTimeout(() => setNotice(null), 4000)
    return () => window.clearTimeout(timer)
  }, [notice])

  const handleLaunch = async () => {
    if (!detail) return
    setBusyAction('launch')
    try {
      await callAppCenterRpc(ctx, 'launchApp', { appId: detail.app.id })
      setNotice({ kind: 'status', text: formatText(t, 'launchSuccess', { name: detail.app.name }) })
      void loadDetail()
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'launchError', { error: msg }) })
    } finally {
      setBusyAction(null)
    }
  }

  const handleQuit = async () => {
    if (!detail) return
    setBusyAction('quit')
    try {
      await callAppCenterRpc(ctx, 'quitApp', { appId: detail.app.id })
      setNotice({ kind: 'status', text: formatText(t, 'quitSuccess', { name: detail.app.name }) })
      void loadDetail()
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'quitError', { error: msg }) })
    } finally {
      setBusyAction(null)
    }
  }

  const handleRepack = async (relaunch: boolean) => {
    if (!detail) return
    setMenuOpen(false)
    setBusyAction(relaunch ? 'relaunch' : 'repack')
    try {
      const res = await callAppCenterRpc(ctx, 'repackApp', {
        appId: detail.app.id,
        ...(relaunch ? { relaunch: true } : {}),
      })
      setNotice({
        kind: 'status',
        text: relaunch
          ? formatText(t, 'repackRelaunchSuccess', { name: detail.app.name })
          : formatText(t, 'repackSuccess', { path: res.bundlePath }),
      })
      await loadDetail()
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'repackError', { error: msg }) })
    } finally {
      setBusyAction(null)
    }
  }

  const handleRevealInFinder = async (target: 'appDir' | 'bundle') => {
    if (!detail) return
    setMenuOpen(false)
    try {
      await callAppCenterRpc(ctx, 'openPathInFinder', { target, appId: detail.app.id })
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'settingsOpenFinderError', { error: msg }) })
    }
  }

  const handleIterate = () => {
    if (!detail) return
    onRequestIterate(detail.app.id, detail.app.name)
  }

  const handleDeleteConfirm = async () => {
    if (!detail) return
    setBusyAction('delete')
    try {
      await callAppCenterRpc(ctx, 'deleteApp', { appId: detail.app.id, removeFiles })
      setConfirmOpen(false)
      onDeleted(detail.app.name)
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'deleteError', { error: msg }) })
      setConfirmOpen(false)
    } finally {
      setBusyAction(null)
    }
  }

  const app = detail?.app
  const iconUrl = resolveAppIconUrl(app)
  const aiCaps = app
    ? DISPLAY_AI_CAPABILITIES.filter((key) => Boolean(app.capabilities?.[key]))
    : []
  const buildSessions: AppSessionInfo[] = detail?.sessions.build ?? []
  const runtimeSessions: AppSessionInfo[] = detail?.sessions.runtime ?? []
  const activeSessions = sessionTab === 'build' ? buildSessions : runtimeSessions
  const formLabel = app ? t(`formFactor_${app.formFactor || 'window'}`) : ''
  const formMeta = app?.primaryShortcut ? `${formLabel} · ${app.primaryShortcut}` : formLabel

  return (
    <div className="dsh-app-center-view">
      {/* Full-Bleed Borderless Top Bar */}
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
            {app && (
              <>
                <span className="dsh-app-center-breadcrumb-sep" aria-hidden="true">/</span>
                <span className="dsh-app-center-breadcrumb-current" title={app.name}>
                  {app.name}
                </span>
              </>
            )}
          </nav>
        </div>

        {app && (
          <div className="dsh-app-center-topbar-right">
            <button
              type="button"
              className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
              disabled={busyAction !== null}
              onClick={() => void handleRepack(true)}
            >
              {busyAction === 'relaunch' ? <QuietSpinner size={12} /> : <RefreshIcon size={12} />}
              <span>
                {busyAction === 'relaunch'
                  ? t('repackingAndRelaunching')
                  : t('repackAndRelaunch')}
              </span>
            </button>

            <div className="dsh-app-center-menu-wrap" ref={menuRef}>
              <button
                type="button"
                className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm dsh-app-center-button-icon"
                aria-label={t('moreActions')}
                title={t('moreActions')}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                <MoreHorizontalIcon size={15} />
              </button>

              {menuOpen && (
                <div className="dsh-app-center-popover-menu" role="menu">
                  <button
                    type="button"
                    role="menuitem"
                    className="dsh-app-center-menu-item"
                    disabled={busyAction !== null}
                    onClick={() => void handleRepack(false)}
                  >
                    <RefreshIcon size={13} />
                    <span>{busyAction === 'repack' ? t('repackingApp') : t('repackApp')}</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    className="dsh-app-center-menu-item"
                    onClick={() => void handleRevealInFinder('appDir')}
                  >
                    <FolderIcon size={13} />
                    <span>{t('revealSourceInFinder')}</span>
                  </button>
                  {app.bundleInstalled && (
                    <button
                      type="button"
                      role="menuitem"
                      className="dsh-app-center-menu-item"
                      onClick={() => void handleRevealInFinder('bundle')}
                    >
                      <FolderIcon size={13} />
                      <span>{t('revealBundleInFinder')}</span>
                    </button>
                  )}
                  <div className="dsh-app-center-menu-sep" role="separator" />
                  <button
                    type="button"
                    role="menuitem"
                    className="dsh-app-center-menu-item dsh-app-center-menu-item-danger"
                    disabled={busyAction !== null}
                    onClick={() => {
                      setMenuOpen(false)
                      setConfirmOpen(true)
                    }}
                  >
                    <TrashIcon size={13} />
                    <span>{t('uninstallApp')}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      <div className="dsh-app-center-scroll">
        <div className="dsh-app-center-container-detail">
          {notice && (
            <p
              className="dsh-app-center-notice"
              data-kind={notice.kind}
              role={notice.kind === 'error' ? 'alert' : 'status'}
            >
              {notice.text}
            </p>
          )}

          {loading && !app ? (
            <div className="dsh-app-center-loading-state">
              <QuietSpinner size={16} />
              <span>{t('loadingApps')}</span>
            </div>
          ) : app ? (
            <>
              {/* Frameless Editorial Hero (NO outer card box, hairline bottom divider) */}
              <section className="dsh-app-center-detail-hero">
                <div className="dsh-app-center-detail-identity">
                  <div className="dsh-app-center-squircle dsh-app-center-squircle-lg" aria-hidden="true">
                    {iconUrl ? <img src={iconUrl} alt="" /> : <AppFallbackIcon size={26} />}
                  </div>
                  <div className="dsh-app-center-app-info">
                    <div className="dsh-app-center-title-row">
                      <h1 className="dsh-app-center-detail-title">{app.name}</h1>
                      <span
                        className="dsh-app-center-pill"
                        data-tone={app.running ? 'business' : (app.bundleInstalled ? 'success' : undefined)}
                      >
                        {app.running
                          ? t('runningBadge')
                          : app.bundleInstalled
                            ? t('packagedBadge')
                            : t('draftBadge')}
                      </span>
                      <span className="dsh-app-center-form-meta dsh-app-center-num">{formMeta}</span>
                    </div>
                    <p className="dsh-app-center-detail-desc">
                      {app.description || t('noDescription')}
                    </p>

                    {aiCaps.length > 0 && (
                      <div className="dsh-app-center-chip-row" style={{ marginTop: '12px' }}>
                        {aiCaps.map((cap) => (
                          <span
                            key={cap}
                            className="dsh-app-center-chip"
                            data-risk={HIGH_RISK_CAPABILITIES.includes(cap) ? 'high' : undefined}
                          >
                            {t(`cap_${cap}`)}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="dsh-app-center-detail-actions">
                  <button
                    type="button"
                    className="dsh-app-center-button dsh-app-center-button-primary"
                    disabled={busyAction !== null}
                    onClick={() => void handleLaunch()}
                  >
                    <PlayIcon size={12} />
                    <span>
                      {busyAction === 'launch'
                        ? t('openingApp')
                        : app.running
                          ? t('focusApp')
                          : t('openApp')}
                    </span>
                  </button>
                  {app.running && (
                    <button
                      type="button"
                      className="dsh-app-center-button dsh-app-center-button-subtle"
                      disabled={busyAction !== null}
                      onClick={() => void handleQuit()}
                    >
                      <span>{busyAction === 'quit' ? t('quittingApp') : t('quitApp')}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    className="dsh-app-center-button dsh-app-center-button-subtle"
                    disabled={busyAction !== null}
                    onClick={handleIterate}
                  >
                    <span>{t('continueChatModify')}</span>
                  </button>
                </div>
              </section>

              {/* Frameless Unified Conversations Section */}
              <section className="dsh-app-center-detail-sessions" aria-label={t('sessionsTitle')}>
                <div className="dsh-app-center-tabstrip" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={sessionTab === 'build'}
                    className="dsh-app-center-tab"
                    onClick={() => setSessionTab('build')}
                  >
                    <span>{t('sessionsTabBuild')}</span>
                    <span className="dsh-app-center-tab-count">{buildSessions.length}</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={sessionTab === 'runtime'}
                    className="dsh-app-center-tab"
                    onClick={() => setSessionTab('runtime')}
                  >
                    <span>{t('sessionsTabRuntime')}</span>
                    <span className="dsh-app-center-tab-count">{runtimeSessions.length}</span>
                  </button>
                </div>

                <div className="dsh-app-center-session-body">
                  {activeSessions.length === 0 ? (
                    <div className="dsh-app-center-session-empty">
                      {sessionTab === 'build' ? t('sessionsEmptyBuild') : t('sessionsEmptyRuntime')}
                    </div>
                  ) : (
                    <div className="dsh-app-center-session-list">
                      {activeSessions.map((session) => {
                        const displayTitle =
                          session.title || session.initialPrompt || t('sessionUntitled')
                        const isBuildTab = sessionTab === 'build'

                        if (isBuildTab) {
                          return (
                            <div
                              key={session.id}
                              role="button"
                              tabIndex={0}
                              className="dsh-app-center-session-row"
                              onClick={() =>
                                onOpenBuildSession(
                                  app.id,
                                  app.name,
                                  session.id,
                                  session.initialPrompt ?? session.title,
                                )
                              }
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault()
                                  onOpenBuildSession(
                                    app.id,
                                    app.name,
                                    session.id,
                                    session.initialPrompt ?? session.title,
                                  )
                                }
                              }}
                            >
                              <span className="dsh-app-center-session-left">
                                <span
                                  className="dsh-app-center-dot"
                                  data-state={session.running ? 'active' : 'idle'}
                                  aria-hidden="true"
                                />
                                <span className="dsh-app-center-session-title" title={displayTitle}>
                                  {displayTitle}
                                </span>
                                {session.running && (
                                  <span className="dsh-app-center-pill" data-tone="business">
                                    {t('sessionRunning')}
                                  </span>
                                )}
                              </span>

                              <span className="dsh-app-center-session-right">
                                <span>{formatUpdatedAt(session.updatedAt ?? session.createdAt)}</span>
                                <span className="dsh-app-center-session-action-pill">
                                  {t('returnToBuildView')}
                                </span>
                                <button
                                  type="button"
                                  className="dsh-app-center-icon-button"
                                  aria-label={t('openRawSession')}
                                  title={t('openRawSession')}
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    openDshSession(ctx, session.id)
                                  }}
                                >
                                  <ExternalLinkIcon size={13} />
                                </button>
                              </span>
                            </div>
                          )
                        }

                        return (
                          <button
                            key={session.id}
                            type="button"
                            className="dsh-app-center-session-row"
                            onClick={() => openDshSession(ctx, session.id)}
                          >
                            <span className="dsh-app-center-session-left">
                              <span
                                className="dsh-app-center-dot"
                                data-state={session.running ? 'active' : 'idle'}
                                aria-hidden="true"
                              />
                              <span className="dsh-app-center-session-title" title={displayTitle}>
                                {displayTitle}
                              </span>
                              {session.running && (
                                <span className="dsh-app-center-pill" data-tone="business">
                                  {t('sessionRunning')}
                                </span>
                              )}
                            </span>
                            <span className="dsh-app-center-session-right">
                              <span>{formatUpdatedAt(session.updatedAt ?? session.createdAt)}</span>
                              <ExternalLinkIcon size={13} />
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  )}
                </div>
              </section>

              <dialog
                ref={dialogRef}
                className="dsh-app-center-dialog"
                aria-modal="true"
                aria-labelledby={confirmTitleId}
                onCancel={(event) => {
                  event.preventDefault()
                  setConfirmOpen(false)
                }}
                onClick={(event) => {
                  if (event.target === event.currentTarget) setConfirmOpen(false)
                }}
              >
                <div className="dsh-app-center-dialog-content">
                  <div className="dsh-app-center-dialog-header">
                    <h2 id={confirmTitleId} className="dsh-app-center-dialog-title">
                      {formatText(t, 'uninstallConfirmTitle', { name: app.name })}
                    </h2>
                    <button
                      type="button"
                      className="dsh-app-center-icon-button"
                      aria-label={t('dialogClose')}
                      title={t('dialogClose')}
                      onClick={() => setConfirmOpen(false)}
                    >
                      <CloseIcon size={16} />
                    </button>
                  </div>
                  <p className="dsh-app-center-dialog-description">{t('uninstallConfirmBody')}</p>
                  <label className="dsh-app-center-checkbox-row">
                    <input
                      type="checkbox"
                      checked={removeFiles}
                      onChange={(e) => setRemoveFiles(e.target.checked)}
                    />
                    <span>{t('uninstallRemoveFiles')}</span>
                  </label>
                  <div className="dsh-app-center-dialog-actions">
                    <button
                      ref={cancelBtnRef}
                      type="button"
                      className="dsh-app-center-button dsh-app-center-button-subtle"
                      onClick={() => setConfirmOpen(false)}
                    >
                      {t('cancel')}
                    </button>
                    <button
                      type="button"
                      className="dsh-app-center-button dsh-app-center-button-danger-solid"
                      disabled={busyAction === 'delete'}
                      onClick={() => void handleDeleteConfirm()}
                    >
                      {busyAction === 'delete' ? t('deleting') : t('confirmDelete')}
                    </button>
                  </div>
                </div>
              </dialog>
            </>
          ) : null}
        </div>
      </div>
    </div>
  )
}
