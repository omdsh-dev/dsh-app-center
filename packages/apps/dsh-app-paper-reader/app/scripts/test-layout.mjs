/**
 * Automated verification suite for Paper Reader v2.1.0 (builtin DSH App):
 *   1. arXiv ID / URL parsing & Atom XML metadata extraction
 *   2. Multi-column academic PDF layout analysis + true full-column-width (`columnBounds`)
 *      + Table Region Detection (`kind: 'table'`) + Formula condition-prose detection
 *   3. Dual-pane semantic box-select matching (`matchSemanticRegions` — structured EN+ZH,
 *      zero dumb PNG screenshots unless pure graphical figure is enclosed)
 *   4. Collision-free vertical overlap solver (`resolveVerticalOverlaps`)
 *   5. KaTeX translated block rendering & condition words + zero raw red KaTeX errors + XSS safety
 *   6. 100% STRICT Zero-Session Pure-API assertions (zero `DSHApp.agent` calls in translation & metadata)
 *   7. Global Uniform Fit-Width zoom calculator (`computeUniformScale` with NO 860px cap)
 *   8. Bookshelf auto-tag aggregation & filtering
 *   9. Offline PDF.js + KaTeX vendor assets, `app.json` v2 (`version: "2.1.0"`), `@changfenhuang/dsh-genui` + `ResizablePanel` bundle
 */
import assert from 'node:assert/strict'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import test from 'node:test'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')

const { isPureArxivImportInput, parseArxivIdentifier, parseArxivAtomXml } = await import(join(ROOT, 'src', 'arxiv.ts'))
const {
  buildPaperComposerTriggers,
  PAPER_DRAG_MIME,
  PAPER_SLASH_COMMANDS,
} = await import(join(ROOT, 'src', 'composer-triggers.ts'))
const {
  buildGlobalBookshelfPrompt,
  buildPaperQaPrompt,
  expandPaperSlashCommand,
  extractMentionedPages,
  findMatchingPaper,
  selectSessionPreset,
} = await import(join(ROOT, 'src', 'qa-prompt.ts'))
const {
  buildFallbackBookshelfRecommendations,
  buildFallbackInPaperRecommendations,
  parseBookshelfRecommendationsResponse,
  parseInPaperRecommendationsResponse,
} = await import(join(ROOT, 'src', 'recommendations.ts'))
const {
  CURRENT_LAYOUT_VERSION,
  analyzePageLayout,
  applyVlmLayoutRefinement,
  estimateMathRatio,
  hasEnglishConditionProse,
  matchSemanticRegions,
  resolveOverlayPositions,
  resolveVerticalOverlaps,
  shouldUseVlmLayoutAssist,
} = await import(join(ROOT, 'src', 'layout-engine.ts'))
const {
  clusterGraphicPrimitives,
  extractPageGraphics,
  extractPageGraphicsFromOperatorList,
  extractRawTextItemsFromPdf,
} = await import(join(ROOT, 'src', 'pdf-graphics.ts'))
const {
  MAX_TRANSLATION_BATCH_BLOCKS,
  MAX_TRANSLATION_BLOCK_CHARS,
  TRANSLATION_JSON_SCHEMA,
  chunkTranslationBlocks,
  collectBookshelfTags,
  computeUniformScale,
  filterBookshelfPapers,
  generatePaperMetadataPureLlm,
  getVlmCapabilityState,
  parseTranslationResponse,
  refinePageLayoutWithVlm,
  refinePageLayoutWithVlmDetailed,
  renderTranslatedBlockHtml,
  resetVlmCapabilityCache,
  sanitizeFormulaConditionNote,
  translatePageBlocksPureLlm,
} = await import(join(ROOT, 'src', 'pure-llm.ts'))
const {
  clearFinishedImportTasks,
  computeImportStepProgress,
  dismissImportTask,
  formatImportStageLabel,
  getActiveImportCount,
  patchImportTask,
  patchImportTaskByPaperId,
  upsertImportTask,
} = await import(join(ROOT, 'src', 'import-progress.ts'))
const {
  getCustomLibraryDir,
  loadLibraryIndex,
  loadOcrCache,
  loadQaHistory,
  loadTranslationStore,
  resolvePaperPdfFilePath,
  saveOcrCache,
  saveTranslationStore,
  setCustomLibraryDir,
} = await import(join(ROOT, 'src', 'library.ts'))
const {
  assessPdfTextQuality,
  buildLayoutFromOcrText,
  getOcrCapabilityState,
  isDocumentLikelyScanned,
  normalizeOcrPages,
  recognizeDocumentWithOcr,
  recognizePageWithOcr,
  resetOcrCapabilityCache,
} = await import(join(ROOT, 'src', 'ocr.ts'))
const {
  DEFAULT_PAPER_READER_SETTINGS,
  loadPaperReaderSettings,
  normalizePaperReaderSettings,
  subscribePaperReaderSettings,
} = await import(join(ROOT, 'src', 'settings.ts'))
const {
  buildDefaultDelegationPrompt,
  buildDefaultDelegationTitle,
  extractDelegatedSessionsFromMessages,
  formatCompactPath,
  isDelegationDisabledError,
  mergeDelegatedSessions,
} = await import(join(ROOT, 'src', 'delegation.ts'))

test('arXiv identifier parser handles bare IDs, versions, legacy IDs, and URLs', () => {
  const a = parseArxivIdentifier('2312.00752')
  assert.ok(a)
  assert.equal(a.id, '2312.00752')
  assert.equal(a.fullId, '2312.00752')
  assert.equal(a.pdfUrl, 'https://arxiv.org/pdf/2312.00752.pdf')

  const b = parseArxivIdentifier('arXiv:2312.00752v2')
  assert.ok(b)
  assert.equal(b.version, 'v2')
  assert.equal(b.fullId, '2312.00752v2')

  const c = parseArxivIdentifier('https://arxiv.org/abs/1706.03762v7')
  assert.ok(c)
  assert.equal(c.id, '1706.03762')

  const d = parseArxivIdentifier('https://arxiv.org/pdf/2501.12948.pdf?download=1')
  assert.ok(d)
  assert.equal(d.id, '2501.12948')

  const legacy = parseArxivIdentifier('hep-th/9901001v2')
  assert.ok(legacy)
  assert.equal(legacy.id, 'hep-th/9901001')

  assert.equal(parseArxivIdentifier('not-an-arxiv-id'), null)
  assert.equal(parseArxivIdentifier(''), null)
})

test('arXiv Atom XML parser extracts title, authors, abstract, categories, and PDF URL', () => {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
  <feed xmlns="http://www.w3.org/2005/Atom">
    <entry>
      <id>http://arxiv.org/abs/1706.03762v7</id>
      <updated>2023-08-02T00:41:18Z</updated>
      <published>2017-06-12T17:57:34Z</published>
      <title>Attention Is All
        You Need</title>
      <summary>  The dominant sequence transduction models are based on complex recurrent or
        convolutional neural networks &amp; attention mechanisms. </summary>
      <author><name>Ashish Vaswani</name></author>
      <author><name>Noam Shazeer</name></author>
      <link title="pdf" href="http://arxiv.org/pdf/1706.03762v7" rel="related" type="application/pdf"/>
      <category term="cs.CL" scheme="http://arxiv.org/schemas/atom"/>
      <category term="cs.LG" scheme="http://arxiv.org/schemas/atom"/>
    </entry>
  </feed>`

  const meta = parseArxivAtomXml(xml, '1706.03762')
  assert.ok(meta)
  assert.equal(meta.arxivId, '1706.03762')
  assert.equal(meta.fullId, '1706.03762v7')
  assert.equal(meta.title, 'Attention Is All You Need')
  assert.deepEqual(meta.authors, ['Ashish Vaswani', 'Noam Shazeer'])
  assert.ok(meta.abstract.includes('networks & attention mechanisms.'))
  assert.deepEqual(meta.categories, ['cs.CL', 'cs.LG'])
  assert.equal(meta.pdfUrl, 'https://arxiv.org/pdf/1706.03762v7.pdf')
})

test('layout engine computes true columnBounds, consolidates tables, and flags formula condition prose', () => {
  const W = 612
  const H = 792
  const items = [
    { str: 'Published as a conference paper at NeurIPS 2025', x: 170, y: 22, width: 260, height: 9, fontSize: 8.5, fontName: 'NimbusRom' },
    { str: 'Scalable Attention', x: 140, y: 74, width: 170, height: 17, fontSize: 17, fontName: 'Times-Bold' },
    { str: 'for Long Contexts', x: 316, y: 74, width: 160, height: 17, fontSize: 17, fontName: 'Times-Bold' },

    // Left column (x = 54..280)
    { str: '1 Introduction', x: 54, y: 148, width: 92, height: 12, fontSize: 12, fontName: 'Times-Bold' },
    { str: 'Modern sequence models face quadratic', x: 54, y: 172, width: 226, height: 10, fontSize: 10, fontName: 'Times-Roman' },
    { str: 'complexity when processing long docu-', x: 54, y: 185, width: 226, height: 10, fontSize: 10, fontName: 'Times-Roman' },
    { str: 'ments across diverse research domains.', x: 54, y: 198, width: 222, height: 10, fontSize: 10, fontName: 'Times-Roman' },
    { str: 'We introduce a structured state space', x: 54, y: 224, width: 226, height: 10, fontSize: 10, fontName: 'Times-Roman' },
    { str: 'mechanism that preserves high recall.', x: 54, y: 237, width: 220, height: 10, fontSize: 10, fontName: 'Times-Roman' },
    { str: 'Additional left column body text line 1', x: 54, y: 264, width: 225, height: 10, fontSize: 10, fontName: 'Times-Roman' },
    { str: 'Additional left column body text line 2', x: 54, y: 277, width: 225, height: 10, fontSize: 10, fontName: 'Times-Roman' },
    // Display equation WITH condition prose (`where d_k > 0`)
    { str: '∑_i α_i = Softmax(Q K^T / √d_k) V, where d_k > 0 (1)', x: 64, y: 312, width: 210, height: 11, fontSize: 10.5, fontName: 'CMMI10' },
    // Pure display equation WITHOUT English condition prose
    { str: 'h_t = A h_{t-1} + B x_t (2)', x: 76, y: 356, width: 160, height: 11, fontSize: 10.5, fontName: 'CMMI10' },

    // Right column (x = 322..548)
    { str: '2 Methodology', x: 322, y: 148, width: 96, height: 12, fontSize: 12, fontName: 'Times-Bold' },
    { str: 'Our architecture combines local window', x: 322, y: 172, width: 226, height: 10, fontSize: 10, fontName: 'Times-Roman' },
    { str: 'attention with global compressed memory.', x: 322, y: 185, width: 226, height: 10, fontSize: 10, fontName: 'Times-Roman' },
    { str: 'Figure 1: Overview of the dual-path', x: 322, y: 324, width: 220, height: 9.5, fontSize: 9.5, fontName: 'Times-Roman' },
    { str: 'routing encoder and memory cache.', x: 322, y: 336, width: 205, height: 9.5, fontSize: 9.5, fontName: 'Times-Roman' },
    { str: 'Right column concluding paragraph line 1', x: 322, y: 365, width: 226, height: 10, fontSize: 10, fontName: 'Times-Roman' },
    { str: 'Right column concluding paragraph line 2', x: 322, y: 378, width: 226, height: 10, fontSize: 10, fontName: 'Times-Roman' },
    { str: 'Right column concluding paragraph line 3', x: 322, y: 391, width: 210, height: 10, fontSize: 10, fontName: 'Times-Roman' },

    // Full-width Table 1 near bottom
    { str: 'Table 1: Maximum path lengths and per-layer complexity for different layer types.', x: 72, y: 500, width: 420, height: 9.5, fontSize: 9.5, fontName: 'Times-Roman' },
    { str: 'Layer Type', x: 72, y: 522, width: 65, height: 9, fontSize: 9, fontName: 'Times-Bold' },
    { str: 'Complexity per Layer', x: 210, y: 522, width: 105, height: 9, fontSize: 9, fontName: 'Times-Bold' },
    { str: 'Sequential Ops', x: 360, y: 522, width: 75, height: 9, fontSize: 9, fontName: 'Times-Bold' },
    { str: 'Max Path', x: 480, y: 522, width: 55, height: 9, fontSize: 9, fontName: 'Times-Bold' },

    { str: 'Self-Attention', x: 72, y: 538, width: 70, height: 9, fontSize: 9, fontName: 'Times-Roman' },
    { str: 'O(n^2 · d)', x: 210, y: 538, width: 55, height: 9, fontSize: 9, fontName: 'Times-Roman' },
    { str: 'O(1)', x: 360, y: 538, width: 24, height: 9, fontSize: 9, fontName: 'Times-Roman' },
    { str: 'O(1)', x: 480, y: 538, width: 24, height: 9, fontSize: 9, fontName: 'Times-Roman' },

    { str: 'Recurrent', x: 72, y: 554, width: 52, height: 9, fontSize: 9, fontName: 'Times-Roman' },
    { str: 'O(n · d^2)', x: 210, y: 554, width: 55, height: 9, fontSize: 9, fontName: 'Times-Roman' },
    { str: 'O(n)', x: 360, y: 554, width: 24, height: 9, fontSize: 9, fontName: 'Times-Roman' },
    { str: 'O(n)', x: 480, y: 554, width: 24, height: 9, fontSize: 9, fontName: 'Times-Roman' },

    { str: 'Convolutional', x: 72, y: 570, width: 68, height: 9, fontSize: 9, fontName: 'Times-Roman' },
    { str: 'O(k · n · d^2)', x: 210, y: 570, width: 70, height: 9, fontSize: 9, fontName: 'Times-Roman' },
    { str: 'O(1)', x: 360, y: 570, width: 24, height: 9, fontSize: 9, fontName: 'Times-Roman' },
    { str: 'O(log_k(n))', x: 480, y: 570, width: 55, height: 9, fontSize: 9, fontName: 'Times-Roman' },

    { str: '1', x: 303, y: 762, width: 6, height: 9, fontSize: 9, fontName: 'Times-Roman' },
  ]

  const layout = analyzePageLayout(items, W, H, 1)
  assert.equal(layout.columnCount, 2, 'should detect 2-column academic paper layout')
  assert.ok(layout.columnBounds.col0.width >= 200)

  // Table detection: consolidated into 1 `kind: 'table'` block + linked `NonTextRegion` (`kind: 'table'`)
  const tableBlocks = layout.blocks.filter((b) => b.kind === 'table')
  assert.equal(tableBlocks.length, 1, 'should consolidate Table 1 rows into a single table block')
  assert.equal(tableBlocks[0].translatable, false, 'table block must NOT be shattered by prose translation')
  assert.ok(tableBlocks[0].text.includes('Self-Attention') && tableBlocks[0].text.includes('Recurrent'))
  assert.ok(
    layout.nonTextRegions.some((r) => r.kind === 'table' && r.blockId === tableBlocks[0].id),
    'table block must emit a linked high-DPI crop region',
  )

  // Table caption remains separately translatable!
  const tableCaption = layout.blocks.find((b) => b.kind === 'caption' && b.text.startsWith('Table 1:'))
  assert.ok(tableCaption && tableCaption.translatable === true, 'Table 1 caption must stay translatable')

  // Formula condition-word detection
  const condFormula = layout.blocks.find((b) => b.kind === 'formula' && b.text.includes('where d_k > 0'))
  assert.ok(condFormula, 'should classify equation (1) as formula')
  assert.equal(condFormula.hasConditionProse, true)
  assert.equal(condFormula.translatable, true, 'formula with English condition prose should translate condition note')

  const pureFormula = layout.blocks.find((b) => b.kind === 'formula' && b.text.includes('h_t = A'))
  assert.ok(pureFormula, 'should classify equation (2) as formula')
  assert.equal(pureFormula.translatable, false, 'pure math equation without condition prose uses crisp PDF crop only')

  assert.equal(hasEnglishConditionProse('subject to x >= 0'), true)
  assert.equal(hasEnglishConditionProse('a^2 + b^2 = c^2'), false)
  assert.ok(estimateMathRatio('L(θ) = -∑_t log p_θ(y_t | y_{<t})', 1, 1) >= 0.45)

  // Dual-pane semantic box matching: dragging over prose + formula produces structured EN+ZH with NO dumb screenshot!
  const matchTextAndFormula = matchSemanticRegions(
    layout,
    { x: 50, y: 170, width: 235, height: 155 },
    { [condFormula.id]: '其中 $d_k > 0$' },
  )
  assert.ok(matchTextAndFormula.matchedBlocks.length >= 2)
  assert.ok(matchTextAndFormula.summaryLabel.includes('段落'))
  assert.ok(matchTextAndFormula.summaryLabel.includes('公式'))
  assert.equal(matchTextAndFormula.needsFigureCrop, false, 'prose + formula match must NOT take a dumb PNG screenshot')
  assert.ok(matchTextAndFormula.structuredText.includes('其中 $d_k > 0$'))

  // Dragging over pure figure gap triggers figure crop cleanly
  const matchFigure = matchSemanticRegions(layout, { x: 325, y: 220, width: 210, height: 90 }, {})
  assert.equal(matchFigure.needsFigureCrop, true, 'pure figure gap should request visual crop')
})

test('vertical overlap solver guarantees zero collisions across 2-column and full-width bands', () => {
  const items = [
    // Band 1: left column two blocks where block 1 grew taller and overlaps block 2!
    { id: 'L1', column: 0, x: 50, y: 100, width: 220, height: 95 },
    { id: 'L2', column: 0, x: 50, y: 160, width: 220, height: 60 },
    // Right column stays aligned independently
    { id: 'R1', column: 1, x: 320, y: 100, width: 220, height: 70 },
    // Full-width Table below Band 1 originally at y=240 (would collide with reflowed L2 at 261!)
    { id: 'T1', column: -1, x: 50, y: 240, width: 490, height: 120 },
    // Subsequent left-column block below Table
    { id: 'L3', column: 0, x: 50, y: 350, width: 220, height: 50 },
  ]

  const { positions, contentBottom } = resolveVerticalOverlaps(items, 8)
  const yL1 = positions.get('L1')
  const yL2 = positions.get('L2')
  const yR1 = positions.get('R1')
  const yT1 = positions.get('T1')
  const yL3 = positions.get('L3')

  assert.equal(yL1, 100)
  assert.equal(yL2, 203, 'L2 must shift cleanly below L1 (100 + 95 + 8)')
  assert.equal(yR1, 100, 'R1 stays at original y=100 independently')
  assert.equal(yT1, 271, 'Full-width table T1 must shift cleanly below reflowed L2 (203 + 60 + 8)')
  assert.equal(yL3, 399, 'L3 must shift cleanly below Table T1 (271 + 120 + 8)')
  assert.equal(contentBottom, 449)
})

test('KaTeX translated block renderer handles valid math, condition words, clean error fallback, and XSS', () => {
  const sample = '$$f(x) = \\max(0, x)$$，其中 $x \\in \\mathbb{R}^d$ 且约束条件为 $\\|x\\|_2 \\le 1$ <script>evil()</script>'
  const calls = []
  const fakeKatex = (tex, displayMode) => {
    calls.push({ tex, displayMode })
    return { html: `<span class="katex-mock" data-display="${displayMode}">${tex}</span>`, ok: true }
  }

  const res = renderTranslatedBlockHtml(sample, fakeKatex)
  assert.equal(res.hasMath, true)
  assert.equal(res.katexFailed, false)
  assert.equal(calls.length, 3)
  assert.ok(res.html.includes('其中'))
  assert.ok(res.html.includes('约束条件为'))
  assert.ok(!res.html.includes('<script>'))

  // Failing KaTeX must NEVER emit red `katex-error` HTML
  const fallback = renderTranslatedBlockHtml('若 $\\invalidcmd{$ 成立')
  assert.equal(fallback.hasMath, true)
  assert.equal(fallback.katexFailed, true)
  assert.ok(!fallback.html.includes('katex-error'))
  assert.ok(fallback.html.includes('pr-math-clean'))
})

test('100% STRICT Pure-API pipeline has ZERO DSHApp.agent session calls in translation & metadata', async () => {
  const pdfLayoutSrc = readFileSync(join(ROOT, 'src/pdf-layout.ts'), 'utf8')
  const pureLlmSrc = readFileSync(join(ROOT, 'src/pure-llm.ts'), 'utf8')

  for (const [name, rawSrc] of [
    ['src/pdf-layout.ts', pdfLayoutSrc],
    ['src/pure-llm.ts', pureLlmSrc],
  ]) {
    const codeOnly = rawSrc.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '')
    assert.ok(!codeOnly.includes('ensureTranslateSession'), `${name} must NOT contain ensureTranslateSession`)
    assert.ok(!codeOnly.includes('createSession'), `${name} must NOT call agent.createSession`)
    assert.ok(!codeOnly.includes('askAndWait'), `${name} must NOT call agent.askAndWait`)
    assert.ok(!codeOnly.includes('DSHApp.agent'), `${name} must NOT touch DSHApp.agent`)
  }

  await assert.rejects(() => translatePageBlocksPureLlm('Test Paper', 1, []), /Direct LLM API/)
  await assert.rejects(
    () =>
      generatePaperMetadataPureLlm(
        { title: 'Test', authors: [], abstract: '', arxivId: '1706.03762', categories: [] },
        '',
      ),
    /Direct LLM API/,
  )

  const parsed = parseTranslationResponse('```json\n{"translations":{"p1-b1":"其中 $x > 0$"}}\n```')
  assert.equal(parsed['p1-b1'], '其中 $x > 0$')
})

test('Global Uniform Fit-Width zoom uses full stage width without 860px single-pane cap', () => {
  const wideOriginal = computeUniformScale(1400, 612, 'original', 'fit-width', 1.0)
  assert.ok(wideOriginal > 2.0, `expected wide fit-width > 2.0, got ${wideOriginal}`)
  const sideBySide = computeUniformScale(1280, 612, 'side-by-side', 'fit-width', 1.0)
  assert.ok(sideBySide >= 0.95 && sideBySide <= 1.05)
  assert.equal(computeUniformScale(1280, 612, 'original', 'manual', 1.35), 1.35)
})

test('Bookshelf tag aggregation and search/tag filtering work accurately', () => {
  const samplePapers = [
    {
      id: 'p1',
      title: 'Attention Is All You Need',
      zhTitle: '注意力就是你所需要的一切',
      authors: ['Ashish Vaswani'],
      abstract: '',
      summary: '提出完全基于自注意力机制的 Transformer 架构。',
      highlights: ['并行训练', '多头自注意力'],
      tags: ['Transformer', 'NLP'],
      arxivId: '1706.03762',
      source: 'arxiv',
      pdfRelPath: 'library/p1/paper.pdf',
      pageCount: 15,
      addedAt: '',
      lastOpenedAt: '',
      lastPage: 1,
    },
    {
      id: 'p2',
      title: 'DeepSeek-R1',
      zhTitle: 'DeepSeek-R1 强化学习推理模型',
      authors: ['DeepSeek-AI'],
      abstract: '',
      summary: '通过纯强化学习激发大语言模型长链推理能力。',
      highlights: ['GRPO 强化学习'],
      tags: ['Reasoning', 'RL', 'Transformer'],
      arxivId: '2501.12948',
      source: 'arxiv',
      pdfRelPath: 'library/p2/paper.pdf',
      pageCount: 22,
      addedAt: '',
      lastOpenedAt: '',
      lastPage: 1,
    },
  ]

  const tags = collectBookshelfTags(samplePapers)
  assert.equal(tags[0].tag, 'Transformer')
  assert.equal(tags[0].count, 2)
  assert.equal(filterBookshelfPapers(samplePapers, 'RL', '').length, 1)
  assert.equal(filterBookshelfPapers(samplePapers, null, '强化学习').length, 1)
})

test('offline vendor assets, app.json v2 (2.3.0), GenUI embed, ResizablePanel, and zero dsh-visual-chat imports', () => {
  const requiredAssets = [
    'app.json',
    'icon.svg',
    'tsconfig.json',
    'ui/index.html',
    'ui/styles.css',
    'ui/dist/main.js',
    'ui/dist/main.css',
    'ui/vendor/pdf.min.mjs',
    'ui/vendor/pdf.worker.min.mjs',
    'ui/vendor/katex.min.js',
    'ui/vendor/katex.min.css',
    'ui/vendor/fonts/KaTeX_Main-Regular.woff2',
    'ui/vendor/fonts/KaTeX_Math-Italic.woff2',
  ]
  for (const rel of requiredAssets) {
    const abs = join(ROOT, rel)
    assert.ok(existsSync(abs), `missing required asset: ${rel}`)
    assert.ok(statSync(abs).size > 100, `asset unexpectedly empty: ${rel}`)
  }

  const manifest = JSON.parse(readFileSync(join(ROOT, 'app.json'), 'utf8'))
  assert.equal(manifest.schemaVersion, 2)
  assert.equal(manifest.id, 'paper-reader')
  assert.match(manifest.version, /^2\.\d+\.\d+$/)
  assert.equal(manifest.displayMode, 'sidebar')
  assert.equal(manifest.hasMainView, true)

  const qaSrc = readFileSync(join(ROOT, 'src/VisualQaSidebar.tsx'), 'utf8')
  const mainSrc = readFileSync(join(ROOT, 'src/main.tsx'), 'utf8')
  const buildSrc = readFileSync(join(ROOT, 'scripts/build.mjs'), 'utf8')
  assert.ok(!qaSrc.includes('dsh-visual-chat'), 'VisualQaSidebar must NOT import dsh-visual-chat')
  assert.ok(!buildSrc.includes('dsh-visual-chat'), 'build.mjs must NOT reference dsh-visual-chat')
  assert.ok(qaSrc.includes('@changfenhuang/dsh-genui/embed'), 'VisualQaSidebar must use @changfenhuang/dsh-genui/embed')
  assert.ok(mainSrc.includes('ResizablePanel'), 'main.tsx must wrap right Q&A in ResizablePanel')

  const indexHtml = readFileSync(join(ROOT, 'ui/index.html'), 'utf8')
  assert.ok(!/https?:\/\/(?:cdn|unpkg|jsdelivr|cdnjs)/i.test(indexHtml), 'ui/index.html must have zero CDN dependencies')
})

test('pdf-graphics extracts CTM-transformed images, vector figures, logos, booktabs table frames, and fraction hrules', () => {
  const OPS = {
    save: 10,
    restore: 11,
    transform: 12,
    moveTo: 13,
    lineTo: 14,
    curveTo: 15,
    closePath: 18,
    rectangle: 19,
    stroke: 20,
    fill: 22,
    endPath: 28,
    clip: 29,
    paintFormXObjectBegin: 74,
    paintFormXObjectEnd: 75,
    paintImageXObject: 85,
    constructPath: 91,
  }
  // Standard PDF viewport transform flipping Y: y_css = 800 - y_pdf
  const vpTransform = [1, 0, 0, -1, 0, 800]
  const fnArray = []
  const argsArray = []
  const pushOp = (fn, args = []) => {
    fnArray.push(fn)
    argsArray.push(args)
  }

  // 1. Full-page white background fill (must be ignored!)
  pushOp(OPS.constructPath, [[OPS.rectangle], [0, 0, 600, 800], [0, 0, 600, 800]])
  pushOp(OPS.fill)

  // 2. Clipping path followed by endPath (must NOT be painted!)
  pushOp(OPS.constructPath, [[OPS.rectangle], [50, 50, 500, 700], [50, 50, 550, 750]])
  pushOp(OPS.clip)
  pushOp(OPS.endPath)

  // 3. Top logo via form XObject (PDF y=745..765 -> CSS y=35..55)
  // Deliberately pass a truncated/under-reported args[2] minMax ([18, 2, 20, 20]) while args[1]
  // extends all the way to x=0, y=0 so we verify args[1] scanning unions cleanly with args[2]!
  pushOp(OPS.paintFormXObjectBegin, [[1, 0, 0, 1, 90, 745], null])
  pushOp(OPS.constructPath, [[OPS.moveTo, OPS.curveTo], [0, 0, 10, 10, 15, 20, 20, 18], [18, 2, 20, 20]])
  pushOp(OPS.fill)
  pushOp(OPS.constructPath, [[OPS.moveTo, OPS.lineTo, OPS.lineTo], [24, 2, 48, 2, 48, 16], [24, 2, 48, 16]])
  pushOp(OPS.fill)
  pushOp(OPS.paintFormXObjectEnd)

  // 4. Raster image placed via save + transform (PDF x=120..320, y=500..650 -> CSS y=150..300)
  pushOp(OPS.save)
  pushOp(OPS.transform, [200, 0, 0, 150, 120, 500])
  pushOp(OPS.paintImageXObject, ['img_p1'])
  pushOp(OPS.restore)

  // 5. Short math fraction bar (PDF y=400 -> CSS y=400, w=80)
  pushOp(OPS.constructPath, [[OPS.moveTo, OPS.lineTo], [260, 400, 340, 400], [260, 400, 340, 400]])
  pushOp(OPS.stroke)

  // 6. Booktabs table frame (3 horizontal rules at CSS y=500, 520, 620, width=360)
  for (const py of [300, 280, 180]) {
    pushOp(OPS.constructPath, [[OPS.moveTo, OPS.lineTo], [120, py, 480, py], [120, py, 480, py]])
    pushOp(OPS.stroke)
  }

  const gfx = extractPageGraphicsFromOperatorList(
    { fnArray, argsArray },
    OPS,
    vpTransform,
    600,
    800,
    1,
  )

  assert.equal(gfx.images.length, 1, 'should extract 1 raster image')
  assert.equal(gfx.images[0].x, 120)
  assert.equal(gfx.images[0].y, 150)
  assert.equal(gfx.images[0].width, 200)
  assert.equal(gfx.images[0].height, 150)
  assert.equal(gfx.hrules.length, 4, 'should extract 1 fraction bar + 3 booktabs rules')

  const logoCluster = gfx.clusters.find((c) => c.kind === 'logo')
  assert.ok(logoCluster, 'should cluster top-of-page vector emblem as logo')
  assert.ok(logoCluster.y < 45, `logo top should stay above y=45 without 6% clipping, got ${logoCluster.y}`)
  assert.ok(
    logoCluster.x <= 91,
    `constructPath must scan args[1] coords unioned with args[2] so logo left edge reaches x=90 (got ${logoCluster.x})`,
  )

  const figCluster = gfx.clusters.find((c) => c.kind === 'figure')
  assert.ok(figCluster && figCluster.hasImage, 'should emit raster figure cluster')

  const tableCluster = gfx.clusters.find((c) => c.kind === 'table-frame')
  assert.ok(tableCluster, 'should detect booktabs table-frame cluster')
  assert.equal(tableCluster.y, 500)
  assert.equal(tableCluster.height, 120)
})

test('layout engine v3 handles rotated watermarks, chart absorption, Unicode math fractions, boxed prose, alignment, and citation/author guards', () => {
  const W = 595
  const H = 842

  // --- Synthetic Page 1: Logo + arXiv rotated watermark + centered Title/Author/Email/Abstract + Prose ---
  const p1GfxPrims = [
    { kind: 'vector', x: 90, y: 38, width: 18, height: 19, paintOp: 'fill' },
    { kind: 'vector', x: 115, y: 42, width: 22, height: 12, paintOp: 'fill' },
    { kind: 'vector', x: 145, y: 42, width: 45, height: 12, paintOp: 'fill' },
    { kind: 'hrule', x: 71, y: 66, width: 453, height: 0, paintOp: 'stroke' },
  ]
  const p1Gfx = {
    page: 1,
    width: W,
    height: H,
    primitives: p1GfxPrims,
    hrules: p1GfxPrims.filter((p) => p.kind === 'hrule'),
    vrules: [],
    boxes: [],
    images: [],
    vectors: p1GfxPrims.filter((p) => p.kind === 'vector'),
    clusters: clusterGraphicPrimitives(p1GfxPrims, W, H),
  }
  const p1Items = [
    { str: 'arXiv:2501.12948v2 [cs.CL] 4 Jan 2026', x: 24, y: 340, width: 12, height: 220, fontSize: 12, fontName: 'f0', rotation: -90 },
    { str: 'DeepSeek-R1: Incentivizing Reasoning Capability in LLMs', x: 71, y: 112, width: 453, height: 16, fontSize: 16, fontName: 'f1', rotation: 0 },
    { str: 'DeepSeek-AI', x: 265, y: 179, width: 65, height: 11, fontSize: 11, fontName: 'f2', rotation: 0 },
    { str: 'research@deepseek.com', x: 237, y: 202, width: 121, height: 11, fontSize: 11, fontName: 'f3', rotation: 0 },
    { str: 'Abstract', x: 269, y: 248, width: 57, height: 15, fontSize: 15, fontName: 'f1', rotation: 0 },
    { str: 'General reasoning represents a long-standing challenge in artificial intelligence.', x: 71, y: 287, width: 454, height: 11, fontSize: 11, fontName: 'f2', rotation: 0 },
    { str: '1. Introduction', x: 71, y: 511, width: 91, height: 13, fontSize: 13, fontName: 'f1', rotation: 0 },
    { str: 'Reasoning capability is the cornerstone of human intelligence across many domains.', x: 71, y: 539, width: 454, height: 11, fontSize: 11, fontName: 'f2', rotation: 0 },
  ]
  const p1Layout = analyzePageLayout(p1Items, W, H, 1, p1Gfx)
  const logoReg = p1Layout.nonTextRegions.find((r) => r.kind === 'figure' && r.subtype === 'logo')
  assert.ok(logoReg && logoReg.y < 45 && logoReg.frameless === true, 'logo crop must start cleanly above y=45')
  assert.equal(p1Layout.nonTextRegions.filter((r) => r.kind === 'figure').length, 1, 'ZERO fake figures over author/email')
  assert.ok(!p1Layout.blocks.some((b) => b.text.includes('arXiv:2501')), 'rotated arXiv watermark must NOT pollute prose')
  assert.ok(p1Layout.columnBounds.col0.left >= 65, 'rotated margin text must NOT distort columnLeft')
  assert.equal(p1Layout.blocks.find((b) => b.text === 'DeepSeek-AI')?.align, 'center')
  assert.equal(p1Layout.blocks.find((b) => b.text === 'research@deepseek.com')?.align, 'center')
  assert.equal(p1Layout.blocks.find((b) => b.text === 'Abstract')?.align, 'center')

  // --- Synthetic Chart + Rotated Y-Axis + Pipe Caption + Fraction Equation + Boxed Dialogue + Citation Guards ---
  const p4Prims = [
    { kind: 'vector', x: 94, y: 95, width: 194, height: 124, paintOp: 'stroke' },
    { kind: 'vector', x: 96, y: 110, width: 190, height: 90, paintOp: 'stroke' },
    { kind: 'vector', x: 320, y: 95, width: 194, height: 124, paintOp: 'stroke' },
    { kind: 'vector', x: 322, y: 110, width: 190, height: 90, paintOp: 'stroke' },
    { kind: 'hrule', x: 94, y: 120, width: 194, height: 0, paintOp: 'stroke' },
    { kind: 'hrule', x: 94, y: 150, width: 194, height: 0, paintOp: 'stroke' },
    { kind: 'hrule', x: 94, y: 180, width: 194, height: 0, paintOp: 'stroke' },
    { kind: 'hrule', x: 94, y: 210, width: 194, height: 0, paintOp: 'stroke' },
    // Boxed prompt/dialogue table frame (y=360..445)
    { kind: 'hrule', x: 96, y: 360, width: 402, height: 0, paintOp: 'stroke' },
    { kind: 'hrule', x: 96, y: 445, width: 402, height: 0, paintOp: 'stroke' },
    // Fraction bar for Eq (7) at y=749
    { kind: 'hrule', x: 296, y: 749, width: 80, height: 0, paintOp: 'stroke' },
  ]
  const p4Gfx = {
    page: 4,
    width: W,
    height: H,
    primitives: p4Prims,
    hrules: p4Prims.filter((p) => p.kind === 'hrule'),
    vrules: [],
    boxes: [],
    images: [],
    vectors: p4Prims.filter((p) => p.kind === 'vector'),
    clusters: clusterGraphicPrimitives(p4Prims, W, H),
  }
  const p4Items = [
    // Chart ticks & rotated Y-axis labels
    { str: '0.9', x: 84, y: 96, width: 8, height: 4, fontSize: 4, fontName: 'f2', rotation: 0 },
    { str: 'Accuracy', x: 78, y: 140, width: 5, height: 30, fontSize: 5, fontName: 'f2', rotation: -90 },
    { str: 'Steps', x: 185, y: 234, width: 20, height: 5, fontSize: 5, fontName: 'f2', rotation: 0 },
    // Pipe-delimited Figure caption
    { str: 'Figure 1 | AIME accuracy and response length during training.', x: 71, y: 262, width: 440, height: 11, fontSize: 11, fontName: 'f2', rotation: 0 },
    // Table 2 | caption + boxed dialogue with detached √ radical
    { str: 'Table 2 | An interesting aha moment dialogue box.', x: 75, y: 336, width: 340, height: 11, fontSize: 11, fontName: 'f2', rotation: 0 },
    { str: '√︁ √', x: 368, y: 366, width: 32, height: 11, fontSize: 11, fontName: 'f6', rotation: 0 },
    { str: 'Question: If 𝑎 > 1, then the sum of real solutions of 𝑎 − 𝑎 + 𝑥 = 𝑥 is equal to', x: 103, y: 376, width: 388, height: 11, fontSize: 11, fontName: 'f2', rotation: 0 },
    { str: 'Wait, wait. That is an aha moment we can flag right here during reasoning.', x: 103, y: 400, width: 360, height: 11, fontSize: 11, fontName: 'f2', rotation: 0 },
    // Prose with trailing pure citation line + mid-sentence `[38] and ...`
    { str: 'Previous sequence models relied on recurrent encoders and decoders for translation', x: 71, y: 480, width: 452, height: 11, fontSize: 11, fontName: 'f2', rotation: 0 },
    { str: '[38] and byte-pair encoding for vocabulary compression across tasks', x: 71, y: 494, width: 380, height: 11, fontSize: 11, fontName: 'f2', rotation: 0 },
    { str: '[38, 2, 9].', x: 71, y: 508, width: 45, height: 11, fontSize: 11, fontName: 'f2', rotation: 0 },
    // Fractional Unicode-math Eq (7) near bottom of page
    { str: '𝑁𝑢𝑚(𝑊𝑜𝑟𝑑𝑠𝑡𝑎𝑟𝑔𝑒𝑡)', x: 297, y: 734, width: 78, height: 10.5, fontSize: 10.5, fontName: 'f6', rotation: 0 },
    { str: '𝑅𝑒𝑤𝑎𝑟𝑑𝑙𝑎𝑛𝑔𝑢𝑎𝑔𝑒 =', x: 218, y: 742, width: 74, height: 10.5, fontSize: 10.5, fontName: 'f6', rotation: 0 },
    { str: '(7)', x: 512, y: 742, width: 13, height: 10.5, fontSize: 10.5, fontName: 'f2', rotation: 0 },
    { str: '𝑁𝑢𝑚(𝑊𝑜𝑟𝑑𝑠)', x: 306, y: 752, width: 60, height: 10.5, fontSize: 10.5, fontName: 'f6', rotation: 0 },
  ]
  const p4Layout = analyzePageLayout(p4Items, W, H, 4, p4Gfx)
  assert.equal(p4Layout.nonTextRegions.filter((r) => r.kind === 'figure').length, 1, 'dual plot must merge into 1 figure')
  assert.ok(!p4Layout.blocks.some((b) => /\b0\.9\b|\bSteps\b|\bAccuracy\b/.test(b.text)), 'zero chart ticks/axes leaked into prose')
  assert.equal(p4Layout.blocks.find((b) => b.text.startsWith('Figure 1 |'))?.kind, 'caption')
  assert.equal(p4Layout.blocks.find((b) => b.text.startsWith('Table 2 |'))?.kind, 'caption')
  const boxedBlocks = p4Layout.blocks.filter((b) => b.boxed)
  assert.ok(boxedBlocks.length >= 1, 'boxed dialogue must be marked boxed: true')
  assert.ok(boxedBlocks[0].boxRect && boxedBlocks[0].boxRect.y === 360, 'boxed dialogue must preserve boxRect')
  assert.equal(p4Layout.blocks.filter((b) => b.kind === 'formula' && b.y < 550).length, 0, 'zero floating √ or citation formula crops')
  assert.equal(p4Layout.blocks.filter((b) => b.kind === 'list-item').length, 0, 'mid-sentence [38] and ... must NOT become list-item')
  const eq7Blocks = p4Layout.blocks.filter((b) => b.y > 700 && b.kind !== 'header-footer')
  assert.equal(eq7Blocks.length, 1, 'Eq (7) numerator + baseline + denominator must unify into 1 block')
  assert.equal(eq7Blocks[0].kind, 'formula', 'Eq (7) must be classified as formula (not footnote/paragraph)')
  assert.equal(estimateMathRatio('[38, 2, 9].'), 0, 'pure citation must have 0 mathRatio')
  assert.ok(estimateMathRatio('𝑅𝑒𝑤𝑎𝑟𝑑 = 𝑁𝑢𝑚(𝑊𝑜𝑟𝑑𝑠)') >= 0.5, 'Unicode math-italic symbols must register high mathRatio')
})

test('horizontal-overlap-aware vertical solver, overlay collision guard, and VLM layout assist hooks', () => {
  assert.equal(CURRENT_LAYOUT_VERSION, 5)

  // Side-by-side blocks in column 0 (1-column page) must NOT forcibly stack vertically!
  const sideBySideAuthors = [
    { id: 'A1', column: 0, x: 110, y: 200, width: 140, height: 42 },
    { id: 'A2', column: 0, x: 270, y: 200, width: 140, height: 42 },
    { id: 'B1', column: 0, x: 110, y: 225, width: 300, height: 30 },
  ]
  const res = resolveVerticalOverlaps(sideBySideAuthors, 6)
  assert.equal(res.positions.get('A1'), 200)
  assert.equal(res.positions.get('A2'), 200, 'non-overlapping horizontal sibling must stay at y=200')
  assert.equal(res.positions.get('B1'), 248, 'full-span block below must shift cleanly below A1/A2 (200+42+6)')

  // Overlay collision guard detects overflow into next block/formula
  const overlayRes = resolveOverlayPositions(
    [
      { id: 'P1', column: 0, x: 70, y: 100, width: 450, height: 70 },
      { id: 'EQ1', column: 0, x: 150, y: 150, width: 300, height: 30 },
    ],
    800,
    2,
  )
  assert.equal(overlayRes.maxHeights.get('P1'), 48, 'P1 maxHeight budget stops 2px before EQ1 (150-2-100)')
  assert.equal(overlayRes.overflowedIds.has('P1'), true, 'P1 height 70 > 48 must be flagged overflowed')

  // Hybrid VLM assist: clean prose page -> needed: false; fragmented page -> needed: true
  const cleanLayout = analyzePageLayout(
    [
      { str: 'This is a clean academic paragraph discussing language model reasoning.', x: 71, y: 100, width: 450, height: 11, fontSize: 11, fontName: 'f2' },
      { str: 'It continues smoothly across multiple lines without overlapping graphics.', x: 71, y: 115, width: 450, height: 11, fontSize: 11, fontName: 'f2' },
    ],
    595,
    842,
    2,
    { page: 2, width: 595, height: 842, primitives: [], hrules: [], vrules: [], boxes: [], images: [], vectors: [], clusters: [] },
  )
  assert.equal(shouldUseVlmLayoutAssist(cleanLayout).needed, false, 'clean prose page must NOT trigger VLM')

  // applyVlmLayoutRefinement deterministically merges, reclassifies, drops, and replaces overlapping regions without mutating input
  const baseLayout = {
    ...cleanLayout,
    blocks: [
      { id: 'p2-b1', page: 2, column: 0, kind: 'paragraph', x: 70, y: 100, width: 200, height: 14, columnLeft: 70, columnWidth: 450, fontSize: 11, lineHeight: 14, text: 'Part A', mathRatio: 0, align: 'left', translatable: true, lineCount: 1 },
      { id: 'p2-b2', page: 2, column: 0, kind: 'paragraph', x: 70, y: 116, width: 200, height: 14, columnLeft: 70, columnWidth: 450, fontSize: 11, lineHeight: 14, text: 'Part B', mathRatio: 0, align: 'left', translatable: true, lineCount: 1 },
      { id: 'p2-b3', page: 2, column: 0, kind: 'paragraph', x: 100, y: 250, width: 80, height: 12, columnLeft: 70, columnWidth: 450, fontSize: 8, lineHeight: 10, text: 'Node 1', mathRatio: 0, align: 'left', translatable: true, lineCount: 1 },
      { id: 'p2-b4', page: 2, column: 0, kind: 'paragraph', x: 70, y: 400, width: 300, height: 14, columnLeft: 70, columnWidth: 450, fontSize: 11, lineHeight: 14, text: 'Noise', mathRatio: 0, align: 'left', translatable: true, lineCount: 1 },
    ],
    nonTextRegions: [],
  }
  const refined = applyVlmLayoutRefinement(baseLayout, {
    mergeBlockIds: [['p2-b1', 'p2-b2']],
    reclassify: [{ blockId: 'p2-b1', kind: 'heading', align: 'center' }],
    dropBlockIds: ['p2-b4'],
    regions: [{ kind: 'figure', xNorm: 0.1, yNorm: 0.25, wNorm: 0.8, hNorm: 0.15 }],
  })
  assert.equal(baseLayout.blocks.length, 4, 'applyVlmLayoutRefinement must NOT mutate original layout')
  assert.equal(refined.blocks.length, 1, 'should merge b1+b2, drop b4, and absorb b3 inside VLM figure region')
  assert.equal(refined.blocks[0].id, 'p2-b1')
  assert.equal(refined.blocks[0].kind, 'heading')
  assert.equal(refined.blocks[0].align, 'center')
  assert.equal(refined.blocks[0].text, 'Part A Part B')
  assert.equal(refined.nonTextRegions.length, 1)
  assert.equal(refined.nonTextRegions[0].kind, 'figure')
})

// Real-PDF regression tests (run whenever local test PDFs exist on disk; skip gracefully in clean CI)
const DEEPSEEK_R1_PDF = '/Users/menghuan/.dsh/app-center/apps/paper-reader/library/arxiv-2501-12948-1czk8/paper.pdf'
const ATTENTION_PDF = '/Users/menghuan/.dsh/app-center/apps/paper-reader/library/arxiv-1706-03762-vhi7k/paper.pdf'
const MAMBA_PDF = '/Users/menghuan/.dsh/app-center/apps/paper-reader/library/arxiv-2312-00752-30teg/paper.pdf'

async function loadRealPdfPageLayout(pdfjs, doc, pageNum) {
  const page = await doc.getPage(pageNum)
  const vp = page.getViewport({ scale: 1.0 })
  const tc = await page.getTextContent()
  const items = extractRawTextItemsFromPdf(pdfjs, vp, tc.items)
  const gfx = await extractPageGraphics(pdfjs, page, vp, pageNum)
  const layout = analyzePageLayout(items, vp.width, vp.height, pageNum, gfx)
  return { layout, gfx, items }
}

test(
  'real-PDF regression: DeepSeek-R1 (arxiv-2501-12948) pages 1-9 layout precision',
  { skip: !existsSync(DEEPSEEK_R1_PDF) },
  async () => {
    const pdfjs = await import(pathToFileURL(join(ROOT, 'ui/vendor/pdf.min.mjs')).href)
    pdfjs.GlobalWorkerOptions.workerSrc = pathToFileURL(join(ROOT, 'ui/vendor/pdf.worker.min.mjs')).href
    const doc = await pdfjs.getDocument({
      data: new Uint8Array(readFileSync(DEEPSEEK_R1_PDF)),
      useSystemFonts: true,
      isEvalSupported: false,
      verbosity: 0,
    }).promise

    try {
      // Page 1: Logo unclipped (including left whale wing x <= 75), zero fake figure over authors/email, zero arXiv watermark in prose, centered header elements
      const p1 = await loadRealPdfPageLayout(pdfjs, doc, 1)
      const logo = p1.layout.nonTextRegions.find((r) => r.kind === 'figure' && r.subtype === 'logo')
      assert.ok(logo && logo.y < 45, `p.1 logo crop must start cleanly above y=45, got ${logo?.y}`)
      assert.ok(logo && logo.x <= 75, `p.1 DeepSeek whale logo left edge must NOT clip (expected x <= 75, got ${logo?.x})`)
      assert.equal(p1.layout.nonTextRegions.filter((r) => r.kind === 'figure').length, 1, 'p.1 must have ZERO fake figure over DeepSeek-AI/email')
      assert.ok(!p1.layout.blocks.some((b) => /arXiv:2501\.12948/i.test(b.text)), 'p.1 arXiv margin watermark must NOT enter prose')
      assert.ok(p1.layout.columnBounds.col0.left >= 65, `p.1 columnLeft should be ~70.9, got ${p1.layout.columnBounds.col0.left}`)
      assert.equal(p1.layout.blocks.find((b) => b.text === 'DeepSeek-AI')?.align, 'center')
      assert.equal(p1.layout.blocks.find((b) => b.text === 'research@deepseek.com')?.align, 'center')
      assert.equal(p1.layout.blocks.find((b) => b.text === 'Abstract')?.align, 'center')

      // Page 2: Clean prose page -> VLM assist NOT needed
      const p2 = await loadRealPdfPageLayout(pdfjs, doc, 2)
      assert.equal(shouldUseVlmLayoutAssist(p2.layout, p2.gfx).needed, false, 'p.2 clean prose must NOT trigger VLM assist')

      // Page 3: GRPO Eq (1) is ONE unified formula (NOT a table!), Table 1 caption + boxed prompt
      const p3 = await loadRealPdfPageLayout(pdfjs, doc, 3)
      assert.equal(p3.layout.blocks.filter((b) => b.kind === 'table').length, 0, 'p.3 must NOT misclassify Eq (1) or Table 1 prompt box as numeric table')
      const p3Formulas = p3.layout.blocks.filter((b) => b.kind === 'formula')
      assert.equal(p3Formulas.length, 3, 'p.3 should have 3 clean unified formulas: Eq (1), Eq (2), Eq (3)')
      assert.ok(p3Formulas[0].text.includes('(1)'), 'first formula on p.3 must be unified GRPO Eq (1)')
      assert.equal(p3.layout.blocks.find((b) => b.text.startsWith('Table 1 |'))?.kind, 'caption')
      assert.ok(p3.layout.blocks.some((b) => b.boxed && b.text.includes('A conversation between User and Assistant')), 'p.3 Table 1 prompt must be boxed translatable prose')

      // Page 4: Figure 1 dual Matplotlib plot -> ONE figure region, ZERO leaked tick/axis prose, pipe caption, VLM assist triggered
      const p4 = await loadRealPdfPageLayout(pdfjs, doc, 4)
      const p4Figs = p4.layout.nonTextRegions.filter((r) => r.kind === 'figure')
      assert.equal(p4Figs.length, 1, 'p.4 Figure 1 must emit ONE unified figure region')
      assert.ok(p4Figs[0].width > 400 && p4Figs[0].height > 140, 'p.4 Figure 1 must cover the entire dual plot')
      assert.ok(
        !p4.layout.blocks.some((b) => /^(?:0\.\d|15000|Steps|Accuracy|Average length per response)/i.test(b.text)),
        'p.4 must leak ZERO chart tick/axis labels into prose blocks',
      )
      assert.equal(p4.layout.blocks.find((b) => b.text.startsWith('Figure 1 |'))?.kind, 'caption')
      assert.equal(shouldUseVlmLayoutAssist(p4.layout, p4.gfx).needed, true, 'p.4 Figure 1 chart page must trigger VLM assist')

      // Page 5: Table 2 | caption, boxed dialogue, ZERO floating √ formula crops
      const p5 = await loadRealPdfPageLayout(pdfjs, doc, 5)
      assert.equal(p5.layout.blocks.find((b) => b.text.startsWith('Table 2 |'))?.kind, 'caption')
      assert.equal(p5.layout.blocks.filter((b) => b.kind === 'formula').length, 0, 'p.5 must have ZERO detached floating √ formula crops')
      assert.ok(p5.layout.blocks.some((b) => b.boxed && b.text.includes('Question:')), 'p.5 Table 2 must be boxed translatable prose')

      // Page 6: Figure 2 multi-stage flowchart -> ONE unified figure, ZERO table, ZERO leaked node prose, VLM assist triggered
      const p6 = await loadRealPdfPageLayout(pdfjs, doc, 6)
      const p6Figs = p6.layout.nonTextRegions.filter((r) => r.kind === 'figure')
      assert.equal(p6Figs.length, 1, 'p.6 Figure 2 must emit ONE unified figure region')
      assert.ok(p6Figs[0].width > 420 && p6Figs[0].height > 180, 'p.6 Figure 2 must cover entire flowchart')
      assert.equal(p6.layout.blocks.filter((b) => b.kind === 'table').length, 0, 'p.6 must NOT misclassify flowchart as table')
      assert.ok(!p6.layout.blocks.some((b) => /\bSampling\b.*\bPrompts\b|\bCold Start\b/i.test(b.text)), 'p.6 must leak ZERO flowchart node labels')
      assert.equal(p6.layout.blocks.find((b) => b.text.startsWith('Figure 2 |'))?.kind, 'caption')
      assert.equal(shouldUseVlmLayoutAssist(p6.layout, p6.gfx).needed, true, 'p.6 Figure 2 flowchart page must trigger VLM assist')

      // Page 7: Eq (7) unified into ONE formula block (NO footnote numerator, NO paragraph denominator)
      const p7 = await loadRealPdfPageLayout(pdfjs, doc, 7)
      const eq7Candidates = p7.layout.blocks.filter((b) => b.y > 720 && b.kind !== 'header-footer')
      assert.equal(eq7Candidates.length, 1, 'p.7 Eq (7) must be ONE unified block')
      assert.equal(eq7Candidates[0].kind, 'formula', 'p.7 Eq (7) must be formula (not footnote/paragraph)')
      assert.ok(eq7Candidates[0].text.includes('(7)'), 'p.7 Eq (7) block must include equation number (7)')

      // Page 9: Table 3 | caption + ONE numeric table block + linked table crop
      const p9 = await loadRealPdfPageLayout(pdfjs, doc, 9)
      assert.equal(p9.layout.blocks.find((b) => b.text.startsWith('Table 3 |'))?.kind, 'caption')
      const p9Tables = p9.layout.blocks.filter((b) => b.kind === 'table')
      assert.equal(p9Tables.length, 1, 'p.9 numeric Table 3 must be ONE table block')
      assert.equal(p9Tables[0].translatable, false)
      assert.ok(
        p9.layout.nonTextRegions.some((r) => r.kind === 'table' && r.blockId === p9Tables[0].id),
        'p.9 Table 3 must emit linked high-DPI table crop',
      )
    } finally {
      await doc.destroy()
    }
  },
)

test(
  'real-PDF regression: Attention Is All You Need (arxiv-1706-03762) edge cases',
  { skip: !existsSync(ATTENTION_PDF) },
  async () => {
    const pdfjs = await import(pathToFileURL(join(ROOT, 'ui/vendor/pdf.min.mjs')).href)
    pdfjs.GlobalWorkerOptions.workerSrc = pathToFileURL(join(ROOT, 'ui/vendor/pdf.worker.min.mjs')).href
    const doc = await pdfjs.getDocument({
      data: new Uint8Array(readFileSync(ATTENTION_PDF)),
      useSystemFonts: true,
      isEvalSupported: false,
      verbosity: 0,
    }).promise

    try {
      // p.1: No author grid misclassified as table, no fake figure, centered title & Abstract, indented Abstract body
      const p1 = await loadRealPdfPageLayout(pdfjs, doc, 1)
      assert.equal(p1.layout.blocks.filter((b) => b.kind === 'table').length, 0, 'Attention p.1 author grid must NOT be classified as table')
      assert.equal(p1.layout.nonTextRegions.filter((r) => r.kind === 'figure').length, 0, 'Attention p.1 must emit ZERO fake gap figures')
      assert.equal(p1.layout.blocks.find((b) => b.kind === 'title')?.align, 'center')
      assert.equal(p1.layout.blocks.find((b) => b.text === 'Abstract')?.align, 'center')
      const absBody = p1.layout.blocks.find((b) => b.text.startsWith('The dominant sequence transduction'))
      assert.ok(absBody && absBody.columnLeft >= 135, 'Attention p.1 Abstract body must preserve symmetric indentation')

      // p.3: Figure 1 raster + centered caption
      const p3 = await loadRealPdfPageLayout(pdfjs, doc, 3)
      assert.equal(p3.layout.nonTextRegions.filter((r) => r.kind === 'figure').length, 1)
      assert.equal(p3.layout.blocks.find((b) => b.text.startsWith('Figure 1:'))?.align, 'center')

      // p.4: Figure 2 merges both side-by-side images + sub-figure titles into ONE figure
      const p4 = await loadRealPdfPageLayout(pdfjs, doc, 4)
      assert.equal(p4.layout.nonTextRegions.filter((r) => r.kind === 'figure').length, 1)
      assert.ok(!p4.layout.blocks.some((b) => b.kind === 'paragraph' && b.text === 'Scaled Dot-Product Attention Multi-Head Attention'))

      // p.5: No false-positive formula on `[38, 2, 9].`
      const p5 = await loadRealPdfPageLayout(pdfjs, doc, 5)
      assert.ok(!p5.layout.blocks.some((b) => b.kind === 'formula' && /^\[[\d,\s]+\]\.?$/.test(b.text)), 'Attention p.5 citation [38, 2, 9]. must NOT be formula')

      // p.7: No false-positive list-item on `[38] and byte-pair`
      const p7 = await loadRealPdfPageLayout(pdfjs, doc, 7)
      assert.ok(!p7.layout.blocks.some((b) => b.kind === 'list-item' && b.text.startsWith('[38] and')), 'Attention p.7 mid-sentence [38] and must NOT be list-item')

      // p.8: Footnote `5We used values...` (`fs=8.9`) classified as footnote
      const p8 = await loadRealPdfPageLayout(pdfjs, doc, 8)
      assert.equal(p8.layout.blocks.find((b) => b.text.includes('TFLOPS for K80'))?.kind, 'footnote')

      // p.9: Table 3 caption retains `per-word perplexities.`
      const p9 = await loadRealPdfPageLayout(pdfjs, doc, 9)
      const tab3Cap = p9.layout.blocks.find((b) => b.kind === 'caption' && b.text.startsWith('Table 3:'))
      assert.ok(tab3Cap && tab3Cap.text.includes('per-word perplexities'), 'Attention p.9 Table 3 caption must not lose its last line')

      // p.10: Table 4 includes header `Parser` and Row 1 `Vinyals & Kaiser` (`88.3`)
      const p10 = await loadRealPdfPageLayout(pdfjs, doc, 10)
      const tab4 = p10.layout.blocks.find((b) => b.kind === 'table')
      assert.ok(tab4 && tab4.text.includes('Parser') && tab4.text.includes('88.3'), 'Attention p.10 Table 4 must include header and Row 1 (88.3)')
    } finally {
      await doc.destroy()
    }
  },
)

test('v4 layout invariants: figure never crosses caption, side-by-side Algorithm plates, general side-by-side frame guard, and VLM triggers', () => {
  const W = 612
  const H = 792

  // 1. Hard geometric invariant: even if a figure graphic cluster extends past a caption, figure bottom MUST clamp strictly above caption.y
  const figOverflowPrims = [
    { kind: 'box', x: 70, y: 65, width: 470, height: 215, paintOp: 'stroke' },
    { kind: 'vector', x: 90, y: 90, width: 120, height: 80, paintOp: 'fill' },
    { kind: 'vector', x: 260, y: 90, width: 120, height: 80, paintOp: 'fill' },
    // Side-by-side Algorithm 1 & Algorithm 2 booktabs frames below caption
    { kind: 'hrule', x: 72, y: 281, width: 240, height: 0, paintOp: 'stroke' },
    { kind: 'hrule', x: 72, y: 295, width: 240, height: 0, paintOp: 'stroke' },
    { kind: 'hrule', x: 72, y: 390, width: 240, height: 0, paintOp: 'stroke' },
    { kind: 'hrule', x: 315, y: 281, width: 240, height: 0, paintOp: 'stroke' },
    { kind: 'hrule', x: 315, y: 295, width: 240, height: 0, paintOp: 'stroke' },
    { kind: 'hrule', x: 315, y: 390, width: 240, height: 0, paintOp: 'stroke' },
  ]
  const algoGfx = {
    page: 6,
    width: W,
    height: H,
    primitives: figOverflowPrims,
    hrules: figOverflowPrims.filter((p) => p.kind === 'hrule'),
    vrules: [],
    boxes: figOverflowPrims.filter((p) => p.kind === 'box'),
    images: [],
    vectors: figOverflowPrims.filter((p) => p.kind === 'vector'),
    clusters: clusterGraphicPrimitives(figOverflowPrims, W, H),
  }
  const algoItems = [
    { str: 'Figure 2: (Left) Standard Copying task and (Right) Selective Copying task.', x: 72, y: 200, width: 470, height: 10, fontSize: 9.5, fontName: 'f1' },
    { str: 'Algorithm 1 SSM (S4)', x: 72, y: 281, width: 110, height: 10, fontSize: 10, fontName: 'Times-Bold' },
    { str: 'Algorithm 2 SSM + Selection (S6)', x: 315, y: 281, width: 160, height: 10, fontSize: 10, fontName: 'Times-Bold' },
    { str: 'Input: x : (B, L, D)', x: 72, y: 298, width: 90, height: 9, fontSize: 9, fontName: 'f1' },
    { str: 'Input: x : (B, L, D)', x: 315, y: 298, width: 90, height: 9, fontSize: 9, fontName: 'f1' },
    { str: '1: A : (D, N) ← Parameter', x: 77, y: 314, width: 120, height: 9, fontSize: 9, fontName: 'f1' },
    { str: '1: A : (D, N) ← Parameter', x: 320, y: 314, width: 120, height: 9, fontSize: 9, fontName: 'f1' },
    { str: '2: return y', x: 77, y: 332, width: 65, height: 9, fontSize: 9, fontName: 'f1' },
    { str: '2: return y', x: 320, y: 332, width: 65, height: 9, fontSize: 9, fontName: 'f1' },
    { str: '3.3 Efficient Implementation', x: 72, y: 420, width: 180, height: 12, fontSize: 12, fontName: 'Times-Bold' },
    { str: 'Hardware-friendly primitives such as convolutions and attention enable fast training.', x: 72, y: 444, width: 460, height: 10, fontSize: 10, fontName: 'f1' },
  ]
  const algoLayout = analyzePageLayout(algoItems, W, H, 6, algoGfx)
  const fig2 = algoLayout.nonTextRegions.find((r) => r.kind === 'figure')
  const fig2Cap = algoLayout.blocks.find((b) => b.kind === 'caption' && b.text.startsWith('Figure 2:'))
  assert.ok(fig2 && fig2Cap, 'must detect both Figure 2 region and Figure 2 caption')
  assert.ok(fig2.y + fig2.height <= fig2Cap.y + 1, `Figure 2 bottom (${fig2.y + fig2.height}) must stay above caption.y (${fig2Cap.y})`)
  assert.equal(fig2Cap.translatable, true)

  const algoPlates = algoLayout.blocks.filter((b) => b.kind === 'table')
  assert.equal(algoPlates.length, 1, 'side-by-side Algorithm 1 & 2 should consolidate into one crisp table plate')
  assert.equal(algoPlates[0].translatable, false)
  assert.ok(algoPlates[0].text.includes('Algorithm 1 SSM (S4)') && algoPlates[0].text.includes('Algorithm 2 SSM + Selection (S6)'))
  assert.ok(!algoPlates[0].text.includes('Algorithm 1 SSM (S4) Algorithm 2'), 'Algorithm plate text must NOT cross-merge left & right lines')
  assert.ok(!algoLayout.blocks.some((b) => b.translatable && /Algorithm 1.*Algorithm 2|return y.*return y/i.test(b.text)))
  assert.ok(
    algoLayout.nonTextRegions.some((r) => r.kind === 'table' && r.blockId === algoPlates[0].id && r.frameless === true && r.subtype === 'table'),
    'Algorithm plate must link to a frameless high-DPI table NonTextRegion',
  )
  assert.equal(shouldUseVlmLayoutAssist(algoLayout, algoGfx).needed, true, 'page with figure + algorithm table must trigger VLM assist')

  // 2. General side-by-side frame guard: non-algorithm side-by-side callout boxes on a 1-column page NEVER merge text horizontally!
  const dualBoxPrims = [
    { kind: 'hrule', x: 72, y: 120, width: 220, height: 0, paintOp: 'stroke' },
    { kind: 'hrule', x: 72, y: 210, width: 220, height: 0, paintOp: 'stroke' },
    { kind: 'hrule', x: 320, y: 120, width: 220, height: 0, paintOp: 'stroke' },
    { kind: 'hrule', x: 320, y: 210, width: 220, height: 0, paintOp: 'stroke' },
  ]
  const dualBoxGfx = {
    page: 2,
    width: W,
    height: H,
    primitives: dualBoxPrims,
    hrules: dualBoxPrims,
    vrules: [],
    boxes: [],
    images: [],
    vectors: [],
    clusters: clusterGraphicPrimitives(dualBoxPrims, W, H),
  }
  const dualBoxItems = [
    { str: 'Prompt A describes the baseline instruction for the model.', x: 78, y: 135, width: 205, height: 10, fontSize: 10, fontName: 'f1' },
    { str: 'Prompt B describes the improved reasoning instruction.', x: 326, y: 135, width: 205, height: 10, fontSize: 10, fontName: 'f1' },
    { str: 'It focuses on direct factual answers without chain of thought.', x: 78, y: 150, width: 205, height: 10, fontSize: 10, fontName: 'f1' },
    { str: 'It encourages step by step verification before answering.', x: 326, y: 150, width: 205, height: 10, fontSize: 10, fontName: 'f1' },
    { str: 'This full-width body paragraph below confirms the page is a single-column layout across the center.', x: 72, y: 260, width: 468, height: 10, fontSize: 10, fontName: 'f1' },
    { str: 'Another full-width body paragraph line continuing smoothly across the entire page width without splitting.', x: 72, y: 276, width: 468, height: 10, fontSize: 10, fontName: 'f1' },
    { str: 'Third full-width body paragraph line verifying single-column detection stays stable below side-by-side boxes.', x: 72, y: 292, width: 468, height: 10, fontSize: 10, fontName: 'f1' },
    { str: 'Fourth full-width body paragraph line verifying single-column detection stays stable below side-by-side boxes.', x: 72, y: 308, width: 468, height: 10, fontSize: 10, fontName: 'f1' },
    { str: 'Fifth full-width body paragraph line verifying single-column detection stays stable below side-by-side boxes.', x: 72, y: 324, width: 468, height: 10, fontSize: 10, fontName: 'f1' },
    { str: 'Sixth full-width body paragraph line verifying single-column detection stays stable below side-by-side boxes.', x: 72, y: 340, width: 468, height: 10, fontSize: 10, fontName: 'f1' },
  ]
  const dualBoxLayout = analyzePageLayout(dualBoxItems, W, H, 2, dualBoxGfx)
  assert.equal(dualBoxLayout.columnCount, 1)
  assert.ok(
    !dualBoxLayout.blocks.some((b) => b.text.includes('Prompt A') && b.text.includes('Prompt B')),
    'side-by-side callout frames on 1-column page must NEVER merge left & right lines horizontally',
  )
  assert.ok(dualBoxLayout.blocks.some((b) => b.boxed && b.text.includes('Prompt A') && b.text.includes('direct factual')))
  assert.ok(dualBoxLayout.blocks.some((b) => b.boxed && b.text.includes('Prompt B') && b.text.includes('step by step')))
})

test(
  'real-PDF regression: Mamba (arxiv-2312-00752) Page 6 geometry, Algorithm 1/2 plates, Figure 1/2/3 captions, and VLM trigger accuracy',
  { skip: !existsSync(MAMBA_PDF) },
  async () => {
    const pdfjs = await import(pathToFileURL(join(ROOT, 'ui/vendor/pdf.min.mjs')).href)
    pdfjs.GlobalWorkerOptions.workerSrc = pathToFileURL(join(ROOT, 'ui/vendor/pdf.worker.min.mjs')).href
    const doc = await pdfjs.getDocument({
      data: new Uint8Array(readFileSync(MAMBA_PDF)),
      useSystemFonts: true,
      isEvalSupported: false,
      verbosity: 0,
    }).promise

    try {
      // Page 2: Clean pure-prose page -> VLM assist MUST skip with 0 latency
      const p2 = await loadRealPdfPageLayout(pdfjs, doc, 2)
      assert.equal(shouldUseVlmLayoutAssist(p2.layout, p2.gfx).needed, false, 'Mamba p.2 pure prose must NOT trigger VLM assist')

      // Page 3 & Page 8: Figure 1 and Figure 3 must stay strictly above their captions
      for (const [pageNum, capPrefix] of [
        [3, 'Figure 1:'],
        [8, 'Figure 3:'],
      ]) {
        const res = await loadRealPdfPageLayout(pdfjs, doc, pageNum)
        const fig = res.layout.nonTextRegions.find((r) => r.kind === 'figure')
        const cap = res.layout.blocks.find((b) => b.kind === 'caption' && b.text.startsWith(capPrefix))
        assert.ok(fig && cap, `Mamba p.${pageNum} must detect both figure and ${capPrefix} caption`)
        assert.ok(
          fig.y + fig.height <= cap.y + 1,
          `Mamba p.${pageNum} figure bottom (${fig.y + fig.height}) must stay above ${capPrefix} (${cap.y})`,
        )
      }

      // Page 6: Figure 2 strictly above caption, caption translatable, Algorithm 1 & 2 preserved cleanly as table plate, VLM assist triggered
      const p6 = await loadRealPdfPageLayout(pdfjs, doc, 6)
      const fig2Regions = p6.layout.nonTextRegions.filter((r) => r.kind === 'figure')
      assert.equal(fig2Regions.length, 1, 'Mamba p.6 must emit ONE Figure 2 region')
      const fig2 = fig2Regions[0]

      const fig2Cap = p6.layout.blocks.find((b) => b.text.startsWith('Figure 2:'))
      assert.ok(fig2Cap, 'Mamba p.6 must keep Figure 2: caption block')
      assert.equal(fig2Cap.kind, 'caption', 'Figure 2: must have kind="caption"')
      assert.equal(fig2Cap.translatable, true, 'Figure 2: caption must be translatable')
      assert.ok(
        fig2.y + fig2.height <= fig2Cap.y + 1,
        `Mamba p.6 Figure 2 bottom (${fig2.y + fig2.height}) must stay strictly above Figure 2: caption (${fig2Cap.y})`,
      )

      const algoTableBlocks = p6.layout.blocks.filter((b) => b.kind === 'table')
      assert.ok(algoTableBlocks.length >= 1, 'Mamba p.6 Algorithm 1 & 2 must be preserved as table/algorithm plate(s)')
      for (const tb of algoTableBlocks) {
        assert.equal(tb.translatable, false, 'Algorithm plate must have translatable=false')
        const linked = p6.layout.nonTextRegions.find(
          (r) => r.kind === 'table' && r.blockId === tb.id && r.frameless === true && r.subtype === 'table',
        )
        assert.ok(linked, 'Algorithm plate must link to a frameless subtype="table" NonTextRegion')
        assert.ok(
          fig2.y + fig2.height < linked.y,
          `Mamba p.6 Figure 2 (${fig2.y + fig2.height}) must NOT overlap Algorithm plate (${linked.y})`,
        )
      }
      const combinedAlgoText = algoTableBlocks.map((b) => b.text).join('\n')
      assert.ok(combinedAlgoText.includes('Algorithm 1 SSM (S4)'), 'Algorithm plate must include Algorithm 1 header')
      assert.ok(combinedAlgoText.includes('Algorithm 2 SSM + Selection (S6)'), 'Algorithm plate must include Algorithm 2 header')
      assert.ok(
        !combinedAlgoText.includes('Algorithm 1 SSM (S4) Algorithm 2'),
        'Algorithm plate text must NOT cross-merge Algorithm 1 & 2 headers',
      )
      assert.ok(
        !p6.layout.blocks.some(
          (b) =>
            b.translatable &&
            (/Algorithm 1\s+SSM.*Algorithm 2/i.test(b.text) || /7:\s*return.*7:\s*return/i.test(b.text)),
        ),
        'ZERO mangled cross-merged Algorithm 1/2 lines may appear in translatable blocks',
      )
      assert.equal(shouldUseVlmLayoutAssist(p6.layout, p6.gfx).needed, true, 'Mamba p.6 must trigger VLM layout assist')
    } finally {
      await doc.destroy()
    }
  },
)

test('Wave 2: structured JSON API (jsonSchema + parsedJson) for translation & metadata', async () => {
  const prevWindow = globalThis.window
  const capturedCalls = []
  try {
    globalThis.window = {
      DSHApp: {
        llm: {
          async complete(opts) {
            capturedCalls.push(opts)
            if (opts.jsonSchema?.name === 'paper_page_translations') {
              return {
                ok: true,
                text: 'INVALID RAW TEXT THAT MUST BE IGNORED WHEN parsedJson EXISTS',
                parsedJson: {
                  translations: {
                    'p1-b1': '我们提出了一种全新的推理模型。',
                    'p1-f1': '𝑅𝑒𝑤𝑎𝑟𝑑 = 𝑅𝑒𝑤𝑎𝑟𝑑_acc + 𝑅𝑒𝑤𝑎𝑟𝑑_fmt (8)',
                    'p1-f2': '其中 $\\pi_{ref}$ 为参考策略',
                  },
                },
                jsonMode: 'native',
                jsonRetries: 0,
              }
            }
            if (opts.jsonSchema?.name === 'paper_metadata') {
              return {
                ok: true,
                text: '',
                parsedJson: {
                  zhTitle: 'DeepSeek-R1：通过强化学习激发推理能力',
                  summary: '利用纯强化学习训练大语言模型自主涌现长链推理能力。',
                  highlights: ['提出 GRPO 强化学习框架', '无需监督微调即可涌现自我反思'],
                  tags: ['Reasoning', 'RL', 'LLM'],
                },
                jsonMode: 'native',
                jsonRetries: 0,
              }
            }
            return { ok: false, text: '' }
          },
        },
      },
    }

    const blocks = [
      { id: 'p1-b1', page: 1, column: 0, kind: 'paragraph', x: 70, y: 100, width: 400, height: 14, columnLeft: 70, columnWidth: 400, fontSize: 11, lineHeight: 14, text: 'We introduce a new reasoning model.', mathRatio: 0, translatable: true, lineCount: 1 },
      { id: 'p1-f1', page: 1, column: 0, kind: 'formula', x: 100, y: 140, width: 300, height: 22, columnLeft: 70, columnWidth: 400, fontSize: 11, lineHeight: 14, text: '𝑅𝑒𝑤𝑎𝑟𝑑 = 𝑅𝑒𝑤𝑎𝑟𝑑_acc + 𝑅𝑒𝑤𝑎𝑟𝑑_fmt (8)', mathRatio: 0.8, hasConditionProse: true, translatable: true, lineCount: 1 },
      { id: 'p1-f2', page: 1, column: 0, kind: 'formula', x: 100, y: 180, width: 300, height: 22, columnLeft: 70, columnWidth: 400, fontSize: 11, lineHeight: 14, text: 'J(θ) = E[r] - β D_KL(π_θ || π_ref), where π_ref is the reference policy', mathRatio: 0.7, hasConditionProse: true, translatable: true, lineCount: 1 },
    ]

    const trans = await translatePageBlocksPureLlm('DeepSeek-R1', 1, blocks)
    assert.equal(trans['p1-b1'], '我们提出了一种全新的推理模型。')
    assert.equal(trans['p1-f1'], undefined, 'formula echoing Unicode math + (8) must be sanitized out')
    assert.equal(trans['p1-f2'], '其中 $\\pi_{ref}$ 为参考策略', 'clean Chinese condition prose must be preserved')

    const transCall = capturedCalls[0]
    assert.equal(transCall.role, 'auxiliary')
    assert.equal(transCall.json, true)
    assert.equal(transCall.jsonMaxRetries, 2)
    assert.ok(transCall.jsonSchema && transCall.jsonSchema.name === 'paper_page_translations')

    const meta = await generatePaperMetadataPureLlm(
      { title: 'DeepSeek-R1', authors: ['DeepSeek-AI'], abstract: 'Pure RL reasoning.', arxivId: '2501.12948', categories: ['cs.CL'] },
      'Page 1 text',
    )
    assert.equal(meta.zhTitle, 'DeepSeek-R1：通过强化学习激发推理能力')
    assert.deepEqual(meta.tags, ['Reasoning', 'RL', 'LLM'])

    const metaCall = capturedCalls[1]
    assert.equal(metaCall.json, true)
    assert.equal(metaCall.jsonMaxRetries, 2)
    assert.ok(metaCall.jsonSchema && metaCall.jsonSchema.name === 'paper_metadata')
  } finally {
    if (prevWindow === undefined) delete globalThis.window
    else globalThis.window = prevWindow
  }
})

test('Wave 2: sanitizeFormulaConditionNote rejects formula/equation echoes while keeping clean Chinese condition prose', () => {
  // DeepSeek-R1 p.8 live bug: Unicode math surrogates + equation numbers (8)/(9)/(10)
  assert.equal(
    sanitizeFormulaConditionNote(
      '𝑅𝑒𝑤𝑎𝑟𝑑 = 𝑅𝑒𝑤𝑎𝑟𝑑_acc + 𝑅𝑒𝑤𝑎𝑟𝑑_fmt (8) 其中，𝑅𝑒𝑤𝑎𝑟𝑑_acc (9) 𝑅𝑒𝑤𝑎𝑟𝑑_fmt (10)',
      '𝑅𝑒𝑤𝑎𝑟𝑑 = 𝑅𝑒𝑤𝑎𝑟𝑑_acc + 𝑅𝑒𝑤𝑎𝑟𝑑_fmt (8)',
    ),
    '',
  )
  // Attention p.5 live bug: raw ASCII formula echo with <6 Chinese chars
  assert.equal(
    sanitizeFormulaConditionNote(
      '其中 headi = Attention(QWiQ, KWiK, VWiV)',
      'where headi = Attention(QWiQ, KWiK, VWiV)',
    ),
    '',
  )
  // Trivial standalone connective without explanation
  assert.equal(sanitizeFormulaConditionNote('其中，', 'L = x, where'), '')
  // Pure non-Chinese echo
  assert.equal(sanitizeFormulaConditionNote('where d_k > 0', 'where d_k > 0'), '')
  // Standalone equation number (7)
  assert.equal(sanitizeFormulaConditionNote('公式结果见 (7)', 'Reward = Num(Words) (7)'), '')

  // Valid clean Chinese condition notes MUST pass!
  assert.equal(
    sanitizeFormulaConditionNote(
      '其中 $\\pi_{ref}$ 为参考策略',
      'J(θ) = E[min(r, clip(r))] - β D_KL(π_θ || π_ref), where π_ref is the reference policy',
    ),
    '其中 $\\pi_{ref}$ 为参考策略',
  )
  assert.equal(
    sanitizeFormulaConditionNote(
      '其中 $d_k > 0$',
      '∑_i α_i = Softmax(Q K^T / √d_k) V, where d_k > 0 (1)',
    ),
    '其中 $d_k > 0$',
  )
  assert.equal(
    sanitizeFormulaConditionNote(
      '若 $x > 0$ 则取正值，否则返回 $O(1)$ 常数',
      'f(x) = x if x > 0 otherwise O(1)',
    ),
    '若 $x > 0$ 则取正值，否则返回 $O(1)$ 常数',
  )
})

test('Wave 2: refinePageLayoutWithVlm validates refinements, caches IMAGE_UNSUPPORTED, and falls back non-fatally', async () => {
  const prevWindow = globalThis.window
  const sampleLayout = {
    page: 6,
    width: 600,
    height: 800,
    columnCount: 1,
    columnBounds: { full: { left: 70, right: 530, width: 460 }, col0: { left: 70, right: 530, width: 460 } },
    medianFontSize: 11,
    blocks: [
      { id: 'p6-b1', page: 6, column: 0, kind: 'paragraph', x: 70, y: 100, width: 200, height: 14, columnLeft: 70, columnWidth: 460, fontSize: 11, lineHeight: 14, text: 'Stage 1', mathRatio: 0, translatable: true, lineCount: 1 },
      { id: 'p6-b2', page: 6, column: 0, kind: 'paragraph', x: 70, y: 500, width: 440, height: 14, columnLeft: 70, columnWidth: 460, fontSize: 11, lineHeight: 14, text: 'Figure 2 | Pipeline overview.', mathRatio: 0, translatable: true, lineCount: 1 },
    ],
    nonTextRegions: [],
  }
  const fakeJpeg = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQ=='

  try {
    // 1. Valid structured refinement returned & validated (bad block IDs & out-of-range coords stripped!)
    resetVlmCapabilityCache()
    let calls = 0
    globalThis.window = {
      DSHApp: {
        llm: {
          async complete(opts) {
            calls += 1
            assert.equal(opts.allowImageFallback, false)
            assert.equal(opts.role, 'auxiliary')
            assert.deepEqual(opts.images, [fakeJpeg])
            assert.equal(opts.json, true)
            assert.equal(opts.jsonMaxRetries, 1)
            assert.ok(opts.jsonSchema && opts.jsonSchema.name === 'page_layout_refinement')
            return {
              ok: true,
              text: '',
              parsedJson: {
                regions: [
                  { kind: 'figure', xNorm: 0.1, yNorm: 0.1, wNorm: 0.8, hNorm: 0.35, captionBlockId: 'p6-b2' },
                  { kind: 'figure', xNorm: 2.5, yNorm: 0.1, wNorm: 0.2, hNorm: 0.2 }, // invalid coord -> ignored
                ],
                reclassify: [
                  { blockId: 'p6-b2', kind: 'caption', align: 'center' },
                  { blockId: 'nonexistent-id', kind: 'heading' }, // invalid ID -> ignored
                ],
                dropBlockIds: ['p6-b1', 'unknown-id'],
              },
            }
          },
        },
      },
    }

    const ref = await refinePageLayoutWithVlm({
      page: 6,
      paperTitle: 'DeepSeek-R1',
      layout: sampleLayout,
      pageImageDataUrl: fakeJpeg,
    })
    assert.equal(calls, 1)
    assert.equal(getVlmCapabilityState(), 'supported')
    assert.ok(ref)
    assert.equal(ref.regions?.length, 1)
    assert.equal(ref.reclassify?.length, 1)
    assert.deepEqual(ref.dropBlockIds, ['p6-b1'])

    const applied = applyVlmLayoutRefinement(sampleLayout, ref)
    assert.equal(applied.blocks.length, 1)
    assert.equal(applied.blocks[0].kind, 'caption')
    assert.equal(applied.blocks[0].align, 'center')
    assert.equal(applied.nonTextRegions.length, 1)

    // 2. IMAGE_UNSUPPORTED flips cache to 'unsupported' and skips subsequent calls in 0ms!
    resetVlmCapabilityCache()
    calls = 0
    globalThis.window = {
      DSHApp: {
        llm: {
          async complete() {
            calls += 1
            const err = new Error('Selected model does not support image inputs')
            err.code = 'IMAGE_UNSUPPORTED'
            throw err
          },
        },
      },
    }
    const r1 = await refinePageLayoutWithVlm({
      page: 6,
      paperTitle: 'DeepSeek-R1',
      layout: sampleLayout,
      pageImageDataUrl: fakeJpeg,
    })
    assert.equal(r1, null)
    assert.equal(calls, 1)
    assert.equal(getVlmCapabilityState(), 'unsupported')

    // Second call MUST skip LLM entirely (0 calls)
    const r2 = await refinePageLayoutWithVlm({
      page: 7,
      paperTitle: 'DeepSeek-R1',
      layout: sampleLayout,
      pageImageDataUrl: fakeJpeg,
    })
    assert.equal(r2, null)
    assert.equal(calls, 1, 'cached unsupported VLM must skip subsequent pages with 0 LLM calls')

    // 3. Transient timeout/error returns null non-fatally WITHOUT poisoning vlmCapability to unsupported
    resetVlmCapabilityCache()
    globalThis.window = {
      DSHApp: {
        llm: {
          async complete(opts) {
            return new Promise((_resolve, reject) => {
              opts.signal?.addEventListener('abort', () => reject(new Error('Aborted')))
            })
          },
        },
      },
    }
    const rTimeout = await refinePageLayoutWithVlm({
      page: 6,
      paperTitle: 'DeepSeek-R1',
      layout: sampleLayout,
      pageImageDataUrl: fakeJpeg,
      timeoutMs: 25,
    })
    assert.equal(rTimeout, null)
    assert.equal(getVlmCapabilityState(), 'unknown', 'timeout must NOT permanently disable VLM')
  } finally {
    resetVlmCapabilityCache()
    if (prevWindow === undefined) delete globalThis.window
    else globalThis.window = prevWindow
  }
})

test('Wave 2: layoutVersion cache invalidation resets stale v2 translations without touching index.json or qa.json', async () => {
  const prevWindow = globalThis.window
  const prevLocalStorage = globalThis.localStorage

  const lsMap = new Map()
  const mockLocalStorage = {
    getItem: (k) => (lsMap.has(k) ? lsMap.get(k) : null),
    setItem: (k, v) => lsMap.set(k, String(v)),
    removeItem: (k) => lsMap.delete(k),
  }

  const diskFiles = new Map([
    [
      'library/index.json',
      JSON.stringify([
        {
          id: 'paper-abc',
          title: 'DeepSeek-R1',
          authors: ['DeepSeek-AI'],
          abstract: 'RL reasoning.',
          source: 'arxiv',
          pdfRelPath: 'library/paper-abc/paper.pdf',
          pageCount: 22,
          addedAt: '2026-01-01T00:00:00Z',
          lastOpenedAt: '2026-01-01T00:00:00Z',
          lastPage: 1,
        },
      ]),
    ],
    [
      'library/paper-abc/qa.json',
      JSON.stringify([{ id: 'q1', role: 'user', text: 'Explain GRPO', createdAt: '2026-01-01T00:00:00Z' }]),
    ],
    // Stale legacy translations.json (missing layoutVersion!)
    [
      'library/paper-abc/translations.json',
      JSON.stringify({
        paperId: 'paper-abc',
        updatedAt: '2026-01-01T00:00:00Z',
        pages: { 1: { page: 1, translatedAt: '2026-01-01T00:00:00Z', blocks: { 'p1-b1': '旧译文' } } },
      }),
    ],
  ])

  lsMap.set(
    'dsh-paper-reader.trans.v1.paper-abc',
    JSON.stringify({
      paperId: 'paper-abc',
      layoutVersion: 2,
      updatedAt: '2026-01-01T00:00:00Z',
      pages: { 1: { page: 1, translatedAt: '2026-01-01T00:00:00Z', blocks: { 'p1-b1': '旧本地译文' } } },
    }),
  )

  try {
    globalThis.localStorage = mockLocalStorage
    globalThis.window = {
      DSHApp: {
        system: {
          async readFile({ path }) {
            const content = diskFiles.get(path)
            return content !== undefined
              ? { ok: true, path, name: path, size: content.length, encoding: 'utf8', content }
              : { ok: false, path, name: path, size: 0, encoding: 'utf8', content: '' }
          },
          async writeFile({ path, content }) {
            diskFiles.set(path, content)
            return { ok: true, path, bytes: content.length }
          },
        },
      },
    }

    // 1. Loading stale disk store clears localStorage and returns empty versioned v3 store
    const invalidated = await loadTranslationStore('paper-abc')
    assert.equal(invalidated.layoutVersion, CURRENT_LAYOUT_VERSION)
    assert.deepEqual(invalidated.pages, {})
    assert.equal(lsMap.has('dsh-paper-reader.trans.v1.paper-abc'), false, 'stale localStorage entry must be cleared')

    // index.json and qa.json MUST remain untouched!
    const index = await loadLibraryIndex()
    const qa = await loadQaHistory('paper-abc')
    assert.equal(index.length, 1)
    assert.equal(index[0].id, 'paper-abc')
    assert.equal(qa.length, 1)
    assert.equal(qa[0].text, 'Explain GRPO')

    // 2. Saving a v3 store stamps layoutVersion on both store & pages and reloads cleanly
    invalidated.pages[1] = {
      page: 1,
      translatedAt: '2026-12-25T00:00:00Z',
      vlmRefined: true,
      blocks: { 'p1-b1': '新版精准译文' },
    }
    await saveTranslationStore(invalidated)

    const savedDisk = JSON.parse(diskFiles.get('library/paper-abc/translations.json'))
    assert.equal(savedDisk.layoutVersion, CURRENT_LAYOUT_VERSION)
    assert.equal(savedDisk.pages['1'].layoutVersion, CURRENT_LAYOUT_VERSION)
    assert.equal(savedDisk.pages['1'].vlmRefined, true)

    const reloaded = await loadTranslationStore('paper-abc')
    assert.equal(reloaded.layoutVersion, CURRENT_LAYOUT_VERSION)
    assert.equal(reloaded.pages[1].blocks['p1-b1'], '新版精准译文')

    // 3. Stale localStorage-only cache (when disk file absent) also invalidates cleanly
    diskFiles.delete('library/paper-abc/translations.json')
    lsMap.set(
      'dsh-paper-reader.trans.v1.paper-abc',
      JSON.stringify({
        paperId: 'paper-abc',
        layoutVersion: 2,
        updatedAt: '2026-01-01T00:00:00Z',
        pages: { 1: { page: 1, translatedAt: '2026-01-01T00:00:00Z', blocks: { 'p1-b1': '旧译文' } } },
      }),
    )
    const fromStaleLs = await loadTranslationStore('paper-abc')
    assert.equal(fromStaleLs.layoutVersion, CURRENT_LAYOUT_VERSION)
    assert.deepEqual(fromStaleLs.pages, {})
    assert.equal(lsMap.has('dsh-paper-reader.trans.v1.paper-abc'), false)
  } finally {
    if (prevWindow === undefined) delete globalThis.window
    else globalThis.window = prevWindow
    if (prevLocalStorage === undefined) delete globalThis.localStorage
    else globalThis.localStorage = prevLocalStorage
  }
})

test('Issue 1 regression: persisting & replaying vlmRefinement produces 100% identical layout across 1st and 2nd visits, and v5 invalidates stale v4 caches', async () => {
  assert.equal(CURRENT_LAYOUT_VERSION, 5)

  const prevWindow = globalThis.window
  const prevLocalStorage = globalThis.localStorage

  const lsMap = new Map()
  const mockLocalStorage = {
    getItem: (k) => (lsMap.has(k) ? lsMap.get(k) : null),
    setItem: (k, v) => lsMap.set(k, String(v)),
    removeItem: (k) => lsMap.delete(k),
  }

  const diskFiles = new Map([
    [
      'library/index.json',
      JSON.stringify([
        {
          id: 'paper-vlm-replay',
          title: 'DeepSeek-R1',
          authors: ['DeepSeek-AI'],
          abstract: 'RL reasoning.',
          source: 'arxiv',
          pdfRelPath: 'library/paper-vlm-replay/paper.pdf',
          pageCount: 22,
          addedAt: '2026-01-01T00:00:00Z',
          lastOpenedAt: '2026-01-01T00:00:00Z',
          lastPage: 3,
        },
      ]),
    ],
    [
      'library/paper-vlm-replay/qa.json',
      JSON.stringify([{ id: 'qa-1', role: 'user', text: 'Table 1 prompt?', createdAt: '2026-01-01T00:00:00Z' }]),
    ],
    // Stale v4 cache that saved `vlmRefined: true` WITHOUT `vlmRefinement`!
    [
      'library/paper-vlm-replay/translations.json',
      JSON.stringify({
        paperId: 'paper-vlm-replay',
        layoutVersion: 4,
        updatedAt: '2026-05-01T00:00:00Z',
        pages: {
          3: {
            page: 3,
            layoutVersion: 4,
            translatedAt: '2026-05-01T00:00:00Z',
            vlmRefined: true,
            blocks: { 'p3-b1': '旧版缺失 refinement 的译文' },
          },
        },
      }),
    ],
  ])

  lsMap.set(
    'dsh-paper-reader.trans.v1.paper-vlm-replay',
    diskFiles.get('library/paper-vlm-replay/translations.json'),
  )

  try {
    globalThis.localStorage = mockLocalStorage
    globalThis.window = {
      DSHApp: {
        system: {
          async readFile({ path }) {
            const content = diskFiles.get(path)
            return content !== undefined
              ? { ok: true, path, name: path, size: content.length, encoding: 'utf8', content }
              : { ok: false, path, name: path, size: 0, encoding: 'utf8', content: '' }
          },
          async writeFile({ path, content }) {
            diskFiles.set(path, content)
            return { ok: true, path, bytes: content.length }
          },
        },
      },
    }

    // 1. Stale v4 cache (lacking vlmRefinement) MUST be invalidated cleanly while preserving index.json & qa.json
    const store1 = await loadTranslationStore('paper-vlm-replay')
    assert.equal(store1.layoutVersion, 5)
    assert.deepEqual(store1.pages, {})
    assert.equal(lsMap.has('dsh-paper-reader.trans.v1.paper-vlm-replay'), false)
    assert.equal((await loadLibraryIndex()).length, 1)
    assert.equal((await loadQaHistory('paper-vlm-replay')).length, 1)

    // 2. Simulate 1st visit on a complex page (like DeepSeek-R1 Page 3 with equations + Table 1 + VLM figure/table/reclassify/merge/drop)
    const W = 595
    const H = 842
    const rawItems = [
      { str: '2.2.1 Reinforcement Learning Algorithm', x: 71, y: 82, width: 220, height: 12, fontSize: 12, fontName: 'Times-Bold' },
      { str: 'In order to save the training costs of RL, we adopt Group Relative Policy Optimization.', x: 71, y: 112, width: 452, height: 11, fontSize: 11, fontName: 'Times-Roman' },
      { str: 'Part 1 of split caption line.', x: 71, y: 240, width: 160, height: 10, fontSize: 10, fontName: 'Times-Roman' },
      { str: 'Part 2 of split caption line.', x: 71, y: 270, width: 160, height: 10, fontSize: 10, fontName: 'Times-Roman' },
      { str: 'Table 1 | Template for DeepSeek-R1-Zero.', x: 71, y: 420, width: 240, height: 10, fontSize: 10, fontName: 'Times-Roman' },
      { str: 'A conversation between User and Assistant. The user asks a question, and the Assistant solves it.', x: 84, y: 450, width: 420, height: 10, fontSize: 10, fontName: 'Times-Roman' },
      { str: 'Stray diagram label inside figure', x: 180, y: 310, width: 140, height: 9, fontSize: 9, fontName: 'Times-Roman' },
      { str: 'Spurious OCR noise token', x: 71, y: 600, width: 120, height: 10, fontSize: 10, fontName: 'Times-Roman' },
    ]
    const emptyGraphics = {
      page: 3,
      width: W,
      height: H,
      primitives: [],
      hrules: [],
      vrules: [],
      boxes: [],
      images: [],
      vectors: [],
      clusters: [],
    }

    const firstVisitRaw = analyzePageLayout(rawItems, W, H, 3, emptyGraphics)
    const part1Block = firstVisitRaw.blocks.find((b) => b.text.includes('Part 1'))
    const part2Block = firstVisitRaw.blocks.find((b) => b.text.includes('Part 2'))
    const tableBodyBlock = firstVisitRaw.blocks.find((b) => b.text.includes('A conversation between User'))
    const noiseBlock = firstVisitRaw.blocks.find((b) => b.text.includes('Spurious OCR noise'))
    const tableCapBlock = firstVisitRaw.blocks.find((b) => b.text.startsWith('Table 1 |'))
    assert.ok(part1Block && part2Block && tableBodyBlock && noiseBlock && tableCapBlock)

    const vlmRefinement = {
      regions: [
        { kind: 'figure', xNorm: 0.12, yNorm: 0.34, wNorm: 0.76, hNorm: 0.12, captionBlockId: tableCapBlock.id },
        { kind: 'table', xNorm: 0.12, yNorm: 0.52, wNorm: 0.76, hNorm: 0.11, captionBlockId: tableCapBlock.id },
      ],
      mergeBlockIds: [[part1Block.id, part2Block.id]],
      reclassify: [
        { blockId: part1Block.id, kind: 'caption', align: 'center' },
        { blockId: tableCapBlock.id, kind: 'caption', align: 'center' },
      ],
      dropBlockIds: [noiseBlock.id],
    }

    const firstVisitRefined = applyVlmLayoutRefinement(firstVisitRaw, vlmRefinement)
    assert.ok(
      firstVisitRefined.nonTextRegions.some((r) => r.id.includes('-vlm-') && r.kind === 'figure'),
      '1st visit should contain VLM-added figure region',
    )
    assert.ok(
      firstVisitRefined.nonTextRegions.some((r) => r.id.includes('-vlm-') && r.kind === 'table'),
      '1st visit should contain VLM-added table region',
    )
    assert.ok(
      !firstVisitRefined.blocks.some((b) => b.id === noiseBlock.id),
      '1st visit should drop noise block',
    )

    // Save v5 translation cache WITH vlmRefinement
    const pageTranslations = {}
    for (const b of firstVisitRefined.blocks) {
      if (b.translatable) pageTranslations[b.id] = `译文:${b.id}`
    }
    store1.pages[3] = {
      page: 3,
      translatedAt: '2026-12-25T12:00:00Z',
      layoutVersion: CURRENT_LAYOUT_VERSION,
      vlmRefined: true,
      vlmRefinement,
      blocks: pageTranslations,
    }
    await saveTranslationStore(store1)

    // 3. Simulate 2nd visit (reopen paper -> loadTranslationStore -> fresh analyzePageLayout -> replay saved vlmRefinement)
    const store2 = await loadTranslationStore('paper-vlm-replay')
    assert.equal(store2.layoutVersion, 5)
    assert.equal(store2.pages[3]?.vlmRefined, true)
    assert.deepEqual(store2.pages[3]?.vlmRefinement, vlmRefinement)

    const secondVisitRaw = analyzePageLayout(rawItems, W, H, 3, emptyGraphics)
    const secondVisitReplayed = applyVlmLayoutRefinement(secondVisitRaw, store2.pages[3]?.vlmRefinement)

    // 100% identical blocks & nonTextRegions across 1st and 2nd visit!
    assert.deepEqual(secondVisitReplayed.blocks, firstVisitRefined.blocks)
    assert.deepEqual(secondVisitReplayed.nonTextRegions, firstVisitRefined.nonTextRegions)

    // Every translatable block on 2nd visit matches its cached translation key 1-to-1!
    for (const b of secondVisitReplayed.blocks) {
      if (b.translatable) {
        assert.equal(store2.pages[3].blocks[b.id], `译文:${b.id}`)
      }
    }
  } finally {
    if (prevWindow === undefined) delete globalThis.window
    else globalThis.window = prevWindow
    if (prevLocalStorage === undefined) delete globalThis.localStorage
    else globalThis.localStorage = prevLocalStorage
  }
})

test('DSH research delegation helpers: prompt prefill, tool/PTC extraction, path formatting & 403 detection', () => {
  assert.equal(formatCompactPath('/Users/alice/Code/repro'), '~/Code/repro')
  assert.equal(formatCompactPath('/Users/alice'), '~')
  assert.equal(formatCompactPath('/tmp/work'), '/tmp/work')

  assert.equal(isDelegationDisabledError(new Error('HTTP 403 DSH_DELEGATION_DISABLED')), true)
  assert.equal(isDelegationDisabledError(new Error('Network timeout')), false)

  const samplePaper = {
    id: 'arxiv-2312-00752-abc',
    title: 'Mamba: Linear-Time Sequence Modeling with Selective State Spaces',
    zhTitle: 'Mamba：基于选择性状态空间的线性时间序列建模',
    authors: ['Albert Gu', 'Tri Dao'],
    abstract: 'Foundation models, now powering most of the exciting applications...',
    summary: '提出基于选择性状态空间的线性复杂度序列模型。',
    arxivId: '2312.00752',
    source: 'arxiv',
    pdfRelPath: 'library/arxiv-2312-00752-abc/paper.pdf',
    pageCount: 32,
    addedAt: '2026-12-25T00:00:00Z',
    lastOpenedAt: '2026-12-25T00:00:00Z',
    lastPage: 4,
  }

  const title = buildDefaultDelegationTitle(samplePaper)
  assert.ok(title.startsWith('复现研究：'))

  const prompt = buildDefaultDelegationPrompt(samplePaper, {
    pdfPath: '/Users/alice/.dsh/app-center/apps/paper-reader/library/arxiv-2312-00752-abc/paper.pdf',
    currentPage: 4,
    attachments: [
      {
        id: 'att-1',
        kind: 'formula',
        page: 4,
        label: '公式 (p.4)',
        text: 'h_t = A h_{t-1} + B x_t',
      },
    ],
  })
  assert.ok(prompt.includes('2312.00752'))
  assert.ok(prompt.includes('/paper.pdf'))
  assert.ok(prompt.includes('公式 (p.4)'))

  // Direct tool result AND nested PTC run_code subCall extraction
  const extracted = extractDelegatedSessionsFromMessages(
    [
      {
        id: 'm1',
        role: 'assistant',
        text: '已为您开启 DSH 复现任务。',
        tools: [
          {
            id: 't1',
            name: 'delegate_to_dsh',
            status: 'done',
            output: JSON.stringify({
              delegated: true,
              sessionId: 'sess-direct-1',
              title: '复现 Mamba 选择性扫描',
              cwd: '/Users/alice/Code/mamba-repro',
              openAction: 'open-dsh-session',
            }),
          },
          {
            id: 't2',
            name: 'run_code',
            status: 'done',
            subCalls: [
              {
                id: 'sc1',
                name: 'delegate_to_dsh',
                status: 'done',
                output: JSON.stringify({
                  delegated: true,
                  sessionId: 'sess-ptc-2',
                  title: '对比实验脚本',
                  cwd: '/Users/alice/Code/mamba-bench',
                  openAction: 'open-dsh-session',
                }),
              },
            ],
          },
        ],
      },
    ],
    samplePaper.id,
  )
  assert.equal(extracted.length, 2)
  assert.equal(extracted[0].sessionId, 'sess-direct-1')
  assert.equal(extracted[1].sessionId, 'sess-ptc-2')

  const merged = mergeDelegatedSessions(
    [
      {
        sessionId: 'sess-direct-1',
        appId: 'paper-reader',
        appName: '论文阅读',
        title: '复现 Mamba 选择性扫描',
        cwd: '/Users/alice/Code/mamba-repro',
        preset: 'ptc',
        running: false,
        createdAt: '2026-12-26T10:00:00Z',
      },
    ],
    extracted,
    [],
    samplePaper.id,
  )
  assert.equal(merged.length, 2)
  const first = merged.find((x) => x.sessionId === 'sess-direct-1')
  assert.equal(first?.running, false, 'persisted live running status should be preserved on merge')
})

test('Hugging Face Papers URLs & strict omnibox import detection (parseArxivIdentifier + isPureArxivImportInput)', () => {
  const hf1 = parseArxivIdentifier('https://huggingface.co/papers/2501.12948')
  assert.ok(hf1)
  assert.equal(hf1.id, '2501.12948')
  assert.equal(hf1.fullId, '2501.12948')
  assert.equal(hf1.pdfUrl, 'https://arxiv.org/pdf/2501.12948.pdf')

  const hf2 = parseArxivIdentifier('https://www.huggingface.co/papers/2312.00752v2?tab=comments')
  assert.ok(hf2)
  assert.equal(hf2.id, '2312.00752')
  assert.equal(hf2.version, 'v2')
  assert.equal(hf2.fullId, '2312.00752v2')

  assert.equal(parseArxivIdentifier('https://huggingface.co/papers'), null)
  assert.equal(parseArxivIdentifier('https://huggingface.co/papers/date/2025-01-20'), null)

  // Strict omnibox routing: pure ID/URL imports vs natural language queries
  assert.ok(isPureArxivImportInput('2501.12948'))
  assert.ok(isPureArxivImportInput('https://huggingface.co/papers/2501.12948'))
  assert.ok(isPureArxivImportInput('https://arxiv.org/abs/1706.03762v7'))
  assert.ok(isPureArxivImportInput('arXiv:2312.00752v2 [cs.LG]'))

  assert.equal(isPureArxivImportInput('2501.12948 总结一下核心公式'), null)
  assert.equal(isPureArxivImportInput('帮我从 huggingface.co/papers 找几篇最新的 Agent 论文加进来'), null)
  assert.equal(isPureArxivImportInput('/hf Agent'), null)
})

test('Composer triggers (# / @ / /) build grouped tags, paper refs, reader quick refs, and slash commands', () => {
  const samplePapers = [
    {
      id: 'p-r1',
      title: 'DeepSeek-R1',
      zhTitle: 'DeepSeek-R1 强化学习推理',
      authors: ['DeepSeek-AI'],
      abstract: 'Pure RL reasoning.',
      summary: '纯 RL 激发推理能力',
      tags: ['Reasoning', 'RL'],
      arxivId: '2501.12948',
      source: 'arxiv',
      pdfRelPath: 'library/p-r1/paper.pdf',
      pageCount: 22,
      addedAt: '',
      lastOpenedAt: '',
      lastPage: 1,
      published: '2025-01-20',
    },
    {
      id: 'p-mamba',
      title: 'Mamba',
      authors: ['Albert Gu'],
      abstract: 'Selective state spaces.',
      tags: ['SSM', 'RL'],
      arxivId: '2312.00752',
      source: 'arxiv',
      pdfRelPath: 'library/p-mamba/paper.pdf',
      pageCount: 32,
      addedAt: '',
      lastOpenedAt: '',
      lastPage: 1,
      published: '2023-12-01',
    },
  ]

  assert.equal(PAPER_DRAG_MIME, 'application/x-dsh-paper-reader-paper')
  assert.ok(PAPER_SLASH_COMMANDS.length >= 8)

  const shelfTriggers = buildPaperComposerTriggers({
    papers: samplePapers,
    context: 'bookshelf',
    attachContextChips: true,
  })
  assert.deepEqual(shelfTriggers.map((t) => t.char), ['#', '@', '/'])
  assert.equal(shelfTriggers[0].items?.[0]?.label, '#RL')
  assert.equal(shelfTriggers[0].items?.[0]?.group, '标签')
  assert.equal(shelfTriggers[1].items?.length, 2)
  assert.equal(shelfTriggers[1].items?.[0]?.chip?.id, 'paper:p-r1')
  assert.ok(shelfTriggers[2].items?.some((it) => it.id === 'cmd-hf' && it.group === '发现与导入'))
  assert.ok(shelfTriggers[2].items?.some((it) => it.id === 'cmd-find-papers'))
  assert.ok(shelfTriggers[2].items?.some((it) => it.id === 'cmd-import-pdf'))
  assert.ok(shelfTriggers[2].items?.some((it) => it.id === 'cmd-compare'))

  let invokedAction = null
  const readerTriggers = buildPaperComposerTriggers({
    papers: samplePapers,
    context: 'reader',
    activePaper: samplePapers[0],
    currentPage: 5,
    attachContextChips: true,
    onSlashAction: (act) => {
      invokedAction = act
      return true
    },
  })
  const atItems = readerTriggers[1].items || []
  assert.ok(atItems.some((it) => it.id === 'ref:current-page:5' && it.group === '当前阅读'))
  assert.ok(atItems.some((it) => it.id === 'ref:outline' && it.group === '当前阅读'))
  const slashItems = readerTriggers[2].items || []
  assert.ok(slashItems.some((it) => it.id === 'cmd-guide' && it.group === '精读与可视化'))
  assert.ok(slashItems.some((it) => it.id === 'cmd-arch'))
  assert.ok(slashItems.some((it) => it.id === 'cmd-formula'))
  assert.ok(slashItems.some((it) => it.id === 'cmd-delegate-dsh'))

  const delegateItem = slashItems.find((it) => it.id === 'cmd-delegate-dsh')
  assert.equal(delegateItem?.insertText, '/复现 ')
  assert.equal(readerTriggers[2].onSelect?.(delegateItem), 'insert')
  assert.equal(invokedAction, null)
})

test('Fast on-demand Q&A preset routing, delta turn-1-only prompt builder, slash expansion, and paper matcher', () => {
  // Preset selection: single-paper Q&A -> 'minimal' (ultra-fast, retains self-runtime tools); global or /hf or /找论文 -> 'ptc'
  assert.equal(selectSessionPreset('paper', '解释这个公式'), 'minimal')
  assert.equal(selectSessionPreset('paper', '/公式'), 'minimal')
  assert.equal(selectSessionPreset('paper', '/hf Agent'), 'ptc')
  assert.equal(selectSessionPreset('paper', '/找论文 diffusion'), 'ptc')
  assert.equal(selectSessionPreset('global', '对比这两篇论文'), 'ptc')

  // Page reference extractor detects Chinese & English page references
  assert.deepEqual(extractMentionedPages('第 5 页和 p.8 讲了什么？', 15, 1), [5, 8])
  assert.deepEqual(extractMentionedPages('看看第3-4页', 15, 1), [3, 4])
  assert.deepEqual(extractMentionedPages('第 99 页', 15, 1), [])

  const paper = {
    id: 'p-test',
    title: 'Attention Is All You Need',
    zhTitle: '注意力就是你所需要的一切',
    authors: ['Ashish Vaswani'],
    abstract: 'A'.repeat(900),
    summary: 'Transformer 架构奠基论文',
    highlights: ['自注意力替代 RNN/CNN'],
    arxivId: '1706.03762',
    source: 'arxiv',
    pdfRelPath: 'library/p-test/paper.pdf',
    pageCount: 15,
    addedAt: '',
    lastOpenedAt: '',
    lastPage: 3,
  }

  // Turn 1: injects concise anti-bloat rules + authors + summary + short abstract (<=600 chars) + page 1 excerpt + page text (<=3200), ZERO 本地 PDF 路径
  const t1 = buildPaperQaPrompt({
    paper,
    currentPage: 3,
    isFirstTurn: true,
    lastInjectedPage: null,
    question: '多头注意力为什么除以 sqrt(d_k)？',
    pageText: 'B'.repeat(5000),
    firstPageText: 'Attention Is All You Need — Ashish Vaswani, Noam Shazeer',
  })
  assert.equal(t1.injectedPage, 3)
  assert.ok(t1.prompt.includes('不要**调用 Python/Shell 工具'))
  assert.ok(t1.prompt.includes('仅当**用户明确要求画图/导读/可视化'))
  assert.ok(t1.prompt.includes('作者：Ashish Vaswani'))
  assert.ok(t1.prompt.includes('核心摘要：Transformer 架构奠基论文'))
  assert.ok(t1.prompt.includes('【第 1 页首页信息摘录】'))
  assert.ok(!t1.prompt.includes('本地 PDF 路径'), 'normal Q&A must NOT inject local PDF path')
  assert.ok(!t1.prompt.includes('A'.repeat(650)), 'abstract must be capped at <= 600 chars')
  assert.ok(!t1.prompt.includes('B'.repeat(3300)), 'page text must be capped at <= 3200 chars')

  // Turn 2 on SAME page without attachments: zero repeated rules/abstract/page text!
  const t2Same = buildPaperQaPrompt({
    paper,
    currentPage: 3,
    isFirstTurn: false,
    lastInjectedPage: 3,
    question: '能举个具体数值例子吗？',
    pageText: 'B'.repeat(5000),
  })
  assert.equal(t2Same.prompt, '能举个具体数值例子吗？')
  assert.equal(t2Same.injectedPage, 3)

  // Turn 3 on DIFFERENT page: injects ONLY the new page text + question
  const t3NewPage = buildPaperQaPrompt({
    paper,
    currentPage: 5,
    isFirstTurn: false,
    lastInjectedPage: 3,
    question: '第 5 页的残差连接怎么做的？',
    pageText: 'Page 5 content here',
  })
  assert.equal(t3NewPage.injectedPage, 5)
  assert.ok(t3NewPage.prompt.includes('【第 5 页文本】'))
  assert.ok(!t3NewPage.prompt.includes('【论文信息】'))

  // Quick explain from floating popover: tight targeted prompt with zero tool calls
  const explainRes = buildPaperQaPrompt({
    paper,
    currentPage: 3,
    isFirstTurn: false,
    lastInjectedPage: 3,
    question: '请解析我选中的内容',
    attachments: [{ id: 'sel-1', kind: 'selection', page: 3, label: '第 3 页选区', text: 'Scaled Dot-Product Attention' }],
    isQuickExplain: true,
  })
  assert.ok(explainRes.prompt.includes('Scaled Dot-Product Attention'))
  assert.ok(explainRes.prompt.includes('不要调用外部工具'))

  // Global bookshelf prompt teaches paper_reader_* tools
  const globalP = buildGlobalBookshelfPrompt({
    papers: [paper],
    isFirstTurn: true,
    question: '找几篇最新的 Agent 论文加进来',
  })
  assert.ok(globalP.includes('paper_reader_discover_papers'))
  assert.ok(globalP.includes('paper_reader_add_paper'))
  assert.ok(globalP.includes('1706.03762'))

  // Slash command expansion & paper lookup (Agentic /复现 & /交给DSH)
  assert.equal(expandPaperSlashCommand('/导入', { mode: 'bookshelf' }).importPdf, true)
  const reproExpanded = expandPaperSlashCommand('/交给DSH 复现实验', { mode: 'reader' })
  assert.ok(reproExpanded.text.includes('delegate_to_dsh'))
  assert.ok(reproExpanded.text.includes('确认'))
  const reproShort = expandPaperSlashCommand('/复现', { mode: 'reader' })
  assert.ok(reproShort.text.includes('delegate_to_dsh'))
  assert.equal(expandPaperSlashCommand('/导读', { mode: 'reader' }).includeOutline, true)
  assert.ok(expandPaperSlashCommand('/hf Agent', { mode: 'global' }).text.includes('paper_reader_discover_papers'))

  // Ensure manual non-agentic delegation button & drawer are completely removed from VisualQaSidebar
  const qaSidebarSrc = readFileSync(join(ROOT, 'src/VisualQaSidebar.tsx'), 'utf8')
  assert.equal(qaSidebarSrc.includes('pr-delegate-sheet'), false, 'Manual delegation modal must be removed')
  assert.equal(qaSidebarSrc.includes('交给 DSH 复现/研究'), false, 'Manual delegation composer button must be removed')
  assert.equal(qaSidebarSrc.includes('开启 DSH 研究会话'), false, 'Manual delegation form submit must be removed')

  // Verify real LLM recommendation engine (`recommendations.ts`) parsing, fallbacks & zero-session contract
  const parsedInPaper = parseInPaperRecommendationsResponse(
    {
      recommendations: [
        {
          category: '核心原理',
          icon: 'sparkles',
          title: '多头自注意力机制拆解',
          description: '讲透缩放点积注意力的梯度稳定机制',
          prompt: '请拆解多头自注意力公式与缩放因子意义',
          actionKind: 'qa',
        },
        {
          category: '代码复现',
          icon: 'code',
          title: '复现最小 Transformer Block',
          description: '确认复现范围与工作目录后委派 DSH 实现',
          prompt: '/复现 实现最小可运行 Transformer Block',
          actionKind: 'delegate',
        },
      ],
    },
    'p-test',
  )
  assert.equal(parsedInPaper.length, 2)
  assert.equal(parsedInPaper[1].actionKind, 'delegate')

  const parsedShelf = parseBookshelfRecommendationsResponse({
    recommendations: [
      {
        topic: '架构演进',
        title: 'Mamba: Linear-Time Sequence Modeling',
        zhTitle: 'Mamba：选择性状态空间线性建模',
        arxivId: '2312.00752',
        year: '2023',
        rationale: '与书架中的 Transformer 形成线性复杂度架构对比。',
        tags: ['SSM', 'Efficiency'],
      },
    ],
  })
  assert.equal(parsedShelf.length, 1)
  assert.equal(parsedShelf[0].arxivId, '2312.00752')
  assert.ok(buildFallbackInPaperRecommendations(paper, 3).some((r) => r.actionKind === 'delegate'))
  assert.ok(buildFallbackBookshelfRecommendations([paper]).length >= 3)

  assert.equal(findMatchingPaper([paper], { arxivId: 'https://huggingface.co/papers/1706.03762' })?.id, 'p-test')
  assert.equal(findMatchingPaper([paper], { title: '注意力就是你所需要的一切' })?.id, 'p-test')

  // Static UI invariants: unified selection popover buttons & openPaper capability handler
  const pdfLayoutSrc = readFileSync(join(ROOT, 'src/pdf-layout.ts'), 'utf8')
  const regionCaptureSrc = readFileSync(join(ROOT, 'src/region-capture.ts'), 'utf8')
  const mainSrc = readFileSync(join(ROOT, 'src/main.tsx'), 'utf8')
  for (const [label, src] of [['pdf-layout.ts', pdfLayoutSrc], ['region-capture.ts', regionCaptureSrc]]) {
    assert.ok(src.includes('添加到对话'), `${label} must have 添加到对话 popover button`)
    assert.ok(src.includes('>解析<'), `${label} must have 解析 popover button`)
    assert.ok(src.includes('>复制<'), `${label} must have 复制 popover button`)
  }
  assert.ok(mainSrc.includes("registerHandler") && mainSrc.includes("'openPaper'"), 'main.tsx must register openPaper ui-rpc handler')
})

test('DeepSeek Official OCR: scanned/garbled detection, rich-layout Markdown blocks, document-level coalescing & persistent cache', async () => {
  // 1. Clean born-digital page needs ZERO OCR
  const cleanLayout = {
    width: 612,
    height: 792,
    blocks: [
      {
        id: 'p1-b1',
        page: 1,
        column: 0,
        kind: 'paragraph',
        x: 54,
        y: 120,
        width: 500,
        height: 40,
        columnLeft: 54,
        columnWidth: 500,
        fontSize: 10,
        lineHeight: 14,
        text: 'We introduce a clean born-digital transformer architecture that achieves strong accuracy on standard benchmarks across multiple languages.',
        mathRatio: 0,
        translatable: true,
        lineCount: 2,
      },
    ],
  }
  const cleanQ = assessPdfTextQuality([], cleanLayout)
  assert.equal(cleanQ.needsOcr, false)

  // 2. Empty / scanned page triggers OCR
  const scannedQ = assessPdfTextQuality([], { width: 612, height: 792, blocks: [] })
  assert.equal(scannedQ.needsOcr, true)
  assert.equal(scannedQ.isSparse, true)
  assert.equal(isDocumentLikelyScanned([scannedQ]), true)
  assert.equal(isDocumentLikelyScanned([cleanQ, cleanQ]), false)

  // 3. Garbled CMap / (cid:N) page triggers OCR
  const garbledQ = assessPdfTextQuality([], {
    width: 612,
    height: 792,
    blocks: [
      {
        ...cleanLayout.blocks[0],
        text: '(cid:12)(cid:45)(cid:89)(cid:90)(cid:101)(cid:102) \uFFFD\uFFFD\uFFFD\uFFFD\uFFFD abc',
      },
    ],
  })
  assert.equal(garbledQ.needsOcr, true)
  assert.equal(garbledQ.isGarbled, true)

  // 4. Rich-layout Markdown -> structured PageLayout blocks (title, heading, paragraph, display formula, table, caption)
  const ocrMd = [
    '# DeepSeek-OCR Paper Title',
    '',
    '## 1 Introduction',
    '',
    'This is a scanned paragraph with inline math $O(n)$.',
    '',
    '$$E = mc^2$$',
    '',
    '| Model | Score |',
    '| --- | --- |',
    '| Baseline | 81.2 |',
    '| Ours | 94.5 |',
    '',
    'Figure 1: Architecture overview.',
  ].join('\n')

  const ocrLayout = buildLayoutFromOcrText(ocrMd, 1, 612, 792)
  assert.equal(ocrLayout.ocrSourced, true)
  assert.equal(ocrLayout.blocks.some((b) => b.kind === 'title'), true)
  assert.equal(ocrLayout.blocks.some((b) => b.kind === 'heading'), true)
  assert.equal(ocrLayout.blocks.some((b) => b.kind === 'paragraph'), true)
  assert.equal(ocrLayout.blocks.some((b) => b.kind === 'formula' && b.text.includes('mc^2')), true)
  assert.equal(ocrLayout.blocks.some((b) => b.kind === 'table' && b.text.includes('94.5')), true)
  assert.equal(ocrLayout.blocks.some((b) => b.kind === 'caption'), true)

  // 5. normalizeOcrPages handles both 0-based and 1-based page indices
  const zeroBased = normalizeOcrPages({
    ok: true,
    purpose: 'rich_layout_recognition',
    pageCount: 2,
    pages: [
      { index: 0, text: 'Page one text' },
      { index: 1, text: 'Page two text' },
    ],
    fullText: 'Page one text\nPage two text',
  })
  assert.equal(zeroBased.get(1)?.text, 'Page one text')
  assert.equal(zeroBased.get(2)?.text, 'Page two text')

  const oneBased = normalizeOcrPages({
    ok: true,
    purpose: 'rich_layout_recognition',
    pageCount: 2,
    pages: [
      { index: 1, text: 'First page' },
      { index: 2, text: 'Second page' },
    ],
    fullText: 'First page\nSecond page',
  })
  assert.equal(oneBased.get(1)?.text, 'First page')
  assert.equal(oneBased.get(2)?.text, 'Second page')

  // 6. Document-level OCR coalescing, disk cache persistence, and graceful unavailable fallback
  const prevWindow = globalThis.window
  const prevLocalStorage = globalThis.localStorage
  const lsMap = new Map()
  const diskFiles = new Map()
  try {
    resetOcrCapabilityCache()
    globalThis.localStorage = {
      getItem: (k) => (lsMap.has(k) ? lsMap.get(k) : null),
      setItem: (k, v) => lsMap.set(k, String(v)),
      removeItem: (k) => lsMap.delete(k),
    }

    let ocrCalls = 0
    globalThis.window = {
      DSHApp: {
        ocr: {
          async recognize(opts) {
            ocrCalls += 1
            assert.equal(opts.purpose, 'rich_layout_recognition')
            return {
              ok: true,
              purpose: 'rich_layout_recognition',
              pageCount: 2,
              pages: [
                { index: 0, text: '# Scanned Page 1\nHello scanned world.' },
                { index: 1, text: '## Page 2\nSecond page OCR content.' },
              ],
              fullText: '# Scanned Page 1',
            }
          },
        },
        system: {
          async readFile({ path }) {
            const content = diskFiles.get(path)
            return content !== undefined
              ? { ok: true, path, name: path, size: content.length, encoding: 'utf8', content }
              : { ok: false, path, name: path, size: 0, encoding: 'utf8', content: '' }
          },
          async writeFile({ path, content }) {
            diskFiles.set(path, content)
            return { ok: true, path, bytes: content.length }
          },
        },
      },
    }

    // Two concurrent document OCR requests coalesce into 1 API call!
    const [docRes1, docRes2] = await Promise.all([
      recognizeDocumentWithOcr({ paperId: 'scan-1', filePath: 'library/scan-1/paper.pdf' }),
      recognizeDocumentWithOcr({ paperId: 'scan-1', filePath: 'library/scan-1/paper.pdf' }),
    ])
    assert.equal(ocrCalls, 1, 'concurrent document OCR calls must coalesce into 1 call')
    assert.equal(getOcrCapabilityState(), 'supported')
    assert.equal(docRes1?.size, 2)
    assert.equal(docRes2?.get(2)?.text, '## Page 2\nSecond page OCR content.')

    // Persist & reload OCR cache (never re-runs on revisit)
    const cache = await loadOcrCache('scan-1')
    cache.documentScanned = true
    cache.documentRecognizedAt = new Date().toISOString()
    cache.pages[1] = {
      page: 1,
      text: docRes1.get(1).text,
      source: 'document',
      purpose: 'rich_layout_recognition',
      recognizedAt: cache.documentRecognizedAt,
    }
    await saveOcrCache(cache)
    const reloaded = await loadOcrCache('scan-1')
    assert.equal(reloaded.documentScanned, true)
    assert.equal(reloaded.pages[1]?.text, '# Scanned Page 1\nHello scanned world.')

    // Non-DeepSeek / missing credential error marks OCR unsupported and skips future calls in 0ms
    resetOcrCapabilityCache()
    let failCalls = 0
    globalThis.window = {
      DSHApp: {
        ocr: {
          async recognize() {
            failCalls += 1
            const err = new Error('DeepSeek API key is not configured')
            err.code = 'MISSING_CREDENTIAL'
            err.status = 503
            throw err
          },
        },
      },
    }
    const unavailable1 = await recognizePageWithOcr({
      paperId: 'p-1',
      page: 1,
      dataUrl: 'data:image/jpeg;base64,/9j/4AAQ',
    })
    assert.equal(unavailable1, null)
    assert.equal(getOcrCapabilityState(), 'unsupported')
    const unavailable2 = await recognizePageWithOcr({
      paperId: 'p-1',
      page: 2,
      dataUrl: 'data:image/jpeg;base64,/9j/4AAQ',
    })
    assert.equal(unavailable2, null)
    assert.equal(failCalls, 1, 'cached unsupported OCR must skip subsequent calls with 0 requests')
  } finally {
    resetOcrCapabilityCache()
    if (prevWindow === undefined) delete globalThis.window
    else globalThis.window = prevWindow
    if (prevLocalStorage === undefined) delete globalThis.localStorage
    else globalThis.localStorage = prevLocalStorage
  }
})

test('Strict TRANSLATION_JSON_SCHEMA, targetLanguage support, VLM per-page error cache, settings wiring & stream tracker invariants', async () => {
  // 1. Strict JSON Schema compatibility (no conflicting additionalProperties object map!)
  assert.equal(TRANSLATION_JSON_SCHEMA.strict, true)
  const rootSchema = TRANSLATION_JSON_SCHEMA.schema
  assert.equal(rootSchema.additionalProperties, false)
  assert.equal(rootSchema.properties.translations.type, 'array')
  assert.equal(rootSchema.properties.translations.items.additionalProperties, false)
  assert.deepEqual(rootSchema.properties.translations.items.required, ['id', 'text'])

  // 2. Both new array format AND legacy object map format parse cleanly
  const arrParsed = parseTranslationResponse(
    JSON.stringify({ translations: [{ id: 'p1-b1', text: '数组格式译文' }] }),
  )
  assert.equal(arrParsed['p1-b1'], '数组格式译文')

  const prevWindow = globalThis.window
  try {
    let seenPrompt = ''
    globalThis.window = {
      DSHApp: {
        llm: {
          async complete(opts) {
            seenPrompt = `${opts.system}\n${opts.prompt}`
            return {
              ok: true,
              text: '',
              parsedJson: {
                translations: [{ id: 'p1-b1', text: '日本語の翻訳テキスト' }],
              },
            }
          },
        },
      },
    }
    const jaBlocks = [
      {
        id: 'p1-b1',
        page: 1,
        column: 0,
        kind: 'paragraph',
        x: 70,
        y: 100,
        width: 400,
        height: 14,
        columnLeft: 70,
        columnWidth: 400,
        fontSize: 11,
        lineHeight: 14,
        text: 'Attention mechanisms improve sequence modeling.',
        mathRatio: 0,
        translatable: true,
        lineCount: 1,
      },
    ]
    const jaRes = await translatePageBlocksPureLlm('Test Paper', 1, jaBlocks, undefined, 'ja')
    assert.equal(jaRes['p1-b1'], '日本語の翻訳テキスト')
    assert.ok(seenPrompt.includes('日本語'), 'targetLanguage="ja" must be forwarded into translation prompt')

    // 3. VLM per-page transient failure cache prevents retry spam on revisit while keeping capability unknown
    resetVlmCapabilityCache()
    let vlmCalls = 0
    globalThis.window = {
      DSHApp: {
        llm: {
          async complete() {
            vlmCalls += 1
            throw new Error('502 Bad Gateway')
          },
        },
      },
    }
    const dummyLayout = {
      page: 4,
      width: 600,
      height: 800,
      columnCount: 1,
      columnBounds: { full: { left: 70, right: 530, width: 460 }, col0: { left: 70, right: 530, width: 460 } },
      medianFontSize: 11,
      blocks: jaBlocks,
      nonTextRegions: [],
    }
    const v1 = await refinePageLayoutWithVlmDetailed({
      page: 4,
      paperTitle: 'Retry Guard Paper',
      layout: dummyLayout,
      pageImageDataUrl: 'data:image/jpeg;base64,/9j/4AAQ',
    })
    const v2 = await refinePageLayoutWithVlmDetailed({
      page: 4,
      paperTitle: 'Retry Guard Paper',
      layout: dummyLayout,
      pageImageDataUrl: 'data:image/jpeg;base64,/9j/4AAQ',
    })
    assert.equal(v1.status, 'error')
    assert.equal(v2.status, 'error')
    assert.equal(vlmCalls, 1, 'revisiting a failed page in the same session must NOT spam VLM retries')
    assert.equal(getVlmCapabilityState(), 'unknown')

    // 4. Settings normalizer, loader, subscriber & custom libraryDir wiring
    assert.deepEqual(normalizePaperReaderSettings(null), DEFAULT_PAPER_READER_SETTINGS)
    const norm = normalizePaperReaderSettings({
      libraryDir: '/Users/alice/Papers/',
      targetLanguage: 'zh-TW',
      translateConcurrency: 99,
      autoSummarize: false,
    })
    assert.equal(norm.libraryDir, '/Users/alice/Papers')
    assert.equal(norm.targetLanguage, 'zh-TW')
    assert.equal(norm.translateConcurrency, 6)
    assert.equal(norm.autoSummarize, false)

    let settingsListener = null
    globalThis.window = {
      DSHApp: {
        settings: {
          async get() {
            return { targetLanguage: 'en', translateConcurrency: 2, autoSummarize: false, libraryDir: '/tmp/my-papers' }
          },
          onChange(cb) {
            settingsListener = cb
            return () => {
              settingsListener = null
            }
          },
        },
      },
    }
    const loadedSettings = await loadPaperReaderSettings()
    assert.equal(loadedSettings.targetLanguage, 'en')
    assert.equal(loadedSettings.translateConcurrency, 2)
    assert.equal(loadedSettings.autoSummarize, false)
    assert.equal(loadedSettings.libraryDir, '/tmp/my-papers')

    let receivedChange = null
    const unsub = subscribePaperReaderSettings((next, keys) => {
      receivedChange = { next, keys }
    })
    settingsListener?.({ targetLanguage: 'ja', translateConcurrency: 4 }, { changedKeys: ['targetLanguage'] })
    assert.equal(receivedChange?.next.targetLanguage, 'ja')
    assert.deepEqual(receivedChange?.keys, ['targetLanguage'])
    unsub()

    setCustomLibraryDir('/tmp/my-papers')
    assert.equal(getCustomLibraryDir(), '/tmp/my-papers')
    assert.equal(
      await resolvePaperPdfFilePath({ id: 'p1', pdfRelPath: 'library/p1/paper.pdf' }),
      '/tmp/my-papers/p1/paper.pdf',
    )
    setCustomLibraryDir('')
  } finally {
    resetVlmCapabilityCache()
    setCustomLibraryDir('')
    if (prevWindow === undefined) delete globalThis.window
    else globalThis.window = prevWindow
  }

  // 5. Static architectural invariants
  const qaSrc = readFileSync(join(ROOT, 'src/VisualQaSidebar.tsx'), 'utf8')
  const pdfLayoutSrc = readFileSync(join(ROOT, 'src/pdf-layout.ts'), 'utf8')
  const ocrSrc = readFileSync(join(ROOT, 'src/ocr.ts'), 'utf8')
  const mainSrc = readFileSync(join(ROOT, 'src/main.tsx'), 'utf8')
  assert.ok(qaSrc.includes('createBridgeStreamTracker'), 'VisualQaSidebar.tsx must use createBridgeStreamTracker')
  assert.ok(pdfLayoutSrc.includes('reportTranslationErrorToast'), 'pdf-layout.ts must deduplicate translation error toasts')
  assert.ok(!ocrSrc.replace(/\/\*[\s\S]*?\*\//g, '').includes('DSHApp.agent'), 'ocr.ts must never touch DSHApp.agent')
  assert.ok(mainSrc.includes('loadPaperReaderSettings'), 'main.tsx must wire DSHApp.settings via loadPaperReaderSettings')
})

test('Audit regressions: LLM batching & input bounds, import-progress queue, localStorage quota protection, and drag-drop cleanup', async () => {
  // 1. Oversized page blocks split into bounded LLM batches with explicit maxTokens and per-block truncation
  const makeBlk = (idx, text) => ({
    id: `p1-b${idx}`,
    page: 1,
    column: 0,
    kind: 'paragraph',
    x: 70,
    y: 80 + idx * 14,
    width: 440,
    height: 14,
    columnLeft: 70,
    columnWidth: 440,
    fontSize: 10,
    lineHeight: 14,
    text,
    mathRatio: 0,
    translatable: true,
    lineCount: 1,
  })
  const manyBlocks = Array.from({ length: MAX_TRANSLATION_BATCH_BLOCKS + 5 }, (_, i) =>
    makeBlk(i + 1, i === 0 ? 'X'.repeat(MAX_TRANSLATION_BLOCK_CHARS + 500) : `Sentence ${i + 1} content.`),
  )
  const chunks = chunkTranslationBlocks(manyBlocks)
  assert.equal(chunks.length, 2, 'pages exceeding batch limit must split cleanly into 2 bounded LLM calls')
  assert.equal(chunks[0].length, MAX_TRANSLATION_BATCH_BLOCKS)
  assert.equal(chunks[1].length, 5)

  const prevWindow = globalThis.window
  const prevLocalStorage = globalThis.localStorage
  try {
    const seenCalls = []
    globalThis.window = {
      DSHApp: {
        llm: {
          async complete(opts) {
            seenCalls.push(opts)
            const match = opts.prompt.match(/待翻译块 JSON：\n([\s\S]+)$/)
            const arr = match ? JSON.parse(match[1]) : []
            return {
              ok: true,
              text: '',
              parsedJson: {
                translations: arr.map((b) => ({ id: b.id, text: `译:${b.id}` })),
              },
            }
          },
        },
      },
    }
    const resMap = await translatePageBlocksPureLlm('T'.repeat(400), 1, manyBlocks)
    assert.equal(seenCalls.length, 2)
    assert.equal(seenCalls[0].maxTokens, 4096)
    assert.equal(Object.keys(resMap).length, manyBlocks.length)
    assert.ok(!seenCalls[0].prompt.includes('X'.repeat(MAX_TRANSLATION_BLOCK_CHARS + 10)), 'block text must be capped')
    assert.ok(!seenCalls[0].prompt.includes('T'.repeat(250)), 'paperTitle must be capped')

    // 2. Disk FS authoritative: saveOcrCache & saveTranslationStore must NOT bloat localStorage when disk write succeeds
    const lsMap = new Map()
    const diskMap = new Map()
    globalThis.localStorage = {
      getItem: (k) => (lsMap.has(k) ? lsMap.get(k) : null),
      setItem: (k, v) => lsMap.set(k, String(v)),
      removeItem: (k) => lsMap.delete(k),
    }
    lsMap.set('dsh-paper-reader.ocr.v1.p-disk', '{"stale":true}')
    lsMap.set('dsh-paper-reader.trans.v1.p-disk', '{"stale":true}')
    globalThis.window = {
      DSHApp: {
        system: {
          async readFile({ path }) {
            const content = diskMap.get(path)
            return content !== undefined
              ? { ok: true, path, name: path, size: content.length, encoding: 'utf8', content }
              : { ok: false, path, name: path, size: 0, encoding: 'utf8', content: '' }
          },
          async writeFile({ path, content }) {
            diskMap.set(path, content)
            return { ok: true, path, bytes: content.length }
          },
        },
      },
    }
    await saveOcrCache({
      paperId: 'p-disk',
      version: 1,
      updatedAt: '',
      pages: {
        1: { page: 1, text: 'OCR page text', source: 'page', purpose: 'rich_layout_recognition', recognizedAt: '' },
      },
    })
    await saveTranslationStore({
      paperId: 'p-disk',
      updatedAt: '',
      pages: {
        1: { page: 1, translatedAt: '', blocks: { b1: '中文译文' } },
      },
    })
    assert.equal(lsMap.has('dsh-paper-reader.ocr.v1.p-disk'), false, 'stale OCR cache must be evicted from localStorage once written to disk')
    assert.equal(lsMap.has('dsh-paper-reader.trans.v1.p-disk'), false, 'stale translation cache must be evicted from localStorage once written to disk')
    const reloadedTrans = await loadTranslationStore('p-disk')
    assert.equal(reloadedTrans.pages[1]?.blocks.b1, '中文译文')
  } finally {
    if (prevWindow === undefined) delete globalThis.window
    else globalThis.window = prevWindow
    if (prevLocalStorage === undefined) delete globalThis.localStorage
    else globalThis.localStorage = prevLocalStorage
  }

  // 3. Step-by-step import progress helpers
  let tasks = []
  tasks = upsertImportTask(tasks, {
    taskId: 't1',
    kind: 'arxiv',
    label: 'arXiv:2501.12948',
    stage: 'fetching-meta',
    detail: '正在查询元数据…',
    updatedAt: 1,
  })
  assert.equal(getActiveImportCount(tasks), 1)
  assert.equal(formatImportStageLabel('downloading-pdf'), '下载 PDF')
  const midProg = computeImportStepProgress('arxiv', 'downloading-pdf')
  assert.equal(midProg.step, 2)
  assert.equal(midProg.totalSteps, 4)
  tasks = patchImportTask(tasks, 't1', { paperId: 'p-r1', stage: 'summarizing', detail: '提炼摘要中…' })
  tasks = patchImportTaskByPaperId(tasks, 'p-r1', { stage: 'done', detail: '完成' })
  assert.equal(getActiveImportCount(tasks), 0)
  assert.equal(computeImportStepProgress('arxiv', 'done').ratio, 1)
  assert.equal(clearFinishedImportTasks(tasks).length, 0)
  assert.equal(dismissImportTask(tasks, 't1').length, 0)

  // 4. Static regression guards: no stuck drag-drop overlay (no stopPropagation on Hero file drop + dragend/blur cleanup)
  const bookshelfSrc = readFileSync(join(ROOT, 'src/BookshelfView.tsx'), 'utf8')
  const mainSrc = readFileSync(join(ROOT, 'src/main.tsx'), 'utf8')
  const qaSrc = readFileSync(join(ROOT, 'src/VisualQaSidebar.tsx'), 'utf8')
  assert.ok(bookshelfSrc.includes('__prHandled'), 'BookshelfView must mark handled file drops without blocking overlay reset')
  assert.ok(bookshelfSrc.includes("addEventListener('dragend'"), 'BookshelfView must clear drag highlight on dragend')
  assert.ok(mainSrc.includes("addEventListener('dragend'") && mainSrc.includes("addEventListener('blur'"), 'main.tsx must reset drop overlay on dragend/blur')
  assert.ok(qaSrc.includes("addEventListener('dragend'") && qaSrc.includes("addEventListener('blur'"), 'VisualQaSidebar must clear drag highlight on dragend/blur')
})
