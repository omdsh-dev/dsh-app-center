/**
 * Top-level App Center main panel orchestrating Onboarding, Home/AppList,
 * SettingsView, AppDetail, and CreateStudio, synced with localStorage + Host state.
 */
import React, { useCallback, useEffect, useId, useRef, useState } from 'react'
import { AppDetail } from './AppDetail'
import { AppList } from './AppList'
import { CreateStudio } from './CreateStudio'
import { formatText } from './locale'
import { Onboarding } from './Onboarding'
import {
  callAppCenterRpc,
  isUserMode,
  readStoredMode,
  writeStoredMode,
} from './rpc'
import { SettingsView } from './SettingsView'
import { CSS } from './styles'
import { TroubleshootView } from './TroubleshootView'
import type {
  ActiveBuildSummary,
  AppCenterAskInterceptor,
  AppSummary,
  BridgeStatusInfo,
  CapabilityApprovalDecision,
  CapabilityApprovalRequest,
  DefaultCuaPolicy,
  DshClientContext,
  PendingNavIntent,
  TranslateFn,
  UserMode,
  VoiceStatusInfo,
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
  const [view, setView] = useState<PageView>({ kind: 'list' })
  const [apps, setApps] = useState<AppSummary[]>([])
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
      setActiveBuilds(Array.isArray(state.activeBuilds) ? state.activeBuilds : [])
      setBridge(state.bridge ?? null)
      setVoice(state.voice ?? null)
      setPaths(state.paths ?? null)
      if (state.defaultCuaPolicy === 'ask' || state.defaultCuaPolicy === 'deny') {
        setDefaultCuaPolicy(state.defaultCuaPolicy)
      }
      setPendingApprovals(Array.isArray(state.pendingApprovals) ? state.pendingApprovals : [])
      setSpeechAvailable(Boolean(state.speechAvailable))

      // Consume cross-window pending navigation intent (e.g. from external APP Troubleshoot or Quick-Edit)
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

  // Receive instant cross-window deep-link events even when AppCenterPage is already on create/detail/settings
  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const onPendingNav = (ev: Event) => {
      const detail = (ev as CustomEvent<PendingNavIntent>).detail
      if (detail) {
        applyIncomingNav(detail, apps)
      }
    }
    window.addEventListener('dsh-app-center:pending-nav', onPendingNav)
    return () => window.removeEventListener('dsh-app-center:pending-nav', onPendingNav)
  }, [applyIncomingNav, apps])

  // Background poll on list view so active builds, CUA approvals and newly created apps show up live
  useEffect(() => {
    if (mode === null || view.kind !== 'list') return undefined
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
  }, [mode, view.kind, refreshState])

  useEffect(() => {
    if (!notice || notice.kind !== 'status') return undefined
    const timer = window.setTimeout(() => setNotice(null), 4000)
    return () => window.clearTimeout(timer)
  }, [notice])

  useEffect(() => {
    if (focusHeadingRef.current && headingRef.current !== null) {
      focusHeadingRef.current = false
      headingRef.current.focus()
    }
  }, [mode])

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

  const handleInstantCreate = useCallback(async (
    idea: string,
    opts?: { skipSelfVerify?: boolean; model?: { provider: string; model: string; reasoningEffort?: string } | null },
  ) => {
    if (mode === null) return
    try {
      const result = await callAppCenterRpc(ctx, 'startCreate', {
        idea,
        mode,
        skipSelfVerify: opts?.skipSelfVerify ?? false,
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

  if (mode === null) {
    return (
      <section
        className="dsh-app-center-page"
        data-app-center="onboarding"
        aria-labelledby={onboardingHeadingId}
      >
        <style>{CSS}</style>
        <div className="dsh-app-center-scroll dsh-app-center-scroll-onboarding">
          <Onboarding t={t} headingId={onboardingHeadingId} onChoose={chooseMode} />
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
          activeBuilds={activeBuilds}
          loading={loading}
          speechAvailable={speechAvailable}
          pendingApprovals={pendingApprovals}
          notice={notice}
          onOpenSettings={() => {
            setView({ kind: 'settings' })
            void refreshState(true)
          }}
          onStartCreate={(initialIdea) => setView({ kind: 'create', initialIdea })}
          onInstantCreate={handleInstantCreate}
          onResumeBuild={handleResumeBuild}
          onOpenDetail={(appId) => setView({ kind: 'detail', appId })}
          onLaunchApp={handleLaunchApp}
          onQuitApp={handleQuitApp}
          onIterateApp={handleIterateApp}
          onResolveApproval={handleResolveApproval}
        />
      )}

      {view.kind === 'settings' && (
        <SettingsView
          ctx={ctx}
          t={t}
          mode={mode}
          voice={voice}
          bridge={bridge}
          paths={paths}
          defaultCuaPolicy={defaultCuaPolicy}
          onBack={() => {
            setView({ kind: 'list' })
            void refreshState(true)
          }}
          onOpenTroubleshoot={() => setView({ kind: 'troubleshoot' })}
          onModeChange={chooseMode}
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
          mode={mode}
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
    </section>
  )
}
