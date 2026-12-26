/**
 * Collapsible Bottom-Left Link Map (`MiniLinkGraph.tsx`) docked above the sidebar footer:
 *   - When viewing a note (`activeView === 'note'`): displays the **Local Graph**
 *     (active note centered + direct outgoing/incoming linked neighbors, expanding to
 *     2-hop neighbors when direct links are sparse).
 *   - When on Home (`activeView !== 'note'`): displays a **compact Global Vault Mini-Graph**.
 *   - Clicking any node navigates straight to that note.
 *   - Header provides a smooth collapse toggle chevron + expand button to jump to full graph view.
 */
import React, { useMemo, useState } from 'react'
import { ChevronRightIcon } from '@deepseek-ai/dsh-app-ui'
import type { ActiveCenterView, BacklinkIndex, KnowledgeItem } from '../types'

const LS_MINI_GRAPH_COLLAPSED = 'suiji.miniGraphCollapsed.v1'

export interface MiniLinkGraphProps {
  activeView: ActiveCenterView
  activeNoteId: string | null
  items: KnowledgeItem[]
  backlinks: BacklinkIndex
  onSelectNote: (id: string) => void
  onOpenFullGraph: () => void
}

interface MiniNode {
  id: string
  title: string
  x: number
  y: number
  r: number
  kind: 'center' | 'hop1' | 'hop2' | 'global'
  degree: number
}

interface MiniEdge {
  from: string
  to: string
  secondary?: boolean
}

const SVG_W = 224
const SVG_H = 142
const CX = SVG_W / 2
const CY = SVG_H / 2

function getNeighborIds(id: string, backlinks: BacklinkIndex): string[] {
  const out = backlinks.outgoing.get(id) || []
  const inc = (backlinks.incoming.get(id) || []).map((b) => b.sourceId)
  return Array.from(new Set([...out, ...inc])).filter((n) => n !== id)
}

function computeLocalGraph(
  activeNoteId: string,
  itemsById: Map<string, KnowledgeItem>,
  backlinks: BacklinkIndex,
): { nodes: MiniNode[]; edges: MiniEdge[] } {
  const centerItem = itemsById.get(activeNoteId)
  if (!centerItem) return { nodes: [], edges: [] }

  const hop1Ids = getNeighborIds(activeNoteId, backlinks)
    .filter((id) => itemsById.has(id))
    .slice(0, 10)
  const hop1Set = new Set(hop1Ids)

  // Include up to 6 2-hop neighbors if direct connections are sparse (< 4)
  const hop2Ids: string[] = []
  const hop2Edges: Array<{ from: string; to: string }> = []
  if (hop1Ids.length > 0 && hop1Ids.length < 4) {
    const hop2Seen = new Set<string>([activeNoteId, ...hop1Ids])
    for (const h1 of hop1Ids) {
      const nexts = getNeighborIds(h1, backlinks)
      for (const h2 of nexts) {
        if (hop2Seen.has(h2) || !itemsById.has(h2)) continue
        hop2Seen.add(h2)
        hop2Ids.push(h2)
        hop2Edges.push({ from: h1, to: h2 })
        if (hop2Ids.length >= 6) break
      }
      if (hop2Ids.length >= 6) break
    }
  }

  const nodes: MiniNode[] = [
    {
      id: centerItem.id,
      title: centerItem.title,
      x: CX,
      y: CY,
      r: 6.5,
      kind: 'center',
      degree: hop1Ids.length,
    },
  ]

  const r1X = hop2Ids.length > 0 ? 50 : 66
  const r1Y = hop2Ids.length > 0 ? 34 : 44

  hop1Ids.forEach((id, idx) => {
    const item = itemsById.get(id)!
    const angle = (idx / Math.max(1, hop1Ids.length)) * Math.PI * 2 - Math.PI / 2
    nodes.push({
      id,
      title: item.title,
      x: CX + Math.cos(angle) * r1X,
      y: CY + Math.sin(angle) * r1Y,
      r: 4.5,
      kind: 'hop1',
      degree: getNeighborIds(id, backlinks).length,
    })
  })

  hop2Ids.forEach((id, idx) => {
    const item = itemsById.get(id)!
    const angle = (idx / Math.max(1, hop2Ids.length)) * Math.PI * 2 - Math.PI / 3
    nodes.push({
      id,
      title: item.title,
      x: CX + Math.cos(angle) * 90,
      y: CY + Math.sin(angle) * 56,
      r: 3.4,
      kind: 'hop2',
      degree: getNeighborIds(id, backlinks).length,
    })
  })

  const edges: MiniEdge[] = []
  const edgeSeen = new Set<string>()
  const addEdge = (a: string, b: string, secondary = false) => {
    const k = a < b ? `${a}::${b}` : `${b}::${a}`
    if (edgeSeen.has(k)) return
    edgeSeen.add(k)
    edges.push({ from: a, to: b, secondary })
  }

  for (const h1 of hop1Ids) {
    addEdge(activeNoteId, h1, false)
    // Also connect inter-linked hop1 neighbors
    for (const peer of getNeighborIds(h1, backlinks)) {
      if (hop1Set.has(peer)) addEdge(h1, peer, true)
    }
  }
  for (const e of hop2Edges) {
    addEdge(e.from, e.to, true)
  }

  return { nodes, edges }
}

function computeGlobalMiniGraph(
  items: KnowledgeItem[],
  backlinks: BacklinkIndex,
): { nodes: MiniNode[]; edges: MiniEdge[] } {
  const degreeMap = new Map<string, number>()
  for (const it of items) {
    degreeMap.set(it.id, getNeighborIds(it.id, backlinks).length)
  }

  const picked = [...items]
    .sort((a, b) => (degreeMap.get(b.id) || 0) - (degreeMap.get(a.id) || 0) || b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 16)

  const idSet = new Set(picked.map((i) => i.id))
  const edges: MiniEdge[] = []
  const edgeSeen = new Set<string>()
  for (const it of picked) {
    for (const target of backlinks.outgoing.get(it.id) || []) {
      if (!idSet.has(target) || target === it.id) continue
      const k = it.id < target ? `${it.id}::${target}` : `${target}::${it.id}`
      if (!edgeSeen.has(k)) {
        edgeSeen.add(k)
        edges.push({ from: it.id, to: target })
      }
    }
  }

  const nodes: MiniNode[] = picked.map((it, idx) => {
    const deg = degreeMap.get(it.id) || 0
    const r = Math.min(6, 3.2 + deg * 0.7)
    if (picked.length === 1) {
      return { id: it.id, title: it.title, x: CX, y: CY, r: 5.5, kind: 'global', degree: deg }
    }
    if (picked.length === 2) {
      return { id: it.id, title: it.title, x: idx === 0 ? CX - 42 : CX + 42, y: CY, r: 5, kind: 'global', degree: deg }
    }
    const hasHub = (degreeMap.get(picked[0].id) || 0) > 0
    if (idx === 0 && hasHub) {
      return { id: it.id, title: it.title, x: CX, y: CY, r: 5.8, kind: 'global', degree: deg }
    }
    const pos = hasHub ? idx - 1 : idx
    const total = picked.length - (hasHub ? 1 : 0)
    if (pos < 7) {
      const ringN = Math.min(7, total)
      const angle = (pos / Math.max(1, ringN)) * Math.PI * 2 - Math.PI / 2
      return {
        id: it.id,
        title: it.title,
        x: CX + Math.cos(angle) * 52,
        y: CY + Math.sin(angle) * 35,
        r,
        kind: 'global',
        degree: deg,
      }
    }
    const outerPos = pos - 7
    const outerN = Math.max(1, total - 7)
    const angle = (outerPos / outerN) * Math.PI * 2 - Math.PI / 4
    return {
      id: it.id,
      title: it.title,
      x: CX + Math.cos(angle) * 86,
      y: CY + Math.sin(angle) * 55,
      r: Math.max(3, r - 0.5),
      kind: 'global',
      degree: deg,
    }
  })

  return { nodes, edges }
}

export function MiniLinkGraph({
  activeView,
  activeNoteId,
  items,
  backlinks,
  onSelectNote,
  onOpenFullGraph,
}: MiniLinkGraphProps) {
  const [collapsed, setCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(LS_MINI_GRAPH_COLLAPSED) === '1'
    } catch {
      return false
    }
  })
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const toggleCollapsed = () => {
    setCollapsed((prev) => {
      const next = !prev
      try {
        localStorage.setItem(LS_MINI_GRAPH_COLLAPSED, next ? '1' : '0')
      } catch {
        // ignore
      }
      return next
    })
  }

  const isLocalMode = activeView === 'note' && Boolean(activeNoteId)

  const itemsById = useMemo(() => {
    const map = new Map<string, KnowledgeItem>()
    for (const it of items) map.set(it.id, it)
    return map
  }, [items])

  const { nodes, edges } = useMemo(() => {
    if (isLocalMode && activeNoteId) {
      return computeLocalGraph(activeNoteId, itemsById, backlinks)
    }
    return computeGlobalMiniGraph(items, backlinks)
  }, [isLocalMode, activeNoteId, itemsById, items, backlinks])

  const nodeMap = useMemo(() => {
    const m = new Map<string, MiniNode>()
    for (const n of nodes) m.set(n.id, n)
    return m
  }, [nodes])

  const hoveredNode = hoveredId ? nodeMap.get(hoveredId) || null : null

  return (
    <section className="sj-mini-graph" aria-label="链接地图">
      <div className="sj-mini-graph-head">
        <button
          type="button"
          className="sj-mini-graph-toggle"
          aria-expanded={!collapsed}
          onClick={toggleCollapsed}
        >
          <span className={`sj-folder-caret ${!collapsed ? 'is-open' : ''}`} aria-hidden="true">
            <ChevronRightIcon size={11} />
          </span>
          <span className="sj-mini-graph-title">链接地图</span>
          <span className="sj-mini-graph-mode">{isLocalMode ? '局部' : '全局'}</span>
          <span className="sj-mini-graph-count dui-num">{nodes.length}</span>
        </button>
        <button
          type="button"
          className="sj-mini-graph-expand"
          onClick={onOpenFullGraph}
          title="展开完整关系图谱"
          aria-label="展开完整关系图谱"
        >
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9.5 2.5h4v4" />
            <path d="M13.5 2.5L8.8 7.2" />
            <path d="M6.5 13.5h-4v-4" />
            <path d="M2.5 13.5l4.7-4.7" />
          </svg>
        </button>
      </div>

      <div className={`sj-mini-graph-collapse ${collapsed ? 'is-collapsed' : ''}`}>
        <div className="sj-mini-graph-body">
          {nodes.length === 0 ? (
            <div className="sj-mini-graph-empty">暂无笔记节点</div>
          ) : (
            <>
              <svg
                viewBox={`0 0 ${SVG_W} ${SVG_H}`}
                className="sj-mini-graph-svg"
                role="img"
                aria-label={isLocalMode ? '当前笔记局部链接图' : '知识库全局链接图'}
              >
                {edges.map((e) => {
                  const a = nodeMap.get(e.from)
                  const b = nodeMap.get(e.to)
                  if (!a || !b) return null
                  const hi = hoveredId === e.from || hoveredId === e.to
                  return (
                    <line
                      key={`${e.from}-${e.to}`}
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      className={`sj-mg-edge ${e.secondary ? 'is-secondary' : ''} ${hi ? 'is-highlight' : ''}`}
                    />
                  )
                })}

                {nodes.map((n) => {
                  const isHovered = n.id === hoveredId
                  const isCenter = n.kind === 'center'
                  const showLabel = isCenter || isHovered || (isLocalMode && nodes.length <= 6 && n.kind === 'hop1')
                  const shortTitle = n.title.length > 10 ? n.title.slice(0, 9) + '…' : n.title
                  return (
                    <g
                      key={n.id}
                      className={`sj-mg-node-g ${isCenter ? 'is-center' : ''} ${n.kind === 'hop2' ? 'is-hop2' : ''} ${isHovered ? 'is-hovered' : ''}`}
                      onMouseEnter={() => setHoveredId(n.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onClick={() => onSelectNote(n.id)}
                      style={{ cursor: 'pointer' }}
                    >
                      <circle cx={n.x} cy={n.y} r={n.r + 5} fill="transparent" />
                      {isCenter && <circle cx={n.x} cy={n.y} r={n.r + 3} className="sj-mg-center-ring" />}
                      <circle
                        cx={n.x}
                        cy={n.y}
                        r={isHovered ? n.r + 1.2 : n.r}
                        className={`sj-mg-node ${n.degree > 0 ? 'has-links' : ''}`}
                      />
                      {showLabel && (
                        <text
                          x={n.x}
                          y={n.y + n.r + 11}
                          textAnchor="middle"
                          className="sj-mg-label"
                        >
                          {shortTitle}
                        </text>
                      )}
                    </g>
                  )
                })}
              </svg>

              <div className="sj-mini-graph-caption">
                {hoveredNode ? (
                  <span className="sj-mg-cap-text">
                    {hoveredNode.title}
                    <span className="dui-num"> · {hoveredNode.degree} 关联</span>
                  </span>
                ) : isLocalMode && nodes.length === 1 ? (
                  <span className="sj-mg-cap-text">输入 [[ 建立当前笔记的双链关系</span>
                ) : (
                  <span className="sj-mg-cap-text dui-num">
                    {nodes.length} 节点 · {edges.length} 链接
                  </span>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
