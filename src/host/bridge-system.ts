/**
 * Helpers for Bridge Embedded UI Hosting, Native System Endpoints (`/v1/system/*`),
 * and SSRF-protected Network Proxy (`/v1/net/fetch`).
 */
import { execFile } from 'node:child_process'
import { lookup } from 'node:dns/promises'
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  realpathSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { createRequire } from 'node:module'
import { isIP } from 'node:net'
import { homedir } from 'node:os'
import { basename, dirname, extname, isAbsolute, join, relative, resolve, sep } from 'node:path'
import { promisify } from 'node:util'

const execFileAsync = promisify(execFile)

export const MAX_SYSTEM_FILE_BYTES = 50 * 1024 * 1024 // 50 MiB (in-memory reads/writes)
export const MAX_SYSTEM_MEDIA_FILE_BYTES = 512 * 1024 * 1024 // 512 MiB (streamed audio/video/PDF/images)
export const MAX_NET_FETCH_BYTES = 50 * 1024 * 1024 // 50 MiB

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.cjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.bmp': 'image/bmp',
  '.avif': 'image/avif',
  '.tif': 'image/tiff',
  '.tiff': 'image/tiff',
  '.heic': 'image/heic',
  '.heif': 'image/heif',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.wasm': 'application/wasm',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.srt': 'text/plain; charset=utf-8',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg',
  '.m4a': 'audio/mp4',
  '.aac': 'audio/aac',
  '.flac': 'audio/flac',
  '.ogg': 'audio/ogg',
  '.opus': 'audio/opus',
  '.caf': 'audio/x-caf',
  '.aiff': 'audio/aiff',
  '.aif': 'audio/aiff',
  '.mp4': 'video/mp4',
  '.mov': 'video/quicktime',
  '.m4v': 'video/mp4',
  '.webm': 'video/webm',
  '.mkv': 'video/x-matroska',
  '.map': 'application/json; charset=utf-8',
}

export function getMimeType(filePath: string): string {
  return MIME_TYPES[extname(filePath).toLowerCase()] ?? 'application/octet-stream'
}

export function resolveJailedFile(rootDir: string, relUrlPath: string): string | null {
  const realRoot = existsSync(rootDir) ? realpathSync(rootDir) : resolve(rootDir)
  let decoded = ''
  try {
    decoded = decodeURIComponent(relUrlPath)
  } catch {
    return null
  }
  const cleanRel = decoded.replace(/^\/+/, '')
  if (!cleanRel || cleanRel.includes('\0') || cleanRel.split('/').includes('..')) {
    return null
  }
  const candidate = resolve(realRoot, cleanRel)
  if (candidate !== realRoot && !candidate.startsWith(realRoot + sep)) {
    return null
  }
  if (!existsSync(candidate)) return null
  const realCandidate = realpathSync(candidate)
  if (realCandidate !== realRoot && !realCandidate.startsWith(realRoot + sep)) {
    return null
  }
  const st = statSync(realCandidate)
  if (!st.isFile()) return null
  return realCandidate
}

const GENUI_ASSET_FILENAME_RE = /^[A-Za-z0-9][A-Za-z0-9._-]*\.js$/

export function resolveGenuiAssetFile(pluginRoot: string, filename: string): string | null {
  if (!GENUI_ASSET_FILENAME_RE.test(filename)) return null
  let pkgJsonPath: string | null = null
  try {
    const req = createRequire(join(resolve(pluginRoot), 'package.json'))
    pkgJsonPath = req.resolve('@changfenhuang/dsh-genui/package.json')
  } catch {
    const direct = join(resolve(pluginRoot), 'node_modules', '@changfenhuang', 'dsh-genui', 'package.json')
    if (existsSync(direct)) pkgJsonPath = direct
  }
  if (!pkgJsonPath) return null
  const assetsDir = join(dirname(pkgJsonPath), 'lib', 'assets')
  return resolveJailedFile(assetsDir, filename)
}

export function injectEmbedBootstrapScript(
  html: string,
  embedConfig: {
    appId: string
    token: string
    httpUrl: string
    wsUrl: string
    appDir: string
    embedded: true
  },
): string {
  const serialized = JSON.stringify(embedConfig).replace(/</g, '\\u003c')
  const tag = `<script>window.__DSH_APP_EMBED__=${serialized};</script>`
  if (/<\/head>/i.test(html)) {
    return html.replace(/<\/head>/i, `  ${tag}\n</head>`)
  }
  if (/<head\b[^>]*>/i.test(html)) {
    return html.replace(/<head\b[^>]*>/i, (m) => `${m}\n  ${tag}`)
  }
  return `${tag}\n${html}`
}

/* ---------------- Safe Path Resolution for `/v1/system/*` ---------------- */

const BLOCKED_PATH_PREFIXES = () => {
  const home = homedir()
  return [
    join(home, '.ssh'),
    join(home, '.gnupg'),
    join(home, '.aws'),
    join(home, '.kube'),
    join(home, '.netrc'),
    join(home, '.dsh', 'app-center', 'tokens.json'),
    join(home, '.dsh', 'app-center', 'runtime.json'),
    '/etc/shadow',
    '/etc/sudoers',
    '/private/etc/shadow',
    '/private/etc/sudoers',
  ].map((p) => resolve(p))
}

function isBlockedSensitivePath(targetPath: string): boolean {
  const abs = resolve(targetPath)
  let real = abs
  try {
    if (existsSync(abs)) {
      real = realpathSync(abs)
    } else {
      const parent = dirname(abs)
      if (existsSync(parent)) {
        real = join(realpathSync(parent), basename(abs))
      }
    }
  } catch {
    real = abs
  }
  for (const blocked of BLOCKED_PATH_PREFIXES()) {
    if (
      abs === blocked ||
      abs.startsWith(blocked + sep) ||
      real === blocked ||
      real.startsWith(blocked + sep)
    ) {
      return true
    }
  }
  return false
}

export const SAFE_SERVABLE_IMAGE_EXTS = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.gif',
  '.svg',
  '.ico',
  '.bmp',
  '.avif',
  '.tif',
  '.tiff',
  '.heic',
  '.heif',
])

export const SAFE_SERVABLE_AUDIO_EXTS = new Set([
  '.m4a',
  '.mp3',
  '.wav',
  '.ogg',
  '.aac',
  '.flac',
  '.webm',
  '.opus',
  '.caf',
  '.aiff',
  '.aif',
])

export const SAFE_SERVABLE_VIDEO_EXTS = new Set([
  '.mp4',
  '.mov',
  '.webm',
  '.m4v',
])

export const SAFE_SERVABLE_DOCUMENT_EXTS = new Set([
  '.pdf',
])

export const SAFE_SERVABLE_MEDIA_EXTS = new Set([
  ...SAFE_SERVABLE_IMAGE_EXTS,
  ...SAFE_SERVABLE_AUDIO_EXTS,
  ...SAFE_SERVABLE_VIDEO_EXTS,
  ...SAFE_SERVABLE_DOCUMENT_EXTS,
])

export type ByteRangeParseResult =
  | { kind: 'none' }
  | { kind: 'partial'; start: number; end: number }
  | { kind: 'unsatisfied' }

/**
 * Parses a single HTTP `Range: bytes=<start>-<end>` header per RFC 7233.
 */
export function parseByteRange(
  rangeHeader: string | undefined,
  totalSize: number,
): ByteRangeParseResult {
  if (!rangeHeader || typeof rangeHeader !== 'string') return { kind: 'none' }
  const trimmed = rangeHeader.trim()
  if (!trimmed) return { kind: 'none' }
  if (!trimmed.toLowerCase().startsWith('bytes=')) return { kind: 'unsatisfied' }
  if (!Number.isFinite(totalSize) || totalSize <= 0) return { kind: 'unsatisfied' }

  // Support first byte-range-spec (browsers/media elements always send single ranges for scrubbing)
  const spec = trimmed.slice(6).split(',')[0]?.trim() ?? ''
  const dashIdx = spec.indexOf('-')
  if (dashIdx < 0) return { kind: 'unsatisfied' }

  const startRaw = spec.slice(0, dashIdx).trim()
  const endRaw = spec.slice(dashIdx + 1).trim()

  if (!startRaw && !endRaw) return { kind: 'unsatisfied' }

  let start: number
  let end: number

  if (!startRaw) {
    // Suffix range: `bytes=-500`
    if (!/^\d+$/.test(endRaw)) return { kind: 'unsatisfied' }
    const suffixLen = Number.parseInt(endRaw, 10)
    if (!Number.isFinite(suffixLen) || suffixLen <= 0) return { kind: 'unsatisfied' }
    start = Math.max(0, totalSize - suffixLen)
    end = totalSize - 1
  } else {
    if (!/^\d+$/.test(startRaw)) return { kind: 'unsatisfied' }
    start = Number.parseInt(startRaw, 10)
    if (!Number.isFinite(start) || start < 0 || start >= totalSize) {
      return { kind: 'unsatisfied' }
    }
    if (!endRaw) {
      end = totalSize - 1
    } else {
      if (!/^\d+$/.test(endRaw)) return { kind: 'unsatisfied' }
      end = Math.min(totalSize - 1, Number.parseInt(endRaw, 10))
      if (!Number.isFinite(end) || end < start) return { kind: 'unsatisfied' }
    }
  }

  return { kind: 'partial', start, end }
}

export class SystemFileResolveError extends Error {
  readonly status: number
  readonly code: string

  constructor(status: number, code: string, message: string) {
    super(message)
    this.name = 'SystemFileResolveError'
    this.status = status
    this.code = code
  }
}

function normalizeImageInputPath(rawInput: string): string {
  let raw = String(rawInput ?? '').trim()
  if (!raw) return ''
  if (/^file:\/\//i.test(raw)) {
    try {
      const parsed = new URL(raw)
      raw = decodeURIComponent(parsed.pathname)
    } catch {
      raw = raw.replace(/^file:\/\//i, '')
      try {
        raw = decodeURIComponent(raw)
      } catch {
        // keep raw
      }
    }
  }
  return raw.trim()
}

/**
 * Safely resolves a multimedia file path (images, audio, video, PDF) for `GET/HEAD /v1/system/file`.
 * Supports app-relative paths (checking `<appDir>/<rel>`, `<appDir>/data/<rel>`,
 * and `<appDir>/ui/<rel>`), `~/...`, absolute paths, and `file:///...` URIs.
 * Enforces `isBlockedSensitivePath`, regular file check, multimedia extension whitelist,
 * and `MAX_SYSTEM_MEDIA_FILE_BYTES`.
 */
export function resolveAppMediaFile(
  appDir: string,
  inputPath: string,
  allowedExts: ReadonlySet<string> = SAFE_SERVABLE_MEDIA_EXTS,
): { path: string; mimeType: string; size: number; ext: string } {
  const normalized = normalizeImageInputPath(inputPath)
  if (!normalized || normalized.includes('\0')) {
    throw new SystemFileResolveError(400, 'INVALID_PATH', 'A valid file path is required.')
  }

  const stripQueryHash = (p: string): string => p.replace(/[?#][\s\S]*$/, '')
  const variants = normalized === stripQueryHash(normalized)
    ? [normalized]
    : [normalized, stripQueryHash(normalized)]

  let resolvedExisting: string | null = null
  for (const variant of variants) {
    if (!variant) continue
    const isRel = !isAbsolute(variant) && !variant.startsWith('~/')
    const candidates = isRel
      ? [variant, join('data', variant), join('ui', variant)]
      : [variant]

    for (const candidate of candidates) {
      let abs: string
      try {
        abs = resolveAppSystemPath(appDir, candidate)
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err)
        throw new SystemFileResolveError(403, 'ACCESS_DENIED', msg)
      }
      if (!existsSync(abs)) continue
      const real = realpathSync(abs)
      if (isBlockedSensitivePath(real)) {
        throw new SystemFileResolveError(
          403,
          'ACCESS_DENIED',
          `Access denied to protected system path: ${real}`,
        )
      }
      const st = statSync(real)
      if (st.isFile()) {
        resolvedExisting = real
        break
      }
    }
    if (resolvedExisting) break
  }

  if (!resolvedExisting) {
    throw new SystemFileResolveError(404, 'NOT_FOUND', `Media file not found: ${normalized}`)
  }

  const ext = extname(resolvedExisting).toLowerCase()
  if (!allowedExts.has(ext)) {
    throw new SystemFileResolveError(
      415,
      'UNSUPPORTED_MEDIA_TYPE',
      `Unsupported file extension for /v1/system/file: ${ext || '(none)'}`,
    )
  }

  const st = statSync(resolvedExisting)
  if (st.size > MAX_SYSTEM_MEDIA_FILE_BYTES) {
    throw new SystemFileResolveError(
      413,
      'FILE_TOO_LARGE',
      `Media file size (${st.size} bytes) exceeds limit (${MAX_SYSTEM_MEDIA_FILE_BYTES} bytes).`,
    )
  }

  return {
    path: resolvedExisting,
    mimeType: getMimeType(resolvedExisting),
    size: st.size,
    ext,
  }
}

/**
 * Backwards-compatible helper resolving an image file path for `GET /v1/system/file`.
 */
export function resolveAppImageFile(
  appDir: string,
  inputPath: string,
): { path: string; mimeType: string; size: number } {
  const { path, mimeType, size } = resolveAppMediaFile(appDir, inputPath, SAFE_SERVABLE_IMAGE_EXTS)
  return { path, mimeType, size }
}

export function resolveAppSystemPath(
  appDir: string,
  inputPath: string | undefined,
  opts?: { allowDefaultToAppDir?: boolean },
): string {
  const raw = typeof inputPath === 'string' ? inputPath.trim() : ''
  if (!raw) {
    if (opts?.allowDefaultToAppDir) return resolve(appDir)
    throw new Error('path is required.')
  }
  if (raw.includes('\0')) {
    throw new Error('Invalid path.')
  }
  const expanded = raw.startsWith('~/') ? join(homedir(), raw.slice(2)) : raw
  const resolvedPath = isAbsolute(expanded) ? resolve(expanded) : resolve(appDir, expanded)
  if (isBlockedSensitivePath(resolvedPath)) {
    throw new Error(`Access denied to protected system path: ${resolvedPath}`)
  }
  return resolvedPath
}

function escapeAppleScriptString(str: string): string {
  return String(str).replace(/\\/g, '\\\\').replace(/"/g, '\\"')
}

export async function systemPickFile(opts: {
  title?: string
  multiple?: boolean
  directories?: boolean
  canChooseDirectories?: boolean
  files?: boolean
  allowedExtensions?: string[]
  extensions?: string[]
  defaultDir?: string
}): Promise<{ canceled: boolean; paths: string[] }> {
  if (process.platform !== 'darwin') {
    throw new Error('File picker is only supported on macOS.')
  }
  const chooseDir = Boolean(opts.directories || opts.canChooseDirectories) && opts.files !== true
  const promptText = escapeAppleScriptString(opts.title || (chooseDir ? '选择文件夹' : '选择文件'))
  const multiple = opts.multiple === true
  const exts = (opts.allowedExtensions ?? opts.extensions ?? [])
    .map((e) => String(e).replace(/^\./, '').trim())
    .filter((e) => /^[a-zA-Z0-9._-]+$/.test(e))

  const clauses: string[] = [`with prompt "${promptText}"`]
  if (multiple) clauses.push('with multiple selections allowed')
  if (!chooseDir && exts.length > 0) {
    clauses.push(`of type {${exts.map((e) => `"${e}"`).join(', ')}}`)
  }
  if (opts.defaultDir && existsSync(opts.defaultDir)) {
    clauses.push(`default location (POSIX file "${escapeAppleScriptString(resolve(opts.defaultDir))}")`)
  }

  const cmd = chooseDir ? `choose folder ${clauses.join(' ')}` : `choose file ${clauses.join(' ')}`
  const script = multiple
    ? `try
set picked to ${cmd}
set outText to ""
repeat with f in picked
  set outText to outText & (POSIX path of f) & linefeed
end repeat
return outText
on error number -128
return "__CANCELED__"
end try`
    : `try
set picked to ${cmd}
return POSIX path of picked
on error number -128
return "__CANCELED__"
end try`

  const { stdout } = await execFileAsync('/usr/bin/osascript', ['-e', script], {
    encoding: 'utf8',
    timeout: 120_000,
  })
  const raw = stdout.trim()
  if (!raw || raw === '__CANCELED__') {
    return { canceled: true, paths: [] }
  }
  const paths = raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((p) => (p.length > 1 ? p.replace(/\/+$/, '') : p))
  return { canceled: paths.length === 0, paths }
}

export async function systemSaveFile(opts: {
  title?: string
  defaultName?: string
  defaultDir?: string
}): Promise<{ canceled: boolean; path: string }> {
  if (process.platform !== 'darwin') {
    throw new Error('Save dialog is only supported on macOS.')
  }
  const clauses: string[] = [`with prompt "${escapeAppleScriptString(opts.title || '保存文件')}"`]
  if (opts.defaultName && opts.defaultName.trim()) {
    clauses.push(`default name "${escapeAppleScriptString(opts.defaultName.trim())}"`)
  }
  if (opts.defaultDir && existsSync(opts.defaultDir)) {
    clauses.push(`default location (POSIX file "${escapeAppleScriptString(resolve(opts.defaultDir))}")`)
  }
  const script = `try
set p to choose file name ${clauses.join(' ')}
return POSIX path of p
on error number -128
return "__CANCELED__"
end try`

  const { stdout } = await execFileAsync('/usr/bin/osascript', ['-e', script], {
    encoding: 'utf8',
    timeout: 120_000,
  })
  const raw = stdout.trim()
  if (!raw || raw === '__CANCELED__') {
    return { canceled: true, path: '' }
  }
  return { canceled: false, path: raw }
}

export function systemReadFile(
  appDir: string,
  opts: { path: string; encoding?: 'utf8' | 'base64'; maxBytes?: number },
): { ok: true; path: string; name: string; size: number; encoding: 'utf8' | 'base64'; content: string } {
  const filePath = resolveAppSystemPath(appDir, opts.path)
  if (!existsSync(filePath)) {
    throw new Error(`File not found: ${filePath}`)
  }
  const st = statSync(filePath)
  if (!st.isFile()) {
    throw new Error(`Not a regular file: ${filePath}`)
  }
  const limit =
    typeof opts.maxBytes === 'number' && opts.maxBytes > 0
      ? Math.min(opts.maxBytes, MAX_SYSTEM_FILE_BYTES)
      : MAX_SYSTEM_FILE_BYTES
  if (st.size > limit) {
    throw new Error(`File size (${st.size} bytes) exceeds limit (${limit} bytes).`)
  }
  const encoding: 'utf8' | 'base64' = opts.encoding === 'base64' ? 'base64' : 'utf8'
  const buf = readFileSync(filePath)
  return {
    ok: true,
    path: filePath,
    name: basename(filePath),
    size: buf.length,
    encoding,
    content: encoding === 'base64' ? buf.toString('base64') : buf.toString('utf8'),
  }
}

export function systemWriteFile(
  appDir: string,
  opts: { path: string; content: string; encoding?: 'utf8' | 'base64' },
): { ok: true; path: string; bytes: number } {
  const filePath = resolveAppSystemPath(appDir, opts.path)
  const encoding: 'utf8' | 'base64' = opts.encoding === 'base64' ? 'base64' : 'utf8'
  const content = typeof opts.content === 'string' ? opts.content : ''
  const buf = encoding === 'base64' ? Buffer.from(content, 'base64') : Buffer.from(content, 'utf8')
  if (buf.length > MAX_SYSTEM_FILE_BYTES) {
    throw new Error(`Write size (${buf.length} bytes) exceeds 50 MiB limit.`)
  }
  mkdirSync(dirname(filePath), { recursive: true })
  writeFileSync(filePath, buf)
  return {
    ok: true,
    path: filePath,
    bytes: buf.length,
  }
}

function assertNotProtectedRootTarget(appDir: string, targetPath: string, verb: string): void {
  const absTarget = resolve(targetPath)
  const realTarget = existsSync(absTarget) ? realpathSync(absTarget) : absTarget
  const protectedDirs = [
    '/',
    resolve(homedir()),
    resolve(appDir),
  ].map((p) => (existsSync(p) ? realpathSync(p) : resolve(p)))

  for (const prot of protectedDirs) {
    // Refuse deleting/renaming the protected root itself OR any ancestor of it
    if (
      realTarget === prot ||
      prot.startsWith(realTarget + sep) ||
      absTarget === prot ||
      prot.startsWith(absTarget + sep)
    ) {
      throw new Error(`Refusing to ${verb} protected root or ancestor directory: ${absTarget}`)
    }
  }
}

export function systemDeleteFile(
  appDir: string,
  opts: { path: string; recursive?: boolean },
): { ok: true; path: string; deleted: true } {
  const filePath = resolveAppSystemPath(appDir, opts.path)
  assertNotProtectedRootTarget(appDir, filePath, 'delete')
  if (!existsSync(filePath)) {
    throw new Error(`Path not found: ${filePath}`)
  }
  const st = statSync(filePath)
  if (st.isDirectory() && opts.recursive !== true) {
    throw new Error(`Refusing to delete directory without recursive: true (${filePath})`)
  }
  rmSync(filePath, { recursive: opts.recursive === true, force: false })
  return { ok: true, path: filePath, deleted: true }
}

export function systemRenameFile(
  appDir: string,
  opts: { from: string; to: string; overwrite?: boolean },
): { ok: true; from: string; to: string } {
  const fromPath = resolveAppSystemPath(appDir, opts.from)
  const toPath = resolveAppSystemPath(appDir, opts.to)
  assertNotProtectedRootTarget(appDir, fromPath, 'rename')
  assertNotProtectedRootTarget(appDir, toPath, 'overwrite')
  if (!existsSync(fromPath)) {
    throw new Error(`Source path not found: ${fromPath}`)
  }
  if (fromPath !== toPath && existsSync(toPath) && opts.overwrite !== true) {
    throw new Error(`Destination already exists: ${toPath}`)
  }
  mkdirSync(dirname(toPath), { recursive: true })
  renameSync(fromPath, toPath)
  return { ok: true, from: fromPath, to: toPath }
}

export function systemMkdir(
  appDir: string,
  opts: { path: string; recursive?: boolean },
): { ok: true; path: string } {
  const targetDir = resolveAppSystemPath(appDir, opts.path)
  mkdirSync(targetDir, { recursive: opts.recursive !== false })
  return { ok: true, path: targetDir }
}

export function systemListDir(
  appDir: string,
  opts: { path?: string; recursive?: boolean; maxDepth?: number; includeHidden?: boolean },
): {
  ok: true
  path: string
  entries: Array<{
    name: string
    path: string
    relativePath: string
    isDirectory: boolean
    size: number
    mtimeMs: number
  }>
} {
  const targetDir = resolveAppSystemPath(appDir, opts.path, { allowDefaultToAppDir: true })
  if (!existsSync(targetDir)) {
    return { ok: true, path: targetDir, entries: [] }
  }
  const st = statSync(targetDir)
  if (!st.isDirectory()) {
    throw new Error(`Not a directory: ${targetDir}`)
  }
  const recursive = opts.recursive === true
  const includeHidden = opts.includeHidden === true
  const maxDepth =
    typeof opts.maxDepth === 'number' && opts.maxDepth >= 0 ? Math.min(opts.maxDepth, 8) : 4
  const entries: Array<{
    name: string
    path: string
    relativePath: string
    isDirectory: boolean
    size: number
    mtimeMs: number
  }> = []

  const walk = (dir: string, depth: number) => {
    if (entries.length >= 2000) return
    for (const dirent of readdirSync(dir, { withFileTypes: true })) {
      if (entries.length >= 2000) return
      if (dirent.name === '.DS_Store' || dirent.name === 'node_modules' || dirent.name === '.git') {
        continue
      }
      if (!includeHidden && dirent.name.startsWith('.')) {
        continue
      }
      const full = join(dir, dirent.name)
      let childStat
      try {
        childStat = statSync(full)
      } catch {
        continue
      }
      const isDirectory = childStat.isDirectory()
      entries.push({
        name: dirent.name,
        path: full,
        relativePath: relative(targetDir, full),
        isDirectory,
        size: isDirectory ? 0 : childStat.size,
        mtimeMs: childStat.mtimeMs,
      })
      if (recursive && isDirectory && depth < maxDepth) {
        walk(full, depth + 1)
      }
    }
  }

  walk(targetDir, 0)
  entries.sort((a, b) => {
    if (a.isDirectory !== b.isDirectory) return a.isDirectory ? -1 : 1
    return a.relativePath.localeCompare(b.relativePath)
  })
  return { ok: true, path: targetDir, entries }
}

export async function systemRevealInFinder(
  appDir: string,
  targetPath: string,
): Promise<{ ok: true; path: string }> {
  const resolved = resolveAppSystemPath(appDir, targetPath)
  if (!existsSync(resolved)) {
    throw new Error(`Path not found: ${resolved}`)
  }
  if (process.platform === 'darwin') {
    await execFileAsync('/usr/bin/open', ['-R', resolved])
  }
  return { ok: true, path: resolved }
}

export async function systemOpenExternal(
  appDir: string,
  target: string,
): Promise<{ ok: true }> {
  const raw = String(target || '').trim()
  if (!raw) throw new Error('url or path is required.')

  if (/^(https?:|mailto:)/i.test(raw)) {
    if (process.platform === 'darwin') {
      await execFileAsync('/usr/bin/open', [raw])
    }
    return { ok: true }
  }
  if (/^[a-z][a-z0-9+.-]*:/i.test(raw)) {
    throw new Error(`Unsupported URL scheme: ${raw.split(':')[0]}`)
  }
  const resolved = resolveAppSystemPath(appDir, raw)
  if (!existsSync(resolved)) {
    throw new Error(`File not found: ${resolved}`)
  }
  if (process.platform === 'darwin') {
    await execFileAsync('/usr/bin/open', [resolved])
  }
  return { ok: true }
}

/* ---------------- SSRF-Protected Network Fetch Proxy ---------------- */

export function isPrivateOrReservedIp(ip: string): boolean {
  const normalized = ip.trim().toLowerCase()
  const ver = isIP(normalized)
  if (ver === 4) {
    const parts = normalized.split('.').map(Number)
    if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
      return true
    }
    const [a, b] = parts
    if (a === 0 || a === 10 || a === 127) return true
    if (a === 169 && b === 254) return true // link-local / cloud metadata
    if (a === 172 && b >= 16 && b <= 31) return true
    if (a === 192 && b === 168) return true
    if (a === 100 && b >= 64 && b <= 127) return true // CGNAT
    if (a >= 224) return true // multicast & reserved
    return false
  }
  if (ver === 6) {
    if (normalized === '::' || normalized === '::1') return true
    if (normalized.startsWith('::ffff:')) {
      const mapped = normalized.slice(7)
      if (isIP(mapped) === 4) return isPrivateOrReservedIp(mapped)
    }
    if (/^(fc|fd)/i.test(normalized)) return true // ULA fc00::/7
    if (/^fe[89ab]/i.test(normalized)) return true // link-local fe80::/10
    if (/^ff/i.test(normalized)) return true // multicast
    return false
  }
  return true
}

export async function assertSafePublicUrl(rawUrl: string): Promise<URL> {
  let parsed: URL
  try {
    parsed = new URL(rawUrl)
  } catch {
    throw new Error(`Invalid URL: "${rawUrl}"`)
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error(`Unsupported protocol "${parsed.protocol}". Only http and https are allowed.`)
  }
  const hostname = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, '')
  if (
    !hostname ||
    hostname === 'localhost' ||
    hostname.endsWith('.localhost') ||
    hostname.endsWith('.local') ||
    hostname.endsWith('.internal')
  ) {
    throw new Error(`Blocked private/local hostname: "${hostname}"`)
  }
  if (isIP(hostname) !== 0) {
    if (isPrivateOrReservedIp(hostname)) {
      throw new Error(`Blocked private/reserved IP address: "${hostname}"`)
    }
    return parsed
  }
  const records = await lookup(hostname, { all: true, verbatim: true })
  if (!records.length) {
    throw new Error(`DNS resolution failed for "${hostname}"`)
  }
  for (const rec of records) {
    if (isPrivateOrReservedIp(rec.address)) {
      throw new Error(`Blocked URL resolving to private/reserved IP (${rec.address})`)
    }
  }
  return parsed
}

export async function netFetchProxy(
  opts: {
    url: string
    method?: string
    headers?: Record<string, string>
    body?: string
    responseType?: 'text' | 'base64'
    timeoutMs?: number
  },
  parentSignal?: AbortSignal,
): Promise<{
  ok: boolean
  status: number
  statusText: string
  url: string
  contentType: string
  headers: Record<string, string>
  body: string
  byteLength: number
}> {
  const method = String(opts.method || 'GET').toUpperCase()
  if (!['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) {
    throw new Error(`Unsupported HTTP method: "${method}"`)
  }

  const timeoutMs =
    typeof opts.timeoutMs === 'number' && Number.isFinite(opts.timeoutMs) && opts.timeoutMs > 0
      ? Math.min(opts.timeoutMs, 60_000)
      : 30_000

  const reqHeaders: Record<string, string> = {
    'User-Agent': 'DSH-App-Center/0.5 (macOS)',
  }
  if (opts.headers && typeof opts.headers === 'object') {
    for (const [k, v] of Object.entries(opts.headers)) {
      const lk = k.toLowerCase()
      if (lk === 'host' || lk === 'connection' || lk === 'content-length') continue
      if (typeof v === 'string') reqHeaders[k] = v
    }
  }

  const ac = new AbortController()
  const timer = setTimeout(() => ac.abort(), timeoutMs)
  const onParentAbort = () => ac.abort()
  parentSignal?.addEventListener('abort', onParentAbort, { once: true })

  try {
    let currentUrl = opts.url
    let resp: Response | null = null
    for (let hop = 0; hop < 6; hop += 1) {
      const safeUrl = await assertSafePublicUrl(currentUrl)
      resp = await fetch(safeUrl.toString(), {
        method: hop === 0 ? method : 'GET',
        headers: reqHeaders,
        body: hop === 0 && method !== 'GET' && method !== 'HEAD' ? opts.body : undefined,
        redirect: 'manual',
        signal: ac.signal,
      })
      if (resp.status >= 300 && resp.status < 400) {
        const loc = resp.headers.get('location')
        if (!loc) break
        currentUrl = new URL(loc, safeUrl).toString()
        continue
      }
      break
    }

    if (!resp) {
      throw new Error('No response received.')
    }

    const contentLength = Number(resp.headers.get('content-length') ?? 0)
    if (Number.isFinite(contentLength) && contentLength > MAX_NET_FETCH_BYTES) {
      throw new Error(`Remote response exceeds 50 MiB limit (${contentLength} bytes).`)
    }

    const chunks: Buffer[] = []
    let total = 0
    if (resp.body) {
      const reader = resp.body.getReader()
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        if (value) {
          total += value.byteLength
          if (total > MAX_NET_FETCH_BYTES) {
            await reader.cancel()
            throw new Error('Remote response exceeded 50 MiB limit while streaming.')
          }
          chunks.push(Buffer.from(value.buffer, value.byteOffset, value.byteLength))
        }
      }
    }

    const buf = Buffer.concat(chunks)
    const responseType = opts.responseType === 'base64' ? 'base64' : 'text'
    const outHeaders: Record<string, string> = {}
    resp.headers.forEach((val, key) => {
      outHeaders[key] = val
    })

    return {
      ok: resp.ok,
      status: resp.status,
      statusText: resp.statusText,
      url: resp.url || currentUrl,
      contentType: resp.headers.get('content-type') || 'application/octet-stream',
      headers: outHeaders,
      body: responseType === 'base64' ? buf.toString('base64') : buf.toString('utf8'),
      byteLength: buf.length,
    }
  } finally {
    clearTimeout(timer)
    parentSignal?.removeEventListener('abort', onParentAbort)
  }
}
