/**
 * Pure Prompt, Preset Routing, Model Persistence & Paper Lookup Helpers (`qa-prompt.ts`).
 *
 * Keeps single-paper Q&A fast, KV-cache friendly, and concise:
 *   - Default preset `'standard'` for single-paper reading Q&A (zero PTC sandbox overhead,
 *     still retains `delegate_to_dsh` and `paper_reader_*` self-runtime tools).
 *   - `'ptc'` preset for Global Bookshelf AI / paper discovery (`/hf`, `/找论文`).
 *   - Turn-1-only system rules & compact paper metadata; subsequent turns only inject
 *     delta page text when `currentPage` actually changed or when attachments exist.
 *   - Explicit anti-bloat & opt-in GenUI rules (never re-parse local PDF via Python/Shell).
 */
import type { DuiModelSelection } from 'dsh-app-center-ui'
import { parseArxivIdentifier } from './arxiv.ts'
import type { PaperRecord, QaContextAttachment } from './types.ts'

export const PAPER_MODEL_STORAGE_KEY = 'dsh-paper-reader.model.v1'
export const GLOBAL_LIBRARY_SCOPE_KEY = 'library:global'

export function loadSavedPaperModel(): DuiModelSelection | null {
  try {
    if (typeof localStorage === 'undefined') return null
    const raw = localStorage.getItem(PAPER_MODEL_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<DuiModelSelection>
    if (parsed && typeof parsed.provider === 'string' && typeof parsed.model === 'string') {
      const provider = parsed.provider.trim()
      const model = parsed.model.trim()
      if (provider && model) {
        return {
          provider,
          model,
          ...(typeof parsed.reasoningEffort === 'string' && parsed.reasoningEffort.trim()
            ? { reasoningEffort: parsed.reasoningEffort.trim() }
            : {}),
        }
      }
    }
  } catch {
    // ignore storage errors
  }
  return null
}

export function savePaperModel(model: DuiModelSelection | null): void {
  try {
    if (typeof localStorage === 'undefined') return
    if (!model) {
      localStorage.removeItem(PAPER_MODEL_STORAGE_KEY)
      return
    }
    localStorage.setItem(PAPER_MODEL_STORAGE_KEY, JSON.stringify(model))
  } catch {
    // ignore storage errors
  }
}

/**
 * Choose lightweight `'standard'` for single-paper reading Q&A and `'ptc'` for
 * Global Bookshelf discovery / web search / explicit `/hf` & `/找论文` commands.
 */
export function selectSessionPreset(
  mode: 'paper' | 'global',
  userText: string,
): 'standard' | 'ptc' {
  if (mode === 'global') return 'ptc'
  const trimmed = String(userText || '').trim()
  if (/^\/(?:hf|找论文|discover)(?:\s|$)/i.test(trimmed)) {
    return 'ptc'
  }
  return 'standard'
}

export function formatPaperAttachmentContext(paper: PaperRecord): string {
  const safeTitle = String(paper.title || '').slice(0, 240)
  const safeZh = paper.zhTitle && paper.zhTitle !== paper.title ? paper.zhTitle.slice(0, 160) : ''
  const lines: string[] = [
    `标题：${safeTitle}${safeZh ? `（${safeZh}）` : ''}`,
  ]
  if (paper.arxivId) lines.push(`arXiv：${paper.arxivId}`)
  if (paper.authors?.length) lines.push(`作者：${paper.authors.slice(0, 6).join(', ')}`)
  if (paper.published) lines.push(`日期：${paper.published.slice(0, 10)}`)
  if (paper.tags?.length) lines.push(`标签：${paper.tags.slice(0, 8).join(', ')}`)
  if (paper.summary) lines.push(`核心摘要：${paper.summary.slice(0, 400)}`)
  if (paper.highlights?.length) {
    lines.push(`要点：${paper.highlights.slice(0, 3).map((h) => h.slice(0, 160)).join('；')}`)
  }
  if (paper.abstract) {
    lines.push(`Abstract：${paper.abstract.slice(0, 500)}`)
  }
  return lines.join('\n')
}

export function buildPaperChipAttachment(paper: PaperRecord): QaContextAttachment {
  const shortLabel = (paper.zhTitle || paper.title || '论文').trim()
  return {
    id: `paper:${paper.id}`,
    kind: 'paper',
    page: 0,
    paperId: paper.id,
    label: shortLabel.length > 26 ? `${shortLabel.slice(0, 25).trimEnd()}…` : shortLabel,
    text: formatPaperAttachmentContext(paper),
    meta: paper.arxivId ? `arXiv:${paper.arxivId}` : paper.published?.slice(0, 4) || 'PDF',
  }
}

const MAX_ATTACHMENTS_PER_PROMPT = 8
const MAX_USER_QUESTION_CHARS = 24000

function formatAttachmentsBlock(attachments: ReadonlyArray<QaContextAttachment>): string[] {
  const parts: string[] = []
  for (const att of attachments.slice(0, MAX_ATTACHMENTS_PER_PROMPT)) {
    if (att.kind === 'semantic-box') {
      parts.push(
        `【用户框选语义区域（${att.label}）】`,
        (att.text || '').slice(0, 3200),
        att.savedPath ? `附带图表截图路径：${att.savedPath}（仅在需要查看图片视觉细节时读取）` : '',
      )
    } else if (att.kind === 'region') {
      parts.push(
        `【用户框选的第 ${att.page} 页图表截图】`,
        att.savedPath ? `截图路径：${att.savedPath}` : '',
        att.text ? `附近文本与图注：${att.text.slice(0, 1200)}` : '',
      )
    } else if (att.kind === 'paper') {
      parts.push(`【引用论文：${att.label}】`, (att.text || '').slice(0, 2200))
    } else if (att.kind === 'quote') {
      parts.push(`【引用对话片段（${att.meta || att.label}）】`, (att.text || '').slice(0, 2400))
    } else {
      const kindLabel =
        att.kind === 'formula' ? '公式' : att.kind === 'selection' ? '选区' : '段落'
      parts.push(
        `【用户选中的第 ${att.page} 页${kindLabel}】`,
        (att.text || '').slice(0, 2400),
        att.translatedText ? `中文译文：${att.translatedText.slice(0, 1600)}` : '',
      )
    }
  }
  return parts.filter(Boolean)
}

export interface BuildPaperQaPromptOptions {
  paper: PaperRecord
  currentPage: number
  isFirstTurn: boolean
  lastInjectedPage: number | null
  question: string
  pageText?: string
  outlineText?: string
  attachments?: ReadonlyArray<QaContextAttachment>
  isQuickExplain?: boolean
}

export interface BuiltPaperQaPrompt {
  prompt: string
  injectedPage: number | null
}

/**
 * Delta / Turn-1-only prompt constructor for single-paper Q&A.
 *
 * - Turn 1: injects concise anti-bloat rules + paper title/arXivId + short abstract (<=600 chars)
 *   + current page text (<=3200 chars) + attachments.
 * - Subsequent turns: NEVER repeats rules, abstract, or same-page text; ONLY injects page text
 *   if `currentPage !== lastInjectedPage`, plus attachments / outline if present.
 * - Quick explain (`isQuickExplain: true`): tight, direct analysis instruction with zero tool calls
 *   and no forced GenUI.
 */
export function buildPaperQaPrompt(opts: BuildPaperQaPromptOptions): BuiltPaperQaPrompt {
  const {
    paper,
    currentPage,
    isFirstTurn,
    lastInjectedPage,
    question,
    pageText = '',
    outlineText = '',
    attachments = [],
    isQuickExplain = false,
  } = opts

  const parts: string[] = []
  let injectedPage: number | null = lastInjectedPage

  if (isFirstTurn) {
    parts.push(
      '你是科研论文精读助手。请用清晰、严谨且富有直觉的简体中文快速回答用户问题。',
      '规则：',
      '- 当前页或选中文本已直接提供给你，**不要**调用 Python/Shell 工具去重复解析本地 PDF，直接基于已提供内容快速作答；仅当用户明确要求查阅未提供页面、检索其他论文或复现实验时才使用工具。',
      '- 日常概念与公式追问请直接用精炼的简体中文 + LaTeX（行内 `$...$`，独立公式 `$$...$$`）快速回答；**仅当**用户明确要求画图/导读/可视化，或确实需要架构图/数据对比表时，才输出 ```dsh-ui 围栏。',
      '- 引用具体页面内容时使用 `[p.N]` 标注页码（如 `[p.3]`）。',
      '- 仅当用户明确要求在本地文件夹复现实验、写代码项目或长期深度研究时，才调用 `delegate_to_dsh` 工具交由 DSH 主对话执行。',
      '',
      `【论文信息】标题：${paper.title}${paper.zhTitle && paper.zhTitle !== paper.title ? `（${paper.zhTitle}）` : ''}`,
    )
    if (paper.arxivId) parts.push(`arXiv：${paper.arxivId}`)
    if (paper.abstract) parts.push(`摘要：${paper.abstract.slice(0, 600)}`)
    if (paper.pageCount > 0) {
      parts.push(`当前阅读页：第 ${currentPage} 页（共 ${paper.pageCount} 页）`)
    } else {
      parts.push(`当前阅读页：第 ${currentPage} 页`)
    }
  }

  const pageChanged = isFirstTurn || lastInjectedPage !== currentPage

  if (outlineText.trim()) {
    parts.push('', '【论文前几页内容摘录】', outlineText.slice(0, 6500))
    injectedPage = currentPage
  } else if (pageChanged && pageText.trim() && !isQuickExplain) {
    parts.push('', `【第 ${currentPage} 页文本】`, pageText.slice(0, 3200))
    injectedPage = currentPage
  } else if (isQuickExplain && isFirstTurn && pageText.trim() && attachments.length === 0) {
    parts.push('', `【第 ${currentPage} 页文本】`, pageText.slice(0, 2000))
    injectedPage = currentPage
  }

  const attParts = formatAttachmentsBlock(attachments)
  if (attParts.length > 0) {
    parts.push('', ...attParts)
  }

  if (isQuickExplain) {
    parts.push(
      '',
      '【解析要求】请直接基于上述选中内容，用精炼、有直觉的简体中文快速解析其核心含义、关键术语/符号拆解与上下文逻辑；不要调用外部工具，也无需强行输出 dsh-ui 图表。',
    )
  }

  const cleanQ = question.trim().slice(0, MAX_USER_QUESTION_CHARS)
  if (parts.length === 0) {
    return { prompt: cleanQ, injectedPage }
  }

  parts.push('', '【用户问题】', cleanQ)
  return {
    prompt: parts.join('\n').replace(/\n{3,}/g, '\n\n').trim(),
    injectedPage,
  }
}

export interface BuildGlobalBookshelfPromptOptions {
  papers: ReadonlyArray<PaperRecord>
  isFirstTurn: boolean
  question: string
  attachments?: ReadonlyArray<QaContextAttachment>
  librarySignatureChanged?: boolean
}

/**
 * Prompt constructor for the Bookshelf Global AI Panel (`scopeKey: 'library:global'`, `preset: 'ptc'`).
 */
export function buildGlobalBookshelfPrompt(opts: BuildGlobalBookshelfPromptOptions): string {
  const {
    papers,
    isFirstTurn,
    question,
    attachments = [],
    librarySignatureChanged = false,
  } = opts

  const parts: string[] = []

  if (isFirstTurn) {
    parts.push(
      '你是「论文阅读」全书架智能科研助手，可直接调用专属论文工具与联网检索帮助用户发现、导入、检索、对比与打开论文。',
      '可用工具与工作规范：',
      '- `paper_reader_discover_papers`：发现 Hugging Face 每日热门论文或按关键词检索 arXiv 最新论文（参数：`source`: "huggingface" | "arxiv" | "all", `query`, `date`, `limit`）。',
      '- `paper_reader_add_paper`：按 arXiv ID、arXiv URL、`huggingface.co/papers/<id>` URL 或本地 PDF 路径将论文下载并添加到书架（自动去重）。',
      '- `paper_reader_search_papers` / `paper_reader_get_paper` / `paper_reader_open_paper`：检索书架论文、读取详情/译文、或在主视图打开指定论文及页码。',
      '- 当用户明确要求**查找并添加/导入**论文（如“找几篇最新的 Agent 论文加进来”）：先调用 `paper_reader_discover_papers`（必要时结合联网搜索），挑选最契合的论文，逐一调用 `paper_reader_add_paper` 入库，然后输出简洁的中文汇总列表（含 `arXiv ID`、标题与核心亮点）。',
      '- 当用户仅要求**浏览/推荐**论文（如 `/hf` 或“推荐几篇论文”）：直接列出候选论文（含 `arXiv ID`、核心亮点与简短中文摘要），提示用户可直接说明要添加哪几篇。',
      '- 引用书架内已有论文时，请用 `[[论文标题]]` 标注，前端支持直接点击打开阅读。',
      '- 日常回答保持精炼直觉；仅在确实需要横向对比表或关系图时使用 ```dsh-ui。',
    )
  }

  if (isFirstTurn || librarySignatureChanged) {
    const catalog = papers.slice(0, 40).map((p) => {
      const title = p.zhTitle && p.zhTitle !== p.title ? `${p.zhTitle} / ${p.title}` : p.title
      const meta = [p.arxivId ? `arXiv:${p.arxivId}` : '本地PDF', ...(p.tags || []).slice(0, 3)]
        .filter(Boolean)
        .join(', ')
      return `- [[${p.zhTitle || p.title}]] (${title}) [${meta}]${p.summary ? ` — ${p.summary.slice(0, 72)}` : ''}`
    })
    parts.push(
      '',
      `【当前书架索引（共 ${papers.length} 篇）】`,
      catalog.length > 0 ? catalog.join('\n') : '（当前书架暂无本地论文）',
    )
  }

  const attParts = formatAttachmentsBlock(attachments)
  if (attParts.length > 0) {
    parts.push('', ...attParts)
  }

  const cleanQ = question.trim().slice(0, MAX_USER_QUESTION_CHARS)
  if (parts.length === 0) return cleanQ

  parts.push('', '【用户问题】', cleanQ)
  return parts.join('\n').replace(/\n{3,}/g, '\n\n').trim()
}

export interface ExpandedSlashCommand {
  text: string
  displayLabel?: string
  includeOutline?: boolean
  openDelegate?: boolean
  importPdf?: boolean
}

export function expandPaperSlashCommand(
  rawText: string,
  ctx: { mode: 'paper' | 'global'; currentPage?: number },
): ExpandedSlashCommand {
  const trimmed = String(rawText || '').trim()
  if (!trimmed.startsWith('/')) {
    return { text: trimmed }
  }

  if (/^\/(?:导入|import)(?:\s|$)/i.test(trimmed)) {
    return { text: '', importPdf: true }
  }
  if (/^\/(?:交给\s*dsh|delegate)(?:\s|$)/i.test(trimmed)) {
    return { text: trimmed.replace(/^\/(?:交给\s*dsh|delegate)\s*/i, '').trim(), openDelegate: true }
  }

  const hfMatch = /^\/hf(?:\s+([\s\S]*))?$/i.exec(trimmed)
  if (hfMatch) {
    const rest = (hfMatch[1] || '').trim()
    return {
      text: rest
        ? `请通过 paper_reader_discover_papers（source: "huggingface"）查看 Hugging Face 每日热门论文，重点筛选与「${rest}」相关的论文，列出 arXiv ID、中文标题与核心亮点，并告知是否已在书架中。`
        : '请通过 paper_reader_discover_papers（source: "huggingface"）获取 Hugging Face 今日热门论文 Top 10，按亮点与研究方向整理简洁中文推荐列表（附 arXiv ID 与是否已在书架中）。',
      displayLabel: trimmed,
    }
  }

  const findMatch = /^\/(?:找论文|discover)(?:\s+([\s\S]*))?$/i.exec(trimmed)
  if (findMatch) {
    const rest = (findMatch[1] || '').trim()
    return {
      text: rest
        ? `请检索关于「${rest}」的高质量论文（调用 paper_reader_discover_papers，必要时结合联网搜索），整理核心候选列表（含 arXiv ID、中文摘要与推荐理由）；如果我要求入库则直接调用 paper_reader_add_paper 添加到书架。`
        : '请帮我从 Hugging Face Daily Papers 和 arXiv 检索近期最值得关注的前沿 AI 论文，整理简洁的中文候选列表（含 arXiv ID 与推荐理由）。',
      displayLabel: trimmed,
    }
  }

  const guideMatch = /^\/(?:导读|guide)(?:\s+([\s\S]*))?$/i.exec(trimmed)
  if (guideMatch) {
    const rest = (guideMatch[1] || '').trim()
    const base = [
      '请为这篇论文生成一份结构化的「一键论文导读」，包含以下 5 个板块：',
      '1. **核心贡献**（痛点与关键创新）',
      '2. **方法架构**（附一张 ```dsh-ui 交互架构/流程可视化卡片）',
      '3. **必读公式**（用 LaTeX `$$...$$` 给出最关键的 1-2 个公式及直觉推导）',
      '4. **主要实验结论**（可用 ```dsh-ui 的 `metric` 或 `table` 呈现核心指标对比）',
      '5. **局限性与启发**',
      '要求：关键论点附带 `[p.N]` 页码引用。',
    ].join('\n')
    return {
      text: rest ? `${base}\n\n补充重点：${rest}` : base,
      includeOutline: true,
      displayLabel: trimmed,
    }
  }

  const archMatch = /^\/(?:架构图|arch)(?:\s+([\s\S]*))?$/i.exec(trimmed)
  if (archMatch) {
    const rest = (archMatch[1] || '').trim()
    return {
      text: rest
        ? `请围绕「${rest}」用简洁中文和一个 \`\`\`dsh-ui 可视化架构图解卡片，直观解释方法框架与数据流向，并用 [p.N] 标出页码。`
        : '请用简洁中文和一个 ```dsh-ui 可视化架构图解卡片，直观解释本文的方法框架与数据流向，并用 [p.N] 标出页码。',
      displayLabel: trimmed,
    }
  }

  const formulaMatch = /^\/(?:公式|formula)(?:\s+([\s\S]*))?$/i.exec(trimmed)
  if (formulaMatch) {
    const rest = (formulaMatch[1] || '').trim()
    const pageHint = ctx.currentPage ? `第 ${ctx.currentPage} 页及` : ''
    return {
      text: rest
        ? `请重点拆解「${rest}」相关的核心数学公式（严格使用 LaTeX），逐项解释符号含义、直觉动机与关键推导步骤。`
        : `请提取并逐步拆解${pageHint}本文最核心的数学公式（严格使用 LaTeX），解释每个符号的直觉与推导步骤。`,
      displayLabel: trimmed,
    }
  }

  const compareMatch = /^\/(?:对比|compare)(?:\s+([\s\S]*))?$/i.exec(trimmed)
  if (compareMatch) {
    const rest = (compareMatch[1] || '').trim()
    return {
      text: rest
        ? `请横向对比相关论文在「${rest}」维度的核心方法、假设、优势、局限与实验结果，给出清晰对比表格。`
        : '请横向对比上述引用论文（或书架中相关论文）的核心思路、架构差异、优缺点与适用场景，输出清晰的对比总结。',
      displayLabel: trimmed,
    }
  }

  return { text: trimmed }
}

/**
 * Resolve a paper record by paperId, arxivId (normalized), exact title/zhTitle, or fuzzy title match.
 */
export function findMatchingPaper(
  papers: ReadonlyArray<PaperRecord>,
  query: { paperId?: string; arxivId?: string; title?: string },
): PaperRecord | null {
  const reqId = (query.paperId || '').trim()
  if (reqId) {
    const byId = papers.find((p) => p.id === reqId)
    if (byId) return byId
  }

  const reqArxiv = (query.arxivId || '').trim()
  if (reqArxiv) {
    const parsed = parseArxivIdentifier(reqArxiv)
    const targetIds = new Set(
      [reqArxiv.toLowerCase(), parsed?.id.toLowerCase(), parsed?.fullId.toLowerCase()].filter(
        (x): x is string => Boolean(x),
      ),
    )
    const byArxiv = papers.find((p) => {
      if (!p.arxivId) return false
      const pParsed = parseArxivIdentifier(p.arxivId)
      return (
        targetIds.has(p.arxivId.toLowerCase()) ||
        Boolean(pParsed && (targetIds.has(pParsed.id.toLowerCase()) || targetIds.has(pParsed.fullId.toLowerCase())))
      )
    })
    if (byArxiv) return byArxiv
  }

  const reqTitle = (query.title || '').trim()
  if (reqTitle) {
    const lower = reqTitle.toLowerCase()
    const exact = papers.find(
      (p) =>
        p.title.toLowerCase() === lower ||
        (p.zhTitle && p.zhTitle.toLowerCase() === lower) ||
        p.id.toLowerCase() === lower,
    )
    if (exact) return exact

    const partial = papers.find(
      (p) =>
        p.title.toLowerCase().includes(lower) ||
        (p.zhTitle && p.zhTitle.toLowerCase().includes(lower)) ||
        (p.arxivId && p.arxivId.toLowerCase().includes(lower)),
    )
    if (partial) return partial
  }

  return null
}
