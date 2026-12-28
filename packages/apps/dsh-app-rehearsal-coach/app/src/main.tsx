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
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ResizablePanel, initUnifiedTopbar, readUnifiedTopbarState } from '@deepseek-ai/dsh-app-ui'
import {
  analyzeSpeechTurn,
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
  base64ToUint8Array,
  parseDocxBytes,
  parsePdfBytes,
  parsePptxBytes,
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
  loadPersistedProjects,
  loadPersistedSessions,
  loadPersistedStrategies,
  publishFloatingSyncState,
  savePersistedProjects,
  savePersistedSessions,
  savePersistedStrategies,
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
  RehearsalLanguage,
  RehearsalMode,
  RehearsalProject,
  RehearsalSessionRecord,
  RehearsalStrategy,
  RehearsalTurn,
  StrictnessLevel,
  TalkingPointItem,
  TtsRate,
} from './types.ts'

const WAVE_BAR_COUNT = 18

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

  // Live rehearsal state
  const [isRehearsing, setIsRehearsing] = useState(false)
  const [isThinking, setIsThinking] = useState(false)
  const [streamingCoachText, setStreamingCoachText] = useState('')
  const [isScoring, setIsScoring] = useState(false)

  // Voice & TTS state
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

  const ttsAbortRef = useRef<AbortController | null>(null)
  const llmAbortRef = useRef<AbortController | null>(null)
  const recordStartedAtRef = useRef<number>(0)
  const interruptedNextTurnRef = useRef(false)
  const lastSlideFpRef = useRef<number[] | null>(null)
  const slideSyncBusyRef = useRef(false)
  const isRecordingRef = useRef(isRecording)
  isRecordingRef.current = isRecording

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
    setSessions((prev) => {
      const next = upsertSessionList(prev, stamped)
      sessionsRef.current = next
      void savePersistedSessions(next)
      return next
    })
    return stamped
  }, [])

  // Initial load: projects (auto-seeding 3 starter demos on first launch), sessions, strategies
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

  // Poll Helper microphone audio level during recording
  useEffect(() => {
    if (!isRecording) {
      setAudioLevels(new Array<number>(WAVE_BAR_COUNT).fill(0.14))
      setRecordingSec(0)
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
    setCoachSpeaking(false)
  }, [])

  const speakCoachText = useCallback(
    async (text: string) => {
      if (!autoSpeakRef.current || !text.trim()) return
      const tts = window.DSHApp?.tts
      if (!tts?.speak) return

      abortActiveTts()
      const controller = new AbortController()
      ttsAbortRef.current = controller
      setCoachSpeaking(true)
      try {
        await tts.speak(text, {
          rate: ttsRateRef.current,
          signal: controller.signal,
        })
      } catch {
        // Aborted or remote TTS temporarily unavailable; text transcript remains visible
      } finally {
        if (ttsAbortRef.current === controller) {
          ttsAbortRef.current = null
          setCoachSpeaking(false)
        }
      }
    },
    [abortActiveTts],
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
        setStreamingCoachText('')
        setIsThinking(false)
        if ((err as { name?: string })?.name !== 'AbortError') {
          setVoiceError(err instanceof Error ? err.message : 'AI 教练响应失败')
        }
        return ''
      }
    },
    [commitSession, speakCoachText],
  )

  // Enter a Project into Focused Rehearsal Room
  const enterProjectRoom = useCallback(
    (project: RehearsalProject) => {
      abortActiveTts()
      llmAbortRef.current?.abort()
      setIsRehearsing(false)
      setIsThinking(false)
      setStreamingCoachText('')
      setVoiceError('')
      setActiveSlideIndex(0)
      setLastCaptureDataUrl('')
      lastSlideFpRef.current = null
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
    [abortActiveTts],
  )

  const handleBackToHub = useCallback(() => {
    abortActiveTts()
    llmAbortRef.current?.abort()
    setIsRehearsing(false)
    setSlideSyncEnabled(false)
    setVoiceError('')
    setView('hub')
  }, [abortActiveTts])

  const handleStartRehearsal = useCallback(async () => {
    setVoiceError('')
    setView('room')
    setIsRehearsing(true)
    const cur = sessionRef.current
    const proj = projectsRef.current.find((p) => p.id === cur.projectId)
    if (cur.mode === 'presentation' && proj?.slideSyncDefault) {
      setSlideSyncEnabled(true)
    }
    if (cur.turns.length === 0) {
      await requestCoachTurn(cur, true)
    } else {
      const lastCoach = [...cur.turns].reverse().find((t) => t.role === 'coach')
      if (lastCoach) void speakCoachText(lastCoach.text)
    }
  }, [requestCoachTurn, speakCoachText])

  const submitUserAnswer = useCallback(
    async (rawText: string, durationSec?: number) => {
      const text = rawText.trim()
      if (!text) return
      setVoiceError('')
      setIsRehearsing(true)
      abortActiveTts()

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
    [abortActiveTts, commitSession, requestCoachTurn],
  )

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
    void handleStartRecording()
  }, [abortActiveTts, handleStartRecording])

  // CUA Live Keynote/PPT Slide Screen-Sync
  const captureAndSyncSlide = useCallback(async (opts: { manual?: boolean; initial?: boolean } = {}) => {
    const manual = Boolean(opts.manual)
    const initial = Boolean(opts.initial)
    if (slideSyncBusyRef.current) return
    const capApi = window.DSHApp?.capture
    if (!capApi?.screen) {
      if (manual) toast('当前环境暂不支持屏幕捕获', 'error')
      return
    }
    slideSyncBusyRef.current = true
    setSlideSyncBusy(true)
    try {
      const cap = await capApi.screen({ mode: 'screen', maxDimension: 1440 })
      if (!cap?.ok || !cap.dataUrl) {
        if (manual && !cap?.cancelled) {
          toast(cap?.error || '未能捕获当前演示画面，请检查屏幕录制权限', 'error')
        }
        return
      }

      const hadPrevFrame = lastSlideFpRef.current !== null
      const diff = detectSlideChange(lastSlideFpRef.current, cap.dataUrl, 0.2)
      setLastCaptureDataUrl(cap.dataUrl)
      if (!manual && !diff.changed) {
        return
      }
      lastSlideFpRef.current = diff.fingerprint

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
    } finally {
      slideSyncBusyRef.current = false
      setSlideSyncBusy(false)
    }
  }, [])

  // Periodic CUA slide-sync watcher when enabled
  useEffect(() => {
    if (view !== 'room' || !slideSyncEnabled || activeSession.mode !== 'presentation') return
    void captureAndSyncSlide({ initial: true, manual: false })
    const interval = window.setInterval(() => {
      void captureAndSyncSlide({ manual: false })
    }, 4500)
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
  const handleFinishAndScore = useCallback(async () => {
    abortActiveTts()
    llmAbortRef.current?.abort()
    if (isRecordingRef.current) {
      await handleCancelRecording()
    }
    setIsRehearsing(false)
    setSlideSyncEnabled(false)
    setIsScoring(true)
    try {
      const cur = sessionRef.current
      const scorecard = await evaluateRehearsalScorecard(cur)
      const evalById = new Map(scorecard.turnEvaluations.map((e) => [e.turnId, e]))
      const enrichedTurns = cur.turns.map((t) => {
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
        ...cur,
        turns: enrichedTurns,
        scorecard,
      })
      setView('scorecard')
      toast(`复盘生成完成 · 综合评分 ${scorecard.overallScore} (${scorecard.grade})`, 'success')
    } catch (err) {
      toast(err instanceof Error ? err.message : '生成复盘失败', 'error')
    } finally {
      setIsScoring(false)
    }
  }, [abortActiveTts, commitSession, handleCancelRecording])

  // Shared binary/text document parser (used by Wizard, EditMaterialModal, and Stage Drag-Drop)
  const parseRawDocument = useCallback(
    async (fileName: string, data: Uint8Array | string, mode: RehearsalMode): Promise<ParsedImportedDocument | null> => {
      const lower = fileName.toLowerCase()
      const activeStrategy = resolveActiveStrategy(
        strategiesRef.current,
        sessionRef.current.strategyId,
        sessionRef.current.strictness,
      )
      setImportingFile(true)
      try {
        if (lower.endsWith('.pptx')) {
          const bytes = typeof data === 'string' ? base64ToUint8Array(data) : data
          const parsed = await parsePptxBytes(bytes, activeStrategy.targetSeconds)
          toast(`已解析 ${fileName}：共 ${parsed.slides.length} 页幻灯片`, 'success')
          return { fileName, text: parsed.markdown, slides: parsed.slides }
        }

        if (lower.endsWith('.docx')) {
          const bytes = typeof data === 'string' ? base64ToUint8Array(data) : data
          const text = await parseDocxBytes(bytes)
          if (!text.trim()) {
            toast('未能从该 Word 文档中提取到正文', 'error')
            return null
          }
          toast(`已导入 Word 文档：${fileName}`, 'success')
          return { fileName, text }
        }

        if (lower.endsWith('.pdf')) {
          const bytes = typeof data === 'string' ? base64ToUint8Array(data) : data
          const text = await parsePdfBytes(bytes)
          if (!text.trim()) {
            toast('该 PDF 可能为纯图片扫描件，建议开启「桌面 PPT 实时跟页」或导入 .pptx / .md', 'info')
            return null
          }
          toast(`已导入 PDF 文档：${fileName}`, 'success')
          return {
            fileName,
            text,
            slides: mode === 'presentation' ? parseSlideOutline(text) : undefined,
          }
        }

        const text =
          typeof data === 'string' ? data : new TextDecoder('utf-8', { fatal: false }).decode(data)
        toast(`已加载材料：${fileName}`, 'success')
        return {
          fileName,
          text,
          slides: mode === 'presentation' ? parseSlideOutline(text) : undefined,
        }
      } catch (err) {
        toast(err instanceof Error ? err.message : `解析 ${fileName} 失败`, 'error')
        return null
      } finally {
        setImportingFile(false)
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
            ? '选择演示文稿或演讲大纲 (.pptx / .pdf / .md / .txt)'
            : '选择简历、方案或参考材料 (.pdf / .docx / .md / .txt)',
          files: true,
          directories: false,
          allowedExtensions: isPres
            ? ['pptx', 'pdf', 'md', 'txt', 'markdown']
            : ['pdf', 'docx', 'md', 'txt', 'json', 'markdown'],
        })
        if (!picked || picked.canceled || !picked.paths[0]) return null
        const filePath = picked.paths[0]
        const isBinary = /\.(?:pptx|docx|pdf)$/i.test(filePath)
        const res = await window.DSHApp?.system?.readFile?.({
          path: filePath,
          encoding: isBinary ? 'base64' : 'utf8',
        })
        if (!res?.ok) {
          toast('无法读取所选文件', 'error')
          return null
        }
        return await parseRawDocument(res.name || filePath.split('/').pop() || '材料', res.content, mode)
      } catch (err) {
        toast(err instanceof Error ? err.message : '读取文件失败', 'error')
        return null
      }
    },
    [parseRawDocument],
  )

  const handleParseDroppedFile = useCallback(
    async (file: File, mode: RehearsalMode): Promise<ParsedImportedDocument | null> => {
      const isBinary = /\.(?:pptx|docx|pdf)$/i.test(file.name)
      if (isBinary) {
        const buf = await file.arrayBuffer()
        return await parseRawDocument(file.name, new Uint8Array(buf), mode)
      }
      const text = await file.text()
      return await parseRawDocument(file.name, text, mode)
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
  }, [commitProject, commitSession, requestCoachTurn])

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
      currentCue: streamingCoachText || lastCoach?.text || '点击「按住回答」或「同步画面」开始演练',
      coachSpeaking,
      isRecording,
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
    microHint,
  ])

  // Listen for commands sent from the Floating Pill
  useEffect(() => {
    return subscribeFloatingCommands((cmd) => {
      if (cmd.type === 'rc:sync-slide') {
        void captureAndSyncSlide({ manual: true })
      } else if (cmd.type === 'rc:interrupt') {
        abortActiveTts()
      } else if (cmd.type === 'rc:voice-answer' && cmd.text) {
        void submitUserAnswer(cmd.text, cmd.durationSec)
      } else if (cmd.type === 'rc:next-slide') {
        setActiveSlideIndex((i) => Math.min(Math.max(0, sessionRef.current.slides.length - 1), i + 1))
      } else if (cmd.type === 'rc:focus-main') {
        void window.DSHApp?.window?.show?.().catch(() => {})
        void window.DSHApp?.window?.focus?.().catch(() => {})
      }
    })
  }, [abortActiveTts, captureAndSyncSlide, submitUserAnswer])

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
    [abortActiveTts],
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
        materialText: activeSession.materialText,
        slides: activeSession.slides,
        slideSyncDefault: slideSyncEnabled,
        projectPath: activeSession.projectPath,
        projectGrillBrief: activeSession.projectGrillBrief,
      })
    setEditingProject(proj)
  }, [activeProject, activeSession, slideSyncEnabled])

  return (
    <div className="rc-app">
      {view === 'hub' ? (
        <ProjectHubView
          showBrand={showBrand}
          projects={projects}
          sessions={sessions}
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
        />
      ) : (
        <>
          {/* View 2: Clean Single 44px Unified Topbar for Focused Rehearsal Room */}
          <header className="rc-topbar">
            <div className="rc-topbar-left">
              <button
                type="button"
                className="rc-btn rc-btn-sm rc-btn-ghost"
                onClick={handleBackToHub}
              >
                <ArrowLeftIcon size={14} />
                <span>返回项目</span>
              </button>
              <span className="rc-topbar-sep" aria-hidden="true">/</span>
              <span className="rc-room-title" title={activeSession.title}>
                {activeSession.title}
              </span>
              <span className="rc-scenario-badge rc-scenario-badge-sm">
                <RoomScenarioIcon mode={activeSession.mode} />
                <span>{MODE_META[activeSession.mode].label}</span>
              </span>
            </div>

            <div className="rc-topbar-right">
              {activeSession.scorecard && (
                <button
                  type="button"
                  className="rc-btn rc-btn-sm rc-btn-accent-soft"
                  onClick={() => setView('scorecard')}
                >
                  评分卡 ({activeSession.scorecard.overallScore})
                </button>
              )}
              <button
                type="button"
                className="rc-btn rc-btn-sm rc-btn-ghost"
                onClick={handleOpenEditForCurrentRoom}
              >
                <EditPenIcon size={13} />
                <span>编辑材料</span>
              </button>
              <button
                type="button"
                className="rc-btn rc-btn-sm rc-btn-ghost"
                onClick={() => setHistoryOpen(true)}
              >
                <HistoryClockIcon size={14} />
                <span className="dsh-num">
                  复盘历史{sessions.length > 0 ? ` (${sessions.length})` : ''}
                </span>
              </button>
            </div>
          </header>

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
                materialText={activeSession.materialText}
                projectPath={activeSession.projectPath || ''}
                projectGrillBrief={activeSession.projectGrillBrief || ''}
                repoAnalyzing={repoAnalyzing}
                repoAnalyzeStatus={repoAnalyzeStatus}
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
              defaultWidth={436}
              minWidth={340}
              maxWidth={680}
              className="rc-right-resizable"
              handleLabel="调整 AI 演练教练面板宽度"
            >
              <VoiceCoachPanel
                mode={activeSession.mode}
                turns={activeSession.turns}
                streamingCoachText={streamingCoachText}
                isThinking={isThinking}
                isRehearsing={isRehearsing}
                elapsedSec={activeSession.durationSec}
                isRecording={isRecording}
                isTranscribing={isTranscribing}
                recordingSec={recordingSec}
                audioLevels={audioLevels}
                coachSpeaking={coachSpeaking}
                autoSpeak={autoSpeak}
                onToggleAutoSpeak={() => {
                  setAutoSpeak((v) => {
                    if (v) abortActiveTts()
                    return !v
                  })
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
        importingFile={importingFile}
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
        sessions={sessions}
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
