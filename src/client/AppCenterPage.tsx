/**
 * Top-level App Center main panel (`main` slot `key: 'app-center'`).
 *
 * Pure reactive slot component consuming:
 * - `useStore` + `actions` (from `@deepseek-ai/dsh-client-store`)
 * - `api`, `modelBridge`, `speechBridge`, `sessionBridge`, `askInterceptor` (injected typed face)
 * - `renderSlot` (narrowed to the 7 `'app-center.*'` child slots)
 * - `renderFactorySlot` (renders `'better-ask-user.embedded-panel'`)
 * - `t` (framework-bound `'app-center'` locale seat)
 *
 * ZERO raw `ctx` prop-drilling, ZERO `window.CustomEvent` hacks, ZERO 3s/6s polling loops!
 */
import React, { useCallback, useEffect, useId, useRef, useState } from 'react'
import { AppDetail } from './AppDetail'
import { AppList } from './AppList'
import type { AppCenterMainSlotProps } from './contract/slots'
import { CreateStudio } from './CreateStudio'
import { EditAppModal } from './EditAppModal'
import { InstallAppModal } from './InstallAppModal'
import { formatText, type AppCenterLocaleKey } from './locale'
import { Onboarding } from './Onboarding'
import { writeStoredMode, writeStoredOnboardingVersion } from './rpc'
import { SettingsView } from './SettingsView'
import { CSS } from './styles'
import { ToastViewport } from './Toast'
import { TroubleshootView } from './TroubleshootView'
import {
  APP_CENTER_HUB_APP_ID,
  normalizePluginScopes,
  type ActiveBuildSummary,
  type AppSummary,
  type BuiltinAppCatalogItem,
  type CapabilityApprovalDecision,
  type ModelSelectionChoice,
  type PluginScopes,
  type UserMode,
} from './types'

function deriveDraftName(idea: string, fallback: string): string {
  const cleaned = idea.trim().replace(/\s+/g, ' ')
  if (!cleaned) return fallback
  return cleaned.length > 26 ? `${cleaned.slice(0, 26)}…` : cleaned
}

export function AppCenterPage({
  t: slotT,
  useStore,
  actions,
  renderSlot,
  renderFactorySlot,
  api,
  modelBridge,
  speechBridge,
  sessionBridge,
  askInterceptor,
}: AppCenterMainSlotProps) {
  const t = useCallback(
    (key: string, params?: Record<string, string | number>) =>
      slotT(key as AppCenterLocaleKey, params),
    [slotT],
  )
  const mode = useStore((s) => s.mode)
  const onboardingCompletedVersion = useStore((s) => s.onboardingCompletedVersion)
  const currentOnboardingVersion = useStore((s) => s.currentOnboardingVersion)
  const reopenedOnboarding = useStore((s) => s.reopenedOnboarding)
  const pluginScopes = useStore((s) => s.pluginScopes)
  const appModels = useStore((s) => s.appModels)
  const llmMaxConcurrency = useStore((s) => s.llmMaxConcurrency)
  const llmQueue = useStore((s) => s.llmQueue)
  const helper = useStore((s) => s.helper)
  const hotkeys = useStore((s) => s.hotkeys)
  const view = useStore((s) => s.activeView)
  const homeTab = useStore((s) => s.homeTab)
  const apps = useStore((s) => s.apps)
  const builtinApps = useStore((s) => s.builtinApps)
  const activeBuilds = useStore((s) => s.activeBuilds)
  const hubSessions = useStore((s) => s.hubSessions)
  const bridge = useStore((s) => s.bridge)
  const voice = useStore((s) => s.voice)
  const paths = useStore((s) => s.paths)
  const defaultCuaPolicy = useStore((s) => s.defaultCuaPolicy)
  const pendingApprovals = useStore((s) => s.pendingApprovals)
  const pendingNav = useStore((s) => s.pendingNav)
  const exposedCapabilities = useStore((s) => s.exposedCapabilities)
  const capabilityCatalog = useStore((s) => s.capabilityCatalog)
  const speechAvailable = useStore((s) => s.speechAvailable)
  const loading = useStore((s) => s.loading)
  const hydrated = useStore((s) => s.hydrated)
  const installModalOpen = useStore((s) => s.installModalOpen)
  const editingApp = useStore((s) => s.editingApp)
  const toasts = useStore((s) => s.toasts)

  const notify = useCallback(
    (kind: 'status' | 'error', text: string) => {
      actions.pushToast(kind, text)
    },
    [actions],
  )

  const [onboardingSubmitting, setOnboardingSubmitting] = useState(false)
  const [onboardingError, setOnboardingError] = useState<string | null>(null)

  const headingRef = useRef<HTMLHeadingElement | null>(null)
  const focusHeadingRef = useRef(false)
  const headingId = useId()

  // Hydrate on mount if initial startup hydration hasn't completed yet
  useEffect(() => {
    if (!hydrated) {
      void api.refreshState(false)
    }
  }, [api, hydrated])

  // Consume reactive pendingNav pushed by watchEvents or cross-panel verbs
  useEffect(() => {
    if (!pendingNav || typeof pendingNav.view !== 'string') return
    actions.setPendingNav(null)
    void api.consumePendingNav().catch(() => {})
    if (pendingNav.view === 'troubleshoot') {
      actions.setView({
        kind: 'troubleshoot',
        initialError: pendingNav.error,
        fromAppId: pendingNav.appId,
      })
    } else if (pendingNav.view === 'create' && pendingNav.sessionId && pendingNav.appId) {
      const matched = apps.find((a) => a.id === pendingNav.appId)
      actions.setView({
        kind: 'create',
        appId: pendingNav.appId,
        appName: matched?.name || pendingNav.appId,
        sessionId: pendingNav.sessionId,
      })
    } else if (pendingNav.view === 'detail' && pendingNav.appId) {
      actions.setView({ kind: 'detail', appId: pendingNav.appId })
    } else if (pendingNav.view === 'list') {
      actions.setView({ kind: 'list' })
    }
  }, [pendingNav, apps, actions, api])

  const needsOnboarding =
    reopenedOnboarding
    || mode === null
    || onboardingCompletedVersion < currentOnboardingVersion

  useEffect(() => {
    if (!needsOnboarding && focusHeadingRef.current && headingRef.current !== null) {
      focusHeadingRef.current = false
      headingRef.current.focus()
    }
  }, [needsOnboarding])

  const chooseMode = useCallback(
    (next: UserMode) => {
      const hadMode = mode !== null
      const saved = writeStoredMode(next)
      actions.setMode(next)
      if (!hadMode) focusHeadingRef.current = true
      void api.setMode(next).catch(() => {
        /* ignore host sync error if disconnected */
      })
      if (!saved) {
        actions.setNotice({ kind: 'error', text: t('modeSaveError') })
        return
      }
      actions.setNotice(
        hadMode
          ? {
              kind: 'status',
              text: t(next === 'ordinary' ? 'modeSwitchedOrdinary' : 'modeSwitchedProfessional'),
            }
          : null,
      )
    },
    [api, actions, mode, t],
  )

  const handleCompleteOnboarding = useCallback(
    async (payload: { mode: UserMode; pluginScopes: Required<PluginScopes> }) => {
      setOnboardingSubmitting(true)
      setOnboardingError(null)
      try {
        const res = await api.completeOnboarding({
          version: currentOnboardingVersion,
          mode: payload.mode,
          pluginScopes: payload.pluginScopes,
        })
        const normalizedScopes = normalizePluginScopes(res.pluginScopes)
        writeStoredMode(res.mode)
        writeStoredOnboardingVersion(res.onboardingCompletedVersion)
        actions.setMode(res.mode)
        actions.setOnboarding(res.onboardingCompletedVersion)
        actions.setPluginScopes(normalizedScopes)
        actions.setReopenedOnboarding(false)
        focusHeadingRef.current = true
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err)
        const formatted = formatText(t, 'onboardingSaveError', { error: msg })
        setOnboardingError(formatted)
        notify('error', formatted)
      } finally {
        setOnboardingSubmitting(false)
      }
    },
    [api, actions, currentOnboardingVersion, t],
  )

  const handleStartHubChat = useCallback(
    async (payload: {
      prompt: string
      mentionedAppIds: string[]
      skipSelfVerify: boolean
      model: ModelSelectionChoice | null
    }): Promise<boolean> => {
      const effectiveMode = mode ?? 'ordinary'
      try {
        const result = await api.startHubChat({
          prompt: payload.prompt,
          mode: effectiveMode,
          mentionedAppIds: payload.mentionedAppIds,
          skipSelfVerify: payload.skipSelfVerify,
          ...(payload.model ? { model: payload.model } : {}),
        })
        actions.setView({
          kind: 'create',
          appId: result.appId ?? APP_CENTER_HUB_APP_ID,
          appName: result.appName || result.title || deriveDraftName(payload.prompt, t('hubDefaultTitle')),
          sessionId: result.sessionId,
          initialPrompt: payload.prompt,
          mentionedAppIds: payload.mentionedAppIds,
        })
        void api.refreshState(true)
        return true
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err)
        actions.setNotice({ kind: 'error', text: formatText(t, 'hubStartError', { error: msg }) })
        return false
      }
    },
    [api, actions, mode, t],
  )

  const handleInstallBuiltin = useCallback(
    async (item: BuiltinAppCatalogItem, overwrite = false) => {
      try {
        const res = await api.installBuiltinApp({
          builtinId: item.id,
          displayMode: item.suggestedDisplayMode,
          overwrite,
        })
        actions.upsertApp(res.app)
        actions.setNotice({
          kind: 'status',
          text: formatText(
            t,
            overwrite ? 'builtinUpdateSuccess' : 'builtinInstallSuccess',
            { name: res.app.name },
          ),
        })
        await api.refreshState(true)
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err)
        actions.setNotice({
          kind: 'error',
          text: formatText(t, 'builtinInstallError', { error: msg }),
        })
      }
    },
    [api, actions, t],
  )

  const handleAppCreatedSilentRefresh = useCallback(() => {
    void api.refreshState(true)
  }, [api])

  const handleOpenHubWorkspace = useCallback(
    (opts?: { openHistory?: boolean; sessionId?: string }) => {
      actions.setView({
        kind: 'create',
        sessionId: opts?.sessionId,
        openHistory: opts?.openHistory ?? true,
      })
    },
    [actions],
  )

  const handleGenerateSmartRecommendations = useCallback(
    (input: import('./types').GenerateSmartRecommendationsRequest) =>
      api.generateSmartRecommendations(input),
    [api],
  )

  const handleResumeBuild = useCallback(
    (build: ActiveBuildSummary) => {
      actions.setView({
        kind: 'create',
        appId: build.appId,
        appName: build.appName,
        sessionId: build.sessionId,
        initialPrompt: build.initialPrompt || build.title,
      })
    },
    [actions],
  )

  const handleOpenBuildSession = useCallback(
    (appId: string, appName: string, sessionId: string, initialPrompt?: string) => {
      actions.setView({
        kind: 'create',
        appId,
        appName,
        sessionId,
        initialPrompt,
      })
    },
    [actions],
  )

  const handleLaunchApp = useCallback(
    async (app: AppSummary) => {
      try {
        await api.launchApp(app.id)
        actions.setNotice({ kind: 'status', text: formatText(t, 'launchSuccess', { name: app.name }) })
        void api.refreshState(true)
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err)
        actions.setNotice({ kind: 'error', text: formatText(t, 'launchError', { error: msg }) })
      }
    },
    [api, actions, t],
  )

  const handleOpenSidebarApp = useCallback(
    (app: AppSummary) => {
      const ok = api.selectSidebarApp(app.id)
      if (!ok) {
        window.setTimeout(() => {
          api.selectSidebarApp(app.id)
        }, 60)
      }
    },
    [api],
  )

  const handleOpenFloatingApp = useCallback(
    async (app: AppSummary) => {
      try {
        await api.openAppFloating({ appId: app.id })
        actions.setNotice({ kind: 'status', text: formatText(t, 'summonSuccess', { name: app.name }) })
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err)
        actions.setNotice({ kind: 'error', text: formatText(t, 'summonError', { error: msg }) })
      }
    },
    [api, actions, t],
  )

  const handleOpenSmartApp = useCallback(
    (app: AppSummary) => {
      if (app.displayMode === 'floating') {
        void handleOpenFloatingApp(app)
      } else if (app.hasMainView !== false && (app.displayMode === 'sidebar' || app.displayMode === 'both')) {
        handleOpenSidebarApp(app)
      } else {
        void handleLaunchApp(app)
      }
    },
    [handleOpenFloatingApp, handleOpenSidebarApp, handleLaunchApp],
  )

  const handleQuitApp = useCallback(
    async (app: AppSummary) => {
      try {
        await api.quitApp(app.id)
        actions.setNotice({ kind: 'status', text: formatText(t, 'quitSuccess', { name: app.name }) })
        void api.refreshState(true)
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err)
        actions.setNotice({ kind: 'error', text: formatText(t, 'quitError', { error: msg }) })
      }
    },
    [api, actions, t],
  )

  const handleIterateApp = useCallback(
    (app: AppSummary) => {
      actions.setView({
        kind: 'create',
        iterateApp: { appId: app.id, appName: app.name },
      })
    },
    [actions],
  )

  const handleResolveApproval = useCallback(
    async (approvalId: string, decision: CapabilityApprovalDecision) => {
      try {
        await api.resolveApproval({ approvalId, decision })
        actions.removePendingApproval(approvalId)
        actions.setNotice({ kind: 'status', text: t('approvalResolved') })
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err)
        actions.setNotice({ kind: 'error', text: formatText(t, 'approvalError', { error: msg }) })
      }
    },
    [api, actions, t],
  )

  const onboardingHeadingId = `${headingId}-onboarding`

  if (needsOnboarding) {
    const isUpgrade =
      !reopenedOnboarding
      && (mode !== null
        || (onboardingCompletedVersion > 0
          && onboardingCompletedVersion < currentOnboardingVersion))
    return (
      <section
        className="dsh-app-center-page"
        data-app-center="onboarding"
        aria-labelledby={onboardingHeadingId}
      >
        <style>{CSS}</style>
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
            actions.setReopenedOnboarding(false)
          }}
          onComplete={handleCompleteOnboarding}
        />
        <ToastViewport
          toasts={toasts}
          onDismiss={actions.dismissToast}
          closeLabel={t('dialogClose')}
        />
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
          modelBridge={modelBridge}
          speechBridge={speechBridge}
          renderSlot={renderSlot}
          t={t}
          headingId={headingId}
          headingRef={headingRef}
          apps={apps}
          builtinApps={builtinApps}
          activeBuilds={activeBuilds}
          hubSessions={hubSessions}
          homeTab={homeTab}
          onHomeTabChange={actions.setHomeTab}
          loading={loading}
          speechAvailable={speechAvailable}
          pendingApprovals={pendingApprovals}
          onOpenSettings={() => {
            actions.setView({ kind: 'settings' })
            void api.refreshState(true)
          }}
          onOpenInstallModal={() => actions.setInstallModalOpen(true)}
          onOpenHubWorkspace={handleOpenHubWorkspace}
          onGenerateSmartRecommendations={handleGenerateSmartRecommendations}
          onStartHubChat={handleStartHubChat}
          onInstallBuiltin={handleInstallBuiltin}
          onResumeBuild={handleResumeBuild}
          onOpenDetail={(appId) => actions.setView({ kind: 'detail', appId })}
          onOpenSidebarApp={handleOpenSidebarApp}
          onOpenFloatingApp={handleOpenFloatingApp}
          onLaunchApp={handleLaunchApp}
          onQuitApp={handleQuitApp}
          onEditApp={(target) => actions.setEditingApp(target)}
          onIterateApp={handleIterateApp}
          onResolveApproval={handleResolveApproval}
        />
      )}

      {view.kind === 'settings' && (
        <SettingsView
          api={api}
          modelBridge={modelBridge}
          speechBridge={speechBridge}
          speechAvailable={speechAvailable}
          renderSlot={renderSlot}
          t={t}
          mode={mode ?? 'ordinary'}
          apps={apps}
          capabilityCatalog={capabilityCatalog}
          exposedCapabilities={exposedCapabilities}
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
          onNotify={notify}
          onBack={() => {
            actions.setView({ kind: 'list' })
            void api.refreshState(true)
          }}
          onOpenTroubleshoot={() => actions.setView({ kind: 'troubleshoot' })}
          onReopenOnboarding={() => {
            setOnboardingError(null)
            actions.setReopenedOnboarding(true)
          }}
          onModeChange={chooseMode}
          onAppModelsUpdated={(next) => actions.setAppModels(next)}
          onLlmConcurrencyUpdated={(next) =>
            actions.setLlmConcurrency(next.llmMaxConcurrency, next.llmQueue)
          }
          onPluginScopesUpdated={(next) => actions.setPluginScopes(next)}
          onHelperUpdated={(next) => actions.setHelper(next)}
          onHotkeysUpdated={(next) => actions.setHotkeys(next)}
          onVoiceUpdated={(nextVoice) => actions.setVoice(nextVoice)}
          onDefaultCuaPolicyUpdated={(nextPolicy) => actions.setDefaultCuaPolicy(nextPolicy)}
        />
      )}

      {view.kind === 'troubleshoot' && (
        <TroubleshootView
          api={api}
          t={t}
          initialError={view.initialError}
          fromAppId={view.fromAppId}
          onNotify={notify}
          onBack={() => {
            actions.setView({ kind: 'list' })
            void api.refreshState(true)
          }}
          onFixed={() => {
            void api.refreshState(true)
          }}
        />
      )}

      {view.kind === 'detail' && (
        <AppDetail
          api={api}
          openSession={sessionBridge.openSession}
          speechBridge={speechBridge}
          speechAvailable={speechAvailable}
          renderSlot={renderSlot}
          apps={apps}
          exposedCapabilities={exposedCapabilities}
          capabilityCatalog={capabilityCatalog}
          t={t}
          appId={view.appId}
          onNotify={notify}
          onBack={() => {
            actions.setView({ kind: 'list' })
            void api.refreshState(false)
          }}
          onDeleted={(appName) => {
            actions.setView({ kind: 'list' })
            actions.setNotice({ kind: 'status', text: formatText(t, 'deleteSuccess', { name: appName }) })
            void api.refreshState(false)
          }}
          onAppUpdated={async () => {
            await api.refreshState(true)
          }}
          onOpenSidebarApp={handleOpenSidebarApp}
          onRequestIterate={(appId, appName) => {
            actions.setView({ kind: 'create', iterateApp: { appId, appName } })
          }}
          onOpenBuildSession={handleOpenBuildSession}
        />
      )}

      {view.kind === 'create' && (
        <CreateStudio
          api={api}
          sessionBridge={sessionBridge}
          modelBridge={modelBridge}
          speechBridge={speechBridge}
          renderSlot={renderSlot}
          renderFactorySlot={renderFactorySlot}
          t={t}
          mode={mode ?? 'ordinary'}
          apps={apps}
          hubSessions={hubSessions}
          onHubSessionsUpdated={actions.setHubSessions}
          onOpenInstallModal={() => actions.setInstallModalOpen(true)}
          onOpenSettings={() => {
            actions.setView({ kind: 'settings' })
            void api.refreshState(true)
          }}
          speechAvailable={speechAvailable}
          askInterceptor={askInterceptor}
          initialIdea={view.initialIdea}
          initialPrompt={view.initialPrompt}
          initialSessionId={view.sessionId}
          initialAppId={view.appId}
          initialAppName={view.appName}
          initialOpenHistory={view.openHistory}
          iterateApp={view.iterateApp}
          onNotify={notify}
          onBack={() => {
            actions.setView({ kind: 'list' })
            void api.refreshState(true)
          }}
          onOpenAppDetail={(appId) => {
            void api.refreshState(true)
            actions.setView({ kind: 'detail', appId })
          }}
          onAppCreated={handleAppCreatedSilentRefresh}
        />
      )}

      <InstallAppModal
        api={api}
        t={t}
        open={installModalOpen}
        onClose={() => actions.setInstallModalOpen(false)}
        onInstalled={async () => {
          await api.refreshState(true)
        }}
        onOpenInstalledApp={(installed) => {
          handleOpenSmartApp(installed)
        }}
      />

      <EditAppModal
        api={api}
        t={t}
        app={editingApp}
        open={editingApp !== null}
        onClose={() => actions.setEditingApp(null)}
        onSaved={async (updated) => {
          actions.setNotice({
            kind: 'status',
            text: formatText(t, 'editSaveSuccess', { name: updated.name }),
          })
          actions.upsertApp(updated)
          await api.refreshState(true)
        }}
      />

      <ToastViewport
        toasts={toasts}
        onDismiss={actions.dismissToast}
        closeLabel={t('dialogClose')}
      />
    </section>
  )
}
