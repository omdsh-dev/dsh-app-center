/**
 * arXiv identifier parsing, Atom XML metadata extraction, and CORS-free PDF fetching.
 * Uses `DSHApp.net.fetch` (local authenticated Bridge proxy) to avoid WKWebView/iframe CORS blocks.
 */

export interface ParsedArxivId {
  /** Base ID without version, e.g. `2312.00752` or `hep-th/9901001` */
  id: string
  /** Optional version suffix, e.g. `v2` */
  version?: string
  /** Full ID including version if specified, e.g. `2312.00752v2` */
  fullId: string
  absUrl: string
  pdfUrl: string
  apiUrl: string
}

export interface ArxivMetadata {
  arxivId: string
  fullId: string
  title: string
  authors: string[]
  abstract: string
  published?: string
  updated?: string
  categories: string[]
  pdfUrl: string
}

export interface ArxivFetchResult {
  parsed: ParsedArxivId
  metadata: ArxivMetadata
  pdfBase64: string
  pdfBytes: Uint8Array
}

// New style: YYMM.NNNNN[vN] (4 or 5 digits after dot)
const NEW_ID_RE = /^(\d{4}\.\d{4,5})(v\d+)?$/i
// Legacy style: archive[.subject]/YYMMNNN[vN], e.g. hep-th/9901001 or math.GT/0309136v2
const OLD_ID_RE = /^([a-z-]+(?:\.[a-z-]+)?\/\d{7})(v\d+)?$/i

/**
 * Parses an arXiv ID, `arXiv:` prefixed string, arXiv/ar5iv URL, or Hugging Face Papers URL
 * (`https://huggingface.co/papers/<arxivId>`) into canonical form.
 */
export function parseArxivIdentifier(rawInput: string): ParsedArxivId | null {
  const input = String(rawInput ?? '').trim()
  if (!input) return null

  let candidate = input
    .replace(
      /^https?:\/\/(?:(?:export\.)?arxiv\.org|ar5iv\.labs\.arxiv\.org|ar5iv\.org|(?:www\.)?huggingface\.co\/papers)\//i,
      '',
    )
    .replace(/^(?:abs|pdf|html|e-print|src)\//i, '')
    .replace(/^arxiv:\s*/i, '')
    .split(/[?#]/)[0]
    .replace(/\.pdf$/i, '')
    .replace(/\/+$/, '')
    .trim()

  // Also tolerate pasted text like "arXiv:2312.00752v2 [cs.LG]"
  if (candidate.includes(' ')) {
    const firstToken = candidate.split(/\s+/)[0] ?? ''
    candidate = firstToken.replace(/^arxiv:\s*/i, '').replace(/\.pdf$/i, '')
  }

  let baseId: string | null = null
  let version: string | undefined

  const newMatch = NEW_ID_RE.exec(candidate)
  if (newMatch) {
    baseId = newMatch[1]
    version = newMatch[2]?.toLowerCase()
  } else {
    const oldMatch = OLD_ID_RE.exec(candidate)
    if (oldMatch) {
      baseId = oldMatch[1]
      version = oldMatch[2]?.toLowerCase()
    }
  }

  if (!baseId) return null

  const fullId = version ? `${baseId}${version}` : baseId
  return {
    id: baseId,
    version,
    fullId,
    absUrl: `https://arxiv.org/abs/${fullId}`,
    pdfUrl: `https://arxiv.org/pdf/${fullId}.pdf`,
    apiUrl: `https://export.arxiv.org/api/query?id_list=${encodeURIComponent(fullId)}`,
  }
}

/**
 * Strict omnibox check: returns a ParsedArxivId ONLY when the entire input is a pure
 * arXiv ID, arXiv/ar5iv URL, `huggingface.co/papers/<id>` URL, or `arXiv:<id> [cat]`.
 * Natural-language questions that merely mention an arXiv ID return `null`.
 */
export function isPureArxivImportInput(rawInput: string): ParsedArxivId | null {
  const trimmed = String(rawInput ?? '').trim()
  if (!trimmed) return null
  if (/\s/.test(trimmed)) {
    // Only allow `arXiv:<id> [cs.LG]` style single-line citation paste
    const citationOnly = /^(?:arxiv:\s*)?(\S+)\s+\[[a-z0-9.-]+\]$/i.exec(trimmed)
    if (!citationOnly) return null
    return parseArxivIdentifier(citationOnly[1])
  }
  return parseArxivIdentifier(trimmed)
}

function decodeXmlEntities(text: string): string {
  return text
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_m, dec: string) => {
      const code = Number(dec)
      return Number.isFinite(code) ? String.fromCodePoint(code) : ''
    })
    .replace(/&#x([0-9a-f]+);/gi, (_m, hex: string) => {
      const code = parseInt(hex, 16)
      return Number.isFinite(code) ? String.fromCodePoint(code) : ''
    })
    .replace(/&amp;/g, '&')
}

function cleanWhitespace(text: string): string {
  return decodeXmlEntities(text).replace(/\s+/g, ' ').trim()
}

function extractTagText(block: string, tagName: string): string {
  const re = new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, 'i')
  const match = re.exec(block)
  return match ? cleanWhitespace(match[1]) : ''
}

/**
 * Extracts structured metadata from arXiv Atom API XML (`<feed><entry>...</entry></feed>`).
 * Implemented without DOMParser so it runs identically in browser and Node tests.
 */
export function parseArxivAtomXml(xml: string, fallbackId = ''): ArxivMetadata | null {
  const entryMatch = /<entry(?:\s[^>]*)?>([\s\S]*?)<\/entry>/i.exec(xml)
  if (!entryMatch) return null
  const entry = entryMatch[1]

  const idUrl = extractTagText(entry, 'id')
  const parsedFromEntry = parseArxivIdentifier(idUrl) ?? parseArxivIdentifier(fallbackId)
  const title = extractTagText(entry, 'title')
  const abstract = extractTagText(entry, 'summary')
  if (!title || title.toLowerCase() === 'error') return null

  const authors: string[] = []
  const authorRe = /<author(?:\s[^>]*)?>[\s\S]*?<name(?:\s[^>]*)?>([\s\S]*?)<\/name>[\s\S]*?<\/author>/gi
  let authorMatch: RegExpExecArray | null
  while ((authorMatch = authorRe.exec(entry)) !== null) {
    const name = cleanWhitespace(authorMatch[1])
    if (name) authors.push(name)
  }

  const categories: string[] = []
  const catRe = /<category\b[^>]*\bterm="([^"]+)"[^>]*\/?>/gi
  let catMatch: RegExpExecArray | null
  while ((catMatch = catRe.exec(entry)) !== null) {
    const term = decodeXmlEntities(catMatch[1]).trim()
    if (term && !categories.includes(term)) categories.push(term)
  }

  const published = extractTagText(entry, 'published') || undefined
  const updated = extractTagText(entry, 'updated') || undefined

  // Prefer explicit PDF link in entry, otherwise derive canonical URL
  let pdfUrl = parsedFromEntry?.pdfUrl ?? (fallbackId ? `https://arxiv.org/pdf/${fallbackId}.pdf` : '')
  const linkRe = /<link\b([^>]+)\/?>/gi
  let linkMatch: RegExpExecArray | null
  while ((linkMatch = linkRe.exec(entry)) !== null) {
    const attrs = linkMatch[1]
    if (/title="pdf"/i.test(attrs) || /type="application\/pdf"/i.test(attrs)) {
      const hrefMatch = /href="([^"]+)"/i.exec(attrs)
      if (hrefMatch?.[1]) {
        pdfUrl = decodeXmlEntities(hrefMatch[1]).replace(/^http:\/\//i, 'https://')
        if (!pdfUrl.endsWith('.pdf')) pdfUrl = `${pdfUrl}.pdf`
        break
      }
    }
  }

  const arxivId = parsedFromEntry?.id ?? fallbackId
  const fullId = parsedFromEntry?.fullId ?? fallbackId
  return {
    arxivId,
    fullId,
    title,
    authors,
    abstract,
    published,
    updated,
    categories,
    pdfUrl,
  }
}

export function base64ToUint8Array(base64: string): Uint8Array {
  if (typeof window !== 'undefined' && window.DSHApp?.base64ToBytes) {
    return window.DSHApp.base64ToBytes(base64)
  }
  const clean = base64.replace(/\s+/g, '')
  if (typeof atob === 'function') {
    const bin = atob(clean)
    const out = new Uint8Array(bin.length)
    for (let i = 0; i < bin.length; i += 1) {
      out[i] = bin.charCodeAt(i)
    }
    return out
  }
  // Node fallback
  return new Uint8Array(Buffer.from(clean, 'base64'))
}

export function uint8ArrayToBase64(bytes: Uint8Array): string {
  if (typeof window !== 'undefined' && window.DSHApp?.bytesToBase64) {
    return window.DSHApp.bytesToBase64(bytes)
  }
  if (typeof btoa === 'function') {
    const chunkSize = 0x8000
    let binary = ''
    for (let i = 0; i < bytes.length; i += chunkSize) {
      const sub = bytes.subarray(i, Math.min(i + chunkSize, bytes.length))
      binary += String.fromCharCode(...sub)
    }
    return btoa(binary)
  }
  return Buffer.from(bytes).toString('base64')
}

async function fetchViaBridgeOrNative(
  url: string,
  responseType: 'text' | 'base64',
  timeoutMs = 45000,
): Promise<{ ok: boolean; status: number; body: string; contentType: string }> {
  const net = typeof window !== 'undefined' ? window.DSHApp?.net : undefined
  if (net?.fetch) {
    const res = await net.fetch(url, {
      method: 'GET',
      responseType,
      timeoutMs,
      headers: {
        'User-Agent': 'DSH-Paper-Reader/1.0 (+https://arxiv.org)',
      },
    })
    return {
      ok: Boolean(res.ok),
      status: res.status ?? 0,
      body: res.body ?? '',
      contentType: res.contentType ?? '',
    }
  }

  // Fallback for direct browser testing if bridge net proxy is unavailable
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const res = await fetch(url, { signal: controller.signal })
    const contentType = res.headers.get('content-type') || ''
    if (!res.ok) {
      return { ok: false, status: res.status, body: '', contentType }
    }
    if (responseType === 'base64') {
      const buf = new Uint8Array(await res.arrayBuffer())
      return { ok: true, status: res.status, body: uint8ArrayToBase64(buf), contentType }
    }
    const text = await res.text()
    return { ok: true, status: res.status, body: text, contentType }
  } finally {
    clearTimeout(timer)
  }
}

function isValidPdfHeader(bytes: Uint8Array): boolean {
  if (bytes.length < 5) return false
  // Check first 1024 bytes for "%PDF-" (some PDFs have leading whitespace/BOM)
  const limit = Math.min(bytes.length - 4, 1024)
  for (let i = 0; i <= limit; i += 1) {
    if (
      bytes[i] === 0x25 && // %
      bytes[i + 1] === 0x50 && // P
      bytes[i + 2] === 0x44 && // D
      bytes[i + 3] === 0x46 && // F
      bytes[i + 4] === 0x2d // -
    ) {
      return true
    }
  }
  return false
}

/**
 * Fetches arXiv paper metadata (Atom API) and full PDF bytes via `DSHApp.net.fetch`.
 */
export async function fetchArxivPaper(
  input: string,
  onProgress?: (stage: string) => void,
): Promise<ArxivFetchResult> {
  const parsed = parseArxivIdentifier(input)
  if (!parsed) {
    throw new Error('无法识别 arXiv 编号或链接，请输入如 2312.00752 或 https://arxiv.org/abs/2312.00752')
  }

  onProgress?.(`正在查询 arXiv 元数据 (${parsed.fullId})…`)
  let metadata: ArxivMetadata = {
    arxivId: parsed.id,
    fullId: parsed.fullId,
    title: `arXiv:${parsed.fullId}`,
    authors: [],
    abstract: '',
    categories: [],
    pdfUrl: parsed.pdfUrl,
  }

  try {
    const metaRes = await fetchViaBridgeOrNative(parsed.apiUrl, 'text', 20000)
    if (metaRes.ok && metaRes.body) {
      const parsedMeta = parseArxivAtomXml(metaRes.body, parsed.fullId)
      if (parsedMeta) metadata = parsedMeta
    }
  } catch {
    // Metadata fetch failure should not block direct PDF download
  }

  onProgress?.(`正在下载 PDF 全文 (${metadata.fullId})…`)
  const pdfUrls = [metadata.pdfUrl, parsed.pdfUrl, `https://export.arxiv.org/pdf/${parsed.fullId}.pdf`]
  const tried = new Set<string>()
  let lastError = '下载失败'

  for (const url of pdfUrls) {
    if (!url || tried.has(url)) continue
    tried.add(url)
    try {
      const pdfRes = await fetchViaBridgeOrNative(url, 'base64', 90000)
      if (!pdfRes.ok || !pdfRes.body) {
        lastError = `HTTP ${pdfRes.status}`
        continue
      }
      const pdfBytes = base64ToUint8Array(pdfRes.body)
      if (!isValidPdfHeader(pdfBytes)) {
        lastError = '返回内容不是有效的 PDF 文件（可能触发 arXiv 频率限制或编号不存在）'
        continue
      }
      return {
        parsed,
        metadata,
        pdfBase64: pdfRes.body,
        pdfBytes,
      }
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err)
    }
  }

  throw new Error(`arXiv PDF 下载失败 (${parsed.fullId}): ${lastError}`)
}
