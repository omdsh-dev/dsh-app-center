/**
 * dsh-app-center Host Entrypoint (Cordis plugin).
 *
 * macOS-only DSH Desktop plugin:
 * - Starts the local loopback Capability Bridge (`~/.dsh/app-center/runtime.json`)
 * - Registers the `/app-center` owner-authenticated RPC channel for the Client UI
 * - Cleans up bridge server, pending approvals, and runtime.json on dispose
 */
import { spawn } from 'node:child_process'
import { existsSync, realpathSync } from 'node:fs'
import { join, resolve, sep } from 'node:path'
import {
  PRESET_ORDINARY_ID,
  PRESET_PROFESSIONAL_ID,
  type CapabilityApprovalDecision,
  type PluginScopes,
} from '../shared/types.ts'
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
import { registerAppCenterRpc } from './rpc.ts'
import { getHostService, type DshHostContext } from './types-dsh.ts'
import {
  bindRemoteVoiceSetup,
  ensureRemoteVoiceCapabilities,
} from './voice-setup.ts'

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
  const sessionObj = (rec.session && typeof rec.session === 'object'
    ? (rec.session as Record<string, unknown>)
    : undefined)
  const configObj = (rec.config && typeof rec.config === 'object'
    ? (rec.config as Record<string, unknown>)
    : undefined)
  const headerObj = (sessionObj?.header && typeof sessionObj.header === 'object'
    ? (sessionObj.header as Record<string, unknown>)
    : undefined)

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
    if (typeof sid === 'string' && sid && registry.getSessionTag(sid)) {
      return true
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
    if (typeof sid === 'string' && sid && registry.getSessionTag(sid)) {
      return true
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

export function apply(ctx: DshHostContext): void {
  // Platform gate: App Center is macOS-only
  if (process.platform !== 'darwin') {
    return
  }

  const registry = new AppRegistry()
  const installer = new AppInstaller(registry)
  const helperManager = new HelperManager({
    dataDir: registry.dataDir,
    pluginRoot: registry.pluginRoot,
  })
  const liveActivity = new LiveActivityTracker()
  const disposeActivity = liveActivity.attach(ctx)
  const permissions = new PermissionManager(registry, {
    externalPrompter: createNativeApprovalPrompter(registry.pluginRoot),
  })
  const bridge = new CapabilityBridge(ctx, registry, permissions, {
    liveActivity,
    helperManager,
  })

  let activeBetterAskSvc: BetterAskUserService | null = null
  let activeBetterPtcSvc: BetterPtcService | null = null

  const applyBetterAskScope = (svc: BetterAskUserService | null, scopes: PluginScopes) => {
    if (!svc?.setSessionScopeFilter) return
    if (scopes.betterAsk === 'all') {
      svc.setSessionScopeFilter(null)
    } else {
      svc.setSessionScopeFilter((agent) => isAppCenterAgent(registry, agent))
    }
  }

  const applyBetterPtcScope = (svc: BetterPtcService | null, scopes: PluginScopes) => {
    if (!svc?.setScopeFilter) return
    if (scopes.betterPtc === 'all') {
      svc.setScopeFilter(null)
    } else {
      svc.setScopeFilter((ptcCtx) => isAppCenterPtcContext(registry, ptcCtx))
    }
  }

  const applyAllPluginScopes = (scopes: PluginScopes) => {
    applyBetterAskScope(activeBetterAskSvc, scopes)
    applyBetterPtcScope(activeBetterPtcSvc, scopes)
  }

  const disposeRpc = registerAppCenterRpc({
    ctx,
    registry,
    permissions,
    bridge,
    helperManager,
    installer,
    liveActivity,
    onPluginScopesChanged: (scopes) => {
      applyAllPluginScopes(scopes)
    },
  })

  // Register forced visual HTML Q&A mode + dynamic session scope filter on dsh-better-ask-user
  const visualHookDisposers: Array<() => void> = []
  const bindVisualPresetsAndScope = (targetCtx: DshHostContext) => {
    const askSvc = getHostService<BetterAskUserService>(targetCtx, 'betterAskUser')
    if (!askSvc) return
    activeBetterAskSvc = askSvc
    applyBetterAskScope(askSvc, registry.getPluginScopes())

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
    applyBetterPtcScope(ptcSvc, registry.getPluginScopes())
  }

  if (typeof ctx.inject === 'function') {
    ctx.inject(['betterAskUser'], (askCtx) => {
      bindVisualPresetsAndScope(askCtx)
      askCtx.on?.('dispose', () => {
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
      })
    })
    ctx.inject(['betterPtc'], (ptcCtx) => {
      bindBetterPtcScope(ptcCtx)
      ptcCtx.on?.('dispose', () => {
        if (activeBetterPtcSvc) {
          try {
            activeBetterPtcSvc.setScopeFilter?.(null)
          } catch {
            // ignore
          }
          activeBetterPtcSvc = null
        }
      })
    })
  } else {
    bindVisualPresetsAndScope(ctx)
    bindBetterPtcScope(ctx)
  }

  // Auto-configure Voice Input (STT -> deepseek-asr) and Read Aloud (TTS -> deepseek-tts)
  bindRemoteVoiceSetup(ctx)

  // Start the local Capability Bridge asynchronously so plugin mount never blocks,
  // then lazily bootstrap the persistent Helper App and sync centralized hotkeys.
  void bridge
    .start()
    .then(async (status) => {
      if (!status?.running) return
      const { hotkeys } = registry.syncAllAppDefaultHotkeys()
      const rt = await helperManager.ensureRunning().catch(() => null)
      if (rt && hotkeys.length > 0) {
        await helperManager.syncHotkeys(hotkeys).catch(() => {})
      }
    })
    .catch((err) => {
      console.error('[dsh-app-center] failed to start capability bridge:', err)
    })

  ctx.on?.('dispose', () => {
    disposeRpc()
    disposeActivity()
    installer.dispose()
    helperManager.dispose()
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
    permissions.dispose()
    void bridge.stop()
  })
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

export { AppRegistry, AppInstaller, CapabilityBridge, HelperManager, LiveActivityTracker, PermissionManager, packageApp }
export { buildHelperInfoPlist, HELPER_BUNDLE_ID } from './helper-manager.ts'
export {
  AsyncConcurrencyQueue,
  parseStrictJsonOutput,
  resolveAppModelsState,
  resolveDefaultAppModels,
} from './bridge.ts'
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
export { createAppCenterRpcDispatcher, registerAppCenterRpc } from './rpc.ts'
export { readVisualHtmlFile } from './visual-files.ts'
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
