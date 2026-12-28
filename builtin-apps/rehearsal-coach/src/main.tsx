/**
 * 实战演练 (`rehearsal-coach` v1.0.0) — Main Workspace Entry (`ui/index.html` -> `ui/dist/main.js`).
 *
 * Apple / Craft / Linear studio layout:
 *   - Single slim 44px topbar with integrated flat segmented mode switcher (模拟面试 | PPT 彩排 | 汇报 / 谈判)
 *   - Two calm hairline-separated studio panes (Left Material/Slide Stage + Right ResizablePanel Live Voice Coach)
 *   - Clean editorial Post-Session Scorecard (GenUI 5-dim radar + pacing + flat turn-by-turn upgrade diffs)
 *   - Full real capabilities: Helper STT waveform, DSH TTS instant-interrupt, CUA live Keynote/PPT slide sync,
 *     Tier-2 hidden `ptc` Agent repo grill, 随记 search/save, DSH delegation, `startRehearsal` ui-rpc.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ResizablePanel } from '@deepseek-ai/dsh-app-ui'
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
  type SuijiNoteSearchItem,
} from './coach-engine.ts'
import { HistoryDrawer } from './components/HistoryDrawer.tsx'
import { MaterialStage } from './components/MaterialStage.tsx'
import { ScorecardView } from './components/ScorecardView.tsx'
import { StrategyEditorModal } from './components/StrategyEditorModal.tsx'
import { VoiceCoachPanel } from './components/VoiceCoachPanel.tsx'
import type { DshDelegatedSession } from './env.d.ts'
import {
  BriefcaseIcon,
  FloatingPillIcon,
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
  loadPersistedSessions,
  loadPersistedStrategies,
  publishFloatingSyncState,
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
  RehearsalSessionRecord,
  RehearsalStrategy,
  RehearsalTurn,
  StrictnessLevel,
  TalkingPointItem,
  TtsRate,
} from './types.ts'

const WAVE_BAR_COUNT = 18

const DEFAULT_OUTLINE_BY_MODE: Record<RehearsalMode, { title: string; material: string }> = {
  interview: {
    title: '高级工程架构模拟面试',
    material: [
      '# 核心经历摘要',
      '- 主导核心工作台前端与本地 Bridge 通信重构，将首屏加载耗时降低 48%，弱网断线重连成功率提升至 99.7%。',
      '- 设计多源插件权限隔离机制（headless 子进程沙箱 + ui-rpc 唤醒），保障跨应用调用零阻塞与可控审计。',
      '- 负责高并发流式 AI 响应队列调度，在 20 并发下将 P95 延迟稳定控制在 1.4s 内。',
    ].join('\n'),
  },
  presentation: {
    title: 'Q3 产品架构升级 Keynote 彩排',
    material: [
      '## 第1页：现状痛点与演进目标 (45s)',
      '- 传统孤立工具频繁切换上下文，知识沉淀与执行割裂',
      '- 目标：打造桌面原生、语音+视觉驱动的一体化工作台',
      '备注：开场 15 秒用真实卡顿场景抓住听众注意力',
      '---',
      '## 第2页：核心技术架构与性能收益 (60s)',
      '- 两层 AI 分流：无状态直连毫秒级响应，复杂任务交由隐藏 Agent',
      '- 单一 Helper 常驻承载语音与屏幕捕获，零重复授权打扰',
      '备注：重点讲清楚为什么不用一套 Agent 跑所有任务',
      '---',
      '## 第3页：落地路线图与风险对冲 (50s)',
      '- 4 周完成 4 个旗舰场景交付与全量自动化验收',
      '- 关键风险：跨应用权限边界与低延迟语音打断体验',
    ].join('\n'),
  },
  pitch: {
    title: '年度重点项目立项评审汇报',
    material: [
      '# 提案背景与核心诉求',
      '- 申请 3 人·月研发预算，落地 AI 辅助研发与演示自动化平台。',
      '- 预期收益：研发方案评审准备耗时减少 45%，跨团队知识复用率提升 2 倍。',
      '- 风险与兜底：分两阶段灰度上线，第 4 周可验证首批真实团队留存指标。',
    ].join('\n'),
  },
}

function createId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`
}

function createFreshSession(mode: RehearsalMode = 'interview'): RehearsalSessionRecord {
  const preset = DEFAULT_OUTLINE_BY_MODE[mode]
  const slides = mode === 'presentation' ? parseSlideOutline(preset.material) : []
  const talkingPoints = extractTalkingPoints(preset.material, slides)
  const now = new Date().toISOString()
  return {
    id: createId('rc'),
    title: preset.title,
    mode,
    role: mode === 'interview' ? '前端架构' : '',
    strictness: 'senior',
    language: 'zh',
    stakeholder: mode === 'pitch' ? '技术评审委员会' : '资深面试官',
    materialTitle: mode === 'presentation' ? '示例演讲大纲' : mode === 'interview' ? '示例简历摘要' : '示例立项背景',
    materialText: preset.material,
    slides,
    talkingPoints,
    turns: [],
    durationSec: 0,
    createdAt: now,
    updatedAt: now,
    scorecard: null,
  }
}

function applyTheme(theme: 'light' | 'dark'): void {
  document.documentElement.dataset.theme = theme
  document.documentElement.style.colorScheme = theme
}

function initNativeShellInsets(): void {
  try {
    const meta = window.dshNative?.meta
    if (meta?.isNativeShell) {
      document.documentElement.dataset.shell = meta.titleBarStyle || 'hiddenInset'
      document.documentElement.dataset.quickEdit = meta.quickEditEnabled === false ? '0' : '1'
      if (typeof meta.titleBarHeight === 'number' && meta.titleBarHeight > 0) {
        document.documentElement.style.setProperty('--dsh-titlebar-height', `${meta.titleBarHeight}px`)
      }
    }
  } catch {
    // ignore
  }
}

function initThemeSync(): void {
  try {
    const qTheme = new URLSearchParams(window.location.search).get('theme')
    if (qTheme === 'dark' || qTheme === 'light') {
      applyTheme(qTheme)
    } else if (typeof window.matchMedia === 'function') {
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
  window.addEventListener('message', (ev: MessageEvent) => {
    const data = ev.data as { type?: string; theme?: string } | null
    if (data && data.type === 'dsh-theme' && (data.theme === 'dark' || data.theme === 'light')) {
      applyTheme(data.theme)
    }
  })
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

function RehearsalCoachApp() {
  const [sessions, setSessions] = useState<RehearsalSessionRecord[]>([])
  const [strategies, setStrategies] = useState<RehearsalStrategy[]>(() => cloneDefaultStrategies())
  const [strategyModalOpen, setStrategyModalOpen] = useState(false)
  const [importingFile, setImportingFile] = useState(false)
  const [activeSession, setActiveSession] = useState<RehearsalSessionRecord>(() => createFreshSession('interview'))
  const [view, setView] = useState<'studio' | 'scorecard'>('studio')
  const [historyOpen, setHistoryOpen] = useState(false)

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

  // Persist helper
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

  // Initial load: sessions + persisted editable strategies + standalone shell insets
  useEffect(() => {
    initNativeShellInsets()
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

  const speakCoachText = useCallback(async (text: string) => {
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
  }, [abortActiveTts])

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

  const handleStartRehearsal = useCallback(async () => {
    setVoiceError('')
    setView('studio')
    setIsRehearsing(true)
    const cur = sessionRef.current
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

  // CUA Live Keynote/PPT Slide Screen-Sync (stable callback via slideSyncBusyRef to avoid effect re-trigger loops)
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

  // Periodic CUA slide-sync watcher when enabled (single initial silent sync + 4.5s diff-gated poll)
  useEffect(() => {
    if (!slideSyncEnabled || activeSession.mode !== 'presentation') return
    void captureAndSyncSlide({ initial: true, manual: false })
    const interval = window.setInterval(() => {
      void captureAndSyncSlide({ manual: false })
    }, 4500)
    return () => window.clearInterval(interval)
  }, [slideSyncEnabled, activeSession.mode, captureAndSyncSlide])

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

  // Mode switching
  const handleModeChange = useCallback((nextMode: RehearsalMode) => {
    if (nextMode === sessionRef.current.mode) {
      setView('studio')
      return
    }
    abortActiveTts()
    setSlideSyncEnabled(false)
    setActiveSlideIndex(0)
    setLastCaptureDataUrl('')
    lastSlideFpRef.current = null
    setView('studio')
    const cur = sessionRef.current
    if (cur.turns.length === 0) {
      setActiveSession(createFreshSession(nextMode))
    } else {
      const slides = nextMode === 'presentation' ? parseSlideOutline(cur.materialText) : []
      setActiveSession({ ...cur, mode: nextMode, slides })
    }
  }, [abortActiveTts])

  const handleMaterialTextChange = useCallback((text: string, nextTitle?: string) => {
    setActiveSession((prev) => {
      const slides = prev.mode === 'presentation' ? parseSlideOutline(text) : prev.slides
      const points = extractTalkingPoints(text, slides)
      return {
        ...prev,
        materialText: text,
        materialTitle: nextTitle ?? prev.materialTitle,
        slides,
        talkingPoints: prev.talkingPoints.length > 0 && prev.turns.length > 0 ? prev.talkingPoints : points,
      }
    })
  }, [])

  const importBinaryOrTextDocument = useCallback(
    async (fileName: string, data: Uint8Array | string) => {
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
          const points = extractTalkingPoints(parsed.markdown, parsed.slides)
          setActiveSession((prev) => ({
            ...prev,
            mode: 'presentation',
            materialTitle: fileName,
            materialText: parsed.markdown,
            slides: parsed.slides,
            talkingPoints: points,
          }))
          setActiveSlideIndex(0)
          toast(`已解析 ${fileName}：共 ${parsed.slides.length} 页幻灯片`, 'success')
          return
        }

        if (lower.endsWith('.docx')) {
          const bytes = typeof data === 'string' ? base64ToUint8Array(data) : data
          const text = await parseDocxBytes(bytes)
          if (!text.trim()) {
            toast('未能从该 Word 文档中提取到正文', 'error')
            return
          }
          handleMaterialTextChange(text, fileName)
          toast(`已导入 Word 文档：${fileName}`, 'success')
          return
        }

        if (lower.endsWith('.pdf')) {
          const bytes = typeof data === 'string' ? base64ToUint8Array(data) : data
          const text = await parsePdfBytes(bytes)
          if (!text.trim()) {
            toast('该 PDF 可能为纯图片扫描件，建议直接开启「自动跟随 Keynote / PPT 翻页」或导出为 .pptx / .md', 'info')
            return
          }
          handleMaterialTextChange(text, fileName)
          toast(`已导入 PDF 文档：${fileName}`, 'success')
          return
        }

        const text =
          typeof data === 'string' ? data : new TextDecoder('utf-8', { fatal: false }).decode(data)
        handleMaterialTextChange(text, fileName)
        toast(`已加载材料：${fileName}`, 'success')
      } catch (err) {
        toast(err instanceof Error ? err.message : `解析 ${fileName} 失败`, 'error')
      } finally {
        setImportingFile(false)
      }
    },
    [handleMaterialTextChange],
  )

  // Load local .pptx / .pdf / .docx / .md / .txt file
  const handlePickLocalFile = useCallback(async () => {
    try {
      const isPres = sessionRef.current.mode === 'presentation'
      const picked = await window.DSHApp?.system?.pickFile?.({
        title: isPres ? '选择演示文稿或演讲大纲 (.pptx / .pdf / .md / .txt)' : '选择简历、JD 或参考材料 (.pdf / .docx / .md / .txt)',
        files: true,
        directories: false,
        allowedExtensions: isPres
          ? ['pptx', 'pdf', 'md', 'txt', 'markdown']
          : ['pdf', 'docx', 'md', 'txt', 'json', 'markdown'],
      })
      if (!picked || picked.canceled || !picked.paths[0]) return
      const filePath = picked.paths[0]
      const isBinary = /\.(?:pptx|docx|pdf)$/i.test(filePath)
      const res = await window.DSHApp?.system?.readFile?.({
        path: filePath,
        encoding: isBinary ? 'base64' : 'utf8',
      })
      if (!res?.ok) {
        toast('无法读取所选文件', 'error')
        return
      }
      await importBinaryOrTextDocument(res.name || filePath.split('/').pop() || '材料', res.content)
    } catch (err) {
      toast(err instanceof Error ? err.message : '读取文件失败', 'error')
    }
  }, [importBinaryOrTextDocument])

  const handleDropLocalFile = useCallback(
    async (file: File) => {
      const isBinary = /\.(?:pptx|docx|pdf)$/i.test(file.name)
      if (isBinary) {
        const buf = await file.arrayBuffer()
        await importBinaryOrTextDocument(file.name, new Uint8Array(buf))
      } else {
        const text = await file.text()
        await importBinaryOrTextDocument(file.name, text)
      }
    },
    [importBinaryOrTextDocument],
  )

  // Editable Strategy handlers
  const activeStrategy = useMemo(
    () => resolveActiveStrategy(strategies, activeSession.strategyId, activeSession.strictness),
    [strategies, activeSession.strategyId, activeSession.strictness],
  )

  const handleSelectStrategy = useCallback((id: string) => {
    const found = strategiesRef.current.find((s) => s.id === id)
    if (!found) return
    setActiveSession((prev) => ({
      ...prev,
      strategyId: found.id,
      strictness: found.baseLevel,
    }))
  }, [])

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

  // Pick local project repo folder & optional Tier-2 Agent analysis
  const handlePickProjectFolder = useCallback(async () => {
    try {
      const picked = await window.DSHApp?.system?.pickFile?.({
        title: '选择本地代码仓库目录',
        files: false,
        directories: true,
      })
      if (!picked || picked.canceled || !picked.paths[0]) return
      const folder = picked.paths[0]
      setActiveSession((prev) => ({ ...prev, projectPath: folder }))
      toast(`已绑定项目目录：${folder.split('/').pop()}`, 'success')
    } catch (err) {
      toast(err instanceof Error ? err.message : '选择目录失败', 'error')
    }
  }, [])

  const handleRunRepoAgentAnalysis = useCallback(async () => {
    const projectPath = sessionRef.current.projectPath
    if (!projectPath || repoAnalyzing) return
    setRepoAnalyzing(true)
    setRepoAnalyzeStatus('正在启动隐藏 Agent 通读项目代码…')
    try {
      const brief = await analyzeProjectRepoWithAgent({
        projectPath,
        role: sessionRef.current.role || '资深工程师',
        onStatus: (msg) => setRepoAnalyzeStatus(msg),
      })
      setActiveSession((prev) => ({
        ...prev,
        projectGrillBrief: brief,
        talkingPoints:
          prev.talkingPoints.length > 0
            ? prev.talkingPoints
            : extractTalkingPoints(brief),
      }))
      setRepoAnalyzeStatus('项目代码拷打题纲已提炼完成并注入面试官上下文')
      toast('Agent 已提炼项目拷打题纲', 'success')
    } catch (err) {
      setRepoAnalyzeStatus('')
      toast(err instanceof Error ? err.message : '项目分析失败', 'error')
    } finally {
      setRepoAnalyzing(false)
    }
  }, [repoAnalyzing])

  // Suiji integration
  const handleImportSuijiNote = useCallback(
    (note: SuijiNoteSearchItem) => {
      const combined = `# ${note.title}\n${note.snippet || ''}`
      handleMaterialTextChange(combined, `随记：${note.title}`)
      toast(`已从随记导入《${note.title}》`, 'success')
    },
    [handleMaterialTextChange],
  )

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

  // Register `startRehearsal` ui-rpc capability handler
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
      const fresh = createFreshSession(mode)
      const materialText = typeof input?.material === 'string' && input.material.trim() ? input.material.trim() : fresh.materialText
      const slides = mode === 'presentation' ? parseSlideOutline(materialText) : []
      const configured: RehearsalSessionRecord = {
        ...fresh,
        title: typeof input?.title === 'string' && input.title.trim() ? input.title.trim() : fresh.title,
        role: typeof input?.role === 'string' && input.role.trim() ? input.role.trim() : fresh.role,
        stakeholder: mode === 'pitch' && typeof input?.role === 'string' && input.role.trim() ? input.role.trim() : fresh.stakeholder,
        strictness:
          input?.strictness === 'friendly' || input?.strictness === 'pressure'
            ? input.strictness
            : 'senior',
        language:
          input?.language === 'en' || input?.language === 'bilingual' ? input.language : 'zh',
        materialText,
        slides,
        talkingPoints: extractTalkingPoints(materialText, slides),
      }
      const saved = commitSession(configured)
      setView('studio')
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
  }, [commitSession, requestCoachTurn])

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

  const handleSelectHistorySession = useCallback((record: RehearsalSessionRecord) => {
    abortActiveTts()
    setIsRehearsing(false)
    setSlideSyncEnabled(false)
    setActiveSession(record)
    setActiveSlideIndex(0)
    setDelegatedSession(null)
    setSaveSuijiFeedback(null)
    setView(record.scorecard ? 'scorecard' : 'studio')
  }, [abortActiveTts])

  const handleStartNewSession = useCallback(() => {
    abortActiveTts()
    setIsRehearsing(false)
    setSlideSyncEnabled(false)
    setActiveSlideIndex(0)
    setLastCaptureDataUrl('')
    setDelegatedSession(null)
    setSaveSuijiFeedback(null)
    setActiveSession(createFreshSession(sessionRef.current.mode))
    setView('studio')
  }, [abortActiveTts])

  return (
    <div className="rc-app">
      {/* Slim 44px Unified Topbar with Flat Mode Switcher */}
      <header className="rc-topbar">
        <div className="rc-topbar-left">
          <span className="rc-brand-title">实战演练</span>
          <span className="rc-topbar-sep" aria-hidden="true">/</span>
          <input
            type="text"
            className="rc-title-inline-edit"
            value={activeSession.title}
            onChange={(e) => setActiveSession((p) => ({ ...p, title: e.target.value }))}
            aria-label="演练主题"
            placeholder="输入本次演练主题…"
          />
        </div>

        <nav className="rc-mode-tabs" role="tablist" aria-label="演练场景">
          <button
            type="button"
            role="tab"
            aria-selected={activeSession.mode === 'interview' && view === 'studio'}
            className={`rc-mode-tab ${activeSession.mode === 'interview' ? 'is-active' : ''}`}
            onClick={() => handleModeChange('interview')}
          >
            <BriefcaseIcon size={13} />
            <span>模拟面试</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeSession.mode === 'presentation' && view === 'studio'}
            className={`rc-mode-tab ${activeSession.mode === 'presentation' ? 'is-active' : ''}`}
            onClick={() => handleModeChange('presentation')}
          >
            <PresentationIcon size={13} />
            <span>PPT 彩排</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeSession.mode === 'pitch' && view === 'studio'}
            className={`rc-mode-tab ${activeSession.mode === 'pitch' ? 'is-active' : ''}`}
            onClick={() => handleModeChange('pitch')}
          >
            <PitchIcon size={13} />
            <span>汇报 / 谈判</span>
          </button>
        </nav>

        <div className="rc-topbar-right">
          {activeSession.scorecard && view === 'studio' && (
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
            onClick={() => void handleOpenFloatingHud()}
            title="打开 340×156 悬浮提词窗 (Alt+Shift+R)"
          >
            <FloatingPillIcon size={14} />
            <span>悬浮提词</span>
          </button>
          <button
            type="button"
            className="rc-btn rc-btn-sm rc-btn-ghost"
            onClick={() => setHistoryOpen(true)}
            title="演练历史与评分趋势"
          >
            <HistoryClockIcon size={14} />
            <span className="dsh-num">历史{sessions.length > 0 ? ` (${sessions.length})` : ''}</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      {view === 'scorecard' ? (
        <ScorecardView
          session={activeSession}
          onBackToStudio={() => setView('studio')}
          onStartNewSession={handleStartNewSession}
          onSaveToSuiji={handleSaveToSuiji}
          savingToSuiji={savingToSuiji}
          saveSuijiFeedback={saveSuijiFeedback}
          onDelegateToDsh={handleDelegateToDsh}
          delegatingToDsh={delegatingToDsh}
          delegatedSession={delegatedSession}
        />
      ) : (
        <main className="rc-workspace">
          <section className="rc-left-pane" aria-label="演练材料与幻灯片舞台">
            <MaterialStage
              mode={activeSession.mode}
              role={activeSession.role}
              onRoleChange={(r) => setActiveSession((p) => ({ ...p, role: r }))}
              strategies={strategies}
              activeStrategy={activeStrategy}
              onSelectStrategy={handleSelectStrategy}
              onOpenStrategyEditor={() => setStrategyModalOpen(true)}
              language={activeSession.language}
              onLanguageChange={(l) => setActiveSession((p) => ({ ...p, language: l }))}
              stakeholder={activeSession.stakeholder}
              onStakeholderChange={(s) => setActiveSession((p) => ({ ...p, stakeholder: s }))}
              materialTitle={activeSession.materialTitle}
              materialText={activeSession.materialText}
              onMaterialTextChange={handleMaterialTextChange}
              projectPath={activeSession.projectPath || ''}
              onClearProjectFolder={() =>
                setActiveSession((p) => ({ ...p, projectPath: undefined, projectGrillBrief: undefined }))
              }
              projectGrillBrief={activeSession.projectGrillBrief || ''}
              repoAnalyzing={repoAnalyzing}
              repoAnalyzeStatus={repoAnalyzeStatus}
              importingFile={importingFile}
              onPickLocalFile={() => void handlePickLocalFile()}
              onDropLocalFile={(file) => void handleDropLocalFile(file)}
              onPickProjectFolder={() => void handlePickProjectFolder()}
              onRunRepoAgentAnalysis={() => void handleRunRepoAgentAnalysis()}
              onSearchSuijiNotes={searchSuijiNotes}
              onImportSuijiNote={handleImportSuijiNote}
              slides={activeSession.slides}
              activeSlideIndex={activeSlideIndex}
              onSelectSlide={setActiveSlideIndex}
              slideSyncEnabled={slideSyncEnabled}
              onToggleSlideSync={() => setSlideSyncEnabled((v) => !v)}
              slideSyncBusy={slideSyncBusy}
              onManualSyncSlide={() => void captureAndSyncSlide({ manual: true })}
              lastCaptureDataUrl={lastCaptureDataUrl}
              onOpenFloatingHud={() => void handleOpenFloatingHud()}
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
              isRehearsing={isRehearsing}
              onStartRehearsal={() => void handleStartRehearsal()}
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
            handleLabel="调整实时语音教练面板宽度"
          >
            <VoiceCoachPanel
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
      )}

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
