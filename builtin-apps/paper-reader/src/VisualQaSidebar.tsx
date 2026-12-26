/**
 * Unified Visual Q&A & Global Bookshelf AI Panel (`VisualQaSidebar.tsx`, v2.4)
 *
 * Powers BOTH:
 *   1. `mode="paper"` (Reader Workspace right sidebar):
 *      - Lightweight `preset: 'standard'` by default (fast, zero heavy PTC Python sandbox
 *        overhead while still exposing `delegate_to_dsh` and `paper_reader_*` tools!).
 *      - Turn-1-only / Delta page context injection (`sessionInitializedRef` + `lastInjectedPageRef`)
 *        with explicit anti-bloat & opt-in GenUI rules.
 *      - Instant targeted `'explain'` action from floating selection popover.
 *      - DSH Serious Research / Reproduction delegation drawer & jump cards.
 *   2. `mode="global"` (Collapsible Bookshelf right AI panel):
 *      - `scopeKey: 'library:global'`, `preset: 'ptc'` for Hugging Face / arXiv discovery,
 *        multi-paper comparison, and automated `paper_reader_add_paper` library ingest.
 *      - Live bookshelf sync whenever `paper_reader_add_paper` completes during streaming.
 *
 * Both modes share:
 *   - Unified `AgentOutputView` + `@changfenhuang/dsh-genui/embed` + KaTeX
 *   - Persisted `ModelSelectorPopover` (`dsh-paper-reader.model.v1`)
 *   - Steer (`Enter`) & Queue (`⌘Enter`) while running + `queuedCount`
 *   - `#` / `@` / `/` triggers + Selection Quote-to-Chat (`onAddContextChip`) + draggable paper drops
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
  type ChatComposerSendMode,
  type ChatMessage,
  type ChatToolTrace,
  type CitationTarget,
  type ContextChipItem,
  type ContextInjectionItem,
  type DuiModelSelection,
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
import {
  PAPER_DRAG_MIME,
  buildPaperComposerTriggers,
  type PaperSlashActionId,
} from './composer-triggers.ts'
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
import type { DshAgentSessionSummary, DshDelegatedSession } from './env.d.ts'
import { getPaperAbsoluteDir, loadLibraryIndex } from './library.ts'
import {
  GLOBAL_LIBRARY_SCOPE_KEY,
  buildGlobalBookshelfPrompt,
  buildPaperChipAttachment,
  buildPaperQaPrompt,
  expandPaperSlashCommand,
  selectSessionPreset,
} from './qa-prompt.ts'
import type { PaperDragPayload, PaperRecord, QaContextAttachment } from './types.ts'

export interface PendingQaAction {
  id: number
  kind: 'explain' | 'prompt'
  attachment?: QaContextAttachment
  prompt?: string
  attachments?: QaContextAttachment[]
}

export interface VisualQaSidebarProps {
  mode?: 'paper' | 'global'
  paper?: PaperRecord | null
  papers: PaperRecord[]
  currentPage?: number
  attachments: QaContextAttachment[]
  selectedModel: DuiModelSelection | null
  onModelChange: (next: DuiModelSelection) => void | Promise<void>
  onAddAttachment: (att: QaContextAttachment) => void
  onRemoveAttachment: (id: string) => void
  onClearAttachments: () => void
  getPageText?: (page: number) => Promise<string>
  getOutlineContext?: () => Promise<string>
  onJumpToPage?: (page: number) => void
  onOpenPaperByRef?: (ref: { paperId?: string; arxivId?: string; title?: string }) => void
  onImportLocalPdf?: () => void
  onLibraryMayHaveChanged?: () => void
  onCollapsePanel?: () => void
  focusTrigger?: number
  pendingAction?: PendingQaAction | null
  onActionConsumed?: (id: number) => void
  onToast?: (msg: string, tone?: 'info' | 'success' | 'error') => void
}

const PAPER_HISTORY_FILTERS: readonly HistoryScopeFilterOption[] = [
  { id: 'current', label: '当前论文' },
  { id: 'all', label: '全部对话' },
]

const GLOBAL_HISTORY_FILTERS: readonly HistoryScopeFilterOption[] = [
  { id: 'current', label: '书架助手' },
  { id: 'all', label: '全部对话' },
]

function configureGenuiAssetBaseSync(): void {
  if (typeof window === 'undefined') return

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
      // fall through
    }
  }

  const pathMatch = /^(\/v1\/apps\/[^/]+\/t\/[^/]+)\//.exec(window.location.pathname || '')
  if (pathMatch && window.location.origin && window.location.origin !== 'null') {
    try {
      const base = `${window.location.origin.replace(/\/+$/, '')}${pathMatch[1]}/sdk/genui-assets/`
      setGenuiAssetBase(base)
      return
    } catch {
      // fall through
    }
  }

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
      // keep default
    }
  })()
}

configureGenuiAssetBaseSync()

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
  if (itemScopeKey === GLOBAL_LIBRARY_SCOPE_KEY) return '书架助手'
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
        running: Boolean(item.running),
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
    'source',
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

function isAddPaperToolName(name: string | undefined): boolean {
  const clean = String(name || '').toLowerCase()
  return clean === 'paper_reader_add_paper' || clean.endsWith('add_paper') || clean === 'addpaper'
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
  mode = 'paper',
  paper = null,
  papers,
  currentPage = 1,
  attachments,
  selectedModel,
  onModelChange,
  onAddAttachment,
  onRemoveAttachment,
  onClearAttachments,
  getPageText,
  getOutlineContext,
  onJumpToPage,
  onOpenPaperByRef,
  onImportLocalPdf,
  onLibraryMayHaveChanged,
  onCollapsePanel,
  focusTrigger = 0,
  pendingAction = null,
  onActionConsumed,
  onToast,
}: VisualQaSidebarProps) {
  const isGlobal = mode === 'global' || !paper
  const scopeKey = isGlobal ? GLOBAL_LIBRARY_SCOPE_KEY : `paper:${paper.id}`

  const [historyScope, setHistoryScope] = useState<'current' | 'all'>('current')
  const [paperTitleMap, setPaperTitleMap] = useState<Record<string, string>>(() => {
    const map: Record<string, string> = {}
    for (const p of papers) {
      map[`paper:${p.id}`] = p.zhTitle || p.title
    }
    if (paper) map[`paper:${paper.id}`] = paper.zhTitle || paper.title
    return map
  })
  const [sessions, setSessions] = useState<HistorySessionItem[]>([])
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [sessionTimeline, setSessionTimeline] = useState<unknown>(null)
  const [isRunning, setIsRunning] = useState(false)
  const [queuedCount, setQueuedCount] = useState(0)
  const [elapsedSec, setElapsedSec] = useState(0)
  const [liveActivity, setLiveActivity] = useState<LiveActivityState | null>(null)
  const [lastError, setLastError] = useState<string | null>(null)
  const [inputValue, setInputValue] = useState('')
  const [dragOverPaper, setDragOverPaper] = useState(false)

  // DSH Serious Research / Reproduction Delegation state (paper mode)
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

  const shellRef = useRef<HTMLDivElement | null>(null)
  const unsubRef = useRef<(() => void) | null>(null)
  const activeSessionRef = useRef<string | null>(null)
  const historyScopeRef = useRef<'current' | 'all'>('current')
  const paperTitleMapRef = useRef<Record<string, string>>(paperTitleMap)
  const paperRef = useRef<PaperRecord | null>(paper)
  const papersRef = useRef<PaperRecord[]>(papers)
  const selectedModelRef = useRef<DuiModelSelection | null>(selectedModel)
  const isRunningRef = useRef<boolean>(isRunning)
  const lastConsumedActionIdRef = useRef<number>(0)

  // Delta / Turn-1-only tracking per sessionId (KV-cache friendly!)
  const sessionInitializedRef = useRef<Set<string>>(new Set())
  const lastInjectedPageRef = useRef<Map<string, number>>(new Map())
  const lastLibrarySigRef = useRef<Map<string, string>>(new Map())

  paperRef.current = paper
  papersRef.current = papers
  activeSessionRef.current = activeSessionId
  historyScopeRef.current = historyScope
  paperTitleMapRef.current = paperTitleMap
  selectedModelRef.current = selectedModel
  isRunningRef.current = isRunning

  // Keep paperTitleMap synced with `papers` prop & disk library
  useEffect(() => {
    const nextMap: Record<string, string> = {}
    for (const rec of papers) {
      if (rec?.id) nextMap[`paper:${rec.id}`] = rec.zhTitle || rec.title || rec.id
    }
    if (paper) {
      nextMap[`paper:${paper.id}`] = paper.zhTitle || paper.title
    }
    paperTitleMapRef.current = nextMap
    setPaperTitleMap(nextMap)
    setSessions((prev) =>
      prev.map((s) => ({
        ...s,
        scopeLabel: resolveSessionScopeLabel(s.scopeKey, scopeKey, nextMap),
      })),
    )
  }, [paper, papers, scopeKey])

  // Also hydrate title map from disk once on mount in case papers prop is still loading
  useEffect(() => {
    let canceled = false
    void loadLibraryIndex()
      .then((records) => {
        if (canceled || !Array.isArray(records)) return
        const nextMap: Record<string, string> = { ...paperTitleMapRef.current }
        for (const rec of records) {
          if (rec?.id) nextMap[`paper:${rec.id}`] = rec.zhTitle || rec.title || rec.id
        }
        paperTitleMapRef.current = nextMap
        setPaperTitleMap(nextMap)
      })
      .catch(() => {})
    return () => {
      canceled = true
    }
  }, [])

  // Focus composer textarea when `添加到对话` fires from floating selection popover
  useEffect(() => {
    if (!focusTrigger) return
    const timer = window.setTimeout(() => {
      const textarea = shellRef.current?.querySelector<HTMLTextAreaElement>('textarea')
      textarea?.focus()
    }, 40)
    return () => window.clearTimeout(timer)
  }, [focusTrigger])

  const refreshSessions = useCallback(
    async (
      selectId?: string | null,
      scopeOverride?: 'current' | 'all',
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
        const normalized = normalizeAgentSessionMessages(
          res.messages as unknown as ReadonlyArray<Record<string, unknown>>,
        )
        setMessages(normalized)
        if (normalized.length > 0) {
          sessionInitializedRef.current.add(sessionId)
        }
      }
      setSessionTimeline(res?.timeline ?? null)
    } catch (err) {
      console.warn('[paper-reader/qa] loadSessionMessages failed:', err)
    }
  }, [])

  const refreshDelegatedSessions = useCallback(async () => {
    if (isGlobal) return
    const dsh = window.DSHApp?.dsh
    if (!dsh?.listDelegatedSessions) return
    try {
      const res = await dsh.listDelegatedSessions()
      if (res && Array.isArray(res.sessions)) {
        setPersistedDelegations(res.sessions)
      }
    } catch {
      // non-fatal outside Bridge
    }
  }, [isGlobal])

  useEffect(() => {
    let canceled = false
    setHistoryScope('current')
    historyScopeRef.current = 'current'
    setMessages([])
    setSessionTimeline(null)
    setActiveSessionId(null)
    setLastError(null)
    setIsRunning(false)
    setQueuedCount(0)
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
      const list = await refreshSessions(null, 'current')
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
  }, [scopeKey, refreshSessions, loadSessionMessages, refreshDelegatedSessions])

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
      const next: 'current' | 'all' = nextScopeId === 'all' ? 'all' : 'current'
      setHistoryScope(next)
      historyScopeRef.current = next
      void refreshSessions(activeSessionRef.current, next)
    },
    [refreshSessions],
  )

  const handleSelectSession = useCallback(
    async (sessionId: string) => {
      if (isRunningRef.current) {
        onToast?.('请先等待或停止当前回答', 'info')
        return
      }
      setActiveSessionId(sessionId)
      setLastError(null)
      setSessionTimeline(null)
      setSessions((prev) => prev.map((s) => ({ ...s, active: s.id === sessionId })))
      await loadSessionMessages(sessionId)
    },
    [loadSessionMessages, onToast],
  )

  const handleNewSession = useCallback(() => {
    if (isRunningRef.current) return
    setActiveSessionId(null)
    setMessages([])
    setSessionTimeline(null)
    setLastError(null)
    setQueuedCount(0)
    setSessions((prev) => prev.map((s) => ({ ...s, active: false })))
  }, [])

  const handleDeleteSession = useCallback(
    async (sessionId: string) => {
      const agent = window.DSHApp?.agent
      if (!agent?.deleteSession) return
      try {
        await agent.deleteSession(sessionId)
        sessionInitializedRef.current.delete(sessionId)
        lastInjectedPageRef.current.delete(sessionId)
        lastLibrarySigRef.current.delete(sessionId)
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

  const handleModelSelectionChange = useCallback(
    async (next: DuiModelSelection) => {
      await onModelChange(next)
      const sid = activeSessionRef.current
      if (sid && window.DSHApp?.agent?.selectModel) {
        await window.DSHApp.agent.selectModel(sid, next).catch(() => {})
      }
    },
    [onModelChange],
  )

  const openDelegateDrawerWithDraft = useCallback(
    async (draftQuestion?: string) => {
      const p = paperRef.current
      if (!p) {
        onToast?.('请先打开一篇论文再使用 DSH 深度研究委派', 'info')
        return
      }
      const paperAbsDir = await getPaperAbsoluteDir(p.id)
      const pdfPath = paperAbsDir ? `${paperAbsDir}/paper.pdf` : undefined
      setDelegateTitle(buildDefaultDelegationTitle(p))
      setDelegateCwd((prev) => prev || loadLastDelegationCwd())
      setDelegatePrompt(
        buildDefaultDelegationPrompt(p, {
          pdfPath,
          currentPage,
          attachments,
          draftQuestion: draftQuestion ?? inputValue,
        }),
      )
      setDelegateError(null)
      setDelegateOpen(true)
    },
    [attachments, currentPage, inputValue, onToast],
  )

  const handleToggleDelegateDrawer = useCallback(async () => {
    if (delegateOpen) {
      setDelegateOpen(false)
      setDelegateError(null)
      return
    }
    await openDelegateDrawerWithDraft()
  }, [delegateOpen, openDelegateDrawerWithDraft])

  const sendQuestion = useCallback(
    async (
      rawText: string,
      opts?: {
        includeOutline?: boolean
        sendMode?: ChatComposerSendMode
        extraAttachments?: QaContextAttachment[]
        isQuickExplain?: boolean
        displayText?: string
      },
    ) => {
      const trimmedRaw = rawText.trim()
      if (!trimmedRaw) return

      const expanded = opts?.isQuickExplain
        ? { text: trimmedRaw, displayLabel: opts.displayText }
        : expandPaperSlashCommand(trimmedRaw, {
            mode: isGlobal ? 'global' : 'paper',
            currentPage,
          })

      if (expanded.importPdf) {
        onImportLocalPdf?.()
        return
      }
      if (expanded.openDelegate) {
        await openDelegateDrawerWithDraft(expanded.text)
        return
      }

      const question = expanded.text.trim()
      if (!question) return
      const userVisibleText = (opts?.displayText || expanded.displayLabel || trimmedRaw).trim()

      const agent = window.DSHApp?.agent
      if (!agent) {
        setLastError('DSH Agent 服务未就绪，请确认 DSH 本体正在运行。')
        return
      }

      // Merge current attachments + any one-shot attachments (e.g. from floating `解析` or Hero Omnibox)
      const mergedAttachments: QaContextAttachment[] = []
      const seenAtt = new Set<string>()
      for (const att of [...attachments, ...(opts?.extraAttachments || [])]) {
        if (!att || seenAtt.has(att.id)) continue
        seenAtt.add(att.id)
        mergedAttachments.push(att)
      }

      // Resolve @当前页 / @全文导读 virtual chips cleanly
      let includeOutline = Boolean(opts?.includeOutline || expanded.includeOutline)
      let forcePageRefresh = false
      const resolvedAttachments: QaContextAttachment[] = []
      for (const att of mergedAttachments) {
        if (att.id === 'ref:outline') {
          includeOutline = true
        } else if (att.id.startsWith('ref:current-page:')) {
          forcePageRefresh = true
        } else {
          resolvedAttachments.push(att)
        }
      }

      // Handle Steer / Queue while a turn is already running!
      const sendMode = opts?.sendMode || 'send'
      if (isRunningRef.current) {
        const runningSid = activeSessionRef.current
        if (!runningSid) return
        const modeToUse: 'steer' | 'queue' = sendMode === 'queue' ? 'queue' : 'steer'
        onClearAttachments()
        try {
          const p = paperRef.current
          let deltaPrompt = question
          if (!isGlobal && p) {
            const targetPage = resolvedAttachments[0]?.page || currentPage
            const pageText =
              forcePageRefresh && getPageText ? await getPageText(targetPage) : ''
            deltaPrompt = buildPaperQaPrompt({
              paper: p,
              currentPage: targetPage,
              isFirstTurn: false,
              lastInjectedPage: forcePageRefresh ? null : (lastInjectedPageRef.current.get(runningSid) ?? null),
              question,
              pageText,
              attachments: resolvedAttachments,
              isQuickExplain: opts?.isQuickExplain,
            }).prompt
          } else {
            deltaPrompt = buildGlobalBookshelfPrompt({
              papers: papersRef.current,
              isFirstTurn: false,
              question,
              attachments: resolvedAttachments,
            })
          }

          if (modeToUse === 'steer') {
            if (agent.steer) {
              await agent.steer(runningSid, deltaPrompt)
            } else {
              await agent.prompt(runningSid, { text: deltaPrompt, mode: 'steer' })
            }
            setMessages((prev) => [
              ...prev,
              {
                id: `u-steer-${Date.now().toString(36)}`,
                role: 'user',
                text: userVisibleText,
                createdAt: new Date().toISOString(),
              },
            ])
            onToast?.('已插话引导当前回答', 'info')
          } else {
            if (agent.queue) {
              await agent.queue(runningSid, deltaPrompt)
            } else {
              await agent.prompt(runningSid, { text: deltaPrompt, mode: 'queue' })
            }
            setQueuedCount((c) => c + 1)
            onToast?.('已加入下一轮排队', 'info')
          }
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err)
          onToast?.(`${modeToUse === 'steer' ? '插话' : '排队'}失败：${msg}`, 'error')
        }
        return
      }

      const targetPage =
        resolvedAttachments.find((a) => a.page && a.page > 0)?.page ?? currentPage
      onClearAttachments()
      setLastError(null)
      setIsRunning(true)
      setQueuedCount(0)
      setLiveActivity({
        phase: 'thinking',
        detail: isGlobal ? '正在分析书架与论文需求…' : '正在快速分析…',
      })

      const tempUserMsg: ChatMessage = {
        id: `u-${Date.now().toString(36)}`,
        role: 'user',
        text: userVisibleText,
        createdAt: new Date().toISOString(),
      }
      const streamAssistantId = `a-${Date.now().toString(36)}`
      const isNewSession = !activeSessionRef.current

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
        const cleanTitle = formatSessionTitle(
          userVisibleText,
          isGlobal ? '书架论文助手' : '论文问答',
        )
        const preset = selectSessionPreset(isGlobal ? 'global' : 'paper', trimmedRaw)

        if (!sid) {
          const created = await agent.createSession({
            preset,
            scopeKey,
            hidden: true,
            role: 'primary',
            title: cleanTitle,
            ...(selectedModelRef.current ? { model: selectedModelRef.current } : {}),
          })
          sid = String(created.sessionId || created.id || '')
          if (!sid) throw new Error('未能创建问答会话')
          activeSessionRef.current = sid
          setActiveSessionId(sid)
          void refreshSessions(sid)
        }

        const isFirstTurn = !sessionInitializedRef.current.has(sid)
        let fullPrompt: string

        if (!isGlobal && paperRef.current) {
          const prevPage = forcePageRefresh
            ? null
            : (lastInjectedPageRef.current.get(sid) ?? null)
          const needPageText =
            !includeOutline &&
            (!opts?.isQuickExplain || (isFirstTurn && resolvedAttachments.length === 0)) &&
            (isFirstTurn || prevPage !== targetPage)

          const pageText = needPageText && getPageText ? await getPageText(targetPage) : ''
          const outlineText =
            includeOutline && getOutlineContext ? await getOutlineContext() : ''

          const built = buildPaperQaPrompt({
            paper: paperRef.current,
            currentPage: targetPage,
            isFirstTurn,
            lastInjectedPage: prevPage,
            question,
            pageText,
            outlineText,
            attachments: resolvedAttachments,
            isQuickExplain: opts?.isQuickExplain,
          })
          fullPrompt = built.prompt
          sessionInitializedRef.current.add(sid)
          if (built.injectedPage !== null) {
            lastInjectedPageRef.current.set(sid, built.injectedPage)
          }
        } else {
          const curPapers = papersRef.current
          const sig = `${curPapers.length}:${curPapers.slice(0, 16).map((p) => p.id).join(',')}`
          const prevSig = lastLibrarySigRef.current.get(sid)
          fullPrompt = buildGlobalBookshelfPrompt({
            papers: curPapers,
            isFirstTurn,
            question,
            attachments: resolvedAttachments,
            librarySignatureChanged: Boolean(prevSig && prevSig !== sig),
          })
          sessionInitializedRef.current.add(sid)
          lastLibrarySigRef.current.set(sid, sig)
        }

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
                summary || liveToolDetail(toolName, rawArgs) || deriveLiveToolSummary(rawArgs),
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
            if (trace.id && existing.id !== trace.id) liveToolsById.set(trace.id, existing)
            if (trace.name) existing.name = trace.name
            if (enriched.summary) existing.summary = enriched.summary
            if (enriched.code && (!existing.code || enriched.code.length > existing.code.length)) {
              existing.code = enriched.code
            }
            if (
              enriched.input &&
              (!existing.input || enriched.input.length > existing.input.length)
            ) {
              existing.input = enriched.input
            }
            if (trace.status) existing.status = trace.status
            if (trace.output) existing.output = trace.output
            if (trace.subCalls && trace.subCalls.length > 0) {
              existing.subCalls = mergeLiveSubCalls(existing.subCalls, trace.subCalls)
            }
            if (typeof trace.durationMs === 'number' && Number.isFinite(trace.durationMs)) {
              existing.durationMs = trace.durationMs
            } else if (
              trace.status &&
              trace.status !== 'running' &&
              existing.durationMs === undefined
            ) {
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
              if (streamedBuffer.trim()) streamedBuffer = ''
            }
          }

          if (trace.status === 'done' && isAddPaperToolName(toolName)) {
            onLibraryMayHaveChanged?.()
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
            if (
              subInput &&
              (!subEntry.subCall.input || subInput.length > subEntry.subCall.input.length)
            ) {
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
            if (!isError && isAddPaperToolName(subName)) {
              onLibraryMayHaveChanged?.()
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
          if (!isError && isAddPaperToolName(target.name)) {
            onLibraryMayHaveChanged?.()
          }
          if (!liveTools.some((t) => t.status === 'running')) {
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
                changed = false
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
            } else if (type === 'tool/ptc-dispatch-start' || type === 'tool/ptc-dispatch') {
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
            ...(isNewSession ? { title: cleanTitle } : {}),
            preview: formatCleanPreview(finalReply || userVisibleText),
          })
        }

        await loadSessionMessages(sid)
        void refreshDelegatedSessions()
        onLibraryMayHaveChanged?.()

        if (!finalReply) {
          setMessages((prev) => {
            const last = prev[prev.length - 1]
            if (last && last.role === 'assistant' && !last.text) {
              return prev.map((m, i) =>
                i === prev.length - 1
                  ? { ...m, text: '未能获取到回答内容，请重试。', streaming: false }
                  : m,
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
        setQueuedCount(0)
        setLiveActivity(null)
      }
    },
    [
      attachments,
      currentPage,
      getOutlineContext,
      getPageText,
      isGlobal,
      loadSessionMessages,
      onClearAttachments,
      onImportLocalPdf,
      onLibraryMayHaveChanged,
      onToast,
      openDelegateDrawerWithDraft,
      refreshDelegatedSessions,
      refreshSessions,
      scopeKey,
    ],
  )

  // Process one-shot quick actions (`解析` from floating popover or Hero Omnibox submission)
  useEffect(() => {
    if (!pendingAction || pendingAction.id === lastConsumedActionIdRef.current) return
    lastConsumedActionIdRef.current = pendingAction.id
    onActionConsumed?.(pendingAction.id)

    if (pendingAction.kind === 'explain' && pendingAction.attachment) {
      const att = pendingAction.attachment
      void sendQuestion(`请解析我选中的内容：${att.label}`, {
        extraAttachments: [att],
        isQuickExplain: true,
        displayText: `解析：${att.label}`,
      })
    } else if (pendingAction.kind === 'prompt' && pendingAction.prompt) {
      void sendQuestion(pendingAction.prompt, {
        extraAttachments: pendingAction.attachments,
        sendMode: isRunningRef.current ? 'queue' : 'send',
      })
    }
  }, [onActionConsumed, pendingAction, sendQuestion])

  // Extract `delegate_to_dsh` tool results in paper mode
  const inStreamDelegations = useMemo(
    () => (paper ? extractDelegatedSessionsFromMessages(messages, paper.id) : []),
    [messages, paper],
  )

  useEffect(() => {
    if (!paper) return
    for (const item of inStreamDelegations) {
      rememberDelegatedSessionPaper(item.sessionId, paper.id)
    }
  }, [inStreamDelegations, paper])

  const allDelegatedCards = useMemo(
    () =>
      paper
        ? mergeDelegatedSessions(persistedDelegations, inStreamDelegations, manualDelegations, paper.id)
        : [],
    [persistedDelegations, inStreamDelegations, manualDelegations, paper],
  )

  const inStreamIds = useMemo(
    () => new Set(inStreamDelegations.map((d) => d.sessionId)),
    [inStreamDelegations],
  )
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
      if (delegateSubmitting || !paperRef.current) return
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
    setQueuedCount(0)
    setLiveActivity(null)
  }, [])

  const handleRunGuide = useCallback(() => {
    void sendQuestion('/导读', { includeOutline: true })
  }, [sendQuestion])

  const handleSlashAction = useCallback(
    (actionId: PaperSlashActionId): boolean => {
      if (actionId === 'import-pdf') {
        onImportLocalPdf?.()
        return true
      }
      if (actionId === 'open-delegate') {
        void openDelegateDrawerWithDraft()
        return true
      }
      return false
    },
    [onImportLocalPdf, openDelegateDrawerWithDraft],
  )

  const triggers = useMemo(
    () =>
      buildPaperComposerTriggers({
        papers,
        context: isGlobal ? 'bookshelf' : 'reader',
        activePaper: paper,
        currentPage,
        attachContextChips: true,
        onSlashAction: handleSlashAction,
      }),
    [currentPage, handleSlashAction, isGlobal, paper, papers],
  )

  const handleAddContextChip = useCallback(
    (chip: ContextChipItem) => {
      if (chip.id.startsWith('paper:')) {
        const pid = chip.id.slice('paper:'.length)
        const found = papersRef.current.find((p) => p.id === pid)
        if (found) {
          onAddAttachment(buildPaperChipAttachment(found))
          return
        }
      }
      onAddAttachment({
        id: chip.id || `quote-${Date.now().toString(36)}`,
        kind: chip.id.startsWith('paper:') ? 'paper' : 'quote',
        page: isGlobal ? 0 : currentPage,
        label: chip.label,
        text: chip.preview || chip.label,
        imageUrl: chip.imageUrl,
        meta: chip.meta,
      })
    },
    [currentPage, isGlobal, onAddAttachment],
  )

  const contextChips: ContextChipItem[] = useMemo(
    () =>
      attachments.map((att) => ({
        id: att.id,
        kind: att.imageUrl ? 'region' : att.kind === 'paper' ? 'note' : 'text',
        label: att.label,
        preview: att.text ? att.text.slice(0, 120) : undefined,
        imageUrl: att.imageUrl,
        meta: att.meta || (att.page > 0 ? `p.${att.page}` : undefined),
      })),
    [attachments],
  )

  const quickPrompts: QuickPromptItem[] = useMemo(() => {
    if (isGlobal) {
      return [
        {
          id: 'hf-daily',
          label: '今日 HF 热门论文',
          prompt: '/hf',
        },
        {
          id: 'find-agent-papers',
          label: '找最新 Agent 论文并入库',
          prompt: '帮我从 huggingface.co/papers 和 arXiv 找 3 篇最新的 Agent / Reasoning 高质量论文并添加到书架，给出简洁中文亮点汇总。',
        },
        {
          id: 'compare-library',
          label: '梳理并对比书架论文',
          prompt: '/对比 请按研究方向梳理当前书架中的论文脉络，横向对比核心方法与关键创新。',
        },
      ]
    }
    const hasBox = attachments.some((a) => a.kind === 'semantic-box' || a.kind === 'region')
    if (hasBox) {
      return [
        {
          id: 'explain-box-detail',
          label: '深度讲解选中内容',
          prompt: '请深度拆解我选中的论文内容（公式推导、实验数据或核心论点），并给出直觉理解。',
        },
        {
          id: 'translate-box-fine',
          label: '学术精译与术语解析',
          prompt: '请对我选中的内容做高质量学术精译，并逐条解释其中的专业术语与符号含义。',
        },
      ]
    }
    return [
      {
        id: 'arch-diagram',
        label: '生成方法架构 GenUI 图解',
        prompt: '/架构图',
      },
      {
        id: 'key-formulas',
        label: '拆解核心公式与推导',
        prompt: '/公式',
      },
      {
        id: 'explain-page',
        label: `梳理第 ${currentPage} 页核心论点`,
        prompt: `请简洁清晰地梳理第 ${currentPage} 页的核心内容、关键概念与逻辑脉络，标注 [p.${currentPage}] 引用。`,
      },
    ]
  }, [attachments, currentPage, isGlobal])

  const handleCitationClick = useCallback(
    (citation: CitationTarget) => {
      if (citation.kind === 'page' && citation.page && citation.page > 0) {
        onJumpToPage?.(citation.page)
      } else if (citation.kind === 'note' && citation.noteRef) {
        onOpenPaperByRef?.({ title: citation.noteRef })
      }
    },
    [onJumpToPage, onOpenPaperByRef],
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
            stateKey={`pr-${paper?.id || 'global'}-${activeSessionId || 'draft'}-${index}`}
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
    [activeSessionId, paper?.id],
  )

  const activeSession = sessions.find((s) => s.id === activeSessionId)

  const inStreamDelegationNode =
    !isGlobal && inStreamDelegations.length > 0 ? (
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
    <div
      ref={shellRef}
      className={`pr-qa-shell${dragOverPaper ? ' is-drag-over' : ''}`}
      onDragOver={(e) => {
        if (e.dataTransfer.types.includes(PAPER_DRAG_MIME)) {
          e.preventDefault()
          e.dataTransfer.dropEffect = 'copy'
          if (!dragOverPaper) setDragOverPaper(true)
        }
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setDragOverPaper(false)
        }
      }}
      onDrop={(e) => {
        const raw = e.dataTransfer.getData(PAPER_DRAG_MIME)
        setDragOverPaper(false)
        if (!raw) return
        e.preventDefault()
        e.stopPropagation()
        try {
          const parsed = JSON.parse(raw) as PaperDragPayload
          const found = parsed?.id ? papersRef.current.find((p) => p.id === parsed.id) : null
          if (found) {
            onAddAttachment(buildPaperChipAttachment(found))
            onToast?.(`已附加论文「${found.zhTitle || found.title}」到对话`, 'info')
          }
        } catch {
          // ignore invalid drag data
        }
      }}
    >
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
        threadTitle={activeSession?.title || (isGlobal ? '书架 AI 助手' : '论文问答')}
        scopeLabel={isGlobal ? `${papers.length} 篇书架` : `p.${currentPage}`}
        sessions={sessions}
        activeSessionId={activeSessionId || undefined}
        historyScopeFilters={[...(isGlobal ? GLOBAL_HISTORY_FILTERS : PAPER_HISTORY_FILTERS)]}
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
            {!isGlobal && (
              <button
                type="button"
                className="pr-ghost-btn pr-guide-btn"
                disabled={isRunning}
                onClick={handleRunGuide}
                title="一键生成论文结构化导读"
              >
                导读
              </button>
            )}
            {onCollapsePanel && (
              <button
                type="button"
                className="pr-icon-btn pr-icon-sm"
                onClick={onCollapsePanel}
                title="收起右侧 AI 助手"
                aria-label="收起右侧 AI 助手"
              >
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 3.5L10.5 8 6 12.5" />
                </svg>
              </button>
            )}
          </div>
        }
        messages={messages}
        approvalNode={inStreamDelegationNode}
        emptyTitle={isGlobal ? '书架智能科研助手' : '快速论文问答'}
        emptyDescription={
          isGlobal
            ? '输入 /hf 浏览 Hugging Face 每日热门论文、/找论文 联网检索并自动入库，或拖入 / @ 引用书架论文做横向对比。'
            : '框选或划词点击「添加到对话」或「解析」即可快速精读；输入 # / @ / 触发快捷命令与跨论文引用。'
        }
        quickPrompts={quickPrompts}
        renderMath={renderKatexReact}
        renderVisualBlock={renderVisualBlock}
        onCitationClick={handleCitationClick}
        isRunning={isRunning}
        queuedCount={queuedCount}
        supportSteerQueue={true}
        elapsedSec={elapsedSec}
        liveActivity={liveActivity}
        lastError={lastError}
        contextChips={contextChips}
        onRemoveContextChip={onRemoveAttachment}
        onAddContextChip={handleAddContextChip}
        triggers={triggers}
        showComposer
        inputValue={inputValue}
        onInputChange={setInputValue}
        onSend={(text, sendMode) => {
          setInputValue('')
          return sendQuestion(text, { sendMode })
        }}
        onStop={handleStop}
        sending={false}
        placeholder={
          isGlobal
            ? '找论文、/hf 每日榜单、@ 引用对比…（输入 # @ / 触发补全）'
            : '提问概念、公式或实验…（输入 # @ / 触发补全，运行中可插话或排队）'
        }
        showVoice={false}
        showModelSelector
        model={selectedModel}
        onModelChange={handleModelSelectionChange}
        composerLeading={
          !isGlobal ? (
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
          ) : undefined
        }
      />

      {!isGlobal && stripDelegatedCards.length > 0 && !delegateOpen && (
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

      {!isGlobal && delegateOpen && (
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

      {dragOverPaper && (
        <div className="pr-panel-drop-hint" aria-hidden="true">
          松开即可将论文作为 AI 对话上下文
        </div>
      )}
    </div>
  )
}
