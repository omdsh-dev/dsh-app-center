import { resolveSpeakerName } from './exporters'
import { searchAllTranscripts } from './storage'
import {
  formatTimeMs,
  parseTimestampToMs,
  SUMMARY_TEMPLATES,
  type ActionItem,
  type AudioNoteRecord,
  type NoteSummaryDoc,
  type QaTurn,
  type SummaryChapter,
  type SummaryTemplateId,
} from './types'

function extractJsonObject(raw: string): Record<string, unknown> | null {
  const trimmed = String(raw || '').trim()
  if (!trimmed) return null
  try {
    const direct = JSON.parse(trimmed)
    if (direct && typeof direct === 'object' && !Array.isArray(direct)) {
      return direct as Record<string, unknown>
    }
  } catch {
    // try fenced or substring
  }
  const fence = /```(?:json)?\s*([\s\S]*?)```/i.exec(trimmed)
  if (fence?.[1]) {
    try {
      const parsed = JSON.parse(fence[1].trim())
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>
      }
    } catch {
      // continue
    }
  }
  const first = trimmed.indexOf('{')
  const last = trimmed.lastIndexOf('}')
  if (first >= 0 && last > first) {
    try {
      const parsed = JSON.parse(trimmed.slice(first, last + 1))
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>
      }
    } catch {
      // ignore
    }
  }
  return null
}

export function buildTranscriptTextForLlm(
  record: AudioNoteRecord,
  opts?: { preferRefined?: boolean; maxChars?: number },
): string {
  const preferRefined = opts?.preferRefined === true
  const maxChars = opts?.maxChars ?? 36_000
  const lines = record.segments
    .map((seg) => {
      const txt = (preferRefined ? seg.refinedText || seg.rawText : seg.rawText).trim()
      if (!txt) return ''
      const spk = resolveSpeakerName(record, seg)
      const star = seg.starred ? ' [重点]' : ''
      return `[${formatTimeMs(seg.startMs)}] ${spk}${star}: ${txt}`
    })
    .filter(Boolean)

  const joined = lines.join('\n')
  if (joined.length <= maxChars) return joined
  const headLen = Math.floor(maxChars * 0.62)
  const tailLen = Math.floor(maxChars * 0.34)
  return (
    joined.slice(0, headLen) +
    '\n\n...（中间内容已省略，如需查证具体细节可按关键词检索）...\n\n' +
    joined.slice(-tailLen)
  )
}

/**
 * Token-guarded auto title & tags generator (<= 3,000 chars input, maxTokens: 300).
 */
export async function generateAutoTitleAndTags(
  record: AudioNoteRecord,
): Promise<{ title?: string; tags?: string[] }> {
  const bridge = window.DSHApp
  if (!bridge || record.segments.length === 0) return {}
  const sample = buildTranscriptTextForLlm(record, { maxChars: 2800 })
  if (sample.trim().length < 24) return {}

  const res = await bridge.llm.complete({
    role: 'auxiliary',
    maxTokens: 300,
    temperature: 0.2,
    system:
      '你是精炼的听记整理助手。请根据提供的录音逐字稿首尾节选，生成一个简洁准确的中文标题（8~22字，不带书名号或引号）和 2~4 个简短主题标签（不带 #）。只输出严格 JSON：{"title":"...","tags":["..."]}',
    prompt: sample,
    responseFormat: { type: 'json_object' },
  })
  const parsed = (res.parsedJson as Record<string, unknown> | undefined) ?? extractJsonObject(res.text)
  if (!parsed) return {}
  const title = typeof parsed.title === 'string' && parsed.title.trim() ? parsed.title.trim() : undefined
  const tags = Array.isArray(parsed.tags)
    ? parsed.tags
        .filter((t): t is string => typeof t === 'string' && t.trim().length > 0)
        .map((t) => t.trim().replace(/^#/, ''))
        .slice(0, 5)
    : undefined
  return { title, tags }
}

const TEMPLATE_GUIDANCE: Record<SummaryTemplateId, string> = {
  general:
    '按「智能通用要点」整理：提炼核心结论、清晰章节时间轴（每章标注准确起止时间 [MM:SS]）、关键要点、精彩原话以及如有明确后续动作则提取待办事项。',
  meeting:
    '按「会议纪要与待办」整理：突出会议核心结论与决策、各议题章节时间轴、分歧与风险点，以及完整的 Action Items 待办清单（尽可能识别负责人与截止时间）。',
  podcast:
    '按「播客与视频笔记」整理：突出嘉宾/主讲的核心洞察与反常识观点、按话题切分的章节时间轴、值得收藏的高信息密度金句，以及延伸启发。',
  lecture:
    '按「课程讲义与考点」整理：梳理知识结构大纲、核心概念与原理要点、按讲解节奏划分的章节时间轴、重点例题/案例以及课后复习行动项。',
  interview:
    '按「访谈与调研整理」整理：总结受访者背景与核心诉求、按问题脉络划分的章节时间轴、高价值用户原话佐证以及产品/研究后续跟进项。',
}

export async function generateStructuredSummary(
  record: AudioNoteRecord,
  template: SummaryTemplateId,
  glossary?: string,
): Promise<NoteSummaryDoc> {
  const bridge = window.DSHApp
  if (!bridge) throw new Error('DSHApp Bridge 不可用')
  const transcript = buildTranscriptTextForLlm(record, { preferRefined: true, maxChars: 34_000 })
  if (!transcript.trim()) {
    throw new Error('当前记录还没有转写文本，无法生成要点纪要。')
  }

  const bookmarkHint =
    record.bookmarks.length > 0
      ? `\n\n用户手动标记的重点时间点（请优先覆盖）：\n${record.bookmarks
          .map((b) => `- [${formatTimeMs(b.timeMs)}] ${b.label}`)
          .join('\n')}`
      : ''

  const glossaryHint = glossary?.trim() ? `\n专有名词术语词表（请优先使用准确拼写）：${glossary.trim()}` : ''

  const systemPrompt = [
    '你是专业的高信息密度语音笔记与纪要分析专家。',
    TEMPLATE_GUIDANCE[template] || TEMPLATE_GUIDANCE.general,
    '所有时间戳必须真实来自逐字稿中出现的 [MM:SS] 或 [HH:MM:SS]，严禁编造时间或事实。',
    glossaryHint,
    '必须只输出合法 JSON 对象，结构如下：',
    '{',
    '  "overview": "2~4句高密度核心概览",',
    '  "keyPoints": ["要点1（精炼完整）", "要点2"],',
    '  "chapters": [{"time": "00:00", "title": "章节标题", "summary": "该段核心内容"}],',
    '  "quotes": [{"time": "01:23", "speaker": "说话人", "text": "高价值原话"}],',
    '  "actionItems": [{"text": "具体可执行待办", "owner": "负责人(可选)", "due": "截止时间(可选)", "time": "05:12"}]',
    '}',
  ]
    .filter(Boolean)
    .join('\n')

  const res = await bridge.llm.complete({
    role: 'primary',
    maxTokens: 2200,
    temperature: 0.25,
    system: systemPrompt,
    prompt: `听记标题：${record.title}\n总时长：${formatTimeMs(record.durationMs)}${bookmarkHint}\n\n逐字稿：\n${transcript}`,
    responseFormat: { type: 'json_object' },
  })

  const parsed = (res.parsedJson as Record<string, unknown> | undefined) ?? extractJsonObject(res.text)
  if (!parsed) {
    return {
      template,
      generatedAt: new Date().toISOString(),
      overview: res.text.trim().slice(0, 800),
      keyPoints: [],
      chapters: [],
      quotes: [],
      actionItems: [],
      markdown: res.text.trim(),
    }
  }

  const overview = typeof parsed.overview === 'string' ? parsed.overview.trim() : ''
  const keyPoints = Array.isArray(parsed.keyPoints)
    ? parsed.keyPoints.filter((x): x is string => typeof x === 'string' && x.trim().length > 0).map((x) => x.trim())
    : []

  const chapters: SummaryChapter[] = Array.isArray(parsed.chapters)
    ? parsed.chapters
        .map((c) => {
          if (!c || typeof c !== 'object') return null
          const rec = c as Record<string, unknown>
          const title = typeof rec.title === 'string' ? rec.title.trim() : ''
          const summary = typeof rec.summary === 'string' ? rec.summary.trim() : ''
          if (!title && !summary) return null
          const parsedMs =
            typeof rec.startMs === 'number'
              ? rec.startMs
              : typeof rec.time === 'string'
                ? parseTimestampToMs(rec.time) ?? 0
                : 0
          return { startMs: Math.max(0, parsedMs), title: title || '主题段落', summary }
        })
        .filter((x): x is SummaryChapter => Boolean(x))
    : []

  const quotes = Array.isArray(parsed.quotes)
    ? parsed.quotes
        .map((q) => {
          if (!q || typeof q !== 'object') return null
          const rec = q as Record<string, unknown>
          const text = typeof rec.text === 'string' ? rec.text.trim() : ''
          if (!text) return null
          const timeMs =
            typeof rec.timeMs === 'number'
              ? rec.timeMs
              : typeof rec.time === 'string'
                ? parseTimestampToMs(rec.time) ?? undefined
                : undefined
          const speaker = typeof rec.speaker === 'string' && rec.speaker.trim() ? rec.speaker.trim() : undefined
          return { text, ...(timeMs !== undefined ? { timeMs } : {}), ...(speaker ? { speaker } : {}) }
        })
        .filter((x): x is { text: string; timeMs?: number; speaker?: string } => Boolean(x))
    : []

  const actionItems: ActionItem[] = Array.isArray(parsed.actionItems)
    ? parsed.actionItems
        .map((a, idx) => {
          if (!a || typeof a !== 'object') return null
          const rec = a as Record<string, unknown>
          const text = typeof rec.text === 'string' ? rec.text.trim() : ''
          if (!text) return null
          const timeMs =
            typeof rec.timeMs === 'number'
              ? rec.timeMs
              : typeof rec.time === 'string'
                ? parseTimestampToMs(rec.time) ?? undefined
                : undefined
          return {
            id: `act-${Date.now()}-${idx}`,
            text,
            ...(typeof rec.owner === 'string' && rec.owner.trim() ? { owner: rec.owner.trim() } : {}),
            ...(typeof rec.due === 'string' && rec.due.trim() ? { due: rec.due.trim() } : {}),
            done: false,
            ...(timeMs !== undefined ? { timeMs } : {}),
          }
        })
        .filter((x): x is ActionItem => Boolean(x))
    : []

  return {
    template,
    generatedAt: new Date().toISOString(),
    overview,
    keyPoints,
    chapters,
    quotes,
    actionItems,
  }
}

/**
 * Generates polished readable transcript (`refinedText`) per segment in batches
 * while preserving 100% verbatim `rawText` untouched.
 */
export async function refineTranscriptSegments(
  record: AudioNoteRecord,
  glossary?: string,
  onProgress?: (done: number, total: number) => void,
  opts?: { force?: boolean; signal?: AbortSignal },
): Promise<Map<string, string>> {
  const bridge = window.DSHApp
  if (!bridge) throw new Error('DSHApp Bridge 不可用')
  const validSegs = record.segments.filter(
    (s) => s.rawText.trim().length > 0 && (opts?.force || !s.refinedText?.trim()),
  )
  const refinedMap = new Map<string, string>()
  if (validSegs.length === 0) return refinedMap

  const BATCH_SIZE = 18
  const batches: Array<typeof validSegs> = []
  for (let i = 0; i < validSegs.length; i += BATCH_SIZE) {
    batches.push(validSegs.slice(i, i + BATCH_SIZE))
  }

  const glossaryHint = glossary?.trim() ? `\n优先校正专有名词词表：${glossary.trim()}` : ''
  let doneCount = 0

  for (const batch of batches) {
    if (opts?.signal?.aborted) break
    const payload = batch.map((s) => ({
      id: s.id,
      speaker: resolveSpeakerName(record, s),
      text: s.rawText,
    }))
    const res = await bridge.llm.complete({
      role: 'auxiliary',
      maxTokens: 2400,
      temperature: 0.15,
      system:
        '你是逐字稿精修编辑。请在不改变原意、不删减事实信息、不合并删去 id 的前提下，去除口水词（嗯/啊/那个/就是说等重复卡顿）、修正明显语音识别同音错字并补全自然标点。' +
        glossaryHint +
        '\n严格输出 JSON：{"items":[{"id":"...","text":"精修后文本"}]}',
      prompt: JSON.stringify(payload),
      responseFormat: { type: 'json_object' },
      ...(opts?.signal ? { signal: opts.signal } : {}),
    })
    if (opts?.signal?.aborted) break
    const parsed = (res.parsedJson as Record<string, unknown> | undefined) ?? extractJsonObject(res.text)
    const items = Array.isArray(parsed?.items) ? parsed.items : []
    for (const item of items) {
      if (!item || typeof item !== 'object') continue
      const rec = item as Record<string, unknown>
      if (typeof rec.id === 'string' && typeof rec.text === 'string' && rec.text.trim()) {
        refinedMap.set(rec.id, rec.text.trim())
      }
    }
    doneCount += batch.length
    onProgress?.(doneCount, validSegs.length)
  }

  return refinedMap
}

/**
 * Converts single-bracket `[MM:SS]` or `[HH:MM:SS]` timestamps into MarkdownRich's
 * native clickable `[[MM:SS]]` citation pills (preserving already-double-bracketed tokens).
 */
export function normalizeTimestampCitations(text: string): string {
  return String(text || '').replace(
    /(?<!\[)\[(\d{1,2}:\d{2}(?::\d{2})?)\](?!\])/g,
    '[[$1]]',
  )
}

const GLOBAL_QUERY_STOP_RE =
  /请|帮我|帮忙|一下|一下子|什么|哪些|关于|里面|提到|刚才|录音|听记|音频|总结|概括|如何|为什么|怎么|有没有|是否|以及|还有|可以|需要|告诉我|列出|整理|所有|全部|历史|相关|内容|问题|的|了|吗|呢|啊|吧|和|与|在|是|有|中/g

/**
 * Extracts crisp search terms from natural-language Chinese or English questions
 * so SQLite LIKE/FTS5 search hits relevant transcript segments even without spaces.
 */
export function extractGlobalSearchKeywords(question: string): string[] {
  const cleaned = String(question || '')
    .replace(/[？?！!。，,、""''()（）《》【】\[\]\s]+/g, ' ')
    .trim()
  if (!cleaned) return []
  const stripped = cleaned.replace(GLOBAL_QUERY_STOP_RE, ' ').replace(/\s+/g, ' ').trim()
  const rawParts = (stripped || cleaned).split(' ').filter((w) => w.length >= 2)
  const out: string[] = []
  const push = (tok: string) => {
    const t = tok.trim()
    if (t.length >= 2 && !out.includes(t) && out.length < 4) out.push(t)
  }
  for (const part of rawParts) {
    if (part.length <= 6) {
      push(part)
    } else {
      const ascii = part.match(/[a-zA-Z0-9_-]{2,}/g) || []
      for (const a of ascii) push(a)
      const cjk = part.match(/[\u4e00-\u9fff]{2,}/g) || []
      for (const run of cjk) {
        if (run.length <= 4) push(run)
        else {
          push(run.slice(0, 3))
          push(run.slice(-3))
        }
      }
    }
    if (out.length >= 4) break
  }
  return out
}

export async function askTranscriptQuestionStream(opts: {
  record: AudioNoteRecord | null
  question: string
  scope: 'current' | 'global'
  quotedSnippets?: Array<{ label: string; preview?: string }>
  history: QaTurn[]
  model?: { provider: string; model: string; reasoningEffort?: string } | null
  signal?: AbortSignal
  onDelta: (fullText: string) => void
  onReasoningDelta?: (fullReasoning: string) => void
}): Promise<string> {
  const bridge = window.DSHApp
  if (!bridge) throw new Error('DSHApp Bridge 不可用')

  let contextBlock = ''
  const isGlobal = opts.scope === 'global' || !opts.record
  if (isGlobal) {
    const keywords = extractGlobalSearchKeywords(opts.question)

    const seen = new Map<string, { title: string; date: string; summary: string; snippets: string[] }>()
    const absorb = (hits: Awaited<ReturnType<typeof searchAllTranscripts>>['records']) => {
      for (const hit of hits) {
        const cur = seen.get(hit.id) ?? {
          title: hit.title,
          date: hit.createdAt.slice(0, 10),
          summary: hit.summary,
          snippets: [],
        }
        for (const m of hit.matches) {
          const line = `[${formatTimeMs(m.startMs)}] ${m.speaker}: ${m.snippet}`
          if (!cur.snippets.includes(line) && cur.snippets.length < 6) {
            cur.snippets.push(line)
          }
        }
        seen.set(hit.id, cur)
      }
    }

    const primaryQuery = keywords[0] || opts.question.trim()
    const primary = await searchAllTranscripts(primaryQuery, { limit: 12 })
    absorb(primary.records)

    // Run up to 2 fallback keyword searches in parallel if primary search had sparse hits
    if (seen.size < 3 && keywords.length > 1) {
      const extraQueries = keywords.slice(1, 3)
      if (extraQueries.length > 0) {
        const extras = await Promise.all(
          extraQueries.map((kw) => searchAllTranscripts(kw, { limit: 8 })),
        )
        for (const res of extras) absorb(res.records)
      }
    }

    if (seen.size === 0) {
      const recent = await searchAllTranscripts('', { limit: 8 })
      absorb(recent.records)
    }
    contextBlock = Array.from(seen.values())
      .slice(0, 8)
      .map((item) => {
        const lines = [`### 听记：《${item.title}》（${item.date}）`]
        if (item.summary) lines.push(`概要：${item.summary}`)
        if (item.snippets.length > 0) lines.push('相关原文片段：\n' + item.snippets.join('\n'))
        return lines.join('\n')
      })
      .join('\n\n')
      .slice(0, 18_000)
  } else {
    contextBlock =
      `【听记标题】${opts.record!.title}\n【总时长】${formatTimeMs(opts.record!.durationMs)}\n\n` +
      `【带时间戳逐字稿】\n${buildTranscriptTextForLlm(opts.record!, { preferRefined: true, maxChars: 28_000 })}`
  }

  // Prefix-cache-friendly system prompts:
  // - Current recording: stable transcript stays in `system` across follow-up turns (high Prefix Cache hit).
  // - Global multi-recording: keep `system` completely static and inject per-turn retrieved excerpts into
  //   the current user turn so multi-turn follow-ups NEVER bust the Prefix Cache!
  const systemPrompt = isGlobal
    ? '你是「听记」跨录音知识助手。请严格基于每次提问附带的检索历史录音片段与摘要回答用户问题。引用依据时请用 `[[录音标题]]` 和 `[[MM:SS]]` 标注来源，前端会自动渲染为可点击跳转标签；如果历史录音中没有提及，请如实说明。回答清晰、结构化、简洁。'
    : `你是「听记」AI 助手。请严格基于下方带时间戳的听记逐字稿回答用户问题。每当引用具体发言或事实时，务必使用 \`[[MM:SS]]\` 格式标注时间戳（例如 \`[[04:18]]\`），前端会自动渲染为可点击跳播标签。如果录音中未提及，请直接说明。\n\n${contextBlock}`

  const recentTurns = opts.history.slice(-10).map((t) => ({
    role: t.role as 'user' | 'assistant',
    content: t.content,
  }))

  const quotePrefix =
    opts.quotedSnippets && opts.quotedSnippets.length > 0
      ? opts.quotedSnippets
          .map((q) => `> 引用 ${q.label}：\n> ${q.preview || q.label}`)
          .join('\n\n') + '\n\n'
      : ''

  const currentUserContent = isGlobal && contextBlock
    ? `【本次检索到的历史录音片段】\n${contextBlock}\n\n${quotePrefix}【用户问题】\n${opts.question}`
    : `${quotePrefix}${opts.question}`

  let acc = ''
  let reasoningAcc = ''
  const defaultEffort = opts.model?.reasoningEffort || 'low'
  const res = await bridge.llm.stream(
    {
      role: 'primary',
      ...(opts.model ? { model: opts.model } : {}),
      ...(defaultEffort ? { reasoningEffort: defaultEffort } : {}),
      maxTokens: 2000,
      temperature: 0.3,
      system: systemPrompt,
      messages: [
        ...recentTurns,
        { role: 'user', content: currentUserContent },
      ],
      ...(opts.signal ? { signal: opts.signal } : {}),
    },
    (chunk) => {
      if (opts.signal?.aborted) return
      if (chunk.type === 'text-delta' && typeof chunk.text === 'string') {
        acc += chunk.text
        opts.onDelta(normalizeTimestampCitations(acc))
      } else if (chunk.type === 'reasoning-delta' && typeof chunk.text === 'string') {
        reasoningAcc += chunk.text
        opts.onReasoningDelta?.(reasoningAcc)
      }
    },
  )

  return normalizeTimestampCitations(acc || res.text || '')
}

export function getTemplateLabel(id: SummaryTemplateId): string {
  return SUMMARY_TEMPLATES.find((t) => t.id === id)?.label || '智能通用要点'
}
