/**
 * Unified Agent Output & Interactive Chat View (`AgentOutputView.tsx`):
 *
 * Upgraded from `src/client/BuildStreamView.tsx` to serve BOTH:
 *   1. **Build / Iteration Stream Mode** (`mode="build"`):
 *      initial prompt, live activity strip (`MM:SS` tabular timer), collapsible
 *      `TimelineView`, inline Ask & Approval nodes, completion double-tray card,
 *      and docked composer.
 *   2. **Interactive Multi-Turn Chat Mode** (`mode="chat"`):
 *      full multi-turn thread (`user` right-aligned bubble, `assistant` frameless
 *      full-width `MarkdownRich` with optional KaTeX `renderMath`, optional
 *      `renderVisualBlock` for `dsh-visual-chat`, clickable `[p.N]` / `[[note]]`
 *      citations, and collapsible per-turn tool/timeline traces).
 *
 * Includes:
 *   - Built-in Unified History Switcher header (current thread title, scope indicator,
 *     `"历史对话"` dropdown/drawer with title/preview/relative time/delete, `"新建对话"`).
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
  PlayIcon,
  PlusIcon,
  QuietSpinner,
  SparklesIcon,
  StopIcon,
  TrashIcon,
  WrenchIcon,
} from './icons'
import { MarkdownRich } from './MarkdownRich'
import { TimelineView } from './TimelineView'
import type {
  ChatMessage,
  ChatToolTrace,
  CitationTarget,
  ContextChipItem,
  DuiLocale,
  HistorySessionItem,
  LiveActivityState,
  QuickPromptItem,
  VisualBlockPayload,
} from './types'
import { VoiceButton, type VoiceButtonProps } from './VoiceButton'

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
            <span className="dui-tool-dur">
              {trace.durationMs >= 1000
                ? `${(trace.durationMs / 1000).toFixed(1)}s`
                : `${Math.round(trace.durationMs)}ms`}
            </span>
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

export interface AgentOutputViewProps {
  /** `'build'` for Build/Iteration stream, `'chat'` for interactive multi-turn chat. Auto-inferred if omitted. */
  mode?: 'build' | 'chat'
  locale?: DuiLocale
  compactMode?: boolean
  className?: string

  /* ---- Unified History Switcher Header ---- */
  showHeader?: boolean
  threadTitle?: string
  scopeLabel?: string
  sessions?: HistorySessionItem[]
  activeSessionId?: string
  onSelectSession?: (sessionId: string) => void
  onNewSession?: () => void
  onDeleteSession?: (sessionId: string) => void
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

  showHeader,
  threadTitle,
  scopeLabel,
  sessions,
  activeSessionId,
  onSelectSession,
  onNewSession,
  onDeleteSession,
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

  // Close history dropdown on outside click or Escape
  useEffect(() => {
    if (!historyOpen) return undefined
    const onPointerDown = (ev: MouseEvent) => {
      if (historyMenuRef.current && !historyMenuRef.current.contains(ev.target as Node)) {
        setHistoryOpen(false)
      }
    }
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        ev.preventDefault()
        setHistoryOpen(false)
      }
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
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
  const resolvedTitle =
    threadTitle ||
    activeSession?.title ||
    (effectiveMode === 'build'
      ? appName || (locale === 'en' ? 'Build session' : '构建会话')
      : locale === 'en'
        ? 'New conversation'
        : '新对话')

  const showLiveActivityBar = isRunning && !askNode && !approvalNode
  const activityDisplay = formatLiveActivityLabel(liveActivity, locale)
  const lastRecentAction =
    liveActivity?.recentActions && liveActivity.recentActions.length > 0
      ? liveActivity.recentActions[liveActivity.recentActions.length - 1]
      : undefined
  const activeSubagentsCount = Math.max(0, Number(liveActivity?.activeSubagents) || 0)
  const trimmedAssistant = (lastAssistantText ?? '').trim()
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
                  aria-haspopup="menu"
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
                  <div
                    className="dui-history-drawer"
                    role="menu"
                    aria-label={locale === 'en' ? 'Conversation history' : '历史对话列表'}
                  >
                    <div className="dui-history-drawer-head">
                      <span className="dui-history-drawer-title">
                        {locale === 'en' ? 'History' : '历史对话'}
                      </span>
                      {onNewSession && (
                        <button
                          type="button"
                          className="dui-btn dui-btn-xs dui-btn-subtle"
                          onClick={() => {
                            setHistoryOpen(false)
                            onNewSession()
                          }}
                        >
                          <PlusIcon size={12} />
                          <span>{locale === 'en' ? 'New chat' : '新建对话'}</span>
                        </button>
                      )}
                    </div>

                    <div className="dui-history-list">
                      {!sessions || sessions.length === 0 ? (
                        <div className="dui-history-empty">
                          {locale === 'en' ? 'No past conversations yet.' : '暂无历史对话'}
                        </div>
                      ) : (
                        sessions.map((item) => {
                          const isCurrent = item.id === activeSessionId || Boolean(item.active)
                          const relTime = formatRelativeTime(item.updatedAt, locale)
                          return (
                            <div
                              key={item.id}
                              className="dui-history-item"
                              data-active={isCurrent ? 'true' : undefined}
                              role="menuitem"
                            >
                              <button
                                type="button"
                                className="dui-history-item-main"
                                onClick={() => {
                                  setHistoryOpen(false)
                                  onSelectSession?.(item.id)
                                }}
                              >
                                <div className="dui-history-item-top">
                                  <span className="dui-history-item-title" title={item.title}>
                                    {item.title || (locale === 'en' ? 'Untitled' : '未命名对话')}
                                  </span>
                                  {relTime && (
                                    <span className="dui-history-item-time dui-num">{relTime}</span>
                                  )}
                                </div>
                                {(item.preview || item.scopeLabel) && (
                                  <div className="dui-history-item-sub">
                                    {item.scopeLabel && (
                                      <span className="dui-history-item-scope">{item.scopeLabel}</span>
                                    )}
                                    {item.preview && (
                                      <span className="dui-history-item-preview">{item.preview}</span>
                                    )}
                                  </div>
                                )}
                              </button>

                              {onDeleteSession && (
                                <button
                                  type="button"
                                  className="dui-icon-btn dui-icon-btn-xs dui-history-delete"
                                  aria-label={`${locale === 'en' ? 'Delete' : '删除'} ${item.title}`}
                                  title={locale === 'en' ? 'Delete conversation' : '删除此对话'}
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    onDeleteSession(item.id)
                                  }}
                                >
                                  <TrashIcon size={12} />
                                </button>
                              )}
                            </div>
                          )
                        })
                      )}
                    </div>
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
                {initialPrompt && (
                  <div className="dui-user-row">
                    <div className="dui-user-bubble">{initialPrompt}</div>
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
              /* Interactive Multi-Turn Chat Mode */
              <>
                {(!messages || messages.length === 0) && !isRunning ? (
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
                    {(messages ?? []).map((msg) => {
                      if (msg.role === 'user') {
                        return (
                          <div key={msg.id} className="dui-user-row">
                            <div className="dui-user-bubble">{msg.text}</div>
                          </div>
                        )
                      }
                      if (msg.role === 'system') {
                        return (
                          <div key={msg.id} className="dui-system-note" role="note">
                            {msg.text}
                          </div>
                        )
                      }
                      return (
                        <div key={msg.id} className="dui-ai-turn">
                          {msg.tools && msg.tools.length > 0 && (
                            <div className="dui-tool-list">
                              {msg.tools.map((trace) => (
                                <ToolTraceRow key={trace.id} trace={trace} locale={locale} />
                              ))}
                            </div>
                          )}

                          {msg.timeline !== undefined && msg.timeline !== null && (
                            <TimelineView
                              timeline={msg.timeline}
                              running={Boolean(msg.streaming)}
                              locale={locale}
                              collapsible
                              defaultCollapsed={!msg.streaming}
                              suppressEmptyWorkingPill
                            />
                          )}

                          {msg.text.trim().length > 0 && (
                            <MarkdownRich
                              text={msg.text}
                              locale={locale}
                              renderMath={renderMath}
                              renderVisualBlock={renderVisualBlock}
                              onCitationClick={onCitationClick}
                            />
                          )}

                          {msg.visuals && msg.visuals.length > 0 && (
                            <div className="dui-turn-visuals">
                              {msg.visuals.map((vis, idx) =>
                                renderVisualBlock ? (
                                  <div key={idx} className="dui-md-visual">
                                    {renderVisualBlock(vis, idx)}
                                  </div>
                                ) : (
                                  <MarkdownRich
                                    key={idx}
                                    text={`\`\`\`${vis.kind === 'dsh-ui' ? 'dsh-ui' : `visual-${vis.kind}`}\n${vis.content}\n\`\`\``}
                                    locale={locale}
                                  />
                                ),
                              )}
                            </div>
                          )}

                          {msg.error && (
                            <p className="dui-notice" data-kind="error" role="alert">
                              {msg.error}
                            </p>
                          )}

                          {msg.streaming && (
                            <div className="dui-inline-working" role="status" aria-live="polite">
                              <QuietSpinner size={12} />
                              <span>{locale === 'en' ? 'Generating…' : '正在生成…'}</span>
                            </div>
                          )}
                        </div>
                      )
                    })}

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
