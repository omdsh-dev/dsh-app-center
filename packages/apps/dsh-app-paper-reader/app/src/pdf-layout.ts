/**
 * Offline PDF.js Layout-Preserving Renderer & 100% Pure-API Translation Engine (v2).
 *
 * Key upgrades in v2:
 *   - 100% STRICT Pure Direct LLM API (`translatePageBlocksPureLlm` -> `DSHApp.llm.complete({ role: 'auxiliary' })`).
 *     ZERO DSH sessions created; ZERO `DSHApp.agent` fallbacks!
 *   - Global Uniform Document Zoom defaulting to `fit-width` across the FULL stage width
 *     (no 860px cap!). Zooming rescales ALL page slots uniformly with instant CSS scaling
 *     followed by crisp HiDPI re-rendering of the visible window.
 *   - Full-column-width translated blocks (`block.columnWidth`) + `word-break: normal` so
 *     normal 1-line sentences NEVER wrap prematurely into 2 lines!
 *   - Formula KaTeX rendering (`renderTranslatedBlockHtml`) with condition-word translation
 *     and clean HiDPI cropped original-equation image fallback only if KaTeX fails or graphical.
 *   - Clickable formulas & paragraphs (`推导/追问`) to attach directly as context chips in Visual Q&A.
 */
import {
  analyzePageLayout,
  applyVlmLayoutRefinement,
  CURRENT_LAYOUT_VERSION,
  resolveOverlayPositions,
  resolveVerticalOverlaps,
  shouldUseVlmLayoutAssist,
  type VerticalFlowItem,
} from './layout-engine.ts'
import {
  loadOcrCache,
  loadTranslationStore,
  resolvePaperPdfFilePath,
  saveOcrCache,
  saveTranslationStore,
} from './library.ts'
import {
  assessPdfTextQuality,
  buildLayoutFromOcrText,
  isDocumentLikelyScanned,
  isOcrApiAvailable,
  recognizeDocumentWithOcr,
  recognizePageWithOcr,
} from './ocr.ts'
import {
  extractPageGraphics,
  extractRawTextItemsFromPdf,
  type PdfOperatorListLike,
  type PdfOpsLike,
} from './pdf-graphics.ts'
import {
  computeUniformScale,
  escapeHtml,
  getVlmCapabilityState,
  refinePageLayoutWithVlmDetailed,
  renderTranslatedBlockHtml,
  sanitizeFormulaConditionNote,
  translatePageBlocksPureLlm,
} from './pure-llm.ts'
import type {
  InteractionMode,
  LayoutBlock,
  NonTextRegion,
  PageGraphicsData,
  PageLayout,
  PageTranslateStatus,
  PaperOcrCacheStore,
  PaperRecord,
  PaperTranslationStore,
  ReadingMode,
  SelectionPopoverAction,
  TargetLanguageCode,
  TextSelectionContext,
  VlmLayoutRefinement,
  ZoomMode,
} from './types.ts'

/* ---------------- Minimal PDF.js Runtime Interfaces ---------------- */
interface PdfViewport {
  width: number
  height: number
  scale: number
  transform: number[]
}

interface PdfTextContentItem {
  str?: string
  dir?: string
  width?: number
  height?: number
  transform?: number[]
  fontName?: string
  hasEOL?: boolean
}

interface PdfPageProxy {
  pageNumber: number
  getViewport(params: { scale: number }): PdfViewport
  render(params: {
    canvasContext: CanvasRenderingContext2D
    viewport: PdfViewport
    transform?: number[]
  }): { promise: Promise<void>; cancel(): void }
  getTextContent(): Promise<{ items: PdfTextContentItem[] }>
  getOperatorList(): Promise<PdfOperatorListLike>
}

interface PdfDocumentProxy {
  numPages: number
  getPage(pageNum: number): Promise<PdfPageProxy>
  destroy(): Promise<void>
}

interface PdfJsModule {
  GlobalWorkerOptions: { workerSrc: string }
  OPS: PdfOpsLike
  Util: {
    transform(m1: number[], m2: number[]): number[]
  }
  getDocument(src: { data: Uint8Array; useSystemFonts?: boolean; isEvalSupported?: boolean }): {
    promise: Promise<PdfDocumentProxy>
  }
}

let pdfjsPromise: Promise<PdfJsModule> | null = null

async function loadPdfJs(): Promise<PdfJsModule> {
  if (!pdfjsPromise) {
    pdfjsPromise = (async () => {
      const moduleUrlObj = new URL('./vendor/pdf.min.mjs', window.location.href)
      const workerUrlObj = new URL('./vendor/pdf.worker.min.mjs', window.location.href)
      try {
        const curParams = new URLSearchParams(window.location.search)
        const tok = curParams.get('token')
        if (tok) {
          moduleUrlObj.searchParams.set('token', tok)
          workerUrlObj.searchParams.set('token', tok)
        }
      } catch {
        // ignore
      }
      const importer = new Function('u', 'return import(u)') as (u: string) => Promise<PdfJsModule>
      const mod = await importer(moduleUrlObj.href)
      mod.GlobalWorkerOptions.workerSrc = workerUrlObj.href
      return mod
    })()
  }
  return pdfjsPromise
}

/**
 * Extracts raw text & page count from the first N pages of a PDF using offline PDF.js,
 * automatically falling back to a single document-level DeepSeek Official OCR call
 * (`DSHApp.ocr.recognize`) when the PDF is scanned/garbled (and caching all OCR pages on disk!).
 */
export async function extractFirstPagesText(
  pdfBytes: Uint8Array,
  maxPages = 2,
  opts?: { paperId?: string; pdfFilePath?: string | null },
): Promise<{ pageCount: number; text: string }> {
  const pdfjs = await loadPdfJs()
  const dataCopy = new Uint8Array(pdfBytes.byteLength)
  dataCopy.set(pdfBytes)
  const doc = await pdfjs.getDocument({
    data: dataCopy,
    useSystemFonts: true,
    isEvalSupported: false,
  }).promise

  try {
    const pageCount = doc.numPages
    const limit = Math.min(pageCount, Math.max(1, maxPages))
    const parts: string[] = []
    const assessments = []

    for (let p = 1; p <= limit; p += 1) {
      const page = await doc.getPage(p)
      const vp = page.getViewport({ scale: 1.0 })
      const tc = await page.getTextContent()
      const rawItems = extractRawTextItemsFromPdf(pdfjs, vp, tc.items)
      let graphics: PageGraphicsData | undefined
      try {
        if (pdfjs.OPS && typeof page.getOperatorList === 'function') {
          graphics = await extractPageGraphics(pdfjs, page, vp, p)
        }
      } catch {
        // gracefully degrade when operator list is unavailable
      }
      const layout = analyzePageLayout(rawItems, vp.width, vp.height, p, graphics)
      assessments.push(assessPdfTextQuality(rawItems, layout, graphics))
      const joined = layout.blocks.map((b) => b.text).join('\n')
      if (joined) parts.push(`--- Page ${p} ---\n${joined}`)
    }

    if (isDocumentLikelyScanned(assessments)) {
      const cacheKey = opts?.paperId || `anon-${pdfBytes.byteLength}`
      const existingCache = opts?.paperId ? await loadOcrCache(opts.paperId) : null
      const ocrParts: string[] = []

      if (existingCache && Object.keys(existingCache.pages).length > 0) {
        for (let p = 1; p <= limit; p += 1) {
          const cachedText = existingCache.pages[p]?.text
          if (cachedText) ocrParts.push(`--- Page ${p} ---\n${cachedText}`)
        }
      }

      if (ocrParts.length === 0 && isOcrApiAvailable()) {
        const recognized = await recognizeDocumentWithOcr({
          paperId: cacheKey,
          filePath: opts?.pdfFilePath ?? null,
          pdfBytes,
        })
        if (recognized && recognized.size > 0) {
          if (existingCache) {
            const nowIso = new Date().toISOString()
            existingCache.documentScanned = true
            existingCache.documentRecognizedAt = nowIso
            for (const [pNum, entry] of recognized.entries()) {
              existingCache.pages[pNum] = {
                page: pNum,
                text: entry.text,
                source: 'document',
                purpose: 'rich_layout_recognition',
                recognizedAt: nowIso,
                ...(entry.finishReason ? { finishReason: entry.finishReason } : {}),
              }
            }
            await saveOcrCache(existingCache)
          }
          for (let p = 1; p <= limit; p += 1) {
            const text = recognized.get(p)?.text
            if (text) ocrParts.push(`--- Page ${p} ---\n${text}`)
          }
        }
      }

      if (ocrParts.length > 0) {
        return { pageCount, text: ocrParts.join('\n\n') }
      }
    }

    return { pageCount, text: parts.join('\n\n') }
  } finally {
    try {
      await doc.destroy()
    } catch {
      // ignore
    }
  }
}

export interface PdfViewerCallbacks {
  onPageCountChange?: (numPages: number) => void
  onCurrentPageChange?: (page: number) => void
  onScaleChange?: (scale: number, zoomMode: ZoomMode) => void
  onTranslateStatusChange?: (page: number, status: PageTranslateStatus) => void
  onTranslatedPagesChange?: (translatedPages: number[]) => void
  onTranslatingCountChange?: (activeCount: number, queuedCount: number) => void
  onSelectionAction?: (action: SelectionPopoverAction, ctx: TextSelectionContext) => void
  onBlockAsk?: (block: LayoutBlock, translatedText?: string) => void
  onToast?: (msg: string, tone?: 'info' | 'success' | 'error') => void
}

interface RenderedPageSlot {
  page: number
  rowEl: HTMLDivElement
  renderedScale: number
  renderedMode: ReadingMode | null
  renderedTranslationVersion: number
  rendering: boolean
  renderNonce: number
  renderTask: { promise: Promise<void>; cancel(): void } | null
  canvas: HTMLCanvasElement | null
}

function regionHasVisualInk(
  canvas: HTMLCanvasElement,
  region: NonTextRegion,
  scale: number,
  dpr: number,
): boolean {
  const sx = Math.max(0, Math.floor(region.x * scale * dpr))
  const sy = Math.max(0, Math.floor(region.y * scale * dpr))
  const sw = Math.min(canvas.width - sx, Math.floor(region.width * scale * dpr))
  const sh = Math.min(canvas.height - sy, Math.floor(region.height * scale * dpr))
  if (sw < 12 || sh < 12) return false

  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) return false

  let data: Uint8ClampedArray
  try {
    data = ctx.getImageData(sx, sy, sw, sh).data
  } catch {
    return false
  }

  // Ignore 3px border bleed around whitespace-gap fallback crops and sample denser (64x64)
  const borderX = Math.min(Math.round(3 * dpr), Math.floor(sw / 8))
  const borderY = Math.min(Math.round(3 * dpr), Math.floor(sh / 8))
  const innerW = Math.max(1, sw - borderX * 2)
  const innerH = Math.max(1, sh - borderY * 2)
  const stepX = Math.max(1, Math.floor(innerW / 64))
  const stepY = Math.max(1, Math.floor(innerH / 64))
  let nonWhite = 0
  let total = 0

  for (let y = borderY; y < sh - borderY; y += stepY) {
    for (let x = borderX; x < sw - borderX; x += stepX) {
      const idx = (y * sw + x) * 4
      const r = data[idx]
      const g = data[idx + 1]
      const b = data[idx + 2]
      const a = data[idx + 3]
      total += 1
      if (a > 20 && (r < 245 || g < 245 || b < 245)) {
        nonWhite += 1
      }
    }
  }

  const ratio = nonWhite / Math.max(1, total)
  return ratio >= 0.004 && nonWhite >= 3
}

function cropCanvasRegionDataUrl(
  canvas: HTMLCanvasElement,
  region: NonTextRegion,
  scale: number,
  dpr: number,
): string | null {
  const sx = Math.max(0, Math.floor(region.x * scale * dpr))
  const sy = Math.max(0, Math.floor(region.y * scale * dpr))
  const sw = Math.min(canvas.width - sx, Math.max(1, Math.ceil(region.width * scale * dpr)))
  const sh = Math.min(canvas.height - sy, Math.max(1, Math.ceil(region.height * scale * dpr)))
  if (sw <= 2 || sh <= 2) return null

  const tmp = document.createElement('canvas')
  tmp.width = sw
  tmp.height = sh
  const ctx = tmp.getContext('2d')
  if (!ctx) return null
  ctx.drawImage(canvas, sx, sy, sw, sh, 0, 0, sw, sh)
  return tmp.toDataURL('image/png')
}

function encodeCanvasForVlmJpeg(sourceCanvas: HTMLCanvasElement, maxDim = 1024, quality = 0.78): string | null {
  const srcW = sourceCanvas.width
  const srcH = sourceCanvas.height
  if (srcW <= 4 || srcH <= 4) return null
  const longest = Math.max(srcW, srcH)
  const ratio = longest > maxDim ? maxDim / longest : 1
  const outW = Math.max(1, Math.round(srcW * ratio))
  const outH = Math.max(1, Math.round(srcH * ratio))

  const tmp = document.createElement('canvas')
  tmp.width = outW
  tmp.height = outH
  const ctx = tmp.getContext('2d')
  if (!ctx) return null
  ctx.fillStyle = '#FFFFFF'
  ctx.fillRect(0, 0, outW, outH)
  ctx.drawImage(sourceCanvas, 0, 0, srcW, srcH, 0, 0, outW, outH)
  return tmp.toDataURL('image/jpeg', quality)
}

/**
 * Computes comfortable Chinese font size against the block's TRUE render width (minus horizontal padding)
 * so paragraphs stay crisp, balanced, and avoid vertical drift.
 */
function fitTranslatedFontSize(
  block: LayoutBlock,
  translatedText: string,
  renderWidthPx: number,
  scale: number,
  surfaceKind: 'side-by-side' | 'overlay' = 'side-by-side',
): number {
  const basePx = block.fontSize * scale
  const horizPad = block.boxed ? 20 : 8
  const boxW = Math.max(44, renderWidthPx - horizPad)
  const boxH = Math.max(16, block.height * scale)

  if (block.kind === 'title') {
    return Math.max(14, Math.min(basePx * 0.94, 28))
  }
  if (block.kind === 'heading') {
    return Math.max(11.5, Math.min(basePx * 0.96, 20))
  }
  if (block.kind === 'formula') {
    return Math.max(10.5, Math.min(basePx * 0.95, 16))
  }

  // Strip LaTeX syntax noise when estimating visual width
  const plainForWidth = translatedText.replace(/\$\$?([^$]+)\$\$?/g, (_m, inner: string) =>
    inner.replace(/\\[a-zA-Z]+/g, 'x'),
  )
  let glyphUnits = 0
  for (let i = 0; i < plainForWidth.length; i += 1) {
    glyphUnits += plainForWidth.charCodeAt(i) > 127 ? 1.0 : 0.54
  }
  glyphUnits = Math.max(4, glyphUnits)

  let fontPx = Math.min(basePx * 0.98, 16)
  const minPx =
    surfaceKind === 'overlay'
      ? Math.max(8, basePx * 0.66)
      : Math.max(8.5, basePx * 0.68)
  const lineRatio = surfaceKind === 'overlay' ? 1.34 : 1.36
  const heightAllowance = surfaceKind === 'overlay' ? 0.96 : 1.02

  // If the original block was a single line, prioritize keeping it on 1 clean line when possible
  const targetH =
    block.lineCount === 1
      ? Math.max(boxH * heightAllowance, fontPx * lineRatio)
      : boxH * heightAllowance

  for (let iter = 0; iter < 10; iter += 1) {
    const charsPerLine = Math.max(4, Math.floor(boxW / Math.max(6, fontPx * 1.0)))
    const estLines = Math.ceil(glyphUnits / charsPerLine)
    const estHeight = estLines * fontPx * lineRatio
    if (estHeight <= targetH || fontPx <= minPx) {
      break
    }
    fontPx = Math.max(minPx, fontPx * 0.92)
  }

  return Math.round(fontPx * 10) / 10
}

export class PdfPaperViewer {
  private readonly containerEl: HTMLElement
  private readonly callbacks: PdfViewerCallbacks

  private pdfDoc: PdfDocumentProxy | null = null
  private currentPaper: PaperRecord | null = null
  private mode: ReadingMode = 'side-by-side'
  private interactionMode: InteractionMode = 'box'
  private zoomMode: ZoomMode = 'fit-width'
  private scale = 1.0
  private currentPage = 1
  private numPages = 0

  private defaultPageDim = { width: 612, height: 792 }
  private pageDims = new Map<number, { width: number; height: number }>()
  private slots = new Map<number, RenderedPageSlot>()
  private layouts = new Map<number, PageLayout>()
  private layoutInFlight = new Map<number, Promise<PageLayout | null>>()
  private pageGraphics = new Map<number, PageGraphicsData>()
  private pageVlmRefinements = new Map<number, VlmLayoutRefinement>()
  private vlmRefinedPages = new Set<number>()
  private vlmAttemptedPages = new Set<number>()
  private vlmActivePages = new Set<number>()
  private vlmModelByPage = new Map<number, string>()
  private ocrCache: PaperOcrCacheStore | null = null
  private ocrActivePages = new Set<number>()
  private ocrEnhancedPages = new Set<number>()
  private documentScanned = false
  private documentOcrAttempted = false
  private documentOcrPromise: Promise<boolean> | null = null
  private currentPdfBytes: Uint8Array | null = null
  private ocrSaveChainPromise: Promise<void> = Promise.resolve()
  private ocrSavePending = false
  private translationStore: PaperTranslationStore | null = null
  private translationVersions = new Map<number, number>()
  private pageStatuses = new Map<number, PageTranslateStatus>()
  private pageErrors = new Map<number, string>()
  private translateQueue: number[] = []
  private manualBulkPages = new Set<number>()
  private scrollTranslateTimer: ReturnType<typeof setTimeout> | null = null
  private inFlightPages = new Set<number>()
  private bridgeMaxConcurrency = 20
  private configuredTranslateConcurrency: number | null = null
  private targetLanguage: TargetLanguageCode = 'zh-CN'
  private concurrencySynced = false
  private concurrencySyncPromise: Promise<void> | null = null
  private translateGeneration = 0
  private saveChainPromise: Promise<void> = Promise.resolve()
  private savePending = false
  private zoomRenderTimer: ReturnType<typeof setTimeout> | null = null
  private pendingErrorToastPages = new Set<number>()
  private pendingErrorToastMsg = ''
  private errorToastTimer: ReturnType<typeof setTimeout> | null = null
  private lastErrorToastAt = 0
  private lastErrorToastKey = ''

  private observer: IntersectionObserver | null = null
  private scrollRafId: number | null = null
  private scrollHostEl: HTMLElement | null = null
  private activeHoverBlockId: string | null = null
  private selectionPopoverEl: HTMLDivElement | null = null
  private currentSelectionCtx: TextSelectionContext | null = null
  private altPeekActive = false

  private readonly onDocSelectionChange: () => void
  private readonly onViewportScroll: () => void
  private readonly onKeyDown: (ev: KeyboardEvent) => void
  private readonly onKeyUp: (ev: KeyboardEvent) => void
  private readonly onWindowBlur: () => void

  constructor(containerEl: HTMLElement, callbacks: PdfViewerCallbacks) {
    this.containerEl = containerEl
    this.callbacks = callbacks

    this.containerEl.addEventListener('pointerover', (ev) => {
      const el = (ev.target as HTMLElement | null)?.closest<HTMLElement>('[data-block-id]')
      if (!el) return
      const id = el.dataset.blockId || null
      if (id !== this.activeHoverBlockId) this.setHighlightedBlock(id)
    })
    this.containerEl.addEventListener('pointerout', (ev) => {
      const from = (ev.target as HTMLElement | null)?.closest<HTMLElement>('[data-block-id]')
      const to = (ev.relatedTarget as HTMLElement | null)?.closest<HTMLElement>('[data-block-id]')
      if (from && (!to || to.dataset.blockId !== from.dataset.blockId)) {
        this.setHighlightedBlock(null)
      }
    })
    this.containerEl.addEventListener('click', (ev) => {
      const target = ev.target as HTMLElement | null
      const actionBtn = target?.closest<HTMLButtonElement>('button[data-page-action]')
      if (actionBtn) {
        const page = Number(actionBtn.dataset.page || '0')
        const action = actionBtn.dataset.pageAction
        if (page > 0 && action === 'retranslate') {
          this.translatePage(page, true)
        }
        return
      }
      const askBlockBtn = target?.closest<HTMLButtonElement>('button[data-ask-block-id]')
      if (askBlockBtn) {
        ev.stopPropagation()
        const bid = askBlockBtn.dataset.askBlockId || ''
        const page = Number(askBlockBtn.dataset.page || '0')
        const layout = this.layouts.get(page)
        const block = layout?.blocks.find((b) => b.id === bid)
        if (block) {
          const translated = this.translationStore?.pages[page]?.blocks[bid]
          this.callbacks.onBlockAsk?.(block, translated)
        }
        return
      }
      // Clicking a display formula directly attaches it to Q&A for derivation/explanation
      const formulaBlock = target?.closest<HTMLElement>('.pr-kind-formula[data-block-id]')
      if (formulaBlock && (window.getSelection()?.isCollapsed ?? true)) {
        const bid = formulaBlock.dataset.blockId || ''
        const page = Number(formulaBlock.dataset.page || '0')
        const layout = this.layouts.get(page)
        const block = layout?.blocks.find((b) => b.id === bid)
        if (block) {
          const translated = this.translationStore?.pages[page]?.blocks[bid]
          this.callbacks.onBlockAsk?.(block, translated)
        }
      }
    })

    this.onDocSelectionChange = () => this.handleSelectionChange()
    document.addEventListener('mouseup', this.onDocSelectionChange)

    this.onViewportScroll = () => {
      if (this.scrollRafId !== null) return
      this.scrollRafId = requestAnimationFrame(() => {
        this.scrollRafId = null
        this.updateCurrentPageFromViewport()
      })
    }

    this.onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Alt' && this.mode === 'overlay' && !this.altPeekActive) {
        this.altPeekActive = true
        this.containerEl.classList.add('pr-alt-peek')
      }
    }
    this.onKeyUp = (ev: KeyboardEvent) => {
      if (ev.key === 'Alt' && this.altPeekActive) {
        this.altPeekActive = false
        this.containerEl.classList.remove('pr-alt-peek')
      }
    }
    this.onWindowBlur = () => {
      if (this.altPeekActive) {
        this.altPeekActive = false
        this.containerEl.classList.remove('pr-alt-peek')
      }
    }
    window.addEventListener('keydown', this.onKeyDown)
    window.addEventListener('keyup', this.onKeyUp)
    window.addEventListener('blur', this.onWindowBlur)
  }

  public getMode(): ReadingMode {
    return this.mode
  }

  public getZoomMode(): ZoomMode {
    return this.zoomMode
  }

  public getScale(): number {
    return this.scale
  }

  public getCurrentPage(): number {
    return this.currentPage
  }

  public getNumPages(): number {
    return this.numPages
  }

  public getPageLayout(page: number): PageLayout | undefined {
    return this.layouts.get(page)
  }

  public getPageTranslations(page: number): Record<string, string> {
    return this.translationStore?.pages[page]?.blocks ?? {}
  }

  public setInteractionMode(next: InteractionMode): void {
    this.interactionMode = next
    if (next !== 'select') {
      this.hideSelectionPopover()
    }
  }

  public setTargetLanguage(lang: TargetLanguageCode): void {
    this.targetLanguage = lang
  }

  public setTranslateConcurrency(limit: number): void {
    if (typeof limit === 'number' && Number.isFinite(limit) && limit >= 1) {
      this.configuredTranslateConcurrency = Math.max(1, Math.min(6, Math.round(limit)))
    } else {
      this.configuredTranslateConcurrency = null
    }
    if (this.translateQueue.length > 0 && this.inFlightPages.size < this.getEffectiveConcurrency()) {
      this.drainTranslationQueue()
    }
  }

  private getEffectiveConcurrency(): number {
    if (this.configuredTranslateConcurrency !== null) {
      return Math.max(1, Math.min(this.configuredTranslateConcurrency, this.bridgeMaxConcurrency))
    }
    return this.bridgeMaxConcurrency
  }

  public async getPagePlainText(page: number, opts?: { skipOcr?: boolean }): Promise<string> {
    const cached = this.layouts.get(page)
    if (cached) {
      if (cached.ocrSourced && cached.ocrText) return cached.ocrText
      const blockText = cached.blocks.map((b) => b.text).join('\n\n')
      if (cached.ocrText && cached.ocrText.length > blockText.length * 1.25) {
        return cached.ocrText
      }
      return blockText || cached.ocrText || ''
    }
    if (opts?.skipOcr) {
      const cachedOcr = this.ocrCache?.pages[page]?.text
      if (cachedOcr) return cachedOcr
      if (!this.pdfDoc || page < 1 || page > this.numPages) return ''
      try {
        const pdfPage = await this.pdfDoc.getPage(page)
        const textContent = await pdfPage.getTextContent()
        const raw = textContent.items
          .map((it) => (typeof it.str === 'string' ? it.str : ''))
          .join(' ')
          .replace(/\s+/g, ' ')
          .trim()
        return raw
      } catch {
        return ''
      }
    }
    const layout = await this.ensurePageLayout(page)
    if (!layout) return ''
    if (layout.ocrSourced && layout.ocrText) return layout.ocrText
    const blockText = layout.blocks.map((b) => b.text).join('\n\n')
    if (layout.ocrText && layout.ocrText.length > blockText.length * 1.25) {
      return layout.ocrText
    }
    return blockText || layout.ocrText || ''
  }

  public async getDocumentOutlineContext(maxPages = 4): Promise<string> {
    if (!this.pdfDoc) return ''
    const total = Math.min(this.numPages, maxPages)
    const parts: string[] = []
    for (let p = 1; p <= total; p += 1) {
      const text = await this.getPagePlainText(p, { skipOcr: true })
      if (text) {
        parts.push(`--- Page ${p} ---\n${text.slice(0, 2600)}`)
      }
    }
    return parts.join('\n\n')
  }

  public async loadPaper(paper: PaperRecord, pdfBytes: Uint8Array, initialMode?: ReadingMode): Promise<number> {
    this.translateGeneration += 1
    this.translateQueue = []
    this.manualBulkPages.clear()
    if (this.scrollTranslateTimer) {
      clearTimeout(this.scrollTranslateTimer)
      this.scrollTranslateTimer = null
    }
    this.inFlightPages.clear()
    this.pageVlmRefinements.clear()
    this.vlmAttemptedPages.clear()
    this.vlmActivePages.clear()
    this.vlmModelByPage.clear()
    this.ocrActivePages.clear()
    this.ocrEnhancedPages.clear()
    this.documentScanned = false
    this.documentOcrAttempted = false
    this.documentOcrPromise = null
    this.currentPdfBytes = pdfBytes
    this.clearErrorToastState()
    this.notifyTranslatingCount()
    this.hideSelectionPopover()

    if (this.observer) {
      this.observer.disconnect()
      this.observer = null
    }
    if (this.pdfDoc) {
      try {
        await this.pdfDoc.destroy()
      } catch {
        // ignore
      }
      this.pdfDoc = null
    }

    this.slots.clear()
    this.layouts.clear()
    this.layoutInFlight.clear()
    this.pageGraphics.clear()
    this.pageVlmRefinements.clear()
    this.vlmRefinedPages.clear()
    this.pageDims.clear()
    this.translationVersions.clear()
    this.pageStatuses.clear()
    this.pageErrors.clear()
    this.containerEl.innerHTML = ''
    this.currentPaper = paper
    if (initialMode) this.mode = initialMode
    this.zoomMode = 'fit-width'

    void this.syncMaxConcurrencyFromBridge(true)

    const pdfjs = await loadPdfJs()
    const dataCopy = new Uint8Array(pdfBytes.byteLength)
    dataCopy.set(pdfBytes)

    const doc = await pdfjs.getDocument({
      data: dataCopy,
      useSystemFonts: true,
      isEvalSupported: false,
    }).promise

    this.pdfDoc = doc
    this.numPages = doc.numPages
    this.currentPage = Math.max(1, Math.min(paper.lastPage || 1, doc.numPages))
    const [loadedTrans, loadedOcr] = await Promise.all([
      loadTranslationStore(paper.id),
      loadOcrCache(paper.id),
    ])
    this.translationStore = loadedTrans
    this.ocrCache = loadedOcr
    this.documentScanned = Boolean(loadedOcr.documentScanned)
    for (const pStr of Object.keys(loadedOcr.pages)) {
      const pNum = Number(pStr)
      if (Number.isFinite(pNum) && pNum > 0) this.ocrEnhancedPages.add(pNum)
    }

    const translatedPages: number[] = []
    for (const [pageStr, entry] of Object.entries(this.translationStore.pages)) {
      const pNum = Number(pageStr)
      if (pNum > 0 && entry) {
        if (entry.vlmRefinement) {
          this.pageVlmRefinements.set(pNum, entry.vlmRefinement)
          this.vlmRefinedPages.add(pNum)
        } else if (entry.vlmRefined) {
          this.vlmRefinedPages.add(pNum)
        }
        if (entry.ocrEnhanced) {
          this.ocrEnhancedPages.add(pNum)
        }
        if (Object.keys(entry.blocks).length > 0) {
          this.pageStatuses.set(pNum, 'done')
          this.translationVersions.set(pNum, 1)
          translatedPages.push(pNum)
        }
      }
    }
    translatedPages.sort((a, b) => a - b)
    const prevTranslatedCount = paper.translatedPages?.length ?? 0
    if (translatedPages.length > 0 || prevTranslatedCount !== translatedPages.length) {
      this.callbacks.onTranslatedPagesChange?.(translatedPages)
    }

    const firstPage = await doc.getPage(1)
    const vp1 = firstPage.getViewport({ scale: 1.0 })
    this.defaultPageDim = { width: vp1.width, height: vp1.height }
    this.pageDims.set(1, { width: vp1.width, height: vp1.height })
    this.scale = this.computeCurrentFitScale()
    this.callbacks.onScaleChange?.(this.scale, this.zoomMode)

    // Probe first 1-2 pages offline to detect scanned/image-only PDFs cleanly
    if (!this.documentScanned) {
      await this.detectScannedDocument(pdfjs, doc)
    }

    const frag = document.createDocumentFragment()
    for (let p = 1; p <= doc.numPages; p += 1) {
      const rowEl = document.createElement('div')
      rowEl.className = 'pr-page-row'
      rowEl.dataset.page = String(p)
      rowEl.style.minHeight = `${Math.round(vp1.height * this.scale + 40)}px`
      rowEl.innerHTML = this.renderSlotSkeletonHtml(p, Math.round(vp1.width * this.scale), Math.round(vp1.height * this.scale))
      frag.appendChild(rowEl)
      this.slots.set(p, {
        page: p,
        rowEl,
        renderedScale: 0,
        renderedMode: null,
        renderedTranslationVersion: -1,
        rendering: false,
        renderNonce: 0,
        renderTask: null,
        canvas: null,
      })
    }
    this.containerEl.appendChild(frag)
    this.callbacks.onPageCountChange?.(doc.numPages)

    this.setupIntersectionObserver()

    if (this.currentPage > 1) {
      this.scrollToPage(this.currentPage, false)
    }
    await this.renderVisibleWindow(this.currentPage)
    if (this.mode !== 'original') {
      this.schedulePageTranslation(this.currentPage)
    }

    return doc.numPages
  }

  public setMode(nextMode: ReadingMode): void {
    if (this.mode === nextMode) return
    this.mode = nextMode
    if (this.altPeekActive) {
      this.altPeekActive = false
      this.containerEl.classList.remove('pr-alt-peek')
    }
    this.hideSelectionPopover()
    if (!this.pdfDoc) return

    if (this.zoomMode === 'fit-width') {
      this.scale = this.computeCurrentFitScale()
    }
    this.callbacks.onScaleChange?.(this.scale, this.zoomMode)
    this.applyUniformScaleToAllSlots(this.scale)
    const scrollViewport = this.containerEl.parentElement
    if (scrollViewport) {
      scrollViewport.scrollLeft = 0
    }
    void this.rerenderVisiblePages()
    if (this.mode !== 'original') {
      this.schedulePageTranslation(this.currentPage)
    }
  }

  /**
   * Manual global uniform zoom across ALL pages simultaneously.
   */
  public setScale(nextScale: number): void {
    const clamped = computeUniformScale(
      this.getViewportWidth(),
      this.defaultPageDim.width,
      this.mode,
      'manual',
      nextScale,
    )
    this.zoomMode = 'manual'
    if (Math.abs(clamped - this.scale) < 0.005) {
      this.callbacks.onScaleChange?.(this.scale, this.zoomMode)
      return
    }
    this.scale = clamped
    this.callbacks.onScaleChange?.(this.scale, this.zoomMode)
    this.applyUniformScaleToAllSlots(clamped)
    this.scheduleCrispRerenderAfterZoom()
  }

  /**
   * Switches back to global `fit-width` mode and uniformly fits ALL pages to the full stage width.
   */
  public fitWidth(): number {
    this.zoomMode = 'fit-width'
    if (!this.pdfDoc) return this.scale
    const next = this.computeCurrentFitScale()
    this.scale = next
    this.callbacks.onScaleChange?.(this.scale, this.zoomMode)
    this.applyUniformScaleToAllSlots(next)
    this.scheduleCrispRerenderAfterZoom()
    return this.scale
  }

  /**
   * Called on window resize or right panel toggle: if currently in `fit-width` mode,
   * uniformly refits ALL pages to the new stage width!
   */
  public handleContainerResize(): void {
    if (!this.pdfDoc || this.zoomMode !== 'fit-width') return
    const next = this.computeCurrentFitScale()
    if (Math.abs(next - this.scale) < 0.01) return
    this.scale = next
    this.callbacks.onScaleChange?.(this.scale, this.zoomMode)
    this.applyUniformScaleToAllSlots(next)
    this.scheduleCrispRerenderAfterZoom()
  }

  /**
   * Updates EVERY page slot's geometry uniformly so zooming affects the entire document
   * immediately (never single-page-by-single-page!).
   */
  private applyUniformScaleToAllSlots(targetScale: number): void {
    const scrollViewport = this.containerEl.parentElement
    const prevScrollHeight = scrollViewport ? scrollViewport.scrollHeight : 0
    const prevScrollTop = scrollViewport ? scrollViewport.scrollTop : 0
    const scrollRatio = prevScrollHeight > 0 ? prevScrollTop / prevScrollHeight : 0

    for (const slot of this.slots.values()) {
      const dim = this.pageDims.get(slot.page) ?? this.defaultPageDim
      const pageW = Math.round(dim.width * targetScale)
      const pageH = Math.round(dim.height * targetScale)

      slot.rowEl.style.minHeight = `${pageH + 40}px`

      // Smoothly scale skeleton placeholders
      const skel = slot.rowEl.querySelector<HTMLElement>('.pr-page-skeleton')
      if (skel) {
        skel.style.width = `${pageW}px`
        skel.style.height = `${pageH}px`
      }

      // Immediately CSS-scale already-rendered PDF surfaces & canvases uniformly (double-buffered — NEVER cleared until new render finishes!)
      const pdfSurface = slot.rowEl.querySelector<HTMLElement>('.pr-pdf-surface')
      if (pdfSurface) {
        pdfSurface.style.width = `${pageW}px`
        pdfSurface.style.height = `${pageH}px`
        pdfSurface.dataset.scale = String(targetScale)
      }
      if (slot.canvas) {
        slot.canvas.style.width = `${pageW}px`
        slot.canvas.style.height = `${pageH}px`
      }

      const pageFrame = slot.rowEl.querySelector<HTMLElement>('.pr-page-frame')
      if (pageFrame) {
        pageFrame.className = `pr-page-frame pr-mode-${this.mode}`
      }

      if (this.mode !== 'overlay') {
        const overlayLayer = slot.rowEl.querySelector<HTMLElement>('.pr-overlay-layer')
        if (overlayLayer) overlayLayer.remove()
      }

      const transSurface = slot.rowEl.querySelector<HTMLElement>('.pr-translated-surface')
      if (transSurface) {
        if (this.mode !== 'side-by-side') {
          transSurface.remove()
        } else {
          transSurface.style.width = `${pageW}px`
          transSurface.style.minHeight = `${pageH}px`
          transSurface.dataset.scale = String(targetScale)
        }
      }

      // Mark slot stale so crisp HiDPI re-render runs for visible pages & on scroll
      slot.renderedScale = 0
    }

    // Preserve vertical scroll position ratio so zooming stays anchored instead of jumping pages
    if (scrollViewport && prevScrollHeight > 0 && prevScrollTop > 0) {
      const nextScrollHeight = scrollViewport.scrollHeight
      scrollViewport.scrollTop = Math.round(scrollRatio * nextScrollHeight)
    }
  }

  private scheduleCrispRerenderAfterZoom(): void {
    if (this.zoomRenderTimer) clearTimeout(this.zoomRenderTimer)
    this.zoomRenderTimer = setTimeout(() => {
      void this.rerenderVisiblePages()
    }, 90)
  }

  public scrollToPage(page: number, flash = true): void {
    const clamped = Math.max(1, Math.min(this.numPages || 1, page))
    const slot = this.slots.get(clamped)
    if (!slot) return
    this.currentPage = clamped
    this.callbacks.onCurrentPageChange?.(clamped)
    slot.rowEl.scrollIntoView({ behavior: flash ? 'smooth' : 'auto', block: 'start' })
    void this.renderVisibleWindow(clamped)
    if (flash) {
      slot.rowEl.classList.remove('pr-page-flash')
      void slot.rowEl.offsetWidth
      slot.rowEl.classList.add('pr-page-flash')
      setTimeout(() => slot.rowEl.classList.remove('pr-page-flash'), 1400)
    }
    if (this.mode !== 'original') {
      this.schedulePageTranslation(clamped)
    }
  }

  public translatePage(page: number, force = false): void {
    if (!this.pdfDoc || !this.currentPaper) return
    const clamped = Math.max(1, Math.min(this.numPages, page))
    this.manualBulkPages.add(clamped)
    if (force) {
      if (this.translationStore) {
        delete this.translationStore.pages[clamped]
      }
      this.pageVlmRefinements.delete(clamped)
      this.vlmRefinedPages.delete(clamped)
      this.vlmAttemptedPages.delete(clamped)
      this.vlmActivePages.delete(clamped)
      this.vlmModelByPage.delete(clamped)
      this.layouts.delete(clamped)
      this.pageErrors.delete(clamped)
      this.pageStatuses.set(clamped, 'queued')
      this.callbacks.onTranslateStatusChange?.(clamped, 'queued')
      void this.renderPage(clamped, true)
    }
    this.enqueueTranslation(clamped, true)
  }

  /**
   * Enqueues all remaining untranslated pages in the document (prioritizing from `currentPage`
   * forward, then wrapping around from page 1) into the concurrent translation pool.
   */
  public translateAllRemainingPages(): number {
    if (!this.pdfDoc || !this.currentPaper || !this.translationStore) return 0
    const orderedPages: number[] = []
    for (let p = this.currentPage; p <= this.numPages; p += 1) orderedPages.push(p)
    for (let p = 1; p < this.currentPage; p += 1) orderedPages.push(p)

    let added = 0
    for (const p of orderedPages) {
      const existing = this.translationStore.pages[p]
      if (existing && Object.keys(existing.blocks).length > 0) continue
      this.manualBulkPages.add(p)
      if (this.inFlightPages.has(p) || this.translateQueue.includes(p)) continue
      this.translateQueue.push(p)
      this.pageErrors.delete(p)
      this.pageStatuses.set(p, 'queued')
      this.callbacks.onTranslateStatusChange?.(p, 'queued')
      this.updateSlotStatusBadge(p)
      added += 1
    }

    this.notifyTranslatingCount()
    if (added > 0 || this.translateQueue.length > 0) {
      void this.syncMaxConcurrencyFromBridge(true).then(() => this.drainTranslationQueue())
    }
    return added
  }

  public destroy(): void {
    this.translateGeneration += 1
    this.translateQueue = []
    this.manualBulkPages.clear()
    if (this.scrollTranslateTimer) {
      clearTimeout(this.scrollTranslateTimer)
      this.scrollTranslateTimer = null
    }
    this.inFlightPages.clear()
    this.pageVlmRefinements.clear()
    this.vlmAttemptedPages.clear()
    this.vlmActivePages.clear()
    this.ocrActivePages.clear()
    this.currentPdfBytes = null
    this.clearErrorToastState()
    this.notifyTranslatingCount()
    if (this.zoomRenderTimer) clearTimeout(this.zoomRenderTimer)
    if (this.scrollRafId !== null) {
      cancelAnimationFrame(this.scrollRafId)
      this.scrollRafId = null
    }
    if (this.scrollHostEl) {
      this.scrollHostEl.removeEventListener('scroll', this.onViewportScroll)
      this.scrollHostEl = null
    }
    if (this.observer) this.observer.disconnect()
    for (const slot of this.slots.values()) {
      slot.renderNonce += 1
      try {
        slot.renderTask?.cancel()
      } catch {
        // ignore
      }
      slot.renderTask = null
    }
    document.removeEventListener('mouseup', this.onDocSelectionChange)
    window.removeEventListener('keydown', this.onKeyDown)
    window.removeEventListener('keyup', this.onKeyUp)
    window.removeEventListener('blur', this.onWindowBlur)
    this.hideSelectionPopover()
    if (this.pdfDoc) {
      void this.pdfDoc.destroy()
      this.pdfDoc = null
    }
  }

  private getViewportWidth(): number {
    const scrollViewport = this.containerEl.parentElement
    if (scrollViewport && scrollViewport.clientWidth > 0) {
      return scrollViewport.clientWidth
    }
    return this.containerEl.clientWidth || 800
  }

  private computeCurrentFitScale(): number {
    const curDim = this.pageDims.get(this.currentPage) ?? this.defaultPageDim
    return computeUniformScale(this.getViewportWidth(), curDim.width, this.mode, 'fit-width', this.scale)
  }

  private setupIntersectionObserver(): void {
    const rootEl = this.containerEl.parentElement
    if (this.scrollHostEl && this.scrollHostEl !== rootEl) {
      this.scrollHostEl.removeEventListener('scroll', this.onViewportScroll)
    }
    this.scrollHostEl = rootEl
    if (rootEl) {
      rootEl.addEventListener('scroll', this.onViewportScroll, { passive: true })
    }

    // IntersectionObserver with generous vertical rootMargin is strictly for lazy canvas prefetching;
    // currentPage is computed purely from the REAL viewport overlap (`updateCurrentPageFromViewport`)
    // so the page indicator never drifts ahead by 1-2 prefetched pages!
    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const p = Number((entry.target as HTMLElement).dataset.page || '0')
          if (!p) continue
          if (entry.isIntersecting) {
            void this.renderPage(p)
          }
        }
      },
      {
        root: rootEl,
        rootMargin: '520px 0px 520px 0px',
        threshold: [0.01, 0.25],
      },
    )
    for (const slot of this.slots.values()) {
      this.observer.observe(slot.rowEl)
    }
    this.updateCurrentPageFromViewport()
  }

  private updateCurrentPageFromViewport(): void {
    const scrollViewport = this.containerEl.parentElement
    if (!scrollViewport || this.slots.size === 0) return
    const vRect = scrollViewport.getBoundingClientRect()
    if (vRect.height <= 0) return
    const vCenter = (vRect.top + vRect.bottom) * 0.5

    let bestPage = this.currentPage
    let bestVisiblePx = -1
    let bestCenterDist = Infinity

    for (const slot of this.slots.values()) {
      const r = slot.rowEl.getBoundingClientRect()
      const visiblePx = Math.max(0, Math.min(r.bottom, vRect.bottom) - Math.max(r.top, vRect.top))
      const centerDist = Math.abs((r.top + r.bottom) * 0.5 - vCenter)
      if (
        visiblePx > bestVisiblePx + 4 ||
        (Math.abs(visiblePx - bestVisiblePx) <= 4 && centerDist < bestCenterDist)
      ) {
        bestVisiblePx = visiblePx
        bestCenterDist = centerDist
        bestPage = slot.page
      }
    }

    if (bestVisiblePx > 0 && bestPage !== this.currentPage) {
      this.currentPage = bestPage
      this.callbacks.onCurrentPageChange?.(bestPage)
      void this.renderVisibleWindow(bestPage)
      if (this.mode !== 'original') {
        this.schedulePageTranslationDebounced(bestPage)
      }
    }
  }

  private schedulePageTranslationDebounced(page: number): void {
    if (this.scrollTranslateTimer) {
      clearTimeout(this.scrollTranslateTimer)
    }
    this.scrollTranslateTimer = setTimeout(() => {
      this.scrollTranslateTimer = null
      if (this.mode !== 'original' && this.currentPaper && this.translationStore) {
        this.schedulePageTranslation(page)
      }
    }, 320)
  }

  private async renderVisibleWindow(centerPage: number): Promise<void> {
    const pages = [centerPage, centerPage + 1, centerPage - 1, centerPage + 2].filter(
      (p) => p >= 1 && p <= this.numPages,
    )
    for (const p of pages) {
      await this.renderPage(p)
    }
  }

  private getVisiblePageNumbers(): number[] {
    const visible = new Set<number>()
    const scrollViewport = this.containerEl.parentElement
    if (scrollViewport) {
      const vRect = scrollViewport.getBoundingClientRect()
      const margin = 600
      for (const slot of this.slots.values()) {
        const r = slot.rowEl.getBoundingClientRect()
        if (r.bottom >= vRect.top - margin && r.top <= vRect.bottom + margin) {
          visible.add(slot.page)
        }
      }
    }
    for (const p of [this.currentPage, this.currentPage - 1, this.currentPage + 1]) {
      if (p >= 1 && p <= this.numPages) visible.add(p)
    }
    return Array.from(visible).sort((a, b) => a - b)
  }

  private async rerenderVisiblePages(): Promise<void> {
    const pages = this.getVisiblePageNumbers()
    for (const slot of this.slots.values()) {
      slot.renderedMode = null
      slot.renderedScale = 0
    }
    await Promise.all(pages.map((p) => this.renderPage(p, true)))
  }

  private enqueueSaveOcrCache(): Promise<void> {
    const store = this.ocrCache
    if (!store) return Promise.resolve()
    if (this.ocrSavePending) {
      return this.ocrSaveChainPromise
    }
    this.ocrSavePending = true
    const targetPaperId = store.paperId
    const nextSave = this.ocrSaveChainPromise
      .catch(() => {})
      .then(async () => {
        this.ocrSavePending = false
        if (!this.ocrCache || this.ocrCache.paperId !== targetPaperId) return
        await saveOcrCache(this.ocrCache)
      })
    this.ocrSaveChainPromise = nextSave
    return nextSave
  }

  private async detectScannedDocument(pdfjs: PdfJsModule, doc: PdfDocumentProxy): Promise<void> {
    try {
      const probeCount = Math.min(doc.numPages, 2)
      const assessments = []
      for (let p = 1; p <= probeCount; p += 1) {
        const pdfPage = await doc.getPage(p)
        const vp = pdfPage.getViewport({ scale: 1.0 })
        const tc = await pdfPage.getTextContent()
        const rawItems = extractRawTextItemsFromPdf(pdfjs, vp, tc.items)
        let graphics: PageGraphicsData | undefined
        try {
          if (pdfjs.OPS && typeof pdfPage.getOperatorList === 'function') {
            graphics = await extractPageGraphics(pdfjs, pdfPage, vp, p)
            this.pageGraphics.set(p, graphics)
          }
        } catch {
          // ignore
        }
        const layout = analyzePageLayout(rawItems, vp.width, vp.height, p, graphics)
        assessments.push(assessPdfTextQuality(rawItems, layout, graphics))
      }
      if (isDocumentLikelyScanned(assessments)) {
        this.documentScanned = true
        if (this.ocrCache && !this.ocrCache.documentScanned) {
          this.ocrCache.documentScanned = true
          void this.enqueueSaveOcrCache()
        }
      }
    } catch {
      // non-fatal probe failure
    }
  }

  private async ensureDocumentOcr(gen: number): Promise<boolean> {
    if (!this.currentPaper || !this.ocrCache) return false
    if (this.ocrCache.documentRecognizedAt && Object.keys(this.ocrCache.pages).length > 0) {
      return true
    }
    if (this.documentOcrAttempted || !isOcrApiAvailable()) return false
    if (this.documentOcrPromise) return this.documentOcrPromise

    const paper = this.currentPaper
    const promise = (async (): Promise<boolean> => {
      this.documentOcrAttempted = true
      try {
        const filePath = await resolvePaperPdfFilePath(paper)
        const recognized = await recognizeDocumentWithOcr({
          paperId: paper.id,
          filePath,
          pdfBytes: this.currentPdfBytes,
        })
        if (gen !== this.translateGeneration || !this.ocrCache || this.ocrCache.paperId !== paper.id) {
          return false
        }
        if (!recognized || recognized.size === 0) return false
        const nowIso = new Date().toISOString()
        this.ocrCache.documentScanned = true
        this.ocrCache.documentRecognizedAt = nowIso
        for (const [pNum, entry] of recognized.entries()) {
          this.ocrCache.pages[pNum] = {
            page: pNum,
            text: entry.text,
            source: 'document',
            purpose: 'rich_layout_recognition',
            recognizedAt: nowIso,
            ...(entry.finishReason ? { finishReason: entry.finishReason } : {}),
          }
          this.ocrEnhancedPages.add(pNum)
          // Clear any empty pdf.js layout so next access rebuilds from cached OCR text
          const existingLayout = this.layouts.get(pNum)
          if (existingLayout && !existingLayout.ocrSourced) {
            this.layouts.delete(pNum)
          }
        }
        await this.enqueueSaveOcrCache()
        return true
      } finally {
        this.documentOcrPromise = null
      }
    })()

    this.documentOcrPromise = promise
    return promise
  }

  private async ensurePageLayout(pageNum: number): Promise<PageLayout | null> {
    const cached = this.layouts.get(pageNum)
    if (cached) return cached
    const inFlight = this.layoutInFlight.get(pageNum)
    if (inFlight) return inFlight
    if (!this.pdfDoc) return null

    const gen = this.translateGeneration
    const promise = this.computePageLayout(pageNum, gen).finally(() => {
      if (this.layoutInFlight.get(pageNum) === promise) {
        this.layoutInFlight.delete(pageNum)
      }
    })
    this.layoutInFlight.set(pageNum, promise)
    return promise
  }

  private async computePageLayout(pageNum: number, gen: number): Promise<PageLayout | null> {
    if (!this.pdfDoc || gen !== this.translateGeneration) return null

    const pdfjs = await loadPdfJs()
    const pdfPage = await this.pdfDoc.getPage(pageNum)
    const viewport = pdfPage.getViewport({ scale: 1.0 })
    this.pageDims.set(pageNum, { width: viewport.width, height: viewport.height })
    const textContent = await pdfPage.getTextContent()
    const rawItems = extractRawTextItemsFromPdf(pdfjs, viewport, textContent.items)

    let graphics = this.pageGraphics.get(pageNum)
    if (!graphics) {
      try {
        if (pdfjs.OPS && typeof pdfPage.getOperatorList === 'function') {
          graphics = await extractPageGraphics(pdfjs, pdfPage, viewport, pageNum)
          this.pageGraphics.set(pageNum, graphics)
        }
      } catch {
        // gracefully degrade when operator list extraction fails
      }
    }

    let layout = analyzePageLayout(rawItems, viewport.width, viewport.height, pageNum, graphics)
    const quality = assessPdfTextQuality(rawItems, layout, graphics)
    const cachedOcr = this.ocrCache?.pages[pageNum]

    if (cachedOcr?.text) {
      this.ocrEnhancedPages.add(pageNum)
      if (quality.needsOcr || this.documentScanned) {
        layout = buildLayoutFromOcrText(cachedOcr.text, pageNum, viewport.width, viewport.height)
        this.layouts.set(pageNum, layout)
        return layout
      }
      layout.ocrText = cachedOcr.text
    } else if (quality.needsOcr && this.currentPaper && isOcrApiAvailable()) {
      const gen = this.translateGeneration
      this.ocrActivePages.add(pageNum)
      this.updateSlotStatusBadge(pageNum)
      try {
        // Prefer single document-level OCR for scanned PDFs (1 call returns all pages!)
        if (this.documentScanned) {
          await this.ensureDocumentOcr(gen)
        }
        let ocrText = this.ocrCache?.pages[pageNum]?.text
        if (!ocrText && gen === this.translateGeneration && this.currentPaper) {
          const pageJpeg = await this.capturePageJpegForVlm(pageNum)
          if (pageJpeg && gen === this.translateGeneration && this.currentPaper) {
            const pageOcr = await recognizePageWithOcr({
              paperId: this.currentPaper.id,
              page: pageNum,
              dataUrl: pageJpeg,
            })
            if (pageOcr && this.ocrCache && gen === this.translateGeneration) {
              this.ocrCache.pages[pageNum] = pageOcr
              this.ocrEnhancedPages.add(pageNum)
              ocrText = pageOcr.text
              await this.enqueueSaveOcrCache()
            }
          }
        }
        if (ocrText && gen === this.translateGeneration) {
          this.ocrEnhancedPages.add(pageNum)
          layout = buildLayoutFromOcrText(ocrText, pageNum, viewport.width, viewport.height)
          this.layouts.set(pageNum, layout)
          return layout
        }
      } finally {
        this.ocrActivePages.delete(pageNum)
        if (gen === this.translateGeneration) {
          this.updateSlotStatusBadge(pageNum)
        }
      }
    }

    const savedRefinement =
      this.pageVlmRefinements.get(pageNum) ?? this.translationStore?.pages[pageNum]?.vlmRefinement
    if (savedRefinement) {
      this.pageVlmRefinements.set(pageNum, savedRefinement)
      layout = applyVlmLayoutRefinement(layout, savedRefinement)
      this.vlmRefinedPages.add(pageNum)
    }
    this.layouts.set(pageNum, layout)
    return layout
  }

  private renderSlotSkeletonHtml(pageNum: number, widthPx: number, heightPx: number): string {
    return `
      <div class="pr-page-bar">
        <span class="pr-page-label dsh-num">第 ${pageNum} 页</span>
        <span class="pr-status-pill">加载中…</span>
      </div>
      <div class="pr-page-skeleton" style="width:${widthPx}px;height:${heightPx}px"></div>
    `
  }

  private async renderPage(pageNum: number, force = false): Promise<void> {
    const slot = this.slots.get(pageNum)
    if (!slot || !this.pdfDoc) return

    const targetScale = this.scale
    const targetMode = this.mode
    const tVer = this.translationVersions.get(pageNum) ?? 0
    if (
      !force &&
      !slot.rendering &&
      slot.renderedMode === targetMode &&
      Math.abs(slot.renderedScale - targetScale) < 0.005 &&
      slot.renderedTranslationVersion === tVer
    ) {
      return
    }

    // Cancel any superseded in-flight render on this page instead of silently dropping the update
    const nonce = ++slot.renderNonce
    if (slot.renderTask) {
      try {
        slot.renderTask.cancel()
      } catch {
        // ignore cancel race
      }
      slot.renderTask = null
    }

    slot.rendering = true
    try {
      const pdfPage = await this.pdfDoc.getPage(pageNum)
      if (nonce !== slot.renderNonce) return
      const layout = await this.ensurePageLayout(pageNum)
      if (nonce !== slot.renderNonce) return

      const viewport = pdfPage.getViewport({ scale: targetScale })
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5)
      const pageW = Math.round(viewport.width)
      const pageH = Math.round(viewport.height)

      // DOUBLE-BUFFER: render onto a detached offscreen canvas FIRST so the existing
      // CSS-scaled canvas stays visible with ZERO blank flash while PDF.js rasterizes!
      const canvas = document.createElement('canvas')
      canvas.className = 'pr-pdf-canvas'
      canvas.width = Math.round(viewport.width * dpr)
      canvas.height = Math.round(viewport.height * dpr)
      canvas.style.width = `${pageW}px`
      canvas.style.height = `${pageH}px`

      const ctx = canvas.getContext('2d', { willReadFrequently: true })
      if (ctx) {
        ctx.fillStyle = '#FFFFFF'
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        const task = pdfPage.render({
          canvasContext: ctx,
          viewport,
          transform: dpr !== 1 ? [dpr, 0, 0, dpr, 0, 0] : undefined,
        })
        slot.renderTask = task
        try {
          await task.promise
        } catch (renderErr) {
          if (nonce !== slot.renderNonce) return
          const errName = (renderErr as { name?: string })?.name || ''
          if (errName === 'RenderingCancelledException') return
          throw renderErr
        } finally {
          if (slot.renderTask === task) slot.renderTask = null
        }
      }

      if (nonce !== slot.renderNonce) return

      // Build complete replacement DOM fragment offscreen, then swap atomically
      const frag = document.createDocumentFragment()

      const bar = document.createElement('div')
      bar.className = 'pr-page-bar'
      const status = this.pageStatuses.get(pageNum) ?? 'idle'
      const colBadge = layout ? (layout.columnCount === 2 ? '双栏排版' : '单栏排版') : ''
      const statusText = this.formatStatusLabel(status)

      bar.innerHTML = `
        <div class="pr-page-bar-left">
          <span class="pr-page-label dsh-num">第 ${pageNum} 页</span>
          ${colBadge ? `<span class="pr-meta-pill">${colBadge}</span>` : ''}
          ${this.renderVlmBadgeHtml(pageNum)}
        </div>
        <div class="pr-page-bar-right">
          ${targetMode !== 'original' ? `<span class="pr-status-pill" data-status="${status}">${statusText}</span>` : ''}
          ${
            targetMode !== 'original'
              ? `<button type="button" class="pr-mini-btn" data-page-action="retranslate" data-page="${pageNum}" title="纯 API 翻译 / 重新翻译此页">${status === 'done' ? '重译' : '翻译此页'}</button>`
              : ''
          }
        </div>
      `
      frag.appendChild(bar)

      const frame = document.createElement('div')
      frame.className = `pr-page-frame pr-mode-${targetMode}`
      frag.appendChild(frame)

      const origSurface = document.createElement('div')
      origSurface.className = 'pr-pdf-surface'
      origSurface.dataset.page = String(pageNum)
      origSurface.dataset.scale = String(targetScale)
      origSurface.style.width = `${pageW}px`
      origSurface.style.height = `${pageH}px`
      origSurface.appendChild(canvas)

      if (layout) {
        origSurface.appendChild(this.buildTextLayer(layout, targetScale))
      }

      const pageTrans = this.translationStore?.pages[pageNum]?.blocks ?? {}
      let overlayLayer: HTMLDivElement | null = null
      if (targetMode === 'overlay' && layout) {
        overlayLayer = this.buildOverlayLayer(layout, pageTrans, targetScale, status)
        origSurface.appendChild(overlayLayer)
      }

      frame.appendChild(origSurface)

      let transSurface: HTMLDivElement | null = null
      if (targetMode === 'side-by-side' && layout) {
        transSurface = this.buildSideBySidePage(layout, pageTrans, canvas, targetScale, dpr, status)
        frame.appendChild(transSurface)
      }

      slot.rowEl.style.minHeight = `${pageH + 40}px`
      slot.rowEl.replaceChildren(frag)
      slot.canvas = canvas
      slot.renderedScale = targetScale
      slot.renderedMode = targetMode
      slot.renderedTranslationVersion = tVer

      // Run post-mount DOM collision-free vertical reflow on Side-by-Side translated sheet
      if (transSurface && layout && !transSurface.classList.contains('is-sheet-empty')) {
        const targetEl = transSurface
        const baseH = pageH
        const s = targetScale
        const rowEl = slot.rowEl
        const runReflow = () => {
          if (nonce !== slot.renderNonce) return
          this.reflowSideBySideSurface(targetEl, baseH, s, rowEl)
        }
        requestAnimationFrame(runReflow)
        if (typeof document !== 'undefined' && document.fonts && document.fonts.status !== 'loaded') {
          void document.fonts.ready.then(() => {
            requestAnimationFrame(runReflow)
          })
        }
      }

      // Run post-mount collision guard & iterative font-fit on Overlay translated blocks
      if (overlayLayer && layout && Object.keys(pageTrans).length > 0) {
        const targetOverlay = overlayLayer
        const targetLayout = layout
        const s = targetScale
        const runOverlayReflow = () => {
          if (nonce !== slot.renderNonce) return
          this.reflowOverlayLayer(targetOverlay, targetLayout, s)
        }
        requestAnimationFrame(runOverlayReflow)
        if (typeof document !== 'undefined' && document.fonts && document.fonts.status !== 'loaded') {
          void document.fonts.ready.then(() => {
            requestAnimationFrame(runOverlayReflow)
          })
        }
      }
    } catch (err) {
      if (nonce === slot.renderNonce) {
        console.warn(`[paper-reader] renderPage(${pageNum}) failed:`, err)
      }
    } finally {
      if (nonce === slot.renderNonce) {
        slot.rendering = false
      }
    }
  }

  private buildTextLayer(layout: PageLayout, scale: number): HTMLDivElement {
    const layer = document.createElement('div')
    layer.className = 'pr-text-layer'
    layer.dataset.page = String(layout.page)

    for (const block of layout.blocks) {
      const box = document.createElement('div')
      box.className = `pr-orig-block pr-kind-${block.kind}`
      box.dataset.blockId = block.id
      box.dataset.page = String(layout.page)
      box.style.left = `${block.x * scale}px`
      box.style.top = `${block.y * scale}px`
      box.style.width = `${block.width * scale}px`
      box.style.height = `${block.height * scale}px`
      box.style.fontSize = `${Math.max(8, block.fontSize * scale * 0.92)}px`
      box.style.lineHeight = `${Math.max(10, block.lineHeight * scale)}px`
      box.textContent = block.text
      layer.appendChild(box)
    }

    return layer
  }

  private computeBlockRenderRect(
    block: LayoutBlock,
    layout: PageLayout,
    scale: number,
    surfaceKind: 'side-by-side' | 'overlay' = 'side-by-side',
  ): { left: number; width: number } {
    const colBound =
      block.column === -1
        ? layout.columnBounds.full
        : block.column === 1 && layout.columnBounds.col1
          ? layout.columnBounds.col1
          : layout.columnBounds.col0

    // 1. Boxed prose (`block.boxed` + `block.boxRect`): position inside boxRect
    if (block.boxed && block.boxRect) {
      const inset = surfaceKind === 'overlay' ? 3 : 0
      const boxLeft = block.boxRect.x + inset
      const boxWidth = Math.max(40, block.boxRect.width - inset * 2)
      return {
        left: boxLeft * scale,
        width: boxWidth * scale,
      }
    }

    const maxRight =
      block.column === 0 && layout.columnCount === 2 && layout.columnSplitX
        ? layout.columnSplitX - 4
        : Math.max(colBound.right, block.x + block.width)

    // 2. Centered / Right-aligned blocks (Title, authors, emails, Abstract, centered captions)
    if (block.align === 'center' || block.align === 'right') {
      const leftUnscaled = colBound.left
      const spanW = Math.max(block.width, Math.min(colBound.width, maxRight - leftUnscaled))
      return {
        left: leftUnscaled * scale,
        width: spanW * scale,
      }
    }

    // 3. Preserve genuine horizontal indentation (e.g. Abstract with symmetric inset, indented list items)
    const leftIndent = block.x - colBound.left
    if (leftIndent >= 10) {
      const leftUnscaled = block.x
      const rightGap = colBound.right - (block.x + block.width)
      let widthUnscaled: number
      if (rightGap >= 10 && Math.abs(leftIndent - rightGap) <= 28) {
        const symmetricRight = colBound.right - Math.min(leftIndent, rightGap)
        widthUnscaled = Math.max(block.width, symmetricRight - leftUnscaled)
      } else {
        widthUnscaled = Math.max(block.width, Math.min(block.columnWidth, Math.max(40, maxRight - leftUnscaled)))
      }
      return {
        left: leftUnscaled * scale,
        width: widthUnscaled * scale,
      }
    }

    // 4. Standard flush-left prose/heading: span full column width so translated text never wraps prematurely
    const leftUnscaled = Math.min(block.x, block.columnLeft)
    const widthUnscaled = Math.max(
      block.width,
      Math.min(block.columnWidth, Math.max(40, maxRight - leftUnscaled)),
    )
    return {
      left: leftUnscaled * scale,
      width: widthUnscaled * scale,
    }
  }

  private buildOverlayLayer(
    layout: PageLayout,
    translations: Record<string, string>,
    scale: number,
    status: PageTranslateStatus,
  ): HTMLDivElement {
    const layer = document.createElement('div')
    layer.className = 'pr-overlay-layer'

    for (const block of layout.blocks) {
      if (!block.translatable) continue
      // Display formulas & tables stay razor-sharp underneath in Overlay mode!
      if (block.kind === 'formula' || block.kind === 'table') continue
      const zh = translations[block.id]

      const rect = this.computeBlockRenderRect(block, layout, scale, 'overlay')
      // Cover union(block bounds, render rect) with generous bottom descender bleed so ZERO English
      // descenders peek out under centered 1-line author/email blocks; for boxed blocks, stay inset
      // inside boxRect so the PDF's native box border remains intact!
      const bottomBleed = Math.max(6, Math.round(block.fontSize * scale * 0.25))
      let maskLeft: number
      let maskRight: number
      let maskTop = Math.max(0, block.y * scale - 2)
      let maskMinH = block.height * scale + 2 + bottomBleed

      if (block.boxed && block.boxRect) {
        const boxInnerLeft = (block.boxRect.x + 3) * scale
        const boxInnerRight = (block.boxRect.x + block.boxRect.width - 3) * scale
        const boxInnerBottom = (block.boxRect.y + block.boxRect.height - 2) * scale
        maskLeft = Math.max(boxInnerLeft, Math.min(rect.left, block.x * scale - 1))
        maskRight = Math.min(boxInnerRight, Math.max(rect.left + rect.width, (block.x + block.width) * scale + 1))
        maskTop = Math.max((block.boxRect.y + 2) * scale, maskTop)
        maskMinH = Math.min(maskMinH, Math.max(block.height * scale, boxInnerBottom - maskTop))
      } else {
        maskLeft = Math.max(0, Math.min(block.x * scale, rect.left) - 2)
        maskRight = Math.min(
          layout.width * scale,
          Math.max((block.x + block.width) * scale, rect.left + rect.width) + 2,
        )
      }
      const maskWidth = Math.max(24, maskRight - maskLeft)

      if (!zh) {
        if (status === 'translating' || status === 'queued') {
          const el = document.createElement('div')
          el.className = `pr-overlay-block pr-kind-${block.kind} is-pending`
          el.style.left = `${maskLeft}px`
          el.style.top = `${maskTop}px`
          el.style.width = `${maskWidth}px`
          el.style.minHeight = `${maskMinH}px`
          el.innerHTML = '<span class="pr-block-shimmer"></span>'
          layer.appendChild(el)
        }
        continue
      }

      const rendered = renderTranslatedBlockHtml(zh)
      const el = document.createElement('div')
      el.className = `pr-overlay-block pr-kind-${block.kind}`
      if (block.align === 'center') el.classList.add('pr-align-center')
      else if (block.align === 'right') el.classList.add('pr-align-right')
      if (block.boxed) el.classList.add('pr-overlay-boxed')

      el.dataset.blockId = block.id
      el.dataset.overlayId = `ov:${block.id}`
      el.dataset.overlayCol = String(block.column)
      el.dataset.page = String(layout.page)
      el.style.left = `${maskLeft}px`
      el.style.top = `${maskTop}px`
      el.style.width = `${maskWidth}px`
      el.style.minHeight = `${maskMinH}px`

      const fittedPx = fitTranslatedFontSize(block, zh, maskWidth, scale, 'overlay')
      el.dataset.overlayFont = String(fittedPx)
      el.style.fontSize = `${fittedPx}px`
      el.style.lineHeight = `${Math.round(fittedPx * 1.34 * 10) / 10}px`
      el.title = '按住 Alt 查看英文原文 · 悬停点击可追问'

      const span = document.createElement('span')
      span.className = 'pr-trans-text'
      span.innerHTML = rendered.html
      el.appendChild(span)
      el.appendChild(this.createBlockAskButton(block, '追问'))
      layer.appendChild(el)
    }

    return layer
  }

  /**
   * Post-mount collision guard for Overlay mode: computes clearance to the next sibling block
   * or protected obstacle (formula, table, figure), iteratively shrinks fontSize (down to 8px)
   * and tightens lineHeight (down to 1.26), and clamps maxHeight with hover-expand if still taller.
   */
  private reflowOverlayLayer(overlayLayer: HTMLDivElement, layout: PageLayout, scale: number): void {
    const nodes = Array.from(overlayLayer.querySelectorAll<HTMLElement>('.pr-overlay-block[data-overlay-id]'))
    if (nodes.length === 0) return

    const items: VerticalFlowItem[] = []
    const elById = new Map<string, HTMLElement>()

    for (const el of nodes) {
      const id = el.dataset.overlayId || ''
      if (!id) continue
      const colRaw = Number(el.dataset.overlayCol || '0')
      const column: -1 | 0 | 1 = colRaw === -1 ? -1 : colRaw === 1 ? 1 : 0
      // Reset any prior clamp before measuring
      el.style.maxHeight = ''
      el.classList.remove('is-clamped')
      items.push({
        id,
        column,
        x: el.offsetLeft,
        y: el.offsetTop,
        width: Math.max(16, el.offsetWidth),
        height: Math.max(10, el.offsetHeight),
      })
      elById.set(id, el)
    }

    // Add fixed protected obstacles (figures, tables, formulas) so overlay prose NEVER covers them!
    const blockMap = new Map<string, LayoutBlock>(layout.blocks.map((b) => [b.id, b]))
    const splitX = layout.columnSplitX ?? layout.width * 0.5
    const inferCol = (r: { x: number; width: number; blockId?: string }): -1 | 0 | 1 => {
      if (r.blockId) {
        const blk = blockMap.get(r.blockId)
        if (blk) return blk.column
      }
      if (layout.columnCount === 1) return 0
      if (r.x + r.width <= splitX + 8) return 0
      if (r.x >= splitX - 8) return 1
      return -1
    }

    const coveredBlockIds = new Set<string>()
    for (const r of layout.nonTextRegions) {
      if (r.blockId) coveredBlockIds.add(r.blockId)
      items.push({
        id: `obs-r:${r.id}`,
        column: inferCol(r),
        x: r.x * scale,
        y: r.y * scale,
        width: Math.max(8, r.width * scale),
        height: Math.max(8, r.height * scale),
      })
    }
    for (const b of layout.blocks) {
      if ((b.kind === 'formula' || b.kind === 'table') && !coveredBlockIds.has(b.id)) {
        items.push({
          id: `obs-b:${b.id}`,
          column: b.column,
          x: b.x * scale,
          y: b.y * scale,
          width: Math.max(8, b.width * scale),
          height: Math.max(8, b.height * scale),
        })
      }
    }

    const minGap = Math.max(2, Math.round(2 * scale))
    const { maxHeights } = resolveOverlayPositions(items, layout.height * scale, minGap)

    for (const [id, el] of elById) {
      const avail = maxHeights.get(id)
      if (!avail) continue

      // Ensure extra bottom descender bleed in minHeight never causes overlap with adjacent blocks/obstacles
      const curMinH = parseFloat(el.style.minHeight || '0')
      if (curMinH > avail) {
        el.style.minHeight = `${Math.max(10, Math.floor(avail))}px`
      }
      if (el.offsetHeight <= avail + 0.5) continue

      let fontPx = Number(el.dataset.overlayFont || parseFloat(el.style.fontSize) || 11)
      let lineRatio = 1.32

      for (let iter = 0; iter < 10 && el.offsetHeight > avail + 0.5; iter += 1) {
        if (fontPx <= 8 && lineRatio <= 1.26) break
        fontPx = Math.max(8, Math.round(fontPx * 0.92 * 10) / 10)
        lineRatio = Math.max(1.26, Math.round((lineRatio - 0.02) * 100) / 100)
        el.style.fontSize = `${fontPx}px`
        el.style.lineHeight = `${Math.round(fontPx * lineRatio * 10) / 10}px`
      }

      if (el.offsetHeight > avail + 1) {
        el.style.maxHeight = `${Math.max(14, Math.floor(avail))}px`
        el.classList.add('is-clamped')
      }
    }
  }

  private buildSideBySidePage(
    layout: PageLayout,
    translations: Record<string, string>,
    origCanvas: HTMLCanvasElement,
    scale: number,
    dpr: number,
    status: PageTranslateStatus,
  ): HTMLDivElement {
    const pageW = Math.round(layout.width * scale)
    const pageH = Math.round(layout.height * scale)

    const surface = document.createElement('div')
    surface.className = 'pr-translated-surface'
    surface.dataset.page = String(layout.page)
    surface.dataset.scale = String(scale)
    surface.style.width = `${pageW}px`
    surface.style.minHeight = `${pageH}px`

    const hasTranslations = Object.keys(translations).length > 0
    const hasRenderableSheet =
      hasTranslations || (status === 'done' && layout.nonTextRegions.length > 0)

    if (!hasRenderableSheet) {
      surface.classList.add('is-sheet-empty')
      const stateWrap = document.createElement('div')
      stateWrap.className = 'pr-sheet-state'
      stateWrap.innerHTML = this.renderSheetEmptyStateHtml(layout.page, status)
      surface.appendChild(stateWrap)
      return surface
    }

    const blockMap = new Map<string, LayoutBlock>(layout.blocks.map((b) => [b.id, b]))
    const splitX = layout.columnSplitX ?? layout.width * 0.5
    const inferRegionCol = (r: NonTextRegion): -1 | 0 | 1 => {
      if (r.blockId) {
        const blk = blockMap.get(r.blockId)
        if (blk) return blk.column
      }
      if (layout.columnCount === 1) return 0
      if (r.x + r.width <= splitX + 8) return 0
      if (r.x >= splitX - 8) return 1
      return -1
    }

    // 1. Place razor-sharp HiDPI cropped Table plates, Display Equation plates (+ sanitized condition note), and Figure/Logo plates!
    for (const region of layout.nonTextRegions) {
      // Trust ALL VLM-added, graphics-backed, blockId-linked, frameless, or subtyped regions directly;
      // only ink-gate blind whitespace-gap fallbacks so valid crops are NEVER silently dropped!
      const isTrustedRegion = Boolean(
        region.blockId ||
          region.id.includes('-vlm-') ||
          region.id.includes('-fig') ||
          region.frameless ||
          region.subtype,
      )
      if (!isTrustedRegion && !regionHasVisualInk(origCanvas, region, scale, dpr)) continue
      const cropUrl = cropCanvasRegionDataUrl(origCanvas, region, scale, dpr)
      if (!cropUrl) continue

      const col = inferRegionCol(region)
      const fig = document.createElement('div')
      fig.className = `pr-figure-crop pr-figure-${region.kind}`
      if (region.frameless !== false) fig.classList.add('is-frameless')
      if (region.subtype) fig.classList.add(`pr-subtype-${region.subtype}`)

      fig.dataset.regionId = region.id
      fig.dataset.flowId = `r:${region.id}`
      fig.dataset.flowCol = String(col)
      fig.dataset.flowX = String(Math.round(region.x * scale))
      fig.dataset.flowY = String(Math.round(region.y * scale))
      fig.dataset.page = String(layout.page)
      if (region.blockId) {
        fig.dataset.blockId = region.blockId
      }
      const boxW = Math.max(1, Math.round(region.width * scale))
      const boxH = Math.max(1, Math.round(region.height * scale))
      fig.style.left = `${region.x * scale}px`
      fig.style.top = `${region.y * scale}px`
      fig.style.width = `${region.width * scale}px`

      const img = document.createElement('img')
      img.src = cropUrl
      img.width = boxW
      img.height = boxH
      img.style.width = '100%'
      img.style.height = 'auto'
      img.alt =
        region.kind === 'table'
          ? '表格原图'
          : region.kind === 'formula'
            ? '公式原图'
            : '图表原图'
      img.draggable = false
      fig.appendChild(img)

      // If this is a display formula WITH valid translated English condition prose (`where` -> `其中`, etc.),
      // sanitize and render the crisp Chinese condition note right below the preserved HiDPI equation crop!
      if (region.kind === 'formula' && region.blockId) {
        const formulaBlock = blockMap.get(region.blockId)
        const rawCondZh = translations[region.blockId]
        const safeCondZh =
          formulaBlock && rawCondZh ? sanitizeFormulaConditionNote(rawCondZh, formulaBlock.text) : ''
        if (formulaBlock && safeCondZh) {
          const condEl = document.createElement('div')
          condEl.className = 'pr-formula-cond-note'
          const rendered = renderTranslatedBlockHtml(safeCondZh)
          condEl.innerHTML = rendered.html
          fig.appendChild(condEl)
        }
        if (formulaBlock) {
          fig.classList.add('pr-kind-formula')
          fig.title = '点击推导 / 追问公式'
          fig.appendChild(this.createBlockAskButton(formulaBlock, '推导'))
        }
      } else if (region.kind === 'table' && region.blockId) {
        const tableBlock = blockMap.get(region.blockId)
        if (tableBlock) {
          fig.appendChild(this.createBlockAskButton(tableBlock, '解读表格'))
        }
      }

      surface.appendChild(fig)
    }

    // 2. Place translated prose, headings, captions, footnotes at true column/aligned/indented/boxed rect
    // (Also render OCR-reconstructed formulas/tables that don't have a cropped NonTextRegion!)
    const croppedBlockIds = new Set<string>()
    for (const region of layout.nonTextRegions) {
      if (region.blockId) croppedBlockIds.add(region.blockId)
    }
    for (const block of layout.blocks) {
      if (block.kind === 'header-footer') {
        continue
      }
      if ((block.kind === 'table' || block.kind === 'formula') && (croppedBlockIds.has(block.id) || !layout.ocrSourced)) {
        continue
      }

      const zh = translations[block.id]
      const isFallbackOriginal = !zh
      if (isFallbackOriginal && !block.text.trim()) {
        continue
      }
      if (isFallbackOriginal && !block.translatable && !layout.ocrSourced) {
        continue
      }
      const displayText = zh || block.text

      const rect = this.computeBlockRenderRect(block, layout, scale, 'side-by-side')
      const el = document.createElement('div')
      el.className = `pr-trans-block pr-kind-${block.kind}`
      if (block.align === 'center') el.classList.add('pr-align-center')
      else if (block.align === 'right') el.classList.add('pr-align-right')
      if (block.boxed) el.classList.add('pr-trans-boxed')
      if (isFallbackOriginal) el.classList.add('is-untranslated')

      el.dataset.blockId = block.id
      el.dataset.flowId = `b:${block.id}`
      el.dataset.flowCol = String(block.column)
      el.dataset.flowX = String(Math.round(rect.left))
      el.dataset.flowY = String(Math.round(block.y * scale))
      el.dataset.page = String(layout.page)
      el.style.left = `${rect.left}px`
      el.style.top = `${block.y * scale}px`
      el.style.width = `${rect.width}px`

      const fittedPx = fitTranslatedFontSize(block, displayText, rect.width, scale, 'side-by-side')
      el.style.fontSize = `${fittedPx}px`
      el.style.lineHeight = `${Math.round(fittedPx * 1.36 * 10) / 10}px`

      const span = document.createElement('span')
      span.className = 'pr-trans-text'
      if (isFallbackOriginal) {
        span.textContent = displayText
      } else {
        const rendered = renderTranslatedBlockHtml(displayText)
        span.innerHTML = rendered.html
      }
      el.appendChild(span)
      el.appendChild(this.createBlockAskButton(block, '追问'))

      surface.appendChild(el)
    }

    return surface
  }

  /**
   * Measures real rendered DOM heights on the Side-by-Side translated surface and applies
   * horizontal-overlap-aware `resolveVerticalOverlaps` so paragraphs, formulas, tables,
   * and figures NEVER collide while preserving side-by-side siblings and syncing row height!
   */
  private reflowSideBySideSurface(
    surface: HTMLDivElement,
    baseHeight: number,
    scale: number,
    slotRowEl?: HTMLDivElement,
  ): void {
    const nodes = Array.from(surface.querySelectorAll<HTMLElement>('[data-flow-id]'))
    if (nodes.length === 0) return

    const flowItems: VerticalFlowItem[] = []
    const elById = new Map<string, HTMLElement>()

    for (const el of nodes) {
      const id = el.dataset.flowId || ''
      if (!id) continue
      const colRaw = Number(el.dataset.flowCol || '0')
      const column: -1 | 0 | 1 = colRaw === -1 ? -1 : colRaw === 1 ? 1 : 0
      const x = Number(el.dataset.flowX || '0')
      const y = Number(el.dataset.flowY || '0')
      const width = el.offsetWidth || 100
      const height = Math.max(12, el.offsetHeight || 16)
      flowItems.push({ id, column, x, y, width, height })
      elById.set(id, el)
    }

    const minGap = Math.max(2, Math.round(3 * scale))
    const { positions, contentBottom } = resolveVerticalOverlaps(flowItems, minGap)
    for (const [id, nextY] of positions) {
      const el = elById.get(id)
      if (el) el.style.top = `${nextY}px`
    }
    const finalHeight = Math.max(baseHeight, contentBottom + 24)
    surface.style.minHeight = `${finalHeight}px`
    if (slotRowEl) {
      slotRowEl.style.minHeight = `${finalHeight + 40}px`
    }
  }

  private createBlockAskButton(block: LayoutBlock, label: string): HTMLButtonElement {
    const askBtn = document.createElement('button')
    askBtn.type = 'button'
    askBtn.className = 'pr-block-ask-btn'
    askBtn.dataset.askBlockId = block.id
    askBtn.dataset.page = String(block.page)
    askBtn.textContent = label
    return askBtn
  }

  private setHighlightedBlock(blockId: string | null): void {
    if (this.activeHoverBlockId) {
      this.containerEl
        .querySelectorAll<HTMLElement>(`[data-block-id="${CSS.escape(this.activeHoverBlockId)}"]`)
        .forEach((el) => el.classList.remove('is-paired-hover'))
    }
    this.activeHoverBlockId = blockId
    if (blockId) {
      this.containerEl
        .querySelectorAll<HTMLElement>(`[data-block-id="${CSS.escape(blockId)}"]`)
        .forEach((el) => el.classList.add('is-paired-hover'))
    }
  }

  /* ---------------- Text Selection Popover ---------------- */

  private handleSelectionChange(): void {
    if (this.interactionMode !== 'select') {
      this.hideSelectionPopover()
      return
    }
    const sel = window.getSelection()
    if (!sel || sel.isCollapsed) {
      this.hideSelectionPopover()
      return
    }
    const text = sel.toString().replace(/\s+/g, ' ').trim()
    if (text.length < 3) {
      this.hideSelectionPopover()
      return
    }
    const anchorEl =
      sel.anchorNode instanceof HTMLElement ? sel.anchorNode : sel.anchorNode?.parentElement
    if (!anchorEl || !this.containerEl.contains(anchorEl)) {
      this.hideSelectionPopover()
      return
    }

    const pageEl = anchorEl.closest<HTMLElement>('[data-page]')
    const blockEl = anchorEl.closest<HTMLElement>('[data-block-id]')
    const page = Number(pageEl?.dataset.page || String(this.currentPage))
    const range = sel.getRangeAt(0)
    const rect = range.getBoundingClientRect()
    if (rect.width === 0 && rect.height === 0) return

    this.currentSelectionCtx = {
      page,
      text: text.slice(0, 1600),
      blockId: blockEl?.dataset.blockId,
      kind: 'selection',
    }
    this.showSelectionPopover(rect)
  }

  private showSelectionPopover(rect: DOMRect): void {
    if (!this.selectionPopoverEl) {
      const pop = document.createElement('div')
      pop.className = 'pr-selection-popover'
      pop.innerHTML = `
        <button type="button" class="is-primary" data-sel-act="add">添加到对话</button>
        <button type="button" data-sel-act="explain">解析</button>
        <button type="button" data-sel-act="copy">复制</button>
      `
      pop.addEventListener('mousedown', (ev) => ev.preventDefault())
      pop.addEventListener('click', (ev) => {
        const btn = (ev.target as HTMLElement | null)?.closest<HTMLButtonElement>('button[data-sel-act]')
        if (!btn || !this.currentSelectionCtx) return
        const act = btn.dataset.selAct
        const ctx = this.currentSelectionCtx
        if (act === 'copy') {
          void navigator.clipboard?.writeText?.(ctx.text)
          void window.DSHApp?.system?.copyText?.(ctx.text)
          this.callbacks.onToast?.('已复制选中文字', 'success')
        } else if (act === 'add' || act === 'explain') {
          this.callbacks.onSelectionAction?.(act, ctx)
        }
        window.getSelection()?.removeAllRanges()
        this.hideSelectionPopover()
      })
      document.body.appendChild(pop)
      this.selectionPopoverEl = pop
    }

    const pop = this.selectionPopoverEl
    pop.style.display = 'inline-flex'
    const popW = pop.offsetWidth || 220
    const popH = pop.offsetHeight || 34
    const preferTop = rect.top - popH - 8
    const top =
      preferTop >= 52
        ? preferTop
        : Math.min(window.innerHeight - popH - 12, Math.max(52, rect.bottom + 8))
    const maxLeft = Math.max(12, window.innerWidth - popW - 12)
    const left = Math.max(12, Math.min(maxLeft, Math.round(rect.left + rect.width / 2 - popW / 2)))
    pop.style.top = `${Math.round(top)}px`
    pop.style.left = `${left}px`
  }

  private hideSelectionPopover(): void {
    if (this.selectionPopoverEl) {
      this.selectionPopoverEl.style.display = 'none'
    }
    this.currentSelectionCtx = null
  }

  /* ---------------- 100% Pure Direct LLM Concurrent Translation Pool (ZERO DSH SESSIONS!) ---------------- */

  private clearErrorToastState(): void {
    if (this.errorToastTimer) {
      clearTimeout(this.errorToastTimer)
      this.errorToastTimer = null
    }
    this.pendingErrorToastPages.clear()
    this.pendingErrorToastMsg = ''
  }

  /**
   * Coalesces burst translation failures across concurrent pages into a single deduplicated toast
   * instead of flooding up to 8 identical error toasts at once.
   */
  private reportTranslationErrorToast(page: number, errMsg: string): void {
    this.pendingErrorToastPages.add(page)
    this.pendingErrorToastMsg = errMsg
    if (this.errorToastTimer) return

    this.errorToastTimer = setTimeout(() => {
      this.errorToastTimer = null
      const pages = Array.from(this.pendingErrorToastPages).sort((a, b) => a - b)
      const msg = this.pendingErrorToastMsg
      this.pendingErrorToastPages.clear()
      this.pendingErrorToastMsg = ''
      if (pages.length === 0) return

      const now = Date.now()
      const toastKey = msg.slice(0, 120)
      if (toastKey === this.lastErrorToastKey && now - this.lastErrorToastAt < 4000) {
        return
      }
      this.lastErrorToastAt = now
      this.lastErrorToastKey = toastKey

      if (pages.length === 1) {
        this.callbacks.onToast?.(`第 ${pages[0]} 页翻译失败：${msg}`, 'error')
      } else {
        const preview = pages.slice(0, 3).join('、')
        const label =
          pages.length <= 3
            ? `第 ${preview} 页翻译失败：${msg}`
            : `第 ${preview} 等 ${pages.length} 页翻译失败：${msg}`
        this.callbacks.onToast?.(label, 'error')
      }
    }, 260)
  }

  private async syncMaxConcurrencyFromBridge(force = false): Promise<void> {
    if (!force && this.concurrencySynced) return
    if (this.concurrencySyncPromise) return this.concurrencySyncPromise
    const pending = (async () => {
      try {
        const res = await window.DSHApp?.llm?.getModels?.()
        const bridgeMax = res?.llmQueue?.maxConcurrency
        if (typeof bridgeMax === 'number' && Number.isFinite(bridgeMax) && bridgeMax > 0) {
          this.bridgeMaxConcurrency = Math.max(1, Math.min(100, Math.floor(bridgeMax)))
        }
        this.concurrencySynced = true
        if (
          this.translateQueue.length > 0 &&
          this.inFlightPages.size < this.getEffectiveConcurrency()
        ) {
          this.drainTranslationQueue()
        }
      } catch {
        // Keep current bridgeMaxConcurrency (defaults to 20, matching App Center's llmMaxConcurrency)
      }
    })()
    this.concurrencySyncPromise = pending
    try {
      await pending
    } finally {
      if (this.concurrencySyncPromise === pending) {
        this.concurrencySyncPromise = null
      }
    }
  }

  private notifyTranslatingCount(): void {
    this.callbacks.onTranslatingCountChange?.(this.inFlightPages.size, this.translateQueue.length)
  }

  private enqueueSaveTranslationStore(): Promise<void> {
    const store = this.translationStore
    if (!store) return Promise.resolve()
    if (this.savePending) {
      return this.saveChainPromise
    }
    this.savePending = true
    const targetPaperId = store.paperId
    const nextSave = this.saveChainPromise
      .catch(() => {
        // isolate prior write failure so subsequent saves always proceed
      })
      .then(async () => {
        this.savePending = false
        if (!this.translationStore || this.translationStore.paperId !== targetPaperId) return
        await saveTranslationStore(this.translationStore)
      })
    this.saveChainPromise = nextSave
    return nextSave
  }

  private isPageNearViewport(pageNum: number): boolean {
    const slot = this.slots.get(pageNum)
    if (!slot) return false
    if (slot.renderedMode !== null) return true
    if (Math.abs(pageNum - this.currentPage) <= 2) return true
    const scrollViewport = this.containerEl.parentElement
    if (!scrollViewport) return false
    const vRect = scrollViewport.getBoundingClientRect()
    const r = slot.rowEl.getBoundingClientRect()
    return r.bottom >= vRect.top - 520 && r.top <= vRect.bottom + 520
  }

  private schedulePageTranslation(page: number): void {
    if (!this.currentPaper || !this.translationStore) return
    // Cap automatic scroll-ahead prefetch to current page + immediate next page (max 2)
    // so casual scrolling never burns tokens translating 8-15 skipped pages.
    // Users who want full-document concurrency can click "并发译全文".
    const windowPages: number[] = []
    for (const offset of [0, 1]) {
      const p = page + offset
      if (p >= 1 && p <= this.numPages && !windowPages.includes(p)) {
        windowPages.push(p)
      }
    }
    const windowSet = new Set(windowPages)

    // Evict stale auto-prefetched pages that the user scrolled past (never evict explicit manual/bulk pages)
    const keptQueue: number[] = []
    for (const queuedPage of this.translateQueue) {
      if (windowSet.has(queuedPage) || this.manualBulkPages.has(queuedPage)) {
        keptQueue.push(queuedPage)
      } else {
        if (this.pageStatuses.get(queuedPage) === 'queued') {
          this.pageStatuses.delete(queuedPage)
          this.callbacks.onTranslateStatusChange?.(queuedPage, 'idle')
          this.updateSlotStatusBadge(queuedPage)
        }
      }
    }

    const prioritized: number[] = []
    for (const p of windowPages) {
      const existing = this.translationStore.pages[p]
      if (existing && Object.keys(existing.blocks).length > 0) continue
      if (this.inFlightPages.has(p)) continue
      if (!prioritized.includes(p)) prioritized.push(p)
    }

    const prioritizedSet = new Set(prioritized)
    this.translateQueue = [
      ...prioritized,
      ...keptQueue.filter((p) => !prioritizedSet.has(p)),
    ]

    for (const p of prioritized) {
      this.pageErrors.delete(p)
      this.pageStatuses.set(p, 'queued')
      this.callbacks.onTranslateStatusChange?.(p, 'queued')
      this.updateSlotStatusBadge(p)
    }

    this.notifyTranslatingCount()
    if (this.translateQueue.length === 0) return
    if (!this.concurrencySynced) {
      void this.syncMaxConcurrencyFromBridge().then(() => this.drainTranslationQueue())
    } else {
      this.drainTranslationQueue()
    }
  }

  private enqueueTranslation(page: number, highPriority: boolean): void {
    if (!this.currentPaper || !this.translationStore) return
    const existing = this.translationStore.pages[page]
    if (existing && Object.keys(existing.blocks).length > 0) return
    if (this.inFlightPages.has(page)) return

    this.translateQueue = this.translateQueue.filter((p) => p !== page)
    if (highPriority) {
      this.translateQueue.unshift(page)
    } else {
      this.translateQueue.push(page)
    }
    this.pageErrors.delete(page)
    this.pageStatuses.set(page, 'queued')
    this.callbacks.onTranslateStatusChange?.(page, 'queued')
    this.updateSlotStatusBadge(page)
    this.notifyTranslatingCount()

    if (!this.concurrencySynced) {
      void this.syncMaxConcurrencyFromBridge().then(() => this.drainTranslationQueue())
    } else {
      this.drainTranslationQueue()
    }
  }

  private async capturePageJpegForVlm(pageNum: number): Promise<string | null> {
    const existingCanvas = this.slots.get(pageNum)?.canvas
    if (
      existingCanvas &&
      existingCanvas.width > 0 &&
      existingCanvas.height > 0 &&
      Math.max(existingCanvas.width, existingCanvas.height) >= 960
    ) {
      return encodeCanvasForVlmJpeg(existingCanvas, 1280, 0.82)
    }
    if (!this.pdfDoc) return null
    try {
      const pdfPage = await this.pdfDoc.getPage(pageNum)
      const viewport = pdfPage.getViewport({ scale: 1.5 })
      const offscreen = document.createElement('canvas')
      offscreen.width = Math.max(1, Math.round(viewport.width))
      offscreen.height = Math.max(1, Math.round(viewport.height))
      const ctx = offscreen.getContext('2d')
      if (!ctx) return null
      ctx.fillStyle = '#FFFFFF'
      ctx.fillRect(0, 0, offscreen.width, offscreen.height)
      await pdfPage.render({ canvasContext: ctx, viewport }).promise
      return encodeCanvasForVlmJpeg(offscreen, 1280, 0.82)
    } catch {
      if (existingCanvas && existingCanvas.width > 0 && existingCanvas.height > 0) {
        return encodeCanvasForVlmJpeg(existingCanvas, 1280, 0.82)
      }
      return null
    }
  }

  private drainTranslationQueue(): void {
    const gen = this.translateGeneration
    const limit = this.getEffectiveConcurrency()
    while (
      gen === this.translateGeneration &&
      this.inFlightPages.size < limit &&
      this.translateQueue.length > 0
    ) {
      const page = this.translateQueue.shift()!
      if (!this.currentPaper || !this.translationStore) break
      if (this.inFlightPages.has(page)) continue
      if (
        this.translationStore.pages[page] &&
        Object.keys(this.translationStore.pages[page].blocks).length > 0
      ) {
        continue
      }

      this.inFlightPages.add(page)
      void this.runTranslateWorker(page, gen)
    }
    this.notifyTranslatingCount()
  }

  private async runTranslateWorker(page: number, gen: number): Promise<void> {
    try {
      if (gen !== this.translateGeneration || !this.currentPaper || !this.translationStore) return

      this.pageStatuses.set(page, 'translating')
      this.callbacks.onTranslateStatusChange?.(page, 'translating')
      this.updateSlotStatusBadge(page)
      if (this.isPageNearViewport(page)) {
        await this.renderPage(page, true)
      }

      let layout = await this.ensurePageLayout(page)
      if (!layout || gen !== this.translateGeneration || !this.currentPaper || !this.translationStore) {
        return
      }

      // Complex / scanned page enhancement:
      // 1. Scanned/garbled PDFs are already recognized via cached DeepSeek Official OCR inside `ensurePageLayout()`
      //    (`layout.ocrSourced === true`) — zero extra OCR or VLM calls needed here!
      // 2. For born-digital pages with intact `pdf.js` text blocks, `layout-engine.ts` v3 + `pdf-graphics.ts`
      //    already handle standard figures, tables, and formulas deterministically offline. Avoid firing wasted
      //    per-page OCR or VLM calls on clean born-digital figure/table pages; only invoke VLM layout refinement
      //    when genuine structural overlap/fragmentation defects are detected (`region-text-overlap` / `tiny-fragments`).
      let vlmRefined = this.vlmRefinedPages.has(page)
      let vlmRefinement =
        this.pageVlmRefinements.get(page) ?? this.translationStore.pages[page]?.vlmRefinement
      const ocrSucceeded = Boolean(layout.ocrSourced || this.ocrEnhancedPages.has(page))
      const graphics = this.pageGraphics.get(page)
      const assist = shouldUseVlmLayoutAssist(layout, graphics)
      const hasStructuralLayoutDefect = assist.reasons.some(
        (reason) => reason === 'region-text-overlap' || reason === 'tiny-fragments',
      )

      if (
        assist.needed &&
        hasStructuralLayoutDefect &&
        !ocrSucceeded &&
        getVlmCapabilityState() !== 'unsupported' &&
        !vlmRefined &&
        !this.vlmAttemptedPages.has(page)
      ) {
        this.vlmAttemptedPages.add(page)
        this.vlmActivePages.add(page)
        this.updateSlotStatusBadge(page)
        try {
          const pageJpeg = await this.capturePageJpegForVlm(page)
          if (gen !== this.translateGeneration || !this.currentPaper) return
          if (pageJpeg) {
            const vlmRes = await refinePageLayoutWithVlmDetailed({
              page,
              paperTitle: this.currentPaper.title,
              layout,
              pageImageDataUrl: pageJpeg,
            })
            if (gen !== this.translateGeneration) return
            if (vlmRes.status === 'applied' && vlmRes.refinement) {
              vlmRefinement = vlmRes.refinement
              this.pageVlmRefinements.set(page, vlmRes.refinement)
              layout = applyVlmLayoutRefinement(layout, vlmRes.refinement)
              this.layouts.set(page, layout)
              this.vlmRefinedPages.add(page)
              if (vlmRes.modelName) this.vlmModelByPage.set(page, vlmRes.modelName)
              vlmRefined = true
            } else if (vlmRes.status === 'checked') {
              this.vlmRefinedPages.add(page)
              if (vlmRes.modelName) this.vlmModelByPage.set(page, vlmRes.modelName)
              vlmRefined = true
            }
          }
        } finally {
          this.vlmActivePages.delete(page)
          if (gen === this.translateGeneration) {
            this.updateSlotStatusBadge(page)
          }
        }
      }

      const targets = layout.blocks.filter((b) => b.translatable && b.text.length >= 3)
      if (targets.length === 0) {
        if (vlmRefinement || vlmRefined || ocrSucceeded) {
          this.translationStore.pages[page] = {
            page,
            translatedAt: new Date().toISOString(),
            layoutVersion: CURRENT_LAYOUT_VERSION,
            targetLanguage: this.targetLanguage,
            ...(vlmRefined ? { vlmRefined: true } : {}),
            ...(vlmRefinement ? { vlmRefinement } : {}),
            ...(ocrSucceeded ? { ocrEnhanced: true } : {}),
            blocks: {},
          }
          await this.enqueueSaveTranslationStore()
          if (gen !== this.translateGeneration || !this.translationStore) return
        }
        this.translationVersions.set(page, (this.translationVersions.get(page) ?? 0) + 1)
        this.pageStatuses.set(page, 'done')
        this.callbacks.onTranslateStatusChange?.(page, 'done')
        this.updateSlotStatusBadge(page)
        if (this.isPageNearViewport(page)) {
          await this.renderPage(page, true)
        }
        return
      }

      // STRICT pure Direct LLM API (`DSHApp.llm.complete({ role: 'auxiliary' })`) — ZERO sessions!
      const parsedMap = await translatePageBlocksPureLlm(
        this.currentPaper.title,
        page,
        targets,
        undefined,
        this.targetLanguage,
      )
      if (gen !== this.translateGeneration || !this.translationStore) return

      this.translationStore.pages[page] = {
        page,
        translatedAt: new Date().toISOString(),
        layoutVersion: CURRENT_LAYOUT_VERSION,
        targetLanguage: this.targetLanguage,
        ...(vlmRefined ? { vlmRefined: true } : {}),
        ...(vlmRefinement ? { vlmRefinement } : {}),
        ...(ocrSucceeded ? { ocrEnhanced: true } : {}),
        blocks: parsedMap,
      }
      await this.enqueueSaveTranslationStore()
      if (gen !== this.translateGeneration || !this.translationStore) return

      const translatedPages = Object.keys(this.translationStore.pages)
        .map((k) => Number(k))
        .filter((n) => Number.isFinite(n) && n > 0)
        .sort((a, b) => a - b)
      this.callbacks.onTranslatedPagesChange?.(translatedPages)

      this.translationVersions.set(page, (this.translationVersions.get(page) ?? 0) + 1)
      this.pageStatuses.set(page, 'done')
      this.pageErrors.delete(page)
      this.callbacks.onTranslateStatusChange?.(page, 'done')
      this.updateSlotStatusBadge(page)
      if (this.isPageNearViewport(page)) {
        await this.renderPage(page, true)
      }
    } catch (err) {
      if (gen !== this.translateGeneration) return
      const errMsg = err instanceof Error ? err.message : String(err)
      console.warn(`[paper-reader] pure-API translate page ${page} failed:`, errMsg)
      this.pageErrors.set(page, errMsg)
      this.pageStatuses.set(page, 'error')
      this.callbacks.onTranslateStatusChange?.(page, 'error')
      this.updateSlotStatusBadge(page)
      this.reportTranslationErrorToast(page, errMsg)
    } finally {
      this.vlmActivePages.delete(page)
      this.ocrActivePages.delete(page)
      if (gen === this.translateGeneration) {
        this.inFlightPages.delete(page)
        this.notifyTranslatingCount()
        this.drainTranslationQueue()
      }
    }
  }

  private renderVlmBadgeHtml(pageNum: number): string {
    if (this.ocrActivePages.has(pageNum)) {
      return '<span class="pr-meta-pill pr-vlm-pill is-running" data-vlm-pill="1" title="DeepSeek 官方 OCR 正在识别本页版面与公式">OCR 识别中…</span>'
    }
    if (this.vlmActivePages.has(pageNum)) {
      return '<span class="pr-meta-pill pr-vlm-pill is-running" data-vlm-pill="1" title="视觉模型正在核对本页图表、算法框与公式边界">视觉排版中…</span>'
    }
    if (this.ocrEnhancedPages.has(pageNum)) {
      return '<span class="pr-meta-pill pr-vlm-pill is-done" data-vlm-pill="1" title="已通过 DeepSeek 官方 OCR 识别并本地缓存">OCR 已校</span>'
    }
    if (this.vlmRefinedPages.has(pageNum)) {
      const modelName = this.vlmModelByPage.get(pageNum)
      const tip = modelName
        ? `已通过视觉模型 (${escapeHtml(modelName)}) 校准本页版面结构`
        : '已通过视觉模型校准本页版面结构'
      return `<span class="pr-meta-pill pr-vlm-pill is-done" data-vlm-pill="1" title="${tip}">视觉已校</span>`
    }
    return ''
  }

  private renderSheetEmptyStateHtml(page: number, status: PageTranslateStatus): string {
    if (this.ocrActivePages.has(page)) {
      return `
        <div class="pr-sheet-state-badge">
          <span class="pr-dot-pulse"></span>
          <span>DeepSeek OCR 识别第 ${page} 页…</span>
        </div>
        <p class="pr-sheet-state-hint">正在识别扫描件与复杂版面（表格/公式），识别结果将永久缓存到本地以加速后续阅读。</p>
      `
    }
    if (this.vlmActivePages.has(page)) {
      return `
        <div class="pr-sheet-state-badge">
          <span class="pr-dot-pulse"></span>
          <span>视觉排版校准第 ${page} 页…</span>
        </div>
        <p class="pr-sheet-state-hint">正在调用视觉模型核对图表、算法框与公式边界，校准完成后立即并发生成中文译文。</p>
      `
    }
    if (status === 'translating' || status === 'queued') {
      const vlmDone = this.vlmRefinedPages.has(page)
      return `
        <div class="pr-sheet-state-badge">
          <span class="pr-dot-pulse"></span>
          <span>${status === 'translating' ? `正在翻译第 ${page} 页…` : `等待并发翻译第 ${page} 页`}</span>
        </div>
        <p class="pr-sheet-state-hint">${
          vlmDone
            ? '已完成视觉版面校准，纯 API 辅助模型正在保留原始栏宽与 KaTeX 公式生成译文。'
            : '纯 API 辅助模型并发翻译并保留原始栏宽、KaTeX 公式与条件词，完成后自动缓存到本地。'
        }</p>
      `
    }
    if (status === 'error') {
      const detail = this.pageErrors.get(page) || '纯 API 模型请求失败，请检查网络或全局辅助模型配置后重试。'
      return `
        <div class="pr-sheet-state-title">第 ${page} 页翻译失败</div>
        <p class="pr-sheet-state-hint">${detail.replace(/[<>&]/g, '')}</p>
        <button type="button" class="pr-sheet-retry-btn" data-page-action="retranslate" data-page="${page}">重新翻译此页</button>
      `
    }
    return `
      <div class="pr-sheet-state-title">第 ${page} 页保留排版译文</div>
      <p class="pr-sheet-state-hint">点击下方按钮即刻生成中文对照页，图表原位保留，公式通过 KaTeX 清晰渲染。</p>
      <button type="button" class="pr-sheet-retry-btn" data-page-action="retranslate" data-page="${page}">翻译第 ${page} 页</button>
    `
  }

  private updateSlotStatusBadge(page: number): void {
    const slot = this.slots.get(page)
    if (!slot) return
    const status = this.pageStatuses.get(page) ?? 'idle'
    const pill = slot.rowEl.querySelector<HTMLElement>('.pr-status-pill')
    if (pill) {
      pill.dataset.status = status
      pill.textContent = this.formatStatusLabel(status)
    }

    const barLeft = slot.rowEl.querySelector<HTMLElement>('.pr-page-bar-left')
    if (barLeft) {
      const existingVlm = barLeft.querySelector<HTMLElement>('[data-vlm-pill]')
      const nextHtml = this.renderVlmBadgeHtml(page)
      if (nextHtml) {
        if (existingVlm) {
          existingVlm.outerHTML = nextHtml
        } else {
          barLeft.insertAdjacentHTML('beforeend', nextHtml)
        }
      } else if (existingVlm) {
        existingVlm.remove()
      }
    }

    const sheetState = slot.rowEl.querySelector<HTMLElement>('.pr-sheet-state')
    if (sheetState) {
      sheetState.innerHTML = this.renderSheetEmptyStateHtml(page, status)
    }
  }

  private formatStatusLabel(status: PageTranslateStatus): string {
    switch (status) {
      case 'done':
        return '已翻译'
      case 'translating':
        return '正在翻译…'
      case 'queued':
        return '等待翻译'
      case 'error':
        return '翻译失败'
      default:
        return '未翻译'
    }
  }
}
