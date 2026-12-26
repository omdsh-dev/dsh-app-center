/**
 * Version B · Editorial Stream 2-Stage Creation Studio (`CreateStudio.tsx`):
 * - Consumes typed verbs/bridges (`api`, `sessionBridge`, `modelBridge`, `speechBridge`),
 *   `renderSlot`, and `renderFactorySlot` — ZERO raw `ctx` prop-drilling!
 * - Renders `dsh-better-ask-user`'s `'better-ask-user.embedded-panel'` via
 *   `renderFactorySlot('better-ask-user.embedded-panel', ...)` with graceful fallback
 *   to `betterAskUserEmbed` or `VisualAskCard`.
 * - Renders child slots `'app-center.header.actions'` and `'app-center.create.composer.extra'`.
 */
import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import {
  normalizeAgentSessionMessages,
  type ChatComposerSendMode,
  type ChatMessage,
} from '../../packages/dsh-app-ui/dist/index.js'
import {
  BuildStreamView,
  resolvePolledMessages,
  type OptimisticUserState,
} from './BuildStreamView'
import type {
  AppCenterApi,
  AppCenterRenderFactorySlot,
  AppCenterRenderSlot,
} from './contract/slots'
import {
  ArrowLeftIcon,
  ExternalLinkIcon,
  QuietSpinner,
} from './icons'
import { IdeaComposer } from './IdeaComposer'
import { formatText } from './locale'
import { SessionApprovalCard } from './SessionApprovalCard'
import { StarterPreviewGrid } from './StarterPreviewGrid'
import {
  APP_CENTER_AUTO_VERIFY_STORAGE_KEY,
  type AppCenterAskInterceptor,
  type LiveBuildActivity,
  type ModelBridge,
  type ModelSelectionChoice,
  type PendingApprovalInteraction,
  type PendingInteractionLike,
  type PendingVisualAsk,
  type SessionBridge,
  type SpeechBridge,
  type TranslateFn,
  type UserMode,
} from './types'
import { VisualAskCard } from './VisualAskCard'

export interface CreateStudioProps {
  api: AppCenterApi
  sessionBridge: SessionBridge
  modelBridge: ModelBridge
  speechBridge: SpeechBridge
  renderSlot?: AppCenterRenderSlot
  renderFactorySlot?: AppCenterRenderFactorySlot
  t: TranslateFn
  mode: UserMode
  speechAvailable: boolean
  askInterceptor?: AppCenterAskInterceptor
  initialIdea?: string
  initialPrompt?: string
  initialSessionId?: string
  initialAppId?: string
  initialAppName?: string
  iterateApp?: { appId: string; appName: string }
  onNotify?: (kind: 'status' | 'error', text: string) => void
  onBack: () => void
  onOpenAppDetail: (appId: string) => void
  onAppCreated?: () => void
}

interface ActiveCreationState {
  appId: string
  appName: string
  sessionId: string
  appDir?: string
  initialPrompt?: string
}

const NOOP_SUBSCRIBE = () => () => {}

function deriveDraftName(idea: string, fallback: string): string {
  const cleaned = idea.trim().replace(/\s+/g, ' ')
  if (!cleaned) return fallback
  return cleaned.length > 26 ? `${cleaned.slice(0, 26)}…` : cleaned
}

function isPendingApproval(
  item: PendingInteractionLike | undefined,
): item is PendingApprovalInteraction {
  return Boolean(
    item
    && item.kind === 'approval'
    && item.answerable === true
    && typeof item.answer === 'function',
  )
}

export function CreateStudio({
  api,
  sessionBridge,
  modelBridge,
  speechBridge,
  renderSlot,
  renderFactorySlot,
  t,
  mode,
  speechAvailable,
  askInterceptor,
  initialIdea,
  initialPrompt,
  initialSessionId,
  initialAppId,
  initialAppName,
  iterateApp,
  onNotify,
  onBack,
  onOpenAppDetail,
  onAppCreated,
}: CreateStudioProps) {
  const [idea, setIdea] = useState(initialIdea ?? '')
  const [starting, setStarting] = useState(false)

  const setStudioNotice = useCallback(
    (next: { kind: 'status' | 'error'; text: string } | null) => {
      if (next && next.text.trim()) {
        onNotify?.(next.kind, next.text)
      }
    },
    [onNotify],
  )

  const setStartError = useCallback(
    (msg: string | null) => {
      if (msg && msg.trim()) {
        onNotify?.('error', msg)
      }
    },
    [onNotify],
  )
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

  const [active, setActive] = useState<ActiveCreationState | null>(() =>
    initialSessionId && initialAppId
      ? {
          appId: initialAppId,
          appName: initialAppName || t('studioDraftFallback'),
          sessionId: initialSessionId,
          initialPrompt: initialPrompt || initialIdea || undefined,
        }
      : null,
  )

  const [pendingAsk, setPendingAsk] = useState<PendingVisualAsk | null>(null)
  const [pollRunning, setPollRunning] = useState<boolean>(Boolean(initialSessionId))
  const [fallbackTimeline, setFallbackTimeline] = useState<unknown>(undefined)
  const [lastAssistantText, setLastAssistantText] = useState<string | undefined>(undefined)
  const [sessionMessages, setSessionMessages] = useState<ChatMessage[]>(() => {
    const seed = (initialPrompt || initialIdea || '').trim()
    return initialSessionId && seed
      ? [{ id: `studio-init-${initialSessionId}`, role: 'user', text: seed }]
      : []
  })
  const [pendingInput, setPendingInput] = useState<Array<'approval' | 'question' | 'other'>>([])
  const [liveActivity, setLiveActivity] = useState<LiveBuildActivity | null>(null)
  const [bundleInstalled, setBundleInstalled] = useState<boolean>(false)
  const [hadRunningTurn, setHadRunningTurn] = useState<boolean>(Boolean(initialSessionId))
  const [lastError, setLastError] = useState<string | null>(null)
  const [elapsedSec, setElapsedSec] = useState<number>(0)

  const [steerText, setSteerText] = useState('')
  const [sendingSteer, setSendingSteer] = useState(false)
  const [stopping, setStopping] = useState(false)
  const [launching, setLaunching] = useState(false)

  const delegatePendingRef = useRef<(() => void) | null>(null)
  const runStartedAtRef = useRef<number | null>(null)
  const isRunningRef = useRef<boolean>(Boolean(initialSessionId))
  const optimisticUserRef = useRef<OptimisticUserState | null>(
    initialSessionId && (initialPrompt || initialIdea || '').trim()
      ? {
          id: `studio-init-${initialSessionId}`,
          text: (initialPrompt || initialIdea || '').trim(),
          minCount: 1,
        }
      : null,
  )

  // Live session running flag via SessionBridge
  const listSnapshot = useSyncExternalStore(
    useCallback((listener: () => void) => sessionBridge.subscribeSessions(listener), [sessionBridge]),
    useCallback(() => sessionBridge.getSessionsSnapshot(), [sessionBridge]),
  )

  // Live pending interactions via SessionBridge
  const pendingInteractionsMap = useSyncExternalStore(
    useCallback(
      (listener: () => void) => sessionBridge.subscribePendingInteractions(listener),
      [sessionBridge],
    ),
    useCallback(() => sessionBridge.getPendingInteractionsSnapshot(), [sessionBridge]),
  )

  const activeSessionId = active?.sessionId

  // Live inline embed presence from `dsh-better-ask-user`
  const embedService = sessionBridge.getBetterAskEmbedService()
  const hasBetterAskFactory = sessionBridge.hasBetterAskPanelFactory()
  const embeddedPending = useSyncExternalStore(
    useCallback(
      (listener: () => void) =>
        embedService?.subscribe ? embedService.subscribe(listener) : NOOP_SUBSCRIBE(),
      [embedService],
    ),
    useCallback(
      () => (activeSessionId && embedService?.getPending ? embedService.getPending(activeSessionId) : null),
      [embedService, activeSessionId],
    ),
  )
  const hasBetterAskProvider = hasBetterAskFactory || Boolean(embedService)
  const hasEmbeddedAsk = Boolean(
    activeSessionId && (embeddedPending || (hasBetterAskFactory && pendingInput.includes('question'))),
  )
  const hasAnyAsk = hasEmbeddedAsk || Boolean(pendingAsk)

  const rawPendingInteraction = activeSessionId
    ? pendingInteractionsMap?.get(activeSessionId)
    : undefined
  const pendingApproval = isPendingApproval(rawPendingInteraction) ? rawPendingInteraction : null
  const hasFallbackApproval =
    !pendingApproval
    && !hasAnyAsk
    && (pendingInput.includes('approval') || pendingInput.includes('other'))
  const hasAnyApproval = Boolean(pendingApproval) || hasFallbackApproval

  const liveSessionRunning = activeSessionId
    ? listSnapshot?.byId?.[activeSessionId]?.running
    : undefined
  const isRunning = liveSessionRunning ?? pollRunning
  isRunningRef.current = isRunning

  useEffect(() => {
    if (isRunning) setHadRunningTurn(true)
  }, [isRunning])

  // Smooth 1-second local elapsed stopwatch while running
  useEffect(() => {
    if (!activeSessionId || !isRunning) {
      runStartedAtRef.current = null
      return undefined
    }
    if (runStartedAtRef.current === null) {
      runStartedAtRef.current = Date.now()
      setElapsedSec(0)
    }
    const tick = () => {
      if (runStartedAtRef.current !== null) {
        setElapsedSec(Math.max(0, Math.floor((Date.now() - runStartedAtRef.current) / 1000)))
      }
    }
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [activeSessionId, isRunning])

  // Stage 2: Poll active build prompt status while a build session is open
  useEffect(() => {
    if (!activeSessionId) return undefined
    let disposed = false
    let timer: number | undefined

    const poll = async () => {
      if (disposed) return
      let nextRunning = isRunningRef.current
      if (typeof document === 'undefined' || !document.hidden) {
        try {
          const status = await api.getCreationPromptStatus(activeSessionId)
          if (disposed) return
          const statusRunning = Boolean(status.running)
          nextRunning = statusRunning
          setPollRunning(statusRunning)
          if (statusRunning) setHadRunningTurn(true)
          if (status.timeline !== undefined && status.timeline !== null) {
            setFallbackTimeline(status.timeline)
          }
          if (typeof status.lastAssistantText === 'string' && status.lastAssistantText.trim()) {
            setLastAssistantText(status.lastAssistantText)
          }
          if (Array.isArray(status.messages)) {
            const normalized = normalizeAgentSessionMessages(
              status.messages as unknown as ReadonlyArray<Record<string, unknown>>,
            )
            const resolved = resolvePolledMessages(
              normalized,
              statusRunning,
              optimisticUserRef.current,
            )
            optimisticUserRef.current = resolved.nextOptimistic
            setSessionMessages(resolved.messages)
          }
          setPendingInput(Array.isArray(status.pendingInput) ? status.pendingInput : [])
          setLiveActivity(status.liveActivity ?? null)

          const hostElapsedMs = status.liveActivity?.elapsedMs
          if (
            statusRunning
            && typeof hostElapsedMs === 'number'
            && Number.isFinite(hostElapsedMs)
            && hostElapsedMs > 0
          ) {
            const impliedStart = Date.now() - hostElapsedMs
            if (runStartedAtRef.current === null || impliedStart < runStartedAtRef.current - 1500) {
              runStartedAtRef.current = impliedStart
              setElapsedSec(Math.floor(hostElapsedMs / 1000))
            }
          }

          if (status.bundleInstalled) {
            setBundleInstalled(true)
          }
          if (status.appName || status.initialPrompt || status.appId) {
            setActive((prev) => {
              if (!prev || prev.sessionId !== activeSessionId) return prev
              const nextName = status.appName || prev.appName
              const nextPrompt = prev.initialPrompt || status.initialPrompt || status.title
              const nextAppId = status.appId || prev.appId
              if (
                nextName === prev.appName
                && nextPrompt === prev.initialPrompt
                && nextAppId === prev.appId
              ) {
                return prev
              }
              return {
                ...prev,
                appId: nextAppId,
                appName: nextName,
                initialPrompt: nextPrompt,
              }
            })
          }
          setLastError(status.lastError ?? null)
        } catch {
          /* ignore transient poll error */
        }
      }
      if (!disposed) {
        const delayMs = nextRunning || isRunningRef.current ? 1200 : 3500
        timer = window.setTimeout(() => { void poll() }, delayMs)
      }
    }

    void poll()
    return () => {
      disposed = true
      if (timer !== undefined) window.clearTimeout(timer)
    }
  }, [api, activeSessionId])

  // Stage 2: Fallback waterfall claim ONLY when `dsh-better-ask-user` is absent
  useEffect(() => {
    if (!activeSessionId || hasBetterAskProvider) return undefined
    const handle = sessionBridge.claimFallbackAskWaterfall(activeSessionId, setPendingAsk)
    delegatePendingRef.current = handle.delegate
    return () => {
      delegatePendingRef.current = null
      handle.dispose()
    }
  }, [sessionBridge, activeSessionId, hasBetterAskProvider])

  // Stage 1 submit (supports both New App creation and Text-First Iterate Entry Mode)
  const handleStartCreate = async (event?: React.FormEvent) => {
    event?.preventDefault()
    const trimmed = idea.trim()
    if (!trimmed || starting) return
    setStarting(true)
    setStartError(null)
    try {
      if (iterateApp) {
        const result = await api.startIterate({
          appId: iterateApp.appId,
          instruction: trimmed,
          skipSelfVerify,
          ...(selectedModel ? { model: selectedModel } : {}),
        })
        runStartedAtRef.current = Date.now()
        setElapsedSec(0)
        setActive({
          appId: iterateApp.appId,
          appName: iterateApp.appName,
          sessionId: result.sessionId,
          initialPrompt: trimmed,
        })
      } else {
        const result = await api.startCreate({
          idea: trimmed,
          mode,
          skipSelfVerify,
          ...(selectedModel ? { model: selectedModel } : {}),
        })
        runStartedAtRef.current = Date.now()
        setElapsedSec(0)
        setActive({
          appId: result.appId,
          appName: deriveDraftName(trimmed, t('studioDraftFallback')),
          sessionId: result.sessionId,
          appDir: result.appDir,
          initialPrompt: trimmed,
        })
      }
      const optId = `studio-opt-${Date.now()}`
      optimisticUserRef.current = { id: optId, text: trimmed, minCount: 1 }
      setSessionMessages([{ id: optId, role: 'user', text: trimmed, createdAt: Date.now() }])
      setPollRunning(true)
      setHadRunningTurn(true)
      setBundleInstalled(false)
      setFallbackTimeline(undefined)
      setLastAssistantText(undefined)
      setPendingInput([])
      setLiveActivity(null)
      onAppCreated?.()
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setStartError(
        formatText(t, iterateApp ? 'iterateStartError' : 'studioStartError', { error: msg }),
      )
    } finally {
      setStarting(false)
    }
  }

  const handleOpenFullSession = () => {
    if (!active) return
    askInterceptor?.release(active.sessionId)
    delegatePendingRef.current?.()
    delegatePendingRef.current = null
    sessionBridge.openSession(active.sessionId)
  }

  const handleSendSteer = async (submittedText?: string, mode?: ChatComposerSendMode) => {
    const text = (submittedText ?? steerText).trim()
    if (!active || !text || sendingSteer) return
    const resolvedMode: 'steer' | 'queue' | undefined =
      mode === 'steer' || mode === 'queue' ? mode : undefined
    setSendingSteer(true)
    setStudioNotice(null)
    try {
      const sent = await sessionBridge.steerSession(
        active.sessionId,
        text,
        undefined,
        resolvedMode,
      )
      const optId = `studio-opt-${Date.now()}`
      if (!sent) {
        const nextRes = await api.startIterate({
          appId: active.appId,
          instruction: text,
          skipSelfVerify,
          ...(selectedModel ? { model: selectedModel } : {}),
        })
        optimisticUserRef.current = { id: optId, text, minCount: 1 }
        setSessionMessages([{ id: optId, role: 'user', text, createdAt: Date.now() }])
        setActive((prev) => (prev ? { ...prev, sessionId: nextRes.sessionId } : prev))
      } else {
        setSessionMessages((prev) => {
          const nextMinCount = prev.length + 1
          optimisticUserRef.current = { id: optId, text, minCount: nextMinCount }
          return [...prev, { id: optId, role: 'user', text, createdAt: Date.now() }]
        })
      }
      setSteerText('')
      if (!isRunningRef.current || !sent) {
        runStartedAtRef.current = Date.now()
        setElapsedSec(0)
      }
      setPollRunning(true)
      setHadRunningTurn(true)
      setStudioNotice({ kind: 'status', text: t('studioSteerSent') })
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setStudioNotice({ kind: 'error', text: formatText(t, 'studioSteerError', { error: msg }) })
    } finally {
      setSendingSteer(false)
    }
  }

  const handleStop = async () => {
    if (!active || stopping) return
    setStopping(true)
    try {
      await sessionBridge.cancelSession(active.sessionId)
      setPollRunning(false)
    } catch {
      /* ignore cancel error */
    } finally {
      setStopping(false)
    }
  }

  const handleLaunchBuiltApp = async () => {
    if (!active || launching) return
    setLaunching(true)
    try {
      await api.launchApp(active.appId)
      setStudioNotice({
        kind: 'status',
        text: formatText(t, 'launchSuccess', { name: active.appName }),
      })
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setStudioNotice({
        kind: 'error',
        text: formatText(t, 'launchError', { error: msg }),
      })
    } finally {
      setLaunching(false)
    }
  }

  const loadVisualForSession = useCallback(
    async (visualPath: string) => {
      const res = await api.readVisualFile({
        sessionId: active?.sessionId,
        ...(active?.appId ? { appId: active.appId } : {}),
        visualPath,
      })
      return res.html
    },
    [api, active?.sessionId, active?.appId],
  )

  // ---- Render Stage 1: New App Entry OR Text-First Iterate Entry Mode ----
  if (!active) {
    const isIterateMode = Boolean(iterateApp)
    return (
      <div className="dsh-app-center-view">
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
              <span className="dsh-app-center-breadcrumb-sep" aria-hidden="true">/</span>
              {iterateApp ? (
                <>
                  <button
                    type="button"
                    className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
                    onClick={() => onOpenAppDetail(iterateApp.appId)}
                  >
                    <span>{iterateApp.appName}</span>
                  </button>
                  <span className="dsh-app-center-breadcrumb-sep" aria-hidden="true">/</span>
                  <span className="dsh-app-center-breadcrumb-current">{t('iterateTitle')}</span>
                </>
              ) : (
                <span className="dsh-app-center-breadcrumb-current">{t('studioTitle')}</span>
              )}
            </nav>
          </div>
          <div className="dsh-app-center-topbar-right">
            <span className="dsh-app-center-topbar-hint">
              {isIterateMode ? t('iterateHeaderSubtitle') : t('studioHeaderSubtitle')}
            </span>
            {renderSlot?.('app-center.header.actions', { activeView: 'create' })}
          </div>
        </header>

        <div className="dsh-app-center-scroll">
          <div className="dsh-app-center-instant-studio">
            <div className="dsh-app-center-instant-hero">
              <h1 className="dsh-app-center-instant-heading">
                {iterateApp
                  ? formatText(t, 'iterateStudioHeading', { name: iterateApp.appName })
                  : t('emptyStudioHeading')}
              </h1>
              <p className="dsh-app-center-instant-sub">
                {isIterateMode ? t('iterateStudioSubtitle') : t('emptyStudioSubtitle')}
              </p>
            </div>

            <IdeaComposer
              modelBridge={modelBridge}
              speechBridge={speechBridge}
              t={t}
              value={idea}
              placeholder={
                isIterateMode ? t('iterateStudioPlaceholder') : t('emptyStudioPlaceholder')
              }
              submitLabel={isIterateMode ? t('iterateStudioSubmit') : t('emptyStudioSubmit')}
              submittingLabel={
                isIterateMode ? t('iterateStudioStarting') : t('emptyStudioStarting')
              }
              submitting={starting}
              speechAvailable={speechAvailable}
              autoFocus
              skipSelfVerify={skipSelfVerify}
              onSkipSelfVerifyChange={handleToggleSkipSelfVerify}
              selectedModel={selectedModel}
              onModelChange={setSelectedModel}
              onChange={(next) => {
                setIdea(next)
              }}
              onSubmit={() => void handleStartCreate()}
              extraNode={renderSlot?.('app-center.create.composer.extra', {})}
            />

            {!isIterateMode && (
              <StarterPreviewGrid t={t} onSelectIdea={(sample) => setIdea(sample)} />
            )}
          </div>
        </div>
      </div>
    )
  }

  // ---- Render Stage 2: Editorial Build Stream ----
  const isCompleted =
    !isRunning
    && !hasAnyAsk
    && !hasAnyApproval
    && (bundleInstalled || hadRunningTurn)
    && !lastError

  const statusTone = hasAnyApproval || hasAnyAsk
    ? 'warn'
    : lastError
      ? 'error'
      : isRunning
        ? 'business'
        : isCompleted
          ? 'success'
          : undefined
  const statusDot = hasAnyApproval || hasAnyAsk
    ? 'warn'
    : lastError
      ? 'error'
      : isRunning
        ? 'active'
        : isCompleted
          ? 'done'
          : 'idle'
  const statusLabel = hasAnyApproval
    ? t('studioStatusWaitingApproval')
    : hasAnyAsk
      ? t('studioStatusWaitingAsk')
      : lastError
        ? t('studioStatusError')
        : isRunning
          ? t('studioStatusWorking')
          : isCompleted
            ? t('studioStatusCompleted')
            : t('studioStatusIdle')

  const narrativeText = hasAnyApproval
    ? t('studioNarrativeApproval')
    : hasAnyAsk
      ? t('studioNarrativeAsk')
      : isCompleted
        ? t('studioNarrativeDone')
        : isRunning
          ? t('studioNarrativeWorking')
          : t('studioNarrativeIdle')

  const approvalNode = hasAnyApproval ? (
    <SessionApprovalCard
      resolveLocaleText={sessionBridge.resolveLocaleText}
      t={t}
      approval={pendingApproval}
      onOpenFullSession={handleOpenFullSession}
      onResolved={() => {
        setPollRunning(true)
        setHadRunningTurn(true)
      }}
    />
  ) : undefined

  const letAiDecideHandler = () => {
    setPollRunning(true)
    setHadRunningTurn(true)
  }

  const legacyEmbedFallback = embedService?.EmbeddedQuestionPanel ? (
    <embedService.EmbeddedQuestionPanel
      sessionId={active.sessionId}
      letAiDecideLabel={t('askLetAiDecide')}
      letAiDecideMessage={t('askLetAiDecidePayload')}
      onLetAiDecide={letAiDecideHandler}
    />
  ) : null

  const askNode = hasEmbeddedAsk ? (
    <div className="dsh-app-center-embed-ask">
      {renderFactorySlot
        ? renderFactorySlot(
            'better-ask-user.embedded-panel',
            {
              sessionId: active.sessionId,
              letAiDecideLabel: t('askLetAiDecide'),
              letAiDecideMessage: t('askLetAiDecidePayload'),
              onLetAiDecide: letAiDecideHandler,
            },
            { fallback: legacyEmbedFallback },
          )
        : legacyEmbedFallback}
    </div>
  ) : pendingAsk ? (
    <VisualAskCard
      speechBridge={speechBridge}
      t={t}
      ask={pendingAsk}
      appId={active.appId}
      speechAvailable={speechAvailable}
      loadVisualOverride={loadVisualForSession}
      onSubmitted={() => {
        setPollRunning(true)
        setHadRunningTurn(true)
      }}
    />
  ) : undefined

  return (
    <div className="dsh-app-center-view">
      {/* Editorial Top Bar */}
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
            <span className="dsh-app-center-breadcrumb-sep" aria-hidden="true">/</span>
            <span className="dsh-app-center-breadcrumb-current" title={active.appName}>
              {active.appName}
            </span>
          </nav>

          <span className="dsh-app-center-pill" data-tone={statusTone}>
            {isRunning && !hasAnyAsk && !hasAnyApproval && !lastError ? (
              <QuietSpinner size={11} />
            ) : (
              <span className="dsh-app-center-dot" data-state={statusDot} aria-hidden="true" />
            )}
            <span>{statusLabel}</span>
          </span>
        </div>

        <div className="dsh-app-center-topbar-right">
          {active.appId && (
            <button
              type="button"
              className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
              onClick={() => onOpenAppDetail(active.appId)}
            >
              <span>{t('studioAppDetail')}</span>
            </button>
          )}
          <button
            type="button"
            className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
            onClick={handleOpenFullSession}
          >
            <ExternalLinkIcon size={12} />
            <span>{t('studioViewFullSession')}</span>
          </button>
          {renderSlot?.('app-center.header.actions', { activeView: 'create' })}
        </div>
      </header>

      <BuildStreamView
        sessionBridge={sessionBridge}
        modelBridge={modelBridge}
        speechBridge={speechBridge}
        t={t}
        sessionId={active.sessionId}
        appId={active.appId}
        appName={active.appName}
        initialPrompt={active.initialPrompt}
        isRunning={isRunning}
        isCompleted={isCompleted}
        elapsedSec={elapsedSec}
        lastError={lastError}
        messages={sessionMessages}
        lastAssistantText={lastAssistantText}
        fallbackNarrative={narrativeText}
        liveActivity={liveActivity}
        fallbackTimeline={fallbackTimeline}
        approvalNode={approvalNode}
        askNode={askNode}
        steerText={steerText}
        sendingSteer={sendingSteer}
        stopping={stopping}
        speechAvailable={speechAvailable}
        onSteerChange={setSteerText}
        onSendSteer={(text, mode) => void handleSendSteer(text, mode)}
        onStop={() => void handleStop()}
        selectedModel={selectedModel}
        onModelChange={setSelectedModel}
        launching={launching}
        onLaunchBuiltApp={() => void handleLaunchBuiltApp()}
        onOpenAppDetail={active.appId ? () => onOpenAppDetail(active.appId) : undefined}
      />
    </div>
  )
}
