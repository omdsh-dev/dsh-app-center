#!/usr/bin/env node
/**
 * Headless capability handler for 论文阅读 (`paper-reader/searchPapers`).
 *
 * Protocol:
 *   - Reads JSON from stdin:
 *     `{ appId, appDir, action, input: { query?, tag?, author?, arxivId?, limit? }, bridgeUrl, appToken }`
 *   - Searches `<appDir>/library/index.json` gracefully (returns empty list if missing).
 *   - Writes `{ ok: true, result: { papers: [...], total, libraryPath } }` to stdout.
 */
import {
  formatPaperSummary,
  getLibraryPath,
  loadLibraryIndex,
  normalizeArxivBaseId,
  normalizeStringArray,
  readHandlerPayload,
  writeError,
  writeSuccess,
} from './_shared.mjs'

function tokenizeQuery(query) {
  return String(query || '')
    .toLowerCase()
    .split(/[\s,，。！？、;；:：()（）]+/)
    .map((t) => t.trim())
    .filter(Boolean)
}

function parseIsoMs(val) {
  if (typeof val !== 'string' || !val) return 0
  const ms = Date.parse(val)
  return Number.isFinite(ms) ? ms : 0
}

async function main() {
  const { input, appDir } = await readHandlerPayload()

  const query = typeof input.query === 'string' ? input.query.trim() : ''
  const tagFilter = typeof input.tag === 'string' ? input.tag.trim().replace(/^#/, '').toLowerCase() : ''
  const authorFilter = typeof input.author === 'string' ? input.author.trim().toLowerCase() : ''
  const arxivFilterRaw = typeof input.arxivId === 'string' ? input.arxivId.trim() : ''
  const arxivFilter = arxivFilterRaw ? normalizeArxivBaseId(arxivFilterRaw) : ''
  const rawLimit =
    typeof input.limit === 'number' && Number.isFinite(input.limit) ? Math.floor(input.limit) : 10
  const limit = Math.max(1, Math.min(50, rawLimit))

  const libraryPath = getLibraryPath(appDir)
  const records = loadLibraryIndex(appDir)

  if (records.length === 0) {
    writeSuccess({ papers: [], total: 0, libraryPath })
    return
  }

  const qLower = query.toLowerCase()
  const qArxiv = query ? normalizeArxivBaseId(query) : ''
  const tokens = tokenizeQuery(query)

  const scored = []

  for (const record of records) {
    if (!record || typeof record !== 'object') continue

    const title = String(record.title || '')
    const zhTitle = typeof record.zhTitle === 'string' ? record.zhTitle : ''
    const authors = normalizeStringArray(record.authors)
    const abstract = typeof record.abstract === 'string' ? record.abstract : ''
    const summary = typeof record.summary === 'string' ? record.summary : ''
    const highlights = normalizeStringArray(record.highlights)
    const tags = normalizeStringArray(record.tags)
    const categories = normalizeStringArray(record.categories)
    const arxivId = typeof record.arxivId === 'string' ? record.arxivId : ''
    const paperArxivBase = normalizeArxivBaseId(arxivId)

    // Structured filters
    if (arxivFilter) {
      if (!paperArxivBase || (paperArxivBase !== arxivFilter && !arxivId.toLowerCase().includes(arxivFilter))) {
        continue
      }
    }

    if (tagFilter) {
      const allTags = [...tags, ...categories].map((t) => t.toLowerCase())
      if (!allTags.some((t) => t === tagFilter || t.includes(tagFilter))) {
        continue
      }
    }

    if (authorFilter) {
      if (!authors.some((a) => a.toLowerCase().includes(authorFilter))) {
        continue
      }
    }

    const titleLower = title.toLowerCase()
    const zhTitleLower = zhTitle.toLowerCase()
    const authorsLower = authors.join(' ').toLowerCase()
    const abstractLower = abstract.toLowerCase()
    const summaryLower = summary.toLowerCase()
    const highlightsLower = highlights.join(' ').toLowerCase()
    const tagsLower = [...tags, ...categories].join(' ').toLowerCase()
    const arxivLower = arxivId.toLowerCase()

    let score = 0
    if (!qLower) {
      score = 1
    } else {
      if (paperArxivBase && qArxiv && paperArxivBase === qArxiv) score += 30
      else if (arxivLower && arxivLower.includes(qLower)) score += 16

      if (titleLower === qLower || zhTitleLower === qLower) score += 26
      else {
        if (titleLower.includes(qLower)) score += 14
        if (zhTitleLower.includes(qLower)) score += 14
      }

      if (tagsLower.includes(qLower)) score += 10
      if (authorsLower.includes(qLower)) score += 9
      if (summaryLower.includes(qLower)) score += 8
      if (highlightsLower.includes(qLower)) score += 7
      if (abstractLower.includes(qLower)) score += 5

      if (tokens.length > 1) {
        let tokenHits = 0
        let tokenBonus = 0
        for (const tok of tokens) {
          const hitTitle = titleLower.includes(tok) || zhTitleLower.includes(tok)
          const hitMeta =
            tagsLower.includes(tok) ||
            authorsLower.includes(tok) ||
            arxivLower.includes(tok)
          const hitBody =
            summaryLower.includes(tok) ||
            highlightsLower.includes(tok) ||
            abstractLower.includes(tok)
          if (hitTitle || hitMeta || hitBody) {
            tokenHits += 1
            if (hitTitle) tokenBonus += 4
            else if (hitMeta) tokenBonus += 2
            else tokenBonus += 1
          }
        }
        if (score > 0) {
          score += tokenBonus
        } else if (tokenHits === tokens.length) {
          score = tokenBonus
        }
      }

      if (score <= 0) continue
    }

    // Small exact-tag boost when filtering by tag
    if (tagFilter && tags.some((t) => t.toLowerCase() === tagFilter)) {
      score += 3
    }

    const recencyMs = Math.max(parseIsoMs(record.lastOpenedAt), parseIsoMs(record.addedAt))
    scored.push({
      summary: formatPaperSummary(record, appDir),
      score,
      recencyMs,
    })
  }

  scored.sort(
    (a, b) =>
      b.score - a.score ||
      b.recencyMs - a.recencyMs ||
      a.summary.title.localeCompare(b.summary.title, 'en'),
  )

  writeSuccess({
    papers: scored.slice(0, limit).map((item) => item.summary),
    total: scored.length,
    libraryPath,
  })
}

main().catch(writeError)
