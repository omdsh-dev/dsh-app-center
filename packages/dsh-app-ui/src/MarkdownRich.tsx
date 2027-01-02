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
import React, { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { CheckIcon, CloseIcon, CopyIcon, ImageIcon, QuietSpinner } from './icons'
import type { CitationTarget, DshAppGlobalLike, DuiLocale, VisualBlockPayload } from './types'

export type ImageUrlResolver = (
  src: string,
) => string | null | undefined | Promise<string | null | undefined>

export interface MarkdownImageInfo {
  alt: string
  src: string
  title?: string
  href?: string
  width?: number
  height?: number
}

export type InlineToken =
  | { type: 'text'; value: string }
  | { type: 'code'; value: string }
  | { type: 'math'; value: string }
  | { type: 'bold'; value: string }
  | { type: 'italic'; value: string }
  | { type: 'strike'; value: string }
  | { type: 'link'; label: string; href: string }
  | { type: 'image'; alt: string; src: string; title?: string; href?: string; width?: number; height?: number }
  | { type: 'citation'; citation: CitationTarget }

export type MarkdownBlock =
  | { type: 'heading'; level: 1 | 2 | 3 | 4; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'image'; alt: string; src: string; title?: string; href?: string; width?: number; height?: number }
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
const SAFE_DIRECT_IMG_RE =
  /^(?:https?:\/\/|blob:|data:image\/(?:png|jpeg|jpg|gif|webp|avif|bmp|svg\+xml|x-icon|vnd\.microsoft\.icon)[;,])/i
const UNSAFE_SCHEME_RE = /^(?:javascript|vbscript|data|mailto|tel):/i
const PAGE_GROUP_RE =
  /^\[((?:p\.?\s*|第\s*)\d+(?:\s*页)?(?:\s*[,，、;；]\s*(?:p\.?\s*|第\s*)?\d+(?:\s*页)?)*)\]$/i

function isUnsafeImageScheme(src: string): boolean {
  const trimmed = String(src ?? '').trim()
  if (!trimmed) return true
  if (SAFE_DIRECT_IMG_RE.test(trimmed)) return false
  return UNSAFE_SCHEME_RE.test(trimmed)
}

/** Returns true if `src` is a directly renderable safe image URL (`https:`, `http:`, `blob:`, `data:image/*`) or a `/v1/...` Bridge path. */
export function isSafeImageSrc(src: string): boolean {
  const trimmed = String(src ?? '').trim()
  if (!trimmed) return false
  if (SAFE_DIRECT_IMG_RE.test(trimmed)) return true
  if (/^\/v1\//i.test(trimmed)) return true
  return false
}

function readEmbeddedBridgeContext(): { httpUrl: string; appId: string; token: string } | null {
  const g = globalThis as unknown as {
    __DSH_APP_EMBED__?: { httpUrl?: string; appId?: string; token?: string; appToken?: string }
    location?: { href?: string }
  }
  const embed = g.__DSH_APP_EMBED__
  if (embed && typeof embed === 'object') {
    const httpUrl = typeof embed.httpUrl === 'string' ? embed.httpUrl.replace(/\/+$/, '') : ''
    const appId = typeof embed.appId === 'string' ? embed.appId : ''
    const token =
      typeof embed.token === 'string' && embed.token
        ? embed.token
        : typeof embed.appToken === 'string'
          ? embed.appToken
          : ''
    if (httpUrl && appId && token) return { httpUrl, appId, token }
  }
  if (g.location && typeof g.location.href === 'string') {
    try {
      const u = new URL(g.location.href)
      const tokenPathMatch = /^\/v1\/apps\/([^/]+)\/t\/([^/]+)\/ui(?:\/|$)/.exec(u.pathname)
      if (tokenPathMatch) {
        return {
          httpUrl: u.origin.replace(/\/+$/, ''),
          appId: decodeURIComponent(tokenPathMatch[1]),
          token: decodeURIComponent(tokenPathMatch[2]),
        }
      }
      const legacyMatch = /^\/v1\/apps\/([^/]+)\/ui(?:\/|$)/.exec(u.pathname)
      const tok = u.searchParams.get('token') || ''
      if (legacyMatch && tok) {
        return {
          httpUrl: u.origin.replace(/\/+$/, ''),
          appId: decodeURIComponent(legacyMatch[1]),
          token: tok,
        }
      }
    } catch {
      // ignore non-HTTP location
    }
  }
  return null
}

/**
 * Default synchronous image URL resolver:
 * - Passes through `https://`, `http://`, `blob:`, and safe `data:image/*` URLs verbatim.
 * - Rejects unsafe protocols (`javascript:`, `vbscript:`, non-image `data:`, `mailto:`).
 * - Resolves `/v1/...` Bridge paths and local/app-relative paths (`attachments/...`,
 *   `captures/...`, `data/...`, `/Users/...`, `file:///...`) via `DSHApp.system.getFileUrlSync`
 *   or embedded Bridge context (`GET /v1/system/file?path=...&appId=...&token=...`).
 */
export function defaultResolveImageUrl(rawSrc: string): string | null {
  const src = String(rawSrc ?? '').trim()
  if (!src) return null
  if (SAFE_DIRECT_IMG_RE.test(src)) return src
  if (UNSAFE_SCHEME_RE.test(src)) return null

  const dshApp = (globalThis as { DSHApp?: DshAppGlobalLike }).DSHApp
  if (typeof dshApp?.system?.getFileUrlSync === 'function') {
    try {
      const viaSdk = dshApp.system.getFileUrlSync(src)
      if (typeof viaSdk === 'string' && viaSdk.trim()) return viaSdk.trim()
    } catch {
      // fall through to embed context
    }
  }

  const embedCtx = readEmbeddedBridgeContext()
  if (embedCtx) {
    if (/^\/v1\//i.test(src)) {
      try {
        const u = new URL(`${embedCtx.httpUrl}${src}`)
        if (!u.searchParams.has('appId')) u.searchParams.set('appId', embedCtx.appId)
        if (!u.searchParams.has('token')) u.searchParams.set('token', embedCtx.token)
        return u.toString()
      } catch {
        return null
      }
    }
    const qs = new URLSearchParams({
      path: src,
      appId: embedCtx.appId,
      token: embedCtx.token,
    })
    return `${embedCtx.httpUrl}/v1/system/file?${qs.toString()}`
  }

  if (/^\/v1\//i.test(src)) return src
  return null
}

function parseMarkdownImageDest(rawDest: string): { src: string; title?: string } | null {
  const trimmed = String(rawDest ?? '').trim()
  if (!trimmed) return null

  // Angle-bracket destination: <path with spaces> "optional title"
  if (trimmed.startsWith('<')) {
    const closeIdx = trimmed.indexOf('>')
    if (closeIdx <= 1) return null
    const src = trimmed.slice(1, closeIdx).trim()
    if (!src) return null
    const rest = trimmed.slice(closeIdx + 1).trim()
    if (!rest) return { src }
    const titleMatch = /^(?:"([^"]*)"|'([^']*)'|\(([^)]*)\))$/.exec(rest)
    const title = (titleMatch?.[1] ?? titleMatch?.[2] ?? titleMatch?.[3] ?? '').trim()
    return title ? { src, title } : { src }
  }

  // Standard destination with optional trailing "title" or 'title'
  const titleMatch = /\s+(?:"([^"]*)"|'([^']*)')\s*$/.exec(trimmed)
  if (titleMatch) {
    const src = trimmed.slice(0, titleMatch.index).trim()
    if (!src) return null
    const title = (titleMatch[1] ?? titleMatch[2] ?? '').trim()
    return title ? { src, title } : { src }
  }

  return { src: trimmed }
}

function decodeBasicHtmlEntities(str: string): string {
  return str
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&amp;/gi, '&')
}

function parseSafeHtmlImgTag(rawTag: string): MarkdownImageInfo | null {
  const trimmed = String(rawTag ?? '').trim()
  if (!/^<img\s+/i.test(trimmed) || !trimmed.endsWith('>')) return null
  const attrs: Record<string, string> = {}
  const attrRe = /([a-zA-Z_:][a-zA-Z0-9_.:-]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g
  let m: RegExpExecArray | null
  while ((m = attrRe.exec(trimmed)) !== null) {
    const name = m[1].toLowerCase()
    if (name.startsWith('on')) continue
    const val = decodeBasicHtmlEntities(m[2] ?? m[3] ?? m[4] ?? '').trim()
    attrs[name] = val
  }
  const src = attrs.src?.trim()
  if (!src || isUnsafeImageScheme(src)) return null
  const alt = attrs.alt ?? ''
  const title = attrs.title || undefined
  const parseDim = (v?: string): number | undefined => {
    if (!v) return undefined
    const n = Number.parseInt(v, 10)
    return Number.isFinite(n) && n > 0 && n <= 4096 ? n : undefined
  }
  const width = parseDim(attrs.width)
  const height = parseDim(attrs.height)
  return {
    alt,
    src,
    ...(title ? { title } : {}),
    ...(width ? { width } : {}),
    ...(height ? { height } : {}),
  }
}

function parseStandaloneImageLine(line: string): MarkdownImageInfo | null {
  const trimmed = line.trim()
  if (!trimmed) return null
  if (!trimmed.startsWith('![') && !trimmed.startsWith('[![') && !/^<img\s/i.test(trimmed)) {
    return null
  }
  const tokens = parseInlineTokens(trimmed)
  if (tokens.length === 1 && tokens[0].type === 'image') {
    const img = tokens[0]
    return {
      alt: img.alt,
      src: img.src,
      ...(img.title ? { title: img.title } : {}),
      ...(img.href ? { href: img.href } : {}),
      ...(img.width ? { width: img.width } : {}),
      ...(img.height ? { height: img.height } : {}),
    }
  }
  return null
}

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

    // Standalone image line (`![alt](src)`, `[![alt](img)](href)`, or `<img ...>`)
    const standaloneImg = parseStandaloneImageLine(trimmed)
    if (standaloneImg) {
      blocks.push({ type: 'image', ...standaloneImg })
      i += 1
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
        /^(?:---+|\*\*\*+|___+)$/.test(nextTrimmed) ||
        parseStandaloneImageLine(nextTrimmed) !== null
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
 * Parse inline markdown tokens including embedded images (`![alt](src)`, `![alt](src "title")`,
 * linked images `[![alt](img)](href)`, safe `<img ...>` tags), `[p.N]` / `[[note]]` citations,
 * inline `$math$` & `\(math\)`, `` `code` ``, `**bold**`, `*italic*`, `~~strike~~`,
 * safe `[text](url)` links, and bare `https://...` URLs.
 */
export function parseInlineTokens(text: string): InlineToken[] {
  const tokens: InlineToken[] = []
  const pattern =
    /(`[^`\n]+`|\[!\[[^\]\n]*\]\((?:[^()\n]|\([^()\n]*\))+\)\]\((?:[^()\n]|\([^()\n]*\))+\)|!\[[^\]\n]*\]\((?:[^()\n]|\([^()\n]*\))+\)|<img\s+[^>]*?\bsrc\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)[^>]*\/?>|\[\[[^\]\n]+?\]\]|\[(?:p\.?\s*|第\s*)\d+(?:\s*页)?(?:\s*[,，、;；]\s*(?:p\.?\s*|第\s*)?\d+(?:\s*页)?)*\]|\[[^\]\n]+\]\([^)\n]+\)|\\\((?:[^\\\n]|\\(?!\)))+?\\\)|\*\*[^*\n]+\*\*|~~[^~\n]+~~|\*(?!\s)[^*\n]+?(?<!\s)\*|\$(?!\$)(?!\s)[^$\n]+?(?<!\s)\$|https?:\/\/[^\s<>"\u3000-\u303f\uff00-\uffef\u4e00-\u9fff]+)/gi

  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'text', value: text.slice(lastIndex, match.index) })
    }
    const raw = match[0]

    if (raw.startsWith('`') && raw.endsWith('`')) {
      tokens.push({ type: 'code', value: raw.slice(1, -1) })
    } else if (raw.startsWith('[![') && raw.endsWith(')')) {
      const linkMatch = /^\[!\[([^\]\n]*)\]\(((?:[^()\n]|\([^()\n]*\))+)\)\]\(((?:[^()\n]|\([^()\n]*\))+)\)$/.exec(raw)
      if (linkMatch) {
        const alt = linkMatch[1] ?? ''
        const dest = parseMarkdownImageDest(linkMatch[2] ?? '')
        const href = (linkMatch[3] ?? '').trim()
        if (dest && !isUnsafeImageScheme(dest.src)) {
          tokens.push({
            type: 'image',
            alt,
            src: dest.src,
            ...(dest.title ? { title: dest.title } : {}),
            ...(SAFE_HREF_RE.test(href) ? { href } : {}),
          })
        } else {
          tokens.push({ type: 'text', value: alt || raw })
        }
      } else {
        tokens.push({ type: 'text', value: raw })
      }
    } else if (raw.startsWith('![') && raw.endsWith(')')) {
      const imgMatch = /^!\[([^\]\n]*)\]\(((?:[^()\n]|\([^()\n]*\))+)\)$/.exec(raw)
      if (imgMatch) {
        const alt = imgMatch[1] ?? ''
        const dest = parseMarkdownImageDest(imgMatch[2] ?? '')
        if (dest && !isUnsafeImageScheme(dest.src)) {
          tokens.push({
            type: 'image',
            alt,
            src: dest.src,
            ...(dest.title ? { title: dest.title } : {}),
          })
        } else {
          tokens.push({ type: 'text', value: alt || raw })
        }
      } else {
        tokens.push({ type: 'text', value: raw })
      }
    } else if (/^<img\s/i.test(raw)) {
      const parsedImg = parseSafeHtmlImgTag(raw)
      if (parsedImg) {
        tokens.push({ type: 'image', ...parsedImg })
      } else {
        tokens.push({ type: 'text', value: raw })
      }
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

/** Extract all embedded images (`![alt](src)`, `[![alt](img)](href)`, `<img ...>`) from markdown text. */
export function extractImages(text: string): MarkdownImageInfo[] {
  const blocks = parseRichMarkdown(text)
  const out: MarkdownImageInfo[] = []
  const collectInline = (str: string, depth = 0) => {
    if (depth > 3) return
    for (const tok of parseInlineTokens(str)) {
      if (tok.type === 'image') {
        out.push({
          alt: tok.alt,
          src: tok.src,
          ...(tok.title ? { title: tok.title } : {}),
          ...(tok.href ? { href: tok.href } : {}),
          ...(tok.width ? { width: tok.width } : {}),
          ...(tok.height ? { height: tok.height } : {}),
        })
      } else if (tok.type === 'bold' || tok.type === 'italic' || tok.type === 'strike') {
        collectInline(tok.value, depth + 1)
      }
    }
  }
  for (const block of blocks) {
    if (block.type === 'image') {
      out.push({
        alt: block.alt,
        src: block.src,
        ...(block.title ? { title: block.title } : {}),
        ...(block.href ? { href: block.href } : {}),
        ...(block.width ? { width: block.width } : {}),
        ...(block.height ? { height: block.height } : {}),
      })
    } else if (block.type === 'paragraph' || block.type === 'heading') {
      collectInline(block.text)
    } else if (block.type === 'ul' || block.type === 'ol') {
      for (const item of block.items) collectInline(item)
    } else if (block.type === 'blockquote') {
      for (const line of block.lines) collectInline(line)
    } else if (block.type === 'table') {
      for (const h of block.headers) collectInline(h)
      for (const row of block.rows) {
        for (const cell of row) collectInline(cell)
      }
    }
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

function resolveFinalImageUrlSync(
  rawSrc: string,
  resolver?: ImageUrlResolver,
): { status: 'resolved'; url: string } | { status: 'pending'; promise: Promise<string | null | undefined> } | { status: 'blocked' } | { status: 'needs-async' } {
  const finishCandidate = (candidate: string): { status: 'resolved'; url: string } | { status: 'blocked' } | { status: 'needs-async' } => {
    const trimmed = candidate.trim()
    if (!trimmed || isUnsafeImageScheme(trimmed)) return { status: 'blocked' }
    if (SAFE_DIRECT_IMG_RE.test(trimmed)) return { status: 'resolved', url: trimmed }
    const viaDefault = defaultResolveImageUrl(trimmed)
    if (viaDefault) return { status: 'resolved', url: viaDefault }
    return { status: 'needs-async' }
  }

  if (resolver) {
    try {
      const res = resolver(rawSrc)
      if (res && typeof (res as PromiseLike<unknown>).then === 'function') {
        return { status: 'pending', promise: res as Promise<string | null | undefined> }
      }
      if (res === null) return { status: 'blocked' }
      if (typeof res === 'string') return finishCandidate(res)
    } catch {
      return { status: 'blocked' }
    }
  }

  return finishCandidate(rawSrc)
}

function ImageLightbox({
  src,
  alt,
  caption,
  locale,
  onClose,
}: {
  src: string
  alt: string
  caption?: string
  locale: DuiLocale
  onClose: () => void
}) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        onClose()
      }
    }
    document.addEventListener('keydown', onKeyDown, true)
    return () => document.removeEventListener('keydown', onKeyDown, true)
  }, [onClose])

  const isPublicExternal =
    /^https?:\/\//i.test(src) && !/^https?:\/\/(?:127\.0\.0\.1|localhost)(?::\d+)?\/v1\//i.test(src)

  const modal = (
    <div
      className="dui-root dui-img-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={caption || alt || (locale === 'en' ? 'Image preview' : '图片预览')}
      onClick={onClose}
    >
      <div className="dui-img-lightbox-panel" onClick={(e) => e.stopPropagation()}>
        <div className="dui-img-lightbox-bar">
          <span className="dui-img-lightbox-title" title={caption || alt}>
            {caption || alt || (locale === 'en' ? 'Image preview' : '图片预览')}
          </span>
          <div className="dui-img-lightbox-actions">
            {isPublicExternal && (
              <a
                className="dui-btn dui-btn-xs dui-btn-subtle"
                href={src}
                target="_blank"
                rel="noopener noreferrer"
              >
                {locale === 'en' ? 'Open original' : '打开原图'}
              </a>
            )}
            <button
              type="button"
              className="dui-icon-btn dui-icon-btn-sm"
              aria-label={locale === 'en' ? 'Close preview' : '关闭预览'}
              title={locale === 'en' ? 'Close (Esc)' : '关闭 (Esc)'}
              onClick={onClose}
            >
              <CloseIcon size={15} />
            </button>
          </div>
        </div>
        <div className="dui-img-lightbox-stage">
          <img className="dui-img-lightbox-img" src={src} alt={alt} />
        </div>
      </div>
    </div>
  )

  if (typeof document !== 'undefined' && document.body) {
    return createPortal(modal, document.body)
  }
  return modal
}

function shouldShowCaption(alt: string, title?: string): string | undefined {
  if (title && title.trim()) return title.trim()
  const trimmedAlt = alt.trim()
  if (!trimmedAlt) return undefined
  // Skip raw URLs or generic placeholder alt strings as visible captions
  if (/^(?:https?:\/\/|data:|blob:|\/|image|img|screenshot|图|图片)$/i.test(trimmedAlt)) {
    return undefined
  }
  return trimmedAlt
}

function MarkdownImage({
  info,
  inline,
  locale,
  resolveImageUrl,
}: {
  info: MarkdownImageInfo
  inline: boolean
  locale: DuiLocale
  resolveImageUrl?: ImageUrlResolver
}) {
  const syncResult = useMemo(
    () => resolveFinalImageUrlSync(info.src, resolveImageUrl),
    [info.src, resolveImageUrl],
  )
  const [asyncUrl, setAsyncUrl] = useState<string | null>(null)
  const [asyncDone, setAsyncDone] = useState(syncResult.status !== 'pending' && syncResult.status !== 'needs-async')
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const [retryNonce, setRetryNonce] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  useEffect(() => {
    setLoaded(false)
    setFailed(false)
    setRetryNonce(0)
    if (syncResult.status === 'resolved' || syncResult.status === 'blocked') {
      setAsyncUrl(null)
      setAsyncDone(true)
      return undefined
    }
    let cancelled = false
    setAsyncUrl(null)
    setAsyncDone(false)

    const resolveAsync = async () => {
      try {
        let candidate: string | null | undefined = info.src
        if (syncResult.status === 'pending') {
          candidate = await syncResult.promise
        }
        if (cancelled) return
        if (candidate === null) {
          setAsyncUrl(null)
          setAsyncDone(true)
          return
        }
        const effectiveRaw = typeof candidate === 'string' && candidate.trim() ? candidate.trim() : info.src
        if (isUnsafeImageScheme(effectiveRaw)) {
          setAsyncUrl(null)
          setAsyncDone(true)
          return
        }
        if (SAFE_DIRECT_IMG_RE.test(effectiveRaw)) {
          setAsyncUrl(effectiveRaw)
          setAsyncDone(true)
          return
        }
        const syncDefault = defaultResolveImageUrl(effectiveRaw)
        if (syncDefault) {
          setAsyncUrl(syncDefault)
          setAsyncDone(true)
          return
        }
        const dshApp = (globalThis as { DSHApp?: DshAppGlobalLike }).DSHApp
        if (typeof dshApp?.system?.getFileUrl === 'function') {
          const viaAsyncSdk = await dshApp.system.getFileUrl(effectiveRaw)
          if (!cancelled) {
            setAsyncUrl(viaAsyncSdk || null)
            setAsyncDone(true)
          }
          return
        }
        if (!cancelled) {
          setAsyncUrl(null)
          setAsyncDone(true)
        }
      } catch {
        if (!cancelled) {
          setAsyncUrl(null)
          setAsyncDone(true)
        }
      }
    }

    void resolveAsync()
    return () => {
      cancelled = true
    }
  }, [info.src, syncResult])

  const resolvedUrl =
    syncResult.status === 'resolved'
      ? syncResult.url
      : syncResult.status === 'blocked'
        ? null
        : asyncUrl

  const effectiveSrc = useMemo(() => {
    if (!resolvedUrl) return null
    if (retryNonce === 0) return resolvedUrl
    if (/^(?:data:|blob:)/i.test(resolvedUrl)) return resolvedUrl
    const sep = resolvedUrl.includes('?') ? '&' : '?'
    return `${resolvedUrl}${sep}_r=${retryNonce}`
  }, [resolvedUrl, retryNonce])

  const caption = shouldShowCaption(info.alt, info.title)
  const fallbackLabel =
    info.alt.trim() ||
    info.title?.trim() ||
    (locale === 'en' ? 'Image unavailable' : '图片无法加载')

  const handleRetry = (e: React.MouseEvent) => {
    e.stopPropagation()
    e.preventDefault()
    setFailed(false)
    setLoaded(false)
    setRetryNonce((n) => n + 1)
  }

  if (asyncDone && (!effectiveSrc || failed)) {
    return inline ? (
      <span className="dui-md-img-fallback dui-md-img-fallback-inline" role="img" aria-label={fallbackLabel}>
        <ImageIcon size={12} />
        <span className="dui-md-img-fallback-text">{fallbackLabel}</span>
      </span>
    ) : (
      <div className="dui-md-img-fallback" role="img" aria-label={fallbackLabel}>
        <ImageIcon size={15} className="dui-md-img-fallback-icon" />
        <div className="dui-md-img-fallback-copy">
          <span className="dui-md-img-fallback-text">{fallbackLabel}</span>
          <span className="dui-md-img-fallback-sub">
            {locale === 'en' ? 'Failed to load image' : '图片加载失败'}
          </span>
        </div>
        {resolvedUrl && (
          <button
            type="button"
            className="dui-btn dui-btn-xs dui-btn-subtle dui-md-img-retry"
            onClick={handleRetry}
          >
            {locale === 'en' ? 'Retry' : '重试'}
          </button>
        )}
      </div>
    )
  }

  const imgStyle: React.CSSProperties | undefined =
    info.width || info.height
      ? {
          ...(info.width ? { maxWidth: `min(100%, ${info.width}px)` } : {}),
          ...(info.height ? { maxHeight: `${Math.min(640, info.height)}px` } : {}),
        }
      : undefined

  if (inline) {
    const imgEl = effectiveSrc ? (
      <img
        className="dui-md-img-inline"
        src={effectiveSrc}
        alt={info.alt}
        title={info.title || info.alt || undefined}
        loading="lazy"
        decoding="async"
        style={imgStyle}
        data-loaded={loaded ? 'true' : undefined}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        onClick={
          info.href
            ? undefined
            : (e) => {
                e.stopPropagation()
                setLightboxOpen(true)
              }
        }
      />
    ) : (
      <span className="dui-md-img-inline-skeleton" aria-hidden="true" />
    )

    return (
      <span className="dui-md-img-inline-wrap">
        {info.href ? (
          <a
            className="dui-md-link dui-md-img-link"
            href={info.href}
            target={info.href.startsWith('#') ? undefined : '_blank'}
            rel="noopener noreferrer"
          >
            {imgEl}
          </a>
        ) : (
          imgEl
        )}
        {lightboxOpen && effectiveSrc && (
          <ImageLightbox
            src={effectiveSrc}
            alt={info.alt}
            caption={caption}
            locale={locale}
            onClose={() => setLightboxOpen(false)}
          />
        )}
      </span>
    )
  }

  const figureMedia = (
    <div
      className="dui-md-figure-frame"
      data-loaded={loaded ? 'true' : undefined}
      data-interactive={info.href ? undefined : 'true'}
      role={info.href ? undefined : 'button'}
      tabIndex={info.href ? undefined : 0}
      aria-label={
        info.href
          ? undefined
          : locale === 'en'
            ? `Preview image: ${fallbackLabel}`
            : `放大查看图片：${fallbackLabel}`
      }
      onClick={
        info.href
          ? undefined
          : () => {
              if (effectiveSrc) setLightboxOpen(true)
            }
      }
      onKeyDown={
        info.href
          ? undefined
          : (e) => {
              if ((e.key === 'Enter' || e.key === ' ') && effectiveSrc) {
                e.preventDefault()
                setLightboxOpen(true)
              }
            }
      }
    >
      {!loaded && (
        <div className="dui-md-img-skeleton" aria-hidden="true">
          <ImageIcon size={18} />
        </div>
      )}
      {effectiveSrc && (
        <img
          className="dui-md-img"
          src={effectiveSrc}
          alt={info.alt}
          title={info.title || undefined}
          loading="lazy"
          decoding="async"
          style={imgStyle}
          data-loaded={loaded ? 'true' : undefined}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )

  return (
    <figure className="dui-md-figure">
      {info.href ? (
        <a
          className="dui-md-link dui-md-img-link"
          href={info.href}
          target={info.href.startsWith('#') ? undefined : '_blank'}
          rel="noopener noreferrer"
        >
          {figureMedia}
        </a>
      ) : (
        figureMedia
      )}
      {caption && <figcaption className="dui-md-figcaption">{caption}</figcaption>}
      {lightboxOpen && effectiveSrc && (
        <ImageLightbox
          src={effectiveSrc}
          alt={info.alt}
          caption={caption}
          locale={locale}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </figure>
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
  /**
   * Optional image URL resolver (sync or async) for embedded `![alt](src)` / `<img>` elements.
   * Return a direct URL (`https://`, `data:image/*`, `blob:`), a local/Bridge path (auto-resolved
   * via Bridge `/v1/system/file`), `null` to block/fallback, or `undefined` to use built-in default resolution.
   */
  resolveImageUrl?: ImageUrlResolver
}

export function MarkdownRich({
  text,
  className,
  locale = 'zh',
  streaming = false,
  renderMath,
  renderVisualBlock,
  onCitationClick,
  resolveImageUrl,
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
        case 'image':
          return (
            <MarkdownImage
              key={idx}
              info={{
                alt: tok.alt,
                src: tok.src,
                ...(tok.title ? { title: tok.title } : {}),
                ...(tok.href ? { href: tok.href } : {}),
                ...(tok.width ? { width: tok.width } : {}),
                ...(tok.height ? { height: tok.height } : {}),
              }}
              inline
              locale={locale}
              resolveImageUrl={resolveImageUrl}
            />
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
          case 'image':
            return (
              <MarkdownImage
                key={idx}
                info={{
                  alt: block.alt,
                  src: block.src,
                  ...(block.title ? { title: block.title } : {}),
                  ...(block.href ? { href: block.href } : {}),
                  ...(block.width ? { width: block.width } : {}),
                  ...(block.height ? { height: block.height } : {}),
                }}
                inline={false}
                locale={locale}
                resolveImageUrl={resolveImageUrl}
              />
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
