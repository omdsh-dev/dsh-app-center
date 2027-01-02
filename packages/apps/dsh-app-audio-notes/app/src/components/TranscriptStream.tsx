import React, { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  Check,
  Edit3,
  Loader2,
  MessageSquareQuote,
  Search,
  Sparkles,
  Star,
  UserPen,
  X,
} from 'lucide-react'
import { UiBadge, UiButton, UiInput, UiSegmented } from 'dsh-app-center-ui'
import { resolveSpeakerName } from '../exporters'
import { formatTimeMs, sourceDisplayLabel, type AudioNoteRecord, type TranscriptSegment } from '../types'

export interface TranscriptStreamProps {
  record: AudioNoteRecord
  currentTimeMs: number
  isLiveRecording: boolean
  viewMode: 'raw' | 'refined'
  refining: boolean
  refineProgress: string
  highlightQuery: string
  onViewModeChange: (mode: 'raw' | 'refined') => void
  onRefineTranscript: () => void
  onSeek: (ms: number) => void
  onToggleStarSegment: (segId: string) => void
  onEditSegmentText: (segId: string, newText: string, mode: 'raw' | 'refined') => void
  onRenameSpeaker: (speakerId: string, newName: string) => void
  onQuoteAsk: (snippet: string, timeMs: number) => void
}

export function TranscriptStream({
  record,
  currentTimeMs,
  isLiveRecording,
  viewMode,
  refining,
  refineProgress,
  highlightQuery,
  onViewModeChange,
  onRefineTranscript,
  onSeek,
  onToggleStarSegment,
  onEditSegmentText,
  onRenameSpeaker,
  onQuoteAsk,
}: TranscriptStreamProps) {
  const [localSearch, setLocalSearch] = useState('')
  const [editingSegId, setEditingSegId] = useState<string | null>(null)
  const [editingDraft, setEditingDraft] = useState('')
  const [renamingSpeakerId, setRenamingSpeakerId] = useState<string | null>(null)
  const [speakerDraft, setSpeakerDraft] = useState('')
  const [selectionQuote, setSelectionQuote] = useState<{
    text: string
    timeMs: number
    top: number
    left: number
  } | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const bottomRef = useRef<HTMLDivElement | null>(null)

  const effectiveQuery = (localSearch || highlightQuery).trim().toLowerCase()
  const hasRefined = useMemo(
    () => record.segments.some((s) => Boolean(s.refinedText && s.refinedText.trim())),
    [record.segments],
  )

  const visibleSegments = useMemo(() => {
    if (!effectiveQuery) return record.segments
    return record.segments.filter((seg) => {
      const txt = (viewMode === 'refined' ? seg.refinedText || seg.rawText : seg.rawText).toLowerCase()
      const spk = resolveSpeakerName(record, seg).toLowerCase()
      return txt.includes(effectiveQuery) || spk.includes(effectiveQuery)
    })
  }, [record, effectiveQuery, viewMode])

  // Auto-scroll to latest caption while live recording
  useEffect(() => {
    if (isLiveRecording && bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' })
    }
  }, [isLiveRecording, record.segments.length])

  const activeSegId = useMemo(() => {
    if (isLiveRecording || record.segments.length === 0) return null
    for (let i = record.segments.length - 1; i >= 0; i -= 1) {
      const seg = record.segments[i]!
      if (currentTimeMs >= seg.startMs && currentTimeMs <= Math.max(seg.endMs, seg.startMs + 2500)) {
        return seg.id
      }
    }
    return null
  }, [record.segments, currentTimeMs, isLiveRecording])

  const handleMouseUp = () => {
    const sel = window.getSelection()
    if (!sel || sel.isCollapsed) {
      setSelectionQuote(null)
      return
    }
    const text = sel.toString().trim()
    if (text.length < 4) {
      setSelectionQuote(null)
      return
    }
    const range = sel.getRangeAt(0)
    const rect = range.getBoundingClientRect()
    const host = containerRef.current
    if (!host || !host.contains(range.commonAncestorContainer)) {
      setSelectionQuote(null)
      return
    }
    const segEl = (
      range.startContainer instanceof HTMLElement
        ? range.startContainer
        : range.startContainer.parentElement
    )?.closest('[data-seg-start-ms]')
    const startMs = Number.parseInt(segEl?.getAttribute('data-seg-start-ms') || '0', 10) || 0
    const popW = 112
    const popH = 32
    const preferTop = rect.top - popH - 8
    const top =
      preferTop >= 52
        ? preferTop
        : Math.min(window.innerHeight - popH - 12, Math.max(52, rect.bottom + 8))
    const left = Math.max(12, Math.min(window.innerWidth - popW - 12, rect.left + rect.width / 2 - popW / 2))
    setSelectionQuote({
      text: text.slice(0, 400),
      timeMs: startMs,
      top: Math.round(top),
      left: Math.round(left),
    })
  }

  useEffect(() => {
    if (!selectionQuote) return
    const dismiss = () => setSelectionQuote(null)
    window.addEventListener('scroll', dismiss, true)
    window.addEventListener('resize', dismiss)
    return () => {
      window.removeEventListener('scroll', dismiss, true)
      window.removeEventListener('resize', dismiss)
    }
  }, [selectionQuote])

  const renderHighlighted = (text: string) => {
    if (!effectiveQuery) return text
    const lower = text.toLowerCase()
    const parts: React.ReactNode[] = []
    let cursor = 0
    let idx = lower.indexOf(effectiveQuery, cursor)
    let key = 0
    while (idx >= 0) {
      if (idx > cursor) parts.push(text.slice(cursor, idx))
      parts.push(
        <mark key={key++} className="an-mark">
          {text.slice(idx, idx + effectiveQuery.length)}
        </mark>,
      )
      cursor = idx + effectiveQuery.length
      idx = lower.indexOf(effectiveQuery, cursor)
    }
    if (cursor < text.length) parts.push(text.slice(cursor))
    return parts
  }

  const startEdit = (seg: TranscriptSegment) => {
    setEditingSegId(seg.id)
    setEditingDraft(viewMode === 'refined' ? seg.refinedText || seg.rawText : seg.rawText)
  }

  const commitEdit = () => {
    if (editingSegId) {
      onEditSegmentText(editingSegId, editingDraft.trim(), viewMode)
    }
    setEditingSegId(null)
    setEditingDraft('')
  }

  return (
    <div className="an-transcript-wrap" ref={containerRef} onMouseUp={handleMouseUp}>
      <div className="an-transcript-toolbar">
        <UiSegmented
          size="sm"
          ariaLabel="逐字稿版本"
          value={viewMode}
          onChange={(id) => {
            if (id === 'refined' && !hasRefined && !refining) {
              onRefineTranscript()
            } else {
              onViewModeChange(id as 'raw' | 'refined')
            }
          }}
          items={[
            { id: 'raw', label: '原始逐字稿' },
            {
              id: 'refined',
              label: hasRefined ? '精修可读版' : '生成精修版',
              icon: <Sparkles size={12} />,
            },
          ]}
        />

        <div className="an-transcript-tools-right">
          {refining && (
            <span className="an-inline-status">
              <Loader2 size={12} className="an-spin" />
              <span>{refineProgress || '正在精修…'}</span>
            </span>
          )}
          {hasRefined && viewMode === 'refined' && !refining && (
            <UiButton
              variant="ghost"
              size="xs"
              onClick={onRefineTranscript}
              title="重新精修可读版（保留原始逐字稿）"
            >
              重新精修
            </UiButton>
          )}
          <div className="an-mini-search-wrap">
            <UiInput
              size="sm"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="文内查找…"
              aria-label="在当前逐字稿内查找"
              prefix={<Search size={12} />}
              suffix={
                localSearch ? (
                  <button
                    type="button"
                    className="an-icon-tiny"
                    onClick={() => setLocalSearch('')}
                    aria-label="清除查找"
                  >
                    <X size={11} />
                  </button>
                ) : undefined
              }
            />
          </div>
        </div>
      </div>

      {record.bookmarks.length > 0 && (
        <div className="an-bookmark-strip">
          {record.bookmarks.map((bm) => (
            <button
              key={bm.id}
              type="button"
              className="an-bookmark-chip"
              onClick={() => onSeek(bm.timeMs)}
            >
              <span className="an-ts-badge an-tabular">{formatTimeMs(bm.timeMs)}</span>
              <span>{bm.label}</span>
            </button>
          ))}
        </div>
      )}

      {selectionQuote &&
        typeof document !== 'undefined' &&
        createPortal(
          <button
            type="button"
            className="an-quote-popover dui-root"
            style={{ top: selectionQuote.top, left: selectionQuote.left }}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              onQuoteAsk(selectionQuote.text, selectionQuote.timeMs)
              setSelectionQuote(null)
              window.getSelection()?.removeAllRanges()
            }}
          >
            <MessageSquareQuote size={13} />
            <span>追问这段</span>
          </button>,
          document.body,
        )}

      <div className="an-transcript-scroll">
        <div className="an-reading-sheet">
          <div className="an-doc-header">
            <h1 className="an-doc-title">{record.title}</h1>
            <div className="an-doc-meta">
              <UiBadge tone="neutral" size="sm">
                {sourceDisplayLabel(record.source, record.sourceAppName)}
              </UiBadge>
              <span className="an-tabular">{formatTimeMs(record.durationMs)}</span>
              <span className="an-dot-sep">·</span>
              <span className="an-tabular">{record.segments.length} 段转写</span>
              {record.tags.length > 0 && (
                <div className="an-doc-tags">
                  {record.tags.slice(0, 4).map((tag) => (
                    <UiBadge key={tag} tone="accent" size="sm">
                      #{tag}
                    </UiBadge>
                  ))}
                </div>
              )}
            </div>
          </div>

          {visibleSegments.length === 0 ? (
            <div className="an-transcript-empty">
              {isLiveRecording ? (
                <>
                  <Loader2 size={18} className="an-spin" />
                  <p>正在监听音频流，开口说话或播放声音后将自动分段实时出字…</p>
                </>
              ) : effectiveQuery ? (
                <p>当前逐字稿中没有包含「{effectiveQuery}」的段落</p>
              ) : (
                <p>暂无转写内容</p>
              )}
            </div>
          ) : (
            <div className="an-seg-list">
              {visibleSegments.map((seg) => {
                const speaker = resolveSpeakerName(record, seg)
                const displayText =
                  viewMode === 'refined' ? seg.refinedText || seg.rawText : seg.rawText
                const isActive = activeSegId === seg.id
                const isEditing = editingSegId === seg.id
                const isRenaming = renamingSpeakerId === seg.speakerId
                return (
                  <div
                    key={seg.id}
                    data-seg-start-ms={seg.startMs}
                    className={`an-seg-row${isActive ? ' is-active' : ''}${seg.pending ? ' is-pending' : ''}`}
                  >
                    <div className="an-seg-meta">
                      <button
                        type="button"
                        className="an-ts-btn an-tabular"
                        onClick={() => onSeek(seg.startMs)}
                        title="点击从此处播放"
                      >
                        {formatTimeMs(seg.startMs)}
                      </button>
                      {isRenaming ? (
                        <span className="an-rename-inline">
                          <input
                            type="text"
                            value={speakerDraft}
                            onChange={(e) => setSpeakerDraft(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' && speakerDraft.trim()) {
                                onRenameSpeaker(seg.speakerId, speakerDraft.trim())
                                setRenamingSpeakerId(null)
                              } else if (e.key === 'Escape') {
                                setRenamingSpeakerId(null)
                              }
                            }}
                            autoFocus
                          />
                          <button
                            type="button"
                            className="an-icon-tiny"
                            onClick={() => {
                              if (speakerDraft.trim()) {
                                onRenameSpeaker(seg.speakerId, speakerDraft.trim())
                              }
                              setRenamingSpeakerId(null)
                            }}
                          >
                            <Check size={12} />
                          </button>
                        </span>
                      ) : (
                        <button
                          type="button"
                          className={`an-speaker-pill is-${seg.track}`}
                          onClick={() => {
                            setRenamingSpeakerId(seg.speakerId)
                            setSpeakerDraft(speaker)
                          }}
                          title="点击批量重命名说话人"
                        >
                          <span>{speaker}</span>
                          <UserPen size={11} className="an-speaker-edit-icon" />
                        </button>
                      )}

                      <div className="an-seg-actions">
                        <button
                          type="button"
                          className="an-icon-tiny"
                          onClick={() => onQuoteAsk(displayText, seg.startMs)}
                          title="引用这段向 AI 提问"
                          aria-label="引用这段向 AI 提问"
                        >
                          <MessageSquareQuote size={12} />
                        </button>
                        <button
                          type="button"
                          className="an-icon-tiny"
                          onClick={() => startEdit(seg)}
                          title="编辑文本"
                          aria-label="编辑文本"
                        >
                          <Edit3 size={12} />
                        </button>
                        <button
                          type="button"
                          className={`an-icon-tiny${seg.starred ? ' is-starred' : ''}`}
                          onClick={() => onToggleStarSegment(seg.id)}
                          title={seg.starred ? '取消重点标记' : '标记重点'}
                          aria-label="标记重点"
                        >
                          <Star size={12} fill={seg.starred ? 'currentColor' : 'none'} />
                        </button>
                      </div>
                    </div>

                    {isEditing ? (
                      <div className="an-seg-edit-box">
                        <textarea
                          value={editingDraft}
                          onChange={(e) => setEditingDraft(e.target.value)}
                          rows={3}
                          autoFocus
                          onKeyDown={(e) => {
                            if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                              e.preventDefault()
                              commitEdit()
                            } else if (e.key === 'Escape') {
                              setEditingSegId(null)
                            }
                          }}
                        />
                        <div className="an-seg-edit-btns">
                          <button
                            type="button"
                            className="an-btn an-btn-ghost an-btn-xs"
                            onClick={() => setEditingSegId(null)}
                          >
                            取消
                          </button>
                          <button
                            type="button"
                            className="an-btn an-btn-primary an-btn-xs"
                            onClick={commitEdit}
                          >
                            保存 (⌘Enter)
                          </button>
                        </div>
                      </div>
                    ) : seg.pending ? (
                      <div className="an-seg-pending">
                        <Loader2 size={12} className="an-spin" />
                        <span>正在转写该语音片段…</span>
                      </div>
                    ) : seg.error ? (
                      <div className="an-seg-error">转写失败：{seg.error}</div>
                    ) : (
                      <p
                        className="an-seg-text"
                        onClick={() => onSeek(seg.startMs)}
                        onDoubleClick={() => startEdit(seg)}
                      >
                        {renderHighlighted(displayText)}
                      </p>
                    )}
                  </div>
                )
              })}
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      </div>
    </div>
  )
}
