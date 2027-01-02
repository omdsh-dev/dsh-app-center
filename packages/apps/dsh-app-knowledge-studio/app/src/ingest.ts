/**
 * Faithful Conversion, Original-Attachment & Cost-Guarded Ingestion Pipeline (`src/ingest.ts`).
 *
 * Core Principles:
 *   1. ZERO body rewriting: ingestion faithfully converts every source into complete Markdown
 *      and preserves 100% of the original content (never replacing the note with an AI summary).
 *   2. Original Attachment Preservation: every non-Markdown file (PDF / DOCX / PPTX / Image /
 *      Audio / HTML / TXT / Code / JSON / CSV) is also saved verbatim into `<vault>/attachments/`
 *      and linked/embedded at the top of the `.md` note + recorded in YAML frontmatter `attachment`.
 *      Native `.md` / `.markdown` files are imported directly without duplicating into `attachments/`.
 *   3. Strict Token & Cost Guard: the `auxiliary` LLM is ONLY called for lightweight metadata
 *      (`title`, `topic`, `tags`, `summary`, `links`) on a head+tail sample strictly capped at
 *      `METADATA_SAMPLE_MAX_CHARS = 3000` chars and `maxTokens = 300`.
 *      Zero-cost skip: when `autoTag === false` OR an imported `.md` already has frontmatter `tags`,
 *      the LLM call is skipped completely (0 tokens).
 *   4. Granular Real-Time Progress: emits `onProgress(IngestTaskProgress)` at every stage
 *      (`saving-attachment` -> `extracting` -> `tagging` -> `writing` -> `done` / `error`)
 *      while keeping single atomic `.md` write (ZERO placeholder files).
 */
import type {
  IngestRetryPayload,
  IngestStage,
  IngestTaskProgress,
  KnowledgeItem,
  SourceType,
} from './types'
import { KnowledgeVault, countWords, createId, extractExcerpt, sanitizeNoteFileName } from './vault'
import { appendWikilinksSection, parseFrontmatter } from './wikilinks'

export type FileIngestStrategy = 'preset-text' | 'preset-ocr' | 'preset-audio' | 'unsupported'

export const METADATA_SAMPLE_MAX_CHARS = 3000
export const METADATA_MAX_OUTPUT_TOKENS = 300

const MARKDOWN_EXTENSIONS = new Set(['md', 'markdown'])

const IMAGE_EXTENSIONS = new Set([
  'png',
  'jpg',
  'jpeg',
  'webp',
  'gif',
  'bmp',
  'tiff',
  'tif',
  'heic',
])

const CODE_FENCE_LANG_BY_EXT: Record<string, string> = {
  json: 'json',
  csv: 'csv',
  tsv: 'tsv',
  xml: 'xml',
  yaml: 'yaml',
  yml: 'yaml',
  js: 'javascript',
  mjs: 'javascript',
  cjs: 'javascript',
  ts: 'typescript',
  tsx: 'tsx',
  jsx: 'jsx',
  py: 'python',
  swift: 'swift',
  go: 'go',
  rs: 'rust',
  sql: 'sql',
  sh: 'bash',
  css: 'css',
}

const PRESET_TEXT_EXTENSIONS = new Set([
  'md',
  'markdown',
  'txt',
  'text',
  'html',
  'htm',
  'json',
  'csv',
  'tsv',
  'xml',
  'yaml',
  'yml',
  'log',
  'js',
  'mjs',
  'cjs',
  'ts',
  'tsx',
  'jsx',
  'py',
  'swift',
  'go',
  'rs',
  'sql',
  'sh',
  'css',
])

const PRESET_OCR_EXTENSIONS = new Set([
  'pdf',
  'docx',
  'pptx',
  'png',
  'jpg',
  'jpeg',
  'webp',
  'gif',
  'bmp',
  'tiff',
  'tif',
  'heic',
])

const PRESET_AUDIO_EXTENSIONS = new Set(['wav', 'mp3', 'm4a', 'ogg', 'webm', 'flac', 'aac', 'opus'])
const PRESET_VIDEO_EXTENSIONS = new Set(['mp4', 'mov', 'm4v'])

export function isAudioExtension(ext: string): boolean {
  return PRESET_AUDIO_EXTENSIONS.has(ext.toLowerCase())
}

export function isVideoExtension(ext: string): boolean {
  return PRESET_VIDEO_EXTENSIONS.has(ext.toLowerCase())
}

export function isMediaEmbedExtension(ext: string): boolean {
  const e = ext.toLowerCase()
  return isImageExtension(e) || isAudioExtension(e) || isVideoExtension(e) || e === 'pdf'
}

export function getExt(filename: string): string {
  const m = /\.([a-zA-Z0-9]+)$/.exec(filename.trim())
  return m ? m[1].toLowerCase() : ''
}

export function isMarkdownExtension(ext: string): boolean {
  return MARKDOWN_EXTENSIONS.has(ext.toLowerCase())
}

export function isImageExtension(ext: string): boolean {
  return IMAGE_EXTENSIONS.has(ext.toLowerCase())
}

export function classifyFileIngestStrategy(filename: string, mimeType = ''): FileIngestStrategy {
  const ext = getExt(filename)
  if (PRESET_TEXT_EXTENSIONS.has(ext) || mimeType.startsWith('text/')) return 'preset-text'
  if (PRESET_OCR_EXTENSIONS.has(ext) || mimeType.startsWith('image/')) return 'preset-ocr'
  if (PRESET_AUDIO_EXTENSIONS.has(ext) || mimeType.startsWith('audio/')) return 'preset-audio'
  return 'unsupported'
}

export function getBaseName(pathOrName: string): string {
  const clean = pathOrName.replace(/\/+$/, '')
  const idx = clean.lastIndexOf('/')
  return idx >= 0 ? clean.slice(idx + 1) : clean
}

export function isLikelyUrl(text: string): boolean {
  const t = text.trim()
  return /^https?:\/\/\S+$/i.test(t)
}

function decodeHtmlEntities(input: string): string {
  return String(input || '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&#x27;/gi, "'")
    .replace(/&#(\d+);/g, (_m, dec) => {
      const code = Number(dec)
      return Number.isFinite(code) && code > 0 ? String.fromCodePoint(code) : ''
    })
}

/**
 * Deterministic HTML -> clean Markdown converter that preserves headings, lists,
 * blockquotes, links, images, inline/fenced code, and paragraph structure without
 * discarding original content.
 */
export function htmlToMarkdown(html: string): { title: string; markdown: string } {
  const src = String(html || '')
  const titleMatch = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(src)
  const rawTitle = titleMatch ? decodeHtmlEntities(titleMatch[1]).replace(/\s+/g, ' ').trim() : ''

  let body = src
  const articleMatch = /<article\b[^>]*>([\s\S]*?)<\/article>/i.exec(src)
  const mainMatch = !articleMatch ? /<main\b[^>]*>([\s\S]*?)<\/main>/i.exec(src) : null
  const bodyMatch = !articleMatch && !mainMatch ? /<body\b[^>]*>([\s\S]*?)<\/body>/i.exec(src) : null
  if (articleMatch && articleMatch[1].trim().length >= 120) {
    body = articleMatch[1]
  } else if (mainMatch && mainMatch[1].trim().length >= 120) {
    body = mainMatch[1]
  } else if (bodyMatch) {
    body = bodyMatch[1]
  }

  // Strip non-content boilerplate
  body = body
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '\n')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '\n')
    .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, '\n')
    .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, '\n')
    .replace(/<(nav|footer|aside)\b[^>]*>[\s\S]*?<\/\1>/gi, '\n')

  // Protect fenced code blocks first
  const codeBlocks: string[] = []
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

  // Headings
  body = body.replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (_m, level, inner) => {
    const text = decodeHtmlEntities(String(inner).replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' ')
      .trim()
    if (!text) return '\n'
    return `\n\n${'#'.repeat(Number(level))} ${text}\n\n`
  })

  // Images & links
  body = body.replace(
    /<img\b[^>]*src=["']([^"']+)["'][^>]*>/gi,
    (tag, srcUrl) => {
      const altMatch = /alt=["']([^"']*)["']/i.exec(tag)
      const alt = altMatch ? decodeHtmlEntities(altMatch[1]).trim() : ''
      return `![${alt}](${srcUrl})`
    },
  )
  body = body.replace(
    /<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi,
    (_m, href, inner) => {
      const label = decodeHtmlEntities(String(inner).replace(/<[^>]+>/g, ' '))
        .replace(/\s+/g, ' ')
        .trim()
      if (!label) return ''
      if (/^(?:javascript:|#)/i.test(String(href).trim())) return label
      return `[${label}](${href})`
    },
  )

  // Inline formatting
  body = body
    .replace(/<code\b[^>]*>([\s\S]*?)<\/code>/gi, (_m, inner) => {
      const code = decodeHtmlEntities(String(inner).replace(/<[^>]+>/g, '')).trim()
      return code ? `\`${code}\`` : ''
    })
    .replace(/<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_m, _t, inner) => {
      const text = String(inner).replace(/<[^>]+>/g, '').trim()
      return text ? `**${text}**` : ''
    })
    .replace(/<(em|i)\b[^>]*>([\s\S]*?)<\/\1>/gi, (_m, _t, inner) => {
      const text = String(inner).replace(/<[^>]+>/g, '').trim()
      return text ? `*${text}*` : ''
    })

  // Blockquotes & list items & hr
  body = body
    .replace(/<blockquote\b[^>]*>([\s\S]*?)<\/blockquote>/gi, (_m, inner) => {
      const text = decodeHtmlEntities(String(inner).replace(/<[^>]+>/g, ' '))
        .replace(/\s+/g, ' ')
        .trim()
      return text ? `\n\n> ${text}\n\n` : '\n'
    })
    .replace(/<li\b[^>]*>([\s\S]*?)<\/li>/gi, (_m, inner) => {
      const text = String(inner).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
      return text ? `\n- ${text}` : ''
    })
    .replace(/<hr\b[^>]*\/?>/gi, '\n\n---\n\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|tr|section|article|ul|ol|table|header)>/gi, '\n\n')
    .replace(/<[^>]+>/g, ' ')

  body = decodeHtmlEntities(body)
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n[ \t]+/g, '\n')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim()

  // Restore fenced code blocks
  body = body.replace(/__SUIJI_CODE_BLOCK_(\d+)__/g, (_m, idxStr) => codeBlocks[Number(idxStr)] || '')
  body = body.replace(/\n{3,}/g, '\n\n').trim()

  return { title: rawTitle, markdown: body }
}

export function extractReadableTextFromHtml(html: string): { title: string; text: string } {
  const { title, markdown } = htmlToMarkdown(html)
  return { title, text: markdown }
}

/**
 * Sample head + tail of an arbitrarily long document strictly within `maxChars` (default 3,000)
 * so metadata/tagging LLM calls NEVER blow up token costs on long documents.
 */
export function sampleTextForMetadata(text: string, maxChars = METADATA_SAMPLE_MAX_CHARS): string {
  const clean = String(text || '').trim()
  const limit = Math.max(200, Math.floor(maxChars))
  if (clean.length <= limit) return clean

  const marker = `\n\n…（中间省略 ${clean.length - limit} 字）…\n\n`
  const budget = Math.max(120, limit - marker.length)
  const headLen = Math.floor(budget * 0.68)
  const tailLen = Math.max(0, budget - headLen)
  const head = clean.slice(0, headLen).trimEnd()
  const tail = tailLen > 0 ? clean.slice(clean.length - tailLen).trimStart() : ''
  const combined = tail ? `${head}${marker}${tail}` : head
  return combined.length <= limit ? combined : combined.slice(0, limit)
}

/**
 * Build faithful full Markdown body for any ingested source, prepending Obsidian-native
 * attachment link/embed (for non-MD files) and source URL reference without truncating or
 * rewriting the original content.
 */
export function formatSourceToMarkdown(opts: {
  rawText: string
  ext?: string
  fileName?: string
  attachmentRelPath?: string
  sourceUrl?: string
}): string {
  const ext = (opts.ext || '').toLowerCase()
  const headerLines: string[] = []

  if (opts.attachmentRelPath) {
    if (isMediaEmbedExtension(ext)) {
      headerLines.push(`![[${opts.attachmentRelPath}]]`)
    } else {
      headerLines.push(`> 原始附件：[[${opts.attachmentRelPath}]]`)
    }
  }
  if (opts.sourceUrl) {
    headerLines.push(`> 原文链接：[${opts.sourceUrl}](${opts.sourceUrl})`)
  }

  let body = String(opts.rawText || '').replace(/\r\n/g, '\n').trim()
  const codeLang = CODE_FENCE_LANG_BY_EXT[ext]
  if (codeLang) {
    const fence = body.includes('```') ? '~~~~' : '```'
    body = `${fence}${codeLang}\n${body}\n${fence}`
  }

  const parts: string[] = []
  if (headerLines.length > 0) parts.push(headerLines.join('\n'))
  if (body) parts.push(body)
  const joined = parts.join('\n\n')
  return joined.endsWith('\n') ? joined : `${joined}\n`
}

function buildMetadataSystemPrompt(autoTag: boolean): string {
  return `你是「随记」Obsidian 知识库的轻量元信息标注助手。
只负责根据材料首尾节选提取简洁元信息，**禁止输出或改写正文**。
请严格只输出一个合法 JSON 对象，字段如下：
{
  "title": "精炼中文或原语言标题（不超过36字）",
  "topic": "最匹配的已有目录名（留空表示根目录）",
  "tags": ${autoTag ? '["标签1", "标签2"]' : '[]'},
  "summary": "60字以内一句话摘要（仅写入 frontmatter，不替代正文）",
  "links": ${autoTag ? '["关联的已有笔记标题（仅从已有列表选择，可为空数组）"]' : '[]'}
}`
}

function buildMetadataUserPrompt(opts: {
  sourceKind: string
  sourceLabel: string
  sampledContent: string
  existingTopics: string[]
  existingTitles: string[]
  autoTag: boolean
}): string {
  const topicHint = opts.existingTopics.join('、') || '根目录（留空）'
  const titleHint = opts.autoTag
    ? opts.existingTitles.slice(0, 35).join('、') || '（暂无）'
    : '（已关闭自动标签与双链推荐）'
  return `请根据下方材料首尾节选提取结构化元信息 JSON（严禁输出正文）：

来源类型：${opts.sourceKind}
来源标识：${opts.sourceLabel}
可选既有目录（优先归入已有目录，或留空放在根目录）：${topicHint}
已有知识库笔记标题：${titleHint}

【材料首尾节选（已限长）】
${opts.sampledContent}`
}

export interface IngestCallbacks {
  onUpdate: (item: KnowledgeItem) => void
  onProgress?: (progress: IngestTaskProgress) => void
  onComplete?: (item: KnowledgeItem, markdown: string) => void
  onError?: (item: KnowledgeItem, err: Error) => void
}

export interface ParsedIngestMetadata {
  title: string
  topic: string
  tags: string[]
  summary: string
  links: string[]
}

/** Legacy alias kept for compatibility with external callers/tests. */
export interface ParsedIngestOutput extends ParsedIngestMetadata {
  markdown: string
}

function extractJsonObject(rawReply: string, parsedJson?: unknown): Record<string, unknown> | null {
  if (parsedJson && typeof parsedJson === 'object' && !Array.isArray(parsedJson)) {
    return parsedJson as Record<string, unknown>
  }
  const text = String(rawReply || '').trim()
  if (!text) return null

  try {
    const direct = JSON.parse(text)
    if (direct && typeof direct === 'object' && !Array.isArray(direct)) {
      return direct as Record<string, unknown>
    }
  } catch {
    // try fence / brace fallback
  }

  const fence = /```(?:json)?\s*([\s\S]*?)```/i.exec(text)
  if (fence) {
    try {
      const obj = JSON.parse(fence[1].trim())
      if (obj && typeof obj === 'object' && !Array.isArray(obj)) {
        return obj as Record<string, unknown>
      }
    } catch {
      // ignore
    }
  }

  const first = text.indexOf('{')
  const last = text.lastIndexOf('}')
  if (first >= 0 && last > first) {
    try {
      const obj = JSON.parse(text.slice(first, last + 1))
      if (obj && typeof obj === 'object' && !Array.isArray(obj)) {
        return obj as Record<string, unknown>
      }
    } catch {
      // ignore
    }
  }

  return null
}

export function parseIngestMetadataResponse(
  rawReply: string,
  fallbackTitle: string,
  defaultTopic: string,
  rawBodyForExcerpt: string,
  opts?: { parsedJson?: unknown; autoTag?: boolean; defaultTags?: string[] },
): ParsedIngestMetadata {
  const autoTag = opts?.autoTag !== false
  const obj = extractJsonObject(String(rawReply || ''), opts?.parsedJson)

  let title = ''
  let rawTopic: string | undefined
  let tags: string[] = []
  let links: string[] = []
  let summary = ''

  if (obj) {
    if (typeof obj.title === 'string') title = obj.title.trim().slice(0, 60)
    if (typeof obj.topic === 'string') rawTopic = obj.topic.trim()
    if (typeof obj.summary === 'string') summary = obj.summary.trim().slice(0, 200)
    if (autoTag && Array.isArray(obj.tags)) {
      tags = obj.tags
        .map((t) => String(t).trim().replace(/^#+/, '').trim())
        .filter(Boolean)
        .slice(0, 6)
    }
    if (autoTag && Array.isArray(obj.links)) {
      links = obj.links
        .map((l) => String(l).trim().replace(/^\[\[|\]\]$/g, '').trim())
        .filter(Boolean)
        .slice(0, 6)
    }
  }

  const finalTitle = title || fallbackTitle
  const chosenTopic = rawTopic !== undefined ? rawTopic : defaultTopic
  const topic = chosenTopic === '全部' || chosenTopic === '未分类' || chosenTopic === '根目录' ? '' : chosenTopic
  const fallbackTags = opts?.defaultTags?.filter(Boolean) || (topic ? [topic] : ['随记'])
  const finalTags = autoTag ? (tags.length > 0 ? tags : fallbackTags) : []
  const finalSummary = summary || extractExcerpt(rawBodyForExcerpt, 110)

  return {
    title: finalTitle,
    topic,
    tags: finalTags,
    summary: finalSummary,
    links: autoTag ? links : [],
  }
}

/**
 * Compatibility helper kept for callers expecting `parseIngestResponse`:
 * parses metadata JSON while keeping `markdown` intact when provided.
 */
export function parseIngestResponse(
  rawReply: string,
  fallbackTitle: string,
  defaultTopic: string,
  opts?: { parsedJson?: unknown; autoTag?: boolean; originalMarkdown?: string },
): ParsedIngestOutput {
  const obj = extractJsonObject(String(rawReply || ''), opts?.parsedJson)
  const rawMd =
    opts?.originalMarkdown !== undefined
      ? opts.originalMarkdown
      : typeof obj?.markdown === 'string' && obj.markdown.trim()
        ? obj.markdown.trim()
        : String(rawReply || '').trim()
  const meta = parseIngestMetadataResponse(rawReply, fallbackTitle, defaultTopic, rawMd, opts)
  let finalMarkdown = rawMd || meta.summary
  if (opts?.autoTag !== false && meta.links.length > 0) {
    finalMarkdown = appendWikilinksSection(finalMarkdown, meta.links)
  }
  return {
    ...meta,
    markdown: finalMarkdown,
  }
}

function guessMimeType(ext: string, fallback = ''): string {
  if (fallback) return fallback
  const map: Record<string, string> = {
    pdf: 'application/pdf',
    docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    png: 'image/png',
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    webp: 'image/webp',
    gif: 'image/gif',
    bmp: 'image/bmp',
    tiff: 'image/tiff',
    tif: 'image/tiff',
    heic: 'image/heic',
  }
  return map[ext] || 'application/octet-stream'
}

export class IngestPipeline {
  private autoTag = true

  constructor(private vault: KnowledgeVault) {}

  setAutoTag(enabled: boolean): void {
    this.autoTag = enabled !== false
  }

  getAutoTag(): boolean {
    return this.autoTag
  }

  /**
   * Lightweight, strictly token-capped metadata extraction via `auxiliary` LLM.
   * NEVER rewrites note body; samples head+tail strictly <= 3,000 chars with `maxTokens: 300`.
   * Returns fallback metadata cleanly if `autoTag` is off, `skipLlm` is true, or LLM fails.
   */
  private async extractMetadataWithCap(opts: {
    sourceKind: string
    sourceLabel: string
    rawContent: string
    fallbackTitle: string
    defaultTopic: string
    defaultTags?: string[]
    skipLlm?: boolean
  }): Promise<ParsedIngestMetadata> {
    const fallbackMeta: ParsedIngestMetadata = {
      title: opts.fallbackTitle,
      topic: opts.defaultTopic,
      tags: this.autoTag ? opts.defaultTags?.filter(Boolean) || (opts.defaultTopic ? [opts.defaultTopic] : ['随记']) : [],
      summary: extractExcerpt(opts.rawContent, 110),
      links: [],
    }

    if (!this.autoTag || opts.skipLlm) {
      return fallbackMeta
    }

    const api = window.DSHApp
    if (!api?.llm?.complete) {
      return fallbackMeta
    }

    const sampledContent = sampleTextForMetadata(opts.rawContent, METADATA_SAMPLE_MAX_CHARS)
    const prompt = buildMetadataUserPrompt({
      sourceKind: opts.sourceKind,
      sourceLabel: opts.sourceLabel,
      sampledContent,
      existingTopics: this.vault.getTopics(),
      existingTitles: this.vault.getIndex().items.map((x) => x.title),
      autoTag: this.autoTag,
    })

    try {
      const res = await api.llm.complete({
        role: 'auxiliary',
        system: buildMetadataSystemPrompt(this.autoTag),
        prompt,
        json: true,
        maxTokens: METADATA_MAX_OUTPUT_TOKENS,
        temperature: 0.2,
      })
      const text = (res?.text || '').trim()
      if (!text && !res?.parsedJson) return fallbackMeta
      return parseIngestMetadataResponse(text, opts.fallbackTitle, opts.defaultTopic, opts.rawContent, {
        parsedJson: res?.parsedJson,
        autoTag: this.autoTag,
        defaultTags: opts.defaultTags,
      })
    } catch {
      return fallbackMeta
    }
  }

  private async runOcrExtract(opts: {
    filePath?: string
    base64?: string
    fileName: string
    mimeType?: string
    allowEmpty?: boolean
  }): Promise<string> {
    const ocrApi = window.DSHApp?.ocr
    if (!ocrApi?.recognize) {
      if (opts.allowEmpty) return ''
      throw new Error('当前环境未启用 DeepSeek OCR 接口（DSHApp.ocr.recognize），无法直接解析文档或图片。')
    }
    try {
      const res = await ocrApi.recognize({
        ...(opts.filePath ? { filePath: opts.filePath } : {}),
        ...(opts.base64 ? { base64: opts.base64 } : {}),
        fileName: opts.fileName,
        mimeType: opts.mimeType,
        purpose: 'rich_layout_recognition',
      })
      const fullText = String(res?.fullText || '').trim()
      if (!res?.ok || !fullText) {
        if (opts.allowEmpty) return ''
        throw new Error(`OCR 未能从「${opts.fileName}」中提取出有效文本内容。`)
      }
      return fullText
    } catch (err) {
      if (opts.allowEmpty) return ''
      throw err
    }
  }

  private async runAudioTranscribe(
    ext: string,
    base64: string,
    fileName: string,
    allowEmpty = true,
  ): Promise<string> {
    const stt = window.DSHApp?.stt
    if (!stt?.transcribe) {
      if (allowEmpty) return ''
      throw new Error('当前环境未启用语音转写服务（DSHApp.stt.transcribe）。')
    }
    if (ext !== 'wav') {
      // Non-WAV audio formats (.m4a/.mp3/.flac/etc.) still embed natively as playable `![[attachments/...]]`
      if (allowEmpty) return ''
      throw new Error(
        `音频「${fileName}」（.${ext}）暂不支持直接转写，目前直接入库仅支持 .wav 格式；你也可以在 AI 对话框发送文件路径由单轮 Agent 处理。`,
      )
    }
    try {
      const sttRes = await stt.transcribe({ wavBase64: base64 })
      const transcript = String(sttRes?.text || sttRes?.transcript || sttRes?.value?.text || '').trim()
      if (!transcript) {
        if (allowEmpty) return ''
        throw new Error(`未能从音频「${fileName}」识别出有效语音内容。`)
      }
      return transcript
    } catch (err) {
      if (allowEmpty) return ''
      throw err
    }
  }

  private buildInMemoryProgressItem(opts: {
    title: string
    summary: string
    topic: string
    tags: string[]
    sourceType: SourceType
    sourceRef: string
    sourceFileName?: string
    excerpt: string
    wordCount?: number
  }): KnowledgeItem {
    const now = new Date().toISOString()
    const tempId = createId('ingesting')
    return {
      id: tempId,
      title: opts.title,
      summary: opts.summary,
      topic: opts.topic,
      tags: opts.tags,
      sourceType: opts.sourceType,
      sourceRef: opts.sourceRef,
      sourceFileName: opts.sourceFileName,
      notePath: `${opts.topic ? opts.topic + '/' : ''}${sanitizeNoteFileName(opts.title)}.md`,
      excerpt: opts.excerpt,
      wordCount: opts.wordCount || 0,
      status: 'processing',
      createdAt: now,
      updatedAt: now,
    }
  }

  private createProgressReporter(opts: {
    label: string
    sourceType: SourceType
    sourceRef: string
    totalSteps: number
    retryPayload?: IngestRetryPayload
    callbacks: IngestCallbacks
  }) {
    const taskId = createId('ingest-task')
    const startedAt = Date.now()
    const emit = (
      stage: IngestStage,
      stageLabel: string,
      stepIndex: number,
      extra?: Partial<IngestTaskProgress>,
    ) => {
      opts.callbacks.onProgress?.({
        taskId,
        label: opts.label,
        sourceType: opts.sourceType,
        sourceRef: opts.sourceRef,
        stage,
        stageLabel,
        stepIndex,
        totalSteps: opts.totalSteps,
        startedAt,
        updatedAt: Date.now(),
        retryPayload: opts.retryPayload,
        ...extra,
      })
    }
    return { taskId, emit }
  }

  async ingestQuickInput(
    rawInput: string,
    activeTopic: string,
    callbacks: IngestCallbacks,
  ): Promise<KnowledgeItem> {
    const trimmed = rawInput.trim()
    if (!trimmed) throw new Error('请输入网页链接、主题或粘贴文本内容。')
    if (isLikelyUrl(trimmed)) {
      return await this.ingestUrl(trimmed, activeTopic, callbacks)
    }
    return await this.ingestTopicOrText(trimmed, activeTopic, callbacks)
  }

  async ingestUrl(
    url: string,
    activeTopic: string,
    callbacks: IngestCallbacks,
  ): Promise<KnowledgeItem> {
    const defaultTopic = activeTopic && activeTopic !== '全部' ? activeTopic : ''
    let hostLabel = url
    try {
      hostLabel = new URL(url).hostname
    } catch {
      // keep raw
    }

    const totalSteps = this.autoTag ? 3 : 2
    const reporter = this.createProgressReporter({
      label: hostLabel,
      sourceType: 'url',
      sourceRef: url,
      totalSteps,
      retryPayload: { kind: 'url', value: url, folder: defaultTopic },
      callbacks,
    })

    const progressItem = this.buildInMemoryProgressItem({
      title: `正在抓取：${hostLabel}`,
      summary: '正在抓取网页并转换为完整 Markdown…',
      topic: defaultTopic,
      tags: this.autoTag ? ['网页', hostLabel] : [],
      sourceType: 'url',
      sourceRef: url,
      excerpt: url,
    })
    callbacks.onUpdate(progressItem)
    reporter.emit('extracting', '正在抓取网页并转换为 Markdown…', 1)

    try {
      let fetchedTitle = ''
      let fetchedMarkdown = ''
      if (window.DSHApp?.net?.fetch) {
        const netRes = await window.DSHApp.net.fetch(url, {
          method: 'GET',
          responseType: 'text',
          timeoutMs: 25000,
        })
        if (netRes?.ok && netRes.body) {
          if (/html/i.test(netRes.contentType || '') || /<html|<body|<article/i.test(netRes.body.slice(0, 500))) {
            const converted = htmlToMarkdown(netRes.body)
            fetchedTitle = converted.title
            fetchedMarkdown = converted.markdown
          } else {
            fetchedMarkdown = netRes.body.trim()
          }
        }
      }

      if (fetchedMarkdown.length < 80) {
        throw new Error('该网页正文过短或依赖动态渲染，请在右侧 AI 对话框粘贴链接由 Agent 抓取入库。')
      }

      const fallbackTitle = fetchedTitle || hostLabel
      if (this.autoTag) {
        reporter.emit('tagging', '正在生成标签与归类（限 3,000 字采样）…', 2)
      }
      const meta = await this.extractMetadataWithCap({
        sourceKind: '网页链接',
        sourceLabel: url,
        rawContent: `网页标题：${fallbackTitle}\n\n${fetchedMarkdown}`,
        fallbackTitle,
        defaultTopic,
        defaultTags: ['网页', hostLabel],
      })

      let finalMarkdown = formatSourceToMarkdown({
        rawText: fetchedMarkdown,
        sourceUrl: url,
      })
      if (this.autoTag && meta.links.length > 0) {
        finalMarkdown = appendWikilinksSection(finalMarkdown, meta.links)
      }

      reporter.emit('writing', '正在写入 Obsidian 工作区…', totalSteps)
      const { item: doneItem } = await this.vault.createNote({
        title: meta.title,
        topic: meta.topic,
        tags: meta.tags,
        markdown: finalMarkdown,
        sourceType: 'url',
        sourceRef: url,
        summary: meta.summary,
      })

      callbacks.onUpdate(doneItem)
      reporter.emit('done', `已入库：${doneItem.title}`, totalSteps, {
        noteId: doneItem.id,
        noteTitle: doneItem.title,
      })
      callbacks.onComplete?.(doneItem, finalMarkdown)
      return doneItem
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err))
      const failedItem: KnowledgeItem = {
        ...progressItem,
        title: `抓取失败：${hostLabel}`,
        status: 'error',
        errorMessage: error.message,
        updatedAt: new Date().toISOString(),
      }
      callbacks.onUpdate(failedItem)
      reporter.emit('error', error.message, 1, { errorMessage: error.message })
      callbacks.onError?.(failedItem, error)
      return failedItem
    }
  }

  /**
   * Faithful text / quick note ingestion:
   * preserves 100% of the user's pasted/typed text verbatim (NEVER replaces it with a summary),
   * using capped auxiliary LLM strictly for title/folder/tags/frontmatter summary/wikilinks.
   */
  async ingestTopicOrText(
    text: string,
    activeTopic: string,
    callbacks: IngestCallbacks,
  ): Promise<KnowledgeItem> {
    const defaultTopic = activeTopic && activeTopic !== '全部' ? activeTopic : ''
    const trimmed = text.trim()
    const firstLine = trimmed.split(/\r?\n/)[0].replace(/^#+\s*/, '').trim()
    const previewTitle = firstLine.slice(0, 40) + (firstLine.length > 40 ? '…' : '')

    // Check if pasted text already carries Obsidian YAML frontmatter with tags
    const parsedFm = parseFrontmatter(trimmed)
    const hasExistingTags = parsedFm.hasFrontmatter && parsedFm.obsidian.tags.length > 0
    const bodyText = parsedFm.hasFrontmatter ? parsedFm.body.trim() : trimmed
    const skipLlm = !this.autoTag || hasExistingTags

    const totalSteps = skipLlm ? 2 : 3
    const reporter = this.createProgressReporter({
      label: previewTitle || '随手记',
      sourceType: 'note',
      sourceRef: '主页快速记录',
      totalSteps,
      retryPayload: { kind: 'text', value: trimmed, folder: defaultTopic },
      callbacks,
    })

    const progressItem = this.buildInMemoryProgressItem({
      title: `正在入库：${previewTitle || '随手记'}`,
      summary: '正在保留原文并整理元信息…',
      topic: defaultTopic,
      tags: this.autoTag ? ['随手记'] : [],
      sourceType: 'note',
      sourceRef: '主页快速记录',
      excerpt: bodyText.slice(0, 140),
      wordCount: countWords(bodyText),
    })
    callbacks.onUpdate(progressItem)

    try {
      reporter.emit('extracting', '正在准备 Markdown 原文…', 1)
      if (!skipLlm) {
        reporter.emit('tagging', '正在生成标签与归类（限 3,000 字采样）…', 2)
      }

      const meta = await this.extractMetadataWithCap({
        sourceKind: '自由文本 / 随手记录',
        sourceLabel: previewTitle || '用户输入内容',
        rawContent: bodyText,
        fallbackTitle: parsedFm.obsidian.title || previewTitle || '随手记',
        defaultTopic,
        defaultTags: ['随手记'],
        skipLlm,
      })

      let finalMarkdown = bodyText.endsWith('\n') ? bodyText : `${bodyText}\n`
      if (this.autoTag && !skipLlm && meta.links.length > 0) {
        finalMarkdown = appendWikilinksSection(finalMarkdown, meta.links)
      }

      const finalTags = hasExistingTags ? parsedFm.obsidian.tags : meta.tags
      const finalSummary = parsedFm.obsidian.summary || meta.summary

      reporter.emit('writing', '正在写入 Obsidian 工作区…', totalSteps)
      const { item: doneItem } = await this.vault.createNote({
        title: parsedFm.obsidian.title || meta.title,
        topic: meta.topic,
        tags: finalTags,
        aliases: parsedFm.obsidian.aliases.length > 0 ? parsedFm.obsidian.aliases : undefined,
        markdown: finalMarkdown,
        sourceType: 'note',
        sourceRef: parsedFm.obsidian.source || '主页快速记录',
        summary: finalSummary,
        extraFrontmatter: Object.keys(parsedFm.obsidian.extra).length > 0 ? parsedFm.obsidian.extra : undefined,
      })

      callbacks.onUpdate(doneItem)
      reporter.emit('done', `已入库：${doneItem.title}`, totalSteps, {
        noteId: doneItem.id,
        noteTitle: doneItem.title,
      })
      callbacks.onComplete?.(doneItem, finalMarkdown)
      return doneItem
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err))
      const failedItem: KnowledgeItem = {
        ...progressItem,
        status: 'error',
        errorMessage: error.message,
        updatedAt: new Date().toISOString(),
      }
      callbacks.onUpdate(failedItem)
      reporter.emit('error', error.message, 1, { errorMessage: error.message })
      callbacks.onError?.(failedItem, error)
      return failedItem
    }
  }

  async ingestBrowserFile(
    file: File,
    activeTopic: string,
    callbacks: IngestCallbacks,
  ): Promise<KnowledgeItem> {
    const strategy = classifyFileIngestStrategy(file.name, file.type)
    const ext = getExt(file.name)
    const maybeNativePath = (file as File & { path?: string }).path
    let cachedBytes: Uint8Array | null = null
    let cachedText: string | null = null

    const readBytes = async (): Promise<Uint8Array> => {
      if (cachedBytes) return cachedBytes
      if (typeof file.arrayBuffer === 'function') {
        cachedBytes = new Uint8Array(await file.arrayBuffer())
        return cachedBytes
      }
      const txt = cachedText ?? (typeof file.text === 'function' ? await file.text() : '')
      cachedText = txt
      cachedBytes = new TextEncoder().encode(txt)
      return cachedBytes
    }

    return await this.runDeterministicFileIngest({
      fileName: file.name,
      sourcePath: maybeNativePath || file.name,
      sourceType: strategy === 'preset-audio' ? 'audio' : 'file',
      strategy,
      activeTopic,
      callbacks,
      retryPayload: maybeNativePath
        ? { kind: 'file-path', value: maybeNativePath, folder: activeTopic && activeTopic !== '全部' ? activeTopic : '' }
        : undefined,
      saveOriginalAttachment: async () => {
        if (isMarkdownExtension(ext)) return null
        if (maybeNativePath) {
          const copied = await this.vault.copyLocalFileToAttachments(maybeNativePath, file.name)
          if (copied) return copied
        }
        const bytes = await readBytes()
        if (bytes.length === 0) return null
        return await this.vault.saveAttachmentBytes(file.name, bytes)
      },
      extractContent: async () => {
        if (strategy === 'preset-text') {
          const raw = cachedText ?? (await file.text())
          cachedText = raw
          if (ext === 'html' || ext === 'htm') {
            const converted = htmlToMarkdown(raw)
            return { text: converted.markdown, detectedTitle: converted.title || undefined }
          }
          return { text: raw }
        }
        if (strategy === 'preset-ocr') {
          const isImg = isImageExtension(ext)
          if (maybeNativePath) {
            return {
              text: await this.runOcrExtract({
                filePath: maybeNativePath,
                fileName: file.name,
                mimeType: guessMimeType(ext, file.type),
                allowEmpty: isImg,
              }),
            }
          }
          const buf = await readBytes()
          const b64 = this.vault.bytesToBase64(buf)
          return {
            text: await this.runOcrExtract({
              base64: b64,
              fileName: file.name,
              mimeType: guessMimeType(ext, file.type),
              allowEmpty: isImg,
            }),
          }
        }
        if (strategy === 'preset-audio') {
          if (ext === 'wav') {
            const buf = await readBytes()
            const b64 = this.vault.bytesToBase64(buf)
            return { text: await this.runAudioTranscribe(ext, b64, file.name, true) }
          }
          return { text: '' }
        }
        throw new Error(
          `暂不支持直接拖拽解析 .${ext || '未知'} 文件，请将文件路径发给随记 AI 对话框，由单轮 Agent 工具解析并入库。`,
        )
      },
    })
  }

  async ingestFilePath(
    filePath: string,
    activeTopic: string,
    callbacks: IngestCallbacks,
  ): Promise<KnowledgeItem> {
    const fileName = getBaseName(filePath)
    const ext = getExt(fileName)
    const strategy = classifyFileIngestStrategy(fileName)

    return await this.runDeterministicFileIngest({
      fileName,
      sourcePath: filePath,
      sourceType: strategy === 'preset-audio' ? 'audio' : 'file',
      strategy,
      activeTopic,
      callbacks,
      retryPayload: {
        kind: 'file-path',
        value: filePath,
        folder: activeTopic && activeTopic !== '全部' ? activeTopic : '',
      },
      saveOriginalAttachment: async () => {
        if (isMarkdownExtension(ext)) return null
        return await this.vault.copyLocalFileToAttachments(filePath, fileName)
      },
      extractContent: async () => {
        if (strategy === 'preset-text') {
          if (!window.DSHApp?.system?.readFile) {
            throw new Error('当前环境不支持直接读取本地文件。')
          }
          const res = await window.DSHApp.system.readFile({ path: filePath, encoding: 'utf8' })
          const raw = typeof res?.content === 'string' ? res.content : ''
          if (!raw.trim()) throw new Error(`文件内容为空：${fileName}`)
          if (ext === 'html' || ext === 'htm') {
            const converted = htmlToMarkdown(raw)
            return { text: converted.markdown, detectedTitle: converted.title || undefined }
          }
          return { text: raw }
        }
        if (strategy === 'preset-ocr') {
          return {
            text: await this.runOcrExtract({
              filePath,
              fileName,
              mimeType: guessMimeType(ext),
              allowEmpty: isImageExtension(ext),
            }),
          }
        }
        if (strategy === 'preset-audio') {
          if (ext === 'wav' && window.DSHApp?.system?.readFile) {
            const res = await window.DSHApp.system.readFile({ path: filePath, encoding: 'base64' })
            if (res?.content) {
              return { text: await this.runAudioTranscribe(ext, res.content, fileName, true) }
            }
          }
          return { text: '' }
        }
        throw new Error(
          `暂不支持直接解析 .${ext || '未知'} 文件，请将路径「${filePath}」发给随记 AI 对话框，由单轮 Agent 工具解析并入库。`,
        )
      },
    })
  }

  private async runDeterministicFileIngest(opts: {
    fileName: string
    sourcePath: string
    sourceType: SourceType
    strategy: FileIngestStrategy
    activeTopic: string
    callbacks: IngestCallbacks
    retryPayload?: IngestRetryPayload
    saveOriginalAttachment: () => Promise<string | null>
    extractContent: () => Promise<{ text: string; detectedTitle?: string }>
  }): Promise<KnowledgeItem> {
    const cleanTitle = opts.fileName.replace(/\.[^.]+$/, '') || opts.fileName
    const defaultTopic = opts.activeTopic && opts.activeTopic !== '全部' ? opts.activeTopic : ''
    const ext = getExt(opts.fileName)
    const extUpper = ext.toUpperCase() || 'FILE'
    const isMd = isMarkdownExtension(ext)

    const totalSteps = (isMd ? 0 : 1) + 1 + (this.autoTag ? 1 : 0) + 1
    let stepCursor = 0
    const reporter = this.createProgressReporter({
      label: opts.fileName,
      sourceType: opts.sourceType,
      sourceRef: opts.sourcePath,
      totalSteps,
      retryPayload: opts.retryPayload,
      callbacks: opts.callbacks,
    })

    const progressItem = this.buildInMemoryProgressItem({
      title: opts.strategy === 'preset-ocr' ? `OCR 识别中：${cleanTitle}` : `正在入库：${cleanTitle}`,
      summary:
        opts.strategy === 'preset-ocr'
          ? `正在通过 DeepSeek OCR 转换 ${opts.fileName} 为 Markdown…`
          : `正在读取 ${opts.fileName} 并保留完整内容…`,
      topic: defaultTopic,
      tags: this.autoTag ? [extUpper] : [],
      sourceType: opts.sourceType,
      sourceRef: opts.sourcePath,
      sourceFileName: opts.fileName,
      excerpt: opts.fileName,
    })
    opts.callbacks.onUpdate(progressItem)

    try {
      // Reject unsupported files early BEFORE writing any attachment to disk
      if (opts.strategy === 'unsupported') {
        await opts.extractContent()
      }

      // Step 1: Extract full original content (OCR / STT / HTML->MD / direct text)
      const isImg = isImageExtension(ext)
      const isMediaAllowEmpty = isMediaEmbedExtension(ext)
      stepCursor += 1
      reporter.emit(
        'extracting',
        opts.strategy === 'preset-ocr'
          ? isImg
            ? `正在识别图片文字与版面…`
            : `正在识别文档并转为 Markdown…`
          : opts.sourceType === 'audio'
            ? ext === 'wav'
              ? `正在转写音频并准备内嵌播放器…`
              : `正在准备内嵌音频播放器…`
            : isMd
              ? `正在读取 Markdown 原文…`
              : `正在转换为 Markdown…`,
        stepCursor,
      )
      const extracted = await opts.extractContent()
      const rawText = (extracted.text || '').trim()
      if (!rawText && !isMediaAllowEmpty) {
        throw new Error(`未能从「${opts.fileName}」提取出有效文本。`)
      }

      // Step 2: Save original non-MD file into `<vault>/attachments/`
      let attachmentRelPath: string | undefined
      if (!isMd) {
        stepCursor += 1
        reporter.emit('saving-attachment', `正在保存原件至 attachments/…`, stepCursor)
        const savedAtt = await opts.saveOriginalAttachment().catch(() => null)
        if (savedAtt) attachmentRelPath = savedAtt
      }
      if (!rawText && !attachmentRelPath) {
        throw new Error(`未能保存附件或提取文本：${opts.fileName}`)
      }

      // Handle native Markdown frontmatter preservation + 0-cost skip when tags already exist or media has no text
      const parsedMd = isMd ? parseFrontmatter(rawText) : null
      const bodyRaw = parsedMd?.hasFrontmatter ? parsedMd.body.trim() : rawText
      const hasExistingMdTags = Boolean(parsedMd?.hasFrontmatter && parsedMd.obsidian.tags.length > 0)
      const skipLlm = !this.autoTag || hasExistingMdTags || (isMediaAllowEmpty && !bodyRaw)

      // Step 3: Lightweight capped metadata extraction (<= 3,000 chars, maxTokens: 300)
      if (!skipLlm) {
        stepCursor += 1
        reporter.emit('tagging', '正在生成标签与归类（限 3,000 字采样）…', stepCursor, {
          attachmentPath: attachmentRelPath,
        })
      }

      const fallbackTitle = parsedMd?.obsidian.title || extracted.detectedTitle || cleanTitle
      const mediaDefaultTag = isImg ? '图片' : isAudioExtension(ext) ? '音频' : isVideoExtension(ext) ? '视频' : extUpper
      const meta = await this.extractMetadataWithCap({
        sourceKind:
          opts.strategy === 'preset-ocr'
            ? `文档/图片 OCR 识别 (${extUpper})`
            : opts.sourceType === 'audio'
              ? `音频附件 (${extUpper})`
              : `本地文件 (${extUpper})`,
        sourceLabel: opts.fileName,
        rawContent: bodyRaw || `媒体附件：${opts.fileName}`,
        fallbackTitle,
        defaultTopic,
        defaultTags: isMd ? ['随记'] : mediaDefaultTag !== extUpper ? [mediaDefaultTag, extUpper] : [extUpper],
        skipLlm,
      })

      let finalMarkdown = isMd
        ? bodyRaw.endsWith('\n')
          ? bodyRaw
          : `${bodyRaw}\n`
        : formatSourceToMarkdown({
            rawText: bodyRaw,
            ext,
            fileName: opts.fileName,
            attachmentRelPath,
          })

      if (this.autoTag && !skipLlm && meta.links.length > 0) {
        finalMarkdown = appendWikilinksSection(finalMarkdown, meta.links)
      }

      const finalTags = hasExistingMdTags ? parsedMd!.obsidian.tags : meta.tags
      const finalSummary = parsedMd?.obsidian.summary || meta.summary
      const finalTitle = parsedMd?.obsidian.title || (isMd ? cleanTitle : meta.title)

      // Step 4: Single atomic write on completion
      stepCursor = Math.min(totalSteps, stepCursor + 1)
      reporter.emit('writing', '正在写入 Obsidian 工作区…', totalSteps, {
        attachmentPath: attachmentRelPath,
      })

      const { item: doneItem } = await this.vault.createNote({
        title: finalTitle,
        topic: meta.topic,
        tags: finalTags,
        aliases: parsedMd?.obsidian.aliases.length ? parsedMd.obsidian.aliases : undefined,
        markdown: finalMarkdown,
        sourceType: opts.sourceType,
        sourceRef: parsedMd?.obsidian.source || opts.sourcePath,
        summary: finalSummary,
        attachmentPath: attachmentRelPath,
        extraFrontmatter:
          parsedMd && Object.keys(parsedMd.obsidian.extra).length > 0
            ? parsedMd.obsidian.extra
            : undefined,
      })
      doneItem.sourceFileName = opts.fileName

      opts.callbacks.onUpdate(doneItem)
      reporter.emit(
        'done',
        attachmentRelPath ? `已入库（附原件 ${attachmentRelPath}）` : `已入库：${doneItem.title}`,
        totalSteps,
        {
          noteId: doneItem.id,
          noteTitle: doneItem.title,
          attachmentPath: attachmentRelPath,
        },
      )
      opts.callbacks.onComplete?.(doneItem, finalMarkdown)
      return doneItem
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err))
      const failedItem: KnowledgeItem = {
        ...progressItem,
        title: `入库失败：${cleanTitle}`,
        status: 'error',
        errorMessage: error.message,
        updatedAt: new Date().toISOString(),
      }
      opts.callbacks.onUpdate(failedItem)
      reporter.emit('error', error.message, Math.max(1, stepCursor), {
        errorMessage: error.message,
      })
      opts.callbacks.onError?.(failedItem, error)
      return failedItem
    }
  }
}
