/**
 * Dedicated 「关系图谱」 Full-Canvas View (`GraphView.tsx`):
 *   - Clean 44px main topbar (`关系图谱` on left, quiet `AI 助手` toggle on right).
 *   - Calm top filter bar: search/highlight input + tag filter pills + subtle node/edge count.
 *   - Full-height, full-width interactive Obsidian knowledge graph canvas with zoom/reset
 *     controls, hover neighborhood highlighting, and click-to-open note.
 */
import React, { useMemo, useRef, useState } from 'react'
import {
  Maximize2,
  Minus,
  PanelLeftOpen,
  Plus,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import { UiButton } from 'dsh-app-center-ui'
import type { BacklinkIndex, KnowledgeItem } from '../types'

export interface GraphViewProps {
  items: KnowledgeItem[]
  allTags: Array<{ tag: string; count: number }>
  backlinks: BacklinkIndex
  leftOpen?: boolean
  rightOpen?: boolean
  onToggleLeft?: () => void
  onToggleRight?: () => void
  onSelectNote: (id: string) => void
}

interface GraphNode {
  id: string
  title: string
  topic: string
  tags: string[]
  degree: number
  x: number
  y: number
  r: number
}

interface GraphEdge {
  from: string
  to: string
}

const CANVAS_W = 1040
const CANVAS_H = 640

function computeFullGraphLayout(
  items: KnowledgeItem[],
  backlinks: BacklinkIndex,
  filterTag: string | null,
): { nodes: GraphNode[]; edges: GraphEdge[] } {
  const visibleItems = (
    filterTag ? items.filter((it) => it.tags.includes(filterTag)) : items
  ).slice(0, 96)

  const idSet = new Set(visibleItems.map((i) => i.id))
  const edges: GraphEdge[] = []
  const edgeSeen = new Set<string>()
  const degreeMap = new Map<string, number>()

  for (const it of visibleItems) {
    degreeMap.set(it.id, 0)
  }

  for (const it of visibleItems) {
    const outs = backlinks.outgoing.get(it.id) || []
    for (const targetId of outs) {
      if (!idSet.has(targetId) || targetId === it.id) continue
      const key = it.id < targetId ? `${it.id}::${targetId}` : `${targetId}::${it.id}`
      if (!edgeSeen.has(key)) {
        edgeSeen.add(key)
        edges.push({ from: it.id, to: targetId })
        degreeMap.set(it.id, (degreeMap.get(it.id) || 0) + 1)
        degreeMap.set(targetId, (degreeMap.get(targetId) || 0) + 1)
      }
    }
  }

  const sorted = [...visibleItems].sort(
    (a, b) =>
      (degreeMap.get(b.id) || 0) - (degreeMap.get(a.id) || 0) ||
      a.title.localeCompare(b.title, 'zh-CN'),
  )

  const cx = CANVAS_W / 2
  const cy = CANVAS_H / 2
  const count = sorted.length

  const nodes: GraphNode[] = sorted.map((it, idx) => {
    const deg = degreeMap.get(it.id) || 0
    const r = Math.min(13, 6.5 + deg * 1.35)

    if (count === 1) {
      return { id: it.id, title: it.title, topic: it.topic, tags: it.tags, degree: deg, x: cx, y: cy, r: 10.5 }
    }
    if (count === 2) {
      return {
        id: it.id,
        title: it.title,
        topic: it.topic,
        tags: it.tags,
        degree: deg,
        x: idx === 0 ? cx - 170 : cx + 170,
        y: cy,
        r: Math.max(8.5, r),
      }
    }
    if (count === 3) {
      const pts = [
        { x: cx, y: cy - 110 },
        { x: cx - 190, y: cy + 95 },
        { x: cx + 190, y: cy + 95 },
      ]
      const pt = pts[idx]
      return { id: it.id, title: it.title, topic: it.topic, tags: it.tags, degree: deg, x: pt.x, y: pt.y, r: Math.max(8, r) }
    }

    const hasHub = (degreeMap.get(sorted[0].id) || 0) > 0
    if (idx === 0 && hasHub) {
      return { id: it.id, title: it.title, topic: it.topic, tags: it.tags, degree: deg, x: cx, y: cy, r: Math.max(9.5, r) }
    }

    const pos = hasHub ? idx - 1 : idx
    const restCount = count - (hasHub ? 1 : 0)

    let x = cx
    let y = cy
    if (pos < 8) {
      const ringCount = Math.min(8, restCount)
      const angle = (pos / Math.max(1, ringCount)) * Math.PI * 2 - Math.PI / 2
      x = cx + Math.cos(angle) * 215
      y = cy + Math.sin(angle) * 145
    } else if (pos < 24) {
      const ringIdx = pos - 8
      const ringCount = Math.min(16, restCount - 8)
      const angle = (ringIdx / Math.max(1, ringCount)) * Math.PI * 2 - Math.PI / 3
      x = cx + Math.cos(angle) * 355
      y = cy + Math.sin(angle) * 225
    } else {
      const ringIdx = pos - 24
      const ringCount = Math.max(1, restCount - 24)
      const angle = (ringIdx / ringCount) * Math.PI * 2
      x = cx + Math.cos(angle) * 455
      y = cy + Math.sin(angle) * 272
    }

    return { id: it.id, title: it.title, topic: it.topic, tags: it.tags, degree: deg, x, y, r }
  })

  // Light deterministic relaxation iterations to reduce label collisions and pull linked nodes slightly closer
  if (nodes.length >= 4 && edges.length > 0) {
    const map = new Map(nodes.map((n) => [n.id, n]))
    for (let iter = 0; iter < 18; iter++) {
      for (const e of edges) {
        const a = map.get(e.from)
        const b = map.get(e.to)
        if (!a || !b) continue
        const dx = b.x - a.x
        const dy = b.y - a.y
        const dist = Math.hypot(dx, dy) || 1
        const ideal = 175
        if (dist > ideal) {
          const pull = ((dist - ideal) / dist) * 0.035
          if (a.id !== nodes[0].id) {
            a.x += dx * pull
            a.y += dy * pull
          }
          if (b.id !== nodes[0].id) {
            b.x -= dx * pull
            b.y -= dy * pull
          }
        }
      }
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i]
          const b = nodes[j]
          const dx = b.x - a.x
          const dy = b.y - a.y
          const dist = Math.hypot(dx, dy) || 1
          const minDist = 112
          if (dist < minDist) {
            const push = ((minDist - dist) / dist) * 0.35
            a.x -= dx * push
            a.y -= dy * push
            b.x += dx * push
            b.y += dy * push
          }
        }
      }
      for (const n of nodes) {
        n.x = Math.max(76, Math.min(CANVAS_W - 76, n.x))
        n.y = Math.max(54, Math.min(CANVAS_H - 64, n.y))
      }
    }
  }

  return { nodes, edges }
}

export function GraphView({
  items,
  allTags,
  backlinks,
  leftOpen = true,
  rightOpen = false,
  onToggleLeft,
  onToggleRight,
  onSelectNote,
}: GraphViewProps) {
  const [graphTag, setGraphTag] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null)
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 })
  const [isPanning, setIsPanning] = useState(false)
  const panStartRef = useRef<{ clientX: number; clientY: number; panX: number; panY: number } | null>(null)
  const didDragRef = useRef(false)

  const { nodes, edges } = useMemo(
    () => computeFullGraphLayout(items, backlinks, graphTag),
    [items, backlinks, graphTag],
  )

  const nodeMap = useMemo(() => {
    const m = new Map<string, GraphNode>()
    for (const n of nodes) m.set(n.id, n)
    return m
  }, [nodes])

  const normalizedSearch = searchQuery.trim().toLowerCase()

  const searchMatchedIds = useMemo(() => {
    if (!normalizedSearch) return null
    const matched = new Set<string>()
    for (const n of nodes) {
      if (
        n.title.toLowerCase().includes(normalizedSearch) ||
        n.topic.toLowerCase().includes(normalizedSearch) ||
        n.tags.some((t) => t.toLowerCase().includes(normalizedSearch))
      ) {
        matched.add(n.id)
      }
    }
    return matched
  }, [nodes, normalizedSearch])

  const focusNodeIds = useMemo(() => {
    if (hoveredNodeId) {
      const set = new Set<string>([hoveredNodeId])
      for (const e of edges) {
        if (e.from === hoveredNodeId) set.add(e.to)
        if (e.to === hoveredNodeId) set.add(e.from)
      }
      return set
    }
    return searchMatchedIds
  }, [hoveredNodeId, edges, searchMatchedIds])

  const hoveredNode = hoveredNodeId ? nodeMap.get(hoveredNodeId) || null : null

  const vbW = CANVAS_W / zoom
  const vbH = CANVAS_H / zoom
  const vbX = (CANVAS_W - vbW) / 2 - pan.x
  const vbY = (CANVAS_H - vbH) / 2 - pan.y

  const handleCanvasPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.button !== 0 && e.button !== 1) return
    if ((e.target as Element | null)?.closest('.sj-hg-node-group')) return
    e.currentTarget.setPointerCapture(e.pointerId)
    panStartRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      panX: pan.x,
      panY: pan.y,
    }
    didDragRef.current = false
    setIsPanning(true)
  }

  const handleCanvasPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const start = panStartRef.current
    if (!start) return
    const rect = e.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const dxPx = e.clientX - start.clientX
    const dyPx = e.clientY - start.clientY
    if (Math.hypot(dxPx, dyPx) > 3) didDragRef.current = true
    const scaleX = vbW / rect.width
    const scaleY = vbH / rect.height
    setPan({
      x: start.panX + dxPx * scaleX,
      y: start.panY + dyPx * scaleY,
    })
  }

  const handleCanvasPointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    if (panStartRef.current) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId)
      } catch {
        // ignore
      }
      panStartRef.current = null
      setIsPanning(false)
    }
  }

  const handleCanvasWheel = (e: React.WheelEvent<SVGSVGElement>) => {
    if (e.ctrlKey || e.metaKey || Math.abs(e.deltaY) > 0) {
      e.preventDefault()
      const factor = e.deltaY < 0 ? 1.09 : 0.92
      setZoom((z) => Math.max(0.55, Math.min(2.2, Number((z * factor).toFixed(3)))))
    }
  }

  const handleResetView = () => {
    setZoom(1)
    setPan({ x: 0, y: 0 })
  }

  return (
    <div className="sj-center-inner sj-graph-page">
      {/* Clean 44px Unified Main Topbar */}
      <header className="sj-ctx-bar sj-home-topbar">
        <div className="sj-ctx-left">
          {!leftOpen && onToggleLeft && (
            <button
              type="button"
              className="sj-icon-btn sj-pane-toggle-embedded"
              onClick={onToggleLeft}
              title="展开目录栏"
              aria-label="展开目录栏"
            >
              <PanelLeftOpen size={15} strokeWidth={1.7} />
            </button>
          )}
          <span className="sj-topbar-page-title">关系图谱</span>
        </div>

        <div className="sj-ctx-right">
          {!rightOpen && onToggleRight && (
            <UiButton
              variant="ghost"
              size="xs"
              icon={<Sparkles size={13.5} strokeWidth={1.75} aria-hidden="true" />}
              onClick={onToggleRight}
              title="打开 AI 助手"
              aria-label="打开 AI 助手"
            >
              AI 助手
            </UiButton>
          )}
        </div>
      </header>

      {/* Single-Row Filter Bar (Search + Non-Wrapping Tag Strip + Note/Link Count) */}
      <div className="sj-graph-filter-bar">
        <div className="sj-graph-search-shell">
          <Search size={13} strokeWidth={1.7} className="sj-search-icon" aria-hidden="true" />
          <input
            type="text"
            className="sj-search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索高亮节点…"
            aria-label="搜索高亮图谱节点"
          />
          {searchQuery && (
            <button
              type="button"
              className="sj-clear-mini"
              onClick={() => setSearchQuery('')}
              aria-label="清空搜索"
            >
              <X size={12} strokeWidth={1.75} />
            </button>
          )}
        </div>

        {allTags.length > 0 && (
          <div className="sj-graph-tag-strip dui-scroll-hidden" role="listbox" aria-label="按标签筛选图谱">
            <button
              type="button"
              className={`sj-graph-tag-pill ${graphTag === null ? 'is-active' : ''}`}
              onClick={() => setGraphTag(null)}
            >
              全部
            </button>
            {allTags.slice(0, 12).map(({ tag }) => (
              <button
                key={tag}
                type="button"
                className={`sj-graph-tag-pill ${graphTag === tag ? 'is-active' : ''}`}
                onClick={() => setGraphTag(graphTag === tag ? null : tag)}
              >
                #{tag}
              </button>
            ))}
          </div>
        )}

        <div className="sj-graph-count dui-num">
          {new Intl.NumberFormat('zh-CN').format(nodes.length)} 篇笔记 ·{' '}
          {new Intl.NumberFormat('zh-CN').format(edges.length)} 条关联
        </div>
      </div>

      {/* Full-Height Interactive Graph Canvas */}
      <div className="sj-graph-canvas-wrap">
        {nodes.length === 0 ? (
          <div className="sj-home-graph-empty">
            {graphTag ? `标签 #${graphTag} 下暂无笔记节点` : '暂无笔记，新建笔记并使用 [[双链]] 建立关联'}
          </div>
        ) : (
          <svg
            viewBox={`${vbX} ${vbY} ${vbW} ${vbH}`}
            preserveAspectRatio="xMidYMid meet"
            className={`sj-full-graph-svg${isPanning ? ' is-panning' : ''}`}
            role="img"
            aria-label="Obsidian 笔记双向关系图谱"
            onPointerDown={handleCanvasPointerDown}
            onPointerMove={handleCanvasPointerMove}
            onPointerUp={handleCanvasPointerUp}
            onPointerCancel={handleCanvasPointerUp}
            onWheel={handleCanvasWheel}
            onDoubleClick={handleResetView}
          >
            <g className="sj-hg-edges">
              {edges.map((edge, idx) => {
                const a = nodeMap.get(edge.from)
                const b = nodeMap.get(edge.to)
                if (!a || !b) return null
                const isHighlighted = hoveredNodeId
                  ? edge.from === hoveredNodeId || edge.to === hoveredNodeId
                  : Boolean(focusNodeIds && focusNodeIds.has(edge.from) && focusNodeIds.has(edge.to))
                const isDimmed = Boolean(focusNodeIds && !isHighlighted)
                const mx = (a.x + b.x) / 2
                const my = (a.y + b.y) / 2
                const dx = b.x - a.x
                const dy = b.y - a.y
                const dist = Math.hypot(dx, dy) || 1
                const bend = Math.min(22, dist * 0.08) * (idx % 2 === 0 ? 1 : -1)
                const cx = mx - (dy / dist) * bend
                const cy = my + (dx / dist) * bend
                const d = `M ${a.x} ${a.y} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x} ${b.y}`
                return (
                  <path
                    key={`${edge.from}-${edge.to}`}
                    d={d}
                    fill="none"
                    className={`sj-hg-edge ${isHighlighted ? 'is-highlight' : ''} ${isDimmed ? 'is-dim' : ''}`}
                  />
                )
              })}
            </g>

            <g className="sj-hg-nodes">
              {nodes.map((node) => {
                const isHovered = node.id === hoveredNodeId
                const isFocused = focusNodeIds ? focusNodeIds.has(node.id) : false
                const isDimmed = Boolean(focusNodeIds && !isFocused)
                const shortLabel = node.title.length > 18 ? `${node.title.slice(0, 17)}…` : node.title
                const nodeR = isHovered ? node.r + 2.2 : node.r + 0.8
                const labelWidth = Math.max(48, Math.min(184, shortLabel.length * 10.2 + 16))
                const labelY = node.y + nodeR + 18
                return (
                  <g
                    key={node.id}
                    className={`sj-hg-node-group ${isHovered ? 'is-hovered' : ''} ${isFocused ? 'is-connected' : ''} ${isDimmed ? 'is-dim' : ''}`}
                    onMouseEnter={() => setHoveredNodeId(node.id)}
                    onMouseLeave={() => setHoveredNodeId(null)}
                    onClick={() => {
                      if (!didDragRef.current) onSelectNote(node.id)
                    }}
                    style={{ cursor: 'pointer' }}
                  >
                    <circle cx={node.x} cy={node.y} r={node.r + 14} fill="transparent" />
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isHovered ? nodeR + 9 : isFocused ? nodeR + 6.5 : nodeR + 5}
                      className={`sj-hg-halo ${isHovered || isFocused || node.degree > 0 ? 'is-visible' : ''}`}
                    />
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={nodeR}
                      className={`sj-hg-node ${node.degree > 0 ? 'has-links' : ''}`}
                    />
                    <rect
                      x={node.x - labelWidth / 2}
                      y={labelY - 13}
                      width={labelWidth}
                      height={20}
                      rx={10}
                      className="sj-hg-label-pill"
                    />
                    <text
                      x={node.x}
                      y={labelY}
                      textAnchor="middle"
                      dominantBaseline="central"
                      className="sj-hg-label sj-full-graph-label"
                    >
                      {shortLabel}
                    </text>
                  </g>
                )
              })}
            </g>
          </svg>
        )}

        {/* Show compact floating status pill ONLY when hovering a node or filtering by search */}
        {(hoveredNode || searchMatchedIds) && (
          <div className="sj-graph-status-pill" role="status">
            {hoveredNode ? (
              <>
                <span className="sj-graph-status-title">{hoveredNode.title}</span>
                <span className="sj-fact-dot">·</span>
                <span>{hoveredNode.topic || '根目录'}</span>
                <span className="sj-fact-dot">·</span>
                <span className="dui-num">{hoveredNode.degree} 条关联</span>
              </>
            ) : (
              <span className="dui-num">匹配 {searchMatchedIds!.size} 个节点</span>
            )}
          </div>
        )}

        {/* Sleek Floating Bottom Zoom Controls (- / 适应 / +) */}
        <div className="sj-graph-zoom-controls" aria-label="缩放图谱">
          <button
            type="button"
            className="sj-graph-ctrl-btn"
            onClick={() => setZoom((z) => Math.max(0.55, Number((z - 0.15).toFixed(2))))}
            title="缩小"
            aria-label="缩小图谱"
          >
            <Minus size={13.5} strokeWidth={1.75} />
          </button>
          <button
            type="button"
            className="sj-graph-ctrl-fit"
            onClick={handleResetView}
            title="适应画布（或双击空白处重置）"
            aria-label="适应画布"
          >
            <Maximize2 size={12} strokeWidth={1.7} aria-hidden="true" />
            <span>适应</span>
          </button>
          <button
            type="button"
            className="sj-graph-ctrl-btn"
            onClick={() => setZoom((z) => Math.min(2.2, Number((z + 0.15).toFixed(2))))}
            title="放大"
            aria-label="放大图谱"
          >
            <Plus size={13.5} strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </div>
  )
}
