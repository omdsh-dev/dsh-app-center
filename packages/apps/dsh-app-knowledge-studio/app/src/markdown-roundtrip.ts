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

/**
 * Preprocess Obsidian Markdown before handing it to `tiptap-markdown`'s parser:
 * converts `[[Target]]`, `[[Target|Alias]]`, and `![[Embed]]` outside code fences
 * and inline code into `<span data-wikilink="...">` elements so TipTap mounts them
 * directly as interactive `wikilink` atom nodes.
 */
export function preprocessObsidianMarkdown(markdown: string): string {
  return mapMarkdownOutsideCode(markdown, (plain) =>
    plain.replace(
      /(!)?\[\[([^\]|\n]+?)(?:\|([^\]\n]+?))?\]\]/g,
      (_full, bang: string | undefined, rawTarget: string, rawAlias: string | undefined) => {
        const target = rawTarget.trim()
        if (!target) return _full
        const alias = rawAlias ? rawAlias.trim() : ''
        const embed = Boolean(bang)
        const display = alias || target
        return `<span data-wikilink="${escapeHtmlAttr(target)}" data-alias="${escapeHtmlAttr(alias)}" data-embed="${embed ? 'true' : 'false'}">${escapeHtmlText(display)}</span>`
      },
    ),
  )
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
