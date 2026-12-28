/**
 * Dedicated 「关系图谱」 Full-Canvas View (`GraphView.tsx`):
 *   - Clean 44px main topbar (`关系图谱` on left, quiet `AI 助手` toggle on right).
 *   - Calm top filter bar: search/highlight input + tag filter pills + subtle node/edge count.
 *   - Full-height, full-width interactive Obsidian knowledge graph canvas with zoom/reset
 *     controls, hover neighborhood highlighting, and click-to-open note.
 */
import React, { useMemo, useState } from 'react'
import {
  Maximize2,
  Minus,
  PanelLeftOpen,
  Plus,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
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
  const vbX = (CANVAS_W - vbW) / 2
  const vbY = (CANVAS_H - vbH) / 2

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
          {onToggleRight && (
            <button
              type="button"
              className={`sj-ai-toggle-btn ${rightOpen ? 'is-active' : ''}`}
              onClick={onToggleRight}
              title={rightOpen ? '收起 AI 助手' : '打开 AI 助手'}
              aria-label={rightOpen ? '收起 AI 助手' : '打开 AI 助手'}
            >
              <Sparkles size={13.5} strokeWidth={1.75} aria-hidden="true" />
              <span>AI 助手</span>
            </button>
          )}
        </div>
      </header>

      {/* Clean Top Filter Bar (Search/Highlight + Tag Pills) */}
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
          <div className="sj-graph-tag-strip" role="listbox" aria-label="按标签筛选图谱">
            <button
              type="button"
              className={`sj-graph-tag-pill ${graphTag === null ? 'is-active' : ''}`}
              onClick={() => setGraphTag(null)}
            >
              全部
            </button>
            {allTags.slice(0, 10).map(({ tag }) => (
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
            className="sj-full-graph-svg"
            role="img"
            aria-label="Obsidian 笔记双向关系图谱"
          >
            {edges.map((edge) => {
              const a = nodeMap.get(edge.from)
              const b = nodeMap.get(edge.to)
              if (!a || !b) return null
              const isHighlighted = hoveredNodeId
                ? edge.from === hoveredNodeId || edge.to === hoveredNodeId
                : Boolean(focusNodeIds && focusNodeIds.has(edge.from) && focusNodeIds.has(edge.to))
              const isDimmed = Boolean(focusNodeIds && !isHighlighted)
              return (
                <line
                  key={`${edge.from}-${edge.to}`}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  className={`sj-hg-edge ${isHighlighted ? 'is-highlight' : ''} ${isDimmed ? 'is-dim' : ''}`}
                />
              )
            })}

            {nodes.map((node) => {
              const isHovered = node.id === hoveredNodeId
              const isFocused = focusNodeIds ? focusNodeIds.has(node.id) : false
              const isDimmed = Boolean(focusNodeIds && !isFocused)
              const shortLabel = node.title.length > 18 ? `${node.title.slice(0, 17)}…` : node.title
              return (
                <g
                  key={node.id}
                  className={`sj-hg-node-group ${isHovered ? 'is-hovered' : ''} ${isFocused ? 'is-connected' : ''} ${isDimmed ? 'is-dim' : ''}`}
                  onMouseEnter={() => setHoveredNodeId(node.id)}
                  onMouseLeave={() => setHoveredNodeId(null)}
                  onClick={() => onSelectNote(node.id)}
                  style={{ cursor: 'pointer' }}
                >
                  <circle cx={node.x} cy={node.y} r={node.r + 10} fill="transparent" />
                  {(isHovered || isFocused || node.degree > 0) && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isHovered ? node.r + 7 : node.r + 4.5}
                      className="sj-hg-halo"
                    />
                  )}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isHovered ? node.r + 2 : node.r}
                    className={`sj-hg-node ${node.degree > 0 ? 'has-links' : ''}`}
                  />
                  <text
                    x={node.x}
                    y={node.y + node.r + 18}
                    textAnchor="middle"
                    className="sj-hg-label sj-full-graph-label"
                  >
                    {shortLabel}
                  </text>
                </g>
              )
            })}
          </svg>
        )}

        {/* Quiet Floating Hover Status Pill */}
        <div className="sj-graph-status-pill">
          {hoveredNode ? (
            <>
              <span className="sj-graph-status-title">{hoveredNode.title}</span>
              <span className="sj-fact-dot">·</span>
              <span>{hoveredNode.topic || '根目录'}</span>
              <span className="sj-fact-dot">·</span>
              <span className="dui-num">{hoveredNode.degree} 条双向关联</span>
            </>
          ) : searchMatchedIds ? (
            <span className="dui-num">匹配 {searchMatchedIds.size} 个节点，点击节点打开笔记</span>
          ) : (
            <span>悬停高亮双向关联，点击任意节点打开笔记</span>
          )}
        </div>

        {/* Minimal Zoom Controls */}
        <div className="sj-graph-zoom-controls" aria-label="缩放图谱">
          <button
            type="button"
            className="sj-icon-btn"
            onClick={() => setZoom((z) => Math.max(0.65, Number((z - 0.15).toFixed(2))))}
            title="缩小"
            aria-label="缩小图谱"
          >
            <Minus size={14} strokeWidth={1.7} />
          </button>
          <button
            type="button"
            className="sj-icon-btn"
            onClick={() => setZoom(1)}
            title="适应画布"
            aria-label="重置缩放"
          >
            <Maximize2 size={13} strokeWidth={1.7} />
          </button>
          <button
            type="button"
            className="sj-icon-btn"
            onClick={() => setZoom((z) => Math.min(1.9, Number((z + 0.15).toFixed(2))))}
            title="放大"
            aria-label="放大图谱"
          >
            <Plus size={14} strokeWidth={1.7} />
          </button>
        </div>
      </div>
    </div>
  )
}
