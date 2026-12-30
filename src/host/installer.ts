/**
 * External App Installer & Updater.
 *
 * Supports installing DSH Apps from:
 * - GitHub (`owner/repo`, `owner/repo@ref`, `owner/repo/subpath`, `https://github.com/owner/repo(/tree/branch/subpath)`)
 * - npm (`pkg`, `@scope/pkg`, `pkg@ver`)
 * - Local archives (`.zip`, `.tar.gz`, `.tgz`) with strict zip-slip / tar-slip validation
 * - Local directory path
 *
 * Staging flow:
 * 1. `inspectInstallSource` -> stages files to temp dir, discovers 1+ `app.json` candidates, returns preview.
 * 2. `confirmInstallApp` -> copies chosen candidate into `~/.dsh/app-center/apps/<appId>`, syncs SDK,
 *    optionally runs `npm install` & `scripts/build.mjs`, sets `displayMode` + `source`,
 *    and packages `.app` ONLY when `displayMode === 'app' || displayMode === 'both'`.
 * 3. `cancelInstallStaging` -> deletes temp staging dir cleanly.
 */
import { execFile, spawnSync } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import {
  cpSync,
  existsSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  realpathSync,
  rmSync,
  statSync,
  utimesSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, extname, isAbsolute, join, normalize, relative, resolve, sep } from 'node:path'
import { promisify } from 'node:util'
import {
  deriveHasMainView,
  normalizeAppSettingsSchema,
  normalizeCapabilities,
  normalizeProvidesConfig,
  resolveDisplayMode,
  type AppDisplayMode,
  type AppManifestV2,
  type AppSourceMetadata,
  type InstallAppCandidate,
  type InstallPreviewPayload,
  type InstallSourceType,
} from '../shared/types.ts'
import { compareSemver, installBuiltinApp, readBuiltinAppManifest } from './builtins.ts'
import {
  getBundlePath,
  packageApp,
  quitRunningApp,
  runAppBuildIfPresent,
  syncSdkFiles,
  uninstallBundle,
} from './packager.ts'
import { isValidAppId, type AppRegistry } from './registry.ts'

const execFileAsync = promisify(execFile)
const STAGING_TTL_MS = 30 * 60_000
const MAX_INLINE_ICON_BYTES = 128 * 1024
const MAX_INLINE_RASTER_BYTES = 512 * 1024

export interface ParsedGitHubLocation {
  owner: string
  repo: string
  ref?: string
  subpath?: string
  repoUrl: string
  canonicalLocation: string
}

export function parseGitHubLocation(
  location: string,
  explicitRef?: string,
  explicitSubpath?: string,
): ParsedGitHubLocation {
  const raw = String(location || '').trim()
  if (!raw) throw new Error('GitHub location is required (e.g. owner/repo or https://github.com/owner/repo).')

  let owner = ''
  let repo = ''
  let ref = explicitRef?.trim() || undefined
  let subpath = explicitSubpath?.trim().replace(/^\/+|\/+$/g, '') || undefined

  if (/^https?:\/\//i.test(raw)) {
    const u = new URL(raw)
    if (u.hostname.toLowerCase() !== 'github.com' && u.hostname.toLowerCase() !== 'www.github.com') {
      throw new Error(`Unsupported GitHub host: ${u.hostname}`)
    }
    const segments = u.pathname.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean)
    if (segments.length < 2) {
      throw new Error(`Invalid GitHub URL: "${raw}"`)
    }
    owner = segments[0]
    repo = segments[1].replace(/\.git$/i, '')
    if (segments[2] === 'tree' && segments.length >= 4) {
      ref = ref || segments[3]
      if (segments.length > 4) {
        subpath = subpath || segments.slice(4).join('/')
      }
    } else if (segments.length > 2 && segments[2] !== 'blob') {
      subpath = subpath || segments.slice(2).join('/')
    }
  } else {
    // Shorthand: owner/repo, owner/repo@ref, owner/repo/sub/path, owner/repo@ref/sub/path
    const cleaned = raw.replace(/^github:/i, '').replace(/^\/+|\/+$/g, '')
    const parts = cleaned.split('/').filter(Boolean)
    if (parts.length < 2) {
      throw new Error(`Invalid GitHub shorthand: "${raw}". Expected owner/repo.`)
    }
    owner = parts[0]
    let repoPart = parts[1]
    const atIdx = repoPart.indexOf('@')
    if (atIdx > 0) {
      ref = ref || repoPart.slice(atIdx + 1)
      repoPart = repoPart.slice(0, atIdx)
    }
    repo = repoPart.replace(/\.git$/i, '')
    if (parts.length > 2) {
      let rest = parts.slice(2).join('/')
      const restAt = rest.indexOf('@')
      if (!ref && restAt > 0) {
        ref = rest.slice(restAt + 1)
        rest = rest.slice(0, restAt)
      }
      subpath = subpath || rest.replace(/^\/+|\/+$/g, '')
    }
  }

  if (!/^[a-zA-Z0-9._-]+$/.test(owner) || !/^[a-zA-Z0-9._-]+$/.test(repo)) {
    throw new Error(`Invalid GitHub owner/repo: "${owner}/${repo}"`)
  }
  if (subpath && (subpath.includes('..') || isAbsolute(subpath))) {
    throw new Error(`Invalid subpath: "${subpath}"`)
  }
  if (ref && !/^[a-zA-Z0-9._/-]+$/.test(ref)) {
    throw new Error(`Invalid Git ref: "${ref}"`)
  }

  return {
    owner,
    repo,
    ref,
    subpath: subpath || undefined,
    repoUrl: `https://github.com/${owner}/${repo}.git`,
    canonicalLocation: `${owner}/${repo}`,
  }
}

export interface ParsedNpmSpec {
  packageName: string
  version?: string
  spec: string
}

export function parseNpmSpec(location: string, explicitRef?: string): ParsedNpmSpec {
  const raw = String(location || '').trim().replace(/^npm:/i, '')
  if (!raw) throw new Error('npm package name is required (e.g. @scope/pkg or my-dsh-app@1.0.0).')

  let packageName = raw
  let version = explicitRef?.trim() || undefined

  if (raw.startsWith('@')) {
    const slash = raw.indexOf('/')
    if (slash < 2) throw new Error(`Invalid scoped npm package: "${raw}"`)
    const atAfterSlash = raw.indexOf('@', slash + 1)
    if (atAfterSlash > slash + 1) {
      packageName = raw.slice(0, atAfterSlash)
      version = version || raw.slice(atAfterSlash + 1)
    }
  } else {
    const atIdx = raw.indexOf('@')
    if (atIdx > 0) {
      packageName = raw.slice(0, atIdx)
      version = version || raw.slice(atIdx + 1)
    }
  }

  if (!/^(@[a-z0-9-~][a-z0-9-._~]*\/)?[a-z0-9-~][a-z0-9-._~]*$/i.test(packageName)) {
    throw new Error(`Invalid npm package name: "${packageName}"`)
  }
  if (version && !/^[a-zA-Z0-9._^~>=<+-]+$/.test(version)) {
    throw new Error(`Invalid npm version/tag: "${version}"`)
  }

  return {
    packageName,
    version,
    spec: version ? `${packageName}@${version}` : packageName,
  }
}

/**
 * Validates archive entry paths against zip-slip / tar-slip path traversal
 * BEFORE extraction.
 */
export function validateArchiveEntries(entries: readonly string[], destDir: string): void {
  const absDest = resolve(destDir)
  for (const rawEntry of entries) {
    const entry = rawEntry.replace(/\r$/, '').trim()
    if (!entry) continue
    if (entry.startsWith('/') || entry.startsWith('\\') || /^[a-zA-Z]:/.test(entry)) {
      throw new Error(`Archive contains unsafe absolute path: "${entry}"`)
    }
    const normalized = normalize(entry)
    if (
      normalized === '..' ||
      normalized.startsWith('..' + sep) ||
      normalized.split(/[\\/]/).includes('..')
    ) {
      throw new Error(`Archive contains unsafe path traversal entry: "${entry}"`)
    }
    const target = resolve(absDest, normalized)
    if (target !== absDest && !target.startsWith(absDest + sep)) {
      throw new Error(`Archive entry escapes staging directory: "${entry}"`)
    }
  }
}

function assertExtractedTreeContained(rootDir: string): void {
  const realRoot = realpathSync(rootDir)
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name)
      const lst = lstatSync(full)
      if (lst.isSymbolicLink()) {
        const realTarget = realpathSync(full)
        if (realTarget !== realRoot && !realTarget.startsWith(realRoot + sep)) {
          throw new Error(`Extracted symlink escapes staging directory: "${relative(rootDir, full)}"`)
        }
        continue
      }
      if (lst.isDirectory()) {
        walk(full)
      }
    }
  }
  walk(rootDir)
}

export function extractArchiveSafely(archivePath: string, destDir: string): void {
  const absArchive = resolve(archivePath)
  if (!existsSync(absArchive)) {
    throw new Error(`Archive file not found: ${absArchive}`)
  }
  const lower = absArchive.toLowerCase()
  mkdirSync(destDir, { recursive: true })

  if (lower.endsWith('.zip')) {
    const listRes = spawnSync('/usr/bin/unzip', ['-Z1', absArchive], {
      encoding: 'utf8',
      timeout: 20_000,
    })
    if (listRes.status !== 0) {
      throw new Error(`Failed to inspect zip archive: ${(listRes.stderr || listRes.stdout || '').trim()}`)
    }
    const entries = (listRes.stdout || '').split('\n').filter(Boolean)
    validateArchiveEntries(entries, destDir)

    const extractRes = spawnSync('/usr/bin/unzip', ['-q', '-o', absArchive, '-d', destDir], {
      encoding: 'utf8',
      timeout: 60_000,
    })
    if (extractRes.status !== 0) {
      throw new Error(`Failed to extract zip archive: ${(extractRes.stderr || extractRes.stdout || '').trim()}`)
    }
  } else if (lower.endsWith('.tar.gz') || lower.endsWith('.tgz') || lower.endsWith('.tar')) {
    const flag = lower.endsWith('.tar') ? '-tf' : '-tzf'
    const listRes = spawnSync('/usr/bin/tar', [flag, absArchive], {
      encoding: 'utf8',
      timeout: 20_000,
    })
    if (listRes.status !== 0) {
      throw new Error(`Failed to inspect tar archive: ${(listRes.stderr || listRes.stdout || '').trim()}`)
    }
    const entries = (listRes.stdout || '').split('\n').filter(Boolean)
    validateArchiveEntries(entries, destDir)

    const xFlag = lower.endsWith('.tar') ? '-xf' : '-xzf'
    const extractRes = spawnSync('/usr/bin/tar', [xFlag, absArchive, '-C', destDir], {
      encoding: 'utf8',
      timeout: 60_000,
    })
    if (extractRes.status !== 0) {
      throw new Error(`Failed to extract tar archive: ${(extractRes.stderr || extractRes.stdout || '').trim()}`)
    }
  } else {
    throw new Error(`Unsupported archive format "${extname(absArchive)}". Expected .zip, .tar.gz, or .tgz.`)
  }

  assertExtractedTreeContained(destDir)
}

function slugifyCandidateId(input: string): string {
  const ascii = String(input || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48)
  if (ascii.length >= 2 && isValidAppId(ascii)) return ascii
  return `app-${Date.now().toString(36)}`
}

function readCandidateIcon(
  dir: string,
  iconRel?: string,
): { iconSvg?: string; iconDataUrl?: string } {
  const absDir = resolve(dir)
  const trySvg = (rel: string): string | undefined => {
    if (!rel.toLowerCase().endsWith('.svg')) return undefined
    const p = resolve(absDir, rel)
    if (p !== absDir && !p.startsWith(absDir + sep)) return undefined
    if (!existsSync(p)) return undefined
    try {
      const st = statSync(p)
      if (!st.isFile() || st.size > MAX_INLINE_ICON_BYTES) return undefined
      const content = readFileSync(p, 'utf8')
      if (!content.includes('<svg') || /<script\b/i.test(content)) return undefined
      return content
    } catch {
      return undefined
    }
  }
  const tryRaster = (rel: string): string | undefined => {
    const lower = rel.toLowerCase()
    const mime = lower.endsWith('.png')
      ? 'image/png'
      : lower.endsWith('.jpg') || lower.endsWith('.jpeg')
        ? 'image/jpeg'
        : lower.endsWith('.webp')
          ? 'image/webp'
          : null
    if (!mime) return undefined
    const p = resolve(absDir, rel)
    if (p !== absDir && !p.startsWith(absDir + sep)) return undefined
    if (!existsSync(p)) return undefined
    try {
      const st = statSync(p)
      if (!st.isFile() || st.size === 0 || st.size > MAX_INLINE_RASTER_BYTES) return undefined
      return `data:${mime};base64,${readFileSync(p).toString('base64')}`
    } catch {
      return undefined
    }
  }
  if (iconRel) {
    const svg = trySvg(iconRel)
    if (svg) return { iconSvg: svg }
    const raster = tryRaster(iconRel)
    if (raster) return { iconDataUrl: raster }
  }
  const fbSvg = trySvg('icon.svg')
  if (fbSvg) return { iconSvg: fbSvg }
  const fbPng = tryRaster('icon.png')
  if (fbPng) return { iconDataUrl: fbPng }
  return {}
}

interface DiscoveredCandidateInternal {
  dir: string
  subpath?: string
  manifest: AppManifestV2
  preview: InstallAppCandidate
}

function parseCandidateManifest(
  dir: string,
  sourceBase: AppSourceMetadata,
  index: number,
  registry: AppRegistry,
  subpath?: string,
): DiscoveredCandidateInternal | null {
  const manifestPath = join(dir, 'app.json')
  if (!existsSync(manifestPath)) return null
  try {
    const raw = JSON.parse(readFileSync(manifestPath, 'utf8')) as Partial<AppManifestV2>
    if (!raw || typeof raw !== 'object') return null
    const id =
      typeof raw.id === 'string' && isValidAppId(raw.id.trim())
        ? raw.id.trim()
        : slugifyCandidateId(raw.name || basename(dir))
    const settings = normalizeAppSettingsSchema(raw.settings)
    const packageName =
      typeof raw.packageName === 'string' && raw.packageName.trim()
        ? raw.packageName.trim()
        : undefined
    const settingsEntry =
      typeof raw.settingsEntry === 'string' && raw.settingsEntry.trim()
        ? raw.settingsEntry.trim()
        : undefined
    const manifest: AppManifestV2 = {
      schemaVersion: 2,
      id,
      name: typeof raw.name === 'string' && raw.name.trim() ? raw.name.trim() : id,
      description: typeof raw.description === 'string' ? raw.description : '',
      version: typeof raw.version === 'string' && raw.version.trim() ? raw.version.trim() : '0.1.0',
      icon: typeof raw.icon === 'string' && raw.icon.trim() ? raw.icon.trim() : 'icon.svg',
      ...(packageName ? { packageName } : {}),
      displayMode:
        raw.displayMode === 'sidebar' ||
        raw.displayMode === 'app' ||
        raw.displayMode === 'both' ||
        raw.displayMode === 'floating'
          ? raw.displayMode
          : undefined,
      hasMainView: typeof raw.hasMainView === 'boolean' ? raw.hasMainView : undefined,
      category: typeof raw.category === 'string' ? raw.category : undefined,
      highlights: Array.isArray(raw.highlights)
        ? raw.highlights.filter((x): x is string => typeof x === 'string')
        : undefined,
      runtime: raw.runtime ?? {
        type: 'native-shell',
        entry: 'ui/index.html',
        window: { width: 980, height: 680, showOnLaunch: true },
      },
      capabilities: normalizeCapabilities(raw.capabilities),
      permissions: {
        cuaPolicy: raw.permissions?.cuaPolicy ?? 'ask',
      },
      ...(normalizeProvidesConfig(raw.provides)
        ? { provides: normalizeProvidesConfig(raw.provides) }
        : {}),
      ...(settings ? { settings } : {}),
      ...(settingsEntry ? { settingsEntry } : {}),
    }

    const hasMainView = deriveHasMainView(manifest)
    const suggestedDisplayMode = resolveDisplayMode(manifest, false)
    const { iconSvg, iconDataUrl } = readCandidateIcon(dir, manifest.icon)
    const source: AppSourceMetadata = {
      ...sourceBase,
      subpath: subpath || sourceBase.subpath,
      version: manifest.version,
    }
    const alreadyInstalled = Boolean(registry.readManifest(manifest.id))

    return {
      dir,
      subpath,
      manifest,
      preview: {
        index,
        id: manifest.id,
        name: manifest.name,
        description: manifest.description,
        version: manifest.version,
        icon: manifest.icon,
        iconSvg,
        iconDataUrl,
        capabilities: normalizeCapabilities(manifest.capabilities),
        hasMainView,
        suggestedDisplayMode,
        source,
        subpath,
        alreadyInstalled,
      },
    }
  } catch {
    return null
  }
}

function discoverCandidates(
  rootDir: string,
  sourceBase: AppSourceMetadata,
  registry: AppRegistry,
  requestedSubpath?: string,
): DiscoveredCandidateInternal[] {
  const absRoot = resolve(rootDir)
  let scanRoot = absRoot
  if (requestedSubpath) {
    const cleanSub = requestedSubpath.replace(/^\/+|\/+$/g, '')
    const candidate = resolve(absRoot, cleanSub)
    if (candidate !== absRoot && !candidate.startsWith(absRoot + sep)) {
      throw new Error(`Invalid subpath "${requestedSubpath}"`)
    }
    if (!existsSync(candidate) || !statSync(candidate).isDirectory()) {
      throw new Error(`Subpath "${requestedSubpath}" not found inside source.`)
    }
    scanRoot = candidate
  }

  // 1. Direct app.json at scanRoot
  const direct = parseCandidateManifest(scanRoot, sourceBase, 0, registry, requestedSubpath)
  if (direct) return [direct]

  // 2. Check 1-level child directories (also unwrap single top-level wrapper folder like `package/` or `repo-main/`)
  const childDirs = readdirSync(scanRoot, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith('.') && d.name !== 'node_modules' && d.name !== '__MACOSX')
    .map((d) => d.name)
    .sort()

  // If there is exactly one wrapper directory (common in GitHub tarballs / npm `package/`), check inside it too
  const found: DiscoveredCandidateInternal[] = []
  for (const child of childDirs) {
    const childPath = join(scanRoot, child)
    const sub = requestedSubpath ? `${requestedSubpath}/${child}` : child
    const parsed = parseCandidateManifest(childPath, sourceBase, found.length, registry, sub)
    if (parsed) {
      found.push(parsed)
    }
  }
  if (found.length > 0) return found

  if (childDirs.length === 1) {
    const wrapperDir = join(scanRoot, childDirs[0])
    const grandChildren = readdirSync(wrapperDir, { withFileTypes: true })
      .filter((d) => d.isDirectory() && !d.name.startsWith('.') && d.name !== 'node_modules' && d.name !== '__MACOSX')
      .map((d) => d.name)
      .sort()
    for (const gc of grandChildren) {
      const gcPath = join(wrapperDir, gc)
      const parsed = parseCandidateManifest(gcPath, sourceBase, found.length, registry, gc)
      if (parsed) found.push(parsed)
    }
  }

  return found
}

interface StagingRecord {
  stagingId: string
  tempDir: string
  ownsTempDir: boolean
  createdAt: number
  candidates: DiscoveredCandidateInternal[]
}

export class AppInstaller {
  private readonly registry: AppRegistry
  private readonly stagings = new Map<string, StagingRecord>()

  constructor(registry: AppRegistry) {
    this.registry = registry
  }

  private cleanupExpired(): void {
    const now = Date.now()
    for (const [id, rec] of this.stagings.entries()) {
      if (now - rec.createdAt > STAGING_TTL_MS) {
        this.cancelStaging(id)
      }
    }
  }

  dispose(): void {
    for (const id of [...this.stagings.keys()]) {
      this.cancelStaging(id)
    }
  }

  cancelStaging(stagingId: string): boolean {
    const rec = this.stagings.get(stagingId)
    if (!rec) return false
    this.stagings.delete(stagingId)
    if (rec.ownsTempDir && existsSync(rec.tempDir)) {
      try {
        rmSync(rec.tempDir, { recursive: true, force: true })
      } catch {
        // ignore
      }
    }
    return true
  }

  async inspectInstallSource(params: {
    sourceType: InstallSourceType
    location: string
    ref?: string
    subpath?: string
  }): Promise<InstallPreviewPayload> {
    this.cleanupExpired()
    const sourceType = params.sourceType
    const location = String(params.location || '').trim()
    if (!location) {
      throw new Error('Install source location is required.')
    }

    const stagingId = randomUUID()
    let tempDir = ''
    let ownsTempDir = true
    let scanDir = ''
    let sourceBase: AppSourceMetadata
    let effectiveSubpath = params.subpath?.trim() || undefined

    try {
      if (sourceType === 'local') {
        const abs = resolve(location)
        if (!existsSync(abs) || !statSync(abs).isDirectory()) {
          throw new Error(`Local directory not found: ${abs}`)
        }
        tempDir = abs
        ownsTempDir = false
        scanDir = abs
        sourceBase = {
          kind: 'local',
          location: abs,
          subpath: effectiveSubpath,
        }
      } else if (sourceType === 'archive') {
        const absArchive = resolve(location)
        tempDir = mkdtempSync(join(tmpdir(), 'dsh-install-archive-'))
        extractArchiveSafely(absArchive, tempDir)
        scanDir = tempDir
        sourceBase = {
          kind: 'archive',
          location: absArchive,
          subpath: effectiveSubpath,
        }
      } else if (sourceType === 'github') {
        const parsed = parseGitHubLocation(location, params.ref, params.subpath)
        effectiveSubpath = parsed.subpath
        tempDir = mkdtempSync(join(tmpdir(), 'dsh-install-gh-'))
        await this.fetchGitHubToDir(parsed, tempDir)
        scanDir = tempDir
        sourceBase = {
          kind: 'github',
          location: parsed.canonicalLocation,
          ref: parsed.ref,
          subpath: parsed.subpath,
        }
      } else if (sourceType === 'npm') {
        const parsed = parseNpmSpec(location, params.ref)
        tempDir = mkdtempSync(join(tmpdir(), 'dsh-install-npm-'))
        await this.fetchNpmToDir(parsed, tempDir)
        scanDir = tempDir
        sourceBase = {
          kind: 'npm',
          location: parsed.packageName,
          ref: parsed.version,
          subpath: effectiveSubpath,
        }
      } else {
        throw new Error(`Unsupported install sourceType: "${String(sourceType)}"`)
      }

      const candidates = discoverCandidates(scanDir, sourceBase, this.registry, effectiveSubpath)
      if (candidates.length === 0) {
        throw new Error('No valid DSH App manifest (app.json) found in the specified source.')
      }

      this.stagings.set(stagingId, {
        stagingId,
        tempDir,
        ownsTempDir,
        createdAt: Date.now(),
        candidates,
      })

      return {
        stagingId,
        candidates: candidates.map((c) => c.preview),
      }
    } catch (err) {
      if (ownsTempDir && tempDir && existsSync(tempDir)) {
        try {
          rmSync(tempDir, { recursive: true, force: true })
        } catch {
          // ignore
        }
      }
      throw err
    }
  }

  private async fetchGitHubToDir(parsed: ParsedGitHubLocation, destDir: string): Promise<void> {
    const repoDir = join(destDir, 'repo')
    const gitArgs = ['clone', '--depth', '1']
    if (parsed.ref) {
      gitArgs.push('--branch', parsed.ref)
    }
    gitArgs.push(parsed.repoUrl, repoDir)
    const cloned = spawnSync('git', gitArgs, {
      encoding: 'utf8',
      timeout: 60_000,
      env: { ...process.env, GIT_TERMINAL_PROMPT: '0' },
    })
    if (cloned.status === 0 && existsSync(repoDir)) {
      return
    }

    // Fallback: GitHub codeload tarball
    const refPart = parsed.ref || 'HEAD'
    const tarballUrl = `https://codeload.github.com/${parsed.owner}/${parsed.repo}/tar.gz/${encodeURIComponent(refPart)}`
    const resp = await fetch(tarballUrl, { redirect: 'follow' })
    if (!resp.ok) {
      const gitErr = (cloned.stderr || cloned.stdout || '').trim()
      throw new Error(`Failed to fetch GitHub repo ${parsed.canonicalLocation}: HTTP ${resp.status}${gitErr ? ` (${gitErr})` : ''}`)
    }
    const tgzPath = join(destDir, 'source.tar.gz')
    const ab = await resp.arrayBuffer()
    writeFileSync(tgzPath, Buffer.from(ab))
    extractArchiveSafely(tgzPath, repoDir)
    rmSync(tgzPath, { force: true })
  }

  private async fetchNpmToDir(parsed: ParsedNpmSpec, destDir: string): Promise<void> {
    const packDir = join(destDir, 'pack')
    const extractDir = join(destDir, 'extract')
    mkdirSync(packDir, { recursive: true })
    mkdirSync(extractDir, { recursive: true })

    const packed = spawnSync('npm', ['pack', parsed.spec, '--pack-destination', packDir, '--silent'], {
      encoding: 'utf8',
      timeout: 60_000,
    })
    if (packed.status === 0) {
      const tgzName = readdirSync(packDir).find((f) => f.endsWith('.tgz'))
      if (tgzName) {
        extractArchiveSafely(join(packDir, tgzName), extractDir)
        rmSync(packDir, { recursive: true, force: true })
        return
      }
    }

    // Fallback: npm registry tarball fetch
    const encodedPkg = parsed.packageName.replace('/', '%2f')
    const metaResp = await fetch(`https://registry.npmjs.org/${encodedPkg}`)
    if (!metaResp.ok) {
      throw new Error(`npm package "${parsed.spec}" not found (HTTP ${metaResp.status}).`)
    }
    const meta = (await metaResp.json()) as {
      'dist-tags'?: Record<string, string>
      versions?: Record<string, { dist?: { tarball?: string } }>
    }
    const resolvedVer =
      (parsed.version && meta.versions?.[parsed.version] ? parsed.version : undefined) ??
      (parsed.version ? meta['dist-tags']?.[parsed.version] : undefined) ??
      meta['dist-tags']?.latest
    const tarballUrl = resolvedVer ? meta.versions?.[resolvedVer]?.dist?.tarball : undefined
    if (!tarballUrl) {
      throw new Error(`Could not resolve npm tarball for "${parsed.spec}".`)
    }
    const tarResp = await fetch(tarballUrl)
    if (!tarResp.ok) {
      throw new Error(`Failed to download npm tarball (HTTP ${tarResp.status}).`)
    }
    const tgzPath = join(packDir, 'pkg.tgz')
    writeFileSync(tgzPath, Buffer.from(await tarResp.arrayBuffer()))
    extractArchiveSafely(tgzPath, extractDir)
    rmSync(packDir, { recursive: true, force: true })
  }

  confirmInstallApp(
    params: {
      stagingId: string
      candidateIndex?: number
      appId?: string
      name?: string
      displayMode: AppDisplayMode
      overwrite?: boolean
    },
    options?: {
      shellBinaryPath?: string
      skipCodesign?: boolean
    },
  ): { appId: string; appDir: string; manifest: AppManifestV2 } {
    const rec = this.stagings.get(params.stagingId)
    if (!rec) {
      throw new Error(`Install staging "${params.stagingId}" not found or expired.`)
    }
    const idx = typeof params.candidateIndex === 'number' ? params.candidateIndex : 0
    const candidate = rec.candidates[idx]
    if (!candidate) {
      throw new Error(`Candidate index ${idx} not found in staging "${params.stagingId}".`)
    }

    const desiredId = params.appId?.trim() || candidate.manifest.id
    if (!isValidAppId(desiredId)) {
      throw new Error(`Invalid appId: "${desiredId}"`)
    }
    const existing = this.registry.readManifest(desiredId)
    if (existing && !params.overwrite) {
      throw new Error(`App "${desiredId}" is already installed. Set overwrite: true to replace it.`)
    }

    const appDir = this.registry.getAppDir(desiredId)
    this.registry.ensureDataDirs()

    if (existsSync(appDir) && params.overwrite) {
      // Preserve user data directories if reinstalling
      const preserveDirs = new Set(['vault', 'library', 'data', '.dsh-feedback'])
      for (const entry of readdirSync(appDir, { withFileTypes: true })) {
        if (preserveDirs.has(entry.name)) continue
        rmSync(join(appDir, entry.name), { recursive: true, force: true })
      }
    } else {
      mkdirSync(appDir, { recursive: true })
    }

    // Copy candidate files excluding .git and node_modules (preserving timestamps)
    cpSync(candidate.dir, appDir, {
      recursive: true,
      force: true,
      preserveTimestamps: true,
      filter: (src) => {
        const rel = relative(candidate.dir, src)
        if (!rel) return true
        const first = rel.split(sep)[0]
        return first !== '.git' && first !== 'node_modules'
      },
    })

    // Sync latest SDK files
    syncSdkFiles(this.registry.pluginRoot, [join(appDir, 'sdk')])

    // Check if npm install / TS build is needed
    const distDir = join(appDir, 'ui', 'dist')
    const prebuiltJsFiles = existsSync(distDir)
      ? readdirSync(distDir).filter((f) => f.endsWith('.js'))
      : []
    const hasPrebuiltDist = prebuiltJsFiles.length > 0
    if (hasPrebuiltDist) {
      const nowDate = new Date()
      for (const f of prebuiltJsFiles) {
        try {
          utimesSync(join(distDir, f), nowDate, nowDate)
        } catch {
          // best-effort mtime sync
        }
      }
    }
    const pkgJsonPath = join(appDir, 'package.json')
    if (existsSync(pkgJsonPath)) {
      try {
        const pkg = JSON.parse(readFileSync(pkgJsonPath, 'utf8')) as {
          dependencies?: Record<string, string>
          devDependencies?: Record<string, string>
        }
        const hasRuntimeDeps = pkg.dependencies && Object.keys(pkg.dependencies).length > 0
        const needsDevDepsForBuild =
          !hasPrebuiltDist &&
          existsSync(join(appDir, 'scripts', 'build.mjs')) &&
          pkg.devDependencies &&
          Object.keys(pkg.devDependencies).length > 0
        if ((hasRuntimeDeps || needsDevDepsForBuild) && !existsSync(join(appDir, 'node_modules'))) {
          spawnSync('npm', ['install', '--no-audit', '--no-fund'], {
            cwd: appDir,
            encoding: 'utf8',
            timeout: 120_000,
          })
        }
      } catch {
        // non-fatal if package.json malformed
      }
    }

    if (!hasPrebuiltDist) {
      runAppBuildIfPresent(appDir, { pluginRoot: this.registry.pluginRoot })
    }

    const hasMainView = deriveHasMainView(candidate.manifest)
    const displayMode: AppDisplayMode = hasMainView ? params.displayMode : 'app'
    const finalName = params.name?.trim() ? params.name.trim().slice(0, 64) : candidate.manifest.name
    const now = new Date().toISOString()

    const manifest: AppManifestV2 = {
      ...candidate.manifest,
      id: desiredId,
      name: finalName,
      displayMode,
      hasMainView,
      source: {
        ...candidate.preview.source,
        version: candidate.manifest.version,
        installedAt: existing?.source?.installedAt ?? now,
        updatedAt: now,
      },
      permissions: {
        cuaPolicy: existing?.permissions?.cuaPolicy ?? candidate.manifest.permissions?.cuaPolicy ?? 'ask',
      },
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
    }

    const saved = this.registry.writeManifest(desiredId, manifest)
    this.registry.registerDefaultHotkeysForApp(saved)
    const token = this.registry.getOrCreateToken(desiredId)
    const bundlePath = getBundlePath(saved.name, saved.id, this.registry.applicationsDir)

    if (displayMode === 'app' || displayMode === 'both') {
      if (existsSync(bundlePath)) {
        try {
          quitRunningApp(saved.id, bundlePath)
        } catch {
          // ignore
        }
      }
      packageApp(appDir, saved, token, {
        applicationsDir: this.registry.applicationsDir,
        dataDir: this.registry.dataDir,
        pluginRoot: this.registry.pluginRoot,
        shellBinaryPath: options?.shellBinaryPath,
        skipCodesign: options?.skipCodesign,
      })
    } else if (existsSync(bundlePath)) {
      try {
        quitRunningApp(saved.id, bundlePath)
      } catch {
        // ignore
      }
      uninstallBundle(bundlePath, this.registry.applicationsDir)
    }

    this.cancelStaging(params.stagingId)
    return { appId: desiredId, appDir, manifest: saved }
  }

  async checkAppUpdate(appId: string): Promise<{
    hasUpdate: boolean
    currentVersion: string
    latestVersion?: string
    reason?: string
  }> {
    const manifest = this.registry.readManifest(appId)
    if (!manifest) {
      throw new Error(`App not found: "${appId}"`)
    }
    const currentVersion = manifest.version || '0.1.0'
    const source = manifest.source
    if (!source || source.kind === 'created' || source.kind === 'archive') {
      return {
        hasUpdate: false,
        currentVersion,
        reason: 'This app does not have an upstream update source.',
      }
    }

    if (source.kind === 'builtin') {
      const builtinId = source.builtinId || manifest.id
      const builtin = readBuiltinAppManifest(this.registry.pluginRoot, builtinId)
      if (!builtin) {
        return { hasUpdate: false, currentVersion, reason: 'Built-in app template not found.' }
      }
      const latestVersion = builtin.manifest.version
      const semverCmp = compareSemver(latestVersion, currentVersion)
      const missingBundledMeta = Boolean(
        semverCmp >= 0 &&
          ((builtin.manifest.settings &&
            builtin.manifest.settings.length > 0 &&
            !(manifest.settings && manifest.settings.length > 0)) ||
            (builtin.manifest.packageName && !manifest.packageName)),
      )
      return {
        hasUpdate: semverCmp > 0 || missingBundledMeta,
        currentVersion,
        latestVersion,
      }
    }

    if (source.kind === 'local') {
      if (!source.location || !existsSync(source.location)) {
        return { hasUpdate: false, currentVersion, reason: 'Local source directory no longer exists.' }
      }
      const sourceDir = source.subpath ? join(source.location, source.subpath) : source.location
      const manifestPath = join(sourceDir, 'app.json')
      if (!existsSync(manifestPath)) {
        return { hasUpdate: false, currentVersion, reason: 'Source app.json not found.' }
      }
      const raw = JSON.parse(readFileSync(manifestPath, 'utf8')) as { version?: string }
      const latestVersion = raw.version || currentVersion
      return {
        hasUpdate: compareSemver(latestVersion, currentVersion) > 0,
        currentVersion,
        latestVersion,
      }
    }

    if (source.kind === 'npm' && source.location) {
      const encoded = source.location.replace('/', '%2f')
      const resp = await fetch(`https://registry.npmjs.org/${encoded}/latest`)
      if (!resp.ok) {
        return { hasUpdate: false, currentVersion, reason: `npm registry returned HTTP ${resp.status}` }
      }
      const data = (await resp.json()) as { version?: string }
      const latestVersion = data.version
      return {
        hasUpdate: Boolean(latestVersion && compareSemver(latestVersion, currentVersion) > 0),
        currentVersion,
        latestVersion,
      }
    }

    if (source.kind === 'github' && source.location) {
      const parsed = parseGitHubLocation(source.location, source.ref, source.subpath)
      const branch = parsed.ref || 'HEAD'
      const manifestRel = parsed.subpath ? `${parsed.subpath}/app.json` : 'app.json'
      const rawUrl = `https://raw.githubusercontent.com/${parsed.owner}/${parsed.repo}/${encodeURIComponent(branch)}/${manifestRel}`
      const resp = await fetch(rawUrl)
      if (!resp.ok) {
        return { hasUpdate: false, currentVersion, reason: `Could not read remote app.json (HTTP ${resp.status})` }
      }
      const data = (await resp.json()) as { version?: string }
      const latestVersion = data.version
      return {
        hasUpdate: Boolean(latestVersion && compareSemver(latestVersion, currentVersion) > 0),
        currentVersion,
        latestVersion,
      }
    }

    return { hasUpdate: false, currentVersion }
  }

  async updateInstalledApp(
    appId: string,
    options?: { shellBinaryPath?: string; skipCodesign?: boolean },
  ): Promise<{ appId: string; appDir: string; manifest: AppManifestV2 }> {
    const manifest = this.registry.readManifest(appId)
    if (!manifest) {
      throw new Error(`App not found: "${appId}"`)
    }
    const source = manifest.source
    if (!source) {
      throw new Error(`App "${appId}" has no recorded install source to update from.`)
    }

    if (source.kind === 'builtin') {
      return installBuiltinApp(this.registry, source.builtinId || manifest.id, {
        targetAppId: appId,
        overwrite: true,
        preserveDisplayMode: true,
        shellBinaryPath: options?.shellBinaryPath,
        skipCodesign: options?.skipCodesign,
      })
    }

    if (
      source.kind === 'github' ||
      source.kind === 'npm' ||
      source.kind === 'local'
    ) {
      if (!source.location) {
        throw new Error(`App "${appId}" is missing source.location.`)
      }
      const preview = await this.inspectInstallSource({
        sourceType: source.kind,
        location: source.location,
        ref: source.ref,
        subpath: source.subpath,
      })
      const matchIdx = preview.candidates.findIndex((c) => c.id === appId)
      const candidateIndex = matchIdx >= 0 ? matchIdx : 0
      const currentDisplayMode = resolveDisplayMode(
        manifest,
        existsSync(getBundlePath(manifest.name, manifest.id, this.registry.applicationsDir)),
      )
      return this.confirmInstallApp(
        {
          stagingId: preview.stagingId,
          candidateIndex,
          appId,
          name: manifest.name,
          displayMode: currentDisplayMode,
          overwrite: true,
        },
        options,
      )
    }

    throw new Error(`Cannot auto-update app with source kind "${source.kind}".`)
  }
}

/**
 * Prompts macOS Finder picker for selecting a local directory or archive file.
 */
export async function pickLocalInstallPathMacOS(
  kind: 'directory' | 'archive' | 'file',
): Promise<string | null> {
  if (process.platform !== 'darwin') return null
  const script =
    kind === 'directory'
      ? 'try\nset p to choose folder with prompt "选择目录"\nreturn POSIX path of p\non error number -128\nreturn ""\nend try'
      : kind === 'file'
        ? 'try\nset p to choose file with prompt "选择文件"\nreturn POSIX path of p\non error number -128\nreturn ""\nend try'
        : 'try\nset p to choose file with prompt "选择 APP 压缩包 (.zip / .tar.gz / .tgz)" of type {"zip", "gz", "tgz", "tar", "public.zip-archive", "org.gnu.gnu-zip-archive"}\nreturn POSIX path of p\non error number -128\nreturn ""\nend try'
  const { stdout } = await execFileAsync('/usr/bin/osascript', ['-e', script], {
    encoding: 'utf8',
    timeout: 120_000,
  })
  const trimmed = stdout.trim().replace(/\/+$/, '')
  return trimmed || null
}
