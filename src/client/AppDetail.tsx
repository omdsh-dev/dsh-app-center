/**
 * Frameless App Detail (`AppDetail.tsx`):
 * - Top bar: `‹ APP 中心 / <AppName>` on left;
 *   `编辑` (opens `EditAppModal`), optional `检查更新` (for github/npm/builtin apps),
 *   `重装并重启` (when standalone app mode or installed), and `⋯` overflow menu.
 * - Frameless Hero with smart open CTAs (sidebar / standalone / both), display-mode
 *   pill, source pill, read-only AI capability tags, and optional inline update banner.
 * - Unified Conversations (`构建与迭代` / `运行记录`).
 */
import React, { useCallback, useEffect, useId, useRef, useState } from 'react'
import type { AppCenterApi, AppCenterRenderSlot } from './contract/slots'
import { EditAppModal } from './EditAppModal'
import { HotkeyManager } from './HotkeyManager'
import {
  AppFallbackIcon,
  AppWindowIcon,
  ArrowLeftIcon,
  CloseIcon,
  DownloadIcon,
  EditIcon,
  ExternalLinkIcon,
  FolderIcon,
  LayoutSidebarIcon,
  MoreHorizontalIcon,
  PlayIcon,
  QuietSpinner,
  RefreshIcon,
  TrashIcon,
} from './icons'
import { formatText } from './locale'
import { resolveAppIconUrl } from './rpc'
import {
  HIGH_RISK_CAPABILITIES,
  type AppCapabilityKey,
  type AppDetail as AppDetailData,
  type AppProvidedAction,
  type AppSessionInfo,
  type AppSummary,
  type ExposedCapabilityInfo,
  type GlobalHotkeyBinding,
  type HotkeyConflictInfo,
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
  api: AppCenterApi
  openSession: (sessionId: string) => boolean
  renderSlot?: AppCenterRenderSlot
  exposedCapabilities?: readonly ExposedCapabilityInfo[]
  t: TranslateFn
  appId: string
  onBack: () => void
  onDeleted: (appName: string) => void
  onAppUpdated: (updated: AppSummary) => Promise<void> | void
  onOpenSidebarApp: (app: AppSummary) => void
  onRequestIterate: (appId: string, appName: string) => void
  onOpenBuildSession: (
    appId: string,
    appName: string,
    sessionId: string,
    initialPrompt?: string,
  ) => void
}

function summarizeSchema(schema?: Record<string, unknown>): string {
  if (!schema || typeof schema !== 'object') return '{}'
  try {
    return JSON.stringify(schema, null, 2)
  } catch {
    return '{}'
  }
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
  api,
  openSession,
  renderSlot,
  exposedCapabilities,
  t,
  appId,
  onBack,
  onDeleted,
  onAppUpdated,
  onOpenSidebarApp,
  onRequestIterate,
  onOpenBuildSession,
}: AppDetailProps) {
  const [detail, setDetail] = useState<AppDetailData | null>(null)
  const [loading, setLoading] = useState(true)
  const [notice, setNotice] = useState<{ kind: 'status' | 'error'; text: string } | null>(null)
  const [busyAction, setBusyAction] = useState<string | null>(null)
  const [sessionTab, setSessionTab] = useState<'build' | 'runtime'>('build')
  const [menuOpen, setMenuOpen] = useState(false)
  const [editOpen, setEditOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [removeFiles, setRemoveFiles] = useState(true)
  const [hotkeys, setHotkeys] = useState<GlobalHotkeyBinding[]>([])
  const [hotkeyConflicts, setHotkeyConflicts] = useState<HotkeyConflictInfo[]>([])
  const [hotkeyBusy, setHotkeyBusy] = useState(false)
  const [updateInfo, setUpdateInfo] = useState<{
    hasUpdate: boolean
    currentVersion: string
    latestVersion?: string
  } | null>(null)

  const menuRef = useRef<HTMLDivElement | null>(null)
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const cancelBtnRef = useRef<HTMLButtonElement | null>(null)
  const confirmTitleId = useId()

  const [detailCaps, setDetailCaps] = useState<ExposedCapabilityInfo[]>([])

  const loadDetail = useCallback(async () => {
    setLoading(true)
    try {
      const [data, hk, caps] = await Promise.all([
        api.getApp(appId),
        api.listHotkeys().catch(() => null),
        api.listExposedCapabilities(appId).catch(() => null),
      ])
      setDetail(data)
      if (hk) {
        setHotkeys(hk.hotkeys)
        setHotkeyConflicts(hk.conflicts ?? [])
      }
      if (caps && Array.isArray(caps.capabilities)) {
        setDetailCaps(caps.capabilities)
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: msg })
    } finally {
      setLoading(false)
    }
  }, [api, appId])

  const handleSaveHotkey = async (binding: GlobalHotkeyBinding) => {
    if (hotkeyBusy) return
    setHotkeyBusy(true)
    setNotice(null)
    try {
      const res = await api.setHotkey(binding)
      setHotkeys(res.hotkeys)
      setHotkeyConflicts(res.conflicts ?? [])
      setNotice({ kind: 'status', text: t('hotkeysSaved') })
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'hotkeysError', { error: msg }) })
    } finally {
      setHotkeyBusy(false)
    }
  }

  const handleRemoveHotkey = async (id: string) => {
    if (hotkeyBusy) return
    setHotkeyBusy(true)
    setNotice(null)
    try {
      const res = await api.removeHotkey(id)
      setHotkeys(res.hotkeys)
      setHotkeyConflicts(res.conflicts ?? [])
      setNotice({ kind: 'status', text: t('hotkeysRemoved') })
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'hotkeysError', { error: msg }) })
    } finally {
      setHotkeyBusy(false)
    }
  }

  useEffect(() => {
    setUpdateInfo(null)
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
      await api.launchApp(detail.app.id)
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
      await api.quitApp(detail.app.id)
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
      const res = await api.repackApp(detail.app.id, relaunch ? true : undefined)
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

  const handleCheckUpdate = async () => {
    if (!detail) return
    setBusyAction('checkUpdate')
    setNotice(null)
    try {
      const res = await api.checkAppUpdate(detail.app.id)
      setUpdateInfo({
        hasUpdate: res.hasUpdate,
        currentVersion: res.currentVersion,
        latestVersion: res.latestVersion,
      })
      if (!res.hasUpdate) {
        setNotice({
          kind: 'status',
          text: formatText(t, 'updateUpToDateNotice', { current: res.currentVersion }),
        })
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'updateErrorNotice', { error: msg }) })
    } finally {
      setBusyAction(null)
    }
  }

  const handleApplyUpdate = async () => {
    if (!detail) return
    setBusyAction('update')
    setNotice(null)
    try {
      const res = await api.updateInstalledApp(detail.app.id)
      setUpdateInfo(null)
      setNotice({
        kind: 'status',
        text: formatText(t, 'updateSuccessNotice', {
          name: res.app.name,
          version: res.app.version,
        }),
      })
      await onAppUpdated(res.app)
      await loadDetail()
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'updateErrorNotice', { error: msg }) })
    } finally {
      setBusyAction(null)
    }
  }

  const handleRevealInFinder = async (target: 'appDir' | 'bundle') => {
    if (!detail) return
    setMenuOpen(false)
    try {
      await api.openPathInFinder({ target, appId: detail.app.id })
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
      await api.deleteApp(detail.app.id, removeFiles)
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
  const displayMode = app?.displayMode ?? 'app'
  const canSidebar = Boolean(app && app.hasMainView !== false && (displayMode === 'sidebar' || displayMode === 'both'))
  const canStandalone = Boolean(app && (displayMode === 'app' || displayMode === 'both'))
  const canCheckUpdate = Boolean(
    app?.source?.kind === 'github'
    || app?.source?.kind === 'npm'
    || app?.source?.kind === 'builtin',
  )
  const manifestActions: readonly AppProvidedAction[] = detail?.manifest?.provides?.actions ?? []
  const liveCapsForApp = (exposedCapabilities ?? []).filter((item) => item.appId === appId)
  const resolvedCaps: readonly ExposedCapabilityInfo[] =
    detailCaps.length > 0
      ? detailCaps
      : liveCapsForApp.length > 0
        ? liveCapsForApp
        : manifestActions.map((act) => ({
            appId,
            appName: app?.name ?? appId,
            namespace: `app.${appId}`,
            endpoint: `app.${appId}/${act.name}`,
            action: act.name,
            description: act.description,
            mode: act.mode,
            wakeMode: act.wakeMode,
            timeoutMs: act.timeoutMs,
            readOnly: Boolean(act.readOnly),
            inputSchema: act.inputSchema,
            outputSchema: act.outputSchema,
            online: act.mode === 'headless',
          }))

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
              onClick={() => setEditOpen(true)}
            >
              <EditIcon size={12} />
              <span>{t('editAppAction')}</span>
            </button>

            {canCheckUpdate && (
              <button
                type="button"
                className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                disabled={busyAction !== null}
                onClick={() => void handleCheckUpdate()}
              >
                {busyAction === 'checkUpdate' ? <QuietSpinner size={12} /> : <DownloadIcon size={12} />}
                <span>{busyAction === 'checkUpdate' ? t('checkingUpdate') : t('checkUpdateAction')}</span>
              </button>
            )}

            {(canStandalone || app.bundleInstalled) && (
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
            )}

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

            {renderSlot?.('app-center.header.actions', { activeView: 'detail' })}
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

          {updateInfo?.hasUpdate && app && (
            <div className="dsh-app-center-tray dsh-app-center-update-banner">
              <div className="dsh-app-center-tray-inner dsh-app-center-active-build-inner">
                <div className="dsh-app-center-active-build-left">
                  <span className="dsh-app-center-dot" data-state="active" aria-hidden="true" />
                  <span className="dsh-app-center-active-build-name dsh-app-center-num">
                    {formatText(t, 'updateAvailableNotice', {
                      latest: updateInfo.latestVersion || 'latest',
                      current: updateInfo.currentVersion,
                    })}
                  </span>
                </div>
                <button
                  type="button"
                  className="dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm"
                  disabled={busyAction !== null}
                  onClick={() => void handleApplyUpdate()}
                >
                  {busyAction === 'update' ? <QuietSpinner size={12} /> : <DownloadIcon size={12} />}
                  <span>{busyAction === 'update' ? t('updatingApp') : t('updateNowAction')}</span>
                </button>
              </div>
            </div>
          )}

          {loading && !app ? (
            <div className="dsh-app-center-loading-state">
              <QuietSpinner size={16} />
              <span>{t('loadingApps')}</span>
            </div>
          ) : app ? (
            <>
              {/* Frameless Editorial Hero */}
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
                        data-tone={app.running ? 'business' : (app.bundleInstalled || displayMode === 'sidebar' ? 'success' : undefined)}
                      >
                        {app.running
                          ? t('runningBadge')
                          : displayMode === 'sidebar'
                            ? t('displayModeShort_sidebar')
                            : app.bundleInstalled
                              ? t('packagedBadge')
                              : t('draftBadge')}
                      </span>
                    </div>
                    <div className="dsh-app-center-detail-meta dsh-app-center-num">
                      <span>v{app.version}</span>
                      <span aria-hidden="true">·</span>
                      <span>{t(`displayMode_${displayMode}`)}</span>
                      {formMeta && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{formMeta}</span>
                        </>
                      )}
                      {app.source?.kind && app.source.kind !== 'created' && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>
                            {t(`installSourceKind_${app.source.kind}`)}
                            {app.source.location ? ` (${app.source.location})` : ''}
                          </span>
                        </>
                      )}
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
                  {canSidebar && (
                    <button
                      type="button"
                      className="dsh-app-center-button dsh-app-center-button-primary"
                      disabled={busyAction !== null}
                      onClick={() => onOpenSidebarApp(app)}
                    >
                      <LayoutSidebarIcon size={13} />
                      <span>{t('openInSidebar')}</span>
                    </button>
                  )}

                  {canStandalone && (
                    <button
                      type="button"
                      className={
                        canSidebar
                          ? 'dsh-app-center-button dsh-app-center-button-subtle'
                          : 'dsh-app-center-button dsh-app-center-button-primary'
                      }
                      disabled={busyAction !== null}
                      onClick={() => void handleLaunch()}
                    >
                      {canSidebar ? <AppWindowIcon size={13} /> : <PlayIcon size={12} />}
                      <span>
                        {busyAction === 'launch'
                          ? t('openingApp')
                          : app.running
                            ? t('focusApp')
                            : canSidebar
                              ? t('openStandaloneApp')
                              : t('openApp')}
                      </span>
                    </button>
                  )}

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

              {/* Exposed Capabilities (Schema) */}
              {resolvedCaps.length > 0 && (
                <section
                  className="dsh-app-center-detail-capabilities"
                  aria-label={t('detailCapabilitiesSection')}
                >
                  <h2 className="dsh-app-center-settings-label">
                    {t('detailCapabilitiesSection')}
                  </h2>
                  <p className="dsh-app-center-settings-group-hint">
                    {t('detailCapabilitiesDesc')}
                  </p>
                  <div className="dsh-app-center-settings-card">
                    {resolvedCaps.map((cap) => (
                      <div key={cap.endpoint} className="dsh-app-center-cap-item">
                        <div className="dsh-app-center-cap-head">
                          <div className="dsh-app-center-cap-name-row">
                            <span className="dsh-app-center-cap-name dsh-app-center-mono">
                              {cap.endpoint}
                            </span>
                            <span
                              className="dsh-app-center-pill"
                              data-tone={cap.mode === 'headless' ? 'success' : 'business'}
                            >
                              {cap.mode === 'headless'
                                ? t('detailCapabilityMode_headless')
                                : t('detailCapabilityMode_uiRpc')}
                            </span>
                            <span className="dsh-app-center-pill">
                              {cap.readOnly
                                ? t('detailCapabilityReadOnly')
                                : t('detailCapabilityMutating')}
                            </span>
                            {cap.mode === 'ui-rpc' && cap.wakeMode && (
                              <span className="dsh-app-center-pill">
                                {formatText(t, 'detailCapabilityWakeMode', { mode: cap.wakeMode })}
                              </span>
                            )}
                          </div>
                        </div>
                        {cap.description && (
                          <p className="dsh-app-center-cap-desc">{cap.description}</p>
                        )}
                        <div className="dsh-app-center-cap-schemas">
                          <div className="dsh-app-center-cap-schema-box">
                            <span className="dsh-app-center-cap-schema-label">
                              {t('detailCapabilitySchemaInput')}
                            </span>
                            <pre className="dsh-app-center-cap-schema-code">
                              {summarizeSchema(cap.inputSchema)}
                            </pre>
                          </div>
                          {cap.outputSchema && (
                            <div className="dsh-app-center-cap-schema-box">
                              <span className="dsh-app-center-cap-schema-label">
                                {t('detailCapabilitySchemaOutput')}
                              </span>
                              <pre className="dsh-app-center-cap-schema-code">
                                {summarizeSchema(cap.outputSchema)}
                              </pre>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {detail && (
                <div className="dsh-app-center-slot-stack">
                  {renderSlot?.('app-center.app.detail.sections', { app, detail })}
                </div>
              )}

              {/* Per-App Global Shortcuts */}
              <section className="dsh-app-center-detail-hotkeys" aria-label={t('hotkeysDetailSection')}>
                <h2 className="dsh-app-center-settings-label">{t('hotkeysDetailSection')}</h2>
                <HotkeyManager
                  t={t}
                  hotkeys={hotkeys}
                  conflicts={hotkeyConflicts}
                  filterAppId={app.id}
                  defaultActionForNew={
                    detail?.manifest?.runtime?.floating?.enabled || detail?.manifest?.runtime?.floating?.entry
                      ? 'toggle-floating'
                      : 'focus-app'
                  }
                  busy={hotkeyBusy}
                  onSaveBinding={handleSaveHotkey}
                  onRemoveBinding={handleRemoveHotkey}
                />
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
                                    openSession(session.id)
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
                            onClick={() => openSession(session.id)}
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

              <EditAppModal
                api={api}
                t={t}
                app={app}
                open={editOpen}
                onClose={() => setEditOpen(false)}
                onSaved={async (updated) => {
                  setNotice({
                    kind: 'status',
                    text: formatText(t, 'editSaveSuccess', { name: updated.name }),
                  })
                  await onAppUpdated(updated)
                  await loadDetail()
                }}
              />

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
