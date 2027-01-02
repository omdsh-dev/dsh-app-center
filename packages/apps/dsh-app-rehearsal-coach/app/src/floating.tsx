/**
 * 实战演练 Compact Non-Activating Floating Teleprompter & Live Coach Pill
 * (`ui/floating.html` -> `ui/dist/floating.js`, 340 × 156 px).
 *
 * Designed for fullscreen Keynote / PowerPoint / Zoom rehearsal:
 *   - Live elapsed timer + current slide pace badge
 *   - Current coach cue / follow-up question + subtle auto-listen status / pacing hint
 *   - 1-click 「同步当前 PPT 画面」 with main-window delegation + ack (ZERO duplicate captures!)
 *   - Auto-Listen sync: reflects main window VAD state & dispatches pause/resume/interrupt
 *     without fighting the main window for the Helper microphone; gracefully falls back to
 *     direct manual capture when auto-voice is off or main window is not running.
 */
import 'dsh-app-center-ui/styles.css'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { formatSecondsMmSs } from './analytics.ts'
import { summarizeSlideFrameWithVision } from './coach-engine.ts'
import {
  CloseXIcon,
  InterruptBoltIcon,
  MicIcon,
  PauseIcon,
  ScreenSyncIcon,
  StopCircleIcon,
} from './icons.tsx'
import {
  readFloatingSyncState,
  sendFloatingCommand,
  subscribeFloatingAcks,
  subscribeFloatingState,
} from './storage.ts'
import type { FloatingSyncState } from './types.ts'

const PANEL_W = 340
const PANEL_H = 156
const MAIN_ACK_WAIT_MS = 450

function applyFloatingTheme(theme: 'light' | 'dark'): void {
  document.documentElement.dataset.theme = theme
  document.documentElement.style.colorScheme = theme
  try {
    window.dshFloating?.setTheme?.(theme)
  } catch {
    // ignore
  }
}

function initFloatingTheme(): void {
  try {
    const qTheme = new URLSearchParams(window.location.search).get('theme')
    if (qTheme === 'dark' || qTheme === 'light') {
      applyFloatingTheme(qTheme)
    } else if (typeof window.matchMedia === 'function') {
      const mql = window.matchMedia('(prefers-color-scheme: dark)')
      applyFloatingTheme(mql.matches ? 'dark' : 'light')
      mql.addEventListener?.('change', (ev) => {
        if (!new URLSearchParams(window.location.search).get('theme')) {
          applyFloatingTheme(ev.matches ? 'dark' : 'light')
        }
      })
    }
  } catch {
    // ignore
  }
  window.addEventListener('message', (ev: MessageEvent) => {
    const data = ev.data as { type?: string; theme?: string } | null
    if (data && data.type === 'dsh-theme' && (data.theme === 'dark' || data.theme === 'light')) {
      applyFloatingTheme(data.theme)
    }
  })
}

function closeFloating(): void {
  try {
    window.dshFloating?.close?.()
  } catch {
    // ignore
  }
  void window.DSHApp?.floating?.close?.().catch(() => {})
}

function FloatingTeleprompterApp() {
  const [syncState, setSyncState] = useState<FloatingSyncState | null>(() => readFloatingSyncState())
  const [localElapsed, setLocalElapsed] = useState<number>(() => readFloatingSyncState()?.elapsedSec ?? 0)
  const [localCue, setLocalCue] = useState<string>('')
  const [syncingSlide, setSyncingSlide] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [isTranscribing, setIsTranscribing] = useState(false)
  const [miniLevels, setMiniLevels] = useState<number[]>([0.25, 0.45, 0.35, 0.5])

  const recordStartRef = useRef(0)
  const isRecordingRef = useRef(false)
  isRecordingRef.current = isRecording

  const pendingSyncRef = useRef<{
    requestId: string
    accepted: boolean
    onAccepted?: () => void
    onFinished?: (summary?: string) => void
  } | null>(null)

  useEffect(() => {
    try {
      window.dshFloating?.resize?.(PANEL_W, PANEL_H)
    } catch {
      // ignore
    }
    const unsubState = subscribeFloatingState((next) => {
      setSyncState(next)
      setLocalElapsed(next.elapsedSec)
      setLocalCue('')
    })
    const unsubAcks = subscribeFloatingAcks((ack) => {
      const pending = pendingSyncRef.current
      if (!pending || ack.requestId !== pending.requestId || ack.type !== 'rc:sync-slide') return
      if (ack.status === 'accepted') {
        pending.accepted = true
        pending.onAccepted?.()
      } else if (ack.status === 'done' || ack.status === 'error') {
        pending.onFinished?.(ack.summary)
      }
    })
    return () => {
      unsubState()
      unsubAcks()
    }
  }, [])

  // Keep timer ticking smoothly if rehearsal is running
  useEffect(() => {
    if (!syncState?.isRunning) return
    const t = window.setInterval(() => {
      setLocalElapsed((s) => s + 1)
    }, 1000)
    return () => window.clearInterval(t)
  }, [syncState?.isRunning])

  // Escape closes floating pill
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeFloating()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Poll live mic levels ONLY when floating pill itself is doing manual fallback recording
  useEffect(() => {
    if (!isRecording) return
    let alive = true
    const timer = window.setInterval(() => {
      void window.DSHApp?.stt?.recordLevel?.()
        .then((res) => {
          if (!alive) return
          const lvl = Math.max(0.2, Math.min(1, (res?.level ?? 0.25) * 1.9 + 0.15))
          setMiniLevels((prev) => [...prev.slice(1), lvl])
        })
        .catch(() => {})
    }, 95)
    return () => {
      alive = false
      window.clearInterval(timer)
    }
  }, [isRecording])

  /**
   * Single-owner slide capture/sync:
   *   1. Dispatches `rc:sync-slide` with a unique `requestId` to the main window.
   *   2. If the main window acknowledges (`status: 'accepted'`) within 450ms, the main window
   *      is sole owner of screen capture + Vision analysis (ZERO duplicate captures!).
   *   3. Only if NO ack arrives (main window closed/unloaded) does the floating pill execute
   *      local `capture.screen()` + `summarizeSlideFrameWithVision()` fallback.
   */
  const handleSyncSlide = useCallback(async () => {
    if (syncingSlide) return
    setSyncingSlide(true)

    const requestId = `sync_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`
    let resolveDone!: () => void
    const donePromise = new Promise<void>((resolve) => {
      resolveDone = resolve
    })

    let resolveAccepted!: (accepted: boolean) => void
    const acceptedPromise = new Promise<boolean>((resolve) => {
      resolveAccepted = resolve
    })

    const ackTimer = window.setTimeout(() => resolveAccepted(false), MAIN_ACK_WAIT_MS)
    let doneSafetyTimer = 0

    pendingSyncRef.current = {
      requestId,
      accepted: false,
      onAccepted: () => {
        window.clearTimeout(ackTimer)
        resolveAccepted(true)
      },
      onFinished: (summary) => {
        if (summary) setLocalCue(summary)
        if (doneSafetyTimer) window.clearTimeout(doneSafetyTimer)
        resolveDone()
      },
    }

    sendFloatingCommand({ type: 'rc:sync-slide', requestId, timestamp: Date.now() })

    try {
      const handledByMain = await acceptedPromise
      if (handledByMain) {
        doneSafetyTimer = window.setTimeout(() => resolveDone(), 14_000)
        await donePromise
        return
      }

      // Main window is not active/open — run local capture fallback inside floating pill
      const cap = await window.DSHApp?.capture?.screen?.({ mode: 'screen', maxDimension: 1280 })
      if (cap?.ok && cap.dataUrl) {
        const vision = await summarizeSlideFrameWithVision(
          cap.dataUrl,
          (syncState?.slideIndex ?? 0) + 1,
        )
        setLocalCue(`已同步《${vision.title}》· 建议追问：${vision.suggestedQuestion}`)
      }
    } catch {
      setLocalCue('同步当前画面失败，请检查屏幕录制权限。')
    } finally {
      window.clearTimeout(ackTimer)
      if (doneSafetyTimer) window.clearTimeout(doneSafetyTimer)
      if (pendingSyncRef.current?.requestId === requestId) {
        pendingSyncRef.current = null
      }
      setSyncingSlide(false)
    }
  }, [syncingSlide, syncState?.slideIndex])

  // Determine whether the main window is actively managing Hands-Free Auto-Listen
  const mainOwnsAutoListen = Boolean(
    syncState?.isRunning &&
      syncState?.autoVoice &&
      syncState.autoListenState !== 'off' &&
      syncState.autoListenState !== 'error',
  )

  const handleVoiceAction = useCallback(async () => {
    // When main window owns Auto-Listen, delegate cleanly — NEVER fight for the Helper mic!
    if (mainOwnsAutoListen) {
      if (syncState?.coachSpeaking) {
        sendFloatingCommand({ type: 'rc:interrupt', timestamp: Date.now() })
        setLocalCue('已打断 AI，直接开口回答即可…')
      } else if (syncState?.autoListenState === 'paused') {
        sendFloatingCommand({ type: 'rc:resume-auto-listen', timestamp: Date.now() })
        setLocalCue('已恢复自动聆听，直接开口即可')
      } else {
        sendFloatingCommand({ type: 'rc:pause-auto-listen', timestamp: Date.now() })
        setLocalCue('已静音暂停自动聆听')
      }
      return
    }

    if (isTranscribing) return

    // Manual mode fallback: stop recording and dispatch transcript to main workspace
    if (isRecordingRef.current) {
      const durationSec = Math.max(1, Math.round((Date.now() - recordStartRef.current) / 1000))
      setIsRecording(false)
      setIsTranscribing(true)
      try {
        const res = await window.DSHApp?.stt?.recordStop?.({ transcribe: true, language: 'zh' })
        const text = typeof res?.text === 'string' ? res.text.trim() : ''
        if (text) {
          sendFloatingCommand({
            type: 'rc:voice-answer',
            text,
            durationSec,
            timestamp: Date.now(),
          })
          setLocalCue(`已发送回答：${text.slice(0, 48)}${text.length > 48 ? '…' : ''}`)
        } else {
          setLocalCue('未识别到清晰语音，请再试一次。')
        }
      } catch {
        setLocalCue('语音转写失败，请检查 Helper 状态。')
      } finally {
        setIsTranscribing(false)
      }
      return
    }

    // Interrupt active TTS first if AI coach is speaking
    if (syncState?.coachSpeaking) {
      sendFloatingCommand({ type: 'rc:interrupt', timestamp: Date.now() })
    }

    try {
      const started = await window.DSHApp?.stt?.recordStart?.()
      if (started && started.ok === false) {
        setLocalCue(started.error || '无法启动麦克风')
        return
      }
      recordStartRef.current = Date.now()
      setIsRecording(true)
    } catch {
      setLocalCue('Helper 录音启动失败')
    }
  }, [
    isTranscribing,
    mainOwnsAutoListen,
    syncState?.autoListenState,
    syncState?.coachSpeaking,
  ])

  const autoSubHint = (() => {
    if (!mainOwnsAutoListen) return syncState?.microHint || ''
    if (syncState?.coachSpeaking) {
      return syncState.headphoneBargeIn
        ? 'AI 回答中 · 耳机模式开口可打断'
        : 'AI 回答中 · 点击右侧可打断'
    }
    if (syncState?.autoListenState === 'speaking') return '正在聆听你的回答…'
    if (syncState?.autoListenState === 'transcribing') return '正在识别语音…'
    if (syncState?.autoListenState === 'paused') return '自动聆听已暂停'
    return syncState?.microHint || '自动聆听中 · 直接开口即可'
  })()

  const cueText =
    localCue ||
    syncState?.currentCue ||
    '点击「同步 PPT 画面」跟随翻页，或开始语音演练。'
  const slideOver =
    Boolean(syncState && syncState.slideTotal > 0 && syncState.slideSpentSec > syncState.slideTargetSec)
  const paceText =
    syncState && syncState.slideTotal > 0
      ? `P${syncState.slideIndex + 1}/${syncState.slideTotal} · ${formatSecondsMmSs(syncState.slideSpentSec)}/${formatSecondsMmSs(syncState.slideTargetSec)}`
      : syncState?.title || '实战演练提词窗'

  const isSpeakingDot =
    isRecording || (mainOwnsAutoListen && syncState?.autoListenState === 'speaking')
  const isPausedDot = mainOwnsAutoListen && syncState?.autoListenState === 'paused'

  return (
    <div className="rcf-shell dui-root">
      <div
        className="rcf-head"
        onMouseDown={() => {
          try {
            window.dshFloating?.startDrag?.()
          } catch {
            // ignore
          }
        }}
      >
        <div className="rcf-head-left">
          <span
            className={`rcf-dot ${
              isSpeakingDot
                ? 'is-rec'
                : isPausedDot
                  ? 'is-paused'
                  : syncState?.isRunning
                    ? 'is-live'
                    : ''
            }`}
          />
          <span className="rcf-timer dsh-num">{formatSecondsMmSs(localElapsed)}</span>
          <span className={`rcf-pace-pill dsh-num ${slideOver ? 'is-over' : ''}`} title={paceText}>
            {paceText}
          </span>
        </div>
        <div className="rcf-head-actions">
          <button
            type="button"
            className="rcf-icon-btn"
            title="回到实战演练主窗口"
            aria-label="打开主窗口"
            onClick={() => {
              sendFloatingCommand({ type: 'rc:focus-main', timestamp: Date.now() })
              void window.DSHApp?.openAppCenter?.({ view: 'app' }).catch(() => {})
            }}
          >
            ↗
          </button>
          <button
            type="button"
            className="rcf-icon-btn"
            title="关闭浮窗 (Esc)"
            aria-label="关闭悬浮提词窗"
            onClick={closeFloating}
          >
            <CloseXIcon size={13} />
          </button>
        </div>
      </div>

      <div className="rcf-cue-box" role="status" aria-live="polite">
        <div className="rcf-cue-text">{cueText}</div>
        {autoSubHint && <div className="rcf-cue-sub">{autoSubHint}</div>}
      </div>

      <div className="rcf-actions">
        <button
          type="button"
          className="rcf-btn"
          disabled={syncingSlide}
          onClick={() => void handleSyncSlide()}
          title="CUA 截取当前 Keynote/PPT 画面并同步节奏"
        >
          <ScreenSyncIcon size={13} />
          <span>{syncingSlide ? '同步中…' : '同步当前 PPT 画面'}</span>
        </button>

        {mainOwnsAutoListen ? (
          <button
            type="button"
            className={`rcf-btn rcf-btn-voice ${
              syncState?.coachSpeaking
                ? 'is-interrupt'
                : syncState?.autoListenState === 'speaking'
                  ? 'is-recording'
                  : syncState?.autoListenState === 'paused'
                    ? ''
                    : 'is-listening'
            }`}
            onClick={() => void handleVoiceAction()}
          >
            {syncState?.coachSpeaking ? (
              <>
                <InterruptBoltIcon size={13} />
                <span>打断说话</span>
              </>
            ) : syncState?.autoListenState === 'paused' ? (
              <>
                <MicIcon size={13} />
                <span>恢复聆听</span>
              </>
            ) : syncState?.autoListenState === 'transcribing' ? (
              <>
                <MicIcon size={13} />
                <span>识别中…</span>
              </>
            ) : (
              <>
                <PauseIcon size={12} />
                <span>
                  {syncState?.autoListenState === 'speaking' ? '聆听中 · 暂停' : '静音暂停'}
                </span>
              </>
            )}
          </button>
        ) : (
          <button
            type="button"
            className={`rcf-btn rcf-btn-voice ${
              isRecording ? 'is-recording' : syncState?.coachSpeaking ? 'is-interrupt' : ''
            }`}
            disabled={isTranscribing}
            onClick={() => void handleVoiceAction()}
          >
            {isRecording ? (
              <>
                <StopCircleIcon size={13} />
                <span className="rcf-mini-bars" aria-hidden="true">
                  {miniLevels.map((lvl, i) => (
                    <span
                      key={i}
                      className="rcf-mini-bar"
                      style={{ height: `${Math.round(lvl * 100)}%` }}
                    />
                  ))}
                </span>
                <span>发送</span>
              </>
            ) : syncState?.coachSpeaking ? (
              <>
                <InterruptBoltIcon size={13} />
                <span>打断回答</span>
              </>
            ) : (
              <>
                <MicIcon size={13} />
                <span>{isTranscribing ? '识别中…' : '按住回答 / 打断'}</span>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  )
}

initFloatingTheme()
const mountEl = document.getElementById('floating-root')
if (mountEl) {
  createRoot(mountEl).render(<FloatingTeleprompterApp />)
}
