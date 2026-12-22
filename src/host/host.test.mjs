import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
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
import { fileURLToPath } from 'node:url'

import {
  AppRegistry,
  CapabilityBridge,
  LiveActivityTracker,
  PermissionManager,
  REMOTE_STT_PROVIDER_ID,
  REMOTE_TTS_PROVIDER_ID,
  apply,
  buildInfoPlist,
  createAppCenterRpcDispatcher,
  ensureRemoteVoiceCapabilities,
  extractSanitizedToolDetail,
  getVoiceStatus,
  normalizeSvgForIcon,
  packageApp,
  readVisualHtmlFile,
  uninstallBundle,
} from '../../index.js'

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
      async page(req, signal) {
        assertSignal(signal, 'sessionController.page')
        assert.equal(req.address?.kind, 'session', 'page requires address.kind === "session"')
        assert.ok(req.address?.sessionId, 'page requires address.sessionId')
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

test('CapabilityBridge: HTTP auth, 0.3.0-rc.4 signals & schedule edit, attachments, WS streaming, tiered CUA approval', async () => {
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

test('RPC dispatcher & Cordis apply: strict 0.3.0-rc.4 Connection RPC envelope, owner guard, 13 methods, and betterAskUser hook', async () => {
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
    const rpc = createAppCenterRpcDispatcher({ ctx, registry, permissions, bridge })
    const owner = { principal: { kind: 'owner' } }
    const guest = { principal: { kind: 'guest' } }
    const signal = new AbortController().signal

    // Non-owner rejected with structured Connection RPC error envelope
    const forbidden = await rpc('getState', {}, signal, guest)
    assert.equal(forbidden.ok, false)
    assert.equal(typeof forbidden.error.code, 'string')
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
    const relaunchRpc = createAppCenterRpcDispatcher({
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
    let disposeCb = null
    const applyCtx = {
      ...ctx,
      connection: { rpc: { handle: () => () => {} } },
      inject(_deps, cb) {
        cb(applyCtx)
      },
      on(ev, cb) {
        if (ev === 'dispose') disposeCb = cb
      },
    }
    apply(applyCtx)
    assert.deepEqual(
      visualPresetRegistrations.map((r) => r.presetId),
      ['app-center-ordinary', 'app-center-professional'],
    )
    disposeCb?.()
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
    const rpc = createAppCenterRpcDispatcher({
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
  const registeredRpc = new Map()
  const disposeCallbacks = []

  const services = {
    connection: {
      rpc: {
        handle(channel, fn) {
          if (!services.webServer) {
            throw new Error('connection: RPC channels require a WebServer')
          }
          registeredRpc.set(channel, fn)
          return () => registeredRpc.delete(channel)
        },
      },
    },
    webServer: {
      register() {
        return () => {}
      },
    },
    sessionController: backing.sessionController,
    speechController: backing.speechController,
    textToSpeech: backing.textToSpeech,
    schedule: backing.schedule,
    computerUse: backing.computerUse,
    cuaAccess: backing.cuaAccess,
    skill: backing.skill,
    mcpManager: backing.mcpManager,
    betterAskUser: backing.betterAskUser,
    // Intentionally omit optional services like `sessionPersistence`, `agentPresets`, `llm`, `skills`
    // to prove missing optional services NEVER fall through to direct proxy property reads.
  }

  function makeStrictCordisCtx(declaredInjects = new Set()) {
    const coreMethods = {
      get(name) {
        return services[name]
      },
      inject(deps, cb) {
        const nextSet = new Set([...declaredInjects, ...deps])
        const allPresent = deps.every((d) => services[d] !== undefined)
        if (allPresent) {
          cb(makeStrictCordisCtx(nextSet))
        }
      },
      on(event, cb) {
        if (event === 'dispose') disposeCallbacks.push(cb)
        return () => {}
      },
    }

    return new Proxy(coreMethods, {
      get(target, prop, receiver) {
        if (typeof prop === 'symbol') return Reflect.get(target, prop, receiver)
        if (prop in target) return Reflect.get(target, prop, receiver)
        if (declaredInjects.has(prop)) return services[prop]
        throw new Error(`cannot get property "${String(prop)}" without inject`)
      },
    })
  }

  const prevDataDir = process.env.DSH_APP_CENTER_DIR
  const prevAppsDir = process.env.DSH_APP_CENTER_APPLICATIONS_DIR
  process.env.DSH_APP_CENTER_DIR = dirs.dataDir
  process.env.DSH_APP_CENTER_APPLICATIONS_DIR = dirs.applicationsDir

  try {
    const strictRootCtx = makeStrictCordisCtx()

    // 1. apply(strictRootCtx) must succeed without triggering any strict-inject error
    apply(strictRootCtx)
    assert.ok(
      registeredRpc.has('/app-center'),
      'RPC channel must register via ctx.inject(["connection", "webServer"])',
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
    assert.ok(existsSync(runtimePath), 'CapabilityBridge must start cleanly under strict Cordis proxy')
    const runtime = JSON.parse(readFileSync(runtimePath, 'utf8'))

    // 2. Exercise RPC dispatcher under strict proxy (including missing optional services!)
    const rpc = registeredRpc.get('/app-center')
    const owner = { principal: { kind: 'owner' } }
    const sig = new AbortController().signal

    const stateRes = await rpc('getState', {}, sig, owner)
    assert.equal(stateRes.ok, true)
    assert.equal(stateRes.value.speechAvailable, true)

    const created = await rpc('startCreate', { idea: '严格注入测试', name: 'StrictApp' }, sig, owner)
    assert.equal(created.ok, true)

    const status = await rpc('getCreationPromptStatus', { sessionId: created.value.sessionId }, sig, owner)
    assert.equal(status.ok, true)

    // 3. Exercise Bridge HTTP routes (including /v1/health which probes missing optional services!)
    const health = await (await fetch(`${runtime.httpUrl}/v1/health`)).json()
    assert.equal(health.ok, true)
    assert.equal(health.services.agent, true)
    assert.equal(health.services.skills, true)
  } finally {
    for (const cb of disposeCallbacks) cb()
    // Give async bridge.stop() a tick to clean up runtime.json
    await new Promise((r) => setTimeout(r, 30))
    if (prevDataDir === undefined) delete process.env.DSH_APP_CENTER_DIR
    else process.env.DSH_APP_CENTER_DIR = prevDataDir
    if (prevAppsDir === undefined) delete process.env.DSH_APP_CENTER_APPLICATIONS_DIR
    else process.env.DSH_APP_CENTER_APPLICATIONS_DIR = prevAppsDir
    dirs.cleanup()
  }
})

test('RPC registration waits for BOTH connection AND webServer (prevents HTTP 405 regression)', async () => {
  const dirs = makeTempDirs()
  const { ctx: backing } = makeMockCtx()
  const pendingInjects = []
  const registeredChannels = []
  const disposeCallbacks = []

  const mounted = {
    // connection arrives BEFORE webServer (real DSH Desktop startup order)
    connection: null,
    webServer: undefined,
    sessionController: backing.sessionController,
  }

  function makeScope(declared = new Set()) {
    const core = {
      get(name) {
        if (name === 'connection' && mounted.connection) {
          return {
            rpc: {
              handle(channel) {
                // Mirror dsh-client-connection/lib/index.js: owner.get('webServer')
                if (core.get('webServer') === undefined) {
                  throw new Error('connection: RPC channels require a WebServer')
                }
                registeredChannels.push(channel)
                return () => {}
              },
            },
          }
        }
        return mounted[name]
      },
      inject(deps, cb) {
        const entry = { deps, cb, fired: false }
        pendingInjects.push(entry)
        tryFireInjects()
      },
      on(event, cb) {
        if (event === 'dispose') disposeCallbacks.push(cb)
        return () => {}
      },
    }
    return new Proxy(core, {
      get(target, prop, receiver) {
        if (typeof prop === 'symbol' || prop in target) return Reflect.get(target, prop, receiver)
        if (declared.has(prop)) return core.get(prop)
        throw new Error(`cannot get property "${String(prop)}" without inject`)
      },
    })
  }
  mounted.connection = { ready: true }

  function tryFireInjects() {
    for (const entry of pendingInjects) {
      if (entry.fired) continue
      if (entry.deps.every((d) => mounted[d] !== undefined)) {
        entry.fired = true
        entry.cb(makeScope(new Set(entry.deps)))
      }
    }
  }

  const prevDataDir = process.env.DSH_APP_CENTER_DIR
  const prevAppsDir = process.env.DSH_APP_CENTER_APPLICATIONS_DIR
  process.env.DSH_APP_CENTER_DIR = dirs.dataDir
  process.env.DSH_APP_CENTER_APPLICATIONS_DIR = dirs.applicationsDir

  try {
    apply(makeScope())
    // While webServer is still unmounted, /app-center MUST NOT attempt registration yet
    assert.deepEqual(registeredChannels, [])

    // Once webServer mounts, /app-center registers cleanly on the first try
    mounted.webServer = { register: () => () => {} }
    tryFireInjects()
    assert.deepEqual(registeredChannels, ['/app-center'])
  } finally {
    for (const cb of disposeCallbacks) cb()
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
    const rpc = createAppCenterRpcDispatcher({
      ctx,
      registry,
      permissions,
      bridge,
      liveActivity: tracker,
    })
    const owner = { principal: { kind: 'owner' } }
    const sig = new AbortController().signal

    // 1. startCreate saves raw idea in initialPrompt AND injects HARD STEP-0 GATE in dispatched prompt
    const rawIdea = '做一个悬浮窗语音速记'
    const created = await rpc('startCreate', { idea: rawIdea, name: 'VoicePad' }, sig, owner)
    assert.equal(created.ok, true)
    const parentSid = created.value.sessionId
    const dispatchedText = prompts.at(-1)?.req.content?.[0]?.text ?? ''
    assert.ok(dispatchedText.includes('HARD STEP-0 GATE'), 'dispatched prompt must include HARD STEP-0 GATE')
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

    // 3. LiveActivityTracker processes 0.3.0-rc.4 global events & sanitizes details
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

    // 4. Text-first iteration prompt (empty instruction -> allowTextOnly: true first; with instruction -> clarify then targeted prototype)
    const iterEmpty = await rpc('startIterate', { appId: created.value.appId }, sig, owner)
    assert.equal(iterEmpty.ok, true)
    const emptyPromptText = prompts.at(-1)?.req.content?.[0]?.text ?? ''
    assert.ok(emptyPromptText.includes('allowTextOnly: true'), 'empty startIterate must instruct allowTextOnly: true')
    assert.ok(emptyPromptText.includes('不要先写任何 `prototypes/*.html`'))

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
    assert.ok(lastPrompt[0].text.includes('圈选速改快速通道'))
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
    const rpc = createAppCenterRpcDispatcher({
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
  ctx.sessionController.page = async () => ({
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
    const rpc = createAppCenterRpcDispatcher({ ctx, registry, permissions, bridge })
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
    assert.ok(!defaultPromptText.includes('跳过耗时自动校验'))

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
    assert.ok(createPromptText.includes('跳过耗时自动校验'))
    assert.ok(createPromptText.includes('严禁') && createPromptText.includes('CUA'))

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
