/**
 * 100% STRICT Pure Direct LLM API Pipeline (`DSHApp.llm.complete`) + Pure Helpers (v2.1).
 *
 * ZERO DSH SESSIONS:
 *   This module NEVER touches `DSHApp.agent` or creates any DSH conversation session.
 *   All stateless tasks — per-page layout translation (with validated KaTeX math &
 *   condition-word translation), auto Chinese title/summary/highlights/tags — strictly
 *   use `DSHApp.llm.complete({ role: 'auxiliary', ... })`.
 */
import type {
  GeneratedPaperMetadata,
  LayoutBlock,
  PaperRecord,
  ReadingMode,
  ZoomMode,
} from './types.ts'

export function escapeHtml(str: string): string {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/**
 * Extracts a JSON object robustly from an LLM response (handles markdown code fences or raw JSON).
 */
export function extractJsonObject(raw: string): Record<string, unknown> | null {
  const trimmed = String(raw ?? '').trim()
  const candidates: string[] = []

  const fenceRe = /```(?:json)?\s*([\s\S]*?)```/gi
  let m: RegExpExecArray | null
  while ((m = fenceRe.exec(trimmed)) !== null) {
    candidates.push(m[1].trim())
  }

  const firstBrace = trimmed.indexOf('{')
  const lastBrace = trimmed.lastIndexOf('}')
  if (firstBrace >= 0 && lastBrace > firstBrace) {
    candidates.push(trimmed.slice(firstBrace, lastBrace + 1))
  }
  candidates.push(trimmed)

  for (const cand of candidates) {
    try {
      const parsed = JSON.parse(cand)
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>
      }
    } catch {
      // try next candidate
    }
  }
  return null
}

/**
 * Parses `{ translations: { "<blockId>": "..." } }` returned by `translatePageBlocksPureLlm`.
 */
export function parseTranslationResponse(raw: string): Record<string, string> {
  const parsed = extractJsonObject(raw)
  if (!parsed) return {}
  const map =
    parsed.translations && typeof parsed.translations === 'object' && !Array.isArray(parsed.translations)
      ? (parsed.translations as Record<string, unknown>)
      : parsed
  const out: Record<string, string> = {}
  for (const [k, v] of Object.entries(map)) {
    if (typeof v === 'string' && v.trim()) {
      out[k] = v.trim()
    }
  }
  return out
}

/**
 * Strictly calls `DSHApp.llm.complete({ role: 'auxiliary' })` to translate a page's translatable blocks:
 * - Prose / headings / captions / footnotes: natural academic Chinese preserving inline `$...$` math
 * - Formula blocks with condition prose (`kind: 'formula'`, `hasConditionProse: true`):
 *   translates ONLY the English condition note (`where` -> `其中`, `subject to` -> `约束条件为`,
 *   `otherwise` -> `否则`, `for all` -> `对任意`, `such that` -> `满足`, `if` -> `若`) cleanly!
 * NEVER touches `DSHApp.agent`!
 */
export async function translatePageBlocksPureLlm(
  paperTitle: string,
  page: number,
  blocks: LayoutBlock[],
  signal?: AbortSignal,
): Promise<Record<string, string>> {
  const llm = typeof window !== 'undefined' ? window.DSHApp?.llm : undefined
  if (!llm?.complete) {
    throw new Error('DSH Direct LLM API 不可用，请确认 DSH 本体已运行并已更新至 v0.6+')
  }

  const payload = blocks.map((b) => ({
    id: b.id,
    kind: b.kind,
    text: b.text,
  }))

  const systemPrompt = [
    '你是一位顶尖的学术论文双语排版翻译专家。请将论文页面中的每个英文内容块准确、精炼地翻译为自然流畅的简体中文。',
    '核心规则：',
    '1. 严格保留所有块 ID（JSON key 完全一致），不可合并、遗漏或改名。',
    '2. **行内公式规范**：段落中的行内变量与简短公式使用标准 KaTeX 语法 `$...$` 包裹（如 `$d_k$`、`$O(n^2)$`、`$\\alpha_i$`），确保语法严格合法、无未闭合括号。',
    '3. **公式条件词翻译（`kind: "formula"`）**：主公式原图已高清保留，对于 `kind: "formula"` 块，**只翻译其中的英文条件说明词句**（不要重复重写整条复杂大公式），将 `where` -> `其中`、`subject to` / `s.t.` -> `约束条件为`、`otherwise` -> `否则`、`for all` -> `对任意`、`such that` -> `满足`、`if` -> `若`、`when` -> `当`。',
    '4. **表格标题（`kind: "caption"`）**：自然翻译 `Table N:` / `Figure N:` 为 `表 N：` / `图 N：`，保留模型名与指标缩写（BLEU, PPL, FLOPs）。',
    '5. 专业术语保持学术规范，常见模型/框架名（Transformer, Attention, LayerNorm, LoRA）保留英文原名；译文紧凑精炼贴合原栏宽。',
    '6. 仅输出合法 JSON：`{"translations": {"<blockId>": "中文译文", ...}}`，严禁输出任何多余文字。',
  ].join('\n')

  const userPrompt = [
    `论文标题：${paperTitle}`,
    `当前页码：第 ${page} 页`,
    '待翻译块 JSON：',
    JSON.stringify(payload),
  ].join('\n')

  const res = await llm.complete({
    role: 'auxiliary',
    system: systemPrompt,
    prompt: userPrompt,
    json: true,
    temperature: 0.2,
    signal,
  })

  if (!res?.ok && !res?.text) {
    throw new Error('纯 API 翻译请求未返回有效结果，请点击重试')
  }

  const map = parseTranslationResponse(res.text || '')
  if (Object.keys(map).length === 0) {
    throw new Error('模型未返回合法 JSON 译文结构，请点击重试')
  }
  return map
}

/**
 * Strictly calls `DSHApp.llm.complete({ role: 'auxiliary' })` to auto-generate
 * Chinese title, 1-line summary, 2-3 bullet highlights, and domain/topic tags for a paper.
 */
export async function generatePaperMetadataPureLlm(
  paper: Pick<PaperRecord, 'title' | 'authors' | 'abstract' | 'arxivId' | 'categories'>,
  firstPagesText: string,
  signal?: AbortSignal,
): Promise<GeneratedPaperMetadata> {
  const llm = typeof window !== 'undefined' ? window.DSHApp?.llm : undefined
  if (!llm?.complete) {
    throw new Error('DSH Direct LLM API 不可用，无法自动生成论文摘要与标签')
  }

  const systemPrompt = [
    '你是一位专业的科研论文信息提炼助手。请根据论文的标题、摘要与前两页文本，生成面向中文研究者的精炼导读卡片元数据。',
    '输出严格 JSON 对象，字段如下：',
    '- `zhTitle`: 准确、凝练的中文标题（若原标题已有常用中文译名则采用）',
    '- `summary`: 一句话核心结论（30-65字，直击本文解决什么痛点、核心方法与关键效果）',
    '- `highlights`: 2 到 3 条简明中文要点数组（每条 18-45 字，涵盖核心创新、方法亮点或实验提升）',
    '- `tags`: 2 到 5 个简洁规范的领域/主题标签数组（优先使用简短通用词如 `Transformer`, `Reasoning`, `Agent`, `RL`, `Multimodal`, `Systems`, `LLM`, `Diffusion`, `Efficiency`, `Memory`, `Benchmark`, `Vision` 或 2-4 字中文领域词）',
    '仅输出合法 JSON，不附带额外解释。',
  ].join('\n')

  const userPrompt = [
    `英文标题：${paper.title}`,
    paper.authors.length > 0 ? `作者：${paper.authors.slice(0, 8).join(', ')}` : '',
    paper.arxivId ? `arXiv ID：${paper.arxivId}` : '',
    paper.categories?.length ? `arXiv 分类：${paper.categories.join(', ')}` : '',
    paper.abstract ? `摘要：${paper.abstract.slice(0, 1800)}` : '',
    firstPagesText ? `前两页正文摘录：\n${firstPagesText.slice(0, 4800)}` : '',
  ]
    .filter(Boolean)
    .join('\n')

  const res = await llm.complete({
    role: 'auxiliary',
    system: systemPrompt,
    prompt: userPrompt,
    json: true,
    temperature: 0.25,
    signal,
  })

  const parsed = extractJsonObject(res?.text || '')
  if (!parsed) {
    throw new Error('摘要与标签解析失败，请点击重试')
  }

  const zhTitle = typeof parsed.zhTitle === 'string' ? parsed.zhTitle.trim() : ''
  const summary = typeof parsed.summary === 'string' ? parsed.summary.trim() : ''
  const highlights = Array.isArray(parsed.highlights)
    ? parsed.highlights
        .map((h) => String(h ?? '').trim())
        .filter(Boolean)
        .slice(0, 3)
    : []
  const tags = Array.isArray(parsed.tags)
    ? Array.from(
        new Set(
          parsed.tags
            .map((t) => String(t ?? '').trim().replace(/^#/, ''))
            .filter((t) => t.length > 0 && t.length <= 24),
        ),
      ).slice(0, 5)
    : []

  if (!summary && highlights.length === 0 && tags.length === 0) {
    throw new Error('模型返回元数据为空，请重试')
  }

  return { zhTitle, summary, highlights, tags }
}

export type KatexRenderFn = (tex: string, displayMode: boolean) => { html: string; ok: boolean }

/**
 * Strict KaTeX renderer: validates with `throwOnError: true` and checks for `katex-error`.
 * On any KaTeX syntax error, NEVER renders ugly raw red error HTML — gracefully degrades
 * to crisp clean neutral math text (`<code class="pr-math-clean">...</code>`).
 */
function defaultKatexRender(tex: string, displayMode: boolean): { html: string; ok: boolean } {
  const clean = tex.trim()
  if (!clean) return { html: '', ok: true }
  if (typeof window !== 'undefined' && window.katex?.renderToString) {
    try {
      const html = window.katex.renderToString(clean, {
        displayMode,
        throwOnError: true,
        strict: false,
      })
      if (!html.includes('katex-error')) {
        return { html, ok: true }
      }
    } catch {
      // Fall through cleanly to neutral text without red KaTeX error HTML!
    }
  }
  return {
    html: displayMode
      ? `<span class="pr-math-clean-block">${escapeHtml(clean)}</span>`
      : `<code class="pr-math-clean">${escapeHtml(clean)}</code>`,
    ok: false,
  }
}

/**
 * Renders translated block text containing inline `$...$` / `\(...\)` and display `$$...$$` / `\[...\]`
 * LaTeX equations via validated offline KaTeX, escaping all prose safely (XSS-safe, zero red error HTML).
 */
export function renderTranslatedBlockHtml(
  text: string,
  renderMathFn: KatexRenderFn = defaultKatexRender,
): { html: string; hasMath: boolean; katexFailed: boolean } {
  const placeholders: string[] = []
  let hasMath = false
  let katexFailed = false

  const stashMath = (tex: string, displayMode: boolean): string => {
    hasMath = true
    const res = renderMathFn(tex, displayMode)
    if (!res.ok) katexFailed = true
    const idx = placeholders.length
    const cls = displayMode ? 'pr-trans-math-display' : 'pr-trans-math-inline'
    placeholders.push(`<span class="${cls}">${res.html}</span>`)
    return `@@PR_MATH_${idx}@@`
  }

  let work = String(text ?? '')

  // 1. Display math: $$...$$ and \[...\]
  work = work.replace(/\$\$([\s\S]+?)\$\$/g, (_m, tex: string) => stashMath(tex, true))
  work = work.replace(/\\\[([\s\S]+?)\\\]/g, (_m, tex: string) => stashMath(tex, true))

  // 2. Inline math: \(...\) and $...$
  work = work.replace(/\\\((.+?)\\\)/g, (_m, tex: string) => stashMath(tex, false))
  work = work.replace(/(^|[^\\$])\$([^\s$](?:[^$\n]*?[^\s$])?)\$(?!\d)/g, (_m, pre: string, tex: string) => {
    return `${pre}${stashMath(tex, false)}`
  })

  // 3. Escape prose, support subtle **bold** and line breaks, then restore KaTeX tokens
  let html = escapeHtml(work)
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  html = html.replace(/\n/g, '<br />')
  html = html.replace(/@@PR_MATH_(\d+)@@/g, (_m, idx: string) => placeholders[Number(idx)] ?? '')

  return { html, hasMath, katexFailed }
}

/**
 * Pure global uniform scale calculator (defaults to Fit-Width across full stage width,
 * with ZERO arbitrary 860px single-pane cap!).
 */
export function computeUniformScale(
  viewportWidth: number,
  pageUnscaledWidth: number,
  mode: ReadingMode,
  zoomMode: ZoomMode,
  manualScale: number,
): number {
  if (zoomMode === 'manual') {
    return Math.max(0.4, Math.min(2.4, Math.round(manualScale * 100) / 100))
  }
  const safeViewport = Math.max(300, viewportWidth)
  const safePageW = Math.max(200, pageUnscaledWidth)
  const avail = Math.max(260, safeViewport - 56)
  const targetPaneW = mode === 'side-by-side' ? Math.max(200, (avail - 16) / 2) : avail
  const raw = targetPaneW / safePageW
  const minScale = mode === 'side-by-side' ? 0.4 : 0.55
  return Math.max(minScale, Math.min(2.4, Math.round(raw * 100) / 100))
}

export function collectBookshelfTags(papers: PaperRecord[]): Array<{ tag: string; count: number }> {
  const counts = new Map<string, number>()
  for (const p of papers) {
    const tags = p.tags ?? []
    for (const raw of tags) {
      const tag = raw.trim()
      if (!tag) continue
      counts.set(tag, (counts.get(tag) ?? 0) + 1)
    }
  }
  return Array.from(counts.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag))
}

export function filterBookshelfPapers(
  papers: PaperRecord[],
  activeTag: string | null,
  rawQuery: string,
): PaperRecord[] {
  const q = rawQuery.trim().toLowerCase()
  return papers.filter((p) => {
    if (activeTag && !(p.tags ?? []).includes(activeTag)) {
      return false
    }
    if (!q) return true
    const haystack = [
      p.title,
      p.zhTitle ?? '',
      p.arxivId ?? '',
      p.summary ?? '',
      ...(p.highlights ?? []),
      ...(p.tags ?? []),
      ...p.authors,
    ]
      .join(' ')
      .toLowerCase()
    return haystack.includes(q)
  })
}
