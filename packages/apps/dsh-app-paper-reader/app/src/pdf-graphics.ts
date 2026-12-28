/**
 * Pure, DOM-free PDF.js Geometric Graphics & Raw Text Extractor.
 *
 * Parses `page.getOperatorList()` + `OPS` with full CTM transform-stack tracking
 * (`save`, `restore`, `transform`, `paintFormXObjectBegin/End`, `beginGroup/endGroup`)
 * to extract exact top-left CSS viewport bounding boxes of:
 *   - Raster images (`paintImageXObject`, `paintInlineImageXObject`, `paintImageMaskXObject`, etc.)
 *   - Horizontal & vertical rules (`hrule`, `vrule` — table rules, fraction bars, plot axes/ticks)
 *   - Stroked/filled rectangles (`box` — callout boxes, shaded tables, plot frames)
 *   - Vector curves/polylines/polygons (`vector` — Matplotlib charts, flowcharts, arrows, logos)
 *
 * Clusters extracted primitives into semantic `GraphicCluster`s (`logo`, `figure`,
 * `table-frame`, `callout-box`) for `analyzePageLayout`.
 */
import type {
  GraphicCluster,
  GraphicPrimitive,
  GraphicPrimitiveKind,
  PageGraphicsData,
  RawTextItem,
} from './types.ts'

export interface PdfOperatorListLike {
  fnArray: ArrayLike<number>
  argsArray: ArrayLike<unknown>
}

export interface PdfOpsLike {
  save: number
  restore: number
  transform: number
  constructPath: number
  moveTo?: number
  lineTo?: number
  curveTo?: number
  curveTo2?: number
  curveTo3?: number
  closePath?: number
  rectangle?: number
  stroke: number
  closeStroke?: number
  fill: number
  eoFill?: number
  fillStroke?: number
  eoFillStroke?: number
  closeFillStroke?: number
  closeEOFillStroke?: number
  endPath?: number
  clip?: number
  eoClip?: number
  paintImageXObject?: number
  paintInlineImageXObject?: number
  paintImageMaskXObject?: number
  paintSolidColorImageMask?: number
  paintImageXObjectRepeat?: number
  paintImageMaskXObjectRepeat?: number
  paintFormXObjectBegin?: number
  paintFormXObjectEnd?: number
  beginGroup?: number
  endGroup?: number
  setFillRGBColor?: number
  setFillGray?: number
  setFillCMYKColor?: number
  setFillColor?: number
  setFillColorN?: number
}

export interface PdfViewportLike {
  width: number
  height: number
  scale?: number
  transform: number[]
}

export interface PdfTextItemLike {
  str?: string
  width?: number
  height?: number
  transform?: number[]
  fontName?: string
  hasEOL?: boolean
}

export interface PdfJsExtractLike {
  OPS: PdfOpsLike
  Util: {
    transform(m1: number[], m2: number[]): number[]
  }
}

export interface PdfPageForGraphicsLike {
  pageNumber?: number
  getOperatorList(): Promise<PdfOperatorListLike>
}

type Matrix6 = [number, number, number, number, number, number]

function mulMatrix(m1: Matrix6, m2: ArrayLike<number>): Matrix6 {
  const a1 = m1[0], b1 = m1[1], c1 = m1[2], d1 = m1[3], e1 = m1[4], f1 = m1[5]
  const a2 = Number(m2[0] ?? 1), b2 = Number(m2[1] ?? 0)
  const c2 = Number(m2[2] ?? 0), d2 = Number(m2[3] ?? 1)
  const e2 = Number(m2[4] ?? 0), f2 = Number(m2[5] ?? 0)
  return [
    a1 * a2 + c1 * b2,
    b1 * a2 + d1 * b2,
    a1 * c2 + c1 * d2,
    b1 * c2 + d1 * d2,
    a1 * e2 + c1 * f2 + e1,
    b1 * e2 + d1 * f2 + f1,
  ]
}

function toMatrix6(m: ArrayLike<number> | null | undefined): Matrix6 {
  if (!m || m.length < 6) return [1, 0, 0, 1, 0, 0]
  return [
    Number(m[0]),
    Number(m[1]),
    Number(m[2]),
    Number(m[3]),
    Number(m[4]),
    Number(m[5]),
  ]
}

function transformBbox(
  m: Matrix6,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
): { x: number; y: number; width: number; height: number } | null {
  if (!Number.isFinite(x0) || !Number.isFinite(y0) || !Number.isFinite(x1) || !Number.isFinite(y1)) {
    return null
  }
  const p0x = m[0] * x0 + m[2] * y0 + m[4]
  const p0y = m[1] * x0 + m[3] * y0 + m[5]
  const p1x = m[0] * x1 + m[2] * y0 + m[4]
  const p1y = m[1] * x1 + m[3] * y0 + m[5]
  const p2x = m[0] * x0 + m[2] * y1 + m[4]
  const p2y = m[1] * x0 + m[3] * y1 + m[5]
  const p3x = m[0] * x1 + m[2] * y1 + m[4]
  const p3y = m[1] * x1 + m[3] * y1 + m[5]

  const minX = Math.min(p0x, p1x, p2x, p3x)
  const minY = Math.min(p0y, p1y, p2y, p3y)
  const maxX = Math.max(p0x, p1x, p2x, p3x)
  const maxY = Math.max(p0y, p1y, p2y, p3y)
  if (!Number.isFinite(minX) || !Number.isFinite(minY) || !Number.isFinite(maxX) || !Number.isFinite(maxY)) {
    return null
  }
  return {
    x: minX,
    y: minY,
    width: Math.max(0, maxX - minX),
    height: Math.max(0, maxY - minY),
  }
}

function round1(v: number): number {
  return Math.round(v * 10) / 10
}

/**
 * Extracts `RawTextItem[]` from PDF.js `page.getTextContent().items` with exact
 * viewport CSS coordinates AND `rotation` (degrees in [-180, 180]) so layout analysis
 * can separate rotated margin watermarks & rotated chart axis labels from body prose.
 */
export function extractRawTextItemsFromPdf(
  pdfjs: Pick<PdfJsExtractLike, 'Util'>,
  viewport: PdfViewportLike,
  items: PdfTextItemLike[],
): RawTextItem[] {
  const rawItems: RawTextItem[] = []
  const scaleX = Math.hypot(viewport.transform[0], viewport.transform[1]) || viewport.scale || 1

  for (const item of items) {
    if (!item || typeof item.str !== 'string' || !Array.isArray(item.transform)) continue
    if (!item.str.trim()) continue

    const tx = pdfjs.Util.transform(viewport.transform, item.transform)
    const rotRad = Math.atan2(tx[1], tx[0])
    let rotDeg = Math.round(((rotRad * 180) / Math.PI) * 10) / 10
    if (Object.is(rotDeg, -0)) rotDeg = 0

    const fontHeight = Math.max(4, Math.hypot(tx[2], tx[3]) || Math.hypot(tx[0], tx[1]) || 10)
    const rawW = Number(item.width || 0) * scaleX
    const rawH = Number(item.height || 0) * scaleX

    let x: number
    let y: number
    let width: number
    let height: number

    if (Math.abs(rotDeg) > 15) {
      // For rotated text (e.g. -90° Y-axis labels or arXiv margin stamp), compute the true
      // axis-aligned bounding box of the rotated text advance vector so figure bounding boxes
      // capture rotated chart axis labels accurately.
      const advLen = Math.max(fontHeight * 0.5, rawW)
      const cosR = Math.cos(rotRad)
      const sinR = Math.sin(rotRad)
      // Text baseline runs along (cosR, sinR); ascent runs perpendicular (-sinR, -cosR) in top-left CSS coords
      const upX = tx[2]
      const upY = tx[3]
      const upLen = Math.hypot(upX, upY) || fontHeight
      const ascX = (upX / upLen) * fontHeight
      const ascY = (upY / upLen) * fontHeight
      const x0 = tx[4]
      const y0 = tx[5]
      const x1 = x0 + advLen * cosR
      const y1 = y0 + advLen * sinR
      const xs = [x0, x1, x0 - ascX, x1 - ascX]
      const ys = [y0, y1, y0 - ascY, y1 - ascY]
      x = Math.min(...xs)
      y = Math.min(...ys)
      width = Math.max(1, Math.max(...xs) - x)
      height = Math.max(1, Math.max(...ys) - y)
    } else {
      x = tx[4]
      y = tx[5] - fontHeight
      width = Math.max(0, rawW)
      height = Math.max(fontHeight, rawH)
    }

    rawItems.push({
      str: item.str,
      x,
      y,
      width,
      height,
      fontSize: fontHeight,
      fontName: String(item.fontName || ''),
      hasEOL: Boolean(item.hasEOL),
      rotation: rotDeg,
    })
  }

  return rawItems
}

function unionMinMax(
  a: [number, number, number, number] | null,
  b: [number, number, number, number] | null,
): [number, number, number, number] | null {
  if (!a) return b
  if (!b) return a
  return [
    Math.min(a[0], b[0]),
    Math.min(a[1], b[1]),
    Math.max(a[2], b[2]),
    Math.max(a[3], b[3]),
  ]
}

function asMinMax4(raw: unknown): [number, number, number, number] | null {
  if (!Array.isArray(raw) && !ArrayBuffer.isView(raw)) return null
  const arr = raw as ArrayLike<number>
  if (arr.length !== 4) return null
  const x0 = Number(arr[0])
  const y0 = Number(arr[1])
  const x1 = Number(arr[2])
  const y1 = Number(arr[3])
  if (!Number.isFinite(x0) || !Number.isFinite(y0) || !Number.isFinite(x1) || !Number.isFinite(y1)) {
    return null
  }
  return [Math.min(x0, x1), Math.min(y0, y1), Math.max(x0, x1), Math.max(y0, y1)]
}

function computeMinMaxFromConstructPath(
  opsList: ArrayLike<number>,
  coords: ArrayLike<number>,
  ops: PdfOpsLike,
): [number, number, number, number] | null {
  let minX = Infinity
  let minY = Infinity
  let maxX = -Infinity
  let maxY = -Infinity
  const addPt = (px: number, py: number) => {
    if (!Number.isFinite(px) || !Number.isFinite(py)) return
    if (px < minX) minX = px
    if (py < minY) minY = py
    if (px > maxX) maxX = px
    if (py > maxY) maxY = py
  }

  let ci = 0
  const coordLen = coords.length
  for (let i = 0; i < opsList.length; i += 1) {
    const op = opsList[i]
    if (op === ops.rectangle) {
      if (ci + 3 >= coordLen) break
      const rx = Number(coords[ci++]), ry = Number(coords[ci++])
      const rw = Number(coords[ci++]), rh = Number(coords[ci++])
      addPt(rx, ry)
      addPt(rx + rw, ry + rh)
    } else if (op === ops.moveTo || op === ops.lineTo) {
      if (ci + 1 >= coordLen) break
      addPt(Number(coords[ci++]), Number(coords[ci++]))
    } else if (op === ops.curveTo) {
      if (ci + 5 >= coordLen) break
      addPt(Number(coords[ci++]), Number(coords[ci++]))
      addPt(Number(coords[ci++]), Number(coords[ci++]))
      addPt(Number(coords[ci++]), Number(coords[ci++]))
    } else if (op === ops.curveTo2 || op === ops.curveTo3) {
      if (ci + 3 >= coordLen) break
      addPt(Number(coords[ci++]), Number(coords[ci++]))
      addPt(Number(coords[ci++]), Number(coords[ci++]))
    } else if (op === ops.closePath) {
      // 0 coordinate args
    }
  }
  if (!Number.isFinite(minX)) return null
  return [minX, minY, maxX, maxY]
}

function computeMinMaxFromInterleavedPath(
  buf: ArrayLike<number> | null | undefined,
  ops: PdfOpsLike,
): [number, number, number, number] | null {
  if (!buf || buf.length === 0) return null
  let minX = Infinity
  let minY = Infinity
  let maxX = -Infinity
  let maxY = -Infinity
  const addPt = (px: number, py: number) => {
    if (!Number.isFinite(px) || !Number.isFinite(py)) return
    if (px < minX) minX = px
    if (py < minY) minY = py
    if (px > maxX) maxX = px
    if (py > maxY) maxY = py
  }

  let i = 0
  const len = buf.length
  while (i < len) {
    const op = buf[i++]
    if (op === ops.rectangle) {
      if (i + 3 >= len) break
      const rx = Number(buf[i++]), ry = Number(buf[i++])
      const rw = Number(buf[i++]), rh = Number(buf[i++])
      addPt(rx, ry)
      addPt(rx + rw, ry + rh)
    } else if (op === ops.moveTo || op === ops.lineTo) {
      if (i + 1 >= len) break
      addPt(Number(buf[i++]), Number(buf[i++]))
    } else if (op === ops.curveTo) {
      if (i + 5 >= len) break
      addPt(Number(buf[i++]), Number(buf[i++]))
      addPt(Number(buf[i++]), Number(buf[i++]))
      addPt(Number(buf[i++]), Number(buf[i++]))
    } else if (op === ops.curveTo2 || op === ops.curveTo3) {
      if (i + 3 >= len) break
      addPt(Number(buf[i++]), Number(buf[i++]))
      addPt(Number(buf[i++]), Number(buf[i++]))
    } else if (op === ops.closePath) {
      // 0 coordinate args
    } else {
      break
    }
  }
  if (!Number.isFinite(minX)) return null
  return [minX, minY, maxX, maxY]
}

function isPureRectanglePath(
  opsList: ArrayLike<number> | null,
  coords: ArrayLike<number> | null,
  ops: PdfOpsLike,
): boolean {
  if (!opsList || opsList.length === 0) return false
  if (opsList.length === 1 && opsList[0] === ops.rectangle) return true
  if (
    coords &&
    (opsList.length === 4 || opsList.length === 5) &&
    opsList[0] === ops.moveTo &&
    opsList[1] === ops.lineTo &&
    opsList[2] === ops.lineTo &&
    opsList[3] === ops.lineTo &&
    (opsList.length === 4 || opsList[4] === ops.closePath)
  ) {
    const xs = new Set<number>()
    const ys = new Set<number>()
    for (let i = 0; i < 8 && i + 1 < coords.length; i += 2) {
      xs.add(Math.round(Number(coords[i]) * 10))
      ys.add(Math.round(Number(coords[i + 1]) * 10))
    }
    return xs.size === 2 && ys.size === 2
  }
  return false
}

function intersectRects(
  a: { x: number; y: number; width: number; height: number },
  b: { x: number; y: number; width: number; height: number },
): { x: number; y: number; width: number; height: number } | null {
  const x0 = Math.max(a.x, b.x)
  const y0 = Math.max(a.y, b.y)
  const x1 = Math.min(a.x + a.width, b.x + b.width)
  const y1 = Math.min(a.y + a.height, b.y + b.height)
  if (x1 < x0 || y1 < y0) return null
  return { x: x0, y: y0, width: x1 - x0, height: y1 - y0 }
}

function isNearWhiteRgb(r: number, g: number, b: number): boolean {
  if (!Number.isFinite(r) || !Number.isFinite(g) || !Number.isFinite(b)) return false
  if (r > 1 || g > 1 || b > 1) {
    return r >= 250 && g >= 250 && b >= 250
  }
  return r >= 0.98 && g >= 0.98 && b >= 0.98
}

function isWhiteFillColorOp(fn: number, args: unknown, ops: PdfOpsLike): boolean | null {
  if (ops.setFillRGBColor !== undefined && fn === ops.setFillRGBColor) {
    if (!args) return false
    if (typeof args === 'string') {
      return /^#(?:fff|ffffff|fefefe|fdfdfd|fcfcfc)$/i.test(args.trim())
    }
    const raw = Array.isArray(args) && args.length === 1 && (Array.isArray(args[0]) || ArrayBuffer.isView(args[0]) || typeof args[0] === 'string')
      ? args[0]
      : args
    if (typeof raw === 'string') {
      return /^#(?:fff|ffffff|fefefe|fdfdfd|fcfcfc)$/i.test(raw.trim())
    }
    if (Array.isArray(raw) || ArrayBuffer.isView(raw)) {
      const arr = raw as ArrayLike<number>
      if (arr.length >= 3) {
        return isNearWhiteRgb(Number(arr[0]), Number(arr[1]), Number(arr[2]))
      }
    }
    return false
  }
  if (ops.setFillGray !== undefined && fn === ops.setFillGray) {
    const arr = (Array.isArray(args) || ArrayBuffer.isView(args)) ? (args as ArrayLike<number>) : null
    const g = arr && arr.length >= 1 ? Number(arr[0]) : Number(args)
    if (!Number.isFinite(g)) return false
    return g > 1 ? g >= 250 : g >= 0.98
  }
  if (ops.setFillCMYKColor !== undefined && fn === ops.setFillCMYKColor) {
    const arr = (Array.isArray(args) || ArrayBuffer.isView(args)) ? (args as ArrayLike<number>) : null
    if (arr && arr.length >= 4) {
      return (
        Number(arr[0]) <= 0.02 &&
        Number(arr[1]) <= 0.02 &&
        Number(arr[2]) <= 0.02 &&
        Number(arr[3]) <= 0.02
      )
    }
    return false
  }
  if (
    (ops.setFillColor !== undefined && fn === ops.setFillColor) ||
    (ops.setFillColorN !== undefined && fn === ops.setFillColorN)
  ) {
    const arr = (Array.isArray(args) || ArrayBuffer.isView(args)) ? (args as ArrayLike<number>) : null
    if (arr && arr.length === 1 && typeof arr[0] === 'number') {
      const g = Number(arr[0])
      return g > 1 ? g >= 250 : g >= 0.98
    }
    if (arr && arr.length === 3 && typeof arr[0] === 'number') {
      return isNearWhiteRgb(Number(arr[0]), Number(arr[1]), Number(arr[2]))
    }
    return false
  }
  return null
}

function classifyPathPrimitive(
  bbox: { x: number; y: number; width: number; height: number },
  isRect: boolean,
  pageWidth: number,
  pageHeight: number,
  paintOp: 'fill' | 'stroke' | 'fillStroke',
  clipRect: { x: number; y: number; width: number; height: number } | null = null,
  fillIsWhite = false,
): GraphicPrimitive | null {
  const effectiveBbox = clipRect ? intersectRects(bbox, clipRect) : bbox
  if (!effectiveBbox) return null

  // Discard primitives completely outside the page
  if (
    effectiveBbox.x + effectiveBbox.width < -4 ||
    effectiveBbox.y + effectiveBbox.height < -4 ||
    effectiveBbox.x > pageWidth + 4 ||
    effectiveBbox.y > pageHeight + 4
  ) {
    return null
  }
  // Discard degenerate sub-pixel dots
  if (effectiveBbox.width < 0.6 && effectiveBbox.height < 0.6) return null

  const x = Math.max(0, Math.min(pageWidth, effectiveBbox.x))
  const y = Math.max(0, Math.min(pageHeight, effectiveBbox.y))
  const right = Math.max(0, Math.min(pageWidth, effectiveBbox.x + effectiveBbox.width))
  const bottom = Math.max(0, Math.min(pageHeight, effectiveBbox.y + effectiveBbox.height))
  const w = Math.max(0, right - x)
  const h = Math.max(0, bottom - y)

  // Discard full-page white background fills or full-page borders
  if (w >= pageWidth * 0.92 && h >= pageHeight * 0.92) return null

  let kind: GraphicPrimitiveKind = 'vector'
  if (h <= 6 && w >= 6 && (h <= 2.5 || w / Math.max(h, 0.25) >= 12)) {
    kind = 'hrule'
  } else if (w <= 6 && h >= 6 && (w <= 2.5 || h / Math.max(w, 0.25) >= 12)) {
    kind = 'vrule'
  } else if (isRect && w >= 8 && h >= 8) {
    kind = 'box'
  }

  // Discard large unstroked pure-white canvas background rectangles exported from slide/vector editors
  // (e.g. Keynote/PowerPoint/Matplotlib figure exports whose blank white margin extends below the graphic)
  if (kind === 'box' && paintOp === 'fill' && fillIsWhite && w >= pageWidth * 0.45 && h >= 40) {
    return null
  }

  return {
    kind,
    x: round1(x),
    y: round1(y),
    width: round1(w),
    height: round1(h),
    paintOp,
  }
}

function classifyPaintOp(fn: number, ops: PdfOpsLike): 'fill' | 'stroke' | 'fillStroke' | null {
  if (fn === ops.stroke || fn === ops.closeStroke) return 'stroke'
  if (fn === ops.fill || fn === ops.eoFill) return 'fill'
  if (
    fn === ops.fillStroke ||
    fn === ops.eoFillStroke ||
    fn === ops.closeFillStroke ||
    fn === ops.closeEOFillStroke
  ) {
    return 'fillStroke'
  }
  return null
}

/**
 * Pure synchronous extractor operating directly on PDF.js operator list arrays.
 */
export function extractPageGraphicsFromOperatorList(
  opList: PdfOperatorListLike,
  ops: PdfOpsLike,
  viewportTransform: number[],
  pageWidth: number,
  pageHeight: number,
  pageNumber: number,
): PageGraphicsData {
  const baseCtm = toMatrix6(viewportTransform)
  let ctm: Matrix6 = [...baseCtm]
  let clipRect: { x: number; y: number; width: number; height: number } | null = null
  let fillIsWhite = false
  let currentFormGroupId: number | null = null
  let nextFormGroupId = 1
  const formGroups = new WeakMap<GraphicPrimitive, number>()
  const stack: Array<{
    ctm: Matrix6
    clipRect: { x: number; y: number; width: number; height: number } | null
    fillIsWhite: boolean
    formGroupId: number | null
  }> = []

  const pushState = () => {
    stack.push({
      ctm: [...ctm],
      clipRect: clipRect ? { ...clipRect } : null,
      fillIsWhite,
      formGroupId: currentFormGroupId,
    })
  }
  const popState = () => {
    const prev = stack.pop()
    if (prev) {
      ctm = prev.ctm
      clipRect = prev.clipRect
      fillIsWhite = prev.fillIsWhite
      currentFormGroupId = prev.formGroupId
    } else {
      ctm = [...baseCtm]
      clipRect = null
      fillIsWhite = false
      currentFormGroupId = null
    }
  }
  const recordPrimitive = (prim: GraphicPrimitive | null) => {
    if (!prim) return
    if (currentFormGroupId !== null) {
      formGroups.set(prim, currentFormGroupId)
    }
    primitives.push(prim)
  }

  let pendingPath: {
    bbox: { x: number; y: number; width: number; height: number }
    isRect: boolean
  } | null = null

  // Accumulator for direct individual path operators (rare fallback if PDF.js didn't bundle constructPath)
  let directOps: number[] = []
  let directCoords: number[] = []

  const primitives: GraphicPrimitive[] = []

  const flushDirectPathToPending = () => {
    if (directOps.length === 0) return
    const mm = computeMinMaxFromConstructPath(directOps, directCoords, ops)
    if (mm) {
      const b = transformBbox(ctm, mm[0], mm[1], mm[2], mm[3])
      if (b) {
        pendingPath = {
          bbox: b,
          isRect: isPureRectanglePath(directOps, directCoords, ops),
        }
      }
    }
    directOps = []
    directCoords = []
  }

  const len = opList.fnArray.length
  for (let i = 0; i < len; i += 1) {
    const fn = opList.fnArray[i]
    const args = opList.argsArray[i] as unknown[] | undefined

    if (fn === ops.save) {
      pushState()
      continue
    }
    if (fn === ops.restore) {
      popState()
      continue
    }
    if (fn === ops.transform) {
      if (args && args.length >= 6) {
        ctm = mulMatrix(ctm, args as number[])
      }
      continue
    }
    if (ops.paintFormXObjectBegin !== undefined && fn === ops.paintFormXObjectBegin) {
      pushState()
      const mat = args?.[0]
      if (Array.isArray(mat) && mat.length >= 6) {
        ctm = mulMatrix(ctm, mat as number[])
      }
      const formMinMax = asMinMax4(args?.[1])
      if (formMinMax) {
        const formBox = transformBbox(ctm, formMinMax[0], formMinMax[1], formMinMax[2], formMinMax[3])
        if (formBox && formBox.width >= 2 && formBox.height >= 2) {
          clipRect = clipRect ? (intersectRects(clipRect, formBox) ?? clipRect) : formBox
          // Tag embedded figure/logo Form XObjects (smaller than a full page) so all primitives
          // belonging to one `\includegraphics` stay grouped together and never leak internal
          // rules into external page-level table/algorithm frames!
          const isFullPageForm = formBox.width >= pageWidth * 0.92 && formBox.height >= pageHeight * 0.85
          if (currentFormGroupId === null && !isFullPageForm && formBox.width >= 12 && formBox.height >= 8) {
            currentFormGroupId = nextFormGroupId++
          }
        }
      }
      continue
    }
    if (ops.paintFormXObjectEnd !== undefined && fn === ops.paintFormXObjectEnd) {
      popState()
      continue
    }
    if (ops.beginGroup !== undefined && fn === ops.beginGroup) {
      pushState()
      const grp = args?.[0] as { matrix?: number[] } | undefined
      if (grp?.matrix && grp.matrix.length >= 6) {
        ctm = mulMatrix(ctm, grp.matrix)
      }
      continue
    }
    if (ops.endGroup !== undefined && fn === ops.endGroup) {
      popState()
      continue
    }

    const whiteFlag = isWhiteFillColorOp(fn, args, ops)
    if (whiteFlag !== null) {
      fillIsWhite = whiteFlag
      continue
    }

    if (fn === ops.constructPath) {
      directOps = []
      directCoords = []
      if (!args) continue
      // PDF.js 4.x: args = [opsArray, coordsArray, minMax]
      // PDF.js 5.x (future-proof): args = [paintOpNumber, [coordsArray], minMax]
      // NOTE: PDF.js `args[2]` (`minMax`) can under-report Bezier curve bounds (e.g. DeepSeek-R1 p.1 logo),
      // so we ALWAYS scan actual path coordinates and union them with `args[2]`.
      if (Array.isArray(args[0])) {
        const subOps = args[0] as number[]
        const coords = (args[1] as ArrayLike<number>) ?? []
        const scannedMinMax = computeMinMaxFromConstructPath(subOps, coords, ops)
        const argMinMax = asMinMax4(args[2])
        const minMax = unionMinMax(scannedMinMax, argMinMax)
        if (minMax) {
          const b = transformBbox(ctm, minMax[0], minMax[1], minMax[2], minMax[3])
          if (b) {
            pendingPath = {
              bbox: b,
              isRect: isPureRectanglePath(subOps, coords, ops),
            }
          }
        }
      } else if (typeof args[0] === 'number') {
        const paintOp = classifyPaintOp(args[0], ops)
        const rawInterleaved = Array.isArray(args[1])
          ? (Array.isArray(args[1][0]) || ArrayBuffer.isView(args[1][0])
              ? (args[1][0] as ArrayLike<number>)
              : (args[1] as ArrayLike<number>))
          : ArrayBuffer.isView(args[1])
            ? (args[1] as unknown as ArrayLike<number>)
            : null
        const scannedMinMax = computeMinMaxFromInterleavedPath(rawInterleaved, ops)
        const argMinMax = asMinMax4(args[2])
        const minMax = unionMinMax(scannedMinMax, argMinMax)
        if (paintOp && minMax) {
          const b = transformBbox(ctm, minMax[0], minMax[1], minMax[2], minMax[3])
          if (b) {
            recordPrimitive(classifyPathPrimitive(b, false, pageWidth, pageHeight, paintOp, clipRect, fillIsWhite))
          }
        }
      }
      continue
    }

    // Individual path construction operators fallback
    if (
      (ops.moveTo !== undefined && fn === ops.moveTo) ||
      (ops.lineTo !== undefined && fn === ops.lineTo) ||
      (ops.curveTo !== undefined && fn === ops.curveTo) ||
      (ops.curveTo2 !== undefined && fn === ops.curveTo2) ||
      (ops.curveTo3 !== undefined && fn === ops.curveTo3) ||
      (ops.rectangle !== undefined && fn === ops.rectangle) ||
      (ops.closePath !== undefined && fn === ops.closePath)
    ) {
      directOps.push(fn)
      if (args) {
        for (let k = 0; k < args.length; k += 1) {
          directCoords.push(Number(args[k]))
        }
      }
      continue
    }

    if (ops.endPath !== undefined && fn === ops.endPath) {
      pendingPath = null
      directOps = []
      directCoords = []
      continue
    }

    if (
      (ops.clip !== undefined && fn === ops.clip) ||
      (ops.eoClip !== undefined && fn === ops.eoClip)
    ) {
      // Clipping uses the pending path without painting; keep pendingPath in case a paint op follows,
      // or endPath will clear it.
      continue
    }

    const paintOp = classifyPaintOp(fn, ops)
    if (paintOp) {
      if (!pendingPath && directOps.length > 0) flushDirectPathToPending()
      if (pendingPath) {
        recordPrimitive(
          classifyPathPrimitive(
            pendingPath.bbox,
            pendingPath.isRect,
            pageWidth,
            pageHeight,
            paintOp,
            clipRect,
            fillIsWhite,
          ),
        )
        pendingPath = null
      }
      continue
    }

    // Raster image painting operators
    if (
      (ops.paintImageXObject !== undefined && fn === ops.paintImageXObject) ||
      (ops.paintInlineImageXObject !== undefined && fn === ops.paintInlineImageXObject) ||
      (ops.paintImageMaskXObject !== undefined && fn === ops.paintImageMaskXObject) ||
      (ops.paintSolidColorImageMask !== undefined && fn === ops.paintSolidColorImageMask)
    ) {
      const rawB = transformBbox(ctm, 0, 0, 1, 1)
      const b = rawB && clipRect ? intersectRects(rawB, clipRect) : rawB
      if (b) {
        const x = Math.max(0, Math.min(pageWidth, b.x))
        const y = Math.max(0, Math.min(pageHeight, b.y))
        const right = Math.max(0, Math.min(pageWidth, b.x + b.width))
        const bottom = Math.max(0, Math.min(pageHeight, b.y + b.height))
        const w = right - x
        const h = bottom - y
        if (w >= 4 && h >= 4 && !(w >= pageWidth * 0.96 && h >= pageHeight * 0.96)) {
          recordPrimitive({
            kind: 'image',
            x: round1(x),
            y: round1(y),
            width: round1(w),
            height: round1(h),
            paintOp: 'image',
          })
        }
      }
      continue
    }

    if (
      (ops.paintImageXObjectRepeat !== undefined && fn === ops.paintImageXObjectRepeat) ||
      (ops.paintImageMaskXObjectRepeat !== undefined && fn === ops.paintImageMaskXObjectRepeat)
    ) {
      const sx = Number(args?.[1] ?? 1)
      const sy = Number(args?.[2] ?? 1)
      const positions = args?.[3] as number[] | undefined
      if (Array.isArray(positions)) {
        for (let p = 0; p + 1 < positions.length; p += 2) {
          const m = mulMatrix(ctm, [sx, 0, 0, sy, positions[p], positions[p + 1]])
          const b = transformBbox(m, 0, 0, 1, 1)
          if (b && b.width >= 4 && b.height >= 4) {
            recordPrimitive({
              kind: 'image',
              x: round1(Math.max(0, b.x)),
              y: round1(Math.max(0, b.y)),
              width: round1(Math.min(pageWidth, b.width)),
              height: round1(Math.min(pageHeight, b.height)),
              paintOp: 'image',
            })
          }
        }
      }
    }
  }

  const hrules = primitives.filter((p) => p.kind === 'hrule')
  const vrules = primitives.filter((p) => p.kind === 'vrule')
  const boxes = primitives.filter((p) => p.kind === 'box')
  const images = primitives.filter((p) => p.kind === 'image')
  const vectors = primitives.filter((p) => p.kind === 'vector')
  const clusters = clusterGraphicPrimitives(primitives, pageWidth, pageHeight, formGroups)

  return {
    page: pageNumber,
    width: pageWidth,
    height: pageHeight,
    primitives,
    hrules,
    vrules,
    boxes,
    images,
    vectors,
    clusters,
  }
}

/**
 * Async convenience entry point for PDF.js `PDFPageProxy`.
 */
export async function extractPageGraphics(
  pdfjs: Pick<PdfJsExtractLike, 'OPS'>,
  page: PdfPageForGraphicsLike,
  viewport: PdfViewportLike,
  pageNumber?: number,
): Promise<PageGraphicsData> {
  const opList = await page.getOperatorList()
  return extractPageGraphicsFromOperatorList(
    opList,
    pdfjs.OPS,
    viewport.transform,
    viewport.width,
    viewport.height,
    pageNumber ?? page.pageNumber ?? 1,
  )
}

function boxesClose(
  a: { x: number; y: number; width: number; height: number },
  b: { x: number; y: number; width: number; height: number },
  padX: number,
  padY: number,
): boolean {
  return (
    a.x - padX <= b.x + b.width &&
    b.x - padX <= a.x + a.width &&
    a.y - padY <= b.y + b.height &&
    b.y - padY <= a.y + a.height
  )
}

function verticalOverlapRatio(
  a: { y: number; height: number },
  b: { y: number; height: number },
): number {
  const overlap = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y)
  const minH = Math.max(1, Math.min(a.height, b.height))
  return overlap / minH
}

/**
 * Clusters raw geometric primitives into high-level semantic graphic regions:
 *   - `logo`: small top-of-page brand/publisher vector or raster emblem
 *   - `figure`: raster images, Matplotlib/TikZ charts, vector flowcharts/diagrams
 *   - `table-frame`: stacked wide horizontal rules (booktabs / grid tables / boxed templates)
 *   - `callout-box`: standalone large stroked/filled rectangle enclosing text
 */
export function clusterGraphicPrimitives(
  primitives: GraphicPrimitive[],
  pageWidth: number,
  pageHeight: number,
  formGroups?: WeakMap<GraphicPrimitive, number>,
): GraphicCluster[] {
  const clusters: GraphicCluster[] = []
  const nonRules = primitives.filter((p) => p.kind === 'image' || p.kind === 'vector' || p.kind === 'box')
  const hrules = primitives.filter((p) => p.kind === 'hrule')
  const vrules = primitives.filter((p) => p.kind === 'vrule')

  // Track which rules are absorbed by figure/logo clusters so they aren't double-counted as table frames
  const consumedRules = new Set<GraphicPrimitive>()

  // 1. Connected-component union-find over non-rule primitives (images, vectors, boxes)
  if (nonRules.length > 0) {
    const parent = nonRules.map((_, i) => i)
    const find = (i: number): number => {
      let cur = i
      while (parent[cur] !== cur) {
        parent[cur] = parent[parent[cur]]
        cur = parent[cur]
      }
      return cur
    }
    const union = (a: number, b: number) => {
      const ra = find(a)
      const rb = find(b)
      if (ra !== rb) parent[rb] = ra
    }

    for (let i = 0; i < nonRules.length; i += 1) {
      const a = nonRules[i]
      const aFormId = formGroups?.get(a)
      for (let j = i + 1; j < nonRules.length; j += 1) {
        const b = nonRules[j]
        // Primitives belonging to the same embedded figure Form XObject ALWAYS belong to the same cluster
        if (aFormId !== undefined && aFormId === formGroups?.get(b)) {
          union(i, j)
          continue
        }
        // Standard proximity merge for chart/diagram/logo primitives
        if (boxesClose(a, b, 26, 20)) {
          union(i, j)
          continue
        }
        // Side-by-side sub-figures (e.g., dual Matplotlib plots or dual raster attention diagrams)
        if (
          verticalOverlapRatio(a, b) >= 0.35 &&
          (a.kind === 'image' || b.kind === 'image' || a.height >= 24 || b.height >= 24)
        ) {
          const hGap = Math.max(0, Math.max(b.x - (a.x + a.width), a.x - (b.x + b.width)))
          if (hGap <= pageWidth * 0.24) {
            union(i, j)
          }
        }
      }
    }

    const groups = new Map<number, GraphicPrimitive[]>()
    for (let i = 0; i < nonRules.length; i += 1) {
      const r = find(i)
      const list = groups.get(r)
      if (list) list.push(nonRules[i])
      else groups.set(r, [nonRules[i]])
    }

    // Second-pass merge across component bounding boxes (handles dual charts separated by wide tick labels
    // or multi-stage flowcharts whose individual boxes are 28-60pt apart!)
    let compList = Array.from(groups.values()).map((items) => {
      const minX = Math.min(...items.map((p) => p.x))
      const minY = Math.min(...items.map((p) => p.y))
      const maxX = Math.max(...items.map((p) => p.x + p.width))
      const maxY = Math.max(...items.map((p) => p.y + p.height))
      return { items, x: minX, y: minY, width: maxX - minX, height: maxY - minY }
    })

    let mergedAny = true
    while (mergedAny && compList.length > 1) {
      mergedAny = false
      for (let i = 0; i < compList.length && !mergedAny; i += 1) {
        for (let j = i + 1; j < compList.length; j += 1) {
          const a = compList[i]
          const b = compList[j]
          const sideBySide =
            verticalOverlapRatio(a, b) >= 0.35 &&
            Math.max(0, Math.max(b.x - (a.x + a.width), a.x - (b.x + b.width))) <= pageWidth * 0.25
          const closeOverlap = boxesClose(a, b, 30, 22)
          if (sideBySide || closeOverlap) {
            const combined = [...a.items, ...b.items]
            const minX = Math.min(a.x, b.x)
            const minY = Math.min(a.y, b.y)
            const maxX = Math.max(a.x + a.width, b.x + b.width)
            const maxY = Math.max(a.y + a.height, b.y + b.height)
            compList[i] = {
              items: combined,
              x: minX,
              y: minY,
              width: maxX - minX,
              height: maxY - minY,
            }
            compList.splice(j, 1)
            mergedAny = true
            break
          }
        }
      }
    }

    // Absorb nearby axes/gridlines/connectors (`hrule`, `vrule`) into each non-rule component
    for (const comp of compList) {
      const isPageHeaderOrFooterRule = (r: GraphicPrimitive) =>
        r.kind === 'hrule' &&
        r.width >= pageWidth * 0.65 &&
        (r.y <= pageHeight * 0.095 || r.y >= pageHeight * 0.89)

      // Snapshot original non-rule bounds so absorbed rules never chain-pull distant booktabs rules
      const baseBox = { x: comp.x, y: comp.y, width: comp.width, height: comp.height }
      const compFormIds = new Set<number>()
      if (formGroups) {
        for (const p of comp.items) {
          const fid = formGroups.get(p)
          if (fid !== undefined) compFormIds.add(fid)
        }
      }
      let minX = comp.x
      let minY = comp.y
      let maxX = comp.x + comp.width
      let maxY = comp.y + comp.height
      let hruleCount = 0
      let vruleCount = 0

      for (const r of [...hrules, ...vrules]) {
        if (isPageHeaderOrFooterRule(r)) continue
        const rFormId = formGroups?.get(r)
        let shouldAbsorb = false
        if (rFormId !== undefined && compFormIds.has(rFormId)) {
          // Rule painted inside the same embedded figure Form XObject ALWAYS belongs to this figure
          shouldAbsorb = true
        } else if (rFormId === undefined && compFormIds.size > 0 && r.kind === 'hrule' && r.width >= pageWidth * 0.30) {
          // Never suck a wide page-level LaTeX rule (e.g. table/algorithm \toprule) into an embedded figure!
          shouldAbsorb = false
        } else if (r.kind === 'hrule' && r.width >= pageWidth * 0.30) {
          // Wide horizontal rules (candidate booktabs/algorithm top/bottom rules) are ONLY absorbed
          // into a figure component when they lie strictly inside or within 3pt of the component's
          // non-rule vertical span — never pulling a table/algorithm rule across a caption gap!
          const horizOverlap = r.x <= baseBox.x + baseBox.width + 6 && r.x + r.width >= baseBox.x - 6
          const tightlyWithinY = r.y >= baseBox.y - 3 && r.y + r.height <= baseBox.y + baseBox.height + 3
          shouldAbsorb = horizOverlap && tightlyWithinY
        } else {
          shouldAbsorb = boxesClose(baseBox, r, 10, 6)
        }
        if (shouldAbsorb) {
          consumedRules.add(r)
          if (r.kind === 'hrule') hruleCount += 1
          else vruleCount += 1
          minX = Math.min(minX, r.x)
          minY = Math.min(minY, r.y)
          maxX = Math.max(maxX, r.x + r.width)
          maxY = Math.max(maxY, r.y + r.height)
        }
      }

      const w = maxX - minX
      const h = maxY - minY
      const imageCount = comp.items.filter((p) => p.kind === 'image').length
      const vectorCount = comp.items.filter((p) => p.kind === 'vector').length
      const boxCount = comp.items.filter((p) => p.kind === 'box').length
      const totalPrims = comp.items.length + hruleCount + vruleCount

      // Classify non-rule cluster
      let kind: GraphicCluster['kind'] | null = null
      const isTopLogo =
        maxY <= pageHeight * 0.13 &&
        h >= 8 &&
        h <= 58 &&
        w >= 12 &&
        w <= pageWidth * 0.58 &&
        (imageCount >= 1 || vectorCount >= 2)

      if (isTopLogo) {
        kind = 'logo'
      } else if (imageCount >= 1 && w >= 24 && h >= 24) {
        kind = 'figure'
      } else if (vectorCount >= 4 && w >= 40 && h >= 30) {
        kind = 'figure'
      } else if (w >= 55 && h >= 42 && (vectorCount >= 2 || boxCount >= 2 || (vectorCount + hruleCount + vruleCount >= 6))) {
        kind = 'figure'
      } else if (boxCount === 1 && imageCount === 0 && vectorCount === 0 && w >= pageWidth * 0.35 && h >= 22) {
        kind = 'callout-box'
      }

      if (kind) {
        clusters.push({
          kind,
          x: round1(minX),
          y: round1(minY),
          width: round1(w),
          height: round1(h),
          primitiveCount: totalPrims,
          hasImage: imageCount > 0,
          hasVector: vectorCount > 0,
          hruleCount,
          vruleCount,
          boxCount,
        })
      }
    }
  }

  // 2. Detect rule-framed regions (`table-frame`: booktabs / grid tables / boxed prompt templates)
  // Exclude page header/footer separator rules and short math fraction bars!
  const remainingHrules = hrules
    .filter((r) => {
      if (consumedRules.has(r)) return false
      if (r.width < pageWidth * 0.30) return false
      if (r.y <= pageHeight * 0.085 || r.y >= pageHeight * 0.90) return false
      return true
    })
    .sort((a, b) => a.y - b.y || a.x - b.x)

  const usedHrule = new Set<GraphicPrimitive>()
  for (let i = 0; i < remainingHrules.length; i += 1) {
    const seed = remainingHrules[i]
    if (usedHrule.has(seed)) continue

    const group: GraphicPrimitive[] = [seed]
    usedHrule.add(seed)
    const seedRight = seed.x + seed.width
    let lastY = seed.y

    for (let j = i + 1; j < remainingHrules.length; j += 1) {
      const cand = remainingHrules[j]
      if (usedHrule.has(cand)) continue
      if (formGroups && formGroups.get(cand) !== formGroups.get(seed)) continue
      const candRight = cand.x + cand.width
      const aligned =
        Math.abs(cand.x - seed.x) <= 6 && Math.abs(candRight - seedRight) <= 6
      const subRuleInside =
        cand.x >= seed.x - 6 && candRight <= seedRight + 6 && cand.width >= seed.width * 0.22
      const vGap = cand.y - lastY
      if ((aligned || subRuleInside) && vGap <= pageHeight * 0.42) {
        group.push(cand)
        usedHrule.add(cand)
        lastY = cand.y
      }
    }

    if (group.length >= 2) {
      const minX = Math.min(...group.map((r) => r.x))
      const maxX = Math.max(...group.map((r) => r.x + r.width))
      const minY = Math.min(...group.map((r) => r.y))
      const maxY = Math.max(...group.map((r) => r.y + r.height))
      const spanH = maxY - minY
      if (spanH >= 16) {
        // Count interior/boundary vrules & cmidrules
        const interiorVrules = vrules.filter(
          (v) =>
            !consumedRules.has(v) &&
            v.x >= minX - 6 &&
            v.x <= maxX + 6 &&
            v.y >= minY - 6 &&
            v.y + v.height <= maxY + 6,
        )
        const interiorCmidrules = hrules.filter(
          (h) =>
            !consumedRules.has(h) &&
            !usedHrule.has(h) &&
            h.x >= minX - 4 &&
            h.x + h.width <= maxX + 4 &&
            h.y > minY + 1 &&
            h.y < maxY - 1 &&
            h.width >= 30,
        )
        clusters.push({
          kind: 'table-frame',
          x: round1(minX),
          y: round1(minY),
          width: round1(maxX - minX),
          height: round1(spanH),
          primitiveCount: group.length + interiorVrules.length + interiorCmidrules.length,
          hasImage: false,
          hasVector: false,
          hruleCount: group.length + interiorCmidrules.length,
          vruleCount: interiorVrules.length,
          boxCount: 0,
        })
      }
    }
  }

  clusters.sort((a, b) => a.y - b.y || a.x - b.x)
  return clusters
}
