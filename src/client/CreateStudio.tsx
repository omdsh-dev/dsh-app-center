/**
 * Version B · Editorial Stream 2-Stage Creation Studio (`CreateStudio.tsx`):
 * - Stage 1: Borderless top bar (`‹ APP 中心 / 新建应用` + subtle right hint) +
 *   centered floating `IdeaComposer` + tactile `StarterPreviewGrid`.
 * - Stage 2:
 *   - Borderless top bar: `‹ APP 中心 / <AppName> [single status pill]` on left;
 *     `应用详情` + `↗ 完整会话` on right.
 *   - Centered scrollable Editorial Build Stream (`max-width: 720px`):
 *     user requirement bubble -> APP 中心 narrative ->
 *     inline `SessionApprovalCard` (live `uiSession.pendingInteractions` or
 *     Host `pendingInput` fallback) -> live working Activity Pulse (tool /
 *     subagent label + `MM:SS` elapsed timer + recent action breadcrumb) ->
 *     frameless `TimelineView` or inline `VisualAskCard` -> concentric Completion Card.
 *   - Floating docked capsule steer bar at bottom with borderless input,
 *     `VoiceHoldButton`, circular blue `↑` send button, and soft-danger `■ 停止`.
 * - Preserves deterministic `appCenterAskInterceptor` claim/release & waterfall
 *   handoff so only `active.sessionId` is intercepted while Stage 2 is mounted.
 */
import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import {
  ArrowLeftIcon,
  ArrowUpIcon,
  CheckIcon,
  ExternalLinkIcon,
  PlayIcon,
  QuietSpinner,
  SparklesIcon,
  StopIcon,
} from './icons'
import { IdeaComposer } from './IdeaComposer'
import { formatText } from './locale'
import {
  callAppCenterRpc,
  cancelDshSession,
  getClientService,
  getRemoteNamespace,
  openDshSession,
  steerDshSession,
} from './rpc'
import { SessionApprovalCard } from './SessionApprovalCard'
import { StarterPreviewGrid } from './StarterPreviewGrid'
import { TimelineView } from './TimelineView'
import type {
  AppCenterAskInterceptor,
  AskAnswerBatch,
  BetterAskUserEmbedService,
  DshClientContext,
  LiveBuildActivity,
  PendingApprovalInteraction,
  PendingInteractionLike,
  PendingVisualAsk,
  TranslateFn,
  UserMode,
  VisualAskQuestion,
} from './types'
import { VisualAskCard } from './VisualAskCard'
import { VoiceHoldButton } from './VoiceHoldButton'

export interface CreateStudioProps {
  ctx: DshClientContext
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

const DELEGATED_SYMBOL = Symbol('app-center-ask-delegated')
const NOOP_SUBSCRIBE = () => () => {}
const EMPTY_MAP_SNAPSHOT = (): Map<string, PendingInteractionLike> | undefined => undefined

function deriveDraftName(idea: string, fallback: string): string {
  const cleaned = idea.trim().replace(/\s+/g, ' ')
  if (!cleaned) return fallback
  return cleaned.length > 26 ? `${cleaned.slice(0, 26)}…` : cleaned
}

function formatElapsedMmSs(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds))
  const mins = Math.floor(safe / 60)
  const secs = safe % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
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

function formatLiveActivityLabel(
  activity: LiveBuildActivity | null,
  t: TranslateFn,
): { primary: string; showSubagentPill: boolean } {
  if (!activity) {
    return { primary: t('activityThinking'), showSubagentPill: false }
  }

  const subCount = Math.max(0, Number(activity.activeSubagents) || 0)
  const detail = activity.detail?.trim() || ''

  if (activity.phase === 'tool' && activity.toolName) {
    const rawTool = activity.toolName.trim()
    const tool = rawTool.toLowerCase()
    let primary: string

    if (
      tool.includes('write')
      || tool.includes('edit')
      || tool.includes('patch')
      || tool.includes('create')
    ) {
      primary = detail
        ? formatText(t, 'activityWriteFile', { detail })
        : t('activityWriteFallback')
    } else if (
      tool.includes('read')
      || tool.includes('glob')
      || tool.includes('grep')
      || tool.includes('find')
      || tool.includes('list')
      || tool.includes('ls')
    ) {
      primary = detail
        ? formatText(t, 'activityReadFile', { detail })
        : t('activityReadFallback')
    } else if (tool.includes('bash') || tool.includes('shell') || tool.includes('exec')) {
      primary = detail
        ? formatText(t, 'activityRunBash', { detail })
        : t('activityRunBashFallback')
    } else if (tool.includes('web') || tool.includes('fetch') || tool.includes('search')) {
      primary = detail
        ? formatText(t, 'activityWebSearchDetail', { detail })
        : t('activityWebSearch')
    } else if (tool.includes('run_code') || tool.includes('ptc')) {
      primary = detail
        ? formatText(t, 'activityRunCodeDetail', { detail })
        : t('activityRunCode')
    } else if (tool.includes('subagent')) {
      primary = subCount > 0
        ? formatText(t, 'activitySubagentsRunning', { count: subCount })
        : t('activitySubagent')
      return { primary, showSubagentPill: false }
    } else {
      primary = detail
        ? formatText(t, 'activityToolGenericDetail', { tool: rawTool, detail })
        : formatText(t, 'activityToolGeneric', { tool: rawTool })
    }

    return { primary, showSubagentPill: subCount > 0 }
  }

  if (activity.phase === 'subagent' || subCount > 0) {
    return {
      primary: subCount > 0
        ? formatText(t, 'activitySubagentsRunning', { count: subCount })
        : t('activitySubagent'),
      showSubagentPill: false,
    }
  }

  return { primary: t('activityThinking'), showSubagentPill: false }
}

function resolveRequestSessionId(
  ctx: DshClientContext,
  owner: unknown,
  request: Record<string, unknown>,
): string | undefined {
  if (typeof request.sessionId === 'string' && request.sessionId.length > 0) {
    return request.sessionId
  }
  const sessions = getClientService<DshClientContext['sessions']>(ctx, 'sessions')
  if (typeof sessions?.scopeOf === 'function') {
    const fromOwner = sessions.scopeOf(owner)
    if (fromOwner) return fromOwner
    if (request.agent !== undefined) {
      const fromAgent = sessions.scopeOf(request.agent)
      if (fromAgent) return fromAgent
    }
  }
  return undefined
}

export function CreateStudio({
  ctx,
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
  onBack,
  onOpenAppDetail,
  onAppCreated,
}: CreateStudioProps) {
  const [idea, setIdea] = useState(initialIdea ?? '')
  const [starting, setStarting] = useState(false)
  const [startError, setStartError] = useState<string | null>(null)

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
  const [studioNotice, setStudioNotice] = useState<{ kind: 'status' | 'error'; text: string } | null>(null)

  const delegatePendingRef = useRef<(() => void) | null>(null)
  const runStartedAtRef = useRef<number | null>(null)
  const isRunningRef = useRef<boolean>(Boolean(initialSessionId))

  // Live session running flag from ctx.sessions.list (strict Cordis 4 via getClientService)
  const sessionsService = getClientService<DshClientContext['sessions']>(ctx, 'sessions')
  const sessionList = sessionsService?.list
  const listSnapshot = useSyncExternalStore(
    useCallback(
      (listener: () => void) => (sessionList ? sessionList.subscribe(listener) : NOOP_SUBSCRIBE()),
      [sessionList],
    ),
    useCallback(() => (sessionList ? sessionList.getSnapshot() : undefined), [sessionList]),
  )

  // Live pending interactions from ctx.uiSession.pendingInteractions (strict Cordis 4 via getClientService)
  const uiSessionService = getClientService<DshClientContext['uiSession']>(ctx, 'uiSession')
  const pendingInteractionsStore = uiSessionService?.pendingInteractions
  const pendingInteractionsMap = useSyncExternalStore(
    useCallback(
      (listener: () => void) =>
        pendingInteractionsStore ? pendingInteractionsStore.subscribe(listener) : NOOP_SUBSCRIBE(),
      [pendingInteractionsStore],
    ),
    useCallback(
      () =>
        pendingInteractionsStore ? pendingInteractionsStore.getSnapshot() : EMPTY_MAP_SNAPSHOT(),
      [pendingInteractionsStore],
    ),
  )

  const activeSessionId = active?.sessionId

  // Live inline embed service from `dsh-better-ask-user` (strict Cordis 4 via getClientService)
  const embedService = getClientService<BetterAskUserEmbedService>(ctx, 'betterAskUserEmbed')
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
  const hasEmbeddedAsk = Boolean(activeSessionId && embeddedPending)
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

  // Smooth 1-second local elapsed timer while running (synced with Host elapsedMs when larger)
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

  useEffect(() => {
    if (!studioNotice || studioNotice.kind !== 'status') return undefined
    const timer = window.setTimeout(() => setStudioNotice(null), 4000)
    return () => window.clearTimeout(timer)
  }, [studioNotice])

  // Stage 2: Poll Host `getCreationPromptStatus` (1200ms while running, 3500ms while idle)
  useEffect(() => {
    if (!activeSessionId) return undefined
    let disposed = false
    let timer: number | undefined

    const poll = async () => {
      if (disposed) return
      let nextRunning = isRunningRef.current
      if (typeof document === 'undefined' || !document.hidden) {
        try {
          const status = await callAppCenterRpc(ctx, 'getCreationPromptStatus', {
            sessionId: activeSessionId,
          })
          if (disposed) return
          const statusRunning = Boolean(status.running)
          nextRunning = statusRunning
          setPollRunning(statusRunning)
          if (statusRunning) setHadRunningTurn(true)
          if (status.timeline !== undefined && status.timeline !== null) {
            setFallbackTimeline(status.timeline)
          }
          setPendingInput(Array.isArray(status.pendingInput) ? status.pendingInput : [])
          setLiveActivity(status.liveActivity ?? null)

          // Sync elapsed baseline with Host tracker if re-entering an already-running build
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
  }, [ctx, activeSessionId])

  // Stage 2: Fallback `askInterceptor` claim ONLY when `betterAskUserEmbed` is absent.
  // When `embedService` IS present, let `dsh-better-ask-user` own `user-questions/request`
  // and `publishContinuedQuestions` cleanly, and render `EmbeddedQuestionPanel` inline!
  useEffect(() => {
    if (!activeSessionId || embedService) return undefined
    const remote = getClientService<DshClientContext['remote']>(ctx, 'remote')
    const remoteUserQuestions = getRemoteNamespace(ctx, 'userQuestions')

    const handleQuestionRequest = async (
      owner: unknown,
      rawRequest: unknown,
      next: () => Promise<unknown>,
    ): Promise<unknown> => {
      if (!rawRequest || typeof rawRequest !== 'object') {
        return next()
      }
      const request = rawRequest as Record<string, unknown>
      const targetSessionId = resolveRequestSessionId(ctx, owner, request)
      // Strict isolation: ALWAYS pass through every other DSH session untouched!
      if (targetSessionId !== activeSessionId) {
        return next()
      }

      const rawQuestions = Array.isArray(request.questions)
        ? (request.questions as VisualAskQuestion[])
        : []
      if (rawQuestions.length === 0) {
        return next()
      }

      const waitInfo = request.wait as { callId?: string; timed?: boolean } | undefined
      const callId = typeof waitInfo?.callId === 'string'
        ? waitInfo.callId
        : (typeof request.callId === 'string' ? request.callId : undefined)
      const requestSignal = request.signal instanceof AbortSignal ? request.signal : undefined

      // Foreground wait claim if timed (mirrors dsh-better-ask-user)
      const claimAbort = new AbortController()
      const combinedSignal = requestSignal
        ? AbortSignal.any([claimAbort.signal, requestSignal])
        : claimAbort.signal
      let claim: (AsyncIterable<{ remainingMs: number }> & { dispose?(): void }) | undefined
      let claimEnded: Promise<never> | undefined

      try {
        if (
          waitInfo?.timed === true
          && callId !== undefined
          && typeof remoteUserQuestions?.attachWait === 'function'
        ) {
          claim = remoteUserQuestions.attachWait(activeSessionId, callId, combinedSignal)
          const iter = claim[Symbol.asyncIterator]()
          const opening = await iter.next()
          if (opening.done) {
            return await next()
          }
          claimEnded = (async () => {
            await iter.next()
            throw new Error('foreground wait ended')
          })()
        }

        const askKey = `${activeSessionId}:${callId ?? Date.now()}:${Math.random().toString(36).slice(2, 8)}`
        let resolveAsk!: (answer: AskAnswerBatch) => void
        let rejectAsk!: (reason?: unknown) => void
        const answerPromise = new Promise<AskAnswerBatch>((res, rej) => {
          resolveAsk = res
          rejectAsk = rej
        })

        const onAbort = () => {
          const err = new Error('ask_user_question was aborted') as Error & { code?: string }
          err.name = 'UserQuestionError'
          err.code = 'ASK_ABORTED'
          rejectAsk(err)
        }
        if (combinedSignal.aborted) {
          onAbort()
        } else {
          combinedSignal.addEventListener('abort', onAbort, { once: true })
        }

        delegatePendingRef.current = () => {
          rejectAsk(DELEGATED_SYMBOL)
        }

        setPendingAsk({
          key: askKey,
          sessionId: activeSessionId,
          callId,
          questions: rawQuestions,
          resolve: (answer) => {
            setPendingAsk((cur) => (cur?.key === askKey ? null : cur))
            delegatePendingRef.current = null
            resolveAsk(answer)
          },
          reject: (reason) => {
            setPendingAsk((cur) => (cur?.key === askKey ? null : cur))
            delegatePendingRef.current = null
            rejectAsk(reason)
          },
        })

        try {
          return await (claimEnded
            ? Promise.race([answerPromise, claimEnded])
            : answerPromise)
        } catch (err) {
          setPendingAsk((cur) => (cur?.key === askKey ? null : cur))
          delegatePendingRef.current = null
          if (err === DELEGATED_SYMBOL) {
            claimAbort.abort()
            claim?.dispose?.()
            return await next()
          }
          throw err
        } finally {
          combinedSignal.removeEventListener('abort', onAbort)
        }
      } finally {
        claimAbort.abort()
        claim?.dispose?.()
      }
    }

    const releaseInterceptorClaim = askInterceptor?.claim(activeSessionId, handleQuestionRequest)

    // Fallback: if mounted standalone without plugin-level interceptor, subscribe directly
    let disposeDirectListener: (() => void) | undefined
    if (!askInterceptor && typeof remote?.$on === 'function') {
      const dispose = remote.$on(
        'user-questions/request',
        function (this: unknown, rawRequest: unknown, next: () => Promise<unknown>) {
          return handleQuestionRequest(this, rawRequest, next)
        },
      )
      if (typeof dispose === 'function') disposeDirectListener = dispose
    }

    return () => {
      releaseInterceptorClaim?.()
      delegatePendingRef.current?.()
      delegatePendingRef.current = null
      setPendingAsk(null)
      disposeDirectListener?.()
    }
  }, [ctx, activeSessionId, askInterceptor, embedService])

  // Stage 1 submit (supports both New App creation and Text-First Iterate Entry Mode)
  const handleStartCreate = async (event?: React.FormEvent) => {
    event?.preventDefault()
    const trimmed = idea.trim()
    if (!trimmed || starting) return
    setStarting(true)
    setStartError(null)
    try {
      if (iterateApp) {
        const result = await callAppCenterRpc(ctx, 'startIterate', {
          appId: iterateApp.appId,
          instruction: trimmed,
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
        const result = await callAppCenterRpc(ctx, 'startCreate', {
          idea: trimmed,
          mode,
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
      setPollRunning(true)
      setHadRunningTurn(true)
      setBundleInstalled(false)
      setFallbackTimeline(undefined)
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

  const appendSteerTranscript = useCallback((text: string) => {
    setSteerText((prev) => {
      const trimmed = prev.trim()
      return trimmed ? `${trimmed} ${text}` : text
    })
  }, [])

  const handleOpenFullSession = () => {
    if (!active) return
    askInterceptor?.release(active.sessionId)
    delegatePendingRef.current?.()
    delegatePendingRef.current = null
    openDshSession(ctx, active.sessionId)
  }

  const handleSendSteer = async (event?: React.FormEvent) => {
    event?.preventDefault()
    if (!active || !steerText.trim() || sendingSteer) return
    const text = steerText.trim()
    setSendingSteer(true)
    setStudioNotice(null)
    try {
      const sent = await steerDshSession(ctx, active.sessionId, text)
      if (!sent) {
        await callAppCenterRpc(ctx, 'startIterate', {
          appId: active.appId,
          instruction: text,
        })
      }
      setSteerText('')
      runStartedAtRef.current = Date.now()
      setElapsedSec(0)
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
      await cancelDshSession(ctx, active.sessionId)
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
      await callAppCenterRpc(ctx, 'launchApp', { appId: active.appId })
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
              ctx={ctx}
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
              onChange={(next) => {
                setIdea(next)
                if (startError) setStartError(null)
              }}
              onSubmit={() => void handleStartCreate()}
            />

            {startError && (
              <p className="dsh-app-center-notice" data-kind="error" role="alert">
                {startError}
              </p>
            )}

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

  const showLiveActivityBar = isRunning && !hasAnyAsk && !hasAnyApproval
  const activityDisplay = formatLiveActivityLabel(liveActivity, t)
  const lastRecentAction =
    liveActivity?.recentActions && liveActivity.recentActions.length > 0
      ? liveActivity.recentActions[liveActivity.recentActions.length - 1]
      : undefined
  const activeSubagentsCount = Math.max(0, Number(liveActivity?.activeSubagents) || 0)

  const canSendSteer = !sendingSteer && steerText.trim().length > 0

  return (
    <div className="dsh-app-center-view">
      {/* Editorial Top Bar: ‹ APP 中心 / <AppName> [single status pill] | 应用详情 + ↗ 完整会话 */}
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
        </div>
      </header>

      {/* Scrollable Centered Editorial Build Stream */}
      <div className="dsh-app-center-stream-scroll">
        <div className="dsh-app-center-stream">
          {lastError && (
            <p className="dsh-app-center-notice" data-kind="error" role="alert">
              {lastError}
            </p>
          )}

          {studioNotice && (
            <p
              className="dsh-app-center-notice"
              data-kind={studioNotice.kind}
              role={studioNotice.kind === 'error' ? 'alert' : 'status'}
            >
              {studioNotice.text}
            </p>
          )}

          {active.initialPrompt && (
            <div className="dsh-app-center-user-bubble">{active.initialPrompt}</div>
          )}

          <div className="dsh-app-center-ai-block">
            <div className="dsh-app-center-ai-head">
              <span className="dsh-app-center-ai-mark" aria-hidden="true">
                <SparklesIcon size={12} />
              </span>
              <span className="dsh-app-center-ai-name">{t('studioAiName')}</span>
            </div>

            <p className="dsh-app-center-ai-prose">{narrativeText}</p>

            {/* Inline DSH Tool/Permission Approval Passthrough (above Timeline) */}
            {hasAnyApproval && (
              <SessionApprovalCard
                ctx={ctx}
                t={t}
                approval={pendingApproval}
                onOpenFullSession={handleOpenFullSession}
                onResolved={() => {
                  setPollRunning(true)
                  setHadRunningTurn(true)
                }}
              />
            )}

            {hasEmbeddedAsk && embedService?.EmbeddedQuestionPanel ? (
              <div className="dsh-app-center-embed-ask">
                <embedService.EmbeddedQuestionPanel
                  sessionId={active.sessionId}
                  letAiDecideLabel={t('askLetAiDecide')}
                  letAiDecideMessage={t('askLetAiDecidePayload')}
                  onLetAiDecide={() => {
                    setPollRunning(true)
                    setHadRunningTurn(true)
                  }}
                />
              </div>
            ) : pendingAsk ? (
              <VisualAskCard
                ctx={ctx}
                t={t}
                ask={pendingAsk}
                appId={active.appId}
                speechAvailable={speechAvailable}
                onSubmitted={() => {
                  setPollRunning(true)
                  setHadRunningTurn(true)
                }}
              />
            ) : (
              <>
                {/* Live Working Activity Pulse */}
                {showLiveActivityBar && (
                  <div className="dsh-app-center-activity-bar" role="status" aria-live="polite">
                    <div className="dsh-app-center-activity-top">
                      <div className="dsh-app-center-activity-left">
                        <QuietSpinner size={14} className="dsh-app-center-activity-spinner" />
                        <span
                          className="dsh-app-center-activity-label"
                          title={activityDisplay.primary}
                        >
                          {activityDisplay.primary}
                        </span>
                        {activityDisplay.showSubagentPill && activeSubagentsCount > 0 && (
                          <span className="dsh-app-center-pill" data-tone="business">
                            {formatText(t, 'activitySubagentsPill', {
                              count: activeSubagentsCount,
                            })}
                          </span>
                        )}
                      </div>
                      <span className="dsh-app-center-activity-timer dsh-app-center-num">
                        {formatElapsedMmSs(elapsedSec)}
                      </span>
                    </div>

                    {lastRecentAction && (
                      <div
                        className="dsh-app-center-activity-recent"
                        title={lastRecentAction}
                      >
                        {formatText(t, 'activityRecentLabel', { action: lastRecentAction })}
                      </div>
                    )}
                  </div>
                )}

                <TimelineView
                  ctx={ctx}
                  t={t}
                  sessionId={active.sessionId}
                  running={isRunning}
                  fallbackTimeline={fallbackTimeline}
                  suppressEmptyWorkingPill={showLiveActivityBar}
                />

                {isCompleted && (
                  <div className="dsh-app-center-tray">
                    <div className="dsh-app-center-tray-inner dsh-app-center-completion-inner">
                      <div className="dsh-app-center-completion-left">
                        <span className="dsh-app-center-completion-icon" aria-hidden="true">
                          <CheckIcon size={16} />
                        </span>
                        <div>
                          <h2 className="dsh-app-center-completion-title">
                            {active.appName || t('studioCompletionTitle')}
                          </h2>
                          <p className="dsh-app-center-completion-desc">
                            {t('studioCompletionDesc')}
                          </p>
                        </div>
                      </div>
                      <div className="dsh-app-center-detail-actions">
                        <button
                          type="button"
                          className="dsh-app-center-button dsh-app-center-button-primary"
                          disabled={launching}
                          onClick={() => void handleLaunchBuiltApp()}
                        >
                          <PlayIcon size={12} />
                          <span>{launching ? t('openingApp') : t('studioLaunchNow')}</span>
                        </button>
                        <button
                          type="button"
                          className="dsh-app-center-button dsh-app-center-button-subtle"
                          onClick={() => onOpenAppDetail(active.appId)}
                        >
                          {t('studioViewDetail')}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Floating Docked Capsule Steer Bar */}
      <div className="dsh-app-center-steer-dock">
        <form
          className="dsh-app-center-steer-bar"
          onSubmit={(e) => void handleSendSteer(e)}
        >
          <input
            type="text"
            className="dsh-app-center-steer-input"
            value={steerText}
            placeholder={t('studioSteerPlaceholder')}
            disabled={sendingSteer}
            onChange={(e) => setSteerText(e.target.value)}
          />
          <VoiceHoldButton
            ctx={ctx}
            t={t}
            speechAvailable={speechAvailable}
            compact
            disabled={sendingSteer}
            onTranscript={appendSteerTranscript}
          />
          {isRunning && (
            <button
              type="button"
              className="dsh-app-center-button dsh-app-center-button-danger dsh-app-center-button-sm"
              disabled={stopping}
              onClick={() => void handleStop()}
            >
              <StopIcon size={11} />
              <span>{stopping ? t('studioStopping') : t('studioStopRun')}</span>
            </button>
          )}
          <button
            type="submit"
            className="dsh-app-center-steer-send"
            disabled={!canSendSteer}
            aria-label={sendingSteer ? t('studioSteerSending') : t('studioSteerSend')}
            title={sendingSteer ? t('studioSteerSending') : t('studioSteerSend')}
          >
            {sendingSteer ? <QuietSpinner size={13} /> : <ArrowUpIcon size={14} />}
          </button>
        </form>
      </div>
    </div>
  )
}
