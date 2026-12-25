/**
 * Pure DSH Desktop native process activity, title synthesis, duration formatting,
 * context-injection extraction, anti-flicker live title hook, and `TextShimmer`.
 *
 * Mirrors DSH Desktop (`@deepseek-ai/dsh-client-ui-chat`) process semantics with
 * zero runtime dependency on Cordis or DSH private client packages.
 */
import React, { useEffect, useRef, useState } from 'react'
import type { ChatToolTrace, ContextInjectionItem, DuiLocale } from './types'

export type ProcessActivity =
  | 'read'
  | 'readImage'
  | 'search'
  | 'write'
  | 'edit'
  | 'commands'
  | 'code'
  | 'webSearch'
  | 'webFetch'
  | 'subagents'
  | 'plan'
  | 'questions'
  | 'tools'
  | 'context'
  | 'thinking'

/* -------------------------------------------------------------------------- *
 * 1. Verbatim DSH Tool -> ProcessActivity Category Map
 * -------------------------------------------------------------------------- */

export function activityOf(toolName: string): ProcessActivity {
  const name = String(toolName ?? '').trim().toLowerCase()
  if (!name) return 'tools'

  if (name === 'read_image') return 'readImage'
  if (name === 'read' || name === 'read_file') return 'read'
  if (name === 'grep' || name === 'glob' || name.endsWith('_inspect')) return 'search'
  if (name === 'write' || name === 'write_file') return 'write'
  if (name === 'edit' || name === 'edit_file' || name === 'apply_patch') return 'edit'
  if (
    name === 'bash' ||
    name === 'pwsh' ||
    name === 'exec_command' ||
    name === 'write_stdin' ||
    name.startsWith('terminal_')
  ) {
    return 'commands'
  }
  if (name === 'run_code') return 'code'
  if (name === 'web_search') return 'webSearch'
  if (name === 'web_fetch') return 'webFetch'
  if (name === 'subagent' || name.startsWith('subagent_')) return 'subagents'
  if (
    name === 'todo_write' ||
    name === 'create_goal' ||
    name === 'update_goal' ||
    name === 'get_goal'
  ) {
    return 'plan'
  }
  if (name === 'ask_user_question' || name === 'request_user_input') return 'questions'
  return 'tools'
}

/* -------------------------------------------------------------------------- *
 * 2. Concise Tool Detail Extraction (`liveToolDetail`)
 * -------------------------------------------------------------------------- */

function truncateDetail(text: string, maxLen = 64): string {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (!clean) return ''
  return clean.length > maxLen ? `${clean.slice(0, maxLen - 1)}…` : clean
}

function shortenPath(rawPath: string): string {
  const normalized = rawPath.trim().replace(/^\/Users\/[^/]+\//, '~/')
  if (normalized.length <= 56) return normalized
  const parts = normalized.split('/').filter(Boolean)
  if (parts.length <= 3) return truncateDetail(normalized, 56)
  return `…/${parts.slice(-3).join('/')}`
}

function shortenUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim()
  try {
    const u = new URL(trimmed)
    const path = u.pathname && u.pathname !== '/' ? u.pathname : ''
    return truncateDetail(`${u.host}${path}`, 56)
  } catch {
    return truncateDetail(trimmed, 56)
  }
}

function parseMaybeJsonObject(raw: unknown): Record<string, unknown> | null {
  if (!raw) return null
  if (typeof raw === 'object' && !Array.isArray(raw)) {
    return raw as Record<string, unknown>
  }
  if (typeof raw === 'string') {
    const trimmed = raw.trim()
    if (trimmed.startsWith('{') && trimmed.endsWith('}')) {
      try {
        const parsed = JSON.parse(trimmed)
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          return parsed as Record<string, unknown>
        }
      } catch {
        return null
      }
    }
  }
  return null
}

function pickString(rec: Record<string, unknown>, keys: readonly string[]): string | undefined {
  for (const k of keys) {
    const val = rec[k]
    if (typeof val === 'string' && val.trim()) return val.trim()
  }
  return undefined
}

function pickRawString(rec: Record<string, unknown>, keys: readonly string[]): string | undefined {
  for (const k of keys) {
    const val = rec[k]
    if (typeof val === 'string' && val.trim()) return val.replace(/\r\n/g, '\n')
  }
  return undefined
}

function unescapeJsonFragment(raw: string): string {
  return raw
    .replace(/\\n/g, '\n')
    .replace(/\\r/g, '\r')
    .replace(/\\t/g, '\t')
    .replace(/\\"/g, '"')
    .replace(/\\\\/g, '\\')
}

function extractPartialJsonStringField(rawJson: string, keys: readonly string[]): string | undefined {
  const trimmed = rawJson.trim()
  if (!trimmed.startsWith('{')) return undefined
  for (const key of keys) {
    const re = new RegExp(`"${key}"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)(?:"|$)`)
    const match = re.exec(trimmed)
    if (match && match[1]) {
      const unescaped = unescapeJsonFragment(match[1])
      if (unescaped.trim()) return unescaped
    }
  }
  return undefined
}

function looksLikeRawJsonObject(str: string): boolean {
  const t = str.trim()
  return t.startsWith('{') && (t.endsWith('}') || /"(?:code|description|script|source|command|file_path|path)"\s*:/.test(t))
}

export interface PtcRunCodePayload {
  description: string
  code: string
  rawInput: string
}

/**
 * Pure helper for PTC `run_code` tool traces: extracts clean human `description` and
 * unescaped TypeScript `code` from `trace.code`, `trace.summary`, or JSON `trace.input`
 * (`{"code":"...","description":"..."}`), including partially streamed JSON payloads.
 */
export function parsePtcRunCodePayload(
  trace: Pick<ChatToolTrace, 'name' | 'summary' | 'input' | 'code'>,
): PtcRunCodePayload {
  const rawInput = typeof trace.input === 'string' ? trace.input : ''
  const rawSummary = typeof trace.summary === 'string' ? trace.summary.trim() : ''
  const inputObj = parseMaybeJsonObject(rawInput)
  const summaryObj = looksLikeRawJsonObject(rawSummary) ? parseMaybeJsonObject(rawSummary) : null

  let code =
    (typeof trace.code === 'string' && trace.code.trim() ? trace.code.replace(/\r\n/g, '\n') : '') ||
    (inputObj ? pickRawString(inputObj, ['code', 'script', 'source']) ?? '' : '') ||
    (summaryObj ? pickRawString(summaryObj, ['code', 'script', 'source']) ?? '' : '')

  if (!code && rawInput.trim().startsWith('{')) {
    code = extractPartialJsonStringField(rawInput, ['code', 'script', 'source']) ?? ''
  }
  if (!code && rawInput.trim() && !looksLikeRawJsonObject(rawInput)) {
    code = rawInput.replace(/\r\n/g, '\n')
  }

  let description =
    (inputObj ? pickString(inputObj, ['description', 'title', 'label', 'summary']) ?? '' : '') ||
    (summaryObj ? pickString(summaryObj, ['description', 'title', 'label', 'summary']) ?? '' : '')

  if (!description && rawSummary && !looksLikeRawJsonObject(rawSummary)) {
    description = rawSummary
  }
  if (!description && rawInput.trim().startsWith('{')) {
    const partialDesc = extractPartialJsonStringField(rawInput, ['description', 'title', 'label', 'summary'])
    if (partialDesc) description = partialDesc.trim()
  }

  return {
    description: description.trim(),
    code,
    rawInput,
  }
}

export function liveToolDetail(toolName: string, inputOrSummary?: unknown): string | undefined {
  if (inputOrSummary === undefined || inputOrSummary === null) return undefined

  const activity = activityOf(toolName)
  const obj = parseMaybeJsonObject(inputOrSummary)

  if (obj) {
    if (activity === 'read' || activity === 'readImage' || activity === 'write' || activity === 'edit') {
      const p = pickString(obj, ['file_path', 'filePath', 'path', 'target_file', 'filename', 'file'])
      if (p) return shortenPath(p)
    }
    if (activity === 'search') {
      const q = pickString(obj, ['pattern', 'query', 'glob', 'path', 'dir', 'directory'])
      if (q) return truncateDetail(q)
    }
    if (activity === 'commands') {
      const cmd = pickString(obj, ['command', 'cmd', 'script', 'chars', 'input'])
      if (cmd) return truncateDetail(cmd)
    }
    if (activity === 'code') {
      const desc = pickString(obj, ['description', 'title', 'label', 'summary'])
      if (desc) return truncateDetail(desc)
      const code = pickString(obj, ['code', 'script', 'source'])
      if (code) {
        const firstLine = code
          .split('\n')
          .map((l) => l.trim())
          .find((l) => l && !l.startsWith('#') && !l.startsWith('//') && !l.startsWith('/*'))
        if (firstLine) return truncateDetail(firstLine)
      }
    }
    if (activity === 'webSearch') {
      const q = pickString(obj, ['query', 'q', 'search_term'])
      if (q) return truncateDetail(q)
    }
    if (activity === 'webFetch') {
      const u = pickString(obj, ['url', 'uri', 'href'])
      if (u) return shortenUrl(u)
    }
    if (activity === 'subagents') {
      const t = pickString(obj, ['description', 'task', 'title', 'name', 'prompt'])
      if (t) return truncateDetail(t)
    }
    if (activity === 'plan') {
      const t = pickString(obj, ['title', 'goal', 'summary', 'description'])
      if (t) return truncateDetail(t)
    }
    if (activity === 'questions') {
      const q = pickString(obj, ['question', 'title', 'header', 'prompt'])
      if (q) return truncateDetail(q)
    }

    const fallback = pickString(obj, [
      'file_path',
      'filePath',
      'path',
      'query',
      'pattern',
      'command',
      'cmd',
      'url',
      'description',
      'title',
      'name',
      'summary',
    ])
    if (fallback) {
      if (fallback.startsWith('http://') || fallback.startsWith('https://')) return shortenUrl(fallback)
      if (fallback.includes('/') && !fallback.includes(' ')) return shortenPath(fallback)
      return truncateDetail(fallback)
    }
    return undefined
  }

  if (typeof inputOrSummary === 'string') {
    const trimmed = inputOrSummary.trim()
    if (!trimmed) return undefined
    if (activity === 'code' && looksLikeRawJsonObject(trimmed)) {
      const ptc = parsePtcRunCodePayload({ name: toolName, input: trimmed })
      if (ptc.description) return truncateDetail(ptc.description)
      if (ptc.code) {
        const firstLine = ptc.code
          .split('\n')
          .map((l) => l.trim())
          .find((l) => l && !l.startsWith('#') && !l.startsWith('//') && !l.startsWith('/*'))
        if (firstLine) return truncateDetail(firstLine)
      }
      return undefined
    }
    if (
      (activity === 'read' || activity === 'readImage' || activity === 'write' || activity === 'edit') &&
      trimmed.includes('/') &&
      !trimmed.includes(' ')
    ) {
      return shortenPath(trimmed)
    }
    if (activity === 'webFetch' && (trimmed.startsWith('http://') || trimmed.startsWith('https://'))) {
      return shortenUrl(trimmed)
    }
    return truncateDetail(trimmed)
  }

  return undefined
}

/* -------------------------------------------------------------------------- *
 * 3. Verbatim DSH Settled & Live Activity Labels
 * -------------------------------------------------------------------------- */

const DONE_LABELS_ZH: Record<ProcessActivity, string> = {
  read: '已读取文件',
  readImage: '已读取图片',
  write: '已写入文件',
  search: '已搜索代码',
  edit: '修改了文件',
  commands: '执行了命令',
  code: '运行了代码',
  webSearch: '搜索了网页',
  webFetch: '获取了网页',
  subagents: '协调了子智能体',
  plan: '更新了计划',
  questions: '完成了提问',
  tools: '调用了工具',
  context: '已加载上下文',
  thinking: '已完成分析',
}

const DONE_LABELS_EN: Record<ProcessActivity, string> = {
  read: 'Read files',
  readImage: 'Read images',
  write: 'Wrote files',
  search: 'Searched code',
  edit: 'Edited files',
  commands: 'Ran commands',
  code: 'Ran code',
  webSearch: 'Searched the web',
  webFetch: 'Fetched web pages',
  subagents: 'Coordinated subagents',
  plan: 'Updated plan',
  questions: 'Asked questions',
  tools: 'Used tools',
  context: 'Loaded context',
  thinking: 'Finished analyzing',
}

function lowerFirst(s: string): string {
  if (!s) return s
  return s.charAt(0).toLowerCase() + s.slice(1)
}

/**
 * Verbatim DSH `doneActivityTitle` rule:
 * - 0 tools: `已完成分析` / `Finished analyzing`.
 * - Accepts raw tool name strings OR `ChatToolTrace`-like objects (automatically
 *   expanding PTC `run_code` nested `subCalls` so real performed actions surface cleanly).
 * - Categories ranked by count desc (ties broken by first appearance), top 3.
 * - `zh` 2 categories: if both start with `已`, strip `已` from second and join with `和`
 *   (e.g. `已读取文件和搜索代码`); otherwise join with `、`.
 * - `zh` 3 categories: join with `、`; if > 3 distinct categories, append `等`.
 */
export function doneActivityTitle(
  toolNamesOrTraces: readonly (string | Pick<ChatToolTrace, 'name' | 'subCalls'>)[],
  locale: DuiLocale = 'zh',
): string {
  const en = locale === 'en'
  if (!toolNamesOrTraces || toolNamesOrTraces.length === 0) {
    return en ? 'Finished analyzing' : '已完成分析'
  }

  const expandedNames: string[] = []
  for (const item of toolNamesOrTraces) {
    if (typeof item === 'string') {
      if (item.trim()) expandedNames.push(item)
    } else if (item && typeof item === 'object') {
      if (Array.isArray(item.subCalls) && item.subCalls.length > 0) {
        for (const sc of item.subCalls) {
          if (sc && typeof sc.name === 'string' && sc.name.trim()) {
            expandedNames.push(sc.name)
          }
        }
      }
      if (typeof item.name === 'string' && item.name.trim()) {
        expandedNames.push(item.name)
      }
    }
  }

  if (expandedNames.length === 0) {
    return en ? 'Finished analyzing' : '已完成分析'
  }

  const counts = new Map<ProcessActivity, number>()
  const firstIndex = new Map<ProcessActivity, number>()

  expandedNames.forEach((name, idx) => {
    const cat = activityOf(name)
    counts.set(cat, (counts.get(cat) ?? 0) + 1)
    if (!firstIndex.has(cat)) firstIndex.set(cat, idx)
  })

  const ranked = [...counts.keys()].sort((a, b) => {
    const diff = (counts.get(b) ?? 0) - (counts.get(a) ?? 0)
    if (diff !== 0) return diff
    return (firstIndex.get(a) ?? 0) - (firstIndex.get(b) ?? 0)
  })

  const top = ranked.slice(0, 3)
  const hasMore = ranked.length > 3

  if (en) {
    const labels = top.map((c) => DONE_LABELS_EN[c])
    if (labels.length === 1) return labels[0]
    if (labels.length === 2) return `${labels[0]} and ${lowerFirst(labels[1])}`
    if (hasMore) {
      return `${labels[0]}, ${lowerFirst(labels[1])}, ${lowerFirst(labels[2])}, etc.`
    }
    return `${labels[0]}, ${lowerFirst(labels[1])}, and ${lowerFirst(labels[2])}`
  }

  const labels = top.map((c) => DONE_LABELS_ZH[c])
  if (labels.length === 1) return labels[0]
  if (labels.length === 2) {
    if (labels[0].startsWith('已') && labels[1].startsWith('已')) {
      return `${labels[0]}和${labels[1].slice(1)}`
    }
    return `${labels[0]}、${labels[1]}`
  }
  const joined = labels.join('、')
  return hasMore ? `${joined}等` : joined
}

const PREPARING_LABELS_ZH: Record<ProcessActivity, string> = {
  read: '准备读取文件',
  readImage: '准备读取图片',
  search: '准备搜索代码',
  write: '准备写入文件',
  edit: '准备修改文件',
  commands: '准备执行命令',
  code: '准备运行代码',
  webSearch: '准备联网搜索',
  webFetch: '准备获取网页',
  subagents: '准备协调子智能体',
  plan: '准备更新计划',
  questions: '准备提问',
  tools: '准备调用工具',
  context: '准备加载上下文',
  thinking: '准备思考',
}

const PREPARING_LABELS_EN: Record<ProcessActivity, string> = {
  read: 'Preparing to read files',
  readImage: 'Preparing to read images',
  search: 'Preparing to search code',
  write: 'Preparing to write files',
  edit: 'Preparing to edit files',
  commands: 'Preparing to run command',
  code: 'Preparing to run code',
  webSearch: 'Preparing web search',
  webFetch: 'Preparing to fetch page',
  subagents: 'Preparing subagents',
  plan: 'Preparing plan',
  questions: 'Preparing question',
  tools: 'Preparing tool call',
  context: 'Preparing context',
  thinking: 'Preparing to think',
}

const RUNNING_LABELS_ZH: Record<ProcessActivity, string> = {
  read: '正在读取文件',
  readImage: '正在读取图片',
  search: '正在搜索代码',
  write: '正在写入文件',
  edit: '正在修改文件',
  commands: '正在执行命令',
  code: '正在运行代码',
  webSearch: '正在联网搜索',
  webFetch: '正在获取网页',
  subagents: '正在协调子智能体',
  plan: '正在更新计划',
  questions: '正在等待回答',
  tools: '正在调用工具',
  context: '正在加载上下文',
  thinking: '思考中',
}

const RUNNING_LABELS_EN: Record<ProcessActivity, string> = {
  read: 'Reading files',
  readImage: 'Reading image',
  search: 'Searching code',
  write: 'Writing files',
  edit: 'Editing files',
  commands: 'Running command',
  code: 'Running code',
  webSearch: 'Searching web',
  webFetch: 'Fetching page',
  subagents: 'Coordinating subagents',
  plan: 'Updating plan',
  questions: 'Waiting for answer',
  tools: 'Running tool',
  context: 'Loading context',
  thinking: 'Thinking',
}

export function liveActivityLabel(
  activity: ProcessActivity,
  detail?: string,
  preparing = false,
  priorToolNames?: readonly (string | Pick<ChatToolTrace, 'name' | 'subCalls'>)[],
  locale: DuiLocale = 'zh',
): string {
  const en = locale === 'en'
  const cleanDetail = detail ? truncateDetail(detail, 64) : ''

  if (preparing) {
    const base = en ? PREPARING_LABELS_EN[activity] : PREPARING_LABELS_ZH[activity]
    return cleanDetail ? `${base} · ${cleanDetail}` : base
  }

  if (activity === 'thinking') {
    if (priorToolNames && priorToolNames.length > 0) {
      const done = doneActivityTitle(priorToolNames, locale)
      return en ? `${done}, thinking next step` : `${done}，思考下一步`
    }
    return en ? 'Thinking' : '思考中'
  }

  const base = en ? RUNNING_LABELS_EN[activity] : RUNNING_LABELS_ZH[activity]
  return cleanDetail ? `${base} · ${cleanDetail}` : base
}

const STEP_ACTION_LABELS_ZH: Record<ProcessActivity, string> = {
  read: '读取文件',
  readImage: '读取图片',
  search: '搜索代码',
  write: '写入文件',
  edit: '修改文件',
  commands: '执行命令',
  code: '运行代码',
  webSearch: '联网搜索',
  webFetch: '获取网页',
  subagents: '协调子智能体',
  plan: '更新计划',
  questions: '发起提问',
  tools: '调用工具',
  context: '上下文注入',
  thinking: '思考',
}

const STEP_ACTION_LABELS_EN: Record<ProcessActivity, string> = {
  read: 'Read file',
  readImage: 'Read image',
  search: 'Search code',
  write: 'Write file',
  edit: 'Edit file',
  commands: 'Run command',
  code: 'Run code',
  webSearch: 'Web search',
  webFetch: 'Fetch page',
  subagents: 'Subagent',
  plan: 'Update plan',
  questions: 'Ask user',
  tools: 'Tool call',
  context: 'Context injection',
  thinking: 'Thinking',
}

/** Humanized Layer 3 step action verb for a given tool name. */
export function humanizeToolAction(toolName: string, locale: DuiLocale = 'zh'): string {
  const act = activityOf(toolName)
  if (act === 'tools' && toolName.trim()) {
    return toolName.trim()
  }
  return locale === 'en' ? STEP_ACTION_LABELS_EN[act] : STEP_ACTION_LABELS_ZH[act]
}

/* -------------------------------------------------------------------------- *
 * 4. Turn Duration & Layer 1 Header Formatting
 * -------------------------------------------------------------------------- */

export function formatTurnDuration(
  durationMs: number | undefined | null,
  locale: DuiLocale = 'zh',
): string {
  if (durationMs === undefined || durationMs === null || !Number.isFinite(durationMs) || durationMs < 0) {
    return ''
  }
  const en = locale === 'en'
  if (durationMs < 1000) {
    return en ? '<1s' : '不到 1 秒'
  }
  const totalSecs = Math.max(1, Math.round(durationMs / 1000))
  if (totalSecs < 60) {
    return en ? `${totalSecs}s` : `${totalSecs} 秒`
  }
  const mins = Math.floor(totalSecs / 60)
  const secs = totalSecs % 60
  if (en) {
    return secs > 0 ? `${mins}m ${secs}s` : `${mins}m`
  }
  return secs > 0 ? `${mins} 分 ${secs} 秒` : `${mins} 分`
}

export function formatTurnHeaderLabel(options: {
  durationMs?: number | null
  error?: string
  locale?: DuiLocale
}): string {
  const locale = options.locale ?? 'zh'
  const en = locale === 'en'
  if (options.error) {
    return en ? 'Failed' : '处理失败'
  }
  const dur = formatTurnDuration(options.durationMs, locale)
  if (dur) {
    if (en) return `Completed in ${dur}`
    return dur.startsWith('不到') ? `已完成，用时${dur}` : `已完成，用时 ${dur}`
  }
  return en ? 'Completed' : '已完成'
}

/* -------------------------------------------------------------------------- *
 * 5. Defensive Client-Side Context Injection Extractor
 * -------------------------------------------------------------------------- */

function shortenHomePath(p: string): string {
  return p.trim().replace(/^\/Users\/[^/]+\//, '~/')
}

function extractInstructionFileTags(content: string): string[] {
  const found: string[] = []
  const seen = new Set<string>()
  const re = /(?:~\/|\/[^\s"'`<>()[\],;:]+\/)?(?:AGENTS|CLAUDE)\.md\b/gi
  let match: RegExpExecArray | null
  while ((match = re.exec(content)) !== null) {
    const normalized = shortenHomePath(match[0])
    if (!seen.has(normalized)) {
      seen.add(normalized)
      found.push(normalized)
    }
  }
  return found
}

function classifyContextBlock(
  rawBody: string,
  index: number,
  explicitTag?: string,
): ContextInjectionItem | null {
  const content = rawBody.trim()
  if (!content) return null

  const tagLower = (explicitTag ?? '').toLowerCase()

  // 1. Explicit XML sub-tag match
  if (tagLower === 'runtime-context') {
    return {
      id: `ctx-${index}-runtime-context`,
      label: 'runtime-context',
      tags: ['runtime-context'],
      content,
    }
  }
  if (tagLower === 'skill-catalog' || tagLower === 'available_skills' || tagLower === 'skills') {
    return {
      id: `ctx-${index}-skill-catalog`,
      label: 'skill-catalog',
      tags: ['skill-catalog'],
      content,
    }
  }
  if (tagLower === 'time-context') {
    return {
      id: `ctx-${index}-time-context`,
      label: 'time-context',
      tags: ['time-context'],
      content,
    }
  }

  // 2. AGENTS.md / CLAUDE.md instructions
  const instructionTags = extractInstructionFileTags(content)
  if (instructionTags.length > 0) {
    return {
      id: `ctx-${index}-agents`,
      label: instructionTags.join(', '),
      tags: instructionTags,
      content,
    }
  }

  // 3. Heuristic classification for well-known DSH system-reminder categories
  const lower = content.toLowerCase()
  if (
    lower.includes('runtime-context') ||
    lower.includes('runtime context') ||
    (lower.includes('working directory') && (lower.includes('platform') || lower.includes('shell') || lower.includes('os'))) ||
    (lower.includes('operating system') && lower.includes('workspace'))
  ) {
    return {
      id: `ctx-${index}-runtime-context`,
      label: 'runtime-context',
      tags: ['runtime-context'],
      content,
    }
  }

  if (
    lower.includes('skill-catalog') ||
    lower.includes('available skills') ||
    lower.includes('skill.md')
  ) {
    return {
      id: `ctx-${index}-skill-catalog`,
      label: 'skill-catalog',
      tags: ['skill-catalog'],
      content,
    }
  }

  if (
    lower.includes('time-context') ||
    /\b(?:current\s+(?:date|time)|today'?s\s+date|local\s+time)\b/i.test(content)
  ) {
    return {
      id: `ctx-${index}-time-context`,
      label: 'time-context',
      tags: ['time-context'],
      content,
    }
  }

  const label = explicitTag ? explicitTag.trim() : 'system-reminder'
  return {
    id: `ctx-${index}-${label.replace(/[^a-z0-9_-]/gi, '').toLowerCase() || 'context'}`,
    label,
    content,
  }
}

/**
 * Defensive extractor that parses `<system-reminder>` and `<skill_content>` blocks
 * from raw text into structured `ContextInjectionItem`s (`AGENTS.md`, `runtime-context`,
 * `skill-catalog`, `time-context`, etc.) so they render in Layer 3/4 instead of leaking
 * as user bubbles or being silently lost.
 */
export function extractContextInjectionsFromText(rawText: string): ContextInjectionItem[] {
  const text = String(rawText ?? '')
  if (!text) return []

  const items: ContextInjectionItem[] = []
  let seq = 0

  const knownSubTagsRe =
    /<(runtime-context|skill-catalog|time-context|available_skills)\b[^>]*>([\s\S]*?)<\/\1>/gi

  const blockRe =
    /<(system-reminder|skill_content)\b([^>]*)>([\s\S]*?)(?:<\/\1>|$)/gi
  let match: RegExpExecArray | null

  while ((match = blockRe.exec(text)) !== null) {
    const outerTag = match[1].toLowerCase()
    const attrs = match[2] ?? ''
    const inner = (match[3] ?? '').trim()
    if (!inner) continue

    if (outerTag === 'skill_content') {
      const nameMatch = /\bname\s*=\s*["']([^"']+)["']/i.exec(attrs)
      const skillName = nameMatch?.[1]?.trim() || 'skill-content'
      items.push({
        id: `ctx-${seq++}-skill`,
        label: skillName,
        tags: [skillName],
        content: inner,
      })
      continue
    }

    // Check if the system-reminder block wraps explicit structured sub-tags
    let subFound = false
    knownSubTagsRe.lastIndex = 0
    let subMatch: RegExpExecArray | null
    const consumedRanges: Array<[number, number]> = []

    while ((subMatch = knownSubTagsRe.exec(inner)) !== null) {
      subFound = true
      consumedRanges.push([subMatch.index, subMatch.index + subMatch[0].length])
      const subItem = classifyContextBlock(subMatch[2], seq++, subMatch[1])
      if (subItem) items.push(subItem)
    }

    if (subFound) {
      // Preserve any meaningful remaining text outside sub-tags (e.g. AGENTS.md)
      let remainder = ''
      let cursor = 0
      for (const [start, end] of consumedRanges) {
        remainder += inner.slice(cursor, start)
        cursor = end
      }
      remainder += inner.slice(cursor)
      const remItem = classifyContextBlock(remainder, seq++)
      if (remItem) items.push(remItem)
    } else {
      const item = classifyContextBlock(inner, seq++)
      if (item) items.push(item)
    }
  }

  return items
}

/** Alias exported as `extractContextInjections` for concise imports. */
export const extractContextInjections = extractContextInjectionsFromText

/* -------------------------------------------------------------------------- *
 * 6. Anti-Flicker Live Process Title Hook (`useStableLiveProcessTitle`)
 * -------------------------------------------------------------------------- */

/**
 * Mirrors DSH's `useStableLiveProcessTitle`: holds each live activity label for
 * at least `minHoldMs` (default 500ms) so fast consecutive tool calls never strobe.
 */
export function useStableLiveProcessTitle(
  desired: string,
  active: boolean,
  minHoldMs = 500,
): string {
  const [displayed, setDisplayed] = useState(desired)
  const lastChangedRef = useRef<number>(Date.now())
  const latestDesiredRef = useRef(desired)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  latestDesiredRef.current = desired

  useEffect(() => {
    const clearTimer = () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current)
        timerRef.current = null
      }
    }

    if (!active || minHoldMs <= 0) {
      clearTimer()
      if (displayed !== desired) {
        lastChangedRef.current = Date.now()
        setDisplayed(desired)
      }
      return undefined
    }

    if (desired === displayed) {
      clearTimer()
      return undefined
    }

    if (!displayed) {
      clearTimer()
      lastChangedRef.current = Date.now()
      setDisplayed(desired)
      return undefined
    }

    const elapsed = Date.now() - lastChangedRef.current
    if (elapsed >= minHoldMs) {
      clearTimer()
      lastChangedRef.current = Date.now()
      setDisplayed(desired)
      return undefined
    }

    clearTimer()
    const waitMs = Math.max(16, minHoldMs - elapsed)
    timerRef.current = setTimeout(() => {
      timerRef.current = null
      lastChangedRef.current = Date.now()
      setDisplayed(latestDesiredRef.current)
    }, waitMs)

    return clearTimer
  }, [desired, active, minHoldMs, displayed])

  return active ? displayed : desired
}

/* -------------------------------------------------------------------------- *
 * 7. Exact DSH `TextShimmer` Loading Component
 * -------------------------------------------------------------------------- */

export interface TextShimmerProps {
  active?: boolean
  children: React.ReactNode
  className?: string
  as?: 'span' | 'div'
}

export function TextShimmer({
  active = false,
  children,
  className,
  as = 'span',
}: TextShimmerProps): React.ReactElement {
  return React.createElement(
    as,
    {
      className: className ? `dui-shimmer ${className}` : 'dui-shimmer',
      'data-active': active ? 'true' : 'false',
    },
    children,
  )
}
