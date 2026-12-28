#!/usr/bin/env node
/**
 * Headless capability handler for 随记 (`app.knowledge-studio/searchNotes`).
 *
 * Protocol:
 *   - Reads a single JSON payload from stdin:
 *     `{ appId, appDir, action, input: { query?, tag?, limit?, vaultPath? }, bridgeUrl, appToken }`
 *   - Searches Obsidian Markdown (`.md`) notes in the target vault without opening the UI.
 *   - Writes `{ ok: true, result: { notes: [{ path, title, snippet, tags, updatedAt }], total, vaultPath } }` to stdout.
 *
 * Zero external dependencies; gracefully handles missing or empty vault directories.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'

const SKIP_DIRS = new Set(['_inbox', 'node_modules', 'Exports'])
const MAX_DEPTH = 8
const MAX_FILE_BYTES = 2 * 1024 * 1024

function readStdin() {
  return new Promise((resolvePromise, rejectPromise) => {
    const chunks = []
    process.stdin.on('data', (chunk) => chunks.push(chunk))
    process.stdin.on('end', () => resolvePromise(Buffer.concat(chunks).toString('utf8')))
    process.stdin.on('error', rejectPromise)
  })
}

function unquoteYaml(raw) {
  const s = String(raw || '').trim()
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1)
  }
  return s
}

function parseFrontmatter(markdown) {
  const src = String(markdown || '').replace(/\r\n/g, '\n')
  const match = /^---\n([\s\S]*?)\n---\n?/.exec(src)
  if (!match) {
    return { title: '', tags: [], aliases: [], updated: '', body: src }
  }

  const meta = {}
  const lines = match[1].split('\n')
  let activeListKey = null

  for (const rawLine of lines) {
    const listItem = /^\s*-\s+(.+)$/.exec(rawLine)
    if (listItem && activeListKey) {
      const val = unquoteYaml(listItem[1]).replace(/^#/, '')
      if (val) {
        if (!Array.isArray(meta[activeListKey])) meta[activeListKey] = []
        meta[activeListKey].push(val)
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

  const toList = (v) => {
    if (!v) return []
    if (Array.isArray(v)) return v.map((s) => String(s).replace(/^#/, '').trim()).filter(Boolean)
    return String(v)
      .split(/[,\s]+/)
      .map((s) => s.replace(/^#/, '').trim())
      .filter(Boolean)
  }

  const tags = Array.from(new Set([...toList(meta.tags), ...toList(meta.tag)]))
  const aliases = Array.from(new Set([...toList(meta.aliases), ...toList(meta.alias)]))
  const title = typeof meta.title === 'string' ? meta.title.trim() : ''
  const updated =
    typeof meta.updated === 'string'
      ? meta.updated.trim()
      : typeof meta.updatedAt === 'string'
        ? meta.updatedAt.trim()
        : ''

  return { title, tags, aliases, updated, body: src.slice(match[0].length) }
}

function extractInlineTags(body) {
  const cleaned = String(body || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`\n]+`/g, ' ')
    .replace(/https?:\/\/\S+/gi, ' ')
    .replace(/^#{1,6}\s+.*$/gm, ' ')
  const tags = new Set()
  const re = /(?:^|[\s,(（])#([A-Za-z0-9_\u4e00-\u9fff][\w/\-\u4e00-\u9fff]{0,32})/g
  let m
  while ((m = re.exec(cleaned)) !== null) {
    const tag = m[1].trim()
    if (tag && !/^\d+$/.test(tag)) tags.add(tag)
  }
  return Array.from(tags)
}

function cleanPlainText(markdown) {
  return String(markdown || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!?\[\[[^\]|\n]+\|([^\]\n]+)\]\]/g, '$1')
    .replace(/!?\[\[([^\]#\n]+)(?:#[^\]\n]*)?\]\]/g, '$1')
    .replace(/[#>*`_\[\]]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function buildSnippet(body, query, maxLen = 180) {
  const plain = cleanPlainText(body)
  if (!plain) return ''
  const q = String(query || '').trim().toLowerCase()
  if (q) {
    const idx = plain.toLowerCase().indexOf(q)
    if (idx >= 0) {
      const start = Math.max(0, idx - 48)
      const end = Math.min(plain.length, idx + q.length + 110)
      const prefix = start > 0 ? '…' : ''
      const suffix = end < plain.length ? '…' : ''
      return prefix + plain.slice(start, end).trim() + suffix
    }
  }
  return plain.length > maxLen ? plain.slice(0, maxLen).trim() + '…' : plain
}

function walkMarkdownFiles(rootDir, currentDir = rootDir, depth = 0, acc = []) {
  if (depth > MAX_DEPTH) return acc
  let entries
  try {
    entries = readdirSync(currentDir, { withFileTypes: true })
  } catch {
    return acc
  }
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue
    const fullPath = join(currentDir, entry.name)
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue
      walkMarkdownFiles(rootDir, fullPath, depth + 1, acc)
    } else if (entry.isFile() && /\.md$/i.test(entry.name)) {
      acc.push(fullPath)
    }
  }
  return acc
}

function readConfiguredVaultPath(appDir) {
  if (!appDir) return ''
  try {
    const settingsPath = join(resolve(appDir), 'data', 'settings.json')
    if (!existsSync(settingsPath)) return ''
    const parsed = JSON.parse(readFileSync(settingsPath, 'utf8'))
    const values =
      parsed && typeof parsed === 'object' && parsed.values && typeof parsed.values === 'object'
        ? parsed.values
        : parsed
    return typeof values?.vaultPath === 'string' ? values.vaultPath.trim() : ''
  } catch {
    return ''
  }
}

function resolveVaultDir(appDir, requestedVaultPath) {
  if (typeof requestedVaultPath === 'string' && requestedVaultPath.trim()) {
    return resolve(requestedVaultPath.trim())
  }
  const configured = readConfiguredVaultPath(appDir)
  if (configured) {
    return resolve(configured)
  }
  const base = typeof appDir === 'string' && appDir.trim() ? resolve(appDir.trim()) : process.cwd()
  return join(base, 'vault')
}

async function main() {
  const rawStdin = (await readStdin()).trim()
  const payload = rawStdin ? JSON.parse(rawStdin) : {}
  const input = payload && typeof payload.input === 'object' && payload.input !== null ? payload.input : {}

  const query = typeof input.query === 'string' ? input.query.trim() : ''
  const tagFilter = typeof input.tag === 'string' ? input.tag.trim().replace(/^#/, '').toLowerCase() : ''
  const rawLimit = typeof input.limit === 'number' && Number.isFinite(input.limit) ? Math.floor(input.limit) : 10
  const limit = Math.max(1, Math.min(50, rawLimit))
  const vaultPath = resolveVaultDir(payload.appDir, input.vaultPath)

  if (!existsSync(vaultPath)) {
    process.stdout.write(JSON.stringify({ ok: true, result: { notes: [], total: 0, vaultPath } }))
    return
  }

  let vaultStat
  try {
    vaultStat = statSync(vaultPath)
  } catch {
    process.stdout.write(JSON.stringify({ ok: true, result: { notes: [], total: 0, vaultPath } }))
    return
  }
  if (!vaultStat.isDirectory()) {
    process.stdout.write(JSON.stringify({ ok: true, result: { notes: [], total: 0, vaultPath } }))
    return
  }

  const files = walkMarkdownFiles(vaultPath)
  const qLower = query.toLowerCase()
  const tokens = qLower
    .split(/[\s,，。！？、;；:：()（）]+/)
    .map((t) => t.trim())
    .filter(Boolean)

  const matches = []

  for (const absPath of files) {
    let st
    try {
      st = statSync(absPath)
    } catch {
      continue
    }
    if (st.size > MAX_FILE_BYTES) continue

    let raw
    try {
      raw = readFileSync(absPath, 'utf8')
    } catch {
      continue
    }

    const relPath = relative(vaultPath, absPath).replace(/\\/g, '/')
    const fileBase = relPath.includes('/') ? relPath.slice(relPath.lastIndexOf('/') + 1) : relPath
    const parsed = parseFrontmatter(raw)
    const title = parsed.title || fileBase.replace(/\.md$/i, '')
    const inlineTags = extractInlineTags(parsed.body)
    const tags = Array.from(new Set([...parsed.tags, ...inlineTags]))

    if (tagFilter && !tags.some((t) => t.toLowerCase() === tagFilter)) {
      continue
    }

    const titleLower = title.toLowerCase()
    const pathLower = relPath.toLowerCase()
    const aliasesLower = parsed.aliases.join(' ').toLowerCase()
    const tagsLower = tags.join(' ').toLowerCase()
    const bodyLower = parsed.body.toLowerCase()

    let score = 0
    if (!qLower) {
      score = 1
    } else {
      if (titleLower === qLower) score += 20
      else if (titleLower.includes(qLower)) score += 12
      if (aliasesLower.includes(qLower)) score += 10
      if (pathLower.includes(qLower)) score += 8
      if (tagsLower.includes(qLower)) score += 6
      if (bodyLower.includes(qLower)) score += 4

      if (tokens.length > 1) {
        let tokenHits = 0
        for (const tok of tokens) {
          if (
            titleLower.includes(tok) ||
            aliasesLower.includes(tok) ||
            pathLower.includes(tok) ||
            tagsLower.includes(tok) ||
            bodyLower.includes(tok)
          ) {
            tokenHits += 1
            score += titleLower.includes(tok) ? 4 : 1
          }
        }
        if (score === 0 && tokenHits === tokens.length) {
          score = tokenHits
        }
      }

      if (score <= 0) continue
    }

    const updatedAt = parsed.updated || new Date(st.mtimeMs || Date.now()).toISOString()
    matches.push({
      path: relPath,
      title,
      snippet: buildSnippet(parsed.body, query || tokens[0] || ''),
      tags,
      updatedAt,
      score,
      mtimeMs: st.mtimeMs || 0,
    })
  }

  matches.sort((a, b) => b.score - a.score || b.mtimeMs - a.mtimeMs || a.path.localeCompare(b.path, 'zh-CN'))

  const notes = matches.slice(0, limit).map(({ path, title, snippet, tags, updatedAt }) => ({
    path,
    title,
    snippet,
    tags,
    updatedAt,
  }))

  process.stdout.write(
    JSON.stringify({
      ok: true,
      result: {
        notes,
        total: matches.length,
        vaultPath,
      },
    }),
  )
}

main().catch((err) => {
  const message = err instanceof Error ? err.message : String(err)
  process.stdout.write(JSON.stringify({ ok: false, error: message }))
  process.exitCode = 1
})
