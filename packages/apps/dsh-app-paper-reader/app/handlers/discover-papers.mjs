#!/usr/bin/env node
/**
 * Headless capability handler for 论文阅读 (`paper-reader/discoverPapers`).
 *
 * Protocol:
 *   - Reads JSON from stdin:
 *     `{ appId, appDir, action, input: { source?, query?, date?, limit? }, bridgeUrl, appToken }`
 *   - Queries Hugging Face Daily Papers and/or arXiv Search API via Bridge `/v1/net/fetch`
 *     (with native Node `fetch` fallback), deduplicates by canonical arXiv ID, and annotates
 *     each result with `inLibrary: boolean` from `<appDir>/library/index.json`.
 *   - Writes `{ ok: true, result: { papers, total, sourcesQueried, warnings? } }` to stdout.
 */
import {
  cleanWhitespace,
  fetchRemote,
  loadLibraryIndex,
  normalizeArxivBaseId,
  parseArxivAtomEntries,
  parseArxivIdentifier,
  readHandlerPayload,
  writeError,
  writeSuccess,
} from './_shared.mjs'

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/

function tokenize(query) {
  return String(query || '')
    .toLowerCase()
    .split(/[\s,，。！？、;；:：()（）]+/)
    .map((t) => t.trim())
    .filter(Boolean)
}

function extractHfAuthors(rawAuthors) {
  if (!Array.isArray(rawAuthors)) return []
  const out = []
  for (const a of rawAuthors) {
    if (typeof a === 'string') {
      const name = a.trim()
      if (name) out.push(name)
    } else if (a && typeof a === 'object') {
      const name = String(a.name || a.user?.fullname || a.user?.name || '').trim()
      if (name) out.push(name)
    }
  }
  return out
}

function parseHuggingFaceDailyPapers(rawJson) {
  let data
  try {
    data = JSON.parse(rawJson)
  } catch {
    throw new Error('Hugging Face Daily Papers returned invalid JSON.')
  }
  if (!Array.isArray(data)) {
    throw new Error('Hugging Face Daily Papers response is not an array.')
  }

  const items = []
  for (const entry of data) {
    if (!entry || typeof entry !== 'object') continue
    const p = entry.paper && typeof entry.paper === 'object' ? entry.paper : entry
    const rawId = String(p.id || entry.id || '').trim()
    const parsedId = parseArxivIdentifier(rawId)
    const arxivId = parsedId ? parsedId.id : rawId
    if (!arxivId) continue

    const title = cleanWhitespace(p.title || entry.title || '')
    if (!title) continue

    const authors = extractHfAuthors(p.authors ?? entry.authors)
    const summary = cleanWhitespace(p.summary || entry.summary || p.ai_summary || '')
    const published = String(p.publishedAt || entry.publishedAt || '').trim()
    const upvotesRaw = typeof p.upvotes === 'number' ? p.upvotes : entry.upvotes
    const upvotes = typeof upvotesRaw === 'number' && Number.isFinite(upvotesRaw)
      ? Math.max(0, Math.floor(upvotesRaw))
      : 0

    items.push({
      arxivId,
      title,
      authors,
      summary,
      published,
      upvotes,
      source: 'huggingface',
      url: `https://arxiv.org/abs/${arxivId}`,
      hfUrl: `https://huggingface.co/papers/${arxivId}`,
    })
  }
  return items
}

function scorePaperAgainstQuery(paper, query, tokens) {
  if (!query) return 1
  const qLower = query.toLowerCase()
  const titleLower = paper.title.toLowerCase()
  const summaryLower = paper.summary.toLowerCase()
  const authorsLower = paper.authors.join(' ').toLowerCase()
  const idLower = paper.arxivId.toLowerCase()

  let score = 0
  if (idLower === qLower || normalizeArxivBaseId(idLower) === normalizeArxivBaseId(qLower)) score += 30
  if (titleLower.includes(qLower)) score += 16
  if (authorsLower.includes(qLower)) score += 10
  if (summaryLower.includes(qLower)) score += 7

  if (tokens.length > 1) {
    let hits = 0
    let bonus = 0
    for (const tok of tokens) {
      const inTitle = titleLower.includes(tok)
      const inAuthors = authorsLower.includes(tok)
      const inSummary = summaryLower.includes(tok)
      const inId = idLower.includes(tok)
      if (inTitle || inAuthors || inSummary || inId) {
        hits += 1
        bonus += inTitle ? 5 : inAuthors || inId ? 3 : 2
      }
    }
    if (score > 0) score += bonus
    else if (hits === tokens.length) score = bonus
  }

  return score
}

function buildArxivSearchQuery(query) {
  const trimmed = String(query || '').trim()
  if (!trimmed) {
    return 'cat:cs.AI OR cat:cs.CL OR cat:cs.LG'
  }
  if (/\b(?:ti|au|abs|co|jr|cat|rn|id|all):/i.test(trimmed)) {
    return trimmed
  }
  const parsedId = parseArxivIdentifier(trimmed)
  if (parsedId) {
    return `id:${parsedId.id}`
  }
  const terms = trimmed
    .split(/\s+/)
    .map((t) => t.replace(/["()]/g, '').trim())
    .filter(Boolean)
  if (terms.length === 0) return 'cat:cs.AI OR cat:cs.CL OR cat:cs.LG'
  if (terms.length === 1) return `all:${terms[0]}`
  return terms.map((t) => `all:${t}`).join(' AND ')
}

async function fetchHuggingFace({ date, query, bridgeUrl, appToken }) {
  const url = date
    ? `https://huggingface.co/api/daily_papers?date=${encodeURIComponent(date)}`
    : 'https://huggingface.co/api/daily_papers'

  const resp = await fetchRemote(url, {
    bridgeUrl,
    appToken,
    responseType: 'text',
    timeoutMs: 18000,
    headers: { Accept: 'application/json' },
  })
  if (!resp.ok) {
    throw new Error(resp.error || `Hugging Face API returned HTTP ${resp.status}`)
  }

  const parsed = parseHuggingFaceDailyPapers(resp.body)
  const tokens = tokenize(query)

  const filtered = []
  for (const item of parsed) {
    const matchScore = scorePaperAgainstQuery(item, query, tokens)
    if (matchScore <= 0) continue
    filtered.push({ item, matchScore })
  }

  filtered.sort((a, b) => {
    if (query && b.matchScore !== a.matchScore) return b.matchScore - a.matchScore
    if (b.item.upvotes !== a.item.upvotes) return b.item.upvotes - a.item.upvotes
    return b.item.published.localeCompare(a.item.published)
  })

  return filtered.map((x) => x.item)
}

async function fetchArxiv({ query, limit, bridgeUrl, appToken }) {
  const searchQuery = buildArxivSearchQuery(query)
  const maxResults = Math.min(30, Math.max(limit, 12))
  const url =
    `https://export.arxiv.org/api/query?search_query=${encodeURIComponent(searchQuery)}` +
    `&sortBy=submittedDate&sortOrder=descending&max_results=${maxResults}`

  const resp = await fetchRemote(url, {
    bridgeUrl,
    appToken,
    responseType: 'text',
    timeoutMs: 18000,
    headers: { Accept: 'application/atom+xml, application/xml, text/xml' },
  })
  if (!resp.ok) {
    throw new Error(resp.error || `arXiv API returned HTTP ${resp.status}`)
  }

  const entries = parseArxivAtomEntries(resp.body)
  return entries.map((entry) => ({
    arxivId: entry.arxivId,
    title: entry.title,
    authors: entry.authors,
    summary: entry.abstract,
    published: entry.published || '',
    upvotes: 0,
    source: 'arxiv',
    url: `https://arxiv.org/abs/${entry.arxivId}`,
    hfUrl: `https://huggingface.co/papers/${entry.arxivId}`,
  }))
}

async function main() {
  const { input, appDir, bridgeUrl, appToken } = await readHandlerPayload()

  const rawSource = typeof input.source === 'string' ? input.source.trim().toLowerCase() : 'all'
  const source = rawSource === 'huggingface' || rawSource === 'arxiv' || rawSource === 'all' ? rawSource : 'all'
  const query = typeof input.query === 'string' ? input.query.trim() : ''
  const date = typeof input.date === 'string' ? input.date.trim() : ''
  if (date && !DATE_RE.test(date)) {
    throw new Error(`Invalid date format "${date}". Expected YYYY-MM-DD.`)
  }
  const rawLimit =
    typeof input.limit === 'number' && Number.isFinite(input.limit) ? Math.floor(input.limit) : 10
  const limit = Math.max(1, Math.min(30, rawLimit))

  const libraryRecords = loadLibraryIndex(appDir)
  const libraryArxivIds = new Set(
    libraryRecords
      .map((r) => normalizeArxivBaseId(r?.arxivId))
      .filter(Boolean),
  )

  const queryHf = source === 'huggingface' || source === 'all'
  const queryArxiv = source === 'arxiv' || (source === 'all' && query.length > 0)

  const sourcesQueried = []
  const warnings = []
  const tasks = []

  if (queryHf) {
    sourcesQueried.push('huggingface')
    tasks.push(
      fetchHuggingFace({ date, query, bridgeUrl, appToken })
        .then((items) => ({ source: 'huggingface', items }))
        .catch((err) => {
          warnings.push(`huggingface: ${err instanceof Error ? err.message : String(err)}`)
          return { source: 'huggingface', items: [] }
        }),
    )
  }

  if (queryArxiv) {
    sourcesQueried.push('arxiv')
    tasks.push(
      fetchArxiv({ query, limit, bridgeUrl, appToken })
        .then((items) => ({ source: 'arxiv', items }))
        .catch((err) => {
          warnings.push(`arxiv: ${err instanceof Error ? err.message : String(err)}`)
          return { source: 'arxiv', items: [] }
        }),
    )
  }

  const settled = await Promise.all(tasks)

  // Merge and deduplicate by canonical arXiv base ID (prefer HF entry when both contain it)
  const byId = new Map()
  const ordered = []

  for (const batch of settled) {
    for (const item of batch.items) {
      const key = normalizeArxivBaseId(item.arxivId) || item.arxivId.toLowerCase()
      if (!key) continue
      const existing = byId.get(key)
      if (!existing) {
        const record = {
          ...item,
          inLibrary: libraryArxivIds.has(key),
        }
        byId.set(key, record)
        ordered.push(record)
      } else {
        // Enrich missing fields from secondary source without losing HF upvotes/source
        if (!existing.summary && item.summary) existing.summary = item.summary
        if (existing.authors.length === 0 && item.authors.length > 0) existing.authors = item.authors
        if (!existing.published && item.published) existing.published = item.published
        if (item.upvotes > existing.upvotes) existing.upvotes = item.upvotes
      }
    }
  }

  const papers = ordered.slice(0, limit)

  writeSuccess({
    papers,
    total: ordered.length,
    sourcesQueried,
    ...(warnings.length > 0 ? { warnings } : {}),
  })
}

main().catch(writeError)
