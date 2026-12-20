/**
 * Safe local HTML visual prototype file reader for App Center visual Q&A cards.
 *
 * Security invariants:
 * - Only `.html` and `.htm` files are permitted.
 * - Rejects null bytes and path traversal / symlink escapes outside allowed roots.
 * - Enforces a strict 256 KiB file size cap.
 */
import { existsSync, realpathSync, statSync, readFileSync } from 'node:fs'
import { extname, isAbsolute, relative, resolve } from 'node:path'

export const MAX_VISUAL_FILE_BYTES = 256 * 1024

export interface ReadVisualFileOptions {
  visualPath: string
  sessionCwd?: string
  appDir?: string
  dataDir: string
}

export interface ReadVisualFileResult {
  html: string
  resolvedPath: string
}

function isContainedIn(targetRealPath: string, rootPath: string): boolean {
  if (!rootPath) return false
  let rootReal: string
  try {
    rootReal = existsSync(rootPath) ? realpathSync(rootPath) : resolve(rootPath)
  } catch {
    rootReal = resolve(rootPath)
  }
  const rel = relative(rootReal, targetRealPath)
  return rel === '' || (!rel.startsWith('..') && !isAbsolute(rel))
}

export function readVisualHtmlFile(options: ReadVisualFileOptions): ReadVisualFileResult {
  const raw = typeof options.visualPath === 'string' ? options.visualPath.trim() : ''
  if (!raw) {
    throw new Error('visualPath is required')
  }
  if (raw.includes('\0')) {
    throw new Error('visualPath contains invalid null byte')
  }

  const ext = extname(raw).toLowerCase()
  if (ext !== '.html' && ext !== '.htm') {
    throw new Error(`Only .html/.htm visual files are allowed (got "${ext || 'none'}")`)
  }

  const allowedRoots = [options.sessionCwd, options.appDir, options.dataDir].filter(
    (p): p is string => typeof p === 'string' && p.trim().length > 0,
  )
  if (allowedRoots.length === 0) {
    throw new Error('No allowed root directories configured for visual file read')
  }

  let candidate: string
  if (isAbsolute(raw)) {
    candidate = resolve(raw)
  } else {
    const baseDir = options.sessionCwd || options.appDir || options.dataDir
    candidate = resolve(baseDir, raw)
  }

  if (!existsSync(candidate)) {
    throw new Error(`Visual file not found: ${raw}`)
  }

  const realTarget = realpathSync(candidate)
  const realExt = extname(realTarget).toLowerCase()
  if (realExt !== '.html' && realExt !== '.htm') {
    throw new Error('Resolved visual file target must be .html or .htm')
  }

  const withinAllowedRoot = allowedRoots.some((root) => isContainedIn(realTarget, root))
  if (!withinAllowedRoot) {
    throw new Error('Access denied: visualPath escapes allowed session/app directories')
  }

  const st = statSync(realTarget)
  if (!st.isFile()) {
    throw new Error('visualPath must point to a regular file')
  }
  if (st.size > MAX_VISUAL_FILE_BYTES) {
    throw new Error(
      `Visual file exceeds size limit (${st.size} bytes > ${MAX_VISUAL_FILE_BYTES} bytes)`,
    )
  }

  const html = readFileSync(realTarget, 'utf8')
  return {
    html,
    resolvedPath: realTarget,
  }
}
