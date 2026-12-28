/**
 * Standalone DSH APP Plugin Host Factory (`dsh-app-center/app-plugin`).
 *
 * Used by independent publishable APP plugin packages (`dsh-app-<id>/index.js`)
 * and local scaffolded APPs (`plugin-host.js`) to register themselves with
 * `ctx.appCenter` and synchronize their editable working copy.
 */
import type { Context } from '@deepseek-ai/cordis'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { DshHostContext } from './types-dsh.ts'

export interface AppPluginHostOptions {
  /** NPM / DSH plugin package name (e.g. `dsh-app-paper-reader`). */
  packageName: string
  /** Canonical App Center appId (e.g. `paper-reader`). */
  appId: string
  /** Directory containing the upstream `app.json` payload (accepts `URL` or absolute path). */
  appDir: string | URL
  /** Semver version of this upstream plugin package. */
  version: string
  /** Optional display name override. */
  name?: string
}

export interface AppPluginRegistrationSpec {
  packageName: string
  appId: string
  upstreamDir: string
  version: string
  name?: string
}

interface AppCenterRegistrarLike {
  registerAppPlugin?(spec: AppPluginRegistrationSpec): Promise<unknown> | unknown
}

export interface DefinedAppPluginHost {
  readonly name: string
  readonly inject: readonly ['appCenter']
  apply(ctx: Context): void
}

function resolveUpstreamDir(appDir: string | URL): string {
  if (appDir instanceof URL) {
    return resolve(fileURLToPath(appDir))
  }
  const str = String(appDir || '').trim()
  if (str.startsWith('file://')) {
    return resolve(fileURLToPath(new URL(str)))
  }
  return resolve(str)
}

/**
 * Creates a standard Cordis Host plugin that waits for `appCenter` via
 * `ctx.inject(['appCenter'], ...)` and calls `ctx.appCenter.registerAppPlugin(...)`.
 */
export function defineAppPluginHost(options: AppPluginHostOptions): DefinedAppPluginHost {
  const packageName = String(options.packageName || '').trim()
  const appId = String(options.appId || '').trim()
  const version = String(options.version || '1.0.0').trim()
  const upstreamDir = resolveUpstreamDir(options.appDir)
  const displayName =
    typeof options.name === 'string' && options.name.trim() ? options.name.trim() : undefined

  const triggerRegister = (targetCtx: DshHostContext) => {
    const appCenter =
      typeof targetCtx.get === 'function'
        ? targetCtx.get<AppCenterRegistrarLike>('appCenter')
        : (targetCtx.appCenter as AppCenterRegistrarLike | undefined)
    if (!appCenter || typeof appCenter.registerAppPlugin !== 'function') return
    void Promise.resolve(
      appCenter.registerAppPlugin({
        packageName,
        appId,
        upstreamDir,
        version,
        ...(displayName ? { name: displayName } : {}),
      }),
    ).catch((err) => {
      console.error(`[${packageName}] failed to sync app plugin "${appId}":`, err)
    })
  }

  return {
    name: packageName || `dsh-app-${appId}`,
    inject: ['appCenter'] as const,
    apply(ctx: Context): void {
      if (process.platform !== 'darwin') return
      const hostCtx = ctx as unknown as DshHostContext
      if (typeof ctx.inject === 'function') {
        ctx.inject(['appCenter' as never], (acCtx) => {
          triggerRegister(acCtx as unknown as DshHostContext)
        })
        return
      }
      triggerRegister(hostCtx)
    },
  }
}

export default defineAppPluginHost
