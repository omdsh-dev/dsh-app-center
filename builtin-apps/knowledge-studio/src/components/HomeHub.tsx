/**
 * 「主页」Hub (`HomeHub.tsx`) — All-in-One Unified Input + Interactive Obsidian Knowledge Graph:
 *   1. Hero Unified Input & Drop Card (concentric double-tray):
 *      type a thought/note, paste URL, voice input (Helper zero-TCC mic), pick files, OR drop ANY file!
 *   2. Spacious Interactive Obsidian Relation Graph:
 *      clean radial-force layout of vault notes, hover highlights connected neighbors,
 *      quiet #tag filter strip in graph header, click any node to open that note!
 *   3. Compact Recent Notes strip below for instant 1-click access.
 */
import React, { useMemo, useState } from 'react'
import { ArrowUpIcon, PlusIcon, VoiceButton } from '@deepseek-ai/dsh-app-ui'
import type { BacklinkIndex, KnowledgeItem, VaultDescriptor } from '../types'

export interface HomeHubProps {
  activeVault: VaultDescriptor
  items: KnowledgeItem[]
  folders: string[]
  allTags: Array<{ tag: string; count: number }>
  backlinks: BacklinkIndex
  ingestingCount: number
  onSubmitInput: (rawText: string) => void
  onPickFiles: () => void
  onDropFiles: (files: File[]) => void
  onSelectNote: (id: string) => void
  onOpenObsidianFolder: () => void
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

function computeGraphLayout(
  items: KnowledgeItem[],
  backlinks: BacklinkIndex,
  filterTag: string | null,
): { nodes: GraphNode[]; edges: GraphEdge[] } {
  const visibleItems = (
    filterTag ? items.filter((it) => it.tags.includes(filterTag)) : items
  ).slice(0, 48)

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

  // Deterministic concentric radial layout ordered by connectivity (hubs near center)
  const sorted = [...visibleItems].sort(
    (a, b) => (degreeMap.get(b.id) || 0) - (degreeMap.get(a.id) || 0) || a.title.localeCompare(b.title, 'zh-CN'),
  )

  const W = 720
  const H = 310
  const cx = W / 2
  const cy = H / 2

  const nodes: GraphNode[] = sorted.map((it, idx) => {
    const deg = degreeMap.get(it.id) || 0
    const r = Math.min(11, 5.5 + deg * 1.1)

    if (sorted.length === 1) {
      return { id: it.id, title: it.title, topic: it.topic, tags: it.tags, degree: deg, x: cx, y: cy, r: 9 }
    }
    if (sorted.length === 2) {
      return {
        id: it.id,
        title: it.title,
        topic: it.topic,
        tags: it.tags,
        degree: deg,
        x: idx === 0 ? cx - 92 : cx + 92,
        y: cy,
        r: Math.max(7.5, r),
      }
    }

    if (sorted.length === 3) {
      const triPositions = [
        { x: cx, y: cy - 52 },
        { x: cx - 172, y: cy + 56 },
        { x: cx + 172, y: cy + 56 },
      ]
      const pt = triPositions[idx]
      return { id: it.id, title: it.title, topic: it.topic, tags: it.tags, degree: deg, x: pt.x, y: pt.y, r: Math.max(7, r) }
    }

    // Ring placement: ring 0 = 1 center hub (if connected), ring 1 = up to 8, ring 2 = up to 14, ring 3 = rest
    let x = cx
    let y = cy
    const hasHub = (degreeMap.get(sorted[0].id) || 0) > 0
    if (idx === 0 && hasHub) {
      x = cx
      y = cy
    } else {
      const pos = hasHub ? idx - 1 : idx
      if (pos < 8) {
        const ringCount = Math.min(8, sorted.length - (hasHub ? 1 : 0))
        const startAngle = ringCount === 2 ? 0 : ringCount === 3 ? -Math.PI / 6 : -Math.PI / 2
        const angle = (pos / Math.max(1, ringCount)) * Math.PI * 2 + startAngle
        x = cx + Math.cos(angle) * 162
        y = cy + Math.sin(angle) * 88
      } else if (pos < 22) {
        const ringIdx = pos - 8
        const ringCount = Math.min(14, sorted.length - (hasHub ? 9 : 8))
        const angle = (ringIdx / Math.max(1, ringCount)) * Math.PI * 2 - Math.PI / 3
        x = cx + Math.cos(angle) * 252
        y = cy + Math.sin(angle) * 116
      } else {
        const ringIdx = pos - 22
        const ringCount = Math.max(1, sorted.length - (hasHub ? 23 : 22))
        const angle = (ringIdx / ringCount) * Math.PI * 2
        x = cx + Math.cos(angle) * 310
        y = cy + Math.sin(angle) * 130
      }
    }

    return { id: it.id, title: it.title, topic: it.topic, tags: it.tags, degree: deg, x, y, r }
  })

  return { nodes, edges }
}

export function HomeHub({
  activeVault,
  items,
  folders,
  allTags,
  backlinks,
  ingestingCount,
  onSubmitInput,
  onPickFiles,
  onDropFiles,
  onSelectNote,
  onOpenObsidianFolder,
}: HomeHubProps) {
  const [inputVal, setInputVal] = useState('')
  const [cardDragOver, setCardDragOver] = useState(false)
  const [graphTag, setGraphTag] = useState<string | null>(null)
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null)

  const { nodes, edges } = useMemo(
    () => computeGraphLayout(items, backlinks, graphTag),
    [items, backlinks, graphTag],
  )

  const nodeMap = useMemo(() => {
    const m = new Map<string, GraphNode>()
    for (const n of nodes) m.set(n.id, n)
    return m
  }, [nodes])

  const connectedToHovered = useMemo(() => {
    if (!hoveredNodeId) return null
    const set = new Set<string>([hoveredNodeId])
    for (const e of edges) {
      if (e.from === hoveredNodeId) set.add(e.to)
      if (e.to === hoveredNodeId) set.add(e.from)
    }
    return set
  }, [hoveredNodeId, edges])

  const hoveredNode = hoveredNodeId ? nodeMap.get(hoveredNodeId) || null : null
  const recentItems = useMemo(() => items.slice(0, 6), [items])

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault()
    const trimmed = inputVal.trim()
    if (!trimmed) return
    setInputVal('')
    onSubmitInput(trimmed)
  }

  return (
    <div className="sj-home-scroll">
      <div className="sj-home-inner">
        {/* Top quiet greeting & vault info */}
        <header className="sj-home-header">
          <div>
            <h1 className="sj-home-title">随记</h1>
            <p className="sj-home-sub">
              <span>{activeVault.name}</span>
              <span className="sj-fact-dot">·</span>
              <span className="dui-num">{items.length} 篇笔记</span>
              <span className="sj-fact-dot">·</span>
              <span className="dui-num">{edges.length} 条双向链接</span>
              {folders.length > 0 && (
                <>
                  <span className="sj-fact-dot">·</span>
                  <span className="dui-num">{folders.length} 个目录</span>
                </>
              )}
            </p>
          </div>
          <button type="button" className="sj-ghost-btn" onClick={onOpenObsidianFolder}>
            打开 Obsidian 工作区…
          </button>
        </header>

        {/* 1. Hero Unified Input & Drop Card (Concentric Double-Tray) */}
        <section
          className={`sj-hero-tray ${cardDragOver ? 'is-drag-over' : ''}`}
          aria-label="统一知识投递与记录"
          onDragOver={(e) => {
            if (e.dataTransfer.types.includes('Files')) {
              e.preventDefault()
              setCardDragOver(true)
            }
          }}
          onDragLeave={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setCardDragOver(false)
            }
          }}
          onDrop={(e) => {
            const files = Array.from(e.dataTransfer.files || [])
            if (files.length > 0) {
              e.preventDefault()
              e.stopPropagation()
              setCardDragOver(false)
              onDropFiles(files)
            }
          }}
        >
          <form className="sj-hero-card" onSubmit={handleSubmit}>
            <textarea
              className="sj-hero-textarea"
              rows={3}
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  handleSubmit()
                }
              }}
              placeholder={
                cardDragOver
                  ? '松开文件，立即转写为 Obsidian 双链笔记…'
                  : '记录想法、粘贴网页链接、输入调研主题，或直接拖入任意文件（PDF / Word / Excel / 音视频 / 压缩包）…'
              }
            />
            <div className="sj-hero-bar">
              <div className="sj-hero-bar-left">
                <button type="button" className="sj-ghost-btn" onClick={onPickFiles}>
                  <PlusIcon size={13} />
                  <span>导入文件</span>
                </button>
                <VoiceButton
                  compact
                  mode="hybrid"
                  locale="zh"
                  onTranscript={(text) => {
                    const t = text.trim()
                    if (t) setInputVal((prev) => (prev.trim() ? `${prev.trim()} ${t}` : t))
                  }}
                />
                {ingestingCount > 0 && (
                  <span className="sj-hero-ingesting">
                    <span className="sj-spinner" />
                    正在解析 {ingestingCount} 项…
                  </span>
                )}
              </div>
              <button
                type="submit"
                className="sj-hero-submit"
                disabled={!inputVal.trim()}
                title="回车转写入库"
                aria-label="转写入库"
              >
                <ArrowUpIcon size={14} />
              </button>
            </div>
          </form>
        </section>

        {/* 2. Spacious Interactive Obsidian Knowledge Graph */}
        <section className="sj-home-graph-section" aria-label="知识库关系图谱">
          <div className="sj-home-graph-head">
            <div className="sj-home-graph-title-row">
              <span className="sj-section-label">关系图谱</span>
              {hoveredNode ? (
                <span className="sj-graph-hover-info">
                  {hoveredNode.title}
                  {hoveredNode.topic ? ` · ${hoveredNode.topic}` : ''}
                  <span className="dui-num"> · {hoveredNode.degree} 关联</span>
                </span>
              ) : (
                <span className="sj-graph-hover-info">点击节点打开笔记，悬停高亮双向关联</span>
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
                {allTags.slice(0, 8).map(({ tag }) => (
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
          </div>

          <div className="sj-home-graph-stage">
            {nodes.length === 0 ? (
              <div className="sj-home-graph-empty">暂无匹配节点</div>
            ) : (
              <svg viewBox="0 0 720 310" className="sj-home-graph-svg" role="img" aria-label="Obsidian 笔记双向关系图谱">
                {edges.map((edge) => {
                  const a = nodeMap.get(edge.from)
                  const b = nodeMap.get(edge.to)
                  if (!a || !b) return null
                  const isHighlighted =
                    connectedToHovered &&
                    (edge.from === hoveredNodeId || edge.to === hoveredNodeId)
                  const isDimmed = Boolean(connectedToHovered && !isHighlighted)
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
                  const isConnected = connectedToHovered ? connectedToHovered.has(node.id) : false
                  const isDimmed = Boolean(connectedToHovered && !isConnected)
                  const shortLabel = node.title.length > 16 ? node.title.slice(0, 15) + '…' : node.title
                  return (
                    <g
                      key={node.id}
                      className={`sj-hg-node-group ${isHovered ? 'is-hovered' : ''} ${isConnected ? 'is-connected' : ''} ${isDimmed ? 'is-dim' : ''}`}
                      onMouseEnter={() => setHoveredNodeId(node.id)}
                      onMouseLeave={() => setHoveredNodeId(null)}
                      onClick={() => onSelectNote(node.id)}
                      style={{ cursor: 'pointer' }}
                    >
                      <circle cx={node.x} cy={node.y} r={node.r + 6} fill="transparent" />
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isHovered ? node.r + 2 : node.r}
                        className={`sj-hg-node ${node.degree > 0 ? 'has-links' : ''}`}
                      />
                      <text x={node.x} y={node.y + node.r + 15} textAnchor="middle" className="sj-hg-label">
                        {shortLabel}
                      </text>
                    </g>
                  )
                })}
              </svg>
            )}
          </div>
        </section>

        {/* 3. Compact Recent Notes Strip */}
        {recentItems.length > 0 && (
          <section className="sj-home-recent" aria-label="最近更新的笔记">
            <div className="sj-section-label">最近笔记</div>
            <div className="sj-recent-grid">
              {recentItems.map((it) => (
                <button
                  key={it.id}
                  type="button"
                  className="sj-recent-card"
                  onClick={() => onSelectNote(it.id)}
                >
                  <div className="sj-recent-card-title">{it.title}</div>
                  <div className="sj-recent-card-excerpt">{it.excerpt || it.summary || '点击打开编辑…'}</div>
                  <div className="sj-recent-card-meta dui-num">
                    <span>{it.topic || '根目录'}</span>
                    <span>·</span>
                    <span>{new Intl.NumberFormat('zh-CN').format(it.wordCount)} 字</span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
