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
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')

const { parseArxivIdentifier, parseArxivAtomXml } = await import(join(ROOT, 'src', 'arxiv.ts'))
const {
  analyzePageLayout,
  estimateMathRatio,
  hasEnglishConditionProse,
  matchSemanticRegions,
  resolveVerticalOverlaps,
} = await import(join(ROOT, 'src', 'layout-engine.ts'))
const {
  collectBookshelfTags,
  computeUniformScale,
  filterBookshelfPapers,
  generatePaperMetadataPureLlm,
  parseTranslationResponse,
  renderTranslatedBlockHtml,
  translatePageBlocksPureLlm,
} = await import(join(ROOT, 'src', 'pure-llm.ts'))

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

test('offline vendor assets, app.json v2 (2.1.0), GenUI embed, ResizablePanel, and zero dsh-visual-chat imports', () => {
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
  assert.equal(manifest.version, '2.1.0')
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
