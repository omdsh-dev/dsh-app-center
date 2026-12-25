/**
 * Unified Dual-Mode Voice Input (`VoiceButton.tsx`):
 * - Supports BOTH Hold-to-Talk (>= 320ms) AND Click-to-Talk (< 320ms quick tap locks
 *   into hands-free recording with inline Stop + `×` Cancel + Esc).
 * - Automatically prioritizes the zero-TCC DSH Helper mic backend
 *   (`window.DSHApp.stt.recordStart` / `recordLevel` / `recordStop` / `recordCancel`),
 *   then `DSHApp.stt.startRecording`, and falls back cleanly to Browser Web Audio API
 *   recording + `transcribeAudio` callback.
 * - Strict containment guarantee: all states render inside the capsule with zero overflow.
 */
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { AlertCircleIcon, CloseIcon, MicIcon, QuietSpinner, StopIcon } from './icons'
import type { DshAppGlobalLike, DshSttHelperLike, DuiLocale, VoiceInputMode } from './types'
import { startBrowserVoiceRecording, type BrowserRecorderSession } from './wav'

export interface VoiceButtonProps {
  onTranscript: (text: string) => void
  /** Optional custom WAV transcription handler (used in DSH Client or standalone panels). */
  transcribeAudio?: (wavBase64: string) => Promise<string>
  /** Optional explicit DSH STT helper handle (defaults to `window.DSHApp?.stt`). */
  sttHelper?: DshSttHelperLike
  /** Force enable/disable speech availability (auto-detected if omitted). */
  available?: boolean
  disabled?: boolean
  compact?: boolean
  /** Render icon-only in idle state, expanding smoothly into capsule while recording. */
  iconOnly?: boolean
  mode?: VoiceInputMode
  locale?: DuiLocale
  className?: string
}

type VoicePhase = 'idle' | 'starting' | 'recording' | 'transcribing' | 'error'
type RecordStyle = 'hold' | 'locked'

interface ActiveVoiceHandle {
  stop: () => Promise<string>
  cancel: () => Promise<void>
}

const HOLD_THRESHOLD_MS = 320
const ERROR_AUTO_CLEAR_MS = 2800
const BAR_MULTIPLIERS = [0.55, 0.95, 0.72, 1, 0.6]

function getGlobalStt(override?: DshSttHelperLike): DshSttHelperLike | undefined {
  if (override) return override
  if (typeof globalThis === 'undefined') return undefined
  const g = globalThis as unknown as { DSHApp?: DshAppGlobalLike }
  return g.DSHApp?.stt
}

function extractTranscriptText(res: unknown): string {
  if (!res || typeof res !== 'object') return ''
  const rec = res as Record<string, unknown>
  const nested = rec.value && typeof rec.value === 'object' ? (rec.value as Record<string, unknown>) : null
  const text = rec.text ?? rec.transcript ?? nested?.text ?? nested?.transcript ?? ''
  return typeof text === 'string' ? text.trim() : ''
}

export function VoiceButton({
  onTranscript,
  transcribeAudio,
  sttHelper,
  available,
  disabled = false,
  compact = false,
  iconOnly = false,
  mode = 'hybrid',
  locale = 'zh',
  className,
}: VoiceButtonProps) {
  const [phase, setPhase] = useState<VoicePhase>('idle')
  const [recordStyle, setRecordStyle] = useState<RecordStyle>('hold')
  const [level, setLevel] = useState(0)
  const [elapsedSec, setElapsedSec] = useState(0)
  const [errorState, setErrorState] = useState<{ short: string; detail: string } | null>(null)

  const handleRef = useRef<ActiveVoiceHandle | null>(null)
  const phaseRef = useRef<VoicePhase>('idle')
  const recordStyleRef = useRef<RecordStyle>('hold')
  const pressStartedAtRef = useRef(0)
  const recStartedAtRef = useRef(0)
  const releasedDuringStartRef = useRef<'none' | 'lock' | 'finish' | 'cancel'>('none')
  const timerRef = useRef<number | null>(null)
  const levelTimerRef = useRef<number | null>(null)
  const errorTimerRef = useRef<number | null>(null)

  phaseRef.current = phase
  recordStyleRef.current = recordStyle

  const resolvedStt = getGlobalStt(sttHelper)
  const hasHelperMic = Boolean(resolvedStt?.recordStart && resolvedStt?.recordStop)
  const hasSdkStartRecording = Boolean(resolvedStt?.startRecording)
  const hasBrowserFallback =
    typeof navigator !== 'undefined' &&
    Boolean(navigator.mediaDevices?.getUserMedia) &&
    Boolean(transcribeAudio || resolvedStt?.transcribe)

  const canUseSpeech =
    available !== undefined ? available : hasHelperMic || hasSdkStartRecording || hasBrowserFallback

  const clearTimers = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current)
      timerRef.current = null
    }
    if (levelTimerRef.current !== null) {
      window.clearInterval(levelTimerRef.current)
      levelTimerRef.current = null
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

  useEffect(() => {
    return () => {
      clearTimers()
      clearErrorTimer()
      void handleRef.current?.cancel().catch(() => {})
      handleRef.current = null
    }
  }, [clearTimers, clearErrorTimer])

  const startUnifiedRecording = useCallback(async (): Promise<ActiveVoiceHandle> => {
    const stt = getGlobalStt(sttHelper)

    // 1. Zero-TCC DSH Helper Mic API (`DSHApp.stt.recordStart` / `recordLevel` / `recordStop` / `recordCancel`)
    if (stt?.recordStart && stt?.recordStop) {
      const startRes = await stt.recordStart()
      if (startRes && startRes.ok === false) {
        throw new Error('HELPER_MIC_START_FAILED')
      }
      if (stt.recordLevel) {
        levelTimerRef.current = window.setInterval(() => {
          void stt
            .recordLevel?.()
            .then((lv) => {
              if (lv && typeof lv.level === 'number') {
                setLevel(Math.max(0, Math.min(1, lv.level)))
              }
            })
            .catch(() => {})
        }, 100)
      }
      return {
        stop: async () => {
          const res = await stt.recordStop!({ transcribe: !transcribeAudio })
          const directText = extractTranscriptText(res)
          if (directText) return directText
          if (res?.wavBase64 && transcribeAudio) {
            return (await transcribeAudio(res.wavBase64)).trim()
          }
          if (res?.wavBase64 && stt.transcribe) {
            return extractTranscriptText(await stt.transcribe({ wavBase64: res.wavBase64 }))
          }
          if (res?.durationMs !== undefined && res.durationMs < 250) {
            throw new Error('RECORDING_TOO_SHORT')
          }
          return ''
        },
        cancel: async () => {
          await stt.recordCancel?.().catch(() => {})
        },
      }
    }

    // 2. SDK `DSHApp.stt.startRecording` (legacy bridge / native shell wrapper)
    if (stt?.startRecording && !transcribeAudio) {
      const sdkHandle = await stt.startRecording({
        onLevel: (rms) => setLevel(Math.max(0, Math.min(1, rms))),
      })
      return {
        stop: async () => extractTranscriptText(await sdkHandle.stop()),
        cancel: async () => {
          await sdkHandle.cancel().catch(() => {})
        },
      }
    }

    // 3. Browser Web Audio API fallback (16kHz PCM WAV)
    const browserRec: BrowserRecorderSession = await startBrowserVoiceRecording((rms) => {
      setLevel(rms)
    })
    return {
      stop: async () => {
        const wav = await browserRec.stop()
        if (transcribeAudio) {
          return (await transcribeAudio(wav.audioBase64)).trim()
        }
        if (stt?.transcribe) {
          return extractTranscriptText(await stt.transcribe({ wavBase64: wav.audioBase64 }))
        }
        throw new Error('SPEECH_UNAVAILABLE')
      },
      cancel: async () => {
        browserRec.cancel()
      },
    }
  }, [sttHelper, transcribeAudio])

  const finishRecording = useCallback(async () => {
    clearTimers()
    const handle = handleRef.current
    handleRef.current = null
    if (!handle) {
      setPhase('idle')
      setElapsedSec(0)
      setLevel(0)
      return
    }
    setPhase('transcribing')
    setLevel(0)
    try {
      const text = (await handle.stop()).trim()
      if (!text) {
        showInlineError(locale === 'en' ? 'No speech detected' : '未识别到语音')
      } else {
        setErrorState(null)
        setPhase('idle')
        onTranscript(text)
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      if (msg === 'RECORDING_TOO_SHORT') {
        showInlineError(locale === 'en' ? 'Too short' : '说话时间过短')
      } else if (msg === 'SPEECH_UNAVAILABLE') {
        showInlineError(locale === 'en' ? 'Voice unavailable' : '语音不可用')
      } else {
        showInlineError(locale === 'en' ? 'Transcription failed' : '语音识别失败', msg)
      }
    } finally {
      setElapsedSec(0)
    }
  }, [clearTimers, locale, onTranscript, showInlineError])

  const cancelRecording = useCallback(() => {
    clearTimers()
    clearErrorTimer()
    if (phaseRef.current === 'starting') {
      releasedDuringStartRef.current = 'cancel'
    }
    const handle = handleRef.current
    handleRef.current = null
    if (handle) {
      void handle.cancel().catch(() => {})
    }
    setErrorState(null)
    setPhase('idle')
    setLevel(0)
    setElapsedSec(0)
  }, [clearErrorTimer, clearTimers])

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
        const handle = await startUnifiedRecording()
        const pendingAction = releasedDuringStartRef.current as 'none' | 'lock' | 'finish' | 'cancel'
        releasedDuringStartRef.current = 'none'

        if (pendingAction === 'cancel') {
          clearTimers()
          await handle.cancel().catch(() => {})
          setPhase('idle')
          return
        }

        handleRef.current = handle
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
        timerRef.current = window.setInterval(() => {
          setElapsedSec((Date.now() - recStartedAtRef.current) / 1000)
        }, 100)
      } catch (err) {
        clearTimers()
        releasedDuringStartRef.current = 'none'
        const msg = err instanceof Error ? err.message : String(err)
        if (/Permission|NotAllowed|denied/i.test(msg)) {
          showInlineError(locale === 'en' ? 'Mic denied' : '麦克风无权限', msg)
        } else {
          showInlineError(locale === 'en' ? 'Mic unavailable' : '麦克风不可用', msg)
        }
      }
    },
    [canUseSpeech, clearErrorTimer, clearTimers, disabled, finishRecording, locale, showInlineError, startUnifiedRecording],
  )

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

  const handlePointerDown = useCallback(
    (event: React.PointerEvent<HTMLButtonElement>) => {
      if (event.button !== 0 && event.pointerType === 'mouse') return
      event.preventDefault()
      if (disabled || !canUseSpeech || phaseRef.current === 'transcribing') return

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
        /* ignore */
      }
      void beginRecording('hold')
    },
    [beginRecording, cancelRecording, canUseSpeech, disabled, finishRecording, mode],
  )

  const handlePointerUp = useCallback(
    (event: React.PointerEvent<HTMLButtonElement>) => {
      try {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId)
        }
      } catch {
        /* ignore */
      }
      if (mode === 'toggle' || recordStyleRef.current === 'locked') return
      const heldMs = Date.now() - pressStartedAtRef.current

      if (phaseRef.current === 'starting') {
        if (mode === 'hybrid' && heldMs < HOLD_THRESHOLD_MS) {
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
          setRecordStyle('locked')
          recordStyleRef.current = 'locked'
        } else {
          void finishRecording()
        }
      }
    },
    [finishRecording, mode],
  )

  const handleKeyDown = useCallback(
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

  const handleKeyUp = useCallback(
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

  const isLocked = phase === 'recording' && recordStyle === 'locked'
  const isHold = phase === 'recording' && recordStyle === 'hold'
  const capsuleState = !canUseSpeech
    ? 'unavailable'
    : phase === 'recording'
      ? isLocked
        ? 'recording-locked'
        : 'recording'
      : phase

  const idleLabel =
    locale === 'en'
      ? mode === 'hold'
        ? 'Hold to speak'
        : mode === 'toggle'
          ? 'Voice'
          : 'Tap or hold'
      : mode === 'hold'
        ? '按住说话'
        : mode === 'toggle'
          ? '点击说话'
          : '按住/点按说话'

  const tooltip = !canUseSpeech
    ? locale === 'en'
      ? 'Voice input unavailable'
      : '语音输入暂不可用'
    : phase === 'error' && errorState
      ? errorState.detail
      : isLocked
        ? locale === 'en'
          ? 'Click to finish (Esc cancels)'
          : '点击完成（Esc 取消）'
        : isHold
          ? locale === 'en'
            ? 'Release to transcribe'
            : '松开完成识别'
          : locale === 'en'
            ? 'Hold to speak or tap to lock recording'
            : '按住说话松开完成，或轻点开启连续录音'

  const rootClasses = [
    'dui-voice-capsule',
    compact ? 'dui-voice-capsule-compact' : '',
    iconOnly && phase === 'idle' ? 'dui-voice-capsule-icon' : '',
    className || '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <span className={rootClasses} data-state={capsuleState} title={tooltip}>
      <button
        type="button"
        className="dui-voice-main"
        disabled={disabled || !canUseSpeech || phase === 'transcribing'}
        aria-label={tooltip}
        aria-pressed={phase === 'recording'}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          if (recordStyleRef.current !== 'locked') cancelRecording()
        }}
        onKeyDown={handleKeyDown}
        onKeyUp={handleKeyUp}
      >
        {phase === 'starting' || phase === 'transcribing' ? (
          <>
            <QuietSpinner size={13} />
            <span className="dui-voice-text">
              {phase === 'starting'
                ? locale === 'en'
                  ? 'Starting…'
                  : '准备中…'
                : locale === 'en'
                  ? 'Transcribing…'
                  : '识别中…'}
            </span>
          </>
        ) : phase === 'recording' ? (
          <>
            {isLocked ? (
              <span className="dui-voice-stop-dot" aria-hidden="true">
                <StopIcon size={8} />
              </span>
            ) : (
              <span className="dui-voice-rec-dot" aria-hidden="true" />
            )}
            <span className="dui-voice-bars" aria-hidden="true">
              {BAR_MULTIPLIERS.map((mult, idx) => {
                const px = Math.round(4 + Math.min(1, level * mult + 0.14) * 10)
                return <span key={idx} className="dui-voice-bar" style={{ height: `${px}px` }} />
              })}
            </span>
            <span className="dui-voice-timer dui-num">{elapsedSec.toFixed(1)}s</span>
            <span className="dui-voice-hint">
              {isLocked
                ? locale === 'en'
                  ? 'Done'
                  : '点击完成'
                : locale === 'en'
                  ? 'Release'
                  : '松开完成'}
            </span>
          </>
        ) : phase === 'error' && errorState ? (
          <>
            <AlertCircleIcon size={13} />
            <span className="dui-voice-text" role="alert">
              {errorState.short}
            </span>
          </>
        ) : (
          <>
            <MicIcon size={14} />
            {!iconOnly && (
              <span className="dui-voice-text">
                {!canUseSpeech ? (locale === 'en' ? 'No mic' : '语音不可用') : idleLabel}
              </span>
            )}
          </>
        )}
      </button>

      {isLocked && (
        <button
          type="button"
          className="dui-voice-cancel"
          aria-label={locale === 'en' ? 'Cancel recording' : '取消录音'}
          title={locale === 'en' ? 'Cancel recording' : '取消录音'}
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
