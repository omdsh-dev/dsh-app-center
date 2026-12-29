#!/usr/bin/env node
/**
 * Comprehensive offline unit tests for Paper Reader exposed capabilities & headless handlers.
 *
 * Run:
 *   node --test builtin-apps/paper-reader/scripts/test-capabilities.mjs
 */
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { after, before, describe, it } from 'node:test'
import { fileURLToPath } from 'node:url'
import { buildSelfRuntimeToolName, normalizeProvidesConfig } from '../../../../../src/shared/types.ts'

const __dirname = dirname(fileURLToPath(import.meta.url))
const APP_ROOT = resolve(__dirname, '..')
const REPO_ROOT = resolve(APP_ROOT, '../../../..')

const HANDLERS = {
  searchPapers: join(APP_ROOT, 'handlers/search-papers.mjs'),
  getPaperDetails: join(APP_ROOT, 'handlers/get-paper-details.mjs'),
  addPaper: join(APP_ROOT, 'handlers/add-paper.mjs'),
  discoverPapers: join(APP_ROOT, 'handlers/discover-papers.mjs'),
}

const SAMPLE_PDF_BYTES = Buffer.from(
  '%PDF-1.4\n1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj\n2 0 obj << /Type /Pages /Kids [] /Count 0 >> endobj\ntrailer << /Root 1 0 R >>\n%%EOF\n',
  'utf8',
)

const ARXIV_XML_2501 = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <entry>
    <id>http://arxiv.org/abs/2501.12948v1</id>
    <updated>2025-01-22T18:00:00Z</updated>
    <published>2025-01-22T18:00:00Z</published>
    <title>DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via
      Reinforcement Learning</title>
    <summary>We introduce our first-generation reasoning models, DeepSeek-R1-Zero and DeepSeek-R1.</summary>
    <author><name>DeepSeek-AI</name></author>
    <author><name>Daya Guo</name></author>
    <link title="pdf" href="http://arxiv.org/pdf/2501.12948v1" rel="related" type="application/pdf"/>
    <category term="cs.CL"/>
    <category term="cs.AI"/>
  </entry>
</feed>`

const ARXIV_XML_LEGACY = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <entry>
    <id>http://arxiv.org/abs/hep-th/9901001v2</id>
    <updated>1999-01-05T12:00:00Z</updated>
    <published>1999-01-01T00:00:00Z</published>
    <title>Legacy String Theory Paper</title>
    <summary>A classic legacy arXiv identifier paper.</summary>
    <author><name>Edward Witten</name></author>
    <category term="hep-th"/>
  </entry>
</feed>`

const ARXIV_SEARCH_XML = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <entry>
    <id>http://arxiv.org/abs/2501.12948v1</id>
    <published>2025-01-22T18:00:00Z</published>
    <title>DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning</title>
    <summary>Reasoning via pure RL without SFT warmup.</summary>
    <author><name>DeepSeek-AI</name></author>
    <category term="cs.CL"/>
  </entry>
  <entry>
    <id>http://arxiv.org/abs/2502.09999v1</id>
    <published>2025-02-15T10:00:00Z</published>
    <title>Sparse Test-Time Reasoning Agents</title>
    <summary>Test-time compute scaling for multi-step reasoning agents.</summary>
    <author><name>Alice Zhang</name></author>
    <author><name>Bob Chen</name></author>
    <category term="cs.AI"/>
  </entry>
</feed>`

const HF_DAILY_PAPERS = [
  {
    paper: {
      id: '2501.12948',
      title: 'DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning',
      summary: 'HF daily top paper on RL reasoning models.',
      publishedAt: '2025-01-22T00:00:00.000Z',
      upvotes: 512,
      authors: [{ name: 'DeepSeek-AI' }, { user: { fullname: 'Daya Guo' } }],
    },
  },
  {
    paper: {
      id: '2502.01111',
      title: 'Vision-Language Diffusion Transformers',
      summary: 'High-resolution multimodal generation with diffusion transformers.',
      publishedAt: '2025-02-01T00:00:00.000Z',
      upvotes: 188,
      authors: [{ name: 'Carol Lin' }],
    },
  },
  {
    paper: {
      id: '2502.02222',
      title: 'Efficient Sparse Attention for Long-Context Reasoning',
      summary: 'Native sparse attention accelerates long-context reasoning models.',
      publishedAt: '2025-02-03T00:00:00.000Z',
      upvotes: 310,
      authors: [{ name: 'David Wang' }],
    },
  },
]

function invokeHandler(handlerPath, payload) {
  return new Promise((resolvePromise, rejectPromise) => {
    const child = spawn(process.execPath, [handlerPath], {
      cwd: APP_ROOT,
      stdio: ['pipe', 'pipe', 'pipe'],
    })
    let stdout = ''
    let stderr = ''
    child.stdout.on('data', (chunk) => {
      stdout += chunk.toString('utf8')
    })
    child.stderr.on('data', (chunk) => {
      stderr += chunk.toString('utf8')
    })
    child.once('error', rejectPromise)
    child.once('close', (code) => {
      try {
        const parsed = JSON.parse(stdout.trim())
        resolvePromise({ code, parsed, stderr })
      } catch (err) {
        rejectPromise(
          new Error(
            `Handler ${handlerPath} returned non-JSON (exit ${code}): stdout=${stdout} stderr=${stderr}`,
          ),
        )
      }
    })
    child.stdin.write(JSON.stringify(payload) + '\n')
    child.stdin.end()
  })
}

const ALLOWED_SCHEMA_KEYWORDS = new Set([
  'type',
  'properties',
  'required',
  'additionalProperties',
  'items',
  'enum',
  'const',
  'minimum',
  'maximum',
  'exclusiveMinimum',
  'exclusiveMaximum',
  'minLength',
  'maxLength',
  'pattern',
  'minItems',
  'maxItems',
  'nullable',
  'default',
  'description',
  'title',
  'examples',
  'anyOf',
  'oneOf',
])

function assertSupportedJsonSchema(schema, pathLabel = '<root>') {
  assert.equal(typeof schema, 'object', `${pathLabel} must be an object`)
  assert.ok(schema !== null && !Array.isArray(schema), `${pathLabel} must be a plain object`)
  for (const key of Object.keys(schema)) {
    assert.ok(
      ALLOWED_SCHEMA_KEYWORDS.has(key),
      `${pathLabel} uses unsupported JSON Schema keyword "${key}"`,
    )
  }
  if (schema.properties && typeof schema.properties === 'object') {
    for (const [prop, sub] of Object.entries(schema.properties)) {
      assertSupportedJsonSchema(sub, `${pathLabel}.properties.${prop}`)
    }
  }
  if (schema.items && typeof schema.items === 'object') {
    assertSupportedJsonSchema(schema.items, `${pathLabel}.items`)
  }
}

describe('Paper Reader app.json capability manifest & schemas', () => {
  const manifest = JSON.parse(readFileSync(join(APP_ROOT, 'app.json'), 'utf8'))

  it('declares v2.x and all 5 exposed capabilities cleanly', () => {
    assert.equal(manifest.schemaVersion, 2)
    assert.equal(manifest.id, 'paper-reader')
    assert.match(manifest.version, /^2\.\d+\.\d+$/)

    const normalized = normalizeProvidesConfig(manifest.provides)
    assert.ok(normalized, 'normalizeProvidesConfig should accept manifest.provides')
    assert.equal(normalized.actions.length, 5)

    const expected = [
      ['searchPapers', '搜索论文', 'paper_reader_search_papers', 'headless', true],
      ['getPaperDetails', '读取论文详情', 'paper_reader_get_paper', 'headless', true],
      ['addPaper', '添加论文到书架', 'paper_reader_add_paper', 'headless', false],
      ['openPaper', '打开论文', 'paper_reader_open_paper', 'ui-rpc', false],
      ['discoverPapers', '发现新论文', 'paper_reader_discover_papers', 'headless', true],
    ]

    for (const [name, title, toolName, mode, readOnly] of expected) {
      const action = normalized.actions.find((a) => a.name === name)
      assert.ok(action, `missing action ${name}`)
      assert.equal(action.title, title)
      assert.equal(action.mode, mode)
      assert.equal(action.readOnly, readOnly)
      assert.equal(action.exposeToSelfRuntime, true)
      assert.equal(action.allowOtherApps, true)
      assert.equal(action.allowDsh, false)
      assert.equal(action.allowPlugins, true)
      assert.equal(buildSelfRuntimeToolName('paper-reader', action), toolName)
      assertSupportedJsonSchema(action.inputSchema, `${name}.inputSchema`)
      assert.ok(action.outputSchema, `${name} should declare outputSchema`)
      assertSupportedJsonSchema(action.outputSchema, `${name}.outputSchema`)
      if (mode === 'headless') {
        assert.ok(existsSync(join(APP_ROOT, action.handler)), `handler exists: ${action.handler}`)
      } else {
        assert.equal(action.wakeMode, 'auto')
      }
    }
  })

  it('validates all schemas with json-schema-zod and AppManifestV2Schema when zod is installed', async () => {
    let jsonSchemaToZod
    let AppManifestV2Schema
    try {
      ;({ jsonSchemaToZod } = await import(join(REPO_ROOT, 'src/shared/json-schema-zod.ts')))
      ;({ AppManifestV2Schema } = await import(join(REPO_ROOT, 'src/shared/schemas.ts')))
    } catch {
      // Worktree without installed node_modules — structural check above still ran
      return
    }

    const parsedManifest = AppManifestV2Schema.safeParse(manifest)
    assert.equal(parsedManifest.success, true, 'AppManifestV2Schema should parse app.json')

    for (const action of manifest.provides.actions) {
      const inZod = jsonSchemaToZod(action.inputSchema)
      const outZod = jsonSchemaToZod(action.outputSchema)
      assert.equal(typeof inZod.safeParse, 'function')
      assert.equal(typeof outZod.safeParse, 'function')
    }
  })
})

describe('Paper Reader headless capability handlers', () => {
  let tempRoot
  let mockServer
  let mockBridgeUrl
  const mockToken = 'test-bridge-token-123'
  const bridgeCalls = []
  let failHfNext = false

  before(async () => {
    tempRoot = mkdtempSync(join(tmpdir(), 'paper-reader-caps-test-'))

    mockServer = createServer(async (req, res) => {
      if (req.method === 'POST' && req.url === '/v1/net/fetch') {
        assert.equal(req.headers.authorization, `Bearer ${mockToken}`)
        const chunks = []
        for await (const chunk of req) chunks.push(chunk)
        const body = JSON.parse(Buffer.concat(chunks).toString('utf8'))
        bridgeCalls.push(body)

        const targetUrl = String(body.url || '')
        const send = (payload) => {
          res.writeHead(200, { 'content-type': 'application/json' })
          res.end(JSON.stringify(payload))
        }

        if (targetUrl.startsWith('https://huggingface.co/api/daily_papers')) {
          if (failHfNext) {
            failHfNext = false
            send({ ok: false, status: 503, body: '', contentType: 'text/plain', error: 'Simulated HF 503' })
            return
          }
          send({
            ok: true,
            status: 200,
            body: JSON.stringify(HF_DAILY_PAPERS),
            contentType: 'application/json',
          })
          return
        }

        if (targetUrl.startsWith('https://export.arxiv.org/api/query?id_list=')) {
          if (targetUrl.includes('hep-th')) {
            send({ ok: true, status: 200, body: ARXIV_XML_LEGACY, contentType: 'application/atom+xml' })
            return
          }
          if (targetUrl.includes('9999.00000')) {
            send({
              ok: true,
              status: 200,
              body: '<?xml version="1.0" encoding="UTF-8"?><feed xmlns="http://www.w3.org/2005/Atom"></feed>',
              contentType: 'application/atom+xml',
            })
            return
          }
          send({ ok: true, status: 200, body: ARXIV_XML_2501, contentType: 'application/atom+xml' })
          return
        }

        if (targetUrl.startsWith('https://export.arxiv.org/api/query?search_query=')) {
          send({ ok: true, status: 200, body: ARXIV_SEARCH_XML, contentType: 'application/atom+xml' })
          return
        }

        if (targetUrl.includes('/pdf/')) {
          if (targetUrl.includes('9999.00000')) {
            send({
              ok: true,
              status: 200,
              body: Buffer.from('<html>Not a PDF</html>').toString('base64'),
              contentType: 'text/html',
            })
            return
          }
          send({
            ok: true,
            status: 200,
            body: SAMPLE_PDF_BYTES.toString('base64'),
            contentType: 'application/pdf',
          })
          return
        }

        send({ ok: false, status: 404, body: '', contentType: 'text/plain' })
        return
      }

      res.writeHead(404)
      res.end('Not found')
    })

    await new Promise((resolveListen) => {
      mockServer.listen(0, '127.0.0.1', resolveListen)
    })
    const addr = mockServer.address()
    mockBridgeUrl = `http://127.0.0.1:${addr.port}`
  })

  after(async () => {
    if (mockServer) {
      await new Promise((resolveClose) => mockServer.close(resolveClose))
    }
    if (tempRoot) {
      rmSync(tempRoot, { recursive: true, force: true })
    }
  })

  function makeAppDir(name) {
    const dir = join(tempRoot, name)
    mkdirSync(dir, { recursive: true })
    return dir
  }

  function seedLibrary(appDir, records) {
    const libDir = join(appDir, 'library')
    mkdirSync(libDir, { recursive: true })
    writeFileSync(join(libDir, 'index.json'), JSON.stringify(records, null, 2), 'utf8')
  }

  describe('searchPapers', () => {
    it('returns empty list gracefully when library/index.json does not exist', async () => {
      const appDir = makeAppDir('search-empty')
      const { code, parsed } = await invokeHandler(HANDLERS.searchPapers, {
        appId: 'paper-reader',
        appDir,
        action: 'searchPapers',
        input: {},
      })
      assert.equal(code, 0)
      assert.equal(parsed.ok, true)
      assert.deepEqual(parsed.result.papers, [])
      assert.equal(parsed.result.total, 0)
      assert.equal(parsed.result.libraryPath, join(appDir, 'library'))
    })

    it('matches query, tag, author, and arxivId with relevance scoring', async () => {
      const appDir = makeAppDir('search-seeded')
      seedLibrary(appDir, [
        {
          id: 'paper-attention',
          title: 'Attention Is All You Need',
          zhTitle: '注意力就是你所需要的一切',
          authors: ['Ashish Vaswani', 'Noam Shazeer'],
          abstract: 'The dominant sequence transduction models are based on recurrent or convolutional neural networks.',
          summary: '提出完全基于自注意力机制的 Transformer 架构。',
          highlights: ['抛弃循环与卷积', '多头自注意力并行训练'],
          tags: ['Transformer', 'NLP'],
          arxivId: '1706.03762',
          source: 'arxiv',
          pdfRelPath: 'library/paper-attention/paper.pdf',
          pageCount: 15,
          translatedPages: [1, 2, 3],
          published: '2017-06-12T00:00:00Z',
          addedAt: '2026-01-01T00:00:00Z',
          lastOpenedAt: '2026-01-05T00:00:00Z',
          lastPage: 3,
        },
        {
          id: 'paper-r1',
          title: 'DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning',
          zhTitle: 'DeepSeek-R1：通过强化学习激发大模型推理能力',
          authors: ['DeepSeek-AI', 'Daya Guo'],
          abstract: 'Pure reinforcement learning elicits long chain-of-thought reasoning.',
          summary: '通过纯强化学习与多阶段训练大幅提升大模型推理能力。',
          highlights: ['R1-Zero 纯 RL 涌现反思行为', '蒸馏小模型同样具备强推理'],
          tags: ['Reasoning', 'RL'],
          arxivId: '2501.12948v1',
          source: 'arxiv',
          pdfRelPath: 'library/paper-r1/paper.pdf',
          pageCount: 22,
          translatedPages: [1],
          published: '2025-01-22T00:00:00Z',
          addedAt: '2026-01-10T00:00:00Z',
          lastOpenedAt: '2026-01-12T00:00:00Z',
          lastPage: 1,
        },
      ])

      // Query by Chinese highlight / summary
      const res1 = await invokeHandler(HANDLERS.searchPapers, {
        appId: 'paper-reader',
        appDir,
        action: 'searchPapers',
        input: { query: '纯强化学习 推理' },
      })
      assert.equal(res1.parsed.ok, true)
      assert.equal(res1.parsed.result.total, 1)
      assert.equal(res1.parsed.result.papers[0].id, 'paper-r1')
      assert.equal(res1.parsed.result.papers[0].translatedPageCount, 1)
      assert.equal(
        res1.parsed.result.papers[0].pdfPath,
        join(appDir, 'library/paper-r1/paper.pdf'),
      )

      // Filter by tag
      const resTag = await invokeHandler(HANDLERS.searchPapers, {
        appId: 'paper-reader',
        appDir,
        action: 'searchPapers',
        input: { tag: '#transformer' },
      })
      assert.equal(resTag.parsed.result.total, 1)
      assert.equal(resTag.parsed.result.papers[0].id, 'paper-attention')
      assert.equal(resTag.parsed.result.papers[0].translatedPageCount, 3)

      // Filter by author
      const resAuthor = await invokeHandler(HANDLERS.searchPapers, {
        appId: 'paper-reader',
        appDir,
        action: 'searchPapers',
        input: { author: 'Vaswani' },
      })
      assert.equal(resAuthor.parsed.result.total, 1)
      assert.equal(resAuthor.parsed.result.papers[0].id, 'paper-attention')

      // Filter by arxivId ignoring version suffix
      const resArxiv = await invokeHandler(HANDLERS.searchPapers, {
        appId: 'paper-reader',
        appDir,
        action: 'searchPapers',
        input: { arxivId: '2501.12948' },
      })
      assert.equal(resArxiv.parsed.result.total, 1)
      assert.equal(resArxiv.parsed.result.papers[0].id, 'paper-r1')

      // Limit check with empty query (sorted by recency)
      const resLimit = await invokeHandler(HANDLERS.searchPapers, {
        appId: 'paper-reader',
        appDir,
        action: 'searchPapers',
        input: { limit: 1 },
      })
      assert.equal(resLimit.parsed.result.total, 2)
      assert.equal(resLimit.parsed.result.papers.length, 1)
      assert.equal(resLimit.parsed.result.papers[0].id, 'paper-r1')
    })
  })

  describe('getPaperDetails', () => {
    it('loads metadata, pdfPath, and optional translations (default first 3 pages & specific pages)', async () => {
      const appDir = makeAppDir('details-test')
      const paperId = 'paper-r1'
      seedLibrary(appDir, [
        {
          id: paperId,
          title: 'DeepSeek-R1',
          zhTitle: 'DeepSeek-R1 推理模型',
          authors: ['DeepSeek-AI'],
          abstract: 'Abstract text here.',
          summary: '核心摘要',
          highlights: ['要点一'],
          tags: ['Reasoning'],
          categories: ['cs.CL'],
          arxivId: '2501.12948v1',
          source: 'arxiv',
          pdfRelPath: `library/${paperId}/paper.pdf`,
          pageCount: 22,
          translatedPages: [1, 2, 3, 4],
          published: '2025-01-22T00:00:00Z',
          addedAt: '2026-01-10T00:00:00Z',
          lastOpenedAt: '2026-01-12T00:00:00Z',
          lastPage: 2,
          metaStatus: 'done',
        },
      ])
      const paperDir = join(appDir, 'library', paperId)
      mkdirSync(paperDir, { recursive: true })
      writeFileSync(join(paperDir, 'paper.pdf'), SAMPLE_PDF_BYTES)
      writeFileSync(
        join(paperDir, 'translations.json'),
        JSON.stringify({
          paperId,
          layoutVersion: 5,
          updatedAt: '2026-01-12T00:00:00Z',
          pages: {
            1: { page: 1, translatedAt: '2026-01-12T00:00:01Z', blocks: { b1: '第一页译文' } },
            2: { page: 2, translatedAt: '2026-01-12T00:00:02Z', blocks: { b1: '第二页译文' } },
            3: { page: 3, translatedAt: '2026-01-12T00:00:03Z', blocks: { b1: '第三页译文' } },
            4: { page: 4, translatedAt: '2026-01-12T00:00:04Z', blocks: { b1: '第四页译文' } },
          },
        }),
        'utf8',
      )

      // Lookup by arxivId without translations
      const resMeta = await invokeHandler(HANDLERS.getPaperDetails, {
        appId: 'paper-reader',
        appDir,
        action: 'getPaperDetails',
        input: { arxivId: '2501.12948' },
      })
      assert.equal(resMeta.parsed.ok, true)
      assert.equal(resMeta.parsed.result.paper.id, paperId)
      assert.equal(resMeta.parsed.result.paper.pdfExists, true)
      assert.deepEqual(resMeta.parsed.result.paper.translatedPages, [1, 2, 3, 4])
      assert.equal(resMeta.parsed.result.translations, undefined)

      // Lookup by title with includeTranslations: true (defaults to first 3 pages)
      const resDefaultTrans = await invokeHandler(HANDLERS.getPaperDetails, {
        appId: 'paper-reader',
        appDir,
        action: 'getPaperDetails',
        input: { title: '推理模型', includeTranslations: true },
      })
      assert.equal(resDefaultTrans.parsed.ok, true)
      assert.equal(resDefaultTrans.parsed.result.translations.length, 3)
      assert.deepEqual(
        resDefaultTrans.parsed.result.translations.map((t) => t.page),
        [1, 2, 3],
      )
      assert.equal(resDefaultTrans.parsed.result.translationsTruncated, true)

      // Specific pages requested
      const resPages = await invokeHandler(HANDLERS.getPaperDetails, {
        appId: 'paper-reader',
        appDir,
        action: 'getPaperDetails',
        input: { paperId, includeTranslations: true, pages: [4, 2] },
      })
      assert.equal(resPages.parsed.ok, true)
      assert.deepEqual(
        resPages.parsed.result.translations.map((t) => t.page),
        [2, 4],
      )
      assert.equal(resPages.parsed.result.translations[1].blocks.b1, '第四页译文')
    })

    it('returns structured error when paper is missing or identifier omitted', async () => {
      const appDir = makeAppDir('details-missing')
      const resNoId = await invokeHandler(HANDLERS.getPaperDetails, {
        appId: 'paper-reader',
        appDir,
        action: 'getPaperDetails',
        input: {},
      })
      assert.equal(resNoId.parsed.ok, false)

      const resNotFound = await invokeHandler(HANDLERS.getPaperDetails, {
        appId: 'paper-reader',
        appDir,
        action: 'getPaperDetails',
        input: { arxivId: '2501.00000' },
      })
      assert.equal(resNotFound.parsed.ok, false)
    })
  })

  describe('addPaper', () => {
    it('imports from Hugging Face URL via mock Bridge, verifies %PDF-, sets metaStatus=idle, and deduplicates repeat calls', async () => {
      const appDir = makeAppDir('add-hf-arxiv')
      bridgeCalls.length = 0

      // Add via Hugging Face paper URL
      const res1 = await invokeHandler(HANDLERS.addPaper, {
        appId: 'paper-reader',
        appDir,
        action: 'addPaper',
        bridgeUrl: mockBridgeUrl,
        appToken: mockToken,
        input: {
          source: 'https://huggingface.co/papers/2501.12948',
          tags: ['#Reasoning', 'RL'],
        },
      })
      assert.equal(res1.code, 0)
      assert.equal(res1.parsed.ok, true)
      assert.equal(res1.parsed.result.added, true)
      assert.equal(res1.parsed.result.alreadyExists, false)
      assert.equal(
        res1.parsed.result.paper.title,
        'DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning',
      )
      assert.equal(res1.parsed.result.paper.arxivId, '2501.12948v1')
      assert.deepEqual(res1.parsed.result.paper.tags, ['Reasoning', 'RL'])
      assert.ok(existsSync(res1.parsed.result.paper.pdfPath), 'paper.pdf should be written to disk')
      assert.ok(
        readFileSync(res1.parsed.result.paper.pdfPath).subarray(0, 5).equals(Buffer.from('%PDF-')),
      )

      // Verify index.json has metaStatus: "idle"
      const index = JSON.parse(readFileSync(join(appDir, 'library/index.json'), 'utf8'))
      assert.equal(index.length, 1)
      assert.equal(index[0].metaStatus, 'idle')
      assert.equal(index[0].source, 'arxiv')

      // Verify Bridge /v1/net/fetch was used with base64 for PDF
      assert.ok(bridgeCalls.some((c) => c.responseType === 'text' && c.url.includes('export.arxiv.org/api/query')))
      assert.ok(bridgeCalls.some((c) => c.responseType === 'base64' && c.url.includes('/pdf/')))

      // Repeat add with arXiv URL -> clean deduplication without adding a second copy
      const callsBefore = bridgeCalls.length
      const resDup = await invokeHandler(HANDLERS.addPaper, {
        appId: 'paper-reader',
        appDir,
        action: 'addPaper',
        bridgeUrl: mockBridgeUrl,
        appToken: mockToken,
        input: {
          source: 'https://arxiv.org/abs/2501.12948v2',
        },
      })
      assert.equal(resDup.parsed.ok, true)
      assert.equal(resDup.parsed.result.added, false)
      assert.equal(resDup.parsed.result.alreadyExists, true)
      assert.equal(resDup.parsed.result.paper.id, res1.parsed.result.paper.id)
      assert.equal(bridgeCalls.length, callsBefore, 'duplicate check should avoid network calls')
    })

    it('supports legacy arXiv IDs and local PDF paths, and rejects non-PDF responses', async () => {
      const appDir = makeAppDir('add-legacy-local')

      // Legacy arXiv ID
      const resLegacy = await invokeHandler(HANDLERS.addPaper, {
        appId: 'paper-reader',
        appDir,
        action: 'addPaper',
        bridgeUrl: mockBridgeUrl,
        appToken: mockToken,
        input: { source: 'hep-th/9901001v2' },
      })
      assert.equal(resLegacy.parsed.ok, true)
      assert.equal(resLegacy.parsed.result.added, true)
      assert.equal(resLegacy.parsed.result.paper.title, 'Legacy String Theory Paper')
      assert.deepEqual(resLegacy.parsed.result.paper.authors, ['Edward Witten'])

      // Local PDF copy
      const localPdf = join(tempRoot, 'My Local Research Note.pdf')
      writeFileSync(localPdf, SAMPLE_PDF_BYTES)
      const resLocal = await invokeHandler(HANDLERS.addPaper, {
        appId: 'paper-reader',
        appDir,
        action: 'addPaper',
        input: { source: localPdf, tags: ['LocalNotes'] },
      })
      assert.equal(resLocal.parsed.ok, true)
      assert.equal(resLocal.parsed.result.added, true)
      assert.equal(resLocal.parsed.result.paper.source, 'local')
      assert.equal(resLocal.parsed.result.paper.title, 'My Local Research Note')
      assert.ok(existsSync(resLocal.parsed.result.paper.pdfPath))

      // Invalid PDF header from remote should fail cleanly
      const resBadPdf = await invokeHandler(HANDLERS.addPaper, {
        appId: 'paper-reader',
        appDir,
        action: 'addPaper',
        bridgeUrl: mockBridgeUrl,
        appToken: mockToken,
        input: { source: '9999.00000' },
      })
      assert.equal(resBadPdf.parsed.ok, false)
      assert.match(resBadPdf.parsed.error, /valid PDF/i)
    })
  })

  describe('discoverPapers', () => {
    it('merges Hugging Face Daily Papers & arXiv search, deduplicates by arxivId, and annotates inLibrary', async () => {
      const appDir = makeAppDir('discover-all')
      seedLibrary(appDir, [
        {
          id: 'paper-r1',
          title: 'DeepSeek-R1',
          authors: ['DeepSeek-AI'],
          abstract: '',
          arxivId: '2501.12948v1',
          source: 'arxiv',
          pdfRelPath: 'library/paper-r1/paper.pdf',
          pageCount: 22,
          addedAt: '2026-01-10T00:00:00Z',
          lastOpenedAt: '2026-01-10T00:00:00Z',
          lastPage: 1,
        },
      ])

      // source: "all" with query -> queries both HF and arXiv, deduplicates 2501.12948
      const resAll = await invokeHandler(HANDLERS.discoverPapers, {
        appId: 'paper-reader',
        appDir,
        action: 'discoverPapers',
        bridgeUrl: mockBridgeUrl,
        appToken: mockToken,
        input: { source: 'all', query: 'reasoning', date: '2025-02-01', limit: 10 },
      })
      assert.equal(resAll.code, 0)
      assert.equal(resAll.parsed.ok, true)
      assert.deepEqual(resAll.parsed.result.sourcesQueried, ['huggingface', 'arxiv'])

      const ids = resAll.parsed.result.papers.map((p) => p.arxivId)
      // 2501.12948 appears in both HF & arXiv -> must appear only once, keeping HF upvotes=512
      assert.equal(ids.filter((id) => id === '2501.12948').length, 1)
      assert.ok(ids.includes('2502.02222'), 'matching HF paper included')
      assert.ok(ids.includes('2502.09999'), 'arXiv search paper included')
      assert.ok(!ids.includes('2502.01111'), 'non-matching HF paper filtered out')

      const r1 = resAll.parsed.result.papers.find((p) => p.arxivId === '2501.12948')
      assert.equal(r1.inLibrary, true)
      assert.equal(r1.upvotes, 512)
      assert.equal(r1.source, 'huggingface')
      assert.equal(r1.url, 'https://arxiv.org/abs/2501.12948')
      assert.equal(r1.hfUrl, 'https://huggingface.co/papers/2501.12948')

      const newPaper = resAll.parsed.result.papers.find((p) => p.arxivId === '2502.09999')
      assert.equal(newPaper.inLibrary, false)
      assert.equal(newPaper.source, 'arxiv')

      // source: "all" without query -> only queries Hugging Face daily papers
      const resNoQuery = await invokeHandler(HANDLERS.discoverPapers, {
        appId: 'paper-reader',
        appDir,
        action: 'discoverPapers',
        bridgeUrl: mockBridgeUrl,
        appToken: mockToken,
        input: { source: 'all', limit: 2 },
      })
      assert.equal(resNoQuery.parsed.ok, true)
      assert.deepEqual(resNoQuery.parsed.result.sourcesQueried, ['huggingface'])
      assert.equal(resNoQuery.parsed.result.papers.length, 2)
      assert.equal(resNoQuery.parsed.result.total, 3)
      // Sorted by upvotes DESC: 2501.12948 (512), 2502.02222 (310)
      assert.equal(resNoQuery.parsed.result.papers[0].arxivId, '2501.12948')
      assert.equal(resNoQuery.parsed.result.papers[1].arxivId, '2502.02222')
    })

    it('gracefully surfaces warnings when one source fails and returns remaining results', async () => {
      const appDir = makeAppDir('discover-partial-fail')
      failHfNext = true

      const res = await invokeHandler(HANDLERS.discoverPapers, {
        appId: 'paper-reader',
        appDir,
        action: 'discoverPapers',
        bridgeUrl: mockBridgeUrl,
        appToken: mockToken,
        input: { source: 'all', query: 'reasoning' },
      })
      assert.equal(res.code, 0)
      assert.equal(res.parsed.ok, true)
      assert.ok(Array.isArray(res.parsed.result.warnings) && res.parsed.result.warnings.length === 1)
      assert.match(res.parsed.result.warnings[0], /huggingface/i)
      assert.ok(res.parsed.result.papers.length >= 1, 'arXiv results should still be returned')
    })

    it('rejects invalid date format cleanly', async () => {
      const appDir = makeAppDir('discover-bad-date')
      const res = await invokeHandler(HANDLERS.discoverPapers, {
        appId: 'paper-reader',
        appDir,
        action: 'discoverPapers',
        input: { date: '2025/01/01' },
      })
      assert.equal(res.parsed.ok, false)
      assert.match(res.parsed.error, /YYYY-MM-DD/)
    })
  })
})
