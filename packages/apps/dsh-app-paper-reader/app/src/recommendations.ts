/**
 * Real Direct LLM API Smart Recommendations for Paper Reader (`recommendations.ts`).
 *
 * Powers BOTH:
 *   1. In-Paper AI Smart Recommendations (`VisualQaSidebar.tsx` empty/welcome cards):
 *      - Uses `DSHApp.llm.complete({ role: 'auxiliary', reasoningEffort: 'low', json: true })`
 *        to generate 4 genuinely paper-specific cards (e.g. 核心原理 / 实验拆解 / 代码复现 / 局限批判),
 *        always including a natural Agentic reproduction card.
 *      - Cached per `paperId` in `localStorage` with `换一批` force-refresh support.
 *   2. Bookshelf AI Paper Recommendations (`BookshelfView.tsx`):
 *      - Analyzes the user's current bookshelf titles, tags, and summaries via
 *        `DSHApp.llm.complete({ role: 'auxiliary', reasoningEffort: 'low', json: true })`
 *        to curate 4 personalized papers with topic badge, 1-line "为什么推荐" rationale,
 *        optional verified arXiv ID, and 1-click import / AI search-read actions.
 *      - Cached per bookshelf signature in `localStorage` with `AI 换一批` force-refresh support.
 *
 * ZERO DSH SESSIONS: strictly stateless Direct LLM API (`DSHApp.llm.complete`).
 */
import { parseArxivIdentifier } from './arxiv.ts'
import { extractJsonObject } from './pure-llm.ts'
import type { PaperRecord } from './types.ts'

export type InPaperRecCategory =
  | '核心原理'
  | '实验拆解'
  | '代码复现'
  | '局限批判'
  | '架构图解'
  | '公式推导'

export type InPaperRecIcon =
  | 'sparkles'
  | 'layers'
  | 'flask'
  | 'code'
  | 'alert'
  | 'sigma'

export interface InPaperRecommendation {
  id: string
  category: InPaperRecCategory
  icon: InPaperRecIcon
  title: string
  description: string
  prompt: string
  actionKind: 'qa' | 'delegate'
}

export interface BookshelfRecommendation {
  id: string
  topic: string
  title: string
  zhTitle?: string
  arxivId?: string
  year?: string
  rationale: string
  tags: string[]
}

const LS_IN_PAPER_CACHE_KEY = 'dsh-paper-reader.inpaper-recs.v1'
const LS_BOOKSHELF_CACHE_KEY = 'dsh-paper-reader.bookshelf-recs.v1'
const IN_PAPER_TTL_MS = 7 * 24 * 60 * 60 * 1000
const BOOKSHELF_TTL_MS = 24 * 60 * 60 * 1000
const MAX_CACHED_PAPERS = 30

const VALID_CATEGORIES = new Set<InPaperRecCategory>([
  '核心原理',
  '实验拆解',
  '代码复现',
  '局限批判',
  '架构图解',
  '公式推导',
])

const VALID_ICONS = new Set<InPaperRecIcon>([
  'sparkles',
  'layers',
  'flask',
  'code',
  'alert',
  'sigma',
])

export const IN_PAPER_RECS_JSON_SCHEMA: Record<string, unknown> = {
  name: 'paper_reader_inpaper_recommendations',
  strict: true,
  schema: {
    type: 'object',
    properties: {
      recommendations: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            category: {
              type: 'string',
              enum: ['核心原理', '实验拆解', '代码复现', '局限批判', '架构图解', '公式推导'],
            },
            icon: {
              type: 'string',
              enum: ['sparkles', 'layers', 'flask', 'code', 'alert', 'sigma'],
            },
            title: { type: 'string' },
            description: { type: 'string' },
            prompt: { type: 'string' },
            actionKind: {
              type: 'string',
              enum: ['qa', 'delegate'],
            },
          },
          required: ['category', 'icon', 'title', 'description', 'prompt', 'actionKind'],
          additionalProperties: false,
        },
      },
    },
    required: ['recommendations'],
    additionalProperties: false,
  },
}

export const BOOKSHELF_RECS_JSON_SCHEMA: Record<string, unknown> = {
  name: 'paper_reader_bookshelf_recommendations',
  strict: true,
  schema: {
    type: 'object',
    properties: {
      recommendations: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            topic: { type: 'string' },
            title: { type: 'string' },
            zhTitle: { type: 'string' },
            arxivId: { type: 'string' },
            year: { type: 'string' },
            rationale: { type: 'string' },
            tags: {
              type: 'array',
              items: { type: 'string' },
            },
          },
          required: ['topic', 'title', 'zhTitle', 'arxivId', 'year', 'rationale', 'tags'],
          additionalProperties: false,
        },
      },
    },
    required: ['recommendations'],
    additionalProperties: false,
  },
}

function asRecord(v: unknown): Record<string, unknown> | null {
  return v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : null
}

function defaultIconForCategory(cat: InPaperRecCategory): InPaperRecIcon {
  switch (cat) {
    case '架构图解':
      return 'layers'
    case '实验拆解':
      return 'flask'
    case '代码复现':
      return 'code'
    case '局限批判':
      return 'alert'
    case '公式推导':
      return 'sigma'
    default:
      return 'sparkles'
  }
}

export function buildFallbackInPaperRecommendations(
  paper: Pick<PaperRecord, 'id' | 'title' | 'zhTitle'>,
  currentPage = 1,
): InPaperRecommendation[] {
  const shortTitle = (paper.zhTitle || paper.title || '这篇论文').slice(0, 22)
  return [
    {
      id: `${paper.id}-fb-core`,
      category: '核心原理',
      icon: 'sparkles',
      title: '拆解核心创新与直觉',
      description: `用直觉与架构图讲透《${shortTitle}》最核心的方法贡献`,
      prompt: '/导读 请重点讲透本文解决的核心痛点、方法架构直觉与关键公式，并附上 [p.N] 引用。',
      actionKind: 'qa',
    },
    {
      id: `${paper.id}-fb-formula`,
      category: '公式推导',
      icon: 'sigma',
      title: `精讲第 ${currentPage} 页要点与公式`,
      description: '逐项拆解核心符号含义、推导步骤与上下文逻辑',
      prompt: `/公式 请梳理第 ${currentPage} 页及本文最核心的数学公式与符号含义，给出清晰直觉解释。`,
      actionKind: 'qa',
    },
    {
      id: `${paper.id}-fb-exp`,
      category: '实验拆解',
      icon: 'flask',
      title: '复盘关键实验与消融结论',
      description: '提炼核心指标对比、消融收益与方法局限性',
      prompt: '请梳理本文最关键的实验设置、核心基准指标对比与消融实验结论，并点评其主要局限与适用边界。',
      actionKind: 'qa',
    },
    {
      id: `${paper.id}-fb-repro`,
      category: '代码复现',
      icon: 'code',
      title: '最小代码复现与实验验证',
      description: '与 AI 确认复现范围与本地目录后，自动委派 DSH 实现',
      prompt: `/复现 我想把《${paper.zhTitle || paper.title}》的核心机制复现成一个最小可运行实验脚本，请先和我确认复现范围与工作目录，再交给 DSH 主会话执行。`,
      actionKind: 'delegate',
    },
  ]
}

export function buildFallbackBookshelfRecommendations(
  existingPapers: ReadonlyArray<Pick<PaperRecord, 'arxivId' | 'title'>>,
): BookshelfRecommendation[] {
  const existingArxiv = new Set(
    existingPapers
      .map((p) => (p.arxivId ? parseArxivIdentifier(p.arxivId)?.id : null))
      .filter((x): x is string => Boolean(x)),
  )
  const candidates: BookshelfRecommendation[] = [
    {
      id: 'fb-bs-1706.03762',
      topic: '经典奠基',
      title: 'Attention Is All You Need',
      zhTitle: '注意力机制就是一切（Transformer 开山之作）',
      arxivId: '1706.03762',
      year: '2017',
      rationale: '现代大模型与序列建模的共同基石，精读多头自注意力与位置编码的原始设计。',
      tags: ['Transformer', 'Architecture'],
    },
    {
      id: 'fb-bs-2501.12948',
      topic: '前沿推理',
      title: 'DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning',
      zhTitle: 'DeepSeek-R1：纯强化学习激发大模型深度推理能力',
      arxivId: '2501.12948',
      year: '2025',
      rationale: '展示 GRPO 与大规模 RL 如何自发涌现长思维链、反思与自我验证能力。',
      tags: ['Reasoning', 'RL'],
    },
    {
      id: 'fb-bs-2312.00752',
      topic: '架构演进',
      title: 'Mamba: Linear-Time Sequence Modeling with Selective State Spaces',
      zhTitle: 'Mamba：基于选择性状态空间的线性复杂度序列建模',
      arxivId: '2312.00752',
      year: '2023',
      rationale: '突破 Transformer 二次注意力瓶颈，硬件感知选择性扫描实现长序列线性推理。',
      tags: ['SSM', 'Efficiency'],
    },
    {
      id: 'fb-bs-2210.03629',
      topic: 'Agent 范式',
      title: 'ReAct: Synergizing Reasoning and Acting in Language Models',
      zhTitle: 'ReAct：在语言模型中协同推理与工具行动',
      arxivId: '2210.03629',
      year: '2022',
      rationale: '现代 AI Agent 交替思考与调用外部工具循环的奠基论文，思路清晰易复现。',
      tags: ['Agent', 'Tool-Use'],
    },
    {
      id: 'fb-bs-2205.14135',
      topic: '系统优化',
      title: 'FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness',
      zhTitle: 'FlashAttention：IO 感知的高效精确注意力算子',
      arxivId: '2205.14135',
      year: '2022',
      rationale: '从 GPU SRAM/HBM 访存层级出发重构注意力计算，是理解大模型系统优化的必读之作。',
      tags: ['Systems', 'Efficiency'],
    },
  ]
  const filtered = candidates.filter(
    (c) => !c.arxivId || !existingArxiv.has(parseArxivIdentifier(c.arxivId)?.id || ''),
  )
  return (filtered.length >= 3 ? filtered : candidates).slice(0, 4)
}

export function parseInPaperRecommendationsResponse(
  rawObj: Record<string, unknown> | null,
  paperId: string,
): InPaperRecommendation[] {
  if (!rawObj || !Array.isArray(rawObj.recommendations)) return []
  const out: InPaperRecommendation[] = []
  const seenTitles = new Set<string>()
  for (let i = 0; i < rawObj.recommendations.length; i += 1) {
    const rec = asRecord(rawObj.recommendations[i])
    if (!rec) continue
    const rawCat = String(rec.category || '').trim() as InPaperRecCategory
    const category: InPaperRecCategory = VALID_CATEGORIES.has(rawCat) ? rawCat : '核心原理'
    const rawIcon = String(rec.icon || '').trim() as InPaperRecIcon
    const icon: InPaperRecIcon = VALID_ICONS.has(rawIcon)
      ? rawIcon
      : defaultIconForCategory(category)
    const title = String(rec.title || '').trim().slice(0, 36)
    const description = String(rec.description || '').trim().slice(0, 88)
    const prompt = String(rec.prompt || '').trim().slice(0, 400)
    if (!title || !prompt) continue
    const titleKey = title.toLowerCase()
    if (seenTitles.has(titleKey)) continue
    seenTitles.add(titleKey)
    const actionKind: 'qa' | 'delegate' =
      rec.actionKind === 'delegate' || category === '代码复现' ? 'delegate' : 'qa'
    out.push({
      id: `${paperId}-rec-${i}-${Date.now().toString(36)}`,
      category,
      icon,
      title,
      description: description || prompt.slice(0, 44),
      prompt,
      actionKind,
    })
    if (out.length >= 4) break
  }
  return out
}

export function parseBookshelfRecommendationsResponse(
  rawObj: Record<string, unknown> | null,
): BookshelfRecommendation[] {
  if (!rawObj || !Array.isArray(rawObj.recommendations)) return []
  const out: BookshelfRecommendation[] = []
  const seen = new Set<string>()
  for (let i = 0; i < rawObj.recommendations.length; i += 1) {
    const rec = asRecord(rawObj.recommendations[i])
    if (!rec) continue
    const title = String(rec.title || '').trim().slice(0, 160)
    const rationale = String(rec.rationale || '').trim().slice(0, 140)
    if (!title || !rationale) continue
    const key = title.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    const rawArxiv = String(rec.arxivId || '').trim()
    const parsedArxiv = rawArxiv ? parseArxivIdentifier(rawArxiv) : null
    const rawYear = String(rec.year || '').trim()
    const yearMatch = /\b(19\d{2}|20\d{2})\b/.exec(rawYear)
    const tags = Array.isArray(rec.tags)
      ? Array.from(
          new Set(
            rec.tags
              .map((t) => String(t ?? '').trim().replace(/^#/, ''))
              .filter((t) => t.length > 0 && t.length <= 22),
          ),
        ).slice(0, 2)
      : []
    const zhTitle = String(rec.zhTitle || '').trim().slice(0, 90)
    out.push({
      id: `bs-rec-${parsedArxiv?.id || i}-${Date.now().toString(36)}`,
      topic: String(rec.topic || 'AI 推荐').trim().slice(0, 16) || 'AI 推荐',
      title,
      ...(zhTitle && zhTitle !== title ? { zhTitle } : {}),
      ...(parsedArxiv ? { arxivId: parsedArxiv.id } : {}),
      ...(yearMatch ? { year: yearMatch[1] } : {}),
      rationale,
      tags,
    })
    if (out.length >= 4) break
  }
  return out
}

interface CachedInPaperEntry {
  updatedAt: number
  items: InPaperRecommendation[]
}

export function loadCachedInPaperRecommendations(paperId: string): InPaperRecommendation[] | null {
  if (!paperId || typeof localStorage === 'undefined') return null
  try {
    const raw = localStorage.getItem(LS_IN_PAPER_CACHE_KEY)
    if (!raw) return null
    const map = JSON.parse(raw) as Record<string, CachedInPaperEntry>
    const entry = map?.[paperId]
    if (!entry || !Array.isArray(entry.items) || entry.items.length === 0) return null
    if (Date.now() - (entry.updatedAt || 0) > IN_PAPER_TTL_MS) return null
    return entry.items
  } catch {
    return null
  }
}

export function saveCachedInPaperRecommendations(
  paperId: string,
  items: InPaperRecommendation[],
): void {
  if (!paperId || items.length === 0 || typeof localStorage === 'undefined') return
  try {
    const raw = localStorage.getItem(LS_IN_PAPER_CACHE_KEY)
    const map = raw ? (JSON.parse(raw) as Record<string, CachedInPaperEntry>) : {}
    map[paperId] = { updatedAt: Date.now(), items }
    const sorted = Object.entries(map)
      .sort((a, b) => (b[1]?.updatedAt || 0) - (a[1]?.updatedAt || 0))
      .slice(0, MAX_CACHED_PAPERS)
    localStorage.setItem(LS_IN_PAPER_CACHE_KEY, JSON.stringify(Object.fromEntries(sorted)))
  } catch {
    // ignore storage quota errors
  }
}

export function computeBookshelfSignature(papers: ReadonlyArray<PaperRecord>): string {
  if (papers.length === 0) return 'empty'
  return `${papers.length}:${papers
    .slice(0, 12)
    .map((p) => `${p.id}:${(p.tags || []).slice(0, 2).join(',')}`)
    .join('|')}`
}

interface CachedBookshelfEntry {
  signature: string
  updatedAt: number
  items: BookshelfRecommendation[]
}

export function loadCachedBookshelfRecommendations(
  signature: string,
): BookshelfRecommendation[] | null {
  if (typeof localStorage === 'undefined') return null
  try {
    const raw = localStorage.getItem(LS_BOOKSHELF_CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as CachedBookshelfEntry
    if (!parsed || parsed.signature !== signature || !Array.isArray(parsed.items)) return null
    if (parsed.items.length === 0) return null
    if (Date.now() - (parsed.updatedAt || 0) > BOOKSHELF_TTL_MS) return null
    return parsed.items
  } catch {
    return null
  }
}

export function saveCachedBookshelfRecommendations(
  signature: string,
  items: BookshelfRecommendation[],
): void {
  if (items.length === 0 || typeof localStorage === 'undefined') return
  try {
    const payload: CachedBookshelfEntry = {
      signature,
      updatedAt: Date.now(),
      items,
    }
    localStorage.setItem(LS_BOOKSHELF_CACHE_KEY, JSON.stringify(payload))
  } catch {
    // ignore storage errors
  }
}

export interface GenerateInPaperRecsOptions {
  paper: PaperRecord
  currentPage?: number
  pageExcerpt?: string
  forceRefresh?: boolean
  previousTitles?: ReadonlyArray<string>
  signal?: AbortSignal
}

export async function generateInPaperRecommendations(
  opts: GenerateInPaperRecsOptions,
): Promise<{ items: InPaperRecommendation[]; source: 'cache' | 'llm' | 'fallback' }> {
  const { paper, currentPage = 1, pageExcerpt = '', forceRefresh = false, previousTitles = [], signal } = opts

  if (!forceRefresh) {
    const cached = loadCachedInPaperRecommendations(paper.id)
    if (cached && cached.length > 0) {
      return { items: cached, source: 'cache' }
    }
  }

  const llm = typeof window !== 'undefined' ? window.DSHApp?.llm : undefined
  if (!llm?.complete) {
    return { items: buildFallbackInPaperRecommendations(paper, currentPage), source: 'fallback' }
  }

  const systemPrompt = [
    '你是顶级科研论文精读助手。请针对用户当前正在阅读的具体论文，生成 4 张高质量、极具针对性的「AI 智能推荐探索卡片」。',
    '要求：',
    '1. 必须紧扣这篇论文自身的真实方法名、核心机制、实验对比或公式，拒绝泛泛而谈的模板话术。',
    '2. 4 张卡片覆盖不同维度，且**必须包含恰好 1 张 `category: "代码复现"` + `actionKind: "delegate"` 卡片**，引导用户以自然对话方式让 AI 先确认复现范围与工作目录，再自动调用 `delegate_to_dsh` 委派给 DSH 执行代码复现/实验验证。',
    '3. 其余 3 张卡片从 `核心原理` / `架构图解` / `公式推导` / `实验拆解` / `局限批判` 中选择最贴合本论文的 3 个维度（`actionKind: "qa"`）。',
    '4. `title` 简明有吸引力（8-18 字）；`description` 一句话预告点击后 AI 将为你讲什么或做什么（18-42 字）；`prompt` 是点击卡片后直接发送给论文精读 Agent 的自然中文指令（代码复现卡片请以 `/复现 ` 开头）。',
    '5. 严格输出合法 JSON 对象：`{"recommendations": [...]}`，不输出任何多余文字。',
  ].join('\n')

  const userPrompt = [
    `论文标题：${paper.title}${paper.zhTitle && paper.zhTitle !== paper.title ? `（${paper.zhTitle}）` : ''}`,
    paper.arxivId ? `arXiv：${paper.arxivId}` : '',
    paper.tags?.length ? `标签：${paper.tags.slice(0, 6).join(', ')}` : '',
    paper.summary ? `核心摘要：${paper.summary.slice(0, 360)}` : '',
    paper.highlights?.length ? `核心要点：${paper.highlights.slice(0, 3).join('；')}` : '',
    paper.abstract ? `Abstract：${paper.abstract.slice(0, 800)}` : '',
    pageExcerpt ? `第 ${currentPage} 页摘录：\n${pageExcerpt.slice(0, 900)}` : `当前阅读页：第 ${currentPage} 页`,
    forceRefresh && previousTitles.length > 0
      ? `请换一批全新切入点，避免与以下已展示卡片重复：${previousTitles.join('、')}`
      : '',
  ]
    .filter(Boolean)
    .join('\n')

  try {
    const res = await llm.complete({
      role: 'auxiliary',
      reasoningEffort: 'low',
      system: systemPrompt,
      prompt: userPrompt,
      json: true,
      jsonSchema: IN_PAPER_RECS_JSON_SCHEMA,
      jsonMaxRetries: 2,
      maxTokens: 900,
      temperature: forceRefresh ? 0.65 : 0.35,
      signal,
    })
    const parsedObj = asRecord(res?.parsedJson) ?? extractJsonObject(res?.text || '')
    const items = parseInPaperRecommendationsResponse(parsedObj, paper.id)
    if (items.length >= 2) {
      saveCachedInPaperRecommendations(paper.id, items)
      return { items, source: 'llm' }
    }
  } catch {
    // fall through to smart fallback
  }

  return { items: buildFallbackInPaperRecommendations(paper, currentPage), source: 'fallback' }
}

export interface GenerateBookshelfRecsOptions {
  papers: ReadonlyArray<PaperRecord>
  forceRefresh?: boolean
  previousTitles?: ReadonlyArray<string>
  signal?: AbortSignal
}

export async function generateBookshelfRecommendations(
  opts: GenerateBookshelfRecsOptions,
): Promise<{ items: BookshelfRecommendation[]; source: 'cache' | 'llm' | 'fallback' }> {
  const { papers, forceRefresh = false, previousTitles = [], signal } = opts
  const signature = computeBookshelfSignature(papers)

  if (!forceRefresh) {
    const cached = loadCachedBookshelfRecommendations(signature)
    if (cached && cached.length > 0) {
      return { items: cached, source: 'cache' }
    }
  }

  const llm = typeof window !== 'undefined' ? window.DSHApp?.llm : undefined
  if (!llm?.complete) {
    return { items: buildFallbackBookshelfRecommendations(papers), source: 'fallback' }
  }

  const existingCatalog = papers.slice(0, 15).map((p) => {
    const tagStr = p.tags?.length ? ` [${p.tags.slice(0, 3).join(', ')}]` : ''
    const arxivStr = p.arxivId ? ` (arXiv:${p.arxivId})` : ''
    return `- ${p.title}${p.zhTitle && p.zhTitle !== p.title ? ` / ${p.zhTitle}` : ''}${arxivStr}${tagStr}`
  })

  const systemPrompt = [
    '你是顶级 AI / CS 科研论文策展人。请根据用户当前书架中的论文研究方向与阅读偏好，推荐 4 篇最值得延伸精读的真实论文（覆盖奠基经典、直接后续演进或同方向前沿突破）。',
    '要求：',
    '1. 绝对不能推荐用户书架中已经存在的论文。',
    '2. 每篇论文必须提供：`topic`（2-4 字短分类，如「架构演进」「前沿推理」「效率优化」「方法延伸」「经典必读」）、准确的英文原名 `title`、简洁中文副标题 `zhTitle`、发表年份 `year`、1-2 个精炼 `tags`，以及一句极具洞察力的个性化推荐理由 `rationale`（24-56 字，明确点出它与用户书架兴趣的关联或解决的痛点）。',
    '3. **`arxivId` 真实性铁律**：仅当你非常确信该论文真实、精确的 arXiv 编号时填写（例如 `1706.03762`、`2501.12948`、`2312.00752`、`2205.14135`、`2305.18290`）；如果对编号哪怕有一点不确定，请务必返回空字符串 `""`，绝不要编造或猜测编号！',
    '4. 严格输出合法 JSON 对象：`{"recommendations": [...]}`，不输出多余文字。',
  ].join('\n')

  const userPrompt = [
    existingCatalog.length > 0
      ? `用户当前书架论文（共 ${papers.length} 篇）：\n${existingCatalog.join('\n')}`
      : '用户当前书架暂无本地论文，请推荐 4 篇涵盖大模型架构、推理、Agent 与高效系统的经典与前沿必读论文。',
    forceRefresh && previousTitles.length > 0
      ? `请换一批全新推荐，不要重复以下论文：${previousTitles.join('；')}`
      : '',
  ]
    .filter(Boolean)
    .join('\n\n')

  try {
    const res = await llm.complete({
      role: 'auxiliary',
      reasoningEffort: 'low',
      system: systemPrompt,
      prompt: userPrompt,
      json: true,
      jsonSchema: BOOKSHELF_RECS_JSON_SCHEMA,
      jsonMaxRetries: 2,
      maxTokens: 900,
      temperature: forceRefresh ? 0.7 : 0.35,
      signal,
    })
    const parsedObj = asRecord(res?.parsedJson) ?? extractJsonObject(res?.text || '')
    const existingIds = new Set(
      papers
        .map((p) => (p.arxivId ? parseArxivIdentifier(p.arxivId)?.id : null))
        .filter((x): x is string => Boolean(x)),
    )
    const existingTitleSet = new Set(papers.map((p) => p.title.trim().toLowerCase()))
    const items = parseBookshelfRecommendationsResponse(parsedObj).filter((item) => {
      if (existingTitleSet.has(item.title.trim().toLowerCase())) return false
      if (item.arxivId && existingIds.has(item.arxivId)) return false
      return true
    })
    if (items.length >= 2) {
      saveCachedBookshelfRecommendations(signature, items)
      return { items, source: 'llm' }
    }
  } catch {
    // fall through to curated fallback
  }

  return { items: buildFallbackBookshelfRecommendations(papers), source: 'fallback' }
}
