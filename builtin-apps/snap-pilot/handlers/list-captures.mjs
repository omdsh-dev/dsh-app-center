#!/usr/bin/env node
/**
 * Headless capability handler for 智能截图 (`app.snap-pilot/listCaptures`).
 *
 * Protocol:
 *   - Reads a single JSON payload from stdin:
 *     `{ appId, appDir, action, input: { query?, tag?, limit? }, bridgeUrl, appToken }`
 *   - Reads `<appDir>/data/index.json` without opening the UI, filters & ranks saved captures.
 *   - Writes `{ ok: true, result: { captures, total, dataDir } }` to stdout.
 *
 * Zero external dependencies; gracefully handles missing or empty index files.
 */
import { existsSync, readFileSync } from 'node:fs'
import { isAbsolute, join, resolve } from 'node:path'

function readStdin() {
  return new Promise((resolvePromise, rejectPromise) => {
    const chunks = []
    process.stdin.on('data', (chunk) => chunks.push(chunk))
    process.stdin.on('end', () => resolvePromise(Buffer.concat(chunks).toString('utf8')))
    process.stdin.on('error', rejectPromise)
  })
}

function toAbsolutePath(appDir, rawPath) {
  if (typeof rawPath !== 'string' || !rawPath.trim()) return ''
  const trimmed = rawPath.trim()
  return isAbsolute(trimmed) ? trimmed : resolve(appDir, trimmed)
}

function normalizeCaptureRecord(raw, appDir) {
  if (!raw || typeof raw !== 'object') return null
  const id = typeof raw.id === 'string' && raw.id.trim() ? raw.id.trim() : ''
  if (!id) return null
  const title =
    typeof raw.title === 'string' && raw.title.trim() ? raw.title.trim() : `截图 ${id.slice(-6)}`
  const summary = typeof raw.summary === 'string' ? raw.summary.trim() : ''
  const tags = Array.isArray(raw.tags)
    ? Array.from(
        new Set(
          raw.tags
            .map((t) => String(t || '').replace(/^#/, '').trim())
            .filter(Boolean),
        ),
      )
    : []
  const width = Number.isFinite(Number(raw.width)) ? Math.max(0, Math.round(Number(raw.width))) : 0
  const height = Number.isFinite(Number(raw.height)) ? Math.max(0, Math.round(Number(raw.height))) : 0
  const filePath = toAbsolutePath(appDir, raw.filePath || raw.relativePath || `data/captures/${id}.png`)
  const annotatedPath = raw.annotatedPath
    ? toAbsolutePath(appDir, raw.annotatedPath)
    : ''
  const ocrText = typeof raw.ocrText === 'string' ? raw.ocrText.trim() : ''
  const ocrPreview = ocrText.length > 200 ? `${ocrText.slice(0, 199)}…` : ocrText
  const source = typeof raw.source === 'string' && raw.source.trim() ? raw.source.trim() : 'capture'
  const createdAt =
    typeof raw.createdAt === 'string' && raw.createdAt.trim()
      ? raw.createdAt.trim()
      : new Date(0).toISOString()

  return {
    id,
    title,
    summary,
    tags,
    width,
    height,
    filePath,
    ...(annotatedPath ? { annotatedPath } : {}),
    ...(ocrPreview ? { ocrPreview } : {}),
    source,
    createdAt,
    _ocrFull: ocrText,
  }
}

async function main() {
  const rawStdin = (await readStdin()).trim()
  const payload = rawStdin ? JSON.parse(rawStdin) : {}
  const input = payload && typeof payload.input === 'object' && payload.input !== null ? payload.input : {}

  const appDir =
    typeof payload.appDir === 'string' && payload.appDir.trim()
      ? resolve(payload.appDir.trim())
      : process.cwd()
  const dataDir = join(appDir, 'data')
  const indexPath = join(dataDir, 'index.json')

  const query = typeof input.query === 'string' ? input.query.trim() : ''
  const tagFilter = typeof input.tag === 'string' ? input.tag.trim().replace(/^#/, '').toLowerCase() : ''
  const rawLimit =
    typeof input.limit === 'number' && Number.isFinite(input.limit) ? Math.floor(input.limit) : 15
  const limit = Math.max(1, Math.min(50, rawLimit))

  if (!existsSync(indexPath)) {
    process.stdout.write(JSON.stringify({ ok: true, result: { captures: [], total: 0, dataDir } }))
    return
  }

  let parsed = null
  try {
    parsed = JSON.parse(readFileSync(indexPath, 'utf8'))
  } catch {
    process.stdout.write(JSON.stringify({ ok: true, result: { captures: [], total: 0, dataDir } }))
    return
  }

  const rawItems = Array.isArray(parsed)
    ? parsed
    : Array.isArray(parsed?.items)
      ? parsed.items
      : Array.isArray(parsed?.captures)
        ? parsed.captures
        : []

  const qLower = query.toLowerCase()
  const tokens = qLower
    .split(/[\s,，。！？、;；:：()（）]+/)
    .map((t) => t.trim())
    .filter(Boolean)

  const matched = []

  for (const rawItem of rawItems) {
    const item = normalizeCaptureRecord(rawItem, appDir)
    if (!item) continue

    if (tagFilter && !item.tags.some((t) => t.toLowerCase() === tagFilter)) {
      continue
    }

    const titleLower = item.title.toLowerCase()
    const summaryLower = item.summary.toLowerCase()
    const tagsLower = item.tags.join(' ').toLowerCase()
    const ocrLower = item._ocrFull.toLowerCase()
    const pathLower = item.filePath.toLowerCase()

    let score = 0
    if (!qLower) {
      score = 1
    } else {
      if (titleLower === qLower) score += 20
      else if (titleLower.includes(qLower)) score += 12
      if (tagsLower.includes(qLower)) score += 8
      if (summaryLower.includes(qLower)) score += 6
      if (ocrLower.includes(qLower)) score += 5
      if (pathLower.includes(qLower)) score += 2

      if (tokens.length > 1) {
        let hits = 0
        for (const tok of tokens) {
          if (
            titleLower.includes(tok) ||
            tagsLower.includes(tok) ||
            summaryLower.includes(tok) ||
            ocrLower.includes(tok)
          ) {
            hits += 1
            score += titleLower.includes(tok) ? 4 : 1
          }
        }
        if (score === 0 && hits === tokens.length) score = hits
      }

      if (score <= 0) continue
    }

    const createdMs = Date.parse(item.createdAt) || 0
    matched.push({ item, score, createdMs })
  }

  matched.sort((a, b) => b.score - a.score || b.createdMs - a.createdMs)

  const captures = matched.slice(0, limit).map(({ item }) => {
    const { _ocrFull: _ignored, ...clean } = item
    return clean
  })

  process.stdout.write(
    JSON.stringify({
      ok: true,
      result: {
        captures,
        total: matched.length,
        dataDir,
      },
    }),
  )
}

main().catch((err) => {
  const message = err instanceof Error ? err.message : String(err)
  process.stdout.write(JSON.stringify({ ok: false, error: message }))
  process.exitCode = 1
})
