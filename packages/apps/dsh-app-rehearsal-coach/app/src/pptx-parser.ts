/**
 * Pure TypeScript zero-dependency document & slide parser for 实战演练 (`rehearsal-coach`).
 *
 * Supports:
 *   - Real `.pptx` archives (ZIP reader + `DecompressionStream('deflate-raw')` + OOXML slide & speaker notes parser)
 *   - Real `.docx` archives (`word/document.xml` paragraph extraction for resumes / briefs)
 *   - Lightweight `.pdf` text extraction (literal/hex PDF text operators + FlateDecode streams with graceful fallback)
 *
 * Zero external dependencies — works identically in WebKit/Safari browser & Node 24 tests!
 */
import type { SlideCard } from './types.ts'

export interface ZipEntryInfo {
  name: string
  compressionMethod: number
  compressedSize: number
  uncompressedSize: number
  localHeaderOffset: number
}

const textDecoderUtf8 = new TextDecoder('utf-8', { fatal: false })

export function base64ToUint8Array(base64: string): Uint8Array {
  const clean = String(base64 || '').replace(/^data:[^;]+;base64,/i, '').replace(/\s+/g, '')
  if (typeof Buffer !== 'undefined' && typeof Buffer.from === 'function') {
    const buf = Buffer.from(clean, 'base64')
    return new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength)
  }
  const binary = atob(clean)
  const out = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i += 1) {
    out[i] = binary.charCodeAt(i)
  }
  return out
}

function readU16LE(bytes: Uint8Array, offset: number): number {
  return (bytes[offset] ?? 0) | ((bytes[offset + 1] ?? 0) << 8)
}

function readU32LE(bytes: Uint8Array, offset: number): number {
  return (
    ((bytes[offset] ?? 0) |
      ((bytes[offset + 1] ?? 0) << 8) |
      ((bytes[offset + 2] ?? 0) << 16) |
      ((bytes[offset + 3] ?? 0) << 24)) >>>
    0
  )
}

/**
 * Parses ZIP Central Directory entries from raw archive bytes.
 */
export function listZipEntries(bytes: Uint8Array): ZipEntryInfo[] {
  if (bytes.length < 22) return []

  // Locate End of Central Directory (EOCD) signature 0x06054b50 from the tail
  const minPos = Math.max(0, bytes.length - 65557)
  let eocdOffset = -1
  for (let i = bytes.length - 22; i >= minPos; i -= 1) {
    if (
      bytes[i] === 0x50 &&
      bytes[i + 1] === 0x4b &&
      bytes[i + 2] === 0x05 &&
      bytes[i + 3] === 0x06
    ) {
      eocdOffset = i
      break
    }
  }
  if (eocdOffset < 0) return []

  const totalEntries = readU16LE(bytes, eocdOffset + 10)
  const cdSize = readU32LE(bytes, eocdOffset + 12)
  const cdOffset = readU32LE(bytes, eocdOffset + 16)
  if (cdOffset + cdSize > bytes.length) return []

  const entries: ZipEntryInfo[] = []
  let ptr = cdOffset
  for (let i = 0; i < totalEntries && ptr + 46 <= bytes.length; i += 1) {
    if (
      bytes[ptr] !== 0x50 ||
      bytes[ptr + 1] !== 0x4b ||
      bytes[ptr + 2] !== 0x01 ||
      bytes[ptr + 3] !== 0x02
    ) {
      break
    }
    const compressionMethod = readU16LE(bytes, ptr + 10)
    const compressedSize = readU32LE(bytes, ptr + 20)
    const uncompressedSize = readU32LE(bytes, ptr + 24)
    const nameLen = readU16LE(bytes, ptr + 28)
    const extraLen = readU16LE(bytes, ptr + 30)
    const commentLen = readU16LE(bytes, ptr + 32)
    const localHeaderOffset = readU32LE(bytes, ptr + 42)
    const name = textDecoderUtf8.decode(bytes.subarray(ptr + 46, ptr + 46 + nameLen))

    entries.push({
      name,
      compressionMethod,
      compressedSize,
      uncompressedSize,
      localHeaderOffset,
    })

    ptr += 46 + nameLen + extraLen + commentLen
  }

  return entries
}

async function inflateBytes(compressed: Uint8Array, format: 'deflate-raw' | 'deflate'): Promise<Uint8Array> {
  if (typeof DecompressionStream !== 'function') {
    throw new Error('当前运行环境不支持 DecompressionStream 解压')
  }
  const ds = new DecompressionStream(format)
  const writer = ds.writable.getWriter()
  // Copy into a fresh ArrayBuffer-backed Uint8Array so TypeScript strict BufferSource checks pass
  const safeCopy = new Uint8Array(compressed.byteLength)
  safeCopy.set(compressed)
  const writePromise = writer.write(safeCopy).then(() => writer.close())
  const reader = ds.readable.getReader()
  const chunks: Uint8Array[] = []
  let totalLen = 0

  while (true) {
    const { value, done } = await reader.read()
    if (done) break
    if (value) {
      chunks.push(value)
      totalLen += value.byteLength
    }
  }
  await writePromise

  const merged = new Uint8Array(totalLen)
  let offset = 0
  for (const c of chunks) {
    merged.set(c, offset)
    offset += c.byteLength
  }
  return merged
}

export async function extractZipEntryBytes(
  bytes: Uint8Array,
  entry: ZipEntryInfo,
): Promise<Uint8Array> {
  const lh = entry.localHeaderOffset
  if (
    lh + 30 > bytes.length ||
    bytes[lh] !== 0x50 ||
    bytes[lh + 1] !== 0x4b ||
    bytes[lh + 2] !== 0x03 ||
    bytes[lh + 3] !== 0x04
  ) {
    throw new Error(`无效的 ZIP 条目头: ${entry.name}`)
  }
  const nameLen = readU16LE(bytes, lh + 26)
  const extraLen = readU16LE(bytes, lh + 28)
  const dataStart = lh + 30 + nameLen + extraLen
  const dataEnd = dataStart + entry.compressedSize
  if (dataEnd > bytes.length) {
    throw new Error(`ZIP 条目数据截断: ${entry.name}`)
  }
  const slice = bytes.subarray(dataStart, dataEnd)

  if (entry.compressionMethod === 0) {
    return slice
  }
  if (entry.compressionMethod === 8) {
    return await inflateBytes(slice, 'deflate-raw')
  }
  throw new Error(`暂不支持的 ZIP 压缩方式 (${entry.compressionMethod}): ${entry.name}`)
}

export function decodeXmlEntities(text: string): string {
  return String(text || '')
    .replace(/&#x([0-9a-fA-F]+);/g, (_m, hex) => {
      const code = Number.parseInt(hex, 16)
      return Number.isFinite(code) ? String.fromCodePoint(code) : ''
    })
    .replace(/&#(\d+);/g, (_m, dec) => {
      const code = Number.parseInt(dec, 10)
      return Number.isFinite(code) ? String.fromCodePoint(code) : ''
    })
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&')
}

function extractParagraphsFromXml(xml: string, paraTag: 'a:p' | 'w:p', textTag: 'a:t' | 'w:t'): string[] {
  const paras: string[] = []
  const pRegex = new RegExp(`<${paraTag}\\b[^>]*>([\\s\\S]*?)<\\/${paraTag}>`, 'g')
  const tRegex = new RegExp(`<${textTag}\\b[^>]*>([\\s\\S]*?)<\\/${textTag}>`, 'g')
  let pMatch: RegExpExecArray | null
  while ((pMatch = pRegex.exec(xml)) !== null) {
    const inner = pMatch[1] || ''
    const runs: string[] = []
    let tMatch: RegExpExecArray | null
    tRegex.lastIndex = 0
    while ((tMatch = tRegex.exec(inner)) !== null) {
      const decoded = decodeXmlEntities(tMatch[1] || '')
      if (decoded) runs.push(decoded)
    }
    const line = runs.join('').replace(/\s+/g, ' ').trim()
    if (line) paras.push(line)
  }
  return paras
}

function extractPptxSlideParts(slideXml: string): { title: string; bullets: string[] } {
  let title = ''
  const bullets: string[] = []
  const spRegex = /<p:sp\b[^>]*>([\s\S]*?)<\/p:sp>/g
  let spMatch: RegExpExecArray | null

  while ((spMatch = spRegex.exec(slideXml)) !== null) {
    const shapeXml = spMatch[1] || ''
    const isTitleShape =
      /<p:ph\b[^>]*\btype=["'](?:title|ctrTitle)["']/i.test(shapeXml) ||
      /name=["'][^"']*(?:Title|标题)[^"']*["']/i.test(shapeXml)
    const isSlideNum = /<p:ph\b[^>]*\btype=["'](?:sldNum|dt|ftr)["']/i.test(shapeXml)
    if (isSlideNum) continue

    const paras = extractParagraphsFromXml(shapeXml, 'a:p', 'a:t')
    if (paras.length === 0) continue

    if (isTitleShape && !title) {
      title = paras.join(' ').trim()
    } else {
      for (const p of paras) {
        if (!title) {
          title = p
        } else if (p !== title) {
          bullets.push(p)
        }
      }
    }
  }

  // Also check tables (`<a:tc>`) or grouped text if no `<p:sp>` yielded content
  if (!title && bullets.length === 0) {
    const fallbackParas = extractParagraphsFromXml(slideXml, 'a:p', 'a:t')
    if (fallbackParas.length > 0) {
      title = fallbackParas[0] || ''
      bullets.push(...fallbackParas.slice(1))
    }
  }

  return { title, bullets: bullets.slice(0, 12) }
}

function extractNotesSlideText(notesXml: string): string {
  const paras = extractParagraphsFromXml(notesXml, 'a:p', 'a:t').filter(
    (line) => !/^\d+$/.test(line.trim()),
  )
  return paras.join('\n').trim()
}

function resolveNotesTargetFromRels(relsXml: string): string | null {
  const m = /Target=["']([^"']*notesSlides\/notesSlide\d+\.xml)["']/i.exec(relsXml)
  if (!m?.[1]) return null
  const normalized = m[1].replace(/^\.\.\//, 'ppt/').replace(/^\/+/, '')
  return normalized.startsWith('ppt/') ? normalized : `ppt/${normalized}`
}

/**
 * Parses a real `.pptx` archive (`Uint8Array`) into structured `SlideCard[]` and Markdown outline text.
 */
export async function parsePptxBytes(
  bytes: Uint8Array,
  defaultTargetSec = 60,
): Promise<{ slides: SlideCard[]; markdown: string }> {
  const entries = listZipEntries(bytes)
  const byName = new Map(entries.map((e) => [e.name, e]))

  const slideEntries = entries
    .filter((e) => /^ppt\/slides\/slide(\d+)\.xml$/i.test(e.name))
    .map((e) => ({
      entry: e,
      num: Number(/^ppt\/slides\/slide(\d+)\.xml$/i.exec(e.name)?.[1] || 0),
    }))
    .sort((a, b) => a.num - b.num)

  if (slideEntries.length === 0) {
    throw new Error('未在该 .pptx 文件中找到有效幻灯片内容（ppt/slides/slide*.xml）')
  }

  const slides: SlideCard[] = []
  for (let i = 0; i < slideEntries.length; i += 1) {
    const { entry, num } = slideEntries[i]!
    const slideRaw = await extractZipEntryBytes(bytes, entry)
    const slideXml = textDecoderUtf8.decode(slideRaw)
    const { title, bullets } = extractPptxSlideParts(slideXml)

    let notes = ''
    const relsEntry = byName.get(`ppt/slides/_rels/slide${num}.xml.rels`)
    let notesPath: string | null = null
    if (relsEntry) {
      try {
        const relsXml = textDecoderUtf8.decode(await extractZipEntryBytes(bytes, relsEntry))
        notesPath = resolveNotesTargetFromRels(relsXml)
      } catch {
        notesPath = null
      }
    }
    if (!notesPath) {
      const directNotes = `ppt/notesSlides/notesSlide${num}.xml`
      if (byName.has(directNotes)) notesPath = directNotes
    }
    if (notesPath && byName.has(notesPath)) {
      try {
        const notesXml = textDecoderUtf8.decode(await extractZipEntryBytes(bytes, byName.get(notesPath)!))
        notes = extractNotesSlideText(notesXml)
      } catch {
        notes = ''
      }
    }

    slides.push({
      index: i,
      title: title || `第 ${i + 1} 页`,
      bullets,
      notes,
      targetSec: defaultTargetSec,
      spentSec: 0,
    })
  }

  const markdown = slides
    .map((s) => {
      const parts = [`## 第${s.index + 1}页：${s.title} (${s.targetSec}s)`]
      for (const b of s.bullets) parts.push(`- ${b}`)
      if (s.notes) parts.push(`备注：${s.notes}`)
      return parts.join('\n')
    })
    .join('\n---\n')

  return { slides, markdown }
}

/**
 * Parses a real `.docx` archive (`Uint8Array`) into clean Markdown/text paragraphs.
 */
export async function parseDocxBytes(bytes: Uint8Array): Promise<string> {
  const entries = listZipEntries(bytes)
  const docEntry = entries.find((e) => e.name === 'word/document.xml')
  if (!docEntry) {
    throw new Error('未在该 .docx 文件中找到正文（word/document.xml）')
  }
  const xml = textDecoderUtf8.decode(await extractZipEntryBytes(bytes, docEntry))
  const paras = extractParagraphsFromXml(xml, 'w:p', 'w:t')
  return paras.join('\n').trim()
}

function unescapePdfLiteral(raw: string): string {
  return raw
    .replace(/\\n/g, '\n')
    .replace(/\\r/g, '\r')
    .replace(/\\t/g, '\t')
    .replace(/\\\(/g, '(')
    .replace(/\\\)/g, ')')
    .replace(/\\\\/g, '\\')
    .replace(/\\([0-7]{1,3})/g, (_m, oct) => String.fromCharCode(Number.parseInt(oct, 8)))
}

function extractPdfOperatorsText(streamText: string): string[] {
  const lines: string[] = []
  const tjSingle = /\(([^()\\]*(?:\\.[^()\\]*)*)\)\s*Tj/g
  let m: RegExpExecArray | null
  while ((m = tjSingle.exec(streamText)) !== null) {
    const t = unescapePdfLiteral(m[1] || '').trim()
    if (t) lines.push(t)
  }

  const tjArray = /\[([\s\S]*?)\]\s*TJ/g
  while ((m = tjArray.exec(streamText)) !== null) {
    const inner = m[1] || ''
    const parts: string[] = []
    const lit = /\(([^()\\]*(?:\\.[^()\\]*)*)\)/g
    let lm: RegExpExecArray | null
    while ((lm = lit.exec(inner)) !== null) {
      parts.push(unescapePdfLiteral(lm[1] || ''))
    }
    const joined = parts.join('').replace(/\s+/g, ' ').trim()
    if (joined) lines.push(joined)
  }
  return lines
}

/**
 * Lightweight zero-dependency PDF text extractor (handles uncompressed & FlateDecode streams).
 * Returns extracted plain text (or empty string for image-only scanned PDFs).
 */
export async function parsePdfBytes(bytes: Uint8Array): Promise<string> {
  const latin = new TextDecoder('latin1').decode(bytes)
  const extracted: string[] = []

  const streamRe = /stream\r?\n([\s\S]*?)\r?\nendstream/g
  let match: RegExpExecArray | null
  while ((match = streamRe.exec(latin)) !== null) {
    const startIdx = match.index + match[0].indexOf('\n') + 1
    const rawBody = match[1] || ''
    const rawLen = rawBody.length
    const headerSlice = latin.slice(Math.max(0, match.index - 240), match.index)
    let textContent = ''

    if (/\/FlateDecode\b/.test(headerSlice)) {
      try {
        const compressed = bytes.subarray(startIdx, Math.min(bytes.length, startIdx + rawLen))
        const inflated = await inflateBytes(compressed, 'deflate')
        textContent = new TextDecoder('latin1').decode(inflated)
      } catch {
        textContent = ''
      }
    } else {
      textContent = rawBody
    }

    if (textContent && (textContent.includes('Tj') || textContent.includes('TJ'))) {
      extracted.push(...extractPdfOperatorsText(textContent))
    }
  }

  return extracted
    .map((l) => l.replace(/[^\x20-\x7E\u4e00-\u9fff\u3000-\u303f\uff00-\uffef\n]/g, '').trim())
    .filter((l) => l.length >= 2)
    .join('\n')
    .trim()
}
