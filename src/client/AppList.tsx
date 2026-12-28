/**
 * Home / App Library (`AppList.tsx`):
 * Clean 2-tab segmented switcher in the borderless top bar:
 * - `我的应用` (`my-apps`): Only shows installed apps in calm shadow-ring cards
 *   (squircle icon + title + concise description + primary Open/Summon CTA +
 *   subtle Settings gear / Edit / Chat modify + pending upgrade badge).
 *   Empty state shows Instant Studio (`IdeaComposer`) + clear CTA to browse `发现`
 *   + 4 tactile macOS desktop preview starters (`StarterPreviewGrid`).
 * - `发现` (`discover`): Flagship 6 recommended built-in apps showcase with miniature
 *   previews, toggle to hide already-installed apps, and Open / Update / Install actions.
 */
import React, { useMemo, useState } from 'react'
import { BuiltinAppsSection } from './BuiltinAppsSection'
import type { AppCenterRenderSlot } from './contract/slots'
import {
  AppFallbackIcon,
  AppWindowIcon,
  CloseIcon,
  DownloadIcon,
  EditIcon,
  FloatingPanelIcon,
  GearIcon,
  LayoutSidebarIcon,
  PlayIcon,
  PlusIcon,
  QuietSpinner,
  SearchIcon,
  SlidersIcon,
  SparklesIcon,
} from './icons'
import { IdeaComposer } from './IdeaComposer'
import { PermissionBanner } from './PermissionBanner'
import { resolveAppIconUrl } from './rpc'
import { StarterPreviewGrid } from './StarterPreviewGrid'
import {
  APP_CENTER_AUTO_VERIFY_STORAGE_KEY,
  type ActiveBuildSummary,
  type AppDisplayMode,
  type AppSummary,
  type BuiltinAppCatalogItem,
  type CapabilityApprovalDecision,
  type CapabilityApprovalRequest,
  type ModelBridge,
  type ModelSelectionChoice,
  type SpeechBridge,
  type TranslateFn,
} from './types'

export type HomeTab = 'my-apps' | 'discover'

export interface AppListProps {
  modelBridge?: ModelBridge
  speechBridge?: SpeechBridge
  renderSlot?: AppCenterRenderSlot
  t: TranslateFn
  headingId: string
  headingRef: React.RefObject<HTMLHeadingElement | null>
  apps: readonly AppSummary[]
  builtins: readonly BuiltinAppCatalogItem[]
  busyBuiltinId: string | null
  activeBuilds: readonly ActiveBuildSummary[]
  loading: boolean
  speechAvailable: boolean
  pendingApprovals: readonly CapabilityApprovalRequest[]
  onOpenSettings: () => void
  onOpenInstallModal: () => void
  onStartCreate: (initialIdea?: string) => void
  onInstantCreate: (
    idea: string,
    opts?: { skipSelfVerify?: boolean; model?: ModelSelectionChoice | null },
  ) => Promise<void>
  onResumeBuild: (build: ActiveBuildSummary) => void
  onOpenDetail: (appId: string) => void
  onOpenSidebarApp: (app: AppSummary) => void
  onOpenFloatingApp: (app: AppSummary) => Promise<void>
  onLaunchApp: (app: AppSummary) => Promise<void>
  onQuitApp: (app: AppSummary) => Promise<void>
  onEditApp: (app: AppSummary) => void
  onIterateApp: (app: AppSummary) => void
  onInstallBuiltin: (
    builtin: BuiltinAppCatalogItem,
    displayMode: AppDisplayMode,
    overwrite?: boolean,
  ) => Promise<void>
  onOpenSmartApp: (app: AppSummary) => void
  onResolveApproval: (approvalId: string, decision: CapabilityApprovalDecision) => Promise<void>
}

export function AppList({
  modelBridge,
  speechBridge,
  renderSlot,
  t,
  headingId,
  headingRef,
  apps,
  builtins,
  busyBuiltinId,
  activeBuilds,
  loading,
  speechAvailable,
  pendingApprovals,
  onOpenSettings,
  onOpenInstallModal,
  onStartCreate,
  onInstantCreate,
  onResumeBuild,
  onOpenDetail,
  onOpenSidebarApp,
  onOpenFloatingApp,
  onLaunchApp,
  onQuitApp,
  onEditApp,
  onIterateApp,
  onInstallBuiltin,
  onOpenSmartApp,
  onResolveApproval,
}: AppListProps) {
  const [activeTab, setActiveTab] = useState<HomeTab>('my-apps')
  const [hideInstalled, setHideInstalled] = useState(false)
  const [search, setSearch] = useState('')
  const [busyAppId, setBusyAppId] = useState<string | null>(null)
  const [instantIdea, setInstantIdea] = useState('')
  const [instantStarting, setInstantStarting] = useState(false)
  const [skipSelfVerify, setSkipSelfVerify] = useState<boolean>(() => {
    try {
      const saved = window.localStorage?.getItem(APP_CENTER_AUTO_VERIFY_STORAGE_KEY)
      return saved !== 'true'
    } catch {
      return true
    }
  })
  const [selectedModel, setSelectedModel] = useState<ModelSelectionChoice | null>(null)

  const handleToggleSkipSelfVerify = (nextSkip: boolean) => {
    setSkipSelfVerify(nextSkip)
    try {
      window.localStorage?.setItem(APP_CENTER_AUTO_VERIFY_STORAGE_KEY, String(!nextSkip))
    } catch {
      // ignore
    }
  }

  const filteredApps = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return apps
    return apps.filter(
      (app) =>
        app.name.toLowerCase().includes(q)
        || (app.description && app.description.toLowerCase().includes(q)),
    )
  }, [apps, search])

  const handleLaunch = async (event: React.MouseEvent, app: AppSummary) => {
    event.stopPropagation()
    setBusyAppId(app.id)
    try {
      await onLaunchApp(app)
    } finally {
      setBusyAppId(null)
    }
  }

  const handleQuit = async (event: React.MouseEvent, app: AppSummary) => {
    event.stopPropagation()
    setBusyAppId(app.id)
    try {
      await onQuitApp(app)
    } finally {
      setBusyAppId(null)
    }
  }

  const handleOpenSidebar = (event: React.MouseEvent, app: AppSummary) => {
    event.stopPropagation()
    onOpenSidebarApp(app)
  }

  const handleOpenFloating = async (event: React.MouseEvent, app: AppSummary) => {
    event.stopPropagation()
    setBusyAppId(app.id)
    try {
      await onOpenFloatingApp(app)
    } finally {
      setBusyAppId(null)
    }
  }

  const handleEdit = (event: React.MouseEvent, app: AppSummary) => {
    event.stopPropagation()
    onEditApp(app)
  }

  const handleOpenSettingsDetail = (event: React.MouseEvent, app: AppSummary) => {
    event.stopPropagation()
    onOpenDetail(app.id)
  }

  const handleIterate = (event: React.MouseEvent, app: AppSummary) => {
    event.stopPropagation()
    onIterateApp(app)
  }

  const handleInstantSubmit = async () => {
    const trimmed = instantIdea.trim()
    if (!trimmed || instantStarting) return
    setInstantStarting(true)
    try {
      await onInstantCreate(trimmed, { skipSelfVerify, model: selectedModel })
    } finally {
      setInstantStarting(false)
    }
  }

  const hasApps = apps.length > 0
  const showSearch = activeTab === 'discover' || hasApps

  return (
    <div className="dsh-app-center-view">
      {/* Full-Bleed Borderless Top Bar with 2-Tab Segmented Switcher */}
      <header className="dsh-app-center-topbar" data-window-drag="">
        <div className="dsh-app-center-topbar-left">
          <h1
            id={headingId}
            ref={headingRef}
            tabIndex={-1}
            className="dsh-app-center-title"
          >
            {t('title')}
          </h1>

          <div
            className="dsh-app-center-mode-switch dsh-app-center-home-tabs"
            role="tablist"
            aria-label={t('title')}
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'my-apps'}
              aria-pressed={activeTab === 'my-apps'}
              className="dsh-app-center-mode-option"
              onClick={() => setActiveTab('my-apps')}
            >
              <span>{t('homeTabMyApps')}</span>
              {hasApps && (
                <span className="dsh-app-center-home-tab-count dsh-app-center-num">
                  {apps.length}
                </span>
              )}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'discover'}
              aria-pressed={activeTab === 'discover'}
              className="dsh-app-center-mode-option"
              onClick={() => setActiveTab('discover')}
            >
              <span>{t('homeTabDiscover')}</span>
              {builtins.length > 0 && (
                <span className="dsh-app-center-home-tab-count dsh-app-center-num">
                  {builtins.length}
                </span>
              )}
            </button>
          </div>
        </div>

        <div className="dsh-app-center-topbar-right">
          {showSearch && (
            <div className="dsh-app-center-search">
              <SearchIcon size={13} className="dsh-app-center-search-icon" />
              <input
                type="text"
                className="dsh-app-center-search-input"
                value={search}
                placeholder={t('searchPlaceholder')}
                aria-label={t('searchPlaceholder')}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search.length > 0 && (
                <button
                  type="button"
                  className="dsh-app-center-search-clear"
                  aria-label={t('searchEmptyClear')}
                  title={t('searchEmptyClear')}
                  onClick={() => setSearch('')}
                >
                  <CloseIcon size={12} />
                </button>
              )}
            </div>
          )}

          <button
            type="button"
            className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
            onClick={onOpenInstallModal}
          >
            <DownloadIcon size={13} />
            <span>{t('installApp')}</span>
          </button>

          <button
            type="button"
            className="dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm"
            onClick={() => onStartCreate()}
          >
            <PlusIcon size={13} />
            <span>{t('newApp')}</span>
          </button>

          <button
            type="button"
            className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm dsh-app-center-button-icon"
            aria-label={t('settingsTitle')}
            title={t('settingsTitle')}
            onClick={onOpenSettings}
          >
            <GearIcon size={15} />
          </button>

          {renderSlot?.('app-center.header.actions', { activeView: 'list' })}
        </div>
      </header>

      <div className="dsh-app-center-scroll">
        <div
          className={
            activeTab === 'my-apps' && !hasApps
              ? 'dsh-app-center-container-narrow'
              : 'dsh-app-center-container'
          }
        >
          {renderSlot?.('app-center.home.banner', {})}

          <PermissionBanner
            t={t}
            approvals={pendingApprovals}
            onResolve={onResolveApproval}
          />

          {/* Active Build Banner (Studio Re-entry `2f`) */}
          {activeBuilds.length > 0 && (
            <div className="dsh-app-center-active-builds" role="region" aria-live="polite">
              {activeBuilds.map((build) => (
                <div key={build.sessionId} className="dsh-app-center-tray">
                  <div className="dsh-app-center-tray-inner dsh-app-center-active-build-inner">
                    <div className="dsh-app-center-active-build-left">
                      <span
                        className="dsh-app-center-dot"
                        data-state={build.running ? 'active' : 'warn'}
                        aria-hidden="true"
                      />
                      <div className="dsh-app-center-active-build-text">
                        <span className="dsh-app-center-active-build-name">
                          {build.appName || t('studioDraftFallback')}
                        </span>
                        <span
                          className="dsh-app-center-pill"
                          data-tone={
                            build.phase === 'question' || build.phase === 'approval'
                              ? 'warn'
                              : 'business'
                          }
                        >
                          {build.phase === 'question'
                            ? t('activeBuildPhaseQuestion')
                            : build.phase === 'approval'
                              ? t('activeBuildPhaseApproval')
                              : build.phase === 'subagent'
                                ? t('activeBuildPhaseSubagent')
                                : build.phase === 'tool'
                                  ? t('activeBuildPhaseTool')
                                  : build.phase === 'thinking'
                                    ? t('activeBuildPhaseThinking')
                                    : t('activeBuildRunning')}
                        </span>
                        {(build.detail || build.initialPrompt || build.title) && (
                          <span className="dsh-app-center-active-build-meta">
                            {build.detail || build.initialPrompt || build.title}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      className="dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm"
                      onClick={() => onResumeBuild(build)}
                    >
                      <span>{t('activeBuildReturn')}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'discover' ? (
            /* Tab 2: Discover Showcase */
            <div className="dsh-app-center-discover-view">
              <div className="dsh-app-center-discover-bar">
                <div>
                  <h2 className="dsh-app-center-section-title">{t('builtinSectionHeading')}</h2>
                  <p className="dsh-app-center-section-sub">{t('builtinSectionSubtitle')}</p>
                </div>

                {hasApps && (
                  <label className="dsh-app-center-switch-field">
                    <button
                      type="button"
                      role="switch"
                      aria-checked={hideInstalled}
                      aria-label={t('discoverFilterHideInstalled')}
                      className="dsh-app-center-switch"
                      onClick={() => setHideInstalled((prev) => !prev)}
                    >
                      <span className="dsh-app-center-switch-thumb" aria-hidden="true" />
                    </button>
                    <span className="dsh-app-center-switch-label">
                      {t('discoverFilterHideInstalled')}
                    </span>
                  </label>
                )}
              </div>

              <BuiltinAppsSection
                t={t}
                builtins={builtins}
                installedApps={apps}
                busyId={busyBuiltinId}
                hideHeader={true}
                hideInstalled={hideInstalled}
                searchQuery={search}
                onShowAllInstalled={() => setHideInstalled(false)}
                onClearSearch={() => setSearch('')}
                onInstall={onInstallBuiltin}
                onOpenApp={onOpenSmartApp}
              />
            </div>
          ) : loading && !hasApps ? (
            <div className="dsh-app-center-loading-state">
              <QuietSpinner size={16} />
              <span>{t('loadingApps')}</span>
            </div>
          ) : !hasApps ? (
            /* Tab 1 Empty State: Instant Studio + Clear CTA to browse Discover + Starters */
            <div className="dsh-app-center-instant-studio">
              <div className="dsh-app-center-instant-hero">
                <h2 className="dsh-app-center-instant-heading">{t('emptyStudioHeading')}</h2>
                <p className="dsh-app-center-instant-sub">{t('emptyStudioSubtitle')}</p>
              </div>

              <IdeaComposer
                modelBridge={modelBridge}
                speechBridge={speechBridge}
                t={t}
                value={instantIdea}
                placeholder={t('emptyStudioPlaceholder')}
                submitLabel={t('emptyStudioSubmit')}
                submittingLabel={t('emptyStudioStarting')}
                submitting={instantStarting}
                speechAvailable={speechAvailable}
                skipSelfVerify={skipSelfVerify}
                onSkipSelfVerifyChange={handleToggleSkipSelfVerify}
                selectedModel={selectedModel}
                onModelChange={setSelectedModel}
                onChange={setInstantIdea}
                onSubmit={() => void handleInstantSubmit()}
                extraNode={renderSlot?.('app-center.create.composer.extra', {})}
              />

              {builtins.length > 0 && (
                <div className="dsh-app-center-discover-cta-row">
                  <button
                    type="button"
                    className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-md"
                    onClick={() => setActiveTab('discover')}
                  >
                    <SparklesIcon size={14} />
                    <span>{t('discoverBrowseAction')}</span>
                  </button>
                </div>
              )}

              <StarterPreviewGrid t={t} onSelectIdea={(idea) => onStartCreate(idea)} />

              {renderSlot?.('app-center.home.sections', {})}
            </div>
          ) : (
            /* Tab 1 Populated State: Clean Calm Installed App Cards ONLY */
            <div className="dsh-app-center-library-stack">
              {filteredApps.length === 0 ? (
                <div className="dsh-app-center-search-empty">
                  <p>{t('searchEmptyTitle')}</p>
                  <button
                    type="button"
                    className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                    onClick={() => setSearch('')}
                  >
                    {t('searchEmptyClear')}
                  </button>
                </div>
              ) : (
                <div className="dsh-app-center-app-grid">
                  {filteredApps.map((app) => {
                    const iconUrl = resolveAppIconUrl(app)
                    const mode = app.displayMode ?? 'app'
                    const isFloating = mode === 'floating'
                    const canSidebar =
                      !isFloating && app.hasMainView !== false && (mode === 'sidebar' || mode === 'both')
                    const canStandalone = !isFloating && (mode === 'app' || mode === 'both')
                    const isBusy = busyAppId === app.id
                    const hasPendingUpgrade = Boolean(
                      app.pendingUpgrade && !app.pendingUpgrade.dismissed,
                    )

                    return (
                      <article
                        key={app.id}
                        className="dsh-app-center-app-card"
                        onClick={() => onOpenDetail(app.id)}
                      >
                        <div className="dsh-app-center-app-card-top">
                          <div className="dsh-app-center-squircle" aria-hidden="true">
                            {iconUrl ? (
                              <img src={iconUrl} alt="" />
                            ) : (
                              <AppFallbackIcon size={20} />
                            )}
                          </div>
                          <div className="dsh-app-center-app-info">
                            <div className="dsh-app-center-app-name-row">
                              <h2 className="dsh-app-center-app-name" title={app.name}>
                                {app.name}
                              </h2>
                              {app.running && (
                                <span
                                  className="dsh-app-center-dot"
                                  data-state="active"
                                  title={t('runningBadge')}
                                  aria-label={t('runningBadge')}
                                />
                              )}
                              {hasPendingUpgrade && (
                                <span className="dsh-app-center-pill" data-tone="business">
                                  <SparklesIcon size={10} />
                                  <span>{t('myAppsPendingUpgradeBadge')}</span>
                                </span>
                              )}
                            </div>
                            <p
                              className="dsh-app-center-app-desc"
                              title={app.description}
                              style={{ margin: '2px 0 0' }}
                            >
                              {app.description || t('noDescription')}
                            </p>
                          </div>

                          {isFloating ? (
                            <button
                              type="button"
                              className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                              disabled={isBusy}
                              aria-busy={isBusy || undefined}
                              onClick={(e) => void handleOpenFloating(e, app)}
                            >
                              <FloatingPanelIcon size={12} />
                              <span>{t('summonApp')}</span>
                            </button>
                          ) : canSidebar ? (
                            <button
                              type="button"
                              className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                              disabled={isBusy}
                              onClick={(e) => handleOpenSidebar(e, app)}
                            >
                              <LayoutSidebarIcon size={12} />
                              <span>{t('openApp')}</span>
                            </button>
                          ) : (
                            <button
                              type="button"
                              className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                              disabled={isBusy}
                              aria-busy={isBusy || undefined}
                              onClick={(e) => void handleLaunch(e, app)}
                            >
                              <PlayIcon size={11} />
                              <span>
                                {isBusy ? t('openingApp') : app.running ? t('focusApp') : t('openApp')}
                              </span>
                            </button>
                          )}
                        </div>

                        <div className="dsh-app-center-app-foot">
                          <span className="dsh-app-center-status-inline">
                            {app.running ? (
                              <>
                                <span
                                  className="dsh-app-center-dot"
                                  data-state="active"
                                  aria-hidden="true"
                                />
                                <span>{t('runningBadge')}</span>
                              </>
                            ) : isFloating ? (
                              <span className="dsh-app-center-form-meta dsh-app-center-num">
                                {app.primaryShortcut
                                  ? `${t('displayModeShort_floating')} · ${app.primaryShortcut}`
                                  : t('displayMode_floating')}
                              </span>
                            ) : app.primaryShortcut ? (
                              <span className="dsh-app-center-form-meta dsh-app-center-num">
                                {app.primaryShortcut}
                              </span>
                            ) : null}
                          </span>

                          <div className="dsh-app-center-app-foot-actions">
                            {mode === 'both' && canStandalone && (
                              <button
                                type="button"
                                className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
                                disabled={isBusy}
                                title={t('openStandaloneApp')}
                                onClick={(e) => void handleLaunch(e, app)}
                              >
                                <AppWindowIcon size={12} />
                                <span>{t('openStandaloneShort')}</span>
                              </button>
                            )}
                            {app.running && (
                              <button
                                type="button"
                                className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
                                disabled={isBusy}
                                onClick={(e) => void handleQuit(e, app)}
                              >
                                {t('quitApp')}
                              </button>
                            )}
                            <button
                              type="button"
                              className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm dsh-app-center-button-icon"
                              disabled={isBusy}
                              aria-label={t('myAppsSettingsBtn')}
                              title={t('myAppsSettingsBtn')}
                              onClick={(e) => handleOpenSettingsDetail(e, app)}
                            >
                              <SlidersIcon size={13} />
                            </button>
                            <button
                              type="button"
                              className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm dsh-app-center-button-icon"
                              disabled={isBusy}
                              aria-label={t('editAppAction')}
                              title={t('editAppAction')}
                              onClick={(e) => handleEdit(e, app)}
                            >
                              <EditIcon size={13} />
                            </button>
                            <button
                              type="button"
                              className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
                              disabled={isBusy}
                              onClick={(e) => handleIterate(e, app)}
                            >
                              {t('chatModify')}
                            </button>
                            <span
                              className="dsh-app-center-slot-inline"
                              onClick={(e) => e.stopPropagation()}
                            >
                              {renderSlot?.('app-center.app.card.actions', { app })}
                            </span>
                          </div>
                        </div>
                      </article>
                    )
                  })}
                </div>
              )}

              {renderSlot?.('app-center.home.sections', {})}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
