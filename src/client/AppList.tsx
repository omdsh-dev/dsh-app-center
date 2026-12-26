/**
 * Home / App Library (`AppList.tsx`):
 * - Borderless top bar: title (+ count when populated) on left;
 *   soft subtle search, `安装` external installer trigger, blue `+ 新建`, quiet `⚙` settings on right.
 * - Active Build Banner (`2f`) at top whenever builds are running.
 * - Empty State: Instant Studio (`IdeaComposer`) + Built-in Recommended Apps (`BuiltinAppsSection`)
 *   + 4 tactile macOS desktop preview starters (`StarterPreviewGrid`).
 * - Populated State: 2-column grid of shadow-ring app cards with display-mode badges,
 *   smart primary/secondary CTAs (sidebar vs standalone `.app`), quick Edit button,
 *   read-only AI capability chips, plus Built-in Recommended Apps section below.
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
  GearIcon,
  LayoutSidebarIcon,
  PlayIcon,
  PlusIcon,
  QuietSpinner,
  SearchIcon,
} from './icons'
import { IdeaComposer } from './IdeaComposer'
import { PermissionBanner } from './PermissionBanner'
import { resolveAppIconUrl } from './rpc'
import { StarterPreviewGrid } from './StarterPreviewGrid'
import {
  APP_CENTER_AUTO_VERIFY_STORAGE_KEY,
  HIGH_RISK_CAPABILITIES,
  type ActiveBuildSummary,
  type AppCapabilityKey,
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

/** Read-only AI capability tags shown quietly on cards (omit `workspace` noise). */
const DISPLAY_AI_CAPABILITIES: readonly AppCapabilityKey[] = [
  'agent',
  'stt',
  'tts',
  'cua',
  'schedule',
  'mcp',
  'skills',
]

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
  notice: { kind: 'status' | 'error'; text: string } | null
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
  notice,
  onOpenSettings,
  onOpenInstallModal,
  onStartCreate,
  onInstantCreate,
  onResumeBuild,
  onOpenDetail,
  onOpenSidebarApp,
  onLaunchApp,
  onQuitApp,
  onEditApp,
  onIterateApp,
  onInstallBuiltin,
  onOpenSmartApp,
  onResolveApproval,
}: AppListProps) {
  const [search, setSearch] = useState('')
  const [busyAppId, setBusyAppId] = useState<string | null>(null)
  const [instantIdea, setInstantIdea] = useState('')
  const [instantStarting, setInstantStarting] = useState(false)
  const [skipSelfVerify, setSkipSelfVerify] = useState<boolean>(() => {
    try {
      const saved = window.localStorage?.getItem(APP_CENTER_AUTO_VERIFY_STORAGE_KEY)
      // Speed default: auto-verify OFF -> skipSelfVerify = true unless explicitly enabled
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

  const handleEdit = (event: React.MouseEvent, app: AppSummary) => {
    event.stopPropagation()
    onEditApp(app)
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

  return (
    <div className="dsh-app-center-view">
      {/* Full-Bleed Borderless Top Bar */}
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
          {hasApps && (
            <span className="dsh-app-center-title-count dsh-app-center-num">
              {apps.length}
            </span>
          )}
        </div>

        <div className="dsh-app-center-topbar-right">
          {hasApps && (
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

          {hasApps && (
            <button
              type="button"
              className="dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm"
              onClick={() => onStartCreate()}
            >
              <PlusIcon size={13} />
              <span>{t('newApp')}</span>
            </button>
          )}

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
        <div className={hasApps ? 'dsh-app-center-container' : 'dsh-app-center-container-narrow'}>
          {renderSlot?.('app-center.home.banner', {})}

          {notice && (
            <p
              className="dsh-app-center-notice"
              data-kind={notice.kind}
              role={notice.kind === 'error' ? 'alert' : 'status'}
            >
              {notice.text}
            </p>
          )}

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

          {loading && !hasApps ? (
            <div className="dsh-app-center-loading-state">
              <QuietSpinner size={16} />
              <span>{t('loadingApps')}</span>
            </div>
          ) : !hasApps ? (
            /* Empty State = Instant Studio + Built-in Recommended Apps + Tactile Desktop Previews */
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

              <BuiltinAppsSection
                t={t}
                builtins={builtins}
                installedApps={apps}
                busyId={busyBuiltinId}
                onInstall={onInstallBuiltin}
                onOpenApp={onOpenSmartApp}
              />

              <StarterPreviewGrid t={t} onSelectIdea={(idea) => onStartCreate(idea)} />

              {renderSlot?.('app-center.home.sections', {})}
            </div>
          ) : (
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
                /* Populated State = 2-Column Shadow-Ring App Library */
                <div className="dsh-app-center-app-grid">
                  {filteredApps.map((app) => {
                    const iconUrl = resolveAppIconUrl(app)
                    const aiCaps = DISPLAY_AI_CAPABILITIES.filter((key) => Boolean(app.capabilities?.[key]))
                    const mode = app.displayMode ?? 'app'
                    const canSidebar = app.hasMainView !== false && (mode === 'sidebar' || mode === 'both')
                    const canStandalone = mode === 'app' || mode === 'both'
                    const modeShort = t(`displayModeShort_${mode}`)
                    const formLabel = t(`formFactor_${app.formFactor || 'window'}`)
                    const metaLine = app.primaryShortcut
                      ? `${modeShort} · ${app.primaryShortcut}`
                      : mode === 'sidebar'
                        ? modeShort
                        : `${modeShort} · ${formLabel}`
                    const isBusy = busyAppId === app.id
                    const visibleCaps = aiCaps.slice(0, 4)
                    const extraCapCount = aiCaps.length - visibleCaps.length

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
                            </div>
                            <div className="dsh-app-center-form-meta dsh-app-center-num">
                              {metaLine}
                            </div>
                          </div>

                          {canSidebar ? (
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
                                {isBusy ? t('openingApp') : (app.running ? t('focusApp') : t('openApp'))}
                              </span>
                            </button>
                          )}
                        </div>

                        <p className="dsh-app-center-app-desc" title={app.description}>
                          {app.description || t('noDescription')}
                        </p>

                        {visibleCaps.length > 0 && (
                          <div className="dsh-app-center-chip-row">
                            {visibleCaps.map((cap) => (
                              <span
                                key={cap}
                                className="dsh-app-center-chip"
                                data-risk={HIGH_RISK_CAPABILITIES.includes(cap) ? 'high' : undefined}
                              >
                                {t(`cap_${cap}`)}
                              </span>
                            ))}
                            {extraCapCount > 0 && (
                              <span className="dsh-app-center-chip dsh-app-center-num">
                                +{extraCapCount}
                              </span>
                            )}
                          </div>
                        )}

                        <div className="dsh-app-center-app-foot">
                          <span className="dsh-app-center-status-inline">
                            <span
                              className="dsh-app-center-dot"
                              data-state={
                                app.running
                                  ? 'active'
                                  : (mode === 'sidebar' || app.bundleInstalled ? 'online' : 'idle')
                              }
                              aria-hidden="true"
                            />
                            <span>
                              {app.running
                                ? t('runningBadge')
                                : mode === 'sidebar'
                                  ? t('displayModeShort_sidebar')
                                  : app.bundleInstalled
                                    ? t('packagedBadge')
                                    : t('draftBadge')}
                            </span>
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

              {!search.trim() && (
                <BuiltinAppsSection
                  t={t}
                  builtins={builtins}
                  installedApps={apps}
                  busyId={busyBuiltinId}
                  onInstall={onInstallBuiltin}
                  onOpenApp={onOpenSmartApp}
                />
              )}

              {renderSlot?.('app-center.home.sections', {})}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
