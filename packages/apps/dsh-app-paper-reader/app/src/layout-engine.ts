/**
 * Pure, DOM-free Multi-Column Academic PDF Layout Analysis Engine (v3.0).
 *
 * Key upgrades in v3.0:
 *   - **Rotation-Aware Filtering**: excludes rotated margin watermarks (e.g. arXiv stamps)
 *     and rotated chart axis labels (`|rotation| > 15°`) from body prose clustering while
 *     absorbing rotated axis labels into true figure bounding boxes.
 *   - **PDF.js Graphics-Guided Region Detection (`PageGraphicsData`)**: detects logos (from `y=0`,
 *     NO 6% top clipping), vector charts (Matplotlib/TikZ), vector flowcharts, and raster figures
 *     directly from `getOperatorList()`, absorbing all internal tick/node/axis labels so charts
 *     and diagrams render as ONE unbroken frameless plate with ZERO leaked prose fragments and
 *     ZERO fake whitespace-gap figures over titles/authors/emails.
 *   - **Smart Table vs Boxed-Prose Classification**: uses booktabs/grid rules (`table-frame`) and
 *     numeric/multi-column heuristics to keep data tables as crisp HiDPI `table` plates while
 *     keeping single-column boxed prompt/dialogue templates as translatable `boxed: true` prose
 *     with exact `boxRect` bounds.
 *   - **Unicode Math & Multi-Line/Fraction Equation Unification**: recognizes Unicode Mathematical
 *     Alphanumeric Symbols (`U+1D400..U+1D7FF`), CMEX math delimiters, fraction bars (`hrule`),
 *     and detached `\sqrt` radical glyphs (`√︁ √`) so multi-line & fractional equations unify into
 *     ONE clean `formula` block and inline radicals never float off prose lines.
 *   - **Alignment & Indentation Preservation**: emits `align: 'left' | 'center' | 'right'`,
 *     `boxed` / `boxRect`, and `frameless` / `subtype` metadata.
 *   - **Hybrid VLM Layout Assist Hooks**: exports `CURRENT_LAYOUT_VERSION = 4`,
 *     `shouldUseVlmLayoutAssist`, and `applyVlmLayoutRefinement`.
 *   - **Horizontal-Overlap-Aware Vertical Solver**: `resolveVerticalOverlaps` + `resolveOverlayPositions`.
 */
import {
  CURRENT_LAYOUT_VERSION,
  type ColumnBound,
  type GraphicCluster,
  type GraphicPrimitive,
  type LayoutBlock,
  type LayoutBlockKind,
  type NonTextRegion,
  type NonTextRegionSubtype,
  type PageColumnBounds,
  type PageGraphicsData,
  type PageLayout,
  type RawTextItem,
  type Rect,
  type TextAlign,
  type VlmLayoutRefinement,
} from './types.ts'

export { CURRENT_LAYOUT_VERSION }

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
  hasMathControlGlyph: boolean
  fractionGroupId?: number
}

interface RawRowGroup {
  y: number
  bottom: number
  height: number
  x: number
  right: number
  fontSize: number
  items: RawTextItem[]
  /** Horizontally separated cell strings (preserving any literal `|` inside cells!) */
  cells: string[]
  /** Space-joined text without synthetic `|` delimiters (safe for caption regex matching) */
  plainText: string
  /** Number of horizontally separated cell clusters (gaps >= 1.65 * fontSize) */
  cellCount: number
  /** Ratio of cells containing numeric/metric/symbol tokens */
  numericCellRatio: number
  hasMathControlGlyph: boolean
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

export interface VlmAssistDecision {
  needed: boolean
  reasons: string[]
}

const CONTROL_CHAR_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g
const MATH_SYMBOL_RE = /[∑∏∫∮∂∇≈≠≤≥±×÷∞∈∉⊂⊃∪∩∀∃⇒⇔→←↔∼−·αβγδεζηθικλμνξοπρστυφχψωΓΔΘΛΞΠΣΦΨΩ√∝∥⊥∠⋅⊗⊕]/g
const MATH_ALPHA_RE = /[\u{1D400}-\u{1D7FF}]/gu
const MATH_OP_RE = /[=<>^_{}\[\]|\\~]/g
const PURE_CITATION_RE = /^\[\d+(?:\s*[,–-]\s*\d+)*\][.,;:]?$/
const CAPTION_START_RE = /^(?:fig(?:ure)?\.?\s*\d+|table\s*\d+|tab\.?\s*\d+|algorithm\s*\d+|listing\s*\d+|图\s*\d+|表\s*\d+)(?:\s*[:：.|—–-]|\s*$)/i
const TABLE_CAPTION_RE = /^(?:table\s*\d+|tab\.?\s*\d+|表\s*\d+)(?:\s*[:：.|—–-]|\s*$)/i
const FIGURE_CAPTION_RE = /^(?:fig(?:ure)?\.?\s*\d+|图\s*\d+)(?:\s*[:：.|—–-]|\s*$)/i
const ALGORITHM_HEADER_RE = /^algorithm\s+\d+\b/i
const PSEUDOCODE_LINE_RE = /^(?:\d+:\s|(?:input|output|require|ensure|parameters?|initialize)\s*:|[⊲▷]|(?:return|for|while|if|else|elif|end\s+(?:for|if|while)|repeat|until|procedure|function)\b)/i
const PSEUDOCODE_TOKEN_RE = /(?:←|⊲|▷|\breturn\b|\bfor\b.*\bdo\b|\bwhile\b.*\bdo\b|\bif\b.*\bthen\b)/i
const MATH_FUNC_EQ_RE = /\b(?:sin|cos|tan|exp|log|ln|softmax|sigmoid|relu|tanh|concat|attention|multihead|head|ffn|layernorm|argmax|argmin|clip|mean|std)\s*\(/i
const PROSE_STOPWORD_RE = /\b(?:the|and|for|with|that|this|from|are|was|were|have|has|into|our|we|can|each|which|these|those|their|between|using|within|during|question|model|training|performance)\b/gi
const HEADING_START_RE = /^(?:abstract|introduction|related\s+work|background|preliminaries|method(?:ology|s)?|approach|architecture|model|experiments?|evaluation|results?|discussion|limitations?|conclusion(?:s)?|acknowledg(?:e)?ments?|references|appendix|ethical\s+statement|broader\s+impact|\d+(?:\.\d+)*\.?\s+[A-Z]|[A-Z]\.\d+\s+[A-Z])/
const BULLET_LIST_RE = /^(?:•|▪|◦|‣|–|—|-|\*|\(\d+\)|\d+[.)])\s+/
const BRACKET_LIST_RE = /^\[\d+\]\s+/
const EQUATION_NUM_RE = /(?:^|\s)\(\d+(?:\.\d+)?\)\s*$/
const EQUATION_NUM_ANY_RE = /(?:^|\s)\(\d+(?:\.\d+)?\)(?:\s|$)/
const MATH_FONT_NAME_RE = /(?:cmmi|cmsy|cmex|msam|msbm|math|symbol|eufr|eusb|stix|cambria.*math)/i
const BOLD_FONT_NAME_RE = /(?:bold|black|heavy|demi|semi|medi|bx\d|mb\d)/i
const CONDITION_PROSE_RE = /\b(?:where|subject\s+to|s\.t\.|otherwise|for\s+all|for\s+any|such\s+that|if|when|provided\s+that|given\s+that)\b/i
const NUMERIC_CELL_RE = /^(?:[-+±]?\d+(?:\.\d+)?%?|\d+(?:\.\d+)?[×x·]\s*10[\^⁻-]*\d+|O\([^)]+\)|[-–—]|N\/A|✓|✗|\d+\/\d+)$/i
const RADICAL_OR_ORNAMENT_RE = /^[\s√∑∏∫∮\uFE00-\uFE0F()[\]{}|^_.,·0-9]+$/u
const AUTHOR_AFFIL_RE = /(?:@|university|google|research|brain|institute|laboratory|deepseek|openai|meta|microsoft|mit|stanford|berkeley|\*|†|‡)/i

function round1(v: number): number {
  return Math.round(v * 10) / 10
}

function sanitizePdfText(str: string): string {
  return str.replace(CONTROL_CHAR_RE, '').replace(/\s+/g, ' ').trim()
}

function hasControlGlyph(str: string): boolean {
  CONTROL_CHAR_RE.lastIndex = 0
  return CONTROL_CHAR_RE.test(str)
}

function percentile(values: number[], p: number): number {
  if (values.length === 0) return 0
  const sorted = [...values].sort((a, b) => a - b)
  const idx = Math.max(0, Math.min(sorted.length - 1, Math.floor((sorted.length - 1) * p)))
  return sorted[idx]
}

function rectsOverlap(a: Rect, b: Rect, padX = 0, padY = 0): boolean {
  return (
    a.x - padX <= b.x + b.width &&
    b.x - padX <= a.x + a.width &&
    a.y - padY <= b.y + b.height &&
    b.y - padY <= a.y + a.height
  )
}

function rectIntersectionArea(a: Rect, b: Rect): number {
  const ix = Math.max(0, Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x))
  const iy = Math.max(0, Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y))
  return ix * iy
}

function verticalOverlapRatioRect(
  a: { y: number; height: number },
  b: { y: number; height: number },
): number {
  const overlap = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y)
  const minH = Math.max(1, Math.min(a.height, b.height))
  return overlap / minH
}

function isRotatedItem(item: RawTextItem): boolean {
  return Math.abs(item.rotation ?? 0) > 15
}

function estimateMedianFontSize(items: RawTextItem[]): number {
  const weights: Array<{ size: number; weight: number }> = []
  let totalWeight = 0
  for (const item of items) {
    const clean = sanitizePdfText(item.str)
    const len = clean.length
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

/**
 * Extracts true `figure` and `logo` `NonTextRegion`s from `PageGraphicsData` and absorbs
 * all chart/diagram/logo text items (tick values, legends, node labels, rotated axis titles)
 * inside or closely bordering each graphic cluster so ZERO garbage text blocks leak out!
 */
function extractGraphicsFigures(
  graphics: PageGraphicsData,
  horizontalItems: RawTextItem[],
  rotatedItems: RawTextItem[],
  pageWidth: number,
  pageHeight: number,
  pageNumber: number,
): {
  figureRegions: NonTextRegion[]
  absorbedItems: Set<RawTextItem>
} {
  const absorbedItems = new Set<RawTextItem>()
  const figureRegions: NonTextRegion[] = []

  const roughMedian = estimateMedianFontSize(horizontalItems)
  const graphicClusters = graphics.clusters.filter(
    (c) => c.kind === 'figure' || c.kind === 'logo',
  )
  if (graphicClusters.length === 0) {
    return { figureRegions, absorbedItems }
  }

  // Pre-build quick horizontal text rows to identify captions & full prose lines that must NEVER be absorbed
  const quickRows = buildRawRows(horizontalItems)
  const protectedItems = new Set<RawTextItem>()
  const captionRowIndices = new Set<number>()
  const proseRowIndices = new Set<number>()
  for (let i = 0; i < quickRows.length; i += 1) {
    const r = quickRows[i]
    const plain = r.plainText
    const isCaption = CAPTION_START_RE.test(plain)
    const isBodyProseLine =
      r.fontSize >= roughMedian * 0.92 &&
      r.right - r.x >= pageWidth * 0.45 &&
      plain.length >= 42 &&
      (plain.match(PROSE_STOPWORD_RE)?.length ?? 0) >= 2
    if (isCaption) {
      captionRowIndices.add(i)
      for (const it of r.items) protectedItems.add(it)
    } else if (isBodyProseLine) {
      proseRowIndices.add(i)
      for (const it of r.items) protectedItems.add(it)
    }
  }

  // Also protect continuation lines of captions (immediately following a caption row)
  for (let i = 1; i < quickRows.length; i += 1) {
    const prev = quickRows[i - 1]
    const cur = quickRows[i]
    if (
      captionRowIndices.has(i - 1) &&
      cur.y - prev.bottom <= Math.max(roughMedian * 1.1, 12) &&
      cur.fontSize >= roughMedian * 0.85 &&
      !FIGURE_CAPTION_RE.test(cur.plainText) &&
      !TABLE_CAPTION_RE.test(cur.plainText) &&
      cur.plainText.length >= 12
    ) {
      captionRowIndices.add(i)
      for (const it of cur.items) protectedItems.add(it)
    }
  }

  // Collect barrier rows (captions + multi-line body prose starts) that a figure MUST NEVER cross
  const figureBarrierRows: RawRowGroup[] = []
  for (let i = 0; i < quickRows.length; i += 1) {
    if (captionRowIndices.has(i)) {
      figureBarrierRows.push(quickRows[i])
    } else if (
      proseRowIndices.has(i) &&
      ((i + 1 < quickRows.length &&
        proseRowIndices.has(i + 1) &&
        quickRows[i + 1].y - quickRows[i].bottom <= Math.max(roughMedian * 1.2, 14)) ||
        (i > 0 &&
          proseRowIndices.has(i - 1) &&
          quickRows[i].y - quickRows[i - 1].bottom <= Math.max(roughMedian * 1.2, 14)))
    ) {
      figureBarrierRows.push(quickRows[i])
    }
  }

  let idx = 1
  for (const cluster of graphicClusters) {
    const isLogo = cluster.kind === 'logo'
    let minX = cluster.x
    let minY = cluster.y
    let maxX = cluster.x + cluster.width
    let maxY = cluster.y + cluster.height

    // HARD GEOMETRIC INVARIANT: A figure cluster MUST NEVER cross through a caption (`Figure N` /
    // `Table N` / `Algorithm N`) or multi-line body prose block! Clamp bottom BEFORE text absorption
    // so text below a caption (e.g. Algorithm lines) is NEVER swallowed into the figure crop.
    let hardBottomLimit = pageHeight
    if (!isLogo) {
      for (const br of figureBarrierRows) {
        const brWidth = Math.max(1, br.right - br.x)
        const horizOverlap = Math.min(maxX, br.right) - Math.max(minX, br.x)
        if (horizOverlap < Math.min(cluster.width, brWidth) * 0.2) continue
        if (br.y > cluster.y + 20 && br.y < maxY + 26) {
          hardBottomLimit = Math.min(hardBottomLimit, br.y - 3)
        }
      }
      if (maxY > hardBottomLimit) {
        maxY = Math.max(cluster.y + 8, hardBottomLimit)
      }
    }

    const clusterRect: Rect = {
      x: cluster.x,
      y: cluster.y,
      width: cluster.width,
      height: Math.max(8, maxY - cluster.y),
    }

    let absorbedTextCount = 0
    let smallLabelCount = 0

    // Absorb horizontal text items inside or in tight axis/tick halo around figure/logo
    for (const it of horizontalItems) {
      if (protectedItems.has(it)) continue
      const itRect: Rect = {
        x: it.x,
        y: it.y,
        width: Math.max(1, it.width),
        height: Math.max(1, it.height),
      }
      const cx = itRect.x + itRect.width * 0.5
      const cy = itRect.y + itRect.height * 0.5
      // Never absorb any text item at or below a caption/prose barrier
      if (!isLogo && (itRect.y + itRect.height > hardBottomLimit + 1 || cy >= hardBottomLimit)) {
        continue
      }
      const strictlyInside =
        cx >= clusterRect.x - 4 &&
        cx <= clusterRect.x + clusterRect.width + 4 &&
        cy >= clusterRect.y - 4 &&
        cy <= clusterRect.y + clusterRect.height + 4

      const isSmallLabel = it.fontSize <= roughMedian * 0.90
      const clean = sanitizePdfText(it.str)
      const inBottomHalo = cy > clusterRect.y + clusterRect.height + 2
      const inHalo =
        !isLogo &&
        (inBottomHalo ? isSmallLabel : isSmallLabel || clean.length <= 28) &&
        cx >= clusterRect.x - 28 &&
        cx <= clusterRect.x + clusterRect.width + 24 &&
        cy >= clusterRect.y - 14 &&
        cy <= Math.min(hardBottomLimit - 1, clusterRect.y + clusterRect.height + 22)

      if (strictlyInside || inHalo) {
        absorbedItems.add(it)
        absorbedTextCount += 1
        if (isSmallLabel) smallLabelCount += 1
        minX = Math.min(minX, itRect.x)
        minY = Math.min(minY, itRect.y)
        maxX = Math.max(maxX, itRect.x + itRect.width)
        maxY = Math.max(maxY, Math.min(hardBottomLimit, itRect.y + itRect.height))
      }
    }

    // Absorb rotated chart axis labels (e.g. "Accuracy", "Average length per response") inside or next to figure
    if (!isLogo) {
      for (const it of rotatedItems) {
        const itRect: Rect = {
          x: it.x,
          y: it.y,
          width: Math.max(1, it.width),
          height: Math.max(1, it.height),
        }
        // Reject far-left margin arXiv watermarks (x < 48 and tall vertical string spanning outside figure)
        if (itRect.x < 45 && itRect.height > clusterRect.height * 1.15) continue
        if (itRect.y >= hardBottomLimit) continue
        if (rectsOverlap(clusterRect, itRect, 26, 12)) {
          absorbedItems.add(it)
          absorbedTextCount += 1
          smallLabelCount += 1
          minX = Math.min(minX, itRect.x)
          minY = Math.min(minY, itRect.y)
          maxX = Math.max(maxX, itRect.x + itRect.width)
          maxY = Math.max(maxY, Math.min(hardBottomLimit, itRect.y + itRect.height))
        }
      }
    }

    // Pad slightly while clamping to [0, pageWidth] x [0, hardBottomLimit] (NO 6% top clipping, NEVER bleeding into caption!)
    const padX = isLogo ? 4 : 6
    const padY = isLogo ? 4 : 5
    const fx = Math.max(0, round1(minX - padX))
    const fy = Math.max(0, round1(minY - padY))
    const fRight = Math.min(pageWidth, round1(maxX + padX))
    const fBottom = Math.min(pageHeight, hardBottomLimit, round1(maxY + padY))

    let subtype: NonTextRegionSubtype = 'diagram'
    if (isLogo) {
      subtype = 'logo'
    } else if (
      !cluster.hasImage &&
      cluster.hruleCount >= 4 &&
      (cluster.hruleCount + cluster.vruleCount >= 8 || smallLabelCount >= 8)
    ) {
      subtype = 'chart'
    }

    figureRegions.push({
      id: `nt-${pageNumber}-fig${idx++}`,
      x: fx,
      y: fy,
      width: Math.max(8, round1(fRight - fx)),
      height: Math.max(8, round1(fBottom - fy)),
      kind: 'figure',
      frameless: true,
      subtype,
    })
  }

  return { figureRegions, absorbedItems }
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
  // (single continuous run spanning > 50% of page width across the center) first!
  const centerX = pageWidth * 0.5
  let wideContinuousProseRows = 0
  let totalBodyRows = 0
  for (const r of rawRows) {
    const relY = r.y / pageHeight
    if (relY < 0.08 || relY > 0.92) continue
    if (r.fontSize > medianFontSize * 1.4) continue
    const plain = r.plainText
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
    const trimmed = sanitizePdfText(it.str)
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
    return { columnCount: 2, columnSplitX: round1(gutterMid) }
  }

  return { columnCount: 1 }
}

/**
 * Groups raw horizontal items into baseline rows and measures tabular cell structure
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
    let hasMathControlGlyph = false

    for (let i = 0; i < ordered.length; i += 1) {
      const it = ordered[i]
      const prev = i > 0 ? ordered[i - 1] : null
      if (hasControlGlyph(it.str)) hasMathControlGlyph = true
      const piece = it.str.replace(CONTROL_CHAR_RE, '')
      x = Math.min(x, it.x)
      right = Math.max(right, it.x + it.width)

      if (prev) {
        const gap = it.x - (prev.x + prev.width)
        const cellGapThreshold = Math.max(11, Math.min(prev.fontSize, it.fontSize) * 1.65)
        if (gap >= cellGapThreshold) {
          if (curCell.trim()) cells.push(curCell.trim())
          curCell = piece
          continue
        }
        const spaceThreshold = Math.max(1.2, Math.min(prev.fontSize, it.fontSize) * 0.16)
        if (gap > spaceThreshold && !curCell.endsWith(' ') && !piece.startsWith(' ')) {
          curCell += ' '
        }
      }
      curCell += piece
    }
    if (curCell.trim()) cells.push(curCell.trim())

    const numericCells = cells.filter(
      (c) => NUMERIC_CELL_RE.test(c) || /\d+\.\d+/.test(c) || /O\(/.test(c) || /10\^?/.test(c),
    ).length
    const text = cells.join(' | ')
    const plainText = cells.join(' ').replace(/\s+/g, ' ').trim()
    return {
      y: g.y,
      bottom: g.bottom,
      height: Math.max(g.fontSize, g.bottom - g.y),
      x,
      right,
      fontSize: g.fontSize,
      items: ordered,
      cells,
      plainText,
      cellCount: cells.length,
      numericCellRatio: cells.length > 0 ? numericCells / cells.length : 0,
      hasMathControlGlyph,
      text,
    }
  })
}

function isMathHeavyRow(row: RawRowGroup, fractionHrules: GraphicPrimitive[]): boolean {
  const plain = row.plainText
  if (!plain) return false
  if (PURE_CITATION_RE.test(plain)) return false
  if (row.hasMathControlGlyph) return true
  if (EQUATION_NUM_RE.test(plain) && plain.length <= 140) return true

  // Multi-column numeric/complexity table rows (e.g. `Self-Attention | O(n^2 · d) | O(1) | O(1)`)
  // are tabular data rows, NOT display equations!
  if (row.cellCount >= 3 && row.numericCellRatio >= 0.4 && !plain.includes('=')) {
    const mathAlphaCount = (plain.match(MATH_ALPHA_RE) ?? []).length
    if (mathAlphaCount === 0) return false
  }

  const mathAlpha = plain.match(MATH_ALPHA_RE) ?? []
  const mathSym = plain.match(MATH_SYMBOL_RE) ?? []
  const mathFontItems = row.items.filter((it) => MATH_FONT_NAME_RE.test(it.fontName)).length
  const mathFontRatio = row.items.length > 0 ? mathFontItems / row.items.length : 0
  if (mathFontRatio >= 0.45) return true

  // Check if row directly straddles a math fraction bar
  for (const hr of fractionHrules) {
    if (
      hr.x <= row.right + 8 &&
      hr.x + hr.width >= row.x - 8 &&
      Math.abs(hr.y - (row.y + row.bottom) * 0.5) <= 18
    ) {
      if (mathAlpha.length >= 2 || mathSym.length >= 1 || /[=()]/.test(plain)) {
        return true
      }
    }
  }

  const ratio = estimateMathRatio(plain, mathFontRatio >= 0.42 ? 1 : 0, 1)
  if (ratio >= 0.42) return true
  if (mathAlpha.length >= 4 && (plain.match(PROSE_STOPWORD_RE)?.length ?? 0) <= 1) return true
  return false
}

interface DetectedTableBand {
  column: -1 | 0 | 1
  x: number
  y: number
  right: number
  bottom: number
  rows: RawRowGroup[]
  itemSet: Set<RawTextItem>
  isAlgorithm?: boolean
}

interface SideBySideFrameBand {
  y: number
  bottom: number
  splitXs: number[]
}

interface TableAndBoxDetectionResult {
  tableBands: DetectedTableBand[]
  boxedProseFrames: Rect[]
  sideBySideFrameBands: SideBySideFrameBand[]
}

function isAlgorithmFrameRows(frameRows: RawRowGroup[]): boolean {
  if (frameRows.length < 2) return false
  const hasAlgoHeader = frameRows
    .slice(0, 2)
    .some((r) => ALGORITHM_HEADER_RE.test(r.plainText))
  let pseudoRows = 0
  let numberedStepRows = 0
  for (const r of frameRows) {
    const plain = r.plainText
    if (/^\d+:\s/.test(plain)) numberedStepRows += 1
    if (PSEUDOCODE_LINE_RE.test(plain) || PSEUDOCODE_TOKEN_RE.test(plain)) {
      pseudoRows += 1
    }
  }
  if (hasAlgoHeader && (pseudoRows >= 2 || frameRows.length >= 3)) return true
  if (numberedStepRows >= 3 && pseudoRows >= 3) return true
  return false
}

/**
 * Classifies `table-frame` / `callout-box` clusters from `PageGraphicsData` into:
 *   1. Numeric / multi-column data tables & Algorithm pseudocode plates (`DetectedTableBand` -> `kind: 'table'`, HiDPI crop)
 *   2. Single-column boxed text/prompt/dialogue frames (`boxedProseFrames` -> translatable `boxed: true` prose!)
 * Also detects side-by-side frame pairs (`sideBySideFrameBands`) so text items are strictly
 * isolated per-frame and NEVER merged horizontally across side-by-side frames on 1-column pages.
 * Then runs guarded heuristic `detectTableBands` ONLY on unframed rows, strictly preventing
 * display equations, Page-1 author grids, and caption continuation lines from being misclassified!
 */
function detectTablesAndBoxedFrames(
  rows: RawRowGroup[],
  pageWidth: number,
  pageHeight: number,
  pageNumber: number,
  columnCount: 1 | 2,
  columnSplitX: number | undefined,
  medianFontSize: number,
  graphics?: PageGraphicsData,
): TableAndBoxDetectionResult {
  const splitX = columnSplitX ?? pageWidth * 0.5
  const tableBands: DetectedTableBand[] = []
  const boxedProseFrames: Rect[] = []
  const sideBySideFrameBands: SideBySideFrameBand[] = []
  const framedItems = new Set<RawTextItem>()

  const frameClusters: GraphicCluster[] = graphics
    ? graphics.clusters.filter((c) => c.kind === 'table-frame' || c.kind === 'callout-box')
    : []

  // Short horizontal rules NOT inside any table-frame/figure (candidate fraction bars)
  const fractionHrules: GraphicPrimitive[] = graphics
    ? graphics.hrules.filter((hr) => {
        if (hr.width < 6 || hr.width > pageWidth * 0.45) return false
        if (hr.y > pageHeight * 0.65 && hr.width >= 60 && hr.x <= pageWidth * 0.22) return false
        for (const fc of frameClusters) {
          if (rectsOverlap(fc, hr, 4, 4) && hr.width >= fc.width * 0.5) return false
        }
        return true
      })
    : []

  // Pre-compute horizontal clipping bounds for each frame cluster so side-by-side frames
  // (e.g. Mamba p.6 Algorithm 1 & Algorithm 2, or side-by-side tables/callouts) NEVER steal each other's items!
  const frameXBounds = frameClusters.map((frame, fi) => {
    let minX = frame.x - 16
    let maxX = frame.x + frame.width + 16
    let hasHorizontalSibling = false

    for (let fj = 0; fj < frameClusters.length; fj += 1) {
      if (fi === fj) continue
      const other = frameClusters[fj]
      if (verticalOverlapRatioRect(frame, other) < 0.45) continue
      const frameRight = frame.x + frame.width
      const otherRight = other.x + other.width
      if (other.x >= frameRight - 4) {
        // Sibling to the right: split cleanly at midpoint gutter
        const gutter = (frameRight + other.x) * 0.5
        maxX = Math.min(maxX, gutter)
        hasHorizontalSibling = true
      } else if (frame.x >= otherRight - 4) {
        // Sibling to the left: split cleanly at midpoint gutter
        const gutter = (otherRight + frame.x) * 0.5
        minX = Math.max(minX, gutter)
        hasHorizontalSibling = true
      }
    }
    return { minX, maxX, hasHorizontalSibling }
  })

  // Record side-by-side frame vertical bands + gutter split X positions for `buildVisualLines` guard
  for (let fi = 0; fi < frameClusters.length; fi += 1) {
    for (let fj = fi + 1; fj < frameClusters.length; fj += 1) {
      const a = frameClusters[fi]
      const b = frameClusters[fj]
      if (verticalOverlapRatioRect(a, b) < 0.45) continue
      const left = a.x <= b.x ? a : b
      const right = a.x <= b.x ? b : a
      if (right.x < left.x + left.width - 4) continue
      const gutterX = round1((left.x + left.width + right.x) * 0.5)
      const bandY = Math.min(left.y, right.y) - 22
      const bandBottom = Math.max(left.y + left.height, right.y + right.height) + 6
      const existing = sideBySideFrameBands.find(
        (band) => Math.min(band.bottom, bandBottom) - Math.max(band.y, bandY) >= 20,
      )
      if (existing) {
        existing.y = Math.min(existing.y, bandY)
        existing.bottom = Math.max(existing.bottom, bandBottom)
        if (!existing.splitXs.some((sx) => Math.abs(sx - gutterX) <= 4)) {
          existing.splitXs.push(gutterX)
          existing.splitXs.sort((u, v) => u - v)
        }
      } else {
        sideBySideFrameBands.push({ y: bandY, bottom: bandBottom, splitXs: [gutterX] })
      }
    }
  }

  // 1. Graphics-guided frame classification (exact top/bottom rule bounds + per-frame item slicing!)
  for (let fi = 0; fi < frameClusters.length; fi += 1) {
    const frame = frameClusters[fi]
    const xBound = frameXBounds[fi]
    const frameItemList: RawTextItem[] = []

    for (const r of rows) {
      const midY = (r.y + r.bottom) * 0.5
      const inVerticalFrame = midY >= frame.y - 4 && midY <= frame.y + frame.height + 4
      const inAlgoHeaderBand = r.y >= frame.y - 20 && r.bottom <= frame.y + 6
      if (!inVerticalFrame && !inAlgoHeaderBand) continue

      const slicedItems = r.items.filter((it) => {
        if (framedItems.has(it)) return false
        const itMidX = it.x + it.width * 0.5
        return itMidX >= xBound.minX && itMidX <= xBound.maxX
      })
      if (slicedItems.length === 0) continue

      const slicedPlain = slicedItems
        .map((it) => sanitizePdfText(it.str))
        .filter(Boolean)
        .join(' ')
        .trim()
      if (!slicedPlain) continue

      if (inAlgoHeaderBand && !inVerticalFrame) {
        // Only pull a row sitting immediately above `frame.y` if it is an `Algorithm N` header!
        if (!ALGORITHM_HEADER_RE.test(slicedPlain)) continue
      } else {
        // Never absorb a Table N / Figure N caption sitting on/just outside top edge,
        // nor any Figure N / Table N caption row (but DO keep `Algorithm N` headers inside Algorithm frames!)
        if (
          (FIGURE_CAPTION_RE.test(slicedPlain) || TABLE_CAPTION_RE.test(slicedPlain)) ||
          (CAPTION_START_RE.test(slicedPlain) && !ALGORITHM_HEADER_RE.test(slicedPlain) && r.y < frame.y + 2)
        ) {
          continue
        }
      }

      for (const it of slicedItems) frameItemList.push(it)
    }

    if (frameItemList.length === 0) continue
    const frameRows = buildRawRows(frameItemList)
    if (frameRows.length === 0) continue

    // Guard: Page 1 title frame (e.g. NeurIPS thick top bar + thin bottom bar around title!)
    if (pageNumber === 1 && frame.y < pageHeight * 0.25) {
      const avgFs = frameRows.reduce((s, r) => s + r.fontSize, 0) / frameRows.length
      if (avgFs >= medianFontSize * 1.25 && frameRows.length <= 4) {
        continue
      }
    }

    // Check for Algorithm pseudocode block first!
    const isAlgorithm = isAlgorithmFrameRows(frameRows)

    // Measure whether this frame holds a multi-column/numeric data table vs boxed text/prompt/dialogue
    const substantiveRows = frameRows.filter((r) => {
      const plain = r.plainText
      return plain.length >= 4 && !RADICAL_OR_ORNAMENT_RE.test(plain)
    })
    const denom = Math.max(1, substantiveRows.length)
    const multiCellRows = substantiveRows.filter(
      (r) => r.cellCount >= 3 || (r.cellCount >= 2 && (frame.vruleCount >= 1 || r.numericCellRatio >= 0.35)),
    ).length
    const numericRows = substantiveRows.filter((r) => r.numericCellRatio >= 0.25).length
    const longProseRows = substantiveRows.filter((r) => {
      const plain = r.plainText
      const stops = plain.match(PROSE_STOPWORD_RE)?.length ?? 0
      return r.cellCount === 1 && plain.length >= 34 && r.numericCellRatio < 0.2 && stops >= 2
    }).length

    const multiCellRatio = multiCellRows / denom
    const numericRatio = numericRows / denom
    const proseRatio = longProseRows / denom

    // Check if there are interior vertical column dividers (not just outer left/right border lines!)
    const interiorVrules = graphics
      ? graphics.vrules.filter(
          (v) =>
            v.x > frame.x + 8 &&
            v.x < frame.x + frame.width - 8 &&
            v.y >= frame.y - 6 &&
            v.y + v.height <= frame.y + frame.height + 6,
        ).length
      : 0

    // Note: some tables (e.g. Attention Table 4 "Parser | Training | WSJ 23 F1") have long text in col 1
    // separated by vertical rules + a numeric last column -> interiorVrules >= 2 OR numericRatio >= 0.35
    const isNumericDataTable =
      !isAlgorithm &&
      ((multiCellRatio >= 0.42 && proseRatio < 0.5) ||
        (numericRatio >= 0.38 && substantiveRows.length >= 2 && proseRatio < 0.5) ||
        (interiorVrules >= 2 && proseRatio < 0.55))

    for (const it of frameItemList) framedItems.add(it)

    if (isAlgorithm || isNumericDataTable) {
      const x = Math.min(frame.x, ...frameRows.map((r) => r.x))
      const y = Math.min(frame.y, ...frameRows.map((r) => r.y))
      const right = Math.max(frame.x + frame.width, ...frameRows.map((r) => r.right))
      const bottom = Math.max(frame.y + frame.height, ...frameRows.map((r) => r.bottom))
      const itemSet = new Set<RawTextItem>(frameItemList)
      let col: -1 | 0 | 1 = 0
      if (columnCount === 2) {
        if (right <= splitX + 6) col = 0
        else if (x >= splitX - 6) col = 1
        else col = -1
      }
      tableBands.push({
        column: col,
        x,
        y,
        right,
        bottom,
        rows: frameRows,
        itemSet,
        isAlgorithm,
      })
    } else if (frame.kind === 'callout-box' || proseRatio >= 0.25 || substantiveRows.length >= 2) {
      // Single-column boxed prompt/dialogue template (e.g. DeepSeek-R1 Table 1 & Table 2):
      // keep as translatable `boxed: true` prose with preserved box bounds!
      boxedProseFrames.push({
        x: round1(frame.x),
        y: round1(frame.y),
        width: round1(frame.width),
        height: round1(frame.height),
      })
    }
  }

  // Consolidate side-by-side Algorithm pairs (e.g. Mamba p.6 Algorithm 1 & Algorithm 2) into
  // ONE seamless full-width high-DPI plate with clean sequential per-algorithm text (ZERO cross-merging!)
  for (let i = 0; i < tableBands.length; i += 1) {
    const a = tableBands[i]
    if (!a.isAlgorithm) continue
    for (let j = i + 1; j < tableBands.length; j += 1) {
      const b = tableBands[j]
      if (!b.isAlgorithm) continue
      const vOverlap = verticalOverlapRatioRect(
        { y: a.y, height: a.bottom - a.y },
        { y: b.y, height: b.bottom - b.y },
      )
      if (vOverlap < 0.65) continue
      const left = a.x <= b.x ? a : b
      const right = a.x <= b.x ? b : a
      const hGap = right.x - left.right
      if (hGap >= -4 && hGap <= 28) {
        const mergedItems = new Set<RawTextItem>([...left.itemSet, ...right.itemSet])
        const mergedX = Math.min(left.x, right.x)
        const mergedRight = Math.max(left.right, right.right)
        let mergedCol: -1 | 0 | 1 = 0
        if (columnCount === 2) {
          if (mergedRight <= splitX + 6) mergedCol = 0
          else if (mergedX >= splitX - 6) mergedCol = 1
          else mergedCol = -1
        }
        tableBands[i] = {
          column: mergedCol,
          x: mergedX,
          y: Math.min(left.y, right.y),
          right: mergedRight,
          bottom: Math.max(left.bottom, right.bottom),
          rows: [...left.rows, ...right.rows],
          itemSet: mergedItems,
          isAlgorithm: true,
        }
        tableBands.splice(j, 1)
        j -= 1
      }
    }
  }

  // Track whole rows whose items were claimed by framed regions (tables, algorithms, or boxed prose)
  const framedRowIndices = new Set<number>()
  for (let i = 0; i < rows.length; i += 1) {
    if (rows[i].items.some((it) => framedItems.has(it))) {
      framedRowIndices.add(i)
    }
  }

  // 2. Heuristic table detection for rule-less tables or runs without `graphics`
  if (rows.length >= 2) {
    const captionRows = rows.filter((r) => TABLE_CAPTION_RE.test(r.plainText))
    const captionRowSet = new Set<number>()
    for (let i = 0; i < rows.length; i += 1) {
      const plain = rows[i].plainText
      if (CAPTION_START_RE.test(plain)) {
        captionRowSet.add(i)
        // Mark immediate continuation lines of the caption too so lookback NEVER steals them!
        for (let k = i + 1; k < rows.length && k <= i + 4; k += 1) {
          const prevR = rows[k - 1]
          const curR = rows[k]
          const gap = curR.y - prevR.bottom
          if (gap > Math.max(medianFontSize * 0.9, 10)) break
          const curPlain = curR.plainText
          if (curR.cellCount >= 3 || curR.numericCellRatio >= 0.35) break
          if (curR.fontSize < medianFontSize * 0.85) break
          captionRowSet.add(k)
          if (/[.!?。！？)]$/.test(curPlain) && curR.right - curR.x < pageWidth * 0.65) break
        }
      }
    }

    const isNearTableCaption = (y: number, bottom: number): boolean =>
      captionRows.some((c) => {
        const gapAbove = y - c.bottom
        const gapBelow = c.y - bottom
        return (gapAbove >= -4 && gapAbove <= 95) || (gapBelow >= -4 && gapBelow <= 95)
      })

    const isTabularRow = (idx: number): boolean => {
      if (framedRowIndices.has(idx) || captionRowSet.has(idx)) return false
      const r = rows[idx]
      const plain = r.plainText
      if (TABLE_CAPTION_RE.test(plain) || CAPTION_START_RE.test(plain)) return false
      const relY = r.y / pageHeight
      if (relY < 0.05 || relY > 0.94) return false

      // NEVER consume display equations as tables!
      if (isMathHeavyRow(r, fractionHrules)) return false

      const nearCap = isNearTableCaption(r.y, r.bottom)
      const fitsSingleColumn =
        columnCount === 2 && (r.right <= splitX + 6 || r.x >= splitX - 6)

      if (r.cellCount >= 3) {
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

    let curRows: RawRowGroup[] = []
    let curRowIndices: number[] = []

    const flushBand = () => {
      if (curRows.length === 0) return
      const first = curRows[0]
      const last = curRows[curRows.length - 1]
      const nearCap = isNearTableCaption(first.y, last.bottom)
      const multiCellRows = curRows.filter((r) => r.cellCount >= 3).length
      const numericRows = curRows.filter((r) => r.numericCellRatio >= 0.25).length
      const combinedText = curRows.map((r) => r.text).join(' ')

      // Guard against Page-1 author/affiliation grids (e.g. Attention Is All You Need p.1)!
      const isPage1AuthorGrid =
        pageNumber === 1 &&
        first.y < pageHeight * 0.45 &&
        numericRows === 0 &&
        !nearCap &&
        (AUTHOR_AFFIL_RE.test(combinedText) || numericRows === 0)

      const valid =
        !isPage1AuthorGrid &&
        ((curRows.length >= 3 && (multiCellRows >= 2 || numericRows >= 2 || nearCap)) ||
          (curRows.length >= 2 && nearCap && (multiCellRows >= 1 || numericRows >= 1)))

      if (valid) {
        let bandX = Math.min(...curRows.map((r) => r.x))
        let bandRight = Math.max(...curRows.map((r) => r.right))
        let firstIdx = curRowIndices[0]

        for (let lookback = 0; lookback < 2 && firstIdx > 0; lookback += 1) {
          const candIdx = firstIdx - 1
          if (framedRowIndices.has(candIdx) || captionRowSet.has(candIdx)) break
          const cand = rows[candIdx]
          const topRow = curRows[0]
          const gap = topRow.y - cand.bottom
          const plain = cand.text.replace(/\s*\|\s*/g, ' ').trim()
          const isCapOrHeading =
            CAPTION_START_RE.test(plain) ||
            TABLE_CAPTION_RE.test(plain) ||
            HEADING_START_RE.test(plain)
          const endsLikeSentence = /[.!?。！？]$/.test(plain)
          const withinHoriz = cand.x >= bandX - 42 && cand.right <= bandRight + 42
          if (
            !isCapOrHeading &&
            !endsLikeSentence &&
            !isMathHeavyRow(cand, fractionHrules) &&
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
        tableBands.push({ column: col, x, y, right, bottom, rows: [...curRows], itemSet })
      }
      curRows = []
      curRowIndices = []
    }

    for (let i = 0; i < rows.length; i += 1) {
      if (isTabularRow(i)) {
        const r = rows[i]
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
        const r = rows[i]
        const nextIdx = i + 1
        const prev = curRows[curRows.length - 1]
        const plain = r.text.replace(/\s*\|\s*/g, ' ').trim()
        const isCaption = captionRowSet.has(i) || CAPTION_START_RE.test(plain)
        if (
          !framedRowIndices.has(i) &&
          !isCaption &&
          !isMathHeavyRow(r, fractionHrules) &&
          nextIdx < rows.length &&
          isTabularRow(nextIdx) &&
          r.y - prev.bottom <= Math.max(medianFontSize * 1.8, 18) &&
          rows[nextIdx].y - r.bottom <= Math.max(medianFontSize * 1.8, 18) &&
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
  }

  return { tableBands, boxedProseFrames, sideBySideFrameBands }
}

function buildVisualLines(
  rows: RawRowGroup[],
  excludedItems: Set<RawTextItem>,
  pageWidth: number,
  columnCount: 1 | 2,
  columnSplitX: number | undefined,
  sideBySideFrameBands: SideBySideFrameBand[] = [],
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
    let hasMathControlGlyph = false

    for (let i = 0; i < ordered.length; i += 1) {
      const it = ordered[i]
      const prev = i > 0 ? ordered[i - 1] : null
      if (hasControlGlyph(it.str)) hasMathControlGlyph = true
      const piece = it.str.replace(CONTROL_CHAR_RE, '')
      if (prev) {
        const gap = it.x - (prev.x + prev.width)
        const spaceThreshold = Math.max(1.2, Math.min(prev.fontSize, it.fontSize) * 0.16)
        if (gap > spaceThreshold && !text.endsWith(' ') && !piece.startsWith(' ')) {
          text += ' '
        }
      }
      text += piece
      x = Math.min(x, it.x)
      y = Math.min(y, it.y)
      right = Math.max(right, it.x + it.width)
      bottom = Math.max(bottom, it.y + Math.max(it.height, it.fontSize))

      const len = piece.trim().length
      if (len > 0) {
        weightedFont += it.fontSize * len
        charCount += len
        if (BOLD_FONT_NAME_RE.test(it.fontName)) boldChars += len
        if (MATH_FONT_NAME_RE.test(it.fontName)) mathFontChars += len
      }
    }

    const cleaned = text.replace(/\s+/g, ' ').trim()
    if (!cleaned && !hasMathControlGlyph) return null
    const avgFont = charCount > 0 ? weightedFont / charCount : ordered[0].fontSize
    return {
      column,
      x,
      y,
      right,
      bottom,
      width: Math.max(1, right - x),
      height: Math.max(avgFont, bottom - y),
      fontSize: round1(avgFont),
      text: cleaned,
      items: ordered,
      isBoldLike: charCount > 0 && boldChars / charCount >= 0.65,
      isMathFontHeavy: charCount > 0 && mathFontChars / charCount >= 0.42,
      hasMathControlGlyph,
    }
  }

  for (const row of rows) {
    const remaining = row.items.filter((it) => !excludedItems.has(it))
    if (remaining.length === 0) continue

    const ordered = [...remaining].sort((a, b) => a.x - b.x)
    if (columnCount === 1) {
      // General side-by-side frame guard: on a 1-column page, NEVER merge text items horizontally
      // across two distinct side-by-side `table-frame` / `callout-box` frames!
      const rowMidY = (row.y + row.bottom) * 0.5
      const matchingBand = sideBySideFrameBands.find(
        (band) => rowMidY >= band.y && rowMidY <= band.bottom && band.splitXs.length > 0,
      )
      if (matchingBand) {
        const buckets: RawTextItem[][] = Array.from({ length: matchingBand.splitXs.length + 1 }, () => [])
        for (const it of ordered) {
          const itMidX = it.x + it.width * 0.5
          let lane = 0
          while (lane < matchingBand.splitXs.length && itMidX >= matchingBand.splitXs[lane]) {
            lane += 1
          }
          buckets[lane].push(it)
        }
        for (const bucket of buckets) {
          const seg = finalizeSegment(bucket, 0)
          if (seg) lines.push(seg)
        }
        continue
      }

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
        left: round1(fallbackLeft),
        right: round1(fallbackRight),
        width: round1(Math.max(40, fallbackRight - fallbackLeft)),
      }
    }
    const left = Math.max(12, percentile(sample.map((l) => l.x), 0.12))
    const right = Math.min(pageWidth - 12, percentile(sample.map((l) => l.right), 0.92))
    const safeRight = Math.max(left + 40, right)
    return {
      left: round1(left),
      right: round1(safeRight),
      width: round1(safeRight - left),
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
    col0.width = round1(Math.max(40, col0.right - col0.left))

    const col1 = measureGroup(
      lines.filter((l) => l.column === 1),
      columnSplitX + gutterHalf,
      pageWidth - defaultMargin,
    )
    col1.left = Math.max(col1.left, columnSplitX + 4)
    col1.width = round1(Math.max(40, col1.right - col1.left))

    const fullLeft = Math.min(col0.left, defaultMargin)
    const fullRight = Math.max(col1.right, pageWidth - defaultMargin)
    const full: ColumnBound = {
      left: round1(fullLeft),
      right: round1(fullRight),
      width: round1(Math.max(80, fullRight - fullLeft)),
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
  const trimmed = text.trim()
  if (!trimmed) return 0
  // Pure citation lines like `[38, 2, 9].` must NEVER be classified as math formulas!
  if (PURE_CITATION_RE.test(trimmed)) return 0

  const compact = trimmed.replace(/\s+/g, '')
  if (!compact) return 0
  const symMatches = compact.match(MATH_SYMBOL_RE) ?? []
  const mathAlphaMatches = compact.match(MATH_ALPHA_RE) ?? []
  const opMatches = compact.match(MATH_OP_RE) ?? []
  const asciiWords = trimmed.match(/[A-Za-z]{3,}/g) ?? []
  const wordChars = asciiWords.reduce((acc, w) => acc + w.length, 0)
  const stopwords = trimmed.match(PROSE_STOPWORD_RE) ?? []

  // Unicode Mathematical Alphanumeric chars are counted in code points (2 UTF-16 code units each!)
  const codePointLen = Array.from(compact).length
  const mathAlphaRatio = mathAlphaMatches.length / Math.max(1, codePointLen)

  const symbolScore =
    (symMatches.length * 2.4 + opMatches.length * 1.3 + mathAlphaMatches.length * 1.15) /
    Math.max(1, codePointLen)
  const fontScore = totalLines > 0 ? mathFontHeavyLines / totalLines : 0
  const lowProseBoost =
    wordChars / Math.max(1, codePointLen) < 0.32 &&
    symMatches.length + opMatches.length + mathAlphaMatches.length >= 2
      ? 0.35
      : 0
  const mathAlphaBoost =
    mathAlphaRatio >= 0.45 && stopwords.length <= 1 ? 0.32 : 0
  const eqNumBoost = EQUATION_NUM_RE.test(trimmed) && codePointLen < 140 ? 0.25 : 0
  const eqCount = (trimmed.match(/=/g) ?? []).length
  const funcEqBoost =
    eqCount >= 1 &&
    MATH_FUNC_EQ_RE.test(trimmed) &&
    stopwords.length <= 1 &&
    !/[.!?]$/.test(trimmed) &&
    codePointLen < 180
      ? 0.42
      : 0

  // Prose damping: normal English sentences with inline math variables (`For each question q, GRPO...`)
  const proseDamp =
    stopwords.length >= 3 && wordChars / Math.max(1, codePointLen) >= 0.52 ? 0.45 : 1.0

  const raw = (symbolScore + fontScore * 0.55 + lowProseBoost + mathAlphaBoost + eqNumBoost + funcEqBoost) * proseDamp
  return Math.min(1, Math.round(raw * 100) / 100)
}

export function hasEnglishConditionProse(text: string): boolean {
  return CONDITION_PROSE_RE.test(text)
}

function isPureProseLine(line: VisualLine, pageWidth: number): boolean {
  const stops = line.text.match(PROSE_STOPWORD_RE)?.length ?? 0
  const asciiWords = line.text.match(/[A-Za-z]{3,}/g)?.length ?? 0
  return (
    stops >= 2 &&
    asciiWords >= 6 &&
    line.width >= pageWidth * 0.45 &&
    !EQUATION_NUM_RE.test(line.text) &&
    !line.hasMathControlGlyph
  )
}

/**
 * Absorbs tiny math fraction denominators / subscripts / superscripts (e.g. `dk` under `\sqrt{d_k}`,
 * `1 2 G`, `θ old`) AND detached `\sqrt` radical glyphs (`√︁ √`, `□`) back into their parent visual
 * line so inline radicals & subscripts never float as standalone formula boxes!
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

    // Case A: Pure detached radical / math ornament / big-delimiter line (e.g. `√︁ √`, `□`, `∑︁`)
    // May have `fontSize === medianFontSize` because LaTeX shifts `\sqrt` glyph upward!
    const isRadicalOrDelimiter =
      (clean.length === 0 && frag.hasMathControlGlyph) ||
      (clean.length <= 12 &&
        RADICAL_OR_ORNAMENT_RE.test(clean) &&
        !/^\d{1,4}$/.test(clean) &&
        /[√∑∏∫∮]/.test(clean || ''))

    // Case B: Small-font subscript/superscript/inline-index row (e.g. `1 2 G`, `θ old θ`, `ref i`, `dk`, `2`)
    const hasLongAsciiWord = /[A-Za-z]{5,}/.test(clean)
    const isSmallMathSubscript =
      !isRadicalOrDelimiter &&
      clean.length > 0 &&
      clean.length <= 18 &&
      !/^\d{1,4}$/.test(clean) &&
      !PURE_CITATION_RE.test(clean) &&
      !hasLongAsciiWord &&
      frag.fontSize <= medianFontSize * 0.88 &&
      (frag.width <= pageWidth * 0.16 ||
        (frag.fontSize <= medianFontSize * 0.80 && frag.width <= pageWidth * 0.60))

    // Case C: Original tiny math fragment (<= 8 chars, slightly smaller than median)
    const isTinyFragment =
      !isRadicalOrDelimiter &&
      !isSmallMathSubscript &&
      clean.length > 0 &&
      clean.length <= 8 &&
      !/^\d{1,4}$/.test(clean) &&
      !PURE_CITATION_RE.test(clean) &&
      frag.width <= pageWidth * 0.14 &&
      frag.fontSize <= medianFontSize * 0.96

    if (!isRadicalOrDelimiter && !isSmallMathSubscript && !isTinyFragment) continue

    let bestTarget = -1
    let bestScore = Infinity

    for (let j = 0; j < ordered.length; j += 1) {
      if (j === i || absorbed.has(j)) continue
      const host = ordered[j]
      if (host.column !== frag.column) continue
      const hostClean = host.text.trim()
      if (hostClean.length <= clean.length + 1 && !isRadicalOrDelimiter) continue
      if (RADICAL_OR_ORNAMENT_RE.test(hostClean) && hostClean.length <= 8) continue

      // Host must horizontally cover or sit closely near the fragment
      const horizSlack = isRadicalOrDelimiter ? 24 : 18
      if (frag.right < host.x - horizSlack || frag.x > host.right + horizSlack) continue
      // For wide multi-subscript rows (like `θ old θ` spanning x=78..284), require host to cover most of it
      if (frag.width > pageWidth * 0.16 && (frag.x < host.x - 10 || frag.right > host.right + 10)) {
        continue
      }

      const gapBelowHost = frag.y - host.bottom
      const gapAboveHost = host.y - frag.bottom
      const overlapY = Math.min(frag.bottom, host.bottom) - Math.max(frag.y, host.y)
      const dist = overlapY >= 0 ? -overlapY : Math.max(gapBelowHost, gapAboveHost)
      const maxDist = isRadicalOrDelimiter ? medianFontSize * 0.78 : medianFontSize * 0.65

      if (dist <= maxDist) {
        // Radicals sit ABOVE their host line (prefer host immediately below: gapAboveHost >= -4);
        // Subscripts/denominators sit BELOW their host line (prefer host immediately above)!
        const penalty = isRadicalOrDelimiter
          ? gapBelowHost > 0
            ? 8
            : 0
          : gapAboveHost > 0
            ? 3
            : 0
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
      if (frag.hasMathControlGlyph) host.hasMathControlGlyph = true
      if (clean && !isRadicalOrDelimiter) {
        // Preserve trailing equation number `(1)` at the end so equation classification stays accurate
        const eqTail = host.text.match(/\s*(\(\d+(?:\.\d+)?\))\s*$/)
        if (eqTail && eqTail.index !== undefined) {
          const bodyPart = host.text.slice(0, eqTail.index).trim()
          host.text = `${bodyPart} ${clean} ${eqTail[1]}`.replace(/\s+/g, ' ').trim()
        } else {
          host.text = `${host.text} ${clean}`.replace(/\s+/g, ' ').trim()
        }
      } else if (clean && isRadicalOrDelimiter && host.text.length < 40) {
        // Keep radical symbol on short math expressions without polluting long prose sentences
        const eqTail = host.text.match(/\s*(\(\d+(?:\.\d+)?\))\s*$/)
        if (eqTail && eqTail.index !== undefined) {
          const bodyPart = host.text.slice(0, eqTail.index).trim()
          host.text = `${bodyPart} ${clean} ${eqTail[1]}`.replace(/\s+/g, ' ').trim()
        } else {
          host.text = `${host.text} ${clean}`.replace(/\s+/g, ' ').trim()
        }
      }
      absorbed.add(i)
    }
  }

  return ordered.filter((_, idx) => !absorbed.has(idx))
}

/**
 * Tags lines participating in the same mathematical fraction (straddling a short `hrule`
 * fraction bar from `graphics`) so `clusterColumnLines` keeps numerator, baseline, equation
 * number, and denominator locked together inside ONE unified `formula` block!
 */
function tagFractionGroups(
  lines: VisualLine[],
  pageWidth: number,
  pageHeight: number,
  graphics: PageGraphicsData | undefined,
  boxedProseFrames: Rect[],
): void {
  if (!graphics || lines.length === 0) return

  const tableFrames = graphics.clusters.filter((c) => c.kind === 'table-frame' || c.kind === 'figure')
  const fractionBars = graphics.hrules.filter((hr) => {
    if (hr.width < 5 || hr.width > pageWidth * 0.45) return false
    // Skip footnote separator rules (left-aligned near bottom)
    if (hr.y > pageHeight * 0.65 && hr.width >= 60 && hr.x <= pageWidth * 0.22) return false
    // Skip rules inside table frames, figure clusters, or boxed-prose dialogue (e.g. inline \sqrt vinculum inside Table 2!)
    for (const fc of tableFrames) {
      if (rectsOverlap(fc, hr, 4, 4)) return false
    }
    for (const bf of boxedProseFrames) {
      if (rectsOverlap(bf, hr, 2, 2)) return false
    }
    return true
  })

  if (fractionBars.length === 0) return

  // Group horizontally aligned fraction bars on the same equation baseline (e.g. Eq (1) has 3 bars at y=158.7)
  const barGroups: Array<{ y: number; minX: number; maxX: number }> = []
  for (const bar of [...fractionBars].sort((a, b) => a.y - b.y || a.x - b.x)) {
    const existing = barGroups.find((bg) => Math.abs(bg.y - bar.y) <= 8)
    if (existing) {
      existing.minX = Math.min(existing.minX, bar.x)
      existing.maxX = Math.max(existing.maxX, bar.x + bar.width)
    } else {
      barGroups.push({ y: bar.y, minX: bar.x, maxX: bar.x + bar.width })
    }
  }

  let groupId = 1
  for (const bg of barGroups) {
    const matched: VisualLine[] = []
    for (const line of lines) {
      if (isPureProseLine(line, pageWidth)) continue
      if (CAPTION_START_RE.test(line.text)) continue
      // Line sits vertically near the fraction bar (numerator above, equals/eqnum middle, denominator below)
      const distAbove = bg.y - line.bottom
      const distBelow = line.y - bg.y
      const overlapsBarY = line.y <= bg.y + 4 && line.bottom >= bg.y - 4
      const nearY = overlapsBarY || (distAbove >= -4 && distAbove <= 18) || (distBelow >= -4 && distBelow <= 16)
      if (!nearY) continue

      const horizOverlap =
        line.right >= bg.minX - 24 && line.x <= bg.maxX + 24
      const eqNumOnSameBaseline =
        EQUATION_NUM_RE.test(line.text) && Math.abs((line.y + line.bottom) * 0.5 - bg.y) <= 18
      if (horizOverlap || eqNumOnSameBaseline) {
        matched.push(line)
      }
    }

    if (matched.length >= 2) {
      const existingIds = new Set(matched.map((m) => m.fractionGroupId).filter((v): v is number => v !== undefined))
      const assignedId = existingIds.size > 0 ? Math.min(...existingIds) : groupId++
      for (const m of matched) {
        m.fractionGroupId = assignedId
      }
      if (existingIds.size > 1) {
        for (const l of lines) {
          if (l.fractionGroupId !== undefined && existingIds.has(l.fractionGroupId)) {
            l.fractionGroupId = assignedId
          }
        }
      }
    }
  }
}

function isDisplayMathLine(line: VisualLine, colLeft: number, refFont: number): boolean {
  if (PURE_CITATION_RE.test(line.text)) return false
  if (line.fractionGroupId !== undefined) return true
  if (line.hasMathControlGlyph) return true
  if (EQUATION_NUM_RE.test(line.text) && line.text.length < 150) return true
  const mr = estimateMathRatio(line.text, line.isMathFontHeavy ? 1 : 0, 1)
  if (mr >= 0.45) return true
  if (line.x - colLeft > refFont * 2.2 && mr >= 0.30) return true
  return false
}

function isLineInsideAnyRect(line: VisualLine, rects: Rect[]): Rect | null {
  const cy = (line.y + line.bottom) * 0.5
  const cx = (line.x + line.right) * 0.5
  for (const r of rects) {
    if (cx >= r.x - 14 && cx <= r.x + r.width + 14 && cy >= r.y - 4 && cy <= r.y + r.height + 4) {
      return r
    }
  }
  return null
}

function clusterColumnLines(
  colLines: VisualLine[],
  medianFontSize: number,
  colBound: ColumnBound,
  boxedProseFrames: Rect[],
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

    // Force-keep lines in the same fraction group locked together!
    if (
      prev.fractionGroupId !== undefined &&
      prev.fractionGroupId === next.fractionGroupId
    ) {
      current.push(next)
      continue
    }

    // Force-split across boxed-prose frame boundary (outside <-> inside Table 1 / Table 2)
    const prevBox = isLineInsideAnyRect(prev, boxedProseFrames)
    const nextBox = isLineInsideAnyRect(next, boxedProseFrames)
    if (prevBox !== nextBox) {
      clusters.push(current)
      current = [next]
      continue
    }

    const prevIsDisplayEq = !prevBox && isDisplayMathLine(prev, colLeft, refFont)
    const nextIsDisplayEq = !nextBox && isDisplayMathLine(next, colLeft, refFont)

    // Keep consecutive lines of a multi-line display equation (e.g. GRPO Eq (1) line 1 + line 2)
    // TOGETHER unless `prev` already ended with an equation number `(N)` (separating Eq (1) from Eq (2)!)
    if (prevIsDisplayEq && nextIsDisplayEq) {
      const prevHasEqNum = current.some((l) => EQUATION_NUM_ANY_RE.test(l.text))
      const nextIsSeparateEqGroup =
        next.fractionGroupId !== undefined &&
        current.some((l) => l.fractionGroupId !== undefined && l.fractionGroupId !== next.fractionGroupId)
      if (!prevHasEqNum && !nextIsSeparateEqGroup && verticalGap <= Math.max(refFont * 1.45, 16)) {
        current.push(next)
        continue
      }
      if (prevHasEqNum || nextIsSeparateEqGroup) {
        clusters.push(current)
        current = [next]
        continue
      }
    }

    // Pure citation continuation line (`[38, 2, 9].`) should stay merged with its parent line!
    if (PURE_CITATION_RE.test(next.text) && verticalGap <= Math.max(refFont * 0.75, 8)) {
      current.push(next)
      continue
    }

    const largeGap = verticalGap > Math.max(refFont * 0.75, 7.5)
    const fontJump = fontRatio >= 1.16
    const boldBoundary = prev.isBoldLike !== next.isBoldLike && prev.text.length < 75
    const startsCaption = CAPTION_START_RE.test(next.text)
    const startsHeading =
      HEADING_START_RE.test(next.text) &&
      next.text.length < 90 &&
      (next.isBoldLike || next.fontSize > medianFontSize * 1.05)

    const prevEndedSentence = /[.!?:。！？]$/.test(prev.text)

    // Guard `[38] and byte-pair...`: only treat `[N] ` as a list-item boundary when it is NOT
    // a mid-sentence lowercase continuation!
    const startsBracketList =
      BRACKET_LIST_RE.test(next.text) &&
      !/^\[\d+\]\s+[a-z]/.test(next.text) &&
      (prevEndedSentence || verticalGap > refFont * 0.35 || BRACKET_LIST_RE.test(current[0].text))
    const startsList = BULLET_LIST_RE.test(next.text) || startsBracketList

    const prevWasShortLine = prev.width < colExpectedWidth * 0.64
    const nextIndented = next.x - colLeft > refFont * 1.15 && Math.abs(next.x - prev.x) > refFont * 0.9
    const horizontalDisjoint = next.right < prev.x - 14 || next.x > prev.right + 14
    const mathTransition =
      !prevBox &&
      !PURE_CITATION_RE.test(next.text) &&
      prev.isMathFontHeavy !== next.isMathFontHeavy &&
      verticalGap > refFont * 0.4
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

function classifyBlock(
  lines: VisualLine[],
  text: string,
  pageNumber: number,
  pageWidth: number,
  pageHeight: number,
  medianFontSize: number,
  bounds: Rect,
  inBoxedProse: boolean,
  footnoteRuleY: number | null,
): { kind: LayoutBlockKind; mathRatio: number; translatable: boolean; hasConditionProse?: boolean } {
  const avgFont = lines.reduce((sum, l) => sum + l.fontSize, 0) / lines.length
  const mathHeavyLines = lines.filter((l) => l.isMathFontHeavy).length
  const hasFractionOrControl = lines.some(
    (l) => l.fractionGroupId !== undefined || l.hasMathControlGlyph,
  )
  const mathRatio = estimateMathRatio(text, mathHeavyLines, lines.length)
  const relY = bounds.y / pageHeight
  const relBottom = (bounds.y + bounds.height) / pageHeight

  // Page header / footer / standalone page number
  if (
    !inBoxedProse &&
    (relY < 0.055 || relBottom > 0.945) &&
    lines.length <= 2 &&
    text.length <= 120 &&
    avgFont <= medianFontSize * 1.05 &&
    !hasFractionOrControl &&
    !EQUATION_NUM_RE.test(text)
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

  // Boxed prompt/dialogue prose (e.g. DeepSeek-R1 Table 1 & Table 2):
  // Keep translatable as `paragraph` so prompt templates & dialogue render cleanly inside their box
  // without floating detached formula cards!
  if (inBoxedProse) {
    return {
      kind: 'paragraph',
      mathRatio,
      translatable: text.trim().length > 2 && !/^\.{2,}$/.test(text.replace(/\s+/g, '')),
    }
  }

  // Display formula / equation block (checked BEFORE footnote so bottom-of-page Eq (7) is NEVER a footnote!)
  const wordCount = (text.match(/[A-Za-z]{3,}/g) ?? []).length
  const stopwords = (text.match(PROSE_STOPWORD_RE) ?? []).length
  if (
    !PURE_CITATION_RE.test(text) &&
    (hasFractionOrControl ||
      mathRatio >= 0.42 ||
      (mathRatio >= 0.28 && wordCount <= 5 && lines.length <= 4) ||
      (EQUATION_NUM_RE.test(text) && wordCount <= 10 && stopwords <= 2 && lines.length <= 6))
  ) {
    const cond = hasEnglishConditionProse(text)
    return { kind: 'formula', mathRatio: Math.max(mathRatio, hasFractionOrControl ? 0.65 : mathRatio), translatable: cond, hasConditionProse: cond }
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

  // Footnote: either below a footnote separator rule OR smaller font (`<= median * 0.92`) near bottom
  if (
    (footnoteRuleY !== null && bounds.y >= footnoteRuleY - 2 && avgFont <= medianFontSize * 0.96) ||
    (relY > 0.72 && avgFont <= medianFontSize * 0.92)
  ) {
    return { kind: 'footnote', mathRatio, translatable: true }
  }

  // List item (guard against mid-sentence `[38] and ...`)
  if (BULLET_LIST_RE.test(text) || (BRACKET_LIST_RE.test(text) && !/^\[\d+\]\s+[a-z]/.test(text))) {
    return { kind: 'list-item', mathRatio, translatable: true }
  }

  const isTinyLabel = text.length <= 3 && bounds.width < pageWidth * 0.08 && lines.length === 1
  return {
    kind: 'paragraph',
    mathRatio,
    translatable: !isTinyLabel,
  }
}

function detectBlockAlignment(
  lines: VisualLine[],
  bounds: Rect,
  colBound: ColumnBound,
  pageWidth: number,
  kind: LayoutBlockKind,
): TextAlign {
  if (kind === 'table' || kind === 'footnote' || kind === 'list-item') return 'left'

  const colCenter = (colBound.left + colBound.right) * 0.5
  const pageCenter = pageWidth * 0.5

  // Centered multi-line Title: every line is horizontally centered around page/col center
  if (kind === 'title') {
    const allLinesCentered = lines.every((l) => {
      const lCenter = (l.x + l.right) * 0.5
      return Math.abs(lCenter - pageCenter) <= 24 || Math.abs(lCenter - colCenter) <= 24
    })
    if (allLinesCentered) return 'center'
  }

  // Short / narrow block centered inside its column (e.g. `DeepSeek-AI`, `research@deepseek.com`,
  // `Abstract`, centered `Figure 1:` caption)
  if (bounds.width < colBound.width * 0.80 && bounds.x - colBound.left >= 14) {
    const blockCenter = bounds.x + bounds.width * 0.5
    const nearColCenter = Math.abs(blockCenter - colCenter) <= 18
    const nearPageCenter = Math.abs(blockCenter - pageCenter) <= 18
    if (nearColCenter || nearPageCenter) {
      if (lines.length === 1) return 'center'
      const everyLineCentered = lines.every((l) => {
        const lc = (l.x + l.right) * 0.5
        return Math.abs(lc - colCenter) <= 20 || Math.abs(lc - pageCenter) <= 20
      })
      if (everyLineCentered) return 'center'
    }
  }

  // Right-aligned short line (e.g. date/affiliation on right edge)
  if (
    lines.length === 1 &&
    bounds.width < colBound.width * 0.55 &&
    bounds.x - colBound.left > colBound.width * 0.35 &&
    Math.abs(bounds.x + bounds.width - colBound.right) <= 12
  ) {
    return 'right'
  }

  return 'left'
}

/**
 * Post-pass that merges adjacent display `formula` blocks sitting tightly stacked with no
 * intervening prose (e.g. fraction numerator/denominator or multi-line equations when `graphics`
 * was unavailable in a synthetic test).
 */
function mergeAdjacentFormulaBlocks(blocks: LayoutBlock[], medianFontSize: number): LayoutBlock[] {
  if (blocks.length <= 1) return blocks
  const out: LayoutBlock[] = []

  for (const blk of blocks) {
    const prev = out.length > 0 ? out[out.length - 1] : null
    if (
      prev &&
      prev.kind === 'formula' &&
      blk.kind === 'formula' &&
      prev.column === blk.column &&
      !EQUATION_NUM_ANY_RE.test(prev.text)
    ) {
      const gap = blk.y - (prev.y + prev.height)
      if (gap >= -8 && gap <= Math.max(medianFontSize * 1.4, 16)) {
        const minX = Math.min(prev.x, blk.x)
        const minY = Math.min(prev.y, blk.y)
        const maxR = Math.max(prev.x + prev.width, blk.x + blk.width)
        const maxB = Math.max(prev.y + prev.height, blk.y + blk.height)
        prev.x = round1(minX)
        prev.y = round1(minY)
        prev.width = round1(maxR - minX)
        prev.height = round1(maxB - minY)
        prev.columnLeft = Math.min(prev.columnLeft, blk.columnLeft)
        prev.columnWidth = Math.max(prev.columnWidth, blk.columnWidth, round1(maxR - prev.columnLeft))
        prev.text = `${prev.text} ${blk.text}`.replace(/\s+/g, ' ').trim()
        prev.lineCount += blk.lineCount
        prev.mathRatio = Math.max(prev.mathRatio, blk.mathRatio)
        const cond = hasEnglishConditionProse(prev.text)
        if (cond) {
          prev.hasConditionProse = true
          prev.translatable = true
        }
        continue
      }
    }
    out.push(blk)
  }

  return out
}

function detectNonTextRegions(
  blocks: LayoutBlock[],
  pageWidth: number,
  pageHeight: number,
  columnCount: 1 | 2,
  columnSplitX: number | undefined,
  graphicsFigures?: NonTextRegion[],
): NonTextRegion[] {
  const regions: NonTextRegion[] = []
  let idx = 1

  // 1. Add true graphics-extracted figures & logos first (when `graphics` was supplied)
  if (graphicsFigures && graphicsFigures.length > 0) {
    for (const fg of graphicsFigures) {
      regions.push({ ...fg })
    }
  }

  // 2. Register each table & formula block as a linked HiDPI visual crop region
  const formulaAndTableBlocks = blocks.filter(
    (b) => (b.kind === 'formula' || b.kind === 'table') && b.height >= 8 && b.width >= 16,
  )
  for (let bi = 0; bi < formulaAndTableBlocks.length; bi += 1) {
    const b = formulaAndTableBlocks[bi]
    let padLeft = b.kind === 'table' ? 8 : 6
    let padRight = b.kind === 'table' ? 8 : 6
    let padTop = b.kind === 'table' ? 6 : 5
    let padBottom = b.kind === 'table' ? 6 : 5

    // Clamp padding against adjacent formulas/tables vertically AND horizontally so tightly
    // stacked equations (e.g. Eq (8)/(9)/(10)) or side-by-side tables NEVER emit overlapping crops!
    for (let bj = 0; bj < formulaAndTableBlocks.length; bj += 1) {
      if (bj === bi) continue
      const other = formulaAndTableBlocks[bj]
      const horizOverlap =
        Math.min(b.x + b.width, other.x + other.width) - Math.max(b.x, other.x)
      const vertOverlap =
        Math.min(b.y + b.height, other.y + other.height) - Math.max(b.y, other.y)

      if (
        (other.column === b.column || other.column === -1 || b.column === -1) &&
        horizOverlap > 1
      ) {
        const gapAbove = b.y - (other.y + other.height)
        if (gapAbove >= 0 && gapAbove < padTop * 2 + 1) {
          padTop = Math.min(padTop, Math.max(0.5, (gapAbove - 0.5) * 0.5))
        }
        const gapBelow = other.y - (b.y + b.height)
        if (gapBelow >= 0 && gapBelow < padBottom * 2 + 1) {
          padBottom = Math.min(padBottom, Math.max(0.5, (gapBelow - 0.5) * 0.5))
        }
      }

      if (vertOverlap > 1) {
        const gapLeft = b.x - (other.x + other.width)
        if (gapLeft >= 0 && gapLeft < padLeft * 2 + 1) {
          padLeft = Math.min(padLeft, Math.max(0.5, (gapLeft - 0.5) * 0.5))
        }
        const gapRight = other.x - (b.x + b.width)
        if (gapRight >= 0 && gapRight < padRight * 2 + 1) {
          padRight = Math.min(padRight, Math.max(0.5, (gapRight - 0.5) * 0.5))
        }
      }
    }

    const rx = Math.max(0, round1(b.x - padLeft))
    const ry = Math.max(0, round1(b.y - padTop))
    const rw = Math.min(pageWidth - rx, round1(b.width + padLeft + padRight))
    const rh = Math.min(pageHeight - ry, round1(b.height + padTop + padBottom))
    regions.push({
      id: `nt-${b.page}-${idx++}`,
      x: rx,
      y: ry,
      width: rw,
      height: rh,
      kind: b.kind as 'formula' | 'table',
      blockId: b.id,
      frameless: true,
      subtype: b.kind === 'formula' ? 'equation' : 'table',
    })
  }

  // 3. Whitespace-gap fallback ONLY when `graphics` was NOT provided!
  // When `graphics` IS provided, `getOperatorList()` already extracted all raster images,
  // vector charts, flowcharts, and logos — running a blind whitespace scanner would only
  // risk creating fake crops over title/author/margin whitespace!
  if (graphicsFigures !== undefined) {
    return regions
  }

  // Fixed fallback: NEVER ignore centered author/email/title/abstract blocks!
  const isDiagramLabelFragment = (b: LayoutBlock): boolean => {
    if (b.kind !== 'paragraph' || b.lineCount !== 1) return false
    if (b.align === 'center') return false
    if (b.page === 1 && b.y < pageHeight * 0.36) return false
    if (/@/.test(b.text)) return false
    return b.text.length <= 18 && b.width < pageWidth * 0.22
  }

  const contentBlocks = blocks.filter((b) => b.kind !== 'header-footer' && !isDiagramLabelFragment(b))
  const marginX = Math.max(24, pageWidth * 0.055)
  const topBound = pageHeight * 0.06
  const bottomBound = pageHeight * 0.94

  const overlapsExistingCrop = (x: number, y: number, w: number, h: number) =>
    regions.some((r) => rectIntersectionArea({ x, y, width: w, height: h }, r) > 160)

  const pushFigureIfClear = (page: number, x: number, y: number, width: number, height: number) => {
    if (overlapsExistingCrop(x, y, width, height)) return
    regions.push({
      id: `nt-${page}-${idx++}`,
      x,
      y,
      width,
      height,
      kind: 'figure',
      frameless: true,
      subtype: 'diagram',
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
  graphics?: PageGraphicsData,
): PageLayout {
  const safeW = Math.max(100, pageWidth)
  const safeH = Math.max(100, pageHeight)
  const fallbackBound: ColumnBound = {
    left: Math.round(safeW * 0.08),
    right: Math.round(safeW * 0.92),
    width: Math.round(safeW * 0.84),
  }

  if (!items || items.length === 0) {
    const emptyFigures = graphics
      ? extractGraphicsFigures(graphics, [], [], safeW, safeH, pageNumber).figureRegions
      : []
    return {
      page: pageNumber,
      width: safeW,
      height: safeH,
      columnCount: 1,
      columnBounds: { full: fallbackBound, col0: fallbackBound },
      medianFontSize: 10,
      blocks: [],
      nonTextRegions:
        emptyFigures.length > 0
          ? emptyFigures
          : [
              {
                id: `nt-${pageNumber}-full`,
                x: safeW * 0.04,
                y: safeH * 0.04,
                width: safeW * 0.92,
                height: safeH * 0.92,
                kind: 'figure',
                frameless: true,
                subtype: 'diagram',
              },
            ],
    }
  }

  // Stage 0: Partition horizontal body items from rotated watermarks & axis labels
  const horizontalItems: RawTextItem[] = []
  const rotatedItems: RawTextItem[] = []
  for (const it of items) {
    if (isRotatedItem(it)) rotatedItems.push(it)
    else horizontalItems.push(it)
  }

  // Stage 1: True graphics-backed figure & logo extraction (when `graphics` is supplied)
  let graphicsFigures: NonTextRegion[] | undefined
  const figureAbsorbedItems = new Set<RawTextItem>()
  if (graphics) {
    const extracted = extractGraphicsFigures(
      graphics,
      horizontalItems,
      rotatedItems,
      safeW,
      safeH,
      pageNumber,
    )
    graphicsFigures = extracted.figureRegions
    for (const it of extracted.absorbedItems) figureAbsorbedItems.add(it)
  }

  const proseHorizontalItems = horizontalItems.filter((it) => !figureAbsorbedItems.has(it))

  // Stage 2: Median font size, baseline rows, and column detection
  const medianFontSize = estimateMedianFontSize(
    proseHorizontalItems.length > 0 ? proseHorizontalItems : horizontalItems,
  )
  const rawRows = buildRawRows(proseHorizontalItems)
  const { columnCount, columnSplitX } = detectColumns(
    proseHorizontalItems,
    rawRows,
    safeW,
    safeH,
    medianFontSize,
  )

  // Stage 3: Smart numeric table, algorithm plate, & boxed-prose frame detection
  const { tableBands, boxedProseFrames, sideBySideFrameBands } = detectTablesAndBoxedFrames(
    rawRows,
    safeW,
    safeH,
    pageNumber,
    columnCount,
    columnSplitX,
    medianFontSize,
    graphics,
  )

  const excludedItems = new Set<RawTextItem>(figureAbsorbedItems)
  for (const tb of tableBands) {
    for (const it of tb.itemSet) excludedItems.add(it)
  }

  // Stage 4: Visual lines, radical/subscript merging, and fraction-bar unification
  const lines = mergeOrphanMathFragments(
    buildVisualLines(rawRows, excludedItems, safeW, columnCount, columnSplitX, sideBySideFrameBands),
    medianFontSize,
    safeW,
  )
  tagFractionGroups(lines, safeW, safeH, graphics, boxedProseFrames)

  const columnBounds = computeColumnBounds(lines, safeW, safeH, columnCount, columnSplitX)

  // Locate optional footnote separator rule (short left-aligned rule near bottom of page)
  let footnoteRuleY: number | null = null
  if (graphics) {
    const fnRules = graphics.hrules.filter(
      (hr) =>
        hr.y >= safeH * 0.62 &&
        hr.y <= safeH * 0.90 &&
        hr.width >= 60 &&
        hr.width <= safeW * 0.48 &&
        hr.x <= columnBounds.full.left + 24,
    )
    if (fnRules.length > 0) {
      footnoteRuleY = Math.min(...fnRules.map((r) => r.y))
    }
  }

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
    const groups = clusterColumnLines(groupLines, medianFontSize, bound, boxedProseFrames)
    for (const g of groups) {
      orderedClusters.push({ column: col, lines: g })
    }
  }

  if (columnCount === 1) {
    // If side-by-side boxed prose frames exist on a 1-column page, cluster each side-by-side
    // frame's lines independently so interleaved left/right Y baselines stay grouped per box!
    const sideBySideBoxes = boxedProseFrames.filter((box, i) =>
      boxedProseFrames.some(
        (other, j) =>
          i !== j &&
          verticalOverlapRatioRect(box, other) >= 0.45 &&
          (other.x >= box.x + box.width - 4 || box.x >= other.x + other.width - 4),
      ),
    )
    if (sideBySideBoxes.length >= 2) {
      const boxLineGroups = new Map<Rect, VisualLine[]>()
      for (const box of sideBySideBoxes) boxLineGroups.set(box, [])
      const regularLines: VisualLine[] = []
      for (const l of lines) {
        const owner = isLineInsideAnyRect(l, sideBySideBoxes)
        if (owner) boxLineGroups.get(owner)!.push(l)
        else regularLines.push(l)
      }
      pushClusters(0, regularLines)
      for (const [box, bLines] of boxLineGroups) {
        if (bLines.length === 0) continue
        const boxBound: ColumnBound = {
          left: box.x,
          right: box.x + box.width,
          width: box.width,
        }
        const groups = clusterColumnLines(bLines, medianFontSize, boxBound, [box])
        for (const g of groups) orderedClusters.push({ column: 0, lines: g })
      }
      orderedClusters.sort((a, b) => a.lines[0].y - b.lines[0].y || a.lines[0].x - b.lines[0].x)
    } else {
      pushClusters(0, lines)
    }
  } else {
    pushClusters(-1, topFullLines)
    pushClusters(0, leftLines)
    pushClusters(-1, midFullLines)
    pushClusters(1, rightLines)
    pushClusters(-1, bottomFullLines)
  }

  const rawBlocks: LayoutBlock[] = []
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

    const enclosingBox = isLineInsideAnyRect(cluster.lines[0], boxedProseFrames)
    const inBoxedProse = enclosingBox !== null

    const { kind, mathRatio, translatable, hasConditionProse } = classifyBlock(
      cluster.lines,
      text,
      pageNumber,
      safeW,
      safeH,
      medianFontSize,
      { x, y, width, height },
      inBoxedProse,
      footnoteRuleY,
    )

    const bound =
      cluster.column === -1
        ? columnBounds.full
        : cluster.column === 1 && columnBounds.col1
          ? columnBounds.col1
          : columnBounds.col0

    const align = detectBlockAlignment(
      cluster.lines,
      { x, y, width, height },
      bound,
      safeW,
      kind,
    )

    const useFullColSpan =
      kind === 'paragraph' ||
      kind === 'heading' ||
      kind === 'caption' ||
      kind === 'list-item' ||
      kind === 'footnote' ||
      kind === 'formula'

    // Preserve symmetric indentation (e.g. Abstract indented by 36pt on both sides)
    // and box padding (inside boxed prompt/dialogue frames) instead of snapping to far left!
    const isSymmetricallyIndented =
      align === 'left' &&
      !inBoxedProse &&
      cluster.lines.length >= 2 &&
      x - bound.left >= 18 &&
      bound.right - right >= 18 &&
      width >= bound.width * 0.55

    let columnLeft: number
    let columnWidth: number
    if (align === 'center') {
      columnLeft = bound.left
      columnWidth = Math.max(width, bound.width)
    } else if (inBoxedProse && enclosingBox) {
      columnLeft = Math.max(enclosingBox.x + 6, Math.min(x, enclosingBox.x + 12))
      columnWidth = Math.max(width, enclosingBox.x + enclosingBox.width - columnLeft - 6)
    } else if (isSymmetricallyIndented) {
      columnLeft = x
      columnWidth = width
    } else if (useFullColSpan) {
      columnLeft = Math.min(x, bound.left)
      const availableRight = Math.max(right, bound.right)
      columnWidth = Math.max(width, availableRight - columnLeft)
    } else {
      columnLeft = x
      columnWidth = Math.max(width, bound.right - x)
    }

    rawBlocks.push({
      id: `p${pageNumber}-b${blockIndex++}`,
      page: pageNumber,
      column: cluster.column,
      kind,
      x: round1(x),
      y: round1(y),
      width: round1(width),
      height: round1(height),
      columnLeft: round1(columnLeft),
      columnWidth: round1(columnWidth),
      fontSize: round1(avgFont),
      lineHeight: round1(Math.max(avgFont * 1.05, lineHeight)),
      text,
      mathRatio,
      ...(hasConditionProse ? { hasConditionProse: true } : {}),
      align,
      ...(inBoxedProse && enclosingBox
        ? {
            boxed: true,
            boxRect: { ...enclosingBox },
          }
        : {}),
      translatable,
      lineCount: cluster.lines.length,
    })
  }

  const blocks = mergeAdjacentFormulaBlocks(rawBlocks, medianFontSize)

  // Emit consolidated `kind: 'table'` blocks (numeric tables & preserved Algorithm plates)
  for (const tb of tableBands) {
    const text = tb.isAlgorithm
      ? tb.rows.map((r) => r.plainText).join('\n')
      : tb.rows.map((r) => r.text).join('\n')
    const width = Math.max(40, tb.right - tb.x)
    const height = Math.max(20, tb.bottom - tb.y)
    const avgFont = tb.rows.reduce((s, r) => s + r.fontSize, 0) / Math.max(1, tb.rows.length)
    blocks.push({
      id: `p${pageNumber}-t${blockIndex++}`,
      page: pageNumber,
      column: tb.column,
      kind: 'table',
      x: round1(tb.x),
      y: round1(tb.y),
      width: round1(width),
      height: round1(height),
      columnLeft: round1(tb.x),
      columnWidth: round1(width),
      fontSize: round1(avgFont),
      lineHeight: round1(avgFont * 1.25),
      text,
      mathRatio: 0,
      align: 'left',
      translatable: false,
      lineCount: tb.rows.length,
    })
  }

  const nonTextRegions = detectNonTextRegions(
    blocks,
    safeW,
    safeH,
    columnCount,
    columnSplitX,
    graphicsFigures,
  )

  // Absorb short sub-figure title lines sitting immediately above a Figure region
  // (e.g., "Scaled Dot-Product Attention  Multi-Head Attention" right above Attention Figure 2)
  // into the Figure's visual crop so sub-diagram headers stay crisp inside the figure plate!
  const absorbedFigureHeaderIds = new Set<string>()
  for (const fig of nonTextRegions) {
    if (fig.kind !== 'figure' || fig.subtype === 'logo') continue
    const hasFigureCaptionBelow = blocks.some(
      (b) =>
        b.kind === 'caption' &&
        FIGURE_CAPTION_RE.test(b.text) &&
        b.y >= fig.y + fig.height - 8 &&
        b.y - (fig.y + fig.height) <= 40,
    )
    if (!hasFigureCaptionBelow) continue
    for (const b of blocks) {
      if (b.kind !== 'paragraph' || b.lineCount !== 1) continue
      if (b.text.length > 76 || /[.!?。！？]$/.test(b.text)) continue
      const gap = fig.y - (b.y + b.height)
      if (gap >= -6 && gap <= 24) {
        const nextTop = Math.max(0, round1(b.y - 5))
        const nextLeft = Math.min(fig.x, Math.max(0, round1(b.x - 4)))
        const nextRight = Math.max(fig.x + fig.width, Math.min(safeW, round1(b.x + b.width + 4)))
        fig.height = round1(fig.height + (fig.y - nextTop))
        fig.y = nextTop
        fig.x = nextLeft
        fig.width = round1(nextRight - nextLeft)
        absorbedFigureHeaderIds.add(b.id)
      }
    }
  }

  const finalBlocks =
    absorbedFigureHeaderIds.size > 0
      ? blocks.filter((b) => !absorbedFigureHeaderIds.has(b.id))
      : blocks

  // Final HARD GEOMETRIC INVARIANT guard: ensure NO non-logo `figure` region crosses through
  // a `caption` (`Figure N` / `Table N` / `Algorithm N`) or multi-line body prose / heading block!
  for (const fig of nonTextRegions) {
    if (fig.kind !== 'figure' || fig.subtype === 'logo') continue
    let figBottom = fig.y + fig.height
    for (const b of finalBlocks) {
      const isMultiLineBodyProse =
        b.kind === 'paragraph' &&
        b.lineCount >= 2 &&
        b.width >= safeW * 0.30 &&
        b.fontSize >= medianFontSize * 0.88
      const isBarrier =
        b.kind === 'caption' ||
        b.kind === 'heading' ||
        b.kind === 'table' ||
        isMultiLineBodyProse
      if (!isBarrier) continue
      const horizOverlap = Math.min(fig.x + fig.width, b.x + b.width) - Math.max(fig.x, b.x)
      if (horizOverlap < Math.min(fig.width, b.width) * 0.2) continue
      if (b.y > fig.y + 20 && b.y < figBottom + 2) {
        figBottom = Math.min(figBottom, b.y - 3)
      }
    }
    const clampedHeight = Math.max(8, round1(figBottom - fig.y))
    if (clampedHeight < fig.height) {
      fig.height = clampedHeight
    }
  }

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
 * Pure horizontal-overlap-aware band collision solver for translated Side-by-Side pages.
 * Ensures that if any translated paragraph, formula plate, or table plate is taller
 * than its original bounding box, subsequent elements in the same column whose horizontal
 * intervals `[x, x + width]` actually overlap (and later full-width bands `column === -1`)
 * flow smoothly downward with `minGap` breathing room — ZERO overlap AND side-by-side
 * elements on 1-column pages (e.g. author columns or side-by-side subfigures) stay aligned!
 */
export function resolveVerticalOverlaps(
  items: VerticalFlowItem[],
  minGap = 6,
): { positions: Map<string, number>; contentBottom: number } {
  const positions = new Map<string, number>()
  if (items.length === 0) return { positions, contentBottom: 0 }

  const ordered = [...items].sort((a, b) => a.y - b.y || a.x - b.x)
  const placed: Array<{ column: -1 | 0 | 1; x: number; right: number; bottom: number }> = []
  let maxBottom = 0

  for (const item of ordered) {
    const itemRight = item.x + Math.max(1, item.width)
    let floor = 0

    for (const p of placed) {
      if (item.column === -1 || p.column === -1) {
        if (p.bottom > floor) floor = p.bottom
      } else if (p.column === item.column) {
        const horizOverlap = Math.min(itemRight, p.right) - Math.max(item.x, p.x)
        if (horizOverlap > 1) {
          if (p.bottom > floor) floor = p.bottom
        }
      }
    }

    const nextY = floor > 0 ? Math.max(item.y, floor + minGap) : item.y
    const roundedY = round1(nextY)
    positions.set(item.id, roundedY)
    const nextBottom = roundedY + item.height
    placed.push({ column: item.column, x: item.x, right: itemRight, bottom: nextBottom })
    if (nextBottom > maxBottom) maxBottom = nextBottom
  }

  return { positions, contentBottom: Math.ceil(maxBottom) }
}

/**
 * Lightweight collision guard for Overlay (`原位译文`) mode.
 * Given overlay blocks + fixed obstacles (formulas, tables, figures) in a single array,
 * computes safe `maxHeight` budgets for each overlay item so translated text NEVER spills
 * onto adjacent paragraphs, equations, tables, or figures underneath!
 */
export function resolveOverlayPositions(
  items: VerticalFlowItem[],
  pageHeight: number,
  minGap = 2,
): {
  positions: Map<string, number>
  maxHeights: Map<string, number>
  overflowedIds: Set<string>
} {
  const positions = new Map<string, number>()
  const maxHeights = new Map<string, number>()
  const overflowedIds = new Set<string>()
  if (items.length === 0) return { positions, maxHeights, overflowedIds }

  const ordered = [...items].sort((a, b) => a.y - b.y || a.x - b.x)

  for (let i = 0; i < ordered.length; i += 1) {
    const cur = ordered[i]
    const curRight = cur.x + Math.max(1, cur.width)
    positions.set(cur.id, round1(cur.y))

    let nextTop = pageHeight - minGap
    for (let j = i + 1; j < ordered.length; j += 1) {
      const other = ordered[j]
      if (other.y < cur.y - 1) continue
      const sameLane =
        cur.column === -1 ||
        other.column === -1 ||
        (cur.column === other.column &&
          Math.min(curRight, other.x + Math.max(1, other.width)) - Math.max(cur.x, other.x) > 1)
      if (sameLane && other.y > cur.y + 2) {
        nextTop = Math.min(nextTop, other.y - minGap)
        break
      }
    }

    const avail = Math.max(10, round1(nextTop - cur.y))
    maxHeights.set(cur.id, avail)
    if (cur.height > avail + 0.5) {
      overflowedIds.add(cur.id)
    }
  }

  return { positions, maxHeights, overflowedIds }
}

/**
 * Decides whether a page genuinely needs on-demand Hybrid VLM Layout Assist.
 * Returns `{ needed: false, reasons: [] }` on clean prose pages (e.g. DeepSeek-R1 p.2)
 * and `{ needed: true, reasons }` ONLY on genuinely complex/ambiguous layouts.
 */
export function shouldUseVlmLayoutAssist(
  layout: PageLayout,
  graphics?: PageGraphicsData,
): VlmAssistDecision {
  const reasons: string[] = []
  const contentBlocks = layout.blocks.filter((b) => b.kind !== 'header-footer')

  // 1. Any non-logo figure / chart / diagram region OR dense non-logo graphic cluster
  const nonLogoFigures = layout.nonTextRegions.filter(
    (r) => r.kind === 'figure' && r.subtype !== 'logo',
  )
  if (nonLogoFigures.length >= 1) {
    reasons.push(`has-figure:${nonLogoFigures.length}`)
  } else if (graphics) {
    const denseGraphicClusters = graphics.clusters.filter(
      (c) => c.kind === 'figure' && (c.primitiveCount >= 10 || c.hasImage),
    )
    if (denseGraphicClusters.length >= 1) {
      reasons.push(`dense-graphic-cluster:${denseGraphicClusters.length}`)
    }
  }

  // 2. Any table / table-frame region OR >= 2 display formula regions
  const tableRegions = layout.nonTextRegions.filter((r) => r.kind === 'table')
  const tableFrames = graphics ? graphics.clusters.filter((c) => c.kind === 'table-frame') : []
  if (tableRegions.length >= 1 || tableFrames.length >= 1) {
    reasons.push(`has-table:${Math.max(tableRegions.length, tableFrames.length)}`)
  }

  const formulaCount = Math.max(
    layout.nonTextRegions.filter((r) => r.kind === 'formula').length,
    layout.blocks.filter((b) => b.kind === 'formula').length,
  )
  if (formulaCount >= 2) {
    reasons.push(`multi-formula:${formulaCount}`)
  }

  // 3. Any NonTextRegion overlapping a translatable text block (excluding a formula's own linked block)
  let regionTextOverlaps = 0
  for (const r of layout.nonTextRegions) {
    for (const b of contentBlocks) {
      if (!b.translatable) continue
      if (r.blockId && r.blockId === b.id) continue
      if (rectIntersectionArea(r, b) > 16) {
        regionTextOverlaps += 1
        break
      }
    }
  }
  if (regionTextOverlaps >= 1) {
    reasons.push(`region-text-overlap:${regionTextOverlaps}`)
  }

  // 4. 2-column layout with mixed non-text regions (excluding top logos)
  const nonLogoNonTextCount = layout.nonTextRegions.filter((r) => r.subtype !== 'logo').length
  if (layout.columnCount === 2 && nonLogoNonTextCount >= 1) {
    reasons.push(`two-col-non-text:${nonLogoNonTextCount}`)
  }

  // 5. Residual tiny/fragmented single-line paragraph clusters (usually uncaptured diagram/chart/table fragments)
  const tinyFragments = contentBlocks.filter(
    (b) =>
      b.kind === 'paragraph' &&
      !b.boxed &&
      b.lineCount === 1 &&
      b.text.length <= 18 &&
      b.width < layout.width * 0.28 &&
      b.align !== 'center' &&
      !/@/.test(b.text),
  )
  if (tinyFragments.length >= 4) {
    reasons.push(`residual-tiny-fragments:${tinyFragments.length}`)
  }

  // 6. Dense vector/raster graphics present, yet ZERO figure regions were emitted
  if (graphics) {
    const figureCount = layout.nonTextRegions.filter((r) => r.kind === 'figure').length
    const nonRuleVectors = graphics.vectors.length + graphics.images.length
    if (figureCount === 0 && (graphics.images.length >= 1 || nonRuleVectors >= 15)) {
      reasons.push(`unanchored-graphics:images=${graphics.images.length},vectors=${graphics.vectors.length}`)
    }
  }

  // 7. Overlapping non-text regions (potential mis-split chart/table/formula ambiguity)
  let overlappingRegions = 0
  for (let i = 0; i < layout.nonTextRegions.length; i += 1) {
    for (let j = i + 1; j < layout.nonTextRegions.length; j += 1) {
      const a = layout.nonTextRegions[i]
      const b = layout.nonTextRegions[j]
      const inter = rectIntersectionArea(a, b)
      const minArea = Math.max(1, Math.min(a.width * a.height, b.width * b.height))
      if (inter / minArea >= 0.25) {
        overlappingRegions += 1
      }
    }
  }
  if (overlappingRegions >= 1) {
    reasons.push(`overlapping-regions:${overlappingRegions}`)
  }

  return { needed: reasons.length > 0, reasons }
}

/**
 * Pure, deterministic applicator for Hybrid VLM Layout Assist refinements.
 * Safely validates normalized coordinates `[0..1]`, block IDs, merges, reclassifications,
 * drops, and region overrides without ever mutating the input `PageLayout` or creating
 * duplicate/overlapping crop regions.
 */
export function applyVlmLayoutRefinement(
  layout: PageLayout,
  refinement: VlmLayoutRefinement | null | undefined,
): PageLayout {
  if (!refinement) return layout

  let blocks: LayoutBlock[] = layout.blocks.map((b) => ({
    ...b,
    ...(b.boxRect ? { boxRect: { ...b.boxRect } } : {}),
  }))
  let regions: NonTextRegion[] = layout.nonTextRegions.map((r) => ({ ...r }))

  // 1. Drop explicitly dropped block IDs (and any linked non-text regions)
  if (Array.isArray(refinement.dropBlockIds) && refinement.dropBlockIds.length > 0) {
    const dropSet = new Set(refinement.dropBlockIds.filter((id) => typeof id === 'string'))
    blocks = blocks.filter((b) => !dropSet.has(b.id))
    regions = regions.filter((r) => !r.blockId || !dropSet.has(r.blockId))
  }

  // 2. Merge block ID groups into the topmost block of each group
  if (Array.isArray(refinement.mergeBlockIds)) {
    for (const group of refinement.mergeBlockIds) {
      if (!Array.isArray(group) || group.length < 2) continue
      const members = group
        .map((id) => blocks.find((b) => b.id === id))
        .filter((b): b is LayoutBlock => b !== undefined)
      if (members.length < 2) continue

      members.sort((a, b) => a.y - b.y || a.x - b.x)
      const primary = members[0]
      const secondaryIds = new Set(members.slice(1).map((m) => m.id))

      const minX = Math.min(...members.map((m) => m.x))
      const minY = Math.min(...members.map((m) => m.y))
      const maxR = Math.max(...members.map((m) => m.x + m.width))
      const maxB = Math.max(...members.map((m) => m.y + m.height))

      primary.x = round1(minX)
      primary.y = round1(minY)
      primary.width = round1(Math.max(8, maxR - minX))
      primary.height = round1(Math.max(8, maxB - minY))
      primary.columnLeft = round1(Math.min(...members.map((m) => m.columnLeft)))
      primary.columnWidth = round1(
        Math.max(...members.map((m) => m.columnWidth), maxR - primary.columnLeft),
      )
      primary.text = members.map((m) => m.text).join(' ').replace(/\s+/g, ' ').trim()
      primary.lineCount = members.reduce((s, m) => s + m.lineCount, 0)
      primary.mathRatio = Math.max(...members.map((m) => m.mathRatio), estimateMathRatio(primary.text))

      blocks = blocks.filter((b) => !secondaryIds.has(b.id))
      regions = regions.filter((r) => !r.blockId || !secondaryIds.has(r.blockId))

      const linked = regions.find((r) => r.blockId === primary.id)
      if (linked) {
        linked.x = Math.max(0, round1(primary.x - 6))
        linked.y = Math.max(0, round1(primary.y - 5))
        linked.width = Math.min(layout.width - linked.x, round1(primary.width + 12))
        linked.height = Math.min(layout.height - linked.y, round1(primary.height + 10))
      }
    }
  }

  // 3. Reclassify individual blocks
  if (Array.isArray(refinement.reclassify)) {
    let reclassIdx = 1
    for (const item of refinement.reclassify) {
      if (!item || typeof item.blockId !== 'string') continue
      const blk = blocks.find((b) => b.id === item.blockId)
      if (!blk) continue

      const prevKind = blk.kind
      blk.kind = item.kind
      if (item.align === 'left' || item.align === 'center' || item.align === 'right') {
        blk.align = item.align
      }
      if (typeof item.translatable === 'boolean') {
        blk.translatable = item.translatable
      } else if (item.kind === 'table' || item.kind === 'header-footer') {
        blk.translatable = false
      } else if (item.kind === 'formula') {
        const cond = hasEnglishConditionProse(blk.text)
        blk.hasConditionProse = cond || undefined
        blk.translatable = cond
      } else {
        blk.translatable = true
      }

      const needsCrop = blk.kind === 'formula' || blk.kind === 'table'
      const hadCrop = prevKind === 'formula' || prevKind === 'table'
      if (needsCrop && !regions.some((r) => r.blockId === blk.id)) {
        const padX = blk.kind === 'table' ? 8 : 6
        const padY = blk.kind === 'table' ? 6 : 5
        const rx = Math.max(0, round1(blk.x - padX))
        const ry = Math.max(0, round1(blk.y - padY))
        regions.push({
          id: `nt-${layout.page}-vlm-b${reclassIdx++}`,
          x: rx,
          y: ry,
          width: Math.min(layout.width - rx, round1(blk.width + padX * 2)),
          height: Math.min(layout.height - ry, round1(blk.height + padY * 2)),
          kind: blk.kind as 'formula' | 'table',
          blockId: blk.id,
          frameless: true,
          subtype: blk.kind === 'formula' ? 'equation' : 'table',
        })
      } else if (!needsCrop && hadCrop) {
        regions = regions.filter((r) => r.blockId !== blk.id)
      }
    }
  }

  // 4. Apply region overrides (`figure`, `table`, `formula`, `ignore`)
  if (Array.isArray(refinement.regions)) {
    let vlmRegIdx = 1
    for (const reg of refinement.regions) {
      if (!reg) continue
      const { xNorm, yNorm, wNorm, hNorm, kind, captionBlockId } = reg
      if (
        !Number.isFinite(xNorm) ||
        !Number.isFinite(yNorm) ||
        !Number.isFinite(wNorm) ||
        !Number.isFinite(hNorm) ||
        wNorm <= 0.01 ||
        hNorm <= 0.01
      ) {
        continue
      }
      const x = Math.max(0, Math.min(layout.width, round1(xNorm * layout.width)))
      const y = Math.max(0, Math.min(layout.height, round1(yNorm * layout.height)))
      const width = Math.min(layout.width - x, round1(Math.min(1, wNorm) * layout.width))
      const height = Math.min(layout.height - y, round1(Math.min(1, hNorm) * layout.height))
      if (width < 8 || height < 8) continue

      const rect: Rect = { x, y, width, height }

      if (kind === 'ignore') {
        regions = regions.filter((r) => {
          const inter = rectIntersectionArea(rect, r)
          const rArea = Math.max(1, r.width * r.height)
          return inter / rArea < 0.5
        })
        continue
      }

      // Remove existing overlapping non-text regions to prevent duplicate crops
      regions = regions.filter((r) => {
        const inter = rectIntersectionArea(rect, r)
        const minArea = Math.max(1, Math.min(r.width * r.height, rect.width * rect.height))
        return inter / minArea < 0.45
      })

      // Absorb leaked non-caption prose fragments inside a VLM-defined figure/table region
      if (kind === 'figure' || kind === 'table') {
        const droppedIds = new Set<string>()
        blocks = blocks.filter((b) => {
          if (b.id === captionBlockId || b.kind === 'caption' || b.kind === 'header-footer') {
            return true
          }
          const cx = b.x + b.width * 0.5
          const cy = b.y + b.height * 0.5
          const inside =
            cx >= rect.x - 2 &&
            cx <= rect.x + rect.width + 2 &&
            cy >= rect.y - 2 &&
            cy <= rect.y + rect.height + 2
          if (inside) {
            droppedIds.add(b.id)
            return false
          }
          return true
        })
        if (droppedIds.size > 0) {
          regions = regions.filter((r) => !r.blockId || !droppedIds.has(r.blockId))
        }
      }

      regions.push({
        id: `nt-${layout.page}-vlm-${vlmRegIdx++}`,
        x,
        y,
        width,
        height,
        kind,
        frameless: true,
        subtype: kind === 'formula' ? 'equation' : kind === 'table' ? 'table' : 'diagram',
      })
    }
  }

  return {
    ...layout,
    blocks,
    nonTextRegions: regions,
  }
}

function rectsIntersect(a: Rect, b: Rect, minOverlapPx = 4): boolean {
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
  rect: Rect,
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
