/**
 * Paper Bookshelf, Local PDF Persistence, Translation Cache & Q&A History Store.
 *
 * Primary backend: `DSHApp.system.readFile` / `writeFile` under `<appDir>/library/`
 * (works identically in standalone native-shell and DSH embedded iframe via Bridge `/v1/system/*`).
 * Fallback backend: IndexedDB (PDF bytes) + localStorage (JSON metadata) for browser-only dev preview.
 */
import { base64ToUint8Array, uint8ArrayToBase64 } from './arxiv.ts'
import {
  CURRENT_LAYOUT_VERSION,
  type PageTranslationCache,
  type PaperOcrCacheStore,
  type PaperRecord,
  type PaperTranslationStore,
  type QaMessage,
} from './types.ts'

const INDEX_REL = 'library/index.json'
const LS_INDEX_KEY = 'dsh-paper-reader.index.v1'
const LS_TRANS_PREFIX = 'dsh-paper-reader.trans.v1.'
const LS_OCR_PREFIX = 'dsh-paper-reader.ocr.v1.'
const LS_QA_PREFIX = 'dsh-paper-reader.qa.v1.'
const MAX_LS_INDEX_CHARS = 256 * 1024
const MAX_LS_CACHE_ITEM_CHARS = 512 * 1024
const CURRENT_OCR_CACHE_VERSION = 1
const IDB_NAME = 'dsh-paper-reader-pdfs'
const IDB_STORE = 'pdfs'

let cachedAppDir: string | null | undefined
let customLibraryDir: string | null = null

export function setCustomLibraryDir(dir: string | null | undefined): void {
  const cleaned = typeof dir === 'string' ? dir.trim().replace(/\/+$/, '') : ''
  customLibraryDir = cleaned || null
}

export function getCustomLibraryDir(): string | null {
  return customLibraryDir
}

async function resolveAppDir(): Promise<string | null> {
  if (cachedAppDir !== undefined) return cachedAppDir
  if (typeof window === 'undefined') return null
  try {
    const cfg = await window.DSHApp?.getRuntimeConfig?.()
    if (cfg?.appDir && typeof cfg.appDir === 'string') {
      cachedAppDir = cfg.appDir.replace(/\/+$/, '')
      return cachedAppDir
    }
  } catch {
    // ignore
  }
  cachedAppDir = null
  return null
}

function hasSystemFs(): boolean {
  return Boolean(
    typeof window !== 'undefined' &&
      window.DSHApp?.system?.readFile &&
      window.DSHApp?.system?.writeFile,
  )
}

async function resolveFsPath(relPath: string): Promise<string> {
  if (relPath.startsWith('/')) return relPath
  if (customLibraryDir) {
    const sub = relPath.startsWith('library/') ? relPath.slice('library/'.length) : relPath
    return `${customLibraryDir}/${sub}`
  }
  const appDir = await resolveAppDir()
  // Native shell expects absolute paths; Bridge also accepts relative or absolute inside appDir
  return appDir ? `${appDir}/${relPath}` : relPath
}

async function fsReadUtf8(relPath: string): Promise<string | null> {
  if (!hasSystemFs()) return null
  try {
    const path = await resolveFsPath(relPath)
    const res = await window.DSHApp!.system.readFile({ path, encoding: 'utf8' })
    if (res?.ok && typeof res.content === 'string') return res.content
  } catch {
    // File may not exist yet
  }
  return null
}

async function fsWriteUtf8(relPath: string, content: string): Promise<string | null> {
  if (!hasSystemFs()) return null
  try {
    const path = await resolveFsPath(relPath)
    const res = await window.DSHApp!.system.writeFile({ path, content, encoding: 'utf8' })
    if (res?.ok) return res.path || path
  } catch (err) {
    console.warn('[paper-reader/library] fsWriteUtf8 failed:', relPath, err)
  }
  return null
}

async function fsReadBase64(relPath: string): Promise<string | null> {
  if (!hasSystemFs()) return null
  try {
    const path = await resolveFsPath(relPath)
    const res = await window.DSHApp!.system.readFile({
      path,
      encoding: 'base64',
      maxBytes: 50 * 1024 * 1024,
    })
    if (res?.ok && typeof res.content === 'string') return res.content
  } catch {
    // ignore
  }
  return null
}

async function fsWriteBase64(relPath: string, base64: string): Promise<string | null> {
  if (!hasSystemFs()) return null
  try {
    const path = await resolveFsPath(relPath)
    const res = await window.DSHApp!.system.writeFile({ path, content: base64, encoding: 'base64' })
    if (res?.ok) return res.path || path
  } catch (err) {
    console.warn('[paper-reader/library] fsWriteBase64 failed:', relPath, err)
  }
  return null
}

/* ---------------- IndexedDB Fallback for PDF Bytes ---------------- */
function openIdb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null)
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(IDB_NAME, 1)
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(IDB_STORE)) {
          req.result.createObjectStore(IDB_STORE)
        }
      }
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => resolve(null)
    } catch {
      resolve(null)
    }
  })
}

async function idbPutPdf(paperId: string, bytes: Uint8Array): Promise<void> {
  const db = await openIdb()
  if (!db) return
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite')
      tx.objectStore(IDB_STORE).put(bytes, paperId)
      tx.oncomplete = () => resolve()
      tx.onerror = () => resolve()
    } catch {
      resolve()
    }
  })
}

async function idbGetPdf(paperId: string): Promise<Uint8Array | null> {
  const db = await openIdb()
  if (!db) return null
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readonly')
      const req = tx.objectStore(IDB_STORE).get(paperId)
      req.onsuccess = () => {
        const val = req.result
        if (val instanceof Uint8Array) resolve(val)
        else if (val instanceof ArrayBuffer) resolve(new Uint8Array(val))
        else resolve(null)
      }
      req.onerror = () => resolve(null)
    } catch {
      resolve(null)
    }
  })
}

async function idbDeletePdf(paperId: string): Promise<void> {
  const db = await openIdb()
  if (!db) return
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite')
      tx.objectStore(IDB_STORE).delete(paperId)
      tx.oncomplete = () => resolve()
      tx.onerror = () => resolve()
    } catch {
      resolve()
    }
  })
}

/* ---------------- Public Library API ---------------- */

export function makePaperId(seed: string): string {
  const clean = seed
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 36)
  const suffix = Math.random().toString(36).slice(2, 7)
  return `${clean || 'paper'}-${suffix}`
}

export async function loadLibraryIndex(): Promise<PaperRecord[]> {
  const raw = await fsReadUtf8(INDEX_REL)
  if (raw) {
    try {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) {
        try {
          if (typeof localStorage !== 'undefined') {
            if (raw.length <= MAX_LS_INDEX_CHARS) {
              localStorage.setItem(LS_INDEX_KEY, raw)
            } else {
              localStorage.removeItem(LS_INDEX_KEY)
            }
          }
        } catch {
          // ignore
        }
        return parsed as PaperRecord[]
      }
    } catch {
      // fall through
    }
  }
  try {
    const cached = typeof localStorage !== 'undefined' ? localStorage.getItem(LS_INDEX_KEY) : null
    if (cached) {
      const parsed = JSON.parse(cached)
      if (Array.isArray(parsed)) return parsed as PaperRecord[]
    }
  } catch {
    // ignore
  }
  return []
}

export async function saveLibraryIndex(papers: PaperRecord[]): Promise<void> {
  const json = JSON.stringify(papers, null, 2) + '\n'
  const written = await fsWriteUtf8(INDEX_REL, json)
  try {
    if (typeof localStorage !== 'undefined') {
      if (written && json.length > MAX_LS_INDEX_CHARS) {
        localStorage.removeItem(LS_INDEX_KEY)
      } else if (json.length <= MAX_LS_CACHE_ITEM_CHARS) {
        localStorage.setItem(LS_INDEX_KEY, json)
      }
    }
  } catch {
    // ignore
  }
}

export async function savePaperPdf(paperId: string, bytes: Uint8Array, preEncodedBase64?: string): Promise<string> {
  const relPath = `library/${paperId}/paper.pdf`
  const b64 = preEncodedBase64 ?? uint8ArrayToBase64(bytes)
  const written = await fsWriteBase64(relPath, b64)
  if (!written) {
    await idbPutPdf(paperId, bytes)
  }
  return relPath
}

export async function loadPaperPdf(paper: PaperRecord): Promise<Uint8Array | null> {
  const b64 = await fsReadBase64(paper.pdfRelPath)
  if (b64) {
    try {
      return base64ToUint8Array(b64)
    } catch {
      // fallback
    }
  }
  return idbGetPdf(paper.id)
}

export async function deletePaperAssets(paperId: string): Promise<void> {
  try {
    localStorage.removeItem(LS_TRANS_PREFIX + paperId)
    localStorage.removeItem(LS_OCR_PREFIX + paperId)
    localStorage.removeItem(LS_QA_PREFIX + paperId)
  } catch {
    // ignore
  }
  await idbDeletePdf(paperId)
}

function createEmptyOcrCacheStore(paperId: string): PaperOcrCacheStore {
  return {
    paperId,
    version: CURRENT_OCR_CACHE_VERSION,
    updatedAt: new Date().toISOString(),
    pages: {},
  }
}

function sanitizeOcrCacheStore(
  paperId: string,
  parsed: PaperOcrCacheStore | null | undefined,
): PaperOcrCacheStore {
  if (!parsed || typeof parsed !== 'object' || typeof parsed.pages !== 'object' || parsed.pages === null) {
    return createEmptyOcrCacheStore(paperId)
  }
  const cleanPages: PaperOcrCacheStore['pages'] = {}
  for (const [k, entry] of Object.entries(parsed.pages)) {
    const pNum = Number(k)
    if (!Number.isFinite(pNum) || pNum <= 0 || !entry || typeof entry.text !== 'string' || !entry.text.trim()) {
      continue
    }
    cleanPages[pNum] = {
      page: pNum,
      text: entry.text,
      source: entry.source === 'document' ? 'document' : 'page',
      purpose: typeof entry.purpose === 'string' ? entry.purpose : 'rich_layout_recognition',
      recognizedAt: typeof entry.recognizedAt === 'string' ? entry.recognizedAt : new Date().toISOString(),
      ...(typeof entry.finishReason === 'string' ? { finishReason: entry.finishReason } : {}),
    }
  }
  return {
    paperId: parsed.paperId || paperId,
    version: CURRENT_OCR_CACHE_VERSION,
    ...(parsed.documentScanned ? { documentScanned: true } : {}),
    ...(typeof parsed.documentRecognizedAt === 'string'
      ? { documentRecognizedAt: parsed.documentRecognizedAt }
      : {}),
    updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    pages: cleanPages,
  }
}

export async function loadOcrCache(paperId: string): Promise<PaperOcrCacheStore> {
  const relPath = `library/${paperId}/ocr-cache.json`
  const raw = await fsReadUtf8(relPath)
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as PaperOcrCacheStore
      return sanitizeOcrCacheStore(paperId, parsed)
    } catch {
      // ignore
    }
  }
  try {
    const cached =
      typeof localStorage !== 'undefined' ? localStorage.getItem(LS_OCR_PREFIX + paperId) : null
    if (cached) {
      const parsed = JSON.parse(cached) as PaperOcrCacheStore
      return sanitizeOcrCacheStore(paperId, parsed)
    }
  } catch {
    // ignore
  }
  return createEmptyOcrCacheStore(paperId)
}

export async function saveOcrCache(store: PaperOcrCacheStore): Promise<void> {
  store.version = CURRENT_OCR_CACHE_VERSION
  store.updatedAt = new Date().toISOString()
  const json = JSON.stringify(store, null, 2) + '\n'
  const written = await fsWriteUtf8(`library/${store.paperId}/ocr-cache.json`, json)
  try {
    if (typeof localStorage !== 'undefined') {
      if (written) {
        // Disk FS is authoritative — clear any stale localStorage mirror so 5 MiB quota stays free
        localStorage.removeItem(LS_OCR_PREFIX + store.paperId)
      } else if (json.length <= MAX_LS_CACHE_ITEM_CHARS) {
        localStorage.setItem(LS_OCR_PREFIX + store.paperId, json)
      }
    }
  } catch {
    // ignore quota errors
  }
}

export async function resolvePaperPdfFilePath(paper: Pick<PaperRecord, 'id' | 'pdfRelPath'>): Promise<string | null> {
  const rel =
    typeof paper.pdfRelPath === 'string' && paper.pdfRelPath.trim()
      ? paper.pdfRelPath.trim()
      : `library/${paper.id}/paper.pdf`
  if (rel.startsWith('/')) return rel
  if (customLibraryDir) {
    const sub = rel.startsWith('library/') ? rel.slice('library/'.length) : rel
    return `${customLibraryDir}/${sub}`
  }
  const appDir = await resolveAppDir()
  return appDir ? `${appDir}/${rel}` : rel
}

function createEmptyTranslationStore(paperId: string): PaperTranslationStore {
  return {
    paperId,
    layoutVersion: CURRENT_LAYOUT_VERSION,
    updatedAt: new Date().toISOString(),
    pages: {},
  }
}

function clearLocalTranslationCache(paperId: string): void {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(LS_TRANS_PREFIX + paperId)
    }
  } catch {
    // ignore
  }
}

function validateVersionedStore(
  paperId: string,
  parsed: PaperTranslationStore,
): PaperTranslationStore | null {
  if (!parsed || typeof parsed.pages !== 'object' || parsed.pages === null) return null
  if ((parsed.layoutVersion ?? 0) !== CURRENT_LAYOUT_VERSION) {
    clearLocalTranslationCache(paperId)
    return null
  }
  const filteredPages: Record<number, PageTranslationCache> = {}
  for (const [k, entry] of Object.entries(parsed.pages)) {
    const pNum = Number(k)
    if (
      !Number.isFinite(pNum) ||
      pNum <= 0 ||
      !entry ||
      !entry.blocks ||
      typeof entry.blocks !== 'object'
    ) {
      continue
    }
    if ((entry.layoutVersion ?? parsed.layoutVersion ?? 0) !== CURRENT_LAYOUT_VERSION) continue
    const cleanEntry: PageTranslationCache = { ...entry }
    if (
      cleanEntry.vlmRefinement !== undefined &&
      (cleanEntry.vlmRefinement === null || typeof cleanEntry.vlmRefinement !== 'object')
    ) {
      delete cleanEntry.vlmRefinement
    }
    filteredPages[pNum] = cleanEntry
  }
  return {
    ...parsed,
    paperId: parsed.paperId || paperId,
    layoutVersion: CURRENT_LAYOUT_VERSION,
    pages: filteredPages,
  }
}

export async function loadTranslationStore(paperId: string): Promise<PaperTranslationStore> {
  const relPath = `library/${paperId}/translations.json`
  const raw = await fsReadUtf8(relPath)
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as PaperTranslationStore
      if (parsed && typeof parsed.pages === 'object' && parsed.pages !== null) {
        const valid = validateVersionedStore(paperId, parsed)
        if (!valid) return createEmptyTranslationStore(paperId)
        return valid
      }
    } catch {
      // ignore
    }
  }
  try {
    const cached = typeof localStorage !== 'undefined' ? localStorage.getItem(LS_TRANS_PREFIX + paperId) : null
    if (cached) {
      const parsed = JSON.parse(cached) as PaperTranslationStore
      if (parsed && typeof parsed.pages === 'object' && parsed.pages !== null) {
        const valid = validateVersionedStore(paperId, parsed)
        if (!valid) return createEmptyTranslationStore(paperId)
        return valid
      }
    }
  } catch {
    // ignore
  }
  return createEmptyTranslationStore(paperId)
}

export async function saveTranslationStore(store: PaperTranslationStore): Promise<void> {
  store.layoutVersion = CURRENT_LAYOUT_VERSION
  store.updatedAt = new Date().toISOString()
  for (const entry of Object.values(store.pages)) {
    if (entry && typeof entry === 'object') {
      entry.layoutVersion = CURRENT_LAYOUT_VERSION
    }
  }
  const json = JSON.stringify(store, null, 2) + '\n'
  const written = await fsWriteUtf8(`library/${store.paperId}/translations.json`, json)
  try {
    if (typeof localStorage !== 'undefined') {
      if (written) {
        // Disk FS is authoritative — avoid duplicating large per-paper translation caches in localStorage
        localStorage.removeItem(LS_TRANS_PREFIX + store.paperId)
      } else if (json.length <= MAX_LS_CACHE_ITEM_CHARS) {
        localStorage.setItem(LS_TRANS_PREFIX + store.paperId, json)
      }
    }
  } catch {
    // ignore
  }
}

export async function loadQaHistory(paperId: string): Promise<QaMessage[]> {
  const relPath = `library/${paperId}/qa.json`
  const raw = await fsReadUtf8(relPath)
  if (raw) {
    try {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed as QaMessage[]
    } catch {
      // ignore
    }
  }
  try {
    const cached = localStorage.getItem(LS_QA_PREFIX + paperId)
    if (cached) {
      const parsed = JSON.parse(cached)
      if (Array.isArray(parsed)) return parsed as QaMessage[]
    }
  } catch {
    // ignore
  }
  return []
}

export async function saveQaHistory(paperId: string, messages: QaMessage[]): Promise<void> {
  // Keep last 40 messages; only mirror to localStorage when disk FS is unavailable
  const trimmed = messages.slice(-40)
  const json = JSON.stringify(trimmed, null, 2) + '\n'
  const written = await fsWriteUtf8(`library/${paperId}/qa.json`, json)
  if (typeof localStorage === 'undefined') return
  if (written) {
    try {
      localStorage.removeItem(LS_QA_PREFIX + paperId)
    } catch {
      // ignore
    }
    return
  }
  try {
    if (json.length <= MAX_LS_CACHE_ITEM_CHARS) {
      localStorage.setItem(LS_QA_PREFIX + paperId, json)
      return
    }
  } catch {
    // fall through to lite copy
  }
  try {
    const lite = trimmed.map((m) =>
      m.region ? { ...m, region: { ...m.region, dataUrl: '' } } : m,
    )
    const liteJson = JSON.stringify(lite)
    if (liteJson.length <= MAX_LS_CACHE_ITEM_CHARS) {
      localStorage.setItem(LS_QA_PREFIX + paperId, liteJson)
    }
  } catch {
    // ignore
  }
}

/**
 * Saves a snipped PNG data URL into `<appDir>/library/<paperId>/snips/<snipId>.png`
 * so the DSH Agent can directly inspect the exact formula/figure image on disk!
 */
export async function saveSnipPng(paperId: string, snipId: string, pngDataUrl: string): Promise<string | undefined> {
  const commaIdx = pngDataUrl.indexOf(',')
  if (commaIdx < 0) return undefined
  const base64 = pngDataUrl.slice(commaIdx + 1)
  const relPath = `library/${paperId}/snips/${snipId}.png`
  const saved = await fsWriteBase64(relPath, base64)
  return saved ?? undefined
}

export async function getPaperAbsoluteDir(paperId: string): Promise<string | undefined> {
  if (customLibraryDir) return `${customLibraryDir}/${paperId}`
  const appDir = await resolveAppDir()
  return appDir ? `${appDir}/library/${paperId}` : undefined
}
