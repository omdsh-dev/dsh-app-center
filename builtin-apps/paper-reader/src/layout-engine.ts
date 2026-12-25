/**
 * Pure, DOM-free Multi-Column Academic PDF Layout Analysis Engine (v2.1).
 *
 * Key upgrades in v2.1:
 *   - Accurate **Table Region Detection**: identifies multi-column numeric/metric tabular rows
 *     (and rows adjacent to `Table N` captions) and consolidates them into a single `kind: 'table'`
 *     block + linked `NonTextRegion` (`kind: 'table'`) so tables are preserved as razor-sharp
 *     high-DPI plates without shattering into overlapping prose fragments!
 *   - **Formula Preservation + Condition-Word Detection**: flags display equations with
 *     `hasConditionProse` (`where`, `subject to`, `otherwise`, `for all`, `such that`, `if`, `when`)
 *     so complex equations always render cleanly from their high-DPI PDF crop while English
 *     condition prose is translated cleanly underneath!
 *   - **Vertical Overlap Prevention (`resolveVerticalOverlaps`)**: pure band-aware per-column
 *     collision solver eliminating 100% of text-on-table and text-on-formula overlap!
 *   - **Dual-Pane Semantic Box Matching (`matchSemanticRegions`)**: converts a drag box on
 *     EITHER left or right pane into matched prose/formula/table/figure blocks without dumb screenshots!
 */
import type {
  ColumnBound,
  LayoutBlock,
  LayoutBlockKind,
  NonTextRegion,
  PageColumnBounds,
  PageLayout,
  RawTextItem,
} from './types.ts'

interface VisualLine {
  column: -1 | 0 | 1
  x: number
  y: number
  right: number
  bottom: number
  width: number
  height: number
  fontSize: number
  text: string
  items: RawTextItem[]
  isBoldLike: boolean
  isMathFontHeavy: boolean
}

interface RawRowGroup {
  y: number
  bottom: number
  height: number
  x: number
  right: number
  fontSize: number
  items: RawTextItem[]
  /** Number of horizontally separated cell clusters (gaps >= 1.6 * fontSize) */
  cellCount: number
  /** Ratio of cells containing numeric/metric/symbol tokens */
  numericCellRatio: number
  text: string
}

export interface VerticalFlowItem {
  id: string
  column: -1 | 0 | 1
  x: number
  y: number
  width: number
  height: number
}

export interface SemanticMatchResult {
  matchedBlocks: LayoutBlock[]
  matchedRegions: NonTextRegion[]
  summaryLabel: string
  structuredText: string
  needsFigureCrop: boolean
  figureRegion?: NonTextRegion
}

const MATH_SYMBOL_RE = /[∑∏∫∮∂∇≈≠≤≥±×÷∞∈∉⊂⊃∪∩∀∃⇒⇔→←↔αβγδεζηθικλμνξοπρστυφχψωΓΔΘΛΞΠΣΦΨΩ√∝∥⊥∠⋅⊗⊕]/g
const MATH_OP_RE = /[=<>^_{}\[\]|\\~]/g
const CAPTION_START_RE = /^(?:fig(?:ure)?\.?\s*\d+|table\s*\d+|tab\.?\s*\d+|algorithm\s*\d+|listing\s*\d+|图\s*\d+|表\s*\d+)(?:\s*[:：.—–-]|\s*$)/i
const TABLE_CAPTION_RE = /^(?:table\s*\d+|tab\.?\s*\d+|表\s*\d+)(?:\s*[:：.—–-]|\s*$)/i
const MATH_FUNC_EQ_RE = /\b(?:sin|cos|tan|exp|log|ln|softmax|sigmoid|relu|tanh|concat|attention|multihead|head|ffn|layernorm|argmax|argmin)\s*\(/i
const PROSE_STOPWORD_RE = /\b(?:the|and|for|with|that|this|from|are|was|were|have|has|into|our|we|can|each|which|these|those|their|between)\b/gi
const HEADING_START_RE = /^(?:abstract|introduction|related\s+work|background|preliminaries|method(?:ology|s)?|approach|architecture|model|experiments?|evaluation|results?|discussion|limitations?|conclusion(?:s)?|acknowledg(?:e)?ments?|references|appendix|ethical\s+statement|broader\s+impact|\d+(?:\.\d+)*\.?\s+[A-Z]|[A-Z]\.\d+\s+[A-Z])/
const LIST_ITEM_RE = /^(?:•|▪|◦|‣|–|—|-|\*|\(\d+\)|\[\d+\]|\d+[.)])\s+/
const EQUATION_NUM_RE = /\(\d+(?:\.\d+)?\)\s*$/
const MATH_FONT_NAME_RE = /(?:cmmi|cmsy|cmex|msam|msbm|math|symbol|eufr|eusb|stix|cambria.*math)/i
const BOLD_FONT_NAME_RE = /(?:bold|black|heavy|demi|semi|medi|bx\d|mb\d)/i
const CONDITION_PROSE_RE = /\b(?:where|subject\s+to|s\.t\.|otherwise|for\s+all|for\s+any|such\s+that|if|when|provided\s+that|given\s+that)\b/i
const NUMERIC_CELL_RE = /^(?:[-+±]?\d+(?:\.\d+)?%?|\d+(?:\.\d+)?[×x·]\s*10[\^⁻-]*\d+|O\([^)]+\)|[-–—]|N\/A|✓|✗|\d+\/\d+)$/i

function percentile(values: number[], p: number): number {
  if (values.length === 0) return 0
  const sorted = [...values].sort((a, b) => a - b)
  const idx = Math.max(0, Math.min(sorted.length - 1, Math.floor((sorted.length - 1) * p)))
  return sorted[idx]
}

function estimateMedianFontSize(items: RawTextItem[]): number {
  const weights: Array<{ size: number; weight: number }> = []
  let totalWeight = 0
  for (const item of items) {
    const len = item.str.trim().length
    if (len === 0 || item.fontSize <= 1) continue
    const rounded = Math.round(item.fontSize * 2) / 2
    weights.push({ size: rounded, weight: len })
    totalWeight += len
  }
  if (weights.length === 0) return 10
  weights.sort((a, b) => a.size - b.size)
  const half = totalWeight / 2
  let acc = 0
  for (const entry of weights) {
    acc += entry.weight
    if (acc >= half) return entry.size
  }
  return weights[Math.floor(weights.length / 2)].size
}

function detectColumns(
  items: RawTextItem[],
  rawRows: RawRowGroup[],
  pageWidth: number,
  pageHeight: number,
  medianFontSize: number,
): { columnCount: 1 | 2; columnSplitX?: number } {
  // Row-level single-column guard: on 1-column papers (e.g. NeurIPS/arXiv) that contain a dense
  // multi-column table, raw item splitting can be tricked by table cells. Check body prose rows
  // (single continuous run spanning > 52% of page width across the center) first!
  const centerX = pageWidth * 0.5
  let wideContinuousProseRows = 0
  let totalBodyRows = 0
  for (const r of rawRows) {
    const relY = r.y / pageHeight
    if (relY < 0.08 || relY > 0.92) continue
    if (r.fontSize > medianFontSize * 1.4) continue
    const plain = r.text.replace(/\s*\|\s*/g, ' ').trim()
    if (plain.length < 28) continue
    totalBodyRows += 1
    if (
      r.cellCount === 1 &&
      r.right - r.x >= pageWidth * 0.5 &&
      r.x < centerX - pageWidth * 0.08 &&
      r.right > centerX + pageWidth * 0.08
    ) {
      wideContinuousProseRows += 1
    }
  }
  if (totalBodyRows >= 6 && wideContinuousProseRows >= 4 && wideContinuousProseRows / totalBodyRows >= 0.35) {
    return { columnCount: 1 }
  }

  const bodyItems = items.filter((it) => {
    const trimmed = it.str.trim()
    if (trimmed.length < 2) return false
    const relY = it.y / pageHeight
    if (relY < 0.08 || relY > 0.92) return false
    if (it.fontSize > medianFontSize * 1.45) return false
    if (it.width > pageWidth * 0.55) return false
    return true
  })

  if (bodyItems.length < 12) {
    return { columnCount: 1 }
  }

  const minX = pageWidth * 0.42
  const maxX = pageWidth * 0.58
  let bestSplit = pageWidth * 0.5
  let bestScore = -1
  let bestCrossingRatio = 1
  let bestLeftCount = 0
  let bestRightCount = 0

  for (let x = minX; x <= maxX; x += 2) {
    let left = 0
    let right = 0
    let crossing = 0

    for (const it of bodyItems) {
      const rightEdge = it.x + it.width
      if (rightEdge <= x - 2) {
        left += 1
      } else if (it.x >= x + 2) {
        right += 1
      } else {
        crossing += 1
      }
    }

    const total = left + right + crossing
    if (total === 0) continue
    const crossingRatio = crossing / total
    const balance = Math.min(left, right) / Math.max(1, Math.max(left, right))
    const score = (1 - crossingRatio * 3) * (0.5 + 0.5 * balance) * Math.min(left, right)

    if (score > bestScore) {
      bestScore = score
      bestSplit = x
      bestCrossingRatio = crossingRatio
      bestLeftCount = left
      bestRightCount = right
    }
  }

  if (bestLeftCount >= 6 && bestRightCount >= 6 && bestCrossingRatio <= 0.14) {
    let maxLeftEdge = 0
    let minRightEdge = pageWidth
    for (const it of bodyItems) {
      const rightEdge = it.x + it.width
      if (rightEdge <= bestSplit + 1) {
        if (rightEdge > maxLeftEdge) maxLeftEdge = rightEdge
      } else if (it.x >= bestSplit - 1) {
        if (it.x < minRightEdge) minRightEdge = it.x
      }
    }
    const gutterMid =
      minRightEdge > maxLeftEdge && minRightEdge - maxLeftEdge >= 6
        ? (maxLeftEdge + minRightEdge) / 2
        : bestSplit
    return { columnCount: 2, columnSplitX: Math.round(gutterMid * 10) / 10 }
  }

  return { columnCount: 1 }
}

/**
 * Groups raw items into horizontal baseline rows and measures tabular cell structure
 * (horizontally separated cells & numeric/metric token density).
 */
function buildRawRows(items: RawTextItem[]): RawRowGroup[] {
  const sorted = [...items]
    .filter((it) => it.str.trim().length > 0 && it.width >= 0)
    .sort((a, b) => a.y - b.y || a.x - b.x)

  const rawGroups: Array<{ y: number; bottom: number; fontSize: number; items: RawTextItem[] }> = []
  for (const item of sorted) {
    const itemMidY = item.y + item.height * 0.5
    let matched: { y: number; bottom: number; fontSize: number; items: RawTextItem[] } | null = null
    for (let i = rawGroups.length - 1; i >= 0 && i >= rawGroups.length - 12; i -= 1) {
      const row = rawGroups[i]
      const rowMidY = (row.y + row.bottom) * 0.5
      const tol = Math.max(row.fontSize, item.fontSize) * 0.52
      if (Math.abs(itemMidY - rowMidY) <= tol) {
        matched = row
        break
      }
    }
    const itemBottom = item.y + Math.max(item.height, item.fontSize)
    if (matched) {
      matched.items.push(item)
      matched.y = Math.min(matched.y, item.y)
      matched.bottom = Math.max(matched.bottom, itemBottom)
      matched.fontSize = Math.max(matched.fontSize, item.fontSize)
    } else {
      rawGroups.push({
        y: item.y,
        bottom: itemBottom,
        fontSize: item.fontSize,
        items: [item],
      })
    }
  }

  return rawGroups.map((g) => {
    const ordered = [...g.items].sort((a, b) => a.x - b.x)
    const cells: string[] = []
    let curCell = ''
    let x = Infinity
    let right = -Infinity

    for (let i = 0; i < ordered.length; i += 1) {
      const it = ordered[i]
      const prev = i > 0 ? ordered[i - 1] : null
      x = Math.min(x, it.x)
      right = Math.max(right, it.x + it.width)

      if (prev) {
        const gap = it.x - (prev.x + prev.width)
        const cellGapThreshold = Math.max(11, Math.min(prev.fontSize, it.fontSize) * 1.65)
        if (gap >= cellGapThreshold) {
          if (curCell.trim()) cells.push(curCell.trim())
          curCell = it.str
          continue
        }
        const spaceThreshold = Math.max(1.2, Math.min(prev.fontSize, it.fontSize) * 0.16)
        if (gap > spaceThreshold && !curCell.endsWith(' ') && !it.str.startsWith(' ')) {
          curCell += ' '
        }
      }
      curCell += it.str
    }
    if (curCell.trim()) cells.push(curCell.trim())

    const numericCells = cells.filter(
      (c) => NUMERIC_CELL_RE.test(c) || /\d+\.\d+/.test(c) || /O\(/.test(c) || /10\^?/.test(c),
    ).length
    const text = cells.join(' | ')
    return {
      y: g.y,
      bottom: g.bottom,
      height: Math.max(g.fontSize, g.bottom - g.y),
      x,
      right,
      fontSize: g.fontSize,
      items: ordered,
      cellCount: cells.length,
      numericCellRatio: cells.length > 0 ? numericCells / cells.length : 0,
      text,
    }
  })
}

interface DetectedTableBand {
  column: -1 | 0 | 1
  x: number
  y: number
  right: number
  bottom: number
  rows: RawRowGroup[]
  itemSet: Set<RawTextItem>
}

/**
 * Identifies tabular regions (multi-cell data rows, metric tables, or cell rows adjacent to `Table N`
 * captions) BEFORE prose clustering so tables are preserved intact as a single `kind: 'table'` block
 * instead of shattering into scattered overlapping text boxes!
 */
function detectTableBands(
  rows: RawRowGroup[],
  pageWidth: number,
  pageHeight: number,
  columnCount: 1 | 2,
  columnSplitX: number | undefined,
  medianFontSize: number,
): DetectedTableBand[] {
  if (rows.length < 2) return []

  const splitX = columnSplitX ?? pageWidth * 0.5
  const captionRows = rows.filter((r) => TABLE_CAPTION_RE.test(r.text.replace(/\s*\|\s*/g, ' ').trim()))

  const isNearTableCaption = (y: number, bottom: number): boolean =>
    captionRows.some((c) => {
      const gapAbove = y - c.bottom
      const gapBelow = c.y - bottom
      return (gapAbove >= -4 && gapAbove <= 95) || (gapBelow >= -4 && gapBelow <= 95)
    })

  // A row looks tabular if:
  // - It is NOT itself a Table caption / long prose sentence
  // - In 1-column pages: >= 3 distinct cell columns, OR >= 2 cells near a Table caption with short cells
  // - In 2-column pages: >= 3 cells (more than just left+right prose columns!), OR >= 2 cells within ONE column
  const isTabularRow = (r: RawRowGroup): boolean => {
    const plain = r.text.replace(/\s*\|\s*/g, ' ').trim()
    if (TABLE_CAPTION_RE.test(plain) || CAPTION_START_RE.test(plain)) return false
    const relY = r.y / pageHeight
    if (relY < 0.05 || relY > 0.94) return false

    const nearCap = isNearTableCaption(r.y, r.bottom)
    // In 2-column layout, two normal body lines side-by-side produce cellCount === 2 across splitX
    const fitsSingleColumn =
      columnCount === 2 && (r.right <= splitX + 6 || r.x >= splitX - 6)

    if (r.cellCount >= 3) {
      // Reject wide normal prose unless cells are compact or numeric
      const avgCellLen = plain.length / r.cellCount
      return avgCellLen <= 34 || r.numericCellRatio >= 0.25 || nearCap
    }
    if (r.cellCount === 2 && (columnCount === 1 || fitsSingleColumn)) {
      const avgCellLen = plain.length / 2
      if (nearCap && avgCellLen <= 32) return true
      if (r.numericCellRatio >= 0.5 && avgCellLen <= 24) return true
    }
    return false
  }

  const bands: DetectedTableBand[] = []
  let curRows: RawRowGroup[] = []
  let curRowIndices: number[] = []

  const flushBand = () => {
    if (curRows.length === 0) return
    const first = curRows[0]
    const last = curRows[curRows.length - 1]
    const nearCap = isNearTableCaption(first.y, last.bottom)
    const multiCellRows = curRows.filter((r) => r.cellCount >= 3).length
    const numericRows = curRows.filter((r) => r.numericCellRatio >= 0.25).length

    const valid =
      (curRows.length >= 3 && (multiCellRows >= 2 || numericRows >= 2 || nearCap)) ||
      (curRows.length >= 2 && nearCap && (multiCellRows >= 1 || numericRows >= 1))

    if (valid) {
      // Absorb up to 2 short column-header rows sitting immediately above the table body
      // (e.g., multi-row headers like "BLEU / Training Cost (FLOPs)" + "Model" under "Table 2:")
      let bandX = Math.min(...curRows.map((r) => r.x))
      let bandRight = Math.max(...curRows.map((r) => r.right))
      let firstIdx = curRowIndices[0]
      for (let lookback = 0; lookback < 2 && firstIdx > 0; lookback += 1) {
        const cand = rows[firstIdx - 1]
        const topRow = curRows[0]
        const gap = topRow.y - cand.bottom
        const plain = cand.text.replace(/\s*\|\s*/g, ' ').trim()
        const isCapOrHeading =
          CAPTION_START_RE.test(plain) ||
          TABLE_CAPTION_RE.test(plain) ||
          HEADING_START_RE.test(plain)
        const endsLikeSentence = /[.!?。！？]$/.test(plain) && plain.length > 30
        const withinHoriz = cand.x >= bandX - 42 && cand.right <= bandRight + 42
        if (
          !isCapOrHeading &&
          !endsLikeSentence &&
          withinHoriz &&
          plain.length <= 58 &&
          gap >= -6 &&
          gap <= Math.max(medianFontSize * 2.4, 24)
        ) {
          curRows.unshift(cand)
          firstIdx -= 1
          bandX = Math.min(bandX, cand.x)
          bandRight = Math.max(bandRight, cand.right)
        } else {
          break
        }
      }

      const x = Math.min(...curRows.map((r) => r.x))
      const y = Math.min(...curRows.map((r) => r.y))
      const right = Math.max(...curRows.map((r) => r.right))
      const bottom = Math.max(...curRows.map((r) => r.bottom))
      const itemSet = new Set<RawTextItem>()
      for (const r of curRows) {
        for (const it of r.items) itemSet.add(it)
      }
      let col: -1 | 0 | 1 = 0
      if (columnCount === 2) {
        if (right <= splitX + 6) col = 0
        else if (x >= splitX - 6) col = 1
        else col = -1
      }
      bands.push({ column: col, x, y, right, bottom, rows: [...curRows], itemSet })
    }
    curRows = []
    curRowIndices = []
  }

  for (let i = 0; i < rows.length; i += 1) {
    const r = rows[i]
    if (isTabularRow(r)) {
      if (curRows.length > 0) {
        const prev = curRows[curRows.length - 1]
        const gap = r.y - prev.bottom
        if (gap > Math.max(medianFontSize * 2.8, 28)) {
          flushBand()
        }
      }
      curRows.push(r)
      curRowIndices.push(i)
    } else if (curRows.length > 0) {
      // Allow a single short sub-header / horizontal-rule-wrapped row inside a table if immediately followed by another tabular row
      const next = rows[i + 1]
      const prev = curRows[curRows.length - 1]
      const plain = r.text.replace(/\s*\|\s*/g, ' ').trim()
      const isCaption = CAPTION_START_RE.test(plain)
      if (
        !isCaption &&
        next &&
        isTabularRow(next) &&
        r.y - prev.bottom <= Math.max(medianFontSize * 1.8, 18) &&
        next.y - r.bottom <= Math.max(medianFontSize * 1.8, 18) &&
        plain.length <= 60
      ) {
        curRows.push(r)
        curRowIndices.push(i)
      } else {
        flushBand()
      }
    }
  }
  flushBand()

  return bands
}

function buildVisualLines(
  rows: RawRowGroup[],
  excludedItems: Set<RawTextItem>,
  pageWidth: number,
  columnCount: 1 | 2,
  columnSplitX: number | undefined,
): VisualLine[] {
  const lines: VisualLine[] = []
  const splitX = columnSplitX ?? pageWidth * 0.5

  const finalizeSegment = (segItems: RawTextItem[], column: -1 | 0 | 1): VisualLine | null => {
    if (segItems.length === 0) return null
    const ordered = [...segItems].sort((a, b) => a.x - b.x)
    let text = ''
    let x = Infinity
    let y = Infinity
    let right = -Infinity
    let bottom = -Infinity
    let weightedFont = 0
    let charCount = 0
    let boldChars = 0
    let mathFontChars = 0

    for (let i = 0; i < ordered.length; i += 1) {
      const it = ordered[i]
      const prev = i > 0 ? ordered[i - 1] : null
      if (prev) {
        const gap = it.x - (prev.x + prev.width)
        const spaceThreshold = Math.max(1.2, Math.min(prev.fontSize, it.fontSize) * 0.16)
        if (gap > spaceThreshold && !text.endsWith(' ') && !it.str.startsWith(' ')) {
          text += ' '
        }
      }
      text += it.str
      x = Math.min(x, it.x)
      y = Math.min(y, it.y)
      right = Math.max(right, it.x + it.width)
      bottom = Math.max(bottom, it.y + Math.max(it.height, it.fontSize))

      const len = it.str.trim().length
      if (len > 0) {
        weightedFont += it.fontSize * len
        charCount += len
        if (BOLD_FONT_NAME_RE.test(it.fontName)) boldChars += len
        if (MATH_FONT_NAME_RE.test(it.fontName)) mathFontChars += len
      }
    }

    const cleaned = text.replace(/\s+/g, ' ').trim()
    if (!cleaned) return null
    const avgFont = charCount > 0 ? weightedFont / charCount : ordered[0].fontSize
    return {
      column,
      x,
      y,
      right,
      bottom,
      width: Math.max(1, right - x),
      height: Math.max(avgFont, bottom - y),
      fontSize: Math.round(avgFont * 10) / 10,
      text: cleaned,
      items: ordered,
      isBoldLike: charCount > 0 && boldChars / charCount >= 0.65,
      isMathFontHeavy: charCount > 0 && mathFontChars / charCount >= 0.42,
    }
  }

  for (const row of rows) {
    const remaining = row.items.filter((it) => !excludedItems.has(it))
    if (remaining.length === 0) continue

    const ordered = [...remaining].sort((a, b) => a.x - b.x)
    if (columnCount === 1) {
      const line = finalizeSegment(ordered, 0)
      if (line) lines.push(line)
      continue
    }

    const leftItems: RawTextItem[] = []
    const rightItems: RawTextItem[] = []
    let crossesGutter = false

    for (const it of ordered) {
      const rEdge = it.x + it.width
      if (rEdge <= splitX + 3) {
        leftItems.push(it)
      } else if (it.x >= splitX - 3) {
        rightItems.push(it)
      } else {
        crossesGutter = true
      }
    }

    if (!crossesGutter && leftItems.length > 0 && rightItems.length > 0) {
      const maxLeft = Math.max(...leftItems.map((it) => it.x + it.width))
      const minRight = Math.min(...rightItems.map((it) => it.x))
      const gap = minRight - maxLeft
      if (gap < Math.max(10, row.fontSize * 1.1)) {
        crossesGutter = true
      }
    }

    if (crossesGutter) {
      const line = finalizeSegment(ordered, -1)
      if (line) lines.push(line)
    } else {
      const leftLine = finalizeSegment(leftItems, 0)
      const rightLine = finalizeSegment(rightItems, 1)
      if (leftLine) lines.push(leftLine)
      if (rightLine) lines.push(rightLine)
    }
  }

  return lines
}

function computeColumnBounds(
  lines: VisualLine[],
  pageWidth: number,
  pageHeight: number,
  columnCount: 1 | 2,
  columnSplitX: number | undefined,
): PageColumnBounds {
  const defaultMargin = Math.max(28, pageWidth * 0.08)
  const bodyFilter = (l: VisualLine) => {
    const relY = l.y / pageHeight
    return relY >= 0.06 && relY <= 0.94 && l.text.length >= 8
  }

  const measureGroup = (group: VisualLine[], fallbackLeft: number, fallbackRight: number): ColumnBound => {
    const filtered = group.filter(bodyFilter)
    const sample = filtered.length >= 3 ? filtered : group
    if (sample.length === 0) {
      return {
        left: Math.round(fallbackLeft * 10) / 10,
        right: Math.round(fallbackRight * 10) / 10,
        width: Math.round(Math.max(40, fallbackRight - fallbackLeft) * 10) / 10,
      }
    }
    const left = Math.max(12, percentile(sample.map((l) => l.x), 0.12))
    const right = Math.min(pageWidth - 12, percentile(sample.map((l) => l.right), 0.92))
    const safeRight = Math.max(left + 40, right)
    return {
      left: Math.round(left * 10) / 10,
      right: Math.round(safeRight * 10) / 10,
      width: Math.round((safeRight - left) * 10) / 10,
    }
  }

  if (columnCount === 2 && columnSplitX) {
    const gutterHalf = 6
    const col0 = measureGroup(
      lines.filter((l) => l.column === 0),
      defaultMargin,
      columnSplitX - gutterHalf,
    )
    col0.right = Math.min(col0.right, columnSplitX - 4)
    col0.width = Math.round(Math.max(40, col0.right - col0.left) * 10) / 10

    const col1 = measureGroup(
      lines.filter((l) => l.column === 1),
      columnSplitX + gutterHalf,
      pageWidth - defaultMargin,
    )
    col1.left = Math.max(col1.left, columnSplitX + 4)
    col1.width = Math.round(Math.max(40, col1.right - col1.left) * 10) / 10

    const fullLeft = Math.min(col0.left, defaultMargin)
    const fullRight = Math.max(col1.right, pageWidth - defaultMargin)
    const full: ColumnBound = {
      left: Math.round(fullLeft * 10) / 10,
      right: Math.round(fullRight * 10) / 10,
      width: Math.round(Math.max(80, fullRight - fullLeft) * 10) / 10,
    }
    return { full, col0, col1 }
  }

  const col0 = measureGroup(lines, defaultMargin, pageWidth - defaultMargin)
  return { full: col0, col0 }
}

function joinLinesText(lines: VisualLine[]): string {
  let out = ''
  for (let i = 0; i < lines.length; i += 1) {
    const piece = lines[i].text.trim()
    if (!piece) continue
    if (!out) {
      out = piece
      continue
    }
    if (/[a-zA-Z]-$/.test(out) && /^[a-z]/.test(piece)) {
      out = out.slice(0, -1) + piece
    } else {
      out += ' ' + piece
    }
  }
  return out
}

export function estimateMathRatio(text: string, mathFontHeavyLines = 0, totalLines = 1): number {
  const compact = text.replace(/\s+/g, '')
  if (!compact) return 0
  const symMatches = compact.match(MATH_SYMBOL_RE) ?? []
  const opMatches = compact.match(MATH_OP_RE) ?? []
  const words = text.match(/[A-Za-z]{3,}/g) ?? []
  const wordChars = words.reduce((acc, w) => acc + w.length, 0)
  const symbolScore = (symMatches.length * 2.4 + opMatches.length * 1.3) / compact.length
  const fontScore = totalLines > 0 ? mathFontHeavyLines / totalLines : 0
  const lowProseBoost = wordChars / compact.length < 0.32 && (symMatches.length + opMatches.length) >= 2 ? 0.35 : 0
  const eqNumBoost = EQUATION_NUM_RE.test(text) && compact.length < 120 ? 0.25 : 0
  const stopwords = text.match(PROSE_STOPWORD_RE) ?? []
  const eqCount = (text.match(/=/g) ?? []).length
  const funcEqBoost =
    eqCount >= 1 &&
    MATH_FUNC_EQ_RE.test(text) &&
    stopwords.length <= 1 &&
    !/[.!?]$/.test(text.trim()) &&
    compact.length < 180
      ? 0.42
      : 0
  return Math.min(1, Math.round((symbolScore + fontScore * 0.55 + lowProseBoost + eqNumBoost + funcEqBoost) * 100) / 100)
}

export function hasEnglishConditionProse(text: string): boolean {
  return CONDITION_PROSE_RE.test(text)
}

function classifyBlock(
  lines: VisualLine[],
  text: string,
  pageNumber: number,
  pageWidth: number,
  pageHeight: number,
  medianFontSize: number,
  bounds: { x: number; y: number; width: number; height: number },
): { kind: LayoutBlockKind; mathRatio: number; translatable: boolean; hasConditionProse?: boolean } {
  const avgFont = lines.reduce((sum, l) => sum + l.fontSize, 0) / lines.length
  const mathHeavyLines = lines.filter((l) => l.isMathFontHeavy).length
  const mathRatio = estimateMathRatio(text, mathHeavyLines, lines.length)
  const relY = bounds.y / pageHeight
  const relBottom = (bounds.y + bounds.height) / pageHeight

  // Page header / footer / standalone page number
  if (
    (relY < 0.055 || relBottom > 0.945) &&
    lines.length <= 2 &&
    text.length <= 120 &&
    avgFont <= medianFontSize * 1.05
  ) {
    return { kind: 'header-footer', mathRatio, translatable: false }
  }
  if (/^\d{1,4}$/.test(text.trim()) && (relY < 0.09 || relBottom > 0.91)) {
    return { kind: 'header-footer', mathRatio, translatable: false }
  }

  // Title on Page 1
  if (pageNumber === 1 && relY < 0.28 && avgFont >= medianFontSize * 1.32 && lines.length <= 4) {
    return { kind: 'title', mathRatio, translatable: true }
  }

  // Display formula / equation block:
  // ALWAYS preserved as a razor-sharp HiDPI equation crop so complex LaTeX fonts NEVER break;
  // ONLY marked `translatable: true` when it contains English condition prose (`where`, `subject to`, `otherwise`, etc.)
  // so ONLY the condition note gets translated cleanly below the equation crop!
  const wordCount = (text.match(/[A-Za-z]{3,}/g) ?? []).length
  if (
    mathRatio >= 0.42 ||
    (mathRatio >= 0.28 && wordCount <= 5 && lines.length <= 4) ||
    (EQUATION_NUM_RE.test(text) && wordCount <= 10 && lines.length <= 3)
  ) {
    const cond = hasEnglishConditionProse(text)
    return { kind: 'formula', mathRatio, translatable: cond, hasConditionProse: cond }
  }

  // Figure / Table / Algorithm caption
  if (CAPTION_START_RE.test(text)) {
    return { kind: 'caption', mathRatio, translatable: true }
  }

  // Section heading
  const allBold = lines.every((l) => l.isBoldLike)
  if (
    lines.length <= 2 &&
    text.length <= 110 &&
    (avgFont >= medianFontSize * 1.12 || (allBold && text.length <= 80) || HEADING_START_RE.test(text)) &&
    !text.endsWith('.')
  ) {
    return { kind: 'heading', mathRatio, translatable: true }
  }

  // Footnote
  if (relY > 0.78 && avgFont <= medianFontSize * 0.88) {
    return { kind: 'footnote', mathRatio, translatable: true }
  }

  // List item
  if (LIST_ITEM_RE.test(text)) {
    return { kind: 'list-item', mathRatio, translatable: true }
  }

  const isTinyLabel = text.length <= 3 && bounds.width < pageWidth * 0.08 && lines.length === 1
  return {
    kind: 'paragraph',
    mathRatio,
    translatable: !isTinyLabel,
  }
}

/**
 * Absorbs tiny math fraction denominators / subscripts / superscripts (e.g. `dk` under `\sqrt{d_k}`,
 * `i=1`, `Pd`) back into their vertically overlapping/adjacent parent visual line so inline fractions
 * never split a paragraph in two and display equations keep their denominator inside the formula crop!
 */
function mergeOrphanMathFragments(
  lines: VisualLine[],
  medianFontSize: number,
  pageWidth: number,
): VisualLine[] {
  if (lines.length <= 1) return lines
  const ordered = [...lines].sort((a, b) => a.y - b.y || a.x - b.x)
  const absorbed = new Set<number>()

  for (let i = 0; i < ordered.length; i += 1) {
    const frag = ordered[i]
    const clean = frag.text.trim()
    // Must be a tiny short fragment (not a page number or heading or full sentence)
    if (clean.length === 0 || clean.length > 8) continue
    if (/^\d{1,4}$/.test(clean)) continue
    if (frag.width > pageWidth * 0.14) continue
    if (frag.fontSize > medianFontSize * 0.96) continue

    let bestTarget = -1
    let bestScore = Infinity

    for (let j = 0; j < ordered.length; j += 1) {
      if (j === i || absorbed.has(j)) continue
      const host = ordered[j]
      if (host.column !== frag.column) continue
      if (host.text.trim().length <= clean.length + 2) continue
      // Host must horizontally cover or sit near the fragment
      if (frag.right < host.x - 16 || frag.x > host.right + 16) continue
      // Vertical proximity: overlapping or directly below/above within ~0.65 * medianFontSize
      const gapBelowHost = frag.y - host.bottom
      const gapAboveHost = host.y - frag.bottom
      const overlapY = Math.min(frag.bottom, host.bottom) - Math.max(frag.y, host.y)
      const dist = overlapY >= 0 ? -overlapY : Math.max(gapBelowHost, gapAboveHost)
      if (dist <= medianFontSize * 0.65) {
        // Prefer the line immediately above (typical for fraction denominators like `dk`)
        const penalty = gapAboveHost > 0 ? 3 : 0
        if (dist + penalty < bestScore) {
          bestScore = dist + penalty
          bestTarget = j
        }
      }
    }

    if (bestTarget >= 0) {
      const host = ordered[bestTarget]
      host.items = [...host.items, ...frag.items]
      host.x = Math.min(host.x, frag.x)
      host.y = Math.min(host.y, frag.y)
      host.right = Math.max(host.right, frag.right)
      host.bottom = Math.max(host.bottom, frag.bottom)
      host.width = Math.max(1, host.right - host.x)
      host.height = Math.max(host.fontSize, host.bottom - host.y)
      // Preserve trailing equation number `(1)` at the end so equation classification stays accurate
      const eqTail = host.text.match(/\s*(\(\d+(?:\.\d+)?\))\s*$/)
      if (eqTail && eqTail.index !== undefined) {
        const bodyPart = host.text.slice(0, eqTail.index).trim()
        host.text = `${bodyPart} ${clean} ${eqTail[1]}`.replace(/\s+/g, ' ').trim()
      } else {
        host.text = `${host.text} ${clean}`.replace(/\s+/g, ' ').trim()
      }
      absorbed.add(i)
    }
  }

  return ordered.filter((_, idx) => !absorbed.has(idx))
}

function clusterColumnLines(
  colLines: VisualLine[],
  medianFontSize: number,
  colBound: ColumnBound,
): VisualLine[][] {
  if (colLines.length === 0) return []
  const ordered = [...colLines].sort((a, b) => a.y - b.y || a.x - b.x)
  const colLeft = colBound.left
  const colExpectedWidth = Math.max(80, colBound.width)

  const clusters: VisualLine[][] = []
  let current: VisualLine[] = [ordered[0]]

  for (let i = 1; i < ordered.length; i += 1) {
    const prev = current[current.length - 1]
    const next = ordered[i]
    const verticalGap = next.y - prev.bottom
    const refFont = Math.max(prev.fontSize, next.fontSize, medianFontSize)
    const fontRatio = Math.max(prev.fontSize, next.fontSize) / Math.max(1, Math.min(prev.fontSize, next.fontSize))

    const largeGap = verticalGap > Math.max(refFont * 0.75, 7.5)
    const fontJump = fontRatio >= 1.16
    const boldBoundary = prev.isBoldLike !== next.isBoldLike && prev.text.length < 75
    const startsCaption = CAPTION_START_RE.test(next.text)
    const startsHeading =
      HEADING_START_RE.test(next.text) &&
      next.text.length < 90 &&
      (next.isBoldLike || next.fontSize > medianFontSize * 1.05)
    const startsList = LIST_ITEM_RE.test(next.text)
    const prevEndedSentence = /[.!?:。！？]$/.test(prev.text)
    const prevWasShortLine = prev.width < colExpectedWidth * 0.64
    const nextIndented = next.x - colLeft > refFont * 1.15 && Math.abs(next.x - prev.x) > refFont * 0.9
    const horizontalDisjoint = next.right < prev.x - 14 || next.x > prev.right + 14
    const mathTransition = prev.isMathFontHeavy !== next.isMathFontHeavy && verticalGap > refFont * 0.4
    const prevIsDisplayEq =
      EQUATION_NUM_RE.test(prev.text) ||
      (prev.x - colLeft > refFont * 2.5 && estimateMathRatio(prev.text, prev.isMathFontHeavy ? 1 : 0, 1) >= 0.38)
    const nextIsDisplayEq =
      EQUATION_NUM_RE.test(next.text) ||
      (next.x - colLeft > refFont * 2.5 && estimateMathRatio(next.text, next.isMathFontHeavy ? 1 : 0, 1) >= 0.38)
    const eqBoundary = prevIsDisplayEq !== nextIsDisplayEq

    const shouldSplit =
      largeGap ||
      fontJump ||
      boldBoundary ||
      startsCaption ||
      startsHeading ||
      startsList ||
      horizontalDisjoint ||
      mathTransition ||
      eqBoundary ||
      (nextIndented && prevEndedSentence) ||
      (prevWasShortLine && prevEndedSentence && verticalGap > refFont * 0.32)

    if (shouldSplit) {
      clusters.push(current)
      current = [next]
    } else {
      current.push(next)
    }
  }
  clusters.push(current)
  return clusters
}

function detectNonTextRegions(
  blocks: LayoutBlock[],
  pageWidth: number,
  pageHeight: number,
  columnCount: 1 | 2,
  columnSplitX: number | undefined,
): NonTextRegion[] {
  const regions: NonTextRegion[] = []
  let idx = 1

  // 1. Register each table & formula block as a linked HiDPI visual crop region
  for (const b of blocks) {
    if ((b.kind === 'formula' || b.kind === 'table') && b.height >= 10 && b.width >= 20) {
      const padX = b.kind === 'table' ? 10 : 8
      const padY = b.kind === 'table' ? 8 : 6
      regions.push({
        id: `nt-${b.page}-${idx++}`,
        x: Math.max(0, b.x - padX),
        y: Math.max(0, b.y - padY),
        width: Math.min(pageWidth - Math.max(0, b.x - padX), b.width + padX * 2),
        height: Math.min(pageHeight - Math.max(0, b.y - padY), b.height + padY * 2),
        kind: b.kind,
        blockId: b.id,
      })
    }
  }

  // 2. Scan vertical whitespace gaps for pure figures/charts (ignoring tiny diagram node labels)
  const isDiagramLabelFragment = (b: LayoutBlock): boolean =>
    b.kind === 'paragraph' && b.lineCount === 1 && b.text.length <= 24 && b.width < pageWidth * 0.28

  const contentBlocks = blocks.filter((b) => b.kind !== 'header-footer' && !isDiagramLabelFragment(b))
  const marginX = Math.max(24, pageWidth * 0.055)
  const topBound = pageHeight * 0.06
  const bottomBound = pageHeight * 0.94

  const overlapsExistingCrop = (x: number, y: number, w: number, h: number) =>
    regions.some((r) => {
      const ix = Math.max(0, Math.min(x + w, r.x + r.width) - Math.max(x, r.x))
      const iy = Math.max(0, Math.min(y + h, r.y + r.height) - Math.max(y, r.y))
      return ix * iy > 160
    })

  const pushFigureIfClear = (page: number, x: number, y: number, width: number, height: number) => {
    if (overlapsExistingCrop(x, y, width, height)) return
    regions.push({
      id: `nt-${page}-${idx++}`,
      x,
      y,
      width,
      height,
      kind: 'figure',
    })
  }

  const scanBand = (bandBlocks: LayoutBlock[], bandX: number, bandW: number) => {
    const sorted = [...bandBlocks].sort((a, b) => a.y - b.y)
    let cursorY = topBound
    for (const b of sorted) {
      const gap = b.y - cursorY
      if (gap >= 52) {
        pushFigureIfClear(b.page, bandX, cursorY + 4, bandW, gap - 8)
      }
      cursorY = Math.max(cursorY, b.y + b.height)
    }
    const tailGap = bottomBound - cursorY
    if (tailGap >= 64) {
      pushFigureIfClear(contentBlocks[0]?.page ?? 1, bandX, cursorY + 4, bandW, tailGap - 8)
    }
  }

  if (columnCount === 2 && columnSplitX) {
    const fullWidthBlocks = contentBlocks.filter((b) => b.column === -1)
    const leftBlocks = [...fullWidthBlocks, ...contentBlocks.filter((b) => b.column === 0)]
    const rightBlocks = [...fullWidthBlocks, ...contentBlocks.filter((b) => b.column === 1)]

    const allSorted = [...contentBlocks].sort((a, b) => a.y - b.y)
    const fullGaps: Array<{ y1: number; y2: number }> = []
    let prevBottom = topBound
    for (const b of allSorted) {
      if (b.y - prevBottom >= 60) {
        fullGaps.push({ y1: prevBottom + 4, y2: b.y - 4 })
        pushFigureIfClear(b.page, marginX, prevBottom + 4, pageWidth - marginX * 2, b.y - prevBottom - 8)
      }
      prevBottom = Math.max(prevBottom, b.y + b.height)
    }

    const overlapsFullGap = (y1: number, y2: number) =>
      fullGaps.some((g) => Math.min(g.y2, y2) - Math.max(g.y1, y1) > 20)

    const scanCol = (colBlocks: LayoutBlock[], bx: number, bw: number) => {
      const sorted = [...colBlocks].sort((a, b) => a.y - b.y)
      let cur = topBound
      for (const b of sorted) {
        const gap = b.y - cur
        if (gap >= 52 && !overlapsFullGap(cur, b.y)) {
          pushFigureIfClear(b.page, bx, cur + 4, bw, gap - 8)
        }
        cur = Math.max(cur, b.y + b.height)
      }
    }

    scanCol(leftBlocks, marginX, Math.max(40, columnSplitX - marginX - 4))
    scanCol(rightBlocks, columnSplitX + 4, Math.max(40, pageWidth - marginX - (columnSplitX + 4)))
  } else {
    scanBand(contentBlocks, marginX, Math.max(60, pageWidth - marginX * 2))
  }

  return regions
}

export function analyzePageLayout(
  items: RawTextItem[],
  pageWidth: number,
  pageHeight: number,
  pageNumber: number,
): PageLayout {
  const safeW = Math.max(100, pageWidth)
  const safeH = Math.max(100, pageHeight)
  const fallbackBound: ColumnBound = {
    left: Math.round(safeW * 0.08),
    right: Math.round(safeW * 0.92),
    width: Math.round(safeW * 0.84),
  }

  if (!items || items.length === 0) {
    return {
      page: pageNumber,
      width: safeW,
      height: safeH,
      columnCount: 1,
      columnBounds: { full: fallbackBound, col0: fallbackBound },
      medianFontSize: 10,
      blocks: [],
      nonTextRegions: [
        {
          id: `nt-${pageNumber}-full`,
          x: safeW * 0.04,
          y: safeH * 0.04,
          width: safeW * 0.92,
          height: safeH * 0.92,
          kind: 'figure',
        },
      ],
    }
  }

  const medianFontSize = estimateMedianFontSize(items)
  const rawRows = buildRawRows(items)
  const { columnCount, columnSplitX } = detectColumns(items, rawRows, safeW, safeH, medianFontSize)

  // Detect tabular regions BEFORE prose line building so tables never shatter into scattered text boxes
  const tableBands = detectTableBands(rawRows, safeW, safeH, columnCount, columnSplitX, medianFontSize)
  const tableItems = new Set<RawTextItem>()
  for (const tb of tableBands) {
    for (const it of tb.itemSet) tableItems.add(it)
  }

  const lines = mergeOrphanMathFragments(
    buildVisualLines(rawRows, tableItems, safeW, columnCount, columnSplitX),
    medianFontSize,
    safeW,
  )
  const columnBounds = computeColumnBounds(lines, safeW, safeH, columnCount, columnSplitX)

  const fullLines = lines.filter((l) => l.column === -1)
  const leftLines = lines.filter((l) => l.column === 0)
  const rightLines = lines.filter((l) => l.column === 1)

  const splitStartY =
    columnCount === 2 && (leftLines.length > 0 || rightLines.length > 0)
      ? Math.min(...[...leftLines, ...rightLines].map((l) => l.y))
      : safeH
  const splitEndY =
    columnCount === 2 && (leftLines.length > 0 || rightLines.length > 0)
      ? Math.max(...[...leftLines, ...rightLines].map((l) => l.bottom))
      : 0

  const topFullLines = fullLines.filter((l) => l.y < splitStartY)
  const midFullLines = fullLines.filter((l) => l.y >= splitStartY && l.y <= splitEndY)
  const bottomFullLines = fullLines.filter((l) => l.y > splitEndY)

  const orderedClusters: Array<{ column: -1 | 0 | 1; lines: VisualLine[] }> = []

  const pushClusters = (col: -1 | 0 | 1, groupLines: VisualLine[]) => {
    const bound =
      col === -1
        ? columnBounds.full
        : col === 1 && columnBounds.col1
          ? columnBounds.col1
          : columnBounds.col0
    const groups = clusterColumnLines(groupLines, medianFontSize, bound)
    for (const g of groups) {
      orderedClusters.push({ column: col, lines: g })
    }
  }

  if (columnCount === 1) {
    pushClusters(0, lines)
  } else {
    pushClusters(-1, topFullLines)
    pushClusters(0, leftLines)
    pushClusters(-1, midFullLines)
    pushClusters(1, rightLines)
    pushClusters(-1, bottomFullLines)
  }

  const blocks: LayoutBlock[] = []
  let blockIndex = 1

  for (const cluster of orderedClusters) {
    const text = joinLinesText(cluster.lines)
    if (!text) continue
    const x = Math.min(...cluster.lines.map((l) => l.x))
    const y = Math.min(...cluster.lines.map((l) => l.y))
    const right = Math.max(...cluster.lines.map((l) => l.right))
    const bottom = Math.max(...cluster.lines.map((l) => l.bottom))
    const width = Math.max(8, right - x)
    const height = Math.max(8, bottom - y)
    const avgFont = cluster.lines.reduce((s, l) => s + l.fontSize, 0) / cluster.lines.length
    const lineHeight =
      cluster.lines.length > 1
        ? (cluster.lines[cluster.lines.length - 1].y - cluster.lines[0].y) / (cluster.lines.length - 1)
        : avgFont * 1.25

    const { kind, mathRatio, translatable, hasConditionProse } = classifyBlock(
      cluster.lines,
      text,
      pageNumber,
      safeW,
      safeH,
      medianFontSize,
      { x, y, width, height },
    )

    const bound =
      cluster.column === -1
        ? columnBounds.full
        : cluster.column === 1 && columnBounds.col1
          ? columnBounds.col1
          : columnBounds.col0

    const useFullColSpan =
      kind === 'paragraph' ||
      kind === 'heading' ||
      kind === 'caption' ||
      kind === 'list-item' ||
      kind === 'footnote' ||
      kind === 'formula'

    const columnLeft = useFullColSpan ? Math.min(x, bound.left) : x
    const availableRight = Math.max(right, bound.right)
    const columnWidth = useFullColSpan
      ? Math.max(width, availableRight - columnLeft)
      : Math.max(width, bound.right - x)

    blocks.push({
      id: `p${pageNumber}-b${blockIndex++}`,
      page: pageNumber,
      column: cluster.column,
      kind,
      x: Math.round(x * 10) / 10,
      y: Math.round(y * 10) / 10,
      width: Math.round(width * 10) / 10,
      height: Math.round(height * 10) / 10,
      columnLeft: Math.round(columnLeft * 10) / 10,
      columnWidth: Math.round(columnWidth * 10) / 10,
      fontSize: Math.round(avgFont * 10) / 10,
      lineHeight: Math.round(Math.max(avgFont * 1.05, lineHeight) * 10) / 10,
      text,
      mathRatio,
      ...(hasConditionProse ? { hasConditionProse: true } : {}),
      translatable,
      lineCount: cluster.lines.length,
    })
  }

  // Emit consolidated `kind: 'table'` blocks
  for (const tb of tableBands) {
    const text = tb.rows.map((r) => r.text).join('\n')
    const width = Math.max(40, tb.right - tb.x)
    const height = Math.max(20, tb.bottom - tb.y)
    const avgFont = tb.rows.reduce((s, r) => s + r.fontSize, 0) / Math.max(1, tb.rows.length)
    blocks.push({
      id: `p${pageNumber}-t${blockIndex++}`,
      page: pageNumber,
      column: tb.column,
      kind: 'table',
      x: Math.round(tb.x * 10) / 10,
      y: Math.round(tb.y * 10) / 10,
      width: Math.round(width * 10) / 10,
      height: Math.round(height * 10) / 10,
      columnLeft: Math.round(tb.x * 10) / 10,
      columnWidth: Math.round(width * 10) / 10,
      fontSize: Math.round(avgFont * 10) / 10,
      lineHeight: Math.round(avgFont * 1.25 * 10) / 10,
      text,
      mathRatio: 0,
      translatable: false,
      lineCount: tb.rows.length,
    })
  }

  const nonTextRegions = detectNonTextRegions(blocks, safeW, safeH, columnCount, columnSplitX)

  // Absorb short sub-figure title lines sitting immediately above a Figure region
  // (e.g., "Scaled Dot-Product Attention  Multi-Head Attention" right above Figure 2)
  // into the Figure's visual crop so sub-diagram headers stay crisp inside the figure plate
  // instead of duplicating as left-aligned translated text above the diagram.
  const absorbedFigureHeaderIds = new Set<string>()
  for (const fig of nonTextRegions) {
    if (fig.kind !== 'figure') continue
    const hasFigureCaptionBelow = blocks.some(
      (b) =>
        b.kind === 'caption' &&
        /^(?:fig(?:ure)?|图)/i.test(b.text) &&
        b.y >= fig.y + fig.height - 6 &&
        b.y - (fig.y + fig.height) <= 32,
    )
    if (!hasFigureCaptionBelow) continue
    for (const b of blocks) {
      if (b.kind !== 'paragraph' || b.lineCount !== 1) continue
      if (b.text.length > 72 || /[.!?。！？]$/.test(b.text)) continue
      const gap = fig.y - (b.y + b.height)
      if (gap >= -6 && gap <= 20) {
        const nextTop = Math.max(0, b.y - 6)
        fig.height += fig.y - nextTop
        fig.y = nextTop
        absorbedFigureHeaderIds.add(b.id)
      }
    }
  }
  const finalBlocks =
    absorbedFigureHeaderIds.size > 0
      ? blocks.filter((b) => !absorbedFigureHeaderIds.has(b.id))
      : blocks

  return {
    page: pageNumber,
    width: safeW,
    height: safeH,
    columnCount,
    columnSplitX,
    columnBounds,
    medianFontSize,
    blocks: finalBlocks,
    nonTextRegions,
  }
}

/**
 * Pure band-aware vertical collision solver for translated Side-by-Side pages.
 * Ensures that if any translated paragraph, formula plate, or table plate is taller
 * than its original bounding box, subsequent elements in the same column (and later
 * full-width bands) flow smoothly downward with `minGap` breathing room — ZERO overlap!
 */
export function resolveVerticalOverlaps(
  items: VerticalFlowItem[],
  minGap = 6,
): { positions: Map<string, number>; contentBottom: number } {
  const positions = new Map<string, number>()
  if (items.length === 0) return { positions, contentBottom: 0 }

  // Sort by original top Y so full-width barriers split columns into natural horizontal bands
  const ordered = [...items].sort((a, b) => a.y - b.y || a.x - b.x)

  let leftBottom = 0
  let rightBottom = 0
  let fullBottom = 0

  for (const item of ordered) {
    if (item.column === -1) {
      const floor = Math.max(fullBottom, leftBottom, rightBottom)
      const nextY = floor > 0 ? Math.max(item.y, floor + minGap) : item.y
      positions.set(item.id, Math.round(nextY * 10) / 10)
      const nextBottom = nextY + item.height
      fullBottom = nextBottom
      leftBottom = nextBottom
      rightBottom = nextBottom
    } else if (item.column === 1) {
      const floor = Math.max(fullBottom, rightBottom)
      const nextY = floor > 0 ? Math.max(item.y, floor + minGap) : item.y
      positions.set(item.id, Math.round(nextY * 10) / 10)
      rightBottom = nextY + item.height
    } else {
      const floor = Math.max(fullBottom, leftBottom)
      const nextY = floor > 0 ? Math.max(item.y, floor + minGap) : item.y
      positions.set(item.id, Math.round(nextY * 10) / 10)
      leftBottom = nextY + item.height
    }
  }

  const contentBottom = Math.ceil(Math.max(fullBottom, leftBottom, rightBottom))
  return { positions, contentBottom }
}

function rectsIntersect(
  a: { x: number; y: number; width: number; height: number },
  b: { x: number; y: number; width: number; height: number },
  minOverlapPx = 4,
): boolean {
  const ix = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x)
  const iy = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y)
  return ix >= minOverlapPx && iy >= minOverlapPx
}

/**
 * Matches a dragged box rectangle (in unscaled PDF coordinates, plus any DOM-matched block IDs
 * from reflowed translated surfaces) against semantic blocks & figure/table/formula regions!
 * Produces structured EN+ZH context with ZERO dumb screenshots unless a pure figure is enclosed.
 */
export function matchSemanticRegions(
  layout: PageLayout,
  rect: { x: number; y: number; width: number; height: number },
  translations: Record<string, string> = {},
  extraDomBlockIds: string[] = [],
  extraDomRegionIds: string[] = [],
): SemanticMatchResult {
  const blockIdSet = new Set<string>(extraDomBlockIds)
  const regionIdSet = new Set<string>(extraDomRegionIds)

  for (const b of layout.blocks) {
    if (b.kind === 'header-footer') continue
    if (rectsIntersect(rect, { x: b.x, y: b.y, width: b.width, height: b.height }, 4)) {
      blockIdSet.add(b.id)
    }
  }

  for (const r of layout.nonTextRegions) {
    if (rectsIntersect(rect, { x: r.x, y: r.y, width: r.width, height: r.height }, 6)) {
      regionIdSet.add(r.id)
      if (r.blockId) blockIdSet.add(r.blockId)
    }
  }

  const matchedBlocks = layout.blocks.filter((b) => blockIdSet.has(b.id))
  const matchedRegions = layout.nonTextRegions.filter(
    (r) => regionIdSet.has(r.id) || (r.blockId && blockIdSet.has(r.blockId)),
  )

  // Count semantic categories for crisp badge label (e.g. `p.3 · 2 段落 + 1 公式`)
  let proseCount = 0
  let formulaCount = 0
  let tableCount = 0
  let captionCount = 0
  for (const b of matchedBlocks) {
    if (b.kind === 'formula') formulaCount += 1
    else if (b.kind === 'table') tableCount += 1
    else if (b.kind === 'caption') captionCount += 1
    else proseCount += 1
  }
  const figureRegions = matchedRegions.filter((r) => r.kind === 'figure')
  const figureCount = figureRegions.length

  const labelParts: string[] = []
  if (proseCount > 0) labelParts.push(`${proseCount} 段落`)
  if (formulaCount > 0) labelParts.push(`${formulaCount} 公式`)
  if (tableCount > 0) labelParts.push(`${tableCount} 表格`)
  if (captionCount > 0) labelParts.push(`${captionCount} 图注`)
  if (figureCount > 0) labelParts.push(`${figureCount} 图表`)

  const summaryLabel =
    labelParts.length > 0
      ? `p.${layout.page} · ${labelParts.join(' + ')}`
      : `p.${layout.page} · 框选区域`

  // Compose clean structured EN + ZH semantic text
  const textParts: string[] = []
  for (const b of matchedBlocks) {
    const zh = translations[b.id]
    const tag =
      b.kind === 'formula'
        ? '[公式]'
        : b.kind === 'table'
          ? '[表格]'
          : b.kind === 'caption'
            ? '[图注]'
            : b.kind === 'heading' || b.kind === 'title'
              ? '[标题]'
              : '[段落]'
    if (zh) {
      textParts.push(`${tag} ${b.text}\n译文：${zh}`)
    } else {
      textParts.push(`${tag} ${b.text}`)
    }
  }

  // Only request a visual figure crop if a pure graphical figure is covered (or nothing textual matched)
  const needsFigureCrop = figureRegions.length > 0 || matchedBlocks.length === 0
  const figureRegion = figureRegions[0]

  return {
    matchedBlocks,
    matchedRegions,
    summaryLabel,
    structuredText: textParts.join('\n\n').slice(0, 3600),
    needsFigureCrop,
    figureRegion,
  }
}
