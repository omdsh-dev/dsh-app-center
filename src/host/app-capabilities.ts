/**
 * Per-APP Capability Exposure Engine (`src/host/app-capabilities.ts`).
 *
 * Dynamically registers each installed APP's `provides.actions` (from `app.json`) as:
 *   1. A child Cordis fiber hosting a `TypertRemoteService` under key/namespace `app.<appId>`
 *   2. A strict `TypertContribution` in `ctx.typert` under package `dsh-app-center/app/<appId>`
 *      with real Zod v4 validation + JSON Schema projection (`jsonSchemaToZod`)
 *
 * Execution modes:
 *   - `headless`: Isolated Node child process (`spawn(process.execPath, [jailedHandler])`),
 *     stdin JSON -> stdout JSON with strict timeout & output caps. NEVER `import()`s user code!
 *   - `ui-rpc`: Dispatches `capability:invoke` over the app's Bridge WebSocket connection,
 *     automatically waking/navigating to offline apps according to `wakeMode`.
 */
import { spawn } from 'node:child_process'
import { existsSync, realpathSync, statSync } from 'node:fs'
import { isAbsolute, resolve, sep } from 'node:path'
import { Context } from '@deepseek-ai/cordis'
import {
  RemoteError,
  TypertRemoteService,
  createTypertRemoteInfo,
  type TypertRemoteCodecSpec,
  type TypertRemoteMethodSpec,
} from '@deepseek-ai/dsh-typert-protocol'
import type {
  TypertContribution,
  TypertPackageModel,
  TypertSchemaFactory,
} from '@deepseek-ai/dsh-typert-registry'
import { z } from 'zod'
import { jsonSchemaToZod, sanitizeJsonSchema } from '../shared/json-schema-zod.ts'
import {
  resolveDisplayMode,
  type AppManifestV2,
  type AppProvidedAction,
  type CapabilityInvokeOptions,
  type CapabilityInvokeResult,
  type ExposedCapabilityInfo,
} from '../shared/types.ts'
import { getBundlePath, launchBundle, packageApp } from './packager.ts'
import type { AppRegistry } from './registry.ts'
import { getHostService, type DshHostContext } from './types-dsh.ts'

const DEFAULT_CAPABILITY_TIMEOUT_MS = 15_000
const MAX_CAPABILITY_TIMEOUT_MS = 60_000
const DEFAULT_UI_WAKE_TIMEOUT_MS = 8_000
const MAX_HEADLESS_STDOUT_BYTES = 2 * 1024 * 1024
const MAX_HEADLESS_STDERR_BYTES = 256 * 1024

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
  hasActiveEventSubscribers?: () => boolean
  emitNavigateApp?: (appId: string, reason: string) => void
  onCapabilitiesChanged?: (appId: string | undefined, capabilities: ExposedCapabilityInfo[]) => void
  launchBundle?: (bundlePath: string) => { bundlePath: string; launched: boolean }
  shellBinaryPath?: string
  skipCodesign?: boolean
  wakeTimeoutMs?: number
}

interface RegisteredAppFiber {
  appId: string
  namespace: string
  packageName: string
  actions: AppProvidedAction[]
  dispose: () => Promise<void>
}

interface TypertRegistryLike {
  register(contribution: TypertContribution): () => Promise<void> | void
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
    // Fallback: try parsing the last non-empty line in case handler wrote logs before JSON result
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
  private readonly fibers = new Map<string, RegisteredAppFiber>()
  private disposed = false

  constructor(options: AppCapabilitiesManagerOptions) {
    this.ctx = options.ctx
    this.registry = options.registry
    this.bridge = options.bridge
    this.options = options
  }

  /**
   * Scan all installed apps and synchronize their dynamic Cordis + Typert capability registrations.
   */
  async syncAll(): Promise<void> {
    if (this.disposed) return
    const installedIds = new Set(this.registry.listAppIds())
    for (const existingId of [...this.fibers.keys()]) {
      if (!installedIds.has(existingId)) {
        await this.unregisterApp(existingId, false)
      }
    }
    for (const appId of installedIds) {
      await this.syncApp(appId, false)
    }
    this.notifyChanged(undefined)
  }

  /**
   * Synchronize one app's dynamic Cordis service (`app.<appId>`) and Typert contribution
   * (`dsh-app-center/app/<appId>`). Disposes any previous registration before re-registering.
   */
  async syncApp(appId: string, emitEvent = true): Promise<void> {
    if (this.disposed) return
    await this.unregisterApp(appId, false)

    const manifest = this.registry.readManifest(appId)
    const actions = manifest?.provides?.actions ?? []
    if (!manifest || actions.length === 0) {
      if (emitEvent) this.notifyChanged(appId)
      return
    }

    const namespace = `app.${appId}`
    const packageName = `dsh-app-center/app/${appId}`
    const contribution = this.buildContribution(manifest, namespace, packageName, actions)
    const dispose = await this.mountAppFiber(manifest, namespace, packageName, actions, contribution)

    this.fibers.set(appId, {
      appId,
      namespace,
      packageName,
      actions,
      dispose,
    })

    if (emitEvent) this.notifyChanged(appId)
  }

  async unregisterApp(appId: string, emitEvent = true): Promise<void> {
    const existing = this.fibers.get(appId)
    if (!existing) return
    this.fibers.delete(appId)
    try {
      await existing.dispose()
    } catch {
      // ignore teardown errors
    }
    if (emitEvent) this.notifyChanged(appId)
  }

  async dispose(): Promise<void> {
    this.disposed = true
    const entries = [...this.fibers.values()]
    this.fibers.clear()
    for (const entry of entries) {
      try {
        await entry.dispose()
      } catch {
        // ignore
      }
    }
  }

  listExposedCapabilities(appIdFilter?: string): ExposedCapabilityInfo[] {
    const out: ExposedCapabilityInfo[] = []
    const appIds = appIdFilter ? [appIdFilter] : this.registry.listAppIds()
    for (const appId of appIds) {
      const manifest = this.registry.readManifest(appId)
      const actions = manifest?.provides?.actions ?? []
      if (!manifest || actions.length === 0) continue
      const namespace = `app.${appId}`
      const wsOnline = this.bridge.hasAppWsClient(appId)
      for (const action of actions) {
        out.push({
          appId: manifest.id,
          appName: manifest.name,
          namespace,
          endpoint: `${namespace}/${action.name}`,
          action: action.name,
          description: action.description,
          mode: action.mode,
          ...(action.wakeMode ? { wakeMode: action.wakeMode } : {}),
          ...(action.timeoutMs !== undefined ? { timeoutMs: action.timeoutMs } : {}),
          readOnly: action.readOnly === true,
          inputSchema: sanitizeJsonSchema(action.inputSchema),
          ...(action.outputSchema ? { outputSchema: sanitizeJsonSchema(action.outputSchema) } : {}),
          online: action.mode === 'headless' ? true : wsOnline,
        })
      }
    }
    return out
  }

  getCapabilitySchema(appId: string, actionName: string): ExposedCapabilityInfo | null {
    const caps = this.listExposedCapabilities(appId)
    return caps.find((c) => c.action === actionName) ?? null
  }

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

    // Validate input against action.inputSchema via jsonSchemaToZod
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

    // sidebar / both / auto (when sidebar-capable): prefer Client panel navigation via live watchEvents stream
    const hasClientStream = this.options.hasActiveEventSubscribers?.() ?? false
    if (hasClientStream && this.options.emitNavigateApp) {
      this.options.emitNavigateApp(manifest.id, 'capability-wake')
      return true
    }

    // Fallback when no Client stream is attached: try floating panel, then standalone .app bundle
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

  private buildContribution(
    manifest: AppManifestV2,
    namespace: string,
    packageName: string,
    actions: AppProvidedAction[],
  ): TypertContribution {
    const methods: Record<`${string}/${string}`, TypertRemoteMethodSpec> = {}
    const schemas: TypertSchemaFactory[] = []

    for (const action of actions) {
      const cleanInputJsonSchema = sanitizeJsonSchema(action.inputSchema)
      const cleanOutputJsonSchema = action.outputSchema
        ? sanitizeJsonSchema(action.outputSchema)
        : undefined
      const inputZod = jsonSchemaToZod(cleanInputJsonSchema)
      const strictInputZod = jsonSchemaToZod(cleanInputJsonSchema, { strict: true })
      const outputZod = cleanOutputJsonSchema
        ? jsonSchemaToZod(cleanOutputJsonSchema)
        : z.unknown()

      const inputCodec: TypertRemoteCodecSpec = {
        mode: 'strict',
        typeSymbol: `${packageName}#${action.name}Input`,
        create: () => inputZod,
        jsonSchema: cleanInputJsonSchema,
      }
      const strictInputCodec: TypertRemoteCodecSpec = {
        mode: 'strict',
        typeSymbol: `${packageName}#${action.name}Input`,
        create: () => strictInputZod,
        jsonSchema: cleanInputJsonSchema,
      }
      const outputCodec: TypertRemoteCodecSpec = {
        mode: 'strict',
        typeSymbol: `${packageName}#${action.name}Output`,
        create: () => outputZod,
        ...(cleanOutputJsonSchema ? { jsonSchema: cleanOutputJsonSchema } : { jsonSchema: {} }),
      }

      schemas.push({
        name: `${action.name}Input`,
        create: () => inputZod,
      })
      if (cleanOutputJsonSchema) {
        schemas.push({
          name: `${action.name}Output`,
          create: () => outputZod,
        })
      }

      methods[`${namespace}/${action.name}`] = {
        service: namespace,
        description: action.description,
        invocation: { kind: 'direct' },
        parameters: [
          {
            name: 'input',
            wire: 'input',
            description: `Validated input payload for ${manifest.name}/${action.name}.`,
            source: 'json',
            codec: inputCodec,
            strictCodec: strictInputCodec,
            acceptsUndefined: true,
          },
        ],
        cancellation: { parameter: 'signal' },
        result: outputCodec,
      }
    }

    const remoteInfo = createTypertRemoteInfo({ package: packageName, methods }, z)

    const model: TypertPackageModel = {
      services: [
        {
          key: namespace,
          exportName: `AppCapabilityService_${manifest.id.replace(/[^A-Za-z0-9_]/g, '_')}`,
          summary: `Dynamic capability service exposed by ${manifest.name} (${manifest.id}).`,
          description: manifest.description || `Exposed capabilities for ${manifest.name}.`,
          tags: [],
          members: actions.map((a) => ({
            kind: 'method',
            name: a.name,
            signature: `${a.name}(input?, signal?): Promise<unknown>`,
            summary: `[${a.mode}] ${a.description}`,
          })),
          types: [],
        },
      ],
      events: [],
      objects: [],
    }

    return {
      package: packageName,
      face: 'host',
      schemas,
      model,
      get invocations() {
        return remoteInfo.descriptors
      },
    }
  }

  private async mountAppFiber(
    manifest: AppManifestV2,
    namespace: string,
    packageName: string,
    actions: AppProvidedAction[],
    contribution: TypertContribution,
  ): Promise<() => Promise<void>> {
    const manager = this
    const disposers: Array<() => Promise<void> | void> = []

    const createServiceClass = () => {
      class DynamicAppCapabilityService extends TypertRemoteService {
        constructor(serviceCtx: Context) {
          super(serviceCtx, namespace, { namespace })
        }
      }

      for (const action of actions) {
        const handlerFn = async function (
          this: DynamicAppCapabilityService,
          input?: unknown,
          signal?: AbortSignal,
        ): Promise<unknown> {
          const invocation = (this.ctx as unknown as {
            invocation?: { peer?: { principal?: { kind?: string } } }
          }).invocation
          if (!action.readOnly && invocation && invocation.peer?.principal?.kind !== 'owner') {
            throw new RemoteError(
              'app-center/forbidden',
              `Forbidden: owner principal required to invoke mutating action "${namespace}/${action.name}".`,
              { reason: 'owner-required' },
            )
          }
          const outcome = await manager.invokeCapability(
            manifest.id,
            action.name,
            input,
            undefined,
            signal,
          )
          if (!outcome.ok) {
            throw new RemoteError(
              'app-center/capability-failed',
              outcome.error ?? `Action "${namespace}/${action.name}" failed.`,
              { appId: manifest.id, action: action.name },
            )
          }
          return outcome.result
        }
        Object.defineProperty(DynamicAppCapabilityService.prototype, action.name, {
          value: handlerFn,
          writable: true,
          configurable: true,
          enumerable: false,
        })
      }

      return DynamicAppCapabilityService
    }

    // Real Cordis Context path: spawn an isolated child fiber for this app
    const maybeCordis = this.ctx as unknown as Partial<Context>
    if (Context.is(maybeCordis) && typeof maybeCordis.plugin === 'function') {
      const ServiceClass = createServiceClass()
      const fork = maybeCordis.plugin((appCtx: Context) => {
        new ServiceClass(appCtx)
        appCtx.inject(['typert' as never], (typertCtx: Context) => {
          const typert = typertCtx.get('typert' as never) as TypertRegistryLike | undefined
          if (!typert || typeof typert.register !== 'function') return
          typert.register(contribution)
        })
      })
      await fork
      disposers.push(async () => {
        await fork.dispose()
      })
    } else {
      // Minimal mock context fallback for lightweight unit tests without Cordis root
      const typert = getHostService<TypertRegistryLike>(this.ctx, 'typert')
      if (typert && typeof typert.register === 'function') {
        const d = typert.register(contribution)
        if (typeof d === 'function') disposers.push(d)
      }
    }

    return async () => {
      for (const fn of disposers.splice(0).reverse()) {
        await fn()
      }
      void packageName
    }
  }

  private notifyChanged(appId: string | undefined): void {
    if (!this.options.onCapabilitiesChanged) return
    try {
      this.options.onCapabilitiesChanged(appId, this.listExposedCapabilities())
    } catch {
      // ignore observer error
    }
  }
}
