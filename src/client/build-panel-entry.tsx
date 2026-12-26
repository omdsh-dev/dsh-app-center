/**
 * Standalone entry for Swift floating Build Panel (`dsh-app-shell --build-panel`).
 *
 * Served by Host CapabilityBridge at `/v1/ui/build-panel` + `/v1/ui/build-panel.js`.
 * Reuses the exact same `BuildStreamView` + `ModelSelector` + `TimelineView` as
 * CreateStudio Stage 2 so UI & behavior stay 100% single-source-of-truth while
 * living in a separate macOS NSPanel process that survives `--reload-ui` and `--relaunch`.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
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
import { ExternalLinkIcon, QuietSpinner } from './icons'
import { zh } from './locale'
import { CSS } from './styles'
import type {
  AskAnswerBatch,
  LiveBuildActivity,
  ModelCatalogPayload,
  ModelSelectionChoice,
  PendingVisualAsk,
  TranslateFn,
  VisualAskQuestion,
} from './types'
import { VisualAskCard } from './VisualAskCard'

interface BuildPanelBootConfig {
  appId: string
  appName: string
  sessionId: string
  token: string
  httpUrl: string
}

interface NativeBuildPanelBridge {
  setAlwaysOnTop(v: boolean): Promise<unknown>
  setCollapsed(v: boolean): Promise<unknown>
  setSize(w: number, h: number): Promise<unknown>
  expandForVisual(opts?: { minWidth?: number; minHeight?: number }): Promise<unknown>
  restoreFromVisual(): Promise<unknown>
  openAppCenter(opts?: { view?: string; sessionId?: string }): Promise<unknown>
  close(): Promise<unknown>
}

interface RawPanelPendingQuestion {
  key: string
  callId?: string
  questions: VisualAskQuestion[]
  channel?: 'waterfall' | 'rpc'
}

function questionBatchHasVisual(questions: VisualAskQuestion[]): boolean {
  return questions.some((q) => {
    if ((typeof q.visualPath === 'string' && q.visualPath.trim() !== '') || q.visual !== undefined) {
      return true
    }
    return (q.options ?? []).some(
      (opt) => (typeof opt.visualPath === 'string' && opt.visualPath.trim() !== '') || opt.visual !== undefined,
    )
  })
}

declare global {
  interface Window {
    __DSH_BUILD_PANEL_CONFIG__?: BuildPanelBootConfig
    dshBuildPanel?: NativeBuildPanelBridge
  }
}

const STANDALONE_TOKENS_CSS = `
:root {
  color-scheme: light dark;
  --dsw-alias-bg-base: #FFFFFF;
  --dsw-alias-bg-layer-0: #F4F5F7;
  --dsw-alias-bg-layer-1: #FFFFFF;
  --dsw-alias-bg-layer-2: #F0F2F5;
  --dsw-alias-bg-layer-3: #E6E9EE;
  --dsw-alias-bg-module-platform: #F5F6F8;
  --dsw-specific-input-major: #FFFFFF;
  --dsw-specific-bubble: #F2F4F8;
  --dsw-alias-label-primary: #111214;
  --dsw-alias-label-secondary: #525866;
  --dsw-alias-label-tertiary: #8A909E;
  --dsw-alias-label-caption: #9BA1AE;
  --dsw-alias-label-primary-foreground: #FFFFFF;
  --dsw-alias-switch-thumb: #FFFFFF;
  --dsw-alias-border-l1: rgba(17, 18, 20, 0.08);
  --dsw-alias-border-l2: rgba(17, 18, 20, 0.13);
  --dsw-alias-border-l3: rgba(17, 18, 20, 0.22);
  --dsw-alias-interactive-bg-hover: rgba(17, 18, 20, 0.05);
  --dsw-alias-interactive-bg-active: rgba(17, 18, 20, 0.09);
  --dsw-alias-state-business-primary: #3964FE;
  --dsw-alias-state-success-primary: #16A34A;
  --dsw-alias-state-warn-primary: #D97706;
  --dsw-alias-state-error-primary: #DC2626;
  --dsw-alias-button-info-fill: #3964FE;
  --dsw-alias-button-info-hover: #2E56E8;
  --dsw-alias-button-primary-fill: #111214;
  --dsw-radius-sm: 8px;
  --dsw-radius-md: 10px;
  --dsw-radius-lg: 12px;
  --dsw-radius-xl: 16px;
  --dsw-radius-panel: 16px;
  --dsw-elevation-soft: 0 0 0 1px var(--dsw-elevation-stroke-color, var(--dsw-alias-border-l2)), 0 4px 16px -4px rgba(17, 18, 20, 0.08);
  --dsw-elevation-prominent: 0 0 0 1px var(--dsw-elevation-stroke-color, var(--dsw-alias-border-l1)), 0 12px 32px rgba(17, 18, 20, 0.14);
}
@media (prefers-color-scheme: dark) {
  :root {
    --dsw-alias-bg-base: #181A1F;
    --dsw-alias-bg-layer-0: #16181D;
    --dsw-alias-bg-layer-1: #1E2026;
    --dsw-alias-bg-layer-2: #252830;
    --dsw-alias-bg-layer-3: #2E323C;
    --dsw-alias-bg-module-platform: #23262E;
    --dsw-specific-input-major: #252830;
    --dsw-specific-bubble: #2A2E38;
    --dsw-alias-label-primary: #EBEDF0;
    --dsw-alias-label-secondary: #A0A6B2;
    --dsw-alias-label-tertiary: #6C7280;
    --dsw-alias-label-caption: #81858C;
    --dsw-alias-label-primary-foreground: #FFFFFF;
    --dsw-alias-switch-thumb: #EBEDF0;
    --dsw-alias-border-l1: rgba(255, 255, 255, 0.09);
    --dsw-alias-border-l2: rgba(255, 255, 255, 0.14);
    --dsw-alias-border-l3: rgba(255, 255, 255, 0.24);
    --dsw-alias-interactive-bg-hover: rgba(255, 255, 255, 0.06);
    --dsw-alias-interactive-bg-active: rgba(255, 255, 255, 0.10);
    --dsw-alias-state-business-primary: #679EFE;
    --dsw-alias-state-success-primary: #4ADE80;
    --dsw-alias-state-warn-primary: #FBBF24;
    --dsw-alias-state-error-primary: #F87171;
    --dsw-alias-button-info-fill: #679EFE;
    --dsw-alias-button-info-hover: #7AAAFF;
    --dsw-alias-button-primary-fill: #EBEDF0;
    --dsw-elevation-soft: 0 0 0 1px var(--dsw-elevation-stroke-color, var(--dsw-alias-border-l2)), 0 4px 18px -4px rgba(0, 0, 0, 0.36);
    --dsw-elevation-prominent: 0 0 0 1px var(--dsw-elevation-stroke-color, var(--dsw-alias-border-l1)), 0 12px 34px rgba(0, 0, 0, 0.48);
  }
}
.dsh-bp-root {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100vh;
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-0) 86%, transparent);
  color: var(--dsw-alias-label-primary);
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", sans-serif;
}
.dsh-bp-header {
  flex: none;
  height: 38px;
  padding: 0 10px 0 82px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  border-bottom: 1px solid var(--dsw-alias-border-l1);
  user-select: none;
  -webkit-user-select: none;
}
.dsh-bp-title-group {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}
.dsh-bp-title {
  font-size: 12.5px;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dsh-bp-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: none;
}
.dsh-bp-icon-btn {
  appearance: none;
  width: 26px;
  height: 26px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.dsh-bp-icon-btn:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}
.dsh-bp-icon-btn[data-active="true"] {
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 16%, transparent);
  color: var(--dsw-alias-state-business-primary);
}
.dsh-bp-body {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}
.dsh-bp-mini {
  padding: 10px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.dsh-bp-mini-text {
  font-size: 12.5px;
  color: var(--dsw-alias-label-secondary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  min-width: 0;
}
.dsh-bp-attention-card {
  padding: 12px 14px;
  border-radius: 12px;
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 12%, var(--dsw-alias-bg-layer-1));
  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 30%, transparent);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 12.5px;
}
`

const translateZh: TranslateFn = (key, params) => {
  const dict = zh as Record<string, string>
  const raw = dict[key] ?? key
  if (!params) return raw
  return raw.replace(/\{(\w+)\}/g, (_m, name: string) =>
    params[name] !== undefined ? String(params[name]) : `{${name}}`,
  )
}

function BuildPanelApp({ cfg }: { cfg: BuildPanelBootConfig }) {
  const [appName, setAppName] = useState(cfg.appName)
  const [initialPrompt, setInitialPrompt] = useState<string | undefined>(undefined)
  const [running, setRunning] = useState(true)
  const [hadRunning, setHadRunning] = useState(true)
  const [timeline, setTimeline] = useState<unknown>(undefined)
  const [liveActivity, setLiveActivity] = useState<LiveBuildActivity | null>(null)
  const [lastAssistantText, setLastAssistantText] = useState<string | undefined>(undefined)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [pendingInput, setPendingInput] = useState<Array<'approval' | 'question' | 'other'>>([])
  const [pendingQuestion, setPendingQuestion] = useState<RawPanelPendingQuestion | null>(null)
  const [speechAvailable, setSpeechAvailable] = useState(false)
  const [lastError, setLastError] = useState<string | null>(null)
  const [elapsedSec, setElapsedSec] = useState(0)
  const [steerText, setSteerText] = useState('')
  const [sendingSteer, setSendingSteer] = useState(false)
  const [stopping, setStopping] = useState(false)
  const [notice, setNotice] = useState<{ kind: 'status' | 'error'; text: string } | null>(null)
  const [selectedModel, setSelectedModel] = useState<ModelSelectionChoice | null>(null)
  const [pinned, setPinned] = useState(true)
  const [collapsed, setCollapsed] = useState(false)
  const startedAtRef = useRef<number>(Date.now())
  const visualExpandedRef = useRef<boolean>(false)
  const optimisticUserRef = useRef<OptimisticUserState | null>(null)

  const bridgeFetch = useCallback(
    async (path: string, init?: RequestInit) => {
      const headers = new Headers(init?.headers || {})
      headers.set('Authorization', `Bearer ${cfg.token}`)
      headers.set('X-DSH-App-Id', cfg.appId)
      if (init?.body && !headers.has('Content-Type')) {
        headers.set('Content-Type', 'application/json')
      }
      const res = await fetch(`${cfg.httpUrl}${path}`, { ...init, headers })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error((data as { error?: string }).error || `HTTP ${res.status}`)
      }
      return data
    },
    [cfg],
  )

  useEffect(() => {
    if (!running) return undefined
    const id = window.setInterval(() => {
      setElapsedSec(Math.max(0, Math.floor((Date.now() - startedAtRef.current) / 1000)))
    }, 1000)
    return () => window.clearInterval(id)
  }, [running])

  useEffect(() => {
    let disposed = false
    let timer: number | undefined
    const poll = async () => {
      if (disposed) return
      let nextRunning = running
      try {
        const st = (await bridgeFetch(
          `/v1/app/iterate/${encodeURIComponent(cfg.sessionId)}/status`,
        )) as Record<string, unknown>
        if (disposed) return
        const isRun = Boolean(st.running)
        nextRunning = isRun
        setRunning(isRun)
        if (isRun) setHadRunning(true)
        if (typeof st.appName === 'string' && st.appName) setAppName(st.appName)
        if (typeof st.initialPrompt === 'string' && st.initialPrompt) setInitialPrompt(st.initialPrompt)
        if (st.timeline !== undefined && st.timeline !== null) setTimeline(st.timeline)
        setLiveActivity((st.liveActivity as LiveBuildActivity | undefined) ?? null)
        if (typeof st.lastAssistantText === 'string' && st.lastAssistantText.trim()) {
          setLastAssistantText(st.lastAssistantText)
        }
        if (Array.isArray(st.messages)) {
          const normalized = normalizeAgentSessionMessages(
            st.messages as unknown as ReadonlyArray<Record<string, unknown>>,
          )
          const resolved = resolvePolledMessages(
            normalized,
            isRun,
            optimisticUserRef.current,
          )
          optimisticUserRef.current = resolved.nextOptimistic
          setMessages(resolved.messages)
        }
        setPendingInput(
          Array.isArray(st.pendingInput)
            ? (st.pendingInput as Array<'approval' | 'question' | 'other'>)
            : [],
        )
        const rawQ = st.pendingQuestion as RawPanelPendingQuestion | null | undefined
        if (rawQ && typeof rawQ.key === 'string' && Array.isArray(rawQ.questions) && rawQ.questions.length > 0) {
          setPendingQuestion((prev) => (prev?.key === rawQ.key ? prev : rawQ))
        } else {
          setPendingQuestion(null)
        }
        if (typeof st.speechAvailable === 'boolean') {
          setSpeechAvailable(st.speechAvailable)
        }
        setLastError(typeof st.lastError === 'string' ? st.lastError : null)
      } catch {
        // retry softly
      }
      if (!disposed) {
        timer = window.setTimeout(() => { void poll() }, nextRunning ? 1200 : 3000)
      }
    }
    void poll()
    return () => {
      disposed = true
      if (timer !== undefined) window.clearTimeout(timer)
    }
  }, [bridgeFetch, cfg.sessionId])

  // Automatically smooth-expand window when a Visual HTML Ask arrives and auto-restore after submission
  const hasVisualQuestion = useMemo(
    () => Boolean(pendingQuestion && questionBatchHasVisual(pendingQuestion.questions)),
    [pendingQuestion],
  )

  useEffect(() => {
    if (hasVisualQuestion) {
      if (collapsed) setCollapsed(false)
      if (!visualExpandedRef.current) {
        visualExpandedRef.current = true
        void window.dshBuildPanel?.expandForVisual({ minWidth: 860, minHeight: 660 }).catch(() => {})
      }
    } else if (visualExpandedRef.current) {
      visualExpandedRef.current = false
      void window.dshBuildPanel?.restoreFromVisual().catch(() => {})
    }
  }, [hasVisualQuestion, collapsed])

  const loadVisualOverride = useCallback(
    async (visualPath: string): Promise<string> => {
      const res = (await bridgeFetch(
        `/v1/app/iterate/${encodeURIComponent(cfg.sessionId)}/visual?path=${encodeURIComponent(visualPath)}`,
      )) as { html?: string }
      if (typeof res.html !== 'string') {
        throw new Error('Empty HTML visual response')
      }
      return res.html
    },
    [bridgeFetch, cfg.sessionId],
  )

  const transcribeAudioOverride = useCallback(
    async (wavBase64: string): Promise<string> => {
      const res = (await bridgeFetch('/v1/app/iterate/stt', {
        method: 'POST',
        body: JSON.stringify({ audioBase64: wavBase64 }),
      })) as { text?: string; transcript?: string; value?: { text?: string } }
      return String(res.text ?? res.transcript ?? res.value?.text ?? '').trim()
    },
    [bridgeFetch],
  )

  const activeVisualAsk = useMemo<PendingVisualAsk | null>(() => {
    if (!pendingQuestion) return null
    return {
      key: pendingQuestion.key,
      sessionId: cfg.sessionId,
      questions: pendingQuestion.questions,
      resolve: (answer: AskAnswerBatch) => {
        void bridgeFetch(
          `/v1/app/iterate/${encodeURIComponent(cfg.sessionId)}/answer-question`,
          {
            method: 'POST',
            body: JSON.stringify({
              answers: answer.answers,
              callId: pendingQuestion.callId,
            }),
          },
        )
          .then(() => {
            setPendingQuestion(null)
            setRunning(true)
            setHadRunning(true)
          })
          .catch((err) => {
            setNotice({
              kind: 'error',
              text: err instanceof Error ? err.message : String(err),
            })
          })
      },
      reject: () => {
        void bridgeFetch(
          `/v1/app/iterate/${encodeURIComponent(cfg.sessionId)}/answer-question`,
          {
            method: 'POST',
            body: JSON.stringify({ cancel: true, callId: pendingQuestion.callId }),
          },
        ).catch(() => {})
        setPendingQuestion(null)
      },
    }
  }, [pendingQuestion, bridgeFetch, cfg.sessionId])

  const loadCatalogOverride = useCallback(async (): Promise<ModelCatalogPayload> => {
    const res = (await bridgeFetch('/v1/agent/model-catalog')) as { catalog?: ModelCatalogPayload }
    return (
      res.catalog ?? {
        default: null,
        routableProviders: [],
        groups: [],
        failures: [],
      }
    )
  }, [bridgeFetch])

  const selectModelOverride = useCallback(
    async (selection: ModelSelectionChoice) => {
      await bridgeFetch(`/v1/agent/sessions/${encodeURIComponent(cfg.sessionId)}/select-model`, {
        method: 'POST',
        body: JSON.stringify(selection),
      })
    },
    [bridgeFetch, cfg.sessionId],
  )

  const handleSendSteer = async (submittedText?: string, mode?: ChatComposerSendMode) => {
    const text = (submittedText ?? steerText).trim()
    if (!text || sendingSteer) return
    const resolvedMode: 'steer' | 'queue' =
      mode === 'steer' || mode === 'queue' ? mode : running ? 'steer' : 'queue'
    setSendingSteer(true)
    setNotice(null)
    try {
      await bridgeFetch(`/v1/app/iterate/${encodeURIComponent(cfg.sessionId)}/steer`, {
        method: 'POST',
        body: JSON.stringify({ text, mode: resolvedMode }),
      })
      const optId = `bp-opt-${Date.now()}`
      setMessages((prev) => {
        const nextMinCount = prev.length + 1
        optimisticUserRef.current = { id: optId, text, minCount: nextMinCount }
        return [...prev, { id: optId, role: 'user', text, createdAt: Date.now() }]
      })
      setSteerText('')
      if (!running) {
        startedAtRef.current = Date.now()
        setElapsedSec(0)
      }
      setRunning(true)
      setHadRunning(true)
      setNotice({ kind: 'status', text: translateZh('studioSteerSent') })
    } catch (err) {
      setNotice({
        kind: 'error',
        text: err instanceof Error ? err.message : String(err),
      })
    } finally {
      setSendingSteer(false)
    }
  }

  const handleStop = async () => {
    if (stopping) return
    setStopping(true)
    try {
      await bridgeFetch(`/v1/app/iterate/${encodeURIComponent(cfg.sessionId)}/cancel`, {
        method: 'POST',
        body: '{}',
      })
      setRunning(false)
    } catch {
      // ignore
    } finally {
      setStopping(false)
    }
  }

  const togglePin = () => {
    const next = !pinned
    setPinned(next)
    void window.dshBuildPanel?.setAlwaysOnTop(next).catch(() => {})
  }

  const toggleCollapse = () => {
    const next = !collapsed
    setCollapsed(next)
    void window.dshBuildPanel?.setCollapsed(next).catch(() => {})
  }

  const openInAppCenter = () => {
    void window.dshBuildPanel
      ?.openAppCenter({ view: 'create', sessionId: cfg.sessionId })
      .catch(() => {})
  }

  const needsQuestion = Boolean(activeVisualAsk) || pendingInput.includes('question')
  const needsApproval = pendingInput.includes('approval') || pendingInput.includes('other')
  const isCompleted = !running && !needsQuestion && !needsApproval && hadRunning && !lastError

  const attentionNode =
    needsApproval ? (
      <div className="dsh-bp-attention-card" role="alert">
        <span>构建助手需要操作权限确认</span>
        <button
          type="button"
          className="dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm"
          onClick={openInAppCenter}
        >
          <span>前往 APP 中心处理</span>
        </button>
      </div>
    ) : undefined

  const askNode = activeVisualAsk ? (
    <VisualAskCard
      t={translateZh}
      ask={activeVisualAsk}
      appId={cfg.appId}
      speechAvailable={speechAvailable}
      loadVisualOverride={loadVisualOverride}
      transcribeAudioOverride={transcribeAudioOverride}
      onSubmitted={() => {
        setRunning(true)
        setHadRunning(true)
      }}
    />
  ) : undefined

  const statusText = needsApproval
    ? '待审批'
    : needsQuestion
      ? '待确认'
      : lastError
        ? '失败'
        : running
          ? '构建中'
          : isCompleted
            ? '已完成'
            : '就绪'

  return (
    <div className="dsh-app-center-page dsh-bp-root">
      <style>{STANDALONE_TOKENS_CSS + '\n' + CSS}</style>
      <header className="dsh-bp-header" data-dsh-drag="">
        <div className="dsh-bp-title-group">
          {running && !needsQuestion && !needsApproval ? (
            <QuietSpinner size={12} />
          ) : (
            <span
              className="dsh-app-center-dot"
              data-state={
                needsQuestion || needsApproval
                  ? 'warn'
                  : lastError
                    ? 'error'
                    : isCompleted
                      ? 'done'
                      : 'idle'
              }
            />
          )}
          <span className="dsh-bp-title" title={appName}>
            {appName}
          </span>
          <span className="dsh-app-center-pill">{statusText}</span>
        </div>

        <div className="dsh-bp-actions" data-dsh-no-drag="">
          <button
            type="button"
            className="dsh-bp-icon-btn"
            data-active={pinned ? 'true' : undefined}
            title={pinned ? '取消置顶' : '窗口置顶'}
            aria-label={pinned ? '取消置顶' : '窗口置顶'}
            onClick={togglePin}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill={pinned ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5.5 2.25h5l-.65 3.6 1.9 1.9v1.25h-7.5V7.75l1.9-1.9-.65-3.6z" />
              <path d="M8 9v4.75" fill="none" />
            </svg>
          </button>
          <button
            type="button"
            className="dsh-bp-icon-btn"
            title={collapsed ? '展开详情' : '收起为迷你条'}
            aria-label={collapsed ? '展开详情' : '收起为迷你条'}
            onClick={toggleCollapse}
          >
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              {collapsed ? <path d="M4 6l4 4 4-4" /> : <path d="M4 10l4-4 4 4" />}
            </svg>
          </button>
          <button
            type="button"
            className="dsh-bp-icon-btn"
            title="在 APP 中心打开"
            aria-label="在 APP 中心打开"
            onClick={openInAppCenter}
          >
            <ExternalLinkIcon size={13} />
          </button>
        </div>
      </header>

      {collapsed ? (
        <div className="dsh-bp-mini">
          <span className="dsh-bp-mini-text">
            {lastAssistantText?.split('\n')[0] || liveActivity?.detail || '正在修改应用…'}
          </span>
          <button
            type="button"
            className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
            onClick={toggleCollapse}
          >
            展开
          </button>
        </div>
      ) : (
        <div className="dsh-bp-body">
          <BuildStreamView
            t={translateZh}
            sessionId={cfg.sessionId}
            appId={cfg.appId}
            appName={appName}
            initialPrompt={initialPrompt}
            isRunning={running}
            isCompleted={isCompleted}
            elapsedSec={elapsedSec}
            lastError={lastError}
            notice={notice}
            messages={messages}
            lastAssistantText={lastAssistantText}
            fallbackNarrative={
              isCompleted
                ? translateZh('studioNarrativeDone')
                : running
                  ? translateZh('studioNarrativeWorking')
                  : translateZh('studioNarrativeIdle')
            }
            liveActivity={liveActivity}
            fallbackTimeline={timeline}
            approvalNode={attentionNode}
            askNode={askNode}
            compactMode
            steerText={steerText}
            sendingSteer={sendingSteer}
            stopping={stopping}
            speechAvailable={speechAvailable}
            transcribeAudioOverride={transcribeAudioOverride}
            onSteerChange={setSteerText}
            onSendSteer={(text, mode) => void handleSendSteer(text, mode)}
            onStop={() => void handleStop()}
            selectedModel={selectedModel}
            onModelChange={setSelectedModel}
            loadCatalogOverride={loadCatalogOverride}
            selectModelOverride={selectModelOverride}
          />
        </div>
      )}
    </div>
  )
}

const rootEl = document.getElementById('root')
const bootCfg = window.__DSH_BUILD_PANEL_CONFIG__
if (rootEl && bootCfg) {
  createRoot(rootEl).render(<BuildPanelApp cfg={bootCfg} />)
}
