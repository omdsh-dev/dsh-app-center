import { describe, it, before, after } from 'node:test'
import assert from 'node:assert/strict'
import http from 'node:http'
import crypto from 'node:crypto'
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

import DSHAppDefault, {
  DSHApp,
  createDSHApp,
  DSHBridgeError,
  encodePcm16Wav,
  bytesToBase64,
  base64ToBytes,
} from './dsh-app-sdk.mjs'

const execFileAsync = promisify(execFile)
const __dirname = dirname(fileURLToPath(import.meta.url))
const CLI_PATH = join(__dirname, 'dsh-app-cli.mjs')

// Minimal RFC 6455 WebSocket helpers (server-side, zero deps)
function wsAcceptKey(secKey) {
  return crypto
    .createHash('sha1')
    .update(secKey + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11')
    .digest('base64')
}

function encodeWsTextFrame(str) {
  const payload = Buffer.from(str, 'utf8')
  const len = payload.length
  let header
  if (len < 126) {
    header = Buffer.from([0x81, len])
  } else if (len < 65536) {
    header = Buffer.alloc(4)
    header[0] = 0x81
    header[1] = 126
    header.writeUInt16BE(len, 2)
  } else {
    header = Buffer.alloc(10)
    header[0] = 0x81
    header[1] = 127
    header.writeBigUInt64BE(BigInt(len), 2)
  }
  return Buffer.concat([header, payload])
}

function decodeWsClientFrames(buf) {
  const messages = []
  let offset = 0
  while (offset + 2 <= buf.length) {
    const b0 = buf[offset]
    const b1 = buf[offset + 1]
    const opcode = b0 & 0x0f
    const masked = (b1 & 0x80) !== 0
    let len = b1 & 0x7f
    let pos = offset + 2
    if (len === 126) {
      if (pos + 2 > buf.length) break
      len = buf.readUInt16BE(pos)
      pos += 2
    } else if (len === 127) {
      if (pos + 8 > buf.length) break
      len = Number(buf.readBigUInt64BE(pos))
      pos += 8
    }
    const maskBytes = masked ? 4 : 0
    if (pos + maskBytes + len > buf.length) break
    let payload = buf.subarray(pos + maskBytes, pos + maskBytes + len)
    if (masked) {
      const mask = buf.subarray(pos, pos + 4)
      const unmasked = Buffer.alloc(len)
      for (let i = 0; i < len; i++) unmasked[i] = payload[i] ^ mask[i % 4]
      payload = unmasked
    }
    offset = pos + maskBytes + len
    if (opcode === 0x1) {
      messages.push(payload.toString('utf8'))
    }
  }
  return messages
}

function startMockBridgeServer({ validAppId = 'demo-app', validToken = 'secret-tok-123' } = {}) {
  const requests = []
  let wsConnectCount = 0
  const wsSockets = new Set()

  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://127.0.0.1')
    const chunks = []
    for await (const chunk of req) chunks.push(chunk)
    const rawBody = Buffer.concat(chunks).toString('utf8')
    let jsonBody = null
    if (rawBody) {
      try {
        jsonBody = JSON.parse(rawBody)
      } catch {}
    }

    requests.push({
      method: req.method,
      pathname: url.pathname,
      headers: req.headers,
      body: jsonBody,
    })

    const sendJson = (status, data) => {
      res.writeHead(status, { 'Content-Type': 'application/json' })
      res.end(JSON.stringify(data))
    }

    if (req.method === 'GET' && url.pathname === '/v1/health') {
      return sendJson(200, { ok: true, bridge: 'mock-dsh-bridge', version: 1 })
    }

    // Auth check for all other endpoints
    const auth = req.headers.authorization || ''
    const appIdHeader = req.headers['x-dsh-app-id'] || ''
    if (auth !== `Bearer ${validToken}` || appIdHeader !== validAppId) {
      return sendJson(401, { ok: false, code: 'UNAUTHORIZED', error: 'Invalid appId or bearer token' })
    }

    if (req.method === 'GET' && url.pathname === '/v1/app/me') {
      return sendJson(200, { ok: true, appId: validAppId, capabilities: { agent: true, stt: true, tts: true, cua: true } })
    }

    if (req.method === 'POST' && url.pathname === '/v1/agent/sessions') {
      return sendJson(200, { ok: true, sessionId: 'sess-100', preset: jsonBody?.preset || 'ptc', title: jsonBody?.title || 'Untitled' })
    }
    if (req.method === 'GET' && url.pathname === '/v1/agent/sessions') {
      return sendJson(200, { ok: true, sessions: [{ id: 'sess-100', title: 'Demo' }] })
    }
    if (req.method === 'POST' && url.pathname === '/v1/agent/sessions/sess-100/prompt') {
      return sendJson(200, { ok: true, accepted: true, text: jsonBody?.text, mode: jsonBody?.mode || 'default' })
    }
    if (req.method === 'POST' && url.pathname === '/v1/agent/sessions/sess-100/cancel') {
      return sendJson(200, { ok: true, canceled: true })
    }
    if (req.method === 'GET' && url.pathname === '/v1/agent/sessions/sess-100/state') {
      return sendJson(200, {
        ok: true,
        sessionId: 'sess-100',
        running: false,
        messageCount: 2,
        lastAssistantText: 'Full untruncated reply from mock state',
      })
    }
    if (req.method === 'GET' && url.pathname === '/v1/agent/sessions/sess-100/messages') {
      const fullReply = 'Full untruncated assistant response '.repeat(8).trim()
      return sendJson(200, {
        ok: true,
        sessionId: 'sess-100',
        cursor: 4,
        hasMore: false,
        lastAssistantText: fullReply,
        messages: [
          { role: 'user', text: 'Hello agent', seq: 1 },
          { role: 'assistant', text: fullReply, seq: 2 },
        ],
        records: [],
      })
    }
    if (req.method === 'POST' && url.pathname === '/v1/agent/sessions/sess-100/wait') {
      const fullReply = 'Waited full untruncated assistant response '.repeat(6).trim()
      return sendJson(200, {
        ok: true,
        sessionId: 'sess-100',
        reason: 'idle',
        state: { running: false },
        replyText: fullReply,
        messages: [{ role: 'assistant', text: fullReply, seq: 5 }],
        records: [],
      })
    }
    if (req.method === 'GET' && url.pathname === '/v1/agent/models') {
      return sendJson(200, { ok: true, models: [{ id: 'deepseek-chat' }, { id: 'deepseek-reasoner' }] })
    }

    if (req.method === 'GET' && url.pathname === '/v1/stt/catalog') {
      return sendJson(200, { ok: true, providers: [{ id: 'deepseek-stt', ready: true }] })
    }
    if (req.method === 'POST' && url.pathname === '/v1/stt/transcribe') {
      return sendJson(200, {
        ok: true,
        text: 'hello from mock stt',
        receivedWav: Boolean(jsonBody?.wavBase64),
        receivedAudio: Boolean(jsonBody?.audioBase64),
        language: jsonBody?.language || 'auto',
      })
    }

    if (req.method === 'POST' && url.pathname === '/v1/tts/synthesize') {
      if (jsonBody?.format === 'binary-wav') {
        const wav = encodePcm16Wav(new Float32Array(160), 16000, 16000)
        res.writeHead(200, { 'Content-Type': 'audio/wav' })
        res.end(Buffer.from(wav))
        return
      }
      const wav = encodePcm16Wav(new Float32Array(160), 16000, 16000)
      return sendJson(200, {
        ok: true,
        audioBase64: bytesToBase64(wav),
        mimeType: 'audio/wav',
        voice: jsonBody?.voice || 'default',
      })
    }

    if (req.method === 'GET' && url.pathname === '/v1/cua/status') {
      return sendJson(200, { ok: true, available: true, provider: 'dsh-cua-macos' })
    }
    if (req.method === 'POST' && url.pathname === '/v1/cua/run') {
      if (jsonBody?.action === 'forbidden_action') {
        return sendJson(403, { ok: false, code: 'CAPABILITY_DENIED', error: 'User denied CUA approval' })
      }
      return sendJson(200, { ok: true, executed: jsonBody?.action || jsonBody?.code || 'noop' })
    }

    if (req.method === 'GET' && url.pathname === '/v1/schedule/list') {
      return sendJson(200, { ok: true, schedules: [{ id: 'sched-1', cron: '0 9 * * *' }] })
    }
    if (req.method === 'POST' && url.pathname === '/v1/schedule/create') {
      return sendJson(200, { ok: true, id: 'sched-2', spec: jsonBody })
    }
    if (req.method === 'POST' && url.pathname === '/v1/schedule/update') {
      return sendJson(200, { ok: true, id: jsonBody?.id, updated: jsonBody?.patch || jsonBody })
    }
    if (req.method === 'DELETE' && url.pathname === '/v1/schedule/sched-2') {
      return sendJson(200, { ok: true, deleted: 'sched-2' })
    }

    if (req.method === 'GET' && url.pathname === '/v1/skills/list') {
      return sendJson(200, { ok: true, skills: ['app-builder', 'voice-notes'] })
    }
    if (req.method === 'GET' && url.pathname === '/v1/mcp/list') {
      return sendJson(200, { ok: true, servers: [{ name: 'filesystem', status: 'connected' }] })
    }

    return sendJson(404, { ok: false, error: `Not found: ${req.method} ${url.pathname}` })
  })

  server.on('upgrade', (req, socket) => {
    const url = new URL(req.url, 'http://127.0.0.1')
    const appId = url.searchParams.get('appId')
    const token = url.searchParams.get('token')
    if (appId !== validAppId || token !== validToken) {
      socket.write('HTTP/1.1 401 Unauthorized\r\n\r\n')
      socket.destroy()
      return
    }
    const secKey = req.headers['sec-websocket-key']
    const accept = wsAcceptKey(secKey)
    socket.write(
      'HTTP/1.1 101 Switching Protocols\r\n' +
        'Upgrade: websocket\r\n' +
        'Connection: Upgrade\r\n' +
        `Sec-WebSocket-Accept: ${accept}\r\n\r\n`
    )
    wsConnectCount += 1
    const connIndex = wsConnectCount
    wsSockets.add(socket)

    socket.on('close', () => wsSockets.delete(socket))
    socket.on('data', (buf) => {
      const msgs = decodeWsClientFrames(buf)
      for (const raw of msgs) {
        try {
          const parsed = JSON.parse(raw)
          if (parsed.type === 'subscribe') {
            socket.write(
              encodeWsTextFrame(
                JSON.stringify({
                  type: 'subscribed',
                  sessionId: parsed.sessionId,
                  attempt: connIndex,
                })
              )
            )
            socket.write(
              encodeWsTextFrame(
                JSON.stringify({
                  type: 'delta',
                  sessionId: parsed.sessionId,
                  text: `chunk-${connIndex}`,
                })
              )
            )
            // If sessionId === 'sess-reconnect' and first connection, drop socket to verify auto-reconnect!
            if (parsed.sessionId === 'sess-reconnect' && connIndex === 1) {
              setTimeout(() => socket.destroy(), 30)
            }
          }
        } catch {}
      }
    })
  })

  return new Promise((resolveStart) => {
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address()
      resolveStart({
        port,
        httpUrl: `http://127.0.0.1:${port}`,
        wsUrl: `ws://127.0.0.1:${port}/ws`,
        requests,
        getWsConnectCount: () => wsConnectCount,
        resetWsCount: () => {
          wsConnectCount = 0
        },
        close: () =>
          new Promise((res) => {
            for (const s of wsSockets) s.destroy()
            server.close(res)
          }),
      })
    })
  })
}

describe('DSH App SDK & CLI', () => {
  let bridge
  let tmpDir
  let runtimeFile
  let appDir

  before(async () => {
    bridge = await startMockBridgeServer()
    tmpDir = mkdtempSync(join(tmpdir(), 'dsh-sdk-test-'))
    runtimeFile = join(tmpDir, 'runtime.json')
    appDir = join(tmpDir, 'demo-app')
    writeFileSync(
      runtimeFile,
      JSON.stringify({
        version: 1,
        pid: process.pid,
        httpUrl: bridge.httpUrl,
        wsUrl: bridge.wsUrl,
      })
    )
    const { mkdirSync } = await import('node:fs')
    mkdirSync(appDir, { recursive: true })
    writeFileSync(join(appDir, 'app.json'), JSON.stringify({ schemaVersion: 2, id: 'demo-app', name: 'Demo App' }))
    writeFileSync(
      join(appDir, '.app-runtime.json'),
      JSON.stringify({ appId: 'demo-app', appDir, appToken: 'secret-tok-123' })
    )
  })

  after(async () => {
    await bridge.close()
    rmSync(tmpDir, { recursive: true, force: true })
  })

  it('exports default singleton from .mjs, attaches globalThis.DSHApp, and parses .js directly as classic <script>', () => {
    assert.equal(DSHAppDefault, DSHApp)
    assert.equal(globalThis.DSHApp, DSHApp)
    const rawSdk = readFileSync(join(__dirname, 'dsh-app-sdk.js'), 'utf8')
    assert.equal(/\bexport\s+(default|const|function|class|\{)/.test(rawSdk), false, 'dsh-app-sdk.js must contain zero ESM export syntax')
    // Verify classic script parses and runs directly without any stripping!
    assert.doesNotThrow(() => new Function(rawSdk))
  })

  it('handles health, me, and auth headers cleanly', async () => {
    const client = createDSHApp({
      runtimeFile,
      appId: 'demo-app',
      appToken: 'secret-tok-123',
    })
    const h = await client.health()
    assert.equal(h.ok, true)
    assert.equal(h.bridge, 'mock-dsh-bridge')

    const m = await client.me()
    assert.equal(m.ok, true)
    assert.equal(m.appId, 'demo-app')

    // Bad token -> DSHBridgeError(401)
    const badClient = createDSHApp({
      runtimeFile,
      appId: 'demo-app',
      appToken: 'wrong-token',
    })
    await assert.rejects(
      () => badClient.me(),
      (err) => err instanceof DSHBridgeError && err.status === 401 && err.code === 'UNAUTHORIZED'
    )
  })

  it('ensureDSH delegates to dshNative when in shell and falls back to /v1/health outside shell', async () => {
    // Outside shell
    const standalone = createDSHApp({ runtimeFile, appId: 'demo-app', appToken: 'secret-tok-123' })
    const res1 = await standalone.ensureDSH()
    assert.equal(res1.ok, true)
    assert.equal(res1.started, false)
    assert.equal(res1.httpUrl, bridge.httpUrl)

    // Inside mocked native shell
    let ensureCalledWith = null
    const mockNative = {
      dsh: {
        getRuntimeConfig: async () => ({
          appId: 'demo-app',
          appToken: 'secret-tok-123',
          httpUrl: bridge.httpUrl,
          wsUrl: bridge.wsUrl,
        }),
        ensureRunning: async (timeoutMs) => {
          ensureCalledWith = timeoutMs
          return { ok: true, httpUrl: bridge.httpUrl, wsUrl: bridge.wsUrl, started: true }
        },
      },
    }
    const nativeClient = createDSHApp({ native: mockNative })
    assert.equal(nativeClient.isNativeShell, true)
    const res2 = await nativeClient.ensureDSH({ timeoutMs: 12345 })
    assert.equal(res2.ok, true)
    assert.equal(res2.started, true)
    assert.equal(ensureCalledWith, 12345)
  })

  it('supports full agent lifecycle + WebSocket streaming with auto-reconnect', async () => {
    bridge.resetWsCount()
    const client = createDSHApp({
      httpUrl: bridge.httpUrl,
      wsUrl: bridge.wsUrl,
      appId: 'demo-app',
      appToken: 'secret-tok-123',
    })

    const created = await client.agent.createSession({ preset: 'ptc', title: 'Test Session' })
    assert.equal(created.sessionId, 'sess-100')

    const listed = await client.agent.listSessions()
    assert.equal(listed.sessions.length, 1)

    const prompted = await client.agent.prompt('sess-100', { text: 'Hello agent', mode: 'steer' })
    assert.equal(prompted.accepted, true)
    assert.equal(prompted.text, 'Hello agent')

    const st = await client.agent.getState('sess-100')
    assert.equal(st.sessionId, 'sess-100')

    const msgs = await client.agent.getMessages('sess-100', { maxMessages: 10 })
    assert.equal(msgs.messages.length, 2)
    assert.ok(msgs.lastAssistantText.length > 200)

    const lastReply = await client.agent.getLastReply('sess-100')
    assert.equal(lastReply, msgs.lastAssistantText)

    const waited = await client.agent.wait('sess-100', { timeoutMs: 5000 })
    assert.equal(waited.reason, 'idle')
    assert.ok(waited.replyText.length > 200)

    const asked = await client.agent.askAndWait('sess-100', 'Summarize this', { timeoutMs: 5000 })
    assert.equal(asked.ok, true)
    assert.equal(asked.replyText, waited.replyText)

    const canceled = await client.agent.cancel('sess-100')
    assert.equal(canceled.canceled, true)

    const models = await client.agent.listModels()
    assert.equal(models.models.length, 2)

    // WebSocket subscribe + auto-reconnect test
    const received = []
    await new Promise((resolveDone, rejectDone) => {
      const timer = setTimeout(() => rejectDone(new Error('WS reconnect timed out')), 4000)
      const off = client.agent.subscribe(
        'sess-reconnect',
        (ev) => {
          received.push(ev)
          if (ev.type === 'delta' && ev.text === 'chunk-2') {
            clearTimeout(timer)
            off()
            resolveDone()
          }
        },
        { reconnectDelayMs: 100, maxReconnectDelayMs: 200 }
      )
    })
    assert.ok(received.some((e) => e.type === 'delta' && e.text === 'chunk-1'))
    assert.ok(received.some((e) => e.type === 'delta' && e.text === 'chunk-2'))
    assert.ok(bridge.getWsConnectCount() >= 2)
  })

  it('encodes 16kHz mono PCM16 WAV and calls STT, TTS, CUA, Schedule, Skills, MCP', async () => {
    // 48kHz 0.1s sine -> 16kHz mono PCM16 WAV (1600 samples = 3200 PCM bytes + 44 header = 3244 bytes)
    const inRate = 48000
    const samples = new Float32Array(4800)
    for (let i = 0; i < samples.length; i++) samples[i] = Math.sin((2 * Math.PI * 440 * i) / inRate) * 0.5
    const wav = encodePcm16Wav(samples, inRate, 16000)
    assert.equal(wav.byteLength, 44 + 1600 * 2)
    const view = new DataView(wav.buffer, wav.byteOffset, wav.byteLength)
    assert.equal(String.fromCharCode(wav[0], wav[1], wav[2], wav[3]), 'RIFF')
    assert.equal(String.fromCharCode(wav[8], wav[9], wav[10], wav[11]), 'WAVE')
    assert.equal(view.getUint16(22, true), 1) // mono
    assert.equal(view.getUint32(24, true), 16000) // 16kHz
    assert.equal(view.getUint16(34, true), 16) // 16-bit

    const client = createDSHApp({
      httpUrl: bridge.httpUrl,
      wsUrl: bridge.wsUrl,
      appId: 'demo-app',
      appToken: 'secret-tok-123',
    })

    // STT
    const cat = await client.stt.catalog()
    assert.equal(cat.providers[0].id, 'deepseek-stt')
    const tr = await client.stt.transcribe({ wavBase64: bytesToBase64(wav), language: 'zh' })
    assert.equal(tr.text, 'hello from mock stt')
    assert.equal(tr.receivedWav, true)
    assert.equal(tr.receivedAudio, true)
    const tr2 = await client.stt.transcribeWav(wav, { language: 'zh' })
    assert.equal(tr2.text, 'hello from mock stt')

    // TTS (JSON + binary)
    const ttsJson = await client.tts.synthesize({ text: 'Hello world', voice: 'zh-CN' })
    assert.ok(ttsJson.audioBase64.length > 20)
    const ttsBin = await client.tts.synthesize({ text: 'Binary test', format: 'binary-wav' })
    assert.equal(ttsBin.mimeType, 'audio/wav')
    assert.equal(base64ToBytes(ttsBin.audioBase64).byteLength, 44 + 160 * 2)

    // CUA (allowed + 403 denied)
    const cuaSt = await client.cua.status()
    assert.equal(cuaSt.available, true)
    const cuaOk = await client.cua.run({ action: 'click', params: { x: 10, y: 20 } })
    assert.equal(cuaOk.executed, 'click')
    await assert.rejects(
      () => client.cua.run({ action: 'forbidden_action' }),
      (err) => err instanceof DSHBridgeError && err.status === 403 && err.code === 'CAPABILITY_DENIED'
    )

    // Schedule CRUD
    const sList = await client.schedule.list()
    assert.equal(sList.schedules.length, 1)
    const sCreate = await client.schedule.create({ name: 'daily', cron: '0 9 * * *' })
    assert.equal(sCreate.id, 'sched-2')
    const sUpdate = await client.schedule.update('sched-2', { enabled: false })
    assert.equal(sUpdate.id, 'sched-2')
    const sDel = await client.schedule.delete('sched-2')
    assert.equal(sDel.deleted, 'sched-2')

    // Skills & MCP
    const sk = await client.skills.list()
    assert.deepEqual(sk.skills, ['app-builder', 'voice-notes'])
    const mcp = await client.mcp.list()
    assert.equal(mcp.servers[0].name, 'filesystem')
  })

  it('re-exports native APIs with delegation in shell and clear error outside shell', async () => {
    const noNative = createDSHApp({ httpUrl: bridge.httpUrl })
    assert.equal(noNative.isNativeShell, false)
    await assert.rejects(
      () => noNative.window.setTitle('Hi'),
      (err) => err instanceof DSHBridgeError && err.code === 'NATIVE_SHELL_UNAVAILABLE'
    )
    const noopOff = noNative.hotkey.onTrigger(() => {})
    assert.equal(typeof noopOff, 'function')
    noopOff()

    const calls = []
    const withNative = createDSHApp({
      native: {
        window: { setTitle: async (t) => { calls.push(['window.setTitle', t]); return { ok: true } } },
        floating: { toggle: async () => { calls.push(['floating.toggle']); return { ok: true, visible: true } } },
        tray: { setTitle: async (t) => { calls.push(['tray.setTitle', t]); return { ok: true } } },
        notify: { send: async (o) => { calls.push(['notify.send', o.title]); return { ok: true, id: 'n1', backend: 'un' } } },
        hotkey: { register: async (id, sc) => { calls.push(['hotkey.register', id, sc]); return { ok: true, id, shortcut: sc } } },
        system: { copyText: async (t) => { calls.push(['system.copyText', t]); return { ok: true } } },
        app: { reload: async () => { calls.push(['app.reload']); return { ok: true } } },
      },
    })
    assert.equal(withNative.isNativeShell, true)
    await withNative.window.setTitle('My Mac App')
    await withNative.floating.toggle()
    await withNative.tray.setTitle('42')
    await withNative.notify.send({ title: 'Done', body: 'Ready' })
    await withNative.hotkey.register('quick', 'cmd+shift+space')
    await withNative.system.copyText('copied')
    await withNative.app.reload()
    assert.equal(calls.length, 7)
    assert.deepEqual(calls[4], ['hotkey.register', 'quick', 'cmd+shift+space'])
  })

  it('silently auto-recovers via ensureDSH when Bridge port changes on network error', async () => {
    let ensureCalls = 0
    let currentUrl = 'http://127.0.0.1:1' // initially dead port
    const recoveringClient = createDSHApp({
      appId: 'demo-app',
      appToken: 'secret-tok-123',
      httpUrl: currentUrl,
      native: {
        dsh: {
          getRuntimeConfig: async () => ({
            appId: 'demo-app',
            appToken: 'secret-tok-123',
            httpUrl: currentUrl,
            wsUrl: bridge.wsUrl,
          }),
          ensureRunning: async () => {
            ensureCalls += 1
            currentUrl = bridge.httpUrl
            return { ok: true, httpUrl: bridge.httpUrl, wsUrl: bridge.wsUrl, started: true }
          },
        },
      },
    })
    const me = await recoveringClient.me()
    assert.equal(me.appId, 'demo-app')
    assert.equal(ensureCalls, 1)
  })

  it('runs dsh-app-cli.mjs across Bridge commands with --app-dir and --runtime-file', async () => {
    const baseArgs = [CLI_PATH, '--app-dir', appDir, '--runtime-file', runtimeFile]
    const runCli = async (...args) => {
      const { stdout } = await execFileAsync(process.execPath, [...baseArgs, ...args], { encoding: 'utf8' })
      return JSON.parse(stdout)
    }

    assert.equal((await runCli('health')).ok, true)
    assert.equal((await runCli('me')).appId, 'demo-app')
    assert.equal((await runCli('ensure-dsh', '--no-launch')).ok, true)

    const sess = await runCli('agent', 'create', '--preset', 'ptc', '--title', 'CLI Sess')
    assert.equal(sess.sessionId, 'sess-100')
    assert.equal((await runCli('agent', 'prompt', 'sess-100', 'hi from cli')).text, 'hi from cli')
    assert.equal((await runCli('agent', 'state', 'sess-100')).sessionId, 'sess-100')
    assert.ok((await runCli('agent', 'messages', 'sess-100')).lastAssistantText.length > 200)
    assert.equal((await runCli('agent', 'wait', 'sess-100')).reason, 'idle')
    assert.ok((await runCli('agent', 'ask', 'sess-100', 'full answer')).replyText.length > 200)

    // STT transcribe from real WAV file
    const wavPath = join(tmpDir, 'sample.wav')
    writeFileSync(wavPath, Buffer.from(encodePcm16Wav(new Float32Array(160), 16000, 16000)))
    const sttRes = await runCli('stt', 'transcribe', wavPath, '--language', 'en')
    assert.equal(sttRes.text, 'hello from mock stt')

    // TTS synthesize writing to --out
    const ttsOut = join(tmpDir, 'out.wav')
    const ttsRes = await runCli('tts', 'synthesize', 'Hello CLI', '--out', ttsOut)
    assert.equal(ttsRes.ok, true)
    assert.ok(readFileSync(ttsOut).byteLength > 44)

    // CUA & Schedule & Skills & MCP
    assert.equal((await runCli('cua', 'status')).available, true)
    assert.equal((await runCli('cua', 'run', '--action', 'screenshot')).executed, 'screenshot')
    assert.equal((await runCli('schedule', 'list')).schedules.length, 1)
    assert.equal((await runCli('schedule', 'create', '{"name":"t","cron":"* * * * *"}')).id, 'sched-2')
    assert.equal((await runCli('schedule', 'update', 'sched-2', '{"enabled":false}')).id, 'sched-2')
    assert.equal((await runCli('schedule', 'delete', 'sched-2')).deleted, 'sched-2')
    assert.deepEqual((await runCli('skills', 'list')).skills, ['app-builder', 'voice-notes'])
    assert.equal((await runCli('mcp', 'list')).servers[0].name, 'filesystem')
  })
})
