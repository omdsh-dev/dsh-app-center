/**
 * Zero-dependency Rich Markdown renderer (`MarkdownRich.tsx`):
 * - Supports headings, paragraphs, lists, tables, blockquotes (neutral inset, zero left stripe),
 *   fenced code blocks, full LaTeX display & inline math (`$$...$$`, `\[...\]`, `$...$`, `\(...\)`)
 *   with automatic global `katex.renderToString` fallback (neutral `<code>` on error, never red HTML),
 *   streaming-safe visual fenced blocks (`dsh-ui`, `visual-svg`, `visual-html`, `visual-diagram`,
 *   `visual-chart`, `visual` via `renderVisualBlock`), clickable `[p.N]` / `[p.3, p.5]` / `[第N页]` /
 *   `[[note]]` citations, markdown links, and bare `https://` URLs.
 * - Pure parser exports (`parseRichMarkdown`, `parseInlineTokens`, `extractVisualFences`,
 *   `extractCitations`) for unit testing and non-React consumers.
 */
import React, { useMemo, useState } from 'react'
import { CheckIcon, CopyIcon, QuietSpinner } from './icons'
import type { CitationTarget, DuiLocale, VisualBlockPayload } from './types'

export type InlineToken =
  | { type: 'text'; value: string }
  | { type: 'code'; value: string }
  | { type: 'math'; value: string }
  | { type: 'bold'; value: string }
  | { type: 'italic'; value: string }
  | { type: 'strike'; value: string }
  | { type: 'link'; label: string; href: string }
  | { type: 'citation'; citation: CitationTarget }

export type MarkdownBlock =
  | { type: 'heading'; level: 1 | 2 | 3 | 4; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'code'; lang: string; code: string; closed?: boolean }
  | { type: 'visual'; payload: VisualBlockPayload }
  | { type: 'math'; latex: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'blockquote'; lines: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'hr' }

const VISUAL_FENCE_RE = /^(?:(dsh-ui)|visual(?:-(svg|html|diagram|chart|dsh-ui))?)(?:\s+(.*))?$/i
const SAFE_HREF_RE = /^(?:https?:\/\/|mailto:|#|\/(?!\/))/i
const PAGE_GROUP_RE =
  /^\[((?:p\.?\s*|第\s*)\d+(?:\s*页)?(?:\s*[,，、;；]\s*(?:p\.?\s*|第\s*)?\d+(?:\s*页)?)*)\]$/i

function parseFenceMeta(metaRaw: string | undefined): { title?: string; caption?: string; height?: number } {
  if (!metaRaw) return {}
  const out: { title?: string; caption?: string; height?: number } = {}
  const titleMatch = /title\s*=\s*(?:"([^"]+)"|'([^']+)'|(\S+))/i.exec(metaRaw)
  if (titleMatch) out.title = (titleMatch[1] ?? titleMatch[2] ?? titleMatch[3] ?? '').trim()
  const captionMatch = /caption\s*=\s*(?:"([^"]+)"|'([^']+)')/i.exec(metaRaw)
  if (captionMatch) out.caption = (captionMatch[1] ?? captionMatch[2] ?? '').trim()
  const heightMatch = /height\s*=\s*(\d{2,4})/i.exec(metaRaw)
  if (heightMatch) out.height = Number(heightMatch[1])
  return out
}

function buildVisualPayload(
  langSuffix: string | undefined,
  metaRaw: string | undefined,
  body: string,
  closed: boolean,
): VisualBlockPayload {
  const meta = parseFenceMeta(metaRaw)
  const rawBody = body.trim()
  const normalizedKind = langSuffix ? (langSuffix.toLowerCase() as VisualBlockPayload['kind']) : undefined

  if (!normalizedKind && rawBody.startsWith('{') && rawBody.endsWith('}')) {
    try {
      const parsed = JSON.parse(rawBody) as Record<string, unknown>
      const kind = parsed.kind
      if (
        (kind === 'svg' || kind === 'html' || kind === 'diagram' || kind === 'chart' || kind === 'dsh-ui') &&
        typeof parsed.content === 'string'
      ) {
        return {
          kind,
          title: typeof parsed.title === 'string' ? parsed.title : meta.title,
          caption: typeof parsed.caption === 'string' ? parsed.caption : meta.caption,
          content: parsed.content,
          aspectRatio: typeof parsed.aspectRatio === 'string' ? parsed.aspectRatio : undefined,
          height: typeof parsed.height === 'number' ? parsed.height : meta.height,
          rawLanguage: 'visual',
          closed,
        }
      }
    } catch {
      // Fall through to raw payload
    }
  }

  let title = meta.title
  let caption = meta.caption
  if (!title) {
    const commentTitle = /^<!--\s*title:\s*(.+?)\s*-->/i.exec(rawBody)
    if (commentTitle) title = commentTitle[1].trim()
  }
  if (!caption) {
    const commentCap = /<!--\s*caption:\s*(.+?)\s*-->/i.exec(rawBody)
    if (commentCap) caption = commentCap[1].trim()
  }

  const inferredKind: VisualBlockPayload['kind'] =
    normalizedKind ?? (/<svg[\s>]/i.test(rawBody) ? 'svg' : 'html')

  return {
    kind: inferredKind,
    ...(title ? { title } : {}),
    ...(caption ? { caption } : {}),
    content: rawBody,
    ...(meta.height ? { height: meta.height } : {}),
    rawLanguage:
      normalizedKind === 'dsh-ui'
        ? 'dsh-ui'
        : langSuffix
          ? `visual-${langSuffix.toLowerCase()}`
          : 'visual',
    closed,
  }
}

function splitTableRow(line: string): string[] {
  let trimmed = line.trim()
  if (trimmed.startsWith('|')) trimmed = trimmed.slice(1)
  if (trimmed.endsWith('|')) trimmed = trimmed.slice(0, -1)
  return trimmed.split('|').map((cell) => cell.trim())
}

function isTableSeparator(line: string): boolean {
  const trimmed = line.trim()
  if (!trimmed.includes('-')) return false
  const cells = splitTableRow(trimmed)
  return cells.length > 0 && cells.every((c) => /^:?-{2,}:?$/.test(c))
}

function trimBareUrlTrailing(rawUrl: string): { url: string; trailing: string } {
  let url = rawUrl
  let trailing = ''
  while (url.length > 0) {
    const last = url[url.length - 1]
    if (/[.,;:!?'"，。；：！？、]/.test(last)) {
      trailing = last + trailing
      url = url.slice(0, -1)
      continue
    }
    if (last === ')') {
      const opens = (url.match(/\(/g) || []).length
      const closes = (url.match(/\)/g) || []).length
      if (closes > opens) {
        trailing = last + trailing
        url = url.slice(0, -1)
        continue
      }
    }
    if (last === ']') {
      const opens = (url.match(/\[/g) || []).length
      const closes = (url.match(/\]/g) || []).length
      if (closes > opens) {
        trailing = last + trailing
        url = url.slice(0, -1)
        continue
      }
    }
    break
  }
  return { url, trailing }
}

/**
 * Parse markdown source into structured blocks including streaming-safe visual fences
 * and both `$$...$$` and `\[...\]` display math blocks.
 */
export function parseRichMarkdown(text: string): MarkdownBlock[] {
  const lines = String(text ?? '').replace(/\r\n/g, '\n').split('\n')
  const blocks: MarkdownBlock[] = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i] ?? ''
    const trimmed = line.trim()

    if (!trimmed) {
      i += 1
      continue
    }

    // Fenced code / visual block (tracks whether closing fence was seen)
    const fenceMatch = /^(`{3,}|~{3,})\s*(.*)$/.exec(trimmed)
    if (fenceMatch) {
      const fence = fenceMatch[1]
      const fenceChar = fence[0]
      const fenceLen = fence.length
      const info = (fenceMatch[2] ?? '').trim()
      const codeLines: string[] = []
      let closed = false
      i += 1
      while (i < lines.length) {
        const cur = (lines[i] ?? '').trim()
        if (cur.startsWith(fenceChar.repeat(fenceLen)) && cur.replace(new RegExp(`\\${fenceChar}`, 'g'), '').trim() === '') {
          closed = true
          i += 1
          break
        }
        codeLines.push(lines[i] ?? '')
        i += 1
      }
      const visualMatch = VISUAL_FENCE_RE.exec(info)
      if (visualMatch) {
        const langSuffix = visualMatch[1] || visualMatch[2]
        const metaRaw = visualMatch[3]
        blocks.push({
          type: 'visual',
          payload: buildVisualPayload(langSuffix, metaRaw, codeLines.join('\n'), closed),
        })
      } else {
        blocks.push({
          type: 'code',
          lang: info.split(/\s+/)[0] || '',
          code: codeLines.join('\n'),
          closed,
        })
      }
      continue
    }

    // Display math block: $$ ... $$
    if (trimmed.startsWith('$$')) {
      const singleLine = /^\$\$(.+)\$\$$/.exec(trimmed)
      if (singleLine) {
        blocks.push({ type: 'math', latex: singleLine[1].trim() })
        i += 1
        continue
      }
      const mathLines: string[] = []
      const restFirst = trimmed.slice(2).trim()
      if (restFirst) mathLines.push(restFirst)
      i += 1
      while (i < lines.length) {
        const cur = (lines[i] ?? '').trim()
        if (cur.endsWith('$$')) {
          const before = cur.slice(0, -2).trim()
          if (before) mathLines.push(before)
          i += 1
          break
        }
        mathLines.push(lines[i] ?? '')
        i += 1
      }
      blocks.push({ type: 'math', latex: mathLines.join('\n').trim() })
      continue
    }

    // Display math block: \[ ... \]
    if (trimmed.startsWith('\\[')) {
      const singleLine = /^\\\[(.+)\\\]$/.exec(trimmed)
      if (singleLine) {
        blocks.push({ type: 'math', latex: singleLine[1].trim() })
        i += 1
        continue
      }
      const mathLines: string[] = []
      const restFirst = trimmed.slice(2).trim()
      if (restFirst) mathLines.push(restFirst)
      i += 1
      while (i < lines.length) {
        const cur = (lines[i] ?? '').trim()
        if (cur.endsWith('\\]')) {
          const before = cur.slice(0, -2).trim()
          if (before) mathLines.push(before)
          i += 1
          break
        }
        mathLines.push(lines[i] ?? '')
        i += 1
      }
      blocks.push({ type: 'math', latex: mathLines.join('\n').trim() })
      continue
    }

    // Horizontal rule
    if (/^(?:---+|\*\*\*+|___+)$/.test(trimmed)) {
      blocks.push({ type: 'hr' })
      i += 1
      continue
    }

    // Headings (# .. ####)
    const headingMatch = /^(#{1,4})\s+(.+)$/.exec(trimmed)
    if (headingMatch) {
      blocks.push({
        type: 'heading',
        level: Math.min(4, headingMatch[1].length) as 1 | 2 | 3 | 4,
        text: headingMatch[2].trim(),
      })
      i += 1
      continue
    }

    // Blockquote
    if (/^>\s?/.test(trimmed)) {
      const qLines: string[] = []
      while (i < lines.length && /^>\s?/.test((lines[i] ?? '').trim())) {
        qLines.push((lines[i] ?? '').trim().replace(/^>\s?/, ''))
        i += 1
      }
      blocks.push({ type: 'blockquote', lines: qLines })
      continue
    }

    // Table
    if (trimmed.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1] ?? '')) {
      const headers = splitTableRow(line)
      i += 2
      const rows: string[][] = []
      while (i < lines.length) {
        const rowLine = (lines[i] ?? '').trim()
        if (!rowLine || !rowLine.includes('|')) break
        rows.push(splitTableRow(rowLine))
        i += 1
      }
      blocks.push({ type: 'table', headers, rows })
      continue
    }

    // Unordered list
    if (/^\s*[-*•]\s+/.test(line)) {
      const items: string[] = []
      while (i < lines.length && /^\s*[-*•]\s+/.test(lines[i] ?? '')) {
        items.push((lines[i] ?? '').replace(/^\s*[-*•]\s+/, ''))
        i += 1
      }
      blocks.push({ type: 'ul', items })
      continue
    }

    // Ordered list
    if (/^\s*\d+[.)]\s+/.test(line)) {
      const items: string[] = []
      while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i] ?? '')) {
        items.push((lines[i] ?? '').replace(/^\s*\d+[.)]\s+/, ''))
        i += 1
      }
      blocks.push({ type: 'ol', items })
      continue
    }

    // Paragraph
    const paraLines: string[] = [line]
    i += 1
    while (i < lines.length) {
      const next = lines[i] ?? ''
      const nextTrimmed = next.trim()
      if (
        !nextTrimmed ||
        /^(`{3,}|~{3,})/.test(nextTrimmed) ||
        nextTrimmed.startsWith('$$') ||
        nextTrimmed.startsWith('\\[') ||
        /^(#{1,4})\s+/.test(nextTrimmed) ||
        /^>\s?/.test(nextTrimmed) ||
        /^\s*[-*•]\s+/.test(next) ||
        /^\s*\d+[.)]\s+/.test(next) ||
        /^(?:---+|\*\*\*+|___+)$/.test(nextTrimmed)
      ) {
        break
      }
      paraLines.push(next)
      i += 1
    }
    blocks.push({ type: 'paragraph', text: paraLines.join('\n') })
  }

  return blocks
}

/**
 * Parse inline markdown tokens including `[p.N]`, `[p.3, p.5]`, `[第N页]`, `[[note]]` citations,
 * inline `$math$` & `\(math\)`, `` `code` ``, `**bold**`, `*italic*`, `~~strike~~`,
 * safe `[text](url)` links, and bare `https://...` URLs.
 */
export function parseInlineTokens(text: string): InlineToken[] {
  const tokens: InlineToken[] = []
  const pattern =
    /(`[^`\n]+`|\[\[[^\]\n]+?\]\]|\[(?:p\.?\s*|第\s*)\d+(?:\s*页)?(?:\s*[,，、;；]\s*(?:p\.?\s*|第\s*)?\d+(?:\s*页)?)*\]|\[[^\]\n]+\]\([^)\n]+\)|\\\((?:[^\\\n]|\\(?!\)))+?\\\)|\*\*[^*\n]+\*\*|~~[^~\n]+~~|\*(?!\s)[^*\n]+?(?<!\s)\*|\$(?!\$)(?!\s)[^$\n]+?(?<!\s)\$|https?:\/\/[^\s<>"\u3000-\u303f\uff00-\uffef\u4e00-\u9fff]+)/gi

  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'text', value: text.slice(lastIndex, match.index) })
    }
    const raw = match[0]

    if (raw.startsWith('`') && raw.endsWith('`')) {
      tokens.push({ type: 'code', value: raw.slice(1, -1) })
    } else if (raw.startsWith('[[') && raw.endsWith(']]')) {
      const inner = raw.slice(2, -2)
      const pipeIdx = inner.indexOf('|')
      const noteRef = (pipeIdx >= 0 ? inner.slice(0, pipeIdx) : inner).trim()
      const label = (pipeIdx >= 0 ? inner.slice(pipeIdx + 1) : inner).trim()
      if (noteRef) {
        tokens.push({
          type: 'citation',
          citation: { kind: 'note', raw, noteRef, label: label || noteRef },
        })
      } else {
        tokens.push({ type: 'text', value: raw })
      }
    } else if (PAGE_GROUP_RE.test(raw)) {
      const inner = raw.slice(1, -1)
      const parts = inner.split(/\s*[,，、;；]\s*/).filter(Boolean)
      const pages: number[] = []
      for (const part of parts) {
        const numMatch = /(\d+)/.exec(part)
        if (numMatch) pages.push(Number(numMatch[1]))
      }
      if (pages.length === 1) {
        tokens.push({
          type: 'citation',
          citation: { kind: 'page', raw, page: pages[0], label: `p.${pages[0]}` },
        })
      } else if (pages.length > 1) {
        for (const page of pages) {
          tokens.push({
            type: 'citation',
            citation: { kind: 'page', raw: `[p.${page}]`, page, label: `p.${page}` },
          })
        }
      } else {
        tokens.push({ type: 'text', value: raw })
      }
    } else if (raw.startsWith('[') && raw.includes('](') && raw.endsWith(')')) {
      const splitIdx = raw.indexOf('](')
      const label = raw.slice(1, splitIdx)
      const href = raw.slice(splitIdx + 2, -1).trim()
      if (SAFE_HREF_RE.test(href)) {
        tokens.push({ type: 'link', label, href })
      } else {
        tokens.push({ type: 'text', value: label })
      }
    } else if (raw.startsWith('\\(') && raw.endsWith('\\)')) {
      const inner = raw.slice(2, -2).trim()
      if (inner) {
        tokens.push({ type: 'math', value: inner })
      } else {
        tokens.push({ type: 'text', value: raw })
      }
    } else if (raw.startsWith('**') && raw.endsWith('**')) {
      tokens.push({ type: 'bold', value: raw.slice(2, -2) })
    } else if (raw.startsWith('~~') && raw.endsWith('~~')) {
      tokens.push({ type: 'strike', value: raw.slice(2, -2) })
    } else if (raw.startsWith('*') && raw.endsWith('*')) {
      tokens.push({ type: 'italic', value: raw.slice(1, -1) })
    } else if (raw.startsWith('$') && raw.endsWith('$')) {
      const inner = raw.slice(1, -1)
      // Avoid mis-parsing plain currency spans like "$10 to $20" as math
      if (/^\d[\d.,]*(\s+(to|and|-|–)\s+)?/i.test(inner) && !/[\\^_=+\-*/(){}]/.test(inner)) {
        tokens.push({ type: 'text', value: raw })
      } else {
        tokens.push({ type: 'math', value: inner })
      }
    } else if (/^https?:\/\//i.test(raw)) {
      const { url, trailing } = trimBareUrlTrailing(raw)
      if (url && SAFE_HREF_RE.test(url)) {
        tokens.push({ type: 'link', label: url, href: url })
        if (trailing) tokens.push({ type: 'text', value: trailing })
      } else {
        tokens.push({ type: 'text', value: raw })
      }
    } else {
      tokens.push({ type: 'text', value: raw })
    }

    lastIndex = match.index + raw.length
  }

  if (lastIndex < text.length) {
    tokens.push({ type: 'text', value: text.slice(lastIndex) })
  }

  return tokens
}

/** Extract all visual fenced blocks (`dsh-ui`, `visual-svg`, `visual-html`, etc.) from markdown text. */
export function extractVisualFences(text: string): VisualBlockPayload[] {
  const blocks = parseRichMarkdown(text)
  const out: VisualBlockPayload[] = []
  for (const b of blocks) {
    if (b.type === 'visual') out.push(b.payload)
  }
  return out
}

/** Extract all `[p.N]` / `[p.3, p.5]` / `[第N页]` / `[[note]]` citations from markdown text. */
export function extractCitations(text: string): CitationTarget[] {
  const blocks = parseRichMarkdown(text)
  const out: CitationTarget[] = []
  const collect = (str: string, depth = 0) => {
    if (depth > 3) return
    for (const tok of parseInlineTokens(str)) {
      if (tok.type === 'citation') {
        out.push(tok.citation)
      } else if (tok.type === 'bold' || tok.type === 'italic' || tok.type === 'strike') {
        collect(tok.value, depth + 1)
      }
    }
  }
  for (const block of blocks) {
    if (block.type === 'paragraph' || block.type === 'heading') {
      collect(block.text)
    } else if (block.type === 'ul' || block.type === 'ol') {
      for (const item of block.items) collect(item)
    } else if (block.type === 'blockquote') {
      for (const line of block.lines) collect(line)
    } else if (block.type === 'table') {
      for (const h of block.headers) collect(h)
      for (const row of block.rows) {
        for (const cell of row) collect(cell)
      }
    }
  }
  return out
}

function renderWithGlobalKatex(latex: string, displayMode: boolean): string | null {
  const katex = (
    globalThis as unknown as {
      katex?: { renderToString?: (tex: string, opts?: Record<string, unknown>) => string }
    }
  )?.katex
  if (!katex || typeof katex.renderToString !== 'function') return null
  try {
    const html = katex.renderToString(latex, {
      displayMode,
      throwOnError: true,
      strict: false,
    })
    if (typeof html === 'string' && html.length > 0 && !html.includes('katex-error')) {
      return html
    }
    return null
  } catch {
    return null
  }
}

function sanitizeFallbackSvg(svg: string): string {
  return svg
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/javascript\s*:/gi, '')
}

function StreamingVisualSkeleton({
  payload,
  locale,
}: {
  payload: VisualBlockPayload
  locale: DuiLocale
}) {
  return (
    <div className="dui-tray dui-visual-skeleton" role="status" aria-live="polite">
      <div className="dui-tray-inner dui-visual-skeleton-inner">
        <div className="dui-visual-skeleton-row">
          <QuietSpinner size={13} className="dui-activity-spinner" />
          <span className="dui-visual-skeleton-label">
            {payload.title
              ? locale === 'en'
                ? `Generating visual view: ${payload.title}…`
                : `正在生成可视化视图：${payload.title}…`
              : locale === 'en'
                ? 'Generating visual view…'
                : '正在生成可视化视图…'}
          </span>
        </div>
        <div className="dui-visual-skeleton-bars" aria-hidden="true">
          <span className="dui-skeleton-line" style={{ width: '78%' }} />
          <span className="dui-skeleton-line" style={{ width: '54%' }} />
        </div>
      </div>
    </div>
  )
}

function DefaultVisualFallback({
  payload,
  locale,
}: {
  payload: VisualBlockPayload
  locale: DuiLocale
}) {
  const [copied, setCopied] = useState(false)
  const safeSvg = useMemo(
    () => (payload.kind === 'svg' ? sanitizeFallbackSvg(payload.content) : ''),
    [payload.kind, payload.content],
  )

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(payload.content).then(() => {
        setCopied(true)
        window.setTimeout(() => setCopied(false), 1600)
      })
    }
  }

  return (
    <div className="dui-tray dui-visual-fallback">
      <div className="dui-tray-head">
        <div className="dui-visual-fallback-meta">
          <span className="dui-pill">{payload.kind.toUpperCase()}</span>
          {payload.title && <span className="dui-visual-fallback-title">{payload.title}</span>}
        </div>
        <button
          type="button"
          className="dui-icon-btn"
          aria-label={locale === 'en' ? 'Copy source' : '复制源码'}
          title={locale === 'en' ? 'Copy source' : '复制源码'}
          onClick={handleCopy}
        >
          {copied ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
        </button>
      </div>
      <div className="dui-tray-inner dui-visual-fallback-body">
        {payload.kind === 'svg' && /<svg[\s>]/i.test(safeSvg) ? (
          <div
            className="dui-visual-svg-stage"
            // Sanitized above: strips script, foreignObject, on*, javascript:
            dangerouslySetInnerHTML={{ __html: safeSvg }}
          />
        ) : payload.kind === 'html' ? (
          <iframe
            className="dui-visual-iframe"
            sandbox="allow-scripts"
            title={payload.title || 'Visual preview'}
            style={{ height: payload.height ? `${Math.min(640, Math.max(160, payload.height))}px` : '260px' }}
            srcDoc={payload.content}
          />
        ) : (
          <pre className="dui-md-pre">
            <code>{payload.content}</code>
          </pre>
        )}
        {payload.caption && <p className="dui-visual-caption">{payload.caption}</p>}
      </div>
    </div>
  )
}

function CodeBlock({ lang, code, locale }: { lang: string; code: string; locale: DuiLocale }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(code).then(() => {
        setCopied(true)
        window.setTimeout(() => setCopied(false), 1600)
      })
    }
  }
  return (
    <div className="dui-md-codewrap">
      <div className="dui-md-codebar">
        <span className="dui-mono dui-md-codelang">{lang || 'code'}</span>
        <button
          type="button"
          className="dui-code-copy"
          aria-label={locale === 'en' ? 'Copy code' : '复制代码'}
          onClick={copy}
        >
          {copied ? <CheckIcon size={11} /> : <CopyIcon size={11} />}
          <span>{copied ? (locale === 'en' ? 'Copied' : '已复制') : (locale === 'en' ? 'Copy' : '复制')}</span>
        </button>
      </div>
      <pre className="dui-md-pre">
        <code>{code}</code>
      </pre>
    </div>
  )
}

export interface MarkdownRichProps {
  text: string
  className?: string
  locale?: DuiLocale
  /** True while content is still streaming; protects unclosed visual fences (`dsh-ui`) from premature mount. */
  streaming?: boolean
  /** Optional KaTeX/math renderer prop: `(latex, displayMode) => ReactNode`. Falls back to `globalThis.katex` then neutral `<code>`. */
  renderMath?: (latex: string, displayMode: boolean) => React.ReactNode
  /** Optional visual block renderer prop (e.g., `GenuiBlock` from `@changfenhuang/dsh-genui/embed`). */
  renderVisualBlock?: (payload: VisualBlockPayload, index: number) => React.ReactNode
  /** Called when a user clicks a `[p.N]` or `[[note]]` citation pill. */
  onCitationClick?: (citation: CitationTarget) => void
}

export function MarkdownRich({
  text,
  className,
  locale = 'zh',
  streaming = false,
  renderMath,
  renderVisualBlock,
  onCitationClick,
}: MarkdownRichProps) {
  const blocks = useMemo(() => parseRichMarkdown(text), [text])

  const renderMathContent = (latex: string, displayMode: boolean): React.ReactNode => {
    if (renderMath) {
      try {
        const custom = renderMath(latex, displayMode)
        if (custom !== null && custom !== undefined) return custom
      } catch {
        // Fall through to neutral code fallback
      }
    } else {
      const katexHtml = renderWithGlobalKatex(latex, displayMode)
      if (katexHtml) {
        return (
          <span
            className="dui-md-katex"
            // Rendered by KaTeX with throwOnError: true and verified free of katex-error
            dangerouslySetInnerHTML={{ __html: katexHtml }}
          />
        )
      }
    }
    return displayMode ? (
      <pre className="dui-md-pre">
        <code>{latex}</code>
      </pre>
    ) : (
      <code className="dui-md-code">{latex}</code>
    )
  }

  const renderInline = (source: string, depth = 0): React.ReactNode[] => {
    const tokens = parseInlineTokens(source)
    return tokens.map((tok, idx) => {
      switch (tok.type) {
        case 'text':
          return <React.Fragment key={idx}>{tok.value}</React.Fragment>
        case 'code':
          return (
            <code key={idx} className="dui-md-code">
              {tok.value}
            </code>
          )
        case 'bold':
          return <strong key={idx}>{depth < 3 ? renderInline(tok.value, depth + 1) : tok.value}</strong>
        case 'italic':
          return <em key={idx}>{depth < 3 ? renderInline(tok.value, depth + 1) : tok.value}</em>
        case 'strike':
          return <del key={idx}>{depth < 3 ? renderInline(tok.value, depth + 1) : tok.value}</del>
        case 'math':
          return (
            <span key={idx} className="dui-md-math-inline">
              {renderMathContent(tok.value, false)}
            </span>
          )
        case 'link':
          return (
            <a
              key={idx}
              className="dui-md-link"
              href={tok.href}
              target={tok.href.startsWith('#') ? undefined : '_blank'}
              rel="noopener noreferrer"
            >
              {tok.label}
            </a>
          )
        case 'citation': {
          const cit = tok.citation
          return (
            <button
              key={idx}
              type="button"
              className="dui-citation-pill dui-num"
              data-kind={cit.kind}
              title={cit.kind === 'page' ? `${locale === 'en' ? 'Jump to page' : '跳转到第'} ${cit.page}` : cit.noteRef}
              onClick={() => onCitationClick?.(cit)}
            >
              {cit.label}
            </button>
          )
        }
      }
    })
  }

  let visualIdx = 0

  return (
    <div className={className ? `dui-md ${className}` : 'dui-md'}>
      {blocks.map((block, idx) => {
        switch (block.type) {
          case 'heading': {
            const cls = `dui-md-heading dui-md-h${block.level}`
            return (
              <p key={idx} className={cls} role="heading" aria-level={block.level + 1}>
                {renderInline(block.text)}
              </p>
            )
          }
          case 'paragraph':
            return (
              <p key={idx} className="dui-md-p">
                {renderInline(block.text)}
              </p>
            )
          case 'code':
            return <CodeBlock key={idx} lang={block.lang} code={block.code} locale={locale} />
          case 'visual': {
            const curVisualIdx = visualIdx++
            if (streaming && block.payload.closed === false) {
              return (
                <div key={idx} className="dui-md-visual">
                  <StreamingVisualSkeleton payload={block.payload} locale={locale} />
                </div>
              )
            }
            return (
              <div key={idx} className="dui-md-visual">
                {renderVisualBlock ? (
                  renderVisualBlock(block.payload, curVisualIdx)
                ) : (
                  <DefaultVisualFallback payload={block.payload} locale={locale} />
                )}
              </div>
            )
          }
          case 'math':
            return (
              <div key={idx} className="dui-md-math-block">
                {renderMathContent(block.latex, true)}
              </div>
            )
          case 'ul':
            return (
              <ul key={idx} className="dui-md-list">
                {block.items.map((item, i) => (
                  <li key={i}>{renderInline(item)}</li>
                ))}
              </ul>
            )
          case 'ol':
            return (
              <ol key={idx} className="dui-md-list">
                {block.items.map((item, i) => (
                  <li key={i}>{renderInline(item)}</li>
                ))}
              </ol>
            )
          case 'blockquote':
            return (
              <div key={idx} className="dui-md-quote" role="note">
                {block.lines.map((line, i) => (
                  <p key={i} className="dui-md-p">
                    {renderInline(line)}
                  </p>
                ))}
              </div>
            )
          case 'table':
            return (
              <div key={idx} className="dui-md-table-wrap">
                <table className="dui-md-table">
                  <thead>
                    <tr>
                      {block.headers.map((h, i) => (
                        <th key={i}>{renderInline(h)}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx}>{renderInline(cell)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          case 'hr':
            return <hr key={idx} className="dui-md-hr" />
        }
      })}
    </div>
  )
}
