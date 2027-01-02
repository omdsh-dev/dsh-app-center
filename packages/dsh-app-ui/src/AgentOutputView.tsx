/**
 * Unified Agent Output & Interactive Chat View (`AgentOutputView.tsx`):
 *
 * Replicates DSH Desktop's native 4-layer frameless Agent process hierarchy
 * and `TextShimmer` loading behavior across BOTH interactive chat AND
 * build / quick-edit streams in ONE single universal component:
 *
 *   Layer 1 (`.dui-l1-turn-process`) — Frameless Turn Process Outer Toggle
 *     (`已完成，用时 4 秒  ⌄`, auto-open while streaming)
 *   Layer 2 (`.dui-l2-group`)        — Process Stage Group Toggle
 *     (settled `doneActivityTitle`, live `<TextShimmer active>` via `useStableLiveProcessTitle`)
 *   Layer 3 (`.dui-l3-step`)         — Frameless Inline Step Rows
 *     (Context Injection, Thinking, Tool Call, Intermediate Analysis)
 *   Layer 4 (`.dui-l4-well`)         — Indented Soft Neutral Detail Well
 *     (tags + monospace content, Input/Output sections, formatted prose)
 *
 * Followed cleanly by collapsible `TimelineView`, frameless `MarkdownRich` final answer
 * (with full LaTeX & streaming-safe GenUI), inline `askNode`/`approvalNode`, optional
 * build completion card, and docked composer with Context Chips & Voice input.
 */
import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChatComposer } from './ChatComposer'
import {
  activityOf,
  doneActivityTitle,
  extractContextInjectionsFromText,
  formatTurnHeaderLabel,
  humanizeToolAction,
  liveActivityLabel,
  liveToolDetail,
  parsePtcRunCodePayload,
  TextShimmer,
  useStableLiveProcessTitle,
  type ProcessActivity,
} from './dsh-process'
import {
  AgentsIcon,
  ArrowDownIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  CodeIcon,
  ContextInjectIcon,
  CopyIcon,
  EditIcon,
  FileTextIcon,
  GlobeIcon,
  HistoryIcon,
  ImageIcon,
  MessageSquareIcon,
  PlanIcon,
  PlayIcon,
  PlusIcon,
  QuietSpinner,
  SearchIcon,
  SparklesIcon,
  TerminalIcon,
  ThinkingIcon,
} from './icons'
import { MarkdownRich, type ImageUrlResolver } from './MarkdownRich'
import { SessionHistoryPanel, formatSessionTitle } from './SessionHistoryPanel'
import { TimelineView } from './TimelineView'
import type {
  AgentCollapsedReplyMode,
  AgentStepDisplayMode,
  ChatComposerSendMode,
  ChatMessage,
  ChatToolTrace,
  CitationTarget,
  ComposerTriggerConfig,
  ContextChipItem,
  ContextInjectionItem,
  DshAppGlobalLike,
  DuiLocale,
  DuiModelCatalogPayload,
  DuiModelSelection,
  GroupedChatEntry,
  HistoryScopeFilterOption,
  HistorySessionItem,
  LiveActivityState,
  PtcSubCallTrace,
  QuickPromptItem,
  TurnWorkStep,
  VisualBlockPayload,
} from './types'
import type { VoiceButtonProps } from './VoiceButton'

export { formatSessionTitle }

export interface ComputeHistoryDrawerPositionInput {
  triggerRect: { left: number; right: number; top: number; bottom: number }
  viewportWidth: number
  viewportHeight: number
  preferredWidth?: number
  maxHeight?: number
  margin?: number
  gap?: number
}

export interface HistoryDrawerPosition {
  left: number
  top: number
  width: number
  maxHeight: number
}

/**
 * Pure viewport-clamped placement for the portaled `SessionHistoryPanel` drawer.
 * Prevents left-edge clipping when `AgentOutputView` sits inside a narrow right sidebar
 * with `--dsh-host-right-inset` padding.
 */
export function computeHistoryDrawerPosition(
  input: ComputeHistoryDrawerPositionInput,
): HistoryDrawerPosition {
  const margin = input.margin ?? 8
  const gap = input.gap ?? 6
  const vw = Math.max(200, input.viewportWidth || 1024)
  const vh = Math.max(240, input.viewportHeight || 768)
  const preferredWidth = input.preferredWidth ?? 340
  const maxDrawerHeight = input.maxHeight ?? 460

  const width = Math.min(preferredWidth, Math.max(220, vw - margin * 2))
  // Align right edge with trigger right edge first, then clamp strictly within [margin, vw - width - margin]
  const preferredLeft = input.triggerRect.right - width
  const maxLeft = Math.max(margin, vw - width - margin)
  const left = Math.round(Math.max(margin, Math.min(preferredLeft, maxLeft)))

  const minDrawerH = Math.min(180, Math.max(100, vh - margin * 2))
  const rawTop = Math.round(input.triggerRect.bottom + gap)
  const maxTop = Math.max(margin, vh - margin - minDrawerH)
  const top = Math.max(margin, Math.min(rawTop, maxTop))
  const availableHeight = Math.max(minDrawerH, vh - top - margin)
  const maxHeight = Math.round(Math.min(maxDrawerHeight, Math.floor(vh * 0.72), availableHeight))

  return { left, top, width: Math.round(width), maxHeight }
}

/* -------------------------------------------------------------------------- *
 * Selection-to-Chat Pure Helpers
 * -------------------------------------------------------------------------- */

export type SelectionQuoteSource = 'assistant' | 'user'

export interface BuildSelectionQuoteChipOptions {
  source?: SelectionQuoteSource
  locale?: DuiLocale
  id?: string
  now?: number
  maxPreviewChars?: number
}

export interface SelectionPopoverRect {
  left: number
  top: number
  right: number
  bottom: number
  width: number
  height: number
}

export interface SelectionPopoverPosition {
  left: number
  top: number
  placement: 'above' | 'below'
}

const DEFAULT_MAX_QUOTE_PREVIEW_CHARS = 2400
const MIN_SELECTION_QUOTE_CHARS = 2
const SELECTION_SCROLL_DISMISS_PX = 8
const ASSISTANT_SELECTABLE_SELECTOR =
  '.dui-turn-final, .dui-latest-text, .dui-step-thought-inline, .dui-l4-well'
const USER_SELECTABLE_SELECTOR = '.dui-user-bubble-text'
const ALL_SELECTABLE_SELECTOR = `${ASSISTANT_SELECTABLE_SELECTOR}, ${USER_SELECTABLE_SELECTOR}`
const IGNORED_SELECTION_SELECTOR =
  'input, textarea, select, button, [contenteditable="true"], .dui-selection-popover, .dui-user-attachments'

/**
 * Build a clean `ContextChipItem` from user-selected text inside `AgentOutputView`.
 * Returns `null` when the trimmed text is empty or shorter than 2 characters.
 */
export function buildSelectionQuoteChip(
  rawText: string,
  options?: BuildSelectionQuoteChipOptions,
): ContextChipItem | null {
  const normalized = String(rawText ?? '')
    .replace(/\r\n/g, '\n')
    .trim()
  if (normalized.length < MIN_SELECTION_QUOTE_CHARS) return null

  const locale: DuiLocale = options?.locale === 'en' ? 'en' : 'zh'
  const source: SelectionQuoteSource = options?.source === 'user' ? 'user' : 'assistant'
  const maxPreviewChars =
    typeof options?.maxPreviewChars === 'number' &&
    Number.isFinite(options.maxPreviewChars) &&
    options.maxPreviewChars >= MIN_SELECTION_QUOTE_CHARS
      ? Math.floor(options.maxPreviewChars)
      : DEFAULT_MAX_QUOTE_PREVIEW_CHARS

  const preview =
    normalized.length > maxPreviewChars
      ? `${normalized.slice(0, maxPreviewChars - 1).trimEnd()}…`
      : normalized

  const singleLine = normalized.replace(/\s+/g, ' ').trim()
  const maxSnippetLen = locale === 'en' ? 22 : 18
  const snippet =
    singleLine.length > maxSnippetLen
      ? `${singleLine.slice(0, maxSnippetLen).trimEnd()}…`
      : singleLine

  const label = locale === 'en' ? `Quote: "${snippet}"` : `引用：「${snippet}」`
  const meta =
    source === 'user'
      ? locale === 'en'
        ? 'Snippet'
        : '对话片段'
      : locale === 'en'
        ? 'AI reply'
        : 'AI 回复'

  const timestamp =
    typeof options?.now === 'number' && Number.isFinite(options.now)
      ? Math.floor(options.now)
      : Date.now()
  const id = options?.id && options.id.trim().length > 0 ? options.id.trim() : `quote-${timestamp}`

  return {
    id,
    kind: 'text',
    label,
    preview,
    meta,
  }
}

/**
 * Prepend one or more quoted context chips as a clean markdown blockquote block
 * before the user's message (used by the built-in zero-breaking fallback when the
 * host does not supply `onAddContextChip`).
 */
export function prependQuotedChipsToMessage(
  message: string,
  chips: readonly ContextChipItem[],
  locale: DuiLocale = 'zh',
): string {
  if (!chips || chips.length === 0) return message

  const blocks: string[] = []
  for (const chip of chips) {
    if (!chip) continue
    const raw = String(chip.preview ?? chip.label ?? '')
      .replace(/\r\n/g, '\n')
      .trim()
    if (!raw) continue
    const quoted = raw
      .split('\n')
      .map((line: string) => (line.length > 0 ? `> ${line}` : '>'))
      .join('\n')
    blocks.push(quoted)
  }

  if (blocks.length === 0) return message

  const header = locale === 'en' ? '[Quoted excerpt]' : '【引用对话片段】'
  const quoteBlock = `${header}\n${blocks.join('\n\n')}`
  const trimmedMsg = message.trim()
  if (!trimmedMsg) return quoteBlock
  return `${quoteBlock}\n\n${message}`
}

/**
 * Compute viewport- and container-clamped coordinates (relative to `containerRect`)
 * for the selection floating toolbar. Places above the selection by default and flips
 * below when near the top edge.
 */
export function computeSelectionPopoverPosition(opts: {
  selectionRect: SelectionPopoverRect
  containerRect: SelectionPopoverRect
  viewportWidth: number
  viewportHeight: number
  popoverWidth?: number
  popoverHeight?: number
  gap?: number
  margin?: number
}): SelectionPopoverPosition {
  const {
    selectionRect,
    containerRect,
    viewportWidth,
    viewportHeight,
    popoverWidth = 176,
    popoverHeight = 34,
    gap = 8,
    margin = 8,
  } = opts

  const minX = Math.max(containerRect.left + margin, margin)
  const maxX = Math.min(containerRect.right - margin, viewportWidth - margin)
  const minY = Math.max(containerRect.top + margin, margin)
  const maxY = Math.min(containerRect.bottom - margin, viewportHeight - margin)

  const anchorCenterX = selectionRect.left + selectionRect.width / 2
  const desiredLeft = anchorCenterX - popoverWidth / 2
  const clampedViewportLeft = Math.min(
    Math.max(desiredLeft, minX),
    Math.max(minX, maxX - popoverWidth),
  )

  const aboveTop = selectionRect.top - popoverHeight - gap
  const belowTop = selectionRect.bottom + gap

  let placement: 'above' | 'below' = 'above'
  let desiredTop = aboveTop
  if (aboveTop < minY && belowTop + popoverHeight <= maxY) {
    placement = 'below'
    desiredTop = belowTop
  } else if (aboveTop < minY && belowTop + popoverHeight > maxY) {
    placement = 'below'
    desiredTop = minY
  }

  const clampedViewportTop = Math.min(
    Math.max(desiredTop, minY),
    Math.max(minY, maxY - popoverHeight),
  )

  return {
    left: Math.round(clampedViewportLeft - containerRect.left),
    top: Math.round(clampedViewportTop - containerRect.top),
    placement,
  }
}

interface ActiveSelectionPopoverState {
  text: string
  source: SelectionQuoteSource
  selectionRect: SelectionPopoverRect
  left: number
  top: number
  placement: 'above' | 'below'
}

function nodeToElement(node: Node | null): Element | null {
  if (!node) return null
  return node.nodeType === 1 ? (node as Element) : node.parentElement
}

function readValidStreamSelection(streamEl: HTMLElement | null): {
  text: string
  source: SelectionQuoteSource
  rect: SelectionPopoverRect
} | null {
  if (!streamEl || typeof window === 'undefined' || typeof window.getSelection !== 'function') {
    return null
  }
  const activeEl = typeof document !== 'undefined' ? document.activeElement : null
  if (
    activeEl &&
    streamEl.contains(activeEl) &&
    activeEl.matches('input, textarea, select, [contenteditable="true"]')
  ) {
    return null
  }

  const sel = window.getSelection()
  if (!sel || sel.isCollapsed || sel.rangeCount === 0) return null

  const cleanText = sel.toString().replace(/\r\n/g, '\n').trim()
  if (cleanText.length < MIN_SELECTION_QUOTE_CHARS) return null

  const range = sel.getRangeAt(0)
  if (!streamEl.contains(range.startContainer) || !streamEl.contains(range.endContainer)) {
    return null
  }

  const startEl = nodeToElement(range.startContainer)
  const endEl = nodeToElement(range.endContainer)
  if (!startEl || !endEl) return null

  if (startEl.closest(IGNORED_SELECTION_SELECTOR)) return null
  if (endEl.closest(IGNORED_SELECTION_SELECTOR) && (range.endOffset > 0 || startEl === endEl)) {
    return null
  }

  const startRegion = startEl.closest(ALL_SELECTABLE_SELECTOR)
  const endRegion = endEl.closest(ALL_SELECTABLE_SELECTOR)
  if (!startRegion && !endRegion) return null

  const startInUser = Boolean(startEl.closest(USER_SELECTABLE_SELECTOR))
  const endInUser = Boolean(endEl.closest(USER_SELECTABLE_SELECTOR))
  const startInAssistant = Boolean(startEl.closest(ASSISTANT_SELECTABLE_SELECTOR))
  const endInAssistant = Boolean(endEl.closest(ASSISTANT_SELECTABLE_SELECTOR))
  const source: SelectionQuoteSource =
    (startInUser && !endInAssistant) || (endInUser && !startInAssistant)
      ? 'user'
      : 'assistant'

  let rawRect = range.getBoundingClientRect()
  if (rawRect.width === 0 && rawRect.height === 0) {
    const rects = range.getClientRects()
    if (rects.length > 0) {
      rawRect = rects[0]
    }
  }
  if (rawRect.width === 0 && rawRect.height === 0) return null

  return {
    text: cleanText,
    source,
    rect: {
      left: rawRect.left,
      top: rawRect.top,
      right: rawRect.right,
      bottom: rawRect.bottom,
      width: rawRect.width,
      height: rawRect.height,
    },
  }
}

async function copyTextToClipboard(text: string): Promise<void> {
  let copied = false
  const dshCopy = (globalThis as { DSHApp?: DshAppGlobalLike }).DSHApp?.system?.copyText
  if (typeof dshCopy === 'function') {
    try {
      await dshCopy(text)
      copied = true
    } catch {
      // Fall through to navigator.clipboard
    }
  }
  const clip = typeof navigator !== 'undefined' ? navigator.clipboard : undefined
  if (clip && typeof clip.writeText === 'function') {
    try {
      await clip.writeText(text)
      copied = true
    } catch {
      // Ignore permission failure when fallback succeeded
    }
  }
  if (!copied && typeof document !== 'undefined' && typeof document.execCommand === 'function') {
    try {
      document.execCommand('copy')
    } catch {
      // Ignore legacy fallback failure
    }
  }
}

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
  return liveToolDetail(name, inputObj)
}

function isRawJsonSummary(text: string | undefined): boolean {
  if (!text) return false
  const t = text.trim()
  return t.startsWith('{') && (t.endsWith('}') || /"(?:code|description|script|source)"\s*:/.test(t))
}

function normalizeSubCallRecord(raw: unknown, fallbackId: string): PtcSubCallTrace | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null
  const s = raw as Record<string, unknown>
  const name =
    (typeof s.name === 'string' && s.name.trim()) ||
    (typeof s.toolName === 'string' && s.toolName.trim()) ||
    (typeof s.tool === 'string' && s.tool.trim()) ||
    'tool'
  const id =
    (typeof s.id === 'string' && s.id) ||
    (typeof s.callId === 'string' && s.callId) ||
    (typeof s.toolCallId === 'string' && s.toolCallId) ||
    fallbackId
  const rawInput = s.input ?? s.args ?? s.arguments
  const rawOutput = s.output ?? s.result ?? s.content ?? s.error
  const durationRaw = s.durationMs ?? s.duration_ms ?? s.elapsedMs
  const durationMs =
    typeof durationRaw === 'number' && Number.isFinite(durationRaw) && durationRaw >= 0
      ? durationRaw
      : undefined
  const inputStr = rawInput !== undefined ? stringifyStructuredField(rawInput) : undefined
  const outputStr = rawOutput !== undefined ? stringifyStructuredField(rawOutput) : undefined
  const summary =
    (typeof s.summary === 'string' && s.summary.trim()) ||
    deriveToolSummary(name, rawInput)

  return {
    id,
    name,
    ...(summary ? { summary } : {}),
    ...(inputStr !== undefined ? { input: inputStr } : {}),
    ...(outputStr !== undefined ? { output: outputStr } : {}),
    status: normalizeToolStatus(s.status, Boolean(s.isError ?? s.is_error ?? s.error)),
    ...(durationMs !== undefined ? { durationMs } : {}),
  }
}

function normalizeSubCallList(raw: unknown, parentId: string): PtcSubCallTrace[] | undefined {
  if (!Array.isArray(raw) || raw.length === 0) return undefined
  const out: PtcSubCallTrace[] = []
  raw.forEach((item, idx) => {
    const sc = normalizeSubCallRecord(item, `${parentId}-sub-${idx}`)
    if (sc) out.push(sc)
  })
  return out.length > 0 ? out : undefined
}

function mergeSubCallLists(
  existing: PtcSubCallTrace[] | undefined,
  incoming: PtcSubCallTrace[] | undefined,
): PtcSubCallTrace[] | undefined {
  if (!existing || existing.length === 0) return incoming
  if (!incoming || incoming.length === 0) return existing
  const byId = new Map<string, PtcSubCallTrace>()
  const merged: PtcSubCallTrace[] = []
  for (const item of existing) {
    const copy = { ...item }
    byId.set(copy.id, copy)
    merged.push(copy)
  }
  for (const item of incoming) {
    const cur = byId.get(item.id)
    if (!cur) {
      const copy = { ...item }
      byId.set(copy.id, copy)
      merged.push(copy)
    } else {
      if (cur.name === 'tool' && item.name && item.name !== 'tool') cur.name = item.name
      if (!cur.summary && item.summary) cur.summary = item.summary
      if (!cur.input && item.input) cur.input = item.input
      if (item.output && !cur.output) cur.output = item.output
      if (cur.durationMs === undefined && item.durationMs !== undefined) cur.durationMs = item.durationMs
      if (item.status === 'error') cur.status = 'error'
      else if (cur.status !== 'error' && item.status === 'done') cur.status = 'done'
    }
  }
  return merged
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
  const durationMs =
    typeof durationRaw === 'number' && Number.isFinite(durationRaw) && durationRaw >= 0
      ? durationRaw
      : undefined
  const inputStr = rawInput !== undefined ? stringifyStructuredField(rawInput) : undefined
  const outputStr = rawOutput !== undefined ? stringifyStructuredField(rawOutput) : undefined
  const explicitCode =
    typeof t.code === 'string' && t.code.trim().length > 0 ? t.code.replace(/\r\n/g, '\n') : undefined
  const rawSummary = typeof t.summary === 'string' && t.summary.trim() ? t.summary.trim() : undefined
  const subCalls = normalizeSubCallList(t.subCalls ?? t.sub_calls ?? t.ptcSubCalls ?? t.children, id)

  let code = explicitCode
  let summary = rawSummary && !isRawJsonSummary(rawSummary) ? rawSummary : undefined

  if (activityOf(name) === 'code') {
    const ptc = parsePtcRunCodePayload({
      name,
      summary: rawSummary,
      input: inputStr,
      code: explicitCode,
    })
    if (!code && ptc.code) code = ptc.code
    if (!summary && ptc.description) summary = ptc.description
  }

  if (!summary) {
    summary = deriveToolSummary(name, rawInput)
  }

  return {
    id,
    name,
    ...(summary ? { summary } : {}),
    status: normalizeToolStatus(t.status, Boolean(t.isError ?? t.is_error ?? t.error)),
    ...(durationMs !== undefined ? { durationMs } : {}),
    ...(inputStr !== undefined ? { input: inputStr } : {}),
    ...(outputStr !== undefined ? { output: outputStr } : {}),
    ...(code !== undefined ? { code } : {}),
    ...(subCalls ? { subCalls } : {}),
  }
}

function mergeToolTraceInPlace(existing: ChatToolTrace, incoming: ChatToolTrace): void {
  if ((existing.name === 'tool' || !existing.name) && incoming.name && incoming.name !== 'tool') {
    existing.name = incoming.name
  }
  if ((!existing.summary || isRawJsonSummary(existing.summary)) && incoming.summary && !isRawJsonSummary(incoming.summary)) {
    existing.summary = incoming.summary
  }
  if (!existing.input && incoming.input) existing.input = incoming.input
  if (!existing.output && incoming.output) existing.output = incoming.output
  if (!existing.code && incoming.code) existing.code = incoming.code
  if (existing.durationMs === undefined && incoming.durationMs !== undefined) {
    existing.durationMs = incoming.durationMs
  }
  if (incoming.status === 'error') {
    existing.status = 'error'
  } else if (existing.status !== 'error' && incoming.status === 'done') {
    existing.status = 'done'
  }
  const mergedSubs = mergeSubCallLists(existing.subCalls, incoming.subCalls)
  if (mergedSubs && mergedSubs.length > 0) {
    existing.subCalls = mergedSubs
  }
  if (activityOf(existing.name) === 'code') {
    const ptc = parsePtcRunCodePayload(existing)
    if (!existing.code && ptc.code) existing.code = ptc.code
    if ((!existing.summary || isRawJsonSummary(existing.summary)) && ptc.description) {
      existing.summary = ptc.description
    }
  }
}

function normalizeContextInjectionList(raw: unknown): ContextInjectionItem[] {
  if (!Array.isArray(raw) || raw.length === 0) return []
  const out: ContextInjectionItem[] = []
  raw.forEach((item, idx) => {
    if (!item || typeof item !== 'object' || Array.isArray(item)) return
    const rec = item as Record<string, unknown>
    const content = typeof rec.content === 'string' ? rec.content.trim() : ''
    const label = typeof rec.label === 'string' && rec.label.trim() ? rec.label.trim() : ''
    if (!content && !label) return
    const tags = Array.isArray(rec.tags)
      ? rec.tags.filter((t): t is string => typeof t === 'string' && t.trim().length > 0)
      : undefined
    out.push({
      id: (typeof rec.id === 'string' && rec.id) || `ctx-rec-${idx}`,
      label: label || (tags?.[0] ?? 'context'),
      ...(tags && tags.length > 0 ? { tags } : {}),
      content,
    })
  })
  return out
}

function mergeContextInjections(
  existing: ContextInjectionItem[],
  incoming: readonly ContextInjectionItem[],
): ContextInjectionItem[] {
  if (incoming.length === 0) return existing
  const seen = new Set(existing.map((c) => `${c.label}::${c.content}`))
  const next = [...existing]
  for (const item of incoming) {
    const key = `${item.label}::${item.content}`
    if (!seen.has(key)) {
      seen.add(key)
      next.push(item)
    }
  }
  return next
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
 * Knowledge Studio, Build Studio, Quick-Edit, and third-party DSH APPs):
 * - Extracts `<system-reminder>` / `<skill_content>` blocks into structured `ContextInjectionItem`s
 *   and attaches them to the following assistant turn instead of rendering ugly user bubbles.
 * - Unwraps `【用户问题】` user prompt wrappers.
 * - Extracts structured `tools` (`input`/`output`/`summary`/`status`/`durationMs`),
 *   `reasoning`, `timeline`, `visuals`, `contextInjections`, and `durationMs`, and merges
 *   trailing `role: "tool"` result records into matching preceding tool calls.
 */
export function normalizeAgentSessionMessages(
  records: ReadonlyArray<Record<string, unknown>>,
): ChatMessage[] {
  const result: ChatMessage[] = []
  const toolIndexById = new Map<string, ChatToolTrace>()
  let pendingContextInjections: ContextInjectionItem[] = []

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
        if (typeof dur === 'number' && Number.isFinite(dur) && dur >= 0) matched.durationMs = dur
        const extraSubs = normalizeSubCallList(
          rec.subCalls ?? rec.sub_calls ?? rec.ptcSubCalls,
          matched.id,
        )
        if (extraSubs) {
          matched.subCalls = mergeSubCallLists(matched.subCalls, extraSubs)
        }
      }
      return
    }

    if (rawRole !== 'user' && rawRole !== 'assistant' && rawRole !== 'system') return

    const textParts: string[] = []
    const reasoningParts: string[] = []
    const seenReasoning = new Set<string>()
    const tools: ChatToolTrace[] = []
    const msgToolById = new Map<string, ChatToolTrace>()

    const pushReasoning = (raw: string) => {
      const trimmed = raw.trim()
      if (!trimmed || seenReasoning.has(trimmed)) return
      seenReasoning.add(trimmed)
      reasoningParts.push(trimmed)
    }

    const upsertTool = (normalized: ChatToolTrace) => {
      const existing = msgToolById.get(normalized.id)
      if (existing) {
        mergeToolTraceInPlace(existing, normalized)
      } else {
        tools.push(normalized)
        msgToolById.set(normalized.id, normalized)
        toolIndexById.set(normalized.id, normalized)
      }
    }

    const topReasoningDurRaw = rec.reasoningDurationMs ?? rec.reasoning_duration_ms
    let reasoningDurationMs =
      typeof topReasoningDurRaw === 'number' &&
      Number.isFinite(topReasoningDurRaw) &&
      topReasoningDurRaw >= 0
        ? topReasoningDurRaw
        : undefined

    const topText = typeof rec.text === 'string' ? rec.text : ''
    const hasTopText = topText.trim().length > 0
    if (hasTopText) {
      textParts.push(topText)
    }

    if (typeof rec.content === 'string') {
      if (!hasTopText && rec.content.length > 0) {
        textParts.push(rec.content)
      }
    } else if (Array.isArray(rec.content)) {
      rec.content.forEach((part, pIdx) => {
        if (typeof part === 'string') {
          if (!hasTopText && part.length > 0) textParts.push(part)
          return
        }
        if (!part || typeof part !== 'object') return
        const block = part as Record<string, unknown>
        const bType = typeof block.type === 'string' ? block.type.toLowerCase() : ''

        if (bType === 'text' || bType === 'output_text' || bType === 'input_text') {
          if (!hasTopText && typeof block.text === 'string' && block.text.length > 0) {
            textParts.push(block.text)
          }
        } else if (bType === 'thinking' || bType === 'reasoning') {
          const rText =
            (typeof block.thinking === 'string' && block.thinking) ||
            (typeof block.reasoning === 'string' && block.reasoning) ||
            (typeof block.text === 'string' && block.text) ||
            ''
          if (rText) pushReasoning(rText)
          const rDur = block.durationMs ?? block.duration_ms
          if (
            reasoningDurationMs === undefined &&
            typeof rDur === 'number' &&
            Number.isFinite(rDur) &&
            rDur >= 0
          ) {
            reasoningDurationMs = rDur
          }
        } else if (bType === 'tool_use' || bType === 'tool-call' || bType === 'tool_call') {
          const normalized = normalizeToolRecord(block, `tool-${idx}-${pIdx}`)
          if (normalized) upsertTool(normalized)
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
            const dur = block.durationMs ?? block.duration_ms
            if (typeof dur === 'number' && Number.isFinite(dur) && dur >= 0) {
              target.durationMs = dur
            }
            const extraSubs = normalizeSubCallList(
              block.subCalls ?? block.sub_calls ?? block.ptcSubCalls,
              target.id,
            )
            if (extraSubs) {
              target.subCalls = mergeSubCallLists(target.subCalls, extraSubs)
            }
          }
        }
      })
    }

    // Top-level reasoning fields (deduped against content reasoning blocks)
    const topReasoning =
      (typeof rec.reasoning === 'string' && rec.reasoning) ||
      (typeof rec.thinking === 'string' && rec.thinking) ||
      (typeof rec.reasoning_content === 'string' && rec.reasoning_content) ||
      (typeof rec.reasoningContent === 'string' && rec.reasoningContent) ||
      ''
    if (topReasoning.trim()) {
      const joinedExisting = reasoningParts.join('\n\n').trim()
      if (topReasoning.trim() !== joinedExisting) {
        pushReasoning(topReasoning)
      }
    }

    // Top-level tools / toolCalls / tool_calls (merged by id with content tool-call blocks)
    const rawToolsList = rec.tools ?? rec.toolCalls ?? rec.tool_calls
    if (Array.isArray(rawToolsList)) {
      rawToolsList.forEach((rawTool, tIdx) => {
        const normalized = normalizeToolRecord(rawTool, `tool-${idx}-t${tIdx}`)
        if (normalized) upsertTool(normalized)
      })
    }

    const joinedRawText = textParts.join('\n')
    const explicitInjections = normalizeContextInjectionList(rec.contextInjections ?? rec.context_injections)
    const extractedInjections = extractContextInjectionsFromText(joinedRawText)
    const combinedInjections = mergeContextInjections(explicitInjections, extractedInjections)

    const cleanText = stripSystemReminders(joinedRawText, {
      unwrapUserWrapper: rawRole === 'user',
    })
    const reasoning = reasoningParts.join('\n\n').trim() || undefined
    const timeline = rec.timeline ?? rec.todoTimeline
    const visuals = normalizeVisualList(rec.visuals)
    const error = typeof rec.error === 'string' && rec.error.trim() ? rec.error.trim() : undefined
    const streaming = Boolean(rec.streaming)

    const turnDurationRaw = rec.turnDurationMs ?? rec.turn_duration_ms
    const turnDurationMs =
      typeof turnDurationRaw === 'number' && Number.isFinite(turnDurationRaw) && turnDurationRaw >= 0
        ? turnDurationRaw
        : undefined
    const durationRaw = rec.durationMs ?? rec.duration_ms ?? rec.elapsedMs
    const durationMs =
      typeof durationRaw === 'number' && Number.isFinite(durationRaw) && durationRaw >= 0
        ? durationRaw
        : undefined

    if (rawRole === 'user' || rawRole === 'system') {
      if (combinedInjections.length > 0) {
        pendingContextInjections = mergeContextInjections(pendingContextInjections, combinedInjections)
      }
      const rawAttachments = Array.isArray(rec.attachments)
        ? (rec.attachments.filter(
            (a): a is ContextChipItem =>
              Boolean(a && typeof a === 'object' && typeof (a as ContextChipItem).label === 'string'),
          ) as ContextChipItem[])
        : undefined
      if (isMeta || (!cleanText && (!rawAttachments || rawAttachments.length === 0))) return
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
        ...(rawAttachments && rawAttachments.length > 0 ? { attachments: rawAttachments } : {}),
        ...(createdAt !== undefined ? { createdAt } : {}),
        ...(isMeta ? { isMeta: true } : {}),
      })
      return
    } else {
      const turnInjections = mergeContextInjections(pendingContextInjections, combinedInjections)
      pendingContextInjections = []

      // Drop completely empty non-streaming assistant placeholders
      if (
        !cleanText &&
        !reasoning &&
        tools.length === 0 &&
        turnInjections.length === 0 &&
        !timeline &&
        (!visuals || visuals.length === 0) &&
        !error &&
        !streaming
      ) {
        return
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
        role: 'assistant',
        text: cleanText,
        ...(createdAt !== undefined ? { createdAt } : {}),
        ...(streaming ? { streaming: true } : {}),
        ...(tools.length > 0 ? { tools } : {}),
        ...(turnInjections.length > 0 ? { contextInjections: turnInjections } : {}),
        ...(durationMs !== undefined ? { durationMs } : {}),
        ...(turnDurationMs !== undefined ? { turnDurationMs } : {}),
        ...(reasoningDurationMs !== undefined ? { reasoningDurationMs } : {}),
        ...(timeline !== undefined && timeline !== null ? { timeline } : {}),
        ...(visuals ? { visuals } : {}),
        ...(error ? { error } : {}),
        ...(reasoning ? { reasoning } : {}),
        ...(isMeta ? { isMeta: true } : {}),
      })
      return
    }
  })

  return result
}

/**
 * Group consecutive `assistant` messages between user turns into ONE unified `assistant-turn`
 * entry containing chronological `workSteps` (context injections, reasoning, intermediate
 * assistant thoughts, tools), turn `timeline`, `durationMs`, `finalText`, and deduplicated
 * `finalVisuals`.
 * Defensively extracts `<system-reminder>` context injections and drops empty/meta user bubbles
 * without splitting turns.
 */
export function groupChatTurns(messages: readonly ChatMessage[]): GroupedChatEntry[] {
  const entries: GroupedChatEntry[] = []
  let assistantBuf: ChatMessage[] = []
  let pendingContextInjections: ContextInjectionItem[] = []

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
    let explicitTurnDurationMs: number | undefined = undefined
    let firstTs: number | undefined = undefined
    let lastTs: number | undefined = undefined
    let msgDurationSum = 0
    let msgDurationCount = 0
    let toolDurationSum = 0
    let hasToolDuration = false
    const seenVisualKeys = new Set<string>()
    const finalVisuals: VisualBlockPayload[] = []
    const seenContextKeys = new Set<string>()

    const pushContextItem = (item: ContextInjectionItem, keyPrefix: string, index: number) => {
      const dedupeKey = `${item.label}::${item.content}`
      if (seenContextKeys.has(dedupeKey)) return
      seenContextKeys.add(dedupeKey)
      workSteps.push({
        id: `${keyPrefix}:ctx:${item.id || index}`,
        kind: 'context',
        item,
      })
    }

    // Attach any context injections captured from preceding `<system-reminder>` messages
    if (pendingContextInjections.length > 0) {
      pendingContextInjections.forEach((item, cIdx) => {
        pushContextItem(item, batch[0].id, cIdx)
      })
      pendingContextInjections = []
    }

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
      if (msg.createdAt !== undefined) {
        turnCreatedAt = msg.createdAt
        const parsedTs =
          typeof msg.createdAt === 'number' ? msg.createdAt : Date.parse(msg.createdAt)
        if (Number.isFinite(parsedTs)) {
          if (firstTs === undefined || parsedTs < firstTs) firstTs = parsedTs
          if (lastTs === undefined || parsedTs > lastTs) lastTs = parsedTs
        }
      }
      if (msg.timeline !== undefined && msg.timeline !== null) turnTimeline = msg.timeline
      if (msg.error) turnError = msg.error
      if (
        typeof msg.turnDurationMs === 'number' &&
        Number.isFinite(msg.turnDurationMs) &&
        msg.turnDurationMs >= 0
      ) {
        explicitTurnDurationMs =
          explicitTurnDurationMs === undefined
            ? msg.turnDurationMs
            : Math.max(explicitTurnDurationMs, msg.turnDurationMs)
      }
      if (typeof msg.durationMs === 'number' && Number.isFinite(msg.durationMs) && msg.durationMs >= 0) {
        msgDurationSum += msg.durationMs
        msgDurationCount += 1
      }

      if (msg.contextInjections && msg.contextInjections.length > 0) {
        msg.contextInjections.forEach((item, cIdx) => {
          pushContextItem(item, msg.id, cIdx)
        })
      }
      const inlineInjections = extractContextInjectionsFromText(msg.text)
      if (inlineInjections.length > 0) {
        inlineInjections.forEach((item, cIdx) => {
          pushContextItem(item, `${msg.id}:inline`, cIdx)
        })
      }

      const cleanReasoning = msg.reasoning
        ? stripSystemReminders(msg.reasoning, { unwrapUserWrapper: false })
        : ''
      if (cleanReasoning) {
        const hasToolsInMsg = Boolean(msg.tools && msg.tools.length > 0)
        workSteps.push({
          id: `${msg.id}:reasoning`,
          kind: 'reasoning',
          text: cleanReasoning,
          streaming: Boolean(msg.streaming && !cleanedTexts[idx] && !hasToolsInMsg),
          ...(typeof msg.reasoningDurationMs === 'number' &&
          Number.isFinite(msg.reasoningDurationMs) &&
          msg.reasoningDurationMs >= 0
            ? { durationMs: msg.reasoningDurationMs }
            : {}),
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
          if (typeof trace.durationMs === 'number' && Number.isFinite(trace.durationMs) && trace.durationMs >= 0) {
            toolDurationSum += trace.durationMs
            hasToolDuration = true
          }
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
    const timestampSpanMs =
      firstTs !== undefined && lastTs !== undefined && lastTs > firstTs
        ? lastTs - firstTs
        : undefined
    const turnDurationMs =
      explicitTurnDurationMs !== undefined
        ? explicitTurnDurationMs
        : timestampSpanMs !== undefined
          ? timestampSpanMs
          : msgDurationCount > 0
            ? msgDurationSum
            : hasToolDuration
              ? toolDurationSum
              : undefined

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
      ...(turnDurationMs !== undefined ? { durationMs: turnDurationMs } : {}),
      workSteps,
      ...(turnTimeline !== undefined ? { timeline: turnTimeline } : {}),
      finalText,
      finalVisuals,
      messages: batch,
    })
  }

  for (const msg of messages) {
    if (msg.role === 'user') {
      const extracted = mergeContextInjections(
        msg.contextInjections ? [...msg.contextInjections] : [],
        extractContextInjectionsFromText(msg.text),
      )
      if (extracted.length > 0) {
        pendingContextInjections = mergeContextInjections(pendingContextInjections, extracted)
      }
      const clean = stripSystemReminders(msg.text, { unwrapUserWrapper: true })
      const hasAttachments = Boolean(msg.attachments && msg.attachments.length > 0)
      // Defensively skip empty/meta reminder-only user messages without breaking turn grouping
      if (msg.isMeta || (!clean && !hasAttachments)) continue
      flushAssistant()
      entries.push({ kind: 'user', id: msg.id, message: msg, text: clean })
    } else if (msg.role === 'system') {
      const extracted = mergeContextInjections(
        msg.contextInjections ? [...msg.contextInjections] : [],
        extractContextInjectionsFromText(msg.text),
      )
      if (extracted.length > 0) {
        pendingContextInjections = mergeContextInjections(pendingContextInjections, extracted)
      }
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

function isToolTraceActive(trace: ChatToolTrace): boolean {
  if (trace.status === 'running') return true
  return Boolean(trace.subCalls?.some((sc) => sc.status === 'running'))
}

function resolveActiveToolLiveActivity(
  activeTool: ChatToolTrace,
  completedTools: readonly ChatToolTrace[],
  locale: DuiLocale,
): { label: string; activityKind: ProcessActivity } {
  const act = activityOf(activeTool.name)
  if (act === 'code') {
    const ptc = parsePtcRunCodePayload(activeTool)
    const runningSub = activeTool.subCalls
      ? [...activeTool.subCalls].reverse().find((sc) => sc.status === 'running')
      : undefined
    if (runningSub) {
      const subAct = activityOf(runningSub.name)
      const detail =
        ptc.description ||
        liveToolDetail(runningSub.name, runningSub.summary ?? runningSub.input)
      return {
        label: liveActivityLabel(subAct, detail, false, completedTools, locale),
        activityKind: subAct,
      }
    }
    const detail =
      ptc.description ||
      liveToolDetail(activeTool.name, activeTool.summary ?? activeTool.input)
    return {
      label: liveActivityLabel('code', detail, false, completedTools, locale),
      activityKind: 'code',
    }
  }
  const detail = liveToolDetail(activeTool.name, activeTool.summary ?? activeTool.input)
  return {
    label: liveActivityLabel(act, detail, false, completedTools, locale),
    activityKind: act,
  }
}

/**
 * Build a DSH-style natural language summary for a turn's work steps using
 * `doneActivityTitle` / `liveActivityLabel` (no raw `run_code ×26` clutter).
 */
export function buildWorkStepsSummary(
  workSteps: readonly TurnWorkStep[],
  streaming: boolean,
  locale: DuiLocale = 'zh',
): WorkStepsSummaryInfo {
  const toolTraces: ChatToolTrace[] = []
  const completedTools: ChatToolTrace[] = []
  let runningCount = 0
  let errorCount = 0
  let nonToolCount = 0
  let durationSum = 0
  let hasDuration = false
  let activeTool: ChatToolTrace | null = null

  for (const step of workSteps) {
    if (step.kind === 'tool') {
      toolTraces.push(step.trace)
      if (isToolTraceActive(step.trace)) {
        runningCount += 1
        activeTool = step.trace
      } else {
        completedTools.push(step.trace)
      }
      if (step.trace.status === 'error') errorCount += 1
      if (typeof step.trace.durationMs === 'number' && Number.isFinite(step.trace.durationMs)) {
        durationSum += step.trace.durationMs
        hasDuration = true
      }
    } else {
      nonToolCount += 1
    }
  }

  const totalSteps = toolTraces.length > 0 ? toolTraces.length : nonToolCount
  let label: string
  if (streaming || runningCount > 0) {
    if (activeTool) {
      label = resolveActiveToolLiveActivity(activeTool, completedTools, locale).label
    } else {
      label = liveActivityLabel('thinking', undefined, false, completedTools, locale)
    }
  } else {
    label = doneActivityTitle(toolTraces, locale)
  }

  return {
    label,
    totalSteps,
    toolCount: toolTraces.length,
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

function resolveLiveActivityInfo(
  activity: LiveActivityState | null | undefined,
  priorToolNames: readonly string[],
  locale: DuiLocale,
): { label: string; activityKind: ProcessActivity; showSubagentPill: boolean } {
  if (!activity) {
    return {
      label: liveActivityLabel('thinking', undefined, false, priorToolNames, locale),
      activityKind: 'thinking',
      showSubagentPill: false,
    }
  }

  const subCount = Math.max(0, Number(activity.activeSubagents) || 0)
  const rawDetail = activity.detail?.trim() || undefined

  if (activity.phase === 'tool' && activity.toolName) {
    const actKind = activityOf(activity.toolName)
    const detail = liveToolDetail(activity.toolName, rawDetail) ?? rawDetail
    return {
      label: liveActivityLabel(actKind, detail, false, priorToolNames, locale),
      activityKind: actKind,
      showSubagentPill: actKind !== 'subagents' && subCount > 0,
    }
  }

  if (activity.phase === 'subagent' || subCount > 0) {
    const detail =
      rawDetail ||
      (subCount > 0
        ? locale === 'en'
          ? `${subCount} active`
          : `${subCount} 个并行`
        : undefined)
    return {
      label: liveActivityLabel('subagents', detail, false, priorToolNames, locale),
      activityKind: 'subagents',
      showSubagentPill: false,
    }
  }

  return {
    label: liveActivityLabel('thinking', undefined, false, priorToolNames, locale),
    activityKind: 'thinking',
    showSubagentPill: false,
  }
}

export function formatLiveActivityLabel(
  activity: LiveActivityState | null | undefined,
  locale: DuiLocale = 'zh',
): { primary: string; showSubagentPill: boolean } {
  const info = resolveLiveActivityInfo(activity, [], locale)
  return { primary: info.label, showSubagentPill: info.showSubagentPill }
}

function formatDurationBadge(ms: number): string {
  return ms >= 1000 ? `${(ms / 1000).toFixed(1)}s` : `${Math.round(ms)}ms`
}

/* -------------------------------------------------------------------------- *
 * DSH 4-Layer Process Components (Layers 1 -> 2 -> 3 -> 4)
 * -------------------------------------------------------------------------- */

function ActivityStepIcon({ activity, size = 14 }: { activity: ProcessActivity; size?: number }) {
  switch (activity) {
    case 'context':
      return <ContextInjectIcon size={size} />
    case 'thinking':
      return <ThinkingIcon size={size} />
    case 'read':
    case 'readImage':
    case 'webFetch':
      return <FileTextIcon size={size} />
    case 'search':
      return <SearchIcon size={size} />
    case 'write':
    case 'edit':
      return <EditIcon size={size} />
    case 'commands':
      return <TerminalIcon size={size} />
    case 'code':
      return <CodeIcon size={size} />
    case 'webSearch':
      return <GlobeIcon size={size} />
    case 'subagents':
      return <AgentsIcon size={size} />
    case 'plan':
      return <PlanIcon size={size} />
    case 'questions':
      return <MessageSquareIcon size={size} />
    default:
      return <SparklesIcon size={size} />
  }
}

function formatPrettyPayload(raw: string): string {
  const trimmed = raw.trim()
  if (
    (trimmed.startsWith('{') && trimmed.endsWith('}')) ||
    (trimmed.startsWith('[') && trimmed.endsWith(']'))
  ) {
    try {
      return JSON.stringify(JSON.parse(trimmed), null, 2)
    } catch {
      return raw
    }
  }
  return raw
}

function PtcCodeBlock({ code, locale }: { code: string; locale: DuiLocale }) {
  const [copied, setCopied] = useState(false)
  const en = locale === 'en'

  const handleCopy = () => {
    const clip = typeof navigator !== 'undefined' ? navigator.clipboard : undefined
    if (clip && typeof clip.writeText === 'function') {
      void clip.writeText(code).then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 1600)
      })
    }
  }

  return (
    <div className="dui-md-codewrap dui-l4-code">
      <div className="dui-md-codebar">
        <span className="dui-md-codelang dui-mono">TypeScript</span>
        <button
          type="button"
          className="dui-code-copy"
          aria-label={en ? 'Copy code' : '复制代码'}
          onClick={handleCopy}
        >
          {copied ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
          <span>{copied ? (en ? 'Copied' : '已复制') : en ? 'Copy' : '复制'}</span>
        </button>
      </div>
      <pre className="dui-md-pre dui-l4-code-pre">
        <code>{code}</code>
      </pre>
    </div>
  )
}

function PtcSubCallRow({ subCall, locale }: { subCall: PtcSubCallTrace; locale: DuiLocale }) {
  const [open, setOpen] = useState(subCall.status === 'error')
  const en = locale === 'en'
  const act = activityOf(subCall.name)
  const actionLabel = humanizeToolAction(subCall.name, locale)
  const detail = liveToolDetail(subCall.name, subCall.summary ?? subCall.input) ?? ''
  const hasDetail = Boolean(subCall.input || subCall.output)
  const isRunning = subCall.status === 'running'

  return (
    <div
      className="dui-l4-subcall"
      data-status={subCall.status || 'done'}
      data-open={open ? 'true' : undefined}
    >
      <button
        type="button"
        className="dui-l4-subcall-row"
        disabled={!hasDetail}
        aria-expanded={hasDetail ? open : undefined}
        onClick={() => hasDetail && setOpen((v) => !v)}
      >
        <span
          className="dui-l4-subcall-icon"
          data-expandable={hasDetail ? 'true' : undefined}
          aria-hidden="true"
        >
          <span className="dui-l4-subcall-icon-default">
            <ActivityStepIcon activity={act} size={13} />
          </span>
          {hasDetail && (
            <span className="dui-l4-subcall-icon-chevron">
              {open ? <ChevronUpIcon size={12} /> : <ChevronDownIcon size={12} />}
            </span>
          )}
        </span>

        <span className="dui-l4-subcall-copy">
          {isRunning ? (
            <TextShimmer active className="dui-l3-shimmer">
              {detail ? `${actionLabel} · ${detail}` : actionLabel}
            </TextShimmer>
          ) : (
            <>
              <span className="dui-l4-subcall-primary">{actionLabel}</span>
              {detail && (
                <>
                  <span className="dui-l3-sep" aria-hidden="true">·</span>
                  <span className="dui-l4-subcall-detail" title={detail}>
                    {detail}
                  </span>
                </>
              )}
            </>
          )}
        </span>

        {(subCall.status === 'error' || subCall.durationMs !== undefined) && (
          <span className="dui-l3-meta dui-num">
            {subCall.status === 'error' && (
              <span className="dui-dot" data-state="error" aria-label={en ? 'Error' : '失败'} />
            )}
            {subCall.durationMs !== undefined && (
              <span className="dui-l3-dur">{formatDurationBadge(subCall.durationMs)}</span>
            )}
          </span>
        )}
      </button>

      {hasDetail && (
        <div className="dui-collapse" data-open={open ? 'true' : undefined}>
          <div className="dui-collapse-body">
            <div className="dui-l4-subcall-body">
              {subCall.input && (
                <div className="dui-l4-section">
                  <div className="dui-l4-section-label">{en ? 'Input' : '输入'}</div>
                  <pre className="dui-l4-pre">
                    <code>{formatPrettyPayload(subCall.input)}</code>
                  </pre>
                </div>
              )}
              {subCall.output && (
                <div className="dui-l4-section">
                  <div className="dui-l4-section-label">{en ? 'Output' : '输出'}</div>
                  <pre className="dui-l4-pre">
                    <code>{subCall.output}</code>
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

/**
 * Layer 3 (`.dui-l3-step`) + Layer 4 (`.dui-l4-well`)
 * Frameless inline step row that expands smoothly into a soft neutral detail well.
 */
function ProcessStepRow({
  step,
  locale,
  renderMath,
  renderVisualBlock,
  onCitationClick,
  resolveImageUrl,
}: {
  step: TurnWorkStep
  locale: DuiLocale
  renderMath?: (latex: string, displayMode: boolean) => React.ReactNode
  renderVisualBlock?: (payload: VisualBlockPayload, index: number) => React.ReactNode
  onCitationClick?: (citation: CitationTarget) => void
  resolveImageUrl?: ImageUrlResolver
}) {
  const defaultOpen = step.kind === 'tool' && step.trace.status === 'error'
  const [open, setOpen] = useState(defaultOpen)
  const en = locale === 'en'

  let iconNode: React.ReactNode
  let titlePrimary = ''
  let titleDetail = ''
  let shimmerActive = false
  let statusAttr: string | undefined = undefined
  let durationMs: number | undefined = undefined
  let hasDetail = false
  const isPtcCode = step.kind === 'tool' && activityOf(step.trace.name) === 'code'
  const ptc = isPtcCode ? parsePtcRunCodePayload(step.trace) : null
  const subCalls = step.kind === 'tool' && step.trace.subCalls ? step.trace.subCalls : []
  const hasRunningSubCall = subCalls.some((sc) => sc.status === 'running')

  if (step.kind === 'context') {
    iconNode = <ContextInjectIcon size={14} />
    titlePrimary = en ? 'Context injection' : '上下文注入'
    titleDetail = step.item.label
    hasDetail = Boolean(step.item.content || (step.item.tags && step.item.tags.length > 0))
  } else if (step.kind === 'reasoning') {
    const liveThinking = Boolean(step.streaming)
    iconNode = (
      <ThinkingIcon
        size={14}
        className={liveThinking ? 'dui-thinking-pulse' : undefined}
      />
    )
    titlePrimary = liveThinking ? (en ? 'Thinking' : '思考中') : en ? 'Thinking' : '思考'
    shimmerActive = liveThinking
    durationMs = step.durationMs
    hasDetail = step.text.trim().length > 0
  } else if (step.kind === 'thought') {
    iconNode = <MessageSquareIcon size={14} />
    titlePrimary = en ? 'Intermediate analysis' : '中间分析'
    const compact = step.text.replace(/\s+/g, ' ').trim()
    titleDetail = compact.length > 56 ? `${compact.slice(0, 55)}…` : compact
    hasDetail = step.text.trim().length > 0
  } else if (isPtcCode && ptc) {
    iconNode = <ActivityStepIcon activity="code" size={14} />
    titlePrimary = humanizeToolAction(step.trace.name, locale)
    titleDetail =
      ptc.description ||
      liveToolDetail(step.trace.name, step.trace.summary ?? step.trace.input) ||
      ''
    shimmerActive = step.trace.status === 'running' || hasRunningSubCall
    statusAttr = step.trace.status || 'done'
    durationMs = step.trace.durationMs
    hasDetail = Boolean(ptc.code || step.trace.input || step.trace.output || subCalls.length > 0)
  } else {
    const act = activityOf(step.trace.name)
    iconNode = <ActivityStepIcon activity={act} size={14} />
    titlePrimary = humanizeToolAction(step.trace.name, locale)
    titleDetail = liveToolDetail(step.trace.name, step.trace.summary ?? step.trace.input) ?? ''
    shimmerActive = step.trace.status === 'running'
    statusAttr = step.trace.status || 'done'
    durationMs = step.trace.durationMs
    hasDetail = Boolean(step.trace.input || step.trace.output)
  }

  const subCallPillLabel =
    subCalls.length === 1
      ? subCalls[0].name
      : subCalls.length > 1
        ? en
          ? `${subCalls.length} calls`
          : `${subCalls.length} 次调用`
        : ''

  return (
    <div
      className="dui-l3-step"
      data-kind={step.kind}
      data-ptc={isPtcCode ? 'true' : undefined}
      data-status={statusAttr}
      data-open={open ? 'true' : undefined}
    >
      <button
        type="button"
        className="dui-l3-row"
        disabled={!hasDetail}
        aria-expanded={hasDetail ? open : undefined}
        onClick={() => hasDetail && setOpen((v) => !v)}
      >
        <span className="dui-l3-icon-slot" data-expandable={hasDetail ? 'true' : undefined} aria-hidden="true">
          <span className="dui-l3-icon-default">{iconNode}</span>
          {hasDetail && (
            <span className="dui-l3-icon-chevron">
              {open ? <ChevronUpIcon size={13} /> : <ChevronDownIcon size={13} />}
            </span>
          )}
        </span>

        <span className="dui-l3-copy">
          {shimmerActive ? (
            <TextShimmer active className="dui-l3-shimmer">
              {titleDetail ? `${titlePrimary} · ${titleDetail}` : titlePrimary}
            </TextShimmer>
          ) : (
            <>
              <span className="dui-l3-primary">{titlePrimary}</span>
              {titleDetail && (
                <>
                  <span className="dui-l3-sep" aria-hidden="true">·</span>
                  <span className="dui-l3-detail" title={titleDetail}>
                    {titleDetail}
                  </span>
                </>
              )}
            </>
          )}
        </span>

        {(subCallPillLabel || statusAttr === 'error' || durationMs !== undefined) && (
          <span className="dui-l3-meta dui-num">
            {subCallPillLabel && (
              <span
                className="dui-pill dui-l3-subcalls-pill"
                data-running={hasRunningSubCall ? 'true' : undefined}
              >
                {hasRunningSubCall ? (
                  <TextShimmer active>{subCallPillLabel}</TextShimmer>
                ) : (
                  subCallPillLabel
                )}
              </span>
            )}
            {statusAttr === 'error' && (
              <span className="dui-dot" data-state="error" aria-label={en ? 'Error' : '失败'} />
            )}
            {durationMs !== undefined && (
              <span className="dui-l3-dur">{formatDurationBadge(durationMs)}</span>
            )}
          </span>
        )}
      </button>

      {hasDetail && (
        <div className="dui-collapse" data-open={open ? 'true' : undefined}>
          <div className="dui-collapse-body">
            <div className="dui-l4-well" data-kind={step.kind} data-ptc={isPtcCode ? 'true' : undefined}>
              {step.kind === 'context' && (
                <>
                  {step.item.tags && step.item.tags.length > 0 && (
                    <div className="dui-l4-tags">
                      {step.item.tags.map((tag) => (
                        <span key={tag} className="dui-l4-tag">
                          <span className="dui-l4-tag-name">{tag}</span>
                          <span className="dui-l4-tag-status">{en ? 'loaded' : '已载入'}</span>
                        </span>
                      ))}
                    </div>
                  )}
                  {step.item.content && (
                    <pre className="dui-l4-pre">{step.item.content}</pre>
                  )}
                </>
              )}

              {step.kind === 'reasoning' && (
                <div className="dui-l4-reasoning-prose">
                  <MarkdownRich
                    text={step.text}
                    locale={locale}
                    streaming={Boolean(step.streaming)}
                    renderMath={renderMath}
                    renderVisualBlock={renderVisualBlock}
                    onCitationClick={onCitationClick}
                    resolveImageUrl={resolveImageUrl}
                  />
                </div>
              )}

              {step.kind === 'thought' && (
                <MarkdownRich
                  text={step.text}
                  locale={locale}
                  renderMath={renderMath}
                  renderVisualBlock={renderVisualBlock}
                  onCitationClick={onCitationClick}
                  resolveImageUrl={resolveImageUrl}
                />
              )}

              {step.kind === 'tool' && isPtcCode && ptc && (
                <div className="dui-l4-ptc">
                  {typeof step.trace.durationMs === 'number' && (
                    <div className="dui-l4-tool-meta dui-num">
                      <span className="dui-pill">
                        {en
                          ? `Duration ${formatDurationBadge(step.trace.durationMs)}`
                          : `耗时 ${formatDurationBadge(step.trace.durationMs)}`}
                      </span>
                    </div>
                  )}
                  {ptc.code ? (
                    <PtcCodeBlock code={ptc.code} locale={locale} />
                  ) : step.trace.input ? (
                    <div className="dui-l4-section">
                      <div className="dui-l4-section-label">{en ? 'Input' : '输入'}</div>
                      <pre className="dui-l4-pre">
                        <code>{step.trace.input}</code>
                      </pre>
                    </div>
                  ) : null}
                  {subCalls.length > 0 && (
                    <div className="dui-l4-section">
                      <div className="dui-l4-section-label">
                        {en ? `Sub-calls (${subCalls.length})` : `工具调用 (${subCalls.length})`}
                      </div>
                      <div className="dui-l4-subcalls">
                        {subCalls.map((sc) => (
                          <PtcSubCallRow key={sc.id} subCall={sc} locale={locale} />
                        ))}
                      </div>
                    </div>
                  )}
                  {step.trace.output && (
                    <div className="dui-l4-section">
                      <div className="dui-l4-section-label">{en ? 'Output' : '输出'}</div>
                      <pre className="dui-l4-pre">
                        <code>{step.trace.output}</code>
                      </pre>
                    </div>
                  )}
                </div>
              )}

              {step.kind === 'tool' && !isPtcCode && (
                <div className="dui-l4-tool">
                  {typeof step.trace.durationMs === 'number' && (
                    <div className="dui-l4-tool-meta dui-num">
                      <span className="dui-pill">
                        {en
                          ? `Duration ${formatDurationBadge(step.trace.durationMs)}`
                          : `耗时 ${formatDurationBadge(step.trace.durationMs)}`}
                      </span>
                    </div>
                  )}
                  {step.trace.input && (
                    <div className="dui-l4-section">
                      <div className="dui-l4-section-label">{en ? 'Input' : '输入'}</div>
                      <pre className="dui-l4-pre">
                        <code>{formatPrettyPayload(step.trace.input)}</code>
                      </pre>
                    </div>
                  )}
                  {step.trace.output && (
                    <div className="dui-l4-section">
                      <div className="dui-l4-section-label">{en ? 'Output' : '输出'}</div>
                      <pre className="dui-l4-pre">
                        <code>{step.trace.output}</code>
                      </pre>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/**
 * Layer 2 (`.dui-l2-group`) — Process Stage Group Toggle.
 * Shows settled `doneActivityTitle` or live `<TextShimmer active>` (with anti-flicker hold),
 * expanding cleanly into Layer 3 step rows.
 */
function ProcessStageGroup({
  steps,
  live,
  desiredLiveTitle,
  liveActivityKind = 'thinking',
  subagentCount = 0,
  elapsedSec = 0,
  recentAction,
  defaultOpen,
  locale,
  renderMath,
  renderVisualBlock,
  onCitationClick,
  resolveImageUrl,
}: {
  steps: readonly TurnWorkStep[]
  live: boolean
  desiredLiveTitle?: string
  liveActivityKind?: ProcessActivity
  subagentCount?: number
  elapsedSec?: number
  recentAction?: string
  defaultOpen: boolean
  locale: DuiLocale
  renderMath?: (latex: string, displayMode: boolean) => React.ReactNode
  renderVisualBlock?: (payload: VisualBlockPayload, index: number) => React.ReactNode
  onCitationClick?: (citation: CitationTarget) => void
  resolveImageUrl?: ImageUrlResolver
}) {
  const [open, setOpen] = useState(defaultOpen)

  useEffect(() => {
    if (defaultOpen) setOpen(true)
  }, [defaultOpen])

  const toolTraces = useMemo(
    () =>
      steps
        .filter((s): s is Extract<TurnWorkStep, { kind: 'tool' }> => s.kind === 'tool')
        .map((s) => s.trace),
    [steps],
  )

  const settledTitle = useMemo(() => doneActivityTitle(toolTraces, locale), [toolTraces, locale])
  const fallbackLive = useMemo(
    () => liveActivityLabel('thinking', undefined, false, toolTraces, locale),
    [toolTraces, locale],
  )
  const stableLiveTitle = useStableLiveProcessTitle(desiredLiveTitle || fallbackLive, live, 500)

  const canExpand = steps.length > 0
  const isExpanded = canExpand && open

  return (
    <div
      className="dui-l2-group"
      data-live={live ? 'true' : undefined}
      data-open={isExpanded ? 'true' : undefined}
    >
      <button
        type="button"
        className="dui-l2-toggle"
        disabled={!canExpand}
        aria-expanded={canExpand ? isExpanded : undefined}
        onClick={() => canExpand && setOpen((v) => !v)}
      >
        <span
          className="dui-l2-icon-slot"
          data-live-swap={live && canExpand ? 'true' : undefined}
          aria-hidden="true"
        >
          {live ? (
            <>
              <span className="dui-l2-icon-live">
                <ActivityStepIcon activity={liveActivityKind} size={14} />
              </span>
              {canExpand && (
                <span className="dui-l2-icon-hover">
                  {isExpanded ? <ChevronUpIcon size={13} /> : <ChevronDownIcon size={13} />}
                </span>
              )}
            </>
          ) : (
            <span className="dui-l2-chevron">
              {isExpanded ? <ChevronUpIcon size={13} /> : <ChevronDownIcon size={13} />}
            </span>
          )}
        </span>

        <span className="dui-l2-title-wrap">
          {live ? (
            <TextShimmer active className="dui-l2-shimmer">
              {stableLiveTitle}
            </TextShimmer>
          ) : (
            <span className="dui-l2-label">{settledTitle}</span>
          )}
        </span>

        {live && subagentCount > 0 && (
          <span className="dui-pill dui-num" data-tone="accent">
            {locale === 'en' ? `${subagentCount} subagents` : `${subagentCount} 个子代理`}
          </span>
        )}

        {live && elapsedSec > 0 && (
          <span className="dui-l2-timer dui-num">{formatElapsedMmSs(elapsedSec)}</span>
        )}
      </button>

      {live && recentAction && steps.length === 0 && (
        <div className="dui-l2-recent" title={recentAction}>
          {locale === 'en' ? `Recent: ${recentAction}` : `最近步骤：${recentAction}`}
        </div>
      )}

      {isExpanded && (
        <div className="dui-l3-list">
          {steps.map((step) => (
            <ProcessStepRow
              key={step.id}
              step={step}
              locale={locale}
              renderMath={renderMath}
              renderVisualBlock={renderVisualBlock}
              onCitationClick={onCitationClick}
              resolveImageUrl={resolveImageUrl}
            />
          ))}
        </div>
      )}
    </div>
  )
}

/**
 * Unified Live Process Header used when a turn is actively running before any assistant
 * message chunk has arrived (both `mode="build"` initial state and `mode="chat"` pending state).
 */
function LiveProcessPlaceholder({
  liveActivity,
  elapsedSec,
  locale,
}: {
  liveActivity?: LiveActivityState | null
  elapsedSec: number
  locale: DuiLocale
}) {
  const liveInfo = resolveLiveActivityInfo(liveActivity, [], locale)
  const subCount = Math.max(0, Number(liveActivity?.activeSubagents) || 0)
  const lastRecentAction =
    liveActivity?.recentActions && liveActivity.recentActions.length > 0
      ? liveActivity.recentActions[liveActivity.recentActions.length - 1]
      : undefined

  return (
    <div className="dui-l1-turn-process" data-live="true" data-open="true" role="status" aria-live="polite">
      <ProcessStageGroup
        steps={[]}
        live={true}
        desiredLiveTitle={liveInfo.label}
        liveActivityKind={liveInfo.activityKind}
        subagentCount={liveInfo.showSubagentPill ? subCount : 0}
        elapsedSec={elapsedSec}
        recentAction={lastRecentAction}
        defaultOpen={false}
        locale={locale}
      />
    </div>
  )
}

function AssistantTurnView({
  turn,
  locale,
  foldCompletedTurns,
  collapsedReplyMode,
  timelineAutoCollapse,
  liveActivity,
  elapsedSec,
  renderMath,
  renderVisualBlock,
  onCitationClick,
  resolveImageUrl,
}: {
  turn: Extract<GroupedChatEntry, { kind: 'assistant-turn' }>
  locale: DuiLocale
  foldCompletedTurns: boolean
  collapsedReplyMode: AgentCollapsedReplyMode
  timelineAutoCollapse: boolean
  liveActivity?: LiveActivityState | null
  elapsedSec?: number
  renderMath?: (latex: string, displayMode: boolean) => React.ReactNode
  renderVisualBlock?: (payload: VisualBlockPayload, index: number) => React.ReactNode
  onCitationClick?: (citation: CitationTarget) => void
  resolveImageUrl?: ImageUrlResolver
}) {
  const [l1Open, setL1Open] = useState(() => turn.streaming || !foldCompletedTurns)

  // Sync if caller switches between concise/detailed or foldCompletedTurns changes
  useEffect(() => {
    if (turn.streaming) {
      setL1Open(true)
    } else {
      setL1Open(!foldCompletedTurns)
    }
  }, [foldCompletedTurns, turn.streaming])

  const hasSteps = turn.workSteps.length > 0

  // Compute live activity title & kind when streaming
  const liveMeta = useMemo(() => {
    if (!turn.streaming) return null
    const completedTools: ChatToolTrace[] = []
    let activeTool: ChatToolTrace | null = null
    for (const step of turn.workSteps) {
      if (step.kind === 'tool') {
        if (isToolTraceActive(step.trace)) activeTool = step.trace
        else completedTools.push(step.trace)
      }
    }
    if (activeTool) {
      const resolved = resolveActiveToolLiveActivity(activeTool, completedTools, locale)
      return {
        label: resolved.label,
        activityKind: resolved.activityKind,
        showSubagentPill: false,
      }
    }
    const completedToolNames: string[] = []
    for (const t of completedTools) {
      if (t.subCalls && t.subCalls.length > 0) {
        for (const sc of t.subCalls) completedToolNames.push(sc.name)
      }
      completedToolNames.push(t.name)
    }
    return resolveLiveActivityInfo(liveActivity, completedToolNames, locale)
  }, [turn.streaming, turn.workSteps, liveActivity, locale])

  const turnHeaderLabel = useMemo(
    () =>
      formatTurnHeaderLabel({
        durationMs: turn.durationMs,
        error: turn.error,
        locale,
      }),
    [turn.durationMs, turn.error, locale],
  )

  const subCount = Math.max(0, Number(liveActivity?.activeSubagents) || 0)

  // In `collapsedReplyMode === 'all'`, intermediate thoughts remain visible even when Layer 1 is collapsed.
  const externalThoughts =
    !l1Open && !turn.streaming && collapsedReplyMode === 'all'
      ? turn.workSteps.filter(
          (s): s is Extract<TurnWorkStep, { kind: 'thought' }> => s.kind === 'thought',
        )
      : []

  const hasRunningTool = useMemo(
    () => turn.workSteps.some((s) => s.kind === 'tool' && isToolTraceActive(s.trace)),
    [turn.workSteps],
  )
  const isActivelyStreamingFinalText =
    turn.streaming && turn.finalText.trim().length > 0 && !hasRunningTool

  return (
    <div className="dui-ai-turn" data-streaming={turn.streaming ? 'true' : undefined}>
      {/* Layer 1 + Layer 2 + Layer 3 + Layer 4: DSH Native Turn Process */}
      {turn.streaming && !isActivelyStreamingFinalText ? (
        <div
          className="dui-l1-turn-process"
          data-live="true"
          data-open="true"
          role="status"
          aria-live="polite"
        >
          <ProcessStageGroup
            steps={turn.workSteps}
            live={true}
            desiredLiveTitle={liveMeta?.label}
            liveActivityKind={liveMeta?.activityKind ?? 'thinking'}
            subagentCount={liveMeta?.showSubagentPill ? subCount : 0}
            elapsedSec={elapsedSec}
            defaultOpen={!foldCompletedTurns}
            locale={locale}
            renderMath={renderMath}
            renderVisualBlock={renderVisualBlock}
            onCitationClick={onCitationClick}
            resolveImageUrl={resolveImageUrl}
          />
        </div>
      ) : hasSteps ? (
        <div className="dui-l1-turn-process" data-open={l1Open ? 'true' : undefined}>
          <button
            type="button"
            className="dui-l1-toggle"
            aria-expanded={l1Open}
            onClick={() => setL1Open((v) => !v)}
          >
            <span className="dui-l1-label dui-num">{turnHeaderLabel}</span>
            <span className="dui-l1-chevron" aria-hidden="true">
              {l1Open ? <ChevronUpIcon size={13} /> : <ChevronDownIcon size={13} />}
            </span>
          </button>

          {l1Open && (
            <div className="dui-l1-body">
              <ProcessStageGroup
                steps={turn.workSteps}
                live={false}
                defaultOpen={true}
                locale={locale}
                renderMath={renderMath}
                renderVisualBlock={renderVisualBlock}
                onCitationClick={onCitationClick}
                resolveImageUrl={resolveImageUrl}
              />
            </div>
          )}
        </div>
      ) : null}

      {/* Optional Intermediate Thoughts if collapsedReplyMode === 'all' */}
      {externalThoughts.map((thought) => (
        <div key={thought.id} className="dui-step-thought-inline">
          <MarkdownRich
            text={thought.text}
            locale={locale}
            renderMath={renderMath}
            renderVisualBlock={renderVisualBlock}
            onCitationClick={onCitationClick}
            resolveImageUrl={resolveImageUrl}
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
            resolveImageUrl={resolveImageUrl}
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

  /* ---- DSH-Aligned 4-Layer Process Folding & History Management ---- */
  /** `'concise'` (default, DSH-aligned) folds completed turns into Layer 1 (`已完成，用时 4 秒 ⌄`); `'detailed'` starts expanded. */
  stepDisplayMode?: AgentStepDisplayMode
  /** Explicit override for folding completed turns (defaults to `stepDisplayMode !== 'detailed'`). */
  foldCompletedTurns?: boolean
  /** `'final-only'` (default, DSH-aligned) shows only the final answer when Layer 1 is collapsed; `'all'` keeps intermediate notes visible. */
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

  /* ---- Unified Multi-Turn Messages (works in BOTH `chat` and `build` modes!) ---- */
  messages?: ChatMessage[]
  emptyTitle?: string
  emptyDescription?: string
  emptyState?: React.ReactNode
  quickPrompts?: QuickPromptItem[]
  renderMath?: (latex: string, displayMode: boolean) => React.ReactNode
  renderVisualBlock?: (payload: VisualBlockPayload, index: number) => React.ReactNode
  onCitationClick?: (citation: CitationTarget) => void
  /** Optional sync/async resolver for embedded images inside markdown responses. */
  resolveImageUrl?: ImageUrlResolver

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
  queuedCount?: number
  elapsedSec?: number
  lastError?: string | null
  notice?: { kind: 'status' | 'error'; text: string } | null

  /* ---- Context Chips Bar (above composer) ---- */
  contextChips?: ContextChipItem[]
  onRemoveContextChip?: (id: string) => void
  onAddContextChip?: (chip: ContextChipItem) => void
  /** Enable text-selection floating toolbar (`添加到对话` | `复制`) in message regions. Defaults to `true` when `showComposer || Boolean(onAddContextChip)`. */
  enableSelectionQuote?: boolean

  /* ---- Docked Composer (powered by unified ChatComposer) ---- */
  showComposer?: boolean
  inputValue?: string
  defaultInputValue?: string
  onInputChange?: (value: string) => void
  onSend?: (text: string, mode?: ChatComposerSendMode) => void | Promise<void>
  onStop?: () => void
  supportSteerQueue?: boolean
  sending?: boolean
  stopping?: boolean
  placeholder?: string
  showVoice?: boolean
  voiceProps?: Partial<Omit<VoiceButtonProps, 'onTranscript'>>
  showModelSelector?: boolean
  model?: DuiModelSelection | null
  modelCatalog?: DuiModelCatalogPayload | null
  loadModelCatalog?: () => Promise<DuiModelCatalogPayload | null>
  onModelChange?: (next: DuiModelSelection) => void | Promise<void>
  modelDisabled?: boolean
  showAddButton?: boolean
  addButtonLabel?: string
  onAddClick?: () => void
  composerLeading?: React.ReactNode
  composerTrailing?: React.ReactNode
  triggers?: ComposerTriggerConfig[]
  triggerPlacement?: 'above' | 'below'
}

export function AgentOutputView({
  mode,
  locale = 'zh',
  compactMode = false,
  className,

  stepDisplayMode = 'concise',
  foldCompletedTurns,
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
  resolveImageUrl,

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
  queuedCount = 0,
  elapsedSec = 0,
  lastError = null,
  notice = null,

  contextChips,
  onRemoveContextChip,
  onAddContextChip,
  enableSelectionQuote,

  showComposer = true,
  inputValue,
  defaultInputValue = '',
  onInputChange,
  onSend,
  onStop,
  supportSteerQueue = true,
  sending = false,
  stopping = false,
  placeholder,
  showVoice = true,
  voiceProps,
  showModelSelector = false,
  model,
  modelCatalog,
  loadModelCatalog,
  onModelChange,
  modelDisabled = false,
  showAddButton,
  addButtonLabel,
  onAddClick,
  composerLeading,
  composerTrailing,
  triggers,
  triggerPlacement = 'above',
}: AgentOutputViewProps) {
  const effectiveMode: 'build' | 'chat' =
    mode ?? (Array.isArray(messages) ? 'chat' : 'build')
  const effectiveFoldCompleted =
    foldCompletedTurns !== undefined ? foldCompletedTurns : stepDisplayMode !== 'detailed'
  const selectionQuoteEnabled =
    enableSelectionQuote !== undefined
      ? enableSelectionQuote
      : Boolean(showComposer || onAddContextChip)

  const [historyOpen, setHistoryOpen] = useState(false)
  const [historyDrawerStyle, setHistoryDrawerStyle] = useState<React.CSSProperties | null>(null)
  const [userScrolledUp, setUserScrolledUp] = useState(false)
  const [internalQuoteChips, setInternalQuoteChips] = useState<ContextChipItem[]>([])
  const [selectionPopover, setSelectionPopover] = useState<ActiveSelectionPopoverState | null>(null)

  const stageRef = useRef<HTMLDivElement | null>(null)
  const scrollerRef = useRef<HTMLDivElement | null>(null)
  const streamRef = useRef<HTMLDivElement | null>(null)
  const popoverRef = useRef<HTMLDivElement | null>(null)
  const composerTextareaRef = useRef<HTMLTextAreaElement | null>(null)
  const historyMenuRef = useRef<HTMLDivElement | null>(null)
  const historyDrawerRef = useRef<HTMLDivElement | null>(null)
  const hadAskRef = useRef(false)
  const pointerDownInStreamRef = useRef(false)
  const quoteSeqRef = useRef(0)
  const scrollOriginRef = useRef({ scrollTop: 0, scrollLeft: 0, winY: 0, winX: 0 })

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

  // Auto-scroll smoothly when inline Ask arrives
  useEffect(() => {
    const hasAsk = Boolean(askNode)
    if (hasAsk && !hadAskRef.current) {
      window.requestAnimationFrame(() => scrollToBottom(false))
    }
    hadAskRef.current = hasAsk
  }, [askNode, scrollToBottom])

  const hasUnifiedMessages = Array.isArray(messages) && messages.length > 0
  const groupedEntries = useMemo(
    () => (hasUnifiedMessages ? groupChatTurns(messages) : []),
    [hasUnifiedMessages, messages],
  )
  const showingEmptyState =
    !hasUnifiedMessages && !isRunning && !isCompleted && !lastAssistantText && Boolean(emptyState)

  // Smart streaming follow: keep emptyState pinned to top (0); stick active streams to bottom unless scrolled up
  const msgTailKey = useMemo(() => {
    if (hasUnifiedMessages && messages) {
      const last = messages[messages.length - 1]
      return `${messages.length}:${last?.id ?? ''}:${last?.text.length ?? 0}:${last?.tools?.length ?? 0}:${isRunning}:${isCompleted}`
    }
    return `${(lastAssistantText ?? '').length}:${isRunning}:${isCompleted}:${showingEmptyState}`
  }, [hasUnifiedMessages, messages, lastAssistantText, isRunning, isCompleted, showingEmptyState])

  useEffect(() => {
    if (showingEmptyState) {
      window.requestAnimationFrame(() => {
        const el = scrollerRef.current
        if (el) el.scrollTop = 0
      })
      return
    }
    if (!userScrolledUp) {
      window.requestAnimationFrame(() => {
        const el = scrollerRef.current
        if (el) el.scrollTop = el.scrollHeight
      })
    }
  }, [msgTailKey, userScrolledUp, showingEmptyState])

  const updateHistoryDrawerPosition = useCallback(() => {
    if (typeof window === 'undefined') return
    const anchor = historyMenuRef.current
    if (!anchor) return
    const rect = anchor.getBoundingClientRect()
    const pos = computeHistoryDrawerPosition({
      triggerRect: {
        left: rect.left,
        right: rect.right,
        top: rect.top,
        bottom: rect.bottom,
      },
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
    })
    setHistoryDrawerStyle({
      position: 'fixed',
      top: `${pos.top}px`,
      left: `${pos.left}px`,
      width: `${pos.width}px`,
      maxHeight: `${pos.maxHeight}px`,
    })
  }, [])

  useLayoutEffect(() => {
    if (!historyOpen) {
      setHistoryDrawerStyle(null)
      return undefined
    }
    updateHistoryDrawerPosition()
    const onReflow = () => updateHistoryDrawerPosition()
    window.addEventListener('resize', onReflow)
    window.addEventListener('scroll', onReflow, true)
    return () => {
      window.removeEventListener('resize', onReflow)
      window.removeEventListener('scroll', onReflow, true)
    }
  }, [historyOpen, updateHistoryDrawerPosition])

  // Close history popover on outside click (checking both trigger anchor and portaled drawer)
  useEffect(() => {
    if (!historyOpen) return undefined
    const onPointerDown = (ev: MouseEvent) => {
      const target = ev.target as Node | null
      if (historyMenuRef.current && target && historyMenuRef.current.contains(target)) return
      if (historyDrawerRef.current && target && historyDrawerRef.current.contains(target)) return
      setHistoryOpen(false)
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

    if (selectionPopover) {
      const origin = scrollOriginRef.current
      if (
        Math.abs(el.scrollTop - origin.scrollTop) >= SELECTION_SCROLL_DISMISS_PX ||
        Math.abs(el.scrollLeft - origin.scrollLeft) >= SELECTION_SCROLL_DISMISS_PX
      ) {
        setSelectionPopover(null)
      }
    }
  }

  const evaluateSelectionPopover = useCallback(() => {
    if (!selectionQuoteEnabled) return
    const found = readValidStreamSelection(streamRef.current)
    const stageEl = stageRef.current
    if (!found || !stageEl) {
      setSelectionPopover(null)
      return
    }
    const stageRect = stageEl.getBoundingClientRect()
    const popWidth = popoverRef.current?.offsetWidth || (locale === 'en' ? 190 : 176)
    const popHeight = popoverRef.current?.offsetHeight || 34
    const pos = computeSelectionPopoverPosition({
      selectionRect: found.rect,
      containerRect: {
        left: stageRect.left,
        top: stageRect.top,
        right: stageRect.right,
        bottom: stageRect.bottom,
        width: stageRect.width,
        height: stageRect.height,
      },
      viewportWidth: typeof window !== 'undefined' ? window.innerWidth : stageRect.width,
      viewportHeight: typeof window !== 'undefined' ? window.innerHeight : stageRect.height,
      popoverWidth: popWidth,
      popoverHeight: popHeight,
    })
    scrollOriginRef.current = {
      scrollTop: scrollerRef.current?.scrollTop ?? 0,
      scrollLeft: scrollerRef.current?.scrollLeft ?? 0,
      winY: typeof window !== 'undefined' ? window.scrollY : 0,
      winX: typeof window !== 'undefined' ? window.scrollX : 0,
    }
    setSelectionPopover({
      text: found.text,
      source: found.source,
      selectionRect: found.rect,
      left: pos.left,
      top: pos.top,
      placement: pos.placement,
    })
  }, [locale, selectionQuoteEnabled])

  // Clear popover immediately if feature gets disabled
  useEffect(() => {
    if (!selectionQuoteEnabled) {
      setSelectionPopover(null)
    }
  }, [selectionQuoteEnabled])

  // Track pointer release after dragging from inside `.dui-stream`
  useEffect(() => {
    if (!selectionQuoteEnabled) return undefined
    const onDocMouseUp = () => {
      if (!pointerDownInStreamRef.current) return
      pointerDownInStreamRef.current = false
      window.requestAnimationFrame(() => {
        evaluateSelectionPopover()
      })
    }
    document.addEventListener('mouseup', onDocMouseUp)
    return () => {
      document.removeEventListener('mouseup', onDocMouseUp)
    }
  }, [evaluateSelectionPopover, selectionQuoteEnabled])

  // Refine popover position once actual rendered width/height are known
  useEffect(() => {
    if (!selectionPopover || !popoverRef.current || !stageRef.current) return
    const popW = popoverRef.current.offsetWidth
    const popH = popoverRef.current.offsetHeight
    if (popW <= 0 || popH <= 0) return
    const stageRect = stageRef.current.getBoundingClientRect()
    const next = computeSelectionPopoverPosition({
      selectionRect: selectionPopover.selectionRect,
      containerRect: {
        left: stageRect.left,
        top: stageRect.top,
        right: stageRect.right,
        bottom: stageRect.bottom,
        width: stageRect.width,
        height: stageRect.height,
      },
      viewportWidth: typeof window !== 'undefined' ? window.innerWidth : stageRect.width,
      viewportHeight: typeof window !== 'undefined' ? window.innerHeight : stageRect.height,
      popoverWidth: popW,
      popoverHeight: popH,
    })
    if (
      Math.abs(next.left - selectionPopover.left) > 1 ||
      Math.abs(next.top - selectionPopover.top) > 1 ||
      next.placement !== selectionPopover.placement
    ) {
      setSelectionPopover((prev) =>
        prev
          ? {
              ...prev,
              left: next.left,
              top: next.top,
              placement: next.placement,
            }
          : null,
      )
    }
  }, [selectionPopover])

  // Dismiss popover on outside mousedown, Escape, window scroll (>=8px), resize, or collapsed selection
  useEffect(() => {
    if (!selectionPopover) return undefined

    const onMouseDown = (ev: MouseEvent) => {
      if (popoverRef.current && popoverRef.current.contains(ev.target as Node)) {
        return
      }
      setSelectionPopover(null)
    }

    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        setSelectionPopover(null)
      }
    }

    const onSelectionChange = () => {
      const sel = typeof window !== 'undefined' ? window.getSelection?.() : null
      if (!sel || sel.isCollapsed || sel.toString().trim().length < MIN_SELECTION_QUOTE_CHARS) {
        setSelectionPopover(null)
      }
    }

    const onWindowScroll = () => {
      const origin = scrollOriginRef.current
      if (
        Math.abs(window.scrollY - origin.winY) >= SELECTION_SCROLL_DISMISS_PX ||
        Math.abs(window.scrollX - origin.winX) >= SELECTION_SCROLL_DISMISS_PX
      ) {
        setSelectionPopover(null)
      }
    }

    const onResize = () => {
      setSelectionPopover(null)
    }

    document.addEventListener('mousedown', onMouseDown)
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('selectionchange', onSelectionChange)
    window.addEventListener('scroll', onWindowScroll, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('mousedown', onMouseDown)
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('selectionchange', onSelectionChange)
      window.removeEventListener('scroll', onWindowScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [selectionPopover])

  const focusComposerInput = useCallback(() => {
    const focusNow = () => {
      const el = composerTextareaRef.current
      if (!el || el.disabled) return
      el.focus()
      const end = el.value.length
      try {
        el.setSelectionRange(end, end)
      } catch {
        // ignore if unsupported
      }
    }
    focusNow()
    if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
      window.requestAnimationFrame(() => {
        if (
          composerTextareaRef.current &&
          typeof document !== 'undefined' &&
          document.activeElement !== composerTextareaRef.current
        ) {
          focusNow()
        }
      })
    }
  }, [])

  const handleCopySelection = useCallback(() => {
    if (!selectionPopover) return
    const textToCopy = selectionPopover.text
    setSelectionPopover(null)
    void copyTextToClipboard(textToCopy)
  }, [selectionPopover])

  const handleQuoteSelectionToChat = useCallback(() => {
    if (!selectionPopover) return
    const now = Date.now()
    quoteSeqRef.current += 1
    const baseChip = buildSelectionQuoteChip(selectionPopover.text, {
      source: selectionPopover.source,
      locale,
      now,
    })
    setSelectionPopover(null)
    if (typeof window !== 'undefined') {
      try {
        window.getSelection?.()?.removeAllRanges()
      } catch {
        // ignore
      }
    }
    if (!baseChip) return

    if (onAddContextChip) {
      onAddContextChip(baseChip)
    } else {
      setInternalQuoteChips((prev) => {
        if (prev.some((item) => item.preview === baseChip.preview)) {
          return prev
        }
        const uniqueId = prev.some((item) => item.id === baseChip.id)
          ? `${baseChip.id}-${quoteSeqRef.current}`
          : baseChip.id
        return [...prev, uniqueId === baseChip.id ? baseChip : { ...baseChip, id: uniqueId }]
      })
    }
    focusComposerInput()
  }, [focusComposerInput, locale, onAddContextChip, selectionPopover])

  const mergedContextChips = useMemo(() => {
    if (internalQuoteChips.length === 0) return contextChips
    if (!contextChips || contextChips.length === 0) return internalQuoteChips
    return [...contextChips, ...internalQuoteChips]
  }, [contextChips, internalQuoteChips])

  const handleRemoveMergedContextChip = useCallback(
    (id: string) => {
      if (internalQuoteChips.some((c) => c.id === id)) {
        setInternalQuoteChips((prev) => prev.filter((c) => c.id !== id))
        return
      }
      onRemoveContextChip?.(id)
    },
    [internalQuoteChips, onRemoveContextChip],
  )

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
  const runningSessionsCount = useMemo(
    () => (sessions ? sessions.filter((s) => Boolean(s.running)).length : 0),
    [sessions],
  )
  const unreadSessionsCount = useMemo(
    () => (sessions ? sessions.filter((s) => Boolean(s.unread)).length : 0),
    [sessions],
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
  const trimmedAssistant = stripSystemReminders(lastAssistantText ?? '', {
    unwrapUserWrapper: false,
  })
  const cleanInitialPrompt = initialPrompt
    ? stripSystemReminders(initialPrompt, { unwrapUserWrapper: true })
    : ''

  const handleComposerSend = useCallback(
    (text: string, sendMode?: ChatComposerSendMode) => {
      if (!onSend) return
      setUserScrolledUp(false)
      if (!onAddContextChip && internalQuoteChips.length > 0) {
        const composed = prependQuotedChipsToMessage(text, internalQuoteChips, locale)
        setInternalQuoteChips([])
        return onSend(composed, sendMode)
      }
      return onSend(text, sendMode)
    },
    [internalQuoteChips, locale, onAddContextChip, onSend],
  )

  const lastEntry = groupedEntries.length > 0 ? groupedEntries[groupedEntries.length - 1] : null
  const lastEntryIsStreamingTurn =
    lastEntry !== null && lastEntry.kind === 'assistant-turn' && lastEntry.streaming

  const renderCompletionCard = () => {
    if (!isCompleted || !onLaunchBuiltApp) return null
    return (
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
    )
  }

  const renderTopLevelTimeline = () => {
    if (customTimelineNode) return customTimelineNode
    if (timeline !== undefined && timeline !== null) {
      return (
        <TimelineView
          timeline={timeline}
          running={isRunning}
          locale={locale}
          collapsible={timelineAutoCollapse}
          autoCollapseOnComplete={timelineAutoCollapse}
          defaultCollapsed={timelineAutoCollapse && !isRunning}
          suppressEmptyWorkingPill
        />
      )
    }
    return null
  }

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
                  data-has-running={runningSessionsCount > 0 ? 'true' : undefined}
                  data-has-unread={unreadSessionsCount > 0 ? 'true' : undefined}
                  aria-haspopup="dialog"
                  aria-expanded={historyOpen}
                  title={locale === 'en' ? 'History' : '历史对话'}
                  onClick={() => setHistoryOpen((v) => !v)}
                >
                  <HistoryIcon size={13} />
                  <span className="dui-history-trigger-label">
                    {locale === 'en' ? 'History' : '历史对话'}
                  </span>
                  {runningSessionsCount > 0 && (
                    <span className="dui-history-live-badge dui-num">
                      <QuietSpinner size={10} />
                      <span>
                        {locale === 'en'
                          ? `${runningSessionsCount} running`
                          : `${runningSessionsCount} 运行中`}
                      </span>
                    </span>
                  )}
                  {unreadSessionsCount > 0 && (
                    <span
                      className="dui-history-unread-badge dui-num"
                      aria-label={
                        locale === 'en'
                          ? `${unreadSessionsCount} unread`
                          : `${unreadSessionsCount} 条未读`
                      }
                    >
                      <span className="dui-history-unread-dot" aria-hidden="true" />
                      <span>{unreadSessionsCount}</span>
                    </span>
                  )}
                  {runningSessionsCount === 0 &&
                    unreadSessionsCount === 0 &&
                    sessions &&
                    sessions.length > 0 && (
                      <span className="dui-history-count dui-num">{sessions.length}</span>
                    )}
                  <ChevronDownIcon size={11} />
                </button>

                {historyOpen &&
                  (() => {
                    const drawerEl = (
                      <div
                        ref={historyDrawerRef}
                        className={
                          historyDrawerStyle
                            ? 'dui-root dui-history-drawer dui-history-drawer-portaled'
                            : 'dui-history-drawer'
                        }
                        style={historyDrawerStyle ?? undefined}
                      >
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
                    )
                    if (typeof document !== 'undefined' && document.body) {
                      return createPortal(drawerEl, document.body)
                    }
                    return drawerEl
                  })()}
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
      <div ref={stageRef} className="dui-stream-stage">
        <div ref={scrollerRef} className="dui-stream-scroll" onScroll={handleScroll}>
          <div
            ref={streamRef}
            className="dui-stream"
            onMouseDown={
              selectionQuoteEnabled
                ? () => {
                    pointerDownInStreamRef.current = true
                  }
                : undefined
            }
            onKeyUp={
              selectionQuoteEnabled
                ? (ev) => {
                    if (ev.shiftKey || ev.key === 'a' || ev.key === 'A') {
                      window.requestAnimationFrame(() => evaluateSelectionPopover())
                    }
                  }
                : undefined
            }
          >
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

            {hasUnifiedMessages ? (
              /* Unified 4-Layer Multi-Turn Stream (shared by BOTH chat & build / quick-edit!) */
              <div className="dui-chat-messages">
                {groupedEntries.map((entry, idx) => {
                  if (entry.kind === 'user') {
                    const attachments = entry.message.attachments
                    const hasAttachments = Boolean(attachments && attachments.length > 0)
                    return (
                      <div key={entry.id} className="dui-user-row">
                        <div className="dui-user-bubble">
                          {hasAttachments && attachments && (
                            <div
                              className="dui-user-attachments"
                              role="list"
                              aria-label={locale === 'en' ? 'Message attachments' : '消息附件'}
                            >
                              {attachments.map((chip) => (
                                <span
                                  key={chip.id}
                                  className="dui-user-attachment-chip"
                                  data-kind={chip.kind || 'text'}
                                  role="listitem"
                                  title={chip.preview || chip.label}
                                >
                                  {chip.imageUrl ? (
                                    <img
                                      className="dui-context-chip-thumb"
                                      src={chip.imageUrl}
                                      alt=""
                                    />
                                  ) : chip.kind === 'image' || chip.kind === 'region' ? (
                                    <ImageIcon size={11} className="dui-context-chip-icon" />
                                  ) : (
                                    <FileTextIcon size={11} className="dui-context-chip-icon" />
                                  )}
                                  <span className="dui-context-chip-label">{chip.label}</span>
                                  {chip.meta && (
                                    <span className="dui-context-chip-meta dui-num">
                                      {chip.meta}
                                    </span>
                                  )}
                                </span>
                              ))}
                            </div>
                          )}
                          {entry.text && (
                            <div className="dui-user-bubble-text">{entry.text}</div>
                          )}
                        </div>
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
                  const isTailTurn = idx === groupedEntries.length - 1
                  return (
                    <AssistantTurnView
                      key={entry.id}
                      turn={entry}
                      locale={locale}
                      foldCompletedTurns={effectiveFoldCompleted}
                      collapsedReplyMode={collapsedReplyMode}
                      timelineAutoCollapse={timelineAutoCollapse}
                      liveActivity={isTailTurn ? liveActivity : undefined}
                      elapsedSec={isTailTurn ? elapsedSec : undefined}
                      renderMath={renderMath}
                      renderVisualBlock={renderVisualBlock}
                      onCitationClick={onCitationClick}
                      resolveImageUrl={resolveImageUrl}
                    />
                  )
                })}

                {showLiveActivityBar && !lastEntryIsStreamingTurn && (
                  <LiveProcessPlaceholder
                    liveActivity={liveActivity}
                    elapsedSec={elapsedSec}
                    locale={locale}
                  />
                )}

                {approvalNode}

                {askNode ? (
                  askNode
                ) : (
                  <>
                    {renderTopLevelTimeline()}
                    {renderCompletionCard()}
                  </>
                )}
              </div>
            ) : effectiveMode === 'build' ? (
              /* Initial Build Stream before first polled messages arrive (uses exact same 4-layer DSH primitives) */
              <>
                {cleanInitialPrompt && (
                  <div className="dui-user-row">
                    <div className="dui-user-bubble">
                      <div className="dui-user-bubble-text">{cleanInitialPrompt}</div>
                    </div>
                  </div>
                )}

                <div className="dui-ai-block">
                  {showLiveActivityBar && (
                    <LiveProcessPlaceholder
                      liveActivity={liveActivity}
                      elapsedSec={elapsedSec}
                      locale={locale}
                    />
                  )}

                  {approvalNode}

                  {askNode ? (
                    askNode
                  ) : (
                    <>
                      {renderTopLevelTimeline()}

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
                            resolveImageUrl={resolveImageUrl}
                          />
                        </div>
                      ) : fallbackNarrative ? (
                        <p className="dui-ai-prose">{fallbackNarrative}</p>
                      ) : null}

                      {renderCompletionCard()}
                    </>
                  )}
                </div>
              </>
            ) : isRunning ? (
              <div className="dui-chat-messages">
                {showLiveActivityBar && (
                  <LiveProcessPlaceholder
                    liveActivity={liveActivity}
                    elapsedSec={elapsedSec}
                    locale={locale}
                  />
                )}
                {renderTopLevelTimeline()}
                {approvalNode}
                {askNode}
              </div>
            ) : emptyState ? (
              emptyState
            ) : (
              <div className="dui-chat-empty">
                <span className="dui-chat-empty-badge" aria-hidden="true">
                  <MessageSquareIcon size={16} />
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
            )}
          </div>
        </div>

        {selectionQuoteEnabled && selectionPopover && (
          <div
            ref={popoverRef}
            className="dui-selection-popover"
            role="toolbar"
            aria-label={locale === 'en' ? 'Selection actions' : '划词操作'}
            data-placement={selectionPopover.placement}
            style={{
              left: `${selectionPopover.left}px`,
              top: `${selectionPopover.top}px`,
            }}
            onMouseDown={(ev) => ev.preventDefault()}
          >
            <button
              type="button"
              className="dui-selection-popover-btn dui-selection-popover-btn-primary"
              data-action="quote"
              aria-label={locale === 'en' ? 'Add to chat' : '添加到对话'}
              onClick={handleQuoteSelectionToChat}
            >
              <PlusIcon size={12} />
              <span>{locale === 'en' ? 'Add to chat' : '添加到对话'}</span>
            </button>
            <span className="dui-selection-popover-sep" aria-hidden="true" />
            <button
              type="button"
              className="dui-selection-popover-btn"
              data-action="copy"
              aria-label={locale === 'en' ? 'Copy' : '复制'}
              onClick={handleCopySelection}
            >
              <CopyIcon size={12} />
              <span>{locale === 'en' ? 'Copy' : '复制'}</span>
            </button>
          </div>
        )}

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

      {/* Docked Unified ChatComposer */}
      {showComposer && (
        <div className="dui-composer-dock">
          <div className="dui-composer-anchor">
            <ChatComposer
              inputRef={composerTextareaRef}
              value={inputValue}
              defaultValue={defaultInputValue}
              onChange={onInputChange}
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
              isRunning={isRunning}
              queuedCount={queuedCount}
              supportSteerQueue={supportSteerQueue}
              submitting={sending}
              stopping={stopping}
              onSend={handleComposerSend}
              onStop={onStop}
              contextChips={mergedContextChips}
              onRemoveContextChip={
                onRemoveContextChip || internalQuoteChips.length > 0
                  ? handleRemoveMergedContextChip
                  : undefined
              }
              onAddContextChip={onAddContextChip}
              triggers={triggers}
              triggerPlacement={triggerPlacement}
              showAddButton={showAddButton}
              addButtonLabel={addButtonLabel}
              onAddClick={onAddClick}
              leftSlot={composerLeading}
              trailingExtra={composerTrailing}
              showVoice={showVoice}
              voiceProps={voiceProps}
              showModelSelector={showModelSelector}
              model={model}
              modelCatalog={modelCatalog}
              loadModelCatalog={loadModelCatalog}
              onModelChange={onModelChange}
              modelDisabled={modelDisabled}
              locale={locale}
            />
          </div>
        </div>
      )}
    </div>
  )
}
