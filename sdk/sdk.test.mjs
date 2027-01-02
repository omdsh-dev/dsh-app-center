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
  const appSettingsSchema = [
    { key: 'autoTag', type: 'boolean', label: 'Auto Tag', default: true },
    { key: 'themeMode', type: 'select', label: 'Theme', default: 'auto' },
  ]
  const appSettingsValues = { autoTag: true, themeMode: 'auto' }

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
      return sendJson(200, {
        ok: true,
        sessionId: 'sess-100',
        preset: jsonBody?.preset || 'ptc',
        title: jsonBody?.title || 'Untitled',
        scopeKey: jsonBody?.scopeKey,
        hidden: jsonBody?.hidden ?? true,
      })
    }
    if (req.method === 'GET' && url.pathname === '/v1/agent/sessions') {
      const scopeKey = url.searchParams.get('scopeKey')
      const q = (url.searchParams.get('q') || '').trim().toLowerCase()
      const limit = url.searchParams.get('limit') ? Number(url.searchParams.get('limit')) : undefined
      const offset = url.searchParams.get('offset') ? Number(url.searchParams.get('offset')) : 0
      let list = [
        {
          id: 'sess-100',
          title: 'Pinned Transformer Chat',
          preview: 'Multi-head attention summary',
          pinned: true,
          running: true,
          messageCount: 4,
          ...(scopeKey ? { scopeKey } : {}),
        },
        {
          id: 'sess-101',
          title: 'Demo Follow-up',
          preview: 'Second session preview',
          pinned: false,
          running: false,
          messageCount: 2,
          ...(scopeKey ? { scopeKey } : {}),
        },
      ]
      if (q) {
        list = list.filter((s) => `${s.title} ${s.preview}`.toLowerCase().includes(q))
      }
      const total = list.length
      const sliced = limit !== undefined ? list.slice(offset, offset + limit) : list.slice(offset)
      return sendJson(200, {
        ok: true,
        sessions: scopeKey && !q && limit === undefined ? [sliced[0]] : sliced,
        total,
      })
    }
    if (req.method === 'PATCH' && url.pathname === '/v1/agent/sessions/sess-100') {
      return sendJson(200, { ok: true, sessionId: 'sess-100', session: jsonBody })
    }
    if (req.method === 'DELETE' && url.pathname === '/v1/agent/sessions/sess-100') {
      return sendJson(200, { ok: true, sessionId: 'sess-100', deleted: true })
    }
    if (req.method === 'POST' && url.pathname === '/v1/agent/sessions/sess-100/prompt') {
      const mode = jsonBody?.mode === 'steer' ? 'steer' : 'queue'
      return sendJson(200, {
        ok: true,
        sessionId: 'sess-100',
        requestId: 'req-mock-1',
        mode,
        accepted: true,
        text: jsonBody?.text,
        attachments: jsonBody?.attachments,
      })
    }
    if (req.method === 'POST' && url.pathname === '/v1/agent/sessions/sess-100/select-model') {
      return sendJson(200, {
        ok: true,
        model: {
          provider: jsonBody?.provider,
          model: jsonBody?.model,
          ...(jsonBody?.reasoningEffort ? { reasoningEffort: jsonBody.reasoningEffort } : {}),
        },
      })
    }
    if (req.method === 'GET' && url.pathname === '/v1/agent/model-catalog') {
      return sendJson(200, {
        ok: true,
        catalog: {
          default: { provider: 'deepseek', model: 'deepseek-v4-flash', reasoningEffort: 'high' },
          routableProviders: ['deepseek'],
          groups: [
            {
              id: 'deepseek',
              name: 'DeepSeek',
              models: [
                {
                  id: 'deepseek-v4-flash',
                  name: 'DeepSeek-V4-Flash',
                  reasoning: {
                    efforts: [
                      { id: 'low', name: 'Low' },
                      { id: 'high', name: 'High' },
                    ],
                    defaultEffort: 'high',
                  },
                },
              ],
            },
          ],
          failures: [],
        },
      })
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
        running: true,
        state: {
          running: true,
          model: { provider: 'deepseek', model: 'deepseek-v4-flash', reasoningEffort: 'high' },
        },
        cursor: 4,
        hasMore: false,
        lastAssistantText: fullReply,
        timeline: {
          trees: [{ id: 'tree-1', tasks: [{ id: 't1', parent: null, title: 'Read', status: 'done' }] }],
          activeTreeId: 'tree-1',
          error: null,
        },
        messages: [
          { role: 'user', text: 'Hello agent', seq: 1 },
          {
            role: 'assistant',
            text: fullReply,
            reasoning: 'Analyzed tool output',
            tools: [
              {
                id: 'tc-1',
                name: 'read_file',
                summary: 'notes/demo.md',
                input: '{"path":"notes/demo.md"}',
                output: '# Demo',
                status: 'done',
                durationMs: 42,
              },
            ],
            seq: 2,
          },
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
    if (req.method === 'POST' && url.pathname === '/v1/stt/record/start') {
      return sendJson(200, { ok: true, recordingId: 'rec-sdk-1' })
    }
    if (req.method === 'GET' && url.pathname === '/v1/stt/record/level') {
      return sendJson(200, { ok: true, recording: true, level: 0.5, durationMs: 200 })
    }
    if (req.method === 'POST' && url.pathname === '/v1/stt/record/stop') {
      return sendJson(200, { ok: true, wavBase64: 'UklGRg==', durationMs: 800, text: jsonBody?.transcribe ? 'voice note' : undefined })
    }
    if (req.method === 'POST' && url.pathname === '/v1/stt/record/cancel') {
      return sendJson(200, { ok: true })
    }
    if (req.method === 'POST' && url.pathname === '/v1/stt/auto-listen/start') {
      const broadcast = (payload) => {
        const frame = encodeWsTextFrame(JSON.stringify(payload))
        for (const sock of wsSockets) {
          try {
            sock.write(frame)
          } catch {}
        }
      }
      setTimeout(() => {
        broadcast({
          type: 'stt:auto-listen',
          event: 'speech-start',
          appId: validAppId,
          listenId: 'vad-1',
          bargeIn: Boolean(jsonBody?.bargeIn),
          ts: 1001,
        })
        broadcast({
          type: 'stt:auto-listen',
          event: 'level',
          appId: validAppId,
          listenId: 'vad-1',
          level: 0.72,
          speaking: true,
          paused: false,
          ts: 1002,
        })
        broadcast({
          type: 'stt:auto-listen',
          event: 'speech-end',
          appId: validAppId,
          listenId: 'vad-1',
          durationMs: 1120,
          ts: 1003,
        })
        broadcast({
          type: 'stt:auto-listen',
          event: 'utterance',
          appId: validAppId,
          listenId: 'vad-1',
          bargeIn: Boolean(jsonBody?.bargeIn),
          text: 'Hello continuous voice',
          durationMs: 1120,
          ts: 1004,
          ...(jsonBody?.includeAudio ? { wavBase64: 'UklGRg==' } : {}),
        })
      }, 20)
      return sendJson(200, {
        ok: true,
        listenId: 'vad-1',
        listening: true,
        paused: false,
        bargeIn: Boolean(jsonBody?.bargeIn),
        received: jsonBody,
      })
    }
    if (req.method === 'POST' && url.pathname === '/v1/stt/auto-listen/pause') {
      return sendJson(200, { ok: true, listening: true, paused: true })
    }
    if (req.method === 'POST' && url.pathname === '/v1/stt/auto-listen/resume') {
      return sendJson(200, { ok: true, listening: true, paused: false })
    }
    if (req.method === 'POST' && url.pathname === '/v1/stt/auto-listen/stop') {
      return sendJson(200, { ok: true, listening: false })
    }
    if (req.method === 'POST' && url.pathname === '/v1/ocr/local') {
      return sendJson(200, {
        ok: true,
        engine: 'apple-vision',
        text: 'Local Apple Vision OCR',
        fullText: 'Local Apple Vision OCR',
        lines: [
          { text: 'Local Apple Vision OCR', confidence: 0.99, box: { x: 0.1, y: 0.2, w: 0.6, h: 0.1 } },
        ],
        durationMs: 65,
        received: jsonBody,
      })
    }
    if (req.method === 'POST' && url.pathname === '/v1/ocr') {
      return sendJson(200, {
        ok: true,
        id: 'ocr-req-1',
        engine: jsonBody?.engine === 'apple' ? 'apple-vision' : 'deepseek',
        purpose: jsonBody?.purpose || 'text_recognition',
        pageCount: 2,
        pages: [
          { index: 0, text: 'Page 1 content', finishReason: 'stop' },
          { index: 1, text: 'Page 2 content', finishReason: 'stop' },
        ],
        fullText: 'Page 1 content\n\nPage 2 content',
        usage: { pages: 2, inputTokens: 120, outputTokens: 48 },
        received: jsonBody,
      })
    }
    if (req.method === 'POST' && url.pathname === '/v1/search') {
      return sendJson(200, {
        ok: true,
        mode: jsonBody?.mode || 'text',
        query: jsonBody?.query || '',
        provider: 'mock-search',
        results: [
          {
            title: 'DeepSeek Docs',
            url: 'https://deepseek.com/docs',
            snippet: 'Official documentation',
            ...(jsonBody?.mode !== 'text' ? { imageUrl: 'https://deepseek.com/img.png' } : {}),
            publishedAt: '2026-12-01T00:00:00.000Z',
          },
        ],
        received: jsonBody,
      })
    }
    if (req.method === 'POST' && url.pathname === '/v1/floating/open') {
      return sendJson(200, { ok: true, visible: true, received: jsonBody })
    }
    if (req.method === 'POST' && url.pathname === '/v1/floating/toggle') {
      return sendJson(200, { ok: true, visible: true, received: jsonBody })
    }
    if (req.method === 'POST' && url.pathname === '/v1/floating/resize') {
      return sendJson(200, { ok: true, received: jsonBody })
    }
    if (req.method === 'POST' && url.pathname === '/v1/floating/close') {
      return sendJson(200, { ok: true, visible: false, received: jsonBody })
    }
    if (req.method === 'POST' && url.pathname === '/v1/floating/hide') {
      return sendJson(200, { ok: true, visible: false, received: jsonBody })
    }
    if (req.method === 'POST' && url.pathname === '/v1/floating/show') {
      return sendJson(200, { ok: true, visible: true, received: jsonBody })
    }
    if (req.method === 'POST' && url.pathname === '/v1/floating/set-position') {
      return sendJson(200, { ok: true, received: jsonBody })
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

    if (req.method === 'GET' && url.pathname === '/v1/settings') {
      return sendJson(200, {
        ok: true,
        appId: validAppId,
        schema: appSettingsSchema,
        values: { ...appSettingsValues },
      })
    }
    if (req.method === 'PATCH' && url.pathname === '/v1/settings') {
      const patch = jsonBody?.values && typeof jsonBody.values === 'object' ? jsonBody.values : (jsonBody || {})
      const changedKeys = []
      for (const [k, v] of Object.entries(patch)) {
        if (appSettingsValues[k] !== v) {
          appSettingsValues[k] = v
          changedKeys.push(k)
        }
      }
      if (changedKeys.length > 0) {
        const frame = encodeWsTextFrame(
          JSON.stringify({
            type: 'settings:changed',
            appId: validAppId,
            values: { ...appSettingsValues },
            changedKeys,
            updatedAt: new Date().toISOString(),
          }),
        )
        for (const sock of wsSockets) {
          try {
            sock.write(frame)
          } catch {}
        }
      }
      return sendJson(200, {
        ok: true,
        appId: validAppId,
        values: { ...appSettingsValues },
        changedKeys,
      })
    }

    if (req.method === 'POST' && url.pathname === '/v1/dsh/delegate-session') {
      if (jsonBody?.prompt === 'BLOCKED') {
        return sendJson(403, {
          ok: false,
          code: 'DSH_DELEGATION_DISABLED',
          error: 'DSH delegation disabled.',
        })
      }
      return sendJson(200, {
        ok: true,
        session: {
          sessionId: 'dsh-del-42',
          appId: 'demo-app',
          appName: 'Demo App',
          title: jsonBody?.title || '[Demo App] 研究任务',
          cwd: jsonBody?.cwd || '/Users/demo/Research',
          preset: jsonBody?.preset || 'ptc',
          prompt: jsonBody?.prompt,
          ...(jsonBody?.model ? { model: jsonBody.model } : {}),
          running: true,
          createdAt: '2026-12-26T00:00:00.000Z',
        },
      })
    }
    if (req.method === 'POST' && url.pathname === '/v1/dsh/open-session') {
      return sendJson(200, { ok: true, sessionId: jsonBody?.sessionId })
    }
    if (req.method === 'GET' && url.pathname === '/v1/dsh/delegated-sessions') {
      return sendJson(200, {
        ok: true,
        sessions: [
          {
            sessionId: 'dsh-del-42',
            appId: 'demo-app',
            appName: 'Demo App',
            title: '复现实验',
            cwd: '/Users/demo/Research',
            preset: 'ptc',
            running: true,
            createdAt: '2026-12-26T00:00:00.000Z',
          },
        ],
      })
    }

    if (req.method === 'POST' && url.pathname === '/v1/system/write-file') {
      return sendJson(200, { ok: true, path: jsonBody?.path, bytes: String(jsonBody?.content || '').length })
    }
    if (req.method === 'POST' && url.pathname === '/v1/system/read-file') {
      return sendJson(200, {
        ok: true,
        path: jsonBody?.path,
        name: 'note.md',
        size: 11,
        encoding: jsonBody?.encoding || 'utf8',
        content: 'hello embed',
      })
    }
    if (req.method === 'POST' && url.pathname === '/v1/system/list-dir') {
      return sendJson(200, {
        ok: true,
        path: jsonBody?.path || '.',
        entries: [{ name: 'note.md', path: '/app/note.md', relativePath: 'note.md', isDirectory: false, size: 11, mtimeMs: 1 }],
      })
    }
    if (req.method === 'POST' && url.pathname === '/v1/system/mkdir') {
      return sendJson(200, { ok: true, path: jsonBody?.path })
    }
    if (req.method === 'POST' && url.pathname === '/v1/system/rename-file') {
      return sendJson(200, { ok: true, from: jsonBody?.from, to: jsonBody?.to })
    }
    if (req.method === 'POST' && url.pathname === '/v1/system/delete-file') {
      return sendJson(200, { ok: true, path: jsonBody?.path, deleted: true })
    }
    if (req.method === 'POST' && url.pathname === '/v1/system/pick-file') {
      return sendJson(200, { canceled: false, paths: ['/tmp/paper.pdf'] })
    }
    if (req.method === 'POST' && url.pathname === '/v1/system/save-file') {
      return sendJson(200, { canceled: false, path: '/tmp/report.docx' })
    }
    if (req.method === 'POST' && url.pathname === '/v1/system/reveal-in-finder') {
      return sendJson(200, { ok: true, path: jsonBody?.path })
    }
    if (req.method === 'POST' && url.pathname === '/v1/system/open-external') {
      return sendJson(200, { ok: true })
    }
    if (req.method === 'POST' && url.pathname === '/v1/net/fetch') {
      return sendJson(200, {
        ok: true,
        status: 200,
        statusText: 'OK',
        url: jsonBody?.url,
        contentType: 'application/xml',
        headers: {},
        body: jsonBody?.responseType === 'base64' ? Buffer.from('PDF').toString('base64') : '<feed/>',
        byteLength: 7,
      })
    }

    if (req.method === 'GET' && url.pathname === '/v1/llm/models') {
      return sendJson(200, {
        ok: true,
        configured: { primary: null, auxiliary: null },
        effective: {
          primary: { provider: 'deepseek', model: 'deepseek-v4-flash', reasoningEffort: 'high' },
          auxiliary: { provider: 'deepseek', model: 'deepseek-v4-flash', reasoningEffort: 'low' },
        },
        llmQueue: { active: 0, queued: 0, maxConcurrency: 20 },
        catalog: { default: null, routableProviders: ['deepseek'], groups: [], failures: [] },
      })
    }
    if (req.method === 'POST' && url.pathname === '/v1/llm/complete') {
      const hasImages =
        (Array.isArray(jsonBody?.images) && jsonBody.images.length > 0) ||
        (Array.isArray(jsonBody?.messages) &&
          jsonBody.messages.some(
            (m) =>
              Array.isArray(m?.content) &&
              m.content.some((p) => p && (p.type === 'image' || p.type === 'image_url')),
          ))
      if (hasImages && jsonBody?.prompt === 'simulate-text-only') {
        if (jsonBody?.allowImageFallback !== true) {
          return sendJson(400, {
            ok: false,
            code: 'IMAGE_UNSUPPORTED',
            error: 'Model does not support image input.',
          })
        }
        return sendJson(200, {
          ok: true,
          text: '{"columns":1,"fallback":true}',
          parsedJson: { columns: 1, fallback: true },
          jsonMode: 'native',
          jsonRetries: 0,
          imageFallbackUsed: true,
          finishReason: 'stop',
          model: { provider: 'deepseek', model: 'deepseek-v4-flash', reasoningEffort: 'low' },
        })
      }
      if (jsonBody?.json || jsonBody?.responseFormat || jsonBody?.jsonSchema) {
        return sendJson(200, {
          ok: true,
          text: hasImages ? '{"translated":"你好","vision":true}' : '{"translated":"你好"}',
          parsedJson: hasImages ? { translated: '你好', vision: true } : { translated: '你好' },
          jsonMode: 'native',
          jsonRetries: 0,
          finishReason: 'stop',
          model: { provider: 'deepseek', model: 'deepseek-v4-flash', reasoningEffort: 'low' },
        })
      }
      return sendJson(200, {
        ok: true,
        text: `completed(${jsonBody?.role || 'primary'}): ${jsonBody?.prompt || ''}`,
        finishReason: 'stop',
        usage: { inputTokens: 8, outputTokens: 4, totalTokens: 12 },
        model: {
          provider: 'deepseek',
          model: 'deepseek-v4-flash',
          reasoningEffort: jsonBody?.role === 'auxiliary' ? 'low' : 'high',
        },
      })
    }
    if (req.method === 'POST' && url.pathname === '/v1/llm/stream') {
      const imageFallbackUsed =
        Array.isArray(jsonBody?.images) &&
        jsonBody.images.length > 0 &&
        jsonBody?.allowImageFallback === true
      res.writeHead(200, { 'Content-Type': 'text/event-stream; charset=utf-8' })
      res.write(`data: ${JSON.stringify({ type: 'reasoning-delta', text: 'plan' })}\n\n`)
      res.write(`data: ${JSON.stringify({ type: 'text-delta', text: 'Part 1 ' })}\n\n`)
      res.write(`data: ${JSON.stringify({ type: 'text-delta', text: 'Part 2' })}\n\n`)
      res.write(`data: ${JSON.stringify({ type: 'usage', usage: { inputTokens: 5, outputTokens: 6 } })}\n\n`)
      res.write(
        `data: ${JSON.stringify({
          type: 'done',
          text: 'Part 1 Part 2',
          reasoning: 'plan',
          ...(imageFallbackUsed ? { imageFallbackUsed: true } : {}),
          finishReason: 'stop',
          model: { provider: 'deepseek', model: 'deepseek-v4-flash', reasoningEffort: 'high' },
        })}\n\n`,
      )
      res.end()
      return
    }

    if (req.method === 'GET' && url.pathname === '/v1/capabilities') {
      const appIdFilter = url.searchParams.get('appId')
      const caps = [
        {
          appId: 'knowledge-studio',
          appName: '随记',
          namespace: 'app.knowledge-studio',
          endpoint: 'app.knowledge-studio/searchNotes',
          action: 'searchNotes',
          description: 'Search notes',
          mode: 'headless',
          readOnly: true,
          inputSchema: { type: 'object', properties: { query: { type: 'string' } }, required: ['query'] },
          online: true,
        },
        {
          appId: 'demo-app',
          appName: 'Demo App',
          namespace: 'app.demo-app',
          endpoint: 'app.demo-app/openNote',
          action: 'openNote',
          description: 'Open note in UI',
          mode: 'ui-rpc',
          wakeMode: 'auto',
          readOnly: false,
          inputSchema: { type: 'object', properties: { path: { type: 'string' } }, required: ['path'] },
          online: true,
        },
      ]
      return sendJson(200, {
        ok: true,
        capabilities: appIdFilter ? caps.filter((c) => c.appId === appIdFilter) : caps,
      })
    }
    const capInvokeMatch = /^\/v1\/capabilities\/([^/]+)\/([^/]+)$/.exec(url.pathname)
    if (req.method === 'POST' && capInvokeMatch) {
      return sendJson(200, {
        ok: true,
        appId: decodeURIComponent(capInvokeMatch[1]),
        action: decodeURIComponent(capInvokeMatch[2]),
        mode: 'headless',
        durationMs: 12,
        result: { echoed: jsonBody?.input ?? null, options: jsonBody?.options ?? null },
      })
    }

    if (req.method === 'POST' && url.pathname === '/v1/capture/screen') {
      return sendJson(200, {
        ok: true,
        dataUrl: 'data:image/png;base64,iVBORw0KGgo=',
        mimeType: 'image/png',
        width: 1280,
        height: 720,
        ...(jsonBody?.save
          ? {
              savedPath: '/tmp/demo-app/data/captures/snap.png',
              relativePath: 'data/captures/snap.png',
            }
          : {}),
      })
    }
    if (req.method === 'GET' && url.pathname === '/v1/capture/clipboard') {
      return sendJson(200, {
        ok: true,
        kind: 'text',
        text: 'mock clipboard',
      })
    }
    if (req.method === 'GET' && url.pathname === '/v1/dsh/live-sessions') {
      const includeHidden = url.searchParams.get('includeHidden') === 'true'
      return sendJson(200, {
        ok: true,
        updatedAt: '2026-12-27T10:00:00.000Z',
        summary: {
          totalSessions: includeHidden ? 2 : 1,
          runningCount: 1,
          attentionCount: 0,
          totalTasks: 4,
          doneTasks: 2,
          activeTasks: 1,
          progressRatio: 0.5,
        },
        recentWorkspaces: [{ path: '/tmp/demo-workspace', name: 'demo-workspace' }],
        sessions: [
          {
            sessionId: 'sess-100',
            title: 'Live Session',
            running: true,
            hidden: false,
            pendingInput: [],
            needsAttention: false,
            timeline: null,
            taskStats: { total: 4, done: 2, active: 1, pending: 1, blocked: 0 },
            liveActivity: { phase: 'thinking', activeSubagents: 0 },
          },
        ],
      })
    }
    if (req.method === 'POST' && url.pathname === '/v1/dsh/prompt-session') {
      return sendJson(200, {
        ok: true,
        sessionId: jsonBody?.sessionId,
        mode: jsonBody?.mode || 'queue',
      })
    }
    if (req.method === 'GET' && url.pathname === '/v1/screenshot-actions') {
      return sendJson(200, {
        ok: true,
        actions: [
          {
            id: 'app:knowledge-studio:saveNote',
            kind: 'app-capability',
            label: '一键入随记',
            description: 'Save screenshot to notes',
            sourceId: 'knowledge-studio',
            sourceName: '随记',
            appId: 'knowledge-studio',
            action: 'saveNote',
            imageParam: 'source',
            textParam: 'content',
            online: true,
          },
        ],
      })
    }
    const shotActionMatch = /^\/v1\/screenshot-actions\/([^/]+)\/invoke$/.exec(url.pathname)
    if (req.method === 'POST' && shotActionMatch) {
      return sendJson(200, {
        ok: true,
        id: decodeURIComponent(shotActionMatch[1]),
        kind: 'app-capability',
        result: { received: jsonBody },
        durationMs: 9,
      })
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
          } else if (parsed.type === 'capability:register' && Array.isArray(parsed.actions)) {
            socket.write(
              encodeWsTextFrame(
                JSON.stringify({
                  type: 'capability:registered',
                  actions: parsed.actions,
                }),
              ),
            )
            // Immediately dispatch a test capability:invoke frame for 'openNote' when registered
            if (parsed.actions.includes('openNote')) {
              socket.write(
                encodeWsTextFrame(
                  JSON.stringify({
                    type: 'capability:invoke',
                    requestId: 'req-cap-1',
                    appId: validAppId,
                    action: 'openNote',
                    input: { path: 'notes/hello.md' },
                  }),
                ),
              )
            }
          } else if (parsed.type === 'subscribe-live-sessions') {
            socket.write(
              encodeWsTextFrame(
                JSON.stringify({
                  type: 'live-sessions:subscribed',
                }),
              ),
            )
            socket.write(
              encodeWsTextFrame(
                JSON.stringify({
                  type: 'dsh:timeline-update',
                  sessionId: 'sess-100',
                  reason: 'timeline',
                  at: '2026-12-27T10:00:01.000Z',
                }),
              ),
            )
          } else if (parsed.type === 'capability:result') {
            server.emit('capabilityResult', parsed)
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
        server,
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
    assert.equal(listed.sessions.length, 2)
    assert.equal(listed.total, 2)
    assert.equal(listed.sessions[0].pinned, true)
    assert.equal(listed.sessions[0].running, true)
    assert.equal(listed.sessions[1].running, false)

    const queried = await client.agent.listSessions({ q: 'transformer', limit: 1, offset: 0 })
    assert.equal(queried.sessions.length, 1)
    assert.equal(queried.sessions[0].id, 'sess-100')

    const prompted = await client.agent.prompt('sess-100', { text: 'Hello agent', mode: 'steer' })
    assert.equal(prompted.accepted, true)
    assert.equal(prompted.text, 'Hello agent')

    const st = await client.agent.getState('sess-100')
    assert.equal(st.sessionId, 'sess-100')

    const msgs = await client.agent.getMessages('sess-100', { maxMessages: 10 })
    assert.equal(msgs.messages.length, 2)
    assert.equal(msgs.messages[1].reasoning, 'Analyzed tool output')
    assert.equal(msgs.messages[1].tools?.[0]?.summary, 'notes/demo.md')
    assert.equal(msgs.messages[1].tools?.[0]?.durationMs, 42)
    assert.equal(msgs.timeline?.activeTreeId, 'tree-1')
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

    // Model catalog, session model selection, steer/queue helpers, and running-state hydration
    const catalogRes = await client.agent.getModelCatalog()
    assert.equal(catalogRes.ok, true)
    assert.equal(catalogRes.catalog.default?.provider, 'deepseek')
    assert.equal(catalogRes.catalog.default?.model, 'deepseek-v4-flash')
    assert.deepEqual(catalogRes.catalog.routableProviders, ['deepseek'])
    assert.equal(catalogRes.catalog.groups.length, 1)
    assert.deepEqual(catalogRes.catalog.failures, [])

    const selectedRes = await client.agent.selectModel('sess-100', {
      provider: 'deepseek',
      model: 'deepseek-v4-flash',
      reasoningEffort: 'low',
    })
    assert.equal(selectedRes.ok, true)
    assert.deepEqual(selectedRes.model, {
      provider: 'deepseek',
      model: 'deepseek-v4-flash',
      reasoningEffort: 'low',
    })

    await assert.rejects(
      () => client.agent.selectModel('', { provider: 'deepseek', model: 'deepseek-v4-flash' }),
      (err) => err instanceof DSHBridgeError && err.code === 'INVALID_ARG',
    )
    await assert.rejects(
      () => client.agent.selectModel('sess-100', { provider: 'deepseek' }),
      (err) => err instanceof DSHBridgeError && err.code === 'INVALID_ARG',
    )

    const steered = await client.agent.steer('sess-100', 'Interrupt with new focus', {
      attachments: [{ type: 'file', path: 'notes/a.md' }],
    })
    assert.equal(steered.ok, true)
    assert.equal(steered.mode, 'steer')
    assert.equal(steered.text, 'Interrupt with new focus')
    assert.deepEqual(steered.attachments, [{ type: 'file', path: 'notes/a.md' }])

    const queued = await client.agent.queue('sess-100', 'Follow up afterwards', {
      attachments: [{ type: 'file', path: 'notes/b.md' }],
    })
    assert.equal(queued.ok, true)
    assert.equal(queued.mode, 'queue')
    assert.equal(queued.text, 'Follow up afterwards')
    assert.deepEqual(queued.attachments, [{ type: 'file', path: 'notes/b.md' }])

    assert.equal(msgs.running, true)
    assert.equal(msgs.state?.running, true)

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

  it('auto-detects window.__DSH_APP_EMBED__, routes DSHApp.system.* to Bridge, and supports DSHApp.net.fetch', async () => {
    const prevEmbed = globalThis.__DSH_APP_EMBED__
    globalThis.__DSH_APP_EMBED__ = {
      appId: 'demo-app',
      token: 'secret-tok-123',
      httpUrl: bridge.httpUrl,
      wsUrl: bridge.wsUrl,
      embedded: true,
    }
    try {
      const embedClient = createDSHApp()
      assert.equal(embedClient.isNativeShell, false)
      assert.equal(embedClient.isEmbedded, true)

      const w = await embedClient.system.writeFile({ path: 'vault/note.md', content: 'hello embed' })
      assert.equal(w.ok, true)

      const r = await embedClient.system.readFile('vault/note.md')
      assert.equal(r.ok, true)
      assert.equal(r.content, 'hello embed')

      const l = await embedClient.system.listDir('vault')
      assert.equal(l.ok, true)
      assert.equal(l.entries[0].name, 'note.md')

      assert.equal((await embedClient.system.mkdir('vault/new-folder')).ok, true)
      assert.equal((await embedClient.system.renameFile({ from: 'vault/a.md', to: 'vault/b.md' })).to, 'vault/b.md')
      assert.equal((await embedClient.system.deleteFile('vault/b.md')).deleted, true)

      const picked = await embedClient.system.pickFile({ allowedExtensions: ['pdf'] })
      assert.deepEqual(picked.paths, ['/tmp/paper.pdf'])

      const saved = await embedClient.system.saveFile({ defaultName: 'report.docx' })
      assert.equal(saved.path, '/tmp/report.docx')

      assert.equal((await embedClient.system.revealInFinder('/tmp/report.docx')).ok, true)
      assert.equal((await embedClient.system.openExternal('https://arxiv.org')).ok, true)

      const fetched = await embedClient.net.fetch('https://export.arxiv.org/api/query?id_list=2312.00752')
      assert.equal(fetched.ok, true)
      assert.equal(fetched.body, '<feed/>')

      const fetchedPdf = await embedClient.net.fetch('https://arxiv.org/pdf/2312.00752.pdf', { responseType: 'base64' })
      assert.equal(Buffer.from(fetchedPdf.body, 'base64').toString('utf8'), 'PDF')

      // Direct stateless zero-session LLM API (`DSHApp.llm.*`)
      const llmModels = await embedClient.llm.getModels()
      assert.equal(llmModels.ok, true)
      assert.equal(llmModels.effective.primary.reasoningEffort, 'high')
      assert.equal(llmModels.effective.auxiliary.reasoningEffort, 'low')
      assert.equal(llmModels.llmQueue?.maxConcurrency, 20)

      const llmComp = await embedClient.llm.complete({ role: 'auxiliary', prompt: 'translate hi' })
      assert.equal(llmComp.ok, true)
      assert.equal(llmComp.text, 'completed(auxiliary): translate hi')

      const llmJson = await embedClient.llm.complete({
        role: 'auxiliary',
        prompt: 'translate hi',
        responseFormat: 'json_object',
        jsonMaxRetries: 3,
      })
      assert.equal(llmJson.ok, true)
      assert.equal(llmJson.jsonMode, 'native')
      assert.equal(llmJson.jsonRetries, 0)
      assert.deepEqual(llmJson.parsedJson, { translated: '你好' })

      // Multimodal Direct-LLM: images + jsonSchema, IMAGE_UNSUPPORTED, and allowImageFallback
      const samplePng = 'data:image/png;base64,iVBORw0KGgo='
      const llmVision = await embedClient.llm.complete({
        role: 'auxiliary',
        prompt: 'inspect page',
        images: [samplePng],
        jsonSchema: { name: 'page_layout', schema: { type: 'object' } },
      })
      assert.equal(llmVision.ok, true)
      assert.deepEqual(llmVision.parsedJson, { translated: '你好', vision: true })

      await assert.rejects(
        () =>
          embedClient.llm.complete({
            prompt: 'simulate-text-only',
            images: [{ mediaType: 'image/png', data: 'iVBORw0KGgo=' }],
            allowImageFallback: false,
            json: true,
          }),
        (err) => err instanceof DSHBridgeError && err.code === 'IMAGE_UNSUPPORTED' && err.status === 400,
      )

      const llmImgFallback = await embedClient.llm.complete({
        prompt: 'simulate-text-only',
        messages: [
          {
            role: 'user',
            content: [
              { type: 'text', text: 'fallback test' },
              { type: 'image', mediaType: 'image/png', data: 'iVBORw0KGgo=' },
            ],
          },
        ],
        allowImageFallback: true,
        json: true,
      })
      assert.equal(llmImgFallback.ok, true)
      assert.equal(llmImgFallback.imageFallbackUsed, true)
      assert.deepEqual(llmImgFallback.parsedJson, { columns: 1, fallback: true })

      const chunks = []
      const llmStreamed = await embedClient.llm.stream(
        { role: 'primary', prompt: 'stream me', images: [samplePng], allowImageFallback: true },
        (ch) => chunks.push(ch),
      )
      assert.equal(llmStreamed.ok, true)
      assert.equal(llmStreamed.text, 'Part 1 Part 2')
      assert.equal(llmStreamed.reasoning, 'plan')
      assert.equal(llmStreamed.imageFallbackUsed, true)
      assert.ok(chunks.some((c) => c.type === 'text-delta' && c.text === 'Part 1 '))
      assert.ok(chunks.some((c) => c.type === 'done' && c.imageFallbackUsed === true))

      // Wave 1 Helper-backed STT recording, floating window, and hidden-tag sessions CRUD
      assert.equal((await embedClient.stt.recordStart()).recordingId, 'rec-sdk-1')
      assert.equal((await embedClient.stt.recordLevel()).level, 0.5)
      assert.equal((await embedClient.stt.recordStop({ transcribe: true })).text, 'voice note')
      assert.equal((await embedClient.stt.recordCancel()).ok, true)

      assert.equal((await embedClient.floating.open({ width: 420, height: 72 })).visible, true)
      assert.equal((await embedClient.floating.toggle()).visible, true)
      assert.equal((await embedClient.floating.resize(420, 300)).ok, true)
      assert.equal((await embedClient.floating.close()).visible, false)

      const scopedSess = await embedClient.agent.createSession({ scopeKey: 'note:42', hidden: true, title: 'Note Chat' })
      assert.equal(scopedSess.scopeKey, 'note:42')
      const listedScoped = await embedClient.agent.listSessions('note:42')
      assert.equal(listedScoped.sessions[0].scopeKey, 'note:42')
      const msgs = await embedClient.agent.getSessionMessages('sess-100')
      assert.equal(msgs.ok, true)
      assert.equal(msgs.timeline?.activeTreeId, 'tree-1')
      const updatedSess = await embedClient.agent.updateSession('sess-100', {
        title: 'Renamed',
        pinned: true,
        messageCount: 5,
      })
      assert.equal(updatedSess.ok, true)
      assert.equal(updatedSess.session.pinned, true)
      assert.equal(updatedSess.session.messageCount, 5)
      assert.equal((await embedClient.agent.deleteSession('sess-100')).deleted, true)
    } finally {
      if (prevEmbed === undefined) delete globalThis.__DSH_APP_EMBED__
      else globalThis.__DSH_APP_EMBED__ = prevEmbed
    }
  })

  it('supports DSHApp.capabilities discovery, cross-app invoke, and UI-RPC WS handler dispatch', async () => {
    const client = createDSHApp({
      httpUrl: bridge.httpUrl,
      wsUrl: bridge.wsUrl,
      appId: 'demo-app',
      appToken: 'secret-tok-123',
    })

    // 1. Discover all and filtered capabilities
    const allCaps = await client.capabilities.list()
    assert.equal(allCaps.ok, true)
    assert.equal(allCaps.capabilities.length, 2)
    const filtered = await client.capabilities.list('knowledge-studio')
    assert.equal(filtered.capabilities.length, 1)
    assert.equal(filtered.capabilities[0].action, 'searchNotes')

    // 2. Cross-app invoke over Bridge HTTP
    const invoked = await client.capabilities.invoke(
      'knowledge-studio',
      'searchNotes',
      { query: 'attention' },
      { timeoutMs: 5000 },
    )
    assert.equal(invoked.ok, true)
    assert.deepEqual(invoked.result, {
      echoed: { query: 'attention' },
      options: { timeoutMs: 5000 },
    })

    // 3. Register UI-RPC handler -> auto-opens WS, receives capability:invoke, sends capability:result
    const resultPromise = new Promise((resolveRes, rejectRes) => {
      const timer = setTimeout(() => rejectRes(new Error('Timed out waiting for capability:result')), 3000)
      bridge.server.once('capabilityResult', (frame) => {
        clearTimeout(timer)
        resolveRes(frame)
      })
    })
    const unregister = client.capabilities.registerHandler('openNote', async (input) => ({
      opened: true,
      notePath: input.path,
    }))
    try {
      const resultFrame = await resultPromise
      assert.equal(resultFrame.requestId, 'req-cap-1')
      assert.equal(resultFrame.ok, true)
      assert.deepEqual(resultFrame.result, { opened: true, notePath: 'notes/hello.md' })
    } finally {
      unregister()
    }
  })

  it('supports DSHApp.dsh delegation endpoints and DSHUI.renderDelegationCard', async () => {
    const client = createDSHApp({
      httpUrl: bridge.httpUrl,
      wsUrl: bridge.wsUrl,
      appId: 'demo-app',
      appToken: 'secret-tok-123',
    })

    const delegated = await client.dsh.delegateSession({
      title: '复现论文实验',
      prompt: '搭建训练脚本并跑通验证集',
      cwd: '/Users/demo/Research/paper-1',
      createDir: true,
      model: { provider: 'deepseek', model: 'deepseek-v4-flash', reasoningEffort: 'high' },
    })
    assert.equal(delegated.ok, true)
    assert.equal(delegated.session.sessionId, 'dsh-del-42')
    assert.equal(delegated.session.title, '复现论文实验')
    assert.deepEqual(delegated.session.model, {
      provider: 'deepseek',
      model: 'deepseek-v4-flash',
      reasoningEffort: 'high',
    })

    const opened = await client.dsh.openSession('dsh-del-42')
    assert.equal(opened.ok, true)
    assert.equal(opened.sessionId, 'dsh-del-42')

    const list = await client.dsh.listDelegatedSessions()
    assert.equal(list.ok, true)
    assert.equal(list.sessions.length, 1)

    await assert.rejects(
      () => client.dsh.delegateSession({ prompt: 'BLOCKED' }),
      (err) => err instanceof DSHBridgeError && err.status === 403 && err.code === 'DSH_DELEGATION_DISABLED',
    )

    // Test DSHUI.renderDelegationCard in Node via lightweight DOM stub
    const prevDocument = globalThis.document
    const prevDSHUI = globalThis.DSHUI
    const prevHTMLElement = globalThis.HTMLElement
    const makeEl = (tag) => {
      const listeners = new Map()
      return {
        tagName: tag.toUpperCase(),
        className: '',
        textContent: '',
        title: '',
        type: '',
        dataset: {},
        children: [],
        appendChild(child) {
          this.children.push(child)
          return child
        },
        addEventListener(evt, fn) {
          listeners.set(evt, fn)
        },
        click() {
          listeners.get('click')?.({ preventDefault() {}, stopPropagation() {} })
        },
      }
    }
    globalThis.document = { createElement: makeEl }
    globalThis.HTMLElement = class {}
    delete globalThis.DSHUI
    try {
      const uiSrc = readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'dsh-ui.js'), 'utf8')
      // Execute classic script in current globalThis
      new Function(uiSrc)()
      assert.equal(typeof globalThis.DSHUI?.renderDelegationCard, 'function')

      let openedWith = null
      const card = globalThis.DSHUI.renderDelegationCard(delegated.session, {
        onOpen: (s) => {
          openedWith = s
        },
      })
      assert.ok(card.className.includes('dsh-delegation-card'))
      assert.equal(card.dataset.sessionId, 'dsh-del-42')
      const header = card.children[0]
      const openBtn = header.children[1]
      assert.equal(openBtn.textContent, '前往 DSH 查看 →')
      openBtn.click()
      assert.equal(openedWith?.sessionId, 'dsh-del-42')

      const pathPill = card.children[2].children[0]
      assert.equal(pathPill.textContent, '~/Research/paper-1')
      assert.equal(pathPill.title, '/Users/demo/Research/paper-1')
    } finally {
      if (prevDocument === undefined) delete globalThis.document
      else globalThis.document = prevDocument
      if (prevDSHUI === undefined) delete globalThis.DSHUI
      else globalThis.DSHUI = prevDSHUI
      if (prevHTMLElement === undefined) delete globalThis.HTMLElement
      else globalThis.HTMLElement = prevHTMLElement
    }
  })

  it('handles zero-TCC dsh-capture-screenshot postMessage with canvas/svg inlining and graceful fallback', async () => {
    const sdkSrc = readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'dsh-app-sdk.js'), 'utf8')
    const makeDomNode = (tag, extra = {}) => {
      const attrs = new Map()
      const node = {
        nodeType: 1,
        tagName: tag.toUpperCase(),
        children: [],
        parentNode: null,
        textContent: '',
        ...extra,
        setAttribute(k, v) {
          attrs.set(k, String(v))
        },
        getAttribute(k) {
          return attrs.has(k) ? attrs.get(k) : null
        },
        removeAttribute(k) {
          attrs.delete(k)
        },
        appendChild(child) {
          child.parentNode = this
          this.children.push(child)
          return child
        },
        removeChild(child) {
          const idx = this.children.indexOf(child)
          if (idx >= 0) this.children.splice(idx, 1)
          child.parentNode = null
        },
        replaceChild(next, old) {
          const idx = this.children.indexOf(old)
          if (idx >= 0) {
            next.parentNode = this
            this.children[idx] = next
            old.parentNode = null
          }
        },
        cloneNode() {
          const cloned = makeDomNode(tag)
          for (const [k, v] of attrs.entries()) cloned.setAttribute(k, v)
          cloned.textContent = this.textContent
          for (const ch of this.children) {
            cloned.appendChild(ch.cloneNode(true))
          }
          return cloned
        },
        getBoundingClientRect() {
          return { width: 24, height: 24 }
        },
      }
      return node
    }

    let failCanvasExport = false
    let capturedSvgUrl = ''
    const messageHandlers = []
    const postedReplies = []

    const origCanvas = makeDomNode('canvas', {
      toDataURL: () => 'data:image/png;base64,Q0FOVkFT',
    })
    const origSvg = makeDomNode('svg')
    const origScript = makeDomNode('script')
    const body = makeDomNode('body')
    body.appendChild(origCanvas)
    body.appendChild(origSvg)
    body.appendChild(origScript)

    const fakeDoc = {
      documentElement: {
        clientWidth: 640,
        clientHeight: 400,
        dataset: { theme: 'light' },
        style: {},
      },
      body,
      createElement(tag) {
        if (tag.toLowerCase() === 'canvas') {
          return {
            tagName: 'CANVAS',
            width: 0,
            height: 0,
            getContext() {
              return {
                scale() {},
                fillStyle: '',
                fillRect() {},
                drawImage() {},
              }
            },
            toDataURL() {
              if (failCanvasExport) throw new Error('SecurityError: tainted canvas')
              return 'data:image/png;base64,U0NSRUVOU0hPVA=='
            },
          }
        }
        return makeDomNode(tag)
      },
    }

    const fakeWin = {
      innerWidth: 640,
      innerHeight: 400,
      devicePixelRatio: 2,
      scrollX: 0,
      scrollY: 0,
      document: fakeDoc,
      getComputedStyle(el) {
        const bg = el === body ? 'rgb(255, 255, 255)' : 'transparent'
        return {
          display: 'block',
          visibility: 'visible',
          backgroundColor: bg,
          getPropertyValue(prop) {
            if (prop === 'display') return 'block'
            if (prop === 'background-color') return bg
            return ''
          },
        }
      },
      XMLSerializer: class {
        serializeToString(el) {
          const walk = (n) => {
            const tag = n.tagName.toLowerCase()
            const src = n.getAttribute('src')
            const xmlns = n.getAttribute('xmlns')
            const attrStr = [
              xmlns ? ` xmlns="${xmlns}"` : '',
              src ? ` src="${src}"` : '',
            ].join('')
            return `<${tag}${attrStr}>${n.children.map(walk).join('')}</${tag}>`
          }
          return walk(el)
        }
      },
      Image: class {
        set src(val) {
          capturedSvgUrl = val
          queueMicrotask(() => this.onload?.())
        }
      },
      addEventListener(type, fn) {
        if (type === 'message') messageHandlers.push(fn)
      },
      parent: {
        postMessage(msg) {
          postedReplies.push(msg)
        },
      },
    }

    // Evaluate SDK IIFE against our isolated fakeWin root
    const runner = new Function(
      'window',
      'globalThis',
      'module',
      sdkSrc.replace(
        /\(typeof globalThis !== 'undefined' \? globalThis : typeof window !== 'undefined' \? window : this\)\s*$/,
        '(window)',
      ),
    )
    runner(fakeWin, fakeWin, undefined)
    assert.equal(messageHandlers.length, 1, 'SDK must attach message listener')

    // 1. Successful capture
    messageHandlers[0]({
      data: { type: 'dsh-capture-screenshot', requestId: 'req-shot-1' },
      source: fakeWin.parent,
    })
    await new Promise((r) => setTimeout(r, 40))
    assert.equal(postedReplies.length, 1)
    assert.equal(postedReplies[0].type, 'dsh-capture-screenshot-result')
    assert.equal(postedReplies[0].requestId, 'req-shot-1')
    assert.equal(postedReplies[0].ok, true)
    assert.equal(postedReplies[0].dataUrl, 'data:image/png;base64,U0NSRUVOU0hPVA==')
    const decodedSvg = decodeURIComponent(capturedSvgUrl)
    assert.ok(decodedSvg.includes('foreignObject'), 'must serialize inside SVG foreignObject')
    assert.ok(decodedSvg.includes('data:image/png;base64,Q0FOVkFT'), 'canvas must be rasterized to img')
    assert.ok(decodedSvg.includes('xmlns="http://www.w3.org/2000/svg"'), 'inline svg must keep xmlns')
    assert.ok(!decodedSvg.includes('<script'), 'script tags must be stripped')

    // 2. Graceful fallback when canvas export is blocked/tainted
    failCanvasExport = true
    messageHandlers[0]({
      data: { type: 'dsh-capture-screenshot', requestId: 'req-shot-2' },
      source: fakeWin.parent,
    })
    await new Promise((r) => setTimeout(r, 40))
    assert.equal(postedReplies.length, 2)
    assert.equal(postedReplies[1].requestId, 'req-shot-2')
    assert.equal(postedReplies[1].ok, false)
    assert.ok(postedReplies[1].error?.includes('tainted'))
  })

  it('exposes DSHApp.capture, DSHApp.dsh live-session APIs, and DSHApp.screenshotActions', async () => {
    const client = createDSHApp({
      httpUrl: bridge.httpUrl,
      wsUrl: bridge.wsUrl,
      appId: 'demo-app',
      appToken: 'secret-tok-123',
    })

    // 1. Capture screen & clipboard
    const cap = await client.capture.screen({ mode: 'region', maxDimension: 1280, save: true, filename: 'snap.png' })
    assert.equal(cap.ok, true)
    assert.equal(cap.width, 1280)
    assert.equal(cap.relativePath, 'data/captures/snap.png')

    const cb = await client.capture.clipboard()
    assert.equal(cb.ok, true)
    assert.equal(cb.kind, 'text')
    assert.equal(cb.text, 'mock clipboard')

    // 2. Live multi-session timeline & promptSession
    const live = await client.dsh.listLiveSessions()
    assert.equal(live.ok, true)
    assert.equal(live.summary.totalSessions, 1)
    assert.equal(live.sessions[0].sessionId, 'sess-100')

    const liveAll = await client.dsh.listLiveSessions({ includeHidden: true })
    assert.equal(liveAll.summary.totalSessions, 2)

    const prompted = await client.dsh.promptSession('sess-100', { text: 'Focus on tests', mode: 'steer' })
    assert.equal(prompted.ok, true)
    assert.equal(prompted.sessionId, 'sess-100')
    assert.equal(prompted.mode, 'steer')

    await assert.rejects(
      () => client.dsh.promptSession('', { text: 'hello' }),
      (err) => err instanceof DSHBridgeError && err.code === 'INVALID_ARG',
    )
    await assert.rejects(
      () => client.dsh.promptSession('sess-100', { text: '   ' }),
      (err) => err instanceof DSHBridgeError && err.code === 'INVALID_ARG',
    )

    // 3. subscribeLiveSessions receives WS dsh:timeline-update push
    const liveEvents = []
    await new Promise((resolveDone, rejectDone) => {
      const timer = setTimeout(() => rejectDone(new Error('subscribeLiveSessions timed out')), 3000)
      const unsub = client.dsh.subscribeLiveSessions(
        (ev) => {
          liveEvents.push(ev)
          if (ev.type === 'dsh:timeline-update' && ev.sessionId === 'sess-100') {
            clearTimeout(timer)
            unsub()
            resolveDone()
          }
        },
        { fallbackPoll: false },
      )
    })
    assert.equal(liveEvents[0].reason, 'timeline')

    // 4. Screenshot quick actions list & invoke
    const actions = await client.screenshotActions.list()
    assert.equal(actions.ok, true)
    assert.equal(actions.actions[0].id, 'app:knowledge-studio:saveNote')

    const invoked = await client.screenshotActions.invoke('app:knowledge-studio:saveNote', {
      imagePath: '/tmp/demo-app/data/captures/snap.png',
      prompt: 'Save this',
    })
    assert.equal(invoked.ok, true)
    assert.equal(invoked.id, 'app:knowledge-studio:saveNote')
    assert.equal(invoked.result.received.prompt, 'Save this')

    await assert.rejects(
      () => client.screenshotActions.invoke('', {}),
      (err) => err instanceof DSHBridgeError && err.code === 'INVALID_ARG',
    )
  })

  it('automatically applies standalone .app traffic-light & quick-edit safe insets on native shell bootstrap', () => {
    const props = new Map()
    const dataset = {}
    const fakeWin = {
      dshNative: {
        meta: {
          isNativeShell: true,
          titleBarStyle: 'hiddenInset',
          titleBarHeight: 38,
          quickEditEnabled: true,
        },
      },
      document: {
        documentElement: {
          dataset,
          style: {
            setProperty(name, value) {
              props.set(name, value)
            },
          },
        },
      },
    }
    const rawSdk = readFileSync(join(__dirname, 'dsh-app-sdk.js'), 'utf8')
    const fn = new Function('globalThis', 'window', rawSdk)
    fn(fakeWin, fakeWin)

    assert.equal(dataset.shell, 'hiddenInset')
    assert.equal(dataset.quickEdit, '1')
    assert.equal(props.get('--dsh-safe-top-left'), '78px')
    assert.equal(props.get('--dsh-safe-top-right'), '48px')
    assert.equal(props.get('--dsh-titlebar-height'), '38px')
  })

  it('supports DSHApp.settings.get, getSchema, set, and live WS onChange updates', async () => {
    const client = createDSHApp({
      httpUrl: bridge.httpUrl,
      wsUrl: bridge.wsUrl,
      appId: 'demo-app',
      appToken: 'secret-tok-123',
    })

    const initial = await client.settings.get()
    assert.equal(initial.autoTag, true)
    assert.equal(initial.themeMode, 'auto')
    assert.equal(await client.settings.get('themeMode'), 'auto')

    const schema = await client.settings.getSchema()
    assert.equal(schema.length, 2)
    assert.equal(schema[0].key, 'autoTag')

    const changes = []
    const received = new Promise((resolveDone, rejectDone) => {
      const timer = setTimeout(() => rejectDone(new Error('settings.onChange timed out')), 3000)
      const unsub = client.settings.onChange((vals, meta) => {
        changes.push({ vals, meta })
        if (vals.themeMode === 'dark') {
          clearTimeout(timer)
          unsub()
          resolveDone()
        }
      })
    })
    await new Promise((r) => setTimeout(r, 80))

    const updated = await client.settings.set({ themeMode: 'dark' })
    assert.equal(updated.themeMode, 'dark')
    await received
    assert.deepEqual(changes[0].meta.changedKeys, ['themeMode'])

    const updatedSingle = await client.settings.set('autoTag', false)
    assert.equal(updatedSingle.autoTag, false)

    await assert.rejects(
      () => client.settings.set(null),
      (err) => err instanceof DSHBridgeError && err.code === 'INVALID_ARG',
    )
    assert.throws(
      () => client.settings.onChange('not-a-fn'),
      (err) => err instanceof DSHBridgeError && err.code === 'INVALID_ARG',
    )
  })

  it('supports DSHApp.ocr.recognize, DSHApp.search.web, and DSHApp.stt continuous auto-listen (VAD)', async () => {
    const client = createDSHApp({
      httpUrl: bridge.httpUrl,
      wsUrl: bridge.wsUrl,
      appId: 'demo-app',
      appToken: 'secret-tok-123',
    })

    // 1. DSHApp.ocr.recognize
    const ocrRes = await client.ocr.recognize({
      filePath: '/tmp/paper.pdf',
      fileName: 'paper.pdf',
      mimeType: 'application/pdf',
      purpose: 'rich_layout_recognition',
      timeoutMs: 15000,
    })
    assert.equal(ocrRes.ok, true)
    assert.equal(ocrRes.id, 'ocr-req-1')
    assert.equal(ocrRes.purpose, 'rich_layout_recognition')
    assert.equal(ocrRes.pageCount, 2)
    assert.equal(ocrRes.pages.length, 2)
    assert.equal(ocrRes.fullText, 'Page 1 content\n\nPage 2 content')
    assert.equal(ocrRes.usage.pages, 2)

    const ocrDataUrl = await client.ocr.recognize({
      dataUrl: 'data:image/png;base64,iVBORw0KGgo=',
      purpose: 'text_recognition',
    })
    assert.equal(ocrDataUrl.ok, true)
    assert.equal(ocrDataUrl.purpose, 'text_recognition')

    await assert.rejects(
      () => client.ocr.recognize({}),
      (err) => err instanceof DSHBridgeError && err.code === 'INVALID_ARG',
    )

    // 2. DSHApp.search.web
    const textSearch = await client.search.web({
      query: 'deepseek harness sdk',
      mode: 'text',
      maxResults: 5,
      needContent: true,
      timeoutMs: 8000,
    })
    assert.equal(textSearch.ok, true)
    assert.equal(textSearch.mode, 'text')
    assert.equal(textSearch.query, 'deepseek harness sdk')
    assert.equal(textSearch.provider, 'mock-search')
    assert.equal(textSearch.results.length, 1)
    assert.equal(textSearch.results[0].url, 'https://deepseek.com/docs')
    assert.equal(textSearch.received.needContent, true)

    const imgSearch = await client.search.web({
      query: '',
      mode: 'image_to_image',
      imageUrl: 'https://example.com/chart.png',
      maxResults: 3,
    })
    assert.equal(imgSearch.ok, true)
    assert.equal(imgSearch.mode, 'image_to_image')
    assert.equal(imgSearch.results[0].imageUrl, 'https://deepseek.com/img.png')

    await assert.rejects(
      () => client.search.web({ query: '   ' }),
      (err) => err instanceof DSHBridgeError && err.code === 'INVALID_ARG',
    )

    // 3. DSHApp.stt continuous auto-listen (VAD) HTTP + WS stream
    const vadEvents = []
    const gotUtterance = new Promise((resolveDone, rejectDone) => {
      const timer = setTimeout(() => rejectDone(new Error('stt.onAutoListenEvent timed out')), 3000)
      const unsub = client.stt.onAutoListenEvent((ev) => {
        vadEvents.push(ev)
        if (ev.event === 'utterance') {
          clearTimeout(timer)
          unsub()
          resolveDone()
        }
      })
    })
    // Wait briefly for WS socket to connect before triggering mock broadcast
    await new Promise((r) => setTimeout(r, 80))

    const started = await client.stt.startAutoListen({
      silenceMs: 750,
      minSpeechMs: 250,
      preRollMs: 300,
      speechThreshold: 0.025,
      maxUtteranceMs: 25000,
      levelIntervalMs: 80,
      bargeIn: true,
      transcribe: true,
      includeAudio: true,
      language: 'zh',
      provider: 'deepseek-asr',
    })
    assert.equal(started.ok, true)
    assert.equal(started.listenId, 'vad-1')
    assert.equal(started.listening, true)
    assert.equal(started.paused, false)
    assert.equal(started.bargeIn, true)
    assert.equal(started.received.silenceMs, 750)
    assert.equal(started.received.levelIntervalMs, 80)
    assert.equal(started.received.bargeIn, true)
    assert.equal(started.received.includeAudio, true)
    assert.equal(started.received.language, 'zh')

    await gotUtterance
    assert.deepEqual(
      vadEvents.map((e) => e.event),
      ['speech-start', 'level', 'speech-end', 'utterance'],
    )
    assert.equal(vadEvents[0].bargeIn, true)
    assert.equal(vadEvents[0].listenId, 'vad-1')
    assert.equal(vadEvents[0].appId, 'demo-app')
    assert.equal(vadEvents[1].speaking, true)
    assert.equal(vadEvents[1].paused, false)
    assert.equal(vadEvents[3].bargeIn, true)
    assert.equal(vadEvents[3].text, 'Hello continuous voice')
    assert.equal(vadEvents[3].wavBase64, 'UklGRg==')

    assert.equal((await client.stt.pauseAutoListen()).paused, true)
    assert.equal((await client.stt.resumeAutoListen()).paused, false)
    assert.equal((await client.stt.stopAutoListen()).listening, false)

    assert.throws(
      () => client.stt.onAutoListenEvent(null),
      (err) => err instanceof DSHBridgeError && err.code === 'INVALID_ARG',
    )
  })

  it('supports DSHApp.ocr.recognizeLocal, engine option, and multi-window DSHApp.floating APIs', async () => {
    const client = createDSHApp({
      httpUrl: bridge.httpUrl,
      wsUrl: bridge.wsUrl,
      appId: 'demo-app',
      appToken: 'secret-tok-123',
    })

    // 1. DSHApp.ocr.recognizeLocal & engine option
    const localOcr = await client.ocr.recognizeLocal({
      filePath: 'data/captures/latest.png',
      languages: ['zh-Hans', 'en-US'],
      recognitionLevel: 'fast',
      usesLanguageCorrection: false,
    })
    assert.equal(localOcr.ok, true)
    assert.equal(localOcr.engine, 'apple-vision')
    assert.equal(localOcr.text, 'Local Apple Vision OCR')
    assert.equal(localOcr.fullText, 'Local Apple Vision OCR')
    assert.equal(localOcr.lines.length, 1)
    assert.equal(localOcr.received.recognitionLevel, 'fast')
    assert.equal(localOcr.received.usesLanguageCorrection, false)

    await assert.rejects(
      () => client.ocr.recognizeLocal({}),
      (err) => err instanceof DSHBridgeError && err.code === 'INVALID_ARG',
    )

    const ocrWithEngine = await client.ocr.recognize({
      dataUrl: 'data:image/png;base64,iVBORw0KGgo=',
      engine: 'apple',
    })
    assert.equal(ocrWithEngine.ok, true)
    assert.equal(ocrWithEngine.received.engine, 'apple')

    // 2. Multi-window floating APIs without window.dshFloating
    const opened = await client.floating.open({
      windowId: 'pin-99',
      entry: 'ui/floating.html?pinId=pin-99',
      query: { scale: '1' },
      x: 120,
      y: 200,
      width: 300,
      height: 220,
      minWidth: 80,
      minHeight: 60,
      opacity: 0.9,
      alwaysOnTop: true,
      mode: 'panel',
      title: 'Pin 99',
    })
    assert.equal(opened.ok, true)
    assert.equal(opened.received.windowId, 'pin-99')
    assert.equal(opened.received.x, 120)
    assert.equal(opened.received.y, 200)
    assert.equal(opened.received.minWidth, 80)
    assert.equal(opened.received.opacity, 0.9)

    const resized = await client.floating.resize(740, 280, {
      animate: false,
      windowId: 'pin-99',
      x: 111,
      y: 302,
    })
    assert.equal(resized.ok, true)
    assert.deepEqual(resized.received, {
      width: 740,
      height: 280,
      animate: false,
      windowId: 'pin-99',
      x: 111,
      y: 302,
    })

    const moved = await client.floating.setPosition(150, 260, { windowId: 'pin-99' })
    assert.equal(moved.ok, true)
    assert.deepEqual(moved.received, { x: 150, y: 260, windowId: 'pin-99' })

    const hidden = await client.floating.hide({ windowId: 'pin-99' })
    assert.equal(hidden.ok, true)
    assert.deepEqual(hidden.received, { windowId: 'pin-99' })

    const shown = await client.floating.show({ windowId: 'pin-99', opacity: 1 })
    assert.equal(shown.ok, true)
    assert.equal(shown.received.windowId, 'pin-99')
    assert.equal(shown.received.opacity, 1)

    const closedAll = await client.floating.close({ closeAll: true })
    assert.equal(closedAll.ok, true)
    assert.deepEqual(closedAll.received, { closeAll: true })

    // 3. Automatic windowId defaulting from globalThis.dshFloating.windowId
    const prevHelperFloating = globalThis.dshFloating
    const nativeCalls = []
    globalThis.dshFloating = {
      windowId: 'pin-local-7',
      resize: (w, h) => {
        nativeCalls.push(['resize', w, h])
        return { ok: true }
      },
      close: () => {
        nativeCalls.push(['close'])
        return { ok: true }
      },
      setPosition: (x, y) => {
        nativeCalls.push(['setPosition', x, y])
        return { ok: true }
      },
    }
    try {
      // Pure resize without x/y uses direct window.dshFloating.resize
      await client.floating.resize(320, 240)
      assert.deepEqual(nativeCalls[0], ['resize', 320, 240])

      // Resize WITH x/y routes to Bridge /v1/floating/resize AND automatically defaults windowId to 'pin-local-7'
      const anchoredResize = await client.floating.resize(740, 320, { animate: false, x: 80, y: 90 })
      assert.deepEqual(anchoredResize.received, {
        width: 740,
        height: 320,
        animate: false,
        windowId: 'pin-local-7',
        x: 80,
        y: 90,
      })

      // Hide defaults windowId to 'pin-local-7' when window.dshFloating.hide is absent
      const autoHide = await client.floating.hide()
      assert.deepEqual(autoHide.received, { windowId: 'pin-local-7' })

      // Close targeting a DIFFERENT windowId routes via Bridge instead of closing current window
      const closeMain = await client.floating.close({ windowId: 'main' })
      assert.deepEqual(closeMain.received, { windowId: 'main' })

      // Close without args targets current window via window.dshFloating.close
      await client.floating.close()
      assert.deepEqual(nativeCalls[1], ['close'])

      // setPosition targeting another windowId routes via Bridge
      const moveMain = await client.floating.setPosition(40, 50, { windowId: 'main' })
      assert.deepEqual(moveMain.received, { x: 40, y: 50, windowId: 'main' })

      // setPosition without windowId uses current window's direct bridge
      await client.floating.setPosition(10, 20)
      assert.deepEqual(nativeCalls[2], ['setPosition', 10, 20])
    } finally {
      if (prevHelperFloating === undefined) {
        delete globalThis.dshFloating
      } else {
        globalThis.dshFloating = prevHelperFloating
      }
    }
  })

  it('system.getFileUrlSync and system.getFileUrl build authenticated /v1/system/file URLs and reject unsafe schemes', async () => {
    const client = createDSHApp({
      httpUrl: 'http://127.0.0.1:45678',
      appId: 'notes-app',
      appToken: 'tok-abc',
    })

    // Direct safe URLs pass through unchanged
    assert.equal(
      client.system.getFileUrlSync('https://example.com/chart.png'),
      'https://example.com/chart.png',
    )
    assert.equal(
      client.system.getFileUrlSync('data:image/png;base64,AAAA'),
      'data:image/png;base64,AAAA',
    )
    assert.equal(
      client.system.getFileUrlSync('blob:http://127.0.0.1:45678/1234'),
      'blob:http://127.0.0.1:45678/1234',
    )

    // Unsafe schemes are rejected
    assert.equal(client.system.getFileUrlSync('javascript:alert(1)'), null)
    assert.equal(client.system.getFileUrlSync('data:text/html;base64,PHNjcmlwdD4='), null)

    // Relative & absolute local paths map to /v1/system/file
    const relUrl = client.system.getFileUrlSync('attachments/fig 1.png')
    assert.ok(relUrl && relUrl.startsWith('http://127.0.0.1:45678/v1/system/file?'))
    const parsedRel = new URL(relUrl)
    assert.equal(parsedRel.searchParams.get('path'), 'attachments/fig 1.png')
    assert.equal(parsedRel.searchParams.get('appId'), 'notes-app')
    assert.equal(parsedRel.searchParams.get('token'), 'tok-abc')

    // /v1/... relative Bridge paths get origin + auth attached
    const bridgeRel = await client.system.getFileUrl('/v1/system/file?path=captures/1.png')
    const parsedBridge = new URL(bridgeRel)
    assert.equal(parsedBridge.origin, 'http://127.0.0.1:45678')
    assert.equal(parsedBridge.searchParams.get('path'), 'captures/1.png')
    assert.equal(parsedBridge.searchParams.get('appId'), 'notes-app')
    assert.equal(parsedBridge.searchParams.get('token'), 'tok-abc')
  })

  it('forwards reasoningEffort, awaits subscribe.ready in askAndWait, uses cursorOnly, and surfaces blocked turns', async () => {
    const requests = []
    const order = []
    const mockFetch = async (url, init = {}) => {
      const u = new URL(url)
      const body = init.body ? JSON.parse(init.body) : null
      requests.push({ method: init.method || 'GET', path: u.pathname, search: u.search, body })
      if (u.pathname === '/v1/agent/sessions' && init.method === 'POST') {
        return new Response(JSON.stringify({ ok: true, sessionId: 's-ready-1' }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        })
      }
      if (u.pathname === '/v1/agent/sessions/s-ready-1/messages') {
        order.push('getMessages')
        return new Response(JSON.stringify({ ok: true, cursor: 9, messages: [], lastAssistantText: '' }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        })
      }
      if (u.pathname === '/v1/agent/sessions/s-ready-1/prompt') {
        order.push('prompt')
        return new Response(JSON.stringify({ ok: true }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        })
      }
      if (u.pathname === '/v1/agent/sessions/s-ready-1/wait') {
        return new Response(
          JSON.stringify({
            ok: true,
            reason: 'idle',
            blocked: true,
            turnEndReason: 'blocked',
            error: 'Turn blocked',
            replyText: '',
            messages: [],
            records: [],
          }),
          { status: 200, headers: { 'content-type': 'application/json' } },
        )
      }
      if (u.pathname === '/v1/llm/complete') {
        return new Response(JSON.stringify({ ok: true, text: 'ok' }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        })
      }
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      })
    }

    class MockWS {
      constructor() {
        this.readyState = 0
        this.listeners = { open: [], message: [], error: [], close: [] }
        setTimeout(() => {
          this.readyState = 1
          this.listeners.open.forEach((fn) => fn())
          setTimeout(() => {
            order.push('ws-subscribed')
            this.listeners.message.forEach((fn) =>
              fn({ data: JSON.stringify({ type: 'subscribed', sessionId: 's-ready-1' }) }),
            )
          }, 25)
        }, 10)
      }
      addEventListener(type, fn) {
        this.listeners[type]?.push(fn)
      }
      send() {}
      close() {
        this.readyState = 3
      }
    }

    const client = createDSHApp({
      httpUrl: 'http://127.0.0.1:45678',
      wsUrl: 'ws://127.0.0.1:45678/ws',
      appId: 'paper-reader',
      appToken: 'tok-1',
      fetch: mockFetch,
      WebSocket: MockWS,
    })

    await client.agent.createSession({ preset: 'minimal', role: 'primary', reasoningEffort: 'low' })
    assert.equal(requests[0].body.reasoningEffort, 'low')

    await client.llm.complete({ role: 'primary', reasoningEffort: 'off', prompt: 'hi' })
    assert.equal(requests[1].body.reasoningEffort, 'off')

    const unsub = client.agent.subscribe('s-ready-1', () => {})
    assert.ok(unsub.ready instanceof Promise)
    const res = await client.agent.askAndWait('s-ready-1', 'follow up')
    unsub()

    assert.equal(order[0], 'ws-subscribed', 'askAndWait must wait for active WS subscribe readiness before prompting')
    assert.ok(requests.some((r) => r.path.endsWith('/messages') && r.search.includes('cursorOnly=1')))
    assert.equal(res.blocked, true)
    assert.equal(res.turnEndReason, 'blocked')
    assert.equal(res.error, 'Turn blocked')
  })
})
