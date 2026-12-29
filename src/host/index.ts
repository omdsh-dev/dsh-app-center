/**
 * dsh-app-center Host Entrypoint (Cordis plugin).
 *
 * macOS-only DSH Desktop plugin:
 * - Mounts 4 domain TypertRemoteService Cordis services (`appCenterApps`, `appCenterBuilds`,
 *   `appCenterHelper`, `appCenterSettings`) + aggregate facade `ctx.appCenter`
 * - Registers strict Typert metadata & schemas (`TYPERT`) into `ctx.typert`
 * - Dynamically registers per-APP exposed capabilities (`app.<appId>/*`) in child Cordis fibers
 * - Starts the local loopback Capability Bridge (`~/.dsh/app-center/runtime.json`)
 * - Cleans up bridge server, capability fibers, event hub, and runtime.json on dispose
 */
import { spawn } from 'node:child_process'
import { existsSync, realpathSync } from 'node:fs'
import { join, resolve, sep } from 'node:path'
import { Context } from '@deepseek-ai/cordis'
import type { TypertContribution } from '@deepseek-ai/dsh-typert-registry'
import {
  PRESET_ORDINARY_ID,
  PRESET_PROFESSIONAL_ID,
  type CapabilityApprovalDecision,
  type PluginScopes,
} from '../shared/types.ts'
import { TYPERT, TYPERT_REMOTE } from '../shared/typert.ts'
import {
  AppCapabilitiesManager,
  DELEGATE_TO_DSH_TOOL_NAME,
  toDshToolJsonSchema,
} from './app-capabilities.ts'
import { CapabilityBridge } from './bridge.ts'
import { autoFixDiagnostics, runDiagnostics } from './diagnostics.ts'
import { HelperManager } from './helper-manager.ts'
import { AppInstaller } from './installer.ts'
import { LiveActivityTracker } from './live-activity.ts'
import {
  getBundlePath,
  launchBundle,
  packageApp,
  quitRunningApp,
  reloadRunningAppUi,
  runAppBuildIfPresent,
  syncSdkFiles,
  type PackageAppResult,
} from './packager.ts'
import { PermissionManager, type ExternalApprovalPrompter } from './permissions.ts'
import { AppRegistry } from './registry.ts'
import {
  AppCenterAppsService,
  AppCenterBuildsService,
  AppCenterCapabilitiesService,
  AppCenterEventHub,
  AppCenterHelperService,
  AppCenterService,
  AppCenterSettingsService,
  type AppCenterRuntimeDeps,
  type AppLifecycleHook,
  type InstallSourceProvider,
} from './services.ts'
import { getHostService, type DshHostContext } from './types-dsh.ts'
import { bindRemoteVoiceSetup } from './voice-setup.ts'

interface BetterAskUserService {
  requireVisualForPreset?(
    presetId: string,
    options?: { required?: boolean; descriptionHint?: string },
  ): (() => void) | void
  setSessionScopeFilter?(filter: ((agent: unknown) => boolean) | null): void
}

interface BetterPtcService {
  setScopeFilter?(
    predicate:
      | ((context: {
          toolName?: string
          sessionId?: string
          spec?: {
            cwd?: string
            sessionId?: string
            sandboxPolicy?: { sessionId?: string; workspaceRoot?: string }
            stateOwner?: { sessionId?: string; session?: { id?: string } }
          }
        }) => boolean)
      | null,
  ): void
}

interface TypertRegistryLike {
  register(contribution: TypertContribution): () => Promise<void> | void
  getPackage?(packageName: string, face?: 'host' | 'client'): unknown
}

function isManagedByTypertLoader(ctx: Context): boolean {
  const loader = (ctx as unknown as { get?: (key: string) => unknown }).get?.('loader') as
    | {
        entries?: () => Iterable<{ options?: { name?: string }; disabled?: boolean }>
      }
    | undefined
  if (loader && typeof loader.entries === 'function') {
    for (const entry of loader.entries()) {
      if (entry?.options?.name === '@deepseek-ai/dsh-typert-loader' && !entry.disabled) {
        return true
      }
    }
  }
  const root = (ctx as unknown as Record<symbol, unknown>)[Context.root] as
    | { registry?: Map<unknown, unknown> }
    | undefined
  if (root?.registry && typeof root.registry.values === 'function') {
    for (const runtime of root.registry.values()) {
      const rec = runtime as { name?: string; plugin?: { name?: string } } | undefined
      const pluginName = rec?.name ?? rec?.plugin?.name
      if (pluginName === '@deepseek-ai/dsh-typert-loader' || pluginName === 'typert-loader') {
        return true
      }
    }
  }
  return false
}

function normalizeForPrefixCheck(p: string): string {
  const abs = resolve(p)
  try {
    return existsSync(abs) ? realpathSync(abs) : abs
  } catch {
    return abs
  }
}

export function isAppCenterAgent(registry: AppRegistry, agent: unknown): boolean {
  if (!agent || typeof agent !== 'object') return false
  const rec = agent as Record<string, unknown>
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

  const sessionIdCandidates = [rec.id, rec.sessionId, sessionObj?.id]
  for (const sid of sessionIdCandidates) {
    if (typeof sid === 'string' && sid) {
      const tag = registry.getSessionTag(sid)
      if (tag) return tag.delegated !== true
    }
  }

  const appsDirReal = normalizeForPrefixCheck(registry.appsDir)
  const cwdCandidates = [rec.cwd, sessionObj?.cwd, headerObj?.cwd]
  for (const cwd of cwdCandidates) {
    if (typeof cwd === 'string' && cwd.trim()) {
      const realCwd = normalizeForPrefixCheck(cwd)
      if (realCwd === appsDirReal || realCwd.startsWith(appsDirReal + sep)) {
        return true
      }
    }
  }

  return false
}

export function isAppCenterPtcContext(
  registry: AppRegistry,
  ptcCtx: {
    sessionId?: string
    spec?: {
      cwd?: string
      sessionId?: string
      sandboxPolicy?: { sessionId?: string; workspaceRoot?: string }
      stateOwner?: { sessionId?: string; session?: { id?: string } }
    }
  },
): boolean {
  if (!ptcCtx || typeof ptcCtx !== 'object') return false
  const sids = [
    ptcCtx.sessionId,
    ptcCtx.spec?.sessionId,
    ptcCtx.spec?.sandboxPolicy?.sessionId,
    ptcCtx.spec?.stateOwner?.sessionId,
    ptcCtx.spec?.stateOwner?.session?.id,
  ]
  for (const sid of sids) {
    if (typeof sid === 'string' && sid) {
      const tag = registry.getSessionTag(sid)
      if (tag) return tag.delegated !== true
    }
  }

  const appsDirReal = normalizeForPrefixCheck(registry.appsDir)
  const paths = [ptcCtx.spec?.cwd, ptcCtx.spec?.sandboxPolicy?.workspaceRoot]
  for (const p of paths) {
    if (typeof p === 'string' && p.trim()) {
      const realP = normalizeForPrefixCheck(p)
      if (realP === appsDirReal || realP.startsWith(appsDirReal + sep)) {
        return true
      }
    }
  }

  return false
}

export const name = 'dsh-app-center'

function createNativeApprovalPrompter(pluginRoot: string): ExternalApprovalPrompter {
  const shellBin = join(pluginRoot, 'native', 'bin', 'dsh-app-shell')
  return (request, onDecision) => {
    if (
      process.platform !== 'darwin' ||
      process.env.DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL === '1' ||
      !existsSync(shellBin)
    ) {
      return undefined
    }
    const payload = {
      approvalId: request.approvalId,
      appId: request.appId,
      appName: request.appName,
      capability: request.capability,
      action: request.action,
      summary: request.summary,
      timeoutMs: Math.max(5_000, request.expiresAt - Date.now()),
    }
    const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64')
    const child = spawn(shellBin, ['--approval-dialog', '--approval-payload', encoded], {
      stdio: ['ignore', 'pipe', 'ignore'],
    })
    let out = ''
    child.stdout?.on('data', (chunk: Buffer | string) => {
      out += typeof chunk === 'string' ? chunk : chunk.toString('utf8')
    })
    child.once('exit', () => {
      try {
        const parsed = JSON.parse(out.trim()) as { decision?: string }
        if (
          parsed.decision === 'allow_once' ||
          parsed.decision === 'allow_always' ||
          parsed.decision === 'deny'
        ) {
          onDecision(parsed.decision as CapabilityApprovalDecision)
        }
      } catch {
        // Closed externally or timed out; App Center UI / timeout handles fallback
      }
    })
    return () => {
      try {
        if (!child.killed) child.kill('SIGTERM')
      } catch {
        // ignore
      }
    }
  }
}

function createLifecycleAbortController(ctx: Context): {
  controller: AbortController
  detach: () => void
} {
  const controller = new AbortController()
  const fiberSignal = (ctx as unknown as { fiber?: { signal?: AbortSignal } }).fiber?.signal
  if (fiberSignal?.aborted) {
    controller.abort(fiberSignal.reason)
    return { controller, detach: () => {} }
  }
  const onAbort = () => {
    if (!controller.signal.aborted) {
      controller.abort(fiberSignal?.reason)
    }
  }
  fiberSignal?.addEventListener('abort', onAbort, { once: true })
  return {
    controller,
    detach: () => {
      fiberSignal?.removeEventListener('abort', onAbort)
    },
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

export interface CreateAppCenterServicesOptions {
  registry?: AppRegistry
  installer?: AppInstaller
  helperManager?: HelperManager
  permissions?: PermissionManager
  bridge?: CapabilityBridge
  liveActivity?: LiveActivityTracker
  shellBinaryPath?: string
  skipCodesign?: boolean
  wakeTimeoutMs?: number
  onPluginScopesChanged?: (scopes: PluginScopes) => void
  openInFinder?: (targetPath: string, reveal: boolean) => Promise<void>
  pickLocalInstallPath?: (kind: 'directory' | 'archive' | 'file') => Promise<string | null>
  quitRunningApp?: (appId: string, bundlePath: string) => unknown
  launchBundle?: (bundlePath: string) => { bundlePath: string; launched: boolean }
  openBuildPanel?: (appId: string, sessionId: string, appName?: string) => boolean
}

/**
 * Mounts the 4 domain `TypertRemoteService`s, aggregate `ctx.appCenter`,
 * `AppCapabilitiesManager`, and `TYPERT` registration onto a Cordis `Context`.
 * Also exported for direct Host integration tests.
 */
export function mountAppCenterServices(
  ctx: Context,
  options: CreateAppCenterServicesOptions = {},
): {
  registry: AppRegistry
  installer: AppInstaller
  helperManager: HelperManager
  permissions: PermissionManager
  bridge: CapabilityBridge
  capabilities: AppCapabilitiesManager
  events: AppCenterEventHub
  liveActivity: LiveActivityTracker
  apps: AppCenterAppsService
  builds: AppCenterBuildsService
  helper: AppCenterHelperService
  settings: AppCenterSettingsService
  capabilitiesService: AppCenterCapabilitiesService
  appCenter: AppCenterService
  dispose: () => Promise<void>
} {
  const hostCtx = ctx as unknown as DshHostContext
  const registry = options.registry ?? new AppRegistry()
  const installer = options.installer ?? new AppInstaller(registry)
  const helperManager =
    options.helperManager ??
    new HelperManager({
      dataDir: registry.dataDir,
      pluginRoot: registry.pluginRoot,
    })
  const liveActivity = options.liveActivity ?? new LiveActivityTracker()
  const disposeActivity = liveActivity.attach(hostCtx)
  const events = new AppCenterEventHub()
  const permissions =
    options.permissions ??
    new PermissionManager(registry, {
      externalPrompter: createNativeApprovalPrompter(registry.pluginRoot),
    })

  const bridge =
    options.bridge ??
    new CapabilityBridge(hostCtx, registry, permissions, {
      liveActivity,
      helperManager,
      onPendingNav: (nav) => {
        emitCordisEvent(hostCtx, 'app-center/pending-nav', nav)
        events.push({ type: 'pending-nav', nav, timestamp: Date.now() })
      },
      onHotkeyTriggered: (payload) => {
        emitCordisEvent(hostCtx, 'app-center/hotkey-triggered', payload)
      },
      onHiddenSessionsChanged: (sessionIds) => {
        emitCordisEvent(hostCtx, 'app-center/hidden-sessions-changed', sessionIds)
        events.push({ type: 'hidden-sessions-changed', sessionIds, timestamp: Date.now() })
      },
      onOpenSession: (payload) => {
        emitCordisEvent(hostCtx, 'app-center/open-session', payload)
        events.push({
          type: 'open-session',
          sessionId: payload.sessionId,
          ...(payload.appId ? { appId: payload.appId } : {}),
          ...(payload.title ? { title: payload.title } : {}),
          ...(payload.cwd ? { cwd: payload.cwd } : {}),
          timestamp: Date.now(),
        })
      },
      onDelegatedSessionCreated: (session) => {
        emitCordisEvent(hostCtx, 'app-center/delegated-session-created', session)
        events.push({
          type: 'delegated-session-created',
          session,
          timestamp: Date.now(),
        })
      },
    })

  const capabilities = new AppCapabilitiesManager({
    ctx: hostCtx,
    registry,
    bridge,
    delegateSessionForApp: (appId, opts) => bridge.delegateSessionForApp(appId, opts),
    hasActiveEventSubscribers: () => events.hasSubscribers(),
    emitNavigateApp: (appId, reason) => {
      emitCordisEvent(hostCtx, 'app-center/navigate-app', { appId, reason })
      events.push({ type: 'navigate-app', appId, reason, timestamp: Date.now() })
    },
    onCapabilitiesChanged: (appId, caps) => {
      emitCordisEvent(hostCtx, 'app-center/capabilities-changed', { appId, capabilities: caps })
      events.push({
        type: 'capabilities-changed',
        ...(appId ? { appId } : {}),
        capabilities: caps,
        timestamp: Date.now(),
      })
    },
    launchBundle: options.launchBundle,
    shellBinaryPath: options.shellBinaryPath,
    skipCodesign: options.skipCodesign,
    wakeTimeoutMs: options.wakeTimeoutMs,
  })
  bridge.setCapabilitiesProvider(capabilities)

  const unsubApprovalChange = permissions.onChange((pendingApprovals) => {
    events.push({ type: 'approvals-changed', pendingApprovals, timestamp: Date.now() })
  })
  const unsubApprovalReq = permissions.onApprovalRequested((req) => {
    emitCordisEvent(hostCtx, 'app-center/approval-requested', req)
  })

  const deps: AppCenterRuntimeDeps = {
    ctx: hostCtx,
    registry,
    permissions,
    bridge,
    capabilities,
    events,
    helperManager,
    installer,
    liveActivity,
    shellBinaryPath: options.shellBinaryPath,
    skipCodesign: options.skipCodesign,
    onPluginScopesChanged: options.onPluginScopesChanged,
    openInFinder: options.openInFinder,
    pickLocalInstallPath: options.pickLocalInstallPath,
    quitRunningApp: options.quitRunningApp,
    launchBundle: options.launchBundle,
    openBuildPanel: options.openBuildPanel,
    installSourceProviders: [],
    lifecycleHooks: [],
  }

  const apps = new AppCenterAppsService(ctx, deps)
  const builds = new AppCenterBuildsService(ctx, deps)
  const helper = new AppCenterHelperService(ctx, deps)
  const settings = new AppCenterSettingsService(ctx, deps)
  const capabilitiesService = new AppCenterCapabilitiesService(ctx, deps)
  const appCenter = new AppCenterService(ctx, deps, {
    apps,
    builds,
    helper,
    settings,
    capabilitiesService,
  })

  // Register strict Typert metadata & invocation descriptors when `ctx.typert` is available
  // AND `@deepseek-ai/dsh-typert-loader` is NOT managing `./typert` automatic registration
  // (avoids duplicate `dsh-app-center#host` registration crash during real DSH Desktop boot).
  ctx.inject(['typert'], (typertCtx: Context) => {
    const typert = typertCtx.get('typert') as TypertRegistryLike | undefined
    if (!typert || typeof typert.register !== 'function') return
    if (isManagedByTypertLoader(typertCtx)) return
    if (typeof typert.getPackage === 'function' && typert.getPackage(TYPERT.package, 'host')) {
      return
    }
    typert.register(TYPERT)
  })

  // NOTE: Do NOT wrap startup/bootstrap work in `ctx.fiber.task()`.
  // Cordis 4.3 `_unload()` awaits every `fiber.task` BEFORE running `ctx.effect` disposers
  // (`runtime.dispose()`), so wrapping startup I/O in `fiber.task` while tearing down resources
  // in the disposer creates a self-deadlock that leaves the fiber stuck in `UNLOADING`.
  // Instead, bind startup to an AbortController linked to `ctx.fiber.signal` and abort it
  // immediately in `dispose()`.
  const startupLifecycle = createLifecycleAbortController(ctx)

  void (async () => {
    if (startupLifecycle.controller.signal.aborted) return
    await capabilities.syncAll()
  })().catch((err) => {
    if (!startupLifecycle.controller.signal.aborted) {
      console.error('[dsh-app-center] failed to sync per-app capabilities:', err)
    }
  })

  let disposePromise: Promise<void> | null = null
  const dispose = () => {
    if (disposePromise) return disposePromise
    disposePromise = (async () => {
      startupLifecycle.detach()
      if (!startupLifecycle.controller.signal.aborted) {
        startupLifecycle.controller.abort()
      }
      unsubApprovalChange()
      unsubApprovalReq()
      events.dispose()
      disposeActivity()
      installer.dispose()
      helperManager.dispose()
      permissions.dispose()
      await capabilities.dispose()
      await bridge.stop()
    })()
    return disposePromise
  }

  return {
    registry,
    installer,
    helperManager,
    permissions,
    bridge,
    capabilities,
    events,
    liveActivity,
    apps,
    builds,
    helper,
    settings,
    capabilitiesService,
    appCenter,
    dispose,
  }
}

export function apply(ctx: Context): void {
  // Platform gate: App Center is macOS-only
  if (process.platform !== 'darwin') {
    return
  }

  const hostCtx = ctx as unknown as DshHostContext
  let activeBetterAskSvc: BetterAskUserService | null = null
  let activeBetterPtcSvc: BetterPtcService | null = null

  const applyBetterAskScope = (
    registry: AppRegistry,
    svc: BetterAskUserService | null,
    scopes: PluginScopes,
  ) => {
    if (!svc?.setSessionScopeFilter) return
    if (scopes.betterAsk === 'all') {
      svc.setSessionScopeFilter(null)
    } else {
      svc.setSessionScopeFilter((agent) => isAppCenterAgent(registry, agent))
    }
  }

  const applyBetterPtcScope = (
    registry: AppRegistry,
    svc: BetterPtcService | null,
    scopes: PluginScopes,
  ) => {
    if (!svc?.setScopeFilter) return
    if (scopes.betterPtc === 'all') {
      svc.setScopeFilter(null)
    } else {
      svc.setScopeFilter((ptcCtx) => isAppCenterPtcContext(registry, ptcCtx))
    }
  }

  const runtime = mountAppCenterServices(ctx, {
    onPluginScopesChanged: (scopes) => {
      applyBetterAskScope(runtime.registry, activeBetterAskSvc, scopes)
      applyBetterPtcScope(runtime.registry, activeBetterPtcSvc, scopes)
    },
  })

  // Register forced visual HTML Q&A mode + dynamic session scope filter on dsh-better-ask-user
  const visualHookDisposers: Array<() => void> = []
  const bindVisualPresetsAndScope = (targetCtx: DshHostContext) => {
    const askSvc = getHostService<BetterAskUserService>(targetCtx, 'betterAskUser')
    if (!askSvc) return
    activeBetterAskSvc = askSvc
    applyBetterAskScope(runtime.registry, askSvc, runtime.registry.getPluginScopes())

    if (askSvc.requireVisualForPreset) {
      const d1 = askSvc.requireVisualForPreset(PRESET_ORDINARY_ID, {
        required: true,
        descriptionHint:
          'App Center ordinary creation mode: save lightweight interactive HTML prototype files under prototypes/*.html and attach visualPath on questions or options.',
      })
      const d2 = askSvc.requireVisualForPreset(PRESET_PROFESSIONAL_ID, {
        required: true,
        descriptionHint:
          'App Center professional creation mode: save lightweight HTML prototype files under prototypes/*.html and attach visualPath when confirming UI/layout options.',
      })
      if (typeof d1 === 'function') visualHookDisposers.push(d1)
      if (typeof d2 === 'function') visualHookDisposers.push(d2)
    }
  }

  const bindBetterPtcScope = (targetCtx: DshHostContext) => {
    const ptcSvc = getHostService<BetterPtcService>(targetCtx, 'betterPtc')
    if (!ptcSvc) return
    activeBetterPtcSvc = ptcSvc
    applyBetterPtcScope(runtime.registry, ptcSvc, runtime.registry.getPluginScopes())
  }

  ctx.inject(['betterAskUser' as never], (askCtx) => {
    bindVisualPresetsAndScope(askCtx as unknown as DshHostContext)
    askCtx.effect(() => () => {
      if (activeBetterAskSvc) {
        try {
          activeBetterAskSvc.setSessionScopeFilter?.(null)
        } catch {
          // ignore
        }
        activeBetterAskSvc = null
      }
      for (const dispose of visualHookDisposers.splice(0)) {
        try {
          dispose()
        } catch {
          // ignore
        }
      }
    }, 'app-center:betterAskUser-scope')
  })

  ctx.inject(['betterPtc' as never], (ptcCtx) => {
    bindBetterPtcScope(ptcCtx as unknown as DshHostContext)
    ptcCtx.effect(() => () => {
      if (activeBetterPtcSvc) {
        try {
          activeBetterPtcSvc.setScopeFilter?.(null)
        } catch {
          // ignore
        }
        activeBetterPtcSvc = null
      }
    }, 'app-center:betterPtc-scope')
  })

  // Auto-configure Voice Input (STT -> deepseek-asr) and Read Aloud (TTS -> deepseek-tts)
  bindRemoteVoiceSetup(hostCtx)

  // Start the local Capability Bridge asynchronously outside `ctx.fiber.task()` and
  // coupled to an AbortController linked to `ctx.fiber.signal` + the `ctx.effect` disposer.
  // This guarantees `fiber.dispose()` NEVER deadlocks waiting on startup I/O (bridge listen,
  // Helper spawn/health probe, or hotkey sync) before `runtime.dispose()` can run.
  const bootstrapLifecycle = createLifecycleAbortController(ctx)
  const bootstrapSignal = bootstrapLifecycle.controller.signal

  void (async () => {
    if (bootstrapSignal.aborted) return
    const status = await runtime.bridge.start(bootstrapSignal)
    if (!status?.running || bootstrapSignal.aborted) return
    const { hotkeys } = runtime.registry.syncAllAppDefaultHotkeys()
    if (process.env.DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL === '1' || bootstrapSignal.aborted) return
    const rt = await runtime.helperManager.ensureRunning({ signal: bootstrapSignal }).catch(() => null)
    if (rt && hotkeys.length > 0 && !bootstrapSignal.aborted) {
      await runtime.helperManager.syncHotkeys(hotkeys, { signal: bootstrapSignal }).catch(() => {})
    }
  })().catch((err) => {
    if (!bootstrapSignal.aborted) {
      console.error('[dsh-app-center] failed to start capability bridge:', err)
    }
  })

  ctx.effect(() => async () => {
    bootstrapLifecycle.detach()
    if (!bootstrapLifecycle.controller.signal.aborted) {
      bootstrapLifecycle.controller.abort()
    }
    try {
      activeBetterAskSvc?.setSessionScopeFilter?.(null)
    } catch {
      // ignore
    }
    try {
      activeBetterPtcSvc?.setScopeFilter?.(null)
    } catch {
      // ignore
    }
    activeBetterAskSvc = null
    activeBetterPtcSvc = null
    for (const dispose of visualHookDisposers.splice(0)) {
      try {
        dispose()
      } catch {
        // ignore
      }
    }
    await runtime.dispose()
  }, 'app-center:lifecycle')
}

/**
 * Convenience CLI/programmatic helper used by `scripts/package-app.mjs`
 * so the creation agent can assemble and ad-hoc sign an app into `~/Applications`.
 */
export function packageAppById(
  appId: string,
  options?: {
    dataDir?: string
    applicationsDir?: string
    pluginRoot?: string
    shellBinaryPath?: string
    relaunch?: boolean
    skipBuild?: boolean
  },
): PackageAppResult & { relaunched?: boolean; built?: boolean } {
  const registry = new AppRegistry({
    dataDir: options?.dataDir,
    applicationsDir: options?.applicationsDir,
    pluginRoot: options?.pluginRoot,
  })
  const manifest = registry.readManifest(appId)
  if (!manifest) {
    throw new Error(`App "${appId}" not found in ${registry.appsDir}`)
  }
  const appDir = registry.getAppDir(appId)
  const buildRes = options?.skipBuild
    ? { ran: false }
    : runAppBuildIfPresent(appDir, { pluginRoot: registry.pluginRoot })
  const appToken = registry.getOrCreateToken(appId)
  if (options?.relaunch) {
    const existingBundlePath = getBundlePath(manifest.name, manifest.id, registry.applicationsDir)
    quitRunningApp(manifest.id, existingBundlePath)
  }
  const packed = packageApp(appDir, manifest, appToken, {
    applicationsDir: registry.applicationsDir,
    dataDir: registry.dataDir,
    pluginRoot: registry.pluginRoot,
    shellBinaryPath: options?.shellBinaryPath,
  })
  if (options?.relaunch) {
    launchBundle(packed.bundlePath)
    return { ...packed, relaunched: true, built: buildRes.ran }
  }
  return { ...packed, built: buildRes.ran }
}

export function reloadAppUiById(
  appId: string,
  options?: {
    dataDir?: string
    applicationsDir?: string
    pluginRoot?: string
    skipBuild?: boolean
  },
): { appId: string; bundlePath: string; signaled: number; pids: number[]; built?: boolean } {
  const registry = new AppRegistry({
    dataDir: options?.dataDir,
    applicationsDir: options?.applicationsDir,
    pluginRoot: options?.pluginRoot,
  })
  const manifest = registry.readManifest(appId)
  if (!manifest) {
    throw new Error(`App "${appId}" not found in ${registry.appsDir}`)
  }
  const appDir = registry.getAppDir(appId)
  const buildRes = options?.skipBuild
    ? { ran: false }
    : runAppBuildIfPresent(appDir, { pluginRoot: registry.pluginRoot })
  syncSdkFiles(registry.pluginRoot, [join(appDir, 'sdk')])
  const bundlePath = getBundlePath(manifest.name, manifest.id, registry.applicationsDir)
  const res = reloadRunningAppUi(manifest.id, bundlePath)
  return { appId: manifest.id, bundlePath, ...res, built: buildRes.ran }
}

export {
  AppCapabilitiesManager,
  AppCenterAppsService,
  AppCenterBuildsService,
  AppCenterCapabilitiesService,
  AppCenterEventHub,
  AppCenterHelperService,
  AppCenterService,
  AppCenterSettingsService,
  AppInstaller,
  AppRegistry,
  CapabilityBridge,
  DELEGATE_TO_DSH_TOOL_NAME,
  HelperManager,
  LiveActivityTracker,
  PermissionManager,
  TYPERT,
  TYPERT_REMOTE,
  packageApp,
  toDshToolJsonSchema,
  type AppLifecycleHook,
  type InstallSourceProvider,
}
export type {
  AppProvidedActionScreenshotMeta,
  AppProvidedActionUiContext,
  HostScreenshotActionSpec,
  LiveSessionItem,
  LiveSessionLatestUpdate,
  LiveSessionTaskStats,
  LiveSessionsPayload,
  LiveSessionsSummary,
  ScreenshotActionInvokeInput,
  ScreenshotActionInvokeResult,
  ScreenshotActionItem,
} from '../shared/types.ts'
export { buildHelperInfoPlist, HELPER_BUNDLE_ID } from './helper-manager.ts'
export {
  AsyncConcurrencyQueue,
  parseStrictJsonOutput,
  resolveAppModelsState,
  resolveDefaultAppModels,
  resolveWorkflowTemplate,
} from './bridge.ts'
export {
  buildThreeWayUpgradePrompt,
  detectWorkingCopyModifications,
  ensureAppBundleScaffolding,
  ensureAppGitignore,
  ensureAppGitRepo,
  readUpstreamMeta,
  registerLocalAppBundleWithDsh,
  resetAppToUpstream,
  syncPluginPackage,
  unregisterAppBundleFromDsh,
  UPSTREAM_META_FILENAME,
} from './plugin-sync.ts'
export { defineAppPluginHost, type AppPluginHostOptions, type AppPluginRegistrationSpec } from './app-plugin.ts'
export { compareSemver, installBuiltinApp, listBuiltinApps, readBuiltinAppManifest } from './builtins.ts'
export {
  extractArchiveSafely,
  parseGitHubLocation,
  parseNpmSpec,
  pickLocalInstallPathMacOS,
  validateArchiveEntries,
} from './installer.ts'
export {
  assertSafePublicUrl,
  injectEmbedBootstrapScript,
  isPrivateOrReservedIp,
  netFetchProxy,
  resolveJailedFile,
} from './bridge-system.ts'
export { autoFixDiagnostics, runDiagnostics } from './diagnostics.ts'
export { extractSanitizedToolDetail } from './live-activity.ts'
export { readVisualHtmlFile } from './visual-files.ts'
export { jsonSchemaToZod, sanitizeJsonSchema } from '../shared/json-schema-zod.ts'
export {
  buildInfoPlist,
  findRunningAppPids,
  getBundleIdentifier,
  getBundlePath,
  launchBundle,
  normalizeSvgForIcon,
  quitRunningApp,
  reloadRunningAppUi,
  runAppBuildIfPresent,
  SDK_SYNC_FILES,
  syncSdkFiles,
  uninstallBundle,
} from './packager.ts'
export {
  REMOTE_STT_PROVIDER_ID,
  REMOTE_TTS_PROVIDER_ID,
  bindRemoteVoiceSetup,
  ensureRemoteStt,
  ensureRemoteTts,
  ensureRemoteVoiceCapabilities,
  getVoiceStatus,
} from './voice-setup.ts'
