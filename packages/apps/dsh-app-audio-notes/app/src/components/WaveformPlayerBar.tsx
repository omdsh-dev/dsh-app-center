import React, { useMemo, useRef } from 'react'
import {
  BookmarkPlus,
  ExternalLink,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Square,
  Volume2,
  VolumeX,
} from 'lucide-react'
import {
  UiBadge,
  UiButton,
} from 'dsh-app-center-ui'
import {
  formatTimeMs,
  sourceDisplayLabel,
  type AudioNoteRecord,
  type LiveCaptureState,
} from '../types'

export interface WaveformPlayerBarProps {
  record: AudioNoteRecord
  liveCapture: LiveCaptureState
  audioUrl: string | null
  currentTimeMs: number
  durationMs: number
  playing: boolean
  playbackRate: number
  muted: boolean
  onTogglePlay: () => void
  onSeek: (ms: number) => void
  onCycleRate: () => void
  onToggleMute: () => void
  onAddBookmark: () => void
  onPauseCapture: () => void
  onResumeCapture: () => void
  onStopCapture: () => void
  onOpenCapsule: () => void
}

export function WaveformPlayerBar({
  record,
  liveCapture,
  audioUrl,
  currentTimeMs,
  durationMs,
  playing,
  playbackRate,
  muted,
  onTogglePlay,
  onSeek,
  onCycleRate,
  onToggleMute,
  onAddBookmark,
  onPauseCapture,
  onResumeCapture,
  onStopCapture,
  onOpenCapsule,
}: WaveformPlayerBarProps) {
  const isThisLive = liveCapture.active && liveCapture.recordId === record.id
  const barTrackRef = useRef<HTMLDivElement | null>(null)

  // Responsive SVG waveform bars (scales cleanly to any container width with zero overflow)
  const bars = useMemo(() => {
    const count = 48
    const total = Math.max(1, durationMs || record.durationMs || 1)
    let seed = 0
    for (let i = 0; i < record.id.length; i += 1) {
      seed = (seed * 31 + record.id.charCodeAt(i)) >>> 0
    }
    const segHits = new Array<number>(count).fill(0)
    for (const seg of record.segments) {
      const idx = Math.min(count - 1, Math.max(0, Math.floor((seg.startMs / total) * count)))
      segHits[idx] = Math.min(1, (segHits[idx] ?? 0) + 0.45)
    }
    const heights: number[] = []
    for (let i = 0; i < count; i += 1) {
      seed = (seed * 1664525 + 1013904223) >>> 0
      const rnd = (seed % 100) / 100
      const activity = segHits[i] ?? 0
      heights.push(Math.round(5 + rnd * 12 + activity * 7))
    }
    return heights
  }, [record.id, record.segments.length, durationMs, record.durationMs])

  const effectiveDuration = Math.max(durationMs, record.durationMs, 1)
  const progressRatio = Math.max(0, Math.min(1, currentTimeMs / effectiveDuration))
  const micBarPct = Math.round(Math.min(1, Math.max(0.04, liveCapture.micLevel)) * 100)
  const sysBarPct = Math.round(Math.min(1, Math.max(0.04, liveCapture.systemLevel)) * 100)

  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = barTrackRef.current
    if (!el || effectiveDuration <= 1) return
    const rect = el.getBoundingClientRect()
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)))
    onSeek(Math.round(ratio * effectiveDuration))
  }

  if (isThisLive) {
    return (
      <div className="an-player-bar is-live" role="region" aria-label="实时录制控制条">
        <div className="an-live-top-row">
          <div className="an-live-status">
            <span className={`an-live-indicator${liveCapture.paused ? ' is-paused' : ''}`} />
            <span className="an-live-clock an-tabular">{formatTimeMs(liveCapture.durationMs)}</span>
            <UiBadge tone={liveCapture.paused ? 'warning' : 'danger'} size="sm" className="an-live-source-pill">
              {sourceDisplayLabel(liveCapture.source, liveCapture.sourceAppName)}
            </UiBadge>
          </div>

          <div className="an-dual-meters" aria-label="实时音量电平">
            {(liveCapture.source === 'mic' || liveCapture.source === 'both') && (
              <div className="an-meter-item">
                <span className="an-meter-label">我</span>
                <div className="an-meter-track">
                  <div className="an-meter-fill" style={{ width: `${micBarPct}%` }} />
                </div>
              </div>
            )}
            {(liveCapture.source === 'system' || liveCapture.source === 'both') && (
              <div className="an-meter-item">
                <span className="an-meter-label">系统</span>
                <div className="an-meter-track">
                  <div className="an-meter-fill is-sys" style={{ width: `${sysBarPct}%` }} />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="an-live-controls">
          <UiButton
            variant="secondary"
            size="sm"
            icon={<BookmarkPlus size={13.5} />}
            onClick={onAddBookmark}
            title="在当前时间点打重点标记"
          >
            打标记
          </UiButton>
          <UiButton
            variant="secondary"
            size="sm"
            icon={liveCapture.paused ? <Play size={13.5} /> : <Pause size={13.5} />}
            onClick={liveCapture.paused ? onResumeCapture : onPauseCapture}
          >
            {liveCapture.paused ? '继续' : '暂停'}
          </UiButton>
          <UiButton
            variant="danger"
            size="sm"
            icon={<Square size={11.5} fill="currentColor" />}
            onClick={onStopCapture}
          >
            结束
          </UiButton>
          <UiButton
            variant="ghost"
            size="sm"
            iconOnly
            icon={<ExternalLink size={14} />}
            onClick={onOpenCapsule}
            title="切换迷你悬浮胶囊 (Alt+Shift+T)"
            aria-label="切换迷你悬浮胶囊"
          />
        </div>
      </div>
    )
  }

  const svgWidth = bars.length * 5
  return (
    <div className="an-player-bar">
      <div className="an-playback-controls">
        <button
          type="button"
          className="an-play-circle"
          onClick={onTogglePlay}
          disabled={!audioUrl}
          aria-label={playing ? '暂停播放' : '播放音频'}
          title={audioUrl ? (playing ? '暂停 (Space)' : '播放 (Space)') : '无可用本地音频文件'}
        >
          {playing ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
        </button>
        <button
          type="button"
          className="an-icon-btn an-hide-narrow"
          disabled={!audioUrl}
          onClick={() => onSeek(Math.max(0, currentTimeMs - 10_000))}
          title="后退 10 秒"
          aria-label="后退 10 秒"
        >
          <RotateCcw size={14} />
        </button>
        <button
          type="button"
          className="an-icon-btn an-hide-narrow"
          disabled={!audioUrl}
          onClick={() => onSeek(Math.min(effectiveDuration, currentTimeMs + 10_000))}
          title="前进 10 秒"
          aria-label="前进 10 秒"
        >
          <RotateCw size={14} />
        </button>
      </div>

      <div className="an-waveform-wrap">
        <span className="an-time-label an-tabular">{formatTimeMs(currentTimeMs)}</span>
        <div
          ref={barTrackRef}
          className={`an-waveform-track${audioUrl ? '' : ' is-disabled'}`}
          onClick={audioUrl ? handleTrackClick : undefined}
          role="slider"
          aria-label="音频播放进度"
          aria-valuemin={0}
          aria-valuemax={effectiveDuration}
          aria-valuenow={currentTimeMs}
          tabIndex={0}
        >
          <svg
            className="an-waveform-svg"
            viewBox={`0 0 ${svgWidth} 26`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {bars.map((h, i) => {
              const barPos = (i + 0.5) / bars.length
              const played = barPos <= progressRatio
              const y = (26 - h) / 2
              return (
                <rect
                  key={i}
                  x={i * 5 + 1}
                  y={y}
                  width={2.6}
                  height={h}
                  rx={1.3}
                  className={played ? 'an-wf-rect is-played' : 'an-wf-rect'}
                />
              )
            })}
          </svg>
          {record.bookmarks.map((bm) => {
            const pct = Math.max(0, Math.min(100, (bm.timeMs / effectiveDuration) * 100))
            return (
              <button
                key={bm.id}
                type="button"
                className="an-wf-bookmark"
                style={{ left: `${pct}%` }}
                title={`${formatTimeMs(bm.timeMs)} · ${bm.label}`}
                onClick={(e) => {
                  e.stopPropagation()
                  onSeek(bm.timeMs)
                }}
              />
            )
          })}
        </div>
        <span className="an-time-label an-tabular">{formatTimeMs(effectiveDuration)}</span>
      </div>

      <div className="an-playback-extras">
        <button
          type="button"
          className="an-rate-btn an-tabular"
          onClick={onCycleRate}
          disabled={!audioUrl}
          title="切换播放倍速"
        >
          {playbackRate}x
        </button>
        <button
          type="button"
          className="an-icon-btn"
          onClick={onToggleMute}
          disabled={!audioUrl}
          title={muted ? '取消静音' : '静音'}
          aria-label={muted ? '取消静音' : '静音'}
        >
          {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
        </button>
        <button
          type="button"
          className="an-icon-btn"
          onClick={onAddBookmark}
          title="标记当前时间点"
          aria-label="标记当前时间点"
        >
          <BookmarkPlus size={14} />
        </button>
      </div>
    </div>
  )
}
