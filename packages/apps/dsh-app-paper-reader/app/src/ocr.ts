/**
 * DeepSeek Official OCR Pipeline (`DSHApp.ocr.recognize`) for Scanned & Complex PDFs.
 *
 * ZERO DSH SESSIONS:
 *   Strictly uses `DSHApp.ocr.recognize({ purpose: 'rich_layout_recognition', ... })`
 *   with persistent per-paper disk/localStorage caching (`library/<paperId>/ocr-cache.json`)
 *   so recognized pages NEVER re-run OCR on revisit.
 *
 * Strategy:
 *   1. Clean born-digital text pages keep ultra-fast offline `pdf.js` extraction (0 OCR calls).
 *   2. Scanned / garbled PDFs (detected on pages 1-2 via `assessPdfTextQuality`) run a SINGLE
 *      document-level `DSHApp.ocr.recognize({ filePath, purpose: 'rich_layout_recognition' })`
 *      returning all `pages[]` at once instead of N fragmented per-page VLM calls!
 *   3. Individual scanned pages or born-digital complex layout pages (tables/formulas/figures)
 *      prefer cached per-page `DSHApp.ocr.recognize({ dataUrl, purpose: 'rich_layout_recognition' })`,
 *      preventing blocking VLM timeout retries once OCR succeeds.
 *   4. Gracefully degrades to offline `pdf.js` (+ VLM assist if available) when OCR API is
 *      unavailable (e.g. non-DeepSeek provider / `MISSING_CREDENTIAL`).
 */
import { uint8ArrayToBase64 } from './arxiv.ts'
import type { DshOcrRecognizeResult } from './env.d.ts'
import type {
  LayoutBlock,
  LayoutBlockKind,
  OcrCachedPage,
  PageGraphicsData,
  PageLayout,
  RawTextItem,
} from './types.ts'

export type OcrCapabilityState = 'unknown' | 'supported' | 'unsupported'

export interface PdfTextQualityAssessment {
  meaningfulCharCount: number
  totalCharCount: number
  garbledRatio: number
  largeRasterImageRatio: number
  isSparse: boolean
  isGarbled: boolean
  needsOcr: boolean
  reason?: string
}

export interface OcrRecognizedPageMapEntry {
  page: number
  text: string
  finishReason?: string
}

let ocrCapability: OcrCapabilityState = 'unknown'
const ocrDocumentInFlight = new Map<string, Promise<Map<number, OcrRecognizedPageMapEntry> | null>>()
const ocrDocumentFailedPapers = new Set<string>()
const ocrPageFailedKeys = new Set<string>()

export function getOcrCapabilityState(): OcrCapabilityState {
  return ocrCapability
}

export function resetOcrCapabilityCache(): void {
  ocrCapability = 'unknown'
  ocrDocumentInFlight.clear()
  ocrDocumentFailedPapers.clear()
  ocrPageFailedKeys.clear()
}

export function isOcrApiAvailable(): boolean {
  return (
    ocrCapability !== 'unsupported' &&
    typeof window !== 'undefined' &&
    typeof window.DSHApp?.ocr?.recognize === 'function'
  )
}

export function isOcrUnavailableError(err: unknown): boolean {
  const rec =
    err && typeof err === 'object'
      ? (err as { code?: unknown; status?: unknown; message?: unknown })
      : null
  const code = String(rec?.code ?? '').trim().toUpperCase()
  const status = typeof rec?.status === 'number' ? rec.status : undefined
  const msg = err instanceof Error ? err.message : String(rec?.message ?? err ?? '')

  if (
    /^(?:MISSING_CREDENTIAL|OCR_UNAVAILABLE|UNSUPPORTED_PROVIDER|NOT_IMPLEMENTED|FORBIDDEN|UNAUTHORIZED|NOT_FOUND)$/.test(
      code,
    )
  ) {
    return true
  }
  if (status === 401 || status === 403 || status === 404 || status === 501 || status === 503) {
    return true
  }
  if (
    /missing.?credential|api.?key.*not.?configured|ocr.*not.?available|not.?configured|deepseek.*key/i.test(
      msg,
    )
  ) {
    return true
  }
  return false
}

const GARBLED_CHAR_RE = /[\uFFFD\u0000-\u0008\u000B\u000C\u000E-\u001F\uE000-\uF8FF]/g
const CID_GARBAGE_RE = /\(cid:\d+\)/gi
const MEANINGFUL_CHAR_RE = /[A-Za-z0-9\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g

/**
 * Evaluates whether `pdf.js` extracted usable text on a page or whether the page
 * is scanned / image-only / CMap-garbled and needs DeepSeek Official OCR.
 */
export function assessPdfTextQuality(
  rawItems: RawTextItem[],
  layout: Pick<PageLayout, 'width' | 'height' | 'blocks'>,
  graphics?: PageGraphicsData,
): PdfTextQualityAssessment {
  const rawJoined = rawItems.map((it) => it.str || '').join(' ')
  const blockJoined = layout.blocks
    .filter((b) => b.kind !== 'header-footer')
    .map((b) => b.text)
    .join(' ')
  const sample = blockJoined.length > 0 ? blockJoined : rawJoined
  const compact = sample.replace(/\s+/g, '')
  const totalCharCount = compact.length

  const cidMatches = sample.match(CID_GARBAGE_RE)
  const cidCount = cidMatches ? cidMatches.length : 0
  const cleanedForMeaning = sample.replace(CID_GARBAGE_RE, '')
  const meaningfulMatches = cleanedForMeaning.match(MEANINGFUL_CHAR_RE)
  const meaningfulCharCount = meaningfulMatches ? meaningfulMatches.length : 0

  const garbledMatches = compact.match(GARBLED_CHAR_RE)
  const garbledCount = (garbledMatches ? garbledMatches.length : 0) + cidCount * 4
  const garbledRatio = totalCharCount > 0 ? Math.min(1, garbledCount / totalCharCount) : 0

  const pageArea = Math.max(1, layout.width * layout.height)
  let largeRasterImageRatio = 0
  if (graphics?.images && graphics.images.length > 0) {
    for (const img of graphics.images) {
      const ratio = (Math.max(0, img.width) * Math.max(0, img.height)) / pageArea
      if (ratio > largeRasterImageRatio) largeRasterImageRatio = ratio
    }
  }

  const isGarbled =
    (totalCharCount >= 16 && garbledRatio >= 0.22) ||
    (cidCount >= 5 && cidCount * 5 >= Math.max(12, meaningfulCharCount))
  const isSparse =
    meaningfulCharCount < 40 || (meaningfulCharCount < 120 && largeRasterImageRatio >= 0.35)

  const needsOcr = isGarbled || isSparse
  const reason = isGarbled
    ? `garbled-text:${Math.round(garbledRatio * 100)}%`
    : meaningfulCharCount < 40
      ? `empty-or-scanned:${meaningfulCharCount}chars`
      : isSparse
        ? `image-heavy-sparse:${meaningfulCharCount}chars`
        : undefined

  return {
    meaningfulCharCount,
    totalCharCount,
    garbledRatio,
    largeRasterImageRatio,
    isSparse,
    isGarbled,
    needsOcr,
    reason,
  }
}

/**
 * Decides whether the whole PDF appears to be a scanned / image-based document
 * based on text quality metrics of the first 1-2 pages.
 */
export function isDocumentLikelyScanned(assessments: PdfTextQualityAssessment[]): boolean {
  if (assessments.length === 0) return false
  const scannedCount = assessments.filter((a) => a.needsOcr).length
  if (scannedCount === assessments.length) return true
  const avgChars =
    assessments.reduce((sum, a) => sum + a.meaningfulCharCount, 0) / assessments.length
  return scannedCount >= 1 && avgChars < 80
}

/**
 * Normalizes `DSHApp.ocr.recognize` `pages[]` into a 1-based page number map.
 * Handles both 0-based (`index: 0, 1, 2`) and 1-based (`index: 1, 2, 3`) responses safely.
 */
export function normalizeOcrPages(
  res: DshOcrRecognizeResult | null | undefined,
): Map<number, OcrRecognizedPageMapEntry> {
  const out = new Map<number, OcrRecognizedPageMapEntry>()
  if (!res || !res.ok) return out

  const rawPages = Array.isArray(res.pages) ? res.pages : []
  if (rawPages.length === 0) {
    if (typeof res.fullText === 'string' && res.fullText.trim()) {
      out.set(1, { page: 1, text: res.fullText.trim() })
    }
    return out
  }

  const hasZeroIndex = rawPages.some((p) => typeof p?.index === 'number' && p.index === 0)
  for (let i = 0; i < rawPages.length; i += 1) {
    const item = rawPages[i]
    if (!item || typeof item !== 'object') continue
    const rawIdx = typeof item.index === 'number' && Number.isFinite(item.index) ? item.index : i
    const pageNum = hasZeroIndex ? rawIdx + 1 : rawIdx >= 1 ? rawIdx : i + 1
    const text = typeof item.text === 'string' ? item.text.trim() : ''
    if (!text) continue
    out.set(pageNum, {
      page: pageNum,
      text,
      finishReason: item.finishReason,
    })
  }
  return out
}

interface ParsedOcrSegment {
  kind: LayoutBlockKind
  text: string
  translatable: boolean
  fontSize: number
  align?: 'left' | 'center' | 'right'
  mathRatio: number
}

function stripSimpleHtmlTags(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/tr>/gi, '\n')
    .replace(/<\/(?:td|th)>/gi, ' | ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

/**
 * Splits rich-layout Markdown/LaTeX OCR text into clean semantic segments
 * (`title`, `heading`, `caption`, `list-item`, `formula`, `table`, `paragraph`).
 */
function parseOcrMarkdownSegments(ocrText: string, pageNum: number): ParsedOcrSegment[] {
  const normalized = String(ocrText ?? '')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .trim()
  if (!normalized) return []

  const lines = normalized.split('\n')
  const segments: ParsedOcrSegment[] = []
  let i = 0
  let seenTitle = false

  const flushParagraph = (buf: string[]) => {
    const joined = buf
      .map((l) => l.trim())
      .filter(Boolean)
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim()
    buf.length = 0
    if (!joined) return

    const isCaption = /^(?:Figure|Fig\.?|Table|Tab\.?|Algorithm|图|表)\s*\d+/i.test(joined)
    const isList = /^(?:[-*•]|\d+[.)])\s+/.test(joined)
    const kind: LayoutBlockKind = isCaption ? 'caption' : isList ? 'list-item' : 'paragraph'
    segments.push({
      kind,
      text: joined,
      translatable: true,
      fontSize: isCaption ? 9.5 : 10.5,
      mathRatio: joined.includes('$') ? 0.25 : 0,
    })
  }

  const paraBuf: string[] = []

  while (i < lines.length) {
    const rawLine = lines[i]
    const trimmed = rawLine.trim()

    if (!trimmed) {
      flushParagraph(paraBuf)
      i += 1
      continue
    }

    // Fenced code / math blocks
    if (/^```/.test(trimmed)) {
      flushParagraph(paraBuf)
      const blockLines: string[] = []
      i += 1
      while (i < lines.length && !/^```/.test(lines[i].trim())) {
        blockLines.push(lines[i])
        i += 1
      }
      if (i < lines.length) i += 1
      const content = blockLines.join('\n').trim()
      if (content) {
        segments.push({
          kind: 'paragraph',
          text: content,
          translatable: true,
          fontSize: 9.5,
          mathRatio: 0.1,
        })
      }
      continue
    }

    // Display LaTeX math block `$$...$$` or `\[...\]`
    if (trimmed.startsWith('$$') || trimmed.startsWith('\\[')) {
      flushParagraph(paraBuf)
      const isBracket = trimmed.startsWith('\\[')
      const endToken = isBracket ? '\\]' : '$$'
      const mathLines: string[] = [trimmed]
      const singleLineClosed =
        trimmed.length > endToken.length * 2 && trimmed.endsWith(endToken)
      i += 1
      if (!singleLineClosed) {
        while (i < lines.length) {
          mathLines.push(lines[i].trim())
          const done = lines[i].trim().endsWith(endToken)
          i += 1
          if (done) break
        }
      }
      const formulaText = mathLines.join('\n').trim()
      segments.push({
        kind: 'formula',
        text: formulaText,
        translatable: false,
        fontSize: 10.5,
        align: 'center',
        mathRatio: 0.9,
      })
      continue
    }

    // HTML table block
    if (/^<table\b/i.test(trimmed)) {
      flushParagraph(paraBuf)
      const tableLines: string[] = [rawLine]
      i += 1
      while (i < lines.length && !/<\/table>/i.test(tableLines[tableLines.length - 1])) {
        tableLines.push(lines[i])
        i += 1
      }
      const cleanedTable = stripSimpleHtmlTags(tableLines.join('\n'))
      if (cleanedTable) {
        segments.push({
          kind: 'table',
          text: cleanedTable,
          translatable: true,
          fontSize: 9.2,
          mathRatio: 0.1,
        })
      }
      continue
    }

    // Markdown pipe table
    if (trimmed.startsWith('|') && trimmed.endsWith('|') && trimmed.includes('|')) {
      flushParagraph(paraBuf)
      const tableLines: string[] = []
      while (i < lines.length) {
        const cur = lines[i].trim()
        if (!cur || !cur.includes('|')) break
        // skip pure separator rows like |---|---|
        if (!/^\|?[\s:-]+(?:\|[\s:-]+)+\|?$/.test(cur)) {
          tableLines.push(cur.replace(/^\||\|$/g, '').trim())
        }
        i += 1
      }
      if (tableLines.length > 0) {
        segments.push({
          kind: 'table',
          text: tableLines.join('\n'),
          translatable: true,
          fontSize: 9.2,
          mathRatio: 0.1,
        })
      }
      continue
    }

    // Markdown heading (`#`, `##`, `###`, ...)
    const headingMatch = /^(#{1,6})\s+(.+)$/.exec(trimmed)
    if (headingMatch) {
      flushParagraph(paraBuf)
      const level = headingMatch[1].length
      const headingText = headingMatch[2].trim()
      const isTitle = pageNum === 1 && level === 1 && !seenTitle
      if (isTitle) seenTitle = true
      segments.push({
        kind: isTitle ? 'title' : 'heading',
        text: headingText,
        translatable: true,
        fontSize: isTitle ? 16 : level === 1 ? 13.5 : level === 2 ? 12 : 11,
        align: isTitle ? 'center' : 'left',
        mathRatio: 0,
      })
      i += 1
      continue
    }

    // Markdown image placeholders emitted by OCR (`![...](...)`) -> skip pure placeholder
    if (/^!\[[^\]]*\]\([^)]*\)$/.test(trimmed)) {
      flushParagraph(paraBuf)
      i += 1
      continue
    }

    // List item -> each item becomes its own block so translation preserves list structure
    if (/^(?:[-*•]|\d+[.)])\s+/.test(trimmed)) {
      flushParagraph(paraBuf)
      paraBuf.push(trimmed)
      flushParagraph(paraBuf)
      i += 1
      continue
    }

    paraBuf.push(trimmed)
    i += 1
  }

  flushParagraph(paraBuf)
  return segments
}

/**
 * Reconstructs a clean, reflow-friendly `PageLayout` from DeepSeek OCR Markdown text
 * for scanned / image-only / garbled PDF pages.
 */
export function buildLayoutFromOcrText(
  ocrText: string,
  pageNum: number,
  pageWidth: number,
  pageHeight: number,
): PageLayout {
  const safeW = Math.max(300, pageWidth || 612)
  const safeH = Math.max(400, pageHeight || 792)
  const marginX = Math.round(safeW * 0.08)
  const marginTop = Math.round(safeH * 0.06)
  const contentW = Math.max(200, safeW - marginX * 2)

  const segments = parseOcrMarkdownSegments(ocrText, pageNum)
  const blocks: LayoutBlock[] = []

  // Estimate proportional vertical positions inside the page so Side-by-Side reflow & box-select feel natural
  const estHeights = segments.map((seg) => {
    const charsPerLine = Math.max(22, Math.floor(contentW / Math.max(5.5, seg.fontSize * 0.56)))
    const explicitLines = seg.text.split('\n')
    let lineCount = 0
    for (const ln of explicitLines) {
      lineCount += Math.max(1, Math.ceil(ln.length / charsPerLine))
    }
    const lineHeight = Math.round(seg.fontSize * 1.42 * 10) / 10
    return { lineCount, lineHeight, rawH: Math.max(lineHeight, lineCount * lineHeight) }
  })

  const totalRawH = estHeights.reduce((sum, h) => sum + h.rawH + 10, 0)
  const availH = Math.max(200, safeH - marginTop * 2)
  const yScale = totalRawH > availH ? availH / totalRawH : 1

  let cursorY = marginTop
  for (let idx = 0; idx < segments.length; idx += 1) {
    const seg = segments[idx]
    const metric = estHeights[idx]
    const height = Math.max(14, Math.round(metric.rawH * yScale))
    blocks.push({
      id: `p${pageNum}-ocr-${idx + 1}`,
      page: pageNum,
      column: 0,
      kind: seg.kind,
      x: marginX,
      y: Math.round(cursorY),
      width: contentW,
      height,
      columnLeft: marginX,
      columnWidth: contentW,
      fontSize: seg.fontSize,
      lineHeight: metric.lineHeight,
      text: seg.text,
      mathRatio: seg.mathRatio,
      align: seg.align ?? 'left',
      translatable: seg.translatable,
      lineCount: metric.lineCount,
    })
    cursorY += height + Math.max(6, Math.round(10 * yScale))
  }

  return {
    page: pageNum,
    width: safeW,
    height: safeH,
    columnCount: 1,
    columnBounds: {
      full: { left: marginX, right: marginX + contentW, width: contentW },
      col0: { left: marginX, right: marginX + contentW, width: contentW },
    },
    medianFontSize: 10.5,
    blocks,
    nonTextRegions: [],
    ocrSourced: true,
    ocrText: ocrText.trim(),
  }
}

/**
 * Single document-level DeepSeek Official OCR call for scanned PDFs:
 * returns ALL recognized pages at once, coalesced per `paperId`, and caches failures for the session.
 */
export async function recognizeDocumentWithOcr(opts: {
  paperId: string
  filePath?: string | null
  pdfBytes?: Uint8Array | null
  signal?: AbortSignal
  timeoutMs?: number
}): Promise<Map<number, OcrRecognizedPageMapEntry> | null> {
  if (!isOcrApiAvailable()) return null
  if (ocrDocumentFailedPapers.has(opts.paperId)) return null

  const existing = ocrDocumentInFlight.get(opts.paperId)
  if (existing) return existing

  const promise = (async (): Promise<Map<number, OcrRecognizedPageMapEntry> | null> => {
    const ocr = window.DSHApp?.ocr
    if (!ocr?.recognize) return null
    try {
      const req = opts.filePath
        ? {
            filePath: opts.filePath,
            purpose: 'rich_layout_recognition' as const,
            timeoutMs: opts.timeoutMs ?? 120_000,
            signal: opts.signal,
          }
        : opts.pdfBytes
          ? {
              base64: uint8ArrayToBase64(opts.pdfBytes),
              fileName: `${opts.paperId}.pdf`,
              mimeType: 'application/pdf',
              purpose: 'rich_layout_recognition' as const,
              timeoutMs: opts.timeoutMs ?? 120_000,
              signal: opts.signal,
            }
          : null

      if (!req) return null
      const res = await ocr.recognize(req)
      const pages = normalizeOcrPages(res)
      if (pages.size > 0) {
        ocrCapability = 'supported'
        return pages
      }
      ocrDocumentFailedPapers.add(opts.paperId)
      return null
    } catch (err) {
      if (isOcrUnavailableError(err)) {
        ocrCapability = 'unsupported'
      } else {
        ocrDocumentFailedPapers.add(opts.paperId)
      }
      return null
    } finally {
      ocrDocumentInFlight.delete(opts.paperId)
    }
  })()

  ocrDocumentInFlight.set(opts.paperId, promise)
  return promise
}

/**
 * Per-page DeepSeek Official OCR call for an individual scanned or complex layout page.
 * Caches failures per `(paperId, page)` for the session so revisiting never spams retries.
 */
export async function recognizePageWithOcr(opts: {
  paperId: string
  page: number
  dataUrl: string
  signal?: AbortSignal
  timeoutMs?: number
}): Promise<OcrCachedPage | null> {
  if (!isOcrApiAvailable() || !opts.dataUrl) return null
  const failKey = `${opts.paperId}:${opts.page}`
  if (ocrPageFailedKeys.has(failKey)) return null

  const ocr = window.DSHApp?.ocr
  if (!ocr?.recognize) return null

  try {
    const res = await ocr.recognize({
      dataUrl: opts.dataUrl,
      fileName: `page-${opts.page}.jpg`,
      mimeType: 'image/jpeg',
      purpose: 'rich_layout_recognition',
      timeoutMs: opts.timeoutMs ?? 45_000,
      signal: opts.signal,
    })
    const pages = normalizeOcrPages(res)
    const first = pages.get(1) ?? Array.from(pages.values())[0]
    const text = first?.text || (typeof res?.fullText === 'string' ? res.fullText.trim() : '')
    if (!text) {
      ocrPageFailedKeys.add(failKey)
      return null
    }
    ocrCapability = 'supported'
    return {
      page: opts.page,
      text,
      source: 'page',
      purpose: 'rich_layout_recognition',
      recognizedAt: new Date().toISOString(),
      finishReason: first?.finishReason,
    }
  } catch (err) {
    if (isOcrUnavailableError(err)) {
      ocrCapability = 'unsupported'
    } else {
      ocrPageFailedKeys.add(failKey)
    }
    return null
  }
}
