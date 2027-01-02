/**
 * 实战演练 (`rehearsal-coach`) — Project-Based Main Workspace Entry (`ui/index.html` -> `ui/dist/main.js`).
 *
 * Clean 3-View Project Architecture:
 *   - View 1 (`hub`): 「演练项目」大厅 (default landing screen, seeded with 3 built-in starter demo projects)
 *   - Guided 2-Step 「新建演练项目」 Wizard Modal (Scenario + Material Import or 1-click Built-in Sample)
 *   - View 2 (`room`): Focused 2-Pane 「演练室」 (Left Material/Slide Stage + Right ResizablePanel AI Coach)
 *   - View 3 (`scorecard`): Post-Rehearsal Editorial GenUI 5-Dimension Scorecard
 *
 * Preserves 100% of real backend capabilities:
 *   - Helper zero-TCC STT waveform + DSH remote TTS instant barge-in
 *   - CUA live Keynote/PowerPoint slide tracking
 *   - Tier-2 hidden `ptc` Agent repo grill
 *   - Cross-app 随记 search/save + DSH deep delegation
 *   - Floating teleprompter HUD bidirectional sync (`ui/floating.html`)
 *   - Exposed capabilities `listReports` (headless) & `startRehearsal` (ui-rpc)
 */
import 'dsh-app-center-ui/styles.css'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  AppTopbar,
  ResizablePanel,
  UiBadge,
  UiButton,
  initUnifiedTopbar,
  readUnifiedTopbarState,
} from 'dsh-app-center-ui'
import {
  analyzeSpeechTurn,
  comparePerceptualGrids,
  computeLiveMicroHint,
  detectSlideChange,
  extractTalkingPoints,
  parseSlideOutline,
  updateCoveredTalkingPoints,
} from './analytics.ts'
import {
  analyzeProjectRepoWithAgent,
  delegateWeaknessTrainingToDsh,
  evaluateRehearsalScorecard,
  generateCoachReplyStream,
  saveReportToSuiji,
  searchSuijiNotes,
  summarizeSlideFrameWithVision,
} from './coach-engine.ts'
import { EditMaterialModal } from './components/EditMaterialModal.tsx'
import { HistoryDrawer } from './components/HistoryDrawer.tsx'
import { MaterialStage } from './components/MaterialStage.tsx'
import {
  NewProjectWizardModal,
  type ParsedImportedDocument,
} from './components/NewProjectWizardModal.tsx'
import { ProjectHubView } from './components/ProjectHubView.tsx'
import { ScorecardView } from './components/ScorecardView.tsx'
import { StrategyEditorModal } from './components/StrategyEditorModal.tsx'
import { VoiceCoachPanel } from './components/VoiceCoachPanel.tsx'
import type { DshDelegatedSession } from './env.d.ts'
import {
  ArrowLeftIcon,
  BriefcaseIcon,
  EditPenIcon,
  HistoryClockIcon,
  PitchIcon,
  PresentationIcon,
} from './icons.tsx'
import {
  isImageDocument,
  isOcrSupportedDocument,
  parseDocumentPreferringOcr,
} from './pptx-parser.ts'
import {
  MODE_META,
  cloneStarterDemoProjects,
  createProjectFromDraft,
  createSessionForProject,
  upsertProjectList,
  type CreateProjectDraft,
} from './projects.ts'
import {
  DEFAULT_COACH_SETTINGS,
  loadPersistedProjects,
  loadPersistedSessions,
  loadPersistedStrategies,
  normalizeCoachAppSettings,
  publishFloatingSyncState,
  savePersistedProjects,
  savePersistedSessions,
  savePersistedStrategies,
  sendFloatingAck,
  speechThresholdFromSensitivity,
  subscribeFloatingCommands,
  upsertSessionList,
} from './storage.ts'
import {
  cloneDefaultStrategies,
  deleteStrategyById,
  resolveActiveStrategy,
  upsertStrategy,
} from './strategies.ts'
import type {
  AutoListenVisualState,
  BargeInSensitivity,
  RehearsalLanguage,
  RehearsalMode,
  RehearsalProject,
  RehearsalSessionRecord,
  RehearsalStrategy,
  RehearsalTurn,
  SilenceDurationMs,
  StrictnessLevel,
  TalkingPointItem,
  TtsRate,
} from './types.ts'

const WAVE_BAR_COUNT = 18
const AUTO_SLIDE_POLL_MS = 5_000
const AUTO_SLIDE_VISION_COOLDOWN_MS = 10_000

/**
 * Downsamples a screen capture into a 16×9 grayscale luminance grid (0..255),
 * cropping out the top 6% macOS menu bar (clock!) and bottom 4% dock edge so
 * ticking clocks, timers, and PNG compression avalanches NEVER trigger spurious Vision LLM calls.
 */
function computePerceptualGridFromDataUrl(dataUrl: string): Promise<number[] | null> {
  if (typeof document === 'undefined' || typeof Image === 'undefined') {
    return Promise.resolve(null)
  }
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => {
      try {
        const w = 16
        const h = 9
        const canvas = document.createElement('canvas')
        canvas.width = w
        canvas.height = h
        const ctx = canvas.getContext('2d', { willReadFrequently: true })
        if (!ctx) {
          resolve(null)
          return
        }
        const natW = img.naturalWidth || img.width || 1
        const natH = img.naturalHeight || img.height || 1
        const cropTop = Math.floor(natH * 0.06)
        const cropBottom = Math.floor(natH * 0.04)
        const srcH = Math.max(1, natH - cropTop - cropBottom)
        ctx.drawImage(img, 0, cropTop, natW, srcH, 0, 0, w, h)
        const { data } = ctx.getImageData(0, 0, w, h)
        const grid: number[] = new Array<number>(w * h)
        for (let i = 0; i < w * h; i += 1) {
          const idx = i * 4
          // Standard Rec.709 perceptual luma
          grid[i] = Math.round(data[idx]! * 0.2126 + data[idx + 1]! * 0.7152 + data[idx + 2]! * 0.0722)
        }
        resolve(grid)
      } catch {
        resolve(null)
      }
    }
    img.onerror = () => resolve(null)
    img.src = dataUrl
  })
}

function createId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`
}

function applyTheme(theme: 'light' | 'dark'): void {
  document.documentElement.dataset.theme = theme
  document.documentElement.style.colorScheme = theme
}

function initNativeShellInsets(): void {
  initUnifiedTopbar({ height: 44 })
}

function initThemeSync(): void {
  try {
    if (!new URLSearchParams(window.location.search).get('theme') && typeof window.matchMedia === 'function') {
      const mql = window.matchMedia('(prefers-color-scheme: dark)')
      applyTheme(mql.matches ? 'dark' : 'light')
      mql.addEventListener?.('change', (ev) => {
        if (!new URLSearchParams(window.location.search).get('theme')) {
          applyTheme(ev.matches ? 'dark' : 'light')
        }
      })
    }
  } catch {
    // ignore
  }
}

let lastToastKey = ''
let lastToastAt = 0

function toast(msg: string, tone: 'info' | 'success' | 'error' = 'info'): void {
  const key = `${tone}:${msg}`
  const now = Date.now()
  if (key === lastToastKey && now - lastToastAt < 3500) return
  lastToastKey = key
  lastToastAt = now
  window.DSHUI?.toast?.(msg, tone)
}

function RoomScenarioIcon({ mode }: { mode: RehearsalMode }) {
  if (mode === 'presentation') return <PresentationIcon size={12} />
  if (mode === 'pitch') return <PitchIcon size={12} />
  return <BriefcaseIcon size={12} />
}

function RehearsalCoachApp() {
  const [topbarState] = useState(() => readUnifiedTopbarState(44))
  const showBrand = !topbarState.embedded || topbarState.unifiedTopbar

  // Persistent domain state
  const [projects, setProjects] = useState<RehearsalProject[]>(() => cloneStarterDemoProjects())
  const [sessions, setSessions] = useState<RehearsalSessionRecord[]>([])
  const [strategies, setStrategies] = useState<RehearsalStrategy[]>(() => cloneDefaultStrategies())

  // Navigation & Modal state
  const [view, setView] = useState<'hub' | 'room' | 'scorecard'>('hub')
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null)
  const [activeSession, setActiveSession] = useState<RehearsalSessionRecord>(() =>
    createSessionForProject(cloneStarterDemoProjects()[0]!),
  )
  const [wizardOpen, setWizardOpen] = useState(false)
  const [editingProject, setEditingProject] = useState<RehearsalProject | null>(null)
  const [historyOpen, setHistoryOpen] = useState(false)
  const [strategyModalOpen, setStrategyModalOpen] = useState(false)
  const [importingFile, setImportingFile] = useState(false)
  const [importStatus, setImportStatus] = useState('')

  // Live rehearsal state
  const [isRehearsing, setIsRehearsing] = useState(false)
  const [isThinking, setIsThinking] = useState(false)
  const [streamingCoachText, setStreamingCoachText] = useState('')
  const [isScoring, setIsScoring] = useState(false)

  // Voice, Auto-Listen VAD & TTS state (synced with `DSHApp.settings`)
  const [autoVoice, setAutoVoice] = useState<boolean>(DEFAULT_COACH_SETTINGS.autoVoice)
  const [headphoneBargeIn, setHeadphoneBargeIn] = useState<boolean>(
    DEFAULT_COACH_SETTINGS.headphoneBargeIn,
  )
  const [silenceMs, setSilenceMs] = useState<SilenceDurationMs>(DEFAULT_COACH_SETTINGS.silenceMs)
  const [bargeInSensitivity, setBargeInSensitivity] = useState<BargeInSensitivity>(
    DEFAULT_COACH_SETTINGS.bargeInSensitivity,
  )
  const [defaultScenario, setDefaultScenario] = useState<RehearsalMode>(
    DEFAULT_COACH_SETTINGS.defaultScenario,
  )
  const [autoListenState, setAutoListenState] = useState<AutoListenVisualState>('off')
  const [autoSpeak, setAutoSpeak] = useState(true)
  const [ttsRate, setTtsRate] = useState<TtsRate>(1.0)
  const [coachSpeaking, setCoachSpeaking] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [isTranscribing, setIsTranscribing] = useState(false)
  const [recordingSec, setRecordingSec] = useState(0)
  const [audioLevels, setAudioLevels] = useState<number[]>(() => new Array<number>(WAVE_BAR_COUNT).fill(0.14))
  const [voiceError, setVoiceError] = useState('')

  // Slide-Sync state
  const [activeSlideIndex, setActiveSlideIndex] = useState(0)
  const [slideSyncEnabled, setSlideSyncEnabled] = useState(false)
  const [slideSyncBusy, setSlideSyncBusy] = useState(false)
  const [lastCaptureDataUrl, setLastCaptureDataUrl] = useState('')

  // Repo Agent & External integration state
  const [repoAnalyzing, setRepoAnalyzing] = useState(false)
  const [repoAnalyzeStatus, setRepoAnalyzeStatus] = useState('')
  const [savingToSuiji, setSavingToSuiji] = useState(false)
  const [saveSuijiFeedback, setSaveSuijiFeedback] = useState<{ tone: 'success' | 'error'; message: string } | null>(null)
  const [delegatingToDsh, setDelegatingToDsh] = useState(false)
  const [delegatedSession, setDelegatedSession] = useState<DshDelegatedSession | null>(null)

  const projectsRef = useRef(projects)
  projectsRef.current = projects
  const sessionRef = useRef(activeSession)
  sessionRef.current = activeSession
  const strategiesRef = useRef(strategies)
  strategiesRef.current = strategies
  const sessionsRef = useRef(sessions)
  sessionsRef.current = sessions
  const activeSlideIndexRef = useRef(activeSlideIndex)
  activeSlideIndexRef.current = activeSlideIndex
  const autoSpeakRef = useRef(autoSpeak)
  autoSpeakRef.current = autoSpeak
  const ttsRateRef = useRef(ttsRate)
  ttsRateRef.current = ttsRate
  const autoVoiceRef = useRef(autoVoice)
  autoVoiceRef.current = autoVoice
  const headphoneBargeInRef = useRef(headphoneBargeIn)
  headphoneBargeInRef.current = headphoneBargeIn
  const silenceMsRef = useRef(silenceMs)
  silenceMsRef.current = silenceMs
  const bargeInSensitivityRef = useRef(bargeInSensitivity)
  bargeInSensitivityRef.current = bargeInSensitivity
  const isRehearsingRef = useRef(isRehearsing)
  isRehearsingRef.current = isRehearsing
  const coachSpeakingRef = useRef(coachSpeaking)
  coachSpeakingRef.current = coachSpeaking
  const autoListenStateRef = useRef(autoListenState)
  autoListenStateRef.current = autoListenState

  const ttsAbortRef = useRef<AbortController | null>(null)
  const llmAbortRef = useRef<AbortController | null>(null)
  const recordStartedAtRef = useRef<number>(0)
  const speechStartedAtRef = useRef<number>(0)
  const interruptedNextTurnRef = useRef(false)
  const lastSlideFpRef = useRef<{ kind: 'perceptual' | 'bytes'; data: number[] } | null>(null)
  const lastAutoVisionAtRef = useRef<number>(0)
  const lastSubmittedUtteranceRef = useRef<{ text: string; at: number }>({ text: '', at: 0 })
  const isScoringRef = useRef(isScoring)
  isScoringRef.current = isScoring
  const slideSyncBusyRef = useRef(false)
  const isRecordingRef = useRef(isRecording)
  isRecordingRef.current = isRecording
  const autoListenActiveRef = useRef(false)
  const autoListenPausedBySystemRef = useRef(false)
  const userPausedAutoListenRef = useRef(false)
  const autoListenUnsubRef = useRef<(() => void) | null>(null)
  const submitUserAnswerRef = useRef<((text: string, durationSec?: number) => Promise<void>) | null>(
    null,
  )

  const activeProject = useMemo(
    () => projects.find((p) => p.id === activeProjectId) || null,
    [projects, activeProjectId],
  )

  // Persist helpers
  const commitProject = useCallback((updated: RehearsalProject) => {
    setProjects((prev) => {
      const next = upsertProjectList(prev, updated)
      projectsRef.current = next
      void savePersistedProjects(next)
      return next
    })
    return updated
  }, [])

  const commitSession = useCallback((updated: RehearsalSessionRecord) => {
    const stamped: RehearsalSessionRecord = {
      ...updated,
      updatedAt: new Date().toISOString(),
    }
    setActiveSession(stamped)
    sessionRef.current = stamped
    // Only persist sessions once the user has actually answered at least 1 turn or generated a scorecard
    // so browsing / listening to an opening greeting never clutters 复盘历史 with empty `0 轮` records.
    const hasMeaningfulProgress =
      Boolean(stamped.scorecard) || stamped.turns.some((t) => t.role === 'user')
    if (hasMeaningfulProgress) {
      setSessions((prev) => {
        const next = upsertSessionList(prev, stamped)
        sessionsRef.current = next
        void savePersistedSessions(next)
        return next
      })
    }
    return stamped
  }, [])

  // Initial load: projects (auto-seeding 3 starter demos on first launch), sessions, strategies & declarative app settings
  useEffect(() => {
    initNativeShellInsets()
    void loadPersistedProjects().then((loaded) => {
      setProjects(loaded)
      projectsRef.current = loaded
    })
    void loadPersistedSessions().then((loaded) => {
      setSessions(loaded)
      sessionsRef.current = loaded
    })
    void loadPersistedStrategies().then((loaded) => {
      setStrategies(loaded)
      strategiesRef.current = loaded
    })

    const settingsApi = window.DSHApp?.settings
    if (settingsApi?.get) {
      const applySettings = (values: Record<string, unknown> | null | undefined) => {
        const normalized = normalizeCoachAppSettings(values)
        setAutoVoice(normalized.autoVoice)
        autoVoiceRef.current = normalized.autoVoice
        setHeadphoneBargeIn(normalized.headphoneBargeIn)
        headphoneBargeInRef.current = normalized.headphoneBargeIn
        setSilenceMs(normalized.silenceMs)
        silenceMsRef.current = normalized.silenceMs
        setBargeInSensitivity(normalized.bargeInSensitivity)
        bargeInSensitivityRef.current = normalized.bargeInSensitivity
        setDefaultScenario(normalized.defaultScenario)
      }
      void settingsApi
        .get()
        .then((vals) => applySettings(vals))
        .catch(() => {})
      if (typeof settingsApi.onChange === 'function') {
        return settingsApi.onChange((vals) => {
          applySettings(vals)
        })
      }
    }
    return undefined
  }, [])

  // Elapsed timer + per-slide active duration ticker while rehearsing
  useEffect(() => {
    if (!isRehearsing) return
    const timer = window.setInterval(() => {
      setActiveSession((prev) => {
        const idx = activeSlideIndexRef.current
        const nextSlides =
          prev.mode === 'presentation' && prev.slides[idx]
            ? prev.slides.map((s, i) => (i === idx ? { ...s, spentSec: s.spentSec + 1 } : s))
            : prev.slides
        return {
          ...prev,
          durationSec: prev.durationSec + 1,
          slides: nextSlides,
        }
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [isRehearsing])

  // Poll Helper microphone audio level ONLY during manual click/hold recording
  // (Auto-listen mode receives real-time `level` events via `onAutoListenEvent` with ZERO polling!)
  useEffect(() => {
    if (!isRecording) {
      if (!autoListenActiveRef.current) {
        setAudioLevels(new Array<number>(WAVE_BAR_COUNT).fill(0.14))
        setRecordingSec(0)
      }
      return
    }
    let alive = true
    const poll = window.setInterval(() => {
      if (!alive) return
      const sec = Math.max(0, Math.floor((Date.now() - recordStartedAtRef.current) / 1000))
      setRecordingSec(sec)
      void window.DSHApp?.stt?.recordLevel?.()
        .then((res) => {
          if (!alive) return
          const raw = typeof res?.level === 'number' && Number.isFinite(res.level) ? res.level : 0.2
          const boosted = Math.max(0.14, Math.min(1, raw * 1.85 + 0.12))
          setAudioLevels((prev) => [...prev.slice(1), boosted])
        })
        .catch(() => {
          if (!alive) return
          setAudioLevels((prev) => [...prev.slice(1), 0.22 + Math.random() * 0.25])
        })
    }, 90)
    return () => {
      alive = false
      window.clearInterval(poll)
    }
  }, [isRecording])

  const abortActiveTts = useCallback(() => {
    if (ttsAbortRef.current) {
      ttsAbortRef.current.abort()
      ttsAbortRef.current = null
    }
    coachSpeakingRef.current = false
    setCoachSpeaking(false)
  }, [])

  const pauseAutoListenForAi = useCallback(async () => {
    if (!autoListenActiveRef.current || headphoneBargeInRef.current) return
    if (autoListenPausedBySystemRef.current || userPausedAutoListenRef.current) return
    autoListenPausedBySystemRef.current = true
    try {
      await window.DSHApp?.stt?.pauseAutoListen?.()
    } catch {
      // ignore transient helper error
    }
  }, [])

  const resumeAutoListenAfterAi = useCallback(async () => {
    if (!autoVoiceRef.current || !isRehearsingRef.current) return
    if (userPausedAutoListenRef.current) {
      setAutoListenState('paused')
      return
    }
    if (!autoListenActiveRef.current) return
    autoListenPausedBySystemRef.current = false
    try {
      await window.DSHApp?.stt?.resumeAutoListen?.()
      if (isRehearsingRef.current && !userPausedAutoListenRef.current) {
        setAutoListenState('listening')
        setAudioLevels(new Array<number>(WAVE_BAR_COUNT).fill(0.14))
        setRecordingSec(0)
      }
    } catch (err) {
      setVoiceError(err instanceof Error ? err.message : '恢复自动语音监听失败')
      setAutoListenState('error')
    }
  }, [])

  const stopAutoListenSession = useCallback(async () => {
    if (autoListenUnsubRef.current) {
      try {
        autoListenUnsubRef.current()
      } catch {
        // ignore
      }
      autoListenUnsubRef.current = null
    }
    const wasActive = autoListenActiveRef.current
    autoListenActiveRef.current = false
    autoListenPausedBySystemRef.current = false
    userPausedAutoListenRef.current = false
    setAutoListenState('off')
    setRecordingSec(0)
    setAudioLevels(new Array<number>(WAVE_BAR_COUNT).fill(0.14))
    if (wasActive || typeof window.DSHApp?.stt?.stopAutoListen === 'function') {
      try {
        await window.DSHApp?.stt?.stopAutoListen?.()
      } catch {
        // ignore cleanup errors
      }
    }
  }, [])

  const startAutoListenSession = useCallback(
    async (opts?: { pauseInitially?: boolean }): Promise<boolean> => {
      const stt = window.DSHApp?.stt
      if (!stt?.startAutoListen || !stt?.onAutoListenEvent) {
        setVoiceError('当前 Helper 版本暂不支持自动语音监听，已可使用手动按住说话或文字输入。')
        setAutoListenState('error')
        return false
      }

      // Tear down any previous listener cleanly before re-subscribing
      if (autoListenUnsubRef.current) {
        try {
          autoListenUnsubRef.current()
        } catch {
          // ignore
        }
        autoListenUnsubRef.current = null
      }

      setVoiceError('')
      userPausedAutoListenRef.current = false
      autoListenPausedBySystemRef.current = false

      const unsub = stt.onAutoListenEvent((ev) => {
        if (!ev || ev.type !== 'stt:auto-listen') return

        if (ev.event === 'level') {
          if (userPausedAutoListenRef.current) return
          const raw = typeof ev.level === 'number' && Number.isFinite(ev.level) ? ev.level : 0.1
          const boosted = Math.max(0.14, Math.min(1, raw * 2.1 + 0.12))
          setAudioLevels((prev) => [...prev.slice(1), boosted])
          if (autoListenStateRef.current === 'speaking') {
            const sec =
              typeof ev.durationMs === 'number' && ev.durationMs > 0
                ? Math.floor(ev.durationMs / 1000)
                : Math.max(0, Math.floor((Date.now() - speechStartedAtRef.current) / 1000))
            setRecordingSec(sec)
          }
          return
        }

        if (ev.event === 'speech-start') {
          if (!isRehearsingRef.current || userPausedAutoListenRef.current) return
          if (coachSpeakingRef.current) {
            if (headphoneBargeInRef.current) {
              abortActiveTts()
              interruptedNextTurnRef.current = true
            } else {
              // Echo-safe half-duplex guard: ignore stray triggers while AI TTS is speaking
              return
            }
          }
          speechStartedAtRef.current = Date.now()
          setVoiceError('')
          setRecordingSec(0)
          setAutoListenState('speaking')
          return
        }

        if (ev.event === 'speech-end') {
          if (autoListenStateRef.current === 'speaking') {
            setAutoListenState('transcribing')
          }
          return
        }

        if (ev.event === 'utterance') {
          if (!isRehearsingRef.current) return
          const text = typeof ev.text === 'string' ? ev.text.trim() : ''
          if (ev.error && !text) {
            setVoiceError(`语音识别异常：${ev.error}（可直接继续说话或打字输入）`)
            setAutoListenState(userPausedAutoListenRef.current ? 'paused' : 'listening')
            setRecordingSec(0)
            return
          }
          if (!text) {
            if (!userPausedAutoListenRef.current && !coachSpeakingRef.current) {
              setAutoListenState('listening')
            }
            setRecordingSec(0)
            return
          }
          const durationSec =
            typeof ev.durationMs === 'number' && Number.isFinite(ev.durationMs) && ev.durationMs > 0
              ? Math.max(1, Math.round(ev.durationMs / 1000))
              : Math.max(1, Math.round((Date.now() - speechStartedAtRef.current) / 1000))

          setRecordingSec(0)
          if (!headphoneBargeInRef.current) {
            void pauseAutoListenForAi()
          }
          setAutoListenState('listening')
          const submit = submitUserAnswerRef.current
          if (submit) {
            void submit(text, durationSec)
          }
          return
        }

        if (ev.event === 'error') {
          const msg = ev.error || '自动语音监听遇到异常，请点击重试、切换手动按住说话或直接打字。'
          setVoiceError(msg)
          setAutoListenState('error')
          setRecordingSec(0)
        }
      })
      autoListenUnsubRef.current = unsub

      try {
        const lang = sessionRef.current.language === 'en' ? 'en' : 'zh'
        const res = await stt.startAutoListen({
          silenceMs: silenceMsRef.current,
          minSpeechMs: 250,
          preRollMs: 400,
          speechThreshold: speechThresholdFromSensitivity(bargeInSensitivityRef.current),
          transcribe: true,
          bargeIn: headphoneBargeInRef.current,
          language: lang,
        })
        if (res && res.ok === false) {
          throw new Error(res.error || '无法启动自动语音监听')
        }
        autoListenActiveRef.current = true
        setAutoListenState('listening')
        if (opts?.pauseInitially && !headphoneBargeInRef.current) {
          await pauseAutoListenForAi()
        }
        return true
      } catch (err) {
        if (autoListenUnsubRef.current === unsub) {
          unsub()
          autoListenUnsubRef.current = null
        }
        autoListenActiveRef.current = false
        setVoiceError(
          err instanceof Error
            ? `${err.message}（可重试、切换手动说话或使用文字输入）`
            : '自动语音监听启动失败，请切换手动按住说话或使用文字输入。',
        )
        setAutoListenState('error')
        return false
      }
    },
    [abortActiveTts, pauseAutoListenForAi],
  )

  // Always stop Helper continuous auto-listen cleanly on unmount / page unload
  useEffect(() => {
    const onUnload = () => {
      if (autoListenActiveRef.current) {
        void window.DSHApp?.stt?.stopAutoListen?.().catch(() => {})
      }
    }
    window.addEventListener('beforeunload', onUnload)
    return () => {
      window.removeEventListener('beforeunload', onUnload)
      void stopAutoListenSession()
    }
  }, [stopAutoListenSession])

  const speakCoachText = useCallback(
    async (text: string) => {
      if (!autoSpeakRef.current || !text.trim()) {
        // No TTS playback -> immediately resume auto-listen for the user's turn
        await resumeAutoListenAfterAi()
        return
      }
      const tts = window.DSHApp?.tts
      if (!tts?.speak) {
        await resumeAutoListenAfterAi()
        return
      }

      abortActiveTts()
      if (!headphoneBargeInRef.current) {
        await pauseAutoListenForAi()
      }
      const controller = new AbortController()
      ttsAbortRef.current = controller
      coachSpeakingRef.current = true
      setCoachSpeaking(true)
      try {
        await tts.speak(text, {
          rate: ttsRateRef.current,
          signal: controller.signal,
        })
      } catch {
        // Aborted or remote TTS temporarily unavailable; text transcript remains visible
      } finally {
        const wasCurrent = ttsAbortRef.current === controller
        if (wasCurrent) {
          ttsAbortRef.current = null
          coachSpeakingRef.current = false
          setCoachSpeaking(false)
          if (!controller.signal.aborted) {
            await resumeAutoListenAfterAi()
          }
        }
      }
    },
    [abortActiveTts, pauseAutoListenForAi, resumeAutoListenAfterAi],
  )

  const requestCoachTurn = useCallback(
    async (baseSession: RehearsalSessionRecord, isOpening = false): Promise<string> => {
      llmAbortRef.current?.abort()
      const controller = new AbortController()
      llmAbortRef.current = controller
      setIsThinking(true)
      setStreamingCoachText('')

      try {
        const activeSlide =
          baseSession.mode === 'presentation'
            ? baseSession.slides[activeSlideIndexRef.current] || null
            : null
        const activeStrategy = resolveActiveStrategy(
          strategiesRef.current,
          baseSession.strategyId,
          baseSession.strictness,
        )
        const reply = await generateCoachReplyStream({
          config: {
            mode: baseSession.mode,
            role: baseSession.role,
            strictness: activeStrategy.baseLevel,
            strategy: activeStrategy,
            language: baseSession.language,
            stakeholder: baseSession.stakeholder,
            materialText: baseSession.materialText,
            projectGrillBrief: baseSession.projectGrillBrief,
            activeSlide,
          },
          turns: baseSession.turns,
          isOpening,
          signal: controller.signal,
          onDelta: (acc) => setStreamingCoachText(acc),
        })

        if (controller.signal.aborted || sessionRef.current.id !== baseSession.id) {
          return ''
        }

        const coachTurn: RehearsalTurn = {
          id: createId('turn'),
          role: 'coach',
          text: reply || '请继续阐述你的核心观点。',
          timestamp: new Date().toISOString(),
          slideIndex: activeSlide?.index,
          slideTitle: activeSlide?.title,
        }
        const nextSession: RehearsalSessionRecord = {
          ...sessionRef.current,
          turns: [...baseSession.turns, coachTurn],
        }
        commitSession(nextSession)
        setStreamingCoachText('')
        setIsThinking(false)
        void speakCoachText(coachTurn.text)
        return coachTurn.text
      } catch (err) {
        if (llmAbortRef.current === controller) {
          setStreamingCoachText('')
          setIsThinking(false)
        }
        if (
          !controller.signal.aborted &&
          (err as { name?: string })?.name !== 'AbortError' &&
          sessionRef.current.id === baseSession.id
        ) {
          setVoiceError(err instanceof Error ? err.message : 'AI 教练响应失败')
          void resumeAutoListenAfterAi()
        }
        return ''
      }
    },
    [commitSession, resumeAutoListenAfterAi, speakCoachText],
  )

  // Enter a Project into Focused Rehearsal Room
  const enterProjectRoom = useCallback(
    (project: RehearsalProject) => {
      abortActiveTts()
      llmAbortRef.current?.abort()
      void stopAutoListenSession()
      setIsRehearsing(false)
      setIsThinking(false)
      setStreamingCoachText('')
      setVoiceError('')
      setActiveSlideIndex(0)
      setLastCaptureDataUrl('')
      lastSlideFpRef.current = null
      lastAutoVisionAtRef.current = 0
      lastSubmittedUtteranceRef.current = { text: '', at: 0 }
      setDelegatedSession(null)
      setSaveSuijiFeedback(null)
      setRepoAnalyzeStatus('')

      const freshSession = createSessionForProject(project)
      setActiveProjectId(project.id)
      setActiveSession(freshSession)
      sessionRef.current = freshSession
      // Enable slide-sync only once user starts rehearsing or toggles switch (keep default preference ready)
      setSlideSyncEnabled(false)
      setView('room')
    },
    [abortActiveTts, stopAutoListenSession],
  )

  const handleBackToHub = useCallback(() => {
    abortActiveTts()
    llmAbortRef.current?.abort()
    void stopAutoListenSession()
    setIsRehearsing(false)
    setSlideSyncEnabled(false)
    setVoiceError('')
    setView('hub')
  }, [abortActiveTts, stopAutoListenSession])

  const handleStartRehearsal = useCallback(async () => {
    setVoiceError('')
    setView('room')
    setIsRehearsing(true)
    isRehearsingRef.current = true
    const cur = sessionRef.current
    const proj = projectsRef.current.find((p) => p.id === cur.projectId)
    if (cur.mode === 'presentation' && proj?.slideSyncDefault) {
      setSlideSyncEnabled(true)
    }

    const willSpeakOpening = cur.turns.length === 0 || (autoSpeakRef.current && cur.turns.some((t) => t.role === 'coach'))
    // Launch Helper auto-listen in parallel so opening LLM question NEVER stalls on mic setup
    if (autoVoiceRef.current) {
      void startAutoListenSession({ pauseInitially: willSpeakOpening })
    }

    if (cur.turns.length === 0) {
      await requestCoachTurn(cur, true)
    } else {
      const lastCoach = [...cur.turns].reverse().find((t) => t.role === 'coach')
      if (lastCoach) {
        void speakCoachText(lastCoach.text)
      } else {
        await resumeAutoListenAfterAi()
      }
    }
  }, [requestCoachTurn, resumeAutoListenAfterAi, speakCoachText, startAutoListenSession])

  const submitUserAnswer = useCallback(
    async (rawText: string, durationSec?: number) => {
      const text = rawText.trim()
      if (!text || isScoringRef.current) return
      const now = Date.now()
      const prevSub = lastSubmittedUtteranceRef.current
      if (prevSub.text === text && now - prevSub.at < 800) {
        return
      }
      lastSubmittedUtteranceRef.current = { text, at: now }
      setVoiceError('')
      setIsRehearsing(true)
      isRehearsingRef.current = true
      abortActiveTts()
      if (autoVoiceRef.current && !headphoneBargeInRef.current) {
        await pauseAutoListenForAi()
      }

      const cur = sessionRef.current
      const activeSlide =
        cur.mode === 'presentation' ? cur.slides[activeSlideIndexRef.current] || null : null
      const metrics = analyzeSpeechTurn(text, durationSec ?? 0, cur.language)
      const userTurn: RehearsalTurn = {
        id: createId('turn'),
        role: 'user',
        text,
        timestamp: new Date().toISOString(),
        slideIndex: activeSlide?.index,
        slideTitle: activeSlide?.title,
        metrics,
        interrupted: interruptedNextTurnRef.current || undefined,
      }
      interruptedNextTurnRef.current = false

      const updatedTurns = [...cur.turns, userTurn]
      const updatedPoints = updateCoveredTalkingPoints(cur.talkingPoints, updatedTurns)
      const saved = commitSession({
        ...cur,
        turns: updatedTurns,
        talkingPoints: updatedPoints,
      })

      await requestCoachTurn(saved, false)
    },
    [abortActiveTts, commitSession, pauseAutoListenForAi, requestCoachTurn],
  )
  submitUserAnswerRef.current = submitUserAnswer

  // Voice recording handlers (Helper zero-TCC mic)
  const handleStartRecording = useCallback(async () => {
    if (isRecordingRef.current || isTranscribing) return
    setVoiceError('')
    abortActiveTts()
    const stt = window.DSHApp?.stt
    if (!stt?.recordStart) {
      setVoiceError('Helper 语音服务不可用，请使用下方文字输入作答或检查 APP 中心 Helper 状态。')
      return
    }
    try {
      const res = await stt.recordStart()
      if (res && res.ok === false) {
        setVoiceError(res.error || '无法开启 Helper 麦克风录音')
        return
      }
      recordStartedAtRef.current = Date.now()
      setIsRehearsing(true)
      setIsRecording(true)
    } catch (err) {
      setVoiceError(err instanceof Error ? err.message : '开启录音失败')
    }
  }, [abortActiveTts, isTranscribing])

  const handleStopRecordingAndSend = useCallback(async () => {
    if (!isRecordingRef.current) return
    const elapsed = Math.max(1, Math.round((Date.now() - recordStartedAtRef.current) / 1000))
    setIsRecording(false)
    setIsTranscribing(true)
    setVoiceError('')
    try {
      const lang = sessionRef.current.language === 'en' ? 'en' : 'zh'
      const res = await window.DSHApp?.stt?.recordStop?.({
        transcribe: true,
        language: lang,
      })
      const transcript = typeof res?.text === 'string' ? res.text.trim() : ''
      if (!transcript) {
        setVoiceError('未识别到清晰语音，请重试或直接文字输入。')
        return
      }
      await submitUserAnswer(transcript, elapsed)
    } catch (err) {
      setVoiceError(err instanceof Error ? err.message : '语音识别失败')
    } finally {
      setIsTranscribing(false)
    }
  }, [submitUserAnswer])

  const handleCancelRecording = useCallback(async () => {
    setIsRecording(false)
    try {
      await window.DSHApp?.stt?.recordCancel?.()
    } catch {
      // ignore
    }
  }, [])

  const handleInterruptAndSpeak = useCallback(() => {
    abortActiveTts()
    interruptedNextTurnRef.current = true
    if (autoVoiceRef.current) {
      userPausedAutoListenRef.current = false
      autoListenPausedBySystemRef.current = false
      if (autoListenActiveRef.current) {
        void window.DSHApp?.stt?.resumeAutoListen?.()
          .then(() => {
            setAutoListenState('listening')
          })
          .catch(() => {
            void startAutoListenSession()
          })
      } else {
        void startAutoListenSession()
      }
      return
    }
    void handleStartRecording()
  }, [abortActiveTts, handleStartRecording, startAutoListenSession])

  const handlePauseAutoListenByUser = useCallback(async () => {
    userPausedAutoListenRef.current = true
    setAutoListenState('paused')
    setRecordingSec(0)
    try {
      await window.DSHApp?.stt?.pauseAutoListen?.()
    } catch {
      // ignore
    }
  }, [])

  const handleResumeAutoListenByUser = useCallback(async () => {
    userPausedAutoListenRef.current = false
    autoListenPausedBySystemRef.current = false
    setVoiceError('')
    if (coachSpeakingRef.current) {
      abortActiveTts()
      interruptedNextTurnRef.current = true
    }
    if (!autoListenActiveRef.current) {
      await startAutoListenSession()
      return
    }
    try {
      await window.DSHApp?.stt?.resumeAutoListen?.()
      setAutoListenState('listening')
    } catch {
      await startAutoListenSession()
    }
  }, [abortActiveTts, startAutoListenSession])

  const handleToggleAutoListenPause = useCallback(() => {
    if (userPausedAutoListenRef.current || autoListenStateRef.current === 'paused') {
      void handleResumeAutoListenByUser()
    } else if (autoListenStateRef.current === 'error' || !autoListenActiveRef.current) {
      void startAutoListenSession()
    } else {
      void handlePauseAutoListenByUser()
    }
  }, [handlePauseAutoListenByUser, handleResumeAutoListenByUser, startAutoListenSession])

  const handleToggleAutoVoice = useCallback(
    (next: boolean) => {
      setAutoVoice(next)
      autoVoiceRef.current = next
      void window.DSHApp?.settings?.set?.('autoVoice', next).catch(() => {})
      if (!isRehearsingRef.current) return
      if (next) {
        if (isRecordingRef.current) {
          void handleCancelRecording()
        }
        void startAutoListenSession({ pauseInitially: coachSpeakingRef.current })
      } else {
        void stopAutoListenSession()
      }
    },
    [handleCancelRecording, startAutoListenSession, stopAutoListenSession],
  )

  const handleToggleHeadphoneBargeIn = useCallback(
    (next: boolean) => {
      setHeadphoneBargeIn(next)
      headphoneBargeInRef.current = next
      void window.DSHApp?.settings?.set?.('headphoneBargeIn', next).catch(() => {})
      if (isRehearsingRef.current && autoVoiceRef.current && autoListenActiveRef.current) {
        void startAutoListenSession({ pauseInitially: !next && coachSpeakingRef.current })
      }
    },
    [startAutoListenSession],
  )

  const handleChangeSilenceMs = useCallback(
    (ms: SilenceDurationMs) => {
      setSilenceMs(ms)
      silenceMsRef.current = ms
      void window.DSHApp?.settings?.set?.('silenceMs', String(ms)).catch(() => {})
      if (isRehearsingRef.current && autoVoiceRef.current && autoListenActiveRef.current) {
        void startAutoListenSession({
          pauseInitially: !headphoneBargeInRef.current && coachSpeakingRef.current,
        })
      }
    },
    [startAutoListenSession],
  )

  // CUA Live Keynote/PPT Slide Screen-Sync (returns concise summary for floating pill ack)
  const captureAndSyncSlide = useCallback(
    async (opts: { manual?: boolean; initial?: boolean } = {}): Promise<string | null> => {
      const manual = Boolean(opts.manual)
      const initial = Boolean(opts.initial)
      if (slideSyncBusyRef.current) return null
      const capApi = window.DSHApp?.capture
      if (!capApi?.screen) {
        if (manual) toast('当前环境暂不支持屏幕捕获', 'error')
        return null
      }
      slideSyncBusyRef.current = true
      setSlideSyncBusy(true)
      try {
        const cap = await capApi.screen({ mode: 'screen', maxDimension: 1440 })
        if (!cap?.ok || !cap.dataUrl) {
          if (manual && !cap?.cancelled) {
            toast(cap?.error || '未能捕获当前演示画面，请检查屏幕录制权限', 'error')
          }
          return null
        }

        const hadPrevFrame = lastSlideFpRef.current !== null
        const perceptualGrid = await computePerceptualGridFromDataUrl(cap.dataUrl)
        const diff = perceptualGrid
          ? comparePerceptualGrids(
              lastSlideFpRef.current?.kind === 'perceptual' ? lastSlideFpRef.current.data : null,
              perceptualGrid,
              0.14,
              14,
            )
          : detectSlideChange(
              lastSlideFpRef.current?.kind === 'bytes' ? lastSlideFpRef.current.data : null,
              cap.dataUrl,
              0.22,
            )
        setLastCaptureDataUrl(cap.dataUrl)
        if (!manual && !diff.changed) {
          return null
        }
        const nowMs = Date.now()
        if (!manual && !initial && nowMs - lastAutoVisionAtRef.current < AUTO_SLIDE_VISION_COOLDOWN_MS) {
          return null
        }
        lastSlideFpRef.current = {
          kind: perceptualGrid ? 'perceptual' : 'bytes',
          data: diff.fingerprint,
        }
        if (!manual) {
          lastAutoVisionAtRef.current = nowMs
        }

        const cur = sessionRef.current
        const isActualTransition = hadPrevFrame && diff.changed
        const nextNum =
          cur.slides.length > 0
            ? Math.min(cur.slides.length, activeSlideIndexRef.current + (isActualTransition && !manual ? 2 : 1))
            : 1
        const vision = await summarizeSlideFrameWithVision(cap.dataUrl, nextNum)

        setActiveSession((prev) => {
          const slides = [...prev.slides]
          if (slides.length === 0) {
            slides.push({
              index: 0,
              title: vision.title,
              bullets: vision.bullets,
              notes: '',
              targetSec: 60,
              spentSec: 0,
              capturedDataUrl: cap.dataUrl,
              visionSummary: vision.summary,
            })
            setActiveSlideIndex(0)
          } else {
            const lowerVision = `${vision.title} ${vision.summary}`.toLowerCase()
            const matchedIdx = slides.findIndex((s) =>
              s.title
                .toLowerCase()
                .split(/[\s：:，,、-]+/)
                .some((tok) => tok.length >= 2 && lowerVision.includes(tok)),
            )
            let targetIdx = activeSlideIndexRef.current
            if (matchedIdx >= 0) {
              targetIdx = matchedIdx
            } else if (isActualTransition && !manual && targetIdx < slides.length - 1) {
              targetIdx += 1
            } else if (
              isActualTransition &&
              !manual &&
              targetIdx === slides.length - 1 &&
              slides[targetIdx]?.capturedDataUrl
            ) {
              slides.push({
                index: slides.length,
                title: vision.title,
                bullets: vision.bullets,
                notes: '',
                targetSec: 60,
                spentSec: 0,
                capturedDataUrl: cap.dataUrl,
                visionSummary: vision.summary,
              })
              targetIdx = slides.length - 1
            }
            slides[targetIdx] = {
              ...slides[targetIdx]!,
              capturedDataUrl: cap.dataUrl,
              visionSummary: vision.summary,
            }
            setActiveSlideIndex(targetIdx)
          }
          return { ...prev, slides }
        })

        if (manual) {
          toast(`已同步画面：${vision.title}`, 'success')
        } else if (isActualTransition && !initial) {
          toast(`检测到翻页：${vision.title}`, 'info')
        }
        return `已同步《${vision.title}》· 建议追问：${vision.suggestedQuestion}`
      } finally {
        slideSyncBusyRef.current = false
        setSlideSyncBusy(false)
      }
    },
    [],
  )

  // Periodic CUA slide-sync watcher when enabled (guarded by perceptual pixel diff + 10s Vision cooldown)
  useEffect(() => {
    if (view !== 'room' || !slideSyncEnabled || activeSession.mode !== 'presentation') return
    void captureAndSyncSlide({ initial: true, manual: false })
    const interval = window.setInterval(() => {
      void captureAndSyncSlide({ manual: false })
    }, AUTO_SLIDE_POLL_MS)
    return () => window.clearInterval(interval)
  }, [view, slideSyncEnabled, activeSession.mode, captureAndSyncSlide])

  const handleAskAboutCurrentSlide = useCallback(async () => {
    const cur = sessionRef.current
    const slide = cur.slides[activeSlideIndexRef.current]
    if (!slide) {
      await handleStartRehearsal()
      return
    }
    setIsRehearsing(true)
    const promptNote = `（我刚刚切换到第 ${slide.index + 1} 页《${slide.title}》${
      slide.visionSummary ? `，画面内容：${slide.visionSummary}` : ''
    }，请针对这一页直接向我提问或挑刺）`
    await submitUserAnswer(promptNote, 8)
  }, [handleStartRehearsal, submitUserAnswer])

  // Finish rehearsal & generate structured GenUI 5-dim Scorecard
  const runScorecardEvaluation = useCallback(
    async (targetSession: RehearsalSessionRecord) => {
      const targetSessionId = targetSession.id
      setIsScoring(true)
      try {
        const scorecard = await evaluateRehearsalScorecard(targetSession)
        if (sessionRef.current.id !== targetSessionId) return
        const evalById = new Map(scorecard.turnEvaluations.map((e) => [e.turnId, e]))
        const enrichedTurns = targetSession.turns.map((t) => {
          const ev = evalById.get(t.id)
          if (!ev) return t
          return {
            ...t,
            coaching: {
              strengths: ev.strengths,
              gaps: ev.gaps,
              upgradedAnswer: ev.upgradedAnswer,
              score: ev.score,
            },
          }
        })
        commitSession({
          ...targetSession,
          turns: enrichedTurns,
          scorecard,
        })
        setView('scorecard')
        if (scorecard.fallbackUsed) {
          toast('AI 深度评分暂不可用，已展示基础估算，可点击重新生成', 'info')
        } else {
          toast(`复盘生成完成 · 综合评分 ${scorecard.overallScore} (${scorecard.grade})`, 'success')
        }
      } catch (err) {
        toast(err instanceof Error ? err.message : '生成复盘失败', 'error')
      } finally {
        setIsScoring(false)
      }
    },
    [commitSession],
  )

  const handleFinishAndScore = useCallback(async () => {
    abortActiveTts()
    llmAbortRef.current?.abort()
    await stopAutoListenSession()
    if (isRecordingRef.current) {
      await handleCancelRecording()
    }
    setIsRehearsing(false)
    isRehearsingRef.current = false
    setSlideSyncEnabled(false)
    const cur = sessionRef.current
    const hasUserTurns = cur.turns.some((t) => t.role === 'user')
    if (!hasUserTurns) {
      toast('尚未完成任何回答，已结束本场演练（至少作答 1 轮可生成五维评分卡）', 'info')
      return
    }
    await runScorecardEvaluation(cur)
  }, [abortActiveTts, handleCancelRecording, runScorecardEvaluation, stopAutoListenSession])

  // Standardized OCR-first document/slide parser (used by Wizard, EditMaterialModal, and Stage Drag-Drop)
  const parseRawDocument = useCallback(
    async (
      fileName: string,
      mode: RehearsalMode,
      input: {
        filePath?: string
        data?: Uint8Array | string
        loadFallbackBytes?: () => Promise<Uint8Array | string | null>
      },
    ): Promise<ParsedImportedDocument | null> => {
      const activeStrategy = resolveActiveStrategy(
        strategiesRef.current,
        sessionRef.current.strategyId,
        sessionRef.current.strictness,
      )
      setImportingFile(true)
      setImportStatus(
        isOcrSupportedDocument(fileName)
          ? `正在识别「${fileName}」（DeepSeek OCR 版面提取）…`
          : `正在解析「${fileName}」…`,
      )
      try {
        const parsed = await parseDocumentPreferringOcr({
          fileName,
          mode,
          defaultTargetSec: activeStrategy.targetSeconds,
          filePath: input.filePath,
          data: input.data,
          loadFallbackBytes: input.loadFallbackBytes,
          ocrApi: window.DSHApp?.ocr ?? null,
        })

        if (!parsed || !parsed.text.trim()) {
          if (isImageDocument(fileName)) {
            toast('未能识别该幻灯片图片中的文字，请确认 DeepSeek OCR 可用或尝试更清晰的图片', 'error')
          } else if (fileName.toLowerCase().endsWith('.pdf')) {
            toast('未能提取该 PDF 内容，请确认 DeepSeek OCR 可用或开启「桌面 PPT 实时跟页」', 'info')
          } else {
            toast(`未能从 ${fileName} 中提取有效正文`, 'error')
          }
          return null
        }

        const slides =
          parsed.slides && parsed.slides.length > 0
            ? parsed.slides
            : mode === 'presentation'
              ? parseSlideOutline(parsed.text, activeStrategy.targetSeconds)
              : undefined

        if (parsed.usedOcr) {
          toast(
            slides && slides.length > 0
              ? `已通过 DeepSeek OCR 解析 ${fileName}（共 ${slides.length} 页）`
              : `已通过 DeepSeek OCR 识别文档：${fileName}`,
            'success',
          )
        } else if (slides && slides.length > 0) {
          toast(`已解析 ${fileName}：共 ${slides.length} 页幻灯片`, 'success')
        } else {
          toast(`已加载材料：${fileName}`, 'success')
        }

        return { fileName, filePath: input.filePath, text: parsed.text, slides }
      } catch (err) {
        toast(err instanceof Error ? err.message : `解析 ${fileName} 失败`, 'error')
        return null
      } finally {
        setImportingFile(false)
        setImportStatus('')
      }
    },
    [],
  )

  const handlePickLocalDocument = useCallback(
    async (mode: RehearsalMode): Promise<ParsedImportedDocument | null> => {
      try {
        const isPres = mode === 'presentation'
        const picked = await window.DSHApp?.system?.pickFile?.({
          title: isPres
            ? '选择演示文稿、幻灯片图片或大纲 (.pptx / .pdf / .png / .jpg / .md)'
            : '选择简历、方案或图片文档 (.pdf / .docx / .png / .jpg / .md)',
          files: true,
          directories: false,
          allowedExtensions: isPres
            ? ['pptx', 'pdf', 'png', 'jpg', 'jpeg', 'webp', 'md', 'txt', 'markdown']
            : ['pdf', 'docx', 'png', 'jpg', 'jpeg', 'webp', 'md', 'txt', 'json', 'markdown'],
        })
        if (!picked || picked.canceled || !picked.paths[0]) return null
        const filePath = picked.paths[0]
        const fileName = filePath.split('/').pop() || '材料'

        // For OCR-supported documents (PDF/PPTX/DOCX/images), pass `filePath` directly to `DSHApp.ocr.recognize`
        // and lazily read local bytes ONLY if OCR falls back.
        if (isOcrSupportedDocument(fileName)) {
          return await parseRawDocument(fileName, mode, {
            filePath,
            loadFallbackBytes: async () => {
              const res = await window.DSHApp?.system?.readFile?.({
                path: filePath,
                encoding: 'base64',
              })
              return res?.ok ? res.content : null
            },
          })
        }

        const res = await window.DSHApp?.system?.readFile?.({
          path: filePath,
          encoding: 'utf8',
        })
        if (!res?.ok) {
          toast('无法读取所选文件', 'error')
          return null
        }
        return await parseRawDocument(res.name || fileName, mode, { filePath, data: res.content })
      } catch (err) {
        toast(err instanceof Error ? err.message : '读取文件失败', 'error')
        return null
      }
    },
    [parseRawDocument],
  )

  const handleParseDroppedFile = useCallback(
    async (file: File, mode: RehearsalMode): Promise<ParsedImportedDocument | null> => {
      if (isOcrSupportedDocument(file.name)) {
        const buf = await file.arrayBuffer()
        return await parseRawDocument(file.name, mode, { data: new Uint8Array(buf) })
      }
      const text = await file.text()
      return await parseRawDocument(file.name, mode, { data: text })
    },
    [parseRawDocument],
  )

  // Drop replacement file directly onto Rehearsal Room stage
  const handleDropFileOnStage = useCallback(
    async (file: File) => {
      const curMode = sessionRef.current.mode
      const parsed = await handleParseDroppedFile(file, curMode)
      if (!parsed) return
      const nextSlides =
        curMode === 'presentation' ? parsed.slides || parseSlideOutline(parsed.text) : []
      const nextPoints = extractTalkingPoints(parsed.text, nextSlides)

      setActiveSession((prev) => ({
        ...prev,
        materialTitle: parsed.fileName,
        materialText: parsed.text,
        slides: nextSlides,
        talkingPoints: nextPoints,
      }))
      setActiveSlideIndex(0)

      const curProj = projectsRef.current.find((p) => p.id === sessionRef.current.projectId)
      if (curProj) {
        commitProject({
          ...curProj,
          materialTitle: parsed.fileName,
          materialSource: 'file',
          materialText: parsed.text,
          slides: nextSlides,
          talkingPoints: nextPoints,
        })
      }
    },
    [commitProject, handleParseDroppedFile],
  )

  // Project CRUD handlers
  const handleCreateProject = useCallback(
    (draft: CreateProjectDraft) => {
      const created = createProjectFromDraft(draft)
      commitProject(created)
      setWizardOpen(false)
      enterProjectRoom(created)
      toast(`已创建演练项目「${created.title}」`, 'success')
    },
    [commitProject, enterProjectRoom],
  )

  const handleSaveEditedProject = useCallback(
    (updated: RehearsalProject) => {
      const points = extractTalkingPoints(updated.materialText, updated.slides)
      const normalized: RehearsalProject = {
        ...updated,
        talkingPoints: points,
      }
      commitProject(normalized)
      // Sync live session if editing the currently open project
      if (sessionRef.current.projectId === normalized.id) {
        setActiveSession((prev) => ({
          ...prev,
          title: normalized.title,
          role: normalized.role,
          stakeholder: normalized.stakeholder,
          strictness: normalized.strictness,
          strategyId: normalized.strategyId,
          language: normalized.language,
          materialTitle: normalized.materialTitle,
          materialFilePath: normalized.materialFilePath,
          materialText: normalized.materialText,
          projectPath: normalized.projectPath,
          projectGrillBrief: normalized.projectGrillBrief,
          slides:
            normalized.mode === 'presentation'
              ? normalized.slides.length > 0
                ? normalized.slides
                : parseSlideOutline(normalized.materialText)
              : [],
          talkingPoints: prev.turns.length > 0 && prev.talkingPoints.length > 0 ? prev.talkingPoints : points,
        }))
        setActiveSlideIndex(0)
      }
      toast(`已保存项目「${normalized.title}」`, 'success')
    },
    [commitProject],
  )

  const handleDeleteProject = useCallback(
    (projectId: string) => {
      setProjects((prev) => {
        const next = prev.filter((p) => p.id !== projectId)
        projectsRef.current = next
        void savePersistedProjects(next)
        return next
      })
      if (activeProjectId === projectId) {
        setActiveProjectId(null)
        if (view === 'room') setView('hub')
      }
      toast('已删除演练项目', 'info')
    },
    [activeProjectId, view],
  )

  const handleRestoreStarterDemos = useCallback(() => {
    const demos = cloneStarterDemoProjects()
    setProjects(demos)
    projectsRef.current = demos
    void savePersistedProjects(demos)
    toast('已恢复 3 个内置示例项目', 'success')
  }, [])

  // Editable Strategy handlers
  const activeStrategy = useMemo(
    () => resolveActiveStrategy(strategies, activeSession.strategyId, activeSession.strictness),
    [strategies, activeSession.strategyId, activeSession.strictness],
  )

  const handleSelectStrategy = useCallback(
    (id: string) => {
      const found = strategiesRef.current.find((s) => s.id === id)
      if (!found) return
      setActiveSession((prev) => ({
        ...prev,
        strategyId: found.id,
        strictness: found.baseLevel,
      }))
      const curProj = projectsRef.current.find((p) => p.id === sessionRef.current.projectId)
      if (curProj) {
        commitProject({
          ...curProj,
          strategyId: found.id,
          strictness: found.baseLevel,
        })
      }
    },
    [commitProject],
  )

  const handleSaveStrategy = useCallback((updated: RehearsalStrategy) => {
    setStrategies((prev) => {
      const next = upsertStrategy(prev, updated)
      strategiesRef.current = next
      void savePersistedStrategies(next)
      return next
    })
    setActiveSession((prev) =>
      prev.strategyId === updated.id || (!prev.strategyId && prev.strictness === updated.baseLevel)
        ? { ...prev, strategyId: updated.id, strictness: updated.baseLevel }
        : prev,
    )
    toast(`已保存策略「${updated.name}」`, 'success')
  }, [])

  const handleDeleteStrategy = useCallback((id: string) => {
    setStrategies((prev) => {
      const next = deleteStrategyById(prev, id)
      strategiesRef.current = next
      void savePersistedStrategies(next)
      return next
    })
    setActiveSession((prev) =>
      prev.strategyId === id ? { ...prev, strategyId: 'senior', strictness: 'senior' } : prev,
    )
    toast('已删除自定义策略', 'info')
  }, [])

  const handleResetStrategies = useCallback(() => {
    const defaults = cloneDefaultStrategies()
    setStrategies(defaults)
    strategiesRef.current = defaults
    void savePersistedStrategies(defaults)
    setActiveSession((prev) => ({ ...prev, strategyId: 'senior', strictness: 'senior' }))
    toast('已恢复默认策略配置', 'success')
  }, [])

  // Local project repo folder & Tier-2 Agent analysis
  const handlePickProjectFolder = useCallback(async (): Promise<string | null> => {
    try {
      const picked = await window.DSHApp?.system?.pickFile?.({
        title: '选择本地代码仓库目录',
        files: false,
        directories: true,
      })
      if (!picked || picked.canceled || !picked.paths[0]) return null
      return picked.paths[0]
    } catch (err) {
      toast(err instanceof Error ? err.message : '选择目录失败', 'error')
      return null
    }
  }, [])

  const handleRunRepoAgentAnalysis = useCallback(
    async (folderPath: string, roleLabel: string): Promise<string | null> => {
      if (!folderPath || repoAnalyzing) return null
      setRepoAnalyzing(true)
      setRepoAnalyzeStatus('正在启动隐藏 Agent 通读项目代码…')
      try {
        const brief = await analyzeProjectRepoWithAgent({
          projectPath: folderPath,
          role: roleLabel || '资深工程师',
          onStatus: (msg) => setRepoAnalyzeStatus(msg),
        })
        setActiveSession((prev) => ({
          ...prev,
          projectPath: folderPath,
          projectGrillBrief: brief,
        }))
        const curProj = projectsRef.current.find((p) => p.id === sessionRef.current.projectId)
        if (curProj) {
          commitProject({
            ...curProj,
            projectPath: folderPath,
            projectGrillBrief: brief,
          })
        }
        setRepoAnalyzeStatus('项目代码拷打题纲已提炼完成并注入面试官上下文')
        toast('Agent 已提炼项目拷打题纲', 'success')
        return brief
      } catch (err) {
        setRepoAnalyzeStatus('')
        toast(err instanceof Error ? err.message : '项目分析失败', 'error')
        return null
      } finally {
        setRepoAnalyzing(false)
      }
    },
    [commitProject, repoAnalyzing],
  )

  // Suiji save & DSH delegation
  const handleSaveToSuiji = useCallback(async () => {
    setSavingToSuiji(true)
    setSaveSuijiFeedback(null)
    try {
      const res = await saveReportToSuiji(sessionRef.current)
      commitSession({ ...sessionRef.current, savedToSuijiPath: res.path })
      const msg = `已保存至随记：${res.path}`
      setSaveSuijiFeedback({ tone: 'success', message: msg })
      toast(msg, 'success')
    } catch (err) {
      const msg = err instanceof Error ? err.message : '保存到随记失败，请确认「随记」已安装并开启跨应用调用权限'
      setSaveSuijiFeedback({ tone: 'error', message: `保存失败：${msg}` })
      toast(msg, 'error')
    } finally {
      setSavingToSuiji(false)
    }
  }, [commitSession])

  const handleDelegateToDsh = useCallback(async (): Promise<DshDelegatedSession | null> => {
    setDelegatingToDsh(true)
    try {
      const session = await delegateWeaknessTrainingToDsh(sessionRef.current)
      setDelegatedSession(session)
      commitSession({ ...sessionRef.current, delegatedSessionId: session.sessionId })
      toast('已交给 DSH 创建可见专项补强会话', 'success')
      return session
    } catch (err) {
      toast(err instanceof Error ? err.message : '委派 DSH 失败', 'error')
      return null
    } finally {
      setDelegatingToDsh(false)
    }
  }, [commitSession])

  const handleOpenFloatingHud = useCallback(async () => {
    try {
      await window.DSHApp?.floating?.open?.({
        entry: 'ui/floating.html',
        title: '实战演练提词与语音浮窗',
        width: 340,
        height: 156,
        mode: 'panel',
        alwaysOnTop: true,
        nonActivating: true,
      })
    } catch (err) {
      toast(err instanceof Error ? err.message : '无法打开悬浮提词窗', 'error')
    }
  }, [])

  // Register `startRehearsal` ui-rpc capability handler (100% contract-compatible)
  useEffect(() => {
    const caps = window.DSHApp?.capabilities
    if (!caps?.registerHandler) return
    return caps.registerHandler<
      {
        mode?: RehearsalMode
        title?: string
        role?: string
        strictness?: StrictnessLevel
        language?: RehearsalLanguage
        material?: string
        enableSlideSync?: boolean
        autoBegin?: boolean
      },
      { started: boolean; sessionId: string; mode: string; title: string; openingQuestion?: string }
    >('startRehearsal', async (input) => {
      const mode: RehearsalMode =
        input?.mode === 'presentation' || input?.mode === 'pitch' ? input.mode : 'interview'
      const starterFallback = cloneStarterDemoProjects().find((p) => p.mode === mode)!
      const materialText =
        typeof input?.material === 'string' && input.material.trim()
          ? input.material.trim()
          : starterFallback.materialText
      const proj = createProjectFromDraft({
        title:
          typeof input?.title === 'string' && input.title.trim()
            ? input.title.trim()
            : starterFallback.title.replace(/^示例：/, ''),
        mode,
        role: typeof input?.role === 'string' && input.role.trim() ? input.role.trim() : starterFallback.role,
        stakeholder:
          mode === 'pitch' && typeof input?.role === 'string' && input.role.trim()
            ? input.role.trim()
            : starterFallback.stakeholder,
        strictness:
          input?.strictness === 'friendly' || input?.strictness === 'pressure'
            ? input.strictness
            : 'senior',
        language:
          input?.language === 'en' || input?.language === 'bilingual' ? input.language : 'zh',
        materialText,
        materialSource: input?.material ? 'paste' : 'demo',
        slideSyncDefault: Boolean(input?.enableSlideSync),
      })
      commitProject(proj)
      setActiveProjectId(proj.id)
      const freshSession = createSessionForProject(proj)
      const saved = commitSession(freshSession)
      setView('room')
      setActiveSlideIndex(0)
      if (mode === 'presentation' && input?.enableSlideSync) {
        setSlideSyncEnabled(true)
      }
      let openingQuestion = ''
      if (input?.autoBegin !== false) {
        setIsRehearsing(true)
        isRehearsingRef.current = true
        if (autoVoiceRef.current) {
          void startAutoListenSession({ pauseInitially: true })
        }
        openingQuestion = await requestCoachTurn(saved, true)
      }
      return {
        started: true,
        sessionId: saved.id,
        mode: saved.mode,
        title: saved.title,
        openingQuestion,
      }
    })
  }, [commitProject, commitSession, requestCoachTurn, startAutoListenSession])

  // Compute subtle real-time micro-coach hint
  const microHint = useMemo(() => {
    const lastUser = [...activeSession.turns].reverse().find((t) => t.role === 'user')
    const curSlide = activeSession.slides[activeSlideIndex]
    return computeLiveMicroHint({
      recordingSec,
      lastTurnMetrics: lastUser?.metrics || null,
      slideSpentSec: curSlide?.spentSec,
      slideTargetSec: curSlide?.targetSec,
      mode: activeSession.mode,
    })
  }, [activeSession.turns, activeSession.slides, activeSession.mode, activeSlideIndex, recordingSec])

  // Broadcast live state to floating pill (`ui/floating.html`)
  useEffect(() => {
    const curSlide = activeSession.slides[activeSlideIndex]
    const lastCoach = [...activeSession.turns].reverse().find((t) => t.role === 'coach')
    publishFloatingSyncState({
      sessionId: activeSession.id,
      title: activeSession.title,
      mode: activeSession.mode,
      isRunning: isRehearsing,
      elapsedSec: activeSession.durationSec,
      slideIndex: activeSlideIndex,
      slideTotal: activeSession.slides.length,
      slideTitle: curSlide?.title || '',
      slideSpentSec: curSlide?.spentSec ?? 0,
      slideTargetSec: curSlide?.targetSec ?? 60,
      slideSyncEnabled,
      currentCue:
        streamingCoachText ||
        lastCoach?.text ||
        (autoVoice
          ? '自动聆听已就绪，直接开口说话或点击「同步画面」'
          : '点击「按住回答」或「同步画面」开始演练'),
      coachSpeaking,
      isRecording,
      isTranscribing: isTranscribing || autoListenState === 'transcribing',
      autoVoice,
      autoListenState,
      headphoneBargeIn,
      microHint,
      updatedAt: Date.now(),
    })
  }, [
    activeSession,
    activeSlideIndex,
    isRehearsing,
    slideSyncEnabled,
    streamingCoachText,
    coachSpeaking,
    isRecording,
    isTranscribing,
    autoVoice,
    autoListenState,
    headphoneBargeIn,
    microHint,
  ])

  // Listen for commands sent from the Floating Pill
  useEffect(() => {
    return subscribeFloatingCommands((cmd) => {
      if (cmd.type === 'rc:sync-slide') {
        const reqId = cmd.requestId
        if (reqId) {
          sendFloatingAck({
            requestId: reqId,
            type: 'rc:sync-slide',
            status: 'accepted',
            timestamp: Date.now(),
          })
        }
        void captureAndSyncSlide({ manual: true })
          .then((summary) => {
            if (reqId) {
              sendFloatingAck({
                requestId: reqId,
                type: 'rc:sync-slide',
                status: 'done',
                summary: summary || undefined,
                timestamp: Date.now(),
              })
            }
          })
          .catch(() => {
            if (reqId) {
              sendFloatingAck({
                requestId: reqId,
                type: 'rc:sync-slide',
                status: 'error',
                timestamp: Date.now(),
              })
            }
          })
      } else if (cmd.type === 'rc:interrupt') {
        handleInterruptAndSpeak()
      } else if (cmd.type === 'rc:pause-auto-listen') {
        void handlePauseAutoListenByUser()
      } else if (cmd.type === 'rc:resume-auto-listen') {
        void handleResumeAutoListenByUser()
      } else if (cmd.type === 'rc:voice-answer' && cmd.text) {
        void submitUserAnswer(cmd.text, cmd.durationSec)
      } else if (cmd.type === 'rc:next-slide') {
        setActiveSlideIndex((i) => Math.min(Math.max(0, sessionRef.current.slides.length - 1), i + 1))
      } else if (cmd.type === 'rc:focus-main') {
        void window.DSHApp?.window?.show?.().catch(() => {})
        void window.DSHApp?.window?.focus?.().catch(() => {})
      }
    })
  }, [
    captureAndSyncSlide,
    handleInterruptAndSpeak,
    handlePauseAutoListenByUser,
    handleResumeAutoListenByUser,
    submitUserAnswer,
  ])

  const handleDeleteSession = useCallback((sessionId: string) => {
    setSessions((prev) => {
      const next = prev.filter((s) => s.id !== sessionId)
      sessionsRef.current = next
      void savePersistedSessions(next)
      return next
    })
  }, [])

  const handleSelectHistorySession = useCallback(
    (record: RehearsalSessionRecord) => {
      abortActiveTts()
      void stopAutoListenSession()
      setIsRehearsing(false)
      setSlideSyncEnabled(false)
      setActiveSession(record)
      sessionRef.current = record
      if (record.projectId) setActiveProjectId(record.projectId)
      setActiveSlideIndex(0)
      setDelegatedSession(null)
      setSaveSuijiFeedback(null)
      setView(record.scorecard ? 'scorecard' : 'room')
    },
    [abortActiveTts, stopAutoListenSession],
  )

  const handleStartNewRoundOnCurrentProject = useCallback(() => {
    const proj =
      projectsRef.current.find((p) => p.id === (sessionRef.current.projectId || activeProjectId)) || null
    if (proj) {
      enterProjectRoom(proj)
    } else {
      handleBackToHub()
    }
  }, [activeProjectId, enterProjectRoom, handleBackToHub])

  const handleOpenEditForCurrentRoom = useCallback(() => {
    const proj =
      activeProject ||
      createProjectFromDraft({
        id: activeSession.projectId,
        title: activeSession.title,
        mode: activeSession.mode,
        role: activeSession.role,
        stakeholder: activeSession.stakeholder,
        strictness: activeSession.strictness,
        strategyId: activeSession.strategyId,
        language: activeSession.language,
        materialTitle: activeSession.materialTitle,
        materialFilePath: activeSession.materialFilePath,
        materialText: activeSession.materialText,
        slides: activeSession.slides,
        slideSyncDefault: slideSyncEnabled,
        projectPath: activeSession.projectPath,
        projectGrillBrief: activeSession.projectGrillBrief,
      })
    setEditingProject(proj)
  }, [activeProject, activeSession, slideSyncEnabled])

  const meaningfulSessions = useMemo(
    () => sessions.filter((s) => Boolean(s.scorecard) || s.turns.some((t) => t.role === 'user')),
    [sessions],
  )

  return (
    <div className="rc-app dui-root">
      {view === 'hub' ? (
        <ProjectHubView
          showBrand={showBrand}
          projects={projects}
          sessions={meaningfulSessions}
          onEnterProject={enterProjectRoom}
          onOpenNewProjectWizard={() => setWizardOpen(true)}
          onEditProject={(proj) => setEditingProject(proj)}
          onDeleteProject={handleDeleteProject}
          onRestoreStarterDemos={handleRestoreStarterDemos}
          onOpenHistory={() => setHistoryOpen(true)}
          onOpenScorecardSession={handleSelectHistorySession}
        />
      ) : view === 'scorecard' ? (
        <ScorecardView
          session={activeSession}
          onBackToRoom={() => setView('room')}
          onBackToHub={handleBackToHub}
          onStartNewRound={handleStartNewRoundOnCurrentProject}
          onSaveToSuiji={handleSaveToSuiji}
          savingToSuiji={savingToSuiji}
          saveSuijiFeedback={saveSuijiFeedback}
          onDelegateToDsh={handleDelegateToDsh}
          delegatingToDsh={delegatingToDsh}
          delegatedSession={delegatedSession}
          onRegenerateScorecard={() => runScorecardEvaluation(sessionRef.current)}
          isScoring={isScoring}
        />
      ) : (
        <>
          {/* View 2: Unified 44px Topbar for Focused Rehearsal Room */}
          <AppTopbar
            left={
              <>
                <UiButton
                  variant="ghost"
                  size="sm"
                  icon={<ArrowLeftIcon size={14} />}
                  onClick={handleBackToHub}
                >
                  返回项目
                </UiButton>
                <span className="rc-topbar-sep" aria-hidden="true">/</span>
              </>
            }
            title={activeSession.title}
            badge={
              <UiBadge tone="neutral" size="sm" icon={<RoomScenarioIcon mode={activeSession.mode} />}>
                {MODE_META[activeSession.mode].label}
              </UiBadge>
            }
            right={
              <>
                {activeSession.scorecard && (
                  <UiButton
                    variant="secondary"
                    size="sm"
                    onClick={() => setView('scorecard')}
                  >
                    <span className="dsh-num">评分卡 ({activeSession.scorecard.overallScore})</span>
                  </UiButton>
                )}
                <UiButton
                  variant="ghost"
                  size="sm"
                  icon={<EditPenIcon size={13} />}
                  onClick={handleOpenEditForCurrentRoom}
                >
                  编辑材料
                </UiButton>
                <UiButton
                  variant="ghost"
                  size="sm"
                  icon={<HistoryClockIcon size={14} />}
                  onClick={() => setHistoryOpen(true)}
                >
                  <span className="dsh-num">
                    复盘历史{meaningfulSessions.length > 0 ? ` (${meaningfulSessions.length})` : ''}
                  </span>
                </UiButton>
              </>
            }
          />

          {/* Calm 2-Pane Split Layout */}
          <main className="rc-workspace">
            <section className="rc-left-pane" aria-label="演练材料与幻灯片舞台">
              <MaterialStage
                mode={activeSession.mode}
                role={activeSession.role}
                stakeholder={activeSession.stakeholder}
                language={activeSession.language}
                activeStrategy={activeStrategy}
                materialTitle={activeSession.materialTitle}
                materialFilePath={activeSession.materialFilePath}
                materialText={activeSession.materialText}
                projectPath={activeSession.projectPath || ''}
                projectGrillBrief={activeSession.projectGrillBrief || ''}
                repoAnalyzing={repoAnalyzing}
                repoAnalyzeStatus={repoAnalyzeStatus}
                importStatus={importStatus}
                onRunRepoAgentAnalysis={() => {
                  if (activeSession.projectPath) {
                    void handleRunRepoAgentAnalysis(activeSession.projectPath, activeSession.role)
                  }
                }}
                onDropLocalFile={(file) => void handleDropFileOnStage(file)}
                onOpenEditMaterial={handleOpenEditForCurrentRoom}
                slides={activeSession.slides}
                activeSlideIndex={activeSlideIndex}
                onSelectSlide={setActiveSlideIndex}
                slideSyncEnabled={slideSyncEnabled}
                onToggleSlideSync={() => setSlideSyncEnabled((v) => !v)}
                slideSyncBusy={slideSyncBusy}
                onManualSyncSlide={() => void captureAndSyncSlide({ manual: true })}
                lastCaptureDataUrl={lastCaptureDataUrl}
                talkingPoints={activeSession.talkingPoints}
                onToggleTalkingPoint={(id) =>
                  setActiveSession((p) => ({
                    ...p,
                    talkingPoints: p.talkingPoints.map((tp) =>
                      tp.id === id ? { ...tp, covered: !tp.covered } : tp,
                    ),
                  }))
                }
                onAddTalkingPoint={(text) =>
                  setActiveSession((p) => ({
                    ...p,
                    talkingPoints: [
                      ...p.talkingPoints,
                      { id: createId('tp'), text, covered: false } satisfies TalkingPointItem,
                    ],
                  }))
                }
                onAskAboutCurrentSlide={() => void handleAskAboutCurrentSlide()}
              />
            </section>

            <ResizablePanel
              side="right"
              storageKey="rehearsal-coach.coach-panel-width.v2"
              defaultWidth={416}
              minWidth={296}
              maxWidth={680}
              minSiblingWidth={320}
              className="rc-right-resizable"
              handleLabel="调整 AI 演练教练面板宽度（双击重置）"
            >
              <VoiceCoachPanel
                mode={activeSession.mode}
                turns={activeSession.turns}
                streamingCoachText={streamingCoachText}
                isThinking={isThinking}
                isRehearsing={isRehearsing}
                elapsedSec={activeSession.durationSec}
                autoVoice={autoVoice}
                onToggleAutoVoice={handleToggleAutoVoice}
                headphoneBargeIn={headphoneBargeIn}
                onToggleHeadphoneBargeIn={handleToggleHeadphoneBargeIn}
                silenceMs={silenceMs}
                onChangeSilenceMs={handleChangeSilenceMs}
                autoListenState={autoListenState}
                onToggleAutoListenPause={handleToggleAutoListenPause}
                onRetryAutoListen={() => void startAutoListenSession()}
                isRecording={isRecording}
                isTranscribing={isTranscribing}
                recordingSec={recordingSec}
                audioLevels={audioLevels}
                coachSpeaking={coachSpeaking}
                autoSpeak={autoSpeak}
                onToggleAutoSpeak={(next) => {
                  setAutoSpeak(next)
                  if (!next) abortActiveTts()
                }}
                ttsRate={ttsRate}
                onChangeTtsRate={setTtsRate}
                strategies={strategies}
                activeStrategy={activeStrategy}
                onSelectStrategy={handleSelectStrategy}
                onOpenStrategyEditor={() => setStrategyModalOpen(true)}
                onOpenFloatingHud={() => void handleOpenFloatingHud()}
                microHint={microHint}
                voiceError={voiceError}
                onStartRehearsal={() => void handleStartRehearsal()}
                onStartRecording={() => void handleStartRecording()}
                onStopRecordingAndSend={() => void handleStopRecordingAndSend()}
                onCancelRecording={() => void handleCancelRecording()}
                onInterruptAndSpeak={handleInterruptAndSpeak}
                onSendTextAnswer={(text) => void submitUserAnswer(text)}
                onFinishAndScore={() => void handleFinishAndScore()}
                isScoring={isScoring}
              />
            </ResizablePanel>
          </main>
        </>
      )}

      {/* Guided 2-Step New Project Wizard Modal */}
      <NewProjectWizardModal
        open={wizardOpen}
        defaultScenario={defaultScenario}
        importingFile={importingFile}
        importStatus={importStatus}
        onClose={() => setWizardOpen(false)}
        onPickLocalDocument={handlePickLocalDocument}
        onParseDroppedFile={handleParseDroppedFile}
        onPickProjectFolder={handlePickProjectFolder}
        onSearchSuijiNotes={searchSuijiNotes}
        onCreateProject={handleCreateProject}
      />

      {/* Clean Edit Material & Project Settings Modal */}
      <EditMaterialModal
        open={Boolean(editingProject)}
        project={editingProject}
        strategies={strategies}
        importingFile={importingFile}
        importStatus={importStatus}
        repoAnalyzing={repoAnalyzing}
        repoAnalyzeStatus={repoAnalyzeStatus}
        onClose={() => setEditingProject(null)}
        onOpenStrategyEditor={() => setStrategyModalOpen(true)}
        onPickLocalDocument={handlePickLocalDocument}
        onPickProjectFolder={handlePickProjectFolder}
        onRunRepoAgentAnalysis={handleRunRepoAgentAnalysis}
        onSearchSuijiNotes={searchSuijiNotes}
        onSaveProject={handleSaveEditedProject}
      />

      <HistoryDrawer
        open={historyOpen}
        sessions={meaningfulSessions}
        activeSessionId={activeSession.id}
        onClose={() => setHistoryOpen(false)}
        onSelectSession={handleSelectHistorySession}
        onDeleteSession={handleDeleteSession}
      />

      <StrategyEditorModal
        open={strategyModalOpen}
        strategies={strategies}
        activeStrategyId={activeStrategy.id}
        onClose={() => setStrategyModalOpen(false)}
        onSaveStrategy={handleSaveStrategy}
        onDeleteStrategy={handleDeleteStrategy}
        onResetDefaults={handleResetStrategies}
        onSelectStrategy={handleSelectStrategy}
      />
    </div>
  )
}

initNativeShellInsets()
initThemeSync()
const mountEl = document.getElementById('app')
if (mountEl) {
  createRoot(mountEl).render(<RehearsalCoachApp />)
}
