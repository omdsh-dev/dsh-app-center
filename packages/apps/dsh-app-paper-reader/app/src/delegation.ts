/**
 * DSH Serious Research / Paper Reproduction Delegation Helpers (`delegation.ts`).
 *
 * Pure TypeScript utilities for:
 *  - Pre-filling structured research / reproduction prompts from the active paper,
 *    local PDF path, current page, and user-selected context attachments
 *  - Extracting canonical `delegate_to_dsh` tool results from both direct tool traces
 *    and PTC `run_code` sub-call traces inside Q&A messages
 *  - Persisting the user's preferred working folder & paper-to-session links in `localStorage`
 *  - Formatting friendly `~/...` folder paths and detecting `DSH_DELEGATION_DISABLED` (403)
 */
import type { ChatMessage } from '@deepseek-ai/dsh-app-ui'
import type { DshDelegatedSession } from './env.d.ts'
import type { PaperRecord, QaContextAttachment } from './types.ts'

const LS_LAST_CWD_KEY = 'dsh-paper-reader.delegateCwd.v1'
const LS_PAPER_SESSIONS_KEY = 'dsh-paper-reader.delegatedPaperMap.v1'

export interface PaperDelegationCardItem {
  sessionId: string
  title: string
  cwd: string
  running?: boolean
  createdAt?: string
  prompt?: string
  paperId?: string
  source: 'manual' | 'agent-tool' | 'persisted'
}

export function loadLastDelegationCwd(): string {
  try {
    return (localStorage.getItem(LS_LAST_CWD_KEY) || '').trim()
  } catch {
    return ''
  }
}

export function saveLastDelegationCwd(cwd: string): void {
  const clean = cwd.trim()
  if (!clean) return
  try {
    localStorage.setItem(LS_LAST_CWD_KEY, clean)
  } catch {
    // ignore storage errors
  }
}

function loadPaperSessionMap(): Record<string, string> {
  try {
    const raw = localStorage.getItem(LS_PAPER_SESSIONS_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, string>
    }
  } catch {
    // ignore
  }
  return {}
}

export function rememberDelegatedSessionPaper(sessionId: string, paperId: string): void {
  if (!sessionId || !paperId) return
  try {
    const map = loadPaperSessionMap()
    map[sessionId] = paperId
    // Keep map compact (most recent 200 entries)
    const entries = Object.entries(map)
    const trimmed = entries.length > 200 ? Object.fromEntries(entries.slice(-200)) : map
    localStorage.setItem(LS_PAPER_SESSIONS_KEY, JSON.stringify(trimmed))
  } catch {
    // ignore
  }
}

export function getRememberedPaperId(sessionId: string): string | undefined {
  if (!sessionId) return undefined
  return loadPaperSessionMap()[sessionId]
}

/**
 * Shorten `/Users/<name>/...` to `~/...` for calm, compact UI display.
 */
export function formatCompactPath(rawPath: string): string {
  const trimmed = String(rawPath || '').trim()
  if (!trimmed) return '~'
  const match = /^\/Users\/[^/]+(\/.*)?$/.exec(trimmed)
  if (match) {
    return `~${match[1] || ''}`
  }
  return trimmed
}

/**
 * Detect whether an error from `DSHApp.dsh.delegateSession` is caused by the user
 * disabling "允许调用 DSH 做深度研究" (`DSH_DELEGATION_DISABLED` / HTTP 403).
 */
export function isDelegationDisabledError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err || '')
  return /DSH_DELEGATION_DISABLED|delegation.*disabled|allowDshDelegation|\b403\b/i.test(msg)
}

export function buildDefaultDelegationTitle(paper: PaperRecord): string {
  const label = (paper.zhTitle || paper.title || '论文').trim()
  const short = label.length > 28 ? `${label.slice(0, 27).trimEnd()}…` : label
  return `复现研究：${short}`
}

export function buildDefaultDelegationPrompt(
  paper: PaperRecord,
  opts: {
    pdfPath?: string
    currentPage?: number
    attachments?: QaContextAttachment[]
    draftQuestion?: string
  },
): string {
  const lines: string[] = []
  const draft = (opts.draftQuestion || '').trim()
  if (draft) {
    lines.push(draft, '')
  } else {
    lines.push(
      `请基于以下论文在当前工作目录中开展深度研究与核心实验复现（先梳理论文核心方法与实验设置，设计清晰的项目结构与最小可运行复现方案，再逐步编写代码并验证结果）：`,
      '',
    )
  }

  lines.push(`- 论文标题：${paper.title}${paper.zhTitle ? `（${paper.zhTitle}）` : ''}`)
  if (paper.arxivId) {
    lines.push(`- arXiv：${paper.arxivId}`)
  }
  if (opts.pdfPath) {
    lines.push(`- 本地 PDF 路径：${opts.pdfPath}`)
  }
  if (opts.currentPage && opts.currentPage > 0) {
    lines.push(`- 当前关注页码：第 ${opts.currentPage} 页`)
  }
  if (paper.summary) {
    lines.push(`- 核心摘要：${paper.summary}`)
  } else if (paper.abstract) {
    lines.push(`- 摘要：${paper.abstract.slice(0, 500)}`)
  }

  const atts = opts.attachments || []
  if (atts.length > 0) {
    lines.push('', '重点参考摘录：')
    for (const att of atts.slice(0, 3)) {
      const snippet = (att.text || '').replace(/\s+/g, ' ').trim().slice(0, 320)
      lines.push(`- [${att.label}] ${snippet}`)
    }
  }

  return lines.join('\n')
}

function tryParseDelegationPayload(raw: unknown): PaperDelegationCardItem | null {
  if (!raw) return null
  let obj: Record<string, unknown> | null = null

  if (typeof raw === 'string') {
    const trimmed = raw.trim()
    if (!trimmed) return null
    try {
      const parsed = JSON.parse(trimmed)
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        obj = parsed as Record<string, unknown>
      }
    } catch {
      // Try extracting the first JSON object containing `"delegated"` / `"sessionId"`
      const match = /\{[\s\S]*?"sessionId"\s*:\s*"[^"]+"[\s\S]*?\}/.exec(trimmed)
      if (match) {
        try {
          const parsed = JSON.parse(match[0])
          if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
            obj = parsed as Record<string, unknown>
          }
        } catch {
          return null
        }
      }
    }
  } else if (typeof raw === 'object' && !Array.isArray(raw)) {
    obj = raw as Record<string, unknown>
  }

  if (!obj) return null

  // Unwrap common tool result wrappers like `{ content: [{ type: 'text', text: '...' }] }` or `{ result: ... }`
  if (obj.delegated !== true && obj.openAction !== 'open-dsh-session') {
    if (obj.result !== undefined) return tryParseDelegationPayload(obj.result)
    if (obj.session !== undefined) return tryParseDelegationPayload(obj.session)
    if (Array.isArray(obj.content)) {
      for (const block of obj.content) {
        if (block && typeof block === 'object' && typeof (block as Record<string, unknown>).text === 'string') {
          const nested = tryParseDelegationPayload((block as Record<string, unknown>).text)
          if (nested) return nested
        }
      }
    }
    return null
  }

  const sessionId = typeof obj.sessionId === 'string' ? obj.sessionId.trim() : ''
  if (!sessionId) return null
  const title =
    typeof obj.title === 'string' && obj.title.trim() ? obj.title.trim() : 'DSH 深度研究任务'
  const cwd = typeof obj.cwd === 'string' ? obj.cwd.trim() : ''
  return {
    sessionId,
    title,
    cwd,
    running: typeof obj.running === 'boolean' ? obj.running : true,
    createdAt: typeof obj.createdAt === 'string' ? obj.createdAt : undefined,
    source: 'agent-tool',
  }
}

/**
 * Extract all `delegate_to_dsh` tool results from normalized `ChatMessage[]`
 * (covers both direct tool traces AND nested PTC `run_code` `subCalls`).
 */
export function extractDelegatedSessionsFromMessages(
  messages: ReadonlyArray<ChatMessage>,
  paperId?: string,
): PaperDelegationCardItem[] {
  const byId = new Map<string, PaperDelegationCardItem>()
  for (const msg of messages) {
    if (!msg.tools || msg.tools.length === 0) continue
    for (const tool of msg.tools) {
      if (tool.name === 'delegate_to_dsh' && tool.output) {
        const parsed = tryParseDelegationPayload(tool.output)
        if (parsed) {
          if (paperId) parsed.paperId = paperId
          byId.set(parsed.sessionId, parsed)
        }
      }
      if (Array.isArray(tool.subCalls)) {
        for (const sc of tool.subCalls) {
          if (sc.name === 'delegate_to_dsh' && sc.output) {
            const parsed = tryParseDelegationPayload(sc.output)
            if (parsed) {
              if (paperId) parsed.paperId = paperId
              byId.set(parsed.sessionId, parsed)
            }
          }
        }
      }
    }
  }
  return Array.from(byId.values())
}

/**
 * Merge persisted `listDelegatedSessions()` results, manual creations, and in-stream
 * `delegate_to_dsh` tool results into one deduplicated, ordered Jump Card list.
 */
export function mergeDelegatedSessions(
  persisted: ReadonlyArray<DshDelegatedSession>,
  inStream: ReadonlyArray<PaperDelegationCardItem>,
  manual: ReadonlyArray<PaperDelegationCardItem>,
  activePaperId: string,
): PaperDelegationCardItem[] {
  const byId = new Map<string, PaperDelegationCardItem>()

  for (const s of persisted) {
    if (!s?.sessionId) continue
    const linkedPaperId = getRememberedPaperId(s.sessionId)
    // Include sessions linked to this paper OR unlinked sessions (e.g. created by tool in a prior session)
    if (linkedPaperId && linkedPaperId !== activePaperId) continue
    byId.set(s.sessionId, {
      sessionId: s.sessionId,
      title: s.title || 'DSH 深度研究任务',
      cwd: s.cwd || '',
      running: s.running,
      createdAt: s.createdAt,
      prompt: s.prompt,
      paperId: linkedPaperId,
      source: 'persisted',
    })
  }

  for (const item of [...inStream, ...manual]) {
    if (!item?.sessionId) continue
    const prev = byId.get(item.sessionId)
    byId.set(item.sessionId, {
      ...prev,
      ...item,
      running: prev?.running !== undefined ? prev.running : item.running,
      createdAt: item.createdAt || prev?.createdAt,
      cwd: item.cwd || prev?.cwd || '',
      title: item.title || prev?.title || 'DSH 深度研究任务',
    })
  }

  return Array.from(byId.values()).sort((a, b) => {
    const ta = a.createdAt ? Date.parse(a.createdAt) : 0
    const tb = b.createdAt ? Date.parse(b.createdAt) : 0
    return tb - ta
  })
}
