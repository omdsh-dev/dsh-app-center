/**
 * Pure DAG Workflow Graph Types, Layered Topological Layout & Parallel Execution Engine.
 *
 * Shared across App Center (`HotkeyManager`) and standalone/built-in DSH APPs (`flow-pilot` / 智流).
 * Zero DOM dependencies — runs identically in Browser and Node ESM tests.
 */

export type WorkflowDagNodeKind =
  | 'trigger'
  | 'cua'
  | 'agent'
  | 'app-action'
  | 'confirm'
  | 'merge'
  | 'ai-prompt'
  | 'clipboard'
  | 'notify'

export type WorkflowDagNodeStatus =
  | 'idle'
  | 'running'
  | 'waiting'
  | 'done'
  | 'error'
  | 'skipped'

export interface WorkflowDagNode {
  id: string
  kind: WorkflowDagNodeKind
  title: string
  subtitle?: string
  enabled?: boolean
  status?: WorkflowDagNodeStatus
  durationMs?: number
  badge?: string
  config?: Record<string, unknown>
}

export interface WorkflowDagEdge {
  id: string
  from: string
  to: string
  label?: string
}

export interface WorkflowDagGraph {
  nodes: WorkflowDagNode[]
  edges: WorkflowDagEdge[]
}

export interface DagLayoutOptions {
  nodeWidth?: number
  nodeHeight?: number
  colGap?: number
  rowGap?: number
  paddingX?: number
  paddingY?: number
}

export interface DagLayoutNode {
  node: WorkflowDagNode
  x: number
  y: number
  width: number
  height: number
  column: number
  row: number
  inDegree: number
  outDegree: number
}

export interface DagLayoutEdge {
  edge: WorkflowDagEdge
  path: string
  fromX: number
  fromY: number
  toX: number
  toY: number
  labelX: number
  labelY: number
  active: boolean
  done: boolean
  error: boolean
}

export interface DagLayoutResult {
  nodes: DagLayoutNode[]
  edges: DagLayoutEdge[]
  width: number
  height: number
  columns: number
}

export interface WorkflowDagExecutorContext<TOutput = unknown> {
  node: WorkflowDagNode
  upstreamOutputs: Record<string, TOutput>
  allOutputs: Record<string, TOutput>
  signal?: AbortSignal
}

export interface WorkflowDagRunOptions<TOutput = unknown> {
  signal?: AbortSignal
  waitIfPaused?: () => Promise<void>
  onNodeStatus?: (
    nodeId: string,
    status: WorkflowDagNodeStatus,
    meta?: { durationMs?: number; output?: TOutput; error?: string },
  ) => void
  continueOnError?: boolean
}

export interface WorkflowDagRunResult<TOutput = unknown> {
  ok: boolean
  aborted: boolean
  statuses: Record<string, WorkflowDagNodeStatus>
  outputs: Record<string, TOutput>
  errors: Record<string, string>
  durations: Record<string, number>
  order: string[]
}

/**
 * Computes a clean layered left-to-right topological layout supporting parallel branches.
 * Sibling branches share the same depth column and are vertically centered relative to the graph.
 */
export function computeDagLayout(
  graph: WorkflowDagGraph,
  opts: DagLayoutOptions = {},
): DagLayoutResult {
  const nodeWidth = Math.max(120, opts.nodeWidth ?? 196)
  const nodeHeight = Math.max(48, opts.nodeHeight ?? 68)
  const colGap = Math.max(28, opts.colGap ?? 64)
  const rowGap = Math.max(14, opts.rowGap ?? 22)
  const paddingX = Math.max(16, opts.paddingX ?? 32)
  const paddingY = Math.max(16, opts.paddingY ?? 28)

  const nodes = Array.isArray(graph?.nodes) ? graph.nodes : []
  const rawEdges = Array.isArray(graph?.edges) ? graph.edges : []

  if (nodes.length === 0) {
    return {
      nodes: [],
      edges: [],
      width: paddingX * 2 + nodeWidth,
      height: paddingY * 2 + nodeHeight,
      columns: 0,
    }
  }

  const nodeMap = new Map<string, WorkflowDagNode>()
  const indexMap = new Map<string, number>()
  nodes.forEach((n, idx) => {
    nodeMap.set(n.id, n)
    indexMap.set(n.id, idx)
  })

  // Keep only valid deduplicated edges without self-loops
  const seenEdgeKey = new Set<string>()
  const validEdges: WorkflowDagEdge[] = []
  for (const e of rawEdges) {
    if (!e || !nodeMap.has(e.from) || !nodeMap.has(e.to) || e.from === e.to) continue
    const key = `${e.from}-->${e.to}`
    if (seenEdgeKey.has(key)) continue
    seenEdgeKey.add(key)
    validEdges.push(e)
  }

  const incoming = new Map<string, string[]>()
  const outgoing = new Map<string, string[]>()
  for (const n of nodes) {
    incoming.set(n.id, [])
    outgoing.set(n.id, [])
  }
  for (const e of validEdges) {
    outgoing.get(e.from)!.push(e.to)
    incoming.get(e.to)!.push(e.from)
  }

  // Kahn topological traversal with cycle guard to assign longest-path column depth
  const inDeg = new Map<string, number>()
  const colMap = new Map<string, number>()
  const queue: string[] = []
  for (const n of nodes) {
    const deg = incoming.get(n.id)!.length
    inDeg.set(n.id, deg)
    colMap.set(n.id, 0)
    if (deg === 0) queue.push(n.id)
  }

  const visited = new Set<string>()
  while (queue.length > 0) {
    const cur = queue.shift()!
    if (visited.has(cur)) continue
    visited.add(cur)
    const curCol = colMap.get(cur) ?? 0
    for (const next of outgoing.get(cur) ?? []) {
      const candidateCol = curCol + 1
      if (candidateCol > (colMap.get(next) ?? 0)) {
        colMap.set(next, candidateCol)
      }
      const rem = (inDeg.get(next) ?? 1) - 1
      inDeg.set(next, rem)
      if (rem === 0) queue.push(next)
    }
  }

  // Fallback column assignment for any nodes trapped in a cycle
  if (visited.size < nodes.length) {
    let maxAssigned = 0
    for (const c of colMap.values()) {
      if (c > maxAssigned) maxAssigned = c
    }
    for (const n of nodes) {
      if (!visited.has(n.id)) {
        maxAssigned += 1
        colMap.set(n.id, maxAssigned)
      }
    }
  }

  // Group nodes by column
  const columnsList: WorkflowDagNode[][] = []
  for (const n of nodes) {
    const c = colMap.get(n.id) ?? 0
    while (columnsList.length <= c) columnsList.push([])
    columnsList[c]!.push(n)
  }

  // Barycenter vertical ordering per column to minimize crossing bezier edges
  const rowIndexById = new Map<string, number>()
  columnsList.forEach((colNodes, cIdx) => {
    if (cIdx === 0) {
      colNodes.sort((a, b) => (indexMap.get(a.id) ?? 0) - (indexMap.get(b.id) ?? 0))
    } else {
      colNodes.sort((a, b) => {
        const aParents = incoming.get(a.id) ?? []
        const bParents = incoming.get(b.id) ?? []
        const aBary =
          aParents.length > 0
            ? aParents.reduce((sum, pid) => sum + (rowIndexById.get(pid) ?? 0), 0) / aParents.length
            : (indexMap.get(a.id) ?? 0)
        const bBary =
          bParents.length > 0
            ? bParents.reduce((sum, pid) => sum + (rowIndexById.get(pid) ?? 0), 0) / bParents.length
            : (indexMap.get(b.id) ?? 0)
        if (Math.abs(aBary - bBary) > 0.001) return aBary - bBary
        return (indexMap.get(a.id) ?? 0) - (indexMap.get(b.id) ?? 0)
      })
    }
    colNodes.forEach((n, rIdx) => rowIndexById.set(n.id, rIdx))
  })

  const maxRows = Math.max(1, ...columnsList.map((col) => col.length))
  const contentHeight = maxRows * nodeHeight + Math.max(0, maxRows - 1) * rowGap
  const layoutNodes: DagLayoutNode[] = []
  const layoutById = new Map<string, DagLayoutNode>()

  columnsList.forEach((colNodes, colIdx) => {
    const colHeight = colNodes.length * nodeHeight + Math.max(0, colNodes.length - 1) * rowGap
    const startY = paddingY + Math.round((contentHeight - colHeight) / 2)
    const x = paddingX + colIdx * (nodeWidth + colGap)
    colNodes.forEach((node, rowIdx) => {
      const y = startY + rowIdx * (nodeHeight + rowGap)
      const item: DagLayoutNode = {
        node,
        x,
        y,
        width: nodeWidth,
        height: nodeHeight,
        column: colIdx,
        row: rowIdx,
        inDegree: incoming.get(node.id)!.length,
        outDegree: outgoing.get(node.id)!.length,
      }
      layoutNodes.push(item)
      layoutById.set(node.id, item)
    })
  })

  const layoutEdges: DagLayoutEdge[] = []
  for (const edge of validEdges) {
    const src = layoutById.get(edge.from)
    const dst = layoutById.get(edge.to)
    if (!src || !dst) continue
    const fromX = src.x + src.width
    const fromY = src.y + Math.round(src.height / 2)
    const toX = dst.x
    const toY = dst.y + Math.round(dst.height / 2)
    const dx = Math.max(32, Math.abs(toX - fromX) * 0.48)
    const path = `M ${fromX} ${fromY} C ${fromX + dx} ${fromY}, ${toX - dx} ${toY}, ${toX} ${toY}`
    const srcStatus = src.node.status ?? 'idle'
    const dstStatus = dst.node.status ?? 'idle'
    const active =
      dstStatus === 'running' ||
      dstStatus === 'waiting' ||
      (srcStatus === 'running' && dstStatus === 'idle')
    const error = srcStatus === 'error' || dstStatus === 'error'
    const done =
      !error &&
      !active &&
      (srcStatus === 'done' || srcStatus === 'skipped') &&
      (dstStatus === 'done' || dstStatus === 'skipped')

    layoutEdges.push({
      edge,
      path,
      fromX,
      fromY,
      toX,
      toY,
      labelX: Math.round((fromX + toX) / 2),
      labelY: Math.round((fromY + toY) / 2) - 8,
      active,
      done,
      error,
    })
  }

  const totalWidth =
    paddingX * 2 +
    columnsList.length * nodeWidth +
    Math.max(0, columnsList.length - 1) * colGap
  const totalHeight = paddingY * 2 + contentHeight

  return {
    nodes: layoutNodes,
    edges: layoutEdges,
    width: totalWidth,
    height: totalHeight,
    columns: columnsList.length,
  }
}

/**
 * Executes a DAG topologically, running all ready independent sibling branches concurrently
 * via `Promise.all` and passing each node's upstream outputs map to downstream/merge nodes.
 */
export async function runWorkflowDag<TOutput = unknown>(
  graph: WorkflowDagGraph,
  executor: (ctx: WorkflowDagExecutorContext<TOutput>) => Promise<TOutput> | TOutput,
  opts: WorkflowDagRunOptions<TOutput> = {},
): Promise<WorkflowDagRunResult<TOutput>> {
  const nodes = Array.isArray(graph?.nodes) ? graph.nodes : []
  const rawEdges = Array.isArray(graph?.edges) ? graph.edges : []
  const nodeMap = new Map<string, WorkflowDagNode>()
  for (const n of nodes) nodeMap.set(n.id, n)

  const parents = new Map<string, string[]>()
  const children = new Map<string, string[]>()
  for (const n of nodes) {
    parents.set(n.id, [])
    children.set(n.id, [])
  }
  const seenEdges = new Set<string>()
  for (const e of rawEdges) {
    if (!e || !nodeMap.has(e.from) || !nodeMap.has(e.to) || e.from === e.to) continue
    const key = `${e.from}-->${e.to}`
    if (seenEdges.has(key)) continue
    seenEdges.add(key)
    parents.get(e.to)!.push(e.from)
    children.get(e.from)!.push(e.to)
  }

  const statuses: Record<string, WorkflowDagNodeStatus> = {}
  const outputs: Record<string, TOutput> = {}
  const errors: Record<string, string> = {}
  const durations: Record<string, number> = {}
  const order: string[] = []
  for (const n of nodes) statuses[n.id] = 'idle'

  const settled = new Set<string>()
  const failed = new Set<string>()
  const remaining = new Set<string>(nodes.map((n) => n.id))
  const continueOnError = opts.continueOnError === true
  let aborted = Boolean(opts.signal?.aborted)

  const setStatus = (
    nodeId: string,
    status: WorkflowDagNodeStatus,
    meta?: { durationMs?: number; output?: TOutput; error?: string },
  ) => {
    statuses[nodeId] = status
    if (meta?.durationMs !== undefined) durations[nodeId] = meta.durationMs
    if (meta?.output !== undefined) outputs[nodeId] = meta.output
    if (meta?.error !== undefined) errors[nodeId] = meta.error
    opts.onNodeStatus?.(nodeId, status, meta)
  }

  while (remaining.size > 0) {
    if (opts.signal?.aborted) {
      aborted = true
      for (const id of [...remaining]) {
        setStatus(id, 'skipped')
        remaining.delete(id)
      }
      break
    }

    const readyIds: string[] = []
    for (const id of remaining) {
      const deps = parents.get(id) ?? []
      if (deps.every((p) => settled.has(p))) {
        readyIds.push(id)
      }
    }

    if (readyIds.length === 0) {
      // Cycle or unreachable remaining nodes
      for (const id of [...remaining]) {
        setStatus(id, 'error', { error: 'Cyclic dependency detected in workflow DAG.' })
        failed.add(id)
        remaining.delete(id)
      }
      break
    }

    await Promise.all(
      readyIds.map(async (id) => {
        remaining.delete(id)
        const node = nodeMap.get(id)!
        const deps = parents.get(id) ?? []

        // Skip if an upstream dependency failed (unless continueOnError is enabled)
        if (!continueOnError && deps.some((p) => failed.has(p))) {
          setStatus(id, 'skipped')
          settled.add(id)
          failed.add(id)
          return
        }

        if (node.enabled === false) {
          setStatus(id, 'skipped', { durationMs: 0 })
          settled.add(id)
          return
        }

        if (opts.waitIfPaused) {
          await opts.waitIfPaused()
        }
        if (opts.signal?.aborted) {
          aborted = true
          setStatus(id, 'skipped')
          settled.add(id)
          return
        }

        const upstreamOutputs: Record<string, TOutput> = {}
        for (const p of deps) {
          if (p in outputs) upstreamOutputs[p] = outputs[p]!
        }

        const startedAt = Date.now()
        setStatus(id, 'running')
        order.push(id)
        try {
          const result = await executor({
            node,
            upstreamOutputs,
            allOutputs: { ...outputs },
            signal: opts.signal,
          })
          const durationMs = Math.max(0, Date.now() - startedAt)
          setStatus(id, 'done', { durationMs, output: result })
          settled.add(id)
        } catch (err) {
          const durationMs = Math.max(0, Date.now() - startedAt)
          if (opts.signal?.aborted) {
            aborted = true
            setStatus(id, 'skipped', { durationMs })
          } else {
            const msg = err instanceof Error ? err.message : String(err)
            setStatus(id, 'error', { durationMs, error: msg })
            failed.add(id)
          }
          settled.add(id)
        }
      }),
    )
  }

  return {
    ok: !aborted && Object.keys(errors).length === 0,
    aborted,
    statuses,
    outputs,
    errors,
    durations,
    order,
  }
}

/** Converts a linear list of nodes into a sequential DAG graph. */
export function linearStepsToDagGraph(steps: readonly WorkflowDagNode[]): WorkflowDagGraph {
  const nodes = steps.map((s) => ({ ...s }))
  const edges: WorkflowDagEdge[] = []
  for (let i = 0; i < nodes.length - 1; i += 1) {
    edges.push({
      id: `edge-${nodes[i]!.id}-${nodes[i + 1]!.id}`,
      from: nodes[i]!.id,
      to: nodes[i + 1]!.id,
    })
  }
  return { nodes, edges }
}

/** Adds a sibling parallel branch sharing the same upstream parents (and downstream merge targets if any) as `anchorNodeId`. */
export function addParallelBranchToDag(
  graph: WorkflowDagGraph,
  anchorNodeId: string,
  newNode: WorkflowDagNode,
): WorkflowDagGraph {
  const parentIds = graph.edges.filter((e) => e.to === anchorNodeId).map((e) => e.from)
  const childIds = graph.edges.filter((e) => e.from === anchorNodeId).map((e) => e.to)
  const nextEdges = [...graph.edges]
  for (const pid of parentIds) {
    nextEdges.push({ id: `edge-${pid}-${newNode.id}`, from: pid, to: newNode.id })
  }
  for (const cid of childIds) {
    nextEdges.push({ id: `edge-${newNode.id}-${cid}`, from: newNode.id, to: cid })
  }
  return {
    nodes: [...graph.nodes, newNode],
    edges: nextEdges,
  }
}

/** Inserts a downstream child node after `parentNodeId`. */
export function addChildNodeToDag(
  graph: WorkflowDagGraph,
  parentNodeId: string,
  newNode: WorkflowDagNode,
): WorkflowDagGraph {
  const nextEdges = [
    ...graph.edges,
    { id: `edge-${parentNodeId}-${newNode.id}`, from: parentNodeId, to: newNode.id },
  ]
  return {
    nodes: [...graph.nodes, newNode],
    edges: nextEdges,
  }
}

/** Removes a node and bridges its direct parents to its direct children cleanly. */
export function removeNodeFromDag(graph: WorkflowDagGraph, nodeId: string): WorkflowDagGraph {
  const parentIds = graph.edges.filter((e) => e.to === nodeId).map((e) => e.from)
  const childIds = graph.edges.filter((e) => e.from === nodeId).map((e) => e.to)
  const remainingEdges = graph.edges.filter((e) => e.from !== nodeId && e.to !== nodeId)
  const existingKeys = new Set(remainingEdges.map((e) => `${e.from}-->${e.to}`))
  const bridgedEdges = [...remainingEdges]
  for (const pid of parentIds) {
    for (const cid of childIds) {
      if (pid === cid) continue
      const key = `${pid}-->${cid}`
      if (!existingKeys.has(key)) {
        existingKeys.add(key)
        bridgedEdges.push({ id: `edge-${pid}-${cid}`, from: pid, to: cid })
      }
    }
  }
  return {
    nodes: graph.nodes.filter((n) => n.id !== nodeId),
    edges: bridgedEdges,
  }
}
