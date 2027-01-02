/**
 * Unit & integration tests for 实战演练 (`rehearsal-coach` v1.0.0).
 *
 * Covers:
 *   1. WPM & filler-word analyzer (ZH / EN / bilingual) + micro-coach hints
 *   2. Slide outline parser & visual slide-change detector
 *   3. Scorecard JSON normalizer & Obsidian Markdown report exporter
 *   4. Session persistence helpers (round-trip + screenshot stripping)
 *   5. `handlers/list-reports.mjs` headless subprocess execution
 */
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { deflateRawSync } from 'node:zlib'
import {
  analyzeSpeechTurn,
  buildObsidianReportMarkdown,
  comparePerceptualGrids,
  computeLiveMicroHint,
  computeVisualFingerprint,
  detectSlideChange,
  extractTalkingPoints,
  formatSecondsMmSs,
  normalizeScorecardJson,
  parseSessionsPayload,
  parseSlideOutline,
  serializeSessionsPayload,
  splitFillerHighlights,
  updateCoveredTalkingPoints,
} from '../src/analytics.ts'
import {
  analyzeProjectRepoWithAgent,
  buildCoachSystemPrompt,
  evaluateRehearsalScorecard,
  extractJsonObject,
  generateCoachReplyStream,
  sliceTurnsPreservingPrefixCache,
} from '../src/coach-engine.ts'
import {
  ocrPagesToSlides,
  parseDocxBytes,
  parseDocumentPreferringOcr,
  parsePptxBytes,
} from '../src/pptx-parser.ts'
import {
  normalizeCoachAppSettings,
  serializeSessionsForLocalCache,
  speechThresholdFromSensitivity,
} from '../src/storage.ts'
import {
  cloneStarterDemoProjects,
  createProjectFromDraft,
  createSessionForProject,
  describeProjectMaterial,
  getLatestSessionForProject,
  parseProjectsPayload,
  serializeProjectsPayload,
  upsertProjectList,
} from '../src/projects.ts'
import {
  cloneDefaultStrategies,
  deleteStrategyById,
  parseStrategiesPayload,
  resolveActiveStrategy,
  serializeStrategiesPayload,
  upsertStrategy,
} from '../src/strategies.ts'

const APP_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const HANDLER_PATH = join(APP_ROOT, 'handlers', 'list-reports.mjs')

test('analyzeSpeechTurn computes Chinese WPM, filler counts, and pacing status', () => {
  const sample = '嗯，那个，我们上个季度重构了核心消息队列，然后把 P99 延迟从 320 毫秒降到了 85 毫秒，就是说稳定性提升很明显。'
  const metrics = analyzeSpeechTurn(sample, 18, 'zh')

  assert.ok(metrics.wordCount > 30, 'should count CJK chars and alphanumeric tokens')
  assert.ok(metrics.wpm >= 100 && metrics.wpm <= 260, `expected realistic WPM, got ${metrics.wpm}`)
  assert.equal(metrics.fillerCount, 4, 'should detect 嗯, 那个, 然后, 就是说')
  assert.deepEqual(
    metrics.fillerMatches.map((m) => m.word).sort(),
    ['嗯', '就是说', '然后', '那个'].sort(),
  )

  const highlighted = splitFillerHighlights(sample)
  assert.ok(highlighted.some((s) => s.isFiller && s.text === '嗯'))
  assert.ok(highlighted.some((s) => s.isFiller && s.text === '就是说'))
})

test('analyzeSpeechTurn supports English & bilingual pacing detection', () => {
  const enFast =
    'Um basically we redesigned the ingestion pipeline and cut tail latency by forty percent while scaling throughput across twelve regions without downtime and you know keeping costs flat across all tenants'
  const metrics = analyzeSpeechTurn(enFast, 8, 'en')
  assert.equal(metrics.pacingStatus, 'fast')
  assert.ok(metrics.fillerCount >= 3, 'should detect um, basically, you know')

  const hint = computeLiveMicroHint({
    recordingSec: 112,
    lastTurnMetrics: metrics,
    mode: 'interview',
  })
  assert.ok(hint.includes('1分52秒'), `expected over-time hint, got: ${hint}`)
  assert.equal(formatSecondsMmSs(125), '02:05')
})

test('parseSlideOutline parses --- dividers, headings, durations, bullets, and notes', () => {
  const md = [
    '## 第1页：背景与核心痛点 (45s)',
    '- 工具碎片化导致上下文频繁丢失',
    '- 语音与演示画面缺少协同',
    '备注：开场先抛一个真实翻车案例',
    '---',
    '## 第2页：技术方案 (2min)',
    '1. Helper 零弹窗录音',
    '2. CUA 实时跟踪翻页节奏',
    'Notes: Highlight zero-TCC user bundle design',
  ].join('\n')

  const slides = parseSlideOutline(md)
  assert.equal(slides.length, 2)
  assert.equal(slides[0].title, '背景与核心痛点 (45s)')
  assert.equal(slides[0].targetSec, 45)
  assert.equal(slides[0].bullets.length, 2)
  assert.ok(slides[0].notes.includes('真实翻车案例'))

  assert.equal(slides[1].targetSec, 120)
  assert.equal(slides[1].bullets.length, 2)
  assert.ok(slides[1].notes.includes('zero-TCC'))

  const points = extractTalkingPoints(md, slides)
  assert.equal(points.length, 2)
  const updated = updateCoveredTalkingPoints(points, [
    {
      id: 'u1',
      role: 'user',
      text: '今天先讲背景与核心痛点，主要是工具碎片化导致上下文频繁丢失。',
      timestamp: new Date().toISOString(),
    },
  ])
  assert.equal(updated[0].covered, true)
  assert.equal(updated[1].covered, false)

  // Ensure Markdown headings (# ...) are stripped from non-slide talking points checklist
  const resumeMd = [
    '# 核心经历摘要',
    '## 重点项目',
    '- 主导工作台重构，首屏加载耗时降低 48%',
    '- 设计多源插件隔离机制，保障跨应用零阻塞',
  ].join('\n')
  const resumePoints = extractTalkingPoints(resumeMd)
  assert.equal(resumePoints.length, 2)
  assert.ok(!resumePoints.some((p) => p.text.includes('核心经历摘要') || p.text.includes('重点项目')))
  assert.ok(resumePoints[0].text.includes('首屏加载耗时降低 48%'))
})

test('detectSlideChange distinguishes identical frames from changed slides', () => {
  const header = 'data:image/png;base64,' + 'A'.repeat(120)
  const frameA = header + 'ABCDEFGHIJ0123456789'.repeat(80)
  const frameASame = header + 'ABCDEFGHIJ0123456789'.repeat(80)
  const frameB = header + 'ZYXWVUTSRQ9876543210'.repeat(80)

  const fpA = computeVisualFingerprint(frameA)
  assert.equal(fpA.length, 48)

  const first = detectSlideChange(null, frameA)
  assert.equal(first.changed, true)

  const same = detectSlideChange(first.fingerprint, frameASame)
  assert.equal(same.changed, false)
  assert.equal(same.diffRatio, 0)

  const shifted = detectSlideChange(first.fingerprint, frameB)
  assert.equal(shifted.changed, true)
  assert.ok(shifted.diffRatio >= 0.8, `expected high diff ratio, got ${shifted.diffRatio}`)
})

test('normalizeScorecardJson and buildObsidianReportMarkdown produce clean structured output', () => {
  const turns = [
    {
      id: 'c1',
      role: 'coach',
      text: '请介绍你在高并发架构中的最难一次排障经历。',
      timestamp: '2026-12-27T08:00:00.000Z',
    },
    {
      id: 'u1',
      role: 'user',
      text: '嗯，我们排查过一次连接池耗尽问题，通过分桶限流和超时熔断把错误率从 4.2% 压回到 0.05%。',
      timestamp: '2026-12-27T08:00:40.000Z',
      metrics: analyzeSpeechTurn(
        '嗯，我们排查过一次连接池耗尽问题，通过分桶限流和超时熔断把错误率从 4.2% 压回到 0.05%。',
        20,
        'zh',
      ),
    },
  ]

  const scorecard = normalizeScorecardJson(
    {
      overallScore: 108, // intentionally out of bounds to test clamping
      dimensions: {
        logic: 88,
        depth: 84,
        conciseness: 79,
        pacing: 86,
        adaptability: 82,
      },
      summary: '排障链路清晰，量化结果有说服力。',
      strengths: ['故障定位逻辑扎实', '给出明确降幅指标'],
      weaknesses: ['未说明预防复发的长效监控机制'],
      actionItems: ['补充复盘后的告警阈值与压测常态化方案'],
      turnEvaluations: [
        {
          turnId: 'u1',
          score: 86,
          strengths: ['结果导向清晰'],
          gaps: ['可前置一句结论'],
          upgradedAnswer: '结论先行：我们用 25 分钟定位并根治了连接池雪崩，错误率从 4.2% 降至 0.05%。',
        },
      ],
    },
    turns,
  )

  assert.equal(scorecard.overallScore, 100)
  assert.equal(scorecard.grade, 'S')
  assert.equal(scorecard.dimensions.logic, 88)
  assert.equal(scorecard.turnEvaluations.length, 1)
  assert.equal(scorecard.turnEvaluations[0].turnId, 'u1')

  const session = {
    id: 'rc_test_1',
    title: '后端系统架构终面',
    mode: 'interview',
    role: '后端系统',
    strictness: 'pressure',
    language: 'zh',
    stakeholder: '架构师面试官',
    materialTitle: '简历.md',
    materialText: '分布式系统经验',
    slides: [],
    talkingPoints: [],
    turns,
    durationSec: 185,
    createdAt: '2026-12-27T08:00:00.000Z',
    updatedAt: '2026-12-27T08:03:05.000Z',
    scorecard,
  }

  const md = buildObsidianReportMarkdown(session)
  assert.ok(md.includes('# 实战演练复盘 · 后端系统架构终面'))
  assert.ok(md.includes('| 逻辑结构 | 88 |'))
  assert.ok(md.includes('推荐升级表达'))
  assert.ok(md.includes('错误率从 4.2% 降至 0.05%'))
})

test('session persistence serialization strips bulky capturedDataUrl and sorts newest first', () => {
  const s1 = {
    id: 'older',
    title: '早场演练',
    mode: 'presentation',
    role: '',
    strictness: 'senior',
    language: 'zh',
    stakeholder: '听众',
    materialTitle: '',
    materialText: '',
    slides: [
      {
        index: 0,
        title: 'P1',
        bullets: [],
        notes: '',
        targetSec: 60,
        spentSec: 32,
        capturedDataUrl: 'data:image/png;base64,HUGE_PAYLOAD',
      },
    ],
    talkingPoints: [],
    turns: [],
    durationSec: 32,
    createdAt: '2026-12-20T08:00:00.000Z',
    updatedAt: '2026-12-20T08:05:00.000Z',
    scorecard: null,
  }
  const s2 = {
    ...s1,
    id: 'newer',
    title: '新场演练',
    slides: [],
    updatedAt: '2026-12-27T08:05:00.000Z',
  }

  const serialized = serializeSessionsPayload([s1, s2])
  assert.ok(!serialized.includes('HUGE_PAYLOAD'), 'capturedDataUrl should be stripped before saving')
  const parsed = parseSessionsPayload(JSON.parse(serialized))
  assert.equal(parsed.length, 2)
  assert.equal(parsed[0].id, 'newer')
  assert.equal(parsed[1].id, 'older')
})

test('handlers/list-reports.mjs executes cleanly via stdin/stdout JSON (empty & populated)', () => {
  const tempDir = mkdtempSync(join(tmpdir(), 'rc-handler-test-'))
  try {
    // 1. Missing sessions.json -> graceful empty list
    const emptyRes = spawnSync(process.execPath, [HANDLER_PATH], {
      input: JSON.stringify({
        appId: 'rehearsal-coach',
        appDir: tempDir,
        action: 'listReports',
        input: { limit: 5 },
      }),
      encoding: 'utf8',
    })
    assert.equal(emptyRes.status, 0, emptyRes.stderr)
    const emptyJson = JSON.parse(emptyRes.stdout)
    assert.equal(emptyJson.ok, true)
    assert.equal(emptyJson.result.total, 0)
    assert.deepEqual(emptyJson.result.reports, [])

    // 2. Populated data/sessions.json -> filtering, averageScore & includeTurns
    mkdirSync(join(tempDir, 'data'), { recursive: true })
    writeFileSync(
      join(tempDir, 'data', 'sessions.json'),
      JSON.stringify({
        version: 1,
        sessions: [
          {
            id: 'r1',
            title: 'AI 算法面试',
            mode: 'interview',
            role: 'AI 算法',
            durationSec: 240,
            createdAt: '2026-12-26T10:00:00.000Z',
            updatedAt: '2026-12-26T10:05:00.000Z',
            turns: [
              { id: 'c1', role: 'coach', text: '介绍一下你的推理优化方案' },
              {
                id: 'u1',
                role: 'user',
                text: '我们使用 KV Cache 量化与投机解码降低延迟 38%。',
                metrics: { wpm: 192, fillerCount: 0 },
              },
            ],
            scorecard: {
              overallScore: 90,
              grade: 'A',
              summary: '指标明确，表达干脆。',
              dimensions: { logic: 92, depth: 91, conciseness: 89, pacing: 90, adaptability: 88 },
              weaknesses: ['可补充显存带宽瓶颈对比'],
            },
          },
          {
            id: 'r2',
            title: 'Q4 Keynote 彩排',
            mode: 'presentation',
            durationSec: 320,
            createdAt: '2026-12-27T10:00:00.000Z',
            updatedAt: '2026-12-27T10:06:00.000Z',
            turns: [
              { id: 'u2', role: 'user', text: '第一页聚焦用户留存拐点。', metrics: { wpm: 176, fillerCount: 1 } },
            ],
            scorecard: {
              overallScore: 82,
              grade: 'B+',
              summary: '节奏稳定。',
              dimensions: { logic: 84, depth: 80, conciseness: 82, pacing: 85, adaptability: 79 },
              weaknesses: ['转场过渡稍急'],
            },
          },
        ],
      }),
      'utf8',
    )

    const allRes = spawnSync(process.execPath, [HANDLER_PATH], {
      input: JSON.stringify({
        appId: 'rehearsal-coach',
        appDir: tempDir,
        action: 'listReports',
        input: { mode: 'all', includeTurns: true },
      }),
      encoding: 'utf8',
    })
    assert.equal(allRes.status, 0, allRes.stderr)
    const allJson = JSON.parse(allRes.stdout)
    assert.equal(allJson.ok, true)
    assert.equal(allJson.result.total, 2)
    assert.equal(allJson.result.averageScore, 86)
    assert.equal(allJson.result.reports[0].id, 'r2')
    assert.equal(allJson.result.reports[1].turns.length, 2)

    const filteredRes = spawnSync(process.execPath, [HANDLER_PATH], {
      input: JSON.stringify({
        appId: 'rehearsal-coach',
        appDir: tempDir,
        action: 'listReports',
        input: { mode: 'interview', query: '推理优化' },
      }),
      encoding: 'utf8',
    })
    assert.equal(filteredRes.status, 0, filteredRes.stderr)
    const filteredJson = JSON.parse(filteredRes.stdout)
    assert.equal(filteredJson.ok, true)
    assert.equal(filteredJson.result.total, 0) // query matches title/role/summary/weaknesses

    const queryMatchRes = spawnSync(process.execPath, [HANDLER_PATH], {
      input: JSON.stringify({
        appId: 'rehearsal-coach',
        appDir: tempDir,
        action: 'listReports',
        input: { mode: 'interview', query: 'AI 算法' },
      }),
      encoding: 'utf8',
    })
    assert.equal(queryMatchRes.status, 0, queryMatchRes.stderr)
    const queryMatchJson = JSON.parse(queryMatchRes.stdout)
    assert.equal(queryMatchJson.result.total, 1)
    assert.equal(queryMatchJson.result.reports[0].overallScore, 90)
    assert.equal(queryMatchJson.result.reports[0].avgWpm, 192)
  } finally {
    rmSync(tempDir, { recursive: true, force: true })
  }
})

/**
 * Helper: builds a real standards-compliant ZIP archive (supporting both stored & deflate-raw entries)
 * so we can test `.pptx` and `.docx` parsing end-to-end with zero external libraries.
 */
function buildTestZip(entries) {
  const localParts = []
  const centralParts = []
  let offset = 0

  for (const { name, content, compress = true } of entries) {
    const nameBuf = Buffer.from(name, 'utf8')
    const rawBuf = Buffer.from(content, 'utf8')
    const bodyBuf = compress ? deflateRawSync(rawBuf) : rawBuf
    const method = compress ? 8 : 0

    const local = Buffer.alloc(30 + nameBuf.length)
    local.writeUInt32LE(0x04034b50, 0)
    local.writeUInt16LE(20, 4)
    local.writeUInt16LE(0, 6)
    local.writeUInt16LE(method, 8)
    local.writeUInt32LE(0, 14) // crc32 ignored by reader
    local.writeUInt32LE(bodyBuf.length, 18)
    local.writeUInt32LE(rawBuf.length, 22)
    local.writeUInt16LE(nameBuf.length, 26)
    local.writeUInt16LE(0, 28)
    nameBuf.copy(local, 30)

    const central = Buffer.alloc(46 + nameBuf.length)
    central.writeUInt32LE(0x02014b50, 0)
    central.writeUInt16LE(20, 4)
    central.writeUInt16LE(20, 6)
    central.writeUInt16LE(0, 8)
    central.writeUInt16LE(method, 10)
    central.writeUInt32LE(0, 16)
    central.writeUInt32LE(bodyBuf.length, 20)
    central.writeUInt32LE(rawBuf.length, 24)
    central.writeUInt16LE(nameBuf.length, 28)
    central.writeUInt16LE(0, 30)
    central.writeUInt16LE(0, 32)
    central.writeUInt32LE(offset, 42)
    nameBuf.copy(central, 46)

    localParts.push(local, bodyBuf)
    centralParts.push(central)
    offset += local.length + bodyBuf.length
  }

  const centralBuf = Buffer.concat(centralParts)
  const eocd = Buffer.alloc(22)
  eocd.writeUInt32LE(0x06054b50, 0)
  eocd.writeUInt16LE(entries.length, 8)
  eocd.writeUInt16LE(entries.length, 10)
  eocd.writeUInt32LE(centralBuf.length, 12)
  eocd.writeUInt32LE(offset, 16)

  const full = Buffer.concat([...localParts, centralBuf, eocd])
  return new Uint8Array(full.buffer, full.byteOffset, full.byteLength)
}

test('parsePptxBytes extracts slides, bullets, XML entities, and speaker notes from real ZIP archives', async () => {
  const slide1Xml = `<?xml version="1.0" encoding="UTF-8"?>
  <p:sld xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">
    <p:cSld><p:spTree>
      <p:sp><p:nvSpPr><p:nvPr><p:ph type="ctrTitle"/></p:nvPr></p:nvSpPr>
        <p:txBody><a:p><a:r><a:t>Q3 架构演进 &amp; 收益</a:t></a:r></a:p></p:txBody>
      </p:sp>
      <p:sp><p:nvSpPr><p:nvPr><p:ph type="body"/></p:nvPr></p:nvSpPr>
        <p:txBody>
          <a:p><a:r><a:t>P95 延迟降低 45%</a:t></a:r></a:p>
          <a:p><a:r><a:t>跨应用调用零阻塞</a:t></a:r></a:p>
        </p:txBody>
      </p:sp>
    </p:spTree></p:cSld>
  </p:sld>`

  const slide2Xml = `<?xml version="1.0" encoding="UTF-8"?>
  <p:sld xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">
    <p:cSld><p:spTree>
      <p:sp><p:nvSpPr><p:nvPr><p:ph type="title"/></p:nvPr></p:nvSpPr>
        <p:txBody><a:p><a:r><a:t>下一步路线图</a:t></a:r></a:p></p:txBody>
      </p:sp>
      <p:sp><p:nvSpPr><p:nvPr/></p:nvSpPr>
        <p:txBody><a:p><a:r><a:t>四周灰度交付</a:t></a:r></a:p></p:txBody>
      </p:sp>
    </p:spTree></p:cSld>
  </p:sld>`

  const notes1Xml = `<?xml version="1.0" encoding="UTF-8"?>
  <p:notes xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">
    <p:cSld><p:spTree><p:sp><p:txBody>
      <a:p><a:r><a:t>开场 15 秒先抛真实线上延迟对比。</a:t></a:r></a:p>
      <a:p><a:r><a:t>1</a:t></a:r></a:p>
    </p:txBody></p:sp></p:spTree></p:cSld>
  </p:notes>`

  const rels1Xml = `<?xml version="1.0" encoding="UTF-8"?>
  <Relationships><Relationship Target="../notesSlides/notesSlide1.xml"/></Relationships>`

  const pptxBytes = buildTestZip([
    { name: 'ppt/slides/slide2.xml', content: slide2Xml, compress: false },
    { name: 'ppt/slides/slide1.xml', content: slide1Xml, compress: true },
    { name: 'ppt/slides/_rels/slide1.xml.rels', content: rels1Xml, compress: true },
    { name: 'ppt/notesSlides/notesSlide1.xml', content: notes1Xml, compress: true },
  ])

  const parsed = await parsePptxBytes(pptxBytes, 70)
  assert.equal(parsed.slides.length, 2)
  assert.equal(parsed.slides[0].title, 'Q3 架构演进 & 收益')
  assert.deepEqual(parsed.slides[0].bullets, ['P95 延迟降低 45%', '跨应用调用零阻塞'])
  assert.equal(parsed.slides[0].notes, '开场 15 秒先抛真实线上延迟对比。')
  assert.equal(parsed.slides[0].targetSec, 70)

  assert.equal(parsed.slides[1].title, '下一步路线图')
  assert.deepEqual(parsed.slides[1].bullets, ['四周灰度交付'])
  assert.ok(parsed.markdown.includes('## 第1页：Q3 架构演进 & 收益'))
})

test('parseDocxBytes extracts Word resume paragraphs cleanly', async () => {
  const docxXml = `<?xml version="1.0" encoding="UTF-8"?>
  <w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
    <w:body>
      <w:p><w:r><w:t>张三 · 高级系统架构师</w:t></w:r></w:p>
      <w:p><w:r><w:t>主导分布式任务调度重构，吞吐提升 3.2x。</w:t></w:r></w:p>
    </w:body>
  </w:document>`
  const docxBytes = buildTestZip([{ name: 'word/document.xml', content: docxXml, compress: true }])
  const text = await parseDocxBytes(docxBytes)
  assert.ok(text.includes('张三 · 高级系统架构师'))
  assert.ok(text.includes('吞吐提升 3.2x'))
})

test('editable strategies persist cleanly and inject custom personaPrompt & focusAreas into coach prompt', () => {
  const defaults = cloneDefaultStrategies()
  assert.equal(defaults.length, 3)

  const custom = {
    id: 'vc_blitz',
    name: 'VC 快问快答',
    baseLevel: 'pressure',
    personaPrompt: '扮演一线美元基金合伙人，紧盯单位经济模型、壁垒与获客成本。',
    focusAreas: ['商业壁垒', '单位经济模型', '留存曲线'],
    targetSeconds: 45,
    isBuiltin: false,
  }
  const withCustom = upsertStrategy(defaults, custom)
  const serialized = serializeStrategiesPayload(withCustom)
  const roundTripped = parseStrategiesPayload(JSON.parse(serialized))
  assert.equal(roundTripped.length, 4)

  const active = resolveActiveStrategy(roundTripped, 'vc_blitz', 'senior')
  assert.equal(active.name, 'VC 快问快答')
  assert.equal(active.targetSeconds, 45)

  const prompt = buildCoachSystemPrompt({
    mode: 'pitch',
    role: '',
    strictness: active.baseLevel,
    strategy: active,
    language: 'zh',
    stakeholder: '投资人',
    materialText: 'AI 生产力平台种子轮融资',
  })
  assert.ok(prompt.includes('VC 快问快答'))
  assert.ok(prompt.includes('单位经济模型'))
  assert.ok(prompt.includes('45 秒'))

  // Builtin strategies cannot be deleted, custom strategies can
  assert.equal(deleteStrategyById(roundTripped, 'senior').length, 4)
  assert.equal(deleteStrategyById(roundTripped, 'vc_blitz').length, 3)
})

test('project-based model seeds 3 built-in starter demos and supports create, serialize, and latest score lookup', () => {
  const demos = cloneStarterDemoProjects()
  assert.equal(demos.length, 3)
  assert.deepEqual(
    demos.map((d) => d.mode),
    ['presentation', 'interview', 'pitch'],
  )
  assert.ok(demos.every((d) => d.isStarterDemo === true))
  assert.equal(demos[0].slides.length, 5, 'starter PPT demo should have 5 realistic slides')
  assert.equal(demos[0].slideSyncDefault, true)
  assert.ok(describeProjectMaterial(demos[0]).includes('5 页'))
  assert.ok(describeProjectMaterial(demos[1]).includes('简历'))
  assert.ok(describeProjectMaterial(demos[2]).includes('汇报提纲'))

  // Create a new project from wizard draft & persist round-trip
  const customProj = createProjectFromDraft({
    title: '年度架构评审',
    mode: 'presentation',
    strictness: 'pressure',
    materialTitle: 'arch-review.pptx',
    materialSource: 'file',
    materialText: '## 第1页：现状\n- 问题A\n---\n## 第2页：方案\n- 收益B',
    slideSyncDefault: true,
  })
  assert.equal(customProj.slides.length, 2)
  assert.equal(customProj.slideSyncDefault, true)
  assert.equal(customProj.isStarterDemo, false)

  const list = upsertProjectList(demos, customProj)
  assert.equal(list.length, 4)
  const serialized = serializeProjectsPayload(list)
  const parsed = parseProjectsPayload(JSON.parse(serialized))
  assert.equal(parsed.seeded, true)
  assert.equal(parsed.projects.length, 4)

  // Session created from project links via projectId and resolves latest score cleanly
  const session = createSessionForProject(customProj)
  assert.equal(session.projectId, customProj.id)
  assert.equal(session.slides.length, 2)
  const scoredSession = {
    ...session,
    scorecard: normalizeScorecardJson({ overallScore: 89, grade: 'A' }, []),
  }
  const latest = getLatestSessionForProject(customProj, [scoredSession])
  assert.equal(latest?.scorecard?.overallScore, 89)
  assert.equal(getLatestSessionForProject(demos[1], [scoredSession]), null)
})

test('parseDocumentPreferringOcr prefers DSHApp.ocr.recognize with rich_layout_recognition and falls back cleanly', async () => {
  const calls = []
  const mockOcr = {
    async recognize(opts) {
      calls.push(opts)
      return {
        ok: true,
        purpose: opts.purpose || 'rich_layout_recognition',
        pageCount: 2,
        pages: [
          { index: 0, text: '# 第一页：产品战略\n- 核心指标提升 42%\n- 全场景落地\n开场 15 秒切入痛点' },
          { index: 1, text: '## 第二页：架构设计\n1. 原生 VAD 自动聆听\n2. 零弹窗语音体验' },
        ],
        fullText: 'fallback',
      }
    },
  }

  // 1. Presentation PDF via filePath uses OCR and converts pages -> SlideCard[]
  const pdfDeck = await parseDocumentPreferringOcr({
    fileName: 'keynote-deck.pdf',
    mode: 'presentation',
    defaultTargetSec: 50,
    filePath: '/Users/demo/Desktop/keynote-deck.pdf',
    ocrApi: mockOcr,
  })
  assert.ok(pdfDeck)
  assert.equal(pdfDeck.usedOcr, true)
  assert.equal(calls.length, 1)
  assert.equal(calls[0].filePath, '/Users/demo/Desktop/keynote-deck.pdf')
  assert.equal(calls[0].purpose, 'rich_layout_recognition')
  assert.equal(pdfDeck.slides?.length, 2)
  assert.equal(pdfDeck.slides?.[0].title, '产品战略')
  assert.deepEqual(pdfDeck.slides?.[0].bullets, ['核心指标提升 42%', '全场景落地'])
  assert.equal(pdfDeck.slides?.[0].targetSec, 50)

  // 2. Slide image via raw bytes encodes base64 and calls OCR
  const imgBytes = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10])
  const slideImg = await parseDocumentPreferringOcr({
    fileName: 'slide-03.png',
    mode: 'interview',
    data: imgBytes,
    ocrApi: mockOcr,
  })
  assert.ok(slideImg)
  assert.equal(slideImg.usedOcr, true)
  assert.equal(calls.length, 2)
  assert.equal(calls[1].mimeType, 'image/png')
  assert.ok(typeof calls[1].base64 === 'string' && calls[1].base64.length > 0)

  // 3. When OCR throws, gracefully falls back to local .docx parser
  const docxXml = `<?xml version="1.0" encoding="UTF-8"?>
  <w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
    <w:body><w:p><w:r><w:t>本地回退解析简历内容</w:t></w:r></w:p></w:body>
  </w:document>`
  const docxBytes = buildTestZip([{ name: 'word/document.xml', content: docxXml, compress: true }])
  const fallbackDoc = await parseDocumentPreferringOcr({
    fileName: 'resume.docx',
    mode: 'interview',
    filePath: '/tmp/resume.docx',
    loadFallbackBytes: async () => docxBytes,
    ocrApi: {
      async recognize() {
        throw new Error('OCR offline')
      },
    },
  })
  assert.ok(fallbackDoc)
  assert.equal(fallbackDoc.usedOcr, false)
  assert.ok(fallbackDoc.text.includes('本地回退解析简历内容'))

  // 4. ocrPagesToSlides skips empty pages cleanly
  const slidesOnly = ocrPagesToSlides([
    { index: 0, text: '   ' },
    { index: 1, text: '标题页\n- 要点一' },
  ])
  assert.equal(slidesOnly.slides.length, 1)
  assert.equal(slidesOnly.slides[0].title, '标题页')
})

test('normalizeCoachAppSettings parses app.json defaults, silenceMs select strings, and bargeIn thresholds', () => {
  const defaults = normalizeCoachAppSettings(undefined)
  assert.equal(defaults.autoVoice, true)
  assert.equal(defaults.headphoneBargeIn, false)
  assert.equal(defaults.silenceMs, 1500)
  assert.equal(defaults.bargeInSensitivity, 'medium')
  assert.equal(defaults.defaultScenario, 'interview')

  const custom = normalizeCoachAppSettings({
    autoVoice: false,
    headphoneBargeIn: true,
    silenceMs: '2200',
    bargeInSensitivity: 'high',
    defaultScenario: 'negotiation',
    autoScorecard: false,
  })
  assert.equal(custom.autoVoice, false)
  assert.equal(custom.headphoneBargeIn, true)
  assert.equal(custom.silenceMs, 2200)
  assert.equal(custom.bargeInSensitivity, 'high')
  assert.equal(custom.defaultScenario, 'pitch')
  assert.equal(custom.autoScorecard, false)

  assert.ok(speechThresholdFromSensitivity('high') < speechThresholdFromSensitivity('medium'))
  assert.ok(speechThresholdFromSensitivity('medium') < speechThresholdFromSensitivity('low'))
})

test('coach-engine, storage local cache & list-reports enforce strict context bounds and clean up temp sessions', async () => {
  // 1. buildCoachSystemPrompt bounds huge custom strategy & slide vision text
  const hugePrompt = buildCoachSystemPrompt({
    mode: 'presentation',
    role: '讲师',
    strictness: 'pressure',
    strategy: {
      id: 'huge',
      name: '超长策略'.repeat(30),
      baseLevel: 'pressure',
      personaPrompt: 'P'.repeat(5000),
      focusAreas: Array.from({ length: 20 }, (_, i) => `维度${i}`),
      targetSeconds: 60,
      isBuiltin: false,
    },
    language: 'zh',
    stakeholder: '听众',
    materialText: 'M'.repeat(10_000),
    projectGrillBrief: 'R'.repeat(10_000),
    activeSlide: {
      index: 0,
      title: 'T'.repeat(400),
      bullets: ['B'.repeat(2000)],
      notes: '',
      targetSec: 60,
      spentSec: 10,
      visionSummary: 'V'.repeat(2000),
    },
  })
  assert.ok(hugePrompt.length < 9500, `system prompt must stay strictly bounded, got ${hugePrompt.length}`)

  // 2. serializeSessionsForLocalCache caps count to 20 and trims huge materialText
  const manySessions = Array.from({ length: 25 }, (_, i) => ({
    id: `s_${i}`,
    title: `演练 ${i}`,
    mode: 'interview',
    role: '工程师',
    strictness: 'senior',
    language: 'zh',
    stakeholder: '面试官',
    materialTitle: '简历.pdf',
    materialText: 'X'.repeat(12_000),
    slides: [],
    talkingPoints: [],
    turns: [],
    durationSec: 60,
    createdAt: new Date(2026, 0, i + 1).toISOString(),
    updatedAt: new Date(2026, 0, i + 1).toISOString(),
    scorecard: null,
  }))
  const localParsed = JSON.parse(serializeSessionsForLocalCache(manySessions))
  assert.equal(localParsed.sessions.length, 20)
  assert.ok(localParsed.sessions[0].materialText.length <= 4002)

  // 3. analyzeProjectRepoWithAgent deletes hidden session in finally & caps huge output
  const prevWindow = globalThis.window
  const deleted = []
  try {
    globalThis.window = {
      DSHApp: {
        agent: {
          async createSession() {
            return { sessionId: 'temp-repo-sess' }
          },
          async askAndWait() {
            return { replyText: 'G'.repeat(9000) }
          },
          async deleteSession(sid) {
            deleted.push(sid)
          },
        },
      },
    }
    const brief = await analyzeProjectRepoWithAgent({ projectPath: '/tmp/repo', role: '架构师' })
    assert.deepEqual(deleted, ['temp-repo-sess'])
    assert.ok(brief.length <= 6010)
  } finally {
    if (prevWindow === undefined) delete globalThis.window
    else globalThis.window = prevWindow
  }

  // 4. handlers/list-reports.mjs caps includeTurns count & turn text length
  const tempDir = mkdtempSync(join(tmpdir(), 'rc-cap-test-'))
  try {
    mkdirSync(join(tempDir, 'data'), { recursive: true })
    writeFileSync(
      join(tempDir, 'data', 'sessions.json'),
      JSON.stringify({
        version: 1,
        sessions: [
          {
            id: 'r_big',
            title: '长对话演练',
            mode: 'interview',
            createdAt: '2026-12-27T10:00:00.000Z',
            updatedAt: '2026-12-27T10:06:00.000Z',
            turns: Array.from({ length: 30 }, (_, idx) => ({
              id: `t_${idx}`,
              role: idx % 2 === 0 ? 'coach' : 'user',
              text: '字'.repeat(2000),
            })),
            scorecard: { overallScore: 85, grade: 'A', summary: '评'.repeat(1000) },
          },
        ],
      }),
      'utf8',
    )
    const res = spawnSync(process.execPath, [HANDLER_PATH], {
      input: JSON.stringify({
        appId: 'rehearsal-coach',
        appDir: tempDir,
        action: 'listReports',
        input: { includeTurns: true },
      }),
      encoding: 'utf8',
    })
    assert.equal(res.status, 0, res.stderr)
    const out = JSON.parse(res.stdout)
    assert.equal(out.ok, true)
    assert.equal(out.result.reports[0].turns.length, 20)
    assert.equal(out.result.reports[0].turnsTruncated, true)
    assert.ok(out.result.reports[0].turns[0].text.length <= 600)
    assert.ok(out.result.reports[0].summary.length <= 400)
  } finally {
    rmSync(tempDir, { recursive: true, force: true })
  }
})

test('comparePerceptualGrids ignores tiny clock/cursor noise and detects real slide transitions', () => {
  const slideA = Array.from({ length: 144 }, (_, i) => (i % 16) * 14)
  // Simulate 2 cells flickering (clock/cursor) + small +/-3 jitter
  const slideASlightNoise = slideA.map((v, i) => (i === 15 || i === 31 ? (v + 80) % 255 : Math.min(255, v + 2)))
  const noChange = comparePerceptualGrids(slideA, slideASlightNoise, 0.14, 14)
  assert.equal(noChange.changed, false, `minor screen flicker should not trigger Vision LLM (diffRatio=${noChange.diffRatio})`)

  // Simulate switching to a different slide layout (majority of cells change luminance)
  const slideB = slideA.map((v, i) => (i < 90 ? (v + 120) % 255 : v))
  const realFlip = comparePerceptualGrids(slideA, slideB, 0.14, 14)
  assert.equal(realFlip.changed, true)
  assert.ok(realFlip.diffRatio > 0.5)
})

test('generateCoachReplyStream keeps system prompt cache-stable across slide flips & windows turns in chunks', async () => {
  // Chunked windowing preserves prefix across consecutive turns instead of shifting by 1 every turn
  const t24 = Array.from({ length: 24 }, (_, i) => i)
  assert.equal(sliceTurnsPreservingPrefixCache(t24).length, 24)
  const t25 = Array.from({ length: 25 }, (_, i) => i)
  const t28 = Array.from({ length: 28 }, (_, i) => i)
  assert.equal(sliceTurnsPreservingPrefixCache(t25)[0], 8)
  assert.equal(sliceTurnsPreservingPrefixCache(t28)[0], 8, 'prefix start must stay pinned at index 8 across turns 25..32')

  // Static system prompt when activeSlide changes
  const prevWindow = globalThis.window
  const capturedCalls = []
  try {
    globalThis.window = {
      DSHApp: {
        llm: {
          async complete(opts) {
            capturedCalls.push(opts)
            return { ok: true, text: '请补充你的核心指标。' }
          },
        },
      },
    }

    const baseCfg = {
      mode: 'presentation',
      role: '',
      strictness: 'senior',
      language: 'zh',
      stakeholder: '听众',
      materialText: '核心演讲大纲内容',
    }
    const baseTurns = [
      { id: 'u1', role: 'user', text: '我讲完第一页了', timestamp: '2026-12-27T08:00:00Z' },
    ]
    await generateCoachReplyStream({
      config: {
        ...baseCfg,
        activeSlide: { index: 0, title: '第一页：背景', bullets: ['痛点A'], notes: '', targetSec: 60, spentSec: 10 },
      },
      turns: baseTurns,
      onDelta() {},
    })
    await generateCoachReplyStream({
      config: {
        ...baseCfg,
        activeSlide: { index: 1, title: '第二页：架构', bullets: ['方案B'], notes: '', targetSec: 60, spentSec: 10 },
      },
      turns: baseTurns,
      onDelta() {},
    })
    assert.equal(capturedCalls.length, 2)
    assert.equal(capturedCalls[0].system, capturedCalls[1].system, 'system prompt MUST remain identical across slide flips for Prefix Cache hits')
    assert.ok(capturedCalls[0].messages[0].content.includes('第一页：背景'))
    assert.ok(capturedCalls[1].messages[0].content.includes('第二页：架构'))
    assert.equal(capturedCalls[0].reasoningEffort, 'low', 'live voice coach replies should default to low reasoningEffort for snappy TTFT')
    assert.ok(capturedCalls[0].maxTokens >= 1024, 'maxTokens must be generous enough not to starve reasoning models')
  } finally {
    if (prevWindow === undefined) delete globalThis.window
    else globalThis.window = prevWindow
  }
})

test('extractJsonObject and evaluateRehearsalScorecard parse wrapped JSON and flag fallbackUsed cleanly on error', async () => {
  assert.deepEqual(
    extractJsonObject('好的，以下是评分结果：\n```json\n{"overallScore": 88, "grade": "A"}\n```\n祝演练顺利！'),
    { overallScore: 88, grade: 'A' },
  )
  assert.deepEqual(extractJsonObject('前缀说明 {"overallScore": 91} 后缀'), { overallScore: 91 })
  assert.equal(extractJsonObject('完全不是 JSON'), null)

  const prevWindow = globalThis.window
  try {
    globalThis.window = {
      DSHApp: {
        llm: {
          async complete() {
            throw new Error('Upstream timeout')
          },
        },
      },
    }
    const sc = await evaluateRehearsalScorecard({
      id: 's_err',
      title: '测试评分失败标记',
      mode: 'interview',
      role: '后端',
      strictness: 'senior',
      language: 'zh',
      stakeholder: '面试官',
      materialTitle: '',
      materialText: '',
      slides: [],
      talkingPoints: [],
      turns: [{ id: 'u1', role: 'user', text: '我主导了缓存架构重构。', timestamp: new Date().toISOString() }],
      durationSec: 45,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    })
    assert.equal(sc.fallbackUsed, true, 'fallbackUsed must be true when AI evaluation fails')
  } finally {
    if (prevWindow === undefined) delete globalThis.window
    else globalThis.window = prevWindow
  }
})
