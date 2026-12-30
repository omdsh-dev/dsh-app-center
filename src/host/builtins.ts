/**
 * Built-in Recommended Apps Catalog (`<pluginRoot>/builtin-apps/`).
 *
 * Discovers bundled flagship apps (e.g. `knowledge-studio`, `paper-reader`),
 * computes installed/update status against AppRegistry, and installs or upgrades
 * them cleanly into `~/.dsh/app-center/apps/<appId>`.
 */
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  utimesSync,
} from 'node:fs'
import { join, relative, resolve, sep } from 'node:path'
import {
  deriveHasMainView,
  normalizeAppSettingsSchema,
  normalizeCapabilities,
  normalizeProvidesConfig,
  resolveDisplayMode,
  type AppDisplayMode,
  type AppManifestV2,
  type BuiltinAppCatalogItem,
} from '../shared/types.ts'
import {
  getBundlePath,
  packageApp,
  quitRunningApp,
  runAppBuildIfPresent,
  syncSdkFiles,
  uninstallBundle,
} from './packager.ts'
import { isValidAppId, type AppRegistry } from './registry.ts'

const MAX_INLINE_ICON_BYTES = 128 * 1024
const MAX_INLINE_RASTER_BYTES = 512 * 1024

export function compareSemver(a: string, b: string): number {
  const parse = (v: string): [number, number, number, string] => {
    const clean = String(v || '0.0.0').trim().replace(/^v/i, '')
    const [core, pre = ''] = clean.split('-', 2)
    const parts = core.split('.').map((n) => {
      const num = Number.parseInt(n, 10)
      return Number.isFinite(num) && num >= 0 ? num : 0
    })
    return [parts[0] ?? 0, parts[1] ?? 0, parts[2] ?? 0, pre]
  }
  const pa = parse(a)
  const pb = parse(b)
  for (let i = 0; i < 3; i += 1) {
    if (pa[i] !== pb[i]) return (pa[i] as number) - (pb[i] as number)
  }
  if (pa[3] === pb[3]) return 0
  if (!pa[3]) return 1
  if (!pb[3]) return -1
  return pa[3] > pb[3] ? 1 : -1
}

function readBuiltinIconPreview(
  dir: string,
  iconFile?: string,
): { iconSvg?: string; iconDataUrl?: string } {
  const absDir = resolve(dir)
  const readSvg = (rel: string): string | undefined => {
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
  const readRaster = (rel: string): string | undefined => {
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

  if (iconFile) {
    const svg = readSvg(iconFile)
    if (svg) return { iconSvg: svg }
    const raster = readRaster(iconFile)
    if (raster) return { iconDataUrl: raster }
  }
  const fbSvg = readSvg('icon.svg')
  if (fbSvg) return { iconSvg: fbSvg }
  const fbPng = readRaster('icon.png')
  if (fbPng) return { iconDataUrl: fbPng }
  return {}
}

export function getBuiltinAppsRoot(pluginRoot: string): string {
  return join(resolve(pluginRoot), 'builtin-apps')
}

export function getPackageAppsRoot(pluginRoot: string): string {
  return join(resolve(pluginRoot), 'packages', 'apps')
}

export function resolveBuiltinAppDir(pluginRoot: string, builtinId: string): string | null {
  if (!isValidAppId(builtinId)) return null
  const legacyDir = join(getBuiltinAppsRoot(pluginRoot), builtinId)
  if (existsSync(join(legacyDir, 'app.json'))) return legacyDir
  const pkgAppDir = join(getPackageAppsRoot(pluginRoot), `dsh-app-${builtinId}`, 'app')
  if (existsSync(join(pkgAppDir, 'app.json'))) return pkgAppDir
  const directPkgDir = join(getPackageAppsRoot(pluginRoot), builtinId, 'app')
  if (existsSync(join(directPkgDir, 'app.json'))) return directPkgDir
  return null
}

export function readBuiltinAppManifest(
  pluginRoot: string,
  builtinId: string,
): { dir: string; manifest: AppManifestV2 } | null {
  const dir = resolveBuiltinAppDir(pluginRoot, builtinId)
  if (!dir) return null
  const manifestPath = join(dir, 'app.json')
  if (!existsSync(manifestPath)) return null
  try {
    const raw = JSON.parse(readFileSync(manifestPath, 'utf8')) as Partial<AppManifestV2>
    if (!raw || typeof raw !== 'object') return null
    const id = typeof raw.id === 'string' && isValidAppId(raw.id) ? raw.id : builtinId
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
      version: typeof raw.version === 'string' && raw.version.trim() ? raw.version.trim() : '1.0.0',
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
    return { dir, manifest }
  } catch {
    return null
  }
}

export function listBuiltinApps(registry: AppRegistry): BuiltinAppCatalogItem[] {
  const candidateIds = new Set<string>()
  const builtinsRoot = getBuiltinAppsRoot(registry.pluginRoot)
  if (existsSync(builtinsRoot)) {
    for (const entry of readdirSync(builtinsRoot, { withFileTypes: true })) {
      if (entry.isDirectory() && isValidAppId(entry.name)) {
        candidateIds.add(entry.name)
      }
    }
  }
  const pkgAppsRoot = getPackageAppsRoot(registry.pluginRoot)
  if (existsSync(pkgAppsRoot)) {
    for (const entry of readdirSync(pkgAppsRoot, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue
      const appId = entry.name.startsWith('dsh-app-') ? entry.name.slice('dsh-app-'.length) : entry.name
      if (isValidAppId(appId) && existsSync(join(pkgAppsRoot, entry.name, 'app', 'app.json'))) {
        candidateIds.add(appId)
      }
    }
  }
  if (candidateIds.size === 0) return []

  const installedIds = registry.listAppIds()
  const installedByBuiltinId = new Map<string, AppManifestV2>()
  for (const appId of installedIds) {
    const m = registry.readManifest(appId)
    if (!m) continue
    if (m.source?.kind === 'builtin' && m.source.builtinId) {
      installedByBuiltinId.set(m.source.builtinId, m)
    } else if (!installedByBuiltinId.has(m.id)) {
      installedByBuiltinId.set(m.id, m)
    }
  }

  const items: BuiltinAppCatalogItem[] = []
  for (const builtinId of candidateIds) {
    const loaded = readBuiltinAppManifest(registry.pluginRoot, builtinId)
    if (!loaded) continue
    const { dir, manifest } = loaded
    const installedManifest = installedByBuiltinId.get(builtinId) ?? installedByBuiltinId.get(manifest.id)
    const hasMainView = deriveHasMainView(manifest)
    const suggestedDisplayMode = resolveDisplayMode(manifest, false)
    const { iconSvg, iconDataUrl } = readBuiltinIconPreview(dir, manifest.icon)
    const primaryShortcut =
      manifest.runtime?.floating?.shortcut?.trim() ||
      manifest.runtime?.hotkeys?.[0]?.shortcut?.trim() ||
      undefined
    const installedVersion = installedManifest?.version
    const semverCmp = installedManifest
      ? compareSemver(manifest.version, installedVersion ?? '0.0.0')
      : 0
    const missingBundledMeta = Boolean(
      installedManifest &&
        semverCmp >= 0 &&
        installedManifest.source?.kind !== 'created' &&
        ((manifest.settings && manifest.settings.length > 0 && !(installedManifest.settings && installedManifest.settings.length > 0)) ||
          (manifest.packageName && !installedManifest.packageName)),
    )
    const hasUpdate = Boolean(
      installedManifest && (semverCmp > 0 || missingBundledMeta),
    )

    items.push({
      id: builtinId,
      name: manifest.name,
      description: manifest.description,
      version: manifest.version,
      ...(manifest.packageName ? { packageName: manifest.packageName } : {}),
      category: manifest.category,
      highlights: manifest.highlights,
      icon: manifest.icon,
      iconSvg,
      iconDataUrl,
      ...(primaryShortcut ? { primaryShortcut } : {}),
      capabilities: normalizeCapabilities(manifest.capabilities),
      hasMainView,
      suggestedDisplayMode,
      installed: Boolean(installedManifest),
      installedAppId: installedManifest?.id,
      installedVersion,
      hasUpdate,
    })
  }

  return items.sort((a, b) => a.id.localeCompare(b.id))
}

export interface InstallBuiltinOptions {
  displayMode?: AppDisplayMode
  overwrite?: boolean
  targetAppId?: string
  preserveDisplayMode?: boolean
  shellBinaryPath?: string
  skipCodesign?: boolean
}

export function installBuiltinApp(
  registry: AppRegistry,
  builtinId: string,
  options?: InstallBuiltinOptions,
): { appId: string; appDir: string; manifest: AppManifestV2 } {
  const loaded = readBuiltinAppManifest(registry.pluginRoot, builtinId)
  if (!loaded) {
    throw new Error(`Built-in app "${builtinId}" not found.`)
  }
  const { dir: srcDir, manifest: srcManifest } = loaded
  const appId = options?.targetAppId && isValidAppId(options.targetAppId)
    ? options.targetAppId
    : srcManifest.id
  const appDir = registry.getAppDir(appId)
  const existing = registry.readManifest(appId)

  if (existing && !options?.overwrite) {
    throw new Error(`App "${appId}" is already installed. Pass overwrite: true to reinstall or update.`)
  }

  registry.ensureDataDirs()
  mkdirSync(appDir, { recursive: true })

  // Copy all built-in app files while preserving user data folders (vault/, library/, data/) on overwrite
  const preserveDirs = new Set(['vault', 'library', 'data', '.dsh-feedback'])
  for (const entry of readdirSync(srcDir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.git') continue
    if (existing && preserveDirs.has(entry.name) && existsSync(join(appDir, entry.name))) {
      continue
    }
    const from = join(srcDir, entry.name)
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

  // Sync latest SDK files into <appDir>/sdk/
  syncSdkFiles(registry.pluginRoot, [join(appDir, 'sdk')])

  // Compile TS only if ui/dist/ is missing (built-in apps ship prebuilt ui/dist/main.js!).
  // If prebuilt dist exists, bump its mtime to now so incremental build checks recognize it as fresh.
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
        // best-effort mtime sync
      }
    }
  } else {
    runAppBuildIfPresent(appDir, { pluginRoot: registry.pluginRoot })
  }

  const hasMainView = deriveHasMainView(srcManifest)
  const defaultResolvedMode = resolveDisplayMode(srcManifest, false)
  const requestedMode = options?.displayMode
  let displayMode: AppDisplayMode
  if (!hasMainView) {
    displayMode =
      defaultResolvedMode === 'floating' || requestedMode === 'floating' ? 'floating' : 'app'
  } else if (
    requestedMode === 'sidebar' ||
    requestedMode === 'app' ||
    requestedMode === 'both' ||
    requestedMode === 'floating'
  ) {
    displayMode = requestedMode
  } else if (options?.preserveDisplayMode && existing?.displayMode) {
    displayMode = existing.displayMode
  } else {
    displayMode = defaultResolvedMode
  }

  const now = new Date().toISOString()
  const finalManifest: AppManifestV2 = {
    ...srcManifest,
    id: appId,
    name: existing?.name && options?.preserveDisplayMode ? existing.name : srcManifest.name,
    displayMode,
    hasMainView,
    source: {
      kind: 'builtin',
      builtinId,
      version: srcManifest.version,
      installedAt: existing?.source?.installedAt ?? existing?.createdAt ?? now,
      updatedAt: now,
    },
    permissions: {
      cuaPolicy: existing?.permissions?.cuaPolicy ?? srcManifest.permissions?.cuaPolicy ?? 'ask',
    },
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  }

  const saved = registry.writeManifest(appId, finalManifest)
  registry.registerDefaultHotkeysForApp(saved)
  const token = registry.getOrCreateToken(appId)
  const bundlePath = getBundlePath(saved.name, saved.id, registry.applicationsDir)

  if (displayMode === 'app' || displayMode === 'both') {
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
      shellBinaryPath: options?.shellBinaryPath,
      skipCodesign: options?.skipCodesign,
    })
  } else if (existsSync(bundlePath)) {
    try {
      quitRunningApp(saved.id, bundlePath)
    } catch {
      // ignore
    }
    uninstallBundle(bundlePath, registry.applicationsDir)
  }

  return { appId, appDir, manifest: saved }
}
