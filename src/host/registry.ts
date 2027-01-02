/**
 * App Registry: manages ~/.dsh/app-center/apps/<appId>/, tokens.json (0600),
 * state.json (mode), app-sessions.json (build vs runtime tags), and session discovery.
 */
import { spawnSync } from 'node:child_process'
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
import { RemoteError } from '@deepseek-ai/dsh-typert-protocol'
import {
  ALL_HOTKEY_INPUT_SOURCES,
  APP_CENTER_HUB_APP_ID,
  SYSTEM_HOTKEY_APP_ID,
  deriveHasMainView,
  normalizeAppSettingsSchema,
  normalizeCapabilities,
  normalizeLlmMaxConcurrency,
  normalizePluginScopes,
  normalizeProvidesConfig,
  resolveActionExposure,
  resolveDisplayMode,
  resolveHotkeyScope,
  type ActionExposureFlags,
  type ActionExposurePatch,
  type ActiveBuildSummary,
  type AppAllowedTarget,
  type AppCapabilities,
  type AppCapabilityPolicyOverride,
  type AppDetail,
  type AppDisplayMode,
  type AppFormFactor,
  type AppManifestV2,
  type AppModelsConfig,
  type AppPendingUpgradeInfo,
  type AppSessionInfo,
  type AppSessionRole,
  type AppSettingField,
  type AppSummary,
  type CallOtherAppsScope,
  type CuaPolicy,
  type DefaultCuaPolicy,
  type GlobalHotkeyAction,
  type GlobalHotkeyBinding,
  type HotkeyConflictInfo,
  type HotkeyInputSource,
  type HotkeyScope,
  type HotkeyWorkflowStep,
  type HotkeyWorkflowStepKind,
  type HubSessionItem,
  type ModelSelectionChoice,
  type PendingNavIntent,
  type PluginScopes,
  type ResolvedAppCapabilityPolicy,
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
import {
  findRunningAppPids,
  getBundlePath,
  packageApp,
  quitRunningApp,
  uninstallBundle,
} from './packager.ts'

const APP_ID_PATTERN = /^[a-z0-9][a-z0-9-]{0,62}$/
const MAX_INLINE_ICON_BYTES = 64 * 1024
const MAX_INLINE_RASTER_ICON_BYTES = 512 * 1024
const MAX_STAT_CACHE_ENTRIES = 256

export interface SessionTagRecord {
  appId: string
  role: AppSessionRole
  presetId?: string
  scopeKey?: string
  title?: string
  initialPrompt?: string
  hidden?: boolean
  delegated?: boolean
  cwd?: string
  preview?: string
  pinned?: boolean
  dismissed?: boolean
  messageCount?: number
  createdAt: string
  updatedAt?: string
}

const GENERIC_SESSION_TITLES = new Set([
  '构建与迭代会话',
  'APP 运行会话',
  'Untitled',
  'New Session',
  '新会话',
])

const SESSION_TITLE_REMINDER_BLOCK_RE =
  /<(system-reminder|skill_content|command-message|local-command-stdout)(?:\s[^>]*)?>[\s\S]*?<\/\1>/gi
const SESSION_TITLE_REMINDER_UNCLOSED_RE =
  /<(system-reminder|skill_content|command-message|local-command-stdout)(?:\s[^>]*)?>[\s\S]*$/gi

export function cleanSessionTitle(raw: string): string {
  if (typeof raw !== 'string' || !raw) return ''
  let text = raw
  for (let i = 0; i < 4; i += 1) {
    const next = text.replace(SESSION_TITLE_REMINDER_BLOCK_RE, ' ')
    if (next === text) break
    text = next
  }
  text = text.replace(SESSION_TITLE_REMINDER_UNCLOSED_RE, ' ')
  text = text.replace(/```[\s\S]*?```/g, ' ').replace(/```[\s\S]*$/g, ' ')
  const markerIdx = text.lastIndexOf('【用户问题】')
  if (markerIdx >= 0) {
    text = text.slice(markerIdx + '【用户问题】'.length).replace(/^[:：\s]+/, '')
  }
  text = text.replace(/\s+/g, ' ').trim()
  if (text.length > 60) {
    return `${text.slice(0, 59).trimEnd()}…`
  }
  return text
}

function isMeaningfulSessionTitle(title: unknown): title is string {
  if (typeof title !== 'string') return false
  const trimmed = cleanSessionTitle(title)
  return trimmed.length > 0 && !GENERIC_SESSION_TITLES.has(trimmed)
}

function truncatePromptAsTitle(prompt?: string): string | undefined {
  const cleaned = cleanSessionTitle(prompt ?? '')
  if (!cleaned) return undefined
  return cleaned.length > 36 ? `${cleaned.slice(0, 36)}…` : cleaned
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
  onboardingCompletedVersion?: number
  pluginScopes?: PluginScopes
  appModels?: AppModelsConfig
  llmMaxConcurrency?: number
  hotkeys?: GlobalHotkeyBinding[]
  appCapabilityPolicies?: Record<string, AppCapabilityPolicyOverride>
  pendingUpgrades?: Record<string, AppPendingUpgradeInfo>
  updatedAt?: string
}

function normalizeAllowedTargets(raw: unknown): AppAllowedTarget[] {
  if (!Array.isArray(raw)) return []
  const byApp = new Map<string, string[] | undefined>()
  for (const item of raw) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) continue
    const rec = item as Record<string, unknown>
    const appId = typeof rec.appId === 'string' ? rec.appId.trim() : ''
    if (!appId || !APP_ID_PATTERN.test(appId)) continue
    if (!Array.isArray(rec.actions) || rec.actions.length === 0) {
      // Whole-app grant supersedes any partial action list for the same target appId
      byApp.set(appId, undefined)
      continue
    }
    const cleanActions = [...new Set(
      rec.actions
        .filter((a): a is string => typeof a === 'string')
        .map((a) => a.trim())
        .filter(Boolean),
    )]
    if (cleanActions.length === 0) {
      byApp.set(appId, undefined)
      continue
    }
    if (byApp.has(appId) && byApp.get(appId) === undefined) {
      continue
    }
    const existing = byApp.get(appId) ?? []
    byApp.set(appId, [...new Set([...existing, ...cleanActions])])
  }
  const out: AppAllowedTarget[] = []
  for (const [appId, actions] of byApp.entries()) {
    out.push(actions && actions.length > 0 ? { appId, actions } : { appId })
  }
  return out
}

function normalizePolicyOverride(raw: unknown): AppCapabilityPolicyOverride {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {}
  const rec = raw as Record<string, unknown>
  const out: AppCapabilityPolicyOverride = {}
  if (rec.actions && typeof rec.actions === 'object' && !Array.isArray(rec.actions)) {
    const cleanActions: Record<string, ActionExposurePatch> = {}
    for (const [actionName, val] of Object.entries(rec.actions as Record<string, unknown>)) {
      if (!actionName.trim() || !val || typeof val !== 'object' || Array.isArray(val)) continue
      const flags = val as Record<string, unknown>
      const patch: ActionExposurePatch = {}
      if (typeof flags.allowOtherApps === 'boolean') patch.allowOtherApps = flags.allowOtherApps
      if (typeof flags.allowDsh === 'boolean') patch.allowDsh = flags.allowDsh
      if (typeof flags.allowPlugins === 'boolean') patch.allowPlugins = flags.allowPlugins
      if (Object.keys(patch).length > 0) {
        cleanActions[actionName.trim()] = patch
      }
    }
    if (Object.keys(cleanActions).length > 0) {
      out.actions = cleanActions
    }
  }
  if (typeof rec.allowCallOtherApps === 'boolean') {
    out.allowCallOtherApps = rec.allowCallOtherApps
  }
  if (rec.callOtherAppsScope === 'all' || rec.callOtherAppsScope === 'selected') {
    out.callOtherAppsScope = rec.callOtherAppsScope
  }
  if (Array.isArray(rec.allowedTargets)) {
    out.allowedTargets = normalizeAllowedTargets(rec.allowedTargets)
  }
  if (typeof rec.allowDshDelegation === 'boolean') {
    out.allowDshDelegation = rec.allowDshDelegation
  }
  return out
}

function normalizeShortcutKey(shortcut: string): string {
  return String(shortcut || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
}

function normalizeHotkeyAction(action: unknown): GlobalHotkeyAction {
  if (
    action === 'toggle-floating' ||
    action === 'focus-app' ||
    action === 'workflow' ||
    action === 'custom'
  ) {
    return action
  }
  return 'toggle-floating'
}

const VALID_HOTKEY_INPUT_SOURCES = new Set<string>(ALL_HOTKEY_INPUT_SOURCES)

function normalizeHotkeyInputs(raw: unknown): HotkeyInputSource[] | undefined {
  if (!Array.isArray(raw)) return undefined
  const out: HotkeyInputSource[] = []
  const seen = new Set<string>()
  for (const item of raw) {
    if (typeof item !== 'string') continue
    const trimmed = item.trim()
    if (!VALID_HOTKEY_INPUT_SOURCES.has(trimmed) || seen.has(trimmed)) continue
    seen.add(trimmed)
    out.push(trimmed as HotkeyInputSource)
  }
  return out.length > 0 ? out : undefined
}

function normalizeHotkeyStepKind(raw: unknown): HotkeyWorkflowStepKind {
  if (
    raw === 'app-capability' ||
    raw === 'ai-prompt' ||
    raw === 'delegate-dsh' ||
    raw === 'clipboard-write' ||
    raw === 'open-app' ||
    raw === 'toggle-floating'
  ) {
    return raw
  }
  return 'app-capability'
}

function normalizeHotkeyWorkflowSteps(raw: unknown): HotkeyWorkflowStep[] | undefined {
  if (!Array.isArray(raw)) return undefined
  const out: HotkeyWorkflowStep[] = []
  for (const item of raw) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) continue
    const rec = item as Record<string, unknown>
    const explicitKind = typeof rec.kind === 'string' ? rec.kind.trim() : ''
    const kind = normalizeHotkeyStepKind(explicitKind || undefined)
    const label =
      typeof rec.label === 'string' && rec.label.trim() ? rec.label.trim() : undefined

    if (kind === 'app-capability') {
      const appId = typeof rec.appId === 'string' ? rec.appId.trim() : ''
      const action = typeof rec.action === 'string' ? rec.action.trim() : ''
      if (!appId || !action) continue
      const input =
        rec.input && typeof rec.input === 'object' && !Array.isArray(rec.input)
          ? (rec.input as Record<string, unknown>)
          : undefined
      out.push({
        ...(explicitKind ? { kind: 'app-capability' as const } : {}),
        appId,
        action,
        ...(input ? { input } : {}),
        ...(label ? { label } : {}),
      })
      continue
    }

    if (kind === 'ai-prompt') {
      const prompt = typeof rec.prompt === 'string' ? rec.prompt.trim() : ''
      if (!prompt) continue
      const systemPrompt =
        typeof rec.systemPrompt === 'string' && rec.systemPrompt.trim()
          ? rec.systemPrompt.trim()
          : undefined
      const role = rec.role === 'auxiliary' || rec.role === 'primary' ? rec.role : undefined
      out.push({
        kind: 'ai-prompt',
        prompt,
        ...(systemPrompt ? { systemPrompt } : {}),
        ...(typeof rec.includeImages === 'boolean' ? { includeImages: rec.includeImages } : {}),
        ...(typeof rec.showResult === 'boolean' ? { showResult: rec.showResult } : {}),
        ...(role ? { role } : {}),
        ...(label ? { label } : {}),
      })
      continue
    }

    if (kind === 'delegate-dsh') {
      const prompt = typeof rec.prompt === 'string' ? rec.prompt.trim() : ''
      if (!prompt) continue
      const title =
        typeof rec.title === 'string' && rec.title.trim() ? rec.title.trim() : undefined
      out.push({
        kind: 'delegate-dsh',
        prompt,
        ...(title ? { title } : {}),
        ...(typeof rec.includeImages === 'boolean' ? { includeImages: rec.includeImages } : {}),
        ...(label ? { label } : {}),
      })
      continue
    }

    if (kind === 'clipboard-write') {
      const text = typeof rec.text === 'string' ? rec.text : ''
      if (!text.trim()) continue
      out.push({
        kind: 'clipboard-write',
        text,
        ...(label ? { label } : {}),
      })
      continue
    }

    if (kind === 'open-app' || kind === 'toggle-floating') {
      const appId = typeof rec.appId === 'string' ? rec.appId.trim() : ''
      if (!appId) continue
      out.push({
        kind,
        appId,
        ...(label ? { label } : {}),
      })
    }
  }
  return out.length > 0 ? out : undefined
}

function normalizeHotkeyPreCapture(raw: unknown): 'region' | 'screen' | undefined {
  return raw === 'region' || raw === 'screen' ? raw : undefined
}

function normalizeHotkeyBinding(raw: unknown): GlobalHotkeyBinding | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null
  const rec = raw as Record<string, unknown>
  const id = typeof rec.id === 'string' ? rec.id.trim() : ''
  const rawAppId = typeof rec.appId === 'string' ? rec.appId.trim() : ''
  const rawScope = rec.scope === 'system' || rec.scope === 'app' ? rec.scope : undefined
  const scope: HotkeyScope =
    rawScope === 'system' || rawAppId === SYSTEM_HOTKEY_APP_ID ? 'system' : 'app'
  const appId = scope === 'system' ? SYSTEM_HOTKEY_APP_ID : rawAppId
  const shortcut = typeof rec.shortcut === 'string' ? rec.shortcut.trim() : ''
  if (!id || !appId || !shortcut) return null
  const preCapture = normalizeHotkeyPreCapture(rec.preCapture)
  const builtin = rec.builtin === true ? true : undefined
  const defaultShortcut =
    typeof rec.defaultShortcut === 'string' && rec.defaultShortcut.trim()
      ? rec.defaultShortcut.trim()
      : undefined
  const prompt =
    typeof rec.prompt === 'string' && rec.prompt.trim() ? rec.prompt.trim() : undefined
  const inputs = normalizeHotkeyInputs(rec.inputs)
  const steps = normalizeHotkeyWorkflowSteps(rec.steps)
  return {
    id,
    scope: resolveHotkeyScope({ scope, appId }),
    appId,
    shortcut,
    action: normalizeHotkeyAction(rec.action),
    label: typeof rec.label === 'string' && rec.label.trim() ? rec.label.trim() : id,
    enabled: rec.enabled !== false,
    ...(preCapture ? { preCapture } : {}),
    ...(builtin ? { builtin: true } : {}),
    ...(defaultShortcut ? { defaultShortcut } : {}),
    ...(prompt ? { prompt } : {}),
    ...(inputs ? { inputs } : {}),
    ...(steps ? { steps } : {}),
  }
}

function normalizeModelChoice(raw: unknown): ModelSelectionChoice | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null
  const rec = raw as Record<string, unknown>
  const provider = typeof rec.provider === 'string' ? rec.provider.trim() : ''
  const model = typeof rec.model === 'string' ? rec.model.trim() : ''
  if (!provider || !model) return null
  const reasoningEffort =
    typeof rec.reasoningEffort === 'string' && rec.reasoningEffort.trim()
      ? rec.reasoningEffort.trim()
      : undefined
  return { provider, model, ...(reasoningEffort ? { reasoningEffort } : {}) }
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

  getOnboardingCompletedVersion(): number {
    const state = this.readHostState()
    const v = state.onboardingCompletedVersion
    return typeof v === 'number' && Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0
  }

  getPluginScopes(): PluginScopes {
    const state = this.readHostState()
    return normalizePluginScopes(state.pluginScopes)
  }

  setPluginScopes(patch: Partial<PluginScopes>): Required<PluginScopes> {
    this.ensureDataDirs()
    const prev = this.readHostState()
    const current = normalizePluginScopes(prev.pluginScopes)
    const next = normalizePluginScopes({
      betterPtc: patch.betterPtc ?? current.betterPtc,
      betterAsk: patch.betterAsk ?? current.betterAsk,
      visualChat: patch.visualChat ?? current.visualChat,
    })
    writeJsonFile(this.statePath, {
      ...prev,
      pluginScopes: next,
      updatedAt: new Date().toISOString(),
    })
    return next
  }

  /* ---------------- Per-APP Capability Exposure & Outbound Policies (state.json overlay) ---------------- */

  getAppCapabilityPolicyOverride(appId: string): AppCapabilityPolicyOverride {
    if (!isValidAppId(appId)) return {}
    const state = this.readHostState()
    const map = state.appCapabilityPolicies
    if (!map || typeof map !== 'object') return {}
    return normalizePolicyOverride(map[appId])
  }

  setAppCapabilityPolicyOverride(
    appId: string,
    patch: Partial<AppCapabilityPolicyOverride>,
  ): AppCapabilityPolicyOverride {
    if (!isValidAppId(appId)) {
      throw new Error(`Invalid appId: "${appId}"`)
    }
    this.ensureDataDirs()
    const prev = this.readHostState()
    const map: Record<string, AppCapabilityPolicyOverride> = {
      ...(prev.appCapabilityPolicies && typeof prev.appCapabilityPolicies === 'object'
        ? prev.appCapabilityPolicies
        : {}),
    }
    const existing = normalizePolicyOverride(map[appId])
    const mergedActions: Record<string, ActionExposurePatch> = {
      ...(existing.actions ?? {}),
    }
    if (patch.actions && typeof patch.actions === 'object') {
      for (const [actionName, actionPatch] of Object.entries(patch.actions)) {
        const key = actionName.trim()
        if (!key || !actionPatch || typeof actionPatch !== 'object') continue
        mergedActions[key] = {
          ...(mergedActions[key] ?? {}),
          ...(typeof actionPatch.allowOtherApps === 'boolean'
            ? { allowOtherApps: actionPatch.allowOtherApps }
            : {}),
          ...(typeof actionPatch.allowDsh === 'boolean'
            ? { allowDsh: actionPatch.allowDsh }
            : {}),
          ...(typeof actionPatch.allowPlugins === 'boolean'
            ? { allowPlugins: actionPatch.allowPlugins }
            : {}),
        }
      }
    }

    const nextOverride: AppCapabilityPolicyOverride = normalizePolicyOverride({
      ...existing,
      ...(Object.keys(mergedActions).length > 0 ? { actions: mergedActions } : {}),
      ...(typeof patch.allowCallOtherApps === 'boolean'
        ? { allowCallOtherApps: patch.allowCallOtherApps }
        : {}),
      ...(patch.callOtherAppsScope === 'all' || patch.callOtherAppsScope === 'selected'
        ? { callOtherAppsScope: patch.callOtherAppsScope }
        : {}),
      ...(Array.isArray(patch.allowedTargets)
        ? { allowedTargets: normalizeAllowedTargets(patch.allowedTargets) }
        : {}),
      ...(typeof patch.allowDshDelegation === 'boolean'
        ? { allowDshDelegation: patch.allowDshDelegation }
        : {}),
    })

    map[appId] = nextOverride
    writeJsonFile(this.statePath, {
      ...prev,
      appCapabilityPolicies: map,
      updatedAt: new Date().toISOString(),
    })
    return nextOverride
  }

  deleteAppCapabilityPolicyOverride(appId: string): void {
    const prev = this.readHostState()
    const map = prev.appCapabilityPolicies
    if (!map || typeof map !== 'object' || !Object.hasOwn(map, appId)) return
    const nextMap = { ...map }
    delete nextMap[appId]
    this.ensureDataDirs()
    writeJsonFile(this.statePath, {
      ...prev,
      appCapabilityPolicies: nextMap,
      updatedAt: new Date().toISOString(),
    })
  }

  resolveAppCapabilityPolicy(
    appId: string,
    manifestOverride?: AppManifestV2 | null,
  ): ResolvedAppCapabilityPolicy {
    const manifest = manifestOverride === undefined ? this.readManifest(appId) : manifestOverride
    const override = this.getAppCapabilityPolicyOverride(appId)
    const actions: Record<string, ActionExposureFlags> = {}
    for (const action of manifest?.provides?.actions ?? []) {
      actions[action.name] = resolveActionExposure(action, override.actions?.[action.name])
    }
    const callOtherAppsScope: CallOtherAppsScope =
      override.callOtherAppsScope === 'selected' ? 'selected' : 'all'
    return {
      appId,
      actions,
      allowCallOtherApps: override.allowCallOtherApps !== false,
      callOtherAppsScope,
      allowedTargets: Array.isArray(override.allowedTargets) ? override.allowedTargets : [],
      allowDshDelegation: override.allowDshDelegation !== false,
    }
  }

  /* ---------------- Centralized Global Hotkeys ---------------- */

  private collectManifestDeclaredHotkeys(): Map<
    string,
    { defaultShortcut: string; preCapture?: 'region' | 'screen' }
  > {
    const declared = new Map<
      string,
      { defaultShortcut: string; preCapture?: 'region' | 'screen' }
    >()
    for (const appId of this.listAppIds()) {
      const manifest = this.readManifest(appId)
      if (!manifest) continue
      let hasToggleFloating = false
      if (Array.isArray(manifest.runtime?.hotkeys)) {
        for (const hk of manifest.runtime.hotkeys) {
          if (!hk || typeof hk.shortcut !== 'string' || !hk.shortcut.trim()) continue
          const hkId = `${manifest.id}:${(hk.id || 'hotkey').trim()}`
          const action = normalizeHotkeyAction(hk.action)
          const preCapture = normalizeHotkeyPreCapture(hk.preCapture)
          if (action === 'toggle-floating') hasToggleFloating = true
          declared.set(hkId, {
            defaultShortcut: hk.shortcut.trim(),
            ...(preCapture ? { preCapture } : {}),
          })
        }
      }
      const floatingShortcut = manifest.runtime?.floating?.shortcut?.trim()
      if (floatingShortcut && !hasToggleFloating) {
        declared.set(`${manifest.id}:toggle-floating`, { defaultShortcut: floatingShortcut })
      }
    }
    return declared
  }

  listHotkeys(): GlobalHotkeyBinding[] {
    const state = this.readHostState()
    if (!Array.isArray(state.hotkeys)) return []
    const manifestDeclared = this.collectManifestDeclaredHotkeys()
    const out: GlobalHotkeyBinding[] = []
    const seen = new Set<string>()
    for (const item of state.hotkeys) {
      const norm = normalizeHotkeyBinding(item)
      if (!norm || seen.has(norm.id)) continue
      seen.add(norm.id)
      const declared = manifestDeclared.get(norm.id)
      if (declared) {
        const preCapture = norm.preCapture ?? declared.preCapture
        out.push({
          ...norm,
          builtin: true,
          defaultShortcut: norm.defaultShortcut ?? declared.defaultShortcut,
          ...(preCapture ? { preCapture } : {}),
        })
      } else {
        out.push(norm)
      }
    }
    return out
  }

  private writeHotkeys(hotkeys: GlobalHotkeyBinding[]): GlobalHotkeyBinding[] {
    this.ensureDataDirs()
    const prev = this.readHostState()
    writeJsonFile(this.statePath, {
      ...prev,
      hotkeys,
      updatedAt: new Date().toISOString(),
    })
    return hotkeys
  }

  setHotkey(binding: GlobalHotkeyBinding): {
    binding: GlobalHotkeyBinding
    hotkeys: GlobalHotkeyBinding[]
    conflicts: HotkeyConflictInfo[]
  } {
    const norm = normalizeHotkeyBinding(binding)
    if (!norm) {
      throw new Error('Invalid hotkey binding: id, appId, and shortcut are required.')
    }
    const existing = this.listHotkeys()
    const idx = existing.findIndex((h) => h.id === norm.id)
    const prevBinding = idx >= 0 ? existing[idx] : undefined
    const manifestDeclared = this.collectManifestDeclaredHotkeys().get(norm.id)
    const isBuiltin = prevBinding?.builtin === true || Boolean(manifestDeclared)
    const preservedDefault =
      prevBinding?.defaultShortcut ?? manifestDeclared?.defaultShortcut ?? norm.defaultShortcut
    const preservedPreCapture =
      norm.preCapture ?? prevBinding?.preCapture ?? manifestDeclared?.preCapture
    const finalBinding: GlobalHotkeyBinding = {
      ...norm,
      ...(isBuiltin ? { builtin: true } : {}),
      ...(preservedDefault ? { defaultShortcut: preservedDefault } : {}),
      ...(preservedPreCapture ? { preCapture: preservedPreCapture } : {}),
    }

    const conflicts: HotkeyConflictInfo[] = []
    const normKey = normalizeShortcutKey(finalBinding.shortcut)

    if (finalBinding.enabled) {
      for (const other of existing) {
        if (other.id === finalBinding.id || !other.enabled) continue
        if (normalizeShortcutKey(other.shortcut) === normKey) {
          conflicts.push({
            id: finalBinding.id,
            shortcut: finalBinding.shortcut,
            error: `Shortcut "${finalBinding.shortcut}" conflicts with "${other.label}" (${other.appId}).`,
          })
        }
      }
    }

    const next = [...existing]
    if (idx >= 0) next[idx] = finalBinding
    else next.push(finalBinding)
    this.writeHotkeys(next)
    return { binding: finalBinding, hotkeys: next, conflicts }
  }

  removeHotkey(id: string): { removed: boolean; hotkeys: GlobalHotkeyBinding[] } {
    const existing = this.listHotkeys()
    const target = existing.find((h) => h.id === id)
    if (target?.builtin === true) {
      throw new RemoteError(
        'app-center/forbidden',
        'Built-in app shortcuts cannot be deleted; disable them instead.',
        { reason: 'builtin-hotkey' },
      )
    }
    const next = existing.filter((h) => h.id !== id)
    if (next.length === existing.length) {
      return { removed: false, hotkeys: existing }
    }
    this.writeHotkeys(next)
    return { removed: true, hotkeys: next }
  }

  removeHotkeysForApp(appId: string): GlobalHotkeyBinding[] {
    const existing = this.listHotkeys()
    const next = existing.filter((h) => h.appId !== appId)
    if (next.length !== existing.length) {
      this.writeHotkeys(next)
    }
    return next
  }

  /**
   * Registers default hotkeys declared in an app's `app.json` (`runtime.hotkeys` and
   * `runtime.floating.shortcut`) without overriding existing user-edited bindings.
   * Marks them `builtin: true` with `defaultShortcut` (also retroactively upgrading legacy entries).
   * Conflicting shortcuts are added disabled and reported cleanly without throwing.
   */
  registerDefaultHotkeysForApp(manifest: AppManifestV2): {
    added: GlobalHotkeyBinding[]
    conflicts: HotkeyConflictInfo[]
    hotkeys: GlobalHotkeyBinding[]
  } {
    const existing = this.listHotkeys()
    const indexById = new Map(existing.map((h, i) => [h.id, i]))
    const usedEnabledShortcuts = new Set(
      existing.filter((h) => h.enabled).map((h) => normalizeShortcutKey(h.shortcut)),
    )

    const declared: GlobalHotkeyBinding[] = []
    if (Array.isArray(manifest.runtime?.hotkeys)) {
      for (const hk of manifest.runtime.hotkeys) {
        if (!hk || typeof hk.shortcut !== 'string' || !hk.shortcut.trim()) continue
        const hkId = `${manifest.id}:${(hk.id || 'hotkey').trim()}`
        const action = normalizeHotkeyAction(hk.action)
        const shortcut = hk.shortcut.trim()
        const preCapture = normalizeHotkeyPreCapture(hk.preCapture)
        declared.push({
          id: hkId,
          scope: 'app',
          appId: manifest.id,
          shortcut,
          defaultShortcut: shortcut,
          builtin: true,
          action,
          label: hk.label?.trim() || `${manifest.name} · ${hk.id || '快捷键'}`,
          enabled: true,
          ...(preCapture ? { preCapture } : {}),
        })
      }
    }
    const floatingShortcut = manifest.runtime?.floating?.shortcut?.trim()
    if (floatingShortcut && !declared.some((d) => d.action === 'toggle-floating')) {
      declared.push({
        id: `${manifest.id}:toggle-floating`,
        scope: 'app',
        appId: manifest.id,
        shortcut: floatingShortcut,
        defaultShortcut: floatingShortcut,
        builtin: true,
        action: 'toggle-floating',
        label: `${manifest.name} · 悬浮胶囊`,
        enabled: true,
      })
    }

    const added: GlobalHotkeyBinding[] = []
    const conflicts: HotkeyConflictInfo[] = []
    const next = [...existing]
    let mutated = false

    for (const candidate of declared) {
      const existingIdx = indexById.get(candidate.id)
      if (existingIdx !== undefined) {
        const cur = next[existingIdx]!
        const needsPreCaptureSync =
          candidate.preCapture !== undefined && cur.preCapture !== candidate.preCapture
        if (!cur.builtin || cur.defaultShortcut !== candidate.defaultShortcut || needsPreCaptureSync) {
          next[existingIdx] = {
            ...cur,
            builtin: true,
            defaultShortcut: candidate.defaultShortcut,
            ...(candidate.preCapture ? { preCapture: candidate.preCapture } : {}),
          }
          mutated = true
        }
        continue
      }
      const key = normalizeShortcutKey(candidate.shortcut)
      if (usedEnabledShortcuts.has(key)) {
        const disabledCandidate: GlobalHotkeyBinding = { ...candidate, enabled: false }
        conflicts.push({
          id: candidate.id,
          shortcut: candidate.shortcut,
          error: `Default shortcut "${candidate.shortcut}" is already used by another binding.`,
        })
        next.push(disabledCandidate)
        added.push(disabledCandidate)
        mutated = true
      } else {
        usedEnabledShortcuts.add(key)
        next.push(candidate)
        added.push(candidate)
        mutated = true
      }
      indexById.set(candidate.id, next.length - 1)
    }

    if (mutated) {
      this.writeHotkeys(next)
    }
    return { added, conflicts, hotkeys: next }
  }

  syncAllAppDefaultHotkeys(): {
    hotkeys: GlobalHotkeyBinding[]
    conflicts: HotkeyConflictInfo[]
  } {
    const allConflicts: HotkeyConflictInfo[] = []
    for (const appId of this.listAppIds()) {
      const manifest = this.readManifest(appId)
      if (!manifest) continue
      const res = this.registerDefaultHotkeysForApp(manifest)
      allConflicts.push(...res.conflicts)
    }
    return { hotkeys: this.listHotkeys(), conflicts: allConflicts }
  }

  getAppModelsConfig(): AppModelsConfig {
    const state = this.readHostState()
    return {
      primary: normalizeModelChoice(state.appModels?.primary),
      auxiliary: normalizeModelChoice(state.appModels?.auxiliary),
    }
  }

  setAppModelsConfig(patch: {
    primary?: ModelSelectionChoice | null
    auxiliary?: ModelSelectionChoice | null
  }): AppModelsConfig {
    this.ensureDataDirs()
    const prev = this.readHostState()
    const current = this.getAppModelsConfig()
    const next: AppModelsConfig = {
      primary: patch.primary === undefined ? current.primary : normalizeModelChoice(patch.primary),
      auxiliary: patch.auxiliary === undefined ? current.auxiliary : normalizeModelChoice(patch.auxiliary),
    }
    writeJsonFile(this.statePath, {
      ...prev,
      appModels: next,
      updatedAt: new Date().toISOString(),
    })
    return next
  }

  getLlmMaxConcurrency(): number {
    const state = this.readHostState()
    return normalizeLlmMaxConcurrency(state.llmMaxConcurrency)
  }

  setLlmMaxConcurrency(value: number): number {
    const clamped = normalizeLlmMaxConcurrency(value)
    this.ensureDataDirs()
    const prev = this.readHostState()
    writeJsonFile(this.statePath, {
      ...prev,
      llmMaxConcurrency: clamped,
      updatedAt: new Date().toISOString(),
    })
    return clamped
  }

  completeOnboarding(params: {
    version: number
    mode: UserMode
    pluginScopes: PluginScopes
  }): {
    onboardingCompletedVersion: number
    mode: UserMode
    pluginScopes: PluginScopes
  } {
    if (params.mode !== 'ordinary' && params.mode !== 'professional') {
      throw new Error(`Invalid mode: "${String(params.mode)}"`)
    }
    const version =
      typeof params.version === 'number' && Number.isFinite(params.version) && params.version >= 1
        ? Math.floor(params.version)
        : 1
    const scopes = normalizePluginScopes(params.pluginScopes)
    this.ensureDataDirs()
    const prev = this.readHostState()
    writeJsonFile(this.statePath, {
      ...prev,
      mode: params.mode,
      onboardingCompletedVersion: version,
      pluginScopes: scopes,
      updatedAt: new Date().toISOString(),
    })
    return {
      onboardingCompletedVersion: version,
      mode: params.mode,
      pluginScopes: scopes,
    }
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
        schemaVersion,
        id: typeof raw.id === 'string' && isValidAppId(raw.id) ? raw.id : appId,
        name: typeof raw.name === 'string' && raw.name.trim() ? raw.name.trim() : appId,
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
        source: raw.source && typeof raw.source === 'object' ? raw.source : undefined,
        category: typeof raw.category === 'string' ? raw.category : undefined,
        highlights: Array.isArray(raw.highlights)
          ? raw.highlights.filter((x): x is string => typeof x === 'string')
          : undefined,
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
        ...(normalizeProvidesConfig(raw.provides)
          ? { provides: normalizeProvidesConfig(raw.provides) }
          : {}),
        ...(settings ? { settings } : {}),
        ...(settingsEntry ? { settingsEntry } : {}),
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
    displayMode?: AppDisplayMode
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

    // Copy starter template files from templates/app/ (icon.svg, README, docs, etc.)
    const templateDir = join(this.pluginRoot, 'templates', 'app')
    if (existsSync(templateDir)) {
      cpSync(templateDir, appDir, { recursive: true, force: true })
    }

    // Copy latest SDK, type definitions & built-in UI Web Components into <appDir>/sdk/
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

    // Directly scaffold strict React + TSX + `dsh-app-center-ui` + esbuild + Git project
    // (compatible with both `.tsx` and pure `.ts` entries) so creation/hub agents can build
    // immediately with zero `npm install` wait.
    mkdirSync(join(appDir, 'src'), { recursive: true })
    mkdirSync(join(appDir, 'ui'), { recursive: true })
    mkdirSync(join(appDir, 'scripts'), { recursive: true })

    writeJsonFile(join(appDir, 'tsconfig.json'), {
      compilerOptions: {
        target: 'ES2022',
        module: 'ESNext',
        moduleResolution: 'bundler',
        moduleDetection: 'force',
        jsx: 'react-jsx',
        lib: ['ES2022', 'DOM', 'DOM.Iterable'],
        strict: true,
        noEmit: true,
        skipLibCheck: true,
        isolatedModules: true,
        verbatimModuleSyntax: true,
      },
      include: ['src/**/*.ts', 'src/**/*.tsx', 'src/**/*.d.ts'],
    })

    writeJsonFile(join(appDir, 'package.json'), {
      name: appId,
      version: '0.1.0',
      private: true,
      type: 'module',
      description: params.idea.trim().slice(0, 200),
      scripts: {
        build: 'node scripts/build.mjs',
        typecheck: 'node scripts/build.mjs --typecheck-only',
        check: 'node scripts/build.mjs --check',
      },
      dependencies: {
        'dsh-app-center-ui': '^0.1.0',
        'lucide-react': '^1.96.0',
        react: '^19.0.0',
        'react-dom': '^19.0.0',
      },
      devDependencies: {
        '@types/react': '^19.0.0',
        '@types/react-dom': '^19.0.0',
        esbuild: '^0.25.0',
        typescript: '^5.8.0',
      },
    })

    const templateBuildPath = join(this.pluginRoot, 'templates', 'app', 'scripts', 'build.mjs')
    if (existsSync(templateBuildPath)) {
      const buildScript = readFileSync(templateBuildPath, 'utf8').replace(
        '__DSH_APP_CENTER_PLUGIN_ROOT_FALLBACK__',
        this.pluginRoot,
      )
      writeFileSync(join(appDir, 'scripts', 'build.mjs'), buildScript, 'utf8')
    }

    if (!existsSync(join(appDir, 'src', 'css.d.ts'))) {
      writeFileSync(
        join(appDir, 'src', 'css.d.ts'),
        `declare module '*.css' {\n  const styles: Record<string, string>\n  export default styles\n}\n`,
        'utf8',
      )
    }

    const safeHtmlName = displayName.replace(/[<>&"]/g, '')
    const indexHtmlPath = join(appDir, 'ui', 'index.html')
    if (existsSync(indexHtmlPath)) {
      const html = readFileSync(indexHtmlPath, 'utf8').replace(
        /<title>[\s\S]*?<\/title>/i,
        `<title>${safeHtmlName}</title>`,
      )
      writeFileSync(indexHtmlPath, html, 'utf8')
    } else {
      writeFileSync(
        indexHtmlPath,
        `<!doctype html>\n<html lang="zh-CN">\n<head>\n  <meta charset="utf-8" />\n  <meta name="viewport" content="width=device-width, initial-scale=1" />\n  <title>${safeHtmlName}</title>\n  <link rel="stylesheet" href="/sdk/dsh-ui.css" />\n  <link rel="stylesheet" href="./dist/main.css" />\n  <link rel="stylesheet" href="./styles.css" />\n</head>\n<body>\n  <div id="root"></div>\n  <script src="/sdk/dsh-app-sdk.js"></script>\n  <script src="/sdk/dsh-ui.js"></script>\n  <script src="./dist/main.js"></script>\n</body>\n</html>\n`,
        'utf8',
      )
    }

    if (!existsSync(join(appDir, 'src', 'main.ts'))) {
      writeFileSync(
        join(appDir, 'src', 'main.ts'),
        `/**\n * ${safeHtmlName} — Main entrypoint (strict TypeScript).\n */\nconst root = document.getElementById('root') || document.getElementById('app')\n\nfunction render(): void {\n  if (!root) return\n  root.innerHTML = \`\n    <section class="dsh-tray">\n      <div class="dsh-card" style="display:flex;flex-direction:column;gap:8px;">\n        <div style="font-size:15px;font-weight:600;color:var(--ui-ink-1);">${safeHtmlName}</div>\n        <p style="margin:0;font-size:13px;color:var(--ui-ink-2);">TypeScript 工程已就绪。</p>\n      </div>\n    </section>\n  \`\n}\n\nrender()\nexport {}\n`,
        'utf8',
      )
    }

    writeFileSync(
      join(appDir, '.gitignore'),
      `node_modules/\nui/dist/\ndata/\n.dsh-feedback/\nprototypes/\n.tsconfig.dsh-check*.json\n.DS_Store\n*.log\n`,
      'utf8',
    )

    const now = new Date().toISOString()
    const manifest: AppManifestV2 = {
      schemaVersion: 2,
      id: appId,
      name: displayName,
      description: params.idea.trim().slice(0, 200),
      version: '0.1.0',
      icon: 'icon.svg',
      displayMode: params.displayMode ?? 'sidebar',
      hasMainView: true,
      source: {
        kind: 'created',
        installedAt: now,
        updatedAt: now,
      },
      createdAt: now,
      updatedAt: now,
      mode: params.mode ?? this.getMode() ?? 'ordinary',
      runtime: {
        type: 'native-shell',
        entry: 'ui/index.html',
        window: {
          width: 980,
          height: 680,
          minWidth: 680,
          minHeight: 480,
          resizable: true,
          showOnLaunch: true,
          title: displayName,
          titleBarStyle: 'hiddenInset',
          quickEdit: true,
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

    // Best-effort lightweight git init so iteration history works out of the box
    if (!existsSync(join(appDir, '.git'))) {
      try {
        const res = spawnSync('git', ['init', '-b', 'main'], { cwd: appDir, encoding: 'utf8', timeout: 3_000 })
        if (res.status !== 0) {
          spawnSync('git', ['init'], { cwd: appDir, encoding: 'utf8', timeout: 3_000 })
        }
      } catch {
        // git optional
      }
    }

    return { appId, appDir, manifest: saved, appToken }
  }

  /* ---------------- Metadata & Display Mode Editing ---------------- */

  updateAppMeta(
    params: {
      appId: string
      name?: string
      description?: string
      iconSvg?: string
      iconDataUrl?: string
      displayMode?: AppDisplayMode
    },
    options?: {
      shellBinaryPath?: string
      skipCodesign?: boolean
      quitRunningApp?: (appId: string, bundlePath: string) => unknown
    },
  ): AppManifestV2 {
    const manifest = this.readManifest(params.appId)
    if (!manifest) {
      throw new Error(`App not found: "${params.appId}"`)
    }
    const appDir = this.getAppDir(params.appId)
    const oldName = manifest.name
    const oldBundlePath = getBundlePath(oldName, manifest.id, this.applicationsDir)
    const oldBundleInstalled = existsSync(oldBundlePath)

    let nextName = manifest.name
    if (typeof params.name === 'string') {
      const trimmed = params.name.trim().slice(0, 64)
      if (!trimmed) {
        throw new Error('App name cannot be empty.')
      }
      nextName = trimmed
    }

    let nextDescription = manifest.description
    if (typeof params.description === 'string') {
      nextDescription = params.description.trim().slice(0, 500)
    }

    let nextIcon = manifest.icon
    let iconChanged = false
    if (typeof params.iconSvg === 'string' && params.iconSvg.trim()) {
      const svg = params.iconSvg.trim()
      if (!svg.includes('<svg') || /<script\b/i.test(svg)) {
        throw new Error('Invalid iconSvg: must contain <svg> and no <script>.')
      }
      if (Buffer.byteLength(svg, 'utf8') > 128 * 1024) {
        throw new Error('iconSvg exceeds 128 KiB limit.')
      }
      writeFileSync(join(appDir, 'icon.svg'), svg, 'utf8')
      nextIcon = 'icon.svg'
      iconChanged = true
    } else if (typeof params.iconDataUrl === 'string' && params.iconDataUrl.trim()) {
      const m = /^data:image\/(png|jpeg|jpg|webp);base64,([A-Za-z0-9+/=\s]+)$/.exec(
        params.iconDataUrl.trim(),
      )
      if (!m) {
        throw new Error('Invalid iconDataUrl: expected base64 PNG/JPEG/WebP data URL.')
      }
      const ext = m[1] === 'jpeg' ? 'jpg' : m[1]
      const buf = Buffer.from(m[2].replace(/\s+/g, ''), 'base64')
      if (buf.length === 0 || buf.length > 1024 * 1024) {
        throw new Error('iconDataUrl decoded size must be between 1 byte and 1 MiB.')
      }
      const filename = `icon.${ext}`
      writeFileSync(join(appDir, filename), buf)
      nextIcon = filename
      iconChanged = true
    }

    const hasMainView = deriveHasMainView(manifest)
    let nextDisplayMode: AppDisplayMode = resolveDisplayMode(manifest, oldBundleInstalled)
    if (
      params.displayMode === 'sidebar' ||
      params.displayMode === 'app' ||
      params.displayMode === 'both' ||
      params.displayMode === 'floating'
    ) {
      if (hasMainView) {
        nextDisplayMode = params.displayMode
      } else {
        nextDisplayMode =
          params.displayMode === 'floating' || nextDisplayMode === 'floating' ? 'floating' : 'app'
      }
    }

    const nextManifest: AppManifestV2 = {
      ...manifest,
      name: nextName,
      description: nextDescription,
      icon: nextIcon,
      displayMode: nextDisplayMode,
      hasMainView,
      runtime: manifest.runtime
        ? {
            ...manifest.runtime,
            window: manifest.runtime.window
              ? { ...manifest.runtime.window, title: nextName }
              : undefined,
            tray: manifest.runtime.tray
              ? { ...manifest.runtime.tray, tooltip: nextName }
              : undefined,
          }
        : undefined,
    }

    const saved = this.writeManifest(params.appId, nextManifest)
    const newBundlePath = getBundlePath(saved.name, saved.id, this.applicationsDir)
    const quitFn = options?.quitRunningApp ?? quitRunningApp
    const wantsBundle = nextDisplayMode === 'app' || nextDisplayMode === 'both'

    if (!wantsBundle) {
      // Switching to sidebar-only: quit & remove any existing .app bundle cleanly
      if (existsSync(oldBundlePath)) {
        try {
          quitFn(saved.id, oldBundlePath)
        } catch {
          // ignore
        }
        uninstallBundle(oldBundlePath, this.applicationsDir)
      }
      if (newBundlePath !== oldBundlePath && existsSync(newBundlePath)) {
        try {
          quitFn(saved.id, newBundlePath)
        } catch {
          // ignore
        }
        uninstallBundle(newBundlePath, this.applicationsDir)
      }
    } else {
      const nameChanged = oldBundlePath !== newBundlePath
      if (nameChanged && existsSync(oldBundlePath)) {
        try {
          quitFn(saved.id, oldBundlePath)
        } catch {
          // ignore
        }
        uninstallBundle(oldBundlePath, this.applicationsDir)
      }
      if (!existsSync(newBundlePath) || nameChanged || iconChanged) {
        if (existsSync(newBundlePath)) {
          try {
            quitFn(saved.id, newBundlePath)
          } catch {
            // ignore
          }
        }
        const token = this.getOrCreateToken(saved.id)
        packageApp(appDir, saved, token, {
          applicationsDir: this.applicationsDir,
          dataDir: this.dataDir,
          pluginRoot: this.pluginRoot,
          shellBinaryPath: options?.shellBinaryPath,
          skipCodesign: options?.skipCodesign,
        })
      }
    }

    return saved
  }

  /* ---------------- Per-App Declarative Settings (`<appDir>/data/settings.json`) ---------------- */

  getAppSettingsPath(appId: string): string {
    return join(this.getAppDir(appId), 'data', 'settings.json')
  }

  getAppSettings(appId: string): {
    schema: AppSettingField[]
    values: Record<string, unknown>
    settingsEntry?: string
  } {
    const manifest = this.readManifest(appId)
    if (!manifest) {
      throw new Error(`App not found: "${appId}"`)
    }
    const schema = manifest.settings ?? []
    const settingsPath = this.getAppSettingsPath(appId)
    const rawStored = readJsonFile<Record<string, unknown>>(settingsPath, {})
    const stored =
      rawStored && typeof rawStored === 'object' && !Array.isArray(rawStored) ? rawStored : {}

    const merged: Record<string, unknown> = { ...stored }
    for (const field of schema) {
      if (merged[field.key] === undefined && field.default !== undefined) {
        merged[field.key] = field.default
      }
    }
    return {
      schema,
      values: merged,
      ...(manifest.settingsEntry ? { settingsEntry: manifest.settingsEntry } : {}),
    }
  }

  updateAppSettings(
    appId: string,
    patch: Record<string, unknown>,
  ): { values: Record<string, unknown>; changedKeys: string[] } {
    const manifest = this.readManifest(appId)
    if (!manifest) {
      throw new Error(`App not found: "${appId}"`)
    }
    if (!patch || typeof patch !== 'object' || Array.isArray(patch)) {
      throw new Error('Settings patch must be a plain object.')
    }
    const schema = manifest.settings ?? []
    const fieldByKey = new Map(schema.map((f) => [f.key, f]))
    const settingsPath = this.getAppSettingsPath(appId)
    const rawStored = readJsonFile<Record<string, unknown>>(settingsPath, {})
    const nextStored: Record<string, unknown> =
      rawStored && typeof rawStored === 'object' && !Array.isArray(rawStored)
        ? { ...rawStored }
        : {}

    const changedKeys: string[] = []
    for (const [rawKey, rawVal] of Object.entries(patch)) {
      const key = rawKey.trim()
      if (!key || key === '__proto__' || key === 'constructor' || key === 'prototype') continue
      if (rawVal === undefined) continue
      if (rawVal === null) {
        if (Object.hasOwn(nextStored, key)) {
          delete nextStored[key]
          changedKeys.push(key)
        }
        continue
      }

      const field = fieldByKey.get(key)
      let coerced: unknown = rawVal
      if (field) {
        if (field.type === 'boolean') {
          coerced = Boolean(rawVal)
        } else if (field.type === 'number') {
          const n = typeof rawVal === 'number' ? rawVal : Number(rawVal)
          if (!Number.isFinite(n)) continue
          let bounded = n
          if (typeof field.min === 'number' && bounded < field.min) bounded = field.min
          if (typeof field.max === 'number' && bounded > field.max) bounded = field.max
          coerced = bounded
        } else if (field.type === 'select' || field.type === 'text' || field.type === 'path') {
          coerced = typeof rawVal === 'string' ? rawVal : String(rawVal)
        }
      }

      if (JSON.stringify(nextStored[key]) !== JSON.stringify(coerced)) {
        nextStored[key] = coerced
        changedKeys.push(key)
      }
    }

    writeJsonFile(settingsPath, nextStored)
    const { values } = this.getAppSettings(appId)
    return { values, changedKeys }
  }

  /* ---------------- Pending Upstream Plugin Upgrades (`state.json`) ---------------- */

  getPendingUpgrade(appId: string): AppPendingUpgradeInfo | null {
    if (!isValidAppId(appId)) return null
    const state = this.readHostState()
    const map = state.pendingUpgrades
    if (!map || typeof map !== 'object') return null
    const entry = map[appId]
    if (!entry || typeof entry !== 'object') return null
    if (
      typeof entry.fromVersion !== 'string' ||
      typeof entry.toVersion !== 'string' ||
      typeof entry.packageName !== 'string' ||
      typeof entry.upstreamDir !== 'string' ||
      typeof entry.baselineCommit !== 'string'
    ) {
      return null
    }
    return {
      fromVersion: entry.fromVersion,
      toVersion: entry.toVersion,
      packageName: entry.packageName,
      upstreamDir: entry.upstreamDir,
      baselineCommit: entry.baselineCommit,
      detectedAt: typeof entry.detectedAt === 'string' ? entry.detectedAt : new Date().toISOString(),
      changedFiles: Array.isArray(entry.changedFiles)
        ? entry.changedFiles.filter((f): f is string => typeof f === 'string')
        : [],
      ...(entry.dismissed === true ? { dismissed: true } : {}),
    }
  }

  setPendingUpgrade(appId: string, info: AppPendingUpgradeInfo | null): void {
    if (!isValidAppId(appId)) return
    this.ensureDataDirs()
    const prev = this.readHostState()
    const nextMap: Record<string, AppPendingUpgradeInfo> = {
      ...(prev.pendingUpgrades && typeof prev.pendingUpgrades === 'object'
        ? prev.pendingUpgrades
        : {}),
    }
    if (info === null) {
      if (!Object.hasOwn(nextMap, appId)) return
      delete nextMap[appId]
    } else {
      nextMap[appId] = info
    }
    writeJsonFile(this.statePath, {
      ...prev,
      pendingUpgrades: nextMap,
      updatedAt: new Date().toISOString(),
    })
  }

  dismissPendingUpgrade(appId: string): AppPendingUpgradeInfo | null {
    const existing = this.getPendingUpgrade(appId)
    if (!existing) return null
    const updated: AppPendingUpgradeInfo = { ...existing, dismissed: true }
    this.setPendingUpgrade(appId, updated)
    return updated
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
    meta?: {
      title?: string
      initialPrompt?: string
      scopeKey?: string
      hidden?: boolean
      preview?: string
      pinned?: boolean
      messageCount?: number
    },
  ): SessionTagRecord | null {
    if (!sessionId || (appId !== APP_CENTER_HUB_APP_ID && !isValidAppId(appId))) return null
    const tags = this.readSessionTags()
    const prev = tags[sessionId]
    const now = new Date().toISOString()
    const cleanedTitle = meta?.title !== undefined ? cleanSessionTitle(meta.title) : ''
    const nextMessageCount =
      typeof meta?.messageCount === 'number' &&
      Number.isFinite(meta.messageCount) &&
      meta.messageCount >= 0
        ? Math.floor(meta.messageCount)
        : prev?.messageCount
    const record: SessionTagRecord = {
      appId,
      role,
      presetId: presetId ?? prev?.presetId,
      scopeKey: meta?.scopeKey !== undefined ? meta.scopeKey : prev?.scopeKey,
      title: cleanedTitle || prev?.title,
      initialPrompt: meta?.initialPrompt?.trim() || prev?.initialPrompt,
      hidden:
        meta?.hidden !== undefined
          ? meta.hidden
          : (prev?.hidden ?? (role === 'runtime')),
      preview: meta?.preview !== undefined ? meta.preview : prev?.preview,
      ...(meta?.pinned !== undefined
        ? { pinned: Boolean(meta.pinned) }
        : prev?.pinned !== undefined
          ? { pinned: Boolean(prev.pinned) }
          : {}),
      ...(nextMessageCount !== undefined ? { messageCount: nextMessageCount } : {}),
      createdAt: prev?.createdAt ?? now,
      updatedAt: now,
    }
    tags[sessionId] = record
    this.writeSessionTags(tags)
    return record
  }

  getSessionTag(sessionId: string): SessionTagRecord | null {
    if (!sessionId) return null
    const tags = this.readSessionTags()
    return tags[sessionId] ?? null
  }

  updateSessionTag(
    sessionId: string,
    patch: {
      title?: string
      scopeKey?: string
      preview?: string
      hidden?: boolean
      pinned?: boolean
      messageCount?: number
    },
  ): SessionTagRecord | null {
    if (!sessionId) return null
    const tags = this.readSessionTags()
    const prev = tags[sessionId]
    if (!prev) return null
    const onlyPinnedChanged =
      patch.pinned !== undefined &&
      patch.title === undefined &&
      patch.scopeKey === undefined &&
      patch.preview === undefined &&
      patch.hidden === undefined &&
      patch.messageCount === undefined
    const nextMessageCount =
      typeof patch.messageCount === 'number' &&
      Number.isFinite(patch.messageCount) &&
      patch.messageCount >= 0
        ? Math.floor(patch.messageCount)
        : undefined
    const next: SessionTagRecord = {
      ...prev,
      ...(patch.title !== undefined ? { title: cleanSessionTitle(patch.title) } : {}),
      ...(patch.scopeKey !== undefined ? { scopeKey: patch.scopeKey } : {}),
      ...(patch.preview !== undefined ? { preview: patch.preview } : {}),
      ...(patch.hidden !== undefined ? { hidden: patch.hidden } : {}),
      ...(patch.pinned !== undefined ? { pinned: Boolean(patch.pinned) } : {}),
      ...(nextMessageCount !== undefined ? { messageCount: nextMessageCount } : {}),
      updatedAt: onlyPinnedChanged ? (prev.updatedAt ?? prev.createdAt) : new Date().toISOString(),
    }
    tags[sessionId] = next
    this.writeSessionTags(tags)
    return next
  }

  deleteSessionTag(sessionId: string): boolean {
    if (!sessionId) return false
    const tags = this.readSessionTags()
    if (!Object.hasOwn(tags, sessionId)) return false
    delete tags[sessionId]
    this.writeSessionTags(tags)
    return true
  }

  dismissHubSession(sessionId: string): boolean {
    if (!sessionId) return false
    const tags = this.readSessionTags()
    const prev = tags[sessionId]
    const now = new Date().toISOString()
    tags[sessionId] = prev
      ? { ...prev, dismissed: true, pinned: false, updatedAt: now }
      : {
          appId: APP_CENTER_HUB_APP_ID,
          role: 'build',
          hidden: false,
          dismissed: true,
          createdAt: now,
          updatedAt: now,
        }
    this.writeSessionTags(tags)
    return true
  }

  listHiddenSessionIds(): string[] {
    const tags = this.readSessionTags()
    const ids: string[] = []
    for (const [sid, rec] of Object.entries(tags)) {
      if (!rec) continue
      // Delegated DSH main sessions are ALWAYS visible and never hidden from the DSH sidebar.
      if (rec.delegated === true || rec.hidden === false) continue
      if (rec.hidden === true || (rec.hidden === undefined && rec.role === 'runtime')) {
        ids.push(sid)
      }
    }
    return ids
  }

  tagDelegatedSession(
    sessionId: string,
    appId: string,
    info: { title: string; cwd: string; preset: string; prompt?: string },
  ): SessionTagRecord | null {
    if (!sessionId || (!isValidAppId(appId) && appId !== SYSTEM_HOTKEY_APP_ID)) return null
    const tags = this.readSessionTags()
    const prev = tags[sessionId]
    const now = new Date().toISOString()
    const record: SessionTagRecord = {
      appId,
      role: 'runtime',
      presetId: info.preset || prev?.presetId || 'ptc',
      title: cleanSessionTitle(info.title) || prev?.title || 'DSH 研究任务',
      initialPrompt: info.prompt?.trim() || prev?.initialPrompt,
      hidden: false,
      delegated: true,
      cwd: info.cwd,
      createdAt: prev?.createdAt ?? now,
      updatedAt: now,
    }
    tags[sessionId] = record
    this.writeSessionTags(tags)
    return record
  }

  listDelegatedSessionTags(
    appId?: string,
  ): Array<{ sessionId: string; record: SessionTagRecord }> {
    const tags = this.readSessionTags()
    const out: Array<{ sessionId: string; record: SessionTagRecord }> = []
    for (const [sessionId, record] of Object.entries(tags)) {
      if (!record || record.delegated !== true) continue
      if (appId && record.appId !== appId) continue
      out.push({ sessionId, record })
    }
    out.sort((a, b) => toEpochMs(b.record.updatedAt ?? b.record.createdAt) - toEpochMs(a.record.updatedAt ?? a.record.createdAt))
    return out
  }

  buildFloatingUrl(
    manifest: AppManifestV2,
    bridgeHttpUrl: string,
    entryOverride?: string,
  ): string {
    const rawEntry =
      entryOverride ||
      manifest.runtime?.floating?.entry ||
      manifest.runtime?.entry ||
      'ui/index.html'
    const qIdx = rawEntry.indexOf('?')
    const rawPath = qIdx >= 0 ? rawEntry.slice(0, qIdx) : rawEntry
    const rawQuery = qIdx >= 0 ? rawEntry.slice(qIdx + 1) : ''
    const normalizedEntry = rawPath.replace(/^\/+/, '').replace(/^ui\/+/, '') || 'index.html'
    const token = this.getOrCreateToken(manifest.id)
    const base = bridgeHttpUrl.replace(/\/+$/, '')
    const params = new URLSearchParams(rawQuery)
    params.set('embedded', '1')
    params.set('floating', '1')
    return `${base}/v1/apps/${encodeURIComponent(manifest.id)}/t/${encodeURIComponent(token)}/ui/${normalizedEntry}?${params.toString()}`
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

    const candidates: Array<{
      entry: DshSessionListEntry
      sid: string
      tag: SessionTagRecord | undefined
      directCwd: string | undefined
    }> = []

    for (const entry of hostSessions) {
      if (isChildSessionEntry(entry)) continue
      const sid = entry.id ?? entry.sessionId
      if (!sid || seen.has(sid)) continue
      const tag = tags[sid]
      // Fast-path skip: if session is explicitly tagged to another app, never stat it.
      if (tag && tag.appId !== appId) continue
      const rawCwd = entry.cwd ?? entry.header?.cwd
      const directCwd = typeof rawCwd === 'string' && rawCwd.trim() ? rawCwd : undefined
      // Fast-path skip: if untagged and directCwd is known to belong elsewhere, skip.
      if (!tag && directCwd && !pathMatchesAppDir(directCwd, appDirReal)) continue
      seen.add(sid)
      candidates.push({ entry, sid, tag, directCwd })
    }

    const resolvedCwds = await Promise.all(
      candidates.map(({ entry, directCwd }) =>
        directCwd ? Promise.resolve(directCwd) : this.resolveSessionCwd(entry, persistence),
      ),
    )

    seen.clear()
    for (let i = 0; i < candidates.length; i += 1) {
      const { entry, sid, tag } = candidates[i]!
      const cwd = resolvedCwds[i]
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
        (isMeaningfulSessionTitle(entry.title) ? cleanSessionTitle(entry.title) : undefined) ||
        (isMeaningfulSessionTitle(entry.name) ? cleanSessionTitle(entry.name) : undefined) ||
        (isMeaningfulSessionTitle(entry.header?.title)
          ? cleanSessionTitle(entry.header.title)
          : undefined)
      const tagTitle = isMeaningfulSessionTitle(tag?.title)
        ? cleanSessionTitle(tag.title)
        : undefined

      const resolvedTitle =
        (role === 'runtime' ? tagTitle || dshTitle : dshTitle || tagTitle) ||
        truncatePromptAsTitle(tag?.initialPrompt) ||
        (role === 'runtime' ? 'APP 运行会话' : '构建与迭代会话')

      const entryUpdated = entry.updatedAt ?? entry.header?.updatedAt
      const tagUpdated = tag?.updatedAt ?? tag?.createdAt
      const updatedAt =
        toEpochMs(tagUpdated) > toEpochMs(entryUpdated)
          ? tagUpdated
          : (entryUpdated ?? tagUpdated)

      const info: AppSessionInfo = {
        id: sid,
        title: resolvedTitle,
        initialPrompt: tag?.initialPrompt,
        scopeKey: tag?.scopeKey,
        hidden: tag?.hidden ?? (role === 'runtime'),
        preview: tag?.preview,
        pinned: Boolean(tag?.pinned),
        ...(typeof tag?.messageCount === 'number' ? { messageCount: tag.messageCount } : {}),
        role,
        running: Boolean(entry.running),
        cwd,
        agentPreset,
        createdAt: entry.createdAt ?? entry.header?.createdAt ?? tag?.createdAt,
        updatedAt,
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
          (isMeaningfulSessionTitle(tag.title) ? cleanSessionTitle(tag.title) : undefined) ||
          truncatePromptAsTitle(tag.initialPrompt) ||
          (tag.role === 'runtime' ? 'APP 运行会话' : '构建与迭代会话'),
        initialPrompt: tag.initialPrompt,
        scopeKey: tag.scopeKey,
        hidden: tag.hidden ?? (tag.role === 'runtime'),
        preview: tag.preview,
        pinned: Boolean(tag.pinned),
        ...(typeof tag.messageCount === 'number' ? { messageCount: tag.messageCount } : {}),
        role: tag.role,
        running: false,
        cwd: appDirReal,
        agentPreset: tag.presetId,
        createdAt: tag.createdAt,
        updatedAt: tag.updatedAt ?? tag.createdAt,
      }
      if (tag.role === 'runtime') runtime.push(info)
      else build.push(info)
    }

    const byPinnedAndUpdatedDesc = (a: AppSessionInfo, b: AppSessionInfo) => {
      const pinDiff = Number(Boolean(b.pinned)) - Number(Boolean(a.pinned))
      if (pinDiff !== 0) return pinDiff
      return toEpochMs(b.updatedAt) - toEpochMs(a.updatedAt)
    }
    build.sort(byPinnedAndUpdatedDesc)
    runtime.sort(byPinnedAndUpdatedDesc)
    return { build, runtime }
  }

  readIconPreview(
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
    bridgeHttpUrl?: string,
  ): AppSummary {
    const appDir = this.getAppDir(manifest.id)
    const bundlePath = getBundlePath(manifest.name, manifest.id, this.applicationsDir)
    const bundleInstalled = existsSync(bundlePath)
    const running = bundleInstalled ? findRunningAppPids(manifest.id, bundlePath).length > 0 : false
    const runningSessionCount =
      sessions.build.filter((s) => s.running).length +
      sessions.runtime.filter((s) => s.running).length

    const hasMainView = deriveHasMainView(manifest)
    const displayMode = resolveDisplayMode(manifest, bundleInstalled)

    let embedUrl: string | undefined
    if (hasMainView && bridgeHttpUrl) {
      const rawEntry = manifest.runtime?.entry || 'ui/index.html'
      const normalizedEntry = rawEntry.replace(/^\/+/, '').replace(/^ui\/+/, '') || 'index.html'
      const token = this.getOrCreateToken(manifest.id)
      const base = bridgeHttpUrl.replace(/\/+$/, '')
      embedUrl = `${base}/v1/apps/${encodeURIComponent(manifest.id)}/t/${encodeURIComponent(token)}/ui/${normalizedEntry}?embedded=1`
    }

    const { iconSvg, iconDataUrl } = this.readIconPreview(appDir, manifest.icon)
    const fallbackTime = new Date(0).toISOString()
    const pendingUpgrade = this.getPendingUpgrade(manifest.id)
    return {
      id: manifest.id,
      name: manifest.name,
      description: manifest.description,
      version: manifest.version,
      icon: manifest.icon,
      iconSvg,
      iconDataUrl,
      ...(manifest.packageName ? { packageName: manifest.packageName } : {}),
      appDir,
      bundlePath,
      bundleInstalled,
      running,
      runtimeType: manifest.runtime?.type === 'custom' ? 'custom' : 'native-shell',
      formFactor: deriveFormFactor(manifest),
      displayMode,
      hasMainView,
      source: manifest.source,
      embedUrl,
      primaryShortcut: derivePrimaryShortcut(manifest),
      capabilities: normalizeCapabilities(manifest.capabilities),
      cuaPolicy: manifest.permissions?.cuaPolicy ?? 'ask',
      mode: manifest.mode,
      createdAt: manifest.createdAt ?? fallbackTime,
      updatedAt: manifest.updatedAt ?? manifest.createdAt ?? fallbackTime,
      buildSessionCount: sessions.build.length,
      runtimeSessionCount: sessions.runtime.length,
      runningSessionCount,
      ...(manifest.provides?.actions?.length
        ? { exposedActions: manifest.provides.actions }
        : {}),
      ...(manifest.settings?.length ? { settingsSchema: manifest.settings } : {}),
      ...(manifest.settingsEntry ? { settingsEntry: manifest.settingsEntry } : {}),
      ...(pendingUpgrade ? { pendingUpgrade } : { pendingUpgrade: null }),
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
    const hostSessions = prefetchedSessions ?? (await this.discoverAllHostSessions(ctx))
    const active: ActiveBuildSummary[] = []
    const seenIds = new Set<string>()

    // 1. Running App Center Hub sessions (`__app_center_hub__`)
    const hubSessions = await this.listHubSessions(ctx, hostSessions)
    for (const hs of hubSessions) {
      if (!hs.running || seenIds.has(hs.id)) continue
      seenIds.add(hs.id)
      const updatedIso =
        typeof hs.updatedAt === 'number'
          ? new Date(hs.updatedAt).toISOString()
          : typeof hs.updatedAt === 'string'
            ? hs.updatedAt
            : undefined
      const snap = liveActivity
        ? liveActivity.snapshot(hs.id, { running: true, activeSubagents: 0, pendingInput: [] })
        : undefined
      active.push({
        appId: hs.appId || APP_CENTER_HUB_APP_ID,
        appName: hs.appName || hs.title || 'APP 中心助手',
        sessionId: hs.id,
        title: hs.title,
        initialPrompt: hs.initialPrompt,
        running: true,
        phase: snap?.phase,
        detail: snap?.detail,
        updatedAt: updatedIso,
      })
    }

    // 2. Running per-app build sessions (fallback for untagged sessions matched by cwd)
    for (const id of ids) {
      const manifest = this.readManifest(id)
      if (!manifest) continue
      const sessions = await this.listSessionsForApp(id, ctx, hostSessions)
      for (const s of sessions.build) {
        if (!s.running || seenIds.has(s.id)) continue
        seenIds.add(s.id)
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

  /**
   * Lists all visible App Center Hub & App Build/Iterate conversations (`role === 'build'`)
   * across `__app_center_hub__` and all installed apps, sorted pinned-first then newest-first.
   */
  async listHubSessions(
    ctx?: DshHostContext,
    prefetchedSessions?: DshSessionListEntry[],
  ): Promise<HubSessionItem[]> {
    const tags = this.readSessionTags()
    const hostSessions = prefetchedSessions ?? (await this.discoverAllHostSessions(ctx))
    const hostById = new Map<string, DshSessionListEntry>()
    for (const entry of hostSessions) {
      if (isChildSessionEntry(entry)) continue
      const sid = entry.id ?? entry.sessionId
      if (sid && !hostById.has(sid)) hostById.set(sid, entry)
    }

    const manifestNameCache = new Map<string, string>()
    const resolveAppName = (appId: string | undefined): string | undefined => {
      if (!appId || appId === APP_CENTER_HUB_APP_ID) return undefined
      if (manifestNameCache.has(appId)) return manifestNameCache.get(appId)
      const m = this.readManifest(appId)
      const name = m?.name || appId
      manifestNameCache.set(appId, name)
      return name
    }

    const seen = new Set<string>()
    const items: HubSessionItem[] = []

    // 1. All tagged `role === 'build'` sessions (both hub and per-app)
    for (const [sid, tag] of Object.entries(tags)) {
      if (!tag) continue
      if (tag.dismissed === true) {
        seen.add(sid)
        continue
      }
      if (tag.role !== 'build' || tag.delegated === true) continue
      seen.add(sid)
      const host = hostById.get(sid)
      const dshTitle =
        (isMeaningfulSessionTitle(host?.title) ? cleanSessionTitle(host?.title) : undefined) ||
        (isMeaningfulSessionTitle(host?.name) ? cleanSessionTitle(host?.name) : undefined) ||
        (isMeaningfulSessionTitle(host?.header?.title)
          ? cleanSessionTitle(host?.header?.title)
          : undefined)
      const tagTitle = isMeaningfulSessionTitle(tag.title) ? cleanSessionTitle(tag.title) : undefined
      const title =
        tagTitle ||
        dshTitle ||
        truncatePromptAsTitle(tag.initialPrompt) ||
        'APP 中心对话'
      const entryUpdated = host?.updatedAt ?? host?.header?.updatedAt
      const tagUpdated = tag.updatedAt ?? tag.createdAt
      const updatedAt =
        toEpochMs(tagUpdated) > toEpochMs(entryUpdated)
          ? tagUpdated
          : (entryUpdated ?? tagUpdated)
      const isHub = tag.appId === APP_CENTER_HUB_APP_ID
      const appName = resolveAppName(tag.appId)

      items.push({
        id: sid,
        title,
        ...(isHub ? { appId: APP_CENTER_HUB_APP_ID } : { appId: tag.appId, appName }),
        ...(tag.initialPrompt ? { initialPrompt: tag.initialPrompt } : {}),
        ...(tag.preview ? { preview: tag.preview } : {}),
        running: Boolean(host?.running),
        ...(tag.pinned ? { pinned: true } : {}),
        ...(typeof tag.messageCount === 'number' ? { messageCount: tag.messageCount } : {}),
        createdAt: host?.createdAt ?? host?.header?.createdAt ?? tag.createdAt,
        updatedAt,
      })
    }

    // 2. Also include any untagged host sessions created with an App Center preset
    for (const [sid, entry] of hostById.entries()) {
      if (seen.has(sid)) continue
      const preset = entry.agentPreset ?? entry.preset ?? entry.header?.agentPreset
      if (typeof preset !== 'string' || !preset.startsWith('app-center-')) continue
      seen.add(sid)
      const title =
        (isMeaningfulSessionTitle(entry.title) ? cleanSessionTitle(entry.title) : undefined) ||
        (isMeaningfulSessionTitle(entry.name) ? cleanSessionTitle(entry.name) : undefined) ||
        (isMeaningfulSessionTitle(entry.header?.title)
          ? cleanSessionTitle(entry.header?.title)
          : undefined) ||
        'APP 中心对话'
      items.push({
        id: sid,
        title,
        appId: APP_CENTER_HUB_APP_ID,
        running: Boolean(entry.running),
        createdAt: entry.createdAt ?? entry.header?.createdAt,
        updatedAt: entry.updatedAt ?? entry.header?.updatedAt ?? entry.createdAt,
      })
    }

    items.sort((a, b) => {
      if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1
      return toEpochMs(b.updatedAt) - toEpochMs(a.updatedAt)
    })
    return items
  }

  async listAppSummaries(ctx?: DshHostContext, bridgeHttpUrl?: string): Promise<AppSummary[]> {
    const ids = this.listAppIds()
    if (ids.length === 0) return []
    const hostSessions = await this.discoverAllHostSessions(ctx)
    const summaries: AppSummary[] = []
    for (const id of ids) {
      const manifest = this.readManifest(id)
      if (!manifest) continue
      const sessions = await this.listSessionsForApp(id, ctx, hostSessions)
      summaries.push(this.buildSummary(manifest, sessions, bridgeHttpUrl))
    }
    summaries.sort((a, b) => toEpochMs(b.updatedAt) - toEpochMs(a.updatedAt))
    return summaries
  }

  async getAppDetail(appId: string, ctx?: DshHostContext, bridgeHttpUrl?: string): Promise<AppDetail | null> {
    const manifest = this.readManifest(appId)
    if (!manifest) return null
    const sessions = await this.listSessionsForApp(appId, ctx)
    const app = this.buildSummary(manifest, sessions, bridgeHttpUrl)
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

    // Remove centralized hotkey bindings, capability policy overlay, & pending upgrade record for this app
    this.removeHotkeysForApp(appId)
    this.deleteAppCapabilityPolicyOverride(appId)
    this.setPendingUpgrade(appId, null)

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
