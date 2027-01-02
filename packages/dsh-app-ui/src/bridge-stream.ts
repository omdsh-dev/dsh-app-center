/**
 * Unified Bridge WebSocket Stream Tracker (`createBridgeStreamTracker`).
 *
 * Parses ALL DSH Bridge session WebSocket envelopes into a normalized `ChatMessage` +
 * `LiveActivityState` + `timeline` snapshot so every built-in and user APP shares one
 * battle-tested stream state machine:
 *   - `{ type: 'event', event: { type: 'tool/call' | 'tool/result' | 'tool/ptc-dispatch-start' | 'tool/ptc-dispatch' | 'turn/start' | 'turn/end' | 'step/start' | 'step/end' | 'assistant/message', data } }`
 *   - `{ type: 'delta', chunk }` (text, reasoning/thinking, tool-call, tool-result)
 *   - `{ type: 'text-delta' | 'assistant.delta' }`
 *   - `{ type: 'reasoning-delta' | 'thinking-delta' | 'reasoning' }`
 *   - `{ type: 'message' }`
 *   - `{ type: 'snapshot' }`
 *   - `{ type: 'error' }`
 */
import { liveToolDetail, parsePtcRunCodePayload } from './dsh-process'
import type {
  ChatMessage,
  ChatToolTrace,
  ContextInjectionItem,
  LiveActivityState,
  PtcSubCallTrace,
  TimelineData,
} from './types'

export interface BridgeStreamUpdate {
  message: ChatMessage
  liveActivity: LiveActivityState | null
  timeline?: TimelineData | unknown
  lastEventType?: string
  done?: boolean
}

export interface BridgeStreamTrackerOptions {
  /** Assistant message id for emitted snapshots (defaults to `assistant-live`). */
  messageId?: string
  /** Optional listener invoked whenever stream state changes. */
  onUpdate?: (update: BridgeStreamUpdate) => void
  /** Initial live activity state (defaults to `{ phase: 'thinking' }`). */
  initialActivity?: LiveActivityState | null
  /** Optional clock override for deterministic tests. */
  now?: () => number
}

export interface BridgeStreamTracker {
  /** Feed one raw Bridge WebSocket frame and receive the latest snapshot. */
  handleEvent: (ev: Record<string, unknown>) => BridgeStreamUpdate
  /** Read the current snapshot without mutating state. */
  getSnapshot: () => BridgeStreamUpdate
  /** Reset accumulated state for a new assistant turn. */
  reset: (nextMessageId?: string) => void
  /** Mark the stream as settled (`streaming: false`) and emit the final snapshot. */
  finalize: (overrides?: { text?: string; error?: string }) => BridgeStreamUpdate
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
  fallbackNow: () => number,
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
  return fallbackNow()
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

function extractTextFromBlocks(content: unknown): string {
  if (typeof content === 'string') return content
  if (!Array.isArray(content)) return ''
  const parts: string[] = []
  for (const block of content) {
    if (typeof block === 'string') {
      if (block) parts.push(block)
      continue
    }
    if (!block || typeof block !== 'object') continue
    const rec = block as Record<string, unknown>
    const bType = typeof rec.type === 'string' ? rec.type.toLowerCase() : ''
    if (bType === 'text' || bType === 'output_text' || (!bType && typeof rec.text === 'string')) {
      if (typeof rec.text === 'string' && rec.text) parts.push(rec.text)
    }
  }
  return parts.join('')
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

export function createBridgeStreamTracker(
  options?: BridgeStreamTrackerOptions,
): BridgeStreamTracker
export function createBridgeStreamTracker(
  assistantMessageId: string,
  onUpdate: (update: BridgeStreamUpdate) => void,
): BridgeStreamTracker
export function createBridgeStreamTracker(
  arg1?: string | BridgeStreamTrackerOptions,
  arg2?: (update: BridgeStreamUpdate) => void,
): BridgeStreamTracker {
  const opts: BridgeStreamTrackerOptions =
    typeof arg1 === 'string'
      ? { messageId: arg1, onUpdate: arg2 }
      : arg1 && typeof arg1 === 'object'
        ? arg1
        : {}

  const now = typeof opts.now === 'function' ? opts.now : () => Date.now()
  const onUpdate = typeof opts.onUpdate === 'function' ? opts.onUpdate : undefined
  const defaultInitialActivity: LiveActivityState | null =
    opts.initialActivity !== undefined ? opts.initialActivity : { phase: 'thinking' }

  let assistantMessageId = opts.messageId || 'assistant-live'
  let streamedBuffer = ''
  let streamedReasoning = ''
  let reasoningStartMs: number | undefined
  let streamedReasoningDurationMs: number | undefined
  let streamedDurationMs: number | undefined
  let streamedTurnDurationMs: number | undefined
  let streamedContextInjections: ContextInjectionItem[] | undefined
  let streamedError: string | undefined
  let liveStepStartMs: number | undefined
  let liveTurnStartMs: number | undefined
  let liveActivity: LiveActivityState | null = defaultInitialActivity
    ? { ...defaultInitialActivity }
    : null
  let timeline: TimelineData | unknown = undefined
  let streaming = true
  let done = false
  let lastEventType: string | undefined

  const liveTools: ChatToolTrace[] = []
  const liveToolsById = new Map<string, ChatToolTrace>()
  const liveToolStartedAt = new Map<string, number>()
  const liveSubCallById = new Map<string, { subCall: PtcSubCallTrace; startedAt?: number }>()
  let liveSubCallCounter = 0

  const buildSnapshot = (): BridgeStreamUpdate => {
    const toolsSnapshot =
      liveTools.length > 0
        ? liveTools.map((t) => ({
            ...t,
            ...(t.subCalls ? { subCalls: t.subCalls.map((sc) => ({ ...sc })) } : {}),
          }))
        : undefined
    return {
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
        ...(streamedError ? { error: streamedError } : {}),
        streaming,
      },
      liveActivity: liveActivity ? { ...liveActivity } : null,
      ...(timeline !== undefined ? { timeline } : {}),
      ...(lastEventType ? { lastEventType } : {}),
      done,
    }
  }

  const emit = (): BridgeStreamUpdate => {
    const snap = buildSnapshot()
    if (onUpdate) onUpdate(snap)
    return snap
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
        if (startedAt !== undefined) existing.durationMs = Math.max(0, now() - startedAt)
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
        liveToolStartedAt.set(id, now())
        if (streamedBuffer.trim()) {
          streamedBuffer = ''
        }
      }
    }
    if (trace.status === 'running' || !trace.status) {
      if (reasoningStartMs !== undefined && streamedReasoningDurationMs === undefined) {
        streamedReasoningDurationMs = Math.max(0, now() - reasoningStartMs)
      }
      liveActivity = { phase: 'tool', toolName, detail: enriched.summary }
    }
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
    liveToolStartedAt.set(syntheticId, now())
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
  }

  const markLiveToolResult = (
    callId: string | undefined,
    rawOutput: unknown,
    isError: boolean,
    durationMs?: number,
  ): boolean => {
    const target =
      (callId ? liveToolsById.get(callId) : undefined) ||
      [...liveTools].reverse().find((t) => t.status === 'running')
    if (!target) return false
    target.status = isError ? 'error' : 'done'
    const outStr = stringifyLiveField(rawOutput, 4000)
    if (outStr) target.output = outStr
    if (typeof durationMs === 'number' && Number.isFinite(durationMs)) {
      target.durationMs = durationMs
    } else if (target.durationMs === undefined) {
      const startedAt = liveToolStartedAt.get(target.id)
      if (startedAt !== undefined) target.durationMs = Math.max(0, now() - startedAt)
    }
    if (!liveTools.some((t) => t.status === 'running')) {
      liveActivity = { phase: 'thinking' }
    }
    return true
  }

  const handleEvent = (ev: Record<string, unknown>): BridgeStreamUpdate => {
    if (!ev || typeof ev !== 'object') return buildSnapshot()
    const type = String(ev.type || '')
    lastEventType = type || lastEventType
    let shouldEmit = false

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

      if (chunkType === 'block-start') {
        const blockType = typeof chunk?.blockType === 'string' ? chunk.blockType.toLowerCase() : ''
        if (blockType === 'reasoning' || blockType === 'thinking') {
          if (reasoningStartMs === undefined) reasoningStartMs = liveStepStartMs ?? now()
          if (!liveTools.some((t) => t.status === 'running')) {
            liveActivity = { phase: 'thinking' }
          }
          shouldEmit = true
        } else if (blockType === 'tool-call' || blockType === 'tool_call' || blockType === 'tool_use') {
          const toolName = String(chunk?.toolName || chunk?.name || 'tool')
          const callId = String(chunk?.toolCallId || chunk?.callId || chunk?.id || '')
          upsertLiveTool({ id: callId || undefined, name: toolName, status: 'running' }, chunk?.input ?? chunk?.args)
          shouldEmit = true
        }
      } else if (isReasoningDelta) {
        const delta =
          (typeof ev.reasoning === 'string' && ev.reasoning) ||
          (typeof chunk?.delta === 'string' && chunk.delta) ||
          (typeof chunk?.text === 'string' && chunk.text) ||
          (typeof chunk?.thinking === 'string' && chunk.thinking) ||
          (typeof chunk?.reasoning === 'string' && chunk.reasoning) ||
          (typeof ev.text === 'string' && ev.text) ||
          ''
        if (delta) {
          if (reasoningStartMs === undefined) reasoningStartMs = liveStepStartMs ?? now()
          streamedReasoning += delta
          if (!liveTools.some((t) => t.status === 'running')) {
            liveActivity = { phase: 'thinking' }
          }
          shouldEmit = true
        }
      } else if (
        chunkType === 'tool-call' ||
        chunkType === 'tool_call' ||
        chunkType === 'tool-call-start' ||
        chunkType === 'tool_use' ||
        chunkType === 'tool-input-start'
      ) {
        const toolName = String(chunk?.toolName || chunk?.name || 'tool')
        const callId = String(chunk?.toolCallId || chunk?.callId || chunk?.id || '')
        const rawIn = chunk?.input ?? chunk?.args ?? chunk?.arguments
        upsertLiveTool({ id: callId || undefined, name: toolName, status: 'running' }, rawIn)
        shouldEmit = true
      } else if (chunkType === 'tool-result' || chunkType === 'tool_result') {
        const callId = String(
          chunk?.toolCallId || chunk?.callId || chunk?.tool_use_id || chunk?.id || '',
        )
        shouldEmit = markLiveToolResult(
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
            streamedReasoningDurationMs = Math.max(0, now() - reasoningStartMs)
          }
          streamedBuffer += delta
          shouldEmit = true
        }
      }
    } else if (type === 'text-delta' || type === 'assistant.delta') {
      const delta = String(ev.delta || ev.text || '')
      if (delta) {
        if (reasoningStartMs !== undefined && streamedReasoningDurationMs === undefined) {
          streamedReasoningDurationMs = Math.max(0, now() - reasoningStartMs)
        }
        streamedBuffer += delta
        shouldEmit = true
      }
    } else if (type === 'reasoning-delta' || type === 'thinking-delta' || type === 'reasoning') {
      const delta = String(ev.reasoning || ev.delta || ev.text || '')
      if (delta) {
        if (reasoningStartMs === undefined) reasoningStartMs = liveStepStartMs ?? now()
        streamedReasoning += delta
        if (!liveTools.some((t) => t.status === 'running')) {
          liveActivity = { phase: 'thinking' }
        }
        shouldEmit = true
      }
    } else if (type === 'message') {
      if (typeof ev.reasoning === 'string' && ev.reasoning.trim()) {
        streamedReasoning = ev.reasoning
        shouldEmit = true
      } else if (Array.isArray(ev.content)) {
        const blockReasoning = extractReasoningFromBlocks(ev.content)
        if (blockReasoning && !streamedReasoning) {
          streamedReasoning = blockReasoning
          shouldEmit = true
        }
      }
      const rDur = parseNonNegDurationMs(ev.reasoningDurationMs, ev.reasoning_duration_ms)
      if (rDur !== undefined) {
        streamedReasoningDurationMs = rDur
        shouldEmit = true
      }
      const dDur = parseNonNegDurationMs(ev.durationMs, ev.duration_ms)
      if (dDur !== undefined) {
        streamedDurationMs = dDur
        shouldEmit = true
      }
      const tDur = parseNonNegDurationMs(ev.turnDurationMs, ev.turn_duration_ms)
      if (tDur !== undefined) {
        streamedTurnDurationMs = tDur
        shouldEmit = true
      }
      if (Array.isArray(ev.contextInjections) && ev.contextInjections.length > 0) {
        streamedContextInjections = ev.contextInjections as ContextInjectionItem[]
        shouldEmit = true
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
        shouldEmit = true
      }
      if (typeof ev.text === 'string' && ev.text.trim()) {
        streamedBuffer = ev.text
        shouldEmit = true
      } else if (Array.isArray(ev.content)) {
        const blockText = extractTextFromBlocks(ev.content)
        if (blockText.trim()) {
          streamedBuffer = blockText
          shouldEmit = true
        }
      }
    } else if (type === 'snapshot') {
      const proj = ev.projections as Record<string, unknown> | undefined
      if (proj && proj.timeline !== undefined) {
        timeline = proj.timeline
        shouldEmit = true
      } else if (ev.timeline !== undefined) {
        timeline = ev.timeline
        shouldEmit = true
      }
      // Hydrate in-flight assistantStream baseline if subscribed mid-turn
      const aStream =
        ev.assistantStream && typeof ev.assistantStream === 'object'
          ? (ev.assistantStream as Record<string, unknown>)
          : null
      if (aStream) {
        const content = aStream.content ?? (aStream.message as Record<string, unknown> | undefined)?.content
        if (Array.isArray(content)) {
          const baseReasoning = extractReasoningFromBlocks(content)
          if (baseReasoning && !streamedReasoning) {
            streamedReasoning = baseReasoning
            shouldEmit = true
          }
          const baseText = extractTextFromBlocks(content)
          if (baseText && !streamedBuffer) {
            streamedBuffer = baseText
            shouldEmit = true
          }
        }
      }
    } else if (type === 'event') {
      const outer =
        ev.event && typeof ev.event === 'object' ? (ev.event as Record<string, unknown>) : ev
      const inner =
        outer.event && typeof outer.event === 'object'
          ? (outer.event as Record<string, unknown>)
          : outer
      const innerType = String(inner.type || '').toLowerCase()
      if (innerType) lastEventType = innerType
      const data =
        inner.data && typeof inner.data === 'object'
          ? (inner.data as Record<string, unknown>)
          : inner
      const evTsMs = parseLiveTimestampMs(inner, data, now)

      if (
        innerType === 'turn/start' ||
        innerType === 'turn/started' ||
        innerType === 'turn.start' ||
        innerType === 'turn.started'
      ) {
        liveTurnStartMs = evTsMs
        liveStepStartMs = undefined
        done = false
        streaming = true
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
        done = true
        const reasonObj =
          data.reason && typeof data.reason === 'object'
            ? (data.reason as Record<string, unknown>)
            : null
        const reasonKind =
          typeof reasonObj?.kind === 'string'
            ? reasonObj.kind
            : typeof data.reason === 'string'
              ? data.reason
              : undefined
        if (reasonKind === 'blocked' && !streamedBuffer.trim()) {
          streamedError = '本轮请求被会话门禁拦截（blocked），请重试或新建对话。'
          streaming = false
          liveActivity = null
        } else if (reasonKind === 'error' && !streamedBuffer.trim()) {
          const errObj =
            reasonObj?.error && typeof reasonObj.error === 'object'
              ? (reasonObj.error as Record<string, unknown>)
              : null
          const errMsg =
            typeof errObj?.message === 'string' && errObj.message.trim()
              ? errObj.message.trim()
              : typeof reasonObj?.message === 'string' && reasonObj.message.trim()
                ? reasonObj.message.trim()
                : '本轮对话执行失败，请重试。'
          streamedError = errMsg
          streaming = false
          liveActivity = null
        }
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
        }
        shouldEmit = true
      } else if (innerType === 'tool/ptc-dispatch-start' || innerType === 'tool/ptc-dispatch') {
        handlePtcDispatch(innerType, data, inner, evTsMs)
        shouldEmit = true
      } else if (
        innerType === 'tool/result' ||
        innerType === 'tool-result' ||
        innerType === 'tool_result'
      ) {
        const callId = String(data.toolCallId || data.callId || data.tool_use_id || data.id || '')
        shouldEmit = markLiveToolResult(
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
        shouldEmit = true
      } else if (innerType === 'assistant/message') {
        const msgObj =
          data.message && typeof data.message === 'object'
            ? (data.message as Record<string, unknown>)
            : data
        const blockReasoning = extractReasoningFromBlocks(msgObj.content)
        if (blockReasoning && !streamedReasoning) {
          streamedReasoning = blockReasoning
          shouldEmit = true
        }
        const blockText =
          typeof msgObj.text === 'string' && msgObj.text
            ? msgObj.text
            : extractTextFromBlocks(msgObj.content)
        if (blockText && !streamedBuffer) {
          streamedBuffer = blockText
          shouldEmit = true
        }
      }
    } else if (type === 'tool/ptc-dispatch-start' || type === 'tool/ptc-dispatch') {
      handlePtcDispatch(type, ev, ev, parseLiveTimestampMs(ev, ev, now))
      shouldEmit = true
    } else if (type === 'error') {
      const msg =
        typeof ev.error === 'string'
          ? ev.error
          : typeof ev.message === 'string'
            ? ev.message
            : 'Stream error'
      streamedError = msg
      done = true
      streaming = false
      liveActivity = null
      shouldEmit = true
    } else if (type.includes('tool')) {
      const toolName = String(ev.toolName || ev.name || 'tool')
      const callId = String(ev.toolCallId || ev.callId || ev.id || '')
      if (type.includes('result')) {
        shouldEmit = markLiveToolResult(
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
        shouldEmit = true
      }
    }

    return shouldEmit ? emit() : buildSnapshot()
  }

  const reset = (nextMessageId?: string) => {
    if (nextMessageId) assistantMessageId = nextMessageId
    streamedBuffer = ''
    streamedReasoning = ''
    reasoningStartMs = undefined
    streamedReasoningDurationMs = undefined
    streamedDurationMs = undefined
    streamedTurnDurationMs = undefined
    streamedContextInjections = undefined
    streamedError = undefined
    liveStepStartMs = undefined
    liveTurnStartMs = undefined
    liveActivity = defaultInitialActivity ? { ...defaultInitialActivity } : null
    timeline = undefined
    streaming = true
    done = false
    lastEventType = undefined
    liveTools.length = 0
    liveToolsById.clear()
    liveToolStartedAt.clear()
    liveSubCallById.clear()
    liveSubCallCounter = 0
  }

  const finalize = (overrides?: { text?: string; error?: string }): BridgeStreamUpdate => {
    if (overrides?.text !== undefined) streamedBuffer = overrides.text
    if (overrides?.error !== undefined) streamedError = overrides.error
    streaming = false
    done = true
    liveActivity = null
    return emit()
  }

  return {
    handleEvent,
    getSnapshot: buildSnapshot,
    reset,
    finalize,
  }
}
