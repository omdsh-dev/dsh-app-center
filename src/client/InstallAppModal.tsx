/**
 * External App Install Modal (`InstallAppModal.tsx`):
 * Supports installing DSH apps from:
 *   - GitHub (`owner/repo` or URL, optional branch/tag & subdirectory)
 *   - npm (`pkg` or `@scope/pkg@version`)
 *   - Archive (`.zip`, `.tar.gz`, `.tgz` via native picker or path input)
 *   - Local folder (via native picker or path input)
 *
 * Two-step flow:
 *   1. Inspect & Preview -> calls `inspectInstallSource`, renders candidate card(s),
 *      read-only capability risk chips, displayMode selector (default `sidebar`),
 *      and optional custom app name.
 *   2. Confirm Install -> calls `confirmInstallApp`, refreshes apps & sidebar slots,
 *      and offers immediate open CTA!
 */
import React, { useCallback, useEffect, useId, useRef, useState } from 'react'
import type { AppCenterApi } from './contract/slots'
import {
  AppFallbackIcon,
  AppWindowIcon,
  ArchiveIcon,
  CheckIcon,
  CloseIcon,
  FloatingPanelIcon,
  FolderIcon,
  LayersIcon,
  LayoutSidebarIcon,
  PackageIcon,
  PlayIcon,
  QuietSpinner,
} from './icons'
import { formatText } from './locale'
import { resolveAppIconUrl } from './rpc'
import {
  HIGH_RISK_CAPABILITIES,
  type AppCapabilityKey,
  type AppDisplayMode,
  type AppSummary,
  type InstallAppCandidate,
  type InstallPreviewPayload,
  type InstallSourceType,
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

export interface InstallAppModalProps {
  api: AppCenterApi
  t: TranslateFn
  open: boolean
  onClose: () => void
  onInstalled: (app: AppSummary) => Promise<void> | void
  onOpenInstalledApp: (app: AppSummary) => void
}

const SOURCE_TABS: readonly { id: InstallSourceType; labelKey: string }[] = [
  { id: 'github', labelKey: 'installTabGithub' },
  { id: 'npm', labelKey: 'installTabNpm' },
  { id: 'archive', labelKey: 'installTabArchive' },
  { id: 'local', labelKey: 'installTabLocal' },
]

export function InstallAppModal({
  api,
  t,
  open,
  onClose,
  onInstalled,
  onOpenInstalledApp,
}: InstallAppModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const titleId = useId()

  const [sourceType, setSourceType] = useState<InstallSourceType>('github')
  const [location, setLocation] = useState('')
  const [refInput, setRefInput] = useState('')
  const [subpathInput, setSubpathInput] = useState('')

  const [inspecting, setInspecting] = useState(false)
  const [pickingPath, setPickingPath] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [preview, setPreview] = useState<InstallPreviewPayload | null>(null)
  const [selectedIndex, setSelectedIndex] = useState<number>(0)
  const [displayMode, setDisplayMode] = useState<AppDisplayMode>('sidebar')
  const [customName, setCustomName] = useState('')
  const [overwrite, setOverwrite] = useState(false)
  const [installedApp, setInstalledApp] = useState<AppSummary | null>(null)

  const cancelActiveStaging = useCallback(
    (stagingId?: string) => {
      if (!stagingId) return
      void api.cancelInstallStaging(stagingId).catch(() => {})
    },
    [api],
  )

  const resetModal = useCallback(() => {
    setError(null)
    setPreview(null)
    setSelectedIndex(0)
    setDisplayMode('sidebar')
    setCustomName('')
    setOverwrite(false)
    setInstalledApp(null)
    setInspecting(false)
    setConfirming(false)
  }, [])

  const handleClose = useCallback(() => {
    if (preview && !installedApp) {
      cancelActiveStaging(preview.stagingId)
    }
    resetModal()
    onClose()
  }, [preview, installedApp, cancelActiveStaging, resetModal, onClose])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  const activeCandidate: InstallAppCandidate | undefined = preview?.candidates[selectedIndex]
    ?? preview?.candidates[0]

  useEffect(() => {
    if (!activeCandidate) return
    setDisplayMode(
      activeCandidate.hasMainView
        ? activeCandidate.suggestedDisplayMode || 'sidebar'
        : activeCandidate.suggestedDisplayMode === 'floating'
          ? 'floating'
          : 'app',
    )
    setCustomName(activeCandidate.name)
    setOverwrite(Boolean(activeCandidate.alreadyInstalled))
  }, [activeCandidate])

  const handlePickLocal = async (kind: 'directory' | 'archive') => {
    if (pickingPath) return
    setPickingPath(true)
    setError(null)
    try {
      const res = await api.pickLocalInstallPath(kind)
      if (res.path) {
        setLocation(res.path)
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setError(msg)
    } finally {
      setPickingPath(false)
    }
  }

  const handleInspect = async (event: React.FormEvent) => {
    event.preventDefault()
    const trimmed = location.trim()
    if (!trimmed) {
      setError(t('installLocationRequired'))
      return
    }
    if (inspecting) return
    setInspecting(true)
    setError(null)
    try {
      const res = await api.inspectInstallSource({
        sourceType,
        location: trimmed,
        ...(sourceType === 'github' && refInput.trim() ? { ref: refInput.trim() } : {}),
        ...(sourceType === 'github' && subpathInput.trim() ? { subpath: subpathInput.trim() } : {}),
      })
      if (!Array.isArray(res.candidates) || res.candidates.length === 0) {
        cancelActiveStaging(res.stagingId)
        setError(formatText(t, 'installInspectError', { error: 'No valid app.json found' }))
        return
      }
      setPreview(res)
      setSelectedIndex(0)
      const first = res.candidates[0]
      if (first) {
        setDisplayMode(
          first.hasMainView
            ? first.suggestedDisplayMode || 'sidebar'
            : first.suggestedDisplayMode === 'floating'
              ? 'floating'
              : 'app',
        )
        setCustomName(first.name)
        setOverwrite(Boolean(first.alreadyInstalled))
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setError(formatText(t, 'installInspectError', { error: msg }))
    } finally {
      setInspecting(false)
    }
  }

  const handleConfirm = async () => {
    if (!preview || !activeCandidate || confirming) return
    setConfirming(true)
    setError(null)
    try {
      const res = await api.confirmInstallApp({
        stagingId: preview.stagingId,
        candidateIndex: activeCandidate.index,
        name: customName.trim() || activeCandidate.name,
        displayMode: activeCandidate.hasMainView
          ? displayMode
          : activeCandidate.suggestedDisplayMode === 'floating'
            ? 'floating'
            : 'app',
        overwrite,
      })
      setInstalledApp(res.app)
      await onInstalled(res.app)
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setError(formatText(t, 'installConfirmError', { error: msg }))
    } finally {
      setConfirming(false)
    }
  }

  const handleChangeSourceTab = (next: InstallSourceType) => {
    if (next === sourceType) return
    setSourceType(next)
    setLocation('')
    setRefInput('')
    setSubpathInput('')
    setError(null)
  }

  const handleBackToSource = () => {
    if (preview) {
      cancelActiveStaging(preview.stagingId)
    }
    setPreview(null)
    setError(null)
  }

  if (!open) return null

  const candidateIconUrl = activeCandidate ? resolveAppIconUrl(activeCandidate) : null
  const candidateCaps = activeCandidate
    ? DISPLAY_AI_CAPABILITIES.filter((key) => Boolean(activeCandidate.capabilities?.[key]))
    : []

  return (
    <dialog
      ref={dialogRef}
      className="dsh-app-center-dialog dsh-app-center-dialog-wide"
      aria-modal="true"
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault()
        handleClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) handleClose()
      }}
    >
      <div className="dsh-app-center-dialog-content">
        <div className="dsh-app-center-dialog-header">
          <h2 id={titleId} className="dsh-app-center-dialog-title">
            {t('installModalTitle')}
          </h2>
          <button
            type="button"
            className="dsh-app-center-icon-button"
            aria-label={t('dialogClose')}
            title={t('dialogClose')}
            onClick={handleClose}
          >
            <CloseIcon size={16} />
          </button>
        </div>

        {error && (
          <p className="dsh-app-center-notice dsh-app-center-modal-notice" data-kind="error" role="alert">
            {error}
          </p>
        )}

        {/* Step 3: Installed confirmation */}
        {installedApp ? (
          <div className="dsh-app-center-install-done">
            <div className="dsh-app-center-completion-icon" aria-hidden="true">
              <CheckIcon size={18} />
            </div>
            <div className="dsh-app-center-install-done-text">
              <h3 className="dsh-app-center-completion-title">
                {formatText(t, 'installSuccessTitle', { name: installedApp.name })}
              </h3>
              <p className="dsh-app-center-completion-desc">{t('installSuccessDesc')}</p>
            </div>
            <div className="dsh-app-center-dialog-actions">
              <button
                type="button"
                className="dsh-app-center-button dsh-app-center-button-subtle"
                onClick={handleClose}
              >
                {t('dialogClose')}
              </button>
              <button
                type="button"
                className="dsh-app-center-button dsh-app-center-button-primary"
                onClick={() => {
                  const target = installedApp
                  handleClose()
                  onOpenInstalledApp(target)
                }}
              >
                <PlayIcon size={12} />
                <span>{t('installOpenNow')}</span>
              </button>
            </div>
          </div>
        ) : !preview ? (
          /* Step 1: Source selection & input */
          <form className="dsh-app-center-modal-form" onSubmit={(e) => void handleInspect(e)}>
            <div className="dsh-app-center-tabstrip" role="tablist">
              {SOURCE_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={sourceType === tab.id}
                  className="dsh-app-center-tab"
                  onClick={() => handleChangeSourceTab(tab.id)}
                >
                  {tab.id === 'npm' && <PackageIcon size={13} />}
                  {tab.id === 'archive' && <ArchiveIcon size={13} />}
                  {tab.id === 'local' && <FolderIcon size={13} />}
                  <span>{t(tab.labelKey)}</span>
                </button>
              ))}
            </div>

            <div className="dsh-app-center-field-group">
              <div className="dsh-app-center-input-row">
                <input
                  type="text"
                  className="dsh-app-center-text-input"
                  value={location}
                  placeholder={
                    sourceType === 'github'
                      ? t('installGithubPlaceholder')
                      : sourceType === 'npm'
                        ? t('installNpmPlaceholder')
                        : sourceType === 'archive'
                          ? t('installArchivePlaceholder')
                          : t('installLocalPlaceholder')
                  }
                  disabled={inspecting}
                  autoFocus
                  onChange={(e) => {
                    setLocation(e.target.value)
                    if (error) setError(null)
                  }}
                />
                {(sourceType === 'archive' || sourceType === 'local') && (
                  <button
                    type="button"
                    className="dsh-app-center-button dsh-app-center-button-subtle"
                    disabled={pickingPath || inspecting}
                    onClick={() => void handlePickLocal(sourceType === 'archive' ? 'archive' : 'directory')}
                  >
                    <FolderIcon size={13} />
                    <span>
                      {sourceType === 'archive' ? t('installBrowseFile') : t('installBrowseFolder')}
                    </span>
                  </button>
                )}
              </div>

              {sourceType === 'github' && (
                <div className="dsh-app-center-field-grid-2">
                  <label className="dsh-app-center-field">
                    <span className="dsh-app-center-field-label">{t('installGithubRefLabel')}</span>
                    <input
                      type="text"
                      className="dsh-app-center-text-input"
                      value={refInput}
                      placeholder={t('installGithubRefPlaceholder')}
                      disabled={inspecting}
                      onChange={(e) => setRefInput(e.target.value)}
                    />
                  </label>
                  <label className="dsh-app-center-field">
                    <span className="dsh-app-center-field-label">{t('installGithubSubpathLabel')}</span>
                    <input
                      type="text"
                      className="dsh-app-center-text-input"
                      value={subpathInput}
                      placeholder={t('installGithubSubpathPlaceholder')}
                      disabled={inspecting}
                      onChange={(e) => setSubpathInput(e.target.value)}
                    />
                  </label>
                </div>
              )}
            </div>

            <div className="dsh-app-center-dialog-actions">
              <button
                type="button"
                className="dsh-app-center-button dsh-app-center-button-subtle"
                disabled={inspecting}
                onClick={handleClose}
              >
                {t('cancel')}
              </button>
              <button
                type="submit"
                className="dsh-app-center-button dsh-app-center-button-primary"
                disabled={inspecting || location.trim().length === 0}
                aria-busy={inspecting || undefined}
              >
                {inspecting && <QuietSpinner size={13} />}
                <span>{inspecting ? t('installInspecting') : t('installInspectAction')}</span>
              </button>
            </div>
          </form>
        ) : (
          /* Step 2: Candidate preview & display mode configuration */
          <div className="dsh-app-center-modal-form">
            {preview.candidates.length > 1 && (
              <div className="dsh-app-center-field">
                <span className="dsh-app-center-field-label">{t('installCandidatesTitle')}</span>
                <div className="dsh-app-center-candidate-list" role="radiogroup">
                  {preview.candidates.map((cand, idx) => (
                    <button
                      key={`${cand.id}:${idx}`}
                      type="button"
                      role="radio"
                      aria-checked={selectedIndex === idx}
                      className="dsh-app-center-candidate-option"
                      data-selected={selectedIndex === idx ? 'true' : undefined}
                      onClick={() => setSelectedIndex(idx)}
                    >
                      <span className="dsh-app-center-candidate-option-name">{cand.name}</span>
                      <span className="dsh-app-center-mono dsh-app-center-num">v{cand.version}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeCandidate && (
              <>
                <div className="dsh-app-center-tray">
                  <div className="dsh-app-center-tray-inner dsh-app-center-install-preview-card">
                    <div className="dsh-app-center-app-card-top">
                      <div className="dsh-app-center-squircle" aria-hidden="true">
                        {candidateIconUrl ? (
                          <img src={candidateIconUrl} alt="" />
                        ) : (
                          <AppFallbackIcon size={21} />
                        )}
                      </div>
                      <div className="dsh-app-center-app-info">
                        <div className="dsh-app-center-app-name-row">
                          <span className="dsh-app-center-app-name">{activeCandidate.name}</span>
                          <span className="dsh-app-center-pill dsh-app-center-num">
                            v{activeCandidate.version}
                          </span>
                          <span className="dsh-app-center-pill">
                            {t(`installSourceKind_${activeCandidate.source.kind}`)}
                          </span>
                        </div>
                        <p className="dsh-app-center-app-desc">
                          {activeCandidate.description || t('noDescription')}
                        </p>
                      </div>
                    </div>

                    {candidateCaps.length > 0 && (
                      <div className="dsh-app-center-chip-row">
                        {candidateCaps.map((cap) => (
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

                {/* Display Mode Picker */}
                <div className="dsh-app-center-field">
                  <span className="dsh-app-center-field-label">{t('displayModeLabel')}</span>
                  {!activeCandidate.hasMainView && activeCandidate.suggestedDisplayMode === 'floating' ? (
                    <div className="dsh-app-center-tray">
                      <div className="dsh-app-center-tray-inner dsh-app-center-floating-confirm-card">
                        <div className="dsh-app-center-floating-confirm-head">
                          <span className="dsh-app-center-pill" data-tone="business">
                            <FloatingPanelIcon size={11} />
                            <span>{t('installConfirmFloatingBadge')}</span>
                          </span>
                        </div>
                        <p className="dsh-app-center-floating-confirm-text">
                          {t('installConfirmFloatingNotice')}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <>
                      {!activeCandidate.hasMainView && (
                        <p className="dsh-app-center-field-hint">{t('displayModeNoMainViewHint')}</p>
                      )}
                      <div className="dsh-app-center-display-grid" role="radiogroup" aria-label={t('displayModeLabel')}>
                        {(
                          [
                            { mode: 'sidebar' as const, icon: LayoutSidebarIcon },
                            { mode: 'app' as const, icon: AppWindowIcon },
                            { mode: 'both' as const, icon: LayersIcon },
                          ] as const
                        ).map(({ mode: itemMode, icon: IconComp }) => {
                          const disabledOption = !activeCandidate.hasMainView && itemMode !== 'app'
                          const selected = displayMode === itemMode
                          return (
                            <button
                              key={itemMode}
                              type="button"
                              role="radio"
                              aria-checked={selected}
                              disabled={disabledOption || confirming}
                              className="dsh-app-center-display-card"
                              data-selected={selected ? 'true' : undefined}
                              onClick={() => setDisplayMode(itemMode)}
                            >
                              <IconComp size={15} />
                              <span className="dsh-app-center-display-card-title">
                                {t(`displayMode_${itemMode}`)}
                              </span>
                            </button>
                          )
                        })}
                      </div>
                    </>
                  )}
                </div>

                <label className="dsh-app-center-field">
                  <span className="dsh-app-center-field-label">{t('installCustomNameLabel')}</span>
                  <input
                    type="text"
                    className="dsh-app-center-text-input"
                    value={customName}
                    placeholder={t('installCustomNamePlaceholder')}
                    disabled={confirming}
                    onChange={(e) => setCustomName(e.target.value)}
                  />
                </label>

                {activeCandidate.alreadyInstalled && (
                  <label className="dsh-app-center-checkbox-row">
                    <input
                      type="checkbox"
                      checked={overwrite}
                      disabled={confirming}
                      onChange={(e) => setOverwrite(e.target.checked)}
                    />
                    <span>{t('installOverwriteLabel')}</span>
                  </label>
                )}
              </>
            )}

            <div className="dsh-app-center-dialog-actions dsh-app-center-dialog-actions-split">
              <button
                type="button"
                className="dsh-app-center-button dsh-app-center-button-ghost"
                disabled={confirming}
                onClick={handleBackToSource}
              >
                {t('installBackToSource')}
              </button>
              <div className="dsh-app-center-dialog-actions-group">
                <button
                  type="button"
                  className="dsh-app-center-button dsh-app-center-button-subtle"
                  disabled={confirming}
                  onClick={handleClose}
                >
                  {t('cancel')}
                </button>
                <button
                  type="button"
                  className="dsh-app-center-button dsh-app-center-button-primary"
                  disabled={confirming || (Boolean(activeCandidate?.alreadyInstalled) && !overwrite)}
                  aria-busy={confirming || undefined}
                  onClick={() => void handleConfirm()}
                >
                  {confirming && <QuietSpinner size={13} />}
                  <span>{confirming ? t('installConfirming') : t('installConfirmAction')}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </dialog>
  )
}
