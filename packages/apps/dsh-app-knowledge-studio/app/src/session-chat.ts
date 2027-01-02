/**
 * Unified Hidden-Tag DSH Session Chat & Document/Deck Artifact Generator (`src/session-chat.ts`).
 *
 * Wave 2 Upgrades:
 *   - Uses shared `createBridgeStreamTracker` from `dsh-app-center-ui` (zero duplicated stream state machine).
 *   - Single-Loop Headless Agent Tool guidance (`suiji_extract_source` + `suiji_exit_and_ingest`):
 *     ZERO nested Agent/LLM loops, ZERO dual-window `ui-rpc` hijacking!
 *   - Prefix-cache-friendly `composeGroundedPrompt()`: injects the full vault catalog & agent rules
 *     ONLY on Turn 1 (or when the vault catalog actually changes), keeping follow-up turns fast and lean.
 *   - Uses `DSHApp.llm.complete({ role: 'primary', json: true })` with `res.parsedJson` preference
 *     for structured Word (.docx) and 16:9 PPT (.pptx) JSON compilation.
 */
import {
  createBridgeStreamTracker,
  formatSessionTitle,
  normalizeAgentSessionMessages,
  stripSystemReminders,
  type BridgeStreamUpdate,
  type ChatMessage,
  type DuiModelSelection,
  type HistorySessionItem,
} from 'dsh-app-center-ui'
import type { AgentMessageRecord, AgentSessionSummary } from './dsh-bridge'
import { markdownToPptSpec, markdownToWordSpec } from './ooxml'
import type { ContextAttachment, PptDeckSpec, PptSlide, WordDocumentSpec } from './types'
import { KnowledgeVault, createId } from './vault'
import {
  clearSessionMessageAttachments,
  mergeSessionMessageAttachments,
} from './workspace-state'

const USER_PROMPT_MARKER = '【用户问题】\n'

export type LiveStreamUpdate = BridgeStreamUpdate

export interface SuijiAgentRulesOptions {
  autoTag?: boolean
  vaultPath?: string
}

export function buildUnifiedSuijiAgentRules(opts?: SuijiAgentRulesOptions): string {
  const autoTag = opts?.autoTag !== false
  const vaultHint = opts?.vaultPath
    ? `\n   - 当前外部工作区路径为 \`${opts.vaultPath}\`，调用保存工具时请传入 \`vaultPath: "${opts.vaultPath}"\`。`
    : ''
  const tagHint = autoTag
    ? '自动提炼精炼中文标签与关联已有 `[[笔记标题]]` 双向链接。'
    : '用户已关闭自动标签：除非用户明确指定，否则 `tags` 与 `links` 保持为空数组。'

  return `【单循环智能路由与专属工具规范】
你可以直接调用「随记」专属后台无头工具，在**同一轮单循环**内一步完成任务（严禁重复保存或反问意图）：
1. **纯问答 / 检索 / 分析 / 写作**（含 \`/总结\`、\`/对比\`、\`/深度报告\`、\`/制作PPT\`、\`/知识图谱\` 等）：
   - 直接结合工作区索引、上下文与工具完成高质量回答。
   - 引用知识库笔记时直接用双链语法 \`[[笔记标题]]\`，前端会自动渲染为可点击跳转引用。
   - 如需展示结构图、流程图、数据对比图或交互卡片，请使用 \`\`\`dsh-ui 代码块输出合法 GenUI JSON Spec（如 diagram / mermaid / echart / table / card / kpi 等组件）。
   - 严禁编造知识库中不存在的数据；内容不足时诚实说明。
2. **纯记录 / 想法 / 灵感 / 会议备忘 / 摘录**（或用户以 \`/记为笔记\` 开头）：
   - 立即调用无头工具 \`suiji_exit_and_ingest({ content, title?, folder?, tags?, summary?, links?, vaultPath? })\` **一次**，**完整保留用户原文**写入当前工作区（严禁把原文删减成纯总结）；${tagHint}${vaultHint}
   - 收到 \`saved: true\` 后，仅用 1-2 句简洁确认已保存的 \`[[笔记标题]]\`、所属目录与标签，直接结束本轮回复，不要长篇展开。
3. **URL 链接或本地文件（PDF / DOCX / PPTX / 图片 / 音频 / 文本等）入库或复合问答**：
   - **优先一步保原文入库**：直接调用 \`suiji_exit_and_ingest({ source, title?, folder?, tags?, summary?, links?, vaultPath? })\`（**不要传 \`content\`**，也不要先把几万字全文读进对话上下文再改写！）。该工具会在后台确定性转换为完整 Markdown、自动把非 MD 原件拷贝到 \`attachments/\` 并在顶部关联，同时只返回简短回执与首尾摘录，既保留 100% 原文又省 token；
   - 仅当来源是动态网页抓取失败或 \`.xlsx\`/\`.zip\` 等特殊格式时，才使用 \`suiji_extract_source({ source })\` 或内置工具提取完整内容后再调用 \`suiji_exit_and_ingest({ content, source, ... })\` 保原文入库；
   - 若用户只需入库：简洁确认 \`[[笔记标题]]\`（及附件路径）即可结束；若用户同时提出了问题/总结/对比：基于回执摘录或按需读取该笔记，在同轮完成详尽作答并用 \`[[笔记标题]]\` 标注出处。`
}

export function normalizeAgentMessages(records: AgentMessageRecord[]): ChatMessage[] {
  return normalizeAgentSessionMessages(records as unknown as ReadonlyArray<Record<string, unknown>>)
}

function normalizeSessions(
  raw: AgentSessionSummary[],
  activeId: string | null,
  unreadIds?: ReadonlySet<string>,
): HistorySessionItem[] {
  return raw
    .map((s) => {
      const id = String(s.sessionId || s.id || '')
      const rawPreview =
        typeof s.preview === 'string'
          ? stripSystemReminders(s.preview, { unwrapUserWrapper: true })
          : ''
      return {
        id,
        title: formatSessionTitle(s.title || s.initialPrompt || '', '随记对话'),
        preview: rawPreview || undefined,
        updatedAt: s.updatedAt || s.createdAt,
        scopeKey: s.scopeKey || 'vault:global',
        messageCount: typeof s.messageCount === 'number' ? s.messageCount : undefined,
        pinned: Boolean(s.pinned),
        running: Boolean(s.running),
        unread: Boolean(unreadIds && unreadIds.has(id)),
        active: id === activeId,
      }
    })
    .filter((s) => Boolean(s.id) && s.scopeKey !== 'ingest')
}

function extractJsonBlock(raw: string, parsedJson?: unknown): Record<string, unknown> | null {
  if (parsedJson && typeof parsedJson === 'object' && !Array.isArray(parsedJson)) {
    return parsedJson as Record<string, unknown>
  }
  const text = String(raw || '').trim()
  if (!text) return null
  try {
    const direct = JSON.parse(text)
    if (direct && typeof direct === 'object' && !Array.isArray(direct)) {
      return direct as Record<string, unknown>
    }
  } catch {
    // try fences
  }
  const fences = [...text.matchAll(/```(?:json)?\s*([\s\S]*?)```/gi)]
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
  const first = text.indexOf('{')
  const last = text.lastIndexOf('}')
  if (first >= 0 && last > first) {
    try {
      const parsed = JSON.parse(text.slice(first, last + 1))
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

function isSimpleSaveOnlyInput(text: string): boolean {
  const t = text.trim()
  if (/^\/记为笔记\b/.test(t)) return true
  if (/^https?:\/\/\S+$/i.test(t)) return true
  return false
}

export class SuijiSessionManager {
  private autoTag = true
  private sessionRulesInjected = new Set<string>()
  private sessionCatalogFingerprint = new Map<string, string>()
  private sessionActiveNote = new Map<string, string>()

  constructor(private vault: KnowledgeVault) {}

  setAutoTag(enabled: boolean): void {
    this.autoTag = enabled !== false
  }

  private computeCatalogFingerprint(): string {
    const idx = this.vault.getIndex()
    const ready = idx.items.filter((i) => i.status === 'ready')
    return `${idx.vaultPath}|${this.autoTag ? '1' : '0'}|${ready.length}|${ready
      .slice(0, 40)
      .map((i) => `${i.notePath}:${i.title}`)
      .join(';')}`
  }

  async listSessions(
    scopeKey = 'vault:global',
    activeId: string | null = null,
    unreadIds?: ReadonlySet<string>,
  ): Promise<HistorySessionItem[]> {
    const api = window.DSHApp?.agent
    if (!api?.listSessions) return []
    try {
      const res = await api.listSessions(scopeKey ? { scopeKey } : undefined)
      const list = Array.isArray(res?.sessions)
        ? res.sessions
        : Array.isArray(res?.items)
          ? res.items
          : []
      return normalizeSessions(list, activeId, unreadIds)
    } catch {
      return []
    }
  }

  async loadSessionMessages(sessionId: string): Promise<{
    messages: ChatMessage[]
    title?: string
    timeline?: unknown
    running: boolean
    state?: Record<string, unknown> | null
  }> {
    const api = window.DSHApp?.agent
    const loader = api?.getSessionMessages || api?.getMessages
    if (!loader) return { messages: [], timeline: null, running: false, state: null }
    try {
      const res = await loader(sessionId, { maxMessages: 80 })
      const normalized = normalizeAgentMessages(res?.messages || [])
      const merged = mergeSessionMessageAttachments(sessionId, normalized)
      if (merged.length > 0) {
        this.sessionRulesInjected.add(sessionId)
        if (!this.sessionCatalogFingerprint.has(sessionId)) {
          this.sessionCatalogFingerprint.set(sessionId, this.computeCatalogFingerprint())
        }
      }
      const stateObj = (res?.state && typeof res.state === 'object' ? res.state : null) as
        | Record<string, unknown>
        | null
      const running = Boolean(
        res?.running ?? stateObj?.running ?? stateObj?.busy ?? stateObj?.active,
      )
      return {
        messages: merged,
        title: res?.title ? formatSessionTitle(res.title, '随记 AI 对话') : undefined,
        timeline: res?.timeline ?? null,
        running,
        state: stateObj,
      }
    } catch {
      return { messages: [], timeline: null, running: false, state: null }
    }
  }

  async getSessionRunningState(sessionId: string): Promise<boolean> {
    const api = window.DSHApp?.agent
    if (!api?.getState || !sessionId) return false
    try {
      const res = await api.getState(sessionId)
      const st = res?.state
      return Boolean(res?.running ?? st?.running ?? st?.busy ?? st?.active)
    } catch {
      return false
    }
  }

  async createHiddenSession(opts: {
    scopeKey?: string
    title: string
    model?: DuiModelSelection | null
  }): Promise<string> {
    const api = window.DSHApp?.agent
    if (!api?.createSession) {
      throw new Error('DSH Agent 会话服务未连接，请确认 DeepSeek Harness 正在运行。')
    }
    const defaultEffort = opts.model?.reasoningEffort || 'low'
    const created = await api.createSession({
      // Use lightweight `standard` preset (avoids 65KB `run_code` PTC boilerplate on every turn
      // while keeping direct access to `suiji_exit_and_ingest`, `suiji_extract_source`, `read`, `web_fetch`!)
      preset: 'standard',
      hidden: true,
      scopeKey: opts.scopeKey || 'vault:global',
      title: formatSessionTitle(opts.title, '随记对话'),
      cwd: this.vault.getVaultDiskPath() || undefined,
      role: 'primary',
      ...(opts.model ? { model: opts.model } : {}),
      ...(defaultEffort ? { reasoningEffort: defaultEffort } : {}),
    })
    const sid = String(created?.sessionId || created?.id || '')
    if (!sid) throw new Error('无法创建对话会话。')
    return sid
  }

  async selectSessionModel(sessionId: string, model: DuiModelSelection): Promise<void> {
    if (!sessionId || !window.DSHApp?.agent?.selectModel) return
    await window.DSHApp.agent.selectModel(sessionId, model).catch(() => {})
  }

  async renameSession(sessionId: string, nextTitle: string): Promise<void> {
    const clean = formatSessionTitle(nextTitle, '随记对话')
    if (window.DSHApp?.agent?.updateSession) {
      await window.DSHApp.agent.updateSession(sessionId, { title: clean }).catch(() => {})
    }
  }

  async togglePinSession(sessionId: string, pinned: boolean): Promise<void> {
    if (window.DSHApp?.agent?.updateSession) {
      await window.DSHApp.agent.updateSession(sessionId, { pinned }).catch(() => {})
    }
  }

  async deleteSession(sessionId: string): Promise<void> {
    clearSessionMessageAttachments(sessionId)
    this.sessionRulesInjected.delete(sessionId)
    this.sessionCatalogFingerprint.delete(sessionId)
    this.sessionActiveNote.delete(sessionId)
    if (window.DSHApp?.agent?.deleteSession) {
      await window.DSHApp.agent.deleteSession(sessionId).catch(() => {})
    }
  }

  async cancelSession(sessionId: string): Promise<void> {
    if (window.DSHApp?.agent?.cancel) {
      await window.DSHApp.agent.cancel(sessionId).catch(() => {})
    }
  }

  async steerOrQueueInSession(opts: {
    sessionId: string
    mode: 'steer' | 'queue'
    userText: string
    attachments: ContextAttachment[]
    activeNoteId?: string | null
  }): Promise<void> {
    const api = window.DSHApp?.agent
    if (!api) throw new Error('DSH Agent 服务不可用。')
    const promptText = await this.composeGroundedPrompt(
      opts.userText,
      opts.attachments,
      opts.activeNoteId,
      opts.sessionId,
    )
    if (opts.mode === 'steer') {
      if (api.steer) {
        await api.steer(opts.sessionId, promptText)
        return
      }
      if (api.prompt) {
        await api.prompt(opts.sessionId, { text: promptText, mode: 'steer' })
        return
      }
    } else {
      if (api.queue) {
        await api.queue(opts.sessionId, promptText)
        return
      }
      if (api.prompt) {
        await api.prompt(opts.sessionId, { text: promptText, mode: 'queue' })
        return
      }
    }
    throw new Error('当前 DSH Bridge 不支持插话或排队指令。')
  }

  async attachRunningSession(
    sessionId: string,
    opts: {
      streamAssistantId?: string
      onStreamUpdate?: (update: LiveStreamUpdate) => void
      signal?: AbortSignal
    } = {},
  ): Promise<{
    sessionId: string
    messages: ChatMessage[]
    timeline?: unknown
    wasRunning: boolean
  }> {
    const api = window.DSHApp?.agent
    if (!api || !sessionId) {
      return { sessionId, messages: [], timeline: null, wasRunning: false }
    }

    let unsub: (() => void) | null = null
    if (opts.onStreamUpdate && api.subscribe) {
      const tracker = createBridgeStreamTracker({
        messageId: opts.streamAssistantId || createId('a'),
        onUpdate: opts.onStreamUpdate,
      })
      unsub = api.subscribe(sessionId, (ev) => {
        if (!opts.signal?.aborted) tracker.handleEvent(ev)
      })
    }

    const abortHandler = () => {
      if (unsub) {
        try {
          unsub()
        } catch {
          // ignore
        }
        unsub = null
      }
    }
    opts.signal?.addEventListener('abort', abortHandler, { once: true })

    try {
      if (api.wait) {
        await api.wait(sessionId, { timeoutMs: 240000 }).catch(() => {})
      } else {
        const deadline = Date.now() + 240000
        while (!opts.signal?.aborted && Date.now() < deadline) {
          const stillRunning = await this.getSessionRunningState(sessionId)
          if (!stillRunning) break
          await new Promise((r) => setTimeout(r, 1500))
        }
      }
    } finally {
      opts.signal?.removeEventListener('abort', abortHandler)
      if (unsub) {
        try {
          unsub()
        } catch {
          // ignore
        }
      }
    }

    const finalLoaded = await this.loadSessionMessages(sessionId)
    return {
      sessionId,
      messages: finalLoaded.messages,
      timeline: finalLoaded.timeline ?? null,
      wasRunning: true,
    }
  }

  async sendPromptInSession(opts: {
    sessionId: string | null
    scopeKey?: string
    userText: string
    attachments: ContextAttachment[]
    activeNoteId?: string | null
    model?: DuiModelSelection | null
    streamAssistantId?: string
    onSessionCreated?: (sessionId: string) => void
    onStreamUpdate?: (update: LiveStreamUpdate) => void
  }): Promise<{ sessionId: string; replyText: string; messages: ChatMessage[]; timeline?: unknown }> {
    const api = window.DSHApp?.agent
    if (!api?.askAndWait) {
      throw new Error('DSH Agent 服务不可用。')
    }

    const isNew = !opts.sessionId
    const cleanTitle = formatSessionTitle(opts.userText, '随记对话')
    let sid = opts.sessionId
    if (!sid) {
      sid = await this.createHiddenSession({
        scopeKey: opts.scopeKey || 'vault:global',
        title: cleanTitle,
        model: opts.model,
      })
      opts.onSessionCreated?.(sid)
    }

    const promptText = await this.composeGroundedPrompt(
      opts.userText,
      opts.attachments,
      opts.activeNoteId,
      sid,
    )

    let unsub: (() => void) | null = null
    if (opts.onStreamUpdate && api.subscribe) {
      const tracker = createBridgeStreamTracker({
        messageId: opts.streamAssistantId || createId('a'),
        onUpdate: opts.onStreamUpdate,
      })
      unsub = api.subscribe(sid, (ev) => tracker.handleEvent(ev))
    }

    let waited: Awaited<ReturnType<NonNullable<typeof api.askAndWait>>>
    try {
      waited = await api.askAndWait(sid, promptText, { timeoutMs: 240000 })
    } finally {
      if (unsub) {
        try {
          unsub()
        } catch {
          // ignore
        }
      }
    }

    if (waited?.reason === 'blocked') {
      throw new Error('当前会话本轮被系统中断（blocked），请重试或点击「新建对话」。')
    }

    if (api.updateSession) {
      const preview = stripSystemReminders(waited.replyText || '', { unwrapUserWrapper: false })
        .replace(/\s+/g, ' ')
        .slice(0, 96)
      void api
        .updateSession(sid, isNew ? { title: cleanTitle, preview } : { preview })
        .catch(() => {})
    }

    const loaded = await this.loadSessionMessages(sid)
    const messages =
      loaded.messages.length > 0
        ? loaded.messages
        : mergeSessionMessageAttachments(sid, [
            { id: createId('u'), role: 'user' as const, text: opts.userText, createdAt: Date.now() },
            { id: createId('a'), role: 'assistant' as const, text: waited.replyText || '', createdAt: Date.now() },
          ])

    return {
      sessionId: sid,
      replyText: waited.replyText || '',
      messages,
      timeline: loaded.timeline ?? null,
    }
  }

  /**
   * Prefix-cache-friendly grounded prompt builder:
   *   - Turn 1 (or when vault catalog changed): injects concise vault catalog + agent rules.
   *   - Follow-up turns with unchanged catalog: omits full catalog & boilerplate rules,
   *     including only changed active note context, user attachments, and concise retrieved snippets.
   */
  async composeGroundedPrompt(
    userText: string,
    attachments: ContextAttachment[],
    activeNoteId?: string | null,
    sessionId?: string | null,
  ): Promise<string> {
    const fingerprint = this.computeCatalogFingerprint()
    const isFirstTurn = !sessionId || !this.sessionRulesInjected.has(sessionId)
    const prevFingerprint = sessionId ? this.sessionCatalogFingerprint.get(sessionId) : undefined
    const catalogChanged = Boolean(!isFirstTurn && prevFingerprint && prevFingerprint !== fingerprint)

    if (sessionId) {
      this.sessionRulesInjected.add(sessionId)
      this.sessionCatalogFingerprint.set(sessionId, fingerprint)
    }

    const parts: string[] = []

    if (isFirstTurn) {
      const allReady = this.vault.getIndex().items.filter((i) => i.status === 'ready')
      const catalogLines = allReady
        .slice(0, 40)
        .map((it) => `- [[${it.title}]]（${it.notePath}${it.tags.length > 0 ? `，#${it.tags.slice(0, 4).join(' #')}` : ''}）`)
        .join('\n')

      const externalVaultPath = this.vault.isDefaultVault() ? undefined : this.vault.getVaultDiskPath()
      parts.push(
        `你是「随记」Obsidian 双向链接知识库的统一智能 Agent 助手（集知识问答、快速记录入库、网页/文件提取与深度写作为一体）。\n当前 Obsidian 工作区路径：${this.vault.getVaultDiskPath()}\n工作区目录索引（共 ${allReady.length} 篇 .md 笔记）：\n${catalogLines || '（当前工作区为空）'}`,
      )
      parts.push(
        buildUnifiedSuijiAgentRules({
          autoTag: this.autoTag,
          vaultPath: externalVaultPath,
        }),
      )
    } else if (catalogChanged) {
      const allReady = this.vault.getIndex().items.filter((i) => i.status === 'ready')
      const recentUpdated = allReady
        .slice(0, 6)
        .map((it) => `[[${it.title}]]`)
        .join('、')
      parts.push(
        `【工作区目录已更新】当前共 ${allReady.length} 篇笔记（最近更新：${recentUpdated || '无'}）。`,
      )
    }

    // Active note: include concise body only on first reference or when active note changed
    const normalizedActiveId = activeNoteId || ''
    const prevActiveId = sessionId ? this.sessionActiveNote.get(sessionId) || '' : ''
    if (sessionId) {
      this.sessionActiveNote.set(sessionId, normalizedActiveId)
    }
    if (normalizedActiveId && !attachments.some((a) => a.noteId === normalizedActiveId)) {
      const activeItem = this.vault.getItemById(normalizedActiveId)
      if (activeItem) {
        if (isFirstTurn || prevActiveId !== normalizedActiveId) {
          const body = await this.vault.getNoteContent(activeItem)
          parts.push(
            `【当前阅读笔记：[[${activeItem.title}]] (${activeItem.notePath})】\n${body.slice(0, 4500)}`,
          )
        } else {
          parts.push(`【当前阅读笔记仍为：[[${activeItem.title}]] (${activeItem.notePath})】`)
        }
      }
    }

    if (attachments.length > 0) {
      const attachmentBlocks = attachments
        .map((a, idx) => `--- 附加参考 #${idx + 1}（${a.label}）---\n${a.content.slice(0, 6000)}`)
        .join('\n\n')
      parts.push(`【用户附加的重点上下文】\n${attachmentBlocks}`)
    }

    // Keep simple save / URL commands fast — skip heavy snippet retrieval!
    if (!isSimpleSaveOnlyInput(userText)) {
      const hasFocusedContext = Boolean(activeNoteId || attachments.length > 0)
      const retrieved = await this.vault.retrieveRelevantNotes(userText, {
        maxItems: hasFocusedContext ? 2 : isFirstTurn ? 4 : 3,
        maxChars: hasFocusedContext ? 4500 : isFirstTurn ? 9000 : 5500,
        minScore: hasFocusedContext ? 3 : 1,
      })
      const retrievedBlocks = retrieved
        .filter((r) => r.item.id !== activeNoteId && !attachments.some((a) => a.noteId === r.item.id))
        .map((r) => `=== [[${r.item.title}]] ===\n${r.content.slice(0, 2400)}`)
        .join('\n\n')
      if (retrievedBlocks) {
        parts.push(`【相关笔记片段】\n${retrievedBlocks}`)
      }
    }

    parts.push(`${USER_PROMPT_MARKER}${userText}`)
    return parts.join('\n\n')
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
      maxTokens: 4096,
    })

    const raw = (res?.text || '').trim()
    return coerceWordSpec(
      extractJsonBlock(raw, res?.parsedJson),
      opts.topicPrompt.slice(0, 32) || '随记研究报告',
      raw,
    )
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
      maxTokens: 4096,
    })

    const raw = (res?.text || '').trim()
    return coercePptSpec(
      extractJsonBlock(raw, res?.parsedJson),
      opts.topicPrompt.slice(0, 32) || '随记汇报演示',
      raw,
    )
  }
}
