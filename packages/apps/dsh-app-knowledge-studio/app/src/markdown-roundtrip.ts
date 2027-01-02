/**
 * Pure Obsidian Markdown <-> TipTap WYSIWYG round-trip helpers (`src/markdown-roundtrip.ts`).
 *
 * Zero DOM dependencies — 100% unit-testable in Node & Browser.
 * Preserves:
 *   - Headings, bold/italic/strike, bullet/ordered/task lists, code blocks (incl. `dsh-ui`),
 *     blockquotes, tables, standard Markdown links
 *   - Obsidian `[[Target]]`, `[[Target|Alias]]`, `[[Target#Heading]]`, `![[Embed]]`
 *   - Obsidian inline `#tags` (without escaping `#` or corrupting headings / URLs / code fences)
 */

function escapeHtmlAttr(val: string): string {
  return String(val)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function escapeHtmlText(val: string): string {
  return String(val)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

/**
 * Transform a Markdown string segment-by-segment, applying `transformPlain` ONLY
 * to plain prose outside fenced code blocks (``` / ~~~) and inline code spans (`...`).
 */
export function mapMarkdownOutsideCode(
  markdown: string,
  transformPlain: (segment: string) => string,
): string {
  const src = String(markdown || '').replace(/\r\n/g, '\n')
  const lines = src.split('\n')
  const outLines: string[] = []

  let inFence = false
  let fenceMarker = ''

  for (const line of lines) {
    const trimmed = line.trimStart()
    if (!inFence) {
      const openMatch = /^(`{3,}|~{3,})/.exec(trimmed)
      if (openMatch) {
        inFence = true
        fenceMarker = openMatch[1][0]
        outLines.push(line)
        continue
      }
      outLines.push(mapLineOutsideInlineCode(line, transformPlain))
    } else {
      const closeRe = fenceMarker === '`' ? /^`{3,}\s*$/ : /^~{3,}\s*$/
      if (closeRe.test(trimmed)) {
        inFence = false
        fenceMarker = ''
      }
      outLines.push(line)
    }
  }

  return outLines.join('\n')
}

function mapLineOutsideInlineCode(
  line: string,
  transformPlain: (segment: string) => string,
): string {
  let result = ''
  let i = 0
  let plainStart = 0
  const n = line.length

  while (i < n) {
    if (line[i] === '`') {
      // Count consecutive backticks
      let ticks = 0
      while (i + ticks < n && line[i + ticks] === '`') ticks += 1
      const delim = '`'.repeat(ticks)
      const closeIdx = line.indexOf(delim, i + ticks)
      if (closeIdx >= 0) {
        if (i > plainStart) {
          result += transformPlain(line.slice(plainStart, i))
        }
        result += line.slice(i, closeIdx + ticks)
        i = closeIdx + ticks
        plainStart = i
        continue
      }
      i += ticks
      continue
    }
    i += 1
  }

  if (plainStart < n) {
    result += transformPlain(line.slice(plainStart))
  }
  return result
}

const IMAGE_EXT_RE = /\.(?:png|jpe?g|webp|gif|bmp|tiff?|svg|heic|avif|ico)(?:[?#].*)?$/i
const AUDIO_EXT_RE = /\.(?:m4a|mp3|wav|ogg|aac|flac|opus)(?:[?#].*)?$/i
const VIDEO_EXT_RE = /\.(?:mp4|mov|webm|m4v)(?:[?#].*)?$/i
const PDF_EXT_RE = /\.pdf(?:[?#].*)?$/i
const ATTACHMENT_EXT_RE = /\.(?:docx?|pptx?|xlsx?|csv|zip|txt|rtf|epub)(?:[?#].*)?$/i

export type ObsidianMediaKind = 'image' | 'audio' | 'video' | 'pdf' | 'attachment' | 'note'

export function isImageFilePath(pathOrName: string): boolean {
  return IMAGE_EXT_RE.test(String(pathOrName || '').trim())
}

export function isAudioFilePath(pathOrName: string): boolean {
  return AUDIO_EXT_RE.test(String(pathOrName || '').trim())
}

export function isVideoFilePath(pathOrName: string): boolean {
  return VIDEO_EXT_RE.test(String(pathOrName || '').trim())
}

export function isPdfFilePath(pathOrName: string): boolean {
  return PDF_EXT_RE.test(String(pathOrName || '').trim())
}

export function classifyObsidianEmbedMedia(pathOrName: string): ObsidianMediaKind {
  const clean = String(pathOrName || '').trim()
  if (!clean) return 'note'
  if (IMAGE_EXT_RE.test(clean)) return 'image'
  if (AUDIO_EXT_RE.test(clean)) return 'audio'
  if (VIDEO_EXT_RE.test(clean)) return 'video'
  if (PDF_EXT_RE.test(clean)) return 'pdf'
  if (ATTACHMENT_EXT_RE.test(clean)) return 'attachment'
  return 'note'
}

/**
 * Parse Obsidian image alias / width syntax:
 *   - `![[img.png|480]]` -> `{ alt: '', width: 480 }`
 *   - `![[img.png|480x320]]` -> `{ alt: '', width: 480 }`
 *   - `![[img.png|架构图|480]]` -> `{ alt: '架构图', width: 480 }`
 *   - `![[img.png|架构图]]` -> `{ alt: '架构图', width: undefined }`
 */
export function parseObsidianImageAlias(rawAlias: string): { alt: string; width?: number } {
  const clean = String(rawAlias || '').trim()
  if (!clean) return { alt: '' }
  const dimOnly = /^(\d{2,4})(?:x\d{2,4})?$/i.exec(clean)
  if (dimOnly) {
    const w = Number.parseInt(dimOnly[1], 10)
    return { alt: '', width: Number.isFinite(w) && w >= 40 && w <= 2400 ? w : undefined }
  }
  const pipeParts = clean.split('|').map((s) => s.trim()).filter(Boolean)
  if (pipeParts.length >= 2) {
    const last = pipeParts[pipeParts.length - 1]
    const lastDim = /^(\d{2,4})(?:x\d{2,4})?$/i.exec(last)
    if (lastDim) {
      const w = Number.parseInt(lastDim[1], 10)
      return {
        alt: pipeParts.slice(0, -1).join(' | '),
        width: Number.isFinite(w) && w >= 40 && w <= 2400 ? w : undefined,
      }
    }
  }
  return { alt: clean }
}

const CALLOUT_TYPES = new Set([
  'note',
  'tip',
  'info',
  'warning',
  'danger',
  'important',
  'example',
  'quote',
  'summary',
  'abstract',
  'todo',
  'success',
  'question',
  'bug',
  'caution',
  'failure',
  'hint',
])

/**
 * Convert Obsidian callout blocks (`> [!tip]- Optional Title\n> body...`) outside code fences
 * into `<div data-obsidian-callout="true" ...>` blocks so TipTap mounts them as rich,
 * editable, collapsible callout cards with 100% lossless Markdown round-trip.
 */
export function preprocessObsidianCallouts(markdown: string): string {
  const lines = String(markdown || '').replace(/\r\n/g, '\n').split('\n')
  const out: string[] = []
  let inFence = false
  let fenceChar = ''
  let i = 0

  while (i < lines.length) {
    const line = lines[i]
    const trimmed = line.trimStart()

    if (!inFence) {
      const openFence = /^(`{3,}|~{3,})/.exec(trimmed)
      if (openFence) {
        inFence = true
        fenceChar = openFence[1][0]
        out.push(line)
        i += 1
        continue
      }
    } else {
      const closeRe = fenceChar === '`' ? /^`{3,}\s*$/ : /^~{3,}\s*$/
      if (closeRe.test(trimmed)) {
        inFence = false
        fenceChar = ''
      }
      out.push(line)
      i += 1
      continue
    }

    const calloutMatch = /^>\s*\[!([a-zA-Z]+)\]([+-])?(?:\s+(.*))?$/.exec(trimmed)
    if (calloutMatch && CALLOUT_TYPES.has(calloutMatch[1].toLowerCase())) {
      const calloutType = calloutMatch[1].toLowerCase()
      const fold = calloutMatch[2] || ''
      const title = (calloutMatch[3] || '').trim()
      const bodyLines: string[] = []
      i += 1
      while (i < lines.length) {
        const nextLine = lines[i]
        const nextTrim = nextLine.trimStart()
        if (nextTrim.startsWith('>')) {
          bodyLines.push(nextTrim.replace(/^>\s?/, ''))
          i += 1
        } else {
          break
        }
      }
      const bodyText = bodyLines.join('\n').trim() || ''
      out.push(
        `<div data-obsidian-callout="true" data-callout-type="${escapeHtmlAttr(calloutType)}" data-fold="${escapeHtmlAttr(fold)}" data-title="${escapeHtmlAttr(title)}">`,
      )
      out.push('')
      if (bodyText) out.push(bodyText)
      else out.push('<p></p>')
      out.push('')
      out.push('</div>')
      out.push('')
      continue
    }

    out.push(line)
    i += 1
  }

  return out.join('\n')
}

/**
 * Convert multi-line display math blocks (`$$\n...\n$$`) outside code fences into
 * `<div data-obsidian-math="block" data-latex="..."></div>`.
 */
export function preprocessBlockMath(markdown: string): string {
  const lines = String(markdown || '').replace(/\r\n/g, '\n').split('\n')
  const out: string[] = []
  let inFence = false
  let fenceChar = ''
  let i = 0

  while (i < lines.length) {
    const line = lines[i]
    const trimmed = line.trimStart()
    if (!inFence) {
      const openFence = /^(`{3,}|~{3,})/.exec(trimmed)
      if (openFence) {
        inFence = true
        fenceChar = openFence[1][0]
        out.push(line)
        i += 1
        continue
      }
    } else {
      const closeRe = fenceChar === '`' ? /^`{3,}\s*$/ : /^~{3,}\s*$/
      if (closeRe.test(trimmed)) {
        inFence = false
        fenceChar = ''
      }
      out.push(line)
      i += 1
      continue
    }

    // Single-line `$$ ... $$`
    const singleMath = /^\$\$([^\n]+?)\$\$\s*$/.exec(trimmed)
    if (singleMath && singleMath[1].trim()) {
      out.push(
        `<div data-obsidian-math="block" data-latex="${escapeHtmlAttr(singleMath[1].trim())}"></div>`,
      )
      i += 1
      continue
    }

    // Multi-line `$$` block
    if (/^\$\$\s*$/.test(trimmed)) {
      let j = i + 1
      const buf: string[] = []
      let closed = false
      while (j < lines.length) {
        if (/^\$\$\s*$/.test(lines[j].trimStart())) {
          closed = true
          break
        }
        buf.push(lines[j])
        j += 1
      }
      if (closed && buf.join('\n').trim()) {
        out.push(
          `<div data-obsidian-math="block" data-latex="${escapeHtmlAttr(buf.join('\n').trim())}"></div>`,
        )
        i = j + 1
        continue
      }
    }

    out.push(line)
    i += 1
  }
  return out.join('\n')
}

/**
 * Preprocess Obsidian Markdown before handing it to `tiptap-markdown`'s parser:
 * - Obsidian Callouts: `> [!note|tip|warning|...][+|-] Title`
 * - Block math `$$...$$` and inline math `$...$`
 * - Obsidian `==highlight==` marks and `%%comment%%` spans
 * - Standard Markdown image width syntax `![alt|400](src)`
 * - Obsidian image embeds `![[attachments/foo.jpg|400]]`
 * - Obsidian media embeds `![[attachments/clip.m4a]]`, `![[demo.mp4]]`, `![[doc.pdf#page=1]]`
 * - Obsidian `[[Target]]`, `[[Target|Alias]]`, `[[Target#Heading]]`, `![[Note Transclusion]]`
 */
export function preprocessObsidianMarkdown(markdown: string): string {
  const withCallouts = preprocessObsidianCallouts(markdown)
  const withBlockMath = preprocessBlockMath(withCallouts)

  return mapMarkdownOutsideCode(withBlockMath, (plain) => {
    let out = plain

    // 1. Obsidian comments `%%...%%`
    out = out.replace(/%%([^%\n]+?)%%/g, (_m, body: string) => {
      return `<span data-obsidian-comment="true" data-comment="${escapeHtmlAttr(body)}">${escapeHtmlText(body)}</span>`
    })

    // 2. Obsidian `![[...]]` & `[[...]]`
    out = out.replace(
      /(!)?\[\[([^\]|\n]+?)(?:\|([^\]\n]+?))?\]\]/g,
      (_full, bang: string | undefined, rawTarget: string, rawAlias: string | undefined) => {
        const target = rawTarget.trim()
        if (!target) return _full
        const alias = rawAlias ? rawAlias.trim() : ''
        const embed = Boolean(bang)
        if (embed) {
          const mediaKind = classifyObsidianEmbedMedia(target)
          if (mediaKind === 'image') {
            const parsed = parseObsidianImageAlias(alias)
            const alt = parsed.alt || target.replace(/^.*[\\/]/, '')
            const widthAttr = parsed.width ? ` data-width="${parsed.width}"` : ''
            return `<img data-obsidian-embed="true" data-target="${escapeHtmlAttr(target)}" data-alias="${escapeHtmlAttr(alias)}"${widthAttr} src="${escapeHtmlAttr(target)}" alt="${escapeHtmlAttr(alt)}" />`
          }
          if (mediaKind === 'audio' || mediaKind === 'video' || mediaKind === 'pdf' || mediaKind === 'attachment') {
            return `\n\n<div data-obsidian-media="true" data-media-kind="${mediaKind}" data-target="${escapeHtmlAttr(target)}" data-alias="${escapeHtmlAttr(alias)}"></div>\n\n`
          }
        }
        const display = alias || target
        return `<span data-wikilink="${escapeHtmlAttr(target)}" data-alias="${escapeHtmlAttr(alias)}" data-embed="${embed ? 'true' : 'false'}">${escapeHtmlText(display)}</span>`
      },
    )

    // 3. Standard Markdown image with Obsidian width modifier `![alt|400](src)`
    out = out.replace(
      /!\[([^\]\n]*\|(?:\d{2,4})(?:x\d{2,4})?)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,
      (_m, rawAlt: string, src: string, title: string | undefined) => {
        const parsed = parseObsidianImageAlias(rawAlt)
        const widthAttr = parsed.width ? ` data-width="${parsed.width}"` : ''
        const titleAttr = title ? ` title="${escapeHtmlAttr(title)}"` : ''
        return `<img src="${escapeHtmlAttr(src)}" alt="${escapeHtmlAttr(rawAlt)}"${widthAttr}${titleAttr} />`
      },
    )

    // 4. Obsidian `==highlight==`
    out = out.replace(/(^|[^=\\])==([^=\n]+?)==(?!=)/g, (_m, lead: string, body: string) => {
      if (!body.trim()) return _m
      return `${lead}<mark data-obsidian-highlight="true">${body}</mark>`
    })

    // 5. Inline math `$...$` (skipping currency like `$5` or `$100` or escaped `\$`)
    out = out.replace(
      /(^|[^\\$])\$([^\s$](?:[^$\n]*?[^\s$])?)\$(?!\$)/g,
      (_m, lead: string, expr: string) => {
        // Avoid matching pure currency numbers like `$10` and `$20` in the same sentence
        if (/^\d+(?:[.,]\d+)?(?:\s*(?:USD|CNY|元|美元|k|M|B))?$/i.test(expr.trim())) {
          return _m
        }
        return `${lead}<span data-obsidian-math="inline" data-latex="${escapeHtmlAttr(expr)}">${escapeHtmlText(expr)}</span>`
      },
    )

    return out
  })
}

/**
 * Postprocess Markdown serialized by `tiptap-markdown` so Obsidian syntax stays
 * 100% clean and lossless:
 *   - Unescapes `\[\[Target\]\]` / `!\[\[Embed\]\]` if typed as raw text
 *   - Unescapes `\#tag` into `#tag` (without affecting headings)
 *   - Trims trailing whitespace-only blank lines gently while keeping single trailing newline
 */
export function postprocessObsidianMarkdown(markdown: string): string {
  const cleaned = mapMarkdownOutsideCode(markdown, (plain) =>
    plain
      // Restore escaped Obsidian wikilinks & embeds
      .replace(/(!)?\\\[\\\[([^\]\n]+?)\\\]\\\]/g, (_m, bang: string | undefined, inner: string) => {
        const unescapedInner = inner.replace(/\\\|/g, '|').replace(/\\#/g, '#')
        return `${bang || ''}[[${unescapedInner}]]`
      })
      // Restore escaped inline #tags (e.g. `\#端侧推理` -> `#端侧推理`)
      .replace(/(^|[\s,(（])\\#([A-Za-z0-9_\u4e00-\u9fff][\w/\-\u4e00-\u9fff]{0,32})/g, '$1#$2')
      // Normalize checkbox spacing emitted by task-list serializers
      .replace(/^(\s*[-*+]\s+)\[([ xX])\]\s{2,}/, '$1[$2] '),
  )

  return cleaned.replace(/\n{3,}/g, '\n\n').trimEnd()
}

/**
 * Strip a duplicate leading `# Title` line when it matches the note's editable H1 title.
 */
export function stripDuplicateLeadingH1(md: string, docTitle: string): string {
  const src = String(md || '').replace(/\r\n/g, '\n')
  const match = /^\s*#\s+([^\n]+)\n*/.exec(src)
  if (!match) return src
  const norm = (s: string) => s.replace(/\s+/g, '').toLowerCase()
  if (norm(match[1].trim()) === norm(docTitle)) {
    return src.slice(match[0].length)
  }
  return src
}

export interface InlineTagRange {
  from: number
  to: number
  tag: string
}

/**
 * Locate all inline `#tag` character spans inside a plain text string (e.g., a ProseMirror text node).
 * Ignores URLs (`https://...#hash`) and pure numeric tokens (`#123`).
 */
export function extractInlineTagRanges(text: string): InlineTagRange[] {
  const out: InlineTagRange[] = []
  const re = /(?:^|[\s,(（])(#([A-Za-z0-9_\u4e00-\u9fff][\w/\-\u4e00-\u9fff]{0,32}))/g
  let m: RegExpExecArray | null
  while ((m = re.exec(text)) !== null) {
    const fullToken = m[1]
    const tag = m[2]
    if (!tag || /^\d+$/.test(tag)) continue
    const hashPos = m.index + m[0].length - fullToken.length
    // Skip URL fragment hashes (e.g. https://example.com#section)
    const before = text.slice(Math.max(0, hashPos - 32), hashPos)
    if (/https?:\/\/\S*$/i.test(before)) continue
    out.push({ from: hashPos, to: hashPos + fullToken.length, tag })
  }
  return out
}

/**
 * Detect whether the caret is currently typing an inline `#tag` trigger (e.g. `讨论 #端侧`).
 * Never triggers at line start followed by spaces (Markdown heading syntax `# `).
 */
export function detectActiveTagTrigger(
  text: string,
  cursorPos: number,
): { start: number; query: string } | null {
  const before = text.slice(0, cursorPos)
  const m = /(?:^|[\s,(（])#([A-Za-z0-9_\u4e00-\u9fff][\w/\-\u4e00-\u9fff]{0,32})?$/.exec(before)
  if (!m) return null
  const query = m[1] || ''
  const hashIdx = before.lastIndexOf('#')
  if (hashIdx < 0) return null
  // Do not trigger inside `[[Note#Heading`
  const openWiki = before.lastIndexOf('[[')
  if (openWiki >= 0 && openWiki > before.lastIndexOf(']]')) return null
  // Do not trigger if preceded directly by `##` (Markdown heading typing)
  if (hashIdx > 0 && before[hashIdx - 1] === '#') return null
  return { start: hashIdx, query }
}

/**
 * Extract fenced ```` ```dsh-ui ```` blocks from Markdown for diagnostics/testing.
 */
export function extractDshUiBlocks(markdown: string): string[] {
  const src = String(markdown || '').replace(/\r\n/g, '\n')
  const blocks: string[] = []
  const re = /^```dsh-ui\s*\n([\s\S]*?)^```\s*$/gm
  let m: RegExpExecArray | null
  while ((m = re.exec(src)) !== null) {
    blocks.push(m[1].trim())
  }
  return blocks
}
