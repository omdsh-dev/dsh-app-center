/**
 * Unit tests for `@deepseek-ai/dsh-app-ui`.
 * Verifies:
 *   1. ESM & standalone browser exports + `.d.ts` artifacts
 *   2. Markdown, display/inline math, citation (`[p.N]`, `[第N页]`, `[[note]]`), and visual-fence parsing
 *   3. Timeline measurement & QuickEdit annotation region math
 *   4. React SSR rendering of AgentOutputView (build + chat + history + context chips),
 *      CompactChatDock (input + voice + expandable response), QuickEditOverlay, TimelineView, MarkdownRich
 *   5. `/uiux-design` CSS invariants (zero bounce overshoot, zero left colored stripes, zero backdrop-filter,
 *      DSH host token mapping, container queries, tabular-nums, prefers-reduced-motion)
 */
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { describe, it } from 'node:test'
import { fileURLToPath } from 'node:url'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

const pkgRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const distDir = join(pkgRoot, 'dist')

const ui = await import(join(distDir, 'index.js'))

describe('@deepseek-ai/dsh-app-ui exports & build artifacts', () => {
  it('emits dist/index.js, dist/index.d.ts, dist/browser.js, dist/browser.d.ts, dist/styles.css', () => {
    for (const file of ['index.js', 'index.d.ts', 'browser.js', 'browser.d.ts', 'styles.css']) {
      assert.ok(existsSync(join(distDir, file)), `missing build artifact dist/${file}`)
    }
  })

  it('exports all core components and utilities from dist/index.js', () => {
    const required = [
      'AgentOutputView',
      'CompactChatDock',
      'QuickEditOverlay',
      'MarkdownRich',
      'TimelineView',
      'VoiceButton',
      'ResizablePanel',
      'ResizeHandle',
      'useResizableWidth',
      'clampWidth',
      'parseRichMarkdown',
      'parseInlineTokens',
      'extractVisualFences',
      'extractCitations',
      'parseTimelineData',
      'measureTimelineTasks',
      'computeAnnotationRegion',
      'formatElapsedMmSs',
      'formatLiveActivityLabel',
      'formatRelativeTime',
      'encodePcm16Wav',
    ]
    for (const key of required) {
      assert.equal(typeof ui[key], 'function', `expected export "${key}" to be a function`)
    }
  })

  it('standalone browser bundle exposes globalThis.DSHAppUI mount helpers', async () => {
    const code = await readFile(join(distDir, 'browser.js'), 'utf8')
    assert.ok(code.length > 1000, 'browser bundle should be non-empty')
    // Execute in globalThis context to verify IIFE attaches DSHAppUI
    const fn = new Function(code)
    fn()
    const api = globalThis.DSHAppUI
    assert.ok(api, 'globalThis.DSHAppUI should be attached')
    assert.equal(api.version, '0.1.0')
    assert.equal(typeof api.mountAgentOutputView, 'function')
    assert.equal(typeof api.mountCompactChatDock, 'function')
    assert.equal(typeof api.mountQuickEditOverlay, 'function')
    assert.equal(typeof api.mountResizablePanel, 'function')
    assert.equal(typeof api.useResizableWidth, 'function')
    assert.equal(typeof api.Components.ResizablePanel, 'function')
    assert.equal(typeof api.Components.ResizeHandle, 'function')
    assert.equal(typeof api.extractVisualFences, 'function')
    assert.equal(typeof api.extractCitations, 'function')
  })
})

describe('MarkdownRich parser: markdown, math, citations, visual fences', () => {
  it('parses visual fenced blocks (svg, html, diagram, json visual) with metadata', () => {
    const md = [
      '# Overview',
      '',
      '```visual-svg title="Attention Map" caption="Layer 4 weights"',
      '<svg viewBox="0 0 100 40"><rect width="100" height="40"/></svg>',
      '```',
      '',
      '```visual-html height=320',
      '<!-- title: Interactive Chart -->',
      '<div>Chart</div>',
      '```',
      '',
      '```visual',
      '{"kind":"diagram","title":"Pipeline","content":"A -> B"}',
      '```',
      '',
      '```dsh-ui title="Live Chart"',
      '<div data-genui="chart">ECharts payload</div>',
      '```',
    ].join('\n')

    const visuals = ui.extractVisualFences(md)
    assert.equal(visuals.length, 4)
    assert.equal(visuals[0].kind, 'svg')
    assert.equal(visuals[0].title, 'Attention Map')
    assert.equal(visuals[0].caption, 'Layer 4 weights')
    assert.match(visuals[0].content, /<svg/)

    assert.equal(visuals[1].kind, 'html')
    assert.equal(visuals[1].title, 'Interactive Chart')
    assert.equal(visuals[1].height, 320)

    assert.equal(visuals[2].kind, 'diagram')
    assert.equal(visuals[2].title, 'Pipeline')
    assert.equal(visuals[2].content, 'A -> B')

    assert.equal(visuals[3].kind, 'dsh-ui')
    assert.equal(visuals[3].title, 'Live Chart')
    assert.equal(visuals[3].rawLanguage, 'dsh-ui')
    assert.match(visuals[3].content, /ECharts payload/)
  })

  it('extracts page citations ([p.N], [第N页]) and wiki note links ([[note|label]])', () => {
    const md = 'See [p.12], [p. 3], [第5页], and related notes [[arch-doc]] or [[note-42|Design Spec]].'
    const cits = ui.extractCitations(md)
    assert.equal(cits.length, 5)
    assert.deepEqual(cits[0], { kind: 'page', raw: '[p.12]', page: 12, label: 'p.12' })
    assert.deepEqual(cits[1], { kind: 'page', raw: '[p. 3]', page: 3, label: 'p.3' })
    assert.deepEqual(cits[2], { kind: 'page', raw: '[第5页]', page: 5, label: 'p.5' })
    assert.deepEqual(cits[3], { kind: 'note', raw: '[[arch-doc]]', noteRef: 'arch-doc', label: 'arch-doc' })
    assert.deepEqual(cits[4], { kind: 'note', raw: '[[note-42|Design Spec]]', noteRef: 'note-42', label: 'Design Spec' })
  })

  it('handles inline/display math, avoids currency false positives, and strips unsafe javascript: links', () => {
    const blocks = ui.parseRichMarkdown('$$\nE = mc^2\n$$\n\nPrice is $10 to $20, while $x^2 + y^2 = r^2$ and [bad](javascript:alert(1)) or [ok](https://example.com).')
    assert.equal(blocks[0].type, 'math')
    assert.equal(blocks[0].latex, 'E = mc^2')

    const tokens = ui.parseInlineTokens(blocks[1].text)
    const mathTokens = tokens.filter((t) => t.type === 'math')
    assert.equal(mathTokens.length, 1)
    assert.equal(mathTokens[0].value, 'x^2 + y^2 = r^2')

    const linkTokens = tokens.filter((t) => t.type === 'link')
    assert.equal(linkTokens.length, 1)
    assert.equal(linkTokens[0].href, 'https://example.com')
  })

  it('parses markdown tables, blockquotes, lists, and code fences cleanly', () => {
    const md = [
      '> Important note',
      '',
      '| Name | Latency |',
      '| --- | --- |',
      '| Primary | 120ms |',
      '',
      '```ts',
      'const x = 1',
      '```',
    ].join('\n')
    const blocks = ui.parseRichMarkdown(md)
    assert.deepEqual(blocks.map((b) => b.type), ['blockquote', 'table', 'code'])
    assert.deepEqual(blocks[1].headers, ['Name', 'Latency'])
    assert.deepEqual(blocks[1].rows, [['Primary', '120ms']])
    assert.equal(blocks[2].lang, 'ts')
  })
})

describe('Timeline & QuickEdit helpers', () => {
  it('measures weighted progress across nested serial/parallel timeline tasks', () => {
    const parsed = ui.parseTimelineData({
      activeTreeId: 't1',
      trees: [
        {
          id: 't1',
          title: 'Build App',
          tasks: [
            { id: '1', parent: null, title: 'Design', status: 'done', done: [1, 1] },
            { id: '2', parent: null, title: 'Implement', status: 'active', done: [1, 2] },
          ],
        },
      ],
    })
    assert.ok(parsed)
    const measures = ui.measureTimelineTasks(parsed.trees[0].tasks)
    const root = measures.get(null)
    assert.ok(root)
    assert.equal(root.status, 'active')
    assert.equal(Math.round(root.progress * 100), 75)
  })

  it('computes normalized QuickEdit region from box, arrow, and freehand pen strokes', () => {
    const boxRes = ui.computeAnnotationRegion([{ type: 'box', x: 100, y: 50, w: 200, h: 100 }], 1000, 500)
    assert.deepEqual(boxRes.region, { x: 0.1, y: 0.1, w: 0.2, h: 0.2, viewportWidth: 1000, viewportHeight: 500 })

    const penRes = ui.computeAnnotationRegion(
      [{ type: 'pen', points: [{ x: 20, y: 40 }, { x: 120, y: 140 }] }],
      1000,
      500,
    )
    assert.equal(penRes.region.x, 0.02)
    assert.equal(penRes.region.w, 0.1)
  })
})

describe('React component SSR rendering', () => {
  it('renders AgentOutputView in chat mode with history switcher, scope, context chips, tools, visuals & citations', () => {
    const html = renderToStaticMarkup(
      React.createElement(ui.AgentOutputView, {
        mode: 'chat',
        threadTitle: 'Attention Mechanism',
        scopeLabel: '论文第 3 页',
        activeSessionId: 's1',
        sessions: [
          { id: 's1', title: 'Attention Mechanism', preview: 'Explaining QKV…', updatedAt: Date.now() },
          { id: 's2', title: 'Related Work', preview: 'RNN vs Transformer', updatedAt: Date.now() - 3600_000 },
        ],
        onSelectSession: () => {},
        onNewSession: () => {},
        onDeleteSession: () => {},
        contextChips: [
          { id: 'c1', kind: 'region', label: '图 2 框选区域', meta: 'p.3' },
          { id: 'c2', kind: 'note', label: '周报草稿' },
        ],
        onRemoveContextChip: () => {},
        messages: [
          { id: 'm1', role: 'user', text: '解释这个公式' },
          {
            id: 'm2',
            role: 'assistant',
            text: '核心公式为 $QK^T / \\sqrt{d_k}$，详见 [p.3] 与 [[Transformer 笔记]]。\n\n```visual-svg title="QKV"\n<svg><circle r="5"/></svg>\n```',
            tools: [{ id: 't1', name: 'search_notes', summary: 'query="attention"', status: 'done', durationMs: 84 }],
          },
        ],
        renderMath: (tex) => React.createElement('span', { className: 'katex-mock' }, tex),
        renderVisualBlock: (payload) => React.createElement('div', { className: 'vc-mock' }, payload.title),
        onSend: () => {},
      }),
    )

    assert.match(html, /Attention Mechanism/)
    assert.match(html, /论文第 3 页/)
    assert.match(html, /历史对话/)
    assert.match(html, /图 2 框选区域/)
    assert.match(html, /katex-mock/)
    assert.match(html, /vc-mock/)
    assert.match(html, /p\.3/)
    assert.match(html, /Transformer 笔记/)
    assert.match(html, /search_notes/)
  })

  it('renders AgentOutputView in build mode with live activity, timeline, and completion card', () => {
    const html = renderToStaticMarkup(
      React.createElement(ui.AgentOutputView, {
        mode: 'build',
        appName: 'Focus Timer',
        initialPrompt: 'Create a Pomodoro timer',
        lastAssistantText: 'Done implementing timer controls.',
        isRunning: true,
        elapsedSec: 65,
        liveActivity: { phase: 'tool', toolName: 'write_file', detail: 'src/main.ts', activeSubagents: 2 },
        isCompleted: true,
        onLaunchBuiltApp: () => {},
        onSend: () => {},
      }),
    )
    assert.match(html, /Create a Pomodoro timer/)
    assert.match(html, /01:05/)
    assert.match(html, /Focus Timer/)
    assert.match(html, /立即打开/)
  })

  it('renders CompactChatDock with expandable confirmation card and VoiceButton', () => {
    const html = renderToStaticMarkup(
      React.createElement(ui.CompactChatDock, {
        placeholder: '随手记一条…',
        onSubmit: () => {},
        response: {
          status: 'confirm',
          title: '已归档到随记',
          text: '已创建笔记 [[买咖啡豆]]。',
          actions: [{ id: 'open', label: '打开查看', primary: true, onClick: () => {} }],
        },
      }),
    )
    assert.match(html, /dui-compact-dock/)
    assert.match(html, /已归档到随记/)
    assert.match(html, /买咖啡豆/)
    assert.match(html, /打开查看/)
    assert.match(html, /dui-voice-capsule/)
  })

  it('renders QuickEditOverlay with annotation toolbar and 跳过自动校验 switch', () => {
    const html = renderToStaticMarkup(
      React.createElement(ui.QuickEditOverlay, {
        open: true,
        position: 'absolute',
        onClose: () => {},
        onSubmit: () => {},
      }),
    )
    assert.match(html, /data-position="absolute"/)
    assert.match(html, /框选/)
    assert.match(html, /箭头/)
    assert.match(html, /画笔/)
    assert.match(html, /跳过自动校验/)
    assert.match(html, /role="switch"/)
  })

  it('renders ResizablePanel and ResizeHandle with accessible separator attributes and clamped width', () => {
    assert.equal(ui.clampWidth(100, 220, 500), 220)
    assert.equal(ui.clampWidth(900, 220, 500), 500)
    assert.equal(ui.clampWidth(340.6, 220, 500), 341)

    const leftHtml = renderToStaticMarkup(
      React.createElement(
        ui.ResizablePanel,
        {
          side: 'left',
          defaultWidth: 280,
          minWidth: 200,
          maxWidth: 420,
        },
        React.createElement('div', null, 'Left Rail'),
      ),
    )
    assert.match(leftHtml, /dui-resizable-panel/)
    assert.match(leftHtml, /data-side="left"/)
    assert.match(leftHtml, /width:280px/)
    assert.match(leftHtml, /role="separator"/)
    assert.match(leftHtml, /aria-orientation="vertical"/)
    assert.match(leftHtml, /aria-valuenow="280"/)
    assert.match(leftHtml, /Left Rail/)

    const collapsedHtml = renderToStaticMarkup(
      React.createElement(
        ui.ResizablePanel,
        {
          side: 'right',
          defaultWidth: 380,
          minWidth: 280,
          maxWidth: 640,
          collapsed: true,
        },
        React.createElement('div', null, 'Agent Drawer'),
      ),
    )
    assert.match(collapsedHtml, /data-collapsed="true"/)
    assert.match(collapsedHtml, /width:0/)
    assert.doesNotMatch(collapsedHtml, /role="separator"/)
  })

  it('routes dsh-ui fenced blocks inside AgentOutputView through renderVisualBlock with kind="dsh-ui"', () => {
    const seen = []
    const html = renderToStaticMarkup(
      React.createElement(ui.AgentOutputView, {
        mode: 'chat',
        messages: [
          {
            id: 'm-genui',
            role: 'assistant',
            text: 'Here is a chart:\n\n```dsh-ui\n{"type":"echarts"}\n```',
          },
        ],
        renderVisualBlock: (payload) => {
          seen.push(payload)
          return React.createElement('div', { className: 'genui-block-mock', 'data-kind': payload.kind }, payload.content)
        },
      }),
    )
    assert.equal(seen.length, 1)
    assert.equal(seen[0].kind, 'dsh-ui')
    assert.match(html, /genui-block-mock/)
    assert.match(html, /data-kind="dsh-ui"/)
  })
})

describe('/uiux-design CSS static guardrails', () => {
  it('enforces zero bounce overshoot, zero left vertical stripes, zero backdrop blur, and DSH token mapping', async () => {
    const css = await readFile(join(distDir, 'styles.css'), 'utf8')

    // 1. DSH host token mapping with light & dark fallbacks
    assert.match(css, /--dui-bg-canvas:\s*var\(--dsw-alias-bg-base/)
    assert.match(css, /--dui-accent:\s*var\(--dsw-alias-state-business-primary/)
    assert.match(css, /prefers-color-scheme:\s*dark/)
    assert.match(css, /\[data-theme="dark"\]/)

    // 2. Critically damped ease-out, ZERO bounce overshoot
    assert.match(css, /cubic-bezier\(0\.22,\s*1,\s*0\.36,\s*1\)/)
    const beziers = [...css.matchAll(/cubic-bezier\(\s*([^)]+)\)/g)]
    assert.ok(beziers.length > 0, 'expected cubic-bezier timing function')
    for (const m of beziers) {
      const nums = m[1].split(',').map((n) => Number(n.trim()))
      assert.equal(nums.length, 4)
      assert.ok(nums[1] >= 0 && nums[1] <= 1, `overshoot y1 detected in cubic-bezier(${m[1]})`)
      assert.ok(nums[3] >= 0 && nums[3] <= 1, `overshoot y2 detected in cubic-bezier(${m[1]})`)
    }
    assert.doesNotMatch(css, /animation[^;]*bounce/i, 'bounce animation is forbidden')

    // 3. ZERO left vertical colored stripes
    assert.doesNotMatch(css, /\bborder-left\s*:/i, 'left vertical border stripe is forbidden')
    assert.doesNotMatch(css, /\bborder-inline-start\s*:/i, 'inline-start vertical border stripe is forbidden')

    // 4. ZERO cheap backdrop blur
    assert.doesNotMatch(css, /backdrop-filter\s*:/i, 'backdrop-filter is forbidden by /uiux-design')

    // 5. Tabular numbers, container queries, reduced motion, concentric double-tray
    assert.match(css, /font-variant-numeric:\s*tabular-nums/)
    assert.match(css, /container-type:\s*inline-size/)
    assert.match(css, /@container\s*\(/)
    assert.match(css, /prefers-reduced-motion:\s*reduce/)
    assert.match(css, /\.dui-tray\s*\{/)
    assert.match(css, /\.dui-tray-inner\s*\{/)
  })

  it('contains zero hardcoded #hex or rgb()/rgba() color literals in dist/index.js', async () => {
    const js = await readFile(join(distDir, 'index.js'), 'utf8')
    assert.doesNotMatch(js, /#[0-9a-fA-F]{3,8}\b/, 'dist/index.js must not contain hardcoded hex colors')
    assert.doesNotMatch(js, /\brgba?\s*\(/i, 'dist/index.js must not contain hardcoded rgb/rgba colors')
  })
})
