/**
 * Right Pane of Focused Rehearsal Room: AI Coach (`VoiceCoachPanel`).
 *
 * Hands-free continuous VAD auto-listen coaching experience:
 *   - Clean header: `AI 演练教练` + live timer when active + ONE compact settings popover icon
 *     (housing Auto-Listen toggle, Headphone Barge-In toggle, Silence auto-send duration `UiSelect`,
 *     TTS auto-speak/speed, coach strategy selector, and floating teleprompter toggle)
 *   - Calm editorial transcript stream
 *   - Bottom dock:
 *     - When idle: single primary CTA (`开始演练`)
 *     - When active in Auto-Listen mode (`autoVoice: true`): calm live state indicator + live
 *       level waveform + compact Mute/Pause toggle + Interrupt CTA (during AI TTS) + Finish & Score
 *     - When active in Manual mode (`autoVoice: false`): classic Spacebar / click-to-talk controls
 *     - Always includes quiet ghost-border-free text fallback input
 */
import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  UiButton,
  UiEmptyState,
  UiSegmented,
  UiSelect,
  UiSwitch,
  type UiSelectOption,
} from 'dsh-app-center-ui'
import { formatSecondsMmSs, splitFillerHighlights } from '../analytics.ts'
import {
  ChartRadarIcon,
  FloatingPillIcon,
  InterruptBoltIcon,
  MicIcon,
  MicOffIcon,
  PauseIcon,
  PlayIcon,
  RefreshIcon,
  SendIcon,
  SlidersIcon,
  StopCircleIcon,
} from '../icons.tsx'
import type {
  AutoListenVisualState,
  RehearsalMode,
  RehearsalStrategy,
  RehearsalTurn,
  SilenceDurationMs,
  TtsRate,
} from '../types.ts'

const TTS_RATES: TtsRate[] = [0.9, 1.0, 1.15, 1.3]

const SILENCE_OPTIONS: readonly UiSelectOption[] = [
  { value: '1000', label: '1.0 秒（快节奏）' },
  { value: '1500', label: '1.5 秒（推荐）' },
  { value: '2200', label: '2.2 秒（从容思考）' },
]

export interface VoiceCoachPanelProps {
  mode: RehearsalMode
  turns: RehearsalTurn[]
  streamingCoachText: string
  isThinking: boolean
  isRehearsing: boolean
  elapsedSec: number
  // Auto-listen VAD props
  autoVoice: boolean
  onToggleAutoVoice: (next: boolean) => void
  headphoneBargeIn: boolean
  onToggleHeadphoneBargeIn: (next: boolean) => void
  silenceMs: SilenceDurationMs
  onChangeSilenceMs: (ms: SilenceDurationMs) => void
  autoListenState: AutoListenVisualState
  onToggleAutoListenPause: () => void
  onRetryAutoListen: () => void
  // Manual fallback / shared voice props
  isRecording: boolean
  isTranscribing: boolean
  recordingSec: number
  audioLevels: number[]
  coachSpeaking: boolean
  autoSpeak: boolean
  onToggleAutoSpeak: (next: boolean) => void
  ttsRate: TtsRate
  onChangeTtsRate: (rate: TtsRate) => void
  strategies: RehearsalStrategy[]
  activeStrategy: RehearsalStrategy
  onSelectStrategy: (id: string) => void
  onOpenStrategyEditor: () => void
  onOpenFloatingHud: () => void
  microHint: string
  voiceError: string
  onStartRehearsal: () => void
  onStartRecording: () => void
  onStopRecordingAndSend: () => void
  onCancelRecording: () => void
  onInterruptAndSpeak: () => void
  onSendTextAnswer: (text: string) => void
  onFinishAndScore: () => void
  isScoring: boolean
}

export function VoiceCoachPanel(props: VoiceCoachPanelProps) {
  const {
    mode,
    turns,
    streamingCoachText,
    isThinking,
    isRehearsing,
    elapsedSec,
    autoVoice,
    onToggleAutoVoice,
    headphoneBargeIn,
    onToggleHeadphoneBargeIn,
    silenceMs,
    onChangeSilenceMs,
    autoListenState,
    onToggleAutoListenPause,
    onRetryAutoListen,
    isRecording,
    isTranscribing,
    recordingSec,
    audioLevels,
    coachSpeaking,
    autoSpeak,
    onToggleAutoSpeak,
    ttsRate,
    onChangeTtsRate,
    strategies,
    activeStrategy,
    onSelectStrategy,
    onOpenStrategyEditor,
    onOpenFloatingHud,
    microHint,
    voiceError,
    onStartRehearsal,
    onStartRecording,
    onStopRecordingAndSend,
    onCancelRecording,
    onInterruptAndSpeak,
    onSendTextAnswer,
    onFinishAndScore,
    isScoring,
  } = props

  const [draftText, setDraftText] = useState('')
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [settingsPos, setSettingsPos] = useState<{
    top: number
    left: number
    maxHeight: number
  } | null>(null)
  const feedRef = useRef<HTMLDivElement | null>(null)
  const settingsRef = useRef<HTMLDivElement | null>(null)
  const settingsPopoverRef = useRef<HTMLDivElement | null>(null)
  const spaceHoldActiveRef = useRef(false)

  useEffect(() => {
    const el = feedRef.current
    if (!el) return
    el.scrollTop = el.scrollHeight
  }, [turns.length, streamingCoachText, isThinking])

  // Viewport-clamped fixed positioning + outside-click / Esc handling for portaled Settings Popover
  useEffect(() => {
    if (!settingsOpen) {
      setSettingsPos(null)
      return undefined
    }
    const updatePos = () => {
      const rect = settingsRef.current?.getBoundingClientRect()
      if (!rect) return
      const margin = 8
      const topSafe = 52
      const popW = Math.min(288, window.innerWidth - margin * 2)
      const left = Math.max(margin, Math.min(rect.right - popW, window.innerWidth - popW - margin))
      const top = Math.max(topSafe, Math.round(rect.bottom + 6))
      const maxHeight = Math.max(160, Math.round(window.innerHeight - top - 10))
      setSettingsPos({ top, left: Math.round(left), maxHeight })
    }
    updatePos()
    const onDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return
      if (settingsRef.current?.contains(target)) return
      if (settingsPopoverRef.current?.contains(target)) return
      // Keep popover open when interacting with portaled UiSelect menu inside it
      if (target.closest('.dui-ui-select-menu')) return
      setSettingsOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSettingsOpen(false)
    }
    window.addEventListener('resize', updatePos)
    window.addEventListener('scroll', updatePos, true)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('resize', updatePos)
      window.removeEventListener('scroll', updatePos, true)
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [settingsOpen])

  // Spacebar shortcut:
  //   - Auto-voice mode: Space interrupts AI TTS immediately & resumes listening (or toggles pause/resume when idle)
  //   - Manual mode: Space hold-to-speak (keyDown starts / interrupts, keyUp stops & sends)
  useEffect(() => {
    const isEditableTarget = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) return false
      const tag = target.tagName
      return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code !== 'Space' || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return
      if (isEditableTarget(e.target)) return
      if (!isRehearsing || isScoring) return
      e.preventDefault()

      if (autoVoice) {
        if (coachSpeaking) {
          onInterruptAndSpeak()
        } else if (autoListenState !== 'transcribing') {
          onToggleAutoListenPause()
        }
        return
      }

      if (isTranscribing) return
      spaceHoldActiveRef.current = true
      if (coachSpeaking) {
        onInterruptAndSpeak()
      } else if (!isRecording) {
        onStartRecording()
      }
    }

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code !== 'Space' || !spaceHoldActiveRef.current) return
      e.preventDefault()
      spaceHoldActiveRef.current = false
      if (!autoVoice && isRecording) {
        onStopRecordingAndSend()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [
    autoVoice,
    autoListenState,
    isRehearsing,
    isRecording,
    isTranscribing,
    isScoring,
    coachSpeaking,
    onStartRecording,
    onStopRecordingAndSend,
    onInterruptAndSpeak,
    onToggleAutoListenPause,
  ])

  const userTurnCount = turns.filter((t) => t.role === 'user').length
  const latestUserMetrics = [...turns].reverse().find((t) => t.role === 'user')?.metrics || null
  const isIdle = !isRehearsing && turns.length === 0

  const handleSubmitDraft = (e: React.FormEvent) => {
    e.preventDefault()
    const clean = draftText.trim()
    if (!clean || isThinking) return
    setDraftText('')
    onSendTextAnswer(clean)
  }

  const idleDescription =
    mode === 'presentation'
      ? 'AI 将结合左侧每页讲稿与桌面画面听你演讲，随时模拟现场观众追问并记录每页用时。'
      : mode === 'interview'
        ? 'AI 将基于左侧简历与岗位要求扮演面试官逐轮深挖，支持自动语音识别与随时插话抢答。'
        : 'AI 将扮演评审或客户方针对左侧方案发起实战质询，演后自动生成五维评分卡。'

  // Calm live status copy for auto-listen mode
  const isAutoSpeaking = autoVoice && autoListenState === 'speaking'
  const isAutoTranscribing = autoVoice && (autoListenState === 'transcribing' || isTranscribing)
  const isAutoPaused = autoVoice && autoListenState === 'paused'
  const isAutoError = autoVoice && autoListenState === 'error'
  const isAutoListening = autoVoice && autoListenState === 'listening' && !coachSpeaking && !isThinking

  const autoStatusInfo = (() => {
    if (coachSpeaking) {
      return {
        tone: 'speaking-ai' as const,
        label: headphoneBargeIn
          ? 'AI 回答中（耳机模式 · 开口即可打断）'
          : 'AI 回答中（按空格可打断）',
      }
    }
    if (isThinking) {
      return { tone: 'thinking' as const, label: 'AI 教练正在组织追问…' }
    }
    if (isAutoSpeaking) {
      return {
        tone: 'speaking-user' as const,
        label: `正在聆听你的回答… ${recordingSec > 0 ? formatSecondsMmSs(recordingSec) : ''}`.trim(),
      }
    }
    if (isAutoTranscribing) {
      return { tone: 'transcribing' as const, label: '正在识别语音…' }
    }
    if (isAutoPaused) {
      return { tone: 'paused' as const, label: '已静音暂停 · 按空格或点击恢复聆听' }
    }
    if (isAutoError) {
      return { tone: 'error' as const, label: '自动语音监听异常 · 可重试或改用手动/文字输入' }
    }
    return { tone: 'listening' as const, label: '自动聆听中 · 直接开口即可' }
  })()

  const showWaveform = isAutoSpeaking || isAutoListening || isRecording || coachSpeaking

  return (
    <div className="rc-coach-panel">
      {/* Clean Header: Title + Live Timer + ONE Compact Settings Popover */}
      <div className="rc-coach-head">
        <div className="rc-coach-head-left">
          <span
            className={`rc-live-dot ${
              isAutoSpeaking || isRecording
                ? 'is-rec'
                : isRehearsing
                  ? 'is-live'
                  : ''
            }`}
          />
          <span className="rc-coach-title">AI 演练教练</span>
          {(isRehearsing || elapsedSec > 0) && (
            <span className="rc-timer-text dsh-num">{formatSecondsMmSs(elapsedSec)}</span>
          )}
        </div>

        <div className="rc-coach-head-right" ref={settingsRef}>
          <button
            type="button"
            className={`rc-icon-btn ${settingsOpen ? 'is-active' : ''}`}
            onClick={() => setSettingsOpen((v) => !v)}
            aria-haspopup="dialog"
            aria-expanded={settingsOpen}
            aria-label="语音与悬浮提词设置"
            title="自动语音监听、耳机打断、朗读语速与悬浮提词窗"
          >
            <SlidersIcon size={15} />
          </button>

          {settingsOpen &&
            settingsPos &&
            typeof document !== 'undefined' &&
            createPortal(
              <div
                ref={settingsPopoverRef}
                className="rc-popover-menu rc-coach-settings-popover dui-root"
                role="dialog"
                aria-label="教练语音与提词设置"
                style={{
                  top: `${settingsPos.top}px`,
                  left: `${settingsPos.left}px`,
                  maxHeight: `${settingsPos.maxHeight}px`,
                }}
              >
                <div className="rc-popover-row">
                  <div className="rc-popover-row-copy">
                    <span className="rc-popover-row-title">自动语音识别（免手动点按）</span>
                    <span className="rc-popover-row-sub">开口自动收音，停顿后自动发送</span>
                  </div>
                  <UiSwitch
                    checked={autoVoice}
                    ariaLabel="自动语音识别（免手动点按）"
                    onChange={onToggleAutoVoice}
                  />
                </div>

                <div className="rc-popover-row">
                  <div className="rc-popover-row-copy">
                    <span className="rc-popover-row-title">耳机模式（开口随时打断 AI）</span>
                    <span className="rc-popover-row-sub">外放请保持关闭以防扬声器回声</span>
                  </div>
                  <UiSwitch
                    checked={headphoneBargeIn}
                    disabled={!autoVoice}
                    ariaLabel="耳机模式（开口随时打断 AI）"
                    onChange={onToggleHeadphoneBargeIn}
                  />
                </div>

                {autoVoice && (
                  <div className="rc-popover-block">
                    <div className="rc-popover-row-title">停顿自动发送时长</div>
                    <UiSelect
                      size="sm"
                      fullWidth
                      align="right"
                      ariaLabel="停顿自动发送时长"
                      value={String(silenceMs)}
                      options={SILENCE_OPTIONS}
                      onChange={(val) => {
                        const num = Number(val)
                        if (num === 1000 || num === 1500 || num === 2200) {
                          onChangeSilenceMs(num)
                        }
                      }}
                    />
                  </div>
                )}

                <div className="rc-popover-divider" />

                <div className="rc-popover-row">
                  <div className="rc-popover-row-copy">
                    <span className="rc-popover-row-title">教练自动语音朗读</span>
                    <span className="rc-popover-row-sub">按空格或点击可随时打断播放</span>
                  </div>
                  <UiSwitch
                    checked={autoSpeak}
                    ariaLabel="教练自动语音朗读"
                    onChange={onToggleAutoSpeak}
                  />
                </div>

                <div className="rc-popover-block">
                  <div className="rc-popover-row-title">朗读语速</div>
                  <UiSegmented
                    size="sm"
                    fullWidth
                    ariaLabel="朗读语速"
                    value={String(ttsRate)}
                    onChange={(val) => {
                      const num = Number(val) as TtsRate
                      if (TTS_RATES.includes(num)) onChangeTtsRate(num)
                    }}
                    items={TTS_RATES.map((r) => ({
                      id: String(r),
                      label: `${r.toFixed(r === 1.15 ? 2 : 1)}x`,
                    }))}
                  />
                </div>

                <div className="rc-popover-divider" />

                <div className="rc-popover-block">
                  <div className="rc-label-row">
                    <span className="rc-popover-row-title">追问策略</span>
                    <button
                      type="button"
                      className="rc-link-btn"
                      onClick={() => {
                        setSettingsOpen(false)
                        onOpenStrategyEditor()
                      }}
                    >
                      自定义
                    </button>
                  </div>
                  <UiSegmented
                    size="sm"
                    fullWidth
                    ariaLabel="追问策略"
                    value={activeStrategy.id}
                    onChange={onSelectStrategy}
                    items={strategies.slice(0, 4).map((s) => ({
                      id: s.id,
                      label: s.name,
                    }))}
                  />
                </div>

                <div className="rc-popover-divider" />

                <button
                  type="button"
                  className="rc-popover-action-btn"
                  onClick={() => {
                    setSettingsOpen(false)
                    onOpenFloatingHud()
                  }}
                >
                  <FloatingPillIcon size={14} />
                  <span>打开桌面悬浮提词条</span>
                  <span className="rc-kbd-hint">⌥⇧R</span>
                </button>
              </div>,
              document.body,
            )}
        </div>
      </div>

      {/* Calm Transcript Feed */}
      <div ref={feedRef} className="rc-transcript-feed" role="log" aria-live="polite">
        {turns.length === 0 && !streamingCoachText && !isThinking ? (
          <div className="rc-empty-coach">
            <UiEmptyState
              compact
              title="演练已就绪"
              description={idleDescription}
            />
            <p className="rc-empty-coach-tip">
              {autoVoice ? (
                <>
                  点击「开始演练」后将进入<strong>免手动自动聆听</strong>：直接开口说话、停顿自动发送，AI 朗读时按<strong>空格键</strong>即可打断。
                </>
              ) : (
                <>
                  开始后可按住 <strong>空格键</strong> 或点击说话按钮语音作答，也可在底部直接打字。
                </>
              )}
            </p>
          </div>
        ) : (
          <>
            {turns.map((turn) => (
              <article
                key={turn.id}
                className={`rc-turn-item ${turn.role === 'user' ? 'is-user' : 'is-coach'}`}
              >
                <div className="rc-turn-meta">
                  <span className="rc-turn-author">
                    {turn.role === 'user' ? '你的回答' : 'AI 教练'}
                  </span>
                  {turn.slideTitle && (
                    <span className="rc-turn-tag">
                      P{(turn.slideIndex ?? 0) + 1} · {turn.slideTitle}
                    </span>
                  )}
                  {turn.interrupted && <span className="rc-turn-tag is-warn">已抢答</span>}
                  {turn.metrics && (
                    <span className="rc-turn-metrics dsh-num">
                      {turn.metrics.wpm} 字/分 · {turn.metrics.durationSec}s
                      {turn.metrics.fillerCount > 0 ? ` · 口癖 ${turn.metrics.fillerCount}` : ''}
                    </span>
                  )}
                </div>

                <div className="rc-turn-body">
                  {turn.role === 'user' ? (
                    splitFillerHighlights(turn.text).map((seg, idx) =>
                      seg.isFiller ? (
                        <mark key={idx} className="rc-filler-mark" title="高频口头填充词">
                          {seg.text}
                        </mark>
                      ) : (
                        <React.Fragment key={idx}>{seg.text}</React.Fragment>
                      ),
                    )
                  ) : (
                    turn.text
                  )}
                </div>
              </article>
            ))}

            {(streamingCoachText || isThinking) && (
              <article className="rc-turn-item is-coach is-streaming">
                <div className="rc-turn-meta">
                  <span className="rc-turn-author">AI 教练</span>
                  <span className="rc-meta-muted">正在组织追问…</span>
                </div>
                <div className="rc-turn-body">
                  {streamingCoachText || '正在结合材料与你的回答组织下一轮提问…'}
                </div>
              </article>
            )}
          </>
        )}
      </div>

      {/* Bottom Dock */}
      <div className="rc-voice-dock">
        {!isIdle && (
          <div className="rc-dock-meta-row">
            <span className="rc-micro-hint-inline" role="status">
              {microHint}
            </span>
            {latestUserMetrics && (
              <span className="rc-dock-stats dsh-num">
                {userTurnCount} 轮 · {latestUserMetrics.wpm} 字/分
              </span>
            )}
          </div>
        )}

        {voiceError && (
          <div className="rc-voice-error" role="alert">
            <span>{voiceError}</span>
            {autoVoice && (
              <button
                type="button"
                className="rc-voice-error-link"
                onClick={() => onToggleAutoVoice(false)}
              >
                切换手动说话
              </button>
            )}
          </div>
        )}

        {isIdle ? (
          <div className="rc-idle-cta-wrap">
            <UiButton
              variant="primary"
              size="md"
              fullWidth
              icon={<PlayIcon size={13} />}
              className="rc-voice-main-btn"
              onClick={onStartRehearsal}
              disabled={isThinking || isScoring}
            >
              开始演练
            </UiButton>
          </div>
        ) : autoVoice ? (
          <>
            {/* Calm Hands-Free Auto-Listen Live State Strip */}
            <div className={`rc-autolisten-strip is-${autoStatusInfo.tone}`} role="status" aria-live="polite">
              <span className={`rc-autolisten-dot is-${autoStatusInfo.tone}`} aria-hidden="true" />
              <span className="rc-autolisten-label dsh-num">{autoStatusInfo.label}</span>

              {showWaveform && (
                <div
                  className={`rc-wave-inline ${
                    isAutoSpeaking
                      ? 'is-recording'
                      : coachSpeaking
                        ? 'is-speaking'
                        : 'is-ambient'
                  }`}
                  aria-hidden="true"
                >
                  {audioLevels.slice(-12).map((lvl, idx) => {
                    const pct =
                      isAutoSpeaking || isAutoListening
                        ? Math.max(14, Math.min(100, Math.round(lvl * 100)))
                        : 24 + ((idx * 17) % 44)
                    return <span key={idx} className="rc-wave-bar" style={{ height: `${pct}%` }} />
                  })}
                </div>
              )}
            </div>

            <div className="rc-voice-bar">
              <div className="rc-voice-controls">
                {coachSpeaking ? (
                  <>
                    <button
                      type="button"
                      className="rc-btn rc-btn-interrupt rc-voice-main-btn"
                      onClick={onInterruptAndSpeak}
                    >
                      <InterruptBoltIcon size={15} />
                      <span>打断并说话</span>
                    </button>
                    <button
                      type="button"
                      className={`rc-btn rc-btn-mute-toggle ${isAutoPaused ? 'is-paused' : ''}`}
                      onClick={onToggleAutoListenPause}
                      title={isAutoPaused ? '恢复自动聆听' : '静音暂停自动聆听'}
                      aria-label={isAutoPaused ? '恢复自动聆听' : '静音暂停自动聆听'}
                    >
                      {isAutoPaused ? <MicIcon size={14} /> : <MicOffIcon size={14} />}
                    </button>
                  </>
                ) : isAutoError ? (
                  <>
                    <button
                      type="button"
                      className="rc-btn rc-btn-primary rc-voice-main-btn"
                      onClick={onRetryAutoListen}
                    >
                      <RefreshIcon size={14} />
                      <span>重试自动聆听</span>
                    </button>
                    <button
                      type="button"
                      className="rc-btn rc-btn-sm"
                      onClick={() => onToggleAutoVoice(false)}
                    >
                      手动说话
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className={`rc-btn rc-voice-main-btn ${
                      isAutoPaused ? 'rc-btn-primary' : 'rc-btn-mute-active'
                    }`}
                    disabled={isScoring}
                    onClick={onToggleAutoListenPause}
                  >
                    {isAutoPaused ? (
                      <>
                        <MicIcon size={15} />
                        <span>恢复自动聆听</span>
                      </>
                    ) : (
                      <>
                        <PauseIcon size={13} />
                        <span>静音暂停</span>
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  className="rc-btn rc-btn-quiet-end"
                  onClick={onFinishAndScore}
                  disabled={isScoring}
                  title={
                    userTurnCount === 0
                      ? '结束当前演练（完成至少 1 轮作答后可生成五维评分卡）'
                      : '结束本次演练并生成五维评分卡与升级表达'
                  }
                >
                  <ChartRadarIcon size={13} />
                  <span>
                    {isScoring
                      ? '评分中…'
                      : userTurnCount === 0
                        ? '结束演练'
                        : '结束并生成评分卡'}
                  </span>
                </button>
              </div>
            </div>

            {/* Quiet Ghost-Border-Free Text Fallback */}
            <form className="rc-text-fallback" onSubmit={handleSubmitDraft}>
              <input
                type="text"
                className="rc-bare-input rc-text-input"
                value={draftText}
                onChange={(e) => setDraftText(e.target.value)}
                placeholder="不便开口时可直接打字回答，回车发送…"
                disabled={isThinking || isScoring}
              />
              <button
                type="submit"
                className="rc-send-btn"
                disabled={!draftText.trim() || isThinking || isScoring}
                aria-label="发送文字回答"
                title="发送回答"
              >
                <SendIcon size={14} />
              </button>
            </form>
          </>
        ) : (
          <>
            <div className="rc-voice-bar">
              {(isRecording || coachSpeaking) && (
                <div
                  className={`rc-wave-inline ${isRecording ? 'is-recording' : 'is-speaking'}`}
                  aria-hidden="true"
                >
                  {audioLevels.slice(-12).map((lvl, idx) => {
                    const pct = isRecording
                      ? Math.max(16, Math.min(100, Math.round(lvl * 100)))
                      : 24 + ((idx * 17) % 44)
                    return <span key={idx} className="rc-wave-bar" style={{ height: `${pct}%` }} />
                  })}
                </div>
              )}

              <div className="rc-voice-controls">
                {coachSpeaking ? (
                  <button
                    type="button"
                    className="rc-btn rc-btn-interrupt rc-voice-main-btn"
                    onClick={onInterruptAndSpeak}
                  >
                    <InterruptBoltIcon size={15} />
                    <span>打断并说话</span>
                  </button>
                ) : isRecording ? (
                  <>
                    <button
                      type="button"
                      className="rc-btn rc-btn-recording rc-voice-main-btn"
                      onClick={onStopRecordingAndSend}
                    >
                      <StopCircleIcon size={15} />
                      <span className="dsh-num">发送 ({formatSecondsMmSs(recordingSec)})</span>
                    </button>
                    <button
                      type="button"
                      className="rc-btn rc-btn-sm rc-btn-ghost"
                      onClick={onCancelRecording}
                    >
                      取消
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className="rc-btn rc-btn-primary rc-voice-main-btn"
                    disabled={isTranscribing || isThinking || isScoring}
                    onClick={onStartRecording}
                  >
                    <MicIcon size={15} />
                    <span>{isTranscribing ? '语音识别中…' : '按住说话 / 空格'}</span>
                  </button>
                )}

                <button
                  type="button"
                  className="rc-btn rc-btn-quiet-end"
                  onClick={onFinishAndScore}
                  disabled={isScoring}
                  title={
                    userTurnCount === 0
                      ? '结束当前演练（完成至少 1 轮作答后可生成五维评分卡）'
                      : '结束本次演练并生成五维评分卡与升级表达'
                  }
                >
                  <ChartRadarIcon size={13} />
                  <span>
                    {isScoring
                      ? '评分中…'
                      : userTurnCount === 0
                        ? '结束演练'
                        : '结束并生成评分卡'}
                  </span>
                </button>
              </div>
            </div>

            {/* Quiet Ghost-Border-Free Text Fallback */}
            <form className="rc-text-fallback" onSubmit={handleSubmitDraft}>
              <input
                type="text"
                className="rc-bare-input rc-text-input"
                value={draftText}
                onChange={(e) => setDraftText(e.target.value)}
                placeholder="静音环境可直接输入文字回答，回车发送…"
                disabled={isThinking || isScoring}
              />
              <button
                type="submit"
                className="rc-send-btn"
                disabled={!draftText.trim() || isThinking || isScoring}
                aria-label="发送文字回答"
                title="发送回答"
              >
                <SendIcon size={14} />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
