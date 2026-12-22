/**
 * App Registry: manages ~/.dsh/app-center/apps/<appId>/, tokens.json (0600),
 * state.json (mode), app-sessions.json (build vs runtime tags), and session discovery.
 */
import { randomBytes, timingSafeEqual } from 'node:crypto'
import {
  chmodSync,
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  realpathSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  normalizeCapabilities,
  type ActiveBuildSummary,
  type AppCapabilities,
  type AppDetail,
  type AppFormFactor,
  type AppManifestV2,
  type AppSessionInfo,
  type AppSessionRole,
  type AppSummary,
  type CuaPolicy,
  type DefaultCuaPolicy,
  type PendingNavIntent,
  type UserMode,
} from '../shared/types.ts'
import type { LiveActivityTracker } from './live-activity.ts'
import {
  getHostService,
  type DshHostContext,
  type DshSessionController,
  type DshSessionListEntry,
  type DshSessionPersistence,
} from './types-dsh.ts'
import { findRunningAppPids, getBundlePath } from './packager.ts'

const APP_ID_PATTERN = /^[a-z0-9][a-z0-9-]{0,62}$/
const MAX_INLINE_ICON_BYTES = 64 * 1024
const MAX_INLINE_RASTER_ICON_BYTES = 512 * 1024
const MAX_STAT_CACHE_ENTRIES = 256

export interface SessionTagRecord {
  appId: string
  role: AppSessionRole
  presetId?: string
  title?: string
  initialPrompt?: string
  createdAt: string
}

const GENERIC_SESSION_TITLES = new Set([
  '构建与迭代会话',
  'APP 运行会话',
  'Untitled',
  'New Session',
  '新会话',
])

function isMeaningfulSessionTitle(title: unknown): title is string {
  if (typeof title !== 'string') return false
  const trimmed = title.trim()
  return trimmed.length > 0 && !GENERIC_SESSION_TITLES.has(trimmed)
}

function truncatePromptAsTitle(prompt?: string): string | undefined {
  const first = prompt?.trim().split(/\r?\n/)[0]?.trim()
  if (!first) return undefined
  return first.length > 36 ? `${first.slice(0, 36)}…` : first
}

export function isChildSessionEntry(entry: DshSessionListEntry): boolean {
  const origin = entry.origin ?? entry.header?.origin
  const parentId = entry.parentSessionId ?? entry.header?.parentSession
  return origin === 'subagent' || origin === 'side' || Boolean(parentId)
}

function isRunningSubagentOf(entry: DshSessionListEntry, parentSessionId: string): boolean {
  const origin = entry.origin ?? entry.header?.origin
  const parentId = entry.parentSessionId ?? entry.header?.parentSession
  return origin === 'subagent' && parentId === parentSessionId && Boolean(entry.running)
}

export interface HostStateFile {
  mode: UserMode | null
  defaultCuaPolicy?: DefaultCuaPolicy
  updatedAt?: string
}

export function deriveFormFactor(manifest: AppManifestV2): AppFormFactor {
  const runtime = manifest.runtime
  const trayEnabled = Boolean(runtime?.tray?.enabled)
  const floatingEnabled = Boolean(runtime?.floating?.enabled)
  const showOnLaunch = runtime?.window?.showOnLaunch !== false

  if (trayEnabled && !showOnLaunch) return 'tray'
  if (floatingEnabled && !showOnLaunch) return 'floating'
  if (trayEnabled && !runtime?.window) return 'tray'
  if (floatingEnabled) return 'floating'
  return 'window'
}

export function derivePrimaryShortcut(manifest: AppManifestV2): string | undefined {
  const hotkey = manifest.runtime?.hotkeys?.find(
    (item) => typeof item?.shortcut === 'string' && item.shortcut.trim().length > 0,
  )?.shortcut
  if (hotkey) return hotkey.trim()
  const floatingShortcut = manifest.runtime?.floating?.shortcut
  if (typeof floatingShortcut === 'string' && floatingShortcut.trim().length > 0) {
    return floatingShortcut.trim()
  }
  return undefined
}

export interface AppRegistryOptions {
  dataDir?: string
  applicationsDir?: string
  pluginRoot?: string
}

export function resolvePluginRoot(startDir?: string): string {
  let current = startDir
    ? resolve(startDir)
    : dirname(fileURLToPath(import.meta.url))
  for (let i = 0; i < 6; i += 1) {
    const pkgPath = join(current, 'package.json')
    if (existsSync(pkgPath)) {
      try {
        const parsed = JSON.parse(readFileSync(pkgPath, 'utf8'))
        if (parsed?.name === 'dsh-app-center') {
          return current
        }
      } catch {
        // continue climbing
      }
    }
    const parent = dirname(current)
    if (parent === current) break
    current = parent
  }
  return resolve(dirname(fileURLToPath(import.meta.url)))
}

export function isValidAppId(appId: string): boolean {
  return typeof appId === 'string' && APP_ID_PATTERN.test(appId)
}

function normalizePathSafe(p: string): string {
  const abs = resolve(p)
  try {
    return existsSync(abs) ? realpathSync(abs) : abs
  } catch {
    return abs
  }
}

function pathMatchesAppDir(cwd: string | undefined, appDirReal: string): boolean {
  if (!cwd) return false
  const cwdReal = normalizePathSafe(cwd)
  return cwdReal === appDirReal || cwdReal.startsWith(appDirReal + sep)
}

function writeJsonFile(filePath: string, data: unknown, mode?: number): void {
  mkdirSync(dirname(filePath), { recursive: true })
  const text = JSON.stringify(data, null, 2) + '\n'
  writeFileSync(filePath, text, { encoding: 'utf8', mode })
  if (mode !== undefined) {
    try {
      chmodSync(filePath, mode)
    } catch {
      // ignore on platforms without chmod support
    }
  }
}

function readJsonFile<T>(filePath: string, fallback: T): T {
  if (!existsSync(filePath)) return fallback
  try {
    return JSON.parse(readFileSync(filePath, 'utf8')) as T
  } catch {
    return fallback
  }
}

function slugifyAppId(input: string): string {
  const ascii = input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32)
  if (ascii.length >= 2 && APP_ID_PATTERN.test(ascii)) {
    return ascii
  }
  const suffix = `${Date.now().toString(36)}-${randomBytes(2).toString('hex')}`
  return `app-${suffix}`
}

function deriveAppDisplayName(idea: string, explicitName?: string): string {
  const trimmedName = explicitName?.trim()
  if (trimmedName) return trimmedName.slice(0, 60)
  const firstLine = idea
    .trim()
    .split(/\r?\n/)[0]
    ?.replace(/^[「『"']|[」』"']$/g, '')
    .trim()
  if (!firstLine) return '新建 APP'
  return firstLine.length > 24 ? `${firstLine.slice(0, 24)}…` : firstLine
}

function toEpochMs(val: string | number | undefined): number {
  if (typeof val === 'number' && Number.isFinite(val)) return val
  if (typeof val === 'string') {
    const parsed = Date.parse(val)
    if (Number.isFinite(parsed)) return parsed
  }
  return 0
}

export class AppRegistry {
  readonly dataDir: string
  readonly appsDir: string
  readonly applicationsDir: string
  readonly pluginRoot: string

  private readonly statePath: string
  private readonly tokensPath: string
  private readonly sessionsPath: string
  private readonly pendingNavPath: string
  private readonly statCache = new Map<string, string | null>()

  constructor(options?: AppRegistryOptions) {
    this.dataDir = resolve(
      options?.dataDir ??
        process.env.DSH_APP_CENTER_DIR ??
        join(homedir(), '.dsh', 'app-center'),
    )
    this.appsDir = join(this.dataDir, 'apps')
    this.applicationsDir = resolve(
      options?.applicationsDir ??
        process.env.DSH_APP_CENTER_APPLICATIONS_DIR ??
        join(homedir(), 'Applications'),
    )
    this.pluginRoot = resolve(options?.pluginRoot ?? resolvePluginRoot())
    this.statePath = join(this.dataDir, 'state.json')
    this.tokensPath = join(this.dataDir, 'tokens.json')
    this.sessionsPath = join(this.dataDir, 'app-sessions.json')
    this.pendingNavPath = join(this.dataDir, 'pending-nav.json')
  }

  ensureDataDirs(): void {
    mkdirSync(this.dataDir, { recursive: true })
    mkdirSync(this.appsDir, { recursive: true })
  }

  getAppDir(appId: string): string {
    if (!isValidAppId(appId)) {
      throw new Error(`Invalid appId: "${appId}"`)
    }
    return join(this.appsDir, appId)
  }

  /* ---------------- Mode & Global Policy State ---------------- */

  private readHostState(): HostStateFile {
    return readJsonFile<HostStateFile>(this.statePath, { mode: null, defaultCuaPolicy: 'ask' })
  }

  getMode(): UserMode | null {
    const state = this.readHostState()
    if (state.mode === 'ordinary' || state.mode === 'professional') {
      return state.mode
    }
    return null
  }

  setMode(mode: UserMode): UserMode {
    if (mode !== 'ordinary' && mode !== 'professional') {
      throw new Error(`Invalid mode: "${String(mode)}"`)
    }
    this.ensureDataDirs()
    const prev = this.readHostState()
    writeJsonFile(this.statePath, {
      ...prev,
      mode,
      updatedAt: new Date().toISOString(),
    })
    return mode
  }

  getDefaultCuaPolicy(): DefaultCuaPolicy {
    const state = this.readHostState()
    return state.defaultCuaPolicy === 'deny' ? 'deny' : 'ask'
  }

  setDefaultCuaPolicy(policy: DefaultCuaPolicy): DefaultCuaPolicy {
    if (policy !== 'ask' && policy !== 'deny') {
      throw new Error(`Invalid defaultCuaPolicy: "${String(policy)}"`)
    }
    this.ensureDataDirs()
    const prev = this.readHostState()
    writeJsonFile(this.statePath, {
      ...prev,
      defaultCuaPolicy: policy,
      updatedAt: new Date().toISOString(),
    })
    return policy
  }

  /* ---------------- Cross-Window Pending Navigation Intents ---------------- */

  writePendingNav(nav: Omit<PendingNavIntent, 'createdAt'>): PendingNavIntent {
    this.ensureDataDirs()
    const record: PendingNavIntent = {
      ...nav,
      createdAt: new Date().toISOString(),
    }
    writeJsonFile(this.pendingNavPath, record)
    return record
  }

  peekPendingNav(): PendingNavIntent | null {
    const raw = readJsonFile<PendingNavIntent | null>(this.pendingNavPath, null)
    if (!raw || typeof raw !== 'object' || typeof raw.view !== 'string') return null
    const ageMs = Date.now() - toEpochMs(raw.createdAt)
    if (ageMs > 5 * 60_000) {
      try {
        rmSync(this.pendingNavPath, { force: true })
      } catch {
        // ignore
      }
      return null
    }
    return raw
  }

  consumePendingNav(): PendingNavIntent | null {
    const nav = this.peekPendingNav()
    if (existsSync(this.pendingNavPath)) {
      try {
        rmSync(this.pendingNavPath, { force: true })
      } catch {
        // ignore
      }
    }
    return nav
  }

  /* ---------------- Per-App Bridge Tokens (0600) ---------------- */

  private readTokens(): Record<string, string> {
    return readJsonFile<Record<string, string>>(this.tokensPath, {})
  }

  private writeTokens(tokens: Record<string, string>): void {
    this.ensureDataDirs()
    writeJsonFile(this.tokensPath, tokens, 0o600)
  }

  getOrCreateToken(appId: string): string {
    if (!isValidAppId(appId)) {
      throw new Error(`Invalid appId: "${appId}"`)
    }
    const tokens = this.readTokens()
    const existing = tokens[appId]
    if (typeof existing === 'string' && existing.length >= 32) {
      return existing
    }
    const generated = randomBytes(32).toString('base64url')
    tokens[appId] = generated
    this.writeTokens(tokens)
    return generated
  }

  verifyToken(appId: string, candidateToken: string): boolean {
    if (!isValidAppId(appId) || typeof candidateToken !== 'string' || !candidateToken) {
      return false
    }
    const tokens = this.readTokens()
    const expected = tokens[appId]
    if (typeof expected !== 'string' || !expected) {
      return false
    }
    const expectedBuf = Buffer.from(expected, 'utf8')
    const candidateBuf = Buffer.from(candidateToken, 'utf8')
    if (expectedBuf.length !== candidateBuf.length) {
      return false
    }
    return timingSafeEqual(expectedBuf, candidateBuf)
  }

  /* ---------------- Manifest Read / Write ---------------- */

  readManifest(appId: string): AppManifestV2 | null {
    if (!isValidAppId(appId)) return null
    const manifestPath = join(this.appsDir, appId, 'app.json')
    if (!existsSync(manifestPath)) return null
    try {
      const raw = JSON.parse(readFileSync(manifestPath, 'utf8')) as Partial<AppManifestV2>
      if (!raw || typeof raw !== 'object') return null
      const schemaVersion = raw.schemaVersion === 2 ? 2 : 1
      return {
        schemaVersion,
        id: typeof raw.id === 'string' && isValidAppId(raw.id) ? raw.id : appId,
        name: typeof raw.name === 'string' && raw.name.trim() ? raw.name.trim() : appId,
        description: typeof raw.description === 'string' ? raw.description : '',
        version: typeof raw.version === 'string' && raw.version.trim() ? raw.version.trim() : '0.1.0',
        icon: typeof raw.icon === 'string' && raw.icon.trim() ? raw.icon.trim() : 'icon.svg',
        createdAt: raw.createdAt,
        updatedAt: raw.updatedAt,
        mode: raw.mode === 'ordinary' || raw.mode === 'professional' ? raw.mode : undefined,
        runtime: raw.runtime ?? {
          type: 'native-shell',
          entry: 'ui/index.html',
          window: { width: 960, height: 680, showOnLaunch: true },
        },
        capabilities: normalizeCapabilities(raw.capabilities),
        permissions: {
          cuaPolicy:
            raw.permissions?.cuaPolicy === 'allow_always' ||
            raw.permissions?.cuaPolicy === 'deny'
              ? raw.permissions.cuaPolicy
              : 'ask',
        },
      }
    } catch {
      return null
    }
  }

  writeManifest(appId: string, manifest: AppManifestV2): AppManifestV2 {
    const appDir = this.getAppDir(appId)
    mkdirSync(appDir, { recursive: true })
    const now = new Date().toISOString()
    const normalized: AppManifestV2 = {
      ...manifest,
      schemaVersion: 2,
      id: appId,
      capabilities: normalizeCapabilities(manifest.capabilities),
      permissions: {
        cuaPolicy: manifest.permissions?.cuaPolicy ?? 'ask',
      },
      createdAt: manifest.createdAt ?? now,
      updatedAt: now,
    }
    writeJsonFile(join(appDir, 'app.json'), normalized)
    return normalized
  }

  listAppIds(): string[] {
    if (!existsSync(this.appsDir)) return []
    const entries = readdirSync(this.appsDir, { withFileTypes: true })
    const ids: string[] = []
    for (const entry of entries) {
      if (!entry.isDirectory()) continue
      if (!isValidAppId(entry.name)) continue
      if (existsSync(join(this.appsDir, entry.name, 'app.json'))) {
        ids.push(entry.name)
      }
    }
    return ids.sort()
  }

  /* ---------------- Draft Creation ---------------- */

  createDraftApp(params: {
    idea: string
    name?: string
    mode?: UserMode
  }): { appId: string; appDir: string; manifest: AppManifestV2; appToken: string } {
    this.ensureDataDirs()
    const displayName = deriveAppDisplayName(params.idea, params.name)
    let baseId = slugifyAppId(params.name?.trim() || displayName)
    let appId = baseId
    let attempt = 2
    while (existsSync(join(this.appsDir, appId))) {
      appId = `${baseId.slice(0, 50)}-${attempt}`
      attempt += 1
    }

    const appDir = this.getAppDir(appId)
    mkdirSync(appDir, { recursive: true })

    // Copy starter template files from templates/app/
    const templateDir = join(this.pluginRoot, 'templates', 'app')
    if (existsSync(templateDir)) {
      cpSync(templateDir, appDir, { recursive: true, force: true })
    }

    // Copy latest SDK, type definitions & built-in UI Web Components into <appDir>/sdk/ if available
    for (const sdkFile of [
      'dsh-app-sdk.js',
      'dsh-app-sdk.mjs',
      'dsh-app-sdk.d.ts',
      'dsh-ui.css',
      'dsh-ui.js',
      'dsh-quick-edit.js',
    ]) {
      const sdkSrc = join(this.pluginRoot, 'sdk', sdkFile)
      if (existsSync(sdkSrc)) {
        const sdkDestDir = join(appDir, 'sdk')
        mkdirSync(sdkDestDir, { recursive: true })
        cpSync(sdkSrc, join(sdkDestDir, sdkFile), { force: true })
      }
    }

    const now = new Date().toISOString()
    const manifest: AppManifestV2 = {
      schemaVersion: 2,
      id: appId,
      name: displayName,
      description: params.idea.trim().slice(0, 200),
      version: '0.1.0',
      icon: 'icon.svg',
      createdAt: now,
      updatedAt: now,
      mode: params.mode ?? this.getMode() ?? 'ordinary',
      runtime: {
        type: 'native-shell',
        entry: 'ui/index.html',
        window: {
          width: 960,
          height: 680,
          minWidth: 520,
          minHeight: 400,
          resizable: true,
          showOnLaunch: true,
          title: displayName,
        },
        floating: {
          enabled: false,
          entry: 'ui/floating.html',
          width: 360,
          height: 240,
          alwaysOnTop: true,
        },
        tray: {
          enabled: false,
          tooltip: displayName,
          hideOnClose: true,
        },
        hotkeys: [],
      },
      capabilities: normalizeCapabilities({
        agent: true,
        workspace: true,
      }),
      permissions: {
        cuaPolicy: 'ask',
      },
    }

    const saved = this.writeManifest(appId, manifest)
    const appToken = this.getOrCreateToken(appId)
    return { appId, appDir, manifest: saved, appToken }
  }

  /* ---------------- Capabilities & CUA Policy ---------------- */

  updateCapabilities(
    appId: string,
    patch: Partial<AppCapabilities>,
    cuaPolicy?: CuaPolicy,
  ): AppManifestV2 {
    const manifest = this.readManifest(appId)
    if (!manifest) {
      throw new Error(`App not found: "${appId}"`)
    }
    const mergedCaps: AppCapabilities = {
      ...normalizeCapabilities(manifest.capabilities),
      ...patch,
    }
    const nextManifest: AppManifestV2 = {
      ...manifest,
      capabilities: mergedCaps,
      permissions: {
        cuaPolicy: cuaPolicy ?? manifest.permissions?.cuaPolicy ?? 'ask',
      },
    }
    return this.writeManifest(appId, nextManifest)
  }

  setCuaPolicy(appId: string, policy: CuaPolicy): void {
    const manifest = this.readManifest(appId)
    if (!manifest) return
    this.writeManifest(appId, {
      ...manifest,
      permissions: {
        cuaPolicy: policy,
      },
    })
  }

  /* ---------------- Session Role Tags & Discovery ---------------- */

  private readSessionTags(): Record<string, SessionTagRecord> {
    return readJsonFile<Record<string, SessionTagRecord>>(this.sessionsPath, {})
  }

  private writeSessionTags(tags: Record<string, SessionTagRecord>): void {
    this.ensureDataDirs()
    writeJsonFile(this.sessionsPath, tags)
  }

  tagSession(
    sessionId: string,
    appId: string,
    role: AppSessionRole,
    presetId?: string,
    meta?: { title?: string; initialPrompt?: string },
  ): void {
    if (!sessionId || !isValidAppId(appId)) return
    const tags = this.readSessionTags()
    const prev = tags[sessionId]
    tags[sessionId] = {
      appId,
      role,
      presetId: presetId ?? prev?.presetId,
      title: meta?.title?.trim() || prev?.title,
      initialPrompt: meta?.initialPrompt?.trim() || prev?.initialPrompt,
      createdAt: prev?.createdAt ?? new Date().toISOString(),
    }
    this.writeSessionTags(tags)
  }

  getSessionTag(sessionId: string): SessionTagRecord | null {
    if (!sessionId) return null
    const tags = this.readSessionTags()
    return tags[sessionId] ?? null
  }

  private async resolveSessionCwd(
    entry: DshSessionListEntry,
    persistence?: DshSessionPersistence,
  ): Promise<string | undefined> {
    const direct = entry.cwd ?? entry.header?.cwd
    if (typeof direct === 'string' && direct.trim()) return direct

    const sid = entry.id ?? entry.sessionId
    if (!sid || !persistence?.stat) return undefined
    if (this.statCache.has(sid)) {
      return this.statCache.get(sid) ?? undefined
    }
    try {
      const st = await persistence.stat(sid)
      const resolved = st?.cwd ?? st?.header?.cwd ?? null
      if (this.statCache.size >= MAX_STAT_CACHE_ENTRIES) {
        const firstKey = this.statCache.keys().next().value
        if (firstKey !== undefined) this.statCache.delete(firstKey)
      }
      this.statCache.set(sid, resolved)
      return resolved ?? undefined
    } catch {
      return undefined
    }
  }

  async discoverAllHostSessions(
    ctx?: DshHostContext,
    signal?: AbortSignal,
  ): Promise<DshSessionListEntry[]> {
    if (!ctx) return []
    const controller = getHostService<DshSessionController>(ctx, 'sessionController')
    if (!controller?.list) return []
    const effectiveSignal = signal ?? new AbortController().signal
    try {
      const raw = await controller.list({}, effectiveSignal)
      if (Array.isArray(raw)) return raw
      if (raw && typeof raw === 'object') {
        if (Array.isArray(raw.sessions)) return raw.sessions
        if (Array.isArray(raw.items)) return raw.items
      }
      return []
    } catch {
      return []
    }
  }

  async listSessionsForApp(
    appId: string,
    ctx?: DshHostContext,
    prefetchedSessions?: DshSessionListEntry[],
  ): Promise<{ build: AppSessionInfo[]; runtime: AppSessionInfo[] }> {
    const appDirReal = normalizePathSafe(this.getAppDir(appId))
    const tags = this.readSessionTags()
    const persistence = ctx
      ? getHostService<DshSessionPersistence>(ctx, 'sessionPersistence')
      : undefined
    const hostSessions = prefetchedSessions ?? (await this.discoverAllHostSessions(ctx))

    const seen = new Set<string>()
    const build: AppSessionInfo[] = []
    const runtime: AppSessionInfo[] = []

    for (const entry of hostSessions) {
      if (isChildSessionEntry(entry)) continue
      const sid = entry.id ?? entry.sessionId
      if (!sid || seen.has(sid)) continue
      const tag = tags[sid]
      const cwd = await this.resolveSessionCwd(entry, persistence)
      const matchesApp = tag?.appId === appId || pathMatchesAppDir(cwd, appDirReal)
      if (!matchesApp) continue

      seen.add(sid)
      const agentPreset = entry.agentPreset ?? entry.preset ?? entry.header?.agentPreset ?? tag?.presetId
      const role: AppSessionRole =
        tag?.role ??
        (typeof agentPreset === 'string' && agentPreset.startsWith('app-center-')
          ? 'build'
          : 'build')

      const dshTitle =
        (isMeaningfulSessionTitle(entry.title) ? entry.title.trim() : undefined) ||
        (isMeaningfulSessionTitle(entry.name) ? entry.name.trim() : undefined) ||
        (isMeaningfulSessionTitle(entry.header?.title) ? entry.header?.title.trim() : undefined)

      const resolvedTitle =
        dshTitle ||
        (isMeaningfulSessionTitle(tag?.title) ? tag.title.trim() : undefined) ||
        truncatePromptAsTitle(tag?.initialPrompt) ||
        (role === 'runtime' ? 'APP 运行会话' : '构建与迭代会话')

      const info: AppSessionInfo = {
        id: sid,
        title: resolvedTitle,
        initialPrompt: tag?.initialPrompt,
        role,
        running: Boolean(entry.running),
        cwd,
        agentPreset,
        createdAt: entry.createdAt ?? entry.header?.createdAt ?? tag?.createdAt,
        updatedAt: entry.updatedAt ?? entry.header?.updatedAt ?? tag?.createdAt,
      }

      if (role === 'runtime') runtime.push(info)
      else build.push(info)
    }

    // Include any tagged sessions not returned by sessionController.list() (e.g. cold or mocked)
    for (const [sid, tag] of Object.entries(tags)) {
      if (tag.appId !== appId || seen.has(sid)) continue
      const info: AppSessionInfo = {
        id: sid,
        title:
          (isMeaningfulSessionTitle(tag.title) ? tag.title.trim() : undefined) ||
          truncatePromptAsTitle(tag.initialPrompt) ||
          (tag.role === 'runtime' ? 'APP 运行会话' : '构建与迭代会话'),
        initialPrompt: tag.initialPrompt,
        role: tag.role,
        running: false,
        cwd: appDirReal,
        agentPreset: tag.presetId,
        createdAt: tag.createdAt,
        updatedAt: tag.createdAt,
      }
      if (tag.role === 'runtime') runtime.push(info)
      else build.push(info)
    }

    const byUpdatedDesc = (a: AppSessionInfo, b: AppSessionInfo) =>
      toEpochMs(b.updatedAt) - toEpochMs(a.updatedAt)
    build.sort(byUpdatedDesc)
    runtime.sort(byUpdatedDesc)
    return { build, runtime }
  }

  private readIconPreview(
    appDir: string,
    iconFile: string,
  ): { iconSvg?: string; iconDataUrl?: string } {
    const appDirReal = normalizePathSafe(appDir)

    const tryReadSvg = (relPath: string): string | undefined => {
      if (!relPath.toLowerCase().endsWith('.svg')) return undefined
      const iconPath = resolve(appDir, relPath)
      if (!pathMatchesAppDir(iconPath, appDirReal) || !existsSync(iconPath)) return undefined
      try {
        const st = statSync(iconPath)
        if (!st.isFile() || st.size > MAX_INLINE_ICON_BYTES) return undefined
        const content = readFileSync(iconPath, 'utf8')
        if (!content.includes('<svg') || /<script\b/i.test(content)) return undefined
        return content
      } catch {
        return undefined
      }
    }

    const tryReadRasterDataUrl = (relPath: string): string | undefined => {
      const lower = relPath.toLowerCase()
      let mime: string | null = null
      if (lower.endsWith('.png')) mime = 'image/png'
      else if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) mime = 'image/jpeg'
      else if (lower.endsWith('.webp')) mime = 'image/webp'
      if (!mime) return undefined

      const iconPath = resolve(appDir, relPath)
      if (!pathMatchesAppDir(iconPath, appDirReal) || !existsSync(iconPath)) return undefined
      try {
        const st = statSync(iconPath)
        if (!st.isFile() || st.size === 0 || st.size > MAX_INLINE_RASTER_ICON_BYTES) return undefined
        const b64 = readFileSync(iconPath).toString('base64')
        return `data:${mime};base64,${b64}`
      } catch {
        return undefined
      }
    }

    const declaredSvg = tryReadSvg(iconFile)
    if (declaredSvg) return { iconSvg: declaredSvg }

    const declaredRaster = tryReadRasterDataUrl(iconFile)
    if (declaredRaster) return { iconDataUrl: declaredRaster }

    // Fallback: if manifest icon was missing/unreadable, check sibling icon.png or icon.svg
    const fallbackPng = tryReadRasterDataUrl('icon.png')
    if (fallbackPng) return { iconDataUrl: fallbackPng }
    const fallbackSvg = tryReadSvg('icon.svg')
    if (fallbackSvg) return { iconSvg: fallbackSvg }

    return {}
  }

  private buildSummary(
    manifest: AppManifestV2,
    sessions: { build: AppSessionInfo[]; runtime: AppSessionInfo[] },
  ): AppSummary {
    const appDir = this.getAppDir(manifest.id)
    const bundlePath = getBundlePath(manifest.name, manifest.id, this.applicationsDir)
    const bundleInstalled = existsSync(bundlePath)
    const running = bundleInstalled ? findRunningAppPids(manifest.id, bundlePath).length > 0 : false
    const runningSessionCount =
      sessions.build.filter((s) => s.running).length +
      sessions.runtime.filter((s) => s.running).length

    const { iconSvg, iconDataUrl } = this.readIconPreview(appDir, manifest.icon)
    const fallbackTime = new Date(0).toISOString()
    return {
      id: manifest.id,
      name: manifest.name,
      description: manifest.description,
      version: manifest.version,
      icon: manifest.icon,
      iconSvg,
      iconDataUrl,
      appDir,
      bundlePath,
      bundleInstalled,
      running,
      runtimeType: manifest.runtime?.type === 'custom' ? 'custom' : 'native-shell',
      formFactor: deriveFormFactor(manifest),
      primaryShortcut: derivePrimaryShortcut(manifest),
      capabilities: normalizeCapabilities(manifest.capabilities),
      cuaPolicy: manifest.permissions?.cuaPolicy ?? 'ask',
      mode: manifest.mode,
      createdAt: manifest.createdAt ?? fallbackTime,
      updatedAt: manifest.updatedAt ?? manifest.createdAt ?? fallbackTime,
      buildSessionCount: sessions.build.length,
      runtimeSessionCount: sessions.runtime.length,
      runningSessionCount,
    }
  }

  async countActiveSubagents(
    parentSessionId: string,
    ctx?: DshHostContext,
    signal?: AbortSignal,
  ): Promise<number> {
    if (!parentSessionId || !ctx) return 0
    const hostSessions = await this.discoverAllHostSessions(ctx, signal)
    let count = 0
    for (const entry of hostSessions) {
      if (isRunningSubagentOf(entry, parentSessionId)) {
        count += 1
      }
    }
    return count
  }

  async listActiveBuilds(
    ctx?: DshHostContext,
    prefetchedSessions?: DshSessionListEntry[],
    liveActivity?: LiveActivityTracker,
  ): Promise<ActiveBuildSummary[]> {
    const ids = this.listAppIds()
    if (ids.length === 0) return []
    const hostSessions = prefetchedSessions ?? (await this.discoverAllHostSessions(ctx))
    const active: ActiveBuildSummary[] = []
    for (const id of ids) {
      const manifest = this.readManifest(id)
      if (!manifest) continue
      const sessions = await this.listSessionsForApp(id, ctx, hostSessions)
      for (const s of sessions.build) {
        if (!s.running) continue
        const updatedIso =
          typeof s.updatedAt === 'number'
            ? new Date(s.updatedAt).toISOString()
            : typeof s.updatedAt === 'string'
              ? s.updatedAt
              : undefined
        const snap = liveActivity
          ? liveActivity.snapshot(s.id, { running: true, activeSubagents: 0, pendingInput: [] })
          : undefined
        active.push({
          appId: manifest.id,
          appName: manifest.name,
          sessionId: s.id,
          title: s.title,
          initialPrompt: s.initialPrompt,
          running: true,
          phase: snap?.phase,
          detail: snap?.detail,
          updatedAt: updatedIso,
        })
      }
    }
    active.sort((a, b) => toEpochMs(b.updatedAt) - toEpochMs(a.updatedAt))
    return active
  }

  async listAppSummaries(ctx?: DshHostContext): Promise<AppSummary[]> {
    const ids = this.listAppIds()
    if (ids.length === 0) return []
    const hostSessions = await this.discoverAllHostSessions(ctx)
    const summaries: AppSummary[] = []
    for (const id of ids) {
      const manifest = this.readManifest(id)
      if (!manifest) continue
      const sessions = await this.listSessionsForApp(id, ctx, hostSessions)
      summaries.push(this.buildSummary(manifest, sessions))
    }
    summaries.sort((a, b) => toEpochMs(b.updatedAt) - toEpochMs(a.updatedAt))
    return summaries
  }

  async getAppDetail(appId: string, ctx?: DshHostContext): Promise<AppDetail | null> {
    const manifest = this.readManifest(appId)
    if (!manifest) return null
    const sessions = await this.listSessionsForApp(appId, ctx)
    const app = this.buildSummary(manifest, sessions)
    return { app, manifest, sessions }
  }

  /* ---------------- Deletion ---------------- */

  deleteAppRecord(appId: string, options?: { removeFiles?: boolean }): { bundlePath?: string } {
    const manifest = this.readManifest(appId)
    const bundlePath = manifest
      ? getBundlePath(manifest.name, manifest.id, this.applicationsDir)
      : undefined

    // Remove token
    const tokens = this.readTokens()
    if (Object.hasOwn(tokens, appId)) {
      delete tokens[appId]
      this.writeTokens(tokens)
    }

    // Remove session tags for this app
    const tags = this.readSessionTags()
    let tagsChanged = false
    for (const [sid, rec] of Object.entries(tags)) {
      if (rec.appId === appId) {
        delete tags[sid]
        tagsChanged = true
      }
    }
    if (tagsChanged) {
      this.writeSessionTags(tags)
    }

    // Optionally remove source directory
    if (options?.removeFiles) {
      const appDir = this.getAppDir(appId)
      if (existsSync(appDir)) {
        rmSync(appDir, { recursive: true, force: true })
      }
    }

    return { bundlePath }
  }
}
