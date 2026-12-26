/**
 * 「主页」Hub (`HomeHub.tsx`) — Production-Polished Unified Omnibox + Recent Notes + Interactive Relation Graph:
 *   1. Compact Vault Overview Header: active vault pill, tabular-nums stats, prominent
 *      「打开 Obsidian 工作区」button, and subtle sidebar expand toggles when collapsed.
 *   2. Global Unified `<ChatComposer variant="hero" />` from `@deepseek-ai/dsh-app-ui`:
 *      - NEVER disabled while `chatRunning` is true — users can always launch a brand-new
 *        parallel session from HomeHub without interrupting running background sessions!
 *      - Includes global `ModelSelectorPopover`, `#`/`@`/`/` grouped triggers, context chips,
 *        file picker (`+`), drag-and-drop file ingest, and zero-TCC Helper voice.
 *   3. Crisp Recent Notes Grid for instant 1-click access.
 *   4. Well-Proportioned Interactive Obsidian Relation Graph on a subtle neutral dot-grid canvas.
 */
import React, { useMemo, useState } from 'react'
import { Folder, FolderOpen, PanelLeftOpen, PanelRightOpen } from 'lucide-react'
import {
  ChatComposer,
  type ComposerTriggerConfig,
  type ContextChipItem,
  type DuiModelSelection,
} from '@deepseek-ai/dsh-app-ui'
import type { BacklinkIndex, KnowledgeItem, VaultDescriptor } from '../types'

export interface HomeHubProps {
  activeVault: VaultDescriptor
  items: KnowledgeItem[]
  folders: string[]
  allTags: Array<{ tag: string; count: number }>
  backlinks: BacklinkIndex
  ingestingCount: number
  triggers?: ComposerTriggerConfig[]
  selectedModel: DuiModelSelection | null
  onModelChange: (next: DuiModelSelection) => void | Promise<void>
  contextChips?: ContextChipItem[]
  onRemoveContextChip?: (id: string) => void
  onAddContextChip?: (chip: ContextChipItem) => void
  leftOpen?: boolean
  rightOpen?: boolean
  onToggleLeft?: () => void
  onToggleRight?: () => void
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

const GRAPH_W = 680
const GRAPH_H = 228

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

  const sorted = [...visibleItems].sort(
    (a, b) => (degreeMap.get(b.id) || 0) - (degreeMap.get(a.id) || 0) || a.title.localeCompare(b.title, 'zh-CN'),
  )

  const cx = GRAPH_W / 2
  const cy = GRAPH_H / 2 - 4
  const count = sorted.length

  const nodes: GraphNode[] = sorted.map((it, idx) => {
    const deg = degreeMap.get(it.id) || 0
    const r = Math.min(10.5, 5.5 + deg * 1.1)

    if (count === 1) {
      return { id: it.id, title: it.title, topic: it.topic, tags: it.tags, degree: deg, x: cx, y: cy, r: 9 }
    }
    if (count === 2) {
      return {
        id: it.id,
        title: it.title,
        topic: it.topic,
        tags: it.tags,
        degree: deg,
        x: idx === 0 ? cx - 118 : cx + 118,
        y: cy,
        r: Math.max(7.5, r),
      }
    }
    if (count === 3) {
      const pts = [
        { x: cx, y: cy - 44 },
        { x: cx - 144, y: cy + 44 },
        { x: cx + 144, y: cy + 44 },
      ]
      const pt = pts[idx]
      return { id: it.id, title: it.title, topic: it.topic, tags: it.tags, degree: deg, x: pt.x, y: pt.y, r: Math.max(7, r) }
    }
    if (count === 4) {
      const hasHub = (degreeMap.get(sorted[0].id) || 0) >= 2
      const pts = hasHub
        ? [
            { x: cx, y: cy - 4 },
            { x: cx - 156, y: cy - 34 },
            { x: cx + 156, y: cy - 34 },
            { x: cx, y: cy + 62 },
          ]
        : [
            { x: cx - 120, y: cy - 40 },
            { x: cx + 120, y: cy - 40 },
            { x: cx - 120, y: cy + 44 },
            { x: cx + 120, y: cy + 44 },
          ]
      const pt = pts[idx]
      return { id: it.id, title: it.title, topic: it.topic, tags: it.tags, degree: deg, x: pt.x, y: pt.y, r: Math.max(6.8, r) }
    }
    if (count === 5) {
      const hasHub = (degreeMap.get(sorted[0].id) || 0) > 0
      const pts = hasHub
        ? [
            { x: cx, y: cy },
            { x: cx - 160, y: cy - 46 },
            { x: cx + 160, y: cy - 46 },
            { x: cx - 150, y: cy + 50 },
            { x: cx + 150, y: cy + 50 },
          ]
        : Array.from({ length: 5 }, (_, k) => {
            const ang = (k / 5) * Math.PI * 2 - Math.PI / 2
            return { x: cx + Math.cos(ang) * 148, y: cy + Math.sin(ang) * 68 }
          })
      const pt = pts[idx]
      return { id: it.id, title: it.title, topic: it.topic, tags: it.tags, degree: deg, x: pt.x, y: pt.y, r: Math.max(6.5, r) }
    }

    // Concentric radial placement for 6–48 notes
    let x = cx
    let y = cy
    const hasHub = (degreeMap.get(sorted[0].id) || 0) > 0
    if (idx === 0 && hasHub) {
      x = cx
      y = cy
    } else {
      const pos = hasHub ? idx - 1 : idx
      if (pos < 8) {
        const ringCount = Math.min(8, count - (hasHub ? 1 : 0))
        const angle = (pos / Math.max(1, ringCount)) * Math.PI * 2 - Math.PI / 2
        x = cx + Math.cos(angle) * 148
        y = cy + Math.sin(angle) * 66
      } else if (pos < 22) {
        const ringIdx = pos - 8
        const ringCount = Math.min(14, count - (hasHub ? 9 : 8))
        const angle = (ringIdx / Math.max(1, ringCount)) * Math.PI * 2 - Math.PI / 3
        x = cx + Math.cos(angle) * 238
        y = cy + Math.sin(angle) * 86
      } else {
        const ringIdx = pos - 22
        const ringCount = Math.max(1, count - (hasHub ? 23 : 22))
        const angle = (ringIdx / ringCount) * Math.PI * 2
        x = cx + Math.cos(angle) * 296
        y = cy + Math.sin(angle) * 94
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
  triggers,
  selectedModel,
  onModelChange,
  contextChips,
  onRemoveContextChip,
  onAddContextChip,
  leftOpen = true,
  rightOpen = true,
  onToggleLeft,
  onToggleRight,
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

  const handleSendFromHero = (rawText: string) => {
    const trimmed = rawText.trim()
    if (!trimmed) return
    setInputVal('')
    onSubmitInput(trimmed)
  }

  const appendTriggerChar = (ch: '#' | '@' | '/') => {
    setInputVal((prev) => {
      const needsSpace = prev.length > 0 && !/\s$/.test(prev)
      return `${prev}${needsSpace ? ' ' : ''}${ch}`
    })
  }

  return (
    <div className="sj-home-scroll">
      <div className="sj-home-inner">
        {/* 1. Compact Refined Vault Overview Header */}
        <header className="sj-home-header">
          <div className="sj-home-header-left">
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
            <div className="sj-home-vault-overview">
              <span className="sj-home-vault-pill" title={activeVault.path}>
                <Folder size={13} strokeWidth={1.7} aria-hidden="true" />
                <span className="sj-home-vault-name">{activeVault.name}</span>
              </span>
              <div className="sj-home-stats dui-num">
                <span>{new Intl.NumberFormat('zh-CN').format(items.length)} 篇笔记</span>
                <span className="sj-fact-dot">·</span>
                <span>{new Intl.NumberFormat('zh-CN').format(edges.length)} 条双向链接</span>
                {folders.length > 0 && (
                  <>
                    <span className="sj-fact-dot">·</span>
                    <span>{new Intl.NumberFormat('zh-CN').format(folders.length)} 个目录</span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="sj-home-header-right">
            <button
              type="button"
              className="sj-subtle-btn"
              onClick={onOpenObsidianFolder}
              title="直接打开本地 Obsidian 仓库，零迁移、自动保护 .obsidian/"
            >
              <FolderOpen size={13} strokeWidth={1.7} aria-hidden="true" />
              <span>打开 Obsidian 工作区</span>
            </button>
            {!rightOpen && onToggleRight && (
              <button
                type="button"
                className="sj-icon-btn sj-pane-toggle-embedded"
                onClick={onToggleRight}
                title="展开右侧 AI 面板"
                aria-label="展开右侧 AI 面板"
              >
                <PanelRightOpen size={15} strokeWidth={1.7} />
              </button>
            )}
          </div>
        </header>

        {/* 2. Global Unified ChatComposer (variant="hero") — NEVER disabled while chatRunning */}
        <section
          className={`sj-hero-tray ${cardDragOver ? 'is-drag-over' : ''}`}
          aria-label="统一知识问答与投递"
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
          <ChatComposer
            variant="hero"
            locale="zh"
            value={inputVal}
            onChange={setInputVal}
            onSend={handleSendFromHero}
            triggers={triggers}
            triggerPlacement="below"
            showAddButton
            addButtonLabel="导入本地文件"
            onAddClick={onPickFiles}
            showVoice
            showModelSelector
            model={selectedModel}
            onModelChange={onModelChange}
            contextChips={contextChips}
            onRemoveContextChip={onRemoveContextChip}
            onAddContextChip={onAddContextChip}
            minRows={2}
            placeholder={
              cardDragOver
                ? '松开文件，立即转写为 Obsidian 双链笔记…'
                : '开启新对话：问知识库、随手记灵感、贴链接入库，或输入 / 快捷命令…'
            }
            leftSlot={
              <div className="sj-hero-trigger-hints" aria-label="快捷触发符">
                <button
                  type="button"
                  className="sj-trigger-chip-btn"
                  onClick={() => appendTriggerChar('#')}
                  title="按 # 插入标签"
                >
                  # 标签
                </button>
                <button
                  type="button"
                  className="sj-trigger-chip-btn"
                  onClick={() => appendTriggerChar('@')}
                  title="按 @ 引用笔记或目录"
                >
                  @ 引用
                </button>
                <button
                  type="button"
                  className="sj-trigger-chip-btn"
                  onClick={() => appendTriggerChar('/')}
                  title="按 / 调用快捷命令与 Word/PPT 导出"
                >
                  / 命令
                </button>
                {ingestingCount > 0 && (
                  <span className="sj-hero-ingesting">
                    <span className="sj-spinner" />
                    解析 {ingestingCount} 项…
                  </span>
                )}
              </div>
            }
          />
        </section>

        {/* 3. Crisp Recent Notes Grid */}
        {recentItems.length > 0 && (
          <section className="sj-home-recent" aria-label="最近更新的笔记">
            <div className="sj-section-head">
              <span className="sj-section-label">最近笔记</span>
              <span className="sj-section-meta dui-num">
                显示最近 {recentItems.length} 篇
              </span>
            </div>
            <div className="sj-recent-grid">
              {recentItems.map((it) => (
                <button
                  key={it.id}
                  type="button"
                  className="sj-recent-card"
                  onClick={() => onSelectNote(it.id)}
                >
                  <div className="sj-recent-card-head">
                    <span className="sj-recent-card-title">{it.title}</span>
                    {it.tags[0] && <span className="sj-recent-card-tag">#{it.tags[0]}</span>}
                  </div>
                  <div className="sj-recent-card-excerpt">{it.excerpt || it.summary || '点击打开编辑…'}</div>
                  <div className="sj-recent-card-meta dui-num">
                    <span>{it.topic || '根目录'}</span>
                    <span className="sj-fact-dot">·</span>
                    <span>{new Intl.NumberFormat('zh-CN').format(it.wordCount)} 字</span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* 4. Well-Proportioned Interactive Obsidian Relation Graph */}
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
              <svg
                viewBox={`0 0 ${GRAPH_W} ${GRAPH_H}`}
                className="sj-home-graph-svg"
                role="img"
                aria-label="Obsidian 笔记双向关系图谱"
              >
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
                      <circle cx={node.x} cy={node.y} r={node.r + 8} fill="transparent" />
                      {(isHovered || node.degree > 0) && (
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={isHovered ? node.r + 6 : node.r + 4}
                          className="sj-hg-halo"
                        />
                      )}
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isHovered ? node.r + 1.8 : node.r}
                        className={`sj-hg-node ${node.degree > 0 ? 'has-links' : ''}`}
                      />
                      <text x={node.x} y={node.y + node.r + 16} textAnchor="middle" className="sj-hg-label">
                        {shortLabel}
                      </text>
                    </g>
                  )
                })}
              </svg>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
