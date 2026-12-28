import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

import {
  clampCropRect,
  commitAnnotationState,
  createAnnotationHistory,
  hitTestAnnotation,
  normalizeRect,
  pixelateRgbaBuffer,
  redoAnnotationHistory,
  resetAnnotationHistory,
  translateAnnotation,
  undoAnnotationHistory,
} from '../src/annotation-engine.ts'
import {
  BUILTIN_QUICK_ACTIONS,
  buildScreenshotActionInvokePayload,
  createCustomQuickAction,
  deleteCustomQuickAction,
  formatActionResultPreview,
  formatCompactPluginChipLabel,
  formatPluginActionBadge,
  normalizePluginActions,
  updateCustomQuickAction,
} from '../src/action-hub.ts'
import {
  computePinStickerSize,
  computeStudioWindowSize,
  makeEphemeralCapture,
} from '../src/ephemeral-store.ts'
import {
  escapeCsvCell,
  parseVisionTableResponse,
  serializeTableToCsv,
  serializeTableToTsv,
} from '../src/table-utils.ts'
import {
  runEphemeralAgentTurn,
  runVisionOcr,
  runVisionTableExtract,
  runVisionTranslate,
} from '../src/vision-ai.ts'

const APP_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')

test('app.json v2 manifest is floating-only with dual hotkeys and CUA allow_always', () => {
  const manifest = JSON.parse(readFileSync(join(APP_ROOT, 'app.json'), 'utf8'))
  assert.equal(manifest.schemaVersion, 2)
  assert.equal(manifest.id, 'snap-pilot')
  assert.equal(manifest.name, '智能截图')
  assert.equal(manifest.displayMode, 'floating')
  assert.equal(manifest.hasMainView, false)
  assert.equal(manifest.permissions?.cuaPolicy, 'allow_always')
  assert.equal(manifest.capabilities?.cua, true)
  assert.equal(manifest.capabilities?.stt, true)
  assert.equal(manifest.capabilities?.mcp, true)
  assert.equal(manifest.capabilities?.skills, true)
  assert.equal(manifest.runtime?.floating?.enabled, true)
  assert.equal(manifest.runtime?.floating?.shortcut, 'Alt+Shift+S')
  assert.equal(manifest.runtime?.floating?.width, 760)
  assert.equal(manifest.runtime?.floating?.height, 520)

  const hotkeys = manifest.runtime?.hotkeys || []
  assert.ok(
    hotkeys.some(
      (h) =>
        h.id === 'snap-pilot-region' &&
        h.shortcut === 'Alt+Shift+S' &&
        h.action === 'toggle-floating' &&
        h.preCapture === 'region',
    ),
  )
  assert.ok(
    hotkeys.some(
      (h) =>
        h.id === 'snap-pilot-fullscreen' &&
        h.shortcut === 'Alt+Shift+A' &&
        h.action === 'toggle-floating' &&
        h.preCapture === 'screen',
    ),
  )

  const actions = manifest.provides?.actions || []
  const listAction = actions.find((a) => a.name === 'listCaptures')
  const analyzeAction = actions.find((a) => a.name === 'captureAndAnalyze')
  assert.ok(listAction, 'listCaptures action declared')
  assert.equal(listAction.mode, 'headless')
  assert.equal(listAction.handler, 'handlers/list-captures.mjs')
  assert.ok(listAction.inputSchema && listAction.outputSchema)

  assert.ok(analyzeAction, 'captureAndAnalyze action declared')
  assert.equal(analyzeAction.mode, 'ui-rpc')
  assert.equal(analyzeAction.wakeMode, 'floating')
  assert.ok(analyzeAction.inputSchema && analyzeAction.outputSchema)
})

test('ephemeral-store: Pin Sticker proportional sizing & ephemeral capture factory', () => {
  const wide = computePinStickerSize(1600, 800)
  assert.ok(wide.width <= 560 && wide.width >= 240)
  assert.ok(Math.abs(wide.width / wide.height - 2) < 0.05)

  const tall = computePinStickerSize(400, 1400)
  assert.ok(tall.height <= 520)
  assert.ok(tall.width >= 200)

  const studioSz = computeStudioWindowSize(1920, 1200)
  assert.ok(studioSz.width >= 680 && studioSz.width <= 940)
  assert.ok(studioSz.height >= 400 && studioSz.height <= 660)

  const cap = makeEphemeralCapture({
    dataUrl: 'data:image/png;base64,AAA',
    width: 800,
    height: 600,
    source: 'region',
  })
  assert.ok(cap.id.startsWith('cap_'))
  assert.equal(cap.width, 800)
  assert.equal(cap.source, 'region')
})

test('annotation engine: geometry, crop clamping, hit-testing, translation & undo/redo/reset', () => {
  const box = normalizeRect(120, 90, 40, 20)
  assert.deepEqual(box, { x: 40, y: 20, w: 80, h: 70 })

  const clamped = clampCropRect({ x: -10, y: 10, w: 500, h: 300 }, 200, 150)
  assert.deepEqual(clamped, { x: 0, y: 10, w: 200, h: 140 })
  assert.equal(clampCropRect({ x: 10, y: 10, w: 5, h: 5 }, 200, 150, 16), null)

  let hist = createAnnotationHistory()
  const rectItem = {
    id: 'r1',
    type: 'rect',
    x: 20,
    y: 30,
    w: 100,
    h: 60,
    color: '#E0434C',
    strokeWidth: 4,
  }
  const arrowItem = {
    id: 'a1',
    type: 'arrow',
    x1: 10,
    y1: 10,
    x2: 90,
    y2: 90,
    color: '#4176E6',
    strokeWidth: 4,
  }

  hist = commitAnnotationState(hist, { crop: null, items: [rectItem] })
  hist = commitAnnotationState(hist, { crop: null, items: [rectItem, arrowItem] })
  assert.equal(hist.present.items.length, 2)

  assert.equal(hitTestAnnotation(hist.present.items, { x: 20, y: 50 })?.id, 'r1')
  assert.equal(hitTestAnnotation(hist.present.items, { x: 50, y: 50 })?.id, 'a1')
  assert.equal(hitTestAnnotation(hist.present.items, { x: 400, y: 400 }), null)

  const moved = translateAnnotation(rectItem, 15, -10)
  assert.equal(moved.x, 35)
  assert.equal(moved.y, 20)

  hist = undoAnnotationHistory(hist)
  assert.equal(hist.present.items.length, 1)
  hist = redoAnnotationHistory(hist)
  assert.equal(hist.present.items.length, 2)
  hist = resetAnnotationHistory(hist)
  assert.equal(hist.present.items.length, 0)
  assert.equal(hist.present.crop, null)
})

test('annotation engine: mosaic pixelation averages block RGBA values cleanly', () => {
  const buf = new Uint8ClampedArray(4 * 4 * 4)
  for (let i = 0; i < 16; i += 1) {
    const val = i < 8 ? 20 : 220
    buf[i * 4] = val
    buf[i * 4 + 1] = val
    buf[i * 4 + 2] = val
    buf[i * 4 + 3] = 255
  }
  const out = pixelateRgbaBuffer(buf, 4, 4, 4)
  assert.equal(out[0], 120)
  assert.equal(out[1], 120)
  assert.equal(out[2], 120)
  assert.equal(out[3], 255)
  assert.equal(out[15 * 4], 120)
})

test('table-utils: parses fenced JSON & markdown tables and serializes RFC-4180 CSV & TSV', () => {
  const fenced =
    '```json\n{"title":"模型对比","headers":["模型","延迟(ms)","备注"],"rows":[["V3","120","支持,逗号"],["R1","340","含\\"引号\\""]]}\n```'
  const parsed = parseVisionTableResponse(fenced)
  assert.ok(parsed)
  assert.equal(parsed.title, '模型对比')
  assert.deepEqual(parsed.headers, ['模型', '延迟(ms)', '备注'])
  assert.equal(parsed.rows.length, 2)

  assert.equal(escapeCsvCell('a,b'), '"a,b"')
  assert.equal(escapeCsvCell('a"b'), '"a""b"')

  const csv = serializeTableToCsv(parsed, { includeBom: true })
  assert.ok(csv.startsWith('\uFEFF'))
  assert.ok(csv.includes('"支持,逗号"'))
  assert.ok(csv.includes('"含""引号"""'))

  const tsv = serializeTableToTsv(parsed)
  assert.equal(tsv.split('\n')[0], '模型\t延迟(ms)\t备注')

  const md = '| 指标 | 数值 |\n| --- | --- |\n| QPS | 1250 |\n| P99 | 42ms |'
  const fromMd = parseVisionTableResponse(md)
  assert.ok(fromMd)
  assert.deepEqual(fromMd.headers, ['指标', '数值'])
  assert.deepEqual(fromMd.rows[0], ['QPS', '1250'])
})

test('action-hub: merges plugin actions, formats dispatch payload & supports custom action CRUD', () => {
  assert.equal(BUILTIN_QUICK_ACTIONS.length, 6)
  assert.equal(
    formatPluginActionBadge({ sourceName: '随记', label: '一键入随记' }),
    '随记 · 一键入随记',
  )
  assert.deepEqual(
    formatCompactPluginChipLabel({ sourceName: '智流', label: '传给智流' }),
    { showSource: false, sourceName: '智流', label: '传给智流' },
  )
  assert.deepEqual(
    formatCompactPluginChipLabel({ sourceName: '论文阅读', label: '识别论文入书架' }),
    { showSource: false, sourceName: '论文阅读', label: '识别论文入书架' },
  )
  assert.deepEqual(
    formatCompactPluginChipLabel({ sourceName: '飞书插件', label: '发送到群聊' }),
    { showSource: true, sourceName: '飞书插件', label: '发送到群聊' },
  )

  const merged = normalizePluginActions([
    {
      id: 'host:feishu-sync',
      kind: 'host-plugin',
      label: '发到飞书群',
      description: '发送截图到飞书',
      sourceId: 'feishu',
      sourceName: '飞书插件',
      online: true,
    },
    {
      id: 'app:knowledge-studio:saveNote',
      kind: 'app-capability',
      label: '一键入随记',
      description: '写入知识库',
      sourceId: 'knowledge-studio',
      sourceName: '随记',
      appId: 'knowledge-studio',
      action: 'saveNote',
      online: true,
    },
    {
      id: 'app:knowledge-studio:saveNote',
      kind: 'app-capability',
      label: '重复项应被去重',
      sourceId: 'knowledge-studio',
      sourceName: '随记',
      online: true,
    },
  ])
  assert.equal(merged.length, 2)
  assert.equal(merged[0].kind, 'app-capability')
  assert.equal(merged[0].displayBadge, '随记 · 一键入随记')
  assert.equal(merged[1].kind, 'host-plugin')

  const invokePayload = buildScreenshotActionInvokePayload({
    imagePath: '/tmp/a.png',
    imageDataUrl: 'data:image/png;base64,AAA',
    prompt: '总结',
    width: 1200.4,
    height: 800.2,
  })
  assert.deepEqual(invokePayload, {
    imagePath: '/tmp/a.png',
    imageDataUrl: 'data:image/png;base64,AAA',
    prompt: '总结',
    width: 1200,
    height: 800,
  })

  assert.ok(
    formatActionResultPreview({ message: '已入库', path: '智能截图/demo.md' }).includes(
      '智能截图/demo.md',
    ),
  )

  let custom = createCustomQuickAction([], {
    label: '周报提炼',
    prompt: '把截图内容总结为本周工作周报要点',
    mode: 'agent-ptc',
  })
  assert.equal(custom.length, 1)
  custom = updateCustomQuickAction(custom, custom[0].id, { label: '周报摘要' })
  assert.equal(custom[0].label, '周报摘要')
  custom = deleteCustomQuickAction(custom, custom[0].id)
  assert.equal(custom.length, 0)
})

test('handlers/list-captures.mjs executes cleanly via stdin/stdout JSON', () => {
  const handlerPath = join(APP_ROOT, 'handlers', 'list-captures.mjs')
  const tmpAppDir = mkdtempSync(join(tmpdir(), 'snap-pilot-test-'))

  try {
    const emptyRun = spawnSync(process.execPath, [handlerPath], {
      input: JSON.stringify({
        appId: 'snap-pilot',
        appDir: tmpAppDir,
        action: 'listCaptures',
        input: {},
      }),
      encoding: 'utf8',
    })
    assert.equal(emptyRun.status, 0, emptyRun.stderr)
    const emptyOut = JSON.parse(emptyRun.stdout)
    assert.equal(emptyOut.ok, true)
    assert.deepEqual(emptyOut.result.captures, [])
    assert.equal(emptyOut.result.total, 0)

    const dataDir = join(tmpAppDir, 'data')
    mkdirSync(dataDir, { recursive: true })
    writeFileSync(
      join(dataDir, 'index.json'),
      JSON.stringify({
        version: 1,
        items: [
          {
            id: 'cap_1',
            title: '飞书需求评审白板',
            summary: 'Q2 架构重构排期与负责人列表',
            tags: ['飞书', '排期'],
            width: 1440,
            height: 900,
            relativePath: 'data/captures/current.png',
            ocrText: '任务负责人：张三 截止 5 月 20 日',
            source: 'region',
            createdAt: '2026-05-10T10:00:00.000Z',
          },
        ],
      }),
      'utf8',
    )

    const queryRun = spawnSync(process.execPath, [handlerPath], {
      input: JSON.stringify({
        appId: 'snap-pilot',
        appDir: tmpAppDir,
        action: 'listCaptures',
        input: { query: '飞书', tag: '排期', limit: 5 },
      }),
      encoding: 'utf8',
    })
    assert.equal(queryRun.status, 0, queryRun.stderr)
    const queryOut = JSON.parse(queryRun.stdout)
    assert.equal(queryOut.ok, true)
    assert.equal(queryOut.result.total, 1)
    assert.equal(queryOut.result.captures[0].id, 'cap_1')
    assert.equal(
      queryOut.result.captures[0].filePath,
      join(tmpAppDir, 'data', 'captures', 'current.png'),
    )
  } finally {
    rmSync(tmpAppDir, { recursive: true, force: true })
  }
})

test('vision-ai: uses DeepSeek Official OCR first with auxiliary fallback, auxiliary table/translate, and Bridge WS tracker + clean image attachments', async () => {
  const prevWindow = globalThis.window
  try {
    // 1. Official OCR primary path
    let ocrOpts = null
    let llmCalls = []
    globalThis.window = {
      DSHApp: {
        ocr: {
          async recognize(opts) {
            ocrOpts = opts
            return {
              ok: true,
              purpose: opts.purpose,
              pageCount: 1,
              pages: [{ index: 0, text: 'DeepSeek OCR 识别结果' }],
              fullText: 'DeepSeek OCR 识别结果',
            }
          },
        },
        llm: {
          async complete(opts) {
            llmCalls.push(opts)
            if (opts.json) {
              return {
                ok: true,
                text: '{"title":"测试表","headers":["列A"],"rows":[["值1"]]}',
                parsedJson: { title: '测试表', headers: ['列A'], rows: [['值1']] },
              }
            }
            return { ok: true, text: '辅助模型结果' }
          },
        },
      },
    }

    const ocrText = await runVisionOcr('data:image/png;base64,AAAA', '/tmp/shot.png')
    assert.equal(ocrText, 'DeepSeek OCR 识别结果')
    assert.equal(ocrOpts.purpose, 'rich_layout_recognition')
    assert.equal(ocrOpts.dataUrl, 'data:image/png;base64,AAAA')
    assert.equal(ocrOpts.filePath, '/tmp/shot.png')
    assert.equal(llmCalls.length, 0, 'must NOT call llm.complete when OCR succeeds')

    // 2. Table extraction & translation must use auxiliary role
    const tbl = await runVisionTableExtract('data:image/png;base64,AAAA')
    assert.equal(tbl.table?.title, '测试表')
    const translated = await runVisionTranslate('data:image/png;base64,AAAA')
    assert.equal(translated, '辅助模型结果')
    assert.deepEqual(llmCalls.map((c) => c.role), ['auxiliary', 'auxiliary'])

    // 3. OCR fallback uses auxiliary role only when OCR endpoint fails
    llmCalls = []
    globalThis.window.DSHApp.ocr = {
      async recognize() {
        throw new Error('OCR service unavailable')
      },
    }
    const fallbackOcr = await runVisionOcr('data:image/png;base64,AAAA')
    assert.equal(fallbackOcr, '辅助模型结果')
    assert.equal(llmCalls.length, 1)
    assert.equal(llmCalls[0].role, 'auxiliary')

    // 4. Ephemeral agent turn uses createBridgeStreamTracker & sends clean image attachment + model/role
    let createdSessionOpts = null
    let promptPayload = null
    let subscribedCb = null
    const deltas = []
    globalThis.window.DSHApp.agent = {
      async createSession(opts) {
        createdSessionOpts = opts
        return { ok: true, sessionId: 'ephem-sess-1' }
      },
      subscribe(_sid, cb) {
        subscribedCb = cb
        return () => {}
      },
      async prompt(_sid, opts) {
        promptPayload = opts
        subscribedCb?.({
          type: 'event',
          event: { type: 'tool/call', data: { callId: 'c1', name: 'feishu_create_task', arguments: { title: '跟进' } } },
        })
        subscribedCb?.({
          type: 'event',
          event: { type: 'tool/result', data: { callId: 'c1', output: 'ok' } },
        })
        subscribedCb?.({ type: 'delta', chunk: { type: 'text-delta', text: '已创建' } })
        subscribedCb?.({ type: 'delta', chunk: { type: 'text-delta', text: '飞书任务' } })
        return { ok: true, sessionId: 'ephem-sess-1' }
      },
      async wait() {
        return { ok: true, sessionId: 'ephem-sess-1', replyText: '', messages: [] }
      },
      async cancel() {
        return { ok: true }
      },
    }

    const turn = await runEphemeralAgentTurn({
      existingSessionId: null,
      capture: makeEphemeralCapture({
        dataUrl: 'data:image/png;base64,BBBB',
        width: 400,
        height: 300,
        source: 'region',
      }),
      imagePath: '/tmp/latest.png',
      imageDataUrl: 'data:image/png;base64,BBBB',
      hasAnnotations: false,
      instruction: '创建飞书任务',
      role: 'auxiliary',
      model: { provider: 'deepseek', model: 'deepseek-chat' },
      onSessionCreated() {},
      onDelta(u) {
        deltas.push(u)
      },
    })

    assert.equal(turn.sessionId, 'ephem-sess-1')
    assert.equal(turn.replyText, '已创建飞书任务')
    assert.equal(createdSessionOpts.role, 'auxiliary')
    assert.deepEqual(createdSessionOpts.model, { provider: 'deepseek', model: 'deepseek-chat' })
    assert.deepEqual(promptPayload.attachments, [
      {
        type: 'image',
        name: 'screenshot.png',
        mediaType: 'image/png',
        dataUrl: 'data:image/png;base64,BBBB',
      },
    ])
    assert.ok(deltas.some((d) => d.toolName === 'feishu_create_task'))
    assert.equal(deltas[deltas.length - 1].text, '已创建飞书任务')
  } finally {
    if (prevWindow === undefined) delete globalThis.window
    else globalThis.window = prevWindow
  }
})
