/**
 * Inline PDF.js Canvas Page Renderer (`InlinePdfPreview.tsx`) for 随记 (`knowledge-studio`).
 *
 * Replaces `<iframe src="...pdf">` (which renders blank inside Electron embedded WebViews
 * under strict CSP / disabled Chromium PDF plugin) with a real, HiDPI PDF.js `<canvas>`
 * renderer honoring Obsidian `#page=N` syntax with clean `上一页 / 第 N / M 页 / 下一页` controls.
 */
import React, { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface PdfViewportLike {
  width: number
  height: number
}

interface PdfPageLike {
  getViewport: (opts: { scale: number }) => PdfViewportLike
  render: (opts: {
    canvasContext: CanvasRenderingContext2D
    viewport: PdfViewportLike
    transform?: number[]
  }) => { promise: Promise<void>; cancel?: () => void }
}

interface PdfDocumentLike {
  numPages: number
  getPage: (pageNumber: number) => Promise<PdfPageLike>
  destroy?: () => Promise<void> | void
}

interface PdfJsLibLike {
  GlobalWorkerOptions: { workerSrc: string }
  getDocument: (src: Record<string, unknown>) => { promise: Promise<PdfDocumentLike>; destroy?: () => void }
}

let pdfJsPromise: Promise<PdfJsLibLike> | null = null

async function loadPdfJs(): Promise<PdfJsLibLike> {
  if (pdfJsPromise) return pdfJsPromise
  pdfJsPromise = (async () => {
    const modUrl = new URL('./vendor/pdf.min.mjs', window.location.href).href
    const workerUrl = new URL('./vendor/pdf.worker.min.mjs', window.location.href).href
    // Dynamic runtime import bypassing esbuild static bundling
    const dynamicImport = new Function('u', 'return import(u)') as (u: string) => Promise<PdfJsLibLike>
    const lib = await dynamicImport(modUrl)
    if (lib?.GlobalWorkerOptions) {
      lib.GlobalWorkerOptions.workerSrc = workerUrl
    }
    return lib
  })().catch((err) => {
    pdfJsPromise = null
    throw err
  })
  return pdfJsPromise
}

export interface InlinePdfPreviewProps {
  url: string
  absPath?: string
  initialPage?: number
  title?: string
}

export function InlinePdfPreview({
  url,
  absPath,
  initialPage = 1,
  title = 'PDF 预览',
}: InlinePdfPreviewProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const docRef = useRef<PdfDocumentLike | null>(null)
  const renderTaskRef = useRef<{ cancel?: () => void } | null>(null)

  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [errorMsg, setErrorMsg] = useState('')
  const [numPages, setNumPages] = useState(0)
  const [pageNum, setPageNum] = useState(() => Math.max(1, Math.floor(initialPage || 1)))

  useEffect(() => {
    setPageNum(Math.max(1, Math.floor(initialPage || 1)))
  }, [initialPage, url])

  // Load PDF document via Bridge URL (or base64 readFile fallback)
  useEffect(() => {
    let cancelled = false
    setStatus('loading')
    setErrorMsg('')
    setNumPages(0)

    const prevDoc = docRef.current
    docRef.current = null
    if (prevDoc?.destroy) {
      void Promise.resolve(prevDoc.destroy()).catch(() => {})
    }

    const loadDoc = async () => {
      try {
        const pdfjs = await loadPdfJs()
        let pdfDoc: PdfDocumentLike | null = null

        // 1. Primary: fetch bytes via Bridge URL (fast, Range-friendly)
        try {
          const resp = await fetch(url)
          if (resp.ok) {
            const buf = new Uint8Array(await resp.arrayBuffer())
            if (buf.byteLength > 0) {
              pdfDoc = await pdfjs.getDocument({ data: buf }).promise
            }
          }
        } catch {
          // fall through to readFile fallback
        }

        // 2. Fallback: read local file via DSHApp.system.readFile(base64)
        if (!pdfDoc && absPath && window.DSHApp?.system?.readFile) {
          const res = await window.DSHApp.system.readFile({
            path: absPath,
            encoding: 'base64',
            maxBytes: 40 * 1024 * 1024,
          })
          if (res?.ok && typeof res.content === 'string' && res.content.length > 0) {
            const bytes = window.DSHApp.base64ToBytes
              ? window.DSHApp.base64ToBytes(res.content)
              : Uint8Array.from(atob(res.content), (c) => c.charCodeAt(0))
            pdfDoc = await pdfjs.getDocument({ data: bytes }).promise
          }
        }

        if (cancelled) {
          if (pdfDoc?.destroy) void Promise.resolve(pdfDoc.destroy()).catch(() => {})
          return
        }
        if (!pdfDoc) {
          throw new Error('无法读取 PDF 文件内容')
        }
        docRef.current = pdfDoc
        setNumPages(pdfDoc.numPages || 1)
        setPageNum((cur) => Math.max(1, Math.min(pdfDoc!.numPages || 1, cur)))
        setStatus('ready')
      } catch (err) {
        if (!cancelled) {
          setErrorMsg(err instanceof Error ? err.message : 'PDF 渲染失败')
          setStatus('error')
        }
      }
    }

    void loadDoc()

    return () => {
      cancelled = true
      if (renderTaskRef.current?.cancel) {
        try {
          renderTaskRef.current.cancel()
        } catch {
          // ignore
        }
      }
      const d = docRef.current
      docRef.current = null
      if (d?.destroy) {
        void Promise.resolve(d.destroy()).catch(() => {})
      }
    }
  }, [url, absPath])

  // Render active page to HiDPI <canvas>
  useEffect(() => {
    if (status !== 'ready' || !docRef.current || !canvasRef.current) return
    let cancelled = false

    const renderPage = async () => {
      const doc = docRef.current
      const canvas = canvasRef.current
      if (!doc || !canvas) return

      if (renderTaskRef.current?.cancel) {
        try {
          renderTaskRef.current.cancel()
        } catch {
          // ignore
        }
      }

      try {
        const safePage = Math.max(1, Math.min(doc.numPages || 1, pageNum))
        const page = await doc.getPage(safePage)
        if (cancelled) return

        const containerW = Math.max(280, Math.min(720, (wrapRef.current?.clientWidth || 620) - 24))
        const baseViewport = page.getViewport({ scale: 1 })
        const fitScale = Math.min(1.6, containerW / Math.max(1, baseViewport.width))
        const viewport = page.getViewport({ scale: fitScale })
        const dpr = Math.min(2, window.devicePixelRatio || 1)

        canvas.width = Math.floor(viewport.width * dpr)
        canvas.height = Math.floor(viewport.height * dpr)
        canvas.style.width = `${Math.floor(viewport.width)}px`
        canvas.style.height = `${Math.floor(viewport.height)}px`

        const ctx = canvas.getContext('2d')
        if (!ctx) return
        ctx.setTransform(1, 0, 0, 1, 0, 0)
        ctx.clearRect(0, 0, canvas.width, canvas.height)

        const task = page.render({
          canvasContext: ctx,
          viewport,
          ...(dpr !== 1 ? { transform: [dpr, 0, 0, dpr, 0, 0] } : {}),
        })
        renderTaskRef.current = task
        await task.promise
      } catch (err) {
        const name = err && typeof err === 'object' ? (err as { name?: string }).name : ''
        if (!cancelled && name !== 'RenderingCancelledException') {
          setErrorMsg(err instanceof Error ? err.message : '页面渲染失败')
          setStatus('error')
        }
      }
    }

    void renderPage()
    return () => {
      cancelled = true
    }
  }, [status, pageNum, numPages])

  return (
    <div ref={wrapRef} className="sj-tt-pdf-viewer" aria-label={title}>
      {status === 'loading' ? (
        <div className="sj-tt-media-loading">
          <span className="sj-spinner" />
          <span>正在渲染 PDF 页面…</span>
        </div>
      ) : status === 'error' ? (
        <div className="sj-tt-media-fallback">
          {errorMsg || '无法内嵌渲染该 PDF'}，可点击右上角外部打开原件。
        </div>
      ) : (
        <>
          <div className="sj-tt-pdf-stage">
            <canvas ref={canvasRef} className="sj-tt-pdf-canvas" />
          </div>
          {numPages > 1 && (
            <div className="sj-tt-pdf-pager" role="navigation" aria-label="PDF 翻页">
              <button
                type="button"
                className="sj-tt-media-btn"
                disabled={pageNum <= 1}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => setPageNum((p) => Math.max(1, p - 1))}
              >
                <ChevronLeft size={13} strokeWidth={1.8} />
                <span>上一页</span>
              </button>
              <span className="sj-tt-pdf-page-ind dui-num">
                第 {pageNum} / {numPages} 页
              </span>
              <button
                type="button"
                className="sj-tt-media-btn"
                disabled={pageNum >= numPages}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => setPageNum((p) => Math.min(numPages, p + 1))}
              >
                <span>下一页</span>
                <ChevronRight size={13} strokeWidth={1.8} />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
