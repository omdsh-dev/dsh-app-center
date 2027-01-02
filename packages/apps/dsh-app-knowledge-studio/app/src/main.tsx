/**
 * 随记 (knowledge-studio v2.2.0) — Native Obsidian Vault Workbench (React + Strict TS)
 *
 * Upgraded Architecture:
 *   - Unified Global `ChatComposer` + `ModelSelectorPopover` everywhere (HomeHub, Right AI, Floating Capsule)
 *   - HomeHub main entry ALWAYS starts a brand-new parallel session without cancelling running sessions
 *   - Full Steer (插话) & Queue (排队) support while sessions run live
 *   - Sent attachment chips attach to user message bubbles, persist per-session, and clear immediately
 *   - Zero state loss on sidebar switch (`suiji.uiState.v1`) + auto-reattach running sessions +
 *     background multi-session live running counts & unread highlights
 *   - Clean `lucide-react` icons, distraction-free BubbleMenu editor, custom right-click Context Menus,
 *     and `/` slash-converged Word/PPT artifact compilation
 */
import 'dsh-app-center-ui/styles.css'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { PanelLeft, PanelRight } from 'lucide-react'
import {
  ResizablePanel,
  formatSessionTitle,
  initUnifiedTopbar,
  type ChatComposerSendMode,
  type ChatMessage,
  type CitationTarget,
  type ContextChipItem,
  type DuiModelSelection,
  type HistorySessionItem,
  type LiveActivityState,
} from 'dsh-app-center-ui'
import {
  DEFAULT_SUIJI_SETTINGS,
  buildNoteFromTemplate,
  loadSuijiSettings,
  saveSuijiSettingsPatch,
  subscribeSuijiSettings,
  type SuijiAppSettings,
} from './app-settings'
import {
  broadcastVaultSync,
  registerOpenNoteCapabilityHandler,
  subscribeVaultSync,
} from './capability-handlers'
import {
  buildSuijiComposerTriggers,
  parseSlashArtifactCommand,
  type SuijiSlashActionId,
} from './composer-triggers'
import { ArtifactViewer } from './components/ArtifactViewer'
import { initGenuiAssetBase } from './components/GenuiVisualBlock'
import { GraphView } from './components/GraphView'
import { HomeHub } from './components/HomeHub'
import { IngestQueueCard } from './components/IngestQueueCard'
import { NoteEditorPane } from './components/NoteEditorPane'
import { RightAgentPane } from './components/RightAgentPane'
import { SUIJI_DRAG_MIME, type SuijiDragPayload, VaultSidebar } from './components/VaultSidebar'
import {
  resolveVaultImageSrc,
  resolveVaultMarkdownImageUrl,
  resolveVaultMediaSrc,
} from './image-resolver'
import { IngestPipeline, isLikelyUrl } from './ingest'
import { generateDocx, generatePptx, wordSpecToMarkdown } from './ooxml'
import { SuijiSessionManager } from './session-chat'
import type {
  ActiveCenterView,
  ContextAttachment,
  ExportRecord,
  IngestTaskProgress,
  KnowledgeItem,
  NoteViewMode,
  PptDeckSpec,
  PptThemeId,
  WordDocumentSpec,
} from './types'
import { KnowledgeVault, createId, slugifyFilename } from './vault'
import {
  LS_SELECTED_MODEL_KEY,
  appendContextChipAttachment,
  attachmentsToContextChips,
  loadSelectedModel,
  loadWorkspaceUiState,
  saveSelectedModel,
  saveSessionMessageAttachments,
  saveWorkspaceUiState,
} from './workspace-state'

const GLOBAL_SCOPE_KEY = 'vault:global'

const vault = new KnowledgeVault()
const ingest = new IngestPipeline(vault)
const sessionMgr = new SuijiSessionManager(vault)

function toast(message: string, tone: 'info' | 'success' | 'error' = 'info'): void {
  if (window.DSHUI?.toast) {
    window.DSHUI.toast(message, tone)
  } else {
    console.log(`[suiji:${tone}] ${message}`)
  }
}

function triggerBrowserDownload(bytes: Uint8Array | string, filename: string, mime: string): void {
  const blobPart: BlobPart = typeof bytes === 'string' ? bytes : new Uint8Array(bytes)
  const blob = new Blob([blobPart], { type: mime })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 4000)
}

function syncThemeAndShell(): void {
  initUnifiedTopbar({ height: 44 })
}

function SuijiApp() {
  const [vaultVersion, setVaultVersion] = useState(0)
  const [activeView, setActiveView] = useState<ActiveCenterView>('home')
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null)
  const [activeNoteMd, setActiveNoteMd] = useState('')
  const [highlightQuery, setHighlightQuery] = useState<string | null>(null)
  const [activeExportId, setActiveExportId] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<NoteViewMode>('wysiwyg')
  const [searchQuery, setSearchQuery] = useState('')
  const [leftOpen, setLeftOpen] = useState(true)
  const [rightOpen, setRightOpen] = useState(false)
  const [ingestingCount, setIngestingCount] = useState(0)
  const [ingestTasks, setIngestTasks] = useState<IngestTaskProgress[]>([])
  const [ingestQueueCollapsed, setIngestQueueCollapsed] = useState(false)
  const [dropOverlayVisible, setDropOverlayVisible] = useState(false)

  // Global selected model persisted across HomeHub, RightAgentPane & Floating Capsule
  const [selectedModel, setSelectedModel] = useState<DuiModelSelection | null>(() => loadSelectedModel())

  // Right AI panel (Unified hidden-tag DSH session stream with multi-session running/unread tracking)
  const [sessions, setSessions] = useState<HistorySessionItem[]>([])
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null)
  const [unreadSessionIds, setUnreadSessionIds] = useState<string[]>([])
  const [threadTitle, setThreadTitle] = useState('随记 AI 对话')
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([])
  const [chatTimeline, setChatTimeline] = useState<unknown>(null)
  const [chatRunning, setChatRunning] = useState(false)
  const [queuedCount, setQueuedCount] = useState(0)
  const [chatLiveActivity, setChatLiveActivity] = useState<LiveActivityState | null>(null)
  const [elapsedSec, setElapsedSec] = useState(0)
  const [chatError, setChatError] = useState<string | null>(null)
  const [attachments, setAttachments] = useState<ContextAttachment[]>([])

  const hiddenFileInputRef = useRef<HTMLInputElement | null>(null)
  const vaultReadyRef = useRef<Promise<unknown> | null>(null)
  const appSettingsRef = useRef<SuijiAppSettings>({ ...DEFAULT_SUIJI_SETTINGS })
  const uiStateHydratedRef = useRef(false)
  const activeNoteIdRef = useRef<string | null>(null)
  activeNoteIdRef.current = activeNoteId
  const activeViewRef = useRef<ActiveCenterView>('home')
  activeViewRef.current = activeView
  const activeSessionIdRef = useRef<string | null>(null)
  activeSessionIdRef.current = activeSessionId
  const unreadIdsRef = useRef<Set<string>>(new Set())
  unreadIdsRef.current = new Set(unreadSessionIds)
  const selectedModelRef = useRef<DuiModelSelection | null>(selectedModel)
  selectedModelRef.current = selectedModel

  // Track running sessions across polls & active live stream subscriptions
  const prevRunningIdsRef = useRef<Set<string>>(new Set())
  const localRunningSessionsRef = useRef<Set<string>>(new Set())
  const inFlightIngestKeysRef = useRef<Set<string>>(new Set())
  const attachAbortRef = useRef<AbortController | null>(null)
  const attachingSessionIdRef = useRef<string | null>(null)

  const bumpVault = useCallback(() => setVaultVersion((v) => v + 1), [])

  const reloadVaultAndActiveNote = useCallback(async () => {
    await vault.reload().catch(() => {})
    bumpVault()
    const curId = activeNoteIdRef.current
    if (curId) {
      const cur = vault.getItemById(curId)
      if (cur) setActiveNoteMd(await vault.getNoteContent(cur))
    }
  }, [bumpVault])

  const markSessionUnread = useCallback((sid: string) => {
    if (!sid || sid === activeSessionIdRef.current) return
    setUnreadSessionIds((prev) => {
      if (prev.includes(sid)) return prev
      const next = [...prev, sid]
      unreadIdsRef.current = new Set(next)
      return next
    })
  }, [])

  const clearSessionUnread = useCallback((sid: string) => {
    if (!sid) return
    setUnreadSessionIds((prev) => {
      if (!prev.includes(sid)) return prev
      const next = prev.filter((id) => id !== sid)
      unreadIdsRef.current = new Set(next)
      return next
    })
  }, [])

  const detachCurrentAttach = useCallback(() => {
    if (attachAbortRef.current) {
      attachAbortRef.current.abort()
      attachAbortRef.current = null
    }
    attachingSessionIdRef.current = null
  }, [])

  const refreshSessions = useCallback(
    async (currentActiveId: string | null) => {
      const list = await sessionMgr.listSessions(
        GLOBAL_SCOPE_KEY,
        currentActiveId,
        unreadIdsRef.current,
      )
      const nowRunning = new Set<string>()
      for (const s of list) {
        if (s.running) nowRunning.add(s.id)
      }

      // Detect background sessions transitioning running: true -> false
      let anyFinished = false
      const newlyUnread: string[] = []
      for (const prevId of prevRunningIdsRef.current) {
        if (!nowRunning.has(prevId)) {
          anyFinished = true
          if (prevId !== activeSessionIdRef.current) {
            newlyUnread.push(prevId)
          }
        }
      }
      prevRunningIdsRef.current = nowRunning

      if (newlyUnread.length > 0) {
        setUnreadSessionIds((prev) => {
          const merged = Array.from(new Set([...prev, ...newlyUnread]))
          unreadIdsRef.current = new Set(merged)
          return merged
        })
      }

      const unreadSet = unreadIdsRef.current
      const decorated = list.map((s) => ({
        ...s,
        active: s.id === currentActiveId,
        running: Boolean(s.running || localRunningSessionsRef.current.has(s.id)),
        unread: Boolean(unreadSet.has(s.id) && s.id !== currentActiveId),
      }))
      setSessions(decorated)

      if (anyFinished) {
        void reloadVaultAndActiveNote()
      }
      return decorated
    },
    [reloadVaultAndActiveNote],
  )

  // Attach live WS stream to an already-running session (mount / session switch / visibilitychange)
  const attachIfRunning = useCallback(
    async (
      sid: string,
      knownRunning?: boolean,
      baseMessages?: ChatMessage[],
    ): Promise<boolean> => {
      if (!sid) return false
      if (localRunningSessionsRef.current.has(sid) || attachingSessionIdRef.current === sid) {
        if (activeSessionIdRef.current === sid) {
          setChatRunning(true)
        }
        return true
      }

      const isRunning =
        knownRunning !== undefined ? knownRunning : await sessionMgr.getSessionRunningState(sid)
      if (!isRunning) {
        if (activeSessionIdRef.current === sid && !localRunningSessionsRef.current.has(sid)) {
          setChatRunning(false)
          setChatLiveActivity(null)
        }
        return false
      }

      if (activeSessionIdRef.current !== sid) return true

      detachCurrentAttach()
      const controller = new AbortController()
      attachAbortRef.current = controller
      attachingSessionIdRef.current = sid

      const streamAssistantId = createId('a')
      setChatRunning(true)
      setChatLiveActivity({ phase: 'thinking', detail: '正在恢复后台会话实时输出…' })
      setChatMessages((prev) => {
        const list = baseMessages ?? prev
        const last = list[list.length - 1]
        if (last && last.role === 'assistant' && last.streaming) {
          return list
        }
        return [
          ...list,
          {
            id: streamAssistantId,
            role: 'assistant',
            text: '',
            streaming: true,
            createdAt: Date.now(),
          },
        ]
      })

      void (async () => {
        try {
          const attached = await sessionMgr.attachRunningSession(sid, {
            streamAssistantId,
            signal: controller.signal,
            onStreamUpdate: ({ message, liveActivity, timeline }) => {
              if (controller.signal.aborted || activeSessionIdRef.current !== sid) return
              setChatLiveActivity(liveActivity)
              if (timeline !== undefined) setChatTimeline(timeline)
              setChatMessages((prev) => {
                const idx = prev.findIndex((m) => m.id === streamAssistantId)
                if (idx >= 0) {
                  return prev.map((m) => (m.id === streamAssistantId ? { ...m, ...message } : m))
                }
                const last = prev[prev.length - 1]
                if (last && last.role === 'assistant' && last.streaming) {
                  return prev.map((m, i) => (i === prev.length - 1 ? { ...m, ...message, id: m.id } : m))
                }
                return [...prev, { ...message, id: streamAssistantId }]
              })
            },
          })

          if (controller.signal.aborted) return

          if (activeSessionIdRef.current === sid) {
            setChatMessages(attached.messages)
            setChatTimeline(attached.timeline ?? null)
            setChatRunning(false)
            setQueuedCount(0)
            setChatLiveActivity(null)
          } else {
            markSessionUnread(sid)
          }

          await reloadVaultAndActiveNote()
          broadcastVaultSync()
          await refreshSessions(activeSessionIdRef.current)
        } finally {
          if (attachingSessionIdRef.current === sid) {
            attachingSessionIdRef.current = null
            attachAbortRef.current = null
          }
        }
      })()

      return true
    },
    [detachCurrentAttach, markSessionUnread, refreshSessions, reloadVaultAndActiveNote],
  )

  // Initial Obsidian vault scan + declarative settings wiring + full workspace UI state restoration
  useEffect(() => {
    initGenuiAssetBase()
    let cancelled = false

    const initPromise = (async () => {
      const settings = await loadSuijiSettings()
      appSettingsRef.current = settings
      ingest.setAutoTag(settings.autoTag)
      sessionMgr.setAutoTag(settings.autoTag)

      await vault.init()
      if (settings.vaultPath && settings.vaultPath !== vault.getVaultDiskPath()) {
        await vault.openExternalVault(settings.vaultPath).catch(() => {})
      }
      return vault.getIndex()
    })()
    vaultReadyRef.current = initPromise

    const unsubSettings = subscribeSuijiSettings((next, changedKeys) => {
      appSettingsRef.current = next
      ingest.setAutoTag(next.autoTag)
      sessionMgr.setAutoTag(next.autoTag)
      if (changedKeys.includes('vaultPath')) {
        if (next.vaultPath && next.vaultPath !== vault.getVaultDiskPath()) {
          void vault
            .openExternalVault(next.vaultPath)
            .then((idx) => {
              if (cancelled) return
              setActiveNoteId(null)
              setActiveNoteMd('')
              setActiveExportId(null)
              setActiveView('home')
              setSearchQuery('')
              bumpVault()
              toast(`已切换至 Obsidian 工作区「${idx.vaultName}」`, 'success')
            })
            .catch(() => {})
        } else if (!next.vaultPath && !vault.isDefaultVault()) {
          void vault
            .switchToDefaultVault()
            .then(() => {
              if (cancelled) return
              setActiveNoteId(null)
              setActiveNoteMd('')
              setActiveExportId(null)
              setActiveView('home')
              setSearchQuery('')
              bumpVault()
              toast('已切换至随记默认工作区', 'success')
            })
            .catch(() => {})
        }
      }
    })

    void (async () => {
      await initPromise
      if (cancelled) return
      bumpVault()

      const vaultPath = vault.getActiveVaultDescriptor().path
      const persisted = loadWorkspaceUiState(vaultPath)

      if (persisted) {
        setLeftOpen(persisted.leftOpen)
        setViewMode(persisted.viewMode)
        if (persisted.selectedModel) {
          setSelectedModel(persisted.selectedModel)
          saveSelectedModel(persisted.selectedModel)
        }
        if (persisted.unreadSessionIds.length > 0) {
          unreadIdsRef.current = new Set(persisted.unreadSessionIds)
          setUnreadSessionIds(persisted.unreadSessionIds)
        }

        // Restore active view & note/export without snapping back to Home!
        // Keep right AI drawer closed by default when landing on Home or Graph to avoid competing composers.
        if (persisted.activeView === 'note' && persisted.activeNoteId) {
          const restoredNote = vault.getItemById(persisted.activeNoteId)
          if (restoredNote) {
            setActiveNoteId(restoredNote.id)
            setActiveView('note')
            setRightOpen(persisted.rightOpen)
            const md = await vault.getNoteContent(restoredNote)
            if (!cancelled) setActiveNoteMd(md)
          }
        } else if (persisted.activeView === 'artifact' && persisted.activeExportId) {
          const restoredExport = vault.getExportById(persisted.activeExportId)
          if (restoredExport) {
            setActiveExportId(restoredExport.id)
            setActiveView('artifact')
            setRightOpen(persisted.rightOpen)
            if (persisted.activeNoteId && vault.getItemById(persisted.activeNoteId)) {
              setActiveNoteId(persisted.activeNoteId)
            }
          }
        } else if (persisted.activeView === 'graph') {
          setActiveView('graph')
        }
      }

      // Check if opened from Floating Capsule with ?sessionId=...
      let querySid = ''
      try {
        querySid = new URLSearchParams(window.location.search).get('sessionId') || ''
      } catch {
        // ignore
      }
      if (querySid) {
        setRightOpen(true)
      }

      const preferredSid = querySid || persisted?.activeSessionId || ''
      const list = await sessionMgr.listSessions(
        GLOBAL_SCOPE_KEY,
        preferredSid || null,
        unreadIdsRef.current,
      )
      if (cancelled) return

      prevRunningIdsRef.current = new Set(list.filter((s) => s.running).map((s) => s.id))

      const matchedPreferred =
        preferredSid && list.some((s) => s.id === preferredSid) ? preferredSid : ''
      const targetSid = querySid || matchedPreferred || list[0]?.id || ''

      setSessions(
        list.map((s) => ({
          ...s,
          active: s.id === targetSid,
          unread: Boolean(unreadIdsRef.current.has(s.id) && s.id !== targetSid),
        })),
      )

      if (targetSid) {
        activeSessionIdRef.current = targetSid
        setActiveSessionId(targetSid)
        clearSessionUnread(targetSid)
        const loaded = await sessionMgr.loadSessionMessages(targetSid)
        if (!cancelled) {
          setChatMessages(loaded.messages)
          setChatTimeline(loaded.timeline ?? null)
          if (loaded.title) setThreadTitle(formatSessionTitle(loaded.title, '随记 AI 对话'))
          const sessionMeta = list.find((s) => s.id === targetSid)
          const shouldReattach = Boolean(loaded.running || sessionMeta?.running)
          if (shouldReattach) {
            void attachIfRunning(targetSid, true, loaded.messages)
          }
        }
      }

      uiStateHydratedRef.current = true
    })()

    // Debounced cross-window vault sync (BroadcastChannel + storage) & model sync
    const unsubVaultSync = subscribeVaultSync(() => {
      void reloadVaultAndActiveNote()
    })
    const onStorage = (ev: StorageEvent) => {
      if (ev.key === LS_SELECTED_MODEL_KEY) {
        setSelectedModel(loadSelectedModel())
      }
    }
    window.addEventListener('storage', onStorage)
    return () => {
      cancelled = true
      detachCurrentAttach()
      unsubSettings()
      unsubVaultSync()
      window.removeEventListener('storage', onStorage)
    }
  }, [attachIfRunning, bumpVault, clearSessionUnread, detachCurrentAttach, reloadVaultAndActiveNote])

  const activeVault = useMemo(() => vault.getActiveVaultDescriptor(), [vaultVersion])
  const recentVaults = useMemo(() => vault.getRecentVaults(), [vaultVersion])
  const allItems = useMemo(() => vault.getIndex().items, [vaultVersion])
  const folders = useMemo(() => vault.getFolders(), [vaultVersion])
  const filteredItems = useMemo(() => vault.searchItems(searchQuery), [vaultVersion, searchQuery])
  const exportsList = useMemo(() => vault.getIndex().exports, [vaultVersion])
  const allTags = useMemo(() => vault.getAllTags(), [vaultVersion])
  const backlinkIndex = useMemo(() => vault.getBacklinkIndex(), [vaultVersion])

  // Persist workspace UI state per vault path (Zero state loss on sidebar switch)
  useEffect(() => {
    if (!uiStateHydratedRef.current) return
    saveWorkspaceUiState(activeVault.path, {
      activeView,
      activeNoteId,
      activeExportId,
      activeSessionId,
      leftOpen,
      rightOpen,
      viewMode,
      selectedModel,
      unreadSessionIds,
    })
  }, [
    activeVault.path,
    activeView,
    activeNoteId,
    activeExportId,
    activeSessionId,
    leftOpen,
    rightOpen,
    viewMode,
    selectedModel,
    unreadSessionIds,
  ])

  // Re-check running state & background session statuses on visibilitychange / window focus
  useEffect(() => {
    const syncOnReturn = () => {
      if (document.visibilityState && document.visibilityState !== 'visible') return
      const curSid = activeSessionIdRef.current
      void refreshSessions(curSid)
      if (curSid && !localRunningSessionsRef.current.has(curSid)) {
        void (async () => {
          const loaded = await sessionMgr.loadSessionMessages(curSid)
          if (activeSessionIdRef.current !== curSid) return
          if (loaded.running) {
            setChatMessages(loaded.messages)
            setChatTimeline(loaded.timeline ?? null)
            void attachIfRunning(curSid, true, loaded.messages)
          }
        })()
      }
    }
    document.addEventListener('visibilitychange', syncOnReturn)
    window.addEventListener('focus', syncOnReturn)
    return () => {
      document.removeEventListener('visibilitychange', syncOnReturn)
      window.removeEventListener('focus', syncOnReturn)
    }
  }, [attachIfRunning, refreshSessions])

  // Periodic background poll every 3.5s while ANY session is running
  const hasAnyRunningSession = useMemo(
    () => chatRunning || sessions.some((s) => Boolean(s.running)),
    [chatRunning, sessions],
  )

  useEffect(() => {
    if (!hasAnyRunningSession) return
    const timer = window.setInterval(() => {
      void refreshSessions(activeSessionIdRef.current)
    }, 3500)
    return () => window.clearInterval(timer)
  }, [hasAnyRunningSession, refreshSessions])

  // Running timer for AgentOutputView
  useEffect(() => {
    if (!chatRunning) {
      setElapsedSec(0)
      return
    }
    const started = Date.now()
    const timer = window.setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - started) / 1000))
    }, 500)
    return () => window.clearInterval(timer)
  }, [chatRunning])

  const activeNote = useMemo(
    () => (activeNoteId ? vault.getItemById(activeNoteId) || null : null),
    [vaultVersion, activeNoteId],
  )
  const activeExport = useMemo(
    () => (activeExportId ? vault.getExportById(activeExportId) || null : null),
    [vaultVersion, activeExportId],
  )
  const activeBacklinks = useMemo(
    () => (activeNoteId ? backlinkIndex.incoming.get(activeNoteId) || [] : []),
    [backlinkIndex, activeNoteId],
  )
  const relatedExports = useMemo(
    () => (activeNoteId ? exportsList.filter((ex) => ex.sourceItemIds.includes(activeNoteId)) : []),
    [exportsList, activeNoteId],
  )

  const handleModelChange = useCallback(async (next: DuiModelSelection) => {
    setSelectedModel(next)
    saveSelectedModel(next)
    const curSid = activeSessionIdRef.current
    if (curSid) {
      await sessionMgr.selectSessionModel(curSid, next)
    }
  }, [])

  const handleCopyText = useCallback((text: string, label = '已复制到剪贴板') => {
    if (window.DSHApp?.system?.copyText) {
      void window.DSHApp.system
        .copyText(text)
        .then(() => toast(label, 'success'))
        .catch(() => {
          void navigator.clipboard?.writeText?.(text).catch(() => {})
          toast(label, 'success')
        })
      return
    }
    void navigator.clipboard?.writeText?.(text).catch(() => {})
    toast(label, 'success')
  }, [])

  const handleSelectHome = useCallback(() => {
    setActiveExportId(null)
    setHighlightQuery(null)
    setActiveView('home')
  }, [])

  const handleSelectGraph = useCallback(() => {
    setActiveExportId(null)
    setHighlightQuery(null)
    setActiveView('graph')
  }, [])

  const handleSelectNote = useCallback(async (id: string, highlight?: string | null) => {
    const item = vault.getItemById(id)
    if (!item) return
    setActiveExportId(null)
    activeNoteIdRef.current = id
    setActiveNoteId(id)
    setHighlightQuery(highlight && highlight.trim() ? highlight.trim() : null)
    setActiveView('note')
    const md = await vault.getNoteContent(item)
    if (activeNoteIdRef.current !== id) return
    setActiveNoteMd(md)
  }, [])

  // Register ONLY `openNote` as `ui-rpc` exclusively in `main.tsx` (all save/extract tools are headless!)
  useEffect(() => {
    return registerOpenNoteCapabilityHandler({
      vault,
      ensureReady: () => vaultReadyRef.current || vault.init(),
      onReloaded: bumpVault,
      onSelectNote: handleSelectNote,
    })
  }, [bumpVault, handleSelectNote])

  const handleSelectExport = useCallback((id: string) => {
    setActiveExportId(id)
    setActiveView('artifact')
  }, [])

  const handleOpenObsidianFolder = useCallback(async () => {
    try {
      const idx = await vault.pickAndOpenObsidianVault()
      if (!idx) return
      void saveSuijiSettingsPatch({ vaultPath: idx.vaultPath })
      setActiveNoteId(null)
      setActiveNoteMd('')
      setActiveExportId(null)
      setActiveView('home')
      setSearchQuery('')
      bumpVault()
      toast(`已打开 Obsidian 工作区「${idx.vaultName}」（${idx.items.length} 篇笔记）`, 'success')
    } catch (err) {
      toast(err instanceof Error ? err.message : String(err), 'error')
    }
  }, [bumpVault])

  const handleSwitchVault = useCallback(
    async (path: string) => {
      try {
        const idx = await vault.openExternalVault(path)
        void saveSuijiSettingsPatch({ vaultPath: idx.vaultPath })
        setActiveNoteId(null)
        setActiveNoteMd('')
        setActiveExportId(null)
        setActiveView('home')
        setSearchQuery('')
        bumpVault()
        toast(`已切换至「${idx.vaultName}」（${idx.items.length} 篇笔记）`, 'success')
      } catch (err) {
        toast(`切换工作区失败：${err instanceof Error ? err.message : String(err)}`, 'error')
      }
    },
    [bumpVault],
  )

  const handleSwitchDefaultVault = useCallback(async () => {
    try {
      const idx = await vault.switchToDefaultVault()
      void saveSuijiSettingsPatch({ vaultPath: '' })
      setActiveNoteId(null)
      setActiveNoteMd('')
      setActiveExportId(null)
      setActiveView('home')
      setSearchQuery('')
      bumpVault()
      toast(`已切换至随记默认工作区（${idx.items.length} 篇笔记）`, 'success')
    } catch (err) {
      toast(`切换失败：${err instanceof Error ? err.message : String(err)}`, 'error')
    }
  }, [bumpVault])

  const handleOpenWikilink = useCallback(
    async (targetName: string) => {
      const [rawTargetPart, rawSubPart] = targetName.split('#')
      const cleanTarget = (rawTargetPart || '').trim().replace(/^\/+/, '')
      const subHeading = (rawSubPart || '').replace(/^\^/, '').trim()
      const isAttachmentRef =
        cleanTarget.startsWith('attachments/') ||
        /\.(pdf|docx|pptx|png|jpe?g|webp|gif|bmp|tiff?|heic|avif|svg|wav|mp3|m4a|ogg|flac|aac|mp4|mov|webm|m4v|html?|txt|csv|json|zip|xlsx)$/i.test(
          cleanTarget,
        )
      if (isAttachmentRef) {
        const indexedRel = vault.resolveVaultMediaRelPath(cleanTarget)
        const absPath = vault.resolvePath(indexedRel || cleanTarget)
        if (window.DSHApp?.system?.openExternal) {
          await window.DSHApp.system.openExternal(absPath).catch(() => {
            if (window.DSHApp?.system?.revealInFinder) {
              void window.DSHApp.system.revealInFinder(absPath).catch(() => {})
            }
          })
        } else if (window.DSHApp?.system?.revealInFinder) {
          await window.DSHApp.system.revealInFinder(absPath).catch(() => {})
        }
        return
      }
      const existing = vault.findItemByTitle(cleanTarget || targetName)
      if (existing) {
        await handleSelectNote(existing.id)
        if (subHeading) {
          setHighlightQuery(subHeading)
        }
        return
      }
      const { item, markdown } = await vault.createNote({
        title: targetName,
        topic: activeView === 'note' ? activeNote?.topic || '' : '',
        tags: ['双向链接'],
        markdown: activeNote ? `关联自 [[${activeNote.title}]]。\n\n` : '',
        sourceRef: activeNote ? `由 [[${activeNote.title}]] 链接创建` : undefined,
      })
      bumpVault()
      setActiveExportId(null)
      setActiveNoteId(item.id)
      setActiveNoteMd(markdown)
      setActiveView('note')
      setViewMode('wysiwyg')
      toast(`已新建双向链接笔记：《${item.title}》`, 'success')
    },
    [activeNote, activeView, bumpVault, handleSelectNote],
  )

  const handleCreateNote = useCallback(
    async (folder?: string) => {
      const targetFolder =
        folder !== undefined ? folder : activeView === 'note' ? activeNote?.topic || '' : ''
      const tpl = buildNoteFromTemplate(appSettingsRef.current.defaultTemplate)
      const { item, markdown } = await vault.createNote({
        title: tpl.title,
        topic: targetFolder,
        tags: tpl.tags,
        markdown: tpl.markdown,
      })
      bumpVault()
      setActiveExportId(null)
      setActiveNoteId(item.id)
      setActiveNoteMd(markdown)
      setActiveView('note')
      setViewMode('wysiwyg')
    },
    [activeNote?.topic, activeView, bumpVault],
  )

  const handleCreateFolder = useCallback(
    async (folderName: string) => {
      try {
        const created = await vault.createFolder(folderName)
        bumpVault()
        toast(`已创建文件夹「${created}」`, 'success')
      } catch (err) {
        toast(err instanceof Error ? err.message : String(err), 'error')
      }
    },
    [bumpVault],
  )

  const handleMoveNote = useCallback(
    async (id: string, targetFolder: string) => {
      try {
        const moved = await vault.moveNoteToFolder(id, targetFolder)
        if (!moved) return
        if (moved.id !== id) {
          if (activeNoteIdRef.current === id) {
            setActiveNoteId(moved.id)
          }
          bumpVault()
          toast(`已移动《${moved.title}》至「${targetFolder || '根目录'}」`, 'success')
        }
      } catch (err) {
        toast(`移动失败：${err instanceof Error ? err.message : String(err)}`, 'error')
      }
    },
    [bumpVault],
  )

  const handleRenameFolder = useCallback(
    async (oldFolderPath: string, nextName: string) => {
      try {
        const prevActive = activeNoteIdRef.current
        const nextPath = await vault.renameFolder(oldFolderPath, nextName)
        if (nextPath !== oldFolderPath) {
          if (prevActive && prevActive.startsWith(`${oldFolderPath}/`)) {
            setActiveNoteId(`${nextPath}/${prevActive.slice(oldFolderPath.length + 1)}`)
          }
          bumpVault()
          toast(`已重命名文件夹为「${nextPath}」`, 'success')
        }
      } catch (err) {
        toast(`重命名文件夹失败：${err instanceof Error ? err.message : String(err)}`, 'error')
      }
    },
    [bumpVault],
  )

  const handleDeleteFolder = useCallback(
    async (folderPath: string) => {
      try {
        const prevActive = activeNoteIdRef.current
        await vault.deleteFolder(folderPath)
        if (prevActive && prevActive.startsWith(`${folderPath}/`)) {
          setActiveNoteId(null)
          setActiveNoteMd('')
          setActiveView('home')
        }
        bumpVault()
        toast(`已删除文件夹「${folderPath}」`, 'info')
      } catch (err) {
        toast(`删除文件夹失败：${err instanceof Error ? err.message : String(err)}`, 'error')
      }
    },
    [bumpVault],
  )

  const handleOpenFullGraph = useCallback(() => {
    setActiveExportId(null)
    setHighlightQuery(null)
    setActiveView('graph')
  }, [])

  const handleSaveNote = useCallback(
    async (patch: { title: string; topic: string; tags: string[]; markdown: string }) => {
      if (!activeNoteId) return
      try {
        setActiveNoteMd(patch.markdown)
        const updated = await vault.updateNote(activeNoteId, patch)
        if (updated && updated.id !== activeNoteId) {
          setActiveNoteId(updated.id)
        }
        bumpVault()
      } catch (err) {
        toast(`自动保存失败：${err instanceof Error ? err.message : String(err)}`, 'error')
      }
    },
    [activeNoteId, bumpVault],
  )

  const handleRenameNote = useCallback(
    async (id: string, newTitle: string) => {
      const updated = await vault.updateNote(id, { title: newTitle })
      if (updated) {
        if (activeNoteIdRef.current === id) {
          setActiveNoteId(updated.id)
        }
        bumpVault()
        toast(`已重命名为《${updated.title}》`, 'success')
      }
    },
    [bumpVault],
  )

  const handleDeleteNote = useCallback(
    async (id: string) => {
      await vault.deleteItem(id)
      bumpVault()
      if (activeNoteIdRef.current === id) {
        setActiveNoteId(null)
        setActiveNoteMd('')
        setActiveView('home')
      }
      toast('已删除笔记', 'info')
    },
    [bumpVault],
  )

  const runIngestTask = useCallback(async (task: () => Promise<KnowledgeItem>, dedupKey?: string) => {
    if (dedupKey) {
      if (inFlightIngestKeysRef.current.has(dedupKey)) return
      inFlightIngestKeysRef.current.add(dedupKey)
    }
    setIngestingCount((c) => c + 1)
    try {
      await task()
    } finally {
      if (dedupKey) inFlightIngestKeysRef.current.delete(dedupKey)
      setIngestingCount((c) => Math.max(0, c - 1))
    }
  }, [])

  const makeIngestCallbacks = useCallback(
    () => ({
      onUpdate: (item: KnowledgeItem) => {
        bumpVault()
        if (activeViewRef.current === 'note' && activeNoteIdRef.current === item.id) {
          void vault.getNoteContent(item).then((md) => {
            if (activeNoteIdRef.current === item.id) setActiveNoteMd(md)
          })
        }
      },
      onProgress: (progress: IngestTaskProgress) => {
        setIngestQueueCollapsed(false)
        setIngestTasks((prev) => {
          const idx = prev.findIndex((t) => t.taskId === progress.taskId)
          if (idx >= 0) {
            const next = [...prev]
            next[idx] = progress
            return next
          }
          return [progress, ...prev].slice(0, 12)
        })
      },
      onComplete: (item: KnowledgeItem, markdown: string) => {
        bumpVault()
        if (activeViewRef.current === 'note' && activeNoteIdRef.current === item.id) {
          setActiveNoteMd(markdown)
        }
      },
      onError: (_item: KnowledgeItem, err: Error) => {
        bumpVault()
        toast(`入库失败：${err.message}`, 'error')
      },
    }),
    [bumpVault],
  )

  const handleRetryIngestTask = useCallback(
    (task: IngestTaskProgress) => {
      const retry = task.retryPayload
      if (!retry) return
      setIngestTasks((prev) => prev.filter((t) => t.taskId !== task.taskId))
      if (retry.kind === 'url') {
        void runIngestTask(() => ingest.ingestUrl(retry.value, retry.folder, makeIngestCallbacks()))
      } else if (retry.kind === 'file-path') {
        void runIngestTask(() => ingest.ingestFilePath(retry.value, retry.folder, makeIngestCallbacks()))
      } else {
        void runIngestTask(() =>
          ingest.ingestTopicOrText(retry.value, retry.folder, makeIngestCallbacks()),
        )
      }
    },
    [makeIngestCallbacks, runIngestTask],
  )

  const handleDropBrowserFiles = useCallback(
    (files: File[]) => {
      const targetFolder =
        activeViewRef.current === 'note'
          ? vault.getItemById(activeNoteIdRef.current || '')?.topic || ''
          : ''
      for (const f of files) {
        const key = `file:${f.name}:${f.size}:${f.lastModified}`
        void runIngestTask(() => ingest.ingestBrowserFile(f, targetFolder, makeIngestCallbacks()), key)
      }
    },
    [makeIngestCallbacks, runIngestTask],
  )

  const handlePickFiles = useCallback(async () => {
    const targetFolder = activeView === 'note' ? activeNote?.topic || '' : ''
    if (window.DSHApp?.system?.pickFile) {
      try {
        const res = await window.DSHApp.system.pickFile({
          title: '选择要转写入随记的文件',
          multiple: true,
          files: true,
          directories: false,
        })
        if (!res || res.canceled || !res.paths?.length) return
        for (const p of res.paths) {
          void runIngestTask(() => ingest.ingestFilePath(p, targetFolder, makeIngestCallbacks()), `path:${p}`)
        }
        return
      } catch {
        // Fallback to hidden file input
      }
    }
    if (hiddenFileInputRef.current) {
      hiddenFileInputRef.current.value = ''
      hiddenFileInputRef.current.click()
    }
  }, [activeNote?.topic, activeView, makeIngestCallbacks, runIngestTask])

  const handleRetryIngest = useCallback(
    (target: KnowledgeItem) => {
      if (target.sourceType === 'url' && isLikelyUrl(target.sourceRef)) {
        void runIngestTask(() => ingest.ingestUrl(target.sourceRef, target.topic, makeIngestCallbacks()))
      } else if (target.sourceType === 'file' && target.sourceRef.startsWith('/')) {
        void runIngestTask(() => ingest.ingestFilePath(target.sourceRef, target.topic, makeIngestCallbacks()))
      } else {
        void runIngestTask(() =>
          ingest.ingestTopicOrText(target.sourceRef || target.title, target.topic, makeIngestCallbacks()),
        )
      }
    },
    [makeIngestCallbacks, runIngestTask],
  )

  const handleRevealFile = useCallback(async (path: string) => {
    if (!window.DSHApp?.system?.revealInFinder) {
      toast(`路径：${path}`, 'info')
      return
    }
    await window.DSHApp.system.revealInFinder(path).catch((err) => {
      toast(`无法打开访达：${err instanceof Error ? err.message : String(err)}`, 'error')
    })
  }, [])

  const handleOpenExternal = useCallback(async (pathOrUrl: string) => {
    if (window.DSHApp?.system?.openExternal) {
      try {
        await window.DSHApp.system.openExternal(pathOrUrl)
        return
      } catch {
        // fallback
      }
    }
    if (/^https?:\/\//i.test(pathOrUrl)) {
      window.open(pathOrUrl, '_blank', 'noopener,noreferrer')
    } else {
      toast(`路径：${pathOrUrl}`, 'info')
    }
  }, [])

  const handleOpenSource = useCallback(
    (target: KnowledgeItem) => {
      if (target.attachmentPath) {
        void handleOpenExternal(vault.resolvePath(target.attachmentPath))
      } else if (isLikelyUrl(target.sourceRef)) {
        void handleOpenExternal(target.sourceRef)
      } else if (target.sourceRef.startsWith('/')) {
        void handleRevealFile(target.sourceRef)
      } else {
        void handleRevealFile(vault.resolvePath(target.notePath))
      }
    },
    [handleOpenExternal, handleRevealFile],
  )

  // Export helpers (.docx / .pptx / .md)
  const handleExportDocx = useCallback(
    async (spec: WordDocumentSpec, existing?: ExportRecord) => {
      try {
        const bytes = generateDocx(spec)
        const defaultName = `${slugifyFilename(spec.title, 'report')}.docx`
        const record: ExportRecord = existing
          ? { ...existing, title: spec.title, docSpec: spec, updatedAt: new Date().toISOString() }
          : {
              id: createId('exp'),
              title: spec.title,
              format: 'docx',
              sourceItemIds: activeNoteId ? [activeNoteId] : [],
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
              docSpec: spec,
            }
        await vault.saveExport(record, bytes)
        bumpVault()
        setActiveExportId(record.id)
        setActiveView('artifact')

        if (window.DSHApp?.system?.saveFile && window.DSHApp?.system?.writeFile) {
          const picked = await window.DSHApp.system
            .saveFile({ title: '导出 Word 文档 (.docx)', defaultName, allowedExtensions: ['docx'] })
            .catch(() => null)
          if (picked && !picked.canceled && picked.path) {
            const finalPath = picked.path.toLowerCase().endsWith('.docx') ? picked.path : `${picked.path}.docx`
            await window.DSHApp.system.writeFile({
              path: finalPath,
              content: vault.bytesToBase64(bytes),
              encoding: 'base64',
            })
            record.filePath = finalPath
            await vault.saveExport(record)
            bumpVault()
          }
        } else if (!record.filePath) {
          triggerBrowserDownload(
            bytes,
            defaultName,
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          )
        }
        toast(`已导出 Word：${defaultName}`, 'success')
      } catch (err) {
        toast(`导出 Word 失败：${err instanceof Error ? err.message : String(err)}`, 'error')
      }
    },
    [activeNoteId, bumpVault],
  )

  const handleExportPptx = useCallback(
    async (spec: PptDeckSpec, existing?: ExportRecord) => {
      try {
        const bytes = generatePptx(spec)
        const defaultName = `${slugifyFilename(spec.title, 'deck')}.pptx`
        const record: ExportRecord = existing
          ? { ...existing, title: spec.title, deckSpec: spec, updatedAt: new Date().toISOString() }
          : {
              id: createId('exp'),
              title: spec.title,
              format: 'pptx',
              sourceItemIds: activeNoteId ? [activeNoteId] : [],
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
              deckSpec: spec,
            }
        await vault.saveExport(record, bytes)
        bumpVault()
        setActiveExportId(record.id)
        setActiveView('artifact')

        if (window.DSHApp?.system?.saveFile && window.DSHApp?.system?.writeFile) {
          const picked = await window.DSHApp.system
            .saveFile({ title: '导出 PowerPoint (.pptx)', defaultName, allowedExtensions: ['pptx'] })
            .catch(() => null)
          if (picked && !picked.canceled && picked.path) {
            const finalPath = picked.path.toLowerCase().endsWith('.pptx') ? picked.path : `${picked.path}.pptx`
            await window.DSHApp.system.writeFile({
              path: finalPath,
              content: vault.bytesToBase64(bytes),
              encoding: 'base64',
            })
            record.filePath = finalPath
            await vault.saveExport(record)
            bumpVault()
          }
        } else if (!record.filePath) {
          triggerBrowserDownload(
            bytes,
            defaultName,
            'application/vnd.openxmlformats-officedocument.presentationml.presentation',
          )
        }
        toast(`已导出 PPT：${defaultName}`, 'success')
      } catch (err) {
        toast(`导出 PPT 失败：${err instanceof Error ? err.message : String(err)}`, 'error')
      }
    },
    [activeNoteId, bumpVault],
  )

  const handleExportMarkdown = useCallback(async (spec: WordDocumentSpec) => {
    const md = wordSpecToMarkdown(spec)
    const defaultName = `${slugifyFilename(spec.title, 'report')}.md`
    if (window.DSHApp?.system?.saveFile && window.DSHApp?.system?.writeFile) {
      try {
        const picked = await window.DSHApp.system.saveFile({
          title: '导出 Markdown (.md)',
          defaultName,
          allowedExtensions: ['md'],
        })
        if (picked && !picked.canceled && picked.path) {
          await window.DSHApp.system.writeFile({ path: picked.path, content: md, encoding: 'utf8' })
          toast(`已导出 ${defaultName}`, 'success')
          return
        }
        return
      } catch {
        // fallback
      }
    }
    triggerBrowserDownload(md, defaultName, 'text/markdown;charset=utf-8')
    toast(`已导出 ${defaultName}`, 'success')
  }, [])

  const handleCompileArtifact = useCallback(
    async (opts: {
      topicPrompt: string
      sourceText?: string
      format: 'docx' | 'pptx'
      sourceIds?: string[]
      overrideAttachments?: ContextAttachment[]
    }) => {
      toast(opts.format === 'docx' ? '正在编译 Word 文档…' : '正在编排 16:9 PPT…', 'info')
      const usedAttachments = opts.overrideAttachments ?? attachments
      try {
        if (opts.format === 'docx') {
          const spec = await sessionMgr.compileWordSpec({
            topicPrompt: opts.topicPrompt,
            sourceText: opts.sourceText,
            attachments: usedAttachments,
          })
          const bytes = generateDocx(spec)
          const record: ExportRecord = {
            id: createId('exp'),
            title: spec.title,
            format: 'docx',
            sourceItemIds: opts.sourceIds || (activeNoteId ? [activeNoteId] : []),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            docSpec: spec,
          }
          await vault.saveExport(record, bytes)
          bumpVault()
          setActiveExportId(record.id)
          setActiveView('artifact')
          toast(`已生成 Word：《${spec.title}》`, 'success')
        } else {
          const spec = await sessionMgr.compilePptSpec({
            topicPrompt: opts.topicPrompt,
            sourceText: opts.sourceText,
            attachments: usedAttachments,
          })
          const bytes = generatePptx(spec)
          const record: ExportRecord = {
            id: createId('exp'),
            title: spec.title,
            format: 'pptx',
            sourceItemIds: opts.sourceIds || (activeNoteId ? [activeNoteId] : []),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            deckSpec: spec,
          }
          await vault.saveExport(record, bytes)
          bumpVault()
          setActiveExportId(record.id)
          setActiveView('artifact')
          toast(`已生成 PPT：《${spec.title}》`, 'success')
        }
      } catch (err) {
        toast(`生成失败：${err instanceof Error ? err.message : String(err)}`, 'error')
      }
    },
    [activeNoteId, attachments, bumpVault],
  )

  const handleExportNoteAs = useCallback(
    async (it: KnowledgeItem, fmt: 'docx' | 'pptx') => {
      const sourceText =
        activeNoteIdRef.current === it.id ? activeNoteMd : await vault.getNoteContent(it)
      void handleCompileArtifact({
        topicPrompt: `基于笔记《${it.title}》生成${fmt === 'docx' ? 'Word 专题报告' : '8页汇报PPT'}`,
        sourceText,
        format: fmt,
        sourceIds: [it.id],
      })
    },
    [activeNoteMd, handleCompileArtifact],
  )

  const handleSlashAction = useCallback(
    (actionId: SuijiSlashActionId): boolean => {
      if (actionId === 'import-file') {
        void handlePickFiles()
        return true
      }
      if (actionId === 'new-note') {
        void handleCreateNote()
        return true
      }
      if (actionId === 'export-word' || actionId === 'export-ppt') {
        const fmt = actionId === 'export-word' ? 'docx' : 'pptx'
        if (activeView === 'note' && activeNote) {
          void handleExportNoteAs(activeNote, fmt)
          return true
        }
        if (attachments.length > 0) {
          const snap = attachments
          setAttachments([])
          void handleCompileArtifact({
            topicPrompt:
              fmt === 'docx'
                ? '基于已附加材料与知识库生成 Word 专题报告'
                : '基于已附加材料与知识库生成 8 页汇报 PPT',
            format: fmt,
            overrideAttachments: snap,
          })
          return true
        }
        // Let `/word ` or `/ppt ` insert into composer so user can type a topic
        return false
      }
      return false
    },
    [activeNote, activeView, attachments, handleCompileArtifact, handleCreateNote, handleExportNoteAs, handlePickFiles],
  )

  const sharedTriggers = useMemo(
    () =>
      buildSuijiComposerTriggers({
        items: allItems,
        folders,
        allTags,
        attachContextChips: true,
        onSlashAction: handleSlashAction,
      }),
    [allItems, folders, allTags, handleSlashAction],
  )

  // Context attachments (drag from Left Rail OR select text in Center Pane)
  const handleDropVaultItem = useCallback(async (payload: SuijiDragPayload) => {
    setRightOpen(true)
    if (payload.kind === 'note') {
      const item = vault.getItemById(payload.id)
      if (!item) return
      const content = await vault.getNoteContent(item)
      setAttachments((prev) => {
        if (prev.some((a) => a.noteId === item.id)) return prev
        return [
          ...prev,
          {
            id: createId('att'),
            kind: 'note',
            label: item.title,
            noteId: item.id,
            content,
            meta: item.topic || '根目录',
          },
        ]
      })
      toast(`已附加笔记《${item.title}》至右侧 AI`, 'info')
    } else {
      const ex = vault.getExportById(payload.id)
      if (!ex) return
      const content = ex.docSpec
        ? wordSpecToMarkdown(ex.docSpec)
        : ex.deckSpec
          ? ex.deckSpec.slides.map((s, i) => `Slide ${i + 1}: ${s.title}\n${(s.bullets || []).join('\n')}`).join('\n\n')
          : ex.title
      setAttachments((prev) => {
        if (prev.some((a) => a.exportId === ex.id)) return prev
        return [
          ...prev,
          {
            id: createId('att'),
            kind: 'file',
            label: `${ex.format.toUpperCase()} · ${ex.title}`,
            exportId: ex.id,
            content,
          },
        ]
      })
    }
  }, [])

  const handleAddContextChip = useCallback(async (chip: ContextChipItem) => {
    if (chip.id.startsWith('note:')) {
      const noteId = chip.id.slice('note:'.length)
      const item = vault.getItemById(noteId)
      if (!item) return
      const content = await vault.getNoteContent(item)
      setAttachments((prev) => {
        if (prev.some((a) => a.noteId === item.id)) return prev
        return [
          ...prev,
          {
            id: createId('att'),
            kind: 'note',
            label: item.title,
            noteId: item.id,
            content,
            meta: item.topic || '根目录',
          },
        ]
      })
      return
    }
    if (chip.id.startsWith('folder:')) {
      const folderPath = chip.id.slice('folder:'.length)
      const prefix = `${folderPath}/`
      const folderNotes = vault
        .getIndex()
        .items.filter((it) => it.topic === folderPath || it.topic.startsWith(prefix))
        .slice(0, 8)
      const chunks: string[] = []
      let used = 0
      for (const note of folderNotes) {
        const md = await vault.getNoteContent(note)
        const block = `### [[${note.title}]] (${note.notePath})\n${md.slice(0, 2400)}`
        if (used + block.length > 10000) break
        chunks.push(block)
        used += block.length
      }
      setAttachments((prev) => {
        if (prev.some((a) => a.id === chip.id)) return prev
        return [
          ...prev,
          {
            id: chip.id,
            kind: 'file',
            label: chip.label,
            content: chunks.join('\n\n') || `目录「${folderPath}」中暂无笔记。`,
            meta: chip.meta,
          },
        ]
      })
      return
    }
    setAttachments((prev) => appendContextChipAttachment(prev, chip, createId('quote')))
  }, [])

  const handleSendSelectionToAi = useCallback((selectedText: string, sourceTitle: string, sourceNoteId: string) => {
    setRightOpen(true)
    setAttachments((prev) => [
      ...prev,
      {
        id: createId('sel'),
        kind: 'text',
        label: `摘录 · ${sourceTitle.slice(0, 12)}`,
        noteId: sourceNoteId,
        content: selectedText,
        meta: `${selectedText.length} 字`,
      },
    ])
    toast('已将选中片段附加到右侧 AI', 'info')
  }, [])

  // Right Panel Chat actions (Unified Hidden-Tag Global Sessions + Auto-Reattach)
  const handleSelectSession = useCallback(
    async (sid: string) => {
      detachCurrentAttach()
      activeSessionIdRef.current = sid
      setActiveSessionId(sid)
      clearSessionUnread(sid)
      setChatError(null)
      setQueuedCount(0)

      const loaded = await sessionMgr.loadSessionMessages(sid)
      if (activeSessionIdRef.current !== sid) return

      setChatMessages(loaded.messages)
      setChatTimeline(loaded.timeline ?? null)
      if (loaded.title) setThreadTitle(formatSessionTitle(loaded.title, '随记 AI 对话'))
      setSessions((prev) =>
        prev.map((s) => ({
          ...s,
          active: s.id === sid,
          unread: s.id === sid ? false : s.unread,
        })),
      )

      const isKnownRunning = Boolean(loaded.running || localRunningSessionsRef.current.has(sid))
      if (isKnownRunning) {
        void attachIfRunning(sid, true, loaded.messages)
      } else {
        setChatRunning(false)
        setChatLiveActivity(null)
      }
    },
    [attachIfRunning, clearSessionUnread, detachCurrentAttach],
  )

  const handleNewSession = useCallback(() => {
    detachCurrentAttach()
    activeSessionIdRef.current = null
    setActiveSessionId(null)
    setChatMessages([])
    setChatTimeline(null)
    setChatRunning(false)
    setQueuedCount(0)
    setChatLiveActivity(null)
    setChatError(null)
    setThreadTitle('随记 AI 对话')
    setSessions((prev) => prev.map((s) => ({ ...s, active: false })))
  }, [detachCurrentAttach])

  const handleRenameSession = useCallback(
    async (sid: string, nextTitle: string) => {
      const clean = formatSessionTitle(nextTitle, '随记对话')
      await sessionMgr.renameSession(sid, clean)
      if (activeSessionId === sid) {
        setThreadTitle(clean)
      }
      await refreshSessions(activeSessionId)
    },
    [activeSessionId, refreshSessions],
  )

  const handleTogglePinSession = useCallback(
    async (sid: string, pinned: boolean) => {
      await sessionMgr.togglePinSession(sid, pinned)
      await refreshSessions(activeSessionId)
    },
    [activeSessionId, refreshSessions],
  )

  const handleDeleteSession = useCallback(
    async (sid: string) => {
      await sessionMgr.deleteSession(sid)
      clearSessionUnread(sid)
      const nextList = await refreshSessions(activeSessionId === sid ? null : activeSessionId)
      if (activeSessionId === sid) {
        if (nextList.length > 0) {
          await handleSelectSession(nextList[0].id)
        } else {
          handleNewSession()
        }
      }
    },
    [activeSessionId, clearSessionUnread, handleNewSession, handleSelectSession, refreshSessions],
  )

  // Shared core runner supporting BOTH active-session chat (including Steer/Queue) AND brand-new HomeHub sessions
  const dispatchChatPrompt = useCallback(
    async (
      text: string,
      opts: {
        mode?: ChatComposerSendMode
        forceNewSession?: boolean
      } = {},
    ) => {
      const trimmed = text.trim()
      if (!trimmed) return

      // Intercept `/word ...` and `/ppt ...` directly into Artifact Compiler
      const slashArtifact = parseSlashArtifactCommand(trimmed)
      if (slashArtifact) {
        const snapAttachments = attachments
        setAttachments([])
        const topic =
          slashArtifact.topic ||
          (activeView === 'note' && activeNote
            ? `基于笔记《${activeNote.title}》生成${slashArtifact.format === 'docx' ? 'Word 专题报告' : '8页汇报PPT'}`
            : slashArtifact.format === 'docx'
              ? '基于知识库与附加材料撰写 Word 专题报告'
              : '基于知识库与附加材料生成 8 页汇报 PPT')
        void handleCompileArtifact({
          topicPrompt: topic,
          sourceText: activeView === 'note' && activeNote ? activeNoteMd : undefined,
          format: slashArtifact.format,
          sourceIds: activeView === 'note' && activeNote ? [activeNote.id] : [],
          overrideAttachments: snapAttachments,
        })
        return
      }

      const forceNew = Boolean(opts.forceNewSession)
      const currentAttachments = attachments
      const sentChips = attachmentsToContextChips(currentAttachments)
      // Immediately clear composer attachments so chips NEVER stay stuck in the input box!
      if (currentAttachments.length > 0) {
        setAttachments([])
      }

      // Case 1: Active session is ALREADY running -> Steer (插话) or Queue (排队) immediately!
      if (!forceNew && chatRunning && activeSessionIdRef.current) {
        const sid = activeSessionIdRef.current
        const sendMode: 'steer' | 'queue' = opts.mode === 'queue' ? 'queue' : 'steer'
        const optimisticUser: ChatMessage = {
          id: createId('u'),
          role: 'user',
          text: trimmed,
          createdAt: Date.now(),
          ...(sentChips.length > 0 ? { attachments: sentChips } : {}),
        }

        if (sentChips.length > 0) {
          saveSessionMessageAttachments(sid, {
            text: trimmed,
            createdAt: Date.now(),
            attachments: sentChips,
          })
        }

        if (sendMode === 'queue') {
          setQueuedCount((c) => c + 1)
        }

        // Append optimistic user message while keeping active streaming assistant bubble at tail
        setChatMessages((prev) => {
          const last = prev[prev.length - 1]
          if (last && last.role === 'assistant' && last.streaming) {
            return [...prev.slice(0, -1), optimisticUser, last]
          }
          return [...prev, optimisticUser]
        })

        try {
          await sessionMgr.steerOrQueueInSession({
            sessionId: sid,
            mode: sendMode,
            userText: trimmed,
            attachments: currentAttachments,
            activeNoteId: activeView === 'note' ? activeNoteId : null,
          })
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err)
          if (sendMode === 'queue') setQueuedCount((c) => Math.max(0, c - 1))
          setChatError(msg)
          toast(`${sendMode === 'steer' ? '插话' : '排队'}失败：${msg}`, 'error')
        }
        return
      }

      // Case 2: Start new session (from HomeHub or blank Right AI) OR send next turn in idle session
      if (forceNew) {
        // Detach live viewer from previous running session WITHOUT cancelling it!
        detachCurrentAttach()
        activeSessionIdRef.current = null
        setActiveSessionId(null)
        setChatTimeline(null)
        setQueuedCount(0)
        setThreadTitle(formatSessionTitle(trimmed, '随记 AI 对话'))
      }

      const targetSessionId = forceNew ? null : activeSessionIdRef.current
      const createdAt = Date.now()
      const optimisticUser: ChatMessage = {
        id: createId('u'),
        role: 'user',
        text: trimmed,
        createdAt,
        ...(sentChips.length > 0 ? { attachments: sentChips } : {}),
      }
      const streamAssistantId = createId('a')
      const streamingPlaceholder: ChatMessage = {
        id: streamAssistantId,
        role: 'assistant',
        text: '',
        streaming: true,
        createdAt,
      }

      setChatError(null)
      setChatRunning(true)
      setQueuedCount(0)
      setChatLiveActivity({ phase: 'thinking', detail: '正在分析知识库上下文…' })
      setChatMessages((prev) =>
        forceNew ? [optimisticUser, streamingPlaceholder] : [...prev, optimisticUser, streamingPlaceholder],
      )

      if (targetSessionId && sentChips.length > 0) {
        saveSessionMessageAttachments(targetSessionId, {
          text: trimmed,
          createdAt,
          attachments: sentChips,
        })
      }

      let trackedSid = targetSessionId
      if (trackedSid) {
        localRunningSessionsRef.current.add(trackedSid)
      }

      try {
        const res = await sessionMgr.sendPromptInSession({
          sessionId: targetSessionId,
          scopeKey: GLOBAL_SCOPE_KEY,
          userText: trimmed,
          attachments: currentAttachments,
          activeNoteId: activeView === 'note' ? activeNoteId : null,
          model: selectedModelRef.current,
          streamAssistantId,
          onSessionCreated: (newSid) => {
            trackedSid = newSid
            localRunningSessionsRef.current.add(newSid)
            prevRunningIdsRef.current.add(newSid)
            if (sentChips.length > 0) {
              saveSessionMessageAttachments(newSid, {
                text: trimmed,
                createdAt,
                attachments: sentChips,
              })
            }
            if (activeSessionIdRef.current === null || forceNew) {
              activeSessionIdRef.current = newSid
              setActiveSessionId(newSid)
              setThreadTitle(formatSessionTitle(trimmed, '随记 AI 对话'))
            }
            void refreshSessions(activeSessionIdRef.current)
          },
          onStreamUpdate: ({ message, liveActivity, timeline }) => {
            if (trackedSid && activeSessionIdRef.current && activeSessionIdRef.current !== trackedSid) {
              return
            }
            setChatLiveActivity(liveActivity)
            if (timeline !== undefined) {
              setChatTimeline(timeline)
            }
            setChatMessages((prev) =>
              prev.map((m) => (m.id === streamAssistantId ? { ...m, ...message } : m)),
            )
          },
        })

        trackedSid = res.sessionId
        localRunningSessionsRef.current.delete(res.sessionId)

        if (activeSessionIdRef.current === res.sessionId || activeSessionIdRef.current === null) {
          activeSessionIdRef.current = res.sessionId
          setActiveSessionId(res.sessionId)
          setChatMessages(res.messages)
          setChatTimeline(res.timeline ?? null)
          if (!targetSessionId) setThreadTitle(formatSessionTitle(trimmed, '随记 AI 对话'))
          setChatRunning(false)
          setQueuedCount(0)
          setChatLiveActivity(null)
        } else {
          // User switched away or started another session -> highlight as unread!
          markSessionUnread(res.sessionId)
        }

        await reloadVaultAndActiveNote()
        broadcastVaultSync()
        await refreshSessions(activeSessionIdRef.current)
      } catch (err) {
        if (trackedSid) {
          localRunningSessionsRef.current.delete(trackedSid)
        }
        const msg = err instanceof Error ? err.message : String(err)
        if (!trackedSid || activeSessionIdRef.current === trackedSid) {
          setChatError(msg)
          setChatMessages((prev) =>
            prev.map((m) =>
              m.id === streamAssistantId
                ? { ...m, text: `请求失败：${msg}`, streaming: false, error: msg }
                : m,
            ),
          )
          setChatRunning(false)
          setQueuedCount(0)
          setChatLiveActivity(null)
        }
        toast(msg, 'error')
        await refreshSessions(activeSessionIdRef.current)
      }
    },
    [
      activeNote,
      activeNoteId,
      activeNoteMd,
      activeView,
      attachments,
      chatRunning,
      detachCurrentAttach,
      handleCompileArtifact,
      markSessionUnread,
      refreshSessions,
      reloadVaultAndActiveNote,
    ],
  )

  const handleSendChat = useCallback(
    (text: string, mode?: ChatComposerSendMode) => {
      void dispatchChatPrompt(text, { mode, forceNewSession: false })
    },
    [dispatchChatPrompt],
  )

  // HomeHub unified omnibox:
  //   - Pure URL (`https://...`) or `/记为笔记 ...` -> deterministic full-original ingest pipeline
  //     (zero heavy PTC Agent session spawned, visible step progress in IngestQueueCard)
  //   - All other prompts / questions -> launches a brand-new parallel AI session
  const handleHomeSubmitInput = useCallback(
    (rawText: string) => {
      const trimmed = rawText.trim()
      if (!trimmed) return
      if (isLikelyUrl(trimmed)) {
        void runIngestTask(() => ingest.ingestUrl(trimmed, '', makeIngestCallbacks()), `url:${trimmed}`)
        return
      }
      const saveCmdMatch = /^\/记为笔记(?:\s+([\s\S]+))?$/.exec(trimmed)
      if (saveCmdMatch && saveCmdMatch[1]?.trim()) {
        void runIngestTask(() =>
          ingest.ingestQuickInput(saveCmdMatch[1].trim(), '', makeIngestCallbacks()),
        )
        return
      }
      const slashArtifact = parseSlashArtifactCommand(trimmed)
      if (!slashArtifact) {
        setRightOpen(true)
      }
      void dispatchChatPrompt(trimmed, { forceNewSession: true })
    },
    [dispatchChatPrompt, makeIngestCallbacks, runIngestTask],
  )

  const handleStopChat = useCallback(() => {
    const sid = activeSessionIdRef.current
    if (sid) {
      localRunningSessionsRef.current.delete(sid)
      void sessionMgr.cancelSession(sid)
    }
    detachCurrentAttach()
    setChatRunning(false)
    setQueuedCount(0)
    setChatLiveActivity(null)
    void refreshSessions(sid)
  }, [detachCurrentAttach, refreshSessions])

  const handleSaveReplyAsNote = useCallback(
    async (replyText: string) => {
      const h1 = /^#\s+(.+)$/m.exec(replyText)
      const title = h1
        ? h1[1].trim()
        : `AI 整理 · ${new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}`
      const cleanBody = replyText.replace(/^#\s+[^\n]+\n+/, '').trim()
      const linkedBody =
        activeView === 'note' && activeNote && !cleanBody.includes(`[[${activeNote.title}]]`)
          ? `${cleanBody}\n\n## 关联笔记\n\n- [[${activeNote.title}]]\n`
          : cleanBody
      const { item, markdown } = await vault.createNote({
        title,
        topic: activeView === 'note' ? activeNote?.topic || '' : '',
        tags: ['AI生成'],
        markdown: linkedBody,
        sourceRef: '由右侧 AI 对话保存',
      })
      bumpVault()
      setActiveExportId(null)
      setActiveNoteId(item.id)
      setActiveNoteMd(markdown)
      setActiveView('note')
      toast(`已保存为双链笔记：《${item.title}》`, 'success')
    },
    [activeNote, activeView, bumpVault],
  )

  const handleToggleCapsule = useCallback(() => {
    const fn = window.DSHApp?.floating?.toggle || window.DSHApp?.floating?.open
    if (!fn) {
      toast('悬浮胶囊需要最新 DSH Helper 支持（快捷键 Alt+Space）', 'info')
      return
    }
    void fn({ entry: 'ui/floating.html', width: 360, height: 44, mode: 'capsule', alwaysOnTop: true }).catch((err) =>
      toast(`无法打开悬浮胶囊：${err instanceof Error ? err.message : String(err)}`, 'error'),
    )
  }, [])

  // Full-window external drag-drop listener (ignores internal note-to-AI drags)
  useEffect(() => {
    let depth = 0
    const resetOverlay = () => {
      depth = 0
      setDropOverlayVisible(false)
    }
    const isExternalDrag = (e: DragEvent) => {
      const types = e.dataTransfer?.types
      if (!types) return false
      if (Array.from(types).includes(SUIJI_DRAG_MIME)) return false
      return true
    }
    const onDragEnter = (e: DragEvent) => {
      if (!isExternalDrag(e)) return
      e.preventDefault()
      depth += 1
      setDropOverlayVisible(true)
    }
    const onDragOver = (e: DragEvent) => {
      if (!isExternalDrag(e)) return
      e.preventDefault()
    }
    const onDragLeave = (e: DragEvent) => {
      if (!isExternalDrag(e)) return
      depth = Math.max(0, depth - 1)
      if (depth === 0) setDropOverlayVisible(false)
    }
    const onDrop = (e: DragEvent & { __suijiHandled?: boolean }) => {
      // ALWAYS clear overlay on any drop — prevents stuck overlay if a child dropzone handled it
      resetOverlay()
      if (e.__suijiHandled || !isExternalDrag(e)) return
      e.preventDefault()
      const dt = e.dataTransfer
      if (!dt) return
      const targetFolder =
        activeViewRef.current === 'note'
          ? vault.getItemById(activeNoteIdRef.current || '')?.topic || ''
          : ''
      const files = Array.from(dt.files || [])
      if (files.length > 0) {
        for (const f of files) {
          const dedupKey = `file:${f.name}:${f.size}:${f.lastModified}`
          void runIngestTask(
            () => ingest.ingestBrowserFile(f, targetFolder, makeIngestCallbacks()),
            dedupKey,
          )
        }
        return
      }
      const droppedText = dt.getData('text/uri-list') || dt.getData('text/plain')
      if (droppedText && droppedText.trim()) {
        const clean = droppedText.trim()
        void runIngestTask(
          () => ingest.ingestQuickInput(clean, targetFolder, makeIngestCallbacks()),
          `drop:${clean.slice(0, 120)}`,
        )
      }
    }

    window.addEventListener('dragenter', onDragEnter)
    window.addEventListener('dragover', onDragOver)
    window.addEventListener('dragleave', onDragLeave)
    window.addEventListener('drop', onDrop)
    window.addEventListener('dragend', resetOverlay)
    window.addEventListener('blur', resetOverlay)
    return () => {
      window.removeEventListener('dragenter', onDragEnter)
      window.removeEventListener('dragover', onDragOver)
      window.removeEventListener('dragleave', onDragLeave)
      window.removeEventListener('drop', onDrop)
      window.removeEventListener('dragend', resetOverlay)
      window.removeEventListener('blur', resetOverlay)
    }
  }, [makeIngestCallbacks, runIngestTask])

  const handleInsertMediaFilesToNote = useCallback(async (files: File[]): Promise<string[]> => {
    const savedPaths: string[] = []
    for (let i = 0; i < files.length; i += 1) {
      const f = files[i]
      if (!f) continue
      const nativePath = (f as File & { path?: string }).path
      let fileName = (f.name || '').trim()
      if (!fileName) {
        const ext = f.type.startsWith('image/')
          ? f.type.split('/')[1]?.replace('jpeg', 'jpg') || 'png'
          : f.type.startsWith('audio/')
            ? f.type.split('/')[1] || 'm4a'
            : f.type.startsWith('video/')
              ? f.type.split('/')[1] || 'mp4'
              : 'bin'
        fileName = `paste-${Date.now().toString(36)}-${i + 1}.${ext}`
      }
      try {
        let relPath: string | null = null
        if (nativePath) {
          relPath = await vault.copyLocalFileToAttachments(nativePath, fileName)
        }
        if (!relPath) {
          const bytes = new Uint8Array(await f.arrayBuffer())
          if (bytes.length > 0) {
            relPath = await vault.saveAttachmentBytes(fileName, bytes)
          }
        }
        if (relPath) savedPaths.push(relPath)
      } catch (err) {
        toast(`保存媒体失败：${err instanceof Error ? err.message : String(err)}`, 'error')
      }
    }
    if (savedPaths.length > 0) {
      toast(
        savedPaths.length === 1
          ? `已嵌入 ${savedPaths[0].replace(/^attachments\//, '')}`
          : `已嵌入 ${savedPaths.length} 个媒体文件`,
        'success',
      )
    }
    return savedPaths
  }, [])

  const handlePickInsertMediaForNote = useCallback(async (): Promise<string[]> => {
    if (window.DSHApp?.system?.pickFile) {
      try {
        const picked = await window.DSHApp.system.pickFile({
          title: '选择要嵌入当前笔记的图片、音视频或 PDF',
          buttonLabel: '插入',
          multiple: true,
          files: true,
          directories: false,
          allowedExtensions: [
            'png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'avif', 'bmp', 'heic',
            'm4a', 'mp3', 'wav', 'ogg', 'aac', 'flac',
            'mp4', 'mov', 'webm', 'm4v',
            'pdf', 'docx', 'pptx',
          ],
        })
        if (!picked || picked.canceled || !picked.paths?.length) return []
        const savedPaths: string[] = []
        for (const p of picked.paths) {
          try {
            const rel = await vault.copyLocalFileToAttachments(p)
            if (rel) savedPaths.push(rel)
          } catch (err) {
            toast(`嵌入失败：${err instanceof Error ? err.message : String(err)}`, 'error')
          }
        }
        if (savedPaths.length > 0) {
          toast(
            savedPaths.length === 1
              ? `已嵌入 ${savedPaths[0].replace(/^attachments\//, '')}`
              : `已嵌入 ${savedPaths.length} 个媒体文件`,
            'success',
          )
        }
        return savedPaths
      } catch (err) {
        toast(`选择媒体失败：${err instanceof Error ? err.message : String(err)}`, 'error')
        return []
      }
    }
    // Browser fallback file picker
    return await new Promise<string[]>((resolve) => {
      const inp = document.createElement('input')
      inp.type = 'file'
      inp.multiple = true
      inp.accept = 'image/*,audio/*,video/*,.pdf,.docx,.pptx'
      inp.onchange = () => {
        const pickedFiles = Array.from(inp.files || [])
        if (pickedFiles.length === 0) {
          resolve([])
          return
        }
        void handleInsertMediaFilesToNote(pickedFiles).then(resolve)
      }
      inp.click()
    })
  }, [handleInsertMediaFilesToNote])

  const handleResolveNoteContent = useCallback(async (targetName: string) => {
    const clean = targetName.split('#')[0].trim()
    if (!clean) return null
    const found = vault.findItemByTitle(clean)
    if (!found) return null
    const body = await vault.getNoteContent(found)
    return { item: found, body }
  }, [])

  const activeNoteFrontmatter = useMemo(
    () => (activeNote ? vault.getNoteFrontmatter(activeNote.id) : null),
    [activeNote?.id, activeNote?.updatedAt, vaultVersion],
  )

  const heroContextChips = useMemo(() => attachmentsToContextChips(attachments), [attachments])
  const activeNoteFolder = useMemo(() => {
    const np = activeNote?.notePath || ''
    const idx = np.lastIndexOf('/')
    return idx > 0 ? np.slice(0, idx) : ''
  }, [activeNote?.notePath])
  const resolveChatImageUrl = useCallback(
    (src: string) => resolveVaultMarkdownImageUrl(src, vault, activeNoteFolder),
    [activeNoteFolder],
  )

  return (
    <div className="sj-app">
      {/* Slim Topbar — standalone native .app ONLY */}
      <header
        className="sj-topbar"
        onMouseDown={(e) => {
          if (e.button !== 0 || e.detail >= 2) return
          if ((e.target as HTMLElement).closest('button, input, select, [data-dsh-no-drag]')) return
          window.DSHApp?.window?.startDrag?.().catch(() => {})
        }}
      >
        <div className="sj-topbar-left">
          <button
            type="button"
            className={`sj-icon-btn ${leftOpen ? 'is-on' : ''}`}
            onClick={() => setLeftOpen((v) => !v)}
            title="展开/收起目录栏"
            aria-label="展开或收起目录栏"
          >
            <PanelLeft size={15} strokeWidth={1.7} />
          </button>
          <span className="sj-brand">随记</span>
          {ingestingCount > 0 && (
            <span className="sj-ingesting-pill">
              <span className="sj-spinner" />
              解析入库中 ({ingestingCount})
            </span>
          )}
        </div>

        <div className="sj-topbar-right" data-dsh-no-drag>
          <button
            type="button"
            className={`sj-ai-toggle-btn ${rightOpen ? 'is-active' : ''}`}
            onClick={() => setRightOpen((v) => !v)}
            title="展开/收起 AI 助手"
            aria-label="展开或收起 AI 助手"
          >
            <PanelRight size={14} strokeWidth={1.7} />
            <span>AI 助手</span>
          </button>
        </div>
      </header>

      <div className={`sj-workbench${rightOpen ? ' has-right-open' : ''}`}>
        <ResizablePanel
          side="left"
          defaultWidth={280}
          minWidth={160}
          storageKey="suiji-left-width-v2"
          collapsed={!leftOpen}
          handleLabel="调整左侧目录栏宽度"
          className="sj-left-panel"
        >
          <VaultSidebar
            activeVault={activeVault}
            recentVaults={recentVaults}
            activeView={activeView}
            items={filteredItems}
            allItems={allItems}
            folders={folders}
            backlinks={backlinkIndex}
            exportsList={exportsList}
            activeNoteId={activeNoteId}
            activeExportId={activeExportId}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSelectHome={handleSelectHome}
            onSelectGraph={handleSelectGraph}
            onOpenFullGraph={handleOpenFullGraph}
            onSelectNote={(id) => void handleSelectNote(id)}
            onSelectExport={handleSelectExport}
            onDeleteNote={(id) => void handleDeleteNote(id)}
            onRenameNote={(id, newTitle) => void handleRenameNote(id, newTitle)}
            onMoveNote={(id, targetFolder) => void handleMoveNote(id, targetFolder)}
            onDeleteExport={(id) => {
              void vault.deleteExport(id).then(() => {
                if (activeExportId === id) {
                  setActiveExportId(null)
                  setActiveView(activeNoteId ? 'note' : 'home')
                }
                bumpVault()
              })
            }}
            onCreateNote={(folder) => void handleCreateNote(folder)}
            onCreateFolder={(name) => void handleCreateFolder(name)}
            onRenameFolder={(oldPath, nextName) => void handleRenameFolder(oldPath, nextName)}
            onDeleteFolder={(folderPath) => void handleDeleteFolder(folderPath)}
            onAttachNoteToAi={(id) => {
              const it = vault.getItemById(id)
              if (it) void handleDropVaultItem({ kind: 'note', id: it.id, title: it.title })
            }}
            onCopyWikilink={(title) => handleCopyText(`[[${title}]]`, `已复制双链 [[${title}]]`)}
            onExportNoteAs={(it, fmt) => void handleExportNoteAs(it, fmt)}
            onRevealRelPath={(relPath) => void handleRevealFile(vault.resolvePath(relPath))}
            onRefreshVault={() => {
              void reloadVaultAndActiveNote().then(() => toast('已刷新工作区', 'info'))
            }}
            onOpenObsidianFolder={() => void handleOpenObsidianFolder()}
            onSwitchVault={(p) => void handleSwitchVault(p)}
            onSwitchDefaultVault={() => void handleSwitchDefaultVault()}
            onToggleCapsule={handleToggleCapsule}
            onCollapseLeft={() => setLeftOpen(false)}
          />
        </ResizablePanel>

        <main className="sj-center-pane" aria-label="随记工作区">
          {activeView === 'artifact' && activeExport ? (
            <ArtifactViewer
              record={activeExport}
              leftOpen={leftOpen}
              rightOpen={rightOpen}
              onToggleLeft={() => setLeftOpen((v) => !v)}
              onToggleRight={() => setRightOpen((v) => !v)}
              onBackToNotes={() => {
                setActiveExportId(null)
                setActiveView(activeNoteId ? 'note' : 'home')
              }}
              onExportDocx={(spec, rec) => void handleExportDocx(spec, rec)}
              onExportMarkdown={(spec) => void handleExportMarkdown(spec)}
              onExportPptx={(spec, rec) => void handleExportPptx(spec, rec)}
              onChangePptTheme={(rec, theme: PptThemeId) => {
                if (!rec.deckSpec) return
                const updated: ExportRecord = {
                  ...rec,
                  deckSpec: { ...rec.deckSpec, theme },
                  updatedAt: new Date().toISOString(),
                }
                void vault.saveExport(updated).then(bumpVault)
              }}
              onRevealFile={(p) => void handleRevealFile(p)}
              onOpenExternal={(p) => void handleOpenExternal(p)}
              resolveImageUrl={resolveChatImageUrl}
            />
          ) : activeView === 'note' && activeNote ? (
            <NoteEditorPane
              item={activeNote}
              markdown={activeNoteMd}
              frontmatter={activeNoteFrontmatter}
              allItems={allItems}
              allTags={allTags}
              folders={folders}
              viewMode={viewMode}
              backlinks={activeBacklinks}
              relatedExports={relatedExports}
              highlightQuery={highlightQuery}
              onClearHighlight={() => setHighlightQuery(null)}
              leftOpen={leftOpen}
              rightOpen={rightOpen}
              onToggleLeft={() => setLeftOpen((v) => !v)}
              onToggleRight={() => setRightOpen((v) => !v)}
              onGoHome={handleSelectHome}
              onChangeViewMode={setViewMode}
              onSaveNote={(patch) => void handleSaveNote(patch)}
              onDeleteNote={(id) => void handleDeleteNote(id)}
              onRetryIngest={handleRetryIngest}
              onOpenSource={handleOpenSource}
              onOpenExternal={(p) => void handleOpenExternal(p)}
              resolveImage={(rawSrc, noteFolder) => resolveVaultImageSrc(rawSrc, vault, noteFolder)}
              resolveMedia={(rawSrc, noteFolder) => resolveVaultMediaSrc(rawSrc, vault, noteFolder)}
              resolveNoteContent={handleResolveNoteContent}
              onInsertMediaFiles={handleInsertMediaFilesToNote}
              onPickInsertMedia={handlePickInsertMediaForNote}
              onClickTag={(tag) => {
                setLeftOpen(true)
                setSearchQuery(tag)
                toast(`已按标签 #${tag} 筛选左侧目录`, 'info')
              }}
              onRevealNote={(notePath) => void handleRevealFile(vault.resolvePath(notePath))}
              onCopyText={handleCopyText}
              onOpenWikilink={(target) => void handleOpenWikilink(target)}
              onOpenExport={handleSelectExport}
              onExportNoteAs={(it, fmt) => void handleExportNoteAs(it, fmt)}
              onSendSelectionToAi={handleSendSelectionToAi}
            />
          ) : activeView === 'graph' ? (
            <GraphView
              items={allItems}
              allTags={allTags}
              backlinks={backlinkIndex}
              leftOpen={leftOpen}
              rightOpen={rightOpen}
              onToggleLeft={() => setLeftOpen((v) => !v)}
              onToggleRight={() => setRightOpen((v) => !v)}
              onSelectNote={(id) => void handleSelectNote(id)}
            />
          ) : (
            <HomeHub
              items={allItems}
              ingestingCount={ingestingCount}
              onShowIngestQueue={() => setIngestQueueCollapsed(false)}
              triggers={sharedTriggers}
              selectedModel={selectedModel}
              onModelChange={handleModelChange}
              contextChips={heroContextChips}
              onRemoveContextChip={(id) => setAttachments((prev) => prev.filter((a) => a.id !== id))}
              onAddContextChip={(chip) => void handleAddContextChip(chip)}
              leftOpen={leftOpen}
              rightOpen={rightOpen}
              onToggleLeft={() => setLeftOpen((v) => !v)}
              onToggleRight={() => setRightOpen((v) => !v)}
              onSubmitInput={handleHomeSubmitInput}
              onPickFiles={() => void handlePickFiles()}
              onDropFiles={handleDropBrowserFiles}
              onSelectNote={(id) => void handleSelectNote(id)}
            />
          )}

          <IngestQueueCard
            tasks={ingestTasks}
            collapsed={ingestQueueCollapsed}
            onToggleCollapsed={() => setIngestQueueCollapsed((v) => !v)}
            onOpenNote={(noteId) => void handleSelectNote(noteId)}
            onRetryTask={handleRetryIngestTask}
            onDismissTask={(taskId) =>
              setIngestTasks((prev) => prev.filter((t) => t.taskId !== taskId))
            }
            onClearFinished={() =>
              setIngestTasks((prev) => prev.filter((t) => t.stage !== 'done' && t.stage !== 'error'))
            }
          />
        </main>

        <ResizablePanel
          side="right"
          defaultWidth={440}
          minWidth={320}
          storageKey="suiji-right-width-v2"
          collapsed={!rightOpen}
          handleLabel="调整右侧 AI 对话栏宽度"
          className="sj-right-panel"
        >
          <RightAgentPane
            activeView={activeView}
            activeNoteTitle={activeNote?.title}
            sessions={sessions}
            activeSessionId={activeSessionId}
            threadTitle={threadTitle}
            messages={chatMessages}
            timeline={chatTimeline}
            isRunning={chatRunning}
            queuedCount={queuedCount}
            liveActivity={chatLiveActivity}
            elapsedSec={elapsedSec}
            lastError={chatError}
            attachments={attachments}
            triggers={sharedTriggers}
            selectedModel={selectedModel}
            onModelChange={handleModelChange}
            onAddContextChip={(chip) => void handleAddContextChip(chip)}
            onClearAttachments={() => setAttachments([])}
            onCopyText={handleCopyText}
            onCollapseRight={() => setRightOpen(false)}
            onSelectSession={(sid) => void handleSelectSession(sid)}
            onNewSession={handleNewSession}
            onDeleteSession={(sid) => void handleDeleteSession(sid)}
            onRenameSession={(sid, nextTitle) => void handleRenameSession(sid, nextTitle)}
            onTogglePinSession={(sid, pinned) => void handleTogglePinSession(sid, pinned)}
            onSend={handleSendChat}
            onStop={handleStopChat}
            onRemoveAttachment={(id) => setAttachments((prev) => prev.filter((a) => a.id !== id))}
            onDropVaultItem={(payload) => void handleDropVaultItem(payload)}
            onCitationClick={(cit: CitationTarget) => {
              if (cit.kind === 'note' && cit.noteRef) {
                void handleOpenWikilink(cit.noteRef)
              }
            }}
            resolveImageUrl={resolveChatImageUrl}
            onSaveReplyAsNote={(text) => void handleSaveReplyAsNote(text)}
            onExportReplyAs={(text, fmt) =>
              void handleCompileArtifact({
                topicPrompt:
                  fmt === 'docx'
                    ? '将以下分析整理为标准 Word 深度报告'
                    : '将以下分析整理为 16:9 汇报 PPT',
                sourceText: text,
                format: fmt,
              })
            }
          />
        </ResizablePanel>
      </div>

      {dropOverlayVisible && (
        <div className="sj-drop-overlay" aria-hidden="true">
          <div className="sj-drop-overlay-card">
            <div className="sj-drop-overlay-title">松开鼠标，转存到「随记」工作区</div>
            <div className="sj-drop-overlay-sub">
              自动转换为完整 Markdown 笔记，非 MD 原件同步存入 attachments/ 附件
            </div>
          </div>
        </div>
      )}

      <input
        ref={hiddenFileInputRef}
        type="file"
        multiple
        hidden
        onChange={(e) => {
          const files = Array.from(e.target.files || [])
          handleDropBrowserFiles(files)
        }}
      />
    </div>
  )
}

syncThemeAndShell()
const mountEl = document.getElementById('root')
if (mountEl) {
  createRoot(mountEl).render(<SuijiApp />)
}
