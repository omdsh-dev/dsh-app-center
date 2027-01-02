import assert from 'node:assert/strict'
import { spawn, spawnSync } from 'node:child_process'
import { createServer } from 'node:http'
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import test from 'node:test'
import { fileURLToPath, pathToFileURL } from 'node:url'

import { Context } from '@deepseek-ai/cordis'
import { TypertGatewayService } from '@deepseek-ai/dsh-api-gateway'
import { isTypertRemoteMethod, remoteErrorOf } from '@deepseek-ai/dsh-typert-protocol'
import { TypertRegistry } from '@deepseek-ai/dsh-typert-registry'
import { computeRegionAnchoredStudioBounds } from './bridge.ts'
import { stripDeepSeekOcrGroundingTags } from './deepseek-api.ts'
import { createDSHApp } from '../../sdk/dsh-app-sdk.mjs'
import {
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
  AsyncConcurrencyQueue,
  CapabilityBridge,
  DELEGATE_TO_DSH_TOOL_NAME,
  HELPER_BUNDLE_ID,
  HelperManager,
  LiveActivityTracker,
  PermissionManager,
  REMOTE_STT_PROVIDER_ID,
  REMOTE_TTS_PROVIDER_ID,
  TYPERT,
  TYPERT_REMOTE,
  apply,
  assertSafePublicUrl,
  buildHelperInfoPlist,
  buildInfoPlist,
  buildThreeWayUpgradePrompt,
  compareSemver,
  defineAppPluginHost,
  detectWorkingCopyModifications,
  ensureAppBundleScaffolding,
  ensureRemoteVoiceCapabilities,
  extractSanitizedToolDetail,
  getVoiceStatus,
  installBuiltinApp,
  isPrivateOrReservedIp,
  jsonSchemaToZod,
  listBuiltinApps,
  mountAppCenterServices,
  normalizeSvgForIcon,
  packageApp,
  packageAppById,
  readUpstreamMeta,
  resetAppToUpstream,
  resolveWorkflowTemplate,
  syncPluginPackage,
  toDshToolJsonSchema,
  UPSTREAM_META_FILENAME,
  parseGitHubLocation,
  parseNpmSpec,
  parseStrictJsonOutput,
  readVisualHtmlFile,
  resolveDefaultAppModels,
  runAppBuildIfPresent,
  uninstallBundle,
  validateArchiveEntries,
} from '../../index.js'

function syncMocksToCordisCtx(cordisCtx, mockCtx) {
  if (!mockCtx || typeof mockCtx !== 'object') return
  for (const [key, val] of Object.entries(mockCtx)) {
    if (key === 'get' || key === 'inject' || key === 'on' || key === 'emit') continue
    if (val !== undefined && cordisCtx.get(key) !== val) {
      cordisCtx.provide(key, val)
    }
  }
}

function createCordisCtxWithMocks(mockCtx) {
  const cordisCtx = new Context()
  syncMocksToCordisCtx(cordisCtx, mockCtx)
  return cordisCtx
}

const DOMAIN_METHOD_MAP = {
  listApps: ['appCenterApps', 'listApps', false],
  getApp: ['appCenterApps', 'getApp', true],
  launchApp: ['appCenterApps', 'launchApp', true],
  quitApp: ['appCenterApps', 'quitApp', true],
  repackApp: ['appCenterApps', 'repackApp', true],
  deleteApp: ['appCenterApps', 'deleteApp', true],
  updateAppMeta: ['appCenterApps', 'updateAppMeta', true],
  updateCapabilities: ['appCenterApps', 'updateCapabilities', true],
  inspectInstallSource: ['appCenterApps', 'inspectInstallSource', true],
  confirmInstallApp: ['appCenterApps', 'confirmInstallApp', true],
  cancelInstallStaging: ['appCenterApps', 'cancelInstallStaging', true],
  checkAppUpdate: ['appCenterApps', 'checkAppUpdate', true],
  updateInstalledApp: ['appCenterApps', 'updateInstalledApp', true],
  listBuiltinApps: ['appCenterApps', 'listBuiltinApps', false],
  installBuiltinApp: ['appCenterApps', 'installBuiltinApp', true],
  pickLocalInstallPath: ['appCenterApps', 'pickLocalInstallPath', true],
  listExposedCapabilities: ['appCenterApps', 'listExposedCapabilities', true],
  getCapabilitySchema: ['appCenterApps', 'getCapabilitySchema', true],
  invokeCapability: ['appCenterApps', 'invokeCapability', true],

  startCreate: ['appCenterBuilds', 'startCreate', true],
  startIterate: ['appCenterBuilds', 'startIterate', true],
  getCreationPromptStatus: ['appCenterBuilds', 'getCreationPromptStatus', true],
  readVisualFile: ['appCenterBuilds', 'readVisualFile', true],
  getModelCatalog: ['appCenterBuilds', 'getModelCatalog', false],
  selectSessionModel: ['appCenterBuilds', 'selectSessionModel', true],
  listHiddenSessionIds: ['appCenterBuilds', 'listHiddenSessionIds', false],

  getHelperStatus: ['appCenterHelper', 'getHelperStatus', false],
  ensureHelperInstalled: ['appCenterHelper', 'ensureHelperInstalled', true],
  listHotkeys: ['appCenterHelper', 'listHotkeys', false],
  setHotkey: ['appCenterHelper', 'setHotkey', true],
  removeHotkey: ['appCenterHelper', 'removeHotkey', true],
  openAppFloating: ['appCenterHelper', 'openAppFloating', true],
  closeAppFloating: ['appCenterHelper', 'closeAppFloating', true],
  planHotkeyWorkflow: ['appCenterHelper', 'planHotkeyWorkflow', true],
  testHotkey: ['appCenterHelper', 'testHotkey', true],
  openHelperPermission: ['appCenterHelper', 'openHelperPermission', true],

  getState: ['appCenterSettings', 'getState', false],
  setMode: ['appCenterSettings', 'setMode', true],
  completeOnboarding: ['appCenterSettings', 'completeOnboarding', true],
  setPluginScopes: ['appCenterSettings', 'setPluginScopes', true],
  setAppModels: ['appCenterSettings', 'setAppModels', true],
  setLlmMaxConcurrency: ['appCenterSettings', 'setLlmMaxConcurrency', true],
  setDefaultCuaPolicy: ['appCenterSettings', 'setDefaultCuaPolicy', true],
  resolveApproval: ['appCenterSettings', 'resolveApproval', true],
  syncVoiceRemote: ['appCenterSettings', 'syncVoiceRemote', false],
  openPathInFinder: ['appCenterSettings', 'openPathInFinder', true],
  runDiagnostics: ['appCenterSettings', 'runDiagnostics', false],
  autoFixDiagnostics: ['appCenterSettings', 'autoFixDiagnostics', true],
  consumePendingNav: ['appCenterSettings', 'consumePendingNav', false],
}

function createTypertTestCaller(deps) {
  const cordisCtx = createCordisCtxWithMocks(deps.ctx)
  mountAppCenterServices(cordisCtx, {
    registry: deps.registry,
    permissions: deps.permissions,
    bridge: deps.bridge,
    helperManager: deps.helperManager,
    installer: deps.installer,
    liveActivity: deps.liveActivity,
    shellBinaryPath: deps.shellBinaryPath,
    skipCodesign: deps.skipCodesign,
    onPluginScopesChanged: deps.onPluginScopesChanged,
    openInFinder: deps.openInFinder,
    pickLocalInstallPath: deps.pickLocalInstallPath,
    quitRunningApp: deps.quitRunningApp,
    launchBundle: deps.launchBundle,
  })
  return async function callTypert(method, payload, signal, peer) {
    syncMocksToCordisCtx(cordisCtx, deps.ctx)
    const entry = DOMAIN_METHOD_MAP[method]
    if (!entry) {
      return {
        ok: false,
        error: { code: 'app-center/method-not-found', message: `Unknown method: ${method}`, details: { method } },
      }
    }
    const [serviceKey, fnName, takesPayload] = entry
    const callCtx = peer
      ? cordisCtx.extend({
          invocation: {
            request: { namespace: serviceKey, method: fnName, args: {} },
            service: serviceKey,
            peer,
            signal: signal ?? new AbortController().signal,
          },
        })
      : cordisCtx
    const svc = callCtx.get(serviceKey)
    try {
      const value = takesPayload
        ? await svc[fnName](payload, signal)
        : await svc[fnName](signal)
      return { ok: true, value }
    } catch (err) {
      const re = remoteErrorOf(err)
      if (re) {
        return { ok: false, error: { code: re.code, message: re.message, details: re.details } }
      }
      return {
        ok: false,
        error: {
          code: 'app-center/internal',
          message: err instanceof Error ? err.message : String(err),
          details: {},
        },
      }
    }
  }
}

const PLUGIN_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..')

function makeTempDirs(prefix = 'dsh-app-center-test-') {
  const base = mkdtempSync(join(tmpdir(), prefix))
  const dataDir = join(base, 'data')
  const applicationsDir = join(base, 'Applications')
  mkdirSync(dataDir, { recursive: true })
  mkdirSync(applicationsDir, { recursive: true })
  return {
    base,
    dataDir,
    applicationsDir,
    cleanup() {
      rmSync(base, { recursive: true, force: true })
    },
  }
}

function assertSignal(signal, label) {
  assert.ok(
    signal && typeof signal.throwIfAborted === 'function',
    `${label} must receive a real AbortSignal`,
  )
  signal.throwIfAborted()
}

function makeMockCtx() {
  const sessions = new Map()
  const prompts = []
  const schedules = []
  const cuaRuns = []
  const visualPresetRegistrations = []
  let seq = 1

  const LONG_ASSISTANT_REPLY =
    '这是一段完整的未截断助手回复，超过一百二十个字符，用于验证 /messages、/wait、/state 和 WebSocket 实时流式推送能够完整透传 DeepSeek Harness 的真实消息内容，而不会退化为 turnOutline.response 的截断摘要。'

  const ctx = {
    sessionController: {
      async create(req) {
        const id = `sess-${seq++}`
        sessions.set(id, {
          id,
          cwd: req.cwd,
          agentPreset: req.agentPreset,
          title: `Session ${id}`,
          running: true,
          updatedAt: Date.now(),
        })
        return { sessionId: id }
      },
      async rename({ sessionId, title }) {
        const s = sessions.get(sessionId)
        if (s) s.title = title
        return { ok: true }
      },
      async list(_request, signal) {
        assertSignal(signal, 'sessionController.list')
        return { items: Array.from(sessions.values()) }
      },
      async prompt(req, signal) {
        assertSignal(signal, 'sessionController.prompt')
        assert.ok(
          req.mode === 'queue' || req.mode === 'steer',
          `sessionController.prompt requires mode 'queue' | 'steer', got ${String(req.mode)}`,
        )
        prompts.push({ req })
        return { accepted: true, requestId: req.requestId }
      },
      async cancel({ sessionId }) {
        const s = sessions.get(sessionId)
        if (s) s.running = false
        return { cancelled: true }
      },
      async state({ sessionId }, signal) {
        assertSignal(signal, 'sessionController.state')
        const s = sessions.get(sessionId)
        return { running: Boolean(s?.running), title: s?.title ?? '' }
      },
      async projections({ sessionId }, signal) {
        assertSignal(signal, 'sessionController.projections')
        return {
          timeline: {
            trees: [
              {
                id: 'tree-1',
                tasks: [
                  { id: 't1', parent: null, title: '设计原型', status: 'done' },
                  { id: 't2', parent: null, title: '编写界面', status: 'active' },
                ],
              },
            ],
            activeTreeId: 'tree-1',
            error: null,
          },
          sessionId,
        }
      },
      async events(req, signal) {
        assertSignal(signal, 'sessionController.events')
        assert.equal(req.address?.kind, 'session', 'events requires address.kind === "session"')
        assert.ok(req.address?.sessionId, 'events requires address.sessionId')
        return {
          cursor: 2,
          hasMore: false,
          records: [
            {
              type: 'event',
              event: {
                type: 'user/message',
                seq: 1,
                data: { message: { content: [{ type: 'text', text: 'Hello agent' }] } },
              },
            },
            {
              type: 'event',
              event: {
                type: 'assistant/message',
                seq: 2,
                data: { message: { content: [{ type: 'text', text: LONG_ASSISTANT_REPLY }] } },
              },
            },
          ],
        }
      },
      async wait(req, signal) {
        assertSignal(signal, 'sessionController.wait')
        assert.ok(req.sessionId, 'wait requires sessionId')
        return {
          reason: 'idle',
          state: { running: false, cursor: 2 },
          output: {
            truncated: false,
            records: [
              {
                type: 'assistant/message',
                seq: 2,
                data: { message: { content: [{ type: 'text', text: LONG_ASSISTANT_REPLY }] } },
              },
            ],
          },
        }
      },
      async *follow(req, signal) {
        assertSignal(signal, 'sessionController.follow')
        assert.equal(req.address?.kind, 'session', 'follow requires address.kind === "session"')
        assert.equal(req.assistantStream, true, 'follow should request assistantStream: true')
        yield {
          type: 'snapshot',
          cursor: 1,
          records: [],
          projections: {},
          state: { running: true },
        }
        await new Promise((resolveWait) => {
          const t = setTimeout(resolveWait, 15)
          signal?.addEventListener('abort', () => {
            clearTimeout(t)
            resolveWait()
          })
        })
        if (!signal?.aborted) {
          yield {
            type: 'assistant-stream',
            frame: { type: 'chunk', chunk: { delta: 'stream-chunk-1' } },
          }
          yield {
            type: 'event',
            event: {
              type: 'assistant/message',
              seq: 2,
              data: { message: { content: [{ type: 'text', text: LONG_ASSISTANT_REPLY }] } },
            },
          }
        }
      },
      async *observeEvent(req, signal) {
        assertSignal(signal, 'sessionController.observeEvent')
        assert.equal(req.address?.kind, 'session', 'observeEvent requires address.kind === "session"')
        yield { type: 'ready' }
        yield { type: 'event', event: { kind: 'turn.started', sessionId: req.address.sessionId } }
      },
    },
    speechController: {
      catalog() {
        return { providers: [{ id: 'deepseek-stt', ready: true }] }
      },
      async transcribe(req, signal) {
        assertSignal(signal, 'speechController.transcribe')
        return { text: `transcribed(${req.audioBase64.length})`, provider: 'deepseek-stt' }
      },
    },
    textToSpeech: {
      resolve(req) {
        return { provider: 'deepseek-tts', text: req.text, voice: req.voice ?? 'default' }
      },
      async synthesize(_spec, signal) {
        assertSignal(signal, 'textToSpeech.synthesize')
        // 160 bytes of raw PCM16 silence
        return { audio: Buffer.alloc(160), sampleRate: 24000 }
      },
    },
    schedule: {
      async list() {
        return schedules
      },
      async create(req, _actor, signal) {
        assertSignal(signal, 'schedule.create')
        const item = { id: `sched-${schedules.length + 1}`, ...req }
        schedules.push(item)
        return item
      },
      async edit(req, _actor, signal) {
        assertSignal(signal, 'schedule.edit')
        assert.ok(typeof req.id === 'string' && req.id.length > 0, 'schedule.edit requires id')
        if (req.action === 'update') {
          assert.ok(
            req.patch && typeof req.patch === 'object' && Object.keys(req.patch).length > 0,
            'schedule.edit update requires non-empty patch',
          )
          const idx = schedules.findIndex((s) => s.id === req.id)
          if (idx >= 0) {
            schedules[idx] = { ...schedules[idx], ...req.patch }
            return schedules[idx]
          }
          return { id: req.id, ...req.patch }
        }
        if (req.action === 'delete') {
          const idx = schedules.findIndex((s) => s.id === req.id)
          if (idx >= 0) schedules.splice(idx, 1)
          return { id: req.id, deleted: true }
        }
        throw new Error(`Invalid ScheduleEditRequest action: ${String(req.action)}`)
      },
    },
    cuaAccess: {
      async runCode(code) {
        cuaRuns.push(code)
        return { executed: true, code }
      },
    },
    computerUse: {
      providerName: 'dsh-cua-macos',
    },
    skill: {
      list() {
        return [{ id: 'demo-skill', name: 'Demo Skill' }]
      },
    },
    mcpManager: {
      list() {
        return [{ name: 'demo-mcp', connected: true }]
      },
    },
    betterAskUser: {
      requireVisualForPreset(presetId, options) {
        visualPresetRegistrations.push({ presetId, options })
        return () => {}
      },
    },
    get(name) {
      return this[name]
    },
  }

  return { ctx, sessions, prompts, schedules, cuaRuns, visualPresetRegistrations }
}

test('AppRegistry: mode state, draft creation, 0600 tokens, capability toggles, session discovery', async () => {
  const dirs = makeTempDirs()
  try {
    const registry = new AppRegistry({
      dataDir: dirs.dataDir,
      applicationsDir: dirs.applicationsDir,
      pluginRoot: PLUGIN_ROOT,
    })

    assert.equal(registry.getMode(), null)
    registry.setMode('ordinary')
    assert.equal(registry.getMode(), 'ordinary')

    const draft = registry.createDraftApp({
      idea: '做一个番茄钟悬浮窗工具',
      name: 'Pomodoro Buddy',
      mode: 'ordinary',
    })
    assert.equal(draft.appId, 'pomodoro-buddy')
    assert.equal(draft.manifest.schemaVersion, 2)
    assert.ok(existsSync(join(draft.appDir, 'app.json')))
    assert.ok(existsSync(join(draft.appDir, 'ui/index.html')))
    assert.ok(existsSync(join(draft.appDir, 'ui/floating.html')))
    assert.ok(existsSync(join(draft.appDir, 'sdk/dsh-app-sdk.js')))

    const tokenStat = statSync(join(dirs.dataDir, 'tokens.json'))
    assert.equal(tokenStat.mode & 0o777, 0o600)
    assert.equal(registry.verifyToken(draft.appId, draft.appToken), true)
    assert.equal(registry.verifyToken(draft.appId, 'wrong-token'), false)

    const updated = registry.updateCapabilities(draft.appId, { stt: true, cua: true }, 'ask')
    assert.equal(updated.capabilities?.stt, true)
    assert.equal(updated.capabilities?.cua, true)
    assert.equal(updated.permissions?.cuaPolicy, 'ask')

    registry.tagSession('sess-build-1', draft.appId, 'build', 'app-center-ordinary')
    registry.tagSession('sess-run-1', draft.appId, 'runtime', 'ptc')
    const mockCtx = {
      sessionController: {
        async list(_req, signal) {
          assertSignal(signal, 'sessionController.list')
          return {
            items: [
              { id: 'sess-build-1', title: '创建会话', running: false, cwd: draft.appDir, updatedAt: 200 },
              { id: 'sess-run-1', title: '运行会话', running: true, cwd: draft.appDir, updatedAt: 300 },
              { id: 'sess-stat-1', title: '通过 stat 发现', running: false, updatedAt: 100 },
              { id: 'sess-other', title: '无关会话', running: false, cwd: '/tmp/unrelated', updatedAt: 400 },
            ],
          }
        },
      },
      sessionPersistence: {
        async stat(sid) {
          if (sid === 'sess-stat-1') return { header: { cwd: draft.appDir } }
          return null
        },
      },
      get(k) {
        return this[k]
      },
    }

    const detail = await registry.getAppDetail(draft.appId, mockCtx)
    assert.ok(detail)
    assert.equal(detail.sessions.build.length, 2)
    assert.equal(detail.sessions.runtime.length, 1)
    assert.equal(detail.app.runningSessionCount, 1)
    assert.ok(detail.app.iconSvg?.includes('<svg'))

    registry.deleteAppRecord(draft.appId, { removeFiles: true })
    assert.equal(registry.readManifest(draft.appId), null)
    assert.equal(registry.verifyToken(draft.appId, draft.appToken), false)
  } finally {
    dirs.cleanup()
  }
})

test('CapabilityBridge: HTTP auth, 0.4.0-rc.1 signals & schedule edit, attachments, WS streaming, tiered CUA approval', async () => {
  const dirs = makeTempDirs()
  const { ctx, prompts, cuaRuns } = makeMockCtx()
  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const permissions = new PermissionManager(registry, { approvalTimeoutMs: 5_000 })
  const bridge = new CapabilityBridge(ctx, registry, permissions, { wsPollIntervalMs: 50 })

  try {
    const status = await bridge.start()
    assert.equal(status.running, true)
    assert.ok(existsSync(status.runtimeFile))
    assert.equal(statSync(status.runtimeFile).mode & 0o777, 0o600)

    const draft = registry.createDraftApp({ idea: 'Bridge test app', name: 'Bridge Tester' })
    const headers = {
      Authorization: `Bearer ${draft.appToken}`,
      'X-DSH-App-Id': draft.appId,
      'Content-Type': 'application/json',
    }

    const healthRes = await fetch(`${status.httpUrl}/v1/health`)
    assert.equal(healthRes.status, 200)
    const healthJson = await healthRes.json()
    assert.equal(healthJson.ok, true)

    const unauthRes = await fetch(`${status.httpUrl}/v1/app/me`)
    assert.equal(unauthRes.status, 401)
    const meRes = await fetch(`${status.httpUrl}/v1/app/me`, { headers })
    assert.equal(meRes.status, 200)

    // Disabled capability returns 403
    const sttDenied = await fetch(`${status.httpUrl}/v1/stt/catalog`, { headers })
    assert.equal(sttDenied.status, 403)

    registry.updateCapabilities(draft.appId, {
      stt: true,
      tts: true,
      schedule: true,
      skills: true,
      mcp: true,
      cua: true,
    })

    // STT transcribe (with real AbortSignal enforcement)
    const sttRes = await fetch(`${status.httpUrl}/v1/stt/transcribe`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ wavBase64: Buffer.from('fake-wav').toString('base64') }),
    })
    assert.equal(sttRes.status, 200)
    const sttJson = await sttRes.json()
    assert.equal(sttJson.ok, true)

    // TTS wraps raw PCM16 as RIFF/WAVE (with AbortSignal enforcement)
    const ttsRes = await fetch(`${status.httpUrl}/v1/tts/synthesize`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ text: '你好 DSH' }),
    })
    assert.equal(ttsRes.status, 200)
    const ttsJson = await ttsRes.json()
    assert.equal(ttsJson.mimeType, 'audio/wav')
    const wavBytes = Buffer.from(ttsJson.audioBase64, 'base64')
    assert.equal(wavBytes.subarray(0, 4).toString('ascii'), 'RIFF')
    assert.equal(wavBytes.subarray(8, 12).toString('ascii'), 'WAVE')

    // Schedule CRUD strictly validated against ScheduleEditRequest discriminated union
    const schedCreate = await (
      await fetch(`${status.httpUrl}/v1/schedule/create`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ cron: '0 9 * * *', prompt: 'morning check' }),
      })
    ).json()
    assert.equal(schedCreate.ok, true)
    const schedId = schedCreate.result.id

    const schedUpd = await (
      await fetch(`${status.httpUrl}/v1/schedule/update`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ id: schedId, enabled: false }),
      })
    ).json()
    assert.equal(schedUpd.ok, true)

    const schedPatch = await (
      await fetch(`${status.httpUrl}/v1/schedule/${schedId}`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify({ enabled: true }),
      })
    ).json()
    assert.equal(schedPatch.ok, true)

    const schedDel = await (
      await fetch(`${status.httpUrl}/v1/schedule/${schedId}`, {
        method: 'DELETE',
        headers,
      })
    ).json()
    assert.equal(schedDel.ok, true)
    assert.equal(schedDel.result.deleted, true)

    // Agent session + prompt (with mode + attachments + AbortSignal) + state + WS streaming
    const sessCreate = await (
      await fetch(`${status.httpUrl}/v1/agent/sessions`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ preset: 'ptc', title: 'Runtime Chat' }),
      })
    ).json()
    assert.equal(sessCreate.ok, true)
    const sessionId = sessCreate.sessionId
    assert.equal(registry.getSessionTag(sessionId)?.role, 'runtime')

    const promptRes = await (
      await fetch(`${status.httpUrl}/v1/agent/sessions/${sessionId}/prompt`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          text: 'Hello agent',
          attachments: [{ type: 'image', url: 'data:image/png;base64,AA==' }],
        }),
      })
    ).json()
    assert.equal(promptRes.ok, true)
    assert.equal(prompts.at(-1)?.req.mode, 'queue')
    assert.equal(prompts.at(-1)?.req.content.length, 2)

    const stateRes = await (
      await fetch(`${status.httpUrl}/v1/agent/sessions/${sessionId}/state`, { headers })
    ).json()
    assert.equal(stateRes.ok, true)
    assert.equal(stateRes.state.running, true)
    assert.ok(stateRes.lastAssistantText.length > 80, '/state should include untruncated lastAssistantText')

    // GET /v1/agent/sessions/:id/messages returns full untruncated messages
    const messagesRes = await (
      await fetch(`${status.httpUrl}/v1/agent/sessions/${sessionId}/messages?maxMessages=20`, { headers })
    ).json()
    assert.equal(messagesRes.ok, true)
    assert.equal(messagesRes.messages.length, 2)
    assert.equal(messagesRes.messages[0].role, 'user')
    assert.equal(messagesRes.messages[1].role, 'assistant')
    assert.ok(messagesRes.lastAssistantText.length > 80)

    // POST /v1/agent/sessions/:id/wait returns full untruncated replyText
    const waitRes = await (
      await fetch(`${status.httpUrl}/v1/agent/sessions/${sessionId}/wait`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ timeoutMs: 5000 }),
      })
    ).json()
    assert.equal(waitRes.ok, true)
    assert.equal(waitRes.reason, 'idle')
    assert.equal(waitRes.replyText, messagesRes.lastAssistantText)

    // WebSocket /ws connect via controller.follow: receives ready + subscribed + state + snapshot + delta + event + message + pong
    const wsUrl = `${status.wsUrl}?appId=${encodeURIComponent(draft.appId)}&token=${encodeURIComponent(draft.appToken)}&sessionId=${encodeURIComponent(sessionId)}`
    const received = []
    await new Promise((resolveWs, rejectWs) => {
      const ws = new WebSocket(wsUrl)
      const timeout = setTimeout(() => {
        ws.close()
        rejectWs(new Error(`WS timed out; received=${JSON.stringify(received)}`))
      }, 4_000)
      ws.addEventListener('open', () => {
        ws.send(JSON.stringify({ type: 'subscribe', sessionId }))
        ws.send(JSON.stringify({ type: 'ping' }))
      })
      ws.addEventListener('message', (ev) => {
        const parsed = JSON.parse(String(ev.data))
        received.push(parsed)
        const types = new Set(received.map((m) => m.type))
        if (
          types.has('ready') &&
          types.has('subscribed') &&
          types.has('state') &&
          types.has('snapshot') &&
          types.has('delta') &&
          types.has('event') &&
          types.has('message') &&
          types.has('pong')
        ) {
          clearTimeout(timeout)
          ws.close()
          resolveWs()
        }
      })
      ws.addEventListener('error', (err) => {
        clearTimeout(timeout)
        rejectWs(err)
      })
    })
    assert.equal(received.filter((m) => m.type === 'state').length, 1, 'idempotent subscribe must not duplicate state push')
    assert.equal(received.find((m) => m.type === 'delta')?.text, 'stream-chunk-1')
    assert.ok(received.find((m) => m.type === 'message')?.text.length > 80)

    // High-risk CUA tiered approval flow
    const cuaCall1 = fetch(`${status.httpUrl}/v1/cua/run`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ action: 'cua_run_code', code: 'click(100, 200)' }),
    })
    await new Promise((r) => setTimeout(r, 30))
    const pending1 = permissions.listPendingApprovals()
    assert.equal(pending1.length, 1)
    permissions.resolveApproval(pending1[0].approvalId, 'allow_once')
    assert.equal((await cuaCall1).status, 200)
    assert.equal(cuaRuns.length, 1)

    const cuaCall2 = fetch(`${status.httpUrl}/v1/cua/run`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ action: 'cua_run_code', code: 'type("nope")' }),
    })
    await new Promise((r) => setTimeout(r, 30))
    permissions.resolveApproval(permissions.listPendingApprovals()[0].approvalId, 'deny')
    assert.equal((await cuaCall2).status, 403)

    const cuaCall3 = fetch(`${status.httpUrl}/v1/cua/run`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ action: 'cua_run_code', code: 'screenshot()' }),
    })
    await new Promise((r) => setTimeout(r, 30))
    permissions.resolveApproval(permissions.listPendingApprovals()[0].approvalId, 'allow_always')
    assert.equal((await cuaCall3).status, 200)

    const cuaRes4 = await fetch(`${status.httpUrl}/v1/cua/run`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ action: 'cua_run_code', code: 'auto_allowed()' }),
    })
    assert.equal(cuaRes4.status, 200)
    assert.equal(permissions.listPendingApprovals().length, 0)
  } finally {
    permissions.dispose()
    await bridge.stop()
    assert.equal(existsSync(join(dirs.dataDir, 'runtime.json')), false)
    dirs.cleanup()
  }
})

test('visual-files: safe reading and path traversal / symlink / extension / size protection', () => {
  const dirs = makeTempDirs()
  try {
    const appDir = join(dirs.dataDir, 'apps', 'demo-app')
    const protoDir = join(appDir, 'prototypes')
    mkdirSync(protoDir, { recursive: true })
    const validHtml = join(protoDir, 'option-a.html')
    writeFileSync(validHtml, '<!doctype html><h1>Option A</h1>', 'utf8')

    const ok = readVisualHtmlFile({
      visualPath: 'prototypes/option-a.html',
      sessionCwd: appDir,
      dataDir: dirs.dataDir,
    })
    assert.ok(ok.html.includes('Option A'))

    const outsideHtml = join(dirs.base, 'secret.html')
    writeFileSync(outsideHtml, '<h1>Secret</h1>', 'utf8')
    assert.throws(
      () =>
        readVisualHtmlFile({
          visualPath: '../../../secret.html',
          sessionCwd: appDir,
          dataDir: dirs.dataDir,
        }),
      /Access denied/,
    )

    const symlinkPath = join(protoDir, 'escape.html')
    symlinkSync(outsideHtml, symlinkPath)
    assert.throws(
      () =>
        readVisualHtmlFile({
          visualPath: 'prototypes/escape.html',
          sessionCwd: appDir,
          dataDir: dirs.dataDir,
        }),
      /Access denied/,
    )

    const jsPath = join(protoDir, 'evil.js')
    writeFileSync(jsPath, 'alert(1)', 'utf8')
    assert.throws(
      () =>
        readVisualHtmlFile({
          visualPath: 'prototypes/evil.js',
          sessionCwd: appDir,
          dataDir: dirs.dataDir,
        }),
      /Only \.html\/\.htm/,
    )

    const bigPath = join(protoDir, 'huge.html')
    writeFileSync(bigPath, 'a'.repeat(260 * 1024), 'utf8')
    assert.throws(
      () =>
        readVisualHtmlFile({
          visualPath: 'prototypes/huge.html',
          sessionCwd: appDir,
          dataDir: dirs.dataDir,
        }),
      /exceeds size limit/,
    )
  } finally {
    dirs.cleanup()
  }
})

test('Packager: normalizes 36x36 SVG to 1024px full-bleed, assembles signed .app bundle, and passes codesign --verify', () => {
  // SVG full-bleed normalization checks (both with and without viewBox)
  const smallSvgNoVb = '<svg width="36" height="36" fill="none"><rect width="36" height="36"/></svg>'
  const norm1 = normalizeSvgForIcon(smallSvgNoVb)
  assert.ok(norm1.includes('viewBox="0 0 36 36"'))
  assert.ok(norm1.includes('width="1024"'))
  assert.ok(norm1.includes('height="1024"'))
  assert.ok(norm1.includes('preserveAspectRatio="xMidYMid meet"'))

  const smallSvgWithVb = '<svg viewBox="0 0 24 24" width="24px" height="24px"><circle cx="12" cy="12" r="10"/></svg>'
  const norm2 = normalizeSvgForIcon(smallSvgWithVb)
  assert.ok(norm2.includes('viewBox="0 0 24 24"'))
  assert.ok(norm2.includes('width="1024"'))
  assert.ok(norm2.includes('height="1024"'))

  const dirs = makeTempDirs()
  try {
    const registry = new AppRegistry({
      dataDir: dirs.dataDir,
      applicationsDir: dirs.applicationsDir,
      pluginRoot: PLUGIN_ROOT,
    })
    const draft = registry.createDraftApp({ idea: 'Signed test app', name: 'Tray Notes' })

    const trayPlist = buildInfoPlist({
      manifest: {
        ...draft.manifest,
        runtime: {
          type: 'native-shell',
          window: { showOnLaunch: false },
          tray: { enabled: true },
        },
      },
      executableName: 'tray-notes',
    })
    assert.ok(trayPlist.includes('<key>LSUIElement</key>'))

    const shellBin = join(PLUGIN_ROOT, 'native/bin/dsh-app-shell')
    assert.ok(existsSync(shellBin), 'native/bin/dsh-app-shell must exist')

    const packed = packageApp(draft.appDir, draft.manifest, draft.appToken, {
      applicationsDir: dirs.applicationsDir,
      pluginRoot: PLUGIN_ROOT,
      shellBinaryPath: shellBin,
    })

    assert.equal(packed.signed, true)
    assert.equal(packed.iconGenerated, true)
    assert.ok(existsSync(join(packed.bundlePath, 'Contents/MacOS', packed.executableName)))
    assert.ok(existsSync(join(packed.bundlePath, 'Contents/Info.plist')))
    assert.ok(existsSync(join(packed.bundlePath, 'Contents/Resources/AppIcon.icns')))
    assert.ok(existsSync(join(packed.bundlePath, 'Contents/Resources/app-runtime.json')))
    assert.equal(
      statSync(join(packed.bundlePath, 'Contents/Resources/app-runtime.json')).mode & 0o777,
      0o600,
    )

    const verify = spawnSync('/usr/bin/codesign', ['--verify', '--deep', '--strict', packed.bundlePath], {
      encoding: 'utf8',
    })
    assert.equal(verify.status, 0, `codesign verify failed: ${verify.stderr}`)

    assert.throws(() => uninstallBundle('/Applications/Safari.app', dirs.applicationsDir), /Refusing/)
    assert.equal(uninstallBundle(packed.bundlePath, dirs.applicationsDir), true)
    assert.equal(existsSync(packed.bundlePath), false)
  } finally {
    dirs.cleanup()
  }
})

test('RPC dispatcher & Cordis apply: strict 0.4.0-rc.1 Typert Remote envelope, owner guard, domain services, and betterAskUser hook', async () => {
  const dirs = makeTempDirs()
  const { ctx, visualPresetRegistrations } = makeMockCtx()
  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const permissions = new PermissionManager(registry)
  const bridge = new CapabilityBridge(ctx, registry, permissions)

  try {
    await bridge.start()
    const rpc = createTypertTestCaller({ ctx, registry, permissions, bridge })
    const owner = { principal: { kind: 'owner' } }
    const guest = { principal: { kind: 'guest' } }
    const signal = new AbortController().signal

    // Non-owner rejected with structured RemoteError on mutating Typert calls
    const forbidden = await rpc('setMode', { mode: 'professional' }, signal, guest)
    assert.equal(forbidden.ok, false)
    assert.equal(forbidden.error.code, 'app-center/forbidden')
    assert.equal(typeof forbidden.error.message, 'string')
    assert.equal(typeof forbidden.error.details, 'object')

    // setMode + getState return { ok: true, value }
    const setRes = await rpc('setMode', { mode: 'professional' }, signal, owner)
    assert.equal(setRes.ok, true)
    assert.equal(setRes.value.mode, 'professional')

    const stateRes = await rpc('getState', {}, signal, owner)
    assert.equal(stateRes.ok, true)
    assert.equal(stateRes.value.mode, 'professional')
    assert.equal(stateRes.value.speechAvailable, true)
    assert.equal(stateRes.value.defaultCuaPolicy, 'ask')
    assert.equal(stateRes.value.paths.appsDir, registry.appsDir)
    assert.equal(stateRes.value.paths.applicationsDir, registry.applicationsDir)
    assert.equal(stateRes.value.voice.sttAvailable, true)
    assert.equal(stateRes.value.voice.ttsAvailable, true)

    // startCreate -> creates draft app + build session with preset
    const createRes = await rpc(
      'startCreate',
      { idea: '剪贴板历史管理器', name: 'ClipVault' },
      signal,
      owner,
    )
    assert.equal(createRes.ok, true)
    assert.equal(createRes.value.presetId, 'app-center-professional')

    // getCreationPromptStatus returns timeline projection + initialPrompt + title + appName
    const statusRes = await rpc(
      'getCreationPromptStatus',
      { sessionId: createRes.value.sessionId },
      signal,
      owner,
    )
    assert.equal(statusRes.ok, true)
    assert.equal(statusRes.value.running, true)
    assert.equal(statusRes.value.timeline?.trees.length, 1)
    assert.equal(statusRes.value.appName, 'ClipVault')
    assert.equal(statusRes.value.initialPrompt, '剪贴板历史管理器')
    assert.ok(statusRes.value.title?.includes('ClipVault'))

    // getState exposes activeBuilds for running build sessions
    const activeState = await rpc('getState', {}, signal, owner)
    assert.equal(activeState.ok, true)
    assert.equal(activeState.value.activeBuilds?.length, 1)
    assert.equal(activeState.value.activeBuilds?.[0].appId, createRes.value.appId)
    assert.equal(activeState.value.activeBuilds?.[0].initialPrompt, '剪贴板历史管理器')

    // repackApp({ relaunch: true }) quits old instance, repacks, and relaunches
    const quitCalls = []
    const launchCalls = []
    const relaunchRpc = createTypertTestCaller({
      ctx,
      registry,
      permissions,
      bridge,
      quitRunningApp: (appId, bundlePath) => quitCalls.push({ appId, bundlePath }),
      launchBundle: (bundlePath) => {
        launchCalls.push(bundlePath)
        return { bundlePath, launched: true }
      },
    })
    const relaunchRes = await relaunchRpc(
      'repackApp',
      { appId: createRes.value.appId, relaunch: true },
      signal,
      owner,
    )
    assert.equal(relaunchRes.ok, true)
    assert.equal(relaunchRes.value.signed, true)
    assert.equal(relaunchRes.value.relaunched, true)
    assert.equal(quitCalls.length, 1)
    assert.equal(launchCalls.length, 1)

    // readVisualFile via RPC
    const protoDir = join(createRes.value.appDir, 'prototypes')
    mkdirSync(protoDir, { recursive: true })
    writeFileSync(join(protoDir, 'p1.html'), '<p>Preview 1</p>', 'utf8')
    const visRes = await rpc(
      'readVisualFile',
      { sessionId: createRes.value.sessionId, visualPath: 'prototypes/p1.html' },
      signal,
      owner,
    )
    assert.equal(visRes.ok, true)
    assert.ok(visRes.value.html.includes('Preview 1'))

    // repackApp + deleteApp
    const repackRes = await rpc('repackApp', { appId: createRes.value.appId }, signal, owner)
    assert.equal(repackRes.ok, true)
    assert.equal(repackRes.value.signed, true)
    assert.ok(existsSync(repackRes.value.bundlePath))

    const delRes = await rpc(
      'deleteApp',
      { appId: createRes.value.appId, removeFiles: true },
      signal,
      owner,
    )
    assert.equal(delRes.ok, true)
    assert.equal(existsSync(repackRes.value.bundlePath), false)

    // Verify apply(ctx) binds betterAskUser visual-required hooks for both presets & disposes cleanly
    const prevEnv = process.env.DSH_APP_CENTER_DIR
    process.env.DSH_APP_CENTER_DIR = join(dirs.base, 'apply-test-data')
    const applyCtx = createCordisCtxWithMocks(ctx)
    await applyCtx.plugin({ name: 'dsh-app-center', apply })
    assert.deepEqual(
      visualPresetRegistrations.map((r) => r.presetId),
      ['app-center-ordinary', 'app-center-professional'],
    )
    await applyCtx.fiber.dispose()
    if (prevEnv === undefined) delete process.env.DSH_APP_CENTER_DIR
    else process.env.DSH_APP_CENTER_DIR = prevEnv
  } finally {
    permissions.dispose()
    await bridge.stop()
    dirs.cleanup()
  }
})

test('cordis.patch.yml & cross-plugin module resolution: presets valid and sibling plugins resolve cleanly', () => {
  const patchText = readFileSync(join(PLUGIN_ROOT, 'cordis.patch.yml'), 'utf8').replace(/^\s*#.*$/gm, '')
  assert.ok(patchText.includes('id: preset-app-center-ordinary'))
  assert.ok(patchText.includes('id: preset-app-center-professional'))
  assert.equal((patchText.match(/dsh-better-ask-user\/visual-mode/g) || []).length, 2)
  assert.equal((patchText.match(/@deepseek-ai\/dsh-tool-registry-ptc/g) || []).length, 2)
  assert.equal((patchText.match(/@deepseek-ai\/dsh-tool-todo/g) || []).length, 2)
  assert.equal((patchText.match(/@deepseek-ai\/dsh-tool-goal/g) || []).length, 2)
  assert.equal(patchText.includes('tool-schedule'), false)
  assert.equal(patchText.includes('dsh-plan-mode'), false)

  // Verify Cordis can resolve all cross-plugin specifiers + bundled uiux-design skill
  const req = createRequire(join(PLUGIN_ROOT, 'package.json'))
  assert.ok(existsSync(req.resolve('dsh-better-ptc')))
  assert.ok(existsSync(req.resolve('dsh-better-ask-user')))
  assert.ok(existsSync(req.resolve('dsh-better-ask-user/visual-mode')))
  assert.ok(existsSync(req.resolve('@changfenhuang/dsh-genui')))
  assert.ok(existsSync(join(PLUGIN_ROOT, 'skills', 'uiux-design', 'SKILL.md')))
  assert.equal(
    (patchText.match(/resolve\('dsh-app-center\/package\.json'\)\), 'skills'\)/g) || []).length,
    2,
  )
})

test('ensureRemoteVoiceCapabilities: switches STT/TTS to remote deepseek-asr/deepseek-tts, no-ops when already remote, and passes strict Cordis proxy', async () => {
  const sttConfigureCalls = []
  const settingsUpdates = []

  function makeStrictVoiceCtx(services) {
    const core = {
      get(name) {
        return services[name]
      },
      inject(deps, cb) {
        if (deps.every((d) => services[d] !== undefined)) {
          cb(makeStrictVoiceCtx(services))
        }
      },
    }
    return new Proxy(core, {
      get(target, prop, receiver) {
        if (typeof prop === 'symbol' || prop in target) return Reflect.get(target, prop, receiver)
        throw new Error(`cannot get property "${String(prop)}" without inject`)
      },
    })
  }

  // Case 1: STT on 'auto' / 'sensevoice-local' and TTS on non-remote -> switches both to deepseek-asr & deepseek-tts
  const ctx1 = makeStrictVoiceCtx({
    speechController: {
      catalog() {
        return {
          providers: [{ id: 'deepseek-asr' }, { id: 'sensevoice-local' }],
          selection: { mode: 'auto', providerId: 'sensevoice-local', language: 'auto' },
        }
      },
      async configure(patch) {
        sttConfigureCalls.push(patch)
      },
    },
    textToSpeech: {
      entryId: 'text-to-speech',
      snapshot() {
        return {
          providers: [{ id: 'deepseek-tts' }, { id: 'local-tts' }],
          selected: 'local-tts',
        }
      },
    },
    settings: {
      async update(entryId, patch) {
        settingsUpdates.push({ entryId, patch })
      },
    },
  })

  const res1 = await ensureRemoteVoiceCapabilities(ctx1)
  assert.equal(res1.stt, 'configured')
  assert.equal(res1.tts, 'configured')
  assert.deepEqual(res1.errors, [])
  assert.deepEqual(sttConfigureCalls, [{ providerId: REMOTE_STT_PROVIDER_ID }])
  assert.deepEqual(settingsUpdates, [
    { entryId: 'text-to-speech', patch: { defaultProvider: REMOTE_TTS_PROVIDER_ID } },
  ])

  // Case 2: Already explicitly on deepseek-asr & deepseek-tts -> clean no-op
  const sttCallsBefore = sttConfigureCalls.length
  const ttsCallsBefore = settingsUpdates.length
  const ctx2 = makeStrictVoiceCtx({
    speechController: {
      catalog() {
        return {
          providers: [{ id: 'deepseek-asr' }, { id: 'sensevoice-local' }],
          selection: { mode: 'explicit', providerId: 'deepseek-asr', language: 'auto' },
        }
      },
      async configure(patch) {
        sttConfigureCalls.push(patch)
      },
    },
    textToSpeech: {
      entryId: 'text-to-speech',
      snapshot() {
        return {
          providers: [{ id: 'deepseek-tts' }],
          selected: 'deepseek-tts',
        }
      },
    },
    settings: {
      async update(entryId, patch) {
        settingsUpdates.push({ entryId, patch })
      },
    },
  })

  const res2 = await ensureRemoteVoiceCapabilities(ctx2)
  assert.equal(res2.stt, 'already-remote')
  assert.equal(res2.tts, 'already-remote')
  assert.equal(sttConfigureCalls.length, sttCallsBefore)
  assert.equal(settingsUpdates.length, ttsCallsBefore)

  // Case 3: Services absent -> graceful 'missing' without throwing
  const res3 = await ensureRemoteVoiceCapabilities(makeStrictVoiceCtx({}))
  assert.equal(res3.stt, 'missing')
  assert.equal(res3.tts, 'missing')
  assert.equal(res3.voice.sttAvailable, false)
  assert.equal(res3.voice.ttsAvailable, false)
  const v3 = await getVoiceStatus(makeStrictVoiceCtx({}))
  assert.equal(v3.sttIsRemote, false)
  assert.equal(v3.ttsIsRemote, false)
})

test('Settings Center Host support: formFactor/primaryShortcut, defaultCuaPolicy enforcement, syncVoiceRemote, and openPathInFinder whitelist', async () => {
  const dirs = makeTempDirs()
  const { ctx } = makeMockCtx()
  let sttMode = 'auto'
  let sttProvider = 'sensevoice-local'
  ctx.speechController = {
    catalog() {
      return {
        providers: [{ id: 'deepseek-asr' }, { id: 'sensevoice-local' }],
        selection: { mode: sttMode, providerId: sttProvider, language: 'auto' },
      }
    },
    async configure(patch) {
      if (patch.providerId) {
        sttMode = 'explicit'
        sttProvider = patch.providerId
      }
    },
    async transcribe(req, signal) {
      assertSignal(signal, 'speechController.transcribe')
      return { text: `ok(${req.audioBase64.length})` }
    },
  }
  ctx.textToSpeech.snapshot = () => ({
    providers: [{ id: 'deepseek-tts' }],
    selected: 'deepseek-tts',
  })

  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const permissions = new PermissionManager(registry, { approvalTimeoutMs: 500 })
  const bridge = new CapabilityBridge(ctx, registry, permissions)
  const openedPaths = []

  try {
    await bridge.start()
    const rpc = createTypertTestCaller({
      ctx,
      registry,
      permissions,
      bridge,
      openInFinder: async (targetPath, reveal) => {
        openedPaths.push({ targetPath, reveal })
      },
    })
    const owner = { principal: { kind: 'owner' } }
    const sig = new AbortController().signal

    // 1. formFactor & primaryShortcut derivation
    const trayApp = registry.createDraftApp({ idea: 'Menu bar timer', name: 'QuietTimer' })
    registry.writeManifest(trayApp.appId, {
      ...trayApp.manifest,
      runtime: {
        type: 'native-shell',
        entry: 'ui/index.html',
        window: { showOnLaunch: false },
        tray: { enabled: true },
        hotkeys: [{ id: 'toggle', shortcut: 'opt+space' }],
      },
      capabilities: { agent: false, cua: true, workspace: true },
    })

    const floatApp = registry.createDraftApp({ idea: 'Quick voice note', name: 'VoiceFloat' })
    registry.writeManifest(floatApp.appId, {
      ...floatApp.manifest,
      runtime: {
        type: 'native-shell',
        entry: 'ui/index.html',
        window: { showOnLaunch: true },
        floating: { enabled: true, shortcut: 'cmd+shift+space' },
      },
    })

    const listRes = await rpc('listApps', {}, sig, owner)
    assert.equal(listRes.ok, true)
    const traySummary = listRes.value.apps.find((a) => a.id === trayApp.appId)
    const floatSummary = listRes.value.apps.find((a) => a.id === floatApp.appId)
    assert.equal(traySummary?.formFactor, 'tray')
    assert.equal(traySummary?.primaryShortcut, 'opt+space')
    assert.equal(floatSummary?.formFactor, 'floating')
    assert.equal(floatSummary?.primaryShortcut, 'cmd+shift+space')

    // 2. setDefaultCuaPolicy persists without clobbering mode, and PermissionManager denies CUA immediately when 'deny'
    await rpc('setMode', { mode: 'ordinary' }, sig, owner)
    const setDeny = await rpc('setDefaultCuaPolicy', { policy: 'deny' }, sig, owner)
    assert.equal(setDeny.ok, true)
    assert.equal(setDeny.value.defaultCuaPolicy, 'deny')
    assert.equal(registry.getMode(), 'ordinary')

    const deniedVerdict = await permissions.authorize({
      appId: trayApp.appId,
      capability: 'cua',
      action: 'click',
      summary: 'test deny',
    })
    assert.equal(deniedVerdict.allowed, false)
    assert.equal(deniedVerdict.status, 403)
    assert.equal(permissions.listPendingApprovals().length, 0)

    // Per-app explicit allow_always still overrides global default 'deny'
    registry.setCuaPolicy(trayApp.appId, 'allow_always')
    const allowedVerdict = await permissions.authorize({
      appId: trayApp.appId,
      capability: 'cua',
      action: 'click',
      summary: 'test allow_always override',
    })
    assert.equal(allowedVerdict.allowed, true)

    // 3. syncVoiceRemote switches STT to deepseek-asr and returns fresh VoiceStatusInfo
    const beforeVoice = await rpc('getState', {}, sig, owner)
    assert.equal(beforeVoice.ok, true)
    assert.equal(beforeVoice.value.voice.sttIsRemote, false)
    assert.equal(beforeVoice.value.voice.ttsIsRemote, true)

    const synced = await rpc('syncVoiceRemote', {}, sig, owner)
    assert.equal(synced.ok, true)
    assert.equal(synced.value.voice.sttProvider, 'deepseek-asr')
    assert.equal(synced.value.voice.sttIsRemote, true)
    assert.equal(synced.value.voice.ttsProvider, 'deepseek-tts')
    assert.equal(synced.value.voice.ttsIsRemote, true)

    // 4. openPathInFinder whitelists only appsDir / applicationsDir / registered appDir / installed bundle
    const openApps = await rpc('openPathInFinder', { target: 'appsDir' }, sig, owner)
    assert.equal(openApps.ok, true)
    assert.equal(openApps.value.path, registry.appsDir)

    const openInst = await rpc('openPathInFinder', { target: 'applicationsDir' }, sig, owner)
    assert.equal(openInst.ok, true)
    assert.equal(openInst.value.path, registry.applicationsDir)

    const openAppDir = await rpc('openPathInFinder', { target: 'appDir', appId: trayApp.appId }, sig, owner)
    assert.equal(openAppDir.ok, true)
    assert.equal(openAppDir.value.path, trayApp.appDir)

    // Uninstalled bundle returns clean error; invalid target returns bad-request; arbitrary path rejected
    const missingBundle = await rpc('openPathInFinder', { target: 'bundle', appId: trayApp.appId }, sig, owner)
    assert.equal(missingBundle.ok, false)
    const badTarget = await rpc('openPathInFinder', { target: '/etc/passwd' }, sig, owner)
    assert.equal(badTarget.ok, false)
    assert.equal(openedPaths.length, 3)
  } finally {
    permissions.dispose()
    await bridge.stop()
    dirs.cleanup()
  }
})

test('Cordis 4 strict-inject proxy regression: zero undeclared ctx.<prop> accesses across apply, RPC, and Bridge', async () => {
  const dirs = makeTempDirs()
  const { ctx: backing, visualPresetRegistrations } = makeMockCtx()
  const cordisCtx = new Context()
  cordisCtx.plugin(TypertRegistry)
  cordisCtx.provide('sessionController', backing.sessionController)
  cordisCtx.provide('speechController', backing.speechController)
  cordisCtx.provide('textToSpeech', backing.textToSpeech)
  cordisCtx.provide('schedule', backing.schedule)
  cordisCtx.provide('computerUse', backing.computerUse)
  cordisCtx.provide('cuaAccess', backing.cuaAccess)
  cordisCtx.provide('skill', backing.skill)
  cordisCtx.provide('mcpManager', backing.mcpManager)
  cordisCtx.provide('betterAskUser', backing.betterAskUser)

  const prevDataDir = process.env.DSH_APP_CENTER_DIR
  const prevAppsDir = process.env.DSH_APP_CENTER_APPLICATIONS_DIR
  process.env.DSH_APP_CENTER_DIR = dirs.dataDir
  process.env.DSH_APP_CENTER_APPLICATIONS_DIR = dirs.applicationsDir

  try {
    // 1. apply(cordisCtx) mounts all 4 TypertRemoteServices + ctx.appCenter + TYPERT cleanly
    await cordisCtx.plugin({ name: 'dsh-app-center', apply })
    assert.ok(cordisCtx.get('appCenter'), 'ctx.appCenter facade must be mounted')
    assert.ok(cordisCtx.get('appCenterApps'), 'ctx.appCenterApps must be mounted')
    assert.ok(cordisCtx.get('appCenterBuilds'), 'ctx.appCenterBuilds must be mounted')
    assert.ok(cordisCtx.get('appCenterHelper'), 'ctx.appCenterHelper must be mounted')
    assert.ok(cordisCtx.get('appCenterSettings'), 'ctx.appCenterSettings must be mounted')
    assert.ok(
      cordisCtx.typert.getPackage('dsh-app-center', 'host'),
      'TYPERT package must register in ctx.typert',
    )
    assert.deepEqual(
      visualPresetRegistrations.map((r) => r.presetId),
      ['app-center-ordinary', 'app-center-professional'],
    )

    // Wait briefly for bridge.start() to write runtime.json
    const runtimePath = join(dirs.dataDir, 'runtime.json')
    for (let i = 0; i < 40 && !existsSync(runtimePath); i += 1) {
      await new Promise((r) => setTimeout(r, 25))
    }
    assert.ok(existsSync(runtimePath), 'CapabilityBridge must start cleanly under real Cordis 4 context')
    const runtime = JSON.parse(readFileSync(runtimePath, 'utf8'))

    // 2. Exercise Typert services directly (including missing optional services!)
    const stateVal = await cordisCtx.get('appCenterSettings').getState()
    assert.equal(stateVal.speechAvailable, true)

    const created = await cordisCtx.get('appCenterBuilds').startCreate({ idea: '严格注入测试', name: 'StrictApp' })
    assert.ok(created.sessionId)

    const status = await cordisCtx.get('appCenterBuilds').getCreationPromptStatus({ sessionId: created.sessionId })
    assert.equal(typeof status.running, 'boolean')

    // 3. Exercise Bridge HTTP routes (including /v1/health which probes missing optional services!)
    const health = await (await fetch(`${runtime.httpUrl}/v1/health`)).json()
    assert.equal(health.ok, true)
    assert.equal(health.services.agent, true)
    assert.equal(health.services.skills, true)
  } finally {
    await cordisCtx.fiber.dispose()
    await new Promise((r) => setTimeout(r, 30))
    if (prevDataDir === undefined) delete process.env.DSH_APP_CENTER_DIR
    else process.env.DSH_APP_CENTER_DIR = prevDataDir
    if (prevAppsDir === undefined) delete process.env.DSH_APP_CENTER_APPLICATIONS_DIR
    else process.env.DSH_APP_CENTER_APPLICATIONS_DIR = prevAppsDir
    dirs.cleanup()
  }
})

test('Typert contribution registers reactively when ctx.typert mounts after dsh-app-center', async () => {
  const dirs = makeTempDirs()
  const { ctx: backing } = makeMockCtx()
  const cordisCtx = new Context()
  cordisCtx.provide('sessionController', backing.sessionController)

  const prevDataDir = process.env.DSH_APP_CENTER_DIR
  const prevAppsDir = process.env.DSH_APP_CENTER_APPLICATIONS_DIR
  process.env.DSH_APP_CENTER_DIR = dirs.dataDir
  process.env.DSH_APP_CENTER_APPLICATIONS_DIR = dirs.applicationsDir

  try {
    // Mount dsh-app-center BEFORE TypertRegistry
    await cordisCtx.plugin({ name: 'dsh-app-center', apply })
    assert.equal(cordisCtx.get('typert'), undefined)
    assert.ok(cordisCtx.get('appCenterSettings'))

    // Once TypertRegistry mounts, ctx.inject(['typert']) registers TYPERT atomically
    await cordisCtx.plugin(TypertRegistry)
    const pkg = cordisCtx.typert.getPackage('dsh-app-center', 'host')
    assert.ok(pkg, 'dsh-app-center host Typert package must register once typert mounts')
    assert.ok(cordisCtx.typert.local.get('appCenterSettings/getState'))
    assert.ok(cordisCtx.typert.local.get('appCenterSettings/watchEvents'))
  } finally {
    await cordisCtx.fiber.dispose()
    await new Promise((r) => setTimeout(r, 30))
    if (prevDataDir === undefined) delete process.env.DSH_APP_CENTER_DIR
    else process.env.DSH_APP_CENTER_DIR = prevDataDir
    if (prevAppsDir === undefined) delete process.env.DSH_APP_CENTER_APPLICATIONS_DIR
    else process.env.DSH_APP_CENTER_APPLICATIONS_DIR = prevAppsDir
    dirs.cleanup()
  }
})

test('Live-test Host fixes: subagent exclusion + activeSubagents count, LiveActivityTracker, pendingInput, and HARD STEP-0 GATE', async () => {
  const dirs = makeTempDirs()
  const { ctx, sessions, prompts } = makeMockCtx()
  const globalListeners = new Map()
  ctx.on = (event, fn) => {
    const list = globalListeners.get(event) ?? []
    list.push(fn)
    globalListeners.set(event, list)
    return () => {
      const cur = globalListeners.get(event) ?? []
      const idx = cur.indexOf(fn)
      if (idx >= 0) cur.splice(idx, 1)
    }
  }
  const emitGlobal = (event, ...args) => {
    for (const fn of globalListeners.get(event) ?? []) fn(...args)
  }

  let mockedPendingInput = []
  const origState = ctx.sessionController.state
  ctx.sessionController.state = async (req, signal) => {
    const base = await origState(req, signal)
    return { ...base, pendingInput: mockedPendingInput }
  }

  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const permissions = new PermissionManager(registry)
  const bridge = new CapabilityBridge(ctx, registry, permissions)
  const tracker = new LiveActivityTracker()
  const disposeTracker = tracker.attach(ctx)

  try {
    await bridge.start()
    const rpc = createTypertTestCaller({
      ctx,
      registry,
      permissions,
      bridge,
      liveActivity: tracker,
    })
    const owner = { principal: { kind: 'owner' } }
    const sig = new AbortController().signal

    // 1. startCreate saves raw idea in initialPrompt AND injects smart prototype gate in dispatched prompt
    const rawIdea = '做一个悬浮窗语音速记'
    const created = await rpc('startCreate', { idea: rawIdea, name: 'VoicePad' }, sig, owner)
    assert.equal(created.ok, true)
    const parentSid = created.value.sessionId
    const dispatchedText = prompts.at(-1)?.req.content?.[0]?.text ?? ''
    assert.ok(dispatchedText.includes('智能原型闸门'), 'dispatched prompt must include smart prototype gate')
    assert.ok(dispatchedText.includes('ask_user_question') && dispatchedText.includes('prototypes/*.html'))
    assert.equal(registry.getSessionTag(parentSid)?.initialPrompt, rawIdea)

    // 2. Add 2 running subagent child sessions + 1 stopped subagent + 1 side session in the same appDir
    sessions.set('sub-1', {
      id: 'sub-1',
      cwd: created.value.appDir,
      running: true,
      origin: 'subagent',
      parentSessionId: parentSid,
      title: 'Proto A subagent',
      updatedAt: Date.now(),
    })
    sessions.set('sub-2', {
      id: 'sub-2',
      cwd: created.value.appDir,
      running: true,
      origin: 'subagent',
      parentSessionId: parentSid,
      title: 'Proto B subagent',
      updatedAt: Date.now(),
    })
    sessions.set('sub-done', {
      id: 'sub-done',
      cwd: created.value.appDir,
      running: false,
      origin: 'subagent',
      parentSessionId: parentSid,
      updatedAt: Date.now(),
    })
    sessions.set('side-1', {
      id: 'side-1',
      cwd: created.value.appDir,
      running: true,
      origin: 'side',
      parentSessionId: parentSid,
      updatedAt: Date.now(),
    })

    // Subagent & side sessions MUST be excluded from App Detail listSessionsForApp and Home activeBuilds!
    const detail = await registry.getAppDetail(created.value.appId, ctx)
    assert.equal(detail.sessions.build.length, 1)
    assert.equal(detail.sessions.build[0].id, parentSid)
    const state = await rpc('getState', {}, sig, owner)
    assert.equal(state.value.activeBuilds?.length, 1)
    assert.equal(state.value.activeBuilds?.[0].sessionId, parentSid)

    // 3. LiveActivityTracker processes 0.4.0-rc.1 global events & sanitizes details
    assert.equal(
      extractSanitizedToolDetail('bash', { command: 'SECRET_KEY=xyz node scripts/package-app.mjs my-app' }),
      'node scripts/package-app.mjs',
    )
    assert.equal(
      extractSanitizedToolDetail('write_file', { path: '/Users/secret/app/prototypes/option-a.html' }),
      'option-a.html',
    )

    emitGlobal('session/event', { id: parentSid }, { type: 'turn/start' })
    emitGlobal('agent/assistant-stream', { agent: { session: { id: parentSid } }, frame: { type: 'chunk' } })
    emitGlobal(
      'session/event',
      { id: parentSid },
      {
        type: 'tool/call',
        data: { name: 'write_file', args: { path: '/tmp/app/prototypes/option-a.html' } },
      },
    )

    const stTool = await rpc('getCreationPromptStatus', { sessionId: parentSid }, sig, owner)
    assert.equal(stTool.ok, true)
    assert.equal(stTool.value.liveActivity?.phase, 'tool')
    assert.equal(stTool.value.liveActivity?.toolName, 'write_file')
    assert.equal(stTool.value.liveActivity?.detail, 'option-a.html')
    assert.equal(stTool.value.liveActivity?.activeSubagents, 2)
    assert.ok(stTool.value.liveActivity?.recentActions?.includes('write_file · option-a.html'))
    assert.equal(typeof stTool.value.liveActivity?.elapsedMs, 'number')

    // After tool finishes while 2 subagents still run -> phase becomes 'subagent'
    emitGlobal('session/event', { id: parentSid }, { type: 'tool/result', data: { name: 'write_file' } })
    const stSub = await rpc('getCreationPromptStatus', { sessionId: parentSid }, sig, owner)
    assert.equal(stSub.value.liveActivity?.phase, 'subagent')
    assert.equal(stSub.value.liveActivity?.activeSubagents, 2)

    // PTC dispatch event + approval pendingInput passthrough
    emitGlobal(
      'session/event',
      { id: parentSid },
      { type: 'tool/ptc-dispatch-start', data: { name: 'bash', args: { command: 'npm test' } } },
    )
    emitGlobal(
      'session/event',
      { id: parentSid },
      { type: 'approval/asked', data: { toolName: 'bash', reason: 'Run shell command' } },
    )
    mockedPendingInput = ['approval']
    const stApproval = await rpc('getCreationPromptStatus', { sessionId: parentSid }, sig, owner)
    assert.deepEqual(stApproval.value.pendingInput, ['approval'])
    assert.equal(stApproval.value.liveActivity?.phase, 'approval')
    assert.equal(stApproval.value.liveActivity?.toolName, 'bash')

    // Live reasoning streaming draft + PTC run_code stack restoration
    mockedPendingInput = []
    emitGlobal('session/event', { id: parentSid }, { type: 'turn/start' })
    emitGlobal('agent/assistant-stream', {
      agent: { session: { id: parentSid } },
      frame: { type: 'chunk', chunk: { type: 'reasoning-delta', delta: '先分析布局结构' } },
    })
    emitGlobal('agent/assistant-stream', {
      agent: { session: { id: parentSid } },
      frame: { type: 'chunk', chunk: { type: 'reasoning-delta', delta: '，再编写组件。' } },
    })
    const stLiveReasoning = await rpc('getCreationPromptStatus', { sessionId: parentSid }, sig, owner)
    assert.equal(stLiveReasoning.ok, true)
    const draftMsg = stLiveReasoning.value.messages?.at(-1)
    assert.equal(draftMsg?.role, 'assistant')
    assert.equal(draftMsg?.streaming, true)
    assert.equal(draftMsg?.reasoning, '先分析布局结构，再编写组件。')

    emitGlobal('session/event', { id: parentSid }, { type: 'assistant/message', data: {} })
    emitGlobal('session/event', { id: parentSid }, {
      type: 'tool/call',
      data: { callId: 'ptc-root', name: 'run_code', args: { description: '批量扫描笔记目录', code: 'await glob("*.md")' } },
    })
    emitGlobal('session/event', { id: parentSid }, {
      type: 'tool/ptc-dispatch-start',
      data: { rootCallId: 'ptc-root', subCallId: 'ptc-sub-1', name: 'glob', args: { pattern: '*.md' } },
    })
    const stPtcSub = await rpc('getCreationPromptStatus', { sessionId: parentSid }, sig, owner)
    assert.equal(stPtcSub.value.liveActivity?.toolName, 'glob')
    emitGlobal('session/event', { id: parentSid }, {
      type: 'tool/ptc-dispatch',
      data: { rootCallId: 'ptc-root', subCallId: 'ptc-sub-1', name: 'glob' },
    })
    const stPtcParentRestored = await rpc('getCreationPromptStatus', { sessionId: parentSid }, sig, owner)
    assert.equal(stPtcParentRestored.value.liveActivity?.phase, 'tool')
    assert.equal(stPtcParentRestored.value.liveActivity?.toolName, 'run_code')
    assert.equal(stPtcParentRestored.value.liveActivity?.detail, '批量扫描笔记目录')

    // 4. Text-first iteration prompt (empty instruction -> allowTextOnly: true first; with instruction -> clarify then targeted prototype)
    const iterEmpty = await rpc('startIterate', { appId: created.value.appId }, sig, owner)
    assert.equal(iterEmpty.ok, true)
    const emptyPromptText = prompts.at(-1)?.req.content?.[0]?.text ?? ''
    assert.ok(emptyPromptText.includes('allowTextOnly: true'), 'empty startIterate must instruct allowTextOnly: true')
    assert.ok(emptyPromptText.includes('不先写原型'))

    const iterWithInstr = await rpc(
      'startIterate',
      { appId: created.value.appId, instruction: '把悬浮窗快捷键改成 ⌥+Space 并优化暗色对比度' },
      sig,
      owner,
    )
    assert.equal(iterWithInstr.ok, true)
    const instrPromptText = prompts.at(-1)?.req.content?.[0]?.text ?? ''
    assert.ok(instrPromptText.includes('把悬浮窗快捷键改成 ⌥+Space 并优化暗色对比度'))
    assert.ok(instrPromptText.includes('allowTextOnly: true'))
    assert.equal(
      registry.getSessionTag(iterWithInstr.value.sessionId)?.initialPrompt,
      '把悬浮窗快捷键改成 ⌥+Space 并优化暗色对比度',
    )

    // 5. PNG iconDataUrl support (explicit icon.png, fallback icon.png, traversal & >512KiB guard)
    const tinyPng = Buffer.from(
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
      'base64',
    )
    writeFileSync(join(created.value.appDir, 'icon.png'), tinyPng)
    const curManifest = registry.readManifest(created.value.appId)
    registry.writeManifest(created.value.appId, { ...curManifest, icon: 'icon.png' })
    const pngDetail = await registry.getAppDetail(created.value.appId, ctx)
    assert.equal(pngDetail?.app.iconSvg, undefined)
    assert.ok(pngDetail?.app.iconDataUrl?.startsWith('data:image/png;base64,'))

    // Fallback: icon.svg deleted while manifest still points to icon.svg -> falls back to icon.png
    rmSync(join(created.value.appDir, 'icon.svg'), { force: true })
    registry.writeManifest(created.value.appId, { ...curManifest, icon: 'icon.svg' })
    const fallbackDetail = await registry.getAppDetail(created.value.appId, ctx)
    assert.ok(fallbackDetail?.app.iconDataUrl?.startsWith('data:image/png;base64,'))

    // Oversized > 512 KiB PNG is safely skipped
    writeFileSync(join(created.value.appDir, 'big.png'), Buffer.alloc(520 * 1024, 1))
    rmSync(join(created.value.appDir, 'icon.png'), { force: true })
    registry.writeManifest(created.value.appId, { ...curManifest, icon: 'big.png' })
    const bigDetail = await registry.getAppDetail(created.value.appId, ctx)
    assert.equal(bigDetail?.app.iconDataUrl, undefined)
  } finally {
    disposeTracker()
    permissions.dispose()
    await bridge.stop()
    dirs.cleanup()
  }
})

test('v0.3 UX: external floating CUA prompter, quick-edit iterate + status, pendingNav, diagnostics & quitApp', async () => {
  const dirs = makeTempDirs()
  const { ctx, prompts } = makeMockCtx()
  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })

  let prompterCalled = 0
  let prompterCanceled = false
  const permissions = new PermissionManager(registry, {
    approvalTimeoutMs: 5_000,
    externalPrompter: (req, onDecision) => {
      prompterCalled += 1
      assert.equal(req.capability, 'cua')
      setTimeout(() => onDecision('allow_once'), 25)
      return () => {
        prompterCanceled = true
      }
    },
  })
  const tracker = new LiveActivityTracker()
  const bridge = new CapabilityBridge(ctx, registry, permissions, { liveActivity: tracker })

  try {
    const bridgeInfo = await bridge.start()
    const draft = registry.createDraftApp({ idea: 'Quick Edit Demo', name: 'QuickDemo' })
    registry.updateCapabilities(draft.appId, { cua: true }, 'ask')
    const token = registry.getOrCreateToken(draft.appId)

    // 1. Verify external floating prompter resolves CUA request without switching to App Center
    const cuaVerdict = await permissions.authorize({
      appId: draft.appId,
      capability: 'cua',
      action: 'click',
      summary: 'Click Save button',
    })
    assert.equal(cuaVerdict.allowed, true)
    assert.equal(prompterCalled, 1)
    assert.equal(prompterCanceled, true)

    // 2. Verify POST /v1/app/iterate with annotation screenshot + fast-track prompt + status polling
    const feedbackDir = join(draft.appDir, '.dsh-feedback')
    mkdirSync(feedbackDir, { recursive: true })
    const pngPath = join(feedbackDir, 'shot.png')
    writeFileSync(
      pngPath,
      Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64'),
    )
    const iterRes = await fetch(`${bridgeInfo.httpUrl}/v1/app/iterate`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'X-DSH-App-Id': draft.appId,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        instruction: '把右上角按钮颜色改成浅灰色',
        annotationImagePath: pngPath,
        region: { x: 0.7, y: 0.1, w: 0.2, h: 0.1, viewportWidth: 960, viewportHeight: 680 },
        domHint: 'button#btn-new-chat ("新对话")',
        hasAnnotations: true,
      }),
    }).then((r) => r.json())
    assert.equal(iterRes.ok, true)
    assert.ok(iterRes.sessionId)
    const lastPrompt = prompts.at(-1)?.req.content
    assert.ok(Array.isArray(lastPrompt) && lastPrompt.length === 2, 'should attach text + PNG image block')
    assert.ok(lastPrompt[0].text.includes('圈选速改需求'))
    assert.equal(lastPrompt[1].type, 'image')

    const statusRes = await fetch(`${bridgeInfo.httpUrl}/v1/app/iterate/${encodeURIComponent(iterRes.sessionId)}/status`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'X-DSH-App-Id': draft.appId,
      },
    }).then((r) => r.json())
    assert.equal(statusRes.ok, true)
    assert.equal(statusRes.sessionId, iterRes.sessionId)

    // 3. Verify POST /v1/app-center/navigate + getState.pendingNav + consumePendingNav
    const navRes = await fetch(`${bridgeInfo.httpUrl}/v1/app-center/navigate`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'X-DSH-App-Id': draft.appId,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ view: 'troubleshoot', error: 'Bridge unreachable test' }),
    }).then((r) => r.json())
    assert.equal(navRes.ok, true)

    let quitCalled = false
    const rpc = createTypertTestCaller({
      ctx,
      registry,
      permissions,
      bridge,
      liveActivity: tracker,
      quitRunningApp: () => {
        quitCalled = true
        return { quitAttempted: true, signaledPids: [4242] }
      },
    })
    const owner = { principal: { kind: 'owner' } }
    const sig = new AbortController().signal

    const stateRes = await rpc('getState', {}, sig, owner)
    assert.equal(stateRes.ok, true)
    assert.equal(stateRes.value.pendingNav?.view, 'troubleshoot')
    const consumed = await rpc('consumePendingNav', {}, sig, owner)
    assert.equal(consumed.ok, true)
    assert.equal(consumed.value.nav?.view, 'troubleshoot')
    const afterConsume = await rpc('consumePendingNav', {}, sig, owner)
    assert.equal(afterConsume.value.nav, null)

    // 4. Verify runDiagnostics, autoFixDiagnostics, and quitApp RPCs
    const diag = await rpc('runDiagnostics', {}, sig, owner)
    assert.equal(diag.ok, true)
    assert.ok(Array.isArray(diag.value.checks) && diag.value.checks.length >= 5)
    assert.equal(diag.value.checks.find((c) => c.id === 'bridge')?.status, 'ok')

    const fixed = await rpc('autoFixDiagnostics', { checkIds: ['voice-stt'] }, sig, owner)
    assert.equal(fixed.ok, true)
    assert.ok(fixed.value.report)

    const quitRes = await rpc('quitApp', { appId: draft.appId }, sig, owner)
    assert.equal(quitRes.ok, true)
    assert.equal(quitCalled, true)
    assert.deepEqual(quitRes.value.signaledPids, [4242])
  } finally {
    permissions.dispose()
    await bridge.stop()
    dirs.cleanup()
  }
})

test('v0.4 features: skipSelfVerify toggle, native modelCatalog/selectModel, lastAssistantText, and /v1/ui/build-panel endpoints', async () => {
  const dirs = makeTempDirs()
  const { ctx, prompts } = makeMockCtx()
  const modelSwitches = []

  // Augment mock sessionController with modelCatalog, selectModel, and assistant text history
  ctx.sessionController.modelCatalog = async () => ({
    default: { provider: 'deepseek', model: 'deepseek-chat', reasoningEffort: 'medium' },
    routableProviders: ['deepseek'],
    groups: [
      {
        id: 'deepseek',
        name: 'DeepSeek',
        models: [
          {
            id: 'deepseek-chat',
            name: 'DeepSeek Chat',
            reasoning: {
              defaultEffort: 'medium',
              efforts: [
                { id: 'low', name: 'Low' },
                { id: 'medium', name: 'Medium' },
                { id: 'high', name: 'High' },
              ],
            },
          },
        ],
      },
    ],
    failures: [],
  })
  ctx.sessionController.selectModel = async (req) => {
    modelSwitches.push(req)
    return { ok: true }
  }
  ctx.sessionController.events = async () => ({
    records: [
      {
        type: 'event',
        event: {
          type: 'assistant/message',
          data: { message: { content: [{ type: 'text', text: '已完成标题栏对齐并打包热重载。' }] } },
        },
      },
    ],
  })

  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const permissions = new PermissionManager(registry)
  const bridge = new CapabilityBridge(ctx, registry, permissions)

  try {
    const info = await bridge.start()
    const rpc = createTypertTestCaller({ ctx, registry, permissions, bridge })
    const owner = { principal: { kind: 'owner' } }
    const sig = new AbortController().signal

    // 1. getModelCatalog RPC returns full provider groups & reasoning efforts
    const catRes = await rpc('getModelCatalog', undefined, sig, owner)
    assert.equal(catRes.ok, true)
    assert.equal(catRes.value.groups[0].id, 'deepseek')
    assert.equal(catRes.value.groups[0].models[0].reasoning.efforts.length, 3)

    // 1b. Cordis 4 caller-ctx fallback: when sessionController.modelCatalog() throws without inject,
    // resolveHostModelCatalog seamlessly builds the catalog via ctx.get('llm') + ctx.get('agentDefaultModel')
    const savedCatalogFn = ctx.sessionController.modelCatalog
    ctx.sessionController.modelCatalog = async () => {
      throw new Error('cannot get property "agentDefaultModel" without inject')
    }
    ctx.llm = {
      listProviders: () => [{ id: 'deepseek-official', name: 'DeepSeek' }],
      listModels: async () => [{ id: 'deepseek-v4', name: 'DeepSeek V4' }],
      resolveModelInfo: async () => ({
        reasoning: {
          defaultEffort: 'high',
          efforts: [{ id: 'low', name: 'Low' }, { id: 'high', name: 'High' }],
        },
      }),
    }
    ctx.agentDefaultModel = {
      currentSelection: () => ({ provider: 'deepseek-official', model: 'deepseek-v4', reasoningEffort: 'high' }),
    }
    const fallbackCatRes = await rpc('getModelCatalog', undefined, sig, owner)
    assert.equal(fallbackCatRes.ok, true)
    assert.equal(fallbackCatRes.value.default?.model, 'deepseek-v4')
    assert.equal(fallbackCatRes.value.groups[0].id, 'deepseek-official')
    assert.equal(fallbackCatRes.value.groups[0].models[0].reasoning.efforts.length, 2)
    ctx.sessionController.modelCatalog = savedCatalogFn

    // 2. startCreate with default (auto-verify ON -> skipSelfVerify=false) vs explicit skipSelfVerify=true
    const autoVerifyCreated = await rpc(
      'startCreate',
      {
        idea: '极简桌面剪贴板',
        mode: 'ordinary',
      },
      sig,
      owner,
    )
    assert.equal(autoVerifyCreated.ok, true)
    const defaultPromptText = prompts.at(-1)?.req.content[0].text ?? ''
    assert.ok(!defaultPromptText.includes('跳过耗时 CUA/截图自测'))

    // 2b. startCreate with explicit skipSelfVerify=true (user turned OFF auto-verify) + explicit model selection
    const created = await rpc(
      'startCreate',
      {
        idea: '极简番茄钟悬浮胶囊',
        mode: 'ordinary',
        skipSelfVerify: true,
        model: { provider: 'deepseek', model: 'deepseek-chat', reasoningEffort: 'high' },
      },
      sig,
      owner,
    )
    assert.equal(created.ok, true)
    assert.equal(modelSwitches.length, 1)
    assert.equal(modelSwitches[0].reasoningEffort, 'high')
    const createPromptText = prompts.at(-1)?.req.content[0].text ?? ''
    assert.ok(createPromptText.includes('跳过耗时 CUA/截图自测'))
    assert.ok(createPromptText.includes('CUA'))

    // 3. getCreationPromptStatus surfaces lastAssistantText
    const statusRes = await rpc('getCreationPromptStatus', { sessionId: created.value.sessionId }, sig, owner)
    assert.equal(statusRes.ok, true)
    assert.equal(statusRes.value.lastAssistantText, '已完成标题栏对齐并打包热重载。')

    // 4. Bridge /v1/ui/build-panel + /v1/ui/build-panel.js + /v1/agent/model-catalog + /v1/app/iterate/:id/steer
    const token = registry.getOrCreateToken(created.value.appId)
    const htmlRes = await fetch(
      `${info.httpUrl}/v1/ui/build-panel?appId=${encodeURIComponent(created.value.appId)}&sessionId=${encodeURIComponent(created.value.sessionId)}&token=${encodeURIComponent(token)}`,
    )
    assert.equal(htmlRes.status, 200)
    const htmlBody = await htmlRes.text()
    assert.ok(htmlBody.includes('__DSH_BUILD_PANEL_CONFIG__'))
    assert.ok(htmlBody.includes('/v1/ui/build-panel.js'))

    const jsRes = await fetch(
      `${info.httpUrl}/v1/ui/build-panel.js?appId=${encodeURIComponent(created.value.appId)}&token=${encodeURIComponent(token)}`,
    )
    assert.equal(jsRes.status, 200)

    const bridgeCat = await fetch(`${info.httpUrl}/v1/agent/model-catalog`, {
      headers: { Authorization: `Bearer ${token}`, 'X-DSH-App-Id': created.value.appId },
    }).then((r) => r.json())
    assert.equal(bridgeCat.ok, true)
    assert.equal(bridgeCat.catalog.groups[0].id, 'deepseek')

    const iterStatus = await fetch(
      `${info.httpUrl}/v1/app/iterate/${encodeURIComponent(created.value.sessionId)}/status`,
      { headers: { Authorization: `Bearer ${token}`, 'X-DSH-App-Id': created.value.appId } },
    ).then((r) => r.json())
    assert.equal(iterStatus.ok, true)
    assert.equal(iterStatus.lastAssistantText, '已完成标题栏对齐并打包热重载。')

    const steerRes = await fetch(
      `${info.httpUrl}/v1/app/iterate/${encodeURIComponent(created.value.sessionId)}/steer`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'X-DSH-App-Id': created.value.appId,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: '把倒计时字体加大一号', mode: 'steer' }),
      },
    ).then((r) => r.json())
    assert.equal(steerRes.ok, true)

    // 5. Verify diagnostics checks quick-edit-artifacts
    const diagRes = await rpc('runDiagnostics', undefined, sig, owner)
    assert.equal(diagRes.ok, true)
    assert.equal(diagRes.value.checks.find((c) => c.id === 'quick-edit-artifacts')?.status, 'ok')

    // 6. Verify Skill TypeScript + Git scaffold script & full 6-file SDK sync during packaging
    const scaffoldAppDir = join(dirs.dataDir, 'apps', 'ts-scaffold-demo')
    const initRes = spawnSync(
      process.execPath,
      [
        join(PLUGIN_ROOT, 'skills', 'dsh-app-builder', 'scripts', 'init-app.mjs'),
        '--app-dir', scaffoldAppDir,
        '--archetype', 'menubar-popover',
        '--name', 'TS Popover Demo',
        '--force',
      ],
      { encoding: 'utf8', timeout: 30_000 },
    )
    assert.equal(initRes.status, 0, `init-app.mjs failed: ${initRes.stderr || initRes.stdout}`)
    assert.ok(existsSync(join(scaffoldAppDir, 'tsconfig.json')))
    assert.ok(existsSync(join(scaffoldAppDir, 'src', 'main.ts')))
    assert.ok(existsSync(join(scaffoldAppDir, 'src', 'floating.ts')))
    assert.ok(existsSync(join(scaffoldAppDir, 'ui', 'dist', 'main.js')))
    assert.ok(existsSync(join(scaffoldAppDir, 'ui', 'dist', 'floating.js')))
    assert.ok(existsSync(join(scaffoldAppDir, 'sdk', 'dsh-app-sdk.d.ts')))
    assert.ok(existsSync(join(scaffoldAppDir, 'sdk', 'dsh-quick-edit.js')))

    const scaffoldManifest = JSON.parse(readFileSync(join(scaffoldAppDir, 'app.json'), 'utf8'))
    assert.equal(scaffoldManifest.runtime?.tray?.popover, true)
    assert.equal(scaffoldManifest.runtime?.floating?.hideOnBlur, true)

    const packedTs = packageApp(scaffoldAppDir, scaffoldManifest, 'tok_ts_demo', {
      applicationsDir: dirs.applicationsDir,
      pluginRoot: PLUGIN_ROOT,
      skipCodesign: true,
    })
    assert.ok(existsSync(join(packedTs.bundlePath, 'Contents', 'Resources', 'sdk', 'dsh-quick-edit.js')))
    assert.ok(existsSync(join(packedTs.bundlePath, 'Contents', 'Resources', 'sdk', 'dsh-app-sdk.d.ts')))
  } finally {
    permissions.dispose()
    await bridge.stop()
    dirs.cleanup()
  }
})

test('Quick-Edit regression: mediaType image block + non-vision model fallback + build-panel visual/question/stt APIs', async () => {
  const dirs = makeTempDirs()
  const { ctx } = makeMockCtx()
  const promptCalls = []

  // Simulate a text-only model (like DeepSeek-V4.1-Flash) that rejects image input parts
  ctx.sessionController.prompt = async (req) => {
    promptCalls.push(req)
    const hasImg = Array.isArray(req.content) && req.content.some((c) => c.type === 'image')
    if (hasImg) {
      const imgPart = req.content.find((c) => c.type === 'image')
      assert.equal(imgPart.mediaType, 'image/png')
      assert.equal('mimeType' in imgPart, false)
      throw new Error('Model "deepseek-v4.1-flash" does not support image input.')
    }
    return { accepted: true }
  }
  ctx.speechController = {
    transcribe: async () => ({ text: '把这里改成圆角' }),
  }

  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const permissions = new PermissionManager(registry)
  const bridge = new CapabilityBridge(ctx, registry, permissions)

  try {
    const info = await bridge.start()
    const draft = registry.createDraftApp({ idea: '笔迹测试应用', name: '笔迹测试应用' })
    const appDir = draft.appDir
    const token = registry.getOrCreateToken(draft.manifest.id)
    const headers = {
      Authorization: `Bearer ${token}`,
      'X-DSH-App-Id': draft.manifest.id,
      'Content-Type': 'application/json',
    }

    // Write a fake PNG annotation & a visual prototype HTML inside appDir
    const shotDir = join(appDir, '.dsh-feedback')
    mkdirSync(shotDir, { recursive: true })
    const shotPath = join(shotDir, 'shot.png')
    writeFileSync(shotPath, Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
    const protoDir = join(appDir, 'prototypes')
    mkdirSync(protoDir, { recursive: true })
    writeFileSync(join(protoDir, 'option-a.html'), '<!doctype html><h1>Option A</h1>', 'utf8')

    // 1. POST /v1/app/iterate with annotation screenshot -> tries mediaType image first, falls back cleanly to text-only!
    const iterRes = await fetch(`${info.httpUrl}/v1/app/iterate`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        instruction: '把这个按钮改成蓝色',
        annotationImagePath: shotPath,
        hasAnnotations: true,
        openBuildPanel: false,
      }),
    }).then((r) => r.json())

    assert.equal(iterRes.ok, true)
    assert.equal(iterRes.imageFallbackUsed, true)
    assert.equal(promptCalls.length, 2)
    assert.equal(promptCalls[0].content.some((c) => c.type === 'image' && c.mediaType === 'image/png'), true)
    assert.equal(promptCalls[1].content.every((c) => c.type === 'text'), true)
    assert.ok(promptCalls[1].content[0].text.includes('把这个按钮改成蓝色'))
    assert.ok(promptCalls[1].content[0].text.includes(shotPath))

    // 2. GET /v1/app/iterate/:sessionId/visual safely reads HTML prototype & blocks traversal
    const visOk = await fetch(
      `${info.httpUrl}/v1/app/iterate/${encodeURIComponent(iterRes.sessionId)}/visual?path=${encodeURIComponent('prototypes/option-a.html')}`,
      { headers: { Authorization: `Bearer ${token}`, 'X-DSH-App-Id': draft.manifest.id } },
    ).then((r) => r.json())
    assert.equal(visOk.ok, true)
    assert.ok(visOk.html.includes('Option A'))

    const visBad = await fetch(
      `${info.httpUrl}/v1/app/iterate/${encodeURIComponent(iterRes.sessionId)}/visual?path=${encodeURIComponent('../../etc/passwd')}`,
      { headers: { Authorization: `Bearer ${token}`, 'X-DSH-App-Id': draft.manifest.id } },
    )
    assert.equal(visBad.status, 400)

    // 3. POST /v1/app/iterate/stt works for build-panel voice input even without app capabilities.stt
    const sttRes = await fetch(`${info.httpUrl}/v1/app/iterate/stt`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ audioBase64: Buffer.from('wav').toString('base64') }),
    }).then((r) => r.json())
    assert.equal(sttRes.ok, true)
    assert.equal(sttRes.text, '把这里改成圆角')

    // 4. GET /v1/app/iterate/:sessionId/status reports speechAvailable: true
    const stRes = await fetch(
      `${info.httpUrl}/v1/app/iterate/${encodeURIComponent(iterRes.sessionId)}/status`,
      { headers: { Authorization: `Bearer ${token}`, 'X-DSH-App-Id': draft.manifest.id } },
    ).then((r) => r.json())
    assert.equal(stRes.ok, true)
    assert.equal(stRes.speechAvailable, true)
  } finally {
    permissions.dispose()
    await bridge.stop()
    dirs.cleanup()
  }
})

test('v0.5 Pillar 1 & 3: TS draft scaffold, icon cache, incremental build skip, 3 displayModes, updateAppMeta, and embedded Bridge UI/system/net routes', async () => {
  const dirs = makeTempDirs()
  const { ctx } = makeMockCtx()
  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const permissions = new PermissionManager(registry)
  const bridge = new CapabilityBridge(ctx, registry, permissions)

  try {
    const info = await bridge.start()
    const rpc = createTypertTestCaller({
      ctx,
      registry,
      permissions,
      bridge,
      skipCodesign: true,
      quitRunningApp: () => ({ quitAttempted: true, signaledPids: [] }),
      launchBundle: (bundlePath) => ({ bundlePath, launched: true }),
    })
    const owner = { principal: { kind: 'owner' } }
    const sig = new AbortController().signal

    // 1. Draft creation directly scaffolds strict TS + esbuild + displayMode: 'sidebar'
    const draft = registry.createDraftApp({ idea: 'Fast TS App', name: 'FastApp' })
    assert.equal(draft.manifest.displayMode, 'sidebar')
    assert.equal(draft.manifest.hasMainView, true)
    assert.ok(existsSync(join(draft.appDir, 'tsconfig.json')))
    assert.ok(existsSync(join(draft.appDir, 'src/main.ts')))
    assert.ok(existsSync(join(draft.appDir, 'scripts/build.mjs')))
    assert.ok(existsSync(join(draft.appDir, '.gitignore')))

    // 2. Incremental build runs first time and skips second time when ui/dist/main.js is fresh
    const b1 = runAppBuildIfPresent(draft.appDir)
    assert.equal(b1.ran, true)
    assert.ok(existsSync(join(draft.appDir, 'ui/dist/main.js')))
    const b2 = runAppBuildIfPresent(draft.appDir)
    assert.equal(b2.ran, false)
    assert.equal(b2.skipped, true)

    // 3. launchApp on sidebar-only app returns launched: false & mode: 'sidebar' without creating .app
    const launchSidebar = await rpc('launchApp', { appId: draft.appId }, sig, owner)
    assert.equal(launchSidebar.ok, true)
    assert.equal(launchSidebar.value.launched, false)
    assert.equal(launchSidebar.value.mode, 'sidebar')

    // 4. updateAppMeta: switch sidebar -> both (auto-packages .app + caches .icns), rename, update SVG icon, switch back -> sidebar (uninstalls .app)
    const toBoth = await rpc(
      'updateAppMeta',
      { appId: draft.appId, displayMode: 'both' },
      sig,
      owner,
    )
    assert.equal(toBoth.ok, true)
    assert.equal(toBoth.value.app.displayMode, 'both')
    assert.equal(toBoth.value.app.bundleInstalled, true)
    assert.ok(toBoth.value.app.embedUrl?.includes(`/v1/apps/${draft.appId}/t/`))
    assert.ok(toBoth.value.app.embedUrl?.includes('/ui/index.html'))
    assert.ok(existsSync(join(dirs.dataDir, '.icon-cache')), '.icon-cache directory should be populated')

    const oldBundle = toBoth.value.app.bundlePath
    const renamed = await rpc(
      'updateAppMeta',
      {
        appId: draft.appId,
        name: 'FastApp Renamed',
        description: 'Updated description',
        iconSvg: '<svg viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg"><rect width="1024" height="1024" rx="220" fill="#4176E6"/></svg>',
      },
      sig,
      owner,
    )
    assert.equal(renamed.ok, true)
    assert.equal(renamed.value.app.name, 'FastApp Renamed')
    assert.equal(renamed.value.app.description, 'Updated description')
    assert.equal(existsSync(oldBundle), false, 'old .app bundle must be removed on rename')
    assert.equal(existsSync(renamed.value.app.bundlePath), true, 'new .app bundle must exist after rename')

    const toSidebar = await rpc(
      'updateAppMeta',
      { appId: draft.appId, displayMode: 'sidebar' },
      sig,
      owner,
    )
    assert.equal(toSidebar.ok, true)
    assert.equal(toSidebar.value.app.displayMode, 'sidebar')
    assert.equal(toSidebar.value.app.bundleInstalled, false)
    assert.equal(existsSync(renamed.value.app.bundlePath), false, 'bundle must be uninstalled when switching to sidebar-only')

    // 5. Bridge embedded UI hosting: token-in-path works for CSS/@font-face/ES modules with zero cookies/Referer,
    // HTML auto-injects __DSH_APP_EMBED__, legacy ?token= + Cookie still works, 401 on bad token, 404 on traversal
    const unauthUi = await fetch(`${info.httpUrl}/v1/apps/${draft.appId}/ui/index.html`)
    assert.equal(unauthUi.status, 401)
    const badPathTok = await fetch(`${info.httpUrl}/v1/apps/${draft.appId}/t/wrong-tok/ui/index.html`)
    assert.equal(badPathTok.status, 401)

    const htmlRes = await fetch(toSidebar.value.app.embedUrl)
    assert.equal(htmlRes.status, 200)
    const htmlText = await htmlRes.text()
    assert.ok(htmlText.includes('window.__DSH_APP_EMBED__='))
    assert.ok(htmlText.includes(`"appId":"${draft.appId}"`))

    // Nested relative asset (like CSS -> ./vendor/fonts/*.woff2) loads cleanly under token-in-path with NO Cookie & NO Referer!
    const nestedDir = join(draft.appDir, 'ui', 'vendor', 'fonts')
    mkdirSync(nestedDir, { recursive: true })
    writeFileSync(join(nestedDir, 'test.woff2'), Buffer.from('wOF2'))
    const cssUrl = new URL('./styles.css', toSidebar.value.app.embedUrl)
    const fontUrl = new URL('./vendor/fonts/test.woff2', toSidebar.value.app.embedUrl)
    const cssRes = await fetch(cssUrl)
    assert.equal(cssRes.status, 200)
    const cssText = await cssRes.text()
    assert.ok(cssText.includes('.app-page') || cssText.includes('.app-shell'))
    const fontRes = await fetch(fontUrl)
    assert.equal(fontRes.status, 200)
    assert.equal(fontRes.headers.get('content-type'), 'font/woff2')

    // Legacy ?token= route also works and sets Cookie
    const legacyRes = await fetch(`${info.httpUrl}/v1/apps/${draft.appId}/ui/index.html?token=${encodeURIComponent(draft.appToken)}`)
    assert.equal(legacyRes.status, 200)
    const setCookie = legacyRes.headers.get('set-cookie') || ''
    assert.ok(setCookie.includes('dsh_app_tok_'))
    const legacyCss = await fetch(`${info.httpUrl}/v1/apps/${draft.appId}/ui/styles.css`, {
      headers: { Cookie: setCookie.split(';')[0] },
    })
    assert.equal(legacyCss.status, 200)

    // Public /sdk/dsh-app-sdk.js loads cleanly; traversal (encoded slash & raw) blocked
    const sdkRes = await fetch(`${info.httpUrl}/sdk/dsh-app-sdk.js`)
    assert.equal(sdkRes.status, 200)
    const travRes = await fetch(`${info.httpUrl}/v1/apps/${draft.appId}/t/${encodeURIComponent(draft.appToken)}/ui/..%2f..%2ftokens.json`)
    assert.equal(travRes.status, 404)
    const rawTravRes = await fetch(`${info.httpUrl}/v1/apps/${draft.appId}/ui/../../tokens.json?token=${encodeURIComponent(draft.appToken)}`)
    assert.ok(rawTravRes.status === 401 || rawTravRes.status === 404)

    // 6. Bridge /v1/system/* (write-file, read-file utf8 & base64, list-dir, protected path guard)
    const authHeaders = {
      Authorization: `Bearer ${draft.appToken}`,
      'X-DSH-App-Id': draft.appId,
      'Content-Type': 'application/json',
    }
    const writeRes = await fetch(`${info.httpUrl}/v1/system/write-file`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ path: 'vault/hello.md', content: '# Hello Vault' }),
    }).then((r) => r.json())
    assert.equal(writeRes.ok, true)

    const readUtf8 = await fetch(`${info.httpUrl}/v1/system/read-file`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ path: 'vault/hello.md', encoding: 'utf8' }),
    }).then((r) => r.json())
    assert.equal(readUtf8.ok, true)
    assert.equal(readUtf8.content, '# Hello Vault')

    const readB64 = await fetch(`${info.httpUrl}/v1/system/read-file`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ path: 'vault/hello.md', encoding: 'base64' }),
    }).then((r) => r.json())
    assert.equal(Buffer.from(readB64.content, 'base64').toString('utf8'), '# Hello Vault')

    const listRes = await fetch(`${info.httpUrl}/v1/system/list-dir`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ path: 'vault', recursive: true }),
    }).then((r) => r.json())
    assert.equal(listRes.ok, true)
    assert.equal(listRes.entries.length, 1)
    assert.equal(listRes.entries[0].name, 'hello.md')

    // Sensitive path guard denies ~/.ssh
    const deniedSsh = await fetch(`${info.httpUrl}/v1/system/read-file`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ path: '~/.ssh/id_rsa' }),
    })
    assert.equal(deniedSsh.status, 403)

    // 7. Bridge /v1/net/fetch SSRF guard blocks loopback, metadata, private LAN, and non-http protocols
    assert.equal(isPrivateOrReservedIp('127.0.0.1'), true)
    assert.equal(isPrivateOrReservedIp('169.254.169.254'), true)
    assert.equal(isPrivateOrReservedIp('10.0.0.5'), true)
    assert.equal(isPrivateOrReservedIp('192.168.1.10'), true)
    assert.equal(isPrivateOrReservedIp('::1'), true)
    assert.equal(isPrivateOrReservedIp('8.8.8.8'), false)
    await assert.rejects(() => assertSafePublicUrl('http://127.0.0.1:8080/secret'), /Blocked/)
    await assert.rejects(() => assertSafePublicUrl('http://169.254.169.254/latest/meta-data/'), /Blocked/)
    await assert.rejects(() => assertSafePublicUrl('file:///etc/passwd'), /Unsupported protocol/)

    const ssrfRes = await fetch(`${info.httpUrl}/v1/net/fetch`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ url: 'http://127.0.0.1:1/test' }),
    })
    assert.equal(ssrfRes.status, 403)
  } finally {
    permissions.dispose()
    await bridge.stop()
    dirs.cleanup()
  }
})

test('v0.5 Pillar 2 & 4: External App Installer (local, tar.gz, zip-slip guard, parsers, updates) & Built-in Apps Catalog', async () => {
  const dirs = makeTempDirs()
  const { ctx } = makeMockCtx()

  // Create a fake pluginRoot containing builtin-apps/demo-builtin
  const fakePluginRoot = join(dirs.base, 'plugin-root')
  mkdirSync(join(fakePluginRoot, 'sdk'), { recursive: true })
  mkdirSync(join(fakePluginRoot, 'builtin-apps', 'demo-builtin', 'ui', 'dist'), { recursive: true })
  writeFileSync(join(fakePluginRoot, 'sdk', 'dsh-app-sdk.js'), '// sdk')
  writeFileSync(
    join(fakePluginRoot, 'builtin-apps', 'demo-builtin', 'app.json'),
    JSON.stringify({
      schemaVersion: 2,
      id: 'demo-builtin',
      name: 'Demo Builtin',
      description: 'Flagship built-in app',
      version: '1.0.0',
      icon: 'icon.svg',
      displayMode: 'sidebar',
      hasMainView: true,
      category: 'productivity',
      highlights: ['Fast', 'Local-first'],
      capabilities: { agent: true, workspace: true },
    }),
  )
  writeFileSync(
    join(fakePluginRoot, 'builtin-apps', 'demo-builtin', 'icon.svg'),
    '<svg viewBox="0 0 1024 1024"><rect width="1024" height="1024" fill="#4176E6"/></svg>',
  )
  writeFileSync(join(fakePluginRoot, 'builtin-apps', 'demo-builtin', 'ui', 'index.html'), '<h1>Builtin</h1>')
  writeFileSync(join(fakePluginRoot, 'builtin-apps', 'demo-builtin', 'ui', 'dist', 'main.js'), '// built')

  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: fakePluginRoot,
  })
  const installer = new AppInstaller(registry)
  const permissions = new PermissionManager(registry)
  const bridge = new CapabilityBridge(ctx, registry, permissions)

  try {
    await bridge.start()

    // 1. GitHub, npm, semver & zip-slip parsers
    const gh1 = parseGitHubLocation('omdsh-dev/cool-app@v1.2.0')
    assert.equal(gh1.owner, 'omdsh-dev')
    assert.equal(gh1.repo, 'cool-app')
    assert.equal(gh1.ref, 'v1.2.0')
    const gh2 = parseGitHubLocation('https://github.com/omdsh-dev/mono/tree/main/apps/notes')
    assert.equal(gh2.ref, 'main')
    assert.equal(gh2.subpath, 'apps/notes')

    const npm1 = parseNpmSpec('@scope/dsh-app@2.1.0')
    assert.equal(npm1.packageName, '@scope/dsh-app')
    assert.equal(npm1.version, '2.1.0')
    assert.equal(compareSemver('1.2.0', '1.1.9') > 0, true)

    assert.throws(() => validateArchiveEntries(['../evil.txt'], dirs.base), /unsafe path traversal/)
    assert.throws(() => validateArchiveEntries(['/etc/passwd'], dirs.base), /unsafe absolute path/)

    // 2. Local directory inspect -> confirm (sidebar) -> checkUpdate -> updateInstalledApp
    const localSrc = join(dirs.base, 'local-ext-app')
    mkdirSync(join(localSrc, 'ui'), { recursive: true })
    writeFileSync(
      join(localSrc, 'app.json'),
      JSON.stringify({
        schemaVersion: 2,
        id: 'ext-notes',
        name: 'Ext Notes',
        description: 'External local app',
        version: '0.1.0',
        icon: 'icon.svg',
        hasMainView: true,
        capabilities: { agent: true, workspace: true },
      }),
    )
    writeFileSync(join(localSrc, 'ui', 'index.html'), '<h1>Ext v0.1.0</h1>')

    const preview = await installer.inspectInstallSource({
      sourceType: 'local',
      location: localSrc,
    })
    assert.equal(preview.candidates.length, 1)
    assert.equal(preview.candidates[0].id, 'ext-notes')
    assert.equal(preview.candidates[0].suggestedDisplayMode, 'sidebar')

    const installed = installer.confirmInstallApp(
      {
        stagingId: preview.stagingId,
        candidateIndex: 0,
        displayMode: 'sidebar',
      },
      { shellBinaryPath: join(PLUGIN_ROOT, 'native/bin/dsh-app-shell'), skipCodesign: true },
    )
    assert.equal(installed.appId, 'ext-notes')
    assert.equal(installed.manifest.displayMode, 'sidebar')
    assert.equal(installed.manifest.source?.kind, 'local')

    // Bump source version -> checkAppUpdate detects update -> updateInstalledApp upgrades cleanly
    writeFileSync(
      join(localSrc, 'app.json'),
      JSON.stringify({
        schemaVersion: 2,
        id: 'ext-notes',
        name: 'Ext Notes',
        description: 'External local app v2',
        version: '0.2.0',
        icon: 'icon.svg',
        hasMainView: true,
      }),
    )
    const updCheck = await installer.checkAppUpdate('ext-notes')
    assert.equal(updCheck.hasUpdate, true)
    assert.equal(updCheck.latestVersion, '0.2.0')
    const updated = await installer.updateInstalledApp('ext-notes', {
      shellBinaryPath: join(PLUGIN_ROOT, 'native/bin/dsh-app-shell'),
      skipCodesign: true,
    })
    assert.equal(updated.manifest.version, '0.2.0')

    // 3. Archive (.tar.gz) install + cancelInstallStaging
    const tgzPath = join(dirs.base, 'ext-notes.tar.gz')
    const tarRes = spawnSync('/usr/bin/tar', ['-czf', tgzPath, '-C', dirs.base, 'local-ext-app'])
    assert.equal(tarRes.status, 0)
    const archPreview = await installer.inspectInstallSource({
      sourceType: 'archive',
      location: tgzPath,
    })
    assert.equal(archPreview.candidates.length, 1)
    assert.equal(installer.cancelStaging(archPreview.stagingId), true)

    // 4. Built-in Apps catalog, install, preserve vault/ data on update
    const catalog1 = listBuiltinApps(registry)
    assert.equal(catalog1.length, 1)
    assert.equal(catalog1[0].installed, false)
    assert.equal(catalog1[0].highlights?.length, 2)

    const bi = installBuiltinApp(registry, 'demo-builtin', {
      displayMode: 'sidebar',
      shellBinaryPath: join(PLUGIN_ROOT, 'native/bin/dsh-app-shell'),
      skipCodesign: true,
    })
    assert.equal(bi.manifest.source?.kind, 'builtin')
    assert.equal(bi.manifest.displayMode, 'sidebar')

    // Simulate user data in vault/ and newer built-in version 1.1.0
    mkdirSync(join(bi.appDir, 'vault'), { recursive: true })
    writeFileSync(join(bi.appDir, 'vault', 'my-note.md'), 'keep me!', 'utf8')
    writeFileSync(
      join(fakePluginRoot, 'builtin-apps', 'demo-builtin', 'app.json'),
      JSON.stringify({
        schemaVersion: 2,
        id: 'demo-builtin',
        name: 'Demo Builtin',
        description: 'Flagship built-in app',
        version: '1.1.0',
        icon: 'icon.svg',
        displayMode: 'sidebar',
        hasMainView: true,
      }),
    )
    const catalog2 = listBuiltinApps(registry)
    assert.equal(catalog2[0].installed, true)
    assert.equal(catalog2[0].hasUpdate, true)

    await installer.updateInstalledApp('demo-builtin', {
      shellBinaryPath: join(PLUGIN_ROOT, 'native/bin/dsh-app-shell'),
      skipCodesign: true,
    })
    assert.equal(registry.readManifest('demo-builtin')?.version, '1.1.0')
    assert.equal(readFileSync(join(bi.appDir, 'vault', 'my-note.md'), 'utf8'), 'keep me!')
  } finally {
    installer.dispose()
    permissions.dispose()
    await bridge.stop()
    dirs.cleanup()
  }
})

test('v0.5 Pillar 5: Versioned Onboarding v2 & dynamic Better PTC / Better Ask scope hot-switching', async () => {
  const dirs = makeTempDirs()
  const { ctx } = makeMockCtx()
  let activeAskFilter = undefined
  let activePtcFilter = undefined

  const cordisCtx = new Context()
  cordisCtx.provide('sessionController', ctx.sessionController)
  cordisCtx.provide('betterAskUser', {
    requireVisualForPreset: () => () => {},
    setSessionScopeFilter(fn) {
      activeAskFilter = fn
    },
  })
  cordisCtx.provide('betterPtc', {
    setScopeFilter(fn) {
      activePtcFilter = fn
    },
  })

  const prevDataDir = process.env.DSH_APP_CENTER_DIR
  const prevAppsDir = process.env.DSH_APP_CENTER_APPLICATIONS_DIR
  process.env.DSH_APP_CENTER_DIR = dirs.dataDir
  process.env.DSH_APP_CENTER_APPLICATIONS_DIR = dirs.applicationsDir

  try {
    await cordisCtx.plugin({ name: 'dsh-app-center', apply })
    const settingsSvc = cordisCtx.get('appCenterSettings')

    // Default state: onboardingCompletedVersion === 0, currentOnboardingVersion === 4, scopes default
    const st0 = await settingsSvc.getState()
    assert.equal(st0.onboardingCompletedVersion, 0)
    assert.equal(st0.currentOnboardingVersion, 4)
    assert.deepEqual(st0.pluginScopes, {
      betterPtc: 'app-center-only',
      betterAsk: 'app-center-only',
      visualChat: 'all',
    })

    // Dynamic filters installed immediately: betterAsk/betterPtc app-center-only
    assert.equal(typeof activeAskFilter, 'function')
    assert.equal(typeof activePtcFilter, 'function')
    assert.equal(activeAskFilter({ preset: 'app-center-ordinary' }), true)
    assert.equal(activeAskFilter({ preset: 'ptc', cwd: '/tmp/other-project' }), false)
    assert.equal(activePtcFilter({ spec: { cwd: join(dirs.dataDir, 'apps', 'demo') } }), true)
    assert.equal(activePtcFilter({ spec: { cwd: '/tmp/other-project' } }), false)

    // completeOnboarding switches betterPtc -> 'all', keeps betterAsk -> 'app-center-only' live!
    const doneRes = await settingsSvc.completeOnboarding({
      version: 4,
      mode: 'ordinary',
      pluginScopes: { betterPtc: 'all', betterAsk: 'app-center-only' },
    })
    assert.equal(doneRes.onboardingCompletedVersion, 4)
    assert.equal(activePtcFilter, null)
    assert.equal(typeof activeAskFilter, 'function')

    // setPluginScopes hot-switches betterAsk -> 'all', betterPtc -> 'app-center-only'
    await settingsSvc.setPluginScopes({
      pluginScopes: { betterAsk: 'all', betterPtc: 'app-center-only' },
    })
    assert.equal(activeAskFilter, null)
    assert.equal(typeof activePtcFilter, 'function')
  } finally {
    await cordisCtx.fiber.dispose()
    await new Promise((r) => setTimeout(r, 30))
    if (prevDataDir === undefined) delete process.env.DSH_APP_CENTER_DIR
    else process.env.DSH_APP_CENTER_DIR = prevDataDir
    if (prevAppsDir === undefined) delete process.env.DSH_APP_CENTER_APPLICATIONS_DIR
    else process.env.DSH_APP_CENTER_APPLICATIONS_DIR = prevAppsDir
    dirs.cleanup()
  }
})

test('v0.5 P1 regression: real built-in apps install & package as .app out-of-the-box (fresh dist mtime + DSH_APP_CENTER_PLUGIN_ROOT/NODE_PATH)', () => {
  const dirs = makeTempDirs()
  try {
    const registry = new AppRegistry({
      dataDir: dirs.dataDir,
      applicationsDir: dirs.applicationsDir,
      pluginRoot: PLUGIN_ROOT,
    })
    const shellBin = join(PLUGIN_ROOT, 'native/bin/dsh-app-shell')
    for (const builtinId of ['knowledge-studio', 'paper-reader']) {
      const installed = installBuiltinApp(registry, builtinId, {
        displayMode: 'both',
        shellBinaryPath: shellBin,
        skipCodesign: true,
      })
      assert.equal(installed.manifest.displayMode, 'both')

      // Incremental build check skips cleanly because prebuilt ui/dist/main.js mtime is fresh
      const inc = runAppBuildIfPresent(installed.appDir, { pluginRoot: PLUGIN_ROOT })
      assert.equal(inc.ran, false)
      assert.equal(inc.skipped, true)

      // Packaging via packageAppById works out-of-the-box with zero manual touch
      const packed = packageAppById(installed.appId, {
        dataDir: dirs.dataDir,
        applicationsDir: dirs.applicationsDir,
        pluginRoot: PLUGIN_ROOT,
        shellBinaryPath: shellBin,
      })
      assert.equal(packed.signed, true)
      assert.ok(existsSync(packed.bundlePath))

      // Forced rebuild from isolated temp appDir also succeeds via DSH_APP_CENTER_PLUGIN_ROOT + NODE_PATH
      const forced = runAppBuildIfPresent(installed.appDir, {
        force: true,
        pluginRoot: PLUGIN_ROOT,
      })
      assert.equal(forced.ran, true)
    }
  } finally {
    dirs.cleanup()
  }
})

test('Upgrade A: Global App Models (DeepSeek Flash high/low defaults, setAppModels RPC) & Zero-Session Direct LLM API (/v1/llm/*)', async () => {
  const dirs = makeTempDirs()
  const { ctx } = makeMockCtx()
  let sessionCreateCount = 0
  const selectedSessionModels = []
  const llmStreamCalls = []

  const origCreate = ctx.sessionController.create
  ctx.sessionController.create = async (req) => {
    sessionCreateCount += 1
    return origCreate(req)
  }
  ctx.sessionController.selectModel = async (req) => {
    selectedSessionModels.push(req)
    return { ok: true }
  }
  ctx.sessionController.modelCatalog = async () => ({
    default: { provider: 'openai', model: 'gpt-4o' },
    routableProviders: ['openai', 'deepseek'],
    groups: [
      {
        id: 'openai',
        name: 'OpenAI',
        models: [{ id: 'gpt-4o', name: 'GPT-4o' }],
      },
      {
        id: 'deepseek',
        name: 'DeepSeek',
        models: [
          {
            id: 'deepseek-v4-flash',
            name: 'DeepSeek Flash',
            reasoning: {
              defaultEffort: 'medium',
              efforts: [
                { id: 'low', name: 'Low' },
                { id: 'medium', name: 'Medium' },
                { id: 'high', name: 'High' },
              ],
            },
          },
        ],
      },
    ],
    failures: [],
  })

  ctx.llm = {
    async *stream(options) {
      llmStreamCalls.push(options)
      yield { type: 'reasoning-delta', index: 0, text: 'thinking...' }
      yield { type: 'text-delta', index: 1, text: 'Hello ' }
      yield { type: 'text-delta', index: 1, text: 'zero-session!' }
      yield { type: 'usage', usage: { inputTokens: 10, outputTokens: 5, totalTokens: 15 } }
      yield { type: 'finish', reason: { kind: 'stop' } }
    },
  }

  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const permissions = new PermissionManager(registry)
  const bridge = new CapabilityBridge(ctx, registry, permissions)

  try {
    const info = await bridge.start()
    const rpc = createTypertTestCaller({ ctx, registry, permissions, bridge })
    const owner = { principal: { kind: 'owner' } }
    const sig = new AbortController().signal

    // 1. resolveDefaultAppModels picks DeepSeek Flash (high / low) and falls back cleanly when Flash absent
    const fallbackDef = resolveDefaultAppModels({
      default: { provider: 'openai', model: 'gpt-4o' },
      routableProviders: ['openai'],
      groups: [{ id: 'openai', name: 'OpenAI', models: [{ id: 'gpt-4o', name: 'GPT-4o' }] }],
      failures: [],
    })
    assert.equal(fallbackDef.primary?.model, 'gpt-4o')
    assert.equal(fallbackDef.auxiliary?.model, 'gpt-4o')

    // 2. getState returns effective DeepSeek Flash High / Low by default
    const st0 = await rpc('getState', {}, sig, owner)
    assert.equal(st0.ok, true)
    assert.equal(st0.value.appModels.configured.primary, null)
    assert.equal(st0.value.appModels.configured.auxiliary, null)
    assert.deepEqual(st0.value.appModels.effective.primary, {
      provider: 'deepseek',
      model: 'deepseek-v4-flash',
      reasoningEffort: 'high',
    })
    assert.deepEqual(st0.value.appModels.effective.auxiliary, {
      provider: 'deepseek',
      model: 'deepseek-v4-flash',
      reasoningEffort: 'low',
    })

    // 3. Bridge /v1/llm/models, /v1/llm/complete, /v1/llm/stream call ctx.llm.stream directly with ZERO sessionController.create!
    const draft = registry.createDraftApp({ idea: 'LLM Test App', name: 'LlmTester' })
    const headers = {
      Authorization: `Bearer ${draft.appToken}`,
      'X-DSH-App-Id': draft.appId,
      'Content-Type': 'application/json',
    }

    const modelsRes = await fetch(`${info.httpUrl}/v1/llm/models`, { headers }).then((r) => r.json())
    assert.equal(modelsRes.ok, true)
    assert.equal(modelsRes.effective.primary.model, 'deepseek-v4-flash')
    assert.equal(modelsRes.effective.primary.reasoningEffort, 'high')
    assert.equal(modelsRes.effective.auxiliary.reasoningEffort, 'low')

    const compAux = await fetch(`${info.httpUrl}/v1/llm/complete`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        role: 'auxiliary',
        system: 'Translate cleanly.',
        prompt: 'Hello',
      }),
    }).then((r) => r.json())
    assert.equal(compAux.ok, true)
    assert.equal(compAux.text, 'Hello zero-session!')
    assert.equal(compAux.reasoning, 'thinking...')
    assert.equal(compAux.usage?.totalTokens, 15)
    assert.equal(compAux.model.model, 'deepseek-v4-flash')
    assert.equal(compAux.model.reasoningEffort, 'low')

    // SSE stream with primary role
    const streamRes = await fetch(`${info.httpUrl}/v1/llm/stream`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        role: 'primary',
        messages: [
          { role: 'user', content: 'Summarize paper' },
          { role: 'assistant', content: 'Sure' },
          { role: 'user', content: 'Go ahead' },
        ],
      }),
    })
    assert.equal(streamRes.status, 200)
    assert.ok(streamRes.headers.get('content-type')?.includes('text/event-stream'))
    const sseText = await streamRes.text()
    assert.ok(sseText.includes('"type":"reasoning-delta"'))
    assert.ok(sseText.includes('"type":"text-delta"'))
    assert.ok(sseText.includes('"type":"done"'))
    assert.equal(llmStreamCalls.at(-1)?.reasoningEffort, 'high')
    assert.equal(sessionCreateCount, 0, 'Direct /v1/llm/* MUST NOT create any DSH session!')

    // 4. setAppModels RPC persists override & resets back to default on null
    const setCustom = await rpc(
      'setAppModels',
      { primary: { provider: 'openai', model: 'gpt-4o' } },
      sig,
      owner,
    )
    assert.equal(setCustom.ok, true)
    assert.equal(setCustom.value.appModels.effective.primary?.model, 'gpt-4o')
    assert.equal(setCustom.value.appModels.effective.auxiliary?.model, 'deepseek-v4-flash')

    // POST /v1/agent/sessions without explicit model auto-applies effective primary model (gpt-4o)!
    const sessRes = await fetch(`${info.httpUrl}/v1/agent/sessions`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ preset: 'ptc' }),
    }).then((r) => r.json())
    assert.equal(sessRes.ok, true)
    assert.equal(sessionCreateCount, 1)
    assert.equal(selectedSessionModels.at(-1)?.model, 'gpt-4o')

    const resetPrimary = await rpc('setAppModels', { primary: null }, sig, owner)
    assert.equal(resetPrimary.ok, true)
    assert.equal(resetPrimary.value.appModels.configured.primary, null)
    assert.equal(resetPrimary.value.appModels.effective.primary?.model, 'deepseek-v4-flash')
    assert.equal(resetPrimary.value.appModels.effective.primary?.reasoningEffort, 'high')

    // 5. Disabling capabilities.agent blocks /v1/llm/complete with 403
    registry.updateCapabilities(draft.appId, { agent: false })
    const denied = await fetch(`${info.httpUrl}/v1/llm/complete`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ prompt: 'blocked' }),
    })
    assert.equal(denied.status, 403)
  } finally {
    permissions.dispose()
    await bridge.stop()
    dirs.cleanup()
  }
})

test('v0.6 Wave 1: Zero-TCC per-app Info.plist, HelperManager IPC, centralized hotkeys, floating webhook/WS, and hidden-tag sessions CRUD', async () => {
  const dirs = makeTempDirs()
  const { ctx } = makeMockCtx()
  const createPayloads = []
  const deletedSessions = []

  const origCreate = ctx.sessionController.create
  ctx.sessionController.create = async (req) => {
    createPayloads.push(req)
    return origCreate(req)
  }
  ctx.sessionController.delete = async ({ sessionId }) => {
    deletedSessions.push(sessionId)
    return { deleted: true }
  }

  // 1. Verify Zero-TCC per-app Info.plist vs Helper Info.plist
  const userPlist = buildInfoPlist({
    manifest: {
      schemaVersion: 2,
      id: 'zero-tcc',
      name: 'ZeroTCC',
      description: 'test',
      version: '1.0.0',
      icon: 'icon.svg',
    },
    executableName: 'zero-tcc',
  })
  assert.equal(userPlist.includes('NSMicrophoneUsageDescription'), false, 'User .app must NOT declare NSMicrophoneUsageDescription')

  const helperPlist = buildHelperInfoPlist()
  assert.ok(helperPlist.includes(HELPER_BUNDLE_ID))
  assert.ok(helperPlist.includes('<key>LSUIElement</key>'))
  assert.ok(helperPlist.includes('<key>NSMicrophoneUsageDescription</key>'))

  // 2. Verify HelperManager.ensureInstalled() installs once and skips re-install when SHA matches
  const installOnlyHelper = new HelperManager({
    dataDir: dirs.dataDir,
    pluginRoot: PLUGIN_ROOT,
    skipCodesign: true,
    disabled: true,
  })
  const inst1 = installOnlyHelper.ensureInstalled()
  assert.equal(inst1.installed, true)
  assert.equal(inst1.updated, true)
  const inst2 = installOnlyHelper.ensureInstalled()
  assert.equal(inst2.installed, true)
  assert.equal(inst2.updated, false, 'Helper must NOT be reinstalled/re-signed when SHA is unchanged')

  // 3. Mock Helper HTTP server for full Bridge + RPC + WS E2E
  const helperToken = 'helper-secret-token-v06-1234567890'
  const helperCalls = []
  const helperServer = createServer(async (req, res) => {
    const u = new URL(req.url || '/', 'http://127.0.0.1')
    const chunks = []
    for await (const c of req) chunks.push(c)
    const body = chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {}
    if (req.headers.authorization !== `Bearer ${helperToken}`) {
      res.writeHead(401, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ ok: false, error: 'Unauthorized' }))
      return
    }
    helperCalls.push({ method: req.method, path: u.pathname, body })
    const okJson = (payload) => {
      res.writeHead(200, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify(payload))
    }
    if (u.pathname === '/helper/health') {
      return okJson({
        ok: true,
        pid: process.pid,
        micPermission: 'authorized',
        accessibilityTrusted: true,
        hotkeys: [{ id: 'notes:toggle-floating', appId: 'notes', shortcut: 'opt+space', action: 'toggle-floating' }],
        floatingPanels: [{ appId: 'notes', visible: true }],
      })
    }
    if (u.pathname === '/helper/mic/start') return okJson({ ok: true, recordingId: 'rec-1' })
    if (u.pathname === '/helper/mic/level') return okJson({ ok: true, recording: true, level: 0.42, durationMs: 320 })
    if (u.pathname === '/helper/mic/stop') {
      return okJson({ ok: true, wavBase64: Buffer.from('RIFFfakeWAVE').toString('base64'), durationMs: 950 })
    }
    if (u.pathname === '/helper/mic/cancel') return okJson({ ok: true })
    if (u.pathname === '/helper/hotkeys/sync') {
      return okJson({ ok: true, registered: (body.bindings || []).map((b) => b.id), conflicts: [] })
    }
    if (u.pathname === '/helper/floating/open') return okJson({ ok: true, visible: true })
    if (u.pathname === '/helper/floating/toggle') return okJson({ ok: true, visible: true })
    if (u.pathname === '/helper/floating/resize') return okJson({ ok: true })
    if (u.pathname === '/helper/floating/close') return okJson({ ok: true, visible: false })
    res.writeHead(404)
    res.end('{}')
  })

  await new Promise((r) => helperServer.listen(0, '127.0.0.1', r))
  const helperPort = helperServer.address().port

  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const helperManager = new HelperManager({
    dataDir: dirs.dataDir,
    pluginRoot: PLUGIN_ROOT,
    mockControlBaseUrl: `http://127.0.0.1:${helperPort}`,
    mockToken: helperToken,
  })
  const permissions = new PermissionManager(registry)
  const bridge = new CapabilityBridge(ctx, registry, permissions, { helperManager })

  try {
    const info = await bridge.start()
    const rpc = createTypertTestCaller({ ctx, registry, permissions, bridge, helperManager })
    const owner = { principal: { kind: 'owner' } }
    const sig = new AbortController().signal

    const draft = registry.createDraftApp({ idea: '随记应用', name: '随记' })
    registry.updateCapabilities(draft.appId, { agent: true, stt: true })
    const headers = {
      Authorization: `Bearer ${draft.appToken}`,
      'X-DSH-App-Id': draft.appId,
      'Content-Type': 'application/json',
    }

    // 4. Centralized hotkeys RPC + conflict detection + Helper sync
    const setHk1 = await rpc(
      'setHotkey',
      {
        binding: {
          id: `${draft.appId}:toggle-floating`,
          appId: draft.appId,
          shortcut: 'opt+space',
          action: 'toggle-floating',
          label: '随记悬浮胶囊',
          enabled: true,
        },
      },
      sig,
      owner,
    )
    assert.equal(setHk1.ok, true)
    assert.equal(setHk1.value.conflicts.length, 0)
    assert.ok(helperCalls.some((c) => c.path === '/helper/hotkeys/sync'))

    const setHkConflict = await rpc(
      'setHotkey',
      {
        binding: {
          id: 'other:hk',
          appId: 'other',
          shortcut: 'OPT+SPACE',
          action: 'focus-app',
          label: '冲突快捷键',
          enabled: true,
        },
      },
      sig,
      owner,
    )
    assert.equal(setHkConflict.ok, true)
    assert.equal(setHkConflict.value.conflicts.length, 1)

    const listedHk = await rpc('listHotkeys', undefined, sig, owner)
    assert.equal(listedHk.ok, true)
    assert.equal(listedHk.value.hotkeys.length, 2)

    const removedHk = await rpc('removeHotkey', { id: 'other:hk' }, sig, owner)
    assert.equal(removedHk.ok, true)
    assert.equal(removedHk.value.removed, true)

    // 5. Helper status, floating open/close RPCs & Bridge endpoints
    const helperSt = await rpc('getHelperStatus', undefined, sig, owner)
    assert.equal(helperSt.ok, true)
    assert.equal(helperSt.value.running, true)
    assert.equal(helperSt.value.micPermission, 'authorized')

    const openFl = await rpc('openAppFloating', { appId: draft.appId, width: 420, height: 72 }, sig, owner)
    assert.equal(openFl.ok, true)
    assert.equal(openFl.value.visible, true)

    const resizeFl = await fetch(`${info.httpUrl}/v1/floating/resize`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ width: 420, height: 280 }),
    }).then((r) => r.json())
    assert.equal(resizeFl.ok, true)

    const closeFl = await rpc('closeAppFloating', { appId: draft.appId }, sig, owner)
    assert.equal(closeFl.ok, true)
    assert.equal(closeFl.value.visible, false)

    // 6. Helper-backed audio capture (`/v1/stt/record/{start,level,stop,cancel}`)
    const recStart = await fetch(`${info.httpUrl}/v1/stt/record/start`, { method: 'POST', headers, body: '{}' }).then((r) => r.json())
    assert.equal(recStart.ok, true)
    assert.equal(recStart.recordingId, 'rec-1')
    const recLevel = await fetch(`${info.httpUrl}/v1/stt/record/level`, { headers }).then((r) => r.json())
    assert.equal(recLevel.level, 0.42)
    const recStop = await fetch(`${info.httpUrl}/v1/stt/record/stop`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ transcribe: true }),
    }).then((r) => r.json())
    assert.equal(recStop.ok, true)
    assert.ok(recStop.text.startsWith('transcribed('))
    const recCancel = await fetch(`${info.httpUrl}/v1/stt/record/cancel`, { method: 'POST', headers, body: '{}' }).then((r) => r.json())
    assert.equal(recCancel.ok, true)

    // 7. Helper webhook `POST /v1/internal/helper/event` -> auth check + toggle-floating + WS broadcast!
    const badWebhook = await fetch(`${info.httpUrl}/v1/internal/helper/event`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-DSH-Helper-Token': 'wrong' },
      body: JSON.stringify({ type: 'hotkey:triggered', appId: draft.appId }),
    })
    assert.equal(badWebhook.status, 401)

    const wsEventReceived = new Promise((resolveEv, rejectEv) => {
      const ws = new WebSocket(`${info.wsUrl}?appId=${encodeURIComponent(draft.appId)}&token=${encodeURIComponent(draft.appToken)}`)
      const timer = setTimeout(() => { ws.close(); rejectEv(new Error('WS hotkey event timeout')) }, 4_000)
      ws.addEventListener('message', (ev) => {
        const parsed = JSON.parse(String(ev.data))
        if (parsed.type === 'ready') {
          void fetch(`${info.httpUrl}/v1/internal/helper/event`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-DSH-Helper-Token': helperToken },
            body: JSON.stringify({
              type: 'hotkey:triggered',
              bindingId: `${draft.appId}:toggle-floating`,
              appId: draft.appId,
              action: 'toggle-floating',
              shortcut: 'opt+space',
              phase: 'down',
            }),
          })
        } else if (parsed.type === 'hotkey:triggered') {
          clearTimeout(timer)
          ws.close()
          resolveEv(parsed)
        }
      })
    })
    const hkPayload = await wsEventReceived
    assert.equal(hkPayload.shortcut, 'opt+space')
    assert.ok(helperCalls.some((c) => c.path === '/helper/floating/toggle'))

    // 8. Unified Hidden-Tag DSH Sessions (`scopeKey`, `hidden`, `PATCH`, `DELETE`, `listHiddenSessionIds`)
    const s1 = await fetch(`${info.httpUrl}/v1/agent/sessions`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ scopeKey: 'paper:1706', title: 'Attention 讨论', hidden: true }),
    }).then((r) => r.json())
    assert.equal(s1.ok, true)
    assert.equal(s1.hidden, true)
    assert.equal(s1.scopeKey, 'paper:1706')
    assert.deepEqual(createPayloads.at(-1)?.metadata, {
      dshAppCenter: true,
      appId: draft.appId,
      scopeKey: 'paper:1706',
      hidden: true,
    })

    const s2 = await fetch(`${info.httpUrl}/v1/agent/sessions`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ scopeKey: 'paper:2312', title: 'Mamba 讨论' }),
    }).then((r) => r.json())
    assert.equal(s2.ok, true)

    const scopedList = await fetch(`${info.httpUrl}/v1/agent/sessions?scopeKey=paper:1706`, { headers }).then((r) => r.json())
    assert.equal(scopedList.sessions.length, 1)
    assert.equal(scopedList.sessions[0].id, s1.sessionId)

    const msgs = await fetch(`${info.httpUrl}/v1/agent/sessions/${s1.sessionId}/messages`, { headers }).then((r) => r.json())
    assert.equal(msgs.ok, true)
    assert.equal(msgs.title, 'Attention 讨论')
    assert.equal(msgs.scopeKey, 'paper:1706')
    assert.ok(msgs.messages[0].id)

    const patched = await fetch(`${info.httpUrl}/v1/agent/sessions/${s1.sessionId}`, {
      method: 'PATCH',
      headers,
      body: JSON.stringify({ title: 'Transformer 精读', scopeKey: 'paper:1706-v2' }),
    }).then((r) => r.json())
    assert.equal(patched.ok, true)
    assert.equal(patched.session.title, 'Transformer 精读')

    const hiddenRpc = await rpc('listHiddenSessionIds', undefined, sig, owner)
    assert.equal(hiddenRpc.ok, true)
    assert.ok(hiddenRpc.value.sessionIds.includes(s1.sessionId))
    assert.ok(hiddenRpc.value.sessionIds.includes(s2.sessionId))

    const delSess = await fetch(`${info.httpUrl}/v1/agent/sessions/${s1.sessionId}`, {
      method: 'DELETE',
      headers,
    }).then((r) => r.json())
    assert.equal(delSess.ok, true)
    assert.equal(delSess.deleted, true)
    assert.ok(deletedSessions.includes(s1.sessionId))

    const hiddenAfterDel = await rpc('listHiddenSessionIds', undefined, sig, owner)
    assert.equal(hiddenAfterDel.value.sessionIds.includes(s1.sessionId), false)

    // 9. Wave 4: GenUI lazy runtime asset serving (`/v1/apps/:id/t/:tok/sdk/genui-assets/*.js` & `/v1/apps/:id/sdk/genui-assets/*.js`)
    const genuiTokRes = await fetch(
      `${info.httpUrl}/v1/apps/${draft.appId}/t/${encodeURIComponent(draft.appToken)}/sdk/genui-assets/echarts-core.js`,
    )
    assert.equal(genuiTokRes.status, 200)
    assert.ok(genuiTokRes.headers.get('content-type')?.includes('javascript'))
    assert.ok(genuiTokRes.headers.get('cache-control')?.includes('immutable'))
    assert.ok((await genuiTokRes.text()).length > 1000)

    const genuiLegacyRes = await fetch(
      `${info.httpUrl}/v1/apps/${draft.appId}/sdk/genui-assets/mermaid.js?token=${encodeURIComponent(draft.appToken)}`,
    )
    assert.equal(genuiLegacyRes.status, 200)

    const genuiBadName = await fetch(
      `${info.httpUrl}/v1/apps/${draft.appId}/t/${encodeURIComponent(draft.appToken)}/sdk/genui-assets/..%2fpackage.json`,
    )
    assert.equal(genuiBadName.status, 404)

    // 10. Wave 4: External Obsidian Vault FS endpoints (mkdir, rename-file, delete-file, hidden .obsidian/.trash filter, root protection)
    const mkRes = await fetch(`${info.httpUrl}/v1/system/mkdir`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ path: 'vault/sub/deep' }),
    }).then((r) => r.json())
    assert.equal(mkRes.ok, true)

    await fetch(`${info.httpUrl}/v1/system/write-file`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ path: 'vault/.obsidian/app.json', content: '{}' }),
    })
    await fetch(`${info.httpUrl}/v1/system/write-file`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ path: 'vault/.trash/old.md', content: 'old' }),
    })
    await fetch(`${info.httpUrl}/v1/system/write-file`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ path: 'vault/sub/draft.md', content: '# Draft' }),
    })

    // Default list-dir skips .obsidian and .trash
    const listDefault = await fetch(`${info.httpUrl}/v1/system/list-dir`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ path: 'vault', recursive: true }),
    }).then((r) => r.json())
    assert.equal(listDefault.ok, true)
    assert.equal(listDefault.entries.some((e) => e.name === '.obsidian' || e.name === '.trash'), false)
    assert.equal(listDefault.entries.some((e) => e.name === 'draft.md'), true)

    // includeHidden: true exposes dot-dirs when requested
    const listHidden = await fetch(`${info.httpUrl}/v1/system/list-dir`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ path: 'vault', recursive: false, includeHidden: true }),
    }).then((r) => r.json())
    assert.equal(listHidden.entries.some((e) => e.name === '.obsidian'), true)

    // rename-file moves file cleanly
    const renRes = await fetch(`${info.httpUrl}/v1/system/rename-file`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ from: 'vault/sub/draft.md', to: 'vault/sub/final.md' }),
    }).then((r) => r.json())
    assert.equal(renRes.ok, true)

    // delete-file deletes file, refuses deleting appDir root!
    const delFile = await fetch(`${info.httpUrl}/v1/system/delete-file`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ path: 'vault/sub/final.md' }),
    }).then((r) => r.json())
    assert.equal(delFile.ok, true)
    assert.equal(delFile.deleted, true)

    const delAppRoot = await fetch(`${info.httpUrl}/v1/system/delete-file`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ path: draft.appDir, recursive: true }),
    })
    assert.equal(delAppRoot.status, 403)
  } finally {
    permissions.dispose()
    helperManager.dispose()
    await bridge.stop()
    await new Promise((r) => helperServer.close(r))
    dirs.cleanup()
  }
})

test('Wave 5: Global Direct LLM Concurrency Queue (default 20, FIFO, abort-safe) & Structured JSON (native, silent fallback, 3x auto-retry)', async () => {
  // 1. Direct unit tests for AsyncConcurrencyQueue & parseStrictJsonOutput
  const q = new AsyncConcurrencyQueue(2)
  assert.deepEqual(q.getStats(), { active: 0, queued: 0, maxConcurrency: 2 })
  const r1 = await q.acquire()
  const r2 = await q.acquire()
  assert.deepEqual(q.getStats(), { active: 2, queued: 0, maxConcurrency: 2 })

  const order = []
  const acAborted = new AbortController()
  const p3 = q.acquire().then((rel) => { order.push('p3'); return rel })
  const pAborted = q.acquire(acAborted.signal)
  const p4 = q.acquire().then((rel) => { order.push('p4'); return rel })
  assert.equal(q.getStats().queued, 3)

  // Abort queued waiter cleanly without leaking a slot
  acAborted.abort()
  await assert.rejects(() => pAborted, /Aborted/)
  assert.equal(q.getStats().queued, 2)

  // Release idempotency + FIFO wake
  r1()
  r1() // second call must be a no-op
  const r3 = await p3
  assert.deepEqual(order, ['p3'])
  assert.equal(q.getStats().active, 2)

  // Increasing limit wakes waiting p4 immediately
  q.setLimit(3)
  const r4 = await p4
  assert.deepEqual(order, ['p3', 'p4'])
  r2(); r3(); r4()
  assert.deepEqual(q.getStats(), { active: 0, queued: 0, maxConcurrency: 3 })

  // parseStrictJsonOutput handles raw, fenced ```json```, and outermost balanced JSON
  assert.deepEqual(parseStrictJsonOutput('{"a":1}').value, { a: 1 })
  assert.deepEqual(parseStrictJsonOutput('Here:\n```json\n{"b":[1,2]}\n```').value, { b: [1, 2] })
  assert.deepEqual(parseStrictJsonOutput('Sure! {"c":"ok"} thanks.').value, { c: 'ok' })
  assert.equal(parseStrictJsonOutput('not json at all').ok, false)

  // 2. Full Bridge + RPC E2E tests
  const dirs = makeTempDirs()
  const { ctx } = makeMockCtx()
  let llmHandler = async function* () {
    yield { type: 'text-delta', index: 0, text: '{"ok":true}' }
    yield { type: 'finish', reason: { kind: 'stop' } }
  }
  ctx.sessionController.modelCatalog = async () => ({
    default: { provider: 'deepseek', model: 'deepseek-v4-flash', reasoningEffort: 'high' },
    routableProviders: ['deepseek'],
    groups: [
      {
        id: 'deepseek',
        name: 'DeepSeek',
        models: [
          {
            id: 'deepseek-v4-flash',
            name: 'DeepSeek Flash',
            reasoning: {
              defaultEffort: 'medium',
              efforts: [{ id: 'low', name: 'Low' }, { id: 'high', name: 'High' }],
            },
          },
        ],
      },
    ],
    failures: [],
  })
  ctx.llm = {
    stream(options) {
      return llmHandler(options)
    },
  }

  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const permissions = new PermissionManager(registry)
  const bridge = new CapabilityBridge(ctx, registry, permissions)

  try {
    const info = await bridge.start()
    const rpc = createTypertTestCaller({ ctx, registry, permissions, bridge })
    const owner = { principal: { kind: 'owner' } }
    const sig = new AbortController().signal

    // Default concurrency = 20 in getState & state.json; clamped bounds on setLlmMaxConcurrency
    const st0 = await rpc('getState', {}, sig, owner)
    assert.equal(st0.ok, true)
    assert.equal(st0.value.llmMaxConcurrency, 20)
    assert.deepEqual(st0.value.llmQueue, { active: 0, queued: 0, maxConcurrency: 20 })

    const clampLow = await rpc('setLlmMaxConcurrency', { maxConcurrency: 0 }, sig, owner)
    assert.equal(clampLow.ok, true)
    assert.equal(clampLow.value.llmMaxConcurrency, 1)
    const clampHigh = await rpc('setLlmMaxConcurrency', { maxConcurrency: 500 }, sig, owner)
    assert.equal(clampHigh.ok, true)
    assert.equal(clampHigh.value.llmMaxConcurrency, 100)

    const setTwo = await rpc('setLlmMaxConcurrency', { maxConcurrency: 2 }, sig, owner)
    assert.equal(setTwo.ok, true)
    assert.equal(setTwo.value.llmMaxConcurrency, 2)
    assert.equal(registry.getLlmMaxConcurrency(), 2)

    const draft = registry.createDraftApp({ idea: 'Queue Test App', name: 'QueueTester' })
    const headers = {
      Authorization: `Bearer ${draft.appToken}`,
      'X-DSH-App-Id': draft.appId,
      'Content-Type': 'application/json',
    }

    // GET /v1/llm/models exposes llmQueue
    const modelsJson = await fetch(`${info.httpUrl}/v1/llm/models`, { headers }).then((r) => r.json())
    assert.deepEqual(modelsJson.llmQueue, { active: 0, queued: 0, maxConcurrency: 2 })

    // 3. Concurrency enforcement: limit=2, fire 5 concurrent requests -> maxActive <= 2, FIFO order
    let activeNow = 0
    let maxActiveSeen = 0
    const startedIds = []
    llmHandler = async function* (opts) {
      const tag = opts.messages?.[0]?.content?.[0]?.text || ''
      startedIds.push(tag)
      activeNow += 1
      if (activeNow > maxActiveSeen) maxActiveSeen = activeNow
      await new Promise((r) => setTimeout(r, 35))
      activeNow -= 1
      yield { type: 'text-delta', index: 0, text: `done:${tag}` }
      yield { type: 'finish', reason: { kind: 'stop' } }
    }

    const reqs = [1, 2, 3, 4, 5].map((i) =>
      fetch(`${info.httpUrl}/v1/llm/complete`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ prompt: `req-${i}` }),
      }).then((r) => r.json()),
    )
    const results = await Promise.all(reqs)
    assert.equal(maxActiveSeen, 2, 'Active concurrent LLM calls must never exceed maxConcurrency=2')
    assert.deepEqual(
      results.map((r) => r.text),
      ['done:req-1', 'done:req-2', 'done:req-3', 'done:req-4', 'done:req-5'],
    )
    assert.equal(startedIds.length, 5)
    assert.deepEqual(bridge.getLlmQueueStats(), { active: 0, queued: 0, maxConcurrency: 2 })

    // 4. Native responseFormat JSON success -> jsonMode: 'native', jsonRetries: 0, parsedJson populated
    const recordedNativeOpts = []
    llmHandler = async function* (opts) {
      recordedNativeOpts.push(opts)
      yield { type: 'text-delta', index: 0, text: '{"title":"Attention","tags":["NLP","Transformer"]}' }
      yield { type: 'finish', reason: { kind: 'stop' } }
    }
    const nativeRes = await fetch(`${info.httpUrl}/v1/llm/complete`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        prompt: 'Extract metadata',
        jsonSchema: { name: 'paper_meta', schema: { type: 'object', properties: { title: { type: 'string' } } } },
      }),
    }).then((r) => r.json())
    assert.equal(nativeRes.ok, true)
    assert.equal(nativeRes.jsonMode, 'native')
    assert.equal(nativeRes.jsonRetries, 0)
    assert.deepEqual(nativeRes.parsedJson, { title: 'Attention', tags: ['NLP', 'Transformer'] })
    assert.equal(recordedNativeOpts[0].responseFormat?.type, 'json_schema')

    // 5. Silent fallback when native responseFormat throws/errors -> jsonMode: 'prompt-fallback', jsonRetries: 0
    const fallbackCalls = []
    llmHandler = async function* (opts) {
      fallbackCalls.push(opts)
      if (opts.responseFormat) {
        const err = new Error('Unsupported parameter: responseFormat is not supported by this provider')
        err.status = 400
        throw err
      }
      yield { type: 'text-delta', index: 0, text: '```json\n{"fallback":true,"score":99}\n```' }
      yield { type: 'finish', reason: { kind: 'stop' } }
    }
    const fbRes = await fetch(`${info.httpUrl}/v1/llm/complete`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ prompt: 'Rate paper', responseFormat: 'json_object' }),
    }).then((r) => r.json())
    assert.equal(fbRes.ok, true)
    assert.equal(fbRes.jsonMode, 'prompt-fallback')
    assert.equal(fbRes.jsonRetries, 0)
    assert.deepEqual(fbRes.parsedJson, { fallback: true, score: 99 })
    assert.equal(JSON.parse(fbRes.text).fallback, true)
    assert.equal(fallbackCalls.length, 2)
    assert.ok(fallbackCalls[0].responseFormat)
    assert.equal(fallbackCalls[1].responseFormat, undefined)
    assert.ok(fallbackCalls[1].system?.includes('仅输出合法 JSON'))

    // 6. Auto-retry on invalid JSON: 2 invalid outputs + valid JSON on 3rd attempt -> jsonRetries: 2
    let retryAttempt = 0
    const retryMessagesCounts = []
    llmHandler = async function* (opts) {
      retryAttempt += 1
      retryMessagesCounts.push(opts.messages.length)
      if (retryAttempt <= 2) {
        yield { type: 'text-delta', index: 0, text: `Sorry, here is broken json {invalid_${retryAttempt}` }
      } else {
        yield { type: 'text-delta', index: 0, text: '{"recovered":true,"attempt":3}' }
      }
      yield { type: 'finish', reason: { kind: 'stop' } }
    }
    const retryOkRes = await fetch(`${info.httpUrl}/v1/llm/complete`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ prompt: 'Give JSON', json: true }),
    }).then((r) => r.json())
    assert.equal(retryOkRes.ok, true)
    assert.equal(retryOkRes.jsonRetries, 2)
    assert.deepEqual(retryOkRes.parsedJson, { recovered: true, attempt: 3 })
    assert.deepEqual(retryMessagesCounts, [1, 3, 5], 'Each retry must append assistant + corrective user turn')

    // 7. Exhausting all 3 retries (4 invalid outputs total) -> HTTP 502 LLM_INVALID_JSON with jsonRetries: 3
    let failCount = 0
    llmHandler = async function* () {
      failCount += 1
      yield { type: 'text-delta', index: 0, text: `still-broken-${failCount}` }
      yield { type: 'finish', reason: { kind: 'stop' } }
    }
    const failResp = await fetch(`${info.httpUrl}/v1/llm/complete`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ prompt: 'Give JSON', json: true }),
    })
    assert.equal(failResp.status, 502)
    const failBody = await failResp.json()
    assert.equal(failBody.ok, false)
    assert.equal(failBody.code, 'LLM_INVALID_JSON')
    assert.equal(failBody.jsonRetries, 3)
    assert.equal(failBody.lastText, 'still-broken-4')
    assert.equal(failCount, 4)

    // 8. JSON retry cache-preservation & token-guardrail:
    //    - Must NOT duplicate `Required JSON schema:` in `system` across retries (preserves Prefix Cache)
    //    - Must truncate giant malformed assistant replies (>1200 chars) in corrective retry history
    const seenSystems = []
    const seenEchoLengths = []
    let schemaAttempt = 0
    llmHandler = async function* (opts) {
      schemaAttempt += 1
      seenSystems.push(opts.system || '')
      if (opts.messages.length >= 2) {
        const lastAssistant = opts.messages[opts.messages.length - 2]
        const txt = Array.isArray(lastAssistant?.content) ? lastAssistant.content[0]?.text || '' : ''
        seenEchoLengths.push(txt.length)
      }
      if (schemaAttempt <= 2) {
        yield { type: 'text-delta', index: 0, text: 'X'.repeat(5000) }
      } else {
        yield { type: 'text-delta', index: 0, text: '{"title":"ok"}' }
      }
      yield { type: 'finish', reason: { kind: 'stop' } }
    }
    const schemaRetryRes = await fetch(`${info.httpUrl}/v1/llm/complete`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        prompt: 'Return title JSON',
        jsonSchema: { type: 'object', properties: { title: { type: 'string' } }, required: ['title'] },
      }),
    }).then((r) => r.json())
    assert.equal(schemaRetryRes.ok, true)
    assert.equal(schemaRetryRes.jsonRetries, 2)
    assert.equal(seenSystems.length, 3)
    for (const sys of seenSystems) {
      const occurrences = (sys.match(/Required JSON schema:/g) || []).length
      assert.equal(occurrences, 1, 'Required JSON schema must appear exactly once without duplicating across retries')
    }
    assert.equal(seenSystems[1], seenSystems[2], 'System prompt must stay byte-identical across retries for Prefix Cache')
    assert.ok(seenEchoLengths.length >= 2 && seenEchoLengths.every((len) => len < 1300), 'Giant malformed outputs must be truncated in retry history')
  } finally {
    permissions.dispose()
    await bridge.stop()
    dirs.cleanup()
  }
})

test('Direct-LLM multimodal: images + multipart messages + jsonSchema retries + IMAGE_UNSUPPORTED & allowImageFallback', async () => {
  const dirs = makeTempDirs()
  const { ctx } = makeMockCtx()
  let llmHandler = async function* () {
    yield { type: 'text-delta', index: 0, text: '{"ok":true}' }
    yield { type: 'finish', reason: { kind: 'stop' } }
  }
  ctx.sessionController.modelCatalog = async () => ({
    default: { provider: 'deepseek', model: 'deepseek-v4-flash', reasoningEffort: 'high' },
    routableProviders: ['deepseek'],
    groups: [
      {
        id: 'deepseek',
        name: 'DeepSeek',
        models: [
          {
            id: 'deepseek-v4-flash',
            name: 'DeepSeek Flash',
            reasoning: {
              defaultEffort: 'medium',
              efforts: [{ id: 'low', name: 'Low' }, { id: 'high', name: 'High' }],
            },
          },
        ],
      },
    ],
    failures: [],
  })
  ctx.llm = {
    stream(options) {
      return llmHandler(options)
    },
  }

  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const permissions = new PermissionManager(registry)
  const bridge = new CapabilityBridge(ctx, registry, permissions)

  const pngB64 = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10, 1, 2, 3, 4]).toString('base64')
  const jpgB64 = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10]).toString('base64')
  const webpB64 = Buffer.from('RIFF\x00\x00\x00\x00WEBP').toString('base64')

  try {
    const info = await bridge.start()
    const draft = registry.createDraftApp({ idea: 'Multimodal Paper App', name: 'PaperVision' })
    const headers = {
      Authorization: `Bearer ${draft.appToken}`,
      'X-DSH-App-Id': draft.appId,
      'Content-Type': 'application/json',
    }

    // 1. Top-level images ({ mediaType, data, name } + data:image/jpg;base64,...) + jsonSchema
    const recorded1 = []
    llmHandler = async function* (opts) {
      recorded1.push(opts)
      yield {
        type: 'text-delta',
        index: 0,
        text: '{"columns":2,"regions":[{"type":"figure","bbox":[0.1,0.2,0.5,0.6]}]}',
      }
      yield { type: 'finish', reason: { kind: 'stop' } }
    }

    const res1 = await fetch(`${info.httpUrl}/v1/llm/complete`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        prompt: 'Refine PDF page layout',
        images: [
          { mediaType: 'image/png', data: pngB64, name: 'page-1.png' },
          `data:image/jpg;base64,${jpgB64}`,
        ],
        jsonSchema: {
          name: 'layout_refinement',
          schema: { type: 'object', properties: { columns: { type: 'number' } } },
        },
      }),
    }).then((r) => r.json())

    assert.equal(res1.ok, true)
    assert.equal(res1.jsonMode, 'native')
    assert.equal(res1.jsonRetries, 0)
    assert.equal(res1.imageFallbackUsed, undefined)
    assert.deepEqual(res1.parsedJson, {
      columns: 2,
      regions: [{ type: 'figure', bbox: [0.1, 0.2, 0.5, 0.6] }],
    })
    assert.equal(recorded1.length, 1)
    const userContent1 = recorded1[0].messages[0].content
    assert.equal(userContent1.length, 3)
    assert.deepEqual(userContent1[0], { type: 'text', text: 'Refine PDF page layout' })
    assert.deepEqual(userContent1[1], {
      type: 'image',
      mediaType: 'image/png',
      data: pngB64,
      name: 'page-1.png',
    })
    assert.equal('mimeType' in userContent1[1], false)
    assert.deepEqual(userContent1[2], {
      type: 'image',
      mediaType: 'image/jpeg',
      data: jpgB64,
    })

    // 2. Multipart messages[].content (image + image_url) preserved across JSON auto-retry loop
    const recorded2 = []
    let attempt2 = 0
    llmHandler = async function* (opts) {
      attempt2 += 1
      recorded2.push(opts)
      if (attempt2 === 1) {
        yield { type: 'text-delta', index: 0, text: '{not-valid-json' }
      } else {
        yield { type: 'text-delta', index: 0, text: '{"blocks":[{"id":"b1","kind":"table"}]}' }
      }
      yield { type: 'finish', reason: { kind: 'stop' } }
    }

    const res2 = await fetch(`${info.httpUrl}/v1/llm/complete`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        messages: [
          {
            role: 'user',
            content: [
              { type: 'text', text: 'Detect table boundaries' },
              { type: 'image_url', image_url: { url: `data:image/webp;base64,${webpB64}` } },
            ],
          },
        ],
        json: true,
      }),
    }).then((r) => r.json())

    assert.equal(res2.ok, true)
    assert.equal(res2.jsonRetries, 1)
    assert.deepEqual(res2.parsedJson, { blocks: [{ id: 'b1', kind: 'table' }] })
    assert.equal(recorded2.length, 2)
    assert.deepEqual(recorded2[0].messages[0].content[1], {
      type: 'image',
      mediaType: 'image/webp',
      data: webpB64,
    })
    // Retry keeps the original multimodal user message intact while appending corrective turns
    assert.equal(recorded2[1].messages.length, 3)
    assert.deepEqual(recorded2[1].messages[0].content[1], {
      type: 'image',
      mediaType: 'image/webp',
      data: webpB64,
    })

    // 3. Validation guards: unsupported MIME, >4 images, >6 MiB image -> HTTP 400
    const badMime = await fetch(`${info.httpUrl}/v1/llm/complete`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        prompt: 'check',
        images: [`data:image/gif;base64,${pngB64}`],
      }),
    })
    assert.equal(badMime.status, 400)

    const tooMany = await fetch(`${info.httpUrl}/v1/llm/complete`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        prompt: 'check',
        images: [
          { mediaType: 'image/png', data: pngB64 },
          { mediaType: 'image/png', data: pngB64 },
          { mediaType: 'image/png', data: pngB64 },
          { mediaType: 'image/png', data: pngB64 },
          { mediaType: 'image/png', data: pngB64 },
        ],
      }),
    })
    assert.equal(tooMany.status, 400)

    const oversizedB64 = Buffer.alloc(6 * 1024 * 1024 + 16, 0x41).toString('base64')
    const tooBig = await fetch(`${info.httpUrl}/v1/llm/complete`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        prompt: 'check',
        images: [{ mediaType: 'image/png', data: oversizedB64 }],
      }),
    })
    assert.equal(tooBig.status, 400)

    // 4. Text-only model rejects image parts:
    //    (a) allowImageFallback omitted/false -> HTTP 400 with code: 'IMAGE_UNSUPPORTED' (no wasted JSON fallback retry!)
    const textOnlyCallsA = []
    llmHandler = async function* (opts) {
      textOnlyCallsA.push(opts)
      const hasImage = opts.messages.some(
        (m) => Array.isArray(m.content) && m.content.some((p) => p.type === 'image'),
      )
      if (hasImage) {
        const err = new Error('Model "deepseek-v4.1-flash" does not support image input.')
        err.status = 400
        throw err
      }
      yield { type: 'text-delta', index: 0, text: '{"columns":1}' }
      yield { type: 'finish', reason: { kind: 'stop' } }
    }

    const noFallbackResp = await fetch(`${info.httpUrl}/v1/llm/complete`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        prompt: 'Analyze page geometry',
        images: [{ mediaType: 'image/png', data: pngB64 }],
        jsonSchema: { name: 'layout', schema: { type: 'object' } },
      }),
    })
    assert.equal(noFallbackResp.status, 400)
    const noFallbackBody = await noFallbackResp.json()
    assert.equal(noFallbackBody.ok, false)
    assert.equal(noFallbackBody.code, 'IMAGE_UNSUPPORTED')
    assert.equal(textOnlyCallsA.length, 1, 'Must NOT trigger wasted retries when allowImageFallback is false')

    //    (b) allowImageFallback: true -> strips image parts, retries text-only, returns imageFallbackUsed: true + parsedJson
    const textOnlyCallsB = []
    llmHandler = async function* (opts) {
      textOnlyCallsB.push(opts)
      const hasImage = opts.messages.some(
        (m) => Array.isArray(m.content) && m.content.some((p) => p.type === 'image'),
      )
      if (hasImage) {
        yield {
          type: 'finish',
          reason: {
            kind: 'error',
            failure: { message: 'unknown variant `image_url`, expected `text`', status: 400 },
          },
        }
        return
      }
      yield { type: 'text-delta', index: 0, text: '{"columns":1,"source":"geometry-only"}' }
      yield { type: 'finish', reason: { kind: 'stop' } }
    }

    const withFallbackRes = await fetch(`${info.httpUrl}/v1/llm/complete`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        prompt: 'Analyze page geometry',
        images: [{ mediaType: 'image/png', data: pngB64 }],
        allowImageFallback: true,
        jsonSchema: { name: 'layout', schema: { type: 'object' } },
      }),
    }).then((r) => r.json())

    assert.equal(withFallbackRes.ok, true)
    assert.equal(withFallbackRes.imageFallbackUsed, true)
    assert.equal(withFallbackRes.jsonMode, 'native')
    assert.deepEqual(withFallbackRes.parsedJson, { columns: 1, source: 'geometry-only' })
    assert.equal(textOnlyCallsB.length, 2)
    assert.equal(
      textOnlyCallsB[0].messages[0].content.some((p) => p.type === 'image'),
      true,
    )
    assert.equal(
      textOnlyCallsB[1].messages[0].content.every((p) => p.type === 'text'),
      true,
    )

    //    (c) Text-only model that rejects BOTH image AND native responseFormat with allowImageFallback: true
    const dualFallbackCalls = []
    llmHandler = async function* (opts) {
      dualFallbackCalls.push(opts)
      const hasImage = opts.messages.some(
        (m) => Array.isArray(m.content) && m.content.some((p) => p.type === 'image'),
      )
      if (hasImage) {
        const err = new Error('This model does not support vision input')
        err.status = 400
        throw err
      }
      if (opts.responseFormat) {
        const err = new Error('Unsupported parameter: response_format')
        err.status = 400
        throw err
      }
      yield { type: 'text-delta', index: 0, text: '{"columns":2,"dualFallback":true}' }
      yield { type: 'finish', reason: { kind: 'stop' } }
    }

    const dualFallbackRes = await fetch(`${info.httpUrl}/v1/llm/complete`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        prompt: 'Analyze page',
        images: [`data:image/png;base64,${pngB64}`],
        allowImageFallback: true,
        jsonSchema: { name: 'layout', schema: { type: 'object' } },
      }),
    }).then((r) => r.json())

    assert.equal(dualFallbackRes.ok, true)
    assert.equal(dualFallbackRes.imageFallbackUsed, true)
    assert.equal(dualFallbackRes.jsonMode, 'prompt-fallback')
    assert.deepEqual(dualFallbackRes.parsedJson, { columns: 2, dualFallback: true })
    assert.equal(dualFallbackCalls.length, 3)

    //    (d) /v1/llm/stream with allowImageFallback: true retries text-only and marks imageFallbackUsed
    llmHandler = async function* (opts) {
      const hasImage = opts.messages.some(
        (m) => Array.isArray(m.content) && m.content.some((p) => p.type === 'image'),
      )
      if (hasImage) {
        throw new Error('Model does not support image input')
      }
      yield { type: 'text-delta', index: 0, text: 'streamed-fallback' }
      yield { type: 'finish', reason: { kind: 'stop' } }
    }
    const streamFbText = await fetch(`${info.httpUrl}/v1/llm/stream`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        prompt: 'Stream caption',
        images: [{ mediaType: 'image/png', data: pngB64 }],
        allowImageFallback: true,
      }),
    }).then((r) => r.text())
    assert.ok(streamFbText.includes('"text":"streamed-fallback"'))
    assert.ok(streamFbText.includes('"imageFallbackUsed":true'))
  } finally {
    permissions.dispose()
    await bridge.stop()
    dirs.cleanup()
  }
})

test('Direct-LLM VLM attachment materialization, vision catalog metadata, and IMAGE_UNSUPPORTED vs TRANSPORT classification', async () => {
  const dirs = makeTempDirs()
  const { ctx } = makeMockCtx()

  const savedImages = []
  let attSeq = 1
  ctx.attachments = {
    async saveImage(input) {
      savedImages.push(input)
      return {
        attachmentId: `att-${attSeq++}`,
        mediaType: input.mediaType,
        bytes: input.data.byteLength,
        width: 1024,
        height: 768,
        name: input.name,
      }
    },
  }

  let llmHandler = async function* () {
    yield { type: 'text-delta', index: 0, text: '{"ok":true}' }
    yield { type: 'finish', reason: { kind: 'stop' } }
  }

  // Path 1: sessionController.modelCatalog() returns models without supportsVision,
  // and ctx.llm.resolveModelInfo() enriches them with inputModalities / modalities / vision.
  ctx.sessionController.modelCatalog = async () => ({
    default: { provider: 'deepseek', model: 'deepseek-v4-flash', reasoningEffort: 'high' },
    routableProviders: ['deepseek', 'google'],
    groups: [
      {
        id: 'deepseek',
        name: 'DeepSeek',
        models: [
          { id: 'deepseek-v4-flash', name: 'DeepSeek Flash' },
          { id: 'deepseek-v4-pro', name: 'DeepSeek V4 Pro' },
        ],
      },
      {
        id: 'google',
        name: 'Google',
        models: [{ id: 'gemini-4-hydrogen', name: 'Gemini 4 Hydrogen' }],
      },
    ],
    failures: [],
  })

  ctx.llm = {
    listProviders() {
      return [
        { id: 'deepseek', name: 'DeepSeek' },
        { id: 'google', name: 'Google' },
      ]
    },
    async listModels(providerId) {
      if (providerId === 'deepseek') {
        return [
          { id: 'deepseek-v4-flash', name: 'DeepSeek Flash', inputModalities: ['text'] },
          { id: 'deepseek-v4-pro', name: 'DeepSeek V4 Pro' },
        ]
      }
      if (providerId === 'google') {
        return [{ id: 'gemini-4-hydrogen', name: 'Gemini 4 Hydrogen', vision: true }]
      }
      return []
    },
    async resolveModelInfo(providerId, modelId) {
      if (providerId === 'deepseek' && modelId === 'deepseek-v4-flash') {
        return { inputModalities: ['text'] }
      }
      if (providerId === 'deepseek' && modelId === 'deepseek-v4-pro') {
        return { modalities: { input: ['text', 'image'], output: ['text'] } }
      }
      if (providerId === 'google' && modelId === 'gemini-4-hydrogen') {
        return { vision: true }
      }
      return {}
    },
    stream(options) {
      return llmHandler(options)
    },
  }

  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const permissions = new PermissionManager(registry)
  const bridge = new CapabilityBridge(ctx, registry, permissions)

  const pngBytes = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10, 1, 2, 3, 4, 5, 6])
  const pngB64 = pngBytes.toString('base64')
  const pngDataUrl = `data:image/png;base64,${pngB64}`

  try {
    const info = await bridge.start()
    const draft = registry.createDraftApp({ idea: 'VLM Attachment Test App', name: 'VlmTester' })
    const headers = {
      Authorization: `Bearer ${draft.appToken}`,
      'X-DSH-App-Id': draft.appId,
      'Content-Type': 'application/json',
    }

    // 1. GET /v1/llm/models exposes supportsVision from resolveModelInfo / listModels (enriched over modelCatalog)
    const modelsRes1 = await fetch(`${info.httpUrl}/v1/llm/models`, { headers }).then((r) => r.json())
    assert.equal(modelsRes1.ok, true)
    const dsGroup1 = modelsRes1.catalog.groups.find((g) => g.id === 'deepseek')
    const googleGroup1 = modelsRes1.catalog.groups.find((g) => g.id === 'google')
    assert.equal(dsGroup1.models.find((m) => m.id === 'deepseek-v4-flash')?.supportsVision, false)
    assert.equal(dsGroup1.models.find((m) => m.id === 'deepseek-v4-pro')?.supportsVision, true)
    assert.equal(googleGroup1.models.find((m) => m.id === 'gemini-4-hydrogen')?.supportsVision, true)

    // Also verify direct llm.listProviders + listModels + resolveModelInfo path (without sessionController.modelCatalog)
    const savedModelCatalogFn = ctx.sessionController.modelCatalog
    ctx.sessionController.modelCatalog = undefined
    const modelsRes2 = await fetch(`${info.httpUrl}/v1/llm/models`, { headers }).then((r) => r.json())
    ctx.sessionController.modelCatalog = savedModelCatalogFn
    const dsGroup2 = modelsRes2.catalog.groups.find((g) => g.id === 'deepseek')
    const googleGroup2 = modelsRes2.catalog.groups.find((g) => g.id === 'google')
    assert.equal(dsGroup2.models.find((m) => m.id === 'deepseek-v4-flash')?.supportsVision, false)
    assert.equal(dsGroup2.models.find((m) => m.id === 'deepseek-v4-pro')?.supportsVision, true)
    assert.equal(googleGroup2.models.find((m) => m.id === 'gemini-4-hydrogen')?.supportsVision, true)

    // 2. /v1/llm/complete with images: [dataUrl] + jsonSchema materializes DSH attachment via attachments.saveImage
    const recordedComplete = []
    llmHandler = async function* (opts) {
      recordedComplete.push(opts)
      yield {
        type: 'text-delta',
        index: 0,
        text: '{"columns":2,"figures":[{"id":"fig-1"}]}',
      }
      yield { type: 'finish', reason: { kind: 'stop' } }
    }

    const completeRes = await fetch(`${info.httpUrl}/v1/llm/complete`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        prompt: 'Inspect page layout',
        images: [pngDataUrl],
        jsonSchema: {
          name: 'layout_result',
          schema: { type: 'object', properties: { columns: { type: 'number' } } },
        },
      }),
    }).then((r) => r.json())

    assert.equal(completeRes.ok, true)
    assert.equal(completeRes.jsonMode, 'native')
    assert.equal(completeRes.jsonRetries, 0)
    assert.deepEqual(completeRes.parsedJson, { columns: 2, figures: [{ id: 'fig-1' }] })

    assert.equal(savedImages.length, 1)
    assert.ok(savedImages[0].data instanceof Uint8Array, 'saveImage must receive Uint8Array/Buffer bytes')
    assert.deepEqual(Buffer.from(savedImages[0].data), pngBytes)
    assert.equal(savedImages[0].mediaType, 'image/png')
    assert.equal(savedImages[0].name, 'llm-image.png')

    assert.equal(recordedComplete.length, 1)
    const sentParts = recordedComplete[0].messages[0].content
    assert.equal(sentParts.length, 2)
    assert.deepEqual(sentParts[0], { type: 'text', text: 'Inspect page layout' })
    assert.deepEqual(sentParts[1], {
      type: 'image',
      attachment: {
        attachmentId: 'att-1',
        mediaType: 'image/png',
        bytes: pngBytes.byteLength,
        width: 1024,
        height: 768,
        name: 'llm-image.png',
      },
    })
    assert.equal('data' in sentParts[1], false, 'Materialized attachment block must NOT include raw inline data')

    // 3. allowImageFallback: true with attachments.saveImage strips attachment image block cleanly on text-only retry
    const fallbackAttempts = []
    llmHandler = async function* (opts) {
      fallbackAttempts.push(opts)
      const hasAttachmentImage = opts.messages.some(
        (m) => Array.isArray(m.content) && m.content.some((p) => p.type === 'image' && p.attachment?.attachmentId),
      )
      if (hasAttachmentImage) {
        const err = new Error('Model input_modalities does not include image')
        err.status = 400
        throw err
      }
      yield { type: 'text-delta', index: 0, text: '{"columns":1,"fallback":true}' }
      yield { type: 'finish', reason: { kind: 'stop' } }
    }

    const fbCompleteRes = await fetch(`${info.httpUrl}/v1/llm/complete`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        prompt: 'Inspect page with fallback',
        images: [pngDataUrl],
        allowImageFallback: true,
        jsonSchema: { name: 'layout', schema: { type: 'object' } },
      }),
    }).then((r) => r.json())

    assert.equal(fbCompleteRes.ok, true)
    assert.equal(fbCompleteRes.imageFallbackUsed, true)
    assert.deepEqual(fbCompleteRes.parsedJson, { columns: 1, fallback: true })
    assert.equal(fallbackAttempts.length, 2)
    assert.equal(fallbackAttempts[0].messages[0].content[1].attachment?.attachmentId, 'att-2')
    assert.deepEqual(fallbackAttempts[1].messages[0].content, [
      { type: 'text', text: 'Inspect page with fallback' },
    ])

    // 4. /v1/llm/stream also materializes attachments and strips them cleanly on allowImageFallback
    const streamAttempts = []
    llmHandler = async function* (opts) {
      streamAttempts.push(opts)
      const hasAnyImage = opts.messages.some(
        (m) => Array.isArray(m.content) && m.content.some((p) => p.type === 'image'),
      )
      if (hasAnyImage) {
        const err = new Error('vision not supported by this model')
        err.status = 400
        throw err
      }
      yield { type: 'text-delta', index: 0, text: 'attachment-stripped-stream' }
      yield { type: 'finish', reason: { kind: 'stop' } }
    }
    const streamText = await fetch(`${info.httpUrl}/v1/llm/stream`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        prompt: 'Stream with image',
        images: [{ mediaType: 'image/png', data: pngB64, name: 'fig.png' }],
        allowImageFallback: true,
      }),
    }).then((r) => r.text())

    assert.ok(streamText.includes('"text":"attachment-stripped-stream"'))
    assert.ok(streamText.includes('"imageFallbackUsed":true'))
    assert.equal(streamAttempts.length, 2)
    assert.equal(streamAttempts[0].messages[0].content[1].attachment?.attachmentId, 'att-3')
    assert.equal(streamAttempts[0].messages[0].content[1].attachment?.name, 'fig.png')
    assert.deepEqual(streamAttempts[1].messages[0].content, [
      { type: 'text', text: 'Stream with image' },
    ])

    // 5. Explicit modality errors -> HTTP 400 IMAGE_UNSUPPORTED; transient TRANSPORT/TIMEOUT/network -> HTTP 502 (never IMAGE_UNSUPPORTED!)
    for (const msg of [
      'Model does not support image inputs',
      'vision not supported',
      'multimodal not supported for this deployment',
      'unsupported input_modalities for model',
    ]) {
      llmHandler = async function* () {
        const err = new Error(msg)
        err.status = 400
        throw err
      }
      const resp = await fetch(`${info.httpUrl}/v1/llm/complete`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ prompt: 'check', images: [pngDataUrl] }),
      })
      assert.equal(resp.status, 400, `Expected 400 IMAGE_UNSUPPORTED for: ${msg}`)
      const body = await resp.json()
      assert.equal(body.code, 'IMAGE_UNSUPPORTED', `Expected IMAGE_UNSUPPORTED for: ${msg}`)
    }

    for (const transient of [
      { message: 'DeepSeek Messages transport failed', code: 'TRANSPORT', status: undefined },
      { message: 'Request timed out after 30000ms', code: 'TIMEOUT', status: 408 },
      { message: 'fetch failed: ECONNRESET', code: 'NETWORK_ERROR', status: undefined },
      { message: 'Service temporarily unavailable', code: 'SERVICE_UNAVAILABLE', status: 503 },
    ]) {
      let calls = 0
      llmHandler = async function* () {
        calls += 1
        const err = new Error(transient.message)
        if (transient.code) err.code = transient.code
        if (transient.status) err.status = transient.status
        throw err
      }
      const resp = await fetch(`${info.httpUrl}/v1/llm/complete`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          prompt: 'check transient',
          images: [pngDataUrl],
          allowImageFallback: true,
        }),
      })
      assert.equal(resp.status, 502, `Transient error must return 502: ${transient.message}`)
      const body = await resp.json()
      assert.notEqual(
        body.code,
        'IMAGE_UNSUPPORTED',
        `Transient error must NOT be misclassified as IMAGE_UNSUPPORTED: ${transient.message}`,
      )
      assert.equal(calls, 1, `Transient error must NOT trigger text-only image fallback: ${transient.message}`)
    }
  } finally {
    permissions.dispose()
    await bridge.stop()
    dirs.cleanup()
  }
})

test('Wave 1 Session Enrichment: strip <system-reminder>/<skill_content>, correlate tool-call + tool/result + reasoning + timeline, and scalable pinned/search history', async () => {
  const dirs = makeTempDirs()
  const { ctx } = makeMockCtx()

  const longToolInputCode = 'x = 1\n' + 'a'.repeat(3500)
  const longToolOutput = 'RESULT_PREFIX:' + 'b'.repeat(4500)

  ctx.sessionController.events = async (_req, signal) => {
    assertSignal(signal, 'sessionController.events')
    return {
      cursor: 12,
      hasMore: false,
      records: [
        // 1. Pure <system-reminder> user message -> MUST be dropped
        {
          type: 'event',
          event: {
            type: 'user/message',
            seq: 1,
            data: {
              message: {
                content: [
                  {
                    type: 'text',
                    text: '<system-reminder>Internal harness context: never show this</system-reminder>',
                  },
                ],
              },
            },
          },
        },
        // 2. Pure <skill_content> + <command-message> + <local-command-stdout> -> MUST be dropped
        {
          type: 'event',
          event: {
            type: 'user/message',
            seq: 2,
            data: {
              message: {
                content: [
                  {
                    type: 'text',
                    text:
                      '<skill_content name="demo">Loaded skill</skill_content>\n' +
                      '<command-message>run</command-message>\n' +
                      '<local-command-stdout>ok</local-command-stdout>',
                  },
                ],
              },
            },
          },
        },
        // 3. Meta/synthetic/hidden user message -> MUST be dropped even with text
        {
          type: 'event',
          event: {
            type: 'user/message',
            seq: 3,
            isMeta: true,
            data: { message: { content: [{ type: 'text', text: 'Synthetic meta prompt' }] } },
          },
        },
        {
          type: 'event',
          event: {
            type: 'user/message',
            seq: 4,
            data: {
              synthetic: true,
              message: { content: [{ type: 'text', text: 'Another synthetic prompt' }] },
            },
          },
        },
        // 4. User message with reminder + real user text + unclosed trailing reminder -> kept with stripped text
        {
          type: 'event',
          event: {
            type: 'user/message',
            seq: 5,
            timestamp: '2026-04-10T10:00:00.000Z',
            data: {
              message: {
                content: [
                  {
                    type: 'text',
                    text:
                      '<system-reminder>hidden preamble</system-reminder>\n请分析 Transformer 架构\n<system-reminder>truncated tail...',
                  },
                ],
              },
            },
          },
        },
        // 5. User message with non-text image attachment and empty text -> MUST be preserved
        {
          type: 'event',
          event: {
            type: 'user/message',
            seq: 6,
            data: {
              message: {
                content: [
                  { type: 'text', text: '<system-reminder>attach note</system-reminder>' },
                  { type: 'image', mediaType: 'image/png', data: 'iVBORw0KGgo=' },
                ],
              },
            },
          },
        },
        // 6. Assistant message with reasoning + two tool calls (one tool-call, one tool_use with long input)
        {
          type: 'event',
          event: {
            type: 'assistant/message',
            seq: 7,
            timestamp: '2026-04-10T10:00:01.000Z',
            data: {
              message: {
                id: 'asst-1',
                content: [
                  { type: 'thinking', thinking: 'First inspect the paper file and run analysis.' },
                  {
                    type: 'tool-call',
                    id: 'call-read-1',
                    name: 'read_file',
                    arguments: JSON.stringify({ file_path: '/vault/papers/attention.md' }),
                  },
                  {
                    type: 'tool_use',
                    toolCallId: 'call-py-2',
                    name: 'run_code',
                    input: { code: longToolInputCode },
                  },
                ],
              },
            },
          },
        },
        // 7. Standalone tool/result event with explicit durationMs + long output (capped at 4000)
        {
          type: 'event',
          event: {
            type: 'tool/result',
            seq: 8,
            timestamp: '2026-04-10T10:00:01.420Z',
            data: {
              toolCallId: 'call-read-1',
              durationMs: 185,
              output: longToolOutput,
            },
          },
        },
        // 8. User record containing ONLY a tool_result error block -> correlates error + timestamp diff durationMs, AND dropped as user bubble!
        {
          type: 'event',
          event: {
            type: 'user/message',
            seq: 9,
            timestamp: '2026-04-10T10:00:02.350Z',
            data: {
              message: {
                content: [
                  {
                    type: 'tool_result',
                    tool_use_id: 'call-py-2',
                    is_error: true,
                    content: [{ type: 'text', text: 'ZeroDivisionError: division by zero' }],
                  },
                ],
              },
            },
          },
        },
        // 9. Final assistant message with reasoning block + final text
        {
          type: 'event',
          event: {
            type: 'assistant/message',
            seq: 10,
            timestamp: '2026-04-10T10:00:03.000Z',
            data: {
              message: {
                id: 'asst-2',
                content: [
                  { type: 'reasoning', text: 'Synthesizing final conclusion.' },
                  { type: 'text', text: 'Transformer 的核心在于多头自注意力机制。' },
                ],
              },
            },
          },
        },
      ],
    }
  }

  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const permissions = new PermissionManager(registry)
  const bridge = new CapabilityBridge(ctx, registry, permissions)

  try {
    const info = await bridge.start()
    const draft = registry.createDraftApp({ idea: 'Session Enrichment App', name: 'SessionTester' })
    const headers = {
      Authorization: `Bearer ${draft.appToken}`,
      'X-DSH-App-Id': draft.appId,
      'Content-Type': 'application/json',
    }

    // Create 3 runtime sessions (1st with dirty title containing code fence + reminder + 【用户问题】)
    const s1 = await fetch(`${info.httpUrl}/v1/agent/sessions`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        scopeKey: 'paper:1706',
        title: '<system-reminder>sys</system-reminder> ```dsh-ui\n{"x":1}\n``` 【上下文】abc\n【用户问题】  Attention   机制拆解  ',
      }),
    }).then((r) => r.json())
    assert.equal(s1.ok, true)
    assert.equal(s1.title, 'Attention 机制拆解')

    await new Promise((r) => setTimeout(r, 15))
    const s2 = await fetch(`${info.httpUrl}/v1/agent/sessions`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ scopeKey: 'paper:2312', title: 'Mamba 状态空间模型' }),
    }).then((r) => r.json())
    assert.equal(s2.ok, true)

    await new Promise((r) => setTimeout(r, 15))
    const s3 = await fetch(`${info.httpUrl}/v1/agent/sessions`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ scopeKey: 'paper:1706', title: '第三篇论文笔记' }),
    }).then((r) => r.json())
    assert.equal(s3.ok, true)

    // Test GET /v1/agent/sessions/:id/messages enrichment
    const msgRes = await fetch(`${info.httpUrl}/v1/agent/sessions/${s1.sessionId}/messages`, {
      headers,
    }).then((r) => r.json())
    assert.equal(msgRes.ok, true)
    // Expect 4 messages: user(real), user(image-only), assistant(tool-calls), assistant(final)
    assert.equal(msgRes.messages.length, 4)
    assert.equal(msgRes.messages[0].role, 'user')
    assert.equal(msgRes.messages[0].text, '请分析 Transformer 架构')
    assert.equal(msgRes.messages[1].role, 'user')
    assert.equal(msgRes.messages[1].text, '')

    const asstToolsMsg = msgRes.messages[2]
    assert.equal(asstToolsMsg.role, 'assistant')
    assert.equal(asstToolsMsg.reasoning, 'First inspect the paper file and run analysis.')
    assert.equal(asstToolsMsg.tools.length, 2)

    const t1 = asstToolsMsg.tools[0]
    assert.equal(t1.id, 'call-read-1')
    assert.equal(t1.name, 'read_file')
    assert.equal(t1.summary, '/vault/papers/attention.md')
    assert.ok(t1.input.includes('/vault/papers/attention.md'))
    assert.equal(t1.status, 'done')
    assert.equal(t1.durationMs, 185)
    assert.ok(t1.output.startsWith('RESULT_PREFIX:'))
    assert.ok(t1.output.length <= 4000, `tool output must be capped at 4000 chars, got ${t1.output.length}`)

    const t2 = asstToolsMsg.tools[1]
    assert.equal(t2.id, 'call-py-2')
    assert.equal(t2.name, 'run_code')
    assert.equal(t2.summary, 'x = 1')
    assert.ok(t2.input.length <= 3000, `tool input must be capped at 3000 chars, got ${t2.input.length}`)
    assert.equal(t2.status, 'error')
    assert.equal(t2.output, 'ZeroDivisionError: division by zero')
    assert.equal(t2.durationMs, 1350)

    const asstFinalMsg = msgRes.messages[3]
    assert.equal(asstFinalMsg.reasoning, 'Synthesizing final conclusion.')
    assert.equal(asstFinalMsg.text, 'Transformer 的核心在于多头自注意力机制。')
    assert.equal(msgRes.lastAssistantText, 'Transformer 的核心在于多头自注意力机制。')
    assert.ok(msgRes.timeline && Array.isArray(msgRes.timeline.trees))
    assert.equal(msgRes.timeline.activeTreeId, 'tree-1')

    // Prompt increments messageCount & strips 【用户问题】 + <system-reminder> from preview
    await fetch(`${info.httpUrl}/v1/agent/sessions/${s1.sessionId}/prompt`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        text: '<system-reminder>ctx</system-reminder>\n【当前论文】Attention\n【用户问题】\n请解释缩放点积注意力',
      }),
    }).then((r) => r.json())
    await fetch(`${info.httpUrl}/v1/agent/sessions/${s1.sessionId}/prompt`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ text: '再给一个公式推导' }),
    }).then((r) => r.json())

    const afterPromptTag = registry.getSessionTag(s1.sessionId)
    assert.equal(afterPromptTag?.messageCount, 2)
    assert.equal(afterPromptTag?.preview, '再给一个公式推导')

    // Prompt on s2 with 【用户问题】 wrapper verifies clean preview
    await fetch(`${info.httpUrl}/v1/agent/sessions/${s2.sessionId}/prompt`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        text: '【上下文】论文正文\n【用户问题】：对比 Mamba 与 Transformer 的复杂度',
      }),
    }).then((r) => r.json())
    assert.equal(registry.getSessionTag(s2.sessionId)?.preview, '对比 Mamba 与 Transformer 的复杂度')
    assert.equal(registry.getSessionTag(s2.sessionId)?.messageCount, 1)

    // PATCH pinned + clean rename + messageCount on oldest session s1 -> pinned MUST sort first!
    const patchedS1 = await fetch(`${info.httpUrl}/v1/agent/sessions/${s1.sessionId}`, {
      method: 'PATCH',
      headers,
      body: JSON.stringify({
        pinned: true,
        title: '```json\n{}\n``` 【用户问题】置顶精读：Transformer',
        messageCount: 7,
      }),
    }).then((r) => r.json())
    assert.equal(patchedS1.ok, true)
    assert.equal(patchedS1.session.pinned, true)
    assert.equal(patchedS1.session.title, '置顶精读：Transformer')
    assert.equal(patchedS1.session.messageCount, 7)

    // Make s3 newest by prompting it last
    await new Promise((r) => setTimeout(r, 15))
    await fetch(`${info.httpUrl}/v1/agent/sessions/${s3.sessionId}/prompt`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ text: '最新一条消息' }),
    }).then((r) => r.json())

    // GET /v1/agent/sessions: pinned s1 MUST come before newer s3 and s2!
    const allList = await fetch(`${info.httpUrl}/v1/agent/sessions`, { headers }).then((r) => r.json())
    assert.equal(allList.ok, true)
    assert.equal(allList.total, 3)
    assert.equal(allList.sessions.length, 3)
    assert.equal(allList.sessions[0].id, s1.sessionId)
    assert.equal(allList.sessions[0].pinned, true)
    assert.equal(allList.sessions[0].messageCount, 7)
    assert.equal(allList.sessions[1].id, s3.sessionId)
    assert.equal(allList.sessions[2].id, s2.sessionId)

    // Search filter `?q=...` matches title / preview / scopeKey case-insensitively and preserves pinned-first order
    const searchQ = await fetch(`${info.httpUrl}/v1/agent/sessions?q=transformer`, { headers }).then((r) => r.json())
    assert.equal(searchQ.ok, true)
    assert.equal(searchQ.total, 2) // s1 (title) and s2 (preview)
    assert.equal(searchQ.sessions[0].id, s1.sessionId)
    assert.equal(searchQ.sessions[1].id, s2.sessionId)

    // Pagination `?limit=1&offset=1` returns slice with full `total`
    const paged = await fetch(`${info.httpUrl}/v1/agent/sessions?limit=1&offset=1`, { headers }).then((r) => r.json())
    assert.equal(paged.ok, true)
    assert.equal(paged.total, 3)
    assert.equal(paged.sessions.length, 1)
    assert.equal(paged.sessions[0].id, s3.sessionId)
  } finally {
    permissions.dispose()
    await bridge.stop()
    dirs.cleanup()
  }
})

test('4-layer backend: structured contextInjections, per-turn durationMs, and messages in getCreationPromptStatus + /v1/app/iterate/:sessionId/status', async () => {
  const dirs = makeTempDirs()
  const { ctx } = makeMockCtx()
  const hugeReminderBody = 'X'.repeat(5200)

  const syntheticRecords = [
    // 1. Meta user record with AGENTS.md instruction injection (two files) + runtime-context
    {
      type: 'event',
      event: {
        type: 'user/message',
        seq: 1,
        isMeta: true,
        data: {
          message: {
            content: [
              {
                type: 'text',
                text: [
                  '<system-reminder>',
                  'Instructions from: ~/.dsh/AGENTS.md',
                  'Global rules.',
                  '',
                  'Instructions from: AGENTS.md',
                  'Project rules for dsh-app-center.',
                  '</system-reminder>',
                  '<system-reminder>',
                  'Runtime context:',
                  'Working directory: /Users/dev/workspace',
                  'Platform: darwin',
                  '</system-reminder>',
                ].join('\n'),
              },
            ],
          },
        },
      },
    },
    // 2. Reminder-only user record with skill-catalog + time-context + <skill_content> + oversized fallback
    {
      type: 'event',
      event: {
        type: 'user/message',
        seq: 2,
        data: {
          message: {
            content: [
              {
                type: 'text',
                text: [
                  '<system-reminder>Available skills:\n- uiux-design\n- dsh-app-builder</system-reminder>',
                  '<system-reminder>Time sampled while preparing turn: 2026-04-12T08:00:00Z\nBrowser time zone: Asia/Shanghai</system-reminder>',
                  '<skill_content name="uiux-design">Use neutral surface tokens.</skill_content>',
                  `<system-reminder>${hugeReminderBody}</system-reminder>`,
                ].join('\n'),
              },
            ],
          },
        },
      },
    },
    // 3. Real user turn 1 at T0 (also carries an inline system-reminder that must be stripped & queued)
    {
      type: 'event',
      event: {
        type: 'user/message',
        seq: 3,
        timestamp: '2026-04-12T08:00:00.000Z',
        data: {
          message: {
            content: [
              {
                type: 'text',
                text: '<system-reminder>Workspace: /Users/dev/app</system-reminder>\n帮我把侧栏配色调柔和一点',
              },
            ],
          },
        },
      },
    },
    // 4. Assistant step 1 at T0 + 1.2s (reasoning + tool call)
    {
      type: 'event',
      event: {
        type: 'assistant/message',
        seq: 4,
        timestamp: '2026-04-12T08:00:01.200Z',
        data: {
          message: {
            id: 'asst-turn1-step1',
            content: [
              { type: 'thinking', thinking: 'Inspecting styles.css first.' },
              {
                type: 'tool-call',
                id: 'tc-read-css',
                name: 'read',
                arguments: JSON.stringify({ file_path: 'ui/styles.css' }),
              },
            ],
          },
        },
      },
    },
    // 5. Mid-turn user tool_result at T0 + 2.5s (must NOT leak as user bubble and must NOT reset turnStartTsMs)
    {
      type: 'event',
      event: {
        type: 'user/message',
        seq: 5,
        timestamp: '2026-04-12T08:00:02.500Z',
        data: {
          message: {
            content: [
              {
                type: 'tool_result',
                tool_use_id: 'tc-read-css',
                content: [{ type: 'text', text: ':root { --bg: var(--dsw-alias-bg); }' }],
              },
            ],
          },
        },
      },
    },
    // 6. Assistant step 2 (final answer of turn 1) at T0 + 4.0s -> durationMs === 4000
    {
      type: 'event',
      event: {
        type: 'assistant/message',
        seq: 6,
        timestamp: '2026-04-12T08:00:04.000Z',
        data: {
          message: {
            id: 'asst-turn1-final',
            content: [
              { type: 'reasoning', text: 'Updated palette cleanly.' },
              { type: 'text', text: '已将侧栏配色调整为柔和的中性灰阶表面。' },
            ],
          },
        },
      },
    },
    // 7. Second user turn at T1 = 08:01:00.000Z
    {
      type: 'event',
      event: {
        type: 'user/message',
        seq: 7,
        timestamp: '2026-04-12T08:01:00.000Z',
        data: {
          message: {
            content: [{ type: 'text', text: '再把字号调大 1px' }],
          },
        },
      },
    },
    // 8. Assistant reply for turn 2 at T1 + 2.5s -> durationMs === 2500 (fresh turn start!)
    {
      type: 'event',
      event: {
        type: 'assistant/message',
        seq: 8,
        timestamp: '2026-04-12T08:01:02.500Z',
        data: {
          message: {
            id: 'asst-turn2-final',
            content: [{ type: 'text', text: '字号已调大 1px。' }],
          },
        },
      },
    },
  ]

  let capturedMaxMessages = 0
  ctx.sessionController.events = async (req, signal) => {
    assertSignal(signal, 'sessionController.events')
    capturedMaxMessages = req.maxMessages ?? 0
    return {
      cursor: syntheticRecords.length,
      hasMore: false,
      records: syntheticRecords,
    }
  }

  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const permissions = new PermissionManager(registry)
  const bridge = new CapabilityBridge(ctx, registry, permissions)
  const rpc = createTypertTestCaller({ ctx, registry, permissions, bridge })
  const owner = { principal: { kind: 'owner' } }
  const sig = new AbortController().signal

  try {
    const info = await bridge.start()
    const created = await rpc('startCreate', { idea: '配色测试应用', name: 'PaletteApp' }, sig, owner)
    assert.equal(created.ok, true)
    const { appId, sessionId } = created.value
    const token = registry.getOrCreateToken(appId)
    const headers = {
      Authorization: `Bearer ${token}`,
      'X-DSH-App-Id': appId,
      'Content-Type': 'application/json',
    }

    const assertFourLayerMessages = (messages, sourceLabel) => {
      assert.ok(Array.isArray(messages), `${sourceLabel} must include messages array`)
      // Only 4 visible messages: user1, asst1-step1, asst1-final, user2, asst2-final -> 5 messages!
      // Neither meta user records (seq 1), reminder-only user records (seq 2), nor tool_result user record (seq 5) may leak!
      assert.equal(messages.length, 5, `${sourceLabel} expected 5 visible messages, got ${messages.length}`)

      // User 1: reminder stripped, clean visible prompt
      assert.equal(messages[0].role, 'user')
      assert.equal(messages[0].text, '帮我把侧栏配色调柔和一点')
      assert.equal(messages[0].text.includes('<system-reminder>'), false)

      // Assistant step 1: receives ALL queued structured contextInjections + reasoning + tool trace + durationMs
      const step1 = messages[1]
      assert.equal(step1.role, 'assistant')
      assert.equal(step1.reasoning, 'Inspecting styles.css first.')
      assert.equal(step1.durationMs, 1200)
      assert.equal(step1.tools?.length, 1)
      assert.equal(step1.tools[0].name, 'read')
      assert.equal(step1.tools[0].status, 'done')
      assert.equal(step1.tools[0].durationMs, 1300)

      assert.ok(Array.isArray(step1.contextInjections), `${sourceLabel} must attach contextInjections on assistant message`)
      assert.equal(step1.contextInjections.length, 7)

      // Verify exact DSH-matching labels & tags
      assert.equal(step1.contextInjections[0].label, '~/.dsh/AGENTS.md, AGENTS.md')
      assert.deepEqual(step1.contextInjections[0].tags, [
        '~/.dsh/AGENTS.md 已载入',
        'AGENTS.md 已载入',
      ])
      assert.equal(step1.contextInjections[1].label, 'runtime-context')
      assert.equal(step1.contextInjections[2].label, 'skill-catalog')
      assert.equal(step1.contextInjections[3].label, 'time-context')
      assert.equal(step1.contextInjections[4].label, 'uiux-design')
      assert.equal(step1.contextInjections[5].label, 'context-injection')
      assert.ok(
        step1.contextInjections[5].content.length <= 4000,
        `contextInjection content must be capped <= 4000 chars, got ${step1.contextInjections[5].content.length}`,
      )
      assert.equal(step1.contextInjections[6].label, 'runtime-context')

      // Assistant final of turn 1: total turn durationMs === 4000 (not reset by seq 5 tool_result!)
      const turn1Final = messages[2]
      assert.equal(turn1Final.role, 'assistant')
      assert.equal(turn1Final.reasoning, 'Updated palette cleanly.')
      assert.equal(turn1Final.text, '已将侧栏配色调整为柔和的中性灰阶表面。')
      assert.equal(turn1Final.durationMs, 4000)
      assert.equal(turn1Final.contextInjections, undefined)

      // Turn 2: fresh turnStartTsMs -> durationMs === 2500
      assert.equal(messages[3].role, 'user')
      assert.equal(messages[3].text, '再把字号调大 1px')
      assert.equal(messages[4].role, 'assistant')
      assert.equal(messages[4].text, '字号已调大 1px。')
      assert.equal(messages[4].durationMs, 2500)
    }

    // 1. Verify getCreationPromptStatus RPC returns messages (with maxMessages: 60)
    const rpcStatus = await rpc('getCreationPromptStatus', { sessionId }, sig, owner)
    assert.equal(rpcStatus.ok, true)
    assert.equal(capturedMaxMessages, 60)
    assert.equal(rpcStatus.value.lastAssistantText, '字号已调大 1px。')
    assertFourLayerMessages(rpcStatus.value.messages, 'getCreationPromptStatus RPC')

    // 2. Verify GET /v1/app/iterate/:sessionId/status returns identical messages
    capturedMaxMessages = 0
    const iterStatus = await fetch(
      `${info.httpUrl}/v1/app/iterate/${encodeURIComponent(sessionId)}/status`,
      { headers },
    ).then((r) => r.json())
    assert.equal(iterStatus.ok, true)
    assert.equal(capturedMaxMessages, 60)
    assert.equal(iterStatus.lastAssistantText, '字号已调大 1px。')
    assertFourLayerMessages(iterStatus.messages, 'GET /v1/app/iterate/:sessionId/status')

    // 3. Verify GET /v1/agent/sessions/:sessionId/messages returns identical enriched messages
    const agentMsgs = await fetch(
      `${info.httpUrl}/v1/agent/sessions/${encodeURIComponent(sessionId)}/messages`,
      { headers },
    ).then((r) => r.json())
    assert.equal(agentMsgs.ok, true)
    assertFourLayerMessages(agentMsgs.messages, 'GET /v1/agent/sessions/:sessionId/messages')
  } finally {
    permissions.dispose()
    await bridge.stop()
    dirs.cleanup()
  }
})

test('Real DSH PTC + DeepSeek-R1 session replay: ev.time, turn/start..turn/end, step reasoningDurationMs, run_code code/summary, ptc-dispatch subCalls, and WS relay', async () => {
  const dirs = makeTempDirs()
  const { ctx } = makeMockCtx()

  const ptcCallId = 'call_00_V9OUtH4BHHPcFzPkyBFp7352'
  const ptcSecondCallId = 'call_00_SECOND_SOURCE_ONLY'
  const runCodeScript = [
    'const sk = await tools.skill({ name: "paper-analysis" });',
    'const r = await tools.bash({ description: "查找工作区中的论文资料", command: "pwd && ls -la" });',
    'return { sk, files: r };',
  ].join('\n')
  const oversizedCode = `// header\n${'const v = 1;\n'.repeat(800)}` // > 8000 chars

  const realDshRecords = [
    {
      type: 'event',
      event: {
        type: 'turn/start',
        seq: 6,
        time: 1798199993594,
        data: { turn: 1 },
      },
    },
    {
      type: 'event',
      event: {
        type: 'user/message',
        seq: 7,
        time: 1798199993600,
        data: {
          message: {
            content: [{ type: 'text', text: '帮我查找工作区中的论文资料并总结' }],
          },
        },
      },
    },
    {
      type: 'event',
      event: {
        type: 'step/start',
        seq: 8,
        time: 1798199993650,
        data: { turn: 1, step: 1 },
      },
    },
    {
      type: 'event',
      event: {
        type: 'assistant/message',
        seq: 24,
        time: 1798199996950,
        data: {
          message: {
            id: 'msg-r1-step1',
            content: [
              {
                type: 'reasoning',
                text: '先加载 paper-analysis 技能并列出工作区文件，确认论文位置。',
              },
              {
                type: 'tool-call',
                id: ptcCallId,
                name: 'run_code',
                arguments: '{}',
              },
              {
                type: 'tool-call',
                id: ptcSecondCallId,
                name: 'run_code',
                arguments: JSON.stringify({
                  description: '解析超长脚本验证截断边界',
                  code: oversizedCode,
                }),
              },
            ],
          },
        },
      },
    },
    {
      type: 'event',
      event: {
        type: 'tool/call',
        seq: 25,
        time: 1798199997044,
        data: {
          turn: 1,
          step: 1,
          callId: ptcCallId,
          name: 'run_code',
          arguments: JSON.stringify({
            code: runCodeScript,
            description: '查找工作区中的论文资料',
          }),
        },
      },
    },
    {
      type: 'event',
      event: {
        type: 'tool/ptc-dispatch-start',
        seq: 26,
        time: 1798199997048,
        data: {
          rootCallId: ptcCallId,
          parentCallId: ptcCallId,
          subCallId: `${ptcCallId}:ptc:1`,
          name: 'skill',
          arguments: { name: 'paper-analysis' },
        },
      },
    },
    {
      type: 'event',
      event: {
        type: 'tool/ptc-dispatch',
        seq: 27,
        time: 1798199997056,
        data: {
          rootCallId: ptcCallId,
          parentCallId: ptcCallId,
          subCallId: `${ptcCallId}:ptc:1`,
          name: 'skill',
          arguments: { name: 'paper-analysis' },
          isError: false,
          content: [{ type: 'text', text: 'Loaded paper-analysis skill' }],
        },
      },
    },
    {
      type: 'event',
      event: {
        type: 'tool/ptc-dispatch-start',
        seq: 28,
        time: 1798199997060,
        data: {
          rootCallId: ptcCallId,
          parentCallId: ptcCallId,
          subCallId: `${ptcCallId}:ptc:2`,
          name: 'bash',
          arguments: {
            description: '查找工作区中的论文资料',
            command: 'pwd && ls -la',
          },
        },
      },
    },
    {
      type: 'event',
      event: {
        type: 'tool/ptc-dispatch',
        seq: 29,
        time: 1798199997084,
        data: {
          rootCallId: ptcCallId,
          parentCallId: ptcCallId,
          subCallId: `${ptcCallId}:ptc:2`,
          name: 'bash',
          arguments: {
            description: '查找工作区中的论文资料',
            command: 'pwd && ls -la',
          },
          isError: false,
          content: [{ type: 'text', text: '/Users/menghuan/papers\nattention.pdf' }],
        },
      },
    },
    {
      type: 'event',
      event: {
        type: 'tool/ptc-dispatch-start',
        seq: 30,
        time: 1798199997090,
        data: {
          rootCallId: ptcCallId,
          parentCallId: ptcCallId,
          subCallId: `${ptcCallId}:ptc:3`,
          name: 'read',
          arguments: { file_path: '/Users/menghuan/papers/missing.pdf' },
        },
      },
    },
    {
      type: 'event',
      event: {
        type: 'tool/ptc-dispatch',
        seq: 31,
        time: 1798199997102,
        data: {
          rootCallId: ptcCallId,
          parentCallId: ptcCallId,
          subCallId: `${ptcCallId}:ptc:3`,
          name: 'read',
          arguments: { file_path: '/Users/menghuan/papers/missing.pdf' },
          isError: true,
          content: [{ type: 'text', text: 'ENOENT: no such file' }],
        },
      },
    },
    {
      type: 'event',
      event: {
        type: 'tool/result',
        seq: 32,
        time: 1798199997144,
        data: {
          turn: 1,
          step: 1,
          message: {
            role: 'tool',
            toolCallId: ptcCallId,
            source: { kind: 'tool', callId: ptcCallId, name: 'run_code' },
            isError: false,
            content: [{ type: 'text', text: '{"files":["attention.pdf"]}' }],
          },
        },
      },
    },
    // Second tool/result using ONLY data.message.source.callId (without toolCallId)
    {
      type: 'event',
      event: {
        type: 'tool/result',
        seq: 33,
        time: 1798199997250,
        data: {
          turn: 1,
          step: 1,
          message: {
            role: 'tool',
            source: { kind: 'tool', callId: ptcSecondCallId, name: 'run_code' },
            isError: false,
            content: [{ type: 'text', text: 'ok-second' }],
          },
        },
      },
    },
    {
      type: 'event',
      event: {
        type: 'step/end',
        seq: 34,
        time: 1798199997260,
        data: { turn: 1, step: 1 },
      },
    },
    {
      type: 'event',
      event: {
        type: 'step/start',
        seq: 35,
        time: 1798199997300,
        data: { turn: 1, step: 2 },
      },
    },
    {
      type: 'event',
      event: {
        type: 'assistant/message',
        seq: 257,
        time: 1798200191100,
        data: {
          message: {
            id: 'msg-r1-step2',
            content: [
              { type: 'reasoning', text: '已找到 attention.pdf，整理简明总结。' },
              { type: 'text', text: '在工作区中找到了 1 篇论文：`attention.pdf`。' },
            ],
          },
        },
      },
    },
    {
      type: 'event',
      event: {
        type: 'step/end',
        seq: 258,
        time: 1798200191150,
        data: { turn: 1, step: 2 },
      },
    },
    {
      type: 'event',
      event: {
        type: 'turn/end',
        seq: 259,
        time: 1798200191192,
        data: { turn: 1, reason: { kind: 'completed' } },
      },
    },
  ]

  ctx.sessionController.events = async (_req, signal) => {
    assertSignal(signal, 'sessionController.events')
    return {
      cursor: 259,
      hasMore: false,
      records: realDshRecords,
    }
  }

  ctx.sessionController.follow = async function* (req, signal) {
    assertSignal(signal, 'sessionController.follow')
    assert.equal(req.address?.kind, 'session')
    yield {
      type: 'snapshot',
      cursor: 0,
      records: [],
      projections: {},
      state: { running: true },
    }
    yield {
      type: 'event',
      event: realDshRecords[0].event, // turn/start
    }
    yield {
      type: 'event',
      event: realDshRecords[2].event, // step/start
    }
    yield {
      type: 'assistant-stream',
      frame: {
        type: 'chunk',
        chunk: { type: 'reasoning-delta', text: '思考流分片...' },
      },
    }
    yield {
      type: 'assistant-stream',
      frame: {
        type: 'chunk',
        chunk: { type: 'text-delta', text: '正文流分片' },
      },
    }
    yield {
      type: 'event',
      event: realDshRecords[3].event, // assistant/message step 1
    }
    yield {
      type: 'event',
      event: realDshRecords[4].event, // tool/call
    }
    yield {
      type: 'event',
      event: realDshRecords[7].event, // tool/ptc-dispatch-start (bash)
    }
    yield {
      type: 'event',
      event: realDshRecords[8].event, // tool/ptc-dispatch (bash)
    }
    yield {
      type: 'event',
      event: realDshRecords[11].event, // tool/result
    }
    yield {
      type: 'event',
      event: realDshRecords[17].event, // turn/end
    }
  }

  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const permissions = new PermissionManager(registry)
  const bridge = new CapabilityBridge(ctx, registry, permissions)

  try {
    const info = await bridge.start()
    const draft = registry.createDraftApp({ idea: 'PTC Replay Test', name: 'PtcReplayApp' })
    const headers = {
      Authorization: `Bearer ${draft.appToken}`,
      'X-DSH-App-Id': draft.appId,
      'Content-Type': 'application/json',
    }

    const sess = await fetch(`${info.httpUrl}/v1/agent/sessions`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ preset: 'ptc', title: 'PTC R1 Replay' }),
    }).then((r) => r.json())
    assert.equal(sess.ok, true)

    // 1. Verify GET /v1/agent/sessions/:id/messages extraction
    const msgRes = await fetch(`${info.httpUrl}/v1/agent/sessions/${sess.sessionId}/messages`, {
      headers,
    }).then((r) => r.json())
    assert.equal(msgRes.ok, true)
    assert.equal(msgRes.messages.length, 3)

    // User message parsed timestamp from ev.time
    assert.equal(msgRes.messages[0].role, 'user')
    assert.equal(msgRes.messages[0].text, '帮我查找工作区中的论文资料并总结')
    assert.equal(msgRes.messages[0].timestamp, new Date(1798199993600).toISOString())

    // Step 1 assistant message: reasoning + reasoningDurationMs + PTC run_code
    const step1 = msgRes.messages[1]
    assert.equal(step1.role, 'assistant')
    assert.equal(step1.reasoning, '先加载 paper-analysis 技能并列出工作区文件，确认论文位置。')
    assert.equal(step1.reasoningDurationMs, 1798199996950 - 1798199993650) // 3300ms
    assert.equal(step1.tools.length, 2)

    const ptcTool = step1.tools[0]
    assert.equal(ptcTool.id, ptcCallId)
    assert.equal(ptcTool.name, 'run_code')
    assert.equal(ptcTool.summary, '查找工作区中的论文资料')
    assert.equal(ptcTool.code, runCodeScript)
    assert.equal(ptcTool.input, runCodeScript)
    assert.equal(ptcTool.status, 'done')
    assert.equal(ptcTool.output, '{"files":["attention.pdf"]}')
    assert.equal(ptcTool.durationMs, 1798199997144 - 1798199997044) // 100ms from tool/call time

    assert.ok(Array.isArray(ptcTool.subCalls))
    assert.equal(ptcTool.subCalls.length, 3)

    const [subSkill, subBash, subRead] = ptcTool.subCalls
    assert.equal(subSkill.id, `${ptcCallId}:ptc:1`)
    assert.equal(subSkill.name, 'skill')
    assert.equal(subSkill.summary, 'paper-analysis')
    assert.equal(subSkill.status, 'done')
    assert.equal(subSkill.durationMs, 8)
    assert.equal(subSkill.output, 'Loaded paper-analysis skill')

    assert.equal(subBash.id, `${ptcCallId}:ptc:2`)
    assert.equal(subBash.name, 'bash')
    assert.equal(subBash.summary, '查找工作区中的论文资料')
    assert.ok(subBash.input.includes('pwd && ls -la'))
    assert.equal(subBash.status, 'done')
    assert.equal(subBash.durationMs, 24)
    assert.equal(subBash.output, '/Users/menghuan/papers\nattention.pdf')

    assert.equal(subRead.id, `${ptcCallId}:ptc:3`)
    assert.equal(subRead.name, 'read')
    assert.equal(subRead.summary, '/Users/menghuan/papers/missing.pdf')
    assert.equal(subRead.status, 'error')
    assert.equal(subRead.durationMs, 12)
    assert.equal(subRead.output, 'ENOENT: no such file')

    // Second run_code: code capped <= 8000, input capped <= 3000, tool/result matched via message.source.callId
    const secondTool = step1.tools[1]
    assert.equal(secondTool.id, ptcSecondCallId)
    assert.equal(secondTool.summary, '解析超长脚本验证截断边界')
    assert.ok(secondTool.code.length <= 8000)
    assert.ok(secondTool.code.length > 3000)
    assert.ok(secondTool.input.length <= 3000)
    assert.equal(secondTool.status, 'done')
    assert.equal(secondTool.output, 'ok-second')
    assert.equal(secondTool.durationMs, 1798199997250 - 1798199996950) // 300ms fallback to assistant/message time

    // Step 2 final assistant message: reasoningDurationMs + exact turnDurationMs (turn/end - turn/start)
    const step2 = msgRes.messages[2]
    assert.equal(step2.role, 'assistant')
    assert.equal(step2.reasoning, '已找到 attention.pdf，整理简明总结。')
    assert.equal(step2.reasoningDurationMs, 1798200191100 - 1798199997300) // 193800ms
    assert.equal(step2.text, '在工作区中找到了 1 篇论文：`attention.pdf`。')
    assert.equal(step2.turnDurationMs, 1798200191192 - 1798199993594) // 197598ms
    assert.equal(step2.durationMs, 1798200191192 - 1798199993594)

    // 2. Verify live WS relay of reasoning deltas, PTC sub-call events, and turn/end turnDurationMs
    const wsUrl = `${info.wsUrl}?appId=${encodeURIComponent(draft.appId)}&token=${encodeURIComponent(draft.appToken)}&sessionId=${encodeURIComponent(sess.sessionId)}`
    const wsFrames = []
    await new Promise((resolveWs, rejectWs) => {
      const ws = new WebSocket(wsUrl)
      const timeout = setTimeout(() => {
        ws.close()
        rejectWs(new Error(`WS PTC relay timed out; frames=${JSON.stringify(wsFrames)}`))
      }, 4_000)
      ws.addEventListener('message', (ev) => {
        const parsed = JSON.parse(String(ev.data))
        wsFrames.push(parsed)
        const hasTurnEnd = wsFrames.some(
          (f) => f.type === 'event' && f.event?.type === 'turn/end',
        )
        if (hasTurnEnd) {
          clearTimeout(timeout)
          const doneTimer = setTimeout(() => resolveWs(), 150)
          doneTimer.unref?.()
          ws.addEventListener('close', () => {
            clearTimeout(doneTimer)
            resolveWs()
          }, { once: true })
          ws.close()
        }
      })
      ws.addEventListener('error', (err) => {
        clearTimeout(timeout)
        rejectWs(err)
      })
    })

    const reasoningDelta = wsFrames.find((f) => f.type === 'delta' && f.kind === 'reasoning')
    assert.equal(reasoningDelta?.reasoning, '思考流分片...')
    assert.equal(reasoningDelta?.text, '')

    const textDelta = wsFrames.find((f) => f.type === 'delta' && f.text === '正文流分片')
    assert.ok(textDelta, 'WS must relay text-delta cleanly')

    const msgFrame = wsFrames.find((f) => f.type === 'message')
    assert.equal(msgFrame?.reasoning, '先加载 paper-analysis 技能并列出工作区文件，确认论文位置。')
    assert.equal(msgFrame?.reasoningDurationMs, 3300)

    const eventTypes = wsFrames
      .filter((f) => f.type === 'event')
      .map((f) => f.event?.type)
    assert.ok(eventTypes.includes('turn/start'))
    assert.ok(eventTypes.includes('tool/call'))
    assert.ok(eventTypes.includes('tool/ptc-dispatch-start'))
    assert.ok(eventTypes.includes('tool/ptc-dispatch'))
    assert.ok(eventTypes.includes('tool/result'))
    assert.ok(eventTypes.includes('turn/end'))

    const turnEndFrame = wsFrames.find((f) => f.type === 'event' && f.event?.type === 'turn/end')
    assert.equal(turnEndFrame?.turnDurationMs, 1798200191192 - 1798199993594)
  } finally {
    permissions.dispose()
    await bridge.stop()
    dirs.cleanup()
  }
})


test('v0.7 Cordis + Typert + TypertGateway: 4 domain services, ctx.appCenter facade, schemas, JSON Schema, and owner-only enforcement', async () => {
  const dirs = makeTempDirs('dsh-typert-core-')
  const { ctx: mockBacking } = makeMockCtx()
  const cordisCtx = new Context()

  // Mount real DSH TypertRegistry + mock remoteAccess + real TypertGatewayService
  cordisCtx.plugin(TypertRegistry)
  cordisCtx.provide('remoteAccess', {
    decide: () => ({ kind: 'allow' }),
  })
  cordisCtx.plugin(TypertGatewayService, {})
  cordisCtx.provide('sessionController', mockBacking.sessionController)
  cordisCtx.provide('speechController', mockBacking.speechController)
  cordisCtx.provide('textToSpeech', mockBacking.textToSpeech)
  cordisCtx.provide('llm', {
    listProviders: () => [{ id: 'deepseek', name: 'DeepSeek' }],
    listModels: async () => [{ id: 'deepseek-v4-flash', name: 'DeepSeek Flash' }],
    async *stream() {
      yield { type: 'text-delta', index: 0, text: 'hello from appCenter.completeLlm' }
      yield { type: 'finish', reason: { kind: 'stop' } }
    },
  })

  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const runtime = mountAppCenterServices(cordisCtx, { registry, skipCodesign: true })

  try {
    await runtime.bridge.start()

    // 1. All 5 domain services + aggregate ctx.appCenter facade are registered on Cordis Context
    assert.ok(cordisCtx.get('appCenter') instanceof AppCenterService)
    assert.ok(cordisCtx.get('appCenterApps') instanceof AppCenterAppsService)
    assert.ok(cordisCtx.get('appCenterBuilds') instanceof AppCenterBuildsService)
    assert.ok(cordisCtx.get('appCenterHelper') instanceof AppCenterHelperService)
    assert.ok(cordisCtx.get('appCenterSettings') instanceof AppCenterSettingsService)
    assert.ok(cordisCtx.get('appCenterCapabilities') instanceof AppCenterCapabilitiesService)

    // 2. Dynamic discovery via ctx.typert: package model, Zod schemas, JSON Schema projection, local & remote descriptors
    const pkg = cordisCtx.typert.getPackage('dsh-app-center', 'host')
    assert.ok(pkg, 'dsh-app-center host package must be registered in ctx.typert')
    assert.ok(pkg.model.services.length >= 6)
    assert.ok(pkg.model.events.some((e) => e.name === 'app-center/capabilities-changed'))
    assert.ok(pkg.model.events.some((e) => e.name === 'app-center/open-session'))
    assert.ok(pkg.model.events.some((e) => e.name === 'app-center/delegated-session-created'))

    const schemas = cordisCtx.typert.list({ package: 'dsh-app-center' })
    assert.ok(schemas.length >= 10, 'expected >= 10 registered Zod schemas')

    const appSummaryJsonSchema = cordisCtx.typert.toJSONSchema('dsh-app-center#AppSummary')
    assert.equal(appSummaryJsonSchema.type, 'object')
    assert.ok(appSummaryJsonSchema.properties?.id)

    const getStateDesc = cordisCtx.typert.local.get('appCenterSettings/getState')
    assert.ok(getStateDesc, 'appCenterSettings/getState descriptor must be registered')
    assert.equal(isTypertRemoteMethod(getStateDesc), true)

    const watchEventsDesc = cordisCtx.typert.local.get('appCenterSettings/watchEvents')
    assert.ok(watchEventsDesc)
    assert.equal(watchEventsDesc.mode, 'stream')

    // Register TYPERT_REMOTE into ctx.typert.remotes (mirroring Client $mount)
    const disposeRemotes = cordisCtx.typert.remotes.register(TYPERT_REMOTE)
    try {
      const remoteList = cordisCtx.typert.remotes.list()
      assert.ok(remoteList.length >= 45, `expected >= 45 remote endpoints, got ${remoteList.length}`)
      const setModeDesc = cordisCtx.typert.remotes.get('appCenterSettings/setMode')
      assert.ok(setModeDesc && isTypertRemoteMethod(setModeDesc))
      assert.ok(setModeDesc.input().jsonSchema, 'remote method input() must expose JSON Schema')
    } finally {
      await disposeRemotes()
    }

    // 3. Real TypertGatewayService dispatch & owner-only enforcement
    const gateway = cordisCtx.get('typertGateway')
    const makePeer = (kind) => ({
      id: `peer-${kind}`,
      ctx: cordisCtx,
      principal: { kind },
      signal: new AbortController().signal,
      interactions: kind === 'owner' ? 'answer' : 'none',
      dispose: async () => {},
    })
    const ownerPeer = makePeer('owner')
    const viewerPeer = makePeer('share-viewer')

    // Non-owner can call read-only endpoint (getState)
    const viewerState = await gateway.invoke({
      namespace: 'appCenterSettings',
      method: 'getState',
      args: {},
      peer: viewerPeer,
    })
    assert.equal(viewerState.currentOnboardingVersion, 4)

    // Non-owner is FORBIDDEN from calling mutating endpoint (setMode)
    await assert.rejects(
      () =>
        gateway.invoke({
          namespace: 'appCenterSettings',
          method: 'setMode',
          args: { request: { mode: 'professional' } },
          peer: viewerPeer,
        }),
      (err) => remoteErrorOf(err)?.code === 'app-center/forbidden',
    )

    // Owner succeeds via Gateway
    const ownerSetMode = await gateway.invoke({
      namespace: 'appCenterSettings',
      method: 'setMode',
      args: { request: { mode: 'professional' } },
      peer: ownerPeer,
    })
    assert.deepEqual(ownerSetMode, { mode: 'professional' })

    // In-process trusted Cordis call (ctx.invocation === undefined) succeeds
    const directMode = await cordisCtx.get('appCenterSettings').setMode({ mode: 'ordinary' })
    assert.deepEqual(directMode, { mode: 'ordinary' })

    // 4. ctx.appCenter facade: completeLlm, streamLlm, registerInstallSourceProvider, registerLifecycleHook, Cordis events
    const appCenter = cordisCtx.get('appCenter')
    const llmOut = await appCenter.completeLlm({ prompt: 'hi' })
    assert.equal(llmOut.ok, true)
    assert.equal(llmOut.text, 'hello from appCenter.completeLlm')

    const streamedChunks = []
    const streamOut = await appCenter.streamLlm({ prompt: 'hi' }, (c) => streamedChunks.push(c))
    assert.equal(streamOut.ok, true)
    assert.ok(streamedChunks.some((c) => c.type === 'text-delta'))

    const offProvider = appCenter.registerInstallSourceProvider({
      id: 'custom-test-provider',
      matches: (req) => req.location.startsWith('custom://'),
      inspect: async () => ({ stagingId: 'stg-custom-1', candidates: [] }),
    })
    try {
      const inspected = await appCenter.apps.inspectInstallSource({
        sourceType: 'local',
        location: 'custom://demo',
      })
      assert.equal(inspected.stagingId, 'stg-custom-1')
    } finally {
      offProvider()
    }

    const hookEvents = []
    const cordisEvents = []
    const offHook = appCenter.registerLifecycleHook({
      afterInstall: (p) => hookEvents.push(`install:${p.appId}`),
      afterDelete: (p) => hookEvents.push(`delete:${p.appId}`),
    })
    cordisCtx.on('app-center/apps-changed', (p) => cordisEvents.push(p))
    try {
      const installed = await appCenter.apps.installBuiltinApp({
        builtinId: 'knowledge-studio',
        displayMode: 'sidebar',
      })
      assert.equal(installed.app.id, 'knowledge-studio')
      await appCenter.apps.deleteApp({ appId: 'knowledge-studio', removeFiles: true })
      assert.deepEqual(hookEvents, ['install:knowledge-studio', 'delete:knowledge-studio'])
      assert.ok(cordisEvents.some((e) => e.appId === 'knowledge-studio' && e.reason === 'install-builtin'))
      assert.ok(cordisEvents.some((e) => e.appId === 'knowledge-studio' && e.reason === 'delete'))
    } finally {
      offHook()
    }
  } finally {
    await runtime.dispose()
    await cordisCtx.fiber.dispose()
    dirs.cleanup()
  }
})

test('v0.7 Live Typert stream appCenterSettings/watchEvents pushes real-time events without polling', async () => {
  const dirs = makeTempDirs('dsh-watch-events-')
  const { ctx: mockBacking } = makeMockCtx()
  const cordisCtx = new Context()
  cordisCtx.plugin(TypertRegistry)
  cordisCtx.provide('sessionController', mockBacking.sessionController)

  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const runtime = mountAppCenterServices(cordisCtx, { registry, skipCodesign: true })

  const ac = new AbortController()
  const received = []
  const streamTask = (async () => {
    for await (const ev of runtime.settings.watchEvents(ac.signal)) {
      received.push(ev)
      if (received.length >= 4) {
        ac.abort()
        break
      }
    }
  })()

  try {
    // Allow generator to enter subscribe()
    await new Promise((r) => setTimeout(r, 20))
    assert.equal(runtime.events.hasSubscribers(), true)

    await runtime.settings.setMode({ mode: 'professional' })
    await runtime.settings.setPluginScopes({ pluginScopes: { betterPtc: 'all' } })
    await runtime.helper.setHotkey({
      binding: {
        id: 'demo:hk1',
        appId: 'demo',
        shortcut: 'opt+shift+d',
        action: 'toggle-floating',
        label: 'Demo Hotkey',
        enabled: true,
      },
    })
    runtime.events.push({ type: 'navigate-app', appId: 'knowledge-studio', reason: 'test', timestamp: Date.now() })

    await streamTask
    const types = received.map((e) => e.type)
    assert.ok(types.includes('state-invalidated'))
    assert.ok(types.includes('plugin-scopes-changed'))
    assert.ok(types.includes('hotkeys-changed'))
    assert.ok(types.includes('navigate-app'))
    assert.equal(runtime.events.hasSubscribers(), false)
  } finally {
    ac.abort()
    await runtime.dispose()
    await cordisCtx.fiber.dispose()
    dirs.cleanup()
  }
})

test('v0.9 Unified appCenterCapabilities Service: jsonSchemaToZod, zero per-app fiber sprawl, headless child process, and ui-rpc auto-wake', async () => {
  const dirs = makeTempDirs('dsh-app-caps-')
  const { ctx: mockBacking } = makeMockCtx()
  const cordisCtx = new Context()
  cordisCtx.plugin(TypertRegistry)
  cordisCtx.provide('remoteAccess', { decide: () => ({ kind: 'allow' }) })
  cordisCtx.plugin(TypertGatewayService, {})
  cordisCtx.provide('sessionController', mockBacking.sessionController)

  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const runtime = mountAppCenterServices(cordisCtx, {
    registry,
    skipCodesign: true,
    wakeTimeoutMs: 4000,
  })

  try {
    const bridgeInfo = await runtime.bridge.start()

    // 0. Unit check jsonSchemaToZod
    const zodObj = jsonSchemaToZod({
      type: 'object',
      properties: {
        query: { type: 'string', minLength: 1, description: 'Search query' },
        limit: { type: 'integer', minimum: 1, maximum: 50, default: 10 },
        tags: { type: 'array', items: { type: 'string' } },
        mode: { enum: ['fast', 'deep'] },
        note: { type: ['string', 'null'] },
      },
      required: ['query'],
      additionalProperties: false,
    })
    const parsedGood = zodObj.parse({ query: 'hello', mode: 'fast', note: null })
    assert.equal(parsedGood.query, 'hello')
    assert.equal(parsedGood.limit, 10)
    assert.equal(parsedGood.note, null)
    assert.equal(zodObj.safeParse({ limit: 5 }).success, false, 'missing required query must fail')
    assert.equal(zodObj.safeParse({ query: 'hi', extra: 1 }).success, false, 'additionalProperties: false must reject extra keys')

    // 1. Install built-in knowledge-studio (declares headless searchNotes + ui-rpc openNote)
    const installed = await runtime.apps.installBuiltinApp({
      builtinId: 'knowledge-studio',
      displayMode: 'sidebar',
    })
    assert.equal(installed.app.id, 'knowledge-studio')

    // Verify NO scattered per-APP Cordis fibers or `dsh-app-center/app/<id>` Typert packages are spawned
    assert.equal(cordisCtx.get('app.knowledge-studio'), undefined, 'must NOT mount scattered app.<id> Cordis service')
    assert.equal(
      cordisCtx.typert.getPackage('dsh-app-center/app/knowledge-studio', 'host'),
      undefined,
      'must NOT register per-APP Typert package',
    )

    // Verify unified appCenterCapabilities Typert descriptors
    const capCatalogDesc = cordisCtx.typert.local.get('appCenterCapabilities/listCatalog')
    const capInvokeDesc = cordisCtx.typert.local.get('appCenterCapabilities/invokeCapability')
    assert.ok(capCatalogDesc && isTypertRemoteMethod(capCatalogDesc))
    assert.ok(capInvokeDesc && isTypertRemoteMethod(capInvokeDesc))

    // Discovery via appCenterCapabilities.{listCatalog, listCapabilities, getCapabilitySchema}
    const catalog = await runtime.capabilitiesService.listCatalog()
    assert.equal(catalog.apps.length, 1)
    assert.equal(catalog.apps[0].appId, 'knowledge-studio')
    assert.equal(catalog.apps[0].capabilities.length, 3)

    const listedCaps = await runtime.capabilitiesService.listCapabilities({ appId: 'knowledge-studio' })
    assert.equal(listedCaps.capabilities.length, 3)
    assert.ok(listedCaps.capabilities.some((c) => c.action === 'saveNote' && c.mode === 'headless'))
    const schemaInfo = await runtime.capabilitiesService.getCapabilitySchema({
      appId: 'knowledge-studio',
      action: 'searchNotes',
    })
    assert.equal(schemaInfo.capability.mode, 'headless')
    assert.equal(schemaInfo.capability.readOnly, true)
    assert.deepEqual(schemaInfo.capability.exposure, {
      allowOtherApps: true,
      allowDsh: false,
      allowPlugins: true,
    })

    // 2. Execute real headless handler `knowledge-studio/handlers/search-notes.mjs` against a real temp vault
    const vaultDir = join(dirs.base, 'test-vault')
    mkdirSync(vaultDir, { recursive: true })
    writeFileSync(
      join(vaultDir, 'typert-notes.md'),
      '---\ntags: [architecture, typert]\n---\n# Typert Architecture\nDynamic capability discovery works smoothly.\n',
      'utf8',
    )

    const searchOutcome = await runtime.capabilitiesService.invokeCapability({
      appId: 'knowledge-studio',
      action: 'searchNotes',
      input: { query: 'Dynamic capability', vaultPath: vaultDir, limit: 5 },
    })
    assert.equal(searchOutcome.ok, true)
    assert.equal(searchOutcome.mode, 'headless')
    assert.ok(Array.isArray(searchOutcome.result?.notes))
    assert.equal(searchOutcome.result.notes.length, 1)
    assert.equal(searchOutcome.result.notes[0].path, 'typert-notes.md')
    assert.equal(searchOutcome.result.notes[0].title, 'typert-notes')

    // Also invoke through TypertGatewayService (`appCenterCapabilities/invokeCapability`)!
    const gateway = cordisCtx.get('typertGateway')
    const ownerPeer = {
      id: 'owner-cap-peer',
      ctx: cordisCtx,
      principal: { kind: 'owner' },
      signal: new AbortController().signal,
      interactions: 'answer',
      dispose: async () => {},
    }
    const gwResult = await gateway.invoke({
      namespace: 'appCenterCapabilities',
      method: 'invokeCapability',
      args: {
        request: {
          appId: 'knowledge-studio',
          action: 'searchNotes',
          input: { query: 'Typert', vaultPath: vaultDir },
        },
      },
      peer: ownerPeer,
    })
    assert.equal(gwResult.ok, true)
    assert.equal(gwResult.result.notes.length, 1)

    // 3. Test input validation rejection, path-traversal rejection, and timeout kill on a custom test app
    const capApp = registry.createDraftApp({ idea: 'Cap Tester', name: 'CapTester' })
    mkdirSync(join(capApp.appDir, 'handlers'), { recursive: true })
    writeFileSync(
      join(capApp.appDir, 'handlers', 'slow.mjs'),
      'setTimeout(() => { process.stdout.write(JSON.stringify({ ok: true, result: "late" })) }, 10000)\n',
      'utf8',
    )
    registry.writeManifest(capApp.appId, {
      ...capApp.manifest,
      provides: {
        actions: [
          {
            name: 'escape',
            description: 'Attempt path traversal',
            mode: 'headless',
            handler: '../outside.mjs',
            readOnly: true,
            inputSchema: { type: 'object', properties: {} },
          },
          {
            name: 'slow',
            description: 'Times out',
            mode: 'headless',
            handler: 'handlers/slow.mjs',
            timeoutMs: 600,
            readOnly: true,
            inputSchema: {
              type: 'object',
              properties: { requiredKey: { type: 'string', minLength: 2 } },
              required: ['requiredKey'],
            },
          },
        ],
      },
    })
    await runtime.capabilities.syncApp(capApp.appId)

    // Bad input rejected before spawn
    await assert.rejects(
      () => runtime.capabilitiesService.invokeCapability({ appId: capApp.appId, action: 'slow', input: { requiredKey: '' } }),
      (err) => remoteErrorOf(err)?.code === 'app-center/bad-request',
    )
    // Path traversal rejected before spawn
    await assert.rejects(
      () => runtime.capabilitiesService.invokeCapability({ appId: capApp.appId, action: 'escape', input: {} }),
      (err) => remoteErrorOf(err)?.code === 'app-center/forbidden',
    )
    // Timeout kills child process cleanly
    await assert.rejects(
      () =>
        runtime.capabilitiesService.invokeCapability({
          appId: capApp.appId,
          action: 'slow',
          input: { requiredKey: 'ok' },
          options: { timeoutMs: 500 },
        }),
      (err) => remoteErrorOf(err)?.code === 'app-center/capability-timeout',
    )

    // 4. UI-RPC execution + auto-wake via watchEvents `navigate-app` + DSHApp.capabilities SDK end-to-end!
    const ksToken = registry.getOrCreateToken('knowledge-studio')
    const wakeAc = new AbortController()
    const wakeEvents = []
    let unregisterSdkHandler = null

    const watchTask = (async () => {
      for await (const ev of runtime.settings.watchEvents(wakeAc.signal)) {
        wakeEvents.push(ev)
        if (ev.type === 'navigate-app' && ev.appId === 'knowledge-studio') {
          const ksSdk = createDSHApp({
            httpUrl: bridgeInfo.httpUrl,
            wsUrl: bridgeInfo.wsUrl,
            appId: 'knowledge-studio',
            appToken: ksToken,
          })
          unregisterSdkHandler = ksSdk.capabilities.registerHandler('openNote', async (input) => ({
            opened: true,
            path: input.path,
            highlight: input.highlight ?? null,
          }))
          wakeAc.abort()
          break
        }
      }
    })()

    await new Promise((r) => setTimeout(r, 20))

    // Call openNote while knowledge-studio UI is OFFLINE -> triggers auto-wake via navigate-app!
    const openRes = await runtime.capabilitiesService.invokeCapability({
      appId: 'knowledge-studio',
      action: 'openNote',
      input: { path: 'typert-notes.md', highlight: 'Dynamic' },
    })
    await watchTask
    assert.equal(openRes.ok, true)
    assert.equal(openRes.mode, 'ui-rpc')
    assert.equal(openRes.woke, true)
    assert.deepEqual(openRes.result, {
      opened: true,
      path: 'typert-notes.md',
      highlight: 'Dynamic',
    })
    assert.ok(wakeEvents.some((e) => e.type === 'navigate-app' && e.appId === 'knowledge-studio'))

    // 5. Cross-app discovery & invocation via Bridge HTTP `/v1/capabilities` & `/v1/capabilities/:appId/:action`
    const callerSdk = createDSHApp({
      httpUrl: bridgeInfo.httpUrl,
      wsUrl: bridgeInfo.wsUrl,
      appId: capApp.appId,
      appToken: capApp.appToken,
    })
    const httpList = await callerSdk.capabilities.list('knowledge-studio')
    assert.equal(httpList.ok, true)
    assert.equal(httpList.capabilities.length, 3)
    assert.equal(httpList.capabilities.find((c) => c.action === 'openNote')?.online, true)
    assert.equal(httpList.capabilities.find((c) => c.action === 'saveNote')?.mode, 'headless')

    const httpInvoke = await callerSdk.capabilities.invoke('knowledge-studio', 'openNote', {
      path: 'second-note.md',
    })
    assert.equal(httpInvoke.ok, true)
    assert.equal(httpInvoke.result.path, 'second-note.md')

    // 5b. Clean WS close (opcode 0x8 via unregisterHandler -> ws.close()) MUST evict the WsClient
    //     immediately (no zombie online: true), and a subsequent invokeCapability MUST auto-wake again!
    unregisterSdkHandler?.()
    for (let i = 0; i < 40 && runtime.bridge.hasAppWsClient('knowledge-studio'); i += 1) {
      await new Promise((r) => setTimeout(r, 20))
    }
    assert.equal(
      runtime.bridge.hasAppWsClient('knowledge-studio'),
      false,
      'clean WS close must remove WsClient from wsClients without leaking zombie socket',
    )
    const afterCloseCaps = await runtime.capabilitiesService.listCapabilities({
      appId: 'knowledge-studio',
    })
    assert.equal(
      afterCloseCaps.capabilities.find((c) => c.action === 'openNote')?.online,
      false,
      'openNote must report online: false after clean WS close',
    )

    // Repeat auto-wake after clean WS close!
    const wakeAc2 = new AbortController()
    let unregisterSdkHandler2 = null
    const watchTask2 = (async () => {
      for await (const ev of runtime.settings.watchEvents(wakeAc2.signal)) {
        if (ev.type === 'navigate-app' && ev.appId === 'knowledge-studio') {
          const ksSdk2 = createDSHApp({
            httpUrl: bridgeInfo.httpUrl,
            wsUrl: bridgeInfo.wsUrl,
            appId: 'knowledge-studio',
            appToken: ksToken,
          })
          unregisterSdkHandler2 = ksSdk2.capabilities.registerHandler('openNote', async (input) => ({
            opened: true,
            reawakened: true,
            path: input.path,
          }))
          wakeAc2.abort()
          break
        }
      }
    })()
    await new Promise((r) => setTimeout(r, 20))
    const openRes2 = await runtime.capabilitiesService.invokeCapability({
      appId: 'knowledge-studio',
      action: 'openNote',
      input: { path: 'reawakened-note.md' },
    })
    await watchTask2
    assert.equal(openRes2.ok, true)
    assert.equal(openRes2.woke, true)
    assert.deepEqual(openRes2.result, {
      opened: true,
      reawakened: true,
      path: 'reawakened-note.md',
    })
    unregisterSdkHandler2?.()

    // 6. Teardown on app deletion removes capabilities cleanly
    await runtime.apps.deleteApp({ appId: 'knowledge-studio', removeFiles: true })
    const afterDel = await runtime.capabilitiesService.listCapabilities({ appId: 'knowledge-studio' })
    assert.equal(afterDel.capabilities.length, 0)
  } finally {
    await runtime.dispose()
    await cordisCtx.fiber.dispose()
    dirs.cleanup()
  }
})

test('v0.9 Capability Governance: allowPlugins, dynamic DSH tools (allowDsh), 2-level APP allowlist, and DSH research delegation', async () => {
  const dirs = makeTempDirs('dsh-cap-gov-')
  const { ctx: mockBacking, sessions: mockSessions } = makeMockCtx()
  const cordisCtx = new Context()
  cordisCtx.plugin(TypertRegistry)
  cordisCtx.provide('remoteAccess', { decide: () => ({ kind: 'allow' }) })
  cordisCtx.plugin(TypertGatewayService, {})
  cordisCtx.provide('sessionController', mockBacking.sessionController)

  // Real-faithful mock `ctx.tools` implementing `register()` + scoped `include()`
  const registeredTools = new Map()
  const includedSources = new Set()
  let notifyChangeCount = 0
  const mockTools = {
    register(toolDef) {
      assert.ok(/^[a-zA-Z0-9_-]{1,64}$/.test(toolDef.name), `invalid tool name: ${toolDef.name}`)
      assert.equal(typeof toolDef.output?.render, 'function')
      assert.equal(typeof toolDef.execute, 'function')
      assert.ok(!registeredTools.has(toolDef.name), `duplicate tool registration: ${toolDef.name}`)
      registeredTools.set(toolDef.name, toolDef)
      return () => {
        if (registeredTools.get(toolDef.name) === toolDef) {
          registeredTools.delete(toolDef.name)
        }
      }
    },
    include(source) {
      includedSources.add(source)
      return () => {
        includedSources.delete(source)
      }
    },
    getAll(scope) {
      const out = [...registeredTools.values()]
      for (const src of includedSources) {
        out.push(...src.getAll(scope))
      }
      return out
    },
    get(name, scope) {
      if (registeredTools.has(name)) return registeredTools.get(name)
      for (const src of includedSources) {
        const found = src.get(name, scope)
        if (found) return found
      }
      return undefined
    },
    notifyChange() {
      notifyChangeCount += 1
    },
  }
  cordisCtx.provide('tools', mockTools)

  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const runtime = mountAppCenterServices(cordisCtx, {
    registry,
    skipCodesign: true,
    wakeTimeoutMs: 3000,
  })

  try {
    const bridgeInfo = await runtime.bridge.start()

    // 0. Check toDshToolJsonSchema strips unsupported JSON Schema keywords (minimum/maximum/minLength)
    const projected = toDshToolJsonSchema(
      {
        type: 'object',
        properties: {
          query: { type: 'string', minLength: 1, maxLength: 200, description: 'Search query' },
          limit: { type: 'integer', minimum: 1, maximum: 50, default: 10 },
        },
        required: ['query', 'nonexistentField'],
        additionalProperties: false,
      },
      { requireObjectRoot: true },
    )
    assert.equal(projected.type, 'object')
    assert.deepEqual(projected.required, ['query'])
    assert.equal(projected.properties.query.minLength, undefined)
    assert.equal(projected.properties.limit.minimum, undefined)
    assert.equal(projected.properties.limit.default, 10)

    // 1. Install knowledge-studio + create a second caller app (`paper-helper`)
    await runtime.apps.installBuiltinApp({
      builtinId: 'knowledge-studio',
      displayMode: 'sidebar',
    })
    const callerApp = registry.createDraftApp({ idea: 'Paper Helper', name: 'Paper Helper' })

    // Default policy check: allowOtherApps=true, allowDsh=false, allowPlugins=true, allowDshDelegation=true
    const ksPolicy0 = await runtime.capabilitiesService.getPolicy({ appId: 'knowledge-studio' })
    assert.deepEqual(ksPolicy0.policy.actions.searchNotes, {
      allowOtherApps: true,
      allowDsh: false,
      allowPlugins: true,
    })
    assert.equal(ksPolicy0.policy.allowCallOtherApps, true)
    assert.equal(ksPolicy0.policy.callOtherAppsScope, 'all')
    assert.equal(ksPolicy0.policy.allowDshDelegation, true)

    // ZERO DSH capability tools registered when allowDsh is false (zero prompt token cost!)
    assert.equal(registeredTools.size, 0, 'zero legacy per-action DSH tools should be registered')
    assert.equal(mockTools.get('app_center_call'), undefined, 'universal app_center_call hidden in DSH main scope when allowDsh is false')

    // 2. Toggle allowDsh=true on searchNotes -> exposes single universal app_center_call (ZERO app_<id>__<action> global tools)
    const updatedDsh = await runtime.capabilitiesService.updatePolicy({
      appId: 'knowledge-studio',
      actions: { searchNotes: { allowDsh: true } },
    })
    assert.equal(updatedDsh.policy.actions.searchNotes.allowDsh, true)
    assert.equal(registeredTools.size, 0, 'legacy per-action app_<appId>__<action> global tools must stay retired')
    assert.equal(mockTools.get('app_knowledge-studio__searchNotes'), undefined)
    const universalTool = mockTools.get('app_center_call')
    assert.ok(universalTool, 'expected universal tool "app_center_call" to be exposed when allowDsh is true')
    assert.equal(universalTool.host, 'independent')
    assert.equal(
      universalTool.isConcurrencySafe({ appId: 'knowledge-studio', action: 'searchNotes' }),
      true,
    )

    // Direct execution via universal app_center_call (no secondary approval popup!)
    const vaultDir = join(dirs.base, 'gov-vault')
    mkdirSync(vaultDir, { recursive: true })
    writeFileSync(join(vaultDir, 'alpha.md'), '# Alpha Note\nGovernance policy test.\n', 'utf8')
    const dshToolOut = await universalTool.execute(
      { appId: 'knowledge-studio', action: 'searchNotes', input: { query: 'Governance', vaultPath: vaultDir } },
      { callId: 'c1', name: 'app_center_call', arguments: {}, signal: new AbortController().signal },
    )
    assert.equal(dshToolOut.ok, true)
    assert.equal(dshToolOut.appId, 'knowledge-studio')
    assert.equal(dshToolOut.action, 'searchNotes')
    assert.equal(dshToolOut.result.notes.length, 1)
    const renderedBlocks = universalTool.output.render({}, dshToolOut)
    assert.equal(renderedBlocks[0].type, 'text')
    assert.ok(renderedBlocks[0].text.includes('alpha.md'))

    // Toggle allowDsh=false -> immediately hides app_center_call from DSH main session scope!
    await runtime.capabilitiesService.updatePolicy({
      appId: 'knowledge-studio',
      actions: { searchNotes: { allowDsh: false } },
    })
    assert.equal(mockTools.get('app_center_call'), undefined, 'toggling allowDsh OFF must hide app_center_call in DSH scope')

    // 3. allowPlugins=false blocks appCenterCapabilities/invokeCapability & hides from plugin catalog
    await runtime.capabilitiesService.updatePolicy({
      appId: 'knowledge-studio',
      actions: { searchNotes: { allowPlugins: false } },
    })
    const pluginCatalog = await runtime.capabilitiesService.listCatalog()
    assert.equal(
      pluginCatalog.apps[0].capabilities.some((c) => c.action === 'searchNotes'),
      false,
      'allowPlugins=false action must be hidden from default plugin catalog',
    )
    const ownerFullCatalog = await runtime.capabilitiesService.listCatalog({ includeDisabled: true })
    assert.equal(
      ownerFullCatalog.apps[0].capabilities.some((c) => c.action === 'searchNotes'),
      true,
      'includeDisabled=true must still return disabled actions for owner UI',
    )
    await assert.rejects(
      () =>
        runtime.capabilitiesService.invokeCapability({
          appId: 'knowledge-studio',
          action: 'searchNotes',
          input: { query: 'Governance', vaultPath: vaultDir },
        }),
      (err) => remoteErrorOf(err)?.code === 'app-center/forbidden',
    )
    // Non-owner gateway call to getCapabilitySchema when allowPlugins=false -> forbidden
    const gateway = cordisCtx.get('typertGateway')
    const viewerPeer = {
      id: 'viewer-peer',
      ctx: cordisCtx,
      principal: { kind: 'share-viewer' },
      signal: new AbortController().signal,
      interactions: 'none',
      dispose: async () => {},
    }
    await assert.rejects(
      () =>
        gateway.invoke({
          namespace: 'appCenterCapabilities',
          method: 'getCapabilitySchema',
          args: { request: { appId: 'knowledge-studio', action: 'searchNotes' } },
          peer: viewerPeer,
        }),
      (err) => remoteErrorOf(err)?.code === 'app-center/forbidden',
    )

    // 4. APP-to-APP governance on Bridge: allowOtherApps + 2-level caller allowlist + self-call exemption
    const callerSdk = createDSHApp({
      httpUrl: bridgeInfo.httpUrl,
      wsUrl: bridgeInfo.wsUrl,
      appId: callerApp.appId,
      appToken: callerApp.appToken,
    })
    const ksSdk = createDSHApp({
      httpUrl: bridgeInfo.httpUrl,
      wsUrl: bridgeInfo.wsUrl,
      appId: 'knowledge-studio',
      appToken: registry.getOrCreateToken('knowledge-studio'),
    })

    // 4a. Disable allowOtherApps on searchNotes -> caller cannot see or invoke, but SELF can!
    await runtime.capabilitiesService.updatePolicy({
      appId: 'knowledge-studio',
      actions: { searchNotes: { allowOtherApps: false } },
    })
    const listAfterDisableOther = await callerSdk.capabilities.list('knowledge-studio')
    assert.equal(
      listAfterDisableOther.capabilities.some((c) => c.action === 'searchNotes'),
      false,
      'disabled allowOtherApps action must not leak to other apps',
    )
    await assert.rejects(
      () => callerSdk.capabilities.invoke('knowledge-studio', 'searchNotes', { query: 'Governance', vaultPath: vaultDir }),
      (err) => err.status === 403 && err.code === 'CAPABILITY_FORBIDDEN',
    )
    // Self-call STILL works even when allowOtherApps=false and caller allowCallOtherApps=false!
    await runtime.capabilitiesService.updatePolicy({
      appId: 'knowledge-studio',
      allowCallOtherApps: false,
    })
    const selfRes = await ksSdk.capabilities.invoke('knowledge-studio', 'searchNotes', {
      query: 'Governance',
      vaultPath: vaultDir,
    })
    assert.equal(selfRes.ok, true)
    assert.equal(selfRes.result.notes.length, 1)

    // 4b. Re-enable allowOtherApps on searchNotes & test caller 2-level allowlist (`selected`)
    await runtime.capabilitiesService.updatePolicy({
      appId: 'knowledge-studio',
      actions: { searchNotes: { allowOtherApps: true } },
    })
    // Caller disabled globally -> sees 0 other-app capabilities
    await runtime.capabilitiesService.updatePolicy({
      appId: callerApp.appId,
      allowCallOtherApps: false,
    })
    assert.equal((await callerSdk.capabilities.list('knowledge-studio')).capabilities.length, 0)

    // Caller scoped to selected -> whole target APP (`actions` omitted) covers searchNotes, openNote & saveNote
    await runtime.capabilitiesService.updatePolicy({
      appId: callerApp.appId,
      allowCallOtherApps: true,
      callOtherAppsScope: 'selected',
      allowedTargets: [{ appId: 'knowledge-studio' }],
    })
    assert.equal((await callerSdk.capabilities.list('knowledge-studio')).capabilities.length, 3)

    // Restrict caller to ONLY searchNotes in knowledge-studio
    await runtime.capabilitiesService.updatePolicy({
      appId: callerApp.appId,
      allowedTargets: [{ appId: 'knowledge-studio', actions: ['searchNotes'] }],
    })
    const restrictedList = await callerSdk.capabilities.list('knowledge-studio')
    assert.deepEqual(
      restrictedList.capabilities.map((c) => c.action),
      ['searchNotes'],
    )
    const allowedCross = await callerSdk.capabilities.invoke('knowledge-studio', 'searchNotes', {
      query: 'Governance',
      vaultPath: vaultDir,
    })
    assert.equal(allowedCross.ok, true)
    await assert.rejects(
      () => callerSdk.capabilities.invoke('knowledge-studio', 'openNote', { path: 'alpha.md' }),
      (err) => err.status === 403 && err.code === 'CAPABILITY_FORBIDDEN',
    )

    // Policy overlay survives app manifest rewrite/repack!
    const existingManifest = registry.readManifest('knowledge-studio')
    registry.writeManifest('knowledge-studio', { ...existingManifest, version: '2.2.1' })
    const afterUpgradePolicy = await runtime.capabilitiesService.getPolicy({
      appId: 'knowledge-studio',
    })
    assert.equal(afterUpgradePolicy.policy.actions.searchNotes.allowPlugins, false)

    // 5. DSH Serious Research Delegation (HTTP Bridge + watchEvents + hidden=false + scoped `delegate_to_dsh` tool)
    const streamEvents = []
    const streamAc = new AbortController()
    const streamJob = (async () => {
      for await (const ev of runtime.settings.watchEvents(streamAc.signal)) {
        streamEvents.push(ev)
      }
    })()
    await new Promise((r) => setTimeout(r, 20))

    const researchDir = join(dirs.base, 'research-project-1')
    const delegated = await callerSdk.dsh.delegateSession({
      title: '复现 Attention 论文实验',
      prompt: '请在该目录下搭建最小 PyTorch 复现脚本并运行基准测试',
      cwd: researchDir,
      createDir: true,
      contextSummary: '来自论文阅读 APP：已提取公式 (3) 与超参数表',
      autoOpen: true,
    })
    assert.equal(delegated.ok, true)
    assert.ok(delegated.session.sessionId)
    assert.equal(delegated.session.cwd, researchDir)
    assert.equal(existsSync(researchDir), true, 'delegateSession must auto-create cwd when createDir !== false')

    // Delegated session MUST NOT be in listHiddenSessionIds() (visible in DSH main sidebar!)
    const hiddenIds = (await runtime.builds.listHiddenSessionIds()).sessionIds
    assert.equal(
      hiddenIds.includes(delegated.session.sessionId),
      false,
      'delegated DSH session must be visible (hidden: false) and excluded from listHiddenSessionIds()',
    )

    // GET /v1/dsh/delegated-sessions lists it
    const listedDelegated = await callerSdk.dsh.listDelegatedSessions()
    assert.equal(listedDelegated.ok, true)
    assert.ok(listedDelegated.sessions.some((s) => s.sessionId === delegated.session.sessionId))

    // POST /v1/dsh/open-session pushes open-session event on watchEvents
    const openResp = await callerSdk.dsh.openSession(delegated.session.sessionId)
    assert.equal(openResp.ok, true)
    await new Promise((r) => setTimeout(r, 25))
    assert.ok(
      streamEvents.some(
        (e) => e.type === 'delegated-session-created' && e.session.sessionId === delegated.session.sessionId,
      ),
    )
    assert.ok(
      streamEvents.filter((e) => e.type === 'open-session' && e.sessionId === delegated.session.sessionId).length >= 2,
    )

    // 6. Scoped `delegate_to_dsh` tool visibility & execution
    // Create a hidden APP runtime session for callerApp
    const appRuntimeSession = await callerSdk.agent.createSession({
      title: 'App Sidebar Chat',
      hidden: true,
    })
    const appRuntimeAgent = { id: appRuntimeSession.sessionId, session: { id: appRuntimeSession.sessionId } }
    const regularDshAgent = { id: 'regular-dsh-chat-999', session: { id: 'regular-dsh-chat-999' } }
    const delegatedDshAgent = { id: delegated.session.sessionId, session: { id: delegated.session.sessionId } }

    assert.equal(mockTools.get(DELEGATE_TO_DSH_TOOL_NAME, undefined), undefined, 'unscoped must NOT see delegate_to_dsh')
    assert.equal(mockTools.get(DELEGATE_TO_DSH_TOOL_NAME, regularDshAgent), undefined, 'regular DSH chat must NOT see delegate_to_dsh')
    assert.equal(mockTools.get(DELEGATE_TO_DSH_TOOL_NAME, delegatedDshAgent), undefined, 'delegated DSH session must NOT see delegate_to_dsh')

    const scopedDelegateTool = mockTools.get(DELEGATE_TO_DSH_TOOL_NAME, appRuntimeAgent)
    assert.ok(scopedDelegateTool, 'APP runtime session with allowDshDelegation=true MUST see delegate_to_dsh')

    const toolResearchDir = join(dirs.base, 'research-from-tool')
    const toolDelegated = await scopedDelegateTool.execute(
      {
        title: 'Tool 触发的深度调研',
        prompt: '对比三种量化方案',
        cwd: toolResearchDir,
      },
      {
        callId: 'call-del-1',
        name: DELEGATE_TO_DSH_TOOL_NAME,
        arguments: {},
        agent: appRuntimeAgent,
        signal: new AbortController().signal,
      },
    )
    assert.equal(toolDelegated.delegated, true)
    assert.equal(toolDelegated.openAction, 'open-dsh-session')
    assert.equal(toolDelegated.cwd, toolResearchDir)
    assert.equal(existsSync(toolResearchDir), true)
    assert.equal(
      (await runtime.builds.listHiddenSessionIds()).sessionIds.includes(toolDelegated.sessionId),
      false,
    )

    // Disabling allowDshDelegation hides delegate_to_dsh AND returns 403 DSH_DELEGATION_DISABLED on Bridge HTTP!
    await runtime.capabilitiesService.updatePolicy({
      appId: callerApp.appId,
      allowDshDelegation: false,
    })
    assert.equal(
      mockTools.get(DELEGATE_TO_DSH_TOOL_NAME, appRuntimeAgent),
      undefined,
      'toggling allowDshDelegation OFF must immediately hide delegate_to_dsh',
    )
    await assert.rejects(
      () => callerSdk.dsh.delegateSession({ prompt: 'should be blocked', cwd: dirs.base }),
      (err) => err.status === 403 && err.code === 'DSH_DELEGATION_DISABLED',
    )
    assert.ok(notifyChangeCount >= 1)
    assert.ok(mockSessions.size >= 3)

    streamAc.abort()
    await streamJob.catch(() => {})
  } finally {
    await runtime.dispose()
    await cordisCtx.fiber.dispose()
    dirs.cleanup()
  }
})


test('v0.7 E2E regressions: typert-loader coexistence (no duplicate registration) & installBuiltinApp under node_modules/ pluginRoot', async () => {
  const dirs = makeTempDirs('dsh-e2e-reg-')
  try {
    // 1. When @deepseek-ai/dsh-typert-loader is active in ctx.loader, dsh-app-center MUST NOT manually register TYPERT
    //    so typert-loader can register the package's `./typert` export without throwing duplicate package face errors.
    const cordisCtx = new Context()
    await cordisCtx.plugin(TypertRegistry)
    cordisCtx.provide('loader', {
      entries: () => [{ options: { name: '@deepseek-ai/dsh-typert-loader' }, disabled: false }],
    })
    const registry = new AppRegistry({
      dataDir: dirs.dataDir,
      applicationsDir: dirs.applicationsDir,
      pluginRoot: PLUGIN_ROOT,
    })
    const runtime = mountAppCenterServices(cordisCtx, { registry, skipCodesign: true })
    try {
      assert.equal(
        cordisCtx.typert.getPackage('dsh-app-center', 'host'),
        undefined,
        'manual TYPERT registration must yield when @deepseek-ai/dsh-typert-loader is active',
      )
      // Simulating typert-loader registering `./typert` afterwards succeeds cleanly without duplicate error!
      const disposeLoaderReg = cordisCtx.typert.register(TYPERT)
      assert.ok(cordisCtx.typert.getPackage('dsh-app-center', 'host'))
      await disposeLoaderReg()
    } finally {
      await runtime.dispose()
      await cordisCtx.fiber.dispose()
    }

    // 2. When dsh-app-center is installed under `<profile>/node_modules/dsh-app-center`,
    //    installBuiltinApp MUST copy all subdirectories (`handlers/`, `ui/`, etc.) while excluding only nested `node_modules/`.
    const fakePluginRoot = join(dirs.base, 'profile', 'node_modules', 'dsh-app-center')
    const fakeBuiltinDir = join(fakePluginRoot, 'builtin-apps', 'knowledge-studio')
    mkdirSync(join(fakeBuiltinDir, 'handlers'), { recursive: true })
    mkdirSync(join(fakeBuiltinDir, 'ui', 'dist'), { recursive: true })
    mkdirSync(join(fakeBuiltinDir, 'ui', 'node_modules', 'ignored-pkg'), { recursive: true })
    mkdirSync(join(fakePluginRoot, 'sdk'), { recursive: true })
    writeFileSync(join(fakePluginRoot, 'package.json'), JSON.stringify({ name: 'dsh-app-center', version: '0.7.0' }))
    writeFileSync(
      join(fakeBuiltinDir, 'app.json'),
      readFileSync(join(PLUGIN_ROOT, 'packages', 'apps', 'dsh-app-knowledge-studio', 'app', 'app.json'), 'utf8'),
    )
    writeFileSync(
      join(fakeBuiltinDir, 'handlers', 'search-notes.mjs'),
      readFileSync(join(PLUGIN_ROOT, 'packages', 'apps', 'dsh-app-knowledge-studio', 'app', 'handlers', 'search-notes.mjs'), 'utf8'),
    )
    writeFileSync(join(fakeBuiltinDir, 'ui', 'index.html'), '<!doctype html><html><body>OK</body></html>')
    writeFileSync(join(fakeBuiltinDir, 'ui', 'dist', 'main.js'), 'console.log("ok")')
    writeFileSync(join(fakeBuiltinDir, 'ui', 'node_modules', 'ignored-pkg', 'index.js'), 'ignored')

    const nmRegistry = new AppRegistry({
      dataDir: join(dirs.base, 'nm-data'),
      applicationsDir: join(dirs.base, 'nm-apps'),
      pluginRoot: fakePluginRoot,
    })
    const installed = installBuiltinApp(nmRegistry, 'knowledge-studio', {
      displayMode: 'sidebar',
      skipCodesign: true,
    })
    assert.ok(
      existsSync(join(installed.appDir, 'handlers', 'search-notes.mjs')),
      'handlers/search-notes.mjs must be copied even when pluginRoot is inside node_modules/',
    )
    assert.ok(
      existsSync(join(installed.appDir, 'ui', 'dist', 'main.js')),
      'ui/dist/main.js must be copied even when pluginRoot is inside node_modules/',
    )
    assert.equal(
      existsSync(join(installed.appDir, 'ui', 'node_modules')),
      false,
      'nested node_modules inside builtin app subdirectory must still be excluded',
    )
  } finally {
    dirs.cleanup()
  }
})

test('v0.9 Hotkey Enhancements: builtin hotkey protection, composable workflow execution, and AI/fallback workflow planner', async () => {
  const dirs = makeTempDirs('dsh-hotkey-wf-')
  const { ctx: mockBacking } = makeMockCtx()
  const cordisCtx = new Context()
  cordisCtx.plugin(TypertRegistry)
  cordisCtx.provide('remoteAccess', { decide: () => ({ kind: 'allow' }) })
  cordisCtx.plugin(TypertGatewayService, {})
  cordisCtx.provide('sessionController', mockBacking.sessionController)

  // Mock LLM service that returns a workflow JSON including 1 hallucinated step to verify strict filtering
  let llmShouldFail = false
  cordisCtx.provide('llm', {
    listProviders: () => [{ id: 'deepseek', name: 'DeepSeek' }],
    listModels: () => [{ id: 'deepseek-v4-flash', name: 'DeepSeek Flash' }],
    async *stream() {
      if (llmShouldFail) {
        throw new Error('simulated LLM unavailable')
      }
      const planJson = JSON.stringify({
        label: '搜索并打开笔记',
        summary: '先后台检索笔记，再自动打开第一条匹配笔记',
        steps: [
          {
            appId: 'knowledge-studio',
            action: 'searchNotes',
            label: '检索匹配笔记',
            input: { query: 'roadmap', limit: 3 },
          },
          {
            appId: 'fake-hallucinated-app',
            action: 'deleteEverything',
            label: 'Hallucinated Step',
            input: {},
          },
          {
            appId: 'knowledge-studio',
            action: 'openNote',
            label: '打开首条结果',
            input: { path: '{{prev.notes[0].path}}' },
          },
        ],
      })
      yield { type: 'text-delta', text: planJson }
      yield { type: 'finish', reason: { kind: 'stop' } }
    },
  })

  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const runtime = mountAppCenterServices(cordisCtx, {
    registry,
    skipCodesign: true,
    wakeTimeoutMs: 3000,
  })

  try {
    const bridgeInfo = await runtime.bridge.start()

    // 0. Unit check resolveWorkflowTemplate (type preservation + embedded interpolation)
    const tplCtx = {
      prev: {
        appId: 'knowledge-studio',
        action: 'searchNotes',
        ok: true,
        result: { notes: [{ path: 'notes/plan.md', score: 98 }], total: 1 },
      },
      steps: [
        {
          appId: 'knowledge-studio',
          action: 'searchNotes',
          ok: true,
          result: { notes: [{ path: 'notes/plan.md', score: 98 }], total: 1 },
        },
      ],
    }
    const resolvedTpl = resolveWorkflowTemplate(
      {
        path: '{{prev.notes[0].path}}',
        score: '{{prev.result.notes[0].score}}',
        summary: 'Found {{steps[0].total}} note at {{steps[0].result.notes[0].path}}',
        nested: ['{{prev.total}}'],
      },
      tplCtx,
    )
    assert.deepEqual(resolvedTpl, {
      path: 'notes/plan.md',
      score: 98,
      summary: 'Found 1 note at notes/plan.md',
      nested: [1],
    })

    // 1. Install knowledge-studio (has manifest runtime.hotkeys) & check builtin protection
    await runtime.apps.installBuiltinApp({
      builtinId: 'knowledge-studio',
      displayMode: 'sidebar',
    })
    const hotkeys0 = (await runtime.helper.listHotkeys()).hotkeys
    const builtinHk = hotkeys0.find((h) => h.appId === 'knowledge-studio')
    assert.ok(builtinHk, 'knowledge-studio default hotkey must be registered')
    assert.equal(builtinHk.builtin, true)
    assert.equal(builtinHk.defaultShortcut, builtinHk.shortcut)

    // 1a. Retroactive protection: strip `builtin` & `defaultShortcut` from state.json on disk -> listHotkeys still marks it builtin!
    const statePath = join(dirs.dataDir, 'state.json')
    const rawState = JSON.parse(readFileSync(statePath, 'utf8'))
    rawState.hotkeys = rawState.hotkeys.map((h) => ({
      id: h.id,
      appId: h.appId,
      shortcut: h.shortcut,
      action: h.action,
      label: h.label,
      enabled: h.enabled,
    }))
    writeFileSync(statePath, JSON.stringify(rawState, null, 2), 'utf8')
    const retroHotkeys = (await runtime.helper.listHotkeys()).hotkeys
    const retroBuiltin = retroHotkeys.find((h) => h.id === builtinHk.id)
    assert.equal(retroBuiltin?.builtin, true, 'retroactive detection must restore builtin: true')
    assert.equal(retroBuiltin?.defaultShortcut, builtinHk.defaultShortcut)

    // 1b. Deleting built-in hotkey is FORBIDDEN with app-center/forbidden
    await assert.rejects(
      () => runtime.helper.removeHotkey({ id: builtinHk.id }),
      (err) => remoteErrorOf(err)?.code === 'app-center/forbidden',
    )

    // 1c. Rebinding & disabling built-in hotkey succeeds AND preserves builtin: true & defaultShortcut!
    const rebound = await runtime.helper.setHotkey({
      binding: {
        id: builtinHk.id,
        appId: builtinHk.appId,
        shortcut: 'CommandOrControl+Shift+K',
        action: builtinHk.action,
        label: builtinHk.label,
        enabled: false,
      },
    })
    assert.equal(rebound.binding.shortcut, 'CommandOrControl+Shift+K')
    assert.equal(rebound.binding.enabled, false)
    assert.equal(rebound.binding.builtin, true, 'editing built-in hotkey must preserve builtin: true')
    assert.equal(rebound.binding.defaultShortcut, builtinHk.defaultShortcut)

    // 1d. User-created custom hotkey CAN be created & deleted cleanly
    const customHk = await runtime.helper.setHotkey({
      binding: {
        id: 'knowledge-studio:user-custom-1',
        appId: 'knowledge-studio',
        shortcut: 'Alt+Shift+9',
        action: 'custom',
        label: 'My Custom Shortcut',
        enabled: true,
      },
    })
    assert.equal(customHk.binding.builtin, undefined)
    const removedCustom = await runtime.helper.removeHotkey({ id: 'knowledge-studio:user-custom-1' })
    assert.equal(removedCustom.removed, true)

    // 2. Multi-step composable workflow hotkey execution (`headless` -> {{prev...}} -> `headless` step 2) + cross-app policy guard
    const vaultDir = join(dirs.base, 'wf-vault')
    mkdirSync(vaultDir, { recursive: true })
    writeFileSync(join(vaultDir, 'roadmap.md'), '# Roadmap\nShip workflow hotkeys!\n', 'utf8')

    const callerApp = registry.createDraftApp({ idea: 'Workflow Caller', name: 'Workflow Caller' })
    mkdirSync(join(callerApp.appDir, 'handlers'), { recursive: true })
    writeFileSync(
      join(callerApp.appDir, 'handlers', 'echo.mjs'),
      `let buf = ''
process.stdin.on('data', (c) => (buf += c))
process.stdin.on('end', () => {
  const req = JSON.parse(buf)
  process.stdout.write(JSON.stringify({ ok: true, result: { echoedPath: req.input.path, count: req.input.count } }))
})
`,
      'utf8',
    )
    registry.writeManifest(callerApp.appId, {
      ...callerApp.manifest,
      provides: {
        actions: [
          {
            name: 'echoNote',
            title: '回显笔记路径',
            description: '接收上一步找到的笔记路径并返回',
            mode: 'headless',
            handler: 'handlers/echo.mjs',
            readOnly: true,
            inputSchema: {
              type: 'object',
              properties: {
                path: { type: 'string' },
                count: { type: 'integer' },
              },
              required: ['path'],
            },
          },
        ],
      },
    })
    await runtime.capabilities.syncApp(callerApp.appId)

    const wfBinding = (
      await runtime.helper.setHotkey({
        binding: {
          id: `${callerApp.appId}:wf-search-echo`,
          appId: callerApp.appId,
          shortcut: 'Alt+Shift+W',
          action: 'workflow',
          label: '检索并回显',
          enabled: true,
          prompt: '先在随记里搜索 roadmap，然后传给 echoNote',
          steps: [
            {
              appId: 'knowledge-studio',
              action: 'searchNotes',
              label: '搜索随记',
              input: { query: 'workflow hotkeys', vaultPath: vaultDir, limit: 5 },
            },
            {
              appId: callerApp.appId,
              action: 'echoNote',
              label: '回显结果',
              input: { path: '{{prev.notes[0].path}}', count: '{{prev.total}}' },
            },
          ],
        },
      })
    ).binding
    assert.equal(wfBinding.steps?.length, 2)

    const execOk = await runtime.bridge.executeHotkeyBinding(wfBinding)
    assert.equal(execOk.ok, true)
    assert.equal(execOk.results?.length, 2)
    assert.equal(execOk.results?.[0]?.result?.notes?.[0]?.path, 'roadmap.md')
    assert.deepEqual(execOk.results?.[1]?.result, { echoedPath: 'roadmap.md', count: 1 })

    // Block unauthorized cross-app step when caller disables allowCallOtherApps
    await runtime.capabilitiesService.updatePolicy({
      appId: callerApp.appId,
      allowCallOtherApps: false,
    })
    const execBlocked = await runtime.bridge.executeHotkeyBinding(wfBinding)
    assert.equal(execBlocked.ok, false)
    assert.ok(execBlocked.error?.includes('not allowed'))
    assert.equal(execBlocked.results?.length, 0)

    // Re-enable caller cross-app calls for planner tests
    await runtime.capabilitiesService.updatePolicy({
      appId: callerApp.appId,
      allowCallOtherApps: true,
    })

    // 3. AI natural-language planner (`appCenterHelper/planHotkeyWorkflow`)
    // 3a. With mocked LLM -> uses AI AND strips hallucinated `fake-hallucinated-app/deleteEverything`
    const aiPlan = await runtime.helper.planHotkeyWorkflow({
      appId: callerApp.appId,
      instruction: '在随记搜索 roadmap 笔记并打开第一篇',
    })
    assert.equal(aiPlan.usedAi, true)
    assert.equal(aiPlan.label, '搜索并打开笔记')
    assert.equal(aiPlan.steps.length, 2, 'hallucinated step must be filtered out')
    assert.equal(aiPlan.steps[0].appId, 'knowledge-studio')
    assert.equal(aiPlan.steps[0].action, 'searchNotes')
    assert.equal(aiPlan.steps[1].appId, 'knowledge-studio')
    assert.equal(aiPlan.steps[1].action, 'openNote')
    assert.equal(aiPlan.steps[1].input?.path, '{{prev.notes[0].path}}')

    // 3b. When LLM fails -> deterministic keyword fallback succeeds with usedAi: false
    llmShouldFail = true
    const fallbackPlan = await runtime.helper.planHotkeyWorkflow({
      appId: callerApp.appId,
      instruction: '搜索并打开笔记',
    })
    assert.equal(fallbackPlan.usedAi, false)
    assert.ok(fallbackPlan.steps.length >= 1)
    assert.equal(fallbackPlan.steps[0].action, 'searchNotes')
    if (fallbackPlan.steps.length >= 2) {
      assert.equal(fallbackPlan.steps[1].action, 'openNote')
    }
    assert.ok(bridgeInfo.running)
  } finally {
    await runtime.dispose()
    await cordisCtx.fiber.dispose()
    dirs.cleanup()
  }
})

test('startIterate saves screenshotDataUrl, attaches image with text-only fallback, and opens Swift Build Panel + openBuildPanel RPC', async () => {
  const dirs = makeTempDirs()
  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const draft = registry.createDraftApp({ idea: 'Quick Edit Screenshot Test App', mode: 'ordinary' })

  const promptCalls = []
  let rejectImagePrompts = false
  let sessionCounter = 0
  const openedPanels = []

  const mockController = {
    async create() {
      sessionCounter += 1
      return { sessionId: `qe-sess-${sessionCounter}` }
    },
    async list() {
      return []
    },
    async prompt(req) {
      promptCalls.push(req)
      const hasImage = Array.isArray(req.content) && req.content.some((p) => p?.type === 'image')
      if (rejectImagePrompts && hasImage) {
        throw new Error('Model does not support image inputs')
      }
      return { ok: true }
    },
    async cancel() {
      return { ok: true }
    },
    async state() {
      return { running: true }
    },
    async rename() {
      return { ok: true }
    },
  }

  const cordisCtx = createCordisCtxWithMocks({ sessionController: mockController })
  cordisCtx.plugin(TypertRegistry)
  cordisCtx.provide('remoteAccess', { decide: () => ({ kind: 'allow' }) })
  cordisCtx.plugin(TypertGatewayService, {})
  const runtime = mountAppCenterServices(cordisCtx, {
    registry,
    skipCodesign: true,
    openBuildPanel: (appId, sessionId, appName) => {
      openedPanels.push({ appId, sessionId, appName })
      return true
    },
  })

  const tinyPngBase64 =
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='
  const validPngDataUrl = `data:image/png;base64,${tinyPngBase64}`

  try {
    // 1. Valid screenshotDataUrl + region + domHint + openBuildPanel: true
    const res1 = await runtime.builds.startIterate({
      appId: draft.appId,
      instruction: '把顶部栏按钮间距调紧凑一点',
      screenshotDataUrl: validPngDataUrl,
      region: { x: 0.1, y: 0.05, w: 0.4, h: 0.12, viewportWidth: 1200, viewportHeight: 800 },
      domHint: 'header.toolbar',
      hasAnnotations: true,
      skipSelfVerify: true,
      openBuildPanel: true,
    })
    assert.equal(res1.sessionId, 'qe-sess-1')
    assert.equal(res1.buildPanelOpened, true)
    assert.equal(res1.imageFallbackUsed, undefined)

    // Verify PNG was decoded and saved strictly inside <appDir>/.dsh-feedback/quick-edit-*.png
    assert.equal(promptCalls.length, 1)
    const call1 = promptCalls[0]
    assert.equal(call1.content.length, 2)
    const textPart1 = call1.content[0].text
    assert.ok(textPart1.includes('圈选速改需求：把顶部栏按钮间距调紧凑一点'))
    assert.ok(textPart1.includes('x=0.1, y=0.05, w=0.4, h=0.12'))
    assert.ok(textPart1.includes('header.toolbar'))
    const pathMatch = /批注截图:\s*(\S+\.png)/.exec(textPart1)
    assert.ok(pathMatch, 'prompt should include saved annotationImagePath')
    const savedPath = pathMatch[1]
    assert.ok(savedPath.includes('/.dsh-feedback/quick-edit-'))
    assert.ok(existsSync(savedPath), 'saved screenshot PNG must exist on disk')
    assert.deepEqual(readFileSync(savedPath), Buffer.from(tinyPngBase64, 'base64'))

    // Verify image part attached to controller.prompt
    assert.equal(call1.content[1].type, 'image')
    assert.equal(call1.content[1].mediaType, 'image/png')
    assert.equal(call1.content[1].data, tinyPngBase64)

    // Verify Swift build panel opened with appId, sessionId, and manifest name
    assert.equal(openedPanels.length, 1)
    assert.deepEqual(openedPanels[0], {
      appId: draft.appId,
      sessionId: 'qe-sess-1',
      appName: draft.manifest.name,
    })

    // 2. Graceful text-only retry fallback when model rejects image modality
    rejectImagePrompts = true
    const res2 = await runtime.builds.startIterate({
      appId: draft.appId,
      instruction: '优化右侧面板阴影',
      screenshotDataUrl: validPngDataUrl,
      hasAnnotations: true,
      openBuildPanel: true,
    })
    assert.equal(res2.sessionId, 'qe-sess-2')
    assert.equal(res2.buildPanelOpened, true)
    assert.equal(res2.imageFallbackUsed, true)
    // Two prompt attempts for session 2: first with image (rejected), second text-only (succeeded)
    assert.equal(promptCalls.length, 3)
    assert.equal(promptCalls[1].content.length, 2)
    assert.equal(promptCalls[2].content.length, 1)
    assert.equal(promptCalls[2].content[0].type, 'text')
    assert.ok(promptCalls[2].content[0].text.includes('批注截图:'))
    assert.equal(openedPanels.length, 2)
    assert.equal(openedPanels[1].sessionId, 'qe-sess-2')

    // 3. Invalid or oversized (>6MB) screenshotDataUrl is safely ignored
    rejectImagePrompts = false
    const oversizedDataUrl = `data:image/png;base64,${Buffer.alloc(6 * 1024 * 1024 + 128, 1).toString('base64')}`
    const res3 = await runtime.builds.startIterate({
      appId: draft.appId,
      instruction: '调整字体大小',
      screenshotDataUrl: oversizedDataUrl,
      openBuildPanel: false,
    })
    assert.equal(res3.sessionId, 'qe-sess-3')
    assert.equal(res3.buildPanelOpened, undefined)
    assert.equal(promptCalls.length, 4)
    assert.equal(promptCalls[3].content.length, 1, 'oversized screenshot must not attach image part')
    assert.equal(openedPanels.length, 2, 'openBuildPanel: false must not open panel')

    // 4. Dedicated owner RPC appCenterBuilds/openBuildPanel focuses existing build panel & enforces owner check
    const openRes = await runtime.builds.openBuildPanel({
      appId: draft.appId,
      sessionId: 'qe-sess-1',
    })
    assert.equal(openRes.opened, true)
    assert.equal(openedPanels.length, 3)
    assert.equal(openedPanels[2].sessionId, 'qe-sess-1')

    // Verify Typert gateway enforces owner principal on openBuildPanel
    const gateway = cordisCtx.get('typertGateway')
    const makePeer = (kind) => ({
      id: `peer-${kind}`,
      ctx: cordisCtx,
      principal: { kind },
      signal: new AbortController().signal,
      interactions: kind === 'owner' ? 'answer' : 'none',
      dispose: async () => {},
    })
    await assert.rejects(
      () =>
        gateway.invoke({
          namespace: 'appCenterBuilds',
          method: 'openBuildPanel',
          args: { request: { appId: draft.appId, sessionId: 'qe-sess-1' } },
          peer: makePeer('share-viewer'),
        }),
      (err) => remoteErrorOf(err)?.code === 'app-center/forbidden',
    )
    const ownerGatewayRes = await gateway.invoke({
      namespace: 'appCenterBuilds',
      method: 'openBuildPanel',
      args: { request: { appId: draft.appId, sessionId: 'qe-sess-1' } },
      peer: makePeer('owner'),
    })
    assert.equal(ownerGatewayRes.opened, true)
  } finally {
    await runtime.dispose()
    await cordisCtx.fiber.dispose()
    dirs.cleanup()
  }
})

test('exposeToSelfRuntime exposes scoped tools ONLY to the owning app runtime sessions (headless & ui-rpc)', async () => {
  const dirs = makeTempDirs()
  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })

  const appA = registry.createDraftApp({ name: '随记测试', idea: 'Self runtime tools app A', mode: 'ordinary' })
  const appB = registry.createDraftApp({ name: '其他应用', idea: 'Other app B', mode: 'ordinary' })

  // Headless handler inside appA
  mkdirSync(join(appA.appDir, 'handlers'), { recursive: true })
  writeFileSync(
    join(appA.appDir, 'handlers', 'ingest.mjs'),
    `let raw = ''
process.stdin.on('data', (c) => (raw += c))
process.stdin.on('end', () => {
  const req = JSON.parse(raw)
  process.stdout.write(JSON.stringify({ ok: true, result: { ingested: req.input.source, appId: req.appId } }))
})
`,
    'utf8',
  )

  registry.writeManifest(appA.appId, {
    ...appA.manifest,
    provides: {
      actions: [
        {
          name: 'ingestSource',
          title: '导入来源',
          description: '导入外部来源到随记库',
          mode: 'headless',
          handler: 'handlers/ingest.mjs',
          readOnly: false,
          allowDsh: false,
          exposeToSelfRuntime: true,
          runtimeToolName: 'suiji_ingest_source',
          inputSchema: {
            type: 'object',
            properties: {
              source: { type: 'string' },
            },
            required: ['source'],
          },
        },
        {
          name: 'exitAndIngest',
          title: '退出并导入',
          description: '在界面中触发退出并导入流程',
          mode: 'ui-rpc',
          wakeMode: 'none',
          readOnly: false,
          allowDsh: false,
          exposeToSelfRuntime: true,
          inputSchema: {
            type: 'object',
            properties: {
              noteId: { type: 'string' },
            },
            required: ['noteId'],
          },
        },
        {
          name: 'internalOnly',
          title: '不暴露给运行时',
          description: '仅手动调用',
          mode: 'headless',
          handler: 'handlers/ingest.mjs',
          readOnly: true,
          allowDsh: false,
          exposeToSelfRuntime: false,
          inputSchema: {
            type: 'object',
            properties: {},
          },
        },
      ],
    },
  })

  // Tag sessions: appA runtime, appA build, appA delegated, appB runtime
  registry.tagSession('sess-a-runtime', appA.appId, 'runtime', 'ptc', { hidden: true })
  registry.tagSession('sess-a-build', appA.appId, 'build', 'app-center-ordinary')
  registry.tagDelegatedSession('sess-a-delegated', appA.appId, {
    title: 'Delegated Research',
    cwd: dirs.dataDir,
    preset: 'ptc',
  })
  registry.tagSession('sess-b-runtime', appB.appId, 'runtime', 'ptc', { hidden: true })

  // Mock DSH tools service supporting both global register() and scoped include()
  const registeredGlobal = new Map()
  const includedSources = new Set()
  let notifyChangeCount = 0
  const mockTools = {
    register(tool) {
      registeredGlobal.set(tool.name, tool)
      return () => registeredGlobal.delete(tool.name)
    },
    include(source) {
      includedSources.add(source)
      return () => includedSources.delete(source)
    },
    get(name, scope) {
      if (registeredGlobal.has(name)) return registeredGlobal.get(name)
      for (const src of includedSources) {
        const hit = src.get(name, scope)
        if (hit) return hit
      }
      return undefined
    },
    getAll(scope) {
      const out = [...registeredGlobal.values()]
      for (const src of includedSources) {
        out.push(...src.getAll(scope))
      }
      return out
    },
    notifyChange() {
      notifyChangeCount += 1
    },
  }

  const uiRpcCalls = []
  const mockBridge = {
    getStatus: () => ({ httpUrl: 'http://127.0.0.1:41999', wsUrl: 'ws://127.0.0.1:41999/ws' }),
    hasAppWsClient: (id) => id === appA.appId,
    waitForAppWsClient: async (id) => id === appA.appId,
    invokeAppUiCapability: async (id, action, input) => {
      uiRpcCalls.push({ id, action, input })
      return { ok: true, result: { uiHandled: true, noteId: input?.noteId } }
    },
    openAppFloating: async () => ({ ok: true, visible: true }),
  }

  const manager = new AppCapabilitiesManager({
    ctx: { tools: mockTools },
    registry,
    bridge: mockBridge,
  })

  try {
    // 1. Global DSH registry has ZERO tools (allowDsh is false on all actions)
    assert.deepEqual([...registeredGlobal.keys()], [])

    // 2. Regular DSH chat session sees ZERO self-runtime tools
    const regularNames = mockTools.getAll({ id: 'regular-dsh-chat-1' }).map((t) => t.name)
    assert.deepEqual(regularNames, [])

    // 3. App A's build session sees ZERO self-runtime tools
    const buildNames = mockTools.getAll({ id: 'sess-a-build' }).map((t) => t.name)
    assert.deepEqual(buildNames, [])

    // 4. App A's delegated DSH main session sees ZERO self-runtime tools
    const delegatedNames = mockTools.getAll({ id: 'sess-a-delegated' }).map((t) => t.name)
    assert.deepEqual(delegatedNames, [])

    // 5. App B's runtime session sees delegate_to_dsh + universal app_center_call (ZERO self-runtime tools from App A!)
    const appBNames = mockTools.getAll({ id: 'sess-b-runtime' }).map((t) => t.name).sort()
    assert.deepEqual(appBNames, ['app_center_call', DELEGATE_TO_DSH_TOOL_NAME].sort())
    assert.equal(mockTools.get('suiji_ingest_source', { id: 'sess-b-runtime' }), undefined)

    // 6. App A's own runtime session sees delegate_to_dsh + app_center_call + suiji_ingest_source + default-named ui-rpc tool (NOT internalOnly)
    const defaultUiToolName = `app_${appA.appId}__exitAndIngest`
    const appANames = mockTools.getAll({ id: 'sess-a-runtime' }).map((t) => t.name).sort()
    assert.deepEqual(
      appANames,
      ['app_center_call', DELEGATE_TO_DSH_TOOL_NAME, defaultUiToolName, 'suiji_ingest_source'].sort(),
    )

    // 7. Execute headless self-runtime tool -> routes through invokeCapability
    const ingestTool = mockTools.get('suiji_ingest_source', { id: 'sess-a-runtime' })
    assert.ok(ingestTool)
    const headlessRes = await ingestTool.execute(
      { source: 'https://example.com/paper' },
      { callId: 'c1', name: 'suiji_ingest_source', arguments: { source: 'https://example.com/paper' }, agent: { id: 'sess-a-runtime' }, signal: new AbortController().signal },
    )
    assert.deepEqual(headlessRes, {
      ok: true,
      appId: appA.appId,
      action: 'ingestSource',
      result: { ingested: 'https://example.com/paper', appId: appA.appId },
    })

    // 8. Execute ui-rpc self-runtime tool -> routes through invokeCapability -> bridge.invokeAppUiCapability
    const uiTool = mockTools.get(defaultUiToolName, { id: 'sess-a-runtime' })
    assert.ok(uiTool)
    const uiRes = await uiTool.execute(
      { noteId: 'note-42' },
      { callId: 'c2', name: defaultUiToolName, arguments: { noteId: 'note-42' }, agent: { session: { id: 'sess-a-runtime' } }, signal: new AbortController().signal },
    )
    assert.deepEqual(uiRes, {
      ok: true,
      appId: appA.appId,
      action: 'exitAndIngest',
      result: { uiHandled: true, noteId: 'note-42' },
    })
    assert.equal(uiRpcCalls.length, 1)
    assert.deepEqual(uiRpcCalls[0], { id: appA.appId, action: 'exitAndIngest', input: { noteId: 'note-42' } })

    // 9. Defense-in-depth: executing App A's tool object from App B or regular DSH chat throws!
    await assert.rejects(
      () =>
        ingestTool.execute(
          { source: 'hijack' },
          { callId: 'c3', name: 'suiji_ingest_source', arguments: {}, agent: { id: 'sess-b-runtime' }, signal: new AbortController().signal },
        ),
      /only available inside/,
    )
    await assert.rejects(
      () =>
        ingestTool.execute(
          { source: 'hijack' },
          { callId: 'c4', name: 'suiji_ingest_source', arguments: {}, agent: { id: 'regular-dsh-chat-1' }, signal: new AbortController().signal },
        ),
      /only available inside/,
    )

    // 10. syncApp notifies tool registry changes cleanly
    await manager.syncApp(appA.appId, false)
    assert.ok(notifyChangeCount >= 1)
  } finally {
    await manager.dispose()
    dirs.cleanup()
  }
})

test('CapabilityBridge + SDK: model-catalog, select-model, steer/queue prompt modes, and GET /messages running-state hydration', async () => {
  const dirs = makeTempDirs()
  const { ctx, prompts } = makeMockCtx()
  const modelSwitches = []
  let mockSessionState = {
    running: true,
    model: { provider: 'deepseek', model: 'deepseek-chat', reasoningEffort: 'high' },
  }
  let stateShouldThrow = false

  ctx.sessionController.modelCatalog = async () => ({
    default: { provider: 'deepseek', model: 'deepseek-chat', reasoningEffort: 'high' },
    routableProviders: ['deepseek'],
    groups: [
      {
        id: 'deepseek',
        name: 'DeepSeek',
        models: [
          {
            id: 'deepseek-chat',
            name: 'DeepSeek Chat',
            reasoning: {
              defaultEffort: 'high',
              efforts: [
                { id: 'low', name: 'Low' },
                { id: 'high', name: 'High' },
              ],
            },
          },
        ],
      },
    ],
    failures: [],
  })
  ctx.sessionController.selectModel = async (req) => {
    modelSwitches.push(req)
    return { ok: true }
  }
  ctx.sessionController.state = async () => {
    if (stateShouldThrow) {
      throw new Error('simulated transient state lookup failure')
    }
    return mockSessionState
  }

  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const permissions = new PermissionManager(registry, { approvalTimeoutMs: 5_000 })
  const bridge = new CapabilityBridge(ctx, registry, permissions, { wsPollIntervalMs: 50 })

  try {
    const status = await bridge.start()
    const draft = registry.createDraftApp({ idea: 'Model & Steer Sync App', name: 'Sync Tester' })
    const otherApp = registry.createDraftApp({ idea: 'Other App', name: 'Other Tester' })

    // Unauthenticated /v1/agent/model-catalog is rejected with 401
    const unauthCat = await fetch(`${status.httpUrl}/v1/agent/model-catalog`)
    assert.equal(unauthCat.status, 401)

    const sdk = createDSHApp({
      httpUrl: status.httpUrl,
      wsUrl: status.wsUrl,
      appId: draft.appId,
      appToken: draft.appToken,
    })

    // 1. GET /v1/agent/model-catalog via SDK returns exact ModelCatalogPayload
    const catRes = await sdk.agent.getModelCatalog()
    assert.equal(catRes.ok, true)
    assert.deepEqual(catRes.catalog.default, {
      provider: 'deepseek',
      model: 'deepseek-chat',
      reasoningEffort: 'high',
    })
    assert.deepEqual(catRes.catalog.routableProviders, ['deepseek'])
    assert.equal(catRes.catalog.groups.length, 1)
    assert.equal(catRes.catalog.groups[0].models[0].id, 'deepseek-chat')
    assert.deepEqual(catRes.catalog.failures, [])

    // 2. Create session & switch model via SDK agent.selectModel
    const created = await sdk.agent.createSession({ preset: 'ptc', title: 'Sync Chat' })
    assert.equal(created.ok, true)
    const sessionId = created.sessionId

    const switchCountBefore = modelSwitches.length
    const selected = await sdk.agent.selectModel(sessionId, {
      provider: 'deepseek',
      model: 'deepseek-chat',
      reasoningEffort: 'low',
    })
    assert.equal(selected.ok, true)
    assert.deepEqual(selected.model, {
      provider: 'deepseek',
      model: 'deepseek-chat',
      reasoningEffort: 'low',
    })
    assert.equal(modelSwitches.length, switchCountBefore + 1)
    assert.deepEqual(modelSwitches.at(-1), {
      sessionId,
      provider: 'deepseek',
      model: 'deepseek-chat',
      reasoningEffort: 'low',
    })

    // Cross-app select-model is rejected with 403
    const otherSdk = createDSHApp({
      httpUrl: status.httpUrl,
      wsUrl: status.wsUrl,
      appId: otherApp.appId,
      appToken: otherApp.appToken,
    })
    await assert.rejects(
      () => otherSdk.agent.selectModel(sessionId, { provider: 'deepseek', model: 'deepseek-chat' }),
      (err) => err.status === 403,
    )

    // 3. Steer & Queue prompt modes via SDK return { ok, sessionId, requestId, mode, result }
    const steerRes = await sdk.agent.steer(sessionId, 'Switch angle right now', {
      attachments: [{ type: 'file', path: 'notes/plan.md' }],
    })
    assert.equal(steerRes.ok, true)
    assert.equal(steerRes.sessionId, sessionId)
    assert.ok(typeof steerRes.requestId === 'string' && steerRes.requestId.length > 0)
    assert.equal(steerRes.mode, 'steer')
    assert.ok('result' in steerRes)
    assert.equal(prompts.at(-1)?.req.mode, 'steer')
    assert.equal(prompts.at(-1)?.req.content.length, 2)

    const queueRes = await sdk.agent.queue(sessionId, 'Run next after current turn', {
      attachments: [{ type: 'file', path: 'notes/next.md' }],
    })
    assert.equal(queueRes.ok, true)
    assert.equal(queueRes.sessionId, sessionId)
    assert.ok(typeof queueRes.requestId === 'string' && queueRes.requestId.length > 0)
    assert.equal(queueRes.mode, 'queue')
    assert.ok('result' in queueRes)
    assert.equal(prompts.at(-1)?.req.mode, 'queue')
    assert.equal(prompts.at(-1)?.req.content.length, 2)

    // 4. GET /v1/agent/sessions/:id/messages hydrates running + state across states & error fallback
    const msgRunning = await sdk.agent.getMessages(sessionId)
    assert.equal(msgRunning.ok, true)
    assert.equal(msgRunning.running, true)
    assert.deepEqual(msgRunning.state, mockSessionState)

    mockSessionState = { busy: true }
    const msgBusy = await sdk.agent.getMessages(sessionId)
    assert.equal(msgBusy.running, true)
    assert.deepEqual(msgBusy.state, { busy: true })

    mockSessionState = { active: true }
    const msgActive = await sdk.agent.getMessages(sessionId)
    assert.equal(msgActive.running, true)
    assert.deepEqual(msgActive.state, { active: true })

    mockSessionState = { running: false }
    const msgIdle = await sdk.agent.getMessages(sessionId)
    assert.equal(msgIdle.running, false)
    assert.deepEqual(msgIdle.state, { running: false })

    stateShouldThrow = true
    const msgFallback = await sdk.agent.getMessages(sessionId)
    assert.equal(msgFallback.ok, true)
    assert.equal(msgFallback.running, false)
    assert.equal(msgFallback.state, null)

    // 5. GET /v1/agent/sessions enriches each returned session with live `running: boolean` (default false on error)
    const created2 = await sdk.agent.createSession({ preset: 'ptc', title: 'Background Busy Chat' })
    const created3 = await sdk.agent.createSession({ preset: 'ptc', title: 'Errored State Chat' })
    assert.equal(created2.ok, true)
    assert.equal(created3.ok, true)
    const sessionId2 = created2.sessionId
    const sessionId3 = created3.sessionId

    ctx.sessionController.state = async ({ sessionId: sid }) => {
      if (sid === sessionId) return { running: true }
      if (sid === sessionId2) return { busy: true }
      if (sid === sessionId3) throw new Error('state unavailable')
      return { running: false }
    }

    const listedSessions = await sdk.agent.listSessions()
    assert.equal(listedSessions.ok, true)
    const byId = new Map(listedSessions.sessions.map((s) => [s.id, s]))
    assert.equal(byId.get(sessionId)?.running, true)
    assert.equal(byId.get(sessionId2)?.running, true)
    assert.equal(byId.get(sessionId3)?.running, false)
  } finally {
    await bridge.stop()
    dirs.cleanup()
  }
})

test('Universal Two-Tier Global Hotkeys, 6 Input Collectors, Spotlight Runner Runtime, AI Planner & Permissions', async () => {
  const dirs = makeTempDirs()
  const { ctx, prompts } = makeMockCtx()
  const createdSessions = []
  const openedSessions = []
  const llmRequests = []
  let mockLlmMode = 'stream-answer'
  let mockHelperScreenPerm = false
  let mockHelperScreenCancelled = false
  let mockHelperSelectionPerm = true
  let mockClipboardText = 'Initial clipboard text'
  const helperCalls = []

  // Override sessionController.create to capture visible delegated sessions
  ctx.sessionController.create = async (req) => {
    const id = `delegated-sess-${createdSessions.length + 1}`
    createdSessions.push({ id, req })
    return { sessionId: id, id }
  }
  ctx.speechController = {
    transcribe: async (req) => ({
      text: `transcribed(${req.audioBase64?.slice(0, 8) || ''})`,
    }),
  }
  ctx.llm = {
    stream: async function* (opts) {
      llmRequests.push(opts)
      if (mockLlmMode === 'plan-json') {
        const planPayload = JSON.stringify({
          label: '框选截屏问 AI',
          summary: '框选截屏并在浮窗中提问 AI，然后自动复制答案',
          action: 'workflow',
          inputs: ['screenshot-region', 'prompt'],
          steps: [
            {
              kind: 'ai-prompt',
              label: 'AI 解答',
              prompt: '{{input.text}}',
              includeImages: true,
              showResult: true,
              role: 'primary',
            },
            {
              kind: 'app-capability',
              appId: 'hallucinated-app',
              action: 'nope',
              input: {},
            },
            {
              kind: 'clipboard-write',
              label: '复制回答',
              text: '{{prev.text}}',
            },
          ],
        })
        yield { type: 'text-delta', text: planPayload }
        yield { type: 'finish', reason: { kind: 'stop' } }
        return
      }
      if (mockLlmMode === 'plan-error') {
        throw new Error('simulated planner LLM unavailable')
      }
      const isFollowup = Array.isArray(opts.messages) && opts.messages.length >= 3
      const chunks = isFollowup
        ? ['追问回答：', '继续深入解释。']
        : ['AI 结果：', '已分析截图与输入。']
      for (const chunk of chunks) {
        yield { type: 'text-delta', text: chunk }
      }
      yield { type: 'finish', reason: { kind: 'stop' } }
    },
  }
  ctx.sessionController.modelCatalog = async () => ({
    default: { provider: 'deepseek', model: 'deepseek-chat' },
    routableProviders: ['deepseek'],
    groups: [
      {
        id: 'deepseek',
        name: 'DeepSeek',
        models: [{ id: 'deepseek-chat', name: 'DeepSeek Chat' }],
      },
    ],
    failures: [],
  })

  // Spin up mock Helper HTTP server implementing all new endpoints
  const tinyPngDataUrl =
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='
  const mockHelperToken = 'mock-helper-tok-1234567890123456'
  let lastOpenedFloatingUrl = ''
  const mockHelperServer = createServer(async (req, res) => {
    const u = new URL(req.url ?? '/', 'http://127.0.0.1')
    const chunks = []
    for await (const ch of req) chunks.push(ch)
    const rawBody = Buffer.concat(chunks).toString('utf8')
    const body = rawBody ? JSON.parse(rawBody) : {}
    helperCalls.push({ method: req.method, path: u.pathname, body })

    const send = (status, data) => {
      res.writeHead(status, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify(data))
    }

    if (u.pathname === '/helper/health') {
      return send(200, {
        ok: true,
        pid: process.pid,
        micPermission: 'authorized',
        screenRecordingGranted: mockHelperScreenPerm,
        accessibilityTrusted: mockHelperSelectionPerm,
        hotkeys: [],
        floatingPanels: [],
      })
    }
    if (u.pathname === '/helper/permissions/open') {
      return send(200, { ok: true, permission: body.permission })
    }
    if (u.pathname === '/helper/capture/screen') {
      if (!mockHelperScreenPerm) {
        return send(403, {
          ok: false,
          code: 'PERMISSION_DENIED',
          permission: 'screen-recording',
          error: 'Screen Recording permission is required.',
        })
      }
      if (mockHelperScreenCancelled) {
        return send(200, { ok: true, cancelled: true })
      }
      return send(200, {
        ok: true,
        dataUrl: tinyPngDataUrl,
        mimeType: 'image/png',
        width: 100,
        height: 80,
      })
    }
    if (u.pathname === '/helper/clipboard/read') {
      return send(200, {
        ok: true,
        kind: 'text',
        text: mockClipboardText,
      })
    }
    if (u.pathname === '/helper/clipboard/write') {
      mockClipboardText = String(body.text ?? '')
      return send(200, { ok: true })
    }
    if (u.pathname === '/helper/capture/selection') {
      if (!mockHelperSelectionPerm) {
        return send(403, {
          ok: false,
          code: 'PERMISSION_DENIED',
          permission: 'accessibility',
          error: 'Accessibility permission is required.',
        })
      }
      return send(200, { ok: true, text: 'Selected snippet text', method: 'ax' })
    }
    if (u.pathname === '/helper/hotkeys/sync') {
      return send(200, { ok: true, registered: (body.bindings || []).map((b) => b.id), conflicts: [] })
    }
    if (u.pathname === '/helper/floating/open') {
      lastOpenedFloatingUrl = String(body.url || '')
      return send(200, { ok: true, visible: true })
    }
    if (u.pathname === '/helper/floating/resize') {
      return send(200, { ok: true })
    }
    if (u.pathname === '/helper/floating/close') {
      return send(200, { ok: true, visible: false })
    }
    if (u.pathname === '/helper/mic/start') return send(200, { ok: true, recordingId: 'rec-1' })
    if (u.pathname === '/helper/mic/level') return send(200, { ok: true, recording: true, level: 0.42, durationMs: 600 })
    if (u.pathname === '/helper/mic/stop') {
      return send(200, { ok: true, wavBase64: Buffer.from('RIFFWAVEdata').toString('base64'), durationMs: 1200 })
    }
    if (u.pathname === '/helper/mic/cancel') return send(200, { ok: true })
    return send(404, { ok: false, error: 'not found' })
  })

  await new Promise((r) => mockHelperServer.listen(0, '127.0.0.1', r))
  const helperPort = mockHelperServer.address().port

  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const helperManager = new HelperManager({
    dataDir: dirs.dataDir,
    pluginRoot: PLUGIN_ROOT,
    mockControlBaseUrl: `http://127.0.0.1:${helperPort}`,
    mockToken: mockHelperToken,
  })
  const permissions = new PermissionManager(registry, { approvalTimeoutMs: 5_000 })
  const bridge = new CapabilityBridge(ctx, registry, permissions, {
    helperManager,
    wsPollIntervalMs: 50,
    onOpenSession: (payload) => openedSessions.push(payload),
  })
  const rpc = createTypertTestCaller({
    ctx,
    registry,
    permissions,
    bridge,
    helperManager,
  })
  const owner = { principal: { kind: 'owner' } }
  const sig = new AbortController().signal

  try {
    const status = await bridge.start()
    helperManager.setBridgeUrl(status.httpUrl)

    // 1. resolveWorkflowTemplate supports {{input.*}}, {{prev.*}}, and {{steps[i].*}}
    const templated = resolveWorkflowTemplate(
      {
        q: 'Ask: {{input.text}} | Sel: {{input.selection}} | CB: {{input.clipboard}} | Files: {{input.files}}',
        prevText: '{{prev.text}}',
        rawFiles: '{{input.files}}',
      },
      {
        input: {
          text: 'Explain this',
          selection: 'foo()',
          clipboard: 'bar',
          files: ['/tmp/a.txt', '/tmp/b.txt'],
          imageCount: 1,
          images: [],
        },
        prev: { appId: '__system__', action: 'ai-prompt', ok: true, result: { text: 'Answer 42' } },
        steps: [],
      },
    )
    assert.equal(
      templated.q,
      'Ask: Explain this | Sel: foo() | CB: bar | Files: /tmp/a.txt\n/tmp/b.txt',
    )
    assert.equal(templated.prevText, 'Answer 42')
    assert.deepEqual(templated.rawFiles, ['/tmp/a.txt', '/tmp/b.txt'])

    // 2. HelperManager status parses screenRecordingGranted + openHelperPermission Typert RPC
    const hStatus = await rpc('getHelperStatus', undefined, sig, owner)
    assert.equal(hStatus.ok, true)
    assert.equal(hStatus.value.screenRecordingGranted, false)
    assert.equal(hStatus.value.accessibilityTrusted, true)

    const openPermRes = await rpc('openHelperPermission', { permission: 'screen-recording' }, sig, owner)
    assert.equal(openPermRes.ok, true)
    assert.equal(openPermRes.value.permission, 'screen-recording')
    assert.ok(
      helperCalls.some(
        (c) => c.path === '/helper/permissions/open' && c.body.permission === 'screen-recording',
      ),
    )

    // 3. Upgraded AI Planner: system scope LLM planning (filters hallucinated app capability, preserves valid mixed steps)
    mockLlmMode = 'plan-json'
    const plannedAi = await rpc(
      'planHotkeyWorkflow',
      {
        scope: 'system',
        instruction: '框选截屏问 AI 并自动复制回答',
        inputsHint: ['screenshot-region'],
      },
      sig,
      owner,
    )
    assert.equal(plannedAi.ok, true)
    assert.equal(plannedAi.value.usedAi, true)
    assert.equal(plannedAi.value.label, '框选截屏问 AI')
    assert.equal(plannedAi.value.action, 'workflow')
    assert.deepEqual(plannedAi.value.inputs, ['screenshot-region', 'prompt'])
    assert.equal(plannedAi.value.steps.length, 2)
    assert.equal(plannedAi.value.steps[0].kind, 'ai-prompt')
    assert.equal(plannedAi.value.steps[1].kind, 'clipboard-write')

    // 4. Upgraded AI Planner: smart deterministic fallback (delegate-dsh + screenshot-screen + selection)
    mockLlmMode = 'plan-error'
    const plannedFallback = await rpc(
      'planHotkeyWorkflow',
      {
        scope: 'system',
        instruction: '截当前屏幕并交给 DSH 排查报错',
      },
      sig,
      owner,
    )
    assert.equal(plannedFallback.ok, true)
    assert.equal(plannedFallback.value.usedAi, false)
    assert.ok(plannedFallback.value.inputs.includes('screenshot-screen'))
    assert.equal(plannedFallback.value.steps[0].kind, 'delegate-dsh')

    // 5. Save system universal hotkey binding & verify normalization
    const savedSys = await rpc(
      'setHotkey',
      {
        binding: {
          id: 'sys:screen-ask',
          scope: 'system',
          appId: '__system__',
          shortcut: 'Alt+Shift+K',
          action: 'workflow',
          label: '框选截屏问 AI',
          enabled: true,
          inputs: ['screenshot-region', 'clipboard', 'prompt'],
          steps: plannedAi.value.steps,
        },
      },
      sig,
      owner,
    )
    assert.equal(savedSys.ok, true)
    assert.equal(savedSys.value.binding.scope, 'system')
    assert.equal(savedSys.value.binding.appId, '__system__')
    assert.deepEqual(savedSys.value.binding.inputs, ['screenshot-region', 'clipboard', 'prompt'])

    // 6. Test Run with missing Screen Recording permission -> opens Spotlight runner in permission_required state!
    mockLlmMode = 'stream-answer'
    mockHelperScreenPerm = false
    const testPermDenied = await rpc('testHotkey', { id: 'sys:screen-ask' }, sig, owner)
    assert.equal(testPermDenied.ok, true)
    assert.equal(testPermDenied.value.ok, false)
    assert.ok(testPermDenied.value.runId)
    const deniedRunId = testPermDenied.value.runId
    const runnerUrlObj = new URL(lastOpenedFloatingUrl)
    const runnerToken = runnerUrlObj.searchParams.get('token')
    assert.ok(runnerToken)

    // Invalid token rejected with 401
    const unauthRunner = await fetch(`${status.httpUrl}/v1/hotkey-runner/${deniedRunId}?token=bad`)
    assert.equal(unauthRunner.status, 401)

    // HTML shell served with valid token
    const htmlRes = await fetch(
      `${status.httpUrl}/v1/ui/hotkey-runner?runId=${encodeURIComponent(deniedRunId)}&token=${encodeURIComponent(runnerToken)}&theme=dark&lang=zh`,
    )
    assert.equal(htmlRes.status, 200)
    const htmlText = await htmlRes.text()
    assert.ok(htmlText.includes('__DSH_HOTKEY_RUNNER_CONFIG__'))
    assert.ok(htmlText.includes('--dsw-alias-bg-page'))

    // Runner state reports permission_required for screen-recording
    const stateRes1 = await fetch(`${status.httpUrl}/v1/hotkey-runner/${deniedRunId}`, {
      headers: { 'X-DSH-Runner-Token': runnerToken },
    })
    assert.equal(stateRes1.status, 200)
    const stateBody1 = await stateRes1.json()
    assert.equal(stateBody1.state.status, 'permission_required')
    assert.equal(stateBody1.state.missingPermission, 'screen-recording')

    // Grant permission & POST /retry -> collects screenshot + clipboard and enters awaiting_input!
    mockHelperScreenPerm = true
    const retryRes = await fetch(`${status.httpUrl}/v1/hotkey-runner/${deniedRunId}/retry`, {
      method: 'POST',
      headers: { 'X-DSH-Runner-Token': runnerToken, 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    })
    assert.equal(retryRes.status, 200)
    const retryBody = await retryRes.json()
    assert.equal(retryBody.state.status, 'awaiting_input')
    assert.equal(retryBody.state.collected.images.length, 1)
    assert.equal(retryBody.state.collected.clipboard.text, 'Initial clipboard text')

    // 7. Voice proxy endpoints inside Spotlight runner
    const vStart = await fetch(`${status.httpUrl}/v1/hotkey-runner/${deniedRunId}/voice/start`, {
      method: 'POST',
      headers: { 'X-DSH-Runner-Token': runnerToken },
    })
    assert.equal(vStart.status, 200)
    const vStop = await fetch(`${status.httpUrl}/v1/hotkey-runner/${deniedRunId}/voice/stop`, {
      method: 'POST',
      headers: { 'X-DSH-Runner-Token': runnerToken },
    })
    assert.equal(vStop.status, 200)
    const vStopBody = await vStop.json()
    assert.equal(vStopBody.ok, true)
    assert.ok(vStopBody.text.startsWith('transcribed('))

    // 8. Submit input -> streams direct LLM (zero hidden session!) + writes clipboard!
    const createdBeforeSubmit = createdSessions.length
    const submitRes = await fetch(`${status.httpUrl}/v1/hotkey-runner/${deniedRunId}/submit`, {
      method: 'POST',
      headers: { 'X-DSH-Runner-Token': runnerToken, 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: '这张图里有什么？' }),
    })
    assert.equal(submitRes.status, 200)

    // Poll briefly until completed
    let completedState = null
    for (let i = 0; i < 40; i += 1) {
      const r = await fetch(`${status.httpUrl}/v1/hotkey-runner/${deniedRunId}`, {
        headers: { 'X-DSH-Runner-Token': runnerToken },
      })
      const b = await r.json()
      if (b.state.status === 'completed') {
        completedState = b.state
        break
      }
      await new Promise((res) => setTimeout(res, 25))
    }
    assert.ok(completedState, 'runner should reach completed status')
    assert.equal(completedState.outputText, 'AI 结果：已分析截图与输入。')
    assert.equal(mockClipboardText, 'AI 结果：已分析截图与输入。')
    assert.equal(createdSessions.length, createdBeforeSubmit, 'ai-prompt must NOT create any DSH session')

    // 9. Multi-turn follow-up inside Spotlight runner (still zero hidden session!)
    const followRes = await fetch(`${status.httpUrl}/v1/hotkey-runner/${deniedRunId}/followup`, {
      method: 'POST',
      headers: { 'X-DSH-Runner-Token': runnerToken, 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: '能再详细说一下吗？' }),
    })
    assert.equal(followRes.status, 200)
    let followDone = null
    for (let i = 0; i < 40; i += 1) {
      const r = await fetch(`${status.httpUrl}/v1/hotkey-runner/${deniedRunId}`, {
        headers: { 'X-DSH-Runner-Token': runnerToken },
      })
      const b = await r.json()
      if (b.state.status === 'completed' && b.state.messages.length >= 4) {
        followDone = b.state
        break
      }
      await new Promise((res) => setTimeout(res, 25))
    }
    assert.ok(followDone, 'follow-up should complete cleanly')
    assert.equal(followDone.outputText, '追问回答：继续深入解释。')
    assert.equal(createdSessions.length, createdBeforeSubmit, 'follow-up must NOT create any DSH session')

    // 10. Escalate to visible DSH main session (POST /delegate) -> hidden: false, NOT in listHiddenSessionIds!
    const delRes = await fetch(`${status.httpUrl}/v1/hotkey-runner/${deniedRunId}/delegate`, {
      method: 'POST',
      headers: { 'X-DSH-Runner-Token': runnerToken, 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    })
    assert.equal(delRes.status, 200)
    const delBody = await delRes.json()
    assert.equal(delBody.ok, true)
    assert.ok(delBody.sessionId)
    assert.equal(createdSessions.length, createdBeforeSubmit + 1)
    assert.equal(createdSessions.at(-1).req.metadata.hidden, false)
    assert.equal(openedSessions.at(-1)?.sessionId, delBody.sessionId)
    assert.ok(!registry.listHiddenSessionIds().includes(delBody.sessionId))
    assert.ok(prompts.length >= 1)

    // 11. Cancelled screenshot-region exits cleanly without opening floating runner
    const openCountBeforeCancel = helperCalls.filter((c) => c.path === '/helper/floating/open').length
    mockHelperScreenCancelled = true
    const cancelRes = await rpc('testHotkey', { id: 'sys:screen-ask' }, sig, owner)
    assert.equal(cancelRes.ok, true)
    assert.equal(cancelRes.value.skipped, true)
    assert.equal(
      helperCalls.filter((c) => c.path === '/helper/floating/open').length,
      openCountBeforeCancel,
    )
  } finally {
    await bridge.stop()
    mockHelperServer.closeAllConnections?.()
    await new Promise((r) => mockHelperServer.close(r))
    dirs.cleanup()
  }
})

test('Cordis 4.3.0 & DSH 0.4.0-rc.1: fiber.signal terminates watchEvents stream on unload and events() reads history without page()', async () => {
  const dirs = makeTempDirs()
  const rootCtx = new Context()
  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })

  try {
    let mountedRuntime
    const pluginFiber = rootCtx.plugin({
      name: 'test-cordis-43-app-center',
      apply(ctx) {
        mountedRuntime = mountAppCenterServices(ctx, { registry })
        ctx.effect(() => () => mountedRuntime.dispose(), 'test:dispose')
      },
    })
    await pluginFiber
    assert.ok(mountedRuntime)
    assert.equal(pluginFiber.signal.aborted, false)

    // 1. Open watchEvents stream WITHOUT passing a caller AbortSignal:
    // Cordis 4.3.0 fiber.signal MUST terminate the stream automatically when the fiber unloads!
    const received = []
    const stream = mountedRuntime.settings.watchEvents()
    const drainPromise = (async () => {
      for await (const ev of stream) {
        received.push(ev)
      }
    })()

    // Yield one tick so subscribe() attaches, then push an event
    await new Promise((r) => setTimeout(r, 10))
    mountedRuntime.events.push({ type: 'apps-changed', appId: 'demo', reason: 'test', timestamp: Date.now() })
    await new Promise((r) => setTimeout(r, 15))
    assert.equal(received.length, 1)
    assert.equal(received[0].type, 'apps-changed')

    // Disposing the fiber aborts fiber.signal and closes the watchEvents generator cleanly
    await pluginFiber.dispose()
    assert.equal(pluginFiber.signal.aborted, true)
    await Promise.race([
      drainPromise,
      new Promise((_, reject) => setTimeout(() => reject(new Error('watchEvents did not terminate on fiber.signal abort')), 1000)),
    ])

    // 2. DSH 0.4.0-rc.1 session/events contract: works with ONLY events() (page() removed)
    const { readSessionMessages } = await import('./bridge.ts')
    const controllerWithoutPage = {
      async events(req, signal) {
        assert.equal(req.address?.kind, 'session')
        assert.equal(req.address?.sessionId, 'sess-040')
        assert.ok(signal instanceof AbortSignal)
        return {
          cursor: 1,
          hasMore: false,
          records: [
            {
              type: 'event',
              event: {
                type: 'assistant/message',
                seq: 1,
                data: { message: { content: [{ type: 'text', text: 'DSH 0.4.0 events() ok' }] } },
              },
            },
          ],
        }
      },
    }
    const { messages, lastAssistantText } = await readSessionMessages(
      controllerWithoutPage,
      'sess-040',
      new AbortController().signal,
    )
    assert.equal(messages.length, 1)
    assert.equal(lastAssistantText, 'DSH 0.4.0 events() ok')
  } finally {
    await rootCtx.fiber.dispose()
    dirs.cleanup()
  }
})

test('Capture Bridge (/v1/capture/screen & clipboard), Live Multi-Session Timeline (/v1/dsh/live-sessions, prompt-session, WS push), Screenshot Quick Actions, and CUA policy persistence', async () => {
  const dirs = makeTempDirs('dsh-platform-infra-')
  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const permissions = new PermissionManager(registry)
  const samplePngBase64 =
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='
  const sampleDataUrl = `data:image/png;base64,${samplePngBase64}`

  let mockCaptureMode = 'ok'
  let mockClipboardPayload = {
    ok: true,
    kind: 'text',
    text: 'Clipboard snippet for snap-pilot',
  }

  // Mock Helper HTTP control server
  const mockHelperServer = createServer(async (req, res) => {
    const chunks = []
    for await (const ch of req) chunks.push(ch)
    const raw = Buffer.concat(chunks).toString('utf8')
    const body = raw ? JSON.parse(raw) : {}
    const send = (status, obj) => {
      const s = JSON.stringify(obj)
      res.writeHead(status, { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(s) })
      res.end(s)
    }
    if (req.url === '/helper/health') {
      return send(200, { ok: true, pid: process.pid, micPermission: 'authorized', screenRecordingGranted: true })
    }
    if (req.url === '/helper/capture/screen') {
      if (mockCaptureMode === 'cancelled') {
        return send(200, { ok: false, cancelled: true })
      }
      if (mockCaptureMode === 'denied') {
        return send(403, {
          ok: false,
          code: 'PERMISSION_DENIED',
          permission: 'screen-recording',
          error: 'Screen recording permission required',
        })
      }
      return send(200, {
        ok: true,
        dataUrl: sampleDataUrl,
        mimeType: 'image/png',
        width: 1440,
        height: 900,
        receivedMode: body.mode,
        receivedMaxDimension: body.maxDimension,
      })
    }
    if (req.url === '/helper/clipboard/read') {
      return send(200, mockClipboardPayload)
    }
    if (req.url === '/helper/hotkeys/sync') {
      return send(200, { ok: true, registered: [], conflicts: [] })
    }
    return send(404, { ok: false, error: 'not found' })
  })

  await new Promise((r) => mockHelperServer.listen(0, '127.0.0.1', r))
  const helperPort = mockHelperServer.address().port
  const helperManager = new HelperManager({
    dataDir: dirs.dataDir,
    pluginRoot: PLUGIN_ROOT,
    mockControlBaseUrl: `http://127.0.0.1:${helperPort}`,
    mockToken: 'helper-test-token',
  })

  const cordisCtx = new Context()
  let runtime = null

  try {
    // Create caller app (with cua: true) and target app (with screenshot quick action)
    const callerDraft = registry.createDraftApp({
      name: 'Caller Snap',
      idea: 'Test caller with CUA',
      mode: 'ordinary',
    })
    const callerAppId = callerDraft.appId
    registry.writeManifest(callerAppId, {
      ...callerDraft.manifest,
      capabilities: { ...callerDraft.manifest.capabilities, agent: true, workspace: true, cua: true },
    })
    const callerToken = registry.getOrCreateToken(callerAppId)

    const targetDraft = registry.createDraftApp({
      name: 'Target Notes',
      idea: 'Test screenshot target app',
      mode: 'ordinary',
    })
    const targetAppId = targetDraft.appId
    const handlerDir = join(targetDraft.appDir, 'handlers')
    mkdirSync(handlerDir, { recursive: true })
    writeFileSync(
      join(handlerDir, 'ingest-shot.mjs'),
      [
        'let raw = "";',
        'for await (const chunk of process.stdin) raw += chunk;',
        'const req = JSON.parse(raw);',
        'process.stdout.write(JSON.stringify({ ok: true, result: { ingested: true, input: req.input } }) + "\\n");',
      ].join('\n'),
      'utf8',
    )
    registry.writeManifest(targetAppId, {
      ...targetDraft.manifest,
      provides: {
        actions: [
          {
            name: 'ingestShot',
            title: '静默入库',
            description: 'Save screenshot into notes',
            mode: 'headless',
            handler: 'handlers/ingest-shot.mjs',
            readOnly: false,
            allowOtherApps: true,
            allowDsh: false,
            allowPlugins: true,
            uiContexts: ['screenshot'],
            screenshotMeta: {
              label: '一键入测试笔记',
              description: '把截图和文本保存到测试笔记',
              imageParam: 'source',
              textParam: 'content',
              category: 'knowledge',
            },
            inputSchema: {
              type: 'object',
              properties: {
                source: { type: 'string' },
                content: { type: 'string' },
              },
              additionalProperties: false,
            },
          },
        ],
      },
    })

    // Tag one hidden app-internal session so live-sessions filtering is exercised
    registry.tagSession('sess-hidden-1', callerAppId, 'runtime', 'ptc', {
      title: 'Hidden Internal Session',
      hidden: true,
    })

    const promptedCalls = []
    const selectedModels = []
    const mockSessionController = {
      async list() {
        return [
          {
            id: 'sess-visible-run',
            title: 'Build Live Island',
            cwd: '/tmp/work',
            running: true,
            updatedAt: '2026-12-27T10:00:00.000Z',
          },
          {
            id: 'sess-visible-idle',
            title: 'Refactor Bridge',
            cwd: '/tmp/work',
            running: false,
            updatedAt: '2026-12-27T09:00:00.000Z',
          },
          {
            id: 'sess-hidden-1',
            title: 'Hidden Internal Session',
            cwd: '/tmp/work',
            running: true,
            updatedAt: '2026-12-27T10:05:00.000Z',
          },
          {
            id: 'sess-subagent-1',
            title: 'Child Subagent',
            origin: 'subagent',
            parentSessionId: 'sess-visible-run',
            running: true,
            updatedAt: '2026-12-27T10:06:00.000Z',
          },
        ]
      },
      async state({ sessionId }) {
        if (sessionId === 'sess-visible-run') {
          return {
            running: true,
            pendingInput: ['approval'],
            title: 'Build Live Island',
            cwd: '/tmp/work',
            updatedAt: '2026-12-27T10:01:00.000Z',
          }
        }
        if (sessionId === 'sess-hidden-1') {
          return { running: true, pendingInput: [], title: 'Hidden Internal Session', updatedAt: '2026-12-27T10:05:00.000Z' }
        }
        return {
          running: false,
          pendingInput: [],
          title: 'Refactor Bridge',
          cwd: '/tmp/work',
          updatedAt: '2026-12-27T09:00:00.000Z',
        }
      },
      async projections({ sessionId }) {
        if (sessionId === 'sess-visible-run') {
          return {
            timeline: {
              activeTreeId: 'tree-1',
              error: null,
              trees: [
                {
                  id: 'tree-1',
                  title: 'Main Plan',
                  tasks: [
                    { id: 't1', parent: null, title: 'Step 1', status: 'done', updatedAt: 1000 },
                    { id: 't2', parent: null, title: 'Step 2', status: 'done', updatedAt: 2000 },
                    { id: 't3', parent: null, title: 'Step 3', status: 'active', updatedAt: 3000 },
                    { id: 't4', parent: null, title: 'Step 4', status: 'pending', updatedAt: 4000 },
                    { id: 't5', parent: null, title: 'Step 5', status: 'blocked', updatedAt: 5000 },
                  ],
                },
              ],
            },
          }
        }
        return {
          timeline: {
            activeTreeId: 'tree-2',
            error: null,
            trees: [
              {
                id: 'tree-2',
                title: 'Done Plan',
                tasks: [{ id: 'd1', parent: null, title: 'Completed refactor', status: 'done', updatedAt: 1500 }],
              },
            ],
          },
        }
      },
      async selectModel(req) {
        selectedModels.push(req)
        return { ok: true }
      },
      async prompt(req) {
        promptedCalls.push(req)
        return { accepted: true }
      },
    }
    cordisCtx.provide('sessionController', mockSessionController)

    runtime = mountAppCenterServices(cordisCtx, {
      registry,
      permissions,
      helperManager,
    })

    const status = await runtime.bridge.start()
    const sdk = createDSHApp({
      httpUrl: status.httpUrl,
      wsUrl: status.wsUrl,
      appId: callerAppId,
      appToken: callerToken,
    })

    // 1. POST /v1/capture/screen with save: true & filename sanitization
    const capSaved = await sdk.capture.screen({
      mode: 'region',
      maxDimension: 1280,
      save: true,
      filename: '../../weird name?.png',
    })
    assert.equal(capSaved.ok, true)
    assert.equal(capSaved.dataUrl, sampleDataUrl)
    assert.equal(capSaved.width, 1440)
    assert.equal(capSaved.height, 900)
    assert.ok(capSaved.savedPath && existsSync(capSaved.savedPath))
    assert.ok(capSaved.relativePath?.startsWith('data/captures/'))
    assert.ok(!capSaved.relativePath?.includes('..'))
    assert.equal(readFileSync(capSaved.savedPath).toString('base64'), samplePngBase64)

    // Cancelled & permission-denied capture
    mockCaptureMode = 'cancelled'
    const capCancelled = await sdk.capture.screen({ mode: 'region' })
    assert.equal(capCancelled.ok, false)
    assert.equal(capCancelled.cancelled, true)

    mockCaptureMode = 'denied'
    const capDenied = await sdk.capture.screen({ mode: 'screen' })
    assert.equal(capDenied.ok, false)
    assert.equal(capDenied.code, 'PERMISSION_DENIED')
    assert.equal(capDenied.permission, 'screen-recording')
    mockCaptureMode = 'ok'

    // 2. GET /v1/capture/clipboard
    const cbRes = await sdk.capture.clipboard()
    assert.equal(cbRes.ok, true)
    assert.equal(cbRes.kind, 'text')
    assert.equal(cbRes.text, 'Clipboard snippet for snap-pilot')

    // 3. GET /v1/dsh/live-sessions (default excludes hidden & subagents; includeHidden=true includes hidden)
    const liveVisible = await sdk.dsh.listLiveSessions()
    assert.equal(liveVisible.ok, true)
    assert.equal(liveVisible.sessions.length, 2)
    assert.equal(liveVisible.sessions[0].sessionId, 'sess-visible-run')
    assert.equal(liveVisible.sessions[0].running, true)
    assert.equal(liveVisible.sessions[0].needsAttention, true)
    assert.deepEqual(liveVisible.sessions[0].taskStats, {
      total: 5,
      done: 2,
      active: 1,
      pending: 1,
      blocked: 1,
    })
    assert.equal(liveVisible.summary.totalSessions, 2)
    assert.equal(liveVisible.summary.runningCount, 1)
    assert.equal(liveVisible.summary.attentionCount, 1)
    assert.equal(liveVisible.summary.totalTasks, 6)
    assert.equal(liveVisible.summary.doneTasks, 3)
    assert.equal(liveVisible.summary.activeTasks, 1)
    assert.equal(liveVisible.summary.progressRatio, 0.5)
    assert.equal(liveVisible.summary.latestUpdate?.sessionId, 'sess-visible-run')
    assert.equal(liveVisible.summary.latestUpdate?.kind, 'attention')

    const liveWithHidden = await sdk.dsh.listLiveSessions({ includeHidden: true })
    assert.equal(liveWithHidden.sessions.length, 3)
    assert.ok(liveWithHidden.sessions.some((s) => s.sessionId === 'sess-hidden-1' && s.hidden === true))

    // 4. POST /v1/dsh/prompt-session (validation + model switch + steer)
    await assert.rejects(
      () => sdk.dsh.promptSession('sess-visible-run', { text: '   ' }),
      (err) => err.code === 'INVALID_ARG',
    )
    const promptRes = await sdk.dsh.promptSession('sess-visible-run', {
      text: 'Prioritize tests first',
      mode: 'steer',
      model: { provider: 'deepseek', model: 'deepseek-v4-flash', reasoningEffort: 'high' },
    })
    assert.equal(promptRes.ok, true)
    assert.equal(promptRes.sessionId, 'sess-visible-run')
    assert.equal(promptRes.mode, 'steer')
    assert.equal(selectedModels.length, 1)
    assert.equal(selectedModels[0].model, 'deepseek-v4-flash')
    assert.equal(promptedCalls.length, 1)
    assert.equal(promptedCalls[0].mode, 'steer')
    assert.equal(promptedCalls[0].content[0].text, 'Prioritize tests first')

    // 5. Real-time WS push `dsh:timeline-update` on session/event (debounced ~250ms)
    const wsUpdates = []
    await new Promise((resolveDone, rejectDone) => {
      const timeout = setTimeout(() => rejectDone(new Error('Timed out waiting for dsh:timeline-update WS push')), 3000)
      const unsub = sdk.dsh.subscribeLiveSessions(
        (ev) => {
          wsUpdates.push(ev)
          if (ev.type === 'dsh:timeline-update' && ev.sessionId === 'sess-visible-run') {
            clearTimeout(timeout)
            unsub()
            resolveDone()
          }
        },
        {
          fallbackPoll: false,
          onOpen: () => {
            cordisCtx.emit('session/event', { id: 'sess-visible-run' }, { type: 'turn/start' })
            cordisCtx.emit('session/event', { id: 'sess-visible-run' }, { type: 'tool/call', name: 'todo' })
          },
        },
      )
    })
    assert.ok(wsUpdates.some((u) => u.sessionId === 'sess-visible-run' && u.type === 'dsh:timeline-update'))

    // 6. Extensible Screenshot Quick Actions (`ctx.appCenter.registerScreenshotAction` + APP `uiContexts`)
    const hostActionCalls = []
    const disposeHostAction = runtime.appCenter.registerScreenshotAction({
      id: 'lark-create-task',
      pluginId: 'dsh-lark',
      label: '创建飞书任务',
      description: '从截图自动提取待办并创建飞书任务',
      category: 'collaboration',
      handler: async (input) => {
        hostActionCalls.push(input)
        return { taskId: 'lark-99', receivedCaller: input.callerAppId }
      },
    })

    const targetActionId = `app:${targetAppId}:ingestShot`
    const actionsRes = await sdk.screenshotActions.list()
    assert.equal(actionsRes.ok, true)
    const hostAction = actionsRes.actions.find((a) => a.id === 'lark-create-task')
    const appAction = actionsRes.actions.find((a) => a.id === targetActionId)
    assert.ok(hostAction && hostAction.kind === 'host-plugin' && hostAction.sourceId === 'dsh-lark')
    assert.ok(appAction && appAction.kind === 'app-capability' && appAction.imageParam === 'source' && appAction.textParam === 'content')

    // Invoke host plugin screenshot action
    const invokedHost = await sdk.screenshotActions.invoke('lark-create-task', {
      imagePath: capSaved.savedPath,
      prompt: '整理成飞书任务',
    })
    assert.equal(invokedHost.ok, true)
    assert.equal(invokedHost.kind, 'host-plugin')
    assert.deepEqual(invokedHost.result, { taskId: 'lark-99', receivedCaller: callerAppId })
    assert.equal(hostActionCalls.length, 1)

    // Invoke APP capability screenshot action -> maps imagePath -> source, prompt+ocrText -> content
    const invokedApp = await sdk.screenshotActions.invoke(targetActionId, {
      imagePath: capSaved.savedPath,
      prompt: '架构评审截图',
      ocrText: 'OCR body text',
    })
    assert.equal(invokedApp.ok, true)
    assert.equal(invokedApp.kind, 'app-capability')
    assert.deepEqual(invokedApp.result, {
      ingested: true,
      input: {
        source: capSaved.savedPath,
        content: '架构评审截图\n\nOCR body text',
      },
    })

    // Disabling allowOtherApps on target app filters it out & blocks invoke with 403
    await runtime.capabilities.updatePolicy({
      appId: targetAppId,
      actions: { ingestShot: { allowOtherApps: false } },
    })
    const actionsAfterDisable = await sdk.screenshotActions.list()
    assert.equal(
      actionsAfterDisable.actions.some((a) => a.id === targetActionId),
      false,
    )
    await assert.rejects(
      () => sdk.screenshotActions.invoke(targetActionId, { imagePath: capSaved.savedPath }),
      (err) => err.status === 403 && err.code === 'CAPABILITY_FORBIDDEN',
    )

    // Disposing host screenshot action removes it cleanly
    disposeHostAction()
    const actionsAfterDispose = await sdk.screenshotActions.list()
    assert.equal(actionsAfterDispose.actions.some((a) => a.id === 'lark-create-task'), false)

    // 7. Verify flagship knowledge-studio & paper-reader screenshot quick action declarations
    const ksRaw = JSON.parse(readFileSync(join(PLUGIN_ROOT, 'packages/apps/dsh-app-knowledge-studio/app/app.json'), 'utf8'))
    const ksSave = ksRaw.provides.actions.find((a) => a.name === 'saveNote')
    assert.deepEqual(ksSave.uiContexts, ['screenshot'])
    assert.equal(ksSave.screenshotMeta.label, '一键入随记')
    assert.equal(ksSave.screenshotMeta.imageParam, 'source')
    assert.equal(ksSave.screenshotMeta.textParam, 'content')

    const prRaw = JSON.parse(readFileSync(join(PLUGIN_ROOT, 'packages/apps/dsh-app-paper-reader/app/app.json'), 'utf8'))
    const prAdd = prRaw.provides.actions.find((a) => a.name === 'addPaper')
    assert.deepEqual(prAdd.uiContexts, ['screenshot'])
    assert.equal(prAdd.screenshotMeta.label, '识别论文入书架')
    assert.equal(prAdd.screenshotMeta.imageParam, 'source')
    assert.equal(prAdd.screenshotMeta.textParam, 'title')

    // 8. CUA Policy persistence via appCenterApps.updateCapabilities
    const beforeDetail = await runtime.apps.getApp({ appId: callerAppId })
    assert.equal(beforeDetail.app.cuaPolicy, 'ask')

    const updatedAlways = await runtime.apps.updateCapabilities({
      appId: callerAppId,
      capabilities: beforeDetail.app.capabilities,
      cuaPolicy: 'allow_always',
    })
    assert.equal(updatedAlways.app.cuaPolicy, 'allow_always')
    assert.equal(registry.readManifest(callerAppId)?.permissions?.cuaPolicy, 'allow_always')

    const updatedDeny = await runtime.apps.updateCapabilities({
      appId: callerAppId,
      capabilities: beforeDetail.app.capabilities,
      cuaPolicy: 'deny',
    })
    assert.equal(updatedDeny.app.cuaPolicy, 'deny')
    assert.equal(registry.readManifest(callerAppId)?.permissions?.cuaPolicy, 'deny')
  } finally {
    if (runtime) await runtime.dispose()
    await cordisCtx.fiber.dispose()
    mockHelperServer.closeAllConnections?.()
    await new Promise((r) => mockHelperServer.close(r))
    dirs.cleanup()
  }
})

test('Live-sessions human title resolution (never raw session-xxxx), recentWorkspaces, and displayMode: floating lifecycle', async () => {
  const dirs = makeTempDirs('dsh-floating-titles-')
  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const permissions = new PermissionManager(registry)
  const helperFloatingOpens = []

  const mockHelperServer = createServer(async (req, res) => {
    const chunks = []
    for await (const ch of req) chunks.push(ch)
    const raw = Buffer.concat(chunks).toString('utf8')
    const body = raw ? JSON.parse(raw) : {}
    const send = (status, obj) => {
      const s = JSON.stringify(obj)
      res.writeHead(status, { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(s) })
      res.end(s)
    }
    if (req.url === '/helper/health') {
      return send(200, { ok: true, pid: process.pid })
    }
    if (req.url === '/helper/floating/open') {
      helperFloatingOpens.push(body)
      return send(200, { ok: true, visible: true })
    }
    if (req.url === '/helper/hotkeys/sync') {
      return send(200, { ok: true, registered: [], conflicts: [] })
    }
    return send(404, { ok: false, error: 'not found' })
  })

  await new Promise((r) => mockHelperServer.listen(0, '127.0.0.1', r))
  const helperPort = mockHelperServer.address().port
  const helperManager = new HelperManager({
    dataDir: dirs.dataDir,
    pluginRoot: PLUGIN_ROOT,
    mockControlBaseUrl: `http://127.0.0.1:${helperPort}`,
    mockToken: 'helper-float-tok',
  })

  const cordisCtx = new Context()
  let runtime = null
  let readCallCount = 0

  try {
    // 1. Floating-only app (`displayMode: 'floating'`, `hasMainView: false`)
    const floatDraft = registry.createDraftApp({
      name: 'Float Tool',
      idea: 'Floating utility without main view',
      mode: 'ordinary',
    })
    const floatAppId = floatDraft.appId
    registry.writeManifest(floatAppId, {
      ...floatDraft.manifest,
      displayMode: 'floating',
      hasMainView: false,
      runtime: {
        type: 'native-shell',
        floating: {
          enabled: true,
          entry: 'ui/floating.html',
          width: 260,
          height: 42,
          shortcut: 'Alt+Shift+I',
          title: 'Float Tool',
        },
        hotkeys: [
          { id: 'float-toggle', shortcut: 'Alt+Shift+I', action: 'toggle-floating', label: 'Toggle Float' },
        ],
      },
    })
    const floatToken = registry.getOrCreateToken(floatAppId)

    const mockSessionController = {
      async list() {
        return [
          {
            id: 'session-stat-1111',
            title: 'session-stat-1111',
            running: true,
            updatedAt: '2026-12-27T12:05:00.000Z',
          },
          {
            id: 'session-proj-2222',
            cwd: '/Users/dev/project-alpha',
            running: true,
            updatedAt: '2026-12-27T12:04:00.000Z',
          },
          {
            id: 'session-prompt-3333',
            cwd: '/Users/dev/project-beta',
            running: false,
            updatedAt: '2026-12-27T12:03:00.000Z',
          },
          {
            id: 'session-fallback-4444',
            title: 'session-fallback-4444',
            cwd: '/Users/dev/project-alpha',
            running: false,
            updatedAt: '2026-12-27T12:02:00.000Z',
          },
          {
            id: 'session-bare-5555',
            running: false,
            updatedAt: '2026-12-27T12:01:00.000Z',
          },
        ]
      },
      async state({ sessionId }) {
        return {
          running: sessionId === 'session-stat-1111' || sessionId === 'session-proj-2222',
          pendingInput: [],
        }
      },
      async projections({ sessionId }) {
        if (sessionId === 'session-proj-2222') {
          return {
            timeline: {
              activeTreeId: 't1',
              error: null,
              trees: [
                {
                  id: 't1',
                  title: '优化截图标注引擎',
                  tasks: [{ id: 'a1', parent: null, title: '重构 Canvas', status: 'active' }],
                },
              ],
            },
          }
        }
        return {}
      },
      async read({ sessionId }) {
        if (sessionId === 'session-prompt-3333') {
          readCallCount += 1
          return {
            records: [
              {
                type: 'event',
                event: {
                  type: 'user/message',
                  seq: 1,
                  data: {
                    message: {
                      content: '<system-reminder>ctx</system-reminder>帮我排查 macOS 悬浮窗双边框问题',
                    },
                  },
                },
              },
            ],
          }
        }
        return { records: [] }
      },
    }
    const mockPersistence = {
      async stat(sessionId) {
        if (sessionId === 'session-stat-1111') {
          return {
            header: {
              title: '实现实时多会话总控台',
              cwd: '/Users/dev/dsh-app-center',
            },
          }
        }
        return null
      },
    }
    cordisCtx.provide('sessionController', mockSessionController)
    cordisCtx.provide('sessionPersistence', mockPersistence)

    runtime = mountAppCenterServices(cordisCtx, {
      registry,
      permissions,
      helperManager,
    })

    const status = await runtime.bridge.start()
    const sdk = createDSHApp({
      httpUrl: status.httpUrl,
      wsUrl: status.wsUrl,
      appId: floatAppId,
      appToken: floatToken,
    })

    // Verify all 5 title resolution tiers + zero raw `session-xxxx` leaks + deduplicated recentWorkspaces
    const live1 = await sdk.dsh.listLiveSessions()
    assert.equal(live1.ok, true)
    const byId = new Map(live1.sessions.map((s) => [s.sessionId, s]))
    assert.equal(byId.get('session-stat-1111')?.title, '实现实时多会话总控台')
    assert.equal(byId.get('session-stat-1111')?.cwd, '/Users/dev/dsh-app-center')
    assert.equal(byId.get('session-proj-2222')?.title, '优化截图标注引擎')
    assert.equal(byId.get('session-prompt-3333')?.title, '帮我排查 macOS 悬浮窗双边框问题')
    assert.equal(byId.get('session-fallback-4444')?.title, 'project-alpha 会话')
    assert.equal(byId.get('session-bare-5555')?.title, 'DSH 会话')
    for (const s of live1.sessions) {
      assert.ok(!/^session-/.test(s.title), `raw session ID leaked as title: ${s.title}`)
    }
    assert.deepEqual(live1.recentWorkspaces, [
      { path: '/Users/dev/dsh-app-center', name: 'dsh-app-center' },
      { path: '/Users/dev/project-alpha', name: 'project-alpha' },
      { path: '/Users/dev/project-beta', name: 'project-beta' },
    ])
    assert.equal(readCallCount, 1)

    // Second poll must hit sessionPromptTitleCache (O(1), no second controller.read call!)
    await sdk.dsh.listLiveSessions()
    assert.equal(readCallCount, 1)

    // Verify launchApp on displayMode: 'floating' opens Helper floating panel directly without packaging a .app bundle
    const launchRes = await runtime.apps.launchApp({ appId: floatAppId })
    assert.equal(launchRes.launched, true)
    assert.equal(launchRes.mode, 'floating')
    assert.equal(helperFloatingOpens.length, 1)
    assert.equal(helperFloatingOpens[0].appId, floatAppId)
    assert.equal(existsSync(launchRes.bundlePath), false, 'floating-only app must NOT package a .app bundle')
  } finally {
    if (runtime) await runtime.dispose()
    await cordisCtx.fiber.dispose()
    mockHelperServer.closeAllConnections?.()
    await new Promise((r) => mockHelperServer.close(r))
    dirs.cleanup()
  }
})

test('live-sessions filters build sessions + strict needsAttention, and declarative preCapture hotkeys capture before opening floating', async () => {
  const dirs = makeTempDirs()
  const cordisCtx = new Context()
  const helperToken = 'helper-precapture-test-token-012345'
  const captureCalls = []
  const floatingOpenCalls = []
  let nextCaptureCancelled = false
  let nextCaptureSize = { width: 1920, height: 1080 }
  const tinyPngB64 =
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO7Z0ioAAAAASUVORK5CYII='

  const mockHelperServer = createServer(async (req, res) => {
    const u = new URL(req.url || '/', 'http://127.0.0.1')
    const chunks = []
    for await (const c of req) chunks.push(c)
    const body = chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {}
    if (u.pathname === '/helper/capture/screen') {
      captureCalls.push(body)
      res.writeHead(200, { 'Content-Type': 'application/json' })
      if (nextCaptureCancelled) {
        res.end(JSON.stringify({ ok: true, cancelled: true }))
      } else {
        res.end(
          JSON.stringify({
            ok: true,
            dataUrl: `data:image/png;base64,${tinyPngB64}`,
            mimeType: 'image/png',
            width: nextCaptureSize.width,
            height: nextCaptureSize.height,
          }),
        )
      }
      return
    }
    if (u.pathname === '/helper/floating/open') {
      floatingOpenCalls.push(body)
      res.writeHead(200, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ ok: true, visible: true }))
      return
    }
    if (u.pathname === '/helper/hotkeys/sync') {
      res.writeHead(200, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ ok: true, registered: [], conflicts: [] }))
      return
    }
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ ok: true }))
  })
  await new Promise((r) => mockHelperServer.listen(0, '127.0.0.1', r))
  const helperPort = mockHelperServer.address().port

  let runtime = null
  try {
    const registry = new AppRegistry({
      dataDir: dirs.dataDir,
      applicationsDir: dirs.applicationsDir,
      pluginRoot: PLUGIN_ROOT,
    })
    const permissions = new PermissionManager(registry)
    const helperManager = new HelperManager({
      dataDir: dirs.dataDir,
      pluginRoot: PLUGIN_ROOT,
      mockControlBaseUrl: `http://127.0.0.1:${helperPort}`,
      mockToken: helperToken,
    })

    // Create a generic standalone floating app declaring preCapture hotkeys (zero hardcoded app IDs)
    const draft = registry.createDraftApp({
      name: 'Generic Capture Overlay',
      idea: 'Declarative preCapture floating tool',
    })
    const capAppId = draft.appId
    const capToken = draft.appToken
    const manifest = registry.readManifest(capAppId)
    registry.writeManifest(capAppId, {
      ...manifest,
      displayMode: 'floating',
      hasMainView: false,
      runtime: {
        ...manifest.runtime,
        floating: {
          entry: 'ui/floating.html',
          width: 720,
          height: 480,
          title: 'Capture Overlay',
        },
        hotkeys: [
          {
            id: 'capture-region',
            shortcut: 'Alt+Shift+Z',
            action: 'toggle-floating',
            label: '区域捕获',
            preCapture: 'region',
          },
          {
            id: 'capture-screen',
            shortcut: 'Alt+Shift+X',
            action: 'toggle-floating',
            label: '全屏捕获',
            preCapture: 'screen',
          },
        ],
      },
    })

    // Tag one session as an internal App Center `role: 'build'` session
    registry.tagSession(
      'session-build-internal',
      capAppId,
      'build',
      'app-center-ordinary',
      { title: '构建内部会话' },
    )

    // Sync manifest hotkeys and verify preCapture is preserved
    const synced = registry.registerDefaultHotkeysForApp(registry.readManifest(capAppId))
    const regionHk = synced.hotkeys.find((h) => h.id === `${capAppId}:capture-region`)
    const screenHk = synced.hotkeys.find((h) => h.id === `${capAppId}:capture-screen`)
    assert.equal(regionHk?.preCapture, 'region')
    assert.equal(screenHk?.preCapture, 'screen')

    const mockSessionController = {
      async list() {
        return [
          {
            id: 'session-build-internal',
            title: '构建内部会话',
            running: true,
            updatedAt: '2026-12-27T14:05:00.000Z',
          },
          {
            id: 'session-stopped-stale-blocked',
            title: '历史已完成会话',
            running: false,
            updatedAt: '2026-12-27T14:04:00.000Z',
          },
          {
            id: 'session-running-blocked',
            title: '运行中阻塞会话',
            running: true,
            updatedAt: '2026-12-27T14:03:00.000Z',
          },
          {
            id: 'session-idle-pending-approval',
            title: '等待审批会话',
            running: false,
            updatedAt: '2026-12-27T14:02:00.000Z',
          },
        ]
      },
      async state({ sessionId }) {
        if (sessionId === 'session-running-blocked' || sessionId === 'session-build-internal') {
          return { running: true, pendingInput: [] }
        }
        if (sessionId === 'session-idle-pending-approval') {
          return { running: false, pendingInput: ['approval'] }
        }
        return { running: false, pendingInput: [] }
      },
      async projections({ sessionId }) {
        if (sessionId === 'session-stopped-stale-blocked' || sessionId === 'session-running-blocked') {
          return {
            timeline: {
              activeTreeId: 't1',
              error: null,
              trees: [
                {
                  id: 't1',
                  title: 'Timeline',
                  tasks: [{ id: 'k1', parent: null, title: 'Blocked step', status: 'blocked' }],
                },
              ],
            },
          }
        }
        return {}
      },
    }
    cordisCtx.provide('sessionController', mockSessionController)

    runtime = mountAppCenterServices(cordisCtx, {
      registry,
      permissions,
      helperManager,
    })

    const status = await runtime.bridge.start()
    const sdk = createDSHApp({
      httpUrl: status.httpUrl,
      wsUrl: status.wsUrl,
      appId: capAppId,
      appToken: capToken,
    })

    // 1. Live sessions: build session excluded when includeHidden=false, included when includeHidden=true
    const live = await sdk.dsh.listLiveSessions()
    assert.equal(live.ok, true)
    assert.equal(live.sessions.some((s) => s.sessionId === 'session-build-internal'), false)
    const stoppedBlocked = live.sessions.find((s) => s.sessionId === 'session-stopped-stale-blocked')
    const runningBlocked = live.sessions.find((s) => s.sessionId === 'session-running-blocked')
    const pendingApproval = live.sessions.find((s) => s.sessionId === 'session-idle-pending-approval')
    assert.equal(stoppedBlocked?.needsAttention, false, 'stopped session with old blocked task must NOT need attention')
    assert.equal(runningBlocked?.needsAttention, true, 'running session with blocked task must need attention')
    assert.equal(pendingApproval?.needsAttention, true, 'session with pendingInput must need attention')
    assert.equal(live.summary.attentionCount, 2)

    const liveAll = await sdk.dsh.listLiveSessions({ includeHidden: true })
    assert.equal(liveAll.sessions.some((s) => s.sessionId === 'session-build-internal'), true)

    // 2. executeHotkeyBinding with preCapture: 'region' captures BEFORE opening floating & writes latest.{png,json}
    const execRes = await runtime.bridge.executeHotkeyBinding(regionHk)
    assert.equal(execRes.ok, true)
    assert.equal(execRes.skipped, undefined)
    assert.equal(captureCalls.length, 1)
    assert.equal(captureCalls[0].mode, 'region')
    assert.equal(captureCalls[0].maxDimension, 2560)
    assert.equal(floatingOpenCalls.length, 1)
    const opened = floatingOpenCalls[0]
    assert.equal(opened.appId, capAppId)
    assert.ok(opened.width >= 680 && opened.width <= 940, `width out of clamp: ${opened.width}`)
    assert.ok(opened.height >= 400 && opened.height <= 660, `height out of clamp: ${opened.height}`)
    const parsedUrl = new URL(opened.url)
    assert.equal(parsedUrl.searchParams.get('capture'), 'latest')
    assert.ok(parsedUrl.searchParams.get('ts'))
    assert.equal(parsedUrl.searchParams.get('embedded'), '1')
    assert.equal(parsedUrl.searchParams.get('floating'), '1')
    assert.equal((opened.url.match(/\?/g) || []).length, 1, 'floating URL must have exactly one query delimiter')

    const appDir = registry.getAppDir(capAppId)
    assert.equal(existsSync(join(appDir, 'data', 'captures', 'latest.png')), true)
    const latestMeta = JSON.parse(readFileSync(join(appDir, 'data', 'captures', 'latest.json'), 'utf8'))
    assert.equal(latestMeta.width, 1920)
    assert.equal(latestMeta.height, 1080)
    assert.equal(latestMeta.mode, 'region')
    assert.equal(latestMeta.relativePath, 'data/captures/latest.png')

    // 3. Cancelled preCapture returns { ok: true, skipped: true } and opens NOTHING
    nextCaptureCancelled = true
    const cancelRes = await runtime.bridge.executeHotkeyBinding(screenHk)
    assert.equal(cancelRes.ok, true)
    assert.equal(cancelRes.skipped, true)
    assert.equal(captureCalls.length, 2)
    assert.equal(captureCalls[1].mode, 'screen')
    assert.equal(floatingOpenCalls.length, 1, 'cancelled preCapture must NOT open floating window')

    // 4. Direct openAppFloating(appId) triggers primary hotkey preCapture cleanly without recursion
    nextCaptureCancelled = false
    nextCaptureSize = { width: 420, height: 260 }
    const directOpen = await runtime.bridge.openAppFloating(capAppId)
    assert.equal(directOpen.ok, true)
    assert.equal(directOpen.visible, true)
    assert.equal(captureCalls.length, 3)
    assert.equal(captureCalls[2].mode, 'region')
    assert.equal(floatingOpenCalls.length, 2)
    assert.equal(floatingOpenCalls[1].width, 680)
    assert.equal(floatingOpenCalls[1].height, 400)

    // 5. App self-call POST /v1/floating/open skips preCapture so internal resize/re-open never loops
    const selfOpen = await fetch(`${status.httpUrl}/v1/floating/open`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${capToken}`,
        'X-DSH-App-Id': capAppId,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ width: 700, height: 500 }),
    }).then((r) => r.json())
    assert.equal(selfOpen.ok, true)
    assert.equal(captureCalls.length, 3, 'self POST /v1/floating/open must NOT re-trigger preCapture')
    assert.equal(floatingOpenCalls.length, 3)
  } finally {
    if (runtime) await runtime.dispose()
    await cordisCtx.fiber.dispose()
    mockHelperServer.closeAllConnections?.()
    await new Promise((r) => mockHelperServer.close(r))
    dirs.cleanup()
  }
})

test('v0.11 Item 1: self-runtime PTC tool definitions preserve strict === identity between getAll and get, and invalidate on syncApp', async () => {
  const dirs = makeTempDirs()
  const includedSources = []
  const mockTools = {
    register: () => () => {},
    include: (src) => {
      includedSources.push(src)
      return () => {
        const idx = includedSources.indexOf(src)
        if (idx >= 0) includedSources.splice(idx, 1)
      }
    },
    notifyChange: () => {},
  }
  const cordisCtx = createCordisCtxWithMocks({ tools: mockTools })
  let runtime = null

  try {
    const registry = new AppRegistry({
      dataDir: dirs.dataDir,
      applicationsDir: dirs.applicationsDir,
      pluginRoot: PLUGIN_ROOT,
    })
    const draft = registry.createDraftApp({ idea: 'Self Runtime Cache Demo', name: 'Cache Demo' })
    const appDir = draft.appDir
    mkdirSync(join(appDir, 'handlers'), { recursive: true })
    writeFileSync(
      join(appDir, 'handlers', 'ping.mjs'),
      'process.stdout.write(JSON.stringify({ ok: true, result: { pong: true } }) + "\\n")\n',
      'utf8',
    )
    registry.writeManifest(draft.appId, {
      ...draft.manifest,
      provides: {
        actions: [
          {
            name: 'ping',
            description: 'Ping self-runtime tool',
            mode: 'headless',
            handler: 'handlers/ping.mjs',
            readOnly: true,
            exposeToSelfRuntime: true,
            runtimeToolName: 'cache_demo_ping',
            inputSchema: { type: 'object', properties: {} },
          },
        ],
      },
    })
    registry.tagSession('sess-self-rt-1', draft.appId, 'runtime', 'ptc')

    runtime = mountAppCenterServices(cordisCtx, { registry, skipCodesign: true })
    await runtime.capabilities.syncAll()

    // Find the self-runtime inclusion source (provides cache_demo_ping for sess-self-rt-1)
    const scope = { id: 'sess-self-rt-1' }
    const selfSrc = includedSources.find((s) =>
      s.getAll(scope).some((t) => t.name === 'cache_demo_ping'),
    )
    assert.ok(selfSrc, 'self-runtime tool source must be included')

    const allFirst = selfSrc.getAll(scope)
    const gotFirst = selfSrc.get('cache_demo_ping', scope)
    const gotSecond = selfSrc.get('cache_demo_ping', scope)
    const allSecond = selfSrc.getAll(scope)

    const toolFromAll = allFirst.find((t) => t.name === 'cache_demo_ping')
    assert.ok(toolFromAll)
    assert.strictEqual(gotFirst, toolFromAll, 'get() must return the exact === object as getAll()')
    assert.strictEqual(gotSecond, toolFromAll, 'subsequent get() must keep === identity')
    assert.strictEqual(allSecond[0], toolFromAll, 'subsequent getAll() must keep === identity')

    // After syncApp(), cache must invalidate and return a new object that again keeps === identity
    await runtime.capabilities.syncApp(draft.appId)
    const allAfterSync = selfSrc.getAll(scope)
    const gotAfterSync = selfSrc.get('cache_demo_ping', scope)
    assert.notStrictEqual(allAfterSync[0], toolFromAll, 'syncApp() must invalidate cached tool object')
    assert.strictEqual(gotAfterSync, allAfterSync[0], 'get() === getAll() must hold after invalidation')
  } finally {
    if (runtime) await runtime.dispose()
    await cordisCtx.fiber.dispose()
    dirs.cleanup()
  }
})

test('v0.11 Item 4: Declarative app settings persistence, RPCs, Bridge /v1/settings, and WS settings:changed broadcast', async () => {
  const dirs = makeTempDirs()
  const cordisCtx = new Context()
  let runtime = null

  try {
    const registry = new AppRegistry({
      dataDir: dirs.dataDir,
      applicationsDir: dirs.applicationsDir,
      pluginRoot: PLUGIN_ROOT,
    })
    const draft = registry.createDraftApp({ idea: 'Settings Demo', name: 'Settings Demo' })
    registry.writeManifest(draft.appId, {
      ...draft.manifest,
      packageName: 'dsh-app-settings-demo',
      settingsEntry: 'ui/settings.html',
      settings: [
        { key: 'autoTag', type: 'boolean', label: 'Auto Tag', group: 'AI', default: true },
        {
          key: 'language',
          type: 'select',
          label: 'Language',
          group: 'General',
          default: 'zh',
          options: [
            { value: 'zh', label: '中文' },
            { value: 'en', label: 'English' },
          ],
        },
        { key: 'concurrency', type: 'number', label: 'Concurrency', min: 1, max: 6, step: 1, default: 2 },
        { key: 'vaultPath', type: 'path', label: 'Vault Path', pathKind: 'directory', default: '~/Notes' },
      ],
    })

    runtime = mountAppCenterServices(cordisCtx, { registry, skipCodesign: true })
    const status = await runtime.bridge.start()

    // 1. Summary exposes packageName, settingsSchema, settingsEntry
    const detail = await runtime.apps.getApp({ appId: draft.appId })
    assert.equal(detail.app.packageName, 'dsh-app-settings-demo')
    assert.equal(detail.app.settingsEntry, 'ui/settings.html')
    assert.equal(detail.app.settingsSchema?.length, 4)

    // 2. Typert getAppSettings returns defaults before settings.json is written
    const initial = await runtime.apps.getAppSettings({ appId: draft.appId })
    assert.equal(initial.appId, draft.appId)
    assert.equal(initial.settingsEntry, 'ui/settings.html')
    assert.equal(initial.values.autoTag, true)
    assert.equal(initial.values.language, 'zh')
    assert.equal(initial.values.concurrency, 2)
    assert.equal(initial.values.vaultPath, '~/Notes')

    // 3. Connect SDK client & subscribe to settings.onChange over real Bridge WS
    const sdk = createDSHApp({
      httpUrl: status.httpUrl,
      wsUrl: status.wsUrl,
      appId: draft.appId,
      appToken: draft.appToken,
    })

    const receivedUpdates = []
    const gotWsPush = new Promise((resolveDone, rejectDone) => {
      const timer = setTimeout(() => rejectDone(new Error('timed out waiting for settings:changed')), 4000)
      const unsub = sdk.settings.onChange((values, meta) => {
        receivedUpdates.push({ values, meta })
        if (values.concurrency === 6) {
          clearTimeout(timer)
          unsub()
          resolveDone()
        }
      })
    })
    // Brief settle so WS connects before RPC update
    await new Promise((r) => setTimeout(r, 120))

    // 4. updateAppSettings clamps number to max (99 -> 6), persists to data/settings.json, and pushes WS event
    const updated = await runtime.apps.updateAppSettings({
      appId: draft.appId,
      values: { concurrency: 99, autoTag: false },
    })
    assert.equal(updated.values.concurrency, 6)
    assert.equal(updated.values.autoTag, false)
    assert.equal(updated.values.language, 'zh')
    assert.equal(existsSync(join(draft.appDir, 'data', 'settings.json')), true)

    await gotWsPush
    assert.equal(receivedUpdates.length >= 1, true)
    assert.deepEqual(receivedUpdates[0].meta.changedKeys.sort(), ['autoTag', 'concurrency'])

    // 5. SDK settings.get & settings.set round-trip over Bridge /v1/settings
    const sdkRead = await sdk.settings.get()
    assert.equal(sdkRead.concurrency, 6)
    assert.equal(await sdk.settings.get('autoTag'), false)

    const sdkSet = await sdk.settings.set({ language: 'en', vaultPath: '/tmp/my-vault' })
    assert.equal(sdkSet.language, 'en')
    assert.equal(sdkSet.vaultPath, '/tmp/my-vault')

    const persisted = JSON.parse(readFileSync(join(draft.appDir, 'data', 'settings.json'), 'utf8'))
    assert.equal(persisted.language, 'en')
    assert.equal(persisted.vaultPath, '/tmp/my-vault')
  } finally {
    if (runtime) await runtime.dispose()
    await cordisCtx.fiber.dispose()
    dirs.cleanup()
  }
})

test('v0.11 Smooth Upgrade & Independent Plugin Sync: clean fast-forward, customized pendingUpgrade, AI 3-way merge, backup/reset, dismiss, and pluginManager lifecycle', async () => {
  const dirs = makeTempDirs()
  const upstreamRoot = mkdtempSync(join(tmpdir(), 'dsh-upstream-pkgs-'))
  const installedBundles = []
  const removedBundles = []
  const createdSessions = []
  const sentPrompts = []

  const mockPluginManager = {
    listBundles: async () =>
      installedBundles.map((spec) => {
        const dir = spec.replace(/^link:/, '')
        try {
          const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'))
          return { name: pkg.name, spec }
        } catch {
          return { name: spec, spec }
        }
      }),
    installBundle: async (spec) => {
      installedBundles.push(spec)
    },
    removeBundle: async (pkgName) => {
      removedBundles.push(pkgName)
    },
  }
  const mockSessionController = {
    create: async (req) => {
      const id = `sess-upgrade-${createdSessions.length + 1}`
      createdSessions.push({ id, ...req })
      return { sessionId: id }
    },
    prompt: async (req) => {
      sentPrompts.push(req)
      return { ok: true }
    },
    list: async () => [],
    cancel: async () => {},
    state: async () => ({ running: false }),
  }

  const cordisCtx = createCordisCtxWithMocks({
    pluginManager: mockPluginManager,
    sessionController: mockSessionController,
  })
  let runtime = null

  const writeUpstreamRelease = (dirName, version, mainJsBody) => {
    const dir = join(upstreamRoot, dirName)
    mkdirSync(join(dir, 'src'), { recursive: true })
    mkdirSync(join(dir, 'ui', 'dist'), { recursive: true })
    writeFileSync(
      join(dir, 'app.json'),
      JSON.stringify(
        {
          schemaVersion: 2,
          id: 'sync-demo',
          name: 'Sync Demo',
          description: `Sync Demo v${version}`,
          version,
          packageName: 'dsh-app-sync-demo',
          icon: 'icon.svg',
          displayMode: 'sidebar',
          hasMainView: true,
          runtime: { type: 'native-shell', entry: 'ui/index.html' },
        },
        null,
        2,
      ),
      'utf8',
    )
    writeFileSync(join(dir, 'icon.svg'), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"></svg>', 'utf8')
    writeFileSync(join(dir, 'ui', 'index.html'), '<!doctype html><html><body>hi</body></html>', 'utf8')
    writeFileSync(join(dir, 'ui', 'dist', 'main.js'), mainJsBody, 'utf8')
    writeFileSync(join(dir, 'src', 'main.ts'), mainJsBody, 'utf8')
    return dir
  }

  try {
    const registry = new AppRegistry({
      dataDir: dirs.dataDir,
      applicationsDir: dirs.applicationsDir,
      pluginRoot: PLUGIN_ROOT,
    })
    runtime = mountAppCenterServices(cordisCtx, { registry, skipCodesign: true })

    const v1Dir = writeUpstreamRelease('v1', '1.0.0', 'export const VER = "1.0.0"\n')
    const v2Dir = writeUpstreamRelease('v2', '1.1.0', 'export const VER = "1.1.0"\nexport const NEW_FEAT = true\n')
    const v3Dir = writeUpstreamRelease('v3', '1.2.0', 'export const VER = "1.2.0"\nexport const NEW_FEAT = true\nexport const V3 = 3\n')

    // 1. defineAppPluginHost registers v1.0.0 via ctx.appCenter.registerAppPlugin
    const pluginV1 = defineAppPluginHost({
      packageName: 'dsh-app-sync-demo',
      appId: 'sync-demo',
      appDir: pathToFileURL(v1Dir),
      version: '1.0.0',
      name: 'Sync Demo',
    })
    assert.equal(pluginV1.name, 'dsh-app-sync-demo')
    assert.deepEqual(pluginV1.inject, ['appCenter'])

    const r1 = await runtime.appCenter.registerAppPlugin({
      packageName: 'dsh-app-sync-demo',
      appId: 'sync-demo',
      upstreamDir: v1Dir,
      version: '1.0.0',
      name: 'Sync Demo',
    })
    assert.equal(r1.status, 'installed')
    assert.equal(r1.version, '1.0.0')
    assert.ok(r1.baselineCommit)

    const appDir = registry.getAppDir('sync-demo')
    assert.equal(existsSync(join(appDir, '.git')), true)
    assert.equal(existsSync(join(appDir, UPSTREAM_META_FILENAME)), true)
    assert.equal(readFileSync(join(appDir, '.gitignore'), 'utf8').includes('data/'), true)

    // Add user runtime data under data/ (MUST survive all fast-forwards and resets)
    mkdirSync(join(appDir, 'data'), { recursive: true })
    writeFileSync(join(appDir, 'data', 'user-notes.json'), JSON.stringify({ keep: 'precious' }), 'utf8')
    assert.equal(detectWorkingCopyModifications(appDir, r1.baselineCommit).dirty, false)

    // 2. Unmodified working copy -> v1.1.0 silently fast-forwards while preserving data/
    const r2 = await runtime.appCenter.registerAppPlugin({
      packageName: 'dsh-app-sync-demo',
      appId: 'sync-demo',
      upstreamDir: v2Dir,
      version: '1.1.0',
    })
    assert.equal(r2.status, 'fast-forwarded')
    assert.equal(r2.fromVersion, '1.0.0')
    assert.equal(r2.toVersion, '1.1.0')
    assert.equal(readFileSync(join(appDir, 'src', 'main.ts'), 'utf8').includes('1.1.0'), true)
    assert.equal(JSON.parse(readFileSync(join(appDir, 'data', 'user-notes.json'), 'utf8')).keep, 'precious')
    assert.equal(registry.getPendingUpgrade('sync-demo'), null)

    // 3. User customizes src/main.ts -> v1.2.0 MUST NOT overwrite, records pendingUpgrade
    writeFileSync(
      join(appDir, 'src', 'main.ts'),
      'export const VER = "1.1.0"\nexport const USER_CUSTOM = "my-theme"\n',
      'utf8',
    )
    const r3 = await runtime.appCenter.registerAppPlugin({
      packageName: 'dsh-app-sync-demo',
      appId: 'sync-demo',
      upstreamDir: v3Dir,
      version: '1.2.0',
    })
    assert.equal(r3.status, 'pending-upgrade')
    assert.equal(r3.pendingUpgrade?.fromVersion, '1.1.0')
    assert.equal(r3.pendingUpgrade?.toVersion, '1.2.0')
    assert.equal(r3.pendingUpgrade?.changedFiles.includes('src/main.ts'), true)
    assert.equal(
      readFileSync(join(appDir, 'src', 'main.ts'), 'utf8').includes('USER_CUSTOM'),
      true,
      'customized file must NOT be overwritten',
    )

    const detailPending = await runtime.apps.getApp({ appId: 'sync-demo' })
    assert.equal(detailPending.app.pendingUpgrade?.toVersion, '1.2.0')
    assert.equal(detailPending.app.pendingUpgrade?.dismissed, undefined)

    // 4. dismissPendingUpgrade sets dismissed=true
    const dismissRes = await runtime.apps.dismissPendingUpgrade({ appId: 'sync-demo' })
    assert.equal(dismissRes.ok, true)
    assert.equal(registry.getPendingUpgrade('sync-demo')?.dismissed, true)

    // 5. startUpgradeApp creates a 3-way merge build session containing user diff + upstream diff
    const upgradeSession = await runtime.apps.startUpgradeApp({ appId: 'sync-demo' })
    assert.equal(upgradeSession.appId, 'sync-demo')
    assert.equal(upgradeSession.fromVersion, '1.1.0')
    assert.equal(upgradeSession.toVersion, '1.2.0')
    assert.ok(upgradeSession.sessionId)
    await new Promise((r) => setTimeout(r, 30))
    const promptText = sentPrompts.at(-1)?.content?.[0]?.text ?? ''
    assert.equal(promptText.includes('USER_CUSTOM'), true, '3-way prompt must include user diff')
    assert.equal(promptText.includes('V3 = 3'), true, '3-way prompt must include upstream diff')

    // 6. resetAppToUpstream creates backup/before-upgrade-* branch, resets to v1.2.0, preserves data/, clears pendingUpgrade
    const resetRes = await runtime.apps.resetAppToUpstream({ appId: 'sync-demo' })
    assert.equal(resetRes.version, '1.2.0')
    assert.ok(resetRes.backupBranch?.startsWith('backup/before-upgrade-'))
    assert.equal(resetRes.app.pendingUpgrade, null)
    assert.equal(readFileSync(join(appDir, 'src', 'main.ts'), 'utf8').includes('V3 = 3'), true)
    assert.equal(JSON.parse(readFileSync(join(appDir, 'data', 'user-notes.json'), 'utf8')).keep, 'precious')

    // Verify backup branch still holds the user's customization in git history
    const backupFile = spawnSync('git', ['show', `${resetRes.backupBranch}:src/main.ts`], {
      cwd: appDir,
      encoding: 'utf8',
    })
    assert.equal(backupFile.status, 0)
    assert.equal(backupFile.stdout.includes('USER_CUSTOM'), true)

    // 7. Local created app stays strictly inside App Center (NOT registered with DSH pluginManager)
    const created = await runtime.builds.startCreate({ idea: 'Local Bundle App', name: 'Bundle App' })
    assert.equal(installedBundles.length, 0, 'local created app must NOT call pluginManager.installBundle')
    const createdDir = registry.getAppDir(created.appId)
    assert.equal(existsSync(join(createdDir, 'cordis.patch.yml')), false, 'local created app must NOT copy cordis.patch.yml')
    assert.equal(existsSync(join(createdDir, 'plugin-host.js')), false, 'local created app must NOT copy plugin-host.js')
    assert.equal(existsSync(join(createdDir, 'plugin-client.js')), false, 'local created app must NOT copy plugin-client.js')

    await runtime.apps.deleteApp({ appId: created.appId, removeFiles: true })
    assert.equal(removedBundles.length, 0, 'deleting a local non-plugin app must NOT call pluginManager.removeBundle')

    // 8. Deleting an independently published npm plugin app DOES call pluginManager.removeBundle(packageName)
    installedBundles.push('dsh-app-sync-demo')
    await runtime.apps.deleteApp({ appId: 'sync-demo', removeFiles: true })
    assert.equal(removedBundles.includes('dsh-app-sync-demo'), true, 'deleting an npm APP plugin must unregister its DSH bundle')

    // 9. Optional publish-time ensureAppBundleScaffolding generates single-row cordis.patch.yml (never inserts app-center)
    const scaffoldDir = join(upstreamRoot, 'publish-scaffold')
    mkdirSync(scaffoldDir, { recursive: true })
    const scaffoldRes = ensureAppBundleScaffolding(scaffoldDir, {
      schemaVersion: 2,
      id: 'pub-demo',
      name: 'Pub Demo',
      description: 'Standalone plugin',
      version: '1.0.0',
      icon: 'icon.svg',
      runtime: { type: 'native-shell', entry: 'ui/index.html' },
      capabilities: {},
    })
    assert.equal(scaffoldRes.packageName, 'dsh-app-pub-demo')
    const scaffoldPatch = readFileSync(join(scaffoldDir, 'cordis.patch.yml'), 'utf8')
    assert.equal(scaffoldPatch.includes('id: app-pub-demo'), true)
    assert.equal(scaffoldPatch.includes('name: dsh-app-pub-demo'), true)
    assert.equal(scaffoldPatch.includes('app-center'), false, 'scaffolded plugin cordis.patch.yml must NEVER insert app-center')
  } finally {
    if (runtime) await runtime.dispose()
    await cordisCtx.fiber.dispose()
    rmSync(upstreamRoot, { recursive: true, force: true })
    dirs.cleanup()
  }
})

test('cordis.patch.yml uninstall hygiene: zero overlapping insert rows across root, 6 standalone APP plugins, standalone companions, and DSH built-in bundles', () => {
  const extractInsertedRows = (yamlText) => {
    const stripped = yamlText.replace(/^\s*#.*$/gm, '')
    const insertStart = stripped.search(/^-\s+insert:\s*$/m)
    if (insertStart < 0) return []
    const afterInsert = stripped.slice(insertStart)
    // Match top-level items directly under `- insert:` (4-space indented `- id:`)
    const rows = []
    const lines = afterInsert.split(/\r?\n/).slice(1)
    let current = null
    for (const line of lines) {
      if (/^-\s+/.test(line)) break // next top-level patch item
      const idMatch = line.match(/^    -\s+id:\s*([^\s#]+)\s*$/)
      if (idMatch) {
        if (current) rows.push(current)
        current = { id: idMatch[1], name: null, disabledJs: null }
        continue
      }
      const nameMatch = line.match(/^      name:\s*['"]?([^\s'"#]+)['"]?\s*$/)
      if (nameMatch && current && current.name === null) {
        current.name = nameMatch[1]
        continue
      }
      const disabledMatch = line.match(/^      disabled:\s*!!js\s+"(.+)"\s*$/)
      if (disabledMatch && current && current.disabledJs === null) {
        current.disabledJs = disabledMatch[1]
      }
    }
    if (current) rows.push(current)
    return rows.filter((r) => r.id && r.name)
  }

  const bundles = new Map()
  // Official DSH Desktop built-in bundles that are enabled in default profiles
  bundles.set('@deepseek-ai/dsh-timeline', [{ id: 'timeline-experimental', name: '@deepseek-ai/dsh-timeline' }])
  bundles.set('@deepseek-ai/dsh-experimental-voice-input-bundle', [
    { id: 'speech-to-text', name: '@deepseek-ai/dsh-experimental-speech-to-text' },
    { id: 'speech-to-text-deepseek', name: '@deepseek-ai/dsh-speech-to-text-deepseek' },
    { id: 'api-speech-to-text', name: '@deepseek-ai/dsh-experimental-api-speech-to-text' },
    { id: 'ui-voice-input', name: '@deepseek-ai/dsh-experimental-client-ui-voice-input' },
  ])
  bundles.set('@deepseek-ai/dsh-read-aloud-bundle', [
    { id: 'text-to-speech', name: '@deepseek-ai/dsh-text-to-speech' },
    { id: 'text-to-speech-deepseek', name: '@deepseek-ai/dsh-text-to-speech-deepseek' },
    { id: 'read-aloud', name: '@deepseek-ai/dsh-read-aloud' },
    { id: 'ui-read-aloud', name: '@deepseek-ai/dsh-client-ui-read-aloud' },
  ])
  // Standalone 3rd-party companion plugins a user may also install independently
  bundles.set('dsh-better-ptc', [{ id: 'dsh-better-ptc', name: 'dsh-better-ptc' }])
  bundles.set('dsh-better-ask-user', [
    { id: 'dsh-better-ask-user', name: 'dsh-better-ask-user' },
  ])
  bundles.set('@changfenhuang/dsh-genui', [{ id: 'genui', name: '@changfenhuang/dsh-genui' }])

  const rootRows = extractInsertedRows(readFileSync(join(PLUGIN_ROOT, 'cordis.patch.yml'), 'utf8'))
  assert.equal(rootRows.some((r) => r.id === 'app-center' && r.name === 'dsh-app-center'), true)
  bundles.set('dsh-app-center', rootRows)

  // Verify yield-to-standalone `disabled: !!js` guards on all 3 companion rows
  const evalDisabled = (expr, rootData) => {
    const fakeCtx = { get: (k) => (k === 'loader' ? { root: { data: rootData } } : undefined) }
    return Boolean(new Function('ctx', `return (${expr})`)(fakeCtx))
  }
  for (const [fallbackId, pkgName, standaloneId] of [
    ['app-center-better-ptc', 'dsh-better-ptc', 'dsh-better-ptc'],
    ['app-center-better-ask-user', 'dsh-better-ask-user', 'dsh-better-ask-user'],
    ['app-center-genui', '@changfenhuang/dsh-genui', 'genui'],
  ]) {
    const row = rootRows.find((r) => r.id === fallbackId && r.name === pkgName)
    assert.ok(row && row.disabledJs, `root cordis.patch.yml must define disabled: !!js guard on ${fallbackId}`)
    // 1. Standalone absent -> fallback activates (disabled === false)
    assert.equal(evalDisabled(row.disabledJs, [{ id: fallbackId, name: pkgName }]), false)
    // 2. Standalone present before fallback -> fallback yields (disabled === true)
    assert.equal(
      evalDisabled(row.disabledJs, [{ id: standaloneId, name: pkgName }, { id: fallbackId, name: pkgName }]),
      true,
    )
    // 3. Standalone present after fallback -> fallback still yields (disabled === true)
    assert.equal(
      evalDisabled(row.disabledJs, [{ id: fallbackId, name: pkgName }, { id: standaloneId, name: pkgName }]),
      true,
    )
    // 4. Standalone explicitly disabled -> fallback takes over (disabled === false)
    assert.equal(
      evalDisabled(row.disabledJs, [
        { id: standaloneId, name: pkgName, disabled: true },
        { id: fallbackId, name: pkgName },
      ]),
      false,
    )
  }

  const appsDir = join(PLUGIN_ROOT, 'packages', 'apps')
  for (const entry of readdirSync(appsDir, { withFileTypes: true })) {
    if (!entry.isDirectory() || !entry.name.startsWith('dsh-app-')) continue
    const patchPath = join(appsDir, entry.name, 'cordis.patch.yml')
    const rows = extractInsertedRows(readFileSync(patchPath, 'utf8'))
    const expectedId = `app-${entry.name.slice('dsh-app-'.length)}`
    assert.deepEqual(
      rows.map(({ id, name }) => ({ id, name })),
      [{ id: expectedId, name: entry.name }],
      `${entry.name}/cordis.patch.yml must insert ONLY its own unique row`,
    )
    bundles.set(entry.name, rows)
  }

  // Simulate DSH plugin-manager `bundle-in-use` check: no two bundles may share the same (id, name)
  const ownerByRowKey = new Map()
  for (const [bundleName, rows] of bundles.entries()) {
    for (const row of rows) {
      const key = `${row.id}::${row.name}`
      const prev = ownerByRowKey.get(key)
      assert.equal(
        prev,
        undefined,
        `bundle-in-use collision detected: row (${row.id}, ${row.name}) is inserted by both "${prev}" and "${bundleName}"`,
      )
      ownerByRowKey.set(key, bundleName)
    }
  }
})

test('Wave 1 Skill-Based Capability Exposure: ctx.skills.registerProvider + universal app_center_call authorization & zero per-action tool sprawl', async () => {
  const dirs = makeTempDirs('dsh-skill-cap-')
  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })

  const registeredGlobal = new Map()
  const includedSources = new Set()
  const mockTools = {
    register(tool) {
      registeredGlobal.set(tool.name, tool)
      return () => {
        registeredGlobal.delete(tool.name)
      }
    },
    include(source) {
      includedSources.add(source)
      return () => {
        includedSources.delete(source)
      }
    },
    getAll(scope) {
      const out = [...registeredGlobal.values()]
      for (const src of includedSources) out.push(...src.getAll(scope))
      return out
    },
    get(name, scope) {
      if (registeredGlobal.has(name)) return registeredGlobal.get(name)
      for (const src of includedSources) {
        const hit = src.get(name, scope)
        if (hit) return hit
      }
      return undefined
    },
  }

  let skillProvider = null
  let invalidateCount = 0
  let providerDisposed = false
  const mockSkills = {
    registerProvider(create) {
      const ac = new AbortController()
      skillProvider = create({
        signal: ac.signal,
        invalidate() {
          invalidateCount += 1
        },
      })
      return () => {
        providerDisposed = true
        ac.abort()
        skillProvider = null
      }
    },
  }

  // Create target app (notes-app) with a headless handler + caller app (reader-app)
  const targetApp = registry.createDraftApp({ idea: 'Notes App', name: 'Notes App' })
  const callerApp = registry.createDraftApp({ idea: 'Reader App', name: 'Reader App' })
  const targetDir = registry.getAppDir(targetApp.appId)
  mkdirSync(join(targetDir, 'handlers'), { recursive: true })
  writeFileSync(
    join(targetDir, 'handlers', 'echo.mjs'),
    [
      'let raw = ""',
      'for await (const chunk of process.stdin) raw += chunk',
      'const req = JSON.parse(raw)',
      'process.stdout.write(JSON.stringify({ ok: true, result: { echoed: req.input?.query ?? "", action: req.action } }))',
    ].join('\n'),
    'utf8',
  )

  const targetManifestPath = join(targetDir, 'app.json')
  const targetManifest = JSON.parse(readFileSync(targetManifestPath, 'utf8'))
  targetManifest.provides = {
    actions: [
      {
        name: 'searchNotes',
        title: 'Search Notes',
        description: 'Search markdown notes',
        mode: 'headless',
        handler: 'handlers/echo.mjs',
        readOnly: true,
        allowOtherApps: true,
        allowDsh: false,
        allowPlugins: true,
        inputSchema: {
          type: 'object',
          properties: { query: { type: 'string' } },
          required: ['query'],
        },
        outputSchema: {
          type: 'object',
          properties: { echoed: { type: 'string' } },
        },
      },
      {
        name: 'deleteNote',
        title: 'Delete Note',
        description: 'Delete a note by id',
        mode: 'headless',
        handler: 'handlers/echo.mjs',
        readOnly: false,
        allowOtherApps: true,
        allowDsh: false,
        allowPlugins: true,
        inputSchema: {
          type: 'object',
          properties: { query: { type: 'string' } },
        },
      },
    ],
  }
  writeFileSync(targetManifestPath, JSON.stringify(targetManifest, null, 2), 'utf8')

  registry.tagSession('sess-caller-runtime', callerApp.appId, 'runtime', { hidden: true })
  registry.tagSession('sess-target-runtime', targetApp.appId, 'runtime', { hidden: true })

  const mockBridge = {
    getStatus: () => ({ httpUrl: 'http://127.0.0.1:0', wsUrl: 'ws://127.0.0.1:0' }),
    hasAppWsClient: () => false,
    waitForAppWsClient: async () => false,
    invokeAppUiCapability: async () => ({ ok: true, result: {} }),
    openAppFloating: async () => ({ ok: true, visible: true }),
  }

  const manager = new AppCapabilitiesManager({
    ctx: { tools: mockTools, skills: mockSkills },
    registry,
    bridge: mockBridge,
  })

  try {
    // 1. Dynamic ctx.skills provider is registered with expected metadata
    assert.ok(skillProvider, 'expected ctx.skills.registerProvider to be called')
    assert.equal(skillProvider.name, 'dsh-app-center-apps')

    const candidates = await skillProvider.list({})
    assert.equal(candidates.length, 1)
    const cand = candidates[0]
    assert.equal(cand.name, `dsh-app-${targetApp.appId}`)
    assert.equal(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(cand.name), true, 'skill name must be valid kebab-case')
    assert.equal(cand.rank, 550)
    assert.equal(cand.source, 'runtime')
    assert.deepEqual(cand.invocation, { modelInvocable: true, userInvocable: false })
    assert.ok(cand.description.includes('Notes App'))
    assert.ok(cand.description.includes('Search Notes'))

    const def = await skillProvider.get(cand, {})
    assert.ok(def)
    assert.ok(def.content.includes('app_center_call'))
    assert.ok(def.content.includes('searchNotes'))
    assert.ok(def.content.includes('deleteNote'))
    assert.ok(def.content.includes('"query"'))
    assert.ok(def.content.includes('"echoed"'))

    // 2. ZERO per-action global DSH tools (`app_<appId>__<action>`)
    assert.equal(registeredGlobal.size, 0)
    assert.equal(mockTools.get(`app_${targetApp.appId}__searchNotes`), undefined)
    assert.equal(mockTools.get('app_center_call'), undefined, 'hidden in DSH scope while allowDsh is false')

    // 3. ExposedCapabilityInfo includes dshSkillName, and dshToolName only when allowDsh is true
    const infoBefore = manager.getCapabilitySchema(targetApp.appId, 'searchNotes', { includeDisabled: true })
    assert.equal(infoBefore?.dshSkillName, `dsh-app-${targetApp.appId}`)
    assert.equal(infoBefore?.dshToolName, undefined)

    // 4. syncAll / syncApp / updatePolicy call control.invalidate()
    const inv0 = invalidateCount
    await manager.syncAll()
    assert.equal(invalidateCount, inv0 + 1)
    await manager.syncApp(targetApp.appId)
    assert.equal(invalidateCount, inv0 + 2)

    // Enable allowDsh on searchNotes only
    await manager.updatePolicy({
      appId: targetApp.appId,
      actions: { searchNotes: { allowDsh: true } },
    })
    assert.equal(invalidateCount, inv0 + 3)

    const infoAfter = manager.getCapabilitySchema(targetApp.appId, 'searchNotes', { includeDisabled: true })
    assert.equal(infoAfter?.dshSkillName, `dsh-app-${targetApp.appId}`)
    assert.equal(infoAfter?.dshToolName, 'app_center_call')

    // STILL zero app_<appId>__<action> tools!
    assert.equal(registeredGlobal.size, 0)
    assert.equal(mockTools.get(`app_${targetApp.appId}__searchNotes`), undefined)

    // 5. Universal app_center_call execution from DSH main session:
    const callToolDsh = mockTools.get('app_center_call')
    assert.ok(callToolDsh)
    const dshOk = await callToolDsh.execute(
      { appId: targetApp.appId, action: 'searchNotes', input: { query: 'hello-dsh' } },
      { callId: 'c-dsh-1', name: 'app_center_call', arguments: {}, signal: new AbortController().signal },
    )
    assert.deepEqual(dshOk, {
      ok: true,
      appId: targetApp.appId,
      action: 'searchNotes',
      result: { echoed: 'hello-dsh', action: 'searchNotes' },
    })
    // deleteNote still has allowDsh=false -> MUST reject from DSH main session!
    await assert.rejects(
      () =>
        callToolDsh.execute(
          { appId: targetApp.appId, action: 'deleteNote', input: { query: 'x' } },
          { callId: 'c-dsh-2', name: 'app_center_call', arguments: {}, signal: new AbortController().signal },
        ),
      /disabled for DSH Agent calls/,
    )

    // 6. Cross-app runtime session authorization (allowOtherApps + 2-level allowlist)
    const callToolCaller = mockTools.get('app_center_call', { id: 'sess-caller-runtime' })
    assert.ok(callToolCaller)
    const crossOk = await callToolCaller.execute(
      { appId: targetApp.appId, action: 'deleteNote', input: { query: 'allowed-cross' } },
      {
        callId: 'c-app-1',
        name: 'app_center_call',
        arguments: {},
        agent: { id: 'sess-caller-runtime' },
        signal: new AbortController().signal,
      },
    )
    assert.equal(crossOk.ok, true)
    assert.equal(crossOk.result.echoed, 'allowed-cross')

    // Restrict callerApp to selected allowlist -> ONLY searchNotes on targetApp
    await manager.updatePolicy({
      appId: callerApp.appId,
      allowCallOtherApps: true,
      callOtherAppsScope: 'selected',
      allowedTargets: [{ appId: targetApp.appId, actions: ['searchNotes'] }],
    })
    const crossAllowed = await callToolCaller.execute(
      { appId: targetApp.appId, action: 'searchNotes', input: { query: 'listed' } },
      {
        callId: 'c-app-2',
        name: 'app_center_call',
        arguments: {},
        agent: { id: 'sess-caller-runtime' },
        signal: new AbortController().signal,
      },
    )
    assert.equal(crossAllowed.ok, true)
    await assert.rejects(
      () =>
        callToolCaller.execute(
          { appId: targetApp.appId, action: 'deleteNote', input: { query: 'blocked' } },
          {
            callId: 'c-app-3',
            name: 'app_center_call',
            arguments: {},
            agent: { id: 'sess-caller-runtime' },
            signal: new AbortController().signal,
          },
        ),
      /not permitted to invoke/,
    )

    // 7. Disable BOTH allowDsh and allowOtherApps on all targetApp actions -> Skill disappears, self-call STILL works!
    await manager.updatePolicy({
      appId: targetApp.appId,
      actions: {
        searchNotes: { allowDsh: false, allowOtherApps: false },
        deleteNote: { allowDsh: false, allowOtherApps: false },
      },
    })
    assert.deepEqual(await skillProvider.list({}), [])
    assert.equal(await skillProvider.get(cand, {}), undefined)

    const callToolSelf = mockTools.get('app_center_call', { id: 'sess-target-runtime' })
    assert.ok(callToolSelf, 'self-call must remain available even when allowOtherApps & allowDsh are false')
    const selfRes = await callToolSelf.execute(
      { appId: targetApp.appId, action: 'searchNotes', input: { query: 'self-ok' } },
      {
        callId: 'c-self-1',
        name: 'app_center_call',
        arguments: {},
        agent: { id: 'sess-target-runtime' },
        signal: new AbortController().signal,
      },
    )
    assert.equal(selfRes.ok, true)
    assert.equal(selfRes.result.echoed, 'self-ok')

    // unregisterApp also invalidates skills
    const beforeUnreg = invalidateCount
    await manager.unregisterApp(targetApp.appId)
    assert.equal(invalidateCount, beforeUnreg + 1)
  } finally {
    await manager.dispose()
    assert.equal(providerDisposed, true)
    dirs.cleanup()
  }
})

test('Wave 1 DeepSeek Official Tool APIs: POST /v1/ocr (keep-alive newlines + filePath boundary) & POST /v1/search (direct + ctx.web fallback)', async () => {
  const dirs = makeTempDirs('dsh-deepseek-tools-')
  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const permissions = new PermissionManager(registry)
  const draft = registry.createDraftApp({ idea: 'OCR Search App', name: 'OCR Search App' })
  const appDir = registry.getAppDir(draft.appId)
  const samplePdf = join(appDir, 'sample.pdf')
  writeFileSync(samplePdf, '%PDF-1.4 fake pdf bytes', 'utf8')

  let currentApiKey = 'sk-test-deepseek-secret'
  let currentBaseUrl = 'https://mock.deepseek.test'
  const fetchCalls = []
  let mockFetchHandler = async () => new Response('{}', { status: 200 })

  const webSearchCalls = []
  const ctx = {
    settings: {
      get(ns) {
        if (ns === 'llm-deepseek') {
          return { baseURL: currentBaseUrl, apiKeyEnv: 'DEEPSEEK_API_KEY' }
        }
        return undefined
      },
    },
    credentials: {
      async resolve(ref) {
        if (ref === 'DEEPSEEK_API_KEY' && currentApiKey) {
          return { value: currentApiKey, source: 'file' }
        }
        return undefined
      },
    },
    web: {
      async search(req) {
        webSearchCalls.push(req)
        return {
          sources: [
            {
              url: 'https://fallback.example/1',
              title: 'Fallback Result 1',
              snippet: 'Snippet from ctx.web',
              publishedAt: '2026-12-28',
            },
          ],
          truncated: false,
        }
      },
    },
  }

  const bridge = new CapabilityBridge(ctx, registry, permissions, {
    fetchImpl: async (input, init) => {
      const url = typeof input === 'string' ? input : input.toString()
      fetchCalls.push({ url, init })
      return await mockFetchHandler(url, init)
    },
  })

  const prevEnvKey = process.env.DEEPSEEK_API_KEY
  delete process.env.DEEPSEEK_API_KEY

  try {
    const status = await bridge.start()
    const headers = {
      Authorization: `Bearer ${draft.appToken}`,
      'X-DSH-App-Id': draft.appId,
      'Content-Type': 'application/json',
    }

    // 1. POST /v1/ocr via filePath with leading keep-alive newlines before JSON
    mockFetchHandler = async (url, init) => {
      assert.equal(url, 'https://mock.deepseek.test/v1/tools/ocr')
      assert.equal(init.headers.Authorization, 'Bearer sk-test-deepseek-secret')
      assert.ok(init.body instanceof FormData)
      assert.equal(init.body.get('purpose'), 'rich_layout_recognition')
      const uploaded = init.body.get('file')
      assert.ok(uploaded)
      return new Response(
        '\n\n   \n\n' +
          JSON.stringify({
            id: 'ocr-12345',
            object: 'ocr.result',
            purpose: 'rich_layout_recognition',
            page_count: 2,
            pages: [
              { index: 0, text: '# Page 1\nHello OCR', finish_reason: 'stop' },
              { index: 1, text: 'Page 2 table', finish_reason: 'stop' },
            ],
            usage: { input_tokens: 100, output_tokens: 55 },
          }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      )
    }

    const ocrRes = await fetch(`${status.httpUrl}/v1/ocr`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ filePath: 'sample.pdf' }),
    })
    assert.equal(ocrRes.status, 200)
    const ocrJson = await ocrRes.json()
    assert.equal(ocrJson.ok, true)
    assert.equal(ocrJson.id, 'ocr-12345')
    assert.equal(ocrJson.purpose, 'rich_layout_recognition')
    assert.equal(ocrJson.pageCount, 2)
    assert.deepEqual(ocrJson.pages, [
      { index: 0, text: '# Page 1\nHello OCR', finishReason: 'stop' },
      { index: 1, text: 'Page 2 table', finishReason: 'stop' },
    ])
    assert.equal(ocrJson.fullText, '# Page 1\nHello OCR\n\nPage 2 table')
    assert.deepEqual(ocrJson.usage, { input_tokens: 100, output_tokens: 55 })

    // 2. POST /v1/ocr rejects protected path (~/.ssh)
    const blockedOcr = await fetch(`${status.httpUrl}/v1/ocr`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ filePath: '~/.ssh/id_rsa' }),
    })
    assert.equal(blockedOcr.status, 403)

    // 3. POST /v1/ocr via dataUrl + upstream 500 -> structured 502
    mockFetchHandler = async () =>
      new Response(JSON.stringify({ error: { message: 'OCR engine overloaded' } }), { status: 500 })
    const ocrErr = await fetch(`${status.httpUrl}/v1/ocr`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        dataUrl: `data:image/png;base64,${Buffer.from('pngdata').toString('base64')}`,
        purpose: 'text_recognition',
      }),
    })
    assert.equal(ocrErr.status, 502)
    const ocrErrJson = await ocrErr.json()
    assert.equal(ocrErrJson.ok, false)
    assert.equal(ocrErrJson.code, 'UPSTREAM_ERROR')
    assert.ok(ocrErrJson.error.includes('OCR engine overloaded'))

    // 4. POST /v1/search direct DeepSeek endpoint
    mockFetchHandler = async (url, init) => {
      assert.equal(url, 'https://mock.deepseek.test/v1/tools/search')
      assert.equal(init.headers.Authorization, 'Bearer sk-test-deepseek-secret')
      const reqBody = JSON.parse(init.body)
      assert.equal(reqBody.type, 'text_to_image')
      assert.equal(reqBody.query, 'deepseek architecture diagram')
      assert.equal(reqBody.count, 3)
      return new Response(
        JSON.stringify({
          results: [
            {
              title: 'Arch Diagram',
              url: 'https://deepseek.com/arch',
              snippet: 'Overview diagram',
              date: '2026-12-20',
              image: { url: 'https://deepseek.com/arch.png' },
            },
          ],
        }),
        { status: 200 },
      )
    }

    const searchDirect = await fetch(`${status.httpUrl}/v1/search`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        query: 'deepseek architecture diagram',
        mode: 'text_to_image',
        maxResults: 3,
      }),
    })
    assert.equal(searchDirect.status, 200)
    const searchDirectJson = await searchDirect.json()
    assert.equal(searchDirectJson.ok, true)
    assert.equal(searchDirectJson.provider, 'deepseek-tools-search')
    assert.equal(searchDirectJson.mode, 'text_to_image')
    assert.deepEqual(searchDirectJson.results, [
      {
        title: 'Arch Diagram',
        url: 'https://deepseek.com/arch',
        snippet: 'Overview diagram',
        imageUrl: 'https://deepseek.com/arch.png',
        publishedAt: '2026-12-20',
      },
    ])

    // 5. POST /v1/search falls back to ctx.web.search on 404 when mode === 'text'
    mockFetchHandler = async () => new Response('Not Found', { status: 404 })
    const searchFallback404 = await fetch(`${status.httpUrl}/v1/search`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ query: 'DSH 0.4 release', mode: 'text', maxResults: 5 }),
    })
    assert.equal(searchFallback404.status, 200)
    const fb404Json = await searchFallback404.json()
    assert.equal(fb404Json.ok, true)
    assert.equal(fb404Json.provider, 'dsh-web')
    assert.equal(fb404Json.results.length, 1)
    assert.equal(fb404Json.results[0].url, 'https://fallback.example/1')

    // 6. Missing credential -> /v1/ocr returns 503, while /v1/search (mode=text) still falls back to ctx.web.search!
    currentApiKey = ''
    const ocrNoKey = await fetch(`${status.httpUrl}/v1/ocr`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ base64: Buffer.from('abc').toString('base64') }),
    })
    assert.equal(ocrNoKey.status, 503)
    const ocrNoKeyJson = await ocrNoKey.json()
    assert.equal(ocrNoKeyJson.code, 'MISSING_CREDENTIAL')

    const searchNoKey = await fetch(`${status.httpUrl}/v1/search`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ query: 'fallback without key', maxResults: 2 }),
    })
    assert.equal(searchNoKey.status, 200)
    const searchNoKeyJson = await searchNoKey.json()
    assert.equal(searchNoKeyJson.provider, 'dsh-web')
    assert.equal(webSearchCalls.length, 2)
  } finally {
    if (prevEnvKey !== undefined) process.env.DEEPSEEK_API_KEY = prevEnvKey
    await bridge.stop()
    permissions.dispose()
    dirs.cleanup()
  }
})

test('Wave 1 Helper Continuous Auto-Listen (/v1/stt/auto-listen/*) & mic-utterance webhook -> async STT -> WS push', async () => {
  const dirs = makeTempDirs('dsh-auto-listen-')
  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const permissions = new PermissionManager(registry)
  const draft = registry.createDraftApp({ idea: 'Voice Coach', name: 'Voice Coach' })
  registry.updateCapabilities(draft.appId, { stt: true })

  // Start mock Helper HTTP server recording /helper/mic/auto-listen/* calls
  const helperCalls = []
  const mockHelperToken = 'helper-auto-listen-secret-token-1234'
  const helperServer = createServer((req, res) => {
    let raw = ''
    req.on('data', (c) => {
      raw += c
    })
    req.on('end', () => {
      const body = raw ? JSON.parse(raw) : {}
      helperCalls.push({ method: req.method, url: req.url, body })
      res.writeHead(200, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ ok: true, listenId: 'listen-42', state: req.url }))
    })
  })
  await new Promise((resolve) => helperServer.listen(0, '127.0.0.1', resolve))
  const helperPort = helperServer.address().port

  const helperManager = new HelperManager({
    dataDir: dirs.dataDir,
    pluginRoot: PLUGIN_ROOT,
    mockControlBaseUrl: `http://127.0.0.1:${helperPort}`,
    mockToken: mockHelperToken,
  })

  const sttCalls = []
  let sttFinished = false
  const ctx = {
    speechController: {
      catalog: () => ({ providers: [{ id: 'deepseek-asr' }] }),
      async transcribe(req) {
        sttCalls.push(req)
        await new Promise((r) => setTimeout(r, 60))
        sttFinished = true
        return { text: '你好，这是实时自动听写内容' }
      },
    },
  }

  const bridge = new CapabilityBridge(ctx, registry, permissions, { helperManager })

  try {
    const status = await bridge.start()
    const authHeaders = {
      Authorization: `Bearer ${draft.appToken}`,
      'X-DSH-App-Id': draft.appId,
      'Content-Type': 'application/json',
    }

    // Connect a WS client for this app to observe stt:auto-listen events
    const wsEvents = []
    const ws = new WebSocket(
      `${status.wsUrl}?appId=${encodeURIComponent(draft.appId)}&token=${encodeURIComponent(draft.appToken)}`,
    )
    await new Promise((resolve, reject) => {
      ws.addEventListener('open', () => resolve(), { once: true })
      ws.addEventListener('error', (err) => reject(err), { once: true })
    })
    ws.addEventListener('message', (ev) => {
      try {
        wsEvents.push(JSON.parse(String(ev.data)))
      } catch {
        // ignore non-json frames
      }
    })

    // 1. Start / pause / resume auto-listen via Bridge
    const startRes = await fetch(`${status.httpUrl}/v1/stt/auto-listen/start`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({
        vadThreshold: 0.02,
        silenceMs: 700,
        levelIntervalMs: 80,
        bargeIn: true,
        language: 'zh',
        provider: 'deepseek-asr',
        transcribe: true,
      }),
    })
    assert.equal(startRes.status, 200)
    const startJson = await startRes.json()
    assert.equal(startJson.ok, true)
    assert.equal(helperCalls[0].url, '/helper/mic/auto-listen/start')
    assert.equal(helperCalls[0].body.appId, draft.appId)
    assert.equal(helperCalls[0].body.vadThreshold, 0.02)
    assert.equal(helperCalls[0].body.silenceMs, 700)
    assert.equal(helperCalls[0].body.levelIntervalMs, 80)
    assert.equal(helperCalls[0].body.bargeIn, true)

    const pauseRes = await fetch(`${status.httpUrl}/v1/stt/auto-listen/pause`, {
      method: 'POST',
      headers: authHeaders,
    })
    assert.equal(pauseRes.status, 200)
    assert.equal(helperCalls[1].url, '/helper/mic/auto-listen/pause')

    const resumeRes = await fetch(`${status.httpUrl}/v1/stt/auto-listen/resume`, {
      method: 'POST',
      headers: authHeaders,
    })
    assert.equal(resumeRes.status, 200)
    assert.equal(helperCalls[2].url, '/helper/mic/auto-listen/resume')

    // 2. Helper forwards mic-speech-start, mic-level, mic-speech-end, mic-error -> WS receives stt:auto-listen
    const webhookHeaders = {
      'Content-Type': 'application/json',
      'X-DSH-Helper-Token': mockHelperToken,
    }
    for (const evPayload of [
      { type: 'mic-speech-start', appId: draft.appId, listenId: 'listen-42', bargeIn: true, ts: 1001 },
      { type: 'mic-level', appId: draft.appId, listenId: 'listen-42', level: 0.65, speaking: true, paused: false, ts: 1002 },
      { type: 'mic-level', appId: draft.appId, listenId: 'listen-42', level: 0.0, speaking: false, paused: true, ts: 10025 },
      { type: 'mic-speech-end', appId: draft.appId, listenId: 'listen-42', durationMs: 1450, ts: 1003 },
      { type: 'mic-error', appId: draft.appId, listenId: 'listen-42', error: 'mic hiccup', ts: 1004 },
    ]) {
      const r = await fetch(`${status.httpUrl}/v1/internal/helper/event`, {
        method: 'POST',
        headers: webhookHeaders,
        body: JSON.stringify(evPayload),
      })
      assert.equal(r.status, 200)
    }

    await new Promise((r) => setTimeout(r, 40))
    const autoListenWsEvents = wsEvents.filter((e) => e.type === 'stt:auto-listen')
    assert.deepEqual(
      autoListenWsEvents.map((e) => e.event),
      ['speech-start', 'level', 'level', 'speech-end', 'error'],
    )
    assert.equal(autoListenWsEvents[0].bargeIn, true)
    assert.equal(autoListenWsEvents[0].listenId, 'listen-42')
    assert.equal(autoListenWsEvents[0].appId, draft.appId)
    assert.equal(autoListenWsEvents[0].ts, 1001)
    assert.equal(autoListenWsEvents[1].speaking, true)
    assert.equal(autoListenWsEvents[1].paused, false)
    assert.equal(autoListenWsEvents[2].speaking, false)
    assert.equal(autoListenWsEvents[2].paused, true)

    // 3. Helper posts mic-utterance -> HTTP responds immediately (non-blocking) AND async STT pushes utterance over WS!
    sttFinished = false
    const wavB64 = Buffer.from('RIFFfakewav').toString('base64')
    const uttRes = await fetch(`${status.httpUrl}/v1/internal/helper/event`, {
      method: 'POST',
      headers: webhookHeaders,
      body: JSON.stringify({
        type: 'mic-utterance',
        appId: draft.appId,
        listenId: 'listen-42',
        bargeIn: true,
        wavBase64: wavB64,
        durationMs: 1450,
        ts: 1005,
      }),
    })
    assert.equal(uttRes.status, 200)
    const uttHttpJson = await uttRes.json()
    assert.equal(uttHttpJson.ok, true)
    assert.equal(uttHttpJson.accepted, true)
    assert.equal(sttFinished, false, 'mic-utterance webhook MUST NOT block on STT transcription')

    // Wait for async STT + WS push
    const deadline = Date.now() + 2000
    while (
      Date.now() < deadline &&
      !wsEvents.some((e) => e.type === 'stt:auto-listen' && e.event === 'utterance')
    ) {
      await new Promise((r) => setTimeout(r, 20))
    }
    const uttWs = wsEvents.find((e) => e.type === 'stt:auto-listen' && e.event === 'utterance')
    assert.ok(uttWs, 'expected WS stt:auto-listen utterance event')
    assert.equal(uttWs.appId, draft.appId)
    assert.equal(uttWs.listenId, 'listen-42')
    assert.equal(uttWs.bargeIn, true)
    assert.equal(uttWs.ts, 1005)
    assert.equal(uttWs.text, '你好，这是实时自动听写内容')
    assert.equal(uttWs.durationMs, 1450)
    assert.equal(uttWs.wavBase64, undefined, 'includeAudio defaults to false')
    assert.equal(sttCalls.length, 1)
    assert.equal(sttCalls[0].language, 'zh')
    assert.equal(sttCalls[0].provider, 'deepseek-asr')

    // 4. Stop auto-listen
    const stopRes = await fetch(`${status.httpUrl}/v1/stt/auto-listen/stop`, {
      method: 'POST',
      headers: authHeaders,
    })
    assert.equal(stopRes.status, 200)
    assert.equal(helperCalls[3].url, '/helper/mic/auto-listen/stop')

    ws.close()
  } finally {
    await bridge.stop()
    helperManager.dispose()
    permissions.dispose()
    await new Promise((resolve) => helperServer.close(resolve))
    dirs.cleanup()
  }
})

test('Wave 1 Bridge Bug Fixes: delegate-session model selection & agent prompt image attachment materialization', async () => {
  const dirs = makeTempDirs('dsh-bridge-fixes-')
  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const permissions = new PermissionManager(registry)
  const draft = registry.createDraftApp({ idea: 'Snap Pilot Fix', name: 'Snap Pilot Fix' })
  registry.updateCapabilities(draft.appId, { agent: true })

  const selectModelCalls = []
  const promptCalls = []
  const savedImages = []
  let seqId = 1

  const ctx = {
    sessionController: {
      async create(req) {
        return { sessionId: `sess-fix-${seqId++}`, cwd: req.cwd }
      },
      async list() {
        return []
      },
      async selectModel(req) {
        selectModelCalls.push(req)
        return { ok: true }
      },
      async prompt(req) {
        promptCalls.push(req)
        return { ok: true }
      },
      async cancel() {
        return { ok: true }
      },
      async state() {
        return { running: false }
      },
    },
    attachments: {
      async saveImage(input) {
        savedImages.push(input)
        return {
          attachmentId: `att-${savedImages.length}`,
          mediaType: input.mediaType,
          bytes: input.data.byteLength,
          name: input.name,
        }
      },
    },
  }

  const bridge = new CapabilityBridge(ctx, registry, permissions)

  try {
    const status = await bridge.start()
    const headers = {
      Authorization: `Bearer ${draft.appToken}`,
      'X-DSH-App-Id': draft.appId,
      'Content-Type': 'application/json',
    }

    // 1. POST /v1/dsh/delegate-session forwards optional body.model to controller.selectModel
    const delRes = await fetch(`${status.httpUrl}/v1/dsh/delegate-session`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        title: 'Deep Research With Pro Model',
        prompt: 'Analyze benchmark regression',
        model: {
          provider: 'deepseek-official',
          model: 'deepseek-v4-pro',
          reasoningEffort: 'high',
        },
      }),
    })
    assert.equal(delRes.status, 200)
    const delJson = await delRes.json()
    assert.equal(delJson.ok, true)
    assert.equal(selectModelCalls.length, 1)
    assert.deepEqual(selectModelCalls[0], {
      sessionId: delJson.session.sessionId,
      provider: 'deepseek-official',
      model: 'deepseek-v4-pro',
      reasoningEffort: 'high',
    })

    // 2. POST /v1/agent/sessions/:id/prompt materializes dataUrl / base64 image attachments via ctx.attachments.saveImage
    const createRes = await fetch(`${status.httpUrl}/v1/agent/sessions`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ title: 'Snap Analysis', hidden: true }),
    })
    assert.equal(createRes.status, 200)
    const { sessionId } = await createRes.json()

    const pngBytes = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])
    const jpgBytes = Buffer.from([255, 216, 255, 224])
    const promptRes = await fetch(`${status.httpUrl}/v1/agent/sessions/${encodeURIComponent(sessionId)}/prompt`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        text: 'Explain this screenshot',
        attachments: [
          {
            type: 'image',
            dataUrl: `data:image/png;base64,${pngBytes.toString('base64')}`,
            name: 'capture.png',
          },
          {
            type: 'image',
            base64: jpgBytes.toString('base64'),
            mimeType: 'image/jpeg',
            name: 'crop.jpg',
          },
        ],
      }),
    })
    assert.equal(promptRes.status, 200)
    assert.equal(savedImages.length, 2)
    assert.equal(savedImages[0].mediaType, 'image/png')
    assert.equal(savedImages[0].name, 'capture.png')
    assert.equal(savedImages[1].mediaType, 'image/jpeg')
    assert.equal(savedImages[1].name, 'crop.jpg')

    const lastPrompt = promptCalls.at(-1)
    assert.equal(lastPrompt.sessionId, sessionId)
    assert.deepEqual(lastPrompt.content, [
      { type: 'text', text: 'Explain this screenshot' },
      {
        type: 'image',
        attachment: {
          attachmentId: 'att-1',
          mediaType: 'image/png',
          bytes: pngBytes.byteLength,
          name: 'capture.png',
        },
      },
      {
        type: 'image',
        attachment: {
          attachmentId: 'att-2',
          mediaType: 'image/jpeg',
          bytes: jpgBytes.byteLength,
          name: 'crop.jpg',
        },
      },
    ])
  } finally {
    await bridge.stop()
    permissions.dispose()
    dirs.cleanup()
  }
})

test('Real-QA Fixes: OCR grounding tag stripping (full-width & ASCII + rawText preservation) & headless handler X-DSH-App-Id Bridge auth', async () => {
  // 1. Direct unit tests for stripDeepSeekOcrGroundingTags
  const rawGroundingPage = [
    '<｜ref｜>title<｜/ref｜><｜box｜>[[61,256,567,361]]<｜/box｜>',
    '# DeepSeek OCR Test 2026',
    '',
    '<｜ref｜>text<｜/ref｜><｜box｜>[[61,400,820,460]]<｜/box｜> Hello World - 随记知识库验证 42',
    '',
    '',
    '<|ref|>table<|/ref|><|det|>[[61,500,900,720]]<|/det|>',
    '| Col A | Col B |',
    '| --- | --- |',
    '| 1 | 2 |',
    '',
    '<｜ref｜>equation<｜/ref｜><｜box｜>[[100,750,800,820]]<｜/box｜>',
    '$$E = mc^2$$',
    '',
    '<｜ref｜>image<｜/ref｜><｜box｜>[[0,0,100,100]]<｜/box｜>',
    '',
  ].join('\n')

  const cleaned = stripDeepSeekOcrGroundingTags(rawGroundingPage)
  assert.equal(
    cleaned,
    [
      '# DeepSeek OCR Test 2026',
      '',
      'Hello World - 随记知识库验证 42',
      '',
      '| Col A | Col B |',
      '| --- | --- |',
      '| 1 | 2 |',
      '',
      '$$E = mc^2$$',
    ].join('\n'),
  )
  assert.ok(!cleaned.includes('ref'))
  assert.ok(!cleaned.includes('box'))
  assert.ok(!cleaned.includes('det'))
  // Plain text without grounding tags is returned untouched
  assert.equal(stripDeepSeekOcrGroundingTags('# Plain Heading\n  indented line'), '# Plain Heading\n  indented line')
  // Grounding tags wrapping real recognized text preserve inner content, and unclosed tags NEVER swallow subsequent lines
  assert.equal(
    stripDeepSeekOcrGroundingTags(
      '<｜ref｜>Antigravity Menu Bar<｜/ref｜><｜det｜>[[0,0,999,24]]<｜/det｜>\n<｜ref｜>Unclosed header\nSecond line body content\n<｜/ref｜>Third line',
    ),
    'Antigravity Menu Bar\nUnclosed header\nSecond line body content\nThird line',
  )

  // 2. End-to-end Bridge /v1/ocr + real headless handlers sending X-DSH-App-Id
  const dirs = makeTempDirs('dsh-qa-fixes-')
  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const permissions = new PermissionManager(registry)
  const draft = registry.createDraftApp({ idea: 'Knowledge QA', name: 'Knowledge QA' })
  const appDir = registry.getAppDir(draft.appId)
  const samplePng = join(appDir, 'ocr-sample.png')
  writeFileSync(samplePng, Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))

  const ctx = {
    settings: {
      get(ns) {
        if (ns === 'llm-deepseek') {
          return { baseURL: 'https://mock.deepseek.test', apiKeyEnv: 'DEEPSEEK_API_KEY' }
        }
        return undefined
      },
    },
    credentials: {
      async resolve(ref) {
        if (ref === 'DEEPSEEK_API_KEY') return { value: 'sk-qa-ocr-key', source: 'file' }
        return undefined
      },
    },
  }

  const bridge = new CapabilityBridge(ctx, registry, permissions, {
    fetchImpl: async (input) => {
      const url = typeof input === 'string' ? input : input.toString()
      if (url === 'https://mock.deepseek.test/v1/tools/ocr') {
        return new Response(
          JSON.stringify({
            id: 'ocr-grounding-1',
            purpose: 'rich_layout_recognition',
            page_count: 2,
            pages: [
              { index: 0, text: rawGroundingPage, finish_reason: 'stop' },
              { index: 1, text: 'Clean page without tags', finish_reason: 'stop' },
            ],
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        )
      }
      return new Response('unexpected', { status: 404 })
    },
  })

  const runHeadless = (scriptPath, payload) =>
    new Promise((resolvePromise, rejectPromise) => {
      const child = spawn(process.execPath, [scriptPath], { stdio: ['pipe', 'pipe', 'pipe'] })
      let stdout = ''
      let stderr = ''
      child.stdout.on('data', (chunk) => {
        stdout += chunk.toString('utf8')
      })
      child.stderr.on('data', (chunk) => {
        stderr += chunk.toString('utf8')
      })
      child.once('error', rejectPromise)
      child.once('close', (code) => {
        resolvePromise({ code, stdout: stdout.trim(), stderr: stderr.trim() })
      })
      child.stdin.write(JSON.stringify(payload))
      child.stdin.end()
    })

  try {
    const status = await bridge.start()

    // 2a. Verify /v1/ocr strips grounding tags in text/fullText and preserves rawText only on tagged pages
    const ocrRes = await fetch(`${status.httpUrl}/v1/ocr`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${draft.appToken}`,
        'X-DSH-App-Id': draft.appId,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ filePath: 'ocr-sample.png', purpose: 'rich_layout_recognition' }),
    })
    assert.equal(ocrRes.status, 200)
    const ocrJson = await ocrRes.json()
    assert.equal(ocrJson.ok, true)
    assert.equal(ocrJson.pages[0].text, cleaned)
    assert.equal(ocrJson.pages[0].rawText, rawGroundingPage)
    assert.equal(ocrJson.pages[1].text, 'Clean page without tags')
    assert.equal(ocrJson.pages[1].rawText, undefined)
    assert.equal(ocrJson.fullText, `${cleaned}\n\nClean page without tags`)

    // 2b. Verify knowledge-studio extract-source.mjs authenticates with X-DSH-App-Id against live Bridge /v1/ocr
    const extractScript = join(PLUGIN_ROOT, 'packages/apps/dsh-app-knowledge-studio/app/handlers/extract-source.mjs')
    const extractRun = await runHeadless(extractScript, {
      appId: draft.appId,
      appDir,
      action: 'extractSource',
      input: { source: samplePng },
      bridgeUrl: status.httpUrl,
      appToken: draft.appToken,
    })
    assert.equal(extractRun.code, 0, `extract-source failed: ${extractRun.stdout} ${extractRun.stderr}`)
    const extractParsed = JSON.parse(extractRun.stdout)
    assert.equal(extractParsed.ok, true)
    assert.equal(extractParsed.result.extracted, true)
    assert.equal(extractParsed.result.kind, 'ocr')
    assert.ok(extractParsed.result.text.includes('# DeepSeek OCR Test 2026'))
    assert.ok(!extractParsed.result.text.includes('<｜ref｜>'))
    assert.ok(!extractParsed.result.text.includes('<｜box｜>'))

    // 2c. Verify knowledge-studio save-note.mjs authenticates with X-DSH-App-Id against live Bridge /v1/ocr and writes clean note
    const vaultDir = join(dirs.dataDir, 'qa-vault')
    const saveScript = join(PLUGIN_ROOT, 'packages/apps/dsh-app-knowledge-studio/app/handlers/save-note.mjs')
    const saveRun = await runHeadless(saveScript, {
      appId: draft.appId,
      appDir,
      action: 'saveNote',
      input: { source: samplePng, title: 'OCR Clean Note', vaultPath: vaultDir },
      bridgeUrl: status.httpUrl,
      appToken: draft.appToken,
    })
    assert.equal(saveRun.code, 0, `save-note failed: ${saveRun.stdout} ${saveRun.stderr}`)
    const saveParsed = JSON.parse(saveRun.stdout)
    assert.equal(saveParsed.ok, true)
    const savedMd = readFileSync(saveParsed.result.absPath, 'utf8')
    assert.ok(savedMd.includes('# DeepSeek OCR Test 2026'), 'save-note must write OCR output, not placeholder')
    assert.ok(savedMd.includes('$$E = mc^2$$'))
    assert.ok(!savedMd.includes('<｜ref｜>'))
    assert.ok(!savedMd.includes('<｜box｜>'))

    // 2d. Verify paper-reader/handlers/_shared.mjs fetchRemote sends X-DSH-App-Id to Bridge /v1/net/fetch
    const seenHeaders = []
    const mockBridgeServer = createServer((req, res) => {
      seenHeaders.push({ url: req.url, headers: req.headers })
      if (!req.headers['x-dsh-app-id'] || !req.headers.authorization) {
        res.writeHead(401, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify({ ok: false, error: 'Unauthorized' }))
        return
      }
      res.writeHead(200, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify({ ok: true, status: 200, body: 'bridge-ok', contentType: 'text/plain' }))
    })
    await new Promise((resolvePromise) => mockBridgeServer.listen(0, '127.0.0.1', resolvePromise))
    const mockBridgePort = mockBridgeServer.address().port
    try {
      const sharedMod = await import(
        pathToFileURL(join(PLUGIN_ROOT, 'packages/apps/dsh-app-paper-reader/app/handlers/_shared.mjs')).href
      )
      const remoteRes = await sharedMod.fetchRemote('https://example.org/paper.xml', {
        bridgeUrl: `http://127.0.0.1:${mockBridgePort}`,
        appToken: 'test-token-123',
        appId: 'paper-reader',
      })
      assert.equal(remoteRes.ok, true)
      assert.equal(remoteRes.body, 'bridge-ok')
      assert.equal(seenHeaders.length, 1)
      assert.equal(seenHeaders[0].url, '/v1/net/fetch')
      assert.equal(seenHeaders[0].headers['x-dsh-app-id'], 'paper-reader')
      assert.equal(seenHeaders[0].headers.authorization, 'Bearer test-token-123')
    } finally {
      await new Promise((resolvePromise) => mockBridgeServer.close(resolvePromise))
    }
  } finally {
    await bridge.stop()
    permissions.dispose()
    dirs.cleanup()
  }
})

test('snap-pilot Wave A: Apple Vision /v1/ocr/local + /v1/ocr engine modes, multi-window floating windowId/x/y, and region-anchored preCapture', async () => {
  const dirs = makeTempDirs('dsh-snap-wave-a-')
  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const permissions = new PermissionManager(registry)
  const draft = registry.createDraftApp({ idea: 'Snap Wave A', name: 'Snap Wave A' })
  const appId = draft.appId
  const appToken = draft.appToken
  const appDir = registry.getAppDir(appId)
  const samplePng = join(appDir, 'snap-ocr.png')
  writeFileSync(samplePng, Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
  const samplePdf = join(appDir, 'paper.pdf')
  writeFileSync(samplePdf, Buffer.from('%PDF-1.4\n%%EOF\n'))

  // Register primary preCapture hotkey via manifest to verify windowId skips preCapture while hotkey triggers anchored preCapture
  const baseManifest = registry.readManifest(appId)
  registry.writeManifest(appId, {
    ...baseManifest,
    displayMode: 'floating',
    hasMainView: false,
    runtime: {
      ...baseManifest.runtime,
      floating: {
        entry: 'ui/floating.html',
        width: 840,
        height: 480,
        title: 'Snap Wave A',
      },
      hotkeys: [
        {
          id: 'capture-region',
          shortcut: 'Command+Shift+7',
          action: 'toggle-floating',
          label: 'Region Capture',
          preCapture: 'region',
        },
        {
          id: 'capture-screen',
          shortcut: 'Command+Shift+8',
          action: 'toggle-floating',
          label: 'Screen Capture',
          preCapture: 'screen',
        },
      ],
    },
  })
  const syncedHotkeys = registry.registerDefaultHotkeysForApp(registry.readManifest(appId))
  const regionHk = syncedHotkeys.hotkeys.find((h) => h.id === `${appId}:capture-region`)
  const screenHk = syncedHotkeys.hotkeys.find((h) => h.id === `${appId}:capture-screen`)
  assert.ok(regionHk && screenHk)

  const helperCalls = []
  let nextAppleOcrResponse = {
    ok: true,
    engine: 'apple-vision',
    text: 'Apple Vision Hello 2026',
    lines: [
      {
        text: 'Apple Vision Hello 2026',
        confidence: 0.98,
        box: { x: 0.1, y: 0.2, w: 0.5, h: 0.08 },
      },
    ],
    durationMs: 74,
  }
  let nextCaptureRegion = {
    x: 220,
    y: 310,
    width: 521,
    height: 90,
    scaleFactor: 2,
    screenX: 0,
    screenY: 0,
    screenWidth: 1512,
    screenHeight: 982,
  }

  const mockHelperServer = createServer((req, res) => {
    const chunks = []
    req.on('data', (c) => chunks.push(c))
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8')
      const body = raw ? JSON.parse(raw) : {}
      helperCalls.push({ method: req.method, url: req.url, body })
      res.writeHead(200, { 'Content-Type': 'application/json' })
      if (req.url === '/helper/health') {
        res.end(
          JSON.stringify({
            ok: true,
            pid: process.pid,
            capabilities: { appleOcr: true, multiWindow: true, regionOverlay: true },
          }),
        )
        return
      }
      if (req.url === '/helper/ocr/apple') {
        res.end(JSON.stringify(nextAppleOcrResponse))
        return
      }
      if (req.url === '/helper/capture/screen') {
        res.end(
          JSON.stringify({
            ok: true,
            cancelled: false,
            dataUrl:
              'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
            mimeType: 'image/png',
            width: Math.round(nextCaptureRegion.width * (nextCaptureRegion.scaleFactor || 2)),
            height: Math.round(nextCaptureRegion.height * (nextCaptureRegion.scaleFactor || 2)),
            region: nextCaptureRegion,
          }),
        )
        return
      }
      if (req.url === '/helper/floating/open' || req.url === '/helper/floating/show') {
        res.end(JSON.stringify({ ok: true, visible: true }))
        return
      }
      if (req.url === '/helper/floating/close' || req.url === '/helper/floating/hide') {
        res.end(JSON.stringify({ ok: true, visible: false }))
        return
      }
      if (req.url === '/helper/floating/resize' || req.url === '/helper/floating/set-position') {
        res.end(JSON.stringify({ ok: true }))
        return
      }
      res.end(JSON.stringify({ ok: true }))
    })
  })
  await new Promise((r) => mockHelperServer.listen(0, '127.0.0.1', r))
  const mockHelperPort = mockHelperServer.address().port

  const helperManager = new HelperManager({
    dataDir: dirs.dataDir,
    pluginRoot: PLUGIN_ROOT,
    mockControlBaseUrl: `http://127.0.0.1:${mockHelperPort}`,
    mockToken: 'mock-helper-tok-wave-a',
  })

  let deepseekOcrCalls = 0
  const ctx = {
    settings: {
      get(ns) {
        if (ns === 'llm-deepseek') {
          return { baseURL: 'https://mock.deepseek.test', apiKeyEnv: 'DEEPSEEK_API_KEY' }
        }
        return undefined
      },
    },
    credentials: {
      async resolve(ref) {
        if (ref === 'DEEPSEEK_API_KEY') return { value: 'sk-wave-a-key', source: 'file' }
        return undefined
      },
    },
  }

  const bridge = new CapabilityBridge(ctx, registry, permissions, {
    helperManager,
    fetchImpl: async (input) => {
      const url = typeof input === 'string' ? input : input.toString()
      if (url === 'https://mock.deepseek.test/v1/tools/ocr') {
        deepseekOcrCalls += 1
        return new Response(
          JSON.stringify({
            id: `ds-ocr-${deepseekOcrCalls}`,
            purpose: 'rich_layout_recognition',
            page_count: 1,
            pages: [{ index: 0, text: 'DeepSeek Cloud OCR Result', finish_reason: 'stop' }],
          }),
          { status: 200, headers: { 'Content-Type': 'application/json' } },
        )
      }
      return new Response('unexpected', { status: 404 })
    },
  })

  try {
    const status = await bridge.start()
    const authHeaders = {
      Authorization: `Bearer ${appToken}`,
      'X-DSH-App-Id': appId,
      'Content-Type': 'application/json',
    }

    // 1. Pure bounds calculation sanity checks (narrow region, wide region, edge clamping, fullscreen)
    const narrowAnchored = computeRegionAnchoredStudioBounds('region', 1042, 180, {
      x: 220,
      y: 310,
      width: 521,
      height: 90,
      scaleFactor: 2,
      screenX: 0,
      screenY: 0,
      screenWidth: 1512,
      screenHeight: 982,
    })
    assert.deepEqual(narrowAnchored, { x: 61, y: 302, width: 840, height: 280 })

    const wideAnchored = computeRegionAnchoredStudioBounds('region', 1800, 1000, {
      x: 100,
      y: 120,
      width: 900,
      height: 500,
      scaleFactor: 2,
      screenX: 0,
      screenY: 0,
      screenWidth: 1512,
      screenHeight: 982,
    })
    assert.deepEqual(wideAnchored, { x: 88, y: 112, width: 924, height: 668 })

    const clampedEdge = computeRegionAnchoredStudioBounds('region', 600, 300, {
      x: 1300,
      y: 860,
      width: 200,
      height: 100,
      scaleFactor: 2,
      screenX: 0,
      screenY: 0,
      screenWidth: 1512,
      screenHeight: 982,
    })
    assert.equal(clampedEdge.x, 1512 - 840 - 12)
    assert.equal(clampedEdge.y, 982 - 280 - 12)

    const tinyDisplay = computeRegionAnchoredStudioBounds('region', 600, 300, {
      x: 100,
      y: 100,
      width: 300,
      height: 150,
      scaleFactor: 2,
      screenX: 0,
      screenY: 0,
      screenWidth: 800,
      screenHeight: 600,
    })
    assert.equal(tinyDisplay.width, 776)
    assert.equal(tinyDisplay.x, 12)

    const screenBounds = computeRegionAnchoredStudioBounds('screen', 3024, 1964, {
      x: 0,
      y: 0,
      width: 1512,
      height: 982,
      scaleFactor: 2,
      screenX: 0,
      screenY: 0,
      screenWidth: 1512,
      screenHeight: 982,
    })
    assert.deepEqual(screenBounds, { x: 236, y: 141, width: 1040, height: 700 })

    // 2. POST /v1/ocr/local with jailed relative filePath & forbidden sensitive path
    const localOcrRes = await fetch(`${status.httpUrl}/v1/ocr/local`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({
        filePath: 'snap-ocr.png',
        languages: ['zh-Hans', 'en-US'],
        recognitionLevel: 'accurate',
        usesLanguageCorrection: true,
      }),
    })
    assert.equal(localOcrRes.status, 200)
    const localOcrJson = await localOcrRes.json()
    assert.equal(localOcrJson.ok, true)
    assert.equal(localOcrJson.engine, 'apple-vision')
    assert.equal(localOcrJson.text, 'Apple Vision Hello 2026')
    assert.equal(localOcrJson.fullText, 'Apple Vision Hello 2026')
    assert.equal(localOcrJson.lines.length, 1)
    assert.equal(localOcrJson.durationMs, 74)
    const lastAppleCall = helperCalls.filter((c) => c.url === '/helper/ocr/apple').at(-1)
    assert.equal(lastAppleCall.body.filePath, resolve(samplePng))
    assert.deepEqual(lastAppleCall.body.languages, ['zh-Hans', 'en-US'])

    const forbiddenOcr = await fetch(`${status.httpUrl}/v1/ocr/local`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ filePath: '~/.ssh/id_rsa' }),
    })
    assert.equal(forbiddenOcr.status, 403)
    const forbiddenJson = await forbiddenOcr.json()
    assert.equal(forbiddenJson.code, 'PATH_FORBIDDEN')

    // 3. POST /v1/ocr engine: 'apple' / 'auto' / fallback / PDF skips apple
    const engineApple = await fetch(`${status.httpUrl}/v1/ocr`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ dataUrl: 'data:image/png;base64,iVBORw0KGgo=', engine: 'apple' }),
    }).then((r) => r.json())
    assert.equal(engineApple.ok, true)
    assert.equal(engineApple.engine, 'apple-vision')
    assert.equal(engineApple.fullText, 'Apple Vision Hello 2026')
    assert.equal(deepseekOcrCalls, 0)

    const engineAutoHit = await fetch(`${status.httpUrl}/v1/ocr`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ filePath: 'snap-ocr.png', engine: 'auto' }),
    }).then((r) => r.json())
    assert.equal(engineAutoHit.ok, true)
    assert.equal(engineAutoHit.engine, 'apple-vision')
    assert.equal(deepseekOcrCalls, 0)

    // Auto fallback to DeepSeek when Apple returns empty text
    nextAppleOcrResponse = { ok: true, engine: 'apple-vision', text: '   ', lines: [], durationMs: 12 }
    const engineAutoFallback = await fetch(`${status.httpUrl}/v1/ocr`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ filePath: 'snap-ocr.png', engine: 'auto' }),
    }).then((r) => r.json())
    assert.equal(engineAutoFallback.ok, true)
    assert.equal(engineAutoFallback.fullText, 'DeepSeek Cloud OCR Result')
    assert.equal(deepseekOcrCalls, 1)

    // Auto on PDF skips Apple completely and calls DeepSeek directly
    const appleCountBeforePdf = helperCalls.filter((c) => c.url === '/helper/ocr/apple').length
    const engineAutoPdf = await fetch(`${status.httpUrl}/v1/ocr`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ filePath: 'paper.pdf', engine: 'auto' }),
    }).then((r) => r.json())
    assert.equal(engineAutoPdf.ok, true)
    assert.equal(engineAutoPdf.fullText, 'DeepSeek Cloud OCR Result')
    assert.equal(helperCalls.filter((c) => c.url === '/helper/ocr/apple').length, appleCountBeforePdf)
    assert.equal(deepseekOcrCalls, 2)

    // 4. POST /v1/capture/screen returns region AND writes latest.meta.json
    const capRes = await fetch(`${status.httpUrl}/v1/capture/screen`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ mode: 'region', save: true, filename: 'custom-shot.png' }),
    }).then((r) => r.json())
    assert.equal(capRes.ok, true)
    assert.deepEqual(capRes.region, nextCaptureRegion)
    const metaFromCapture = JSON.parse(
      readFileSync(join(appDir, 'data', 'captures', 'latest.meta.json'), 'utf8'),
    )
    assert.deepEqual(metaFromCapture.region, nextCaptureRegion)
    assert.equal(metaFromCapture.mode, 'region')
    assert.equal(metaFromCapture.relativePath, 'data/captures/custom-shot.png')

    // 5. executeHotkeyBinding preCapture: 'region' anchors floating window at region & persists latest.meta.json
    const hkRes = await bridge.executeHotkeyBinding(regionHk)
    assert.equal(hkRes.ok, true)
    const openCallsAfterRegion = helperCalls.filter((c) => c.url === '/helper/floating/open')
    assert.equal(openCallsAfterRegion.length, 1)
    assert.equal(openCallsAfterRegion[0].body.x, 61)
    assert.equal(openCallsAfterRegion[0].body.y, 302)
    assert.equal(openCallsAfterRegion[0].body.width, 840)
    assert.equal(openCallsAfterRegion[0].body.height, 280)
    const preCaptureMeta = JSON.parse(
      readFileSync(join(appDir, 'data', 'captures', 'latest.meta.json'), 'utf8'),
    )
    assert.deepEqual(preCaptureMeta.region, nextCaptureRegion)
    assert.equal(preCaptureMeta.relativePath, 'data/captures/latest.png')

    // Fullscreen preCapture centers comfortable studio window
    nextCaptureRegion = {
      x: 0,
      y: 0,
      width: 1512,
      height: 982,
      scaleFactor: 2,
      screenX: 0,
      screenY: 0,
      screenWidth: 1512,
      screenHeight: 982,
    }
    const hkScreenRes = await bridge.executeHotkeyBinding(screenHk)
    assert.equal(hkScreenRes.ok, true)
    const openCallsAfterScreen = helperCalls.filter((c) => c.url === '/helper/floating/open')
    assert.equal(openCallsAfterScreen.length, 2)
    assert.equal(openCallsAfterScreen[1].body.x, 236)
    assert.equal(openCallsAfterScreen[1].body.y, 141)
    assert.equal(openCallsAfterScreen[1].body.width, 1040)
    assert.equal(openCallsAfterScreen[1].body.height, 700)

    // 6. Multi-window floating (/v1/floating/*) with windowId, x/y, entry+query, opacity, minWidth/minHeight, closeAll
    const captureCountBeforePin = helperCalls.filter((c) => c.url === '/helper/capture/screen').length
    const pinOpenRes = await fetch(`${status.httpUrl}/v1/floating/open`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({
        windowId: 'pin-abc123',
        entry: 'ui/floating.html?pinId=pin-abc123&w=320&h=240',
        query: { from: 'editor' },
        x: 220,
        y: 310,
        width: 320,
        height: 240,
        minWidth: 80,
        minHeight: 60,
        opacity: 0.92,
        alwaysOnTop: true,
        mode: 'panel',
        title: '桌面贴图',
      }),
    }).then((r) => r.json())
    assert.equal(pinOpenRes.ok, true)
    assert.equal(
      helperCalls.filter((c) => c.url === '/helper/capture/screen').length,
      captureCountBeforePin,
      'opening with windowId must skip preCapture',
    )
    const pinOpenCall = helperCalls.filter((c) => c.url === '/helper/floating/open').at(-1)
    assert.equal(pinOpenCall.body.windowId, 'pin-abc123')
    assert.equal(pinOpenCall.body.x, 220)
    assert.equal(pinOpenCall.body.y, 310)
    assert.equal(pinOpenCall.body.width, 320)
    assert.equal(pinOpenCall.body.height, 240)
    assert.equal(pinOpenCall.body.minWidth, 80)
    assert.equal(pinOpenCall.body.minHeight, 60)
    assert.equal(pinOpenCall.body.opacity, 0.92)
    const pinUrl = new URL(pinOpenCall.body.url)
    assert.equal(pinUrl.searchParams.get('pinId'), 'pin-abc123')
    assert.equal(pinUrl.searchParams.get('w'), '320')
    assert.equal(pinUrl.searchParams.get('h'), '240')
    assert.equal(pinUrl.searchParams.get('from'), 'editor')
    assert.equal(pinUrl.searchParams.get('floating'), '1')

    // Reject path traversal in floating entry
    const badEntry = await fetch(`${status.httpUrl}/v1/floating/open`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ windowId: 'pin-bad', entry: '../secrets.html' }),
    })
    assert.equal(badEntry.status, 400)

    // Resize, set-position, hide, show, close (single & closeAll)
    await fetch(`${status.httpUrl}/v1/floating/resize`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ windowId: 'pin-abc123', width: 400, height: 300, x: 250, y: 340, animate: false }),
    })
    const resizeCall = helperCalls.filter((c) => c.url === '/helper/floating/resize').at(-1)
    assert.deepEqual(resizeCall.body, {
      appId,
      windowId: 'pin-abc123',
      width: 400,
      height: 300,
      x: 250,
      y: 340,
      animate: false,
    })

    await fetch(`${status.httpUrl}/v1/floating/set-position`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ windowId: 'pin-abc123', x: 180, y: 260 }),
    })
    const posCall = helperCalls.filter((c) => c.url === '/helper/floating/set-position').at(-1)
    assert.deepEqual(posCall.body, { appId, windowId: 'pin-abc123', x: 180, y: 260 })

    await fetch(`${status.httpUrl}/v1/floating/hide`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ windowId: 'pin-abc123' }),
    })
    assert.deepEqual(helperCalls.filter((c) => c.url === '/helper/floating/hide').at(-1).body, {
      appId,
      windowId: 'pin-abc123',
    })

    await fetch(`${status.httpUrl}/v1/floating/show`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ windowId: 'pin-abc123', x: 180, y: 260, opacity: 0.85 }),
    })
    assert.deepEqual(helperCalls.filter((c) => c.url === '/helper/floating/show').at(-1).body, {
      appId,
      windowId: 'pin-abc123',
      x: 180,
      y: 260,
      opacity: 0.85,
    })

    await fetch(`${status.httpUrl}/v1/floating/close`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ windowId: 'pin-abc123' }),
    })
    assert.deepEqual(helperCalls.filter((c) => c.url === '/helper/floating/close').at(-1).body, {
      appId,
      windowId: 'pin-abc123',
    })

    await fetch(`${status.httpUrl}/v1/floating/close`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ closeAll: true }),
    })
    assert.deepEqual(helperCalls.filter((c) => c.url === '/helper/floating/close').at(-1).body, {
      appId,
      closeAll: true,
    })
  } finally {
    await bridge.stop()
    permissions.dispose()
    mockHelperServer.closeAllConnections?.()
    await new Promise((r) => mockHelperServer.close(r))
    dirs.cleanup()
  }
})

test('Cordis 4.3 unload: plugin fiber.dispose() settles immediately without self-deadlock when startup/helper I/O is in flight', async () => {
  const dirs = makeTempDirs()
  const rootCtx = new Context()
  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })

  // Simulate a hung Helper HTTP endpoint that NEVER responds unless aborted via AbortSignal
  let helperFetchStartedResolve
  const helperFetchStarted = new Promise((r) => {
    helperFetchStartedResolve = r
  })
  let helperFetchAborted = false
  const hangingFetch = (_url, init) => {
    helperFetchStartedResolve()
    return new Promise((_resolve, reject) => {
      const sig = init?.signal
      if (sig?.aborted) {
        helperFetchAborted = true
        reject(new Error('aborted'))
        return
      }
      sig?.addEventListener(
        'abort',
        () => {
          helperFetchAborted = true
          reject(new Error('aborted'))
        },
        { once: true },
      )
    })
  }

  const helperManager = new HelperManager({
    dataDir: dirs.dataDir,
    pluginRoot: PLUGIN_ROOT,
    mockControlBaseUrl: 'http://127.0.0.1:19999',
    mockToken: 'test-token',
    fetchImpl: hangingFetch,
  })

  try {
    let runtime
    let wsWaitPromise
    const pluginFiber = rootCtx.plugin({
      name: 'test-unload-no-deadlock',
      apply(ctx) {
        runtime = mountAppCenterServices(ctx, { registry, helperManager })
        const bootstrapAbort = new AbortController()
        const fiberSig = ctx.fiber?.signal
        const onFiberAbort = () => bootstrapAbort.abort()
        fiberSig?.addEventListener('abort', onFiberAbort, { once: true })

        // Start Bridge + hanging Helper hotkey sync + a long pending WS waiter
        void (async () => {
          await runtime.bridge.start(bootstrapAbort.signal)
          if (bootstrapAbort.signal.aborted) return
          await runtime.helperManager
            .syncHotkeys(
              [{ appId: 'demo', hotkeyId: 'toggle', accelerator: 'Alt+Space', action: 'toggle-floating' }],
              { signal: bootstrapAbort.signal },
            )
            .catch(() => {})
        })()

        wsWaitPromise = runtime.bridge.waitForAppWsClient('demo-app', 30_000)

        ctx.effect(() => async () => {
          fiberSig?.removeEventListener('abort', onFiberAbort)
          bootstrapAbort.abort()
          await runtime.dispose()
        }, 'test:lifecycle')
      },
    })

    await pluginFiber
    await Promise.race([
      helperFetchStarted,
      new Promise((_, reject) => setTimeout(() => reject(new Error('Helper fetch did not start')), 2_000)),
    ])
    assert.ok(runtime.bridge.getStatus()?.running, 'Bridge should be running before dispose')

    // Dispose MUST settle promptly (not deadlock in UNLOADING waiting on in-flight startup!)
    const startMs = Date.now()
    await Promise.race([
      pluginFiber.dispose(),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Cordis fiber.dispose() deadlocked in UNLOADING!')), 1_500),
      ),
    ])
    assert.ok(Date.now() - startMs < 1_500)
    assert.equal(helperFetchAborted, true, 'Hanging Helper fetch must be aborted on unload')
    assert.equal(runtime.bridge.getStatus(), null, 'Bridge must be stopped on unload')

    // Pending waitForAppWsClient must resolve false immediately on bridge.stop() instead of hanging 30s
    const wsConnected = await Promise.race([
      wsWaitPromise,
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('waitForAppWsClient hung after bridge.stop()')), 500),
      ),
    ])
    assert.equal(wsConnected, false)
  } finally {
    dirs.cleanup()
  }
})

test('Cordis 4.3 unload: real dsh-app-center plugin apply() mounts and disposes cleanly without stalling in UNLOADING', async () => {
  if (process.platform !== 'darwin') return
  const dirs = makeTempDirs()
  const prevDataDir = process.env.DSH_APP_CENTER_DIR
  const prevAppsDir = process.env.DSH_APP_CENTER_APPLICATIONS_DIR
  const prevDisableNative = process.env.DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL
  process.env.DSH_APP_CENTER_DIR = dirs.dataDir
  process.env.DSH_APP_CENTER_APPLICATIONS_DIR = dirs.applicationsDir
  process.env.DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL = '1'

  try {
    const { apply: applyPlugin } = await import('../../index.js')
    const rootCtx = new Context()
    const fiber = rootCtx.plugin({ name: 'dsh-app-center', apply: applyPlugin })
    await fiber
    // Dispose immediately while async bridge.start() / capabilities.syncAll() are still settling
    await Promise.race([
      fiber.dispose(),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Real dsh-app-center apply() deadlocked on immediate dispose!')), 2_000),
      ),
    ])
    // Also verify disposing after bridge has fully started settles cleanly
    const fiber2 = rootCtx.plugin({ name: 'dsh-app-center', apply: applyPlugin })
    await fiber2
    await new Promise((r) => setTimeout(r, 80))
    await Promise.race([
      fiber2.dispose(),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Real dsh-app-center apply() deadlocked after startup!')), 2_000),
      ),
    ])
    assert.equal(existsSync(join(dirs.dataDir, 'runtime.json')), false, 'runtime.json must be cleaned up on dispose')
  } finally {
    if (prevDataDir === undefined) delete process.env.DSH_APP_CENTER_DIR
    else process.env.DSH_APP_CENTER_DIR = prevDataDir
    if (prevAppsDir === undefined) delete process.env.DSH_APP_CENTER_APPLICATIONS_DIR
    else process.env.DSH_APP_CENTER_APPLICATIONS_DIR = prevAppsDir
    if (prevDisableNative === undefined) delete process.env.DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL
    else process.env.DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL = prevDisableNative
    dirs.cleanup()
  }
})

test('App Center Hub Agent: startHubChat (hidden:false, @mention + 6 samples injection), history CRUD, and hub-tier app_center_call (allowOtherApps || allowDsh)', async () => {
  const dirs = makeTempDirs()
  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })

  const createdSessions = []
  const dispatchedPrompts = []
  const renamedSessions = []
  let seq = 0

  const toolIncludes = []
  const mockTools = {
    include(provider) {
      toolIncludes.push(provider)
      return () => {
        const idx = toolIncludes.indexOf(provider)
        if (idx >= 0) toolIncludes.splice(idx, 1)
      }
    },
    get(name, scope) {
      for (const p of toolIncludes) {
        const found = p.get(name, scope)
        if (found) return found
      }
      return undefined
    },
  }

  const mockSessionController = {
    async create(req) {
      const id = `hub-sess-${++seq}`
      createdSessions.push({ id, ...req })
      return { sessionId: id }
    },
    async prompt(req) {
      dispatchedPrompts.push(req)
      return { ok: true }
    },
    async rename(req) {
      renamedSessions.push(req)
      return { ok: true }
    },
    async list() {
      return createdSessions.map((s) => ({
        id: s.id,
        cwd: s.cwd,
        agentPreset: s.agentPreset,
        running: true,
        updatedAt: Date.now(),
      }))
    },
    async state({ sessionId }) {
      return { running: true, sessionId, pendingInput: [] }
    },
  }

  const mockCtx = {
    sessionController: mockSessionController,
    tools: mockTools,
    presets: { list: () => [{ id: 'app-center-ordinary' }, { id: 'app-center-professional' }] },
    get(k) {
      return this[k]
    },
  }
  const cordisCtx = createCordisCtxWithMocks(mockCtx)
  cordisCtx.plugin(TypertRegistry)
  cordisCtx.provide('remoteAccess', { decide: () => ({ kind: 'allow' }) })
  cordisCtx.plugin(TypertGatewayService, {})
  const runtime = mountAppCenterServices(cordisCtx, {
    registry,
    skipCodesign: true,
  })
  const makePeer = (kind) => ({
    id: `peer-${kind}`,
    ctx: cordisCtx,
    principal: { kind },
    signal: new AbortController().signal,
    interactions: kind === 'owner' ? 'answer' : 'none',
    dispose: async () => {},
  })
  const ownerPeer = makePeer('owner')
  const viewerPeer = makePeer('share-viewer')
  const sig = new AbortController().signal

  try {
    await runtime.bridge.start()
    const gateway = cordisCtx.get('typertGateway')
    // Install knowledge-studio locally (allowOtherApps=true, allowDsh=false by default)
    await runtime.apps.installBuiltinApp({ builtinId: 'knowledge-studio', preferLocal: true })

    // 1. Validation & owner guard
    await assert.rejects(
      () =>
        gateway.invoke({
          namespace: 'appCenterBuilds',
          method: 'startHubChat',
          args: { request: { prompt: '   ' } },
          peer: ownerPeer,
        }),
      /enter a message/i,
    )
    await assert.rejects(
      () =>
        gateway.invoke({
          namespace: 'appCenterBuilds',
          method: 'startHubChat',
          args: { request: { prompt: 'hello' } },
          peer: viewerPeer,
        }),
      (err) => remoteErrorOf(err)?.code === 'app-center/forbidden',
    )

    // 2. Start Hub chat mentioning @knowledge-studio
    const hubRes = await gateway.invoke({
      namespace: 'appCenterBuilds',
      method: 'startHubChat',
      args: {
        request: {
          prompt: '帮我用 @随记 搜索最近关于 RAG 的笔记',
          mode: 'ordinary',
          mentionedAppIds: ['knowledge-studio'],
          skipSelfVerify: true,
        },
      },
      peer: ownerPeer,
    })
    assert.ok(hubRes.sessionId)
    assert.equal(hubRes.appId, '__app_center_hub__', 'Hub session must keep Hub appId so CreateStudio never misclassifies it as a build/iterate target')
    assert.equal(hubRes.cwd, registry.appsDir)

    // Wait a tick for async prompt dispatch
    await new Promise((r) => setTimeout(r, 20))
    assert.equal(dispatchedPrompts.length, 1)
    const promptText = dispatchedPrompts[0].content[0].text
    assert.ok(promptText.includes('knowledge-studio'), 'Hub prompt must inject @mentioned app details')
    assert.ok(promptText.includes('dsh-app-knowledge-studio'), 'Hub prompt must inject flagship sample path')
    assert.ok(promptText.includes('dsh-app-paper-reader'), 'Hub prompt must inject all 6 flagship samples')
    assert.ok(promptText.includes('app_center_call'), 'Hub prompt must document app_center_call')
    assert.ok(
      promptText.endsWith('【用户问题】\n帮我用 @随记 搜索最近关于 RAG 的笔记'),
      'Hub prompt must terminate with 【用户问题】 wrapper so UI user bubble unwraps cleanly without leaking system prompt',
    )
    const { stripSystemReminders } = await import('../../packages/dsh-app-ui/dist/index.js')
    assert.equal(
      stripSystemReminders(promptText, { unwrapUserWrapper: true }),
      '帮我用 @随记 搜索最近关于 RAG 的笔记',
      'stripSystemReminders must unwrap Hub initial prompt cleanly to only the user question',
    )

    // 3. Hub session MUST be visible (hidden: false) and NEVER in listHiddenSessionIds()
    const hidden = await runtime.builds.listHiddenSessionIds()
    assert.equal(hidden.sessionIds.includes(hubRes.sessionId), false, 'Hub session must NOT be hidden from DSH sidebar')

    // 4. Hub session appears in listHubSessions(), getState().hubSessions, and supports pin/rename/delete
    const listed1 = await runtime.builds.listHubSessions()
    assert.ok(listed1.sessions.some((s) => s.id === hubRes.sessionId))
    const stateSnap = await runtime.settings.getState()
    assert.ok(Array.isArray(stateSnap.hubSessions) && stateSnap.hubSessions.some((s) => s.id === hubRes.sessionId))

    const updated = await runtime.builds.updateHubSession({
      sessionId: hubRes.sessionId,
      title: 'RAG 笔记汇总',
      pinned: true,
    })
    assert.equal(updated.session?.title, 'RAG 笔记汇总')
    assert.equal(updated.session?.pinned, true)

    // 5. readVisualFile works for prototypes written inside appsDir during a hub session
    const protoDir = join(registry.appsDir, 'prototypes')
    mkdirSync(protoDir, { recursive: true })
    writeFileSync(join(protoDir, 'hub-sketch.html'), '<div>Hub Sketch</div>', 'utf8')
    const visual = await runtime.builds.readVisualFile({
      sessionId: hubRes.sessionId,
      visualPath: 'prototypes/hub-sketch.html',
    })
    assert.ok(visual.html.includes('Hub Sketch'))

    // 6. Hub-tier app_center_call authorization (allowOtherApps || allowDsh) vs external DSH (strict allowDsh)
    const externalScope = { id: 'external-normal-dsh-session' }
    assert.equal(
      mockTools.get('app_center_call', externalScope),
      undefined,
      'External normal DSH session must NOT see app_center_call when allowDsh is false',
    )

    const hubScope = { id: hubRes.sessionId }
    const hubTool = mockTools.get('app_center_call', hubScope)
    assert.ok(hubTool, 'App Center Hub session MUST see app_center_call when allowOtherApps is true')

    const presetHubTool = mockTools.get('app_center_call', { preset: 'app-center-ordinary' })
    assert.ok(presetHubTool, 'App Center preset scope MUST see app_center_call')

    // Delegated session MUST NEVER bypass allowDsh even if carrying an App Center preset
    registry.tagDelegatedSession('delegated-sess-1', 'knowledge-studio', {
      title: 'Delegated Research',
      cwd: dirs.dataDir,
      preset: 'app-center-ordinary',
    })
    assert.equal(
      mockTools.get('app_center_call', { id: 'delegated-sess-1', preset: 'app-center-ordinary' }),
      undefined,
      'Delegated session must NEVER inherit Hub inter-app privileges even if preset matches',
    )
    await assert.rejects(
      () =>
        hubTool.execute(
          { appId: 'knowledge-studio', action: 'searchNotes', input: { query: 'test' } },
          {
            agent: { id: 'delegated-sess-1', preset: 'app-center-ordinary' },
            callId: 'del-c1',
            name: 'app_center_call',
            arguments: {},
            signal: sig,
          },
        ),
      /disabled for DSH Agent calls/i,
    )

    // Per-app build/iterate session remains strictly isolated EVEN when scope carries preset: 'app-center-ordinary'
    registry.tagSession('iterate-sess-1', 'knowledge-studio', 'build', 'app-center-ordinary', {
      hidden: false,
    })
    assert.equal(
      mockTools.get('app_center_call', { id: 'iterate-sess-1', preset: 'app-center-ordinary' }),
      undefined,
      'Per-app build session must stay isolated even if preset matches app-center-ordinary',
    )

    // Execute searchNotes via Hub scope -> succeeds!
    const callOut = await hubTool.execute(
      { appId: 'knowledge-studio', action: 'searchNotes', input: { query: 'test' } },
      { agent: hubScope, callId: 'hub-c1', name: 'app_center_call', arguments: {}, signal: sig },
    )
    assert.equal(callOut.ok, true)
    assert.equal(callOut.appId, 'knowledge-studio')
    assert.equal(callOut.action, 'searchNotes')

    // External normal DSH scope attempting execute -> rejected!
    await assert.rejects(
      () =>
        hubTool.execute(
          { appId: 'knowledge-studio', action: 'searchNotes', input: { query: 'test' } },
          { agent: externalScope, callId: 'ext-c1', name: 'app_center_call', arguments: {}, signal: sig },
        ),
      /disabled for DSH Agent calls/i,
    )

    // Disable allowOtherApps as well -> Hub scope must now also be blocked!
    await runtime.capabilitiesService.updatePolicy({
      appId: 'knowledge-studio',
      actions: { searchNotes: { allowOtherApps: false, allowDsh: false } },
    })
    await assert.rejects(
      () =>
        hubTool.execute(
          { appId: 'knowledge-studio', action: 'searchNotes', input: { query: 'test' } },
          { agent: hubScope, callId: 'hub-c2', name: 'app_center_call', arguments: {}, signal: sig },
        ),
      /disabled for App Center Hub and DSH calls/i,
    )

    // 7. Delete hub session removes tag cleanly
    const delRes = await runtime.builds.deleteHubSession({ sessionId: hubRes.sessionId })
    assert.equal(delRes.deleted, true)
    const listedAfter = await runtime.builds.listHubSessions()
    assert.equal(listedAfter.sessions.some((s) => s.id === hubRes.sessionId), false)
  } finally {
    await runtime.dispose()
    dirs.cleanup()
  }
})

test('Official 6 Flagship Apps 3-tier install: pluginManager first, graceful fallback to local repo when pluginManager fails', async () => {
  const dirs = makeTempDirs()
  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })

  const installedBundleSpecs = []
  let failPluginManager = false
  let runtimeRef = null

  const mockPluginManager = {
    async installBundle(spec) {
      installedBundleSpecs.push(spec)
      if (failPluginManager) {
        throw new Error('offline: registry unavailable')
      }
      // Simulate DSH loading dsh-app-live-island plugin which calls appCenter.registerAppPlugin
      const upstreamDir = join(PLUGIN_ROOT, 'packages', 'apps', 'dsh-app-live-island', 'app')
      const m = JSON.parse(readFileSync(join(upstreamDir, 'app.json'), 'utf8'))
      await runtimeRef.appCenter.registerAppPlugin({
        packageName: 'dsh-app-live-island',
        appId: 'live-island',
        upstreamDir,
        version: m.version,
        name: m.name,
      })
    },
  }

  const mockCtx = {
    pluginManager: mockPluginManager,
    get(k) {
      return this[k]
    },
  }
  const cordisCtx = createCordisCtxWithMocks(mockCtx)
  const runtime = mountAppCenterServices(cordisCtx, {
    registry,
    skipCodesign: true,
  })
  runtimeRef = runtime

  try {
    // Catalog lists all 7 official flagship apps with packageName populated
    const catalog = await runtime.apps.listBuiltinApps()
    assert.equal(catalog.builtins.length, 7)
    const liveIsland = catalog.builtins.find((b) => b.id === 'live-island')
    assert.equal(liveIsland?.packageName, 'dsh-app-live-island')
    const audioNotes = catalog.builtins.find((b) => b.id === 'audio-notes')
    assert.equal(audioNotes?.packageName, 'dsh-app-audio-notes')

    // Tier 1: pluginManager.installBundle succeeds
    const tier1Res = await runtime.apps.installBuiltinApp({ builtinId: 'live-island' })
    assert.deepEqual(installedBundleSpecs, ['dsh-app-live-island'])
    assert.equal(tier1Res.app.id, 'live-island')
    assert.equal(tier1Res.app.source?.kind, 'npm')

    // Tier 1 update on an ALREADY npm-installed app waits for updatedAt change (not instant false-positive)
    let delayedUpdateRegistered = false
    const origInstallBundle = mockPluginManager.installBundle
    mockPluginManager.installBundle = async (spec) => {
      installedBundleSpecs.push(spec)
      setTimeout(() => {
        const cur = registry.readManifest('live-island')
        if (cur) {
          registry.writeManifest('live-island', {
            ...cur,
            updatedAt: new Date(Date.now() + 5000).toISOString(),
          })
          delayedUpdateRegistered = true
        }
      }, 200)
    }
    const tier1UpdateRes = await runtime.apps.installBuiltinApp({
      builtinId: 'live-island',
      overwrite: true,
    })
    assert.equal(delayedUpdateRegistered, true, 'Tier-1 update must wait for actual manifest update instead of short-circuiting on existing source.kind===npm')
    assert.equal(tier1UpdateRes.app.id, 'live-island')
    mockPluginManager.installBundle = origInstallBundle

    // Tier 1 throws -> gracefully falls back to Tier 3 local repo copy without failing
    failPluginManager = true
    const fallbackRes = await runtime.apps.installBuiltinApp({
      builtinId: 'live-island',
      overwrite: true,
    })
    assert.equal(installedBundleSpecs.length, 3)
    assert.equal(fallbackRes.app.id, 'live-island')
    assert.equal(fallbackRes.app.source?.kind, 'builtin')
  } finally {
    await runtime.dispose()
    dirs.cleanup()
  }
})

test('Zero-wait React + TSX + dsh-app-center-ui scaffold (and pure .ts compatibility) passes npm run check with zero local node_modules', async () => {
  const dirs = makeTempDirs()
  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })

  try {
    // 1. Default createDraftApp scaffolds React + TSX + dsh-app-center-ui and passes --check with ZERO local node_modules
    const draft = registry.createDraftApp({ idea: 'React UI Starter Test', name: 'ReactStarter' })
    const tsconfig = JSON.parse(readFileSync(join(draft.appDir, 'tsconfig.json'), 'utf8'))
    assert.equal(tsconfig.compilerOptions?.jsx, 'react-jsx')
    assert.ok(existsSync(join(draft.appDir, 'src', 'App.tsx')))
    assert.ok(existsSync(join(draft.appDir, 'src', 'main.ts')))
    assert.ok(existsSync(join(draft.appDir, 'src', 'css.d.ts')))
    assert.equal(existsSync(join(draft.appDir, 'node_modules')), false, 'must build without local node_modules')

    const check1 = spawnSync(process.execPath, [join(draft.appDir, 'scripts', 'build.mjs'), '--check'], {
      cwd: draft.appDir,
      encoding: 'utf8',
      timeout: 30_000,
    })
    assert.equal(check1.status, 0, `Default React scaffold --check failed: ${check1.stderr || check1.stdout}`)
    assert.ok(existsSync(join(draft.appDir, 'ui', 'dist', 'main.js')))
    assert.ok(existsSync(join(draft.appDir, 'ui', 'dist', 'main.css')))
    assert.equal(existsSync(join(draft.appDir, '.tsconfig.dsh-check.json')), false, 'transient tsconfig must be cleaned up')

    // 2. Writing src/main.tsx directly (like 随记) takes priority over src/main.ts and uses React + lucide-react + dsh-app-center-ui
    writeFileSync(
      join(draft.appDir, 'src', 'main.tsx'),
      [
        "import React from 'react'",
        "import { createRoot } from 'react-dom/client'",
        "import { Sparkles } from 'lucide-react'",
        "import { ChatComposer, initUnifiedTopbar } from 'dsh-app-center-ui'",
        "import 'dsh-app-center-ui/styles.css'",
        'initUnifiedTopbar({ height: 44 })',
        'function Demo() {',
        '  return <div><Sparkles size={14} /><ChatComposer variant="hero" onSend={() => {}} /></div>',
        '}',
        "const el = document.getElementById('root')",
        'if (el) createRoot(el).render(<Demo />)',
      ].join('\n') + '\n',
      'utf8',
    )
    const check2 = spawnSync(process.execPath, [join(draft.appDir, 'scripts', 'build.mjs'), '--check'], {
      cwd: draft.appDir,
      encoding: 'utf8',
      timeout: 30_000,
    })
    assert.equal(check2.status, 0, `Custom src/main.tsx --check failed: ${check2.stderr || check2.stdout}`)
    assert.ok((check2.stdout || '').includes('src/main.tsx'), 'build.mjs must prefer src/main.tsx over src/main.ts')

    // 3. Pure TypeScript app (no React) continues to pass --check seamlessly
    rmSync(join(draft.appDir, 'src', 'main.tsx'), { force: true })
    rmSync(join(draft.appDir, 'src', 'App.tsx'), { force: true })
    writeFileSync(
      join(draft.appDir, 'src', 'main.ts'),
      "const el = document.getElementById('root')\nif (el) el.textContent = 'Pure TS OK'\nexport {}\n",
      'utf8',
    )
    const check3 = spawnSync(process.execPath, [join(draft.appDir, 'scripts', 'build.mjs'), '--check'], {
      cwd: draft.appDir,
      encoding: 'utf8',
      timeout: 30_000,
    })
    assert.equal(check3.status, 0, `Pure TS --check failed: ${check3.stderr || check3.stdout}`)
    assert.ok((check3.stdout || '').includes('src/main.ts'))

    // 4. Cold-machine shared-deps resolution (no .bin/tsc, stripped pluginRoot) + concurrent --check safety + init-app CSS
    const wbDir = join(dirs.dataDir, 'wb-init-test')
    const initRes = spawnSync(
      process.execPath,
      [
        join(PLUGIN_ROOT, 'skills', 'dsh-app-builder', 'scripts', 'init-app.mjs'),
        '--app-dir',
        wbDir,
        '--archetype',
        'workbench',
        '--name',
        'WBStarter',
        '--no-git',
      ],
      { cwd: PLUGIN_ROOT, encoding: 'utf8', timeout: 30_000 },
    )
    assert.equal(initRes.status, 0, `init-app workbench failed: ${initRes.stderr || initRes.stdout}`)
    const wbCss = readFileSync(join(wbDir, 'ui', 'styles.css'), 'utf8')
    assert.ok(wbCss.includes('.app-desc') && wbCss.includes('.reply-card'), 'init-app workbench styles.css must style App.tsx starter classes')

    const fakePluginRoot = join(dirs.dataDir, 'stripped-plugin')
    mkdirSync(fakePluginRoot, { recursive: true })
    writeFileSync(join(fakePluginRoot, 'package.json'), JSON.stringify({ name: 'dsh-app-center', version: '0.10.4' }))
    const fakeSharedDeps = join(dirs.dataDir, 'shared-deps')
    mkdirSync(join(fakeSharedDeps, 'node_modules', '@types'), { recursive: true })
    writeFileSync(join(fakeSharedDeps, 'package.json'), JSON.stringify({ name: 'shared-deps', private: true, type: 'module' }))
    const repoNM = join(PLUGIN_ROOT, 'node_modules')
    for (const pkg of ['react', 'react-dom', 'lucide-react', 'esbuild', 'typescript']) {
      symlinkSync(join(repoNM, pkg), join(fakeSharedDeps, 'node_modules', pkg))
    }
    for (const tp of ['react', 'react-dom']) {
      symlinkSync(join(repoNM, '@types', tp), join(fakeSharedDeps, 'node_modules', '@types', tp))
    }
    symlinkSync(join(PLUGIN_ROOT, 'packages', 'dsh-app-ui'), join(fakeSharedDeps, 'node_modules', 'dsh-app-center-ui'))

    // Intentionally omit node_modules/.bin/tsc to verify typescript/bin/tsc fallback + run 2 concurrent checks!
    const buildPath = join(wbDir, 'scripts', 'build.mjs')
    const strippedEnv = {
      ...process.env,
      DSH_APP_CENTER_PLUGIN_ROOT: fakePluginRoot,
      DSH_APP_CENTER_DEPS_DIR: fakeSharedDeps,
    }
    const runAsyncCheck = () =>
      new Promise((resolvePromise) => {
        const child = spawn(process.execPath, [buildPath, '--check'], {
          cwd: wbDir,
          env: strippedEnv,
          stdio: ['ignore', 'pipe', 'pipe'],
        })
        let stderr = ''
        child.stderr.on('data', (d) => { stderr += String(d) })
        child.on('close', (code) => resolvePromise({ code, stderr }))
      })
    const [c1, c2] = await Promise.all([runAsyncCheck(), runAsyncCheck()])
    assert.equal(c1.code, 0, `Concurrent cold-machine check #1 failed: ${c1.stderr}`)
    assert.equal(c2.code, 0, `Concurrent cold-machine check #2 failed: ${c2.stderr}`)
    const leftoverTemps = readdirSync(wbDir).filter((f) => f.startsWith('.tsconfig.dsh-check'))
    assert.deepEqual(leftoverTemps, [], 'All PID-scoped transient tsconfigs must be cleaned up')
  } finally {
    dirs.cleanup()
  }
})

test('Hub triggers: extractMentionedAppIds avoids prefix collisions & email false positives, and slash commands localize to en/zh', async () => {
  const esbuild = createRequire(join(PLUGIN_ROOT, 'package.json'))('esbuild')
  const tmpDir = mkdtempSync(join(tmpdir(), 'dsh-hub-triggers-test-'))
  try {
    const outPath = join(tmpDir, 'hub-triggers.mjs')
    await esbuild.build({
      entryPoints: [join(PLUGIN_ROOT, 'src', 'client', 'hub-triggers.ts')],
      outfile: outPath,
      bundle: true,
      format: 'esm',
      platform: 'browser',
      absWorkingDir: PLUGIN_ROOT,
    })
    const mod = await import(pathToFileURL(outPath).href)
    const apps = [
      { id: 'note', name: '随记', description: '笔记', exposedActions: [] },
      { id: 'note-pro', name: '随记助手', description: '增强版', exposedActions: [] },
      { id: 'paper-reader', name: '论文阅读', description: '论文', exposedActions: [] },
    ]

    // Prefix collision: @随记助手 must ONLY match note-pro, NEVER note
    assert.deepEqual(
      mod.extractMentionedAppIds('请帮我用 @随记助手 搜索资料', [], apps),
      ['note-pro'],
    )
    // Both explicitly mentioned
    assert.deepEqual(
      mod.extractMentionedAppIds('把 @随记 和 @随记助手 的内容合并', [], apps).sort(),
      ['note', 'note-pro'],
    )
    // Email address must NOT false-match @note
    assert.deepEqual(
      mod.extractMentionedAppIds('发邮件到 alice@note.example.com', [], apps),
      [],
    )
    // Chip attachment + text mention deduplication
    assert.deepEqual(
      mod.extractMentionedAppIds('参考 @paper-reader 总结', [{ id: 'app:note', label: '@随记' }], apps).sort(),
      ['note', 'paper-reader'],
    )

    // Localized slash command insertText (zh vs en)
    const zhTriggers = mod.buildAppCenterHubTriggers({
      apps,
      t: (k) => (k === 'cancel' ? '取消' : k),
    })
    const enTriggers = mod.buildAppCenterHubTriggers({
      apps,
      t: (k) => (k === 'cancel' ? 'Cancel' : k),
    })
    const zhSlash = zhTriggers.find((tr) => tr.char === '/')
    const enSlash = enTriggers.find((tr) => tr.char === '/')
    assert.equal(zhSlash.items.find((i) => i.id === 'hub-cmd-new')?.insertText, '/新建 ')
    assert.equal(enSlash.items.find((i) => i.id === 'hub-cmd-new')?.insertText, '/new ')
  } finally {
    rmSync(tmpDir, { recursive: true, force: true })
  }
})

test('Hub disk-scaffolded APP auto-discovery: getCreationPromptStatus & getState sync new apps, capabilities, skills, hotkeys, and emit apps-changed once', async () => {
  const dirs = makeTempDirs()
  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })

  let skillInvalidations = 0
  let toolNotifyCount = 0
  const mockSkills = {
    registerProvider(factory) {
      factory({
        invalidate() {
          skillInvalidations += 1
        },
      })
      return () => {}
    },
  }
  const mockTools = {
    include() {
      return () => {}
    },
    notifyChange() {
      toolNotifyCount += 1
    },
  }
  const sessions = new Map()
  const mockSessionController = {
    async create({ cwd, agentPreset }) {
      const id = `hub-disk-sess-${sessions.size + 1}`
      sessions.set(id, { id, cwd, agentPreset, running: true, messages: [] })
      return { sessionId: id }
    },
    async prompt({ sessionId, content }) {
      const rec = sessions.get(sessionId)
      if (rec) rec.promptText = content?.[0]?.text ?? ''
    },
    async state({ sessionId }) {
      const rec = sessions.get(sessionId)
      return { running: Boolean(rec?.running) }
    },
    async list() {
      return [...sessions.values()]
    },
    async messages() {
      return { messages: [] }
    },
  }

  const mockCtx = {
    skills: mockSkills,
    tools: mockTools,
    sessionController: mockSessionController,
    get(k) {
      return this[k]
    },
  }
  const cordisCtx = createCordisCtxWithMocks(mockCtx)
  const runtime = mountAppCenterServices(cordisCtx, {
    registry,
    skipCodesign: true,
  })

  const observedEvents = []
  const eventsAbort = new AbortController()
  const eventsPump = (async () => {
    for await (const ev of runtime.events.subscribe(eventsAbort.signal)) {
      observedEvents.push(ev)
    }
  })()

  try {
    // Wait for initial startup syncAll to finish
    await runtime.capabilities.syncAll()
    const baseSkillInvalidations = skillInvalidations
    const baseToolNotifies = toolNotifyCount

    // 1. Start a Hub chat and verify initial prompt uses DSHApp.capabilities.invoke (NOT .call)
    const hubRes = await runtime.builds.startHubChat({
      prompt: '帮我新建一个跨应用效率工具',
      mode: 'ordinary',
    })
    const createdSess = sessions.get(hubRes.sessionId)
    assert.ok(
      createdSess.promptText.includes('DSHApp.capabilities.invoke('),
      'Hub initial prompt must reference DSHApp.capabilities.invoke(',
    )
    assert.equal(
      createdSess.promptText.includes('DSHApp.capabilities.call('),
      false,
      'Hub initial prompt must NEVER reference non-existent DSHApp.capabilities.call(',
    )

    // 2. Simulate Hub Agent scaffolding a new APP directly onto disk via init-app.mjs
    const newAppId = 'hub-fresh-app'
    const newAppDir = join(registry.appsDir, newAppId)
    const initRes = spawnSync(
      process.execPath,
      [
        join(PLUGIN_ROOT, 'skills', 'dsh-app-builder', 'scripts', 'init-app.mjs'),
        '--app-dir',
        newAppDir,
        '--archetype',
        'workbench',
        '--name',
        'Hub Fresh App',
        '--no-git',
      ],
      { cwd: PLUGIN_ROOT, encoding: 'utf8', timeout: 30_000 },
    )
    assert.equal(initRes.status, 0, `init-app.mjs failed: ${initRes.stderr || initRes.stdout}`)

    // Add a capability action & default hotkey directly to app.json on disk (as Hub Agent would)
    const manifestPath = join(newAppDir, 'app.json')
    const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
    manifest.runtime = {
      ...manifest.runtime,
      hotkeys: [
        {
          id: 'hub-fresh-toggle',
          shortcut: 'Alt+Shift+H',
          action: 'toggle-floating',
          label: '打开 Hub Fresh App',
        },
      ],
    }
    manifest.provides = {
      actions: [
        {
          name: 'pingFresh',
          title: '健康探测',
          description: '返回应用状态',
          mode: 'headless',
          handler: 'handlers/ping.mjs',
          readOnly: true,
          allowOtherApps: true,
          allowDsh: false,
          allowPlugins: true,
          inputSchema: { type: 'object', properties: {}, additionalProperties: false },
        },
      ],
    }
    writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8')

    // 3. Poll getCreationPromptStatus -> must discover new disk app, invalidate skills/tools, register hotkey, and emit apps-changed ONCE
    observedEvents.length = 0
    const status1 = await runtime.builds.getCreationPromptStatus({ sessionId: hubRes.sessionId })
    await new Promise((r) => setTimeout(r, 15))
    assert.equal(status1.running, true)
    assert.ok(
      observedEvents.some((e) => e.type === 'apps-changed' && e.reason === 'disk-discovered'),
      'getCreationPromptStatus must emit apps-changed when a new app appears on disk',
    )
    assert.ok(skillInvalidations > baseSkillInvalidations, 'skills catalog must invalidate on disk-discovered app')
    assert.ok(toolNotifyCount > baseToolNotifies, 'tools service must notifyChange on disk-discovered app')
    assert.ok(
      runtime.capabilities.listRegisteredSkillNames().includes('dsh-app-hub-fresh-app'),
      'dynamic skill for newly scaffolded app must be registered immediately',
    )
    assert.ok(
      registry.listHotkeys().some((h) => h.id === `${newAppId}:hub-fresh-toggle` && h.appId === newAppId),
      'default hotkey for newly scaffolded app must be registered automatically',
    )

    // 4. Subsequent poll with NO further disk changes must NOT spam duplicate apps-changed events
    observedEvents.length = 0
    await runtime.builds.getCreationPromptStatus({ sessionId: hubRes.sessionId })
    await new Promise((r) => setTimeout(r, 15))
    assert.equal(
      observedEvents.filter((e) => e.type === 'apps-changed').length,
      0,
      'unchanged disk state must not re-emit apps-changed',
    )

    // 4b. Editing app.json action description/inputSchema/allowDsh WITHOUT changing updatedAt MUST still be detected
    observedEvents.length = 0
    const beforeFieldEditInvalidations = skillInvalidations
    const editedManifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
    editedManifest.description = 'Updated description without touching updatedAt'
    editedManifest.provides.actions[0].description = 'Updated health probe description'
    editedManifest.provides.actions[0].allowDsh = true
    editedManifest.provides.actions[0].inputSchema = {
      type: 'object',
      properties: { verbose: { type: 'boolean' } },
      additionalProperties: false,
    }
    writeFileSync(manifestPath, JSON.stringify(editedManifest, null, 2) + '\n', 'utf8')
    await runtime.builds.getCreationPromptStatus({ sessionId: hubRes.sessionId })
    await new Promise((r) => setTimeout(r, 15))
    assert.ok(
      skillInvalidations > beforeFieldEditInvalidations,
      'editing action description/schema/policy without bumping updatedAt must still invalidate skills catalog',
    )
    assert.ok(
      observedEvents.some((e) => e.type === 'apps-changed' && e.reason === 'disk-discovered'),
      'editing manifest fields on disk must emit apps-changed once',
    )

    // 5. Simulate another app written directly on disk (bypassing getCreationPromptStatus) -> getState() & listCatalog() immediately discover it and emit apps-changed once
    const secondAppId = 'hub-second-app'
    const secondDir = join(registry.appsDir, secondAppId)
    mkdirSync(secondDir, { recursive: true })
    writeFileSync(
      join(secondDir, 'app.json'),
      JSON.stringify(
        {
          schemaVersion: 2,
          id: secondAppId,
          name: 'Second Fresh App',
          description: 'Created directly on disk',
          version: '0.1.0',
          icon: 'icon.svg',
          displayMode: 'sidebar',
          hasMainView: true,
          runtime: {
            type: 'native-shell',
            entry: 'ui/index.html',
            hotkeys: [
              {
                id: 'second-toggle',
                shortcut: 'Alt+Shift+J',
                action: 'toggle-floating',
                label: '打开 Second Fresh App',
              },
            ],
          },
          capabilities: { agent: true },
          provides: {
            actions: [
              {
                name: 'echo',
                title: '回显',
                description: '回显文本',
                mode: 'headless',
                handler: 'handlers/echo.mjs',
                readOnly: true,
                allowOtherApps: true,
                allowDsh: false,
                allowPlugins: true,
                inputSchema: { type: 'object', properties: {}, additionalProperties: false },
              },
            ],
          },
        },
        null,
        2,
      ) + '\n',
      'utf8',
    )
    observedEvents.length = 0
    const beforeStateInvalidations = skillInvalidations
    const stateSnap = await runtime.settings.getState()
    await new Promise((r) => setTimeout(r, 15))
    assert.ok(stateSnap.apps.some((a) => a.id === newAppId && a.displayMode === 'sidebar'))
    assert.ok(stateSnap.apps.some((a) => a.id === secondAppId && a.displayMode === 'sidebar'))
    assert.ok(
      stateSnap.exposedCapabilities.some((c) => c.appId === secondAppId && c.action === 'echo'),
      'getState() must expose capabilities of disk-discovered apps immediately',
    )
    assert.ok(skillInvalidations > beforeStateInvalidations, 'getState() must invalidate skills catalog for newly discovered disk app')
    assert.ok(
      observedEvents.some((e) => e.type === 'apps-changed' && e.reason === 'disk-discovered'),
      'getState() must emit apps-changed when discovering a new disk app',
    )
    assert.ok(
      observedEvents.some((e) => e.type === 'hotkeys-changed'),
      'getState() must emit hotkeys-changed when a disk-discovered app introduces a default hotkey',
    )
    assert.ok(
      registry.listHotkeys().some((h) => h.appId === secondAppId),
      'second disk app hotkey must be registered',
    )
    // Subsequent listApps() with no disk change must NOT re-emit apps-changed (no loop)
    observedEvents.length = 0
    await runtime.apps.listApps()
    await new Promise((r) => setTimeout(r, 15))
    assert.equal(
      observedEvents.filter((e) => e.type === 'apps-changed').length,
      0,
      'follow-up listApps() after getState() must not re-emit apps-changed',
    )

    // 6. Removing disk directory is also reconciled cleanly on next getState() AND prunes orphaned hotkeys
    observedEvents.length = 0
    rmSync(secondDir, { recursive: true, force: true })
    const stateAfterRemove = await runtime.settings.getState()
    await new Promise((r) => setTimeout(r, 15))
    assert.equal(stateAfterRemove.apps.some((a) => a.id === secondAppId), false)
    assert.equal(
      runtime.capabilities.listRegisteredSkillNames().includes('dsh-app-hub-second-app'),
      false,
    )
    assert.equal(
      registry.listHotkeys().some((h) => h.appId === secondAppId),
      false,
      'removing an app directory from disk must prune its orphaned hotkeys from state.json',
    )
    assert.ok(
      observedEvents.some((e) => e.type === 'hotkeys-changed'),
      'pruning hotkeys of a disk-removed app must emit hotkeys-changed',
    )
  } finally {
    eventsAbort.abort()
    await eventsPump
    await runtime.dispose()
    dirs.cleanup()
  }
})

test('listBuiltinApps hasUpdate accurately distinguishes up-to-date, newer local, user-created, and outdated versions', () => {
  const dirs = makeTempDirs()
  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  try {
    // 1. Fresh install from local repo -> exact latest version => hasUpdate MUST be false
    installBuiltinApp(registry, 'flow-pilot', {
      displayMode: 'sidebar',
      shellBinaryPath: join(PLUGIN_ROOT, 'native/bin/dsh-app-shell'),
      skipCodesign: true,
    })
    const catFresh = listBuiltinApps(registry)
    const fpFresh = catFresh.find((b) => b.id === 'flow-pilot')
    assert.ok(fpFresh)
    assert.equal(fpFresh.installed, true)
    assert.equal(fpFresh.hasUpdate, false, 'freshly installed latest builtin must not report hasUpdate')

    // 2. Local installed version is NEWER than bundled version (even if packageName/settings stripped) => hasUpdate MUST be false
    const fpCur = registry.readManifest('flow-pilot')
    assert.ok(fpCur)
    const { packageName: _p, settings: _s, ...fpStripped } = fpCur
    registry.writeManifest('flow-pilot', {
      ...fpStripped,
      version: '9.9.9',
    })
    const fpNewer = listBuiltinApps(registry).find((b) => b.id === 'flow-pilot')
    assert.equal(fpNewer?.hasUpdate, false, 'newer local version must never trigger hasUpdate via missingBundledMeta')

    // 3. User-created app with same version but no packageName => hasUpdate MUST be false
    registry.writeManifest('flow-pilot', {
      ...fpStripped,
      version: fpFresh.version,
      source: { kind: 'created', installedAt: new Date().toISOString() },
    })
    const fpCreated = listBuiltinApps(registry).find((b) => b.id === 'flow-pilot')
    assert.equal(fpCreated?.hasUpdate, false, 'user-created app at same version must not trigger missingBundledMeta update')

    // 4. Genuine older installed version => hasUpdate MUST be true
    registry.writeManifest('flow-pilot', {
      ...fpCur,
      version: '1.0.0',
    })
    const fpOutdated = listBuiltinApps(registry).find((b) => b.id === 'flow-pilot')
    assert.equal(fpOutdated?.hasUpdate, true, 'genuinely older installed version must report hasUpdate: true')
  } finally {
    dirs.cleanup()
  }
})

test('SmartRecommendations: dynamically builds cross-app combos, custom app actions, modify seeds, and 6 starters in zh/en', async () => {
  const esbuild = createRequire(join(PLUGIN_ROOT, 'package.json'))('esbuild')
  const tmpDir = mkdtempSync(join(tmpdir(), 'dsh-smart-recs-test-'))
  try {
    const recsOut = join(tmpDir, 'smart-recs.mjs')
    const localeOut = join(tmpDir, 'locale.mjs')
    await Promise.all([
      esbuild.build({
        entryPoints: [join(PLUGIN_ROOT, 'src', 'client', 'SmartRecommendations.tsx')],
        outfile: recsOut,
        bundle: true,
        format: 'esm',
        platform: 'browser',
        absWorkingDir: PLUGIN_ROOT,
      }),
      esbuild.build({
        entryPoints: [join(PLUGIN_ROOT, 'src', 'client', 'locale.ts')],
        outfile: localeOut,
        bundle: true,
        format: 'esm',
        platform: 'browser',
        absWorkingDir: PLUGIN_ROOT,
      }),
    ])
    const { buildSmartRecommendations } = await import(pathToFileURL(recsOut).href)
    const { zh, en } = await import(pathToFileURL(localeOut).href)
    const tZh = (k) => zh[k] ?? k
    const tEn = (k) => en[k] ?? k

    // 1. Empty installed apps -> zero compose/modify, 6 clean building-block starters
    const emptyRecs = buildSmartRecommendations([], tZh)
    assert.equal(emptyRecs.compose.length, 0)
    assert.equal(emptyRecs.modify.length, 0)
    assert.equal(emptyRecs.build.length, 6)
    for (const item of emptyRecs.build) {
      assert.equal(item.chips.length, 0)
      assert.ok(item.title.length > 0 && !item.title.includes('{'))
      assert.ok(item.prompt.length > 10 && !item.prompt.includes('{'))
    }

    // 2. Installed flagship + custom app -> cross-app combos + action calls + modify items with @APP chips
    const apps = [
      { id: 'knowledge-studio', name: '随记', description: '笔记', exposedActions: [{ name: 'saveNote', title: '保存笔记', description: '保存笔记到随记' }] },
      { id: 'paper-reader', name: '论文阅读', description: '论文', exposedActions: [{ name: 'searchPapers', title: '检索论文', description: '按关键词检索论文' }] },
      { id: 'custom-crm', name: '客户助手', description: '跟进客户', exposedActions: [{ name: 'syncLeads', title: '同步线索', description: '汇总最新客户线索' }] },
    ]
    const zhRecs = buildSmartRecommendations(apps, tZh)
    assert.ok(zhRecs.compose.some((i) => i.id === 'combo-paper-notes'))
    const paperNotes = zhRecs.compose.find((i) => i.id === 'combo-paper-notes')
    assert.deepEqual(
      paperNotes.chips.map((c) => c.id).sort(),
      ['app:knowledge-studio', 'app:paper-reader'],
    )
    assert.ok(zhRecs.compose.some((i) => i.id === 'call-custom-crm-syncLeads'))
    assert.ok(zhRecs.modify.some((i) => i.id === 'mod-knowledge-studio' && i.prompt.startsWith('/修改 ')))
    assert.ok(zhRecs.modify.some((i) => i.id === 'mod-generic-custom-crm' && i.chips[0]?.id === 'app:custom-crm'))

    // 3. All 6 flagship apps + custom app -> custom app MUST still appear in modify (never starved)
    const fullApps = [
      { id: 'knowledge-studio', name: '随记', description: '笔记' },
      { id: 'paper-reader', name: '论文阅读', description: '论文' },
      { id: 'snap-pilot', name: '智能截图', description: '截图' },
      { id: 'flow-pilot', name: '智流', description: '流程' },
      { id: 'rehearsal-coach', name: '实战演练', description: '演练' },
      { id: 'live-island', name: '执行悬浮窗', description: '悬浮窗' },
      { id: 'my-custom-tool', name: '我的自定义工具', description: '自建工具' },
    ]
    const fullZhRecs = buildSmartRecommendations(fullApps, tZh)
    assert.ok(
      fullZhRecs.modify.some((i) => i.id === 'mod-generic-my-custom-tool' && i.chips[0]?.id === 'app:my-custom-tool'),
      'custom user app must appear in modify recommendations even when all 6 flagship apps are installed',
    )
    assert.equal(fullZhRecs.modify.length, 6)

    // 4. English localization check — zero uninterpolated placeholders
    const enRecs = buildSmartRecommendations(fullApps, tEn)
    for (const list of [enRecs.compose, enRecs.modify, enRecs.build]) {
      for (const item of list) {
        assert.ok(!/\{\w+\}/.test(item.title), `Uninterpolated placeholder in EN title: ${item.title}`)
        assert.ok(!/\{\w+\}/.test(item.description), `Uninterpolated placeholder in EN desc: ${item.description}`)
        assert.ok(!/\{\w+\}/.test(item.prompt), `Uninterpolated placeholder in EN prompt: ${item.prompt}`)
      }
    }
    assert.ok(enRecs.modify.some((i) => i.prompt.startsWith('/edit ')))

    // 5. Trigger button state transitions (`computeTriggerButtonUpdate`)
    const triggersOut = join(tmpDir, 'hub-triggers.mjs')
    await esbuild.build({
      entryPoints: [join(PLUGIN_ROOT, 'src', 'client', 'hub-triggers.ts')],
      outfile: triggersOut,
      bundle: true,
      format: 'esm',
      platform: 'browser',
      absWorkingDir: PLUGIN_ROOT,
    })
    const { computeTriggerButtonUpdate } = await import(pathToFileURL(triggersOut).href)

    // Empty -> insert '@'
    assert.deepEqual(computeTriggerButtonUpdate('', 0, 0, '@', false), {
      action: 'open',
      text: '@',
      caret: 1,
      textChanged: true,
    })
    // Same trigger at caret after Esc (closed) -> reopen without duplicating
    assert.deepEqual(computeTriggerButtonUpdate('@', 1, 1, '@', false), {
      action: 'open',
      text: '@',
      caret: 1,
      textChanged: false,
    })
    // Same trigger while popover is open -> toggle closed and strip bare '@'
    assert.deepEqual(computeTriggerButtonUpdate('hello @', 7, 7, '@', true), {
      action: 'close',
      text: 'hello',
      caret: 5,
      textChanged: true,
    })
    // Switch '@' -> '/' in-place without leaving orphaned '@ /'
    assert.deepEqual(computeTriggerButtonUpdate('@', 1, 1, '/', false), {
      action: 'open',
      text: '/',
      caret: 1,
      textChanged: true,
    })
    assert.deepEqual(computeTriggerButtonUpdate('help @', 6, 6, '/', false), {
      action: 'open',
      text: 'help /',
      caret: 6,
      textChanged: true,
    })
  } finally {
    rmSync(tmpDir, { recursive: true, force: true })
  }
})

test('Bridge GET/HEAD /v1/system/file serves app-relative & external vault images safely and blocks non-images / sensitive paths', async () => {
  const dirs = makeTempDirs()
  const externalVaultDir = mkdtempSync(join(tmpdir(), 'dsh-vault-img-'))
  const { ctx } = makeMockCtx()
  const registry = new AppRegistry({
    pluginRoot: PLUGIN_ROOT,
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
  })
  const permissions = new PermissionManager(registry)
  const bridge = new CapabilityBridge(ctx, registry, permissions)

  try {
    const appDir = registry.getAppDir('img-demo')
    mkdirSync(join(appDir, 'data', 'captures'), { recursive: true })
    mkdirSync(join(appDir, 'ui', 'assets'), { recursive: true })
    mkdirSync(join(externalVaultDir, 'attachments'), { recursive: true })
    writeFileSync(
      join(appDir, 'app.json'),
      JSON.stringify({
        schemaVersion: 2,
        id: 'img-demo',
        name: 'Image Demo',
        version: '0.1.0',
        capabilities: { agent: true },
        runtime: { type: 'native-shell', entry: 'ui/index.html' },
      }),
    )
    const pngBytes = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
    writeFileSync(join(appDir, 'data', 'captures', 'shot.png'), pngBytes)
    writeFileSync(join(appDir, 'ui', 'assets', 'icon.svg'), '<svg xmlns="http://www.w3.org/2000/svg"></svg>')
    writeFileSync(join(appDir, 'data', 'secret.json'), '{"secret":true}')
    const externalImgPath = join(externalVaultDir, 'attachments', 'vault photo.jpg')
    const jpgBytes = Buffer.from([0xff, 0xd8, 0xff, 0xe0])
    writeFileSync(externalImgPath, jpgBytes)

    const token = registry.getOrCreateToken('img-demo')
    const info = await bridge.start()

    // 1. Unauthenticated -> 401
    const unauth = await fetch(`${info.httpUrl}/v1/system/file?path=captures/shot.png`)
    assert.equal(unauth.status, 401)

    // 2. Relative path resolved automatically inside <appDir>/data/
    const relRes = await fetch(
      `${info.httpUrl}/v1/system/file?path=${encodeURIComponent('captures/shot.png')}&appId=img-demo&token=${encodeURIComponent(token)}`,
    )
    assert.equal(relRes.status, 200)
    assert.equal(relRes.headers.get('content-type'), 'image/png')
    assert.equal(relRes.headers.get('x-content-type-options'), 'nosniff')
    assert.match(relRes.headers.get('content-security-policy') || '', /sandbox/)
    assert.deepEqual(Buffer.from(await relRes.arrayBuffer()), pngBytes)

    // 3. HEAD request + relative path resolved inside <appDir>/ui/
    const headRes = await fetch(
      `${info.httpUrl}/v1/system/file?path=${encodeURIComponent('assets/icon.svg')}&appId=img-demo&token=${encodeURIComponent(token)}`,
      { method: 'HEAD' },
    )
    assert.equal(headRes.status, 200)
    assert.equal(headRes.headers.get('content-type'), 'image/svg+xml')

    // 4. External absolute path & file:// URI (e.g. Obsidian Vault outside appDir)
    const extRes = await fetch(
      `${info.httpUrl}/v1/system/file?path=${encodeURIComponent(externalImgPath)}&appId=img-demo&token=${encodeURIComponent(token)}`,
    )
    assert.equal(extRes.status, 200)
    assert.equal(extRes.headers.get('content-type'), 'image/jpeg')
    assert.deepEqual(Buffer.from(await extRes.arrayBuffer()), jpgBytes)

    const fileUriRes = await fetch(
      `${info.httpUrl}/v1/system/file?path=${encodeURIComponent(pathToFileURL(externalImgPath).href)}&appId=img-demo&token=${encodeURIComponent(token)}`,
    )
    assert.equal(fileUriRes.status, 200)
    assert.deepEqual(Buffer.from(await fileUriRes.arrayBuffer()), jpgBytes)

    // 5. Non-image extension rejected with 415
    const nonImgRes = await fetch(
      `${info.httpUrl}/v1/system/file?path=${encodeURIComponent('data/secret.json')}&appId=img-demo&token=${encodeURIComponent(token)}`,
    )
    assert.equal(nonImgRes.status, 415)

    // 6. Sensitive system path blocked with 403
    const blockedRes = await fetch(
      `${info.httpUrl}/v1/system/file?path=${encodeURIComponent('~/.ssh/id_rsa.png')}&appId=img-demo&token=${encodeURIComponent(token)}`,
    )
    assert.equal(blockedRes.status, 403)

    // 7. Missing image returns 404
    const missingRes = await fetch(
      `${info.httpUrl}/v1/system/file?path=${encodeURIComponent('captures/missing.png')}&appId=img-demo&token=${encodeURIComponent(token)}`,
    )
    assert.equal(missingRes.status, 404)

    // 8. Multimedia (audio/video/pdf) + HTTP Range (206 Partial Content, suffix range, 416)
    const audioPayload = Buffer.from('0123456789abcdefghijklmnopqrstuvwxyz')
    const audioPath = join(externalVaultDir, 'attachments', 'memo.m4a')
    writeFileSync(audioPath, audioPayload)
    const videoPayload = Buffer.from('VIDEO-STREAM-TEST-PAYLOAD-1234567890')
    const videoPath = join(externalVaultDir, 'attachments', 'clip.mp4')
    writeFileSync(videoPath, videoPayload)
    const pdfPayload = Buffer.from('%PDF-1.7\n1 0 obj\n<<>>\nendobj\n%%EOF\n')
    const pdfPath = join(externalVaultDir, 'attachments', 'paper.pdf')
    writeFileSync(pdfPath, pdfPayload)

    // Full GET audio includes Accept-Ranges: bytes
    const fullAudio = await fetch(
      `${info.httpUrl}/v1/system/file?path=${encodeURIComponent(audioPath)}&appId=img-demo&token=${encodeURIComponent(token)}`,
    )
    assert.equal(fullAudio.status, 200)
    assert.equal(fullAudio.headers.get('content-type'), 'audio/mp4')
    assert.equal(fullAudio.headers.get('accept-ranges'), 'bytes')
    assert.deepEqual(Buffer.from(await fullAudio.arrayBuffer()), audioPayload)

    // Partial Range 206 on audio (bytes=4-11)
    const rangeAudio = await fetch(
      `${info.httpUrl}/v1/system/file?path=${encodeURIComponent(audioPath)}&appId=img-demo&token=${encodeURIComponent(token)}`,
      { headers: { Range: 'bytes=4-11' } },
    )
    assert.equal(rangeAudio.status, 206)
    assert.equal(rangeAudio.headers.get('content-range'), `bytes 4-11/${audioPayload.length}`)
    assert.equal(rangeAudio.headers.get('content-length'), '8')
    assert.equal(rangeAudio.headers.get('accept-ranges'), 'bytes')
    assert.deepEqual(Buffer.from(await rangeAudio.arrayBuffer()), audioPayload.subarray(4, 12))

    // Suffix Range 206 on video (bytes=-10)
    const suffixVideo = await fetch(
      `${info.httpUrl}/v1/system/file?path=${encodeURIComponent(videoPath)}&appId=img-demo&token=${encodeURIComponent(token)}`,
      { headers: { Range: 'bytes=-10' } },
    )
    assert.equal(suffixVideo.status, 206)
    assert.equal(suffixVideo.headers.get('content-type'), 'video/mp4')
    assert.equal(
      suffixVideo.headers.get('content-range'),
      `bytes ${videoPayload.length - 10}-${videoPayload.length - 1}/${videoPayload.length}`,
    )
    assert.deepEqual(Buffer.from(await suffixVideo.arrayBuffer()), videoPayload.subarray(videoPayload.length - 10))

    // Out-of-bounds Range -> 416 Range Not Satisfiable
    const badRange = await fetch(
      `${info.httpUrl}/v1/system/file?path=${encodeURIComponent(audioPath)}&appId=img-demo&token=${encodeURIComponent(token)}`,
      { headers: { Range: 'bytes=9999-10050' } },
    )
    assert.equal(badRange.status, 416)
    assert.equal(badRange.headers.get('content-range'), `bytes */${audioPayload.length}`)

    // PDF served cleanly with application/pdf
    const pdfRes = await fetch(
      `${info.httpUrl}/v1/system/file?path=${encodeURIComponent(pdfPath)}&appId=img-demo&token=${encodeURIComponent(token)}`,
    )
    assert.equal(pdfRes.status, 200)
    assert.equal(pdfRes.headers.get('content-type'), 'application/pdf')
    assert.equal(pdfRes.headers.get('accept-ranges'), 'bytes')
    assert.deepEqual(Buffer.from(await pdfRes.arrayBuffer()), pdfPayload)
  } finally {
    permissions.dispose()
    await bridge.stop()
    dirs.cleanup()
    rmSync(externalVaultDir, { recursive: true, force: true })
  }
})

test('Runtime latency & multi-turn resilience: reasoningEffort override, prompt auto-unarchive, blocked turn detection, and cursorOnly fast path', async () => {
  const dirs = makeTempDirs()
  const registry = new AppRegistry({
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
    pluginRoot: PLUGIN_ROOT,
  })
  const permissions = new PermissionManager(registry)
  const selectedModels = []
  const llmStreamCalls = []
  const unarchived = []
  const archivedOnDelete = []
  const archivedSessionIds = ['sess-mt-1']
  let projectionsCalls = 0
  let stateCalls = 0
  let waitMode = 'normal'

  const ctx = {
    workspaceRegistry: {
      archivedSessionIds,
      async archiveSession(sid, opts) {
        archivedOnDelete.push({ sid, opts })
        if (!archivedSessionIds.includes(sid)) archivedSessionIds.push(sid)
      },
      async unarchiveSession(sid) {
        unarchived.push(sid)
        const idx = archivedSessionIds.indexOf(sid)
        if (idx >= 0) archivedSessionIds.splice(idx, 1)
      },
    },
    sessionController: {
      async create() {
        return { sessionId: 'sess-mt-1' }
      },
      async selectModel(req) {
        selectedModels.push(req)
        return { ok: true }
      },
      async list() {
        return [{ id: 'sess-mt-1', cwd: registry.getAppDir('mt-app'), running: false }]
      },
      async prompt() {
        return { accepted: true }
      },
      async state() {
        stateCalls += 1
        return { running: false, cursor: 12 }
      },
      async projections() {
        projectionsCalls += 1
        return { timeline: null }
      },
      async page() {
        return {
          cursor: 12,
          hasMore: false,
          records: [
            {
              seq: 10,
              type: 'assistant/message',
              data: { message: { role: 'assistant', content: [{ type: 'text', text: 'Turn 1 stale reply' }] } },
            },
          ],
        }
      },
      async wait() {
        if (waitMode === 'blocked') {
          return {
            reason: 'idle',
            state: { running: false },
            output: {
              records: [
                { seq: 21, type: 'turn/start', data: { turn: 2 } },
                { seq: 22, type: 'turn/end', data: { turn: 2, reason: { kind: 'blocked' } } },
              ],
            },
          }
        }
        return {
          reason: 'idle',
          state: { running: false },
          output: {
            records: [
              {
                seq: 10,
                type: 'assistant/message',
                data: { message: { role: 'assistant', content: [{ type: 'text', text: 'Turn 1 ok' }] } },
              },
              { seq: 11, type: 'turn/end', data: { turn: 1, reason: { kind: 'completed' } } },
            ],
          },
        }
      },
    },
    llm: {
      listProviders: () => [{ id: 'deepseek-account', name: 'DeepSeek' }],
      listModels: async () => [{ id: 'deepseek-flash', name: 'DeepSeek Flash' }],
      resolveModelInfo: async () => ({
        reasoning: {
          efforts: [{ id: 'off' }, { id: 'low' }, { id: 'high' }],
          defaultEffort: 'high',
        },
      }),
      async *stream(opts) {
        llmStreamCalls.push(opts)
        yield { type: 'text-delta', text: 'fast ok' }
        yield { type: 'finish', reason: { kind: 'stop' } }
      },
    },
  }

  const bridge = new CapabilityBridge(ctx, registry, permissions)
  try {
    const appDir = registry.getAppDir('mt-app')
    mkdirSync(join(appDir, 'ui'), { recursive: true })
    writeFileSync(
      join(appDir, 'app.json'),
      JSON.stringify({
        schemaVersion: 2,
        id: 'mt-app',
        name: 'MT App',
        version: '0.1.0',
        capabilities: { agent: true },
        runtime: { type: 'native-shell', entry: 'ui/index.html' },
      }),
    )
    const token = registry.getOrCreateToken('mt-app')
    const info = await bridge.start()
    const headers = {
      Authorization: `Bearer ${token}`,
      'X-DSH-App-Id': 'mt-app',
      'Content-Type': 'application/json',
    }

    // 1. Standalone reasoningEffort override on POST /v1/agent/sessions keeps primary model with low effort
    const created = await fetch(`${info.httpUrl}/v1/agent/sessions`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ preset: 'minimal', role: 'primary', reasoningEffort: 'low' }),
    }).then((r) => r.json())
    assert.equal(created.sessionId, 'sess-mt-1')
    assert.equal(selectedModels[0]?.model, 'deepseek-flash')
    assert.equal(selectedModels[0]?.reasoningEffort, 'low')

    // 2. Standalone reasoningEffort override on POST /v1/llm/complete
    const llmRes = await fetch(`${info.httpUrl}/v1/llm/complete`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ role: 'primary', reasoningEffort: 'off', prompt: 'hi' }),
    }).then((r) => r.json())
    assert.equal(llmRes.ok, true)
    assert.equal(llmStreamCalls[0]?.reasoningEffort, 'off')

    // 3. GET /messages?cursorOnly=1 skips projections & state calls
    projectionsCalls = 0
    stateCalls = 0
    const curRes = await fetch(
      `${info.httpUrl}/v1/agent/sessions/sess-mt-1/messages?maxMessages=1&cursorOnly=1`,
      { headers },
    ).then((r) => r.json())
    assert.equal(curRes.cursor, 12)
    assert.equal(projectionsCalls, 0)
    assert.equal(stateCalls, 0)

    // 4. POST /prompt auto-unarchives previously archived session before prompting
    const promptRes = await fetch(`${info.httpUrl}/v1/agent/sessions/sess-mt-1/prompt`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ text: 'Turn 2 question' }),
    }).then((r) => r.json())
    assert.equal(promptRes.ok, true)
    assert.deepEqual(unarchived, ['sess-mt-1'])
    assert.equal(archivedSessionIds.length, 0)

    // 5. POST /wait detects blocked turn/end and does NOT leak Turn 1's stale replyText
    waitMode = 'blocked'
    const waitRes = await fetch(`${info.httpUrl}/v1/agent/sessions/sess-mt-1/wait`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ timeoutMs: 5000, afterSeq: 12 }),
    }).then((r) => r.json())
    assert.equal(waitRes.blocked, true)
    assert.equal(waitRes.turnEndReason, 'blocked')
    assert.equal(waitRes.replyText, '')
    assert.match(waitRes.error || '', /blocked/)

    // 6. DELETE /v1/agent/sessions/:id archives retired ephemeral session via workspaceRegistry so it never leaks to DSH sidebar
    const delRes = await fetch(`${info.httpUrl}/v1/agent/sessions/sess-mt-1`, {
      method: 'DELETE',
      headers,
    }).then((r) => r.json())
    assert.equal(delRes.deleted, true)
    assert.deepEqual(archivedOnDelete, [{ sid: 'sess-mt-1', opts: { stopActivity: true } }])
    assert.ok(archivedSessionIds.includes('sess-mt-1'))
  } finally {
    permissions.dispose()
    await bridge.stop()
    dirs.cleanup()
  }
})

test('appCenterApps/generateSmartRecommendations calls direct LLM with reasoningEffort="low", sanitizes appIds, and falls back gracefully', async () => {
  const dirs = makeTempDirs()
  const llmCalls = []
  let shouldFail = false
  const { ctx } = makeMockCtx()
  const cordisCtx = new Context()
  const registry = new AppRegistry({
    pluginRoot: PLUGIN_ROOT,
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
  })
  const permissions = new PermissionManager(registry)
  const bridge = new CapabilityBridge(ctx, registry, permissions)
  bridge.completeLlmDirect = async (opts) => {
    llmCalls.push(opts)
    if (shouldFail) throw new Error('LLM unavailable')
    return {
      ok: true,
      text: '',
      parsedJson: {
        items: [
          {
            id: 'rec-1',
            category: 'compose',
            iconKind: 'layers',
            title: '把录音要点自动整理到随记',
            description: '从听记提取会议结论并沉淀进随记知识库',
            badge: '听记 + 随记',
            actionLabel: '一键联动',
            prompt: '请联动 @听记 和 @随记，整理今日会议纪要',
            appIds: ['audio-notes', 'knowledge-studio', 'non-existent-app'],
          },
          {
            id: 'rec-2',
            category: 'build',
            iconKind: 'invalid-icon',
            title: '个人播客速记助手',
            description: '粘贴链接自动提取金句与时间轴摘要',
            badge: 'AI 语音',
            prompt: '帮我创建一个个人播客速记助手',
            appIds: [],
          },
        ],
      },
    }
  }
  const capabilities = new AppCapabilitiesManager({ ctx, registry, bridge })
  const events = new AppCenterEventHub()
  const installer = new AppInstaller(registry)

  try {
    for (const [id, name] of [
      ['audio-notes', '听记'],
      ['knowledge-studio', '随记'],
    ]) {
      const appDir = registry.getAppDir(id)
      mkdirSync(appDir, { recursive: true })
      writeFileSync(
        join(appDir, 'app.json'),
        JSON.stringify({
          schemaVersion: 2,
          id,
          name,
          version: '1.0.0',
          capabilities: { agent: true },
          runtime: { type: 'native-shell', entry: 'ui/index.html' },
        }),
      )
    }

    const appsService = new AppCenterAppsService(cordisCtx, {
      ctx,
      registry,
      permissions,
      bridge,
      capabilities,
      events,
      installer,
      installSourceProviders: [],
      lifecycleHooks: [],
    })

    // 1. Happy path: calls direct LLM with reasoningEffort: 'low', strips unknown appIds, falls back invalid iconKind
    const res = await appsService.generateSmartRecommendations({
      locale: 'zh',
      refresh: true,
      excludeTitles: ['旧推荐标题'],
    })
    assert.equal(res.usedAi, true)
    assert.equal(res.items.length, 2)
    assert.equal(llmCalls.length, 1)
    assert.equal(llmCalls[0].reasoningEffort, 'low')
    assert.equal(llmCalls[0].role, 'auxiliary')
    assert.equal(llmCalls[0].json, true)
    assert.deepEqual(res.items[0].appIds, ['audio-notes', 'knowledge-studio'])
    assert.equal(res.items[1].iconKind, 'sparkles')
    assert.match(llmCalls[0].prompt, /旧推荐标题/)

    // 2. Graceful fallback when LLM fails
    shouldFail = true
    const fallbackRes = await appsService.generateSmartRecommendations({ locale: 'en' })
    assert.equal(fallbackRes.usedAi, false)
    assert.deepEqual(fallbackRes.items, [])
  } finally {
    await cordisCtx.fiber?.dispose?.()
    capabilities.dispose()
    permissions.dispose()
    events.dispose()
    dirs.cleanup()
  }
})

test('CapabilityBridge.completeLlmDirect silently falls back from unsupported native responseFormat to prompt-fallback', async () => {
  const dirs = makeTempDirs()
  const streamCalls = []
  const { ctx } = makeMockCtx()
  ctx.llm = {
    async *stream(opts) {
      streamCalls.push(opts)
      if (opts.responseFormat) {
        yield {
          type: 'error',
          error: { status: 400, message: 'response_format json_schema is not supported by this model' },
        }
        return
      }
      yield { type: 'text-delta', text: '{"items":[{"id":"1","title":"OK"}]}' }
      yield { type: 'finish', reason: { kind: 'stop' } }
    },
  }
  ctx.modelCatalog = {
    list: async () => ({
      default: { provider: 'deepseek', model: 'deepseek-flash' },
      groups: [{ provider: 'deepseek', models: [{ id: 'deepseek-flash', name: 'DeepSeek Flash' }] }],
    }),
  }
  const registry = new AppRegistry({
    pluginRoot: PLUGIN_ROOT,
    dataDir: dirs.dataDir,
    applicationsDir: dirs.applicationsDir,
  })
  const permissions = new PermissionManager(registry)
  const bridge = new CapabilityBridge(ctx, registry, permissions)
  try {
    const res = await bridge.completeLlmDirect({
      role: 'auxiliary',
      model: { provider: 'deepseek', model: 'deepseek-flash' },
      reasoningEffort: 'low',
      json: true,
      jsonSchema: { type: 'object', properties: { items: { type: 'array' } } },
      prompt: 'Generate items',
    })
    assert.equal(res.ok, true)
    assert.equal(res.jsonMode, 'prompt-fallback')
    assert.deepEqual(res.parsedJson, { items: [{ id: '1', title: 'OK' }] })
    assert.equal(streamCalls.length, 2)
    assert.ok(streamCalls[0].responseFormat)
    assert.equal(streamCalls[1].responseFormat, undefined)
  } finally {
    permissions.dispose()
    dirs.cleanup()
  }
})
