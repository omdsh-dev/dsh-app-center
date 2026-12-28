/**
 * Universal Drag-Drop File, URL & Topic Ingestion Pipeline with Automatic Agent Fallback.
 * Writes 100% native Obsidian `.md` files (with YAML frontmatter & `[[wikilinks]]`) into the active vault!
 *
 * Strategy:
 *   1. Preset fast parsers (`.md`, `.txt`, `.html`/URL, `.csv`, `.json`, `.wav` audio via STT, free-text/topic):
 *      Strictly calls pure stateless `DSHApp.llm.complete({ role: 'auxiliary' })` — ZERO DSH sessions!
 *   2. Binary preset docs/images (`.pdf`, `.docx`, images) AND **unknown / complex file types**
 *      (e.g. `.xlsx`, `.pptx`, `.epub`, `.mp4`, `.zip`, `.sqlite`, unknown binary/data files):
 *      Stages dropped file into `_inbox/<id>-<filename>` and automatically hands off to a
 *      hidden DSH Agent session (`DSHApp.agent.createSession({ preset: 'ptc', hidden: true, scopeKey: 'ingest' })`)
 *      so the Agent inspects the file with its own tools (python/bash/etc.) and transcribes it into
 *      a structured Obsidian Markdown note with `[[双向链接]]`!
 */
import type { KnowledgeItem, SourceType } from './types'
import { KnowledgeVault, countWords, createId, extractExcerpt, sanitizeNoteFileName } from './vault'
import { appendWikilinksSection } from './wikilinks'

export type FileIngestStrategy =
  | 'preset-text'
  | 'preset-audio'
  | 'preset-doc'
  | 'preset-image'
  | 'agent-fallback'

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

const PRESET_AUDIO_EXTENSIONS = new Set(['wav', 'mp3', 'm4a', 'ogg', 'webm', 'flac', 'aac'])
const PRESET_DOC_EXTENSIONS = new Set(['pdf', 'docx'])
const PRESET_IMAGE_EXTENSIONS = new Set(['png', 'jpg', 'jpeg', 'webp', 'gif', 'heic'])

export function getExt(filename: string): string {
  const m = /\.([a-zA-Z0-9]+)$/.exec(filename.trim())
  return m ? m[1].toLowerCase() : ''
}

export function classifyFileIngestStrategy(filename: string, mimeType = ''): FileIngestStrategy {
  const ext = getExt(filename)
  if (PRESET_TEXT_EXTENSIONS.has(ext) || mimeType.startsWith('text/')) return 'preset-text'
  if (PRESET_AUDIO_EXTENSIONS.has(ext) || mimeType.startsWith('audio/')) return 'preset-audio'
  if (PRESET_DOC_EXTENSIONS.has(ext)) return 'preset-doc'
  if (PRESET_IMAGE_EXTENSIONS.has(ext) || mimeType.startsWith('image/')) return 'preset-image'
  return 'agent-fallback'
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

const INGEST_SYSTEM_PROMPT = `你是「随记」Obsidian 双向链接知识库的知识转写专家。
将输入材料转写、提炼为一篇结构清晰、可直接沉淀和双向链接的中文 Obsidian Markdown 笔记。
输出规范：
1. 先输出一个 \`\`\`json 元数据代码块：
   {"title":"精炼中文标题","topic":"目录名（留空表示根目录）","tags":["标签1","标签2"],"summary":"60字以内摘要","links":["关联的已有笔记标题"]}
2. 紧接着输出 Markdown 正文（无需重复一级标题，直接从导语或 \`## 核心要点\` 开始）：
   - 包含「## 核心要点」提炼列表（保留关键数据、术语、事实、结论）
   - 包含「## 详细内容拆解」分段/表格/要点整理
   - 恰当使用 \`[[已有笔记标题]]\` 建立双向链接
   - 如有来源链接或文件路径，末尾保留「## 来源信息」
3. 忠实于原始材料，不编造不存在的数据。`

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

export function parseIngestResponse(
  rawReply: string,
  fallbackTitle: string,
  defaultTopic: string,
): ParsedIngestOutput {
  const reply = String(rawReply || '').trim()
  const meta: { title?: string; topic?: string; tags?: string[]; summary?: string; links?: string[] } = {}
  let markdown = reply

  const jsonFenceRe = /```json\s*([\s\S]*?)```/i
  const match = jsonFenceRe.exec(reply)
  if (match) {
    try {
      const parsed = JSON.parse(match[1].trim()) as Record<string, unknown>
      if (parsed && typeof parsed === 'object') {
        if (typeof parsed.title === 'string') meta.title = parsed.title.trim()
        if (typeof parsed.topic === 'string') meta.topic = parsed.topic.trim()
        if (typeof parsed.summary === 'string') meta.summary = parsed.summary.trim()
        if (Array.isArray(parsed.tags)) {
          meta.tags = parsed.tags
            .map((t) => String(t).trim().replace(/^#/, ''))
            .filter(Boolean)
            .slice(0, 6)
        }
        if (Array.isArray(parsed.links)) {
          meta.links = parsed.links
            .map((l) => String(l).trim().replace(/^\[\[|\]\]$/g, ''))
            .filter(Boolean)
            .slice(0, 6)
        }
        markdown = (reply.slice(0, match.index) + reply.slice(match.index + match[0].length)).trim()
      }
    } catch {
      // Fall back
    }
  }

  if (!markdown) markdown = meta.summary || reply
  if (!meta.title) {
    const h1 = /^#\s+(.+)$/m.exec(markdown)
    meta.title = h1 ? h1[1].trim() : fallbackTitle
  }

  const title = meta.title || fallbackTitle
  const rawTopic = meta.topic !== undefined ? meta.topic : defaultTopic
  const topic = rawTopic === '全部' || rawTopic === '未分类' ? '' : rawTopic
  const tags = meta.tags && meta.tags.length > 0 ? meta.tags : topic ? [topic] : ['随记']
  const links = meta.links || []
  const summary = meta.summary || extractExcerpt(markdown, 120)

  markdown = markdown.replace(/^#\s+[^\n]+\n+/, '').trim() || summary
  if (links.length > 0) {
    markdown = appendWikilinksSection(markdown, links)
  }

  return { title, topic, tags, summary, links, markdown }
}

function buildStructurePrompt(opts: {
  sourceKind: string
  sourceLabel: string
  rawContent?: string
  diskPath?: string
  isUnknownAgentFallback?: boolean
  existingTopics: string[]
  existingTitles: string[]
}): string {
  const topicHint = opts.existingTopics.join('、') || '根目录（留空）'
  const titleHint = opts.existingTitles.slice(0, 35).join('、') || '（暂无）'
  const contentBlock = opts.rawContent
    ? `\n\n【原始材料内容】\n${opts.rawContent.slice(0, 26000)}`
    : ''
  const pathBlock = opts.diskPath
    ? `\n\n【本地文件绝对路径】\n${opts.diskPath}\n${
        opts.isUnknownAgentFallback
          ? '该文件属于复杂/未知格式，请使用你可用的工具（如 python、bash、unzip、sqlite3、pdftotext、openpyxl、python-pptx 等）检查文件结构并完整提取关键信息、表格或文本内容，再整理为结构化 Obsidian Markdown 笔记。'
          : '请使用本地文件读取/解析工具提取该文件的关键信息与结构化要点。'
      }`
    : ''

  return `请将下方输入内容转写、提炼为结构化中文 Obsidian Markdown 知识笔记。

来源类型：${opts.sourceKind}
来源标识：${opts.sourceLabel}
可选既有目录（优先归入已有目录，或留空放在根目录）：${topicHint}
已有知识库笔记标题（可在正文中自然使用 [[标题]] 建立双向链接）：${titleHint}${pathBlock}${contentBlock}`
}

export class IngestPipeline {
  constructor(private vault: KnowledgeVault) {}

  private async runTranscription(opts: {
    prompt: string
    useAgentTools: boolean
    sourceLabel: string
  }): Promise<string> {
    const api = window.DSHApp
    if (!api) {
      throw new Error('DSH Bridge 未连接，请确认 DeepSeek Harness 正在运行。')
    }

    if (!opts.useAgentTools) {
      if (!api.llm?.complete) {
        throw new Error('当前宿主未启用直连 LLM 接口（DSHApp.llm.complete）。')
      }
      const res = await api.llm.complete({
        role: 'auxiliary',
        system: INGEST_SYSTEM_PROMPT,
        prompt: opts.prompt,
      })
      const text = (res?.text || '').trim()
      if (!text) throw new Error('模型返回内容为空，请重试。')
      return text
    }

    if (!api.agent) {
      throw new Error('DSH Agent 服务未连接，无法解析该复杂/二进制文件。')
    }

    const created = await api.agent.createSession({
      preset: 'ptc',
      hidden: true,
      scopeKey: 'ingest',
      title: `文件解析：${opts.sourceLabel.slice(0, 32)}`,
      cwd: this.vault.getVaultDiskPath() || undefined,
      role: 'auxiliary',
    })
    const sid = created?.sessionId || created?.id
    if (!sid) {
      throw new Error('无法创建文件解析 Agent 会话。')
    }
    const res = await api.agent.askAndWait(
      sid,
      `${INGEST_SYSTEM_PROMPT}\n\n${opts.prompt}`,
      { timeoutMs: 240000 },
    )
    const reply = (res?.replyText || '').trim()
    if (!reply) throw new Error('Agent 解析返回内容为空，请重试。')
    return reply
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
    const now = new Date().toISOString()
    const defaultTopic = activeTopic && activeTopic !== '全部' ? activeTopic : ''
    let hostLabel = url
    try {
      hostLabel = new URL(url).hostname
    } catch {
      // keep raw
    }
    const initialPath = `${defaultTopic ? defaultTopic + '/' : ''}${sanitizeNoteFileName(`抓取中-${hostLabel}`)}.md`

    let item: KnowledgeItem = {
      id: initialPath,
      title: `正在抓取：${hostLabel}`,
      summary: '正在抓取网页正文并转写为 Obsidian 双链笔记…',
      topic: defaultTopic,
      tags: ['网页', hostLabel],
      sourceType: 'url',
      sourceRef: url,
      notePath: initialPath,
      excerpt: url,
      wordCount: 0,
      status: 'processing',
      createdAt: now,
      updatedAt: now,
    }

    item = await this.vault.upsertItem(item, `来源：${url}\n\n转写中…\n`)
    callbacks.onUpdate(item)

    try {
      let fetchedTitle = ''
      let fetchedText = ''
      if (window.DSHApp?.net?.fetch) {
        try {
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
        } catch {
          // Fall back to Agent web fetch
        }
      }

      const hasFetchedText = fetchedText.length > 80
      let parsed: ParsedIngestOutput
      try {
        const prompt = buildStructurePrompt({
          sourceKind: '网页链接',
          sourceLabel: url,
          rawContent: hasFetchedText
            ? `网页标题：${fetchedTitle || hostLabel}\n\n${fetchedText}`
            : `网页直接抓取受限或为动态页面，请使用工具访问并整理该链接内容：${url}`,
          existingTopics: this.vault.getTopics(),
          existingTitles: this.vault.getIndex().items.map((x) => x.title),
        })
        const reply = await this.runTranscription({
          prompt,
          useAgentTools: !hasFetchedText,
          sourceLabel: hostLabel,
        })
        parsed = parseIngestResponse(reply, fetchedTitle || hostLabel, defaultTopic)
      } catch (llmErr) {
        if (hasFetchedText) {
          const fallbackTitle = fetchedTitle || hostLabel
          parsed = {
            title: fallbackTitle,
            topic: defaultTopic,
            tags: ['网页', hostLabel],
            summary: extractExcerpt(fetchedText, 110),
            links: [],
            markdown: `> 来源：[${url}](${url})\n\n${fetchedText.slice(0, 20000)}\n`,
          }
        } else {
          throw llmErr
        }
      }

      const finalRel = `${parsed.topic ? parsed.topic + '/' : ''}${sanitizeNoteFileName(parsed.title)}.md`
      const doneItem = await this.vault.upsertItem(
        {
          ...item,
          title: parsed.title,
          topic: parsed.topic,
          notePath: finalRel,
          tags: parsed.tags,
          summary: parsed.summary,
          status: 'ready',
          errorMessage: undefined,
          updatedAt: new Date().toISOString(),
        },
        parsed.markdown,
      )
      callbacks.onUpdate(doneItem)
      callbacks.onComplete?.(doneItem, parsed.markdown)
      return doneItem
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err))
      const failedItem = await this.vault.upsertItem({
        ...item,
        title: `抓取失败：${hostLabel}`,
        status: 'error',
        errorMessage: error.message,
        updatedAt: new Date().toISOString(),
      })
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
    const now = new Date().toISOString()
    const defaultTopic = activeTopic && activeTopic !== '全部' ? activeTopic : ''
    const isShortTopic = text.length <= 140 && !text.includes('\n')
    const previewTitle = text.slice(0, 40) + (text.length > 40 ? '…' : '')
    const initialPath = `${defaultTopic ? defaultTopic + '/' : ''}${sanitizeNoteFileName(previewTitle)}.md`

    let item: KnowledgeItem = {
      id: initialPath,
      title: isShortTopic ? `主题调研：${previewTitle}` : `正在整理：${previewTitle}`,
      summary: isShortTopic ? '辅助模型正在围绕主题梳理结构化知识笔记…' : '辅助模型正在提炼并结构化粘贴内容…',
      topic: defaultTopic,
      tags: [isShortTopic ? '主题调研' : '随手记'],
      sourceType: isShortTopic ? 'topic' : 'note',
      sourceRef: isShortTopic ? `主题：${text}` : '主页快速记录',
      notePath: initialPath,
      excerpt: text.slice(0, 140),
      wordCount: countWords(text),
      status: 'processing',
      createdAt: now,
      updatedAt: now,
    }

    item = await this.vault.upsertItem(item, `正在整理中…\n`)
    callbacks.onUpdate(item)

    try {
      let parsed: ParsedIngestOutput
      try {
        const prompt = buildStructurePrompt({
          sourceKind: isShortTopic ? '主题深度梳理' : '自由文本 / 随手记录',
          sourceLabel: isShortTopic ? text : '用户输入内容',
          rawContent: isShortTopic
            ? `请围绕主题「${text}」撰写一份系统化、结构清晰的知识库笔记，涵盖背景定义、核心机制/框架、关键数据或代表案例、对比与趋势、实践建议。`
            : text,
          existingTopics: this.vault.getTopics(),
          existingTitles: this.vault.getIndex().items.map((x) => x.title),
        })
        const reply = await this.runTranscription({
          prompt,
          useAgentTools: false,
          sourceLabel: previewTitle,
        })
        parsed = parseIngestResponse(reply, previewTitle, defaultTopic)
      } catch (llmErr) {
        if (!isShortTopic) {
          parsed = {
            title: previewTitle,
            topic: defaultTopic,
            tags: ['随手记'],
            summary: extractExcerpt(text, 110),
            links: [],
            markdown: text.trim() + '\n',
          }
        } else {
          throw llmErr
        }
      }

      const finalRel = `${parsed.topic ? parsed.topic + '/' : ''}${sanitizeNoteFileName(parsed.title)}.md`
      const doneItem = await this.vault.upsertItem(
        {
          ...item,
          title: parsed.title,
          topic: parsed.topic,
          notePath: finalRel,
          tags: parsed.tags,
          summary: parsed.summary,
          status: 'ready',
          errorMessage: undefined,
          updatedAt: new Date().toISOString(),
        },
        parsed.markdown,
      )
      callbacks.onUpdate(doneItem)
      callbacks.onComplete?.(doneItem, parsed.markdown)
      return doneItem
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err))
      const failedItem = await this.vault.upsertItem({
        ...item,
        status: 'error',
        errorMessage: error.message,
        updatedAt: new Date().toISOString(),
      })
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

    if (strategy === 'preset-text') {
      const raw = await file.text()
      const content = ext === 'html' || ext === 'htm' ? extractReadableTextFromHtml(raw).text : raw
      return await this.finishFileIngest({
        fileName: file.name,
        sourcePath: maybeNativePath || file.name,
        sourceType: 'file',
        strategy,
        rawText: content,
        activeTopic,
        callbacks,
      })
    }

    const tempId = createId('inbox')
    const buf = new Uint8Array(await file.arrayBuffer())
    let stagedPath = maybeNativePath || ''
    if (!stagedPath) {
      const saved = await this.vault.saveInboxBinary(tempId, file.name, buf)
      if (saved) stagedPath = saved
    }

    let audioTranscript = ''
    if (strategy === 'preset-audio' && ext === 'wav' && window.DSHApp?.stt?.transcribe) {
      try {
        const b64 = this.vault.bytesToBase64(buf)
        const sttRes = await window.DSHApp.stt.transcribe({ wavBase64: b64 })
        audioTranscript = String(sttRes?.text || sttRes?.transcript || sttRes?.value?.text || '').trim()
      } catch {
        // Fall through to Agent tool fallback
      }
    }

    return await this.finishFileIngest({
      fileName: file.name,
      sourcePath: stagedPath || file.name,
      sourceType: strategy === 'preset-audio' ? 'audio' : 'file',
      strategy,
      rawText: audioTranscript || undefined,
      diskPath: audioTranscript ? undefined : stagedPath || undefined,
      activeTopic,
      callbacks,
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

    let rawText: string | undefined
    if (strategy === 'preset-text' && window.DSHApp?.system?.readFile) {
      try {
        const res = await window.DSHApp.system.readFile({ path: filePath, encoding: 'utf8' })
        if (res?.content) {
          rawText = ext === 'html' || ext === 'htm' ? extractReadableTextFromHtml(res.content).text : res.content
        }
      } catch {
        // Let Agent tool read from path
      }
    } else if (
      strategy === 'preset-audio' &&
      ext === 'wav' &&
      window.DSHApp?.system?.readFile &&
      window.DSHApp?.stt?.transcribe
    ) {
      try {
        const res = await window.DSHApp.system.readFile({ path: filePath, encoding: 'base64' })
        if (res?.content) {
          const sttRes = await window.DSHApp.stt.transcribe({ wavBase64: res.content })
          const t = String(sttRes?.text || sttRes?.transcript || sttRes?.value?.text || '').trim()
          if (t) rawText = t
        }
      } catch {
        // Fall through to Agent tool
      }
    }

    return await this.finishFileIngest({
      fileName,
      sourcePath: filePath,
      sourceType: strategy === 'preset-audio' ? 'audio' : 'file',
      strategy,
      rawText,
      diskPath: rawText ? undefined : filePath,
      activeTopic,
      callbacks,
    })
  }

  private async finishFileIngest(opts: {
    fileName: string
    sourcePath: string
    sourceType: SourceType
    strategy: FileIngestStrategy
    rawText?: string
    diskPath?: string
    activeTopic: string
    callbacks: IngestCallbacks
  }): Promise<KnowledgeItem> {
    const now = new Date().toISOString()
    const cleanTitle = opts.fileName.replace(/\.[^.]+$/, '') || opts.fileName
    const defaultTopic = opts.activeTopic && opts.activeTopic !== '全部' ? opts.activeTopic : ''
    const ext = getExt(opts.fileName).toUpperCase() || 'FILE'
    const needsAgent = Boolean(opts.diskPath && !opts.rawText)
    const initialPath = `${defaultTopic ? defaultTopic + '/' : ''}${sanitizeNoteFileName(cleanTitle)}.md`

    let item: KnowledgeItem = {
      id: initialPath,
      title: needsAgent ? `Agent 解析中：${cleanTitle}` : `正在转写：${cleanTitle}`,
      summary: needsAgent
        ? `已交由后台 Agent 使用工具解析 ${opts.fileName}…`
        : `正在解析 ${opts.fileName} 并沉淀为双链笔记…`,
      topic: defaultTopic,
      tags: [ext],
      sourceType: opts.sourceType,
      sourceRef: opts.sourcePath,
      sourceFileName: opts.fileName,
      notePath: initialPath,
      excerpt: opts.fileName,
      wordCount: opts.rawText ? countWords(opts.rawText) : 0,
      status: 'processing',
      createdAt: now,
      updatedAt: now,
    }

    item = await this.vault.upsertItem(item, `来源文件：\`${opts.sourcePath}\`\n\n${item.summary}\n`)
    opts.callbacks.onUpdate(item)

    try {
      let parsed: ParsedIngestOutput
      try {
        const prompt = buildStructurePrompt({
          sourceKind:
            opts.strategy === 'agent-fallback'
              ? `复杂/未知格式文件 (${ext}，交由 Agent 工具解析)`
              : opts.sourceType === 'audio'
                ? `音频转写 (${ext})`
                : `本地文件 (${ext})`,
          sourceLabel: opts.fileName,
          rawContent: opts.rawText,
          diskPath: opts.diskPath,
          isUnknownAgentFallback: opts.strategy === 'agent-fallback',
          existingTopics: this.vault.getTopics(),
          existingTitles: this.vault.getIndex().items.map((x) => x.title),
        })
        const reply = await this.runTranscription({
          prompt,
          useAgentTools: needsAgent,
          sourceLabel: opts.fileName,
        })
        parsed = parseIngestResponse(reply, cleanTitle, defaultTopic)
      } catch (llmErr) {
        if (opts.rawText && opts.rawText.trim().length > 0) {
          parsed = {
            title: cleanTitle,
            topic: defaultTopic,
            tags: [ext],
            summary: extractExcerpt(opts.rawText, 110),
            links: [],
            markdown: opts.rawText.replace(/^#\s+[^\n]+\n+/, '').trim() + '\n',
          }
        } else {
          throw llmErr
        }
      }

      const finalRel = `${parsed.topic ? parsed.topic + '/' : ''}${sanitizeNoteFileName(parsed.title)}.md`
      const doneItem = await this.vault.upsertItem(
        {
          ...item,
          title: parsed.title,
          topic: parsed.topic,
          notePath: finalRel,
          tags: parsed.tags,
          summary: parsed.summary,
          status: 'ready',
          errorMessage: undefined,
          updatedAt: new Date().toISOString(),
        },
        parsed.markdown,
      )
      opts.callbacks.onUpdate(doneItem)
      opts.callbacks.onComplete?.(doneItem, parsed.markdown)
      return doneItem
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err))
      const failedItem = await this.vault.upsertItem({
        ...item,
        title: `转写失败：${cleanTitle}`,
        status: 'error',
        errorMessage: error.message,
        updatedAt: new Date().toISOString(),
      })
      opts.callbacks.onUpdate(failedItem)
      opts.callbacks.onError?.(failedItem, error)
      return failedItem
    }
  }
}
