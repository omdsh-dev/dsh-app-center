/**
 * Reusable Horizontal Drag-to-Resize Split Primitives (`ResizableLayout.tsx`):
 * - `useResizableWidth`: stateful + localStorage-persisted clamped panel width hook
 * - `ResizeHandle`: 1px subtle hairline inside an 8px invisible hit-zone (`cursor: col-resize`),
 *   quiet `--dui-accent` hover/drag highlight, double-click reset, keyboard accessible
 *   (`role="separator"`, `ArrowLeft`/`ArrowRight`), and full-viewport transparent drag shield
 *   while dragging so `<iframe>`, `<canvas>`, and PDF layers never swallow mouse events.
 * - `ResizablePanel`: ready-to-drop left/right panel wrapper combining width state + handle.
 */
import React, { useCallback, useEffect, useRef, useState } from 'react'

export type ResizableSide = 'left' | 'right'

export interface UseResizableWidthOptions {
  storageKey?: string
  defaultWidth: number
  minWidth: number
  maxWidth: number
  side: ResizableSide
  step?: number
  onResize?: (width: number) => void
  onResizeEnd?: (width: number) => void
}

export function clampWidth(value: number, minWidth: number, maxWidth: number): number {
  const safeMin = Math.max(0, Math.min(minWidth, maxWidth))
  const safeMax = Math.max(safeMin, maxWidth)
  if (!Number.isFinite(value)) return safeMin
  return Math.round(Math.min(safeMax, Math.max(safeMin, value)))
}

function readStoredWidth(
  storageKey: string | undefined,
  defaultWidth: number,
  minWidth: number,
  maxWidth: number,
): number {
  if (!storageKey || typeof window === 'undefined') {
    return clampWidth(defaultWidth, minWidth, maxWidth)
  }
  try {
    const raw = window.localStorage.getItem(storageKey)
    if (raw !== null) {
      const parsed = Number(raw)
      if (Number.isFinite(parsed) && parsed > 0) {
        return clampWidth(parsed, minWidth, maxWidth)
      }
    }
  } catch {
    // Ignore storage access errors (sandboxed / private browsing)
  }
  return clampWidth(defaultWidth, minWidth, maxWidth)
}

function writeStoredWidth(storageKey: string | undefined, width: number): void {
  if (!storageKey || typeof window === 'undefined') return
  try {
    window.localStorage.setItem(storageKey, String(Math.round(width)))
  } catch {
    // Ignore storage access errors
  }
}

export interface ResizeHandleProps {
  side: ResizableSide
  currentWidth: number
  defaultWidth: number
  minWidth: number
  maxWidth: number
  step?: number
  label?: string
  className?: string
  isDragging?: boolean
  onWidthChange: (nextWidth: number) => void
  onWidthCommit?: (finalWidth: number) => void
  onReset?: () => void
  onDraggingChange?: (dragging: boolean) => void
}

export function useResizableWidth({
  storageKey,
  defaultWidth,
  minWidth,
  maxWidth,
  side,
  step = 16,
  onResize,
  onResizeEnd,
}: UseResizableWidthOptions) {
  const [width, setWidthState] = useState<number>(() =>
    readStoredWidth(storageKey, defaultWidth, minWidth, maxWidth),
  )
  const [isDragging, setIsDragging] = useState(false)

  const latestOnResize = useRef(onResize)
  latestOnResize.current = onResize
  const latestOnResizeEnd = useRef(onResizeEnd)
  latestOnResizeEnd.current = onResizeEnd

  // Keep width clamped if min/max constraints change dynamically (e.g. window resize)
  useEffect(() => {
    setWidthState((prev) => clampWidth(prev, minWidth, maxWidth))
  }, [minWidth, maxWidth])

  const setWidth = useCallback(
    (next: number) => {
      const clamped = clampWidth(next, minWidth, maxWidth)
      setWidthState(clamped)
      latestOnResize.current?.(clamped)
    },
    [minWidth, maxWidth],
  )

  const commitWidth = useCallback(
    (finalWidth: number) => {
      const clamped = clampWidth(finalWidth, minWidth, maxWidth)
      writeStoredWidth(storageKey, clamped)
      latestOnResizeEnd.current?.(clamped)
    },
    [storageKey, minWidth, maxWidth],
  )

  const resetWidth = useCallback(() => {
    const clamped = clampWidth(defaultWidth, minWidth, maxWidth)
    setWidthState(clamped)
    writeStoredWidth(storageKey, clamped)
    latestOnResize.current?.(clamped)
    latestOnResizeEnd.current?.(clamped)
  }, [defaultWidth, minWidth, maxWidth, storageKey])

  const handleProps: ResizeHandleProps = {
    side,
    currentWidth: width,
    defaultWidth,
    minWidth,
    maxWidth,
    step,
    isDragging,
    onWidthChange: setWidth,
    onWidthCommit: commitWidth,
    onReset: resetWidth,
    onDraggingChange: setIsDragging,
  }

  return {
    width,
    setWidth,
    resetWidth,
    isDragging,
    handleProps,
  }
}

export function ResizeHandle({
  side,
  currentWidth,
  defaultWidth,
  minWidth,
  maxWidth,
  step = 16,
  label,
  className,
  isDragging: controlledDragging,
  onWidthChange,
  onWidthCommit,
  onReset,
  onDraggingChange,
}: ResizeHandleProps) {
  const [internalDragging, setInternalDragging] = useState(false)
  const dragging = controlledDragging ?? internalDragging
  const widthRef = useRef(currentWidth)
  widthRef.current = currentWidth

  const setDragging = useCallback(
    (next: boolean) => {
      setInternalDragging(next)
      onDraggingChange?.(next)
    },
    [onDraggingChange],
  )

  const handlePointerDown = useCallback(
    (ev: React.PointerEvent<HTMLDivElement>) => {
      if (ev.button !== 0 && ev.pointerType === 'mouse') return
      ev.preventDefault()
      ev.stopPropagation()

      const startX = ev.clientX
      const startWidth = widthRef.current
      let latestWidth = startWidth
      setDragging(true)

      const onPointerMove = (moveEv: PointerEvent) => {
        moveEv.preventDefault()
        const delta = moveEv.clientX - startX
        const rawNext = side === 'left' ? startWidth + delta : startWidth - delta
        const clamped = clampWidth(rawNext, minWidth, maxWidth)
        if (clamped !== latestWidth) {
          latestWidth = clamped
          onWidthChange(clamped)
        }
      }

      const finishDrag = () => {
        window.removeEventListener('pointermove', onPointerMove)
        window.removeEventListener('pointerup', finishDrag)
        window.removeEventListener('pointercancel', finishDrag)
        setDragging(false)
        onWidthCommit?.(latestWidth)
      }

      window.addEventListener('pointermove', onPointerMove, { passive: false })
      window.addEventListener('pointerup', finishDrag)
      window.addEventListener('pointercancel', finishDrag)
    },
    [side, minWidth, maxWidth, onWidthChange, onWidthCommit, setDragging],
  )

  const handleDoubleClick = useCallback(
    (ev: React.MouseEvent<HTMLDivElement>) => {
      ev.preventDefault()
      ev.stopPropagation()
      if (onReset) {
        onReset()
      } else {
        const clamped = clampWidth(defaultWidth, minWidth, maxWidth)
        onWidthChange(clamped)
        onWidthCommit?.(clamped)
      }
    },
    [defaultWidth, minWidth, maxWidth, onReset, onWidthChange, onWidthCommit],
  )

  const handleKeyDown = useCallback(
    (ev: React.KeyboardEvent<HTMLDivElement>) => {
      const deltaStep = ev.shiftKey ? step * 3 : step
      let next: number | null = null

      if (ev.key === 'ArrowLeft') {
        next = side === 'left' ? widthRef.current - deltaStep : widthRef.current + deltaStep
      } else if (ev.key === 'ArrowRight') {
        next = side === 'left' ? widthRef.current + deltaStep : widthRef.current - deltaStep
      } else if (ev.key === 'Home') {
        next = minWidth
      } else if (ev.key === 'End') {
        next = maxWidth
      } else if (ev.key === 'Enter' || ev.key === '0') {
        next = defaultWidth
      }

      if (next !== null) {
        ev.preventDefault()
        const clamped = clampWidth(next, minWidth, maxWidth)
        onWidthChange(clamped)
        onWidthCommit?.(clamped)
      }
    },
    [side, step, minWidth, maxWidth, defaultWidth, onWidthChange, onWidthCommit],
  )

  const ariaLabel =
    label || (side === 'left' ? '调整左侧栏宽度（双击重置）' : '调整右侧栏宽度（双击重置）')

  return (
    <>
      <div
        role="separator"
        aria-orientation="vertical"
        aria-label={ariaLabel}
        aria-valuemin={minWidth}
        aria-valuemax={maxWidth}
        aria-valuenow={Math.round(currentWidth)}
        tabIndex={0}
        title={ariaLabel}
        className={['dui-resize-handle', className || ''].filter(Boolean).join(' ')}
        data-side={side}
        data-dragging={dragging ? 'true' : undefined}
        onPointerDown={handlePointerDown}
        onDoubleClick={handleDoubleClick}
        onKeyDown={handleKeyDown}
      />
      {dragging && <div className="dui-resize-shield" aria-hidden="true" />}
    </>
  )
}

export interface ResizablePanelProps {
  side: ResizableSide
  /** Controlled width override (when omitted, manages internal + localStorage width). */
  width?: number
  defaultWidth?: number
  minWidth?: number
  maxWidth?: number
  storageKey?: string
  collapsed?: boolean
  step?: number
  handleLabel?: string
  onWidthChange?: (width: number) => void
  onResizeEnd?: (width: number) => void
  className?: string
  style?: React.CSSProperties
  children?: React.ReactNode
}

export function ResizablePanel({
  side,
  width: controlledWidth,
  defaultWidth = 320,
  minWidth = 220,
  maxWidth = 640,
  storageKey,
  collapsed = false,
  step = 16,
  handleLabel,
  onWidthChange,
  onResizeEnd,
  className,
  style,
  children,
}: ResizablePanelProps) {
  const { width: internalWidth, setWidth, resetWidth, isDragging, handleProps } = useResizableWidth({
    storageKey,
    defaultWidth,
    minWidth,
    maxWidth,
    side,
    step,
    onResize: onWidthChange,
    onResizeEnd,
  })

  const activeWidth =
    controlledWidth !== undefined
      ? clampWidth(controlledWidth, minWidth, maxWidth)
      : internalWidth

  const handleWidthChange = useCallback(
    (next: number) => {
      if (controlledWidth !== undefined) {
        onWidthChange?.(clampWidth(next, minWidth, maxWidth))
      } else {
        setWidth(next)
      }
    },
    [controlledWidth, minWidth, maxWidth, onWidthChange, setWidth],
  )

  const handleReset = useCallback(() => {
    if (controlledWidth !== undefined) {
      const clamped = clampWidth(defaultWidth, minWidth, maxWidth)
      onWidthChange?.(clamped)
      onResizeEnd?.(clamped)
    } else {
      resetWidth()
    }
  }, [controlledWidth, defaultWidth, minWidth, maxWidth, onWidthChange, onResizeEnd, resetWidth])

  return (
    <aside
      className={['dui-root', 'dui-resizable-panel', className || ''].filter(Boolean).join(' ')}
      data-side={side}
      data-collapsed={collapsed ? 'true' : undefined}
      data-dragging={isDragging ? 'true' : undefined}
      style={{
        ...style,
        width: collapsed ? 0 : `${activeWidth}px`,
      }}
    >
      {side === 'right' && !collapsed && (
        <ResizeHandle
          {...handleProps}
          currentWidth={activeWidth}
          label={handleLabel}
          onWidthChange={handleWidthChange}
          onReset={handleReset}
        />
      )}

      <div className="dui-resizable-panel-content">{children}</div>

      {side === 'left' && !collapsed && (
        <ResizeHandle
          {...handleProps}
          currentWidth={activeWidth}
          label={handleLabel}
          onWidthChange={handleWidthChange}
          onReset={handleReset}
        />
      )}
    </aside>
  )
}
