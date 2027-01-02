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
  AlertCircle,
  AlertTriangle,
  Bold,
  BookOpen,
  Bug,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Code,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  FileAudio,
  FileText,
  FileVideo,
  Flame,
  Heading1,
  Heading2,
  Heading3,
  HelpCircle,
  ImageOff,
  Info,
  Italic,
  Lightbulb,
  Link2,
  ListChecks,
  Maximize2,
  Paperclip,
  Quote,
  Sparkles,
  Strikethrough,
  Trash2,
  Unlink,
  X,
} from 'lucide-react'
import { InputRule, Mark, Node as TiptapNode, Extension, markInputRule, mergeAttributes } from '@tiptap/core'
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
  classifyObsidianEmbedMedia,
  detectActiveTagTrigger,
  extractInlineTagRanges,
  postprocessObsidianMarkdown,
  preprocessObsidianMarkdown,
  type ObsidianMediaKind,
} from '../markdown-roundtrip'
import { detectActiveWikilinkTrigger, findWikilinkMatches, resolveWikilinkTarget } from '../wikilinks'
import type { ResolvedImageResult, ResolvedMediaResult } from '../image-resolver'
import { GenuiVisualBlock } from './GenuiVisualBlock'
import { InlinePdfPreview } from './InlinePdfPreview'

export interface TipTapMarkdownEditorHandle {
  insertWikilinkTrigger: () => void
  insertMediaEmbed: (relPath: string) => void
  getSelectedText: () => string
}

export interface TipTapMarkdownEditorProps {
  noteId: string
  markdown: string
  allItems: KnowledgeItem[]
  allTags: Array<{ tag: string; count: number }>
  highlightQuery?: string | null
  resolveImage?: (rawSrc: string) => Promise<ResolvedImageResult | null>
  resolveMedia?: (rawSrc: string) => Promise<ResolvedMediaResult | null>
  resolveNoteContent?: (targetName: string) => Promise<{ item: KnowledgeItem; body: string } | null>
  onInsertMediaFiles?: (files: File[]) => Promise<string[]>
  onCopyText?: (text: string, label?: string) => void
  onOpenExternal?: (pathOrUrl: string) => void
  onClickTag?: (tag: string) => void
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

interface ObsidianImageNodeOptions {
  resolveImage?: (rawSrc: string) => Promise<ResolvedImageResult | null>
  onPreviewImage?: (info: { url: string; alt: string; absPath?: string; rawSrc: string }) => void
  onOpenExternal?: (pathOrUrl: string) => void
  onCopyText?: (text: string, label?: string) => void
}

function ObsidianImageView({ node, extension, deleteNode }: ReactNodeViewProps) {
  const rawSrc = String(node.attrs.src || node.attrs.target || '').trim()
  const alt = String(node.attrs.alt || node.attrs.alias || '').trim()
  const title = String(node.attrs.title || '').trim()
  const widthAttr = Number(node.attrs.width || 0)
  const displayWidth = Number.isFinite(widthAttr) && widthAttr >= 40 ? widthAttr : undefined
  const isObsidian = Boolean(node.attrs.obsidianEmbed)
  const obsidianRef = isObsidian
    ? `![[${String(node.attrs.target || rawSrc)}${node.attrs.alias ? '|' + String(node.attrs.alias) : ''}]]`
    : `![${alt}](${rawSrc})`
  const opts = extension.options as ObsidianImageNodeOptions
  const optsRef = useRef(opts)
  optsRef.current = opts

  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>(() =>
    /^(?:https?:\/\/|data:image\/|blob:|\/v1\/)/i.test(rawSrc) ? 'ready' : 'loading',
  )
  const [resolvedUrl, setResolvedUrl] = useState<string>(() =>
    /^(?:https?:\/\/|data:image\/|blob:|\/v1\/)/i.test(rawSrc) ? rawSrc : '',
  )
  const [absPath, setAbsPath] = useState<string | undefined>(undefined)

  useEffect(() => {
    let cancelled = false
    if (!rawSrc) {
      setStatus('error')
      return
    }
    if (/^(?:https?:\/\/|data:image\/|blob:|\/v1\/)/i.test(rawSrc)) {
      setResolvedUrl(rawSrc)
      setAbsPath(undefined)
      setStatus('ready')
      return
    }
    setStatus('loading')
    const resolver = optsRef.current.resolveImage
    if (!resolver) {
      setStatus('error')
      return
    }
    void resolver(rawSrc)
      .then((res) => {
        if (cancelled) return
        if (res?.url) {
          setResolvedUrl(res.url)
          setAbsPath(res.absPath)
          setStatus('ready')
        } else {
          setStatus('error')
        }
      })
      .catch(() => {
        if (!cancelled) setStatus('error')
      })
    return () => {
      cancelled = true
    }
  }, [rawSrc])

  const captionText =
    title ||
    (alt &&
    alt !== rawSrc &&
    alt !== rawSrc.replace(/^.*[\\/]/, '') &&
    !/^\d{2,4}(?:x\d{2,4})?$/i.test(alt)
      ? alt
      : '')

  return (
    <NodeViewWrapper as="span" className="sj-tt-image-wrap" contentEditable={false}>
      {status === 'loading' ? (
        <span className="sj-tt-image-skeleton" role="status" aria-label="正在加载图片">
          <span className="sj-spinner" />
          <span>加载图片：{rawSrc.replace(/^.*[\\/]/, '')}</span>
        </span>
      ) : status === 'ready' && resolvedUrl ? (
        <span className="sj-tt-image-frame">
          <img
            src={resolvedUrl}
            alt={alt || rawSrc}
            title={title || alt || rawSrc}
            className="sj-tt-image"
            style={displayWidth ? { width: `${displayWidth}px` } : undefined}
            loading="lazy"
            decoding="async"
            onClick={() =>
              opts.onPreviewImage?.({
                url: resolvedUrl,
                alt: alt || rawSrc.replace(/^.*[\\/]/, ''),
                absPath,
                rawSrc,
              })
            }
            onError={() => setStatus('error')}
          />
          <span className="sj-tt-image-actions">
            <button
              type="button"
              className="sj-tt-image-act-btn"
              title="放大预览"
              aria-label="放大预览图片"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() =>
                opts.onPreviewImage?.({
                  url: resolvedUrl,
                  alt: alt || rawSrc.replace(/^.*[\\/]/, ''),
                  absPath,
                  rawSrc,
                })
              }
            >
              <Maximize2 size={12} strokeWidth={1.8} />
            </button>
            {opts.onCopyText && (
              <button
                type="button"
                className="sj-tt-image-act-btn"
                title="复制图片引用路径"
                aria-label="复制图片引用路径"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => opts.onCopyText?.(obsidianRef, '已复制图片引用')}
              >
                <Copy size={12} strokeWidth={1.8} />
              </button>
            )}
            {(absPath || /^https?:\/\//i.test(rawSrc)) && opts.onOpenExternal && (
              <button
                type="button"
                className="sj-tt-image-act-btn"
                title="外部打开原图"
                aria-label="外部打开原图"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => opts.onOpenExternal?.(absPath || rawSrc)}
              >
                <ExternalLink size={12} strokeWidth={1.8} />
              </button>
            )}
            <button
              type="button"
              className="sj-tt-image-act-btn is-danger"
              title="从笔记中移除此图片"
              aria-label="移除图片"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => deleteNode()}
            >
              <Trash2 size={12} strokeWidth={1.8} />
            </button>
          </span>
          {captionText && <span className="sj-tt-image-caption">{captionText}</span>}
        </span>
      ) : (
        <span className="sj-tt-image-error" title={rawSrc}>
          <ImageOff size={14} strokeWidth={1.7} />
          <span className="sj-tt-image-error-text">{alt || rawSrc || '图片加载失败'}</span>
          {opts.onOpenExternal && rawSrc && (
            <button
              type="button"
              className="sj-tt-image-open-btn"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => opts.onOpenExternal?.(absPath || rawSrc)}
            >
              打开原件
            </button>
          )}
          <button
            type="button"
            className="sj-tt-image-open-btn"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => deleteNode()}
          >
            移除
          </button>
        </span>
      )}
    </NodeViewWrapper>
  )
}

const ObsidianImageNode = TiptapNode.create<ObsidianImageNodeOptions>({
  name: 'image',
  group: 'inline',
  inline: true,
  atom: true,
  selectable: true,
  draggable: false,

  addOptions() {
    return {
      resolveImage: undefined,
      onPreviewImage: undefined,
      onOpenExternal: undefined,
      onCopyText: undefined,
    }
  },

  addAttributes() {
    return {
      src: {
        default: '',
        parseHTML: (el) => el.getAttribute('src') || el.getAttribute('data-target') || '',
      },
      alt: {
        default: '',
        parseHTML: (el) => el.getAttribute('alt') || '',
      },
      title: {
        default: '',
        parseHTML: (el) => el.getAttribute('title') || '',
      },
      width: {
        default: null,
        parseHTML: (el) => {
          const raw = el.getAttribute('data-width') || el.getAttribute('width')
          if (!raw) return null
          const n = Number.parseInt(raw, 10)
          return Number.isFinite(n) && n >= 40 ? n : null
        },
      },
      obsidianEmbed: {
        default: false,
        parseHTML: (el) => el.getAttribute('data-obsidian-embed') === 'true',
      },
      target: {
        default: '',
        parseHTML: (el) => el.getAttribute('data-target') || '',
      },
      alias: {
        default: '',
        parseHTML: (el) => el.getAttribute('data-alias') || '',
      },
    }
  },

  parseHTML() {
    return [{ tag: 'img[src]' }]
  },

  renderHTML({ HTMLAttributes }) {
    return [
      'img',
      mergeAttributes({
        src: HTMLAttributes.src || '',
        alt: HTMLAttributes.alt || '',
        ...(HTMLAttributes.title ? { title: HTMLAttributes.title } : {}),
        ...(HTMLAttributes.width ? { 'data-width': String(HTMLAttributes.width) } : {}),
        ...(HTMLAttributes.obsidianEmbed
          ? {
              'data-obsidian-embed': 'true',
              'data-target': HTMLAttributes.target || HTMLAttributes.src || '',
              'data-alias': HTMLAttributes.alias || '',
            }
          : {}),
      }),
    ]
  },

  addNodeView() {
    return ReactNodeViewRenderer(ObsidianImageView)
  },

  addStorage() {
    return {
      markdown: {
        serialize(state: MarkdownSerializerLike, node: ProseMirrorNodeLike) {
          const isObsidian = Boolean(node.attrs.obsidianEmbed)
          if (isObsidian) {
            const target = String(node.attrs.target || node.attrs.src || '').trim()
            const alias = String(node.attrs.alias || '').trim()
            state.write(`![[${target}${alias ? '|' + alias : ''}]]`)
            return
          }
          const src = String(node.attrs.src || '').trim()
          const alt = String(node.attrs.alt || '').replace(/[\[\]]/g, '')
          const title = String(node.attrs.title || '').replace(/"/g, '\\"')
          state.write(`![${alt}](${src}${title ? ` "${title}"` : ''})`)
        },
      },
    }
  },
})

interface ObsidianMediaNodeOptions {
  resolveMedia?: (rawSrc: string) => Promise<ResolvedMediaResult | null>
  onOpenExternal?: (pathOrUrl: string) => void
  onCopyText?: (text: string, label?: string) => void
}

function ObsidianMediaView({ node, extension, deleteNode }: ReactNodeViewProps) {
  const target = String(node.attrs.target || '').trim()
  const alias = String(node.attrs.alias || '').trim()
  const rawKind = String(node.attrs.mediaKind || '').trim() as ObsidianMediaKind
  const mediaKind: ObsidianMediaKind =
    rawKind === 'audio' || rawKind === 'video' || rawKind === 'pdf' || rawKind === 'attachment'
      ? rawKind
      : classifyObsidianEmbedMedia(target)
  const opts = extension.options as ObsidianMediaNodeOptions
  const optsRef = useRef(opts)
  optsRef.current = opts

  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [resolved, setResolved] = useState<ResolvedMediaResult | null>(null)
  const pdfPageMatch = /#page=(\d+)/i.exec(target)
  const pdfPageNum = pdfPageMatch ? Number.parseInt(pdfPageMatch[1], 10) : null
  const [pdfExpanded, setPdfExpanded] = useState<boolean>(mediaKind === 'pdf')

  useEffect(() => {
    let cancelled = false
    if (!target) {
      setStatus('error')
      return
    }
    const resolver = optsRef.current.resolveMedia
    if (!resolver) {
      setStatus('error')
      return
    }
    setStatus('loading')
    void resolver(target)
      .then((res) => {
        if (cancelled) return
        if (res?.url) {
          setResolved(res)
          setStatus('ready')
        } else {
          setStatus('error')
        }
      })
      .catch(() => {
        if (!cancelled) setStatus('error')
      })
    return () => {
      cancelled = true
    }
  }, [target])

  const fileName = resolved?.fileName || target.replace(/^.*[\\/]/, '') || target
  const displayName = alias || fileName
  const extMatch = /\.([a-zA-Z0-9]+)$/.exec(fileName)
  const extLabel = (extMatch ? extMatch[1] : mediaKind).toUpperCase()
  const obsidianRef = `![[${target}${alias ? '|' + alias : ''}]]`

  const icon =
    mediaKind === 'audio' ? (
      <FileAudio size={15} strokeWidth={1.75} />
    ) : mediaKind === 'video' ? (
      <FileVideo size={15} strokeWidth={1.75} />
    ) : mediaKind === 'pdf' ? (
      <FileText size={15} strokeWidth={1.75} />
    ) : (
      <Paperclip size={15} strokeWidth={1.75} />
    )

  return (
    <NodeViewWrapper
      className={`sj-tt-media-card is-${mediaKind}`}
      data-media-kind={mediaKind}
      contentEditable={false}
    >
      <div className="sj-tt-media-head">
        <span className="sj-tt-media-icon" aria-hidden="true">
          {icon}
        </span>
        <div className="sj-tt-media-info">
          <span className="sj-tt-media-title" title={target}>
            {displayName}
          </span>
          <span className="sj-tt-media-badge">{extLabel}</span>
          {mediaKind === 'pdf' && pdfPageNum && (
            <span className="sj-tt-media-badge is-accent dui-num">第 {pdfPageNum} 页</span>
          )}
        </div>
        <div className="sj-tt-media-actions">
          {mediaKind === 'pdf' && status === 'ready' && resolved?.url && (
            <button
              type="button"
              className="sj-tt-media-btn"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => setPdfExpanded((v) => !v)}
              title={pdfExpanded ? '收起内嵌 PDF 预览' : '展开内嵌 PDF 预览'}
            >
              {pdfExpanded ? <EyeOff size={12} strokeWidth={1.75} /> : <Eye size={12} strokeWidth={1.75} />}
              <span>{pdfExpanded ? '收起预览' : '预览 PDF'}</span>
            </button>
          )}
          {opts.onCopyText && (
            <button
              type="button"
              className="sj-tt-media-icon-btn"
              title="复制嵌入引用"
              aria-label="复制嵌入引用"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => opts.onCopyText?.(obsidianRef, '已复制媒体引用')}
            >
              <Copy size={12} strokeWidth={1.75} />
            </button>
          )}
          {opts.onOpenExternal && (resolved?.absPath || target) && (
            <button
              type="button"
              className="sj-tt-media-icon-btn"
              title="外部打开原件"
              aria-label="外部打开原件"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => opts.onOpenExternal?.(resolved?.absPath || target)}
            >
              <ExternalLink size={12} strokeWidth={1.75} />
            </button>
          )}
          <button
            type="button"
            className="sj-tt-media-icon-btn is-danger"
            title="从笔记中移除"
            aria-label="从笔记中移除"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => deleteNode()}
          >
            <Trash2 size={12} strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {mediaKind === 'audio' && (
        <div className="sj-tt-media-body">
          {status === 'loading' ? (
            <div className="sj-tt-media-loading">
              <span className="sj-spinner" />
              <span>正在准备音频播放器…</span>
            </div>
          ) : status === 'ready' && resolved?.url ? (
            <audio
              className="sj-tt-audio"
              controls
              preload="metadata"
              src={resolved.url}
              onError={() => setStatus('error')}
            />
          ) : (
            <div className="sj-tt-media-fallback">无法内嵌播放该音频，请点击右上角外部打开原件。</div>
          )}
        </div>
      )}

      {mediaKind === 'video' && (
        <div className="sj-tt-media-body">
          {status === 'loading' ? (
            <div className="sj-tt-media-loading">
              <span className="sj-spinner" />
              <span>正在准备视频播放器…</span>
            </div>
          ) : status === 'ready' && resolved?.url ? (
            <video
              className="sj-tt-video"
              controls
              preload="metadata"
              playsInline
              src={resolved.url}
              onError={() => setStatus('error')}
            />
          ) : (
            <div className="sj-tt-media-fallback">无法内嵌播放该视频，请点击右上角外部打开原件。</div>
          )}
        </div>
      )}

      {mediaKind === 'pdf' && pdfExpanded && status === 'ready' && resolved?.url && (
        <div className="sj-tt-media-body sj-tt-pdf-wrap">
          <InlinePdfPreview
            url={resolved.url}
            absPath={resolved.absPath}
            initialPage={pdfPageNum || 1}
            title={displayName}
          />
        </div>
      )}
    </NodeViewWrapper>
  )
}

const ObsidianMediaNode = TiptapNode.create<ObsidianMediaNodeOptions>({
  name: 'obsidianMedia',
  group: 'block',
  atom: true,
  selectable: true,
  draggable: false,

  addOptions() {
    return {
      resolveMedia: undefined,
      onOpenExternal: undefined,
      onCopyText: undefined,
    }
  },

  addAttributes() {
    return {
      mediaKind: {
        default: 'attachment',
        parseHTML: (el) => el.getAttribute('data-media-kind') || 'attachment',
      },
      target: {
        default: '',
        parseHTML: (el) => el.getAttribute('data-target') || '',
      },
      alias: {
        default: '',
        parseHTML: (el) => el.getAttribute('data-alias') || '',
      },
    }
  },

  parseHTML() {
    return [{ tag: 'div[data-obsidian-media]' }]
  },

  renderHTML({ HTMLAttributes }) {
    return [
      'div',
      mergeAttributes({
        'data-obsidian-media': 'true',
        'data-media-kind': HTMLAttributes.mediaKind || 'attachment',
        'data-target': HTMLAttributes.target || '',
        'data-alias': HTMLAttributes.alias || '',
      }),
    ]
  },

  addNodeView() {
    return ReactNodeViewRenderer(ObsidianMediaView)
  },

  addStorage() {
    return {
      markdown: {
        serialize(state: MarkdownSerializerLike, node: ProseMirrorNodeLike) {
          const target = String(node.attrs.target || '').trim()
          const alias = String(node.attrs.alias || '').trim()
          state.ensureNewLine()
          state.write(`![[${target}${alias ? '|' + alias : ''}]]`)
          state.closeBlock(node)
        },
      },
    }
  },
})

/* ==========================================================================
 * Obsidian Signature Syntax Nodes & Marks:
 *   1. Callout (`> [!note|tip|warning|...][+|-] Title`)
 *   2. Highlight (`==text==`)
 *   3. Comment (`%%hidden%%`)
 *   4. Inline & Block Math (`$...$` / `$$...$$`)
 *   5. Note Transclusion (`![[Other Note#Heading]]`) inside `WikiLinkNode`
 * ========================================================================== */

const CALLOUT_META: Record<string, { label: string; tone: 'neutral' | 'accent' | 'success' | 'warning' | 'danger' }> = {
  note: { label: 'Note', tone: 'accent' },
  info: { label: 'Info', tone: 'accent' },
  todo: { label: 'Todo', tone: 'accent' },
  abstract: { label: 'Abstract', tone: 'accent' },
  summary: { label: 'Summary', tone: 'accent' },
  tip: { label: 'Tip', tone: 'success' },
  hint: { label: 'Hint', tone: 'success' },
  success: { label: 'Success', tone: 'success' },
  important: { label: 'Important', tone: 'accent' },
  example: { label: 'Example', tone: 'neutral' },
  quote: { label: 'Quote', tone: 'neutral' },
  question: { label: 'Question', tone: 'warning' },
  warning: { label: 'Warning', tone: 'warning' },
  caution: { label: 'Caution', tone: 'warning' },
  danger: { label: 'Danger', tone: 'danger' },
  bug: { label: 'Bug', tone: 'danger' },
  failure: { label: 'Failure', tone: 'danger' },
}

function renderCalloutIcon(calloutType: string): React.ReactNode {
  switch (calloutType) {
    case 'tip':
    case 'hint':
      return <Lightbulb size={14} strokeWidth={1.8} />
    case 'info':
      return <Info size={14} strokeWidth={1.8} />
    case 'warning':
    case 'caution':
      return <AlertTriangle size={14} strokeWidth={1.8} />
    case 'danger':
    case 'failure':
      return <Flame size={14} strokeWidth={1.8} />
    case 'bug':
      return <Bug size={14} strokeWidth={1.8} />
    case 'success':
      return <CheckCircle2 size={14} strokeWidth={1.8} />
    case 'todo':
      return <ListChecks size={14} strokeWidth={1.8} />
    case 'question':
      return <HelpCircle size={14} strokeWidth={1.8} />
    case 'quote':
      return <Quote size={14} strokeWidth={1.8} />
    case 'important':
      return <AlertCircle size={14} strokeWidth={1.8} />
    default:
      return <BookOpen size={14} strokeWidth={1.8} />
  }
}

function ObsidianCalloutView({ node }: ReactNodeViewProps) {
  const calloutType = String(node.attrs.calloutType || 'note').toLowerCase()
  const fold = String(node.attrs.fold || '')
  const rawTitle = String(node.attrs.title || '').trim()
  const meta = CALLOUT_META[calloutType] || CALLOUT_META.note
  const collapsible = fold === '+' || fold === '-'
  const [collapsed, setCollapsed] = useState<boolean>(fold === '-')

  return (
    <NodeViewWrapper
      className={`sj-tt-callout is-tone-${meta.tone}${collapsed ? ' is-collapsed' : ''}`}
      data-callout-type={calloutType}
    >
      {collapsible ? (
        <button
          type="button"
          className="sj-tt-callout-head sj-tt-callout-head-btn is-collapsible"
          contentEditable={false}
          aria-expanded={!collapsed}
          onMouseDown={(e) => {
            e.preventDefault()
            e.stopPropagation()
          }}
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            setCollapsed((v) => !v)
          }}
        >
          <span className="sj-tt-callout-icon" aria-hidden="true">
            {renderCalloutIcon(calloutType)}
          </span>
          <span className="sj-tt-callout-title">{rawTitle || meta.label}</span>
          <span className="sj-tt-callout-chevron" aria-hidden="true">
            {collapsed ? <ChevronRight size={13} strokeWidth={1.8} /> : <ChevronDown size={13} strokeWidth={1.8} />}
          </span>
        </button>
      ) : (
        <div className="sj-tt-callout-head" contentEditable={false}>
          <span className="sj-tt-callout-icon" aria-hidden="true">
            {renderCalloutIcon(calloutType)}
          </span>
          <span className="sj-tt-callout-title">{rawTitle || meta.label}</span>
        </div>
      )}
      <div className={`sj-tt-callout-body${collapsed ? ' is-hidden' : ''}`}>
        <NodeViewContent className="sj-tt-callout-content" />
      </div>
    </NodeViewWrapper>
  )
}

interface MarkdownStateWithWrap extends MarkdownSerializerLike {
  wrapBlock?: (delim: string, firstDelim: string | null, node: unknown, fn: () => void) => void
  renderContent?: (node: unknown) => void
}

const ObsidianCalloutNode = TiptapNode.create({
  name: 'obsidianCallout',
  group: 'block',
  content: 'block+',
  defining: true,

  addAttributes() {
    return {
      calloutType: {
        default: 'note',
        parseHTML: (el) => el.getAttribute('data-callout-type') || 'note',
      },
      fold: {
        default: '',
        parseHTML: (el) => el.getAttribute('data-fold') || '',
      },
      title: {
        default: '',
        parseHTML: (el) => el.getAttribute('data-title') || '',
      },
    }
  },

  parseHTML() {
    return [{ tag: 'div[data-obsidian-callout]' }]
  },

  renderHTML({ HTMLAttributes }) {
    return [
      'div',
      mergeAttributes({
        'data-obsidian-callout': 'true',
        'data-callout-type': HTMLAttributes.calloutType || 'note',
        'data-fold': HTMLAttributes.fold || '',
        'data-title': HTMLAttributes.title || '',
      }),
      0,
    ]
  },

  addNodeView() {
    return ReactNodeViewRenderer(ObsidianCalloutView)
  },

  addStorage() {
    return {
      markdown: {
        serialize(state: MarkdownStateWithWrap, node: ProseMirrorNodeLike) {
          const cType = String(node.attrs.calloutType || 'note').toLowerCase()
          const fold = String(node.attrs.fold || '')
          const title = String(node.attrs.title || '').trim()
          const headLine = `> [!${cType}]${fold}${title ? ' ' + title : ''}\n`
          state.write(headLine)
          if (typeof state.wrapBlock === 'function' && typeof state.renderContent === 'function') {
            state.wrapBlock('> ', null, node, () => state.renderContent?.(node))
          } else {
            const lines = (node.textContent || '').split('\n')
            for (const l of lines) state.write(`> ${l}\n`)
          }
          state.closeBlock(node)
        },
      },
    }
  },
})

const ObsidianHighlightMark = Mark.create({
  name: 'obsidianHighlight',

  parseHTML() {
    return [{ tag: 'mark' }]
  },

  renderHTML({ HTMLAttributes }) {
    return ['mark', mergeAttributes({ class: 'sj-tt-highlight', 'data-obsidian-highlight': 'true' }, HTMLAttributes), 0]
  },

  addInputRules() {
    return [markInputRule({ find: /(?:^|[^=])==([^=\n]+)==$/, type: this.type })]
  },

  addStorage() {
    return {
      markdown: {
        serialize: { open: '==', close: '==', mixable: true, expelEnclosingWhitespace: true },
      },
    }
  },
})

const ObsidianCommentNode = TiptapNode.create({
  name: 'obsidianComment',
  group: 'inline',
  inline: true,
  atom: true,
  selectable: true,

  addAttributes() {
    return {
      comment: {
        default: '',
        parseHTML: (el) => el.getAttribute('data-comment') || el.textContent || '',
      },
    }
  },

  parseHTML() {
    return [{ tag: 'span[data-obsidian-comment]' }]
  },

  renderHTML({ HTMLAttributes }) {
    const body = String(HTMLAttributes.comment || '')
    return [
      'span',
      mergeAttributes({
        'data-obsidian-comment': 'true',
        'data-comment': body,
        class: 'sj-tt-comment-pill',
        title: `Obsidian 注释：%%${body}%%`,
      }),
      `%% ${body.length > 24 ? `${body.slice(0, 23)}…` : body} %%`,
    ]
  },

  addStorage() {
    return {
      markdown: {
        serialize(state: MarkdownSerializerLike, node: ProseMirrorNodeLike) {
          state.write(`%%${String(node.attrs.comment || '')}%%`)
        },
      },
    }
  },
})

function renderKatexHtmlSafe(latex: string, displayMode: boolean): string | null {
  const katex = (globalThis as { katex?: { renderToString?: (s: string, o?: Record<string, unknown>) => string } }).katex
  if (!katex?.renderToString) return null
  try {
    const html = katex.renderToString(latex, { displayMode, throwOnError: true, strict: false })
    return html.includes('katex-error') ? null : html
  } catch {
    return null
  }
}

function ObsidianMathInlineView({ node, updateAttributes }: ReactNodeViewProps) {
  const latex = String(node.attrs.latex || '')
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(latex)
  const katexHtml = useMemo(() => renderKatexHtmlSafe(latex, false), [latex])

  if (editing) {
    return (
      <NodeViewWrapper as="span" className="sj-tt-math-edit-inline" contentEditable={false}>
        <input
          type="text"
          className="sj-tt-math-input"
          value={draft}
          autoFocus
          onChange={(e) => setDraft(e.target.value)}
          onBlur={() => {
            if (draft.trim()) updateAttributes({ latex: draft.trim() })
            setEditing(false)
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              if (draft.trim()) updateAttributes({ latex: draft.trim() })
              setEditing(false)
            } else if (e.key === 'Escape') {
              setDraft(latex)
              setEditing(false)
            }
          }}
        />
      </NodeViewWrapper>
    )
  }

  return (
    <NodeViewWrapper
      as="span"
      className="sj-tt-math-inline"
      contentEditable={false}
      title="点击编辑行内公式"
      onClick={() => {
        setDraft(latex)
        setEditing(true)
      }}
    >
      {katexHtml ? (
        <span dangerouslySetInnerHTML={{ __html: katexHtml }} />
      ) : (
        <code className="sj-tt-math-code">{latex}</code>
      )}
    </NodeViewWrapper>
  )
}

const ObsidianMathInlineNode = TiptapNode.create({
  name: 'obsidianMathInline',
  group: 'inline',
  inline: true,
  atom: true,
  selectable: true,

  addAttributes() {
    return {
      latex: {
        default: '',
        parseHTML: (el) => el.getAttribute('data-latex') || el.textContent || '',
      },
    }
  },

  parseHTML() {
    return [{ tag: 'span[data-obsidian-math="inline"]' }]
  },

  renderHTML({ HTMLAttributes }) {
    return [
      'span',
      mergeAttributes({ 'data-obsidian-math': 'inline', 'data-latex': HTMLAttributes.latex || '' }),
      HTMLAttributes.latex || '',
    ]
  },

  addNodeView() {
    return ReactNodeViewRenderer(ObsidianMathInlineView)
  },

  addStorage() {
    return {
      markdown: {
        serialize(state: MarkdownSerializerLike, node: ProseMirrorNodeLike) {
          state.write(`$${String(node.attrs.latex || '').trim()}$`)
        },
      },
    }
  },
})

function ObsidianMathBlockView({ node, updateAttributes }: ReactNodeViewProps) {
  const latex = String(node.attrs.latex || '')
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(latex)
  const katexHtml = useMemo(() => renderKatexHtmlSafe(latex, true), [latex])

  if (editing) {
    return (
      <NodeViewWrapper className="sj-tt-math-block is-editing" contentEditable={false}>
        <textarea
          className="sj-tt-math-textarea"
          rows={3}
          value={draft}
          autoFocus
          onChange={(e) => setDraft(e.target.value)}
          onBlur={() => {
            if (draft.trim()) updateAttributes({ latex: draft.trim() })
            setEditing(false)
          }}
          onKeyDown={(e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
              e.preventDefault()
              if (draft.trim()) updateAttributes({ latex: draft.trim() })
              setEditing(false)
            } else if (e.key === 'Escape') {
              setDraft(latex)
              setEditing(false)
            }
          }}
        />
      </NodeViewWrapper>
    )
  }

  return (
    <NodeViewWrapper
      className="sj-tt-math-block"
      contentEditable={false}
      title="点击编辑公式块"
      onClick={() => {
        setDraft(latex)
        setEditing(true)
      }}
    >
      {katexHtml ? (
        <div className="sj-tt-math-katex" dangerouslySetInnerHTML={{ __html: katexHtml }} />
      ) : (
        <pre className="sj-tt-math-fallback">
          <code>{latex}</code>
        </pre>
      )}
    </NodeViewWrapper>
  )
}

const ObsidianMathBlockNode = TiptapNode.create({
  name: 'obsidianMathBlock',
  group: 'block',
  atom: true,
  selectable: true,

  addAttributes() {
    return {
      latex: {
        default: '',
        parseHTML: (el) => el.getAttribute('data-latex') || el.textContent || '',
      },
    }
  },

  parseHTML() {
    return [{ tag: 'div[data-obsidian-math="block"]' }]
  },

  renderHTML({ HTMLAttributes }) {
    return [
      'div',
      mergeAttributes({ 'data-obsidian-math': 'block', 'data-latex': HTMLAttributes.latex || '' }),
    ]
  },

  addNodeView() {
    return ReactNodeViewRenderer(ObsidianMathBlockView)
  },

  addStorage() {
    return {
      markdown: {
        serialize(state: MarkdownSerializerLike, node: ProseMirrorNodeLike) {
          const expr = String(node.attrs.latex || '').trim()
          state.ensureNewLine()
          state.write(`$$\n${expr}\n$$`)
          state.closeBlock(node)
        },
      },
    }
  },
})

function extractHeadingSection(markdown: string, heading: string): string {
  const cleanHeading = heading.replace(/^\^/, '').trim().toLowerCase()
  if (!cleanHeading) return markdown
  const lines = markdown.replace(/\r\n/g, '\n').split('\n')
  // Block ID lookup `^blockid`
  if (heading.startsWith('^')) {
    const found = lines.find((l) => l.toLowerCase().includes(`^${cleanHeading}`))
    return found ? found.replace(/\s*\^[a-zA-Z0-9_-]+\s*$/, '').trim() : markdown.slice(0, 420)
  }
  let startIdx = -1
  let startLevel = 6
  for (let i = 0; i < lines.length; i += 1) {
    const m = /^(#{1,6})\s+(.*)$/.exec(lines[i].trim())
    if (m && m[2].trim().toLowerCase() === cleanHeading) {
      startIdx = i
      startLevel = m[1].length
      break
    }
  }
  if (startIdx < 0) return markdown.slice(0, 420)
  const section: string[] = [lines[startIdx]]
  for (let j = startIdx + 1; j < lines.length; j += 1) {
    const m = /^(#{1,6})\s+/.exec(lines[j].trim())
    if (m && m[1].length <= startLevel) break
    section.push(lines[j])
  }
  return section.join('\n').trim()
}

interface WikiLinkNodeOptions {
  currentNoteId?: () => string
  onOpenWikilink?: (target: string) => void
  isResolved?: (target: string) => boolean
  resolveNoteContent?: (targetName: string) => Promise<{ item: KnowledgeItem; body: string } | null>
}

function WikiLinkOrTransclusionView({ node, extension }: ReactNodeViewProps) {
  const target = String(node.attrs.target || '').trim()
  const alias = String(node.attrs.alias || '').trim()
  const embed = Boolean(node.attrs.embed)
  const opts = extension.options as WikiLinkNodeOptions
  const optsRef = useRef(opts)
  optsRef.current = opts

  const [transclusion, setTransclusion] = useState<{
    status: 'loading' | 'ready' | 'missing' | 'cycle'
    title?: string
    excerpt?: string
  }>({ status: 'loading' })

  useEffect(() => {
    if (!embed) return
    let cancelled = false
    const [notePart, subPart] = target.split('#')
    const resolver = optsRef.current.resolveNoteContent
    if (!resolver || !notePart?.trim()) {
      setTransclusion({ status: 'missing' })
      return
    }
    void resolver(notePart.trim())
      .then((res) => {
        if (cancelled) return
        if (!res) {
          setTransclusion({ status: 'missing' })
          return
        }
        // Recursion cycle guard: never embed self inside self
        if (optsRef.current.currentNoteId && res.item.id === optsRef.current.currentNoteId()) {
          setTransclusion({ status: 'cycle', title: res.item.title })
          return
        }
        const rawBody = subPart ? extractHeadingSection(res.body, subPart) : res.body
        const cleanExcerpt = rawBody
          .replace(/```[\s\S]*?```/g, '[代码块]')
          .replace(/!\[\[[^\]]+\]\]/g, '[嵌入内容]')
          .trim()
          .slice(0, 480)
        setTransclusion({
          status: 'ready',
          title: res.item.title,
          excerpt: cleanExcerpt || res.item.summary || '（空笔记）',
        })
      })
      .catch(() => {
        if (!cancelled) setTransclusion({ status: 'missing' })
      })
    return () => {
      cancelled = true
    }
  }, [embed, target])

  const display = alias || target
  const resolved = opts.isResolved ? opts.isResolved(target) : true

  if (!embed) {
    return (
      <NodeViewWrapper
        as="span"
        className={`sj-wikilink-pill ${resolved ? 'is-resolved' : 'is-unresolved'}`}
        title={resolved ? `打开笔记「${target}」` : `点击新建并打开「${target}」`}
        onClick={(e: React.MouseEvent) => {
          e.preventDefault()
          e.stopPropagation()
          opts.onOpenWikilink?.(target)
        }}
      >
        {display}
      </NodeViewWrapper>
    )
  }

  return (
    <NodeViewWrapper className="sj-tt-transclusion-card" contentEditable={false}>
      <div className="sj-tt-transclusion-head">
        <span className="sj-tt-transclusion-icon" aria-hidden="true">
          <FileText size={13} strokeWidth={1.75} />
        </span>
        <span className="sj-tt-transclusion-title">{alias || transclusion.title || target}</span>
        <button
          type="button"
          className="sj-tt-transclusion-open"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => opts.onOpenWikilink?.(target)}
        >
          <span>打开原笔记</span>
          <ExternalLink size={11} strokeWidth={1.8} />
        </button>
      </div>
      <div className="sj-tt-transclusion-body">
        {transclusion.status === 'loading' ? (
          <span className="sj-tt-transclusion-muted">正在加载嵌入笔记…</span>
        ) : transclusion.status === 'cycle' ? (
          <span className="sj-tt-transclusion-muted">已拦截循环自引用：[[{target}]]</span>
        ) : transclusion.status === 'missing' ? (
          <span className="sj-tt-transclusion-muted">未找到笔记「{target}」，点击右上角新建并打开</span>
        ) : (
          <div className="sj-tt-transclusion-text">{transclusion.excerpt}</div>
        )}
      </div>
    </NodeViewWrapper>
  )
}

const WikiLinkNode = TiptapNode.create<WikiLinkNodeOptions>({
  name: 'wikilink',
  group: 'inline',
  inline: true,
  atom: true,
  selectable: true,

  addOptions() {
    return {
      currentNoteId: undefined,
      onOpenWikilink: undefined,
      isResolved: undefined,
      resolveNoteContent: undefined,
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

  addNodeView() {
    return ReactNodeViewRenderer(WikiLinkOrTransclusionView)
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
      resolveImage,
      resolveMedia,
      resolveNoteContent,
      onInsertMediaFiles,
      onCopyText,
      onOpenExternal,
      onClickTag,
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
    const currentNoteIdRef = useRef<string>(noteId)
    currentNoteIdRef.current = noteId
    const allItemsRef = useRef(allItems)
    allItemsRef.current = allItems
    const resolveImageRef = useRef(resolveImage)
    resolveImageRef.current = resolveImage
    const resolveMediaRef = useRef(resolveMedia)
    resolveMediaRef.current = resolveMedia
    const resolveNoteContentRef = useRef(resolveNoteContent)
    resolveNoteContentRef.current = resolveNoteContent
    const onInsertMediaFilesRef = useRef(onInsertMediaFiles)
    onInsertMediaFilesRef.current = onInsertMediaFiles
    const onCopyTextRef = useRef(onCopyText)
    onCopyTextRef.current = onCopyText
    const onOpenExternalRef = useRef(onOpenExternal)
    onOpenExternalRef.current = onOpenExternal
    const onClickTagRef = useRef(onClickTag)
    onClickTagRef.current = onClickTag
    const onOpenWikilinkRef = useRef(onOpenWikilink)
    onOpenWikilinkRef.current = onOpenWikilink
    const onChangeRef = useRef(onChangeMarkdown)
    onChangeRef.current = onChangeMarkdown
    const onSaveRef = useRef(onSaveRequest)
    onSaveRef.current = onSaveRequest

    const [previewImage, setPreviewImage] = useState<{
      url: string
      alt: string
      absPath?: string
      rawSrc: string
    } | null>(null)

    useEffect(() => {
      if (!previewImage) return
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setPreviewImage(null)
      }
      window.addEventListener('keydown', onKey)
      return () => window.removeEventListener('keydown', onKey)
    }, [previewImage])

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
          ObsidianImageNode.configure({
            resolveImage: (rawSrc) =>
              resolveImageRef.current ? resolveImageRef.current(rawSrc) : Promise.resolve(null),
            onPreviewImage: (info) => setPreviewImage(info),
            onOpenExternal: (pathOrUrl) => onOpenExternalRef.current?.(pathOrUrl),
            onCopyText: (text, label) => onCopyTextRef.current?.(text, label),
          }),
          ObsidianMediaNode.configure({
            resolveMedia: (rawSrc) =>
              resolveMediaRef.current ? resolveMediaRef.current(rawSrc) : Promise.resolve(null),
            onOpenExternal: (pathOrUrl) => onOpenExternalRef.current?.(pathOrUrl),
            onCopyText: (text, label) => onCopyTextRef.current?.(text, label),
          }),
          ObsidianCalloutNode,
          ObsidianHighlightMark,
          ObsidianCommentNode,
          ObsidianMathInlineNode,
          ObsidianMathBlockNode,
          WikiLinkNode.configure({
            currentNoteId: () => currentNoteIdRef.current,
            onOpenWikilink: (target) => onOpenWikilinkRef.current(target),
            isResolved: (target) => Boolean(resolveWikilinkTarget(allItemsRef.current, target)),
            resolveNoteContent: (targetName) =>
              resolveNoteContentRef.current ? resolveNoteContentRef.current(targetName) : Promise.resolve(null),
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
          handlePaste: (_view, event) => {
            const inserter = onInsertMediaFilesRef.current
            if (!inserter || !event.clipboardData) return false
            const pastedFiles: File[] = []
            for (const item of Array.from(event.clipboardData.items || [])) {
              if (item.kind === 'file') {
                const f = item.getAsFile()
                if (f && (f.type.startsWith('image/') || classifyObsidianEmbedMedia(f.name) !== 'note')) {
                  pastedFiles.push(f)
                }
              }
            }
            if (pastedFiles.length === 0 && event.clipboardData.files?.length) {
              for (const f of Array.from(event.clipboardData.files)) {
                if (f.type.startsWith('image/') || classifyObsidianEmbedMedia(f.name) !== 'note') {
                  pastedFiles.push(f)
                }
              }
            }
            if (pastedFiles.length === 0) return false
            event.preventDefault()
            void inserter(pastedFiles).then((relPaths) => {
              const ed = editorRef.current
              if (!ed || !relPaths.length) return
              for (const relPath of relPaths) {
                insertMediaIntoEditor(ed, relPath)
              }
            })
            return true
          },
          handleDrop: (_view, event) => {
            const inserter = onInsertMediaFilesRef.current
            const files = Array.from(event.dataTransfer?.files || [])
            if (!inserter || files.length === 0) return false
            const mediaFiles = files.filter(
              (f) =>
                f.type.startsWith('image/') ||
                f.type.startsWith('audio/') ||
                f.type.startsWith('video/') ||
                f.type === 'application/pdf' ||
                classifyObsidianEmbedMedia(f.name) !== 'note',
            )
            if (mediaFiles.length === 0) return false
            event.preventDefault()
            ;(event as DragEvent & { __suijiHandled?: boolean }).__suijiHandled = true
            void inserter(mediaFiles).then((relPaths) => {
              const ed = editorRef.current
              if (!ed || !relPaths.length) return
              for (const relPath of relPaths) {
                insertMediaIntoEditor(ed, relPath)
              }
            })
            return true
          },
          handleClick: (_view, _pos, event) => {
            const targetEl = event.target as HTMLElement | null
            const tagEl = targetEl?.closest?.('[data-tag]') as HTMLElement | null
            if (tagEl && onClickTagRef.current) {
              const tagVal = tagEl.getAttribute('data-tag') || ''
              if (tagVal) {
                event.preventDefault()
                event.stopPropagation()
                onClickTagRef.current(tagVal)
                return true
              }
            }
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

    const insertMediaIntoEditor = useCallback((ed: ReturnType<typeof useEditor>, relPath: string) => {
      if (!ed || !relPath) return
      const kind = classifyObsidianEmbedMedia(relPath)
      const baseName = relPath.replace(/^.*[\\/]/, '')
      if (kind === 'image') {
        ed.chain()
          .focus()
          .insertContent([
            {
              type: 'image',
              attrs: {
                src: relPath,
                target: relPath,
                alt: baseName,
                alias: '',
                obsidianEmbed: true,
              },
            },
            { type: 'text', text: ' ' },
          ])
          .run()
        return
      }
      const mediaKind = kind === 'note' ? 'attachment' : kind
      ed.chain()
        .focus()
        .insertContent([
          {
            type: 'obsidianMedia',
            attrs: {
              mediaKind,
              target: relPath,
              alias: '',
            },
          },
          { type: 'paragraph' },
        ])
        .run()
    }, [])

    useImperativeHandle(
      ref,
      () => ({
        insertWikilinkTrigger: () => {
          editorRef.current?.chain().focus().insertContent('[[').run()
        },
        insertMediaEmbed: (relPath: string) => {
          insertMediaIntoEditor(editorRef.current, relPath)
        },
        getSelectedText: () => {
          const ed = editorRef.current
          if (!ed) return ''
          const { from, to, empty } = ed.state.selection
          if (empty) return ''
          return ed.state.doc.textBetween(from, to, '\n').trim()
        },
      }),
      [insertMediaIntoEditor],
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
            const bubbleW = Math.min(396, Math.max(220, hostRect.width - 16))
            const midX = (startCoords.left + endCoords.right) / 2 - hostRect.left
            const viewportTop = Math.min(startCoords.top, endCoords.top)
            const aboveY = viewportTop - hostRect.top - 46
            const belowY = Math.max(startCoords.bottom, endCoords.bottom) - hostRect.top + 8
            const clampedX = Math.max(4, Math.min(Math.max(4, hostRect.width - bubbleW), midX - bubbleW / 2))
            const y = aboveY < 4 || viewportTop - 46 < 52 ? belowY : aboveY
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
          const estAcH = 220
          const flipUp =
            coords.bottom + 6 + estAcH > window.innerHeight - 10 &&
            coords.top - estAcH - 6 >= 52
          setAcState((prev) => ({
            kind: 'wikilink',
            rangeFrom: blockStartPos + wikiTrig.start,
            rangeTo: from,
            query: wikiTrig.query,
            index: prev?.kind === 'wikilink' && prev.query === wikiTrig.query ? prev.index : 0,
            x: Math.max(8, Math.min(Math.max(8, hostRect.width - 292), coords.left - hostRect.left)),
            y: flipUp
              ? Math.max(8, coords.top - hostRect.top - estAcH - 6)
              : Math.max(24, coords.bottom - hostRect.top + 6),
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
          const estAcH = 200
          const flipUp =
            coords.bottom + 6 + estAcH > window.innerHeight - 10 &&
            coords.top - estAcH - 6 >= 52
          setAcState((prev) => ({
            kind: 'tag',
            rangeFrom: blockStartPos + tagTrig.start,
            rangeTo: from,
            query: tagTrig.query,
            index: prev?.kind === 'tag' && prev.query === tagTrig.query ? prev.index : 0,
            x: Math.max(8, Math.min(Math.max(8, hostRect.width - 248), coords.left - hostRect.left)),
            y: flipUp
              ? Math.max(8, coords.top - hostRect.top - estAcH - 6)
              : Math.max(24, coords.bottom - hostRect.top + 6),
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

        {/* Click-to-Preview Image Lightbox */}
        {previewImage && (
          <div
            className="sj-image-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={previewImage.alt || '图片预览'}
            onClick={() => setPreviewImage(null)}
          >
            <div className="sj-image-lightbox-card" onClick={(e) => e.stopPropagation()}>
              <div className="sj-image-lightbox-head">
                <span className="sj-image-lightbox-title" title={previewImage.rawSrc}>
                  {previewImage.alt || previewImage.rawSrc}
                </span>
                <div className="sj-image-lightbox-btns">
                  {(previewImage.absPath || /^https?:\/\//i.test(previewImage.rawSrc)) &&
                    onOpenExternal && (
                      <button
                        type="button"
                        className="sj-ghost-btn sj-ghost-btn-xs"
                        onClick={() => onOpenExternal(previewImage.absPath || previewImage.rawSrc)}
                      >
                        <ExternalLink size={12} strokeWidth={1.7} />
                        <span>外部打开</span>
                      </button>
                    )}
                  <button
                    type="button"
                    className="sj-icon-btn"
                    aria-label="关闭预览"
                    onClick={() => setPreviewImage(null)}
                  >
                    <X size={15} strokeWidth={1.8} />
                  </button>
                </div>
              </div>
              <div className="sj-image-lightbox-body">
                <img src={previewImage.url} alt={previewImage.alt} className="sj-image-lightbox-img" />
              </div>
            </div>
          </div>
        )}
      </div>
    )
  },
)
