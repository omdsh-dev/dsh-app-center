/**
 * Refactored Agent-Native App Center Home (`AppList.tsx`):
 * Modeled after 随记's calm `HomeHub` + `/uiux-design` production standards:
 *   1. Clean Borderless Top Bar: Title + live running indicator | History + Import + Settings gear
 *      (General / Professional mode switching lives cleanly inside Settings).
 *   2. Centered Spacious Hero Agent Omnibox (`ChatComposer variant="hero"`):
 *      - ALWAYS visible on top as the single Agent launcher for creating, modifying,
 *        composing, and invoking APPs.
 *      - `@` mentions installed APPs (attaching clean context chips);
 *        `/` opens grouped slash commands;
 *        6 flagship reference samples are injected automatically by Host.
 *   3. Below the Omnibox: Segmented Tabs (`已安装` | `发现`) + contextual search:
 *      - `已安装`: Calm shadow-ring app cards with Open/Summon, `@` quick-mention, Settings, Edit, Iterate.
 *      - `发现`: Official 6 Flagship Apps (1-click install / update / open +「二创」remix to omnibox)
 *               + External Import banner (GitHub / npm / archive / local).
 *   (On-demand Smart Recommendations live directly beneath the Hero Omnibox.)
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  ChatComposer,
  type ContextChipItem,
} from '../../packages/dsh-app-ui/dist/index.js'
import type { AppCenterRenderSlot } from './contract/slots'
import {
  activateTextareaTrigger,
  buildAppCenterHubTriggers,
  computeTriggerButtonUpdate,
  createAppContextChip,
  extractMentionedAppIds,
  isTriggerPopoverOpenForChar,
  type HubSlashActionId,
} from './hub-triggers'
import {
  AppFallbackIcon,
  ArchiveIcon,
  ChevronDownIcon,
  CloseIcon,
  CompassIcon,
  DownloadIcon,
  EmptyArt,
  FolderIcon,
  GearIcon,
  GlobeIcon,
  GridAppsIcon,
  MessageSquareIcon,
  PackageIcon,
  QuietSpinner,
  SearchIcon,
  SlidersIcon,
  SparklesIcon,
  WandIcon,
} from './icons'
import { formatShortcutDisplay } from './HotkeyManager'
import { formatText } from './locale'
import { ModelSelector } from './ModelSelector'
import { PermissionBanner } from './PermissionBanner'
import { resolveAppIconUrl } from './rpc'
import {
  SmartRecommendations,
  type SmartRecommendationItem,
} from './SmartRecommendations'
import type { AppCenterHomeTab } from './store'
import {
  APP_CENTER_AUTO_VERIFY_STORAGE_KEY,
  type ActiveBuildSummary,
  type AppSummary,
  type BuiltinAppCatalogItem,
  type CapabilityApprovalDecision,
  type CapabilityApprovalRequest,
  type HubSessionItem,
  type ModelBridge,
  type ModelSelectionChoice,
  type SpeechBridge,
  type TranslateFn,
} from './types'
import { VoiceHoldButton } from './VoiceHoldButton'

export interface AppListProps {
  modelBridge?: ModelBridge
  speechBridge?: SpeechBridge
  renderSlot?: AppCenterRenderSlot
  t: TranslateFn
  headingId: string
  headingRef: React.RefObject<HTMLHeadingElement | null>
  apps: readonly AppSummary[]
  builtinApps: readonly BuiltinAppCatalogItem[]
  activeBuilds: readonly ActiveBuildSummary[]
  hubSessions: readonly HubSessionItem[]
  homeTab: AppCenterHomeTab
  onHomeTabChange: (tab: AppCenterHomeTab) => void
  loading: boolean
  speechAvailable: boolean
  pendingApprovals: readonly CapabilityApprovalRequest[]
  onOpenSettings: () => void
  onOpenInstallModal: () => void
  onOpenHubWorkspace: (opts?: { openHistory?: boolean; sessionId?: string }) => void
  onGenerateSmartRecommendations?: (
    input: import('./types').GenerateSmartRecommendationsRequest,
  ) => Promise<import('./types').GenerateSmartRecommendationsResult>
  onStartHubChat: (payload: {
    prompt: string
    mentionedAppIds: string[]
    skipSelfVerify: boolean
    model: ModelSelectionChoice | null
  }) => Promise<boolean | void>
  onInstallBuiltin: (item: BuiltinAppCatalogItem, overwrite?: boolean) => Promise<void>
  onResumeBuild: (build: ActiveBuildSummary) => void
  onOpenDetail: (appId: string) => void
  onOpenSidebarApp: (app: AppSummary) => void
  onOpenFloatingApp: (app: AppSummary) => Promise<void>
  onLaunchApp: (app: AppSummary) => Promise<void>
  onQuitApp: (app: AppSummary) => Promise<void>
  onEditApp: (app: AppSummary) => void
  onIterateApp: (app: AppSummary) => void
  onResolveApproval: (approvalId: string, decision: CapabilityApprovalDecision) => Promise<void>
}

function resolveBuiltinIconUrl(item: BuiltinAppCatalogItem): string | null {
  if (item.iconDataUrl) return item.iconDataUrl
  if (item.iconSvg && item.iconSvg.includes('<svg')) {
    try {
      return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(item.iconSvg)}`
    } catch {
      return null
    }
  }
  return null
}

export function AppList({
  modelBridge,
  speechBridge,
  renderSlot,
  t,
  headingId,
  headingRef,
  apps,
  builtinApps,
  activeBuilds,
  hubSessions,
  homeTab,
  onHomeTabChange,
  loading,
  speechAvailable,
  pendingApprovals,
  onOpenSettings,
  onOpenInstallModal,
  onOpenHubWorkspace,
  onGenerateSmartRecommendations,
  onStartHubChat,
  onInstallBuiltin,
  onResumeBuild,
  onOpenDetail,
  onOpenSidebarApp,
  onOpenFloatingApp,
  onLaunchApp,
  onIterateApp,
  onResolveApproval,
}: AppListProps) {
  const [search, setSearch] = useState('')
  const [busyAppId, setBusyAppId] = useState<string | null>(null)
  const [installingBuiltinId, setInstallingBuiltinId] = useState<string | null>(null)
  const [prompt, setPrompt] = useState('')
  const [startingHub, setStartingHub] = useState(false)
  const [contextChips, setContextChips] = useState<ContextChipItem[]>([])
  const [selectedModel, setSelectedModel] = useState<ModelSelectionChoice | null>(null)
  const [recsOpen, setRecsOpen] = useState(false)

  const scrollRef = useRef<HTMLDivElement | null>(null)
  const heroSectionRef = useRef<HTMLElement | null>(null)
  const composerInputRef = useRef<HTMLTextAreaElement | null>(null)
  const dismissedRecsInFocusRef = useRef(false)
  const triggerOpenOnDownRef = useRef<'@' | '/' | null>(null)

  const locale = useMemo<'zh' | 'en'>(
    () => (t('cancel') === 'Cancel' ? 'en' : 'zh'),
    [t],
  )

  const closeRecommendations = useCallback((markDismissed = false) => {
    setRecsOpen(false)
    if (markDismissed) {
      dismissedRecsInFocusRef.current = true
    }
  }, [])

  const toggleRecommendations = useCallback(() => {
    setRecsOpen((prev) => {
      const next = !prev
      dismissedRecsInFocusRef.current = !next
      return next
    })
  }, [])

  // Collapse Smart Recommendations on outside click or Escape key
  useEffect(() => {
    if (!recsOpen) return undefined
    const handlePointerDown = (ev: MouseEvent) => {
      const target = ev.target as Node | null
      if (!target) return
      if (heroSectionRef.current?.contains(target)) return
      setRecsOpen(false)
      dismissedRecsInFocusRef.current = false
    }
    const handleKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        setRecsOpen(false)
        dismissedRecsInFocusRef.current = true
      }
    }
    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [recsOpen])

  const readSkipSelfVerify = useCallback((): boolean => {
    try {
      return window.localStorage?.getItem(APP_CENTER_AUTO_VERIFY_STORAGE_KEY) !== 'true'
    } catch {
      return true
    }
  }, [])

  const focusHeroComposer = useCallback((placeCaretAtEnd = true) => {
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
    window.setTimeout(() => {
      const el = composerInputRef.current
      if (!el) return
      el.focus()
      if (placeCaretAtEnd) {
        const len = el.value.length
        el.setSelectionRange(len, len)
      }
    }, 40)
  }, [])

  const insertHeroTrigger = useCallback(
    (ch: '@' | '/') => {
      // Close Smart Recommendations so the @ / / autocomplete popover has clean space below
      setRecsOpen(false)
      dismissedRecsInFocusRef.current = true
      const el = composerInputRef.current
      const isSameOpen = triggerOpenOnDownRef.current === ch
      triggerOpenOnDownRef.current = null
      const update = computeTriggerButtonUpdate(
        prompt,
        el?.selectionStart,
        el?.selectionEnd,
        ch,
        isSameOpen,
      )
      if (update.textChanged) {
        setPrompt(update.text)
      }
      window.requestAnimationFrame(() => {
        activateTextareaTrigger(composerInputRef.current, update.caret, update.action)
      })
    },
    [prompt],
  )

  const handleAddContextChip = useCallback((chip: ContextChipItem) => {
    setContextChips((prev) => (prev.some((c) => c.id === chip.id) ? prev : [...prev, chip]))
  }, [])

  const handleRemoveContextChip = useCallback((id: string) => {
    setContextChips((prev) => prev.filter((c) => c.id !== id))
  }, [])

  const handleSlashAction = useCallback(
    (actionId: HubSlashActionId): boolean => {
      if (actionId === 'import-app') {
        onOpenInstallModal()
        return true
      }
      if (actionId === 'open-history') {
        onOpenHubWorkspace({ openHistory: true })
        return true
      }
      if (actionId === 'open-settings') {
        onOpenSettings()
        return true
      }
      return false
    },
    [onOpenHubWorkspace, onOpenInstallModal, onOpenSettings],
  )

  const hubTriggers = useMemo(
    () =>
      buildAppCenterHubTriggers({
        apps,
        t,
        attachContextChips: true,
        onSlashAction: handleSlashAction,
      }),
    [apps, t, handleSlashAction],
  )

  const handleSendHub = useCallback(
    async (rawText: string) => {
      const trimmed = rawText.trim()
      if (!trimmed || startingHub) return
      setStartingHub(true)
      try {
        const mentionedAppIds = extractMentionedAppIds(trimmed, contextChips, apps)
        const ok = await onStartHubChat({
          prompt: trimmed,
          mentionedAppIds,
          skipSelfVerify: readSkipSelfVerify(),
          model: selectedModel,
        })
        if (ok !== false) {
          setPrompt('')
          setContextChips([])
        }
      } finally {
        setStartingHub(false)
      }
    },
    [apps, contextChips, onStartHubChat, readSkipSelfVerify, selectedModel, startingHub],
  )

  const handleVoiceTranscript = useCallback((text: string) => {
    const clean = text.trim()
    if (!clean) return
    setPrompt((prev) => {
      const trimmed = prev.trim()
      return trimmed ? `${trimmed} ${clean}` : clean
    })
    composerInputRef.current?.focus()
  }, [])

  const handleMentionApp = useCallback(
    (event: React.MouseEvent, app: AppSummary) => {
      event.stopPropagation()
      dismissedRecsInFocusRef.current = true
      setRecsOpen(false)
      handleAddContextChip(createAppContextChip(app))
      focusHeroComposer(true)
    },
    [focusHeroComposer, handleAddContextChip],
  )

  const handleRemixBuiltin = useCallback(
    (item: BuiltinAppCatalogItem) => {
      dismissedRecsInFocusRef.current = true
      setRecsOpen(false)
      const seed = formatText(t, 'hubDiscoverRemixPrompt', {
        name: item.name,
        id: item.id,
      })
      setContextChips([])
      setPrompt(seed)
      focusHeroComposer(true)
    },
    [focusHeroComposer, t],
  )

  const handleSelectRecommendation = useCallback(
    (item: SmartRecommendationItem) => {
      dismissedRecsInFocusRef.current = true
      setRecsOpen(false)
      setPrompt(item.prompt)
      setContextChips(item.chips)
      focusHeroComposer(true)
    },
    [focusHeroComposer],
  )

  const handleInstallBuiltinClick = useCallback(
    async (item: BuiltinAppCatalogItem, overwrite = false) => {
      if (installingBuiltinId) return
      setInstallingBuiltinId(item.id)
      try {
        await onInstallBuiltin(item, overwrite)
      } finally {
        setInstallingBuiltinId(null)
      }
    },
    [installingBuiltinId, onInstallBuiltin],
  )

  const installedById = useMemo(() => {
    const map = new Map<string, AppSummary>()
    for (const app of apps) map.set(app.id, app)
    return map
  }, [apps])

  const filteredApps = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return apps
    return apps.filter(
      (app) =>
        app.name.toLowerCase().includes(q)
        || app.id.toLowerCase().includes(q)
        || (app.description && app.description.toLowerCase().includes(q)),
    )
  }, [apps, search])

  const filteredBuiltins = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return builtinApps
    return builtinApps.filter(
      (item) =>
        item.name.toLowerCase().includes(q)
        || item.id.toLowerCase().includes(q)
        || item.description.toLowerCase().includes(q)
        || (item.category && item.category.toLowerCase().includes(q))
        || (item.highlights && item.highlights.some((h) => h.toLowerCase().includes(q))),
    )
  }, [builtinApps, search])

  const runningHubCount = useMemo(
    () => activeBuilds.filter((b) => b.running).length,
    [activeBuilds],
  )

  const handleLaunch = async (event: React.MouseEvent, app: AppSummary) => {
    event.stopPropagation()
    setBusyAppId(app.id)
    try {
      await onLaunchApp(app)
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

  const handleOpenInstalledSmart = (app: AppSummary) => {
    const mode = app.displayMode ?? 'app'
    if (mode === 'floating') {
      void onOpenFloatingApp(app)
    } else if (app.hasMainView !== false && (mode === 'sidebar' || mode === 'both')) {
      onOpenSidebarApp(app)
    } else {
      void onLaunchApp(app)
    }
  }

  const composerLeftSlot = (
    <div className="dsh-app-center-hub-composer-left">
      <button
        type="button"
        className="dsh-app-center-trigger-pill"
        disabled={startingHub}
        title={t('hubTriggerAppBtnTitle')}
        onMouseDown={(e) => {
          e.preventDefault()
          triggerOpenOnDownRef.current = isTriggerPopoverOpenForChar('@') ? '@' : null
        }}
        onClick={() => insertHeroTrigger('@')}
      >
        <span className="dsh-app-center-trigger-pill-glyph" aria-hidden="true">@</span>
        <span>{t('hubTriggerAppBtn')}</span>
      </button>
      <button
        type="button"
        className="dsh-app-center-trigger-pill"
        disabled={startingHub}
        title={t('hubTriggerCmdBtnTitle')}
        onMouseDown={(e) => {
          e.preventDefault()
          triggerOpenOnDownRef.current = isTriggerPopoverOpenForChar('/') ? '/' : null
        }}
        onClick={() => insertHeroTrigger('/')}
      >
        <span className="dsh-app-center-trigger-pill-glyph" aria-hidden="true">/</span>
        <span>{t('hubTriggerCmdBtn')}</span>
      </button>
      <button
        type="button"
        className="dsh-app-center-trigger-pill dsh-app-center-trigger-pill-recs"
        data-active={recsOpen ? 'true' : undefined}
        aria-expanded={recsOpen}
        disabled={startingHub}
        title={t('hubSmartRecBtnTitle')}
        onMouseDown={(e) => e.preventDefault()}
        onClick={toggleRecommendations}
      >
        <SparklesIcon size={12} />
        <span>{t('hubSmartRecBtn')}</span>
      </button>
      {renderSlot?.('app-center.create.composer.extra', {})}
    </div>
  )

  const composerTrailingExtra = (
    <>
      <ModelSelector
        modelBridge={modelBridge}
        t={t}
        value={selectedModel}
        compact
        menuPlacement="down"
        disabled={startingHub}
        onChange={setSelectedModel}
      />
      <VoiceHoldButton
        speechBridge={speechBridge}
        t={t}
        speechAvailable={speechAvailable}
        variant="icon"
        compact
        disabled={startingHub}
        onTranscript={handleVoiceTranscript}
      />
    </>
  )

  const hasApps = apps.length > 0

  return (
    <div className="dsh-app-center-view">
      {/* 1. Calm Borderless Top Bar */}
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

          {runningHubCount > 0 && (
            <button
              type="button"
              className="dsh-app-center-hub-running-pill dsh-app-center-num"
              onClick={() => {
                const first = activeBuilds[0]
                if (first) onResumeBuild(first)
                else onOpenHubWorkspace({ openHistory: true })
              }}
            >
              <QuietSpinner size={11} />
              <span>{formatText(t, 'hubRunningSessionsPill', { count: runningHubCount })}</span>
            </button>
          )}
        </div>

        <div className="dsh-app-center-topbar-right">
          <button
            type="button"
            className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
            onClick={() => onOpenHubWorkspace({ openHistory: true })}
          >
            <MessageSquareIcon size={13} />
            <span>{t('hubHistoryBtn')}</span>
            {hubSessions.length > 0 && (
              <span className="dsh-app-center-topbar-badge dsh-app-center-num">
                {hubSessions.length}
              </span>
            )}
          </button>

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

      <div ref={scrollRef} className="dsh-app-center-scroll dsh-app-center-home-scroll">
        <div className="dsh-app-center-container dsh-app-center-home-stack">
          {renderSlot?.('app-center.home.banner', {})}

          <PermissionBanner
            t={t}
            approvals={pendingApprovals}
            onResolve={onResolveApproval}
          />

          {/* 2. Always-On Centered Hero Agent Omnibox + On-Demand Smart Recommendations */}
          <section
            ref={heroSectionRef}
            className="dsh-app-center-hub-hero"
            aria-label={t('hubHeroHeading')}
          >
            <div className="dsh-app-center-hub-hero-head">
              <button
                type="button"
                className="dsh-app-center-hub-hero-title-btn"
                data-open={recsOpen ? 'true' : undefined}
                aria-expanded={recsOpen}
                title={t('hubSmartRecBtnTitle')}
                onClick={toggleRecommendations}
              >
                <span className="dsh-app-center-hub-hero-title">{t('hubHeroHeading')}</span>
                <span className="dsh-app-center-hub-hero-title-cue" aria-hidden="true">
                  <ChevronDownIcon size={14} />
                </span>
              </button>
            </div>

            <div
              className="dsh-app-center-hub-composer-wrap"
              onFocusCapture={(ev) => {
                if (
                  (ev.target as Node | null) === composerInputRef.current &&
                  !prompt.trim() &&
                  contextChips.length === 0 &&
                  !dismissedRecsInFocusRef.current
                ) {
                  setRecsOpen(true)
                }
              }}
              onBlurCapture={(ev) => {
                const nextFocused = ev.relatedTarget as Node | null
                if (!nextFocused || !heroSectionRef.current?.contains(nextFocused)) {
                  dismissedRecsInFocusRef.current = false
                }
              }}
            >
              <ChatComposer
                variant="hero"
                locale={locale}
                inputRef={composerInputRef}
                value={prompt}
                onChange={(nextVal) => {
                  setPrompt(nextVal)
                  if (nextVal.trim().length > 0 && recsOpen) {
                    setRecsOpen(false)
                  }
                }}
                onSend={(text) => {
                  setRecsOpen(false)
                  void handleSendHub(text)
                }}
                submitting={startingHub}
                disabled={startingHub}
                minRows={3}
                placeholder={t('hubHeroPlaceholder')}
                triggers={hubTriggers}
                triggerPlacement="below"
                contextChips={contextChips}
                onAddContextChip={handleAddContextChip}
                onRemoveContextChip={handleRemoveContextChip}
                showVoice={false}
                leftSlot={composerLeftSlot}
                trailingExtra={composerTrailingExtra}
              />
            </div>

            <SmartRecommendations
              open={recsOpen}
              apps={apps}
              locale={locale}
              t={t}
              onGenerate={onGenerateSmartRecommendations}
              onSelect={handleSelectRecommendation}
              onClose={() => closeRecommendations(true)}
            />
          </section>

          {/* Active Running Sessions Strip (quick resume) */}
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
                          {build.appName || build.title || t('hubDefaultTitle')}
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
                      className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                      onClick={() => onResumeBuild(build)}
                    >
                      <span>{t('activeBuildReturn')}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 3. Segmented Tab Bar: 已安装 | 发现 + Contextual Search */}
          <div className="dsh-app-center-home-tabs-bar">
            <div className="dsh-app-center-segmented" role="tablist" aria-label={t('title')}>
              <button
                type="button"
                role="tab"
                aria-selected={homeTab === 'installed'}
                className="dsh-app-center-segmented-tab"
                data-active={homeTab === 'installed' ? 'true' : undefined}
                onClick={() => onHomeTabChange('installed')}
              >
                <GridAppsIcon size={13} />
                <span>{t('hubTabInstalled')}</span>
                <span className="dsh-app-center-segmented-count dsh-app-center-num">
                  {apps.length}
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={homeTab === 'discover'}
                className="dsh-app-center-segmented-tab"
                data-active={homeTab === 'discover' ? 'true' : undefined}
                onClick={() => onHomeTabChange('discover')}
              >
                <CompassIcon size={13} />
                <span>{t('hubTabDiscover')}</span>
                {builtinApps.length > 0 && (
                  <span className="dsh-app-center-segmented-count dsh-app-center-num">
                    {builtinApps.length}
                  </span>
                )}
              </button>
            </div>

            <div className="dsh-app-center-search">
              <SearchIcon size={13} className="dsh-app-center-search-icon" />
              <input
                type="text"
                className="dsh-app-center-search-input"
                value={search}
                placeholder={
                  homeTab === 'installed'
                    ? t('hubSearchInstalledPlaceholder')
                    : t('hubSearchDiscoverPlaceholder')
                }
                aria-label={
                  homeTab === 'installed'
                    ? t('hubSearchInstalledPlaceholder')
                    : t('hubSearchDiscoverPlaceholder')
                }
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
          </div>

          {/* 4A. Tab 1: 已安装 */}
          {homeTab === 'installed' && (
            <div className="dsh-app-center-library-stack" role="tabpanel">
              {loading && !hasApps ? (
                <div className="dsh-app-center-loading-state">
                  <QuietSpinner size={16} />
                  <span>{t('loadingApps')}</span>
                </div>
              ) : !hasApps ? (
                <div className="dsh-app-center-tray">
                  <div className="dsh-app-center-tray-inner dsh-app-center-installed-empty">
                    <EmptyArt />
                    <h3 className="dsh-app-center-installed-empty-title">
                      {t('hubInstalledEmptyTitle')}
                    </h3>
                    <p className="dsh-app-center-installed-empty-desc">
                      {t('hubInstalledEmptyDesc')}
                    </p>
                    <div className="dsh-app-center-installed-empty-actions">
                      <button
                        type="button"
                        className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                        onClick={() => onHomeTabChange('discover')}
                      >
                        <CompassIcon size={13} />
                        <span>{t('hubGoDiscoverBtn')}</span>
                      </button>
                      <button
                        type="button"
                        className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
                        onClick={onOpenInstallModal}
                      >
                        <DownloadIcon size={13} />
                        <span>{t('hubDiscoverImportAction')}</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : filteredApps.length === 0 ? (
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
                    const isBusy = busyAppId === app.id
                    const hasPendingUpgrade = Boolean(
                      app.pendingUpgrade && !app.pendingUpgrade.dismissed,
                    )
                    const modeLabel = t(`displayModeShort_${mode}`)
                    const cardExtraSlot = renderSlot?.('app-center.app.card.actions', { app })

                    return (
                      <article
                        key={app.id}
                        className="dsh-app-center-app-card"
                        onClick={() => onOpenDetail(app.id)}
                      >
                        <div className="dsh-app-center-app-card-top">
                          <div className="dsh-app-center-squircle dsh-app-center-squircle-md" aria-hidden="true">
                            {iconUrl ? (
                              <img src={iconUrl} alt="" />
                            ) : (
                              <AppFallbackIcon size={19} />
                            )}
                          </div>
                          <div className="dsh-app-center-app-info">
                            <div className="dsh-app-center-app-name-row">
                              <h3 className="dsh-app-center-app-name" title={app.name}>
                                {app.name}
                              </h3>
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
                            >
                              {app.description || t('noDescription')}
                            </p>
                          </div>

                          {isFloating ? (
                            <button
                              type="button"
                              className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm dsh-app-center-card-open-btn"
                              disabled={isBusy}
                              aria-busy={isBusy || undefined}
                              onClick={(e) => void handleOpenFloating(e, app)}
                            >
                              <span>{t('summonApp')}</span>
                            </button>
                          ) : canSidebar ? (
                            <button
                              type="button"
                              className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm dsh-app-center-card-open-btn"
                              disabled={isBusy}
                              onClick={(e) => handleOpenSidebar(e, app)}
                            >
                              <span>{t('openApp')}</span>
                            </button>
                          ) : (
                            <button
                              type="button"
                              className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm dsh-app-center-card-open-btn"
                              disabled={isBusy}
                              aria-busy={isBusy || undefined}
                              onClick={(e) => void handleLaunch(e, app)}
                            >
                              <span>
                                {isBusy ? t('openingApp') : app.running ? t('focusApp') : t('openApp')}
                              </span>
                            </button>
                          )}
                        </div>

                        <div className="dsh-app-center-app-foot">
                          <span className="dsh-app-center-status-inline">
                            <span
                              className="dsh-app-center-form-meta dsh-app-center-num"
                              title={
                                app.primaryShortcut
                                  ? `${modeLabel} · ${formatShortcutDisplay(app.primaryShortcut)}`
                                  : modeLabel
                              }
                            >
                              {app.primaryShortcut
                                ? `${modeLabel} · ${formatShortcutDisplay(app.primaryShortcut)}`
                                : modeLabel}
                            </span>
                          </span>

                          <div className="dsh-app-center-app-foot-actions">
                            <button
                              type="button"
                              className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
                              disabled={isBusy}
                              title={formatText(t, 'hubMentionAppTooltip', { name: app.name })}
                              onClick={(e) => handleMentionApp(e, app)}
                            >
                              <span className="dsh-app-center-mono" aria-hidden="true">@</span>
                              <span>{t('hubMentionAppBtn')}</span>
                            </button>
                            <button
                              type="button"
                              className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
                              disabled={isBusy}
                              onClick={(e) => {
                                e.stopPropagation()
                                onIterateApp(app)
                              }}
                            >
                              {t('chatModify')}
                            </button>
                            <button
                              type="button"
                              className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm dsh-app-center-button-icon"
                              disabled={isBusy}
                              aria-label={t('hubDetailSettingsTooltip')}
                              title={t('hubDetailSettingsTooltip')}
                              onClick={(e) => {
                                e.stopPropagation()
                                onOpenDetail(app.id)
                              }}
                            >
                              <SlidersIcon size={13} />
                            </button>
                            {cardExtraSlot && (
                              <span
                                className="dsh-app-center-slot-inline"
                                onClick={(e) => e.stopPropagation()}
                              >
                                {cardExtraSlot}
                              </span>
                            )}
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

          {/* 4B. Tab 2: 发现 (6 Official Flagship Apps + External Import) */}
          {homeTab === 'discover' && (
            <div className="dsh-app-center-discover-stack" role="tabpanel">
              {/* Section 1: 6 Official Flagship Apps (1-click install + Remix) */}
              <section className="dsh-app-center-discover-section">
                <div className="dsh-app-center-discover-head">
                  <div>
                    <h3 className="dsh-app-center-discover-title">
                      {t('hubDiscoverOfficialHeading')}
                    </h3>
                    <p className="dsh-app-center-discover-sub">
                      {t('hubDiscoverOfficialSubtitle')}
                    </p>
                  </div>
                </div>

                {filteredBuiltins.length === 0 ? (
                  <div className="dsh-app-center-search-empty">
                    <p>{t('hubDiscoverEmptySearch')}</p>
                    {search && (
                      <button
                        type="button"
                        className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                        onClick={() => setSearch('')}
                      >
                        {t('searchEmptyClear')}
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="dsh-app-center-discover-grid">
                    {filteredBuiltins.map((item) => {
                      const iconUrl = resolveBuiltinIconUrl(item)
                      const installedApp = item.installedAppId
                        ? installedById.get(item.installedAppId)
                        : installedById.get(item.id)
                      const isInstalling = installingBuiltinId === item.id
                      const modeShortKey = `displayModeShort_${item.suggestedDisplayMode}`
                      const modeLabel = t(modeShortKey)

                      return (
                        <article key={item.id} className="dsh-app-center-discover-card">
                          <div className="dsh-app-center-discover-card-top">
                            <div className="dsh-app-center-squircle dsh-app-center-squircle-md" aria-hidden="true">
                              {iconUrl ? (
                                <img src={iconUrl} alt="" />
                              ) : (
                                <AppFallbackIcon size={19} />
                              )}
                            </div>

                            <div className="dsh-app-center-app-info">
                              <div className="dsh-app-center-app-name-row">
                                <h4 className="dsh-app-center-app-name" title={item.name}>
                                  {item.name}
                                </h4>
                                <span className="dsh-app-center-discover-ver dsh-app-center-num">
                                  v{item.version}
                                </span>
                                {item.installed && (
                                  <span
                                    className="dsh-app-center-discover-status"
                                    data-tone={item.hasUpdate ? 'update' : 'installed'}
                                  >
                                    {item.hasUpdate
                                      ? t('builtinUpdateBadge')
                                      : t('builtinInstalledBadge')}
                                  </span>
                                )}
                              </div>
                              <p
                                className="dsh-app-center-app-desc"
                                title={item.description}
                              >
                                {item.description}
                              </p>
                            </div>
                          </div>

                          <div className="dsh-app-center-discover-foot">
                            <span
                              className="dsh-app-center-form-meta dsh-app-center-num"
                              title={
                                item.primaryShortcut
                                  ? `${modeLabel} · ${formatShortcutDisplay(item.primaryShortcut)}`
                                  : modeLabel
                              }
                            >
                              {modeLabel}
                            </span>

                            <div className="dsh-app-center-discover-actions">
                              <button
                                type="button"
                                className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
                                title={formatText(t, 'hubDiscoverRemixTooltip', { name: item.name })}
                                onClick={() => handleRemixBuiltin(item)}
                              >
                                <WandIcon size={12} />
                                <span>{t('hubDiscoverRemixBtn')}</span>
                              </button>

                              {item.installed && !item.hasUpdate && installedApp ? (
                                <button
                                  type="button"
                                  className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                                  onClick={() => handleOpenInstalledSmart(installedApp)}
                                >
                                  <span>{t('hubDiscoverOpenBtn')}</span>
                                </button>
                              ) : item.installed && item.hasUpdate ? (
                                <button
                                  type="button"
                                  className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm dsh-app-center-button-tonal-accent"
                                  disabled={installingBuiltinId !== null}
                                  aria-busy={isInstalling || undefined}
                                  title={formatText(t, 'builtinUpdateNow', {
                                    version: item.version,
                                  })}
                                  onClick={() => void handleInstallBuiltinClick(item, true)}
                                >
                                  {isInstalling && <QuietSpinner size={12} />}
                                  <span>
                                    {isInstalling ? t('builtinUpdating') : t('hubDiscoverUpdateShort')}
                                  </span>
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                                  disabled={installingBuiltinId !== null}
                                  aria-busy={isInstalling || undefined}
                                  onClick={() => void handleInstallBuiltinClick(item, false)}
                                >
                                  {isInstalling && <QuietSpinner size={12} />}
                                  <span>
                                    {isInstalling
                                      ? t('builtinInstalling')
                                      : t('builtinInstallShort')}
                                  </span>
                                </button>
                              )}
                            </div>
                          </div>
                        </article>
                      )
                    })}
                  </div>
                )}
              </section>

              {/* Section 2: External Import Banner (GitHub / npm / archive / local) */}
              <section className="dsh-app-center-import-card dsh-app-center-import-banner">
                <div className="dsh-app-center-import-banner-copy">
                  <h3 className="dsh-app-center-import-banner-title">
                    {t('hubDiscoverImportHeading')}
                  </h3>
                  <p className="dsh-app-center-import-banner-desc">
                    {t('hubDiscoverImportDesc')}
                  </p>
                  <div className="dsh-app-center-import-sources">
                    <span className="dsh-app-center-import-source-pill">
                      <GlobeIcon size={11} />
                      <span>GitHub</span>
                    </span>
                    <span className="dsh-app-center-import-source-pill">
                      <PackageIcon size={11} />
                      <span>npm</span>
                    </span>
                    <span className="dsh-app-center-import-source-pill">
                      <ArchiveIcon size={11} />
                      <span>{t('installSourceKind_archive')}</span>
                    </span>
                    <span className="dsh-app-center-import-source-pill">
                      <FolderIcon size={11} />
                      <span>{t('installSourceKind_local')}</span>
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                  onClick={onOpenInstallModal}
                >
                  <DownloadIcon size={13} />
                  <span>{t('hubDiscoverImportAction')}</span>
                </button>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
