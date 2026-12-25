/**
 * Cross-Mode Visual Annotation Quick-Edit Overlay (`QuickEditOverlay.tsx`):
 * - Works identically inside DSH `EmbeddedAppView` (`position="absolute"` over iframe)
 *   AND standalone macOS `.app` windows (`position="fixed"`).
 * - Floating top toolbar: Box / Arrow / Freehand Pen / Undo (⌘Z) / Clear / Close (Esc).
 * - Bottom bar powered directly by unified `CompactChatDock` + `"跳过自动校验"` switch.
 * - Exports `onSubmit({ instruction, screenshotDataUrl?, annotations, region?, domHint?, hasAnnotations, skipSelfVerify })`.
 */
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { CompactChatDock } from './CompactChatDock'
import {
  ArrowDrawIcon,
  BoxSelectIcon,
  CloseIcon,
  PenDrawIcon,
  TrashIcon,
  UndoIcon,
} from './icons'
import type {
  DshAppGlobalLike,
  DuiLocale,
  QuickEditAnnotation,
  QuickEditRegion,
  QuickEditSubmitPayload,
  QuickEditTool,
} from './types'
import type { VoiceButtonProps } from './VoiceButton'

export interface QuickEditOverlayProps {
  open: boolean
  screenshotDataUrl?: string
  defaultSkipSelfVerify?: boolean
  submitting?: boolean
  error?: string | null
  /** `'fixed'` for standalone `.app` windows, `'absolute'` for DSH sidebar `EmbeddedAppView`. */
  position?: 'fixed' | 'absolute'
  locale?: DuiLocale
  voiceProps?: Partial<Omit<VoiceButtonProps, 'onTranscript'>>
  captureDomHint?: (rect: { x: number; y: number; w: number; h: number }) => string
  onClose: () => void
  onSubmit: (payload: QuickEditSubmitPayload) => void | Promise<void>
  className?: string
}

type ActiveDrawing =
  | { type: 'box'; startX: number; startY: number; x: number; y: number; w: number; h: number }
  | { type: 'arrow'; x1: number; y1: number; x2: number; y2: number }
  | { type: 'pen'; points: Array<{ x: number; y: number }> }

function defaultCollectDomHint(rect: { x: number; y: number; w: number; h: number }): string {
  if (typeof document === 'undefined' || typeof document.elementsFromPoint !== 'function') {
    return ''
  }
  const cx = Math.round(rect.x + rect.w / 2)
  const cy = Math.round(rect.y + rect.h / 2)
  const els = document.elementsFromPoint(cx, cy)
  for (const el of els) {
    if (!el) continue
    if (el.closest?.('.dui-quick-edit')) continue
    const tag = el.tagName.toLowerCase()
    if (tag === 'html' || tag === 'body') continue
    const id = el.id ? `#${el.id}` : ''
    const cls =
      typeof el.className === 'string' && el.className.trim()
        ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.')
        : ''
    const text = (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60)
    return `${tag}${id}${cls}${text ? ` ("${text}")` : ''}`
  }
  return ''
}

export function computeAnnotationRegion(
  annotations: readonly QuickEditAnnotation[],
  viewportWidth: number,
  viewportHeight: number,
): { region?: QuickEditRegion; anchorRect?: { x: number; y: number; w: number; h: number } } {
  const vw = Math.max(1, viewportWidth)
  const vh = Math.max(1, viewportHeight)

  const boxes = annotations.filter(
    (s): s is Extract<QuickEditAnnotation, { type: 'box' }> => s.type === 'box',
  )
  if (boxes.length > 0) {
    const b = boxes[boxes.length - 1]
    return {
      anchorRect: { x: b.x, y: b.y, w: b.w, h: b.h },
      region: {
        x: Number((b.x / vw).toFixed(3)),
        y: Number((b.y / vh).toFixed(3)),
        w: Number((b.w / vw).toFixed(3)),
        h: Number((b.h / vh).toFixed(3)),
        viewportWidth: vw,
        viewportHeight: vh,
      },
    }
  }

  const arrows = annotations.filter(
    (s): s is Extract<QuickEditAnnotation, { type: 'arrow' }> => s.type === 'arrow',
  )
  if (arrows.length > 0) {
    const a = arrows[arrows.length - 1]
    const minX = Math.min(a.x1, a.x2)
    const minY = Math.min(a.y1, a.y2)
    const w = Math.max(8, Math.abs(a.x2 - a.x1))
    const h = Math.max(8, Math.abs(a.y2 - a.y1))
    return {
      anchorRect: { x: a.x2 - 4, y: a.y2 - 4, w: 8, h: 8 },
      region: {
        x: Number((minX / vw).toFixed(3)),
        y: Number((minY / vh).toFixed(3)),
        w: Number((w / vw).toFixed(3)),
        h: Number((h / vh).toFixed(3)),
        viewportWidth: vw,
        viewportHeight: vh,
      },
    }
  }

  const pens = annotations.filter(
    (s): s is Extract<QuickEditAnnotation, { type: 'pen' }> =>
      s.type === 'pen' && s.points.length > 0,
  )
  if (pens.length > 0) {
    let minX = Infinity
    let minY = Infinity
    let maxX = -Infinity
    let maxY = -Infinity
    for (const p of pens) {
      for (const pt of p.points) {
        if (pt.x < minX) minX = pt.x
        if (pt.y < minY) minY = pt.y
        if (pt.x > maxX) maxX = pt.x
        if (pt.y > maxY) maxY = pt.y
      }
    }
    if (Number.isFinite(minX) && Number.isFinite(minY)) {
      const w = Math.max(12, maxX - minX)
      const h = Math.max(12, maxY - minY)
      return {
        anchorRect: { x: minX, y: minY, w, h },
        region: {
          x: Number((minX / vw).toFixed(3)),
          y: Number((minY / vh).toFixed(3)),
          w: Number((w / vw).toFixed(3)),
          h: Number((h / vh).toFixed(3)),
          viewportWidth: vw,
          viewportHeight: vh,
        },
      }
    }
  }

  return {}
}

interface CanvasPalette {
  boxStroke: string
  markStroke: string
}

const FALLBACK_PALETTE: CanvasPalette = {
  boxStroke: 'hsl(221 76% 58%)',
  markStroke: 'hsl(354 68% 53%)',
}

function readCanvasColor(el: HTMLElement | null, varName: string, fallback: string): string {
  if (!el || typeof window === 'undefined' || typeof window.getComputedStyle !== 'function') {
    return fallback
  }
  const raw = window.getComputedStyle(el).getPropertyValue(varName).trim()
  if (raw && !raw.includes('var(') && !raw.includes('color-mix(')) {
    return raw
  }
  try {
    const probe = document.createElement('span')
    probe.style.color = `var(${varName})`
    probe.style.display = 'none'
    el.appendChild(probe)
    const computed = window.getComputedStyle(probe).color.trim()
    el.removeChild(probe)
    if (computed) return computed
  } catch {
    // ignore DOM probe error in non-browser environments
  }
  return fallback
}

function resolveCanvasPalette(el: HTMLElement | null): CanvasPalette {
  return {
    boxStroke: readCanvasColor(el, '--dui-accent', FALLBACK_PALETTE.boxStroke),
    markStroke: readCanvasColor(el, '--dui-danger', FALLBACK_PALETTE.markStroke),
  }
}

function paintAnnotations(
  ctx: CanvasRenderingContext2D,
  strokes: readonly QuickEditAnnotation[],
  drawing: ActiveDrawing | null,
  palette: CanvasPalette = FALLBACK_PALETTE,
) {
  ctx.save()
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  const all: Array<QuickEditAnnotation | ActiveDrawing> = drawing ? [...strokes, drawing] : [...strokes]

  for (const s of all) {
    if (s.type === 'box') {
      ctx.save()
      ctx.fillStyle = palette.boxStroke
      ctx.globalAlpha = 0.14
      ctx.fillRect(s.x, s.y, s.w, s.h)
      ctx.restore()
      ctx.strokeStyle = palette.boxStroke
      ctx.lineWidth = 2.25
      ctx.strokeRect(s.x, s.y, s.w, s.h)
    } else if (s.type === 'arrow') {
      const dx = s.x2 - s.x1
      const dy = s.y2 - s.y1
      const len = Math.hypot(dx, dy)
      if (len > 4) {
        const angle = Math.atan2(dy, dx)
        const headLen = Math.min(18, Math.max(11, len * 0.24))
        ctx.strokeStyle = palette.markStroke
        ctx.fillStyle = palette.markStroke
        ctx.lineWidth = 2.8
        ctx.beginPath()
        ctx.moveTo(s.x1, s.y1)
        ctx.lineTo(
          s.x2 - Math.cos(angle) * (headLen * 0.55),
          s.y2 - Math.sin(angle) * (headLen * 0.55),
        )
        ctx.stroke()
        ctx.beginPath()
        ctx.moveTo(s.x2, s.y2)
        ctx.lineTo(
          s.x2 - headLen * Math.cos(angle - Math.PI / 6.5),
          s.y2 - headLen * Math.sin(angle - Math.PI / 6.5),
        )
        ctx.lineTo(
          s.x2 - headLen * Math.cos(angle + Math.PI / 6.5),
          s.y2 - headLen * Math.sin(angle + Math.PI / 6.5),
        )
        ctx.closePath()
        ctx.fill()
      }
    } else if (s.type === 'pen' && s.points.length > 1) {
      ctx.strokeStyle = palette.markStroke
      ctx.lineWidth = 2.8
      ctx.beginPath()
      ctx.moveTo(s.points[0].x, s.points[0].y)
      for (let i = 1; i < s.points.length; i += 1) {
        ctx.lineTo(s.points[i].x, s.points[i].y)
      }
      ctx.stroke()
    }
  }
  ctx.restore()
}

export function QuickEditOverlay({
  open,
  screenshotDataUrl,
  defaultSkipSelfVerify = true,
  submitting = false,
  error = null,
  position = 'fixed',
  locale = 'zh',
  voiceProps,
  captureDomHint,
  onClose,
  onSubmit,
  className,
}: QuickEditOverlayProps) {
  const [tool, setTool] = useState<QuickEditTool>('box')
  const [strokes, setStrokes] = useState<QuickEditAnnotation[]>([])
  const [instruction, setInstruction] = useState('')
  const [skipSelfVerify, setSkipSelfVerify] = useState(defaultSkipSelfVerify)
  const [localError, setLocalError] = useState<string | null>(null)

  const overlayRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const drawingRef = useRef<ActiveDrawing | null>(null)
  const strokesRef = useRef<QuickEditAnnotation[]>([])
  strokesRef.current = strokes

  const redraw = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    paintAnnotations(ctx, strokesRef.current, drawingRef.current, resolveCanvasPalette(overlayRef.current))
  }, [])

  const syncCanvasSize = useCallback(() => {
    const canvas = canvasRef.current
    const host = overlayRef.current
    if (!canvas || !host) return
    const rect = host.getBoundingClientRect()
    const w = Math.max(1, Math.round(rect.width))
    const h = Math.max(1, Math.round(rect.height))
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    canvas.width = Math.round(w * dpr)
    canvas.height = Math.round(h * dpr)
    canvas.style.width = `${w}px`
    canvas.style.height = `${h}px`
    redraw()
  }, [redraw])

  // Lock native macOS window dragging while annotating so strokes never drag the window
  useEffect(() => {
    const g = (typeof globalThis !== 'undefined'
      ? (globalThis as unknown as { DSHApp?: DshAppGlobalLike })
      : undefined)
    if (!open) return undefined
    setStrokes([])
    setInstruction('')
    setLocalError(null)
    setSkipSelfVerify(defaultSkipSelfVerify)
    drawingRef.current = null
    void g?.DSHApp?.window?.setMovable?.(false).catch(() => {})
    return () => {
      void g?.DSHApp?.window?.setMovable?.(true).catch(() => {})
    }
  }, [open, defaultSkipSelfVerify])

  useEffect(() => {
    if (!open) return undefined
    syncCanvasSize()
    const host = overlayRef.current
    let ro: ResizeObserver | null = null
    if (host && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => syncCanvasSize())
      ro.observe(host)
    } else {
      window.addEventListener('resize', syncCanvasSize)
    }
    return () => {
      ro?.disconnect()
      window.removeEventListener('resize', syncCanvasSize)
    }
  }, [open, syncCanvasSize])

  useEffect(() => {
    if (open) redraw()
  }, [open, strokes, redraw])

  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        ev.preventDefault()
        onClose()
      } else if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'z') {
        const tag = (document.activeElement?.tagName || '').toLowerCase()
        if (tag !== 'textarea' && tag !== 'input') {
          ev.preventDefault()
          setStrokes((prev) => prev.slice(0, -1))
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  const getLocalPoint = (ev: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = ev.currentTarget.getBoundingClientRect()
    return { x: ev.clientX - rect.left, y: ev.clientY - rect.top }
  }

  const handlePointerDown = (ev: React.PointerEvent<HTMLCanvasElement>) => {
    if (ev.button !== 0) return
    ev.preventDefault()
    ev.stopPropagation()
    try {
      ev.currentTarget.setPointerCapture(ev.pointerId)
    } catch {
      /* ignore */
    }
    const { x, y } = getLocalPoint(ev)
    if (tool === 'box') {
      drawingRef.current = { type: 'box', startX: x, startY: y, x, y, w: 0, h: 0 }
    } else if (tool === 'arrow') {
      drawingRef.current = { type: 'arrow', x1: x, y1: y, x2: x, y2: y }
    } else {
      drawingRef.current = { type: 'pen', points: [{ x, y }] }
    }
    redraw()
  }

  const handlePointerMove = (ev: React.PointerEvent<HTMLCanvasElement>) => {
    const cur = drawingRef.current
    if (!cur) return
    ev.preventDefault()
    const { x, y } = getLocalPoint(ev)
    if (cur.type === 'box') {
      cur.x = Math.min(cur.startX, x)
      cur.y = Math.min(cur.startY, y)
      cur.w = Math.abs(x - cur.startX)
      cur.h = Math.abs(y - cur.startY)
    } else if (cur.type === 'arrow') {
      cur.x2 = x
      cur.y2 = y
    } else {
      cur.points.push({ x, y })
    }
    redraw()
  }

  const finishStroke = () => {
    const cur = drawingRef.current
    if (!cur) return
    drawingRef.current = null
    if (cur.type === 'box' && (cur.w > 6 || cur.h > 6)) {
      setStrokes((prev) => [...prev, { type: 'box', x: cur.x, y: cur.y, w: cur.w, h: cur.h }])
    } else if (cur.type === 'arrow' && Math.hypot(cur.x2 - cur.x1, cur.y2 - cur.y1) > 10) {
      setStrokes((prev) => [...prev, { type: 'arrow', x1: cur.x1, y1: cur.y1, x2: cur.x2, y2: cur.y2 }])
    } else if (cur.type === 'pen' && cur.points.length > 2) {
      setStrokes((prev) => [...prev, { type: 'pen', points: cur.points }])
    } else {
      redraw()
    }
  }

  const compositeScreenshot = async (
    baseDataUrl: string | undefined,
    annotations: readonly QuickEditAnnotation[],
    vw: number,
    vh: number,
  ): Promise<string | undefined> => {
    if (!baseDataUrl && annotations.length === 0) return undefined
    if (!baseDataUrl) return undefined
    if (annotations.length === 0) return baseDataUrl

    const dpr = Math.min(2, window.devicePixelRatio || 1)
    const out = document.createElement('canvas')
    out.width = Math.round(vw * dpr)
    out.height = Math.round(vh * dpr)
    const ctx = out.getContext('2d')
    if (!ctx) return baseDataUrl
    ctx.scale(dpr, dpr)

    await new Promise<void>((resolve) => {
      const img = new Image()
      img.onload = () => {
        ctx.drawImage(img, 0, 0, vw, vh)
        resolve()
      }
      img.onerror = () => resolve()
      img.src = baseDataUrl
    })
    paintAnnotations(ctx, annotations, null, resolveCanvasPalette(overlayRef.current))
    return out.toDataURL('image/png')
  }

  const handleDockSubmit = async (text: string) => {
    const trimmed = text.trim()
    if (!trimmed) {
      setLocalError(
        locale === 'en'
          ? 'Describe what you want to change first.'
          : '请先输入或说出想怎么修改',
      )
      return
    }
    setLocalError(null)
    const rect = overlayRef.current?.getBoundingClientRect()
    const vw = Math.max(1, Math.round(rect?.width || window.innerWidth || 1))
    const vh = Math.max(1, Math.round(rect?.height || window.innerHeight || 1))
    const currentStrokes = [...strokesRef.current]
    const { region, anchorRect } = computeAnnotationRegion(currentStrokes, vw, vh)
    const domHint = anchorRect
      ? (captureDomHint ? captureDomHint(anchorRect) : defaultCollectDomHint(anchorRect))
      : undefined
    const composited = await compositeScreenshot(screenshotDataUrl, currentStrokes, vw, vh)

    await onSubmit({
      instruction: trimmed,
      ...(composited ? { screenshotDataUrl: composited } : {}),
      annotations: currentStrokes,
      ...(region ? { region } : {}),
      ...(domHint ? { domHint } : {}),
      hasAnnotations: currentStrokes.length > 0,
      skipSelfVerify,
    })
  }

  const tools: Array<{ id: QuickEditTool; label: string; title: string; icon: React.ReactNode }> = [
    {
      id: 'box',
      label: locale === 'en' ? 'Box' : '框选',
      title: locale === 'en' ? 'Highlight rectangular area' : '矩形框选区域',
      icon: <BoxSelectIcon size={14} />,
    },
    {
      id: 'arrow',
      label: locale === 'en' ? 'Arrow' : '箭头',
      title: locale === 'en' ? 'Point with an arrow' : '箭头指向标注',
      icon: <ArrowDrawIcon size={14} />,
    },
    {
      id: 'pen',
      label: locale === 'en' ? 'Pen' : '画笔',
      title: locale === 'en' ? 'Freehand annotation' : '画笔自由批注',
      icon: <PenDrawIcon size={14} />,
    },
  ]

  return (
    <div
      ref={overlayRef}
      className={['dui-root', 'dui-quick-edit', className || ''].filter(Boolean).join(' ')}
      data-position={position}
      data-dsh-no-drag=""
      role="dialog"
      aria-modal="true"
      aria-label={locale === 'en' ? 'Quick visual edit overlay' : '圈选批注快捷修改'}
    >
      {screenshotDataUrl && (
        <img
          className="dui-qe-backdrop-img"
          src={screenshotDataUrl}
          alt=""
          draggable={false}
        />
      )}

      <canvas
        ref={canvasRef}
        className="dui-qe-canvas"
        data-dsh-no-drag=""
        onMouseDown={(e) => {
          e.preventDefault()
          e.stopPropagation()
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishStroke}
        onPointerCancel={finishStroke}
      />

      <div className="dui-qe-toolbar" data-dsh-no-drag="" role="toolbar" aria-label={locale === 'en' ? 'Annotation tools' : '批注工具'}>
        {tools.map((item) => (
          <button
            key={item.id}
            type="button"
            className="dui-qe-tool-btn"
            data-active={tool === item.id ? 'true' : undefined}
            aria-pressed={tool === item.id}
            title={item.title}
            onClick={() => setTool(item.id)}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}

        <span className="dui-qe-sep" aria-hidden="true" />

        <button
          type="button"
          className="dui-qe-tool-btn dui-qe-tool-icon"
          disabled={strokes.length === 0}
          title={locale === 'en' ? 'Undo (⌘Z)' : '撤销 (⌘Z)'}
          aria-label={locale === 'en' ? 'Undo' : '撤销'}
          onClick={() => setStrokes((prev) => prev.slice(0, -1))}
        >
          <UndoIcon size={14} />
        </button>

        <button
          type="button"
          className="dui-qe-tool-btn dui-qe-tool-icon"
          disabled={strokes.length === 0}
          title={locale === 'en' ? 'Clear annotations' : '清空标注'}
          aria-label={locale === 'en' ? 'Clear annotations' : '清空标注'}
          onClick={() => setStrokes([])}
        >
          <TrashIcon size={14} />
        </button>

        {strokes.length > 0 && (
          <span className="dui-pill dui-num" aria-live="polite">
            {strokes.length}
          </span>
        )}

        <span className="dui-qe-sep" aria-hidden="true" />

        <button
          type="button"
          className="dui-qe-tool-btn dui-qe-tool-icon"
          title={locale === 'en' ? 'Close (Esc)' : '关闭 (Esc)'}
          aria-label={locale === 'en' ? 'Close' : '关闭'}
          onClick={onClose}
        >
          <CloseIcon size={14} />
        </button>
      </div>

      <div className="dui-qe-dock-wrap" data-dsh-no-drag="">
        <CompactChatDock
          value={instruction}
          onChange={setInstruction}
          onSubmit={handleDockSubmit}
          submitting={submitting}
          autoFocus
          elevated
          locale={locale}
          voiceProps={voiceProps}
          error={error || localError}
          placeholder={
            locale === 'en'
              ? 'Annotate above, then type or speak what to change…'
              : '框选或标注后，输入或按住麦克风说出想怎么改…'
          }
          footerLeft={
            <label
              className="dui-switch-field"
              title={
                locale === 'en'
                  ? 'Skip automated post-edit verification for faster turnaround'
                  : '开启后跳过耗时的自动校验，由你直接验收结果'
              }
            >
              <button
                type="button"
                role="switch"
                className="dui-switch"
                aria-checked={skipSelfVerify}
                aria-label={locale === 'en' ? 'Skip auto-verify' : '跳过自动校验'}
                onClick={() => setSkipSelfVerify((v) => !v)}
              >
                <span className="dui-switch-thumb" aria-hidden="true" />
              </button>
              <span>{locale === 'en' ? 'Skip auto-verify' : '跳过自动校验'}</span>
            </label>
          }
          footerRight={
            <span className="dui-qe-hint">
              {locale === 'en' ? 'Enter Submit · Esc Close' : 'Enter 提交 · Esc 取消'}
            </span>
          }
        />
      </div>
    </div>
  )
}
