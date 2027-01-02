/**
 * Cordis + Typert Domain Services for `dsh-app-center`.
 *
 * Replaces the legacy `/app-center` Connection RPC channel with 4 native DSH
 * `TypertRemoteService` domains + 1 aggregate `AppCenterService` facade (`ctx.appCenter`):
 *   1. `ctx.appCenterApps` (`appCenterApps/*`)
 *   2. `ctx.appCenterBuilds` (`appCenterBuilds/*`)
 *   3. `ctx.appCenterHelper` (`appCenterHelper/*`)
 *   4. `ctx.appCenterSettings` (`appCenterSettings/*`, including live `watchEvents` stream)
 *   5. `ctx.appCenter` (`AppCenterService` facade, direct LLM queue, extension hooks)
 */
import { execFile } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { existsSync, mkdirSync, readdirSync, realpathSync, writeFileSync } from 'node:fs'
import { join, resolve, sep } from 'node:path'
import { promisify } from 'node:util'
import { Context, Service } from '@deepseek-ai/cordis'
import {
  Remote,
  RemoteError,
  TypertRemoteService,
  type RemoteStream,
} from '@deepseek-ai/dsh-typert-protocol'
import {
  ALL_HOTKEY_INPUT_SOURCES,
  APP_CENTER_HUB_APP_ID,
  CURRENT_ONBOARDING_VERSION,
  SYSTEM_HOTKEY_APP_ID,
  normalizePluginScopes,
  resolveDisplayMode,
  resolveHotkeyScope,
  type AppCapabilities,
  type AppCenterStatePayload,
  type AppCenterStreamEvent,
  type AppDetail,
  type AppDisplayMode,
  type AppFloatingResult,
  type AppResult,
  type AutoFixDiagnosticsRequest,
  type AutoFixDiagnosticsResult,
  type CancelInstallStagingRequest,
  type CancelInstallStagingResult,
  type CapabilityApprovalDecision,
  type CapabilityApprovalRequest,
  type CapabilityInvokeResult,
  type CheckAppUpdateRequest,
  type CheckAppUpdateResult,
  type CloseAppFloatingRequest,
  type CompleteOnboardingRequest,
  type CompleteOnboardingResult,
  type ConfirmInstallAppRequest,
  type ConsumePendingNavResult,
  type CreationPromptStatus,
  type CuaPolicy,
  type DefaultCuaPolicy,
  type DeleteAppRequest,
  type DeleteAppResult,
  type DeleteHubSessionRequest,
  type DeleteHubSessionResult,
  type DelegatedSessionInfo,
  type DiagnosticsReport,
  type DismissPendingUpgradeRequest,
  type DismissPendingUpgradeResult,
  type EnsureHelperInstalledRequest,
  type ExposedCapabilityInfo,
  type ExtractedSessionMessage,
  type GenerateSmartRecommendationsRequest,
  type GenerateSmartRecommendationsResult,
  type GetAppRequest,
  type GetAppSettingsRequest,
  type GetAppSettingsResult,
  type GetCapabilityPolicyRequest,
  type GetCapabilityPolicyResult,
  type GetCapabilitySchemaRequest,
  type GetCapabilitySchemaResult,
  type GetCreationPromptStatusRequest,
  type GlobalHotkeyAction,
  type GlobalHotkeyBinding,
  type HelperPermissionKind,
  type HelperStatusInfo,
  type HostScreenshotActionSpec,
  type HotkeyConflictInfo,
  type HotkeyInputSource,
  type HotkeyScope,
  type HotkeyWorkflowStep,
  type HotkeyWorkflowStepKind,
  type InspectInstallSourceRequest,
  type InstallBuiltinAppRequest,
  type InstallPreviewPayload,
  type InvokeCapabilityRequest,
  type LaunchAppRequest,
  type LaunchAppResult,
  type ListAppsResult,
  type ListBuiltinAppsResult,
  type ListCapabilitiesRequest,
  type ListCapabilitiesResult,
  type ListCapabilityCatalogRequest,
  type ListCapabilityCatalogResult,
  type ListHiddenSessionIdsResult,
  type ListHotkeysResult,
  type ListHubSessionsResult,
  type LiveBuildActivity,
  type ModelCatalogPayload,
  type OpenAppFloatingRequest,
  type OpenBuildPanelRequest,
  type OpenBuildPanelResult,
  type OpenHelperPermissionRequest,
  type OpenHelperPermissionResult,
  type OpenPathInFinderRequest,
  type OpenPathInFinderResult,
  type PendingNavIntent,
  type PickLocalInstallPathRequest,
  type PickLocalInstallPathResult,
  type PlanHotkeyWorkflowRequest,
  type PlanHotkeyWorkflowResult,
  type PluginScopes,
  type QuitAppRequest,
  type QuitAppResult,
  type ReadVisualFileRequest,
  type ReadVisualFileResult,
  type RemoveHotkeyRequest,
  type RemoveHotkeyResult,
  type RepackAppRequest,
  type RepackAppResult,
  type ResetAppToUpstreamRequest,
  type ResetAppToUpstreamResult,
  type ResolveApprovalRequest,
  type ResolveApprovalResult,
  type SelectSessionModelRequest,
  type SelectSessionModelResult,
  type SetAppModelsRequest,
  type SetAppModelsResult,
  type SetDefaultCuaPolicyRequest,
  type SetDefaultCuaPolicyResult,
  type SetHotkeyRequest,
  type SetHotkeyResult,
  type SetLlmMaxConcurrencyRequest,
  type SetLlmMaxConcurrencyResult,
  type SetModeRequest,
  type SetModeResult,
  type SetPluginScopesRequest,
  type SetPluginScopesResult,
  type SmartRecommendationCategory,
  type SmartRecommendationDto,
  type SmartRecommendationIconKind,
  type StartCreateRequest,
  type StartCreateResult,
  type StartHubChatRequest,
  type StartHubChatResult,
  type StartIterateRequest,
  type StartIterateResult,
  type StartUpgradeAppRequest,
  type StartUpgradeAppResult,
  type SyncVoiceRemoteResult,
  type TestHotkeyRequest,
  type TestHotkeyResult,
  type TimelineView,
  type UpdateAppMetaRequest,
  type UpdateAppSettingsRequest,
  type UpdateAppSettingsResult,
  type UpdateCapabilitiesRequest,
  type UpdateCapabilityPolicyRequest,
  type UpdateCapabilityPolicyResult,
  type UpdateHubSessionRequest,
  type UpdateHubSessionResult,
  type UpdateInstalledAppRequest,
  type UserMode,
} from '../shared/types.ts'
import type {} from '../shared/typert.ts'
import type { AppCapabilitiesManager } from './app-capabilities.ts'
import {
  parseModelSelection,
  readSessionMessages,
  resolveAppModelsState,
  resolveHostModelCatalog,
  type CapabilityBridge,
  type DirectLlmCompleteResult,
  type DirectLlmRequestOptions,
} from './bridge.ts'
import { installBuiltinApp, listBuiltinApps, readBuiltinAppManifest } from './builtins.ts'
import { autoFixDiagnostics, runDiagnostics } from './diagnostics.ts'
import type { HelperManager } from './helper-manager.ts'
import { AppInstaller, pickLocalInstallPathMacOS } from './installer.ts'
import { appendLiveStreamDraft, type LiveActivityTracker } from './live-activity.ts'
import {
  getBundlePath,
  launchBundle,
  packageApp,
  quitRunningApp,
  uninstallBundle,
} from './packager.ts'
import type { PermissionManager } from './permissions.ts'
import type { AppPluginRegistrationSpec } from './app-plugin.ts'
import {
  buildThreeWayUpgradePrompt,
  resetAppToUpstream as resetAppWorkingCopyToUpstream,
  syncPluginPackage,
  unregisterAppBundleFromDsh,
  type SyncPluginPackageResult,
} from './plugin-sync.ts'
import {
  buildCreateInitialPrompt,
  buildHubInitialPrompt,
  buildIterateInitialPrompt,
  presetIdForMode,
  type HubInstalledAppBrief,
} from './presets.ts'
import type { AppRegistry } from './registry.ts'
import {
  getHostService,
  type DshHostContext,
  type DshPluginManagerService,
  type DshSessionController,
} from './types-dsh.ts'
import { readVisualHtmlFile } from './visual-files.ts'
import { ensureRemoteVoiceCapabilities, getVoiceStatus } from './voice-setup.ts'

const execFileAsync = promisify(execFile)

/* ---------------- Cordis Module Augmentation ---------------- */

declare module '@deepseek-ai/cordis' {
  interface Context {
    appCenter: AppCenterService
    appCenterApps: AppCenterAppsService
    appCenterBuilds: AppCenterBuildsService
    appCenterHelper: AppCenterHelperService
    appCenterSettings: AppCenterSettingsService
    appCenterCapabilities: AppCenterCapabilitiesService
  }

  interface Events {
    'app-center/apps-changed'(payload: { appId?: string; reason?: string }): void
    'app-center/app-launched'(payload: { appId: string; bundlePath: string; mode?: AppDisplayMode }): void
    'app-center/hotkey-triggered'(payload: { bindingId: string; appId: string; action: string; shortcut?: string }): void
    'app-center/approval-requested'(request: CapabilityApprovalRequest): void
    'app-center/plugin-scopes-changed'(scopes: PluginScopes): void
    'app-center/capabilities-changed'(payload: { appId?: string; capabilities: ExposedCapabilityInfo[] }): void
    'app-center/navigate-app'(payload: { appId: string; reason?: string }): void
    'app-center/open-session'(payload: { sessionId: string; appId?: string; title?: string; cwd?: string }): void
    'app-center/delegated-session-created'(session: DelegatedSessionInfo): void
    'app-center/hidden-sessions-changed'(sessionIds: string[]): void
    'app-center/pending-nav'(nav: PendingNavIntent): void
    'app-center/build-activity'(payload: { sessionId: string; appId?: string }): void
  }
}

/* ---------------- Extension Contracts ---------------- */

export interface InstallSourceProvider {
  readonly id: string
  matches(request: InspectInstallSourceRequest): boolean
  inspect(request: InspectInstallSourceRequest): Promise<InstallPreviewPayload>
}

export interface AppLifecycleHook {
  readonly id?: string
  afterInstall?(payload: { appId: string; source?: string }): void | Promise<void>
  afterUpdate?(payload: { appId: string }): void | Promise<void>
  afterLaunch?(payload: { appId: string; bundlePath: string }): void | Promise<void>
  afterDelete?(payload: { appId: string; removeFiles: boolean }): void | Promise<void>
}

/* ---------------- Live Push Event Hub ---------------- */

interface StreamSubscriber {
  queue: AppCenterStreamEvent[]
  notify?: () => void
  closed: boolean
}

export class AppCenterEventHub {
  private readonly subscribers = new Set<StreamSubscriber>()

  hasSubscribers(): boolean {
    return this.subscribers.size > 0
  }

  subscriberCount(): number {
    return this.subscribers.size
  }

  push(event: AppCenterStreamEvent): void {
    for (const sub of [...this.subscribers]) {
      if (sub.closed) continue
      // Cap buffered events per slow consumer to keep memory bounded
      if (sub.queue.length >= 256) {
        sub.queue.shift()
      }
      sub.queue.push(event)
      if (sub.notify) {
        const wake = sub.notify
        sub.notify = undefined
        wake()
      }
    }
  }

  async *subscribe(signal?: AbortSignal): AsyncGenerator<AppCenterStreamEvent> {
    if (signal?.aborted) return
    const sub: StreamSubscriber = { queue: [], closed: false }
    this.subscribers.add(sub)
    const onAbort = () => {
      sub.closed = true
      if (sub.notify) {
        const wake = sub.notify
        sub.notify = undefined
        wake()
      }
    }
    signal?.addEventListener('abort', onAbort, { once: true })
    try {
      while (!sub.closed && !signal?.aborted) {
        if (sub.queue.length > 0) {
          const item = sub.queue.shift()!
          yield item
          continue
        }
        await new Promise<void>((resolve) => {
          sub.notify = resolve
        })
      }
    } finally {
      sub.closed = true
      this.subscribers.delete(sub)
      signal?.removeEventListener('abort', onAbort)
    }
  }

  dispose(): void {
    for (const sub of [...this.subscribers]) {
      sub.closed = true
      if (sub.notify) {
        const wake = sub.notify
        sub.notify = undefined
        wake()
      }
    }
    this.subscribers.clear()
  }
}

/* ---------------- Shared Runtime Container ---------------- */

export interface AppCenterRuntimeDeps {
  ctx: DshHostContext
  registry: AppRegistry
  permissions: PermissionManager
  bridge: CapabilityBridge
  capabilities: AppCapabilitiesManager
  events: AppCenterEventHub
  helperManager?: HelperManager
  installer: AppInstaller
  liveActivity?: LiveActivityTracker
  shellBinaryPath?: string
  skipCodesign?: boolean
  onPluginScopesChanged?: (scopes: PluginScopes) => void
  openInFinder?: (targetPath: string, reveal: boolean) => Promise<void>
  pickLocalInstallPath?: (kind: 'directory' | 'archive' | 'file') => Promise<string | null>
  quitRunningApp?: (appId: string, bundlePath: string) => unknown
  launchBundle?: (bundlePath: string) => { bundlePath: string; launched: boolean }
  openBuildPanel?: (appId: string, sessionId: string, appName?: string) => boolean
  installSourceProviders: InstallSourceProvider[]
  lifecycleHooks: AppLifecycleHook[]
}

function assertOwnerRemote(ctx: Context, action: string): void {
  const invocation = ctx.invocation
  if (invocation && invocation.peer?.principal?.kind !== 'owner') {
    throw new RemoteError(
      'app-center/forbidden',
      `Forbidden: owner principal required for ${action}.`,
      { reason: 'owner-required' },
    )
  }
}

function emitCordisEvent(ctx: DshHostContext, event: string, ...args: unknown[]): void {
  const emitter = (ctx as unknown as { emit?: (name: string, ...a: unknown[]) => void }).emit
  if (typeof emitter === 'function') {
    try {
      emitter.call(ctx, event, ...args)
    } catch {
      // non-fatal
    }
  }
}

function extractTimelineProjection(raw: unknown): TimelineView | null {
  if (!raw || typeof raw !== 'object') return null
  const obj = raw as Record<string, unknown>
  const direct = obj.timeline ?? (obj.values as Record<string, unknown> | undefined)?.timeline
  if (direct && typeof direct === 'object' && Array.isArray((direct as TimelineView).trees)) {
    return direct as TimelineView
  }
  if (Array.isArray(obj.trees)) {
    return obj as unknown as TimelineView
  }
  return null
}

const MAX_QUICK_EDIT_SCREENSHOT_BYTES = 6 * 1024 * 1024

function saveFeedbackScreenshotDataUrl(
  appDir: string,
  dataUrl: string,
): { path: string; mediaType: 'image/png' | 'image/jpeg'; buffer: Buffer } | null {
  const trimmed = dataUrl.trim()
  const match = /^data:(image\/(?:png|jpeg|jpg));base64,([A-Za-z0-9+/=\s]+)$/i.exec(trimmed)
  if (!match) return null
  const rawMime = match[1]!.toLowerCase()
  const mediaType: 'image/png' | 'image/jpeg' = rawMime === 'image/png' ? 'image/png' : 'image/jpeg'
  const cleanB64 = match[2]!.replace(/\s+/g, '')
  if (!cleanB64) return null
  const buffer = Buffer.from(cleanB64, 'base64')
  if (buffer.length === 0 || buffer.length > MAX_QUICK_EDIT_SCREENSHOT_BYTES) {
    return null
  }
  const realAppDir = existsSync(appDir) ? realpathSync(appDir) : resolve(appDir)
  const feedbackDir = resolve(realAppDir, '.dsh-feedback')
  if (feedbackDir !== realAppDir && !feedbackDir.startsWith(realAppDir + sep)) {
    return null
  }
  mkdirSync(feedbackDir, { recursive: true })
  const ext = mediaType === 'image/jpeg' ? 'jpg' : 'png'
  const filename = `quick-edit-${Date.now()}.${ext}`
  const targetPath = resolve(feedbackDir, filename)
  if (!targetPath.startsWith(feedbackDir + sep)) {
    return null
  }
  writeFileSync(targetPath, buffer)
  return { path: targetPath, mediaType, buffer }
}

function sanitizeIterateRegion(
  raw: StartIterateRequest['region'],
):
  | {
      x?: number
      y?: number
      w?: number
      h?: number
      viewportWidth?: number
      viewportHeight?: number
    }
  | undefined {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined
  const out: {
    x?: number
    y?: number
    w?: number
    h?: number
    viewportWidth?: number
    viewportHeight?: number
  } = {}
  if (typeof raw.x === 'number' && Number.isFinite(raw.x)) out.x = raw.x
  if (typeof raw.y === 'number' && Number.isFinite(raw.y)) out.y = raw.y
  if (typeof raw.w === 'number' && Number.isFinite(raw.w)) out.w = raw.w
  if (typeof raw.h === 'number' && Number.isFinite(raw.h)) out.h = raw.h
  if (typeof raw.viewportWidth === 'number' && Number.isFinite(raw.viewportWidth)) {
    out.viewportWidth = raw.viewportWidth
  }
  if (typeof raw.viewportHeight === 'number' && Number.isFinite(raw.viewportHeight)) {
    out.viewportHeight = raw.viewportHeight
  }
  return Object.keys(out).length > 0 ? out : undefined
}

function resolveCreationPresetId(ctx: DshHostContext, mode: UserMode): string {
  const desired = presetIdForMode(mode)
  const presets = getHostService<{ has?: (id: string) => boolean; get?: (id: string) => unknown }>(
    ctx,
    'agentPresets',
  )
  if (presets) {
    if (typeof presets.has === 'function' && !presets.has(desired)) return 'ptc'
    if (typeof presets.get === 'function' && !presets.get(desired)) return 'ptc'
  }
  return desired
}

async function runLifecycleHooks(
  hooks: readonly AppLifecycleHook[],
  fn: (hook: AppLifecycleHook) => void | Promise<void>,
): Promise<void> {
  for (const hook of [...hooks]) {
    try {
      await fn(hook)
    } catch {
      // Isolate third-party hook failures
    }
  }
}

async function syncHotkeysToHelper(
  deps: AppCenterRuntimeDeps,
  hotkeys: GlobalHotkeyBinding[],
  localConflicts: HotkeyConflictInfo[] = [],
): Promise<HotkeyConflictInfo[]> {
  if (!deps.helperManager) return localConflicts
  const synced = await deps.helperManager.syncHotkeys(hotkeys)
  return [...localConflicts, ...synced.conflicts]
}

async function reconcileDiskAppsAndNotify(deps: AppCenterRuntimeDeps): Promise<boolean> {
  const reconciled = await deps.capabilities.reconcileDiscoveredApps({ emitEvent: true })
  if (!reconciled.changed) return false
  const appIdHint = reconciled.addedAppIds[0] ?? reconciled.removedAppIds[0]
  emitCordisEvent(deps.ctx, 'app-center/apps-changed', {
    ...(appIdHint ? { appId: appIdHint } : {}),
    reason: 'disk-discovered',
  })
  deps.events.push({
    type: 'apps-changed',
    ...(appIdHint ? { appId: appIdHint } : {}),
    reason: 'disk-discovered',
    timestamp: Date.now(),
  })
  if (reconciled.hotkeysChanged) {
    deps.events.push({
      type: 'hotkeys-changed',
      hotkeys: reconciled.hotkeys,
      conflicts: reconciled.conflicts,
      timestamp: Date.now(),
    })
    if (deps.helperManager) {
      const hm = deps.helperManager
      void hm
        .getStatus()
        .then((status) => {
          if (status.running) {
            void hm.syncHotkeys(reconciled.hotkeys).catch(() => {})
          }
        })
        .catch(() => {})
    }
  }
  return true
}

/* ---------------- Domain 1: AppCenterAppsService (`appCenterApps/*`) ---------------- */

export class AppCenterAppsService extends TypertRemoteService {
  private readonly deps: AppCenterRuntimeDeps

  constructor(ctx: Context, deps: AppCenterRuntimeDeps) {
    super(ctx, 'appCenterApps', { namespace: 'appCenterApps' })
    this.deps = deps
  }

  private bridgeHttpUrl(): string | undefined {
    return this.deps.bridge.getStatus()?.httpUrl
  }

  private emitAppsChanged(appId?: string, reason?: string): void {
    emitCordisEvent(this.deps.ctx, 'app-center/apps-changed', { appId, reason })
    this.deps.events.push({
      type: 'apps-changed',
      ...(appId ? { appId } : {}),
      ...(reason ? { reason } : {}),
      timestamp: Date.now(),
    })
  }

  @Remote
  async listApps(_signal?: AbortSignal): Promise<ListAppsResult> {
    await reconcileDiskAppsAndNotify(this.deps)
    const apps = await this.deps.registry.listAppSummaries(this.deps.ctx, this.bridgeHttpUrl())
    return { apps }
  }

  @Remote
  async getApp(request: GetAppRequest, _signal?: AbortSignal): Promise<AppDetail> {
    const appId = typeof request?.appId === 'string' ? request.appId.trim() : ''
    const detail = await this.deps.registry.getAppDetail(appId, this.deps.ctx, this.bridgeHttpUrl())
    if (!detail) {
      throw new RemoteError('app-center/not-found', `App not found: "${appId}"`, { appId })
    }
    return detail
  }

  @Remote
  async launchApp(request: LaunchAppRequest, _signal?: AbortSignal): Promise<LaunchAppResult> {
    assertOwnerRemote(this.ctx, 'appCenterApps/launchApp')
    const appId = typeof request?.appId === 'string' ? request.appId.trim() : ''
    const manifest = this.deps.registry.readManifest(appId)
    if (!manifest) {
      throw new RemoteError('app-center/not-found', `App not found: "${appId}"`, { appId })
    }
    let bundlePath = getBundlePath(manifest.name, manifest.id, this.deps.registry.applicationsDir)
    const bundleInstalled = existsSync(bundlePath)
    const displayMode = resolveDisplayMode(manifest, bundleInstalled)
    if (displayMode === 'floating') {
      await this.deps.bridge.openAppFloating(appId)
      return { bundlePath, launched: true, mode: 'floating' }
    }
    if (displayMode === 'sidebar' && !bundleInstalled) {
      return { bundlePath, launched: false, mode: 'sidebar' }
    }
    if (!bundleInstalled) {
      const appDir = this.deps.registry.getAppDir(appId)
      const token = this.deps.registry.getOrCreateToken(appId)
      const packed = packageApp(appDir, manifest, token, {
        applicationsDir: this.deps.registry.applicationsDir,
        dataDir: this.deps.registry.dataDir,
        pluginRoot: this.deps.registry.pluginRoot,
        shellBinaryPath: this.deps.shellBinaryPath,
        skipCodesign: this.deps.skipCodesign,
      })
      bundlePath = packed.bundlePath
    }
    const result = (this.deps.launchBundle ?? launchBundle)(bundlePath)
    emitCordisEvent(this.deps.ctx, 'app-center/app-launched', {
      appId,
      bundlePath: result.bundlePath,
      mode: displayMode,
    })
    await runLifecycleHooks(this.deps.lifecycleHooks, (h) =>
      h.afterLaunch?.({ appId, bundlePath: result.bundlePath }),
    )
    return { ...result, mode: displayMode }
  }

  @Remote
  async quitApp(request: QuitAppRequest, _signal?: AbortSignal): Promise<QuitAppResult> {
    assertOwnerRemote(this.ctx, 'appCenterApps/quitApp')
    const appId = typeof request?.appId === 'string' ? request.appId.trim() : ''
    const manifest = this.deps.registry.readManifest(appId)
    if (!manifest) {
      throw new RemoteError('app-center/not-found', `App not found: "${appId}"`, { appId })
    }
    const bundlePath = getBundlePath(manifest.name, manifest.id, this.deps.registry.applicationsDir)
    const quitFn = this.deps.quitRunningApp ?? quitRunningApp
    const res = quitFn(manifest.id, bundlePath) as
      | { quitAttempted?: boolean; signaledPids?: number[] }
      | undefined
    return {
      quitAttempted: Boolean(res?.quitAttempted ?? true),
      signaledPids: Array.isArray(res?.signaledPids) ? res.signaledPids : [],
    }
  }

  @Remote
  async repackApp(request: RepackAppRequest, _signal?: AbortSignal): Promise<RepackAppResult> {
    assertOwnerRemote(this.ctx, 'appCenterApps/repackApp')
    const appId = typeof request?.appId === 'string' ? request.appId.trim() : ''
    const relaunch = request?.relaunch === true
    const manifest = this.deps.registry.readManifest(appId)
    if (!manifest) {
      throw new RemoteError('app-center/not-found', `App not found: "${appId}"`, { appId })
    }
    const appDir = this.deps.registry.getAppDir(appId)
    const token = this.deps.registry.getOrCreateToken(appId)
    const existingBundlePath = getBundlePath(
      manifest.name,
      manifest.id,
      this.deps.registry.applicationsDir,
    )
    if (relaunch) {
      const quitFn = this.deps.quitRunningApp ?? quitRunningApp
      try {
        quitFn(manifest.id, existingBundlePath)
      } catch {
        // best-effort quit before repack
      }
    }
    const packed = packageApp(appDir, manifest, token, {
      applicationsDir: this.deps.registry.applicationsDir,
      dataDir: this.deps.registry.dataDir,
      pluginRoot: this.deps.registry.pluginRoot,
      shellBinaryPath: this.deps.shellBinaryPath,
      skipCodesign: this.deps.skipCodesign,
    })
    let relaunched = false
    if (relaunch) {
      const launchFn = this.deps.launchBundle ?? launchBundle
      launchFn(packed.bundlePath)
      relaunched = true
    }
    await this.deps.capabilities.syncApp(appId)
    this.emitAppsChanged(appId, 'repack')
    return {
      bundlePath: packed.bundlePath,
      signed: packed.signed,
      ...(relaunch ? { relaunched } : {}),
    }
  }

  @Remote
  async deleteApp(request: DeleteAppRequest, _signal?: AbortSignal): Promise<DeleteAppResult> {
    assertOwnerRemote(this.ctx, 'appCenterApps/deleteApp')
    const appId = typeof request?.appId === 'string' ? request.appId.trim() : ''
    const removeFiles = request?.removeFiles === true
    const manifest = this.deps.registry.readManifest(appId)
    if (!manifest) {
      throw new RemoteError('app-center/not-found', `App not found: "${appId}"`, { appId })
    }
    const bundlePath = getBundlePath(manifest.name, manifest.id, this.deps.registry.applicationsDir)
    if (existsSync(bundlePath)) {
      uninstallBundle(bundlePath, this.deps.registry.applicationsDir)
    }
    await this.deps.capabilities.unregisterApp(appId)
    if (manifest.source?.kind === 'npm' && manifest.packageName) {
      await unregisterAppBundleFromDsh(this.deps.ctx, manifest.packageName)
    }
    this.deps.registry.deleteAppRecord(appId, { removeFiles })
    const hotkeys = this.deps.registry.listHotkeys()
    const conflicts = await syncHotkeysToHelper(this.deps, hotkeys)
    this.deps.events.push({
      type: 'hotkeys-changed',
      hotkeys,
      conflicts,
      timestamp: Date.now(),
    })
    this.emitAppsChanged(appId, 'delete')
    await runLifecycleHooks(this.deps.lifecycleHooks, (h) =>
      h.afterDelete?.({ appId, removeFiles }),
    )
    return { deleted: true }
  }

  @Remote
  async updateAppMeta(request: UpdateAppMetaRequest, _signal?: AbortSignal): Promise<AppResult> {
    assertOwnerRemote(this.ctx, 'appCenterApps/updateAppMeta')
    const appId = typeof request?.appId === 'string' ? request.appId.trim() : ''
    if (!appId) {
      throw new RemoteError('app-center/bad-request', 'appId is required.', { field: 'appId' })
    }
    const displayMode =
      request.displayMode === 'sidebar' ||
      request.displayMode === 'app' ||
      request.displayMode === 'both' ||
      request.displayMode === 'floating'
        ? request.displayMode
        : undefined
    this.deps.registry.updateAppMeta(
      {
        appId,
        name: typeof request.name === 'string' ? request.name : undefined,
        description: typeof request.description === 'string' ? request.description : undefined,
        iconSvg: typeof request.iconSvg === 'string' ? request.iconSvg : undefined,
        iconDataUrl: typeof request.iconDataUrl === 'string' ? request.iconDataUrl : undefined,
        displayMode,
      },
      {
        shellBinaryPath: this.deps.shellBinaryPath,
        skipCodesign: this.deps.skipCodesign,
        quitRunningApp: this.deps.quitRunningApp,
      },
    )
    await this.deps.capabilities.syncApp(appId)
    const detail = await this.deps.registry.getAppDetail(appId, this.deps.ctx, this.bridgeHttpUrl())
    if (!detail) {
      throw new RemoteError('app-center/not-found', `App not found after update: "${appId}"`, { appId })
    }
    this.emitAppsChanged(appId, 'update-meta')
    await runLifecycleHooks(this.deps.lifecycleHooks, (h) => h.afterUpdate?.({ appId }))
    return { app: detail.app }
  }

  @Remote
  async updateCapabilities(
    request: UpdateCapabilitiesRequest,
    _signal?: AbortSignal,
  ): Promise<AppResult> {
    assertOwnerRemote(this.ctx, 'appCenterApps/updateCapabilities')
    const appId = typeof request?.appId === 'string' ? request.appId.trim() : ''
    const capabilities = (request?.capabilities ?? {}) as Partial<AppCapabilities>
    const cuaPolicy =
      request?.cuaPolicy === 'ask' ||
      request?.cuaPolicy === 'allow_always' ||
      request?.cuaPolicy === 'deny'
        ? (request.cuaPolicy as CuaPolicy)
        : undefined
    this.deps.registry.updateCapabilities(appId, capabilities, cuaPolicy)
    const detail = await this.deps.registry.getAppDetail(appId, this.deps.ctx, this.bridgeHttpUrl())
    if (!detail) {
      throw new RemoteError('app-center/not-found', `App not found after update: "${appId}"`, { appId })
    }
    this.emitAppsChanged(appId, 'update-capabilities')
    return { app: detail.app }
  }

  @Remote
  async inspectInstallSource(
    request: InspectInstallSourceRequest,
    _signal?: AbortSignal,
  ): Promise<InstallPreviewPayload> {
    assertOwnerRemote(this.ctx, 'appCenterApps/inspectInstallSource')
    for (const provider of this.deps.installSourceProviders) {
      if (provider.matches(request)) {
        return await provider.inspect(request)
      }
    }
    const sourceType = request?.sourceType
    if (
      sourceType !== 'github' &&
      sourceType !== 'npm' &&
      sourceType !== 'archive' &&
      sourceType !== 'local'
    ) {
      throw new RemoteError(
        'app-center/bad-request',
        'Invalid sourceType: expected "github", "npm", "archive", or "local".',
        { field: 'sourceType' },
      )
    }
    const location = typeof request?.location === 'string' ? request.location.trim() : ''
    if (!location) {
      throw new RemoteError('app-center/bad-request', 'location is required.', { field: 'location' })
    }
    return await this.deps.installer.inspectInstallSource({
      sourceType,
      location,
      ref: typeof request.ref === 'string' ? request.ref : undefined,
      subpath: typeof request.subpath === 'string' ? request.subpath : undefined,
    })
  }

  @Remote
  async confirmInstallApp(
    request: ConfirmInstallAppRequest,
    _signal?: AbortSignal,
  ): Promise<AppResult> {
    assertOwnerRemote(this.ctx, 'appCenterApps/confirmInstallApp')
    const stagingId = typeof request?.stagingId === 'string' ? request.stagingId.trim() : ''
    if (!stagingId) {
      throw new RemoteError('app-center/bad-request', 'stagingId is required.', { field: 'stagingId' })
    }
    const displayMode: AppDisplayMode =
      request.displayMode === 'app' ||
      request.displayMode === 'both' ||
      request.displayMode === 'floating'
        ? request.displayMode
        : 'sidebar'
    const installed = this.deps.installer.confirmInstallApp(
      {
        stagingId,
        candidateIndex: typeof request.candidateIndex === 'number' ? request.candidateIndex : undefined,
        appId: typeof request.appId === 'string' ? request.appId : undefined,
        name: typeof request.name === 'string' ? request.name : undefined,
        displayMode,
        overwrite: request.overwrite === true,
      },
      {
        shellBinaryPath: this.deps.shellBinaryPath,
        skipCodesign: this.deps.skipCodesign,
      },
    )
    await this.deps.capabilities.syncApp(installed.appId)
    const detail = await this.deps.registry.getAppDetail(
      installed.appId,
      this.deps.ctx,
      this.bridgeHttpUrl(),
    )
    if (!detail) {
      throw new RemoteError(
        'app-center/internal',
        `Installed app "${installed.appId}" could not be loaded.`,
        {},
      )
    }
    const hotkeys = this.deps.registry.listHotkeys()
    const conflicts = await syncHotkeysToHelper(this.deps, hotkeys)
    this.deps.events.push({ type: 'hotkeys-changed', hotkeys, conflicts, timestamp: Date.now() })
    this.emitAppsChanged(installed.appId, 'install')
    await runLifecycleHooks(this.deps.lifecycleHooks, (h) =>
      h.afterInstall?.({ appId: installed.appId, source: 'external' }),
    )
    return { app: detail.app }
  }

  @Remote
  async cancelInstallStaging(
    request: CancelInstallStagingRequest,
    _signal?: AbortSignal,
  ): Promise<CancelInstallStagingResult> {
    assertOwnerRemote(this.ctx, 'appCenterApps/cancelInstallStaging')
    const stagingId = typeof request?.stagingId === 'string' ? request.stagingId.trim() : ''
    const canceled = stagingId ? this.deps.installer.cancelStaging(stagingId) : false
    return { canceled }
  }

  @Remote
  async checkAppUpdate(
    request: CheckAppUpdateRequest,
    _signal?: AbortSignal,
  ): Promise<CheckAppUpdateResult> {
    const appId = typeof request?.appId === 'string' ? request.appId.trim() : ''
    if (!appId) {
      throw new RemoteError('app-center/bad-request', 'appId is required.', { field: 'appId' })
    }
    return await this.deps.installer.checkAppUpdate(appId)
  }

  @Remote
  async updateInstalledApp(
    request: UpdateInstalledAppRequest,
    _signal?: AbortSignal,
  ): Promise<AppResult> {
    assertOwnerRemote(this.ctx, 'appCenterApps/updateInstalledApp')
    const appId = typeof request?.appId === 'string' ? request.appId.trim() : ''
    if (!appId) {
      throw new RemoteError('app-center/bad-request', 'appId is required.', { field: 'appId' })
    }
    const updated = await this.deps.installer.updateInstalledApp(appId, {
      shellBinaryPath: this.deps.shellBinaryPath,
      skipCodesign: this.deps.skipCodesign,
    })
    await this.deps.capabilities.syncApp(updated.appId)
    const detail = await this.deps.registry.getAppDetail(
      updated.appId,
      this.deps.ctx,
      this.bridgeHttpUrl(),
    )
    if (!detail) {
      throw new RemoteError(
        'app-center/internal',
        `Updated app "${updated.appId}" could not be loaded.`,
        {},
      )
    }
    this.emitAppsChanged(updated.appId, 'update')
    await runLifecycleHooks(this.deps.lifecycleHooks, (h) => h.afterUpdate?.({ appId: updated.appId }))
    return { app: detail.app }
  }

  @Remote
  async listBuiltinApps(_signal?: AbortSignal): Promise<ListBuiltinAppsResult> {
    return { builtins: listBuiltinApps(this.deps.registry) }
  }

  @Remote
  async installBuiltinApp(
    request: InstallBuiltinAppRequest,
    _signal?: AbortSignal,
  ): Promise<AppResult> {
    assertOwnerRemote(this.ctx, 'appCenterApps/installBuiltinApp')
    const builtinId = typeof request?.builtinId === 'string' ? request.builtinId.trim() : ''
    if (!builtinId) {
      throw new RemoteError('app-center/bad-request', 'builtinId is required.', { field: 'builtinId' })
    }
    const displayMode =
      request.displayMode === 'sidebar' ||
      request.displayMode === 'app' ||
      request.displayMode === 'both' ||
      request.displayMode === 'floating'
        ? request.displayMode
        : undefined
    const overwrite = request.overwrite === true
    const preferLocal = request.preferLocal === true
    const preferRemote = request.preferRemote === true

    const loadedBuiltin = readBuiltinAppManifest(this.deps.registry.pluginRoot, builtinId)
    const packageName = loadedBuiltin?.manifest.packageName?.trim()
    const targetAppId = loadedBuiltin?.manifest.id || builtinId
    const existingBeforeInstall = this.deps.registry.readManifest(targetAppId)
    const resolvedFallbackMode: AppDisplayMode =
      displayMode ??
      (overwrite && existingBeforeInstall?.displayMode
        ? existingBeforeInstall.displayMode
        : loadedBuiltin
          ? resolveDisplayMode(loadedBuiltin.manifest, false)
          : 'sidebar')

    let installedAppId: string | null = null
    let installedSource: 'pluginManager' | 'npm' | 'builtin' = 'builtin'

    // Tier 1: Prefer official DSH pluginManager.installBundle(packageName) when available
    if (!preferLocal && packageName) {
      const pm = getHostService<DshPluginManagerService>(this.deps.ctx, 'pluginManager')
      if (pm && typeof pm.installBundle === 'function') {
        const beforeManifest = existingBeforeInstall
        const beforeUpdatedAt = beforeManifest?.updatedAt
        const beforeVersion = beforeManifest?.version
        const wasAlreadyNpm = beforeManifest?.source?.kind === 'npm'
        try {
          await pm.installBundle(packageName)
          // Wait briefly for the newly installed plugin's host entry to call registerAppPlugin()
          const deadline = Date.now() + 6000
          while (Date.now() < deadline) {
            const synced = this.deps.registry.readManifest(targetAppId)
            if (
              synced &&
              (!beforeManifest ||
                synced.updatedAt !== beforeUpdatedAt ||
                synced.version !== beforeVersion ||
                (!wasAlreadyNpm && synced.source?.kind === 'npm'))
            ) {
              installedAppId = targetAppId
              installedSource = 'pluginManager'
              break
            }
            await new Promise((r) => setTimeout(r, 120))
          }
          if (installedAppId && displayMode) {
            const current = this.deps.registry.readManifest(installedAppId)
            if (current && current.displayMode !== displayMode) {
              this.deps.registry.updateAppMeta(
                { appId: installedAppId, displayMode },
                {
                  shellBinaryPath: this.deps.shellBinaryPath,
                  skipCodesign: this.deps.skipCodesign,
                  quitRunningApp: this.deps.quitRunningApp,
                },
              )
            }
          }
        } catch (err) {
          console.warn(
            `[dsh-app-center] Tier-1 pluginManager.installBundle("${packageName}") failed, falling back:`,
            err,
          )
        }
      }
    }

    // Tier 2: Fallback to npm tarball install when pluginManager did not complete & local prebuilt dist is absent (or preferRemote=true)
    const localDistDir = loadedBuiltin ? join(loadedBuiltin.dir, 'ui', 'dist') : ''
    const hasLocalPrebuiltDist =
      Boolean(localDistDir) &&
      existsSync(localDistDir) &&
      readdirSync(localDistDir).some((f) => f.endsWith('.js'))

    if (
      !installedAppId &&
      !preferLocal &&
      packageName &&
      process.env.DSH_APP_CENTER_DISABLE_REMOTE_INSTALL !== '1' &&
      (preferRemote || !hasLocalPrebuiltDist)
    ) {
      let stagingId: string | null = null
      try {
        const preview = await this.deps.installer.inspectInstallSource({
          sourceType: 'npm',
          location: packageName,
        })
        stagingId = preview.stagingId
        const matchIdx = Math.max(
          0,
          preview.candidates.findIndex((c) => c.id === targetAppId),
        )
        const confirmed = this.deps.installer.confirmInstallApp(
          {
            stagingId: preview.stagingId,
            candidateIndex: matchIdx,
            appId: targetAppId,
            displayMode: resolvedFallbackMode,
            overwrite,
          },
          {
            shellBinaryPath: this.deps.shellBinaryPath,
            skipCodesign: this.deps.skipCodesign,
          },
        )
        installedAppId = confirmed.appId
        installedSource = 'npm'
        stagingId = null
      } catch (err) {
        if (stagingId) {
          try {
            this.deps.installer.cancelStaging(stagingId)
          } catch {
            // ignore cleanup error
          }
        }
        console.warn(
          `[dsh-app-center] Tier-2 npm tarball install for "${packageName}" failed, falling back to local source:`,
          err,
        )
      }
    }

    // Tier 3: Offline / local dev repository fallback
    if (!installedAppId) {
      const installed = installBuiltinApp(this.deps.registry, builtinId, {
        displayMode,
        overwrite,
        preserveDisplayMode: overwrite && !displayMode,
        shellBinaryPath: this.deps.shellBinaryPath,
        skipCodesign: this.deps.skipCodesign,
      })
      installedAppId = installed.appId
      installedSource = 'builtin'
    }

    await this.deps.capabilities.syncApp(installedAppId)
    const detail = await this.deps.registry.getAppDetail(
      installedAppId,
      this.deps.ctx,
      this.bridgeHttpUrl(),
    )
    if (!detail) {
      throw new RemoteError(
        'app-center/internal',
        `Built-in app "${installedAppId}" could not be loaded.`,
        {},
      )
    }
    const hotkeys = this.deps.registry.listHotkeys()
    const conflicts = await syncHotkeysToHelper(this.deps, hotkeys)
    this.deps.events.push({ type: 'hotkeys-changed', hotkeys, conflicts, timestamp: Date.now() })
    this.emitAppsChanged(installedAppId, 'install-builtin')
    await runLifecycleHooks(this.deps.lifecycleHooks, (h) =>
      h.afterInstall?.({ appId: installedAppId!, source: installedSource }),
    )
    return { app: detail.app }
  }

  @Remote
  async pickLocalInstallPath(
    request: PickLocalInstallPathRequest,
    _signal?: AbortSignal,
  ): Promise<PickLocalInstallPathResult> {
    assertOwnerRemote(this.ctx, 'appCenterApps/pickLocalInstallPath')
    const kind =
      request?.kind === 'archive' ? 'archive' : request?.kind === 'file' ? 'file' : 'directory'
    const pickFn = this.deps.pickLocalInstallPath ?? pickLocalInstallPathMacOS
    const picked = await pickFn(kind)
    return { path: picked }
  }

  @Remote
  async getAppSettings(
    request: GetAppSettingsRequest,
    _signal?: AbortSignal,
  ): Promise<GetAppSettingsResult> {
    const appId = typeof request?.appId === 'string' ? request.appId.trim() : ''
    if (!appId) {
      throw new RemoteError('app-center/bad-request', 'appId is required.', { field: 'appId' })
    }
    try {
      const settings = this.deps.registry.getAppSettings(appId)
      return {
        appId,
        schema: settings.schema,
        values: settings.values,
        ...(settings.settingsEntry ? { settingsEntry: settings.settingsEntry } : {}),
      }
    } catch {
      throw new RemoteError('app-center/not-found', `App not found: "${appId}"`, { appId })
    }
  }

  @Remote
  async updateAppSettings(
    request: UpdateAppSettingsRequest,
    _signal?: AbortSignal,
  ): Promise<UpdateAppSettingsResult> {
    assertOwnerRemote(this.ctx, 'appCenterApps/updateAppSettings')
    const appId = typeof request?.appId === 'string' ? request.appId.trim() : ''
    if (!appId) {
      throw new RemoteError('app-center/bad-request', 'appId is required.', { field: 'appId' })
    }
    const patch =
      request?.values && typeof request.values === 'object' && !Array.isArray(request.values)
        ? request.values
        : null
    if (!patch) {
      throw new RemoteError('app-center/bad-request', 'values object is required.', {
        field: 'values',
      })
    }
    const manifest = this.deps.registry.readManifest(appId)
    if (!manifest) {
      throw new RemoteError('app-center/not-found', `App not found: "${appId}"`, { appId })
    }
    const { values, changedKeys } = this.deps.registry.updateAppSettings(appId, patch)
    if (changedKeys.length > 0) {
      this.deps.bridge.broadcastToApp(appId, {
        type: 'settings:changed',
        appId,
        values,
        changedKeys,
        updatedAt: new Date().toISOString(),
      })
    }
    return { appId, values }
  }

  @Remote
  async startUpgradeApp(
    request: StartUpgradeAppRequest,
    _signal?: AbortSignal,
  ): Promise<StartUpgradeAppResult> {
    assertOwnerRemote(this.ctx, 'appCenterApps/startUpgradeApp')
    const appId = typeof request?.appId === 'string' ? request.appId.trim() : ''
    if (!appId) {
      throw new RemoteError('app-center/bad-request', 'appId is required.', { field: 'appId' })
    }
    const manifest = this.deps.registry.readManifest(appId)
    if (!manifest) {
      throw new RemoteError('app-center/not-found', `App not found: "${appId}"`, { appId })
    }
    const pending = this.deps.registry.getPendingUpgrade(appId)
    if (!pending) {
      throw new RemoteError(
        'app-center/bad-request',
        `App "${appId}" has no pending upstream upgrade.`,
        { field: 'appId' },
      )
    }
    const controller = getHostService<DshSessionController>(this.deps.ctx, 'sessionController')
    if (!controller) {
      throw new RemoteError('app-center/unavailable', 'DSH sessionController is unavailable.', {
        service: 'sessionController',
      })
    }
    const mode: UserMode =
      request.mode === 'ordinary' || request.mode === 'professional'
        ? request.mode
        : (manifest.mode ?? this.deps.registry.getMode() ?? 'ordinary')
    const presetId = resolveCreationPresetId(this.deps.ctx, mode)
    const appDir = this.deps.registry.getAppDir(appId)
    const created = await controller.create({
      cwd: appDir,
      agentPreset: presetId,
    })
    const sessionId = created.sessionId ?? created.id
    if (!sessionId) {
      throw new RemoteError('app-center/internal', 'DSH failed to create an upgrade merge session.', {})
    }
    const upgradeTitle = `平滑升级 ${manifest.name} (v${pending.fromVersion} → v${pending.toVersion})`
    const upgradePrompt = buildThreeWayUpgradePrompt(this.deps.registry, appId, pending)
    this.deps.registry.tagSession(sessionId, appId, 'build', presetId, {
      title: upgradeTitle,
      initialPrompt: `平滑升级 ${manifest.name} 至 v${pending.toVersion}`,
    })
    if (typeof controller.rename === 'function') {
      void Promise.resolve(controller.rename({ sessionId, title: upgradeTitle })).catch(() => {})
    }
    const promptSignal = new AbortController().signal
    void Promise.resolve(
      controller.prompt(
        {
          sessionId,
          requestId: randomUUID(),
          content: [{ type: 'text', text: upgradePrompt }],
          mode: 'queue',
        },
        promptSignal,
      ),
    ).catch(() => {})

    emitCordisEvent(this.deps.ctx, 'app-center/build-activity', { sessionId, appId })
    this.deps.events.push({ type: 'build-activity', sessionId, appId, timestamp: Date.now() })
    return {
      sessionId,
      presetId,
      appId,
      fromVersion: pending.fromVersion,
      toVersion: pending.toVersion,
    }
  }

  @Remote
  async resetAppToUpstream(
    request: ResetAppToUpstreamRequest,
    _signal?: AbortSignal,
  ): Promise<ResetAppToUpstreamResult> {
    assertOwnerRemote(this.ctx, 'appCenterApps/resetAppToUpstream')
    const appId = typeof request?.appId === 'string' ? request.appId.trim() : ''
    if (!appId) {
      throw new RemoteError('app-center/bad-request', 'appId is required.', { field: 'appId' })
    }
    const manifest = this.deps.registry.readManifest(appId)
    if (!manifest) {
      throw new RemoteError('app-center/not-found', `App not found: "${appId}"`, { appId })
    }
    let resetRes: ReturnType<typeof resetAppWorkingCopyToUpstream>
    try {
      resetRes = resetAppWorkingCopyToUpstream(this.deps.registry, appId, {
        shellBinaryPath: this.deps.shellBinaryPath,
        skipCodesign: this.deps.skipCodesign,
        emitAppsChanged: (id, reason) => this.emitAppsChanged(id, reason),
      })
    } catch (err) {
      throw new RemoteError(
        'app-center/bad-request',
        err instanceof Error ? err.message : String(err),
        { field: 'appId' },
      )
    }
    await this.deps.capabilities.syncApp(appId)
    const detail = await this.deps.registry.getAppDetail(appId, this.deps.ctx, this.bridgeHttpUrl())
    if (!detail) {
      throw new RemoteError('app-center/internal', `Reset app "${appId}" could not be loaded.`, {})
    }
    return {
      app: detail.app,
      ...(resetRes.backupBranch ? { backupBranch: resetRes.backupBranch } : {}),
      version: resetRes.version,
    }
  }

  @Remote
  async dismissPendingUpgrade(
    request: DismissPendingUpgradeRequest,
    _signal?: AbortSignal,
  ): Promise<DismissPendingUpgradeResult> {
    assertOwnerRemote(this.ctx, 'appCenterApps/dismissPendingUpgrade')
    const appId = typeof request?.appId === 'string' ? request.appId.trim() : ''
    if (!appId) {
      throw new RemoteError('app-center/bad-request', 'appId is required.', { field: 'appId' })
    }
    const manifest = this.deps.registry.readManifest(appId)
    if (!manifest) {
      throw new RemoteError('app-center/not-found', `App not found: "${appId}"`, { appId })
    }
    this.deps.registry.dismissPendingUpgrade(appId)
    this.emitAppsChanged(appId, 'dismiss-upgrade')
    return { ok: true, appId }
  }

  @Remote
  async generateSmartRecommendations(
    request?: GenerateSmartRecommendationsRequest,
    signal?: AbortSignal,
  ): Promise<GenerateSmartRecommendationsResult> {
    const locale: 'zh' | 'en' = request?.locale === 'en' ? 'en' : 'zh'
    const refresh = request?.refresh === true
    const generatedAt = new Date().toISOString()

    const installedApps = this.deps.registry
      .listAppIds()
      .map((id) => this.deps.registry.readManifest(id))
      .filter((m): m is NonNullable<typeof m> => Boolean(m))
      .map((m) => ({
        id: m.id,
        name: m.name,
        description: (m.description || '').slice(0, 120),
        displayMode: m.displayMode ?? (m.runtime?.floating?.enabled ? 'floating' : 'sidebar'),
        actions: (m.provides?.actions ?? []).slice(0, 4).map((a) => ({
          name: a.name,
          title: a.title || a.name,
          description: (a.description || '').slice(0, 80),
        })),
      }))
    const installedIdSet = new Set(installedApps.map((a) => a.id))
    const installedNameMap = new Map(installedApps.map((a) => [a.id, a.name]))

    const hubSessionsList = await this.deps.registry
      .listHubSessions(undefined, [])
      .catch(() => [])
    const recentSessions = hubSessionsList
      .slice(0, 4)
      .map((s) => (s.title || '').trim())
      .filter(Boolean)

    const excludeTitles = Array.isArray(request?.excludeTitles)
      ? request.excludeTitles
          .filter((x): x is string => typeof x === 'string' && x.trim().length > 0)
          .slice(0, 12)
      : []

    const VALID_CATEGORIES = new Set<SmartRecommendationCategory>(['compose', 'modify', 'build'])
    const VALID_ICONS = new Set<SmartRecommendationIconKind>([
      'layers',
      'zap',
      'pencil',
      'inbox',
      'mic',
      'compass',
      'book',
      'timer',
      'folder',
      'sparkles',
    ])

    const hasInstalled = installedApps.length > 0
    const compactAppsList = installedApps
      .slice(0, 12)
      .map((a) => {
        const actNames = a.actions.slice(0, 3).map((act) => act.title || act.name).join('/')
        return `- ${a.id}: ${a.name} [${a.displayMode}]${actNames ? ` (${actNames})` : ''}`
      })
      .join('\n')

    const systemPrompt =
      locale === 'en'
        ? [
            'Curate 6 crisp, actionable recommendation cards for macOS DSH App Center.',
            'Output ONLY valid JSON: {"items":[{"id":string,"category":"compose"|"modify"|"build","iconKind":"layers"|"zap"|"pencil"|"inbox"|"mic"|"compass"|"book"|"timer"|"folder"|"sparkles","title":string,"description":string,"badge":string,"actionLabel":string,"prompt":string,"appIds":string[]}]}',
            hasInstalled
              ? 'Mix: 2 "compose" (using real appIds), 2 "modify" (prompt starts with "/modify ", using real appIds), 2 "build" (new AI macOS app ideas, appIds: []).'
              : 'All 6 items: "build" (new AI macOS app ideas, appIds: []).',
            'Keep title <=24 chars, description <=64 chars, prompt <=140 chars. Only use listed appIds and mention them as @AppName. Never repeat excludeTitles.',
          ].join('\n')
        : [
            '为 macOS DSH APP 中心生成 6 张简洁、高价值、可直接点击执行的智能推荐卡片。',
            '仅输出合法 JSON：{"items":[{"id":string,"category":"compose"|"modify"|"build","iconKind":"layers"|"zap"|"pencil"|"inbox"|"mic"|"compass"|"book"|"timer"|"folder"|"sparkles","title":string,"description":string,"badge":string,"actionLabel":string,"prompt":string,"appIds":string[]}]}',
            hasInstalled
              ? '配比：2 张 "compose"（联动已装 APP，填对应 appIds）、2 张 "modify"（给已装 APP 加实用新功能，prompt 以 "/修改 " 开头，填对应 appIds）、2 张 "build"（实用 AI 小工具新点子，appIds: []）。'
              : '全部 6 张为 "build"（实用 AI macOS 小工具新点子，appIds: []）。',
            '要求：title <=14字、description <=32字、badge <=12字、actionLabel 2-4字、prompt <=80字；compose/modify 只用已装 appId 并用 @应用名 点名；不可重复 excludeTitles。',
          ].join('\n')

    const userPromptParts = [
      hasInstalled ? `Installed Apps:\n${compactAppsList}` : 'Installed Apps: (none)',
      ...(recentSessions.length > 0 ? [`Recent Hub: ${recentSessions.join(' / ')}`] : []),
      ...(request?.recentHint ? [`Hint: ${request.recentHint.slice(0, 120)}`] : []),
      ...(excludeTitles.length > 0 ? [`Exclude Titles: ${excludeTitles.join(' / ')}`] : []),
      ...(refresh ? ['Refresh requested: provide brand-new distinct ideas.'] : []),
    ]

    const extractJsonFromText = (rawText: string): unknown => {
      const text = String(rawText ?? '').trim()
      if (!text) return null
      try {
        return JSON.parse(text)
      } catch {
        // Strip markdown code fences if present
      }
      const fenceMatch = /```(?:json)?\s*([\s\S]*?)```/i.exec(text)
      if (fenceMatch?.[1]) {
        try {
          return JSON.parse(fenceMatch[1].trim())
        } catch {
          // continue
        }
      }
      const firstBrace = text.indexOf('{')
      const lastBrace = text.lastIndexOf('}')
      if (firstBrace >= 0 && lastBrace > firstBrace) {
        try {
          return JSON.parse(text.slice(firstBrace, lastBrace + 1))
        } catch {
          // continue
        }
      }
      const firstBracket = text.indexOf('[')
      const lastBracket = text.lastIndexOf(']')
      if (firstBracket >= 0 && lastBracket > firstBracket) {
        try {
          return JSON.parse(text.slice(firstBracket, lastBracket + 1))
        } catch {
          // continue
        }
      }
      return null
    }

    try {
      const llmRes = await this.deps.bridge.completeLlmDirect({
        role: 'auxiliary',
        reasoningEffort: 'low',
        json: true,
        maxTokens: 3600,
        temperature: refresh ? 0.85 : 0.65,
        system: systemPrompt,
        prompt: userPromptParts.join('\n'),
        signal,
      })

      const parsedPayload =
        llmRes?.parsedJson !== undefined
          ? llmRes.parsedJson
          : extractJsonFromText(llmRes?.text ?? '')
      const rawObj =
        parsedPayload && typeof parsedPayload === 'object' && !Array.isArray(parsedPayload)
          ? (parsedPayload as Record<string, unknown>)
          : null
      const rawList = Array.isArray(rawObj?.items)
        ? rawObj.items
        : Array.isArray(parsedPayload)
          ? parsedPayload
          : []

      const sanitized: SmartRecommendationDto[] = []
      const seenTitles = new Set<string>()
      for (let i = 0; i < rawList.length && sanitized.length < 6; i += 1) {
        const entry = rawList[i]
        if (!entry || typeof entry !== 'object' || Array.isArray(entry)) continue
        const rec = entry as Record<string, unknown>
        const rawCat = typeof rec.category === 'string' ? rec.category.trim() : ''
        const category: SmartRecommendationCategory = VALID_CATEGORIES.has(
          rawCat as SmartRecommendationCategory,
        )
          ? (rawCat as SmartRecommendationCategory)
          : hasInstalled
            ? 'compose'
            : 'build'

        const rawIcon = typeof rec.iconKind === 'string' ? rec.iconKind.trim() : ''
        const iconKind: SmartRecommendationIconKind = VALID_ICONS.has(
          rawIcon as SmartRecommendationIconKind,
        )
          ? (rawIcon as SmartRecommendationIconKind)
          : category === 'compose'
            ? 'layers'
            : category === 'modify'
              ? 'pencil'
              : 'sparkles'

        const title = typeof rec.title === 'string' ? rec.title.trim().slice(0, 60) : ''
        const description =
          typeof rec.description === 'string' ? rec.description.trim().slice(0, 140) : ''
        const prompt = typeof rec.prompt === 'string' ? rec.prompt.trim().slice(0, 420) : ''
        if (!title || !prompt || seenTitles.has(title.toLowerCase())) continue

        const appIds = Array.isArray(rec.appIds)
          ? [...new Set(rec.appIds.filter((id): id is string => typeof id === 'string' && installedIdSet.has(id)))]
          : []

        if ((category === 'compose' || category === 'modify') && !hasInstalled) continue
        const badgeFallback =
          appIds.length > 0
            ? appIds
                .slice(0, 2)
                .map((id) => installedNameMap.get(id) || id)
                .join(' + ')
            : locale === 'en'
              ? 'AI Idea'
              : 'AI 灵感'
        const badge =
          typeof rec.badge === 'string' && rec.badge.trim()
            ? rec.badge.trim().slice(0, 32)
            : badgeFallback
        const actionLabel =
          typeof rec.actionLabel === 'string' && rec.actionLabel.trim()
            ? rec.actionLabel.trim().slice(0, 20)
            : undefined

        seenTitles.add(title.toLowerCase())
        sanitized.push({
          id:
            typeof rec.id === 'string' && rec.id.trim()
              ? `ai-${rec.id.trim().slice(0, 32)}-${i}`
              : `ai-rec-${Date.now()}-${i}`,
          category,
          iconKind,
          title,
          description: description || title,
          badge,
          ...(actionLabel ? { actionLabel } : {}),
          prompt,
          appIds,
        })
      }

      if (sanitized.length > 0) {
        return { items: sanitized, usedAi: true, generatedAt }
      }
    } catch (err) {
      console.warn(
        '[dsh-app-center] generateSmartRecommendations failed:',
        err instanceof Error ? err.message : String(err),
      )
    }

    return { items: [], usedAi: false, generatedAt }
  }
}

/* ---------------- Domain 5: AppCenterCapabilitiesService (`appCenterCapabilities/*`) ---------------- */

export class AppCenterCapabilitiesService extends TypertRemoteService {
  private readonly deps: AppCenterRuntimeDeps

  constructor(ctx: Context, deps: AppCenterRuntimeDeps) {
    super(ctx, 'appCenterCapabilities', { namespace: 'appCenterCapabilities' })
    this.deps = deps
  }

  @Remote
  async listCatalog(
    request?: ListCapabilityCatalogRequest,
    _signal?: AbortSignal,
  ): Promise<ListCapabilityCatalogResult> {
    const includeDisabled = request?.includeDisabled === true
    if (includeDisabled) {
      assertOwnerRemote(this.ctx, 'appCenterCapabilities/listCatalog(includeDisabled)')
    }
    await reconcileDiskAppsAndNotify(this.deps)
    return { apps: this.deps.capabilities.listCatalog({ includeDisabled }) }
  }

  @Remote
  async listCapabilities(
    request?: ListCapabilitiesRequest,
    _signal?: AbortSignal,
  ): Promise<ListCapabilitiesResult> {
    const appId =
      typeof request?.appId === 'string' && request.appId.trim() ? request.appId.trim() : undefined
    const includeDisabled = request?.includeDisabled === true
    if (includeDisabled) {
      assertOwnerRemote(this.ctx, 'appCenterCapabilities/listCapabilities(includeDisabled)')
    }
    await reconcileDiskAppsAndNotify(this.deps)
    return {
      capabilities: this.deps.capabilities.listCapabilities({ appId, includeDisabled }),
    }
  }

  @Remote
  async getCapabilitySchema(
    request: GetCapabilitySchemaRequest,
    _signal?: AbortSignal,
  ): Promise<GetCapabilitySchemaResult> {
    const appId = typeof request?.appId === 'string' ? request.appId.trim() : ''
    const action = typeof request?.action === 'string' ? request.action.trim() : ''
    if (!appId || !action) {
      throw new RemoteError('app-center/bad-request', 'appId and action are required.', {})
    }
    const capability = this.deps.capabilities.getCapabilitySchema(appId, action, {
      includeDisabled: true,
    })
    if (!capability) {
      throw new RemoteError(
        'app-center/not-found',
        `Capability "${appId}/${action}" not found.`,
        { appId, action },
      )
    }
    if (!capability.exposure.allowPlugins) {
      assertOwnerRemote(this.ctx, `appCenterCapabilities/getCapabilitySchema(${appId}/${action})`)
    }
    return { capability }
  }

  @Remote
  async invokeCapability(
    request: InvokeCapabilityRequest,
    signal?: AbortSignal,
  ): Promise<CapabilityInvokeResult> {
    const appId = typeof request?.appId === 'string' ? request.appId.trim() : ''
    const action = typeof request?.action === 'string' ? request.action.trim() : ''
    if (!appId || !action) {
      throw new RemoteError('app-center/bad-request', 'appId and action are required.', {})
    }
    const cap = this.deps.capabilities.getCapabilitySchema(appId, action, {
      includeDisabled: true,
    })
    if (!cap) {
      throw new RemoteError(
        'app-center/not-found',
        `Capability "${appId}/${action}" not found.`,
        { appId, action },
      )
    }
    if (!cap.exposure.allowPlugins) {
      throw new RemoteError(
        'app-center/forbidden',
        `Capability "${appId}/${action}" is not enabled for DSH plugins.`,
        { reason: 'plugins-disabled' },
      )
    }
    if (!cap.readOnly) {
      assertOwnerRemote(this.ctx, `appCenterCapabilities/invokeCapability(${appId}/${action})`)
    }
    return await this.deps.capabilities.invokeCapability(
      appId,
      action,
      request.input,
      request.options,
      signal,
    )
  }

  @Remote
  async getPolicy(
    request: GetCapabilityPolicyRequest,
    _signal?: AbortSignal,
  ): Promise<GetCapabilityPolicyResult> {
    const appId = typeof request?.appId === 'string' ? request.appId.trim() : ''
    if (!appId) {
      throw new RemoteError('app-center/bad-request', 'appId is required.', { field: 'appId' })
    }
    const policy = this.deps.capabilities.getPolicy(appId)
    return { appId, policy }
  }

  @Remote
  async updatePolicy(
    request: UpdateCapabilityPolicyRequest,
    _signal?: AbortSignal,
  ): Promise<UpdateCapabilityPolicyResult> {
    assertOwnerRemote(this.ctx, 'appCenterCapabilities/updatePolicy')
    const appId = typeof request?.appId === 'string' ? request.appId.trim() : ''
    if (!appId) {
      throw new RemoteError('app-center/bad-request', 'appId is required.', { field: 'appId' })
    }
    const policy = await this.deps.capabilities.updatePolicy({
      appId,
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
    return { appId, policy }
  }
}

/* ---------------- Domain 2: AppCenterBuildsService (`appCenterBuilds/*`) ---------------- */

export class AppCenterBuildsService extends TypertRemoteService {
  private readonly deps: AppCenterRuntimeDeps

  constructor(ctx: Context, deps: AppCenterRuntimeDeps) {
    super(ctx, 'appCenterBuilds', { namespace: 'appCenterBuilds' })
    this.deps = deps
  }

  @Remote
  async startCreate(request: StartCreateRequest, _signal?: AbortSignal): Promise<StartCreateResult> {
    assertOwnerRemote(this.ctx, 'appCenterBuilds/startCreate')
    const idea = typeof request?.idea === 'string' ? request.idea.trim() : ''
    if (!idea) {
      throw new RemoteError(
        'app-center/bad-request',
        'Please provide an idea describing the app you want to create.',
        { field: 'idea' },
      )
    }
    const controller = getHostService<DshSessionController>(this.deps.ctx, 'sessionController')
    if (!controller) {
      throw new RemoteError('app-center/unavailable', 'DSH sessionController is unavailable.', {
        service: 'sessionController',
      })
    }
    const mode: UserMode =
      request.mode === 'ordinary' || request.mode === 'professional'
        ? request.mode
        : (this.deps.registry.getMode() ?? 'ordinary')
    const name = typeof request.name === 'string' ? request.name.trim() : undefined
    const skipSelfVerify = request.skipSelfVerify === true
    const selectedModel = parseModelSelection(request.model)

    const draft = this.deps.registry.createDraftApp({ idea, name, mode })
    const presetId = resolveCreationPresetId(this.deps.ctx, mode)
    const created = await controller.create({
      cwd: draft.appDir,
      agentPreset: presetId,
    })
    const sessionId = created.sessionId ?? created.id
    if (!sessionId) {
      throw new RemoteError('app-center/internal', 'DSH failed to create a creation session.', {})
    }

    if (selectedModel && typeof controller.selectModel === 'function') {
      try {
        await controller.selectModel({
          sessionId,
          provider: selectedModel.provider,
          model: selectedModel.model,
          ...(selectedModel.reasoningEffort ? { reasoningEffort: selectedModel.reasoningEffort } : {}),
        })
      } catch {
        // Non-fatal
      }
    }

    const sessionTitle = `新建 ${draft.manifest.name}`
    this.deps.registry.tagSession(sessionId, draft.appId, 'build', presetId, {
      title: sessionTitle,
      initialPrompt: idea,
    })
    if (typeof controller.rename === 'function') {
      void Promise.resolve(controller.rename({ sessionId, title: sessionTitle })).catch(() => {})
    }

    const initialText = buildCreateInitialPrompt({
      idea,
      mode,
      appId: draft.appId,
      appDir: draft.appDir,
      pluginRoot: this.deps.registry.pluginRoot,
      skipSelfVerify,
    })

    const promptSignal = new AbortController().signal
    void Promise.resolve(
      controller.prompt(
        {
          sessionId,
          requestId: randomUUID(),
          content: [{ type: 'text', text: initialText }],
          mode: 'queue',
        },
        promptSignal,
      ),
    ).catch(() => {})

    emitCordisEvent(this.deps.ctx, 'app-center/apps-changed', { appId: draft.appId, reason: 'create' })
    emitCordisEvent(this.deps.ctx, 'app-center/build-activity', { sessionId, appId: draft.appId })
    const now = Date.now()
    this.deps.events.push({ type: 'apps-changed', appId: draft.appId, reason: 'create', timestamp: now })
    this.deps.events.push({ type: 'build-activity', sessionId, appId: draft.appId, timestamp: now })

    return {
      appId: draft.appId,
      appDir: draft.appDir,
      sessionId,
      presetId,
    }
  }

  @Remote
  async startHubChat(
    request: StartHubChatRequest,
    _signal?: AbortSignal,
  ): Promise<StartHubChatResult> {
    assertOwnerRemote(this.ctx, 'appCenterBuilds/startHubChat')
    const prompt = typeof request?.prompt === 'string' ? request.prompt.trim() : ''
    if (!prompt) {
      throw new RemoteError(
        'app-center/bad-request',
        'Please enter a message for the App Center Hub Agent.',
        { field: 'prompt' },
      )
    }
    const controller = getHostService<DshSessionController>(this.deps.ctx, 'sessionController')
    if (!controller) {
      throw new RemoteError('app-center/unavailable', 'DSH sessionController is unavailable.', {
        service: 'sessionController',
      })
    }

    const mode: UserMode =
      request.mode === 'ordinary' || request.mode === 'professional'
        ? request.mode
        : (this.deps.registry.getMode() ?? 'ordinary')
    const skipSelfVerify = request.skipSelfVerify === true
    const selectedModel = parseModelSelection(request.model)
    const mentionedAppIds = Array.isArray(request.mentionedAppIds)
      ? Array.from(
          new Set(
            request.mentionedAppIds
              .filter((x): x is string => typeof x === 'string' && x.trim().length > 0)
              .map((x) => x.trim()),
          ),
        )
      : []

    this.deps.registry.ensureDataDirs()
    const presetId = resolveCreationPresetId(this.deps.ctx, mode)
    const hubCwd = this.deps.registry.appsDir

    const created = await controller.create({
      cwd: hubCwd,
      agentPreset: presetId,
    })
    const sessionId = created.sessionId ?? created.id
    if (!sessionId) {
      throw new RemoteError('app-center/internal', 'DSH failed to create a hub session.', {})
    }

    if (selectedModel && typeof controller.selectModel === 'function') {
      try {
        await controller.selectModel({
          sessionId,
          provider: selectedModel.provider,
          model: selectedModel.model,
          ...(selectedModel.reasoningEffort ? { reasoningEffort: selectedModel.reasoningEffort } : {}),
        })
      } catch {
        // Non-fatal
      }
    }

    // Build concise installed apps + callable capabilities brief for Hub Agent
    const installedBriefs: HubInstalledAppBrief[] = []
    for (const id of this.deps.registry.listAppIds()) {
      const manifest = this.deps.registry.readManifest(id)
      if (!manifest) continue
      const policy = this.deps.registry.resolveAppCapabilityPolicy(id, manifest)
      const callableActions = (manifest.provides?.actions ?? [])
        .filter((act) => {
          const flags = policy.actions[act.name]
          return flags?.allowOtherApps === true || flags?.allowDsh === true
        })
        .map((act) => ({
          name: act.name,
          title: act.title,
          description: act.description,
          mode: act.mode,
          readOnly: act.readOnly,
          inputSchema: act.inputSchema,
        }))
      installedBriefs.push({
        id: manifest.id,
        name: manifest.name,
        description: manifest.description,
        appDir: this.deps.registry.getAppDir(manifest.id),
        displayMode: resolveDisplayMode(manifest, false),
        callableActions,
      })
    }

    const cleanFirstLine = prompt.split(/\r?\n/)[0]?.trim() || 'APP 中心对话'
    const sessionTitle =
      cleanFirstLine.length > 36 ? `${cleanFirstLine.slice(0, 35)}…` : cleanFirstLine

    // Explicitly visible (`hidden: false`) so it stays synchronized with DSH left main sidebar
    this.deps.registry.tagSession(sessionId, APP_CENTER_HUB_APP_ID, 'build', presetId, {
      title: sessionTitle,
      initialPrompt: prompt,
      hidden: false,
    })
    if (typeof controller.rename === 'function') {
      void Promise.resolve(controller.rename({ sessionId, title: sessionTitle })).catch(() => {})
    }

    const initialText = buildHubInitialPrompt({
      prompt,
      mode,
      appsDir: this.deps.registry.appsDir,
      pluginRoot: this.deps.registry.pluginRoot,
      installedApps: installedBriefs,
      mentionedAppIds,
      skipSelfVerify,
    })

    const promptSignal = new AbortController().signal
    void Promise.resolve(
      controller.prompt(
        {
          sessionId,
          requestId: randomUUID(),
          content: [{ type: 'text', text: initialText }],
          mode: 'queue',
        },
        promptSignal,
      ),
    ).catch(() => {})

    emitCordisEvent(this.deps.ctx, 'app-center/build-activity', {
      sessionId,
      appId: APP_CENTER_HUB_APP_ID,
    })
    this.deps.events.push({
      type: 'build-activity',
      sessionId,
      appId: APP_CENTER_HUB_APP_ID,
      timestamp: Date.now(),
    })

    return {
      sessionId,
      presetId,
      cwd: hubCwd,
      title: sessionTitle,
      appId: APP_CENTER_HUB_APP_ID,
    }
  }

  @Remote
  async listHubSessions(signal?: AbortSignal): Promise<ListHubSessionsResult> {
    const effectiveSignal = signal ?? new AbortController().signal
    const hostSessions = await this.deps.registry.discoverAllHostSessions(
      this.deps.ctx,
      effectiveSignal,
    )
    const sessions = await this.deps.registry.listHubSessions(this.deps.ctx, hostSessions)
    return { sessions }
  }

  @Remote
  async updateHubSession(
    request: UpdateHubSessionRequest,
    _signal?: AbortSignal,
  ): Promise<UpdateHubSessionResult> {
    assertOwnerRemote(this.ctx, 'appCenterBuilds/updateHubSession')
    const sessionId = typeof request?.sessionId === 'string' ? request.sessionId.trim() : ''
    if (!sessionId) {
      throw new RemoteError('app-center/bad-request', 'sessionId is required.', { field: 'sessionId' })
    }
    const existingTag = this.deps.registry.getSessionTag(sessionId)
    if (!existingTag) {
      this.deps.registry.tagSession(sessionId, APP_CENTER_HUB_APP_ID, 'build', undefined, {
        ...(typeof request.title === 'string' ? { title: request.title } : {}),
        ...(typeof request.pinned === 'boolean' ? { pinned: request.pinned } : {}),
        hidden: false,
      })
    } else {
      this.deps.registry.updateSessionTag(sessionId, {
        ...(typeof request.title === 'string' ? { title: request.title } : {}),
        ...(typeof request.pinned === 'boolean' ? { pinned: request.pinned } : {}),
      })
    }

    if (typeof request.title === 'string' && request.title.trim()) {
      const controller = getHostService<DshSessionController>(this.deps.ctx, 'sessionController')
      if (typeof controller?.rename === 'function') {
        void Promise.resolve(
          controller.rename({ sessionId, title: request.title.trim() }),
        ).catch(() => {})
      }
    }

    const sessions = await this.deps.registry.listHubSessions(this.deps.ctx)
    const session = sessions.find((s) => s.id === sessionId) ?? null
    this.deps.events.push({ type: 'state-invalidated', reason: 'hub-session', timestamp: Date.now() })
    return { session }
  }

  @Remote
  async deleteHubSession(
    request: DeleteHubSessionRequest,
    _signal?: AbortSignal,
  ): Promise<DeleteHubSessionResult> {
    assertOwnerRemote(this.ctx, 'appCenterBuilds/deleteHubSession')
    const sessionId = typeof request?.sessionId === 'string' ? request.sessionId.trim() : ''
    if (!sessionId) {
      throw new RemoteError('app-center/bad-request', 'sessionId is required.', { field: 'sessionId' })
    }
    const deleted = this.deps.registry.dismissHubSession(sessionId)
    this.deps.events.push({ type: 'state-invalidated', reason: 'hub-session', timestamp: Date.now() })
    return { deleted }
  }

  @Remote
  async startIterate(
    request: StartIterateRequest,
    _signal?: AbortSignal,
  ): Promise<StartIterateResult> {
    assertOwnerRemote(this.ctx, 'appCenterBuilds/startIterate')
    const appId = typeof request?.appId === 'string' ? request.appId.trim() : ''
    const manifest = this.deps.registry.readManifest(appId)
    if (!manifest) {
      throw new RemoteError('app-center/not-found', `App not found: "${appId}"`, { appId })
    }
    const controller = getHostService<DshSessionController>(this.deps.ctx, 'sessionController')
    if (!controller) {
      throw new RemoteError('app-center/unavailable', 'DSH sessionController is unavailable.', {
        service: 'sessionController',
      })
    }
    const mode: UserMode = manifest.mode ?? this.deps.registry.getMode() ?? 'ordinary'
    const presetId = resolveCreationPresetId(this.deps.ctx, mode)
    const appDir = this.deps.registry.getAppDir(appId)
    const created = await controller.create({
      cwd: appDir,
      agentPreset: presetId,
    })
    const sessionId = created.sessionId ?? created.id
    if (!sessionId) {
      throw new RemoteError('app-center/internal', 'DSH failed to create an iteration session.', {})
    }
    const instruction =
      typeof request.instruction === 'string' ? request.instruction.trim() : undefined
    const skipSelfVerify = request.skipSelfVerify === true
    const selectedModel = parseModelSelection(request.model)
    if (selectedModel && typeof controller.selectModel === 'function') {
      try {
        await controller.selectModel({
          sessionId,
          provider: selectedModel.provider,
          model: selectedModel.model,
          ...(selectedModel.reasoningEffort ? { reasoningEffort: selectedModel.reasoningEffort } : {}),
        })
      } catch {
        // Non-fatal
      }
    }
    const iterTitle = instruction
      ? instruction.split(/\r?\n/)[0]!.slice(0, 36)
      : `迭代 ${manifest.name}`
    this.deps.registry.tagSession(sessionId, appId, 'build', presetId, {
      title: iterTitle,
      initialPrompt: instruction,
    })
    if (typeof controller.rename === 'function') {
      void Promise.resolve(controller.rename({ sessionId, title: iterTitle })).catch(() => {})
    }

    const savedScreenshot =
      typeof request.screenshotDataUrl === 'string' && request.screenshotDataUrl.trim()
        ? saveFeedbackScreenshotDataUrl(appDir, request.screenshotDataUrl)
        : null
    const sanitizedRegion = sanitizeIterateRegion(request.region)
    const sanitizedDomHint =
      typeof request.domHint === 'string' && request.domHint.trim()
        ? request.domHint.trim().slice(0, 180)
        : undefined
    const hasVisualFeedback = Boolean(
      savedScreenshot || sanitizedRegion || sanitizedDomHint || request.hasAnnotations === true,
    )

    const promptText = buildIterateInitialPrompt({
      manifest,
      appDir,
      pluginRoot: this.deps.registry.pluginRoot,
      instruction,
      skipSelfVerify,
      ...(hasVisualFeedback
        ? {
            feedback: {
              ...(savedScreenshot ? { annotationImagePath: savedScreenshot.path } : {}),
              ...(sanitizedRegion ? { region: sanitizedRegion } : {}),
              ...(sanitizedDomHint ? { domHint: sanitizedDomHint } : {}),
              hasAnnotations: request.hasAnnotations === true || Boolean(savedScreenshot),
            },
          }
        : {}),
    })

    const textOnlyContent: Array<{ type: string; text?: string; [key: string]: unknown }> = [
      { type: 'text', text: promptText },
    ]
    const content: Array<{ type: string; text?: string; [key: string]: unknown }> = [
      ...textOnlyContent,
    ]
    if (savedScreenshot) {
      content.push({
        type: 'image',
        mediaType: savedScreenshot.mediaType,
        data: savedScreenshot.buffer.toString('base64'),
        name:
          savedScreenshot.mediaType === 'image/jpeg'
            ? 'quick-edit-annotation.jpg'
            : 'quick-edit-annotation.png',
      })
    }

    const wantsBuildPanel = request.openBuildPanel === true
    if (wantsBuildPanel) {
      this.deps.bridge.claimPendingBuildPanelSession(sessionId, appId)
    }

    const promptSignal = new AbortController().signal
    let imageFallbackUsed = false
    if (content.length > 1 || wantsBuildPanel) {
      try {
        await controller.prompt(
          {
            sessionId,
            requestId: randomUUID(),
            content,
            mode: 'queue',
          },
          promptSignal,
        )
      } catch (primaryErr) {
        if (content.length > 1) {
          imageFallbackUsed = true
          try {
            await controller.prompt(
              {
                sessionId,
                requestId: randomUUID(),
                content: textOnlyContent,
                mode: 'queue',
              },
              promptSignal,
            )
          } catch (fallbackErr) {
            if (wantsBuildPanel) {
              this.deps.bridge.releasePendingBuildPanelSession(sessionId)
            }
            throw new RemoteError(
              'app-center/internal',
              fallbackErr instanceof Error ? fallbackErr.message : String(fallbackErr),
              {},
            )
          }
        } else {
          if (wantsBuildPanel) {
            this.deps.bridge.releasePendingBuildPanelSession(sessionId)
          }
          throw new RemoteError(
            'app-center/internal',
            primaryErr instanceof Error ? primaryErr.message : String(primaryErr),
            {},
          )
        }
      }
    } else {
      void Promise.resolve(
        controller.prompt(
          {
            sessionId,
            requestId: randomUUID(),
            content: textOnlyContent,
            mode: 'queue',
          },
          promptSignal,
        ),
      ).catch(() => {})
    }

    let buildPanelOpened: boolean | undefined
    if (wantsBuildPanel) {
      const openFn =
        this.deps.openBuildPanel ??
        ((id: string, sid: string, name?: string) => this.deps.bridge.openBuildPanel(id, sid, name))
      buildPanelOpened = Boolean(openFn(appId, sessionId, manifest.name))
      if (!buildPanelOpened) {
        this.deps.bridge.releasePendingBuildPanelSession(sessionId)
      }
    }

    emitCordisEvent(this.deps.ctx, 'app-center/build-activity', { sessionId, appId })
    this.deps.events.push({ type: 'build-activity', sessionId, appId, timestamp: Date.now() })

    return {
      sessionId,
      presetId,
      ...(buildPanelOpened !== undefined ? { buildPanelOpened } : {}),
      ...(imageFallbackUsed ? { imageFallbackUsed } : {}),
    }
  }

  @Remote
  async openBuildPanel(
    request: OpenBuildPanelRequest,
    _signal?: AbortSignal,
  ): Promise<OpenBuildPanelResult> {
    assertOwnerRemote(this.ctx, 'appCenterBuilds/openBuildPanel')
    const appId = typeof request?.appId === 'string' ? request.appId.trim() : ''
    const sessionId = typeof request?.sessionId === 'string' ? request.sessionId.trim() : ''
    if (!appId || !sessionId) {
      throw new RemoteError('app-center/bad-request', 'appId and sessionId are required.', {})
    }
    const manifest = this.deps.registry.readManifest(appId)
    if (!manifest) {
      throw new RemoteError('app-center/not-found', `App not found: "${appId}"`, { appId })
    }
    const openFn =
      this.deps.openBuildPanel ??
      ((id: string, sid: string, name?: string) => this.deps.bridge.openBuildPanel(id, sid, name))
    const opened = Boolean(openFn(appId, sessionId, manifest.name))
    return { opened }
  }

  @Remote
  async getCreationPromptStatus(
    request: GetCreationPromptStatusRequest,
    signal?: AbortSignal,
  ): Promise<CreationPromptStatus> {
    const effectiveSignal = signal ?? new AbortController().signal
    const sessionId = typeof request?.sessionId === 'string' ? request.sessionId.trim() : ''
    if (!sessionId) {
      throw new RemoteError('app-center/bad-request', 'sessionId is required.', { field: 'sessionId' })
    }
    const controller = getHostService<DshSessionController>(this.deps.ctx, 'sessionController')
    let running = false
    let lastError: string | undefined
    let lastAssistantText: string | undefined
    let messages: ExtractedSessionMessage[] = []
    let timeline: TimelineView | null = null
    let pendingInput: Array<'approval' | 'question' | 'other'> = []

    if (controller) {
      try {
        const st = await controller.state({ sessionId }, effectiveSignal)
        running = Boolean(st?.running ?? st?.busy ?? st?.active)
        if (typeof st?.lastError === 'string') lastError = st.lastError
        else if (typeof st?.error === 'string') lastError = st.error
        if (Array.isArray(st?.pendingInput)) {
          pendingInput = st.pendingInput.filter(
            (item): item is 'approval' | 'question' | 'other' =>
              item === 'approval' || item === 'question' || item === 'other',
          )
        }
      } catch {
        // Session may not be active yet
      }
      if (controller.projections) {
        try {
          const proj = await controller.projections({ sessionId }, effectiveSignal)
          timeline = extractTimelineProjection(proj)
        } catch {
          // Optional
        }
      }
      const extracted = await readSessionMessages(controller, sessionId, effectiveSignal, 60)
      messages = extracted.messages
      if (extracted.lastAssistantText) {
        lastAssistantText = extracted.lastAssistantText
      }
    }

    if (running && this.deps.liveActivity) {
      messages = appendLiveStreamDraft(messages, this.deps.liveActivity.getLiveStreamMessage(sessionId))
    }

    const activeSubagents = await this.deps.registry.countActiveSubagents(
      sessionId,
      this.deps.ctx,
      effectiveSignal,
    )
    const liveActivity: LiveBuildActivity = this.deps.liveActivity
      ? this.deps.liveActivity.snapshot(sessionId, { running, activeSubagents, pendingInput })
      : {
          phase: pendingInput.includes('approval')
            ? 'approval'
            : pendingInput.includes('question')
              ? 'question'
              : !running
                ? 'idle'
                : activeSubagents > 0
                  ? 'subagent'
                  : 'thinking',
          activeSubagents,
        }

    await reconcileDiskAppsAndNotify(this.deps)

    const tag = this.deps.registry.getSessionTag(sessionId)
    let bundleInstalled: boolean | undefined
    let appName: string | undefined
    if (tag?.appId === APP_CENTER_HUB_APP_ID) {
      appName = tag.title || 'APP 中心助手'
    } else if (tag?.appId) {
      const manifest = this.deps.registry.readManifest(tag.appId)
      if (manifest) {
        appName = manifest.name
        bundleInstalled = existsSync(
          getBundlePath(manifest.name, manifest.id, this.deps.registry.applicationsDir),
        )
      }
    }

    return {
      running,
      timeline,
      lastError,
      lastAssistantText,
      messages,
      appId: tag?.appId,
      appName,
      title: tag?.title,
      initialPrompt: tag?.initialPrompt,
      bundleInstalled,
      pendingInput,
      liveActivity,
    }
  }

  @Remote
  async readVisualFile(
    request: ReadVisualFileRequest,
    signal?: AbortSignal,
  ): Promise<ReadVisualFileResult> {
    assertOwnerRemote(this.ctx, 'appCenterBuilds/readVisualFile')
    const effectiveSignal = signal ?? new AbortController().signal
    const visualPath = typeof request?.visualPath === 'string' ? request.visualPath : ''
    let appId = typeof request?.appId === 'string' ? request.appId.trim() : undefined
    const sessionId = typeof request?.sessionId === 'string' ? request.sessionId.trim() : undefined

    let sessionCwd: string | undefined
    if (sessionId) {
      const tag = this.deps.registry.getSessionTag(sessionId)
      if (tag && !appId) appId = tag.appId
      const sessions = await this.deps.registry.discoverAllHostSessions(
        this.deps.ctx,
        effectiveSignal,
      )
      const found = sessions.find((s) => (s.id ?? s.sessionId) === sessionId)
      sessionCwd = found?.cwd ?? found?.header?.cwd
    }

    const appDir =
      appId === APP_CENTER_HUB_APP_ID
        ? this.deps.registry.appsDir
        : appId
          ? this.deps.registry.getAppDir(appId)
          : undefined
    return readVisualHtmlFile({
      visualPath,
      sessionCwd,
      appDir,
      dataDir: this.deps.registry.dataDir,
    })
  }

  @Remote
  async getModelCatalog(_signal?: AbortSignal): Promise<ModelCatalogPayload> {
    return await resolveHostModelCatalog(this.deps.ctx)
  }

  @Remote
  async selectSessionModel(
    request: SelectSessionModelRequest,
    _signal?: AbortSignal,
  ): Promise<SelectSessionModelResult> {
    assertOwnerRemote(this.ctx, 'appCenterBuilds/selectSessionModel')
    const sessionId = typeof request?.sessionId === 'string' ? request.sessionId.trim() : ''
    const selected = parseModelSelection(request)
    if (!sessionId || !selected) {
      throw new RemoteError(
        'app-center/bad-request',
        'sessionId, provider, and model are required.',
        {},
      )
    }
    const controller = getHostService<DshSessionController>(this.deps.ctx, 'sessionController')
    if (typeof controller?.selectModel !== 'function') {
      throw new RemoteError(
        'app-center/unavailable',
        'DSH sessionController.selectModel is unavailable.',
        { service: 'sessionController' },
      )
    }
    await controller.selectModel({
      sessionId,
      provider: selected.provider,
      model: selected.model,
      ...(selected.reasoningEffort ? { reasoningEffort: selected.reasoningEffort } : {}),
    })
    return { ok: true }
  }

  @Remote
  async listHiddenSessionIds(_signal?: AbortSignal): Promise<ListHiddenSessionIdsResult> {
    return { sessionIds: this.deps.registry.listHiddenSessionIds() }
  }
}

/* ---------------- Domain 3: AppCenterHelperService (`appCenterHelper/*`) ---------------- */

export class AppCenterHelperService extends TypertRemoteService {
  private readonly deps: AppCenterRuntimeDeps

  constructor(ctx: Context, deps: AppCenterRuntimeDeps) {
    super(ctx, 'appCenterHelper', { namespace: 'appCenterHelper' })
    this.deps = deps
  }

  @Remote
  async getHelperStatus(_signal?: AbortSignal): Promise<HelperStatusInfo> {
    if (!this.deps.helperManager) {
      throw new RemoteError('app-center/unavailable', 'HelperManager is not available.', {
        service: 'helperManager',
      })
    }
    return await this.deps.helperManager.getStatus()
  }

  @Remote
  async ensureHelperInstalled(
    request?: EnsureHelperInstalledRequest,
    _signal?: AbortSignal,
  ): Promise<HelperStatusInfo> {
    assertOwnerRemote(this.ctx, 'appCenterHelper/ensureHelperInstalled')
    if (!this.deps.helperManager) {
      throw new RemoteError('app-center/unavailable', 'HelperManager is not available.', {
        service: 'helperManager',
      })
    }
    const status = await this.deps.helperManager.getStatus({
      ensure: true,
      relaunch: request?.relaunch === true,
    })
    if (status.running) {
      await this.deps.helperManager.syncHotkeys(this.deps.registry.listHotkeys())
    }
    this.deps.events.push({ type: 'state-invalidated', reason: 'helper-installed', timestamp: Date.now() })
    return status
  }

  @Remote
  async listHotkeys(_signal?: AbortSignal): Promise<ListHotkeysResult> {
    const hotkeys = this.deps.registry.listHotkeys()
    const conflicts = this.deps.helperManager?.getLastHotkeyConflicts() ?? []
    return { hotkeys, conflicts }
  }

  @Remote
  async setHotkey(request: SetHotkeyRequest, _signal?: AbortSignal): Promise<SetHotkeyResult> {
    assertOwnerRemote(this.ctx, 'appCenterHelper/setHotkey')
    const rawBinding = request?.binding
    if (!rawBinding || typeof rawBinding !== 'object') {
      throw new RemoteError('app-center/bad-request', 'binding object is required.', {
        field: 'binding',
      })
    }
    const saved = this.deps.registry.setHotkey(rawBinding)
    const conflicts = await syncHotkeysToHelper(this.deps, saved.hotkeys, saved.conflicts)
    this.deps.events.push({
      type: 'hotkeys-changed',
      hotkeys: saved.hotkeys,
      conflicts,
      timestamp: Date.now(),
    })
    return {
      binding: saved.binding,
      hotkeys: saved.hotkeys,
      conflicts,
    }
  }

  @Remote
  async removeHotkey(
    request: RemoveHotkeyRequest,
    _signal?: AbortSignal,
  ): Promise<RemoveHotkeyResult> {
    assertOwnerRemote(this.ctx, 'appCenterHelper/removeHotkey')
    const id = typeof request?.id === 'string' ? request.id.trim() : ''
    if (!id) {
      throw new RemoteError('app-center/bad-request', 'id is required.', { field: 'id' })
    }
    const res = this.deps.registry.removeHotkey(id)
    const conflicts = await syncHotkeysToHelper(this.deps, res.hotkeys)
    this.deps.events.push({
      type: 'hotkeys-changed',
      hotkeys: res.hotkeys,
      conflicts,
      timestamp: Date.now(),
    })
    return {
      removed: res.removed,
      hotkeys: res.hotkeys,
      conflicts,
    }
  }

  @Remote
  async openAppFloating(
    request: OpenAppFloatingRequest,
    _signal?: AbortSignal,
  ): Promise<AppFloatingResult> {
    assertOwnerRemote(this.ctx, 'appCenterHelper/openAppFloating')
    const appId = typeof request?.appId === 'string' ? request.appId.trim() : ''
    if (!appId) {
      throw new RemoteError('app-center/bad-request', 'appId is required.', { field: 'appId' })
    }
    return await this.deps.bridge.openAppFloating(appId, {
      mode:
        request.mode === 'capsule' || request.mode === 'panel' || request.mode === 'spotlight'
          ? request.mode
          : undefined,
      width: typeof request.width === 'number' ? request.width : undefined,
      height: typeof request.height === 'number' ? request.height : undefined,
      x: typeof request.x === 'number' ? request.x : undefined,
      y: typeof request.y === 'number' ? request.y : undefined,
      entry: typeof request.entry === 'string' ? request.entry : undefined,
    })
  }

  @Remote
  async closeAppFloating(
    request: CloseAppFloatingRequest,
    _signal?: AbortSignal,
  ): Promise<AppFloatingResult> {
    assertOwnerRemote(this.ctx, 'appCenterHelper/closeAppFloating')
    const appId = typeof request?.appId === 'string' ? request.appId.trim() : ''
    if (!appId) {
      throw new RemoteError('app-center/bad-request', 'appId is required.', { field: 'appId' })
    }
    return await this.deps.bridge.closeAppFloating(appId)
  }

  @Remote
  async testHotkey(
    request: TestHotkeyRequest,
    signal?: AbortSignal,
  ): Promise<TestHotkeyResult> {
    assertOwnerRemote(this.ctx, 'appCenterHelper/testHotkey')
    const id = typeof request?.id === 'string' ? request.id.trim() : ''
    if (!id) {
      throw new RemoteError('app-center/bad-request', 'id is required.', { field: 'id' })
    }
    const hotkeys = this.deps.registry.listHotkeys()
    const binding = hotkeys.find((h) => h.id === id)
    if (!binding) {
      throw new RemoteError('app-center/not-found', `Hotkey binding not found: "${id}"`, {})
    }
    const res = await this.deps.bridge.executeHotkeyBinding({ ...binding, enabled: true }, signal)
    return {
      ok: res.ok,
      action: res.action,
      ...(res.runId ? { runId: res.runId } : {}),
      ...(res.skipped ? { skipped: true } : {}),
      ...(res.error ? { error: res.error } : {}),
    }
  }

  @Remote
  async openHelperPermission(
    request: OpenHelperPermissionRequest,
    _signal?: AbortSignal,
  ): Promise<OpenHelperPermissionResult> {
    assertOwnerRemote(this.ctx, 'appCenterHelper/openHelperPermission')
    const permission = request?.permission
    if (
      permission !== 'microphone' &&
      permission !== 'screen-recording' &&
      permission !== 'accessibility'
    ) {
      throw new RemoteError(
        'app-center/bad-request',
        'Invalid permission: expected "microphone", "screen-recording", or "accessibility".',
        { field: 'permission' },
      )
    }
    if (this.deps.helperManager) {
      try {
        return await this.deps.helperManager.openPermissionSettings(permission)
      } catch {
        // Fallback to direct macOS open when Helper is not running yet
      }
    }
    const paneUrl =
      permission === 'microphone'
        ? 'x-apple.systempreferences:com.apple.preference.security?Privacy_Microphone'
        : permission === 'screen-recording'
          ? 'x-apple.systempreferences:com.apple.preference.security?Privacy_ScreenCapture'
          : 'x-apple.systempreferences:com.apple.preference.security?Privacy_Accessibility'
    if (process.platform === 'darwin' && process.env.DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL !== '1') {
      await execFileAsync('/usr/bin/open', [paneUrl]).catch(() => {})
    }
    return { ok: true, permission }
  }

  @Remote
  async planHotkeyWorkflow(
    request: PlanHotkeyWorkflowRequest,
    signal?: AbortSignal,
  ): Promise<PlanHotkeyWorkflowResult> {
    assertOwnerRemote(this.ctx, 'appCenterHelper/planHotkeyWorkflow')
    const instruction = typeof request?.instruction === 'string' ? request.instruction.trim() : ''
    if (!instruction) {
      throw new RemoteError('app-center/bad-request', 'instruction is required.', {
        field: 'instruction',
      })
    }

    const rawAppId = typeof request?.appId === 'string' ? request.appId.trim() : ''
    const scope: HotkeyScope =
      request?.scope === 'system' || rawAppId === SYSTEM_HOTKEY_APP_ID || !rawAppId
        ? 'system'
        : 'app'
    const ownerAppId = scope === 'system' ? SYSTEM_HOTKEY_APP_ID : rawAppId

    const ownerManifest = scope === 'app' ? this.deps.registry.readManifest(ownerAppId) : null
    if (scope === 'app' && !ownerManifest) {
      throw new RemoteError('app-center/not-found', `App not found: "${ownerAppId}"`, {
        appId: ownerAppId,
      })
    }

    const validInputSet = new Set<string>(ALL_HOTKEY_INPUT_SOURCES)
    const inputsHint: HotkeyInputSource[] = Array.isArray(request?.inputsHint)
      ? [...new Set(request.inputsHint.filter((x): x is HotkeyInputSource => validInputSet.has(x)))]
      : []

    // Gather installed apps catalog & allowed capabilities
    const installedApps = this.deps.registry
      .listAppIds()
      .map((id) => this.deps.registry.readManifest(id))
      .filter((m): m is NonNullable<typeof m> => Boolean(m))
      .map((m) => ({
        appId: m.id,
        name: m.name,
        description: m.description,
        hasFloating: Boolean(m.runtime?.floating?.enabled),
      }))
    const installedAppMap = new Map(installedApps.map((a) => [a.appId, a]))

    const callableCaps: ExposedCapabilityInfo[] =
      scope === 'system'
        ? this.deps.capabilities
            .listExposedCapabilities()
            .filter((c) => c.exposure.allowOtherApps !== false)
        : this.deps.capabilities.listCapabilitiesForApp(ownerAppId)

    const allowedCapMap = new Map<string, ExposedCapabilityInfo>()
    for (const cap of callableCaps) {
      allowedCapMap.set(`${cap.appId}::${cap.action}`, cap)
    }

    const sanitizeInputs = (raw: unknown): HotkeyInputSource[] => {
      if (!Array.isArray(raw)) return [...inputsHint]
      const out: HotkeyInputSource[] = []
      const seen = new Set<string>()
      for (const item of raw) {
        if (typeof item !== 'string') continue
        const trimmed = item.trim()
        if (!validInputSet.has(trimmed) || seen.has(trimmed)) continue
        seen.add(trimmed)
        out.push(trimmed as HotkeyInputSource)
      }
      // Preserve explicit user inputsHint unless editing an existing binding with an override instruction
      if (!request?.existingBinding) {
        for (const hint of inputsHint) {
          if (!seen.has(hint)) {
            seen.add(hint)
            out.push(hint)
          }
        }
      }
      return out
    }

    const sanitizeSteps = (rawSteps: unknown): HotkeyWorkflowStep[] => {
      if (!Array.isArray(rawSteps)) return []
      const steps: HotkeyWorkflowStep[] = []
      for (const item of rawSteps) {
        if (!item || typeof item !== 'object' || Array.isArray(item)) continue
        const rec = item as Record<string, unknown>
        const rawKind = typeof rec.kind === 'string' ? rec.kind.trim() : ''
        const kind: HotkeyWorkflowStepKind =
          rawKind === 'ai-prompt' ||
          rawKind === 'delegate-dsh' ||
          rawKind === 'clipboard-write' ||
          rawKind === 'open-app' ||
          rawKind === 'toggle-floating' ||
          rawKind === 'app-capability'
            ? rawKind
            : 'app-capability'

        if (kind === 'app-capability') {
          const stepAppId = typeof rec.appId === 'string' ? rec.appId.trim() : ''
          const stepAction = typeof rec.action === 'string' ? rec.action.trim() : ''
          const allowed = allowedCapMap.get(`${stepAppId}::${stepAction}`)
          if (!allowed) continue
          const input =
            rec.input && typeof rec.input === 'object' && !Array.isArray(rec.input)
              ? (rec.input as Record<string, unknown>)
              : {}
          const label =
            typeof rec.label === 'string' && rec.label.trim()
              ? rec.label.trim().slice(0, 60)
              : allowed.title || `${allowed.appName} · ${allowed.action}`
          steps.push({
            kind: 'app-capability',
            appId: allowed.appId,
            action: allowed.action,
            input,
            label,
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
          const role = rec.role === 'auxiliary' ? 'auxiliary' : 'primary'
          const label =
            typeof rec.label === 'string' && rec.label.trim()
              ? rec.label.trim().slice(0, 60)
              : 'AI 处理'
          steps.push({
            kind: 'ai-prompt',
            prompt,
            ...(systemPrompt ? { systemPrompt } : {}),
            ...(typeof rec.includeImages === 'boolean' ? { includeImages: rec.includeImages } : { includeImages: true }),
            ...(typeof rec.showResult === 'boolean' ? { showResult: rec.showResult } : { showResult: true }),
            role,
            label,
          })
          continue
        }

        if (kind === 'delegate-dsh') {
          const prompt = typeof rec.prompt === 'string' ? rec.prompt.trim() : ''
          if (!prompt) continue
          const title =
            typeof rec.title === 'string' && rec.title.trim()
              ? rec.title.trim().slice(0, 60)
              : undefined
          const label =
            typeof rec.label === 'string' && rec.label.trim()
              ? rec.label.trim().slice(0, 60)
              : '交给 DSH 处理'
          steps.push({
            kind: 'delegate-dsh',
            prompt,
            ...(title ? { title } : {}),
            ...(typeof rec.includeImages === 'boolean' ? { includeImages: rec.includeImages } : { includeImages: true }),
            label,
          })
          continue
        }

        if (kind === 'clipboard-write') {
          const text = typeof rec.text === 'string' && rec.text.trim() ? rec.text : '{{prev.text}}'
          const label =
            typeof rec.label === 'string' && rec.label.trim()
              ? rec.label.trim().slice(0, 60)
              : '复制到剪贴板'
          steps.push({
            kind: 'clipboard-write',
            text,
            label,
          })
          continue
        }

        if (kind === 'open-app' || kind === 'toggle-floating') {
          const targetId = typeof rec.appId === 'string' ? rec.appId.trim() : ''
          const appInfo = installedAppMap.get(targetId)
          if (!appInfo) continue
          const label =
            typeof rec.label === 'string' && rec.label.trim()
              ? rec.label.trim().slice(0, 60)
              : kind === 'open-app'
                ? `打开 ${appInfo.name}`
                : `切换 ${appInfo.name} 悬浮窗`
          steps.push({
            kind,
            appId: appInfo.appId,
            label,
          })
        }
      }
      return steps.slice(0, 8)
    }

    const capCatalogForPrompt = callableCaps.map((c) => ({
      appId: c.appId,
      appName: c.appName,
      action: c.action,
      ...(c.title ? { title: c.title } : {}),
      description: c.description,
      mode: c.mode,
      inputSchema: c.inputSchema,
      ...(c.outputSchema ? { outputSchema: c.outputSchema } : {}),
    }))

    const systemPrompt = [
      'You design macOS global hotkey workflows for DeepSeek Harness (DSH) App Center.',
      'Return ONLY a valid JSON object with exact shape:',
      '{',
      '  "label": string,            // concise natural title <= 20 chars in the user language',
      '  "summary": string,          // clear 1-sentence summary in the user language',
      '  "action": "workflow" | "toggle-floating" | "focus-app",',
      '  "inputs": Array<"prompt" | "screenshot-screen" | "screenshot-region" | "clipboard" | "selection" | "voice">,',
      '  "steps": Array<Step>',
      '}',
      '',
      'Available Pre-Input Collectors (`inputs`, composable array):',
      '- "prompt": Open Spotlight floating input box (supports typing & voice)',
      '- "screenshot-screen": Capture full display containing mouse cursor',
      '- "screenshot-region": Interactive user region screenshot selection',
      '- "clipboard": Read current system clipboard (text / image / files)',
      '- "selection": Capture currently selected text across macOS',
      '- "voice": Open Spotlight floating input and start voice recording immediately',
      '',
      'Available Step Kinds (`steps`):',
      '1. {"kind":"ai-prompt","label":string,"prompt":string,"systemPrompt"?:string,"includeImages"?:boolean,"showResult"?:boolean,"role"?:"primary"|"auxiliary"}',
      '   Direct multimodal LLM call (fast, streams to floating Spotlight result card). Supports templates: {{input.text}}, {{input.selection}}, {{input.clipboard}}, {{input.files}}, {{prev.text}}, {{prev.<field>}}, {{steps[i].<field>}}.',
      '2. {"kind":"app-capability","label":string,"appId":string,"action":string,"input":object}',
      '   Use ONLY exact (appId, action) pairs from Available Capabilities below. Never invent app capabilities.',
      '3. {"kind":"delegate-dsh","label":string,"prompt":string,"title"?:string,"includeImages"?:boolean}',
      '   Creates a visible DSH main agent session (for deep research, coding, debugging, multi-step computer/repo tasks) and focuses DSH.',
      '4. {"kind":"clipboard-write","label":string,"text":string}',
      '   Writes text (e.g. "{{prev.text}}") to the macOS clipboard.',
      '5. {"kind":"open-app","label":string,"appId":string}',
      '   Opens/focuses an installed app from Installed Apps.',
      '6. {"kind":"toggle-floating","label":string,"appId":string}',
      '   Toggles an installed app’s floating capsule/panel.',
      '',
      'Rules:',
      '- Always honor inputsHint if provided, and automatically add any missing collectors needed by the request.',
      '- Prefer action="workflow" whenever inputs or steps are used.',
      '- Keep label <= 20 characters, crisp and natural (e.g. "划词翻译", "截屏问 AI", "交给 DSH 排查").',
      '- If existingBinding is provided, apply the user modification instruction cleanly on top of it.',
    ].join('\n')

    const userPromptParts = [
      scope === 'system'
        ? 'Scope: System Universal Hotkey (can orchestrate ALL installed apps, direct AI, clipboard, and DSH delegation)'
        : `Scope: App Hotkey for ${ownerManifest!.name} (${ownerManifest!.id})`,
      `User Request: ${instruction}`,
      ...(inputsHint.length > 0 ? [`User Pre-selected Input Sources (inputsHint): ${JSON.stringify(inputsHint)}`] : []),
      ...(request?.existingBinding
        ? ['', 'Existing Binding to Modify:', JSON.stringify(request.existingBinding, null, 2)]
        : []),
      '',
      'Installed Apps:',
      JSON.stringify(installedApps, null, 2),
      '',
      'Available Capabilities:',
      JSON.stringify(capCatalogForPrompt, null, 2),
    ]

    try {
      const llmRes = await this.deps.bridge.completeLlmDirect({
        role: 'auxiliary',
        json: true,
        system: systemPrompt,
        prompt: userPromptParts.join('\n'),
        signal,
      })
      const parsed =
        llmRes?.parsedJson && typeof llmRes.parsedJson === 'object' && !Array.isArray(llmRes.parsedJson)
          ? (llmRes.parsedJson as Record<string, unknown>)
          : null
      if (parsed) {
        const steps = sanitizeSteps(parsed.steps)
        const inputs = sanitizeInputs(parsed.inputs)
        const rawAction = parsed.action
        const action: GlobalHotkeyAction =
          steps.length > 0 || inputs.length > 0
            ? 'workflow'
            : rawAction === 'toggle-floating' || rawAction === 'focus-app' || rawAction === 'workflow'
              ? rawAction
              : 'workflow'
        if (steps.length > 0 || action === 'toggle-floating' || action === 'focus-app') {
          const label =
            typeof parsed.label === 'string' && parsed.label.trim()
              ? parsed.label.trim().slice(0, 20)
              : instruction.slice(0, 20)
          const summary =
            typeof parsed.summary === 'string' && parsed.summary.trim()
              ? parsed.summary.trim().slice(0, 240)
              : steps.map((s) => s.label || s.kind || `${s.appId}/${s.action}`).join(' → ') || label
          return { label, summary, action, inputs, steps, usedAi: true }
        }
      }
    } catch {
      // Fall through cleanly to smart deterministic fallback
    }

    // Smart deterministic fallback when LLM is unavailable or returns invalid output
    const lowerInstr = instruction.toLowerCase()
    const inferredInputs: HotkeyInputSource[] = [...inputsHint]
    const addInput = (src: HotkeyInputSource) => {
      if (!inferredInputs.includes(src)) inferredInputs.push(src)
    }

    if (/框选|选区|区域截屏|区域截图|region|area\s*shot/.test(lowerInstr)) {
      addInput('screenshot-region')
    } else if (/截屏|截图|当前屏幕|屏幕|screenshot|screen\s*capture/.test(lowerInstr)) {
      addInput('screenshot-screen')
    }
    if (/剪贴板|粘贴板|剪切板|clipboard/.test(lowerInstr)) {
      addInput('clipboard')
    }
    if (/划词|选中|选定|高亮文本|selection|selected/.test(lowerInstr)) {
      addInput('selection')
    }
    if (/语音|口述|说话|录音|voice|speak|dictat/.test(lowerInstr)) {
      addInput('voice')
    }
    if (/浮窗|输入|问\s*ai|提问|询问|对话|prompt|ask/.test(lowerInstr) && !inferredInputs.includes('voice')) {
      addInput('prompt')
    }

    const wantsDelegate = /交给\s*dsh|转入\s*dsh|深度研究|复现|排查|delegate|deep\s*research|debug\s*in\s*dsh/.test(
      lowerInstr,
    )
    const wantsCopyResult = /复制到剪贴板|写入剪贴板|自动复制|拷贝结果|copy\s*(to\s*)?clipboard/.test(
      lowerInstr,
    )
    const wantsAi =
      /翻译|总结|解释|润色|改写|提炼|分析|问答|问\s*ai|回答|translate|summarize|explain|polish|analy[sz]e|ask/.test(
        lowerInstr,
      )

    const rawTokens = lowerInstr
      .split(/[\s,，。；;、/|+→\-:：()（）]+/)
      .map((t) => t.trim())
      .filter((t) => t.length >= 2)

    const scoreCap = (cap: ExposedCapabilityInfo): number => {
      const hay = `${cap.appId} ${cap.appName} ${cap.action} ${cap.title ?? ''} ${cap.description}`.toLowerCase()
      let score = 0
      for (const tok of rawTokens) {
        if (hay.includes(tok)) score += 3
      }
      if (/搜索|查找|检索|search|find|query/.test(lowerInstr) && /search|find|query|搜索|检索/.test(hay)) {
        score += 5
      }
      if (/打开|跳转|查看|定位|open|show|view/.test(lowerInstr) && /open|show|view|打开|定位/.test(hay)) {
        score += 5
      }
      if (scope === 'app' && cap.appId === ownerAppId) score += 1
      return score
    }

    const rankedCaps = [...callableCaps]
      .map((cap) => ({ cap, score: scoreCap(cap) }))
      .sort((a, b) => b.score - a.score)
    const strongCapMatches = rankedCaps.filter((r) => r.score >= 5).map((r) => r.cap)

    const buildContextTemplate = (): string => {
      const chunks: string[] = []
      if (inferredInputs.includes('prompt') || inferredInputs.includes('voice')) {
        chunks.push('{{input.text}}')
      }
      if (inferredInputs.includes('selection')) {
        chunks.push('【选中文本】\n{{input.selection}}')
      }
      if (inferredInputs.includes('clipboard')) {
        chunks.push('【剪贴板】\n{{input.clipboard}}')
      }
      return chunks.join('\n\n')
    }

    const fallbackSteps: HotkeyWorkflowStep[] = []
    if (wantsDelegate) {
      const ctxPart = buildContextTemplate()
      fallbackSteps.push({
        kind: 'delegate-dsh',
        label: '交给 DSH 处理',
        title: instruction.slice(0, 20),
        prompt: ctxPart ? `${instruction}\n\n${ctxPart}` : instruction,
        includeImages: true,
      })
    } else if (strongCapMatches.length > 0 && !wantsAi) {
      const selected = strongCapMatches.slice(0, 2)
      if (selected.length === 2 && selected[0]!.mode === 'ui-rpc' && selected[1]!.mode === 'headless') {
        selected.reverse()
      }
      for (let index = 0; index < selected.length; index += 1) {
        const cap = selected[index]!
        const input: Record<string, unknown> = {}
        const props =
          cap.inputSchema && typeof cap.inputSchema.properties === 'object' && cap.inputSchema.properties
            ? (cap.inputSchema.properties as Record<string, unknown>)
            : {}
        if (index === 0 && 'query' in props) {
          input.query =
            inferredInputs.includes('prompt') || inferredInputs.includes('voice')
              ? '{{input.text}}'
              : inferredInputs.includes('selection')
                ? '{{input.selection}}'
                : inferredInputs.includes('clipboard')
                  ? '{{input.clipboard}}'
                  : instruction
        }
        if (index > 0 && 'path' in props) {
          input.path = '{{prev.notes[0].path}}'
        }
        fallbackSteps.push({
          kind: 'app-capability',
          appId: cap.appId,
          action: cap.action,
          input,
          label: cap.title || `${cap.appName} · ${cap.action}`,
        })
      }
    } else if (wantsAi || inferredInputs.length > 0 || callableCaps.length === 0) {
      const ctxPart = buildContextTemplate()
      fallbackSteps.push({
        kind: 'ai-prompt',
        label: 'AI 处理',
        prompt: ctxPart ? `${instruction}\n\n${ctxPart}` : instruction,
        includeImages: true,
        showResult: !wantsCopyResult || inferredInputs.includes('prompt') || inferredInputs.includes('voice'),
        role: 'primary',
      })
    } else {
      const firstCap = callableCaps[0]!
      const input: Record<string, unknown> = {}
      const props =
        firstCap.inputSchema &&
        typeof firstCap.inputSchema.properties === 'object' &&
        firstCap.inputSchema.properties
          ? (firstCap.inputSchema.properties as Record<string, unknown>)
          : {}
      if ('query' in props) input.query = instruction
      fallbackSteps.push({
        kind: 'app-capability',
        appId: firstCap.appId,
        action: firstCap.action,
        input,
        label: firstCap.title || `${firstCap.appName} · ${firstCap.action}`,
      })
    }

    if (wantsCopyResult && !fallbackSteps.some((s) => s.kind === 'clipboard-write')) {
      fallbackSteps.push({
        kind: 'clipboard-write',
        label: '复制到剪贴板',
        text: '{{prev.text}}',
      })
    }

    const conciseLabel =
      instruction.length > 20 ? `${instruction.slice(0, 19).trimEnd()}…` : instruction
    return {
      label: conciseLabel,
      summary: fallbackSteps.map((s) => s.label || s.kind || `${s.appId}/${s.action}`).join(' → '),
      action: 'workflow',
      inputs: inferredInputs,
      steps: fallbackSteps,
      usedAi: false,
    }
  }
}

/* ---------------- Domain 4: AppCenterSettingsService (`appCenterSettings/*`) ---------------- */

export class AppCenterSettingsService extends TypertRemoteService {
  private readonly deps: AppCenterRuntimeDeps

  constructor(ctx: Context, deps: AppCenterRuntimeDeps) {
    super(ctx, 'appCenterSettings', { namespace: 'appCenterSettings' })
    this.deps = deps
  }

  @Remote
  async getState(signal?: AbortSignal): Promise<AppCenterStatePayload> {
    const effectiveSignal = signal ?? new AbortController().signal
    await reconcileDiskAppsAndNotify(this.deps)
    const bridgeHttpUrl = this.deps.bridge.getStatus()?.httpUrl
    const hostSessions = await this.deps.registry.discoverAllHostSessions(
      this.deps.ctx,
      effectiveSignal,
    )
    const [apps, activeBuilds, hubSessions, voice, appModelsRes, helperStatus] = await Promise.all([
      this.deps.registry.listAppSummaries(this.deps.ctx, bridgeHttpUrl),
      this.deps.registry.listActiveBuilds(this.deps.ctx, hostSessions, this.deps.liveActivity),
      this.deps.registry.listHubSessions(this.deps.ctx, hostSessions),
      getVoiceStatus(this.deps.ctx),
      resolveAppModelsState(this.deps.ctx, this.deps.registry),
      this.deps.helperManager ? this.deps.helperManager.getStatus() : Promise.resolve(undefined),
    ])
    return {
      mode: this.deps.registry.getMode(),
      onboardingCompletedVersion: this.deps.registry.getOnboardingCompletedVersion(),
      currentOnboardingVersion: CURRENT_ONBOARDING_VERSION,
      pluginScopes: this.deps.registry.getPluginScopes(),
      appModels: appModelsRes.state,
      llmMaxConcurrency: this.deps.registry.getLlmMaxConcurrency(),
      llmQueue: this.deps.bridge.getLlmQueueStats(),
      builtinApps: listBuiltinApps(this.deps.registry),
      hotkeys: this.deps.registry.listHotkeys(),
      ...(helperStatus ? { helper: helperStatus } : {}),
      bridge: this.deps.bridge.getStatus(),
      apps,
      activeBuilds,
      hubSessions,
      pendingApprovals: this.deps.permissions.listPendingApprovals(),
      pendingNav: this.deps.registry.peekPendingNav(),
      speechAvailable: voice.sttAvailable,
      voice,
      paths: {
        appsDir: this.deps.registry.appsDir,
        applicationsDir: this.deps.registry.applicationsDir,
      },
      defaultCuaPolicy: this.deps.registry.getDefaultCuaPolicy(),
      exposedCapabilities: this.deps.capabilities.listExposedCapabilities(),
    }
  }

  @Remote
  async setMode(request: SetModeRequest, _signal?: AbortSignal): Promise<SetModeResult> {
    assertOwnerRemote(this.ctx, 'appCenterSettings/setMode')
    const mode = request?.mode
    if (mode !== 'ordinary' && mode !== 'professional') {
      throw new RemoteError(
        'app-center/bad-request',
        'Invalid mode: expected "ordinary" or "professional".',
        { field: 'mode' },
      )
    }
    const saved = this.deps.registry.setMode(mode)
    this.deps.events.push({ type: 'state-invalidated', reason: 'mode', timestamp: Date.now() })
    return { mode: saved }
  }

  @Remote
  async completeOnboarding(
    request: CompleteOnboardingRequest,
    _signal?: AbortSignal,
  ): Promise<CompleteOnboardingResult> {
    assertOwnerRemote(this.ctx, 'appCenterSettings/completeOnboarding')
    const mode = request?.mode
    if (mode !== 'ordinary' && mode !== 'professional') {
      throw new RemoteError(
        'app-center/bad-request',
        'Invalid mode: expected "ordinary" or "professional".',
        { field: 'mode' },
      )
    }
    const version =
      typeof request.version === 'number' && Number.isFinite(request.version) && request.version >= 1
        ? Math.floor(request.version)
        : CURRENT_ONBOARDING_VERSION
    const scopes = normalizePluginScopes(
      request.pluginScopes && typeof request.pluginScopes === 'object'
        ? request.pluginScopes
        : this.deps.registry.getPluginScopes(),
    )
    const saved = this.deps.registry.completeOnboarding({ version, mode, pluginScopes: scopes })
    this.deps.onPluginScopesChanged?.(saved.pluginScopes)
    emitCordisEvent(this.deps.ctx, 'app-center/plugin-scopes-changed', saved.pluginScopes)
    const now = Date.now()
    this.deps.events.push({
      type: 'plugin-scopes-changed',
      pluginScopes: saved.pluginScopes,
      timestamp: now,
    })
    this.deps.events.push({ type: 'state-invalidated', reason: 'onboarding', timestamp: now })
    return saved
  }

  @Remote
  async setPluginScopes(
    request: SetPluginScopesRequest,
    _signal?: AbortSignal,
  ): Promise<SetPluginScopesResult> {
    assertOwnerRemote(this.ctx, 'appCenterSettings/setPluginScopes')
    const patch =
      request?.pluginScopes && typeof request.pluginScopes === 'object'
        ? request.pluginScopes
        : {}
    const scopes = this.deps.registry.setPluginScopes(patch)
    this.deps.onPluginScopesChanged?.(scopes)
    emitCordisEvent(this.deps.ctx, 'app-center/plugin-scopes-changed', scopes)
    this.deps.events.push({
      type: 'plugin-scopes-changed',
      pluginScopes: scopes,
      timestamp: Date.now(),
    })
    return { pluginScopes: scopes }
  }

  @Remote
  async setAppModels(
    request: SetAppModelsRequest,
    _signal?: AbortSignal,
  ): Promise<SetAppModelsResult> {
    assertOwnerRemote(this.ctx, 'appCenterSettings/setAppModels')
    const patch: {
      primary?: ReturnType<typeof parseModelSelection> | null
      auxiliary?: ReturnType<typeof parseModelSelection> | null
    } = {}
    if (request && 'primary' in request) {
      patch.primary = request.primary === null ? null : (parseModelSelection(request.primary) ?? null)
    }
    if (request && 'auxiliary' in request) {
      patch.auxiliary =
        request.auxiliary === null ? null : (parseModelSelection(request.auxiliary) ?? null)
    }
    this.deps.registry.setAppModelsConfig(patch)
    const { state: appModels } = await resolveAppModelsState(this.deps.ctx, this.deps.registry)
    this.deps.events.push({ type: 'state-invalidated', reason: 'app-models', timestamp: Date.now() })
    return { appModels }
  }

  @Remote
  async setLlmMaxConcurrency(
    request: SetLlmMaxConcurrencyRequest,
    _signal?: AbortSignal,
  ): Promise<SetLlmMaxConcurrencyResult> {
    assertOwnerRemote(this.ctx, 'appCenterSettings/setLlmMaxConcurrency')
    const rawVal = Number(request?.maxConcurrency)
    if (!Number.isFinite(rawVal)) {
      throw new RemoteError('app-center/bad-request', 'maxConcurrency must be a finite number.', {
        field: 'maxConcurrency',
      })
    }
    const saved = this.deps.registry.setLlmMaxConcurrency(rawVal)
    const llmQueue = this.deps.bridge.setLlmMaxConcurrency(saved)
    this.deps.events.push({
      type: 'state-invalidated',
      reason: 'llm-concurrency',
      timestamp: Date.now(),
    })
    return { llmMaxConcurrency: saved, llmQueue }
  }

  @Remote
  async setDefaultCuaPolicy(
    request: SetDefaultCuaPolicyRequest,
    _signal?: AbortSignal,
  ): Promise<SetDefaultCuaPolicyResult> {
    assertOwnerRemote(this.ctx, 'appCenterSettings/setDefaultCuaPolicy')
    const policy = request?.policy
    if (policy !== 'ask' && policy !== 'deny') {
      throw new RemoteError(
        'app-center/bad-request',
        'Invalid policy: expected "ask" or "deny".',
        { field: 'policy' },
      )
    }
    const saved = this.deps.registry.setDefaultCuaPolicy(policy)
    this.deps.events.push({ type: 'state-invalidated', reason: 'cua-policy', timestamp: Date.now() })
    return { defaultCuaPolicy: saved }
  }

  @Remote
  async resolveApproval(
    request: ResolveApprovalRequest,
    _signal?: AbortSignal,
  ): Promise<ResolveApprovalResult> {
    assertOwnerRemote(this.ctx, 'appCenterSettings/resolveApproval')
    const approvalId = typeof request?.approvalId === 'string' ? request.approvalId.trim() : ''
    const decision = request?.decision as CapabilityApprovalDecision
    if (decision !== 'allow_once' && decision !== 'allow_always' && decision !== 'deny') {
      throw new RemoteError('app-center/bad-request', 'Invalid approval decision.', {
        field: 'decision',
      })
    }
    const resolved = this.deps.permissions.resolveApproval(approvalId, decision)
    if (!resolved) {
      throw new RemoteError(
        'app-center/not-found',
        `Approval "${approvalId}" not found or already expired.`,
        { approvalId },
      )
    }
    return { ok: true }
  }

  @Remote
  async syncVoiceRemote(_signal?: AbortSignal): Promise<SyncVoiceRemoteResult> {
    assertOwnerRemote(this.ctx, 'appCenterSettings/syncVoiceRemote')
    const result = await ensureRemoteVoiceCapabilities(this.deps.ctx)
    this.deps.events.push({ type: 'state-invalidated', reason: 'voice', timestamp: Date.now() })
    return { voice: result.voice }
  }

  @Remote
  async openPathInFinder(
    request: OpenPathInFinderRequest,
    _signal?: AbortSignal,
  ): Promise<OpenPathInFinderResult> {
    assertOwnerRemote(this.ctx, 'appCenterSettings/openPathInFinder')
    const target = request?.target
    let resolvedPath = ''
    let reveal = false

    if (target === 'appsDir') {
      this.deps.registry.ensureDataDirs()
      resolvedPath = this.deps.registry.appsDir
    } else if (target === 'applicationsDir') {
      mkdirSync(this.deps.registry.applicationsDir, { recursive: true })
      resolvedPath = this.deps.registry.applicationsDir
    } else if (target === 'appDir' || target === 'bundle') {
      const appId = typeof request.appId === 'string' ? request.appId.trim() : ''
      const manifest = this.deps.registry.readManifest(appId)
      if (!manifest) {
        throw new RemoteError('app-center/not-found', `App not found: "${appId}"`, { appId })
      }
      if (target === 'appDir') {
        resolvedPath = this.deps.registry.getAppDir(appId)
        if (!existsSync(resolvedPath)) {
          throw new RemoteError('app-center/not-found', `App directory not found: "${appId}"`, {
            appId,
          })
        }
      } else {
        resolvedPath = getBundlePath(manifest.name, manifest.id, this.deps.registry.applicationsDir)
        if (!existsSync(resolvedPath)) {
          throw new RemoteError(
            'app-center/not-found',
            `App bundle is not installed yet for "${manifest.name}".`,
            { appId },
          )
        }
        reveal = true
      }
    } else {
      throw new RemoteError(
        'app-center/bad-request',
        'Invalid target: expected "appsDir", "applicationsDir", "appDir", or "bundle".',
        { field: 'target' },
      )
    }

    if (this.deps.openInFinder) {
      await this.deps.openInFinder(resolvedPath, reveal)
    } else {
      const openArgs = reveal ? ['-R', resolvedPath] : [resolvedPath]
      await execFileAsync('/usr/bin/open', openArgs)
    }
    return { opened: true, path: resolvedPath }
  }

  @Remote
  async runDiagnostics(_signal?: AbortSignal): Promise<DiagnosticsReport> {
    return await runDiagnostics({
      ctx: this.deps.ctx,
      registry: this.deps.registry,
      bridge: this.deps.bridge,
      shellBinaryPath: this.deps.shellBinaryPath,
    })
  }

  @Remote
  async autoFixDiagnostics(
    request?: AutoFixDiagnosticsRequest,
    _signal?: AbortSignal,
  ): Promise<AutoFixDiagnosticsResult> {
    assertOwnerRemote(this.ctx, 'appCenterSettings/autoFixDiagnostics')
    const checkIds = Array.isArray(request?.checkIds)
      ? request.checkIds.filter((x): x is string => typeof x === 'string')
      : undefined
    return await autoFixDiagnostics(
      {
        ctx: this.deps.ctx,
        registry: this.deps.registry,
        bridge: this.deps.bridge,
        shellBinaryPath: this.deps.shellBinaryPath,
      },
      checkIds,
    )
  }

  @Remote
  async consumePendingNav(_signal?: AbortSignal): Promise<ConsumePendingNavResult> {
    assertOwnerRemote(this.ctx, 'appCenterSettings/consumePendingNav')
    const nav = this.deps.registry.consumePendingNav()
    return { nav }
  }

  @Remote({ mode: 'stream' })
  async *watchEvents(signal?: AbortSignal): RemoteStream<AppCenterStreamEvent> {
    const fiberSignal = (this.ctx as unknown as { fiber?: { signal?: AbortSignal } }).fiber?.signal
    const combinedSignal =
      signal && fiberSignal
        ? AbortSignal.any([signal, fiberSignal])
        : (signal ?? fiberSignal)
    yield* this.deps.events.subscribe(combinedSignal)
  }
}

/* ---------------- Aggregate Facade Service (`ctx.appCenter`) ---------------- */

export class AppCenterService extends Service {
  readonly apps: AppCenterAppsService
  readonly builds: AppCenterBuildsService
  readonly helper: AppCenterHelperService
  readonly settings: AppCenterSettingsService
  readonly capabilitiesService: AppCenterCapabilitiesService
  readonly capabilities: AppCapabilitiesManager
  readonly events: AppCenterEventHub
  private readonly deps: AppCenterRuntimeDeps

  constructor(
    ctx: Context,
    deps: AppCenterRuntimeDeps,
    domains: {
      apps: AppCenterAppsService
      builds: AppCenterBuildsService
      helper: AppCenterHelperService
      settings: AppCenterSettingsService
      capabilitiesService: AppCenterCapabilitiesService
    },
  ) {
    super(ctx, 'appCenter')
    this.deps = deps
    this.apps = domains.apps
    this.builds = domains.builds
    this.helper = domains.helper
    this.settings = domains.settings
    this.capabilitiesService = domains.capabilitiesService
    this.capabilities = deps.capabilities
    this.events = deps.events
  }

  completeLlm(options: DirectLlmRequestOptions): Promise<DirectLlmCompleteResult> {
    return this.deps.bridge.completeLlmDirect(options)
  }

  streamLlm(
    options: DirectLlmRequestOptions,
    onChunk?: (chunk: Record<string, unknown>) => void,
  ): Promise<DirectLlmCompleteResult> {
    return this.deps.bridge.streamLlmDirect(options, onChunk)
  }

  registerInstallSourceProvider(provider: InstallSourceProvider): () => void {
    this.deps.installSourceProviders.push(provider)
    return () => {
      const idx = this.deps.installSourceProviders.indexOf(provider)
      if (idx >= 0) this.deps.installSourceProviders.splice(idx, 1)
    }
  }

  registerLifecycleHook(hook: AppLifecycleHook): () => void {
    this.deps.lifecycleHooks.push(hook)
    return () => {
      const idx = this.deps.lifecycleHooks.indexOf(hook)
      if (idx >= 0) this.deps.lifecycleHooks.splice(idx, 1)
    }
  }

  registerScreenshotAction(spec: HostScreenshotActionSpec): () => void {
    return this.deps.bridge.registerHostScreenshotAction(spec)
  }

  async registerAppPlugin(spec: AppPluginRegistrationSpec): Promise<SyncPluginPackageResult> {
    const result = syncPluginPackage(this.deps.registry, {
      packageName: spec.packageName,
      appId: spec.appId,
      upstreamDir: spec.upstreamDir,
      version: spec.version,
      name: spec.name,
      shellBinaryPath: this.deps.shellBinaryPath,
      skipCodesign: this.deps.skipCodesign,
      emitAppsChanged: (appId, reason) => {
        emitCordisEvent(this.deps.ctx, 'app-center/apps-changed', { appId, reason })
        this.deps.events.push({
          type: 'apps-changed',
          appId,
          reason,
          timestamp: Date.now(),
        })
      },
    })
    await this.deps.capabilities.syncApp(spec.appId)
    const hotkeys = this.deps.registry.listHotkeys()
    const conflicts = await syncHotkeysToHelper(this.deps, hotkeys)
    this.deps.events.push({
      type: 'hotkeys-changed',
      hotkeys,
      conflicts,
      timestamp: Date.now(),
    })
    return result
  }
}
