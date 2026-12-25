/**
 * Paper Reader v2.0.0 (论文阅读) — React + TypeScript Main Entrypoint.
 *
 * Views:
 *   1. Full-Page Bookshelf Home (`BookshelfView`): auto-tag filter bar, auto-generated
 *      Chinese title/summary/highlights cards, arXiv quick fetch, local PDF picker & drop.
 *   2. Full-Page Reader Workspace: `← 书架` back button, global uniform Fit-Width zoom
 *      (no 860px cap!), 3 reading modes (`原文` / `双栏对照` / `原位译文`), KaTeX formula
 *      & condition-word pure-API translation, HiDPI region snip, and unified `AgentOutputView`
 *      Visual Q&A panel with hidden-tag DSH session history!
 */
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ResizablePanel } from '@deepseek-ai/dsh-app-ui'
import { base64ToUint8Array, fetchArxivPaper, parseArxivIdentifier } from './arxiv.ts'
import { BookshelfView } from './BookshelfView.tsx'
import {
  deletePaperAssets,
  loadLibraryIndex,
  loadPaperPdf,
  makePaperId,
  saveLibraryIndex,
  savePaperPdf,
} from './library.ts'
import { extractFirstPagesText, PdfPaperViewer } from './pdf-layout.ts'
import { generatePaperMetadataPureLlm } from './pure-llm.ts'
import { RegionCaptureController } from './region-capture.ts'
import type {
  InteractionMode,
  LayoutBlock,
  PaperRecord,
  QaContextAttachment,
  ReadingMode,
  SemanticBoxSelection,
  ZoomMode,
} from './types.ts'
import { VisualQaSidebar } from './VisualQaSidebar.tsx'

const MODE_STORAGE_KEY = 'dsh-paper-reader.mode.v1'

function isEmbeddedInDsh(): boolean {
  if (window.__DSH_APP_EMBED__) return true
  try {
    const params = new URLSearchParams(window.location.search)
    if (params.get('embedded') === '1') return true
  } catch {
    // ignore
  }
  return window.parent !== window
}

function setupThemeSync(): void {
  const applyTheme = (theme: 'light' | 'dark') => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
  }

  try {
    const params = new URLSearchParams(window.location.search)
    const t = params.get('theme')
    if (t === 'light' || t === 'dark') applyTheme(t)
  } catch {
    // ignore
  }

  window.addEventListener('message', (ev: MessageEvent) => {
    const data = ev.data as { type?: string; theme?: string } | null
    if (data && data.type === 'dsh-theme' && (data.theme === 'light' || data.theme === 'dark')) {
      applyTheme(data.theme)
    }
  })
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

interface ToastState {
  id: number
  message: string
  tone: 'info' | 'success' | 'error'
}

function PaperReaderApp() {
  const embedded = isEmbeddedInDsh()
  const [papers, setPapers] = useState<PaperRecord[]>([])
  const [activePaperId, setActivePaperId] = useState<string | null>(null)
  const [mode, setMode] = useState<ReadingMode>(loadSavedMode)
  const [zoomMode, setZoomMode] = useState<ZoomMode>('fit-width')
  const [scale, setScale] = useState<number>(1.0)
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [numPages, setNumPages] = useState<number>(0)
  const [pageInput, setPageInput] = useState<string>('1')
  const [qaOpen, setQaOpen] = useState<boolean>(true)
  const [interactionMode, setInteractionMode] = useState<InteractionMode>('box')
  const [importing, setImporting] = useState<boolean>(false)
  const [importStatus, setImportStatus] = useState<string | null>(null)
  const [dropActive, setDropActive] = useState<boolean>(false)
  const [attachments, setAttachments] = useState<QaContextAttachment[]>([])
  const [translatingStats, setTranslatingStats] = useState<{ active: number; queued: number }>({
    active: 0,
    queued: 0,
  })
  const [toastState, setToastState] = useState<ToastState | null>(null)

  const papersRef = useRef<PaperRecord[]>(papers)
  papersRef.current = papers
  const activePaper = papers.find((p) => p.id === activePaperId) ?? null
  const activePaperRef = useRef<PaperRecord | null>(activePaper)
  activePaperRef.current = activePaper

  const pdfContainerRef = useRef<HTMLDivElement | null>(null)
  const stageScrollRef = useRef<HTMLDivElement | null>(null)
  const hiddenFileInputRef = useRef<HTMLInputElement | null>(null)
  const viewerRef = useRef<PdfPaperViewer | null>(null)
  const snipRef = useRef<RegionCaptureController | null>(null)
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const dragDepthRef = useRef<number>(0)
  const preloadedBytesRef = useRef<Map<string, Uint8Array>>(new Map())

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

  // Bootstrap saved library on mount (defaults to Full-Page Bookshelf view!)
  useEffect(() => {
    document.body.classList.toggle('pr-embedded', embedded)
    void (async () => {
      const loaded = await loadLibraryIndex()
      setPapers(loaded)
    })()
  }, [embedded])

  /**
   * Pure Direct LLM API (`role: 'auxiliary'`) background metadata enrichment:
   * extracts first-2-page text and populates `{ zhTitle, summary, highlights, tags }`
   * on the Bookshelf card with ZERO DSH sessions!
   */
  const runAutoMetadata = useCallback(
    async (paper: PaperRecord, pdfBytes?: Uint8Array) => {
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
            const extracted = await extractFirstPagesText(bytes, 2)
            firstPagesText = extracted.text
            if (extracted.pageCount > 0) detectedPageCount = extracted.pageCount
          } catch {
            // Fall back to arXiv abstract if PDF text extraction hits an issue
          }
        }

        const meta = await generatePaperMetadataPureLlm(paper, firstPagesText)
        mutatePapers((prev) =>
          prev.map((p) =>
            p.id === paper.id
              ? {
                  ...p,
                  pageCount: detectedPageCount || p.pageCount,
                  zhTitle: meta.zhTitle || p.zhTitle,
                  summary: meta.summary || p.summary,
                  highlights: meta.highlights.length > 0 ? meta.highlights : p.highlights,
                  tags: meta.tags.length > 0 ? meta.tags : p.tags,
                  metaStatus: 'done',
                  metaError: undefined,
                }
              : p,
          ),
        )
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err)
        mutatePapers((prev) =>
          prev.map((p) =>
            p.id === paper.id ? { ...p, metaStatus: 'error', metaError: msg } : p,
          ),
        )
      }
    },
    [mutatePapers],
  )

  const openPaper = useCallback(
    async (paper: PaperRecord, preloadedBytes?: Uint8Array) => {
      if (preloadedBytes) {
        preloadedBytesRef.current.set(paper.id, preloadedBytes)
      }
      setAttachments([])
      setInteractionMode('box')
      setActivePaperId(paper.id)
      const now = new Date().toISOString()
      mutatePapers((prev) =>
        prev.map((p) => (p.id === paper.id ? { ...p, lastOpenedAt: now } : p)),
      )
    },
    [mutatePapers],
  )

  const handleImportArxiv = useCallback(
    async (rawInput: string): Promise<boolean> => {
      if (importing) {
        showToast('正在导入另一篇论文，请稍候…', 'info')
        return false
      }
      const parsed = parseArxivIdentifier(rawInput)
      if (!parsed) {
        showToast('请输入有效的 arXiv 编号或链接（如 2312.00752）', 'error')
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

      setImporting(true)
      setImportStatus(`正在拉取 arXiv:${parsed.fullId}…`)
      try {
        const fetched = await fetchArxivPaper(rawInput, (stage) => setImportStatus(stage))
        const id = makePaperId(`arxiv-${fetched.parsed.id}`)
        const pdfRelPath = await savePaperPdf(id, fetched.pdfBytes, fetched.pdfBase64)
        const now = new Date().toISOString()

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
          metaStatus: 'generating',
          published: fetched.metadata.published,
          categories: fetched.metadata.categories,
          addedAt: now,
          lastOpenedAt: now,
          lastPage: 1,
        }

        mutatePapers((prev) => [record, ...prev])
        showToast(`已导入：${record.title}`, 'success')
        // Fire pure-LLM auto-summary & auto-tagging immediately in background (zero sessions!)
        void runAutoMetadata(record, fetched.pdfBytes)
        return true
      } catch (err) {
        showToast(err instanceof Error ? err.message : String(err), 'error')
        return false
      } finally {
        setImporting(false)
        setImportStatus(null)
      }
    },
    [importing, mutatePapers, openPaper, runAutoMetadata, showToast],
  )

  const ingestLocalPdfBytes = useCallback(
    async (title: string, bytes: Uint8Array, preBase64?: string) => {
      const id = makePaperId(title)
      const pdfRelPath = await savePaperPdf(id, bytes, preBase64)
      const now = new Date().toISOString()

      const record: PaperRecord = {
        id,
        title,
        authors: [],
        abstract: '',
        source: 'local',
        pdfRelPath,
        pageCount: 0,
        translatedPages: [],
        metaStatus: 'generating',
        addedAt: now,
        lastOpenedAt: now,
        lastPage: 1,
      }
      mutatePapers((prev) => [record, ...prev])
      showToast(`已导入本地论文：${title}`, 'success')
      void runAutoMetadata(record, bytes)
    },
    [mutatePapers, runAutoMetadata, showToast],
  )

  const handlePickLocalPdf = useCallback(async () => {
    if (window.DSHApp?.system?.pickFile && window.DSHApp?.system?.readFile) {
      try {
        const picked = await window.DSHApp.system.pickFile({
          title: '选择 PDF 论文',
          buttonLabel: '导入',
          multiple: false,
          files: true,
          directories: false,
          allowedExtensions: ['pdf'],
        })
        if (!picked || picked.canceled || !picked.paths?.length) return
        const absPath = picked.paths[0]
        setImporting(true)
        setImportStatus('正在读取本地 PDF…')
        try {
          const readRes = await window.DSHApp.system.readFile({
            path: absPath,
            encoding: 'base64',
            maxBytes: 50 * 1024 * 1024,
          })
          if (!readRes?.ok || !readRes.content) {
            throw new Error('读取 PDF 文件失败')
          }
          const bytes = base64ToUint8Array(readRes.content)
          const fileName = (readRes.name || absPath.split('/').pop() || '未命名论文.pdf').replace(/\.pdf$/i, '')
          await ingestLocalPdfBytes(fileName, bytes, readRes.content)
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
  }, [ingestLocalPdfBytes])

  const handleFileInputChange = useCallback(
    (ev: React.ChangeEvent<HTMLInputElement>) => {
      const file = ev.target.files?.[0]
      ev.target.value = ''
      if (!file) return
      setImporting(true)
      setImportStatus(`正在导入 ${file.name}…`)
      void (async () => {
        try {
          const buf = new Uint8Array(await file.arrayBuffer())
          const title = file.name.replace(/\.pdf$/i, '') || '本地论文'
          await ingestLocalPdfBytes(title, buf)
        } catch (err) {
          showToast(`导入失败：${err instanceof Error ? err.message : String(err)}`, 'error')
        } finally {
          setImporting(false)
          setImportStatus(null)
        }
      })()
    },
    [ingestLocalPdfBytes, showToast],
  )

  const handleDeletePaper = useCallback(
    async (paperId: string) => {
      mutatePapers((prev) => prev.filter((p) => p.id !== paperId))
      await deletePaperAssets(paperId)
      if (activePaperId === paperId) {
        setActivePaperId(null)
      }
      showToast('已从书架移除', 'info')
    },
    [activePaperId, mutatePapers, showToast],
  )

  // Mount & drive PdfPaperViewer + RegionCaptureController whenever entering Reader Workspace
  useEffect(() => {
    if (!activePaperId || !pdfContainerRef.current) return
    const paper = papersRef.current.find((p) => p.id === activePaperId)
    if (!paper) return

    let canceled = false
    const container = pdfContainerRef.current

    const viewer = new PdfPaperViewer(container, {
      onPageCountChange: (count) => {
        if (canceled) return
        setNumPages(count)
        mutatePapers((prev) =>
          prev.map((p) => (p.id === paper.id && p.pageCount !== count ? { ...p, pageCount: count } : p)),
        )
      },
      onCurrentPageChange: (page) => {
        if (canceled) return
        setCurrentPage(page)
        setPageInput(String(page))
        mutatePapers((prev) =>
          prev.map((p) => (p.id === paper.id && p.lastPage !== page ? { ...p, lastPage: page } : p)),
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
        setQaOpen(true)
        const id = `sel-${Date.now().toString(36)}`
        setAttachments((prev) => [
          ...prev.filter((a) => a.kind !== 'selection'),
          {
            id,
            kind: 'selection',
            page: ctx.page,
            label: action === 'translate' ? `精译第 ${ctx.page} 页选区` : `第 ${ctx.page} 页选区`,
            text: ctx.text,
          },
        ])
        if (action === 'translate') {
          showToast('已将选中原文添加到右侧问答，可直接发送精译', 'info')
        }
      },
      onBlockAsk: (block: LayoutBlock, translatedText?: string) => {
        if (canceled) return
        setQaOpen(true)
        const isFormula = block.kind === 'formula'
        const id = `blk-${block.id}-${Date.now().toString(36)}`
        setAttachments((prev) => [
          ...prev.slice(-2),
          {
            id,
            kind: isFormula ? 'formula' : 'paragraph',
            page: block.page,
            label: isFormula ? `公式 (p.${block.page})` : `段落 (p.${block.page})`,
            text: block.text,
            translatedText,
          },
        ])
        showToast(
          isFormula ? `已附加第 ${block.page} 页公式到右侧问答` : `已附加第 ${block.page} 页段落到右侧问答`,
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
          setQaOpen(true)
          setAttachments((prev) => [
            ...prev.slice(-2),
            {
              id: sel.id,
              kind: 'semantic-box',
              page: sel.page,
              label: action === 'translate' ? `精译 · ${sel.summaryLabel}` : sel.summaryLabel,
              text: sel.structuredText,
              imageUrl: sel.figureImageUrl,
              savedPath: sel.figureSavedPath,
            },
          ])
          showToast(`已添加「${sel.summaryLabel}」到右侧问答`, 'success')
        },
        onToast: showToast,
      },
      interactionMode,
    )

    viewer.setInteractionMode(interactionMode)
    viewerRef.current = viewer
    snipRef.current = snipCtrl

    // Observe stage viewport width so Fit-Width zoom smoothly rescales ALL pages uniformly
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
        const count = await viewer.loadPaper(paper, bytes, mode)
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
      const editable = tag === 'INPUT' || tag === 'TEXTAREA' || (ev.target as HTMLElement | null)?.isContentEditable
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

  // Global drag-and-drop PDF anywhere in the window
  const handleDragEnter = (ev: React.DragEvent) => {
    ev.preventDefault()
    dragDepthRef.current += 1
    setDropActive(true)
  }
  const handleDragOver = (ev: React.DragEvent) => {
    ev.preventDefault()
  }
  const handleDragLeave = () => {
    dragDepthRef.current = Math.max(0, dragDepthRef.current - 1)
    if (dragDepthRef.current === 0) setDropActive(false)
  }
  const handleDrop = (ev: React.DragEvent) => {
    ev.preventDefault()
    dragDepthRef.current = 0
    setDropActive(false)
    const file = ev.dataTransfer?.files?.[0]
    if (!file) return
    if (!file.name.toLowerCase().endsWith('.pdf') && file.type !== 'application/pdf') {
      showToast('请拖入 PDF 格式的论文文件', 'error')
      return
    }
    setImporting(true)
    setImportStatus(`正在导入 ${file.name}…`)
    void (async () => {
      try {
        const buf = new Uint8Array(await file.arrayBuffer())
        const title = file.name.replace(/\.pdf$/i, '') || '本地论文'
        await ingestLocalPdfBytes(title, buf)
      } catch (err) {
        showToast(`导入失败：${err instanceof Error ? err.message : String(err)}`, 'error')
      } finally {
        setImporting(false)
        setImportStatus(null)
      }
    })()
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
        <BookshelfView
          papers={papers}
          importing={importing}
          importStatus={importStatus}
          embedded={embedded}
          onOpenPaper={(p) => {
            void openPaper(p)
          }}
          onImportArxiv={handleImportArxiv}
          onPickLocalPdf={() => {
            void handlePickLocalPdf()
          }}
          onDeletePaper={(id) => {
            void handleDeletePaper(id)
          }}
          onRetryMetadata={(p) => {
            void runAutoMetadata(p)
          }}
        />
      ) : (
        <>
          <header className="pr-topbar" {...(embedded ? {} : { 'data-dsh-drag': '' })}>
            <div className="pr-topbar-left" data-dsh-no-drag>
              <button
                type="button"
                className="pr-ghost-btn pr-back-btn"
                onClick={() => setActivePaperId(null)}
                title="返回论文书架"
              >
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10 3.5L5.5 8 10 12.5" />
                </svg>
                <span>书架</span>
              </button>
              <div className="pr-divider" />
              <div className="pr-doc-title-wrap">
                <span className="pr-doc-title" title={activePaper.title}>
                  {activePaper.zhTitle || activePaper.title}
                </span>
              </div>
            </div>

            <div className="pr-topbar-center" data-dsh-no-drag>
              <div className="pr-seg" role="tablist" aria-label="阅读模式">
                {(
                  [
                    ['original', '原文'],
                    ['side-by-side', '双栏对照'],
                    ['overlay', '原位译文'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={mode === key}
                    className={`pr-seg-btn${mode === key ? ' is-active' : ''}`}
                    onClick={() => handleModeChange(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="pr-divider" />

              <div className="pr-nav-group">
                <button
                  type="button"
                  className="pr-icon-btn pr-icon-sm"
                  aria-label="上一页"
                  title="上一页"
                  onClick={() => {
                    snipRef.current?.clearSelection()
                    viewerRef.current?.scrollToPage(currentPage - 1, true)
                  }}
                >
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M10 3.5L5.5 8 10 12.5" /></svg>
                </button>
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
                <button
                  type="button"
                  className="pr-icon-btn pr-icon-sm"
                  aria-label="下一页"
                  title="下一页"
                  onClick={() => {
                    snipRef.current?.clearSelection()
                    viewerRef.current?.scrollToPage(currentPage + 1, true)
                  }}
                >
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3.5L10.5 8 6 12.5" /></svg>
                </button>
              </div>

              <div className="pr-divider" />

              <div className="pr-zoom-group">
                <button
                  type="button"
                  className="pr-icon-btn pr-icon-sm"
                  aria-label="全局缩小"
                  title="全局缩小 (⌘-)"
                  onClick={() => {
                    snipRef.current?.clearSelection()
                    viewerRef.current?.setScale(scale - 0.12)
                  }}
                >
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M3.5 8h9" /></svg>
                </button>
                <span className="pr-zoom-readout dsh-num" title="当前全局缩放比例">
                  {Math.round(scale * 100)}%
                </span>
                <button
                  type="button"
                  className="pr-icon-btn pr-icon-sm"
                  aria-label="全局放大"
                  title="全局放大 (⌘+)"
                  onClick={() => {
                    snipRef.current?.clearSelection()
                    viewerRef.current?.setScale(scale + 0.12)
                  }}
                >
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M8 3.5v9M3.5 8h9" /></svg>
                </button>
                <button
                  type="button"
                  className={`pr-fit-btn${zoomMode === 'fit-width' ? ' is-active' : ''}`}
                  title="全局适应页宽 (⌘0)"
                  onClick={() => {
                    snipRef.current?.clearSelection()
                    viewerRef.current?.fitWidth()
                  }}
                >
                  适应页宽
                </button>
              </div>
            </div>

            <div className="pr-topbar-right" data-dsh-no-drag>
              {mode !== 'original' &&
                (translatingStats.active > 0 || translatingStats.queued > 0 ? (
                  <button
                    type="button"
                    className="pr-concurrent-pill dsh-num"
                    title={
                      translatingStats.queued > 0
                        ? `正在并发翻译 ${translatingStats.active} 页，队列中等待 ${translatingStats.queued} 页；点击将全文剩余页面也加入并发队列`
                        : `正在并发翻译 ${translatingStats.active} 页；点击将全文剩余页面也加入并发队列`
                    }
                    onClick={() => {
                      const added = viewerRef.current?.translateAllRemainingPages() ?? 0
                      if (added > 0) {
                        showToast(`已将全文其余 ${added} 页加入并发翻译队列`, 'info')
                      } else {
                        showToast('全文未译页面均已在并发队列中', 'info')
                      }
                    }}
                  >
                    <span className="pr-dot-pulse" />
                    <span>
                      {translatingStats.active > 0
                        ? `并发翻译 ${translatingStats.active} 页`
                        : `等待翻译 ${translatingStats.queued} 页`}
                    </span>
                  </button>
                ) : (
                  numPages > 0 &&
                  (activePaper.translatedPages?.length ?? 0) < numPages && (
                    <button
                      type="button"
                      className="pr-ghost-btn pr-translate-all-btn"
                      title="使用并发队列并行翻译全文所有未译页面"
                      onClick={() => {
                        const added = viewerRef.current?.translateAllRemainingPages() ?? 0
                        if (added > 0) {
                          showToast(`已启动并发翻译剩余 ${added} 页…`, 'info')
                        } else {
                          showToast('全文所有页面均已翻译完成', 'success')
                        }
                      }}
                    >
                      <span>并发译全文</span>
                    </button>
                  )
                ))}
              <div className="pr-seg pr-seg-interact" role="tablist" aria-label="交互模式">
                <button
                  type="button"
                  role="tab"
                  aria-selected={interactionMode === 'box'}
                  className={`pr-seg-btn${interactionMode === 'box' ? ' is-active' : ''}`}
                  title="默认模式：在左侧原文或右侧译文页直接拖拽框选段落/公式/表格/图表 (快捷键 S 切换)"
                  onClick={() => setInteractionMode('box')}
                >
                  框选
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={interactionMode === 'select'}
                  className={`pr-seg-btn${interactionMode === 'select' ? ' is-active' : ''}`}
                  title="文本选择模式：自由划词复制或精译选区 (快捷键 S 切换)"
                  onClick={() => setInteractionMode('select')}
                >
                  选择
                </button>
              </div>
              <button
                type="button"
                className="pr-ghost-btn"
                title="使用纯 API 辅助模型翻译当前页"
                onClick={() => {
                  if (mode === 'original') {
                    handleModeChange('side-by-side')
                  }
                  viewerRef.current?.translatePage(currentPage, true)
                  showToast(`开始纯 API 翻译第 ${currentPage} 页…`, 'info')
                }}
              >
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 4h6.5M5.75 2.5V4M7.5 4c-.5 2.5-2.1 4.6-4.5 6M4.2 6.2c.9 1.2 2.1 2.3 3.4 3.1M8.5 13.5l2.5-6.5 2.5 6.5M9.4 11.4h3.2" />
                </svg>
                <span>译此页</span>
              </button>
              <button
                type="button"
                className={`pr-icon-btn${qaOpen ? ' is-active' : ''}`}
                title="展开 / 收起可视化问答面板"
                aria-label="展开或收起问答面板"
                onClick={handleToggleQa}
              >
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2.5" width="12" height="11" rx="2" />
                  <path d="M10.25 2.5v11" />
                </svg>
              </button>
            </div>
          </header>

          <div className="pr-workspace">
            <main className="pr-stage-wrap" id="pr-stage-wrap">
              <div className="pr-stage-scroll" ref={stageScrollRef}>
                <div className="pr-pdf-container" ref={pdfContainerRef} />
              </div>
            </main>

            <ResizablePanel
              side="right"
              defaultWidth={400}
              minWidth={300}
              maxWidth={700}
              storageKey="pr-qa-width"
              collapsed={!qaOpen}
              handleLabel="拖拽调整可视化问答面板宽度（双击重置）"
              onResizeEnd={() => {
                snipRef.current?.clearSelection()
                viewerRef.current?.handleContainerResize()
              }}
              className="pr-qa-aside"
            >
              <VisualQaSidebar
                paper={activePaper}
                currentPage={currentPage}
                attachments={attachments}
                onRemoveAttachment={(id) =>
                  setAttachments((prev) => prev.filter((a) => a.id !== id))
                }
                onClearAttachments={() => setAttachments([])}
                getPageText={(p) => viewerRef.current?.getPagePlainText(p) ?? Promise.resolve('')}
                getOutlineContext={() =>
                  viewerRef.current?.getDocumentOutlineContext(4) ?? Promise.resolve('')
                }
                onJumpToPage={(p) => {
                  snipRef.current?.clearSelection()
                  viewerRef.current?.scrollToPage(p, true)
                }}
                onToast={showToast}
              />
            </ResizablePanel>
          </div>
        </>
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
