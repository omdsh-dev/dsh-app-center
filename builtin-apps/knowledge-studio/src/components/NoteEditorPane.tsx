/**
 * Distraction-free Obsidian Markdown Editor (`NoteEditorPane.tsx`):
 *   - WYSIWYG default mode (`wysiwyg`) powered by TipTap v3 + `tiptap-markdown`,
 *     plus 1-click toggle to pure Markdown Source mode (`source`).
 *   - Clean breadcrumb path (`主页 / 目录`) supporting arbitrary nested folders (`A/B/C`).
 *   - Single editable H1 title (renaming updates the actual `.md` file on disk!).
 *   - Interactive `[[wikilink]]` & `![[embed]]` navigation + live `[[` & `#` autocomplete.
 *   - Live ```` ```dsh-ui ```` GenUI visual block rendering inside WYSIWYG mode.
 *   - Text-selection floating `丢给右侧 AI` action in BOTH WYSIWYG & Source modes.
 *   - Live **反向链接 (Backlinks)** section + inline `.docx`/`.pptx` artifact strip.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { SparklesIcon, TrashIcon } from '@deepseek-ai/dsh-app-ui'
import type { BacklinkEntry, ExportRecord, KnowledgeItem, NoteViewMode } from '../types'
import { detectActiveTagTrigger } from '../markdown-roundtrip'
import { detectActiveWikilinkTrigger, extractWikilinks, findWikilinkMatches } from '../wikilinks'
import { TipTapMarkdownEditor } from './TipTapMarkdownEditor'

export interface NoteEditorPaneProps {
  item: KnowledgeItem | null
  markdown: string
  allItems: KnowledgeItem[]
  allTags: Array<{ tag: string; count: number }>
  folders: string[]
  viewMode: NoteViewMode
  backlinks: BacklinkEntry[]
  relatedExports: ExportRecord[]
  highlightQuery?: string | null
  onClearHighlight?: () => void
  leftOpen?: boolean
  rightOpen?: boolean
  onToggleLeft?: () => void
  onToggleRight?: () => void
  onGoHome: () => void
  onChangeViewMode: (mode: NoteViewMode) => void
  onSaveNote: (patch: { title: string; topic: string; tags: string[]; markdown: string }) => void
  onDeleteNote: (id: string) => void
  onRetryIngest: (item: KnowledgeItem) => void
  onOpenSource: (item: KnowledgeItem) => void
  onOpenWikilink: (targetName: string) => void
  onOpenExport: (exportId: string) => void
  onExportNoteAs: (item: KnowledgeItem, format: 'docx' | 'pptx') => void
  onSendSelectionToAi: (selectedText: string, sourceTitle: string, sourceNoteId: string) => void
}

type SourceAcState =
  | { kind: 'wikilink'; start: number; query: string; index: number }
  | { kind: 'tag'; start: number; query: string; index: number }

export function NoteEditorPane({
  item,
  markdown,
  allItems,
  allTags,
  folders,
  viewMode,
  backlinks,
  relatedExports,
  highlightQuery,
  onClearHighlight,
  leftOpen = true,
  rightOpen = true,
  onToggleLeft,
  onToggleRight,
  onGoHome,
  onChangeViewMode,
  onSaveNote,
  onDeleteNote,
  onRetryIngest,
  onOpenSource,
  onOpenWikilink,
  onOpenExport,
  onExportNoteAs,
  onSendSelectionToAi,
}: NoteEditorPaneProps) {
  const [draftTitle, setDraftTitle] = useState(item?.title || '')
  const [draftFolder, setDraftFolder] = useState(item?.topic || '')
  const [draftTags, setDraftTags] = useState<string[]>(item?.tags || [])
  const [draftMd, setDraftMd] = useState(markdown)
  const [tagInput, setTagInput] = useState('')
  const [dirty, setDirty] = useState(false)

  const [sourceAc, setSourceAc] = useState<SourceAcState | null>(null)
  const sourceEditorRef = useRef<HTMLTextAreaElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [sourceSelPop, setSourceSelPop] = useState<{ text: string; x: number; y: number } | null>(null)

  const draftMdRef = useRef(draftMd)
  draftMdRef.current = draftMd
  const dirtyRef = useRef(dirty)
  dirtyRef.current = dirty

  useEffect(() => {
    setDraftTitle(item?.title || '')
    setDraftFolder(item?.topic || '')
    setDraftTags(item?.tags || [])
    setDraftMd(markdown)
    setDirty(false)
    setSourceAc(null)
    setSourceSelPop(null)
  }, [item?.id, item?.updatedAt, markdown])

  // Source-mode highlight locator
  useEffect(() => {
    const q = (highlightQuery || '').trim()
    if (!q || !item || viewMode !== 'source') return
    const qLower = q.toLowerCase()
    const timer = window.setTimeout(() => {
      const ta = sourceEditorRef.current
      if (!ta) return
      const idx = ta.value.toLowerCase().indexOf(qLower)
      if (idx >= 0) {
        ta.focus()
        ta.setSelectionRange(idx, idx + q.length)
      }
    }, 80)
    return () => window.clearTimeout(timer)
  }, [highlightQuery, item?.id, markdown, viewMode])

  const commitSave = useCallback(
    (overrides?: { title?: string; topic?: string; tags?: string[]; markdown?: string }) => {
      if (!item) return
      const next = {
        title: (overrides?.title ?? draftTitle).trim() || item.title,
        topic: overrides?.topic !== undefined ? overrides.topic : draftFolder,
        tags: overrides?.tags ?? draftTags,
        markdown: overrides?.markdown !== undefined ? overrides.markdown : draftMdRef.current,
      }
      setDirty(false)
      onSaveNote(next)
    },
    [item, draftTitle, draftFolder, draftTags, onSaveNote],
  )

  const handleTipTapChange = useCallback((nextMd: string) => {
    setDraftMd(nextMd)
    setDirty(true)
  }, [])

  const handleTipTapSaveRequest = useCallback(
    (currentMd: string) => {
      if (!dirtyRef.current && currentMd === markdown) return
      commitSave({ markdown: currentMd })
    },
    [commitSave, markdown],
  )

  const sourceAcMatches = useMemo(() => {
    if (!sourceAc) return []
    if (sourceAc.kind === 'wikilink') {
      return findWikilinkMatches(allItems, sourceAc.query, item?.id, 7).map((m) => ({
        key: m.id,
        label: m.title,
        meta: m.topic || '根目录',
        insertValue: `[[${m.title}]]`,
      }))
    }
    const q = sourceAc.query.trim().toLowerCase()
    return allTags
      .filter((t) => (!q ? true : t.tag.toLowerCase().includes(q)))
      .slice(0, 7)
      .map((t) => ({
        key: t.tag,
        label: `#${t.tag}`,
        meta: `${t.count} 篇`,
        insertValue: `#${t.tag} `,
      }))
  }, [sourceAc, allItems, allTags, item?.id])

  const insertSourceAcChoice = useCallback(
    (inserted: string) => {
      const el = sourceEditorRef.current
      if (!sourceAc || !el) return
      const cursor = el.selectionStart ?? draftMd.length
      const before = draftMd.slice(0, sourceAc.start)
      const after = draftMd.slice(cursor)
      const nextMd = before + inserted + after
      setDraftMd(nextMd)
      setDirty(true)
      setSourceAc(null)
      requestAnimationFrame(() => {
        const nextPos = before.length + inserted.length
        el.focus()
        el.setSelectionRange(nextPos, nextPos)
      })
    },
    [sourceAc, draftMd],
  )

  const handleSourceChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value
    const cursor = e.target.selectionStart ?? val.length
    setDraftMd(val)
    setDirty(true)
    const wikiTrig = detectActiveWikilinkTrigger(val, cursor)
    if (wikiTrig) {
      setSourceAc({ kind: 'wikilink', start: wikiTrig.start, query: wikiTrig.query, index: 0 })
      return
    }
    const tagTrig = detectActiveTagTrigger(val, cursor)
    if (tagTrig) {
      setSourceAc({ kind: 'tag', start: tagTrig.start, query: tagTrig.query, index: 0 })
      return
    }
    setSourceAc(null)
  }

  const handleSourceKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
      e.preventDefault()
      commitSave()
      return
    }
    if (sourceAc && sourceAcMatches.length > 0) {
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSourceAc((s) => (s ? { ...s, index: (s.index + 1) % sourceAcMatches.length } : null))
        return
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSourceAc((s) =>
          s ? { ...s, index: (s.index - 1 + sourceAcMatches.length) % sourceAcMatches.length } : null,
        )
        return
      }
      if (e.key === 'Enter' || e.key === 'Tab') {
        e.preventDefault()
        const picked = sourceAcMatches[sourceAc.index] || sourceAcMatches[0]
        if (picked) insertSourceAcChoice(picked.insertValue)
        return
      }
      if (e.key === 'Escape') {
        e.preventDefault()
        setSourceAc(null)
      }
    }
  }

  const handleSourceMouseUp = useCallback(() => {
    if (viewMode !== 'source') {
      setSourceSelPop(null)
      return
    }
    const rootEl = containerRef.current
    const ta = sourceEditorRef.current
    if (!rootEl || !ta || !item) return
    const start = ta.selectionStart ?? 0
    const end = ta.selectionEnd ?? 0
    const selected = ta.value.slice(start, end).trim()
    if (selected.length >= 3) {
      const rectRoot = rootEl.getBoundingClientRect()
      const taRect = ta.getBoundingClientRect()
      setSourceSelPop({
        text: selected,
        x: Math.max(16, Math.min(rectRoot.width - 148, taRect.left - rectRoot.left + 24)),
        y: Math.max(48, taRect.top - rectRoot.top + 8),
      })
    } else {
      setSourceSelPop(null)
    }
  }, [item, viewMode])

  const outgoingCount = useMemo(() => extractWikilinks(draftMd).length, [draftMd])

  if (!item) return null

  const folderOptions = Array.from(new Set(['', ...folders, draftFolder])).sort((a, b) => a.localeCompare(b, 'zh-CN'))

  const docHero = (
    <header className="sj-doc-hero">
      <input
        type="text"
        className="sj-hero-title-input"
        value={draftTitle}
        onChange={(e) => {
          setDraftTitle(e.target.value)
          setDirty(true)
        }}
        onBlur={() => {
          if (dirty) commitSave()
        }}
        placeholder="输入笔记标题…"
        aria-label="笔记标题"
      />
      <div className="sj-hero-meta-bar">
        <div className="sj-inline-tags">
          {draftTags.map((t, idx) => (
            <span key={`${t}-${idx}`} className="sj-inline-tag">
              #{t}
              <button
                type="button"
                className="sj-tag-rm"
                aria-label="移除标签"
                onClick={() => {
                  const next = draftTags.filter((_, i) => i !== idx)
                  setDraftTags(next)
                  commitSave({ tags: next })
                }}
              >
                ×
              </button>
            </span>
          ))}
          <input
            type="text"
            className="sj-tag-input"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                const v = tagInput.trim().replace(/^#/, '')
                if (v && !draftTags.includes(v)) {
                  const next = [...draftTags, v]
                  setDraftTags(next)
                  commitSave({ tags: next })
                }
                setTagInput('')
              }
            }}
            placeholder="+ 标签"
            aria-label="添加标签"
          />
        </div>
        <div className="sj-hero-facts dui-num">
          <span>{new Intl.NumberFormat('zh-CN').format(item.wordCount)} 字</span>
          {outgoingCount > 0 && (
            <>
              <span className="sj-fact-dot">·</span>
              <span>{outgoingCount} 出链</span>
            </>
          )}
          {backlinks.length > 0 && (
            <>
              <span className="sj-fact-dot">·</span>
              <span>{backlinks.length} 反链</span>
            </>
          )}
          {item.sourceRef && (
            <>
              <span className="sj-fact-dot">·</span>
              <button
                type="button"
                className="sj-source-link"
                onClick={() => onOpenSource(item)}
                title={item.sourceRef}
              >
                {item.sourceFileName || item.notePath}
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  )

  const backlinksFooter = (
    <section className="sj-backlinks-section" aria-label="反向链接">
      <div className="sj-backlinks-head">
        <span>反向链接</span>
        <span className="sj-backlinks-count dui-num">{backlinks.length}</span>
      </div>
      {backlinks.length === 0 ? (
        <p className="sj-backlinks-empty">
          暂无其他笔记链接到此页。可在其他笔记中输入 <code>[[{draftTitle || item.title}]]</code> 建立双向关联。
        </p>
      ) : (
        <div className="sj-backlinks-list">
          {backlinks.map((bl) => (
            <button
              key={bl.sourceId}
              type="button"
              className="sj-backlink-row"
              onClick={() => onOpenWikilink(bl.sourceTitle)}
            >
              <div className="sj-backlink-row-head">
                <span className="sj-backlink-title">{bl.sourceTitle}</span>
                <span className="sj-backlink-topic">{bl.sourceTopic || '根目录'}</span>
              </div>
              <div className="sj-backlink-snippet">{bl.snippet}</div>
            </button>
          ))}
        </div>
      )}

      {relatedExports.length > 0 && (
        <div className="sj-inline-artifacts">
          <div className="sj-backlinks-head">
            <span>关联导出产物</span>
            <span className="sj-backlinks-count dui-num">{relatedExports.length}</span>
          </div>
          <div className="sj-artifact-chips">
            {relatedExports.map((ex) => (
              <button
                key={ex.id}
                type="button"
                className="sj-artifact-chip"
                onClick={() => onOpenExport(ex.id)}
              >
                <span className="sj-fmt-tag">{ex.format.toUpperCase()}</span>
                <span>{ex.title}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  )

  return (
    <div ref={containerRef} className="sj-center-inner" onMouseUp={handleSourceMouseUp}>
      <div className="sj-ctx-bar">
        <div className="sj-ctx-left">
          {!leftOpen && onToggleLeft && (
            <button
              type="button"
              className="sj-icon-btn sj-pane-toggle-embedded"
              onClick={onToggleLeft}
              title="展开目录栏"
              aria-label="展开目录栏"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <rect x="2" y="2.5" width="12" height="11" rx="2" />
                <path d="M6 2.5v11" />
              </svg>
            </button>
          )}
          <button type="button" className="sj-ghost-btn" onClick={onGoHome}>
            主页
          </button>
          <span className="sj-crumb-sep">/</span>
          <select
            className="sj-crumb-select"
            value={draftFolder}
            aria-label="所属目录"
            onChange={(e) => {
              setDraftFolder(e.target.value)
              commitSave({ topic: e.target.value })
            }}
          >
            {folderOptions.map((f) => (
              <option key={f || '__root'} value={f}>
                {f || '根目录'}
              </option>
            ))}
          </select>
        </div>

        <div className="sj-ctx-right">
          {/* Clean 2-way toggle: WYSIWYG (default) <-> Pure Markdown Source */}
          <div className="sj-seg sj-seg-quiet" role="tablist" aria-label="编辑模式">
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'wysiwyg'}
              className={`sj-seg-btn ${viewMode === 'wysiwyg' ? 'is-active' : ''}`}
              onClick={() => {
                if (dirty) commitSave()
                onChangeViewMode('wysiwyg')
              }}
            >
              编辑
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'source'}
              className={`sj-seg-btn ${viewMode === 'source' ? 'is-active' : ''}`}
              onClick={() => {
                if (dirty) commitSave()
                onChangeViewMode('source')
              }}
            >
              源码
            </button>
          </div>
          <span className="sj-ctx-divider" aria-hidden="true" />
          <button
            type="button"
            className="sj-ghost-btn"
            onClick={() => onExportNoteAs(item, 'docx')}
            title="基于此笔记导出 Word (.docx)"
          >
            Word
          </button>
          <button
            type="button"
            className="sj-ghost-btn"
            onClick={() => onExportNoteAs(item, 'pptx')}
            title="基于此笔记生成 PPT (.pptx)"
          >
            PPT
          </button>
          {dirty && (
            <button type="button" className="sj-primary-btn-sm" onClick={() => commitSave()}>
              保存
            </button>
          )}
          <button
            type="button"
            className="sj-icon-btn sj-icon-btn-danger"
            onClick={() => onDeleteNote(item.id)}
            title="删除笔记"
            aria-label="删除笔记"
          >
            <TrashIcon size={14} />
          </button>
          {!rightOpen && onToggleRight && (
            <button
              type="button"
              className="sj-icon-btn sj-pane-toggle-embedded"
              onClick={onToggleRight}
              title="展开右侧 AI 面板"
              aria-label="展开右侧 AI 面板"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <rect x="2" y="2.5" width="12" height="11" rx="2" />
                <path d="M10 2.5v11" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {highlightQuery && highlightQuery.trim() && (
        <div className="sj-status-strip is-info">
          <span>已定位关键词：「{highlightQuery.trim()}」</span>
          {onClearHighlight && (
            <button type="button" className="sj-ghost-btn" onClick={onClearHighlight}>
              清除
            </button>
          )}
        </div>
      )}

      {item.status === 'processing' && (
        <div className="sj-status-strip is-info">
          <span className="sj-spinner" />
          <span>{item.summary || '正在解析并转写为双链笔记…'}</span>
        </div>
      )}

      {item.status === 'error' && (
        <div className="sj-status-strip is-danger">
          <span>转写失败：{item.errorMessage || '未知错误'}</span>
          <button type="button" className="sj-ghost-btn" onClick={() => onRetryIngest(item)}>
            重试
          </button>
        </div>
      )}

      <div className="sj-ws-scroll">
        <div className={`sj-editorial-sheet ${viewMode === 'source' ? 'sj-editorial-sheet-edit' : ''}`}>
          {docHero}

          {viewMode === 'wysiwyg' ? (
            <TipTapMarkdownEditor
              noteId={item.id}
              markdown={draftMd}
              allItems={allItems}
              allTags={allTags}
              highlightQuery={highlightQuery}
              onChangeMarkdown={handleTipTapChange}
              onSaveRequest={handleTipTapSaveRequest}
              onOpenWikilink={onOpenWikilink}
              onSendSelectionToAi={(selectedText) =>
                onSendSelectionToAi(selectedText, draftTitle || item.title, item.id)
              }
            />
          ) : (
            <div className="sj-editor-box">
              <textarea
                ref={sourceEditorRef}
                className="sj-md-editor"
                value={draftMd}
                onChange={handleSourceChange}
                onKeyDown={handleSourceKeyDown}
                onBlur={() => {
                  if (dirty) commitSave()
                }}
                spellCheck={false}
                placeholder="使用标准 Obsidian Markdown 编写笔记，输入 [[ 插入双向链接，输入 # 添加标签…"
              />
              {sourceAc && sourceAcMatches.length > 0 && (
                <div
                  className="sj-ac-popover"
                  role="listbox"
                  aria-label={sourceAc.kind === 'wikilink' ? '双向链接补全' : '标签补全'}
                >
                  <div className="sj-ac-head">
                    {sourceAc.kind === 'wikilink' ? '插入 [[双向链接]]' : '插入 #标签'}
                  </div>
                  {sourceAcMatches.map((m, idx) => (
                    <button
                      key={m.key}
                      type="button"
                      className={`sj-ac-row ${idx === sourceAc.index ? 'is-active' : ''}`}
                      onMouseDown={(e) => {
                        e.preventDefault()
                        insertSourceAcChoice(m.insertValue)
                      }}
                    >
                      <span className="sj-ac-title">{m.label}</span>
                      <span className="sj-ac-topic">{m.meta}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {backlinksFooter}
        </div>
      </div>

      {viewMode === 'source' && sourceSelPop && (
        <button
          type="button"
          className="sj-sel-float-btn"
          style={{ left: `${sourceSelPop.x}px`, top: `${sourceSelPop.y}px` }}
          onMouseDown={(e) => {
            e.preventDefault()
            onSendSelectionToAi(sourceSelPop.text, draftTitle || item.title, item.id)
            setSourceSelPop(null)
            window.getSelection()?.removeAllRanges()
          }}
        >
          <SparklesIcon size={12} />
          <span>丢给右侧 AI</span>
        </button>
      )}
    </div>
  )
}
