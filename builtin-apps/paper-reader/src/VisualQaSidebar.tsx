/**
 * Visual Q&A Sidebar (`VisualQaSidebar.tsx`, v2.2) — Powered by Unified `AgentOutputView` (`mode="chat"`)
 * from `@deepseek-ai/dsh-app-ui` + official `@changfenhuang/dsh-genui/embed` (`GenuiBlock`)
 * + Hidden-Tag DSH Session History (`scopeKey: "paper:" + paper.id`) with Scalable Cross-Paper History.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  AgentOutputView,
  QuietSpinner,
  formatSessionTitle,
  liveToolDetail,
  normalizeAgentSessionMessages,
  parsePtcRunCodePayload,
  stripSystemReminders,
  type ChatMessage,
  type ChatToolTrace,
  type CitationTarget,
  type ContextChipItem,
  type ContextInjectionItem,
  type HistoryScopeFilterOption,
  type HistorySessionItem,
  type LiveActivityState,
  type PtcSubCallTrace,
  type QuickPromptItem,
  type VisualBlockPayload,
} from '@deepseek-ai/dsh-app-ui'
import {
  ErrorBoundary,
  GenuiBlock,
  isRenderableProcess,
  processGenuiSpec,
  setGenuiAssetBase,
} from '@changfenhuang/dsh-genui/embed'
import type { DshAgentSessionSummary, DshDelegatedSession } from './env.d.ts'
import {
  buildDefaultDelegationPrompt,
  buildDefaultDelegationTitle,
  extractDelegatedSessionsFromMessages,
  formatCompactPath,
  isDelegationDisabledError,
  loadLastDelegationCwd,
  mergeDelegatedSessions,
  rememberDelegatedSessionPaper,
  saveLastDelegationCwd,
  type PaperDelegationCardItem,
} from './delegation.ts'
import { getPaperAbsoluteDir, loadLibraryIndex } from './library.ts'
import type { PaperRecord, QaContextAttachment } from './types.ts'

export interface VisualQaSidebarProps {
  paper: PaperRecord
  currentPage: number
  attachments: QaContextAttachment[]
  onRemoveAttachment: (id: string) => void
  onClearAttachments: () => void
  getPageText: (page: number) => Promise<string>
  getOutlineContext: () => Promise<string>
  onJumpToPage: (page: number) => void
  onToast?: (msg: string, tone?: 'info' | 'success' | 'error') => void
}

const HISTORY_SCOPE_FILTERS: readonly HistoryScopeFilterOption[] = [
  { id: 'paper', label: '当前论文' },
  { id: 'all', label: '全部论文' },
]

/**
 * Configure GenUI lazy asset base URL 100% SYNCHRONOUSLY at module load
 * (before any `<GenuiBlock>` can ever mount, preventing memoized 404/auth asset failures).
 */
function configureGenuiAssetBaseSync(): void {
  if (typeof window === 'undefined') return

  // Priority 1: DSH embedded iframe config (`window.__DSH_APP_EMBED__`)
  const embed = window.__DSH_APP_EMBED__
  if (
    embed &&
    typeof embed.httpUrl === 'string' &&
    embed.httpUrl.trim() &&
    typeof embed.appId === 'string' &&
    embed.appId.trim() &&
    typeof embed.token === 'string' &&
    embed.token.trim()
  ) {
    try {
      const base = `${embed.httpUrl.replace(/\/+$/, '')}/v1/apps/${encodeURIComponent(embed.appId)}/t/${encodeURIComponent(embed.token)}/sdk/genui-assets/`
      setGenuiAssetBase(base)
      return
    } catch {
      // fall through to Priority 2
    }
  }

  // Priority 2: Parse authenticated Bridge path directly from `window.location.pathname`
  const pathMatch = /^(\/v1\/apps\/[^/]+\/t\/[^/]+)\//.exec(window.location.pathname || '')
  if (pathMatch && window.location.origin && window.location.origin !== 'null') {
    try {
      const base = `${window.location.origin.replace(/\/+$/, '')}${pathMatch[1]}/sdk/genui-assets/`
      setGenuiAssetBase(base)
      return
    } catch {
      // fall through to Priority 3
    }
  }

  // Priority 3: Standalone native shell / local dev fallback + async runtime config upgrade
  try {
    setGenuiAssetBase('/sdk/genui-assets/')
  } catch {
    // ignore
  }
  void (async () => {
    try {
      const cfg = await window.DSHApp?.getRuntimeConfig?.()
      if (cfg?.httpUrl && cfg.appId && cfg.appToken) {
        const base = `${cfg.httpUrl.replace(/\/+$/, '')}/v1/apps/${encodeURIComponent(cfg.appId)}/t/${encodeURIComponent(cfg.appToken)}/sdk/genui-assets/`
        setGenuiAssetBase(base)
      }
    } catch {
      // keep default /sdk/genui-assets/
    }
  })()
}

// Run synchronously at module initialization time (zero async race on 1st live GenUI render)
configureGenuiAssetBaseSync()

/** Deterministic lightweight FNV-1a content hash for fresh GenUI mounts. */
function hashGenuiContent(content: string): string {
  let hash = 0x811c9dc5
  for (let i = 0; i < content.length; i += 1) {
    hash ^= content.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  return `${(hash >>> 0).toString(36)}-${content.length}`
}

function renderKatexReact(latex: string, displayMode: boolean): React.ReactNode {
  const clean = latex.trim()
  if (!clean) return null
  if (typeof window !== 'undefined' && window.katex?.renderToString) {
    try {
      const html = window.katex.renderToString(clean, {
        displayMode,
        throwOnError: true,
        strict: false,
      })
      if (!html.includes('katex-error')) {
        return (
          <span
            className={displayMode ? 'pr-qa-katex-block' : 'pr-qa-katex-inline'}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        )
      }
    } catch {
      // Clean non-red fallback
    }
  }
  return displayMode ? (
    <pre className="pr-math-fallback">
      <code>{clean}</code>
    </pre>
  ) : (
    <code className="pr-math-clean">{clean}</code>
  )
}

function sanitizeLegacySvg(raw: string): string {
  return raw
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/javascript:/gi, '')
    .trim()
}

function formatShortPaperLabel(raw: string): string {
  const clean = raw.replace(/\s+/g, ' ').trim()
  if (!clean) return ''
  return clean.length <= 22 ? clean : `${clean.slice(0, 21).trimEnd()}…`
}

function resolveSessionScopeLabel(
  itemScopeKey: string | undefined,
  currentScopeKey: string,
  paperTitleMap: Record<string, string>,
): string | undefined {
  if (!itemScopeKey) return undefined
  const mapped = paperTitleMap[itemScopeKey]
  if (mapped) return formatShortPaperLabel(mapped)
  if (itemScopeKey === currentScopeKey) return '当前论文'
  if (itemScopeKey.startsWith('paper:')) {
    const slug = itemScopeKey.slice('paper:'.length).trim()
    return slug ? formatShortPaperLabel(slug) : undefined
  }
  return formatShortPaperLabel(itemScopeKey)
}

function normalizeSessions(
  list: DshAgentSessionSummary[] | undefined,
  activeSessionId: string | null,
  currentScopeKey: string,
  paperTitleMap: Record<string, string>,
): HistorySessionItem[] {
  if (!Array.isArray(list)) return []
  return list
    .map((item) => {
      const id = String(item.sessionId || item.id || '')
      if (!id) return null
      const cleanPreview =
        typeof item.preview === 'string' && item.preview.trim()
          ? formatSessionTitle(item.preview, '')
          : undefined
      return {
        id,
        title: formatSessionTitle(String(item.title || ''), '新对话'),
        preview: cleanPreview || undefined,
        updatedAt: item.updatedAt ?? item.createdAt,
        scopeKey: item.scopeKey,
        scopeLabel: resolveSessionScopeLabel(item.scopeKey, currentScopeKey, paperTitleMap),
        messageCount: typeof item.messageCount === 'number' ? item.messageCount : undefined,
        pinned: Boolean(item.pinned),
        active: id === activeSessionId,
      } as HistorySessionItem
    })
    .filter((s): s is HistorySessionItem => s !== null)
}

function formatCleanPreview(raw: string): string {
  const stripped = stripSystemReminders(raw, { unwrapUserWrapper: true })
    .replace(/(?:`{3,}|~{3,})[^\n]*\n[\s\S]*?(?:`{3,}|~{3,})/g, ' ')
    .replace(/(?:`{3,}|~{3,})[^\n]*[\s\S]*$/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  return stripped.slice(0, 90)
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

function GenuiFenceView({ payload, stateKey }: { payload: VisualBlockPayload; stateKey: string }) {
  const contentHash = useMemo(() => hashGenuiContent(payload.content), [payload.content])

  const rendered = useMemo(() => {
    if (payload.closed === false) {
      return { status: 'streaming' as const }
    }
    try {
      const parsed = JSON.parse(payload.content)
      const processed = processGenuiSpec(parsed)
      const spec =
        isRenderableProcess(processed) && processed.spec
          ? processed.spec
          : (processed.spec ?? processed.repaired)
      if (spec) {
        return { status: 'ready' as const, spec }
      }
      return {
        status: 'error' as const,
        error: processed.errors.join('; ') || 'Invalid GenUI spec',
      }
    } catch (err) {
      return {
        status: 'error' as const,
        error: err instanceof Error ? err.message : String(err),
      }
    }
  }, [payload.content, payload.closed])

  if (rendered.status === 'streaming') {
    return (
      <div className="pr-genui-skeleton" role="status" aria-live="polite">
        <div className="pr-genui-skeleton-row">
          <QuietSpinner size={13} />
          <span>
            {payload.title ? `正在生成可视化视图：${payload.title}…` : '正在生成可视化视图…'}
          </span>
        </div>
        <div className="pr-genui-skeleton-bars" aria-hidden="true">
          <span className="pr-genui-skeleton-line" style={{ width: '76%' }} />
          <span className="pr-genui-skeleton-line" style={{ width: '52%' }} />
        </div>
      </div>
    )
  }

  if (rendered.status === 'error') {
    return (
      <div className="pr-genui-fallback">
        <div className="pr-genui-fallback-head">GenUI 组件预览（解析失败）</div>
        <pre className="pr-genui-fallback-code">
          <code>{payload.content}</code>
        </pre>
      </div>
    )
  }

  const mountKey = `${stateKey}:${contentHash}`
  return (
    <div className="pr-genui-wrap">
      <ErrorBoundary key={mountKey} label="GenUI">
        <GenuiBlock
          key={mountKey}
          spec={rendered.spec}
          stateKey={mountKey}
          animateEntrance={false}
        />
      </ErrorBoundary>
    </div>
  )
}

function DelegationJumpCard({
  item,
  opening,
  compact = false,
  onOpen,
}: {
  item: PaperDelegationCardItem
  opening: boolean
  compact?: boolean
  onOpen: (sessionId: string) => void
}) {
  const shortCwd = formatCompactPath(item.cwd)
  return (
    <div
      className={`dsh-delegation-card pr-delegation-card${compact ? ' dsh-delegation-card--compact' : ''}`}
      data-session-id={item.sessionId}
    >
      <div className="dsh-delegation-card-head">
        <div className="dsh-delegation-card-badges">
          <span className="dsh-delegation-badge">DSH 深度研究</span>
          {item.running && <span className="dsh-delegation-status is-running">进行中</span>}
        </div>
        <button
          type="button"
          className="dsh-btn dsh-btn-primary dsh-btn-sm dsh-delegation-open-btn pr-delegation-open-btn"
          disabled={opening}
          onClick={() => onOpen(item.sessionId)}
        >
          {opening ? '正在跳转…' : '前往 DSH 查看 →'}
        </button>
      </div>
      <div className="dsh-delegation-card-title">{item.title}</div>
      {item.cwd && (
        <div className="dsh-delegation-card-meta">
          <span className="dsh-delegation-path" title={item.cwd}>
            {shortCwd}
          </span>
        </div>
      )}
    </div>
  )
}

export function VisualQaSidebar({
  paper,
  currentPage,
  attachments,
  onRemoveAttachment,
  onClearAttachments,
  getPageText,
  getOutlineContext,
  onJumpToPage,
  onToast,
}: VisualQaSidebarProps) {
  const scopeKey = `paper:${paper.id}`
  const [historyScope, setHistoryScope] = useState<'paper' | 'all'>('paper')
  const [paperTitleMap, setPaperTitleMap] = useState<Record<string, string>>(() => ({
    [`paper:${paper.id}`]: paper.zhTitle || paper.title,
  }))
  const [sessions, setSessions] = useState<HistorySessionItem[]>([])
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [sessionTimeline, setSessionTimeline] = useState<unknown>(null)
  const [isRunning, setIsRunning] = useState(false)
  const [elapsedSec, setElapsedSec] = useState(0)
  const [liveActivity, setLiveActivity] = useState<LiveActivityState | null>(null)
  const [lastError, setLastError] = useState<string | null>(null)
  const [inputValue, setInputValue] = useState('')

  // DSH Serious Research / Reproduction Delegation state
  const [persistedDelegations, setPersistedDelegations] = useState<DshDelegatedSession[]>([])
  const [manualDelegations, setManualDelegations] = useState<PaperDelegationCardItem[]>([])
  const [delegateOpen, setDelegateOpen] = useState(false)
  const [delegateTitle, setDelegateTitle] = useState('')
  const [delegateCwd, setDelegateCwd] = useState(() => loadLastDelegationCwd())
  const [delegatePrompt, setDelegatePrompt] = useState('')
  const [delegateSubmitting, setDelegateSubmitting] = useState(false)
  const [delegateError, setDelegateError] = useState<string | null>(null)
  const [openingDelegationId, setOpeningDelegationId] = useState<string | null>(null)
  const [delegationStripCollapsed, setDelegationStripCollapsed] = useState(false)

  const unsubRef = useRef<(() => void) | null>(null)
  const activeSessionRef = useRef<string | null>(null)
  const historyScopeRef = useRef<'paper' | 'all'>('paper')
  const paperTitleMapRef = useRef<Record<string, string>>(paperTitleMap)
  const paperRef = useRef<PaperRecord>(paper)
  paperRef.current = paper
  activeSessionRef.current = activeSessionId
  historyScopeRef.current = historyScope
  paperTitleMapRef.current = paperTitleMap

  // Keep paper title map synced with library index for readable cross-paper `scopeLabel` tags
  useEffect(() => {
    let canceled = false
    setPaperTitleMap((prev) => ({
      ...prev,
      [`paper:${paper.id}`]: paper.zhTitle || paper.title,
    }))
    void loadLibraryIndex()
      .then((records) => {
        if (canceled || !Array.isArray(records)) return
        const nextMap: Record<string, string> = {
          [`paper:${paper.id}`]: paper.zhTitle || paper.title,
        }
        for (const rec of records) {
          if (rec?.id) {
            nextMap[`paper:${rec.id}`] = rec.zhTitle || rec.title || rec.id
          }
        }
        paperTitleMapRef.current = nextMap
        setPaperTitleMap(nextMap)
        setSessions((prev) =>
          prev.map((s) => ({
            ...s,
            scopeLabel: resolveSessionScopeLabel(s.scopeKey, scopeKey, nextMap),
          })),
        )
      })
      .catch(() => {
        // non-critical metadata enrichment
      })
    return () => {
      canceled = true
    }
  }, [paper.id, paper.title, paper.zhTitle, scopeKey])

  const refreshSessions = useCallback(
    async (
      selectId?: string | null,
      scopeOverride?: 'paper' | 'all',
    ): Promise<HistorySessionItem[]> => {
      const agent = window.DSHApp?.agent
      if (!agent?.listSessions) return []
      const effectiveScope = scopeOverride ?? historyScopeRef.current
      try {
        const res = await agent.listSessions(effectiveScope === 'all' ? {} : { scopeKey })
        const rawList = Array.isArray(res?.sessions) ? res.sessions : []
        const targetId = selectId !== undefined ? selectId : activeSessionRef.current
        const normalized = normalizeSessions(
          rawList,
          targetId,
          scopeKey,
          paperTitleMapRef.current,
        )
        setSessions(normalized)
        return normalized
      } catch {
        return []
      }
    },
    [scopeKey],
  )

  const loadSessionMessages = useCallback(async (sessionId: string) => {
    const agent = window.DSHApp?.agent
    const fetcher = agent?.getSessionMessages ?? agent?.getMessages
    if (!fetcher) return
    try {
      const res = await fetcher(sessionId, { maxMessages: 80 })
      if (res && Array.isArray(res.messages)) {
        setMessages(
          normalizeAgentSessionMessages(
            res.messages as unknown as ReadonlyArray<Record<string, unknown>>,
          ),
        )
      }
      setSessionTimeline(res?.timeline ?? null)
    } catch (err) {
      console.warn('[paper-reader/qa] loadSessionMessages failed:', err)
    }
  }, [])

  const refreshDelegatedSessions = useCallback(async () => {
    const dsh = window.DSHApp?.dsh
    if (!dsh?.listDelegatedSessions) return
    try {
      const res = await dsh.listDelegatedSessions()
      if (res && Array.isArray(res.sessions)) {
        setPersistedDelegations(res.sessions)
      }
    } catch {
      // non-fatal when running outside Bridge
    }
  }, [])

  useEffect(() => {
    let canceled = false
    setHistoryScope('paper')
    historyScopeRef.current = 'paper'
    setMessages([])
    setSessionTimeline(null)
    setActiveSessionId(null)
    setLastError(null)
    setIsRunning(false)
    setLiveActivity(null)
    setDelegateOpen(false)
    setDelegateError(null)
    setManualDelegations([])
    if (unsubRef.current) {
      unsubRef.current()
      unsubRef.current = null
    }

    void refreshDelegatedSessions()

    void (async () => {
      const list = await refreshSessions(null, 'paper')
      if (canceled) return
      if (list.length > 0) {
        const latest = list[0]
        setActiveSessionId(latest.id)
        setSessions(list.map((s) => ({ ...s, active: s.id === latest.id })))
        await loadSessionMessages(latest.id)
      }
    })()

    return () => {
      canceled = true
      if (unsubRef.current) {
        unsubRef.current()
        unsubRef.current = null
      }
    }
  }, [paper.id, refreshSessions, loadSessionMessages, refreshDelegatedSessions])

  useEffect(() => {
    if (!isRunning) {
      setElapsedSec(0)
      return
    }
    const started = Date.now()
    const timer = setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - started) / 1000))
    }, 1000)
    return () => clearInterval(timer)
  }, [isRunning])

  const handleHistoryScopeChange = useCallback(
    (nextScopeId: string) => {
      const next: 'paper' | 'all' = nextScopeId === 'all' ? 'all' : 'paper'
      setHistoryScope(next)
      historyScopeRef.current = next
      void refreshSessions(activeSessionRef.current, next)
    },
    [refreshSessions],
  )

  const handleSelectSession = useCallback(
    async (sessionId: string) => {
      if (isRunning) {
        onToast?.('请先等待或停止当前回答', 'info')
        return
      }
      setActiveSessionId(sessionId)
      setLastError(null)
      setSessionTimeline(null)
      setSessions((prev) => prev.map((s) => ({ ...s, active: s.id === sessionId })))
      await loadSessionMessages(sessionId)
    },
    [isRunning, loadSessionMessages, onToast],
  )

  const handleNewSession = useCallback(() => {
    if (isRunning) return
    setActiveSessionId(null)
    setMessages([])
    setSessionTimeline(null)
    setLastError(null)
    setSessions((prev) => prev.map((s) => ({ ...s, active: false })))
  }, [isRunning])

  const handleDeleteSession = useCallback(
    async (sessionId: string) => {
      const agent = window.DSHApp?.agent
      if (!agent?.deleteSession) return
      try {
        await agent.deleteSession(sessionId)
        const nextActive = activeSessionRef.current === sessionId ? null : activeSessionRef.current
        if (nextActive === null) {
          setActiveSessionId(null)
          setMessages([])
          setSessionTimeline(null)
        }
        await refreshSessions(nextActive)
        onToast?.('已删除对话记录', 'info')
      } catch (err) {
        onToast?.(`删除对话失败：${err instanceof Error ? err.message : String(err)}`, 'error')
      }
    },
    [refreshSessions, onToast],
  )

  const handleRenameSession = useCallback(
    async (sessionId: string, nextTitle: string) => {
      const cleanTitle = formatSessionTitle(nextTitle, '')
      if (!cleanTitle) return
      const agent = window.DSHApp?.agent
      if (!agent?.updateSession) return
      try {
        await agent.updateSession(sessionId, { title: cleanTitle })
        await refreshSessions(activeSessionRef.current)
        onToast?.('已更新对话标题', 'info')
      } catch (err) {
        onToast?.(`重命名失败：${err instanceof Error ? err.message : String(err)}`, 'error')
      }
    },
    [refreshSessions, onToast],
  )

  const handleTogglePinSession = useCallback(
    async (sessionId: string, pinned: boolean) => {
      const agent = window.DSHApp?.agent
      if (!agent?.updateSession) return
      try {
        await agent.updateSession(sessionId, { pinned })
        await refreshSessions(activeSessionRef.current)
      } catch (err) {
        onToast?.(
          `${pinned ? '置顶' : '取消置顶'}失败：${err instanceof Error ? err.message : String(err)}`,
          'error',
        )
      }
    },
    [refreshSessions, onToast],
  )

  const sendQuestion = useCallback(
    async (rawText: string, includeOutline = false) => {
      const question = rawText.trim()
      if (!question || isRunning) return
      const agent = window.DSHApp?.agent
      if (!agent) {
        setLastError('DSH Agent 服务未就绪，请确认 DSH 本体正在运行。')
        return
      }

      const curAttachments = [...attachments]
      const targetPage = curAttachments[0]?.page ?? currentPage
      onClearAttachments()
      setLastError(null)
      setIsRunning(true)
      setLiveActivity({ phase: 'thinking', detail: '正在分析论文上下文…' })

      const tempUserMsg: ChatMessage = {
        id: `u-${Date.now().toString(36)}`,
        role: 'user',
        text: question,
        createdAt: new Date().toISOString(),
      }
      const streamAssistantId = `a-${Date.now().toString(36)}`
      const isFirstTurn = messages.length === 0 && !activeSessionRef.current

      setMessages((prev) => [
        ...prev,
        tempUserMsg,
        {
          id: streamAssistantId,
          role: 'assistant',
          text: '',
          streaming: true,
          createdAt: new Date().toISOString(),
        },
      ])

      try {
        let sid = activeSessionRef.current
        const cleanTitle = formatSessionTitle(question, '论文问答')
        if (!sid) {
          const created = await agent.createSession({
            preset: 'ptc',
            scopeKey,
            hidden: true,
            role: 'primary',
            title: cleanTitle,
          })
          sid = String(created.sessionId || created.id || '')
          if (!sid) throw new Error('未能创建论文问答会话')
          setActiveSessionId(sid)
          void refreshSessions(sid)
        }

        const pageText = await getPageText(targetPage)
        const outlineText = includeOutline ? await getOutlineContext() : ''
        const p = paperRef.current
        const paperAbsDir = await getPaperAbsoluteDir(p.id)
        const paperPdfAbsPath = paperAbsDir ? `${paperAbsDir}/paper.pdf` : undefined

        const promptParts: string[] = [
          '你是顶级的科研论文精读与可视化讲解导师。请用清晰、严谨且富有直觉的简体中文回答用户问题。',
          '格式规范：',
          '- 数学公式一律使用严格合法的 LaTeX（行内 `$...$`，独立公式 `$$...$$`）。',
          '- 引用具体页面内容时使用 `[p.N]` 标注页码（例如 `[p.3]`），前端会自动渲染为可点击跳转按钮。',
          '- 当解释模型架构、数据流、实验对比指标或交互式概念时，优先输出 ```dsh-ui 围栏内的 GenUI JSON 规范（例如 `diagram`、`chart`、`metric`、`table`、`card`、`callout`、`tabs` 等组件）以呈现清晰直观的交互可视化卡片。',
          '- 当用户希望在本地指定文件夹复现论文实验、搭建代码项目或进行长期深度研究时，直接调用 `delegate_to_dsh` 工具（传入任务 `title`、包含论文本地 PDF 路径与实验目标的 `prompt`、以及目标目录 `cwd`），由 DSH 主对话接管执行并自动在界面呈现跳转卡片。',
          '',
          `【论文信息】标题：${p.title}${p.zhTitle ? `（${p.zhTitle}）` : ''}`,
          p.arxivId ? `arXiv：${p.arxivId}` : '',
          paperPdfAbsPath ? `本地 PDF 路径：${paperPdfAbsPath}` : '',
          p.abstract ? `摘要：${p.abstract.slice(0, 1200)}` : '',
          `当前阅读页：第 ${targetPage} 页（共 ${p.pageCount} 页）`,
        ].filter(Boolean)

        if (outlineText) {
          promptParts.push('', '【论文前几页内容摘录】', outlineText.slice(0, 8500))
        } else if (pageText) {
          promptParts.push('', `【第 ${targetPage} 页文本】`, pageText.slice(0, 4200))
        }

        for (const att of curAttachments) {
          if (att.kind === 'semantic-box') {
            promptParts.push(
              '',
              `【用户框选语义区域（${att.label}）】`,
              att.text || '',
              att.savedPath ? `附带纯图表截图本地路径：${att.savedPath}（如有需要可读取查看视觉细节）` : '',
            )
          } else if (att.kind === 'region') {
            promptParts.push(
              '',
              `【用户框选的第 ${att.page} 页图表截图】`,
              att.savedPath ? `截图本地路径：${att.savedPath}（请直接读取并查看图片细节）` : '',
              att.text ? `附近文本与图注：${att.text}` : '',
            )
          } else {
            promptParts.push(
              '',
              `【用户选中的第 ${att.page} 页${att.kind === 'formula' ? '公式' : '段落'}】`,
              att.text,
              att.translatedText ? `中文译文：${att.translatedText}` : '',
            )
          }
        }

        promptParts.push('', '【用户问题】', question)
        const fullPrompt = promptParts.filter(Boolean).join('\n')

        let streamedBuffer = ''
        let streamedReasoning = ''
        let reasoningStartMs: number | undefined
        let streamedReasoningDurationMs: number | undefined
        let streamedDurationMs: number | undefined
        let streamedTurnDurationMs: number | undefined
        let streamedContextInjections: ContextInjectionItem[] | undefined
        let liveStepStartMs: number | undefined
        let liveTurnStartMs: number | undefined
        const liveTools: ChatToolTrace[] = []
        const liveToolsById = new Map<string, ChatToolTrace>()
        const liveToolStartedAt = new Map<string, number>()
        const liveSubCallById = new Map<string, { subCall: PtcSubCallTrace; startedAt?: number }>()
        let liveSubCallCounter = 0

        const syncStreamAssistant = () => {
          const toolsSnapshot =
            liveTools.length > 0
              ? liveTools.map((t) => ({
                  ...t,
                  ...(t.subCalls ? { subCalls: t.subCalls.map((sc) => ({ ...sc })) } : {}),
                }))
              : undefined
          setMessages((prev) =>
            prev.map((m) =>
              m.id === streamAssistantId
                ? {
                    ...m,
                    text: streamedBuffer,
                    ...(streamedReasoning ? { reasoning: streamedReasoning } : {}),
                    ...(streamedReasoningDurationMs !== undefined
                      ? { reasoningDurationMs: streamedReasoningDurationMs }
                      : {}),
                    ...(streamedDurationMs !== undefined ? { durationMs: streamedDurationMs } : {}),
                    ...(streamedTurnDurationMs !== undefined
                      ? { turnDurationMs: streamedTurnDurationMs }
                      : {}),
                    ...(streamedContextInjections && streamedContextInjections.length > 0
                      ? { contextInjections: streamedContextInjections }
                      : {}),
                    ...(toolsSnapshot ? { tools: toolsSnapshot } : {}),
                    streaming: true,
                  }
                : m,
            ),
          )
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
              summary:
                summary ||
                liveToolDetail(toolName, rawArgs) ||
                deriveLiveToolSummary(rawArgs),
              code,
              input: input || stringifyLiveField(rawArgs, 3000),
            }
          }
          const rawInputStr =
            input || stringifyLiveField(rawArgs, 8000) || ''
          const parsed = parsePtcRunCodePayload({
            name: toolName,
            summary,
            code,
            input: rawInputStr,
          })
          const finalCode =
            (code && code.trim() ? code : parsed.code) || undefined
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
              // Clear pre-tool intermediate delta so the post-tool final reply streams cleanly
              if (streamedBuffer.trim()) {
                streamedBuffer = ''
              }
            }
          }
          if (trace.status === 'running' || !trace.status) {
            if (reasoningStartMs !== undefined && streamedReasoningDurationMs === undefined) {
              streamedReasoningDurationMs = Math.max(0, Date.now() - reasoningStartMs)
            }
            setLiveActivity({
              phase: 'tool',
              toolName,
              detail: enriched.summary,
            })
          }
          syncStreamAssistant()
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

        const handleLivePtcDispatch = (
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
            setLiveActivity({
              phase: 'tool',
              toolName: subName,
              detail: subSummary,
            })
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
              setLiveActivity({
                phase: 'tool',
                toolName: parent.name,
                detail: parent.summary,
              })
            }
          }
          syncStreamAssistant()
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
          const anyRunning = liveTools.some((t) => t.status === 'running')
          if (!anyRunning) {
            setLiveActivity({ phase: 'thinking' })
          }
          syncStreamAssistant()
        }

        if (unsubRef.current) {
          unsubRef.current()
          unsubRef.current = null
        }
        if (agent.subscribe) {
          unsubRef.current = agent.subscribe(sid, (ev) => {
            const type = String(ev?.type || '')
            if (type === 'delta') {
              const chunk =
                ev.chunk && typeof ev.chunk === 'object'
                  ? (ev.chunk as Record<string, unknown>)
                  : null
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
                    setLiveActivity({ phase: 'thinking' })
                  }
                  syncStreamAssistant()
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
                upsertLiveTool(
                  {
                    id: callId || undefined,
                    name: toolName,
                    status: 'running',
                  },
                  rawIn,
                )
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
                  syncStreamAssistant()
                }
              }
            } else if (type === 'text-delta' || type === 'assistant.delta') {
              const delta = String(ev.delta || ev.text || '')
              if (delta) {
                if (reasoningStartMs !== undefined && streamedReasoningDurationMs === undefined) {
                  streamedReasoningDurationMs = Math.max(0, Date.now() - reasoningStartMs)
                }
                streamedBuffer += delta
                syncStreamAssistant()
              }
            } else if (
              type === 'reasoning-delta' ||
              type === 'thinking-delta' ||
              type === 'reasoning'
            ) {
              const delta = String(ev.reasoning || ev.delta || ev.text || '')
              if (delta) {
                if (reasoningStartMs === undefined) reasoningStartMs = liveStepStartMs ?? Date.now()
                streamedReasoning += delta
                if (!liveTools.some((t) => t.status === 'running')) {
                  setLiveActivity({ phase: 'thinking' })
                }
                syncStreamAssistant()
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
                      status:
                        statusRaw === 'error'
                          ? 'error'
                          : statusRaw === 'done'
                            ? 'done'
                            : 'running',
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
                changed = false // upsertLiveTool already synced
              } else if (typeof ev.text === 'string' && ev.text.trim()) {
                streamedBuffer = ev.text
                changed = true
              }
              if (changed) syncStreamAssistant()
            } else if (type === 'snapshot') {
              const proj = ev.projections as Record<string, unknown> | undefined
              if (proj && proj.timeline !== undefined) {
                setSessionTimeline(proj.timeline)
              }
            } else if (type === 'event') {
              const outer =
                ev.event && typeof ev.event === 'object'
                  ? (ev.event as Record<string, unknown>)
                  : ev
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
                  syncStreamAssistant()
                }
              } else if (
                innerType === 'tool/ptc-dispatch-start' ||
                innerType === 'tool/ptc-dispatch'
              ) {
                handleLivePtcDispatch(innerType, data, inner, evTsMs)
              } else if (
                innerType === 'tool/result' ||
                innerType === 'tool-result' ||
                innerType === 'tool_result'
              ) {
                const callId = String(
                  data.toolCallId || data.callId || data.tool_use_id || data.id || '',
                )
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
                  syncStreamAssistant()
                }
              }
            } else if (
              type === 'tool/ptc-dispatch-start' ||
              type === 'tool/ptc-dispatch'
            ) {
              handleLivePtcDispatch(type, ev, ev, parseLiveTimestampMs(ev, ev))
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
          })
        }

        const res = await agent.askAndWait(sid, fullPrompt, { timeoutMs: 180000 })
        if (unsubRef.current) {
          unsubRef.current()
          unsubRef.current = null
        }

        const finalReply = (res?.replyText || streamedBuffer || '').trim()
        if (agent.updateSession) {
          void agent.updateSession(sid, {
            ...(isFirstTurn ? { title: cleanTitle } : {}),
            preview: formatCleanPreview(finalReply || question),
          })
        }

        await loadSessionMessages(sid)
        void refreshDelegatedSessions()
        if (!finalReply) {
          setMessages((prev) => {
            const last = prev[prev.length - 1]
            if (last && last.role === 'assistant' && !last.text) {
              return prev.map((m, i) =>
                i === prev.length - 1 ? { ...m, text: '未能获取到回答内容，请重试。', streaming: false } : m,
              )
            }
            return prev
          })
        }
        void refreshSessions(sid)
      } catch (err) {
        if (unsubRef.current) {
          unsubRef.current()
          unsubRef.current = null
        }
        const msg = err instanceof Error ? err.message : String(err)
        setLastError(msg)
        setMessages((prev) =>
          prev.map((m) =>
            m.id === streamAssistantId
              ? { ...m, text: `请求失败：${msg}`, streaming: false, error: msg }
              : m,
          ),
        )
        onToast?.(`问答失败：${msg}`, 'error')
      } finally {
        setIsRunning(false)
        setLiveActivity(null)
      }
    },
    [
      attachments,
      currentPage,
      getOutlineContext,
      getPageText,
      isRunning,
      loadSessionMessages,
      messages.length,
      onClearAttachments,
      onToast,
      refreshDelegatedSessions,
      refreshSessions,
      scopeKey,
    ],
  )

  // Extract `delegate_to_dsh` tool results from active Q&A messages & remember paper linkage
  const inStreamDelegations = useMemo(
    () => extractDelegatedSessionsFromMessages(messages, paper.id),
    [messages, paper.id],
  )

  useEffect(() => {
    for (const item of inStreamDelegations) {
      rememberDelegatedSessionPaper(item.sessionId, paper.id)
    }
  }, [inStreamDelegations, paper.id])

  const allDelegatedCards = useMemo(
    () => mergeDelegatedSessions(persistedDelegations, inStreamDelegations, manualDelegations, paper.id),
    [persistedDelegations, inStreamDelegations, manualDelegations, paper.id],
  )

  const inStreamIds = useMemo(() => new Set(inStreamDelegations.map((d) => d.sessionId)), [inStreamDelegations])
  const stripDelegatedCards = useMemo(
    () =>
      messages.length > 0
        ? allDelegatedCards.filter((d) => !inStreamIds.has(d.sessionId))
        : allDelegatedCards,
    [allDelegatedCards, inStreamIds, messages.length],
  )

  const handleOpenDelegatedSession = useCallback(
    async (sessionId: string) => {
      const dsh = window.DSHApp?.dsh
      if (!dsh?.openSession) {
        onToast?.('当前环境暂不支持跳转到 DSH 会话', 'error')
        return
      }
      setOpeningDelegationId(sessionId)
      try {
        await dsh.openSession(sessionId)
      } catch (err) {
        onToast?.(`打开 DSH 会话失败：${err instanceof Error ? err.message : String(err)}`, 'error')
      } finally {
        setOpeningDelegationId(null)
      }
    },
    [onToast],
  )

  const handleToggleDelegateDrawer = useCallback(async () => {
    if (delegateOpen) {
      setDelegateOpen(false)
      setDelegateError(null)
      return
    }
    const p = paperRef.current
    const paperAbsDir = await getPaperAbsoluteDir(p.id)
    const pdfPath = paperAbsDir ? `${paperAbsDir}/paper.pdf` : undefined
    setDelegateTitle(buildDefaultDelegationTitle(p))
    setDelegateCwd((prev) => prev || loadLastDelegationCwd())
    setDelegatePrompt(
      buildDefaultDelegationPrompt(p, {
        pdfPath,
        currentPage,
        attachments,
        draftQuestion: inputValue,
      }),
    )
    setDelegateError(null)
    setDelegateOpen(true)
  }, [attachments, currentPage, delegateOpen, inputValue])

  const handlePickDelegateFolder = useCallback(async () => {
    const picker = window.DSHApp?.system?.pickFile
    if (!picker) {
      onToast?.('当前环境暂不支持系统文件夹选择器，请直接输入路径', 'info')
      return
    }
    try {
      const res = await picker({
        title: '选择 DSH 研究工作文件夹',
        buttonLabel: '选择文件夹',
        directories: true,
        files: false,
        multiple: false,
        ...(delegateCwd.trim() ? { defaultDir: delegateCwd.trim() } : {}),
      })
      if (!res?.canceled && res?.paths?.[0]) {
        const picked = res.paths[0].trim()
        setDelegateCwd(picked)
        saveLastDelegationCwd(picked)
        setDelegateError(null)
      }
    } catch (err) {
      onToast?.(`选择文件夹失败：${err instanceof Error ? err.message : String(err)}`, 'error')
    }
  }, [delegateCwd, onToast])

  const handleSubmitDelegation = useCallback(
    async (ev: React.FormEvent) => {
      ev.preventDefault()
      if (delegateSubmitting) return
      const prompt = delegatePrompt.trim()
      if (!prompt) {
        setDelegateError('请填写希望 DSH 执行的研究或复现任务描述。')
        return
      }
      const dsh = window.DSHApp?.dsh
      if (!dsh?.delegateSession) {
        setDelegateError('DSH 研究委派服务未就绪，请确认 DSH Desktop 正在运行。')
        return
      }

      const cwd = delegateCwd.trim()
      if (cwd) saveLastDelegationCwd(cwd)

      setDelegateSubmitting(true)
      setDelegateError(null)
      try {
        const p = paperRef.current
        const title = delegateTitle.trim() || buildDefaultDelegationTitle(p)
        const contextSummary = [
          `论文：${p.title}${p.zhTitle ? `（${p.zhTitle}）` : ''}`,
          p.arxivId ? `arXiv: ${p.arxivId}` : '',
          `当前页：p.${currentPage}`,
        ]
          .filter(Boolean)
          .join(' · ')

        const res = await dsh.delegateSession({
          title,
          prompt,
          ...(cwd ? { cwd } : {}),
          createDir: true,
          preset: 'ptc',
          contextSummary,
          metadata: {
            paperId: p.id,
            paperTitle: p.title,
            ...(p.arxivId ? { arxivId: p.arxivId } : {}),
          },
        })

        const created = res?.session
        if (!created?.sessionId) {
          throw new Error('未能创建 DSH 研究会话，请重试。')
        }

        rememberDelegatedSessionPaper(created.sessionId, p.id)
        setManualDelegations((prev) => [
          {
            sessionId: created.sessionId,
            title: created.title || title,
            cwd: created.cwd || cwd,
            running: created.running ?? true,
            createdAt: created.createdAt || new Date().toISOString(),
            prompt: created.prompt || prompt,
            paperId: p.id,
            source: 'manual',
          },
          ...prev.filter((x) => x.sessionId !== created.sessionId),
        ])
        setDelegationStripCollapsed(false)
        setDelegateOpen(false)
        onToast?.('已开启 DSH 深度研究会话，点击卡片前往查看', 'success')
        void refreshDelegatedSessions()
      } catch (err) {
        if (isDelegationDisabledError(err)) {
          setDelegateError(
            '当前未开启「交给 DSH 做深度研究」权限。请前往 APP 中心 → 论文阅读 → 互通与权限 中开启后再试。',
          )
        } else {
          setDelegateError(err instanceof Error ? err.message : String(err))
        }
      } finally {
        setDelegateSubmitting(false)
      }
    },
    [
      currentPage,
      delegateCwd,
      delegatePrompt,
      delegateSubmitting,
      delegateTitle,
      onToast,
      refreshDelegatedSessions,
    ],
  )

  const handleStop = useCallback(() => {
    const sid = activeSessionRef.current
    if (!sid || !window.DSHApp?.agent?.cancel) return
    void window.DSHApp.agent.cancel(sid).catch(() => {})
    setIsRunning(false)
    setLiveActivity(null)
  }, [])

  const handleRunGuide = useCallback(() => {
    const prompt = [
      '请为这篇论文生成一份结构化的「一键论文导读」，包含以下 5 个板块：',
      '1. **核心贡献**（痛点与关键创新）',
      '2. **方法架构**（附一张 ```dsh-ui 交互架构/流程可视化卡片）',
      '3. **必读公式**（用 LaTeX `$$...$$` 给出最关键的 1-2 个公式及直觉推导）',
      '4. **主要实验结论**（可用 ```dsh-ui 的 `metric` 或 `table` 呈现核心指标对比）',
      '5. **局限性与启发**',
      '要求：关键论点附带 `[p.N]` 页码引用。',
    ].join('\n')
    void sendQuestion(prompt, true)
  }, [sendQuestion])

  const contextChips: ContextChipItem[] = useMemo(
    () =>
      attachments.map((att) => ({
        id: att.id,
        kind: att.imageUrl ? 'region' : 'text',
        label: att.label,
        preview: att.text ? att.text.slice(0, 100) : undefined,
        imageUrl: att.imageUrl,
        meta: `p.${att.page}`,
      })),
    [attachments],
  )

  const quickPrompts: QuickPromptItem[] = useMemo(() => {
    const hasBox = attachments.some((a) => a.kind === 'semantic-box' || a.kind === 'region')
    if (hasBox) {
      return [
        {
          id: 'explain-box-detail',
          label: '深度讲解框选内容',
          prompt: '请深度拆解我框选的论文内容（公式推导、实验数据或核心论点），并给出直觉理解。',
        },
        {
          id: 'translate-box-fine',
          label: '学术精译与术语解析',
          prompt: '请对我框选的内容做高质量学术精译，并逐条解释其中的专业术语与符号含义。',
        },
      ]
    }
    return [
      {
        id: 'arch-diagram',
        label: '生成方法架构 GenUI 图解',
        prompt: '请用清晰的中文和一个 ```dsh-ui 可视化架构图解卡片，直观解释本文的方法框架与数据流向，并用 [p.N] 标出页码。',
      },
      {
        id: 'key-formulas',
        label: '拆解本文核心公式与推导',
        prompt: '请提取并逐步拆解当前页及本文最核心的数学公式（用 LaTeX 排版），解释每个符号的直觉与推导步骤。',
      },
      {
        id: 'explain-page',
        label: `梳理第 ${currentPage} 页核心论点`,
        prompt: `请通俗清晰地梳理第 ${currentPage} 页的核心内容、关键概念与逻辑脉络，标注 [p.${currentPage}] 引用。`,
      },
    ]
  }, [attachments, currentPage])

  const handleCitationClick = useCallback(
    (citation: CitationTarget) => {
      if (citation.kind === 'page' && citation.page && citation.page > 0) {
        onJumpToPage(citation.page)
      }
    },
    [onJumpToPage],
  )

  const renderVisualBlock = useCallback(
    (payload: VisualBlockPayload, index: number) => {
      if (payload.kind === 'dsh-ui') {
        const keySuffix =
          payload.closed === false ? 'streaming' : hashGenuiContent(payload.content)
        return (
          <GenuiFenceView
            key={`genui-${index}-${keySuffix}`}
            payload={payload}
            stateKey={`pr-${paper.id}-${activeSessionId || 'draft'}-${index}`}
          />
        )
      }
      if (payload.kind === 'svg' || payload.kind === 'diagram') {
        const clean = sanitizeLegacySvg(payload.content)
        return (
          <div key={`svg-${index}`} className="pr-legacy-visual-card">
            {payload.title && <div className="pr-legacy-visual-title">{payload.title}</div>}
            <div className="pr-legacy-svg-wrap" dangerouslySetInnerHTML={{ __html: clean }} />
          </div>
        )
      }
      return (
        <div key={`html-${index}`} className="pr-legacy-visual-card">
          {payload.title && <div className="pr-legacy-visual-title">{payload.title}</div>}
          <iframe
            className="pr-legacy-iframe"
            sandbox="allow-scripts"
            srcDoc={payload.content}
            title={payload.title || '可视化卡片'}
          />
        </div>
      )
    },
    [activeSessionId, paper.id],
  )

  const activeSession = sessions.find((s) => s.id === activeSessionId)

  const inStreamDelegationNode =
    inStreamDelegations.length > 0 ? (
      <div className="pr-delegation-stream-list" aria-label="DSH 深度研究会话">
        {inStreamDelegations.map((item) => (
          <DelegationJumpCard
            key={item.sessionId}
            item={item}
            opening={openingDelegationId === item.sessionId}
            onOpen={(sid) => void handleOpenDelegatedSession(sid)}
          />
        ))}
      </div>
    ) : null

  return (
    <div className="pr-qa-shell">
      <AgentOutputView
        mode="chat"
        locale="zh"
        compactMode
        stepDisplayMode="concise"
        collapsedReplyMode="final-only"
        timelineAutoCollapse={true}
        timeline={sessionTimeline}
        className="pr-qa-output-view"
        showHeader
        threadTitle={activeSession?.title || '可视化问答'}
        scopeLabel={`p.${currentPage}`}
        sessions={sessions}
        activeSessionId={activeSessionId || undefined}
        historyScopeFilters={[...HISTORY_SCOPE_FILTERS]}
        activeHistoryScopeFilter={historyScope}
        onHistoryScopeFilterChange={handleHistoryScopeChange}
        onSelectSession={(sid) => {
          void handleSelectSession(sid)
        }}
        onNewSession={handleNewSession}
        onDeleteSession={(sid) => {
          void handleDeleteSession(sid)
        }}
        onRenameSession={(sid, nextTitle) => {
          void handleRenameSession(sid, nextTitle)
        }}
        onTogglePinSession={(sid, pinned) => {
          void handleTogglePinSession(sid, pinned)
        }}
        headerActions={
          <div className="pr-qa-head-actions">
            <button
              type="button"
              className="pr-ghost-btn pr-guide-btn"
              disabled={isRunning}
              onClick={handleRunGuide}
              title="一键生成论文结构化导读"
            >
              导读
            </button>
          </div>
        }
        messages={messages}
        approvalNode={inStreamDelegationNode}
        emptyTitle="可视化论文助手"
        emptyDescription="在左侧原文或译文页直接拖拽「框选」任意段落、公式、表格或图表，即可附带结构化语义上下文提问；也可以把论文复现或实验研究一键交给 DSH。"
        quickPrompts={quickPrompts}
        renderMath={renderKatexReact}
        renderVisualBlock={renderVisualBlock}
        onCitationClick={handleCitationClick}
        isRunning={isRunning}
        elapsedSec={elapsedSec}
        liveActivity={liveActivity}
        lastError={lastError}
        contextChips={contextChips}
        onRemoveContextChip={onRemoveAttachment}
        showComposer
        inputValue={inputValue}
        onInputChange={setInputValue}
        onSend={(text) => {
          setInputValue('')
          return sendQuestion(text, false)
        }}
        onStop={handleStop}
        sending={isRunning}
        placeholder="提问公式推导、架构图解或实验结论…"
        showVoice={false}
        composerLeading={
          <button
            type="button"
            className={`pr-delegate-trigger${delegateOpen ? ' is-active' : ''}`}
            onClick={() => void handleToggleDelegateDrawer()}
            title="在指定工作文件夹开启新的 DSH 主对话，用于论文复现或深度研究"
          >
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6.5 3.5H3.5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-3" />
              <path d="M9.5 2.5h4v4" />
              <path d="M13.5 2.5L7.5 8.5" />
            </svg>
            <span>交给 DSH 复现/研究</span>
          </button>
        }
      />

      {stripDelegatedCards.length > 0 && !delegateOpen && (
        <section className="pr-delegation-strip" aria-label="DSH 深度研究任务">
          <button
            type="button"
            className="pr-delegation-strip-toggle"
            aria-expanded={!delegationStripCollapsed}
            onClick={() => setDelegationStripCollapsed((v) => !v)}
          >
            <span className="pr-delegation-strip-title">
              DSH 深度研究任务
              <span className="pr-delegation-strip-count dsh-num">{stripDelegatedCards.length}</span>
            </span>
            <span className="pr-delegation-strip-chevron" aria-hidden="true">
              {delegationStripCollapsed ? '▸' : '▾'}
            </span>
          </button>
          {!delegationStripCollapsed && (
            <div className="pr-delegation-strip-list">
              {stripDelegatedCards.slice(0, 3).map((item) => (
                <DelegationJumpCard
                  key={item.sessionId}
                  item={item}
                  compact
                  opening={openingDelegationId === item.sessionId}
                  onOpen={(sid) => void handleOpenDelegatedSession(sid)}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {delegateOpen && (
        <div className="pr-delegate-sheet" role="dialog" aria-label="交给 DSH 深度研究或复现">
          <div className="pr-delegate-sheet-head">
            <div>
              <div className="pr-delegate-sheet-title">交给 DSH 深度研究 / 复现</div>
              <div className="pr-delegate-sheet-sub">
                在指定工作目录开启新的 DSH 主对话，自动带入当前论文路径与上下文
              </div>
            </div>
            <button
              type="button"
              className="pr-icon-btn pr-icon-sm"
              aria-label="关闭研究委派面板"
              onClick={() => {
                setDelegateOpen(false)
                setDelegateError(null)
              }}
            >
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M4 4l8 8M12 4l-8 8" />
              </svg>
            </button>
          </div>

          <form className="pr-delegate-form" onSubmit={(ev) => void handleSubmitDelegation(ev)}>
            <label className="pr-delegate-field">
              <span className="pr-delegate-label">工作文件夹</span>
              <div className="pr-delegate-folder-row">
                <input
                  type="text"
                  className="pr-delegate-input pr-delegate-input-mono"
                  value={delegateCwd}
                  onChange={(e) => setDelegateCwd(e.target.value)}
                  placeholder="例如 ~/Code/paper-repro（留空使用应用目录）"
                />
                <button
                  type="button"
                  className="pr-ghost-btn pr-delegate-pick-btn"
                  onClick={() => void handlePickDelegateFolder()}
                >
                  选择文件夹…
                </button>
              </div>
            </label>

            <label className="pr-delegate-field">
              <span className="pr-delegate-label">研究任务标题</span>
              <input
                type="text"
                className="pr-delegate-input"
                value={delegateTitle}
                onChange={(e) => setDelegateTitle(e.target.value)}
                placeholder="例如：复现论文核心实验"
              />
            </label>

            <label className="pr-delegate-field">
              <span className="pr-delegate-label">研究 / 复现任务描述</span>
              <textarea
                className="pr-delegate-textarea"
                rows={4}
                value={delegatePrompt}
                onChange={(e) => setDelegatePrompt(e.target.value)}
                placeholder="描述希望 DSH 复现的算法模块、对比实验或代码研究目标…"
              />
            </label>

            {delegateError && (
              <div className="pr-delegate-error" role="alert">
                {delegateError}
              </div>
            )}

            <div className="pr-delegate-actions">
              <button
                type="button"
                className="pr-ghost-btn"
                disabled={delegateSubmitting}
                onClick={() => {
                  setDelegateOpen(false)
                  setDelegateError(null)
                }}
              >
                取消
              </button>
              <button
                type="submit"
                className="pr-primary-btn pr-delegate-submit-btn"
                disabled={delegateSubmitting || !delegatePrompt.trim()}
              >
                {delegateSubmitting ? '正在开启…' : '开启 DSH 研究会话'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
