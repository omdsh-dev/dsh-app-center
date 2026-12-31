import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import test from 'node:test'
import {
  buildPcm16MonoWavHeader,
  parseWavDataRegion,
  planAudioChunks,
  readWavChunkBase64,
  scanWavSilencePoints,
} from './audio-pipeline.ts'
import { CapabilityBridge } from './bridge.ts'
import { HelperManager } from './helper-manager.ts'
import { PermissionManager } from './permissions.ts'
import { AppRegistry } from './registry.ts'
import { createDSHApp } from '../../sdk/dsh-app-sdk.mjs'

function createSyntheticWav(filePath, durationSec, silenceRangesSec = []) {
  const sampleRate = 16000
  const totalSamples = Math.floor(sampleRate * durationSec)
  const pcm = Buffer.alloc(totalSamples * 2)
  for (let i = 0; i < totalSamples; i += 1) {
    const t = i / sampleRate
    const isSilent = silenceRangesSec.some(([a, b]) => t >= a && t <= b)
    const val = isSilent ? 0 : Math.round(Math.sin(2 * Math.PI * 440 * t) * 14000)
    pcm.writeInt16LE(val, i * 2)
  }
  const header = buildPcm16MonoWavHeader(pcm.byteLength, sampleRate)
  writeFileSync(filePath, Buffer.concat([header, pcm]))
}

test('audio-pipeline parses WAV, detects silence points, plans chunks, and slices valid WAV base64', () => {
  const dir = mkdtempSync(join(tmpdir(), 'dsh-audio-pipe-'))
  try {
    const wavPath = join(dir, 'sample.wav')
    // 45s synthetic WAV with silence around 20s-22s
    createSyntheticWav(wavPath, 45, [[19.5, 22.5]])

    const info = parseWavDataRegion(wavPath)
    assert.equal(info.sampleRate, 16000)
    assert.equal(info.channels, 1)
    assert.equal(info.bitsPerSample, 16)
    assert.equal(info.durationMs, 45_000)

    const scanned = scanWavSilencePoints(wavPath)
    assert.ok(scanned.silencePointsMs.some((ms) => ms >= 19_500 && ms <= 23_000))

    const chunks = planAudioChunks(info.durationMs, info.dataBytes, scanned.silencePointsMs, {
      targetChunkMs: 20_000,
      minChunkMs: 12_000,
      maxChunkMs: 28_000,
    })
    assert.equal(chunks.length, 2)
    assert.ok(chunks[0].endMs >= 19_500 && chunks[0].endMs <= 23_000)
    assert.equal(chunks[1].endMs, 45_000)

    const b64 = readWavChunkBase64(wavPath, info.dataOffset, chunks[0])
    const decoded = Buffer.from(b64, 'base64')
    assert.equal(decoded.toString('ascii', 0, 4), 'RIFF')
    assert.equal(decoded.toString('ascii', 8, 12), 'WAVE')
    assert.equal(decoded.byteLength, 44 + chunks[0].byteLength)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test('Bridge /v1/audio/* + Helper dual-track events + Range 206 streaming + DSHApp.audio SDK E2E', async () => {
  const baseDir = mkdtempSync(join(tmpdir(), 'dsh-audio-bridge-'))
  const dataDir = join(baseDir, 'data')
  const appsDir = join(baseDir, 'apps-out')
  const helperToken = 'test-helper-token-0123456789abcdef'
  let mockHelperServer = null
  let bridge = null
  let unsubCapture = null

  try {
    // Mock native Helper HTTP control server
    let activeCapture = null
    mockHelperServer = createServer(async (req, res) => {
      const chunks = []
      for await (const c of req) chunks.push(c)
      const body = chunks.length > 0 ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {}

      if (req.url === '/helper/health') {
        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.end(
          JSON.stringify({
            ok: true,
            pid: process.pid,
            micPermission: 'authorized',
            systemAudioBackend: 'coreaudio-tap',
            capabilities: { mic: true, systemAudio: true, audioCapture: true, audioDecode: true },
          }),
        )
        return
      }
      if (req.url === '/helper/audio/sources') {
        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.end(
          JSON.stringify({
            ok: true,
            systemAudioSupported: true,
            systemAudioBackend: 'coreaudio-tap',
            micPermission: 'authorized',
            microphones: [{ id: 'mic-1', name: 'MacBook Pro Mic' }],
            apps: [{ pid: 4242, name: '腾讯会议', bundleId: 'com.tencent.meeting', isAudioActive: true }],
          }),
        )
        return
      }
      if (req.url === '/helper/audio/capture/start') {
        createSyntheticWav(body.outputWavPath, 2)
        activeCapture = {
          captureId: 'cap-test-1',
          source: body.source,
          outputWavPath: body.outputWavPath,
          paused: false,
        }
        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify({ ok: true, captureId: 'cap-test-1', source: body.source, wavPath: body.outputWavPath }))
        return
      }
      if (req.url === '/helper/audio/capture/pause') {
        if (activeCapture) activeCapture.paused = true
        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify({ ok: true, active: true, paused: true }))
        return
      }
      if (req.url === '/helper/audio/capture/resume') {
        if (activeCapture) activeCapture.paused = false
        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify({ ok: true, active: true, paused: false }))
        return
      }
      if (req.url === '/helper/audio/capture/stop') {
        const out = activeCapture?.outputWavPath || ''
        activeCapture = null
        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify({ ok: true, active: false, captureId: 'cap-test-1', wavPath: out, durationMs: 2000 }))
        return
      }
      if (req.url === '/helper/audio/capture/status') {
        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.end(
          JSON.stringify({
            ok: true,
            active: Boolean(activeCapture),
            paused: Boolean(activeCapture?.paused),
            source: activeCapture?.source || 'both',
            durationMs: 1200,
            micLevel: 0.4,
            systemLevel: 0.3,
          }),
        )
        return
      }
      if (req.url === '/helper/audio/decode') {
        createSyntheticWav(body.outputWavPath, 3)
        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.end(
          JSON.stringify({
            ok: true,
            wavPath: body.outputWavPath,
            durationMs: 3000,
            byteLength: 96044,
            sampleRate: 16000,
            channels: 1,
            silencePointsMs: [],
          }),
        )
        return
      }
      if (req.url === '/helper/permissions/open') {
        res.writeHead(200, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify({ ok: true, permission: body.permission }))
        return
      }
      res.writeHead(404)
      res.end(JSON.stringify({ ok: false }))
    })

    await new Promise((r) => mockHelperServer.listen(0, '127.0.0.1', r))
    const helperPort = mockHelperServer.address().port

    const registry = new AppRegistry({
      dataDir,
      applicationsDir: appsDir,
      pluginRoot: resolve(process.cwd()),
    })
    const manifest = registry.writeManifest('audio-notes', {
      schemaVersion: 2,
      id: 'audio-notes',
      name: '听记',
      description: 'test',
      version: '1.0.0',
      capabilities: { stt: true, agent: true, workspace: true },
      runtime: { type: 'native-shell', entry: 'ui/index.html', window: { width: 1200, height: 780 } },
      permissions: { cuaPolicy: 'ask' },
    })
    assert.equal(manifest.id, 'audio-notes')
    const token = registry.getOrCreateToken('audio-notes')

    const helperManager = new HelperManager({
      dataDir,
      pluginRoot: resolve(process.cwd()),
      mockControlBaseUrl: `http://127.0.0.1:${helperPort}`,
      mockToken: helperToken,
    })

    const mockCtx = {
      speechController: {
        async catalog() {
          return { providers: [{ id: 'deepseek-asr' }] }
        },
        async transcribe(req) {
          return { text: `转写内容(${req.audioBase64.length})`, provider: 'deepseek-asr' }
        },
      },
      get(k) {
        return this[k]
      },
    }

    bridge = new CapabilityBridge(mockCtx, registry, new PermissionManager(registry), {
      helperManager,
    })
    const status = await bridge.start()

    const sdk = createDSHApp({
      httpUrl: status.httpUrl,
      wsUrl: status.wsUrl,
      appId: 'audio-notes',
      appToken: token,
    })

    // 1. List sources
    const sources = await sdk.audio.listSources()
    assert.equal(sources.ok, true)
    assert.equal(sources.systemAudioBackend, 'coreaudio-tap')
    assert.equal(sources.apps[0].name, '腾讯会议')

    // 2. Capture lifecycle + real-time dual-track WS event forwarding
    const wsEvents = []
    unsubCapture = sdk.audio.onCaptureEvent((ev) => wsEvents.push(ev))
    await new Promise((r) => setTimeout(r, 80))

    const started = await sdk.audio.startCapture({
      source: 'both',
      recordId: 'rec-e2e-1',
      targetPid: 4242,
      transcribe: true,
    })
    assert.equal(started.ok, true)
    assert.equal(started.relAudioPath, 'data/audio/rec-e2e-1.wav')

    // Simulate Helper pushing a system-track speech segment webhook
    const sampleWavPath = join(baseDir, 'seg.wav')
    createSyntheticWav(sampleWavPath, 1)
    const segB64 = readWavChunkBase64(sampleWavPath, 44, {
      index: 0,
      startMs: 0,
      endMs: 1000,
      durationMs: 1000,
      startByte: 0,
      byteLength: 32000,
    })
    const hookRes = await fetch(`${status.httpUrl}/v1/internal/helper/event`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-DSH-Helper-Token': helperToken,
      },
      body: JSON.stringify({
        type: 'audio-segment',
        appId: 'audio-notes',
        captureId: started.captureId,
        track: 'system',
        segmentIndex: 0,
        startMs: 1000,
        endMs: 2000,
        durationMs: 1000,
        wavBase64: segB64,
      }),
    })
    assert.equal(hookRes.status, 200)

    await sdk.audio.pauseCapture()
    await sdk.audio.resumeCapture()
    const stopped = await sdk.audio.stopCapture()
    assert.equal(stopped.ok, true)
    await new Promise((r) => setTimeout(r, 100))
    unsubCapture()
    unsubCapture = null

    assert.ok(
      wsEvents.some((e) => e.event === 'segment-transcribed' && e.track === 'system' && e.text.includes('转写内容')),
      `expected system track transcribed event, got ${JSON.stringify(wsEvents)}`,
    )

    // 3. HTTP 206 Range streaming for recorded WAV + path traversal jail check
    const streamUrl = await sdk.audio.getStreamUrl('data/audio/rec-e2e-1.wav')
    const rangeResp = await fetch(streamUrl, { headers: { Range: 'bytes=0-43' } })
    assert.equal(rangeResp.status, 206)
    assert.equal(rangeResp.headers.get('accept-ranges'), 'bytes')
    assert.ok((rangeResp.headers.get('content-range') || '').startsWith('bytes 0-43/'))
    const headerSlice = Buffer.from(await rangeResp.arrayBuffer())
    assert.equal(headerSlice.toString('ascii', 0, 4), 'RIFF')

    const jailUrl = await sdk.audio.getStreamUrl('../../etc/passwd')
    const jailResp = await fetch(jailUrl)
    assert.equal(jailResp.status, 404)

    // 4. Upload raw binary + importAndTranscribe pipeline
    const uploadBuf = Buffer.from('fake-audio-binary-content')
    const uploaded = await sdk.audio.uploadFile(uploadBuf, 'demo-call.m4a', { recordId: 'imp-e2e-1' })
    assert.equal(uploaded.ok, true)
    assert.equal(uploaded.relAudioPath, 'data/audio/imp-e2e-1.m4a')

    const imported = await sdk.audio.importAndTranscribe({
      filePath: uploaded.relAudioPath,
      recordId: 'imp-e2e-1',
    })
    assert.equal(imported.ok, true)
    assert.equal(imported.durationMs, 3000)
    assert.equal(imported.segments.length, 1)
    assert.ok(imported.fullText.includes('转写内容'))

    // 5. Open permission settings endpoint
    const permRes = await sdk.audio.openPermissionSettings('system-audio')
    assert.equal(permRes.ok, true)
    assert.equal(permRes.permission, 'system-audio')
  } finally {
    try {
      unsubCapture?.()
    } catch {
      // ignore
    }
    if (bridge) await bridge.stop()
    if (mockHelperServer) await new Promise((r) => mockHelperServer.close(r))
    rmSync(baseDir, { recursive: true, force: true })
  }
})
