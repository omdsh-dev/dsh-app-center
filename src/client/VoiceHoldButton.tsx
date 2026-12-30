/**
 * Unified Modern Dual-Mode Voice Input (`VoiceHoldButton.tsx`).
 *
 * Supports BOTH Hold-to-Talk (按住说话) AND Press-to-Talk / Click-to-Talk (按下说话)
 * in ONE seamless self-contained capsule (`mode?: 'hybrid' | 'hold' | 'toggle'`, default `'hybrid'`):
 * - Quick tap (< 320ms release): locks into hands-free recording with inline「点击完成」+ `×` cancel.
 * - Hold (>= 320ms) and release: stops immediately and transcribes.
 *
 * Strict containment guarantee:
 * - ALL states (`idle`, `starting`, `recording`, `transcribing`, `error`, `unavailable`)
 *   render strictly INSIDE the unified capsule — ZERO external error spans or overflow!
 */
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { CloseIcon, MicIcon, QuietSpinner, StopIcon } from './icons'
import { formatText } from './locale'
import type { SpeechBridge, TranslateFn } from './types'
import { startVoiceRecording, type VoiceRecorderSession } from './wav'

interface HelperSttApi {
  recordStart?: () => Promise<{ ok?: boolean; recordingId?: string }>
  recordLevel?: () => Promise<{ ok?: boolean; recording?: boolean; level?: number; durationMs?: number }>
  recordStop?: (opts?: { transcribe?: boolean }) => Promise<{
    ok?: boolean
    wavBase64?: string
    text?: string
    durationMs?: number
  }>
  recordCancel?: () => Promise<{ ok?: boolean }>
}

function getHelperSttApi(): HelperSttApi | null {
  if (typeof globalThis === 'undefined') return null
  const dshApp = (globalThis as unknown as { DSHApp?: { stt?: HelperSttApi } }).DSHApp
  if (
    dshApp?.stt
    && typeof dshApp.stt.recordStart === 'function'
    && typeof dshApp.stt.recordStop === 'function'
  ) {
    return dshApp.stt
  }
  return null
}

type ActiveRecorderHandle =
  | { kind: 'browser'; session: VoiceRecorderSession }
  | { kind: 'helper'; api: HelperSttApi; pollTimer: number | null }

export type VoiceInputMode = 'hybrid' | 'hold' | 'toggle'

export interface VoiceHoldButtonProps {
  speechBridge?: SpeechBridge
  t: TranslateFn
  speechAvailable: boolean
  disabled?: boolean
  compact?: boolean
  mode?: VoiceInputMode
  /** Kept for compatibility; unified capsule always shows icon + concise label. */
  variant?: 'icon' | 'pill'
  /** Optional standalone STT handler (used by Swift --build-panel without DSH Client speechBridge). */
  transcribeAudioOverride?: (wavBase64: string) => Promise<string>
  onTranscript: (text: string) => void
}

type VoicePhase = 'idle' | 'starting' | 'recording' | 'transcribing' | 'error'
type RecordStyle = 'hold' | 'locked'

const HOLD_THRESHOLD_MS = 320
const ERROR_AUTO_CLEAR_MS = 2800

export function VoiceHoldButton({
  speechBridge,
  t,
  speechAvailable,
  disabled = false,
  compact = false,
  mode = 'hybrid',
  variant = 'pill',
  transcribeAudioOverride,
  onTranscript,
}: VoiceHoldButtonProps) {
  const [phase, setPhase] = useState<VoicePhase>('idle')
  const [recordStyle, setRecordStyle] = useState<RecordStyle>('hold')
  const [level, setLevel] = useState(0)
  const [elapsedSec, setElapsedSec] = useState(0)
  const [errorState, setErrorState] = useState<{ short: string; detail: string } | null>(null)
  const [speechRemoteTick, setSpeechRemoteTick] = useState(0)

  const sessionRef = useRef<ActiveRecorderHandle | null>(null)
  const phaseRef = useRef<VoicePhase>('idle')
  const recordStyleRef = useRef<RecordStyle>('hold')
  const pressStartedAtRef = useRef<number>(0)
  const releasedDuringStartRef = useRef<'none' | 'lock' | 'finish' | 'cancel'>('none')
  const timerRef = useRef<number | null>(null)
  const errorTimerRef = useRef<number | null>(null)
  const recStartedAtRef = useRef<number>(0)

  phaseRef.current = phase
  recordStyleRef.current = recordStyle

  useEffect(() => {
    if (!speechBridge) return undefined
    return speechBridge.subscribeRemote(() => setSpeechRemoteTick((n) => n + 1))
  }, [speechBridge])

  void speechRemoteTick
  const hasHelperMic = Boolean(getHelperSttApi())
  const canUseSpeech =
    (speechAvailable && (Boolean(transcribeAudioOverride) || (speechBridge ? speechBridge.hasSpeechRemote() : false)))
    || hasHelperMic

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const clearErrorTimer = useCallback(() => {
    if (errorTimerRef.current !== null) {
      window.clearTimeout(errorTimerRef.current)
      errorTimerRef.current = null
    }
  }, [])

  const showInlineError = useCallback(
    (short: string, detail?: string) => {
      clearErrorTimer()
      setErrorState({ short, detail: detail || short })
      setPhase('error')
      errorTimerRef.current = window.setTimeout(() => {
        setErrorState(null)
        setPhase((cur) => (cur === 'error' ? 'idle' : cur))
      }, ERROR_AUTO_CLEAR_MS)
    },
    [clearErrorTimer],
  )

  const abortHandle = useCallback((handle: ActiveRecorderHandle | null) => {
    if (!handle) return
    if (handle.kind === 'browser') {
      handle.session.cancel()
    } else {
      if (handle.pollTimer !== null) window.clearInterval(handle.pollTimer)
      void handle.api.recordCancel?.().catch(() => {})
    }
  }, [])

  useEffect(() => {
    return () => {
      clearTimer()
      clearErrorTimer()
      abortHandle(sessionRef.current)
      sessionRef.current = null
    }
  }, [abortHandle, clearTimer, clearErrorTimer])

  const finishRecording = useCallback(async () => {
    clearTimer()
    const handle = sessionRef.current
    sessionRef.current = null
    if (!handle) {
      setPhase('idle')
      setElapsedSec(0)
      setLevel(0)
      return
    }
    setPhase('transcribing')
    setLevel(0)
    try {
      let text = ''
      if (handle.kind === 'helper') {
        if (handle.pollTimer !== null) window.clearInterval(handle.pollTimer)
        const stopped = await handle.api.recordStop!({ transcribe: true })
        if (typeof stopped?.text === 'string' && stopped.text.trim()) {
          text = stopped.text.trim()
        } else if (typeof stopped?.wavBase64 === 'string' && stopped.wavBase64) {
          text = transcribeAudioOverride
            ? await transcribeAudioOverride(stopped.wavBase64)
            : speechBridge
              ? await speechBridge.transcribeAudio(stopped.wavBase64)
              : ''
        }
      } else {
        const wav = await handle.session.stop()
        text = transcribeAudioOverride
          ? await transcribeAudioOverride(wav.audioBase64)
          : speechBridge
            ? await speechBridge.transcribeAudio(wav.audioBase64)
            : ''
      }
      if (!text) {
        showInlineError(t('voiceEmptyResult'))
      } else {
        setErrorState(null)
        setPhase('idle')
        onTranscript(text)
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      if (msg === 'RECORDING_TOO_SHORT') {
        showInlineError(t('voiceTooShort'))
      } else if (msg === 'SPEECH_UNAVAILABLE') {
        showInlineError(t('voiceUnavailable'))
      } else {
        showInlineError(t('voiceErrorShort'), formatText(t, 'voiceError', { error: msg }))
      }
    } finally {
      setElapsedSec(0)
    }
  }, [clearTimer, speechBridge, onTranscript, showInlineError, t, transcribeAudioOverride])

  const cancelRecording = useCallback(() => {
    clearTimer()
    clearErrorTimer()
    if (phaseRef.current === 'starting') {
      releasedDuringStartRef.current = 'cancel'
    }
    abortHandle(sessionRef.current)
    sessionRef.current = null
    setErrorState(null)
    setPhase('idle')
    setLevel(0)
    setElapsedSec(0)
  }, [abortHandle, clearErrorTimer, clearTimer])

  const beginRecording = useCallback(
    async (initialStyle: RecordStyle) => {
      if (disabled || !canUseSpeech) return
      if (phaseRef.current !== 'idle' && phaseRef.current !== 'error') return
      clearErrorTimer()
      setErrorState(null)
      setLevel(0)
      setElapsedSec(0)
      setRecordStyle(initialStyle)
      recordStyleRef.current = initialStyle
      releasedDuringStartRef.current = 'none'
      pressStartedAtRef.current = Date.now()
      setPhase('starting')

      try {
        let handle: ActiveRecorderHandle
        const helperApi = getHelperSttApi()
        if (helperApi) {
          try {
            await helperApi.recordStart!()
            const pollTimer = typeof helperApi.recordLevel === 'function'
              ? window.setInterval(() => {
                  void helperApi.recordLevel?.()
                    .then((res) => {
                      if (typeof res?.level === 'number') setLevel(res.level)
                    })
                    .catch(() => {})
                }, 120)
              : null
            handle = { kind: 'helper', api: helperApi, pollTimer }
          } catch {
            // Fall back to browser Web Audio recording if Helper mic is unavailable
            const rec = await startVoiceRecording((rms) => setLevel(rms))
            handle = { kind: 'browser', session: rec }
          }
        } else {
          const rec = await startVoiceRecording((rms) => setLevel(rms))
          handle = { kind: 'browser', session: rec }
        }

        const pendingAction = releasedDuringStartRef.current as 'none' | 'lock' | 'finish' | 'cancel'
        releasedDuringStartRef.current = 'none'

        if (pendingAction === 'cancel') {
          abortHandle(handle)
          setPhase('idle')
          return
        }

        sessionRef.current = handle
        recStartedAtRef.current = Date.now()

        if (pendingAction === 'finish') {
          await finishRecording()
          return
        }

        if (pendingAction === 'lock') {
          setRecordStyle('locked')
          recordStyleRef.current = 'locked'
        }

        setPhase('recording')
        clearTimer()
        timerRef.current = window.setInterval(() => {
          setElapsedSec((Date.now() - recStartedAtRef.current) / 1000)
        }, 100)
      } catch (err) {
        releasedDuringStartRef.current = 'none'
        const msg = err instanceof Error ? err.message : String(err)
        if (/Permission|NotAllowed|denied/i.test(msg)) {
          showInlineError(t('voicePermissionDenied'), msg)
        } else {
          showInlineError(t('voiceErrorShort'), formatText(t, 'voiceError', { error: msg }))
        }
      }
    },
    [abortHandle, canUseSpeech, clearErrorTimer, clearTimer, disabled, finishRecording, showInlineError, t],
  )

  // Support Esc / Enter while locked recording is active
  useEffect(() => {
    if (phase !== 'recording' || recordStyle !== 'locked') return undefined
    const onGlobalKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        ev.preventDefault()
        cancelRecording()
      }
    }
    window.addEventListener('keydown', onGlobalKey)
    return () => window.removeEventListener('keydown', onGlobalKey)
  }, [phase, recordStyle, cancelRecording])

  const handleMainPointerDown = useCallback(
    (event: React.PointerEvent<HTMLButtonElement>) => {
      if (event.button !== 0 && event.pointerType === 'mouse') return
      event.preventDefault()
      if (disabled || !canUseSpeech || phaseRef.current === 'transcribing') return

      // If already in locked click-to-talk recording, clicking finishes & transcribes
      if (phaseRef.current === 'recording' && recordStyleRef.current === 'locked') {
        void finishRecording()
        return
      }
      if (phaseRef.current === 'starting' && recordStyleRef.current === 'locked') {
        cancelRecording()
        return
      }

      if (mode === 'toggle') {
        void beginRecording('locked')
        return
      }

      try {
        event.currentTarget.setPointerCapture(event.pointerId)
      } catch {
        /* ignore capture errors */
      }
      void beginRecording('hold')
    },
    [beginRecording, cancelRecording, canUseSpeech, disabled, finishRecording, mode],
  )

  const handleMainPointerUp = useCallback(
    (event: React.PointerEvent<HTMLButtonElement>) => {
      try {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId)
        }
      } catch {
        /* ignore */
      }
      if (mode === 'toggle') return
      if (recordStyleRef.current === 'locked') return

      const heldMs = Date.now() - pressStartedAtRef.current

      if (phaseRef.current === 'starting') {
        if (mode === 'hybrid' && heldMs < HOLD_THRESHOLD_MS) {
          // Quick tap while mic is warming up -> lock into click-to-talk!
          releasedDuringStartRef.current = 'lock'
          setRecordStyle('locked')
          recordStyleRef.current = 'locked'
        } else {
          releasedDuringStartRef.current = 'cancel'
        }
        return
      }

      if (phaseRef.current === 'recording') {
        if (mode === 'hybrid' && heldMs < HOLD_THRESHOLD_MS) {
          // Quick tap (< 320ms) -> stay recording in hands-free locked mode!
          setRecordStyle('locked')
          recordStyleRef.current = 'locked'
        } else {
          // Hold-to-talk release -> stop & transcribe immediately
          void finishRecording()
        }
      }
    },
    [finishRecording, mode],
  )

  const handleMainKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLButtonElement>) => {
      if (event.key === 'Escape' && (phaseRef.current === 'recording' || phaseRef.current === 'starting')) {
        event.preventDefault()
        cancelRecording()
        return
      }
      if ((event.key === ' ' || event.key === 'Enter') && !event.repeat) {
        event.preventDefault()
        if (phaseRef.current === 'recording') {
          void finishRecording()
        } else if (phaseRef.current === 'idle' || phaseRef.current === 'error') {
          void beginRecording(mode === 'hold' ? 'hold' : 'locked')
        }
      }
    },
    [beginRecording, cancelRecording, finishRecording, mode],
  )

  const handleMainKeyUp = useCallback(
    (event: React.KeyboardEvent<HTMLButtonElement>) => {
      if (mode === 'hold' && (event.key === ' ' || event.key === 'Enter')) {
        event.preventDefault()
        if (phaseRef.current === 'recording') {
          void finishRecording()
        }
      }
    },
    [finishRecording, mode],
  )

  const idleLabel =
    mode === 'hold'
      ? t('voiceHoldOnlyLabel')
      : mode === 'toggle'
        ? t('voiceToggleOnlyLabel')
        : t('voiceHoldLabel')

  const isLockedRecording = phase === 'recording' && recordStyle === 'locked'
  const isHoldRecording = phase === 'recording' && recordStyle === 'hold'
  const capsuleState = !canUseSpeech
    ? 'unavailable'
    : phase === 'recording'
      ? isLockedRecording
        ? 'recording-locked'
        : 'recording'
      : phase

  const tooltip = !canUseSpeech
    ? t('voiceUnavailable')
    : phase === 'error' && errorState
      ? errorState.detail
      : isLockedRecording
        ? t('voiceTapStopLabel')
        : isHoldRecording
          ? t('voiceReleaseLabel')
          : mode === 'hybrid'
            ? t('voiceHybridHint')
            : idleLabel

  const barMultipliers = [0.55, 0.95, 0.72, 1, 0.6]
  const isIdleIcon = variant === 'icon' && (phase === 'idle' || !canUseSpeech)

  return (
    <span
      className={[
        'dsh-app-center-voice-capsule',
        compact ? 'dsh-app-center-voice-capsule-compact' : '',
        isIdleIcon ? 'dsh-app-center-voice-capsule-icon' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      data-state={capsuleState}
      title={tooltip}
    >
      <button
        type="button"
        className="dsh-app-center-voice-main"
        disabled={disabled || !canUseSpeech || phase === 'transcribing'}
        aria-label={tooltip}
        aria-pressed={phase === 'recording'}
        onPointerDown={handleMainPointerDown}
        onPointerUp={handleMainPointerUp}
        onPointerCancel={() => {
          if (recordStyleRef.current !== 'locked') cancelRecording()
        }}
        onKeyDown={handleMainKeyDown}
        onKeyUp={handleMainKeyUp}
      >
        {phase === 'starting' || phase === 'transcribing' ? (
          <>
            <QuietSpinner size={13} />
            <span className="dsh-app-center-voice-text">
              {phase === 'starting' ? t('voiceStartingLabel') : t('voiceTranscribing')}
            </span>
          </>
        ) : phase === 'recording' ? (
          <>
            {isLockedRecording ? (
              <span className="dsh-app-center-voice-stop-dot" aria-hidden="true">
                <StopIcon size={9} />
              </span>
            ) : (
              <span className="dsh-app-center-voice-rec-dot" aria-hidden="true" />
            )}
            <span className="dsh-app-center-voice-bars" aria-hidden="true">
              {barMultipliers.map((mult, idx) => {
                const px = Math.round(4 + Math.min(1, level * mult + 0.14) * 10)
                return (
                  <span
                    key={idx}
                    className="dsh-app-center-voice-bar"
                    style={{ height: `${px}px` }}
                  />
                )
              })}
            </span>
            <span className="dsh-app-center-voice-timer dsh-app-center-num">
              {elapsedSec.toFixed(1)}s
            </span>
            <span className="dsh-app-center-voice-hint">
              {isLockedRecording ? t('voiceTapStopLabel') : t('voiceReleaseLabel')}
            </span>
          </>
        ) : phase === 'error' && errorState ? (
          <>
            <svg
              width="13"
              height="13"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="8" cy="8" r="6" />
              <path d="M8 5v3.5M8 11h.01" />
            </svg>
            <span className="dsh-app-center-voice-text" role="alert">
              {errorState.short}
            </span>
          </>
        ) : (
          <>
            <MicIcon size={isIdleIcon ? 15 : 14} />
            {!isIdleIcon && (
              <span className="dsh-app-center-voice-text">
                {!canUseSpeech ? t('voiceUnavailable') : idleLabel}
              </span>
            )}
          </>
        )}
      </button>

      {isLockedRecording && (
        <button
          type="button"
          className="dsh-app-center-voice-cancel"
          aria-label={t('voiceCancelLabel')}
          title={t('voiceCancelLabel')}
          onClick={(e) => {
            e.stopPropagation()
            cancelRecording()
          }}
        >
          <CloseIcon size={11} />
        </button>
      )}
    </span>
  )
}
