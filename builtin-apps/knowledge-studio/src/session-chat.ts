/**
 * Unified Hidden-Tag DSH Session Chat & Document/Deck Artifact Generator.
 *
 * - Single unified vault conversation stream (`scopeKey: "vault:global"` — ZERO confusing
 *   current-note vs global scope tabs!). When a note is open, it is seamlessly included as
 *   active context alongside any dragged/selected chips while still searching the whole vault!
 * - Prompts teach the model to emit official ```` ```dsh-ui ```` GenUI specs for visual
 *   diagrams, charts, and interactive cards.
 * - Uses pure stateless `DSHApp.llm.complete({ role: 'primary' })` for structured Word (.docx)
 *   and 16:9 PPT (.pptx) JSON compilation.
 */
import type { ChatMessage, HistorySessionItem, VisualBlockPayload } from '@deepseek-ai/dsh-app-ui'
import type { AgentMessageRecord, AgentSessionSummary } from './dsh-bridge'
import { markdownToPptSpec, markdownToWordSpec } from './ooxml'
import type { ContextAttachment, PptDeckSpec, PptSlide, WordDocumentSpec } from './types'
import { KnowledgeVault, createId } from './vault'

function mapAgentVisuals(rawVisuals?: Array<Record<string, unknown>>): VisualBlockPayload[] | undefined {
  if (!Array.isArray(rawVisuals) || rawVisuals.length === 0) return undefined
  const out: VisualBlockPayload[] = []
  for (const v of rawVisuals) {
    const content = typeof v.content === 'string' ? v.content : ''
    if (!content) continue
    const rawKind = String(v.kind || 'dsh-ui')
    const kind =
      rawKind === 'dsh-ui' || rawKind === 'html' || rawKind === 'diagram' || rawKind === 'chart' || rawKind === 'svg'
        ? rawKind
        : 'dsh-ui'
    out.push({
      kind,
      title: typeof v.title === 'string' ? v.title : undefined,
      caption: typeof v.caption === 'string' ? v.caption : undefined,
      content,
      aspectRatio: typeof v.aspectRatio === 'string' ? v.aspectRatio : undefined,
      height: typeof v.height === 'number' ? v.height : undefined,
    })
  }
  return out.length > 0 ? out : undefined
}

const USER_PROMPT_MARKER = '【用户问题】\n'

function stripHiddenPromptWrapper(role: 'user' | 'assistant', rawText: string): string {
  if (role !== 'user') return rawText
  const idx = rawText.lastIndexOf(USER_PROMPT_MARKER)
  if (idx >= 0) return rawText.slice(idx + USER_PROMPT_MARKER.length).trim()
  return rawText
}

export function normalizeAgentMessages(records: AgentMessageRecord[]): ChatMessage[] {
  return records
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant'))
    .map((m, idx) => ({
      id: m.id || `msg-${m.seq ?? idx}`,
      role: m.role,
      text: stripHiddenPromptWrapper(m.role, m.text || ''),
      createdAt: m.createdAt || m.timestamp,
      tools: Array.isArray(m.tools)
        ? m.tools.map((t, ti) => ({
            id: t.id || `tool-${idx}-${ti}`,
            name: t.name,
            status:
              t.status === 'running' || t.status === 'error' || t.status === 'done'
                ? t.status
                : 'done',
          }))
        : undefined,
      visuals: mapAgentVisuals(m.visuals),
    }))
}

function normalizeSessions(raw: AgentSessionSummary[], activeId: string | null): HistorySessionItem[] {
  return raw
    .map((s) => {
      const id = String(s.sessionId || s.id || '')
      return {
        id,
        title: (s.title || '随记对话').trim(),
        preview: s.preview || undefined,
        updatedAt: s.updatedAt || s.createdAt,
        scopeKey: s.scopeKey || 'vault:global',
        messageCount: s.messageCount,
        active: id === activeId,
      }
    })
    .filter((s) => Boolean(s.id) && s.scopeKey !== 'ingest')
}

function extractJsonBlock(raw: string): Record<string, unknown> | null {
  const fences = [...raw.matchAll(/```(?:json)?\s*([\s\S]*?)```/gi)]
  for (const m of fences) {
    try {
      const parsed = JSON.parse(m[1].trim())
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>
      }
    } catch {
      // try next
    }
  }
  const first = raw.indexOf('{')
  const last = raw.lastIndexOf('}')
  if (first >= 0 && last > first) {
    try {
      const parsed = JSON.parse(raw.slice(first, last + 1))
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>
      }
    } catch {
      // ignore
    }
  }
  return null
}

function coerceWordSpec(parsed: Record<string, unknown> | null, fallbackTitle: string, rawReply: string): WordDocumentSpec {
  if (parsed && typeof parsed.title === 'string' && Array.isArray(parsed.sections) && parsed.sections.length > 0) {
    const sections = parsed.sections
      .filter((s): s is Record<string, unknown> => Boolean(s && typeof s === 'object'))
      .map((s) => {
        const rawBlocks = Array.isArray(s.blocks) ? s.blocks : []
        const blocks = rawBlocks
          .filter((b): b is Record<string, unknown> => Boolean(b && typeof b === 'object'))
          .map((b) => {
            const type = String(b.type || 'paragraph')
            if (type === 'bullet_list' || type === 'numbered_list') {
              const items = Array.isArray(b.items) ? b.items.map((x) => String(x)).filter(Boolean) : []
              return { type: type as 'bullet_list' | 'numbered_list', items }
            }
            if (type === 'table') {
              const headers = Array.isArray(b.headers) ? b.headers.map((x) => String(x)) : ['维度', '说明']
              const rows = Array.isArray(b.rows)
                ? b.rows.map((r) => (Array.isArray(r) ? r.map((x) => String(x)) : [String(r)]))
                : []
              return { type: 'table' as const, headers, rows }
            }
            if (type === 'callout') {
              return {
                type: 'callout' as const,
                title: typeof b.title === 'string' ? b.title : undefined,
                text: String(b.text || ''),
              }
            }
            if (type === 'quote') return { type: 'quote' as const, text: String(b.text || '') }
            return { type: 'paragraph' as const, text: String(b.text || '') }
          })
          .filter((blk) => {
            if (blk.type === 'bullet_list' || blk.type === 'numbered_list') return blk.items.length > 0
            if (blk.type === 'table') return blk.headers.length > 0
            return typeof blk.text === 'string' && blk.text.trim().length > 0
          })

        return {
          heading: String(s.heading || '章节'),
          level: (s.level === 2 ? 2 : s.level === 3 ? 3 : 1) as 1 | 2 | 3,
          blocks: blocks.length > 0 ? blocks : [{ type: 'paragraph' as const, text: '详见知识库原文。' }],
        }
      })

    if (sections.length > 0) {
      return {
        title: parsed.title.trim() || fallbackTitle,
        subtitle: typeof parsed.subtitle === 'string' ? parsed.subtitle.trim() : undefined,
        author: typeof parsed.author === 'string' ? parsed.author.trim() : '随记 · DSH',
        date: typeof parsed.date === 'string' ? parsed.date.trim() : new Date().toISOString().slice(0, 10),
        abstract: typeof parsed.abstract === 'string' ? parsed.abstract.trim() : undefined,
        sections,
      }
    }
  }
  return markdownToWordSpec(fallbackTitle, rawReply)
}

function coercePptSpec(parsed: Record<string, unknown> | null, fallbackTitle: string, rawReply: string): PptDeckSpec {
  if (parsed && typeof parsed.title === 'string' && Array.isArray(parsed.slides) && parsed.slides.length > 0) {
    const validLayouts = new Set(['title', 'content', 'two-column', 'metrics', 'summary'])
    const slides: PptSlide[] = parsed.slides
      .filter((s): s is Record<string, unknown> => Boolean(s && typeof s === 'object'))
      .map((s, idx) => {
        const rawLayout = String(s.layout || (idx === 0 ? 'title' : 'content'))
        const layout = (validLayouts.has(rawLayout) ? rawLayout : 'content') as PptSlide['layout']
        const toStrArr = (v: unknown): string[] | undefined =>
          Array.isArray(v) ? v.map((x) => String(x).trim()).filter(Boolean) : undefined
        const metrics = Array.isArray(s.metrics)
          ? s.metrics
              .filter((m): m is Record<string, unknown> => Boolean(m && typeof m === 'object'))
              .map((m) => ({
                value: String(m.value ?? '—'),
                label: String(m.label ?? '指标'),
                delta: typeof m.delta === 'string' ? m.delta : undefined,
              }))
          : undefined
        return {
          layout,
          title: String(s.title || `第 ${idx + 1} 页`),
          kicker: typeof s.kicker === 'string' ? s.kicker : undefined,
          subtitle: typeof s.subtitle === 'string' ? s.subtitle : undefined,
          bullets: toStrArr(s.bullets),
          callout: typeof s.callout === 'string' ? s.callout : undefined,
          leftTitle: typeof s.leftTitle === 'string' ? s.leftTitle : undefined,
          leftBullets: toStrArr(s.leftBullets),
          rightTitle: typeof s.rightTitle === 'string' ? s.rightTitle : undefined,
          rightBullets: toStrArr(s.rightBullets),
          metrics,
          summary: typeof s.summary === 'string' ? s.summary : undefined,
          takeaways: toStrArr(s.takeaways),
          nextSteps: toStrArr(s.nextSteps),
          notes: typeof s.notes === 'string' ? s.notes : undefined,
        }
      })

    if (slides.length > 0) {
      return {
        title: parsed.title.trim() || fallbackTitle,
        subtitle: typeof parsed.subtitle === 'string' ? parsed.subtitle.trim() : undefined,
        author: typeof parsed.author === 'string' ? parsed.author.trim() : '随记 · DSH',
        date: typeof parsed.date === 'string' ? parsed.date.trim() : new Date().toISOString().slice(0, 10),
        theme:
          parsed.theme === 'slate' || parsed.theme === 'cobalt' || parsed.theme === 'porcelain'
            ? parsed.theme
            : 'porcelain',
        slides,
      }
    }
  }
  return markdownToPptSpec(fallbackTitle, rawReply)
}

export class SuijiSessionManager {
  constructor(private vault: KnowledgeVault) {}

  async listSessions(scopeKey = 'vault:global', activeId: string | null = null): Promise<HistorySessionItem[]> {
    const api = window.DSHApp?.agent
    if (!api?.listSessions) return []
    try {
      const res = await api.listSessions(scopeKey ? { scopeKey } : undefined)
      const list = Array.isArray(res?.sessions)
        ? res.sessions
        : Array.isArray(res?.items)
          ? res.items
          : []
      return normalizeSessions(list, activeId)
    } catch {
      return []
    }
  }

  async loadSessionMessages(sessionId: string): Promise<{ messages: ChatMessage[]; title?: string }> {
    const api = window.DSHApp?.agent
    const loader = api?.getSessionMessages || api?.getMessages
    if (!loader) return { messages: [] }
    try {
      const res = await loader(sessionId, { maxMessages: 80 })
      return {
        messages: normalizeAgentMessages(res?.messages || []),
        title: res?.title,
      }
    } catch {
      return { messages: [] }
    }
  }

  async createHiddenSession(opts: { scopeKey?: string; title: string }): Promise<string> {
    const api = window.DSHApp?.agent
    if (!api?.createSession) {
      throw new Error('DSH Agent 会话服务未连接，请确认 DeepSeek Harness 正在运行。')
    }
    const created = await api.createSession({
      preset: 'ptc',
      hidden: true,
      scopeKey: opts.scopeKey || 'vault:global',
      title: opts.title.slice(0, 48) || '随记对话',
      cwd: this.vault.getVaultDiskPath() || undefined,
      role: 'primary',
    })
    const sid = String(created?.sessionId || created?.id || '')
    if (!sid) throw new Error('无法创建对话会话。')
    return sid
  }

  async deleteSession(sessionId: string): Promise<void> {
    if (window.DSHApp?.agent?.deleteSession) {
      await window.DSHApp.agent.deleteSession(sessionId).catch(() => {})
    }
  }

  async cancelSession(sessionId: string): Promise<void> {
    if (window.DSHApp?.agent?.cancel) {
      await window.DSHApp.agent.cancel(sessionId).catch(() => {})
    }
  }

  async sendPromptInSession(opts: {
    sessionId: string | null
    scopeKey?: string
    userText: string
    attachments: ContextAttachment[]
    activeNoteId?: string | null
  }): Promise<{ sessionId: string; replyText: string; messages: ChatMessage[] }> {
    const api = window.DSHApp?.agent
    if (!api?.askAndWait) {
      throw new Error('DSH Agent 服务不可用。')
    }

    const isNew = !opts.sessionId
    let sid = opts.sessionId
    if (!sid) {
      sid = await this.createHiddenSession({
        scopeKey: opts.scopeKey || 'vault:global',
        title: opts.userText.slice(0, 28) || '随记对话',
      })
    }

    const promptText = await this.composeGroundedPrompt(opts.userText, opts.attachments, opts.activeNoteId)
    const waited = await api.askAndWait(sid, promptText, { timeoutMs: 240000 })

    if (api.updateSession) {
      const preview = (waited.replyText || '').replace(/\s+/g, ' ').slice(0, 96)
      void api
        .updateSession(sid, isNew ? { title: opts.userText.slice(0, 32), preview } : { preview })
        .catch(() => {})
    }

    const loaded = await this.loadSessionMessages(sid)
    const messages =
      loaded.messages.length > 0
        ? loaded.messages
        : [
            { id: createId('u'), role: 'user' as const, text: opts.userText, createdAt: Date.now() },
            { id: createId('a'), role: 'assistant' as const, text: waited.replyText || '', createdAt: Date.now() },
          ]

    return {
      sessionId: sid,
      replyText: waited.replyText || '',
      messages,
    }
  }

  private async composeGroundedPrompt(
    userText: string,
    attachments: ContextAttachment[],
    activeNoteId?: string | null,
  ): Promise<string> {
    const allReady = this.vault.getIndex().items.filter((i) => i.status === 'ready')
    const catalogLines = allReady
      .slice(0, 40)
      .map((it) => `- [[${it.title}]]（路径：${it.notePath}，标签：${it.tags.join('/') || '无'}）`)
      .join('\n')

    const attachmentBlocks = attachments
      .map((a, idx) => `--- 附加参考 #${idx + 1}（${a.label}）---\n${a.content.slice(0, 9000)}`)
      .join('\n\n')

    let activeNoteBlock = ''
    if (activeNoteId && !attachments.some((a) => a.noteId === activeNoteId)) {
      const activeItem = this.vault.getItemById(activeNoteId)
      if (activeItem) {
        const body = await this.vault.getNoteContent(activeItem)
        activeNoteBlock = `【当前正在阅读的笔记：[[${activeItem.title}]] (${activeItem.notePath})】\n${body.slice(0, 8000)}\n\n`
      }
    }

    const retrieved = await this.vault.retrieveRelevantNotes(userText, {
      maxItems: attachments.length > 0 ? 3 : 6,
      maxChars: attachments.length > 0 ? 12000 : 18000,
    })

    const retrievedBlocks = retrieved
      .filter((r) => r.item.id !== activeNoteId && !attachments.some((a) => a.noteId === r.item.id))
      .map((r) => `=== 知识库笔记 [[${r.item.title}]] ===\n${r.content}`)
      .join('\n\n')

    return `你是「随记」Obsidian 双向链接知识库的专属研究与写作助手。
当前 Obsidian 工作区路径：${this.vault.getVaultDiskPath()}
工作区目录索引（共 ${allReady.length} 篇 .md 笔记）：
${catalogLines || '（当前工作区为空）'}

${activeNoteBlock}${attachmentBlocks ? `【用户拖入/划词附加的重点上下文】\n${attachmentBlocks}\n\n` : ''}${
      retrievedBlocks ? `【自动检索到的高相关笔记】\n${retrievedBlocks}\n\n` : ''
    }【回答规范】
1. 引用知识库笔记时直接用双链语法 \`[[笔记标题]]\`，前端会自动渲染为可点击跳转引用。
2. 如需展示结构图、流程图、数据对比图或交互卡片，请使用 \`\`\`dsh-ui 代码块输出合法 GenUI JSON Spec（如 diagram / mermaid / echart / table / card / kpi 等组件）。
3. 严禁编造知识库中不存在的数据；内容不足时诚实说明。

${USER_PROMPT_MARKER}${userText}`
  }

  async compileWordSpec(opts: {
    topicPrompt: string
    sourceText?: string
    attachments?: ContextAttachment[]
  }): Promise<WordDocumentSpec> {
    const retrieved = await this.vault.retrieveRelevantNotes(opts.topicPrompt, { maxItems: 6, maxChars: 22000 })
    const context = [
      opts.sourceText ? `【基础文稿】\n${opts.sourceText.slice(0, 14000)}` : '',
      ...(opts.attachments || []).map((a) => `【附加材料：${a.label}】\n${a.content.slice(0, 6000)}`),
      ...retrieved.map((r) => `【笔记：${r.item.title}】\n${r.content.slice(0, 5000)}`),
    ]
      .filter(Boolean)
      .join('\n\n')

    const llm = window.DSHApp?.llm
    if (!llm?.complete) {
      return markdownToWordSpec(opts.topicPrompt.slice(0, 32) || '随记研究报告', opts.sourceText || context)
    }

    const res = await llm.complete({
      role: 'primary',
      system: '你是专业 Word 文档架构师。请严格输出一个合法 JSON 对象用于生成标准 .docx 报告。',
      prompt: `${context}\n\n需求：${opts.topicPrompt}\n\n输出 JSON Schema：
{
  "title": "报告主标题",
  "subtitle": "副标题",
  "author": "随记 · DSH",
  "date": "${new Date().toISOString().slice(0, 10)}",
  "abstract": "核心摘要",
  "sections": [
    {
      "heading": "一、章节标题",
      "level": 1,
      "blocks": [
        { "type": "paragraph", "text": "正文段落（支持 **加粗**）" },
        { "type": "callout", "title": "核心结论", "text": "重点提炼" },
        { "type": "bullet_list", "items": ["要点1", "要点2"] },
        { "type": "table", "headers": ["维度", "说明"], "rows": [["项A", "内容"]] }
      ]
    }
  ]
}`,
      json: true,
    })

    const raw = (res?.text || '').trim()
    return coerceWordSpec(extractJsonBlock(raw), opts.topicPrompt.slice(0, 32) || '随记研究报告', raw)
  }

  async compilePptSpec(opts: {
    topicPrompt: string
    sourceText?: string
    attachments?: ContextAttachment[]
  }): Promise<PptDeckSpec> {
    const retrieved = await this.vault.retrieveRelevantNotes(opts.topicPrompt, { maxItems: 6, maxChars: 22000 })
    const context = [
      opts.sourceText ? `【基础文稿】\n${opts.sourceText.slice(0, 14000)}` : '',
      ...(opts.attachments || []).map((a) => `【附加材料：${a.label}】\n${a.content.slice(0, 6000)}`),
      ...retrieved.map((r) => `【笔记：${r.item.title}】\n${r.content.slice(0, 5000)}`),
    ]
      .filter(Boolean)
      .join('\n\n')

    const llm = window.DSHApp?.llm
    if (!llm?.complete) {
      return markdownToPptSpec(opts.topicPrompt.slice(0, 32) || '随记汇报演示', opts.sourceText || context)
    }

    const res = await llm.complete({
      role: 'primary',
      system: '你是资深 16:9 演示文稿设计师。请严格输出一个合法 JSON 对象用于编译 .pptx 幻灯片。',
      prompt: `${context}\n\n需求：${opts.topicPrompt}\n\n输出 6-9 页 JSON Schema（混合 title / metrics / two-column / content / summary 版式，附带 speaker notes）：
{
  "title": "演示主标题",
  "subtitle": "副标题",
  "author": "随记 · DSH",
  "date": "${new Date().toISOString().slice(0, 10)}",
  "theme": "porcelain",
  "slides": [
    { "layout": "title", "kicker": "BRIEFING", "title": "主标题", "subtitle": "核心定位", "notes": "开场备注" },
    { "layout": "metrics", "kicker": "METRICS", "title": "核心数据", "metrics": [{ "value": "3.2x", "label": "效率", "delta": "对比基线" }], "summary": "结论", "notes": "备注" },
    { "layout": "two-column", "kicker": "COMPARE", "title": "对比分析", "leftTitle": "优势", "leftBullets": ["点1"], "rightTitle": "挑战", "rightBullets": ["点1"], "notes": "备注" },
    { "layout": "content", "kicker": "INSIGHT", "title": "核心洞察", "bullets": ["要点1", "要点2"], "callout": "一句话总结", "notes": "备注" },
    { "layout": "summary", "kicker": "SUMMARY", "title": "结论与行动", "takeaways": ["结论1"], "nextSteps": ["行动1"], "notes": "收尾备注" }
  ]
}`,
      json: true,
    })

    const raw = (res?.text || '').trim()
    return coercePptSpec(extractJsonBlock(raw), opts.topicPrompt.slice(0, 32) || '随记汇报演示', raw)
  }
}
