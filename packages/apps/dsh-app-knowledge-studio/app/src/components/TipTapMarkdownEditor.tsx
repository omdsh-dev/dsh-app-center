/**
 * TipTap v3 Distraction-Free WYSIWYG Obsidian Markdown Editor (`TipTapMarkdownEditor.tsx`):
 *   - Calm Notion/Obsidian writing canvas — NO permanently-pinned formatting toolbar!
 *   - Sleek floating BubbleMenu / selection toolbar appearing smoothly above selected text:
 *     Bold / Italic / Strike / Inline Code / H1–H3 / Link / 「丢给右侧 AI」 (all crisp `lucide-react` icons).
 *   - Custom `WikiLink` inline atom node + `[[` & `#` caret-anchored autocomplete popovers.
 *   - Custom `GenuiCodeBlock` ReactNodeView for live ```` ```dsh-ui ```` rendering.
 */
import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react'
import {
  Bold,
  Check,
  Code,
  Heading1,
  Heading2,
  Heading3,
  Italic,
  Link2,
  Sparkles,
  Strikethrough,
  Unlink,
  X,
} from 'lucide-react'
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
import type { KnowledgeItem } from '../types'
import {
  detectActiveTagTrigger,
  extractInlineTagRanges,
  postprocessObsidianMarkdown,
  preprocessObsidianMarkdown,
} from '../markdown-roundtrip'
import { detectActiveWikilinkTrigger, findWikilinkMatches, resolveWikilinkTarget } from '../wikilinks'
import { GenuiVisualBlock } from './GenuiVisualBlock'

export interface TipTapMarkdownEditorHandle {
  insertWikilinkTrigger: () => void
  getSelectedText: () => string
}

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
              langPrefix:
                (this as { options?: { languageClassPrefix?: string } }).options?.languageClassPrefix ??
                'language-',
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

export const TipTapMarkdownEditor = forwardRef<TipTapMarkdownEditorHandle, TipTapMarkdownEditorProps>(
  function TipTapMarkdownEditor(
    {
      noteId,
      markdown,
      allItems,
      allTags,
      highlightQuery,
      onChangeMarkdown,
      onSaveRequest,
      onOpenWikilink,
      onSendSelectionToAi,
    },
    ref,
  ) {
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
    const [linkEditorOpen, setLinkEditorOpen] = useState(false)
    const [linkDraft, setLinkDraft] = useState('')
    const linkInputRef = useRef<HTMLInputElement | null>(null)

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
            placeholder: '开始写作… 选中文本浮出格式栏，输入 [[ 插入双向链接，输入 # 添加标签',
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
              setAcState((prev) =>
                prev ? { ...prev, index: (prev.index - 1 + list.length) % list.length } : null,
              )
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
          window.setTimeout(() => {
            if (!hostRef.current?.contains(document.activeElement)) {
              setAcState(null)
              setLinkEditorOpen(false)
            }
          }, 120)
        },
      },
      [],
    )

    const editorRef = useRef(editor)
    editorRef.current = editor

    useImperativeHandle(
      ref,
      () => ({
        insertWikilinkTrigger: () => {
          editorRef.current?.chain().focus().insertContent('[[').run()
        },
        getSelectedText: () => {
          const ed = editorRef.current
          if (!ed) return ''
          const { from, to, empty } = ed.state.selection
          if (empty) return ''
          return ed.state.doc.textBetween(from, to, '\n').trim()
        },
      }),
      [],
    )

    const updateTriggersAndSelection = useCallback((ed: ReturnType<typeof useEditor>) => {
      if (!ed || !hostRef.current) return
      const { selection } = ed.state
      const { from, to, empty } = selection
      const hostRect = hostRef.current.getBoundingClientRect()

      // 1. Sleek floating BubbleMenu above selected text
      if (!empty) {
        const selectedText = ed.state.doc.textBetween(from, to, '\n').trim()
        if (selectedText.length >= 1) {
          try {
            const startCoords = ed.view.coordsAtPos(from)
            const endCoords = ed.view.coordsAtPos(to)
            const bubbleW = 396
            const midX = (startCoords.left + endCoords.right) / 2 - hostRect.left
            const aboveY = Math.min(startCoords.top, endCoords.top) - hostRect.top - 46
            const belowY = Math.max(startCoords.bottom, endCoords.bottom) - hostRect.top + 8
            const clampedX = Math.max(4, Math.min(Math.max(4, hostRect.width - bubbleW), midX - bubbleW / 2))
            const y = aboveY < 4 ? belowY : aboveY
            setSelBar({
              text: selectedText,
              x: clampedX,
              y,
            })
          } catch {
            setSelBar(null)
          }
        } else {
          setSelBar(null)
          setLinkEditorOpen(false)
        }
        setAcState(null)
        return
      }

      setSelBar(null)
      setLinkEditorOpen(false)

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
            y: Math.max(24, coords.bottom - hostRect.top + 6),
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
            y: Math.max(24, coords.bottom - hostRect.top + 6),
          }))
        } catch {
          setAcState(null)
        }
        return
      }

      setAcState(null)
    }, [])

    useEffect(() => {
      if (!editor) return
      const noteChanged = lastNoteIdRef.current !== noteId
      const externallyChanged = markdown !== lastEmittedMdRef.current
      if (!noteChanged && !externallyChanged) return
      lastNoteIdRef.current = noteId
      lastEmittedMdRef.current = markdown
      setAcState(null)
      setSelBar(null)
      setLinkEditorOpen(false)
      editor.commands.setContent(preprocessObsidianMarkdown(markdown), { emitUpdate: false })
    }, [editor, noteId, markdown])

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

    useEffect(() => {
      if (linkEditorOpen) {
        window.requestAnimationFrame(() => {
          linkInputRef.current?.focus()
          linkInputRef.current?.select()
        })
      }
    }, [linkEditorOpen])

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
            link: false,
            linkHref: '',
          }
        }
        const attrs = ed.getAttributes('link') as { href?: string }
        return {
          h1: ed.isActive('heading', { level: 1 }),
          h2: ed.isActive('heading', { level: 2 }),
          h3: ed.isActive('heading', { level: 3 }),
          bold: ed.isActive('bold'),
          italic: ed.isActive('italic'),
          strike: ed.isActive('strike'),
          code: ed.isActive('code'),
          link: ed.isActive('link'),
          linkHref: typeof attrs?.href === 'string' ? attrs.href : '',
        }
      },
    })

    const applyLink = () => {
      const raw = linkDraft.trim()
      setLinkEditorOpen(false)
      if (!editor) return
      if (!raw) {
        editor.chain().focus().unsetLink().run()
        return
      }
      const href = /^https?:\/\//i.test(raw) || raw.startsWith('mailto:') ? raw : `https://${raw}`
      editor.chain().focus().extendMarkRange('link').setLink({ href }).run()
    }

    return (
      <div ref={hostRef} className="sj-tt-host">
        {/* Clean Distraction-Free WYSIWYG Writing Surface (NO permanently-pinned toolbar) */}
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

        {/* Floating BubbleMenu Selection Toolbar */}
        {selBar && (
          <div
            className="sj-tt-bubble"
            style={{ left: `${selBar.x}px`, top: `${selBar.y}px` }}
            role="toolbar"
            aria-label="选区格式与快捷操作"
          >
            {linkEditorOpen ? (
              <div className="sj-tt-bubble-link-row">
                <input
                  ref={linkInputRef}
                  type="url"
                  className="sj-tt-bubble-link-input"
                  value={linkDraft}
                  placeholder="https://…"
                  aria-label="输入链接地址"
                  onChange={(e) => setLinkDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      applyLink()
                    } else if (e.key === 'Escape') {
                      e.preventDefault()
                      setLinkEditorOpen(false)
                      editor?.commands.focus()
                    }
                  }}
                />
                <button
                  type="button"
                  className="sj-tt-bubble-btn is-active"
                  title="应用链接"
                  aria-label="应用链接"
                  onMouseDown={(e) => {
                    e.preventDefault()
                    applyLink()
                  }}
                >
                  <Check size={13} strokeWidth={1.8} />
                </button>
                {fmt?.link && (
                  <button
                    type="button"
                    className="sj-tt-bubble-btn"
                    title="移除链接"
                    aria-label="移除链接"
                    onMouseDown={(e) => {
                      e.preventDefault()
                      setLinkEditorOpen(false)
                      editor?.chain().focus().unsetLink().run()
                    }}
                  >
                    <Unlink size={13} strokeWidth={1.7} />
                  </button>
                )}
                <button
                  type="button"
                  className="sj-tt-bubble-btn"
                  title="取消"
                  aria-label="取消"
                  onMouseDown={(e) => {
                    e.preventDefault()
                    setLinkEditorOpen(false)
                    editor?.commands.focus()
                  }}
                >
                  <X size={13} strokeWidth={1.7} />
                </button>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  className={`sj-tt-bubble-btn ${fmt?.bold ? 'is-active' : ''}`}
                  onMouseDown={(e) => {
                    e.preventDefault()
                    editor?.chain().focus().toggleBold().run()
                  }}
                  title="加粗 (⌘B)"
                  aria-label="加粗"
                >
                  <Bold size={13} strokeWidth={1.9} />
                </button>
                <button
                  type="button"
                  className={`sj-tt-bubble-btn ${fmt?.italic ? 'is-active' : ''}`}
                  onMouseDown={(e) => {
                    e.preventDefault()
                    editor?.chain().focus().toggleItalic().run()
                  }}
                  title="斜体 (⌘I)"
                  aria-label="斜体"
                >
                  <Italic size={13} strokeWidth={1.8} />
                </button>
                <button
                  type="button"
                  className={`sj-tt-bubble-btn ${fmt?.strike ? 'is-active' : ''}`}
                  onMouseDown={(e) => {
                    e.preventDefault()
                    editor?.chain().focus().toggleStrike().run()
                  }}
                  title="删除线"
                  aria-label="删除线"
                >
                  <Strikethrough size={13} strokeWidth={1.8} />
                </button>
                <button
                  type="button"
                  className={`sj-tt-bubble-btn ${fmt?.code ? 'is-active' : ''}`}
                  onMouseDown={(e) => {
                    e.preventDefault()
                    editor?.chain().focus().toggleCode().run()
                  }}
                  title="行内代码"
                  aria-label="行内代码"
                >
                  <Code size={13} strokeWidth={1.8} />
                </button>

                <span className="sj-tt-bubble-sep" aria-hidden="true" />

                <button
                  type="button"
                  className={`sj-tt-bubble-btn ${fmt?.h1 ? 'is-active' : ''}`}
                  onMouseDown={(e) => {
                    e.preventDefault()
                    editor?.chain().focus().toggleHeading({ level: 1 }).run()
                  }}
                  title="一级标题"
                  aria-label="一级标题"
                >
                  <Heading1 size={14} strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  className={`sj-tt-bubble-btn ${fmt?.h2 ? 'is-active' : ''}`}
                  onMouseDown={(e) => {
                    e.preventDefault()
                    editor?.chain().focus().toggleHeading({ level: 2 }).run()
                  }}
                  title="二级标题"
                  aria-label="二级标题"
                >
                  <Heading2 size={14} strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  className={`sj-tt-bubble-btn ${fmt?.h3 ? 'is-active' : ''}`}
                  onMouseDown={(e) => {
                    e.preventDefault()
                    editor?.chain().focus().toggleHeading({ level: 3 }).run()
                  }}
                  title="三级标题"
                  aria-label="三级标题"
                >
                  <Heading3 size={14} strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  className={`sj-tt-bubble-btn ${fmt?.link ? 'is-active' : ''}`}
                  onMouseDown={(e) => {
                    e.preventDefault()
                    setLinkDraft(fmt?.linkHref || '')
                    setLinkEditorOpen(true)
                  }}
                  title="插入或编辑链接"
                  aria-label="插入或编辑链接"
                >
                  <Link2 size={13} strokeWidth={1.8} />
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
                  <Sparkles size={12} strokeWidth={1.8} />
                  <span>丢给右侧 AI</span>
                </button>
              </>
            )}
          </div>
        )}
      </div>
    )
  },
)
