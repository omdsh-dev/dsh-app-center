/**
 * Real-Time Live Activity Tracker for App Center Build / Iterate Sessions.
 *
 * Subscribes strictly via Cordis global events (`ctx.on(..., { global: true })`)
 * verified against DSH 0.3.0-rc.4 — zero undeclared `ctx.<prop>` reads.
 */
import { basename } from 'node:path'
import type { ExtractedSessionMessage, LiveBuildActivity } from '../shared/types.ts'
import type { DshHostContext } from './types-dsh.ts'

const MAX_TRACKED_SESSIONS = 64
const MAX_RECENT_ACTIONS = 4
const MAX_DETAIL_LEN = 60
const MAX_LIVE_STREAM_CHARS = 24000

interface ActiveToolFrame {
  callId?: string
  toolName: string
  detail?: string
}

interface SessionActivityState {
  startedAt: number
  lastActivityAt: number
  phase: LiveBuildActivity['phase']
  toolName?: string
  detail?: string
  activeTools: number
  activeToolStack: ActiveToolFrame[]
  trackedSubagents: number
  recentActions: string[]
  liveReasoning: string
  liveText: string
  liveReasoningStartedAt?: number
  liveStreamSeq: number
}

function sanitizeShort(input: unknown, maxLen = MAX_DETAIL_LEN): string | undefined {
  if (typeof input !== 'string') return undefined
  const collapsed = input.replace(/[\r\n\t\x00-\x1f]+/g, ' ').replace(/\s+/g, ' ').trim()
  if (!collapsed) return undefined
  return collapsed.length > maxLen ? `${collapsed.slice(0, maxLen - 1)}…` : collapsed
}

function safeBaseName(pathVal: unknown): string | undefined {
  if (typeof pathVal !== 'string' || !pathVal.trim()) return undefined
  const base = basename(pathVal.trim())
  return sanitizeShort(base, 48)
}

function safeCommandSummary(cmdVal: unknown): string | undefined {
  if (typeof cmdVal !== 'string') return undefined
  const firstLine = cmdVal.trim().split(/[\r\n;&|]+/)[0]?.trim()
  if (!firstLine) return undefined
  // Strip leading env assignments (KEY=VAL ...) to avoid leaking secrets
  const tokens = firstLine.split(/\s+/).filter((t) => !/^[A-Za-z_][A-Za-z0-9_]*=/.test(t))
  if (tokens.length === 0) return undefined
  const head = tokens[0]
  const second = tokens[1] && !tokens[1].startsWith('-') ? tokens[1] : undefined
  return sanitizeShort(second ? `${head} ${second}` : head, 44)
}

function safeUrlHostOrQuery(args: Record<string, unknown>): string | undefined {
  const query = args.query ?? args.q ?? args.search
  if (typeof query === 'string' && query.trim()) {
    return sanitizeShort(query, 48)
  }
  const urlVal = args.url ?? args.uri
  if (typeof urlVal === 'string' && urlVal.trim()) {
    try {
      const parsed = new URL(urlVal.trim())
      return sanitizeShort(parsed.hostname, 48)
    } catch {
      return sanitizeShort(urlVal, 40)
    }
  }
  return undefined
}

function parseToolArgs(raw: unknown): Record<string, unknown> {
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    return raw as Record<string, unknown>
  }
  if (typeof raw === 'string' && raw.trim().startsWith('{')) {
    try {
      const parsed = JSON.parse(raw)
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>
      }
    } catch {
      // ignore invalid partial JSON
    }
  }
  return {}
}

export function extractSanitizedToolDetail(
  toolName: string,
  rawArgs: unknown,
): string | undefined {
  const name = toolName.toLowerCase()
  const args = parseToolArgs(rawArgs)

  if (
    name.includes('write') ||
    name.includes('edit') ||
    name.includes('read') ||
    name.includes('fs') ||
    name.includes('file') ||
    name.includes('glob') ||
    name.includes('grep') ||
    name.includes('patch')
  ) {
    return (
      safeBaseName(args.path ?? args.file_path ?? args.filePath ?? args.target ?? args.filename) ??
      sanitizeShort(args.pattern ?? args.query, 44)
    )
  }

  if (name.includes('bash') || name.includes('shell') || name.includes('pwsh') || name.includes('exec')) {
    return safeCommandSummary(args.command ?? args.cmd ?? args.script)
  }

  if (name.includes('web') || name.includes('fetch') || name.includes('search')) {
    return safeUrlHostOrQuery(args)
  }

  if (name.includes('subagent')) {
    return sanitizeShort(args.description ?? args.name ?? args.role ?? args.title, 48)
  }

  if (name === 'run_code') {
    return sanitizeShort(args.description ?? args.label, 48)
  }

  return sanitizeShort(args.title ?? args.description ?? args.name, 44)
}

export class LiveActivityTracker {
  private readonly sessions = new Map<string, SessionActivityState>()

  attach(ctx: DshHostContext): () => void {
    const disposers: Array<() => void> = []

    if (typeof ctx.on === 'function') {
      const offEvent = ctx.on(
        'session/event',
        (session: unknown, event: unknown) => {
          const sid = this.extractSessionId(session, event)
          if (sid && event && typeof event === 'object') {
            this.handleSessionEvent(sid, event as Record<string, unknown>)
          }
        },
        { global: true },
      )
      if (typeof offEvent === 'function') disposers.push(offEvent)

      const offStream = ctx.on(
        'agent/assistant-stream',
        (payload: unknown) => {
          if (!payload || typeof payload !== 'object') return
          const rec = payload as Record<string, unknown>
          const agent = rec.agent as Record<string, unknown> | undefined
          const sid = this.extractSessionId(agent?.session ?? rec.session, rec)
          const frame = (rec.frame && typeof rec.frame === 'object' ? rec.frame : rec) as Record<
            string,
            unknown
          >
          if (sid) {
            this.handleAssistantStream(sid, frame)
          }
        },
        { global: true },
      )
      if (typeof offStream === 'function') disposers.push(offStream)
    }

    return () => {
      for (const off of disposers.splice(0)) {
        try {
          off()
        } catch {
          // ignore
        }
      }
      this.sessions.clear()
    }
  }

  private extractSessionId(session: unknown, fallback?: unknown): string | null {
    if (session && typeof session === 'object') {
      const s = session as Record<string, unknown>
      if (typeof s.id === 'string' && s.id) return s.id
      if (typeof s.sessionId === 'string' && s.sessionId) return s.sessionId
    }
    if (fallback && typeof fallback === 'object') {
      const f = fallback as Record<string, unknown>
      if (typeof f.sessionId === 'string' && f.sessionId) return f.sessionId
    }
    return null
  }

  private getOrCreate(sessionId: string, now: number): SessionActivityState {
    const existing = this.sessions.get(sessionId)
    if (existing) return existing

    // Bound map size to MAX_TRACKED_SESSIONS (evict oldest lastActivityAt)
    if (this.sessions.size >= MAX_TRACKED_SESSIONS) {
      let oldestKey: string | null = null
      let oldestTs = Infinity
      for (const [key, val] of this.sessions.entries()) {
        if (val.lastActivityAt < oldestTs) {
          oldestTs = val.lastActivityAt
          oldestKey = key
        }
      }
      if (oldestKey) this.sessions.delete(oldestKey)
    }

    const created: SessionActivityState = {
      startedAt: now,
      lastActivityAt: now,
      phase: 'thinking',
      activeTools: 0,
      activeToolStack: [],
      trackedSubagents: 0,
      recentActions: [],
      liveReasoning: '',
      liveText: '',
      liveStreamSeq: 0,
    }
    this.sessions.set(sessionId, created)
    return created
  }

  private resetLiveStreamBuffer(state: SessionActivityState): void {
    state.liveReasoning = ''
    state.liveText = ''
    state.liveReasoningStartedAt = undefined
  }

  private appendCapped(current: string, delta: string): string {
    if (!delta) return current
    if (current.length >= MAX_LIVE_STREAM_CHARS) return current
    const remaining = MAX_LIVE_STREAM_CHARS - current.length
    return current + (delta.length > remaining ? delta.slice(0, remaining) : delta)
  }

  private extractStreamDelta(frame: Record<string, unknown>): { reasoning: string; text: string } {
    const rawChunk = frame.chunk !== undefined ? frame.chunk : frame
    if (typeof rawChunk === 'string') return { reasoning: '', text: rawChunk }
    if (!rawChunk || typeof rawChunk !== 'object') return { reasoning: '', text: '' }
    const rec = rawChunk as Record<string, unknown>
    const cType = typeof rec.type === 'string' ? rec.type.toLowerCase() : ''
    const cKind = typeof rec.kind === 'string' ? rec.kind.toLowerCase() : ''
    const isReasoning =
      cType === 'reasoning-delta' ||
      cType === 'thinking-delta' ||
      cType === 'reasoning' ||
      cType === 'thinking' ||
      cKind === 'reasoning' ||
      cKind === 'thinking'

    if (isReasoning) {
      const val =
        typeof rec.delta === 'string'
          ? rec.delta
          : typeof rec.text === 'string'
            ? rec.text
            : typeof rec.thinking === 'string'
              ? rec.thinking
              : typeof rec.reasoning === 'string'
                ? rec.reasoning
                : rec.delta && typeof rec.delta === 'object' && typeof (rec.delta as Record<string, unknown>).text === 'string'
                  ? String((rec.delta as Record<string, unknown>).text)
                  : typeof rec.content === 'string'
                    ? rec.content
                    : ''
      return { reasoning: val, text: '' }
    }

    if (
      (typeof rec.reasoning === 'string' || typeof rec.thinking === 'string') &&
      typeof rec.delta !== 'string' &&
      typeof rec.text !== 'string'
    ) {
      return {
        reasoning: typeof rec.reasoning === 'string' ? rec.reasoning : String(rec.thinking),
        text: '',
      }
    }

    if (
      cType === 'text-delta' ||
      cType === 'output_text.delta' ||
      cType === 'text' ||
      cType === 'chunk' ||
      !cType
    ) {
      const val =
        typeof rec.delta === 'string'
          ? rec.delta
          : typeof rec.text === 'string'
            ? rec.text
            : rec.delta && typeof rec.delta === 'object' && typeof (rec.delta as Record<string, unknown>).text === 'string'
              ? String((rec.delta as Record<string, unknown>).text)
              : typeof rec.content === 'string'
                ? rec.content
                : ''
      return { reasoning: '', text: val }
    }

    return { reasoning: '', text: '' }
  }

  private pushRecentAction(state: SessionActivityState, label: string): void {
    const clean = sanitizeShort(label, MAX_DETAIL_LEN)
    if (!clean) return
    if (state.recentActions[state.recentActions.length - 1] === clean) return
    state.recentActions.push(clean)
    if (state.recentActions.length > MAX_RECENT_ACTIONS) {
      state.recentActions.splice(0, state.recentActions.length - MAX_RECENT_ACTIONS)
    }
  }

  handleAssistantStream(sessionId: string, frame: Record<string, unknown>, now = Date.now()): void {
    const st = this.getOrCreate(sessionId, now)
    st.lastActivityAt = now
    if (st.phase === 'idle') {
      st.startedAt = now
      st.phase = 'thinking'
    } else if (st.activeTools === 0 && st.phase !== 'approval' && st.phase !== 'question') {
      st.phase = 'thinking'
    }
    if (frame.type === 'start') {
      this.resetLiveStreamBuffer(st)
      st.liveStreamSeq += 1
      if (st.activeTools === 0) {
        st.toolName = undefined
        st.detail = undefined
      }
      return
    }
    const { reasoning, text } = this.extractStreamDelta(frame)
    if (reasoning) {
      if (st.liveReasoningStartedAt === undefined) {
        st.liveReasoningStartedAt = now
      }
      st.liveReasoning = this.appendCapped(st.liveReasoning, reasoning)
    }
    if (text) {
      st.liveText = this.appendCapped(st.liveText, text)
    }
  }

  handleSessionEvent(sessionId: string, event: Record<string, unknown>, now = Date.now()): void {
    const evType = typeof event.type === 'string' ? event.type : ''
    if (!evType) return

    const st = this.getOrCreate(sessionId, now)
    st.lastActivityAt = now
    const data = (event.data && typeof event.data === 'object'
      ? event.data
      : event) as Record<string, unknown>

    switch (evType) {
      case 'turn/start':
      case 'turn/started': {
        if (st.phase === 'idle') {
          st.startedAt = now
        }
        st.phase = 'thinking'
        st.activeTools = 0
        st.activeToolStack = []
        st.toolName = undefined
        st.detail = undefined
        this.resetLiveStreamBuffer(st)
        st.liveStreamSeq += 1
        break
      }

      case 'turn/end':
      case 'turn/ended':
      case 'turn/completed': {
        st.phase = 'idle'
        st.activeTools = 0
        st.activeToolStack = []
        st.trackedSubagents = 0
        st.toolName = undefined
        st.detail = undefined
        this.resetLiveStreamBuffer(st)
        break
      }

      case 'step/start':
      case 'step/started':
      case 'assistant/attempt': {
        if (st.phase === 'idle') st.startedAt = now
        this.resetLiveStreamBuffer(st)
        st.liveStreamSeq += 1
        if (st.activeTools === 0 && st.phase !== 'approval' && st.phase !== 'question') {
          st.phase = st.trackedSubagents > 0 ? 'subagent' : 'thinking'
        }
        break
      }

      case 'tool/call':
      case 'tool/ptc-dispatch-start': {
        if (st.phase === 'idle') st.startedAt = now
        const rawToolName =
          data.name ?? data.toolName ?? data.tool ?? event.name ?? event.toolName ?? 'tool'
        const toolName = sanitizeShort(String(rawToolName), 40) ?? 'tool'
        const rawArgs = data.args ?? data.arguments ?? data.input ?? data.params ?? event.args
        const detail = extractSanitizedToolDetail(toolName, rawArgs)
        const rawCallId = data.subCallId ?? data.callId ?? data.toolCallId ?? data.id ?? event.callId
        const callId = typeof rawCallId === 'string' && rawCallId.trim() ? rawCallId.trim() : undefined

        st.activeTools += 1
        st.activeToolStack.push({ callId, toolName, detail })
        st.toolName = toolName
        st.detail = detail
        st.phase = toolName.toLowerCase().includes('subagent') ? 'subagent' : 'tool'
        this.pushRecentAction(st, detail ? `${toolName} · ${detail}` : toolName)
        break
      }

      case 'tool/result':
      case 'tool/ptc-dispatch': {
        st.activeTools = Math.max(0, st.activeTools - 1)
        const rawCallId = data.subCallId ?? data.callId ?? data.toolCallId ?? data.id ?? event.callId
        const callId = typeof rawCallId === 'string' && rawCallId.trim() ? rawCallId.trim() : undefined
        const rawToolName = data.name ?? data.toolName ?? event.name ?? event.toolName
        const toolName = typeof rawToolName === 'string' ? sanitizeShort(rawToolName, 40) : undefined
        if (st.activeToolStack.length > 0) {
          let popIdx = -1
          if (callId) {
            for (let i = st.activeToolStack.length - 1; i >= 0; i -= 1) {
              if (st.activeToolStack[i].callId === callId) {
                popIdx = i
                break
              }
            }
          }
          if (popIdx === -1 && toolName) {
            for (let i = st.activeToolStack.length - 1; i >= 0; i -= 1) {
              if (st.activeToolStack[i].toolName === toolName) {
                popIdx = i
                break
              }
            }
          }
          if (popIdx === -1) popIdx = st.activeToolStack.length - 1
          st.activeToolStack.splice(popIdx, 1)
        }
        if (st.activeTools === 0 && st.phase !== 'approval' && st.phase !== 'question') {
          st.phase = st.trackedSubagents > 0 ? 'subagent' : 'thinking'
          st.toolName = undefined
          st.detail = undefined
        } else if (st.activeToolStack.length > 0 && st.phase !== 'approval' && st.phase !== 'question') {
          const top = st.activeToolStack[st.activeToolStack.length - 1]
          st.toolName = top.toolName
          st.detail = top.detail
          st.phase = top.toolName.toLowerCase().includes('subagent') ? 'subagent' : 'tool'
        }
        break
      }

      case 'subagent/start': {
        if (st.phase === 'idle') st.startedAt = now
        st.trackedSubagents += 1
        const subName = sanitizeShort(data.name ?? data.description ?? data.role, 40)
        if (st.activeTools === 0) {
          st.phase = 'subagent'
          st.toolName = 'subagent'
          st.detail = subName
        }
        this.pushRecentAction(st, subName ? `subagent · ${subName}` : 'subagent')
        break
      }

      case 'subagent/end': {
        st.trackedSubagents = Math.max(0, st.trackedSubagents - 1)
        if (st.trackedSubagents === 0 && st.activeTools === 0 && st.phase === 'subagent') {
          st.phase = 'thinking'
          st.toolName = undefined
          st.detail = undefined
        }
        break
      }

      case 'approval/asked': {
        if (st.phase === 'idle') st.startedAt = now
        const rawToolName = data.toolName ?? data.name ?? event.toolName
        const toolName = typeof rawToolName === 'string' ? sanitizeShort(rawToolName, 40) : undefined
        const reason = sanitizeShort(data.reason ?? event.reason, MAX_DETAIL_LEN)
        st.phase = 'approval'
        st.toolName = toolName
        st.detail = reason
        this.pushRecentAction(st, toolName ? `approval · ${toolName}` : 'approval')
        break
      }

      case 'approval/decided': {
        if (st.phase === 'approval') {
          st.phase = st.activeTools > 0 ? 'tool' : st.trackedSubagents > 0 ? 'subagent' : 'thinking'
          if (st.activeTools === 0) {
            st.toolName = undefined
            st.detail = undefined
          }
        }
        break
      }

      case 'assistant/message': {
        this.resetLiveStreamBuffer(st)
        if (st.activeTools === 0 && st.phase !== 'approval' && st.phase !== 'question' && st.phase !== 'idle') {
          st.phase = st.trackedSubagents > 0 ? 'subagent' : 'thinking'
        }
        break
      }

      default:
        break
    }
  }

  get(sessionId: string): SessionActivityState | undefined {
    return this.sessions.get(sessionId)
  }

  getLiveStreamMessage(
    sessionId: string,
    now = Date.now(),
  ): ExtractedSessionMessage | null {
    const entry = this.sessions.get(sessionId)
    if (!entry) return null
    const reasoning = entry.liveReasoning.trim()
    const text = entry.liveText
    if (!reasoning && !text.trim()) return null
    const reasoningDurationMs =
      reasoning && entry.liveReasoningStartedAt !== undefined && now >= entry.liveReasoningStartedAt
        ? Math.round(now - entry.liveReasoningStartedAt)
        : undefined
    return {
      id: `live-stream-${sessionId}-${entry.liveStreamSeq}`,
      role: 'assistant',
      text,
      ...(reasoning ? { reasoning } : {}),
      ...(reasoningDurationMs !== undefined ? { reasoningDurationMs } : {}),
      streaming: true,
    }
  }

  snapshot(
    sessionId: string,
    opts: {
      running: boolean
      activeSubagents: number
      pendingInput?: Array<'approval' | 'question' | 'other'>
      now?: number
    },
  ): LiveBuildActivity {
    const entry = this.sessions.get(sessionId)
    const now = opts.now ?? Date.now()
    const pendingInput = opts.pendingInput ?? []
    const activeSubagents = Math.max(opts.activeSubagents, entry?.trackedSubagents ?? 0)

    let phase: LiveBuildActivity['phase']
    if (pendingInput.includes('approval')) {
      phase = 'approval'
    } else if (pendingInput.includes('question')) {
      phase = 'question'
    } else if (!opts.running) {
      phase = 'idle'
    } else if (activeSubagents > 0 && entry?.phase !== 'tool') {
      phase = 'subagent'
    } else if (entry && entry.phase !== 'idle') {
      phase = entry.phase
    } else {
      phase = 'thinking'
    }

    const elapsedMs =
      opts.running && entry?.startedAt ? Math.max(0, now - entry.startedAt) : undefined

    return {
      phase,
      toolName: phase === 'idle' ? undefined : entry?.toolName,
      detail: phase === 'idle' ? undefined : entry?.detail,
      activeSubagents,
      elapsedMs,
      lastActivityAt: entry?.lastActivityAt,
      recentActions: entry?.recentActions.length ? [...entry.recentActions] : undefined,
    }
  }
}

/**
 * Append an in-flight streaming assistant draft (live reasoning / text) to polled
 * `ExtractedSessionMessage[]` without duplicating an already-committed tail message.
 */
export function appendLiveStreamDraft(
  messages: ExtractedSessionMessage[],
  draft: ExtractedSessionMessage | null,
): ExtractedSessionMessage[] {
  if (!draft) return messages
  const last = messages[messages.length - 1]
  if (last && last.role === 'assistant') {
    const sameText = Boolean(draft.text.trim()) && last.text.trim() === draft.text.trim()
    const sameReasoning =
      Boolean(draft.reasoning?.trim()) &&
      (last.reasoning?.trim() ?? '') === (draft.reasoning?.trim() ?? '')
    if (sameText || (sameReasoning && !draft.text.trim())) {
      return messages
    }
  }
  return [...messages, draft]
}
