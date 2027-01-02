/**
 * Comprehensive unit tests for 随记 (knowledge-studio v2.1.0):
 *   1. Native Obsidian syntax: YAML frontmatter (inline & multi-line lists, aliases),
 *      [[wikilink]], [[Note|Alias]], [[Note#Heading]], ![[embed]], inline #tags, backlinks & alias resolution
 *   2. 100% Native Obsidian Vault scanner: zero `index.json` written, recursive `.md` discovery,
 *      strict exclusion of `.obsidian/` & `.trash/`, direct FS `mkdir`/`renameFile`/`deleteFile`,
 *      and external Obsidian folder switching
 *   3. Universal drag-drop file classification + unknown-file Agent fallback (`_inbox/` + hidden `scopeKey: 'ingest'`)
 *   4. Zero-session pure-LLM path for preset text/topic ingest & capsule intent classification
 *   5. Manifest v2.1.0 & zero stale `dsh-visual-chat` references across `src/` & `scripts/`
 */
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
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
  throw new Error('Could not resolve esbuild for test-suiji.mjs')
}

function collectSourceFiles(dir) {
  const out = []
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    const st = statSync(p)
    if (st.isDirectory()) out.push(...collectSourceFiles(p))
    else if (/\.(ts|tsx|mjs|js)$/.test(name)) out.push(p)
  }
  return out
}

const workDir = mkdtempSync(join(tmpdir(), 'suiji-v21-test-'))
try {
  const esbuild = resolveEsbuild()

  const pluginRoot = CANDIDATE_ROOTS.find((base) => existsSync(join(base, 'packages', 'dsh-app-ui', 'src', 'index.ts')))
  const testNodePaths = [
    join(ROOT, 'node_modules'),
    ...(pluginRoot ? [join(pluginRoot, 'node_modules'), join(pluginRoot, 'packages', 'dsh-app-ui', 'node_modules')] : []),
  ].filter((p) => existsSync(p))

  async function loadTsModule(relSrc, outName) {
    const outfile = join(workDir, outName)
    await esbuild.build({
      entryPoints: [join(ROOT, relSrc)],
      outfile,
      bundle: true,
      format: 'esm',
      platform: 'node',
      target: 'node20',
      nodePaths: testNodePaths,
      plugins: pluginRoot
        ? [
            {
              name: 'resolve-workspace-ui',
              setup(build) {
                build.onResolve({ filter: /^dsh-app-center-ui$/ }, () => ({
                  path: join(pluginRoot, 'packages', 'dsh-app-ui', 'src', 'index.ts'),
                }))
              },
            },
          ]
        : [],
    })
    return await import(pathToFileURL(outfile).href)
  }

  const wikilinks = await loadTsModule('src/wikilinks.ts', 'wikilinks.mjs')
  const capsuleIntent = await loadTsModule('src/capsule-intent.ts', 'capsule-intent.mjs')
  const ingestMod = await loadTsModule('src/ingest.ts', 'ingest.mjs')
  const vaultMod = await loadTsModule('src/vault.ts', 'vault.mjs')
  const mdRoundtrip = await loadTsModule('src/markdown-roundtrip.ts', 'markdown-roundtrip.mjs')
  const capHandlers = await loadTsModule('src/capability-handlers.ts', 'capability-handlers.mjs')
  const appSettings = await loadTsModule('src/app-settings.ts', 'app-settings.mjs')
  const composerTriggers = await loadTsModule('src/composer-triggers.ts', 'composer-triggers.mjs')
  const workspaceState = await loadTsModule('src/workspace-state.ts', 'workspace-state.mjs')
  const sessionChat = await loadTsModule('src/session-chat.ts', 'session-chat.mjs')
  const imageResolver = await loadTsModule('src/image-resolver.ts', 'image-resolver.mjs')

  // --- 1. Native Obsidian Frontmatter, Aliases, Wikilinks & ![[embed]] ---
  const sampleMd = `---
tags:
  - AI
  - 架构
aliases:
  - EdgeAI
  - 端侧架构
created: 2026-12-20
updated: 2026-12-24
---
我们正在调研 [[大模型推理]]、[[量化部署|INT4量化]]、[[KV缓存#分层策略]] 以及嵌入 ![[基准测试]]，详见 #端侧推理 与 #模型压缩。
\`\`\`ts
// Ignore [[NotALink]] and #NotATag inside code fences
const x = '[[InlineIgnored]]'
\`\`\`
Also ignore \`[[InlineCode]]\` while keeping [[端侧优化]]。`

  const fm = wikilinks.parseFrontmatter(sampleMd)
  assert.deepEqual(fm.obsidian.tags, ['AI', '架构'])
  assert.deepEqual(fm.obsidian.aliases, ['EdgeAI', '端侧架构'])
  assert.equal(fm.obsidian.created, '2026-12-20')

  const extractedLinks = wikilinks.extractWikilinks(fm.body)
  assert.deepEqual(
    extractedLinks.map((l) => l.target),
    ['大模型推理', '量化部署', 'KV缓存', '基准测试', '端侧优化'],
    'Should extract wikilinks, heading links, and ![[embeds]] while ignoring code',
  )
  assert.equal(extractedLinks[1].alias, 'INT4量化')
  assert.equal(extractedLinks[3].embed, true)

  const inlineTags = wikilinks.extractInlineTags(fm.body)
  assert.deepEqual(inlineTags, ['端侧推理', '模型压缩'])

  // Serialize roundtrip
  const serialized = wikilinks.serializeObsidianMarkdown(
    { tags: ['AI', 'Obsidian'], aliases: ['AliasA'], created: '2026-12-24' },
    '正文内容 [[另一篇]]',
  )
  const reparsed = wikilinks.parseFrontmatter(serialized)
  assert.deepEqual(reparsed.obsidian.tags, ['AI', 'Obsidian'])
  assert.deepEqual(reparsed.obsidian.aliases, ['AliasA'])
  assert.ok(reparsed.body.includes('正文内容 [[另一篇]]'))

  // Alias resolution & backlinks
  const mockItems = [
    {
      id: '技术/端侧 AI 架构.md',
      title: '端侧 AI 架构',
      aliases: ['EdgeAI'],
      summary: '',
      topic: '技术',
      tags: ['AI'],
      sourceType: 'note',
      sourceRef: '技术/端侧 AI 架构.md',
      notePath: '技术/端侧 AI 架构.md',
      excerpt: '',
      wordCount: 50,
      status: 'ready',
      createdAt: '',
      updatedAt: '',
    },
    {
      id: '大模型推理.md',
      title: '大模型推理',
      aliases: ['LLM-Infer'],
      summary: '',
      topic: '',
      tags: ['推理'],
      sourceType: 'note',
      sourceRef: '大模型推理.md',
      notePath: '大模型推理.md',
      excerpt: '',
      wordCount: 40,
      status: 'ready',
      createdAt: '',
      updatedAt: '',
    },
  ]
  assert.equal(wikilinks.resolveWikilinkTarget(mockItems, 'EdgeAI')?.id, '技术/端侧 AI 架构.md')
  assert.equal(wikilinks.resolveWikilinkTarget(mockItems, 'LLM-Infer')?.id, '大模型推理.md')

  const contentMap = new Map([
    ['技术/端侧 AI 架构.md', '讨论了 [[LLM-Infer]] 的缓存优化与 [[未创建主题]]。'],
    ['大模型推理.md', '参考总览 ![[EdgeAI]]。'],
  ])
  const blIndex = wikilinks.buildBacklinkIndex(mockItems, contentMap)
  assert.deepEqual(blIndex.outgoing.get('技术/端侧 AI 架构.md'), ['大模型推理.md'])
  assert.deepEqual(blIndex.outgoing.get('大模型推理.md'), ['技术/端侧 AI 架构.md'])
  assert.deepEqual(blIndex.unresolvedTargets.get('技术/端侧 AI 架构.md'), ['未创建主题'])
  assert.equal(blIndex.incoming.get('大模型推理.md')?.length, 1)

  assert.deepEqual(wikilinks.detectActiveWikilinkTrigger('参见 [[大模', 7), { start: 3, query: '大模' })
  assert.equal(wikilinks.detectActiveWikilinkTrigger('参见 [[大模型]] 后面', 13), null)

  // Excerpt should render Obsidian wikilink aliases cleanly without raw `Target|Alias`
  const cleanExcerpt = vaultMod.extractExcerpt('参考 [[随记架构设计|随记架构]] 与 ![[系统总览#简介]] 的核心设计。')
  assert.equal(cleanExcerpt, '参考 随记架构 与 系统总览 的核心设计。')

  // --- 2. Native Obsidian Vault Scanner (ZERO index.json, ignores .obsidian/.trash, direct FS ops) ---
  const diskFiles = new Map([
    ['/obs-vault/.obsidian/workspace.json', '{"main":{}}'],
    ['/obs-vault/.trash/old.md', '# Deleted Note'],
    [
      '/obs-vault/项目总览.md',
      '---\ntags: [项目]\naliases: [Overview]\n---\n关联 [[设计/系统架构]] 与 #路线图',
    ],
    [
      '/obs-vault/设计/系统架构.md',
      '---\ntags:\n  - 架构\n---\n回到 [[Overview|总览]]',
    ],
  ])
  const diskDirs = new Set(['/obs-vault', '/obs-vault/设计', '/mock/app/vault'])
  const fsOps = { mkdirs: [], renames: [], deletes: [] }
  let llmCompleteCalls = 0
  const llmCompleteRequests = []
  const createdSessions = []
  const lsStore = new Map()

  globalThis.localStorage = {
    getItem: (k) => (lsStore.has(k) ? lsStore.get(k) : null),
    setItem: (k, v) => lsStore.set(k, String(v)),
    removeItem: (k) => lsStore.delete(k),
  }

  globalThis.window = {
    DSHApp: {
      isNativeShell: false,
      bytesToBase64: (bytes) => Buffer.from(bytes).toString('base64'),
      base64ToBytes: (b64) => new Uint8Array(Buffer.from(b64, 'base64')),
      getRuntimeConfig: async () => ({
        appId: 'knowledge-studio',
        appToken: 't',
        appDir: '/mock/app',
        httpUrl: '',
        wsUrl: '',
      }),
      system: {
        listDir: async ({ path }) => {
          const prefix = path.replace(/\/+$/, '') + '/'
          const entries = []
          for (const d of diskDirs) {
            if (d.startsWith(prefix)) {
              const rel = d.slice(prefix.length)
              entries.push({
                name: rel.split('/').pop(),
                path: d,
                relativePath: rel,
                isDirectory: true,
                size: 0,
                mtimeMs: Date.now(),
              })
            }
          }
          for (const [fp, content] of diskFiles.entries()) {
            if (fp.startsWith(prefix)) {
              const rel = fp.slice(prefix.length)
              entries.push({
                name: rel.split('/').pop(),
                path: fp,
                relativePath: rel,
                isDirectory: false,
                size: content.length,
                mtimeMs: Date.now(),
              })
            }
          }
          return { ok: true, path, entries }
        },
        readFile: async ({ path }) => {
          if (!diskFiles.has(path)) throw new Error(`ENOENT: ${path}`)
          const content = diskFiles.get(path)
          return { ok: true, path, name: path, size: content.length, encoding: 'utf8', content }
        },
        writeFile: async ({ path, content }) => {
          diskFiles.set(path, content)
          return { ok: true, path, bytes: content.length }
        },
        mkdir: async ({ path }) => {
          fsOps.mkdirs.push(path)
          diskDirs.add(path)
          return { ok: true, path }
        },
        renameFile: async ({ from, to }) => {
          fsOps.renames.push({ from, to })
          if (diskFiles.has(from)) {
            diskFiles.set(to, diskFiles.get(from))
            diskFiles.delete(from)
          } else {
            const prefix = from.replace(/\/+$/, '') + '/'
            const toPrefix = to.replace(/\/+$/, '') + '/'
            for (const [fp, content] of Array.from(diskFiles.entries())) {
              if (fp.startsWith(prefix)) {
                diskFiles.set(toPrefix + fp.slice(prefix.length), content)
                diskFiles.delete(fp)
              }
            }
            for (const d of Array.from(diskDirs)) {
              if (d === from || d.startsWith(prefix)) {
                diskDirs.delete(d)
                diskDirs.add(d === from ? to : toPrefix + d.slice(prefix.length))
              }
            }
          }
          return { ok: true, from, to }
        },
        deleteFile: async ({ path, recursive }) => {
          fsOps.deletes.push(path)
          diskFiles.delete(path)
          if (recursive) {
            const prefix = path.replace(/\/+$/, '') + '/'
            for (const fp of Array.from(diskFiles.keys())) {
              if (fp.startsWith(prefix)) diskFiles.delete(fp)
            }
            for (const d of Array.from(diskDirs)) {
              if (d === path || d.startsWith(prefix)) diskDirs.delete(d)
            }
          }
          return { ok: true, path }
        },
      },
      llm: {
        complete: async (req) => {
          llmCompleteCalls += 1
          llmCompleteRequests.push(req || {})
          const structured = {
            title: '纯文本笔记',
            topic: '技术文档',
            tags: ['测试'],
            summary: '摘要',
            links: ['项目总览'],
            markdown: '## 仅AI总结（不应覆盖原文）',
          }
          return {
            ok: true,
            text: JSON.stringify(structured),
            parsedJson: structured,
            jsonMode: 'native',
          }
        },
      },
      ocr: {
        recognize: async (opts) => ({
          ok: true,
          id: 'ocr-test-1',
          purpose: opts.purpose || 'rich_layout_recognition',
          pageCount: 2,
          pages: [
            { index: 0, text: '# 第一页\n端侧 OCR 识别结果' },
            { index: 1, text: '## 第二页\n关键性能数据表格' },
          ],
          fullText: '# 第一页\n端侧 OCR 识别结果\n\n## 第二页\n关键性能数据表格',
        }),
      },
      stt: {
        transcribe: async () => ({
          text: '这是来自语音备忘录的会议核心结论。',
        }),
      },
      agent: {
        createSession: async (opts) => {
          createdSessions.push(opts)
          return { sessionId: `sess-${createdSessions.length}` }
        },
        askAndWait: async () => ({
          ok: true,
          replyText: '已完成单轮回复。',
        }),
      },
    },
  }

  // Open an existing external Obsidian vault directly
  const obsVault = new vaultMod.KnowledgeVault()
  await obsVault.init()
  const obsIdx = await obsVault.openExternalVault('/obs-vault')

  // Must NOT write any proprietary index.json!
  assert.equal(
    Array.from(diskFiles.keys()).some((k) => k.endsWith('index.json')),
    false,
    'Native Obsidian vault must NEVER create proprietary index.json',
  )
  // Must ignore .obsidian/ and .trash/
  assert.equal(obsIdx.items.length, 2, 'Should load exactly 2 visible Obsidian markdown notes')
  assert.equal(obsIdx.items.some((i) => i.notePath.includes('.obsidian') || i.notePath.includes('.trash')), false)
  assert.ok(obsIdx.folders.includes('设计'))

  // Direct FS mkdir, renameFile, deleteFile
  await obsVault.createFolder('研究笔记')
  assert.ok(fsOps.mkdirs.includes('/obs-vault/研究笔记'))

  const renamed = await obsVault.updateNote('项目总览.md', { title: '年度项目总览' })
  assert.equal(renamed?.notePath, '年度项目总览.md')
  assert.ok(fsOps.renames.some((r) => r.from === '/obs-vault/项目总览.md' && r.to === '/obs-vault/年度项目总览.md'))

  const created = await obsVault.createNote({ title: '临时草稿', topic: '研究笔记', markdown: '测试内容' })
  assert.equal(created.item.notePath, '研究笔记/临时草稿.md')
  await obsVault.deleteItem(created.item.id)
  assert.ok(fsOps.deletes.includes('/obs-vault/研究笔记/临时草稿.md'))

  // --- 2b. Nested Multi-Level Folders (A/B/C), buildFolderTree, moveNoteToFolder, renameFolder, deleteFolder ---
  const nestedPath = await obsVault.createFolder('产品/2026/Q4规划')
  assert.equal(nestedPath, '产品/2026/Q4规划')
  assert.ok(obsVault.getFolders().includes('产品'))
  assert.ok(obsVault.getFolders().includes('产品/2026'))
  assert.ok(obsVault.getFolders().includes('产品/2026/Q4规划'))
  assert.deepEqual(vaultMod.expandFolderAncestors('A/B/C'), ['A', 'A/B', 'A/B/C'])

  const deepNote = await obsVault.createNote({
    title: '版本路线图',
    topic: '产品/2026/Q4规划',
    markdown: '规划详情 [[年度项目总览]]',
  })
  assert.equal(deepNote.item.notePath, '产品/2026/Q4规划/版本路线图.md')

  // Verify recursive FolderTreeNode structure & counts
  const builtTree = vaultMod.buildFolderTree(obsVault.getFolders(), obsVault.getIndex().items)
  const prodNode = builtTree.tree.find((n) => n.path === '产品')
  assert.ok(prodNode, 'top-level 产品 node must exist')
  assert.equal(prodNode.depth, 0)
  assert.equal(prodNode.totalCount, 1)
  assert.equal(prodNode.children[0]?.path, '产品/2026')
  assert.equal(prodNode.children[0]?.depth, 1)
  assert.equal(prodNode.children[0]?.children[0]?.path, '产品/2026/Q4规划')
  assert.equal(prodNode.children[0]?.children[0]?.depth, 2)
  assert.equal(prodNode.children[0]?.children[0]?.items[0]?.title, '版本路线图')

  // Search pruning: empty folders must be omitted when query is active
  const prunedTree = vaultMod.buildFolderTree(
    obsVault.getFolders(),
    obsVault.searchItems('路线图'),
    '路线图',
  )
  assert.equal(prunedTree.tree.some((n) => n.path === '研究笔记'), false, 'empty folders must prune during search')
  assert.equal(prunedTree.tree.some((n) => n.path === '产品'), true)

  // Move note across nested folders & back to root
  const movedToDesign = await obsVault.moveNoteToFolder(deepNote.item.id, '设计/架构子集')
  assert.equal(movedToDesign?.notePath, '设计/架构子集/版本路线图.md')
  assert.equal(movedToDesign?.topic, '设计/架构子集')
  assert.equal(await obsVault.getNoteContent(movedToDesign), '规划详情 [[年度项目总览]]')

  const movedToRoot = await obsVault.moveNoteToFolder(movedToDesign.id, '')
  assert.equal(movedToRoot?.notePath, '版本路线图.md')
  assert.equal(movedToRoot?.topic, '')
  await obsVault.deleteItem(movedToRoot.id)

  // Rename & delete nested folder
  const renamedFolder = await obsVault.renameFolder('产品/2026', '2027')
  assert.equal(renamedFolder, '产品/2027')
  assert.ok(obsVault.getFolders().includes('产品/2027/Q4规划'))
  await obsVault.deleteFolder('产品')
  assert.equal(obsVault.getFolders().some((f) => f === '产品' || f.startsWith('产品/')), false)

  // --- 2c. TipTap Obsidian Markdown Round-Trip Helpers ---
  const rawObsMd = [
    '# 标题',
    '',
    '这是 **加粗**、*斜体*、~~删除线~~，引用 [[系统架构]]、[[年度项目总览|总览]] 和 ![[基准图]]，带 #端侧推理 与 #AI/LLM 标签。',
    '',
    '- [x] 完成任务',
    '- [ ] 待办事项',
    '',
    '| 指标 | 数值 |',
    '| --- | --- |',
    '| 延迟 | 12ms |',
    '',
    '行内代码 `[[NotALink]] #NotATag` 不应被改写。',
    '',
    '```ts',
    'const s = "[[FenceLink]] #FenceTag"',
    '```',
    '',
    '```dsh-ui',
    '{"type":"card","title":"Demo"}',
    '```',
  ].join('\n')

  const pre = mdRoundtrip.preprocessObsidianMarkdown(rawObsMd)
  assert.ok(pre.includes('<span data-wikilink="系统架构" data-alias="" data-embed="false">系统架构</span>'))
  assert.ok(pre.includes('<span data-wikilink="年度项目总览" data-alias="总览" data-embed="false">总览</span>'))
  assert.ok(pre.includes('<span data-wikilink="基准图" data-alias="" data-embed="true">基准图</span>'))
  assert.ok(pre.includes('`[[NotALink]] #NotATag`'), 'inline code must remain untouched')
  assert.ok(pre.includes('const s = "[[FenceLink]] #FenceTag"'), 'fenced code must remain untouched')

  const escapedFromSerializer = [
    '回到 \\[\\[系统架构\\]\\] 与 !\\[\\[基准图\\]\\] 以及 \\#端侧推理。',
    '',
    '```md',
    '\\[\\[KeepInsideFence\\]\\] \\#KeepHash',
    '```',
  ].join('\n')
  const post = mdRoundtrip.postprocessObsidianMarkdown(escapedFromSerializer)
  assert.ok(post.includes('回到 [[系统架构]] 与 ![[基准图]] 以及 #端侧推理。'))
  assert.ok(post.includes('\\[\\[KeepInsideFence\\]\\] \\#KeepHash'), 'fenced code escapes must not be altered')

  const tagRanges = mdRoundtrip.extractInlineTagRanges('查看 #端侧推理 和 #AI/架构，跳过 https://a.com#frag 与 #123')
  assert.deepEqual(
    tagRanges.map((r) => r.tag),
    ['端侧推理', 'AI/架构'],
  )

  assert.deepEqual(mdRoundtrip.detectActiveTagTrigger('记录 #端侧', 6), { start: 3, query: '端侧' })
  assert.equal(mdRoundtrip.detectActiveTagTrigger('## 标题', 2), null)
  assert.equal(mdRoundtrip.detectActiveTagTrigger('[[笔记#小节', 7), null)

  const genuiBlocks = mdRoundtrip.extractDshUiBlocks(rawObsMd)
  assert.deepEqual(genuiBlocks, ['{"type":"card","title":"Demo"}'])

  // --- 2d. Vault transient writeFile failure must NOT permanently disable disk-backed mode ---
  const origWriteFile = globalThis.window.DSHApp.system.writeFile
  globalThis.window.DSHApp.system.writeFile = async () => {
    throw new Error('EIO: transient disk write error')
  }
  await assert.rejects(
    () => obsVault.createNote({ title: '短暂写入失败', markdown: '测试' }),
    /transient disk write error/,
  )
  assert.equal(obsVault.isDiskBacked, true, 'transient writeFile error must NEVER permanently set fsAvailable = false')
  globalThis.window.DSHApp.system.writeFile = origWriteFile

  // --- 3. Deterministic File Classification, OCR, Audio STT, Single Atomic Write & ZERO Nested Agent Sessions ---
  assert.equal(ingestMod.classifyFileIngestStrategy('notes.md'), 'preset-text')
  assert.equal(ingestMod.classifyFileIngestStrategy('voice.wav'), 'preset-audio')
  assert.equal(ingestMod.classifyFileIngestStrategy('paper.pdf'), 'preset-ocr')
  assert.equal(ingestMod.classifyFileIngestStrategy('report.docx'), 'preset-ocr')
  assert.equal(ingestMod.classifyFileIngestStrategy('slides.pptx'), 'preset-ocr')
  assert.equal(ingestMod.classifyFileIngestStrategy('diagram.png'), 'preset-ocr')
  assert.equal(ingestMod.classifyFileIngestStrategy('scan.tiff'), 'preset-ocr')
  for (const unknownFile of ['financials.xlsx', 'book.epub', 'meeting.mp4', 'archive.zip', 'analytics.sqlite']) {
    assert.equal(ingestMod.classifyFileIngestStrategy(unknownFile), 'unsupported')
  }

  const testIngest = new ingestMod.IngestPipeline(obsVault)
  // Verify pure metadata sampling cap (head + tail strictly <= 3000 chars) & HTML->MD fidelity
  const giantDoc = `HEADER_MARKER ${'甲乙丙丁'.repeat(5000)} TAIL_MARKER`
  const sampled = ingestMod.sampleTextForMetadata(giantDoc, 3000)
  assert.ok(sampled.length <= 3000, `sampleTextForMetadata must stay <= 3000 chars, got ${sampled.length}`)
  assert.ok(sampled.includes('HEADER_MARKER') && sampled.includes('TAIL_MARKER'))
  const convertedHtml = ingestMod.htmlToMarkdown(
    '<html><head><title>架构设计</title></head><body><article><h1>核心原理</h1><p>查看 <a href="https://example.com">官网</a></p><pre><code class="language-ts">const x = 1</code></pre></article></body></html>',
  )
  assert.equal(convertedHtml.title, '架构设计')
  assert.ok(convertedHtml.markdown.includes('# 核心原理'))
  assert.ok(convertedHtml.markdown.includes('[官网](https://example.com)'))
  assert.ok(convertedHtml.markdown.includes('```ts'))

  const writePathsBeforeIngest = new Set(diskFiles.keys())
  const txtStages = []
  const longOriginalBody = `原文开头标记\n${'完整保留段落内容。'.repeat(600)}\n原文结尾标记`
  const txtRes = await testIngest.ingestBrowserFile(
    { name: 'memo.txt', type: 'text/plain', text: async () => longOriginalBody },
    '',
    {
      onUpdate: () => {},
      onProgress: (p) => txtStages.push(p.stage),
    },
  )
  assert.equal(txtRes.status, 'ready')
  assert.equal(llmCompleteCalls, 1, 'Preset text file must call stateless DSHApp.llm.complete for metadata')
  assert.equal(
    llmCompleteRequests[0]?.maxTokens,
    ingestMod.METADATA_MAX_OUTPUT_TOKENS,
    'Metadata tagging call must enforce maxTokens cap',
  )
  assert.ok(
    String(llmCompleteRequests[0]?.prompt || '').length < 4000,
    'Metadata tagging prompt must be strictly capped even for long docs',
  )
  // Full original content MUST be preserved verbatim (NEVER replaced with LLM summary!), plus original attachment saved!
  const writtenTxtNote = diskFiles.get(`/obs-vault/${txtRes.notePath}`) || ''
  assert.ok(writtenTxtNote.includes('原文开头标记') && writtenTxtNote.includes('原文结尾标记'))
  assert.equal(writtenTxtNote.includes('不应覆盖原文'), false, 'LLM summary must NEVER replace original body')
  assert.ok(txtRes.attachmentPath && txtRes.attachmentPath.startsWith('attachments/memo'))
  assert.ok(diskFiles.has(`/obs-vault/${txtRes.attachmentPath}`), 'Original non-MD file must be saved under attachments/')
  assert.ok(writtenTxtNote.includes(`attachment: ${txtRes.attachmentPath}`))
  assert.ok(writtenTxtNote.includes(`[[${txtRes.attachmentPath}]]`))
  assert.deepEqual(txtStages, ['extracting', 'saving-attachment', 'tagging', 'writing', 'done'])
  assert.equal(createdSessions.length, 0, 'ingest.ts must NEVER create nested Agent sessions')
  // Verify NO placeholder files (正在整理中 / 正在入库) were written to disk
  assert.equal(
    Array.from(diskFiles.keys()).some((k) => !writePathsBeforeIngest.has(k) && /正在/.test(k)),
    false,
    'ingest.ts must write atomically ONCE without placeholder files',
  )

  // Native .md file that ALREADY has frontmatter tags -> 0 LLM cost AND no duplicate in attachments/
  const llmBeforeMd = llmCompleteCalls
  const mdRes = await testIngest.ingestBrowserFile(
    {
      name: 'already-tagged.md',
      type: 'text/markdown',
      text: async () => '---\ntags: [已有标签]\n---\n\n# 原始标题\n\n这是完整的原生 Markdown 正文。',
    },
    '',
    { onUpdate: () => {} },
  )
  assert.equal(mdRes.status, 'ready')
  assert.equal(llmCompleteCalls, llmBeforeMd, 'Markdown file with existing frontmatter tags must skip LLM (0 tokens)')
  assert.equal(mdRes.attachmentPath, undefined, 'Native .md file must NOT be duplicated into attachments/')
  assert.deepEqual(mdRes.tags, ['已有标签'])
  assert.ok((diskFiles.get(`/obs-vault/${mdRes.notePath}`) || '').includes('这是完整的原生 Markdown 正文。'))

  // autoTag = false -> 0 LLM cost while still keeping full original + attachment
  testIngest.setAutoTag(false)
  const llmBeforeNoTag = llmCompleteCalls
  const noTagRes = await testIngest.ingestBrowserFile(
    { name: 'raw-log.txt', type: 'text/plain', text: async () => '纯本地零费用入库原文' },
    '',
    { onUpdate: () => {} },
  )
  assert.equal(noTagRes.status, 'ready')
  assert.equal(llmCompleteCalls, llmBeforeNoTag, 'autoTag=false must skip LLM completely (0 tokens)')
  assert.ok(noTagRes.attachmentPath && noTagRes.attachmentPath.startsWith('attachments/raw-log'))
  testIngest.setAutoTag(true)

  // PDF / DOCX / PPTX / Images -> deterministic DeepSeek OCR (`DSHApp.ocr.recognize`), ZERO nested Agent session!
  const pdfUpdates = []
  const pdfRes = await testIngest.ingestBrowserFile(
    {
      name: 'architecture.pdf',
      type: 'application/pdf',
      arrayBuffer: async () => new Uint8Array([0x25, 0x50, 0x44, 0x46]).buffer,
    },
    '',
    { onUpdate: (it) => pdfUpdates.push(it.status) },
  )
  assert.equal(pdfRes.status, 'ready')
  assert.deepEqual(pdfUpdates, ['processing', 'ready'])
  assert.ok(pdfRes.attachmentPath && pdfRes.attachmentPath.startsWith('attachments/architecture'))
  assert.ok(diskFiles.has(`/obs-vault/${pdfRes.attachmentPath}`), 'Original PDF must be preserved in attachments/')
  assert.equal(createdSessions.length, 0, 'PDF OCR ingest must create ZERO nested Agent sessions')

  // Textless illustration image (e.g. 3.jpeg where OCR returns empty) -> gracefully save attachment + embed ![[attachments/...]], 0 LLM calls!
  const origOcrRecognize = globalThis.window.DSHApp.ocr.recognize
  globalThis.window.DSHApp.ocr.recognize = async () => ({ ok: true, fullText: '' })
  const llmBeforeImg = llmCompleteCalls
  const imgRes = await testIngest.ingestBrowserFile(
    {
      name: '3.jpeg',
      type: 'image/jpeg',
      arrayBuffer: async () => new Uint8Array([0xff, 0xd8, 0xff, 0xe0]).buffer,
    },
    '',
    { onUpdate: () => {} },
  )
  globalThis.window.DSHApp.ocr.recognize = origOcrRecognize
  assert.equal(imgRes.status, 'ready', 'Textless image must still import cleanly')
  assert.equal(llmCompleteCalls, llmBeforeImg, 'Textless image must skip LLM tagging (0 tokens)')
  assert.ok(imgRes.attachmentPath && imgRes.attachmentPath.startsWith('attachments/3'))
  assert.ok(diskFiles.has(`/obs-vault/${imgRes.attachmentPath}`), 'Original image must be saved in attachments/')
  assert.ok(
    (diskFiles.get(`/obs-vault/${imgRes.notePath}`) || '').includes(`![[${imgRes.attachmentPath}]]`),
    'Image note must embed ![[attachments/...]]',
  )

  // Audio .wav -> deterministic STT, ZERO nested Agent session
  const wavRes = await testIngest.ingestBrowserFile(
    {
      name: 'standup.wav',
      type: 'audio/wav',
      arrayBuffer: async () => new Uint8Array([0x52, 0x49, 0x46, 0x46]).buffer,
    },
    '',
    { onUpdate: () => {} },
  )
  assert.equal(wavRes.status, 'ready')
  assert.equal(createdSessions.length, 0, 'Audio STT ingest must create ZERO nested Agent sessions')

  // Unsupported binary (e.g. .xlsx) -> surfaces clear error WITHOUT spawning nested Agent or writing broken .md
  const diskCountBeforeUnsupported = diskFiles.size
  let unsupportedErr = null
  const xlsxRes = await testIngest.ingestBrowserFile(
    {
      name: 'q4-revenue.xlsx',
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      arrayBuffer: async () => new Uint8Array([0x50, 0x4b, 0x03, 0x04]).buffer,
    },
    '',
    {
      onUpdate: () => {},
      onError: (_it, err) => {
        unsupportedErr = err
      },
    },
  )
  assert.equal(xlsxRes.status, 'error')
  assert.ok(unsupportedErr && unsupportedErr.message.includes('AI 对话框'))
  assert.equal(createdSessions.length, 0, 'Unsupported file must NEVER spawn nested Agent session')
  assert.equal(diskFiles.size, diskCountBeforeUnsupported, 'Failed ingest must NOT write broken placeholder .md to disk')

  // --- 3b. App Settings normalization & note templates (`app-settings.ts`) ---
  const normSettings = appSettings.normalizeSuijiSettings({
    vaultPath: '/custom/obsidian',
    defaultTemplate: 'meeting',
    autoTag: false,
    floatingQuickSave: false,
  })
  assert.deepEqual(normSettings, {
    vaultPath: '/custom/obsidian',
    defaultTemplate: 'meeting',
    autoTag: false,
    floatingQuickSave: false,
  })
  const dailyTpl = appSettings.buildNoteFromTemplate('daily', new Date('2026-12-28T00:00:00Z'))
  assert.equal(dailyTpl.title, '2026-12-28 每日记录')
  assert.ok(dailyTpl.markdown.includes('## 今日重点'))
  const meetingTpl = appSettings.buildNoteFromTemplate('meeting', new Date('2026-12-28T00:00:00Z'))
  assert.ok(meetingTpl.markdown.includes('## 决议与行动项'))
  const researchTpl = appSettings.buildNoteFromTemplate('research')
  assert.ok(researchTpl.markdown.includes('## 研究问题'))
  const blankTpl = appSettings.buildNoteFromTemplate('blank')
  assert.equal(blankTpl.markdown, '')

  // --- 4. Floating Capsule Auto-Intent Routing ---
  const noteIntent = capsuleIntent.parseCapsuleIntentJson(
    '```json\n{"intent":"note","title":"端侧缓存思路","topic":"技术文档","tags":["缓存"],"summary":"摘要","cleanedMarkdown":"采用 KV 缓存复用","suggestedLinks":["年度项目总览"]}\n```',
    '刚才想到一个端侧缓存思路',
    ['年度项目总览'],
  )
  assert.equal(noteIntent.intent, 'note')
  const noAutoTagIntent = capsuleIntent.parseCapsuleIntentJson(
    '',
    '记录想法',
    ['年度项目总览'],
    {
      parsedJson: {
        intent: 'note',
        title: '无标签笔记',
        tags: ['应该忽略'],
        suggestedLinks: ['年度项目总览'],
        cleanedMarkdown: '正文',
      },
      autoTag: false,
    },
  )
  assert.deepEqual(noAutoTagIntent.tags, [])
  assert.deepEqual(noAutoTagIntent.suggestedLinks, [])
  assert.equal(capsuleIntent.fallbackClassifyIntent('怎么提升本地搜索召回率？').intent, 'qa')
  assert.equal(capsuleIntent.fallbackClassifyIntent('帮我总结一下刚才的会议纪要').intent, 'qa')
  assert.equal(capsuleIntent.fallbackClassifyIntent('明天下午三点同步产品路线图，重点对齐悬浮窗体验').intent, 'note')

  // --- 5. Manifest v2.4.0, Exposed Capabilities (`provides.actions`), & Headless Single-Loop Tools ---
  const manifest = JSON.parse(readFileSync(join(ROOT, 'app.json'), 'utf8'))
  assert.equal(manifest.id, 'knowledge-studio')
  assert.equal(manifest.name, '随记')
  assert.equal(manifest.version, '2.6.0')
  assert.equal(manifest.displayMode, 'sidebar')
  assert.equal(manifest.hasMainView, true)
  assert.equal(manifest.runtime.floating.entry, 'ui/floating.html')
  assert.equal(manifest.runtime.floating.width, 360)
  assert.equal(manifest.runtime.floating.height, 44)
  assert.equal(manifest.runtime.hotkeys[0].shortcut, 'Alt+Space')

  assert.ok(Array.isArray(manifest.provides?.actions), 'app.json must declare provides.actions')
  const searchAction = manifest.provides.actions.find((a) => a.name === 'searchNotes')
  const openAction = manifest.provides.actions.find((a) => a.name === 'openNote')
  const saveAction = manifest.provides.actions.find((a) => a.name === 'saveNote')
  const exitIngestAction = manifest.provides.actions.find((a) => a.name === 'exitAndIngestNote')
  const extractSourceAction = manifest.provides.actions.find((a) => a.name === 'extractSource')
  assert.equal(searchAction?.title, '搜索笔记')
  assert.equal(searchAction?.mode, 'headless')
  assert.equal(searchAction?.readOnly, true)
  assert.equal(searchAction?.handler, 'handlers/search-notes.mjs')
  assert.equal(searchAction?.allowOtherApps, true)
  assert.equal(searchAction?.allowDsh, false)
  assert.equal(searchAction?.allowPlugins, true)
  assert.equal(openAction?.title, '打开笔记')
  assert.equal(openAction?.mode, 'ui-rpc')
  assert.equal(openAction?.wakeMode, 'auto')
  assert.equal(openAction?.readOnly, false)
  assert.equal(openAction?.allowOtherApps, true)
  assert.equal(openAction?.allowDsh, false)
  assert.equal(openAction?.allowPlugins, true)
  assert.equal(saveAction?.title, '静默入库')
  assert.equal(saveAction?.mode, 'headless')
  assert.equal(saveAction?.handler, 'handlers/save-note.mjs')
  assert.equal(saveAction?.readOnly, false)
  assert.equal(saveAction?.allowOtherApps, true)
  assert.equal(saveAction?.allowDsh, false)
  assert.equal(saveAction?.allowPlugins, true)

  // --- 6. Wave-2 Single-Loop Headless Self-Runtime Tools (`suiji_exit_and_ingest` & `suiji_extract_source`) ---
  assert.equal(exitIngestAction?.title, '退出并入库')
  assert.equal(exitIngestAction?.runtimeToolName, 'suiji_exit_and_ingest')
  assert.equal(exitIngestAction?.mode, 'headless')
  assert.equal(exitIngestAction?.handler, 'handlers/save-note.mjs')
  assert.equal(exitIngestAction?.exposeToSelfRuntime, true)
  assert.equal(exitIngestAction?.allowDsh, false)
  assert.equal(exitIngestAction?.allowOtherApps, false)
  assert.equal(exitIngestAction?.allowPlugins, false)

  assert.equal(extractSourceAction?.title, '提取来源内容')
  assert.equal(extractSourceAction?.runtimeToolName, 'suiji_extract_source')
  assert.equal(extractSourceAction?.mode, 'headless')
  assert.equal(extractSourceAction?.handler, 'handlers/extract-source.mjs')
  assert.equal(extractSourceAction?.readOnly, true)
  assert.equal(extractSourceAction?.exposeToSelfRuntime, true)
  assert.equal(extractSourceAction?.allowDsh, false)
  assert.equal(extractSourceAction?.allowOtherApps, false)
  assert.equal(extractSourceAction?.allowPlugins, false)

  // Verify ONLY `openNote` is `ui-rpc` in app.json
  const uiRpcActions = manifest.provides.actions.filter((a) => a.mode === 'ui-rpc')
  assert.deepEqual(
    uiRpcActions.map((a) => a.name),
    ['openNote'],
    'Only openNote should remain ui-rpc to avoid dual-window WS hijacking',
  )

  // Verify openNote resolution helper
  const resolvedOpen = capHandlers.resolveOpenNoteTarget(obsVault, '设计/系统架构.md', '')
  assert.equal(resolvedOpen?.id, '设计/系统架构.md')

  // --- 7. Global Grouped `#` / `@` / `/` Composer Triggers Builder + `/word` & `/ppt` Convergence ---
  const triggeredActions = []
  const chipTriggers = composerTriggers.buildSuijiComposerTriggers({
    items: obsVault.getIndex().items,
    folders: obsVault.getFolders(),
    allTags: obsVault.getAllTags(),
    attachContextChips: true,
    onSlashAction: (actionId) => {
      triggeredActions.push(actionId)
      return true
    },
  })
  assert.deepEqual(
    chipTriggers.map((t) => t.char),
    ['#', '@', '/'],
  )
  const hashTrigger = chipTriggers.find((t) => t.char === '#')
  const atTrigger = chipTriggers.find((t) => t.char === '@')
  const slashTrigger = chipTriggers.find((t) => t.char === '/')
  assert.ok(hashTrigger.items.length > 0, '# trigger must list vault tags with counts')
  assert.ok(hashTrigger.items.every((it) => it.group === '标签' && it.icon && it.insertText.startsWith('#') && it.insertText.endsWith(' ')))
  assert.ok(atTrigger.items.some((it) => it.kind === 'note' && it.group === '笔记' && it.icon && it.chip), '@ trigger must group notes under 笔记 with lucide icon & chip')
  assert.ok(atTrigger.items.some((it) => it.kind === 'folder' && it.group === '目录' && it.icon && it.chip), '@ trigger must group folders under 目录 with lucide icon & chip')
  assert.equal(atTrigger.onSelect?.(atTrigger.items[0]), 'consume')

  // Grouped slash commands (`添加`, `导出与生成`, `指令`) + secondaryLabel + lucide icons
  const slashGroups = Array.from(new Set(slashTrigger.items.map((it) => it.group)))
  assert.deepEqual(slashGroups, ['添加', '导出与生成', '指令'])
  assert.ok(slashTrigger.items.every((it) => Boolean(it.icon && it.secondaryLabel && it.description)))
  const wordCmd = slashTrigger.items.find((it) => it.id === 'cmd-word')
  const pptCmd = slashTrigger.items.find((it) => it.id === 'cmd-ppt')
  assert.equal(wordCmd?.label, '导出 Word')
  assert.equal(wordCmd?.secondaryLabel, 'word')
  assert.equal(wordCmd?.group, '导出与生成')
  assert.equal(pptCmd?.label, '生成 PPT')
  assert.equal(pptCmd?.secondaryLabel, 'ppt')
  assert.equal(pptCmd?.group, '导出与生成')
  assert.equal(slashTrigger.onSelect?.(wordCmd), 'consume')
  assert.equal(slashTrigger.onSelect?.(pptCmd), 'consume')
  assert.deepEqual(triggeredActions, ['export-word', 'export-ppt'])

  // parseSlashArtifactCommand pure parser
  assert.deepEqual(composerTriggers.parseSlashArtifactCommand('/word'), { format: 'docx', topic: '' })
  assert.deepEqual(composerTriggers.parseSlashArtifactCommand('/word 2026端侧架构方案'), {
    format: 'docx',
    topic: '2026端侧架构方案',
  })
  assert.deepEqual(composerTriggers.parseSlashArtifactCommand('/ppt 季度总结汇报'), {
    format: 'pptx',
    topic: '季度总结汇报',
  })
  assert.equal(composerTriggers.parseSlashArtifactCommand('/总结 笔记'), null)
  assert.equal(composerTriggers.parseSlashArtifactCommand('普通问答 /word'), null)

  const inlineTriggers = composerTriggers.buildSuijiComposerTriggers({
    items: obsVault.getIndex().items,
    folders: obsVault.getFolders(),
    allTags: obsVault.getAllTags(),
    attachContextChips: false,
  })
  const inlineAt = inlineTriggers.find((t) => t.char === '@')
  const firstNoteOpt = inlineAt.items.find((it) => it.kind === 'note')
  assert.ok(firstNoteOpt.insertText.startsWith('@[['), 'inline @ trigger must insert @[[Note]]')
  assert.equal(firstNoteOpt.chip, undefined)

  // --- 7b. Workspace UI State Persistence, Model Persistence & Sent Message Attachments Merge ---
  const modelSel = { provider: 'deepseek', model: 'deepseek-v4-flash', reasoningEffort: 'high' }
  workspaceState.saveSelectedModel(modelSel)
  assert.deepEqual(workspaceState.loadSelectedModel(), modelSel)

  workspaceState.saveWorkspaceUiState('/obs-vault/', {
    activeView: 'note',
    activeNoteId: '设计/系统架构.md',
    activeExportId: null,
    activeSessionId: 'sess-42',
    leftOpen: true,
    rightOpen: true,
    viewMode: 'source',
    selectedModel: modelSel,
    unreadSessionIds: ['sess-bg-1', 'sess-bg-1'],
  })
  const restoredUi = workspaceState.loadWorkspaceUiState('/obs-vault')
  assert.equal(restoredUi?.activeView, 'note')
  assert.equal(restoredUi?.activeNoteId, '设计/系统架构.md')
  assert.equal(restoredUi?.activeSessionId, 'sess-42')
  assert.equal(restoredUi?.viewMode, 'source')
  assert.deepEqual(restoredUi?.selectedModel, modelSel)
  assert.deepEqual(restoredUi?.unreadSessionIds, ['sess-bg-1'])

  const chipList = workspaceState.attachmentsToContextChips([
    { id: 'att-1', kind: 'note', label: '系统架构', noteId: '设计/系统架构.md', content: '架构正文', meta: '设计' },
  ])
  // Quote chips from AgentOutputView selection-to-chat must append cleanly & dedupe by id or content
  const longQuote = '引用段落：'.repeat(30) + '完整保留末尾内容'
  const withQuote = workspaceState.appendContextChipAttachment(
    [],
    { id: 'quote-100', kind: 'text', label: '引用：「引用段落…」', preview: longQuote, meta: 'AI 回复' },
    'quote-fallback',
  )
  assert.equal(withQuote.length, 1)
  assert.equal(withQuote[0].id, 'quote-100')
  assert.equal(withQuote[0].kind, 'text')
  assert.equal(withQuote[0].content, longQuote, 'quote chip must preserve full preview text')
  assert.equal(withQuote[0].meta, 'AI 回复')
  assert.equal(
    workspaceState.appendContextChipAttachment(
      withQuote,
      { id: 'quote-100', kind: 'text', label: '不同文本', preview: '不同内容' },
      'quote-fallback-2',
    ).length,
    1,
    'quote chip must dedupe by id',
  )
  assert.equal(
    workspaceState.appendContextChipAttachment(
      withQuote,
      { id: 'quote-101', kind: 'text', label: '引用：「引用段落…」', preview: longQuote },
      'quote-fallback-3',
    ).length,
    1,
    'quote chip must dedupe by identical content',
  )
  const withLabelFallback = workspaceState.appendContextChipAttachment(
    withQuote,
    { id: '', kind: 'text', label: '纯标签片段' },
    'quote-fallback-4',
  )
  assert.equal(withLabelFallback.length, 2)
  assert.equal(withLabelFallback[1].id, 'quote-fallback-4')
  assert.equal(withLabelFallback[1].content, '纯标签片段')
  workspaceState.saveSessionMessageAttachments('sess-42', {
    text: '请总结这篇笔记',
    attachments: chipList,
  })
  const mergedHistory = workspaceState.mergeSessionMessageAttachments('sess-42', [
    { id: 'u1', role: 'user', text: '请总结这篇笔记' },
    { id: 'a1', role: 'assistant', text: '总结完成' },
  ])
  assert.equal(mergedHistory[0].attachments?.length, 1)
  assert.equal(mergedHistory[0].attachments?.[0].label, '系统架构')
  workspaceState.clearSessionMessageAttachments('sess-42')
  assert.deepEqual(workspaceState.loadSessionMessageAttachments('sess-42'), [])

  // --- 7c. Session Manager: Steer/Queue, Live Running & Unread Badges, Auto-Reattach ---
  const steerCalls = []
  const queueCalls = []
  let subCallback = null
  globalThis.window.DSHApp.agent.listSessions = async () => ({
    ok: true,
    sessions: [
      { id: 'sess-run', title: '后台任务', running: true, updatedAt: Date.now() },
      { id: 'sess-done', title: '已完成任务', running: false, updatedAt: Date.now() - 1000 },
    ],
  })
  globalThis.window.DSHApp.agent.getSessionMessages = async (sid) => ({
    ok: true,
    sessionId: sid,
    title: '后台任务',
    running: sid === 'sess-run',
    messages: [{ id: 'm1', role: 'user', text: '请总结这篇笔记' }],
    lastAssistantText: '',
    cursor: 1,
    hasMore: false,
    records: [],
  })
  globalThis.window.DSHApp.agent.steer = async (sid, text) => {
    steerCalls.push({ sid, text })
    return { ok: true, sessionId: sid }
  }
  globalThis.window.DSHApp.agent.queue = async (sid, text) => {
    queueCalls.push({ sid, text })
    return { ok: true, sessionId: sid }
  }
  globalThis.window.DSHApp.agent.subscribe = (_sid, cb) => {
    subCallback = cb
    return () => {
      subCallback = null
    }
  }
  globalThis.window.DSHApp.agent.wait = async (sid) => {
    subCallback?.({ type: 'text-delta', delta: '恢复中的流式输出' })
    return { ok: true, sessionId: sid, reason: 'idle', state: null, replyText: '恢复中的流式输出', messages: [], records: [] }
  }

  const mgr = new sessionChat.SuijiSessionManager(obsVault)
  const listed = await mgr.listSessions('vault:global', 'sess-run', new Set(['sess-done']))
  assert.equal(listed.find((s) => s.id === 'sess-run')?.running, true)
  assert.equal(listed.find((s) => s.id === 'sess-done')?.unread, true)

  workspaceState.saveSessionMessageAttachments('sess-run', {
    text: '请总结这篇笔记',
    attachments: chipList,
  })
  const loadedRun = await mgr.loadSessionMessages('sess-run')
  assert.equal(loadedRun.running, true)
  assert.equal(loadedRun.messages[0]?.attachments?.[0]?.label, '系统架构')

  await mgr.steerOrQueueInSession({
    sessionId: 'sess-run',
    mode: 'steer',
    userText: '补充关注延迟指标',
    attachments: [],
  })
  await mgr.steerOrQueueInSession({
    sessionId: 'sess-run',
    mode: 'queue',
    userText: '顺便列一个表格',
    attachments: [],
  })
  assert.equal(steerCalls.length, 1)
  assert.ok(steerCalls[0].text.includes('补充关注延迟指标'))
  assert.equal(queueCalls.length, 1)
  assert.ok(queueCalls[0].text.includes('顺便列一个表格'))

  const liveUpdates = []
  const attachedRes = await mgr.attachRunningSession('sess-run', {
    streamAssistantId: 'a-live',
    onStreamUpdate: (u) => liveUpdates.push(u.message.text),
  })
  assert.equal(attachedRes.wasRunning, true)
  assert.ok(liveUpdates.some((t) => t.includes('恢复中的流式输出')))

  // Prefix-cache-friendly composeGroundedPrompt: Turn 1 injects catalog + rules; Turn 2 omits repeated catalog when unchanged
  const turn1Prompt = await mgr.composeGroundedPrompt('总结一下系统架构', [], '设计/系统架构.md', 'sess-prefix')
  assert.ok(turn1Prompt.includes('工作区目录索引'), 'Turn 1 must inject vault catalog')
  assert.ok(turn1Prompt.includes('suiji_exit_and_ingest'), 'Turn 1 must include agent tool rules')
  const turn2Prompt = await mgr.composeGroundedPrompt('继续补充延迟细节', [], '设计/系统架构.md', 'sess-prefix')
  assert.equal(turn2Prompt.includes('工作区目录索引'), false, 'Turn 2 with unchanged catalog must NOT re-inject full catalog')
  assert.equal(turn2Prompt.includes('【单循环智能路由与专属工具规范】'), false, 'Turn 2 must NOT re-inject full rules boilerplate')
  assert.ok(turn2Prompt.includes('继续补充延迟细节'))

  // --- 8. V2.4 Upgrade Structural Guards: Single-Loop, Shared Stream Tracker, UiSelect, Settings, Zero Dual-Window Hijack ---
  const mainSrc = readFileSync(join(ROOT, 'src', 'main.tsx'), 'utf8')
  assert.equal(mainSrc.includes('maxWidth={400}'), false, 'left ResizablePanel must omit maxWidth')
  assert.equal(mainSrc.includes('maxWidth={680}'), false, 'right ResizablePanel must omit maxWidth')
  assert.ok(mainSrc.includes('registerOpenNoteCapabilityHandler'), 'main.tsx must register only openNote as ui-rpc')
  assert.ok(mainSrc.includes('loadSuijiSettings'), 'main.tsx must load declarative DSHApp.settings')
  assert.ok(mainSrc.includes('buildNoteFromTemplate'), 'main.tsx must honor defaultTemplate setting')
  assert.ok(mainSrc.includes('forceNewSession: true'), 'HomeHub submit must always start a brand-new session')
  assert.ok(mainSrc.includes('setAttachments([])'), 'main.tsx must clear composer attachments immediately on send')
  assert.ok(mainSrc.includes('attachRunningSession'), 'main.tsx must auto-reattach running sessions')
  assert.ok(mainSrc.includes('appendContextChipAttachment'), 'main.tsx handleAddContextChip must accept generic/quote chips')

  const homeSrc = readFileSync(join(ROOT, 'src', 'components', 'HomeHub.tsx'), 'utf8')
  assert.ok(homeSrc.includes('<ChatComposer'), 'HomeHub must use global ChatComposer')
  assert.ok(homeSrc.includes('variant="hero"'), 'HomeHub must use hero variant')
  assert.ok(homeSrc.includes('showModelSelector'), 'HomeHub must enable ModelSelectorPopover')
  assert.equal(homeSrc.includes('disabled={chatRunning}'), false, 'HomeHub composer must NEVER disable while chatRunning')
  assert.equal(homeSrc.includes('sj-hero-card'), false, 'HomeHub must remove old hand-rolled sj-hero-card form')

  const rightSrc = readFileSync(join(ROOT, 'src', 'components', 'RightAgentPane.tsx'), 'utf8')
  assert.ok(rightSrc.includes('showModelSelector'), 'RightAgentPane must enable ModelSelectorPopover')
  assert.ok(rightSrc.includes('ContextMenu'), 'RightAgentPane must provide right-click ContextMenu')
  assert.equal(rightSrc.includes('<svg'), false, 'RightAgentPane must use lucide-react icons instead of hand-drawn SVGs')

  const editorSrc = readFileSync(join(ROOT, 'src', 'components', 'NoteEditorPane.tsx'), 'utf8')
  assert.ok(editorSrc.includes('ContextMenu'), 'NoteEditorPane must provide right-click ContextMenu')
  assert.ok(editorSrc.includes('<UiSelect'), 'NoteEditorPane must use UiSelect instead of native <select>')
  assert.equal(editorSrc.includes('<select'), false, 'NoteEditorPane must NOT contain native <select>')
  assert.equal(editorSrc.includes('<svg'), false, 'NoteEditorPane must use lucide-react icons instead of hand-drawn SVGs')
  assert.equal(editorSrc.includes('>Word<'), false, 'NoteEditorPane header must converge Word button into slash/context menu')
  assert.equal(editorSrc.includes('>PPT<'), false, 'NoteEditorPane header must converge PPT button into slash/context menu')

  const artifactSrc = readFileSync(join(ROOT, 'src', 'components', 'ArtifactViewer.tsx'), 'utf8')
  assert.ok(artifactSrc.includes('<UiSelect'), 'ArtifactViewer must use UiSelect instead of native <select>')
  assert.equal(artifactSrc.includes('<select'), false, 'ArtifactViewer must NOT contain native <select>')

  const tiptapSrc = readFileSync(join(ROOT, 'src', 'components', 'TipTapMarkdownEditor.tsx'), 'utf8')
  assert.equal(tiptapSrc.includes('sj-tt-toolbar'), false, 'TipTapMarkdownEditor must remove permanently-pinned toolbar')
  assert.ok(tiptapSrc.includes('sj-tt-bubble'), 'TipTapMarkdownEditor must render floating BubbleMenu')
  assert.ok(tiptapSrc.includes('lucide-react'), 'TipTapMarkdownEditor must use lucide-react icons')

  const sidebarSrc = readFileSync(join(ROOT, 'src', 'components', 'VaultSidebar.tsx'), 'utf8')
  assert.ok(sidebarSrc.includes('ContextMenu'), 'VaultSidebar must provide right-click ContextMenu')
  assert.ok(sidebarSrc.includes('MoreHorizontal'), 'VaultSidebar must use quiet MoreHorizontal trigger')
  assert.equal(sidebarSrc.includes('<svg'), false, 'VaultSidebar must use lucide-react icons instead of hand-drawn SVGs')

  const floatingSrc = readFileSync(join(ROOT, 'src', 'floating.tsx'), 'utf8')
  assert.ok(floatingSrc.includes('variant="compact-rect"'), 'floating.tsx must use compact-rect variant')
  assert.ok(floatingSrc.includes('triggerPlacement="below"'), 'floating.tsx must set triggerPlacement="below"')
  assert.equal(
    floatingSrc.includes('showModelSelector'),
    false,
    'floating.tsx single-line 360x44 bar must not squeeze textarea with inline ModelSelectorPopover (inherits selectedModel via storage sync)',
  )
  assert.ok(floatingSrc.includes('LS_SELECTED_MODEL_KEY'), 'floating.tsx must sync selectedModel from main window')
  assert.ok(floatingSrc.includes('steerOrQueueInSession'), 'floating.tsx must support Steer & Queue')
  assert.equal(floatingSrc.includes('registerHandler'), false, 'floating.tsx must NEVER hijack ui-rpc capability handlers')
  assert.equal(floatingSrc.includes('registerSuijiAgentCapabilityHandlers'), false, 'floating.tsx must NOT register duplicate ui-rpc handlers')
  assert.ok(floatingSrc.includes('floatingQuickSave'), 'floating.tsx must honor floatingQuickSave setting')
  assert.ok(floatingSrc.includes('setTheme'), 'floating.tsx must sync theme via window.dshFloating.setTheme')

  const ingestSrc = readFileSync(join(ROOT, 'src', 'ingest.ts'), 'utf8')
  assert.equal(ingestSrc.includes('createSession'), false, 'ingest.ts must NEVER spawn nested Agent sessions')
  assert.ok(ingestSrc.includes('ocr?.recognize') || ingestSrc.includes('ocrApi?.recognize'), 'ingest.ts must use DSHApp.ocr.recognize')

  const buildScriptSrc = readFileSync(join(ROOT, 'scripts', 'build.mjs'), 'utf8')
  assert.ok(buildScriptSrc.includes("resolvePackage('lucide-react')"), 'scripts/build.mjs must check resolvePackage(lucide-react)')
  assert.ok(buildScriptSrc.includes("join(PKG_ROOT, 'node_modules')"), 'scripts/build.mjs must include package node_modules in nodePaths')

  const floatingCss = readFileSync(join(ROOT, 'ui', 'floating.css'), 'utf8')
  assert.equal(/padding:\s*6px/.test(floatingCss), false, 'ui/floating.css must remove outer padding: 6px')

  const mainCss = readFileSync(join(ROOT, 'ui', 'styles.css'), 'utf8')
  assert.ok(
    /:root\[data-shell="embedded"\]\s*\.sj-topbar\s*\{[^}]*display:\s*none/.test(mainCss),
    'ui/styles.css must hide .sj-topbar in embedded mode',
  )
  assert.ok(mainCss.includes('.sj-ctx-menu'), 'ui/styles.css must define custom ContextMenu styles')

  const sessionChatSrc = readFileSync(join(ROOT, 'src', 'session-chat.ts'), 'utf8')
  assert.ok(sessionChatSrc.includes('createBridgeStreamTracker'), 'session-chat.ts must use shared createBridgeStreamTracker from dsh-app-center-ui')
  assert.equal(sessionChatSrc.includes('createLiveSessionStreamTracker'), false, 'session-chat.ts must remove legacy custom createLiveSessionStreamTracker')
  assert.ok(sessionChatSrc.includes('suiji_exit_and_ingest'), 'session-chat.ts must instruct suiji_exit_and_ingest')
  assert.ok(sessionChatSrc.includes('suiji_extract_source'), 'session-chat.ts must instruct suiji_extract_source')

  // Test headless handler `handlers/search-notes.mjs` via child process stdin/stdout
  const handlerPath = join(ROOT, searchAction.handler)
  assert.ok(existsSync(handlerPath), 'handlers/search-notes.mjs must exist')

  const tempAppDir = join(workDir, 'headless-app')
  mkdirSync(join(tempAppDir, 'vault', '设计'), { recursive: true })
  mkdirSync(join(tempAppDir, 'vault', '.obsidian'), { recursive: true })
  mkdirSync(join(tempAppDir, 'vault', '.trash'), { recursive: true })
  writeFileSync(join(tempAppDir, 'vault', '.obsidian', 'hidden.md'), '# Hidden')
  writeFileSync(join(tempAppDir, 'vault', '.trash', 'deleted.md'), '# Deleted')
  writeFileSync(
    join(tempAppDir, 'vault', '欢迎使用随记.md'),
    '---\ntags: [使用指南, 随记]\naliases: [Welcome]\nupdated: 2026-12-25\n---\n这是一个支持双向链接与 #本地优先 的知识库。',
  )
  writeFileSync(
    join(tempAppDir, 'vault', '设计', '架构草案.md'),
    '---\ntags: [架构]\n---\n讨论 Typert 能力暴露与零拷贝检索方案。',
  )

  const runSearch = (appDir, input) => {
    const res = spawnSync(process.execPath, [handlerPath], {
      input: JSON.stringify({ appId: 'knowledge-studio', appDir, action: 'searchNotes', input }),
      encoding: 'utf8',
    })
    assert.equal(res.status, 0, `search-notes.mjs exited ${res.status}: ${res.stderr}`)
    return JSON.parse(res.stdout)
  }

  const rQuery = runSearch(tempAppDir, { query: 'Typert', limit: 5 })
  assert.equal(rQuery.ok, true)
  assert.equal(rQuery.result.total, 1)
  assert.equal(rQuery.result.notes[0].path, '设计/架构草案.md')
  assert.equal(rQuery.result.notes[0].title, '架构草案')
  assert.ok(rQuery.result.notes[0].snippet.includes('Typert'))
  assert.deepEqual(rQuery.result.notes[0].tags, ['架构'])

  const rTag = runSearch(tempAppDir, { tag: '本地优先' })
  assert.equal(rTag.ok, true)
  assert.equal(rTag.result.notes.length, 1)
  assert.equal(rTag.result.notes[0].path, '欢迎使用随记.md')

  const rAll = runSearch(tempAppDir, { limit: 1 })
  assert.equal(rAll.ok, true)
  assert.equal(rAll.result.total, 2, 'must exclude .obsidian and .trash')
  assert.equal(rAll.result.notes.length, 1, 'must respect limit')

  const rEmpty = runSearch(join(workDir, 'non-existent-app'), { query: 'anything' })
  assert.equal(rEmpty.ok, true)
  assert.deepEqual(rEmpty.result.notes, [])
  assert.equal(rEmpty.result.total, 0)

  // Test headless silent ingest handler `handlers/save-note.mjs` via child process stdin/stdout
  const saveHandlerPath = join(ROOT, saveAction.handler)
  assert.ok(existsSync(saveHandlerPath), 'handlers/save-note.mjs must exist')

  const runSave = (appDir, input) => {
    const res = spawnSync(process.execPath, [saveHandlerPath], {
      input: JSON.stringify({ appId: 'knowledge-studio', appDir, action: 'saveNote', input }),
      encoding: 'utf8',
    })
    return { status: res.status, body: JSON.parse(res.stdout), stderr: res.stderr }
  }

  const s1 = runSave(tempAppDir, {
    title: '后台静默笔记',
    folder: '研究/2026',
    tags: ['#后台', '静默'],
    aliases: ['SilentNote'],
    links: ['欢迎使用随记'],
    content: '无需唤起随记界面即可写入标准 Obsidian Markdown 笔记。',
  })
  assert.equal(s1.status, 0, s1.stderr)
  assert.equal(s1.body.ok, true)
  assert.equal(s1.body.result.saved, true)
  assert.equal(s1.body.result.path, '研究/2026/后台静默笔记.md')
  assert.equal(s1.body.result.appended, false)
  const s1Disk = readFileSync(join(tempAppDir, 'vault', '研究', '2026', '后台静默笔记.md'), 'utf8')
  assert.ok(s1Disk.includes('tags: [后台, 静默]'))
  assert.ok(s1Disk.includes('aliases: [SilentNote]'))
  assert.ok(s1Disk.includes('- [[欢迎使用随记]]'))

  // Duplicate title allocates unique file by default
  const sDup = runSave(tempAppDir, {
    title: '后台静默笔记',
    folder: '研究/2026',
    content: '第二份同名笔记内容。',
  })
  assert.equal(sDup.status, 0)
  assert.equal(sDup.body.result.path, '研究/2026/后台静默笔记 2.md')

  // Append mode appends into existing note without creating a duplicate
  const sAppend = runSave(tempAppDir, {
    title: '后台静默笔记',
    folder: '研究/2026',
    append: true,
    content: '追加的新段落内容。',
  })
  assert.equal(sAppend.status, 0)
  assert.equal(sAppend.body.result.appended, true)
  assert.equal(sAppend.body.result.path, '研究/2026/后台静默笔记.md')
  assert.ok(
    readFileSync(join(tempAppDir, 'vault', '研究', '2026', '后台静默笔记.md'), 'utf8').includes('追加的新段落内容。'),
  )

  // Silent local file ingest via `source`
  const sampleSrcPath = join(workDir, 'clipboard-snippet.txt')
  writeFileSync(sampleSrcPath, '来自其他应用或全局快捷键的静默文件内容。', 'utf8')
  const sFile = runSave(tempAppDir, { source: sampleSrcPath, folder: '导入' })
  assert.equal(sFile.status, 0)
  assert.equal(sFile.body.result.saved, true)
  assert.equal(sFile.body.result.path, '导入/clipboard-snippet.md')

  // Path traversal & dot-dir protection
  const sBad = runSave(tempAppDir, { folder: '../escape', content: 'nope' })
  assert.equal(sBad.body.ok, false)
  const sDot = runSave(tempAppDir, { folder: '.obsidian/hack', content: 'nope' })
  assert.equal(sDot.body.ok, false)

  // Saved note is immediately discoverable by headless searchNotes
  const rAfterSave = runSearch(tempAppDir, { query: '后台静默笔记' })
  assert.equal(rAfterSave.ok, true)
  assert.ok(rAfterSave.result.notes.some((n) => n.path === '研究/2026/后台静默笔记.md'))

  // Test headless `exitAndIngestNote` action via handlers/save-note.mjs (returns shouldExit: true & honors settings.json)
  const runExitSave = (appDir, input) => {
    const res = spawnSync(process.execPath, [saveHandlerPath], {
      input: JSON.stringify({ appId: 'knowledge-studio', appDir, action: 'exitAndIngestNote', input }),
      encoding: 'utf8',
    })
    return { status: res.status, body: JSON.parse(res.stdout), stderr: res.stderr }
  }
  const sExit = runExitSave(tempAppDir, {
    title: '单循环无头入库',
    folder: '设计',
    tags: ['#Agent', '双链'],
    links: ['欢迎使用随记'],
    content: '# 单循环无头入库\n\n无需 ui-rpc 即可原子写入并结束本轮对话。',
  })
  assert.equal(sExit.status, 0, sExit.stderr)
  assert.equal(sExit.body.ok, true)
  assert.equal(sExit.body.result.saved, true)
  assert.equal(sExit.body.result.shouldExit, true)
  assert.equal(sExit.body.result.path, '设计/单循环无头入库.md')

  // Test headless `exitAndIngestNote` with non-MD `source` -> copies original to attachments/, preserves full body & returns compact excerpt
  const sampleHtmlSrc = join(workDir, 'guide.html')
  writeFileSync(
    sampleHtmlSrc,
    `<html><head><title>原生保留测试</title></head><body><h1>第一章</h1><p>${'完整正文测试。'.repeat(200)}</p></body></html>`,
    'utf8',
  )
  const sExitSrc = runExitSave(tempAppDir, { source: sampleHtmlSrc, tags: ['测试'] })
  assert.equal(sExitSrc.status, 0, sExitSrc.stderr)
  assert.equal(sExitSrc.body.ok, true)
  assert.equal(sExitSrc.body.result.saved, true)
  assert.ok(sExitSrc.body.result.attachmentPath && sExitSrc.body.result.attachmentPath.startsWith('attachments/guide'))
  assert.ok(existsSync(join(tempAppDir, 'vault', sExitSrc.body.result.attachmentPath)))
  assert.ok(sExitSrc.body.result.excerpt.length <= 520, 'Headless receipt excerpt must stay compact')
  const savedHtmlNoteText = readFileSync(sExitSrc.body.result.absPath, 'utf8')
  assert.ok(savedHtmlNoteText.includes('# 第一章'))
  assert.ok(savedHtmlNoteText.includes(`[[${sExitSrc.body.result.attachmentPath}]]`))

  // Test headless settings.json vaultPath + autoTag=false support
  const customVaultAppDir = join(workDir, 'custom-vault-app')
  const customVaultDir = join(workDir, 'my-external-obsidian')
  mkdirSync(join(customVaultAppDir, 'data'), { recursive: true })
  mkdirSync(customVaultDir, { recursive: true })
  writeFileSync(
    join(customVaultAppDir, 'data', 'settings.json'),
    JSON.stringify({ vaultPath: customVaultDir, autoTag: false }),
    'utf8',
  )
  const sCustomVault = runExitSave(customVaultAppDir, {
    title: '外部工作区笔记',
    content: '自动写入 settings.json 指定的外部工作区且不自动加标签。',
  })
  assert.equal(sCustomVault.status, 0, sCustomVault.stderr)
  assert.equal(sCustomVault.body.ok, true)
  assert.equal(sCustomVault.body.result.vaultPath, customVaultDir)
  assert.deepEqual(sCustomVault.body.result.tags, [])
  assert.ok(existsSync(join(customVaultDir, '外部工作区笔记.md')))
  const rCustomSearch = runSearch(customVaultAppDir, { query: '外部工作区' })
  assert.equal(rCustomSearch.ok, true)
  assert.equal(rCustomSearch.result.total, 1)

  // Test headless deterministic `handlers/extract-source.mjs`
  const extractHandlerPath = join(ROOT, extractSourceAction.handler)
  assert.ok(existsSync(extractHandlerPath), 'handlers/extract-source.mjs must exist')
  const runExtract = (input) => {
    const res = spawnSync(process.execPath, [extractHandlerPath], {
      input: JSON.stringify({ appId: 'knowledge-studio', appDir: tempAppDir, action: 'extractSource', input }),
      encoding: 'utf8',
    })
    return { status: res.status, body: JSON.parse(res.stdout), stderr: res.stderr }
  }
  const exTxt = runExtract({ source: sampleSrcPath })
  assert.equal(exTxt.status, 0, exTxt.stderr)
  assert.equal(exTxt.body.ok, true)
  assert.equal(exTxt.body.result.extracted, true)
  assert.equal(exTxt.body.result.kind, 'text')
  assert.ok(exTxt.body.result.text.includes('来自其他应用或全局快捷键'))

  const sampleBinPath = join(workDir, 'sheet.xlsx')
  writeFileSync(sampleBinPath, Buffer.from([0x50, 0x4b, 0x03, 0x04]))
  const exUnsupported = runExtract({ source: sampleBinPath })
  assert.equal(exUnsupported.status, 0, exUnsupported.stderr)
  assert.equal(exUnsupported.body.ok, true)
  assert.equal(exUnsupported.body.result.extracted, false)
  assert.equal(exUnsupported.body.result.kind, 'unsupported')
  assert.ok(exUnsupported.body.result.fallbackHint.includes('suiji_exit_and_ingest'))

  // --- Embedded image, multimedia & full Obsidian syntax preprocessing + vault-wide resolution ---
  assert.equal(mdRoundtrip.isImageFilePath('attachments/3.jpeg'), true)
  assert.equal(mdRoundtrip.isImageFilePath('diagram.PNG'), true)
  assert.equal(mdRoundtrip.isImageFilePath('基准图'), false)
  assert.equal(mdRoundtrip.isImageFilePath('设计/系统架构.md'), false)
  assert.equal(mdRoundtrip.classifyObsidianEmbedMedia('attachments/clip.m4a'), 'audio')
  assert.equal(mdRoundtrip.classifyObsidianEmbedMedia('attachments/demo.mp4'), 'video')
  assert.equal(mdRoundtrip.classifyObsidianEmbedMedia('attachments/paper.pdf#page=3'), 'pdf')
  assert.deepEqual(mdRoundtrip.parseObsidianImageAlias('360'), { alt: '', width: 360 })
  assert.deepEqual(mdRoundtrip.parseObsidianImageAlias('架构图|480'), { alt: '架构图', width: 480 })

  const preprocessedObs = mdRoundtrip.preprocessObsidianMarkdown(
    [
      '> [!tip]- 折叠提示',
      '> 包含 ==重点高亮== 与 $E = mc^2$ 以及 %%隐藏注释%%',
      '',
      '$$',
      '\\sum_{i=1}^n x_i',
      '$$',
      '',
      '看图：![[attachments/3.jpeg|360]] 与 ![架构图|400](attachments/3.jpeg) 与 ![[基准图]]',
      '![[attachments/通话录音.m4a]]',
      '![[attachments/1706.03762v7.pdf#page=1]]',
    ].join('\n'),
  )
  assert.ok(preprocessedObs.includes('data-obsidian-callout="true" data-callout-type="tip" data-fold="-"'))
  assert.ok(preprocessedObs.includes('<mark data-obsidian-highlight="true">重点高亮</mark>'))
  assert.ok(preprocessedObs.includes('data-obsidian-comment="true"'))
  assert.ok(preprocessedObs.includes('data-obsidian-math="inline"'))
  assert.ok(preprocessedObs.includes('data-obsidian-math="block"'))
  assert.ok(
    preprocessedObs.includes('<img data-obsidian-embed="true" data-target="attachments/3.jpeg" data-alias="360" data-width="360"'),
    'Obsidian image width modifier should preprocess to <img data-width="360">',
  )
  assert.ok(
    preprocessedObs.includes('<img src="attachments/3.jpeg" alt="架构图|400" data-width="400" />'),
    'Standard Markdown image width modifier should preprocess to <img data-width="400">',
  )
  assert.ok(
    preprocessedObs.includes('data-obsidian-media="true" data-media-kind="audio" data-target="attachments/通话录音.m4a"'),
    'Obsidian audio embed should preprocess to audio media node',
  )
  assert.ok(
    preprocessedObs.includes('data-obsidian-media="true" data-media-kind="pdf" data-target="attachments/1706.03762v7.pdf#page=1"'),
    'Obsidian PDF embed with #page=1 should preprocess to pdf media node',
  )
  assert.ok(
    preprocessedObs.includes('<span data-wikilink="基准图" data-alias="" data-embed="true">基准图</span>'),
    'Non-media Obsidian note transclusion must remain wikilink embed span',
  )

  // Non-WAV audio (.m4a) ingest must succeed cleanly by saving attachment & embedding ![[attachments/...m4a]]
  const m4aRes = await testIngest.ingestBrowserFile(
    {
      name: 'voice-memo.m4a',
      type: 'audio/mp4',
      arrayBuffer: async () => new Uint8Array([0x00, 0x00, 0x00, 0x20]).buffer,
    },
    '',
    { onUpdate: () => {} },
  )
  assert.equal(m4aRes.status, 'ready', '.m4a audio must import cleanly as playable embedded media note')
  assert.ok(m4aRes.attachmentPath && m4aRes.attachmentPath.endsWith('.m4a'))
  assert.ok((diskFiles.get(`/obs-vault/${m4aRes.notePath}`) || '').includes(`![[${m4aRes.attachmentPath}]]`))
  assert.equal(obsVault.resolveVaultMediaRelPath('voice-memo.m4a'), m4aRes.attachmentPath)

  const imgCands = imageResolver.buildVaultImageCandidates(
    'attachments/3.jpeg',
    '/Users/demo/ObsidianVault',
    '阅读笔记',
  )
  assert.ok(imgCands.includes('/Users/demo/ObsidianVault/attachments/3.jpeg'))
  const bareCands = imageResolver.buildVaultImageCandidates(
    'cover.png',
    '/Users/demo/ObsidianVault',
    '阅读笔记',
  )
  assert.equal(bareCands[0], '/Users/demo/ObsidianVault/阅读笔记/cover.png')
  assert.ok(bareCands.includes('/Users/demo/ObsidianVault/attachments/cover.png'))

  const srcFiles = [...collectSourceFiles(join(ROOT, 'src')), join(ROOT, 'scripts', 'build.mjs')]
  for (const fp of srcFiles) {
    const body = readFileSync(fp, 'utf8')
    assert.equal(
      body.includes('dsh-visual-chat'),
      false,
      `Stale dsh-visual-chat reference found in ${fp}`,
    )
  }

  console.log(
    '[test-suiji] PASS: native Obsidian vault, YAML aliases/![[embed]], preset zero-session + unknown-file hidden Agent, capsule intent, GenUI wiring, app.json provides.actions (searchNotes/openNote), and headless search-notes.mjs verified.',
  )
} finally {
  rmSync(workDir, { recursive: true, force: true })
}
