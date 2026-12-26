/**
 * 随记 (knowledge-studio v2.1.0) — Native Obsidian Vault Workbench (React + Strict TS)
 *
 * Wave 4 Architecture:
 *   - 100% Native Obsidian `.md` Vault (zero proprietary `index.json`, open any local Obsidian folder)
 *   - Decluttered Left Sidebar + Top Primary 「主页」 Hub (unified input/drop + full relation graph)
 *   - Drag-to-resize Left & Right panes via `ResizablePanel` (`@deepseek-ai/dsh-app-ui`)
 *   - ZERO「当前笔记 / 全局知识库」tab split: unified global chat (`vault:global`) that seamlessly
 *     includes the active open note as context when viewing a note
 *   - Official `@changfenhuang/dsh-genui/embed` renderer for ```` ```dsh-ui ```` visual blocks
 */
import '@deepseek-ai/dsh-app-ui/styles.css'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ResizablePanel,
  formatSessionTitle,
  type ChatMessage,
  type CitationTarget,
  type ContextChipItem,
  type HistorySessionItem,
  type LiveActivityState,
} from '@deepseek-ai/dsh-app-ui'
import { registerSuijiAgentCapabilityHandlers } from './capability-handlers'
import { buildSuijiComposerTriggers } from './composer-triggers'
import { ArtifactViewer } from './components/ArtifactViewer'
import { initGenuiAssetBase } from './components/GenuiVisualBlock'
import { HomeHub } from './components/HomeHub'
import { NoteEditorPane } from './components/NoteEditorPane'
import { RightAgentPane } from './components/RightAgentPane'
import { SUIJI_DRAG_MIME, type SuijiDragPayload, VaultSidebar } from './components/VaultSidebar'
import { IngestPipeline, isLikelyUrl } from './ingest'
import { generateDocx, generatePptx, wordSpecToMarkdown } from './ooxml'
import { SuijiSessionManager } from './session-chat'
import type {
  ActiveCenterView,
  ContextAttachment,
  ExportRecord,
  KnowledgeItem,
  NoteViewMode,
  PptDeckSpec,
  PptThemeId,
  WordDocumentSpec,
} from './types'
import { KnowledgeVault, createId, slugifyFilename } from './vault'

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
  const blobPart: BlobPart =
    typeof bytes === 'string'
      ? bytes
      : new Uint8Array(bytes)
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
  const isNativeHiddenInset = window.dshNative?.meta?.titleBarStyle === 'hiddenInset'
  document.documentElement.dataset.shell = isNativeHiddenInset ? 'hiddenInset' : 'embedded'
  if (isNativeHiddenInset && window.dshNative?.meta?.quickEditEnabled !== false) {
    document.documentElement.dataset.quickEdit = '1'
  }
  try {
    const qTheme = new URLSearchParams(window.location.search).get('theme')
    if (qTheme === 'dark' || qTheme === 'light') {
      document.documentElement.dataset.theme = qTheme
      document.documentElement.style.colorScheme = qTheme
    }
  } catch {
    // ignore
  }
  window.addEventListener('message', (ev: MessageEvent) => {
    const data = ev.data as { type?: string; theme?: string } | null
    if (data && data.type === 'dsh-theme' && (data.theme === 'dark' || data.theme === 'light')) {
      document.documentElement.dataset.theme = data.theme
      document.documentElement.style.colorScheme = data.theme
    }
  })
}

function SuijiApp() {
  const [vaultVersion, setVaultVersion] = useState(0)
  // Default view on launch: 「主页」 (unified input + full Obsidian knowledge graph)
  const [activeView, setActiveView] = useState<ActiveCenterView>('home')
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null)
  const [activeNoteMd, setActiveNoteMd] = useState('')
  const [highlightQuery, setHighlightQuery] = useState<string | null>(null)
  const [activeExportId, setActiveExportId] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<NoteViewMode>('wysiwyg')
  const [searchQuery, setSearchQuery] = useState('')
  const [leftOpen, setLeftOpen] = useState(true)
  const [rightOpen, setRightOpen] = useState(() => window.innerWidth >= 900)
  const [ingestingCount, setIngestingCount] = useState(0)
  const [dropOverlayVisible, setDropOverlayVisible] = useState(false)

  // Right AI panel (Single unified hidden-tag DSH session stream — ZERO scope tabs)
  const [sessions, setSessions] = useState<HistorySessionItem[]>([])
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null)
  const [threadTitle, setThreadTitle] = useState('随记 AI 对话')
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([])
  const [chatTimeline, setChatTimeline] = useState<unknown>(null)
  const [chatRunning, setChatRunning] = useState(false)
  const [chatLiveActivity, setChatLiveActivity] = useState<LiveActivityState | null>(null)
  const [elapsedSec, setElapsedSec] = useState(0)
  const [chatError, setChatError] = useState<string | null>(null)
  const [attachments, setAttachments] = useState<ContextAttachment[]>([])

  const hiddenFileInputRef = useRef<HTMLInputElement | null>(null)
  const vaultReadyRef = useRef<Promise<unknown> | null>(null)
  const activeNoteIdRef = useRef<string | null>(null)
  activeNoteIdRef.current = activeNoteId
  const activeViewRef = useRef<ActiveCenterView>('home')
  activeViewRef.current = activeView

  const bumpVault = useCallback(() => setVaultVersion((v) => v + 1), [])

  const refreshSessions = useCallback(async (currentActiveId: string | null) => {
    const list = await sessionMgr.listSessions(GLOBAL_SCOPE_KEY, currentActiveId)
    setSessions(list)
    return list
  }, [])

  // Initial Obsidian vault scan + unified global session hydration
  useEffect(() => {
    initGenuiAssetBase()
    let cancelled = false

    const initPromise = vault.init()
    vaultReadyRef.current = initPromise

    void (async () => {
      await initPromise
      if (cancelled) return
      bumpVault()

      // Check if opened from Floating Capsule with ?sessionId=...
      let initialSid = ''
      try {
        initialSid = new URLSearchParams(window.location.search).get('sessionId') || ''
      } catch {
        // ignore
      }

      const list = await sessionMgr.listSessions(GLOBAL_SCOPE_KEY, initialSid || null)
      if (cancelled) return
      setSessions(list)

      const targetSid = initialSid || list[0]?.id || ''
      if (targetSid) {
        setActiveSessionId(targetSid)
        const loaded = await sessionMgr.loadSessionMessages(targetSid)
        if (!cancelled) {
          setChatMessages(loaded.messages)
          setChatTimeline(loaded.timeline ?? null)
          if (loaded.title) setThreadTitle(formatSessionTitle(loaded.title, '随记 AI 对话'))
          setSessions((prev) => prev.map((s) => ({ ...s, active: s.id === targetSid })))
        }
      }
    })()

    // Sync vault updates written from Floating Capsule or another window
    const onStorage = (ev: StorageEvent) => {
      if (ev.key === 'suiji.vault.syncTick.v2') {
        void vault.reload().then(async () => {
          bumpVault()
          const curId = activeNoteIdRef.current
          if (curId) {
            const cur = vault.getItemById(curId)
            if (cur) setActiveNoteMd(await vault.getNoteContent(cur))
          }
        })
      }
    }
    window.addEventListener('storage', onStorage)
    return () => {
      cancelled = true
      window.removeEventListener('storage', onStorage)
    }
  }, [bumpVault])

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

  const activeVault = useMemo(() => vault.getActiveVaultDescriptor(), [vaultVersion])
  const recentVaults = useMemo(() => vault.getRecentVaults(), [vaultVersion])
  const allItems = useMemo(() => vault.getIndex().items, [vaultVersion])
  const folders = useMemo(() => vault.getFolders(), [vaultVersion])
  const filteredItems = useMemo(() => vault.searchItems(searchQuery), [vaultVersion, searchQuery])
  const exportsList = useMemo(() => vault.getIndex().exports, [vaultVersion])
  const allTags = useMemo(() => vault.getAllTags(), [vaultVersion])
  const backlinkIndex = useMemo(() => vault.getBacklinkIndex(), [vaultVersion])

  const homeTriggers = useMemo(
    () =>
      buildSuijiComposerTriggers({
        items: allItems,
        folders,
        allTags,
        attachContextChips: false,
      }),
    [allItems, folders, allTags],
  )

  const rightTriggers = useMemo(
    () =>
      buildSuijiComposerTriggers({
        items: allItems,
        folders,
        allTags,
        attachContextChips: true,
      }),
    [allItems, folders, allTags],
  )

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

  const handleSelectHome = useCallback(() => {
    setActiveExportId(null)
    setHighlightQuery(null)
    setActiveView('home')
  }, [])

  const handleSelectNote = useCallback(async (id: string, highlight?: string | null) => {
    const item = vault.getItemById(id)
    if (!item) return
    setActiveExportId(null)
    setActiveNoteId(id)
    setHighlightQuery(highlight && highlight.trim() ? highlight.trim() : null)
    setActiveView('note')
    const md = await vault.getNoteContent(item)
    setActiveNoteMd(md)
  }, [])

  // Register exposed ui-rpc capability: `app.knowledge-studio/openNote`
  useEffect(() => {
    const caps = window.DSHApp?.capabilities
    if (!caps?.registerHandler) return

    const resolveTargetNote = (reqPath: string, reqTitle: string): KnowledgeItem | undefined => {
      const items = vault.getIndex().items
      const normPath = reqPath.replace(/\\/g, '/').replace(/^\/+/, '').trim()
      if (normPath) {
        const lower = normPath.toLowerCase()
        const withMd = lower.endsWith('.md') ? lower : `${lower}.md`
        const byPath =
          items.find((it) => it.notePath === normPath || it.id === normPath) ||
          items.find((it) => it.notePath.toLowerCase() === lower || it.notePath.toLowerCase() === withMd) ||
          items.find((it) => it.notePath.toLowerCase().endsWith(`/${lower}`) || it.notePath.toLowerCase().endsWith(`/${withMd}`))
        if (byPath) return byPath
      }
      if (reqTitle) {
        const byTitle = vault.findItemByTitle(reqTitle)
        if (byTitle) return byTitle
        const lowerTitle = reqTitle.toLowerCase()
        const fuzzy = items.find(
          (it) =>
            it.title.toLowerCase().includes(lowerTitle) ||
            (it.aliases || []).some((a) => a.toLowerCase().includes(lowerTitle)),
        )
        if (fuzzy) return fuzzy
      }
      if (normPath) {
        const fallback = vault.findItemByTitle(normPath)
        if (fallback) return fallback
      }
      return undefined
    }

    const disposeOpen = caps.registerHandler('openNote', async (rawInput) => {
      const input = rawInput && typeof rawInput === 'object' ? rawInput : {}
      const reqPath = typeof input.path === 'string' ? input.path.trim() : ''
      const reqTitle = typeof input.title === 'string' ? input.title.trim() : ''
      const highlight = typeof input.highlight === 'string' ? input.highlight.trim() : ''

      if (!reqPath && !reqTitle) {
        throw new Error('openNote requires at least `path` or `title`.')
      }

      if (vaultReadyRef.current) {
        await vaultReadyRef.current
      } else {
        await vault.init()
      }

      let found = resolveTargetNote(reqPath, reqTitle)
      if (!found) {
        await vault.reload()
        bumpVault()
        found = resolveTargetNote(reqPath, reqTitle)
      }
      if (!found) {
        throw new Error(`未找到笔记：${reqPath || reqTitle}`)
      }

      await handleSelectNote(found.id, highlight || null)
      window.DSHApp?.window?.focus?.().catch(() => {})
      return {
        opened: true,
        path: found.notePath,
        title: found.title,
        highlighted: Boolean(highlight),
      }
    })

    const disposeAgentCaps = registerSuijiAgentCapabilityHandlers({
      vault,
      ingest,
      ensureReady: () => vaultReadyRef.current || vault.init(),
      onVaultMutated: (item) => {
        bumpVault()
        if (activeViewRef.current === 'note' && activeNoteIdRef.current === item.id) {
          void vault.getNoteContent(item).then((md) => {
            if (activeNoteIdRef.current === item.id) setActiveNoteMd(md)
          })
        }
      },
      sourceRef: '随记 AI 智能入库',
    })

    return () => {
      disposeOpen()
      disposeAgentCaps()
    }
  }, [bumpVault, handleSelectNote])

  const handleSelectExport = useCallback((id: string) => {
    setActiveExportId(id)
    setActiveView('artifact')
  }, [])

  const handleOpenObsidianFolder = useCallback(async () => {
    try {
      const idx = await vault.pickAndOpenObsidianVault()
      if (!idx) return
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
      const existing = vault.findItemByTitle(targetName)
      if (existing) {
        await handleSelectNote(existing.id)
        return
      }
      // Obsidian behavior: clicking an unresolved [[new note]] creates a real `.md` file immediately!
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
      const targetFolder = folder !== undefined ? folder : activeView === 'note' ? activeNote?.topic || '' : ''
      const { item, markdown } = await vault.createNote({
        title: '未命名笔记',
        topic: targetFolder,
        tags: [],
        markdown: '',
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
    setActiveView('home')
    window.setTimeout(() => {
      document.querySelector('.sj-home-graph-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 60)
  }, [])

  const handleSaveNote = useCallback(
    async (patch: { title: string; topic: string; tags: string[]; markdown: string }) => {
      if (!activeNoteId) return
      setActiveNoteMd(patch.markdown)
      const updated = await vault.updateNote(activeNoteId, patch)
      if (updated && updated.id !== activeNoteId) {
        setActiveNoteId(updated.id)
      }
      bumpVault()
      toast('已保存', 'success')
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

  const runIngestTask = useCallback(async (task: () => Promise<KnowledgeItem>) => {
    setIngestingCount((c) => c + 1)
    try {
      await task()
    } finally {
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
      onComplete: (item: KnowledgeItem, markdown: string) => {
        bumpVault()
        if (activeViewRef.current === 'note' && activeNoteIdRef.current === item.id) {
          setActiveNoteMd(markdown)
        }
        toast(`已转写入库：《${item.title}》`, 'success')
      },
      onError: (_item: KnowledgeItem, err: Error) => {
        bumpVault()
        toast(`转写失败：${err.message}`, 'error')
      },
    }),
    [bumpVault],
  )

  const handleDropBrowserFiles = useCallback(
    (files: File[]) => {
      const targetFolder = activeViewRef.current === 'note' ? vault.getItemById(activeNoteIdRef.current || '')?.topic || '' : ''
      for (const f of files) {
        void runIngestTask(() => ingest.ingestBrowserFile(f, targetFolder, makeIngestCallbacks()))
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
          void runIngestTask(() => ingest.ingestFilePath(p, targetFolder, makeIngestCallbacks()))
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
      if (isLikelyUrl(target.sourceRef)) {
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
    async (opts: { topicPrompt: string; sourceText?: string; format: 'docx' | 'pptx'; sourceIds?: string[] }) => {
      toast(opts.format === 'docx' ? '正在编译 Word 文档…' : '正在编排 16:9 PPT…', 'info')
      try {
        if (opts.format === 'docx') {
          const spec = await sessionMgr.compileWordSpec({
            topicPrompt: opts.topicPrompt,
            sourceText: opts.sourceText,
            attachments,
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
            attachments,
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
    }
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

  // Right Panel Chat actions (Unified Hidden-Tag Global Sessions)
  const handleSelectSession = useCallback(async (sid: string) => {
    setActiveSessionId(sid)
    setChatError(null)
    const loaded = await sessionMgr.loadSessionMessages(sid)
    setChatMessages(loaded.messages)
    setChatTimeline(loaded.timeline ?? null)
    if (loaded.title) setThreadTitle(formatSessionTitle(loaded.title, '随记 AI 对话'))
    setSessions((prev) => prev.map((s) => ({ ...s, active: s.id === sid })))
  }, [])

  const handleNewSession = useCallback(() => {
    setActiveSessionId(null)
    setChatMessages([])
    setChatTimeline(null)
    setChatError(null)
    setThreadTitle('随记 AI 对话')
    setSessions((prev) => prev.map((s) => ({ ...s, active: false })))
  }, [])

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
      const nextList = await refreshSessions(activeSessionId === sid ? null : activeSessionId)
      if (activeSessionId === sid) {
        if (nextList.length > 0) {
          await handleSelectSession(nextList[0].id)
        } else {
          handleNewSession()
        }
      }
    },
    [activeSessionId, handleNewSession, handleSelectSession, refreshSessions],
  )

  const handleSendChat = useCallback(
    async (text: string) => {
      const trimmed = text.trim()
      if (!trimmed || chatRunning) return

      setChatError(null)
      setChatRunning(true)
      setChatLiveActivity({ phase: 'thinking', detail: '正在分析知识库上下文…' })
      const optimisticUser: ChatMessage = {
        id: createId('u'),
        role: 'user',
        text: trimmed,
        createdAt: Date.now(),
      }
      const streamAssistantId = createId('a')
      const streamingPlaceholder: ChatMessage = {
        id: streamAssistantId,
        role: 'assistant',
        text: '',
        streaming: true,
        createdAt: Date.now(),
      }
      setChatMessages((prev) => [...prev, optimisticUser, streamingPlaceholder])

      try {
        const res = await sessionMgr.sendPromptInSession({
          sessionId: activeSessionId,
          scopeKey: GLOBAL_SCOPE_KEY,
          userText: trimmed,
          attachments,
          activeNoteId: activeView === 'note' ? activeNoteId : null,
          streamAssistantId,
          onSessionCreated: (newSid) => {
            setActiveSessionId(newSid)
            setThreadTitle(formatSessionTitle(trimmed, '随记 AI 对话'))
            void refreshSessions(newSid)
          },
          onStreamUpdate: ({ message, liveActivity, timeline }) => {
            setChatLiveActivity(liveActivity)
            if (timeline !== undefined) {
              setChatTimeline(timeline)
            }
            setChatMessages((prev) =>
              prev.map((m) => (m.id === streamAssistantId ? { ...m, ...message } : m)),
            )
          },
        })
        setActiveSessionId(res.sessionId)
        setChatMessages(res.messages)
        setChatTimeline(res.timeline ?? null)
        if (!activeSessionId) setThreadTitle(formatSessionTitle(trimmed, '随记 AI 对话'))
        await refreshSessions(res.sessionId)
        // Reload vault so notes created by `suiji_exit_and_ingest` or `suiji_ingest_source` appear live
        await vault.reload().catch(() => {})
        bumpVault()
        const curId = activeNoteIdRef.current
        if (curId) {
          const cur = vault.getItemById(curId)
          if (cur) setActiveNoteMd(await vault.getNoteContent(cur))
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err)
        setChatError(msg)
        setChatMessages((prev) =>
          prev.map((m) =>
            m.id === streamAssistantId
              ? { ...m, text: `请求失败：${msg}`, streaming: false, error: msg }
              : m,
          ),
        )
        toast(msg, 'error')
      } finally {
        setChatRunning(false)
        setChatLiveActivity(null)
      }
    },
    [activeNoteId, activeSessionId, activeView, attachments, bumpVault, chatRunning, refreshSessions],
  )

  // HomeHub unified omnibox -> opens Right AI panel & streams in the unified Agent session!
  const handleHomeSubmitInput = useCallback(
    (rawText: string) => {
      const trimmed = rawText.trim()
      if (!trimmed) return
      setRightOpen(true)
      void handleSendChat(trimmed)
    },
    [handleSendChat],
  )

  const handleStopChat = useCallback(() => {
    if (activeSessionId) {
      void sessionMgr.cancelSession(activeSessionId)
    }
    setChatRunning(false)
    setChatLiveActivity(null)
  }, [activeSessionId])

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
    const onDrop = (e: DragEvent) => {
      if (!isExternalDrag(e)) return
      e.preventDefault()
      depth = 0
      setDropOverlayVisible(false)
      const dt = e.dataTransfer
      if (!dt) return
      const targetFolder =
        activeViewRef.current === 'note' ? vault.getItemById(activeNoteIdRef.current || '')?.topic || '' : ''
      const files = Array.from(dt.files || [])
      if (files.length > 0) {
        for (const f of files) {
          void runIngestTask(() => ingest.ingestBrowserFile(f, targetFolder, makeIngestCallbacks()))
        }
        return
      }
      const droppedText = dt.getData('text/uri-list') || dt.getData('text/plain')
      if (droppedText && droppedText.trim()) {
        void runIngestTask(() => ingest.ingestQuickInput(droppedText.trim(), targetFolder, makeIngestCallbacks()))
      }
    }

    window.addEventListener('dragenter', onDragEnter)
    window.addEventListener('dragover', onDragOver)
    window.addEventListener('dragleave', onDragLeave)
    window.addEventListener('drop', onDrop)
    return () => {
      window.removeEventListener('dragenter', onDragEnter)
      window.removeEventListener('dragover', onDragOver)
      window.removeEventListener('dragleave', onDragLeave)
      window.removeEventListener('drop', onDrop)
    }
  }, [makeIngestCallbacks, runIngestTask])

  const readyCount = allItems.filter((i) => i.status === 'ready').length

  return (
    <div className="sj-app">
      {/* Slim Topbar — ZERO top mode tabs */}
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
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <rect x="2" y="2.5" width="12" height="11" rx="2" />
              <path d="M6 2.5v11" />
            </svg>
          </button>
          <span className="sj-brand">随记</span>
          <span className="sj-brand-count dui-num">{readyCount} 篇</span>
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
            className="sj-ghost-btn"
            onClick={handleToggleCapsule}
            title="呼出桌面悬浮胶囊 (Alt+Space)"
          >
            <span>悬浮胶囊</span>
            <kbd className="sj-kbd">⌥Space</kbd>
          </button>
          <button
            type="button"
            className={`sj-icon-btn ${rightOpen ? 'is-on' : ''}`}
            onClick={() => setRightOpen((v) => !v)}
            title="展开/收起 AI 对话栏"
            aria-label="展开或收起 AI 对话栏"
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <rect x="2" y="2.5" width="12" height="11" rx="2" />
              <path d="M10 2.5v11" />
            </svg>
          </button>
        </div>
      </header>

      <div className="sj-workbench">
        <ResizablePanel
          side="left"
          defaultWidth={244}
          minWidth={160}
          storageKey="suiji-left-width"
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
            />
          ) : activeView === 'note' && activeNote ? (
            <NoteEditorPane
              item={activeNote}
              markdown={activeNoteMd}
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
              onOpenWikilink={(target) => void handleOpenWikilink(target)}
              onOpenExport={handleSelectExport}
              onExportNoteAs={(it, fmt) =>
                void handleCompileArtifact({
                  topicPrompt: `基于笔记《${it.title}》生成${fmt === 'docx' ? 'Word 专题报告' : '8页汇报PPT'}`,
                  sourceText: activeNoteMd,
                  format: fmt,
                  sourceIds: [it.id],
                })
              }
              onSendSelectionToAi={handleSendSelectionToAi}
            />
          ) : (
            <HomeHub
              activeVault={activeVault}
              items={allItems}
              folders={folders}
              allTags={allTags}
              backlinks={backlinkIndex}
              ingestingCount={ingestingCount}
              chatRunning={chatRunning}
              triggers={homeTriggers}
              leftOpen={leftOpen}
              rightOpen={rightOpen}
              onToggleLeft={() => setLeftOpen((v) => !v)}
              onToggleRight={() => setRightOpen((v) => !v)}
              onSubmitInput={handleHomeSubmitInput}
              onPickFiles={() => void handlePickFiles()}
              onDropFiles={handleDropBrowserFiles}
              onSelectNote={(id) => void handleSelectNote(id)}
              onOpenObsidianFolder={() => void handleOpenObsidianFolder()}
            />
          )}
        </main>

        <ResizablePanel
          side="right"
          defaultWidth={380}
          minWidth={240}
          storageKey="suiji-right-width"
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
            liveActivity={chatLiveActivity}
            elapsedSec={elapsedSec}
            lastError={chatError}
            attachments={attachments}
            triggers={rightTriggers}
            onAddContextChip={(chip) => void handleAddContextChip(chip)}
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
            onSaveReplyAsNote={(text) => void handleSaveReplyAsNote(text)}
            onExportReplyAs={(text, fmt) =>
              void handleCompileArtifact({
                topicPrompt: fmt === 'docx' ? '将以下分析整理为标准 Word 深度报告' : '将以下分析整理为 16:9 汇报 PPT',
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
            <div className="sj-drop-overlay-title">松开鼠标，自动转写入「随记」Obsidian 工作区</div>
            <div className="sj-drop-overlay-sub">
              常见文档与网页零会话即时解析；复杂/未知格式自动交由后台 Agent 工具提取并写入标准 .md 双链笔记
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
