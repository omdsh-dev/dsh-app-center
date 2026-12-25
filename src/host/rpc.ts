/**
 * Host <-> Client RPC channel (`/app-center`).
 *
 * Implements all 13 RPC methods guarded by `peer?.principal?.kind === 'owner'`,
 * returning the strict DSH 0.3.0-rc.4 Connection RPC envelope:
 *   - Success: `{ ok: true, value: T }`
 *   - Failure: `{ ok: false, error: { code, message, details } }`
 */
import { execFile } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { existsSync, mkdirSync } from 'node:fs'
import { promisify } from 'node:util'
import {
  APP_CENTER_RPC_CHANNEL,
  CURRENT_ONBOARDING_VERSION,
  normalizePluginScopes,
  resolveDisplayMode,
  type AppCapabilities,
  type AppCenterRpcMethod,
  type AppCenterRpcResponse,
  type AppCenterRpcResults,
  type AppDisplayMode,
  type CapabilityApprovalDecision,
  type CuaPolicy,
  type DefaultCuaPolicy,
  type ExtractedSessionMessage,
  type GlobalHotkeyBinding,
  type HotkeyConflictInfo,
  type InstallSourceType,
  type LiveBuildActivity,
  type PluginScopes,
  type TimelineView,
  type UserMode,
} from '../shared/types.ts'
import {
  parseModelSelection,
  readSessionMessages,
  resolveAppModelsState,
  resolveHostModelCatalog,
  type CapabilityBridge,
} from './bridge.ts'
import { installBuiltinApp, listBuiltinApps } from './builtins.ts'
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
import {
  buildCreateInitialPrompt,
  buildIterateInitialPrompt,
  presetIdForMode,
} from './presets.ts'
import type { AppRegistry } from './registry.ts'
import {
  getHostService,
  type DshHostContext,
  type DshRpcPeer,
  type DshSessionController,
} from './types-dsh.ts'
import { readVisualHtmlFile } from './visual-files.ts'
import { ensureRemoteVoiceCapabilities, getVoiceStatus } from './voice-setup.ts'

const execFileAsync = promisify(execFile)

export interface RpcHandlerDeps {
  ctx: DshHostContext
  registry: AppRegistry
  permissions: PermissionManager
  bridge: CapabilityBridge
  helperManager?: HelperManager
  installer?: AppInstaller
  liveActivity?: LiveActivityTracker
  shellBinaryPath?: string
  skipCodesign?: boolean
  onPluginScopesChanged?: (scopes: PluginScopes) => void
  openInFinder?: (targetPath: string, reveal: boolean) => Promise<void>
  pickLocalInstallPath?: (kind: 'directory' | 'archive') => Promise<string | null>
  quitRunningApp?: (appId: string, bundlePath: string) => unknown
  launchBundle?: (bundlePath: string) => { bundlePath: string; launched: boolean }
}

function asObj(payload: unknown): Record<string, unknown> {
  return payload && typeof payload === 'object' ? (payload as Record<string, unknown>) : {}
}

function rpcOk<M extends AppCenterRpcMethod>(
  value: AppCenterRpcResults[M],
): AppCenterRpcResponse<M> {
  return { ok: true, value }
}

function rpcErr(
  code: string,
  message: string,
  details: Record<string, unknown> = {},
): AppCenterRpcResponse<AppCenterRpcMethod> {
  return { ok: false, error: { code, message, details } }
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

function resolveCreationPresetId(ctx: DshHostContext, mode: UserMode): string {
  const desired = presetIdForMode(mode)
  const presets = getHostService<{ has?: (id: string) => boolean; get?: (id: string) => unknown }>(
    ctx,
    'agentPresets',
  )
  if (presets) {
    if (typeof presets.has === 'function' && !presets.has(desired)) {
      return 'ptc'
    }
    if (typeof presets.get === 'function' && !presets.get(desired)) {
      return 'ptc'
    }
  }
  return desired
}

export function createAppCenterRpcDispatcher(deps: RpcHandlerDeps) {
  const { ctx, registry, permissions, bridge, helperManager } = deps
  const installer = deps.installer ?? new AppInstaller(registry)

  const getBridgeHttpUrl = () => bridge.getStatus()?.httpUrl
  const syncHotkeysToHelper = async (
    hotkeys: GlobalHotkeyBinding[],
    localConflicts: HotkeyConflictInfo[] = [],
  ): Promise<HotkeyConflictInfo[]> => {
    if (!helperManager) return localConflicts
    const synced = await helperManager.syncHotkeys(hotkeys)
    return [...localConflicts, ...synced.conflicts]
  }

  return async function handleAppCenterRpc(
    method: string,
    payload: unknown,
    signal?: AbortSignal,
    peer?: DshRpcPeer,
  ): Promise<AppCenterRpcResponse<AppCenterRpcMethod>> {
    if (peer?.principal?.kind !== 'owner') {
      return rpcErr('app-center/forbidden', 'Forbidden: owner principal required.')
    }

    const effectiveSignal = signal ?? new AbortController().signal
    const body = asObj(payload)
    const bridgeHttpUrl = getBridgeHttpUrl()

    try {
      switch (method as AppCenterRpcMethod) {
        case 'getState': {
          const hostSessions = await registry.discoverAllHostSessions(ctx, effectiveSignal)
          const [apps, activeBuilds, voice, appModelsRes, helperStatus] = await Promise.all([
            registry.listAppSummaries(ctx, bridgeHttpUrl),
            registry.listActiveBuilds(ctx, hostSessions, deps.liveActivity),
            getVoiceStatus(ctx),
            resolveAppModelsState(ctx, registry),
            helperManager ? helperManager.getStatus() : Promise.resolve(undefined),
          ])
          return rpcOk<'getState'>({
            mode: registry.getMode(),
            onboardingCompletedVersion: registry.getOnboardingCompletedVersion(),
            currentOnboardingVersion: CURRENT_ONBOARDING_VERSION,
            pluginScopes: registry.getPluginScopes(),
            appModels: appModelsRes.state,
            llmMaxConcurrency: registry.getLlmMaxConcurrency(),
            llmQueue: bridge.getLlmQueueStats(),
            builtinApps: listBuiltinApps(registry),
            hotkeys: registry.listHotkeys(),
            ...(helperStatus ? { helper: helperStatus } : {}),
            bridge: bridge.getStatus(),
            apps,
            activeBuilds,
            pendingApprovals: permissions.listPendingApprovals(),
            pendingNav: registry.peekPendingNav(),
            speechAvailable: voice.sttAvailable,
            voice,
            paths: {
              appsDir: registry.appsDir,
              applicationsDir: registry.applicationsDir,
            },
            defaultCuaPolicy: registry.getDefaultCuaPolicy(),
          })
        }

        case 'setMode': {
          const mode = body.mode as UserMode
          if (mode !== 'ordinary' && mode !== 'professional') {
            return rpcErr(
              'app-center/bad-request',
              'Invalid mode: expected "ordinary" or "professional".',
            )
          }
          const saved = registry.setMode(mode)
          return rpcOk<'setMode'>({ mode: saved })
        }

        case 'completeOnboarding': {
          const mode = body.mode as UserMode
          if (mode !== 'ordinary' && mode !== 'professional') {
            return rpcErr(
              'app-center/bad-request',
              'Invalid mode: expected "ordinary" or "professional".',
            )
          }
          const version =
            typeof body.version === 'number' && Number.isFinite(body.version) && body.version >= 1
              ? Math.floor(body.version)
              : CURRENT_ONBOARDING_VERSION
          const scopes = normalizePluginScopes(
            body.pluginScopes && typeof body.pluginScopes === 'object'
              ? (body.pluginScopes as Partial<PluginScopes>)
              : registry.getPluginScopes(),
          )
          const saved = registry.completeOnboarding({ version, mode, pluginScopes: scopes })
          deps.onPluginScopesChanged?.(saved.pluginScopes)
          return rpcOk<'completeOnboarding'>(saved)
        }

        case 'setPluginScopes': {
          const patch =
            body.pluginScopes && typeof body.pluginScopes === 'object'
              ? (body.pluginScopes as Partial<PluginScopes>)
              : {}
          const scopes = registry.setPluginScopes(patch)
          deps.onPluginScopesChanged?.(scopes)
          return rpcOk<'setPluginScopes'>({ pluginScopes: scopes })
        }

        case 'listApps': {
          const apps = await registry.listAppSummaries(ctx, bridgeHttpUrl)
          return rpcOk<'listApps'>({ apps })
        }

        case 'getApp': {
          const appId = typeof body.appId === 'string' ? body.appId.trim() : ''
          const detail = await registry.getAppDetail(appId, ctx, bridgeHttpUrl)
          if (!detail) {
            return rpcErr('app-center/not-found', `App not found: "${appId}"`, { appId })
          }
          return rpcOk<'getApp'>(detail)
        }

        case 'startCreate': {
          const idea = typeof body.idea === 'string' ? body.idea.trim() : ''
          if (!idea) {
            return rpcErr(
              'app-center/bad-request',
              'Please provide an idea describing the app you want to create.',
            )
          }
          const controller = getHostService<DshSessionController>(ctx, 'sessionController')
          if (!controller) {
            return rpcErr('app-center/unavailable', 'DSH sessionController is unavailable.')
          }
          const mode: UserMode =
            body.mode === 'ordinary' || body.mode === 'professional'
              ? body.mode
              : (registry.getMode() ?? 'ordinary')
          const name = typeof body.name === 'string' ? body.name.trim() : undefined
          const skipSelfVerify = body.skipSelfVerify === true
          const selectedModel = parseModelSelection(body.model)

          const draft = registry.createDraftApp({ idea, name, mode })
          const presetId = resolveCreationPresetId(ctx, mode)
          const created = await controller.create({
            cwd: draft.appDir,
            agentPreset: presetId,
          })
          const sessionId = created.sessionId ?? created.id
          if (!sessionId) {
            return rpcErr('app-center/internal', 'DSH failed to create a creation session.')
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
              // Non-fatal: fall back to session default model
            }
          }

          const sessionTitle = `新建 ${draft.manifest.name}`
          registry.tagSession(sessionId, draft.appId, 'build', presetId, {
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
            pluginRoot: registry.pluginRoot,
            skipSelfVerify,
          })

          // Trigger initial prompt with its own fresh AbortSignal (do not bind to short-lived RPC signal)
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
          ).catch(() => {
            // Errors surface on session state
          })

          return rpcOk<'startCreate'>({
            appId: draft.appId,
            appDir: draft.appDir,
            sessionId,
            presetId,
          })
        }

        case 'startIterate': {
          const appId = typeof body.appId === 'string' ? body.appId.trim() : ''
          const manifest = registry.readManifest(appId)
          if (!manifest) {
            return rpcErr('app-center/not-found', `App not found: "${appId}"`, { appId })
          }
          const controller = getHostService<DshSessionController>(ctx, 'sessionController')
          if (!controller) {
            return rpcErr('app-center/unavailable', 'DSH sessionController is unavailable.')
          }
          const mode: UserMode = manifest.mode ?? registry.getMode() ?? 'ordinary'
          const presetId = resolveCreationPresetId(ctx, mode)
          const appDir = registry.getAppDir(appId)
          const created = await controller.create({
            cwd: appDir,
            agentPreset: presetId,
          })
          const sessionId = created.sessionId ?? created.id
          if (!sessionId) {
            return rpcErr('app-center/internal', 'DSH failed to create an iteration session.')
          }
          const instruction = typeof body.instruction === 'string' ? body.instruction.trim() : undefined
          const skipSelfVerify = body.skipSelfVerify === true
          const selectedModel = parseModelSelection(body.model)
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
            ? instruction.split(/\r?\n/)[0].slice(0, 36)
            : `迭代 ${manifest.name}`
          registry.tagSession(sessionId, appId, 'build', presetId, {
            title: iterTitle,
            initialPrompt: instruction,
          })
          if (typeof controller.rename === 'function') {
            void Promise.resolve(controller.rename({ sessionId, title: iterTitle })).catch(() => {})
          }

          const promptText = buildIterateInitialPrompt({
            manifest,
            appDir,
            pluginRoot: registry.pluginRoot,
            instruction,
            skipSelfVerify,
          })
          const promptSignal = new AbortController().signal
          void Promise.resolve(
            controller.prompt(
              {
                sessionId,
                requestId: randomUUID(),
                content: [{ type: 'text', text: promptText }],
                mode: 'queue',
              },
              promptSignal,
            ),
          ).catch(() => {
            // Errors surface on session state
          })

          return rpcOk<'startIterate'>({ sessionId, presetId })
        }

        case 'repackApp': {
          const appId = typeof body.appId === 'string' ? body.appId.trim() : ''
          const relaunch = body.relaunch === true
          const manifest = registry.readManifest(appId)
          if (!manifest) {
            return rpcErr('app-center/not-found', `App not found: "${appId}"`, { appId })
          }
          const appDir = registry.getAppDir(appId)
          const token = registry.getOrCreateToken(appId)
          const existingBundlePath = getBundlePath(manifest.name, manifest.id, registry.applicationsDir)
          if (relaunch) {
            const quitFn = deps.quitRunningApp ?? quitRunningApp
            try {
              quitFn(manifest.id, existingBundlePath)
            } catch {
              // best-effort quit before repack
            }
          }
          const packed = packageApp(appDir, manifest, token, {
            applicationsDir: registry.applicationsDir,
            dataDir: registry.dataDir,
            pluginRoot: registry.pluginRoot,
            shellBinaryPath: deps.shellBinaryPath,
            skipCodesign: deps.skipCodesign,
          })
          let relaunched = false
          if (relaunch) {
            const launchFn = deps.launchBundle ?? launchBundle
            launchFn(packed.bundlePath)
            relaunched = true
          }
          return rpcOk<'repackApp'>({
            bundlePath: packed.bundlePath,
            signed: packed.signed,
            ...(relaunch ? { relaunched } : {}),
          })
        }

        case 'launchApp': {
          const appId = typeof body.appId === 'string' ? body.appId.trim() : ''
          const manifest = registry.readManifest(appId)
          if (!manifest) {
            return rpcErr('app-center/not-found', `App not found: "${appId}"`, { appId })
          }
          let bundlePath = getBundlePath(manifest.name, manifest.id, registry.applicationsDir)
          const bundleInstalled = existsSync(bundlePath)
          const displayMode = resolveDisplayMode(manifest, bundleInstalled)
          if (displayMode === 'sidebar' && !bundleInstalled) {
            return rpcOk<'launchApp'>({
              bundlePath,
              launched: false,
              mode: 'sidebar',
            })
          }
          if (!bundleInstalled) {
            const appDir = registry.getAppDir(appId)
            const token = registry.getOrCreateToken(appId)
            const packed = packageApp(appDir, manifest, token, {
              applicationsDir: registry.applicationsDir,
              dataDir: registry.dataDir,
              pluginRoot: registry.pluginRoot,
              shellBinaryPath: deps.shellBinaryPath,
              skipCodesign: deps.skipCodesign,
            })
            bundlePath = packed.bundlePath
          }
          const result = (deps.launchBundle ?? launchBundle)(bundlePath)
          return rpcOk<'launchApp'>({ ...result, mode: displayMode })
        }

        case 'quitApp': {
          const appId = typeof body.appId === 'string' ? body.appId.trim() : ''
          const manifest = registry.readManifest(appId)
          if (!manifest) {
            return rpcErr('app-center/not-found', `App not found: "${appId}"`, { appId })
          }
          const bundlePath = getBundlePath(manifest.name, manifest.id, registry.applicationsDir)
          const quitFn = deps.quitRunningApp ?? quitRunningApp
          const res = quitFn(manifest.id, bundlePath) as { quitAttempted?: boolean; signaledPids?: number[] } | undefined
          return rpcOk<'quitApp'>({
            quitAttempted: Boolean(res?.quitAttempted ?? true),
            signaledPids: Array.isArray(res?.signaledPids) ? res.signaledPids : [],
          })
        }

        case 'deleteApp': {
          const appId = typeof body.appId === 'string' ? body.appId.trim() : ''
          const removeFiles = body.removeFiles === true
          const manifest = registry.readManifest(appId)
          if (!manifest) {
            return rpcErr('app-center/not-found', `App not found: "${appId}"`, { appId })
          }
          const bundlePath = getBundlePath(manifest.name, manifest.id, registry.applicationsDir)
          if (existsSync(bundlePath)) {
            uninstallBundle(bundlePath, registry.applicationsDir)
          }
          registry.deleteAppRecord(appId, { removeFiles })
          await syncHotkeysToHelper(registry.listHotkeys())
          return rpcOk<'deleteApp'>({ deleted: true })
        }

        case 'updateAppMeta': {
          const appId = typeof body.appId === 'string' ? body.appId.trim() : ''
          if (!appId) {
            return rpcErr('app-center/bad-request', 'appId is required.')
          }
          const displayMode =
            body.displayMode === 'sidebar' ||
            body.displayMode === 'app' ||
            body.displayMode === 'both'
              ? (body.displayMode as AppDisplayMode)
              : undefined
          registry.updateAppMeta(
            {
              appId,
              name: typeof body.name === 'string' ? body.name : undefined,
              description: typeof body.description === 'string' ? body.description : undefined,
              iconSvg: typeof body.iconSvg === 'string' ? body.iconSvg : undefined,
              iconDataUrl: typeof body.iconDataUrl === 'string' ? body.iconDataUrl : undefined,
              displayMode,
            },
            {
              shellBinaryPath: deps.shellBinaryPath,
              skipCodesign: deps.skipCodesign,
              quitRunningApp: deps.quitRunningApp,
            },
          )
          const detail = await registry.getAppDetail(appId, ctx, bridgeHttpUrl)
          if (!detail) {
            return rpcErr('app-center/not-found', `App not found after update: "${appId}"`, { appId })
          }
          return rpcOk<'updateAppMeta'>({ app: detail.app })
        }

        case 'updateCapabilities': {
          const appId = typeof body.appId === 'string' ? body.appId.trim() : ''
          const capabilities = (body.capabilities ?? {}) as Partial<AppCapabilities>
          const cuaPolicy =
            body.cuaPolicy === 'ask' ||
            body.cuaPolicy === 'allow_always' ||
            body.cuaPolicy === 'deny'
              ? (body.cuaPolicy as CuaPolicy)
              : undefined
          registry.updateCapabilities(appId, capabilities, cuaPolicy)
          const detail = await registry.getAppDetail(appId, ctx, bridgeHttpUrl)
          if (!detail) {
            return rpcErr('app-center/not-found', `App not found after update: "${appId}"`, { appId })
          }
          return rpcOk<'updateCapabilities'>({ app: detail.app })
        }

        case 'resolveApproval': {
          const approvalId = typeof body.approvalId === 'string' ? body.approvalId.trim() : ''
          const decision = body.decision as CapabilityApprovalDecision
          if (
            decision !== 'allow_once' &&
            decision !== 'allow_always' &&
            decision !== 'deny'
          ) {
            return rpcErr('app-center/bad-request', 'Invalid approval decision.')
          }
          const resolved = permissions.resolveApproval(approvalId, decision)
          if (!resolved) {
            return rpcErr(
              'app-center/not-found',
              `Approval "${approvalId}" not found or already expired.`,
              { approvalId },
            )
          }
          return rpcOk<'resolveApproval'>({ ok: true })
        }

        case 'readVisualFile': {
          const visualPath = typeof body.visualPath === 'string' ? body.visualPath : ''
          let appId = typeof body.appId === 'string' ? body.appId.trim() : undefined
          const sessionId = typeof body.sessionId === 'string' ? body.sessionId.trim() : undefined

          let sessionCwd: string | undefined
          if (sessionId) {
            const tag = registry.getSessionTag(sessionId)
            if (tag && !appId) appId = tag.appId
            const sessions = await registry.discoverAllHostSessions(ctx, effectiveSignal)
            const found = sessions.find((s) => (s.id ?? s.sessionId) === sessionId)
            sessionCwd = found?.cwd ?? found?.header?.cwd
          }

          const appDir = appId ? registry.getAppDir(appId) : undefined
          const result = readVisualHtmlFile({
            visualPath,
            sessionCwd,
            appDir,
            dataDir: registry.dataDir,
          })
          return rpcOk<'readVisualFile'>(result)
        }

        case 'getCreationPromptStatus': {
          const sessionId = typeof body.sessionId === 'string' ? body.sessionId.trim() : ''
          if (!sessionId) {
            return rpcErr('app-center/bad-request', 'sessionId is required.')
          }
          const controller = getHostService<DshSessionController>(ctx, 'sessionController')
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
                // Timeline projection optional
              }
            }
            const extracted = await readSessionMessages(controller, sessionId, effectiveSignal, 60)
            messages = extracted.messages
            if (extracted.lastAssistantText) {
              lastAssistantText = extracted.lastAssistantText
            }
          }

          if (running && deps.liveActivity) {
            messages = appendLiveStreamDraft(
              messages,
              deps.liveActivity.getLiveStreamMessage(sessionId),
            )
          }

          const activeSubagents = await registry.countActiveSubagents(
            sessionId,
            ctx,
            effectiveSignal,
          )
          const liveActivity: LiveBuildActivity = deps.liveActivity
            ? deps.liveActivity.snapshot(sessionId, {
                running,
                activeSubagents,
                pendingInput,
              })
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

          const tag = registry.getSessionTag(sessionId)
          let bundleInstalled: boolean | undefined
          let appName: string | undefined
          if (tag?.appId) {
            const manifest = registry.readManifest(tag.appId)
            if (manifest) {
              appName = manifest.name
              bundleInstalled = existsSync(
                getBundlePath(manifest.name, manifest.id, registry.applicationsDir),
              )
            }
          }

          return rpcOk<'getCreationPromptStatus'>({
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
          })
        }

        case 'syncVoiceRemote': {
          const result = await ensureRemoteVoiceCapabilities(ctx)
          return rpcOk<'syncVoiceRemote'>({ voice: result.voice })
        }

        case 'setDefaultCuaPolicy': {
          const policy = body.policy as DefaultCuaPolicy
          if (policy !== 'ask' && policy !== 'deny') {
            return rpcErr(
              'app-center/bad-request',
              'Invalid policy: expected "ask" or "deny".',
            )
          }
          const saved = registry.setDefaultCuaPolicy(policy)
          return rpcOk<'setDefaultCuaPolicy'>({ defaultCuaPolicy: saved })
        }

        case 'openPathInFinder': {
          const target = body.target
          let resolvedPath = ''
          let reveal = false

          if (target === 'appsDir') {
            registry.ensureDataDirs()
            resolvedPath = registry.appsDir
          } else if (target === 'applicationsDir') {
            mkdirSync(registry.applicationsDir, { recursive: true })
            resolvedPath = registry.applicationsDir
          } else if (target === 'appDir' || target === 'bundle') {
            const appId = typeof body.appId === 'string' ? body.appId.trim() : ''
            const manifest = registry.readManifest(appId)
            if (!manifest) {
              return rpcErr('app-center/not-found', `App not found: "${appId}"`, { appId })
            }
            if (target === 'appDir') {
              resolvedPath = registry.getAppDir(appId)
              if (!existsSync(resolvedPath)) {
                return rpcErr('app-center/not-found', `App directory not found: "${appId}"`, { appId })
              }
            } else {
              resolvedPath = getBundlePath(manifest.name, manifest.id, registry.applicationsDir)
              if (!existsSync(resolvedPath)) {
                return rpcErr(
                  'app-center/not-found',
                  `App bundle is not installed yet for "${manifest.name}".`,
                  { appId },
                )
              }
              reveal = true
            }
          } else {
            return rpcErr(
              'app-center/bad-request',
              'Invalid target: expected "appsDir", "applicationsDir", "appDir", or "bundle".',
            )
          }

          if (deps.openInFinder) {
            await deps.openInFinder(resolvedPath, reveal)
          } else {
            const openArgs = reveal ? ['-R', resolvedPath] : [resolvedPath]
            await execFileAsync('/usr/bin/open', openArgs)
          }
          return rpcOk<'openPathInFinder'>({ opened: true, path: resolvedPath })
        }

        case 'runDiagnostics': {
          const report = await runDiagnostics({
            ctx,
            registry,
            bridge,
            shellBinaryPath: deps.shellBinaryPath,
          })
          return rpcOk<'runDiagnostics'>(report)
        }

        case 'autoFixDiagnostics': {
          const checkIds = Array.isArray(body.checkIds)
            ? body.checkIds.filter((x): x is string => typeof x === 'string')
            : undefined
          const result = await autoFixDiagnostics(
            {
              ctx,
              registry,
              bridge,
              shellBinaryPath: deps.shellBinaryPath,
            },
            checkIds,
          )
          return rpcOk<'autoFixDiagnostics'>(result)
        }

        case 'consumePendingNav': {
          const nav = registry.consumePendingNav()
          return rpcOk<'consumePendingNav'>({ nav })
        }

        case 'getModelCatalog': {
          const catalog = await resolveHostModelCatalog(ctx)
          return rpcOk<'getModelCatalog'>(catalog)
        }

        case 'selectSessionModel': {
          const sessionId = typeof body.sessionId === 'string' ? body.sessionId.trim() : ''
          const selected = parseModelSelection(body)
          if (!sessionId || !selected) {
            return rpcErr('app-center/bad-request', 'sessionId, provider, and model are required.')
          }
          const controller = getHostService<DshSessionController>(ctx, 'sessionController')
          if (typeof controller?.selectModel !== 'function') {
            return rpcErr('app-center/unavailable', 'DSH sessionController.selectModel is unavailable.')
          }
          await controller.selectModel({
            sessionId,
            provider: selected.provider,
            model: selected.model,
            ...(selected.reasoningEffort ? { reasoningEffort: selected.reasoningEffort } : {}),
          })
          return rpcOk<'selectSessionModel'>({ ok: true })
        }

        case 'setAppModels': {
          const patch: {
            primary?: ReturnType<typeof parseModelSelection> | null
            auxiliary?: ReturnType<typeof parseModelSelection> | null
          } = {}
          if ('primary' in body) {
            patch.primary = body.primary === null ? null : (parseModelSelection(body.primary) ?? null)
          }
          if ('auxiliary' in body) {
            patch.auxiliary = body.auxiliary === null ? null : (parseModelSelection(body.auxiliary) ?? null)
          }
          registry.setAppModelsConfig(patch)
          const { state: appModels } = await resolveAppModelsState(ctx, registry)
          return rpcOk<'setAppModels'>({ appModels })
        }

        case 'setLlmMaxConcurrency': {
          const rawVal = Number(body.maxConcurrency)
          if (!Number.isFinite(rawVal)) {
            return rpcErr('app-center/bad-request', 'maxConcurrency must be a finite number.')
          }
          const saved = registry.setLlmMaxConcurrency(rawVal)
          const llmQueue = bridge.setLlmMaxConcurrency(saved)
          return rpcOk<'setLlmMaxConcurrency'>({
            llmMaxConcurrency: saved,
            llmQueue,
          })
        }

        case 'inspectInstallSource': {
          const sourceType = body.sourceType as InstallSourceType
          if (
            sourceType !== 'github' &&
            sourceType !== 'npm' &&
            sourceType !== 'archive' &&
            sourceType !== 'local'
          ) {
            return rpcErr(
              'app-center/bad-request',
              'Invalid sourceType: expected "github", "npm", "archive", or "local".',
            )
          }
          const location = typeof body.location === 'string' ? body.location.trim() : ''
          if (!location) {
            return rpcErr('app-center/bad-request', 'location is required.')
          }
          const preview = await installer.inspectInstallSource({
            sourceType,
            location,
            ref: typeof body.ref === 'string' ? body.ref : undefined,
            subpath: typeof body.subpath === 'string' ? body.subpath : undefined,
          })
          return rpcOk<'inspectInstallSource'>(preview)
        }

        case 'confirmInstallApp': {
          const stagingId = typeof body.stagingId === 'string' ? body.stagingId.trim() : ''
          if (!stagingId) {
            return rpcErr('app-center/bad-request', 'stagingId is required.')
          }
          const displayMode: AppDisplayMode =
            body.displayMode === 'app' || body.displayMode === 'both'
              ? body.displayMode
              : 'sidebar'
          const installed = installer.confirmInstallApp(
            {
              stagingId,
              candidateIndex:
                typeof body.candidateIndex === 'number' ? body.candidateIndex : undefined,
              appId: typeof body.appId === 'string' ? body.appId : undefined,
              name: typeof body.name === 'string' ? body.name : undefined,
              displayMode,
              overwrite: body.overwrite === true,
            },
            {
              shellBinaryPath: deps.shellBinaryPath,
              skipCodesign: deps.skipCodesign,
            },
          )
          const detail = await registry.getAppDetail(installed.appId, ctx, bridgeHttpUrl)
          if (!detail) {
            return rpcErr('app-center/internal', `Installed app "${installed.appId}" could not be loaded.`)
          }
          await syncHotkeysToHelper(registry.listHotkeys())
          return rpcOk<'confirmInstallApp'>({ app: detail.app })
        }

        case 'cancelInstallStaging': {
          const stagingId = typeof body.stagingId === 'string' ? body.stagingId.trim() : ''
          const canceled = stagingId ? installer.cancelStaging(stagingId) : false
          return rpcOk<'cancelInstallStaging'>({ canceled })
        }

        case 'checkAppUpdate': {
          const appId = typeof body.appId === 'string' ? body.appId.trim() : ''
          if (!appId) {
            return rpcErr('app-center/bad-request', 'appId is required.')
          }
          const res = await installer.checkAppUpdate(appId)
          return rpcOk<'checkAppUpdate'>(res)
        }

        case 'updateInstalledApp': {
          const appId = typeof body.appId === 'string' ? body.appId.trim() : ''
          if (!appId) {
            return rpcErr('app-center/bad-request', 'appId is required.')
          }
          const updated = await installer.updateInstalledApp(appId, {
            shellBinaryPath: deps.shellBinaryPath,
            skipCodesign: deps.skipCodesign,
          })
          const detail = await registry.getAppDetail(updated.appId, ctx, bridgeHttpUrl)
          if (!detail) {
            return rpcErr('app-center/internal', `Updated app "${updated.appId}" could not be loaded.`)
          }
          return rpcOk<'updateInstalledApp'>({ app: detail.app })
        }

        case 'listBuiltinApps': {
          return rpcOk<'listBuiltinApps'>({ builtins: listBuiltinApps(registry) })
        }

        case 'installBuiltinApp': {
          const builtinId = typeof body.builtinId === 'string' ? body.builtinId.trim() : ''
          if (!builtinId) {
            return rpcErr('app-center/bad-request', 'builtinId is required.')
          }
          const displayMode =
            body.displayMode === 'sidebar' ||
            body.displayMode === 'app' ||
            body.displayMode === 'both'
              ? (body.displayMode as AppDisplayMode)
              : undefined
          const installed = installBuiltinApp(registry, builtinId, {
            displayMode,
            overwrite: body.overwrite === true,
            shellBinaryPath: deps.shellBinaryPath,
            skipCodesign: deps.skipCodesign,
          })
          const detail = await registry.getAppDetail(installed.appId, ctx, bridgeHttpUrl)
          if (!detail) {
            return rpcErr('app-center/internal', `Built-in app "${installed.appId}" could not be loaded.`)
          }
          await syncHotkeysToHelper(registry.listHotkeys())
          return rpcOk<'installBuiltinApp'>({ app: detail.app })
        }

        case 'pickLocalInstallPath': {
          const kind = body.kind === 'archive' ? 'archive' : 'directory'
          const pickFn = deps.pickLocalInstallPath ?? pickLocalInstallPathMacOS
          const picked = await pickFn(kind)
          return rpcOk<'pickLocalInstallPath'>({ path: picked })
        }

        case 'listHotkeys': {
          const hotkeys = registry.listHotkeys()
          const conflicts = helperManager?.getLastHotkeyConflicts() ?? []
          return rpcOk<'listHotkeys'>({ hotkeys, conflicts })
        }

        case 'setHotkey': {
          const rawBinding = body.binding as GlobalHotkeyBinding | undefined
          if (!rawBinding || typeof rawBinding !== 'object') {
            return rpcErr('app-center/bad-request', 'binding object is required.')
          }
          const saved = registry.setHotkey(rawBinding)
          const conflicts = await syncHotkeysToHelper(saved.hotkeys, saved.conflicts)
          return rpcOk<'setHotkey'>({
            binding: saved.binding,
            hotkeys: saved.hotkeys,
            conflicts,
          })
        }

        case 'removeHotkey': {
          const id = typeof body.id === 'string' ? body.id.trim() : ''
          if (!id) {
            return rpcErr('app-center/bad-request', 'id is required.')
          }
          const res = registry.removeHotkey(id)
          const conflicts = await syncHotkeysToHelper(res.hotkeys)
          return rpcOk<'removeHotkey'>({
            removed: res.removed,
            hotkeys: res.hotkeys,
            conflicts,
          })
        }

        case 'getHelperStatus': {
          if (!helperManager) {
            return rpcErr('app-center/unavailable', 'HelperManager is not available.')
          }
          const status = await helperManager.getStatus()
          return rpcOk<'getHelperStatus'>(status)
        }

        case 'ensureHelperInstalled': {
          if (!helperManager) {
            return rpcErr('app-center/unavailable', 'HelperManager is not available.')
          }
          const status = await helperManager.getStatus({
            ensure: true,
            relaunch: body.relaunch === true,
          })
          if (status.running) {
            await helperManager.syncHotkeys(registry.listHotkeys())
          }
          return rpcOk<'ensureHelperInstalled'>(status)
        }

        case 'openAppFloating': {
          const appId = typeof body.appId === 'string' ? body.appId.trim() : ''
          if (!appId) {
            return rpcErr('app-center/bad-request', 'appId is required.')
          }
          const result = await bridge.openAppFloating(appId, {
            mode: body.mode === 'capsule' || body.mode === 'panel' ? body.mode : undefined,
            width: typeof body.width === 'number' ? body.width : undefined,
            height: typeof body.height === 'number' ? body.height : undefined,
            x: typeof body.x === 'number' ? body.x : undefined,
            y: typeof body.y === 'number' ? body.y : undefined,
            entry: typeof body.entry === 'string' ? body.entry : undefined,
          })
          return rpcOk<'openAppFloating'>(result)
        }

        case 'closeAppFloating': {
          const appId = typeof body.appId === 'string' ? body.appId.trim() : ''
          if (!appId) {
            return rpcErr('app-center/bad-request', 'appId is required.')
          }
          const result = await bridge.closeAppFloating(appId)
          return rpcOk<'closeAppFloating'>(result)
        }

        case 'listHiddenSessionIds': {
          return rpcOk<'listHiddenSessionIds'>({
            sessionIds: registry.listHiddenSessionIds(),
          })
        }

        default:
          return rpcErr('app-center/method-not-found', `Unknown RPC method: "${method}"`, { method })
      }
    } catch (err) {
      return rpcErr(
        'app-center/internal',
        err instanceof Error ? err.message : String(err),
      )
    }
  }
}

export function registerAppCenterRpc(deps: RpcHandlerDeps): () => void {
  const dispatcher = createAppCenterRpcDispatcher(deps)
  let disposeHandle: (() => void) | undefined

  const attach = (targetCtx: DshHostContext) => {
    try {
      const connection = getHostService<{ rpc?: { handle: (...args: any[]) => any } }>(
        targetCtx,
        'connection',
      )
      if (!connection?.rpc?.handle) return
      const res = connection.rpc.handle(APP_CENTER_RPC_CHANNEL, dispatcher)
      if (typeof res === 'function') {
        disposeHandle = res as () => void
      }
    } catch (err) {
      console.error('[dsh-app-center] failed to register /app-center RPC channel:', err)
    }
  }

  // dsh-client-connection's `rpc.handle` registers a prefix route on `webServer` via `owner.get('webServer')`.
  // Both 'connection' AND 'webServer' MUST be injected before attaching, otherwise registration throws
  // "connection: RPC channels require a WebServer" and POST /app-center/* falls through to HTTP 405.
  if (typeof deps.ctx.inject === 'function') {
    deps.ctx.inject(['connection', 'webServer'], (scope) => {
      attach(scope)
    })
  } else {
    attach(deps.ctx)
  }

  return () => {
    try {
      disposeHandle?.()
    } catch {
      // ignore
    }
  }
}
