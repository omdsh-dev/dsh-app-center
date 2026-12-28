/**
 * Unified Hidden-Tag DSH Session Chat & Document/Deck Artifact Generator.
 *
 * - Single unified vault conversation stream (`scopeKey: "vault:global"` — ZERO confusing
 *   current-note vs global scope tabs!). When a note is open, it is seamlessly included as
 *   active context alongside any dragged/selected chips while still searching the whole vault!
 * - Prompts teach the model to emit official ```` ```dsh-ui ```` GenUI specs for visual
 *   diagrams, charts, and interactive cards.
 * - Uses pure stateless `DSHApp.llm.complete({ role: 'primary' })` for structured Word (.docx)
 *   and 16:9 PPT (.pptx) JSON compilation.
 */
import {
  formatSessionTitle,
  liveToolDetail,
  normalizeAgentSessionMessages,
  parsePtcRunCodePayload,
  stripSystemReminders,
  type ChatMessage,
  type ChatToolTrace,
  type ContextInjectionItem,
  type DuiModelSelection,
  type HistorySessionItem,
  type LiveActivityState,
  type PtcSubCallTrace,
} from '@deepseek-ai/dsh-app-ui'
import type { AgentMessageRecord, AgentSessionSummary } from './dsh-bridge'
import { markdownToPptSpec, markdownToWordSpec } from './ooxml'
import type { ContextAttachment, PptDeckSpec, PptSlide, WordDocumentSpec } from './types'
import { KnowledgeVault, createId } from './vault'
import {
  clearSessionMessageAttachments,
  mergeSessionMessageAttachments,
} from './workspace-state'

const USER_PROMPT_MARKER = '【用户问题】\n'

export function buildUnifiedSuijiAgentRules(): string {
  return `【统一智能路由与专属工具规范】
你可以直接调用「随记」专属内置工具，根据用户本轮输入意图自动选择最合适的工作流（无需向用户反问意图）：
1. **纯问答 / 检索 / 分析 / 写作**（含 \`/总结\`、\`/对比\`、\`/深度报告\`、\`/制作PPT\`、\`/知识图谱\` 等）：
   - 直接结合工作区索引、上下文与工具完成高质量回答。
   - 引用知识库笔记时直接用双链语法 \`[[笔记标题]]\`，前端会自动渲染为可点击跳转引用。
   - 如需展示结构图、流程图、数据对比图或交互卡片，请使用 \`\`\`dsh-ui 代码块输出合法 GenUI JSON Spec（如 diagram / mermaid / echart / table / card / kpi 等组件）。
   - 严禁编造知识库中不存在的数据；内容不足时诚实说明。
2. **纯记录 / 想法 / 灵感 / 会议备忘 / 摘录**（或用户以 \`/记为笔记\` 开头）：
   - 立即调用 \`suiji_exit_and_ingest({ content, title?, folder?, tags?, links? })\` 将内容整理为规范 Obsidian Markdown 笔记并关联已有 \`[[笔记标题]]\` 写入当前工作区。
   - 工具返回成功（\`shouldExit: true\`）后，仅用 1-2 句简洁确认已保存的 \`[[笔记标题]]\`、所属目录与标签，直接结束本轮回复，不要长篇展开。
3. **纯 URL / 本地文件路径入库，或复合请求（先入库再基于其内容回答/总结/对比）**：
   - 只要用户输入中包含需要收录的网页链接（\`http(s)://...\`）或本地文件路径，优先调用 \`suiji_ingest_source({ source, folder?, titleHint? })\` 抓取转写入库。
   - 若用户只要求收录/保存该链接或文件：拿到工具结果后简洁确认已入库的 \`[[笔记标题]]\` 及核心摘要即可结束。
   - 若用户同时提出了问题、总结、对比或分析要求：在同一轮内紧接着结合 \`suiji_ingest_source\` 返回的正文与已有知识库完成详尽回答，并用 \`[[笔记标题]]\` 标注出处。`
}

export interface LiveStreamUpdate {
  message: ChatMessage
  liveActivity: LiveActivityState | null
  timeline?: unknown
}

function stringifyLiveField(value: unknown, maxLen: number): string | undefined {
  if (value === undefined || value === null || value === '') return undefined
  let out: string
  if (typeof value === 'string') {
    out = value
  } else {
    try {
      out = JSON.stringify(value, null, 2)
    } catch {
      out = String(value)
    }
  }
  const trimmed = out.trim()
  if (!trimmed) return undefined
  return trimmed.length > maxLen ? `${trimmed.slice(0, maxLen - 1)}…` : trimmed
}

function deriveLiveToolSummary(inputObj: unknown): string | undefined {
  if (!inputObj || typeof inputObj !== 'object' || Array.isArray(inputObj)) return undefined
  const rec = inputObj as Record<string, unknown>
  for (const key of [
    'description',
    'path',
    'file_path',
    'filePath',
    'query',
    'command',
    'cmd',
    'url',
    'title',
    'pattern',
  ]) {
    const val = rec[key]
    if (typeof val === 'string' && val.trim()) {
      const compact = val.trim().replace(/\s+/g, ' ')
      return compact.length > 72 ? `${compact.slice(0, 71)}…` : compact
    }
  }
  return undefined
}

function parseLiveTimestampMs(
  ev: Record<string, unknown>,
  data: Record<string, unknown>,
): number {
  const raw =
    ev.time ??
    ev.timestamp ??
    ev.createdAt ??
    data.time ??
    data.timestamp ??
    data.createdAt
  if (typeof raw === 'number' && Number.isFinite(raw)) return raw
  if (typeof raw === 'string' && raw.trim()) {
    const parsed = Date.parse(raw)
    if (Number.isFinite(parsed)) return parsed
  }
  return Date.now()
}

function parseNonNegDurationMs(...candidates: unknown[]): number | undefined {
  for (const raw of candidates) {
    if (typeof raw === 'number' && Number.isFinite(raw) && raw >= 0) {
      return Math.round(raw)
    }
  }
  return undefined
}

function extractReasoningFromBlocks(content: unknown): string {
  if (!Array.isArray(content)) return ''
  const parts: string[] = []
  for (const block of content) {
    if (!block || typeof block !== 'object') continue
    const rec = block as Record<string, unknown>
    const bType = typeof rec.type === 'string' ? rec.type.toLowerCase() : ''
    if (bType === 'reasoning' || bType === 'thinking') {
      const text =
        (typeof rec.thinking === 'string' && rec.thinking) ||
        (typeof rec.reasoning === 'string' && rec.reasoning) ||
        (typeof rec.text === 'string' && rec.text) ||
        ''
      if (text.trim()) parts.push(text.trim())
    }
  }
  return parts.join('\n\n')
}

function mergeLiveSubCalls(
  existing: PtcSubCallTrace[] | undefined,
  incoming: PtcSubCallTrace[] | undefined,
): PtcSubCallTrace[] | undefined {
  if (!incoming || incoming.length === 0) return existing
  const out = existing ? existing.map((sc) => ({ ...sc })) : []
  const byId = new Map<string, PtcSubCallTrace>()
  for (const sc of out) byId.set(sc.id, sc)
  for (const sc of incoming) {
    const prev = byId.get(sc.id)
    if (prev) {
      if (sc.name) prev.name = sc.name
      if (sc.summary) prev.summary = sc.summary
      if (sc.input && (!prev.input || sc.input.length > prev.input.length)) prev.input = sc.input
      if (sc.output) prev.output = sc.output
      if (sc.status) prev.status = sc.status
      if (typeof sc.durationMs === 'number' && Number.isFinite(sc.durationMs)) {
        prev.durationMs = sc.durationMs
      }
    } else {
      const copy = { ...sc }
      out.push(copy)
      byId.set(copy.id, copy)
    }
  }
  return out
}

export function createLiveSessionStreamTracker(
  assistantMessageId: string,
  onUpdate: (update: LiveStreamUpdate) => void,
): { handleEvent: (ev: Record<string, unknown>) => void } {
  let streamedBuffer = ''
  let streamedReasoning = ''
  let reasoningStartMs: number | undefined
  let streamedReasoningDurationMs: number | undefined
  let streamedDurationMs: number | undefined
  let streamedTurnDurationMs: number | undefined
  let streamedContextInjections: ContextInjectionItem[] | undefined
  let liveStepStartMs: number | undefined
  let liveTurnStartMs: number | undefined
  let liveActivity: LiveActivityState | null = { phase: 'thinking' }
  let timeline: unknown = undefined

  const liveTools: ChatToolTrace[] = []
  const liveToolsById = new Map<string, ChatToolTrace>()
  const liveToolStartedAt = new Map<string, number>()
  const liveSubCallById = new Map<string, { subCall: PtcSubCallTrace; startedAt?: number }>()
  let liveSubCallCounter = 0

  const emit = () => {
    const toolsSnapshot =
      liveTools.length > 0
        ? liveTools.map((t) => ({
            ...t,
            ...(t.subCalls ? { subCalls: t.subCalls.map((sc) => ({ ...sc })) } : {}),
          }))
        : undefined
    onUpdate({
      message: {
        id: assistantMessageId,
        role: 'assistant',
        text: streamedBuffer,
        ...(streamedReasoning ? { reasoning: streamedReasoning } : {}),
        ...(streamedReasoningDurationMs !== undefined
          ? { reasoningDurationMs: streamedReasoningDurationMs }
          : {}),
        ...(streamedDurationMs !== undefined ? { durationMs: streamedDurationMs } : {}),
        ...(streamedTurnDurationMs !== undefined ? { turnDurationMs: streamedTurnDurationMs } : {}),
        ...(streamedContextInjections && streamedContextInjections.length > 0
          ? { contextInjections: streamedContextInjections }
          : {}),
        ...(toolsSnapshot ? { tools: toolsSnapshot } : {}),
        streaming: true,
      },
      liveActivity,
      ...(timeline !== undefined ? { timeline } : {}),
    })
  }

  const enrichRunCodeFields = (
    toolName: string,
    rawArgs: unknown,
    summary?: string,
    code?: string,
    input?: string,
  ): { summary?: string; code?: string; input?: string } => {
    if (toolName.toLowerCase() !== 'run_code') {
      return {
        summary: summary || liveToolDetail(toolName, rawArgs) || deriveLiveToolSummary(rawArgs),
        code,
        input: input || stringifyLiveField(rawArgs, 3000),
      }
    }
    const rawInputStr = input || stringifyLiveField(rawArgs, 8000) || ''
    const parsed = parsePtcRunCodePayload({
      name: toolName,
      summary,
      code,
      input: rawInputStr,
    })
    const finalCode = (code && code.trim() ? code : parsed.code) || undefined
    const finalSummary =
      (parsed.description ? parsed.description.slice(0, 80) : undefined) ||
      summary ||
      deriveLiveToolSummary(rawArgs)
    const finalInput = finalCode
      ? finalCode.slice(0, 3000)
      : rawInputStr
        ? rawInputStr.slice(0, 3000)
        : undefined
    return {
      summary: finalSummary,
      code: finalCode ? finalCode.slice(0, 8000) : undefined,
      input: finalInput,
    }
  }

  const upsertLiveTool = (
    trace: Partial<ChatToolTrace> & { name?: string },
    rawArgs?: unknown,
  ) => {
    const toolName = String(trace.name || 'tool')
    const enriched = enrichRunCodeFields(
      toolName,
      rawArgs,
      trace.summary,
      trace.code,
      trace.input,
    )
    let existing = trace.id ? liveToolsById.get(trace.id) : undefined
    if (!existing && !trace.id) {
      existing = [...liveTools]
        .reverse()
        .find((t) => t.name === toolName && t.status === 'running')
    }
    if (existing) {
      if (trace.id && existing.id !== trace.id) {
        liveToolsById.set(trace.id, existing)
      }
      if (trace.name) existing.name = trace.name
      if (enriched.summary) existing.summary = enriched.summary
      if (enriched.code && (!existing.code || enriched.code.length > existing.code.length)) {
        existing.code = enriched.code
      }
      if (enriched.input && (!existing.input || enriched.input.length > existing.input.length)) {
        existing.input = enriched.input
      }
      if (trace.status) existing.status = trace.status
      if (trace.output) existing.output = trace.output
      if (trace.subCalls && trace.subCalls.length > 0) {
        existing.subCalls = mergeLiveSubCalls(existing.subCalls, trace.subCalls)
      }
      if (typeof trace.durationMs === 'number' && Number.isFinite(trace.durationMs)) {
        existing.durationMs = trace.durationMs
      } else if (trace.status && trace.status !== 'running' && existing.durationMs === undefined) {
        const startedAt = liveToolStartedAt.get(existing.id)
        if (startedAt) existing.durationMs = Math.max(0, Date.now() - startedAt)
      }
    } else {
      const id = trace.id || `live-tool-${liveTools.length}-${toolName}`
      const next: ChatToolTrace = {
        id,
        name: toolName,
        status: trace.status || 'running',
        ...(enriched.summary ? { summary: enriched.summary } : {}),
        ...(enriched.code ? { code: enriched.code } : {}),
        ...(enriched.input ? { input: enriched.input } : {}),
        ...(trace.output ? { output: trace.output } : {}),
        ...(trace.subCalls && trace.subCalls.length > 0
          ? { subCalls: trace.subCalls.map((sc) => ({ ...sc })) }
          : {}),
        ...(typeof trace.durationMs === 'number' ? { durationMs: trace.durationMs } : {}),
      }
      liveTools.push(next)
      liveToolsById.set(id, next)
      if (next.status === 'running') {
        liveToolStartedAt.set(id, Date.now())
        if (streamedBuffer.trim()) {
          streamedBuffer = ''
        }
      }
    }
    if (trace.status === 'running' || !trace.status) {
      if (reasoningStartMs !== undefined && streamedReasoningDurationMs === undefined) {
        streamedReasoningDurationMs = Math.max(0, Date.now() - reasoningStartMs)
      }
      liveActivity = { phase: 'tool', toolName, detail: enriched.summary }
    }
    emit()
  }

  const resolvePtcParentTrace = (data: Record<string, unknown>): ChatToolTrace => {
    const rootCallId =
      typeof data.rootCallId === 'string' && data.rootCallId.trim()
        ? data.rootCallId.trim()
        : undefined
    const parentCallId =
      typeof data.parentCallId === 'string' && data.parentCallId.trim()
        ? data.parentCallId.trim()
        : undefined
    const direct =
      (rootCallId ? liveToolsById.get(rootCallId) : undefined) ??
      (parentCallId ? liveToolsById.get(parentCallId) : undefined)
    if (direct) return direct

    const runningRunCode = [...liveTools]
      .reverse()
      .find((t) => t.name === 'run_code' && t.status === 'running')
    if (runningRunCode) return runningRunCode

    const anyRunCode = [...liveTools].reverse().find((t) => t.name === 'run_code')
    if (anyRunCode) return anyRunCode

    const syntheticId = rootCallId || parentCallId || `live-ptc-${liveTools.length}`
    const synthetic: ChatToolTrace = {
      id: syntheticId,
      name: 'run_code',
      status: 'running',
      subCalls: [],
    }
    liveTools.push(synthetic)
    liveToolsById.set(syntheticId, synthetic)
    liveToolStartedAt.set(syntheticId, Date.now())
    return synthetic
  }

  const handlePtcDispatch = (
    evType: string,
    data: Record<string, unknown>,
    outer: Record<string, unknown>,
    evTsMs: number,
  ) => {
    const parent = resolvePtcParentTrace(data)
    if (!Array.isArray(parent.subCalls)) parent.subCalls = []

    const rawSubId = data.subCallId ?? data.callId ?? data.id ?? outer.subCallId
    const subCallId =
      typeof rawSubId === 'string' && rawSubId.trim() ? rawSubId.trim() : undefined
    const rawSubName = data.name ?? data.toolName ?? outer.name ?? outer.toolName
    const subName =
      typeof rawSubName === 'string' && rawSubName.trim() ? rawSubName.trim() : 'tool'
    const subArgs =
      data.arguments !== undefined
        ? data.arguments
        : data.args !== undefined
          ? data.args
          : data.input !== undefined
            ? data.input
            : outer.arguments ?? outer.args ?? outer.input
    const subSummary = liveToolDetail(subName, subArgs) || deriveLiveToolSummary(subArgs)
    const subInput = stringifyLiveField(subArgs, 3000)

    let subEntry = subCallId ? liveSubCallById.get(subCallId) : undefined
    if (!subEntry && evType === 'tool/ptc-dispatch' && !subCallId) {
      const runningMatch = [...parent.subCalls]
        .reverse()
        .find((sc) => sc.name === subName && sc.status === 'running')
      if (runningMatch) {
        subEntry = liveSubCallById.get(runningMatch.id) ?? { subCall: runningMatch }
      }
    }

    if (!subEntry) {
      const resolvedId = subCallId ?? `${parent.id}:ptc:${++liveSubCallCounter}`
      const subCall: PtcSubCallTrace = {
        id: resolvedId,
        name: subName,
        ...(subSummary ? { summary: subSummary } : {}),
        ...(subInput ? { input: subInput } : {}),
        status: 'running',
      }
      parent.subCalls.push(subCall)
      subEntry = {
        subCall,
        startedAt: evType === 'tool/ptc-dispatch-start' ? evTsMs : undefined,
      }
      liveSubCallById.set(resolvedId, subEntry)
    } else {
      if (subSummary && !subEntry.subCall.summary) subEntry.subCall.summary = subSummary
      if (subInput && (!subEntry.subCall.input || subInput.length > subEntry.subCall.input.length)) {
        subEntry.subCall.input = subInput
      }
      if (evType === 'tool/ptc-dispatch-start' && subEntry.startedAt === undefined) {
        subEntry.startedAt = evTsMs
      }
    }

    if (evType === 'tool/ptc-dispatch-start') {
      liveActivity = { phase: 'tool', toolName: subName, detail: subSummary }
    } else if (evType === 'tool/ptc-dispatch') {
      const rawError = data.error ?? outer.error
      const isError =
        data.isError === true ||
        data.is_error === true ||
        outer.isError === true ||
        outer.is_error === true ||
        data.status === 'error' ||
        data.ok === false ||
        Boolean(rawError && rawError !== false)
      const rawOut =
        data.output ??
        data.result ??
        data.content ??
        outer.output ??
        outer.result ??
        outer.content ??
        (rawError && rawError !== true ? rawError : undefined)
      subEntry.subCall.status = isError ? 'error' : 'done'
      const outStr = stringifyLiveField(rawOut, 4000)
      if (outStr) subEntry.subCall.output = outStr
      const explicitDur = parseNonNegDurationMs(
        data.durationMs,
        data.duration_ms,
        data.elapsedMs,
        outer.durationMs,
        outer.duration_ms,
        outer.elapsedMs,
      )
      if (explicitDur !== undefined) {
        subEntry.subCall.durationMs = explicitDur
      } else if (subEntry.startedAt !== undefined && evTsMs >= subEntry.startedAt) {
        subEntry.subCall.durationMs = Math.round(evTsMs - subEntry.startedAt)
      }
      if (parent.status === 'running') {
        liveActivity = { phase: 'tool', toolName: parent.name, detail: parent.summary }
      }
    }
    emit()
  }

  const markLiveToolResult = (
    callId: string | undefined,
    rawOutput: unknown,
    isError: boolean,
    durationMs?: number,
  ) => {
    const target =
      (callId ? liveToolsById.get(callId) : undefined) ||
      [...liveTools].reverse().find((t) => t.status === 'running')
    if (!target) return
    target.status = isError ? 'error' : 'done'
    const outStr = stringifyLiveField(rawOutput, 4000)
    if (outStr) target.output = outStr
    if (typeof durationMs === 'number' && Number.isFinite(durationMs)) {
      target.durationMs = durationMs
    } else if (target.durationMs === undefined) {
      const startedAt = liveToolStartedAt.get(target.id)
      if (startedAt) target.durationMs = Math.max(0, Date.now() - startedAt)
    }
    if (!liveTools.some((t) => t.status === 'running')) {
      liveActivity = { phase: 'thinking' }
    }
    emit()
  }

  const handleEvent = (ev: Record<string, unknown>) => {
    const type = String(ev?.type || '')
    if (type === 'delta') {
      const chunk =
        ev.chunk && typeof ev.chunk === 'object' ? (ev.chunk as Record<string, unknown>) : null
      const chunkType = typeof chunk?.type === 'string' ? chunk.type.toLowerCase() : ''
      const evKind = typeof ev.kind === 'string' ? ev.kind.toLowerCase() : ''
      const isReasoningDelta =
        evKind === 'reasoning' ||
        evKind === 'thinking' ||
        (typeof ev.reasoning === 'string' && ev.reasoning.length > 0) ||
        chunkType === 'reasoning-delta' ||
        chunkType === 'thinking-delta' ||
        chunkType === 'reasoning' ||
        chunkType === 'thinking'

      if (isReasoningDelta) {
        const delta =
          (typeof ev.reasoning === 'string' && ev.reasoning) ||
          (typeof chunk?.delta === 'string' && chunk.delta) ||
          (typeof chunk?.text === 'string' && chunk.text) ||
          (typeof chunk?.thinking === 'string' && chunk.thinking) ||
          (typeof chunk?.reasoning === 'string' && chunk.reasoning) ||
          (typeof ev.text === 'string' && ev.text) ||
          ''
        if (delta) {
          if (reasoningStartMs === undefined) reasoningStartMs = liveStepStartMs ?? Date.now()
          streamedReasoning += delta
          if (!liveTools.some((t) => t.status === 'running')) {
            liveActivity = { phase: 'thinking' }
          }
          emit()
        }
      } else if (
        chunkType === 'tool-call' ||
        chunkType === 'tool_call' ||
        chunkType === 'tool_use' ||
        chunkType === 'tool-input-start'
      ) {
        const toolName = String(chunk?.toolName || chunk?.name || 'tool')
        const callId = String(chunk?.toolCallId || chunk?.callId || chunk?.id || '')
        const rawIn = chunk?.input ?? chunk?.args ?? chunk?.arguments
        upsertLiveTool({ id: callId || undefined, name: toolName, status: 'running' }, rawIn)
      } else if (chunkType === 'tool-result' || chunkType === 'tool_result') {
        const callId = String(
          chunk?.toolCallId || chunk?.callId || chunk?.tool_use_id || chunk?.id || '',
        )
        markLiveToolResult(
          callId || undefined,
          chunk?.output ?? chunk?.result ?? chunk?.content ?? chunk?.error,
          Boolean(chunk?.isError ?? chunk?.is_error ?? chunk?.error),
          parseNonNegDurationMs(chunk?.durationMs, chunk?.duration_ms),
        )
      } else {
        const delta =
          (typeof ev.text === 'string' && ev.text) ||
          (typeof chunk?.text === 'string' && chunk.text) ||
          (typeof chunk?.delta === 'string' && chunk.delta) ||
          ''
        if (delta) {
          if (reasoningStartMs !== undefined && streamedReasoningDurationMs === undefined) {
            streamedReasoningDurationMs = Math.max(0, Date.now() - reasoningStartMs)
          }
          streamedBuffer += delta
          emit()
        }
      }
    } else if (type === 'text-delta' || type === 'assistant.delta') {
      const delta = String(ev.delta || ev.text || '')
      if (delta) {
        if (reasoningStartMs !== undefined && streamedReasoningDurationMs === undefined) {
          streamedReasoningDurationMs = Math.max(0, Date.now() - reasoningStartMs)
        }
        streamedBuffer += delta
        emit()
      }
    } else if (type === 'reasoning-delta' || type === 'thinking-delta' || type === 'reasoning') {
      const delta = String(ev.reasoning || ev.delta || ev.text || '')
      if (delta) {
        if (reasoningStartMs === undefined) reasoningStartMs = liveStepStartMs ?? Date.now()
        streamedReasoning += delta
        if (!liveTools.some((t) => t.status === 'running')) {
          liveActivity = { phase: 'thinking' }
        }
        emit()
      }
    } else if (type === 'message') {
      let changed = false
      if (typeof ev.reasoning === 'string' && ev.reasoning.trim()) {
        streamedReasoning = ev.reasoning
        changed = true
      }
      const rDur = parseNonNegDurationMs(ev.reasoningDurationMs, ev.reasoning_duration_ms)
      if (rDur !== undefined) {
        streamedReasoningDurationMs = rDur
        changed = true
      }
      const dDur = parseNonNegDurationMs(ev.durationMs, ev.duration_ms)
      if (dDur !== undefined) {
        streamedDurationMs = dDur
        changed = true
      }
      const tDur = parseNonNegDurationMs(ev.turnDurationMs, ev.turn_duration_ms)
      if (tDur !== undefined) {
        streamedTurnDurationMs = tDur
        changed = true
      }
      if (Array.isArray(ev.contextInjections) && ev.contextInjections.length > 0) {
        streamedContextInjections = ev.contextInjections as ContextInjectionItem[]
        changed = true
      }
      if (Array.isArray(ev.tools) && ev.tools.length > 0) {
        for (const rawT of ev.tools) {
          if (!rawT || typeof rawT !== 'object') continue
          const t = rawT as Record<string, unknown>
          const statusRaw = typeof t.status === 'string' ? t.status : 'running'
          const rawSubCalls = Array.isArray(t.subCalls)
            ? (t.subCalls as PtcSubCallTrace[])
            : undefined
          upsertLiveTool(
            {
              id: typeof t.id === 'string' ? t.id : undefined,
              name: String(t.name || t.toolName || 'tool'),
              status: statusRaw === 'error' ? 'error' : statusRaw === 'done' ? 'done' : 'running',
              summary: typeof t.summary === 'string' ? t.summary : undefined,
              code: typeof t.code === 'string' ? t.code : undefined,
              input: stringifyLiveField(t.input, 3000),
              output: stringifyLiveField(t.output, 4000),
              durationMs: parseNonNegDurationMs(t.durationMs, t.duration_ms),
              ...(rawSubCalls ? { subCalls: rawSubCalls } : {}),
            },
            t.arguments ?? t.args ?? t.input,
          )
        }
        changed = false
      } else if (typeof ev.text === 'string' && ev.text.trim()) {
        streamedBuffer = ev.text
        changed = true
      }
      if (changed) emit()
    } else if (type === 'snapshot') {
      const proj = ev.projections as Record<string, unknown> | undefined
      if (proj && proj.timeline !== undefined) {
        timeline = proj.timeline
        emit()
      }
    } else if (type === 'event') {
      const outer =
        ev.event && typeof ev.event === 'object' ? (ev.event as Record<string, unknown>) : ev
      const inner =
        outer.event && typeof outer.event === 'object'
          ? (outer.event as Record<string, unknown>)
          : outer
      const innerType = String(inner.type || '').toLowerCase()
      const data =
        inner.data && typeof inner.data === 'object'
          ? (inner.data as Record<string, unknown>)
          : inner
      const evTsMs = parseLiveTimestampMs(inner, data)

      if (
        innerType === 'turn/start' ||
        innerType === 'turn/started' ||
        innerType === 'turn.start' ||
        innerType === 'turn.started'
      ) {
        liveTurnStartMs = evTsMs
        liveStepStartMs = undefined
      } else if (
        innerType === 'step/start' ||
        innerType === 'step/started' ||
        innerType === 'step.start' ||
        innerType === 'step.started'
      ) {
        liveStepStartMs = evTsMs
      } else if (
        innerType === 'step/end' ||
        innerType === 'step/ended' ||
        innerType === 'step/completed' ||
        innerType === 'step.end'
      ) {
        liveStepStartMs = undefined
      } else if (
        innerType === 'turn/end' ||
        innerType === 'turn/ended' ||
        innerType === 'turn/completed' ||
        innerType === 'turn.end' ||
        innerType === 'turn.completed' ||
        innerType === 'turn/finished'
      ) {
        const td =
          parseNonNegDurationMs(
            ev.turnDurationMs,
            data.turnDurationMs,
            data.durationMs,
            data.duration_ms,
            inner.turnDurationMs,
            inner.durationMs,
          ) ??
          (liveTurnStartMs !== undefined && evTsMs >= liveTurnStartMs
            ? Math.round(evTsMs - liveTurnStartMs)
            : undefined)
        if (td !== undefined) {
          streamedTurnDurationMs = td
          streamedDurationMs = td
          emit()
        }
      } else if (innerType === 'tool/ptc-dispatch-start' || innerType === 'tool/ptc-dispatch') {
        handlePtcDispatch(innerType, data, inner, evTsMs)
      } else if (
        innerType === 'tool/result' ||
        innerType === 'tool-result' ||
        innerType === 'tool_result'
      ) {
        const callId = String(data.toolCallId || data.callId || data.tool_use_id || data.id || '')
        markLiveToolResult(
          callId || undefined,
          data.output ?? data.result ?? data.content ?? data.error,
          Boolean(data.isError ?? data.is_error ?? data.error),
          parseNonNegDurationMs(data.durationMs, data.duration_ms),
        )
      } else if (
        innerType === 'tool/call' ||
        innerType === 'tool-call' ||
        innerType === 'tool_call' ||
        innerType === 'tool_use'
      ) {
        const toolName = String(data.toolName || data.name || inner.name || 'tool')
        const callId = String(data.toolCallId || data.callId || data.id || '')
        const rawIn = data.arguments ?? data.args ?? data.input
        upsertLiveTool(
          {
            id: callId || undefined,
            name: toolName,
            status: 'running',
            summary: typeof data.summary === 'string' ? data.summary : undefined,
          },
          rawIn,
        )
      } else if (innerType === 'assistant/message') {
        const msgObj =
          data.message && typeof data.message === 'object'
            ? (data.message as Record<string, unknown>)
            : data
        const blockReasoning = extractReasoningFromBlocks(msgObj.content)
        if (blockReasoning && !streamedReasoning) {
          streamedReasoning = blockReasoning
          emit()
        }
      }
    } else if (type === 'tool/ptc-dispatch-start' || type === 'tool/ptc-dispatch') {
      handlePtcDispatch(type, ev, ev, parseLiveTimestampMs(ev, ev))
    } else if (type.includes('tool')) {
      const toolName = String(ev.toolName || ev.name || 'tool')
      const callId = String(ev.toolCallId || ev.callId || ev.id || '')
      if (type.includes('result')) {
        markLiveToolResult(
          callId || undefined,
          ev.output ?? ev.result ?? ev.error,
          Boolean(ev.isError ?? ev.error),
          parseNonNegDurationMs(ev.durationMs, ev.duration_ms),
        )
      } else {
        upsertLiveTool(
          {
            id: callId || undefined,
            name: toolName,
            status: 'running',
            summary: typeof ev.summary === 'string' ? ev.summary : undefined,
          },
          ev.arguments ?? ev.args ?? ev.input,
        )
      }
    }
  }

  return { handleEvent }
}

export function normalizeAgentMessages(records: AgentMessageRecord[]): ChatMessage[] {
  return normalizeAgentSessionMessages(records as unknown as ReadonlyArray<Record<string, unknown>>)
}

function normalizeSessions(
  raw: AgentSessionSummary[],
  activeId: string | null,
  unreadIds?: ReadonlySet<string>,
): HistorySessionItem[] {
  return raw
    .map((s) => {
      const id = String(s.sessionId || s.id || '')
      const rawPreview =
        typeof s.preview === 'string'
          ? stripSystemReminders(s.preview, { unwrapUserWrapper: true })
          : ''
      return {
        id,
        title: formatSessionTitle(s.title || s.initialPrompt || '', '随记对话'),
        preview: rawPreview || undefined,
        updatedAt: s.updatedAt || s.createdAt,
        scopeKey: s.scopeKey || 'vault:global',
        messageCount: typeof s.messageCount === 'number' ? s.messageCount : undefined,
        pinned: Boolean(s.pinned),
        running: Boolean(s.running),
        unread: Boolean(unreadIds && unreadIds.has(id)),
        active: id === activeId,
      }
    })
    .filter((s) => Boolean(s.id) && s.scopeKey !== 'ingest')
}

function extractJsonBlock(raw: string): Record<string, unknown> | null {
  const fences = [...raw.matchAll(/```(?:json)?\s*([\s\S]*?)```/gi)]
  for (const m of fences) {
    try {
      const parsed = JSON.parse(m[1].trim())
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>
      }
    } catch {
      // try next
    }
  }
  const first = raw.indexOf('{')
  const last = raw.lastIndexOf('}')
  if (first >= 0 && last > first) {
    try {
      const parsed = JSON.parse(raw.slice(first, last + 1))
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>
      }
    } catch {
      // ignore
    }
  }
  return null
}

function coerceWordSpec(parsed: Record<string, unknown> | null, fallbackTitle: string, rawReply: string): WordDocumentSpec {
  if (parsed && typeof parsed.title === 'string' && Array.isArray(parsed.sections) && parsed.sections.length > 0) {
    const sections = parsed.sections
      .filter((s): s is Record<string, unknown> => Boolean(s && typeof s === 'object'))
      .map((s) => {
        const rawBlocks = Array.isArray(s.blocks) ? s.blocks : []
        const blocks = rawBlocks
          .filter((b): b is Record<string, unknown> => Boolean(b && typeof b === 'object'))
          .map((b) => {
            const type = String(b.type || 'paragraph')
            if (type === 'bullet_list' || type === 'numbered_list') {
              const items = Array.isArray(b.items) ? b.items.map((x) => String(x)).filter(Boolean) : []
              return { type: type as 'bullet_list' | 'numbered_list', items }
            }
            if (type === 'table') {
              const headers = Array.isArray(b.headers) ? b.headers.map((x) => String(x)) : ['维度', '说明']
              const rows = Array.isArray(b.rows)
                ? b.rows.map((r) => (Array.isArray(r) ? r.map((x) => String(x)) : [String(r)]))
                : []
              return { type: 'table' as const, headers, rows }
            }
            if (type === 'callout') {
              return {
                type: 'callout' as const,
                title: typeof b.title === 'string' ? b.title : undefined,
                text: String(b.text || ''),
              }
            }
            if (type === 'quote') return { type: 'quote' as const, text: String(b.text || '') }
            return { type: 'paragraph' as const, text: String(b.text || '') }
          })
          .filter((blk) => {
            if (blk.type === 'bullet_list' || blk.type === 'numbered_list') return blk.items.length > 0
            if (blk.type === 'table') return blk.headers.length > 0
            return typeof blk.text === 'string' && blk.text.trim().length > 0
          })

        return {
          heading: String(s.heading || '章节'),
          level: (s.level === 2 ? 2 : s.level === 3 ? 3 : 1) as 1 | 2 | 3,
          blocks: blocks.length > 0 ? blocks : [{ type: 'paragraph' as const, text: '详见知识库原文。' }],
        }
      })

    if (sections.length > 0) {
      return {
        title: parsed.title.trim() || fallbackTitle,
        subtitle: typeof parsed.subtitle === 'string' ? parsed.subtitle.trim() : undefined,
        author: typeof parsed.author === 'string' ? parsed.author.trim() : '随记 · DSH',
        date: typeof parsed.date === 'string' ? parsed.date.trim() : new Date().toISOString().slice(0, 10),
        abstract: typeof parsed.abstract === 'string' ? parsed.abstract.trim() : undefined,
        sections,
      }
    }
  }
  return markdownToWordSpec(fallbackTitle, rawReply)
}

function coercePptSpec(parsed: Record<string, unknown> | null, fallbackTitle: string, rawReply: string): PptDeckSpec {
  if (parsed && typeof parsed.title === 'string' && Array.isArray(parsed.slides) && parsed.slides.length > 0) {
    const validLayouts = new Set(['title', 'content', 'two-column', 'metrics', 'summary'])
    const slides: PptSlide[] = parsed.slides
      .filter((s): s is Record<string, unknown> => Boolean(s && typeof s === 'object'))
      .map((s, idx) => {
        const rawLayout = String(s.layout || (idx === 0 ? 'title' : 'content'))
        const layout = (validLayouts.has(rawLayout) ? rawLayout : 'content') as PptSlide['layout']
        const toStrArr = (v: unknown): string[] | undefined =>
          Array.isArray(v) ? v.map((x) => String(x).trim()).filter(Boolean) : undefined
        const metrics = Array.isArray(s.metrics)
          ? s.metrics
              .filter((m): m is Record<string, unknown> => Boolean(m && typeof m === 'object'))
              .map((m) => ({
                value: String(m.value ?? '—'),
                label: String(m.label ?? '指标'),
                delta: typeof m.delta === 'string' ? m.delta : undefined,
              }))
          : undefined
        return {
          layout,
          title: String(s.title || `第 ${idx + 1} 页`),
          kicker: typeof s.kicker === 'string' ? s.kicker : undefined,
          subtitle: typeof s.subtitle === 'string' ? s.subtitle : undefined,
          bullets: toStrArr(s.bullets),
          callout: typeof s.callout === 'string' ? s.callout : undefined,
          leftTitle: typeof s.leftTitle === 'string' ? s.leftTitle : undefined,
          leftBullets: toStrArr(s.leftBullets),
          rightTitle: typeof s.rightTitle === 'string' ? s.rightTitle : undefined,
          rightBullets: toStrArr(s.rightBullets),
          metrics,
          summary: typeof s.summary === 'string' ? s.summary : undefined,
          takeaways: toStrArr(s.takeaways),
          nextSteps: toStrArr(s.nextSteps),
          notes: typeof s.notes === 'string' ? s.notes : undefined,
        }
      })

    if (slides.length > 0) {
      return {
        title: parsed.title.trim() || fallbackTitle,
        subtitle: typeof parsed.subtitle === 'string' ? parsed.subtitle.trim() : undefined,
        author: typeof parsed.author === 'string' ? parsed.author.trim() : '随记 · DSH',
        date: typeof parsed.date === 'string' ? parsed.date.trim() : new Date().toISOString().slice(0, 10),
        theme:
          parsed.theme === 'slate' || parsed.theme === 'cobalt' || parsed.theme === 'porcelain'
            ? parsed.theme
            : 'porcelain',
        slides,
      }
    }
  }
  return markdownToPptSpec(fallbackTitle, rawReply)
}

export class SuijiSessionManager {
  constructor(private vault: KnowledgeVault) {}

  async listSessions(
    scopeKey = 'vault:global',
    activeId: string | null = null,
    unreadIds?: ReadonlySet<string>,
  ): Promise<HistorySessionItem[]> {
    const api = window.DSHApp?.agent
    if (!api?.listSessions) return []
    try {
      const res = await api.listSessions(scopeKey ? { scopeKey } : undefined)
      const list = Array.isArray(res?.sessions)
        ? res.sessions
        : Array.isArray(res?.items)
          ? res.items
          : []
      return normalizeSessions(list, activeId, unreadIds)
    } catch {
      return []
    }
  }

  async loadSessionMessages(sessionId: string): Promise<{
    messages: ChatMessage[]
    title?: string
    timeline?: unknown
    running: boolean
    state?: Record<string, unknown> | null
  }> {
    const api = window.DSHApp?.agent
    const loader = api?.getSessionMessages || api?.getMessages
    if (!loader) return { messages: [], timeline: null, running: false, state: null }
    try {
      const res = await loader(sessionId, { maxMessages: 80 })
      const normalized = normalizeAgentMessages(res?.messages || [])
      const merged = mergeSessionMessageAttachments(sessionId, normalized)
      const stateObj = (res?.state && typeof res.state === 'object' ? res.state : null) as
        | Record<string, unknown>
        | null
      const running = Boolean(
        res?.running ?? stateObj?.running ?? stateObj?.busy ?? stateObj?.active,
      )
      return {
        messages: merged,
        title: res?.title ? formatSessionTitle(res.title, '随记 AI 对话') : undefined,
        timeline: res?.timeline ?? null,
        running,
        state: stateObj,
      }
    } catch {
      return { messages: [], timeline: null, running: false, state: null }
    }
  }

  async getSessionRunningState(sessionId: string): Promise<boolean> {
    const api = window.DSHApp?.agent
    if (!api?.getState || !sessionId) return false
    try {
      const res = await api.getState(sessionId)
      const st = res?.state
      return Boolean(res?.running ?? st?.running ?? st?.busy ?? st?.active)
    } catch {
      return false
    }
  }

  async createHiddenSession(opts: {
    scopeKey?: string
    title: string
    model?: DuiModelSelection | null
  }): Promise<string> {
    const api = window.DSHApp?.agent
    if (!api?.createSession) {
      throw new Error('DSH Agent 会话服务未连接，请确认 DeepSeek Harness 正在运行。')
    }
    const created = await api.createSession({
      preset: 'ptc',
      hidden: true,
      scopeKey: opts.scopeKey || 'vault:global',
      title: formatSessionTitle(opts.title, '随记对话'),
      cwd: this.vault.getVaultDiskPath() || undefined,
      role: 'primary',
      ...(opts.model ? { model: opts.model } : {}),
    })
    const sid = String(created?.sessionId || created?.id || '')
    if (!sid) throw new Error('无法创建对话会话。')
    return sid
  }

  async selectSessionModel(sessionId: string, model: DuiModelSelection): Promise<void> {
    if (!sessionId || !window.DSHApp?.agent?.selectModel) return
    await window.DSHApp.agent.selectModel(sessionId, model).catch(() => {})
  }

  async renameSession(sessionId: string, nextTitle: string): Promise<void> {
    const clean = formatSessionTitle(nextTitle, '随记对话')
    if (window.DSHApp?.agent?.updateSession) {
      await window.DSHApp.agent.updateSession(sessionId, { title: clean }).catch(() => {})
    }
  }

  async togglePinSession(sessionId: string, pinned: boolean): Promise<void> {
    if (window.DSHApp?.agent?.updateSession) {
      await window.DSHApp.agent.updateSession(sessionId, { pinned }).catch(() => {})
    }
  }

  async deleteSession(sessionId: string): Promise<void> {
    clearSessionMessageAttachments(sessionId)
    if (window.DSHApp?.agent?.deleteSession) {
      await window.DSHApp.agent.deleteSession(sessionId).catch(() => {})
    }
  }

  async cancelSession(sessionId: string): Promise<void> {
    if (window.DSHApp?.agent?.cancel) {
      await window.DSHApp.agent.cancel(sessionId).catch(() => {})
    }
  }

  async steerOrQueueInSession(opts: {
    sessionId: string
    mode: 'steer' | 'queue'
    userText: string
    attachments: ContextAttachment[]
    activeNoteId?: string | null
  }): Promise<void> {
    const api = window.DSHApp?.agent
    if (!api) throw new Error('DSH Agent 服务不可用。')
    const promptText = await this.composeGroundedPrompt(
      opts.userText,
      opts.attachments,
      opts.activeNoteId,
    )
    if (opts.mode === 'steer') {
      if (api.steer) {
        await api.steer(opts.sessionId, promptText)
        return
      }
      if (api.prompt) {
        await api.prompt(opts.sessionId, { text: promptText, mode: 'steer' })
        return
      }
    } else {
      if (api.queue) {
        await api.queue(opts.sessionId, promptText)
        return
      }
      if (api.prompt) {
        await api.prompt(opts.sessionId, { text: promptText, mode: 'queue' })
        return
      }
    }
    throw new Error('当前 DSH Bridge 不支持插话或排队指令。')
  }

  async attachRunningSession(
    sessionId: string,
    opts: {
      streamAssistantId?: string
      onStreamUpdate?: (update: LiveStreamUpdate) => void
      signal?: AbortSignal
    } = {},
  ): Promise<{
    sessionId: string
    messages: ChatMessage[]
    timeline?: unknown
    wasRunning: boolean
  }> {
    const api = window.DSHApp?.agent
    if (!api || !sessionId) {
      return { sessionId, messages: [], timeline: null, wasRunning: false }
    }

    let unsub: (() => void) | null = null
    if (opts.onStreamUpdate && api.subscribe) {
      const tracker = createLiveSessionStreamTracker(
        opts.streamAssistantId || createId('a'),
        opts.onStreamUpdate,
      )
      unsub = api.subscribe(sessionId, (ev) => {
        if (!opts.signal?.aborted) tracker.handleEvent(ev)
      })
    }

    const abortHandler = () => {
      if (unsub) {
        try {
          unsub()
        } catch {
          // ignore
        }
        unsub = null
      }
    }
    opts.signal?.addEventListener('abort', abortHandler, { once: true })

    try {
      if (api.wait) {
        await api.wait(sessionId, { timeoutMs: 240000 }).catch(() => {})
      } else {
        const deadline = Date.now() + 240000
        while (!opts.signal?.aborted && Date.now() < deadline) {
          const stillRunning = await this.getSessionRunningState(sessionId)
          if (!stillRunning) break
          await new Promise((r) => setTimeout(r, 1500))
        }
      }
    } finally {
      opts.signal?.removeEventListener('abort', abortHandler)
      if (unsub) {
        try {
          unsub()
        } catch {
          // ignore
        }
      }
    }

    const finalLoaded = await this.loadSessionMessages(sessionId)
    return {
      sessionId,
      messages: finalLoaded.messages,
      timeline: finalLoaded.timeline ?? null,
      wasRunning: true,
    }
  }

  async sendPromptInSession(opts: {
    sessionId: string | null
    scopeKey?: string
    userText: string
    attachments: ContextAttachment[]
    activeNoteId?: string | null
    model?: DuiModelSelection | null
    streamAssistantId?: string
    onSessionCreated?: (sessionId: string) => void
    onStreamUpdate?: (update: LiveStreamUpdate) => void
  }): Promise<{ sessionId: string; replyText: string; messages: ChatMessage[]; timeline?: unknown }> {
    const api = window.DSHApp?.agent
    if (!api?.askAndWait) {
      throw new Error('DSH Agent 服务不可用。')
    }

    const isNew = !opts.sessionId
    const cleanTitle = formatSessionTitle(opts.userText, '随记对话')
    let sid = opts.sessionId
    if (!sid) {
      sid = await this.createHiddenSession({
        scopeKey: opts.scopeKey || 'vault:global',
        title: cleanTitle,
        model: opts.model,
      })
      opts.onSessionCreated?.(sid)
    }

    const promptText = await this.composeGroundedPrompt(opts.userText, opts.attachments, opts.activeNoteId)

    let unsub: (() => void) | null = null
    if (opts.onStreamUpdate && api.subscribe) {
      const tracker = createLiveSessionStreamTracker(
        opts.streamAssistantId || createId('a'),
        opts.onStreamUpdate,
      )
      unsub = api.subscribe(sid, (ev) => tracker.handleEvent(ev))
    }

    let waited: Awaited<ReturnType<NonNullable<typeof api.askAndWait>>>
    try {
      waited = await api.askAndWait(sid, promptText, { timeoutMs: 240000 })
    } finally {
      if (unsub) {
        try {
          unsub()
        } catch {
          // ignore
        }
      }
    }

    if (api.updateSession) {
      const preview = stripSystemReminders(waited.replyText || '', { unwrapUserWrapper: false })
        .replace(/\s+/g, ' ')
        .slice(0, 96)
      void api
        .updateSession(sid, isNew ? { title: cleanTitle, preview } : { preview })
        .catch(() => {})
    }

    const loaded = await this.loadSessionMessages(sid)
    const messages =
      loaded.messages.length > 0
        ? loaded.messages
        : mergeSessionMessageAttachments(sid, [
            { id: createId('u'), role: 'user' as const, text: opts.userText, createdAt: Date.now() },
            { id: createId('a'), role: 'assistant' as const, text: waited.replyText || '', createdAt: Date.now() },
          ])

    return {
      sessionId: sid,
      replyText: waited.replyText || '',
      messages,
      timeline: loaded.timeline ?? null,
    }
  }

  private async composeGroundedPrompt(
    userText: string,
    attachments: ContextAttachment[],
    activeNoteId?: string | null,
  ): Promise<string> {
    const allReady = this.vault.getIndex().items.filter((i) => i.status === 'ready')
    const catalogLines = allReady
      .slice(0, 40)
      .map((it) => `- [[${it.title}]]（路径：${it.notePath}，标签：${it.tags.join('/') || '无'}）`)
      .join('\n')

    const attachmentBlocks = attachments
      .map((a, idx) => `--- 附加参考 #${idx + 1}（${a.label}）---\n${a.content.slice(0, 9000)}`)
      .join('\n\n')

    let activeNoteBlock = ''
    if (activeNoteId && !attachments.some((a) => a.noteId === activeNoteId)) {
      const activeItem = this.vault.getItemById(activeNoteId)
      if (activeItem) {
        const body = await this.vault.getNoteContent(activeItem)
        activeNoteBlock = `【当前正在阅读的笔记：[[${activeItem.title}]] (${activeItem.notePath})】\n${body.slice(0, 8000)}\n\n`
      }
    }

    const retrieved = await this.vault.retrieveRelevantNotes(userText, {
      maxItems: attachments.length > 0 ? 3 : 6,
      maxChars: attachments.length > 0 ? 12000 : 18000,
    })

    const retrievedBlocks = retrieved
      .filter((r) => r.item.id !== activeNoteId && !attachments.some((a) => a.noteId === r.item.id))
      .map((r) => `=== 知识库笔记 [[${r.item.title}]] ===\n${r.content}`)
      .join('\n\n')

    return `你是「随记」Obsidian 双向链接知识库的统一智能 Agent 助手（集知识问答、快速记录入库、网页/文件转写与深度写作为一体）。
当前 Obsidian 工作区路径：${this.vault.getVaultDiskPath()}
工作区目录索引（共 ${allReady.length} 篇 .md 笔记）：
${catalogLines || '（当前工作区为空）'}

${activeNoteBlock}${attachmentBlocks ? `【用户拖入/划词附加的重点上下文】\n${attachmentBlocks}\n\n` : ''}${
      retrievedBlocks ? `【自动检索到的高相关笔记】\n${retrievedBlocks}\n\n` : ''
    }${buildUnifiedSuijiAgentRules()}

${USER_PROMPT_MARKER}${userText}`
  }

  async compileWordSpec(opts: {
    topicPrompt: string
    sourceText?: string
    attachments?: ContextAttachment[]
  }): Promise<WordDocumentSpec> {
    const retrieved = await this.vault.retrieveRelevantNotes(opts.topicPrompt, { maxItems: 6, maxChars: 22000 })
    const context = [
      opts.sourceText ? `【基础文稿】\n${opts.sourceText.slice(0, 14000)}` : '',
      ...(opts.attachments || []).map((a) => `【附加材料：${a.label}】\n${a.content.slice(0, 6000)}`),
      ...retrieved.map((r) => `【笔记：${r.item.title}】\n${r.content.slice(0, 5000)}`),
    ]
      .filter(Boolean)
      .join('\n\n')

    const llm = window.DSHApp?.llm
    if (!llm?.complete) {
      return markdownToWordSpec(opts.topicPrompt.slice(0, 32) || '随记研究报告', opts.sourceText || context)
    }

    const res = await llm.complete({
      role: 'primary',
      system: '你是专业 Word 文档架构师。请严格输出一个合法 JSON 对象用于生成标准 .docx 报告。',
      prompt: `${context}\n\n需求：${opts.topicPrompt}\n\n输出 JSON Schema：
{
  "title": "报告主标题",
  "subtitle": "副标题",
  "author": "随记 · DSH",
  "date": "${new Date().toISOString().slice(0, 10)}",
  "abstract": "核心摘要",
  "sections": [
    {
      "heading": "一、章节标题",
      "level": 1,
      "blocks": [
        { "type": "paragraph", "text": "正文段落（支持 **加粗**）" },
        { "type": "callout", "title": "核心结论", "text": "重点提炼" },
        { "type": "bullet_list", "items": ["要点1", "要点2"] },
        { "type": "table", "headers": ["维度", "说明"], "rows": [["项A", "内容"]] }
      ]
    }
  ]
}`,
      json: true,
    })

    const raw = (res?.text || '').trim()
    return coerceWordSpec(extractJsonBlock(raw), opts.topicPrompt.slice(0, 32) || '随记研究报告', raw)
  }

  async compilePptSpec(opts: {
    topicPrompt: string
    sourceText?: string
    attachments?: ContextAttachment[]
  }): Promise<PptDeckSpec> {
    const retrieved = await this.vault.retrieveRelevantNotes(opts.topicPrompt, { maxItems: 6, maxChars: 22000 })
    const context = [
      opts.sourceText ? `【基础文稿】\n${opts.sourceText.slice(0, 14000)}` : '',
      ...(opts.attachments || []).map((a) => `【附加材料：${a.label}】\n${a.content.slice(0, 6000)}`),
      ...retrieved.map((r) => `【笔记：${r.item.title}】\n${r.content.slice(0, 5000)}`),
    ]
      .filter(Boolean)
      .join('\n\n')

    const llm = window.DSHApp?.llm
    if (!llm?.complete) {
      return markdownToPptSpec(opts.topicPrompt.slice(0, 32) || '随记汇报演示', opts.sourceText || context)
    }

    const res = await llm.complete({
      role: 'primary',
      system: '你是资深 16:9 演示文稿设计师。请严格输出一个合法 JSON 对象用于编译 .pptx 幻灯片。',
      prompt: `${context}\n\n需求：${opts.topicPrompt}\n\n输出 6-9 页 JSON Schema（混合 title / metrics / two-column / content / summary 版式，附带 speaker notes）：
{
  "title": "演示主标题",
  "subtitle": "副标题",
  "author": "随记 · DSH",
  "date": "${new Date().toISOString().slice(0, 10)}",
  "theme": "porcelain",
  "slides": [
    { "layout": "title", "kicker": "BRIEFING", "title": "主标题", "subtitle": "核心定位", "notes": "开场备注" },
    { "layout": "metrics", "kicker": "METRICS", "title": "核心数据", "metrics": [{ "value": "3.2x", "label": "效率", "delta": "对比基线" }], "summary": "结论", "notes": "备注" },
    { "layout": "two-column", "kicker": "COMPARE", "title": "对比分析", "leftTitle": "优势", "leftBullets": ["点1"], "rightTitle": "挑战", "rightBullets": ["点1"], "notes": "备注" },
    { "layout": "content", "kicker": "INSIGHT", "title": "核心洞察", "bullets": ["要点1", "要点2"], "callout": "一句话总结", "notes": "备注" },
    { "layout": "summary", "kicker": "SUMMARY", "title": "结论与行动", "takeaways": ["结论1"], "nextSteps": ["行动1"], "notes": "收尾备注" }
  ]
}`,
      json: true,
    })

    const raw = (res?.text || '').trim()
    return coercePptSpec(extractJsonBlock(raw), opts.topicPrompt.slice(0, 32) || '随记汇报演示', raw)
  }
}
