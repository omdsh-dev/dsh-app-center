#!/usr/bin/env node
/**
 * Headless Atomic Note Writer & Faithful Source Ingestor for 随记 (`saveNote` & `exitAndIngestNote`).
 *
 * Protocol:
 *   - Reads a single JSON payload from stdin:
 *     `{ appId, appDir, action, input: { content?, title?, folder?, tags?, aliases?, links?, summary?, source?, append?, vaultPath? }, bridgeUrl?, appToken? }`
 *   - Faithful Original + Attachment Preservation:
 *       * When `source` is a local non-MD file (PDF / DOCX / PPTX / image / audio / HTML / TXT / code):
 *         - Copies the original untouched file into `<vault>/attachments/<name>` (collision-safe).
 *         - Records `attachment: attachments/<name>` in YAML frontmatter.
 *         - Prepends `![[attachments/<name>]]` (images) or `> 原始附件：[[attachments/<name>]]` (other files)
 *           at the top of the Markdown note (if not already present).
 *       * When `content` is omitted and `source` is provided:
 *         - `http(s)://...` URL: fetches and converts HTML -> full Markdown via Bridge `/v1/net/fetch`
 *         - Local PDF/DOCX/PPTX/image: extracts full Markdown via Bridge `POST /v1/ocr` (`rich_layout_recognition`)
 *         - Local `.wav` audio: transcribes via Bridge `POST /v1/stt/transcribe`
 *         - Local `.md`/`.markdown`: preserves original Markdown & frontmatter verbatim (no duplicate attachment)
 *         - Local HTML/code/text: converts HTML->MD or wraps code in fenced block, preserving 100% original text
 *   - Returns compact receipt `{ ok: true, result: { saved, shouldExit?, path, absPath, attachmentPath?, title, folder, tags, wordCount, excerpt, appended, vaultPath } }`
 *     with `excerpt` capped at <= 600 chars so callers (especially Agent loops) NEVER blow up context tokens!
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { basename, dirname, extname, join, relative, resolve } from 'node:path'

const MAX_SOURCE_FILE_BYTES = 16 * 1024 * 1024
const MAX_AUDIO_FILE_BYTES = 25 * 1024 * 1024
const FORBIDDEN_SEGMENTS = new Set(['_inbox', 'node_modules', 'Exports', 'attachments'])
const MARKDOWN_EXTENSIONS = new Set(['.md', '.markdown'])
const IMAGE_EXTENSIONS = new Set([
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
const CODE_FENCE_LANG_BY_EXT = {
  '.json': 'json',
  '.csv': 'csv',
  '.tsv': 'tsv',
  '.xml': 'xml',
  '.yaml': 'yaml',
  '.yml': 'yaml',
  '.js': 'javascript',
  '.mjs': 'javascript',
  '.cjs': 'javascript',
  '.ts': 'typescript',
  '.tsx': 'tsx',
  '.jsx': 'jsx',
  '.py': 'python',
  '.swift': 'swift',
  '.go': 'go',
  '.rs': 'rust',
  '.sql': 'sql',
  '.sh': 'bash',
  '.css': 'css',
}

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

function sanitizeAttachmentFileName(raw) {
  const name = basename(String(raw || '').trim())
  const ext = extname(name).replace(/[^a-zA-Z0-9.]/g, '').slice(0, 16)
  const base = basename(name, extname(name))
    .replace(/[\\/:*?"<>|]/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/^\.+/, '')
    .slice(0, 80)
    .trim()
  return `${base || 'attachment'}${ext}`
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
  if (/[:#\[\]{},&*!?|>'"%@`\n]|^\s|\s$/.test(s) || s === '') {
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
  if (frontmatter.attachment) lines.push(`attachment: ${yamlScalar(frontmatter.attachment)}`)
  if (frontmatter.summary) {
    const cleanSummary = String(frontmatter.summary).replace(/\s+/g, ' ').trim().slice(0, 200)
    if (cleanSummary) lines.push(`summary: ${yamlScalar(cleanSummary)}`)
  }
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

function buildCompactExcerpt(text, maxChars = 500) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim()
  if (clean.length <= maxChars) return clean
  const head = clean.slice(0, Math.floor(maxChars * 0.65)).trimEnd()
  const tail = clean.slice(clean.length - Math.floor(maxChars * 0.25)).trimStart()
  return `${head} … ${tail}`
}

function decodeHtmlEntities(input) {
  return String(input || '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&#x27;/gi, "'")
}

function htmlToMarkdown(html) {
  const src = String(html || '')
  const titleMatch = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(src)
  const rawTitle = titleMatch ? decodeHtmlEntities(titleMatch[1]).replace(/\s+/g, ' ').trim() : ''

  let body = src
  const articleMatch = /<article\b[^>]*>([\s\S]*?)<\/article>/i.exec(src)
  const mainMatch = !articleMatch ? /<main\b[^>]*>([\s\S]*?)<\/main>/i.exec(src) : null
  const bodyMatch = !articleMatch && !mainMatch ? /<body\b[^>]*>([\s\S]*?)<\/body>/i.exec(src) : null
  if (articleMatch && articleMatch[1].trim().length >= 120) body = articleMatch[1]
  else if (mainMatch && mainMatch[1].trim().length >= 120) body = mainMatch[1]
  else if (bodyMatch) body = bodyMatch[1]

  body = body
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '\n')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '\n')
    .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, '\n')
    .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, '\n')
    .replace(/<(nav|footer|aside)\b[^>]*>[\s\S]*?<\/\1>/gi, '\n')

  const codeBlocks = []
  body = body.replace(
    /<pre\b[^>]*>\s*(?:<code\b([^>]*)>)?([\s\S]*?)(?:<\/code>)?\s*<\/pre>/gi,
    (_m, codeAttrs = '', inner = '') => {
      const langMatch = /class=["'][^"']*language-([a-zA-Z0-9_+-]+)/i.exec(String(codeAttrs))
      const lang = langMatch ? langMatch[1] : ''
      const cleanCode = decodeHtmlEntities(String(inner).replace(/<[^>]+>/g, '')).replace(/^\n+|\n+$/g, '')
      const idx = codeBlocks.length
      codeBlocks.push(`\n\n\`\`\`${lang}\n${cleanCode}\n\`\`\`\n\n`)
      return `__SUIJI_CODE_BLOCK_${idx}__`
    },
  )

  body = body
    .replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (_m, level, inner) => {
      const t = decodeHtmlEntities(String(inner).replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
      return t ? `\n\n${'#'.repeat(Number(level))} ${t}\n\n` : '\n'
    })
    .replace(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, (_m, href, inner) => {
      const label = decodeHtmlEntities(String(inner).replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
      if (!label) return ''
      if (/^(?:javascript:|#)/i.test(String(href).trim())) return label
      return `[${label}](${href})`
    })
    .replace(/<code\b[^>]*>([\s\S]*?)<\/code>/gi, (_m, inner) => {
      const c = decodeHtmlEntities(String(inner).replace(/<[^>]+>/g, '')).trim()
      return c ? `\`${c}\`` : ''
    })
    .replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_m, _t, inner) => {
      const t = String(inner).replace(/<[^>]+>/g, '').trim()
      return t ? `**${t}**` : ''
    })
    .replace(/<blockquote\b[^>]*>([\s\S]*?)<\/blockquote>/gi, (_m, inner) => {
      const t = decodeHtmlEntities(String(inner).replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
      return t ? `\n\n> ${t}\n\n` : '\n'
    })
    .replace(/<li\b[^>]*>([\s\S]*?)<\/li>/gi, (_m, inner) => {
      const t = String(inner).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
      return t ? `\n- ${t}` : ''
    })
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|tr|section|article|ul|ol|table|header)>/gi, '\n\n')
    .replace(/<[^>]+>/g, ' ')

  body = decodeHtmlEntities(body)
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n[ \t]+/g, '\n')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim()

  body = body.replace(/__SUIJI_CODE_BLOCK_(\d+)__/g, (_m, idxStr) => codeBlocks[Number(idxStr)] || '')
  body = body.replace(/\n{3,}/g, '\n\n').trim()
  return { title: rawTitle, markdown: body }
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

function copySourceFileToAttachments(vaultDir, absSourcePath) {
  const cleanName = sanitizeAttachmentFileName(absSourcePath)
  const ext = extname(cleanName)
  const base = basename(cleanName, ext)
  const attDir = join(vaultDir, 'attachments')
  mkdirSync(attDir, { recursive: true })

  let candidate = `${base}${ext}`
  let counter = 2
  while (existsSync(join(attDir, candidate)) && counter < 1000) {
    candidate = `${base} ${counter}${ext}`
    counter += 1
  }
  const absDest = join(attDir, candidate)
  const relCheck = relative(vaultDir, absDest)
  if (!relCheck || relCheck.startsWith('..') || relCheck.includes('/../')) {
    throw new Error(`Attachment path escapes vault directory: "${candidate}"`)
  }
  copyFileSync(absSourcePath, absDest)
  return relCheck.replace(/\\/g, '/')
}

function prependAttachmentAndSourceHeader(body, opts) {
  const trimmed = String(body || '').trim()
  const headers = []
  if (opts.attachmentPath && !trimmed.includes(opts.attachmentPath)) {
    const ext = extname(opts.attachmentPath).toLowerCase()
    if (IMAGE_EXTENSIONS.has(ext)) {
      headers.push(`![[${opts.attachmentPath}]]`)
    } else {
      headers.push(`> 原始附件：[[${opts.attachmentPath}]]`)
    }
  }
  if (opts.sourceUrl && !trimmed.includes(opts.sourceUrl)) {
    headers.push(`> 原文链接：[${opts.sourceUrl}](${opts.sourceUrl})`)
  }
  if (headers.length === 0) return trimmed
  return `${headers.join('\n')}\n\n${trimmed}`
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
    // ignore OCR failure and fall back to attachment note
  }
  return ''
}

async function transcribeWavViaBridge(filePath, bridgeUrl, appToken, appId) {
  if (!bridgeUrl || !appToken) return ''
  const buf = readFileSync(filePath)
  if (buf.length > MAX_AUDIO_FILE_BYTES) return ''
  const resolvedAppId = appId || process.env.DSH_APP_ID || 'knowledge-studio'
  try {
    const resp = await fetch(`${bridgeUrl.replace(/\/+$/, '')}/v1/stt/transcribe`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        authorization: `Bearer ${appToken}`,
        'x-dsh-app-id': resolvedAppId,
      },
      body: JSON.stringify({ wavBase64: buf.toString('base64') }),
    })
    if (!resp.ok) return ''
    const data = await resp.json()
    return String(data?.text || data?.transcript || data?.value?.text || '').trim()
  } catch {
    return ''
  }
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
  const summary = typeof input.summary === 'string' ? input.summary.trim().slice(0, 200) : ''
  const folder = sanitizeFolder(input.folder)
  const tags = normalizeStringList(input.tags, '#')
  const aliases = normalizeStringList(input.aliases)
  const links = normalizeStringList(input.links, '[[')
  const source = typeof input.source === 'string' ? input.source.trim() : ''
  const append = input.append === true

  if (!content && !source) {
    throw new Error(`${action} requires at least \`content\` or \`source\` (URL / local file path).`)
  }

  const vaultPath = resolveVaultDir(payload.appDir, input.vaultPath, appSettings)
  mkdirSync(vaultPath, { recursive: true })

  let attachmentPath
  let sourceUrl

  if (source) {
    if (/^https?:\/\/\S+$/i.test(source)) {
      sourceUrl = source
      if (!content) {
        const fetched = await fetchUrlSilently(source, payload.bridgeUrl, payload.appToken, appId)
        const isHtml =
          /html/i.test(fetched.contentType) || /<html|<body|<article/i.test(fetched.body.slice(0, 500))
        if (isHtml) {
          const converted = htmlToMarkdown(fetched.body)
          if (!title && converted.title) title = converted.title
          content = converted.markdown || source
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
      }
    } else {
      const absSource = resolve(source)
      if (!existsSync(absSource)) {
        if (!content) {
          throw new Error(`Source file not found: "${source}"`)
        }
      } else {
        const st = statSync(absSource)
        if (!st.isFile()) {
          if (!content) {
            throw new Error(`Source path is not a file: "${source}"`)
          }
        } else {
          const ext = extname(absSource).toLowerCase()
          // Always preserve original non-MD file in `<vault>/attachments/`
          if (!MARKDOWN_EXTENSIONS.has(ext)) {
            attachmentPath = copySourceFileToAttachments(vaultPath, absSource)
          }
          if (!content) {
            if (OCR_EXTENSIONS.has(ext)) {
              const ocrText = await recognizeViaBridgeOcr(absSource, payload.bridgeUrl, payload.appToken, appId)
              content = ocrText || `> 来源文件：\`${basename(absSource)}\``
            } else if (ext === '.wav') {
              const transcript = await transcribeWavViaBridge(absSource, payload.bridgeUrl, payload.appToken, appId)
              content = transcript || `> 来源音频：\`${basename(absSource)}\``
            } else {
              if (st.size > MAX_SOURCE_FILE_BYTES) {
                throw new Error(`Source file exceeds 16 MiB headless limit: "${source}"`)
              }
              const rawFile = readFileSync(absSource, 'utf8')
              if (ext === '.html' || ext === '.htm') {
                const converted = htmlToMarkdown(rawFile)
                if (!title && converted.title) title = converted.title
                content = converted.markdown
              } else if (CODE_FENCE_LANG_BY_EXT[ext]) {
                const fence = rawFile.includes('```') ? '~~~~' : '```'
                content = `${fence}${CODE_FENCE_LANG_BY_EXT[ext]}\n${rawFile.trim()}\n${fence}`
              } else {
                content = rawFile.trim()
              }
            }
          }
          if (!title) {
            title = basename(absSource, ext) || '导入文档'
          }
        }
      }
    }
  }

  if (!title) {
    title = deriveTitleFromContent(content, '随手记')
  }

  const leadingH1Match = /^#\s+([^\n]+)\n+/.exec(content)
  const shouldStripDuplicateH1 =
    isExitAndIngest &&
    leadingH1Match &&
    leadingH1Match[1].trim().toLowerCase() === title.trim().toLowerCase()
  const cleanedContent = shouldStripDuplicateH1
    ? content.slice(leadingH1Match[0].length).trim() || content
    : content
  const bodyWithHeader = prependAttachmentAndSourceHeader(cleanedContent, {
    attachmentPath,
    sourceUrl,
  })

  const target = allocateTargetPath(vaultPath, folder, title, append)
  mkdirSync(dirname(target.absPath), { recursive: true })

  const today = new Date().toISOString().slice(0, 10)
  const finalBody = appendWikilinksSection(bodyWithHeader, links)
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
        attachment: attachmentPath,
        summary: summary || undefined,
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
        ...(attachmentPath ? { attachmentPath } : {}),
        title,
        folder,
        tags: finalTags,
        wordCount: countWords(finalBody),
        excerpt: buildCompactExcerpt(cleanedContent, 500),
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
