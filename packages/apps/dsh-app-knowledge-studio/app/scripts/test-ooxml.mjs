/**
 * Automated unit & archive integrity test for Knowledge Studio's pure-TS OOXML generator.
 * Verifies:
 *   - PKZIP local headers, Central Directory, EOCD, and per-entry CRC-32 checksums
 *   - Real system `unzip -t` validation on generated .docx and .pptx archives
 *   - Presence & XML validity of required OOXML parts for both Word (.docx) & PowerPoint (.pptx)
 *   - Markdown -> Word / PPT conversion helpers
 */
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const CANDIDATE_ROOTS = [ROOT, resolve(ROOT, '..'), resolve(ROOT, '..', '..', '..', '..'), resolve(ROOT, '..', '..'), resolve(ROOT, '..', '..', '..')]

function resolveEsbuild() {
  for (const base of CANDIDATE_ROOTS) {
    const pkgJson = join(base, 'package.json')
    if (!existsSync(pkgJson)) continue
    try {
      const req = createRequire(pkgJson)
      return req(req.resolve('esbuild'))
    } catch {
      // try next root
    }
  }
  throw new Error('Could not resolve esbuild for test-ooxml.mjs')
}

function parseZipEntries(buf) {
  const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength)
  // Locate EOCD signature 0x06054b50 from end
  let eocdOffset = -1
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i -= 1) {
    if (view.getUint32(i, true) === 0x06054b50) {
      eocdOffset = i
      break
    }
  }
  assert.ok(eocdOffset >= 0, 'EOCD record signature 0x06054b50 must exist')

  const totalEntries = view.getUint16(eocdOffset + 10, true)
  const cdSize = view.getUint32(eocdOffset + 12, true)
  const cdOffset = view.getUint32(eocdOffset + 16, true)
  assert.equal(cdOffset + cdSize, eocdOffset, 'Central directory must end right at EOCD')

  const decoder = new TextDecoder('utf-8')
  const entries = new Map()
  let pos = cdOffset
  for (let i = 0; i < totalEntries; i += 1) {
    assert.equal(view.getUint32(pos, true), 0x02014b50, `CD header #${i} signature`)
    const method = view.getUint16(pos + 10, true)
    const crc = view.getUint32(pos + 16, true)
    const compSize = view.getUint32(pos + 20, true)
    const uncompSize = view.getUint32(pos + 24, true)
    const nameLen = view.getUint16(pos + 28, true)
    const extraLen = view.getUint16(pos + 30, true)
    const commentLen = view.getUint16(pos + 32, true)
    const localOffset = view.getUint32(pos + 42, true)

    assert.equal(method, 0, 'Compression method must be STORE (0)')
    assert.equal(compSize, uncompSize, 'STORE entry sizes must match')

    const name = decoder.decode(buf.subarray(pos + 46, pos + 46 + nameLen))
    assert.equal(view.getUint32(localOffset, true), 0x04034b50, `Local header signature for ${name}`)
    const localNameLen = view.getUint16(localOffset + 26, true)
    const localExtraLen = view.getUint16(localOffset + 28, true)
    const dataStart = localOffset + 30 + localNameLen + localExtraLen
    const data = buf.subarray(dataStart, dataStart + compSize)

    entries.set(name, { crc, size: uncompSize, data, text: decoder.decode(data) })
    pos += 46 + nameLen + extraLen + commentLen
  }
  assert.equal(entries.size, totalEntries, 'Parsed entry count must match EOCD')
  return entries
}

const workDir = mkdtempSync(join(tmpdir(), 'ks-ooxml-test-'))
try {
  const esbuild = resolveEsbuild()
  const bundledPath = join(workDir, 'ooxml.mjs')
  await esbuild.build({
    entryPoints: [join(ROOT, 'src', 'ooxml.ts')],
    outfile: bundledPath,
    bundle: true,
    format: 'esm',
    platform: 'node',
    target: 'node20',
  })

  const ooxml = await import(pathToFileURL(bundledPath).href)

  // --- 1. Test Word (.docx) generation ---
  const wordSpec = {
    title: '2026 端侧 AI 知识库架构报告 <Draft & "Final">',
    subtitle: '面向 macOS 桌面 Agent 工作台的技术调研',
    author: 'Knowledge Studio Test',
    date: '2026-12-23',
    abstract: '本报告汇总了本地 Markdown 知识库、增量索引与 OOXML 文档导出方案的核心结论。',
    sections: [
      {
        heading: '一、核心架构与设计原则',
        level: 1,
        blocks: [
          { type: 'paragraph', text: '系统采用 **纯本地 Markdown** 与 *零依赖 OOXML* 方案，支持 `DSHApp.agent.askAndWait` 检索。' },
          { type: 'callout', title: '关键结论', text: '所有文件均落盘在 vault/ 目录，支持跨应用互操作 & 随时备份。' },
          { type: 'bullet_list', items: ['拖拽任意文件即可自动转写', '支持网页抓取与主题调研'] },
          { type: 'numbered_list', items: ['数据入库', 'Agent 检索引用', '一键导出 .docx / .pptx'] },
          {
            type: 'table',
            headers: ['维度', '本地 Markdown', '云端闭源笔记'],
            rows: [
              ['隐私控制', '100% 本地可控', '依赖第三方服务器'],
              ['Agent 集成', '直接读写 + PTC 检索', '需额外 API 同步'],
            ],
          },
          { type: 'quote', text: '克制的秩序与清晰的信息层级是生产级工具的核心。' },
        ],
      },
    ],
  }

  const docxBytes = ooxml.generateDocx(wordSpec)
  assert.ok(docxBytes instanceof Uint8Array && docxBytes.length > 1000, 'DOCX bytes should be non-empty')

  const docxEntries = parseZipEntries(docxBytes)
  const requiredDocxParts = [
    '[Content_Types].xml',
    '_rels/.rels',
    'docProps/core.xml',
    'docProps/app.xml',
    'word/document.xml',
    'word/styles.xml',
    'word/numbering.xml',
    'word/_rels/document.xml.rels',
  ]
  for (const part of requiredDocxParts) {
    assert.ok(docxEntries.has(part), `DOCX missing required part: ${part}`)
    const entry = docxEntries.get(part)
    assert.equal(ooxml.crc32(entry.data), entry.crc, `DOCX CRC32 mismatch on ${part}`)
    assert.ok(entry.text.startsWith('<?xml version="1.0"'), `DOCX part ${part} must start with XML declaration`)
  }

  const docXml = docxEntries.get('word/document.xml').text
  assert.ok(docXml.includes('&lt;Draft &amp; &quot;Final&quot;&gt;'), 'DOCX must escape XML special chars')
  assert.ok(docXml.includes('<w:tbl>'), 'DOCX must contain OOXML table')
  assert.ok(docXml.includes('<w:numId w:val="1"/>'), 'DOCX must contain bullet list numId')
  assert.ok(docXml.includes('<w:numId w:val="2"/>'), 'DOCX must contain numbered list numId')

  const docxFile = join(workDir, 'test-report.docx')
  writeFileSync(docxFile, docxBytes)
  const unzipDocx = spawnSync('unzip', ['-t', docxFile], { encoding: 'utf8' })
  assert.equal(unzipDocx.status, 0, `unzip -t failed on DOCX: ${unzipDocx.stderr || unzipDocx.stdout}`)

  // --- 2. Test PowerPoint (.pptx) generation ---
  const pptSpec = {
    title: 'Knowledge Studio 产品汇报 <Q4 & 2026>',
    subtitle: '端侧知识沉淀与智能写作工作台',
    author: 'Knowledge Studio Test',
    date: '2026-12-23',
    theme: 'porcelain',
    slides: [
      {
        layout: 'title',
        kicker: 'EXECUTIVE BRIEFING',
        title: 'Knowledge Studio 产品汇报',
        subtitle: '拖入即转写 · Agent 检索 · 一键 Word / PPT',
        notes: '第 1 页开场备注：介绍产品定位与核心价值。',
      },
      {
        layout: 'metrics',
        kicker: 'KEY METRICS',
        title: '核心性能指标',
        metrics: [
          { value: '100%', label: '本地数据自主可控', delta: 'Markdown + JSON' },
          { value: '0 依赖', label: '纯 TS OOXML 引擎', delta: 'DOCX + PPTX' },
          { value: '16:9', label: '宽屏专业排版', delta: '5 种内置版式' },
        ],
        summary: '端到端覆盖资料采集、知识问答与正式文档交付。',
        notes: '第 2 页数据解读。',
      },
      {
        layout: 'two-column',
        kicker: 'COMPARISON',
        title: '方案对比分析',
        leftTitle: '传统文档流程',
        leftBullets: ['多工具来回复制粘贴', '引用来源难以回溯'],
        rightTitle: 'Knowledge Studio',
        rightBullets: ['拖入自动结构化沉淀', 'Agent 检索直出 Word / PPT'],
        notes: '第 3 页对比讲解。',
      },
      {
        layout: 'content',
        kicker: 'WORKFLOW',
        title: '三栏工作台闭环',
        bullets: ['左侧投递区支持文件、URL 与主题', '中间支持笔记编辑与 Word/PPT 实时预览', '右侧 Agent 支持语音提问与引用跳转'],
        callout: '所有回答均可一键转为正式 .docx 或 .pptx 交付物。',
      },
      {
        layout: 'summary',
        kicker: 'NEXT STEPS',
        title: '总结与下一步行动',
        takeaways: ['统一本地知识资产', '显著缩短汇报与报告制作时间'],
        nextSteps: ['拖入你的第一份 PDF 或网页', '尝试一键生成 8 页汇报 PPT'],
        notes: '第 5 页收尾。',
      },
    ],
  }

  const pptxBytes = ooxml.generatePptx(pptSpec)
  assert.ok(pptxBytes instanceof Uint8Array && pptxBytes.length > 2000, 'PPTX bytes should be non-empty')

  const pptxEntries = parseZipEntries(pptxBytes)
  const requiredPptxParts = [
    '[Content_Types].xml',
    '_rels/.rels',
    'docProps/core.xml',
    'docProps/app.xml',
    'ppt/presentation.xml',
    'ppt/_rels/presentation.xml.rels',
    'ppt/theme/theme1.xml',
    'ppt/slideMasters/slideMaster1.xml',
    'ppt/slideLayouts/slideLayout1.xml',
    'ppt/notesMasters/notesMaster1.xml',
    'ppt/slides/slide1.xml',
    'ppt/slides/slide2.xml',
    'ppt/slides/slide3.xml',
    'ppt/slides/slide4.xml',
    'ppt/slides/slide5.xml',
    'ppt/notesSlides/notesSlide1.xml',
    'ppt/notesSlides/notesSlide5.xml',
  ]
  for (const part of requiredPptxParts) {
    assert.ok(pptxEntries.has(part), `PPTX missing required part: ${part}`)
    const entry = pptxEntries.get(part)
    assert.equal(ooxml.crc32(entry.data), entry.crc, `PPTX CRC32 mismatch on ${part}`)
    assert.ok(entry.text.startsWith('<?xml version="1.0"'), `PPTX part ${part} must start with XML declaration`)
  }

  const presXml = pptxEntries.get('ppt/presentation.xml').text
  assert.ok(presXml.includes('cx="12192000" cy="6858000"'), 'PPTX must be 16:9 widescreen')
  const slide1Xml = pptxEntries.get('ppt/slides/slide1.xml').text
  assert.ok(slide1Xml.includes('Knowledge Studio 产品汇报'), 'Slide 1 must contain title text')
  const notes1Xml = pptxEntries.get('ppt/notesSlides/notesSlide1.xml').text
  assert.ok(notes1Xml.includes('第 1 页开场备注'), 'Notes slide 1 must contain speaker notes')

  const pptxFile = join(workDir, 'test-deck.pptx')
  writeFileSync(pptxFile, pptxBytes)
  const unzipPptx = spawnSync('unzip', ['-t', pptxFile], { encoding: 'utf8' })
  assert.equal(unzipPptx.status, 0, `unzip -t failed on PPTX: ${unzipPptx.stderr || unzipPptx.stdout}`)

  // --- 3. Test Markdown converters ---
  const mdSample = `# 测试主题\n\n## 背景\n- 要点一\n- 要点二\n\n| 列A | 列B |\n| --- | --- |\n| 1 | 2 |\n`
  const convertedWord = ooxml.markdownToWordSpec('Fallback', mdSample)
  assert.equal(convertedWord.title, '测试主题')
  assert.ok(convertedWord.sections.length >= 1)
  const convertedDocx = ooxml.generateDocx(convertedWord)
  assert.ok(convertedDocx.length > 500)

  const convertedPpt = ooxml.markdownToPptSpec('Fallback', mdSample)
  assert.equal(convertedPpt.title, '测试主题')
  assert.ok(convertedPpt.slides.length >= 2)
  const convertedPptx = ooxml.generatePptx(convertedPpt)
  assert.ok(convertedPptx.length > 1000)

  console.log(
    `[test-ooxml] PASS: DOCX (${docxBytes.length} bytes, ${docxEntries.size} parts, unzip -t OK) & PPTX (${pptxBytes.length} bytes, ${pptxEntries.size} parts, 5 slides, unzip -t OK) verified.`,
  )
} finally {
  rmSync(workDir, { recursive: true, force: true })
}
