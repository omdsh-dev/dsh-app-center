/**
 * AI Coach Engine for 实战演练 (`rehearsal-coach`):
 *
 * Strictly obeys DSH's two-tier AI architecture:
 *   - Tier 1 (Pure-LLM via `DSHApp.llm.stream` / `DSHApp.llm.complete`):
 *     Zero-session, low-latency voice turn responses, Vision slide frame summarization,
 *     and structured 5-dimension JSON scorecard generation.
 *   - Tier 2 (Hidden-tag `ptc` Agent via `DSHApp.agent.*`):
 *     Deep local repository/codebase inspection to extract sharp technical grill questions.
 *   - Cross-App Interop & DSH Deep Delegation:
 *     `knowledge-studio.searchNotes` / `saveNote`, and `DSHApp.dsh.delegateSession`.
 */
import { buildObsidianReportMarkdown, normalizeScorecardJson } from './analytics.ts'
import type { DshDelegatedSession, DshLlmMessage } from './env.d.ts'
import type {
  RehearsalLanguage,
  RehearsalMode,
  RehearsalScorecard,
  RehearsalSessionRecord,
  RehearsalStrategy,
  RehearsalTurn,
  SlideCard,
  StrictnessLevel,
} from './types.ts'

export interface CoachContextConfig {
  mode: RehearsalMode
  role: string
  strictness: StrictnessLevel
  strategy?: RehearsalStrategy | null
  language: RehearsalLanguage
  stakeholder: string
  materialText: string
  projectGrillBrief?: string
  activeSlide?: SlideCard | null
}

function describeStrictness(strictness: StrictnessLevel): string {
  if (strictness === 'friendly') {
    return '友善引导型：语气鼓励、循序渐进，发现漏洞时给出温和启发再追问。'
  }
  if (strictness === 'pressure') {
    return '高强度压力面型：敏锐打断空泛表述，直指数据缺口、边界条件、架构权衡与反例，追问紧凑犀利，不轻易放过模糊回答。'
  }
  return '资深专家型：专业客观、直奔核心工程/业务细节，每次回答后给出极简点评并立刻抛出下一层深入追问。'
}

function describeLanguage(language: RehearsalLanguage): string {
  if (language === 'en') {
    return 'Respond strictly in natural, crisp spoken English (suitable for live TTS playback).'
  }
  if (language === 'bilingual') {
    return '使用自然口语化的中英双语（保留核心专业英文术语，必要时用英文追问并鼓励候选人双语切换）。'
  }
  return '使用自然、简洁、适合语音朗读的中文口语回应，避免 Markdown 列表符号或冗长套话。'
}

export function buildCoachSystemPrompt(cfg: CoachContextConfig): string {
  const modePrompt =
    cfg.mode === 'interview'
      ? `你正在主持一场针对「${cfg.role || '高级研发工程师'}」岗位的实战模拟面试。`
      : cfg.mode === 'presentation'
        ? `你正在参与一场 PPT / Keynote 演讲彩排，扮演真实听众兼演讲教练。你会结合当前幻灯片画面与大纲，针对论点漏洞、数据可信度与节奏提出尖锐问题。`
        : `你正在进行一场高难度商务/技术汇报与谈判对练，扮演「${cfg.stakeholder || '投资人 / 技术评审委员会'}」。`

  const materialSnippet = (cfg.materialText || '').trim().slice(0, 3600)
  const repoSnippet = (cfg.projectGrillBrief || '').trim().slice(0, 2200)
  const slideBulletsText = cfg.activeSlide?.bullets?.length
    ? cfg.activeSlide.bullets.join('；').slice(0, 600)
    : ''
  const slideVisionText = cfg.activeSlide?.visionSummary
    ? cfg.activeSlide.visionSummary.trim().slice(0, 400)
    : ''
  const slideContext = cfg.activeSlide
    ? [
        `当前正在讲第 ${cfg.activeSlide.index + 1} 页：《${cfg.activeSlide.title.slice(0, 120)}》`,
        slideBulletsText ? `要点：${slideBulletsText}` : '',
        slideVisionText ? `CUA 实时画面识别：${slideVisionText}` : '',
      ]
        .filter(Boolean)
        .join('\n')
    : ''

  const strategyLines = cfg.strategy
    ? [
        `当前策略「${cfg.strategy.name.slice(0, 40)}」人设与追问风格：${cfg.strategy.personaPrompt.slice(0, 1200)}`,
        cfg.strategy.focusAreas.length > 0 ? `重点考察维度：${cfg.strategy.focusAreas.slice(0, 8).join('、')}` : '',
        `单轮建议作答时长：约 ${cfg.strategy.targetSeconds} 秒（超长时及时提醒收束结论）。`,
      ].filter(Boolean)
    : [`风格要求：${describeStrictness(cfg.strictness)}`]

  return [
    modePrompt,
    ...strategyLines,
    `语言要求：${describeLanguage(cfg.language)}`,
    '输出约束（非常重要，因为你的回复会直接通过 TTS 实时朗读）：',
    '1. 保持口语自然、紧凑有力，单次回复控制在 65～130 字（英文 45～95 words）内。',
    '2. 绝对不要输出 Markdown 标题、项目符号、星号或代码块。',
    '3. 每次只提 1 个核心追问或挑战，让演练者能立刻接话作答。',
    materialSnippet ? `\n【演练背景材料 / 简历 / 演讲大纲】\n${materialSnippet}` : '',
    repoSnippet ? `\n【本地项目代码深度提炼拷打要点】\n${repoSnippet}` : '',
    slideContext ? `\n【当前幻灯片上下文】\n${slideContext}` : '',
  ]
    .filter(Boolean)
    .join('\n')
}

/**
 * Cache-preserving chunked turn windowing:
 * Keeps up to `maxTurns` (24) turns completely intact so the prompt prefix stays
 * 100% append-only (maximal LLM Prefix Cache hits). Once exceeded, drops oldest turns
 * in fixed `chunkSize` (8) blocks instead of sliding by 1 every turn (which would
 * invalidate the entire prefix cache on every single turn!).
 */
export function sliceTurnsPreservingPrefixCache<T>(
  turns: readonly T[],
  maxTurns = 24,
  chunkSize = 8,
): T[] {
  if (turns.length <= maxTurns) return Array.from(turns)
  const overflow = turns.length - maxTurns
  const dropCount = Math.ceil(overflow / chunkSize) * chunkSize
  return turns.slice(dropCount)
}

function formatSlideContextNote(slide?: SlideCard | null): string {
  if (!slide) return ''
  const bullets = slide.bullets?.length ? slide.bullets.join('；').slice(0, 600) : ''
  const vision = slide.visionSummary ? slide.visionSummary.trim().slice(0, 400) : ''
  return [
    `[当前幻灯片：第 ${slide.index + 1} 页《${slide.title.slice(0, 120)}》]`,
    bullets ? `要点：${bullets}` : '',
    vision ? `实时画面识别：${vision}` : '',
  ]
    .filter(Boolean)
    .join('\n')
}

export async function generateCoachReplyStream(opts: {
  config: CoachContextConfig
  turns: RehearsalTurn[]
  isOpening?: boolean
  onDelta: (accumulatedText: string) => void
  signal?: AbortSignal
}): Promise<string> {
  const { config, turns, isOpening, onDelta, signal } = opts
  // Keep the system prompt strictly static across slide transitions so LLM Prefix Cache stays warm;
  // dynamic `activeSlide` details are attached to the latest user message instead.
  const system = buildCoachSystemPrompt({ ...config, activeSlide: null })

  const windowedTurns = sliceTurnsPreservingPrefixCache(turns)
  const messages: DshLlmMessage[] = windowedTurns.map((t) => {
    const body = t.text.length > 1500 ? `${t.text.slice(0, 1450)}…[已截断]` : t.text
    return {
      role: t.role === 'coach' ? 'assistant' : 'user',
      content: t.slideTitle ? `[当前幻灯片：${t.slideTitle.slice(0, 80)}] ${body}` : body,
    }
  })

  const activeSlideNote = formatSlideContextNote(config.activeSlide)

  if (isOpening || messages.length === 0) {
    const openingPrompt =
      config.mode === 'interview'
        ? '请直接开始这场模拟面试：用一句话简短开场，然后结合我的简历或项目要点，抛出第一个有区分度的核心问题。'
        : config.mode === 'presentation'
          ? '请作为现场听众开场，提醒我可以开始演讲第一页，并说明你会重点关注论据与时间节奏。'
          : `请以「${config.stakeholder || '评审方'}」身份直接切入正题，提出第一个最关键的质疑或谈判议题。`
    messages.push({
      role: 'user',
      content: activeSlideNote ? `${activeSlideNote}\n\n${openingPrompt}` : openingPrompt,
    })
  } else if (activeSlideNote && messages[messages.length - 1]?.role === 'user') {
    const last = messages[messages.length - 1]!
    messages[messages.length - 1] = {
      ...last,
      content: `${activeSlideNote}\n\n${last.content}`,
    }
  }

  const llm = window.DSHApp?.llm
  if (!llm) {
    const fallback =
      config.mode === 'interview'
        ? `你好，欢迎参加${config.role || '资深工程师'}模拟面试。请先用一分钟介绍你最近最有挑战的一个核心项目，以及你在其中做出的最关键技术权衡。`
        : config.mode === 'presentation'
          ? '听众已就位，请你直接从当前这页开始演讲，我会同步跟踪你的翻页节奏并随时针对关键数据提问。'
          : `你好，作为${config.stakeholder || '评审方'}，时间有限，请直接用三句话告诉我这个方案最核心的投入产出比和最大风险是什么。`
    onDelta(fallback)
    return fallback
  }

  let accumulated = ''
  if (typeof llm.stream === 'function') {
    const res = await llm.stream(
      {
        role: 'primary',
        reasoningEffort: 'low',
        system,
        messages,
        temperature: config.strictness === 'pressure' ? 0.65 : 0.55,
        // Generous ceiling so reasoning models never starve spoken text while prompt keeps replies 65-130 chars
        maxTokens: 2048,
        signal,
      },
      (chunk) => {
        if (signal?.aborted) return
        if (chunk.type === 'text-delta') {
          accumulated += chunk.delta || chunk.text || ''
          onDelta(accumulated)
        } else if (chunk.type === 'done' && chunk.text) {
          accumulated = chunk.text
          onDelta(accumulated)
        }
      },
    )
    if (signal?.aborted) return ''
    return (res.text || accumulated).trim()
  }

  const res = await llm.complete({
    role: 'primary',
    reasoningEffort: 'low',
    system,
    messages,
    temperature: 0.6,
    maxTokens: 2048,
    signal,
  })
  if (signal?.aborted) return ''
  const text = (res.text || '').trim()
  onDelta(text)
  return text
}

/**
 * Robustly extracts a JSON object from raw LLM output that may include
 * prose preambles, markdown code fences, or trailing commentary.
 */
export function extractJsonObject(rawText: string): Record<string, unknown> | null {
  const src = String(rawText || '').trim()
  if (!src) return null

  const tryParse = (candidate: string): Record<string, unknown> | null => {
    try {
      const parsed = JSON.parse(candidate)
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
        ? (parsed as Record<string, unknown>)
        : null
    } catch {
      return null
    }
  }

  const direct = tryParse(src)
  if (direct) return direct

  const fenceMatch = /```(?:json)?\s*([\s\S]*?)```/i.exec(src)
  if (fenceMatch?.[1]) {
    const fenced = tryParse(fenceMatch[1].trim())
    if (fenced) return fenced
  }

  const firstBrace = src.indexOf('{')
  const lastBrace = src.lastIndexOf('}')
  if (firstBrace >= 0 && lastBrace > firstBrace) {
    const sliced = tryParse(src.slice(firstBrace, lastBrace + 1))
    if (sliced) return sliced
  }

  return null
}

/**
 * Vision summary of a captured Keynote / PowerPoint slide via Pure-LLM multimodal input.
 */
export async function summarizeSlideFrameWithVision(
  dataUrl: string,
  slideNumber: number,
): Promise<{ title: string; summary: string; bullets: string[]; suggestedQuestion: string }> {
  const llm = window.DSHApp?.llm
  if (!llm) {
    return {
      title: `实时捕获第 ${slideNumber} 页`,
      summary: '已同步当前演示画面，可继续口头讲解。',
      bullets: ['已捕获实时画面'],
      suggestedQuestion: '针对当前这页的核心论点，能否补充支撑数据或落地风险？',
    }
  }

  try {
    const res = await llm.complete({
      role: 'auxiliary',
      json: true,
      allowImageFallback: true,
      images: [dataUrl],
      maxTokens: 360,
      temperature: 0.2,
      system:
        '你是演讲彩排视觉助手。请分析用户正在展示的幻灯片/屏幕截图，提取本页标题、1句话核心视觉摘要、最多3条关键要点，以及1个听众可能会追问的尖锐问题。严格输出 JSON：{"title":"","summary":"","bullets":[""],"suggestedQuestion":""}',
      prompt: `这是演讲第 ${slideNumber} 页的实时屏幕画面，请简洁提炼中文 JSON。`,
    })
    const parsed =
      res.parsedJson && typeof res.parsedJson === 'object'
        ? (res.parsedJson as Record<string, unknown>)
        : extractJsonObject(res.text || '') || {}
    return {
      title:
        typeof parsed.title === 'string' && parsed.title.trim()
          ? parsed.title.trim()
          : `实时画面第 ${slideNumber} 页`,
      summary:
        typeof parsed.summary === 'string' && parsed.summary.trim()
          ? parsed.summary.trim()
          : '已识别当前幻灯片内容。',
      bullets: Array.isArray(parsed.bullets)
        ? parsed.bullets.map((b: unknown) => String(b).trim()).filter(Boolean).slice(0, 4)
        : [],
      suggestedQuestion:
        typeof parsed.suggestedQuestion === 'string' && parsed.suggestedQuestion.trim()
          ? parsed.suggestedQuestion.trim()
          : '这页的核心结论背后有哪些关键假设？',
    }
  } catch {
    return {
      title: `实时画面第 ${slideNumber} 页`,
      summary: '检测到画面切换并已自动记录本页停留时长。',
      bullets: ['已同步当前幻灯片画面'],
      suggestedQuestion: '关于当前这页展示的内容，你最希望听众记住的一句话是什么？',
    }
  }
}

/**
 * Generates a structured 5-dimension scorecard & turn-by-turn coaching rewrite via Pure-LLM (`json: true`).
 */
export async function evaluateRehearsalScorecard(
  session: RehearsalSessionRecord,
): Promise<RehearsalScorecard> {
  const userTurns = session.turns.filter((t) => t.role === 'user')
  const llm = window.DSHApp?.llm

  if (!llm || userTurns.length === 0) {
    return normalizeScorecardJson({}, session.turns)
  }

  const transcript = session.turns
    .map((t, idx) => {
      if (t.role === 'coach') {
        return `[#${idx + 1} 教练] ${t.text}`
      }
      const wpm = t.metrics?.wpm ?? 0
      const fillers = t.metrics?.fillerCount ?? 0
      const fillerDetail =
        t.metrics?.fillerMatches?.map((f) => `${f.word}×${f.count}`).join(', ') || '无'
      return `[#${idx + 1} 演练者 turnId=${t.id} | 语速=${wpm}字/分 | 填充词=${fillers}(${fillerDetail})${t.slideTitle ? ` | 页=${t.slideTitle}` : ''}] ${t.text}`
    })
    .join('\n')

  const system = [
    '你是顶级面试官与演讲沟通教练。请对完整演练记录做客观、严格、可落地的五维复盘评分。',
    '严格只输出 JSON，格式如下：',
    '{',
    '  "overallScore": 0-100,',
    '  "grade": "S"|"A"|"B+"|"B"|"C",',
    '  "summary": "2-3句专业总评",',
    '  "dimensions": { "logic": 0-100, "depth": 0-100, "conciseness": 0-100, "pacing": 0-100, "adaptability": 0-100 },',
    '  "strengths": ["亮点1", "亮点2", "亮点3"],',
    '  "weaknesses": ["薄弱项1", "薄弱项2"],',
    '  "actionItems": ["可执行训练动作1", "可执行训练动作2", "可执行训练动作3"],',
    '  "turnEvaluations": [',
    '    { "turnId": "必须精确匹配输入中的 turnId", "score": 0-100, "strengths": ["本轮优点"], "gaps": ["本轮不足"], "upgradedAnswer": "可直接照着说的高分升级表达改写（口语化、有数据/结构）" }',
    '  ]',
    '}',
  ].join('\n')

  const boundedTranscript =
    transcript.length > 9000
      ? `${transcript.slice(0, 5600)}\n\n…[中间逐字稿较长，已省略 ${transcript.length - 8600} 字]…\n\n${transcript.slice(transcript.length - 3000)}`
      : transcript

  const prompt = [
    `演练场景：${session.mode} | 角色/听众：${session.role || session.stakeholder} | 严格度：${session.strictness}`,
    session.materialText ? `背景材料摘要：${session.materialText.slice(0, 1200)}` : '',
    '\n【完整逐字稿】',
    boundedTranscript,
  ]
    .filter(Boolean)
    .join('\n')

  try {
    // Scale output budget with turn count so multi-turn rehearsals never truncate mid-JSON
    const maxTokens = Math.min(4096, Math.max(2400, 1400 + userTurns.length * 320))
    const res = await llm.complete({
      role: 'primary',
      json: true,
      jsonMaxRetries: 3,
      system,
      prompt,
      temperature: 0.25,
      maxTokens,
    })
    const parsed =
      res.parsedJson && typeof res.parsedJson === 'object'
        ? res.parsedJson
        : extractJsonObject(res.text || '')
    if (!parsed) {
      return { ...normalizeScorecardJson({}, session.turns), fallbackUsed: true }
    }
    return normalizeScorecardJson(parsed, session.turns)
  } catch {
    return { ...normalizeScorecardJson({}, session.turns), fallbackUsed: true }
  }
}

/**
 * Tier 2: Uses a hidden-tag `ptc` Agent session to inspect a chosen local project repository
 * and distill a deep technical interview grill brief.
 */
export async function analyzeProjectRepoWithAgent(opts: {
  projectPath: string
  role: string
  onStatus?: (msg: string) => void
}): Promise<string> {
  const agent = window.DSHApp?.agent
  if (!agent) {
    throw new Error('DSH Agent 服务暂不可用')
  }

  opts.onStatus?.('正在创建隐藏分析会话并通读项目结构…')
  const created = await agent.createSession({
    preset: 'ptc',
    title: `实战演练·项目深挖 (${opts.projectPath.split('/').pop() || 'repo'})`,
    cwd: opts.projectPath,
    scopeKey: `rehearsal:repo:${opts.projectPath}`,
    hidden: true,
  })
  const sessionId = String(created.sessionId || created.id || '')
  if (!sessionId) throw new Error('未能创建项目分析 Agent 会话')

  opts.onStatus?.('Agent 正在阅读关键代码、架构与潜在风险点…')
  const prompt = [
    `请你快速通读当前目录（${opts.projectPath}）的核心代码、架构入口、配置文件与关键实现，站在「${opts.role || '资深技术面试官'}」的视角，提炼一份用于模拟面试深度拷打的题纲：`,
    '1. 项目一句话架构摘要与核心技术栈',
    '2. 5 个最具区分度的深挖拷打问题（覆盖架构权衡、边界条件、性能瓶颈、并发/可靠性与可维护性）',
    '3. 每个问题标注面试官期待听到的关键证据点',
    '请直接输出清晰简洁的中文 Markdown，控制在 900 字以内。',
  ].join('\n')

  try {
    const waited = await agent.askAndWait(sessionId, prompt, { timeoutMs: 120000 })
    const rawReply = (waited.replyText || '').trim()
    if (!rawReply) return '已完成项目目录扫描，可围绕核心架构与工程权衡展开拷打。'
    return rawReply.length > 6000 ? `${rawReply.slice(0, 5950)}\n…[已截断]` : rawReply
  } finally {
    await agent.deleteSession?.(sessionId).catch(() => {})
  }
}

export interface SuijiNoteSearchItem {
  path: string
  title: string
  snippet: string
  tags: string[]
  updatedAt?: string
}

export async function searchSuijiNotes(query: string): Promise<SuijiNoteSearchItem[]> {
  const caps = window.DSHApp?.capabilities
  if (!caps?.invoke) return []
  const res = await caps.invoke('knowledge-studio', 'searchNotes', { query, limit: 12 })
  if (!res?.ok || !res.result || typeof res.result !== 'object') return []
  const notes = (res.result as { notes?: unknown }).notes
  if (!Array.isArray(notes)) return []
  return notes
    .filter((n): n is SuijiNoteSearchItem => Boolean(n && typeof n === 'object'))
    .map((n) => ({
      path: String(n.path || ''),
      title: String(n.title || '未命名笔记'),
      snippet: String(n.snippet || ''),
      tags: Array.isArray(n.tags) ? n.tags.map(String) : [],
      updatedAt: typeof n.updatedAt === 'string' ? n.updatedAt : undefined,
    }))
}

export async function saveReportToSuiji(
  session: RehearsalSessionRecord,
): Promise<{ path: string; title: string }> {
  const caps = window.DSHApp?.capabilities
  if (!caps?.invoke) {
    throw new Error('跨应用能力调用暂不可用，请确认已安装「随记」并允许跨应用调用。')
  }
  const markdown = buildObsidianReportMarkdown(session)
  const dateStr = new Date().toISOString().slice(0, 10)
  const title = `实战演练复盘-${session.title}-${dateStr}`
  const modeTag =
    session.mode === 'interview'
      ? '模拟面试'
      : session.mode === 'presentation'
        ? '演讲彩排'
        : '汇报谈判'

  const res = await caps.invoke('knowledge-studio', 'saveNote', {
    title,
    folder: '实战演练复盘',
    tags: ['实战演练', modeTag, session.scorecard?.grade ? `评级-${session.scorecard.grade}` : '复盘'],
    ...(session.scorecard?.summary ? { summary: session.scorecard.summary.slice(0, 180) } : {}),
    content: markdown,
  })
  if (!res?.ok) {
    throw new Error(String(res?.error || '保存到随记失败'))
  }
  const result = (res.result || {}) as { path?: string; title?: string }
  return {
    path: String(result.path || `实战演练复盘/${title}.md`),
    title: String(result.title || title),
  }
}

export async function delegateWeaknessTrainingToDsh(
  session: RehearsalSessionRecord,
): Promise<DshDelegatedSession> {
  const dsh = window.DSHApp?.dsh
  if (!dsh?.delegateSession) {
    throw new Error('DSH 深度研究委派能力暂不可用')
  }
  const sc = session.scorecard
  const weaknessText = sc?.weaknesses?.length
    ? sc.weaknesses.map((w, i) => `${i + 1}. ${w}`).join('\n')
    : '结构化表达与边界追问深度'
  const actionText = sc?.actionItems?.length
    ? sc.actionItems.map((a, i) => `${i + 1}. ${a}`).join('\n')
    : '补充高分案例模板与定量指标话术'

  const prompt = [
    `我刚在「实战演练」完成了一场【${session.title}】（场景：${session.mode}，角色/听众：${session.role || session.stakeholder}），综合得分 ${sc?.overallScore ?? '—'}（${sc?.grade ?? '待评'}）。`,
    '',
    '请帮我针对本次暴露出的薄弱项制定一份深度专项补强计划、核心知识清单与高分应答脚本：',
    '### 暴露的薄弱项',
    weaknessText,
    '',
    '### 建议训练动作',
    actionText,
    '',
    session.projectPath ? `相关本地项目目录：${session.projectPath}` : '',
    '请结合具体例子给出可直接背诵/演练的「问题 → 追问树 → 满分答题框架」。',
  ]
    .filter(Boolean)
    .join('\n')

  const res = await dsh.delegateSession({
    title: `实战演练专项补强 · ${session.title}`,
    prompt,
    cwd: session.projectPath || undefined,
    preset: 'ptc',
    contextSummary: sc?.summary || session.title,
    autoOpen: true,
    metadata: {
      sourceApp: 'rehearsal-coach',
      rehearsalSessionId: session.id,
      overallScore: sc?.overallScore,
    },
  })
  if (!res?.ok || !res.session) {
    throw new Error('委派 DSH 专项补强会话失败')
  }
  return res.session
}
