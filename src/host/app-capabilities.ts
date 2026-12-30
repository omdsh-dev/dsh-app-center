/**
 * Per-APP Capability Governance, Skill-Based DSH Exposure & Execution Engine (`src/host/app-capabilities.ts`).
 *
 * Architecture:
 *   - Unified plugin-facing catalog & invocation via `appCenterCapabilities` (NO per-APP
 *     Cordis fibers or `dsh-app-center/app/<appId>` Typert sprawl).
 *   - Per-action 3-way exposure controls (`allowOtherApps`, `allowDsh`, `allowPlugins`) +
 *     per-APP outbound controls (`allowCallOtherApps`, `callOtherAppsScope`, `allowedTargets`,
 *     `allowDshDelegation`), persisted in `state.json` overlay so app updates never lose user settings.
 *   - Skill-based DSH & cross-app discovery via `ctx.skills.registerProvider` (`dsh-app-center-apps`),
 *     exposing one dynamic Skill per installed APP (`dsh-app-<appId>`) whenever >= 1 action has
 *     `allowDsh === true` or `allowOtherApps === true`, paired with ONE single universal tool
 *     `app_center_call({ appId, action, input })` (zero per-action global tool sprawl).
 *   - Scoped `delegate_to_dsh` tool (`ctx.tools.include`) visible ONLY to APP runtime sessions
 *     whose owning APP has `allowDshDelegation === true`.
 *   - Execution modes:
 *       - `headless`: Isolated Node child process (`spawn(process.execPath, [jailedHandler])`),
 *         stdin JSON -> stdout JSON with strict timeout & output caps. NEVER `import()`s user code!
 *       - `ui-rpc`: Dispatches `capability:invoke` over the app's Bridge WebSocket connection,
 *         automatically waking/navigating to offline apps according to `wakeMode`.
 */
import { spawn } from 'node:child_process'
import { existsSync, realpathSync, statSync } from 'node:fs'
import { isAbsolute, join, resolve, sep } from 'node:path'
import { RemoteError } from '@deepseek-ai/dsh-typert-protocol'
import { jsonSchemaToZod, sanitizeJsonSchema } from '../shared/json-schema-zod.ts'
import {
  APP_CENTER_CALL_TOOL_NAME,
  APP_CENTER_HUB_APP_ID,
  PRESET_ORDINARY_ID,
  PRESET_PROFESSIONAL_ID,
  buildAppSkillName,
  buildDshToolName,
  buildSelfRuntimeToolName,
  resolveDisplayMode,
  type AppCapabilityCatalogEntry,
  type AppManifestV2,
  type AppProvidedAction,
  type CapabilityInvokeOptions,
  type CapabilityInvokeResult,
  type DelegatedSessionInfo,
  type ExposedCapabilityInfo,
  type GlobalHotkeyBinding,
  type HotkeyConflictInfo,
  type ModelSelectionChoice,
  type ResolvedAppCapabilityPolicy,
  type UpdateCapabilityPolicyRequest,
} from '../shared/types.ts'
import { getBundlePath, launchBundle, packageApp } from './packager.ts'
import type { AppRegistry } from './registry.ts'
import {
  getHostService,
  type DshHostContext,
  type DshSkillCandidate,
  type DshSkillDefinition,
  type DshSkillLookupOptions,
  type DshSkillProviderControl,
  type DshSkillService,
  type DshToolDefinition,
  type DshToolRunContext,
  type DshToolsService,
} from './types-dsh.ts'

const DEFAULT_CAPABILITY_TIMEOUT_MS = 15_000
const MAX_CAPABILITY_TIMEOUT_MS = 60_000
const DEFAULT_UI_WAKE_TIMEOUT_MS = 8_000
const MAX_HEADLESS_STDOUT_BYTES = 2 * 1024 * 1024
const MAX_HEADLESS_STDERR_BYTES = 256 * 1024

export const DELEGATE_TO_DSH_TOOL_NAME = 'delegate_to_dsh'
export const APP_CENTER_SKILLS_PROVIDER_NAME = 'dsh-app-center-apps'
export const APP_CENTER_SKILL_RANK = 550
export { APP_CENTER_CALL_TOOL_NAME, buildAppSkillName }

export interface DelegateSessionInput {
  title?: string
  prompt: string
  cwd?: string
  createDir?: boolean
  preset?: 'ptc' | 'standard' | 'minimal'
  model?: ModelSelectionChoice
  contextSummary?: string
  metadata?: Record<string, unknown>
  autoOpen?: boolean
}

export interface CapabilityBridgeAdapter {
  getStatus(): { httpUrl: string; wsUrl: string } | null
  hasAppWsClient(appId: string): boolean
  waitForAppWsClient(appId: string, timeoutMs: number, signal?: AbortSignal): Promise<boolean>
  invokeAppUiCapability(
    appId: string,
    action: string,
    input: unknown,
    timeoutMs: number,
    signal?: AbortSignal,
  ): Promise<{ ok: boolean; result?: unknown; error?: string }>
  openAppFloating(appId: string): Promise<{ ok: boolean; visible: boolean }>
}

export interface AppCapabilitiesManagerOptions {
  ctx: DshHostContext
  registry: AppRegistry
  bridge: CapabilityBridgeAdapter
  delegateSessionForApp?: (appId: string, opts: DelegateSessionInput) => Promise<DelegatedSessionInfo>
  hasActiveEventSubscribers?: () => boolean
  emitNavigateApp?: (appId: string, reason: string) => void
  onCapabilitiesChanged?: (appId: string | undefined, capabilities: ExposedCapabilityInfo[]) => void
  launchBundle?: (bundlePath: string) => { bundlePath: string; launched: boolean }
  shellBinaryPath?: string
  skipCodesign?: boolean
  wakeTimeoutMs?: number
}

function toLosslessJson(value: unknown): unknown {
  if (value === undefined) return null
  try {
    return JSON.parse(JSON.stringify(value))
  } catch {
    return String(value)
  }
}

function isScalarOfType(type: string, value: unknown): boolean {
  if (type === 'string') return typeof value === 'string'
  if (type === 'number') return typeof value === 'number' && Number.isFinite(value)
  if (type === 'integer') return typeof value === 'number' && Number.isInteger(value)
  if (type === 'boolean') return typeof value === 'boolean'
  if (type === 'null') return value === null
  return false
}

const DSH_SCHEMA_TYPES = new Set([
  'object',
  'array',
  'string',
  'number',
  'integer',
  'boolean',
  'null',
])

/**
 * Projects an arbitrary JSON Schema into DSH 0.4.x `@deepseek-ai/dsh-tools`'s enforced
 * JSON Schema subset (`type`/`oneOf`/`properties`/`required`/`additionalProperties`/`items`/
 * `enum`/`const` + lossless annotations `description`/`title`/`default`/`examples`) so
 * `ctx.tools.register()` NEVER fails `assertSupportedJsonSchema` on user APP schemas.
 */
export function toDshToolJsonSchema(
  raw: unknown,
  options?: { requireObjectRoot?: boolean; depth?: number },
): Record<string, unknown> {
  const depth = options?.depth ?? 0
  const fallbackObject: Record<string, unknown> = {
    type: 'object',
    properties: {},
    additionalProperties: true,
  }
  if (depth > 8 || !raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return options?.requireObjectRoot ? fallbackObject : {}
  }

  const rec = raw as Record<string, unknown>
  const out: Record<string, unknown> = {}

  if (typeof rec.description === 'string') out.description = rec.description
  if (typeof rec.title === 'string') out.title = rec.title
  if ('default' in rec && rec.default !== undefined) {
    out.default = toLosslessJson(rec.default)
  }
  if ('examples' in rec && rec.examples !== undefined) {
    out.examples = toLosslessJson(rec.examples)
  }

  if (Array.isArray(rec.oneOf) && rec.oneOf.length >= 2 && !options?.requireObjectRoot) {
    out.oneOf = rec.oneOf.map((branch) => toDshToolJsonSchema(branch, { depth: depth + 1 }))
    return out
  }

  let schemaType = typeof rec.type === 'string' ? rec.type : undefined
  if (Array.isArray(rec.type)) {
    const firstValid = rec.type.find(
      (t): t is string => typeof t === 'string' && DSH_SCHEMA_TYPES.has(t) && t !== 'null',
    )
    schemaType = firstValid ?? (rec.type.includes('null') ? 'null' : undefined)
  }
  if (!schemaType && rec.properties && typeof rec.properties === 'object') {
    schemaType = 'object'
  }
  if (!schemaType && rec.items && typeof rec.items === 'object') {
    schemaType = 'array'
  }
  if (options?.requireObjectRoot && schemaType !== 'object') {
    schemaType = 'object'
  }
  if (!schemaType || !DSH_SCHEMA_TYPES.has(schemaType)) {
    return options?.requireObjectRoot ? { ...fallbackObject, ...out } : out
  }

  out.type = schemaType

  if (schemaType === 'object') {
    const cleanProps: Record<string, Record<string, unknown>> = {}
    if (rec.properties && typeof rec.properties === 'object' && !Array.isArray(rec.properties)) {
      for (const [k, v] of Object.entries(rec.properties as Record<string, unknown>)) {
        cleanProps[k] = toDshToolJsonSchema(v, { depth: depth + 1 })
      }
    }
    out.properties = cleanProps
    if (Array.isArray(rec.required)) {
      const req = [...new Set(
        rec.required.filter(
          (k): k is string => typeof k === 'string' && Object.prototype.hasOwnProperty.call(cleanProps, k),
        ),
      )]
      if (req.length > 0) out.required = req
    }
    if (typeof rec.additionalProperties === 'boolean') {
      out.additionalProperties = rec.additionalProperties
    }
    return out
  }

  if (schemaType === 'array') {
    if (rec.items && typeof rec.items === 'object' && !Array.isArray(rec.items)) {
      out.items = toDshToolJsonSchema(rec.items, { depth: depth + 1 })
    }
    return out
  }

  // Scalar types: string | number | integer | boolean | null
  if (Array.isArray(rec.enum) && rec.enum.length > 0) {
    const validEnum = rec.enum.filter((v) => isScalarOfType(schemaType!, v))
    if (validEnum.length > 0) {
      out.enum = validEnum
    }
  }
  if ('const' in rec && isScalarOfType(schemaType, rec.const)) {
    if (!Array.isArray(out.enum) || (out.enum as unknown[]).includes(rec.const)) {
      out.const = rec.const
    }
  }
  return out
}

function resolveJailedHandlerPath(appDir: string, relHandler: string): string {
  const trimmed = String(relHandler || '').trim()
  if (!trimmed || trimmed.includes('\0') || isAbsolute(trimmed)) {
    throw new RemoteError(
      'app-center/bad-request',
      `Invalid headless handler path "${relHandler}": must be a relative path inside the app directory.`,
      { field: 'handler' },
    )
  }
  if (!existsSync(appDir)) {
    throw new RemoteError('app-center/not-found', `App directory does not exist: ${appDir}`, {})
  }
  const realAppDir = realpathSync(appDir)
  const candidate = resolve(realAppDir, trimmed)
  if (candidate !== realAppDir && !candidate.startsWith(realAppDir + sep)) {
    throw new RemoteError(
      'app-center/forbidden',
      `Headless handler "${relHandler}" escapes app directory.`,
      { reason: 'path-traversal' },
    )
  }
  if (!existsSync(candidate)) {
    throw new RemoteError(
      'app-center/not-found',
      `Headless handler file not found: "${relHandler}".`,
      {},
    )
  }
  const realCandidate = realpathSync(candidate)
  if (realCandidate !== realAppDir && !realCandidate.startsWith(realAppDir + sep)) {
    throw new RemoteError(
      'app-center/forbidden',
      `Headless handler symlink "${relHandler}" escapes app directory.`,
      { reason: 'symlink-traversal' },
    )
  }
  const st = statSync(realCandidate)
  if (!st.isFile()) {
    throw new RemoteError(
      'app-center/bad-request',
      `Headless handler "${relHandler}" is not a regular file.`,
      { field: 'handler' },
    )
  }
  return realCandidate
}

function parseHeadlessJsonOutput(stdout: string): { ok: boolean; result?: unknown; error?: string } {
  const trimmed = stdout.trim()
  if (!trimmed) {
    return { ok: false, error: 'Headless handler produced empty stdout.' }
  }
  try {
    const parsed = JSON.parse(trimmed) as unknown
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      const rec = parsed as Record<string, unknown>
      if (typeof rec.ok === 'boolean') {
        return {
          ok: rec.ok,
          ...('result' in rec ? { result: rec.result } : {}),
          ...(typeof rec.error === 'string' ? { error: rec.error } : {}),
        }
      }
      return { ok: true, result: parsed }
    }
    return { ok: true, result: parsed }
  } catch {
    const lines = trimmed
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)
    for (let i = lines.length - 1; i >= 0; i -= 1) {
      try {
        const parsed = JSON.parse(lines[i]!) as unknown
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          const rec = parsed as Record<string, unknown>
          if (typeof rec.ok === 'boolean') {
            return {
              ok: rec.ok,
              ...('result' in rec ? { result: rec.result } : {}),
              ...(typeof rec.error === 'string' ? { error: rec.error } : {}),
            }
          }
          return { ok: true, result: parsed }
        }
      } catch {
        // continue scanning upwards
      }
    }
    return {
      ok: false,
      error: `Headless handler returned invalid JSON: ${trimmed.slice(0, 240)}`,
    }
  }
}

export class AppCapabilitiesManager {
  private readonly ctx: DshHostContext
  private readonly registry: AppRegistry
  private readonly bridge: CapabilityBridgeAdapter
  private readonly options: AppCapabilitiesManagerOptions
  private readonly selfRuntimeToolsCache = new Map<
    string,
    { mtimeMs: number; tools: DshToolDefinition[] }
  >()
  private readonly universalCallTool: DshToolDefinition
  private activeToolsService: DshToolsService | null = null
  private activeSkillsService: DshSkillService | null = null
  private skillProviderControl: DshSkillProviderControl | null = null
  private disposeSkillProvider: (() => void) | null = null
  private disposeUniversalCallInclusion: (() => void) | null = null
  private disposeUniversalCallRegistration: (() => void) | null = null
  private disposeDelegateInclusion: (() => void) | null = null
  private disposeSelfRuntimeInclusion: (() => void) | null = null
  private lastDiskAppsSignature = ''
  private lastKnownAppIds = new Set<string>()
  private disposed = false

  constructor(options: AppCapabilitiesManagerOptions) {
    this.ctx = options.ctx
    this.registry = options.registry
    this.bridge = options.bridge
    this.options = options
    this.universalCallTool = this.buildUniversalCallTool()
    const initialSnap = this.captureDiskAppsSnapshot()
    this.lastDiskAppsSignature = initialSnap.signature
    this.lastKnownAppIds = initialSnap.appIds

    this.bindToolsService()
    this.bindSkillsService()
  }

  private captureDiskAppsSnapshot(): { signature: string; appIds: Set<string> } {
    const ids = this.registry.listAppIds()
    const appIds = new Set<string>(ids)
    const parts: string[] = []
    for (const appId of ids) {
      const manifest = this.registry.readManifest(appId)
      if (!manifest) {
        parts.push(`${appId}:invalid`)
        continue
      }
      parts.push(`${appId}|${JSON.stringify(manifest)}`)
    }
    return { signature: parts.join('\n'), appIds }
  }

  private refreshDiskSnapshot(): void {
    const snap = this.captureDiskAppsSnapshot()
    this.lastDiskAppsSignature = snap.signature
    this.lastKnownAppIds = snap.appIds
  }

  /* ---------------- DSH Tools Reactive Binding ---------------- */

  private bindToolsService(): void {
    const attach = (tools: DshToolsService) => {
      if (this.disposed) return
      if (this.activeToolsService === tools) return
      this.detachToolsService()
      this.activeToolsService = tools
      this.registerUniversalCallTool(tools)
      this.registerDelegateToDshInclusion(tools)
      this.registerSelfRuntimeToolsInclusion(tools)
      this.syncUniversalCallFallbackRegistration()
    }

    if (typeof this.ctx.inject === 'function') {
      try {
        this.ctx.inject(['tools'], (toolsCtx) => {
          const svc = getHostService<DshToolsService>(toolsCtx, 'tools')
          if (!svc) return
          attach(svc)
          const effectHost = toolsCtx as unknown as {
            effect?: (fn: () => () => void, label?: string) => void
          }
          if (typeof effectHost.effect === 'function') {
            effectHost.effect(() => () => {
              if (this.activeToolsService === svc) {
                this.detachToolsService()
              }
            }, 'app-center:dsh-tools-sync')
          }
        })
      } catch {
        // Fallback below for non-Cordis test contexts
      }
    }

    const immediate = getHostService<DshToolsService>(this.ctx, 'tools')
    if (immediate) {
      attach(immediate)
    }
  }

  private detachToolsService(): void {
    this.selfRuntimeToolsCache.clear()
    if (this.disposeUniversalCallInclusion) {
      try {
        this.disposeUniversalCallInclusion()
      } catch {
        // ignore
      }
      this.disposeUniversalCallInclusion = null
    }
    if (this.disposeUniversalCallRegistration) {
      try {
        this.disposeUniversalCallRegistration()
      } catch {
        // ignore
      }
      this.disposeUniversalCallRegistration = null
    }
    if (this.disposeDelegateInclusion) {
      try {
        this.disposeDelegateInclusion()
      } catch {
        // ignore
      }
      this.disposeDelegateInclusion = null
    }
    if (this.disposeSelfRuntimeInclusion) {
      try {
        this.disposeSelfRuntimeInclusion()
      } catch {
        // ignore
      }
      this.disposeSelfRuntimeInclusion = null
    }
    this.activeToolsService = null
  }

  /* ---------------- DSH Skills Reactive Binding (`ctx.skills.registerProvider`) ---------------- */

  private bindSkillsService(): void {
    const attach = (skills: DshSkillService) => {
      if (this.disposed) return
      if (this.activeSkillsService === skills) return
      if (typeof skills.registerProvider !== 'function') return
      this.detachSkillsService()
      this.activeSkillsService = skills
      try {
        this.disposeSkillProvider = skills.registerProvider((control) => {
          this.skillProviderControl = control
          return {
            name: APP_CENTER_SKILLS_PROVIDER_NAME,
            list: (options: DshSkillLookupOptions) => this.listAppSkillCandidates(options),
            get: (candidate: DshSkillCandidate, options: DshSkillLookupOptions) =>
              this.getAppSkillDefinition(candidate, options),
          }
        })
      } catch (err) {
        console.warn('[dsh-app-center] failed to register dynamic ctx.skills provider:', err)
        this.activeSkillsService = null
        this.skillProviderControl = null
        this.disposeSkillProvider = null
      }
    }

    if (typeof this.ctx.inject === 'function') {
      try {
        this.ctx.inject(['skills'], (skillsCtx) => {
          const svc = getHostService<DshSkillService>(skillsCtx, 'skills')
          if (!svc) return
          attach(svc)
          const effectHost = skillsCtx as unknown as {
            effect?: (fn: () => () => void, label?: string) => void
          }
          if (typeof effectHost.effect === 'function') {
            effectHost.effect(() => () => {
              if (this.activeSkillsService === svc) {
                this.detachSkillsService()
              }
            }, 'app-center:dsh-skills-provider')
          }
        })
      } catch {
        // Fallback below for non-Cordis test contexts
      }
    }

    const immediate =
      getHostService<DshSkillService>(this.ctx, 'skills') ??
      getHostService<DshSkillService>(this.ctx, 'skill')
    if (immediate) {
      attach(immediate)
    }
  }

  private detachSkillsService(): void {
    if (this.disposeSkillProvider) {
      try {
        this.disposeSkillProvider()
      } catch {
        // ignore
      }
      this.disposeSkillProvider = null
    }
    this.skillProviderControl = null
    this.activeSkillsService = null
  }

  private invalidateSkillsCatalog(): void {
    try {
      this.skillProviderControl?.invalidate()
    } catch {
      // ignore
    }
  }

  private getSkillCallableActions(
    manifest: AppManifestV2,
    policy: ResolvedAppCapabilityPolicy,
  ): Array<{ action: AppProvidedAction; allowDsh: boolean; allowOtherApps: boolean }> {
    const actions = manifest.provides?.actions ?? []
    const enabled: Array<{ action: AppProvidedAction; allowDsh: boolean; allowOtherApps: boolean }> = []
    for (const action of actions) {
      const flags = policy.actions[action.name]
      const allowDsh = flags?.allowDsh === true
      const allowOtherApps = flags?.allowOtherApps === true
      if (!allowDsh && !allowOtherApps) continue
      enabled.push({ action, allowDsh, allowOtherApps })
    }
    return enabled
  }

  private async listAppSkillCandidates(
    options: DshSkillLookupOptions,
  ): Promise<readonly DshSkillCandidate[]> {
    if (this.disposed || options?.signal?.aborted) return []
    const candidates: DshSkillCandidate[] = []
    const usedNames = new Set<string>()

    for (const appId of this.registry.listAppIds()) {
      if (options?.signal?.aborted) return []
      const manifest = this.registry.readManifest(appId)
      if (!manifest) continue
      const policy = this.registry.resolveAppCapabilityPolicy(appId, manifest)
      const enabled = this.getSkillCallableActions(manifest, policy)
      if (enabled.length === 0) continue

      let skillName = buildAppSkillName(manifest.id)
      if (usedNames.has(skillName)) {
        let suffix = 2
        while (usedNames.has(`${skillName}-${suffix}`)) suffix += 1
        skillName = `${skillName}-${suffix}`
      }
      usedNames.add(skillName)

      const actionTitles = enabled
        .map(({ action }) => action.title || action.name)
        .slice(0, 6)
      const extraCount = enabled.length > 6 ? ` (+${enabled.length - 6} more)` : ''
      const summaryDesc = manifest.description
        ? `${manifest.name}: ${manifest.description} Actions: ${actionTitles.join(', ')}${extraCount}.`
        : `${manifest.name} App Center actions: ${actionTitles.join(', ')}${extraCount}.`

      candidates.push({
        name: skillName,
        description: summaryDesc,
        whenToUse: `Load when you need to invoke ${manifest.name} (${manifest.id}) capabilities via ${APP_CENTER_CALL_TOOL_NAME}.`,
        invocation: { modelInvocable: true, userInvocable: false },
        source: 'runtime',
        provider: APP_CENTER_SKILLS_PROVIDER_NAME,
        rank: APP_CENTER_SKILL_RANK,
        locator: { appId: manifest.id },
      })
    }

    return candidates
  }

  private async getAppSkillDefinition(
    candidate: DshSkillCandidate,
    options: DshSkillLookupOptions,
  ): Promise<DshSkillDefinition | undefined> {
    if (this.disposed || options?.signal?.aborted) return undefined
    const locatorObj =
      candidate?.locator && typeof candidate.locator === 'object'
        ? (candidate.locator as { appId?: unknown })
        : undefined
    let appId = typeof locatorObj?.appId === 'string' ? locatorObj.appId : ''
    if (!appId) {
      appId =
        this.registry
          .listAppIds()
          .find((id) => buildAppSkillName(id) === candidate.name) ?? ''
    }
    if (!appId) return undefined

    const manifest = this.registry.readManifest(appId)
    if (!manifest) return undefined
    const policy = this.registry.resolveAppCapabilityPolicy(appId, manifest)
    const enabled = this.getSkillCallableActions(manifest, policy)
    if (enabled.length === 0) return undefined

    const lines: string[] = [
      `# ${manifest.name} (\`${manifest.id}\`)`,
      '',
    ]
    if (manifest.description) {
      lines.push(manifest.description, '')
    }
    lines.push(
      `Invoke any enabled action below with the universal tool \`${APP_CENTER_CALL_TOOL_NAME}\`:`,
      '',
      '```json',
      JSON.stringify({ appId: manifest.id, action: '<actionName>', input: {} }, null, 2),
      '```',
      '',
      '## Available Actions',
      '',
    )

    for (const { action, allowDsh, allowOtherApps } of enabled) {
      const heading = action.title ? `### \`${action.name}\` — ${action.title}` : `### \`${action.name}\``
      const audiences: string[] = []
      if (allowDsh) audiences.push('DSH main chat')
      if (allowOtherApps) audiences.push('App Center Hub & other App Center apps')
      lines.push(
        heading,
        '',
        action.description,
        '',
        `- **Mode**: \`${action.mode}\`${action.readOnly ? ' (read-only)' : ''}`,
        `- **Callable from**: ${audiences.join(', ')}`,
        '- **Input Schema**:',
        '```json',
        JSON.stringify(sanitizeJsonSchema(action.inputSchema), null, 2),
        '```',
      )
      if (action.outputSchema) {
        lines.push(
          '- **Output Schema**:',
          '```json',
          JSON.stringify(sanitizeJsonSchema(action.outputSchema), null, 2),
          '```',
        )
      }
      lines.push('')
    }

    return {
      name: candidate.name,
      description: candidate.description,
      ...(candidate.whenToUse ? { whenToUse: candidate.whenToUse } : {}),
      invocation: { modelInvocable: true, userInvocable: false },
      source: 'runtime',
      provider: APP_CENTER_SKILLS_PROVIDER_NAME,
      content: lines.join('\n').trimEnd(),
    }
  }

  /** Lists currently exposed dynamic Skill names (for diagnostics & tests). */
  listRegisteredSkillNames(): string[] {
    if (this.disposed) return []
    const names: string[] = []
    for (const appId of this.registry.listAppIds()) {
      const manifest = this.registry.readManifest(appId)
      if (!manifest) continue
      const policy = this.registry.resolveAppCapabilityPolicy(appId, manifest)
      if (this.getSkillCallableActions(manifest, policy).length > 0) {
        names.push(buildAppSkillName(manifest.id))
      }
    }
    return names.sort()
  }

  private hasAnyDshEnabledAction(): boolean {
    if (this.disposed) return false
    for (const appId of this.registry.listAppIds()) {
      const manifest = this.registry.readManifest(appId)
      if (!manifest) continue
      const actions = manifest.provides?.actions ?? []
      if (actions.length === 0) continue
      const policy = this.registry.resolveAppCapabilityPolicy(appId, manifest)
      if (actions.some((a) => policy.actions[a.name]?.allowDsh === true)) {
        return true
      }
    }
    return false
  }

  private hasAnySkillCallableAction(): boolean {
    if (this.disposed) return false
    for (const appId of this.registry.listAppIds()) {
      const manifest = this.registry.readManifest(appId)
      if (!manifest) continue
      const policy = this.registry.resolveAppCapabilityPolicy(appId, manifest)
      if (this.getSkillCallableActions(manifest, policy).length > 0) {
        return true
      }
    }
    return false
  }

  private canScopeUseUniversalCall(scope: unknown): boolean {
    if (this.disposed) return false
    const callerAppId = this.resolveRuntimeAppIdFromScope(scope)
    if (callerAppId) {
      return this.listCapabilitiesForApp(callerAppId).length > 0
    }
    if (this.isAppCenterHubScope(scope)) {
      return this.hasAnySkillCallableAction()
    }
    return this.hasAnyDshEnabledAction()
  }

  private buildUniversalCallTool(): DshToolDefinition {
    return {
      name: APP_CENTER_CALL_TOOL_NAME,
      description:
        'Invoke an exposed capability action on an installed App Center app. Read the app’s dynamic Skill (`dsh-app-<appId>`) first to inspect available actions and their input schemas.',
      parameters: toDshToolJsonSchema(
        {
          type: 'object',
          properties: {
            appId: {
              type: 'string',
              description: 'Target installed App Center app identifier (e.g. "knowledge-studio").',
            },
            action: {
              type: 'string',
              description: 'Declared capability action name exposed by the target app.',
            },
            input: {
              type: 'object',
              description: 'Optional structured JSON input object matching the action’s inputSchema.',
              properties: {},
              additionalProperties: true,
            },
          },
          required: ['appId', 'action'],
          additionalProperties: false,
        },
        { requireObjectRoot: true },
      ),
      host: 'independent',
      timeoutMs: MAX_CAPABILITY_TIMEOUT_MS,
      isConcurrencySafe: (rawArgs: unknown) => {
        if (!rawArgs || typeof rawArgs !== 'object' || Array.isArray(rawArgs)) return false
        const rec = rawArgs as Record<string, unknown>
        const appId = typeof rec.appId === 'string' ? rec.appId.trim() : ''
        const actionName = typeof rec.action === 'string' ? rec.action.trim() : ''
        if (!appId || !actionName) return false
        const manifest = this.registry.readManifest(appId)
        const act = manifest?.provides?.actions?.find((a) => a.name === actionName)
        return act?.readOnly === true
      },
      output: {
        schema: {
          type: 'object',
          properties: {
            ok: { type: 'boolean' },
            appId: { type: 'string' },
            action: { type: 'string' },
            result: { description: 'Structured JSON result returned by the APP capability.' },
            error: { type: 'string' },
          },
          required: ['ok', 'appId', 'action'],
          additionalProperties: true,
        },
        render: (_args, value) => [{ type: 'text', text: JSON.stringify(value) }],
      },
      execute: async (rawArgs: unknown, exec: DshToolRunContext) => {
        const args =
          rawArgs && typeof rawArgs === 'object' && !Array.isArray(rawArgs)
            ? (rawArgs as Record<string, unknown>)
            : {}
        const appId = typeof args.appId === 'string' ? args.appId.trim() : ''
        const actionName = typeof args.action === 'string' ? args.action.trim() : ''
        if (!appId) {
          throw new Error(`${APP_CENTER_CALL_TOOL_NAME} requires a non-empty appId.`)
        }
        if (!actionName) {
          throw new Error(`${APP_CENTER_CALL_TOOL_NAME} requires a non-empty action.`)
        }

        const callerAppId = this.resolveRuntimeAppIdFromScope(exec?.agent)
        if (callerAppId) {
          const authz = this.canAppInvoke(callerAppId, appId, actionName)
          if (!authz.allowed) {
            throw new Error(
              authz.reason ||
                `App "${callerAppId}" is not authorized to invoke "${appId}/${actionName}".`,
            )
          }
        } else if (this.isAppCenterHubScope(exec?.agent)) {
          const livePolicy = this.getPolicy(appId)
          const flags = livePolicy.actions[actionName]
          if (flags?.allowOtherApps !== true && flags?.allowDsh !== true) {
            throw new Error(
              `Capability "${appId}/${actionName}" is disabled for App Center Hub and DSH calls.`,
            )
          }
        } else {
          const livePolicy = this.getPolicy(appId)
          if (livePolicy.actions[actionName]?.allowDsh !== true) {
            throw new Error(
              `Capability "${appId}/${actionName}" is disabled for DSH Agent calls.`,
            )
          }
        }

        const outcome = await this.invokeCapability(
          appId,
          actionName,
          args.input,
          undefined,
          exec?.signal,
        )
        if (!outcome.ok) {
          throw new Error(outcome.error || `Capability "${appId}/${actionName}" failed.`)
        }
        return toLosslessJson({
          ok: true,
          appId: outcome.appId,
          action: outcome.action,
          ...(outcome.result !== undefined ? { result: outcome.result } : {}),
        })
      },
    }
  }

  private registerUniversalCallTool(tools: DshToolsService): void {
    if (this.disposeUniversalCallInclusion) {
      try {
        this.disposeUniversalCallInclusion()
      } catch {
        // ignore
      }
      this.disposeUniversalCallInclusion = null
    }
    if (typeof tools.include === 'function') {
      try {
        this.disposeUniversalCallInclusion = tools.include({
          get: (name, scope) => {
            if (name !== APP_CENTER_CALL_TOOL_NAME) return undefined
            return this.canScopeUseUniversalCall(scope) ? this.universalCallTool : undefined
          },
          getAll: (scope) => {
            return this.canScopeUseUniversalCall(scope) ? [this.universalCallTool] : []
          },
        })
      } catch (err) {
        console.warn('[dsh-app-center] failed to include universal app_center_call tool:', err)
      }
    }
  }

  private syncUniversalCallFallbackRegistration(): void {
    // Only used when a minimal `tools` mock implements `register()` without `include()`.
    if (this.disposeUniversalCallInclusion) return
    const tools = this.activeToolsService ?? getHostService<DshToolsService>(this.ctx, 'tools')
    if (!tools || typeof tools.register !== 'function') return
    const shouldRegister = !this.disposed && this.hasAnySkillCallableAction()
    if (shouldRegister && !this.disposeUniversalCallRegistration) {
      try {
        this.disposeUniversalCallRegistration = tools.register(this.universalCallTool)
      } catch (err) {
        console.warn('[dsh-app-center] failed to register fallback app_center_call tool:', err)
      }
    } else if (!shouldRegister && this.disposeUniversalCallRegistration) {
      try {
        this.disposeUniversalCallRegistration()
      } catch {
        // ignore
      }
      this.disposeUniversalCallRegistration = null
    }
  }

  /**
   * Returns true when `scope` belongs to an App Center Hub session
   * (tagged `appId === APP_CENTER_HUB_APP_ID && role === 'build'` and not delegated,
   * or an untagged session running under an App Center preset).
   * Hub sessions are authorized at the same tier as inter-app calls (`allowOtherApps || allowDsh`),
   * while external normal DSH chats, per-app build sessions, and delegated sessions remain
   * strictly gated by `allowDsh` (preventing preset-based privilege escalation).
   */
  private isAppCenterHubScope(scope: unknown): boolean {
    if (!scope || typeof scope !== 'object') return false
    const rec = scope as Record<string, unknown>
    const sessionObj =
      rec.session && typeof rec.session === 'object'
        ? (rec.session as Record<string, unknown>)
        : undefined
    const configObj =
      rec.config && typeof rec.config === 'object'
        ? (rec.config as Record<string, unknown>)
        : undefined
    const headerObj =
      sessionObj?.header && typeof sessionObj.header === 'object'
        ? (sessionObj.header as Record<string, unknown>)
        : undefined

    // 1. Tag-first authorization: explicit session tags always take precedence over preset strings
    const candidates = [rec.id, rec.sessionId, sessionObj?.id]
    for (const candidate of candidates) {
      if (typeof candidate !== 'string' || !candidate) continue
      const tag = this.registry.getSessionTag(candidate)
      if (!tag) continue
      if (tag.delegated === true) return false
      return tag.appId === APP_CENTER_HUB_APP_ID && tag.role === 'build'
    }

    // 2. Untagged session fallback (e.g. direct App Center preset scope before tag exists)
    const presetCandidates = [
      rec.preset,
      rec.agentPreset,
      rec.presetId,
      sessionObj?.agentPreset,
      sessionObj?.preset,
      configObj?.agentPreset,
      configObj?.preset,
      headerObj?.agentPreset,
    ]
    for (const p of presetCandidates) {
      if (p === PRESET_ORDINARY_ID || p === PRESET_PROFESSIONAL_ID) {
        return true
      }
    }
    return false
  }

  private resolveRuntimeAppIdFromScope(scope: unknown): string | null {
    if (!scope || typeof scope !== 'object') return null
    const rec = scope as Record<string, unknown>
    const sessionObj =
      rec.session && typeof rec.session === 'object'
        ? (rec.session as Record<string, unknown>)
        : undefined
    const candidates = [rec.id, rec.sessionId, sessionObj?.id]
    for (const candidate of candidates) {
      if (typeof candidate !== 'string' || !candidate) continue
      const tag = this.registry.getSessionTag(candidate)
      // Strictly ONLY APP-owned non-delegated runtime sessions
      if (tag && tag.role === 'runtime' && tag.delegated !== true) {
        return tag.appId
      }
    }
    return null
  }

  private resolveDelegationAppIdFromScope(scope: unknown): string | null {
    const appId = this.resolveRuntimeAppIdFromScope(scope)
    return appId && this.canAppDelegateToDsh(appId) ? appId : null
  }

  private buildDelegateToDshTool(): DshToolDefinition {
    return {
      name: DELEGATE_TO_DSH_TOOL_NAME,
      description:
        'Delegate a heavy, long-horizon, or multi-step engineering/research/reproduction task to a visible main DSH session in a target workspace folder. Returns sessionId, title, cwd, and jump metadata so the user can monitor and collaborate in DSH.',
      parameters: {
        type: 'object',
        properties: {
          title: {
            type: 'string',
            description: 'Short descriptive title for the delegated DSH session.',
          },
          prompt: {
            type: 'string',
            description: 'Detailed, self-contained instructions for the DSH agent to execute.',
          },
          cwd: {
            type: 'string',
            description:
              'Target workspace folder path (supports ~/). Created automatically when createDir is not false.',
          },
          createDir: {
            type: 'boolean',
            description: 'Create the target cwd directory if it does not yet exist (default true).',
          },
          contextSummary: {
            type: 'string',
            description: 'Optional concise background context from the current APP.',
          },
          preset: {
            type: 'string',
            enum: ['ptc', 'standard', 'minimal'],
            description: 'DSH agent preset to use (default ptc).',
          },
        },
        required: ['title', 'prompt', 'cwd'],
        additionalProperties: false,
      },
      host: 'independent',
      timeoutMs: 30_000,
      isConcurrencySafe: () => false,
      output: {
        schema: {
          type: 'object',
          properties: {
            delegated: { type: 'boolean' },
            sessionId: { type: 'string' },
            title: { type: 'string' },
            cwd: { type: 'string' },
            appId: { type: 'string' },
            appName: { type: 'string' },
            openAction: { type: 'string' },
          },
          required: ['delegated', 'sessionId', 'title', 'cwd', 'appId', 'appName', 'openAction'],
          additionalProperties: true,
        },
        render: (_args, value) => [{ type: 'text', text: JSON.stringify(value) }],
      },
      execute: async (rawArgs: unknown, exec: DshToolRunContext) => {
        const appId = this.resolveDelegationAppIdFromScope(exec?.agent)
        if (!appId) {
          throw new Error(
            'delegate_to_dsh is only available inside APP runtime sessions with DSH delegation enabled.',
          )
        }
        if (!this.options.delegateSessionForApp) {
          throw new Error('DSH session delegation service is not available.')
        }
        const args =
          rawArgs && typeof rawArgs === 'object' && !Array.isArray(rawArgs)
            ? (rawArgs as Record<string, unknown>)
            : {}
        const title = typeof args.title === 'string' ? args.title.trim() : ''
        const prompt = typeof args.prompt === 'string' ? args.prompt.trim() : ''
        const cwd = typeof args.cwd === 'string' ? args.cwd.trim() : ''
        if (!prompt) {
          throw new Error('delegate_to_dsh requires a non-empty prompt.')
        }
        const preset =
          args.preset === 'standard' || args.preset === 'minimal' || args.preset === 'ptc'
            ? args.preset
            : 'ptc'
        const session = await this.options.delegateSessionForApp(appId, {
          title: title || undefined,
          prompt,
          cwd: cwd || undefined,
          createDir: args.createDir !== false,
          contextSummary: typeof args.contextSummary === 'string' ? args.contextSummary : undefined,
          preset,
        })
        return {
          delegated: true,
          sessionId: session.sessionId,
          title: session.title,
          cwd: session.cwd,
          appId: session.appId,
          appName: session.appName,
          openAction: 'open-dsh-session',
        }
      },
    }
  }

  private registerDelegateToDshInclusion(tools: DshToolsService): void {
    if (this.disposeDelegateInclusion) {
      try {
        this.disposeDelegateInclusion()
      } catch {
        // ignore
      }
      this.disposeDelegateInclusion = null
    }
    if (typeof tools.include !== 'function') return
    const toolDef = this.buildDelegateToDshTool()
    try {
      this.disposeDelegateInclusion = tools.include({
        get: (name, scope) => {
          if (name !== DELEGATE_TO_DSH_TOOL_NAME) return undefined
          return this.resolveDelegationAppIdFromScope(scope) ? toolDef : undefined
        },
        getAll: (scope) => {
          return this.resolveDelegationAppIdFromScope(scope) ? [toolDef] : []
        },
      })
    } catch (err) {
      console.warn('[dsh-app-center] failed to include scoped delegate_to_dsh tool:', err)
    }
  }

  private buildSelfRuntimeCapabilityTool(
    manifest: AppManifestV2,
    action: AppProvidedAction,
    toolName: string,
  ): DshToolDefinition {
    const label = action.title ? `${action.title} — ` : ''
    const parameters = toDshToolJsonSchema(action.inputSchema, { requireObjectRoot: true })
    const timeoutMs = Math.min(
      MAX_CAPABILITY_TIMEOUT_MS,
      Math.max(500, Math.floor(action.timeoutMs ?? DEFAULT_CAPABILITY_TIMEOUT_MS)),
    )
    return {
      name: toolName,
      description: `[${manifest.name}] ${label}${action.description}`,
      parameters,
      host: 'independent',
      timeoutMs,
      isConcurrencySafe: () => action.readOnly === true,
      output: {
        schema: {
          type: 'object',
          properties: {
            ok: { type: 'boolean' },
            appId: { type: 'string' },
            action: { type: 'string' },
            result: { description: 'Structured JSON result returned by the APP capability.' },
            error: { type: 'string' },
          },
          required: ['ok', 'appId', 'action'],
          additionalProperties: true,
        },
        render: (_args, value) => [{ type: 'text', text: JSON.stringify(value) }],
      },
      execute: async (args: unknown, exec: DshToolRunContext) => {
        const runtimeAppId = this.resolveRuntimeAppIdFromScope(exec?.agent)
        if (runtimeAppId !== manifest.id) {
          throw new Error(
            `Self-runtime tool "${toolName}" is only available inside "${manifest.id}" runtime sessions.`,
          )
        }
        const liveManifest = this.registry.readManifest(manifest.id)
        const liveAction = liveManifest?.provides?.actions?.find((a) => a.name === action.name)
        if (!liveAction || liveAction.exposeToSelfRuntime !== true) {
          throw new Error(
            `Capability "${manifest.id}/${action.name}" is not exposed to self-runtime sessions.`,
          )
        }
        const outcome = await this.invokeCapability(
          manifest.id,
          action.name,
          args,
          undefined,
          exec?.signal,
        )
        if (!outcome.ok) {
          throw new Error(outcome.error || `Capability "${manifest.id}/${action.name}" failed.`)
        }
        return toLosslessJson({
          ok: true,
          appId: outcome.appId,
          action: outcome.action,
          ...(outcome.result !== undefined ? { result: outcome.result } : {}),
        })
      },
    }
  }

  private buildSelfRuntimeToolsForApp(appId: string): DshToolDefinition[] {
    if (this.disposed) return []
    const manifest = this.registry.readManifest(appId)
    const actions = manifest?.provides?.actions ?? []
    if (!manifest || actions.length === 0) return []

    const out: DshToolDefinition[] = []
    const usedNames = new Set<string>()
    for (const action of actions) {
      if (action.exposeToSelfRuntime !== true) continue
      let toolName = buildSelfRuntimeToolName(appId, action)
      if (usedNames.has(toolName)) {
        toolName = buildDshToolName(appId, action.name)
      }
      if (usedNames.has(toolName)) continue
      usedNames.add(toolName)
      out.push(this.buildSelfRuntimeCapabilityTool(manifest, action, toolName))
    }
    return out
  }

  private getManifestMtimeMs(appId: string): number {
    try {
      const manifestPath = join(this.registry.getAppDir(appId), 'app.json')
      return statSync(manifestPath).mtimeMs
    } catch {
      return -1
    }
  }

  private getSelfRuntimeToolsForApp(appId: string): DshToolDefinition[] {
    if (this.disposed) return []
    const mtimeMs = this.getManifestMtimeMs(appId)
    const cached = this.selfRuntimeToolsCache.get(appId)
    if (cached && cached.mtimeMs === mtimeMs) {
      return cached.tools
    }
    const tools = this.buildSelfRuntimeToolsForApp(appId)
    this.selfRuntimeToolsCache.set(appId, { mtimeMs, tools })
    return tools
  }

  private invalidateSelfRuntimeToolsCache(appId?: string): void {
    if (appId) {
      this.selfRuntimeToolsCache.delete(appId)
    } else {
      this.selfRuntimeToolsCache.clear()
    }
  }

  private registerSelfRuntimeToolsInclusion(tools: DshToolsService): void {
    if (this.disposeSelfRuntimeInclusion) {
      try {
        this.disposeSelfRuntimeInclusion()
      } catch {
        // ignore
      }
      this.disposeSelfRuntimeInclusion = null
    }
    if (typeof tools.include !== 'function') return
    try {
      this.disposeSelfRuntimeInclusion = tools.include({
        get: (name, scope) => {
          const appId = this.resolveRuntimeAppIdFromScope(scope)
          if (!appId) return undefined
          return this.getSelfRuntimeToolsForApp(appId).find((t) => t.name === name)
        },
        getAll: (scope) => {
          const appId = this.resolveRuntimeAppIdFromScope(scope)
          if (!appId) return []
          return this.getSelfRuntimeToolsForApp(appId)
        },
      })
    } catch (err) {
      console.warn('[dsh-app-center] failed to include scoped self-runtime tools:', err)
    }
  }

  /** Returns the currently active universal DSH tool names (for diagnostics & tests). */
  listRegisteredDshToolNames(): string[] {
    if (this.disposed || !this.activeToolsService) return []
    return this.hasAnyDshEnabledAction() ? [APP_CENTER_CALL_TOOL_NAME] : []
  }

  /* ---------------- Lifecycle Sync ---------------- */

  async syncAll(): Promise<void> {
    if (this.disposed) return
    this.refreshDiskSnapshot()
    this.invalidateSelfRuntimeToolsCache()
    this.syncUniversalCallFallbackRegistration()
    this.invalidateSkillsCatalog()
    try {
      this.activeToolsService?.notifyChange?.()
    } catch {
      // ignore
    }
    this.notifyChanged(undefined)
  }

  async syncApp(appId: string, emitEvent = true): Promise<void> {
    if (this.disposed) return
    this.refreshDiskSnapshot()
    this.invalidateSelfRuntimeToolsCache(appId)
    this.syncUniversalCallFallbackRegistration()
    this.invalidateSkillsCatalog()
    try {
      this.activeToolsService?.notifyChange?.()
    } catch {
      // ignore
    }
    if (emitEvent) this.notifyChanged(appId)
  }

  async unregisterApp(appId: string, emitEvent = true): Promise<void> {
    this.refreshDiskSnapshot()
    this.invalidateSelfRuntimeToolsCache(appId)
    this.syncUniversalCallFallbackRegistration()
    this.invalidateSkillsCatalog()
    try {
      this.activeToolsService?.notifyChange?.()
    } catch {
      // ignore
    }
    if (emitEvent) this.notifyChanged(appId)
  }

  /**
   * Detects apps created, removed, or modified directly on disk under `appsDir`
   * (e.g. scaffolded by the Hub Agent via `init-app.mjs` without going through RPC)
   * and immediately refreshes dynamic Skills, universal/self-runtime tools, and
   * default hotkeys without requiring a DSH restart.
   */
  async reconcileDiscoveredApps(options?: {
    emitEvent?: boolean
  }): Promise<{
    changed: boolean
    addedAppIds: string[]
    removedAppIds: string[]
    hotkeysChanged: boolean
    hotkeys: GlobalHotkeyBinding[]
    conflicts: HotkeyConflictInfo[]
  }> {
    if (this.disposed) {
      return {
        changed: false,
        addedAppIds: [],
        removedAppIds: [],
        hotkeysChanged: false,
        hotkeys: [],
        conflicts: [],
      }
    }
    const next = this.captureDiskAppsSnapshot()
    if (next.signature === this.lastDiskAppsSignature) {
      return {
        changed: false,
        addedAppIds: [],
        removedAppIds: [],
        hotkeysChanged: false,
        hotkeys: [],
        conflicts: [],
      }
    }

    const addedAppIds: string[] = []
    for (const id of next.appIds) {
      if (!this.lastKnownAppIds.has(id)) addedAppIds.push(id)
    }
    const removedAppIds: string[] = []
    for (const id of this.lastKnownAppIds) {
      if (!next.appIds.has(id)) removedAppIds.push(id)
    }

    this.lastDiskAppsSignature = next.signature
    this.lastKnownAppIds = next.appIds

    let hotkeysChanged = false
    let hotkeys: GlobalHotkeyBinding[] = []
    let conflicts: HotkeyConflictInfo[] = []
    try {
      const beforeHotkeysJson = JSON.stringify(this.registry.listHotkeys())
      for (const removedId of removedAppIds) {
        this.registry.removeHotkeysForApp(removedId)
      }
      const synced = this.registry.syncAllAppDefaultHotkeys()
      hotkeys = synced.hotkeys
      conflicts = synced.conflicts
      hotkeysChanged = JSON.stringify(hotkeys) !== beforeHotkeysJson
    } catch {
      // non-fatal
    }

    this.invalidateSelfRuntimeToolsCache()
    this.syncUniversalCallFallbackRegistration()
    this.invalidateSkillsCatalog()
    try {
      this.activeToolsService?.notifyChange?.()
    } catch {
      // ignore
    }
    if (options?.emitEvent !== false) {
      this.notifyChanged(undefined)
    }
    return { changed: true, addedAppIds, removedAppIds, hotkeysChanged, hotkeys, conflicts }
  }

  async dispose(): Promise<void> {
    this.disposed = true
    this.detachSkillsService()
    this.detachToolsService()
  }

  /* ---------------- Policy Management & Authorization ---------------- */

  getPolicy(appId: string): ResolvedAppCapabilityPolicy {
    const manifest = this.registry.readManifest(appId)
    if (!manifest) {
      throw new RemoteError('app-center/not-found', `App not found: "${appId}"`, { appId })
    }
    return this.registry.resolveAppCapabilityPolicy(appId, manifest)
  }

  async updatePolicy(request: UpdateCapabilityPolicyRequest): Promise<ResolvedAppCapabilityPolicy> {
    const appId = typeof request?.appId === 'string' ? request.appId.trim() : ''
    const manifest = this.registry.readManifest(appId)
    if (!manifest) {
      throw new RemoteError('app-center/not-found', `App not found: "${appId}"`, { appId })
    }
    this.registry.setAppCapabilityPolicyOverride(appId, {
      ...(request.actions !== undefined ? { actions: request.actions } : {}),
      ...(request.allowCallOtherApps !== undefined
        ? { allowCallOtherApps: request.allowCallOtherApps }
        : {}),
      ...(request.callOtherAppsScope !== undefined
        ? { callOtherAppsScope: request.callOtherAppsScope }
        : {}),
      ...(request.allowedTargets !== undefined ? { allowedTargets: request.allowedTargets } : {}),
      ...(request.allowDshDelegation !== undefined
        ? { allowDshDelegation: request.allowDshDelegation }
        : {}),
    })
    this.invalidateSelfRuntimeToolsCache(appId)
    this.syncUniversalCallFallbackRegistration()
    this.invalidateSkillsCatalog()
    try {
      this.activeToolsService?.notifyChange?.()
    } catch {
      // ignore
    }
    const policy = this.registry.resolveAppCapabilityPolicy(appId, manifest)
    this.notifyChanged(appId)
    return policy
  }

  canPluginInvoke(targetAppId: string, actionName: string): boolean {
    const manifest = this.registry.readManifest(targetAppId)
    if (!manifest) return false
    const action = manifest.provides?.actions?.find((a) => a.name === actionName)
    if (!action) return false
    const policy = this.registry.resolveAppCapabilityPolicy(targetAppId, manifest)
    return policy.actions[actionName]?.allowPlugins === true
  }

  canAppInvoke(
    callerAppId: string,
    targetAppId: string,
    actionName: string,
  ): { allowed: boolean; reason?: string } {
    const targetManifest = this.registry.readManifest(targetAppId)
    if (!targetManifest) {
      return { allowed: false, reason: `Target app "${targetAppId}" not found.` }
    }
    const action = targetManifest.provides?.actions?.find((a) => a.name === actionName)
    if (!action) {
      return {
        allowed: false,
        reason: `Action "${actionName}" is not exposed by app "${targetAppId}".`,
      }
    }

    // Self-calls are ALWAYS allowed regardless of cross-app exposure/outbound switches.
    if (callerAppId === targetAppId) {
      return { allowed: true }
    }

    const targetPolicy = this.registry.resolveAppCapabilityPolicy(targetAppId, targetManifest)
    if (targetPolicy.actions[actionName]?.allowOtherApps !== true) {
      return {
        allowed: false,
        reason: `Capability "${targetAppId}/${actionName}" is not enabled for other apps.`,
      }
    }

    const callerPolicy = this.registry.resolveAppCapabilityPolicy(callerAppId)
    if (!callerPolicy.allowCallOtherApps) {
      return {
        allowed: false,
        reason: `App "${callerAppId}" is not allowed to call other apps' capabilities.`,
      }
    }
    if (callerPolicy.callOtherAppsScope === 'selected') {
      const matched = callerPolicy.allowedTargets.some(
        (target) =>
          target.appId === targetAppId &&
          (!target.actions || target.actions.length === 0 || target.actions.includes(actionName)),
      )
      if (!matched) {
        return {
          allowed: false,
          reason: `App "${callerAppId}" is not permitted to invoke "${targetAppId}/${actionName}".`,
        }
      }
    }
    return { allowed: true }
  }

  canAppDelegateToDsh(appId: string): boolean {
    const manifest = this.registry.readManifest(appId)
    if (!manifest) return false
    return this.registry.resolveAppCapabilityPolicy(appId, manifest).allowDshDelegation === true
  }

  /* ---------------- Discovery & Catalog ---------------- */

  private buildExposedCapabilityInfo(
    manifest: AppManifestV2,
    action: AppProvidedAction,
    policy: ResolvedAppCapabilityPolicy,
    wsOnline: boolean,
  ): ExposedCapabilityInfo {
    const exposure = policy.actions[action.name] ?? {
      allowOtherApps: true,
      allowDsh: false,
      allowPlugins: true,
    }
    return {
      appId: manifest.id,
      appName: manifest.name,
      action: action.name,
      ...(action.title ? { title: action.title } : {}),
      description: action.description,
      mode: action.mode,
      ...(action.wakeMode ? { wakeMode: action.wakeMode } : {}),
      ...(action.timeoutMs !== undefined ? { timeoutMs: action.timeoutMs } : {}),
      readOnly: action.readOnly === true,
      inputSchema: sanitizeJsonSchema(action.inputSchema),
      ...(action.outputSchema ? { outputSchema: sanitizeJsonSchema(action.outputSchema) } : {}),
      exposure,
      ...(exposure.allowDsh || exposure.allowOtherApps
        ? { dshSkillName: buildAppSkillName(manifest.id) }
        : {}),
      ...(exposure.allowDsh ? { dshToolName: APP_CENTER_CALL_TOOL_NAME } : {}),
      ...(action.exposeToSelfRuntime === true
        ? {
            exposeToSelfRuntime: true,
            runtimeToolName: buildSelfRuntimeToolName(manifest.id, action),
          }
        : {}),
      ...(action.uiContexts && action.uiContexts.length > 0
        ? { uiContexts: [...action.uiContexts] }
        : {}),
      ...(action.screenshotMeta ? { screenshotMeta: { ...action.screenshotMeta } } : {}),
      online: action.mode === 'headless' ? true : wsOnline,
    }
  }

  listCatalog(options?: { includeDisabled?: boolean }): AppCapabilityCatalogEntry[] {
    const includeDisabled = options?.includeDisabled === true
    const entries: AppCapabilityCatalogEntry[] = []
    for (const appId of this.registry.listAppIds()) {
      const manifest = this.registry.readManifest(appId)
      if (!manifest) continue
      const actions = manifest.provides?.actions ?? []
      const policy = this.registry.resolveAppCapabilityPolicy(appId, manifest)
      const wsOnline = this.bridge.hasAppWsClient(appId)
      const capabilities = actions
        .map((a) => this.buildExposedCapabilityInfo(manifest, a, policy, wsOnline))
        .filter((c) => includeDisabled || c.exposure.allowPlugins)
      const appDir = this.registry.getAppDir(appId)
      const { iconSvg, iconDataUrl } = this.registry.readIconPreview(appDir, manifest.icon)
      entries.push({
        appId: manifest.id,
        appName: manifest.name,
        description: manifest.description,
        version: manifest.version,
        ...(iconSvg ? { iconSvg } : {}),
        ...(iconDataUrl ? { iconDataUrl } : {}),
        online: wsOnline,
        capabilities,
      })
    }
    return entries
  }

  listCapabilities(options?: {
    appId?: string
    includeDisabled?: boolean
  }): ExposedCapabilityInfo[] {
    const includeDisabled = options?.includeDisabled === true
    const appIds = options?.appId ? [options.appId] : this.registry.listAppIds()
    const out: ExposedCapabilityInfo[] = []
    for (const appId of appIds) {
      const manifest = this.registry.readManifest(appId)
      const actions = manifest?.provides?.actions ?? []
      if (!manifest || actions.length === 0) continue
      const policy = this.registry.resolveAppCapabilityPolicy(appId, manifest)
      const wsOnline = this.bridge.hasAppWsClient(appId)
      for (const action of actions) {
        const info = this.buildExposedCapabilityInfo(manifest, action, policy, wsOnline)
        if (!includeDisabled && !info.exposure.allowPlugins) continue
        out.push(info)
      }
    }
    return out
  }

  /**
   * Lists all declared capabilities across apps (including plugin-disabled ones),
   * intended for owner-facing App Center state snapshots & UI management.
   */
  listExposedCapabilities(appIdFilter?: string): ExposedCapabilityInfo[] {
    return this.listCapabilities({ appId: appIdFilter, includeDisabled: true })
  }

  /**
   * Lists ONLY capabilities that `callerAppId` is allowed to invoke (plus its own).
   */
  listCapabilitiesForApp(callerAppId: string, appIdFilter?: string): ExposedCapabilityInfo[] {
    const all = this.listCapabilities({ appId: appIdFilter, includeDisabled: true })
    return all.filter((cap) => this.canAppInvoke(callerAppId, cap.appId, cap.action).allowed)
  }

  getCapabilitySchema(
    appId: string,
    actionName: string,
    options?: { includeDisabled?: boolean },
  ): ExposedCapabilityInfo | null {
    const caps = this.listCapabilities({
      appId,
      includeDisabled: options?.includeDisabled === true,
    })
    return caps.find((c) => c.action === actionName) ?? null
  }

  /* ---------------- Execution Engine ---------------- */

  async invokeCapability(
    appId: string,
    actionName: string,
    rawInput?: unknown,
    options?: CapabilityInvokeOptions,
    signal?: AbortSignal,
  ): Promise<CapabilityInvokeResult> {
    const startedAt = Date.now()
    const manifest = this.registry.readManifest(appId)
    if (!manifest) {
      throw new RemoteError('app-center/not-found', `App not found: "${appId}"`, { appId })
    }
    const action = manifest.provides?.actions?.find((a) => a.name === actionName)
    if (!action) {
      throw new RemoteError(
        'app-center/not-found',
        `Action "${actionName}" is not exposed by app "${appId}".`,
        { appId, action: actionName },
      )
    }

    const inputSchema = jsonSchemaToZod(action.inputSchema)
    const candidateInput = rawInput === undefined ? {} : rawInput
    const parsedInput = inputSchema.safeParse(candidateInput)
    if (!parsedInput.success) {
      const issues = parsedInput.error.issues
        .map((i) => `${i.path.join('.') || '<root>'}: ${i.message}`)
        .join('; ')
      throw new RemoteError(
        'app-center/bad-request',
        `Invalid input for ${appId}/${actionName}: ${issues}`,
        { field: 'input' },
      )
    }
    const validatedInput = parsedInput.data

    const timeoutMs = Math.min(
      MAX_CAPABILITY_TIMEOUT_MS,
      Math.max(500, Math.floor(options?.timeoutMs ?? action.timeoutMs ?? DEFAULT_CAPABILITY_TIMEOUT_MS)),
    )

    if (action.mode === 'headless') {
      return await this.executeHeadless(manifest, action, validatedInput, timeoutMs, startedAt, signal)
    }
    return await this.executeUiRpc(
      manifest,
      action,
      validatedInput,
      timeoutMs,
      options?.autoWake !== false,
      startedAt,
      signal,
    )
  }

  private async executeHeadless(
    manifest: AppManifestV2,
    action: AppProvidedAction,
    input: unknown,
    timeoutMs: number,
    startedAt: number,
    signal?: AbortSignal,
  ): Promise<CapabilityInvokeResult> {
    const appDir = this.registry.getAppDir(manifest.id)
    if (!action.handler) {
      throw new RemoteError(
        'app-center/bad-request',
        `Headless action "${manifest.id}/${action.name}" has no handler script declared.`,
        { field: 'handler' },
      )
    }
    const handlerPath = resolveJailedHandlerPath(appDir, action.handler)
    const appToken = this.registry.getOrCreateToken(manifest.id)
    const bridgeUrl = this.bridge.getStatus()?.httpUrl ?? ''

    const payload = JSON.stringify({
      appId: manifest.id,
      appDir,
      action: action.name,
      input,
      bridgeUrl,
      appToken,
    })

    return await new Promise<CapabilityInvokeResult>((resolvePromise, rejectPromise) => {
      if (signal?.aborted) {
        rejectPromise(
          new RemoteError(
            'app-center/capability-failed',
            `Capability "${manifest.id}/${action.name}" was aborted before launch.`,
            { appId: manifest.id, action: action.name },
          ),
        )
        return
      }

      const child = spawn(process.execPath, [handlerPath], {
        cwd: appDir,
        stdio: ['pipe', 'pipe', 'pipe'],
        env: {
          ...process.env,
          DSH_APP_ID: manifest.id,
          DSH_APP_DIR: appDir,
          DSH_APP_TOKEN: appToken,
          DSH_BRIDGE_HTTP_URL: bridgeUrl,
        },
      })

      let stdout = ''
      let stdoutBytes = 0
      let stderr = ''
      let stderrBytes = 0
      let settled = false
      let timedOut = false
      let aborted = false
      let overflowed = false

      const finish = (fn: () => void) => {
        if (settled) return
        settled = true
        clearTimeout(timer)
        signal?.removeEventListener('abort', onAbort)
        fn()
      }

      const killChild = () => {
        try {
          if (!child.killed) child.kill('SIGKILL')
        } catch {
          // ignore
        }
      }

      const onAbort = () => {
        aborted = true
        killChild()
        finish(() => {
          rejectPromise(
            new RemoteError(
              'app-center/capability-failed',
              `Headless capability "${manifest.id}/${action.name}" was cancelled.`,
              { appId: manifest.id, action: action.name },
            ),
          )
        })
      }

      signal?.addEventListener('abort', onAbort, { once: true })

      const timer = setTimeout(() => {
        timedOut = true
        killChild()
        finish(() => {
          rejectPromise(
            new RemoteError(
              'app-center/capability-timeout',
              `Headless capability "${manifest.id}/${action.name}" timed out after ${timeoutMs}ms.`,
              { appId: manifest.id, action: action.name, timeoutMs },
            ),
          )
        })
      }, timeoutMs)
      if (typeof timer.unref === 'function') timer.unref()

      child.stdout?.on('data', (chunk: Buffer | string) => {
        const buf = typeof chunk === 'string' ? Buffer.from(chunk, 'utf8') : chunk
        stdoutBytes += buf.byteLength
        if (stdoutBytes > MAX_HEADLESS_STDOUT_BYTES) {
          overflowed = true
          killChild()
          return
        }
        stdout += buf.toString('utf8')
      })

      child.stderr?.on('data', (chunk: Buffer | string) => {
        const buf = typeof chunk === 'string' ? Buffer.from(chunk, 'utf8') : chunk
        if (stderrBytes < MAX_HEADLESS_STDERR_BYTES) {
          stderrBytes += buf.byteLength
          stderr += buf.toString('utf8')
        }
      })

      child.once('error', (err) => {
        finish(() => {
          rejectPromise(
            new RemoteError(
              'app-center/capability-failed',
              `Failed to spawn headless capability "${manifest.id}/${action.name}": ${err.message}`,
              { appId: manifest.id, action: action.name },
            ),
          )
        })
      })

      child.once('close', (code) => {
        if (timedOut || aborted) return
        finish(() => {
          const durationMs = Date.now() - startedAt
          if (overflowed) {
            rejectPromise(
              new RemoteError(
                'app-center/capability-failed',
                `Headless capability "${manifest.id}/${action.name}" exceeded ${MAX_HEADLESS_STDOUT_BYTES} bytes stdout limit.`,
                { appId: manifest.id, action: action.name },
              ),
            )
            return
          }
          const parsed = parseHeadlessJsonOutput(stdout)
          if (code !== 0 && parsed.ok) {
            resolvePromise({
              ok: false,
              appId: manifest.id,
              action: action.name,
              mode: 'headless',
              durationMs,
              error: stderr.trim() || `Handler exited with code ${String(code)}.`,
            })
            return
          }
          if (!parsed.ok) {
            resolvePromise({
              ok: false,
              appId: manifest.id,
              action: action.name,
              mode: 'headless',
              durationMs,
              error: parsed.error || stderr.trim() || `Handler failed (exit ${String(code)}).`,
            })
            return
          }
          resolvePromise({
            ok: true,
            appId: manifest.id,
            action: action.name,
            mode: 'headless',
            durationMs,
            result: parsed.result,
          })
        })
      })

      try {
        child.stdin?.write(payload + '\n')
        child.stdin?.end()
      } catch {
        // child may have closed stdin early
      }
    })
  }

  private async executeUiRpc(
    manifest: AppManifestV2,
    action: AppProvidedAction,
    input: unknown,
    timeoutMs: number,
    autoWake: boolean,
    startedAt: number,
    signal?: AbortSignal,
  ): Promise<CapabilityInvokeResult> {
    let online = this.bridge.hasAppWsClient(manifest.id)
    let woke = false
    const wakeMode = action.wakeMode ?? 'auto'

    if (!online && autoWake && wakeMode !== 'none') {
      const wakeAttempted = await this.wakeAppUi(manifest, wakeMode)
      if (wakeAttempted) {
        woke = true
        const wakeTimeout = Math.min(
          timeoutMs,
          this.options.wakeTimeoutMs ?? DEFAULT_UI_WAKE_TIMEOUT_MS,
        )
        online = await this.bridge.waitForAppWsClient(manifest.id, wakeTimeout, signal)
      }
    }

    if (!online) {
      return {
        ok: false,
        appId: manifest.id,
        action: action.name,
        mode: 'ui-rpc',
        woke,
        durationMs: Date.now() - startedAt,
        error:
          wakeMode === 'none' || !autoWake
            ? `App "${manifest.name}" (${manifest.id}) UI is offline (auto-wake disabled).`
            : `App "${manifest.name}" (${manifest.id}) UI did not connect within wake timeout.`,
      }
    }

    const elapsed = Date.now() - startedAt
    const remainingMs = Math.max(1_000, timeoutMs - elapsed)
    const response = await this.bridge.invokeAppUiCapability(
      manifest.id,
      action.name,
      input,
      remainingMs,
      signal,
    )
    return {
      ok: response.ok,
      appId: manifest.id,
      action: action.name,
      mode: 'ui-rpc',
      ...(woke ? { woke: true } : {}),
      durationMs: Date.now() - startedAt,
      ...(response.ok ? { result: response.result } : { error: response.error ?? 'UI RPC failed.' }),
    }
  }

  private async wakeAppUi(
    manifest: AppManifestV2,
    wakeMode: Exclude<AppProvidedAction['wakeMode'], 'none' | undefined>,
  ): Promise<boolean> {
    const bundlePath = getBundlePath(manifest.name, manifest.id, this.registry.applicationsDir)
    const bundleInstalled = existsSync(bundlePath)
    const displayMode = resolveDisplayMode(manifest, bundleInstalled)
    const launchFn = this.options.launchBundle ?? launchBundle

    const tryLaunchBundle = (): boolean => {
      try {
        let targetBundle = bundlePath
        if (!existsSync(targetBundle)) {
          const appDir = this.registry.getAppDir(manifest.id)
          const token = this.registry.getOrCreateToken(manifest.id)
          const packed = packageApp(appDir, manifest, token, {
            applicationsDir: this.registry.applicationsDir,
            dataDir: this.registry.dataDir,
            pluginRoot: this.registry.pluginRoot,
            shellBinaryPath: this.options.shellBinaryPath,
            skipCodesign: this.options.skipCodesign,
          })
          targetBundle = packed.bundlePath
        }
        launchFn(targetBundle)
        return true
      } catch {
        return false
      }
    }

    if (wakeMode === 'floating') {
      try {
        await this.bridge.openAppFloating(manifest.id)
        return true
      } catch {
        return false
      }
    }

    if (wakeMode === 'app' || (wakeMode === 'auto' && displayMode === 'app')) {
      return tryLaunchBundle()
    }

    const hasClientStream = this.options.hasActiveEventSubscribers?.() ?? false
    if (hasClientStream && this.options.emitNavigateApp) {
      this.options.emitNavigateApp(manifest.id, 'capability-wake')
      return true
    }

    if (manifest.runtime?.floating?.enabled) {
      try {
        await this.bridge.openAppFloating(manifest.id)
        return true
      } catch {
        // fall through to bundle launch
      }
    }
    if (bundleInstalled || displayMode === 'both') {
      return tryLaunchBundle()
    }
    if (this.options.emitNavigateApp) {
      this.options.emitNavigateApp(manifest.id, 'capability-wake')
      return true
    }
    return false
  }

  private notifyChanged(appId: string | undefined): void {
    try {
      this.options.onCapabilitiesChanged?.(appId, this.listExposedCapabilities())
    } catch {
      // ignore listener errors
    }
  }
}
