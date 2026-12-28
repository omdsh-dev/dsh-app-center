/**
 * `WorkflowDagCanvas` — Reusable Dify-style Visual DAG Workflow Graph Component.
 *
 * Supports:
 *   - `mode="canvas"`: Interactive dotted-grid canvas with layered parallel columns,
 *     crisp SVG cubic bezier edges (animated active stroke), 196px horizontal node tiles,
 *     hover `+ 并行` / `+ 下游` / delete triggers, and zoom/fit controls.
 *   - `mode="compact"`: Ultra-clean inline horizontal/branching mini-chain preview for
 *     compact rows (e.g. App Center `HotkeyManager` workflow cards).
 *
 * 100% `--dui-*` theme tokens — zero hardcoded hex/rgb colors.
 */
import React, { useMemo, useRef, useState } from 'react'
import {
  computeDagLayout,
  type WorkflowDagGraph,
  type WorkflowDagNode,
  type WorkflowDagNodeKind,
  type WorkflowDagNodeStatus,
} from './workflow-dag'

export interface WorkflowDagCanvasProps {
  graph: WorkflowDagGraph
  mode?: 'canvas' | 'compact'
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

export function WorkflowDagCanvas({
  graph,
  mode = 'canvas',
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
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const [zoom, setZoom] = useState(1)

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

  /* ---- Full Interactive Dify-Style DAG Canvas ---- */
  const handleFit = () => {
    const el = scrollRef.current
    if (!el || layout.width <= 0 || layout.height <= 0) {
      setZoom(1)
      return
    }
    const availW = Math.max(240, el.clientWidth - 24)
    const availH = Math.max(180, el.clientHeight - 24)
    const fitScale = Math.min(1, availW / layout.width, availH / layout.height)
    setZoom(Math.max(0.55, Math.min(1.25, Math.round(fitScale * 20) / 20)))
  }

  const handleZoomDelta = (delta: number) => {
    setZoom((prev) => Math.max(0.55, Math.min(1.35, Math.round((prev + delta) * 20) / 20)))
  }

  const scaledW = Math.round(layout.width * zoom)
  const scaledH = Math.round(layout.height * zoom)

  return (
    <div className={`dui-dag-shell ${className ?? ''}`.trim()} style={style}>
      <div ref={scrollRef} className="dui-dag-viewport">
        <div
          className="dui-dag-stage-outer"
          style={{ width: `${scaledW}px`, height: `${scaledH}px` }}
        >
          <div
            className="dui-dag-stage"
            style={{
              width: `${layout.width}px`,
              height: `${layout.height}px`,
              transform: `scale(${zoom})`,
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
                  onClick={() => onSelectNode?.(node.id)}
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
      </div>

      {/* Quiet Zoom / Fit Control Bar */}
      <div className="dui-dag-zoom-bar" role="toolbar" aria-label="Canvas zoom">
        <button
          type="button"
          className="dui-dag-zoom-btn"
          title="缩小"
          aria-label="Zoom out"
          onClick={() => handleZoomDelta(-0.1)}
        >
          −
        </button>
        <span className="dui-dag-zoom-val">{Math.round(zoom * 100)}%</span>
        <button
          type="button"
          className="dui-dag-zoom-btn"
          title="放大"
          aria-label="Zoom in"
          onClick={() => handleZoomDelta(0.1)}
        >
          +
        </button>
        <span className="dui-dag-zoom-sep" aria-hidden="true" />
        <button
          type="button"
          className="dui-dag-zoom-btn dui-dag-zoom-fit"
          title="适应画布"
          onClick={handleFit}
        >
          适应
        </button>
      </div>
    </div>
  )
}
