/**
 * Shared zero-dependency utilities for Paper Reader headless capability handlers.
 */
import { randomBytes } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'

const NEW_ID_RE = /^(\d{4}\.\d{4,5})(v\d+)?$/i
const OLD_ID_RE = /^([a-z-]+(?:\.[a-z-]+)?\/\d{7})(v\d+)?$/i

let cachedAppId = ''

export function readStdin() {
  return new Promise((resolvePromise, rejectPromise) => {
    const chunks = []
    process.stdin.on('data', (chunk) => chunks.push(chunk))
    process.stdin.on('end', () => resolvePromise(Buffer.concat(chunks).toString('utf8')))
    process.stdin.on('error', rejectPromise)
  })
}

export async function readHandlerPayload() {
  const raw = (await readStdin()).trim()
  const payload = raw ? JSON.parse(raw) : {}
  const input =
    payload && typeof payload.input === 'object' && payload.input !== null && !Array.isArray(payload.input)
      ? payload.input
      : {}
  const appId =
    (typeof payload?.appId === 'string' && payload.appId.trim()) ||
    (typeof process.env.DSH_APP_ID === 'string' && process.env.DSH_APP_ID.trim()) ||
    'paper-reader'
  cachedAppId = appId
  const appDir = resolve(
    (typeof payload?.appDir === 'string' && payload.appDir.trim()) ||
      (typeof process.env.DSH_APP_DIR === 'string' && process.env.DSH_APP_DIR.trim()) ||
      process.cwd(),
  )
  const bridgeUrl =
    (typeof payload?.bridgeUrl === 'string' && payload.bridgeUrl.trim()) ||
    (typeof process.env.DSH_BRIDGE_HTTP_URL === 'string' && process.env.DSH_BRIDGE_HTTP_URL.trim()) ||
    ''
  const appToken =
    (typeof payload?.appToken === 'string' && payload.appToken.trim()) ||
    (typeof process.env.DSH_APP_TOKEN === 'string' && process.env.DSH_APP_TOKEN.trim()) ||
    ''
  return { payload, input, appId, appDir, bridgeUrl, appToken }
}

export function getLibraryPath(appDir) {
  return join(appDir, 'library')
}

export function getLibraryIndexPath(appDir) {
  return join(appDir, 'library', 'index.json')
}

export function loadLibraryIndex(appDir) {
  const indexPath = getLibraryIndexPath(appDir)
  if (!existsSync(indexPath)) return []
  try {
    const parsed = JSON.parse(readFileSync(indexPath, 'utf8'))
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function writeFileAtomic(targetPath, data, encoding) {
  mkdirSync(dirname(targetPath), { recursive: true })
  const tmpPath = `${targetPath}.${process.pid}.${randomBytes(4).toString('hex')}.tmp`
  if (Buffer.isBuffer(data)) {
    writeFileSync(tmpPath, data)
  } else {
    writeFileSync(tmpPath, data, encoding || 'utf8')
  }
  renameSync(tmpPath, targetPath)
}

export function saveLibraryIndexAtomic(appDir, papers) {
  const indexPath = getLibraryIndexPath(appDir)
  const json = JSON.stringify(papers, null, 2) + '\n'
  writeFileAtomic(indexPath, json, 'utf8')
}

export function resolvePaperPdfPath(appDir, paper) {
  const rel =
    typeof paper?.pdfRelPath === 'string' && paper.pdfRelPath.trim()
      ? paper.pdfRelPath.trim()
      : `library/${paper?.id || 'unknown'}/paper.pdf`
  return resolve(appDir, rel)
}

export function expandTildePath(rawPath) {
  const trimmed = String(rawPath || '').trim()
  if (trimmed === '~') return homedir()
  if (trimmed.startsWith('~/')) return join(homedir(), trimmed.slice(2))
  return trimmed
}

/**
 * Parses an arXiv ID, `arXiv:` string, arXiv/ar5iv URL, or Hugging Face Papers URL.
 */
export function parseArxivIdentifier(rawInput) {
  const input = String(rawInput ?? '').trim()
  if (!input) return null

  let candidate = input
    .replace(/^https?:\/\/(?:www\.)?(?:huggingface\.co|hf\.co)\/papers\//i, '')
    .replace(/^https?:\/\/(?:export\.)?(?:arxiv\.org|ar5iv\.labs\.arxiv\.org|ar5iv\.org)\//i, '')
    .replace(/^(?:abs|pdf|html|e-print|src)\//i, '')
    .replace(/^arxiv:\s*/i, '')
    .split(/[?#]/)[0]
    .replace(/\.pdf$/i, '')
    .replace(/\/+$/, '')
    .trim()

  if (candidate.includes(' ')) {
    const firstToken = candidate.split(/\s+/)[0] ?? ''
    candidate = firstToken.replace(/^arxiv:\s*/i, '').replace(/\.pdf$/i, '')
  }

  let baseId = null
  let version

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
    hfUrl: `https://huggingface.co/papers/${baseId}`,
  }
}

export function normalizeArxivBaseId(raw) {
  if (typeof raw !== 'string' || !raw.trim()) return ''
  const parsed = parseArxivIdentifier(raw)
  return parsed ? parsed.id.toLowerCase() : raw.trim().toLowerCase().replace(/v\d+$/i, '')
}

export function decodeXmlEntities(text) {
  return String(text || '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_m, dec) => {
      const code = Number(dec)
      return Number.isFinite(code) ? String.fromCodePoint(code) : ''
    })
    .replace(/&#x([0-9a-f]+);/gi, (_m, hex) => {
      const code = parseInt(hex, 16)
      return Number.isFinite(code) ? String.fromCodePoint(code) : ''
    })
    .replace(/&amp;/g, '&')
}

export function cleanWhitespace(text) {
  return decodeXmlEntities(text).replace(/\s+/g, ' ').trim()
}

function extractTagText(block, tagName) {
  const re = new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, 'i')
  const match = re.exec(block)
  return match ? cleanWhitespace(match[1]) : ''
}

/**
 * Extracts all `<entry>` items from arXiv Atom API XML.
 */
export function parseArxivAtomEntries(xml, fallbackId = '') {
  const results = []
  const entryRe = /<entry(?:\s[^>]*)?>([\s\S]*?)<\/entry>/gi
  let entryMatch
  while ((entryMatch = entryRe.exec(String(xml || ''))) !== null) {
    const entry = entryMatch[1]
    const idUrl = extractTagText(entry, 'id')
    const parsedFromEntry = parseArxivIdentifier(idUrl) ?? (fallbackId ? parseArxivIdentifier(fallbackId) : null)
    const title = extractTagText(entry, 'title')
    const abstract = extractTagText(entry, 'summary')
    if (!title || title.toLowerCase() === 'error') continue

    const authors = []
    const authorRe = /<author(?:\s[^>]*)?>[\s\S]*?<name(?:\s[^>]*)?>([\s\S]*?)<\/name>[\s\S]*?<\/author>/gi
    let authorMatch
    while ((authorMatch = authorRe.exec(entry)) !== null) {
      const name = cleanWhitespace(authorMatch[1])
      if (name) authors.push(name)
    }

    const categories = []
    const catRe = /<category\b[^>]*\bterm="([^"]+)"[^>]*\/?>/gi
    let catMatch
    while ((catMatch = catRe.exec(entry)) !== null) {
      const term = decodeXmlEntities(catMatch[1]).trim()
      if (term && !categories.includes(term)) categories.push(term)
    }

    const published = extractTagText(entry, 'published') || ''
    const updated = extractTagText(entry, 'updated') || ''

    let pdfUrl = parsedFromEntry?.pdfUrl ?? (fallbackId ? `https://arxiv.org/pdf/${fallbackId}.pdf` : '')
    const linkRe = /<link\b([^>]+)\/?>/gi
    let linkMatch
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
    if (!arxivId) continue

    results.push({
      arxivId,
      fullId,
      title,
      authors,
      abstract,
      published,
      updated,
      categories,
      pdfUrl,
      absUrl: `https://arxiv.org/abs/${arxivId}`,
      hfUrl: `https://huggingface.co/papers/${arxivId}`,
    })
  }
  return results
}

export function isValidPdfHeader(bytes) {
  if (!bytes || bytes.length < 5) return false
  const limit = Math.min(bytes.length - 4, 1024)
  for (let i = 0; i <= limit; i += 1) {
    if (
      bytes[i] === 0x25 &&
      bytes[i + 1] === 0x50 &&
      bytes[i + 2] === 0x44 &&
      bytes[i + 3] === 0x46 &&
      bytes[i + 4] === 0x2d
    ) {
      return true
    }
  }
  return false
}

export function makePaperId(seed, existingIds = new Set()) {
  const clean = String(seed || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 36)
  for (let attempt = 0; attempt < 20; attempt += 1) {
    const suffix = randomBytes(4).toString('hex').slice(0, 5)
    const id = `${clean || 'paper'}-${suffix}`
    if (!existingIds.has(id)) return id
  }
  return `${clean || 'paper'}-${Date.now().toString(36)}`
}

export function normalizeTags(raw) {
  if (!Array.isArray(raw)) return []
  const seen = new Set()
  const out = []
  for (const item of raw) {
    const val = String(item ?? '').trim().replace(/^#/, '').trim()
    if (val && !seen.has(val.toLowerCase())) {
      seen.add(val.toLowerCase())
      out.push(val)
    }
  }
  return out
}

export function normalizeStringArray(raw) {
  if (!Array.isArray(raw)) return []
  return raw.map((item) => String(item ?? '').trim()).filter(Boolean)
}

export function normalizeTranslatedPages(raw) {
  if (!Array.isArray(raw)) return []
  const set = new Set()
  for (const p of raw) {
    const n = Number(p)
    if (Number.isInteger(n) && n > 0) set.add(n)
  }
  return Array.from(set).sort((a, b) => a - b)
}

export function formatPaperSummary(paper, appDir) {
  const translatedPages = normalizeTranslatedPages(paper?.translatedPages)
  return {
    id: String(paper?.id || ''),
    title: String(paper?.title || ''),
    zhTitle: typeof paper?.zhTitle === 'string' ? paper.zhTitle : '',
    arxivId: typeof paper?.arxivId === 'string' ? paper.arxivId : '',
    authors: normalizeStringArray(paper?.authors),
    summary: typeof paper?.summary === 'string' ? paper.summary : '',
    highlights: normalizeStringArray(paper?.highlights),
    tags: normalizeStringArray(paper?.tags),
    published: typeof paper?.published === 'string' ? paper.published : '',
    pageCount:
      typeof paper?.pageCount === 'number' && Number.isFinite(paper.pageCount)
        ? Math.max(0, Math.floor(paper.pageCount))
        : 0,
    translatedPageCount: translatedPages.length,
    source: paper?.source === 'local' ? 'local' : 'arxiv',
    addedAt: typeof paper?.addedAt === 'string' ? paper.addedAt : '',
    pdfPath: resolvePaperPdfPath(appDir, paper),
  }
}

/**
 * Fetches a remote URL via Bridge `POST /v1/net/fetch` when `bridgeUrl` & `appToken`
 * are available, with automatic native Node `fetch` fallback.
 */
export async function fetchRemote(url, options = {}) {
  const {
    appId = '',
    bridgeUrl = '',
    appToken = '',
    responseType = 'text',
    timeoutMs = 25000,
    headers = {},
  } = options

  const resolvedAppId =
    (typeof appId === 'string' && appId.trim()) ||
    cachedAppId ||
    (typeof process.env.DSH_APP_ID === 'string' && process.env.DSH_APP_ID.trim()) ||
    'paper-reader'

  const reqHeaders = {
    'User-Agent': 'DSH-Paper-Reader/2.4 (+https://arxiv.org)',
    ...headers,
  }

  if (bridgeUrl && appToken) {
    const ac = new AbortController()
    const timer = setTimeout(() => ac.abort(), timeoutMs + 2000)
    try {
      const resp = await fetch(`${bridgeUrl.replace(/\/+$/, '')}/v1/net/fetch`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          authorization: `Bearer ${appToken}`,
          'x-dsh-app-id': resolvedAppId,
        },
        body: JSON.stringify({
          url,
          method: 'GET',
          headers: reqHeaders,
          responseType: responseType === 'base64' ? 'base64' : 'text',
          timeoutMs,
        }),
        signal: ac.signal,
      })
      if (resp.ok) {
        const data = await resp.json()
        if (data && typeof data === 'object' && typeof data.ok === 'boolean') {
          return {
            ok: data.ok,
            status: typeof data.status === 'number' ? data.status : data.ok ? 200 : 502,
            body: typeof data.body === 'string' ? data.body : '',
            contentType: typeof data.contentType === 'string' ? data.contentType : '',
            error: typeof data.error === 'string' ? data.error : undefined,
          }
        }
      }
    } catch {
      // Fall through to native Node fetch
    } finally {
      clearTimeout(timer)
    }
  }

  const ac = new AbortController()
  const timer = setTimeout(() => ac.abort(), timeoutMs)
  try {
    const resp = await fetch(url, {
      method: 'GET',
      headers: reqHeaders,
      signal: ac.signal,
    })
    const contentType = resp.headers.get('content-type') || ''
    if (!resp.ok) {
      return { ok: false, status: resp.status, body: '', contentType }
    }
    if (responseType === 'base64') {
      const buf = Buffer.from(await resp.arrayBuffer())
      return { ok: true, status: resp.status, body: buf.toString('base64'), contentType }
    }
    const text = await resp.text()
    return { ok: true, status: resp.status, body: text, contentType }
  } finally {
    clearTimeout(timer)
  }
}

export function writeSuccess(result) {
  process.stdout.write(JSON.stringify({ ok: true, result }))
}

export function writeError(err) {
  const message = err instanceof Error ? err.message : String(err)
  process.stdout.write(JSON.stringify({ ok: false, error: message }))
  process.exitCode = 1
}
