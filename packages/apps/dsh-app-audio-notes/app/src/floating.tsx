import React, { useCallback, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  BookmarkPlus,
  ChevronDown,
  ChevronUp,
  Layers,
  Maximize2,
  Mic,
  MonitorSpeaker,
  Pause,
  Play,
  Square,
  X,
} from 'lucide-react'
import type { AudioCaptureEvent, AudioCaptureSource } from './env'
import { broadcastSync, getSyncChannel } from './storage'
import { formatTimeMs, type LiveCaptureState } from './types'

const COLLAPSED_HEIGHT = 46
const EXPANDED_HEIGHT = 126
const CAPSULE_WIDTH = 340

function applyCapsuleTheme(theme: 'light' | 'dark'): void {
  document.documentElement.dataset.theme = theme
  document.documentElement.style.colorScheme = theme
  try {
    ;(window as unknown as { dshFloating?: { setTheme?: (t: string) => void } }).dshFloating?.setTheme?.(theme)
  } catch {
    // ignore
  }
}

function syncCapsuleTheme(): void {
  try {
    const qTheme = new URLSearchParams(window.location.search).get('theme')
    if (qTheme === 'dark' || qTheme === 'light') {
      applyCapsuleTheme(qTheme)
    } else if (typeof window.matchMedia === 'function') {
      const mql = window.matchMedia('(prefers-color-scheme: dark)')
      applyCapsuleTheme(mql.matches ? 'dark' : 'light')
      mql.addEventListener?.('change', (ev) => {
        if (!new URLSearchParams(window.location.search).get('theme')) {
          applyCapsuleTheme(ev.matches ? 'dark' : 'light')
        }
      })
    }
  } catch {
    // ignore
  }
  window.addEventListener('message', (ev: MessageEvent) => {
    const data = ev.data as { type?: string; theme?: string } | null
    if (data && data.type === 'dsh-theme' && (data.theme === 'dark' || data.theme === 'light')) {
      applyCapsuleTheme(data.theme)
    }
  })
}

syncCapsuleTheme()

function FloatingCapsuleApp() {
  const [source, setSource] = useState<AudioCaptureSource>('both')
  const [expanded, setExpanded] = useState(false)
  const [busy, setBusy] = useState(false)
  const [bookmarkFlash, setBookmarkFlash] = useState(false)
  const [state, setState] = useState<LiveCaptureState>({
    active: false,
    paused: false,
    captureId: null,
    recordId: null,
    source: 'both',
    durationMs: 0,
    micLevel: 0,
    systemLevel: 0,
    latestCaption: '',
    latestSpeaker: '',
  })

  useEffect(() => {
    const bridge = window.DSHApp
    if (!bridge?.audio) return

    void bridge.audio.getCaptureStatus().then((st) => {
      if (st?.active) {
        setState((prev) => ({
          ...prev,
          active: true,
          paused: Boolean(st.paused),
          captureId: st.captureId ?? null,
          recordId: st.recordId ?? null,
          source: st.source ?? prev.source,
          durationMs: st.durationMs ?? 0,
          micLevel: st.micLevel ?? 0,
          systemLevel: st.systemLevel ?? 0,
        }))
      }
    }).catch(() => {})

    const unsub = bridge.audio.onCaptureEvent((ev: AudioCaptureEvent) => {
      if (ev.event === 'started') {
        setState((prev) => ({
          ...prev,
          active: true,
          paused: false,
          captureId: ev.captureId ?? prev.captureId,
          recordId: ev.recordId ?? prev.recordId,
          source: ev.source ?? prev.source,
          durationMs: 0,
        }))
      } else if (ev.event === 'level') {
        setState((prev) => ({
          ...prev,
          active: true,
          paused: Boolean(ev.paused),
          durationMs: ev.durationMs ?? prev.durationMs,
          micLevel: ev.micLevel ?? 0,
          systemLevel: ev.systemLevel ?? 0,
        }))
      } else if (ev.event === 'paused' || ev.event === 'resumed') {
        setState((prev) => ({ ...prev, paused: ev.event === 'paused' }))
      } else if (ev.event === 'segment-transcribed' && ev.text?.trim()) {
        setState((prev) => ({
          ...prev,
          latestCaption: ev.text!.trim(),
          latestSpeaker: ev.track === 'system' ? '对方' : '我',
        }))
      } else if (ev.event === 'stopped' || ev.event === 'canceled') {
        setState((prev) => ({
          ...prev,
          active: false,
          paused: false,
          micLevel: 0,
          systemLevel: 0,
        }))
      }
    })

    const ch = getSyncChannel()
    const onSync = (ev: MessageEvent) => {
      const msg = ev.data as { type?: string; state?: LiveCaptureState }
      if (msg?.type === 'capture-state' && msg.state) {
        setState((prev) => ({ ...prev, ...msg.state }))
      }
    }
    ch?.addEventListener('message', onSync)

    return () => {
      unsub()
      ch?.removeEventListener('message', onSync)
    }
  }, [])

  const toggleExpand = useCallback(() => {
    setExpanded((prev) => {
      const next = !prev
      void window.DSHApp?.floating?.resize({
        width: CAPSULE_WIDTH,
        height: next ? EXPANDED_HEIGHT : COLLAPSED_HEIGHT,
        animate: true,
      })
      return next
    })
  }, [])

  const handleStart = async () => {
    const bridge = window.DSHApp
    if (!bridge?.audio || busy) return
    setBusy(true)
    try {
      const res = await bridge.audio.startCapture({ source, transcribe: true })
      if (res.ok) {
        setState((prev) => ({
          ...prev,
          active: true,
          paused: false,
          captureId: res.captureId ?? null,
          recordId: res.recordId ?? null,
          source,
          durationMs: 0,
        }))
      }
    } finally {
      setBusy(false)
    }
  }

  const handlePauseResume = async () => {
    const bridge = window.DSHApp
    if (!bridge?.audio) return
    if (state.paused) await bridge.audio.resumeCapture()
    else await bridge.audio.pauseCapture()
  }

  const handleStop = async () => {
    const bridge = window.DSHApp
    if (!bridge?.audio || busy) return
    setBusy(true)
    try {
      await bridge.audio.stopCapture()
    } finally {
      setBusy(false)
    }
  }

  const handleBookmark = () => {
    if (!state.recordId) return
    broadcastSync({
      type: 'capsule-bookmark',
      recordId: state.recordId,
      timeMs: state.durationMs,
      label: `重点标记 (${formatTimeMs(state.durationMs)})`,
    })
    setBookmarkFlash(true)
    window.setTimeout(() => setBookmarkFlash(false), 900)
  }

  const cycleSource = () => {
    const order: AudioCaptureSource[] = ['both', 'mic', 'system']
    setSource(order[(order.indexOf(source) + 1) % order.length] ?? 'both')
  }

  const micH = Math.max(20, Math.round(state.micLevel * 100))
  const sysH = Math.max(20, Math.round(state.systemLevel * 100))

  return (
    <div className="an-capsule-root">
      <div className="an-capsule-bar">
        {state.active ? (
          <>
            <div className="an-cap-left">
              <span className={`an-cap-dot${state.paused ? ' is-paused' : ''}`} />
              <div className="an-cap-eq" aria-hidden="true">
                <span style={{ height: `${micH}%` }} />
                <span style={{ height: `${Math.max(22, Math.round((micH + sysH) * 0.55))}%` }} />
                <span style={{ height: `${sysH}%` }} />
              </div>
              <span className="an-cap-time an-tabular">{formatTimeMs(state.durationMs)}</span>
            </div>

            <div className="an-cap-actions">
              <button
                type="button"
                className={`an-cap-btn${bookmarkFlash ? ' is-flash' : ''}`}
                onClick={handleBookmark}
                title="打重点标记"
                aria-label="打重点标记"
              >
                <BookmarkPlus size={14} strokeWidth={1.9} />
              </button>
              <button
                type="button"
                className="an-cap-btn"
                onClick={() => void handlePauseResume()}
                title={state.paused ? '继续录制' : '暂停录制'}
                aria-label={state.paused ? '继续录制' : '暂停录制'}
              >
                {state.paused ? <Play size={13} strokeWidth={2} /> : <Pause size={13} strokeWidth={2} />}
              </button>
              <button
                type="button"
                className="an-cap-btn is-stop"
                onClick={() => void handleStop()}
                disabled={busy}
                title="停止录制"
                aria-label="停止录制"
              >
                <Square size={10} fill="currentColor" strokeWidth={0} />
              </button>
              <button
                type="button"
                className="an-cap-btn"
                onClick={toggleExpand}
                title={expanded ? '收起字幕' : '展开实时字幕'}
                aria-label={expanded ? '收起字幕' : '展开实时字幕'}
              >
                {expanded ? <ChevronUp size={14} strokeWidth={2} /> : <ChevronDown size={14} strokeWidth={2} />}
              </button>
              <button
                type="button"
                className="an-cap-btn"
                onClick={() => {
                  const appApi = window.DSHApp?.app
                  if (typeof appApi?.openMainView === 'function') {
                    void appApi.openMainView()
                  } else {
                    void window.DSHApp?.window?.show?.()
                  }
                }}
                title="打开听记主界面"
                aria-label="打开听记主界面"
              >
                <Maximize2 size={13} strokeWidth={1.9} />
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="an-cap-left">
              <button
                type="button"
                className="an-cap-src-chip"
                onClick={cycleSource}
                title="点击切换音源（组合 / 麦克风 / Mac 声音）"
              >
                {source === 'both' ? (
                  <Layers size={13} />
                ) : source === 'mic' ? (
                  <Mic size={13} />
                ) : (
                  <MonitorSpeaker size={13} />
                )}
                <span>
                  {source === 'both' ? '组合录制' : source === 'mic' ? '仅麦克风' : 'Mac 声音'}
                </span>
              </button>
            </div>
            <div className="an-cap-actions">
              <button
                type="button"
                className="an-cap-start-btn"
                onClick={() => void handleStart()}
                disabled={busy}
              >
                <span className="an-cap-dot" />
                <span>开始听记</span>
              </button>
              <button
                type="button"
                className="an-cap-btn"
                onClick={() => void window.DSHApp?.floating?.close()}
                title="隐藏悬浮胶囊"
                aria-label="隐藏悬浮胶囊"
              >
                <X size={13} />
              </button>
            </div>
          </>
        )}
      </div>

      {expanded && state.active && (
        <div className="an-capsule-caption">
          {state.latestCaption ? (
            <>
              <span className="an-cap-speaker">{state.latestSpeaker || '转写'}</span>
              <span className="an-cap-text">{state.latestCaption}</span>
            </>
          ) : (
            <span className="an-cap-placeholder">正在实时监听音频，等待语音分段转写…</span>
          )}
        </div>
      )}
    </div>
  )
}

const rootEl = document.getElementById('root')
if (rootEl) {
  createRoot(rootEl).render(<FloatingCapsuleApp />)
}
