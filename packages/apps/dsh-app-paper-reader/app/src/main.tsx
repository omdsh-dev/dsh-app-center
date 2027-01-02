/**
 * Paper Reader v2.4.0 (论文阅读) — React + TypeScript Main Entrypoint.
 *
 * Views:
 *   1. Full-Page Bookshelf Home (`BookshelfView`) + Collapsible Right Global AI Panel:
 *      - Super All-in-One Hero Omnibox (`#` tags, `@` papers, `/` discovery & import commands)
 *      - Smart routing: pure arXiv ID/URL or `huggingface.co/papers/<id>` -> fast import;
 *        natural language / `/hf` / `/找论文` / `/对比` -> opens Global AI Panel (`preset: 'ptc'`)
 *      - Draggable paper cards -> drop onto Hero Omnibox or Right Global AI Panel
 *      - Live library sync when `paper_reader_add_paper` adds papers in the background
 *   2. Full-Page Reader Workspace:
 *      - `← 书架` back button, global uniform Fit-Width zoom, 3 reading modes, KaTeX pure-API translation
 *      - Unified Selection Floating Popover (`添加到对话 | 解析 | 复制`) across both `框选` & `选择`
 *      - Fast on-demand `VisualQaSidebar` (`preset: 'standard'`, delta turn-1 context, Model Selector,
 *        Steer/Queue, Selection Quote-to-Chat, and DSH Deep Research delegation)
 *   3. `openPaper` `ui-rpc` capability handler registered for external & self-runtime invocation.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { createRoot } from 'react-dom/client'
import {
  AppTopbar,
  ResizablePanel,
  UiButton,
  UiSegmented,
  initUnifiedTopbar,
  readUnifiedTopbarState,
  type ContextChipItem,
  type DuiModelSelection,
} from 'dsh-app-center-ui'
import {
  base64ToUint8Array,
  fetchArxivPaper,
  isPureArxivImportInput,
  parseArxivIdentifier,
} from './arxiv.ts'
import { BookshelfView } from './BookshelfView.tsx'
import {
  PAPER_DRAG_MIME,
  buildPaperComposerTriggers,
  type PaperSlashActionId,
} from './composer-triggers.ts'
import {
  clearFinishedImportTasks,
  computeImportStepProgress,
  dismissImportTask,
  formatImportStageLabel,
  getActiveImportCount,
  isImportTaskActive,
  patchImportTask,
  patchImportTaskByPaperId,
  upsertImportTask,
  type ImportTaskProgress,
} from './import-progress.ts'
import {
  deletePaperAssets,
  loadLibraryIndex,
  loadPaperPdf,
  makePaperId,
  resolvePaperPdfFilePath,
  saveLibraryIndex,
  savePaperPdf,
  setCustomLibraryDir,
} from './library.ts'
import { extractFirstPagesText, PdfPaperViewer } from './pdf-layout.ts'
import { generatePaperMetadataPureLlm } from './pure-llm.ts'
import {
  buildPaperChipAttachment,
  findMatchingPaper,
  loadSavedPaperModel,
  savePaperModel,
} from './qa-prompt.ts'
import { RegionCaptureController } from './region-capture.ts'
import {
  DEFAULT_PAPER_READER_SETTINGS,
  loadPaperReaderSettings,
  subscribePaperReaderSettings,
} from './settings.ts'
import type {
  InteractionMode,
  LayoutBlock,
  PaperDragPayload,
  PaperReaderSettings,
  PaperRecord,
  QaContextAttachment,
  ReadingMode,
  SelectionPopoverAction,
  SemanticBoxSelection,
  ZoomMode,
} from './types.ts'
import { VisualQaSidebar, type PendingQaAction } from './VisualQaSidebar.tsx'

const MODE_STORAGE_KEY = 'dsh-paper-reader.mode.v1'

function setupThemeSync(): void {
  const st = initUnifiedTopbar({
    height: 44,
    onChange: (next) => {
      document.body?.classList.toggle('pr-embedded', next.embedded)
    },
  })
  document.body?.classList.toggle('pr-embedded', st.embedded)
}

function loadSavedMode(): ReadingMode {
  try {
    const saved = localStorage.getItem(MODE_STORAGE_KEY)
    if (saved === 'original' || saved === 'side-by-side' || saved === 'overlay') {
      return saved
    }
  } catch {
    // ignore
  }
  return 'side-by-side'
}

function appendAttachmentList(
  prev: QaContextAttachment[],
  next: QaContextAttachment,
  maxItems = 6,
): QaContextAttachment[] {
  const filtered = prev.filter((item) => item.id !== next.id)
  return [...filtered.slice(-(maxItems - 1)), next]
}

interface ToastState {
  id: number
  message: string
  tone: 'info' | 'success' | 'error'
}

function PaperReaderApp() {
  const [topbarState, setTopbarState] = useState(() => readUnifiedTopbarState(44))
  const embedded = topbarState.embedded
  const showBrandInTopbar = !topbarState.embedded || topbarState.unifiedTopbar
  const [papers, setPapers] = useState<PaperRecord[]>([])
  const [activePaperId, setActivePaperId] = useState<string | null>(null)
  const [mode, setMode] = useState<ReadingMode>(loadSavedMode)
  const [zoomMode, setZoomMode] = useState<ZoomMode>('fit-width')
  const [scale, setScale] = useState<number>(1.0)
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [numPages, setNumPages] = useState<number>(0)
  const [pageInput, setPageInput] = useState<string>('1')
  const [qaOpen, setQaOpen] = useState<boolean>(true)
  const [globalQaOpen, setGlobalQaOpen] = useState<boolean>(false)
  const [interactionMode, setInteractionMode] = useState<InteractionMode>('box')
  const [importing, setImporting] = useState<boolean>(false)
  const [importStatus, setImportStatus] = useState<string | null>(null)
  const [importTasks, setImportTasks] = useState<ImportTaskProgress[]>([])
  const [importQueueCollapsed, setImportQueueCollapsed] = useState<boolean>(false)
  const [dropActive, setDropActive] = useState<boolean>(false)
  const [selectedModel, setSelectedModel] = useState<DuiModelSelection | null>(() =>
    loadSavedPaperModel(),
  )
  const [attachments, setAttachments] = useState<QaContextAttachment[]>([])
  const [globalAttachments, setGlobalAttachments] = useState<QaContextAttachment[]>([])
  const [readerFocusTrigger, setReaderFocusTrigger] = useState<number>(0)
  const [pendingReaderAction, setPendingReaderAction] = useState<PendingQaAction | null>(null)
  const [pendingGlobalAction, setPendingGlobalAction] = useState<PendingQaAction | null>(null)
  const [translatingStats, setTranslatingStats] = useState<{ active: number; queued: number }>({
    active: 0,
    queued: 0,
  })
  const [translateMenuOpen, setTranslateMenuOpen] = useState<boolean>(false)
  const [translateMenuPos, setTranslateMenuPos] = useState<{
    top: number
    left: number
    maxHeight: number
  } | null>(null)
  const translateMenuRef = useRef<HTMLDivElement | null>(null)
  const translatePortalRef = useRef<HTMLDivElement | null>(null)
  const [settings, setSettings] = useState<PaperReaderSettings>({
    ...DEFAULT_PAPER_READER_SETTINGS,
  })
  const [toastState, setToastState] = useState<ToastState | null>(null)

  const settingsRef = useRef<PaperReaderSettings>(settings)
  settingsRef.current = settings
  const papersRef = useRef<PaperRecord[]>(papers)
  papersRef.current = papers
  const activePaper = papers.find((p) => p.id === activePaperId) ?? null
  const activePaperRef = useRef<PaperRecord | null>(activePaper)
  activePaperRef.current = activePaper
  const globalAttachmentsRef = useRef<QaContextAttachment[]>(globalAttachments)
  globalAttachmentsRef.current = globalAttachments

  const pdfContainerRef = useRef<HTMLDivElement | null>(null)
  const stageScrollRef = useRef<HTMLDivElement | null>(null)
  const hiddenFileInputRef = useRef<HTMLInputElement | null>(null)
  const viewerRef = useRef<PdfPaperViewer | null>(null)
  const snipRef = useRef<RegionCaptureController | null>(null)
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const dragDepthRef = useRef<number>(0)
  const preloadedBytesRef = useRef<Map<string, Uint8Array>>(new Map())
  const pendingJumpPageRef = useRef<{ paperId: string; page: number } | null>(null)
  const metadataRunningIdsRef = useRef<Set<string>>(new Set())
  const metadataQueueRef = useRef<Array<{ paper: PaperRecord; pdfBytes?: Uint8Array }>>([])
  const lastFocusSyncAtRef = useRef<number>(0)
  const actionNonceRef = useRef<number>(1)

  const activeImportCount = useMemo(() => getActiveImportCount(importTasks), [importTasks])

  // Auto-dismiss completed (`done`) import records after 3.5s so stale pills never linger
  useEffect(() => {
    const doneTasks = importTasks.filter((t) => t.stage === 'done')
    if (doneTasks.length === 0) return
    const timer = window.setTimeout(() => {
      setImportTasks((prev) => prev.filter((t) => t.stage !== 'done'))
    }, 3500)
    return () => window.clearTimeout(timer)
  }, [importTasks])

  // Keep embedded / unified topbar state live if host updates insets or mode via postMessage
  useEffect(() => {
    const st = initUnifiedTopbar({
      height: 44,
      onChange: (next) => {
        document.body?.classList.toggle('pr-embedded', next.embedded)
        setTopbarState(next)
      },
    })
    document.body?.classList.toggle('pr-embedded', st.embedded)
    setTopbarState(st)
  }, [])

  // Reset full-window file drag overlay if drag is cancelled outside the window or focus blurs
  useEffect(() => {
    const resetDropOverlay = () => {
      dragDepthRef.current = 0
      setDropActive(false)
    }
    window.addEventListener('dragend', resetDropOverlay)
    window.addEventListener('blur', resetDropOverlay)
    return () => {
      window.removeEventListener('dragend', resetDropOverlay)
      window.removeEventListener('blur', resetDropOverlay)
    }
  }, [])

  const showToast = useCallback((message: string, tone: 'info' | 'success' | 'error' = 'info') => {
    const clean = String(message || '').trim()
    if (!clean) return
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    setToastState({ id: Date.now(), message: clean, tone })
    toastTimerRef.current = setTimeout(() => {
      setToastState(null)
    }, 3000)
  }, [])

  const mutatePapers = useCallback((updater: (prev: PaperRecord[]) => PaperRecord[]) => {
    setPapers((prev) => {
      const next = updater(prev)
      papersRef.current = next
      void saveLibraryIndex(next)
      return next
    })
  }, [])

  const handleModelChange = useCallback((next: DuiModelSelection) => {
    setSelectedModel(next)
    savePaperModel(next)
  }, [])

  /**
   * Pure Direct LLM API (`role: 'auxiliary'`) background metadata enrichment:
   * extracts first-2-page text and populates `{ zhTitle, summary, highlights, tags }`
   * on the Bookshelf card with ZERO DSH sessions! Bounded to max 2 concurrent runs.
   */
  const runAutoMetadata = useCallback(
    async (paper: PaperRecord, pdfBytes?: Uint8Array) => {
      if (metadataRunningIdsRef.current.has(paper.id)) return
      if (metadataRunningIdsRef.current.size >= 2) {
        if (!metadataQueueRef.current.some((q) => q.paper.id === paper.id)) {
          metadataQueueRef.current.push({ paper, pdfBytes })
        }
        return
      }
      metadataRunningIdsRef.current.add(paper.id)

      mutatePapers((prev) =>
        prev.map((p) =>
          p.id === paper.id ? { ...p, metaStatus: 'generating', metaError: undefined } : p,
        ),
      )

      try {
        const bytes = pdfBytes ?? (await loadPaperPdf(paper))
        let firstPagesText = ''
        let detectedPageCount = paper.pageCount
        if (bytes) {
          try {
            const pdfFilePath = await resolvePaperPdfFilePath(paper)
            const extracted = await extractFirstPagesText(bytes, 2, {
              paperId: paper.id,
              pdfFilePath,
            })
            firstPagesText = extracted.text
            if (extracted.pageCount > 0) detectedPageCount = extracted.pageCount
          } catch {
            // Fall back to arXiv abstract if PDF text extraction hits an issue
          }
        }

        const meta = await generatePaperMetadataPureLlm(paper, firstPagesText)
        mutatePapers((prev) =>
          prev.map((p) => {
            if (p.id !== paper.id) return p
            const looksLikeRawId =
              p.source === 'local' &&
              (/^\d{4}\.\d{4,5}(?:v\d+)?$/i.test(p.title.trim()) ||
                /^[a-z0-9._-]+$/i.test(p.title.trim()))
            const nextTitle =
              looksLikeRawId && meta.enTitle && meta.enTitle.length >= 6 ? meta.enTitle : p.title
            const nextAuthors =
              p.authors.length === 0 && meta.authors && meta.authors.length > 0
                ? meta.authors
                : p.authors
            return {
              ...p,
              title: nextTitle,
              authors: nextAuthors,
              pageCount: detectedPageCount || p.pageCount,
              zhTitle: meta.zhTitle || p.zhTitle,
              summary: meta.summary || p.summary,
              highlights: meta.highlights.length > 0 ? meta.highlights : p.highlights,
              tags: meta.tags.length > 0 ? meta.tags : p.tags,
              metaStatus: 'done',
              metaError: undefined,
            }
          }),
        )
        setImportTasks((prev) =>
          patchImportTaskByPaperId(prev, paper.id, {
            stage: 'done',
            label: meta.zhTitle || paper.title,
            detail: '已入库并生成中文摘要与标签',
          }),
        )
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err)
        mutatePapers((prev) =>
          prev.map((p) =>
            p.id === paper.id ? { ...p, metaStatus: 'error', metaError: msg } : p,
          ),
        )
        setImportTasks((prev) =>
          patchImportTaskByPaperId(prev, paper.id, {
            stage: 'done',
            detail: 'PDF 已入库（摘要稍后可在书架卡片重试）',
            warning: msg,
          }),
        )
      } finally {
        metadataRunningIdsRef.current.delete(paper.id)
        const nextQueued = metadataQueueRef.current.shift()
        if (nextQueued) {
          void runAutoMetadata(nextQueued.paper, nextQueued.pdfBytes)
        }
      }
    },
    [mutatePapers],
  )

  /**
   * Live library reload from disk: merges papers added by headless `paper_reader_add_paper`
   * (or external DSH / 随记 calls) and auto-runs metadata enrichment for idle/unsummarized papers!
   */
  const syncLibraryFromDisk = useCallback(async () => {
    const loaded = await loadLibraryIndex()
    if (!Array.isArray(loaded)) return loaded

    const prevMap = new Map(papersRef.current.map((p) => [p.id, p]))
    const toEnrich: PaperRecord[] = []

    const merged = loaded.map((diskPaper) => {
      const existing = prevMap.get(diskPaper.id)
      if (metadataRunningIdsRef.current.has(diskPaper.id)) {
        return existing ? { ...diskPaper, ...existing, metaStatus: 'generating' as const } : diskPaper
      }
      const needsMeta =
        settingsRef.current.autoSummarize &&
        (diskPaper.metaStatus === 'idle' ||
          (!diskPaper.summary && diskPaper.metaStatus !== 'done' && diskPaper.metaStatus !== 'error'))
      if (needsMeta) {
        toEnrich.push(diskPaper)
      }
      return diskPaper
    })

    papersRef.current = merged
    setPapers(merged)

    for (const candidate of toEnrich) {
      void runAutoMetadata(candidate)
    }
    return merged
  }, [runAutoMetadata])

  // Load `app.json` settings (`libraryDir`, `targetLanguage`, `translateConcurrency`, `autoSummarize`)
  // before initial library sync, and react to live changes from App Center Settings!
  useEffect(() => {
    document.body.classList.toggle('pr-embedded', embedded)
    let canceled = false

    const applySettings = (next: PaperReaderSettings, reloadLibrary: boolean) => {
      const prevLibDir = settingsRef.current.libraryDir
      settingsRef.current = next
      setSettings(next)
      setCustomLibraryDir(next.libraryDir)
      viewerRef.current?.setTargetLanguage(next.targetLanguage)
      viewerRef.current?.setTranslateConcurrency(next.translateConcurrency)
      if (reloadLibrary || prevLibDir !== next.libraryDir) {
        void syncLibraryFromDisk()
      }
    }

    void (async () => {
      const initial = await loadPaperReaderSettings()
      if (canceled) return
      applySettings(initial, true)
    })()

    const unsubscribeSettings = subscribePaperReaderSettings((next, changedKeys) => {
      if (canceled) return
      applySettings(next, changedKeys.includes('libraryDir'))
    })

    const onFocus = () => {
      if (document.visibilityState && document.visibilityState !== 'visible') return
      const now = Date.now()
      if (now - lastFocusSyncAtRef.current < 4000) return
      lastFocusSyncAtRef.current = now
      void syncLibraryFromDisk()
    }
    window.addEventListener('focus', onFocus)
    document.addEventListener('visibilitychange', onFocus)
    return () => {
      canceled = true
      unsubscribeSettings()
      window.removeEventListener('focus', onFocus)
      document.removeEventListener('visibilitychange', onFocus)
    }
  }, [embedded, syncLibraryFromDisk])

  // Viewport-clamped fixed positioning + outside-click / Escape for portaled translation popover
  useEffect(() => {
    if (!translateMenuOpen) {
      setTranslateMenuPos(null)
      return
    }
    const updatePos = () => {
      const rect = translateMenuRef.current?.getBoundingClientRect()
      if (!rect) return
      const margin = 8
      const topSafe = 52
      const menuW = Math.min(240, window.innerWidth - margin * 2)
      const estH = 148
      const left = Math.max(margin, Math.min(rect.right - menuW, window.innerWidth - menuW - margin))
      const spaceBelow = window.innerHeight - rect.bottom - margin - 6
      const spaceAbove = rect.top - topSafe - 6
      let top = rect.bottom + 6
      let maxHeight = Math.max(110, spaceBelow)
      if (spaceBelow < estH && spaceAbove > spaceBelow) {
        top = Math.max(topSafe, rect.top - Math.min(estH, spaceAbove) - 6)
        maxHeight = Math.max(110, spaceAbove)
      }
      setTranslateMenuPos({ top: Math.round(top), left: Math.round(left), maxHeight: Math.round(maxHeight) })
    }
    updatePos()
    const onPointerDown = (ev: MouseEvent) => {
      const target = ev.target as Node | null
      if (!target) return
      if (translateMenuRef.current?.contains(target)) return
      if (translatePortalRef.current?.contains(target)) return
      setTranslateMenuOpen(false)
    }
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') setTranslateMenuOpen(false)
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
  }, [translateMenuOpen])

  const openPaper = useCallback(
    async (paper: PaperRecord, preloadedBytes?: Uint8Array, targetPage?: number) => {
      if (preloadedBytes) {
        preloadedBytesRef.current.set(paper.id, preloadedBytes)
      }
      const resolvedPage =
        typeof targetPage === 'number' && Number.isFinite(targetPage) && targetPage >= 1
          ? Math.floor(targetPage)
          : undefined

      if (activePaperRef.current?.id === paper.id) {
        if (resolvedPage && viewerRef.current) {
          snipRef.current?.clearSelection()
          viewerRef.current.scrollToPage(resolvedPage, true)
        }
        return
      }

      if (resolvedPage) {
        pendingJumpPageRef.current = { paperId: paper.id, page: resolvedPage }
      } else {
        pendingJumpPageRef.current = null
      }

      setAttachments([])
      setPendingReaderAction(null)
      setInteractionMode('box')
      setImportQueueCollapsed(true)
      setActivePaperId(paper.id)
      const now = new Date().toISOString()
      mutatePapers((prev) =>
        prev.map((p) =>
          p.id === paper.id
            ? { ...p, lastOpenedAt: now, ...(resolvedPage ? { lastPage: resolvedPage } : {}) }
            : p,
        ),
      )
    },
    [mutatePapers],
  )

  const handleOpenPaperByRef = useCallback(
    async (ref: { paperId?: string; arxivId?: string; title?: string; page?: number }) => {
      let found = findMatchingPaper(papersRef.current, ref)
      if (!found) {
        const reloaded = await syncLibraryFromDisk()
        found = findMatchingPaper(reloaded || [], ref)
      }
      if (!found) {
        showToast(`未在书架中找到论文：${ref.title || ref.arxivId || ref.paperId || ''}`, 'info')
        return
      }
      await openPaper(found, undefined, ref.page)
    },
    [openPaper, showToast, syncLibraryFromDisk],
  )

  // Register `openPaper` `ui-rpc` capability handler so DSH / 随记 / self-runtime Agent can open papers & jump to page!
  useEffect(() => {
    const caps = window.DSHApp?.capabilities
    if (!caps?.registerHandler) return

    const dispose = caps.registerHandler<
      { paperId?: string; arxivId?: string; title?: string; page?: number },
      { opened: boolean; paperId: string; title: string; page: number }
    >('openPaper', async (rawInput) => {
      const input = rawInput && typeof rawInput === 'object' ? rawInput : {}
      const reqPaperId = typeof input.paperId === 'string' ? input.paperId.trim() : ''
      const reqArxivId = typeof input.arxivId === 'string' ? input.arxivId.trim() : ''
      const reqTitle = typeof input.title === 'string' ? input.title.trim() : ''
      const reqPage =
        typeof input.page === 'number' && Number.isFinite(input.page) && input.page >= 1
          ? Math.floor(input.page)
          : undefined

      if (!reqPaperId && !reqArxivId && !reqTitle) {
        throw new Error('openPaper requires at least `paperId`, `arxivId`, or `title`.')
      }

      let found = findMatchingPaper(papersRef.current, {
        paperId: reqPaperId,
        arxivId: reqArxivId,
        title: reqTitle,
      })
      if (!found) {
        const reloaded = await syncLibraryFromDisk()
        found = findMatchingPaper(reloaded || [], {
          paperId: reqPaperId,
          arxivId: reqArxivId,
          title: reqTitle,
        })
      }
      if (!found) {
        throw new Error(`未找到论文：${reqPaperId || reqArxivId || reqTitle}`)
      }

      await openPaper(found, undefined, reqPage)
      window.DSHApp?.window?.focus?.().catch(() => {})
      return {
        opened: true,
        paperId: found.id,
        title: found.zhTitle || found.title,
        page: reqPage || found.lastPage || 1,
      }
    })

    return () => {
      dispose()
    }
  }, [openPaper, syncLibraryFromDisk])

  const handleImportArxiv = useCallback(
    async (rawInput: string): Promise<boolean> => {
      if (importing) {
        showToast('正在导入另一篇论文，请稍候…', 'info')
        return false
      }
      const parsed = parseArxivIdentifier(rawInput)
      if (!parsed) {
        showToast('请输入有效的 arXiv / Hugging Face 论文编号或链接（如 2501.12948）', 'error')
        return false
      }

      const existing = papersRef.current.find(
        (p) => p.arxivId === parsed.id || p.arxivId === parsed.fullId,
      )
      if (existing) {
        showToast(`「${existing.zhTitle || existing.title}」已在书架中，直接打开`, 'info')
        await openPaper(existing)
        return true
      }

      const taskId = `arxiv-${parsed.fullId}-${Date.now().toString(36)}`
      setImportQueueCollapsed(false)
      setImportTasks((prev) =>
        upsertImportTask(prev, {
          taskId,
          kind: 'arxiv',
          label: `arXiv:${parsed.fullId}`,
          stage: 'fetching-meta',
          detail: `正在查询 arXiv 元数据 (${parsed.fullId})…`,
          retrySource: rawInput,
          updatedAt: Date.now(),
        }),
      )

      setImporting(true)
      setImportStatus(`正在拉取 arXiv:${parsed.fullId}…`)
      try {
        const fetched = await fetchArxivPaper(rawInput, (stageText) => {
          setImportStatus(stageText)
          const stage = stageText.includes('下载') ? 'downloading-pdf' : 'fetching-meta'
          setImportTasks((prev) =>
            patchImportTask(prev, taskId, {
              stage,
              detail: stageText,
            }),
          )
        })
        setImportTasks((prev) =>
          patchImportTask(prev, taskId, {
            label: fetched.metadata.title || `arXiv:${parsed.fullId}`,
            stage: 'saving',
            detail: '正在将 PDF 写入本地书架…',
          }),
        )
        const id = makePaperId(`arxiv-${fetched.parsed.id}`)
        const pdfRelPath = await savePaperPdf(id, fetched.pdfBytes, fetched.pdfBase64)
        const now = new Date().toISOString()
        const autoSummarize = settingsRef.current.autoSummarize

        const record: PaperRecord = {
          id,
          title: fetched.metadata.title,
          authors: fetched.metadata.authors,
          abstract: fetched.metadata.abstract,
          arxivId: fetched.metadata.fullId,
          source: 'arxiv',
          pdfRelPath,
          pageCount: 0,
          translatedPages: [],
          metaStatus: autoSummarize ? 'generating' : 'idle',
          published: fetched.metadata.published,
          categories: fetched.metadata.categories,
          addedAt: now,
          lastOpenedAt: now,
          lastPage: 1,
        }

        mutatePapers((prev) => [record, ...prev])
        setImportTasks((prev) =>
          patchImportTask(prev, taskId, {
            paperId: id,
            label: record.title,
            stage: autoSummarize ? 'summarizing' : 'done',
            detail: autoSummarize ? 'PDF 已入库，正在提炼中文摘要与标签…' : '已导入到本地书架',
          }),
        )
        if (autoSummarize) {
          void runAutoMetadata(record, fetched.pdfBytes)
        }
        return true
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err)
        setImportTasks((prev) =>
          patchImportTask(prev, taskId, {
            stage: 'error',
            detail: msg,
            error: msg,
          }),
        )
        showToast(msg, 'error')
        return false
      } finally {
        setImporting(false)
        setImportStatus(null)
      }
    },
    [importing, mutatePapers, openPaper, runAutoMetadata, showToast],
  )

  const ingestLocalPdfBytes = useCallback(
    async (
      title: string,
      bytes: Uint8Array,
      preBase64?: string,
      taskId?: string,
    ): Promise<PaperRecord> => {
      if (taskId) {
        setImportTasks((prev) =>
          patchImportTask(prev, taskId, {
            stage: 'saving',
            detail: '正在将 PDF 写入本地书架…',
          }),
        )
      }
      const id = makePaperId(title)
      const pdfRelPath = await savePaperPdf(id, bytes, preBase64)
      const now = new Date().toISOString()
      const autoSummarize = settingsRef.current.autoSummarize

      const record: PaperRecord = {
        id,
        title,
        authors: [],
        abstract: '',
        source: 'local',
        pdfRelPath,
        pageCount: 0,
        translatedPages: [],
        metaStatus: autoSummarize ? 'generating' : 'idle',
        addedAt: now,
        lastOpenedAt: now,
        lastPage: 1,
      }
      mutatePapers((prev) => [record, ...prev])
      if (taskId) {
        setImportTasks((prev) =>
          patchImportTask(prev, taskId, {
            paperId: id,
            stage: autoSummarize ? 'summarizing' : 'done',
            detail: autoSummarize ? 'PDF 已入库，正在提炼中文摘要与标签…' : '已导入到本地书架',
          }),
        )
      }
      if (autoSummarize) {
        void runAutoMetadata(record, bytes)
      }
      return record
    },
    [mutatePapers, runAutoMetadata],
  )

  const ingestDroppedPdfFiles = useCallback(
    (files: File[]) => {
      const pdfs = files.filter(
        (f) => f.name.toLowerCase().endsWith('.pdf') || f.type === 'application/pdf',
      )
      if (pdfs.length === 0) {
        showToast('请拖入 PDF 格式的论文文件', 'error')
        return
      }
      const total = pdfs.length
      const batchNonce = Date.now().toString(36)
      const planned = pdfs.map((file, idx) => ({
        file,
        title: file.name.replace(/\.pdf$/i, '') || '本地论文',
        taskId: `local-${batchNonce}-${idx}`,
        batchIndex: idx + 1,
      }))

      setImportQueueCollapsed(false)
      setImportTasks((prev) => {
        let next = prev
        for (let i = planned.length - 1; i >= 0; i -= 1) {
          const item = planned[i]
          next = upsertImportTask(next, {
            taskId: item.taskId,
            kind: 'local',
            label: item.title,
            stage: 'queued',
            detail: total > 1 ? `等待导入 (${item.batchIndex}/${total})` : '准备读取本地 PDF…',
            batchIndex: total > 1 ? item.batchIndex : undefined,
            batchTotal: total > 1 ? total : undefined,
            updatedAt: Date.now(),
          })
        }
        return next
      })

      setImporting(true)
      void (async () => {
        try {
          for (const item of planned) {
            const prefix = total > 1 ? `(${item.batchIndex}/${total}) ` : ''
            setImportStatus(`正在导入 ${prefix}${item.file.name}…`)
            setImportTasks((prev) =>
              patchImportTask(prev, item.taskId, {
                stage: 'reading-pdf',
                detail: `${prefix}正在读取本地 PDF 文件…`,
              }),
            )
            try {
              const buf = new Uint8Array(await item.file.arrayBuffer())
              await ingestLocalPdfBytes(item.title, buf, undefined, item.taskId)
            } catch (fileErr) {
              const msg = fileErr instanceof Error ? fileErr.message : String(fileErr)
              setImportTasks((prev) =>
                patchImportTask(prev, item.taskId, {
                  stage: 'error',
                  detail: msg,
                  error: msg,
                }),
              )
              showToast(`导入「${item.title}」失败：${msg}`, 'error')
            }
          }
        } finally {
          setImporting(false)
          setImportStatus(null)
        }
      })()
    },
    [ingestLocalPdfBytes, showToast],
  )

  const handlePickLocalPdf = useCallback(async () => {
    if (window.DSHApp?.system?.pickFile && window.DSHApp?.system?.readFile) {
      try {
        const picked = await window.DSHApp.system.pickFile({
          title: '选择 PDF 论文',
          buttonLabel: '导入',
          multiple: true,
          files: true,
          directories: false,
          allowedExtensions: ['pdf'],
        })
        if (!picked || picked.canceled || !picked.paths?.length) return
        const paths = picked.paths
        const total = paths.length
        const batchNonce = Date.now().toString(36)
        const planned = paths.map((absPath, idx) => ({
          absPath,
          fileName: (absPath.split('/').pop() || '未命名论文.pdf').replace(/\.pdf$/i, ''),
          taskId: `pick-${batchNonce}-${idx}`,
          batchIndex: idx + 1,
        }))

        setImportQueueCollapsed(false)
        setImportTasks((prev) => {
          let next = prev
          for (let i = planned.length - 1; i >= 0; i -= 1) {
            const item = planned[i]
            next = upsertImportTask(next, {
              taskId: item.taskId,
              kind: 'local',
              label: item.fileName,
              stage: 'queued',
              detail: total > 1 ? `等待导入 (${item.batchIndex}/${total})` : '准备读取本地 PDF…',
              batchIndex: total > 1 ? item.batchIndex : undefined,
              batchTotal: total > 1 ? total : undefined,
              updatedAt: Date.now(),
            })
          }
          return next
        })

        setImporting(true)
        try {
          for (const item of planned) {
            const prefix = total > 1 ? `(${item.batchIndex}/${total}) ` : ''
            setImportStatus(`正在读取本地 PDF ${prefix}${item.fileName}…`)
            setImportTasks((prev) =>
              patchImportTask(prev, item.taskId, {
                stage: 'reading-pdf',
                detail: `${prefix}正在读取本地 PDF 文件…`,
              }),
            )
            try {
              const readRes = await window.DSHApp.system.readFile({
                path: item.absPath,
                encoding: 'base64',
                maxBytes: 50 * 1024 * 1024,
              })
              if (!readRes?.ok || !readRes.content) {
                throw new Error('读取 PDF 文件失败')
              }
              const bytes = base64ToUint8Array(readRes.content)
              const resolvedTitle = (
                readRes.name ||
                item.absPath.split('/').pop() ||
                '未命名论文.pdf'
              ).replace(/\.pdf$/i, '')
              await ingestLocalPdfBytes(resolvedTitle, bytes, readRes.content, item.taskId)
            } catch (fileErr) {
              const msg = fileErr instanceof Error ? fileErr.message : String(fileErr)
              setImportTasks((prev) =>
                patchImportTask(prev, item.taskId, {
                  stage: 'error',
                  detail: msg,
                  error: msg,
                }),
              )
              showToast(`导入「${item.fileName}」失败：${msg}`, 'error')
            }
          }
        } finally {
          setImporting(false)
          setImportStatus(null)
        }
        return
      } catch (err) {
        console.warn('[paper-reader] native pickFile failed, falling back to <input>:', err)
      }
    }
    hiddenFileInputRef.current?.click()
  }, [ingestLocalPdfBytes, showToast])

  const handleFileInputChange = useCallback(
    (ev: React.ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(ev.target.files || [])
      ev.target.value = ''
      if (files.length === 0) return
      ingestDroppedPdfFiles(files)
    },
    [ingestDroppedPdfFiles],
  )

  const handleDeletePaper = useCallback(
    async (paperId: string) => {
      mutatePapers((prev) => prev.filter((p) => p.id !== paperId))
      await deletePaperAssets(paperId)
      if (activePaperId === paperId) {
        setActivePaperId(null)
      }
      setGlobalAttachments((prev) => prev.filter((a) => a.paperId !== paperId))
      showToast('已从书架移除', 'info')
    },
    [activePaperId, mutatePapers, showToast],
  )

  // Bookshelf Hero Omnibox smart routing
  const handleSubmitOmnibox = useCallback(
    async (rawText: string) => {
      const trimmed = rawText.trim()
      if (!trimmed) return

      // 1. Pure arXiv ID, arXiv URL, or `huggingface.co/papers/<id>` -> fast direct import!
      if (isPureArxivImportInput(trimmed)) {
        await handleImportArxiv(trimmed)
        return
      }

      // 2. `/导入` -> local PDF picker
      if (/^\/(?:导入|import)(?:\s|$)/i.test(trimmed)) {
        await handlePickLocalPdf()
        return
      }

      // 3. Natural language / `/hf` / `/找论文` / `/对比` -> open Right Global AI Panel & run!
      const attached = [...globalAttachmentsRef.current]
      setGlobalAttachments([])
      setGlobalQaOpen(true)
      const nextId = ++actionNonceRef.current
      setPendingGlobalAction({
        id: nextId,
        kind: 'prompt',
        prompt: trimmed,
        attachments: attached,
      })
    },
    [handleImportArxiv, handlePickLocalPdf],
  )

  const handleAddGlobalContextChip = useCallback((chip: ContextChipItem) => {
    if (chip.id.startsWith('paper:')) {
      const pid = chip.id.slice('paper:'.length)
      const found = papersRef.current.find((p) => p.id === pid)
      if (found) {
        setGlobalAttachments((prev) => appendAttachmentList(prev, buildPaperChipAttachment(found)))
        return
      }
    }
    setGlobalAttachments((prev) =>
      appendAttachmentList(prev, {
        id: chip.id || `chip-${Date.now().toString(36)}`,
        kind: chip.id.startsWith('paper:') ? 'paper' : 'quote',
        page: 0,
        label: chip.label,
        text: chip.preview || chip.label,
        meta: chip.meta,
      }),
    )
  }, [])

  const handleDropPaperToHero = useCallback(
    (payload: PaperDragPayload) => {
      const found = papersRef.current.find((p) => p.id === payload.id)
      if (!found) return
      setGlobalAttachments((prev) => appendAttachmentList(prev, buildPaperChipAttachment(found)))
      showToast(`已将「${found.zhTitle || found.title}」添加到提问上下文`, 'info')
    },
    [showToast],
  )

  const handleBookshelfSlashAction = useCallback(
    (actionId: PaperSlashActionId): boolean => {
      if (actionId === 'import-pdf') {
        void handlePickLocalPdf()
        return true
      }
      return false
    },
    [handlePickLocalPdf],
  )

  const bookshelfTriggers = useMemo(
    () =>
      buildPaperComposerTriggers({
        papers,
        context: 'bookshelf',
        attachContextChips: true,
        onSlashAction: handleBookshelfSlashAction,
      }),
    [handleBookshelfSlashAction, papers],
  )

  const globalContextChips: ContextChipItem[] = useMemo(
    () =>
      globalAttachments.map((att) => ({
        id: att.id,
        kind: att.kind === 'paper' ? 'note' : 'text',
        label: att.label,
        preview: att.text ? att.text.slice(0, 120) : undefined,
        meta: att.meta,
      })),
    [globalAttachments],
  )

  // Mount & drive PdfPaperViewer + RegionCaptureController whenever entering Reader Workspace
  useEffect(() => {
    if (!activePaperId || !pdfContainerRef.current) return
    const paper = papersRef.current.find((p) => p.id === activePaperId)
    if (!paper) return

    let canceled = false
    const container = pdfContainerRef.current

    const handleUnifiedSelection = (
      action: SelectionPopoverAction,
      att: QaContextAttachment,
    ) => {
      setQaOpen(true)
      if (action === 'add') {
        setAttachments((prev) => appendAttachmentList(prev, att))
        setReaderFocusTrigger((n) => n + 1)
        showToast(`已添加「${att.label}」到对话`, 'info')
      } else {
        const nextId = ++actionNonceRef.current
        setPendingReaderAction({
          id: nextId,
          kind: 'explain',
          attachment: att,
        })
      }
    }

    const viewer = new PdfPaperViewer(container, {
      onPageCountChange: (count) => {
        if (canceled) return
        setNumPages(count)
        mutatePapers((prev) =>
          prev.map((p) =>
            p.id === paper.id && p.pageCount !== count ? { ...p, pageCount: count } : p,
          ),
        )
      },
      onCurrentPageChange: (page) => {
        if (canceled) return
        setCurrentPage(page)
        setPageInput(String(page))
        mutatePapers((prev) =>
          prev.map((p) =>
            p.id === paper.id && p.lastPage !== page ? { ...p, lastPage: page } : p,
          ),
        )
      },
      onScaleChange: (nextScale, nextZoomMode) => {
        if (canceled) return
        setScale(nextScale)
        setZoomMode(nextZoomMode)
      },
      onTranslatedPagesChange: (translatedPages) => {
        if (canceled) return
        mutatePapers((prev) =>
          prev.map((p) => (p.id === paper.id ? { ...p, translatedPages } : p)),
        )
      },
      onTranslatingCountChange: (activeCount, queuedCount) => {
        if (canceled) return
        setTranslatingStats((prev) =>
          prev.active === activeCount && prev.queued === queuedCount
            ? prev
            : { active: activeCount, queued: queuedCount },
        )
      },
      onSelectionAction: (action, ctx) => {
        if (canceled) return
        const att: QaContextAttachment = {
          id: `sel-${Date.now().toString(36)}`,
          kind: 'selection',
          page: ctx.page,
          label: `第 ${ctx.page} 页选区`,
          text: ctx.text,
        }
        handleUnifiedSelection(action, att)
      },
      onBlockAsk: (block: LayoutBlock, translatedText?: string) => {
        if (canceled) return
        setQaOpen(true)
        const isFormula = block.kind === 'formula'
        const att: QaContextAttachment = {
          id: `blk-${block.id}-${Date.now().toString(36)}`,
          kind: isFormula ? 'formula' : 'paragraph',
          page: block.page,
          label: isFormula ? `公式 (p.${block.page})` : `段落 (p.${block.page})`,
          text: block.text,
          translatedText,
        }
        setAttachments((prev) => appendAttachmentList(prev, att))
        setReaderFocusTrigger((n) => n + 1)
        showToast(
          isFormula
            ? `已附加第 ${block.page} 页公式到对话`
            : `已附加第 ${block.page} 页段落到对话`,
          'info',
        )
      },
      onToast: showToast,
    })

    const snipCtrl = new RegionCaptureController(
      container,
      {
        getPaperId: () => activePaperRef.current?.id ?? null,
        getPageLayout: (page) => viewer.getPageLayout(page),
        getPageTranslations: (page) => viewer.getPageTranslations(page),
        onSelectionAction: (action, sel: SemanticBoxSelection) => {
          if (canceled) return
          const att: QaContextAttachment = {
            id: sel.id,
            kind: 'semantic-box',
            page: sel.page,
            label: sel.summaryLabel,
            text: sel.structuredText,
            imageUrl: sel.figureImageUrl,
            savedPath: sel.figureSavedPath,
          }
          handleUnifiedSelection(action, att)
        },
        onToast: showToast,
      },
      interactionMode,
    )

    viewer.setInteractionMode(interactionMode)
    viewer.setTargetLanguage(settingsRef.current.targetLanguage)
    viewer.setTranslateConcurrency(settingsRef.current.translateConcurrency)
    viewerRef.current = viewer
    snipRef.current = snipCtrl

    let resizeObserver: ResizeObserver | null = null
    if (stageScrollRef.current && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        viewer.handleContainerResize()
      })
      resizeObserver.observe(stageScrollRef.current)
    }

    void (async () => {
      const preloaded = preloadedBytesRef.current.get(paper.id)
      preloadedBytesRef.current.delete(paper.id)
      const bytes = preloaded ?? (await loadPaperPdf(paper))
      if (canceled) return
      if (!bytes) {
        showToast('找不到该论文的本地 PDF 缓存，请重新导入', 'error')
        setActivePaperId(null)
        return
      }
      try {
        const jumpReq = pendingJumpPageRef.current
        const paperForLoad =
          jumpReq && jumpReq.paperId === paper.id ? { ...paper, lastPage: jumpReq.page } : paper
        pendingJumpPageRef.current = null

        const count = await viewer.loadPaper(paperForLoad, bytes, mode)
        if (canceled) return
        setNumPages(count)
        setCurrentPage(viewer.getCurrentPage())
        setPageInput(String(viewer.getCurrentPage()))
        setScale(viewer.getScale())
        setZoomMode(viewer.getZoomMode())
      } catch (err) {
        if (!canceled) {
          showToast(`PDF 渲染失败：${err instanceof Error ? err.message : String(err)}`, 'error')
        }
      }
    })()

    return () => {
      canceled = true
      setTranslatingStats({ active: 0, queued: 0 })
      resizeObserver?.disconnect()
      snipCtrl.destroy()
      viewer.destroy()
      viewerRef.current = null
      snipRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activePaperId])

  // Global keyboard shortcuts inside Reader Workspace (`S` snip, `Cmd+`/`Cmd-`/`Cmd0` uniform zoom)
  useEffect(() => {
    if (!activePaperId) return
    const onKeyDown = (ev: KeyboardEvent) => {
      const tag = (ev.target as HTMLElement | null)?.tagName
      const editable =
        tag === 'INPUT' || tag === 'TEXTAREA' || (ev.target as HTMLElement | null)?.isContentEditable
      if ((ev.metaKey || ev.ctrlKey) && (ev.key === '=' || ev.key === '+')) {
        ev.preventDefault()
        snipRef.current?.clearSelection()
        viewerRef.current?.setScale((viewerRef.current?.getScale() ?? 1) + 0.12)
        return
      }
      if ((ev.metaKey || ev.ctrlKey) && ev.key === '-') {
        ev.preventDefault()
        snipRef.current?.clearSelection()
        viewerRef.current?.setScale((viewerRef.current?.getScale() ?? 1) - 0.12)
        return
      }
      if ((ev.metaKey || ev.ctrlKey) && ev.key === '0') {
        ev.preventDefault()
        snipRef.current?.clearSelection()
        viewerRef.current?.fitWidth()
        return
      }
      if (editable) return
      if ((ev.key === 's' || ev.key === 'S') && !ev.metaKey && !ev.ctrlKey && !ev.altKey) {
        ev.preventDefault()
        setInteractionMode((prev) => (prev === 'box' ? 'select' : 'box'))
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activePaperId])

  // Sync dual-mode [框选 | 选择] cleanly into viewer + box-select controller
  useEffect(() => {
    viewerRef.current?.setInteractionMode(interactionMode)
    snipRef.current?.setMode(interactionMode)
  }, [interactionMode])

  const handleModeChange = (nextMode: ReadingMode) => {
    snipRef.current?.clearSelection()
    setMode(nextMode)
    try {
      localStorage.setItem(MODE_STORAGE_KEY, nextMode)
    } catch {
      // ignore
    }
    viewerRef.current?.setMode(nextMode)
  }

  const handleToggleQa = () => {
    snipRef.current?.clearSelection()
    setQaOpen((prev) => !prev)
    setTimeout(() => {
      viewerRef.current?.handleContainerResize()
    }, 200)
  }

  // Global drag-and-drop PDF anywhere in the window (ignore internal paper card drags!)
  const isFileDrag = (ev: React.DragEvent): boolean =>
    ev.dataTransfer.types.includes('Files') && !ev.dataTransfer.types.includes(PAPER_DRAG_MIME)

  const handleDragEnter = (ev: React.DragEvent) => {
    if (!isFileDrag(ev)) return
    ev.preventDefault()
    dragDepthRef.current += 1
    setDropActive(true)
  }
  const handleDragOver = (ev: React.DragEvent) => {
    if (!isFileDrag(ev)) return
    ev.preventDefault()
  }
  const handleDragLeave = (ev: React.DragEvent) => {
    if (!isFileDrag(ev)) return
    dragDepthRef.current = Math.max(0, dragDepthRef.current - 1)
    if (dragDepthRef.current === 0) setDropActive(false)
  }
  const handleDrop = (ev: React.DragEvent) => {
    // Always clear overlay on any drop so child dropzones never leave it stuck
    dragDepthRef.current = 0
    setDropActive(false)
    if ((ev.nativeEvent as DragEvent & { __prHandled?: boolean }).__prHandled) return
    if (!isFileDrag(ev)) return
    ev.preventDefault()
    const files = Array.from(ev.dataTransfer?.files || [])
    if (files.length === 0) return
    ingestDroppedPdfFiles(files)
  }

  return (
    <div
      className="pr-app"
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {dropActive && (
        <div className="pr-drop-overlay">
          <div className="pr-drop-overlay-card">松开鼠标导入 PDF 论文到书架</div>
        </div>
      )}

      {!activePaper ? (
        <div className={`pr-bookshelf-workspace${globalQaOpen ? ' has-global-qa' : ''}`}>
          <div className="pr-bookshelf-main">
            <BookshelfView
              papers={papers}
              importing={importing}
              activeImportCount={activeImportCount}
              importStatus={importStatus}
              onShowImportQueue={() => setImportQueueCollapsed(false)}
              embedded={embedded}
              showBrand={showBrandInTopbar}
              globalQaOpen={globalQaOpen}
              triggers={bookshelfTriggers}
              selectedModel={selectedModel}
              onModelChange={handleModelChange}
              contextChips={globalContextChips}
              onRemoveContextChip={(id) =>
                setGlobalAttachments((prev) => prev.filter((a) => a.id !== id))
              }
              onAddContextChip={handleAddGlobalContextChip}
              onToggleGlobalQa={() => setGlobalQaOpen((v) => !v)}
              onSubmitOmnibox={handleSubmitOmnibox}
              onOpenPaper={(p) => {
                void openPaper(p)
              }}
              onImportArxiv={handleImportArxiv}
              onPickLocalPdf={() => {
                void handlePickLocalPdf()
              }}
              onDropPdfFiles={ingestDroppedPdfFiles}
              onDropPaperCard={handleDropPaperToHero}
              onDeletePaper={(id) => {
                void handleDeletePaper(id)
              }}
              onRetryMetadata={(p) => {
                void runAutoMetadata(p)
              }}
            />
          </div>

          <ResizablePanel
            side="right"
            defaultWidth={440}
            minWidth={340}
            storageKey="pr-global-qa-width-v1"
            collapsed={!globalQaOpen}
            handleLabel="拖拽调整书架 AI 助手宽度（双击重置）"
            className="pr-qa-aside"
          >
            <VisualQaSidebar
              mode="global"
              papers={papers}
              attachments={globalAttachments}
              selectedModel={selectedModel}
              onModelChange={handleModelChange}
              onAddAttachment={(att) =>
                setGlobalAttachments((prev) => appendAttachmentList(prev, att))
              }
              onRemoveAttachment={(id) =>
                setGlobalAttachments((prev) => prev.filter((a) => a.id !== id))
              }
              onClearAttachments={() => setGlobalAttachments([])}
              onOpenPaperByRef={(ref) => {
                void handleOpenPaperByRef(ref)
              }}
              onImportLocalPdf={() => {
                void handlePickLocalPdf()
              }}
              onLibraryMayHaveChanged={() => {
                void syncLibraryFromDisk()
              }}
              onCollapsePanel={() => setGlobalQaOpen(false)}
              pendingAction={pendingGlobalAction}
              onActionConsumed={(id) =>
                setPendingGlobalAction((cur) => (cur?.id === id ? null : cur))
              }
              onToast={showToast}
            />
          </ResizablePanel>
        </div>
      ) : (
        <>
          <AppTopbar
            className="pr-topbar"
            left={
              <>
                <UiButton
                  variant="ghost"
                  size="sm"
                  className="pr-back-btn"
                  onClick={() => setActivePaperId(null)}
                  title="返回论文书架"
                  icon={
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M10 3.5L5.5 8 10 12.5" />
                    </svg>
                  }
                >
                  书架
                </UiButton>
                <div className="pr-divider" />
                <div className="pr-doc-title-wrap">
                  <span className="pr-doc-title" title={activePaper.title}>
                    {activePaper.zhTitle || activePaper.title}
                  </span>
                </div>
              </>
            }
            center={
              <>
                <UiSegmented
                  size="sm"
                  ariaLabel="阅读模式"
                  value={mode}
                  onChange={(id) => handleModeChange(id as ReadingMode)}
                  items={[
                    { id: 'original', label: '原文' },
                    { id: 'side-by-side', label: '双语' },
                    { id: 'overlay', label: '译文' },
                  ]}
                />

                <div className="pr-divider" />

                <div className="pr-nav-group">
                  <UiButton
                    variant="ghost"
                    size="xs"
                    iconOnly
                    aria-label="上一页"
                    title="上一页"
                    onClick={() => {
                      snipRef.current?.clearSelection()
                      viewerRef.current?.scrollToPage(currentPage - 1, true)
                    }}
                    icon={
                      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M10 3.5L5.5 8 10 12.5" /></svg>
                    }
                  />
                  <div className="pr-page-counter dsh-num">
                    <input
                      type="text"
                      className="pr-page-input dsh-num"
                      value={pageInput}
                      aria-label="当前页码"
                      onChange={(e) => setPageInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          const n = parseInt(pageInput, 10)
                          if (Number.isFinite(n) && n >= 1) {
                            snipRef.current?.clearSelection()
                            viewerRef.current?.scrollToPage(n, true)
                          } else {
                            setPageInput(String(currentPage))
                          }
                          ;(e.target as HTMLInputElement).blur()
                        }
                      }}
                    />
                    <span className="pr-page-sep">/</span>
                    <span>{numPages}</span>
                  </div>
                  <UiButton
                    variant="ghost"
                    size="xs"
                    iconOnly
                    aria-label="下一页"
                    title="下一页"
                    onClick={() => {
                      snipRef.current?.clearSelection()
                      viewerRef.current?.scrollToPage(currentPage + 1, true)
                    }}
                    icon={
                      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3.5L10.5 8 6 12.5" /></svg>
                    }
                  />
                </div>

                <div className="pr-divider" />

                <div className="pr-zoom-group">
                  <UiButton
                    variant="ghost"
                    size="xs"
                    iconOnly
                    aria-label="全局缩小"
                    title="全局缩小 (⌘-)"
                    onClick={() => {
                      snipRef.current?.clearSelection()
                      viewerRef.current?.setScale(scale - 0.12)
                    }}
                    icon={
                      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M3.5 8h9" /></svg>
                    }
                  />
                  <button
                    type="button"
                    className={`pr-zoom-readout-btn dsh-num${zoomMode === 'fit-width' ? ' is-active' : ''}`}
                    title="点击适应页宽 (⌘0)"
                    onClick={() => {
                      snipRef.current?.clearSelection()
                      viewerRef.current?.fitWidth()
                    }}
                  >
                    {Math.round(scale * 100)}%
                  </button>
                  <UiButton
                    variant="ghost"
                    size="xs"
                    iconOnly
                    aria-label="全局放大"
                    title="全局放大 (⌘+)"
                    onClick={() => {
                      snipRef.current?.clearSelection()
                      viewerRef.current?.setScale(scale + 0.12)
                    }}
                    icon={
                      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M8 3.5v9M3.5 8h9" /></svg>
                    }
                  />
                </div>
              </>
            }
            right={
              <>
                <UiSegmented
                  size="sm"
                  ariaLabel="交互模式"
                  value={interactionMode}
                  onChange={(id) => setInteractionMode(id as InteractionMode)}
                  items={[
                    {
                      id: 'box',
                      label: '框选',
                      title: '默认模式：在左侧原文或右侧译文页直接拖拽框选段落/公式/表格/图表 (快捷键 S 切换)',
                    },
                    {
                      id: 'select',
                      label: '选择',
                      title: '文本选择模式：自由划词添加到对话、解析或复制 (快捷键 S 切换)',
                    },
                  ]}
                />
                <div className="pr-translate-menu-wrap" ref={translateMenuRef}>
                  {translatingStats.active > 0 || translatingStats.queued > 0 ? (
                    <button
                      type="button"
                      className="pr-concurrent-pill dsh-num"
                      aria-haspopup="menu"
                      aria-expanded={translateMenuOpen}
                      title="翻译当前页或并发翻译全文"
                      onClick={() => setTranslateMenuOpen((v) => !v)}
                    >
                      <span className="pr-dot-pulse" />
                      <span>
                        {translatingStats.active > 0
                          ? `译中 ${translatingStats.active} 页`
                          : `队列 ${translatingStats.queued} 页`}
                      </span>
                      <svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4.5 6.5L8 10l3.5-3.5" />
                      </svg>
                    </button>
                  ) : (
                    <UiButton
                      variant="ghost"
                      size="sm"
                      active={translateMenuOpen}
                      aria-haspopup="menu"
                      aria-expanded={translateMenuOpen}
                      title="翻译当前页或并发翻译全文"
                      onClick={() => setTranslateMenuOpen((v) => !v)}
                      icon={
                        <svg width="13.5" height="13.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M2.5 4h6.5M5.75 2.5V4M7.5 4c-.5 2.5-2.1 4.6-4.5 6M4.2 6.2c.9 1.2 2.1 2.3 3.4 3.1M8.5 13.5l2.5-6.5 2.5 6.5M9.4 11.4h3.2" />
                        </svg>
                      }
                      iconRight={
                        <svg width="10.5" height="10.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4.5 6.5L8 10l3.5-3.5" />
                        </svg>
                      }
                    >
                      翻译
                    </UiButton>
                  )}
                  {translateMenuOpen &&
                    translateMenuPos &&
                    typeof document !== 'undefined' &&
                    createPortal(
                      <div
                        ref={translatePortalRef}
                        className="pr-translate-menu dui-root"
                        role="menu"
                        style={{
                          top: `${translateMenuPos.top}px`,
                          left: `${translateMenuPos.left}px`,
                          maxHeight: `${translateMenuPos.maxHeight}px`,
                        }}
                      >
                        <button
                          type="button"
                          role="menuitem"
                          className="pr-translate-menu-item"
                          onClick={() => {
                            setTranslateMenuOpen(false)
                            if (mode === 'original') {
                              handleModeChange('side-by-side')
                            }
                            viewerRef.current?.translatePage(currentPage, true)
                            showToast(`开始纯 API 翻译第 ${currentPage} 页…`, 'info')
                          }}
                        >
                          <span className="pr-translate-menu-title">翻译当前页（第 {currentPage} 页）</span>
                          <span className="pr-translate-menu-sub">纯 API 辅助模型，重译并刷新排版</span>
                        </button>
                        {numPages > 0 && (
                          <button
                            type="button"
                            role="menuitem"
                            className="pr-translate-menu-item"
                            onClick={() => {
                              setTranslateMenuOpen(false)
                              if (mode === 'original') {
                                handleModeChange('side-by-side')
                              }
                              const added = viewerRef.current?.translateAllRemainingPages() ?? 0
                              if (added > 0) {
                                showToast(`已启动并发翻译剩余 ${added} 页…`, 'info')
                              } else if (translatingStats.active > 0 || translatingStats.queued > 0) {
                                showToast('全文未译页面均已在并发队列中', 'info')
                              } else {
                                showToast('全文所有页面均已翻译完成', 'success')
                              }
                            }}
                          >
                            <span className="pr-translate-menu-title">并发译全文</span>
                            <span className="pr-translate-menu-sub dsh-num">
                              已译 {activePaper.translatedPages?.length ?? 0} / {numPages} 页
                            </span>
                          </button>
                        )}
                      </div>,
                      document.body,
                    )}
                </div>
                <UiButton
                  variant="ghost"
                  size="sm"
                  active={qaOpen}
                  className="pr-ai-read-btn"
                  title="展开 / 收起 AI 精读面板"
                  aria-label="展开或收起 AI 精读面板"
                  onClick={handleToggleQa}
                  icon={
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="2" y="2.5" width="12" height="11" rx="2" />
                      <path d="M10.25 2.5v11" />
                    </svg>
                  }
                >
                  AI 精读
                </UiButton>
              </>
            }
          />

          <div className="pr-workspace">
            <main className="pr-stage-wrap" id="pr-stage-wrap">
              <div className="pr-stage-scroll" ref={stageScrollRef}>
                <div className="pr-pdf-container" ref={pdfContainerRef} />
              </div>
            </main>

            <ResizablePanel
              side="right"
              defaultWidth={440}
              minWidth={300}
              storageKey="pr-qa-width-v2"
              collapsed={!qaOpen}
              handleLabel="拖拽调整可视化问答面板宽度（双击重置）"
              onResizeEnd={() => {
                snipRef.current?.clearSelection()
                viewerRef.current?.handleContainerResize()
              }}
              className="pr-qa-aside"
            >
              <VisualQaSidebar
                mode="paper"
                paper={activePaper}
                papers={papers}
                currentPage={currentPage}
                attachments={attachments}
                selectedModel={selectedModel}
                onModelChange={handleModelChange}
                onAddAttachment={(att) =>
                  setAttachments((prev) => appendAttachmentList(prev, att))
                }
                onRemoveAttachment={(id) =>
                  setAttachments((prev) => prev.filter((a) => a.id !== id))
                }
                onClearAttachments={() => setAttachments([])}
                getPageText={(p) =>
                  viewerRef.current?.getPagePlainText(p, { skipOcr: true }) ?? Promise.resolve('')
                }
                getOutlineContext={() =>
                  viewerRef.current?.getDocumentOutlineContext(4) ?? Promise.resolve('')
                }
                onJumpToPage={(p) => {
                  snipRef.current?.clearSelection()
                  viewerRef.current?.scrollToPage(p, true)
                }}
                onOpenPaperByRef={(ref) => {
                  void handleOpenPaperByRef(ref)
                }}
                onImportLocalPdf={() => {
                  void handlePickLocalPdf()
                }}
                onLibraryMayHaveChanged={() => {
                  void syncLibraryFromDisk()
                }}
                onCollapsePanel={handleToggleQa}
                focusTrigger={readerFocusTrigger}
                pendingAction={pendingReaderAction}
                onActionConsumed={(id) =>
                  setPendingReaderAction((cur) => (cur?.id === id ? null : cur))
                }
                onToast={showToast}
              />
            </ResizablePanel>
          </div>
        </>
      )}

      {/* Never float import queue over PDF reading content — Bookshelf only, auto-dismisses after 3.5s */}
      {!activePaper && importTasks.length > 0 && (
        <aside
          className={`pr-import-queue${importQueueCollapsed ? ' is-collapsed' : ''}`}
          role="region"
          aria-label="论文导入进度"
        >
          <div className="pr-import-queue-head">
            <button
              type="button"
              className="pr-import-queue-toggle"
              aria-expanded={!importQueueCollapsed}
              onClick={() => setImportQueueCollapsed((v) => !v)}
            >
              {activeImportCount > 0 && <span className="pr-dot-pulse" />}
              <span className="pr-import-queue-title dsh-num">
                {activeImportCount > 0
                  ? `正在导入 (${activeImportCount}/${importTasks.length})`
                  : `导入记录 (${importTasks.length})`}
              </span>
              <span className="pr-import-queue-chevron" aria-hidden="true">
                {importQueueCollapsed ? '▴' : '▾'}
              </span>
            </button>
            <div className="pr-import-queue-head-actions">
              {importTasks.some((t) => !isImportTaskActive(t)) && (
                <button
                  type="button"
                  className="pr-mini-btn"
                  onClick={() => setImportTasks((prev) => clearFinishedImportTasks(prev))}
                >
                  清除已完成
                </button>
              )}
            </div>
          </div>

          {!importQueueCollapsed && (
            <div className="pr-import-queue-list">
              {importTasks.map((task) => {
                const prog = computeImportStepProgress(task.kind, task.stage)
                const active = isImportTaskActive(task)
                const linkedPaper = task.paperId
                  ? papers.find((p) => p.id === task.paperId) ?? null
                  : null
                return (
                  <div
                    key={task.taskId}
                    className={`pr-import-task is-${task.stage}`}
                  >
                    <div className="pr-import-task-top">
                      <span className="pr-import-task-name" title={task.label}>
                        {task.batchIndex && task.batchTotal
                          ? `[${task.batchIndex}/${task.batchTotal}] ${task.label}`
                          : task.label}
                      </span>
                      <span className="pr-import-task-stage dsh-num">
                        {formatImportStageLabel(task.stage)}
                        {active && prog.step > 0 ? ` · ${prog.step}/${prog.totalSteps}` : ''}
                      </span>
                    </div>
                    <div className="pr-import-task-detail" title={task.detail}>
                      {task.detail}
                    </div>
                    {active && (
                      <div className="pr-import-bar-track" aria-hidden="true">
                        <span
                          className="pr-import-bar-fill"
                          style={{ width: `${Math.round(prog.ratio * 100)}%` }}
                        />
                      </div>
                    )}
                    <div className="pr-import-task-actions">
                      {task.stage === 'done' && linkedPaper && (
                        <button
                          type="button"
                          className="pr-mini-btn pr-import-open-btn"
                          onClick={() => {
                            void openPaper(linkedPaper)
                          }}
                        >
                          打开阅读
                        </button>
                      )}
                      {task.stage === 'error' && task.retrySource && (
                        <button
                          type="button"
                          className="pr-mini-btn pr-import-open-btn"
                          onClick={() => {
                            const src = task.retrySource!
                            setImportTasks((prev) => dismissImportTask(prev, task.taskId))
                            void handleImportArxiv(src)
                          }}
                        >
                          重试
                        </button>
                      )}
                      {!active && (
                        <button
                          type="button"
                          className="pr-mini-btn"
                          aria-label="移除该记录"
                          onClick={() =>
                            setImportTasks((prev) => dismissImportTask(prev, task.taskId))
                          }
                        >
                          关闭
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </aside>
      )}

      {toastState && (
        <div key={toastState.id} className={`pr-toast pr-toast-${toastState.tone}`} role="status">
          <span className="pr-toast-dot" />
          <span className="pr-toast-text" title={toastState.message}>
            {toastState.message.length > 74
              ? `${toastState.message.slice(0, 73)}…`
              : toastState.message}
          </span>
        </div>
      )}

      <input
        ref={hiddenFileInputRef}
        type="file"
        accept=".pdf,application/pdf"
        multiple
        hidden
        onChange={handleFileInputChange}
      />
    </div>
  )
}

setupThemeSync()
const rootEl = document.getElementById('app')
if (rootEl) {
  createRoot(rootEl).render(<PaperReaderApp />)
}
export {}
