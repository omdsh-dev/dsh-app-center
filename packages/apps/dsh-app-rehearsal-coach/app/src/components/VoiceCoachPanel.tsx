/**
 * Right Pane of Focused Rehearsal Room: AI Coach (`VoiceCoachPanel`).
 *
 * Calm, single-focus coaching experience:
 *   - Clean header: `AI 演练教练` + live timer when active + ONE compact settings popover icon
 *     (housing TTS voice/speed `1.0x`, coach strategy selector, and floating teleprompter toggle)
 *   - Calm editorial transcript stream
 *   - Bottom dock with strictly ONE primary CTA (`开始演练` when idle -> `按住说话 / 空格` or `打断并说话`
 *     during active rehearsal) + subtle `结束并生成评分卡` button + clean ghost-border-free text fallback
 */
import React, { useEffect, useRef, useState } from 'react'
import { formatSecondsMmSs, splitFillerHighlights } from '../analytics.ts'
import {
  ChartRadarIcon,
  FloatingPillIcon,
  InterruptBoltIcon,
  MicIcon,
  PlayIcon,
  SendIcon,
  SlidersIcon,
  StopCircleIcon,
  VolumeOffIcon,
  VolumeOnIcon,
} from '../icons.tsx'
import type { RehearsalMode, RehearsalStrategy, RehearsalTurn, TtsRate } from '../types.ts'

const TTS_RATES: TtsRate[] = [0.9, 1.0, 1.15, 1.3]

export interface VoiceCoachPanelProps {
  mode: RehearsalMode
  turns: RehearsalTurn[]
  streamingCoachText: string
  isThinking: boolean
  isRehearsing: boolean
  elapsedSec: number
  isRecording: boolean
  isTranscribing: boolean
  recordingSec: number
  audioLevels: number[]
  coachSpeaking: boolean
  autoSpeak: boolean
  onToggleAutoSpeak: () => void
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
  const feedRef = useRef<HTMLDivElement | null>(null)
  const settingsRef = useRef<HTMLDivElement | null>(null)
  const spaceHoldActiveRef = useRef(false)

  useEffect(() => {
    const el = feedRef.current
    if (!el) return
    el.scrollTop = el.scrollHeight
  }, [turns.length, streamingCoachText, isThinking])

  // Close compact settings popover on outside click / Esc
  useEffect(() => {
    if (!settingsOpen) return
    const onDown = (e: MouseEvent) => {
      if (settingsRef.current && !settingsRef.current.contains(e.target as Node)) {
        setSettingsOpen(false)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSettingsOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [settingsOpen])

  // Spacebar hold-to-speak (only when active & not focused inside an input/textarea)
  useEffect(() => {
    const isEditableTarget = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) return false
      const tag = target.tagName
      return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code !== 'Space' || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return
      if (isEditableTarget(e.target)) return
      if (!isRehearsing || isTranscribing || isScoring) return
      e.preventDefault()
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
      if (isRecording) {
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
    isRehearsing,
    isRecording,
    isTranscribing,
    isScoring,
    coachSpeaking,
    onStartRecording,
    onStopRecordingAndSend,
    onInterruptAndSpeak,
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
        ? 'AI 将基于左侧简历与岗位要求扮演面试官逐轮深挖，支持语音即时打断抢答。'
        : 'AI 将扮演评审或客户方针对左侧方案发起实战质询，演后自动生成五维评分卡。'

  return (
    <div className="rc-coach-panel">
      {/* Clean Header: Title + Live Timer + ONE Compact Settings Popover */}
      <div className="rc-coach-head">
        <div className="rc-coach-head-left">
          <span className={`rc-live-dot ${isRehearsing ? 'is-live' : ''}`} />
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
            title="语音朗读、语速与悬浮提词窗"
          >
            <SlidersIcon size={15} />
          </button>

          {settingsOpen && (
            <div className="rc-popover-menu rc-coach-settings-popover" role="dialog" aria-label="教练语音与提词设置">
              <div className="rc-popover-row">
                <div className="rc-popover-row-copy">
                  <span className="rc-popover-row-title">教练自动语音朗读</span>
                  <span className="rc-popover-row-sub">开口说话可随时打断播放</span>
                </div>
                <button
                  type="button"
                  className={`rc-btn rc-btn-sm ${autoSpeak ? 'rc-btn-accent-soft' : ''}`}
                  onClick={onToggleAutoSpeak}
                >
                  {autoSpeak ? <VolumeOnIcon size={13} /> : <VolumeOffIcon size={13} />}
                  <span>{autoSpeak ? '已开启' : '已静音'}</span>
                </button>
              </div>

              <div className="rc-popover-divider" />

              <div className="rc-popover-block">
                <div className="rc-popover-row-title">朗读语速</div>
                <div className="rc-segmented rc-segmented-sm rc-popover-seg" role="radiogroup" aria-label="朗读语速">
                  {TTS_RATES.map((r) => (
                    <button
                      key={r}
                      type="button"
                      role="radio"
                      aria-checked={ttsRate === r}
                      className={`rc-seg-btn dsh-num ${ttsRate === r ? 'is-active' : ''}`}
                      onClick={() => onChangeTtsRate(r)}
                    >
                      {r.toFixed(r === 1.15 ? 2 : 1)}x
                    </button>
                  ))}
                </div>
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
                <div className="rc-segmented rc-segmented-sm rc-popover-seg" role="radiogroup" aria-label="追问策略">
                  {strategies.slice(0, 4).map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      role="radio"
                      aria-checked={activeStrategy.id === s.id}
                      className={`rc-seg-btn ${activeStrategy.id === s.id ? 'is-active' : ''}`}
                      onClick={() => onSelectStrategy(s.id)}
                    >
                      {s.name}
                    </button>
                  ))}
                </div>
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
            </div>
          )}
        </div>
      </div>

      {/* Calm Transcript Feed */}
      <div ref={feedRef} className="rc-transcript-feed" role="log" aria-live="polite">
        {turns.length === 0 && !streamingCoachText && !isThinking ? (
          <div className="rc-empty-coach">
            <div className="rc-empty-coach-title">演练已就绪</div>
            <p className="rc-empty-coach-desc">{idleDescription}</p>
            <p className="rc-empty-coach-tip">
              开始后可按住 <strong>空格键</strong> 或点击说话按钮语音作答，也可在底部直接打字。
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

      {/* Bottom Dock: Strictly ONE Primary CTA + Subtle End & Score */}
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
            {voiceError}
          </div>
        )}

        {isIdle ? (
          <div className="rc-idle-cta-wrap">
            <button
              type="button"
              className="rc-btn rc-btn-primary rc-voice-main-btn"
              onClick={onStartRehearsal}
              disabled={isThinking || isScoring}
            >
              <PlayIcon size={13} />
              <span>开始演练</span>
            </button>
          </div>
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
                  title="结束本次演练并生成五维评分卡与升级表达"
                >
                  <ChartRadarIcon size={13} />
                  <span>{isScoring ? '评分中…' : '结束并生成评分卡'}</span>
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
