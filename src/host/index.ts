/**
 * dsh-app-center Host Entrypoint (Cordis plugin).
 *
 * macOS-only DSH Desktop plugin:
 * - Starts the local loopback Capability Bridge (`~/.dsh/app-center/runtime.json`)
 * - Registers the `/app-center` owner-authenticated RPC channel for the Client UI
 * - Cleans up bridge server, pending approvals, and runtime.json on dispose
 */
import {
  PRESET_ORDINARY_ID,
  PRESET_PROFESSIONAL_ID,
} from '../shared/types.ts'
import { CapabilityBridge } from './bridge.ts'
import { LiveActivityTracker } from './live-activity.ts'
import {
  getBundlePath,
  launchBundle,
  packageApp,
  quitRunningApp,
  reloadRunningAppUi,
  type PackageAppResult,
} from './packager.ts'
import { PermissionManager } from './permissions.ts'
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
}

export const name = 'dsh-app-center'

export function apply(ctx: DshHostContext): void {
  // Platform gate: App Center is macOS-only
  if (process.platform !== 'darwin') {
    return
  }

  const registry = new AppRegistry()
  const permissions = new PermissionManager(registry)
  const bridge = new CapabilityBridge(ctx, registry, permissions)
  const liveActivity = new LiveActivityTracker()
  const disposeActivity = liveActivity.attach(ctx)

  const disposeRpc = registerAppCenterRpc({
    ctx,
    registry,
    permissions,
    bridge,
    liveActivity,
  })

  // Register forced visual HTML Q&A mode on our creation presets when dsh-better-ask-user is present
  const visualHookDisposers: Array<() => void> = []
  const bindVisualPresets = (targetCtx: DshHostContext) => {
    const askSvc = getHostService<BetterAskUserService>(targetCtx, 'betterAskUser')
    if (!askSvc?.requireVisualForPreset) return
    const d1 = askSvc.requireVisualForPreset(PRESET_ORDINARY_ID, {
      required: true,
      descriptionHint:
        'App Center ordinary creation mode: save minimalist interactive HTML prototype files under prototypes/*.html and attach visualPath on questions or options.',
    })
    const d2 = askSvc.requireVisualForPreset(PRESET_PROFESSIONAL_ID, {
      required: true,
      descriptionHint:
        'App Center professional creation mode: save minimalist HTML prototype files under prototypes/*.html and attach visualPath when confirming UI/layout options.',
    })
    if (typeof d1 === 'function') visualHookDisposers.push(d1)
    if (typeof d2 === 'function') visualHookDisposers.push(d2)
  }

  if (typeof ctx.inject === 'function') {
    ctx.inject(['betterAskUser'], (askCtx) => {
      bindVisualPresets(askCtx)
      askCtx.on?.('dispose', () => {
        for (const dispose of visualHookDisposers.splice(0)) {
          try {
            dispose()
          } catch {
            // ignore
          }
        }
      })
    })
  } else {
    bindVisualPresets(ctx)
  }

  // Auto-configure Voice Input (STT -> deepseek-asr) and Read Aloud (TTS -> deepseek-tts)
  bindRemoteVoiceSetup(ctx)

  // Start the local Capability Bridge asynchronously so plugin mount never blocks
  void bridge.start().catch((err) => {
    console.error('[dsh-app-center] failed to start capability bridge:', err)
  })

  ctx.on?.('dispose', () => {
    disposeRpc()
    disposeActivity()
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
  },
): PackageAppResult & { relaunched?: boolean } {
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
  const appToken = registry.getOrCreateToken(appId)
  if (options?.relaunch) {
    const existingBundlePath = getBundlePath(manifest.name, manifest.id, registry.applicationsDir)
    quitRunningApp(manifest.id, existingBundlePath)
  }
  const packed = packageApp(appDir, manifest, appToken, {
    applicationsDir: registry.applicationsDir,
    pluginRoot: registry.pluginRoot,
    shellBinaryPath: options?.shellBinaryPath,
  })
  if (options?.relaunch) {
    launchBundle(packed.bundlePath)
    return { ...packed, relaunched: true }
  }
  return packed
}

export function reloadAppUiById(
  appId: string,
  options?: {
    dataDir?: string
    applicationsDir?: string
    pluginRoot?: string
  },
): { appId: string; bundlePath: string; signaled: number; pids: number[] } {
  const registry = new AppRegistry({
    dataDir: options?.dataDir,
    applicationsDir: options?.applicationsDir,
    pluginRoot: options?.pluginRoot,
  })
  const manifest = registry.readManifest(appId)
  if (!manifest) {
    throw new Error(`App "${appId}" not found in ${registry.appsDir}`)
  }
  const bundlePath = getBundlePath(manifest.name, manifest.id, registry.applicationsDir)
  const res = reloadRunningAppUi(manifest.id, bundlePath)
  return { appId: manifest.id, bundlePath, ...res }
}

export { AppRegistry, CapabilityBridge, LiveActivityTracker, PermissionManager, packageApp }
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
