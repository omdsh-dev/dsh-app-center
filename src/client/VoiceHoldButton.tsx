/**
 * Press-and-hold voice input button (`按住说话`) backed by 16 kHz mono PCM16 WAV
 * capture (`wav.ts`) and DSH `ctx.remote.speech.transcribe({ audioBase64 })`.
 */
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { MicIcon } from './icons'
import { formatText } from './locale'
import { hasClientSpeechRemote, transcribeAudioBase64 } from './rpc'
import type { DshClientContext, TranslateFn } from './types'
import { startVoiceRecording, type VoiceRecorderSession } from './wav'

export interface VoiceHoldButtonProps {
  ctx: DshClientContext
  t: TranslateFn
  speechAvailable: boolean
  disabled?: boolean
  compact?: boolean
  onTranscript: (text: string) => void
}

type VoicePhase = 'idle' | 'recording' | 'transcribing'

export function VoiceHoldButton({
  ctx,
  t,
  speechAvailable,
  disabled = false,
  compact = false,
  onTranscript,
}: VoiceHoldButtonProps) {
  const [phase, setPhase] = useState<VoicePhase>('idle')
  const [level, setLevel] = useState(0)
  const [elapsedSec, setElapsedSec] = useState(0)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const sessionRef = useRef<VoiceRecorderSession | null>(null)
  const holdingRef = useRef(false)
  const timerRef = useRef<number | null>(null)
  const startedAtRef = useRef<number>(0)

  const canUseSpeech = speechAvailable && hasClientSpeechRemote(ctx)

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current)
      timerRef.current = null
    }
  }, [])

  useEffect(() => {
    return () => {
      clearTimer()
      sessionRef.current?.cancel()
      sessionRef.current = null
    }
  }, [clearTimer])

  useEffect(() => {
    if (!errorMsg) return undefined
    const timer = window.setTimeout(() => setErrorMsg(null), 5000)
    return () => window.clearTimeout(timer)
  }, [errorMsg])

  const beginRecording = useCallback(async () => {
    if (disabled || !canUseSpeech || phase !== 'idle' || holdingRef.current) return
    holdingRef.current = true
    setErrorMsg(null)
    setLevel(0)
    setElapsedSec(0)
    try {
      const rec = await startVoiceRecording((rms) => {
        setLevel(rms)
      })
      if (!holdingRef.current) {
        rec.cancel()
        return
      }
      sessionRef.current = rec
      startedAtRef.current = Date.now()
      setPhase('recording')
      clearTimer()
      timerRef.current = window.setInterval(() => {
        setElapsedSec((Date.now() - startedAtRef.current) / 1000)
      }, 100)
    } catch (err) {
      holdingRef.current = false
      setPhase('idle')
      const msg = err instanceof Error ? err.message : String(err)
      if (/Permission|NotAllowed|denied/i.test(msg)) {
        setErrorMsg(t('voicePermissionDenied'))
      } else {
        setErrorMsg(formatText(t, 'voiceError', { error: msg }))
      }
    }
  }, [disabled, canUseSpeech, phase, clearTimer, t])

  const finishRecording = useCallback(async () => {
    if (!holdingRef.current) return
    holdingRef.current = false
    clearTimer()
    const rec = sessionRef.current
    sessionRef.current = null
    if (!rec) {
      setPhase('idle')
      return
    }
    setPhase('transcribing')
    setLevel(0)
    try {
      const wav = await rec.stop()
      const text = await transcribeAudioBase64(ctx, wav.audioBase64)
      if (!text) {
        setErrorMsg(t('voiceEmptyResult'))
      } else {
        onTranscript(text)
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      if (msg === 'RECORDING_TOO_SHORT') {
        setErrorMsg(t('voiceTooShort'))
      } else if (msg === 'SPEECH_UNAVAILABLE') {
        setErrorMsg(t('voiceUnavailable'))
      } else {
        setErrorMsg(formatText(t, 'voiceError', { error: msg }))
      }
    } finally {
      setPhase('idle')
      setElapsedSec(0)
    }
  }, [clearTimer, ctx, onTranscript, t])

  const cancelRecording = useCallback(() => {
    if (!holdingRef.current) return
    holdingRef.current = false
    clearTimer()
    sessionRef.current?.cancel()
    sessionRef.current = null
    setPhase('idle')
    setLevel(0)
    setElapsedSec(0)
  }, [clearTimer])

  const onPointerDown = useCallback((event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return
    event.preventDefault()
    try {
      event.currentTarget.setPointerCapture(event.pointerId)
    } catch {
      /* ignore capture errors */
    }
    void beginRecording()
  }, [beginRecording])

  const onPointerUp = useCallback((event: React.PointerEvent<HTMLButtonElement>) => {
    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId)
      }
    } catch {
      /* ignore */
    }
    void finishRecording()
  }, [finishRecording])

  const onKeyDown = useCallback((event: React.KeyboardEvent<HTMLButtonElement>) => {
    if ((event.key === ' ' || event.key === 'Enter') && !event.repeat) {
      event.preventDefault()
      void beginRecording()
    } else if (event.key === 'Escape') {
      cancelRecording()
    }
  }, [beginRecording, cancelRecording])

  const onKeyUp = useCallback((event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault()
      void finishRecording()
    }
  }, [finishRecording])

  const label = !canUseSpeech
    ? t('voiceUnavailable')
    : phase === 'recording'
      ? t('voiceReleaseLabel')
      : phase === 'transcribing'
        ? t('voiceTranscribing')
        : t('voiceHoldLabel')

  const barMultipliers = [0.55, 0.95, 0.75, 1, 0.6]

  return (
    <span className="dsh-app-center-voice-wrap">
      <button
        type="button"
        className={
          compact
            ? 'dsh-app-center-voice-btn dsh-app-center-voice-btn-compact'
            : 'dsh-app-center-voice-btn'
        }
        data-state={!canUseSpeech ? 'unavailable' : phase}
        disabled={disabled || !canUseSpeech || phase === 'transcribing'}
        aria-label={label}
        title={label}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={cancelRecording}
        onKeyDown={onKeyDown}
        onKeyUp={onKeyUp}
      >
        <MicIcon size={compact ? 14 : 15} />
        <span>{label}</span>
        {phase === 'recording' && (
          <>
            <span className="dsh-app-center-voice-bars" aria-hidden="true">
              {barMultipliers.map((mult, idx) => {
                const px = Math.round(4 + Math.min(1, level * mult + 0.12) * 10)
                return (
                  <span
                    key={idx}
                    className="dsh-app-center-voice-bar"
                    style={{ height: `${px}px` }}
                  />
                )
              })}
            </span>
            <span className="dsh-app-center-voice-timer">{elapsedSec.toFixed(1)}s</span>
          </>
        )}
      </button>
      {errorMsg && (
        <span className="dsh-app-center-voice-error" role="alert">
          {errorMsg}
        </span>
      )}
    </span>
  )
}
