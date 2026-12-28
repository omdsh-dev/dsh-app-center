import React, { useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import {
  clampCropRect,
  commitAnnotationState,
  createAnnotationHistory,
  drawSingleAnnotation,
  getAnnotationBounds,
  hasActiveAnnotations,
  hitTestAnnotation,
  normalizeRect,
  redoAnnotationHistory,
  renderAnnotatedImageToDataUrl,
  resetAnnotationHistory,
  snapHighlightPoint,
  translateAnnotation,
  undoAnnotationHistory,
} from '../annotation-engine.ts'
import { loadImageElement } from '../ephemeral-store.ts'
import type {
  AnnotationHistory,
  AnnotationItem,
  AnnotationState,
  AnnotationTool,
  Point2D,
  RectBox,
} from '../types.ts'
import { CheckSmallIcon, CloseSmallIcon } from './Icons.tsx'

export interface SnapCanvasHandle {
  exportAnnotatedPng: () => { dataUrl: string; width: number; height: number; hasAnnotations: boolean } | null
  undo: () => void
  redo: () => void
  reset: () => void
}

export interface SnapCanvasProps {
  captureId: string
  imageDataUrl: string
  tool: AnnotationTool
  color: string
  strokeWidth: number
  onHistoryMetaChange?: (meta: { canUndo: boolean; canRedo: boolean; count: number; cropped: boolean }) => void
  onToolAutoSwitch?: (next: AnnotationTool) => void
  onStatusToast?: (msg: string) => void
  onStartWindowDrag?: () => void
}

export const SnapCanvas = React.forwardRef<SnapCanvasHandle, SnapCanvasProps>(function SnapCanvas(
  {
    captureId,
    imageDataUrl,
    tool,
    color,
    strokeWidth,
    onHistoryMetaChange,
    onToolAutoSwitch,
    onStatusToast,
    onStartWindowDrag,
  },
  ref,
) {
  const [history, setHistory] = useState<AnnotationHistory>(() => createAnnotationHistory())
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [draftItem, setDraftItem] = useState<AnnotationItem | null>(null)
  const [pendingCrop, setPendingCrop] = useState<RectBox | null>(null)
  const [textEditor, setTextEditor] = useState<{
    imgX: number
    imgY: number
    viewX: number
    viewY: number
    value: string
  } | null>(null)
  const [imageObj, setImageObj] = useState<HTMLImageElement | null>(null)
  const [viewportSize, setViewportSize] = useState<{ w: number; h: number }>({ w: 680, h: 380 })

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const textInputRef = useRef<HTMLInputElement | null>(null)
  const dragRef = useRef<{
    mode: 'draw' | 'move' | 'crop'
    startImg: Point2D
    lastImg: Point2D
    movingItemId?: string
    workingItems?: AnnotationItem[]
  } | null>(null)

  const present = history.present

  // Notify toolbar of undo/redo/annotation counts
  useEffect(() => {
    onHistoryMetaChange?.({
      canUndo: history.past.length > 0,
      canRedo: history.future.length > 0,
      count: history.present.items.length,
      cropped: Boolean(history.present.crop),
    })
  }, [history, onHistoryMetaChange])

  // Reset history on new capture
  useEffect(() => {
    setHistory(createAnnotationHistory())
    setSelectedId(null)
    setDraftItem(null)
    setPendingCrop(null)
    setTextEditor(null)
  }, [captureId])

  // Clear pending crop / selection when switching tools
  useEffect(() => {
    if (tool !== 'select') setSelectedId(null)
    if (tool !== 'crop') setPendingCrop(null)
  }, [tool])

  // Decode image
  useEffect(() => {
    let alive = true
    void loadImageElement(imageDataUrl)
      .then((img) => {
        if (alive) setImageObj(img)
      })
      .catch(() => {
        if (alive) setImageObj(null)
      })
    return () => {
      alive = false
    }
  }, [imageDataUrl])

  // Track stage size for crisp auto-fit
  useEffect(() => {
    const el = stageRef.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const update = () => {
      const rect = el.getBoundingClientRect()
      if (rect.width > 20 && rect.height > 20) {
        setViewportSize({ w: rect.width, h: rect.height })
      }
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const activeRegion = useMemo(() => {
    if (!imageObj) return { x: 0, y: 0, w: 0, h: 0 }
    const natW = imageObj.naturalWidth || imageObj.width
    const natH = imageObj.naturalHeight || imageObj.height
    if (present.crop && tool !== 'crop') {
      const clamped = clampCropRect(present.crop, natW, natH, 8)
      if (clamped) return clamped
    }
    return { x: 0, y: 0, w: natW, h: natH }
  }, [imageObj, present.crop, tool])

  const displayMetrics = useMemo(() => {
    if (activeRegion.w <= 0 || activeRegion.h <= 0) {
      return { cssW: 0, cssH: 0, scale: 1 }
    }
    const padX = 12
    const padY = 10
    const availW = Math.max(120, viewportSize.w - padX)
    const availH = Math.max(80, viewportSize.h - padY)
    const scale = Math.min(1, availW / activeRegion.w, availH / activeRegion.h)
    return {
      cssW: Math.max(1, Math.round(activeRegion.w * scale)),
      cssH: Math.max(1, Math.round(activeRegion.h * scale)),
      scale,
    }
  }, [activeRegion, viewportSize])

  const pushState = useCallback((next: AnnotationState) => {
    setHistory((prev) => commitAnnotationState(prev, next))
  }, [])

  const undo = useCallback(() => {
    setHistory((prev) => undoAnnotationHistory(prev))
    setSelectedId(null)
  }, [])

  const redo = useCallback(() => {
    setHistory((prev) => redoAnnotationHistory(prev))
    setSelectedId(null)
  }, [])

  const reset = useCallback(() => {
    setHistory((prev) => resetAnnotationHistory(prev))
    setSelectedId(null)
    setPendingCrop(null)
    setTextEditor(null)
  }, [])

  const exportAnnotatedPng = useCallback(() => {
    if (!imageObj) return null
    const res = renderAnnotatedImageToDataUrl(imageObj, present)
    return { ...res, hasAnnotations: hasActiveAnnotations(present) }
  }, [imageObj, present])

  useImperativeHandle(
    ref,
    () => ({ exportAnnotatedPng, undo, redo, reset }),
    [exportAnnotatedPng, undo, redo, reset],
  )

  // HiDPI canvas compositor
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !imageObj || activeRegion.w <= 0 || activeRegion.h <= 0) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const targetW = Math.max(1, Math.round(displayMetrics.cssW * dpr))
    const targetH = Math.max(1, Math.round(displayMetrics.cssH * dpr))

    if (canvas.width !== targetW) canvas.width = targetW
    if (canvas.height !== targetH) canvas.height = targetH

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const off = document.createElement('canvas')
    off.width = activeRegion.w
    off.height = activeRegion.h
    const octx = off.getContext('2d')
    if (!octx) return

    octx.drawImage(
      imageObj,
      activeRegion.x,
      activeRegion.y,
      activeRegion.w,
      activeRegion.h,
      0,
      0,
      activeRegion.w,
      activeRegion.h,
    )

    const allItems = draftItem ? [...present.items, draftItem] : present.items
    for (const item of allItems) {
      if (item.type === 'mosaic') {
        drawSingleAnnotation(octx, item, activeRegion.w, activeRegion.h, activeRegion.x, activeRegion.y)
      }
    }
    for (const item of allItems) {
      if (item.type !== 'mosaic') {
        drawSingleAnnotation(octx, item, activeRegion.w, activeRegion.h, activeRegion.x, activeRegion.y)
      }
    }

    ctx.save()
    ctx.clearRect(0, 0, targetW, targetH)
    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(off, 0, 0, targetW, targetH)

    const scaleToCanvas = targetW / activeRegion.w

    if (selectedId && tool === 'select') {
      const sel = present.items.find((it) => it.id === selectedId)
      if (sel) {
        const b = getAnnotationBounds(sel)
        ctx.save()
        ctx.strokeStyle = '#4176E6'
        ctx.lineWidth = 1.5 * dpr
        ctx.setLineDash([5 * dpr, 4 * dpr])
        ctx.strokeRect(
          (b.x - activeRegion.x - 4) * scaleToCanvas,
          (b.y - activeRegion.y - 4) * scaleToCanvas,
          (b.w + 8) * scaleToCanvas,
          (b.h + 8) * scaleToCanvas,
        )
        ctx.restore()
      }
    }

    const activeCropOverlay = pendingCrop || (tool === 'crop' ? present.crop : null)
    if (tool === 'crop' && activeCropOverlay) {
      const cx = (activeCropOverlay.x - activeRegion.x) * scaleToCanvas
      const cy = (activeCropOverlay.y - activeRegion.y) * scaleToCanvas
      const cw = activeCropOverlay.w * scaleToCanvas
      const ch = activeCropOverlay.h * scaleToCanvas

      ctx.save()
      ctx.fillStyle = 'rgba(17, 18, 20, 0.52)'
      ctx.beginPath()
      ctx.rect(0, 0, targetW, targetH)
      ctx.rect(cx, cy, cw, ch)
      ctx.fill('evenodd')

      ctx.strokeStyle = '#FFFFFF'
      ctx.lineWidth = 2 * dpr
      ctx.strokeRect(cx, cy, cw, ch)

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)'
      ctx.lineWidth = 1 * dpr
      ctx.beginPath()
      ctx.moveTo(cx + cw / 3, cy)
      ctx.lineTo(cx + cw / 3, cy + ch)
      ctx.moveTo(cx + (cw * 2) / 3, cy)
      ctx.lineTo(cx + (cw * 2) / 3, cy + ch)
      ctx.moveTo(cx, cy + ch / 3)
      ctx.lineTo(cx + cw, cy + ch / 3)
      ctx.moveTo(cx, cy + (ch * 2) / 3)
      ctx.lineTo(cx + cw, cy + (ch * 2) / 3)
      ctx.stroke()

      const tick = 10 * dpr
      ctx.strokeStyle = '#4176E6'
      ctx.lineWidth = 3 * dpr
      const corners: Array<[number, number, number, number]> = [
        [cx, cy, 1, 1],
        [cx + cw, cy, -1, 1],
        [cx, cy + ch, 1, -1],
        [cx + cw, cy + ch, -1, -1],
      ]
      for (const [x, y, sx, sy] of corners) {
        ctx.beginPath()
        ctx.moveTo(x, y + sy * tick)
        ctx.lineTo(x, y)
        ctx.lineTo(x + sx * tick, y)
        ctx.stroke()
      }
      ctx.restore()
    }

    ctx.restore()
  }, [imageObj, activeRegion, displayMetrics, present, draftItem, selectedId, tool, pendingCrop])

  // Keyboard shortcuts: Cmd+Z / Cmd+Shift+Z / Delete selected
  useEffect(() => {
    const onKeyDown = (ev: KeyboardEvent) => {
      const tag = (ev.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'z') {
        ev.preventDefault()
        if (ev.shiftKey) redo()
        else undo()
        return
      }
      if ((ev.key === 'Backspace' || ev.key === 'Delete') && selectedId) {
        ev.preventDefault()
        pushState({
          ...present,
          items: present.items.filter((it) => it.id !== selectedId),
        })
        setSelectedId(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [undo, redo, selectedId, present, pushState])

  useEffect(() => {
    if (textEditor) {
      setTimeout(() => textInputRef.current?.focus(), 20)
    }
  }, [textEditor])

  const clientToImagePoint = useCallback(
    (clientX: number, clientY: number): Point2D => {
      const canvas = canvasRef.current
      if (!canvas || displayMetrics.cssW <= 0 || displayMetrics.cssH <= 0) return { x: 0, y: 0 }
      const rect = canvas.getBoundingClientRect()
      const relX = Math.max(0, Math.min(rect.width, clientX - rect.left))
      const relY = Math.max(0, Math.min(rect.height, clientY - rect.top))
      return {
        x: Math.round(activeRegion.x + (relX / rect.width) * activeRegion.w),
        y: Math.round(activeRegion.y + (relY / rect.height) * activeRegion.h),
      }
    },
    [activeRegion, displayMetrics],
  )

  const commitTextEditor = useCallback(() => {
    if (!textEditor) return
    const trimmed = textEditor.value.trim()
    if (trimmed) {
      const newItem: AnnotationItem = {
        id: `ann_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
        type: 'text',
        x: textEditor.imgX,
        y: textEditor.imgY,
        text: trimmed,
        fontSize: Math.max(18, Math.round(strokeWidth * 4.5 + 10)),
        color,
        strokeWidth,
      }
      pushState({ ...present, items: [...present.items, newItem] })
    }
    setTextEditor(null)
  }, [textEditor, strokeWidth, color, present, pushState])

  const handlePointerDown = (ev: React.PointerEvent<HTMLCanvasElement>) => {
    if (ev.button !== 0 || !imageObj) return
    if (textEditor) commitTextEditor()

    const pt = clientToImagePoint(ev.clientX, ev.clientY)
    const canvasRect = ev.currentTarget.getBoundingClientRect()

    if (tool === 'text') {
      setTextEditor({
        imgX: pt.x,
        imgY: pt.y,
        viewX: Math.max(8, Math.min(canvasRect.width - 160, ev.clientX - canvasRect.left)),
        viewY: Math.max(8, Math.min(canvasRect.height - 36, ev.clientY - canvasRect.top - 16)),
        value: '',
      })
      return
    }

    ev.currentTarget.setPointerCapture(ev.pointerId)

    if (tool === 'select') {
      const hit = hitTestAnnotation(present.items, pt, 12 / Math.max(0.25, displayMetrics.scale))
      setSelectedId(hit ? hit.id : null)
      if (hit) {
        dragRef.current = {
          mode: 'move',
          startImg: pt,
          lastImg: pt,
          movingItemId: hit.id,
          workingItems: present.items,
        }
      }
      return
    }

    if (tool === 'crop') {
      setPendingCrop({ x: pt.x, y: pt.y, w: 0, h: 0 })
      dragRef.current = { mode: 'crop', startImg: pt, lastImg: pt }
      return
    }

    const id = `ann_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`
    dragRef.current = { mode: 'draw', startImg: pt, lastImg: pt }

    if (tool === 'rect') {
      setDraftItem({ id, type: 'rect', x: pt.x, y: pt.y, w: 0, h: 0, color, strokeWidth })
    } else if (tool === 'mosaic') {
      setDraftItem({
        id,
        type: 'mosaic',
        x: pt.x,
        y: pt.y,
        w: 0,
        h: 0,
        color,
        strokeWidth,
        pixelSize: Math.max(10, strokeWidth * 3 + 4),
      })
    } else if (tool === 'arrow') {
      setDraftItem({
        id,
        type: 'arrow',
        x1: pt.x,
        y1: pt.y,
        x2: pt.x,
        y2: pt.y,
        color,
        strokeWidth,
      })
    } else if (tool === 'highlight') {
      setDraftItem({ id, type: 'highlight', points: [pt], color, strokeWidth })
    }
  }

  const handlePointerMove = (ev: React.PointerEvent<HTMLCanvasElement>) => {
    const drag = dragRef.current
    if (!drag) return
    const pt = clientToImagePoint(ev.clientX, ev.clientY)

    if (drag.mode === 'crop') {
      setPendingCrop(normalizeRect(drag.startImg.x, drag.startImg.y, pt.x, pt.y))
      drag.lastImg = pt
      return
    }

    if (drag.mode === 'move' && drag.movingItemId && drag.workingItems) {
      const dx = pt.x - drag.startImg.x
      const dy = pt.y - drag.startImg.y
      const moved = drag.workingItems.map((it) =>
        it.id === drag.movingItemId ? translateAnnotation(it, dx, dy) : it,
      )
      setHistory((prev) => ({
        ...prev,
        present: { ...prev.present, items: moved },
      }))
      drag.lastImg = pt
      return
    }

    if (drag.mode === 'draw') {
      setDraftItem((prev) => {
        if (!prev) return null
        if (prev.type === 'rect' || prev.type === 'mosaic') {
          const box = normalizeRect(drag.startImg.x, drag.startImg.y, pt.x, pt.y)
          return { ...prev, ...box }
        }
        if (prev.type === 'arrow') {
          return { ...prev, x2: pt.x, y2: pt.y }
        }
        if (prev.type === 'highlight') {
          if (ev.shiftKey) {
            const snapped = snapHighlightPoint(drag.startImg, pt)
            return { ...prev, points: [drag.startImg, snapped] }
          }
          const last = prev.points[prev.points.length - 1]
          if (last && Math.hypot(pt.x - last.x, pt.y - last.y) < 3) return prev
          return { ...prev, points: [...prev.points, pt] }
        }
        return prev
      })
      drag.lastImg = pt
    }
  }

  const handlePointerUp = (ev: React.PointerEvent<HTMLCanvasElement>) => {
    const drag = dragRef.current
    if (!drag) return
    try {
      if (ev.currentTarget.hasPointerCapture(ev.pointerId)) {
        ev.currentTarget.releasePointerCapture(ev.pointerId)
      }
    } catch {
      // ignore
    }
    dragRef.current = null

    if (drag.mode === 'crop') {
      if (pendingCrop && imageObj) {
        const valid = clampCropRect(
          pendingCrop,
          imageObj.naturalWidth || imageObj.width,
          imageObj.naturalHeight || imageObj.height,
          24,
        )
        setPendingCrop(valid)
      }
      return
    }

    if (drag.mode === 'move' && drag.workingItems) {
      const movedDist = Math.hypot(
        drag.lastImg.x - drag.startImg.x,
        drag.lastImg.y - drag.startImg.y,
      )
      if (movedDist >= 2) {
        setHistory((prev) =>
          commitAnnotationState(
            { ...prev, present: { ...prev.present, items: drag.workingItems! } },
            prev.present,
          ),
        )
      }
      return
    }

    if (drag.mode === 'draw' && draftItem) {
      const isMeaningful =
        draftItem.type === 'highlight'
          ? draftItem.points.length >= 2
          : draftItem.type === 'arrow'
            ? Math.hypot(draftItem.x2 - draftItem.x1, draftItem.y2 - draftItem.y1) >= 8
            : draftItem.type === 'rect' || draftItem.type === 'mosaic'
              ? draftItem.w >= 6 && draftItem.h >= 6
              : true
      if (isMeaningful) {
        pushState({ ...present, items: [...present.items, draftItem] })
      }
      setDraftItem(null)
    }
  }

  const handleApplyCrop = () => {
    if (!pendingCrop || !imageObj) return
    const clamped = clampCropRect(
      pendingCrop,
      imageObj.naturalWidth || imageObj.width,
      imageObj.naturalHeight || imageObj.height,
      24,
    )
    if (!clamped) {
      setPendingCrop(null)
      return
    }
    pushState({ ...present, crop: clamped })
    setPendingCrop(null)
    onToolAutoSwitch?.('select')
    onStatusToast?.(`已裁切为 ${clamped.w} × ${clamped.h}`)
  }

  return (
    <div
      ref={stageRef}
      className="sp-canvas-stage"
      onMouseDown={(ev) => {
        if (ev.target === ev.currentTarget) onStartWindowDrag?.()
      }}
    >
      {imageObj ? (
        <div
          className="sp-canvas-frame"
          style={{ width: `${displayMetrics.cssW}px`, height: `${displayMetrics.cssH}px` }}
        >
          <canvas
            ref={canvasRef}
            className={`sp-canvas-el sp-cursor-${tool}`}
            style={{ width: `${displayMetrics.cssW}px`, height: `${displayMetrics.cssH}px` }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
          />

          {textEditor && (
            <div
              className="sp-inline-text-shell"
              style={{ left: `${textEditor.viewX}px`, top: `${textEditor.viewY}px` }}
            >
              <input
                ref={textInputRef}
                type="text"
                className="sp-inline-text-input"
                style={{ color }}
                placeholder="输入标注，回车确认…"
                value={textEditor.value}
                onChange={(e) => setTextEditor({ ...textEditor, value: e.target.value })}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    commitTextEditor()
                  } else if (e.key === 'Escape') {
                    e.preventDefault()
                    setTextEditor(null)
                  }
                }}
                onBlur={commitTextEditor}
              />
            </div>
          )}

          {tool === 'crop' && pendingCrop && pendingCrop.w >= 24 && pendingCrop.h >= 24 && (
            <div className="sp-crop-confirm-bar">
              <span className="sp-crop-dims dsh-num">
                {pendingCrop.w} × {pendingCrop.h}
              </span>
              <button type="button" className="sp-crop-btn is-primary" onClick={handleApplyCrop}>
                <CheckSmallIcon size={12} />
                <span>应用裁切</span>
              </button>
              <button type="button" className="sp-crop-btn" onClick={() => setPendingCrop(null)}>
                <CloseSmallIcon size={12} />
                <span>取消</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="sp-canvas-loading">正在渲染截图…</div>
      )}

      {imageObj && (
        <div className="sp-canvas-dim-tag dsh-num">
          <span>
            {activeRegion.w} × {activeRegion.h}
          </span>
          {present.items.length > 0 && <span>· {present.items.length} 标注</span>}
          {present.crop && <span>· 已裁切</span>}
        </div>
      )}
    </div>
  )
})
