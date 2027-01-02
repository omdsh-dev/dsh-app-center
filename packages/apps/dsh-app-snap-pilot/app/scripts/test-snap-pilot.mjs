import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

import {
  ANNOTATION_COLORS,
  STROKE_WIDTHS,
  STROKE_WIDTH_OPTIONS,
  clampCropRect,
  commitAnnotationState,
  createAnnotationHistory,
  hitTestAnnotation,
  normalizeRect,
  pixelateRgbaBuffer,
  redoAnnotationHistory,
  resetAnnotationHistory,
  snapHighlightPoint,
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
  applyParallelAppleOcrStage,
  buildPinWindowEntryUrl,
  buildPinWindowOpenOptions,
  computeAnchoredStudioBounds,
  computePinStickerSize,
  computeStudioWindowSize,
  makeEphemeralCapture,
  parsePinBootParams,
  runParallelTwoStageOcr,
  scalePinStickerSize,
} from '../src/ephemeral-store.ts'
import {
  escapeCsvCell,
  parseVisionTableResponse,
  serializeTableToCsv,
  serializeTableToTsv,
} from '../src/table-utils.ts'
import {
  applyAppleOcrStage,
  applyDeepSeekOcrFailure,
  applyDeepSeekOcrStage,
  buildEphemeralAgentPrompt,
  createInitialOcrResult,
  getActiveOcrText,
  isActionRequiringInstruction,
  isDegenerateOcrRepetition,
  runAppleVisionOcr,
  runDeepSeekOcr,
  runEphemeralAgentTurn,
  runEphemeralVisionChatTurn,
  runVisionOcr,
  runVisionTableExtract,
  runVisionTranslate,
  switchOcrResultView,
} from '../src/vision-ai.ts'

const APP_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')

test('app.json v2 manifest (v1.3.0) is floating-only with dual hotkeys, ocrStrategy, and CUA allow_always', () => {
  const manifest = JSON.parse(readFileSync(join(APP_ROOT, 'app.json'), 'utf8'))
  const pkg = JSON.parse(readFileSync(join(APP_ROOT, 'package.json'), 'utf8'))
  assert.equal(manifest.schemaVersion, 2)
  assert.equal(manifest.version, '1.4.0')
  assert.equal(pkg.version, '1.4.0')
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

  const ocrSetting = (manifest.settings || []).find((s) => s.key === 'ocrStrategy')
  assert.ok(ocrSetting, 'ocrStrategy setting declared')
  assert.equal(ocrSetting.default, 'apple-then-deepseek')
  assert.deepEqual(
    ocrSetting.options.map((o) => o.value),
    ['apple-then-deepseek', 'apple-only', 'deepseek-only'],
  )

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

test('ephemeral-store: computeAnchoredStudioBounds anchors directly over captured desktop region', () => {
  // Short/wide 1042×180 banner capture on 1512×982 display -> stays compact right over region!
  const banner = computeAnchoredStudioBounds(
    2084,
    360,
    {
      x: 120,
      y: 220,
      width: 1042,
      height: 180,
      scaleFactor: 2,
      screenX: 0,
      screenY: 0,
      screenWidth: 1512,
      screenHeight: 982,
    },
    'region',
  )
  assert.equal(banner.anchored, true)
  assert.equal(banner.width, 1066)
  assert.equal(banner.height, 348)
  assert.equal(banner.x, 108)
  assert.equal(banner.y, 212)

  // Narrow capture (< 840px) expands width to 840px minimum and clamps to right/bottom screen edge
  const edgeClamped = computeAnchoredStudioBounds(
    600,
    400,
    {
      x: 1300,
      y: 800,
      width: 300,
      height: 200,
      screenX: 0,
      screenY: 0,
      screenWidth: 1440,
      screenHeight: 900,
    },
    'region',
  )
  assert.equal(edgeClamped.anchored, true)
  assert.equal(edgeClamped.width, 840)
  assert.equal(edgeClamped.height, 368)
  assert.equal(edgeClamped.x, 1440 - 840 - 12)
  assert.equal(edgeClamped.y, 900 - 368 - 12)

  // Tiny display clamps safely to Math.min(840, screenWidth - 24)
  const tinyDisplay = computeAnchoredStudioBounds(
    600,
    400,
    {
      x: 120,
      y: 80,
      width: 300,
      height: 200,
      screenX: 0,
      screenY: 0,
      screenWidth: 800,
      screenHeight: 600,
    },
    'region',
  )
  assert.equal(tinyDisplay.anchored, true)
  assert.equal(tinyDisplay.width, 776)
  assert.equal(tinyDisplay.x, 12)

  // Fullscreen or missing region falls back to non-anchored studio sizing
  const fallback = computeAnchoredStudioBounds(1920, 1200, undefined, 'region')
  assert.equal(fallback.anchored, false)
  assert.equal(fallback.x, undefined)
  assert.equal(fallback.y, undefined)
  assert.ok(fallback.width >= 840 && fallback.width <= 940)

  const screenMode = computeAnchoredStudioBounds(
    1920,
    1080,
    { x: 0, y: 0, width: 1440, height: 900, screenWidth: 1440, screenHeight: 900 },
    'screen',
  )
  assert.equal(screenMode.anchored, false)
})

test('ephemeral-store: Pin Sticker sizing, multi-pin URL/options builder & boot parser', () => {
  // Exact logical region size honored
  const regionPin = computePinStickerSize(2084, 360, {
    x: 100,
    y: 200,
    width: 1042,
    height: 180,
    screenWidth: 1512,
    screenHeight: 982,
  })
  assert.deepEqual(regionPin, { width: 1042, height: 180 })

  // HiDPI width/2 × height/2 fallback when no region provided
  const wide = computePinStickerSize(1600, 800)
  assert.equal(wide.width, 800)
  assert.equal(wide.height, 400)
  assert.ok(Math.abs(wide.width / wide.height - 2) < 0.05)

  const tall = computePinStickerSize(400, 1400)
  assert.ok(tall.height <= 620)
  assert.ok(tall.width >= 80)

  const url = buildPinWindowEntryUrl('pin_abc123', 420, 260)
  assert.equal(url, 'ui/floating.html?pinId=pin_abc123&w=420&h=260')

  const openOpts = buildPinWindowOpenOptions({
    pinId: 'pin_multi_1',
    width: 840,
    height: 520,
    region: { x: 240, y: 180, width: 420, height: 260, screenWidth: 1512, screenHeight: 982 },
    opacity: 0.9,
  })
  assert.equal(openOpts.windowId, 'pin_multi_1')
  assert.equal(openOpts.entry, 'ui/floating.html?pinId=pin_multi_1&w=420&h=260')
  assert.equal(openOpts.x, 240)
  assert.equal(openOpts.y, 180)
  assert.equal(openOpts.width, 420)
  assert.equal(openOpts.height, 260)
  assert.equal(openOpts.minWidth, 80)
  assert.equal(openOpts.minHeight, 60)
  assert.equal(openOpts.alwaysOnTop, true)
  assert.equal(openOpts.mode, 'panel')
  assert.equal(openOpts.title, '桌面贴图')

  assert.deepEqual(parsePinBootParams('?pinId=pin_multi_1&w=420&h=260'), {
    pinId: 'pin_multi_1',
    width: 420,
    height: 260,
  })
  assert.deepEqual(parsePinBootParams('?capture=latest'), { pinId: null })

  const scaled = scalePinStickerSize(400, 200, 1.25, 2)
  assert.deepEqual(scaled, { width: 500, height: 250 })

  const studioSz = computeStudioWindowSize(1920, 1200)
  assert.ok(studioSz.width >= 840 && studioSz.width <= 940)
  assert.ok(studioSz.height >= 280 && studioSz.height <= 660)

  const cap = makeEphemeralCapture({
    dataUrl: 'data:image/png;base64,AAA',
    width: 800,
    height: 600,
    source: 'region',
    region: { x: 50, y: 60, width: 400, height: 300 },
  })
  assert.ok(cap.id.startsWith('cap_'))
  assert.equal(cap.width, 800)
  assert.equal(cap.source, 'region')
  assert.deepEqual(cap.region, { x: 50, y: 60, width: 400, height: 300 })
})

test('annotation engine: 6 circular swatches, 3 direct stroke widths & Shift-snapped highlighter', () => {
  assert.equal(ANNOTATION_COLORS.length, 6)
  assert.deepEqual(
    ANNOTATION_COLORS.map((c) => c.value),
    ['#E0434C', '#4176E6', '#FACC15', '#22C55E', '#1A1D24', '#FFFFFF'],
  )
  assert.equal(ANNOTATION_COLORS.find((c) => c.value === '#1A1D24')?.ring, 'light')
  assert.equal(ANNOTATION_COLORS.find((c) => c.value === '#FFFFFF')?.ring, 'dark')

  assert.deepEqual(STROKE_WIDTHS, [2, 4, 7])
  assert.equal(STROKE_WIDTH_OPTIONS.length, 3)
  assert.deepEqual(
    STROKE_WIDTH_OPTIONS.map((o) => ({ label: o.label, width: o.width, dotSize: o.dotSize })),
    [
      { label: '细', width: 2, dotSize: 5 },
      { label: '中', width: 4, dotSize: 8 },
      { label: '粗', width: 7, dotSize: 12 },
    ],
  )

  // Shift-constrained highlighter snaps horizontal when |dx| >= |dy|, vertical otherwise
  assert.deepEqual(snapHighlightPoint({ x: 100, y: 50 }, { x: 320, y: 68 }), { x: 320, y: 50 })
  assert.deepEqual(snapHighlightPoint({ x: 100, y: 50 }, { x: 112, y: 240 }), { x: 100, y: 240 })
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
    assert.equal(ocrOpts.purpose, 'text_recognition')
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

test('vision-ai: two-stage Apple Vision (~100ms) -> DeepSeek OCR refinement & offline fallback', async () => {
  const prevWindow = globalThis.window
  try {
    let localOpts = null
    let deepseekOpts = null
    globalThis.window = {
      DSHApp: {
        ocr: {
          async recognizeLocal(opts) {
            localOpts = opts
            return {
              ok: true,
              engine: 'apple-vision',
              text: 'Apple 本地初稿',
              fullText: 'Apple 本地初稿',
              durationMs: 92,
            }
          },
          async recognize(opts) {
            deepseekOpts = opts
            return {
              ok: true,
              purpose: opts.purpose,
              fullText: '# DeepSeek 精校结果\n\n排版更准确',
            }
          },
        },
      },
    }

    // Stage 1: Apple Vision local OCR
    const appleRes = await runAppleVisionOcr('data:image/png;base64,AAAA', '/tmp/latest.png')
    assert.equal(appleRes.engine, 'apple-vision')
    assert.equal(appleRes.text, 'Apple 本地初稿')
    assert.equal(appleRes.durationMs, 92)
    assert.equal(localOpts.filePath, '/tmp/latest.png')
    assert.equal(localOpts.dataUrl, undefined)

    // Stage 2: DeepSeek OCR refinement (defaults to text_recognition for UI screenshots)
    const dsRes = await runDeepSeekOcr('data:image/png;base64,AAAA', '/tmp/latest.png')
    assert.equal(dsRes.engine, 'deepseek-ocr')
    assert.equal(dsRes.text, '# DeepSeek 精校结果\n\n排版更准确')
    assert.equal(deepseekOpts.purpose, 'text_recognition')

    // Pure two-stage state transitions: initial -> apple ready & refining -> deepseek done -> switch tab
    let st = createInitialOcrResult('vis_1', '提取文字')
    assert.equal(st.status, 'running')
    assert.equal(st.ocrStage, 'apple-running')

    st = applyAppleOcrStage(st, appleRes, true)
    assert.equal(st.status, 'done')
    assert.equal(st.ocrStage, 'apple-ready-refining')
    assert.equal(st.appleText, 'Apple 本地初稿')
    assert.equal(st.appleDurationMs, 92)
    assert.equal(st.activeOcrView, 'apple')
    assert.equal(getActiveOcrText(st), 'Apple 本地初稿')

    st = applyDeepSeekOcrStage(st, dsRes)
    assert.equal(st.status, 'done')
    assert.equal(st.ocrStage, 'done')
    assert.equal(st.activeOcrView, 'deepseek')
    assert.equal(st.appleText, 'Apple 本地初稿')
    assert.equal(st.deepseekText, '# DeepSeek 精校结果\n\n排版更准确')
    assert.equal(getActiveOcrText(st), '# DeepSeek 精校结果\n\n排版更准确')

    // User toggles segmented switch back to Apple 本地 and then back to DeepSeek 精校
    st = switchOcrResultView(st, 'apple')
    assert.equal(st.activeOcrView, 'apple')
    assert.equal(getActiveOcrText(st), 'Apple 本地初稿')
    st = switchOcrResultView(st, 'deepseek')
    assert.equal(st.activeOcrView, 'deepseek')
    assert.equal(getActiveOcrText(st), '# DeepSeek 精校结果\n\n排版更准确')

    // Offline / failure during Stage 2 keeps Stage 1 Apple text cleanly!
    const appleFirst = applyAppleOcrStage(createInitialOcrResult('vis_2'), appleRes, true)
    const offlineFallback = applyDeepSeekOcrFailure(appleFirst, 'Network offline')
    assert.equal(offlineFallback.status, 'done')
    assert.equal(offlineFallback.ocrStage, 'apple-only')
    assert.equal(offlineFallback.error, undefined)
    assert.equal(offlineFallback.deepseekError, 'Network offline')
    assert.equal(getActiveOcrText(offlineFallback), 'Apple 本地初稿')

    // Failure with no Apple text surfaces error state
    const hardError = applyDeepSeekOcrFailure(createInitialOcrResult('vis_3'), 'Service down')
    assert.equal(hardError.status, 'error')
    assert.equal(hardError.error, 'Service down')
  } finally {
    if (prevWindow === undefined) delete globalThis.window
    else globalThis.window = prevWindow
  }
})

function createDeferred() {
  let resolve
  let reject
  const promise = new Promise((res, rej) => {
    resolve = res
    reject = rej
  })
  return { promise, resolve, reject }
}

test('parallel two-stage OCR: cold-ANE race where DeepSeek finishes before Apple Vision renders immediately with zero stall', async () => {
  const appleDeferred = createDeferred()
  const deepseekDeferred = createDeferred()
  let appleStarted = false
  let deepseekStarted = false
  let state = createInitialOcrResult('vis_race_cold', '提取文字')
  const captureWrites = []
  let firstReadyCount = 0
  let allSettledCount = 0

  const runPromise = runParallelTwoStageOcr({
    runApple: () => {
      appleStarted = true
      return appleDeferred.promise
    },
    runDeepSeek: () => {
      deepseekStarted = true
      return deepseekDeferred.promise
    },
    isStale: () => false,
    onStateUpdate: (updater) => {
      state = updater(state)
    },
    onCaptureText: (text, source) => {
      captureWrites.push({ text, source })
    },
    onFirstReady: () => {
      firstReadyCount += 1
    },
    onAllSettled: () => {
      allSettledCount += 1
    },
  })

  // Flush microtask so both engines launch concurrently before either finishes
  await Promise.resolve()
  assert.equal(appleStarted, true, 'Apple Vision OCR must start immediately')
  assert.equal(deepseekStarted, true, 'DeepSeek OCR must start concurrently without waiting for Apple')

  // Cold-ANE path: DeepSeek finishes FIRST at ~2.2s while Apple is still compiling ANE
  deepseekDeferred.resolve({
    text: '# DeepSeek 精校结果\n⌥⇧S 区域 / ⌥⇧A 全屏',
    durationMs: 2180,
    engine: 'deepseek-ocr',
  })

  const outcome = await runPromise
  assert.equal(outcome.firstWinner, 'deepseek')
  assert.equal(outcome.text, '# DeepSeek 精校结果\n⌥⇧S 区域 / ⌥⇧A 全屏')
  assert.equal(firstReadyCount, 1)
  assert.equal(allSettledCount, 0, 'must NOT wait for cold Apple ANE to release UI!')

  // UI immediately displays DeepSeek text with zero refining label
  assert.equal(state.status, 'done')
  assert.equal(state.ocrStage, 'done')
  assert.equal(state.activeOcrView, 'deepseek')
  assert.equal(state.deepseekText, '# DeepSeek 精校结果\n⌥⇧S 区域 / ⌥⇧A 全屏')
  assert.equal(state.appleText, undefined)
  assert.equal(getActiveOcrText(state), '# DeepSeek 精校结果\n⌥⇧S 区域 / ⌥⇧A 全屏')

  // Later (~12s): Apple Vision finishes compiling ANE -> silently populates appleText WITHOUT overwriting DeepSeek view!
  appleDeferred.resolve({
    text: 'Apple 本地初稿',
    durationMs: 12200,
    engine: 'apple-vision',
  })
  await outcome.allDone
  assert.equal(allSettledCount, 1)
  assert.equal(state.status, 'done')
  assert.equal(state.ocrStage, 'done')
  assert.equal(state.activeOcrView, 'deepseek', 'active tab MUST remain DeepSeek')
  assert.equal(state.text, '# DeepSeek 精校结果\n⌥⇧S 区域 / ⌥⇧A 全屏', 'visible text MUST NOT be overwritten')
  assert.equal(state.appleText, 'Apple 本地初稿', 'appleText populated for toggle pill')
  assert.equal(state.appleDurationMs, 12200)
  assert.deepEqual(captureWrites, [
    { text: '# DeepSeek 精校结果\n⌥⇧S 区域 / ⌥⇧A 全屏', source: 'deepseek' },
  ])

  // Toggle to Apple 本地 and back to DeepSeek 精校 cleanly
  const onApple = switchOcrResultView(state, 'apple')
  assert.equal(getActiveOcrText(onApple), 'Apple 本地初稿')
  assert.equal(onApple.durationMs, 12200)
  const backToDs = switchOcrResultView(onApple, 'deepseek')
  assert.equal(getActiveOcrText(backToDs), '# DeepSeek 精校结果\n⌥⇧S 区域 / ⌥⇧A 全屏')
  assert.equal(backToDs.durationMs, 2180)
})

test('parallel two-stage OCR: warm path (Apple first -> DeepSeek second), fast DeepSeek failure fallback & stale cancellation', async () => {
  // 1. Normal warm path: Apple finishes first (~100ms), then DeepSeek (~2s)
  {
    const appleD = createDeferred()
    const dsD = createDeferred()
    let state = createInitialOcrResult('vis_warm', '提取文字')
    const p = runParallelTwoStageOcr({
      runApple: () => appleD.promise,
      runDeepSeek: () => dsD.promise,
      isStale: () => false,
      onStateUpdate: (u) => {
        state = u(state)
      },
    })

    appleD.resolve({ text: 'Apple 100ms', durationMs: 98, engine: 'apple-vision' })
    const out = await p
    assert.equal(out.firstWinner, 'apple')
    assert.equal(state.status, 'done')
    assert.equal(state.ocrStage, 'apple-ready-refining')
    assert.equal(state.activeOcrView, 'apple')
    assert.equal(getActiveOcrText(state), 'Apple 100ms')

    dsD.resolve({ text: 'DeepSeek Refined', durationMs: 2050, engine: 'deepseek-ocr' })
    await out.allDone
    assert.equal(state.ocrStage, 'done')
    assert.equal(state.activeOcrView, 'deepseek')
    assert.equal(state.appleText, 'Apple 100ms')
    assert.equal(state.deepseekText, 'DeepSeek Refined')
    assert.equal(getActiveOcrText(state), 'DeepSeek Refined')
  }

  // 2. Offline fast-fail: DeepSeek rejects BEFORE Apple finishes -> waits cleanly for Apple without flashing error
  {
    const appleD = createDeferred()
    const dsD = createDeferred()
    let state = createInitialOcrResult('vis_offline', '提取文字')
    const p = runParallelTwoStageOcr({
      runApple: () => appleD.promise,
      runDeepSeek: () => dsD.promise,
      isStale: () => false,
      onStateUpdate: (u) => {
        state = u(state)
      },
    })

    dsD.reject(new Error('Network offline'))
    await Promise.resolve()
    await Promise.resolve()
    assert.equal(state.status, 'running', 'must NOT flash error while Apple Vision is still running')

    appleD.resolve({ text: 'Apple Offline OK', durationMs: 140, engine: 'apple-vision' })
    const out = await p
    await out.allDone
    assert.equal(state.status, 'done')
    assert.equal(state.ocrStage, 'apple-only')
    assert.equal(state.deepseekError, 'Network offline')
    assert.equal(getActiveOcrText(state), 'Apple Offline OK')
  }

  // 3. Stale guard: recapture / close before completion discards late completions cleanly
  {
    const appleD = createDeferred()
    const dsD = createDeferred()
    let stale = false
    let updates = 0
    let state = createInitialOcrResult('vis_stale', '提取文字')
    const p = runParallelTwoStageOcr({
      runApple: () => appleD.promise,
      runDeepSeek: () => dsD.promise,
      isStale: () => stale,
      onStateUpdate: (u) => {
        updates += 1
        state = u(state)
      },
    })

    stale = true
    dsD.resolve({ text: 'Late DeepSeek', durationMs: 1500, engine: 'deepseek-ocr' })
    appleD.resolve({ text: 'Late Apple', durationMs: 4000, engine: 'apple-vision' })
    const out = await p
    await out.allDone
    assert.equal(updates, 0, 'stale completions must NEVER mutate active UI state')
    assert.equal(state.status, 'running')
  }

  // 4. Direct helper sanity check for applyParallelAppleOcrStage
  const alreadyDone = applyDeepSeekOcrStage(createInitialOcrResult('vis_helper'), {
    text: 'DS Text',
    durationMs: 1800,
    engine: 'deepseek-ocr',
  })
  const merged = applyParallelAppleOcrStage(
    alreadyDone,
    { text: 'Apple Late', durationMs: 9500, engine: 'apple-vision' },
    { autoRefine: false },
  )
  assert.equal(merged.activeOcrView, 'deepseek')
  assert.equal(merged.text, 'DS Text')
  assert.equal(merged.appleText, 'Apple Late')
  assert.equal(merged.appleDurationMs, 9500)

  // 5. Ephemeral agent prompt instruction cap & saveNote attachment preview
  const prompt = buildEphemeralAgentPrompt({
    instruction: 'Q'.repeat(8000),
    capture: {
      ...makeEphemeralCapture({
        dataUrl: 'data:image/png;base64,AAA',
        width: 800,
        height: 600,
        source: 'region',
      }),
      ocrText: 'O'.repeat(3000),
    },
    imagePath: '/tmp/latest.png',
    hasAnnotations: true,
  })
  assert.ok(prompt.length < 6000, `ephemeral agent prompt should be bounded, got ${prompt.length}`)
  assert.ok(prompt.includes('指令过长已截断'))

  const previewWithAttachment = formatActionResultPreview({
    title: '截图记录',
    path: '截图/demo.md',
    attachmentPath: 'attachments/latest.png',
  })
  assert.ok(previewWithAttachment.includes('截图/demo.md'))
  assert.ok(previewWithAttachment.includes('attachments/latest.png'))
})

test('vision-ai: follow-up turn in existing ephemeral session skips duplicate base64 image & OCR boilerplate when imageAlreadySent is true', async () => {
  const prevWindow = globalThis.window
  try {
    const prompts = []
    globalThis.window = {
      DSHApp: {
        agent: {
          async createSession() {
            return { ok: true, sessionId: 'ephem-reuse-1' }
          },
          subscribe() {
            return () => {}
          },
          async prompt(_sid, opts) {
            prompts.push(opts)
            return { ok: true }
          },
          async wait() {
            return { ok: true, replyText: '收到追问' }
          },
        },
      },
    }

    const cap = {
      ...makeEphemeralCapture({
        dataUrl: 'data:image/png;base64,HUGE_IMAGE',
        width: 1200,
        height: 800,
        source: 'region',
      }),
      ocrText: '很长的 OCR 文本内容',
    }

    // Turn 2 with unchanged image -> MUST omit duplicate image attachment and OCR context block
    await runEphemeralAgentTurn({
      existingSessionId: 'ephem-reuse-1',
      capture: cap,
      imagePath: '/tmp/latest.png',
      imageDataUrl: 'data:image/png;base64,HUGE_IMAGE',
      hasAnnotations: false,
      imageAlreadySent: true,
      instruction: '再把第二条翻译成英文',
      onSessionCreated() {},
      onDelta() {},
    })
    assert.equal(prompts.length, 1)
    assert.equal(prompts[0].text, '再把第二条翻译成英文')
    assert.equal(prompts[0].attachments, undefined, 'follow-up turn must NOT re-upload unchanged PNG')

    // Turn 3 after user adds annotations (`imageAlreadySent: false`) -> MUST re-send updated image
    await runEphemeralAgentTurn({
      existingSessionId: 'ephem-reuse-1',
      capture: cap,
      imagePath: '/tmp/latest.png',
      imageDataUrl: 'data:image/png;base64,ANNOTATED_IMAGE',
      hasAnnotations: true,
      imageAlreadySent: false,
      instruction: '解释我刚圈出来的红框区域',
      onSessionCreated() {},
      onDelta() {},
    })
    assert.equal(prompts.length, 2)
    assert.equal(prompts[1].attachments?.length, 1)
    assert.equal(prompts[1].attachments[0].dataUrl, 'data:image/png;base64,ANNOTATED_IMAGE')
  } finally {
    if (prevWindow === undefined) delete globalThis.window
    else globalThis.window = prevWindow
  }
})

test('vision-ai: defaults to text_recognition (single call), detects degenerate repetition loops, and preserves clean Apple text', async () => {
  const prevWindow = globalThis.window
  try {
    // 1. Default runDeepSeekOcr uses text_recognition directly in a single call
    const defaultPurposes = []
    globalThis.window = {
      DSHApp: {
        ocr: {
          async recognize(opts) {
            defaultPurposes.push(opts.purpose)
            return {
              ok: true,
              purpose: opts.purpose,
              fullText: '公开反馈与官方回复：完整页面正文内容……' + 'A'.repeat(200),
              pages: [{ index: 0, text: '公开反馈与官方回复：完整页面正文内容……' + 'A'.repeat(200) }],
            }
          },
        },
      },
    }

    const res = await runDeepSeekOcr('data:image/png;base64,AAAA', '/tmp/full.png', {
      width: 2560,
      height: 1600,
    })
    assert.deepEqual(defaultPurposes, ['text_recognition'])
    assert.ok(res.text.includes('公开反馈与官方回复'))

    // 2. Explicit rich_layout_recognition retries text_recognition on sparse or degenerate output
    const explicitPurposes = []
    const menuBarLoop = Array.from(
      { length: 40 },
      () => '• 2 已接单 12:50送达 Sensor 10W 1月1日 周五 上午11:55',
    ).join('\n')
    globalThis.window.DSHApp.ocr = {
      async recognize(opts) {
        explicitPurposes.push(opts.purpose)
        if (opts.purpose === 'rich_layout_recognition') {
          return {
            ok: true,
            purpose: 'rich_layout_recognition',
            fullText: menuBarLoop,
          }
        }
        return {
          ok: true,
          purpose: 'text_recognition',
          fullText: '恢复后的完整桌面界面正文内容',
        }
      },
    }
    const recovered = await runDeepSeekOcr('data:image/png;base64,AAAA', '/tmp/full.png', {
      width: 2560,
      height: 1600,
      purpose: 'rich_layout_recognition',
    })
    assert.deepEqual(explicitPurposes, ['rich_layout_recognition', 'text_recognition'])
    assert.equal(recovered.text, '恢复后的完整桌面界面正文内容')

    // 3. Repetition-loop detector catches line & inline loops with zero false positives on normal UI/tables
    assert.equal(isDegenerateOcrRepetition(menuBarLoop), true)
    assert.equal(
      isDegenerateOcrRepetition('2 已接单 12:50送达 Sensor 10W '.repeat(12)),
      true,
    )
    assert.equal(
      isDegenerateOcrRepetition(
        [
          '项目名称 | 状态 | 负责人',
          '----------------|------|--------',
          '智能截图 | 已完成 | Alice',
          '执行悬浮窗 | 已完成 | Bob',
          '智流编排 | 进行中 | Carol',
          '实战演练 | 已完成 | Dave',
          '随记工作台 | 已完成 | Eve',
          '论文阅读 | 已完成 | Frank',
        ].join('\n'),
      ),
      false,
    )
    assert.equal(isDegenerateOcrRepetition('='.repeat(240)), false)

    // 4. applyDeepSeekOcrStage preserves rich Apple text when DeepSeek is sparse OR degenerate
    const withRichApple = applyAppleOcrStage(
      createInitialOcrResult('vis_sparse_guard'),
      { text: '完整 Apple 识别内容 '.repeat(25), durationMs: 110, engine: 'apple-vision' },
      true,
    )
    const afterSparseDs = applyDeepSeekOcrStage(withRichApple, {
      text: 'Antigravity File Edit',
      durationMs: 2200,
      engine: 'deepseek-ocr',
    })
    assert.equal(afterSparseDs.activeOcrView, 'apple')
    assert.ok(afterSparseDs.text.includes('完整 Apple 识别内容'))
    assert.equal(afterSparseDs.deepseekText, 'Antigravity File Edit')

    const afterDegenerateDs = applyDeepSeekOcrStage(withRichApple, {
      text: menuBarLoop,
      durationMs: 6600,
      engine: 'deepseek-ocr',
    })
    assert.equal(afterDegenerateDs.activeOcrView, 'apple')
    assert.ok(afterDegenerateDs.text.includes('完整 Apple 识别内容'))

    // 5. applyParallelAppleOcrStage recovers cleanly if degenerate DeepSeek arrived before Apple
    const dsFirstDegenerate = applyDeepSeekOcrStage(createInitialOcrResult('vis_ds_first_deg'), {
      text: menuBarLoop,
      durationMs: 6600,
      engine: 'deepseek-ocr',
    })
    const recoveredByApple = applyParallelAppleOcrStage(
      dsFirstDegenerate,
      { text: '清晰完整的 Apple 本地识别结果', durationMs: 900, engine: 'apple-vision' },
      { autoRefine: false },
    )
    assert.equal(recoveredByApple.activeOcrView, 'apple')
    assert.equal(recoveredByApple.text, '清晰完整的 Apple 本地识别结果')
  } finally {
    if (prevWindow === undefined) delete globalThis.window
    else globalThis.window = prevWindow
  }
})

test('vision-ai: fast Tier-1 streaming visual Q&A, action router & afterSeq follow-up safety', async () => {
  assert.equal(isActionRequiringInstruction('提取这张图的核心要点'), false)
  assert.equal(isActionRequiringInstruction('解释一下这个报错原因'), false)
  assert.equal(isActionRequiringInstruction('帮我把这些待办创建成飞书任务'), true)
  assert.equal(isActionRequiringInstruction('打开终端跑一下测试'), true)

  const prevWindow = globalThis.window
  try {
    const streamCalls = []
    const deltas = []
    globalThis.window = {
      DSHApp: {
        llm: {
          async stream(opts, onChunk) {
            streamCalls.push(opts)
            onChunk?.({ type: 'text-delta', text: '要点一：' })
            onChunk?.({ type: 'text-delta', text: '结构清晰' })
            return { ok: true, text: '要点一：结构清晰' }
          },
          async complete() {
            throw new Error('should prefer stream')
          },
        },
        agent: {
          async getMessages() {
            return { ok: true, messages: [], cursor: 42 }
          },
          subscribe() {
            const fn = () => {}
            fn.ready = Promise.resolve(true)
            return fn
          },
          async prompt() {
            return { ok: true }
          },
          async wait(_sid, opts) {
            assert.equal(opts.afterSeq, 42, 'follow-up turn must pass afterSeq cursor to avoid stale replies')
            return { ok: true, replyText: '新回合结果', messages: [] }
          },
        },
      },
    }

    const cap = makeEphemeralCapture({
      dataUrl: 'data:image/png;base64,FAST',
      width: 800,
      height: 600,
      source: 'region',
    })
    const fast = await runEphemeralVisionChatTurn({
      capture: cap,
      imageDataUrl: cap.dataUrl,
      hasAnnotations: false,
      historyTurns: [
        { id: 'q1', role: 'user', text: '总结要点' },
        { id: 'a1', role: 'assistant', text: '第一轮结论' },
      ],
      instruction: '第 1 点展开说说',
      onDelta: (acc) => deltas.push(acc),
    })
    assert.equal(fast.replyText, '要点一：结构清晰')
    assert.equal(streamCalls.length, 1)
    assert.equal(streamCalls[0].reasoningEffort, 'low')
    // Image attached ONLY on first user message, NOT duplicated on follow-up
    assert.ok(Array.isArray(streamCalls[0].messages[0].content))
    assert.equal(streamCalls[0].messages[2].content, '第 1 点展开说说')
    assert.equal(deltas[deltas.length - 1], '要点一：结构清晰')

    // Verify follow-up agent turn passes `afterSeq: 42`
    const agTurn = await runEphemeralAgentTurn({
      existingSessionId: 'sess-existing',
      capture: cap,
      imagePath: '/tmp/latest.png',
      imageDataUrl: cap.dataUrl,
      hasAnnotations: false,
      imageAlreadySent: true,
      instruction: '创建飞书任务',
      onSessionCreated() {},
      onDelta() {},
    })
    assert.equal(agTurn.replyText, '新回合结果')
  } finally {
    if (prevWindow === undefined) delete globalThis.window
    else globalThis.window = prevWindow
  }
})
