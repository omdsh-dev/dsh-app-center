/**
 * Scalable Conversation History Panel (`SessionHistoryPanel.tsx`):
 * - Designed to stay instant and uncluttered across 100+ historical conversations.
 * - Instant search with clear button & keyboard navigation (`ArrowDown`/`ArrowUp`/`Enter`/`Escape`).
 * - Optional scope filter pills (e.g. `当前` / `全部`).
 * - Automatic date grouping: `置顶` -> `今天` -> `昨天` -> `近 7 天` -> `更早` with group counts.
 * - Per-item hover/focus actions: Pin/Unpin, Inline Rename (Enter/Blur save, Escape cancel),
 *   and safe 2-step Delete confirmation (focusing Cancel by default per /uiux-design).
 * - Client-side pagination (`pageSize = 25`) with clean `加载更多（剩余 N 条）` trigger.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { CheckIcon, CloseIcon, PencilIcon, PinIcon, PlusIcon, QuietSpinner, SearchIcon, TrashIcon } from './icons'
import type { DuiLocale, HistoryScopeFilterOption, HistorySessionItem } from './types'

export type SessionDateGroupKey = 'pinned' | 'today' | 'yesterday' | 'last7days' | 'older'

export interface SessionHistoryGroup {
  key: SessionDateGroupKey
  label: string
  items: HistorySessionItem[]
}

const GROUP_ORDER: readonly SessionDateGroupKey[] = ['pinned', 'today', 'yesterday', 'last7days', 'older']

function toTimestamp(value: string | number | undefined): number | null {
  if (value === undefined || value === null || value === '') return null
  const ts = typeof value === 'number' ? value : Date.parse(value)
  return Number.isFinite(ts) ? ts : null
}

function formatGroupLabel(key: SessionDateGroupKey, locale: DuiLocale): string {
  const en = locale === 'en'
  switch (key) {
    case 'pinned':
      return en ? 'Pinned' : '置顶'
    case 'today':
      return en ? 'Today' : '今天'
    case 'yesterday':
      return en ? 'Yesterday' : '昨天'
    case 'last7days':
      return en ? 'Last 7 days' : '近 7 天'
    case 'older':
      return en ? 'Older' : '更早'
  }
}

/**
 * Strip reminder tags, code fences (including `dsh-ui`), markdown syntax, and collapse
 * whitespace into a crisp single-line session title (`<= 48` chars).
 */
export function formatSessionTitle(raw: string, fallback = '新对话'): string {
  let text = String(raw ?? '')
  if (!text.trim()) return fallback

  // Strip reminder/system blocks
  text = text
    .replace(/<system-reminder\b[^>]*>[\s\S]*?<\/system-reminder>/gi, ' ')
    .replace(/<system-reminder\b[^>]*>[\s\S]*$/gi, ' ')
    .replace(/<skill_content\b[^>]*>[\s\S]*?<\/skill_content>/gi, ' ')
    .replace(/<command-message\b[^>]*>[\s\S]*?<\/command-message>/gi, ' ')
    .replace(/<local-command-stdout\b[^>]*>[\s\S]*?<\/local-command-stdout>/gi, ' ')

  // Unwrap 【用户问题】 wrapper if present
  const userQ = /(?:^|\n)\s*【用户问题】\s*[:：]?\s*([\s\S]+)$/.exec(text)
  if (userQ && userQ[1].trim()) {
    text = userQ[1]
  }

  // Strip fenced code blocks (closed or unclosed, including ```dsh-ui)
  text = text
    .replace(/(?:`{3,}|~{3,})[^\n]*\n[\s\S]*?(?:`{3,}|~{3,})/g, ' ')
    .replace(/(?:`{3,}|~{3,})[^\n]*[\s\S]*$/g, ' ')

  // Strip markdown formatting while keeping readable text
  text = text
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2')
    .replace(/\[\[([^\]]+)\]\]/g, '$1')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/^[#>\s\-*•]+/gm, '')
    .replace(/^\s*\d+[.)]\s+/gm, '')
    .replace(/(\*\*|__|~~|\*|_)/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  if (!text) return fallback
  if (text.length <= 48) return text
  return `${text.slice(0, 47).trimEnd()}…`
}

function formatHistoryRelativeTime(value: string | number | undefined, locale: DuiLocale): string {
  const ts = toTimestamp(value)
  if (ts === null) return value ? String(value) : ''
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

/**
 * Group historical conversations into Pinned -> Today -> Yesterday -> Last 7 days -> Older,
 * sorted newest-first within each group.
 */
export function groupHistorySessions(
  sessions: readonly HistorySessionItem[],
  options?: { locale?: DuiLocale; nowMs?: number },
): SessionHistoryGroup[] {
  const locale = options?.locale ?? 'zh'
  const now = options?.nowMs ?? Date.now()
  const nowDate = new Date(now)
  const startOfToday = new Date(nowDate.getFullYear(), nowDate.getMonth(), nowDate.getDate()).getTime()
  const startOfYesterday = startOfToday - 86_400_000
  const startOfLast7Days = startOfToday - 7 * 86_400_000

  const buckets: Record<SessionDateGroupKey, Array<{ item: HistorySessionItem; ts: number; idx: number }>> = {
    pinned: [],
    today: [],
    yesterday: [],
    last7days: [],
    older: [],
  }

  sessions.forEach((item, idx) => {
    const ts = toTimestamp(item.updatedAt)
    const entry = { item, ts: ts ?? -Infinity, idx }
    if (item.pinned) {
      buckets.pinned.push(entry)
    } else if (ts !== null && ts >= startOfToday) {
      buckets.today.push(entry)
    } else if (ts !== null && ts >= startOfYesterday) {
      buckets.yesterday.push(entry)
    } else if (ts !== null && ts >= startOfLast7Days) {
      buckets.last7days.push(entry)
    } else {
      buckets.older.push(entry)
    }
  })

  const out: SessionHistoryGroup[] = []
  for (const key of GROUP_ORDER) {
    const list = buckets[key]
    if (list.length === 0) continue
    list.sort((a, b) => {
      if (b.ts !== a.ts) return b.ts - a.ts
      return a.idx - b.idx
    })
    out.push({
      key,
      label: formatGroupLabel(key, locale),
      items: list.map((e) => e.item),
    })
  }
  return out
}

export interface SessionHistoryPanelProps {
  sessions: readonly HistorySessionItem[]
  activeSessionId?: string
  locale?: DuiLocale
  scopeFilters?: readonly HistoryScopeFilterOption[]
  activeScopeFilter?: string
  onScopeFilterChange?: (scopeId: string) => void
  onSelectSession?: (sessionId: string) => void
  onNewSession?: () => void
  onDeleteSession?: (sessionId: string) => void | Promise<void>
  onRenameSession?: (sessionId: string, nextTitle: string) => void | Promise<void>
  onTogglePinSession?: (sessionId: string, pinned: boolean) => void | Promise<void>
  onClose?: () => void
  /** Number of items to show per page (default 25). */
  pageSize?: number
  /** Optional reference timestamp (ms) for deterministic date grouping. */
  nowMs?: number
  className?: string
}

export function SessionHistoryPanel({
  sessions,
  activeSessionId,
  locale = 'zh',
  scopeFilters,
  activeScopeFilter,
  onScopeFilterChange,
  onSelectSession,
  onNewSession,
  onDeleteSession,
  onRenameSession,
  onTogglePinSession,
  onClose,
  pageSize = 25,
  nowMs,
  className,
}: SessionHistoryPanelProps) {
  const en = locale === 'en'
  const effectivePageSize = Math.max(1, Math.floor(pageSize))

  const [query, setQuery] = useState('')
  const [visibleLimit, setVisibleLimit] = useState(effectivePageSize)
  const [highlightedIdx, setHighlightedIdx] = useState(-1)
  const [renamingId, setRenamingId] = useState<string | null>(null)
  const [renameDraft, setRenameDraft] = useState('')
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null)

  const searchInputRef = useRef<HTMLInputElement | null>(null)
  const renameInputRef = useRef<HTMLInputElement | null>(null)
  const cancelDeleteBtnRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    setVisibleLimit(effectivePageSize)
    setHighlightedIdx(-1)
  }, [query, activeScopeFilter, effectivePageSize])

  useEffect(() => {
    if (renamingId && renameInputRef.current) {
      renameInputRef.current.focus()
      renameInputRef.current.select()
    }
  }, [renamingId])

  useEffect(() => {
    if (confirmDeleteId && cancelDeleteBtnRef.current) {
      cancelDeleteBtnRef.current.focus()
    }
  }, [confirmDeleteId])

  const filteredSessions = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return sessions
    return sessions.filter((item) => {
      const cleanTitle = formatSessionTitle(item.title, '').toLowerCase()
      const rawTitle = (item.title || '').toLowerCase()
      const preview = (item.preview || '').toLowerCase()
      const scope = (item.scopeLabel || '').toLowerCase()
      return (
        cleanTitle.includes(q) ||
        rawTitle.includes(q) ||
        preview.includes(q) ||
        scope.includes(q)
      )
    })
  }, [sessions, query])

  const allGroups = useMemo(
    () => groupHistorySessions(filteredSessions, { locale, nowMs }),
    [filteredSessions, locale, nowMs],
  )

  const { visibleGroups, flatVisibleItems, totalMatchedCount, remainingCount } = useMemo(() => {
    const flat: HistorySessionItem[] = []
    const vGroups: Array<{ key: SessionDateGroupKey; label: string; totalInGroup: number; items: HistorySessionItem[] }> = []
    let remainingBudget = visibleLimit
    let totalCount = 0

    for (const grp of allGroups) {
      totalCount += grp.items.length
      if (remainingBudget <= 0) continue
      const slice = grp.items.slice(0, remainingBudget)
      if (slice.length > 0) {
        vGroups.push({
          key: grp.key,
          label: grp.label,
          totalInGroup: grp.items.length,
          items: slice,
        })
        flat.push(...slice)
        remainingBudget -= slice.length
      }
    }

    return {
      visibleGroups: vGroups,
      flatVisibleItems: flat,
      totalMatchedCount: totalCount,
      remainingCount: Math.max(0, totalCount - flat.length),
    }
  }, [allGroups, visibleLimit])

  const commitRename = useCallback(
    (sessionId: string) => {
      const next = renameDraft.trim()
      setRenamingId(null)
      if (next && onRenameSession) {
        void onRenameSession(sessionId, next)
      }
    },
    [renameDraft, onRenameSession],
  )

  const startRename = useCallback(
    (item: HistorySessionItem) => {
      setConfirmDeleteId(null)
      setRenamingId(item.id)
      setRenameDraft(formatSessionTitle(item.title, en ? 'Untitled' : '未命名对话'))
    },
    [en],
  )

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (renamingId) {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        setRenamingId(null)
      }
      return
    }
    if (confirmDeleteId) {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        setConfirmDeleteId(null)
      }
      return
    }

    if (e.key === 'ArrowDown') {
      if (flatVisibleItems.length === 0) return
      e.preventDefault()
      setHighlightedIdx((prev) => (prev + 1) % flatVisibleItems.length)
    } else if (e.key === 'ArrowUp') {
      if (flatVisibleItems.length === 0) return
      e.preventDefault()
      setHighlightedIdx((prev) => (prev <= 0 ? flatVisibleItems.length - 1 : prev - 1))
    } else if (e.key === 'Enter' && highlightedIdx >= 0 && highlightedIdx < flatVisibleItems.length) {
      const target = flatVisibleItems[highlightedIdx]
      if (target) {
        e.preventDefault()
        onSelectSession?.(target.id)
        onClose?.()
      }
    } else if (e.key === 'Escape') {
      e.preventDefault()
      e.stopPropagation()
      if (query) {
        setQuery('')
      } else {
        onClose?.()
      }
    }
  }

  let runningFlatIndex = 0

  return (
    <div
      className={className ? `dui-history-panel ${className}` : 'dui-history-panel'}
      role="dialog"
      aria-label={en ? 'Conversation history' : '历史对话列表'}
      onKeyDown={handleKeyDown}
    >
      {/* Panel Header */}
      <div className="dui-history-drawer-head">
        <div className="dui-history-drawer-head-left">
          <span className="dui-history-drawer-title">{en ? 'History' : '历史对话'}</span>
          {sessions.length > 0 && (
            <span className="dui-history-count dui-num">{sessions.length}</span>
          )}
        </div>
        {onNewSession && (
          <button
            type="button"
            className="dui-btn dui-btn-xs dui-btn-subtle"
            onClick={() => {
              onClose?.()
              onNewSession()
            }}
          >
            <PlusIcon size={12} />
            <span>{en ? 'New chat' : '新建对话'}</span>
          </button>
        )}
      </div>

      {/* Instant Search + Optional Scope Filter Pills */}
      <div className="dui-history-controls">
        <div className="dui-history-search-box">
          <SearchIcon size={13} className="dui-history-search-icon" />
          <input
            ref={searchInputRef}
            type="text"
            className="dui-history-search-input"
            value={query}
            placeholder={en ? 'Search conversations…' : '搜索历史对话…'}
            aria-label={en ? 'Search conversations' : '搜索历史对话'}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button
              type="button"
              className="dui-icon-btn dui-icon-btn-xs"
              aria-label={en ? 'Clear search' : '清除搜索'}
              onClick={() => {
                setQuery('')
                searchInputRef.current?.focus()
              }}
            >
              <CloseIcon size={11} />
            </button>
          )}
        </div>

        {scopeFilters && scopeFilters.length > 0 && (
          <div
            className="dui-history-scopes"
            role="tablist"
            aria-label={en ? 'Filter by scope' : '按范围筛选'}
          >
            {scopeFilters.map((sf) => {
              const active = sf.id === activeScopeFilter
              return (
                <button
                  key={sf.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className="dui-history-scope-pill"
                  data-active={active ? 'true' : undefined}
                  onClick={() => onScopeFilterChange?.(sf.id)}
                >
                  {sf.label}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Grouped Session List */}
      <div className="dui-history-list" role="listbox" aria-label={en ? 'Conversations' : '对话列表'}>
        {sessions.length === 0 ? (
          <div className="dui-history-empty">
            {en ? 'No past conversations yet.' : '暂无历史对话'}
          </div>
        ) : totalMatchedCount === 0 ? (
          <div className="dui-history-empty">
            <p className="dui-history-empty-text">
              {en ? 'No matching conversations.' : '未找到匹配的对话'}
            </p>
            {query && (
              <button
                type="button"
                className="dui-btn dui-btn-xs dui-btn-subtle"
                onClick={() => {
                  setQuery('')
                  searchInputRef.current?.focus()
                }}
              >
                {en ? 'Clear search' : '清除搜索'}
              </button>
            )}
          </div>
        ) : (
          <>
            {visibleGroups.map((group) => (
              <div key={group.key} className="dui-history-group" data-group={group.key}>
                <div className="dui-history-group-head">
                  <span className="dui-history-group-label">{group.label}</span>
                  <span className="dui-history-group-count dui-num">{group.totalInGroup}</span>
                </div>

                {group.items.map((item) => {
                  const itemIdx = runningFlatIndex++
                  const isCurrent = item.id === activeSessionId || Boolean(item.active)
                  const isHighlighted = itemIdx === highlightedIdx
                  const isRenaming = renamingId === item.id
                  const isConfirmingDelete = confirmDeleteId === item.id
                  const displayTitle = formatSessionTitle(item.title, en ? 'Untitled' : '未命名对话')
                  const relTime = formatHistoryRelativeTime(item.updatedAt, locale)
                  const msgCountLabel =
                    typeof item.messageCount === 'number' && item.messageCount > 0
                      ? en
                        ? `${item.messageCount}`
                        : `${item.messageCount} 条`
                      : null

                  return (
                    <div
                      key={item.id}
                      className="dui-history-item"
                      data-active={isCurrent ? 'true' : undefined}
                      data-highlighted={isHighlighted ? 'true' : undefined}
                      data-confirming={isConfirmingDelete ? 'true' : undefined}
                      data-running={item.running ? 'true' : undefined}
                      data-unread={item.unread ? 'true' : undefined}
                      role="option"
                      aria-selected={isCurrent}
                      onMouseEnter={() => setHighlightedIdx(itemIdx)}
                    >
                      {isRenaming ? (
                        <div className="dui-history-rename-row">
                          <input
                            ref={renameInputRef}
                            type="text"
                            className="dui-history-rename-input"
                            value={renameDraft}
                            aria-label={en ? 'Rename conversation' : '重命名对话'}
                            onChange={(e) => setRenameDraft(e.target.value)}
                            onBlur={() => commitRename(item.id)}
                            onKeyDown={(e) => {
                              if (e.nativeEvent.isComposing) return
                              if (e.key === 'Enter') {
                                e.preventDefault()
                                commitRename(item.id)
                              } else if (e.key === 'Escape') {
                                e.preventDefault()
                                e.stopPropagation()
                                setRenamingId(null)
                              }
                            }}
                          />
                          <button
                            type="button"
                            className="dui-icon-btn dui-icon-btn-xs"
                            aria-label={en ? 'Save title' : '保存标题'}
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => commitRename(item.id)}
                          >
                            <CheckIcon size={12} />
                          </button>
                        </div>
                      ) : (
                        <>
                          <button
                            type="button"
                            className="dui-history-item-main"
                            onClick={() => {
                              setConfirmDeleteId(null)
                              onSelectSession?.(item.id)
                              onClose?.()
                            }}
                          >
                            <div className="dui-history-item-top">
                              <span className="dui-history-item-title-wrap">
                                {item.unread && (
                                  <span
                                    className="dui-history-unread-dot"
                                    aria-label={en ? 'Unread' : '未读'}
                                    title={en ? 'Unread reply' : '有未读回复'}
                                  />
                                )}
                                {item.pinned && (
                                  <PinIcon size={11} filled className="dui-history-pin-badge" />
                                )}
                                <span className="dui-history-item-title" title={displayTitle}>
                                  {displayTitle}
                                </span>
                              </span>
                              <span className="dui-history-item-meta dui-num">
                                {item.running && (
                                  <span className="dui-history-running-pill">
                                    <QuietSpinner size={10} />
                                    <span>{en ? 'Running' : '运行中'}</span>
                                  </span>
                                )}
                                {msgCountLabel && (
                                  <span className="dui-history-item-count">{msgCountLabel}</span>
                                )}
                                {relTime && (
                                  <span className="dui-history-item-time">{relTime}</span>
                                )}
                              </span>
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

                          {isConfirmingDelete ? (
                            <div className="dui-history-delete-confirm">
                              <button
                                type="button"
                                className="dui-btn dui-btn-xs dui-btn-danger"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  setConfirmDeleteId(null)
                                  void onDeleteSession?.(item.id)
                                }}
                              >
                                {en ? 'Confirm' : '确认'}
                              </button>
                              <button
                                ref={cancelDeleteBtnRef}
                                type="button"
                                className="dui-btn dui-btn-xs dui-btn-subtle"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  setConfirmDeleteId(null)
                                }}
                              >
                                {en ? 'Cancel' : '取消'}
                              </button>
                            </div>
                          ) : (
                            (onTogglePinSession || onRenameSession || onDeleteSession) && (
                              <div className="dui-history-item-actions">
                                {onTogglePinSession && (
                                  <button
                                    type="button"
                                    className="dui-icon-btn dui-icon-btn-xs"
                                    aria-label={
                                      item.pinned
                                        ? en
                                          ? `Unpin ${displayTitle}`
                                          : `取消置顶 ${displayTitle}`
                                        : en
                                          ? `Pin ${displayTitle}`
                                          : `置顶 ${displayTitle}`
                                    }
                                    title={item.pinned ? (en ? 'Unpin' : '取消置顶') : (en ? 'Pin' : '置顶')}
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      void onTogglePinSession(item.id, !item.pinned)
                                    }}
                                  >
                                    <PinIcon size={11} filled={Boolean(item.pinned)} />
                                  </button>
                                )}
                                {onRenameSession && (
                                  <button
                                    type="button"
                                    className="dui-icon-btn dui-icon-btn-xs"
                                    aria-label={`${en ? 'Rename' : '重命名'} ${displayTitle}`}
                                    title={en ? 'Rename' : '重命名'}
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      startRename(item)
                                    }}
                                  >
                                    <PencilIcon size={11} />
                                  </button>
                                )}
                                {onDeleteSession && (
                                  <button
                                    type="button"
                                    className="dui-icon-btn dui-icon-btn-xs"
                                    aria-label={`${en ? 'Delete' : '删除'} ${displayTitle}`}
                                    title={en ? 'Delete conversation' : '删除此对话'}
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      setRenamingId(null)
                                      setConfirmDeleteId(item.id)
                                    }}
                                  >
                                    <TrashIcon size={11} />
                                  </button>
                                )}
                              </div>
                            )
                          )}
                        </>
                      )}
                    </div>
                  )
                })}
              </div>
            ))}

            {remainingCount > 0 && (
              <div className="dui-history-more-wrap">
                <button
                  type="button"
                  className="dui-btn dui-btn-xs dui-btn-subtle dui-history-more-btn dui-num"
                  onClick={() => setVisibleLimit((prev) => prev + effectivePageSize)}
                >
                  {en
                    ? `Load more (${remainingCount} remaining)`
                    : `加载更多（剩余 ${remainingCount} 条）`}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
