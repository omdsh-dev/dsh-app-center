/**
 * Unified Agent Output & Interactive Chat View (`AgentOutputView.tsx`):
 *
 * Serves BOTH:
 *   1. **Build / Iteration Stream Mode** (`mode="build"`):
 *      initial prompt, live activity strip (`MM:SS` tabular timer), auto-collapsing
 *      `TimelineView`, inline Ask & Approval nodes, completion double-tray card,
 *      and docked composer.
 *   2. **Interactive Multi-Turn Chat Mode** (`mode="chat"`):
 *      DSH-aligned turn grouping (`groupChatTurns`) with aggressive concise step folding
 *      (`stepDisplayMode="concise"` + `collapsedReplyMode="final-only"` by default),
 *      expandable tool inspector (`Input`/`Output`/`Duration`/`Status`), collapsible
 *      auto-collapsing `TimelineView`, full LaTeX math + streaming-safe visual blocks,
 *      and defensive `<system-reminder>` stripping.
 *
 * Includes:
 *   - Scalable `SessionHistoryPanel` popover (search, date grouping, pin/unpin,
 *     inline rename, 2-step delete confirmation, scope filters, pagination for 100+ sessions).
 *   - Context Chips Bar above composer (dragged notes, text snippets, PDF region crops).
 *   - Smart non-hijacking auto-scroll with subtle floating `"回到底部"` button.
 *   - Container-query responsive scaling across full desktop, sidebar, and floating widths.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowDownIcon,
  ArrowUpIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  CloseIcon,
  FileTextIcon,
  HistoryIcon,
  ImageIcon,
  LayersIcon,
  PlayIcon,
  PlusIcon,
  QuietSpinner,
  SparklesIcon,
  StopIcon,
  WrenchIcon,
} from './icons'
import { MarkdownRich } from './MarkdownRich'
import { SessionHistoryPanel, formatSessionTitle } from './SessionHistoryPanel'
import { TimelineView } from './TimelineView'
import type {
  AgentCollapsedReplyMode,
  AgentStepDisplayMode,
  ChatMessage,
  ChatToolTrace,
  CitationTarget,
  ContextChipItem,
  DuiLocale,
  GroupedChatEntry,
  HistoryScopeFilterOption,
  HistorySessionItem,
  LiveActivityState,
  QuickPromptItem,
  TurnWorkStep,
  VisualBlockPayload,
} from './types'
import { VoiceButton, type VoiceButtonProps } from './VoiceButton'

export { formatSessionTitle }

/* -------------------------------------------------------------------------- *
 * Universal Message Normalization & Turn Grouping Helpers
 * -------------------------------------------------------------------------- */

/**
 * Strip DSH / agent system-reminder and command metadata tags from message text,
 * including unclosed trailing `<system-reminder>` blocks.
 * When `unwrapUserWrapper` is true (default), also unwraps `【用户问题】` prompt wrappers
 * so user bubbles show clean user questions without injected context boilerplate.
 */
export function stripSystemReminders(
  text: string,
  options?: { unwrapUserWrapper?: boolean },
): string {
  let out = String(text ?? '')
  if (!out) return ''

  out = out
    .replace(/<system-reminder\b[^>]*>[\s\S]*?<\/system-reminder>/gi, '')
    .replace(/<skill_content\b[^>]*>[\s\S]*?<\/skill_content>/gi, '')
    .replace(/<command-message\b[^>]*>[\s\S]*?<\/command-message>/gi, '')
    .replace(/<local-command-stdout\b[^>]*>[\s\S]*?<\/local-command-stdout>/gi, '')
    // Guard against unclosed trailing tags during streaming or truncated logs
    .replace(/<system-reminder\b[^>]*>[\s\S]*$/gi, '')
    .replace(/<skill_content\b[^>]*>[\s\S]*$/gi, '')
    .replace(/<command-message\b[^>]*>[\s\S]*$/gi, '')
    .replace(/<local-command-stdout\b[^>]*>[\s\S]*$/gi, '')

  if (options?.unwrapUserWrapper !== false) {
    const match = /(?:^|\n)\s*【用户问题】\s*[:：]?\s*\n?([\s\S]+)$/.exec(out)
    if (match && match[1].trim().length > 0) {
      out = match[1]
    }
  }

  return out.replace(/\n{3,}/g, '\n\n').trim()
}

function stringifyStructuredField(value: unknown): string | undefined {
  if (value === undefined || value === null || value === '') return undefined
  if (typeof value === 'string') return value
  try {
    return JSON.stringify(value, null, 2)
  } catch {
    return String(value)
  }
}

function normalizeToolStatus(raw: unknown, isError?: boolean): ChatToolTrace['status'] {
  if (isError) return 'error'
  const s = typeof raw === 'string' ? raw.toLowerCase().trim() : ''
  if (s === 'running' || s === 'pending' || s === 'in_progress' || s === 'executing') return 'running'
  if (s === 'error' || s === 'failed' || s === 'rejected') return 'error'
  return 'done'
}

function deriveToolSummary(name: string, inputObj: unknown): string | undefined {
  if (!inputObj || typeof inputObj !== 'object' || Array.isArray(inputObj)) return undefined
  const rec = inputObj as Record<string, unknown>
  const candidateKeys = ['path', 'file_path', 'filePath', 'query', 'command', 'cmd', 'url', 'title', 'pattern', 'name']
  for (const key of candidateKeys) {
    const v = rec[key]
    if (typeof v === 'string' && v.trim()) {
      const compact = v.trim().replace(/\s+/g, ' ')
      return compact.length > 72 ? `${compact.slice(0, 71)}…` : compact
    }
  }
  if (name.toLowerCase().includes('run_code') && typeof rec.code === 'string') {
    const firstLine = rec.code
      .split('\n')
      .map((l) => l.trim())
      .find((l) => l && !l.startsWith('#') && !l.startsWith('//'))
    if (firstLine) return firstLine.length > 72 ? `${firstLine.slice(0, 71)}…` : firstLine
  }
  return undefined
}

function normalizeToolRecord(raw: unknown, fallbackId: string): ChatToolTrace | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null
  const t = raw as Record<string, unknown>
  const fnObj =
    t.function && typeof t.function === 'object' && !Array.isArray(t.function)
      ? (t.function as Record<string, unknown>)
      : null

  const name =
    (typeof t.name === 'string' && t.name.trim()) ||
    (typeof t.toolName === 'string' && t.toolName.trim()) ||
    (typeof fnObj?.name === 'string' && fnObj.name.trim()) ||
    'tool'

  const id =
    (typeof t.id === 'string' && t.id) ||
    (typeof t.callId === 'string' && t.callId) ||
    (typeof t.toolCallId === 'string' && t.toolCallId) ||
    (typeof t.tool_call_id === 'string' && t.tool_call_id) ||
    fallbackId

  const rawInput = t.input ?? t.args ?? t.arguments ?? fnObj?.arguments
  const rawOutput = t.output ?? t.result ?? t.content ?? t.error
  const durationRaw = t.durationMs ?? t.duration_ms ?? t.elapsedMs
  const durationMs = typeof durationRaw === 'number' && Number.isFinite(durationRaw) ? durationRaw : undefined
  const summary =
    (typeof t.summary === 'string' && t.summary.trim()) ||
    deriveToolSummary(name, rawInput)

  return {
    id,
    name,
    ...(summary ? { summary } : {}),
    status: normalizeToolStatus(t.status, Boolean(t.isError ?? t.is_error ?? t.error)),
    ...(durationMs !== undefined ? { durationMs } : {}),
    ...(rawInput !== undefined ? { input: stringifyStructuredField(rawInput) } : {}),
    ...(rawOutput !== undefined ? { output: stringifyStructuredField(rawOutput) } : {}),
  }
}

function normalizeVisualList(raw: unknown): VisualBlockPayload[] | undefined {
  if (!Array.isArray(raw) || raw.length === 0) return undefined
  const out: VisualBlockPayload[] = []
  for (const item of raw) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) continue
    const v = item as Record<string, unknown>
    const kind = v.kind
    if (
      (kind === 'svg' || kind === 'html' || kind === 'diagram' || kind === 'chart' || kind === 'dsh-ui') &&
      typeof v.content === 'string'
    ) {
      out.push({
        kind,
        content: v.content,
        ...(typeof v.title === 'string' ? { title: v.title } : {}),
        ...(typeof v.caption === 'string' ? { caption: v.caption } : {}),
        ...(typeof v.aspectRatio === 'string' ? { aspectRatio: v.aspectRatio } : {}),
        ...(typeof v.height === 'number' ? { height: v.height } : {}),
        ...(typeof v.rawLanguage === 'string' ? { rawLanguage: v.rawLanguage } : {}),
        ...(typeof v.closed === 'boolean' ? { closed: v.closed } : {}),
      })
    }
  }
  return out.length > 0 ? out : undefined
}

/**
 * Universal normalizer for raw agent session message records (usable across Paper Reader,
 * Knowledge Studio, Build Studio, and third-party DSH APPs):
 * - Filters `<system-reminder>`-only / `<skill_content>`-only / `isMeta` user messages.
 * - Unwraps `【用户问题】` user prompt wrappers.
 * - Extracts structured `tools` (with `input`/`output`/`summary`/`status`/`durationMs`),
 *   `reasoning`, `timeline`, and `visuals`, and merges trailing `role: "tool"` result records
 *   into matching preceding tool calls.
 */
export function normalizeAgentSessionMessages(
  records: ReadonlyArray<Record<string, unknown>>,
): ChatMessage[] {
  const result: ChatMessage[] = []
  const toolIndexById = new Map<string, ChatToolTrace>()

  records.forEach((rec, idx) => {
    if (!rec || typeof rec !== 'object') return

    const rawRole = typeof rec.role === 'string' ? rec.role.toLowerCase().trim() : ''
    const isMeta = Boolean(rec.isMeta ?? rec.is_meta ?? rec.meta)

    // Merge standalone tool result records into preceding assistant tool trace
    if (rawRole === 'tool' || rawRole === 'tool_result') {
      const callId =
        (typeof rec.toolCallId === 'string' && rec.toolCallId) ||
        (typeof rec.tool_call_id === 'string' && rec.tool_call_id) ||
        (typeof rec.tool_use_id === 'string' && rec.tool_use_id) ||
        (typeof rec.callId === 'string' && rec.callId) ||
        ''
      const matched = callId ? toolIndexById.get(callId) : undefined
      if (matched) {
        const outputStr = stringifyStructuredField(rec.output ?? rec.content ?? rec.result ?? rec.text)
        if (outputStr) matched.output = outputStr
        if (rec.isError || rec.is_error || rec.error) matched.status = 'error'
        else if (matched.status === 'running') matched.status = 'done'
        const dur = rec.durationMs ?? rec.duration_ms
        if (typeof dur === 'number' && Number.isFinite(dur)) matched.durationMs = dur
      }
      return
    }

    if (rawRole !== 'user' && rawRole !== 'assistant' && rawRole !== 'system') return

    const textParts: string[] = []
    const reasoningParts: string[] = []
    const tools: ChatToolTrace[] = []

    const rawContent = rec.text !== undefined ? rec.text : rec.content
    if (typeof rawContent === 'string') {
      textParts.push(rawContent)
    } else if (Array.isArray(rawContent)) {
      rawContent.forEach((part, pIdx) => {
        if (typeof part === 'string') {
          textParts.push(part)
          return
        }
        if (!part || typeof part !== 'object') return
        const block = part as Record<string, unknown>
        const bType = typeof block.type === 'string' ? block.type.toLowerCase() : ''

        if (bType === 'text' || bType === 'output_text' || bType === 'input_text') {
          if (typeof block.text === 'string') textParts.push(block.text)
        } else if (bType === 'thinking' || bType === 'reasoning') {
          const rText =
            (typeof block.thinking === 'string' && block.thinking) ||
            (typeof block.reasoning === 'string' && block.reasoning) ||
            (typeof block.text === 'string' && block.text) ||
            ''
          if (rText) reasoningParts.push(rText)
        } else if (bType === 'tool_use' || bType === 'tool-call' || bType === 'tool_call') {
          const normalized = normalizeToolRecord(block, `tool-${idx}-${pIdx}`)
          if (normalized) {
            tools.push(normalized)
            toolIndexById.set(normalized.id, normalized)
          }
        } else if (bType === 'tool_result' || bType === 'tool-result') {
          const callId =
            (typeof block.tool_use_id === 'string' && block.tool_use_id) ||
            (typeof block.toolCallId === 'string' && block.toolCallId) ||
            (typeof block.tool_call_id === 'string' && block.tool_call_id) ||
            ''
          const target = callId ? toolIndexById.get(callId) : undefined
          if (target) {
            const outStr = stringifyStructuredField(block.output ?? block.content ?? block.result)
            if (outStr) target.output = outStr
            if (block.is_error || block.isError) target.status = 'error'
            else if (target.status === 'running') target.status = 'done'
          }
        }
      })
    }

    // Top-level reasoning fields
    const topReasoning =
      (typeof rec.reasoning === 'string' && rec.reasoning) ||
      (typeof rec.thinking === 'string' && rec.thinking) ||
      (typeof rec.reasoning_content === 'string' && rec.reasoning_content) ||
      (typeof rec.reasoningContent === 'string' && rec.reasoningContent) ||
      ''
    if (topReasoning) reasoningParts.push(topReasoning)

    // Top-level tools / toolCalls / tool_calls
    const rawToolsList = rec.tools ?? rec.toolCalls ?? rec.tool_calls
    if (Array.isArray(rawToolsList)) {
      rawToolsList.forEach((rawTool, tIdx) => {
        const normalized = normalizeToolRecord(rawTool, `tool-${idx}-t${tIdx}`)
        if (normalized) {
          tools.push(normalized)
          toolIndexById.set(normalized.id, normalized)
        }
      })
    }

    const joinedRawText = textParts.join('\n')
    const cleanText = stripSystemReminders(joinedRawText, {
      unwrapUserWrapper: rawRole === 'user',
    })
    const reasoning = reasoningParts.join('\n\n').trim() || undefined
    const timeline = rec.timeline ?? rec.todoTimeline
    const visuals = normalizeVisualList(rec.visuals)
    const error = typeof rec.error === 'string' && rec.error.trim() ? rec.error.trim() : undefined
    const streaming = Boolean(rec.streaming)

    if (rawRole === 'user') {
      if (isMeta || !cleanText) return
    } else if (rawRole === 'system') {
      if (isMeta || !cleanText) return
    } else {
      // Drop completely empty non-streaming assistant placeholders
      if (
        !cleanText &&
        !reasoning &&
        tools.length === 0 &&
        !timeline &&
        (!visuals || visuals.length === 0) &&
        !error &&
        !streaming
      ) {
        return
      }
    }

    const createdRaw = rec.createdAt ?? rec.created_at ?? rec.timestamp
    const createdAt =
      typeof createdRaw === 'string' || typeof createdRaw === 'number' ? createdRaw : undefined
    const id =
      (typeof rec.id === 'string' && rec.id) ||
      (typeof rec.messageId === 'string' && rec.messageId) ||
      `msg-${idx}`

    result.push({
      id,
      role: rawRole,
      text: cleanText,
      ...(createdAt !== undefined ? { createdAt } : {}),
      ...(streaming ? { streaming: true } : {}),
      ...(tools.length > 0 ? { tools } : {}),
      ...(timeline !== undefined && timeline !== null ? { timeline } : {}),
      ...(visuals ? { visuals } : {}),
      ...(error ? { error } : {}),
      ...(reasoning ? { reasoning } : {}),
      ...(isMeta ? { isMeta: true } : {}),
    })
  })

  return result
}

/**
 * Group consecutive `assistant` messages between user turns into ONE unified `assistant-turn`
 * entry containing chronological `workSteps` (reasoning, intermediate assistant thoughts, tools),
 * turn `timeline`, `finalText`, and deduplicated `finalVisuals`.
 * Defensively strips `<system-reminder>` and drops empty/meta user bubbles without splitting turns.
 */
export function groupChatTurns(messages: readonly ChatMessage[]): GroupedChatEntry[] {
  const entries: GroupedChatEntry[] = []
  let assistantBuf: ChatMessage[] = []

  const flushAssistant = () => {
    if (assistantBuf.length === 0) return

    const batch = assistantBuf
    assistantBuf = []

    const cleanedTexts = batch.map((m) =>
      stripSystemReminders(m.text, { unwrapUserWrapper: false }),
    )
    const turnStreaming = batch.some((m) => Boolean(m.streaming))

    // Find last message index that has non-empty cleaned text
    let lastNonEmptyTextIdx = -1
    for (let i = cleanedTexts.length - 1; i >= 0; i -= 1) {
      if (cleanedTexts[i].length > 0) {
        lastNonEmptyTextIdx = i
        break
      }
    }

    // While actively streaming, if a later message is still running tools with no text yet,
    // treat earlier text as an intermediate work-step thought so `finalText` stays `''` until the answer arrives.
    const hasToolsAfterLastText =
      lastNonEmptyTextIdx >= 0 &&
      batch.slice(lastNonEmptyTextIdx + 1).some((m) => Boolean(m.tools && m.tools.length > 0))
    const finalTextIdx =
      turnStreaming && hasToolsAfterLastText ? -1 : lastNonEmptyTextIdx

    const workSteps: TurnWorkStep[] = []
    let turnTimeline: unknown = undefined
    let turnError: string | undefined = undefined
    let turnCreatedAt: string | number | undefined = undefined
    const seenVisualKeys = new Set<string>()
    const finalVisuals: VisualBlockPayload[] = []

    const addVisuals = (list: VisualBlockPayload[] | undefined) => {
      if (!list) return
      for (const vis of list) {
        const key = `${vis.kind}::${vis.title ?? ''}::${vis.content}`
        if (!seenVisualKeys.has(key)) {
          seenVisualKeys.add(key)
          finalVisuals.push(vis)
        }
      }
    }

    batch.forEach((msg, idx) => {
      if (msg.createdAt !== undefined) turnCreatedAt = msg.createdAt
      if (msg.timeline !== undefined && msg.timeline !== null) turnTimeline = msg.timeline
      if (msg.error) turnError = msg.error

      const cleanReasoning = msg.reasoning
        ? stripSystemReminders(msg.reasoning, { unwrapUserWrapper: false })
        : ''
      if (cleanReasoning) {
        workSteps.push({
          id: `${msg.id}:reasoning`,
          kind: 'reasoning',
          text: cleanReasoning,
          streaming: Boolean(msg.streaming && !cleanedTexts[idx]),
        })
      }

      // Intermediate assistant text BEFORE the final answer becomes a collapsible step thought
      const cleanText = cleanedTexts[idx]
      if (cleanText && idx !== finalTextIdx) {
        workSteps.push({
          id: `${msg.id}:thought`,
          kind: 'thought',
          text: cleanText,
          createdAt: msg.createdAt,
        })
      }

      if (msg.tools && msg.tools.length > 0) {
        msg.tools.forEach((trace, tIdx) => {
          workSteps.push({
            id: `${msg.id}:tool:${trace.id || tIdx}`,
            kind: 'tool',
            trace,
          })
        })
      }

      if (idx === finalTextIdx) {
        addVisuals(msg.visuals)
      }
    })

    // Include any non-duplicate visuals from earlier messages in the turn
    batch.forEach((msg, idx) => {
      if (idx !== finalTextIdx) addVisuals(msg.visuals)
    })

    const finalText = finalTextIdx >= 0 ? cleanedTexts[finalTextIdx] : ''

    if (
      !finalText &&
      workSteps.length === 0 &&
      turnTimeline === undefined &&
      finalVisuals.length === 0 &&
      !turnError &&
      !turnStreaming
    ) {
      return
    }

    entries.push({
      kind: 'assistant-turn',
      id: batch[0].id,
      streaming: turnStreaming,
      ...(turnError ? { error: turnError } : {}),
      ...(turnCreatedAt !== undefined ? { createdAt: turnCreatedAt } : {}),
      workSteps,
      ...(turnTimeline !== undefined ? { timeline: turnTimeline } : {}),
      finalText,
      finalVisuals,
      messages: batch,
    })
  }

  for (const msg of messages) {
    if (msg.role === 'user') {
      const clean = stripSystemReminders(msg.text, { unwrapUserWrapper: true })
      // Defensively skip empty/meta reminder-only user messages without breaking turn grouping
      if (msg.isMeta || !clean) continue
      flushAssistant()
      entries.push({ kind: 'user', id: msg.id, message: msg, text: clean })
    } else if (msg.role === 'system') {
      const clean = stripSystemReminders(msg.text, { unwrapUserWrapper: false })
      if (msg.isMeta || !clean) continue
      flushAssistant()
      entries.push({ kind: 'system', id: msg.id, message: msg, text: clean })
    } else {
      assistantBuf.push(msg)
    }
  }

  flushAssistant()
  return entries
}

export interface WorkStepsSummaryInfo {
  label: string
  totalSteps: number
  toolCount: number
  runningCount: number
  errorCount: number
  totalDurationMs: number | null
}

/**
 * Build a concise DSH-style summary label for a turn's work steps, e.g.:
 * - `已完成 10 步 · run_code ×10`
 * - `已完成 4 步 · read_file ×2, run_code ×2`
 * - `正在执行 · 已完成 3 步`
 */
export function buildWorkStepsSummary(
  workSteps: readonly TurnWorkStep[],
  streaming: boolean,
  locale: DuiLocale = 'zh',
): WorkStepsSummaryInfo {
  const en = locale === 'en'
  const toolCounts = new Map<string, number>()
  let toolTotal = 0
  let doneTools = 0
  let runningCount = 0
  let errorCount = 0
  let reasoningCount = 0
  let thoughtCount = 0
  let durationSum = 0
  let hasDuration = false
  let activeToolName = ''

  for (const step of workSteps) {
    if (step.kind === 'tool') {
      toolTotal += 1
      const name = step.trace.name || 'tool'
      toolCounts.set(name, (toolCounts.get(name) ?? 0) + 1)
      if (step.trace.status === 'running') {
        runningCount += 1
        activeToolName = name
      } else {
        doneTools += 1
      }
      if (step.trace.status === 'error') errorCount += 1
      if (typeof step.trace.durationMs === 'number' && Number.isFinite(step.trace.durationMs)) {
        durationSum += step.trace.durationMs
        hasDuration = true
      }
    } else if (step.kind === 'reasoning') {
      reasoningCount += 1
    } else if (step.kind === 'thought') {
      thoughtCount += 1
    }
  }

  const totalSteps = toolTotal > 0 ? toolTotal : reasoningCount + thoughtCount
  const breakdown = [...toolCounts.entries()]
    .slice(0, 3)
    .map(([name, count]) => (count > 1 ? `${name} ×${count}` : name))
    .join(', ')
  const extraTools = toolCounts.size > 3 ? (en ? ` +${toolCounts.size - 3}` : ` 等 ${toolCounts.size} 项`) : ''

  let label: string
  if (streaming || runningCount > 0) {
    const doneSteps = toolTotal > 0 ? doneTools : thoughtCount
    if (activeToolName && doneSteps > 0) {
      label = en
        ? `Working · ${doneSteps} steps done · ${activeToolName}`
        : `正在执行 · 已完成 ${doneSteps} 步 · ${activeToolName}`
    } else if (doneSteps > 0) {
      label = en ? `Working · ${doneSteps} steps done` : `正在执行 · 已完成 ${doneSteps} 步`
    } else if (activeToolName) {
      label = en ? `Working · ${activeToolName}` : `正在执行 · ${activeToolName}`
    } else {
      label = en ? 'Thinking…' : '正在思考…'
    }
  } else if (toolTotal > 0) {
    label = en
      ? `Completed ${toolTotal} ${toolTotal === 1 ? 'step' : 'steps'}${breakdown ? ` · ${breakdown}${extraTools}` : ''}`
      : `已完成 ${toolTotal} 步${breakdown ? ` · ${breakdown}${extraTools}` : ''}`
  } else if (thoughtCount > 0) {
    label = en
      ? `Completed ${thoughtCount} intermediate ${thoughtCount === 1 ? 'step' : 'steps'}`
      : `已完成 ${thoughtCount} 个中间步骤`
  } else {
    label = en ? 'Thought process' : '已思考过程'
  }

  return {
    label,
    totalSteps,
    toolCount: toolTotal,
    runningCount,
    errorCount,
    totalDurationMs: hasDuration ? durationSum : null,
  }
}

/* -------------------------------------------------------------------------- *
 * Time & Live Activity Formatting
 * -------------------------------------------------------------------------- */

export function formatElapsedMmSs(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds))
  const mins = Math.floor(safe / 60)
  const secs = safe % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

export function formatRelativeTime(value: string | number | undefined, locale: DuiLocale = 'zh'): string {
  if (value === undefined || value === null || value === '') return ''
  const ts = typeof value === 'number' ? value : Date.parse(value)
  if (!Number.isFinite(ts)) return String(value)
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000))
  if (diffSec < 45) return locale === 'en' ? 'Just now' : '刚刚'
  const mins = Math.floor(diffSec / 60)
  if (mins < 60) return locale === 'en' ? `${mins}m ago` : `${mins} 分钟前`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return locale === 'en' ? `${hours}h ago` : `${hours} 小时前`
  const days = Math.floor(hours / 24)
  if (days === 1) return locale === 'en' ? 'Yesterday' : '昨天'
  if (days < 7) return locale === 'en' ? `${days}d ago` : `${days} 天前`
  const d = new Date(ts)
  return `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function formatLiveActivityLabel(
  activity: LiveActivityState | null | undefined,
  locale: DuiLocale = 'zh',
): { primary: string; showSubagentPill: boolean } {
  const en = locale === 'en'
  if (!activity) {
    return { primary: en ? 'Thinking…' : '正在思考…', showSubagentPill: false }
  }

  const subCount = Math.max(0, Number(activity.activeSubagents) || 0)
  const detail = activity.detail?.trim() || ''

  if (activity.phase === 'tool' && activity.toolName) {
    const rawTool = activity.toolName.trim()
    const tool = rawTool.toLowerCase()
    let primary: string

    if (tool.includes('write') || tool.includes('edit') || tool.includes('patch') || tool.includes('create')) {
      primary = detail
        ? en
          ? `Writing ${detail}`
          : `正在写入 ${detail}`
        : en
          ? 'Writing files…'
          : '正在编写文件…'
    } else if (
      tool.includes('read') ||
      tool.includes('glob') ||
      tool.includes('grep') ||
      tool.includes('find') ||
      tool.includes('list')
    ) {
      primary = detail
        ? en
          ? `Reading ${detail}`
          : `正在读取 ${detail}`
        : en
          ? 'Reading project files…'
          : '正在读取文件…'
    } else if (tool.includes('bash') || tool.includes('shell') || tool.includes('exec')) {
      primary = detail
        ? en
          ? `Running ${detail}`
          : `正在执行 ${detail}`
        : en
          ? 'Running command…'
          : '正在执行命令…'
    } else if (tool.includes('web') || tool.includes('fetch') || tool.includes('search')) {
      primary = detail
        ? en
          ? `Searching ${detail}`
          : `正在检索 ${detail}`
        : en
          ? 'Searching web…'
          : '正在联网检索…'
    } else if (tool.includes('run_code') || tool.includes('ptc')) {
      primary = detail
        ? en
          ? `Running code: ${detail}`
          : `正在运行代码：${detail}`
        : en
          ? 'Running code…'
          : '正在运行代码…'
    } else if (tool.includes('subagent')) {
      primary =
        subCount > 0
          ? en
            ? `${subCount} subagent(s) running`
            : `${subCount} 个子代理协同执行中`
          : en
            ? 'Running subagent…'
            : '正在调用子代理…'
      return { primary, showSubagentPill: false }
    } else {
      primary = detail
        ? en
          ? `${rawTool}: ${detail}`
          : `调用 ${rawTool}：${detail}`
        : en
          ? `Running ${rawTool}`
          : `正在调用 ${rawTool}`
    }

    return { primary, showSubagentPill: subCount > 0 }
  }

  if (activity.phase === 'subagent' || subCount > 0) {
    return {
      primary:
        subCount > 0
          ? en
            ? `${subCount} subagent(s) running`
            : `${subCount} 个子代理协同执行中`
          : en
            ? 'Running subagent…'
            : '正在调用子代理…',
      showSubagentPill: false,
    }
  }

  return { primary: en ? 'Thinking…' : '正在思考…', showSubagentPill: false }
}

function formatDurationBadge(ms: number): string {
  return ms >= 1000 ? `${(ms / 1000).toFixed(1)}s` : `${Math.round(ms)}ms`
}

/* -------------------------------------------------------------------------- *
 * Expandable Tool Trace Row & Work Steps Folding Block
 * -------------------------------------------------------------------------- */

function ToolTraceRow({ trace, locale }: { trace: ChatToolTrace; locale: DuiLocale }) {
  const defaultOpen = trace.status === 'error'
  const [open, setOpen] = useState(defaultOpen)
  const hasDetails = Boolean(trace.input || trace.output)

  return (
    <div className="dui-tool-card" data-status={trace.status || 'done'}>
      <button
        type="button"
        className="dui-tool-head"
        disabled={!hasDetails}
        aria-expanded={hasDetails ? open : undefined}
        onClick={() => hasDetails && setOpen((v) => !v)}
      >
        <span className="dui-tool-head-left">
          <span className="dui-tool-icon" aria-hidden="true">
            {trace.status === 'running' ? <QuietSpinner size={11} /> : <WrenchIcon size={11} />}
          </span>
          <span className="dui-mono dui-tool-name">{trace.name}</span>
          {trace.summary && (
            <span className="dui-tool-summary" title={trace.summary}>
              {trace.summary}
            </span>
          )}
        </span>
        <span className="dui-tool-head-right dui-num">
          {typeof trace.durationMs === 'number' && (
            <span className="dui-tool-dur">{formatDurationBadge(trace.durationMs)}</span>
          )}
          <span
            className="dui-dot"
            data-state={
              trace.status === 'error'
                ? 'error'
                : trace.status === 'running'
                  ? 'accent'
                  : 'ok'
            }
            aria-label={trace.status || 'done'}
          />
          {hasDetails && (
            <span className="dui-step-caret" data-open={open ? 'true' : undefined} aria-hidden="true">
              <ChevronRightIcon size={11} />
            </span>
          )}
        </span>
      </button>

      {hasDetails && (
        <div className="dui-collapse" data-open={open ? 'true' : undefined}>
          <div className="dui-collapse-body">
            <div className="dui-tool-body">
              {trace.input && (
                <div className="dui-tool-section">
                  <div className="dui-tool-section-label">{locale === 'en' ? 'Input' : '输入'}</div>
                  <pre className="dui-md-pre">
                    <code>{trace.input}</code>
                  </pre>
                </div>
              )}
              {trace.output && (
                <div className="dui-tool-section">
                  <div className="dui-tool-section-label">{locale === 'en' ? 'Output' : '输出'}</div>
                  <pre className="dui-md-pre">
                    <code>{trace.output}</code>
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function ReasoningStepCard({
  text,
  locale,
}: {
  text: string
  locale: DuiLocale
}) {
  const [open, setOpen] = useState(false)
  const preview = text.replace(/\s+/g, ' ').trim()
  return (
    <div className="dui-reasoning-card">
      <button
        type="button"
        className="dui-reasoning-head"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="dui-reasoning-head-left">
          <span className="dui-step-caret" data-open={open ? 'true' : undefined} aria-hidden="true">
            <ChevronRightIcon size={11} />
          </span>
          <span className="dui-reasoning-label">
            {locale === 'en' ? 'Reasoning' : '思考过程'}
          </span>
          {!open && preview && (
            <span className="dui-reasoning-preview" title={preview}>
              {preview}
            </span>
          )}
        </span>
      </button>
      {open && (
        <div className="dui-reasoning-body">
          <p className="dui-reasoning-text">{text}</p>
        </div>
      )}
    </div>
  )
}

function AssistantTurnView({
  turn,
  locale,
  stepDisplayMode,
  collapsedReplyMode,
  timelineAutoCollapse,
  renderMath,
  renderVisualBlock,
  onCitationClick,
}: {
  turn: Extract<GroupedChatEntry, { kind: 'assistant-turn' }>
  locale: DuiLocale
  stepDisplayMode: AgentStepDisplayMode
  collapsedReplyMode: AgentCollapsedReplyMode
  timelineAutoCollapse: boolean
  renderMath?: (latex: string, displayMode: boolean) => React.ReactNode
  renderVisualBlock?: (payload: VisualBlockPayload, index: number) => React.ReactNode
  onCitationClick?: (citation: CitationTarget) => void
}) {
  const [stepsExpanded, setStepsExpanded] = useState(() => stepDisplayMode === 'detailed')

  // Sync if caller switches between concise and detailed display modes
  useEffect(() => {
    setStepsExpanded(stepDisplayMode === 'detailed')
  }, [stepDisplayMode])

  const summaryInfo = useMemo(
    () => buildWorkStepsSummary(turn.workSteps, turn.streaming, locale),
    [turn.workSteps, turn.streaming, locale],
  )

  const hasSteps = turn.workSteps.length > 0
  const isWorkingSummary = turn.streaming || summaryInfo.runningCount > 0

  // In `collapsedReplyMode === 'all'`, intermediate thoughts remain visible even when steps are collapsed.
  const externalThoughts =
    !stepsExpanded && collapsedReplyMode === 'all'
      ? turn.workSteps.filter(
          (s): s is Extract<TurnWorkStep, { kind: 'thought' }> => s.kind === 'thought',
        )
      : []

  return (
    <div className="dui-ai-turn" data-streaming={turn.streaming ? 'true' : undefined}>
      {/* DSH-Aligned Concise Work Steps Summary Bar */}
      {hasSteps && (
        <div className="dui-work-steps" data-expanded={stepsExpanded ? 'true' : undefined}>
          <button
            type="button"
            className="dui-work-summary"
            aria-expanded={stepsExpanded}
            onClick={() => setStepsExpanded((v) => !v)}
          >
            <span className="dui-work-summary-left">
              <span className="dui-work-summary-icon" aria-hidden="true">
                {isWorkingSummary ? (
                  <QuietSpinner size={12} className="dui-activity-spinner" />
                ) : (
                  <LayersIcon size={12} />
                )}
              </span>
              <span className="dui-work-summary-label" title={summaryInfo.label}>
                {summaryInfo.label}
              </span>
            </span>

            <span className="dui-work-summary-right dui-num">
              {summaryInfo.errorCount > 0 && (
                <span className="dui-dot" data-state="error" aria-label="error" />
              )}
              {summaryInfo.totalDurationMs !== null && (
                <span className="dui-tool-dur">{formatDurationBadge(summaryInfo.totalDurationMs)}</span>
              )}
              <span className="dui-step-caret" data-open={stepsExpanded ? 'true' : undefined} aria-hidden="true">
                <ChevronRightIcon size={11} />
              </span>
            </span>
          </button>

          {stepsExpanded && (
            <div className="dui-collapse" data-open="true">
              <div className="dui-collapse-body">
                <div className="dui-work-steps-list">
                  {turn.workSteps.map((step) => {
                    if (step.kind === 'reasoning') {
                      return <ReasoningStepCard key={step.id} text={step.text} locale={locale} />
                    }
                    if (step.kind === 'thought') {
                      return (
                        <div key={step.id} className="dui-step-thought">
                          <div className="dui-step-thought-head">
                            <span className="dui-pill">
                              {locale === 'en' ? 'Intermediate step' : '中间步骤'}
                            </span>
                          </div>
                          <MarkdownRich
                            text={step.text}
                            locale={locale}
                            renderMath={renderMath}
                            renderVisualBlock={renderVisualBlock}
                            onCitationClick={onCitationClick}
                          />
                        </div>
                      )
                    }
                    return <ToolTraceRow key={step.id} trace={step.trace} locale={locale} />
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Optional Intermediate Thoughts if collapsedReplyMode === 'all' */}
      {externalThoughts.map((thought) => (
        <div key={thought.id} className="dui-step-thought-inline">
          <MarkdownRich
            text={thought.text}
            locale={locale}
            renderMath={renderMath}
            renderVisualBlock={renderVisualBlock}
            onCitationClick={onCitationClick}
          />
        </div>
      ))}

      {/* Turn-scoped Collapsible Timeline (auto-collapses upon completion) */}
      {turn.timeline !== undefined && turn.timeline !== null && (
        <TimelineView
          timeline={turn.timeline}
          running={turn.streaming}
          locale={locale}
          collapsible
          autoCollapseOnComplete={timelineAutoCollapse}
          defaultCollapsed={timelineAutoCollapse && !turn.streaming}
          suppressEmptyWorkingPill
        />
      )}

      {/* Final Answer */}
      {turn.finalText.trim().length > 0 && (
        <div className="dui-turn-final">
          <MarkdownRich
            text={turn.finalText}
            locale={locale}
            streaming={turn.streaming}
            renderMath={renderMath}
            renderVisualBlock={renderVisualBlock}
            onCitationClick={onCitationClick}
          />
        </div>
      )}

      {/* Turn-attached Structured Visuals */}
      {turn.finalVisuals.length > 0 && (
        <div className="dui-turn-visuals">
          {turn.finalVisuals.map((vis, idx) =>
            renderVisualBlock ? (
              <div key={idx} className="dui-md-visual">
                {renderVisualBlock(vis, idx)}
              </div>
            ) : (
              <MarkdownRich
                key={idx}
                text={`\`\`\`${vis.kind === 'dsh-ui' ? 'dsh-ui' : `visual-${vis.kind}`}\n${vis.content}\n\`\`\``}
                locale={locale}
                streaming={turn.streaming}
              />
            ),
          )}
        </div>
      )}

      {turn.error && (
        <p className="dui-notice" data-kind="error" role="alert">
          {turn.error}
        </p>
      )}

      {turn.streaming && !turn.finalText.trim() && !hasSteps && (
        <div className="dui-inline-working" role="status" aria-live="polite">
          <QuietSpinner size={12} />
          <span>{locale === 'en' ? 'Generating…' : '正在生成…'}</span>
        </div>
      )}
    </div>
  )
}

/* -------------------------------------------------------------------------- *
 * AgentOutputView Component
 * -------------------------------------------------------------------------- */

export interface AgentOutputViewProps {
  /** `'build'` for Build/Iteration stream, `'chat'` for interactive multi-turn chat. Auto-inferred if omitted. */
  mode?: 'build' | 'chat'
  locale?: DuiLocale
  compactMode?: boolean
  className?: string

  /* ---- DSH-Aligned Step Folding & History Management ---- */
  /** `'concise'` (default, DSH-aligned) folds all work steps into one compact summary bar; `'detailed'` starts expanded. */
  stepDisplayMode?: AgentStepDisplayMode
  /** `'final-only'` (default, DSH-aligned) shows only the final answer when steps are collapsed; `'all'` keeps intermediate notes visible. */
  collapsedReplyMode?: AgentCollapsedReplyMode
  /** Auto-collapse `TimelineView` into a single compact hairline strip once finished (default `true`). */
  timelineAutoCollapse?: boolean

  /* ---- Unified History Switcher Header ---- */
  showHeader?: boolean
  threadTitle?: string
  scopeLabel?: string
  sessions?: HistorySessionItem[]
  activeSessionId?: string
  onSelectSession?: (sessionId: string) => void
  onNewSession?: () => void
  onDeleteSession?: (sessionId: string) => void | Promise<void>
  onRenameSession?: (sessionId: string, nextTitle: string) => void | Promise<void>
  onTogglePinSession?: (sessionId: string, pinned: boolean) => void | Promise<void>
  historyScopeFilters?: HistoryScopeFilterOption[]
  activeHistoryScopeFilter?: string
  onHistoryScopeFilterChange?: (scopeId: string) => void
  headerActions?: React.ReactNode

  /* ---- Interactive Multi-Turn Chat Props ---- */
  messages?: ChatMessage[]
  emptyTitle?: string
  emptyDescription?: string
  emptyState?: React.ReactNode
  quickPrompts?: QuickPromptItem[]
  renderMath?: (latex: string, displayMode: boolean) => React.ReactNode
  renderVisualBlock?: (payload: VisualBlockPayload, index: number) => React.ReactNode
  onCitationClick?: (citation: CitationTarget) => void

  /* ---- Build / Iteration Stream Props ---- */
  appName?: string
  initialPrompt?: string
  lastAssistantText?: string
  fallbackNarrative?: string
  liveActivity?: LiveActivityState | null
  timeline?: unknown
  customTimelineNode?: React.ReactNode
  approvalNode?: React.ReactNode
  askNode?: React.ReactNode
  isCompleted?: boolean
  launching?: boolean
  onLaunchBuiltApp?: () => void
  onOpenAppDetail?: () => void
  completionTitle?: string
  completionDescription?: string

  /* ---- Shared Stream State ---- */
  isRunning?: boolean
  elapsedSec?: number
  lastError?: string | null
  notice?: { kind: 'status' | 'error'; text: string } | null

  /* ---- Context Chips Bar (above composer) ---- */
  contextChips?: ContextChipItem[]
  onRemoveContextChip?: (id: string) => void

  /* ---- Docked Composer ---- */
  showComposer?: boolean
  inputValue?: string
  defaultInputValue?: string
  onInputChange?: (value: string) => void
  onSend?: (text: string) => void | Promise<void>
  onStop?: () => void
  sending?: boolean
  stopping?: boolean
  placeholder?: string
  showVoice?: boolean
  voiceProps?: Partial<Omit<VoiceButtonProps, 'onTranscript'>>
  composerLeading?: React.ReactNode
  composerTrailing?: React.ReactNode
}

const DOCKED_MIN_HEIGHT = 36
const DOCKED_MAX_HEIGHT = 148

export function AgentOutputView({
  mode,
  locale = 'zh',
  compactMode = false,
  className,

  stepDisplayMode = 'concise',
  collapsedReplyMode = 'final-only',
  timelineAutoCollapse = true,

  showHeader,
  threadTitle,
  scopeLabel,
  sessions,
  activeSessionId,
  onSelectSession,
  onNewSession,
  onDeleteSession,
  onRenameSession,
  onTogglePinSession,
  historyScopeFilters,
  activeHistoryScopeFilter,
  onHistoryScopeFilterChange,
  headerActions,

  messages,
  emptyTitle,
  emptyDescription,
  emptyState,
  quickPrompts,
  renderMath,
  renderVisualBlock,
  onCitationClick,

  appName,
  initialPrompt,
  lastAssistantText,
  fallbackNarrative,
  liveActivity,
  timeline,
  customTimelineNode,
  approvalNode,
  askNode,
  isCompleted = false,
  launching = false,
  onLaunchBuiltApp,
  onOpenAppDetail,
  completionTitle,
  completionDescription,

  isRunning = false,
  elapsedSec = 0,
  lastError = null,
  notice = null,

  contextChips,
  onRemoveContextChip,

  showComposer = true,
  inputValue,
  defaultInputValue = '',
  onInputChange,
  onSend,
  onStop,
  sending = false,
  stopping = false,
  placeholder,
  showVoice = true,
  voiceProps,
  composerLeading,
  composerTrailing,
}: AgentOutputViewProps) {
  const effectiveMode: 'build' | 'chat' =
    mode ?? (Array.isArray(messages) ? 'chat' : 'build')

  const [internalInput, setInternalInput] = useState(defaultInputValue)
  const isControlledInput = inputValue !== undefined
  const draft = isControlledInput ? inputValue : internalInput

  const [historyOpen, setHistoryOpen] = useState(false)
  const [userScrolledUp, setUserScrolledUp] = useState(false)

  const textareaRef = useRef<HTMLTextAreaElement | null>(null)
  const scrollerRef = useRef<HTMLDivElement | null>(null)
  const historyMenuRef = useRef<HTMLDivElement | null>(null)
  const hadAskRef = useRef(false)

  const setDraft = useCallback(
    (next: string) => {
      if (!isControlledInput) setInternalInput(next)
      onInputChange?.(next)
    },
    [isControlledInput, onInputChange],
  )

  const scrollToBottom = useCallback((smooth = false) => {
    const el = scrollerRef.current
    if (!el) return
    if (smooth && typeof el.scrollTo === 'function') {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
    } else {
      el.scrollTop = el.scrollHeight
    }
    setUserScrolledUp(false)
  }, [])

  // Auto-grow composer textarea
  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    const nextH = Math.min(DOCKED_MAX_HEIGHT, Math.max(DOCKED_MIN_HEIGHT, el.scrollHeight))
    el.style.height = `${nextH}px`
  }, [draft])

  // Auto-scroll smoothly when inline Ask arrives
  useEffect(() => {
    const hasAsk = Boolean(askNode)
    if (hasAsk && !hadAskRef.current) {
      window.requestAnimationFrame(() => scrollToBottom(false))
    }
    hadAskRef.current = hasAsk
  }, [askNode, scrollToBottom])

  const groupedEntries = useMemo(
    () => (effectiveMode === 'chat' ? groupChatTurns(messages ?? []) : []),
    [effectiveMode, messages],
  )

  // Smart streaming follow: stick to bottom ONLY if user has not scrolled away
  const msgTailKey = useMemo(() => {
    if (effectiveMode === 'chat' && messages) {
      const last = messages[messages.length - 1]
      return `${messages.length}:${last?.id ?? ''}:${last?.text.length ?? 0}:${last?.tools?.length ?? 0}`
    }
    return `${(lastAssistantText ?? '').length}:${isRunning}:${isCompleted}`
  }, [effectiveMode, messages, lastAssistantText, isRunning, isCompleted])

  useEffect(() => {
    if (!userScrolledUp) {
      window.requestAnimationFrame(() => {
        const el = scrollerRef.current
        if (el) el.scrollTop = el.scrollHeight
      })
    }
  }, [msgTailKey, userScrolledUp])

  // Close history popover on outside click
  useEffect(() => {
    if (!historyOpen) return undefined
    const onPointerDown = (ev: MouseEvent) => {
      if (historyMenuRef.current && !historyMenuRef.current.contains(ev.target as Node)) {
        setHistoryOpen(false)
      }
    }
    document.addEventListener('mousedown', onPointerDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
    }
  }, [historyOpen])

  const handleScroll = () => {
    const el = scrollerRef.current
    if (!el) return
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight
    setUserScrolledUp(distanceFromBottom > 72)
  }

  const shouldShowHeader =
    showHeader !== undefined
      ? showHeader
      : Boolean(
          threadTitle ||
            scopeLabel ||
            (sessions && sessions.length > 0) ||
            onNewSession ||
            onSelectSession ||
            headerActions,
        )

  const activeSession = useMemo(
    () => sessions?.find((s) => s.id === activeSessionId || s.active),
    [sessions, activeSessionId],
  )
  const fallbackTitle =
    effectiveMode === 'build'
      ? appName || (locale === 'en' ? 'Build session' : '构建会话')
      : locale === 'en'
        ? 'New conversation'
        : '新对话'
  const resolvedTitle = formatSessionTitle(
    threadTitle || activeSession?.title || '',
    fallbackTitle,
  )

  const showLiveActivityBar = isRunning && !askNode && !approvalNode
  const activityDisplay = formatLiveActivityLabel(liveActivity, locale)
  const lastRecentAction =
    liveActivity?.recentActions && liveActivity.recentActions.length > 0
      ? liveActivity.recentActions[liveActivity.recentActions.length - 1]
      : undefined
  const activeSubagentsCount = Math.max(0, Number(liveActivity?.activeSubagents) || 0)
  const trimmedAssistant = stripSystemReminders(lastAssistantText ?? '', {
    unwrapUserWrapper: false,
  })
  const cleanInitialPrompt = initialPrompt
    ? stripSystemReminders(initialPrompt, { unwrapUserWrapper: true })
    : ''
  const canSend = !sending && draft.trim().length > 0 && Boolean(onSend)

  const submitDraft = (e?: React.FormEvent) => {
    e?.preventDefault()
    if (!canSend || !onSend) return
    const text = draft.trim()
    if (!isControlledInput) setInternalInput('')
    setUserScrolledUp(false)
    void onSend(text)
  }

  const appendVoice = (text: string) => {
    const clean = text.trim()
    if (!clean) return
    const cur = draft.trim()
    setDraft(cur ? `${cur} ${clean}` : clean)
    textareaRef.current?.focus()
  }

  const renderLiveActivityStrip = () => (
    <div className="dui-running-strip" role="status" aria-live="polite">
      <div className="dui-running-divider" aria-hidden="true" />
      <div className="dui-running-row">
        <div className="dui-running-left">
          <QuietSpinner size={13} className="dui-activity-spinner" />
          <span className="dui-running-label" title={activityDisplay.primary}>
            {activityDisplay.primary}
          </span>
          {activityDisplay.showSubagentPill && activeSubagentsCount > 0 && (
            <span className="dui-pill dui-num" data-tone="accent">
              {locale === 'en'
                ? `${activeSubagentsCount} subagents`
                : `${activeSubagentsCount} 个子代理`}
            </span>
          )}
        </div>
        {elapsedSec > 0 && (
          <span className="dui-activity-timer dui-num">{formatElapsedMmSs(elapsedSec)}</span>
        )}
      </div>
      {lastRecentAction && (
        <div className="dui-activity-recent" title={lastRecentAction}>
          {locale === 'en' ? `Recent: ${lastRecentAction}` : `最近步骤：${lastRecentAction}`}
        </div>
      )}
    </div>
  )

  return (
    <div
      className={[
        'dui-root',
        'dui-agent-view',
        compactMode ? 'dui-agent-view-compact' : '',
        className || '',
      ]
        .filter(Boolean)
        .join(' ')}
      data-mode={effectiveMode}
    >
      {/* Unified History Switcher Header */}
      {shouldShowHeader && (
        <header className="dui-agent-header">
          <div className="dui-agent-header-left">
            <span className="dui-agent-thread-title" title={resolvedTitle}>
              {resolvedTitle}
            </span>
            {scopeLabel && (
              <span className="dui-pill dui-scope-pill" title={scopeLabel}>
                {scopeLabel}
              </span>
            )}
          </div>

          <div className="dui-agent-header-right">
            {headerActions}

            {(sessions !== undefined || onSelectSession) && (
              <div ref={historyMenuRef} className="dui-history-anchor">
                <button
                  type="button"
                  className="dui-btn dui-btn-sm dui-btn-ghost dui-history-trigger"
                  aria-haspopup="dialog"
                  aria-expanded={historyOpen}
                  onClick={() => setHistoryOpen((v) => !v)}
                >
                  <HistoryIcon size={13} />
                  <span>{locale === 'en' ? 'History' : '历史对话'}</span>
                  {sessions && sessions.length > 0 && (
                    <span className="dui-history-count dui-num">{sessions.length}</span>
                  )}
                  <ChevronDownIcon size={11} />
                </button>

                {historyOpen && (
                  <div className="dui-history-drawer">
                    <SessionHistoryPanel
                      sessions={sessions ?? []}
                      activeSessionId={activeSessionId}
                      locale={locale}
                      scopeFilters={historyScopeFilters}
                      activeScopeFilter={activeHistoryScopeFilter}
                      onScopeFilterChange={onHistoryScopeFilterChange}
                      onSelectSession={onSelectSession}
                      onNewSession={onNewSession}
                      onDeleteSession={onDeleteSession}
                      onRenameSession={onRenameSession}
                      onTogglePinSession={onTogglePinSession}
                      onClose={() => setHistoryOpen(false)}
                    />
                  </div>
                )}
              </div>
            )}

            {onNewSession && (
              <button
                type="button"
                className="dui-icon-btn dui-icon-btn-sm"
                aria-label={locale === 'en' ? 'New conversation' : '新建对话'}
                title={locale === 'en' ? 'New conversation' : '新建对话'}
                onClick={onNewSession}
              >
                <PlusIcon size={14} />
              </button>
            )}
          </div>
        </header>
      )}

      {/* Main Scrollable Stream */}
      <div className="dui-stream-stage">
        <div ref={scrollerRef} className="dui-stream-scroll" onScroll={handleScroll}>
          <div className="dui-stream">
            {lastError && (
              <p className="dui-notice" data-kind="error" role="alert">
                {lastError}
              </p>
            )}

            {notice && (
              <p
                className="dui-notice"
                data-kind={notice.kind}
                role={notice.kind === 'error' ? 'alert' : 'status'}
              >
                {notice.text}
              </p>
            )}

            {effectiveMode === 'build' ? (
              <>
                {cleanInitialPrompt && (
                  <div className="dui-user-row">
                    <div className="dui-user-bubble">{cleanInitialPrompt}</div>
                  </div>
                )}

                <div className="dui-ai-block">
                  {trimmedAssistant ? (
                    <div
                      className="dui-latest-text"
                      role="region"
                      aria-label={locale === 'en' ? 'Latest reply' : '最新回复'}
                    >
                      <MarkdownRich
                        text={trimmedAssistant}
                        locale={locale}
                        streaming={isRunning}
                        renderMath={renderMath}
                        renderVisualBlock={renderVisualBlock}
                        onCitationClick={onCitationClick}
                      />
                    </div>
                  ) : fallbackNarrative ? (
                    <p className="dui-ai-prose">{fallbackNarrative}</p>
                  ) : null}

                  {approvalNode}

                  {askNode ? (
                    askNode
                  ) : (
                    <>
                      {customTimelineNode ? (
                        customTimelineNode
                      ) : timeline !== undefined && timeline !== null ? (
                        <TimelineView
                          timeline={timeline}
                          running={isRunning}
                          locale={locale}
                          collapsible={timelineAutoCollapse}
                          autoCollapseOnComplete={timelineAutoCollapse}
                          suppressEmptyWorkingPill={showLiveActivityBar || Boolean(trimmedAssistant)}
                        />
                      ) : null}

                      {showLiveActivityBar && renderLiveActivityStrip()}

                      {isCompleted && onLaunchBuiltApp && (
                        <div className="dui-tray">
                          <div className="dui-tray-inner dui-completion-inner">
                            <div className="dui-completion-left">
                              <span className="dui-completion-icon" aria-hidden="true">
                                <CheckIcon size={15} />
                              </span>
                              <div className="dui-completion-copy">
                                <h2 className="dui-completion-title">
                                  {completionTitle || appName || (locale === 'en' ? 'Ready to launch' : '构建完成')}
                                </h2>
                                <p className="dui-completion-desc">
                                  {completionDescription ||
                                    (locale === 'en'
                                      ? 'Your app is built and ready to open.'
                                      : '应用已完成构建，可以立即打开体验。')}
                                </p>
                              </div>
                            </div>
                            <div className="dui-completion-actions">
                              <button
                                type="button"
                                className="dui-btn dui-btn-primary"
                                disabled={launching}
                                onClick={onLaunchBuiltApp}
                              >
                                <PlayIcon size={11} />
                                <span>
                                  {launching
                                    ? locale === 'en'
                                      ? 'Opening…'
                                      : '正在打开…'
                                    : locale === 'en'
                                      ? 'Open app'
                                      : '立即打开'}
                                </span>
                              </button>
                              {onOpenAppDetail && (
                                <button
                                  type="button"
                                  className="dui-btn dui-btn-subtle"
                                  onClick={onOpenAppDetail}
                                >
                                  {locale === 'en' ? 'Details' : '查看详情'}
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </>
            ) : (
              /* Interactive Multi-Turn Chat Mode (DSH-Aligned Grouped Turns) */
              <>
                {groupedEntries.length === 0 && !isRunning ? (
                  emptyState ? (
                    emptyState
                  ) : (
                    <div className="dui-chat-empty">
                      <span className="dui-chat-empty-badge" aria-hidden="true">
                        <SparklesIcon size={16} />
                      </span>
                      <p className="dui-chat-empty-title">
                        {emptyTitle || (locale === 'en' ? 'Ask anything' : '开始对话')}
                      </p>
                      {emptyDescription && (
                        <p className="dui-chat-empty-desc">{emptyDescription}</p>
                      )}
                      {quickPrompts && quickPrompts.length > 0 && onSend && (
                        <div className="dui-quick-prompts">
                          {quickPrompts.map((qp) => (
                            <button
                              key={qp.id}
                              type="button"
                              className="dui-quick-prompt-btn"
                              onClick={() => void onSend(qp.prompt)}
                            >
                              {qp.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                ) : (
                  <div className="dui-chat-messages">
                    {groupedEntries.map((entry) => {
                      if (entry.kind === 'user') {
                        return (
                          <div key={entry.id} className="dui-user-row">
                            <div className="dui-user-bubble">{entry.text}</div>
                          </div>
                        )
                      }
                      if (entry.kind === 'system') {
                        return (
                          <div key={entry.id} className="dui-system-note" role="note">
                            {entry.text}
                          </div>
                        )
                      }
                      return (
                        <AssistantTurnView
                          key={entry.id}
                          turn={entry}
                          locale={locale}
                          stepDisplayMode={stepDisplayMode}
                          collapsedReplyMode={collapsedReplyMode}
                          timelineAutoCollapse={timelineAutoCollapse}
                          renderMath={renderMath}
                          renderVisualBlock={renderVisualBlock}
                          onCitationClick={onCitationClick}
                        />
                      )
                    })}

                    {/* Optional top-level Timeline for active streaming turn */}
                    {customTimelineNode ? (
                      customTimelineNode
                    ) : timeline !== undefined && timeline !== null ? (
                      <TimelineView
                        timeline={timeline}
                        running={isRunning}
                        locale={locale}
                        collapsible
                        autoCollapseOnComplete={timelineAutoCollapse}
                        defaultCollapsed={timelineAutoCollapse && !isRunning}
                        suppressEmptyWorkingPill
                      />
                    ) : null}

                    {approvalNode}
                    {askNode}
                    {showLiveActivityBar && renderLiveActivityStrip()}
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {userScrolledUp && (
          <button
            type="button"
            className="dui-scroll-bottom-btn"
            aria-label={locale === 'en' ? 'Scroll to bottom' : '回到底部'}
            onClick={() => scrollToBottom(true)}
          >
            <ArrowDownIcon size={12} />
            <span>{locale === 'en' ? 'Latest' : '回到底部'}</span>
          </button>
        )}
      </div>

      {/* Docked Composer + Context Chips Bar */}
      {showComposer && (
        <div className="dui-composer-dock">
          <form className="dui-composer-card" data-composer-card="" onSubmit={submitDraft}>
            {contextChips && contextChips.length > 0 && (
              <div
                className="dui-context-bar"
                role="list"
                aria-label={locale === 'en' ? 'Attached context' : '上下文引用'}
              >
                {contextChips.map((chip) => (
                  <span
                    key={chip.id}
                    className="dui-context-chip"
                    data-kind={chip.kind || 'text'}
                    role="listitem"
                    title={chip.preview || chip.label}
                  >
                    {chip.imageUrl ? (
                      <img className="dui-context-chip-thumb" src={chip.imageUrl} alt="" />
                    ) : chip.kind === 'image' || chip.kind === 'region' ? (
                      <ImageIcon size={12} className="dui-context-chip-icon" />
                    ) : (
                      <FileTextIcon size={12} className="dui-context-chip-icon" />
                    )}
                    <span className="dui-context-chip-label">{chip.label}</span>
                    {chip.meta && <span className="dui-context-chip-meta dui-num">{chip.meta}</span>}
                    {onRemoveContextChip && (
                      <button
                        type="button"
                        className="dui-context-chip-remove"
                        aria-label={`${locale === 'en' ? 'Remove' : '移除'} ${chip.label}`}
                        onClick={() => onRemoveContextChip(chip.id)}
                      >
                        <CloseIcon size={10} />
                      </button>
                    )}
                  </span>
                ))}
              </div>
            )}

            <div className="dui-composer-scroll">
              <textarea
                ref={textareaRef}
                rows={1}
                className="dui-composer-textarea"
                value={draft}
                disabled={sending}
                placeholder={
                  placeholder ||
                  (effectiveMode === 'build'
                    ? locale === 'en'
                      ? 'Add follow-up instructions…'
                      : '补充要求或调整方向…'
                    : locale === 'en'
                      ? 'Ask a question… (Enter to send)'
                      : '输入问题…（Enter 发送，Shift+Enter 换行）')
                }
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.nativeEvent.isComposing) return
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    if (canSend) submitDraft()
                  }
                }}
              />
            </div>

            <div className="dui-composer-row">
              <div className="dui-composer-tools">{composerLeading}</div>

              <div className="dui-composer-trailing">
                {composerTrailing}

                {showVoice && (
                  <VoiceButton
                    compact
                    locale={locale}
                    disabled={sending}
                    {...voiceProps}
                    onTranscript={appendVoice}
                  />
                )}

                {isRunning && canSend && onStop && (
                  <button
                    type="button"
                    className="dui-composer-stop-secondary"
                    disabled={stopping}
                    aria-label={locale === 'en' ? 'Stop' : '停止生成'}
                    title={locale === 'en' ? 'Stop' : '停止生成'}
                    onClick={onStop}
                  >
                    {stopping ? <QuietSpinner size={12} /> : <StopIcon size={11} />}
                  </button>
                )}

                {isRunning && !canSend && onStop ? (
                  <button
                    type="button"
                    className="dui-composer-send dui-composer-send-stop"
                    disabled={stopping}
                    aria-label={locale === 'en' ? 'Stop' : '停止生成'}
                    title={locale === 'en' ? 'Stop' : '停止生成'}
                    onClick={onStop}
                  >
                    {stopping ? <QuietSpinner size={14} /> : <StopIcon size={12} />}
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="dui-composer-send"
                    disabled={!canSend}
                    aria-busy={sending || undefined}
                    aria-label={locale === 'en' ? 'Send' : '发送'}
                    title={locale === 'en' ? 'Send (Enter)' : '发送 (Enter)'}
                  >
                    {sending ? <QuietSpinner size={14} /> : <ArrowUpIcon size={16} />}
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
