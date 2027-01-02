/**
 * Vault-aware Local & Remote Embedded Image Resolver (`src/image-resolver.ts`).
 *
 * Resolves standard Markdown `![alt](src)` and Obsidian `![[attachments/foo.jpeg]]`
 * image sources across:
 *   - Remote `https://` / `http://`, `data:image/*`, `blob:`, and Bridge `/v1/...` URLs
 *   - Vault-relative paths (`attachments/3.jpeg`, `./fig.png`, `subdir/pic.webp`, bare filename)
 *   - External Obsidian vault paths & absolute local filesystem paths (`/Users/...`)
 *
 * Uses bounded LRU `blob:` URL caching + in-flight promise deduplication over
 * `DSHApp.system.readFile({ encoding: 'base64' })` so switching notes or re-renders
 * never re-read disk or leak memory.
 */
import type { KnowledgeVault } from './vault'

const MAX_BLOB_CACHE = 64
const blobUrlCache = new Map<string, string>()
const inFlightReads = new Map<string, Promise<string | null>>()

export function getImageMimeType(pathOrUrl: string): string {
  const clean = String(pathOrUrl || '').split(/[?#]/)[0].toLowerCase()
  if (clean.endsWith('.png')) return 'image/png'
  if (clean.endsWith('.jpg') || clean.endsWith('.jpeg')) return 'image/jpeg'
  if (clean.endsWith('.webp')) return 'image/webp'
  if (clean.endsWith('.gif')) return 'image/gif'
  if (clean.endsWith('.svg')) return 'image/svg+xml'
  if (clean.endsWith('.bmp')) return 'image/bmp'
  if (clean.endsWith('.avif')) return 'image/avif'
  if (clean.endsWith('.ico')) return 'image/x-icon'
  if (clean.endsWith('.tif') || clean.endsWith('.tiff')) return 'image/tiff'
  if (clean.endsWith('.heic')) return 'image/heic'
  return 'application/octet-stream'
}

export function getMediaMimeType(pathOrUrl: string): string {
  const clean = String(pathOrUrl || '').split(/[?#]/)[0].toLowerCase()
  const img = getImageMimeType(clean)
  if (img !== 'application/octet-stream') return img
  if (clean.endsWith('.m4a')) return 'audio/mp4'
  if (clean.endsWith('.mp3')) return 'audio/mpeg'
  if (clean.endsWith('.wav')) return 'audio/wav'
  if (clean.endsWith('.ogg') || clean.endsWith('.opus')) return 'audio/ogg'
  if (clean.endsWith('.aac')) return 'audio/aac'
  if (clean.endsWith('.flac')) return 'audio/flac'
  if (clean.endsWith('.mp4') || clean.endsWith('.m4v')) return 'video/mp4'
  if (clean.endsWith('.mov')) return 'video/quicktime'
  if (clean.endsWith('.webm')) return 'video/webm'
  if (clean.endsWith('.pdf')) return 'application/pdf'
  return 'application/octet-stream'
}

interface BridgeEmbedRuntime {
  httpUrl: string
  appId: string
  token: string
}

let cachedRuntimePromise: Promise<BridgeEmbedRuntime | null> | null = null

function readBridgeRuntimeSync(): BridgeEmbedRuntime | null {
  if (typeof window === 'undefined') return null
  const embed = (window as unknown as {
    __DSH_APP_EMBED__?: { httpUrl?: string; appId?: string; token?: string }
  }).__DSH_APP_EMBED__
  if (embed?.httpUrl && embed.appId && embed.token) {
    return {
      httpUrl: embed.httpUrl.replace(/\/+$/, ''),
      appId: embed.appId,
      token: embed.token,
    }
  }
  try {
    const m = /^\/v1\/apps\/([^/]+)\/t\/([^/]+)\//.exec(window.location.pathname || '')
    if (m && window.location.origin && window.location.origin !== 'null') {
      return {
        httpUrl: window.location.origin.replace(/\/+$/, ''),
        appId: decodeURIComponent(m[1]),
        token: decodeURIComponent(m[2]),
      }
    }
  } catch {
    // ignore
  }
  return null
}

function withTimeout<T>(promise: Promise<T>, ms: number, fallback: T): Promise<T> {
  return new Promise<T>((resolve) => {
    const timer = setTimeout(() => resolve(fallback), ms)
    promise
      .then((val) => {
        clearTimeout(timer)
        resolve(val)
      })
      .catch(() => {
        clearTimeout(timer)
        resolve(fallback)
      })
  })
}

async function resolveBridgeRuntime(): Promise<BridgeEmbedRuntime | null> {
  const sync = readBridgeRuntimeSync()
  if (sync) return sync
  if (cachedRuntimePromise) return cachedRuntimePromise
  cachedRuntimePromise = (async () => {
    try {
      const cfg = window.DSHApp?.getRuntimeConfig
        ? await withTimeout(window.DSHApp.getRuntimeConfig(), 2000, null)
        : null
      if (cfg?.httpUrl && cfg.appId && cfg.appToken) {
        return {
          httpUrl: cfg.httpUrl.replace(/\/+$/, ''),
          appId: cfg.appId,
          token: cfg.appToken,
        }
      }
    } catch {
      // ignore
    }
    return null
  })()
  return cachedRuntimePromise
}

export async function buildBridgeSystemFileUrl(absPath: string): Promise<string | null> {
  const clean = String(absPath || '').trim()
  if (!clean) return null
  const sys = window.DSHApp?.system as
    | (NonNullable<typeof window.DSHApp>['system'] & {
        getFileUrlSync?: (path: string) => string | null
        getFileUrl?: (path: string) => Promise<string | null>
      })
    | undefined
  if (typeof sys?.getFileUrlSync === 'function') {
    try {
      const u = sys.getFileUrlSync(clean)
      if (u && u.trim()) return u.trim()
    } catch {
      // fall through
    }
  }
  const syncRt = readBridgeRuntimeSync()
  if (syncRt) {
    const qs = new URLSearchParams({
      path: clean,
      appId: syncRt.appId,
      token: syncRt.token,
    })
    return `${syncRt.httpUrl}/v1/system/file?${qs.toString()}`
  }
  if (typeof sys?.getFileUrl === 'function') {
    try {
      const u = await withTimeout(sys.getFileUrl(clean), 1500, null)
      if (u && u.trim()) return u.trim()
    } catch {
      // fall through
    }
  }
  const rt = await resolveBridgeRuntime()
  if (!rt) return null
  const qs = new URLSearchParams({
    path: clean,
    appId: rt.appId,
    token: rt.token,
  })
  return `${rt.httpUrl}/v1/system/file?${qs.toString()}`
}

function setBoundedCache(key: string, blobUrl: string): void {
  if (blobUrlCache.has(key)) {
    blobUrlCache.delete(key)
  } else if (blobUrlCache.size >= MAX_BLOB_CACHE) {
    const oldestKey = blobUrlCache.keys().next().value
    if (oldestKey !== undefined) {
      const oldUrl = blobUrlCache.get(oldestKey)
      blobUrlCache.delete(oldestKey)
      if (oldUrl && oldUrl.startsWith('blob:')) {
        try {
          URL.revokeObjectURL(oldUrl)
        } catch {
          // ignore
        }
      }
    }
  }
  blobUrlCache.set(key, blobUrl)
}

function base64ToBlobUrl(base64: string, mime: string): string | null {
  try {
    let bytes: Uint8Array
    if (window.DSHApp?.base64ToBytes) {
      bytes = window.DSHApp.base64ToBytes(base64)
    } else {
      const bin = atob(base64)
      bytes = new Uint8Array(bin.length)
      for (let i = 0; i < bin.length; i += 1) {
        bytes[i] = bin.charCodeAt(i)
      }
    }
    const copy = new Uint8Array(bytes.byteLength)
    copy.set(bytes)
    const blob = new Blob([copy], { type: mime })
    return URL.createObjectURL(blob)
  } catch {
    return null
  }
}

function normalizePosixSegments(input: string): string {
  const isAbs = input.startsWith('/')
  const parts = input.split('/')
  const out: string[] = []
  for (const part of parts) {
    if (!part || part === '.') continue
    if (part === '..') {
      if (out.length > 0 && out[out.length - 1] !== '..') out.pop()
      else if (!isAbs) out.push('..')
    } else {
      out.push(part)
    }
  }
  return (isAbs ? '/' : '') + out.join('/')
}

function decodeSafe(raw: string): string {
  try {
    return decodeURIComponent(raw)
  } catch {
    return raw
  }
}

/**
 * Build ordered absolute candidate paths for a local/vault image reference.
 */
export function buildVaultImageCandidates(
  rawSrc: string,
  vaultRoot: string,
  noteFolder = '',
): string[] {
  const trimmed = String(rawSrc || '').trim().split(/[?#]/)[0]
  if (!trimmed) return []

  const unescaped = decodeSafe(trimmed).replace(/\\/g, '/')
  if (/^file:\/\//i.test(unescaped)) {
    const localPath = unescaped.replace(/^file:\/\//i, '')
    return localPath ? [normalizePosixSegments(localPath)] : []
  }
  if (unescaped.startsWith('/')) {
    return [normalizePosixSegments(unescaped)]
  }

  const root = String(vaultRoot || '').replace(/\/+$/, '')
  const rel = unescaped.replace(/^\.\//, '').replace(/^\/+/, '')
  const folder = String(noteFolder || '').replace(/^\/+|\/+$/g, '')
  const baseName = rel.split('/').pop() || rel

  const candidates: string[] = []
  const pushUnique = (p: string) => {
    const norm = normalizePosixSegments(p)
    if (norm && !candidates.includes(norm)) candidates.push(norm)
  }

  if (folder && root) {
    pushUnique(`${root}/${folder}/${rel}`)
  }
  if (root) {
    pushUnique(`${root}/${rel}`)
    if (!rel.startsWith('attachments/')) {
      pushUnique(`${root}/attachments/${rel}`)
      if (baseName && baseName !== rel) {
        pushUnique(`${root}/attachments/${baseName}`)
      }
    }
  } else {
    if (folder) pushUnique(`${folder}/${rel}`)
    pushUnique(rel)
    if (!rel.startsWith('attachments/')) {
      pushUnique(`attachments/${baseName}`)
    }
  }

  return candidates
}

export interface ResolvedImageResult {
  url: string
  absPath?: string
}

export interface ResolvedMediaResult {
  url: string
  absPath?: string
  mimeType: string
  fileName: string
}

/**
 * Resolve any Vault-local or remote multimedia file (audio / video / PDF / attachment)
 * into a Range-streamable Bridge `/v1/system/file` URL (falling back to bounded blob URL
 * for small files when Bridge HTTP URL isn't available).
 */
export async function resolveVaultMediaSrc(
  rawSrc: string,
  vault: KnowledgeVault,
  noteFolder = '',
): Promise<ResolvedMediaResult | null> {
  const trimmed = String(rawSrc || '').trim()
  if (!trimmed) return null
  const fileName = trimmed.split(/[?#]/)[0].replace(/^.*[\\/]/, '') || trimmed
  const mimeType = getMediaMimeType(trimmed)

  if (/^(?:https?:\/\/|data:|blob:|\/v1\/)/i.test(trimmed)) {
    return { url: trimmed, mimeType, fileName }
  }

  const vaultRoot = vault.getVaultDiskPath()
  const vaultIndexedRel = vault.resolveVaultMediaRelPath?.(trimmed)
  const baseCandidates = buildVaultImageCandidates(trimmed, vaultRoot, noteFolder)
  const candidates =
    vaultIndexedRel && vaultRoot
      ? Array.from(new Set([`${vaultRoot.replace(/\/+$/, '')}/${vaultIndexedRel}`, ...baseCandidates]))
      : baseCandidates
  if (candidates.length === 0) return null

  const sys = window.DSHApp?.system

  // Pick the first candidate that actually exists on disk when not already indexed by vault
  let resolvedAbsPath = candidates[0]
  if (!vaultIndexedRel && candidates.length > 1 && sys?.listDir) {
    const dirCache = new Map<string, Set<string>>()
    for (const cand of candidates) {
      const slash = cand.lastIndexOf('/')
      if (slash <= 0) continue
      const dir = cand.slice(0, slash)
      const base = cand.slice(slash + 1).toLowerCase()
      let names = dirCache.get(dir)
      if (!names) {
        names = new Set<string>()
        try {
          const listed = await withTimeout(
            sys.listDir({ path: dir, recursive: false, includeHidden: false }),
            1500,
            null,
          )
          for (const e of listed?.entries || []) {
            if (!e.isDirectory && e.name) names.add(e.name.toLowerCase())
          }
        } catch {
          // dir doesn't exist
        }
        dirCache.set(dir, names)
      }
      if (names.has(base)) {
        resolvedAbsPath = cand
        break
      }
    }
  }

  // 1. Prefer Range-capable Bridge `/v1/system/file` URL (streams audio/video/PDF natively!)
  const bridgeUrl = await buildBridgeSystemFileUrl(resolvedAbsPath)
  if (bridgeUrl) {
    return { url: bridgeUrl, absPath: resolvedAbsPath, mimeType, fileName }
  }

  // 2. Fallback: read small media via base64 -> blob URL
  if (sys?.readFile) {
    for (const absPath of candidates) {
      const cached = blobUrlCache.get(absPath)
      if (cached) {
        return { url: cached, absPath, mimeType, fileName }
      }
      try {
        const res = await sys.readFile({
          path: absPath,
          encoding: 'base64',
          maxBytes: 24 * 1024 * 1024,
        })
        if (res?.ok && typeof res.content === 'string' && res.content.length > 0) {
          const blobUrl = base64ToBlobUrl(res.content, mimeType)
          if (blobUrl) {
            setBoundedCache(absPath, blobUrl)
            return { url: blobUrl, absPath, mimeType, fileName }
          }
        }
      } catch {
        // try next
      }
    }
  }

  return null
}

/**
 * Resolve any Markdown/Obsidian image source to a browser-renderable URL (`https://`,
 * `data:`, `blob:`, or `/v1/...`). Returns `null` if the local file cannot be read.
 */
export async function resolveVaultImageSrc(
  rawSrc: string,
  vault: KnowledgeVault,
  noteFolder = '',
): Promise<ResolvedImageResult | null> {
  const trimmed = String(rawSrc || '').trim()
  if (!trimmed) return null

  if (/^(?:https?:\/\/|data:image\/|blob:|\/v1\/)/i.test(trimmed)) {
    return { url: trimmed }
  }

  const vaultRoot = vault.getVaultDiskPath()
  const vaultIndexedRel = vault.resolveVaultMediaRelPath?.(trimmed)
  const baseCandidates = buildVaultImageCandidates(trimmed, vaultRoot, noteFolder)
  const candidates =
    vaultIndexedRel && vaultRoot
      ? Array.from(new Set([`${vaultRoot.replace(/\/+$/, '')}/${vaultIndexedRel}`, ...baseCandidates]))
      : baseCandidates
  if (candidates.length === 0) return null

  // Fast cache check across candidates
  for (const absPath of candidates) {
    const cached = blobUrlCache.get(absPath)
    if (cached) {
      return { url: cached, absPath }
    }
  }

  const sys = window.DSHApp?.system
  if (!sys?.readFile) return null

  const cacheKey = `${vaultRoot}::${noteFolder}::${trimmed}`
  const existingFlight = inFlightReads.get(cacheKey)
  if (existingFlight) {
    const url = await existingFlight
    return url ? { url, absPath: candidates[0] } : null
  }

  const readPromise = (async (): Promise<string | null> => {
    for (const absPath of candidates) {
      try {
        const res = await sys.readFile({
          path: absPath,
          encoding: 'base64',
          maxBytes: 20 * 1024 * 1024,
        })
        if (res?.ok && typeof res.content === 'string' && res.content.length > 0) {
          const mime = getImageMimeType(absPath)
          const blobUrl = base64ToBlobUrl(res.content, mime)
          if (blobUrl) {
            setBoundedCache(absPath, blobUrl)
            return blobUrl
          }
        }
      } catch {
        // try next candidate path
      }
    }
    return null
  })()

  inFlightReads.set(cacheKey, readPromise)
  try {
    const url = await readPromise
    if (!url) return null
    const matchedPath = candidates.find((c) => blobUrlCache.get(c) === url) ?? candidates[0]
    return { url, absPath: matchedPath }
  } finally {
    inFlightReads.delete(cacheKey)
  }
}

/**
 * Resolver adapter for `dsh-app-center-ui` (`MarkdownRich` / `AgentOutputView` / `CompactChatDock`).
 * Maps vault-relative image paths (`attachments/foo.png`, bare `foo.png`, `./fig.jpg`, external
 * Obsidian vaults) to absolute local paths (auto-converted by `MarkdownRich` to Bridge `/v1/system/file`)
 * or cached `blob:` URLs as fallback.
 */
export function resolveVaultMarkdownImageUrl(
  rawSrc: string,
  vault: KnowledgeVault,
  noteFolder = '',
): string | null | undefined | Promise<string | null | undefined> {
  const trimmed = String(rawSrc || '').trim()
  if (!trimmed) return undefined
  if (/^(?:https?:\/\/|data:image\/|blob:|\/v1\/)/i.test(trimmed)) {
    return trimmed
  }
  const vaultRoot = vault.getVaultDiskPath()
  const candidates = buildVaultImageCandidates(trimmed, vaultRoot, noteFolder)
  if (candidates.length === 0) return undefined
  // Direct absolute path or explicit vault-root `attachments/...` path with no ambiguity
  if (candidates.length === 1) {
    return candidates[0]
  }
  // If already resolved & cached, return its exact absolute path (or blob URL) immediately
  for (const absPath of candidates) {
    if (blobUrlCache.has(absPath)) {
      return absPath
    }
  }
  // Multiple candidates (e.g. bare filename or note-folder-relative): probe via resolver
  return resolveVaultImageSrc(trimmed, vault, noteFolder).then((res) => {
    if (!res) return candidates[0]
    return res.absPath || res.url
  })
}
