/**
 * Deterministic Preprocessing & Single-Atomic-Write Ingestion Pipeline (`src/ingest.ts`).
 *
 * Wave 2 Architecture — ZERO nested Agent sessions, ZERO placeholder `.md` rename storms!
 *   1. Plain text / Markdown / code / HTML / JSON / CSV: read directly.
 *   2. PDF / DOCX / PPTX / Images (`png`/`jpg`/`jpeg`/`webp`/`gif`/`bmp`/`tiff`/`heic`):
 *      Uses standardized `DSHApp.ocr.recognize({ filePath / base64, purpose: 'rich_layout_recognition' })`.
 *   3. Audio (`wav`, etc.): uses `DSHApp.stt.transcribe(...)` cleanly, surfacing clear errors
 *      for unsupported audio formats instead of spawning a nested Agent session.
 *   4. URLs: uses `DSHApp.net.fetch(...)`; if HTML text is empty/short, fails cleanly with guidance
 *      to send the URL to the single outer AI chat loop.
 *   5. Structuring: calls pure stateless `DSHApp.llm.complete({ role: 'auxiliary', json: true })`
 *      reading `res.parsedJson` directly (ZERO nested Agent sessions!).
 *   6. Single Atomic Write: emits in-memory `processing` progress to `callbacks.onUpdate` and writes
 *      the final Obsidian `.md` file to disk ONCE on completion via `vault.createNote(...)`.
 */
import type { KnowledgeItem, SourceType } from './types'
import { KnowledgeVault, countWords, createId, extractExcerpt, sanitizeNoteFileName } from './vault'
import { appendWikilinksSection } from './wikilinks'

export type FileIngestStrategy = 'preset-text' | 'preset-ocr' | 'preset-audio' | 'unsupported'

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

const PRESET_AUDIO_EXTENSIONS = new Set(['wav', 'mp3', 'm4a', 'ogg', 'webm', 'flac', 'aac'])

export function getExt(filename: string): string {
  const m = /\.([a-zA-Z0-9]+)$/.exec(filename.trim())
  return m ? m[1].toLowerCase() : ''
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

export function extractReadableTextFromHtml(html: string): { title: string; text: string } {
  const titleMatch = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)
  const rawTitle = titleMatch ? titleMatch[1].replace(/\s+/g, ' ').trim() : ''

  const cleaned = html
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

function buildIngestSystemPrompt(autoTag: boolean): string {
  return `你是「随记」Obsidian 双向链接知识库的知识转写专家。
将输入材料转写、提炼为一篇结构清晰、可直接沉淀的中文 Obsidian Markdown 笔记。
请严格只输出一个合法 JSON 对象，字段如下：
{
  "title": "精炼中文标题（不超过36字）",
  "topic": "最匹配的已有目录名（留空表示根目录）",
  "tags": ${autoTag ? '["标签1", "标签2"]' : '[]'},
  "summary": "60字以内摘要",
  "links": ${autoTag ? '["关联的已有笔记标题（仅从已有列表选择，可为空数组）"]' : '[]'},
  "markdown": "结构化 Markdown 正文（无需重复一级标题，包含 ## 核心要点 与 ## 详细内容拆解，忠实于原始材料不编造数据）"
}`
}

export interface IngestCallbacks {
  onUpdate: (item: KnowledgeItem) => void
  onComplete?: (item: KnowledgeItem, markdown: string) => void
  onError?: (item: KnowledgeItem, err: Error) => void
}

export interface ParsedIngestOutput {
  title: string
  topic: string
  tags: string[]
  summary: string
  links: string[]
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

export function parseIngestResponse(
  rawReply: string,
  fallbackTitle: string,
  defaultTopic: string,
  opts?: { parsedJson?: unknown; autoTag?: boolean },
): ParsedIngestOutput {
  const autoTag = opts?.autoTag !== false
  const reply = String(rawReply || '').trim()
  const obj = extractJsonObject(reply, opts?.parsedJson)

  let title = ''
  let rawTopic: string | undefined
  let tags: string[] = []
  let links: string[] = []
  let summary = ''
  let markdown = ''

  if (obj) {
    if (typeof obj.title === 'string') title = obj.title.trim()
    if (typeof obj.topic === 'string') rawTopic = obj.topic.trim()
    if (typeof obj.summary === 'string') summary = obj.summary.trim()
    if (typeof obj.markdown === 'string') markdown = obj.markdown.trim()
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

    // Legacy compatibility: if JSON was followed by trailing markdown outside the fence
    if (!markdown && reply) {
      const fence = /```(?:json)?\s*[\s\S]*?```/i.exec(reply)
      if (fence) {
        markdown = (reply.slice(0, fence.index) + reply.slice(fence.index + fence[0].length)).trim()
      }
    }
  } else {
    markdown = reply
  }

  if (!markdown) markdown = summary || reply
  if (!title) {
    const h1 = /^#\s+(.+)$/m.exec(markdown)
    title = h1 ? h1[1].trim() : fallbackTitle
  }

  const finalTitle = title || fallbackTitle
  const chosenTopic = rawTopic !== undefined ? rawTopic : defaultTopic
  const topic = chosenTopic === '全部' || chosenTopic === '未分类' || chosenTopic === '根目录' ? '' : chosenTopic
  const finalTags = autoTag ? (tags.length > 0 ? tags : topic ? [topic] : ['随记']) : []
  const finalSummary = summary || extractExcerpt(markdown, 120)

  let finalMarkdown = markdown.replace(/^#\s+[^\n]+\n+/, '').trim() || finalSummary
  if (autoTag && links.length > 0) {
    finalMarkdown = appendWikilinksSection(finalMarkdown, links)
  }

  return {
    title: finalTitle,
    topic,
    tags: finalTags,
    summary: finalSummary,
    links: autoTag ? links : [],
    markdown: finalMarkdown,
  }
}

function buildStructurePrompt(opts: {
  sourceKind: string
  sourceLabel: string
  rawContent: string
  existingTopics: string[]
  existingTitles: string[]
  autoTag: boolean
}): string {
  const topicHint = opts.existingTopics.join('、') || '根目录（留空）'
  const titleHint = opts.autoTag ? opts.existingTitles.slice(0, 35).join('、') || '（暂无）' : '（已关闭自动标签与双链推荐）'
  return `请将下方材料整理为结构化中文 Obsidian Markdown 笔记，仅输出合法 JSON 对象。

来源类型：${opts.sourceKind}
来源标识：${opts.sourceLabel}
可选既有目录（优先归入已有目录，或留空放在根目录）：${topicHint}
已有知识库笔记标题：${titleHint}

【原始材料内容】
${opts.rawContent.slice(0, 26000)}`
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

  private async structureWithAuxiliaryLlm(opts: {
    sourceKind: string
    sourceLabel: string
    rawContent: string
    fallbackTitle: string
    defaultTopic: string
  }): Promise<ParsedIngestOutput> {
    const api = window.DSHApp
    if (!api?.llm?.complete) {
      throw new Error('当前宿主未启用直连 LLM 接口（DSHApp.llm.complete）。')
    }
    const prompt = buildStructurePrompt({
      sourceKind: opts.sourceKind,
      sourceLabel: opts.sourceLabel,
      rawContent: opts.rawContent,
      existingTopics: this.vault.getTopics(),
      existingTitles: this.vault.getIndex().items.map((x) => x.title),
      autoTag: this.autoTag,
    })
    const res = await api.llm.complete({
      role: 'auxiliary',
      system: buildIngestSystemPrompt(this.autoTag),
      prompt,
      json: true,
    })
    const text = (res?.text || '').trim()
    if (!text && !res?.parsedJson) {
      throw new Error('模型返回内容为空，请重试。')
    }
    return parseIngestResponse(text, opts.fallbackTitle, opts.defaultTopic, {
      parsedJson: res?.parsedJson,
      autoTag: this.autoTag,
    })
  }

  private async runOcrExtract(opts: {
    filePath?: string
    base64?: string
    fileName: string
    mimeType?: string
  }): Promise<string> {
    const ocrApi = window.DSHApp?.ocr
    if (!ocrApi?.recognize) {
      throw new Error('当前环境未启用 DeepSeek OCR 接口（DSHApp.ocr.recognize），无法直接解析文档或图片。')
    }
    const res = await ocrApi.recognize({
      ...(opts.filePath ? { filePath: opts.filePath } : {}),
      ...(opts.base64 ? { base64: opts.base64 } : {}),
      fileName: opts.fileName,
      mimeType: opts.mimeType,
      purpose: 'rich_layout_recognition',
    })
    const fullText = String(res?.fullText || '').trim()
    if (!res?.ok || !fullText) {
      throw new Error(`OCR 未能从「${opts.fileName}」中提取出有效文本内容。`)
    }
    return fullText
  }

  private async runAudioTranscribe(ext: string, base64: string, fileName: string): Promise<string> {
    const stt = window.DSHApp?.stt
    if (!stt?.transcribe) {
      throw new Error('当前环境未启用语音转写服务（DSHApp.stt.transcribe）。')
    }
    if (ext !== 'wav') {
      throw new Error(
        `音频「${fileName}」（.${ext}）暂不支持直接转写，目前直接入库仅支持 .wav 格式；你也可以在 AI 对话框发送文件路径由单轮 Agent 处理。`,
      )
    }
    const sttRes = await stt.transcribe({ wavBase64: base64 })
    const transcript = String(sttRes?.text || sttRes?.transcript || sttRes?.value?.text || '').trim()
    if (!transcript) {
      throw new Error(`未能从音频「${fileName}」识别出有效语音内容。`)
    }
    return transcript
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

    // In-memory progress ONLY — ZERO placeholder `.md` file written to disk!
    const progressItem = this.buildInMemoryProgressItem({
      title: `正在抓取：${hostLabel}`,
      summary: '正在抓取网页正文并整理为 Obsidian 双链笔记…',
      topic: defaultTopic,
      tags: this.autoTag ? ['网页', hostLabel] : [],
      sourceType: 'url',
      sourceRef: url,
      excerpt: url,
    })
    callbacks.onUpdate(progressItem)

    try {
      let fetchedTitle = ''
      let fetchedText = ''
      if (window.DSHApp?.net?.fetch) {
        const netRes = await window.DSHApp.net.fetch(url, {
          method: 'GET',
          responseType: 'text',
          timeoutMs: 25000,
        })
        if (netRes?.ok && netRes.body) {
          if (/html/i.test(netRes.contentType || '') || /<html|<body|<article/i.test(netRes.body.slice(0, 500))) {
            const extracted = extractReadableTextFromHtml(netRes.body)
            fetchedTitle = extracted.title
            fetchedText = extracted.text
          } else {
            fetchedText = netRes.body.trim()
          }
        }
      }

      if (fetchedText.length < 80) {
        throw new Error('该网页正文过短或依赖动态渲染，请直接将链接发送给随记 AI 对话框，由单轮 Agent 抓取并入库。')
      }

      let parsed: ParsedIngestOutput
      try {
        parsed = await this.structureWithAuxiliaryLlm({
          sourceKind: '网页链接',
          sourceLabel: url,
          rawContent: `网页标题：${fetchedTitle || hostLabel}\n\n${fetchedText}`,
          fallbackTitle: fetchedTitle || hostLabel,
          defaultTopic,
        })
      } catch {
        const fallbackTitle = fetchedTitle || hostLabel
        parsed = {
          title: fallbackTitle,
          topic: defaultTopic,
          tags: this.autoTag ? ['网页', hostLabel] : [],
          summary: extractExcerpt(fetchedText, 110),
          links: [],
          markdown: `> 来源：[${url}](${url})\n\n${fetchedText.slice(0, 20000)}\n`,
        }
      }

      // Single atomic write on completion!
      const { item: doneItem } = await this.vault.createNote({
        title: parsed.title,
        topic: parsed.topic,
        tags: parsed.tags,
        markdown: parsed.markdown,
        sourceType: 'url',
        sourceRef: url,
        summary: parsed.summary,
      })
      callbacks.onUpdate(doneItem)
      callbacks.onComplete?.(doneItem, parsed.markdown)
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
      callbacks.onError?.(failedItem, error)
      return failedItem
    }
  }

  async ingestTopicOrText(
    text: string,
    activeTopic: string,
    callbacks: IngestCallbacks,
  ): Promise<KnowledgeItem> {
    const defaultTopic = activeTopic && activeTopic !== '全部' ? activeTopic : ''
    const isShortTopic = text.length <= 140 && !text.includes('\n')
    const previewTitle = text.slice(0, 40) + (text.length > 40 ? '…' : '')

    // In-memory progress ONLY — ZERO placeholder `.md` file written to disk!
    const progressItem = this.buildInMemoryProgressItem({
      title: isShortTopic ? `主题调研：${previewTitle}` : `正在整理：${previewTitle}`,
      summary: isShortTopic ? '辅助模型正在围绕主题梳理结构化知识笔记…' : '辅助模型正在提炼并结构化粘贴内容…',
      topic: defaultTopic,
      tags: this.autoTag ? [isShortTopic ? '主题调研' : '随手记'] : [],
      sourceType: isShortTopic ? 'topic' : 'note',
      sourceRef: isShortTopic ? `主题：${text}` : '主页快速记录',
      excerpt: text.slice(0, 140),
      wordCount: countWords(text),
    })
    callbacks.onUpdate(progressItem)

    try {
      let parsed: ParsedIngestOutput
      try {
        parsed = await this.structureWithAuxiliaryLlm({
          sourceKind: isShortTopic ? '主题深度梳理' : '自由文本 / 随手记录',
          sourceLabel: isShortTopic ? text : '用户输入内容',
          rawContent: isShortTopic
            ? `请围绕主题「${text}」撰写一份系统化、结构清晰的知识库笔记，涵盖背景定义、核心机制/框架、关键数据或代表案例、对比与趋势、实践建议。`
            : text,
          fallbackTitle: previewTitle,
          defaultTopic,
        })
      } catch (llmErr) {
        if (!isShortTopic) {
          parsed = {
            title: previewTitle,
            topic: defaultTopic,
            tags: this.autoTag ? ['随手记'] : [],
            summary: extractExcerpt(text, 110),
            links: [],
            markdown: text.trim() + '\n',
          }
        } else {
          throw llmErr
        }
      }

      // Single atomic write on completion!
      const { item: doneItem } = await this.vault.createNote({
        title: parsed.title,
        topic: parsed.topic,
        tags: parsed.tags,
        markdown: parsed.markdown,
        sourceType: isShortTopic ? 'topic' : 'note',
        sourceRef: isShortTopic ? `主题：${text}` : '主页快速记录',
        summary: parsed.summary,
      })
      callbacks.onUpdate(doneItem)
      callbacks.onComplete?.(doneItem, parsed.markdown)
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

    return await this.runDeterministicFileIngest({
      fileName: file.name,
      sourcePath: maybeNativePath || file.name,
      sourceType: strategy === 'preset-audio' ? 'audio' : 'file',
      strategy,
      activeTopic,
      callbacks,
      extractContent: async () => {
        if (strategy === 'preset-text') {
          const raw = await file.text()
          return ext === 'html' || ext === 'htm' ? extractReadableTextFromHtml(raw).text : raw
        }
        if (strategy === 'preset-ocr') {
          if (maybeNativePath) {
            return await this.runOcrExtract({
              filePath: maybeNativePath,
              fileName: file.name,
              mimeType: guessMimeType(ext, file.type),
            })
          }
          const buf = new Uint8Array(await file.arrayBuffer())
          const b64 = this.vault.bytesToBase64(buf)
          return await this.runOcrExtract({
            base64: b64,
            fileName: file.name,
            mimeType: guessMimeType(ext, file.type),
          })
        }
        if (strategy === 'preset-audio') {
          const buf = new Uint8Array(await file.arrayBuffer())
          const b64 = this.vault.bytesToBase64(buf)
          return await this.runAudioTranscribe(ext, b64, file.name)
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
      extractContent: async () => {
        if (strategy === 'preset-text') {
          if (!window.DSHApp?.system?.readFile) {
            throw new Error('当前环境不支持直接读取本地文件。')
          }
          const res = await window.DSHApp.system.readFile({ path: filePath, encoding: 'utf8' })
          const raw = typeof res?.content === 'string' ? res.content : ''
          if (!raw.trim()) throw new Error(`文件内容为空：${fileName}`)
          return ext === 'html' || ext === 'htm' ? extractReadableTextFromHtml(raw).text : raw
        }
        if (strategy === 'preset-ocr') {
          return await this.runOcrExtract({
            filePath,
            fileName,
            mimeType: guessMimeType(ext),
          })
        }
        if (strategy === 'preset-audio') {
          if (!window.DSHApp?.system?.readFile) {
            throw new Error('当前环境不支持读取本地音频文件。')
          }
          if (ext !== 'wav') {
            throw new Error(
              `音频「${fileName}」（.${ext}）暂不支持直接转写，目前直接入库仅支持 .wav 格式；你也可以在 AI 对话框发送文件路径由单轮 Agent 处理。`,
            )
          }
          const res = await window.DSHApp.system.readFile({ path: filePath, encoding: 'base64' })
          if (!res?.content) throw new Error(`无法读取音频文件：${fileName}`)
          return await this.runAudioTranscribe(ext, res.content, fileName)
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
    extractContent: () => Promise<string>
  }): Promise<KnowledgeItem> {
    const cleanTitle = opts.fileName.replace(/\.[^.]+$/, '') || opts.fileName
    const defaultTopic = opts.activeTopic && opts.activeTopic !== '全部' ? opts.activeTopic : ''
    const ext = getExt(opts.fileName).toUpperCase() || 'FILE'

    // In-memory progress ONLY — ZERO placeholder `.md` file written to disk!
    const progressItem = this.buildInMemoryProgressItem({
      title: opts.strategy === 'preset-ocr' ? `OCR 识别中：${cleanTitle}` : `正在入库：${cleanTitle}`,
      summary:
        opts.strategy === 'preset-ocr'
          ? `正在通过 DeepSeek OCR 识别 ${opts.fileName}…`
          : `正在提取 ${opts.fileName} 并整理为双链笔记…`,
      topic: defaultTopic,
      tags: this.autoTag ? [ext] : [],
      sourceType: opts.sourceType,
      sourceRef: opts.sourcePath,
      sourceFileName: opts.fileName,
      excerpt: opts.fileName,
    })
    opts.callbacks.onUpdate(progressItem)

    try {
      const rawText = (await opts.extractContent()).trim()
      if (!rawText) {
        throw new Error(`未能从「${opts.fileName}」提取出有效文本。`)
      }

      let parsed: ParsedIngestOutput
      try {
        parsed = await this.structureWithAuxiliaryLlm({
          sourceKind:
            opts.strategy === 'preset-ocr'
              ? `文档/图片 OCR 识别 (${ext})`
              : opts.sourceType === 'audio'
                ? `音频转写 (${ext})`
                : `本地文本文件 (${ext})`,
          sourceLabel: opts.fileName,
          rawContent: rawText,
          fallbackTitle: cleanTitle,
          defaultTopic,
        })
      } catch {
        parsed = {
          title: cleanTitle,
          topic: defaultTopic,
          tags: this.autoTag ? [ext] : [],
          summary: extractExcerpt(rawText, 110),
          links: [],
          markdown: rawText.replace(/^#\s+[^\n]+\n+/, '').trim() + '\n',
        }
      }

      // Single atomic write on completion!
      const { item: doneItem } = await this.vault.createNote({
        title: parsed.title,
        topic: parsed.topic,
        tags: parsed.tags,
        markdown: parsed.markdown,
        sourceType: opts.sourceType,
        sourceRef: opts.sourcePath,
        summary: parsed.summary,
      })
      opts.callbacks.onUpdate(doneItem)
      opts.callbacks.onComplete?.(doneItem, parsed.markdown)
      return doneItem
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err))
      const failedItem: KnowledgeItem = {
        ...progressItem,
        title: `转写失败：${cleanTitle}`,
        status: 'error',
        errorMessage: error.message,
        updatedAt: new Date().toISOString(),
      }
      opts.callbacks.onUpdate(failedItem)
      opts.callbacks.onError?.(failedItem, error)
      return failedItem
    }
  }
}
