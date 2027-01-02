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
  CodeIcon,
  FileTextIcon,
  QuietSpinner,
  SearchIcon,
  UiBadge,
  UiButton,
  UiRecommendationCard,
  UiRecommendationGrid,
  createBridgeStreamTracker,
  formatSessionTitle,
  normalizeAgentSessionMessages,
  stripSystemReminders,
  type ChatComposerSendMode,
  type ChatMessage,
  type CitationTarget,
  type ContextChipItem,
  type DuiModelSelection,
  type HistoryScopeFilterOption,
  type HistorySessionItem,
  type LiveActivityState,
  type QuickPromptItem,
  type UiRecommendationTone,
  type VisualBlockPayload,
} from 'dsh-app-center-ui'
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
  extractDelegatedSessionsFromMessages,
  formatCompactPath,
  mergeDelegatedSessions,
  rememberDelegatedSessionPaper,
  type PaperDelegationCardItem,
} from './delegation.ts'
import type { DshAgentSessionSummary, DshDelegatedSession } from './env.d.ts'
import { getCustomLibraryDir, getPaperAbsoluteDir, loadLibraryIndex } from './library.ts'
import {
  GLOBAL_LIBRARY_SCOPE_KEY,
  buildGlobalBookshelfPrompt,
  buildPaperChipAttachment,
  buildPaperQaPrompt,
  expandPaperSlashCommand,
  extractMentionedPages,
  selectSessionPreset,
} from './qa-prompt.ts'
import {
  generateInPaperRecommendations,
  type InPaperRecCategory,
  type InPaperRecIcon,
  type InPaperRecommendation,
} from './recommendations.ts'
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

function renderRecIcon(kind: InPaperRecIcon): React.ReactNode {
  switch (kind) {
    case 'code':
      return <CodeIcon size={14} />
    case 'layers':
      return (
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M8 2.2 2.2 5.3 8 8.4l5.8-3.1L8 2.2Z" />
          <path d="m2.2 8.2 5.8 3.1 5.8-3.1" />
          <path d="m2.2 11 5.8 3.1 5.8-3.1" />
        </svg>
      )
    case 'flask':
      return (
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 2.5h4" />
          <path d="M6.8 2.5v3.6L3.4 12a1.3 1.3 0 0 0 1.15 1.9h6.9A1.3 1.3 0 0 0 12.6 12L9.2 6.1V2.5" />
          <path d="M4.9 10h6.2" />
        </svg>
      )
    case 'alert':
      return (
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="8" cy="8" r="5.8" />
          <path d="M8 5.2v3.3" />
          <circle cx="8" cy="11" r="0.6" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'sigma':
      return (
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12.2 3.2H4.2l4.2 4.8-4.2 4.8h8" />
        </svg>
      )
    default:
      return (
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 12.2h4" />
          <path d="M6.6 14h2.8" />
          <path d="M8 2.2a4.3 4.3 0 0 0-2.6 7.7c.5.4.8 1 .8 1.6h3.6c0-.6.3-1.2.8-1.6A4.3 4.3 0 0 0 8 2.2Z" />
        </svg>
      )
  }
}

function toneForRecCategory(cat: InPaperRecCategory): UiRecommendationTone {
  switch (cat) {
    case '代码复现':
      return 'accent'
    case '实验拆解':
      return 'success'
    case '局限批判':
      return 'warning'
    default:
      return 'neutral'
  }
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
          <UiBadge tone="accent" size="sm">DSH 深度研究</UiBadge>
          {item.running && <UiBadge tone="success" size="sm" dot>进行中</UiBadge>}
        </div>
        <UiButton
          variant="primary"
          size="xs"
          loading={opening}
          className="dsh-delegation-open-btn pr-delegation-open-btn"
          onClick={() => onOpen(item.sessionId)}
        >
          {opening ? '正在跳转…' : '前往 DSH 查看 →'}
        </UiButton>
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

  useEffect(() => {
    const clearDrag = () => setDragOverPaper(false)
    window.addEventListener('dragend', clearDrag)
    window.addEventListener('blur', clearDrag)
    window.addEventListener('drop', clearDrag)
    return () => {
      window.removeEventListener('dragend', clearDrag)
      window.removeEventListener('blur', clearDrag)
      window.removeEventListener('drop', clearDrag)
    }
  }, [])

  // DSH Serious Research / Reproduction Delegation state (paper mode — 100% Agentic via `delegate_to_dsh`)
  const [persistedDelegations, setPersistedDelegations] = useState<DshDelegatedSession[]>([])
  const [openingDelegationId, setOpeningDelegationId] = useState<string | null>(null)
  const [delegationStripCollapsed, setDelegationStripCollapsed] = useState(false)

  // Real LLM API In-Paper Smart Recommendations (cached per paperId, refreshable with `换一批`)
  const [inPaperRecs, setInPaperRecs] = useState<InPaperRecommendation[]>([])
  const [loadingInPaperRecs, setLoadingInPaperRecs] = useState(false)
  const [refreshingInPaperRecs, setRefreshingInPaperRecs] = useState(false)
  const inPaperRecsAbortRef = useRef<AbortController | null>(null)
  const inPaperRecsRef = useRef<InPaperRecommendation[]>([])
  inPaperRecsRef.current = inPaperRecs

  const shellRef = useRef<HTMLDivElement | null>(null)
  const unsubRef = useRef<(() => void) | null>(null)
  const activeSessionRef = useRef<string | null>(null)
  const historyScopeRef = useRef<'current' | 'all'>('current')
  const paperTitleMapRef = useRef<Record<string, string>>(paperTitleMap)
  const paperRef = useRef<PaperRecord | null>(paper)
  const papersRef = useRef<PaperRecord[]>(papers)
  const selectedModelRef = useRef<DuiModelSelection | null>(selectedModel)
  const isRunningRef = useRef<boolean>(isRunning)
  const messagesLengthRef = useRef<number>(messages.length)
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
  messagesLengthRef.current = messages.length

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
    ): Promise<{ normalized: HistorySessionItem[]; raw: DshAgentSessionSummary[] }> => {
      const agent = window.DSHApp?.agent
      if (!agent?.listSessions) return { normalized: [], raw: [] }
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
        return { normalized, raw: rawList }
      } catch {
        return { normalized: [], raw: [] }
      }
    },
    [scopeKey],
  )

  const loadSessionMessages = useCallback(async (sessionId: string): Promise<number> => {
    const agent = window.DSHApp?.agent
    const fetcher = agent?.getSessionMessages ?? agent?.getMessages
    if (!fetcher) return 0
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
        setSessionTimeline(res?.timeline ?? null)
        return normalized.length
      }
      setSessionTimeline(res?.timeline ?? null)
      return 0
    } catch (err) {
      console.warn('[paper-reader/qa] loadSessionMessages failed:', err)
      return 0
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
    if (unsubRef.current) {
      unsubRef.current()
      unsubRef.current = null
    }

    void refreshDelegatedSessions()

    void (async () => {
      const { normalized: list, raw } = await refreshSessions(null, 'current')
      if (canceled) return
      if (list.length > 0) {
        // In single-paper reading mode, NEVER auto-resume a heavy legacy `ptc` session on open
        // (it stays accessible in the History popover if the user explicitly picks it).
        const latest = list[0]
        const latestRaw = raw.find((r) => String(r.sessionId || r.id || '') === latest.id)
        const latestPreset = String(latestRaw?.presetId || latestRaw?.agentPreset || '').toLowerCase()
        if (!isGlobal && latestPreset === 'ptc') {
          return
        }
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
      const messageCountBeforeSend = messagesLengthRef.current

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
          const defaultEffort = selectedModelRef.current?.reasoningEffort || (isGlobal ? undefined : 'low')
          const created = await agent.createSession({
            preset,
            scopeKey,
            hidden: true,
            role: 'primary',
            title: cleanTitle,
            ...(selectedModelRef.current ? { model: selectedModelRef.current } : {}),
            ...(defaultEffort ? { reasoningEffort: defaultEffort } : {}),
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
          const activePaperObj = paperRef.current
          const prevPage = forcePageRefresh
            ? null
            : (lastInjectedPageRef.current.get(sid) ?? null)
          const needPageText =
            !includeOutline &&
            (!opts?.isQuickExplain || (isFirstTurn && resolvedAttachments.length === 0)) &&
            (isFirstTurn || prevPage !== targetPage)
          const needFirstPageText =
            !includeOutline && !opts?.isQuickExplain && isFirstTurn && targetPage > 1
          const mentionedPages =
            !includeOutline && !opts?.isQuickExplain
              ? extractMentionedPages(question, activePaperObj.pageCount || 0, targetPage).filter(
                  (p) => !(needFirstPageText && p === 1),
                )
              : []

          const isReproRequest =
            /\/(?:复现|repro|交给\s*dsh|delegate)\b|复现|delegate_to_dsh|交给\s*dsh/i.test(
              `${trimmedRaw} ${question}`,
            )
          const [pageText, firstPageText, outlineText, paperAbsDir, ...mentionedTexts] = await Promise.all([
            needPageText && getPageText ? getPageText(targetPage) : Promise.resolve(''),
            needFirstPageText && getPageText ? getPageText(1) : Promise.resolve(''),
            includeOutline && getOutlineContext ? getOutlineContext() : Promise.resolve(''),
            isReproRequest ? getPaperAbsoluteDir(activePaperObj.id) : Promise.resolve(null),
            ...mentionedPages.map((p) => (getPageText ? getPageText(p) : Promise.resolve(''))),
          ])

          const extraPages = mentionedPages
            .map((p, idx) => ({ page: p, text: mentionedTexts[idx] || '' }))
            .filter((item) => item.text.trim().length > 0)

          const built = buildPaperQaPrompt({
            paper: activePaperObj,
            currentPage: targetPage,
            isFirstTurn,
            lastInjectedPage: prevPage,
            question,
            ...(paperAbsDir ? { pdfPath: `${paperAbsDir}/paper.pdf` } : {}),
            pageText,
            firstPageText,
            extraPages,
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
        const notifiedAddPaperIds = new Set<string>()
        const tracker = createBridgeStreamTracker({
          messageId: streamAssistantId,
          initialActivity: {
            phase: 'thinking',
            detail: isGlobal ? '正在分析书架与论文需求…' : '正在快速分析…',
          },
          onUpdate: (update) => {
            streamedBuffer = update.message.text || ''
            setMessages((prev) =>
              prev.map((m) => (m.id === streamAssistantId ? { ...m, ...update.message } : m)),
            )
            setLiveActivity(update.liveActivity)
            if (update.timeline !== undefined) {
              setSessionTimeline(update.timeline)
            }
            for (const tool of update.message.tools ?? []) {
              if (
                tool.status === 'done' &&
                isAddPaperToolName(tool.name) &&
                !notifiedAddPaperIds.has(tool.id)
              ) {
                notifiedAddPaperIds.add(tool.id)
                onLibraryMayHaveChanged?.()
              }
              for (const sc of tool.subCalls ?? []) {
                if (
                  sc.status === 'done' &&
                  isAddPaperToolName(sc.name) &&
                  !notifiedAddPaperIds.has(sc.id)
                ) {
                  notifiedAddPaperIds.add(sc.id)
                  onLibraryMayHaveChanged?.()
                }
              }
            }
          },
        })

        if (unsubRef.current) {
          unsubRef.current()
          unsubRef.current = null
        }
        if (agent.subscribe) {
          unsubRef.current = agent.subscribe(sid, (ev) => {
            tracker.handleEvent(ev)
          })
        }

        const res = await agent.askAndWait(sid, fullPrompt, { timeoutMs: 180000 })
        if (unsubRef.current) {
          unsubRef.current()
          unsubRef.current = null
        }

        const finalReply = (res?.replyText || streamedBuffer || '').trim()
        const isBlockedTurn = res?.reason === 'blocked'
        if (agent.updateSession && finalReply) {
          void agent.updateSession(sid, {
            ...(isNewSession ? { title: cleanTitle } : {}),
            preview: formatCleanPreview(finalReply || userVisibleText),
          })
        }

        const reloadedCount = await loadSessionMessages(sid)
        void refreshDelegatedSessions()
        onLibraryMayHaveChanged?.()

        const turnDropped = isBlockedTurn || (!finalReply && reloadedCount <= messageCountBeforeSend)
        if (turnDropped) {
          const errMsg = isBlockedTurn
            ? '当前会话本轮被系统中断（blocked），请重试或点击右上角「新建对话」。'
            : '未能获取到回答内容，请重试或点击右上角「新建对话」。'
          setLastError(errMsg)
          setMessages((prev) => [
            ...prev,
            tempUserMsg,
            {
              id: streamAssistantId,
              role: 'assistant',
              text: `请求未完成：${errMsg}`,
              streaming: false,
              error: errMsg,
              createdAt: new Date().toISOString(),
            },
          ])
          onToast?.(errMsg, 'error')
        } else if (!finalReply) {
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
        ? mergeDelegatedSessions(persistedDelegations, inStreamDelegations, [], paper.id)
        : [],
    [persistedDelegations, inStreamDelegations, paper],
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
      return false
    },
    [onImportLocalPdf],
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

  const resolvePaperImageUrl = useCallback(
    async (rawSrc: string): Promise<string | undefined> => {
      const trimmed = String(rawSrc || '').trim()
      if (!trimmed) return undefined
      if (/^(?:https?:\/\/|data:image\/|blob:|\/v1\/|\/|~\/|file:\/\/)/i.test(trimmed)) {
        return undefined
      }
      const normalized = trimmed.replace(/^\.\//, '')
      const customLib = getCustomLibraryDir()
      if (normalized.startsWith('library/') && customLib) {
        return `${customLib}/${normalized.slice('library/'.length)}`
      }
      const activeP = paperRef.current
      if (activeP && (normalized.startsWith('snips/') || !normalized.includes('/'))) {
        const paperDir = await getPaperAbsoluteDir(activeP.id)
        if (paperDir) {
          return normalized.startsWith('snips/')
            ? `${paperDir}/${normalized}`
            : `${paperDir}/snips/${normalized}`
        }
      }
      return undefined
    },
    [],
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

  // Load / refresh real LLM API In-Paper Smart Recommendations per paper
  const loadInPaperRecs = useCallback(
    async (forceRefresh = false) => {
      const p = paperRef.current
      if (isGlobal || !p) {
        setInPaperRecs([])
        setLoadingInPaperRecs(false)
        setRefreshingInPaperRecs(false)
        return
      }
      inPaperRecsAbortRef.current?.abort()
      const ctrl = new AbortController()
      inPaperRecsAbortRef.current = ctrl

      if (forceRefresh) setRefreshingInPaperRecs(true)
      else setLoadingInPaperRecs(true)

      try {
        const excerpt = getPageText ? await getPageText(currentPage).catch(() => '') : ''
        const res = await generateInPaperRecommendations({
          paper: p,
          currentPage,
          pageExcerpt: excerpt,
          forceRefresh,
          previousTitles: forceRefresh ? inPaperRecsRef.current.map((r) => r.title) : [],
          signal: ctrl.signal,
        })
        if (!ctrl.signal.aborted) {
          setInPaperRecs(res.items)
        }
      } catch {
        // non-fatal
      } finally {
        if (!ctrl.signal.aborted) {
          setLoadingInPaperRecs(false)
          setRefreshingInPaperRecs(false)
        }
      }
    },
    [currentPage, getPageText, isGlobal],
  )

  useEffect(() => {
    if (isGlobal || !paper?.id) {
      setInPaperRecs([])
      return
    }
    void loadInPaperRecs(false)
    return () => {
      inPaperRecsAbortRef.current?.abort()
    }
  }, [isGlobal, paper?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  const activeSession = sessions.find((s) => s.id === activeSessionId)

  const inPaperEmptyNode = useMemo(() => {
    if (isGlobal || !paper) return undefined
    const hasBox = attachments.some((a) => a.kind === 'semantic-box' || a.kind === 'region')
    return (
      <div className="pr-qa-welcome-recs">
        <div className="pr-qa-welcome-head">
          <div className="pr-qa-welcome-title-row">
            <span className="pr-qa-welcome-title">精读向导</span>
          </div>
          <p className="pr-qa-welcome-desc">
            {hasBox
              ? '已选中论文区域，可直接提问或点选下方推荐问题。'
              : '划词或框选可直接精读，输入 /复现 可委派 DSH 实现代码。'}
          </p>
        </div>

        <UiRecommendationGrid
          variant="list"
          title="推荐问题"
          icon={null}
          columns={1}
          compact
          loading={loadingInPaperRecs && inPaperRecs.length === 0}
          skeletonCount={4}
          refreshLabel="换一批"
          refreshing={refreshingInPaperRecs}
          onRefresh={() => void loadInPaperRecs(true)}
        >
          {inPaperRecs.map((rec) => (
            <UiRecommendationCard
              key={rec.id}
              title={rec.title}
              description={rec.description}
              category={rec.category}
              tone={toneForRecCategory(rec.category)}
              icon={renderRecIcon(rec.icon)}
              onClick={() => {
                void sendQuestion(rec.prompt, { displayText: rec.title })
              }}
            />
          ))}
        </UiRecommendationGrid>
      </div>
    )
  }, [
    attachments,
    inPaperRecs,
    isGlobal,
    loadInPaperRecs,
    loadingInPaperRecs,
    paper,
    refreshingInPaperRecs,
    sendQuestion,
  ])

  const globalEmptyNode = useMemo(() => {
    if (!isGlobal) return undefined
    const cards = [
      {
        id: 'hf-daily',
        category: '前沿榜单',
        tone: 'accent' as UiRecommendationTone,
        icon: (
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="8" cy="8" r="5.8" />
            <polygon points="10.4,5.6 9.1,9.1 5.6,10.4 6.9,6.9" />
          </svg>
        ),
        title: '今日 Hugging Face 热门论文',
        description: '获取每日高赞前沿论文与中文亮点摘要',
        prompt: '/hf',
      },
      {
        id: 'find-agent-papers',
        category: '自动入库',
        tone: 'success' as UiRecommendationTone,
        icon: <SearchIcon size={14} />,
        title: '发现最新 Agent / Reasoning 论文并入库',
        description: '联网检索高质量论文并一键下载添加至书架',
        prompt:
          '帮我从 huggingface.co/papers 和 arXiv 找 3 篇最新的 Agent / Reasoning 高质量论文并添加到书架，给出简洁中文亮点汇总。',
      },
      {
        id: 'compare-library',
        category: '横向对比',
        tone: 'neutral' as UiRecommendationTone,
        icon: <FileTextIcon size={14} />,
        title: '梳理并对比书架核心论文脉络',
        description: '按研究方向整理书架论文，对比架构与关键创新',
        prompt: '/对比 请按研究方向梳理当前书架中的论文脉络，横向对比核心方法与关键创新。',
      },
    ]
    return (
      <div className="pr-qa-welcome-recs">
        <div className="pr-qa-welcome-head">
          <div className="pr-qa-welcome-title-row">
            <span className="pr-qa-welcome-title">书架科研助手</span>
          </div>
          <p className="pr-qa-welcome-desc">
            输入 /hf 浏览热门论文，或拖入 / @ 引用书架论文做横向对比。
          </p>
        </div>
        <UiRecommendationGrid variant="list" title="常用探索" icon={null} columns={1} compact>
          {cards.map((c) => (
            <UiRecommendationCard
              key={c.id}
              title={c.title}
              description={c.description}
              category={c.category}
              tone={c.tone}
              icon={c.icon}
              onClick={() => void sendQuestion(c.prompt, { displayText: c.title })}
            />
          ))}
        </UiRecommendationGrid>
      </div>
    )
  }, [isGlobal, sendQuestion])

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
              <UiButton
                variant="ghost"
                size="xs"
                disabled={isRunning}
                onClick={handleRunGuide}
                title="一键生成论文结构化导读"
              >
                导读
              </UiButton>
            )}
            {onCollapsePanel && (
              <UiButton
                variant="ghost"
                size="xs"
                iconOnly
                onClick={onCollapsePanel}
                title="收起右侧 AI 助手"
                aria-label="收起右侧 AI 助手"
                icon={
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 3.5L10.5 8 6 12.5" />
                  </svg>
                }
              />
            )}
          </div>
        }
        messages={messages}
        approvalNode={inStreamDelegationNode}
        emptyState={isGlobal ? globalEmptyNode : inPaperEmptyNode}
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
        resolveImageUrl={resolvePaperImageUrl}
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
      />

      {!isGlobal && stripDelegatedCards.length > 0 && (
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

      {dragOverPaper && (
        <div className="pr-panel-drop-hint" aria-hidden="true">
          松开即可将论文作为 AI 对话上下文
        </div>
      )}
    </div>
  )
}
