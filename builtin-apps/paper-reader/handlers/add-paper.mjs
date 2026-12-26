#!/usr/bin/env node
/**
 * Headless capability handler for 论文阅读 (`paper-reader/addPaper`).
 *
 * Protocol:
 *   - Reads JSON from stdin:
 *     `{ appId, appDir, action, input: { source, title?, tags? }, bridgeUrl, appToken }`
 *   - Imports an arXiv ID / arXiv URL / Hugging Face Papers URL or local PDF file directly
 *     into `<appDir>/library/<id>/paper.pdf` and atomically updates `<appDir>/library/index.json`
 *     with `metaStatus: "idle"` so the Paper Reader UI enriches Chinese summary & tags next.
 *   - Deduplicates existing arXiv papers cleanly without re-downloading.
 *   - Writes `{ ok: true, result: { added, alreadyExists, paper } }` to stdout.
 */
import { existsSync, readFileSync, statSync } from 'node:fs'
import { basename, extname, join, resolve } from 'node:path'
import {
  expandTildePath,
  fetchRemote,
  isValidPdfHeader,
  loadLibraryIndex,
  makePaperId,
  normalizeArxivBaseId,
  normalizeStringArray,
  normalizeTags,
  parseArxivAtomEntries,
  parseArxivIdentifier,
  readHandlerPayload,
  resolvePaperPdfPath,
  saveLibraryIndexAtomic,
  writeError,
  writeFileAtomic,
  writeSuccess,
} from './_shared.mjs'

const MAX_LOCAL_PDF_BYTES = 100 * 1024 * 1024

function formatAddedPaper(record, appDir) {
  return {
    id: String(record.id || ''),
    title: String(record.title || ''),
    arxivId: typeof record.arxivId === 'string' ? record.arxivId : '',
    authors: normalizeStringArray(record.authors),
    abstract: typeof record.abstract === 'string' ? record.abstract : '',
    published: typeof record.published === 'string' ? record.published : '',
    categories: normalizeStringArray(record.categories),
    tags: normalizeStringArray(record.tags),
    source: record.source === 'local' ? 'local' : 'arxiv',
    pdfPath: resolvePaperPdfPath(appDir, record),
    addedAt: typeof record.addedAt === 'string' ? record.addedAt : '',
  }
}

async function main() {
  const { input, appDir, bridgeUrl, appToken } = await readHandlerPayload()

  const source = typeof input.source === 'string' ? input.source.trim() : ''
  const customTitle = typeof input.title === 'string' ? input.title.trim() : ''
  const tags = normalizeTags(input.tags)

  if (!source) {
    throw new Error('addPaper requires a non-empty `source` (arXiv ID/URL, HF paper URL, or local PDF path).')
  }

  const existingPapers = loadLibraryIndex(appDir)
  const existingIds = new Set(existingPapers.map((p) => p?.id).filter(Boolean))

  const parsedArxiv = parseArxivIdentifier(source)

  if (parsedArxiv) {
    const canonicalBase = normalizeArxivBaseId(parsedArxiv.id)
    const duplicate = existingPapers.find(
      (p) => p && normalizeArxivBaseId(p.arxivId) === canonicalBase,
    )
    if (duplicate) {
      writeSuccess({
        added: false,
        alreadyExists: true,
        paper: formatAddedPaper(duplicate, appDir),
      })
      return
    }

    let metadata = {
      arxivId: parsedArxiv.id,
      fullId: parsedArxiv.fullId,
      title: customTitle || `arXiv:${parsedArxiv.fullId}`,
      authors: [],
      abstract: '',
      published: '',
      categories: [],
      pdfUrl: parsedArxiv.pdfUrl,
    }

    try {
      const metaRes = await fetchRemote(parsedArxiv.apiUrl, {
        bridgeUrl,
        appToken,
        responseType: 'text',
        timeoutMs: 20000,
      })
      if (metaRes.ok && metaRes.body) {
        const entries = parseArxivAtomEntries(metaRes.body, parsedArxiv.fullId)
        if (entries.length > 0) {
          metadata = entries[0]
        }
      }
    } catch {
      // Metadata lookup failure should not block direct PDF download
    }

    const pdfCandidates = Array.from(
      new Set([
        metadata.pdfUrl,
        parsedArxiv.pdfUrl,
        `https://export.arxiv.org/pdf/${parsedArxiv.fullId}.pdf`,
      ].filter(Boolean)),
    )

    let pdfBuffer = null
    let lastError = 'Download failed'

    for (const pdfUrl of pdfCandidates) {
      try {
        const pdfRes = await fetchRemote(pdfUrl, {
          bridgeUrl,
          appToken,
          responseType: 'base64',
          timeoutMs: 45000,
        })
        if (!pdfRes.ok || !pdfRes.body) {
          lastError = pdfRes.error || `HTTP ${pdfRes.status}`
          continue
        }
        const buf = Buffer.from(pdfRes.body.replace(/\s+/g, ''), 'base64')
        if (!isValidPdfHeader(buf)) {
          lastError = 'Downloaded content is not a valid PDF (%PDF- header missing)'
          continue
        }
        pdfBuffer = buf
        break
      } catch (err) {
        lastError = err instanceof Error ? err.message : String(err)
      }
    }

    if (!pdfBuffer) {
      throw new Error(`Failed to download arXiv PDF (${parsedArxiv.fullId}): ${lastError}`)
    }

    const id = makePaperId(`arxiv-${parsedArxiv.id}`, existingIds)
    const pdfRelPath = `library/${id}/paper.pdf`
    const absPdfPath = join(appDir, pdfRelPath)
    writeFileAtomic(absPdfPath, pdfBuffer)

    const now = new Date().toISOString()
    const record = {
      id,
      title: customTitle || metadata.title || `arXiv:${parsedArxiv.fullId}`,
      authors: metadata.authors,
      abstract: metadata.abstract,
      ...(tags.length > 0 ? { tags } : {}),
      metaStatus: 'idle',
      arxivId: metadata.fullId || parsedArxiv.fullId,
      source: 'arxiv',
      pdfRelPath,
      pageCount: 0,
      translatedPages: [],
      ...(metadata.published ? { published: metadata.published } : {}),
      ...(metadata.categories.length > 0 ? { categories: metadata.categories } : {}),
      addedAt: now,
      lastOpenedAt: now,
      lastPage: 1,
    }

    saveLibraryIndexAtomic(appDir, [record, ...existingPapers])

    writeSuccess({
      added: true,
      alreadyExists: false,
      paper: formatAddedPaper(record, appDir),
    })
    return
  }

  // Local PDF path import
  if (/^https?:\/\//i.test(source)) {
    throw new Error(
      `Unsupported URL "${source}". Provide an arXiv ID/URL, Hugging Face Papers URL (https://huggingface.co/papers/<id>), or local PDF path.`,
    )
  }

  const absSource = resolve(expandTildePath(source))
  if (!existsSync(absSource)) {
    throw new Error(`Local PDF file not found: "${source}"`)
  }
  const st = statSync(absSource)
  if (!st.isFile()) {
    throw new Error(`Source path is not a regular file: "${source}"`)
  }
  if (st.size === 0) {
    throw new Error(`Source PDF file is empty: "${source}"`)
  }
  if (st.size > MAX_LOCAL_PDF_BYTES) {
    throw new Error(`Source PDF file exceeds 100 MiB limit: "${source}"`)
  }

  const pdfBuffer = readFileSync(absSource)
  if (!isValidPdfHeader(pdfBuffer)) {
    throw new Error(`File does not have a valid PDF header (%PDF-): "${source}"`)
  }

  const ext = extname(absSource)
  const derivedTitle = customTitle || basename(absSource, ext).trim() || 'Untitled Paper'
  const id = makePaperId(derivedTitle, existingIds)
  const pdfRelPath = `library/${id}/paper.pdf`
  const absPdfPath = join(appDir, pdfRelPath)
  writeFileAtomic(absPdfPath, pdfBuffer)

  const now = new Date().toISOString()
  const record = {
    id,
    title: derivedTitle,
    authors: [],
    abstract: '',
    ...(tags.length > 0 ? { tags } : {}),
    metaStatus: 'idle',
    source: 'local',
    pdfRelPath,
    pageCount: 0,
    translatedPages: [],
    addedAt: now,
    lastOpenedAt: now,
    lastPage: 1,
  }

  saveLibraryIndexAtomic(appDir, [record, ...existingPapers])

  writeSuccess({
    added: true,
    alreadyExists: false,
    paper: formatAddedPaper(record, appDir),
  })
}

main().catch(writeError)
