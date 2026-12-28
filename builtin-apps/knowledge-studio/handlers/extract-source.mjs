#!/usr/bin/env node
/**
 * Deterministic Headless Source Extractor for 随记 (`extractSource` / `suiji_extract_source`).
 *
 * ZERO LLM calls, ZERO nested Agent sessions!
 * Fast deterministic preprocessing so the single outer Agent loop extracts content and then
 * writes ONCE via headless `suiji_exit_and_ingest`:
 *   1. `http(s)://...` URLs: fetches via Bridge `/v1/net/fetch` (or direct `fetch` fallback)
 *      and extracts readable text + `<title>`. If page is dynamic/empty, returns a clean
 *      `fallbackHint` so the outer Agent uses its own web tool in the SAME loop.
 *   2. Local plain text / Markdown / code / HTML / JSON / CSV: direct UTF-8 read.
 *   3. Local PDF / DOCX / PPTX / Images: calls Bridge `POST /v1/ocr` (`rich_layout_recognition`).
 *   4. Local Audio: calls Bridge `POST /v1/stt/transcribe` (for supported formats like `.wav`).
 *   5. Complex/unknown binaries (`.xlsx`, `.zip`, `.sqlite`, etc.): returns `extracted: false`
 *      with a clear `fallbackHint` so the outer Agent inspects it with its own tools in ONE loop.
 */
import { existsSync, readFileSync, statSync } from 'node:fs'
import { basename, extname, resolve } from 'node:path'

const MAX_TEXT_FILE_BYTES = 4 * 1024 * 1024
const MAX_AUDIO_FILE_BYTES = 25 * 1024 * 1024

const TEXT_EXTENSIONS = new Set([
  '.md',
  '.markdown',
  '.txt',
  '.text',
  '.html',
  '.htm',
  '.json',
  '.csv',
  '.tsv',
  '.xml',
  '.yaml',
  '.yml',
  '.log',
  '.js',
  '.mjs',
  '.cjs',
  '.ts',
  '.tsx',
  '.jsx',
  '.py',
  '.swift',
  '.go',
  '.rs',
  '.sql',
  '.sh',
  '.css',
])

const OCR_EXTENSIONS = new Set([
  '.pdf',
  '.docx',
  '.pptx',
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.gif',
  '.bmp',
  '.tiff',
  '.tif',
  '.heic',
])

const AUDIO_EXTENSIONS = new Set(['.wav', '.mp3', '.m4a', '.ogg', '.webm', '.flac', '.aac'])

function readStdin() {
  return new Promise((resolvePromise, rejectPromise) => {
    const chunks = []
    process.stdin.on('data', (chunk) => chunks.push(chunk))
    process.stdin.on('end', () => resolvePromise(Buffer.concat(chunks).toString('utf8')))
    process.stdin.on('error', rejectPromise)
  })
}

function extractReadableTextFromHtml(html) {
  const titleMatch = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)
  const rawTitle = titleMatch ? titleMatch[1].replace(/\s+/g, ' ').trim() : ''
  const cleaned = String(html || '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<(nav|footer|aside|header)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<\/(p|div|h1|h2|h3|h4|h5|h6|li|tr|blockquote|section|article|br)>/gi, '\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
  return { title: rawTitle, text: cleaned }
}

function truncateText(text, maxChars) {
  const s = String(text || '').trim()
  if (s.length <= maxChars) return { text: s, truncated: false }
  return { text: s.slice(0, maxChars), truncated: true }
}

async function fetchUrl(url, bridgeUrl, appToken, appId) {
  if (bridgeUrl && appToken) {
    const resolvedAppId = appId || process.env.DSH_APP_ID || 'knowledge-studio'
    try {
      const resp = await fetch(`${bridgeUrl.replace(/\/+$/, '')}/v1/net/fetch`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          authorization: `Bearer ${appToken}`,
          'x-dsh-app-id': resolvedAppId,
        },
        body: JSON.stringify({ url, method: 'GET', responseType: 'text', timeoutMs: 25000 }),
      })
      if (resp.ok) {
        const data = await resp.json()
        if (data?.ok && typeof data.body === 'string') {
          return { ok: true, body: data.body, contentType: String(data.contentType || '') }
        }
      }
    } catch {
      // fall through to native fetch
    }
  }
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 20000)
  try {
    const resp = await fetch(url, { signal: controller.signal })
    if (!resp.ok) {
      return { ok: false, error: `HTTP ${resp.status} ${resp.statusText || ''}`.trim() }
    }
    const body = await resp.text()
    return { ok: true, body, contentType: resp.headers.get('content-type') || '' }
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) }
  } finally {
    clearTimeout(timer)
  }
}

async function runBridgeOcr(filePath, bridgeUrl, appToken, appId) {
  if (!bridgeUrl || !appToken) {
    throw new Error('DSH Bridge OCR 服务未配置（缺少 bridgeUrl 或 appToken）。')
  }
  const resolvedAppId = appId || process.env.DSH_APP_ID || 'knowledge-studio'
  const resp = await fetch(`${bridgeUrl.replace(/\/+$/, '')}/v1/ocr`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${appToken}`,
      'x-dsh-app-id': resolvedAppId,
    },
    body: JSON.stringify({ filePath, purpose: 'rich_layout_recognition' }),
  })
  const data = await resp.json().catch(() => null)
  if (!resp.ok || !data?.ok) {
    throw new Error(data?.error || `OCR 请求失败（HTTP ${resp.status}）`)
  }
  return {
    text: String(data.fullText || '').trim(),
    pageCount: typeof data.pageCount === 'number' ? data.pageCount : undefined,
  }
}

async function runBridgeStt(filePath, ext, bridgeUrl, appToken, appId) {
  if (!bridgeUrl || !appToken) {
    throw new Error('DSH Bridge 语音转写服务未配置。')
  }
  if (ext !== '.wav') {
    return {
      ok: false,
      fallbackHint: `暂仅支持直接转写 .wav 音频（当前为 ${ext}），请使用内置工具转码为 wav 或提示用户转换格式。`,
    }
  }
  const buf = readFileSync(filePath)
  if (buf.length > MAX_AUDIO_FILE_BYTES) {
    throw new Error('音频文件超过 25 MiB 限制。')
  }
  const resolvedAppId = appId || process.env.DSH_APP_ID || 'knowledge-studio'
  const resp = await fetch(`${bridgeUrl.replace(/\/+$/, '')}/v1/stt/transcribe`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${appToken}`,
      'x-dsh-app-id': resolvedAppId,
    },
    body: JSON.stringify({ wavBase64: buf.toString('base64') }),
  })
  const data = await resp.json().catch(() => null)
  const transcript = String(data?.text || data?.transcript || data?.value?.text || '').trim()
  if (!resp.ok || !transcript) {
    throw new Error(data?.error || '语音转写失败或未识别出有效内容。')
  }
  return { ok: true, text: transcript }
}

async function main() {
  const rawStdin = (await readStdin()).trim()
  const payload = rawStdin ? JSON.parse(rawStdin) : {}
  const input = payload && typeof payload.input === 'object' && payload.input !== null ? payload.input : {}
  const appId =
    (typeof payload.appId === 'string' && payload.appId.trim()) ||
    (typeof process.env.DSH_APP_ID === 'string' && process.env.DSH_APP_ID.trim()) ||
    'knowledge-studio'

  const source = typeof input.source === 'string' ? input.source.trim() : ''
  if (!source) {
    throw new Error('extractSource requires a non-empty `source` URL or local file path.')
  }
  const rawMax = typeof input.maxChars === 'number' && Number.isFinite(input.maxChars) ? Math.floor(input.maxChars) : 24000
  const maxChars = Math.max(1000, Math.min(60000, rawMax))

  // 1. URL extraction
  if (/^https?:\/\/\S+$/i.test(source)) {
    let hostLabel = source
    try {
      hostLabel = new URL(source).hostname
    } catch {
      // keep raw
    }
    const fetched = await fetchUrl(source, payload.bridgeUrl, payload.appToken, appId)
    if (!fetched.ok) {
      process.stdout.write(
        JSON.stringify({
          ok: true,
          result: {
            extracted: false,
            kind: 'url',
            source,
            title: hostLabel,
            text: '',
            truncated: false,
            fallbackHint: `直接抓取失败（${fetched.error}）。请改用你的内置网页抓取/搜索工具获取内容，再调用 suiji_exit_and_ingest 入库。`,
          },
        }),
      )
      return
    }

    const isHtml =
      /html/i.test(fetched.contentType || '') || /<html|<body|<article/i.test(fetched.body.slice(0, 500))
    let title = hostLabel
    let rawText = ''
    if (isHtml) {
      const parsed = extractReadableTextFromHtml(fetched.body)
      if (parsed.title) title = parsed.title
      rawText = parsed.text
    } else {
      rawText = fetched.body.trim()
    }

    const { text, truncated } = truncateText(rawText, maxChars)
    if (text.length < 80) {
      process.stdout.write(
        JSON.stringify({
          ok: true,
          result: {
            extracted: false,
            kind: 'url',
            source,
            title,
            text,
            truncated,
            fallbackHint: '直接抓取的正文过短（可能是动态渲染或受访问限制页面）。请改用你的内置网页工具读取后，再调用 suiji_exit_and_ingest 入库。',
          },
        }),
      )
      return
    }

    process.stdout.write(
      JSON.stringify({
        ok: true,
        result: {
          extracted: true,
          kind: 'url',
          source,
          title,
          text,
          truncated,
        },
      }),
    )
    return
  }

  // 2. Local file extraction
  const absPath = resolve(source)
  if (!existsSync(absPath)) {
    throw new Error(`找不到本地文件：${source}`)
  }
  const st = statSync(absPath)
  if (!st.isFile()) {
    throw new Error(`目标路径不是文件：${source}`)
  }

  const ext = extname(absPath).toLowerCase()
  const baseTitle = basename(absPath, ext) || basename(absPath)

  if (TEXT_EXTENSIONS.has(ext)) {
    if (st.size > MAX_TEXT_FILE_BYTES) {
      throw new Error(`文本文件超过 4 MiB 限制：${source}`)
    }
    const raw = readFileSync(absPath, 'utf8')
    let title = baseTitle
    let body = raw
    if (ext === '.html' || ext === '.htm') {
      const parsed = extractReadableTextFromHtml(raw)
      if (parsed.title) title = parsed.title
      body = parsed.text
    }
    const { text, truncated } = truncateText(body, maxChars)
    process.stdout.write(
      JSON.stringify({
        ok: true,
        result: {
          extracted: true,
          kind: 'text',
          source: absPath,
          title,
          text,
          truncated,
        },
      }),
    )
    return
  }

  if (OCR_EXTENSIONS.has(ext)) {
    const ocr = await runBridgeOcr(absPath, payload.bridgeUrl, payload.appToken, appId)
    const { text, truncated } = truncateText(ocr.text, maxChars)
    process.stdout.write(
      JSON.stringify({
        ok: true,
        result: {
          extracted: text.length > 0,
          kind: 'ocr',
          source: absPath,
          title: baseTitle,
          text,
          ...(ocr.pageCount !== undefined ? { pageCount: ocr.pageCount } : {}),
          truncated,
          ...(text.length === 0
            ? { fallbackHint: 'OCR 未识别出有效文字，请检查文件清晰度或使用其他工具查看。' }
            : {}),
        },
      }),
    )
    return
  }

  if (AUDIO_EXTENSIONS.has(ext)) {
    const stt = await runBridgeStt(absPath, ext, payload.bridgeUrl, payload.appToken, appId)
    if (!stt.ok) {
      process.stdout.write(
        JSON.stringify({
          ok: true,
          result: {
            extracted: false,
            kind: 'audio',
            source: absPath,
            title: baseTitle,
            text: '',
            truncated: false,
            fallbackHint: stt.fallbackHint,
          },
        }),
      )
      return
    }
    const { text, truncated } = truncateText(stt.text, maxChars)
    process.stdout.write(
      JSON.stringify({
        ok: true,
        result: {
          extracted: true,
          kind: 'audio',
          source: absPath,
          title: baseTitle,
          text,
          truncated,
        },
      }),
    )
    return
  }

  // Unsupported/complex binary format -> delegate to outer Agent's own tools in the SAME loop
  process.stdout.write(
    JSON.stringify({
      ok: true,
      result: {
        extracted: false,
        kind: 'unsupported',
        source: absPath,
        title: baseTitle,
        text: '',
        truncated: false,
        fallbackHint: `格式 ${ext || '未知'} 不支持直接文本/OCR 提取，请在同一轮内使用你的内置工具（如 python/bash）直接读取 ${absPath}，整理后调用 suiji_exit_and_ingest 入库。`,
      },
    }),
  )
}

main().catch((err) => {
  const message = err instanceof Error ? err.message : String(err)
  process.stdout.write(JSON.stringify({ ok: false, error: message }))
  process.exitCode = 1
})
