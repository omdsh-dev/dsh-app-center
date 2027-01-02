/**
 * DeepSeek Official Standalone Tool APIs (`POST /v1/tools/ocr` & `POST /v1/tools/search`)
 * with DSH Host credential & settings resolution and `ctx.web.search` fallback.
 */
import { existsSync, readFileSync, statSync } from 'node:fs'
import { basename } from 'node:path'
import { getMimeType, MAX_SYSTEM_FILE_BYTES, resolveAppSystemPath } from './bridge-system.ts'
import {
  getHostService,
  type DshCredentialsService,
  type DshHostContext,
  type DshSettingsService,
  type DshWebService,
} from './types-dsh.ts'

export const DEFAULT_DEEPSEEK_BASE_URL = 'https://api.deepseek.com'
export const DEFAULT_DEEPSEEK_API_KEY_ENV = 'DEEPSEEK_API_KEY'

export type DeepSeekOcrPurpose = 'text_recognition' | 'rich_layout_recognition'
export type DeepSeekSearchMode = 'text' | 'text_to_image' | 'image_to_image'

export interface DeepSeekResolvedConfig {
  apiKey?: string
  baseURL: string
  apiKeyEnv: string
}

export interface DeepSeekOcrRequestBody {
  filePath?: string
  base64?: string
  dataUrl?: string
  fileName?: string
  mimeType?: string
  purpose?: DeepSeekOcrPurpose
  timeoutMs?: number
}

export interface DeepSeekOcrPage {
  index: number
  text: string
  rawText?: string
  finishReason: string
}

export interface DeepSeekOcrResult {
  ok: true
  id: string
  purpose: DeepSeekOcrPurpose
  pageCount: number
  pages: DeepSeekOcrPage[]
  fullText: string
  usage?: Record<string, unknown>
}

export interface DeepSeekSearchRequestBody {
  query?: string
  mode?: DeepSeekSearchMode
  imageUrl?: string
  maxResults?: number
  needContent?: boolean
  timeoutMs?: number
}

export interface DeepSeekSearchResultItem {
  title?: string
  url: string
  snippet?: string
  imageUrl?: string
  publishedAt?: string
}

export interface DeepSeekSearchResult {
  ok: true
  mode: DeepSeekSearchMode
  query: string
  results: DeepSeekSearchResultItem[]
  provider: string
}

export class DeepSeekApiError extends Error {
  readonly status: number
  readonly code: string
  readonly upstreamStatus?: number

  constructor(status: number, code: string, message: string, upstreamStatus?: number) {
    super(message)
    this.name = 'DeepSeekApiError'
    this.status = status
    this.code = code
    this.upstreamStatus = upstreamStatus
  }
}

function readLlmDeepSeekSettingsSnapshot(ctx: DshHostContext): Record<string, unknown> | null {
  const settings = getHostService<DshSettingsService>(ctx, 'settings')
  if (!settings) return null
  try {
    if (typeof settings.get === 'function') {
      const val = settings.get('llm-deepseek')
      if (val && typeof val === 'object' && !Array.isArray(val)) {
        return val as Record<string, unknown>
      }
    }
  } catch {
    // ignore and try describe()
  }
  try {
    if (typeof settings.describe === 'function') {
      const list = settings.describe({ redactSecrets: false })
      if (Array.isArray(list)) {
        const hit = list.find((d) => d && d.ns === 'llm-deepseek')
        if (hit?.value && typeof hit.value === 'object' && !Array.isArray(hit.value)) {
          return hit.value as Record<string, unknown>
        }
      }
    }
  } catch {
    // ignore
  }
  return null
}

function normalizeBaseUrl(raw: unknown): string | undefined {
  if (typeof raw !== 'string') return undefined
  const trimmed = raw.trim().replace(/\/+$/, '')
  if (!trimmed) return undefined
  try {
    const parsed = new URL(trimmed)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return undefined
    return trimmed
  } catch {
    return undefined
  }
}

/**
 * Resolves DeepSeek API key and baseURL from DSH Host:
 *  - `llm-deepseek` settings snapshot (`apiKeyEnv`, `baseURL`, optional literal `apiKey`)
 *  - `ctx.credentials.resolve(apiKeyEnv)` / `ctx.credentials.get(apiKeyEnv)`
 *  - `process.env[apiKeyEnv]` / `process.env.DEEPSEEK_API_KEY`
 *  - `process.env.DEEPSEEK_BASE_URL` / default `https://api.deepseek.com`
 */
export async function resolveDeepSeekConfig(ctx: DshHostContext): Promise<DeepSeekResolvedConfig> {
  const snapshot = readLlmDeepSeekSettingsSnapshot(ctx)
  const apiKeyEnv =
    typeof snapshot?.apiKeyEnv === 'string' && snapshot.apiKeyEnv.trim()
      ? snapshot.apiKeyEnv.trim()
      : DEFAULT_DEEPSEEK_API_KEY_ENV

  const baseURL =
    normalizeBaseUrl(snapshot?.baseURL) ??
    normalizeBaseUrl(process.env.DEEPSEEK_BASE_URL) ??
    DEFAULT_DEEPSEEK_BASE_URL

  let apiKey: string | undefined
  if (typeof snapshot?.apiKey === 'string' && snapshot.apiKey.trim()) {
    apiKey = snapshot.apiKey.trim()
  }

  if (!apiKey) {
    const credentials = getHostService<DshCredentialsService>(ctx, 'credentials')
    if (credentials) {
      try {
        if (typeof credentials.resolve === 'function') {
          const resolved = await credentials.resolve(apiKeyEnv)
          if (typeof resolved?.value === 'string' && resolved.value.trim()) {
            apiKey = resolved.value.trim()
          }
        } else if (typeof credentials.get === 'function') {
          const got = await credentials.get(apiKeyEnv)
          if (typeof got === 'string' && got.trim()) {
            apiKey = got.trim()
          } else if (got && typeof got === 'object' && typeof got.value === 'string' && got.value.trim()) {
            apiKey = got.value.trim()
          }
        }
      } catch {
        // fall through to env fallback
      }
    }
  }

  if (!apiKey) {
    const fromEnv = process.env[apiKeyEnv] ?? process.env[DEFAULT_DEEPSEEK_API_KEY_ENV]
    if (typeof fromEnv === 'string' && fromEnv.trim()) {
      apiKey = fromEnv.trim()
    }
  }

  return {
    ...(apiKey ? { apiKey } : {}),
    baseURL,
    apiKeyEnv,
  }
}

function defaultFileNameForMime(mimeType: string): string {
  const lower = mimeType.toLowerCase().split(';')[0]!.trim()
  const extMap: Record<string, string> = {
    'application/pdf': 'pdf',
    'application/msword': 'doc',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
    'application/vnd.ms-powerpoint': 'ppt',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'pptx',
    'image/png': 'png',
    'image/jpeg': 'jpg',
    'image/webp': 'webp',
    'image/gif': 'gif',
    'image/bmp': 'bmp',
    'image/tiff': 'tiff',
  }
  const ext = extMap[lower] ?? 'bin'
  return `document.${ext}`
}

function decodeBase64Payload(raw: string): Buffer {
  const cleaned = raw.replace(/\s+/g, '')
  if (!cleaned || cleaned.length % 4 === 1 || !/^[A-Za-z0-9+/]+={0,2}$/.test(cleaned)) {
    throw new DeepSeekApiError(400, 'INVALID_BASE64', 'Invalid base64 file payload.')
  }
  const buf = Buffer.from(cleaned, 'base64')
  if (buf.byteLength === 0) {
    throw new DeepSeekApiError(400, 'EMPTY_FILE', 'File payload is empty.')
  }
  if (buf.byteLength > MAX_SYSTEM_FILE_BYTES) {
    throw new DeepSeekApiError(
      400,
      'FILE_TOO_LARGE',
      `File exceeds 50 MiB limit (${buf.byteLength} bytes).`,
    )
  }
  return buf
}

function resolveOcrFileInput(
  appDir: string,
  body: DeepSeekOcrRequestBody,
): { bytes: Buffer; fileName: string; mimeType: string } {
  const explicitFileName =
    typeof body.fileName === 'string' && body.fileName.trim()
      ? basename(body.fileName.trim())
      : undefined
  const explicitMime =
    typeof body.mimeType === 'string' && body.mimeType.trim()
      ? body.mimeType.trim().split(';')[0]!.trim()
      : undefined

  if (typeof body.filePath === 'string' && body.filePath.trim()) {
    let resolvedPath: string
    try {
      resolvedPath = resolveAppSystemPath(appDir, body.filePath)
    } catch (err) {
      throw new DeepSeekApiError(
        403,
        'PATH_FORBIDDEN',
        err instanceof Error ? err.message : String(err),
      )
    }
    if (!existsSync(resolvedPath)) {
      throw new DeepSeekApiError(400, 'FILE_NOT_FOUND', `File not found: ${resolvedPath}`)
    }
    const st = statSync(resolvedPath)
    if (!st.isFile()) {
      throw new DeepSeekApiError(400, 'INVALID_FILE', `Not a regular file: ${resolvedPath}`)
    }
    if (st.size <= 0) {
      throw new DeepSeekApiError(400, 'EMPTY_FILE', `File is empty: ${resolvedPath}`)
    }
    if (st.size > MAX_SYSTEM_FILE_BYTES) {
      throw new DeepSeekApiError(
        400,
        'FILE_TOO_LARGE',
        `File size (${st.size} bytes) exceeds 50 MiB limit.`,
      )
    }
    const bytes = readFileSync(resolvedPath)
    const mimeType = explicitMime || getMimeType(resolvedPath).split(';')[0]!.trim()
    const fileName = explicitFileName || basename(resolvedPath)
    return { bytes, fileName, mimeType }
  }

  if (typeof body.dataUrl === 'string' && body.dataUrl.trim()) {
    const match = /^data:([^;,]+)?;base64,([\s\S]+)$/i.exec(body.dataUrl.trim())
    if (!match) {
      throw new DeepSeekApiError(
        400,
        'INVALID_DATA_URL',
        'dataUrl must be a base64-encoded data URL (data:<mime>;base64,...).',
      )
    }
    const mimeType = explicitMime || match[1]?.trim() || 'application/octet-stream'
    const bytes = decodeBase64Payload(match[2]!)
    const fileName = explicitFileName || defaultFileNameForMime(mimeType)
    return { bytes, fileName, mimeType }
  }

  if (typeof body.base64 === 'string' && body.base64.trim()) {
    const trimmed = body.base64.trim()
    if (/^data:/i.test(trimmed)) {
      return resolveOcrFileInput(appDir, {
        ...body,
        dataUrl: trimmed,
        base64: undefined,
      })
    }
    const mimeType = explicitMime || 'application/octet-stream'
    const bytes = decodeBase64Payload(trimmed)
    const fileName = explicitFileName || defaultFileNameForMime(mimeType)
    return { bytes, fileName, mimeType }
  }

  throw new DeepSeekApiError(
    400,
    'INVALID_INPUT',
    'OCR request requires one of filePath, dataUrl, or base64.',
  )
}

function extractUpstreamErrorMessage(rawText: string, status: number, label: string): string {
  const trimmed = rawText.trim()
  if (trimmed) {
    try {
      const parsed = JSON.parse(trimmed) as Record<string, unknown>
      const errField = parsed.error
      if (typeof errField === 'string' && errField.trim()) return errField.trim()
      if (errField && typeof errField === 'object') {
        const msg = (errField as Record<string, unknown>).message
        if (typeof msg === 'string' && msg.trim()) return msg.trim()
      }
      if (typeof parsed.message === 'string' && parsed.message.trim()) return parsed.message.trim()
    } catch {
      return `${label} error (HTTP ${status}): ${trimmed.slice(0, 240)}`
    }
  }
  return `${label} error (HTTP ${status})`
}

function createCombinedTimeoutSignal(
  timeoutMs: number,
  parentSignal?: AbortSignal,
): { signal: AbortSignal; cleanup: () => void } {
  const ac = new AbortController()
  const timer = setTimeout(() => ac.abort(new Error(`Request timed out after ${timeoutMs}ms`)), timeoutMs)
  if (typeof timer.unref === 'function') timer.unref()
  const onParentAbort = () => ac.abort(parentSignal?.reason)
  if (parentSignal) {
    if (parentSignal.aborted) {
      ac.abort(parentSignal.reason)
    } else {
      parentSignal.addEventListener('abort', onParentAbort, { once: true })
    }
  }
  return {
    signal: ac.signal,
    cleanup: () => {
      clearTimeout(timer)
      parentSignal?.removeEventListener('abort', onParentAbort)
    },
  }
}

const OCR_GROUNDING_DETECT_RE = /<[｜|]\/?(?:ref|box|det)[｜|]>/i
const OCR_LAYOUT_LABEL_SET = new Set([
  'text',
  'title',
  'sub_title',
  'subtitle',
  'heading',
  'section',
  'paragraph',
  'table',
  'table_caption',
  'table_footnote',
  'image',
  'image_caption',
  'figure',
  'figure_caption',
  'caption',
  'equation',
  'interline_equation',
  'formula',
  'header',
  'footer',
  'page_number',
  'footnote',
  'list',
  'code',
  'reference',
  'abstract',
  'author',
])
const OCR_BOX_DET_RE = /<[｜|](?:box|det)[｜|]>[^\n]{0,240}?<[｜|]\/(?:box|det)[｜|]>[ \t]*/gi
const OCR_REF_PAIR_RE = /<[｜|]ref[｜|]>([^\n]*?)<[｜|]\/ref[｜|]>[ \t]*/gi
const OCR_GROUNDING_STRAY_RE = /<[｜|]\/?(?:ref|box|det)[｜|]>/gi

/**
 * Strips DeepSeek OCR grounding markup such as
 * `<｜ref｜>title<｜/ref｜><｜box｜>[[61,256,567,361]]<｜/box｜>` (both full-width
 * `｜` U+FF5C and ASCII `|`, plus `<|det|>...</|det|>` variants) while preserving
 * Markdown headings, tables, lists, indentation, and LaTeX formulas.
 *
 * Safety guarantees:
 * - Never matches across newlines (`[^\n]*?`) so an unclosed grounding tag can NEVER
 *   swallow subsequent multi-line page content.
 * - Only drops `<｜ref｜>label<｜/ref｜>` inner text when `label` is a known layout
 *   category token (`title`, `text`, `table`, `image`, etc.); if `<｜ref｜>` wraps
 *   real recognized text content, the wrapper tags are stripped and the text is kept.
 */
export function stripDeepSeekOcrGroundingTags(text: string): string {
  const input = String(text ?? '')
  if (!input || !OCR_GROUNDING_DETECT_RE.test(input)) {
    return input
  }
  return input
    .replace(/\r\n/g, '\n')
    .replace(OCR_BOX_DET_RE, '')
    .replace(OCR_REF_PAIR_RE, (_full, inner: string) => {
      const normalized = String(inner ?? '').trim().toLowerCase().replace(/[\s-]+/g, '_')
      if (!normalized || OCR_LAYOUT_LABEL_SET.has(normalized)) {
        return ''
      }
      return inner
    })
    .replace(OCR_GROUNDING_STRAY_RE, '')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

export async function runDeepSeekOcr(
  ctx: DshHostContext,
  appDir: string,
  body: DeepSeekOcrRequestBody,
  options?: { signal?: AbortSignal; fetchImpl?: typeof fetch },
): Promise<DeepSeekOcrResult> {
  const rawPurpose = body.purpose ?? 'rich_layout_recognition'
  if (rawPurpose !== 'text_recognition' && rawPurpose !== 'rich_layout_recognition') {
    throw new DeepSeekApiError(
      400,
      'INVALID_PURPOSE',
      `Invalid OCR purpose "${String(rawPurpose)}": expected "text_recognition" or "rich_layout_recognition".`,
    )
  }

  const { bytes, fileName, mimeType } = resolveOcrFileInput(appDir, body)
  const config = await resolveDeepSeekConfig(ctx)
  if (!config.apiKey) {
    throw new DeepSeekApiError(
      503,
      'MISSING_CREDENTIAL',
      `DeepSeek API key (${config.apiKeyEnv}) is not configured in DSH credentials or environment.`,
    )
  }

  const timeoutMs =
    typeof body.timeoutMs === 'number' && Number.isFinite(body.timeoutMs) && body.timeoutMs > 0
      ? Math.min(300_000, Math.max(5_000, Math.floor(body.timeoutMs)))
      : 120_000

  const form = new FormData()
  form.append('file', new Blob([new Uint8Array(bytes)], { type: mimeType }), fileName)
  form.append('purpose', rawPurpose)

  const fetchFn = options?.fetchImpl ?? globalThis.fetch
  const { signal, cleanup } = createCombinedTimeoutSignal(timeoutMs, options?.signal)
  try {
    let resp: Response
    try {
      resp = await fetchFn(`${config.baseURL}/v1/tools/ocr`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${config.apiKey}`,
          Accept: 'application/json',
        },
        body: form,
        signal,
      })
    } catch (err) {
      throw new DeepSeekApiError(
        502,
        'UPSTREAM_TRANSPORT',
        `DeepSeek OCR request failed: ${err instanceof Error ? err.message : String(err)}`,
      )
    }

    const rawText = await resp.text()
    if (!resp.ok) {
      throw new DeepSeekApiError(
        502,
        'UPSTREAM_ERROR',
        extractUpstreamErrorMessage(rawText, resp.status, 'DeepSeek OCR'),
        resp.status,
      )
    }

    // DeepSeek OCR streams leading keep-alive whitespace/newlines before final JSON.
    const trimmed = rawText.trim()
    if (!trimmed) {
      throw new DeepSeekApiError(502, 'UPSTREAM_EMPTY', 'DeepSeek OCR returned an empty response body.')
    }

    let parsed: Record<string, unknown>
    try {
      const jsonVal = JSON.parse(trimmed) as unknown
      if (!jsonVal || typeof jsonVal !== 'object' || Array.isArray(jsonVal)) {
        throw new Error('Expected JSON object')
      }
      parsed = jsonVal as Record<string, unknown>
    } catch (err) {
      throw new DeepSeekApiError(
        502,
        'UPSTREAM_INVALID_JSON',
        `DeepSeek OCR returned invalid JSON: ${err instanceof Error ? err.message : String(err)}`,
      )
    }

    const rawPages = Array.isArray(parsed.pages)
      ? parsed.pages
      : typeof parsed.text === 'string'
        ? [{ index: 0, text: parsed.text, finish_reason: 'stop' }]
        : typeof parsed.content === 'string'
          ? [{ index: 0, text: parsed.content, finish_reason: 'stop' }]
          : []
    const pages: DeepSeekOcrPage[] = rawPages.map((p, idx) => {
      const rec = p && typeof p === 'object' ? (p as Record<string, unknown>) : {}
      const finishReason =
        typeof rec.finish_reason === 'string'
          ? rec.finish_reason
          : typeof rec.finishReason === 'string'
            ? rec.finishReason
            : 'stop'
      const rawPageText = typeof rec.text === 'string' ? rec.text : ''
      const cleanPageText = stripDeepSeekOcrGroundingTags(rawPageText)
      const hadGroundingTags = cleanPageText !== rawPageText
      return {
        index: typeof rec.index === 'number' && Number.isFinite(rec.index) ? rec.index : idx,
        text: cleanPageText,
        ...(hadGroundingTags ? { rawText: rawPageText } : {}),
        finishReason,
      }
    })

    const pageCount =
      typeof parsed.page_count === 'number' && Number.isFinite(parsed.page_count)
        ? parsed.page_count
        : typeof parsed.pageCount === 'number' && Number.isFinite(parsed.pageCount)
          ? parsed.pageCount
          : pages.length

    const fullText = pages
      .map((p) => p.text)
      .filter((t) => t.length > 0)
      .join('\n\n')

    const usage =
      parsed.usage && typeof parsed.usage === 'object' && !Array.isArray(parsed.usage)
        ? (parsed.usage as Record<string, unknown>)
        : undefined

    const purposeOut: DeepSeekOcrPurpose =
      parsed.purpose === 'text_recognition' || parsed.purpose === 'rich_layout_recognition'
        ? parsed.purpose
        : rawPurpose

    return {
      ok: true,
      id: typeof parsed.id === 'string' && parsed.id ? parsed.id : '',
      purpose: purposeOut,
      pageCount,
      pages,
      fullText,
      ...(usage ? { usage } : {}),
    }
  } finally {
    cleanup()
  }
}

function normalizeSearchItems(rawList: unknown[], maxResults: number): DeepSeekSearchResultItem[] {
  const out: DeepSeekSearchResultItem[] = []
  for (const raw of rawList) {
    if (out.length >= maxResults) break
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) continue
    const rec = raw as Record<string, unknown>

    const imageObj =
      rec.image && typeof rec.image === 'object' && !Array.isArray(rec.image)
        ? (rec.image as Record<string, unknown>)
        : undefined
    const imageUrlCandidate =
      (typeof rec.imageUrl === 'string' && rec.imageUrl.trim()) ||
      (typeof rec.image_url === 'string' && rec.image_url.trim()) ||
      (typeof imageObj?.url === 'string' && imageObj.url.trim()) ||
      (typeof rec.thumbnail_url === 'string' && rec.thumbnail_url.trim()) ||
      (typeof rec.thumbnailUrl === 'string' && rec.thumbnailUrl.trim()) ||
      undefined

    const urlCandidate =
      (typeof rec.url === 'string' && rec.url.trim()) ||
      (typeof rec.link === 'string' && rec.link.trim()) ||
      (typeof rec.page_url === 'string' && rec.page_url.trim()) ||
      (typeof rec.source_url === 'string' && rec.source_url.trim()) ||
      imageUrlCandidate ||
      ''
    if (!urlCandidate) continue

    const titleCandidate =
      (typeof rec.title === 'string' && rec.title.trim()) ||
      (typeof rec.name === 'string' && rec.name.trim()) ||
      (typeof imageObj?.alt === 'string' && imageObj.alt.trim()) ||
      undefined

    const snippetCandidate =
      (typeof rec.snippet === 'string' && rec.snippet.trim()) ||
      (typeof rec.summary === 'string' && rec.summary.trim()) ||
      (typeof rec.description === 'string' && rec.description.trim()) ||
      (typeof rec.content === 'string' && rec.content.trim()) ||
      undefined

    const publishedCandidate =
      (typeof rec.publishedAt === 'string' && rec.publishedAt.trim()) ||
      (typeof rec.published_at === 'string' && rec.published_at.trim()) ||
      (typeof rec.date === 'string' && rec.date.trim()) ||
      (typeof rec.page_age === 'string' && rec.page_age.trim()) ||
      undefined

    out.push({
      ...(titleCandidate ? { title: titleCandidate } : {}),
      url: urlCandidate,
      ...(snippetCandidate ? { snippet: snippetCandidate } : {}),
      ...(imageUrlCandidate ? { imageUrl: imageUrlCandidate } : {}),
      ...(publishedCandidate ? { publishedAt: publishedCandidate } : {}),
    })
  }
  return out
}

export async function runDeepSeekSearch(
  ctx: DshHostContext,
  body: DeepSeekSearchRequestBody,
  options?: { signal?: AbortSignal; fetchImpl?: typeof fetch },
): Promise<DeepSeekSearchResult> {
  const mode: DeepSeekSearchMode = body.mode ?? 'text'
  if (mode !== 'text' && mode !== 'text_to_image' && mode !== 'image_to_image') {
    throw new DeepSeekApiError(
      400,
      'INVALID_MODE',
      `Invalid search mode "${String(mode)}": expected "text", "text_to_image", or "image_to_image".`,
    )
  }

  const query = typeof body.query === 'string' ? body.query.trim() : ''
  const imageUrl = typeof body.imageUrl === 'string' ? body.imageUrl.trim() : ''

  if (mode === 'image_to_image') {
    if (!imageUrl && !query) {
      throw new DeepSeekApiError(
        400,
        'INVALID_QUERY',
        'image_to_image search requires a non-empty imageUrl.',
      )
    }
  } else if (!query) {
    throw new DeepSeekApiError(400, 'INVALID_QUERY', 'query must be a non-empty string.')
  }

  const maxResults =
    typeof body.maxResults === 'number' && Number.isFinite(body.maxResults) && body.maxResults > 0
      ? Math.min(50, Math.max(1, Math.floor(body.maxResults)))
      : 10

  const timeoutMs =
    typeof body.timeoutMs === 'number' && Number.isFinite(body.timeoutMs) && body.timeoutMs > 0
      ? Math.min(120_000, Math.max(3_000, Math.floor(body.timeoutMs)))
      : 30_000

  const config = await resolveDeepSeekConfig(ctx)
  const fetchFn = options?.fetchImpl ?? globalThis.fetch
  const { signal, cleanup } = createCombinedTimeoutSignal(timeoutMs, options?.signal)

  const tryWebFallback = async (): Promise<DeepSeekSearchResult | null> => {
    if (mode !== 'text' || !query) return null
    const web = getHostService<DshWebService>(ctx, 'web')
    if (typeof web?.search !== 'function') return null
    try {
      const webRes = await web.search({ query, maxResults }, signal)
      const sources = Array.isArray(webRes?.sources) ? webRes.sources : []
      const results = normalizeSearchItems(sources as unknown[], maxResults)
      return {
        ok: true,
        mode,
        query,
        results,
        provider: 'dsh-web',
      }
    } catch {
      return null
    }
  }

  try {
    if (!config.apiKey) {
      const fallback = await tryWebFallback()
      if (fallback) return fallback
      throw new DeepSeekApiError(
        503,
        'MISSING_CREDENTIAL',
        `DeepSeek API key (${config.apiKeyEnv}) is not configured and ctx.web.search fallback is unavailable.`,
      )
    }

    const requestPayload: Record<string, unknown> = {
      type: mode,
      count: maxResults,
      ...(query ? { query } : {}),
      ...(imageUrl ? { image_url: imageUrl } : {}),
      ...(body.needContent === true ? { need_content: true } : {}),
    }

    let resp: Response | null = null
    let transportError: Error | null = null
    try {
      resp = await fetchFn(`${config.baseURL}/v1/tools/search`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${config.apiKey}`,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(requestPayload),
        signal,
      })
    } catch (err) {
      transportError = err instanceof Error ? err : new Error(String(err))
    }

    if (transportError || !resp) {
      const fallback = await tryWebFallback()
      if (fallback) return fallback
      throw new DeepSeekApiError(
        502,
        'UPSTREAM_TRANSPORT',
        `DeepSeek Search request failed: ${transportError?.message ?? 'no response'}`,
      )
    }

    const rawText = await resp.text()
    if (!resp.ok) {
      if (
        mode === 'text' &&
        (resp.status === 404 || resp.status === 405 || resp.status === 501 || resp.status === 503)
      ) {
        const fallback = await tryWebFallback()
        if (fallback) return fallback
      }
      throw new DeepSeekApiError(
        502,
        'UPSTREAM_ERROR',
        extractUpstreamErrorMessage(rawText, resp.status, 'DeepSeek Search'),
        resp.status,
      )
    }

    const trimmed = rawText.trim()
    let parsed: Record<string, unknown> = {}
    if (trimmed) {
      try {
        const val = JSON.parse(trimmed) as unknown
        if (Array.isArray(val)) {
          parsed = { results: val }
        } else if (val && typeof val === 'object') {
          parsed = val as Record<string, unknown>
        }
      } catch (err) {
        if (mode === 'text') {
          const fallback = await tryWebFallback()
          if (fallback) return fallback
        }
        throw new DeepSeekApiError(
          502,
          'UPSTREAM_INVALID_JSON',
          `DeepSeek Search returned invalid JSON: ${err instanceof Error ? err.message : String(err)}`,
        )
      }
    }

    const rawList = Array.isArray(parsed.results)
      ? parsed.results
      : Array.isArray(parsed.items)
        ? parsed.items
        : Array.isArray(parsed.sources)
          ? parsed.sources
          : Array.isArray(parsed.data)
            ? parsed.data
            : []

    return {
      ok: true,
      mode,
      query,
      results: normalizeSearchItems(rawList, maxResults),
      provider: 'deepseek-tools-search',
    }
  } finally {
    cleanup()
  }
}
