/**
 * Immersive Full-Width Agent Hub Workspace (`CreateStudio.tsx`):
 * - Replaces the legacy 2-stage creation page with an immersive full-width conversation
 *   workspace backed by a collapsible `SessionHistoryPanel` sidebar (left) + unified
 *   `BuildStreamView` (`AgentOutputView` + `TimelineView` + `dsh-better-ask-user` /
 *   `VisualAskCard` + `SessionApprovalCard` + `@`/`/` triggers).
 * - Supports:
 *     1. Seamless switching across all visible App Center Hub & App Build sessions
 *        (synchronized 1:1 with DSH's left main sidebar via `hidden: false`).
 *     2. Pinning, inline renaming, and 2-step deletion in the History Sidebar.
 *     3. Starting a fresh Hub conversation or iterating on a specific app right inside
 *        the workspace, with `@` installed APP mention chips and `/` slash commands.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import {
  ChatComposer,
  SessionHistoryPanel,
  normalizeAgentSessionMessages,
  type ChatComposerSendMode,
  type ChatMessage,
  type ContextChipItem,
  type HistorySessionItem,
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
  activateTextareaTrigger,
  buildAppCenterHubTriggers,
  computeTriggerButtonUpdate,
  createAppContextChip,
  extractMentionedAppIds,
  formatFollowUpWithMentionedApps,
  isTriggerPopoverOpenForChar,
  type HubSlashActionId,
} from './hub-triggers'
import {
  ArrowLeftIcon,
  ExternalLinkIcon,
  LayoutSidebarIcon,
  PlusIcon,
  QuietSpinner,
} from './icons'
import { formatText } from './locale'
import { ModelSelector } from './ModelSelector'
import { SessionApprovalCard } from './SessionApprovalCard'
import {
  APP_CENTER_AUTO_VERIFY_STORAGE_KEY,
  APP_CENTER_HUB_APP_ID,
  type AppCenterAskInterceptor,
  type AppSummary,
  type HubSessionItem,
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
import { VoiceHoldButton } from './VoiceHoldButton'

export interface CreateStudioProps {
  api: AppCenterApi
  sessionBridge: SessionBridge
  modelBridge: ModelBridge
  speechBridge: SpeechBridge
  renderSlot?: AppCenterRenderSlot
  renderFactorySlot?: AppCenterRenderFactorySlot
  t: TranslateFn
  mode: UserMode
  apps: readonly AppSummary[]
  hubSessions: readonly HubSessionItem[]
  onHubSessionsUpdated?: (sessions: HubSessionItem[]) => void
  onOpenInstallModal?: () => void
  onOpenSettings?: () => void
  speechAvailable: boolean
  askInterceptor?: AppCenterAskInterceptor
  initialIdea?: string
  initialPrompt?: string
  initialSessionId?: string
  initialAppId?: string
  initialAppName?: string
  initialOpenHistory?: boolean
  iterateApp?: { appId: string; appName: string }
  onNotify?: (kind: 'status' | 'error', text: string) => void
  onBack: () => void
  onOpenAppDetail: (appId: string) => void
  onAppCreated?: () => void
}

interface ActiveWorkspaceSession {
  appId: string
  appName: string
  sessionId: string
  title?: string
  initialPrompt?: string
}

const NOOP_SUBSCRIBE = () => () => {}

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

function isRealAppId(appId: string | undefined): appId is string {
  return Boolean(appId && appId !== APP_CENTER_HUB_APP_ID)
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
  apps,
  hubSessions,
  onHubSessionsUpdated,
  onOpenInstallModal,
  onOpenSettings,
  speechAvailable,
  askInterceptor,
  initialIdea,
  initialPrompt,
  initialSessionId,
  initialAppId,
  initialAppName,
  initialOpenHistory,
  iterateApp,
  onNotify,
  onBack,
  onOpenAppDetail,
  onAppCreated,
}: CreateStudioProps) {
  const locale = useMemo<'zh' | 'en'>(
    () => (t('cancel') === 'Cancel' ? 'en' : 'zh'),
    [t],
  )

  const [historyOpen, setHistoryOpen] = useState<boolean>(() => {
    if (initialOpenHistory === true) return true
    if (typeof window !== 'undefined') return window.innerWidth >= 960
    return true
  })

  const [iterateTarget, setIterateTarget] = useState<{ appId: string; appName: string } | null>(
    () => iterateApp ?? null,
  )
  const [draftText, setDraftText] = useState(initialIdea ?? '')
  const [draftChips, setDraftChips] = useState<ContextChipItem[]>(() => {
    if (!iterateApp) return []
    const matched = apps.find((a) => a.id === iterateApp.appId)
    return matched ? [createAppContextChip(matched)] : []
  })
  const [starting, setStarting] = useState(false)
  const [selectedModel, setSelectedModel] = useState<ModelSelectionChoice | null>(null)
  const workspaceComposerInputRef = useRef<HTMLTextAreaElement | null>(null)
  const triggerOpenOnDownRef = useRef<'@' | '/' | null>(null)

  const readSkipSelfVerify = useCallback((): boolean => {
    try {
      return window.localStorage?.getItem(APP_CENTER_AUTO_VERIFY_STORAGE_KEY) !== 'true'
    } catch {
      return true
    }
  }, [])

  const insertWorkspaceTrigger = useCallback(
    (ch: '@' | '/') => {
      const el = workspaceComposerInputRef.current
      const isSameOpen = triggerOpenOnDownRef.current === ch
      triggerOpenOnDownRef.current = null
      const update = computeTriggerButtonUpdate(
        draftText,
        el?.selectionStart,
        el?.selectionEnd,
        ch,
        isSameOpen,
      )
      if (update.textChanged) {
        setDraftText(update.text)
      }
      window.requestAnimationFrame(() => {
        activateTextareaTrigger(workspaceComposerInputRef.current, update.caret, update.action)
      })
    },
    [draftText],
  )

  const [active, setActive] = useState<ActiveWorkspaceSession | null>(() => {
    if (initialSessionId) {
      return {
        appId: initialAppId || APP_CENTER_HUB_APP_ID,
        appName: initialAppName || t('hubDefaultTitle'),
        sessionId: initialSessionId,
        title: initialAppName || undefined,
        initialPrompt: initialPrompt || initialIdea || undefined,
      }
    }
    if (initialOpenHistory && hubSessions.length > 0 && !iterateApp && !initialIdea) {
      const first = hubSessions[0]!
      return {
        appId: first.appId || APP_CENTER_HUB_APP_ID,
        appName: first.appName || first.title || t('hubDefaultTitle'),
        sessionId: first.id,
        title: first.title,
        initialPrompt: first.initialPrompt,
      }
    }
    return null
  })

  const [pendingAsk, setPendingAsk] = useState<PendingVisualAsk | null>(null)
  const [pollRunning, setPollRunning] = useState<boolean>(Boolean(initialSessionId))
  const [fallbackTimeline, setFallbackTimeline] = useState<unknown>(undefined)
  const [lastAssistantText, setLastAssistantText] = useState<string | undefined>(undefined)
  const [sessionMessages, setSessionMessages] = useState<ChatMessage[]>(() => {
    const seed = (initialPrompt || initialIdea || '').trim()
    return initialSessionId && seed
      ? [{ id: `hub-init-${initialSessionId}`, role: 'user', text: seed }]
      : []
  })
  const [pendingInput, setPendingInput] = useState<Array<'approval' | 'question' | 'other'>>([])
  const [liveActivity, setLiveActivity] = useState<LiveBuildActivity | null>(null)
  const [bundleInstalled, setBundleInstalled] = useState<boolean>(false)
  const [hadRunningTurn, setHadRunningTurn] = useState<boolean>(Boolean(initialSessionId))
  const [lastError, setLastError] = useState<string | null>(null)
  const [elapsedSec, setElapsedSec] = useState<number>(0)

  const [steerText, setSteerText] = useState('')
  const [steerChips, setSteerChips] = useState<ContextChipItem[]>([])
  const [sendingSteer, setSendingSteer] = useState(false)
  const [stopping, setStopping] = useState(false)
  const [launching, setLaunching] = useState(false)

  const delegatePendingRef = useRef<(() => void) | null>(null)
  const runStartedAtRef = useRef<number | null>(null)
  const isRunningRef = useRef<boolean>(Boolean(initialSessionId))
  const optimisticUserRef = useRef<OptimisticUserState | null>(
    initialSessionId && (initialPrompt || initialIdea || '').trim()
      ? {
          id: `hub-init-${initialSessionId}`,
          text: (initialPrompt || initialIdea || '').trim(),
          minCount: 1,
        }
      : null,
  )

  const setStudioNotice = useCallback(
    (next: { kind: 'status' | 'error'; text: string } | null) => {
      if (next && next.text.trim()) {
        onNotify?.(next.kind, next.text)
      }
    },
    [onNotify],
  )

  const refreshHubSessions = useCallback(async () => {
    try {
      const res = await api.listHubSessions()
      if (Array.isArray(res.sessions)) {
        onHubSessionsUpdated?.(res.sessions)
      }
    } catch {
      // ignore transient error
    }
  }, [api, onHubSessionsUpdated])

  useEffect(() => {
    void refreshHubSessions()
  }, [refreshHubSessions])

  // Sync external navigation props when CreateStudio stays mounted across pendingNav / view transitions
  const lastInitialSessionRef = useRef<string | undefined>(initialSessionId)
  const lastIterateAppIdRef = useRef<string | undefined>(iterateApp?.appId)
  useEffect(() => {
    if (initialSessionId && initialSessionId !== lastInitialSessionRef.current) {
      lastInitialSessionRef.current = initialSessionId
      setIterateTarget(null)
      const seed = (initialPrompt || initialIdea || '').trim()
      optimisticUserRef.current = seed
        ? { id: `hub-init-${initialSessionId}`, text: seed, minCount: 1 }
        : null
      setSessionMessages(
        seed ? [{ id: `hub-init-${initialSessionId}`, role: 'user', text: seed }] : [],
      )
      setFallbackTimeline(undefined)
      setLastAssistantText(undefined)
      setPendingInput([])
      setLiveActivity(null)
      setLastError(null)
      setBundleInstalled(false)
      setPollRunning(true)
      setHadRunningTurn(true)
      setActive({
        appId: initialAppId || APP_CENTER_HUB_APP_ID,
        appName: initialAppName || t('hubDefaultTitle'),
        sessionId: initialSessionId,
        title: initialAppName || undefined,
        initialPrompt: seed || undefined,
      })
    } else if (!initialSessionId) {
      lastInitialSessionRef.current = undefined
    }
  }, [initialSessionId, initialAppId, initialAppName, initialPrompt, initialIdea, t])

  useEffect(() => {
    const nextIterId = iterateApp?.appId
    if (nextIterId && nextIterId !== lastIterateAppIdRef.current) {
      lastIterateAppIdRef.current = nextIterId
      setIterateTarget(iterateApp)
      setActive(null)
      const matched = apps.find((a) => a.id === nextIterId)
      setDraftChips(matched ? [createAppContextChip(matched)] : [])
    } else if (!nextIterId) {
      lastIterateAppIdRef.current = undefined
    }
  }, [iterateApp, apps])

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

  // Refresh installed apps, sidebar slots & hub session list as soon as an active turn completes (running: true -> false)
  const prevRunStateRef = useRef<{ sessionId: string | undefined; running: boolean }>({
    sessionId: activeSessionId,
    running: isRunning,
  })
  useEffect(() => {
    const prev = prevRunStateRef.current
    prevRunStateRef.current = { sessionId: activeSessionId, running: isRunning }
    if (activeSessionId && prev.sessionId === activeSessionId && prev.running && !isRunning) {
      onAppCreated?.()
      void refreshHubSessions()
    }
  }, [activeSessionId, isRunning, onAppCreated, refreshHubSessions])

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

  // Poll active conversation status while a session is open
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
          if (status.appName || status.initialPrompt || status.appId || status.title) {
            setActive((prev) => {
              if (!prev || prev.sessionId !== activeSessionId) return prev
              const nextName = status.appName || prev.appName
              const nextTitle = status.title || prev.title
              const nextPrompt = prev.initialPrompt || status.initialPrompt || status.title
              const nextAppId = status.appId || prev.appId
              if (
                nextName === prev.appName
                && nextTitle === prev.title
                && nextPrompt === prev.initialPrompt
                && nextAppId === prev.appId
              ) {
                return prev
              }
              return {
                ...prev,
                appId: nextAppId,
                appName: nextName,
                title: nextTitle,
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

  // Fallback waterfall claim ONLY when `dsh-better-ask-user` is absent
  useEffect(() => {
    if (!activeSessionId || hasBetterAskProvider) return undefined
    const handle = sessionBridge.claimFallbackAskWaterfall(activeSessionId, setPendingAsk)
    delegatePendingRef.current = handle.delegate
    return () => {
      delegatePendingRef.current = null
      handle.dispose()
    }
  }, [sessionBridge, activeSessionId, hasBetterAskProvider])

  const handleSelectHistorySession = useCallback(
    (sessionId: string) => {
      if (sessionId === active?.sessionId) return
      const found = hubSessions.find((s) => s.id === sessionId)
      setIterateTarget(null)
      optimisticUserRef.current = null
      setSessionMessages([])
      setFallbackTimeline(undefined)
      setLastAssistantText(undefined)
      setPendingInput([])
      setLiveActivity(null)
      setLastError(null)
      setBundleInstalled(false)
      setSteerText('')
      setSteerChips([])
      setPollRunning(Boolean(found?.running))
      setHadRunningTurn(Boolean(found?.running))
      setActive({
        appId: found?.appId || APP_CENTER_HUB_APP_ID,
        appName: found?.appName || found?.title || t('hubDefaultTitle'),
        sessionId,
        title: found?.title,
        initialPrompt: found?.initialPrompt,
      })
      if (typeof window !== 'undefined' && window.innerWidth < 900) {
        setHistoryOpen(false)
      }
    },
    [active?.sessionId, hubSessions, t],
  )

  const handleStartNewConversationView = useCallback(() => {
    optimisticUserRef.current = null
    setIterateTarget(null)
    setActive(null)
    setSessionMessages([])
    setFallbackTimeline(undefined)
    setLastAssistantText(undefined)
    setPendingInput([])
    setLiveActivity(null)
    setLastError(null)
    setBundleInstalled(false)
    setPollRunning(false)
    setHadRunningTurn(false)
    setDraftText('')
    setDraftChips([])
    if (typeof window !== 'undefined' && window.innerWidth < 900) {
      setHistoryOpen(false)
    }
  }, [])

  const handleStartFromWorkspace = async (rawText: string) => {
    const trimmed = rawText.trim()
    if (!trimmed || starting) return
    const skipSelfVerify = readSkipSelfVerify()
    setStarting(true)
    try {
      if (iterateTarget) {
        const result = await api.startIterate({
          appId: iterateTarget.appId,
          instruction: trimmed,
          skipSelfVerify,
          ...(selectedModel ? { model: selectedModel } : {}),
        })
        runStartedAtRef.current = Date.now()
        setElapsedSec(0)
        setActive({
          appId: iterateTarget.appId,
          appName: iterateTarget.appName,
          sessionId: result.sessionId,
          title: trimmed.slice(0, 36),
          initialPrompt: trimmed,
        })
        setIterateTarget(null)
      } else {
        const mentionedAppIds = extractMentionedAppIds(trimmed, draftChips, apps)
        const result = await api.startHubChat({
          prompt: trimmed,
          mode,
          mentionedAppIds,
          skipSelfVerify,
          ...(selectedModel ? { model: selectedModel } : {}),
        })
        runStartedAtRef.current = Date.now()
        setElapsedSec(0)
        setActive({
          appId: result.appId || APP_CENTER_HUB_APP_ID,
          appName: result.appName || result.title || t('hubDefaultTitle'),
          sessionId: result.sessionId,
          title: result.title,
          initialPrompt: trimmed,
        })
      }
      const optId = `hub-opt-${Date.now()}`
      optimisticUserRef.current = { id: optId, text: trimmed, minCount: 1 }
      setSessionMessages([{ id: optId, role: 'user', text: trimmed, createdAt: Date.now() }])
      setDraftText('')
      setDraftChips([])
      setPollRunning(true)
      setHadRunningTurn(true)
      setBundleInstalled(false)
      setFallbackTimeline(undefined)
      setLastAssistantText(undefined)
      setPendingInput([])
      setLiveActivity(null)
      onAppCreated?.()
      void refreshHubSessions()
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setStudioNotice({
        kind: 'error',
        text: formatText(t, iterateTarget ? 'iterateStartError' : 'hubStartError', { error: msg }),
      })
    } finally {
      setStarting(false)
    }
  }

  const handleRenameHistorySession = useCallback(
    async (sessionId: string, nextTitle: string) => {
      try {
        await api.updateHubSession({ sessionId, title: nextTitle })
        if (active?.sessionId === sessionId) {
          setActive((prev) => (prev ? { ...prev, title: nextTitle } : prev))
        }
        await refreshHubSessions()
        setStudioNotice({ kind: 'status', text: t('hubSessionRenamed') })
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err)
        setStudioNotice({ kind: 'error', text: msg })
      }
    },
    [active?.sessionId, api, refreshHubSessions, setStudioNotice, t],
  )

  const handlePinHistorySession = useCallback(
    async (sessionId: string, pinned: boolean) => {
      try {
        await api.updateHubSession({ sessionId, pinned })
        await refreshHubSessions()
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err)
        setStudioNotice({ kind: 'error', text: msg })
      }
    },
    [api, refreshHubSessions, setStudioNotice],
  )

  const handleDeleteHistorySession = useCallback(
    async (sessionId: string) => {
      try {
        await api.deleteHubSession({ sessionId })
        if (active?.sessionId === sessionId) {
          handleStartNewConversationView()
        }
        await refreshHubSessions()
        setStudioNotice({ kind: 'status', text: t('hubSessionDeleted') })
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err)
        setStudioNotice({ kind: 'error', text: msg })
      }
    },
    [active?.sessionId, api, handleStartNewConversationView, refreshHubSessions, setStudioNotice, t],
  )

  const handleOpenFullSession = () => {
    if (!active) return
    askInterceptor?.release(active.sessionId)
    delegatePendingRef.current?.()
    delegatePendingRef.current = null
    sessionBridge.openSession(active.sessionId)
  }

  const handleSendSteer = async (submittedText?: string, sendMode?: ChatComposerSendMode) => {
    const rawText = (submittedText ?? steerText).trim()
    if (!active || !rawText || sendingSteer) return
    const text = formatFollowUpWithMentionedApps(rawText, steerChips, apps)
    const resolvedMode: 'steer' | 'queue' | undefined =
      sendMode === 'steer' || sendMode === 'queue' ? sendMode : undefined
    setSendingSteer(true)
    try {
      const sent = await sessionBridge.steerSession(
        active.sessionId,
        text,
        undefined,
        resolvedMode,
      )
      const optId = `hub-opt-${Date.now()}`
      if (!sent) {
        const skipSelfVerify = readSkipSelfVerify()
        if (isRealAppId(active.appId)) {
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
          const mentionedAppIds = extractMentionedAppIds(rawText, steerChips, apps)
          const nextRes = await api.startHubChat({
            prompt: rawText,
            mode,
            mentionedAppIds,
            skipSelfVerify,
            ...(selectedModel ? { model: selectedModel } : {}),
          })
          optimisticUserRef.current = { id: optId, text: rawText, minCount: 1 }
          setSessionMessages([{ id: optId, role: 'user', text: rawText, createdAt: Date.now() }])
          setActive({
            appId: nextRes.appId || APP_CENTER_HUB_APP_ID,
            appName: nextRes.appName || nextRes.title || t('hubDefaultTitle'),
            sessionId: nextRes.sessionId,
            title: nextRes.title,
            initialPrompt: rawText,
          })
        }
        void refreshHubSessions()
      } else {
        setSessionMessages((prev) => {
          const nextMinCount = prev.length + 1
          optimisticUserRef.current = { id: optId, text, minCount: nextMinCount }
          return [...prev, { id: optId, role: 'user', text, createdAt: Date.now() }]
        })
      }
      setSteerText('')
      setSteerChips([])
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
    if (!active || !isRealAppId(active.appId) || launching) return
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

  const handleSlashAction = useCallback(
    (actionId: HubSlashActionId): boolean => {
      if (actionId === 'import-app') {
        onOpenInstallModal?.()
        return true
      }
      if (actionId === 'open-history') {
        setHistoryOpen(true)
        return true
      }
      if (actionId === 'open-settings') {
        onOpenSettings?.()
        return true
      }
      return false
    },
    [onOpenInstallModal, onOpenSettings],
  )

  const workspaceTriggers = useMemo(
    () =>
      buildAppCenterHubTriggers({
        apps,
        t,
        attachContextChips: true,
        onSlashAction: handleSlashAction,
      }),
    [apps, t, handleSlashAction],
  )

  const historyItems: HistorySessionItem[] = useMemo(
    () =>
      hubSessions.map((s) => ({
        id: s.id,
        title: s.title || s.appName || t('hubDefaultTitle'),
        scopeLabel: s.appName,
        preview: s.preview || s.initialPrompt,
        updatedAt: s.updatedAt ?? s.createdAt,
        running: s.running,
        pinned: s.pinned,
        messageCount: s.messageCount,
        active: s.id === active?.sessionId,
      })),
    [active?.sessionId, hubSessions, t],
  )

  const hasLinkedRealApp = isRealAppId(active?.appId)
  const activeTitle = active?.title || active?.appName || t('hubDefaultTitle')

  const isCompleted =
    Boolean(active)
    && !isRunning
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

  const legacyEmbedFallback =
    active && embedService?.EmbeddedQuestionPanel ? (
      <embedService.EmbeddedQuestionPanel
        sessionId={active.sessionId}
        letAiDecideLabel={t('askLetAiDecide')}
        letAiDecideMessage={t('askLetAiDecidePayload')}
        onLetAiDecide={letAiDecideHandler}
      />
    ) : null

  const askNode =
    active && hasEmbeddedAsk ? (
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
    ) : active && pendingAsk ? (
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
      {/* Full-Width Workspace Top Bar */}
      <header className="dsh-app-center-topbar" data-window-drag="">
        <div className="dsh-app-center-topbar-left">
          <button
            type="button"
            className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
            onClick={onBack}
          >
            <ArrowLeftIcon size={13} />
            <span>{t('backToList')}</span>
          </button>

          <button
            type="button"
            className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm dsh-app-center-button-icon"
            data-active={historyOpen ? 'true' : undefined}
            aria-label={t('hubToggleHistoryTooltip')}
            title={t('hubToggleHistoryTooltip')}
            onClick={() => setHistoryOpen((prev) => !prev)}
          >
            <LayoutSidebarIcon size={14} />
          </button>

          <span className="dsh-app-center-breadcrumb-sep" aria-hidden="true">/</span>

          <span className="dsh-app-center-breadcrumb-current" title={activeTitle}>
            {active ? activeTitle : iterateTarget ? iterateTarget.appName : t('hubNewChatBtn')}
          </span>

          {active && (
            <span className="dsh-app-center-pill" data-tone={statusTone}>
              {isRunning && !hasAnyAsk && !hasAnyApproval && !lastError ? (
                <QuietSpinner size={11} />
              ) : (
                <span className="dsh-app-center-dot" data-state={statusDot} aria-hidden="true" />
              )}
              <span>{statusLabel}</span>
            </span>
          )}
        </div>

        <div className="dsh-app-center-topbar-right">
          {active && (
            <button
              type="button"
              className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
              onClick={handleStartNewConversationView}
            >
              <PlusIcon size={13} />
              <span>{t('hubNewChatBtn')}</span>
            </button>
          )}

          {hasLinkedRealApp && active && (
            <button
              type="button"
              className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
              onClick={() => onOpenAppDetail(active.appId)}
            >
              <span>{t('studioAppDetail')}</span>
            </button>
          )}

          {active && (
            <button
              type="button"
              className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
              onClick={handleOpenFullSession}
            >
              <ExternalLinkIcon size={12} />
              <span>{t('studioViewFullSession')}</span>
            </button>
          )}

          {renderSlot?.('app-center.header.actions', { activeView: 'create' })}
        </div>
      </header>

      {/* Immersive 2-Pane Full-Width Body: Collapsible History Sidebar + Conversation Stream */}
      <div className="dsh-app-center-hub-workspace" data-history-open={historyOpen ? 'true' : 'false'}>
        {historyOpen && (
          <aside className="dsh-app-center-hub-sidebar" aria-label={t('hubHistoryBtn')}>
            <div className="dui-root dsh-app-center-hub-sidebar-inner">
              <SessionHistoryPanel
                sessions={historyItems}
                activeSessionId={active?.sessionId}
                locale={locale}
                onSelectSession={handleSelectHistorySession}
                onNewSession={handleStartNewConversationView}
                onRenameSession={handleRenameHistorySession}
                onTogglePinSession={handlePinHistorySession}
                onDeleteSession={handleDeleteHistorySession}
              />
            </div>
          </aside>
        )}

        <main className="dsh-app-center-hub-main">
          {!active ? (
            <div className="dsh-app-center-hub-empty-stage">
              <div className="dsh-app-center-hub-empty-inner">
                <div className="dsh-app-center-hub-hero-head">
                  <h2 className="dsh-app-center-hub-hero-title">
                    {iterateTarget
                      ? formatText(t, 'iterateStudioHeading', { name: iterateTarget.appName })
                      : t('hubEmptyWorkspaceHeading')}
                  </h2>
                  <p className="dsh-app-center-hub-hero-sub">
                    {iterateTarget ? t('iterateStudioSubtitle') : t('hubEmptyWorkspaceSubtitle')}
                  </p>
                </div>

                <ChatComposer
                  variant="hero"
                  locale={locale}
                  inputRef={workspaceComposerInputRef}
                  value={draftText}
                  onChange={setDraftText}
                  onSend={(text) => void handleStartFromWorkspace(text)}
                  submitting={starting}
                  disabled={starting}
                  autoFocus
                  minRows={3}
                  placeholder={
                    iterateTarget ? t('iterateStudioPlaceholder') : t('hubHeroPlaceholder')
                  }
                  triggers={workspaceTriggers}
                  triggerPlacement="above"
                  contextChips={draftChips}
                  onAddContextChip={(chip) =>
                    setDraftChips((prev) =>
                      prev.some((c) => c.id === chip.id) ? prev : [...prev, chip],
                    )
                  }
                  onRemoveContextChip={(id) =>
                    setDraftChips((prev) => prev.filter((c) => c.id !== id))
                  }
                  showVoice={false}
                  leftSlot={
                    <div className="dsh-app-center-hub-composer-left">
                      <button
                        type="button"
                        className="dsh-app-center-trigger-pill"
                        disabled={starting}
                        title={t('hubTriggerAppBtnTitle')}
                        onMouseDown={(e) => {
                          e.preventDefault()
                          triggerOpenOnDownRef.current = isTriggerPopoverOpenForChar('@') ? '@' : null
                        }}
                        onClick={() => insertWorkspaceTrigger('@')}
                      >
                        <span className="dsh-app-center-trigger-pill-glyph" aria-hidden="true">@</span>
                        <span>{t('hubTriggerAppBtn')}</span>
                      </button>
                      <button
                        type="button"
                        className="dsh-app-center-trigger-pill"
                        disabled={starting}
                        title={t('hubTriggerCmdBtnTitle')}
                        onMouseDown={(e) => {
                          e.preventDefault()
                          triggerOpenOnDownRef.current = isTriggerPopoverOpenForChar('/') ? '/' : null
                        }}
                        onClick={() => insertWorkspaceTrigger('/')}
                      >
                        <span className="dsh-app-center-trigger-pill-glyph" aria-hidden="true">/</span>
                        <span>{t('hubTriggerCmdBtn')}</span>
                      </button>
                      {renderSlot?.('app-center.create.composer.extra', {})}
                    </div>
                  }
                  trailingExtra={
                    <>
                      <ModelSelector
                        modelBridge={modelBridge}
                        t={t}
                        value={selectedModel}
                        compact
                        menuPlacement="down"
                        disabled={starting}
                        onChange={setSelectedModel}
                      />
                      <VoiceHoldButton
                        speechBridge={speechBridge}
                        t={t}
                        speechAvailable={speechAvailable}
                        variant="icon"
                        compact
                        disabled={starting}
                        onTranscript={(text) => {
                          const clean = text.trim()
                          if (!clean) return
                          setDraftText((prev) => (prev.trim() ? `${prev.trim()} ${clean}` : clean))
                        }}
                      />
                    </>
                  }
                />
              </div>
            </div>
          ) : (
            <BuildStreamView
              sessionBridge={sessionBridge}
              modelBridge={modelBridge}
              speechBridge={speechBridge}
              t={t}
              sessionId={active.sessionId}
              appId={hasLinkedRealApp ? active.appId : undefined}
              appName={active.appName}
              initialPrompt={active.initialPrompt}
              isRunning={isRunning}
              isCompleted={hasLinkedRealApp ? isCompleted : false}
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
              onSendSteer={(text, sendMode) => void handleSendSteer(text, sendMode)}
              onStop={() => void handleStop()}
              selectedModel={selectedModel}
              onModelChange={setSelectedModel}
              launching={launching}
              onLaunchBuiltApp={hasLinkedRealApp ? () => void handleLaunchBuiltApp() : undefined}
              onOpenAppDetail={hasLinkedRealApp ? () => onOpenAppDetail(active.appId) : undefined}
              triggers={workspaceTriggers}
              contextChips={steerChips}
              onAddContextChip={(chip) =>
                setSteerChips((prev) =>
                  prev.some((c) => c.id === chip.id) ? prev : [...prev, chip],
                )
              }
              onRemoveContextChip={(id) =>
                setSteerChips((prev) => prev.filter((c) => c.id !== id))
              }
            />
          )}
        </main>
      </div>
    </div>
  )
}
