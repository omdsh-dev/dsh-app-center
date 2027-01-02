/**
 * Reusable Horizontal Drag-to-Resize Split Primitives (`ResizableLayout.tsx`):
 * - `useResizableWidth`: stateful + localStorage-persisted clamped panel width hook
 * - `ResizeHandle`: 1px subtle hairline inside an 8px invisible hit-zone (`cursor: col-resize`),
 *   quiet `--dui-accent` hover/drag highlight, double-click reset, keyboard accessible
 *   (`role="separator"`, `ArrowLeft`/`ArrowRight`), and full-viewport transparent drag shield
 *   while dragging so `<iframe>`, `<canvas>`, and PDF layers never swallow mouse events.
 * - `ResizablePanel`: ready-to-drop left/right panel wrapper combining width state, dynamic
 *   `ResizeObserver` container clamping (unlimited dragging when `maxWidth` is omitted or
 *   `Infinity`, clamped only by parent container minus `minSiblingWidth`), and handle.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'

export type ResizableSide = 'left' | 'right'

export const DEFAULT_MIN_RESIZABLE_WIDTH = 140
export const DEFAULT_MIN_SIBLING_WIDTH = 160
export const DEFAULT_LEFT_PANEL_WIDTH = 280
export const DEFAULT_RIGHT_PANEL_WIDTH = 440

export interface UseResizableWidthOptions {
  storageKey?: string
  defaultWidth: number
  minWidth?: number
  maxWidth?: number
  /** Minimum width reserved for sibling content when clamping against `containerWidth`. Defaults to 160. */
  minSiblingWidth?: number
  /** Optional measured container width (px) used for dynamic upper-bound clamping. */
  containerWidth?: number | null
  side: ResizableSide
  step?: number
  onResize?: (width: number) => void
  onResizeEnd?: (width: number) => void
}

/**
 * Clamp `value` against `minWidth` and optional `maxWidth` (omitting `maxWidth` or passing
 * `Infinity` leaves the upper bound unlimited).
 */
export function clampWidth(value: number, minWidth: number, maxWidth?: number): number {
  const finiteMin = Math.max(0, Number.isFinite(minWidth) ? minWidth : 0)
  const hasFiniteMax = maxWidth !== undefined && Number.isFinite(maxWidth)
  if (!hasFiniteMax) {
    if (!Number.isFinite(value)) return Math.round(finiteMin)
    return Math.round(Math.max(finiteMin, value))
  }
  const safeMin = Math.max(0, Math.min(finiteMin, maxWidth))
  const safeMax = Math.max(safeMin, maxWidth)
  if (!Number.isFinite(value)) return Math.round(safeMin)
  return Math.round(Math.min(safeMax, Math.max(safeMin, value)))
}

/**
 * Resolve the effective upper width bound from an optional explicit `maxWidth` and
 * optional live `containerWidth` minus `minSiblingWidth`.
 * Returns `undefined` when neither bound is finite (no artificial cap).
 */
export function resolveMaxResizableWidth(options: {
  maxWidth?: number
  minWidth?: number
  containerWidth?: number | null
  minSiblingWidth?: number
}): number | undefined {
  const minW = Math.max(0, options.minWidth ?? DEFAULT_MIN_RESIZABLE_WIDTH)
  const minSibling = Math.max(0, options.minSiblingWidth ?? DEFAULT_MIN_SIBLING_WIDTH)

  const explicitMax =
    options.maxWidth !== undefined && Number.isFinite(options.maxWidth)
      ? Math.max(minW, options.maxWidth)
      : undefined

  const containerMax =
    options.containerWidth !== undefined &&
    options.containerWidth !== null &&
    Number.isFinite(options.containerWidth) &&
    options.containerWidth > 0
      ? Math.max(minW, Math.floor(options.containerWidth - minSibling))
      : undefined

  if (explicitMax !== undefined && containerMax !== undefined) {
    return Math.max(minW, Math.min(explicitMax, containerMax))
  }
  if (explicitMax !== undefined) return explicitMax
  if (containerMax !== undefined) return containerMax
  return undefined
}

function readStoredWidth(
  storageKey: string | undefined,
  defaultWidth: number,
  minWidth: number,
  maxWidth?: number,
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
  minWidth?: number
  maxWidth?: number
  /** Optional live max-width resolver invoked during drag / keyboard resize. */
  getMaxWidth?: () => number | undefined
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
  minWidth = DEFAULT_MIN_RESIZABLE_WIDTH,
  maxWidth,
  minSiblingWidth = DEFAULT_MIN_SIBLING_WIDTH,
  containerWidth,
  side,
  step = 16,
  onResize,
  onResizeEnd,
}: UseResizableWidthOptions) {
  const effectiveMaxWidth = useMemo(
    () =>
      resolveMaxResizableWidth({
        maxWidth,
        minWidth,
        containerWidth,
        minSiblingWidth,
      }),
    [maxWidth, minWidth, containerWidth, minSiblingWidth],
  )

  const [width, setWidthState] = useState<number>(() =>
    readStoredWidth(storageKey, defaultWidth, minWidth, effectiveMaxWidth),
  )
  const [isDragging, setIsDragging] = useState(false)

  const latestOnResize = useRef(onResize)
  latestOnResize.current = onResize
  const latestOnResizeEnd = useRef(onResizeEnd)
  latestOnResizeEnd.current = onResizeEnd

  // Keep width clamped if min/max or container constraints change dynamically (e.g. window resize)
  useEffect(() => {
    setWidthState((prev) => clampWidth(prev, minWidth, effectiveMaxWidth))
  }, [minWidth, effectiveMaxWidth])

  const setWidth = useCallback(
    (next: number) => {
      const clamped = clampWidth(next, minWidth, effectiveMaxWidth)
      setWidthState(clamped)
      latestOnResize.current?.(clamped)
    },
    [minWidth, effectiveMaxWidth],
  )

  const commitWidth = useCallback(
    (finalWidth: number) => {
      const clamped = clampWidth(finalWidth, minWidth, effectiveMaxWidth)
      writeStoredWidth(storageKey, clamped)
      latestOnResizeEnd.current?.(clamped)
    },
    [storageKey, minWidth, effectiveMaxWidth],
  )

  const resetWidth = useCallback(() => {
    const clamped = clampWidth(defaultWidth, minWidth, effectiveMaxWidth)
    setWidthState(clamped)
    writeStoredWidth(storageKey, clamped)
    latestOnResize.current?.(clamped)
    latestOnResizeEnd.current?.(clamped)
  }, [defaultWidth, minWidth, effectiveMaxWidth, storageKey])

  const handleProps: ResizeHandleProps = {
    side,
    currentWidth: width,
    defaultWidth,
    minWidth,
    maxWidth: effectiveMaxWidth,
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
    effectiveMaxWidth,
    handleProps,
  }
}

export function ResizeHandle({
  side,
  currentWidth,
  defaultWidth,
  minWidth = DEFAULT_MIN_RESIZABLE_WIDTH,
  maxWidth,
  getMaxWidth,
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

  const getMaxWidthRef = useRef(getMaxWidth)
  getMaxWidthRef.current = getMaxWidth
  const maxWidthRef = useRef(maxWidth)
  maxWidthRef.current = maxWidth
  const minWidthRef = useRef(minWidth)
  minWidthRef.current = minWidth
  const activeCleanupRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    return () => {
      activeCleanupRef.current?.()
      activeCleanupRef.current = null
    }
  }, [])

  const resolveCurrentMax = useCallback((): number | undefined => {
    const dynamicMax = getMaxWidthRef.current?.()
    if (dynamicMax !== undefined && Number.isFinite(dynamicMax)) return dynamicMax
    const propMax = maxWidthRef.current
    if (propMax !== undefined && Number.isFinite(propMax)) return propMax
    return undefined
  }, [])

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

      activeCleanupRef.current?.()

      const startX = ev.clientX
      const startWidth = widthRef.current
      let latestWidth = startWidth
      let finished = false
      setDragging(true)

      const onPointerMove = (moveEv: PointerEvent) => {
        moveEv.preventDefault()
        const delta = moveEv.clientX - startX
        const rawNext = side === 'left' ? startWidth + delta : startWidth - delta
        const clamped = clampWidth(rawNext, minWidthRef.current, resolveCurrentMax())
        if (clamped !== latestWidth) {
          latestWidth = clamped
          onWidthChange(clamped)
        }
      }

      const cleanupListeners = () => {
        window.removeEventListener('pointermove', onPointerMove)
        window.removeEventListener('pointerup', finishDrag)
        window.removeEventListener('pointercancel', finishDrag)
        window.removeEventListener('blur', finishDrag)
      }

      const finishDrag = () => {
        if (finished) return
        finished = true
        cleanupListeners()
        activeCleanupRef.current = null
        setDragging(false)
        onWidthCommit?.(latestWidth)
      }

      activeCleanupRef.current = () => {
        finished = true
        cleanupListeners()
      }

      window.addEventListener('pointermove', onPointerMove, { passive: false })
      window.addEventListener('pointerup', finishDrag)
      window.addEventListener('pointercancel', finishDrag)
      window.addEventListener('blur', finishDrag)
    },
    [side, resolveCurrentMax, onWidthChange, onWidthCommit, setDragging],
  )

  const handleDoubleClick = useCallback(
    (ev: React.MouseEvent<HTMLDivElement>) => {
      ev.preventDefault()
      ev.stopPropagation()
      if (onReset) {
        onReset()
      } else {
        const clamped = clampWidth(defaultWidth, minWidthRef.current, resolveCurrentMax())
        onWidthChange(clamped)
        onWidthCommit?.(clamped)
      }
    },
    [defaultWidth, resolveCurrentMax, onReset, onWidthChange, onWidthCommit],
  )

  const handleKeyDown = useCallback(
    (ev: React.KeyboardEvent<HTMLDivElement>) => {
      const deltaStep = ev.shiftKey ? step * 3 : step
      const curMin = minWidthRef.current
      const curMax = resolveCurrentMax()
      let next: number | null = null

      if (ev.key === 'ArrowLeft') {
        next = side === 'left' ? widthRef.current - deltaStep : widthRef.current + deltaStep
      } else if (ev.key === 'ArrowRight') {
        next = side === 'left' ? widthRef.current + deltaStep : widthRef.current - deltaStep
      } else if (ev.key === 'Home') {
        next = curMin
      } else if (ev.key === 'End') {
        if (curMax !== undefined && Number.isFinite(curMax)) {
          next = curMax
        }
      } else if (ev.key === 'Enter' || ev.key === '0') {
        next = defaultWidth
      }

      if (next !== null) {
        ev.preventDefault()
        const clamped = clampWidth(next, curMin, curMax)
        onWidthChange(clamped)
        onWidthCommit?.(clamped)
      }
    },
    [side, step, defaultWidth, resolveCurrentMax, onWidthChange, onWidthCommit],
  )

  const ariaLabel =
    label || (side === 'left' ? '调整左侧栏宽度（双击重置）' : '调整右侧栏宽度（双击重置）')
  const finiteMaxAria =
    maxWidth !== undefined && Number.isFinite(maxWidth) ? Math.round(maxWidth) : undefined

  return (
    <>
      <div
        role="separator"
        aria-orientation="vertical"
        aria-label={ariaLabel}
        aria-valuemin={Math.round(minWidth)}
        aria-valuemax={finiteMaxAria}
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
  /** Optional hard upper bound (px). Omit or pass `Infinity` for unlimited container-clamped dragging. */
  maxWidth?: number
  /** Minimum width (px) preserved for sibling content when clamping against the parent container. Defaults to 160. */
  minSiblingWidth?: number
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

function measureAvailableContainerWidth(panelEl: HTMLElement | null): number | null {
  if (!panelEl) return null
  const parent = panelEl.parentElement
  if (!parent) return null
  const parentWidth = parent.getBoundingClientRect().width || parent.clientWidth
  if (!Number.isFinite(parentWidth) || parentWidth <= 0) return null

  let otherResizableWidth = 0
  for (let i = 0; i < parent.children.length; i += 1) {
    const child = parent.children[i] as HTMLElement
    if (child === panelEl) continue
    if (
      child.classList.contains('dui-resizable-panel') &&
      child.getAttribute('data-collapsed') !== 'true'
    ) {
      const w = child.getBoundingClientRect().width || child.clientWidth
      if (Number.isFinite(w) && w > 0) otherResizableWidth += w
    }
  }

  return Math.max(0, Math.round(parentWidth - otherResizableWidth))
}

export function ResizablePanel({
  side,
  width: controlledWidth,
  defaultWidth,
  minWidth = DEFAULT_MIN_RESIZABLE_WIDTH,
  maxWidth,
  minSiblingWidth = DEFAULT_MIN_SIBLING_WIDTH,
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
  const resolvedDefaultWidth =
    defaultWidth ?? (side === 'left' ? DEFAULT_LEFT_PANEL_WIDTH : DEFAULT_RIGHT_PANEL_WIDTH)
  const panelRef = useRef<HTMLElement | null>(null)
  const [containerWidth, setContainerWidth] = useState<number | null>(null)

  useEffect(() => {
    const panelEl = panelRef.current
    const parent = panelEl?.parentElement
    if (!panelEl || !parent) return undefined

    const update = () => {
      const next = measureAvailableContainerWidth(panelEl)
      if (next !== null && next > 0) {
        setContainerWidth((prev) => (prev === next ? prev : next))
      }
    }

    update()

    let ro: ResizeObserver | null = null
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(update)
      ro.observe(parent)
      for (let i = 0; i < parent.children.length; i += 1) {
        const child = parent.children[i]
        if (child !== panelEl && child.classList.contains('dui-resizable-panel')) {
          ro.observe(child)
        }
      }
    }
    window.addEventListener('resize', update)

    return () => {
      ro?.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [collapsed])

  const {
    width: internalWidth,
    setWidth,
    resetWidth,
    isDragging,
    effectiveMaxWidth,
    handleProps,
  } = useResizableWidth({
    storageKey,
    defaultWidth: resolvedDefaultWidth,
    minWidth,
    maxWidth,
    minSiblingWidth,
    containerWidth,
    side,
    step,
    onResize: onWidthChange,
    onResizeEnd,
  })

  const getLiveMaxWidth = useCallback(() => {
    const liveContainer = measureAvailableContainerWidth(panelRef.current)
    return resolveMaxResizableWidth({
      maxWidth,
      minWidth,
      containerWidth: liveContainer ?? containerWidth,
      minSiblingWidth,
    })
  }, [maxWidth, minWidth, containerWidth, minSiblingWidth])

  const activeWidth =
    controlledWidth !== undefined
      ? clampWidth(controlledWidth, minWidth, effectiveMaxWidth)
      : internalWidth

  const handleWidthChange = useCallback(
    (next: number) => {
      const boundMax = getLiveMaxWidth()
      if (controlledWidth !== undefined) {
        onWidthChange?.(clampWidth(next, minWidth, boundMax))
      } else {
        setWidth(clampWidth(next, minWidth, boundMax))
      }
    },
    [controlledWidth, minWidth, getLiveMaxWidth, onWidthChange, setWidth],
  )

  const handleReset = useCallback(() => {
    if (controlledWidth !== undefined) {
      const clamped = clampWidth(resolvedDefaultWidth, minWidth, getLiveMaxWidth())
      onWidthChange?.(clamped)
      onResizeEnd?.(clamped)
    } else {
      resetWidth()
    }
  }, [controlledWidth, resolvedDefaultWidth, minWidth, getLiveMaxWidth, onWidthChange, onResizeEnd, resetWidth])

  return (
    <aside
      ref={panelRef}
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
          maxWidth={effectiveMaxWidth}
          getMaxWidth={getLiveMaxWidth}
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
          maxWidth={effectiveMaxWidth}
          getMaxWidth={getLiveMaxWidth}
          label={handleLabel}
          onWidthChange={handleWidthChange}
          onReset={handleReset}
        />
      )}
    </aside>
  )
}
