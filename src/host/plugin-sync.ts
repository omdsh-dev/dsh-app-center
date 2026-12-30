/**
 * Independent DSH APP Plugin Sync, Editable Git Workspace, Smooth 3-Way AI Upgrade,
 * and Local DSH Bundle Registration (`src/host/plugin-sync.ts`).
 *
 * Separates immutable upstream NPM plugin payloads (`node_modules/dsh-app-<id>/app`)
 * from the user's editable Git working copy (`~/.dsh/app-center/apps/<appId>/`),
 * protecting user customizations and `data/` across upgrades.
 */
import { spawnSync } from 'node:child_process'
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  realpathSync,
  rmSync,
  utimesSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, relative, resolve, sep } from 'node:path'
import {
  deriveHasMainView,
  normalizeAppSettingsSchema,
  normalizeCapabilities,
  normalizeProvidesConfig,
  resolveDisplayMode,
  type AppDisplayMode,
  type AppManifestV2,
  type AppPendingUpgradeInfo,
} from '../shared/types.ts'
import { compareSemver } from './builtins.ts'
import {
  getBundlePath,
  packageApp,
  quitRunningApp,
  runAppBuildIfPresent,
  syncSdkFiles,
} from './packager.ts'
import { isValidAppId, type AppRegistry } from './registry.ts'
import { getHostService, type DshHostContext, type DshPluginManagerService } from './types-dsh.ts'

export const UPSTREAM_META_FILENAME = '.app-center-upstream.json'

const PRESERVE_RUNTIME_ENTRIES = new Set([
  'data',
  'vault',
  'library',
  '.dsh-feedback',
  '.git',
  'node_modules',
  UPSTREAM_META_FILENAME,
])

const REQUIRED_GITIGNORE_ENTRIES = [
  'data/',
  'vault/',
  'library/',
  'node_modules/',
  'ui/dist/',
  '.dsh-feedback/',
  'prototypes/',
  UPSTREAM_META_FILENAME,
  '.DS_Store',
  '*.log',
]

const IGNORED_DIFF_PREFIXES = [
  'data/',
  'vault/',
  'library/',
  '.dsh-feedback/',
  'node_modules/',
  'ui/dist/',
  'prototypes/',
]

const IGNORED_DIFF_EXACT = new Set([
  UPSTREAM_META_FILENAME,
  '.DS_Store',
])

const MAX_DIFF_CHARS = 20_000

export interface UpstreamTrackingMeta {
  packageName: string
  appId: string
  upstreamVersion: string
  upstreamDir: string
  baselineCommit: string
  syncedAt: string
}

export interface SyncPluginPackageOptions {
  packageName: string
  appId: string
  upstreamDir: string
  version: string
  name?: string
  displayMode?: AppDisplayMode
  shellBinaryPath?: string
  skipCodesign?: boolean
  emitAppsChanged?: (appId: string, reason: string) => void
}

export interface SyncPluginPackageResult {
  status: 'installed' | 'up-to-date' | 'fast-forwarded' | 'pending-upgrade'
  appId: string
  version: string
  fromVersion?: string
  toVersion?: string
  baselineCommit?: string
  pendingUpgrade?: AppPendingUpgradeInfo
}

export interface ResetAppToUpstreamResultInternal {
  appId: string
  backupBranch?: string
  version: string
  baselineCommit: string
}

function runGit(
  cwd: string,
  args: string[],
  timeoutMs = 15_000,
): { ok: boolean; status: number | null; stdout: string; stderr: string } {
  const res = spawnSync('git', args, {
    cwd,
    encoding: 'utf8',
    timeout: timeoutMs,
    env: {
      ...process.env,
      GIT_TERMINAL_PROMPT: '0',
    },
  })
  return {
    ok: res.status === 0,
    status: res.status,
    stdout: (res.stdout || '').trim(),
    stderr: (res.stderr || '').trim(),
  }
}

export function ensureAppGitignore(appDir: string): void {
  const gitignorePath = join(appDir, '.gitignore')
  const existingLines = existsSync(gitignorePath)
    ? readFileSync(gitignorePath, 'utf8').split(/\r?\n/)
    : []
  const existingSet = new Set(existingLines.map((l) => l.trim()).filter(Boolean))
  const missing = REQUIRED_GITIGNORE_ENTRIES.filter((entry) => !existingSet.has(entry))
  if (missing.length === 0 && existsSync(gitignorePath)) return
  const nextLines = [...existingLines.filter((l, i, arr) => i < arr.length - 1 || l.trim() !== ''), ...missing]
  writeFileSync(gitignorePath, nextLines.join('\n') + '\n', 'utf8')
}

export function ensureAppGitRepo(appDir: string): boolean {
  mkdirSync(appDir, { recursive: true })
  if (!existsSync(join(appDir, '.git'))) {
    const initMain = runGit(appDir, ['init', '-b', 'main'])
    if (!initMain.ok) {
      const initFallback = runGit(appDir, ['init'])
      if (!initFallback.ok) return false
    }
  }
  const hasName = runGit(appDir, ['config', '--get', 'user.name'])
  if (!hasName.ok || !hasName.stdout) {
    runGit(appDir, ['config', 'user.name', 'DSH App Center'])
  }
  const hasEmail = runGit(appDir, ['config', '--get', 'user.email'])
  if (!hasEmail.ok || !hasEmail.stdout) {
    runGit(appDir, ['config', 'user.email', 'app-center@local'])
  }
  return true
}

function commitWorkingTree(appDir: string, message: string, allowEmpty = false): string {
  runGit(appDir, ['add', '-A'])
  const args = ['commit', '-m', message]
  if (allowEmpty) args.push('--allow-empty')
  const commitRes = runGit(appDir, args)
  if (!commitRes.ok) {
    // If nothing changed, return current HEAD if available
    const head = runGit(appDir, ['rev-parse', 'HEAD'])
    if (head.ok && head.stdout) return head.stdout
    throw new Error(`git commit failed in ${appDir}: ${commitRes.stderr || commitRes.stdout}`)
  }
  const head = runGit(appDir, ['rev-parse', 'HEAD'])
  if (!head.ok || !head.stdout) {
    throw new Error(`git rev-parse HEAD failed in ${appDir}`)
  }
  return head.stdout
}

function tagUpstreamRef(appDir: string, version: string, commitSha: string): void {
  const safeVersion = String(version || '0.0.0').replace(/[^A-Za-z0-9._+-]/g, '-')
  runGit(appDir, ['tag', '-f', `upstream/${safeVersion}`, commitSha])
}

export function readUpstreamMeta(appDir: string): UpstreamTrackingMeta | null {
  const metaPath = join(appDir, UPSTREAM_META_FILENAME)
  if (!existsSync(metaPath)) return null
  try {
    const raw = JSON.parse(readFileSync(metaPath, 'utf8')) as Partial<UpstreamTrackingMeta>
    if (
      !raw ||
      typeof raw.packageName !== 'string' ||
      typeof raw.appId !== 'string' ||
      typeof raw.upstreamVersion !== 'string' ||
      typeof raw.upstreamDir !== 'string' ||
      typeof raw.baselineCommit !== 'string'
    ) {
      return null
    }
    return {
      packageName: raw.packageName,
      appId: raw.appId,
      upstreamVersion: raw.upstreamVersion,
      upstreamDir: raw.upstreamDir,
      baselineCommit: raw.baselineCommit,
      syncedAt: typeof raw.syncedAt === 'string' ? raw.syncedAt : new Date().toISOString(),
    }
  } catch {
    return null
  }
}

export function writeUpstreamMeta(appDir: string, meta: UpstreamTrackingMeta): void {
  writeFileSync(
    join(appDir, UPSTREAM_META_FILENAME),
    JSON.stringify(meta, null, 2) + '\n',
    'utf8',
  )
}

function isIgnoredDiffPath(filePath: string): boolean {
  const norm = filePath.replace(/\\/g, '/').replace(/^\.\//, '')
  if (!norm) return true
  if (IGNORED_DIFF_EXACT.has(norm)) return true
  if (norm.endsWith('.log') || norm.endsWith('/.DS_Store')) return true
  for (const prefix of IGNORED_DIFF_PREFIXES) {
    if (norm === prefix.slice(0, -1) || norm.startsWith(prefix)) return true
  }
  return false
}

export function detectWorkingCopyModifications(
  appDir: string,
  baselineCommit: string,
): { dirty: boolean; changedFiles: string[] } {
  if (!existsSync(join(appDir, '.git'))) {
    return { dirty: true, changedFiles: ['<no-git-repo>'] }
  }
  const verify = runGit(appDir, ['rev-parse', '--verify', `${baselineCommit}^{commit}`])
  if (!verify.ok) {
    return { dirty: true, changedFiles: ['<missing-baseline-commit>'] }
  }

  const changed = new Set<string>()
  const addLines = (out: string) => {
    for (const raw of out.split(/\r?\n/)) {
      const p = raw.trim()
      if (!p || isIgnoredDiffPath(p)) continue
      changed.add(p)
    }
  }

  // `git diff --name-only <baselineCommit>` compares the working tree directly against
  // baselineCommit (catching both committed local edits on HEAD and uncommitted edits).
  const wtDiff = runGit(appDir, ['diff', '--name-only', baselineCommit])
  if (wtDiff.ok) addLines(wtDiff.stdout)

  const cachedDiff = runGit(appDir, ['diff', '--cached', '--name-only', baselineCommit])
  if (cachedDiff.ok) addLines(cachedDiff.stdout)

  const untracked = runGit(appDir, ['ls-files', '--others', '--exclude-standard'])
  if (untracked.ok) addLines(untracked.stdout)

  const changedFiles = [...changed].sort()
  return { dirty: changedFiles.length > 0, changedFiles }
}

function readUpstreamManifestRaw(upstreamDir: string, fallbackId: string, fallbackVersion: string): AppManifestV2 {
  const manifestPath = join(upstreamDir, 'app.json')
  if (!existsSync(manifestPath)) {
    throw new Error(`Upstream app directory "${upstreamDir}" is missing app.json.`)
  }
  const raw = JSON.parse(readFileSync(manifestPath, 'utf8')) as Partial<AppManifestV2>
  if (!raw || typeof raw !== 'object') {
    throw new Error(`Invalid app.json in "${upstreamDir}".`)
  }
  const id = typeof raw.id === 'string' && isValidAppId(raw.id) ? raw.id : fallbackId
  const settings = normalizeAppSettingsSchema(raw.settings)
  const packageName =
    typeof raw.packageName === 'string' && raw.packageName.trim()
      ? raw.packageName.trim()
      : undefined
  const settingsEntry =
    typeof raw.settingsEntry === 'string' && raw.settingsEntry.trim()
      ? raw.settingsEntry.trim()
      : undefined

  return {
    schemaVersion: 2,
    id,
    name: typeof raw.name === 'string' && raw.name.trim() ? raw.name.trim() : id,
    description: typeof raw.description === 'string' ? raw.description : '',
    version:
      typeof raw.version === 'string' && raw.version.trim()
        ? raw.version.trim()
        : fallbackVersion,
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
      window: { width: 1120, height: 740, showOnLaunch: true },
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
}

function copyUpstreamPayloadToWorkingCopy(
  upstreamDir: string,
  appDir: string,
  preserveExistingData: boolean,
): void {
  mkdirSync(appDir, { recursive: true })
  if (preserveExistingData) {
    for (const entry of readdirSync(appDir, { withFileTypes: true })) {
      if (PRESERVE_RUNTIME_ENTRIES.has(entry.name)) continue
      rmSync(join(appDir, entry.name), { recursive: true, force: true })
    }
  }
  for (const entry of readdirSync(upstreamDir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules' || entry.name === UPSTREAM_META_FILENAME) {
      continue
    }
    if (
      preserveExistingData &&
      PRESERVE_RUNTIME_ENTRIES.has(entry.name) &&
      existsSync(join(appDir, entry.name))
    ) {
      continue
    }
    const from = join(upstreamDir, entry.name)
    const to = join(appDir, entry.name)
    if (entry.isDirectory()) {
      rmSync(to, { recursive: true, force: true })
      cpSync(from, to, {
        recursive: true,
        force: true,
        preserveTimestamps: true,
        filter: (src) => {
          const rel = relative(from, src)
          if (!rel) return true
          const parts = rel.split(sep)
          return !parts.includes('node_modules') && !parts.includes('.git')
        },
      })
    } else {
      cpSync(from, to, { force: true, preserveTimestamps: true })
    }
  }
}

function finalizeMaterializedCopy(
  registry: AppRegistry,
  appId: string,
  appDir: string,
  upstreamManifest: AppManifestV2,
  options: {
    packageName: string
    version: string
    name?: string
    displayMode?: AppDisplayMode
    existingManifest?: AppManifestV2 | null
    shellBinaryPath?: string
    skipCodesign?: boolean
  },
): AppManifestV2 {
  syncSdkFiles(registry.pluginRoot, [join(appDir, 'sdk')])

  const distDir = join(appDir, 'ui', 'dist')
  const prebuiltJsFiles = existsSync(distDir)
    ? readdirSync(distDir).filter((f) => f.endsWith('.js'))
    : []
  if (prebuiltJsFiles.length > 0) {
    const nowDate = new Date()
    for (const f of prebuiltJsFiles) {
      try {
        utimesSync(join(distDir, f), nowDate, nowDate)
      } catch {
        // best-effort
      }
    }
  } else {
    runAppBuildIfPresent(appDir, { pluginRoot: registry.pluginRoot })
  }

  ensureAppGitignore(appDir)

  const existing = options.existingManifest ?? null
  const hasMainView = deriveHasMainView(upstreamManifest)
  const defaultMode = resolveDisplayMode(upstreamManifest, false)
  let displayMode: AppDisplayMode
  if (!hasMainView) {
    displayMode = defaultMode === 'floating' || options.displayMode === 'floating' ? 'floating' : 'app'
  } else if (options.displayMode) {
    displayMode = options.displayMode
  } else if (existing?.displayMode) {
    displayMode = existing.displayMode
  } else {
    displayMode = defaultMode
  }

  const now = new Date().toISOString()
  const finalManifest: AppManifestV2 = {
    ...upstreamManifest,
    id: appId,
    name: options.name?.trim() || existing?.name || upstreamManifest.name,
    version: options.version,
    packageName: options.packageName,
    displayMode,
    hasMainView,
    source: {
      kind: 'npm',
      location: options.packageName,
      version: options.version,
      installedAt: existing?.source?.installedAt ?? existing?.createdAt ?? now,
      updatedAt: now,
    },
    permissions: {
      cuaPolicy: existing?.permissions?.cuaPolicy ?? upstreamManifest.permissions?.cuaPolicy ?? 'ask',
    },
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  }

  const saved = registry.writeManifest(appId, finalManifest)
  registry.registerDefaultHotkeysForApp(saved)

  if (displayMode === 'app' || displayMode === 'both') {
    const token = registry.getOrCreateToken(saved.id)
    const bundlePath = getBundlePath(saved.name, saved.id, registry.applicationsDir)
    if (existsSync(bundlePath)) {
      try {
        quitRunningApp(saved.id, bundlePath)
      } catch {
        // ignore
      }
    }
    packageApp(appDir, saved, token, {
      applicationsDir: registry.applicationsDir,
      dataDir: registry.dataDir,
      pluginRoot: registry.pluginRoot,
      shellBinaryPath: options.shellBinaryPath,
      skipCodesign: options.skipCodesign,
    })
  }

  return saved
}

/**
 * Synchronizes an immutable upstream NPM DSH APP plugin payload into its editable
 * Git working copy under `~/.dsh/app-center/apps/<appId>/`.
 */
export function syncPluginPackage(
  registry: AppRegistry,
  options: SyncPluginPackageOptions,
): SyncPluginPackageResult {
  const appId = String(options.appId || '').trim()
  if (!isValidAppId(appId)) {
    throw new Error(`Invalid appId for syncPluginPackage: "${appId}"`)
  }
  const packageName = String(options.packageName || '').trim() || `dsh-app-${appId}`
  const upstreamDir = resolve(options.upstreamDir)
  if (!existsSync(upstreamDir)) {
    throw new Error(`Upstream directory not found: "${upstreamDir}"`)
  }

  const appDir = registry.getAppDir(appId)
  const existingManifest = registry.readManifest(appId)
  registry.ensureDataDirs()

  // Guard: when a locally-created/linked app registers itself from its own working copy
  // (`upstreamDir === appDir`), never overwrite/copy over itself — just ensure metadata & git hygiene.
  const samePath =
    resolve(upstreamDir) === resolve(appDir) ||
    (existsSync(appDir) && realpathSync(upstreamDir) === realpathSync(appDir))
  if (samePath) {
    ensureAppGitignore(appDir)
    ensureAppGitRepo(appDir)
    if (existingManifest && !existingManifest.packageName) {
      registry.writeManifest(appId, { ...existingManifest, packageName })
    }
    return {
      status: 'up-to-date',
      appId,
      version: existingManifest?.version || options.version || '0.1.0',
    }
  }

  const upstreamManifest = readUpstreamManifestRaw(upstreamDir, appId, options.version)
  const targetVersion = (options.version || upstreamManifest.version || '1.0.0').trim()

  // Case 1: Fresh materialization
  if (!existingManifest) {
    copyUpstreamPayloadToWorkingCopy(upstreamDir, appDir, false)
    finalizeMaterializedCopy(registry, appId, appDir, upstreamManifest, {
      packageName,
      version: targetVersion,
      name: options.name,
      displayMode: options.displayMode,
      shellBinaryPath: options.shellBinaryPath,
      skipCodesign: options.skipCodesign,
    })
    ensureAppGitRepo(appDir)
    const baselineCommit = commitWorkingTree(
      appDir,
      `chore(upstream): initial sync ${packageName}@${targetVersion}`,
      true,
    )
    tagUpstreamRef(appDir, targetVersion, baselineCommit)
    writeUpstreamMeta(appDir, {
      packageName,
      appId,
      upstreamVersion: targetVersion,
      upstreamDir,
      baselineCommit,
      syncedAt: new Date().toISOString(),
    })
    registry.setPendingUpgrade(appId, null)
    options.emitAppsChanged?.(appId, 'plugin-installed')
    return {
      status: 'installed',
      appId,
      version: targetVersion,
      baselineCommit,
    }
  }

  // Case 2: Already materialized -> ensure tracking baseline exists
  let meta = readUpstreamMeta(appDir)
  if (!meta) {
    ensureAppGitignore(appDir)
    ensureAppGitRepo(appDir)
    const head = runGit(appDir, ['rev-parse', 'HEAD'])
    const baselineCommit =
      head.ok && head.stdout
        ? head.stdout
        : commitWorkingTree(
            appDir,
            `chore(upstream): establish baseline ${packageName}@${existingManifest.version}`,
            true,
          )
    tagUpstreamRef(appDir, existingManifest.version, baselineCommit)
    meta = {
      packageName,
      appId,
      upstreamVersion: existingManifest.version,
      upstreamDir,
      baselineCommit,
      syncedAt: new Date().toISOString(),
    }
    writeUpstreamMeta(appDir, meta)
    // Backfill packageName on existing manifest if missing
    if (!existingManifest.packageName) {
      registry.writeManifest(appId, { ...existingManifest, packageName })
    }
  }

  // Already up to date (or older upstream)
  if (compareSemver(targetVersion, meta.upstreamVersion) <= 0) {
    if (meta.upstreamDir !== upstreamDir) {
      writeUpstreamMeta(appDir, { ...meta, upstreamDir })
    }
    const pending = registry.getPendingUpgrade(appId)
    if (pending && compareSemver(pending.toVersion, meta.upstreamVersion) <= 0) {
      registry.setPendingUpgrade(appId, null)
    }
    return {
      status: 'up-to-date',
      appId,
      version: meta.upstreamVersion,
      baselineCommit: meta.baselineCommit,
    }
  }

  // Upstream has a newer version -> inspect working copy against baselineCommit
  const { dirty, changedFiles } = detectWorkingCopyModifications(appDir, meta.baselineCommit)
  const fromVersion = meta.upstreamVersion

  if (!dirty) {
    // Unmodified working copy -> silently fast-forward while preserving data/
    copyUpstreamPayloadToWorkingCopy(upstreamDir, appDir, true)
    finalizeMaterializedCopy(registry, appId, appDir, upstreamManifest, {
      packageName,
      version: targetVersion,
      existingManifest,
      shellBinaryPath: options.shellBinaryPath,
      skipCodesign: options.skipCodesign,
    })
    ensureAppGitRepo(appDir)
    const newBaseline = commitWorkingTree(
      appDir,
      `chore(upstream): fast-forward ${packageName} ${fromVersion} -> ${targetVersion}`,
      true,
    )
    tagUpstreamRef(appDir, targetVersion, newBaseline)
    writeUpstreamMeta(appDir, {
      packageName,
      appId,
      upstreamVersion: targetVersion,
      upstreamDir,
      baselineCommit: newBaseline,
      syncedAt: new Date().toISOString(),
    })
    registry.setPendingUpgrade(appId, null)
    options.emitAppsChanged?.(appId, 'upstream-fast-forward')
    return {
      status: 'fast-forwarded',
      appId,
      version: targetVersion,
      fromVersion,
      toVersion: targetVersion,
      baselineCommit: newBaseline,
    }
  }

  // User has customized working copy -> NEVER overwrite; record pendingUpgrade
  const existingPending = registry.getPendingUpgrade(appId)
  const preserveDismissed =
    existingPending?.dismissed === true && existingPending.toVersion === targetVersion
  const pendingUpgrade: AppPendingUpgradeInfo = {
    fromVersion,
    toVersion: targetVersion,
    packageName,
    upstreamDir,
    baselineCommit: meta.baselineCommit,
    detectedAt: new Date().toISOString(),
    changedFiles,
    ...(preserveDismissed ? { dismissed: true } : {}),
  }
  registry.setPendingUpgrade(appId, pendingUpgrade)
  options.emitAppsChanged?.(appId, 'pending-upgrade')
  return {
    status: 'pending-upgrade',
    appId,
    version: fromVersion,
    fromVersion,
    toVersion: targetVersion,
    baselineCommit: meta.baselineCommit,
    pendingUpgrade,
  }
}

/**
 * Backs up the user's customized working copy onto a `backup/before-upgrade-<ts>`
 * git branch, then cleanly resets the working copy to the latest upstream release
 * while strictly preserving `data/` (and `vault/` / `library/`).
 */
export function resetAppToUpstream(
  registry: AppRegistry,
  appId: string,
  options?: {
    shellBinaryPath?: string
    skipCodesign?: boolean
    emitAppsChanged?: (appId: string, reason: string) => void
  },
): ResetAppToUpstreamResultInternal {
  const existingManifest = registry.readManifest(appId)
  if (!existingManifest) {
    throw new Error(`App not found: "${appId}"`)
  }
  const appDir = registry.getAppDir(appId)
  const pending = registry.getPendingUpgrade(appId)
  const meta = readUpstreamMeta(appDir)
  const upstreamDir = pending?.upstreamDir ?? meta?.upstreamDir
  if (!upstreamDir || !existsSync(upstreamDir)) {
    throw new Error(`No upstream package source found for app "${appId}".`)
  }
  if (
    resolve(upstreamDir) === resolve(appDir) ||
    (existsSync(appDir) && realpathSync(upstreamDir) === realpathSync(appDir))
  ) {
    throw new Error(`Upstream source for "${appId}" points to the working copy itself; cannot reset.`)
  }
  const packageName = pending?.packageName ?? meta?.packageName ?? existingManifest.packageName ?? `dsh-app-${appId}`
  const upstreamManifest = readUpstreamManifestRaw(upstreamDir, appId, pending?.toVersion ?? existingManifest.version)
  const targetVersion = (pending?.toVersion || upstreamManifest.version || existingManifest.version).trim()

  ensureAppGitignore(appDir)
  ensureAppGitRepo(appDir)

  // Save current branch & snapshot all user customizations onto backup/before-upgrade-<ts>
  const branchRes = runGit(appDir, ['rev-parse', '--abbrev-ref', 'HEAD'])
  const originalBranch =
    branchRes.ok && branchRes.stdout && branchRes.stdout !== 'HEAD' ? branchRes.stdout : 'main'
  const ts = new Date().toISOString().replace(/[-:T.Z]/g, '').slice(0, 14)
  const backupBranch = `backup/before-upgrade-${ts}`

  // Ensure HEAD exists before branching
  const hasHead = runGit(appDir, ['rev-parse', '--verify', 'HEAD'])
  if (!hasHead.ok) {
    commitWorkingTree(appDir, 'chore: initial snapshot before backup', true)
  }

  let createdBackupBranch: string | undefined
  const checkoutBackup = runGit(appDir, ['checkout', '-b', backupBranch])
  if (checkoutBackup.ok) {
    commitWorkingTree(
      appDir,
      `backup: preserve local customizations before resetting to ${packageName}@${targetVersion}`,
      true,
    )
    createdBackupBranch = backupBranch
    const backRes = runGit(appDir, ['checkout', originalBranch])
    if (!backRes.ok) {
      runGit(appDir, ['checkout', '-B', originalBranch])
    }
  }

  copyUpstreamPayloadToWorkingCopy(upstreamDir, appDir, true)
  finalizeMaterializedCopy(registry, appId, appDir, upstreamManifest, {
    packageName,
    version: targetVersion,
    existingManifest,
    shellBinaryPath: options?.shellBinaryPath,
    skipCodesign: options?.skipCodesign,
  })

  const newBaseline = commitWorkingTree(
    appDir,
    `chore(upstream): reset ${packageName} to ${targetVersion}`,
    true,
  )
  tagUpstreamRef(appDir, targetVersion, newBaseline)
  writeUpstreamMeta(appDir, {
    packageName,
    appId,
    upstreamVersion: targetVersion,
    upstreamDir,
    baselineCommit: newBaseline,
    syncedAt: new Date().toISOString(),
  })
  registry.setPendingUpgrade(appId, null)
  options?.emitAppsChanged?.(appId, 'reset-to-upstream')

  return {
    appId,
    ...(createdBackupBranch ? { backupBranch: createdBackupBranch } : {}),
    version: targetVersion,
    baselineCommit: newBaseline,
  }
}

function truncateDiff(text: string, maxChars = MAX_DIFF_CHARS): string {
  if (text.length <= maxChars) return text
  return `${text.slice(0, maxChars)}\n\n... [diff truncated at ${maxChars} chars] ...`
}

function computeUpstreamDiff(
  appDir: string,
  baselineCommit: string,
  upstreamDir: string,
): { summary: string; diff: string } {
  let tempBaseDir = ''
  try {
    tempBaseDir = mkdtempSync(join(tmpdir(), 'dsh-upstream-base-'))
    const tarOut = spawnSync('git', ['archive', baselineCommit], {
      cwd: appDir,
      maxBuffer: 50 * 1024 * 1024,
      timeout: 15_000,
    })
    if (tarOut.status !== 0 || !tarOut.stdout || tarOut.stdout.length === 0) {
      return { summary: '(unable to archive baseline commit)', diff: '' }
    }
    const extract = spawnSync('tar', ['-xf', '-', '-C', tempBaseDir], {
      input: tarOut.stdout,
      timeout: 15_000,
    })
    if (extract.status !== 0) {
      return { summary: '(unable to extract baseline commit)', diff: '' }
    }
    // Remove ignored/generated folders from comparison copy so diff focuses on real source changes
    for (const skip of ['sdk', 'ui/dist', 'node_modules', 'data', 'vault', 'library', '.gitignore']) {
      rmSync(join(tempBaseDir, skip), { recursive: true, force: true })
    }
    const tempUpstreamCopy = mkdtempSync(join(tmpdir(), 'dsh-upstream-new-'))
    try {
      cpSync(upstreamDir, tempUpstreamCopy, {
        recursive: true,
        force: true,
        filter: (src) => {
          const rel = relative(upstreamDir, src)
          if (!rel) return true
          const norm = rel.replace(/\\/g, '/')
          return (
            !norm.startsWith('.git') &&
            !norm.startsWith('node_modules') &&
            !norm.startsWith('sdk') &&
            !norm.startsWith('ui/dist') &&
            !norm.startsWith('data') &&
            norm !== '.gitignore'
          )
        },
      })
      // git diff --no-index exits 1 when differences exist, which is expected
      const statRes = spawnSync(
        'git',
        ['diff', '--no-index', '--stat', '--', tempBaseDir, tempUpstreamCopy],
        { encoding: 'utf8', timeout: 15_000 },
      )
      const diffRes = spawnSync(
        'git',
        ['diff', '--no-index', '--unified=3', '--', tempBaseDir, tempUpstreamCopy],
        { encoding: 'utf8', timeout: 15_000, maxBuffer: 10 * 1024 * 1024 },
      )
      const cleanPaths = (s: string) =>
        s
          .replaceAll(tempBaseDir, 'a')
          .replaceAll(tempUpstreamCopy, 'b')
          .trim()
      return {
        summary: cleanPaths(statRes.stdout || ''),
        diff: truncateDiff(cleanPaths(diffRes.stdout || '')),
      }
    } finally {
      rmSync(tempUpstreamCopy, { recursive: true, force: true })
    }
  } catch (err) {
    return {
      summary: `(diff unavailable: ${err instanceof Error ? err.message : String(err)})`,
      diff: '',
    }
  } finally {
    if (tempBaseDir) {
      rmSync(tempBaseDir, { recursive: true, force: true })
    }
  }
}

/**
 * Constructs a rich 3-way merge prompt containing both:
 *   1. User customizations (`git diff baselineCommit..HEAD` + working tree)
 *   2. Upstream release changes (`baselineCommit..newUpstream`)
 * so CreateStudio can smoothly merge the upgrade without clobbering user edits.
 */
export function buildThreeWayUpgradePrompt(
  registry: AppRegistry,
  appId: string,
  pending: AppPendingUpgradeInfo,
): string {
  const appDir = registry.getAppDir(appId)
  const manifest = registry.readManifest(appId)
  const appName = manifest?.name ?? appId

  const userStat = runGit(appDir, ['diff', '--stat', pending.baselineCommit])
  const userDiffRaw = runGit(appDir, ['diff', '--unified=3', pending.baselineCommit])
  const userDiff = truncateDiff(userDiffRaw.stdout || '(no tracked diff)')
  const upstream = computeUpstreamDiff(appDir, pending.baselineCommit, pending.upstreamDir)

  const lines = [
    `请帮我把应用「${appName}」(${appId}) 从官方版本 v${pending.fromVersion} 平滑升级到 v${pending.toVersion}，同时完整保留我之前的自定义修改与本地数据。`,
    '',
    '## 升级背景与路径',
    `- 当前工作副本目录：\`${appDir}\``,
    `- 新版官方源码目录（只读参考）：\`${pending.upstreamDir}\``,
    `- 上一次同步基线 Commit：\`${pending.baselineCommit}\``,
    `- 用户改动文件列表：${pending.changedFiles.length > 0 ? pending.changedFiles.map((f) => `\`${f}\``).join(', ') : '(见下方 diff)'}`,
    '',
    '## 三方合并原则（必须严格遵守）',
    '1. **绝不删除或覆盖 `data/`、`vault/`、`library/` 等用户运行时数据目录。**',
    '2. **保留用户的自定义功能、UI 调整与设置项**，同时将官方新版本的功能改进、Bug 修复、新增 `app.json` 字段（如 `settings`、`provides.actions`）和版本号 `version` 合并进来。',
    '3. 若用户修改与官方更新在同一代码处冲突，优先保留用户意图并融合官方修复；如遇无法自动判断的产品取舍，简明询问用户。',
    '4. 合并完成后：',
    '   - 确认 `app.json` 中 `version` 已更新为 `' + pending.toVersion + '`；',
    '   - 若存在 `scripts/build.mjs`，运行构建与类型检查确认无报错；',
    `   - 在工作副本中提交 Git 记录，创建/更新 tag \`upstream/${pending.toVersion}\`，并将新的 HEAD commit SHA 与 \`"upstreamVersion": "${pending.toVersion}"\` 写入 \`${UPSTREAM_META_FILENAME}\`；`,
    `   - 同步清理 \`~/.dsh/app-center/state.json\` 中 \`pendingUpgrades["${appId}"]\`（或在构建完成后提示用户刷新确认）。`,
    '',
    '## 1. 用户自定义变更（baselineCommit -> 当前工作副本）',
    ...(userStat.stdout ? ['```text', userStat.stdout, '```'] : []),
    '```diff',
    userDiff,
    '```',
    '',
    `## 2. 官方新版变更（v${pending.fromVersion} -> v${pending.toVersion}）`,
    ...(upstream.summary ? ['```text', upstream.summary, '```'] : []),
    '```diff',
    upstream.diff || `(请直接对比阅读 ${pending.upstreamDir} 中的文件)`,
    '```',
  ]
  return lines.join('\n')
}

/* ---------------- Standalone DSH Plugin Bundle Scaffolding & Unregistration ---------------- */

export function resolveAppPackageName(manifest: Pick<AppManifestV2, 'id' | 'packageName'>): string {
  const explicit = typeof manifest.packageName === 'string' ? manifest.packageName.trim() : ''
  return explicit || `dsh-app-${manifest.id}`
}

/**
 * Optional publish-time helper that scaffolds DSH plugin bundle files
 * (`package.json`, `cordis.patch.yml`, `plugin-host.js`, `plugin-client.js`,
 * `locale/{zh,en}.json`) for an APP being prepared as an independent DSH plugin.
 *
 * NOTE: Local/created APPs are managed purely inside App Center and do NOT call
 * this automatically. Generated `cordis.patch.yml` declares ONLY this APP's own
 * row (`app-<id>`) so it never causes DSH `bundle-in-use` uninstall deadlocks.
 */
export function ensureAppBundleScaffolding(
  appDir: string,
  manifest: AppManifestV2,
): { packageName: string } {
  const packageName = resolveAppPackageName(manifest)
  mkdirSync(appDir, { recursive: true })

  // 1. package.json: merge DSH bundle metadata cleanly while preserving scripts & deps
  const pkgPath = join(appDir, 'package.json')
  let pkg: Record<string, unknown> = {}
  if (existsSync(pkgPath)) {
    try {
      const parsed = JSON.parse(readFileSync(pkgPath, 'utf8'))
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        pkg = parsed as Record<string, unknown>
      }
    } catch {
      pkg = {}
    }
  }

  const existingExports =
    pkg.exports && typeof pkg.exports === 'object' && !Array.isArray(pkg.exports)
      ? (pkg.exports as Record<string, unknown>)
      : {}
  const mergedPkg: Record<string, unknown> = {
    ...pkg,
    name: typeof pkg.name === 'string' && pkg.name.startsWith('dsh-app-') ? pkg.name : packageName,
    version: manifest.version || (typeof pkg.version === 'string' ? pkg.version : '0.1.0'),
    type: 'module',
    description: manifest.description || (typeof pkg.description === 'string' ? pkg.description : manifest.name),
    exports: {
      '.': './plugin-host.js',
      './client': './plugin-client.js',
      './icon': `./${manifest.icon || 'icon.svg'}`,
      './locale/*.json': './locale/*.json',
      './package.json': './package.json',
      ...existingExports,
    },
    dsh: {
      manifestVersion: 1,
      bundle: {
        patch: './cordis.patch.yml',
        platforms: ['darwin'],
      },
      client: {
        platform: 'web',
        immediately: true,
        inject: [
          '@deepseek-ai/dsh-client-ui-slots',
          '@deepseek-ai/dsh-client-locale',
          '@deepseek-ai/dsh-typert-registry',
        ],
      },
      ...(pkg.dsh && typeof pkg.dsh === 'object' && !Array.isArray(pkg.dsh)
        ? (pkg.dsh as Record<string, unknown>)
        : {}),
    },
  }
  writeFileSync(pkgPath, JSON.stringify(mergedPkg, null, 2) + '\n', 'utf8')

  // 2. cordis.patch.yml (single-row isolation: NEVER duplicate `app-center` or base rows)
  const patchPath = join(appDir, 'cordis.patch.yml')
  if (!existsSync(patchPath)) {
    const patchContent = [
      '- insert:',
      `    - id: app-${manifest.id}`,
      `      name: ${packageName}`,
      '',
    ].join('\n')
    writeFileSync(patchPath, patchContent, 'utf8')
  }

  // 3. plugin-host.js
  const hostEntryPath = join(appDir, 'plugin-host.js')
  if (!existsSync(hostEntryPath)) {
    const hostEntry = [
      "import { defineAppPluginHost } from 'dsh-app-center/app-plugin'",
      '',
      'export default defineAppPluginHost({',
      `  packageName: ${JSON.stringify(packageName)},`,
      `  appId: ${JSON.stringify(manifest.id)},`,
      "  appDir: new URL('.', import.meta.url),",
      `  version: ${JSON.stringify(manifest.version || '0.1.0')},`,
      `  name: ${JSON.stringify(manifest.name)},`,
      '})',
      '',
    ].join('\n')
    writeFileSync(hostEntryPath, hostEntry, 'utf8')
  }

  // 4. plugin-client.js (uses Cordis DI `ctx.inject(['appCenterClient'], ...)`)
  const clientEntryPath = join(appDir, 'plugin-client.js')
  if (!existsSync(clientEntryPath)) {
    const clientEntry = [
      'window.__ModuleLoader__.load({',
      `  id: ${JSON.stringify(packageName)},`,
      '  factory() {',
      '    return {',
      "      inject: ['slots', 'locale'],",
      '      apply(ctx) {',
      "        if (typeof document === 'undefined' || document.documentElement.dataset.platform !== 'darwin') return;",
      "        ctx.inject?.(['appCenterClient'], (acCtx) => {",
      "          const client = acCtx.get?.('appCenterClient') ?? acCtx.appCenterClient;",
      "          if (typeof client?.registerAppPluginBundleConfig === 'function') {",
      '            acCtx.effect(() => client.registerAppPluginBundleConfig({',
      `              packageName: ${JSON.stringify(packageName)},`,
      `              appId: ${JSON.stringify(manifest.id)},`,
      `              title: ${JSON.stringify(manifest.name)},`,
      '            }));',
      '          }',
      '        });',
      '      },',
      '    };',
      '  },',
      '});',
      '',
    ].join('\n')
    writeFileSync(clientEntryPath, clientEntry, 'utf8')
  }

  // 5. locale/{zh,en}.json
  const localeDir = join(appDir, 'locale')
  mkdirSync(localeDir, { recursive: true })
  const zhPath = join(localeDir, 'zh.json')
  if (!existsSync(zhPath)) {
    writeFileSync(
      zhPath,
      JSON.stringify(
        {
          meta: {
            title: manifest.name,
            description: manifest.description || manifest.name,
          },
        },
        null,
        2,
      ) + '\n',
      'utf8',
    )
  }
  const enPath = join(localeDir, 'en.json')
  if (!existsSync(enPath)) {
    writeFileSync(
      enPath,
      JSON.stringify(
        {
          meta: {
            title: manifest.name,
            description: manifest.description || manifest.name,
          },
        },
        null,
        2,
      ) + '\n',
      'utf8',
    )
  }

  return { packageName }
}

async function listRegisteredBundleNames(pm: DshPluginManagerService): Promise<Set<string>> {
  const names = new Set<string>()
  const fn = pm.listBundles ?? pm.list
  if (typeof fn !== 'function') return names
  try {
    const raw = await fn.call(pm)
    const items = Array.isArray(raw)
      ? raw
      : raw && typeof raw === 'object' && Array.isArray((raw as { bundles?: unknown[] }).bundles)
        ? (raw as { bundles: unknown[] }).bundles
        : raw && typeof raw === 'object' && Array.isArray((raw as { items?: unknown[] }).items)
          ? (raw as { items: unknown[] }).items
          : []
    for (const item of items) {
      if (typeof item === 'string') {
        names.add(item)
      } else if (item && typeof item === 'object') {
        const rec = item as Record<string, unknown>
        if (typeof rec.name === 'string') names.add(rec.name)
        if (typeof rec.packageName === 'string') names.add(rec.packageName)
        if (typeof rec.package === 'string') names.add(rec.package)
        if (typeof rec.id === 'string') names.add(rec.id)
      }
    }
  } catch {
    // non-fatal
  }
  return names
}

/**
 * Registers a local/created/installed app directory with DSH's `pluginManager`
 * via `installBundle('link:' + appDir)`. Graceful no-op when `pluginManager` is absent.
 * NEVER mutates user profile `package.json` directly.
 */
export async function registerLocalAppBundleWithDsh(
  ctx: DshHostContext,
  appDir: string,
  manifest: AppManifestV2,
): Promise<{ registered: boolean; packageName: string; reason?: string }> {
  const { packageName } = ensureAppBundleScaffolding(appDir, manifest)
  const pm = getHostService<DshPluginManagerService>(ctx, 'pluginManager')
  if (!pm || typeof pm.installBundle !== 'function') {
    return { registered: false, packageName, reason: 'pluginManager-unavailable' }
  }
  const existing = await listRegisteredBundleNames(pm)
  if (existing.has(packageName)) {
    return { registered: true, packageName, reason: 'already-registered' }
  }
  try {
    await pm.installBundle(`link:${resolve(appDir)}`)
    return { registered: true, packageName }
  } catch (err) {
    console.warn(`[dsh-app-center] pluginManager.installBundle failed for ${packageName}:`, err)
    return {
      registered: false,
      packageName,
      reason: err instanceof Error ? err.message : String(err),
    }
  }
}

/**
 * Removes an uninstalled app bundle from DSH's `pluginManager` if registered.
 * Graceful no-op when `pluginManager` is absent.
 */
export async function unregisterAppBundleFromDsh(
  ctx: DshHostContext,
  packageName?: string,
): Promise<{ removed: boolean; reason?: string }> {
  const pkg = typeof packageName === 'string' ? packageName.trim() : ''
  if (!pkg) return { removed: false, reason: 'no-package-name' }
  const pm = getHostService<DshPluginManagerService>(ctx, 'pluginManager')
  if (!pm || typeof pm.removeBundle !== 'function') {
    return { removed: false, reason: 'pluginManager-unavailable' }
  }
  try {
    const existing = await listRegisteredBundleNames(pm)
    if (existing.size > 0 && !existing.has(pkg)) {
      return { removed: false, reason: 'not-registered' }
    }
    await pm.removeBundle(pkg)
    return { removed: true }
  } catch (err) {
    console.warn(`[dsh-app-center] pluginManager.removeBundle failed for ${pkg}:`, err)
    return {
      removed: false,
      reason: err instanceof Error ? err.message : String(err),
    }
  }
}
