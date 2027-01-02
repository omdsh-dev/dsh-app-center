import {
  runWorkflowDag,
  type WorkflowDagGraph,
  type WorkflowDagNodeStatus,
} from 'dsh-app-center-ui'
import { ensureWorkflowDag } from './recipes.ts'
import {
  interpolateJsonValue,
  interpolateTemplate,
  parseCsvTable,
  selectBatchRowIndices,
  type TemplateContext,
} from './template.ts'
import type {
  BatchRowRunStatus,
  FlowNode,
  LiveRunSnapshot,
  PendingConfirmState,
  RunRecord,
  StepRunStatus,
  WorkflowDefinition,
} from './types.ts'

export interface RunnerBridge {
  createSession(opts: {
    preset: 'ptc' | 'standard' | 'minimal'
    title: string
    scopeKey: string
    hidden: boolean
  }): Promise<{ sessionId: string }>
  askSession(
    sessionId: string,
    prompt: string,
    opts?: {
      onEvent?: (event: Record<string, unknown>) => void
      timeoutMs?: number
    },
  ): Promise<{ replyText: string; messages?: unknown[] }>
  cancelSession(sessionId: string): Promise<void>
  deleteSession?(sessionId: string): Promise<void>
  invokeCapability(
    appId: string,
    action: string,
    input: unknown,
  ): Promise<{ ok: boolean; result?: unknown; error?: string; durationMs?: number }>
  cuaRun?: (opts: {
    action?: string
    code?: string
    params?: Record<string, unknown>
  }) => Promise<Record<string, unknown>>
  captureScreen?: () => Promise<{
    ok: boolean
    dataUrl?: string
    savedPath?: string
    error?: string
  }>
  /** Optional Tier-1 direct LLM streaming for pure text/synthesis `agent` nodes (zero session overhead). */
  llmStream?: (opts: {
    system?: string
    prompt: string
    signal?: AbortSignal
    onDelta?: (delta: string) => void
  }) => Promise<{ text: string }>
}

/**
 * Pure text/synthesis `agent` nodes that explicitly require no external tools (`toolsHint: []`)
 * can execute directly via Tier-1 `DSHApp.llm.stream` with zero Agent session cold-start latency.
 */
export function shouldUseDirectLlmForNode(node: FlowNode): boolean {
  return node.kind === 'agent' && Array.isArray(node.toolsHint) && node.toolsHint.length === 0
}

export interface FlowPilotRunSettings {
  maxParallelNodes?: number
  confirmBeforeCua?: boolean
}

export interface RunExecutionOptions {
  workflow: Partial<WorkflowDefinition>
  trigger: RunRecord['trigger']
  inputValues?: Record<string, string>
  imagePath?: string
  retryFailedOnly?: boolean
  previousBatchRows?: BatchRowRunStatus[]
  settings?: FlowPilotRunSettings
  bridge: RunnerBridge
  onRunUpdate?: (run: RunRecord) => void
  onLiveSnapshot?: (snapshot: LiveRunSnapshot) => void
  onAgentEvent?: (event: Record<string, unknown>, node: FlowNode, rowIndex?: number) => void
}

export interface WorkflowRunController {
  readonly runId: string
  readonly promise: Promise<RunRecord>
  pause(): void
  resume(): void
  takeover(): void
  approve(note?: string): void
  reject(reason?: string): void
  abort(): void
}

function createRunId(): string {
  const rand = Math.random().toString(36).slice(2, 7)
  return `run-${Date.now().toString(36)}-${rand}`
}

function formatNodeOutput(value: unknown): string {
  if (typeof value === 'string') return value
  if (value === undefined || value === null) return ''
  try {
    return JSON.stringify(value, null, 2)
  } catch {
    return String(value)
  }
}

function combineUpstreamOutputs(
  upstreamOutputs: Record<string, string>,
  nodeById: Map<string, FlowNode>,
  strategy: FlowNode['mergeStrategy'] = 'markdown-sections',
  fallbackInput = '',
): string {
  const entries = Object.entries(upstreamOutputs).filter(([, v]) => String(v || '').trim().length > 0)
  if (entries.length === 0) return fallbackInput
  if (entries.length === 1 && strategy !== 'json-map') return entries[0][1]

  if (strategy === 'json-map') {
    const obj: Record<string, string> = {}
    for (const [id, val] of entries) obj[id] = val
    return JSON.stringify(obj, null, 2)
  }

  if (strategy === 'concat') {
    return entries.map(([, val]) => val).join('\n\n')
  }

  return entries
    .map(([id, val]) => {
      const title = nodeById.get(id)?.title || id
      return `### ${title}\n${val}`
    })
    .join('\n\n')
}

const MAX_CUA_UPSTREAM_CHARS = 6_000
const MAX_CUA_PROMPT_CHARS = 12_000
const MAX_AGENT_UPSTREAM_CHARS = 12_000
const MAX_AGENT_PROMPT_CHARS = 24_000
const MAX_BATCH_ROW_JSON_CHARS = 4_000

export function capPromptText(text: string, maxChars: number): string {
  const str = String(text ?? '')
  if (str.length <= maxChars) return str
  const headLen = Math.floor(maxChars * 0.7)
  const tailLen = Math.max(0, maxChars - headLen - 64)
  const omitted = str.length - headLen - tailLen
  const head = str.slice(0, headLen).trimEnd()
  const tail = tailLen > 0 ? str.slice(str.length - tailLen).trimStart() : ''
  return tail
    ? `${head}\n\n…[内容过长，已省略中间 ${omitted} 字以控制上下文长度]…\n\n${tail}`
    : `${head}\n\n…[内容过长，已截断尾部 ${omitted} 字]`
}

function buildBoundedPromptContext(ctx: TemplateContext, maxValueChars: number): TemplateContext {
  const capRecord = (rec?: Record<string, string>): Record<string, string> | undefined => {
    if (!rec) return undefined
    const out: Record<string, string> = {}
    for (const [k, v] of Object.entries(rec)) {
      out[k] = capPromptText(v ?? '', maxValueChars)
    }
    return out
  }
  return {
    ...ctx,
    input: ctx.input !== undefined ? capPromptText(ctx.input, maxValueChars) : undefined,
    prev: ctx.prev !== undefined ? capPromptText(ctx.prev, maxValueChars) : undefined,
    variables: capRecord(ctx.variables),
    steps: capRecord(ctx.steps),
    nodes: capRecord(ctx.nodes),
  }
}

export function buildNodePrompt(
  node: FlowNode,
  workflow: WorkflowDefinition,
  ctx: TemplateContext,
): string {
  if (node.kind === 'cua') {
    const boundedCtx = buildBoundedPromptContext(ctx, MAX_CUA_UPSTREAM_CHARS)
    const targetApp = interpolateTemplate(node.targetApp || '当前 macOS 桌面', boundedCtx)
    const rawGoal = node.goal || node.title
    const goal = interpolateTemplate(rawGoal, boundedCtx)
    const safetyMap: Record<string, string> = {
      readonly: '【安全模式：仅只读巡检】严禁点击提交/删除/发送/保存等变更按钮，仅浏览并读取信息。',
      careful: '【安全模式：谨慎操作】每次关键点击与输入前先核对元素位置与数值，切勿越权执行最终提交。',
      standard: '【安全模式：标准执行】清晰完成目标操作并在完成后汇报关键结果。',
    }
    const safety = safetyMap[node.safetyLevel || 'standard'] || safetyMap.standard
    const parts = [
      `你正在执行「智流：${workflow.name}」的 CUA 桌面操作节点「${node.title}」。`,
      `目标软件 / 窗口：${targetApp}`,
      safety,
      `操作目标：\n${goal}`,
    ]
    if (ctx.row && ctx.rowIndex !== undefined) {
      parts.push(
        `当前批量行（第 ${ctx.rowIndex + 1}/${ctx.rowTotal ?? 1} 行）：\n${capPromptText(JSON.stringify(ctx.row, null, 2), MAX_BATCH_ROW_JSON_CHARS)}`,
      )
    }
    if (ctx.prev && !rawGoal.includes('{{prev}}')) {
      parts.push(`上游节点上下文参考：\n${capPromptText(ctx.prev, 4000)}`)
    }
    parts.push('请优先使用桌面 CUA / 自动化工具完成上述操作，结束后用简洁的中文 Markdown 汇总实际执行结果与关键观察。')
    return capPromptText(parts.join('\n\n'), MAX_CUA_PROMPT_CHARS)
  }

  const boundedCtx = buildBoundedPromptContext(ctx, MAX_AGENT_UPSTREAM_CHARS)
  const rawPrompt = node.prompt || node.title
  const prompt = interpolateTemplate(rawPrompt, boundedCtx)
  const isDirectLlm = shouldUseDirectLlmForNode(node)
  const hints =
    node.toolsHint && node.toolsHint.length > 0 ? node.toolsHint.join(' / ') : 'Shell / Python / MCP'
  const parts = isDirectLlm
    ? [`你正在执行「智流：${workflow.name}」的 AI 处理步骤「${node.title}」。`, prompt]
    : [
        `你正在执行「智流：${workflow.name}」的智能执行节点「${node.title}」。`,
        `推荐可用工具：${hints}`,
        prompt,
      ]
  if (
    ctx.prev &&
    ctx.prev.trim() &&
    !rawPrompt.includes('{{prev}}') &&
    !rawPrompt.includes('{{node.') &&
    !rawPrompt.includes('{{nodes.') &&
    !rawPrompt.includes('{{steps.') &&
    !rawPrompt.includes('{{input}}')
  ) {
    parts.push(`上游步骤输出参考：\n${capPromptText(ctx.prev, 8000)}`)
  }
  if (ctx.imagePath && !prompt.includes(ctx.imagePath)) {
    parts.push(`附带截图/素材路径：${ctx.imagePath}`)
  }
  if (ctx.row && ctx.rowIndex !== undefined && !rawPrompt.includes('{{row')) {
    parts.push(
      `当前批量行（第 ${ctx.rowIndex + 1}/${ctx.rowTotal ?? 1} 行）：\n${capPromptText(JSON.stringify(ctx.row, null, 2), MAX_BATCH_ROW_JSON_CHARS)}`,
    )
  }
  return capPromptText(parts.join('\n\n'), MAX_AGENT_PROMPT_CHARS)
}

function mapDagStatusToStepStatus(status: WorkflowDagNodeStatus): StepRunStatus {
  switch (status) {
    case 'running':
      return 'running'
    case 'waiting':
      return 'waiting_confirm'
    case 'done':
      return 'done'
    case 'error':
      return 'failed'
    case 'skipped':
      return 'skipped'
    default:
      return 'pending'
  }
}

export function startWorkflowRun(options: RunExecutionOptions): WorkflowRunController {
  const workflow = ensureWorkflowDag(options.workflow)
  const { trigger, bridge, onRunUpdate, onLiveSnapshot, onAgentEvent } = options
  const runId = createRunId()
  const startedAtMs = Date.now()
  const startedAt = new Date(startedAtMs).toISOString()

  const executableNodes = workflow.nodes.filter((n) => n.enabled !== false && n.kind !== 'trigger')
  const nodeById = new Map<string, FlowNode>()
  for (const n of workflow.nodes) nodeById.set(n.id, n)

  const inputValues: Record<string, string> = {}
  for (const v of workflow.variables) {
    inputValues[v.name] = v.defaultValue ?? ''
  }
  if (options.inputValues) {
    for (const [k, v] of Object.entries(options.inputValues)) {
      inputValues[k] = v ?? ''
    }
  }

  const parsedCsv = workflow.batch.enabled ? parseCsvTable(workflow.batch.csvText) : { headers: [], rows: [] }
  const isBatchMode = workflow.batch.enabled && parsedCsv.rows.length > 0

  let batchRows: BatchRowRunStatus[] | undefined = undefined
  let rowIndicesToRun: number[] = [-1]

  if (isBatchMode) {
    const selectedIndices = selectBatchRowIndices(
      parsedCsv.rows.length,
      options.previousBatchRows,
      Boolean(options.retryFailedOnly),
    )
    const selectedSet = new Set(selectedIndices)
    batchRows = parsedCsv.rows.map((rowData, idx) => {
      const prev = options.previousBatchRows?.find((r) => r.rowIndex === idx)
      if (options.retryFailedOnly && prev && prev.status === 'done' && !selectedSet.has(idx)) {
        return { ...prev }
      }
      return {
        rowIndex: idx,
        rowData,
        status: selectedSet.has(idx) ? 'pending' : 'skipped',
      }
    })
    rowIndicesToRun = selectedIndices
  }

  const buildInitialSteps = (rowIdx?: number) =>
    executableNodes.map((n) => ({
      stepId: n.id,
      stepTitle: n.title,
      stepType: n.kind,
      status: 'pending' as StepRunStatus,
      ...(rowIdx !== undefined ? { rowIndex: rowIdx } : {}),
    }))

  const run: RunRecord = {
    id: runId,
    workflowId: workflow.id,
    workflowName: workflow.name,
    status: 'running',
    trigger,
    inputValues,
    imagePath: options.imagePath,
    startedAt,
    steps: buildInitialSteps(undefined),
    batchRows,
  }

  const abortController = new AbortController()
  let aborted = false
  let paused = false
  let takeoverMode = false
  const activeSessionIds = new Set<string>()
  let sharedSessionId: string | null = null
  let sharedSessionBusy = false
  const rawMaxParallel = Number(options.settings?.maxParallelNodes)
  const maxParallelNodes =
    Number.isFinite(rawMaxParallel) && rawMaxParallel >= 1
      ? Math.max(1, Math.min(8, Math.floor(rawMaxParallel)))
      : 3
  const confirmBeforeCua = options.settings?.confirmBeforeCua === true
  let currentNodeId: string | null = executableNodes[0]?.id ?? null
  let currentRowIdx: number | undefined = undefined
  let pendingConfirm: PendingConfirmState | null = null
  let latestScreenshot: { dataUrl?: string; savedPath?: string } = {}

  let pauseResolver: (() => void) | null = null
  let confirmResolver: ((decision: { approved: boolean; note?: string; aborted?: boolean }) => void) | null = null

  const cloneRun = (): RunRecord => ({
    ...run,
    steps: run.steps.map((s) => ({ ...s })),
    batchRows: run.batchRows ? run.batchRows.map((r) => ({ ...r, rowData: { ...r.rowData } })) : undefined,
  })

  const emitState = (statusLabel: string) => {
    const totalSteps = Math.max(1, executableNodes.length)
    const curIdx = Math.max(
      0,
      executableNodes.findIndex((n) => n.id === currentNodeId),
    )
    const activeNode = executableNodes[curIdx]
    const doneSteps = run.steps.filter((s) => s.status === 'done').length
    const progressRatio =
      run.status === 'completed'
        ? 1
        : isBatchMode && batchRows && batchRows.length > 0
          ? Math.min(
              0.99,
              batchRows.filter((r) => r.status === 'done' || r.status === 'failed').length /
                batchRows.length,
            )
          : Math.min(0.99, doneSteps / totalSteps)

    onRunUpdate?.(cloneRun())
    onLiveSnapshot?.({
      runId,
      workflowId: workflow.id,
      workflowName: workflow.name,
      status: run.status,
      currentStepIndex: curIdx,
      totalSteps: executableNodes.length,
      currentStepTitle: activeNode?.title || workflow.name,
      currentStepType: activeNode?.kind,
      statusLabel,
      rowIndex: currentRowIdx,
      rowTotal: isBatchMode ? parsedCsv.rows.length : undefined,
      pendingConfirm: pendingConfirm ? { ...pendingConfirm } : null,
      progressRatio,
      updatedAt: Date.now(),
      error: run.error,
    })
  }

  const waitWhilePaused = async () => {
    while ((paused || takeoverMode) && !aborted) {
      run.status = takeoverMode ? 'takeover' : 'paused'
      emitState(takeoverMode ? '人工接管中 · 完成后点继续' : '已暂停')
      await new Promise<void>((resolve) => {
        pauseResolver = resolve
      })
      pauseResolver = null
    }
    if (!aborted && run.status !== 'running' && run.status !== 'awaiting_confirm') {
      run.status = 'running'
      emitState('继续执行中')
    }
  }

  /**
   * Acquires a hidden-tag PTC session:
   * - Single-run mode (`rowIdx === undefined`): reuses the primary shared session across
   *   sequential nodes (preserving context), spawning isolated concurrent sessions only when
   *   sibling parallel branches run simultaneously.
   * - CSV batch mode (`rowIdx !== undefined`): creates a clean per-row session scope so every
   *   batch row starts with fresh context (no unbounded cross-row context growth or hallucination),
   *   and records all row sessions in `rowSessionIds` for deterministic cleanup when the row finishes.
   */
  const createPassSessionPool = (rowIdx?: number) => {
    const isRowScoped = rowIdx !== undefined
    let passSharedId: string | null = isRowScoped ? null : sharedSessionId
    let passSharedBusy = isRowScoped ? false : sharedSessionBusy
    const passSessionIds = new Set<string>()
    const rowLabel = isRowScoped ? `行 ${rowIdx + 1}` : ''
    const scopeKey = isRowScoped ? `flow-pilot:run:${runId}:row:${rowIdx}` : `flow-pilot:run:${runId}`

    return {
      async acquire(nodeTitle: string): Promise<{ sessionId: string; isShared: boolean }> {
        const busy = isRowScoped ? passSharedBusy : sharedSessionBusy
        if (!busy) {
          if (isRowScoped) passSharedBusy = true
          else sharedSessionBusy = true

          const existingId = isRowScoped ? passSharedId : sharedSessionId
          if (!existingId) {
            const created = await bridge.createSession({
              preset: 'ptc',
              title: isRowScoped ? `智流 · ${workflow.name} (${rowLabel})` : `智流 · ${workflow.name}`,
              scopeKey,
              hidden: true,
            })
            if (isRowScoped) passSharedId = created.sessionId
            else sharedSessionId = created.sessionId
            passSessionIds.add(created.sessionId)
            activeSessionIds.add(created.sessionId)
            run.sessionId = created.sessionId
            emitState(isRowScoped ? `已建立第 ${rowIdx + 1} 行独立执行会话` : '已连接 DSH 执行会话')
            return { sessionId: created.sessionId, isShared: true }
          }
          return { sessionId: existingId, isShared: true }
        }

        const created = await bridge.createSession({
          preset: 'ptc',
          title: isRowScoped ? `智流并行 · ${nodeTitle} (${rowLabel})` : `智流并行 · ${nodeTitle}`,
          scopeKey,
          hidden: true,
        })
        passSessionIds.add(created.sessionId)
        activeSessionIds.add(created.sessionId)
        return { sessionId: created.sessionId, isShared: false }
      },
      release(isShared: boolean) {
        if (!isShared) return
        if (isRowScoped) passSharedBusy = false
        else sharedSessionBusy = false
      },
      async cleanupRowSessions() {
        if (!isRowScoped || passSessionIds.size === 0) return
        const toDelete = Array.from(passSessionIds)
        passSessionIds.clear()
        passSharedId = null
        passSharedBusy = false
        for (const sid of toDelete) {
          activeSessionIds.delete(sid)
          if (bridge.deleteSession) {
            await bridge.deleteSession(sid).catch(() => {})
          }
        }
      },
    }
  }

  const executeSingleDagPass = async (rowIdx?: number): Promise<{ output: string }> => {
    const rowData = rowIdx !== undefined ? parsedCsv.rows[rowIdx] : undefined
    if (rowIdx !== undefined) {
      run.steps = buildInitialSteps(rowIdx)
    }

    const sessionPool = createPassSessionPool(rowIdx)

    // Bounded concurrency semaphore honoring `maxParallelNodes` setting (1–8)
    let runningSlots = 0
    const slotWaiters: Array<() => void> = []
    const acquireParallelSlot = async () => {
      if (runningSlots < maxParallelNodes) {
        runningSlots += 1
        return
      }
      await new Promise<void>((resolve) => {
        slotWaiters.push(resolve)
      })
      runningSlots += 1
    }
    const releaseParallelSlot = () => {
      runningSlots = Math.max(0, runningSlots - 1)
      const next = slotWaiters.shift()
      if (next) next()
    }

    const incomingKindsByNode = new Map<string, Set<FlowNode['kind']>>()
    for (const edge of workflow.edges) {
      const parentKind = nodeById.get(edge.from)?.kind
      if (!parentKind) continue
      let set = incomingKindsByNode.get(edge.to)
      if (!set) {
        set = new Set()
        incomingKindsByNode.set(edge.to, set)
      }
      set.add(parentKind)
    }

    const dagGraph: WorkflowDagGraph = {
      nodes: workflow.nodes.map((n) => ({
        id: n.id,
        kind: n.kind,
        title: n.title,
        enabled: n.enabled !== false,
      })),
      edges: workflow.edges.map((e) => ({
        id: e.id,
        from: e.from,
        to: e.to,
        label: e.label,
      })),
    }

    const stepRecordById = new Map(run.steps.map((s) => [s.stepId, s]))

    try {
      const dagResult = await runWorkflowDag<string>(
        dagGraph,
        async ({ node: dagNode, upstreamOutputs, allOutputs }) => {
          const flowNode = nodeById.get(dagNode.id)
          if (!flowNode) return ''

          // Trigger root node injects initial input seamlessly
          if (flowNode.kind === 'trigger') {
            return inputValues.input || ''
          }

          await acquireParallelSlot()
          try {
            if (aborted) throw new Error('RUN_ABORTED')

            currentNodeId = flowNode.id
            const rec = stepRecordById.get(flowNode.id)
            const stepStartMs = Date.now()
            if (rec) {
              rec.status = 'running'
              rec.startedAt = new Date(stepStartMs).toISOString()
            }

            const prevCombined = combineUpstreamOutputs(
              upstreamOutputs,
              nodeById,
              flowNode.mergeStrategy || 'markdown-sections',
              inputValues.input || '',
            )

            const indexedOutputs: Record<string, string> = { ...allOutputs }
            executableNodes.forEach((n, idx) => {
              if (n.id in allOutputs) indexedOutputs[String(idx)] = allOutputs[n.id]
            })

            const ctx: TemplateContext = {
              input: inputValues.input ?? '',
              prev: prevCombined,
              imagePath: options.imagePath ?? inputValues.imagePath ?? '',
              variables: inputValues,
              row: rowData,
              rowIndex: rowIdx,
              rowTotal: rowIdx !== undefined ? parsedCsv.rows.length : undefined,
              steps: indexedOutputs,
              nodes: allOutputs,
            }

            const kindLabel =
              flowNode.kind === 'cua'
                ? 'CUA 桌面操作中'
                : flowNode.kind === 'agent'
                  ? 'Agent 执行中'
                  : flowNode.kind === 'app-action'
                    ? '调用跨应用能力'
                    : flowNode.kind === 'merge'
                      ? '汇聚并行结果'
                      : '等待人工确认'
            emitState(`${flowNode.title} · ${kindLabel}`)

            // Merge node: deterministic fan-in combining parallel upstream outputs
            if (flowNode.kind === 'merge') {
              const merged = combineUpstreamOutputs(
                upstreamOutputs,
                nodeById,
                flowNode.mergeStrategy || 'markdown-sections',
                prevCombined,
              )
              if (rec) {
                rec.output = merged
                rec.status = 'done'
                rec.endedAt = new Date().toISOString()
                rec.durationMs = Date.now() - stepStartMs
              }
              emitState(`完成 · ${flowNode.title}`)
              return merged
            }

            // Confirm breakpoint gate
            if (flowNode.kind === 'confirm') {
              if (rec) rec.status = 'waiting_confirm'
              run.status = 'awaiting_confirm'
              const stepIndex = Math.max(0, executableNodes.findIndex((n) => n.id === flowNode.id))
              const prompt = interpolateTemplate(
                flowNode.confirmPrompt || '请核对上游输出，确认无误后放行继续。',
                ctx,
              )
              pendingConfirm = {
                runId,
                stepId: flowNode.id,
                stepTitle: flowNode.title,
                stepIndex,
                totalSteps: executableNodes.length,
                prompt,
                prevOutput: prevCombined,
                screenshotDataUrl: flowNode.showScreenshot !== false ? latestScreenshot.dataUrl : undefined,
                screenshotPath: flowNode.showScreenshot !== false ? latestScreenshot.savedPath : undefined,
                rowIndex: rowIdx,
                rowTotal: rowIdx !== undefined ? parsedCsv.rows.length : undefined,
              }
              emitState(`等待人工确认 · ${flowNode.title}`)

              const decision = await new Promise<{ approved: boolean; note?: string; aborted?: boolean }>((resolve) => {
                confirmResolver = resolve
              })
              confirmResolver = null
              pendingConfirm = null

              if (decision.aborted || aborted) {
                throw new Error('RUN_ABORTED')
              }
              if (!decision.approved) {
                throw new Error(decision.note?.trim() || '用户在确认断点终止了执行')
              }

              run.status = 'running'
              const noteSuffix = decision.note?.trim()
                ? `\n\n【人工确认备注】\n${decision.note.trim()}`
                : ''
              const confirmedOutput = `${prevCombined}${noteSuffix}`.trim() || '已确认放行'
              if (rec) {
                rec.output = decision.note?.trim() ? `已放行（备注：${decision.note.trim()}）` : '已人工确认放行'
                rec.status = 'done'
                rec.endedAt = new Date().toISOString()
                rec.durationMs = Date.now() - stepStartMs
              }
              emitState(`已放行 · ${flowNode.title}`)
              return confirmedOutput
            }

            // Cross-app deterministic capability invocation
            if (flowNode.kind === 'app-action') {
              const appId = (flowNode.appId || '').trim()
              const action = (flowNode.action || '').trim()
              if (!appId || !action) {
                throw new Error('跨应用能力节点未指定 appId 或 action')
              }
              let parsedParams: unknown = {}
              const rawJson = (flowNode.paramsJson || '{}').trim()
              if (rawJson) {
                try {
                  parsedParams = JSON.parse(rawJson)
                } catch (err) {
                  throw new Error(`参数 JSON 格式错误：${err instanceof Error ? err.message : String(err)}`)
                }
              }
              const interpolated = interpolateJsonValue(parsedParams, ctx)
              const capRes = await bridge.invokeCapability(appId, action, interpolated)
              if (!capRes.ok) {
                throw new Error(capRes.error || `调用 ${appId}.${action} 失败`)
              }
              const outText = formatNodeOutput(capRes.result ?? capRes)
              if (rec) {
                rec.output = outText
                rec.status = 'done'
                rec.endedAt = new Date().toISOString()
                rec.durationMs = capRes.durationMs ?? Date.now() - stepStartMs
              }
              emitState(`完成 · ${flowNode.title}`)
              return outText
            }

            // Optional CUA pre-execution confirmation gate controlled by `confirmBeforeCua` setting
            const hasDirectConfirmParent = incomingKindsByNode.get(flowNode.id)?.has('confirm') ?? false
            if (flowNode.kind === 'cua' && confirmBeforeCua && !hasDirectConfirmParent) {
              if (rec) rec.status = 'waiting_confirm'
              run.status = 'awaiting_confirm'
              const stepIndex = Math.max(0, executableNodes.findIndex((n) => n.id === flowNode.id))
              const targetAppLabel = interpolateTemplate(flowNode.targetApp || '当前 macOS 桌面', ctx)
              const goalPreview = interpolateTemplate(flowNode.goal || flowNode.title, ctx)
              pendingConfirm = {
                runId,
                stepId: flowNode.id,
                stepTitle: `${flowNode.title}（桌面操作前确认）`,
                stepIndex,
                totalSteps: executableNodes.length,
                prompt: `即将执行桌面操控（CUA）步骤「${flowNode.title}」\n目标软件：${targetAppLabel}\n操作目标：${goalPreview}`,
                prevOutput: prevCombined,
                screenshotDataUrl: latestScreenshot.dataUrl,
                screenshotPath: latestScreenshot.savedPath,
                rowIndex: rowIdx,
                rowTotal: rowIdx !== undefined ? parsedCsv.rows.length : undefined,
              }
              emitState(`等待确认桌面操作 · ${flowNode.title}`)

              const decision = await new Promise<{ approved: boolean; note?: string; aborted?: boolean }>((resolve) => {
                confirmResolver = resolve
              })
              confirmResolver = null
              pendingConfirm = null

              if (decision.aborted || aborted) {
                throw new Error('RUN_ABORTED')
              }
              if (!decision.approved) {
                throw new Error(decision.note?.trim() || '用户取消了桌面操控（CUA）步骤')
              }
              run.status = 'running'
              if (rec) rec.status = 'running'
              emitState(`已放行桌面操作 · ${flowNode.title}`)
            }

            // Fast Tier-1 Pure-LLM streaming for pure text/synthesis `agent` nodes (zero session overhead!)
            if (shouldUseDirectLlmForNode(flowNode) && bridge.llmStream) {
              const fullPrompt = buildNodePrompt(flowNode, workflow, ctx)
              const llmRes = await bridge.llmStream({
                system: `你是「智流」工作流引擎的 AI 处理助手。请直接、精准、高质量地完成当前步骤任务，输出清晰简洁的中文 Markdown 结果。`,
                prompt: fullPrompt,
                signal: abortController.signal,
                onDelta: (delta) => {
                  if (!aborted && delta) {
                    onAgentEvent?.({ type: 'delta', chunk: { type: 'text-delta', text: delta } }, flowNode, rowIdx)
                  }
                },
              })
              if (aborted) throw new Error('RUN_ABORTED')
              const reply = (llmRes.text || '').trim() || '节点执行完成'
              if (rec) {
                rec.output = reply
                rec.status = 'done'
                rec.endedAt = new Date().toISOString()
                rec.durationMs = Date.now() - stepStartMs
              }
              emitState(`完成 · ${flowNode.title}`)
              return reply
            }

            // CUA or Agent node -> hidden-tag PTC session (+ optional direct CUA action & verification screenshot)
            let directPreNote = ''
            if (flowNode.kind === 'cua' && flowNode.directAction && flowNode.directAction.trim() && bridge.cuaRun) {
              const directRes = await bridge.cuaRun({
                action: flowNode.directAction.trim(),
                params: {
                  targetApp: interpolateTemplate(flowNode.targetApp || '', ctx),
                  goal: interpolateTemplate(flowNode.goal || '', ctx),
                },
              })
              directPreNote = formatNodeOutput(directRes)
            }

            const { sessionId, isShared } = await sessionPool.acquire(flowNode.title)
            try {
              const fullPrompt = buildNodePrompt(flowNode, workflow, ctx)
              const res = await bridge.askSession(sessionId, fullPrompt, {
                onEvent: (ev) => onAgentEvent?.(ev, flowNode, rowIdx),
                timeoutMs: 10 * 60 * 1000,
              })
              if (aborted) throw new Error('RUN_ABORTED')

              const reply = [directPreNote, res.replyText || ''].filter(Boolean).join('\n\n').trim() || '节点执行完成'

              if (flowNode.kind === 'cua' && flowNode.verifyScreenshot && bridge.captureScreen) {
                try {
                  const cap = await bridge.captureScreen()
                  if (cap.ok && (cap.dataUrl || cap.savedPath)) {
                    if (rec) {
                      rec.screenshotDataUrl = cap.dataUrl
                      rec.screenshotPath = cap.savedPath
                    }
                    latestScreenshot = { dataUrl: cap.dataUrl, savedPath: cap.savedPath }
                  }
                } catch {
                  // Screenshot verification is best-effort
                }
              }

              if (rec) {
                rec.output = reply
                rec.status = 'done'
                rec.endedAt = new Date().toISOString()
                rec.durationMs = Date.now() - stepStartMs
              }
              emitState(`完成 · ${flowNode.title}`)
              return reply
            } finally {
              sessionPool.release(isShared)
            }
          } finally {
            releaseParallelSlot()
          }
        },
        {
          signal: abortController.signal,
          waitIfPaused: waitWhilePaused,
          onNodeStatus(nodeId, status, meta) {
            const rec = stepRecordById.get(nodeId)
            if (!rec) return
            if (aborted && status === 'error') {
              rec.status = 'skipped'
              rec.endedAt = new Date().toISOString()
              return
            }
            if (status === 'error') {
              rec.status = 'failed'
              rec.error = meta?.error
              rec.endedAt = new Date().toISOString()
              rec.durationMs = meta?.durationMs ?? rec.durationMs
              emitState(`节点失败 · ${rec.stepTitle}`)
            } else if (status === 'skipped') {
              rec.status = 'skipped'
              rec.endedAt = new Date().toISOString()
              rec.durationMs = meta?.durationMs ?? 0
            } else if (rec.status !== 'waiting_confirm') {
              rec.status = mapDagStatusToStepStatus(status)
            }
          },
        },
      )

      if (dagResult.aborted || aborted) {
        throw new Error('RUN_ABORTED')
      }

      const firstError = Object.values(dagResult.errors)[0]
      if (!dagResult.ok || firstError) {
        throw new Error(firstError || '工作流执行失败')
      }

      // Collect terminal leaf outputs as the pass final output
      const hasOutgoing = new Set(workflow.edges.map((e) => e.from))
      const terminalOutputs = executableNodes
        .filter((n) => !hasOutgoing.has(n.id) && dagResult.outputs[n.id])
        .map((n) => dagResult.outputs[n.id])

      if (terminalOutputs.length > 0) {
        return { output: terminalOutputs.join('\n\n') }
      }
      const lastId = [...dagResult.order].reverse().find((id) => id !== 'trigger' && dagResult.outputs[id])
      return { output: lastId ? dagResult.outputs[lastId] : '' }
    } finally {
      await sessionPool.cleanupRowSessions()
    }
  }

  const promise = (async (): Promise<RunRecord> => {
    emitState('正在初始化并行工作流…')
    try {
      if (executableNodes.length === 0) {
        throw new Error('该工作流没有已启用的执行节点，请先在画布中添加至少一个节点。')
      }

      if (isBatchMode && batchRows) {
        const rowSummaries: string[] = []
        let failedCount = 0

        for (const rIdx of rowIndicesToRun) {
          if (aborted) throw new Error('RUN_ABORTED')
          currentRowIdx = rIdx
          const rowStatus = batchRows[rIdx]
          const rowStart = Date.now()
          rowStatus.status = 'running'
          rowStatus.error = undefined
          emitState(`批量第 ${rIdx + 1}/${parsedCsv.rows.length} 行执行中`)

          try {
            const pass = await executeSingleDagPass(rIdx)
            rowStatus.status = 'done'
            rowStatus.summary = pass.output.slice(0, 180)
            rowStatus.durationMs = Date.now() - rowStart
            rowSummaries.push(`- 第 ${rIdx + 1} 行：成功 (${Math.round(rowStatus.durationMs / 1000)}s)`)
          } catch (rowErr) {
            const msg = rowErr instanceof Error ? rowErr.message : String(rowErr)
            if (msg === 'RUN_ABORTED' || aborted) {
              rowStatus.status = 'failed'
              rowStatus.error = '已手动终止'
              throw new Error('RUN_ABORTED')
            }
            failedCount += 1
            rowStatus.status = 'failed'
            rowStatus.error = msg
            rowStatus.durationMs = Date.now() - rowStart
            rowSummaries.push(`- 第 ${rIdx + 1} 行：失败 — ${msg}`)
          }
          emitState(`批量进度 ${rIdx + 1}/${parsedCsv.rows.length}`)
        }

        const totalDone = batchRows.filter((r) => r.status === 'done').length
        const totalFailed = batchRows.filter((r) => r.status === 'failed').length
        run.finalOutput = `批量执行完成：共 ${batchRows.length} 行，成功 ${totalDone} 行，失败 ${totalFailed} 行。\n\n${rowSummaries.join('\n')}`
        run.status = failedCount > 0 || totalFailed > 0 ? 'failed' : 'completed'
        if (totalFailed > 0) {
          run.error = `有 ${totalFailed} 行执行失败，可点击「仅重试失败行」补跑。`
        }
      } else {
        const pass = await executeSingleDagPass(undefined)
        run.finalOutput = pass.output
        run.status = 'completed'
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      if (msg === 'RUN_ABORTED' || aborted) {
        run.status = 'cancelled'
        run.error = '已终止运行'
      } else {
        run.status = 'failed'
        run.error = msg
      }
    } finally {
      pendingConfirm = null
      run.endedAt = new Date().toISOString()
      run.durationMs = Date.now() - startedAtMs
      const label =
        run.status === 'completed'
          ? '执行完成'
          : run.status === 'cancelled'
            ? '已终止'
            : '执行失败'
      emitState(label)
      // Clean up ephemeral hidden PTC sessions from single-run / parallel branches so they never leak in DSH
      if (activeSessionIds.size > 0 && bridge.deleteSession) {
        const remainingIds = Array.from(activeSessionIds)
        activeSessionIds.clear()
        sharedSessionId = null
        sharedSessionBusy = false
        for (const sid of remainingIds) {
          await bridge.deleteSession(sid).catch(() => {})
        }
      }
    }

    return cloneRun()
  })()

  return {
    runId,
    promise,
    pause() {
      if (aborted) return
      paused = true
      takeoverMode = false
      if (run.status === 'running') {
        run.status = 'paused'
        emitState('已暂停（当前节点完成后挂起）')
      }
    },
    resume() {
      if (aborted) return
      paused = false
      takeoverMode = false
      if (pauseResolver) {
        pauseResolver()
      } else if (run.status === 'paused' || run.status === 'takeover') {
        run.status = 'running'
        emitState('继续执行中')
      }
    },
    takeover() {
      if (aborted) return
      paused = true
      takeoverMode = true
      if (run.status === 'running' || run.status === 'paused') {
        run.status = 'takeover'
        emitState('人工接管中 · 手动操作完成后点继续')
      }
    },
    approve(note?: string) {
      if (confirmResolver) {
        confirmResolver({ approved: true, note })
      }
    },
    reject(reason?: string) {
      if (confirmResolver) {
        confirmResolver({ approved: false, note: reason })
      }
    },
    abort() {
      aborted = true
      paused = false
      takeoverMode = false
      abortController.abort()
      if (pauseResolver) pauseResolver()
      if (confirmResolver) confirmResolver({ approved: false, aborted: true })
      for (const sid of activeSessionIds) {
        void bridge.cancelSession(sid).catch(() => {})
      }
    },
  }
}
