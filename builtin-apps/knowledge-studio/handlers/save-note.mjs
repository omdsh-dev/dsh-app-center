#!/usr/bin/env node
/**
 * Headless Atomic Note Writer for 随记 (`saveNote` & `exitAndIngestNote`).
 *
 * Protocol:
 *   - Reads a single JSON payload from stdin:
 *     `{ appId, appDir, action, input: { content?, title?, folder?, tags?, aliases?, links?, source?, append?, vaultPath? }, bridgeUrl?, appToken? }`
 *   - Writes a standard Obsidian Markdown (`.md`) note atomically (single write, no placeholder/rename)
 *     directly into the active vault WITHOUT waking UI or hijacking WebSockets.
 *   - Resolves target vault in order: `input.vaultPath` -> `<appDir>/data/settings.json` (`vaultPath`) -> `<appDir>/vault`.
 *   - Respects `<appDir>/data/settings.json` (`autoTag`).
 *   - When `content` is omitted and `source` is provided:
 *       * `http(s)://...` URL: fetches readable text via Bridge `/v1/net/fetch` (or native `fetch` fallback)
 *       * Local PDF/DOCX/PPTX/image file: extracts via Bridge `POST /v1/ocr` (zero nested Agent!)
 *       * Local text/Markdown/HTML file: reads UTF-8 directly from disk
 *   - Writes `{ ok: true, result: { saved, shouldExit?, path, absPath, title, folder, tags, wordCount, appended, vaultPath } }` to stdout.
 */
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { basename, dirname, extname, join, relative, resolve } from 'node:path'

const MAX_SOURCE_FILE_BYTES = 2 * 1024 * 1024
const FORBIDDEN_SEGMENTS = new Set(['_inbox', 'node_modules', 'Exports'])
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

function readStdin() {
  return new Promise((resolvePromise, rejectPromise) => {
    const chunks = []
    process.stdin.on('data', (chunk) => chunks.push(chunk))
    process.stdin.on('end', () => resolvePromise(Buffer.concat(chunks).toString('utf8')))
    process.stdin.on('error', rejectPromise)
  })
}

function readAppSettings(appDir) {
  if (!appDir) return {}
  try {
    const settingsPath = join(resolve(appDir), 'data', 'settings.json')
    if (!existsSync(settingsPath)) return {}
    const parsed = JSON.parse(readFileSync(settingsPath, 'utf8'))
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed.values && typeof parsed.values === 'object' ? parsed.values : parsed
    }
  } catch {
    // ignore malformed or unreadable settings
  }
  return {}
}

function sanitizeFileName(raw) {
  const cleaned = String(raw || '')
    .trim()
    .replace(/[\\/:*?"<>|]/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/^\.+/, '')
    .slice(0, 80)
    .trim()
  return cleaned || '未命名笔记'
}

function sanitizeFolder(raw) {
  const norm = String(raw || '')
    .replace(/\\/g, '/')
    .replace(/^\/+|\/+$/g, '')
    .trim()
  if (!norm || norm === '全部' || norm === '未分类' || norm === '根目录') return ''
  const parts = norm.split('/').filter(Boolean)
  for (const seg of parts) {
    if (seg === '.' || seg === '..' || seg.startsWith('.') || FORBIDDEN_SEGMENTS.has(seg)) {
      throw new Error(`Invalid folder segment: "${seg}"`)
    }
    if (/[\\:*?"<>|]/.test(seg)) {
      throw new Error(`Invalid character in folder path: "${seg}"`)
    }
  }
  return parts.join('/')
}

function normalizeStringList(raw, stripPrefix = '') {
  if (!Array.isArray(raw)) return []
  const seen = new Set()
  const out = []
  for (const item of raw) {
    let val = String(item ?? '').trim()
    if (stripPrefix === '#') {
      val = val.replace(/^#+/, '').trim()
    } else if (stripPrefix === '[[' && val.startsWith('[[') && val.endsWith(']]')) {
      val = val.slice(2, -2).trim()
    } else if (stripPrefix && val.startsWith(stripPrefix)) {
      val = val.slice(stripPrefix.length).trim()
    }
    if (val && !seen.has(val)) {
      seen.add(val)
      out.push(val)
    }
  }
  return out
}

function yamlScalar(val) {
  const s = String(val ?? '')
  if (/[:#\[\]{},&*!?|>'"%@`]|^\s|\s$/.test(s) || s === '') {
    return JSON.stringify(s)
  }
  return s
}

function serializeObsidianMarkdown(frontmatter, body) {
  const lines = ['---']
  if (frontmatter.tags && frontmatter.tags.length > 0) {
    lines.push(`tags: [${frontmatter.tags.map(yamlScalar).join(', ')}]`)
  }
  if (frontmatter.aliases && frontmatter.aliases.length > 0) {
    lines.push(`aliases: [${frontmatter.aliases.map(yamlScalar).join(', ')}]`)
  }
  if (frontmatter.created) lines.push(`created: ${yamlScalar(frontmatter.created)}`)
  if (frontmatter.updated) lines.push(`updated: ${yamlScalar(frontmatter.updated)}`)
  if (frontmatter.source) lines.push(`source: ${yamlScalar(frontmatter.source)}`)
  lines.push('---')
  const cleanBody = String(body || '').replace(/^\r?\n+/, '')
  return `${lines.join('\n')}\n\n${cleanBody.endsWith('\n') ? cleanBody : `${cleanBody}\n`}`
}

function appendWikilinksSection(markdown, links) {
  if (!links || links.length === 0) return markdown
  const missing = links.filter((l) => l && !markdown.includes(`[[${l}]]`))
  if (missing.length === 0) return markdown
  const bullets = missing.map((l) => `- [[${l}]]`).join('\n')
  const trimmed = String(markdown || '').trimEnd()
  return `${trimmed}\n\n## 关联笔记\n\n${bullets}\n`
}

function countWords(text) {
  const s = String(text || '').trim()
  if (!s) return 0
  const cjk = (s.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g) || []).length
  const latin = (s.replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g, ' ').match(/[a-zA-Z0-9_]+/g) || []).length
  return cjk + latin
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

function resolveVaultDir(appDir, requestedVaultPath, appSettings) {
  if (typeof requestedVaultPath === 'string' && requestedVaultPath.trim()) {
    return resolve(requestedVaultPath.trim())
  }
  if (typeof appSettings?.vaultPath === 'string' && appSettings.vaultPath.trim()) {
    return resolve(appSettings.vaultPath.trim())
  }
  const base = typeof appDir === 'string' && appDir.trim() ? resolve(appDir.trim()) : process.cwd()
  return join(base, 'vault')
}

async function fetchUrlSilently(url, bridgeUrl, appToken, appId) {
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
        body: JSON.stringify({ url, method: 'GET', responseType: 'text', timeoutMs: 20000 }),
      })
      if (resp.ok) {
        const data = await resp.json()
        if (data?.ok && typeof data.body === 'string') {
          return { body: data.body, contentType: String(data.contentType || '') }
        }
      }
    } catch {
      // Fall through to direct fetch
    }
  }
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 20000)
  try {
    const resp = await fetch(url, { signal: controller.signal })
    if (!resp.ok) {
      throw new Error(`HTTP ${resp.status} while fetching ${url}`)
    }
    const body = await resp.text()
    const contentType = resp.headers.get('content-type') || ''
    return { body, contentType }
  } finally {
    clearTimeout(timer)
  }
}

async function recognizeViaBridgeOcr(filePath, bridgeUrl, appToken, appId) {
  if (!bridgeUrl || !appToken) return ''
  const resolvedAppId = appId || process.env.DSH_APP_ID || 'knowledge-studio'
  try {
    const resp = await fetch(`${bridgeUrl.replace(/\/+$/, '')}/v1/ocr`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        authorization: `Bearer ${appToken}`,
        'x-dsh-app-id': resolvedAppId,
      },
      body: JSON.stringify({ filePath, purpose: 'rich_layout_recognition' }),
    })
    if (!resp.ok) return ''
    const data = await resp.json()
    if (data?.ok && typeof data.fullText === 'string' && data.fullText.trim()) {
      return data.fullText.trim()
    }
  } catch {
    // ignore OCR failure and fall back to metadata note
  }
  return ''
}

function deriveTitleFromContent(content, fallback = '未命名笔记') {
  const lines = String(content || '')
    .split(/\r?\n/)
    .map((l) => l.replace(/^#+\s*/, '').replace(/^[-*]\s+/, '').trim())
    .filter(Boolean)
  if (lines.length === 0) return fallback
  const first = lines[0]
  return first.length > 40 ? first.slice(0, 40).trim() : first
}

function allocateTargetPath(vaultDir, folder, title, append) {
  const baseName = sanitizeFileName(title)
  const makeRel = (suffix = '') => (folder ? `${folder}/${baseName}${suffix}.md` : `${baseName}${suffix}.md`)

  const ensureInsideVault = (relPath) => {
    const abs = resolve(vaultDir, relPath)
    const relCheck = relative(vaultDir, abs)
    if (!relCheck || relCheck.startsWith('..') || relCheck.includes('/../')) {
      throw new Error(`Target path escapes vault directory: "${relPath}"`)
    }
    return { relPath: relCheck.replace(/\\/g, '/'), absPath: abs }
  }

  const primary = ensureInsideVault(makeRel())
  if (append || !existsSync(primary.absPath)) {
    return primary
  }

  let counter = 2
  while (counter < 1000) {
    const candidate = ensureInsideVault(makeRel(` ${counter}`))
    if (!existsSync(candidate.absPath)) return candidate
    counter += 1
  }
  return ensureInsideVault(makeRel(` ${Date.now()}`))
}

async function main() {
  const rawStdin = (await readStdin()).trim()
  const payload = rawStdin ? JSON.parse(rawStdin) : {}
  const appId =
    (typeof payload.appId === 'string' && payload.appId.trim()) ||
    (typeof process.env.DSH_APP_ID === 'string' && process.env.DSH_APP_ID.trim()) ||
    'knowledge-studio'
  const action = typeof payload.action === 'string' ? payload.action : 'saveNote'
  const isExitAndIngest = action === 'exitAndIngestNote'
  const input = payload && typeof payload.input === 'object' && payload.input !== null ? payload.input : {}
  const appSettings = readAppSettings(payload.appDir)
  const autoTagEnabled = appSettings.autoTag !== false

  let content = typeof input.content === 'string' ? input.content.trim() : ''
  let title = typeof input.title === 'string' ? input.title.trim() : ''
  const folder = sanitizeFolder(input.folder)
  const tags = normalizeStringList(input.tags, '#')
  const aliases = normalizeStringList(input.aliases)
  const links = normalizeStringList(input.links, '[[')
  const source = typeof input.source === 'string' ? input.source.trim() : ''
  const append = input.append === true

  if (!content && !source) {
    throw new Error(`${action} requires at least \`content\` or \`source\` (URL / local file path).`)
  }

  if (!content && source) {
    if (/^https?:\/\/\S+$/i.test(source)) {
      const fetched = await fetchUrlSilently(source, payload.bridgeUrl, payload.appToken, appId)
      const isHtml =
        /html/i.test(fetched.contentType) || /<html|<body|<article/i.test(fetched.body.slice(0, 500))
      if (isHtml) {
        const extracted = extractReadableTextFromHtml(fetched.body)
        if (!title && extracted.title) title = extracted.title
        content = extracted.text || source
      } else {
        content = fetched.body.trim() || source
      }
      if (!title) {
        try {
          title = new URL(source).hostname
        } catch {
          title = '网页摘录'
        }
      }
      if (tags.length === 0 && autoTagEnabled) tags.push('网页')
    } else {
      const absSource = resolve(source)
      if (!existsSync(absSource)) {
        throw new Error(`Source file not found: "${source}"`)
      }
      const st = statSync(absSource)
      if (!st.isFile()) {
        throw new Error(`Source path is not a file: "${source}"`)
      }
      const ext = extname(absSource).toLowerCase()
      if (OCR_EXTENSIONS.has(ext)) {
        const ocrText = await recognizeViaBridgeOcr(absSource, payload.bridgeUrl, payload.appToken, appId)
        content = ocrText || `> 来源文件：\`${absSource}\`\n`
      } else {
        if (st.size > MAX_SOURCE_FILE_BYTES) {
          throw new Error(`Source file exceeds 2 MiB headless limit: "${source}"`)
        }
        const rawFile = readFileSync(absSource, 'utf8')
        if (ext === '.html' || ext === '.htm') {
          const extracted = extractReadableTextFromHtml(rawFile)
          if (!title && extracted.title) title = extracted.title
          content = extracted.text
        } else {
          content = rawFile.trim()
        }
      }
      if (!title) {
        title = basename(absSource, ext) || '导入文档'
      }
    }
  }

  if (!title) {
    title = deriveTitleFromContent(content, '随手记')
  }

  const cleanedContent = isExitAndIngest
    ? content.replace(/^#\s+[^\n]+\n+/, '').trim() || content
    : content

  const vaultPath = resolveVaultDir(payload.appDir, input.vaultPath, appSettings)
  mkdirSync(vaultPath, { recursive: true })

  const target = allocateTargetPath(vaultPath, folder, title, append)
  mkdirSync(dirname(target.absPath), { recursive: true })

  const today = new Date().toISOString().slice(0, 10)
  const finalBody = appendWikilinksSection(cleanedContent, links)
  const defaultTag = isExitAndIngest ? '随手记' : '静默入库'
  const finalTags = tags.length > 0 ? tags : autoTagEnabled ? [defaultTag] : []
  let appended = false

  if (append && existsSync(target.absPath)) {
    const existing = readFileSync(target.absPath, 'utf8').trimEnd()
    const separator = existing ? '\n\n---\n\n' : ''
    const merged = `${existing}${separator}${finalBody.endsWith('\n') ? finalBody : `${finalBody}\n`}`
    writeFileSync(target.absPath, merged, 'utf8')
    appended = true
  } else {
    const fullMarkdown = serializeObsidianMarkdown(
      {
        tags: finalTags.length > 0 ? finalTags : undefined,
        aliases: aliases.length > 0 ? aliases : undefined,
        created: today,
        updated: today,
        source: source || undefined,
      },
      finalBody,
    )
    writeFileSync(target.absPath, fullMarkdown, 'utf8')
  }

  process.stdout.write(
    JSON.stringify({
      ok: true,
      result: {
        saved: true,
        ...(isExitAndIngest ? { shouldExit: true } : {}),
        path: target.relPath,
        absPath: target.absPath,
        title,
        folder,
        tags: finalTags,
        wordCount: countWords(finalBody),
        appended,
        vaultPath,
      },
    }),
  )
}

main().catch((err) => {
  const message = err instanceof Error ? err.message : String(err)
  process.stdout.write(JSON.stringify({ ok: false, error: message }))
  process.exitCode = 1
})
