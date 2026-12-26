/**
 * Distraction-free Obsidian Markdown Editor / Split / Live Preview (`NoteEditorPane.tsx`):
 *   - Clean breadcrumb path (`主页 / 目录 / 文件名.md`)
 *   - Single editable H1 title (renaming updates the actual `.md` file on disk!)
 *   - Clickable `[[wikilink]]` & `![[embed]]` navigation + live `[[` autocomplete popover
 *   - Text-selection floating button `丢给右侧 AI` (works in BOTH preview & editor!)
 *   - Live **反向链接 (Backlinks)** section + inline `.docx`/`.pptx` artifact strip
 *   - Official `@changfenhuang/dsh-genui/embed` renderer for `dsh-ui` blocks
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { MarkdownRich, SparklesIcon, TrashIcon, type CitationTarget, type VisualBlockPayload } from '@deepseek-ai/dsh-app-ui'
import type { BacklinkEntry, ExportRecord, KnowledgeItem, NoteViewMode } from '../types'
import { detectActiveWikilinkTrigger, extractWikilinks, findWikilinkMatches } from '../wikilinks'
import { renderGenuiVisualBlock } from './GenuiVisualBlock'

export interface NoteEditorPaneProps {
  item: KnowledgeItem | null
  markdown: string
  allItems: KnowledgeItem[]
  folders: string[]
  viewMode: NoteViewMode
  backlinks: BacklinkEntry[]
  relatedExports: ExportRecord[]
  highlightQuery?: string | null
  onClearHighlight?: () => void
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

function stripDuplicateLeadingH1(md: string, docTitle: string): string {
  const src = String(md || '').replace(/\r\n/g, '\n')
  const match = /^\s*#\s+([^\n]+)\n*/.exec(src)
  if (!match) return src
  const norm = (s: string) => s.replace(/\s+/g, '').toLowerCase()
  if (norm(match[1].trim()) === norm(docTitle)) {
    return src.slice(match[0].length)
  }
  return src
}

export function NoteEditorPane({
  item,
  markdown,
  allItems,
  folders,
  viewMode,
  backlinks,
  relatedExports,
  highlightQuery,
  onClearHighlight,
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

  const [acState, setAcState] = useState<{ start: number; query: string; index: number } | null>(null)
  const editorRef = useRef<HTMLTextAreaElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [selPop, setSelPop] = useState<{ text: string; x: number; y: number } | null>(null)

  useEffect(() => {
    setDraftTitle(item?.title || '')
    setDraftFolder(item?.topic || '')
    setDraftTags(item?.tags || [])
    setDraftMd(markdown)
    setDirty(false)
    setAcState(null)
    setSelPop(null)
  }, [item?.id, item?.updatedAt, markdown])

  useEffect(() => {
    const q = (highlightQuery || '').trim()
    if (!q || !item) return
    const qLower = q.toLowerCase()
    const timer = window.setTimeout(() => {
      if (viewMode === 'edit' && editorRef.current) {
        const ta = editorRef.current
        const idx = ta.value.toLowerCase().indexOf(qLower)
        if (idx >= 0) {
          ta.focus()
          ta.setSelectionRange(idx, idx + q.length)
        }
        return
      }
      const rootEl = containerRef.current
      if (!rootEl) return
      const proseHost = rootEl.querySelector('.sj-prose-host')
      if (!proseHost) return
      const walker = document.createTreeWalker(proseHost, NodeFilter.SHOW_TEXT)
      let node = walker.nextNode()
      while (node) {
        const txt = node.textContent || ''
        const idx = txt.toLowerCase().indexOf(qLower)
        if (idx >= 0 && node.parentElement) {
          node.parentElement.scrollIntoView({ behavior: 'smooth', block: 'center' })
          try {
            const range = document.createRange()
            range.setStart(node, idx)
            range.setEnd(node, Math.min(txt.length, idx + q.length))
            const sel = window.getSelection()
            sel?.removeAllRanges()
            sel?.addRange(range)
          } catch {
            // ignore selection edge cases
          }
          break
        }
        node = walker.nextNode()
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
        markdown: overrides?.markdown ?? draftMd,
      }
      setDirty(false)
      onSaveNote(next)
    },
    [item, draftTitle, draftFolder, draftTags, draftMd, onSaveNote],
  )

  const acMatches = useMemo(() => {
    if (!acState) return []
    return findWikilinkMatches(allItems, acState.query, item?.id, 7)
  }, [acState, allItems, item?.id])

  const insertWikilink = useCallback(
    (targetTitle: string) => {
      const el = editorRef.current
      if (!acState || !el) return
      const cursor = el.selectionStart ?? draftMd.length
      const before = draftMd.slice(0, acState.start)
      const after = draftMd.slice(cursor)
      const inserted = `[[${targetTitle}]]`
      const nextMd = before + inserted + after
      setDraftMd(nextMd)
      setDirty(true)
      setAcState(null)
      requestAnimationFrame(() => {
        const nextPos = before.length + inserted.length
        el.focus()
        el.setSelectionRange(nextPos, nextPos)
      })
    },
    [acState, draftMd],
  )

  const handleEditorChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value
    setDraftMd(val)
    setDirty(true)
    const trigger = detectActiveWikilinkTrigger(val, e.target.selectionStart ?? val.length)
    setAcState(trigger ? { ...trigger, index: 0 } : null)
  }

  const handleEditorKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
      e.preventDefault()
      commitSave()
      return
    }
    if (acState && acMatches.length > 0) {
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setAcState((s) => (s ? { ...s, index: (s.index + 1) % acMatches.length } : null))
        return
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        setAcState((s) => (s ? { ...s, index: (s.index - 1 + acMatches.length) % acMatches.length } : null))
        return
      }
      if (e.key === 'Enter' || e.key === 'Tab') {
        e.preventDefault()
        const picked = acMatches[acState.index] || acMatches[0]
        if (picked) insertWikilink(picked.title)
        return
      }
      if (e.key === 'Escape') {
        e.preventDefault()
        setAcState(null)
      }
    }
  }

  const handleMouseUpSelection = useCallback(() => {
    const rootEl = containerRef.current
    if (!rootEl || !item) return
    const rectRoot = rootEl.getBoundingClientRect()

    const ta = editorRef.current
    if (ta && document.activeElement === ta) {
      const start = ta.selectionStart ?? 0
      const end = ta.selectionEnd ?? 0
      const selected = ta.value.slice(start, end).trim()
      if (selected.length >= 4) {
        const taRect = ta.getBoundingClientRect()
        setSelPop({
          text: selected,
          x: Math.max(16, Math.min(rectRoot.width - 140, taRect.left - rectRoot.left + 24)),
          y: Math.max(48, taRect.top - rectRoot.top + 8),
        })
        return
      }
    }

    const sel = window.getSelection()
    if (!sel || sel.isCollapsed) {
      setSelPop(null)
      return
    }
    const text = sel.toString().trim()
    if (text.length < 3 || sel.rangeCount === 0) {
      setSelPop(null)
      return
    }
    const range = sel.getRangeAt(0)
    if (!rootEl.contains(range.commonAncestorContainer)) {
      setSelPop(null)
      return
    }
    const r = range.getBoundingClientRect()
    setSelPop({
      text,
      x: Math.max(16, Math.min(rectRoot.width - 148, r.left - rectRoot.left + r.width / 2 - 58)),
      y: Math.max(48, r.top - rectRoot.top - 38),
    })
  }, [item])

  const handleCitationClick = useCallback(
    (citation: CitationTarget) => {
      if (citation.kind === 'note' && citation.noteRef) {
        onOpenWikilink(citation.noteRef)
      }
    },
    [onOpenWikilink],
  )

  const renderVisualBlock = useCallback((payload: VisualBlockPayload, idx: number) => {
    return renderGenuiVisualBlock(payload, idx)
  }, [])

  const outgoingCount = useMemo(() => extractWikilinks(draftMd).length, [draftMd])

  if (!item) return null

  // Normalize Obsidian `![[Embed]]` into clickable `[[Embed]]` for MarkdownRich inline navigation
  const cleanProseMd = stripDuplicateLeadingH1(draftMd, draftTitle || item.title).replace(
    /!\[\[([^\]\n]+)\]\]/g,
    '[[$1]]',
  )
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

  const editorWithAutocomplete = (
    <div className="sj-editor-box">
      <textarea
        ref={editorRef}
        className={`sj-md-editor ${viewMode === 'split' ? 'is-split' : ''}`}
        value={draftMd}
        onChange={handleEditorChange}
        onKeyDown={handleEditorKeyDown}
        onBlur={() => {
          if (dirty) commitSave()
        }}
        spellCheck={false}
        placeholder="使用 Obsidian Markdown 编写笔记，输入 [[ 插入双向链接…"
      />
      {acState && acMatches.length > 0 && (
        <div className="sj-ac-popover" role="listbox" aria-label="双向链接补全">
          <div className="sj-ac-head">插入 [[双向链接]]</div>
          {acMatches.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              className={`sj-ac-row ${idx === acState.index ? 'is-active' : ''}`}
              onMouseDown={(e) => {
                e.preventDefault()
                insertWikilink(m.title)
              }}
            >
              <span className="sj-ac-title">{m.title}</span>
              <span className="sj-ac-topic">{m.topic || '根目录'}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )

  return (
    <div ref={containerRef} className="sj-center-inner" onMouseUp={handleMouseUpSelection}>
      <div className="sj-ctx-bar">
        <div className="sj-ctx-left">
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
          <div className="sj-seg sj-seg-quiet" role="tablist" aria-label="视图模式">
            <button
              type="button"
              className={`sj-seg-btn ${viewMode === 'read' ? 'is-active' : ''}`}
              onClick={() => {
                if (dirty) commitSave()
                onChangeViewMode('read')
              }}
            >
              阅读
            </button>
            <button
              type="button"
              className={`sj-seg-btn ${viewMode === 'split' ? 'is-active' : ''}`}
              onClick={() => {
                if (dirty) commitSave()
                onChangeViewMode('split')
              }}
            >
              双栏
            </button>
            <button
              type="button"
              className={`sj-seg-btn ${viewMode === 'edit' ? 'is-active' : ''}`}
              onClick={() => {
                if (dirty) commitSave()
                onChangeViewMode('edit')
              }}
            >
              编辑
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

      {viewMode === 'read' ? (
        <div className="sj-ws-scroll">
          <div className="sj-editorial-sheet">
            {docHero}
            <div className="sj-prose-host">
              <MarkdownRich
                text={cleanProseMd}
                onCitationClick={handleCitationClick}
                renderVisualBlock={renderVisualBlock}
              />
            </div>
            {backlinksFooter}
          </div>
        </div>
      ) : viewMode === 'edit' ? (
        <div className="sj-ws-scroll">
          <div className="sj-editorial-sheet sj-editorial-sheet-edit">
            {docHero}
            {editorWithAutocomplete}
            {backlinksFooter}
          </div>
        </div>
      ) : (
        <div className="sj-split-container">
          <div className="sj-split-left">
            {docHero}
            {editorWithAutocomplete}
          </div>
          <div className="sj-split-right">
            <div className="sj-split-preview-inner">
              <h1 className="sj-split-preview-h1">{draftTitle || item.title}</h1>
              <div className="sj-prose-host">
                <MarkdownRich
                  text={cleanProseMd}
                  onCitationClick={handleCitationClick}
                  renderVisualBlock={renderVisualBlock}
                />
              </div>
              {backlinksFooter}
            </div>
          </div>
        </div>
      )}

      {selPop && (
        <button
          type="button"
          className="sj-sel-float-btn"
          style={{ left: `${selPop.x}px`, top: `${selPop.y}px` }}
          onMouseDown={(e) => {
            e.preventDefault()
            onSendSelectionToAi(selPop.text, draftTitle || item.title, item.id)
            setSelPop(null)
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
