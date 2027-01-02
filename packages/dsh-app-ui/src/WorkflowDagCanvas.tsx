/**
 * `WorkflowDagCanvas` — Reusable Dify-style Interactive DAG Workflow Graph Component.
 *
 * Supports:
 *   - `mode="canvas"`: Interactive dotted-grid canvas with:
 *       * Smooth mouse/pointer drag-to-pan on empty canvas (plus middle-click & Space+drag anywhere)
 *       * Trackpad two-finger pan + smooth cursor-anchored zoom (pinch `ctrlKey`, Cmd/Alt+wheel, mouse wheel)
 *       * Auto-fit & horizontal/vertical centering on mount, workflow switch, double-click, or `适应`
 *       * Layered parallel columns, crisp SVG cubic bezier edges, 196px horizontal node tiles,
 *         hover `+ 并行` / `+ 下游` / delete triggers, and `−` / `scale%` / `+` / `适应` controls
 *   - `mode="compact"`: Ultra-clean inline horizontal/branching mini-chain preview for
 *     compact rows (e.g. App Center `HotkeyManager` workflow cards).
 *
 * 100% `--dui-*` theme tokens — zero hardcoded hex/rgb colors.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  computeDagLayout,
  type WorkflowDagGraph,
  type WorkflowDagNode,
  type WorkflowDagNodeKind,
  type WorkflowDagNodeStatus,
} from './workflow-dag'

export const DAG_MIN_ZOOM = 0.35
export const DAG_MAX_ZOOM = 2.0
export const DAG_FIT_MIN_ZOOM = 0.45
export const DAG_FIT_MAX_ZOOM = 1.0

export interface DagViewportTransform {
  x: number
  y: number
  zoom: number
}

export interface ComputeDagFitTransformInput {
  viewportWidth: number
  viewportHeight: number
  contentWidth: number
  contentHeight: number
  padding?: number
  minZoom?: number
  maxZoom?: number
}

export function clampDagZoom(
  zoom: number,
  minZoom = DAG_MIN_ZOOM,
  maxZoom = DAG_MAX_ZOOM,
): number {
  if (!Number.isFinite(zoom)) return 1
  return Math.max(minZoom, Math.min(maxZoom, zoom))
}

/**
 * Computes a centered fit transform so the entire DAG sits centered horizontally & vertically
 * within the viewport instead of being pinned to the top-left corner.
 */
export function computeDagFitTransform({
  viewportWidth,
  viewportHeight,
  contentWidth,
  contentHeight,
  padding = 32,
  minZoom = DAG_FIT_MIN_ZOOM,
  maxZoom = DAG_FIT_MAX_ZOOM,
}: ComputeDagFitTransformInput): DagViewportTransform {
  const vw = Number.isFinite(viewportWidth) && viewportWidth > 0 ? viewportWidth : 640
  const vh = Number.isFinite(viewportHeight) && viewportHeight > 0 ? viewportHeight : 360
  const cw = Number.isFinite(contentWidth) && contentWidth > 0 ? contentWidth : 240
  const ch = Number.isFinite(contentHeight) && contentHeight > 0 ? contentHeight : 140
  const pad = Math.max(8, padding)
  const availW = Math.max(120, vw - pad * 2)
  const availH = Math.max(100, vh - pad * 2)
  const rawScale = Math.min(maxZoom, availW / cw, availH / ch)
  const zoom = Math.round(clampDagZoom(rawScale, minZoom, maxZoom) * 100) / 100
  const x = Math.round((vw - cw * zoom) / 2)
  const y = Math.round((vh - ch * zoom) / 2)
  return { x, y, zoom }
}

/**
 * Zooms smoothly around an anchor point `(anchorX, anchorY)` in viewport-local pixels so
 * the world coordinate beneath the user's cursor stays fixed.
 */
export function zoomDagTransformAtPoint({
  current,
  nextZoom,
  anchorX,
  anchorY,
  minZoom = DAG_MIN_ZOOM,
  maxZoom = DAG_MAX_ZOOM,
}: {
  current: DagViewportTransform
  nextZoom: number
  anchorX: number
  anchorY: number
  minZoom?: number
  maxZoom?: number
}): DagViewportTransform {
  const clampedZoom = clampDagZoom(nextZoom, minZoom, maxZoom)
  const curZoom = current.zoom > 0 && Number.isFinite(current.zoom) ? current.zoom : 1
  if (Math.abs(clampedZoom - curZoom) < 0.0001) {
    return current
  }
  const worldX = (anchorX - current.x) / curZoom
  const worldY = (anchorY - current.y) / curZoom
  return {
    x: anchorX - worldX * clampedZoom,
    y: anchorY - worldY * clampedZoom,
    zoom: clampedZoom,
  }
}

export function panDagTransform(
  current: DagViewportTransform,
  dx: number,
  dy: number,
): DagViewportTransform {
  if (!Number.isFinite(dx) || !Number.isFinite(dy)) return current
  if (dx === 0 && dy === 0) return current
  return {
    x: current.x + dx,
    y: current.y + dy,
    zoom: current.zoom,
  }
}

/**
 * Determines whether a pointerdown event on the canvas viewport should initiate drag-to-pan.
 * Allows:
 *   - Middle mouse button (button === 1) anywhere
 *   - Spacebar + primary mouse button (button === 0) anywhere
 *   - Primary mouse button (button === 0) on empty canvas background (ignoring nodes & controls)
 */
export function shouldStartDagPan(
  target: EventTarget | null,
  button: number,
  spacePressed: boolean,
): boolean {
  if (button === 1) return true
  if (button !== 0) return false
  const el = target as { closest?: (selector: string) => unknown } | null
  if (el && typeof el.closest === 'function') {
    if (el.closest('.dui-dag-zoom-bar, button, input, textarea, select, a, [data-dag-interactive="true"]')) {
      return false
    }
    if (!spacePressed && el.closest('.dui-dag-node')) {
      return false
    }
  }
  return true
}

export interface WorkflowDagCanvasProps {
  graph: WorkflowDagGraph
  mode?: 'canvas' | 'compact'
  /** Optional workflow identifier; changing it re-centers and auto-fits the canvas cleanly. */
  fitKey?: string | number
  selectedNodeId?: string | null
  readOnly?: boolean
  onSelectNode?: (nodeId: string) => void
  onAddParallelBranch?: (anchorNodeId: string) => void
  onAddChildNode?: (parentNodeId: string) => void
  onDeleteNode?: (nodeId: string) => void
  emptyLabel?: string
  className?: string
  style?: React.CSSProperties
}

function NodeKindIcon({ kind }: { kind: WorkflowDagNodeKind }) {
  switch (kind) {
    case 'trigger':
      return (
        <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
          <path d="M5 3.2L12.4 8 5 12.8V3.2Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      )
    case 'cua':
      return (
        <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
          <rect x="2" y="2.8" width="12" height="8.4" rx="1.6" stroke="currentColor" strokeWidth="1.35" />
          <path d="M5.5 13.4h5M8 11.2v2.2" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
        </svg>
      )
    case 'agent':
    case 'ai-prompt':
      return (
        <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
          <path
            d="M8 2.2l1.45 3.9L13.3 7.5l-3.85 1.4L8 12.8l-1.45-3.9L2.7 7.5l3.85-1.4L8 2.2Z"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'app-action':
      return (
        <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
          <rect x="2.2" y="2.2" width="4.6" height="4.6" rx="1.2" stroke="currentColor" strokeWidth="1.35" />
          <rect x="9.2" y="2.2" width="4.6" height="4.6" rx="1.2" stroke="currentColor" strokeWidth="1.35" />
          <rect x="2.2" y="9.2" width="4.6" height="4.6" rx="1.2" stroke="currentColor" strokeWidth="1.35" />
          <rect x="9.2" y="9.2" width="4.6" height="4.6" rx="1.2" stroke="currentColor" strokeWidth="1.35" />
        </svg>
      )
    case 'confirm':
      return (
        <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
          <circle cx="8" cy="8" r="5.6" stroke="currentColor" strokeWidth="1.35" />
          <path d="M6.4 5.8v4.4M9.6 5.8v4.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      )
    case 'merge':
      return (
        <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
          <path
            d="M3 4.2h2.4c1.3 0 2.2.8 2.8 2.2L9 8h4M3 11.8h2.4c1.3 0 2.2-.8 2.8-2.2L9 8"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'clipboard':
      return (
        <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
          <rect x="3.5" y="3.2" width="9" height="10.6" rx="1.5" stroke="currentColor" strokeWidth="1.35" />
          <path d="M6 2.2h4v2H6z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
        </svg>
      )
    case 'notify':
      return (
        <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
          <path
            d="M8 2.6a3.4 3.4 0 0 1 3.4 3.4v2.5l1.1 1.7H3.5l1.1-1.7V6A3.4 3.4 0 0 1 8 2.6Z"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinejoin="round"
          />
          <path d="M6.6 12.2a1.4 1.4 0 0 0 2.8 0" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
        </svg>
      )
    default:
      return null
  }
}

function formatDurationMs(ms?: number): string {
  if (typeof ms !== 'number' || !Number.isFinite(ms) || ms < 0) return ''
  if (ms < 1000) return `${Math.round(ms)}ms`
  return `${(ms / 1000).toFixed(1)}s`
}

function toneForKind(kind: WorkflowDagNodeKind): 'accent' | 'success' | 'warn' | 'neutral' {
  if (kind === 'cua' || kind === 'agent' || kind === 'ai-prompt') return 'accent'
  if (kind === 'confirm') return 'warn'
  if (kind === 'trigger' || kind === 'merge') return 'success'
  return 'neutral'
}

function statusLabel(status?: WorkflowDagNodeStatus): string {
  switch (status) {
    case 'running':
      return '运行中'
    case 'waiting':
      return '待确认'
    case 'done':
      return '已完成'
    case 'error':
      return '失败'
    case 'skipped':
      return '已跳过'
    default:
      return ''
  }
}

function isEditableElement(el: EventTarget | null): boolean {
  if (!el || typeof el !== 'object') return false
  const node = el as { tagName?: string; isContentEditable?: boolean }
  if (node.isContentEditable) return true
  const tag = node.tagName?.toUpperCase()
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT'
}

export function WorkflowDagCanvas({
  graph,
  mode = 'canvas',
  fitKey,
  selectedNodeId = null,
  readOnly = false,
  onSelectNode,
  onAddParallelBranch,
  onAddChildNode,
  onDeleteNode,
  emptyLabel = '暂无工作流节点',
  className,
  style,
}: WorkflowDagCanvasProps) {
  const viewportRef = useRef<HTMLDivElement | null>(null)
  const [transform, setTransform] = useState<DagViewportTransform>({ x: 0, y: 0, zoom: 1 })
  const transformRef = useRef<DagViewportTransform>(transform)
  transformRef.current = transform

  const [isPanning, setIsPanning] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const [spacePressed, setSpacePressed] = useState(false)
  const spacePressedRef = useRef(false)
  const animTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const hasFittedRef = useRef(false)
  const prevFitKeyRef = useRef<string | number | undefined>(fitKey)
  const prevNodeIdsRef = useRef<Set<string>>(new Set())

  const panStateRef = useRef<{
    pointerId: number
    startClientX: number
    startClientY: number
    startX: number
    startY: number
    moved: boolean
  } | null>(null)

  const layout = useMemo(
    () =>
      computeDagLayout(
        graph,
        mode === 'compact'
          ? { nodeWidth: 144, nodeHeight: 36, colGap: 28, rowGap: 8, paddingX: 4, paddingY: 4 }
          : { nodeWidth: 196, nodeHeight: 68, colGap: 68, rowGap: 22, paddingX: 36, paddingY: 32 },
      ),
    [graph, mode],
  )

  const layoutRef = useRef(layout)
  layoutRef.current = layout

  const triggerSmoothTransition = useCallback(() => {
    setIsAnimating(true)
    if (animTimerRef.current) clearTimeout(animTimerRef.current)
    animTimerRef.current = setTimeout(() => {
      setIsAnimating(false)
      animTimerRef.current = null
    }, 180)
  }, [])

  useEffect(() => {
    return () => {
      if (animTimerRef.current) clearTimeout(animTimerRef.current)
    }
  }, [])

  const applyFit = useCallback(
    (animate = false) => {
      const el = viewportRef.current
      const curLayout = layoutRef.current
      if (!el || curLayout.width <= 0 || curLayout.height <= 0) return false
      const vw = el.clientWidth
      const vh = el.clientHeight
      if (vw <= 0 || vh <= 0) return false
      const next = computeDagFitTransform({
        viewportWidth: vw,
        viewportHeight: vh,
        contentWidth: curLayout.width,
        contentHeight: curLayout.height,
        padding: 32,
      })
      if (animate) triggerSmoothTransition()
      else setIsAnimating(false)
      setTransform(next)
      hasFittedRef.current = true
      return true
    },
    [triggerSmoothTransition],
  )

  const handleZoomByFactor = useCallback(
    (factor: number, animate = true) => {
      const el = viewportRef.current
      const vw = el?.clientWidth || 640
      const vh = el?.clientHeight || 360
      if (animate) triggerSmoothTransition()
      setTransform((prev) =>
        zoomDagTransformAtPoint({
          current: prev,
          nextZoom: Math.round(prev.zoom * factor * 100) / 100,
          anchorX: vw / 2,
          anchorY: vh / 2,
        }),
      )
    },
    [triggerSmoothTransition],
  )

  const handleResetZoom100 = useCallback(() => {
    const el = viewportRef.current
    const curLayout = layoutRef.current
    if (!el) return
    const vw = el.clientWidth || 640
    const vh = el.clientHeight || 360
    triggerSmoothTransition()
    setTransform({
      x: Math.round((vw - curLayout.width) / 2),
      y: Math.round((vh - curLayout.height) / 2),
      zoom: 1,
    })
  }, [triggerSmoothTransition])

  // Auto-fit on mount, explicit fitKey change, or full workflow replacement
  useEffect(() => {
    if (mode !== 'canvas') return
    const currentNodeIds = new Set((graph?.nodes ?? []).map((n) => n.id))
    const prevIds = prevNodeIdsRef.current

    let overlap = 0
    for (const id of currentNodeIds) {
      if (prevIds.has(id)) overlap += 1
    }
    const fitKeyChanged = fitKey !== undefined && fitKey !== prevFitKeyRef.current
    const replacedWorkflow =
      prevIds.size > 0 && currentNodeIds.size > 0 && overlap === 0

    prevFitKeyRef.current = fitKey
    prevNodeIdsRef.current = currentNodeIds

    if (!hasFittedRef.current || fitKeyChanged || replacedWorkflow) {
      // Wait a micro-frame if dimensions aren't laid out yet
      const fitted = applyFit(false)
      if (!fitted && typeof requestAnimationFrame !== 'undefined') {
        const raf = requestAnimationFrame(() => {
          applyFit(false)
        })
        return () => cancelAnimationFrame(raf)
      }
    }
  }, [mode, fitKey, graph?.nodes, layout.width, layout.height, applyFit])

  // Re-fit once if viewport was initially 0x0 (e.g. tab switch) and becomes visible
  useEffect(() => {
    if (mode !== 'canvas') return undefined
    const el = viewportRef.current
    if (!el || typeof ResizeObserver === 'undefined') return undefined
    const ro = new ResizeObserver(() => {
      if (!hasFittedRef.current && el.clientWidth > 0 && el.clientHeight > 0) {
        applyFit(false)
      }
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [mode, applyFit])

  // Space-bar pan mode listener
  useEffect(() => {
    if (mode !== 'canvas' || typeof window === 'undefined') return undefined
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code !== 'Space' || e.repeat || isEditableElement(e.target)) return
      spacePressedRef.current = true
      setSpacePressed(true)
    }
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code !== 'Space') return
      spacePressedRef.current = false
      setSpacePressed(false)
    }
    const onBlur = () => {
      spacePressedRef.current = false
      setSpacePressed(false)
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('blur', onBlur)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', onBlur)
    }
  }, [mode])

  // Non-passive native wheel listener so pinch-to-zoom & wheel zoom/pan NEVER scroll the parent page
  useEffect(() => {
    if (mode !== 'canvas') return undefined
    const el = viewportRef.current
    if (!el) return undefined

    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      e.stopPropagation()
      setIsAnimating(false)

      const rect = el.getBoundingClientRect()
      const anchorX = e.clientX - rect.left
      const anchorY = e.clientY - rect.top

      const isZoomGesture = e.ctrlKey || e.metaKey || e.altKey || e.deltaMode === 1

      if (isZoomGesture && !e.shiftKey) {
        const normalizedDelta =
          e.deltaMode === 1 ? e.deltaY * 18 : Math.max(-120, Math.min(120, e.deltaY))
        const factor = Math.exp(-normalizedDelta * 0.0085)
        setTransform((prev) =>
          zoomDagTransformAtPoint({
            current: prev,
            nextZoom: prev.zoom * factor,
            anchorX,
            anchorY,
          }),
        )
        return
      }

      // Two-finger trackpad scroll / Shift+wheel pans smoothly
      const dx = e.shiftKey && e.deltaX === 0 ? -e.deltaY : -e.deltaX
      const dy = e.shiftKey && e.deltaX === 0 ? 0 : -e.deltaY
      setTransform((prev) => panDagTransform(prev, dx, dy))
    }

    el.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      el.removeEventListener('wheel', onWheel)
    }
  }, [mode, graph?.nodes?.length])

  const handleViewportPointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!shouldStartDagPan(e.target, e.button, spacePressedRef.current)) {
      return
    }
    e.preventDefault()
    setIsAnimating(false)
    panStateRef.current = {
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startX: transformRef.current.x,
      startY: transformRef.current.y,
      moved: false,
    }
    setIsPanning(true)
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // Synthetic events or unsupported targets
    }
  }, [])

  const handleViewportPointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const pan = panStateRef.current
    if (!pan || pan.pointerId !== e.pointerId) return
    const dx = e.clientX - pan.startClientX
    const dy = e.clientY - pan.startClientY
    if (!pan.moved && Math.hypot(dx, dy) > 3) {
      pan.moved = true
    }
    setTransform((prev) => ({
      x: pan.startX + dx,
      y: pan.startY + dy,
      zoom: prev.zoom,
    }))
  }, [])

  const finishPan = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const pan = panStateRef.current
    if (!pan || pan.pointerId !== e.pointerId) return
    panStateRef.current = null
    setIsPanning(false)
    try {
      if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId)
      }
    } catch {
      // ignore
    }
  }, [])

  const handleViewportDoubleClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const target = e.target as HTMLElement | null
      if (target?.closest('.dui-dag-node, .dui-dag-zoom-bar, button, input, textarea, select')) {
        return
      }
      applyFit(true)
    },
    [applyFit],
  )

  if (!graph || graph.nodes.length === 0) {
    return (
      <div className={`dui-dag-empty ${className ?? ''}`.trim()} style={style}>
        <span>{emptyLabel}</span>
      </div>
    )
  }

  /* ---- Compact inline mode (ideal for HotkeyManager rows & summary previews) ---- */
  if (mode === 'compact') {
    const columns: WorkflowDagNode[][] = []
    for (const item of layout.nodes) {
      while (columns.length <= item.column) columns.push([])
      columns[item.column]!.push(item.node)
    }

    return (
      <div
        className={`dui-dag-compact ${className ?? ''}`.trim()}
        style={style}
        role="list"
        aria-label="Workflow steps"
      >
        {columns.map((colNodes, colIdx) => (
          <React.Fragment key={`col-${colIdx}`}>
            {colIdx > 0 && (
              <span className="dui-dag-compact-connector" aria-hidden="true">
                →
              </span>
            )}
            <div
              className="dui-dag-compact-col"
              data-parallel={colNodes.length > 1 ? 'true' : undefined}
            >
              {colNodes.map((node) => {
                const isSelected = selectedNodeId === node.id
                const tone = toneForKind(node.kind)
                const isDisabled = node.enabled === false
                const Tag = onSelectNode ? 'button' : 'span'
                return (
                  <Tag
                    key={node.id}
                    {...(onSelectNode
                      ? {
                          type: 'button' as const,
                          onClick: () => onSelectNode(node.id),
                        }
                      : {})}
                    className="dui-dag-compact-chip"
                    data-tone={tone}
                    data-status={node.status ?? 'idle'}
                    data-selected={isSelected ? 'true' : undefined}
                    data-disabled={isDisabled ? 'true' : undefined}
                    title={node.subtitle ? `${node.title} — ${node.subtitle}` : node.title}
                  >
                    <span className="dui-dag-compact-icon">
                      <NodeKindIcon kind={node.kind} />
                    </span>
                    <span className="dui-dag-compact-title">{node.title}</span>
                    {node.status && node.status !== 'idle' && (
                      <span className="dui-dag-status-dot" data-status={node.status} />
                    )}
                  </Tag>
                )
              })}
            </div>
          </React.Fragment>
        ))}
      </div>
    )
  }

  /* ---- Full Interactive Dify-Style Pan & Zoom DAG Canvas ---- */
  const gridStep = Math.max(10, Math.round(20 * transform.zoom * 10) / 10)
  const shellStyle: React.CSSProperties = {
    ...style,
    backgroundPosition: `${Math.round(transform.x)}px ${Math.round(transform.y)}px`,
    backgroundSize: `${gridStep}px ${gridStep}px`,
  }

  return (
    <div
      className={`dui-dag-shell ${className ?? ''}`.trim()}
      style={shellStyle}
      data-panning={isPanning ? 'true' : undefined}
      data-space-pan={spacePressed ? 'true' : undefined}
    >
      <div
        ref={viewportRef}
        className="dui-dag-viewport"
        data-panning={isPanning ? 'true' : undefined}
        data-space-pan={spacePressed ? 'true' : undefined}
        onPointerDown={handleViewportPointerDown}
        onPointerMove={handleViewportPointerMove}
        onPointerUp={finishPan}
        onPointerCancel={finishPan}
        onLostPointerCapture={finishPan}
        onDoubleClick={handleViewportDoubleClick}
      >
        <div
          className="dui-dag-stage"
          data-animating={isAnimating && !isPanning ? 'true' : undefined}
          style={{
            width: `${layout.width}px`,
            height: `${layout.height}px`,
            transform: `translate3d(${transform.x}px, ${transform.y}px, 0) scale(${transform.zoom})`,
            transformOrigin: '0 0',
          }}
        >
          {/* SVG Cubic Bezier Edges */}
          <svg
            className="dui-dag-edges"
            width={layout.width}
            height={layout.height}
            viewBox={`0 0 ${layout.width} ${layout.height}`}
            aria-hidden="true"
          >
            {layout.edges.map((item) => (
              <g key={item.edge.id}>
                <path
                  d={item.path}
                  className="dui-dag-edge-path"
                  data-active={item.active ? 'true' : undefined}
                  data-done={item.done ? 'true' : undefined}
                  data-error={item.error ? 'true' : undefined}
                />
                <circle
                  cx={item.toX}
                  cy={item.toY}
                  r="2.6"
                  className="dui-dag-edge-dot"
                  data-active={item.active ? 'true' : undefined}
                  data-done={item.done ? 'true' : undefined}
                  data-error={item.error ? 'true' : undefined}
                />
                {item.edge.label && (
                  <text
                    x={item.labelX}
                    y={item.labelY}
                    textAnchor="middle"
                    className="dui-dag-edge-label"
                  >
                    {item.edge.label}
                  </text>
                )}
              </g>
            ))}
          </svg>

          {/* Horizontal Node Tiles */}
          {layout.nodes.map((item) => {
            const { node } = item
            const isSelected = selectedNodeId === node.id
            const isDisabled = node.enabled === false
            const tone = toneForKind(node.kind)
            const status = node.status ?? 'idle'
            const durText = formatDurationMs(node.durationMs)
            const canDelete = !readOnly && Boolean(onDeleteNode) && node.kind !== 'trigger'
            const canAddParallel = !readOnly && Boolean(onAddParallelBranch) && node.kind !== 'trigger'
            const canAddChild = !readOnly && Boolean(onAddChildNode)

            return (
              <div
                key={node.id}
                className="dui-dag-node"
                data-kind={node.kind}
                data-tone={tone}
                data-status={status}
                data-selected={isSelected ? 'true' : undefined}
                data-disabled={isDisabled ? 'true' : undefined}
                style={{
                  left: `${item.x}px`,
                  top: `${item.y}px`,
                  width: `${item.width}px`,
                  height: `${item.height}px`,
                }}
                role="button"
                tabIndex={0}
                onClick={() => {
                  if (spacePressedRef.current) return
                  onSelectNode?.(node.id)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onSelectNode?.(node.id)
                  }
                }}
              >
                {/* Input / Output Ports */}
                {item.inDegree > 0 && <span className="dui-dag-port dui-dag-port-in" aria-hidden="true" />}
                {item.outDegree > 0 && <span className="dui-dag-port dui-dag-port-out" aria-hidden="true" />}

                <div className="dui-dag-node-head">
                  <span className="dui-dag-node-icon" data-tone={tone}>
                    <NodeKindIcon kind={node.kind} />
                  </span>
                  <div className="dui-dag-node-titles">
                    <div className="dui-dag-node-title" title={node.title}>
                      {node.title}
                    </div>
                    <div className="dui-dag-node-sub" title={node.subtitle || node.badge || ''}>
                      {node.subtitle || node.badge || statusLabel(status) || node.kind}
                    </div>
                  </div>
                  <div className="dui-dag-node-meta">
                    {durText && <span className="dui-dag-node-dur">{durText}</span>}
                    <span
                      className="dui-dag-status-dot"
                      data-status={status}
                      title={statusLabel(status) || undefined}
                    />
                  </div>
                </div>

                {/* Hover / Selected Quick Action Triggers */}
                {!readOnly && (canAddParallel || canAddChild || canDelete) && (
                  <div className="dui-dag-node-actions">
                    {canAddParallel && (
                      <button
                        type="button"
                        className="dui-dag-quick-btn"
                        title="添加并行分支"
                        onClick={(e) => {
                          e.stopPropagation()
                          onAddParallelBranch?.(node.id)
                        }}
                      >
                        + 并行
                      </button>
                    )}
                    {canAddChild && (
                      <button
                        type="button"
                        className="dui-dag-quick-btn"
                        title="添加下游节点"
                        onClick={(e) => {
                          e.stopPropagation()
                          onAddChildNode?.(node.id)
                        }}
                      >
                        + 下游
                      </button>
                    )}
                    {canDelete && (
                      <button
                        type="button"
                        className="dui-dag-quick-btn dui-dag-quick-btn-del"
                        title="删除节点"
                        aria-label="删除节点"
                        onClick={(e) => {
                          e.stopPropagation()
                          onDeleteNode?.(node.id)
                        }}
                      >
                        ×
                      </button>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Quiet Zoom / Fit Control Bar */}
      <div
        className="dui-dag-zoom-bar"
        role="toolbar"
        aria-label="Canvas zoom"
        onPointerDown={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="dui-dag-zoom-btn"
          title="缩小"
          aria-label="Zoom out"
          onClick={() => handleZoomByFactor(1 / 1.18, true)}
        >
          −
        </button>
        <button
          type="button"
          className="dui-dag-zoom-btn dui-dag-zoom-val"
          title="重置为 100% 并居中"
          aria-label="Reset zoom to 100%"
          onClick={handleResetZoom100}
        >
          {Math.round(transform.zoom * 100)}%
        </button>
        <button
          type="button"
          className="dui-dag-zoom-btn"
          title="放大"
          aria-label="Zoom in"
          onClick={() => handleZoomByFactor(1.18, true)}
        >
          +
        </button>
        <span className="dui-dag-zoom-sep" aria-hidden="true" />
        <button
          type="button"
          className="dui-dag-zoom-btn dui-dag-zoom-fit"
          title="适应画布并居中（或双击画布空白处）"
          onClick={() => applyFit(true)}
        >
          适应
        </button>
      </div>
    </div>
  )
}
