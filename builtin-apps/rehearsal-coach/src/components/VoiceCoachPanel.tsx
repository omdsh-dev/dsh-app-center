/**
 * Right ResizablePanel: Real-Time Voice Coach & Instant-Interrupt Turn Loop.
 *
 * Clean Apple / Linear editorial stream:
 *   - Quiet hairline header with elapsed timer, TTS toggle/rate, and primary「结束并复盘」
 *   - Spacious, uncluttered transcript feed (zero boxed KPI strip clutter)
 *   - Unified bottom Voice & Text dock with live waveform, single-focal Speak/Interrupt CTA,
 *     inline muted pacing/filler readout, and ghost-border-free text fallback input.
 */
import React, { useEffect, useRef, useState } from 'react'
import { formatSecondsMmSs, splitFillerHighlights } from '../analytics.ts'
import {
  ChartRadarIcon,
  InterruptBoltIcon,
  MicIcon,
  SendIcon,
  StopCircleIcon,
  VolumeOffIcon,
  VolumeOnIcon,
} from '../icons.tsx'
import type { RehearsalTurn, TtsRate } from '../types.ts'

const TTS_RATES: TtsRate[] = [0.9, 1.0, 1.15, 1.3]

export interface VoiceCoachPanelProps {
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
  const feedRef = useRef<HTMLDivElement | null>(null)
  const spaceHoldActiveRef = useRef(false)

  useEffect(() => {
    const el = feedRef.current
    if (!el) return
    el.scrollTop = el.scrollHeight
  }, [turns.length, streamingCoachText, isThinking])

  // Spacebar hold-to-speak (only when not focused inside an input/textarea)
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

  const handleSubmitDraft = (e: React.FormEvent) => {
    e.preventDefault()
    const clean = draftText.trim()
    if (!clean || isThinking) return
    setDraftText('')
    onSendTextAnswer(clean)
  }

  return (
    <div className="rc-coach-panel">
      {/* Quiet Hairline Coach Header */}
      <div className="rc-coach-head">
        <div className="rc-coach-head-left">
          <span className={`rc-live-dot ${isRehearsing ? 'is-live' : ''}`} />
          <span className="rc-coach-title">实时教练</span>
          <span className="rc-timer-text dsh-num">{formatSecondsMmSs(elapsedSec)}</span>
        </div>

        <div className="rc-coach-head-right">
          <button
            type="button"
            className={`rc-icon-pill ${autoSpeak ? 'is-active' : ''}`}
            onClick={onToggleAutoSpeak}
            title={autoSpeak ? '关闭自动朗读 (TTS)' : '开启自动朗读 (DSH 远程 TTS)'}
            aria-label={autoSpeak ? '关闭自动朗读' : '开启自动朗读'}
          >
            {autoSpeak ? <VolumeOnIcon size={13} /> : <VolumeOffIcon size={13} />}
            <span>{autoSpeak ? '朗读' : '静音'}</span>
          </button>

          <select
            className="rc-flat-select rc-rate-select dsh-num"
            value={ttsRate}
            onChange={(e) => onChangeTtsRate(Number(e.target.value) as TtsRate)}
            aria-label="TTS 朗读语速"
            title="AI 教练语速"
          >
            {TTS_RATES.map((r) => (
              <option key={r} value={r}>
                {r.toFixed(r === 1.15 ? 2 : 1)}x
              </option>
            ))}
          </select>

          <button
            type="button"
            className="rc-btn rc-btn-sm rc-btn-primary"
            onClick={onFinishAndScore}
            disabled={isScoring || (userTurnCount === 0 && !isRehearsing)}
            title="结束当前演练并生成 GenUI 五维评分卡与升级表达"
          >
            <ChartRadarIcon size={13} />
            <span>{isScoring ? '生成复盘中…' : '结束并复盘'}</span>
          </button>
        </div>
      </div>

      {/* Editorial Transcript Stream */}
      <div ref={feedRef} className="rc-transcript-feed" role="log" aria-live="polite">
        {turns.length === 0 && !streamingCoachText && !isThinking ? (
          <div className="rc-empty-coach">
            <div className="rc-empty-coach-title">准备就绪，随时开场</div>
            <p className="rc-empty-coach-desc">
              按住 <strong>空格键</strong> 或点击下方按钮直接语音作答；教练朗读追问时可随时打断抢答。
            </p>
            <button type="button" className="rc-btn rc-btn-primary" onClick={onStartRehearsal}>
              发起开场追问
            </button>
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
                  <span className="rc-meta-muted">思考追问中…</span>
                </div>
                <div className="rc-turn-body">
                  {streamingCoachText || '正在结合你的上一轮要点组织追问…'}
                </div>
              </article>
            )}
          </>
        )}
      </div>

      {/* Unified Bottom Voice & Text Dock */}
      <div className="rc-voice-dock">
        {/* Quiet Footer Hint + Inline Muted Pacing Metrics */}
        <div className="rc-dock-meta-row">
          <span className="rc-micro-hint-inline" role="status">
            {microHint}
          </span>
          {latestUserMetrics && (
            <span className="rc-dock-stats dsh-num">
              {userTurnCount} 轮 · {latestUserMetrics.wpm} 字/分 · 口癖 {latestUserMetrics.fillerCount}
            </span>
          )}
        </div>

        {voiceError && (
          <div className="rc-voice-error" role="alert">
            {voiceError}
          </div>
        )}

        {/* Single-Focal Voice CTA + Inline Live Waveform */}
        <div className="rc-voice-bar">
          <div
            className={`rc-wave-inline ${isRecording ? 'is-recording' : coachSpeaking ? 'is-speaking' : ''}`}
            aria-hidden="true"
          >
            {audioLevels.map((lvl, idx) => {
              const pct = isRecording
                ? Math.max(16, Math.min(100, Math.round(lvl * 100)))
                : coachSpeaking
                  ? 24 + ((idx * 17) % 44)
                  : 16
              return <span key={idx} className="rc-wave-bar" style={{ height: `${pct}%` }} />
            })}
          </div>

          <div className="rc-voice-controls">
            {coachSpeaking ? (
              <button
                type="button"
                className="rc-btn rc-btn-interrupt rc-voice-main-btn"
                onClick={onInterruptAndSpeak}
              >
                <InterruptBoltIcon size={15} />
                <span>打断 / 抢答</span>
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
                <span>{isTranscribing ? '识别中…' : '点击说话 · 空格'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Ghost-Border-Free Text Fallback Bar */}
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
      </div>
    </div>
  )
}
