/**
 * TipTap v3 WYSIWYG Obsidian Markdown Editor (`TipTapMarkdownEditor.tsx`):
 *   - Mature TipTap + ProseMirror + `tiptap-markdown` with lossless Obsidian Markdown round-trip
 *     (headings, bold/italic/strike, bullet/ordered/task lists, code blocks, blockquotes,
 *      tables, links, `[[wikilinks]]`, `[[Note|Alias]]`, `![[embed]]`, inline `#tags`).
 *   - Custom `WikiLink` inline atom node: interactive click-to-open/create pill + `[[` input rule
 *     + live caret-anchored `[[` wikilink autocomplete popover.
 *   - Inline `#tag` visual pill decoration (editable text, zero escaping) + `#` tag autocomplete.
 *   - Custom `GenuiCodeBlock` ReactNodeView: renders ```` ```dsh-ui ```` fences live via
 *     `<GenuiVisualBlock>` with a quiet source/preview toggle inside the block.
 *   - Calm formatting toolbar + floating selection action bar preserving `丢给右侧 AI`.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { InputRule, Node as TiptapNode, Extension, mergeAttributes } from '@tiptap/core'
import CodeBlock from '@tiptap/extension-code-block'
import Link from '@tiptap/extension-link'
import Placeholder from '@tiptap/extension-placeholder'
import { Table } from '@tiptap/extension-table'
import TableCell from '@tiptap/extension-table-cell'
import TableHeader from '@tiptap/extension-table-header'
import TableRow from '@tiptap/extension-table-row'
import TaskItem from '@tiptap/extension-task-item'
import TaskList from '@tiptap/extension-task-list'
import { Plugin, PluginKey } from '@tiptap/pm/state'
import { Decoration, DecorationSet } from '@tiptap/pm/view'
import {
  EditorContent,
  NodeViewContent,
  NodeViewWrapper,
  ReactNodeViewRenderer,
  useEditor,
  useEditorState,
  type ReactNodeViewProps,
} from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { Markdown } from 'tiptap-markdown'
import { SparklesIcon } from '@deepseek-ai/dsh-app-ui'
import type { KnowledgeItem } from '../types'
import {
  detectActiveTagTrigger,
  extractInlineTagRanges,
  postprocessObsidianMarkdown,
  preprocessObsidianMarkdown,
} from '../markdown-roundtrip'
import { detectActiveWikilinkTrigger, findWikilinkMatches, resolveWikilinkTarget } from '../wikilinks'
import { GenuiVisualBlock } from './GenuiVisualBlock'

export interface TipTapMarkdownEditorProps {
  noteId: string
  markdown: string
  allItems: KnowledgeItem[]
  allTags: Array<{ tag: string; count: number }>
  highlightQuery?: string | null
  onChangeMarkdown: (nextMd: string) => void
  onSaveRequest: (currentMd: string) => void
  onOpenWikilink: (targetName: string) => void
  onSendSelectionToAi: (selectedText: string) => void
}

interface MarkdownSerializerLike {
  write: (text: string) => void
  text: (text: string, escape?: boolean) => void
  ensureNewLine: () => void
  closeBlock: (node: unknown) => void
}

interface ProseMirrorNodeLike {
  attrs: Record<string, unknown>
  textContent: string
}

interface MarkdownStorageShape {
  markdown?: {
    getMarkdown?: () => string
  }
}

/**
 * Custom ReactNodeView for CodeBlock:
 *   - Renders ```` ```dsh-ui ```` fences live via `<GenuiVisualBlock>` with a quiet toggle
 *     to inspect/edit the raw JSON spec right in place.
 *   - Renders all other fenced code blocks as calm editable `<pre><code>` blocks.
 */
function GenuiCodeBlockView({ node, updateAttributes }: ReactNodeViewProps) {
  const language = String(node.attrs.language || '').trim()
  const isGenui = language.toLowerCase() === 'dsh-ui'
  const [showSource, setShowSource] = useState(false)
  const rawContent = node.textContent || ''

  if (isGenui) {
    return (
      <NodeViewWrapper className="sj-tt-genui-wrap" data-language="dsh-ui">
        <div className="sj-tt-genui-head" contentEditable={false}>
          <span className="sj-tt-genui-badge">GenUI 可视化</span>
          <button
            type="button"
            className="sj-tt-genui-toggle"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => setShowSource((v) => !v)}
          >
            {showSource ? '预览视图' : '编辑源码'}
          </button>
        </div>
        {!showSource && (
          <div className="sj-tt-genui-preview" contentEditable={false}>
            <GenuiVisualBlock
              payload={{ kind: 'dsh-ui', content: rawContent, closed: true, title: 'GenUI 可视化' }}
            />
          </div>
        )}
        <pre className={`sj-tt-codeblock sj-tt-genui-src ${showSource ? '' : 'is-hidden'}`}>
          <NodeViewContent<'code'> as="code" />
        </pre>
      </NodeViewWrapper>
    )
  }

  return (
    <NodeViewWrapper className="sj-tt-code-wrap">
      <div className="sj-tt-code-head" contentEditable={false}>
        <input
          type="text"
          className="sj-tt-code-lang-input"
          value={language}
          placeholder="plain"
          aria-label="代码块语言"
          onChange={(e) => updateAttributes({ language: e.target.value.trim() })}
        />
      </div>
      <pre className="sj-tt-codeblock">
        <NodeViewContent<'code'> as="code" />
      </pre>
    </NodeViewWrapper>
  )
}

const CodeBlockWithGenui = CodeBlock.extend({
  addNodeView() {
    return ReactNodeViewRenderer(GenuiCodeBlockView)
  },
  addStorage() {
    return {
      markdown: {
        serialize(state: MarkdownSerializerLike, node: ProseMirrorNodeLike) {
          const lang = typeof node.attrs.language === 'string' ? node.attrs.language : ''
          state.write('```' + lang + '\n')
          state.text(node.textContent, false)
          state.ensureNewLine()
          state.write('```')
          state.closeBlock(node)
        },
        parse: {
          setup(markdownit: { set: (opts: Record<string, unknown>) => void }) {
            markdownit.set({
              langPrefix: (this as { options?: { languageClassPrefix?: string } }).options?.languageClassPrefix ?? 'language-',
            })
          },
          updateDOM(element: HTMLElement) {
            element.innerHTML = element.innerHTML.replace(/\n<\/code><\/pre>/g, '</code></pre>')
          },
        },
      },
    }
  },
})

/**
 * Custom Obsidian `[[Target]]` / `[[Target|Alias]]` / `![[Embed]]` inline atom Node.
 * Clicking a pill opens or creates the linked note immediately.
 */
const WikiLinkNode = TiptapNode.create<{
  onOpenWikilink?: (target: string) => void
  isResolved?: (target: string) => boolean
}>({
  name: 'wikilink',
  group: 'inline',
  inline: true,
  atom: true,
  selectable: true,

  addOptions() {
    return {
      onOpenWikilink: undefined,
      isResolved: undefined,
    }
  },

  addAttributes() {
    return {
      target: {
        default: '',
        parseHTML: (el) => el.getAttribute('data-wikilink') || el.textContent || '',
      },
      alias: {
        default: '',
        parseHTML: (el) => el.getAttribute('data-alias') || '',
      },
      embed: {
        default: false,
        parseHTML: (el) => el.getAttribute('data-embed') === 'true',
      },
    }
  },

  parseHTML() {
    return [{ tag: 'span[data-wikilink]' }]
  },

  renderHTML({ HTMLAttributes }) {
    const target = String(HTMLAttributes.target || '')
    const alias = String(HTMLAttributes.alias || '')
    const embed = Boolean(HTMLAttributes.embed)
    const display = alias || target
    const resolved = this.options.isResolved ? this.options.isResolved(target) : true
    return [
      'span',
      mergeAttributes({
        'data-wikilink': target,
        'data-alias': alias,
        'data-embed': embed ? 'true' : 'false',
        class: `sj-wikilink-pill ${resolved ? 'is-resolved' : 'is-unresolved'} ${embed ? 'is-embed' : ''}`,
        title: resolved ? `打开笔记「${target}」` : `点击新建并打开「${target}」`,
      }),
      display,
    ]
  },

  renderText({ node }) {
    const target = String(node.attrs.target || '')
    const alias = String(node.attrs.alias || '')
    const embed = Boolean(node.attrs.embed)
    return `${embed ? '!' : ''}[[${target}${alias ? '|' + alias : ''}]]`
  },

  addInputRules() {
    return [
      new InputRule({
        find: /(!)?\[\[([^\]|\n]+?)(?:\|([^\]\n]+?))?\]\]$/,
        handler: ({ state, range, match }) => {
          const embed = Boolean(match[1])
          const target = (match[2] || '').trim()
          const alias = (match[3] || '').trim()
          if (!target) return
          const node = this.type.create({ target, alias, embed })
          state.tr.replaceWith(range.from, range.to, node)
        },
      }),
    ]
  },

  addStorage() {
    return {
      markdown: {
        serialize(state: MarkdownSerializerLike, node: ProseMirrorNodeLike) {
          const target = String(node.attrs.target || '').trim()
          const alias = String(node.attrs.alias || '').trim()
          const embed = Boolean(node.attrs.embed)
          state.write(`${embed ? '!' : ''}[[${target}${alias ? '|' + alias : ''}]]`)
        },
      },
    }
  },
})

const inlineTagPluginKey = new PluginKey('suiji-inline-tags')

/**
 * ProseMirror Decoration plugin that visually styles inline `#tags` as calm pills
 * while keeping them 100% native editable plain text in Markdown.
 */
const InlineTagDecoration = Extension.create({
  name: 'inlineTagDecoration',
  addProseMirrorPlugins() {
    return [
      new Plugin({
        key: inlineTagPluginKey,
        props: {
          decorations(state) {
            const decos: Decoration[] = []
            state.doc.descendants((node, pos) => {
              if (node.type.name === 'codeBlock') return false
              if (!node.isText || !node.text) return
              if (node.marks.some((m) => m.type.name === 'code' || m.type.name === 'link')) return
              const ranges = extractInlineTagRanges(node.text)
              for (const r of ranges) {
                decos.push(
                  Decoration.inline(pos + r.from, pos + r.to, {
                    class: 'sj-inline-tag-deco',
                    'data-tag': r.tag,
                  }),
                )
              }
            })
            return DecorationSet.create(state.doc, decos)
          },
        },
      }),
    ]
  },
})

type AutocompleteState =
  | { kind: 'wikilink'; rangeFrom: number; rangeTo: number; query: string; index: number; x: number; y: number }
  | { kind: 'tag'; rangeFrom: number; rangeTo: number; query: string; index: number; x: number; y: number }

export function TipTapMarkdownEditor({
  noteId,
  markdown,
  allItems,
  allTags,
  highlightQuery,
  onChangeMarkdown,
  onSaveRequest,
  onOpenWikilink,
  onSendSelectionToAi,
}: TipTapMarkdownEditorProps) {
  const hostRef = useRef<HTMLDivElement | null>(null)
  const lastEmittedMdRef = useRef<string>(markdown)
  const lastNoteIdRef = useRef<string>(noteId)
  const allItemsRef = useRef(allItems)
  allItemsRef.current = allItems
  const onOpenWikilinkRef = useRef(onOpenWikilink)
  onOpenWikilinkRef.current = onOpenWikilink
  const onChangeRef = useRef(onChangeMarkdown)
  onChangeRef.current = onChangeMarkdown
  const onSaveRef = useRef(onSaveRequest)
  onSaveRef.current = onSaveRequest

  const [acState, setAcState] = useState<AutocompleteState | null>(null)
  const acStateRef = useRef<AutocompleteState | null>(null)
  acStateRef.current = acState

  const [selBar, setSelBar] = useState<{ text: string; x: number; y: number } | null>(null)

  const acMatches = useMemo<Array<{ key: string; label: string; meta: string; rawTag?: string }>>(() => {
    if (!acState) return []
    if (acState.kind === 'wikilink') {
      return findWikilinkMatches(allItems, acState.query, noteId, 7).map((it) => ({
        key: it.id,
        label: it.title,
        meta: it.topic || '根目录',
      }))
    }
    const q = acState.query.trim().toLowerCase()
    return allTags
      .filter((t) => (!q ? true : t.tag.toLowerCase().includes(q)))
      .slice(0, 7)
      .map((t) => ({
        key: t.tag,
        label: `#${t.tag}`,
        meta: `${t.count} 篇`,
        rawTag: t.tag,
      }))
  }, [acState, allItems, allTags, noteId])

  const acMatchesRef = useRef(acMatches)
  acMatchesRef.current = acMatches

  const getCleanMarkdown = useCallback((ed: { storage: unknown } | null): string => {
    if (!ed) return ''
    const raw = (ed.storage as MarkdownStorageShape).markdown?.getMarkdown?.() ?? ''
    return postprocessObsidianMarkdown(raw)
  }, [])

  const applyAutocompleteChoice = useCallback(
    (ed: ReturnType<typeof useEditor>, state: AutocompleteState, choiceLabel?: string) => {
      if (!ed) return
      if (state.kind === 'wikilink') {
        const target = (choiceLabel || state.query).trim()
        if (!target) {
          setAcState(null)
          return
        }
        ed.chain()
          .focus()
          .deleteRange({ from: state.rangeFrom, to: state.rangeTo })
          .insertContent([
            { type: 'wikilink', attrs: { target, alias: '', embed: false } },
            { type: 'text', text: ' ' },
          ])
          .run()
        setAcState(null)
        return
      }
      const tag = (choiceLabel || state.query).replace(/^#/, '').trim()
      if (!tag) {
        setAcState(null)
        return
      }
      ed.chain()
        .focus()
        .deleteRange({ from: state.rangeFrom, to: state.rangeTo })
        .insertContent(`#${tag} `)
        .run()
      setAcState(null)
    },
    [],
  )

  const editor = useEditor(
    {
      immediatelyRender: true,
      shouldRerenderOnTransaction: false,
      extensions: [
        StarterKit.configure({
          link: false,
          codeBlock: false,
        }),
        CodeBlockWithGenui,
        Link.configure({
          openOnClick: false,
          autolink: true,
          HTMLAttributes: {
            class: 'sj-tt-link',
            rel: 'noopener noreferrer',
          },
        }),
        Placeholder.configure({
          placeholder: '开始写作… 支持 Markdown 快捷输入，输入 [[ 插入双向链接，输入 # 添加标签',
        }),
        TaskList,
        TaskItem.configure({ nested: true }),
        Table.configure({ resizable: false }),
        TableRow,
        TableHeader,
        TableCell,
        WikiLinkNode.configure({
          onOpenWikilink: (target) => onOpenWikilinkRef.current(target),
          isResolved: (target) => Boolean(resolveWikilinkTarget(allItemsRef.current, target)),
        }),
        InlineTagDecoration,
        Markdown.configure({
          html: true,
          tightLists: true,
          bulletListMarker: '-',
          linkify: false,
          breaks: false,
          transformPastedText: true,
          transformCopiedText: true,
        }),
      ],
      content: preprocessObsidianMarkdown(markdown),
      editorProps: {
        attributes: {
          class: 'sj-tt-prose',
          spellcheck: 'false',
        },
        handleClick: (_view, _pos, event) => {
          const targetEl = event.target as HTMLElement | null
          const wikiEl = targetEl?.closest?.('[data-wikilink]') as HTMLElement | null
          if (wikiEl) {
            const targetName = wikiEl.getAttribute('data-wikilink') || ''
            if (targetName) {
              event.preventDefault()
              event.stopPropagation()
              onOpenWikilinkRef.current(targetName)
              return true
            }
          }
          const linkEl = targetEl?.closest?.('a[href]') as HTMLAnchorElement | null
          if (linkEl && (event.metaKey || event.ctrlKey || linkEl.getAttribute('href')?.startsWith('http'))) {
            const href = linkEl.getAttribute('href') || ''
            if (href) {
              event.preventDefault()
              if (window.DSHApp?.system?.openExternal) {
                void window.DSHApp.system.openExternal(href).catch(() => {})
              } else {
                window.open(href, '_blank', 'noopener,noreferrer')
              }
              return true
            }
          }
          return false
        },
        handleKeyDown: (_view, event) => {
          if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 's') {
            event.preventDefault()
            const md = getCleanMarkdown(editorRef.current)
            lastEmittedMdRef.current = md
            onSaveRef.current(md)
            return true
          }
          const curAc = acStateRef.current
          if (!curAc) return false
          const list = acMatchesRef.current
          if (event.key === 'Escape') {
            event.preventDefault()
            setAcState(null)
            return true
          }
          if (event.key === 'ArrowDown' && list.length > 0) {
            event.preventDefault()
            setAcState((prev) => (prev ? { ...prev, index: (prev.index + 1) % list.length } : null))
            return true
          }
          if (event.key === 'ArrowUp' && list.length > 0) {
            event.preventDefault()
            setAcState((prev) => (prev ? { ...prev, index: (prev.index - 1 + list.length) % list.length } : null))
            return true
          }
          if (event.key === 'Enter' || event.key === 'Tab') {
            const picked = list[curAc.index] || list[0]
            if (picked) {
              event.preventDefault()
              applyAutocompleteChoice(
                editorRef.current,
                curAc,
                curAc.kind === 'tag' ? picked.rawTag || picked.label : picked.label,
              )
              return true
            }
            if (curAc.kind === 'wikilink' && curAc.query.trim()) {
              event.preventDefault()
              applyAutocompleteChoice(editorRef.current, curAc, curAc.query.trim())
              return true
            }
          }
          return false
        },
      },
      onUpdate: ({ editor: ed }) => {
        const md = getCleanMarkdown(ed)
        lastEmittedMdRef.current = md
        onChangeRef.current(md)
        updateTriggersAndSelection(ed)
      },
      onSelectionUpdate: ({ editor: ed }) => {
        updateTriggersAndSelection(ed)
      },
      onBlur: ({ editor: ed }) => {
        const md = getCleanMarkdown(ed)
        if (md !== lastEmittedMdRef.current) {
          lastEmittedMdRef.current = md
          onChangeRef.current(md)
        }
        onSaveRef.current(md)
        // Small delay so autocomplete click registers cleanly before closing
        window.setTimeout(() => {
          if (!hostRef.current?.contains(document.activeElement)) {
            setAcState(null)
          }
        }, 120)
      },
    },
    [],
  )

  const editorRef = useRef(editor)
  editorRef.current = editor

  const updateTriggersAndSelection = useCallback((ed: ReturnType<typeof useEditor>) => {
    if (!ed || !hostRef.current) return
    const { selection } = ed.state
    const { from, to, empty } = selection
    const hostRect = hostRef.current.getBoundingClientRect()

    // 1. Floating selection bar (quick format + 丢给右侧 AI)
    if (!empty) {
      const selectedText = ed.state.doc.textBetween(from, to, '\n').trim()
      if (selectedText.length >= 2) {
        try {
          const startCoords = ed.view.coordsAtPos(from)
          const endCoords = ed.view.coordsAtPos(to)
          const midX = (startCoords.left + endCoords.right) / 2 - hostRect.left
          const topY = Math.min(startCoords.top, endCoords.top) - hostRect.top - 42
          setSelBar({
            text: selectedText,
            x: Math.max(12, Math.min(hostRect.width - 252, midX - 118)),
            y: Math.max(8, topY),
          })
        } catch {
          setSelBar(null)
        }
      } else {
        setSelBar(null)
      }
      setAcState(null)
      return
    }

    setSelBar(null)

    // 2. Caret-anchored `[[` wikilink & `#` tag autocomplete triggers
    const $pos = selection.$from
    if ($pos.parent.type.name === 'codeBlock') {
      setAcState(null)
      return
    }
    const textBefore = $pos.parent.textBetween(0, $pos.parentOffset, '\uFFFC', '\uFFFC')
    const blockStartPos = from - $pos.parentOffset

    const wikiTrig = detectActiveWikilinkTrigger(textBefore, textBefore.length)
    if (wikiTrig) {
      try {
        const coords = ed.view.coordsAtPos(from)
        setAcState((prev) => ({
          kind: 'wikilink',
          rangeFrom: blockStartPos + wikiTrig.start,
          rangeTo: from,
          query: wikiTrig.query,
          index: prev?.kind === 'wikilink' && prev.query === wikiTrig.query ? prev.index : 0,
          x: Math.max(8, Math.min(hostRect.width - 292, coords.left - hostRect.left)),
          y: Math.max(36, coords.bottom - hostRect.top + 6),
        }))
      } catch {
        setAcState(null)
      }
      return
    }

    const tagTrig = detectActiveTagTrigger(textBefore, textBefore.length)
    if (tagTrig) {
      try {
        const coords = ed.view.coordsAtPos(from)
        setAcState((prev) => ({
          kind: 'tag',
          rangeFrom: blockStartPos + tagTrig.start,
          rangeTo: from,
          query: tagTrig.query,
          index: prev?.kind === 'tag' && prev.query === tagTrig.query ? prev.index : 0,
          x: Math.max(8, Math.min(hostRect.width - 248, coords.left - hostRect.left)),
          y: Math.max(36, coords.bottom - hostRect.top + 6),
        }))
      } catch {
        setAcState(null)
      }
      return
    }

    setAcState(null)
  }, [])

  // Sync external note switch or external markdown change into TipTap without cursor-jump loops
  useEffect(() => {
    if (!editor) return
    const noteChanged = lastNoteIdRef.current !== noteId
    const externallyChanged = markdown !== lastEmittedMdRef.current
    if (!noteChanged && !externallyChanged) return
    lastNoteIdRef.current = noteId
    lastEmittedMdRef.current = markdown
    setAcState(null)
    setSelBar(null)
    editor.commands.setContent(preprocessObsidianMarkdown(markdown), { emitUpdate: false })
  }, [editor, noteId, markdown])

  // Highlight query locator inside TipTap prose
  useEffect(() => {
    const q = (highlightQuery || '').trim()
    if (!q || !hostRef.current) return
    const qLower = q.toLowerCase()
    const timer = window.setTimeout(() => {
      const prose = hostRef.current?.querySelector('.sj-tt-prose')
      if (!prose) return
      const walker = document.createTreeWalker(prose, NodeFilter.SHOW_TEXT)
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
            // ignore
          }
          break
        }
        node = walker.nextNode()
      }
    }, 90)
    return () => window.clearTimeout(timer)
  }, [highlightQuery, noteId, markdown])

  // Track active formatting marks cleanly via useEditorState
  const fmt = useEditorState({
    editor,
    selector: ({ editor: ed }) => {
      if (!ed) {
        return {
          h1: false,
          h2: false,
          h3: false,
          bold: false,
          italic: false,
          strike: false,
          code: false,
          bulletList: false,
          orderedList: false,
          taskList: false,
          blockquote: false,
          codeBlock: false,
          inTable: false,
        }
      }
      return {
        h1: ed.isActive('heading', { level: 1 }),
        h2: ed.isActive('heading', { level: 2 }),
        h3: ed.isActive('heading', { level: 3 }),
        bold: ed.isActive('bold'),
        italic: ed.isActive('italic'),
        strike: ed.isActive('strike'),
        code: ed.isActive('code'),
        bulletList: ed.isActive('bulletList'),
        orderedList: ed.isActive('orderedList'),
        taskList: ed.isActive('taskList'),
        blockquote: ed.isActive('blockquote'),
        codeBlock: ed.isActive('codeBlock'),
        inTable: ed.isActive('table'),
      }
    },
  })

  return (
    <div ref={hostRef} className="sj-tt-host">
      {/* Subtle, calm formatting toolbar */}
      <div className="sj-tt-toolbar" role="toolbar" aria-label="Markdown 格式工具栏">
        <div className="sj-tt-tb-group">
          <button
            type="button"
            className={`sj-tt-tb-btn ${fmt?.h1 ? 'is-active' : ''}`}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => editor?.chain().focus().toggleHeading({ level: 1 }).run()}
            title="一级标题"
          >
            H1
          </button>
          <button
            type="button"
            className={`sj-tt-tb-btn ${fmt?.h2 ? 'is-active' : ''}`}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}
            title="二级标题"
          >
            H2
          </button>
          <button
            type="button"
            className={`sj-tt-tb-btn ${fmt?.h3 ? 'is-active' : ''}`}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()}
            title="三级标题"
          >
            H3
          </button>
        </div>

        <span className="sj-tt-tb-sep" aria-hidden="true" />

        <div className="sj-tt-tb-group">
          <button
            type="button"
            className={`sj-tt-tb-btn ${fmt?.bold ? 'is-active' : ''}`}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => editor?.chain().focus().toggleBold().run()}
            title="加粗 (⌘B)"
          >
            <strong>B</strong>
          </button>
          <button
            type="button"
            className={`sj-tt-tb-btn ${fmt?.italic ? 'is-active' : ''}`}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => editor?.chain().focus().toggleItalic().run()}
            title="斜体 (⌘I)"
          >
            <em>I</em>
          </button>
          <button
            type="button"
            className={`sj-tt-tb-btn ${fmt?.strike ? 'is-active' : ''}`}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => editor?.chain().focus().toggleStrike().run()}
            title="删除线"
          >
            <s>S</s>
          </button>
          <button
            type="button"
            className={`sj-tt-tb-btn sj-tt-tb-mono ${fmt?.code ? 'is-active' : ''}`}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => editor?.chain().focus().toggleCode().run()}
            title="行内代码"
          >
            {'<>'}
          </button>
        </div>

        <span className="sj-tt-tb-sep" aria-hidden="true" />

        <div className="sj-tt-tb-group">
          <button
            type="button"
            className={`sj-tt-tb-btn ${fmt?.bulletList ? 'is-active' : ''}`}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => editor?.chain().focus().toggleBulletList().run()}
            title="无序列表"
          >
            • 列表
          </button>
          <button
            type="button"
            className={`sj-tt-tb-btn ${fmt?.orderedList ? 'is-active' : ''}`}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => editor?.chain().focus().toggleOrderedList().run()}
            title="有序列表"
          >
            1. 编号
          </button>
          <button
            type="button"
            className={`sj-tt-tb-btn ${fmt?.taskList ? 'is-active' : ''}`}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => editor?.chain().focus().toggleTaskList().run()}
            title="任务清单"
          >
            ☑ 待办
          </button>
        </div>

        <span className="sj-tt-tb-sep" aria-hidden="true" />

        <div className="sj-tt-tb-group">
          <button
            type="button"
            className={`sj-tt-tb-btn ${fmt?.blockquote ? 'is-active' : ''}`}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => editor?.chain().focus().toggleBlockquote().run()}
            title="引用块"
          >
            引用
          </button>
          <button
            type="button"
            className={`sj-tt-tb-btn ${fmt?.codeBlock ? 'is-active' : ''}`}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => editor?.chain().focus().toggleCodeBlock().run()}
            title="代码块"
          >
            代码块
          </button>
          <button
            type="button"
            className={`sj-tt-tb-btn ${fmt?.inTable ? 'is-active' : ''}`}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() =>
              editor?.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()
            }
            title="插入表格"
          >
            表格
          </button>
          <button
            type="button"
            className="sj-tt-tb-btn sj-tt-tb-mono"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => editor?.chain().focus().insertContent('[[').run()}
            title="插入双向链接 [["
          >
            [[双链
          </button>
        </div>
      </div>

      {/* Main WYSIWYG Editor Surface */}
      <EditorContent editor={editor} className="sj-tt-editor-content" />

      {/* Caret-anchored [[wikilink]] / #tag Autocomplete Popover */}
      {acState && (acMatches.length > 0 || (acState.kind === 'wikilink' && acState.query.trim())) && (
        <div
          className="sj-ac-popover"
          style={{ left: `${acState.x}px`, top: `${acState.y}px` }}
          role="listbox"
          aria-label={acState.kind === 'wikilink' ? '双向链接补全' : '标签补全'}
        >
          <div className="sj-ac-head">
            {acState.kind === 'wikilink' ? '插入 [[双向链接]]' : '插入 #标签'}
          </div>
          {acMatches.map((m, idx) => (
            <button
              key={m.key}
              type="button"
              className={`sj-ac-row ${idx === acState.index ? 'is-active' : ''}`}
              onMouseDown={(e) => {
                e.preventDefault()
                applyAutocompleteChoice(
                  editor,
                  acState,
                  acState.kind === 'tag' ? m.rawTag || m.label : m.label,
                )
              }}
            >
              <span className="sj-ac-title">{m.label}</span>
              <span className="sj-ac-topic">{m.meta}</span>
            </button>
          ))}
          {acState.kind === 'wikilink' && acMatches.length === 0 && acState.query.trim() && (
            <button
              type="button"
              className="sj-ac-row is-active"
              onMouseDown={(e) => {
                e.preventDefault()
                applyAutocompleteChoice(editor, acState, acState.query.trim())
              }}
            >
              <span className="sj-ac-title">创建链接 [[{acState.query.trim()}]]</span>
              <span className="sj-ac-topic">新笔记</span>
            </button>
          )}
        </div>
      )}

      {/* Calm Floating Selection Bubble (Inline Format + 丢给右侧 AI) */}
      {selBar && (
        <div
          className="sj-tt-bubble"
          style={{ left: `${selBar.x}px`, top: `${selBar.y}px` }}
          role="toolbar"
          aria-label="选区快捷操作"
        >
          <button
            type="button"
            className={`sj-tt-bubble-btn ${fmt?.bold ? 'is-active' : ''}`}
            onMouseDown={(e) => {
              e.preventDefault()
              editor?.chain().focus().toggleBold().run()
            }}
            title="加粗"
          >
            <strong>B</strong>
          </button>
          <button
            type="button"
            className={`sj-tt-bubble-btn ${fmt?.italic ? 'is-active' : ''}`}
            onMouseDown={(e) => {
              e.preventDefault()
              editor?.chain().focus().toggleItalic().run()
            }}
            title="斜体"
          >
            <em>I</em>
          </button>
          <button
            type="button"
            className={`sj-tt-bubble-btn sj-tt-tb-mono ${fmt?.code ? 'is-active' : ''}`}
            onMouseDown={(e) => {
              e.preventDefault()
              editor?.chain().focus().toggleCode().run()
            }}
            title="行内代码"
          >
            {'<>'}
          </button>
          <span className="sj-tt-bubble-sep" aria-hidden="true" />
          <button
            type="button"
            className="sj-tt-bubble-ai"
            onMouseDown={(e) => {
              e.preventDefault()
              onSendSelectionToAi(selBar.text)
              setSelBar(null)
              window.getSelection()?.removeAllRanges()
            }}
          >
            <SparklesIcon size={12} />
            <span>丢给右侧 AI</span>
          </button>
        </div>
      )}
    </div>
  )
}
