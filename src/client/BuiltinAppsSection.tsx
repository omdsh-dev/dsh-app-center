/**
 * Built-in Recommended Apps Section (`BuiltinAppsSection.tsx`):
 * Apple / Linear / Craft editorial 2-column showcase of flagship 6 built-in apps.
 *
 * Universal Explicit Install Confirmation Modal:
 * - Clicking "安装" on ANY app (multi-mode, floating-only, or standalone-only)
 *   ALWAYS opens the confirmation modal requiring explicit user confirmation!
 * - Floating-only apps (`!hasMainView && suggestedDisplayMode === 'floating'`) explicitly
 *   explain that only the floating panel & global shortcut will be installed (without
 *   occupying the sidebar), showing their shortcut and declared capability chips.
 */
import React, { useEffect, useId, useMemo, useRef, useState } from 'react'
import {
  AppFallbackIcon,
  AppWindowIcon,
  CheckIcon,
  CloseIcon,
  DownloadIcon,
  FloatingPanelIcon,
  KeyboardIcon,
  LayersIcon,
  LayoutSidebarIcon,
  PlayIcon,
  QuietSpinner,
  RefreshIcon,
} from './icons'
import { formatText } from './locale'
import { resolveAppIconUrl } from './rpc'
import {
  HIGH_RISK_CAPABILITIES,
  type AppCapabilityKey,
  type AppDisplayMode,
  type AppSummary,
  type BuiltinAppCatalogItem,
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

export interface BuiltinAppsSectionProps {
  t: TranslateFn
  builtins: readonly BuiltinAppCatalogItem[]
  installedApps: readonly AppSummary[]
  busyId: string | null
  hideHeader?: boolean
  hideInstalled?: boolean
  searchQuery?: string
  onShowAllInstalled?: () => void
  onClearSearch?: () => void
  onInstall: (builtin: BuiltinAppCatalogItem, displayMode: AppDisplayMode, overwrite?: boolean) => Promise<void>
  onOpenApp: (app: AppSummary) => void
}

function BuiltinMiniPreview({ builtin, t }: { builtin: BuiltinAppCatalogItem; t: TranslateFn }) {
  const idLower = builtin.id.toLowerCase()

  if (idLower.includes('knowledge') || idLower.includes('doc')) {
    return (
      <div className="dsh-app-center-mini-stage dsh-app-center-mini-stage-builtin" aria-hidden="true">
        <div className="dsh-app-center-mini-builtin-doc">
          <div className="dsh-app-center-mini-builtin-doc-side">
            <span className="dsh-app-center-mini-skel" style={{ width: '72%' }} />
            <span className="dsh-app-center-mini-builtin-nav-active" />
            <span className="dsh-app-center-mini-skel" style={{ width: '58%' }} />
            <span className="dsh-app-center-mini-skel" style={{ width: '68%' }} />
          </div>
          <div className="dsh-app-center-mini-builtin-doc-main">
            <div className="dsh-app-center-mini-builtin-bar">
              <span className="dsh-app-center-mini-title">{t('builtinPreviewKnowledgeBadge')}</span>
              <span className="dsh-app-center-mini-kbd">{t('builtinPreviewKnowledgeExport')}</span>
            </div>
            <span className="dsh-app-center-mini-skel" style={{ width: '90%' }} />
            <span className="dsh-app-center-mini-skel" style={{ width: '76%' }} />
            <span className="dsh-app-center-mini-skel" style={{ width: '52%' }} />
          </div>
        </div>
      </div>
    )
  }

  if (idLower.includes('paper') || idLower.includes('pdf') || idLower.includes('reader')) {
    return (
      <div className="dsh-app-center-mini-stage dsh-app-center-mini-stage-builtin" aria-hidden="true">
        <div className="dsh-app-center-mini-builtin-paper">
          <div className="dsh-app-center-mini-builtin-paper-page">
            <div className="dsh-app-center-mini-builtin-bar">
              <span className="dsh-app-center-mini-title">{t('builtinPreviewPaperBadge')}</span>
              <span className="dsh-app-center-mini-play">{t('builtinPreviewPaperAsk')}</span>
            </div>
            <div className="dsh-app-center-mini-builtin-cols">
              <div className="dsh-app-center-mini-builtin-col">
                <span className="dsh-app-center-mini-skel" style={{ width: '92%' }} />
                <span className="dsh-app-center-mini-builtin-hl" />
                <span className="dsh-app-center-mini-skel" style={{ width: '74%' }} />
              </div>
              <div className="dsh-app-center-mini-builtin-col">
                <span className="dsh-app-center-mini-skel" style={{ width: '82%' }} />
                <span className="dsh-app-center-mini-skel" style={{ width: '88%' }} />
                <span className="dsh-app-center-mini-skel" style={{ width: '60%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (idLower.includes('live-island') || idLower.includes('island')) {
    return (
      <div className="dsh-app-center-mini-stage dsh-app-center-mini-stage-builtin" aria-hidden="true">
        <div className="dsh-app-center-mini-builtin-island">
          <div className="dsh-app-center-mini-island-pill">
            <span className="dsh-app-center-mini-island-dot" />
            <span className="dsh-app-center-mini-title">{t('builtinPreviewLiveIslandBadge')}</span>
            <span className="dsh-app-center-mini-kbd dsh-app-center-num">7/12</span>
          </div>
          <div className="dsh-app-center-mini-island-tracks">
            <div className="dsh-app-center-mini-island-track">
              <span className="dsh-app-center-mini-island-fill" style={{ width: '74%' }} />
            </div>
            <div className="dsh-app-center-mini-island-track">
              <span className="dsh-app-center-mini-island-fill-alt" style={{ width: '48%' }} />
            </div>
          </div>
          <div className="dsh-app-center-mini-island-cmd">
            <span className="dsh-app-center-mini-island-cmd-text">
              {t('builtinPreviewLiveIslandCmd')}
            </span>
            <span className="dsh-app-center-mini-play">↵</span>
          </div>
        </div>
      </div>
    )
  }

  if (idLower.includes('snap-pilot') || idLower.includes('snap') || idLower.includes('screenshot')) {
    return (
      <div className="dsh-app-center-mini-stage dsh-app-center-mini-stage-builtin" aria-hidden="true">
        <div className="dsh-app-center-mini-builtin-snap">
          <div className="dsh-app-center-mini-snap-canvas">
            <div className="dsh-app-center-mini-snap-crop">
              <span className="dsh-app-center-mini-snap-pin">1</span>
              <span className="dsh-app-center-mini-snap-rect" />
              <span className="dsh-app-center-mini-snap-pin dsh-app-center-mini-snap-pin-b">2</span>
            </div>
          </div>
          <div className="dsh-app-center-mini-snap-bar">
            <span className="dsh-app-center-mini-play">{t('builtinPreviewSnapAction1')}</span>
            <span className="dsh-app-center-mini-kbd">{t('builtinPreviewSnapAction2')}</span>
            <span className="dsh-app-center-mini-snap-prompt">{t('builtinPreviewSnapPrompt')}</span>
          </div>
        </div>
      </div>
    )
  }

  if (idLower.includes('flow-pilot') || idLower.includes('flow') || idLower.includes('workflow')) {
    return (
      <div className="dsh-app-center-mini-stage dsh-app-center-mini-stage-builtin" aria-hidden="true">
        <div className="dsh-app-center-mini-builtin-flow">
          <div className="dsh-app-center-mini-builtin-bar">
            <span className="dsh-app-center-mini-kbd">{t('builtinPreviewFlowSchedule')}</span>
            <span className="dsh-app-center-mini-flow-cua">
              <span className="dsh-app-center-mini-island-dot" />
              <span>{t('builtinPreviewFlowCua')}</span>
            </span>
          </div>
          <div className="dsh-app-center-mini-flow-chain">
            <div className="dsh-app-center-mini-flow-node dsh-app-center-mini-flow-node-active">
              <span className="dsh-app-center-mini-flow-tag">CUA</span>
              <span className="dsh-app-center-mini-skel" style={{ width: '76%' }} />
            </div>
            <span className="dsh-app-center-mini-flow-link" />
            <div className="dsh-app-center-mini-flow-node">
              <span className="dsh-app-center-mini-flow-tag">AI</span>
              <span className="dsh-app-center-mini-skel" style={{ width: '82%' }} />
            </div>
            <span className="dsh-app-center-mini-flow-link" />
            <div className="dsh-app-center-mini-flow-node">
              <span className="dsh-app-center-mini-flow-tag">{t('builtinPreviewFlowSave')}</span>
              <span className="dsh-app-center-mini-skel" style={{ width: '64%' }} />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (idLower.includes('rehearsal') || idLower.includes('coach')) {
    return (
      <div className="dsh-app-center-mini-stage dsh-app-center-mini-stage-builtin" aria-hidden="true">
        <div className="dsh-app-center-mini-builtin-rehearsal">
          <div className="dsh-app-center-mini-rehearsal-slide">
            <div className="dsh-app-center-mini-builtin-bar">
              <span className="dsh-app-center-mini-title">{t('builtinPreviewRehearsalSlide')}</span>
              <span className="dsh-app-center-mini-kbd dsh-app-center-num">01:24</span>
            </div>
            <span className="dsh-app-center-mini-skel" style={{ width: '88%' }} />
            <span className="dsh-app-center-mini-builtin-hl" />
            <span className="dsh-app-center-mini-skel" style={{ width: '62%' }} />
          </div>
          <div className="dsh-app-center-mini-rehearsal-coach">
            <div className="dsh-app-center-mini-rehearsal-wave">
              <span style={{ height: '8px' }} />
              <span style={{ height: '16px' }} />
              <span style={{ height: '12px' }} />
              <span style={{ height: '18px' }} />
              <span style={{ height: '10px' }} />
            </div>
            <svg
              className="dsh-app-center-mini-rehearsal-radar"
              viewBox="0 0 40 36"
              width="40"
              height="36"
              aria-hidden="true"
            >
              <polygon
                className="dsh-app-center-mini-radar-grid"
                points="20,3 35,14 29,31 11,31 5,14"
              />
              <polygon
                className="dsh-app-center-mini-radar-shape"
                points="20,6 32,15 26,28 13,27 9,15"
              />
            </svg>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="dsh-app-center-mini-stage dsh-app-center-mini-stage-builtin" aria-hidden="true">
      <div className="dsh-app-center-mini-window">
        <div className="dsh-app-center-mini-winbar">
          <span className="dsh-app-center-mini-traffic" />
          <span className="dsh-app-center-mini-traffic" />
          <span className="dsh-app-center-mini-traffic" />
        </div>
        <div className="dsh-app-center-mini-winbody">
          <span className="dsh-app-center-mini-skel" style={{ width: '68%' }} />
          <span className="dsh-app-center-mini-skel" style={{ width: '84%' }} />
        </div>
      </div>
    </div>
  )
}

function formatShortcutDisplay(shortcut?: string): string {
  if (!shortcut) return ''
  return shortcut
    .split('+')
    .map((part) => {
      const p = part.trim()
      const lower = p.toLowerCase()
      if (lower === 'commandorcontrol' || lower === 'cmd' || lower === 'command' || lower === 'meta') return '⌘'
      if (lower === 'alt' || lower === 'option') return '⌥'
      if (lower === 'shift') return '⇧'
      if (lower === 'ctrl' || lower === 'control') return '⌃'
      if (lower === 'space') return 'Space'
      return p.toUpperCase()
    })
    .join('')
}

export function BuiltinAppsSection({
  t,
  builtins,
  installedApps,
  busyId,
  hideHeader = false,
  hideInstalled = false,
  searchQuery = '',
  onShowAllInstalled,
  onClearSearch,
  onInstall,
  onOpenApp,
}: BuiltinAppsSectionProps) {
  const [installPromptItem, setInstallPromptItem] = useState<BuiltinAppCatalogItem | null>(null)
  const [chosenMode, setChosenMode] = useState<AppDisplayMode>('sidebar')
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const dialogTitleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (installPromptItem && !dialog.open) {
      dialog.showModal()
    } else if (!installPromptItem && dialog.open) {
      dialog.close()
    }
  }, [installPromptItem])

  const visibleBuiltins = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return builtins.filter((item) => {
      if (hideInstalled && item.installed) return false
      if (!q) return true
      return (
        item.name.toLowerCase().includes(q)
        || (item.description && item.description.toLowerCase().includes(q))
        || (item.category && item.category.toLowerCase().includes(q))
        || (Array.isArray(item.highlights) && item.highlights.some((h) => h.toLowerCase().includes(q)))
      )
    })
  }, [builtins, hideInstalled, searchQuery])

  if (!builtins || builtins.length === 0) return null

  const openInstallDialog = (item: BuiltinAppCatalogItem) => {
    const isFloatingOnly = !item.hasMainView && item.suggestedDisplayMode === 'floating'
    const defaultMode: AppDisplayMode = isFloatingOnly
      ? 'floating'
      : !item.hasMainView
        ? 'app'
        : item.suggestedDisplayMode === 'app' || item.suggestedDisplayMode === 'both'
          ? item.suggestedDisplayMode
          : 'sidebar'
    setChosenMode(defaultMode)
    setInstallPromptItem(item)
  }

  const handleConfirmInstallDialog = async () => {
    if (!installPromptItem) return
    const target = installPromptItem
    const isFloatingOnly = !target.hasMainView && target.suggestedDisplayMode === 'floating'
    const mode: AppDisplayMode = isFloatingOnly
      ? 'floating'
      : !target.hasMainView
        ? 'app'
        : chosenMode
    setInstallPromptItem(null)
    await onInstall(target, mode, false)
  }

  const promptIsFloatingOnly = Boolean(
    installPromptItem
    && !installPromptItem.hasMainView
    && installPromptItem.suggestedDisplayMode === 'floating',
  )
  const promptIsStandaloneOnly = Boolean(
    installPromptItem
    && !installPromptItem.hasMainView
    && installPromptItem.suggestedDisplayMode !== 'floating',
  )
  const promptCaps = installPromptItem
    ? DISPLAY_AI_CAPABILITIES.filter((key) => Boolean(installPromptItem.capabilities?.[key]))
    : []
  const promptShortcut = installPromptItem
    ? formatShortcutDisplay(installPromptItem.primaryShortcut)
    : ''
  const promptIconUrl = installPromptItem ? resolveAppIconUrl(installPromptItem) : null

  return (
    <section className="dsh-app-center-builtin-section" aria-label={t('builtinSectionHeading')}>
      {!hideHeader && (
        <div className="dsh-app-center-section-head">
          <div>
            <h2 className="dsh-app-center-section-title">{t('builtinSectionHeading')}</h2>
            <p className="dsh-app-center-section-sub">{t('builtinSectionSubtitle')}</p>
          </div>
        </div>
      )}

      {visibleBuiltins.length === 0 ? (
        <div className="dsh-app-center-search-empty">
          <p>
            {searchQuery.trim() ? t('searchEmptyTitle') : t('discoverEmptyAllInstalled')}
          </p>
          {searchQuery.trim() && onClearSearch ? (
            <button
              type="button"
              className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
              onClick={onClearSearch}
            >
              {t('searchEmptyClear')}
            </button>
          ) : hideInstalled && onShowAllInstalled ? (
            <button
              type="button"
              className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
              onClick={onShowAllInstalled}
            >
              {t('discoverShowAllInstalled')}
            </button>
          ) : null}
        </div>
      ) : (
        <div className="dsh-app-center-builtin-grid">
          {visibleBuiltins.map((item) => {
            const iconUrl = resolveAppIconUrl(item)
            const isFloatingOnly = !item.hasMainView && item.suggestedDisplayMode === 'floating'
            const matchedApp = item.installedAppId
              ? installedApps.find((a) => a.id === item.installedAppId)
              : installedApps.find((a) => a.id === item.id || a.source?.builtinId === item.id)
            const isBusy = busyId === item.id
            const tags = Array.isArray(item.highlights) ? item.highlights.slice(0, 3) : []
            const shortcutLabel = formatShortcutDisplay(item.primaryShortcut)

            return (
              <article key={item.id} className="dsh-app-center-builtin-card">
                <BuiltinMiniPreview builtin={item} t={t} />

                <div className="dsh-app-center-builtin-body">
                  <div className="dsh-app-center-app-card-top">
                    <div className="dsh-app-center-squircle dsh-app-center-squircle-sm" aria-hidden="true">
                      {iconUrl ? <img src={iconUrl} alt="" /> : <AppFallbackIcon size={18} />}
                    </div>
                    <div className="dsh-app-center-app-info">
                      <div className="dsh-app-center-app-name-row">
                        <h3 className="dsh-app-center-app-name" title={item.name}>
                          {item.name}
                        </h3>
                        {item.installed && item.hasUpdate && (
                          <span className="dsh-app-center-pill" data-tone="business">
                            {t('builtinUpdateBadge')}
                          </span>
                        )}
                      </div>
                      {item.category && (
                        <div className="dsh-app-center-form-meta">{item.category}</div>
                      )}
                    </div>
                  </div>

                  <p className="dsh-app-center-app-desc">{item.description}</p>

                  {tags.length > 0 && (
                    <div className="dsh-app-center-chip-row dsh-app-center-builtin-highlights">
                      {tags.map((hl) => (
                        <span key={hl} className="dsh-app-center-chip" title={hl}>
                          {hl}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="dsh-app-center-builtin-foot">
                    {!item.installed ? (
                      <>
                        {isFloatingOnly ? (
                          <span className="dsh-app-center-pill dsh-app-center-num">
                            {shortcutLabel
                              ? `${t('displayModeShort_floating')} · ${shortcutLabel}`
                              : t('displayMode_floating')}
                          </span>
                        ) : !item.hasMainView ? (
                          <span className="dsh-app-center-form-meta">
                            {t('displayModeShort_app')}
                          </span>
                        ) : (
                          <span />
                        )}
                        <button
                          type="button"
                          className="dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm"
                          disabled={isBusy}
                          aria-busy={isBusy || undefined}
                          onClick={() => openInstallDialog(item)}
                        >
                          {isBusy ? <QuietSpinner size={12} /> : <DownloadIcon size={12} />}
                          <span>{isBusy ? t('builtinInstalling') : t('builtinInstallNow')}</span>
                        </button>
                      </>
                    ) : (
                      <>
                        <span className="dsh-app-center-status-inline" data-tone="success">
                          <CheckIcon size={12} />
                          <span>{t('builtinInstalledBadge')}</span>
                        </span>
                        <div className="dsh-app-center-app-foot-actions">
                          {item.hasUpdate && (
                            <button
                              type="button"
                              className="dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm"
                              disabled={isBusy}
                              aria-busy={isBusy || undefined}
                              onClick={() =>
                                void onInstall(
                                  item,
                                  isFloatingOnly
                                    ? 'floating'
                                    : (matchedApp?.displayMode ?? item.suggestedDisplayMode ?? 'sidebar'),
                                  true,
                                )
                              }
                            >
                              {isBusy ? <QuietSpinner size={12} /> : <RefreshIcon size={12} />}
                              <span>
                                {isBusy
                                  ? t('builtinUpdating')
                                  : formatText(t, 'builtinUpdateNow', { version: item.version })}
                              </span>
                            </button>
                          )}
                          {matchedApp && (
                            <button
                              type="button"
                              className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                              disabled={isBusy}
                              onClick={() => onOpenApp(matchedApp)}
                            >
                              {matchedApp.displayMode === 'floating' || isFloatingOnly ? (
                                <FloatingPanelIcon size={11} />
                              ) : (
                                <PlayIcon size={11} />
                              )}
                              <span>
                                {matchedApp.displayMode === 'floating' || isFloatingOnly
                                  ? t('summonApp')
                                  : t('openApp')}
                              </span>
                            </button>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}

      {/* Universal Explicit Install Mode Confirmation Modal (for ALL built-in apps!) */}
      <dialog
        ref={dialogRef}
        className="dsh-app-center-dialog"
        aria-modal="true"
        aria-labelledby={dialogTitleId}
        onCancel={(event) => {
          event.preventDefault()
          setInstallPromptItem(null)
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) setInstallPromptItem(null)
        }}
      >
        {installPromptItem && (
          <div className="dsh-app-center-dialog-content">
            <div className="dsh-app-center-dialog-header">
              <h2 id={dialogTitleId} className="dsh-app-center-dialog-title">
                {promptIsFloatingOnly
                  ? t('installConfirmFloatingTitle')
                  : t('builtinInstallModalTitle')}
              </h2>
              <button
                type="button"
                className="dsh-app-center-icon-button"
                aria-label={t('dialogClose')}
                title={t('dialogClose')}
                onClick={() => setInstallPromptItem(null)}
              >
                <CloseIcon size={16} />
              </button>
            </div>

            {/* App identity strip inside modal */}
            <div className="dsh-app-center-install-modal-app-row">
              <div className="dsh-app-center-squircle dsh-app-center-squircle-sm" aria-hidden="true">
                {promptIconUrl ? <img src={promptIconUrl} alt="" /> : <AppFallbackIcon size={18} />}
              </div>
              <div className="dsh-app-center-app-info">
                <div className="dsh-app-center-app-name-row">
                  <span className="dsh-app-center-app-name">{installPromptItem.name}</span>
                  <span className="dsh-app-center-pill dsh-app-center-num">
                    v{installPromptItem.version}
                  </span>
                </div>
                <p className="dsh-app-center-app-desc" style={{ margin: '2px 0 0' }}>
                  {installPromptItem.description}
                </p>
              </div>
            </div>

            {promptIsFloatingOnly ? (
              <div className="dsh-app-center-tray">
                <div className="dsh-app-center-tray-inner dsh-app-center-floating-confirm-card">
                  <div className="dsh-app-center-floating-confirm-head">
                    <span className="dsh-app-center-pill" data-tone="business">
                      <FloatingPanelIcon size={11} />
                      <span>{t('installConfirmFloatingBadge')}</span>
                    </span>
                    {promptShortcut && (
                      <span className="dsh-app-center-pill dsh-app-center-num">
                        <KeyboardIcon size={11} />
                        <span>{promptShortcut}</span>
                      </span>
                    )}
                  </div>
                  <p className="dsh-app-center-floating-confirm-text">
                    {t('installConfirmFloatingNotice')}
                  </p>
                </div>
              </div>
            ) : promptIsStandaloneOnly ? (
              <div className="dsh-app-center-tray">
                <div className="dsh-app-center-tray-inner dsh-app-center-floating-confirm-card">
                  <div className="dsh-app-center-floating-confirm-head">
                    <span className="dsh-app-center-pill" data-tone="business">
                      <AppWindowIcon size={11} />
                      <span>{t('displayMode_app')}</span>
                    </span>
                  </div>
                  <p className="dsh-app-center-floating-confirm-text">
                    {t('installConfirmStandaloneNotice')}
                  </p>
                </div>
              </div>
            ) : (
              <>
                <p className="dsh-app-center-dialog-description">
                  {formatText(t, 'builtinInstallModalSubtitle', { name: installPromptItem.name })}
                </p>
                <div
                  className="dsh-app-center-install-mode-list"
                  role="radiogroup"
                  aria-label={t('displayModeLabel')}
                >
                  {(
                    [
                      {
                        mode: 'sidebar' as const,
                        icon: LayoutSidebarIcon,
                        titleKey: 'builtinInstallModeSidebarTitle',
                        descKey: 'builtinInstallModeSidebarDesc',
                      },
                      {
                        mode: 'both' as const,
                        icon: LayersIcon,
                        titleKey: 'builtinInstallModeBothTitle',
                        descKey: 'builtinInstallModeBothDesc',
                      },
                      {
                        mode: 'app' as const,
                        icon: AppWindowIcon,
                        titleKey: 'builtinInstallModeAppTitle',
                        descKey: 'builtinInstallModeAppDesc',
                      },
                    ] as const
                  ).map(({ mode, icon: IconComp, titleKey, descKey }) => {
                    const selected = chosenMode === mode
                    return (
                      <button
                        key={mode}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        className="dsh-app-center-install-mode-option"
                        data-selected={selected ? 'true' : undefined}
                        onClick={() => setChosenMode(mode)}
                      >
                        <span className="dsh-app-center-install-mode-icon" aria-hidden="true">
                          <IconComp size={15} />
                        </span>
                        <span className="dsh-app-center-install-mode-text">
                          <span className="dsh-app-center-install-mode-title">{t(titleKey)}</span>
                          <span className="dsh-app-center-install-mode-desc">{t(descKey)}</span>
                        </span>
                        <span className="dsh-app-center-install-mode-check" aria-hidden="true">
                          {selected ? <CheckIcon size={12} /> : null}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </>
            )}

            {promptCaps.length > 0 && (
              <div className="dsh-app-center-field">
                <span className="dsh-app-center-field-label">
                  {t('installConfirmFloatingCapsLabel')}
                </span>
                <div className="dsh-app-center-chip-row">
                  {promptCaps.map((cap) => (
                    <span
                      key={cap}
                      className="dsh-app-center-chip"
                      data-risk={HIGH_RISK_CAPABILITIES.includes(cap) ? 'high' : undefined}
                    >
                      {t(`cap_${cap}`)}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="dsh-app-center-dialog-actions">
              <button
                type="button"
                className="dsh-app-center-button dsh-app-center-button-subtle"
                onClick={() => setInstallPromptItem(null)}
              >
                {t('cancel')}
              </button>
              <button
                type="button"
                className="dsh-app-center-button dsh-app-center-button-primary"
                onClick={() => void handleConfirmInstallDialog()}
              >
                <DownloadIcon size={12} />
                <span>{t('builtinInstallConfirmAction')}</span>
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
