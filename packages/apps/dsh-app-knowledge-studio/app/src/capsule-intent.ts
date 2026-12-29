/**
 * All-in-One Floating Capsule Auto-Intent Classifier.
 * Uses pure stateless `DSHApp.llm.complete({ role: 'auxiliary', json: true })` (ZERO DSH sessions!)
 * to distinguish between:
 *   - `note`: recording / transcribing an idea, meeting memo, snippet, or link -> shows preview + [[links]] & asks confirmation
 *   - `qa`:   asking a question / searching the vault / drafting a report -> expands Q&A via hidden-tag session
 */
import type { CapsuleIntentResult } from './types'
import {
  METADATA_MAX_OUTPUT_TOKENS,
  METADATA_SAMPLE_MAX_CHARS,
  sampleTextForMetadata,
} from './ingest'

const QUESTION_PATTERNS = [
  /[?？]\s*$/,
  /^(什么|怎么|如何|为什么|哪些|哪个|能否|可以帮我|帮我|请帮我|查一下|搜一下|对比|总结|分析|写一份|生成)/,
  /^(what|how|why|which|where|when|who|can you|please |compare|summarize|search|find)\b/i,
]

export function fallbackClassifyIntent(
  rawInput: string,
  existingTitles: string[] = [],
): CapsuleIntentResult {
  const trimmed = rawInput.trim()
  const isQuestion = QUESTION_PATTERNS.some((re) => re.test(trimmed))

  if (isQuestion) {
    return {
      intent: 'qa',
      rawInput: trimmed,
      refinedQuestion: trimmed,
    }
  }

  const firstLine = trimmed.split('\n')[0].replace(/^#+\s*/, '').trim()
  const title = firstLine.length > 28 ? firstLine.slice(0, 28) + '…' : firstLine || '随手记'
  const lower = trimmed.toLowerCase()
  const suggestedLinks = existingTitles
    .filter((t) => {
      const k = t.trim().toLowerCase()
      return k.length >= 2 && lower.includes(k)
    })
    .slice(0, 4)

  return {
    intent: 'note',
    rawInput: trimmed,
    title,
    topic: '未分类',
    tags: ['随手记'],
    summary: trimmed.slice(0, 80),
    cleanedMarkdown: trimmed,
    suggestedLinks,
  }
}

export function parseCapsuleIntentJson(
  rawReply: string,
  rawInput: string,
  existingTitles: string[] = [],
  opts?: { parsedJson?: unknown; autoTag?: boolean },
): CapsuleIntentResult {
  const autoTag = opts?.autoTag !== false
  const text = String(rawReply || '').trim()
  let parsed: Record<string, unknown> | null =
    opts?.parsedJson && typeof opts.parsedJson === 'object' && !Array.isArray(opts.parsedJson)
      ? (opts.parsedJson as Record<string, unknown>)
      : null

  if (!parsed) {
    const fence = /```(?:json)?\s*([\s\S]*?)```/i.exec(text)
    const candidates = [fence ? fence[1].trim() : '', text]
    const braceStart = text.indexOf('{')
    const braceEnd = text.lastIndexOf('}')
    if (braceStart >= 0 && braceEnd > braceStart) {
      candidates.push(text.slice(braceStart, braceEnd + 1))
    }

    for (const cand of candidates) {
      if (!cand) continue
      try {
        const obj = JSON.parse(cand)
        if (obj && typeof obj === 'object' && !Array.isArray(obj)) {
          parsed = obj as Record<string, unknown>
          break
        }
      } catch {
        // try next candidate
      }
    }
  }

  if (!parsed) {
    return fallbackClassifyIntent(rawInput, existingTitles)
  }

  const intentRaw = String(parsed.intent || '').toLowerCase()
  if (intentRaw === 'qa' || intentRaw === 'question' || intentRaw === 'search') {
    return {
      intent: 'qa',
      rawInput: rawInput.trim(),
      refinedQuestion:
        typeof parsed.refinedQuestion === 'string' && parsed.refinedQuestion.trim()
          ? parsed.refinedQuestion.trim()
          : rawInput.trim(),
    }
  }

  const fallback = fallbackClassifyIntent(rawInput, existingTitles)
  const toStrList = (v: unknown): string[] =>
    Array.isArray(v)
      ? v.map((x) => String(x).trim().replace(/^\[\[|\]\]$/g, '')).filter(Boolean).slice(0, 6)
      : []

  return {
    intent: 'note',
    rawInput: rawInput.trim(),
    title: typeof parsed.title === 'string' && parsed.title.trim() ? parsed.title.trim() : fallback.title,
    topic: typeof parsed.topic === 'string' && parsed.topic.trim() ? parsed.topic.trim() : fallback.topic,
    tags: autoTag ? (toStrList(parsed.tags).length > 0 ? toStrList(parsed.tags) : fallback.tags) : [],
    summary: typeof parsed.summary === 'string' && parsed.summary.trim() ? parsed.summary.trim() : fallback.summary,
    cleanedMarkdown:
      typeof parsed.cleanedMarkdown === 'string' && parsed.cleanedMarkdown.trim()
        ? parsed.cleanedMarkdown.trim()
        : fallback.cleanedMarkdown,
    suggestedLinks: autoTag ? toStrList(parsed.suggestedLinks) : [],
  }
}

export async function classifyCapsuleIntent(
  rawInput: string,
  existingTitles: string[],
  existingTopics: string[],
  opts?: { autoTag?: boolean },
): Promise<CapsuleIntentResult> {
  const trimmed = rawInput.trim()
  if (!trimmed) {
    return { intent: 'note', rawInput: '' }
  }

  const llm = window.DSHApp?.llm
  if (!llm?.complete) {
    return fallbackClassifyIntent(trimmed, existingTitles)
  }

  const titleSample = existingTitles.slice(0, 40).join('、') || '（暂无已有笔记）'
  const topicSample = existingTopics.slice(0, 12).join('、') || '未分类、产品方案、行业研究、技术文档'

  const system = `你是「随记」桌面悬浮胶囊的轻量意图分流器。
根据用户输入的首尾节选，判断其真实意图是：
1. "note"（记录 / 转录）：想法、灵感、会议备忘、摘录、待办记录、长文粘贴等需要原文入库的内容。
2. "qa"（问答 / 检索）：向知识库提问、查找资料、对比观点、总结已有笔记、要求写 Word 报告或 PPT。

请严格只输出一个紧凑 JSON 对象，**禁止输出或改写正文**：
当 intent 为 "note" 时：
{
  "intent": "note",
  "title": "精炼中文或原语言标题（不超过24字）",
  "topic": "最匹配的文件夹主题",
  "tags": ["标签1", "标签2"],
  "summary": "60字以内一句话摘要（仅写入 frontmatter，不替代原文）",
  "suggestedLinks": ["与该记录高度相关的已有笔记标题（仅从已有列表选择，可为空数组）"]
}
当 intent 为 "qa" 时：
{
  "intent": "qa",
  "refinedQuestion": "清洗口语冗余后的清晰问题"
}`

  const sampledInput = sampleTextForMetadata(trimmed, METADATA_SAMPLE_MAX_CHARS)
  const prompt = `已有笔记标题列表：${titleSample}
已有主题目录：${topicSample}

用户输入（已限长采样）：
${sampledInput}`

  try {
    const res = await llm.complete({
      role: 'auxiliary',
      system,
      prompt,
      json: true,
      maxTokens: METADATA_MAX_OUTPUT_TOKENS,
      temperature: 0.2,
    })
    return parseCapsuleIntentJson(res?.text || '', trimmed, existingTitles, {
      parsedJson: res?.parsedJson,
      autoTag: opts?.autoTag,
    })
  } catch {
    return fallbackClassifyIntent(trimmed, existingTitles)
  }
}
