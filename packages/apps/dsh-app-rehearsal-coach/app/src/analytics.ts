/**
 * Pure domain analytics & transformation utilities for 实战演练 (`rehearsal-coach`).
 *
 * Intentionally zero DOM/React dependencies so both browser bundles and
 * `node --test scripts/test-rehearsal-coach.mjs` can import and test directly.
 */
import type {
  RehearsalLanguage,
  RehearsalMode,
  RehearsalScorecard,
  RehearsalSessionRecord,
  RehearsalTurn,
  ScorecardDimensions,
  SlideCard,
  SpeechMetrics,
  TalkingPointItem,
  TurnReplayEvaluation,
} from './types.ts'

const ZH_FILLERS: ReadonlyArray<{ label: string; pattern: RegExp }> = [
  { label: '嗯', pattern: /嗯+/g },
  { label: '呃', pattern: /呃+/g },
  { label: '那个', pattern: /那个/g },
  { label: '然后', pattern: /然后/g },
  { label: '就是说', pattern: /就是说/g },
  { label: '就是', pattern: /就是(?!说)/g },
  { label: '怎么说呢', pattern: /怎么说呢/g },
  { label: '其实吧', pattern: /其实吧/g },
  { label: '对吧', pattern: /对吧/g },
  { label: '的话', pattern: /的话/g },
]

const EN_FILLERS: ReadonlyArray<{ label: string; pattern: RegExp }> = [
  { label: 'um', pattern: /\bum+\b/gi },
  { label: 'uh', pattern: /\buh+\b/gi },
  { label: 'like', pattern: /\blike\b/gi },
  { label: 'you know', pattern: /\byou know\b/gi },
  { label: 'basically', pattern: /\bbasically\b/gi },
  { label: 'actually', pattern: /\bactually\b/gi },
  { label: 'kind of', pattern: /\bkind of\b/gi },
  { label: 'sort of', pattern: /\bsort of\b/gi },
]

export function clampScore(val: unknown, fallback = 75): number {
  const n = Number(val)
  if (!Number.isFinite(n)) return fallback
  return Math.max(0, Math.min(100, Math.round(n)))
}

export function gradeFromScore(score: number): RehearsalScorecard['grade'] {
  if (score >= 92) return 'S'
  if (score >= 84) return 'A'
  if (score >= 76) return 'B+'
  if (score >= 66) return 'B'
  return 'C'
}

/**
 * Counts CJK characters + English words to compute WPM / CPM and detects
 * both Chinese and English filler words.
 */
export function analyzeSpeechTurn(
  text: string,
  durationSec: number,
  language: RehearsalLanguage = 'zh',
): SpeechMetrics {
  const cleaned = String(text || '').trim()
  const cjkChars = (cleaned.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g) || []).length
  const latinWords = (cleaned.replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g, ' ').match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) || []).length
  const totalUnits = cjkChars + latinWords
  const safeDuration = Math.max(1, Number.isFinite(durationSec) && durationSec > 0 ? durationSec : Math.max(3, Math.round(totalUnits / 3.2)))
  const wpm = totalUnits > 0 ? Math.round((totalUnits / safeDuration) * 60) : 0

  const matchMap = new Map<string, number>()
  const detectors =
    language === 'en'
      ? EN_FILLERS
      : language === 'bilingual'
        ? [...ZH_FILLERS, ...EN_FILLERS]
        : [...ZH_FILLERS, ...EN_FILLERS.slice(0, 2)]

  for (const { label, pattern } of detectors) {
    const matches = cleaned.match(pattern)
    if (matches && matches.length > 0) {
      matchMap.set(label, (matchMap.get(label) || 0) + matches.length)
    }
  }

  const fillerMatches = Array.from(matchMap.entries())
    .map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count)
  const fillerCount = fillerMatches.reduce((sum, item) => sum + item.count, 0)

  // Ideal pacing: Chinese ~150-245 chars/min; English ~115-175 words/min
  const isMostlyEnglish = language === 'en' || (latinWords > cjkChars * 1.5 && latinWords >= 8)
  const lowBound = isMostlyEnglish ? 110 : 145
  const highBound = isMostlyEnglish ? 180 : 250
  const pacingStatus: SpeechMetrics['pacingStatus'] =
    wpm < lowBound ? 'slow' : wpm > highBound ? 'fast' : 'ideal'

  return {
    wordCount: totalUnits,
    charCount: cleaned.length,
    durationSec: Math.round(safeDuration),
    wpm,
    fillerCount,
    fillerMatches,
    pacingStatus,
  }
}

/**
 * Splits a user transcript into highlighted segments marking filler words.
 */
export function splitFillerHighlights(text: string): Array<{ text: string; isFiller: boolean }> {
  const src = String(text || '')
  if (!src) return []
  const combined = /(嗯+|呃+|那个|然后|就是说|就是|怎么说呢|其实吧|对吧|的话|\bum+\b|\buh+\b|\byou know\b|\bbasically\b|\bkind of\b|\bsort of\b)/gi
  const parts: Array<{ text: string; isFiller: boolean }> = []
  let lastIndex = 0
  let match: RegExpExecArray | null
  while ((match = combined.exec(src)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ text: src.slice(lastIndex, match.index), isFiller: false })
    }
    parts.push({ text: match[0], isFiller: true })
    lastIndex = match.index + match[0].length
  }
  if (lastIndex < src.length) {
    parts.push({ text: src.slice(lastIndex), isFiller: false })
  }
  return parts
}

/**
 * Generates a real-time subtle micro-coach pacing hint during a speaking turn.
 */
export function computeLiveMicroHint(opts: {
  recordingSec: number
  lastTurnMetrics?: SpeechMetrics | null
  slideSpentSec?: number
  slideTargetSec?: number
  mode: RehearsalMode
}): string {
  const { recordingSec, lastTurnMetrics, slideSpentSec, slideTargetSec, mode } = opts
  if (recordingSec >= 105) {
    const m = Math.floor(recordingSec / 60)
    const s = recordingSec % 60
    return `已说 ${m}分${String(s).padStart(2, '0')}秒，建议立刻收束核心结论`
  }
  if (recordingSec >= 70) {
    return '已超过 1 分钟，注意用「结论先行 + 1-2 个数据支撑」收尾'
  }
  if (mode === 'presentation' && typeof slideSpentSec === 'number' && typeof slideTargetSec === 'number' && slideTargetSec > 0) {
    if (slideSpentSec > slideTargetSec * 1.25) {
      return `当前页已停留 ${formatSecondsMmSs(slideSpentSec)}（超预设 ${formatSecondsMmSs(slideTargetSec)}），建议推进下一页`
    }
  }
  if (lastTurnMetrics) {
    if (lastTurnMetrics.fillerCount >= 4) {
      const top = lastTurnMetrics.fillerMatches[0]?.word || '口头禅'
      return `上一轮出现 ${lastTurnMetrics.fillerCount} 次填充词（高频「${top}」），本轮尝试用短停顿替代`
    }
    if (lastTurnMetrics.pacingStatus === 'fast') {
      return `上一轮语速偏快（${lastTurnMetrics.wpm} 字/分），关键转折处可刻意放慢半拍`
    }
    if (lastTurnMetrics.pacingStatus === 'slow' && lastTurnMetrics.wordCount >= 15) {
      return `上一轮语速偏慢（${lastTurnMetrics.wpm} 字/分），可增强节奏感与笃定度`
    }
  }
  return mode === 'interview'
    ? '建议用 STAR / 金字塔结构作答，优先抛出量化结果'
    : mode === 'presentation'
      ? '先讲本页一句话主旨，再展开数据与过渡到下一页'
      : '先回应对方最关心的收益与风险，再用事实锚定立场'
}

export function formatSecondsMmSs(totalSec: number): string {
  const safe = Math.max(0, Math.floor(Number.isFinite(totalSec) ? totalSec : 0))
  const m = Math.floor(safe / 60)
  const s = safe % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

/**
 * Parses Markdown / plain-text slide outlines into structured `SlideCard[]`.
 * Supports `---` slide separators, `#` / `##` headings, and `Slide N:` / `第N页` markers.
 */
export function parseSlideOutline(rawText: string, defaultTargetSec = 60): SlideCard[] {
  const src = String(rawText || '').replace(/\r\n/g, '\n').trim()
  if (!src) return []

  const hasHr = /^\s*---\s*$/m.test(src)
  let chunks: string[] = []

  if (hasHr) {
    chunks = src
      .split(/^\s*---\s*$/m)
      .map((s) => s.trim())
      .filter(Boolean)
  } else {
    const lines = src.split('\n')
    let current: string[] = []
    for (const line of lines) {
      const isSlideStart =
        /^#{1,3}\s+/.test(line) ||
        /^(?:Slide|Page|P)\s*\d+\s*[:：.\-]/i.test(line.trim()) ||
        /^第\s*\d+\s*[页张节]\s*[:：.\-]?/.test(line.trim())
      if (isSlideStart && current.length > 0) {
        chunks.push(current.join('\n').trim())
        current = [line]
      } else {
        current.push(line)
      }
    }
    if (current.length > 0) chunks.push(current.join('\n').trim())
  }

  return chunks
    .map((chunk, idx): SlideCard => {
      const lines = chunk
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean)
      const firstLine = lines[0] || `第 ${idx + 1} 页`
      const title = firstLine
        .replace(/^#{1,4}\s*/, '')
        .replace(/^(?:Slide|Page|P)\s*\d+\s*[:：.\-]\s*/i, '')
        .replace(/^第\s*\d+\s*[页张节]\s*[:：.\-]?\s*/, '')
        .trim() || `第 ${idx + 1} 页`

      let targetSec = defaultTargetSec
      const timeMatch = /(\d+)\s*(?:s|sec|秒)/i.exec(chunk)
      const minMatch = /(\d+)\s*(?:m|min|分钟)/i.exec(chunk)
      if (minMatch) targetSec = Math.max(15, Math.min(600, Number(minMatch[1]) * 60))
      else if (timeMatch) targetSec = Math.max(15, Math.min(600, Number(timeMatch[1])))

      const bullets: string[] = []
      const noteLines: string[] = []
      for (const line of lines.slice(1)) {
        if (/^(?:备注|讲稿|Notes?|Speaker\s*Notes?)\s*[:：]/i.test(line)) {
          noteLines.push(line.replace(/^(?:备注|讲稿|Notes?|Speaker\s*Notes?)\s*[:：]\s*/i, '').trim())
        } else if (/^[-*•·]\s+/.test(line) || /^\d+[.)、]\s+/.test(line)) {
          bullets.push(line.replace(/^(?:[-*•·]|\d+[.)、])\s+/, '').trim())
        } else {
          noteLines.push(line)
        }
      }

      return {
        index: idx,
        title,
        bullets,
        notes: noteLines.join('\n'),
        targetSec,
        spentSec: 0,
      }
    })
    .filter((s) => s.title || s.bullets.length > 0 || s.notes)
}

/**
 * Extracts initial talking points from a resume, outline, or pitch brief.
 */
export function extractTalkingPoints(rawText: string, slides: SlideCard[] = []): TalkingPointItem[] {
  const seen = new Set<string>()
  const points: TalkingPointItem[] = []
  const pushPoint = (text: string) => {
    const clean = text.replace(/\s+/g, ' ').trim()
    if (!clean || clean.length < 4) return
    const key = clean.toLowerCase()
    if (seen.has(key)) return
    seen.add(key)
    points.push({ id: `tp_${points.length + 1}`, text: clean.slice(0, 72), covered: false })
  }

  if (slides.length > 0) {
    for (const s of slides) {
      pushPoint(`${s.title}${s.bullets[0] ? `：${s.bullets[0]}` : ''}`)
      if (points.length >= 8) break
    }
    return points
  }

  const lines = String(rawText || '')
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)

  // Extract concrete talking-point bullets only (explicitly skip Markdown `# ...` section headings)
  for (const line of lines) {
    if (/^#{1,6}\s+/.test(line) || /^---+$/.test(line)) continue
    if (/^[-*•·]\s+/.test(line)) {
      pushPoint(line.replace(/^[-*•·]\s+/, ''))
    } else if (/^\d+[.)、]\s+/.test(line)) {
      pushPoint(line.replace(/^\d+[.)、]\s+/, ''))
    }
    if (points.length >= 8) break
  }

  if (points.length === 0 && lines.length > 0) {
    const contentLines = lines.filter((line) => !/^#{1,6}\s+/.test(line) && !/^---+$/.test(line))
    for (const line of contentLines.slice(0, 4)) pushPoint(line)
  }
  return points
}

/**
 * Computes a deterministic sampled fingerprint of a base64 image / data URL
 * so CUA slide-sync can detect Keynote/PPT page transitions cheaply before calling Vision LLM.
 */
export function computeVisualFingerprint(dataUrl: string, sampleBins = 48): number[] {
  const raw = String(dataUrl || '')
  const commaIdx = raw.indexOf(',')
  const payload = commaIdx >= 0 ? raw.slice(commaIdx + 1) : raw
  if (payload.length === 0) return new Array<number>(sampleBins).fill(0)

  // Skip fixed PNG/JPEG header bytes (~120 chars) so diffs focus on actual frame content
  const start = Math.min(120, Math.floor(payload.length * 0.05))
  const usable = Math.max(1, payload.length - start)
  const step = Math.max(1, Math.floor(usable / sampleBins))
  const bins: number[] = []

  for (let i = 0; i < sampleBins; i += 1) {
    const offset = start + Math.min(usable - 1, i * step)
    let acc = 0
    const windowLen = Math.min(16, payload.length - offset)
    for (let j = 0; j < windowLen; j += 1) {
      acc = (acc * 31 + payload.charCodeAt(offset + j)) % 997
    }
    bins.push(acc)
  }
  return bins
}

/**
 * Compares two visual fingerprints (or raw dataUrls) and returns normalized diff ratio [0, 1]
 * plus a boolean indicating whether a slide transition occurred.
 */
export function detectSlideChange(
  prevDataUrlOrFp: string | number[] | null | undefined,
  nextDataUrlOrFp: string | number[],
  threshold = 0.22,
): { changed: boolean; diffRatio: number; fingerprint: number[] } {
  const nextFp = Array.isArray(nextDataUrlOrFp)
    ? nextDataUrlOrFp
    : computeVisualFingerprint(nextDataUrlOrFp)

  if (!prevDataUrlOrFp) {
    return { changed: true, diffRatio: 1, fingerprint: nextFp }
  }

  const prevFp = Array.isArray(prevDataUrlOrFp)
    ? prevDataUrlOrFp
    : computeVisualFingerprint(prevDataUrlOrFp)

  if (prevFp.length === 0 || nextFp.length === 0) {
    return { changed: true, diffRatio: 1, fingerprint: nextFp }
  }

  const len = Math.min(prevFp.length, nextFp.length)
  let diffBins = 0
  for (let i = 0; i < len; i += 1) {
    if (Math.abs((prevFp[i] ?? 0) - (nextFp[i] ?? 0)) > 8) {
      diffBins += 1
    }
  }
  const diffRatio = Math.round((diffBins / len) * 1000) / 1000
  return {
    changed: diffRatio >= threshold,
    diffRatio,
    fingerprint: nextFp,
  }
}

/**
 * Compares two downsampled grayscale luminance grids (0..255 per cell, e.g. 16×9 canvas)
 * so CUA slide-sync ignores macOS clock ticks, cursor blinks, and PNG compression avalanches,
 * triggering Vision LLM ONLY on real slide transitions.
 */
export function comparePerceptualGrids(
  prevGrid: readonly number[] | null | undefined,
  nextGrid: readonly number[],
  threshold = 0.14,
  luminanceDelta = 14,
): { changed: boolean; diffRatio: number; fingerprint: number[] } {
  const next = Array.from(nextGrid)
  if (!prevGrid || prevGrid.length === 0 || next.length === 0 || prevGrid.length !== next.length) {
    return { changed: true, diffRatio: 1, fingerprint: next }
  }
  let diffCells = 0
  for (let i = 0; i < next.length; i += 1) {
    if (Math.abs((prevGrid[i] ?? 0) - (next[i] ?? 0)) > luminanceDelta) {
      diffCells += 1
    }
  }
  const diffRatio = Math.round((diffCells / next.length) * 1000) / 1000
  return {
    changed: diffRatio >= threshold,
    diffRatio,
    fingerprint: next,
  }
}

/**
 * Checks which talking points appear to have been addressed in user turns.
 */
export function updateCoveredTalkingPoints(
  points: TalkingPointItem[],
  userTurns: RehearsalTurn[],
): TalkingPointItem[] {
  if (points.length === 0 || userTurns.length === 0) return points
  const combinedText = userTurns
    .filter((t) => t.role === 'user')
    .map((t) => t.text.toLowerCase())
    .join('\n')

  return points.map((pt) => {
    if (pt.covered) return pt
    const keywords = pt.text
      .toLowerCase()
      .split(/[\s,，。：:；;、/()（）【】[\]-]+/)
      .filter((tok) => tok.length >= 2)
    if (keywords.length === 0) return pt
    const hits = keywords.filter((kw) => combinedText.includes(kw)).length
    const ratio = hits / keywords.length
    return ratio >= 0.45 ? { ...pt, covered: true } : pt
  })
}

/**
 * Normalizes untrusted LLM JSON output into a complete, strictly-typed `RehearsalScorecard`.
 */
export function normalizeScorecardJson(
  raw: unknown,
  turns: RehearsalTurn[],
): RehearsalScorecard {
  const obj = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {}
  const rawDims =
    obj.dimensions && typeof obj.dimensions === 'object'
      ? (obj.dimensions as Record<string, unknown>)
      : {}

  const userTurns = turns.filter((t) => t.role === 'user')
  const wpmList = userTurns.map((t) => t.metrics?.wpm || 0).filter((v) => v > 0)
  const avgWpm = wpmList.length > 0 ? Math.round(wpmList.reduce((a, b) => a + b, 0) / wpmList.length) : 0
  const totalFillers = userTurns.reduce((sum, t) => sum + (t.metrics?.fillerCount || 0), 0)

  const pacingFallback =
    avgWpm === 0
      ? 78
      : avgWpm >= 145 && avgWpm <= 245 && totalFillers <= Math.max(3, userTurns.length * 2)
        ? 86
        : 72

  const dimensions: ScorecardDimensions = {
    logic: clampScore(rawDims.logic ?? obj.logic, 78),
    depth: clampScore(rawDims.depth ?? obj.depth, 76),
    conciseness: clampScore(rawDims.conciseness ?? obj.conciseness, 75),
    pacing: clampScore(rawDims.pacing ?? obj.pacing, pacingFallback),
    adaptability: clampScore(rawDims.adaptability ?? obj.adaptability, 77),
  }

  const computedOverall = Math.round(
    (dimensions.logic +
      dimensions.depth +
      dimensions.conciseness +
      dimensions.pacing +
      dimensions.adaptability) /
      5,
  )
  const overallScore =
    typeof obj.overallScore === 'number' && Number.isFinite(obj.overallScore)
      ? clampScore(obj.overallScore, computedOverall)
      : computedOverall

  const toStringList = (val: unknown, fallback: string[]): string[] => {
    if (!Array.isArray(val)) return fallback
    const cleaned = val
      .map((item) => (typeof item === 'string' ? item.trim() : ''))
      .filter(Boolean)
    return cleaned.length > 0 ? cleaned.slice(0, 6) : fallback
  }

  const rawTurnEvals = Array.isArray(obj.turnEvaluations) ? obj.turnEvaluations : []
  const evalMap = new Map<string, Record<string, unknown>>()
  rawTurnEvals.forEach((entry, idx) => {
    if (!entry || typeof entry !== 'object') return
    const rec = entry as Record<string, unknown>
    const key = typeof rec.turnId === 'string' && rec.turnId.trim() ? rec.turnId.trim() : userTurns[idx]?.id
    if (key) evalMap.set(key, rec)
  })

  const turnEvaluations: TurnReplayEvaluation[] = userTurns.map((turn, idx) => {
    const matched = evalMap.get(turn.id) || (rawTurnEvals[idx] as Record<string, unknown> | undefined) || {}
    return {
      turnId: turn.id,
      score: clampScore(matched.score, overallScore),
      strengths: toStringList(matched.strengths, ['回答切入点明确，能够正面回应问题']),
      gaps: toStringList(matched.gaps, ['建议进一步补充量化指标或边界条件权衡']),
      upgradedAnswer:
        typeof matched.upgradedAnswer === 'string' && matched.upgradedAnswer.trim()
          ? matched.upgradedAnswer.trim()
          : `结论先行：围绕核心问题先给出可量化结果，再分「背景约束 → 关键决策 → 复盘指标」三段收束表达。`,
    }
  })

  const validGrades = new Set<RehearsalScorecard['grade']>(['S', 'A', 'B+', 'B', 'C'])
  const grade: RehearsalScorecard['grade'] =
    typeof obj.grade === 'string' && validGrades.has(obj.grade as RehearsalScorecard['grade'])
      ? (obj.grade as RehearsalScorecard['grade'])
      : gradeFromScore(overallScore)

  const summary =
    typeof obj.summary === 'string' && obj.summary.trim()
      ? obj.summary.trim()
      : `本次演练共完成 ${userTurns.length} 轮实战作答，综合得分 ${overallScore} 分（${grade}）。整体表达思路清晰，可在结构化收束与数据佐证上继续强化。`

  return {
    overallScore,
    grade,
    summary,
    dimensions,
    strengths: toStringList(obj.strengths, ['表达态度稳健，能够围绕场景目标持续推进']),
    weaknesses: toStringList(obj.weaknesses, ['部分长回答缺少前置结论句，结尾收束可以更果断']),
    actionItems: toStringList(obj.actionItems, [
      '针对核心追问准备 3 组「结论 + 数据 + 权衡」标准表达模板',
      '刻意减少口头填充词，用 0.5 秒自然停顿替代「嗯/然后」',
    ]),
    avgWpm,
    totalFillers,
    turnEvaluations,
    generatedAt: typeof obj.generatedAt === 'string' && obj.generatedAt ? obj.generatedAt : new Date().toISOString(),
  }
}

/**
 * Exports a completed rehearsal session + scorecard to clean Obsidian Markdown
 * suitable for saving into 随记 (`knowledge-studio.saveNote`).
 */
export function buildObsidianReportMarkdown(session: RehearsalSessionRecord): string {
  const sc = session.scorecard
  const modeLabel =
    session.mode === 'interview'
      ? '模拟面试'
      : session.mode === 'presentation'
        ? 'PPT / Keynote 演讲彩排'
        : '高难度汇报与谈判'
  const lines: string[] = []

  lines.push(`# 实战演练复盘 · ${session.title}`)
  lines.push('')
  lines.push(`- **演练场景**：${modeLabel}`)
  if (session.role) lines.push(`- **目标角色 / 听众**：${session.role}`)
  lines.push(`- **演练时长**：${formatSecondsMmSs(session.durationSec)}`)
  lines.push(`- **实战轮次**：${session.turns.filter((t) => t.role === 'user').length} 轮`)
  if (sc) {
    lines.push(`- **综合评分**：**${sc.overallScore} / 100（${sc.grade}）**`)
    lines.push(`- **平均语速 / 填充词**：${sc.avgWpm || '—'} 字/分 · ${sc.totalFillers} 次填充词`)
  }
  lines.push('')

  if (sc) {
    lines.push('## 核心总评')
    lines.push('')
    lines.push(sc.summary)
    lines.push('')
    lines.push('## 五维能力评分')
    lines.push('')
    lines.push('| 维度 | 得分 |')
    lines.push('| --- | ---: |')
    lines.push(`| 逻辑结构 | ${sc.dimensions.logic} |`)
    lines.push(`| 切题深度 | ${sc.dimensions.depth} |`)
    lines.push(`| 表达精炼 | ${sc.dimensions.conciseness} |`)
    lines.push(`| 语速节奏 | ${sc.dimensions.pacing} |`)
    lines.push(`| 应变能力 | ${sc.dimensions.adaptability} |`)
    lines.push('')

    lines.push('## 亮点与薄弱项')
    lines.push('')
    lines.push('### 做得好的地方')
    sc.strengths.forEach((s) => lines.push(`- ${s}`))
    lines.push('')
    lines.push('### 待补强薄弱项')
    sc.weaknesses.forEach((w) => lines.push(`- ${w}`))
    lines.push('')
    lines.push('### 下一步专项训练清单')
    sc.actionItems.forEach((a) => lines.push(`- [ ] ${a}`))
    lines.push('')
  }

  if (session.slides.length > 0) {
    lines.push('## 幻灯片时间分配')
    lines.push('')
    lines.push('| 页码 | 主题 | 实际用时 | 目标用时 |')
    lines.push('| ---: | --- | ---: | ---: |')
    session.slides.forEach((s) => {
      lines.push(`| P${s.index + 1} | ${s.title} | ${formatSecondsMmSs(s.spentSec)} | ${formatSecondsMmSs(s.targetSec)} |`)
    })
    lines.push('')
  }

  lines.push('## 逐轮复盘与推荐升级表达')
  lines.push('')
  const evalByTurn = new Map((sc?.turnEvaluations || []).map((e) => [e.turnId, e]))
  let roundNo = 0
  for (let i = 0; i < session.turns.length; i += 1) {
    const turn = session.turns[i]
    if (!turn) continue
    if (turn.role === 'coach') {
      lines.push(`> **教练追问**：${turn.text.replace(/\n+/g, ' ')}`)
      lines.push('')
    } else {
      roundNo += 1
      const ev = evalByTurn.get(turn.id) || turn.coaching
      const metaParts: string[] = []
      if (turn.metrics?.wpm) metaParts.push(`${turn.metrics.wpm} 字/分`)
      if (turn.metrics) metaParts.push(`填充词 ${turn.metrics.fillerCount} 次`)
      if (typeof turn.slideIndex === 'number') metaParts.push(`P${turn.slideIndex + 1}`)
      lines.push(`### 第 ${roundNo} 轮作答${metaParts.length > 0 ? `（${metaParts.join(' · ')}）` : ''}`)
      lines.push('')
      lines.push(turn.text)
      lines.push('')
      if (ev) {
        if (ev.strengths?.length) lines.push(`- **亮点**：${ev.strengths.join('；')}`)
        if (ev.gaps?.length) lines.push(`- **改进点**：${ev.gaps.join('；')}`)
        if (ev.upgradedAnswer) {
          lines.push(`- **推荐升级表达**：${ev.upgradedAnswer}`)
        }
        lines.push('')
      }
    }
  }

  return lines.join('\n').trim() + '\n'
}

/**
 * Normalizes a persisted `sessions.json` document into sorted `RehearsalSessionRecord[]`.
 */
export function parseSessionsPayload(raw: unknown): RehearsalSessionRecord[] {
  const list = Array.isArray(raw)
    ? raw
    : raw && typeof raw === 'object' && Array.isArray((raw as { sessions?: unknown }).sessions)
      ? ((raw as { sessions: unknown[] }).sessions)
      : []

  const normalized: RehearsalSessionRecord[] = []
  for (const item of list) {
    if (!item || typeof item !== 'object') continue
    const rec = item as Partial<RehearsalSessionRecord>
    if (typeof rec.id !== 'string' || !rec.id.trim()) continue
    normalized.push({
      id: rec.id,
      projectId: typeof rec.projectId === 'string' && rec.projectId.trim() ? rec.projectId : undefined,
      title: typeof rec.title === 'string' && rec.title.trim() ? rec.title : '未命名演练',
      mode: rec.mode === 'presentation' || rec.mode === 'pitch' ? rec.mode : 'interview',
      role: typeof rec.role === 'string' ? rec.role : '资深工程师',
      strictness: rec.strictness === 'friendly' || rec.strictness === 'pressure' ? rec.strictness : 'senior',
      language: rec.language === 'en' || rec.language === 'bilingual' ? rec.language : 'zh',
      stakeholder: typeof rec.stakeholder === 'string' ? rec.stakeholder : '技术面试官',
      materialTitle: typeof rec.materialTitle === 'string' ? rec.materialTitle : '',
      materialFilePath: typeof rec.materialFilePath === 'string' && rec.materialFilePath.trim() ? rec.materialFilePath : undefined,
      materialText: typeof rec.materialText === 'string' ? rec.materialText : '',
      projectPath: typeof rec.projectPath === 'string' ? rec.projectPath : undefined,
      projectGrillBrief: typeof rec.projectGrillBrief === 'string' ? rec.projectGrillBrief : undefined,
      slides: Array.isArray(rec.slides) ? rec.slides : [],
      talkingPoints: Array.isArray(rec.talkingPoints) ? rec.talkingPoints : [],
      turns: Array.isArray(rec.turns) ? rec.turns : [],
      durationSec: typeof rec.durationSec === 'number' && Number.isFinite(rec.durationSec) ? rec.durationSec : 0,
      createdAt: typeof rec.createdAt === 'string' ? rec.createdAt : new Date().toISOString(),
      updatedAt: typeof rec.updatedAt === 'string' ? rec.updatedAt : new Date().toISOString(),
      scorecard: rec.scorecard ?? null,
      savedToSuijiPath: typeof rec.savedToSuijiPath === 'string' ? rec.savedToSuijiPath : undefined,
      delegatedSessionId: typeof rec.delegatedSessionId === 'string' ? rec.delegatedSessionId : undefined,
    })
  }

  return normalized.sort((a, b) => (Date.parse(b.updatedAt) || 0) - (Date.parse(a.updatedAt) || 0))
}

export function serializeSessionsPayload(sessions: RehearsalSessionRecord[]): string {
  // Strip bulky base64 captured screenshots before persisting sessions.json to keep disk footprint lean
  const compact = sessions.slice(0, 60).map((s) => ({
    ...s,
    slides: s.slides.map(({ capturedDataUrl: _drop, ...rest }) => rest),
  }))
  return JSON.stringify({ version: 1, updatedAt: new Date().toISOString(), sessions: compact }, null, 2)
}
