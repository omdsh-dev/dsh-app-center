/**
 * 100% STRICT Pure Direct LLM API Pipeline (`DSHApp.llm.complete`) + Pure Helpers (v2.1).
 *
 * ZERO DSH SESSIONS:
 *   This module NEVER touches `DSHApp.agent` or creates any DSH conversation session.
 *   All stateless tasks — per-page layout translation (with validated KaTeX math &
 *   condition-word translation), auto Chinese title/summary/highlights/tags — strictly
 *   use `DSHApp.llm.complete({ role: 'auxiliary', ... })`.
 */
import { getTargetLanguageInstructionName } from './settings.ts'
import type {
  GeneratedPaperMetadata,
  LayoutBlock,
  LayoutBlockKind,
  PageLayout,
  PaperRecord,
  ReadingMode,
  TargetLanguageCode,
  TextAlign,
  VlmLayoutRefinement,
  ZoomMode,
} from './types.ts'

export const TRANSLATION_JSON_SCHEMA: Record<string, unknown> = {
  name: 'paper_page_translations',
  strict: true,
  schema: {
    type: 'object',
    properties: {
      translations: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            text: { type: 'string' },
          },
          required: ['id', 'text'],
          additionalProperties: false,
        },
      },
    },
    required: ['translations'],
    additionalProperties: false,
  },
}

export const PAPER_METADATA_JSON_SCHEMA: Record<string, unknown> = {
  name: 'paper_metadata',
  strict: true,
  schema: {
    type: 'object',
    properties: {
      enTitle: { type: 'string' },
      authors: {
        type: 'array',
        items: { type: 'string' },
      },
      zhTitle: { type: 'string' },
      summary: { type: 'string' },
      highlights: {
        type: 'array',
        items: { type: 'string' },
      },
      tags: {
        type: 'array',
        items: { type: 'string' },
      },
    },
    required: ['enTitle', 'authors', 'zhTitle', 'summary', 'highlights', 'tags'],
    additionalProperties: false,
  },
}

export const VLM_LAYOUT_SCHEMA: Record<string, unknown> = {
  name: 'page_layout_refinement',
  strict: false,
  schema: {
    type: 'object',
    properties: {
      regions: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            kind: { type: 'string', enum: ['figure', 'table', 'formula', 'ignore'] },
            xNorm: { type: 'number', minimum: 0, maximum: 1 },
            yNorm: { type: 'number', minimum: 0, maximum: 1 },
            wNorm: { type: 'number', minimum: 0, maximum: 1 },
            hNorm: { type: 'number', minimum: 0, maximum: 1 },
            captionBlockId: { type: 'string' },
          },
          required: ['kind', 'xNorm', 'yNorm', 'wNorm', 'hNorm'],
        },
      },
      reclassify: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            blockId: { type: 'string' },
            kind: {
              type: 'string',
              enum: [
                'title',
                'heading',
                'paragraph',
                'caption',
                'footnote',
                'formula',
                'table',
                'header-footer',
                'list-item',
              ],
            },
            translatable: { type: 'boolean' },
            align: { type: 'string', enum: ['left', 'center', 'right'] },
          },
          required: ['blockId', 'kind'],
        },
      },
      mergeBlockIds: {
        type: 'array',
        items: {
          type: 'array',
          items: { type: 'string' },
        },
      },
      dropBlockIds: {
        type: 'array',
        items: { type: 'string' },
      },
    },
  },
}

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

function asPlainRecord(value: unknown): Record<string, unknown> | null {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return value as Record<string, unknown>
  }
  return null
}

function extractTranslationEntries(parsed: Record<string, unknown>): {
  hasContainer: boolean
  map: Record<string, string>
} {
  if (Array.isArray(parsed.translations)) {
    const out: Record<string, string> = {}
    for (const item of parsed.translations) {
      const rec = asPlainRecord(item)
      if (!rec) continue
      const id = typeof rec.id === 'string' ? rec.id.trim() : ''
      const text = typeof rec.text === 'string' ? rec.text.trim() : ''
      if (id && text) {
        out[id] = text
      }
    }
    return { hasContainer: true, map: out }
  }
  const nested = asPlainRecord(parsed.translations)
  const source = nested ?? parsed
  const out: Record<string, string> = {}
  for (const [k, v] of Object.entries(source)) {
    if (typeof v === 'string' && v.trim()) {
      out[k] = v.trim()
    }
  }
  return { hasContainer: Boolean(nested) || Object.keys(out).length > 0, map: out }
}

/**
 * Parses `{ translations: { "<blockId>": "..." } }` returned by `translatePageBlocksPureLlm`.
 */
export function parseTranslationResponse(raw: string): Record<string, string> {
  const parsed = extractJsonObject(raw)
  if (!parsed) return {}
  return extractTranslationEntries(parsed).map
}

const UNICODE_MATH_SURROGATE_RE = /[\u{1D400}-\u{1D7FF}]/u
const STANDALONE_EQ_NUMBER_RE = /(?<![A-Za-z0-9_\\])\(\d+(?:\.\d+)?\)/
const TRIVIAL_CONNECTIVE_ONLY_RE = /^(?:其中|若|当|否则|满足|对任意|约束条件为|这里|此处)[，,：:。\s]*$/
const ENGLISH_CONNECTIVE_STOP = new Set([
  'where',
  'when',
  'if',
  'for',
  'all',
  'such',
  'that',
  'subject',
  'to',
  'otherwise',
  'and',
  'or',
  'is',
  'are',
  'the',
  'a',
  'an',
  'of',
  'in',
  'with',
  'by',
  'as',
  'let',
  'be',
  'denotes',
  'represents',
  's',
  't',
])

/**
 * Deterministic sanitizer for `.pr-formula-cond-note` below HiDPI display equation crops.
 * Suppresses garbage echoes containing Unicode math alphanumeric surrogates (`\u{1D400}-\u{1D7FF}`),
 * standalone equation numbers `(N)`, trivial empty connectives, or >55% raw formula echo with <6
 * Chinese prose characters, while keeping clean Chinese condition explanations (e.g. `其中 $\pi_{ref}$ 为参考策略`).
 */
export function sanitizeFormulaConditionNote(condZh: string, origText: string): string {
  const trimmed = String(condZh ?? '').trim()
  if (!trimmed) return ''

  const zhMatches = trimmed.match(/[\u4e00-\u9fff]/g)
  const zhCount = zhMatches ? zhMatches.length : 0
  if (zhCount === 0) return ''

  if (TRIVIAL_CONNECTIVE_ONLY_RE.test(trimmed)) return ''
  if (UNICODE_MATH_SURROGATE_RE.test(trimmed)) return ''
  if (STANDALONE_EQ_NUMBER_RE.test(trimmed)) return ''

  if (zhCount < 6) {
    const rawTokens = (String(origText ?? '').match(/[A-Za-z_][A-Za-z0-9_]*|\d+(?:\.\d+)?|=/g) ?? []).filter(
      (tok) => !ENGLISH_CONNECTIVE_STOP.has(tok.toLowerCase()),
    )
    if (rawTokens.length >= 3) {
      const condLower = trimmed.toLowerCase()
      let totalChars = 0
      let matchedChars = 0
      for (const tok of rawTokens) {
        totalChars += tok.length
        if (condLower.includes(tok.toLowerCase())) {
          matchedChars += tok.length
        }
      }
      if (totalChars > 0 && matchedChars / totalChars > 0.55) {
        return ''
      }
    }

    if (trimmed.includes('=') && trimmed.length >= 24) {
      const compact = trimmed.replace(/\s+/g, '')
      const nonZh = compact.replace(/[\u4e00-\u9fff，。；：、（）]/g, '')
      if (compact.length > 0 && nonZh.length / compact.length > 0.78) {
        return ''
      }
    }
  }

  return trimmed
}

export const MAX_TRANSLATION_BLOCK_CHARS = 3500
export const MAX_TRANSLATION_BATCH_BLOCKS = 40
export const MAX_TRANSLATION_BATCH_CHARS = 14000

/**
 * Splits a page's translatable blocks into bounded LLM batches so normal pages run in 1 call
 * while extraordinarily dense OCR/appendix pages never overflow prompt or `maxTokens: 4096` caps.
 */
export function chunkTranslationBlocks(
  blocks: ReadonlyArray<LayoutBlock>,
  maxBlocksPerBatch = MAX_TRANSLATION_BATCH_BLOCKS,
  maxCharsPerBatch = MAX_TRANSLATION_BATCH_CHARS,
): LayoutBlock[][] {
  if (blocks.length === 0) return []
  const chunks: LayoutBlock[][] = []
  let current: LayoutBlock[] = []
  let currentChars = 0

  for (const blk of blocks) {
    const len = Math.min(blk.text.length, MAX_TRANSLATION_BLOCK_CHARS) + 32
    if (
      current.length > 0 &&
      (current.length >= maxBlocksPerBatch || currentChars + len > maxCharsPerBatch)
    ) {
      chunks.push(current)
      current = []
      currentChars = 0
    }
    current.push(blk)
    currentChars += len
  }
  if (current.length > 0) chunks.push(current)
  return chunks
}

/**
 * Strictly calls `DSHApp.llm.complete({ role: 'auxiliary' })` to translate a page's translatable blocks:
 * - Prose / headings / captions / footnotes: natural academic Chinese preserving inline `$...$` math
 * - Formula blocks with condition prose (`kind: 'formula'`, `hasConditionProse: true`):
 *   translates ONLY the English condition note (`where` -> `其中`, `subject to` -> `约束条件为`,
 *   `otherwise` -> `否则`, `for all` -> `对任意`, `such that` -> `满足`, `if` -> `若`) cleanly,
 *   returning `""` if there is no substantive explanatory condition prose!
 * NEVER touches `DSHApp.agent`!
 */
export async function translatePageBlocksPureLlm(
  paperTitle: string,
  page: number,
  blocks: LayoutBlock[],
  signal?: AbortSignal,
  targetLanguage: TargetLanguageCode = 'zh-CN',
): Promise<Record<string, string>> {
  const llm = typeof window !== 'undefined' ? window.DSHApp?.llm : undefined
  if (!llm?.complete) {
    throw new Error('DSH Direct LLM API 不可用，请确认 DSH 本体已运行并已更新至 v0.6+')
  }

  const langLabel = getTargetLanguageInstructionName(targetLanguage)
  const isZhTarget = targetLanguage === 'zh-CN' || targetLanguage === 'zh-TW'
  const safePaperTitle = String(paperTitle ?? '').slice(0, 200)

  const systemPrompt = [
    `你是一位顶尖的学术论文双语排版翻译专家。请将论文页面中的每个内容块准确、精炼地翻译为自然流畅的${langLabel}。`,
    '核心规则：',
    '1. 严格保留所有块 ID（每个对象中的 `id` 字段与输入完全一致），不可合并、遗漏或改名。',
    '2. **行内公式规范**：段落中的行内变量与简短公式使用标准 KaTeX 语法 `$...$` 包裹（如 `$d_k$`、`$O(n^2)$`、`$\\alpha_i$`），确保语法严格合法、无未闭合括号。',
    isZhTarget
      ? '3. **公式条件词翻译（`kind: "formula"`）**：主公式原图已高清保留，对于 `kind: "formula"` 块，**只翻译其中的英文条件说明词句**（不要重复重写或照抄整条公式与公式编号 `(N)`），将 `where` -> `其中`、`subject to` / `s.t.` -> `约束条件为`、`otherwise` -> `否则`、`for all` -> `对任意`、`such that` -> `满足`、`if` -> `若`、`when` -> `当`。若公式块只含公式本身、公式编号或孤立连接词（如单独的 `where,`）而没有真正的解释性条件 prose，请直接返回空字符串 `""`。'
      : `3. **公式条件词翻译（\`kind: "formula"\`）**：主公式原图已高清保留，对于 \`kind: "formula"\` 块，只翻译其中的条件说明词句为${langLabel}（不要重复重写整条公式与公式编号 \`(N)\`）；若无实质性条件说明则返回空字符串 \`""\`。`,
    isZhTarget
      ? '4. **表格标题（`kind: "caption"`）**：自然翻译 `Table N:` / `Figure N:` / `Table N |` 为 `表 N：` / `图 N：`，保留模型名与指标缩写（BLEU, PPL, FLOPs）。'
      : `4. **表格/图表标题（\`kind: "caption"\`）**：自然翻译为${langLabel}，保留编号、模型名与指标缩写（BLEU, PPL, FLOPs）。`,
    '5. 专业术语保持学术规范，常见模型/框架名（Transformer, Attention, LayerNorm, LoRA）保留英文原名；译文紧凑精炼贴合原栏宽。',
    `6. 仅输出合法 JSON：{"translations": [{"id": "<blockId>", "text": "${langLabel}译文"}]}，严禁输出任何多余文字。`,
  ].join('\n')

  const batches = chunkTranslationBlocks(blocks)
  const blockById = new Map<string, LayoutBlock>(blocks.map((b) => [b.id, b]))
  const sanitized: Record<string, string> = {}
  let anyContainer = false

  for (const batch of batches) {
    const payload = batch.map((b) => ({
      id: b.id,
      kind: b.kind,
      text: b.text.slice(0, MAX_TRANSLATION_BLOCK_CHARS),
    }))

    const userPrompt = [
      `论文标题：${safePaperTitle}`,
      `目标语言：${langLabel} (${targetLanguage})`,
      `当前页码：第 ${page} 页`,
      '待翻译块 JSON：',
      JSON.stringify(payload),
    ].join('\n')

    const res = await llm.complete({
      role: 'auxiliary',
      system: systemPrompt,
      prompt: userPrompt,
      json: true,
      jsonSchema: TRANSLATION_JSON_SCHEMA,
      jsonMaxRetries: 2,
      maxTokens: 4096,
      temperature: 0.2,
      signal,
    })

    const structuredObj = asPlainRecord(res?.parsedJson) ?? extractJsonObject(res?.text || '')
    if (!res?.ok && !structuredObj) {
      throw new Error('纯 API 翻译请求未返回有效结果，请点击重试')
    }
    if (!structuredObj) {
      throw new Error('模型未返回合法 JSON 译文结构，请点击重试')
    }

    const { hasContainer, map } = extractTranslationEntries(structuredObj)
    if (hasContainer) anyContainer = true

    for (const [id, text] of Object.entries(map)) {
      const blk = blockById.get(id)
      if (blk && blk.kind === 'formula') {
        if (isZhTarget) {
          const cleanNote = sanitizeFormulaConditionNote(text, blk.text)
          if (cleanNote) sanitized[id] = cleanNote
        } else if (text.trim() && !UNICODE_MATH_SURROGATE_RE.test(text) && !STANDALONE_EQ_NUMBER_RE.test(text)) {
          sanitized[id] = text.trim()
        }
      } else {
        sanitized[id] = text
      }
    }
  }

  const hasNonFormulaBlock = blocks.some((b) => b.kind !== 'formula')
  if (!anyContainer || (Object.keys(sanitized).length === 0 && hasNonFormulaBlock)) {
    throw new Error('模型未返回合法 JSON 译文结构，请点击重试')
  }
  return sanitized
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
    '- `enTitle`: 论文首页的原始准确标题（若原标题为文件名或编号如 `1706.03762v7`，请从首页正文提取真实英文/原始标题）',
    '- `authors`: 论文作者姓名数组（最多 10 人，从首页提取；若无法识别返回空数组 `[]`）',
    '- `zhTitle`: 准确、凝练的中文标题（若原标题已有常用中文译名则采用）',
    '- `summary`: 一句话核心结论（30-65字，直击本文解决什么痛点、核心方法与关键效果）',
    '- `highlights`: 2 到 3 条简明中文要点数组（每条 18-45 字，涵盖核心创新、方法亮点或实验提升）',
    '- `tags`: 2 到 5 个简洁规范的领域/主题标签数组（优先使用简短通用词如 `Transformer`, `Reasoning`, `Agent`, `RL`, `Multimodal`, `Systems`, `LLM`, `Diffusion`, `Efficiency`, `Memory`, `Benchmark`, `Vision` 或 2-4 字中文领域词）',
    '仅输出合法 JSON，不附带额外解释。',
  ].join('\n')

  const userPrompt = [
    `英文标题：${String(paper.title ?? '').slice(0, 240)}`,
    paper.authors.length > 0 ? `作者：${paper.authors.slice(0, 8).join(', ')}` : '',
    paper.arxivId ? `arXiv ID：${paper.arxivId}` : '',
    paper.categories?.length ? `arXiv 分类：${paper.categories.slice(0, 8).join(', ')}` : '',
    paper.abstract ? `摘要：${paper.abstract.slice(0, 1200)}` : '',
    firstPagesText ? `前两页正文摘录：\n${firstPagesText.slice(0, 2200)}` : '',
  ]
    .filter(Boolean)
    .join('\n')

  const res = await llm.complete({
    role: 'auxiliary',
    system: systemPrompt,
    prompt: userPrompt,
    json: true,
    jsonSchema: PAPER_METADATA_JSON_SCHEMA,
    jsonMaxRetries: 2,
    maxTokens: 450,
    temperature: 0.25,
    signal,
  })

  const parsed = asPlainRecord(res?.parsedJson) ?? extractJsonObject(res?.text || '')
  if (!parsed) {
    throw new Error('摘要与标签解析失败，请点击重试')
  }

  const enTitle = typeof parsed.enTitle === 'string' ? parsed.enTitle.trim() : ''
  const authors = Array.isArray(parsed.authors)
    ? parsed.authors
        .map((a) => String(a ?? '').trim())
        .filter((a) => a.length > 0 && a.length <= 80)
        .slice(0, 10)
    : []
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

  return {
    ...(enTitle ? { enTitle } : {}),
    ...(authors.length > 0 ? { authors } : {}),
    zhTitle,
    summary,
    highlights,
    tags,
  }
}

/* ---------------- Hybrid On-Demand VLM Layout Refinement ---------------- */

export type VlmCapabilityState = 'unknown' | 'supported' | 'unsupported'

export type VlmLayoutStatus = 'applied' | 'checked' | 'unsupported' | 'error'

export interface VlmModelChoice {
  provider: string
  model: string
  reasoningEffort?: string
}

export interface VlmLayoutAssistResult {
  refinement: VlmLayoutRefinement | null
  status: VlmLayoutStatus
  modelName?: string
}

const AUXILIARY_ROLE_KEY = '__role:auxiliary__'
const MAX_VLM_FALLBACK_PROBES = 2
const MODELS_CATALOG_CACHE_TTL_MS = 60_000
const VLM_MODEL_ERROR_COOLDOWN_MS = 120_000

const vlmCapabilityByModel = new Map<string, VlmCapabilityState>()
const vlmModelErrorUntil = new Map<string, number>()
const vlmFailedPageKeys = new Set<string>()
let resolvedVisionModel: VlmModelChoice | null | undefined = undefined
let resolvedVisionUsesAuxiliaryRole = false
let vlmAllUnsupported = false
let vlmDiscoveryPromise: Promise<void> | null = null
let cachedModelsCatalog: { fetchedAt: number; data: Record<string, unknown> | null } | null = null

function makeModelKey(sel: Pick<VlmModelChoice, 'provider' | 'model'>): string {
  return `${sel.provider}:${sel.model}`
}

export function getVlmCapabilityState(modelKey?: string): VlmCapabilityState {
  if (modelKey) {
    return vlmCapabilityByModel.get(modelKey) ?? 'unknown'
  }
  if (vlmAllUnsupported) return 'unsupported'
  if (resolvedVisionUsesAuxiliaryRole || resolvedVisionModel) return 'supported'
  for (const state of vlmCapabilityByModel.values()) {
    if (state === 'supported') return 'supported'
  }
  return 'unknown'
}

export function resetVlmCapabilityCache(): void {
  vlmCapabilityByModel.clear()
  vlmModelErrorUntil.clear()
  vlmFailedPageKeys.clear()
  resolvedVisionModel = undefined
  resolvedVisionUsesAuxiliaryRole = false
  vlmAllUnsupported = false
  vlmDiscoveryPromise = null
  cachedModelsCatalog = null
}

function isVisionUnsupportedError(err: unknown): boolean {
  const rec =
    err && typeof err === 'object'
      ? (err as { code?: unknown; status?: unknown; message?: unknown })
      : null
  const code = String(rec?.code ?? '').trim().toUpperCase()
  const status = typeof rec?.status === 'number' ? rec.status : undefined
  const msg = err instanceof Error ? err.message : String(rec?.message ?? err ?? '')

  // Explicitly detect vision/image modality unsupported error codes first
  if (/IMAGE_UNSUPPORTED|UNSUPPORTED_IMAGE|VISION_NOT_SUPPORTED|MULTIMODAL_NOT_SUPPORTED/i.test(code)) {
    return true
  }

  // Never poison VLM capability on transient transport / timeout / abort / upstream 5xx errors
  if (
    /^(?:ABORTED|TIMEOUT|TRANSPORT|RATE_LIMIT|LLM_INVALID_JSON|NETWORK_ERROR|BAD_GATEWAY|SERVICE_UNAVAILABLE)$/.test(
      code,
    )
  ) {
    return false
  }
  if (status !== undefined && [401, 403, 429, 499, 500, 502, 503, 504].includes(status)) {
    return false
  }

  const haystack = `${code} ${msg}`
  return (
    /(?:does\s+not|doesn't|not|cannot|can't|unable\s+to|no)\s+(?:support|accept|handle|process|allow)[\s\S]{0,40}\b(?:image|images|vision|multimodal|image_url|input_image)\b/i.test(
      haystack,
    ) ||
    /\b(?:image|images|image_url|input_image|vision|multimodal)\b[\s\S]{0,40}(?:not\s+supported|unsupported|not\s+allowed|not\s+accepted|only\s+supported\s+by|disabled|disallowed)/i.test(
      haystack,
    ) ||
    /\bunsupported[\s\S]{0,20}\b(?:image|images|vision|multimodal|image_url|input_image)\b/i.test(
      haystack,
    ) ||
    /\b(?:text[\s-]only|only\s+supports?\s+text)\b/i.test(haystack)
  )
}

interface CatalogModelEntry {
  id: string
  name?: string
  description?: string
  supportsVision?: boolean
  vision?: boolean
  multimodal?: boolean
  capabilities?: { vision?: boolean; image?: boolean; multimodal?: boolean }
  modalities?: string[]
  reasoning?: { defaultEffort?: string }
}

interface CatalogGroupEntry {
  id: string
  name?: string
  models?: CatalogModelEntry[]
}

const KNOWN_VISION_MODEL_RE =
  /(?:gemini|gpt-(?!3\.5)|claude|deepseek-v4-pro|(?:^|[-_/])vl(?:$|[-_/0-9])|vision|multimodal)/i
const FAST_VISION_MODEL_RE = /(?:flash|mini|haiku|sonnet|lite|turbo|fast|4o-mini|2\.5-flash|2\.0-flash)/i

function isExplicitVisionFlag(entry: CatalogModelEntry | undefined): boolean {
  if (!entry) return false
  if (entry.supportsVision === true || entry.vision === true || entry.multimodal === true) return true
  if (
    entry.capabilities?.vision === true ||
    entry.capabilities?.image === true ||
    entry.capabilities?.multimodal === true
  ) {
    return true
  }
  if (
    Array.isArray(entry.modalities) &&
    entry.modalities.some((m) => /image|vision/i.test(String(m)))
  ) {
    return true
  }
  return false
}

function isExplicitNonVisionFlag(entry: CatalogModelEntry | undefined): boolean {
  if (!entry) return false
  if (entry.supportsVision === false) return true
  if (entry.capabilities?.vision === false && entry.capabilities?.image === false) return true
  return false
}

function parseModelSelection(value: unknown): VlmModelChoice | null {
  const rec = asPlainRecord(value)
  if (!rec) return null
  const provider = typeof rec.provider === 'string' ? rec.provider.trim() : ''
  const model = typeof rec.model === 'string' ? rec.model.trim() : ''
  if (!provider || !model) return null
  const reasoningEffort =
    typeof rec.reasoningEffort === 'string' && rec.reasoningEffort.trim()
      ? rec.reasoningEffort.trim()
      : undefined
  return reasoningEffort ? { provider, model, reasoningEffort } : { provider, model }
}

async function fetchModelsCatalogCached(): Promise<Record<string, unknown> | null> {
  const now = Date.now()
  if (cachedModelsCatalog && now - cachedModelsCatalog.fetchedAt < MODELS_CATALOG_CACHE_TTL_MS) {
    return cachedModelsCatalog.data
  }
  const llm = typeof window !== 'undefined' ? window.DSHApp?.llm : undefined
  if (!llm?.getModels) return null
  try {
    const res = await llm.getModels()
    const data = asPlainRecord(res)
    cachedModelsCatalog = { fetchedAt: now, data }
    return data
  } catch {
    return cachedModelsCatalog?.data ?? null
  }
}

interface RankedVisionCandidate {
  choice: VlmModelChoice
  key: string
  score: number
}

function collectFallbackVisionCandidates(
  modelsData: Record<string, unknown> | null,
  excludeKeys: Set<string>,
): VlmModelChoice[] {
  if (!modelsData) return []
  const effective = asPlainRecord(modelsData.effective)
  const primary = parseModelSelection(effective?.primary)
  const catalog = asPlainRecord(modelsData.catalog)
  const rawGroups = Array.isArray(catalog?.groups) ? (catalog.groups as CatalogGroupEntry[]) : []

  const catalogByKey = new Map<string, CatalogModelEntry>()
  for (const grp of rawGroups) {
    if (!grp || typeof grp.id !== 'string' || !Array.isArray(grp.models)) continue
    for (const m of grp.models) {
      if (!m || typeof m.id !== 'string') continue
      catalogByKey.set(`${grp.id}:${m.id}`, m)
    }
  }

  const ranked = new Map<string, RankedVisionCandidate>()
  const consider = (choice: VlmModelChoice, entry: CatalogModelEntry | undefined, baseBonus: number) => {
    const key = makeModelKey(choice)
    if (excludeKeys.has(key)) return
    if (vlmCapabilityByModel.get(key) === 'unsupported') return
    if (isExplicitNonVisionFlag(entry)) return

    const explicitVision = isExplicitVisionFlag(entry)
    const haystack = `${choice.provider}/${choice.model} ${entry?.name ?? ''} ${entry?.description ?? ''}`
    const familyVision = KNOWN_VISION_MODEL_RE.test(haystack)
    if (!explicitVision && !familyVision && baseBonus <= 0) return

    let score = baseBonus
    if (explicitVision) score += 100
    else if (familyVision) score += 50
    if (FAST_VISION_MODEL_RE.test(choice.model)) score += 15
    if (vlmCapabilityByModel.get(key) === 'supported') score += 200

    const prev = ranked.get(key)
    if (!prev || score > prev.score) {
      ranked.set(key, { choice, key, score })
    }
  }

  // 1. Check effective primary first (gets priority bonus if vision-capable or not explicitly non-vision)
  if (primary) {
    const pKey = makeModelKey(primary)
    const pEntry = catalogByKey.get(pKey)
    consider(primary, pEntry, 25)
  }

  // 2. Scan catalog groups for vision-capable models (`supportsVision === true` or known multimodal families)
  for (const grp of rawGroups) {
    if (!grp || typeof grp.id !== 'string' || !Array.isArray(grp.models)) continue
    for (const m of grp.models) {
      if (!m || typeof m.id !== 'string') continue
      consider({ provider: grp.id, model: m.id }, m, 0)
    }
  }

  return Array.from(ranked.values())
    .sort((a, b) => b.score - a.score)
    .map((item) => item.choice)
}

/**
 * Resolves the best available vision-capable model for VLM layout assist:
 * 1. Returns cached session vision model if already verified.
 * 2. Prefers effective `auxiliary` model when not marked `'unsupported'`.
 * 3. Falls back to `effective.primary` and `catalog.groups` models with `supportsVision === true`
 *    or well-known multimodal families (`gemini`, `gpt-`, `claude`, `deepseek-v4-pro`, `vl`, `vision`).
 */
export async function resolveVisionModelForVlm(): Promise<VlmModelChoice | null> {
  if (vlmAllUnsupported) return null
  if (resolvedVisionModel && vlmCapabilityByModel.get(makeModelKey(resolvedVisionModel)) !== 'unsupported') {
    return resolvedVisionModel
  }

  const modelsData = await fetchModelsCatalogCached()
  if (!modelsData) return null

  const effective = asPlainRecord(modelsData.effective)
  const aux = parseModelSelection(effective?.auxiliary)
  if (
    aux &&
    vlmCapabilityByModel.get(AUXILIARY_ROLE_KEY) !== 'unsupported' &&
    vlmCapabilityByModel.get(makeModelKey(aux)) !== 'unsupported'
  ) {
    return aux
  }

  const exclude = new Set<string>()
  if (aux) exclude.add(makeModelKey(aux))
  const candidates = collectFallbackVisionCandidates(modelsData, exclude)
  return candidates[0] ?? null
}

const VALID_BLOCK_KINDS = new Set<LayoutBlockKind>([
  'title',
  'heading',
  'paragraph',
  'caption',
  'footnote',
  'formula',
  'table',
  'header-footer',
  'list-item',
])
const VALID_REGION_KINDS = new Set(['figure', 'table', 'formula', 'ignore'])
const VALID_ALIGNS = new Set<TextAlign>(['left', 'center', 'right'])

function validateVlmRefinement(
  raw: Record<string, unknown>,
  validBlockIds: Set<string>,
): VlmLayoutRefinement | null {
  const out: VlmLayoutRefinement = {}

  if (Array.isArray(raw.regions)) {
    const regions: NonNullable<VlmLayoutRefinement['regions']> = []
    for (const item of raw.regions) {
      const rec = asPlainRecord(item)
      if (!rec) continue
      const kind = typeof rec.kind === 'string' ? rec.kind : ''
      if (!VALID_REGION_KINDS.has(kind)) continue
      const xNorm = Number(rec.xNorm)
      const yNorm = Number(rec.yNorm)
      const wNorm = Number(rec.wNorm)
      const hNorm = Number(rec.hNorm)
      if (
        !Number.isFinite(xNorm) ||
        !Number.isFinite(yNorm) ||
        !Number.isFinite(wNorm) ||
        !Number.isFinite(hNorm)
      ) {
        continue
      }
      if (xNorm < -0.02 || yNorm < -0.02 || xNorm >= 1 || yNorm >= 1) continue
      if (wNorm <= 0.01 || hNorm <= 0.01 || wNorm > 1.02 || hNorm > 1.02) continue

      const clampedX = Math.max(0, Math.min(1, xNorm))
      const clampedY = Math.max(0, Math.min(1, yNorm))
      const clampedW = Math.max(0.01, Math.min(1 - clampedX, wNorm))
      const clampedH = Math.max(0.01, Math.min(1 - clampedY, hNorm))
      const captionBlockId =
        typeof rec.captionBlockId === 'string' && validBlockIds.has(rec.captionBlockId)
          ? rec.captionBlockId
          : undefined

      regions.push({
        kind: kind as 'figure' | 'table' | 'formula' | 'ignore',
        xNorm: Math.round(clampedX * 10000) / 10000,
        yNorm: Math.round(clampedY * 10000) / 10000,
        wNorm: Math.round(clampedW * 10000) / 10000,
        hNorm: Math.round(clampedH * 10000) / 10000,
        ...(captionBlockId ? { captionBlockId } : {}),
      })
    }
    if (regions.length > 0) out.regions = regions
  }

  if (Array.isArray(raw.reclassify)) {
    const reclassify: NonNullable<VlmLayoutRefinement['reclassify']> = []
    for (const item of raw.reclassify) {
      const rec = asPlainRecord(item)
      if (!rec) continue
      const blockId = typeof rec.blockId === 'string' ? rec.blockId : ''
      const kind = typeof rec.kind === 'string' ? (rec.kind as LayoutBlockKind) : null
      if (!validBlockIds.has(blockId) || !kind || !VALID_BLOCK_KINDS.has(kind)) continue
      const entry: NonNullable<VlmLayoutRefinement['reclassify']>[number] = { blockId, kind }
      if (typeof rec.translatable === 'boolean') entry.translatable = rec.translatable
      if (typeof rec.align === 'string' && VALID_ALIGNS.has(rec.align as TextAlign)) {
        entry.align = rec.align as TextAlign
      }
      reclassify.push(entry)
    }
    if (reclassify.length > 0) out.reclassify = reclassify
  }

  if (Array.isArray(raw.mergeBlockIds)) {
    const merges: string[][] = []
    for (const grp of raw.mergeBlockIds) {
      if (!Array.isArray(grp)) continue
      const validIds = Array.from(
        new Set(grp.filter((id): id is string => typeof id === 'string' && validBlockIds.has(id))),
      )
      if (validIds.length >= 2) merges.push(validIds)
    }
    if (merges.length > 0) out.mergeBlockIds = merges
  }

  if (Array.isArray(raw.dropBlockIds)) {
    const drops = Array.from(
      new Set(
        raw.dropBlockIds.filter(
          (id): id is string => typeof id === 'string' && validBlockIds.has(id),
        ),
      ),
    )
    if (drops.length > 0) out.dropBlockIds = drops
  }

  if (!out.regions && !out.reclassify && !out.mergeBlockIds && !out.dropBlockIds) {
    return null
  }
  return out
}

export interface RefinePageLayoutWithVlmOptions {
  page: number
  paperTitle: string
  layout: PageLayout
  pageImageDataUrl: string
  signal?: AbortSignal
  timeoutMs?: number
}

function waitForPromiseOrAbort(promise: Promise<void>, signal: AbortSignal): Promise<void> {
  if (signal.aborted) return Promise.resolve()
  return new Promise<void>((resolve) => {
    const onAbort = () => resolve()
    signal.addEventListener('abort', onAbort, { once: true })
    promise.finally(() => {
      signal.removeEventListener('abort', onAbort)
      resolve()
    })
  })
}

/**
 * On-demand Hybrid VLM Layout Assist with per-model capability caching and automatic
 * vision-model fallback discovery:
 * - Tries effective `auxiliary` model first (fast & cheap if multimodal).
 * - If `auxiliary` explicitly reports `IMAGE_UNSUPPORTED`, inspects `DSHApp.llm.getModels()`
 *   (`effective.primary`, then `catalog.groups`) for vision-capable models (`supportsVision === true`
 *   or multimodal families `gemini`, `gpt-`, `claude`, `deepseek-v4-pro`, `vl`, `vision`),
 *   caching the first working vision model for the session.
 * - NEVER poisons VLM capability on transient `502` / `TRANSPORT` / `TIMEOUT` / `ABORTED` errors.
 * - Returns `{ refinement, status, modelName }` and never throws.
 */
export async function refinePageLayoutWithVlmDetailed(
  opts: RefinePageLayoutWithVlmOptions,
): Promise<VlmLayoutAssistResult> {
  if (vlmAllUnsupported) return { refinement: null, status: 'unsupported' }
  const llm = typeof window !== 'undefined' ? window.DSHApp?.llm : undefined
  if (!llm?.complete || !opts.pageImageDataUrl) {
    return { refinement: null, status: 'error' }
  }

  const { page, paperTitle, layout, pageImageDataUrl, signal } = opts
  const pageFailureKey = `${paperTitle}::${page}`
  if (vlmFailedPageKeys.has(pageFailureKey)) {
    return { refinement: null, status: 'error' }
  }

  const timeoutMs = opts.timeoutMs ?? 12000
  const timeoutCtrl = new AbortController()
  let timer: ReturnType<typeof setTimeout> | null = null

  const onParentAbort = () => timeoutCtrl.abort(signal?.reason)
  if (signal) {
    if (signal.aborted) return { refinement: null, status: 'error' }
    signal.addEventListener('abort', onParentAbort, { once: true })
  }
  if (timeoutMs > 0) {
    timer = setTimeout(() => timeoutCtrl.abort(new Error('VLM layout refinement timed out')), timeoutMs)
  }

  // Coalesce concurrent cold-start vision-model discovery so simultaneous pages don't duplicate
  // failing IMAGE_UNSUPPORTED probes against a text-only auxiliary model.
  let ownsDiscovery = false
  let releaseDiscovery = (): void => {}
  const needsInitialDiscovery =
    resolvedVisionModel === undefined && !resolvedVisionUsesAuxiliaryRole && !vlmAllUnsupported

  try {
    if (needsInitialDiscovery) {
      if (vlmDiscoveryPromise) {
        await waitForPromiseOrAbort(vlmDiscoveryPromise, timeoutCtrl.signal)
        if (timeoutCtrl.signal.aborted) return { refinement: null, status: 'error' }
        if (vlmAllUnsupported) return { refinement: null, status: 'unsupported' }
      } else {
        ownsDiscovery = true
        vlmDiscoveryPromise = new Promise<void>((resolve) => {
          releaseDiscovery = resolve
        })
      }
    }

    const safeW = Math.max(1, layout.width)
    const safeH = Math.max(1, layout.height)
    const r4 = (n: number) => Math.round(n * 1000) / 1000

    const compactBlocks = layout.blocks.slice(0, 65).map((b) => ({
      id: b.id,
      kind: b.kind,
      align: b.align ?? 'left',
      box: [r4(b.x / safeW), r4(b.y / safeH), r4(b.width / safeW), r4(b.height / safeH)],
      text: b.text.slice(0, 80),
    }))
    const compactRegions = layout.nonTextRegions.slice(0, 28).map((r) => ({
      id: r.id,
      kind: r.kind,
      box: [r4(r.x / safeW), r4(r.y / safeH), r4(r.width / safeW), r4(r.height / safeH)],
    }))

    const systemPrompt = [
      'You are an academic PDF layout verification assistant. Carefully inspect the rendered page image alongside the candidate text `blocks` and `nonTextRegions` already extracted by PDF.js.',
      'Return strict JSON matching the schema ONLY when you spot genuine layout errors to fix:',
      '1. `regions`: normalized [0..1] boxes (`xNorm, yNorm, wNorm, hNorm`) with `kind` in `"figure" | "table" | "formula" | "ignore"`:',
      '   - Correct any figure/chart/table/algorithm bounding box that clips part of a diagram OR accidentally swallows a separate caption, title, or algorithm header (set `captionBlockId` if a caption block belongs to it).',
      '   - Flag side-by-side algorithms, structured tables, or diagrams explicitly as separate `"table"` (for tables & algorithm pseudocode boxes) or `"figure"` (for plots/diagrams/architecture charts) regions.',
      '   - Use `kind: "ignore"` to remove false-positive figure crops that only cover normal prose or whitespace.',
      '2. `dropBlockIds`: exact existing `blockId`s that are leaked diagram node labels, chart axis ticks, legend fragments inside figures, or page watermarks.',
      '3. `reclassify`: fix misclassified captions (`caption`), display equations (`formula`), section headings (`heading`), running headers/footers (`header-footer`), or horizontal alignment (`align: "left" | "center" | "right"`) on existing `blockId`s.',
      '4. `mergeBlockIds`: groups of existing `blockId`s that belong to a single split formula, caption, or paragraph.',
      'If the existing geometric layout is already accurate, return `{}`.',
      'Only reference exact `blockId`s from the input and output valid JSON only.',
    ].join('\n')

    const userPrompt = JSON.stringify({
      paperTitle: paperTitle.slice(0, 120),
      page,
      columnCount: layout.columnCount,
      blocks: compactBlocks,
      nonTextRegions: compactRegions,
    })

    const validBlockIds = new Set(layout.blocks.map((b) => b.id))

    const runSingleAttempt = async (target: {
      useAuxiliaryRole?: boolean
      model?: VlmModelChoice
      key: string
      label?: string
    }): Promise<VlmLayoutAssistResult> => {
      if (timeoutCtrl.signal.aborted) {
        vlmFailedPageKeys.add(pageFailureKey)
        return { refinement: null, status: 'error', modelName: target.model?.model ?? target.label }
      }
      const cooldownUntil = vlmModelErrorUntil.get(target.key)
      if (cooldownUntil && Date.now() < cooldownUntil) {
        vlmFailedPageKeys.add(pageFailureKey)
        return { refinement: null, status: 'error', modelName: target.model?.model ?? target.label }
      }
      try {
        const res = await llm.complete({
          ...(target.useAuxiliaryRole ? { role: 'auxiliary' as const } : { model: target.model }),
          system: systemPrompt,
          prompt: userPrompt,
          images: [pageImageDataUrl],
          json: true,
          jsonSchema: VLM_LAYOUT_SCHEMA,
          jsonMaxRetries: 1,
          maxTokens: 2048,
          allowImageFallback: false,
          temperature: 0.1,
          signal: timeoutCtrl.signal,
        })

        const actualModel = parseModelSelection(res?.model)
        const actualKey = actualModel ? makeModelKey(actualModel) : target.key
        const modelName = actualModel?.model ?? target.model?.model ?? target.label

        if (res?.imageFallbackUsed) {
          vlmCapabilityByModel.set(target.key, 'unsupported')
          vlmCapabilityByModel.set(actualKey, 'unsupported')
          return { refinement: null, status: 'unsupported', modelName }
        }

        vlmModelErrorUntil.delete(target.key)
        vlmModelErrorUntil.delete(actualKey)
        vlmFailedPageKeys.delete(pageFailureKey)
        vlmCapabilityByModel.set(target.key, 'supported')
        vlmCapabilityByModel.set(actualKey, 'supported')
        if (target.useAuxiliaryRole) {
          resolvedVisionUsesAuxiliaryRole = true
          if (actualModel) resolvedVisionModel = actualModel
        } else {
          resolvedVisionModel = actualModel ?? target.model ?? null
        }

        const parsed = asPlainRecord(res?.parsedJson) ?? extractJsonObject(res?.text || '')
        if (!parsed) {
          return { refinement: null, status: 'checked', modelName }
        }
        const refinement = validateVlmRefinement(parsed, validBlockIds)
        return {
          refinement,
          status: refinement ? 'applied' : 'checked',
          modelName,
        }
      } catch (err) {
        const modelName = target.model?.model ?? target.label
        if (isVisionUnsupportedError(err)) {
          vlmCapabilityByModel.set(target.key, 'unsupported')
          return { refinement: null, status: 'unsupported', modelName }
        }
        vlmModelErrorUntil.set(target.key, Date.now() + VLM_MODEL_ERROR_COOLDOWN_MS)
        vlmFailedPageKeys.add(pageFailureKey)
        return { refinement: null, status: 'error', modelName }
      }
    }

    // Fast path 1: auxiliary role was already verified multimodal in this session
    if (
      resolvedVisionUsesAuxiliaryRole &&
      vlmCapabilityByModel.get(AUXILIARY_ROLE_KEY) !== 'unsupported'
    ) {
      const res = await runSingleAttempt({
        useAuxiliaryRole: true,
        key: AUXILIARY_ROLE_KEY,
        label: resolvedVisionModel?.model,
      })
      if (res.status !== 'unsupported') return res
      resolvedVisionUsesAuxiliaryRole = false
    }

    // Fast path 2: an explicit fallback vision model was already verified in this session
    if (
      resolvedVisionModel &&
      vlmCapabilityByModel.get(makeModelKey(resolvedVisionModel)) !== 'unsupported'
    ) {
      const key = makeModelKey(resolvedVisionModel)
      const res = await runSingleAttempt({
        model: resolvedVisionModel,
        key,
        label: resolvedVisionModel.model,
      })
      if (res.status !== 'unsupported') return res
      resolvedVisionModel = undefined
    }

    // Step 1: Try effective `auxiliary` model first (fast & cheap if multimodal)
    let triedAnyUnsupported = false
    if (vlmCapabilityByModel.get(AUXILIARY_ROLE_KEY) !== 'unsupported') {
      const auxRes = await runSingleAttempt({
        useAuxiliaryRole: true,
        key: AUXILIARY_ROLE_KEY,
      })
      if (auxRes.status !== 'unsupported') return auxRes
      triedAnyUnsupported = true
    } else {
      triedAnyUnsupported = true
    }

    // Step 2: `auxiliary` returned IMAGE_UNSUPPORTED -> auto-discover vision model from catalog
    const modelsData = await fetchModelsCatalogCached()
    const effective = asPlainRecord(modelsData?.effective)
    const auxEffective = parseModelSelection(effective?.auxiliary)
    const excludeKeys = new Set<string>()
    if (auxEffective) {
      const auxEffectiveKey = makeModelKey(auxEffective)
      vlmCapabilityByModel.set(auxEffectiveKey, 'unsupported')
      excludeKeys.add(auxEffectiveKey)
    }

    const candidates = collectFallbackVisionCandidates(modelsData, excludeKeys).slice(
      0,
      MAX_VLM_FALLBACK_PROBES,
    )

    for (const cand of candidates) {
      if (timeoutCtrl.signal.aborted) {
        return { refinement: null, status: 'error' }
      }
      const key = makeModelKey(cand)
      const attempt = await runSingleAttempt({
        model: cand,
        key,
        label: cand.model,
      })
      if (attempt.status === 'applied' || attempt.status === 'checked') {
        return attempt
      }
      if (attempt.status === 'error') {
        // Transient error: do NOT mark VLM globally unsupported
        return attempt
      }
      triedAnyUnsupported = true
    }

    if (triedAnyUnsupported) {
      vlmAllUnsupported = true
      resolvedVisionModel = null
      resolvedVisionUsesAuxiliaryRole = false
    }
    return { refinement: null, status: 'unsupported' }
  } finally {
    if (ownsDiscovery) {
      vlmDiscoveryPromise = null
      releaseDiscovery()
    }
    if (timer) clearTimeout(timer)
    if (signal) signal.removeEventListener('abort', onParentAbort)
  }
}

/**
 * Backward-compatible wrapper around `refinePageLayoutWithVlmDetailed` returning
 * `VlmLayoutRefinement | null`.
 */
export async function refinePageLayoutWithVlm(
  opts: RefinePageLayoutWithVlmOptions,
): Promise<VlmLayoutRefinement | null> {
  const res = await refinePageLayoutWithVlmDetailed(opts)
  return res.refinement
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
