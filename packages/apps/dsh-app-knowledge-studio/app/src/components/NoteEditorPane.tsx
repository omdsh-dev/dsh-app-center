/**
 * Distraction-free Obsidian Markdown Editor (`NoteEditorPane.tsx`):
 *   - Clean borderless editorial canvas with generous typography (`15px / 1.75`),
 *     crisp metadata bar, and bottom **反向链接 (Backlinks)** card.
 *   - Header converged cleanly: `编辑 / 源码` toggle + quiet `⋯` menu + `删除` icon
 *     (Word & PPT converged into `/` slash commands and right-click Context Menu!).
 *   - Full custom Right-Click Context Menu on the Note Editor pane:
 *     丢给右侧 AI (when selection exists) / 复制 / 插入双向链接 [[ / 切换编辑与源码 /
 *     导出为 Word / 导出为 PPT / 在访达中显示 / 删除笔记.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  ChevronDown,
  ChevronRight,
  Code2,
  Copy,
  Eye,
  FileDown,
  FolderSearch,
  ImagePlus,
  Link2,
  MoreHorizontal,
  PanelLeftOpen,
  Presentation,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react'
import { UiButton, UiSegmented, UiSelect } from 'dsh-app-center-ui'
import type { BacklinkEntry, ExportRecord, KnowledgeItem, NoteViewMode } from '../types'
import type { ResolvedImageResult, ResolvedMediaResult } from '../image-resolver'
import type { ObsidianFrontmatter } from '../wikilinks'
import { detectActiveTagTrigger } from '../markdown-roundtrip'
import { detectActiveWikilinkTrigger, extractWikilinks, findWikilinkMatches } from '../wikilinks'
import { ContextMenu, type ContextMenuEntry } from './ContextMenu'
import {
  TipTapMarkdownEditor,
  type TipTapMarkdownEditorHandle,
} from './TipTapMarkdownEditor'

export interface NoteEditorPaneProps {
  item: KnowledgeItem | null
  markdown: string
  frontmatter?: ObsidianFrontmatter | null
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
  onOpenExternal?: (pathOrUrl: string) => void
  resolveImage?: (rawSrc: string, noteFolder: string) => Promise<ResolvedImageResult | null>
  resolveMedia?: (rawSrc: string, noteFolder: string) => Promise<ResolvedMediaResult | null>
  resolveNoteContent?: (targetName: string) => Promise<{ item: KnowledgeItem; body: string } | null>
  onInsertMediaFiles?: (files: File[]) => Promise<string[]>
  onPickInsertMedia?: () => Promise<string[]>
  onClickTag?: (tag: string) => void
  onRevealNote: (notePath: string) => void
  onCopyText: (text: string, label?: string) => void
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
  frontmatter,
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
  onOpenExternal,
  resolveImage,
  resolveMedia,
  resolveNoteContent,
  onInsertMediaFiles,
  onPickInsertMedia,
  onClickTag,
  onRevealNote,
  onCopyText,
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
  const [propsExpanded, setPropsExpanded] = useState(false)

  const [sourceAc, setSourceAc] = useState<SourceAcState | null>(null)
  const sourceEditorRef = useRef<HTMLTextAreaElement | null>(null)
  const tiptapRef = useRef<TipTapMarkdownEditorHandle | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [sourceSelPop, setSourceSelPop] = useState<{ text: string; x: number; y: number } | null>(null)
  const [ctxMenu, setCtxMenu] = useState<{ x: number; y: number; selectedText: string } | null>(null)

  const draftTitleRef = useRef(draftTitle)
  draftTitleRef.current = draftTitle
  const draftFolderRef = useRef(draftFolder)
  draftFolderRef.current = draftFolder
  const draftTagsRef = useRef(draftTags)
  draftTagsRef.current = draftTags
  const draftMdRef = useRef(draftMd)
  draftMdRef.current = draftMd
  const dirtyRef = useRef(dirty)
  dirtyRef.current = dirty
  const itemRef = useRef(item)
  itemRef.current = item
  const onSaveNoteRef = useRef(onSaveNote)
  onSaveNoteRef.current = onSaveNote
  const autoSaveTimerRef = useRef<number | null>(null)
  const lastSavedKeyRef = useRef<string>('')

  const clearAutoSaveTimer = useCallback(() => {
    if (autoSaveTimerRef.current !== null) {
      window.clearTimeout(autoSaveTimerRef.current)
      autoSaveTimerRef.current = null
    }
  }, [])

  const commitSave = useCallback(
    (overrides?: { title?: string; topic?: string; tags?: string[]; markdown?: string }) => {
      clearAutoSaveTimer()
      const currentItem = itemRef.current
      if (!currentItem) return
      const next = {
        title: (overrides?.title ?? draftTitleRef.current).trim() || currentItem.title,
        topic: overrides?.topic !== undefined ? overrides.topic : draftFolderRef.current,
        tags: overrides?.tags ?? draftTagsRef.current,
        markdown: overrides?.markdown !== undefined ? overrides.markdown : draftMdRef.current,
      }
      const nextKey = `${currentItem.id}\0${next.title}\0${next.topic}\0${next.tags.join(',')}\0${next.markdown}`
      setDirty(false)
      dirtyRef.current = false
      if (nextKey === lastSavedKeyRef.current) return
      lastSavedKeyRef.current = nextKey
      onSaveNoteRef.current(next)
    },
    [clearAutoSaveTimer],
  )

  const scheduleAutoSave = useCallback(() => {
    clearAutoSaveTimer()
    autoSaveTimerRef.current = window.setTimeout(() => {
      autoSaveTimerRef.current = null
      if (dirtyRef.current) {
        commitSave()
      }
    }, 800)
  }, [clearAutoSaveTimer, commitSave])

  useEffect(() => {
    clearAutoSaveTimer()
    const nextTitle = item?.title || ''
    const nextFolder = item?.topic || ''
    const nextTags = item?.tags || []
    setDraftTitle(nextTitle)
    setDraftFolder(nextFolder)
    setDraftTags(nextTags)
    setDraftMd(markdown)
    setDirty(false)
    dirtyRef.current = false
    lastSavedKeyRef.current = item
      ? `${item.id}\0${nextTitle}\0${nextFolder}\0${nextTags.join(',')}\0${markdown}`
      : ''
    setSourceAc(null)
    setSourceSelPop(null)
    setCtxMenu(null)
  }, [clearAutoSaveTimer, item?.id, item?.updatedAt, markdown])

  // Flush any pending debounced edit silently when switching away or unmounting
  useEffect(() => {
    return () => {
      clearAutoSaveTimer()
      if (dirtyRef.current && itemRef.current) {
        const cur = itemRef.current
        const next = {
          title: draftTitleRef.current.trim() || cur.title,
          topic: draftFolderRef.current,
          tags: draftTagsRef.current,
          markdown: draftMdRef.current,
        }
        const nextKey = `${cur.id}\0${next.title}\0${next.topic}\0${next.tags.join(',')}\0${next.markdown}`
        if (nextKey !== lastSavedKeyRef.current) {
          lastSavedKeyRef.current = nextKey
          onSaveNoteRef.current(next)
        }
      }
    }
  }, [clearAutoSaveTimer, item?.id])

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

  const handleTipTapChange = useCallback(
    (nextMd: string) => {
      setDraftMd(nextMd)
      draftMdRef.current = nextMd
      setDirty(true)
      dirtyRef.current = true
      scheduleAutoSave()
    },
    [scheduleAutoSave],
  )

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
      draftMdRef.current = nextMd
      setDirty(true)
      dirtyRef.current = true
      scheduleAutoSave()
      setSourceAc(null)
      requestAnimationFrame(() => {
        const nextPos = before.length + inserted.length
        el.focus()
        el.setSelectionRange(nextPos, nextPos)
      })
    },
    [sourceAc, draftMd],
  )

  const insertMediaRelPaths = useCallback(
    (relPaths: string[]) => {
      if (!relPaths.length) return
      if (viewMode === 'wysiwyg') {
        for (const relPath of relPaths) {
          tiptapRef.current?.insertMediaEmbed(relPath)
        }
        return
      }
      const ta = sourceEditorRef.current
      const embeds = relPaths.map((p) => `![[${p}]]`).join('\n\n')
      if (!ta) {
        const nextMd = `${draftMdRef.current.trimEnd()}\n\n${embeds}\n`
        setDraftMd(nextMd)
        draftMdRef.current = nextMd
        setDirty(true)
        dirtyRef.current = true
        scheduleAutoSave()
        return
      }
      const start = ta.selectionStart ?? draftMdRef.current.length
      const end = ta.selectionEnd ?? draftMdRef.current.length
      const before = draftMdRef.current.slice(0, start)
      const after = draftMdRef.current.slice(end)
      const prefix = before && !before.endsWith('\n') ? '\n\n' : ''
      const suffix = after && !after.startsWith('\n') ? '\n\n' : '\n'
      const nextMd = `${before}${prefix}${embeds}${suffix}${after}`
      setDraftMd(nextMd)
      draftMdRef.current = nextMd
      setDirty(true)
      dirtyRef.current = true
      scheduleAutoSave()
      requestAnimationFrame(() => {
        const pos = before.length + prefix.length + embeds.length
        ta.focus()
        ta.setSelectionRange(pos, pos)
      })
    },
    [scheduleAutoSave, viewMode],
  )

  const handlePickAndInsertMedia = useCallback(async () => {
    if (!onPickInsertMedia) return
    const relPaths = await onPickInsertMedia()
    insertMediaRelPaths(relPaths)
  }, [insertMediaRelPaths, onPickInsertMedia])

  const handleInsertWikilink = useCallback(() => {
    if (viewMode === 'wysiwyg') {
      tiptapRef.current?.insertWikilinkTrigger()
      return
    }
    const ta = sourceEditorRef.current
    if (!ta) return
    const start = ta.selectionStart ?? draftMdRef.current.length
    const end = ta.selectionEnd ?? draftMdRef.current.length
    const before = draftMdRef.current.slice(0, start)
    const after = draftMdRef.current.slice(end)
    const nextMd = `${before}[[${after}`
    setDraftMd(nextMd)
    draftMdRef.current = nextMd
    setDirty(true)
    dirtyRef.current = true
    scheduleAutoSave()
    setSourceAc({ kind: 'wikilink', start, query: '', index: 0 })
    requestAnimationFrame(() => {
      ta.focus()
      ta.setSelectionRange(start + 2, start + 2)
    })
  }, [viewMode])

  const readCurrentSelection = useCallback((): string => {
    if (viewMode === 'source') {
      const ta = sourceEditorRef.current
      if (ta) {
        const s = ta.selectionStart ?? 0
        const e = ta.selectionEnd ?? 0
        if (e > s) return ta.value.slice(s, e).trim()
      }
      return ''
    }
    const fromTipTap = tiptapRef.current?.getSelectedText() || ''
    if (fromTipTap) return fromTipTap
    return window.getSelection?.()?.toString().trim() || ''
  }, [viewMode])

  const handleSourceChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value
    const cursor = e.target.selectionStart ?? val.length
    setDraftMd(val)
    draftMdRef.current = val
    setDirty(true)
    dirtyRef.current = true
    scheduleAutoSave()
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

  const ctxMenuEntries = useMemo<ContextMenuEntry[]>(() => {
    if (!item || !ctxMenu) return []
    const entries: ContextMenuEntry[] = []

    if (ctxMenu.selectedText) {
      entries.push({
        id: 'ed-send-ai',
        label: '丢给右侧 AI',
        icon: <Sparkles size={14} strokeWidth={1.65} />,
        onSelect: () => onSendSelectionToAi(ctxMenu.selectedText, draftTitle || item.title, item.id),
      })
    }

    entries.push(
      {
        id: 'ed-copy',
        label: ctxMenu.selectedText ? '复制选中内容' : '复制全文',
        icon: <Copy size={14} strokeWidth={1.65} />,
        onSelect: () =>
          onCopyText(
            ctxMenu.selectedText || draftMdRef.current,
            ctxMenu.selectedText ? '已复制选中内容' : '已复制笔记全文',
          ),
      },
      {
        id: 'ed-wikilink',
        label: '插入双向链接 [[',
        icon: <Link2 size={14} strokeWidth={1.65} />,
        onSelect: handleInsertWikilink,
      },
      ...(onPickInsertMedia
        ? [
            {
              id: 'ed-insert-media',
              label: '插入图片 / 音视频 / PDF…',
              icon: <ImagePlus size={14} strokeWidth={1.65} />,
              onSelect: () => {
                void handlePickAndInsertMedia()
              },
            } as ContextMenuEntry,
          ]
        : []),
      {
        id: 'ed-toggle-mode',
        label: viewMode === 'wysiwyg' ? '切换为源码模式' : '切换为编辑模式',
        icon:
          viewMode === 'wysiwyg' ? (
            <Code2 size={14} strokeWidth={1.65} />
          ) : (
            <Eye size={14} strokeWidth={1.65} />
          ),
        onSelect: () => {
          if (dirtyRef.current) commitSave()
          onChangeViewMode(viewMode === 'wysiwyg' ? 'source' : 'wysiwyg')
        },
      },
      { type: 'separator', id: 'ed-sep-export' },
      {
        id: 'ed-export-word',
        label: '导出为 Word',
        icon: <FileDown size={14} strokeWidth={1.65} />,
        onSelect: () => onExportNoteAs(item, 'docx'),
      },
      {
        id: 'ed-export-ppt',
        label: '导出为 PPT',
        icon: <Presentation size={14} strokeWidth={1.65} />,
        onSelect: () => onExportNoteAs(item, 'pptx'),
      },
      {
        id: 'ed-reveal',
        label: '在访达中显示',
        icon: <FolderSearch size={14} strokeWidth={1.65} />,
        onSelect: () => onRevealNote(item.notePath),
      },
      { type: 'separator', id: 'ed-sep-del' },
      {
        id: 'ed-delete',
        label: '删除笔记',
        icon: <Trash2 size={14} strokeWidth={1.65} />,
        danger: true,
        onSelect: () => onDeleteNote(item.id),
      },
    )

    return entries
  }, [
    commitSave,
    ctxMenu,
    draftTitle,
    handleInsertWikilink,
    handlePickAndInsertMedia,
    item,
    onChangeViewMode,
    onCopyText,
    onDeleteNote,
    onExportNoteAs,
    onPickInsertMedia,
    onRevealNote,
    onSendSelectionToAi,
    viewMode,
  ])

  const frontmatterRows = useMemo(() => {
    const rows: Array<{ key: string; value: string }> = []
    if (!frontmatter) return rows
    if (frontmatter.aliases?.length) rows.push({ key: 'aliases', value: frontmatter.aliases.join(', ') })
    if (frontmatter.created) rows.push({ key: 'created', value: frontmatter.created })
    if (frontmatter.updated) rows.push({ key: 'updated', value: frontmatter.updated })
    if (frontmatter.source) rows.push({ key: 'source', value: frontmatter.source })
    if (frontmatter.attachment) rows.push({ key: 'attachment', value: frontmatter.attachment })
    if (frontmatter.summary) rows.push({ key: 'summary', value: frontmatter.summary })
    if (frontmatter.extra) {
      for (const [k, v] of Object.entries(frontmatter.extra)) {
        rows.push({ key: k, value: Array.isArray(v) ? v.join(', ') : String(v) })
      }
    }
    return rows
  }, [frontmatter])

  if (!item) return null

  const folderOptions = Array.from(new Set(['', ...folders, draftFolder])).sort((a, b) =>
    a.localeCompare(b, 'zh-CN'),
  )

  const docHero = (
    <header className="sj-doc-hero">
      <input
        type="text"
        className="sj-hero-title-input"
        value={draftTitle}
        onChange={(e) => {
          setDraftTitle(e.target.value)
          draftTitleRef.current = e.target.value
          setDirty(true)
          dirtyRef.current = true
          scheduleAutoSave()
        }}
        onBlur={() => {
          if (dirtyRef.current) commitSave()
        }}
        placeholder="输入笔记标题…"
        aria-label="笔记标题"
      />
      <div className="sj-hero-meta-bar">
        <div className="sj-inline-tags">
          {draftTags.map((t, idx) => (
            <span key={`${t}-${idx}`} className="sj-inline-tag">
              <button
                type="button"
                className="sj-inline-tag-label"
                onClick={() => onClickTag?.(t)}
                title={`按标签 #${t} 筛选`}
              >
                #{t}
              </button>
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
                <X size={11} strokeWidth={1.8} />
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
          {(item.attachmentPath || item.sourceRef) && (
            <>
              <span className="sj-fact-dot">·</span>
              <button
                type="button"
                className="sj-source-link"
                onClick={() => onOpenSource(item)}
                title={item.attachmentPath || item.sourceRef}
              >
                {item.attachmentPath
                  ? `原件：${item.attachmentPath.replace(/^attachments\//, '')}`
                  : item.sourceFileName || item.notePath}
              </button>
            </>
          )}
        </div>
      </div>

      {frontmatterRows.length > 0 && (
        <div className="sj-props-bar">
          <button
            type="button"
            className="sj-props-toggle"
            aria-expanded={propsExpanded}
            onClick={() => setPropsExpanded((v) => !v)}
          >
            {propsExpanded ? <ChevronDown size={12} strokeWidth={1.8} /> : <ChevronRight size={12} strokeWidth={1.8} />}
            <SlidersHorizontal size={11.5} strokeWidth={1.75} />
            <span>文档属性 (YAML)</span>
            <span className="sj-props-count dui-num">{frontmatterRows.length}</span>
          </button>
          {propsExpanded && (
            <div className="sj-props-grid">
              {frontmatterRows.map((row) => (
                <div key={row.key} className="sj-props-row">
                  <span className="sj-props-key">{row.key}</span>
                  <span className="sj-props-val" title={row.value}>
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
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
    <div
      ref={containerRef}
      className="sj-center-inner sj-note-surface"
      onMouseUp={handleSourceMouseUp}
      onContextMenu={(e) => {
        const target = e.target as HTMLElement | null
        if (target?.closest('.sj-ctx-bar input, .sj-ctx-bar .dui-ui-select')) return
        e.preventDefault()
        setCtxMenu({ x: e.clientX, y: e.clientY, selectedText: readCurrentSelection() })
      }}
    >
      <div className="sj-ctx-bar sj-note-ctx-bar">
        <div className="sj-ctx-left">
          {!leftOpen && onToggleLeft && (
            <button
              type="button"
              className="sj-icon-btn sj-pane-toggle-embedded"
              onClick={onToggleLeft}
              title="展开目录栏"
              aria-label="展开目录栏"
            >
              <PanelLeftOpen size={14} strokeWidth={1.7} />
            </button>
          )}
          <button type="button" className="sj-ghost-btn" onClick={onGoHome}>
            主页
          </button>
          <span className="sj-crumb-sep">/</span>
          <UiSelect
            size="sm"
            className="sj-crumb-select"
            value={draftFolder}
            ariaLabel="所属目录"
            options={folderOptions.map((f) => ({ value: f, label: f || '根目录' }))}
            onChange={(nextFolder) => {
              setDraftFolder(nextFolder)
              commitSave({ topic: nextFolder })
            }}
          />
          <span className="sj-crumb-sep">/</span>
          <span className="sj-crumb-title" title={draftTitle || item.title}>
            {draftTitle || item.title}
          </span>
        </div>

        <div className="sj-ctx-right">
          {onPickInsertMedia && (
            <UiButton
              variant="ghost"
              size="xs"
              icon={<ImagePlus size={13.5} strokeWidth={1.75} />}
              onClick={() => void handlePickAndInsertMedia()}
              title="插入本地图片、音频、视频或 PDF 到当前笔记（也支持直接粘贴图片或拖拽文件到正文）"
              aria-label="插入图片或媒体"
            >
              插入媒体
            </UiButton>
          )}
          {/* Clean 2-way toggle: WYSIWYG (default) <-> Pure Markdown Source */}
          <UiSegmented
            size="sm"
            ariaLabel="编辑模式"
            value={viewMode}
            onChange={(id) => {
              if (dirty) commitSave()
              onChangeViewMode(id as NoteViewMode)
            }}
            items={[
              { id: 'wysiwyg', label: '编辑' },
              { id: 'source', label: '源码' },
            ]}
          />
          <UiButton
            variant="ghost"
            size="xs"
            iconOnly
            icon={<MoreHorizontal size={15} strokeWidth={1.7} />}
            title="更多操作（导出、插入双链、删除等）"
            aria-label="更多操作"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect()
              setCtxMenu({
                x: rect.right - 160,
                y: rect.bottom + 6,
                selectedText: readCurrentSelection(),
              })
            }}
          />
          {!rightOpen && onToggleRight && (
            <UiButton
              variant="ghost"
              size="xs"
              icon={<Sparkles size={13.5} strokeWidth={1.75} aria-hidden="true" />}
              onClick={onToggleRight}
              title="打开 AI 助手"
              aria-label="打开 AI 助手"
            >
              AI 助手
            </UiButton>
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

      <div className="sj-ws-scroll sj-note-scroll">
        <div className={`sj-editorial-sheet ${viewMode === 'source' ? 'sj-editorial-sheet-edit' : ''}`}>
          {docHero}

          {viewMode === 'wysiwyg' ? (
            <TipTapMarkdownEditor
              ref={tiptapRef}
              noteId={item.id}
              markdown={draftMd}
              allItems={allItems}
              allTags={allTags}
              highlightQuery={highlightQuery}
              resolveImage={
                resolveImage ? (rawSrc) => resolveImage(rawSrc, item.topic || '') : undefined
              }
              resolveMedia={
                resolveMedia ? (rawSrc) => resolveMedia(rawSrc, item.topic || '') : undefined
              }
              resolveNoteContent={resolveNoteContent}
              onInsertMediaFiles={onInsertMediaFiles}
              onCopyText={onCopyText}
              onOpenExternal={onOpenExternal}
              onClickTag={onClickTag}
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
          <Sparkles size={12} strokeWidth={1.8} />
          <span>丢给右侧 AI</span>
        </button>
      )}

      <ContextMenu
        open={Boolean(ctxMenu)}
        x={ctxMenu?.x ?? 0}
        y={ctxMenu?.y ?? 0}
        entries={ctxMenuEntries}
        ariaLabel="笔记编辑器快捷菜单"
        onClose={() => setCtxMenu(null)}
      />
    </div>
  )
}
