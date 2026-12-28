#!/usr/bin/env node
/**
 * Headless capability handler for 论文阅读 (`paper-reader/getPaperDetails`).
 *
 * Protocol:
 *   - Reads JSON from stdin:
 *     `{ appId, appDir, action, input: { paperId?, arxivId?, title?, includeTranslations?, pages? }, bridgeUrl, appToken }`
 *   - Looks up paper metadata in `<appDir>/library/index.json` and optionally loads
 *     translated pages from `<appDir>/library/<id>/translations.json`.
 *   - Writes `{ ok: true, result: { paper, translations?, translationsTruncated? } }` to stdout.
 */
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import {
  loadLibraryIndex,
  normalizeArxivBaseId,
  normalizeStringArray,
  normalizeTranslatedPages,
  readHandlerPayload,
  resolvePaperPdfPath,
  writeError,
  writeSuccess,
} from './_shared.mjs'

const DEFAULT_TRANSLATION_PAGE_CAP = 3
const MAX_REQUESTED_TRANSLATION_PAGES = 10
const MAX_TRANSLATION_CHARS = 120_000

function findPaper(records, { paperId, arxivId, title }) {
  if (paperId) {
    const exactId = records.find((p) => p && p.id === paperId)
    if (exactId) return exactId
    // Tolerate passing an arXiv ID in paperId
    const asArxiv = normalizeArxivBaseId(paperId)
    if (asArxiv) {
      const byArxiv = records.find((p) => p && normalizeArxivBaseId(p.arxivId) === asArxiv)
      if (byArxiv) return byArxiv
    }
  }

  if (arxivId) {
    const targetArxiv = normalizeArxivBaseId(arxivId)
    if (targetArxiv) {
      const match = records.find((p) => p && normalizeArxivBaseId(p.arxivId) === targetArxiv)
      if (match) return match
    }
  }

  if (title) {
    const q = title.toLowerCase()
    const exact = records.find(
      (p) =>
        p &&
        (String(p.title || '').toLowerCase() === q ||
          String(p.zhTitle || '').toLowerCase() === q),
    )
    if (exact) return exact
    const partial = records.find(
      (p) =>
        p &&
        (String(p.title || '').toLowerCase().includes(q) ||
          String(p.zhTitle || '').toLowerCase().includes(q)),
    )
    if (partial) return partial
  }

  return null
}

function loadTranslationsFile(appDir, paperId) {
  const transPath = join(appDir, 'library', paperId, 'translations.json')
  if (!existsSync(transPath)) return null
  try {
    const parsed = JSON.parse(readFileSync(transPath, 'utf8'))
    if (parsed && typeof parsed.pages === 'object' && parsed.pages !== null) {
      return parsed
    }
  } catch {
    // ignore corrupt cache
  }
  return null
}

async function main() {
  const { input, appDir } = await readHandlerPayload()

  const paperId = typeof input.paperId === 'string' ? input.paperId.trim() : ''
  const arxivId = typeof input.arxivId === 'string' ? input.arxivId.trim() : ''
  const title = typeof input.title === 'string' ? input.title.trim() : ''
  const includeTranslations = input.includeTranslations === true
  const requestedPages = Array.isArray(input.pages) ? normalizeTranslatedPages(input.pages) : []

  if (!paperId && !arxivId && !title) {
    throw new Error('getPaperDetails requires at least one of `paperId`, `arxivId`, or `title`.')
  }

  const records = loadLibraryIndex(appDir)
  const record = findPaper(records, { paperId, arxivId, title })
  if (!record) {
    throw new Error(
      `Paper not found in library (paperId="${paperId}", arxivId="${arxivId}", title="${title}").`,
    )
  }

  const pdfPath = resolvePaperPdfPath(appDir, record)
  const pdfExists = existsSync(pdfPath)

  const transStore = loadTranslationsFile(appDir, record.id)
  const storePageNums = transStore
    ? normalizeTranslatedPages(Object.keys(transStore.pages).map((k) => Number(k)))
    : []
  const translatedPages = normalizeTranslatedPages([
    ...(Array.isArray(record.translatedPages) ? record.translatedPages : []),
    ...storePageNums,
  ])

  const paper = {
    id: String(record.id || ''),
    title: String(record.title || ''),
    zhTitle: typeof record.zhTitle === 'string' ? record.zhTitle : '',
    arxivId: typeof record.arxivId === 'string' ? record.arxivId : '',
    authors: normalizeStringArray(record.authors),
    abstract: typeof record.abstract === 'string' ? record.abstract : '',
    summary: typeof record.summary === 'string' ? record.summary : '',
    highlights: normalizeStringArray(record.highlights),
    tags: normalizeStringArray(record.tags),
    categories: normalizeStringArray(record.categories),
    published: typeof record.published === 'string' ? record.published : '',
    source: record.source === 'local' ? 'local' : 'arxiv',
    pageCount:
      typeof record.pageCount === 'number' && Number.isFinite(record.pageCount)
        ? Math.max(0, Math.floor(record.pageCount))
        : 0,
    lastPage:
      typeof record.lastPage === 'number' && Number.isFinite(record.lastPage)
        ? Math.max(1, Math.floor(record.lastPage))
        : 1,
    metaStatus: typeof record.metaStatus === 'string' ? record.metaStatus : 'idle',
    addedAt: typeof record.addedAt === 'string' ? record.addedAt : '',
    lastOpenedAt: typeof record.lastOpenedAt === 'string' ? record.lastOpenedAt : '',
    pdfPath,
    pdfExists,
    translatedPages,
    translatedPageCount: translatedPages.length,
  }

  const result = { paper }

  if (includeTranslations) {
    const translations = []
    let truncated = false

    if (transStore && transStore.pages) {
      let targetPages
      if (requestedPages.length > 0) {
        if (requestedPages.length > MAX_REQUESTED_TRANSLATION_PAGES) {
          truncated = true
        }
        targetPages = requestedPages.slice(0, MAX_REQUESTED_TRANSLATION_PAGES)
      } else {
        if (storePageNums.length > DEFAULT_TRANSLATION_PAGE_CAP) {
          truncated = true
        }
        targetPages = storePageNums.slice(0, DEFAULT_TRANSLATION_PAGE_CAP)
      }

      let charBudget = MAX_TRANSLATION_CHARS
      for (const pageNum of targetPages) {
        const entry = transStore.pages[String(pageNum)] ?? transStore.pages[pageNum]
        if (!entry || typeof entry !== 'object' || !entry.blocks || typeof entry.blocks !== 'object') {
          continue
        }
        const safeBlocks = {}
        for (const [blockId, rawText] of Object.entries(entry.blocks)) {
          const text = String(rawText ?? '')
          if (charBudget <= 0) {
            truncated = true
            break
          }
          if (text.length > charBudget) {
            safeBlocks[blockId] = text.slice(0, charBudget) + '…'
            charBudget = 0
            truncated = true
            break
          }
          safeBlocks[blockId] = text
          charBudget -= text.length
        }
        translations.push({
          page: pageNum,
          translatedAt: typeof entry.translatedAt === 'string' ? entry.translatedAt : '',
          blocks: safeBlocks,
        })
        if (charBudget <= 0) break
      }
    }

    result.translations = translations
    if (truncated) result.translationsTruncated = true
  }

  writeSuccess(result)
}

main().catch(writeError)
