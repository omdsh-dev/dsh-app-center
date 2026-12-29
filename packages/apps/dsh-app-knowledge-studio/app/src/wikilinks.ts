/**
 * Obsidian-native [[wikilink]], ![[embed]], inline #tag, YAML frontmatter,
 * aliases, and bidirectional Backlinks engine.
 * Pure TypeScript, zero external dependencies, 100% unit-testable in Node & Browser.
 */
import type { BacklinkEntry, BacklinkIndex, KnowledgeItem, WikilinkRef } from './types'

function stripCodeBlocks(md: string): string {
  return String(md || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`\n]+`/g, ' ')
}

export function normalizeLinkKey(name: string): string {
  return String(name || '')
    .trim()
    .replace(/\.md$/i, '')
    .replace(/#[^|]*$/, '') // strip Obsidian heading anchor `[[Note#Section]]`
    .replace(/\s+/g, ' ')
    .toLowerCase()
}

/**
 * Extract all Obsidian `[[Target]]`, `[[Target|Alias]]`, and `![[Embed]]` references
 * from Markdown (ignoring fenced code blocks & inline code).
 */
export function extractWikilinks(markdown: string): WikilinkRef[] {
  const cleaned = stripCodeBlocks(markdown)
  const out: WikilinkRef[] = []
  const seen = new Set<string>()
  const re = /(!)?\[\[([^\]|\n]+?)(?:\|([^\]\n]+?))?\]\]/g
  let m: RegExpExecArray | null
  while ((m = re.exec(cleaned)) !== null) {
    const embed = Boolean(m[1])
    const rawTarget = m[2].trim()
    const hashIdx = rawTarget.indexOf('#')
    const target = (hashIdx >= 0 ? rawTarget.slice(0, hashIdx) : rawTarget).trim()
    if (!target) continue
    const alias = m[3]?.trim() || undefined
    const key = `${embed ? '!' : ''}${normalizeLinkKey(target)}|${alias || ''}`
    if (seen.has(key)) continue
    seen.add(key)
    out.push({ raw: m[0], target, alias, embed })
  }
  return out
}

/**
 * Extract inline Obsidian `#tags` from Markdown (ignoring code blocks, headings, and URL hashes).
 */
export function extractInlineTags(markdown: string): string[] {
  const cleaned = stripCodeBlocks(markdown)
    .replace(/https?:\/\/\S+/gi, ' ')
    .replace(/^#{1,6}\s+.*$/gm, ' ')
  const tags = new Set<string>()
  const re = /(?:^|[\s,(（])#([A-Za-z0-9_\u4e00-\u9fff][\w/\-\u4e00-\u9fff]{0,32})/g
  let m: RegExpExecArray | null
  while ((m = re.exec(cleaned)) !== null) {
    const tag = m[1].trim()
    if (tag && !/^\d+$/.test(tag)) tags.add(tag)
  }
  return Array.from(tags)
}

export interface ObsidianFrontmatter {
  title?: string
  tags: string[]
  aliases: string[]
  created?: string
  updated?: string
  source?: string
  summary?: string
  attachment?: string
  extra: Record<string, string | string[]>
}

export interface ParsedFrontmatter {
  meta: Record<string, string | string[]>
  obsidian: ObsidianFrontmatter
  body: string
  hasFrontmatter: boolean
}

function unquoteYaml(raw: string): string {
  const s = raw.trim()
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1)
  }
  return s
}

/**
 * Parse Obsidian-compatible YAML frontmatter (`--- ... ---`), supporting both
 * inline arrays (`tags: [a, b]`) and multi-line YAML lists (`- a\n- b`).
 */
export function parseFrontmatter(markdown: string): ParsedFrontmatter {
  const src = String(markdown || '').replace(/\r\n/g, '\n')
  const match = /^---\n([\s\S]*?)\n---\n?/.exec(src)
  if (!match) {
    return {
      meta: {},
      obsidian: { tags: [], aliases: [], extra: {} },
      body: src,
      hasFrontmatter: false,
    }
  }

  const meta: Record<string, string | string[]> = {}
  const lines = match[1].split('\n')
  let activeListKey: string | null = null

  for (const rawLine of lines) {
    const listItem = /^\s*-\s+(.+)$/.exec(rawLine)
    if (listItem && activeListKey) {
      const val = unquoteYaml(listItem[1]).replace(/^#/, '')
      if (val) {
        const arr = Array.isArray(meta[activeListKey]) ? (meta[activeListKey] as string[]) : []
        arr.push(val)
        meta[activeListKey] = arr
      }
      continue
    }

    const kv = /^([a-zA-Z0-9_-]+):\s*(.*)$/.exec(rawLine.trim())
    if (!kv) {
      activeListKey = null
      continue
    }
    const key = kv[1]
    const rawVal = kv[2].trim()
    if (!rawVal) {
      meta[key] = []
      activeListKey = key
    } else if (rawVal.startsWith('[') && rawVal.endsWith(']')) {
      meta[key] = rawVal
        .slice(1, -1)
        .split(',')
        .map((s) => unquoteYaml(s).replace(/^#/, ''))
        .filter(Boolean)
      activeListKey = null
    } else {
      meta[key] = unquoteYaml(rawVal)
      activeListKey = null
    }
  }

  const toList = (v: string | string[] | undefined): string[] => {
    if (!v) return []
    if (Array.isArray(v)) return v.map((s) => s.replace(/^#/, '').trim()).filter(Boolean)
    return v
      .split(/[,\s]+/)
      .map((s) => s.replace(/^#/, '').trim())
      .filter(Boolean)
  }

  const toStr = (v: string | string[] | undefined): string | undefined => {
    if (typeof v === 'string' && v.trim()) return v.trim()
    return undefined
  }

  const tags = Array.from(new Set([...toList(meta.tags), ...toList(meta.tag)]))
  const aliases = Array.from(new Set([...toList(meta.aliases), ...toList(meta.alias)]))
  const extra: Record<string, string | string[]> = {}
  for (const [k, v] of Object.entries(meta)) {
    if (!['title', 'tags', 'tag', 'aliases', 'alias', 'created', 'createdAt', 'updated', 'updatedAt', 'source', 'summary', 'attachment'].includes(k)) {
      extra[k] = v
    }
  }

  return {
    meta,
    obsidian: {
      title: toStr(meta.title),
      tags,
      aliases,
      created: toStr(meta.created) || toStr(meta.createdAt),
      updated: toStr(meta.updated) || toStr(meta.updatedAt),
      source: toStr(meta.source),
      summary: toStr(meta.summary),
      attachment: toStr(meta.attachment),
      extra,
    },
    body: src.slice(match[0].length),
    hasFrontmatter: true,
  }
}

function yamlQuoteIfNeeded(val: string): string {
  const s = String(val ?? '').trim()
  if (!s) return '""'
  if (/[:#[\]{}&*!|>'"%@`\n]/.test(s) || /^\s|\s$/.test(s)) {
    return JSON.stringify(s)
  }
  return s
}

/**
 * Serialize clean standard Obsidian YAML frontmatter + Markdown body.
 */
export function serializeObsidianMarkdown(
  fields: {
    tags?: string[]
    aliases?: string[]
    created?: string
    updated?: string
    source?: string
    summary?: string
    attachment?: string
    extra?: Record<string, string | string[]>
  },
  body: string,
): string {
  const lines: string[] = ['---']
  const cleanTags = Array.from(new Set((fields.tags || []).map((t) => t.replace(/^#/, '').trim()).filter(Boolean)))
  if (cleanTags.length > 0) {
    lines.push(`tags: [${cleanTags.map(yamlQuoteIfNeeded).join(', ')}]`)
  }
  const cleanAliases = Array.from(new Set((fields.aliases || []).map((a) => a.trim()).filter(Boolean)))
  if (cleanAliases.length > 0) {
    lines.push(`aliases: [${cleanAliases.map(yamlQuoteIfNeeded).join(', ')}]`)
  }
  if (fields.created) lines.push(`created: ${yamlQuoteIfNeeded(fields.created)}`)
  if (fields.updated) lines.push(`updated: ${yamlQuoteIfNeeded(fields.updated)}`)
  if (fields.source) lines.push(`source: ${yamlQuoteIfNeeded(fields.source)}`)
  if (fields.attachment) lines.push(`attachment: ${yamlQuoteIfNeeded(fields.attachment)}`)
  if (fields.summary) {
    const cleanSummary = fields.summary.replace(/\s+/g, ' ').trim().slice(0, 200)
    if (cleanSummary) lines.push(`summary: ${yamlQuoteIfNeeded(cleanSummary)}`)
  }
  if (fields.extra) {
    for (const [k, v] of Object.entries(fields.extra)) {
      if (Array.isArray(v)) {
        lines.push(`${k}: [${v.map(yamlQuoteIfNeeded).join(', ')}]`)
      } else if (v) {
        lines.push(`${k}: ${yamlQuoteIfNeeded(v)}`)
      }
    }
  }
  lines.push('---', '')
  const cleanBody = String(body || '').replace(/^\n+/, '')
  return `${lines.join('\n')}${cleanBody}${cleanBody.endsWith('\n') || !cleanBody ? '' : '\n'}`
}

/**
 * Resolve an Obsidian `[[target]]` (or `[[folder/target]]` or `[[alias]]`) to an existing note.
 */
export function resolveWikilinkTarget(
  items: KnowledgeItem[],
  targetName: string,
): KnowledgeItem | undefined {
  const key = normalizeLinkKey(targetName)
  if (!key) return undefined
  const baseKey = key.includes('/') ? key.slice(key.lastIndexOf('/') + 1) : key

  return (
    items.find((it) => normalizeLinkKey(it.title) === key) ||
    items.find((it) => normalizeLinkKey(it.notePath) === key) ||
    items.find((it) => normalizeLinkKey(it.title) === baseKey) ||
    items.find((it) => (it.aliases || []).some((a) => normalizeLinkKey(a) === key)) ||
    items.find((it) => normalizeLinkKey(it.id) === key)
  )
}

function extractContextSnippet(markdown: string, rawToken: string): string {
  const lines = String(markdown || '').replace(/\r\n/g, '\n').split('\n')
  for (const line of lines) {
    if (line.includes(rawToken)) {
      const cleaned = line.replace(/^[-*•>\s#]+/, '').trim()
      return cleaned.length > 120 ? cleaned.slice(0, 120) + '…' : cleaned
    }
  }
  return rawToken
}

/**
 * Build bidirectional outgoing + incoming (Backlinks) index across all vault notes.
 */
export function buildBacklinkIndex(
  items: KnowledgeItem[],
  contentById: Map<string, string>,
): BacklinkIndex {
  const outgoing = new Map<string, string[]>()
  const incoming = new Map<string, BacklinkEntry[]>()
  const unresolvedTargets = new Map<string, string[]>()

  for (const item of items) {
    outgoing.set(item.id, [])
    incoming.set(item.id, [])
    unresolvedTargets.set(item.id, [])
  }

  for (const item of items) {
    const md = contentById.get(item.id) || ''
    const links = extractWikilinks(md)
    const outIds: string[] = []
    const unresolved: string[] = []

    for (const ref of links) {
      const targetItem = resolveWikilinkTarget(items, ref.target)
      if (targetItem && targetItem.id !== item.id) {
        if (!outIds.includes(targetItem.id)) {
          outIds.push(targetItem.id)
          const list = incoming.get(targetItem.id) || []
          list.push({
            sourceId: item.id,
            sourceTitle: item.title,
            sourceTopic: item.topic,
            snippet: extractContextSnippet(md, ref.raw),
          })
          incoming.set(targetItem.id, list)
        }
      } else if (!targetItem) {
        if (!unresolved.includes(ref.target)) unresolved.push(ref.target)
      }
    }

    outgoing.set(item.id, outIds)
    unresolvedTargets.set(item.id, unresolved)
  }

  return { outgoing, incoming, unresolvedTargets }
}

/**
 * Autocomplete matcher for `[[query` inside the Markdown editor (matches title, aliases, folder, tags).
 */
export function findWikilinkMatches(
  items: KnowledgeItem[],
  query: string,
  excludeId?: string,
  limit = 8,
): KnowledgeItem[] {
  const q = query.trim().toLowerCase()
  return items
    .filter((it) => {
      if (excludeId && it.id === excludeId) return false
      if (!q) return true
      return (
        it.title.toLowerCase().includes(q) ||
        (it.aliases || []).some((a) => a.toLowerCase().includes(q)) ||
        it.topic.toLowerCase().includes(q) ||
        it.tags.some((t) => t.toLowerCase().includes(q))
      )
    })
    .slice(0, limit)
}

/**
 * Detect whether the textarea cursor is currently inside an unclosed `[[...` trigger.
 */
export function detectActiveWikilinkTrigger(
  text: string,
  cursorPos: number,
): { start: number; query: string } | null {
  const before = text.slice(0, cursorPos)
  const openIdx = before.lastIndexOf('[[')
  if (openIdx < 0) return null
  const between = before.slice(openIdx + 2)
  if (between.includes(']]') || between.includes('\n')) return null
  return { start: openIdx, query: between }
}

/**
 * Append suggested `[[links]]` to a Markdown note without duplicating links already present.
 */
export function appendWikilinksSection(markdown: string, links: string[]): string {
  const cleanLinks = Array.from(new Set(links.map((l) => l.trim()).filter(Boolean)))
  if (cleanLinks.length === 0) return markdown
  const existing = new Set(extractWikilinks(markdown).map((r) => normalizeLinkKey(r.target)))
  const missing = cleanLinks.filter((l) => !existing.has(normalizeLinkKey(l)))
  if (missing.length === 0) return markdown
  const suffix = `\n\n## 关联笔记\n\n${missing.map((l) => `- [[${l}]]`).join('\n')}\n`
  return markdown.trimEnd() + suffix
}
