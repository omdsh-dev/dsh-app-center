/**
 * Top-level App Center main panel orchestrating Versioned Visual Onboarding,
 * Home/AppList (with Built-in Recommended Apps & External Install Modal),
 * EditAppModal, SettingsView, TroubleshootView, AppDetail, and CreateStudio.
 *
 * Keeps DSH sidebar slots and Better Ask client scope synchronized live via
 * custom events (`dsh-app-center:apps-updated`, `dsh-app-center:plugin-scopes-updated`).
 */
import React, { useCallback, useEffect, useId, useRef, useState } from 'react'
import { AppDetail } from './AppDetail'
import { AppList } from './AppList'
import { CreateStudio } from './CreateStudio'
import { EditAppModal } from './EditAppModal'
import { InstallAppModal } from './InstallAppModal'
import { formatText } from './locale'
import { Onboarding } from './Onboarding'
import {
  callAppCenterRpc,
  consumePendingClientNav,
  dispatchAppsUpdatedEvent,
  dispatchPluginScopesUpdatedEvent,
  isUserMode,
  readStoredMode,
  readStoredOnboardingVersion,
  selectDshPanel,
  sidebarPanelIdForApp,
  writeStoredMode,
  writeStoredOnboardingVersion,
} from './rpc'
import { SettingsView } from './SettingsView'
import { CSS } from './styles'
import { TroubleshootView } from './TroubleshootView'
import {
  CURRENT_ONBOARDING_VERSION,
  DEFAULT_LLM_MAX_CONCURRENCY,
  DEFAULT_PLUGIN_SCOPES,
  normalizeLlmMaxConcurrency,
  normalizePluginScopes,
  type ActiveBuildSummary,
  type AppCenterAskInterceptor,
  type AppDisplayMode,
  type AppModelsState,
  type AppSummary,
  type BridgeStatusInfo,
  type BuiltinAppCatalogItem,
  type CapabilityApprovalDecision,
  type CapabilityApprovalRequest,
  type DefaultCuaPolicy,
  type DshClientContext,
  type GlobalHotkeyBinding,
  type HelperStatusInfo,
  type LlmQueueStats,
  type PendingNavIntent,
  type PluginScopes,
  type TranslateFn,
  type UserMode,
  type VoiceStatusInfo,
} from './types'

type PageView =
  | { kind: 'list' }
  | { kind: 'settings' }
  | { kind: 'troubleshoot'; initialError?: string; fromAppId?: string }
  | { kind: 'detail'; appId: string }
  | {
      kind: 'create'
      initialIdea?: string
      initialPrompt?: string
      sessionId?: string
      appId?: string
      appName?: string
      iterateApp?: { appId: string; appName: string }
    }

function deriveDraftName(idea: string, fallback: string): string {
  const cleaned = idea.trim().replace(/\s+/g, ' ')
  if (!cleaned) return fallback
  return cleaned.length > 26 ? `${cleaned.slice(0, 26)}…` : cleaned
}

export interface AppCenterPageProps {
  ctx: DshClientContext
  t: TranslateFn
  askInterceptor?: AppCenterAskInterceptor
}

export function AppCenterPage({ ctx, t, askInterceptor }: AppCenterPageProps) {
  const [mode, setMode] = useState<UserMode | null>(readStoredMode)
  const [onboardingCompletedVersion, setOnboardingCompletedVersion] = useState<number>(
    readStoredOnboardingVersion,
  )
  const [currentOnboardingVersion, setCurrentOnboardingVersion] = useState<number>(
    CURRENT_ONBOARDING_VERSION,
  )
  const [reopenedOnboarding, setReopenedOnboarding] = useState<boolean>(false)
  const [onboardingSubmitting, setOnboardingSubmitting] = useState<boolean>(false)
  const [onboardingError, setOnboardingError] = useState<string | null>(null)
  const [pluginScopes, setPluginScopes] = useState<Required<PluginScopes>>(DEFAULT_PLUGIN_SCOPES)
  const [appModels, setAppModels] = useState<AppModelsState | null>(null)
  const [llmMaxConcurrency, setLlmMaxConcurrency] = useState<number>(DEFAULT_LLM_MAX_CONCURRENCY)
  const [llmQueue, setLlmQueue] = useState<LlmQueueStats | null>(null)
  const [helper, setHelper] = useState<HelperStatusInfo | null>(null)
  const [hotkeys, setHotkeys] = useState<GlobalHotkeyBinding[]>([])

  const [view, setView] = useState<PageView>({ kind: 'list' })
  const [apps, setApps] = useState<AppSummary[]>([])
  const [builtins, setBuiltins] = useState<BuiltinAppCatalogItem[]>([])
  const [busyBuiltinId, setBusyBuiltinId] = useState<string | null>(null)
  const [installModalOpen, setInstallModalOpen] = useState<boolean>(false)
  const [editingApp, setEditingApp] = useState<AppSummary | null>(null)

  const [activeBuilds, setActiveBuilds] = useState<ActiveBuildSummary[]>([])
  const [bridge, setBridge] = useState<BridgeStatusInfo | null>(null)
  const [voice, setVoice] = useState<VoiceStatusInfo | null>(null)
  const [paths, setPaths] = useState<{ appsDir: string; applicationsDir: string } | null>(null)
  const [defaultCuaPolicy, setDefaultCuaPolicy] = useState<DefaultCuaPolicy>('ask')
  const [pendingApprovals, setPendingApprovals] = useState<CapabilityApprovalRequest[]>([])
  const [speechAvailable, setSpeechAvailable] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(true)
  const [notice, setNotice] = useState<{ kind: 'status' | 'error'; text: string } | null>(null)

  const headingRef = useRef<HTMLHeadingElement | null>(null)
  const focusHeadingRef = useRef(false)
  const headingId = useId()

  const applyIncomingNav = useCallback(
    (incomingNav: PendingNavIntent | null | undefined, appList: AppSummary[]) => {
      if (!incomingNav || typeof incomingNav.view !== 'string') return
      void callAppCenterRpc(ctx, 'consumePendingNav', undefined).catch(() => {})
      if (incomingNav.view === 'troubleshoot') {
        setView({
          kind: 'troubleshoot',
          initialError: incomingNav.error,
          fromAppId: incomingNav.appId,
        })
      } else if (incomingNav.view === 'create' && incomingNav.sessionId && incomingNav.appId) {
        const matched = appList.find((a) => a.id === incomingNav.appId)
        setView({
          kind: 'create',
          appId: incomingNav.appId,
          appName: matched?.name || incomingNav.appId,
          sessionId: incomingNav.sessionId,
        })
      } else if (incomingNav.view === 'detail' && incomingNav.appId) {
        setView({ kind: 'detail', appId: incomingNav.appId })
      }
    },
    [ctx],
  )

  const refreshState = useCallback(async (silent = false) => {
    if (!silent) setLoading(true)
    try {
      const state = await callAppCenterRpc(ctx, 'getState', undefined)
      const nextApps = Array.isArray(state.apps) ? state.apps : []
      setApps(nextApps)
      dispatchAppsUpdatedEvent(nextApps)

      if (Array.isArray(state.builtinApps)) {
        setBuiltins(state.builtinApps)
      }
      setActiveBuilds(Array.isArray(state.activeBuilds) ? state.activeBuilds : [])
      setBridge(state.bridge ?? null)
      setVoice(state.voice ?? null)
      setPaths(state.paths ?? null)
      if (state.defaultCuaPolicy === 'ask' || state.defaultCuaPolicy === 'deny') {
        setDefaultCuaPolicy(state.defaultCuaPolicy)
      }
      setPendingApprovals(Array.isArray(state.pendingApprovals) ? state.pendingApprovals : [])
      setSpeechAvailable(Boolean(state.speechAvailable))

      const nextScopes = normalizePluginScopes(state.pluginScopes)
      setPluginScopes(nextScopes)
      dispatchPluginScopesUpdatedEvent(nextScopes)
      if (state.appModels) {
        setAppModels(state.appModels)
      }
      if (typeof state.llmMaxConcurrency === 'number') {
        setLlmMaxConcurrency(normalizeLlmMaxConcurrency(state.llmMaxConcurrency))
      }
      if (state.llmQueue) {
        setLlmQueue(state.llmQueue)
      }
      if (state.helper) {
        setHelper(state.helper)
      }
      if (Array.isArray(state.hotkeys)) {
        setHotkeys(state.hotkeys)
      }

      const hostCurrentVer =
        typeof state.currentOnboardingVersion === 'number' && state.currentOnboardingVersion > 0
          ? state.currentOnboardingVersion
          : CURRENT_ONBOARDING_VERSION
      setCurrentOnboardingVersion(hostCurrentVer)

      const hostCompletedVer =
        typeof state.onboardingCompletedVersion === 'number' && state.onboardingCompletedVersion >= 0
          ? state.onboardingCompletedVersion
          : 0
      const localCompletedVer = readStoredOnboardingVersion()
      if (hostCompletedVer > 0) {
        if (localCompletedVer !== hostCompletedVer) {
          writeStoredOnboardingVersion(hostCompletedVer)
        }
        setOnboardingCompletedVersion(hostCompletedVer)
      } else if (hostCompletedVer === 0 && localCompletedVer > 0 && state.onboardingCompletedVersion === 0) {
        writeStoredOnboardingVersion(0)
        setOnboardingCompletedVersion(0)
      }

      // Consume cross-window pending navigation intent (e.g. from external APP or EmbeddedAppView)
      applyIncomingNav(state.pendingNav, nextApps)

      // Sync mode between client localStorage and Host state cleanly
      const localMode = readStoredMode()
      if (localMode === null && isUserMode(state.mode)) {
        writeStoredMode(state.mode)
        setMode(state.mode)
      } else if (localMode !== null && state.mode !== localMode) {
        void callAppCenterRpc(ctx, 'setMode', { mode: localMode }).catch(() => {
          /* non-fatal sync */
        })
      }
    } catch {
      // Keep UI functional even if Host RPC is temporarily unavailable
    } finally {
      if (!silent) setLoading(false)
    }
  }, [ctx, applyIncomingNav])

  useEffect(() => {
    void refreshState(false)
  }, [refreshState])

  // Consume any queued client-side cross-panel nav immediately on mount (e.g. from EmbeddedAppView)
  useEffect(() => {
    const queued = consumePendingClientNav()
    if (queued) {
      applyIncomingNav(queued, apps)
    }
  }, [applyIncomingNav]) // eslint-disable-line react-hooks/exhaustive-deps

  // Receive instant cross-window deep-link events even when AppCenterPage is already on create/detail/settings
  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const onPendingNav = (ev: Event) => {
      consumePendingClientNav()
      const detail = (ev as CustomEvent<PendingNavIntent>).detail
      if (detail) {
        applyIncomingNav(detail, apps)
      }
    }
    window.addEventListener('dsh-app-center:pending-nav', onPendingNav)
    return () => window.removeEventListener('dsh-app-center:pending-nav', onPendingNav)
  }, [applyIncomingNav, apps])

  const needsOnboarding =
    reopenedOnboarding
    || mode === null
    || onboardingCompletedVersion < currentOnboardingVersion

  // Background poll on list view so active builds, CUA approvals and newly created apps show up live
  useEffect(() => {
    if (needsOnboarding || view.kind !== 'list') return undefined
    let disposed = false
    let timer: number | undefined
    const tick = async () => {
      if (disposed) return
      if (typeof document === 'undefined' || !document.hidden) {
        await refreshState(true)
      }
      if (!disposed) {
        timer = window.setTimeout(() => { void tick() }, 6000)
      }
    }
    timer = window.setTimeout(() => { void tick() }, 6000)
    return () => {
      disposed = true
      if (timer !== undefined) window.clearTimeout(timer)
    }
  }, [needsOnboarding, view.kind, refreshState])

  useEffect(() => {
    if (!notice || notice.kind !== 'status') return undefined
    const timer = window.setTimeout(() => setNotice(null), 4000)
    return () => window.clearTimeout(timer)
  }, [notice])

  useEffect(() => {
    if (!needsOnboarding && focusHeadingRef.current && headingRef.current !== null) {
      focusHeadingRef.current = false
      headingRef.current.focus()
    }
  }, [needsOnboarding])

  const chooseMode = useCallback((next: UserMode) => {
    const hadMode = mode !== null
    const saved = writeStoredMode(next)
    setMode(next)
    if (!hadMode) focusHeadingRef.current = true
    void callAppCenterRpc(ctx, 'setMode', { mode: next }).catch(() => {
      /* ignore host sync error if disconnected */
    })
    if (!saved) {
      setNotice({ kind: 'error', text: t('modeSaveError') })
      return
    }
    setNotice(
      hadMode
        ? {
            kind: 'status',
            text: t(next === 'ordinary' ? 'modeSwitchedOrdinary' : 'modeSwitchedProfessional'),
          }
        : null,
    )
  }, [ctx, mode, t])

  const handleCompleteOnboarding = useCallback(
    async (payload: { mode: UserMode; pluginScopes: Required<PluginScopes> }) => {
      setOnboardingSubmitting(true)
      setOnboardingError(null)
      try {
        const res = await callAppCenterRpc(ctx, 'completeOnboarding', {
          version: currentOnboardingVersion,
          mode: payload.mode,
          pluginScopes: payload.pluginScopes,
        })
        const normalizedScopes = normalizePluginScopes(res.pluginScopes)
        writeStoredMode(res.mode)
        writeStoredOnboardingVersion(res.onboardingCompletedVersion)
        setMode(res.mode)
        setOnboardingCompletedVersion(res.onboardingCompletedVersion)
        setPluginScopes(normalizedScopes)
        dispatchPluginScopesUpdatedEvent(normalizedScopes)
        setReopenedOnboarding(false)
        focusHeadingRef.current = true
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err)
        setOnboardingError(formatText(t, 'onboardingSaveError', { error: msg }))
      } finally {
        setOnboardingSubmitting(false)
      }
    },
    [ctx, currentOnboardingVersion, t],
  )

  const handleInstantCreate = useCallback(async (
    idea: string,
    opts?: { skipSelfVerify?: boolean; model?: { provider: string; model: string; reasoningEffort?: string } | null },
  ) => {
    if (mode === null) return
    try {
      const result = await callAppCenterRpc(ctx, 'startCreate', {
        idea,
        mode,
        skipSelfVerify: opts?.skipSelfVerify ?? true,
        ...(opts?.model ? { model: opts.model } : {}),
      })
      setView({
        kind: 'create',
        appId: result.appId,
        appName: deriveDraftName(idea, t('studioDraftFallback')),
        sessionId: result.sessionId,
        initialPrompt: idea,
      })
      void refreshState(true)
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'studioStartError', { error: msg }) })
    }
  }, [ctx, mode, t, refreshState])

  const handleResumeBuild = useCallback((build: ActiveBuildSummary) => {
    setView({
      kind: 'create',
      appId: build.appId,
      appName: build.appName,
      sessionId: build.sessionId,
      initialPrompt: build.initialPrompt || build.title,
    })
  }, [])

  const handleOpenBuildSession = useCallback(
    (appId: string, appName: string, sessionId: string, initialPrompt?: string) => {
      setView({
        kind: 'create',
        appId,
        appName,
        sessionId,
        initialPrompt,
      })
    },
    [],
  )

  const handleLaunchApp = useCallback(async (app: AppSummary) => {
    try {
      await callAppCenterRpc(ctx, 'launchApp', { appId: app.id })
      setNotice({ kind: 'status', text: formatText(t, 'launchSuccess', { name: app.name }) })
      void refreshState(true)
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'launchError', { error: msg }) })
    }
  }, [ctx, t, refreshState])

  const handleOpenSidebarApp = useCallback(
    (app: AppSummary) => {
      const ok = selectDshPanel(ctx, sidebarPanelIdForApp(app.id))
      if (!ok) {
        // Fallback if sidebar slot hasn't synced yet: force sync then select on next tick
        dispatchAppsUpdatedEvent(apps)
        window.setTimeout(() => {
          selectDshPanel(ctx, sidebarPanelIdForApp(app.id))
        }, 60)
      }
    },
    [ctx, apps],
  )

  const handleOpenSmartApp = useCallback(
    (app: AppSummary) => {
      if (app.hasMainView !== false && (app.displayMode === 'sidebar' || app.displayMode === 'both')) {
        handleOpenSidebarApp(app)
      } else {
        void handleLaunchApp(app)
      }
    },
    [handleOpenSidebarApp, handleLaunchApp],
  )

  const handleQuitApp = useCallback(async (app: AppSummary) => {
    try {
      await callAppCenterRpc(ctx, 'quitApp', { appId: app.id })
      setNotice({ kind: 'status', text: formatText(t, 'quitSuccess', { name: app.name }) })
      void refreshState(true)
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'quitError', { error: msg }) })
    }
  }, [ctx, t, refreshState])

  const handleIterateApp = useCallback((app: AppSummary) => {
    setView({
      kind: 'create',
      iterateApp: { appId: app.id, appName: app.name },
    })
  }, [])

  const handleInstallBuiltin = useCallback(
    async (builtin: BuiltinAppCatalogItem, displayMode: AppDisplayMode, overwrite = false) => {
      if (busyBuiltinId !== null) return
      setBusyBuiltinId(builtin.id)
      setNotice(null)
      try {
        const res = await callAppCenterRpc(ctx, 'installBuiltinApp', {
          builtinId: builtin.id,
          displayMode,
          overwrite,
        })
        setNotice({
          kind: 'status',
          text: formatText(t, overwrite ? 'builtinUpdateSuccess' : 'builtinInstallSuccess', {
            name: res.app.name,
          }),
        })
        await refreshState(true)
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err)
        setNotice({ kind: 'error', text: formatText(t, 'builtinInstallError', { error: msg }) })
      } finally {
        setBusyBuiltinId(null)
      }
    },
    [ctx, busyBuiltinId, t, refreshState],
  )

  const handleResolveApproval = useCallback(
    async (approvalId: string, decision: CapabilityApprovalDecision) => {
      try {
        await callAppCenterRpc(ctx, 'resolveApproval', { approvalId, decision })
        setPendingApprovals((prev) => prev.filter((item) => item.approvalId !== approvalId))
        setNotice({ kind: 'status', text: t('approvalResolved') })
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err)
        setNotice({ kind: 'error', text: formatText(t, 'approvalError', { error: msg }) })
      }
    },
    [ctx, t],
  )

  const onboardingHeadingId = `${headingId}-onboarding`

  if (needsOnboarding) {
    const isUpgrade =
      !reopenedOnboarding
      && (mode !== null || (onboardingCompletedVersion > 0 && onboardingCompletedVersion < currentOnboardingVersion))
    return (
      <section
        className="dsh-app-center-page"
        data-app-center="onboarding"
        aria-labelledby={onboardingHeadingId}
      >
        <style>{CSS}</style>
        <div className="dsh-app-center-scroll dsh-app-center-scroll-onboarding">
          <Onboarding
            t={t}
            headingId={onboardingHeadingId}
            initialMode={mode}
            initialScopes={pluginScopes}
            isUpgrade={isUpgrade}
            canCancel={reopenedOnboarding}
            submitting={onboardingSubmitting}
            error={onboardingError}
            onCancel={() => {
              setOnboardingError(null)
              setReopenedOnboarding(false)
            }}
            onComplete={handleCompleteOnboarding}
          />
        </div>
      </section>
    )
  }

  return (
    <section
      className="dsh-app-center-page"
      data-app-center={view.kind}
      aria-labelledby={view.kind === 'list' ? headingId : undefined}
    >
      <style>{CSS}</style>

      {view.kind === 'list' && (
        <AppList
          ctx={ctx}
          t={t}
          headingId={headingId}
          headingRef={headingRef}
          apps={apps}
          builtins={builtins}
          busyBuiltinId={busyBuiltinId}
          activeBuilds={activeBuilds}
          loading={loading}
          speechAvailable={speechAvailable}
          pendingApprovals={pendingApprovals}
          notice={notice}
          onOpenSettings={() => {
            setView({ kind: 'settings' })
            void refreshState(true)
          }}
          onOpenInstallModal={() => setInstallModalOpen(true)}
          onStartCreate={(initialIdea) => setView({ kind: 'create', initialIdea })}
          onInstantCreate={handleInstantCreate}
          onResumeBuild={handleResumeBuild}
          onOpenDetail={(appId) => setView({ kind: 'detail', appId })}
          onOpenSidebarApp={handleOpenSidebarApp}
          onLaunchApp={handleLaunchApp}
          onQuitApp={handleQuitApp}
          onEditApp={(target) => setEditingApp(target)}
          onIterateApp={handleIterateApp}
          onInstallBuiltin={handleInstallBuiltin}
          onOpenSmartApp={handleOpenSmartApp}
          onResolveApproval={handleResolveApproval}
        />
      )}

      {view.kind === 'settings' && (
        <SettingsView
          ctx={ctx}
          t={t}
          mode={mode ?? 'ordinary'}
          apps={apps}
          appModels={appModels}
          llmMaxConcurrency={llmMaxConcurrency}
          llmQueue={llmQueue}
          pluginScopes={pluginScopes}
          helper={helper}
          hotkeys={hotkeys}
          voice={voice}
          bridge={bridge}
          paths={paths}
          defaultCuaPolicy={defaultCuaPolicy}
          onBack={() => {
            setView({ kind: 'list' })
            void refreshState(true)
          }}
          onOpenTroubleshoot={() => setView({ kind: 'troubleshoot' })}
          onReopenOnboarding={() => {
            setOnboardingError(null)
            setReopenedOnboarding(true)
          }}
          onModeChange={chooseMode}
          onAppModelsUpdated={(next) => setAppModels(next)}
          onLlmConcurrencyUpdated={(next) => {
            setLlmMaxConcurrency(next.llmMaxConcurrency)
            setLlmQueue(next.llmQueue)
          }}
          onPluginScopesUpdated={(next) => setPluginScopes(next)}
          onHelperUpdated={(next) => setHelper(next)}
          onHotkeysUpdated={(next) => setHotkeys(next)}
          onVoiceUpdated={(nextVoice) => {
            setVoice(nextVoice)
            setSpeechAvailable(nextVoice.sttAvailable)
          }}
          onDefaultCuaPolicyUpdated={(nextPolicy) => setDefaultCuaPolicy(nextPolicy)}
        />
      )}

      {view.kind === 'troubleshoot' && (
        <TroubleshootView
          ctx={ctx}
          t={t}
          initialError={view.initialError}
          fromAppId={view.fromAppId}
          onBack={() => {
            setView({ kind: 'list' })
            void refreshState(true)
          }}
          onFixed={() => {
            void refreshState(true)
          }}
        />
      )}

      {view.kind === 'detail' && (
        <AppDetail
          ctx={ctx}
          t={t}
          appId={view.appId}
          onBack={() => {
            setView({ kind: 'list' })
            void refreshState(false)
          }}
          onDeleted={(appName) => {
            setView({ kind: 'list' })
            setNotice({ kind: 'status', text: formatText(t, 'deleteSuccess', { name: appName }) })
            void refreshState(false)
          }}
          onAppUpdated={async () => {
            await refreshState(true)
          }}
          onOpenSidebarApp={handleOpenSidebarApp}
          onRequestIterate={(appId, appName) => {
            setView({ kind: 'create', iterateApp: { appId, appName } })
          }}
          onOpenBuildSession={handleOpenBuildSession}
        />
      )}

      {view.kind === 'create' && (
        <CreateStudio
          ctx={ctx}
          t={t}
          mode={mode ?? 'ordinary'}
          speechAvailable={speechAvailable}
          askInterceptor={askInterceptor}
          initialIdea={view.initialIdea}
          initialPrompt={view.initialPrompt}
          initialSessionId={view.sessionId}
          initialAppId={view.appId}
          initialAppName={view.appName}
          iterateApp={view.iterateApp}
          onBack={() => {
            setView({ kind: 'list' })
            void refreshState(false)
          }}
          onOpenAppDetail={(appId) => {
            void refreshState(true)
            setView({ kind: 'detail', appId })
          }}
          onAppCreated={() => {
            void refreshState(true)
          }}
        />
      )}

      <InstallAppModal
        ctx={ctx}
        t={t}
        open={installModalOpen}
        onClose={() => setInstallModalOpen(false)}
        onInstalled={async () => {
          await refreshState(true)
        }}
        onOpenInstalledApp={(installed) => {
          handleOpenSmartApp(installed)
        }}
      />

      <EditAppModal
        ctx={ctx}
        t={t}
        app={editingApp}
        open={editingApp !== null}
        onClose={() => setEditingApp(null)}
        onSaved={async (updated) => {
          setNotice({
            kind: 'status',
            text: formatText(t, 'editSaveSuccess', { name: updated.name }),
          })
          await refreshState(true)
        }}
      />
    </section>
  )
}
