import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { createRoot } from 'react-dom/client'
import {
  BookMarked,
  Check,
  Download,
  FileAudio,
  FolderOpen,
  Mic,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  Radio,
  Upload,
} from 'lucide-react'
import {
  AppTopbar,
  ResizablePanel,
  UiBadge,
  UiButton,
  initUnifiedTopbar,
  readUnifiedTopbarState,
  type ChatMessage,
  type CitationTarget,
  type ContextChipItem,
  type DuiModelSelection,
  type HistorySessionItem,
  type LiveActivityState,
} from 'dsh-app-center-ui'
import {
  askTranscriptQuestionStream,
  generateAutoTitleAndTags,
  generateStructuredSummary,
  refineTranscriptSegments,
} from './ai-engine'
import { AiStudioPane } from './components/AiStudioPane'
import { CaptureEmptyStage } from './components/CaptureEmptyStage'
import { RecordSidebar, type SidebarFilter } from './components/RecordSidebar'
import { TranscriptStream } from './components/TranscriptStream'
import { WaveformPlayerBar } from './components/WaveformPlayerBar'
import type { AudioCaptureEvent, AudioCaptureSource, AudioImportEvent, AudioSourcesResult } from './env'
import { exportRecordToMarkdown, exportRecordToSrt, saveRecordToSuiji } from './exporters'
import {
  broadcastSync,
  createNewRecord,
  deleteRecord,
  getSyncChannel,
  loadQaSessions,
  loadRecord,
  loadRecordIndex,
  saveQaSessions,
  saveRecord,
  searchAllTranscripts,
} from './storage'
import {
  DEFAULT_APP_SETTINGS,
  formatTimeMs,
  parseTimestampToMs,
  sourceDisplayLabel,
  type AppSettingsValues,
  type AudioNoteIndexItem,
  type AudioNoteRecord,
  type AudioQaSession,
  type GlobalSearchRecordHit,
  type ImportProgressJob,
  type LiveCaptureState,
  type QaTurn,
  type SummaryTemplateId,
} from './types'

const PLAYBACK_RATES = [0.75, 1, 1.25, 1.5, 2]
const MODEL_STORAGE_KEY = 'dsh-audio-notes.model.v1'

function loadSavedAudioModel(): DuiModelSelection | null {
  try {
    if (typeof localStorage === 'undefined') return null
    const raw = localStorage.getItem(MODEL_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<DuiModelSelection>
    if (parsed && typeof parsed.provider === 'string' && typeof parsed.model === 'string') {
      const provider = parsed.provider.trim()
      const model = parsed.model.trim()
      if (provider && model) {
        return {
          provider,
          model,
          ...(typeof parsed.reasoningEffort === 'string' && parsed.reasoningEffort.trim()
            ? { reasoningEffort: parsed.reasoningEffort.trim() }
            : {}),
        }
      }
    }
  } catch {
    // ignore storage errors
  }
  return null
}

function saveAudioModel(model: DuiModelSelection | null): void {
  try {
    if (typeof localStorage === 'undefined') return
    if (!model) {
      localStorage.removeItem(MODEL_STORAGE_KEY)
      return
    }
    localStorage.setItem(MODEL_STORAGE_KEY, JSON.stringify(model))
  } catch {
    // ignore storage errors
  }
}
const SUPPORTED_EXT_LIST = [
  'mp3', 'm4a', 'wav', 'flac', 'aac', 'ogg', 'opus', 'caf', 'aiff', 'aif', 'mp4', 'mov', 'm4v', 'mkv', 'webm',
]

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

function defaultCaptureTitle(source: AudioCaptureSource, appName?: string): string {
  const now = new Date()
  const stamp = `${now.getMonth() + 1}月${now.getDate()}日 ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
  if (source === 'mic') return `语音听记 ${stamp}`
  if (source === 'system') return appName ? `${appName} 内录 ${stamp}` : `系统音频听记 ${stamp}`
  return appName ? `${appName} 会议听记 ${stamp}` : `组合听记 ${stamp}`
}

function AudioNotesApp() {
  const [settings, setSettings] = useState<AppSettingsValues>(DEFAULT_APP_SETTINGS)
  const [records, setRecords] = useState<AudioNoteIndexItem[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [currentRecord, setCurrentRecord] = useState<AudioNoteRecord | null>(null)
  const [showNewStage, setShowNewStage] = useState(true)

  // Layout toggles: right AI pane auto-shows when viewing a record, stays tucked away on empty capture stage
  const [showLeftPane, setShowLeftPane] = useState(true)
  const [showRightPane, setShowRightPane] = useState(false)

  // Sidebar filter & SQLite FTS5 global search
  const [filter, setFilter] = useState<SidebarFilter>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [searchingGlobal, setSearchingGlobal] = useState(false)
  const [globalHits, setGlobalHits] = useState<GlobalSearchRecordHit[] | null>(null)

  // Capture source config & live state
  const [captureSource, setCaptureSource] = useState<AudioCaptureSource>('both')
  const [targetPid, setTargetPid] = useState<number | null>(null)
  const [sourcesInfo, setSourcesInfo] = useState<AudioSourcesResult | null>(null)
  const [loadingSources, setLoadingSources] = useState(false)
  const [startingCapture, setStartingCapture] = useState(false)
  const [captureError, setCaptureError] = useState<string | null>(null)
  const [missingPermission, setMissingPermission] = useState<
    'microphone' | 'system-audio' | 'screen-recording' | null
  >(null)
  const [liveCapture, setLiveCapture] = useState<LiveCaptureState>({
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

  // Import jobs & drag overlay
  const [importJobs, setImportJobs] = useState<ImportProgressJob[]>([])
  const [dragOver, setDragOver] = useState(false)

  // Audio playback state
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const [playing, setPlaying] = useState(false)
  const [currentTimeMs, setCurrentTimeMs] = useState(0)
  const [audioDurationMs, setAudioDurationMs] = useState(0)
  const [playbackRate, setPlaybackRate] = useState(1)
  const [muted, setMuted] = useState(false)
  const pendingSeekRef = useRef<number | null>(null)

  // Transcript & AI Studio state (unified multi-session AgentOutputView)
  const [transcriptMode, setTranscriptMode] = useState<'raw' | 'refined'>('raw')
  const [refining, setRefining] = useState(false)
  const [refineProgress, setRefineProgress] = useState('')
  const [studioTab, setStudioTab] = useState<'summary' | 'qa'>('summary')
  const [qaScope, setQaScope] = useState<'current' | 'global'>('current')
  const [generatingSummary, setGeneratingSummary] = useState(false)
  const [qaSessions, setQaSessions] = useState<AudioQaSession[]>([])
  const [activeQaSessionId, setActiveQaSessionId] = useState<string | null>(null)
  const [historyScopeFilter, setHistoryScopeFilter] = useState<string>('all')
  const [selectedModel, setSelectedModel] = useState<DuiModelSelection | null>(() => loadSavedAudioModel())
  const [contextChips, setContextChips] = useState<ContextChipItem[]>([])
  const [askingQa, setAskingQa] = useState(false)
  const [qaElapsedSec, setQaElapsedSec] = useState(0)
  const [qaError, setQaError] = useState<string | null>(null)
  const [streamingReply, setStreamingReply] = useState('')
  const [streamingReasoning, setStreamingReasoning] = useState('')
  const [qaLiveActivity, setQaLiveActivity] = useState<LiveActivityState | null>(null)
  const qaAbortRef = useRef<AbortController | null>(null)
  const qaSessionsRef = useRef<AudioQaSession[]>([])
  qaSessionsRef.current = qaSessions
  const [delegating, setDelegating] = useState(false)

  // Title editing & export menu & toast
  const [embedded, setEmbedded] = useState(() => readUnifiedTopbarState(44).embedded)
  const [editingTitle, setEditingTitle] = useState(false)
  const [titleDraft, setTitleDraft] = useState('')
  const [exportMenuOpen, setExportMenuOpen] = useState(false)
  const [exportMenuPos, setExportMenuPos] = useState<{
    top: number
    left: number
    maxHeight: number
  } | null>(null)
  const exportMenuRef = useRef<HTMLDivElement | null>(null)
  const exportPortalRef = useRef<HTMLDivElement | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  const currentRecordRef = useRef<AudioNoteRecord | null>(null)
  currentRecordRef.current = currentRecord
  const recordsRef = useRef<AudioNoteIndexItem[]>([])
  recordsRef.current = records
  const settingsRef = useRef<AppSettingsValues>(settings)
  settingsRef.current = settings
  const liveCaptureRef = useRef<LiveCaptureState>(liveCapture)
  liveCaptureRef.current = liveCapture
  const postFinishInFlightRef = useRef<Set<string>>(new Set())
  const generatingSummaryRef = useRef<boolean>(false)
  const refineAbortRef = useRef<AbortController | null>(null)

  const showToast = useCallback((msg: string) => {
    setToast(msg)
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev))
    }, 2800)
  }, [])

  const persistRecord = useCallback(async (next: AudioNoteRecord) => {
    // Update ref synchronously so concurrent live mic + system segment events never overwrite each other
    currentRecordRef.current = next
    setCurrentRecord(next)
    const nextIdx = await saveRecord(next, recordsRef.current)
    recordsRef.current = nextIdx
    setRecords(nextIdx)
  }, [])

  const persistQaSessions = useCallback(async (next: AudioQaSession[]) => {
    setQaSessions(next)
    qaSessionsRef.current = next
    await saveQaSessions(next)
  }, [])

  // Tick elapsed seconds while AI Q&A is streaming
  useEffect(() => {
    if (!askingQa) {
      setQaElapsedSec(0)
      return
    }
    const startedAt = Date.now()
    setQaElapsedSec(0)
    const timer = window.setInterval(() => {
      setQaElapsedSec(Math.floor((Date.now() - startedAt) / 1000))
    }, 500)
    return () => window.clearInterval(timer)
  }, [askingQa])

  const refreshSources = useCallback(async () => {
    const bridge = window.DSHApp
    if (!bridge?.audio) return
    setLoadingSources(true)
    try {
      const res = await bridge.audio.listSources()
      if (res?.ok) setSourcesInfo(res)
    } catch {
      // ignore if helper not ready yet
    } finally {
      setLoadingSources(false)
    }
  }, [])

  const selectRecordById = useCallback(async (id: string, seekMs?: number) => {
    if (refineAbortRef.current && currentRecordRef.current?.id !== id) {
      refineAbortRef.current.abort()
      refineAbortRef.current = null
    }
    const rec = await loadRecord(id)
    if (!rec) return
    setSelectedId(rec.id)
    currentRecordRef.current = rec
    setCurrentRecord(rec)
    setShowNewStage(false)
    setShowRightPane(true)
    setTranscriptMode('raw')
    setPlaying(false)
    setCurrentTimeMs(seekMs ?? 0)
    setAudioDurationMs(rec.durationMs)
    if (typeof seekMs === 'number') {
      pendingSeekRef.current = seekMs
    }
    // Auto-select the most recent QA session belonging to this record (or leave blank for fresh chat)
    const matching = qaSessionsRef.current.find(
      (s) => s.scope === 'current' && s.recordId === rec.id,
    )
    setQaScope('current')
    setActiveQaSessionId(matching ? matching.id : null)
  }, [])

  // Viewport-clamped fixed positioning + outside-click / Escape for portaled export popover
  useEffect(() => {
    if (!exportMenuOpen) {
      setExportMenuPos(null)
      return
    }
    const updatePos = () => {
      const rect = exportMenuRef.current?.getBoundingClientRect()
      if (!rect) return
      const margin = 8
      const topSafe = 52
      const menuW = Math.min(232, window.innerWidth - margin * 2)
      const estH = 180
      const left = Math.max(margin, Math.min(rect.right - menuW, window.innerWidth - menuW - margin))
      const spaceBelow = window.innerHeight - rect.bottom - margin - 6
      const spaceAbove = rect.top - topSafe - 6
      let top = rect.bottom + 6
      let maxHeight = Math.max(120, spaceBelow)
      if (spaceBelow < estH && spaceAbove > spaceBelow) {
        top = Math.max(topSafe, rect.top - Math.min(estH, spaceAbove) - 6)
        maxHeight = Math.max(120, spaceAbove)
      }
      setExportMenuPos({ top: Math.round(top), left: Math.round(left), maxHeight: Math.round(maxHeight) })
    }
    updatePos()
    const onPointerDown = (ev: MouseEvent) => {
      const target = ev.target as Node | null
      if (!target) return
      if (exportMenuRef.current?.contains(target)) return
      if (exportPortalRef.current?.contains(target)) return
      setExportMenuOpen(false)
    }
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') setExportMenuOpen(false)
    }
    window.addEventListener('resize', updatePos)
    window.addEventListener('scroll', updatePos, true)
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('resize', updatePos)
      window.removeEventListener('scroll', updatePos, true)
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [exportMenuOpen])

  // Init unified 44px topbar + load settings + load index + restore live capture status
  useEffect(() => {
    const topState = initUnifiedTopbar({
      height: 44,
      onChange: (next) => setEmbedded(next.embedded),
    })
    setEmbedded(topState.embedded)
    let cancelled = false

    const bootstrap = async () => {
      const bridge = window.DSHApp
      if (bridge?.settings) {
        try {
          const s = await bridge.settings.get()
          if (!cancelled && s?.values) {
            const v = s.values
            const merged: AppSettingsValues = {
              defaultSource:
                v.defaultSource === 'mic' || v.defaultSource === 'system' || v.defaultSource === 'both'
                  ? v.defaultSource
                  : DEFAULT_APP_SETTINGS.defaultSource,
              defaultLanguage:
                typeof v.defaultLanguage === 'string' && v.defaultLanguage.trim()
                  ? v.defaultLanguage.trim()
                  : DEFAULT_APP_SETTINGS.defaultLanguage,
              defaultSummaryTemplate:
                v.defaultSummaryTemplate === 'meeting' ||
                v.defaultSummaryTemplate === 'podcast' ||
                v.defaultSummaryTemplate === 'lecture' ||
                v.defaultSummaryTemplate === 'interview' ||
                v.defaultSummaryTemplate === 'general'
                  ? v.defaultSummaryTemplate
                  : DEFAULT_APP_SETTINGS.defaultSummaryTemplate,
              autoSummarizeOnStop: v.autoSummarizeOnStop !== false,
              customGlossary: typeof v.customGlossary === 'string' ? v.customGlossary : '',
            }
            setSettings(merged)
            setCaptureSource(merged.defaultSource)
          }
        } catch {
          // ignore
        }
      }

      const [idx, loadedSessions] = await Promise.all([loadRecordIndex(), loadQaSessions()])
      if (!cancelled) {
        setRecords(idx)
        let workingSessions = loadedSessions
        if (idx.length > 0) {
          const first = await loadRecord(idx[0]!.id)
          if (!cancelled && first) {
            setSelectedId(first.id)
            setCurrentRecord(first)
            setShowNewStage(false)
            setShowRightPane(true)
            setAudioDurationMs(first.durationMs)
            // Migrate legacy per-record qaHistory if present and not yet in qa-sessions.json
            if (
              first.qaHistory.length > 0 &&
              !workingSessions.some((s) => s.scope === 'current' && s.recordId === first.id)
            ) {
              const migrated: AudioQaSession = {
                id: makeId('qas'),
                title: first.qaHistory[0]?.content.slice(0, 24) || `${first.title} 对话`,
                scope: 'current',
                recordId: first.id,
                recordTitle: first.title,
                createdAt: first.qaHistory[0]?.createdAt || first.updatedAt,
                updatedAt: first.qaHistory[first.qaHistory.length - 1]?.createdAt || first.updatedAt,
                turns: first.qaHistory,
              }
              workingSessions = [migrated, ...workingSessions]
              void saveQaSessions(workingSessions)
            }
            const matched = workingSessions.find(
              (s) => s.scope === 'current' && s.recordId === first.id,
            )
            setActiveQaSessionId(matched ? matched.id : null)
          }
        }
        setQaSessions(workingSessions)
        qaSessionsRef.current = workingSessions
      }

      await refreshSources()

      if (bridge?.audio) {
        try {
          const st = await bridge.audio.getCaptureStatus()
          if (!cancelled && st?.active && st.recordId) {
            const rec = await loadRecord(st.recordId)
            if (rec) {
              setSelectedId(rec.id)
              setCurrentRecord(rec)
              setShowNewStage(false)
            }
            setLiveCapture({
              active: true,
              paused: Boolean(st.paused),
              captureId: st.captureId ?? null,
              recordId: st.recordId,
              source: st.source ?? 'both',
              durationMs: st.durationMs ?? 0,
              micLevel: st.micLevel ?? 0,
              systemLevel: st.systemLevel ?? 0,
              latestCaption: '',
              latestSpeaker: '',
            })
          }
        } catch {
          // ignore
        }
      }
    }

    void bootstrap()
    return () => {
      cancelled = true
    }
  }, [refreshSources])

  // Resolve Range streaming URL whenever selected record changes or stops recording
  useEffect(() => {
    let active = true
    const rec = currentRecord
    const isLiveThis = liveCapture.active && rec && liveCapture.recordId === rec.id
    if (!rec?.relAudioPath || isLiveThis) {
      setAudioUrl(null)
      return
    }
    const bridge = window.DSHApp
    if (!bridge?.audio) return
    void bridge.audio.getStreamUrl(rec.relAudioPath).then((url) => {
      if (active) setAudioUrl(url)
    })
    return () => {
      active = false
    }
  }, [currentRecord?.id, currentRecord?.relAudioPath, liveCapture.active, liveCapture.recordId])

  // Sync audio element playback rate & mute
  useEffect(() => {
    const el = audioRef.current
    if (!el) return
    el.playbackRate = playbackRate
    el.muted = muted
  }, [playbackRate, muted, audioUrl])

  const seekToMs = useCallback((ms: number) => {
    const clamped = Math.max(0, Math.floor(ms))
    setCurrentTimeMs(clamped)
    const el = audioRef.current
    if (el && Number.isFinite(el.duration) && el.duration > 0) {
      el.currentTime = Math.min(el.duration, clamped / 1000)
      if (el.paused) {
        void el.play().catch(() => {})
      }
    } else {
      pendingSeekRef.current = clamped
    }
  }, [])

  // Debounced SQLite FTS5 global search
  useEffect(() => {
    const q = searchQuery.trim()
    if (!q) {
      setGlobalHits(null)
      setSearchingGlobal(false)
      return
    }
    let cancelled = false
    setSearchingGlobal(true)
    const timer = window.setTimeout(async () => {
      try {
        const res = await searchAllTranscripts(q, { limit: 25 })
        if (!cancelled) {
          setGlobalHits(res.records)
        }
      } finally {
        if (!cancelled) setSearchingGlobal(false)
      }
    }, 220)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [searchQuery])

  // Auto-summarize helper when capture or import completes (deduped per recordId)
  const runPostFinishAi = useCallback(
    async (rec: AudioNoteRecord, shouldAutoName: boolean) => {
      if (!settingsRef.current.autoSummarizeOnStop) return
      if (rec.segments.filter((s) => s.rawText.trim()).length === 0) return
      if (postFinishInFlightRef.current.has(rec.id)) return
      postFinishInFlightRef.current.add(rec.id)
      let working = rec
      try {
        if (shouldAutoName) {
          const meta = await generateAutoTitleAndTags(working)
          if (meta.title || (meta.tags && meta.tags.length > 0)) {
            working = {
              ...working,
              ...(meta.title ? { title: meta.title } : {}),
              ...(meta.tags && meta.tags.length > 0
                ? { tags: Array.from(new Set([...working.tags, ...meta.tags])) }
                : {}),
            }
            await persistRecord(working)
          }
        }
        const tpl = settingsRef.current.defaultSummaryTemplate || 'general'
        if (!working.summaries[tpl] && !generatingSummaryRef.current) {
          generatingSummaryRef.current = true
          setGeneratingSummary(true)
          try {
            const doc = await generateStructuredSummary(working, tpl, settingsRef.current.customGlossary)
            working = {
              ...working,
              activeTemplate: tpl,
              summaries: { ...working.summaries, [tpl]: doc },
            }
            await persistRecord(working)
          } finally {
            generatingSummaryRef.current = false
            setGeneratingSummary(false)
          }
        }
      } catch {
        // non-fatal background AI enrichment
      } finally {
        postFinishInFlightRef.current.delete(rec.id)
      }
    },
    [persistRecord],
  )

  // Subscribe to real-time Helper/Bridge `audio:capture` and `audio:import` WebSocket events
  useEffect(() => {
    const bridge = window.DSHApp
    if (!bridge?.audio) return

    const unsubCapture = bridge.audio.onCaptureEvent((ev: AudioCaptureEvent) => {
      if (ev.event === 'started') {
        const rid = ev.recordId
        const src: AudioCaptureSource = ev.source ?? 'both'
        setLiveCapture((prev) => ({
          ...prev,
          active: true,
          paused: false,
          captureId: ev.captureId ?? prev.captureId,
          recordId: rid ?? prev.recordId,
          source: src,
          durationMs: 0,
        }))
        // If capture was started from the floating capsule, create & switch to its record in main view
        if (rid && currentRecordRef.current?.id !== rid) {
          void (async () => {
            const existing = await loadRecord(rid)
            if (existing) {
              setSelectedId(existing.id)
              setCurrentRecord(existing)
              setShowNewStage(false)
              setShowRightPane(true)
              return
            }
            const created = createNewRecord({
              id: rid,
              title: defaultCaptureTitle(src),
              source: src,
              ...(ev.relAudioPath ? { relAudioPath: ev.relAudioPath } : {}),
            })
            await persistRecord(created)
            setSelectedId(created.id)
            setShowNewStage(false)
            setShowRightPane(true)
          })()
        }
        return
      }

      if (ev.event === 'level') {
        setLiveCapture((prev) => {
          const next: LiveCaptureState = {
            ...prev,
            active: true,
            paused: Boolean(ev.paused),
            durationMs: ev.durationMs ?? prev.durationMs,
            micLevel: ev.micLevel ?? 0,
            systemLevel: ev.systemLevel ?? 0,
          }
          broadcastSync({ type: 'capture-state', state: next })
          return next
        })
        return
      }

      if (ev.event === 'paused' || ev.event === 'resumed') {
        setLiveCapture((prev) => {
          const next = { ...prev, paused: ev.event === 'paused' }
          broadcastSync({ type: 'capture-state', state: next })
          return next
        })
        return
      }

      if (ev.event === 'error') {
        setCaptureError(ev.error || '录音过程中发生错误')
        return
      }

      if (ev.event === 'segment-pending' || ev.event === 'segment-transcribed' || ev.event === 'segment-error') {
        const rec = currentRecordRef.current
        if (!rec || (ev.recordId && rec.id !== ev.recordId)) return
        const segId = `${rec.id}-live-${ev.segmentIndex ?? 0}`
        const track = ev.track === 'system' ? 'system' : 'mic'
        const speakerId = track === 'system' ? 'system' : 'mic'
        const speakerName =
          rec.speakers[speakerId]?.name ||
          (track === 'system'
            ? rec.sourceAppName
              ? `对方 · ${rec.sourceAppName}`
              : '对方 / 系统声'
            : '我')

        const existingIdx = rec.segments.findIndex((s) => s.id === segId)
        let nextSegments = [...rec.segments]

        if (ev.event === 'segment-pending') {
          if (existingIdx < 0) {
            nextSegments.push({
              id: segId,
              startMs: ev.startMs ?? 0,
              endMs: ev.endMs ?? ev.startMs ?? 0,
              track,
              speakerId,
              speakerName,
              rawText: '',
              pending: true,
            })
          }
        } else if (ev.event === 'segment-transcribed') {
          const text = (ev.text || '').trim()
          if (!text) {
            // Remove empty hallucination/silence placeholder
            nextSegments = nextSegments.filter((s) => s.id !== segId)
          } else {
            const updatedSeg = {
              id: segId,
              startMs: ev.startMs ?? 0,
              endMs: ev.endMs ?? ev.startMs ?? 0,
              track: track as 'mic' | 'system',
              speakerId,
              speakerName,
              rawText: text,
              pending: false,
            }
            if (existingIdx >= 0) nextSegments[existingIdx] = updatedSeg
            else nextSegments.push(updatedSeg)
            setLiveCapture((prev) => {
              const next = { ...prev, latestCaption: text, latestSpeaker: speakerName }
              broadcastSync({ type: 'capture-state', state: next })
              return next
            })
          }
        } else if (ev.event === 'segment-error') {
          const errSeg = {
            id: segId,
            startMs: ev.startMs ?? 0,
            endMs: ev.endMs ?? ev.startMs ?? 0,
            track: track as 'mic' | 'system',
            speakerId,
            speakerName,
            rawText: '',
            pending: false,
            error: ev.error || '转写失败',
          }
          if (existingIdx >= 0) nextSegments[existingIdx] = errSeg
          else nextSegments.push(errSeg)
        }

        nextSegments.sort((a, b) => a.startMs - b.startMs)
        const updatedRecord: AudioNoteRecord = {
          ...rec,
          durationMs: Math.max(rec.durationMs, ev.endMs ?? 0, liveCaptureRef.current.durationMs),
          segments: nextSegments,
        }
        void persistRecord(updatedRecord)
        return
      }

      if (ev.event === 'stopped' || ev.event === 'canceled') {
        const rec = currentRecordRef.current
        const finalDuration = ev.durationMs ?? liveCaptureRef.current.durationMs
        setLiveCapture((prev) => {
          const next: LiveCaptureState = {
            ...prev,
            active: false,
            paused: false,
            captureId: null,
            recordId: null,
            micLevel: 0,
            systemLevel: 0,
            durationMs: finalDuration,
          }
          broadcastSync({ type: 'capture-state', state: next })
          return next
        })
        if (ev.event === 'stopped' && rec && (!ev.recordId || rec.id === ev.recordId)) {
          const cleanRecord: AudioNoteRecord = {
            ...rec,
            durationMs: Math.max(rec.durationMs, finalDuration),
            ...(ev.relAudioPath ? { relAudioPath: ev.relAudioPath } : {}),
            segments: rec.segments.filter((s) => !s.pending),
          }
          void persistRecord(cleanRecord).then(() => {
            void runPostFinishAi(cleanRecord, true)
          })
        }
      }
    })

    const unsubImport = bridge.audio.onImportEvent((ev: AudioImportEvent) => {
      setImportJobs((prev) =>
        prev.map((job) => {
          if (job.jobId !== ev.jobId) return job
          return {
            ...job,
            phase: ev.phase,
            message:
              ev.message ||
              (ev.phase === 'transcribing'
                ? `正在转写片段 ${ev.completedChunks ?? 0}/${ev.totalChunks ?? 0}…`
                : ev.phase === 'done'
                  ? '转写完成'
                  : job.message),
            completedChunks: ev.completedChunks ?? job.completedChunks,
            totalChunks: ev.totalChunks ?? job.totalChunks,
            ...(ev.error ? { error: ev.error } : {}),
          }
        }),
      )
    })

    return () => {
      unsubCapture()
      unsubImport()
    }
  }, [persistRecord, runPostFinishAi])

  // Sync messages from floating capsule (bookmarks, open record, etc.)
  useEffect(() => {
    const ch = getSyncChannel()
    if (!ch) return
    const onMsg = (ev: MessageEvent) => {
      const data = ev.data as { type?: string; recordId?: string; timeMs?: number; label?: string; seekMs?: number }
      if (!data?.type) return
      if (data.type === 'capsule-bookmark' && data.recordId) {
        const rec = currentRecordRef.current
        if (rec && rec.id === data.recordId) {
          const next: AudioNoteRecord = {
            ...rec,
            bookmarks: [
              ...rec.bookmarks,
              {
                id: makeId('bm'),
                timeMs: data.timeMs ?? liveCaptureRef.current.durationMs,
                label: data.label || `重点标记 #${rec.bookmarks.length + 1}`,
                createdAt: new Date().toISOString(),
              },
            ],
          }
          void persistRecord(next)
          showToast(`已在 ${formatTimeMs(data.timeMs ?? 0)} 添加重点标记`)
        }
      } else if (data.type === 'open-record' && data.recordId) {
        void selectRecordById(data.recordId, data.seekMs)
      }
    }
    ch.addEventListener('message', onMsg)
    return () => ch.removeEventListener('message', onMsg)
  }, [persistRecord, selectRecordById, showToast])

  // Start recording action
  const handleStartCapture = useCallback(
    async (overrideOpts?: { source?: AudioCaptureSource; title?: string; targetPid?: number | null; targetAppName?: string }) => {
      const bridge = window.DSHApp
      if (!bridge?.audio) {
        setCaptureError('DSHApp.audio 接口不可用，请更新 APP 中心底座。')
        return null
      }
      const src = overrideOpts?.source ?? captureSource
      const pid = overrideOpts?.targetPid !== undefined ? overrideOpts.targetPid : targetPid
      const appName =
        overrideOpts?.targetAppName ??
        (pid ? sourcesInfo?.apps.find((a) => a.pid === pid)?.name : undefined)

      setStartingCapture(true)
      setCaptureError(null)
      setMissingPermission(null)

      const recordId = makeId('rec')
      const title = overrideOpts?.title?.trim() || defaultCaptureTitle(src, appName)
      const lang = settingsRef.current.defaultLanguage === 'auto' ? undefined : settingsRef.current.defaultLanguage

      try {
        const started = await bridge.audio.startCapture({
          source: src,
          recordId,
          ...(pid && (src === 'system' || src === 'both') ? { targetPid: pid } : {}),
          transcribe: true,
          ...(lang ? { language: lang } : {}),
        })

        if (!started.ok) {
          setCaptureError(started.error || '启动录音失败')
          if (started.permission) setMissingPermission(started.permission)
          return null
        }

        const rec = createNewRecord({
          id: recordId,
          title,
          source: src,
          ...(appName ? { sourceAppName: appName } : {}),
          ...(started.relAudioPath ? { relAudioPath: started.relAudioPath } : {}),
        })
        await persistRecord(rec)
        setSelectedId(rec.id)
        setShowNewStage(false)
        setShowRightPane(true)

        const nextLive: LiveCaptureState = {
          active: true,
          paused: false,
          captureId: started.captureId ?? null,
          recordId: rec.id,
          source: src,
          ...(appName ? { sourceAppName: appName } : {}),
          durationMs: 0,
          micLevel: 0,
          systemLevel: 0,
          latestCaption: '',
          latestSpeaker: '',
        }
        setLiveCapture(nextLive)
        broadcastSync({ type: 'capture-state', state: nextLive })
        showToast('已开始实时录制与转写')
        return { recordId: rec.id, title: rec.title, source: src }
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err)
        setCaptureError(msg)
        if (msg.includes('Microphone') || msg.includes('麦克风')) setMissingPermission('microphone')
        else if (msg.includes('仅系统音频') || msg.includes('CoreAudio')) setMissingPermission('system-audio')
        else if (msg.includes('Screen Recording') || msg.includes('屏幕录制')) setMissingPermission('screen-recording')
        return null
      } finally {
        setStartingCapture(false)
      }
    },
    [captureSource, targetPid, sourcesInfo, persistRecord, showToast],
  )

  // Import audio/video by local path or browser File object
  const runImportFromPath = useCallback(
    async (filePath: string, displayName?: string, preRecordId?: string) => {
      const bridge = window.DSHApp
      if (!bridge?.audio) return
      const jobId = makeId('job')
      const recordId = preRecordId || makeId('imp')
      const fileName = displayName || filePath.split(/[\\/]/).pop() || '音频文件'
      const lang = settingsRef.current.defaultLanguage === 'auto' ? undefined : settingsRef.current.defaultLanguage

      setImportJobs((prev) => [
        {
          jobId,
          recordId,
          fileName,
          phase: 'decoding',
          message: '正在解码并提取音轨…',
          completedChunks: 0,
          totalChunks: 0,
        },
        ...prev,
      ])

      try {
        const res = await bridge.audio.importAndTranscribe({
          filePath,
          recordId,
          jobId,
          ...(lang ? { language: lang } : {}),
          copyOriginal: true,
        })
        const baseTitle = fileName.replace(/\.[^.]+$/, '') || fileName
        const rec = createNewRecord({
          id: recordId,
          title: baseTitle,
          source: 'import',
          originalFileName: fileName,
          relAudioPath: res.relAudioPath,
        })
        rec.durationMs = res.durationMs
        rec.tags = ['导入音视频']
        rec.segments = res.segments
          .filter((s) => s.text && s.text.trim())
          .map((s, idx) => ({
            id: `${recordId}-seg-${idx}`,
            startMs: s.startMs,
            endMs: s.endMs,
            track: 'import' as const,
            speakerId: 'speaker',
            speakerName: '说话人',
            rawText: s.text.trim(),
          }))

        await persistRecord(rec)
        setSelectedId(rec.id)
        setShowNewStage(false)
        setShowRightPane(true)
        setAudioDurationMs(rec.durationMs)
        showToast(`已完成「${baseTitle}」的转写（共 ${rec.segments.length} 段）`)
        setImportJobs((prev) => prev.filter((j) => j.jobId !== jobId))
        void runPostFinishAi(rec, false)
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err)
        setImportJobs((prev) =>
          prev.map((j) => (j.jobId === jobId ? { ...j, phase: 'error', error: msg } : j)),
        )
        showToast(`导入失败：${msg}`)
      }
    },
    [persistRecord, runPostFinishAi, showToast],
  )

  const handleImportBrowserFiles = useCallback(
    async (files: FileList | File[]) => {
      const bridge = window.DSHApp
      if (!bridge?.audio) return
      const arr = Array.from(files)
      for (const file of arr) {
        const nativePath = (file as File & { path?: string }).path
        if (nativePath && nativePath.trim()) {
          void runImportFromPath(nativePath, file.name)
          continue
        }
        const recordId = makeId('imp')
        const uploadJobId = makeId('upl')
        setImportJobs((prev) => [
          {
            jobId: uploadJobId,
            recordId,
            fileName: file.name,
            phase: 'uploading',
            message: '正在上传音视频到本地存储…',
            completedChunks: 0,
            totalChunks: 0,
          },
          ...prev,
        ])
        try {
          const uploaded = await bridge.audio.uploadFile(file, file.name, { recordId })
          setImportJobs((prev) => prev.filter((j) => j.jobId !== uploadJobId))
          void runImportFromPath(uploaded.relAudioPath, file.name, recordId)
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err)
          setImportJobs((prev) =>
            prev.map((j) => (j.jobId === uploadJobId ? { ...j, phase: 'error', error: msg } : j)),
          )
        }
      }
    },
    [runImportFromPath],
  )

  const handlePickImportFiles = useCallback(async () => {
    const bridge = window.DSHApp
    if (!bridge?.system) return
    try {
      const picked = await bridge.system.pickFile({
        title: '选择要转写的音频或视频文件',
        multiple: true,
        allowedExtensions: SUPPORTED_EXT_LIST,
      })
      if (picked.canceled || !picked.paths?.length) return
      for (const p of picked.paths) {
        void runImportFromPath(p)
      }
    } catch (err) {
      showToast(`打开文件选择器失败：${err instanceof Error ? err.message : String(err)}`)
    }
  }, [runImportFromPath, showToast])

  // Register UI-RPC capabilities (`openRecord` & `startRecording`)
  useEffect(() => {
    const bridge = window.DSHApp
    if (!bridge?.capabilities) return
    const unsubOpen = bridge.capabilities.registerHandler('openRecord', async (input) => {
      const id = typeof input.id === 'string' ? input.id.trim() : ''
      const query = typeof input.query === 'string' ? input.query.trim() : ''
      const seekMs = typeof input.seekMs === 'number' && Number.isFinite(input.seekMs) ? input.seekMs : undefined
      let targetId = id
      if (!targetId && query) {
        const hit = recordsRef.current.find((r) => r.title.toLowerCase().includes(query.toLowerCase()))
        targetId = hit?.id || ''
        if (!targetId) {
          const found = await searchAllTranscripts(query, { limit: 1 })
          targetId = found.records[0]?.id || ''
        }
      }
      if (!targetId) {
        return { opened: false, id: '', title: '' }
      }
      await selectRecordById(targetId, seekMs)
      if (query) setSearchQuery(query)
      const openedRec = await loadRecord(targetId)
      return {
        opened: Boolean(openedRec),
        id: targetId,
        title: openedRec?.title || '',
        ...(seekMs !== undefined ? { seekMs } : {}),
      }
    })

    const unsubStart = bridge.capabilities.registerHandler('startRecording', async (input) => {
      const source: AudioCaptureSource =
        input.source === 'mic' || input.source === 'system' || input.source === 'both'
          ? input.source
          : 'both'
      const title = typeof input.title === 'string' ? input.title : undefined
      const targetAppName = typeof input.targetAppName === 'string' ? input.targetAppName.trim() : ''
      let resolvedPid: number | null = null
      if (targetAppName && sourcesInfo?.apps) {
        const hit = sourcesInfo.apps.find((a) =>
          a.name.toLowerCase().includes(targetAppName.toLowerCase()),
        )
        if (hit) resolvedPid = hit.pid
      }
      const started = await handleStartCapture({
        source,
        title,
        targetPid: resolvedPid,
        targetAppName: targetAppName || undefined,
      })
      return {
        started: Boolean(started),
        recordId: started?.recordId || '',
        source,
        title: started?.title || '',
      }
    })

    return () => {
      unsubOpen()
      unsubStart()
    }
  }, [selectRecordById, handleStartCapture, sourcesInfo])

  // Record mutations
  const handleAddBookmark = useCallback(() => {
    const rec = currentRecordRef.current
    if (!rec) return
    const isLiveThis = liveCapture.active && liveCapture.recordId === rec.id
    const timeMs = isLiveThis ? liveCapture.durationMs : currentTimeMs
    const next: AudioNoteRecord = {
      ...rec,
      bookmarks: [
        ...rec.bookmarks,
        {
          id: makeId('bm'),
          timeMs,
          label: `重点标记 #${rec.bookmarks.length + 1}`,
          createdAt: new Date().toISOString(),
        },
      ],
    }
    void persistRecord(next)
    showToast(`已在 ${formatTimeMs(timeMs)} 标记重点`)
  }, [liveCapture.active, liveCapture.recordId, liveCapture.durationMs, currentTimeMs, persistRecord, showToast])

  const handleToggleStarList = useCallback(
    async (id: string) => {
      const target = id === currentRecordRef.current?.id ? currentRecordRef.current : await loadRecord(id)
      if (!target) return
      const next = { ...target, starred: !target.starred }
      if (next.id === currentRecordRef.current?.id) {
        await persistRecord(next)
      } else {
        const idx = await saveRecord(next, recordsRef.current)
        setRecords(idx)
      }
    },
    [persistRecord],
  )

  const handleDeleteRecord = useCallback(
    async (id: string) => {
      const item = recordsRef.current.find((r) => r.id === id)
      const nextIdx = await deleteRecord(id, item?.relAudioPath, recordsRef.current)
      setRecords(nextIdx)
      if (selectedId === id) {
        if (nextIdx.length > 0) {
          await selectRecordById(nextIdx[0]!.id)
        } else {
          setSelectedId(null)
          setCurrentRecord(null)
          setShowNewStage(true)
        }
      }
      showToast('已删除听记记录')
    },
    [selectedId, selectRecordById, showToast],
  )

  const handleGenerateSummary = useCallback(
    async (tpl: SummaryTemplateId) => {
      const rec = currentRecordRef.current
      if (!rec || generatingSummaryRef.current) return
      generatingSummaryRef.current = true
      setGeneratingSummary(true)
      try {
        const doc = await generateStructuredSummary(rec, tpl, settingsRef.current.customGlossary)
        const latest = currentRecordRef.current?.id === rec.id ? currentRecordRef.current : rec
        const next: AudioNoteRecord = {
          ...latest,
          activeTemplate: tpl,
          summaries: { ...latest.summaries, [tpl]: doc },
        }
        await persistRecord(next)
        showToast('已更新要点纪要')
      } catch (err) {
        showToast(`生成要点失败：${err instanceof Error ? err.message : String(err)}`)
      } finally {
        generatingSummaryRef.current = false
        setGeneratingSummary(false)
      }
    },
    [persistRecord, showToast],
  )

  const handleRefineTranscript = useCallback(async () => {
    const rec = currentRecordRef.current
    if (!rec || refining) return
    const allAlreadyRefined =
      rec.segments.filter((s) => s.rawText.trim()).length > 0 &&
      rec.segments.filter((s) => s.rawText.trim()).every((s) => Boolean(s.refinedText?.trim()))
    const abortCtrl = new AbortController()
    refineAbortRef.current?.abort()
    refineAbortRef.current = abortCtrl
    setRefining(true)
    setRefineProgress('准备精修…')
    try {
      const map = await refineTranscriptSegments(
        rec,
        settingsRef.current.customGlossary,
        (done, total) => {
          if (!abortCtrl.signal.aborted) {
            setRefineProgress(`精修中 ${done}/${total}`)
          }
        },
        { force: allAlreadyRefined, signal: abortCtrl.signal },
      )
      if (abortCtrl.signal.aborted) return
      const latest = currentRecordRef.current?.id === rec.id ? currentRecordRef.current : rec
      const next: AudioNoteRecord = {
        ...latest,
        refinedAt: new Date().toISOString(),
        segments: latest.segments.map((seg) => ({
          ...seg,
          ...(map.has(seg.id) ? { refinedText: map.get(seg.id) } : {}),
        })),
      }
      await persistRecord(next)
      setTranscriptMode('refined')
      showToast('精修可读版已生成（原始逐字稿已完整保留）')
    } catch (err) {
      if (!abortCtrl.signal.aborted) {
        showToast(`精修失败：${err instanceof Error ? err.message : String(err)}`)
      }
    } finally {
      if (refineAbortRef.current === abortCtrl) {
        refineAbortRef.current = null
      }
      setRefining(false)
      setRefineProgress('')
    }
  }, [refining, persistRecord, showToast])

  const handleStopQa = useCallback(() => {
    if (qaAbortRef.current) {
      qaAbortRef.current.abort()
      qaAbortRef.current = null
    }
    setAskingQa(false)
    setStreamingReply('')
    setStreamingReasoning('')
    setQaLiveActivity(null)
  }, [])

  const handleModelChange = useCallback((next: DuiModelSelection) => {
    setSelectedModel(next)
    saveAudioModel(next)
  }, [])

  const handleAsk = useCallback(
    async (question: string, overrideScope?: 'current' | 'global') => {
      const cleaned = question.trim()
      if (!cleaned || askingQa) return
      const rec = currentRecordRef.current
      const scope: 'current' | 'global' =
        overrideScope ?? (qaScope === 'global' || !rec ? 'global' : 'current')

      const chipsSnapshot = [...contextChips]
      setContextChips([])
      setQaError(null)
      setAskingQa(true)
      setStreamingReply('')
      setStreamingReasoning('')
      setQaLiveActivity({
        phase: 'thinking',
        detail: scope === 'global' ? '正在检索全部历史录音…' : '正在分析逐字稿…',
      })

      // Resolve or create active QA session matching the target scope
      let targetSession = qaSessionsRef.current.find((s) => s.id === activeQaSessionId) || null
      const scopeMismatch =
        !targetSession ||
        targetSession.scope !== scope ||
        (scope === 'current' && rec && targetSession.recordId !== rec.id)

      const nowIso = new Date().toISOString()
      if (scopeMismatch || !targetSession) {
        targetSession = {
          id: makeId('qas'),
          title: cleaned.slice(0, 26),
          scope,
          ...(scope === 'current' && rec ? { recordId: rec.id, recordTitle: rec.title } : {}),
          createdAt: nowIso,
          updatedAt: nowIso,
          turns: [],
        }
        setActiveQaSessionId(targetSession.id)
      }

      const firstQuote = chipsSnapshot[0]
      const userTurn: QaTurn = {
        id: makeId('q'),
        role: 'user',
        content: cleaned,
        ...(firstQuote?.preview ? { quotedSnippet: firstQuote.preview } : {}),
        scope,
        createdAt: nowIso,
      }

      const historyBefore = targetSession.turns
      const sessionWithUser: AudioQaSession = {
        ...targetSession,
        title: targetSession.turns.length === 0 ? cleaned.slice(0, 26) : targetSession.title,
        updatedAt: nowIso,
        turns: [...targetSession.turns, userTurn],
      }
      const nextSessionsUser = [
        sessionWithUser,
        ...qaSessionsRef.current.filter((s) => s.id !== sessionWithUser.id),
      ]
      await persistQaSessions(nextSessionsUser)

      const abortController = new AbortController()
      qaAbortRef.current = abortController

      try {
        const reply = await askTranscriptQuestionStream({
          record: rec,
          question: cleaned,
          scope,
          quotedSnippets: chipsSnapshot.map((c) => ({ label: c.label, preview: c.preview })),
          history: historyBefore,
          model: selectedModel,
          signal: abortController.signal,
          onDelta: (full) => {
            setStreamingReply(full)
            setQaLiveActivity(null)
          },
          onReasoningDelta: (fullReasoning) => {
            setStreamingReasoning(fullReasoning)
          },
        })
        const assistantTurn: QaTurn = {
          id: makeId('a'),
          role: 'assistant',
          content: reply || '（未返回内容）',
          scope,
          createdAt: new Date().toISOString(),
        }
        const latestSession =
          qaSessionsRef.current.find((s) => s.id === sessionWithUser.id) ?? sessionWithUser
        const sessionWithAssistant: AudioQaSession = {
          ...latestSession,
          updatedAt: assistantTurn.createdAt,
          turns: [...latestSession.turns, assistantTurn],
        }
        const nextSessionsFinal = [
          sessionWithAssistant,
          ...qaSessionsRef.current.filter((s) => s.id !== sessionWithAssistant.id),
        ]
        await persistQaSessions(nextSessionsFinal)
      } catch (err) {
        if (!abortController.signal.aborted) {
          const msg = err instanceof Error ? err.message : String(err)
          setQaError(msg)
          showToast(`提问失败：${msg}`)
        }
      } finally {
        if (qaAbortRef.current === abortController) {
          qaAbortRef.current = null
        }
        setAskingQa(false)
        setStreamingReply('')
        setStreamingReasoning('')
        setQaLiveActivity(null)
      }
    },
    [askingQa, qaScope, contextChips, activeQaSessionId, selectedModel, persistQaSessions, showToast],
  )

  const handleCitationClick = useCallback(
    (citation: CitationTarget) => {
      const rawRef = (citation.noteRef || citation.label || '').trim()
      if (!rawRef) return
      // Direct timestamp pill e.g. [[04:12]] or [[01:05:30]]
      const directMs = parseTimestampToMs(rawRef)
      if (directMs !== null) {
        seekToMs(directMs)
        return
      }
      // Combined format e.g. [[标题 · 04:12]] or [[标题 04:12]]
      const tsMatch = /(\d{1,2}:\d{2}(?::\d{2})?)/.exec(rawRef)
      const parsedMs = tsMatch?.[1] ? parseTimestampToMs(tsMatch[1]) ?? undefined : undefined
      const titleQuery = rawRef
        .replace(/(\d{1,2}:\d{2}(?::\d{2})?)/g, '')
        .replace(/[·•|—\-《》\[\]]/g, '')
        .trim()
        .toLowerCase()
      if (titleQuery) {
        const hit = recordsRef.current.find(
          (r) =>
            r.title.toLowerCase() === titleQuery ||
            r.title.toLowerCase().includes(titleQuery) ||
            titleQuery.includes(r.title.toLowerCase()),
        )
        if (hit) {
          void selectRecordById(hit.id, parsedMs)
          return
        }
      }
      if (parsedMs !== undefined) {
        seekToMs(parsedMs)
      }
    },
    [seekToMs, selectRecordById],
  )

  const activeQaSession = useMemo(
    () => qaSessions.find((s) => s.id === activeQaSessionId) ?? null,
    [qaSessions, activeQaSessionId],
  )

  const historySessionItems = useMemo<HistorySessionItem[]>(() => {
    const filtered = qaSessions.filter((s) => {
      if (historyScopeFilter === 'global') return s.scope === 'global'
      if (historyScopeFilter.startsWith('record:')) {
        const rid = historyScopeFilter.slice('record:'.length)
        return s.scope === 'current' && s.recordId === rid
      }
      return true
    })
    return filtered.map((s) => {
      const lastTurn = s.turns[s.turns.length - 1]
      return {
        id: s.id,
        title: s.title || '新对话',
        preview: lastTurn ? lastTurn.content.replace(/\s+/g, ' ').slice(0, 72) : undefined,
        updatedAt: s.updatedAt,
        scopeKey: s.scope === 'global' ? 'global' : s.recordId ? `record:${s.recordId}` : 'current',
        scopeLabel: s.scope === 'global' ? '跨全部录音' : s.recordTitle || '当前听记',
        messageCount: s.turns.length,
        pinned: Boolean(s.pinned),
        active: s.id === activeQaSessionId,
        running: askingQa && s.id === activeQaSessionId,
      }
    })
  }, [qaSessions, historyScopeFilter, activeQaSessionId, askingQa])

  const chatMessages = useMemo<ChatMessage[]>(() => {
    const list: ChatMessage[] = (activeQaSession?.turns ?? []).map((t) => ({
      id: t.id,
      role: t.role,
      text: t.content,
      createdAt: t.createdAt,
      ...(t.quotedSnippet
        ? {
            attachments: [
              {
                id: `${t.id}-quote`,
                kind: 'text' as const,
                label:
                  typeof t.quotedTimeMs === 'number'
                    ? `引用 ${formatTimeMs(t.quotedTimeMs)}`
                    : '引用片段',
                preview: t.quotedSnippet,
              },
            ],
          }
        : {}),
    }))
    if (askingQa) {
      list.push({
        id: 'streaming-reply',
        role: 'assistant',
        text: streamingReply,
        ...(streamingReasoning ? { reasoning: streamingReasoning } : {}),
        streaming: true,
      })
    }
    return list
  }, [activeQaSession, askingQa, streamingReply, streamingReasoning])

  const handleDelegateToDsh = useCallback(async () => {
    const rec = currentRecordRef.current
    const bridge = window.DSHApp
    if (!rec || !bridge?.dsh) return
    setDelegating(true)
    try {
      const md = exportRecordToMarkdown(rec, { preferRefined: transcriptMode === 'refined' })
      const res = await bridge.dsh.delegateSession({
        title: `深度研究：${rec.title}`,
        prompt: `以下是我在「听记」中录制的音频纪要与逐字稿，请帮我进一步深入分析、联网核查关键事实并给出可执行建议：\n\n${md.slice(0, 24_000)}`,
        contextSummary: `来自听记《${rec.title}》（时长 ${formatTimeMs(rec.durationMs)}）`,
        openInDsh: true,
      })
      if (res.ok) {
        showToast('已在 DSH 主会话发起深度研究')
      } else {
        showToast(res.error || '委派 DSH 失败')
      }
    } catch (err) {
      showToast(`委派 DSH 失败：${err instanceof Error ? err.message : String(err)}`)
    } finally {
      setDelegating(false)
    }
  }, [transcriptMode, showToast])

  const handleSaveToSuiji = useCallback(async () => {
    const rec = currentRecordRef.current
    if (!rec) return
    const res = await saveRecordToSuiji(rec, transcriptMode === 'refined')
    if (res.ok) {
      showToast(`已静默存入「随记」：${res.path || rec.title}`)
    } else {
      showToast(res.error || '存入随记失败')
    }
  }, [transcriptMode, showToast])

  const handleExportFile = useCallback(
    async (format: 'md' | 'srt') => {
      const rec = currentRecordRef.current
      const bridge = window.DSHApp
      if (!rec || !bridge?.system) return
      setExportMenuOpen(false)
      const safeName = rec.title.replace(/[\\/:*?"<>|]/g, '_').slice(0, 60) || rec.id
      const content =
        format === 'srt'
          ? exportRecordToSrt(rec, { preferRefined: transcriptMode === 'refined' })
          : exportRecordToMarkdown(rec, { preferRefined: transcriptMode === 'refined' })
      const res = await bridge.system.saveFile({
        title: format === 'srt' ? '导出 SRT 字幕' : '导出 Markdown 听记',
        defaultName: `${safeName}.${format}`,
        content,
      })
      if (!res.canceled && res.path) {
        showToast(`已导出至 ${res.path}`)
      }
    },
    [transcriptMode, showToast],
  )

  const handleRevealAudio = useCallback(async () => {
    const rec = currentRecordRef.current
    const bridge = window.DSHApp
    if (!rec?.relAudioPath || !bridge?.system) return
    setExportMenuOpen(false)
    await bridge.system.revealInFinder(rec.relAudioPath).catch(() => {})
  }, [])

  const isCurrentLive = Boolean(liveCapture.active && currentRecord && liveCapture.recordId === currentRecord.id)

  const sourceTag = useMemo(() => {
    if (!currentRecord) return ''
    return sourceDisplayLabel(currentRecord.source, currentRecord.sourceAppName)
  }, [currentRecord])

  return (
    <div
      className="an-app"
      onDragOver={(e) => {
        e.preventDefault()
        setDragOver(true)
      }}
      onDragLeave={(e) => {
        if (e.currentTarget === e.target) setDragOver(false)
      }}
      onDrop={(e) => {
        e.preventDefault()
        setDragOver(false)
        if (e.dataTransfer?.files?.length) {
          void handleImportBrowserFiles(e.dataTransfer.files)
        }
      }}
    >
      {/* Hidden native Range-capable audio element */}
      <audio
        ref={audioRef}
        src={audioUrl || undefined}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const d = e.currentTarget.duration
          if (Number.isFinite(d) && d > 0) {
            setAudioDurationMs(Math.round(d * 1000))
          }
          if (pendingSeekRef.current !== null) {
            e.currentTarget.currentTime = pendingSeekRef.current / 1000
            pendingSeekRef.current = null
            void e.currentTarget.play().catch(() => {})
          }
        }}
        onTimeUpdate={(e) => {
          setCurrentTimeMs(Math.round(e.currentTarget.currentTime * 1000))
        }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />

      {/* Unified 44px Topbar */}
      <AppTopbar
        className="an-topbar dsh-unified-topbar"
        left={
          <>
            <UiButton
              variant="ghost"
              size="sm"
              iconOnly
              icon={showLeftPane ? <PanelLeftClose size={15} /> : <PanelLeftOpen size={15} />}
              onClick={() => setShowLeftPane((v) => !v)}
              title={showLeftPane ? '收起记录栏' : '展开记录栏'}
              aria-label={showLeftPane ? '收起记录栏' : '展开记录栏'}
            />

            {!showNewStage && currentRecord ? (
              <div className="an-title-wrap">
                {editingTitle ? (
                  <input
                    type="text"
                    className="an-title-input"
                    value={titleDraft}
                    onChange={(e) => setTitleDraft(e.target.value)}
                    onBlur={() => {
                      const trimmed = titleDraft.trim()
                      if (trimmed && trimmed !== currentRecord.title) {
                        void persistRecord({ ...currentRecord, title: trimmed })
                      }
                      setEditingTitle(false)
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') (e.currentTarget as HTMLInputElement).blur()
                      if (e.key === 'Escape') setEditingTitle(false)
                    }}
                    autoFocus
                  />
                ) : (
                  <button
                    type="button"
                    className="an-title-btn"
                    onClick={() => {
                      setTitleDraft(currentRecord.title)
                      setEditingTitle(true)
                    }}
                    title="点击重命名听记"
                  >
                    {isCurrentLive && <span className="an-live-dot" />}
                    <span>{currentRecord.title}</span>
                  </button>
                )}
                <UiBadge tone={isCurrentLive ? 'danger' : 'neutral'} size="sm" className="an-topbar-meta">
                  {sourceTag}
                </UiBadge>
              </div>
            ) : (
              <div className="an-brand">
                <Radio size={15} strokeWidth={2} />
                <span>听记</span>
              </div>
            )}
          </>
        }
        right={
          <>
            {!showNewStage && currentRecord && (
              <div className="an-export-wrap" ref={exportMenuRef}>
                <UiButton
                  variant="ghost"
                  size="xs"
                  active={exportMenuOpen}
                  icon={<Download size={13} />}
                  aria-haspopup="menu"
                  aria-expanded={exportMenuOpen}
                  onClick={() => setExportMenuOpen((v) => !v)}
                  title="导出听记或存入随记知识库"
                >
                  导出
                </UiButton>
                {exportMenuOpen &&
                  exportMenuPos &&
                  typeof document !== 'undefined' &&
                  createPortal(
                    <div
                      ref={exportPortalRef}
                      className="an-dropdown-menu dui-root"
                      role="menu"
                      style={{
                        top: `${exportMenuPos.top}px`,
                        left: `${exportMenuPos.left}px`,
                        maxHeight: `${exportMenuPos.maxHeight}px`,
                      }}
                    >
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setExportMenuOpen(false)
                          void handleSaveToSuiji()
                        }}
                      >
                        <BookMarked size={13} />
                        <span>存入「随记」知识库</span>
                      </button>
                      <button type="button" role="menuitem" onClick={() => void handleExportFile('md')}>
                        <Download size={13} />
                        <span>导出 Markdown（要点 + 逐字稿）</span>
                      </button>
                      <button type="button" role="menuitem" onClick={() => void handleExportFile('srt')}>
                        <FileAudio size={13} />
                        <span>导出 SRT 字幕</span>
                      </button>
                      {currentRecord.relAudioPath && (
                        <button type="button" role="menuitem" onClick={() => void handleRevealAudio()}>
                          <FolderOpen size={13} />
                          <span>在 Finder 中查看音频原件</span>
                        </button>
                      )}
                    </div>,
                    document.body,
                  )}
              </div>
            )}

            {!embedded && (
              <UiButton
                variant="ghost"
                size="xs"
                icon={<Mic size={13} />}
                onClick={() => void window.DSHApp?.floating?.toggle()}
                title="呼出或收起迷你悬浮胶囊 (Alt+Shift+T)"
              >
                悬浮胶囊
              </UiButton>
            )}

            <UiButton
              variant="ghost"
              size="sm"
              iconOnly
              active={showRightPane}
              icon={showRightPane ? <PanelRightClose size={15} /> : <PanelRightOpen size={15} />}
              onClick={() => {
                if (showNewStage && !showRightPane) {
                  setStudioTab('qa')
                  setQaScope('global')
                  setShowRightPane(true)
                } else {
                  setShowRightPane((v) => !v)
                }
              }}
              title={showRightPane ? '收起 AI 面板' : '展开 AI 面板'}
              aria-label={showRightPane ? '收起 AI 面板' : '展开 AI 面板'}
            />
          </>
        }
      />

      {/* Main 3-pane Workspace */}
      <div className="an-workspace">
        {showLeftPane && (
          <ResizablePanel
            side="left"
            storageKey="dsh-audio-notes.left-width.v1"
            defaultWidth={240}
            minWidth={196}
            className="an-pane-left"
          >
            <RecordSidebar
              records={records}
              selectedId={showNewStage ? null : selectedId}
              activeCaptureRecordId={liveCapture.active ? liveCapture.recordId : null}
              filter={filter}
              searchQuery={searchQuery}
              searchingGlobal={searchingGlobal}
              globalHits={globalHits}
              importJobs={importJobs}
              onSelect={(id, seekMs) => void selectRecordById(id, seekMs)}
              onFilterChange={setFilter}
              onSearchChange={setSearchQuery}
              onClearSearch={() => setSearchQuery('')}
              onAskGlobalWithQuery={(q) => {
                setShowRightPane(true)
                setStudioTab('qa')
                setQaScope('global')
                setActiveQaSessionId(null)
                void handleAsk(`请综合全部历史录音，梳理关于「${q}」的所有相关内容与关键结论。`, 'global')
              }}
              onNewCapture={() => {
                setShowNewStage(true)
                setShowRightPane(false)
                void refreshSources()
              }}
              onPickImportFiles={() => void handlePickImportFiles()}
              onToggleStar={(id) => void handleToggleStarList(id)}
              onDelete={(id) => void handleDeleteRecord(id)}
            />
          </ResizablePanel>
        )}

        <main className="an-pane-center">
          {showNewStage || !currentRecord ? (
            <CaptureEmptyStage
              source={captureSource}
              targetPid={targetPid}
              sourcesInfo={sourcesInfo}
              loadingSources={loadingSources}
              starting={startingCapture}
              error={captureError}
              missingPermission={missingPermission}
              onSourceChange={setCaptureSource}
              onTargetPidChange={setTargetPid}
              onRefreshSources={() => void refreshSources()}
              onStartCapture={() => void handleStartCapture()}
              onPickImportFiles={() => void handlePickImportFiles()}
              onOpenPermissionSettings={(perm) => void window.DSHApp?.audio?.openPermissionSettings(perm)}
            />
          ) : (
            <div className="an-record-stage">
              <WaveformPlayerBar
                record={currentRecord}
                liveCapture={liveCapture}
                audioUrl={audioUrl}
                currentTimeMs={currentTimeMs}
                durationMs={audioDurationMs || currentRecord.durationMs}
                playing={playing}
                playbackRate={playbackRate}
                muted={muted}
                onTogglePlay={() => {
                  const el = audioRef.current
                  if (!el) return
                  if (el.paused) void el.play().catch(() => {})
                  else el.pause()
                }}
                onSeek={seekToMs}
                onCycleRate={() => {
                  const idx = PLAYBACK_RATES.indexOf(playbackRate)
                  setPlaybackRate(PLAYBACK_RATES[(idx + 1) % PLAYBACK_RATES.length] ?? 1)
                }}
                onToggleMute={() => setMuted((v) => !v)}
                onAddBookmark={handleAddBookmark}
                onPauseCapture={() => void window.DSHApp?.audio?.pauseCapture()}
                onResumeCapture={() => void window.DSHApp?.audio?.resumeCapture()}
                onStopCapture={() => void window.DSHApp?.audio?.stopCapture()}
                onOpenCapsule={() => void window.DSHApp?.floating?.open()}
              />

              <TranscriptStream
                record={currentRecord}
                currentTimeMs={currentTimeMs}
                isLiveRecording={isCurrentLive}
                viewMode={transcriptMode}
                refining={refining}
                refineProgress={refineProgress}
                highlightQuery={searchQuery}
                onViewModeChange={setTranscriptMode}
                onRefineTranscript={() => void handleRefineTranscript()}
                onSeek={seekToMs}
                onToggleStarSegment={(segId) => {
                  const next: AudioNoteRecord = {
                    ...currentRecord,
                    segments: currentRecord.segments.map((s) =>
                      s.id === segId ? { ...s, starred: !s.starred } : s,
                    ),
                  }
                  void persistRecord(next)
                }}
                onEditSegmentText={(segId, newText, mode) => {
                  const next: AudioNoteRecord = {
                    ...currentRecord,
                    segments: currentRecord.segments.map((s) => {
                      if (s.id !== segId) return s
                      return mode === 'refined'
                        ? { ...s, refinedText: newText }
                        : { ...s, rawText: newText }
                    }),
                  }
                  void persistRecord(next)
                }}
                onRenameSpeaker={(speakerId, newName) => {
                  const existing = currentRecord.speakers[speakerId]
                  const next: AudioNoteRecord = {
                    ...currentRecord,
                    speakers: {
                      ...currentRecord.speakers,
                      [speakerId]: {
                        id: speakerId,
                        name: newName,
                        track: existing?.track ?? 'import',
                      },
                    },
                    segments: currentRecord.segments.map((s) =>
                      s.speakerId === speakerId ? { ...s, speakerName: newName } : s,
                    ),
                  }
                  void persistRecord(next)
                  showToast(`已将说话人重命名为「${newName}」`)
                }}
                onQuoteAsk={(snippet, timeMs) => {
                  const chip: ContextChipItem = {
                    id: makeId('chip'),
                    kind: 'text',
                    label: `引用 ${formatTimeMs(timeMs)}`,
                    preview: snippet.slice(0, 220),
                  }
                  setContextChips((prev) => [...prev.slice(-3), chip])
                  setShowRightPane(true)
                  setStudioTab('qa')
                  setQaScope('current')
                }}
              />
            </div>
          )}
        </main>

        {showRightPane && (
          <ResizablePanel
            side="right"
            storageKey="dsh-audio-notes.right-width.v1"
            defaultWidth={348}
            minWidth={280}
            className="an-pane-right"
          >
            <AiStudioPane
              record={showNewStage ? null : currentRecord}
              activeTab={studioTab}
              qaScope={qaScope}
              generatingSummary={generatingSummary}
              sessions={historySessionItems}
              activeSessionId={activeQaSessionId}
              threadTitle={
                activeQaSession?.title ||
                (qaScope === 'global' ? '跨全部录音对话' : '当前听记对话')
              }
              messages={chatMessages}
              isRunning={askingQa}
              liveActivity={qaLiveActivity}
              elapsedSec={qaElapsedSec}
              lastError={qaError}
              contextChips={contextChips}
              selectedModel={selectedModel}
              historyScopeFilter={historyScopeFilter}
              delegating={delegating}
              onTabChange={setStudioTab}
              onScopeChange={(nextScope) => {
                setQaScope(nextScope)
                const match = qaSessionsRef.current.find((s) =>
                  nextScope === 'global'
                    ? s.scope === 'global'
                    : s.scope === 'current' && s.recordId === currentRecordRef.current?.id,
                )
                setActiveQaSessionId(match ? match.id : null)
              }}
              onHistoryScopeFilterChange={setHistoryScopeFilter}
              onTemplateChange={(tpl) => {
                if (!currentRecord) return
                const next = { ...currentRecord, activeTemplate: tpl }
                void persistRecord(next)
              }}
              onGenerateSummary={(tpl) => void handleGenerateSummary(tpl)}
              onToggleActionItem={(itemId) => {
                if (!currentRecord) return
                const tpl = currentRecord.activeTemplate
                const doc = currentRecord.summaries[tpl]
                if (!doc) return
                const nextDoc = {
                  ...doc,
                  actionItems: doc.actionItems.map((a) =>
                    a.id === itemId ? { ...a, done: !a.done } : a,
                  ),
                }
                void persistRecord({
                  ...currentRecord,
                  summaries: { ...currentRecord.summaries, [tpl]: nextDoc },
                })
              }}
              onSeek={seekToMs}
              onCitationClick={handleCitationClick}
              onSelectSession={(sid) => {
                const target = qaSessionsRef.current.find((s) => s.id === sid)
                if (!target) return
                setActiveQaSessionId(target.id)
                setQaScope(target.scope)
                setQaError(null)
                if (
                  target.scope === 'current' &&
                  target.recordId &&
                  target.recordId !== currentRecordRef.current?.id
                ) {
                  void loadRecord(target.recordId).then((rec) => {
                    if (!rec) return
                    setSelectedId(rec.id)
                    setCurrentRecord(rec)
                    setShowNewStage(false)
                    setAudioDurationMs(rec.durationMs)
                  })
                }
              }}
              onNewSession={() => {
                setActiveQaSessionId(null)
                setQaError(null)
              }}
              onDeleteSession={async (sid) => {
                const next = qaSessionsRef.current.filter((s) => s.id !== sid)
                await persistQaSessions(next)
                if (activeQaSessionId === sid) {
                  setActiveQaSessionId(next[0]?.id ?? null)
                }
              }}
              onRenameSession={async (sid, nextTitle) => {
                const trimmed = nextTitle.trim()
                if (!trimmed) return
                const next = qaSessionsRef.current.map((s) =>
                  s.id === sid ? { ...s, title: trimmed } : s,
                )
                await persistQaSessions(next)
              }}
              onTogglePinSession={async (sid, pinned) => {
                const next = qaSessionsRef.current.map((s) =>
                  s.id === sid ? { ...s, pinned } : s,
                )
                await persistQaSessions(next)
              }}
              onModelChange={handleModelChange}
              onRemoveContextChip={(id) => {
                setContextChips((prev) => prev.filter((c) => c.id !== id))
              }}
              onAddContextChip={(chip) => {
                setContextChips((prev) => [...prev.slice(-3), chip])
              }}
              onSend={(text) => handleAsk(text)}
              onStop={handleStopQa}
              onDelegateToDsh={() => void handleDelegateToDsh()}
            />
          </ResizablePanel>
        )}
      </div>

      {/* Drag & Drop Full-Window Overlay */}
      {dragOver && (
        <div className="an-drag-overlay">
          <div className="an-drag-card">
            <Upload size={26} strokeWidth={1.7} />
            <div className="an-drag-title">松开即可导入并自动转写</div>
            <div className="an-drag-sub">支持音频（MP3/M4A/WAV/FLAC/OGG）与视频（MP4/MOV/MKV/WebM）</div>
          </div>
        </div>
      )}

      {/* Quiet Toast */}
      {toast && (
        <div className="an-toast" role="status" aria-live="polite">
          <Check size={13} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  )
}

const rootEl = document.getElementById('root')
if (rootEl) {
  createRoot(rootEl).render(<AudioNotesApp />)
}
