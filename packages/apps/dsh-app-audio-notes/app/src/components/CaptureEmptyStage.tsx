import React from 'react'
import {
  AlertCircle,
  Check,
  ExternalLink,
  FileAudio,
  Layers,
  Mic,
  MonitorSpeaker,
  Radio,
  RefreshCw,
  Upload,
} from 'lucide-react'
import { UiSelect } from 'dsh-app-center-ui'
import type { AudioCaptureSource, AudioSourcesResult } from '../env'

export interface CaptureEmptyStageProps {
  source: AudioCaptureSource
  targetPid: number | null
  sourcesInfo: AudioSourcesResult | null
  loadingSources: boolean
  starting: boolean
  error: string | null
  missingPermission: 'microphone' | 'system-audio' | 'screen-recording' | null
  onSourceChange: (src: AudioCaptureSource) => void
  onTargetPidChange: (pid: number | null) => void
  onRefreshSources: () => void
  onStartCapture: () => void
  onPickImportFiles: () => void
  onOpenPermissionSettings: (perm: 'microphone' | 'system-audio' | 'screen-recording') => void
}

const SOURCE_OPTIONS: Array<{
  id: AudioCaptureSource
  label: string
  hint: string
  icon: React.ReactNode
}> = [
  {
    id: 'both',
    label: '组合录制',
    hint: '麦克风 + Mac 声音，双轨自动区分「我 / 对方」',
    icon: <Layers size={16} strokeWidth={1.8} />,
  },
  {
    id: 'mic',
    label: '仅麦克风',
    hint: '适合面谈、口述灵感、现场会议与语音备忘',
    icon: <Mic size={16} strokeWidth={1.8} />,
  },
  {
    id: 'system',
    label: '仅 Mac 声音',
    hint: '适合录播客、网课视频、在线宣讲与系统外放',
    icon: <MonitorSpeaker size={16} strokeWidth={1.8} />,
  },
]

export function CaptureEmptyStage({
  source,
  targetPid,
  sourcesInfo,
  loadingSources,
  starting,
  error,
  missingPermission,
  onSourceChange,
  onTargetPidChange,
  onRefreshSources,
  onStartCapture,
  onPickImportFiles,
  onOpenPermissionSettings,
}: CaptureEmptyStageProps) {
  const needsSystemAudio = source === 'system' || source === 'both'
  const appOptions = [
    { value: 'all', label: '全部 Mac 系统声音（推荐）' },
    ...(sourcesInfo?.apps ?? []).map((app) => ({
      value: String(app.pid),
      label: `${app.name}${app.isAudioActive ? '（正在播放音频）' : ''}`,
    })),
  ]

  const backendLabel =
    sourcesInfo?.systemAudioBackend === 'coreaudio-tap'
      ? 'CoreAudio Process Tap · 免屏幕录制权限'
      : 'ScreenCaptureKit 纯音频内录'

  return (
    <div className="an-empty-stage">
      <div className="an-capture-tray">
        <div className="an-capture-card">
          <div className="an-capture-header">
            <div className="an-capture-emblem" aria-hidden="true">
              <Radio size={17} strokeWidth={2} />
            </div>
            <div className="an-capture-heading-copy">
              <h1 className="an-capture-title">开始一段新的听记</h1>
              <p className="an-capture-sub">
                边录边实时生成带时间戳的逐字稿，自动提炼要点、待办并支持随时追问。
              </p>
            </div>
          </div>

          <div className="an-source-grid" role="radiogroup" aria-label="选择录音来源">
            {SOURCE_OPTIONS.map((opt) => {
              const active = source === opt.id
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  className={`an-source-option${active ? ' is-selected' : ''}`}
                  onClick={() => onSourceChange(opt.id)}
                >
                  <div className="an-source-option-top">
                    <span className="an-source-option-icon">{opt.icon}</span>
                    <span className="an-source-option-label">{opt.label}</span>
                    {active && (
                      <span className="an-source-check" aria-hidden="true">
                        <Check size={11} strokeWidth={2.6} />
                      </span>
                    )}
                  </div>
                  <div className="an-source-option-hint">{opt.hint}</div>
                </button>
              )
            })}
          </div>

          {needsSystemAudio && (
            <div className="an-target-app-row">
              <div className="an-target-app-label">
                <span>系统音频范围</span>
                <span className="an-backend-note">{backendLabel}</span>
              </div>
              <div className="an-target-app-controls">
                <div style={{ flex: 1, minWidth: 0 }}>
                  <UiSelect
                    fullWidth
                    value={targetPid ? String(targetPid) : 'all'}
                    options={appOptions}
                    onChange={(val) => {
                      if (val === 'all') onTargetPidChange(null)
                      else {
                        const n = Number.parseInt(val, 10)
                        onTargetPidChange(Number.isFinite(n) && n > 0 ? n : null)
                      }
                    }}
                  />
                </div>
                <button
                  type="button"
                  className="an-btn an-btn-secondary an-btn-icon"
                  onClick={onRefreshSources}
                  disabled={loadingSources}
                  title="刷新运行中的应用列表"
                  aria-label="刷新运行中的应用列表"
                >
                  <RefreshCw size={14} className={loadingSources ? 'an-spin' : ''} />
                </button>
              </div>
            </div>
          )}

          {error && (
            <div className="an-alert-box" role="alert">
              <AlertCircle size={15} />
              <div className="an-alert-body">
                <span>{error}</span>
                {missingPermission && (
                  <button
                    type="button"
                    className="an-link-btn"
                    onClick={() => onOpenPermissionSettings(missingPermission)}
                  >
                    <span>前往系统设置授权</span>
                    <ExternalLink size={12} />
                  </button>
                )}
              </div>
            </div>
          )}

          <div className="an-capture-cta-row">
            <button
              type="button"
              className="an-btn an-btn-primary an-btn-lg"
              onClick={onStartCapture}
              disabled={starting}
            >
              <span className="an-rec-dot-btn" />
              <span>{starting ? '正在启动采集…' : '开始实时录制'}</span>
            </button>
            <span className="an-cta-tip">
              按 <kbd className="an-kbd">⌥</kbd><kbd className="an-kbd">⇧</kbd><kbd className="an-kbd">T</kbd> 随时呼出悬浮胶囊
            </span>
          </div>
        </div>

        <div
          className="an-dropzone-card"
          role="button"
          tabIndex={0}
          onClick={onPickImportFiles}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              onPickImportFiles()
            }
          }}
        >
          <div className="an-dropzone-icon">
            <FileAudio size={18} strokeWidth={1.8} />
          </div>
          <div className="an-dropzone-copy">
            <div className="an-dropzone-title">拖入或选择本地音视频文件</div>
            <div className="an-dropzone-sub">
              支持 MP3、M4A、WAV、FLAC、AAC、OGG，以及 MP4 / MOV / MKV / WebM 视频自动抽音轨转写
            </div>
          </div>
          <span className="an-btn an-btn-secondary an-btn-sm">
            <Upload size={13} />
            <span>选择文件</span>
          </span>
        </div>

        <div className="an-feature-strip" aria-label="核心能力">
          <span>边录边出字幕 · 自动区分我 / 对方</span>
          <span className="an-dot-sep">·</span>
          <span>点击文字精准跳播原音</span>
          <span className="an-dot-sep">·</span>
          <span>5 场景要点纪要与跨录音问答</span>
        </div>
      </div>
    </div>
  )
}
