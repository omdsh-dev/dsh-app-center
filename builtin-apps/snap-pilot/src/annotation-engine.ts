import type {
  AnnotationHistory,
  AnnotationItem,
  AnnotationState,
  Point2D,
  RectBox,
} from './types.ts'

export interface AnnotationColorOption {
  id: string
  label: string
  value: string
  ring?: 'light' | 'dark'
}

export const ANNOTATION_COLORS: ReadonlyArray<AnnotationColorOption> = [
  { id: 'crimson', label: '标红', value: '#E0434C' },
  { id: 'blue', label: '主蓝', value: '#4176E6' },
  { id: 'yellow', label: '高亮黄', value: '#FACC15' },
  { id: 'emerald', label: '翠绿', value: '#22C55E' },
  { id: 'ink', label: '墨黑', value: '#1A1D24', ring: 'light' },
  { id: 'white', label: '纯白', value: '#FFFFFF', ring: 'dark' },
]

export const STROKE_WIDTHS: ReadonlyArray<number> = [2, 4, 7]

export interface StrokeWidthOption {
  id: 'thin' | 'medium' | 'thick'
  label: string
  width: number
  dotSize: number
}

export const STROKE_WIDTH_OPTIONS: ReadonlyArray<StrokeWidthOption> = [
  { id: 'thin', label: '细', width: 2, dotSize: 5 },
  { id: 'medium', label: '中', width: 4, dotSize: 8 },
  { id: 'thick', label: '粗', width: 7, dotSize: 12 },
]

export function snapHighlightPoint(start: Point2D, current: Point2D): Point2D {
  const dx = Math.abs(current.x - start.x)
  const dy = Math.abs(current.y - start.y)
  return dx >= dy ? { x: current.x, y: start.y } : { x: start.x, y: current.y }
}

const MAX_HISTORY_DEPTH = 60

export function createEmptyAnnotationState(): AnnotationState {
  return { crop: null, items: [] }
}

export function cloneAnnotationState(state: AnnotationState): AnnotationState {
  return {
    crop: state.crop ? { ...state.crop } : null,
    items: state.items.map((item) => {
      if (item.type === 'highlight') {
        return { ...item, points: item.points.map((pt) => ({ ...pt })) }
      }
      return { ...item }
    }),
  }
}

export function createAnnotationHistory(initial?: AnnotationState | null): AnnotationHistory {
  const present = initial ? cloneAnnotationState(initial) : createEmptyAnnotationState()
  return { past: [], present, future: [] }
}

export function commitAnnotationState(
  history: AnnotationHistory,
  next: AnnotationState,
): AnnotationHistory {
  const past = [...history.past, cloneAnnotationState(history.present)]
  if (past.length > MAX_HISTORY_DEPTH) {
    past.splice(0, past.length - MAX_HISTORY_DEPTH)
  }
  return {
    past,
    present: cloneAnnotationState(next),
    future: [],
  }
}

export function undoAnnotationHistory(history: AnnotationHistory): AnnotationHistory {
  if (history.past.length === 0) return history
  const previous = history.past[history.past.length - 1]
  return {
    past: history.past.slice(0, -1),
    present: cloneAnnotationState(previous),
    future: [cloneAnnotationState(history.present), ...history.future],
  }
}

export function redoAnnotationHistory(history: AnnotationHistory): AnnotationHistory {
  if (history.future.length === 0) return history
  const [next, ...rest] = history.future
  return {
    past: [...history.past, cloneAnnotationState(history.present)],
    present: cloneAnnotationState(next),
    future: rest,
  }
}

export function resetAnnotationHistory(history: AnnotationHistory): AnnotationHistory {
  const isAlreadyEmpty = history.present.crop === null && history.present.items.length === 0
  if (isAlreadyEmpty) return history
  return commitAnnotationState(history, createEmptyAnnotationState())
}

export function hasActiveAnnotations(state: AnnotationState | undefined | null): boolean {
  if (!state) return false
  return Boolean(state.crop) || state.items.length > 0
}

export function normalizeRect(x1: number, y1: number, x2: number, y2: number): RectBox {
  const left = Math.min(x1, x2)
  const top = Math.min(y1, y2)
  return {
    x: Math.round(left),
    y: Math.round(top),
    w: Math.round(Math.abs(x2 - x1)),
    h: Math.round(Math.abs(y2 - y1)),
  }
}

export function clampCropRect(
  rect: RectBox,
  imageWidth: number,
  imageHeight: number,
  minSize = 16,
): RectBox | null {
  if (imageWidth <= 0 || imageHeight <= 0) return null
  const x = Math.max(0, Math.min(imageWidth - 1, Math.round(rect.x)))
  const y = Math.max(0, Math.min(imageHeight - 1, Math.round(rect.y)))
  const maxW = imageWidth - x
  const maxH = imageHeight - y
  const w = Math.max(0, Math.min(maxW, Math.round(rect.w)))
  const h = Math.max(0, Math.min(maxH, Math.round(rect.h)))
  if (w < minSize || h < minSize) return null
  return { x, y, w, h }
}

export function translateAnnotation(item: AnnotationItem, dx: number, dy: number): AnnotationItem {
  const rx = Math.round(dx)
  const ry = Math.round(dy)
  switch (item.type) {
    case 'rect':
    case 'mosaic':
      return { ...item, x: item.x + rx, y: item.y + ry }
    case 'arrow':
      return {
        ...item,
        x1: item.x1 + rx,
        y1: item.y1 + ry,
        x2: item.x2 + rx,
        y2: item.y2 + ry,
      }
    case 'highlight':
      return {
        ...item,
        points: item.points.map((pt) => ({ x: pt.x + rx, y: pt.y + ry })),
      }
    case 'text':
      return { ...item, x: item.x + rx, y: item.y + ry }
  }
}

function pointToSegmentDist(px: number, py: number, x1: number, y1: number, x2: number, y2: number): number {
  const dx = x2 - x1
  const dy = y2 - y1
  const lenSq = dx * dx + dy * dy
  if (lenSq <= 0.0001) return Math.hypot(px - x1, py - y1)
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lenSq))
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy))
}

export function getAnnotationBounds(item: AnnotationItem): RectBox {
  switch (item.type) {
    case 'rect':
    case 'mosaic':
      return { x: item.x, y: item.y, w: item.w, h: item.h }
    case 'arrow':
      return normalizeRect(item.x1, item.y1, item.x2, item.y2)
    case 'highlight': {
      if (item.points.length === 0) return { x: 0, y: 0, w: 0, h: 0 }
      let minX = Infinity
      let minY = Infinity
      let maxX = -Infinity
      let maxY = -Infinity
      for (const pt of item.points) {
        if (pt.x < minX) minX = pt.x
        if (pt.y < minY) minY = pt.y
        if (pt.x > maxX) maxX = pt.x
        if (pt.y > maxY) maxY = pt.y
      }
      return { x: minX, y: minY, w: maxX - minX, h: maxY - minY }
    }
    case 'text': {
      const approxWidth = Math.max(48, item.text.length * item.fontSize * 0.72 + 16)
      const approxHeight = Math.max(24, item.fontSize * 1.4 + 8)
      return { x: item.x - 6, y: item.y - item.fontSize, w: approxWidth, h: approxHeight }
    }
  }
}

export function hitTestAnnotation(
  items: ReadonlyArray<AnnotationItem>,
  point: Point2D,
  tolerance = 10,
): AnnotationItem | null {
  for (let i = items.length - 1; i >= 0; i -= 1) {
    const item = items[i]
    switch (item.type) {
      case 'rect': {
        const outer =
          point.x >= item.x - tolerance &&
          point.x <= item.x + item.w + tolerance &&
          point.y >= item.y - tolerance &&
          point.y <= item.y + item.h + tolerance
        const inner =
          point.x >= item.x + tolerance &&
          point.x <= item.x + item.w - tolerance &&
          point.y >= item.y + tolerance &&
          point.y <= item.y + item.h - tolerance
        if (outer && (!inner || item.w < tolerance * 2 || item.h < tolerance * 2)) {
          return item
        }
        break
      }
      case 'mosaic': {
        if (
          point.x >= item.x - 4 &&
          point.x <= item.x + item.w + 4 &&
          point.y >= item.y - 4 &&
          point.y <= item.y + item.h + 4
        ) {
          return item
        }
        break
      }
      case 'arrow': {
        if (pointToSegmentDist(point.x, point.y, item.x1, item.y1, item.x2, item.y2) <= tolerance + item.strokeWidth) {
          return item
        }
        break
      }
      case 'highlight': {
        const hitRadius = tolerance + item.strokeWidth * 2.5
        for (let p = 1; p < item.points.length; p += 1) {
          const a = item.points[p - 1]
          const b = item.points[p]
          if (pointToSegmentDist(point.x, point.y, a.x, a.y, b.x, b.y) <= hitRadius) {
            return item
          }
        }
        if (item.points.length === 1) {
          const a = item.points[0]
          if (Math.hypot(point.x - a.x, point.y - a.y) <= hitRadius) return item
        }
        break
      }
      case 'text': {
        const b = getAnnotationBounds(item)
        if (
          point.x >= b.x - 4 &&
          point.x <= b.x + b.w + 4 &&
          point.y >= b.y - 4 &&
          point.y <= b.y + b.h + 4
        ) {
          return item
        }
        break
      }
    }
  }
  return null
}

/**
 * Pure pixel-buffer mosaic pixelation (works in both browser Canvas ImageData and Node tests).
 */
export function pixelateRgbaBuffer(
  data: Uint8ClampedArray,
  width: number,
  height: number,
  blockSize: number,
): Uint8ClampedArray {
  const out = new Uint8ClampedArray(data)
  const step = Math.max(4, Math.min(48, Math.round(blockSize)))
  for (let by = 0; by < height; by += step) {
    const bh = Math.min(step, height - by)
    for (let bx = 0; bx < width; bx += step) {
      const bw = Math.min(step, width - bx)
      let r = 0
      let g = 0
      let b = 0
      let a = 0
      let count = 0
      for (let py = by; py < by + bh; py += 1) {
        for (let px = bx; px < bx + bw; px += 1) {
          const idx = (py * width + px) * 4
          r += data[idx]
          g += data[idx + 1]
          b += data[idx + 2]
          a += data[idx + 3]
          count += 1
        }
      }
      if (count === 0) continue
      const ar = Math.round(r / count)
      const ag = Math.round(g / count)
      const ab = Math.round(b / count)
      const aa = Math.round(a / count)
      for (let py = by; py < by + bh; py += 1) {
        for (let px = bx; px < bx + bw; px += 1) {
          const idx = (py * width + px) * 4
          out[idx] = ar
          out[idx + 1] = ag
          out[idx + 2] = ab
          out[idx + 3] = aa
        }
      }
    }
  }
  return out
}

export function drawArrowShape(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  strokeWidth: number,
): void {
  const angle = Math.atan2(y2 - y1, x2 - x1)
  const headLen = Math.max(12, strokeWidth * 3.8)
  const headAngle = Math.PI / 6.5

  ctx.save()
  ctx.strokeStyle = color
  ctx.fillStyle = color
  ctx.lineWidth = strokeWidth
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  const shaftEndX = x2 - Math.cos(angle) * (headLen * 0.65)
  const shaftEndY = y2 - Math.sin(angle) * (headLen * 0.65)

  ctx.beginPath()
  ctx.moveTo(x1, y1)
  ctx.lineTo(shaftEndX, shaftEndY)
  ctx.stroke()

  ctx.beginPath()
  ctx.moveTo(x2, y2)
  ctx.lineTo(x2 - headLen * Math.cos(angle - headAngle), y2 - headLen * Math.sin(angle - headAngle))
  ctx.lineTo(x2 - headLen * Math.cos(angle + headAngle), y2 - headLen * Math.sin(angle + headAngle))
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}

export function drawSingleAnnotation(
  ctx: CanvasRenderingContext2D,
  item: AnnotationItem,
  canvasWidth: number,
  canvasHeight: number,
  offsetX = 0,
  offsetY = 0,
): void {
  ctx.save()
  switch (item.type) {
    case 'mosaic': {
      const rx = Math.max(0, Math.round(item.x - offsetX))
      const ry = Math.max(0, Math.round(item.y - offsetY))
      const rw = Math.min(canvasWidth - rx, Math.round(item.w))
      const rh = Math.min(canvasHeight - ry, Math.round(item.h))
      if (rw > 2 && rh > 2) {
        try {
          const imgData = ctx.getImageData(rx, ry, rw, rh)
          const pixelated = pixelateRgbaBuffer(imgData.data, rw, rh, item.pixelSize || 12)
          imgData.data.set(pixelated)
          ctx.putImageData(imgData, rx, ry)
        } catch {
          ctx.fillStyle = 'rgba(20, 22, 26, 0.85)'
          ctx.fillRect(rx, ry, rw, rh)
        }
      }
      break
    }
    case 'rect': {
      const rx = item.x - offsetX
      const ry = item.y - offsetY
      ctx.strokeStyle = item.color
      ctx.lineWidth = item.strokeWidth
      ctx.lineJoin = 'round'
      ctx.beginPath()
      const radius = Math.min(6, Math.abs(item.w) / 4, Math.abs(item.h) / 4)
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(rx, ry, item.w, item.h, radius)
      } else {
        ctx.rect(rx, ry, item.w, item.h)
      }
      ctx.stroke()
      break
    }
    case 'arrow': {
      drawArrowShape(
        ctx,
        item.x1 - offsetX,
        item.y1 - offsetY,
        item.x2 - offsetX,
        item.y2 - offsetY,
        item.color,
        item.strokeWidth,
      )
      break
    }
    case 'highlight': {
      if (item.points.length > 0) {
        ctx.globalAlpha = 0.36
        ctx.strokeStyle = item.color
        ctx.lineWidth = Math.max(14, item.strokeWidth * 4.5)
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'
        ctx.beginPath()
        ctx.moveTo(item.points[0].x - offsetX, item.points[0].y - offsetY)
        for (let i = 1; i < item.points.length; i += 1) {
          ctx.lineTo(item.points[i].x - offsetX, item.points[i].y - offsetY)
        }
        if (item.points.length === 1) {
          ctx.lineTo(item.points[0].x - offsetX + 0.5, item.points[0].y - offsetY + 0.5)
        }
        ctx.stroke()
      }
      break
    }
    case 'text': {
      const tx = item.x - offsetX
      const ty = item.y - offsetY
      const fontSize = Math.max(13, item.fontSize || 18)
      ctx.font = `600 ${fontSize}px -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", sans-serif`
      ctx.textBaseline = 'alphabetic'
      const lines = item.text.split('\n')
      const lineHeight = Math.round(fontSize * 1.32)
      let maxW = 0
      for (const line of lines) {
        maxW = Math.max(maxW, ctx.measureText(line).width)
      }
      const padX = 8
      const padY = 5
      const boxX = tx - padX
      const boxY = ty - fontSize - padY + 2
      const boxW = maxW + padX * 2
      const boxH = lines.length * lineHeight + padY * 2 - 4

      // Crisp legible pill backdrop
      ctx.fillStyle = item.color === '#FFFFFF' ? 'rgba(17, 18, 20, 0.84)' : 'rgba(255, 255, 255, 0.92)'
      ctx.beginPath()
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(boxX, boxY, boxW, boxH, 6)
      } else {
        ctx.rect(boxX, boxY, boxW, boxH)
      }
      ctx.fill()
      ctx.strokeStyle = item.color
      ctx.lineWidth = 1.5
      ctx.stroke()

      ctx.fillStyle = item.color
      for (let i = 0; i < lines.length; i += 1) {
        ctx.fillText(lines[i], tx, ty + i * lineHeight)
      }
      break
    }
  }
  ctx.restore()
}

/**
 * Composites the base HTMLImageElement + Mosaic + Vector Annotations + Optional Crop
 * into a clean full-resolution PNG data URL.
 */
export function renderAnnotatedImageToDataUrl(
  image: HTMLImageElement,
  state: AnnotationState,
): { dataUrl: string; width: number; height: number } {
  const natW = image.naturalWidth || image.width
  const natH = image.naturalHeight || image.height
  const crop = state.crop ? clampCropRect(state.crop, natW, natH, 8) : null
  const outW = crop ? crop.w : natW
  const outH = crop ? crop.h : natH
  const offsetX = crop ? crop.x : 0
  const offsetY = crop ? crop.y : 0

  const canvas = document.createElement('canvas')
  canvas.width = outW
  canvas.height = outH
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    throw new Error('无法初始化 2D 画布上下文')
  }

  ctx.drawImage(image, offsetX, offsetY, outW, outH, 0, 0, outW, outH)

  // Draw mosaic layers first so strokes/text sit crisply above redactions
  for (const item of state.items) {
    if (item.type === 'mosaic') {
      drawSingleAnnotation(ctx, item, outW, outH, offsetX, offsetY)
    }
  }
  for (const item of state.items) {
    if (item.type !== 'mosaic') {
      drawSingleAnnotation(ctx, item, outW, outH, offsetX, offsetY)
    }
  }

  return {
    dataUrl: canvas.toDataURL('image/png'),
    width: outW,
    height: outH,
  }
}
