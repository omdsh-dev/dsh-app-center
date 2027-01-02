/**
 * Unit tests for `dsh-app-center-ui`.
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

describe('dsh-app-center-ui exports & build artifacts', () => {
  it('emits dist/index.js, dist/index.d.ts, dist/browser.js, dist/browser.d.ts, dist/styles.css', () => {
    for (const file of ['index.js', 'index.d.ts', 'browser.js', 'browser.d.ts', 'styles.css']) {
      assert.ok(existsSync(join(distDir, file)), `missing build artifact dist/${file}`)
    }
  })

  it('exports all core components and utilities from dist/index.js', () => {
    const required = [
      'AgentOutputView',
      'ChatComposer',
      'resolveChatComposerActionState',
      'ModelSelectorPopover',
      'computeModelPopoverPosition',
      'normalizeModelCatalogPayload',
      'fetchGlobalModelCatalog',
      'countCatalogModels',
      'filterModelProviderGroups',
      'formatReasoningEffortLabel',
      'resolveActiveModelDisplay',
      'buildNextModelSelection',
      'SessionHistoryPanel',
      'CompactChatDock',
      'ComposerTriggerPopover',
      'computeTriggerPopoverPosition',
      'groupComposerTriggerItems',
      'useComposerTriggers',
      'detectComposerTrigger',
      'fuzzyMatchComposerItem',
      'filterComposerTriggerItems',
      'applyComposerTriggerSelection',
      'QuickEditOverlay',
      'MarkdownRich',
      'TimelineView',
      'VoiceButton',
      'ResizablePanel',
      'ResizeHandle',
      'useResizableWidth',
      'clampWidth',
      'resolveMaxResizableWidth',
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
      'stripSystemReminders',
      'buildSelectionQuoteChip',
      'prependQuotedChipsToMessage',
      'computeSelectionPopoverPosition',
      'formatSessionTitle',
      'normalizeAgentSessionMessages',
      'groupChatTurns',
      'buildWorkStepsSummary',
      'groupHistorySessions',
      'encodePcm16Wav',
      'activityOf',
      'liveToolDetail',
      'doneActivityTitle',
      'liveActivityLabel',
      'humanizeToolAction',
      'parsePtcRunCodePayload',
      'formatTurnDuration',
      'formatTurnHeaderLabel',
      'extractContextInjections',
      'extractContextInjectionsFromText',
      'useStableLiveProcessTitle',
      'TextShimmer',
      'createBridgeStreamTracker',
      'UiSelect',
      'UiSwitch',
      'UiInput',
      'UiNumberInput',
      'computeUiSelectMenuPosition',
      'createVersionedAppStore',
      'scopedStorageKey',
      'ContextInjectIcon',
      'ThinkingIcon',
      'TerminalIcon',
      'CodeIcon',
      'SearchIcon',
      'EditIcon',
      'GlobeIcon',
      'ChevronUpIcon',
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
    assert.equal(api.version, '0.1.1')
    assert.equal(typeof api.ChatComposer, 'function')
    assert.equal(typeof api.ModelSelectorPopover, 'function')
    assert.equal(typeof api.mountAgentOutputView, 'function')
    assert.equal(typeof api.mountChatComposer, 'function')
    assert.equal(typeof api.mountModelSelectorPopover, 'function')
    assert.equal(typeof api.mountCompactChatDock, 'function')
    assert.equal(typeof api.mountQuickEditOverlay, 'function')
    assert.equal(typeof api.mountResizablePanel, 'function')
    assert.equal(typeof api.useResizableWidth, 'function')
    assert.equal(typeof api.resolveMaxResizableWidth, 'function')
    assert.equal(typeof api.detectComposerTrigger, 'function')
    assert.equal(typeof api.filterComposerTriggerItems, 'function')
    assert.equal(typeof api.groupComposerTriggerItems, 'function')
    assert.equal(typeof api.applyComposerTriggerSelection, 'function')
    assert.equal(typeof api.useComposerTriggers, 'function')
    assert.equal(typeof api.resolveChatComposerActionState, 'function')
    assert.equal(typeof api.normalizeModelCatalogPayload, 'function')
    assert.equal(typeof api.fetchGlobalModelCatalog, 'function')
    assert.equal(typeof api.Components.ChatComposer, 'function')
    assert.equal(typeof api.Components.ModelSelectorPopover, 'function')
    assert.equal(typeof api.Components.ResizablePanel, 'function')
    assert.equal(typeof api.Components.ResizeHandle, 'function')
    assert.equal(typeof api.Components.ComposerTriggerPopover, 'function')
    assert.equal(typeof api.Components.UiSelect, 'function')
    assert.equal(typeof api.Components.UiSwitch, 'function')
    assert.equal(typeof api.Components.UiInput, 'function')
    assert.equal(typeof api.Components.UiNumberInput, 'function')
    assert.equal(typeof api.createBridgeStreamTracker, 'function')
    assert.equal(typeof api.createVersionedAppStore, 'function')
    assert.equal(typeof api.scopedStorageKey, 'function')
    assert.equal(typeof api.computeUiSelectMenuPosition, 'function')
    assert.equal(typeof api.computeModelPopoverPosition, 'function')
    assert.equal(typeof api.computeTriggerPopoverPosition, 'function')
    assert.equal(typeof api.extractVisualFences, 'function')
    assert.equal(typeof api.extractCitations, 'function')
    assert.equal(typeof api.buildSelectionQuoteChip, 'function')
    assert.equal(typeof api.prependQuotedChipsToMessage, 'function')
    assert.equal(typeof api.computeSelectionPopoverPosition, 'function')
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

  it('supports all 4 LaTeX math delimiters (\\( \\), \\[ \\], $, $$), math inside bold/lists/tables, multi-page citations, and bare URLs', () => {
    const md = [
      '\\[',
      '\\alpha + \\beta = \\gamma',
      '\\]',
      '',
      '\\[ E = mc^2 \\]',
      '',
      'Inline \\(x^2 + y^2\\) and \\(\\frac{QK^T}{\\sqrt{d_k}}\\) and **bold \\(a+b\\) with $c+d$**, see [p.3, p.5] and [p. 7, 8] or 参考 https://deepseek.com/docs，继续阅读。',
      '',
      '- Item with \\(f(x) = 2x\\)',
      '',
      '| Formula | Ref |',
      '| --- | --- |',
      '| \\(O(n \\log n)\\) | [p.1, p.2] |',
    ].join('\n')

    const blocks = ui.parseRichMarkdown(md)
    assert.equal(blocks[0].type, 'math')
    assert.equal(blocks[0].latex, '\\alpha + \\beta = \\gamma')
    assert.equal(blocks[1].type, 'math')
    assert.equal(blocks[1].latex, 'E = mc^2')

    const tokens = ui.parseInlineTokens(blocks[2].text)
    assert.ok(tokens.some((t) => t.type === 'math' && t.value === 'x^2 + y^2'))
    assert.ok(tokens.some((t) => t.type === 'math' && t.value === '\\frac{QK^T}{\\sqrt{d_k}}'))
    const links = tokens.filter((t) => t.type === 'link')
    assert.equal(links.length, 1)
    assert.equal(links[0].href, 'https://deepseek.com/docs')

    const cits = ui.extractCitations(md)
    assert.deepEqual(
      cits.map((c) => c.page),
      [3, 5, 7, 8, 1, 2],
    )

    // Render with custom renderMath verifying nested math inside bold, list, table
    const renderedMath = []
    const html = renderToStaticMarkup(
      React.createElement(ui.MarkdownRich, {
        text: md,
        renderMath: (latex, displayMode) => {
          renderedMath.push({ latex, displayMode })
          return React.createElement('span', { className: 'math-ok' }, latex)
        },
      }),
    )
    assert.ok(renderedMath.some((m) => m.displayMode && m.latex === 'E = mc^2'))
    assert.ok(renderedMath.some((m) => !m.displayMode && m.latex === 'a+b'))
    assert.ok(renderedMath.some((m) => !m.displayMode && m.latex === 'c+d'))
    assert.ok(renderedMath.some((m) => !m.displayMode && m.latex === 'f(x) = 2x'))
    assert.ok(renderedMath.some((m) => !m.displayMode && m.latex === 'O(n \\log n)'))
    assert.match(html, /https:\/\/deepseek\.com\/docs/)
    assert.match(html, /p\.3/)
    assert.match(html, /p\.5/)
  })

  it('auto-renders math via globalThis.katex when renderMath is omitted and falls back cleanly on katex-error', () => {
    const prevKatex = globalThis.katex
    try {
      globalThis.katex = {
        renderToString(tex) {
          if (tex.includes('BAD')) return '<span class="katex-error">red error</span>'
          if (tex.includes('THROW')) throw new Error('parse error')
          return `<span class="katex-rendered">${tex}</span>`
        },
      }
      const html = renderToStaticMarkup(
        React.createElement(ui.MarkdownRich, {
          text: 'Good \\(x+1\\), error $BAD$, throw $THROW$.',
        }),
      )
      assert.match(html, /katex-rendered/)
      assert.doesNotMatch(html, /katex-error/)
      assert.match(html, /<code class="dui-md-code">BAD<\/code>/)
      assert.match(html, /<code class="dui-md-code">THROW<\/code>/)
    } finally {
      if (prevKatex === undefined) delete globalThis.katex
      else globalThis.katex = prevKatex
    }
  })

  it('tracks closed flag on visual fences and protects unclosed dsh-ui blocks while streaming', () => {
    const partial = 'Intro\n\n```dsh-ui title="Chart"\n{"type":"echarts","data":[1,2'
    const blocks = ui.parseRichMarkdown(partial)
    const visualBlock = blocks.find((b) => b.type === 'visual')
    assert.ok(visualBlock)
    assert.equal(visualBlock.payload.closed, false)

    let calledWhileStreaming = 0
    const streamingHtml = renderToStaticMarkup(
      React.createElement(ui.MarkdownRich, {
        text: partial,
        streaming: true,
        renderVisualBlock: () => {
          calledWhileStreaming += 1
          return React.createElement('div', null, 'SHOULD_NOT_MOUNT')
        },
      }),
    )
    assert.equal(calledWhileStreaming, 0, 'unclosed visual fence must not mount renderVisualBlock while streaming')
    assert.match(streamingHtml, /正在生成可视化视图/)
    assert.doesNotMatch(streamingHtml, /SHOULD_NOT_MOUNT/)

    const complete = `${partial}]}\n\`\`\``
    const closedBlocks = ui.parseRichMarkdown(complete)
    const closedVisual = closedBlocks.find((b) => b.type === 'visual')
    assert.equal(closedVisual.payload.closed, true)

    let seenClosed = null
    const doneHtml = renderToStaticMarkup(
      React.createElement(ui.MarkdownRich, {
        text: complete,
        streaming: true,
        renderVisualBlock: (payload) => {
          seenClosed = payload.closed
          return React.createElement('div', { className: 'genui-mounted' }, payload.title)
        },
      }),
    )
    assert.equal(seenClosed, true)
    assert.match(doneHtml, /genui-mounted/)
  })

  it('parses and renders embedded images (markdown, titled, linked, angle-bracket, HTML <img>, unsafe rejection, resolveImageUrl & Bridge default)', () => {
    const md = [
      'Here is a chart:',
      '![Sales Chart](https://cdn.example.com/chart_(2026).png "Q4 Sales")',
      'Inline badge [![Build](https://img.shields.io/badge/ok.svg)](https://example.com/ci) and HTML <img src="data:image/png;base64,iVBORw0KGgo=" alt="Pixel" width="120" onerror="alert(1)" />.',
      'Local relative ![Vault Pic](<attachments/my photo.jpeg>)',
      'Blocked ![Bad](javascript:alert(1)) and ![BadData](data:text/html;base64,PHNjcmlwdD4=)',
    ].join('\n')

    const blocks = ui.parseRichMarkdown(md)
    assert.equal(blocks[0].type, 'paragraph')
    assert.equal(blocks[1].type, 'image')
    assert.equal(blocks[1].alt, 'Sales Chart')
    assert.equal(blocks[1].src, 'https://cdn.example.com/chart_(2026).png')
    assert.equal(blocks[1].title, 'Q4 Sales')

    const extracted = ui.extractImages(md)
    assert.equal(extracted.length, 4)
    assert.equal(extracted[1].href, 'https://example.com/ci')
    assert.equal(extracted[2].alt, 'Pixel')
    assert.equal(extracted[2].width, 120)
    assert.equal(extracted[3].src, 'attachments/my photo.jpeg')

    // Verify unsafe schemes are rejected
    assert.equal(ui.defaultResolveImageUrl('javascript:alert(1)'), null)
    assert.equal(ui.defaultResolveImageUrl('data:text/html;base64,PHNjcmlwdD4='), null)
    assert.equal(ui.defaultResolveImageUrl('data:image/png;base64,AAAA'), 'data:image/png;base64,AAAA')

    // Verify Bridge embed default resolution for local & /v1/... paths
    const prevEmbed = globalThis.__DSH_APP_EMBED__
    try {
      globalThis.__DSH_APP_EMBED__ = {
        httpUrl: 'http://127.0.0.1:43210',
        appId: 'knowledge-studio',
        token: 'tok-secret',
      }
      const resolvedLocal = ui.defaultResolveImageUrl('attachments/my photo.jpeg')
      assert.ok(resolvedLocal && resolvedLocal.startsWith('http://127.0.0.1:43210/v1/system/file?'))
      assert.match(resolvedLocal, /appId=knowledge-studio/)
      assert.match(resolvedLocal, /token=tok-secret/)
      assert.match(resolvedLocal, /path=attachments%2Fmy\+photo\.jpeg|path=attachments%2Fmy%20photo\.jpeg/)

      const resolvedV1 = ui.defaultResolveImageUrl('/v1/system/file?path=captures%2F1.png')
      assert.ok(resolvedV1 && resolvedV1.startsWith('http://127.0.0.1:43210/v1/system/file?'))
      assert.match(resolvedV1, /token=tok-secret/)

      // SSR render via AgentOutputView with custom resolveImageUrl returning an external absolute path
      const html = renderToStaticMarkup(
        React.createElement(ui.AgentOutputView, {
          mode: 'chat',
          messages: [
            { id: 'u1', role: 'user', text: 'Show me the chart' },
            { id: 'a1', role: 'assistant', text: md },
          ],
          resolveImageUrl: (src) =>
            src === 'attachments/my photo.jpeg' ? '/Users/demo/Vault/attachments/my photo.jpeg' : undefined,
        }),
      )
      assert.match(html, /class="dui-md-figure"/)
      assert.match(html, /src="https:\/\/cdn\.example\.com\/chart_\(2026\)\.png"/)
      assert.match(html, /<figcaption class="dui-md-figcaption">Q4 Sales<\/figcaption>/)
      assert.match(html, /href="https:\/\/example\.com\/ci"/)
      assert.match(html, /src="data:image\/png;base64,iVBORw0KGgo="/)
      assert.match(html, /%2FUsers%2Fdemo%2FVault%2Fattachments%2Fmy/)
      assert.doesNotMatch(html, /javascript:/i)
      assert.doesNotMatch(html, /onerror/i)
    } finally {
      if (prevEmbed === undefined) delete globalThis.__DSH_APP_EMBED__
      else globalThis.__DSH_APP_EMBED__ = prevEmbed
    }
  })
})

describe('Message normalization, turn grouping, and DSH concise folding', () => {
  it('stripSystemReminders removes system tags, unclosed reminders, and unwraps 【用户问题】', () => {
    const raw = [
      '<system-reminder>internal prompt</system-reminder>',
      '<skill_content>skill docs</skill_content>',
      '<command-message>cmd</command-message>',
      '<local-command-stdout>out</local-command-stdout>',
      '【当前文档】Paper.pdf',
      '【用户问题】',
      '请对比方法 A 和方法 B',
      '<system-reminder>unclosed trailing reminder',
    ].join('\n')
    assert.equal(ui.stripSystemReminders(raw), '请对比方法 A 和方法 B')
    assert.equal(ui.stripSystemReminders('<system-reminder>only reminder</system-reminder>'), '')
  })

  it('normalizeAgentSessionMessages filters reminder-only user messages and merges tool results', () => {
    const normalized = ui.normalizeAgentSessionMessages([
      { id: 'u0', role: 'user', text: '<system-reminder>hidden context</system-reminder>' },
      { id: 'u1', role: 'user', text: '【当前页面】第 3 页\n【用户问题】\n解释公式 (1)' },
      {
        id: 'a1',
        role: 'assistant',
        reasoning: '先读第 3 页内容',
        content: [
          { type: 'text', text: '我来查看第 3 页。' },
          { type: 'tool_use', id: 'tc1', name: 'read_page', input: { page: 3 } },
        ],
      },
      {
        role: 'tool',
        toolCallId: 'tc1',
        output: 'Equation (1): Attention(Q, K, V)',
        durationMs: 42,
      },
      {
        id: 'a2',
        role: 'assistant',
        text: '最终结论：公式 (1) 是缩放点积注意力。',
      },
    ])

    assert.equal(normalized.length, 3)
    assert.equal(normalized[0].role, 'user')
    assert.equal(normalized[0].text, '解释公式 (1)')
    assert.equal(normalized[1].reasoning, '先读第 3 页内容')
    assert.equal(normalized[1].tools.length, 1)
    assert.equal(normalized[1].tools[0].name, 'read_page')
    assert.equal(normalized[1].tools[0].output, 'Equation (1): Attention(Q, K, V)')
    assert.equal(normalized[1].tools[0].durationMs, 42)
    assert.equal(normalized[2].text, '最终结论：公式 (1) 是缩放点积注意力。')
  })

  it('groupChatTurns folds 10 run_code steps into 1 concise summary bar showing only final answer until expanded', () => {
    const messages = [
      { id: 'u-meta', role: 'user', text: '<system-reminder>meta injection</system-reminder>' },
      { id: 'u1', role: 'user', text: '分析整篇论文的实验表格' },
      ...Array.from({ length: 10 }, (_, idx) => ({
        id: `a-step-${idx + 1}`,
        role: 'assistant',
        text: idx < 2 ? `中间步骤说明 #${idx + 1}` : '',
        tools: [
          {
            id: `tool-${idx + 1}`,
            name: 'run_code',
            summary: `step_${idx + 1}.py`,
            status: 'done',
            durationMs: 120,
            input: `print(${idx + 1})`,
            output: `${idx + 1}`,
          },
        ],
      })),
      {
        id: 'a-final',
        role: 'assistant',
        text: '最终回答：Table 2 显示准确率提升 4.2%。',
      },
    ]

    const grouped = ui.groupChatTurns(messages)
    assert.equal(grouped.length, 2)
    assert.equal(grouped[0].kind, 'user')
    assert.equal(grouped[1].kind, 'assistant-turn')
    assert.equal(grouped[1].workSteps.filter((s) => s.kind === 'tool').length, 10)
    assert.equal(grouped[1].workSteps.filter((s) => s.kind === 'thought').length, 2)
    assert.equal(grouped[1].finalText, '最终回答：Table 2 显示准确率提升 4.2%。')

    // Default DSH concise + final-only mode: collapsed to Layer 1 (`已完成，用时 1 秒`), intermediate steps hidden!
    const conciseHtml = renderToStaticMarkup(
      React.createElement(ui.AgentOutputView, {
        mode: 'chat',
        messages,
      }),
    )
    assert.match(conciseHtml, /dui-l1-turn-process/)
    assert.match(conciseHtml, /已完成，用时 1 秒/)
    assert.doesNotMatch(conciseHtml, /run_code ×10/)
    assert.match(conciseHtml, /最终回答：Table 2 显示准确率提升 4\.2%。/)
    assert.doesNotMatch(conciseHtml, /system-reminder/)
    assert.doesNotMatch(conciseHtml, /meta injection/)
    assert.doesNotMatch(conciseHtml, /中间步骤说明 #1/)
    assert.doesNotMatch(conciseHtml, /step_1\.py/)

    // Detailed mode: expanded 4-layer hierarchy shows Layer 2 (`运行了代码`), Layer 3 steps, and Layer 4 wells
    const detailedHtml = renderToStaticMarkup(
      React.createElement(ui.AgentOutputView, {
        mode: 'chat',
        stepDisplayMode: 'detailed',
        messages,
      }),
    )
    assert.match(detailedHtml, /dui-l1-turn-process/)
    assert.match(detailedHtml, /dui-l2-group/)
    assert.match(detailedHtml, /运行了代码/)
    assert.match(detailedHtml, /dui-l3-step/)
    assert.match(detailedHtml, /dui-l4-well/)
    assert.match(detailedHtml, /中间步骤说明 #1/)
    assert.match(detailedHtml, /step_1\.py/)
    assert.match(detailedHtml, /print\(1\)/)
  })
})

describe('DSH native process activity, title synthesis, context extraction & 4-layer SSR', () => {
  it('activityOf maps verbatim DSH tool names to exact ProcessActivity categories', () => {
    assert.equal(ui.activityOf('read'), 'read')
    assert.equal(ui.activityOf('read_image'), 'readImage')
    assert.equal(ui.activityOf('grep'), 'search')
    assert.equal(ui.activityOf('glob'), 'search')
    assert.equal(ui.activityOf('repo_inspect'), 'search')
    assert.equal(ui.activityOf('write'), 'write')
    assert.equal(ui.activityOf('edit'), 'edit')
    assert.equal(ui.activityOf('apply_patch'), 'edit')
    assert.equal(ui.activityOf('bash'), 'commands')
    assert.equal(ui.activityOf('pwsh'), 'commands')
    assert.equal(ui.activityOf('exec_command'), 'commands')
    assert.equal(ui.activityOf('write_stdin'), 'commands')
    assert.equal(ui.activityOf('terminal_run'), 'commands')
    assert.equal(ui.activityOf('run_code'), 'code')
    assert.equal(ui.activityOf('web_search'), 'webSearch')
    assert.equal(ui.activityOf('web_fetch'), 'webFetch')
    assert.equal(ui.activityOf('subagent'), 'subagents')
    assert.equal(ui.activityOf('subagent_spawn'), 'subagents')
    assert.equal(ui.activityOf('todo_write'), 'plan')
    assert.equal(ui.activityOf('create_goal'), 'plan')
    assert.equal(ui.activityOf('update_goal'), 'plan')
    assert.equal(ui.activityOf('get_goal'), 'plan')
    assert.equal(ui.activityOf('ask_user_question'), 'questions')
    assert.equal(ui.activityOf('request_user_input'), 'questions')
    assert.equal(ui.activityOf('custom_mcp_tool'), 'tools')
  })

  it('doneActivityTitle synthesizes exact DSH Chinese & English settled titles without raw tool counts', () => {
    assert.equal(ui.doneActivityTitle([], 'zh'), '已完成分析')
    assert.equal(ui.doneActivityTitle([], 'en'), 'Finished analyzing')

    // 26 run_code calls -> clean natural label, never `run_code ×26`
    assert.equal(ui.doneActivityTitle(Array(26).fill('run_code'), 'zh'), '运行了代码')

    // 2 categories both starting with `已` -> strip `已` from second and join with `和`
    assert.equal(ui.doneActivityTitle(['read', 'read', 'grep'], 'zh'), '已读取文件和搜索代码')

    // 2 categories without shared `已` prefix -> join with `、`
    assert.equal(ui.doneActivityTitle(['read', 'run_code'], 'zh'), '已读取文件、运行了代码')

    // 3 categories -> join with `、`
    assert.equal(ui.doneActivityTitle(['read', 'grep', 'edit'], 'zh'), '已读取文件、已搜索代码、修改了文件')

    // >3 distinct categories -> top 3 ranked by count desc (ties by first appearance) + `等`
    assert.equal(
      ui.doneActivityTitle(['bash', 'run_code', 'run_code', 'read', 'read', 'read', 'web_search', 'edit'], 'zh'),
      '已读取文件、运行了代码、执行了命令等',
    )
    assert.equal(ui.doneActivityTitle(['read', 'grep'], 'en'), 'Read files and searched code')
  })

  it('liveActivityLabel and formatTurnDuration match exact DSH live wording & duration format', () => {
    assert.equal(ui.liveActivityLabel('tools', undefined, true, undefined, 'zh'), '准备调用工具')
    assert.equal(ui.liveActivityLabel('read', 'src/index.ts', true, undefined, 'zh'), '准备读取文件 · src/index.ts')
    assert.equal(ui.liveActivityLabel('code', 'analyze.py', false, undefined, 'zh'), '正在运行代码 · analyze.py')
    assert.equal(ui.liveActivityLabel('thinking', undefined, false, undefined, 'zh'), '思考中')
    assert.equal(
      ui.liveActivityLabel('thinking', undefined, false, ['read', 'grep'], 'zh'),
      '已读取文件和搜索代码，思考下一步',
    )
    assert.equal(ui.liveActivityLabel('commands', 'npm test', false, undefined, 'en'), 'Running command · npm test')

    assert.equal(ui.formatTurnDuration(450, 'zh'), '不到 1 秒')
    assert.equal(ui.formatTurnDuration(450, 'en'), '<1s')
    assert.equal(ui.formatTurnDuration(4000, 'zh'), '4 秒')
    assert.equal(ui.formatTurnDuration(4000, 'en'), '4s')
    assert.equal(ui.formatTurnDuration(65000, 'zh'), '1 分 5 秒')
    assert.equal(ui.formatTurnDuration(65000, 'en'), '1m 5s')

    assert.equal(ui.formatTurnHeaderLabel({ durationMs: 4000, locale: 'zh' }), '已完成，用时 4 秒')
    assert.equal(ui.formatTurnHeaderLabel({ durationMs: 4000, locale: 'en' }), 'Completed in 4s')
    assert.equal(ui.formatTurnHeaderLabel({ locale: 'zh' }), '已完成')
    assert.equal(ui.formatTurnHeaderLabel({ error: 'boom', locale: 'zh' }), '处理失败')
  })

  it('extractContextInjectionsFromText parses AGENTS.md, runtime-context, skill-catalog, and time-context', () => {
    const raw = [
      '<system-reminder>',
      'Contents of /Users/alice/.dsh/AGENTS.md:\nGlobal instructions\n\nContents of AGENTS.md:\nProject instructions',
      '</system-reminder>',
      '<system-reminder>',
      '<runtime-context>OS: macOS, workspace: /repo</runtime-context>',
      '<skill-catalog>uiux-design, dsh-app-builder</skill-catalog>',
      '<time-context>2026-05-01T10:00:00Z</time-context>',
      '</system-reminder>',
    ].join('\n')

    const items = ui.extractContextInjectionsFromText(raw)
    assert.equal(items.length, 4)
    assert.equal(items[0].label, '~/.dsh/AGENTS.md, AGENTS.md')
    assert.deepEqual(items[0].tags, ['~/.dsh/AGENTS.md', 'AGENTS.md'])
    assert.equal(items[1].label, 'runtime-context')
    assert.equal(items[2].label, 'skill-catalog')
    assert.equal(items[3].label, 'time-context')

    // End-to-end attachment in normalizeAgentSessionMessages (never leaks as a user bubble!)
    const normalized = ui.normalizeAgentSessionMessages([
      { id: 'u-ctx', role: 'user', text: raw },
      { id: 'u-real', role: 'user', text: '帮我检查构建配置' },
      { id: 'a1', role: 'assistant', reasoning: '先检查 package.json', text: '配置一切正常。', durationMs: 4000 },
    ])
    assert.equal(normalized.length, 2)
    assert.equal(normalized[0].role, 'user')
    assert.equal(normalized[0].text, '帮我检查构建配置')
    assert.equal(normalized[1].role, 'assistant')
    assert.equal(normalized[1].contextInjections.length, 4)
    assert.equal(normalized[1].durationMs, 4000)
  })

  it('renders all 4 nested DSH layers, TextShimmer live loading, and unified mode="build" with messages', () => {
    const messages = [
      { id: 'u1', role: 'user', text: '把顶栏改成极简风格' },
      {
        id: 'a1',
        role: 'assistant',
        durationMs: 4000,
        contextInjections: [
          {
            id: 'ctx-1',
            label: '~/.dsh/AGENTS.md, AGENTS.md',
            tags: ['~/.dsh/AGENTS.md', 'AGENTS.md'],
            content: 'Always use --dsw-alias-* tokens.',
          },
        ],
        reasoning: '需要检查当前顶栏高度与令牌。',
        tools: [
          {
            id: 't1',
            name: 'read',
            input: JSON.stringify({ file_path: '/Users/alice/repo/src/Header.tsx' }),
            output: 'export function Header() {}',
            status: 'done',
            durationMs: 48,
          },
        ],
        text: '已完成顶栏极简改造。',
      },
      { id: 'u2', role: 'user', text: '顺便把按钮也调小一点' },
      {
        id: 'a2',
        role: 'assistant',
        streaming: true,
        tools: [
          {
            id: 't2',
            name: 'edit',
            summary: 'src/Header.tsx',
            status: 'running',
          },
        ],
        text: '',
      },
    ]

    // Unified mode="build" with messages renders completed 4-layer turn + live shimmer turn + completion card
    const buildUnifiedHtml = renderToStaticMarkup(
      React.createElement(ui.AgentOutputView, {
        mode: 'build',
        appName: 'Notes Studio',
        foldCompletedTurns: false,
        isRunning: true,
        isCompleted: true,
        onLaunchBuiltApp: () => {},
        messages,
      }),
    )

    // Layer 1, 2, 3, 4 on completed turn
    assert.match(buildUnifiedHtml, /dui-l1-turn-process/)
    assert.match(buildUnifiedHtml, /已完成，用时 4 秒/)
    assert.match(buildUnifiedHtml, /dui-l2-group/)
    assert.match(buildUnifiedHtml, /已读取文件/)
    assert.match(buildUnifiedHtml, /dui-l3-step/)
    assert.match(buildUnifiedHtml, /上下文注入/)
    assert.match(buildUnifiedHtml, /~\/\.dsh\/AGENTS\.md, AGENTS\.md/)
    assert.match(buildUnifiedHtml, /已载入/)
    assert.match(buildUnifiedHtml, /思考/)
    assert.match(buildUnifiedHtml, /读取文件/)
    assert.match(buildUnifiedHtml, /dui-l4-well/)
    assert.match(buildUnifiedHtml, /已完成顶栏极简改造。/)

    // Live streaming turn uses exact DSH TextShimmer (ZERO ugly dui-running-strip)
    assert.match(buildUnifiedHtml, /dui-shimmer/)
    assert.match(buildUnifiedHtml, /data-active="true"/)
    assert.match(buildUnifiedHtml, /正在修改文件 · src\/Header\.tsx/)
    assert.doesNotMatch(buildUnifiedHtml, /dui-running-strip/)

    // Multi-turn steer bubble & completion card preserved in build mode
    assert.match(buildUnifiedHtml, /顺便把按钮也调小一点/)
    assert.match(buildUnifiedHtml, /Notes Studio/)
    assert.match(buildUnifiedHtml, /立即打开/)

    // Collapsed completed turn hides Layer 2/3/4 cleanly
    const collapsedBuildHtml = renderToStaticMarkup(
      React.createElement(ui.AgentOutputView, {
        mode: 'build',
        foldCompletedTurns: true,
        messages: messages.slice(0, 2),
      }),
    )
    assert.match(collapsedBuildHtml, /已完成，用时 4 秒/)
    assert.doesNotMatch(collapsedBuildHtml, /dui-l3-step/)
    assert.doesNotMatch(collapsedBuildHtml, /dui-l4-well/)
  })
})

describe('Thinking/Reasoning, PTC run_code & normalizeAgentSessionMessages bugfix', () => {
  it('normalizeAgentSessionMessages extracts reasoning & tool-call from rec.content even when rec.text === "" and merges bare rec.tools', () => {
    const ptcArgs = JSON.stringify({
      description: '查找工作区中的论文资料',
      code: 'const files = await tools.bash({ command: "ls papers" });\nconsole.log(files);',
    })

    const normalized = ui.normalizeAgentSessionMessages([
      { id: 'u1', role: 'user', text: '列出工作区论文' },
      {
        id: 'a1',
        role: 'assistant',
        text: '', // Critical bug case: empty string must NOT skip rec.content!
        reasoningDurationMs: 1500,
        turnDurationMs: 4200,
        durationMs: 2500,
        content: [
          { type: 'reasoning', text: '先检查工作区有哪些 PDF 文件。\n\n然后整理列表返回。' },
          {
            type: 'tool-call',
            id: 'call_ptc_1',
            name: 'run_code',
            arguments: ptcArgs,
          },
          {
            type: 'tool-result',
            toolCallId: 'call_ptc_1',
            output: 'paper-a.pdf\npaper-b.pdf',
          },
        ],
        tools: [
          {
            id: 'call_ptc_1',
            name: 'run_code',
            status: 'done',
            durationMs: 920,
            subCalls: [
              {
                id: 'sub_1',
                name: 'bash',
                input: { command: 'ls papers' },
                output: 'paper-a.pdf\npaper-b.pdf',
                status: 'done',
                durationMs: 180,
              },
            ],
          },
        ],
      },
      {
        id: 'a2',
        role: 'assistant',
        text: '工作区共有 2 篇论文。',
        turnDurationMs: 4200,
        durationMs: 1700,
        reasoning: '准备输出最终清单。',
        content: [
          { type: 'text', text: '工作区共有 2 篇论文。' },
          { type: 'reasoning', text: '准备输出最终清单。' },
        ],
      },
    ])

    assert.equal(normalized.length, 3)

    // Message a1: extracted reasoning + merged tool input/code/summary/output/subCalls despite rec.text === ""
    const a1 = normalized[1]
    assert.equal(a1.reasoning, '先检查工作区有哪些 PDF 文件。\n\n然后整理列表返回。')
    assert.equal(a1.reasoningDurationMs, 1500)
    assert.equal(a1.turnDurationMs, 4200)
    assert.equal(a1.tools.length, 1)
    assert.equal(a1.tools[0].id, 'call_ptc_1')
    assert.equal(a1.tools[0].summary, '查找工作区中的论文资料')
    assert.equal(
      a1.tools[0].code,
      'const files = await tools.bash({ command: "ls papers" });\nconsole.log(files);',
    )
    assert.equal(a1.tools[0].output, 'paper-a.pdf\npaper-b.pdf')
    assert.equal(a1.tools[0].subCalls.length, 1)
    assert.equal(a1.tools[0].subCalls[0].name, 'bash')
    assert.equal(a1.tools[0].subCalls[0].summary, 'ls papers')

    // Message a2: text & reasoning must NOT be duplicated when present in both top-level and content[]
    const a2 = normalized[2]
    assert.equal(a2.text, '工作区共有 2 篇论文。')
    assert.equal(a2.reasoning, '准备输出最终清单。')

    // groupChatTurns prefers explicit turnDurationMs (4200) instead of summing 2500 + 1700 or 4200 + 4200
    const grouped = ui.groupChatTurns(normalized)
    assert.equal(grouped.length, 2)
    assert.equal(grouped[1].kind, 'assistant-turn')
    assert.equal(grouped[1].durationMs, 4200)

    // Timestamp span fallback when turnDurationMs is absent
    const tsGrouped = ui.groupChatTurns([
      { id: 'u-ts', role: 'user', text: 'hi' },
      { id: 'a-ts-1', role: 'assistant', text: '', createdAt: 10_000, durationMs: 2500, tools: [{ id: 't1', name: 'read' }] },
      { id: 'a-ts-2', role: 'assistant', text: 'done', createdAt: 13_500, durationMs: 2500 },
    ])
    assert.equal(tsGrouped[1].durationMs, 3500)
  })

  it('parsePtcRunCodePayload extracts clean description and unescaped code from JSON and streaming payloads', () => {
    const full = ui.parsePtcRunCodePayload({
      name: 'run_code',
      input: JSON.stringify({
        description: '查找工作区中的论文资料',
        code: 'const res = await tools.bash({ command: "ls -la" });\nconsole.log(res);',
      }),
    })
    assert.equal(full.description, '查找工作区中的论文资料')
    assert.equal(full.code, 'const res = await tools.bash({ command: "ls -la" });\nconsole.log(res);')
    assert.match(full.rawInput, /"description"/)

    // Raw JSON leaked into summary must never surface as description
    const jsonSummary = ui.parsePtcRunCodePayload({
      name: 'run_code',
      summary: '{"code":"const a = 1;\\nconst b = 2;","description":"计算指标"}',
    })
    assert.equal(jsonSummary.description, '计算指标')
    assert.equal(jsonSummary.code, 'const a = 1;\nconst b = 2;')

    // Partial streaming JSON payload should extract clean description & code without raw braces
    const partial = ui.parsePtcRunCodePayload({
      name: 'run_code',
      input: '{"description":"扫描项目依赖","code":"const pkg = await tools.read({ path: \\"package.json\\" });\\nconso',
    })
    assert.equal(partial.description, '扫描项目依赖')
    assert.match(partial.code, /tools\.read/)
    assert.equal(ui.liveToolDetail('run_code', '{"code":"const x = 1;'), 'const x = 1;')
  })

  it('synthesizes Layer 2 doneActivityTitle and liveActivityLabel smartly for PTC run_code with subCalls', () => {
    const ptcWithBash = {
      id: 'ptc-1',
      name: 'run_code',
      input: JSON.stringify({ description: '查找工作区中的论文资料', code: 'await tools.bash({ command: "ls" })' }),
      status: 'done',
      subCalls: [{ id: 's1', name: 'bash', summary: 'ls', status: 'done' }],
    }
    assert.equal(ui.doneActivityTitle([ptcWithBash], 'zh'), '执行了命令、运行了代码')
    assert.equal(ui.doneActivityTitle([ptcWithBash], 'en'), 'Ran commands and ran code')

    const ptcWithReadGrep = {
      id: 'ptc-2',
      name: 'run_code',
      status: 'done',
      subCalls: [
        { id: 's1', name: 'read', status: 'done' },
        { id: 's2', name: 'grep', status: 'done' },
      ],
    }
    assert.equal(ui.doneActivityTitle([ptcWithReadGrep], 'zh'), '已读取文件、已搜索代码、运行了代码')

    const purePtc = { id: 'ptc-3', name: 'run_code', status: 'done' }
    assert.equal(ui.doneActivityTitle([purePtc], 'zh'), '运行了代码')

    // Live summary when run_code has an active running bash sub-call
    const liveSummary = ui.buildWorkStepsSummary(
      [
        {
          id: 'step-1',
          kind: 'tool',
          trace: {
            ...ptcWithBash,
            status: 'running',
            subCalls: [{ id: 's1', name: 'bash', summary: 'ls papers', status: 'running' }],
          },
        },
      ],
      true,
      'zh',
    )
    assert.equal(liveSummary.label, '正在执行命令 · 查找工作区中的论文资料')
  })

  it('renders native 思考 (live shimmer + settled Markdown/LaTeX prose + duration) and PTC run_code (TypeScript code, nested subCalls, output)', () => {
    const settledHtml = renderToStaticMarkup(
      React.createElement(ui.AgentOutputView, {
        mode: 'chat',
        stepDisplayMode: 'detailed',
        renderMath: (tex) => React.createElement('span', { className: 'math-reasoning' }, tex),
        messages: [
          { id: 'u1', role: 'user', text: '分析实验结果' },
          {
            id: 'a1',
            role: 'assistant',
            turnDurationMs: 3200,
            reasoningDurationMs: 1500,
            reasoning: '第一段：需要检查准确率公式 $ACC = \\frac{TP+TN}{N}$。\n\n第二段：用 PTC 脚本并行检查日志文件。',
            tools: [
              {
                id: 'ptc-1',
                name: 'run_code',
                status: 'done',
                durationMs: 850,
                input: JSON.stringify({
                  description: '查找工作区中的论文资料',
                  code: 'const list = await tools.bash({ command: "find . -name *.pdf" });\nconst note = await tools.read({ file_path: "notes.md" });\nconsole.log(list, note);',
                }),
                output: 'Found 2 PDFs and 1 note.',
                subCalls: [
                  {
                    id: 'sc-1',
                    name: 'bash',
                    input: JSON.stringify({ command: 'find . -name *.pdf' }),
                    output: './a.pdf\n./b.pdf',
                    status: 'done',
                    durationMs: 120,
                  },
                  {
                    id: 'sc-2',
                    name: 'read',
                    input: JSON.stringify({ file_path: 'notes.md' }),
                    output: '# Notes',
                    status: 'done',
                    durationMs: 35,
                  },
                ],
              },
            ],
            text: '实验结果显示准确率稳步提升。',
          },
        ],
      }),
    )

    // Settled Layer 1 & Layer 2 with subCalls surfaced
    assert.match(settledHtml, /已完成，用时 3 秒/)
    assert.match(settledHtml, /执行了命令、已读取文件、运行了代码/)

    // Settled Thinking: icon + 思考 + 1.5s duration + Markdown/LaTeX prose well
    assert.match(settledHtml, /思考/)
    assert.match(settledHtml, /1\.5s/)
    assert.match(settledHtml, /dui-l4-reasoning-prose/)
    assert.match(settledHtml, /math-reasoning/)
    assert.match(settledHtml, /第一段/)
    assert.match(settledHtml, /第二段/)

    // PTC run_code Layer 3: clean description (never raw JSON), compact subCalls pill (`2 次调用`)
    assert.match(settledHtml, /运行代码/)
    assert.match(settledHtml, /查找工作区中的论文资料/)
    assert.doesNotMatch(settledHtml, /\{"description":/)
    assert.match(settledHtml, /dui-l3-subcalls-pill/)
    assert.match(settledHtml, /2 次调用/)

    // PTC run_code Layer 4: TypeScript code block + Copy button + nested subCalls rows + output
    assert.match(settledHtml, /dui-l4-ptc/)
    assert.match(settledHtml, /TypeScript/)
    assert.match(settledHtml, /复制/)
    assert.match(settledHtml, /tools\.bash/)
    assert.match(settledHtml, /dui-l4-subcalls/)
    assert.match(settledHtml, /dui-l4-subcall/)
    assert.match(settledHtml, /执行命令/)
    assert.match(settledHtml, /find \. -name \*\.pdf/)
    assert.match(settledHtml, /读取文件/)
    assert.match(settledHtml, /notes\.md/)
    assert.match(settledHtml, /Found 2 PDFs and 1 note\./)

    // Live streaming Thinking + live PTC run_code with running bash sub-call
    const liveThinkingHtml = renderToStaticMarkup(
      React.createElement(ui.AgentOutputView, {
        mode: 'chat',
        stepDisplayMode: 'detailed',
        messages: [
          { id: 'u1', role: 'user', text: '推导公式' },
          {
            id: 'a-live-think',
            role: 'assistant',
            streaming: true,
            reasoning: '正在拆解条件概率分布…',
            text: '',
          },
        ],
      }),
    )
    assert.match(liveThinkingHtml, /dui-thinking-pulse/)
    assert.match(liveThinkingHtml, /思考中/)
    assert.match(liveThinkingHtml, /dui-shimmer/)
    assert.match(liveThinkingHtml, /正在拆解条件概率分布…/)

    const livePtcHtml = renderToStaticMarkup(
      React.createElement(ui.AgentOutputView, {
        mode: 'chat',
        stepDisplayMode: 'detailed',
        messages: [
          { id: 'u1', role: 'user', text: '找论文' },
          {
            id: 'a-live-ptc',
            role: 'assistant',
            streaming: true,
            text: '',
            tools: [
              {
                id: 'ptc-live',
                name: 'run_code',
                status: 'running',
                input: JSON.stringify({
                  description: '查找工作区中的论文资料',
                  code: 'await tools.bash({ command: "ls" })',
                }),
                subCalls: [
                  {
                    id: 'sc-live-1',
                    name: 'bash',
                    summary: 'ls',
                    status: 'running',
                  },
                ],
              },
            ],
          },
        ],
      }),
    )
    assert.match(livePtcHtml, /正在执行命令 · 查找工作区中的论文资料/)
    assert.match(livePtcHtml, /data-running="true"/)
    assert.match(livePtcHtml, />bash</)
  })
})

describe('TimelineView autoCollapseOnComplete & SessionHistoryPanel', () => {
  it('TimelineView auto-collapses into compact hairline strip when mounted completed, and stays expanded while running', () => {
    const doneTimeline = {
      activeTreeId: 't1',
      trees: [
        {
          id: 't1',
          title: '执行步骤',
          tasks: [
            { id: '1', parent: null, title: '读取文件', status: 'done', done: [1, 1] },
            { id: '2', parent: null, title: '生成结论', status: 'done', done: [1, 1] },
          ],
        },
      ],
    }

    const collapsedHtml = renderToStaticMarkup(
      React.createElement(ui.TimelineView, {
        timeline: doneTimeline,
        running: false,
        collapsible: true,
        autoCollapseOnComplete: true,
      }),
    )
    assert.match(collapsedHtml, /data-collapsed="true"/)
    assert.match(collapsedHtml, /dui-step-compact-strip/)
    assert.match(collapsedHtml, /2\/2 步 · 100%/)
    assert.doesNotMatch(collapsedHtml, /读取文件/)

    const runningHtml = renderToStaticMarkup(
      React.createElement(ui.TimelineView, {
        timeline: doneTimeline,
        running: true,
        collapsible: true,
        autoCollapseOnComplete: true,
      }),
    )
    assert.doesNotMatch(runningHtml, /data-collapsed="true"/)
    assert.match(runningHtml, /读取文件/)

    // Top-level timeline in AgentOutputView mode="chat" auto-collapses when done
    const chatWithTimelineHtml = renderToStaticMarkup(
      React.createElement(ui.AgentOutputView, {
        mode: 'chat',
        isRunning: false,
        timeline: doneTimeline,
        messages: [
          { id: 'u1', role: 'user', text: '总结要点' },
          { id: 'a1', role: 'assistant', text: '要点如下。' },
        ],
      }),
    )
    assert.match(chatWithTimelineHtml, /dui-step-compact-strip/)
    assert.match(chatWithTimelineHtml, /2\/2 步 · 100%/)
  })

  it('formatSessionTitle strips dsh-ui fences, markdown, and reminder tags into <= 48 char titles', () => {
    assert.equal(
      ui.formatSessionTitle('<system-reminder>x</system-reminder>\n```dsh-ui\n{"a":1}\n```\n## **Attention** 总结'),
      'Attention 总结',
    )
    const longTitle = ui.formatSessionTitle('A'.repeat(80))
    assert.ok(longTitle.length <= 48)
    assert.ok(longTitle.endsWith('…'))
    assert.equal(ui.formatSessionTitle('```dsh-ui\n{"chart":true}\n```', '默认标题'), '默认标题')
  })

  it('groupHistorySessions groups into Pinned / Today / Yesterday / Last 7 days / Older and paginates 100+ items', () => {
    const nowMs = new Date(2026, 4, 15, 14, 0, 0).getTime()
    const day = 86_400_000
    const sample = [
      { id: 'p1', title: '置顶会话', updatedAt: nowMs - 20 * day, pinned: true, messageCount: 8 },
      { id: 't1', title: '今天的讨论', updatedAt: nowMs - 60_000, messageCount: 4 },
      { id: 'y1', title: '昨天的讨论', updatedAt: nowMs - day, messageCount: 3 },
      { id: 'w1', title: '三天前的讨论', updatedAt: nowMs - 3 * day, messageCount: 5 },
      { id: 'o1', title: '上个月的讨论', updatedAt: nowMs - 30 * day, messageCount: 12 },
    ]
    const groups = ui.groupHistorySessions(sample, { locale: 'zh', nowMs })
    assert.deepEqual(
      groups.map((g) => g.key),
      ['pinned', 'today', 'yesterday', 'last7days', 'older'],
    )
    assert.deepEqual(
      groups.map((g) => g.label),
      ['置顶', '今天', '昨天', '近 7 天', '更早'],
    )

    // 120 sessions pagination SSR test
    const manySessions = Array.from({ length: 120 }, (_, i) => ({
      id: `s-${i + 1}`,
      title: i === 0 ? '```dsh-ui\n{}\n```\n核心实验总结' : `历史对话 #${i + 1}`,
      preview: `Preview ${i + 1}`,
      updatedAt: nowMs - i * 3600_000,
      messageCount: (i % 9) + 1,
      pinned: i === 0,
    }))

    const panelHtml = renderToStaticMarkup(
      React.createElement(ui.SessionHistoryPanel, {
        sessions: manySessions,
        activeSessionId: 's-1',
        nowMs,
        scopeFilters: [
          { id: 'current', label: '当前' },
          { id: 'all', label: '全部' },
        ],
        activeScopeFilter: 'all',
        onSelectSession: () => {},
        onNewSession: () => {},
        onRenameSession: () => {},
        onTogglePinSession: () => {},
        onDeleteSession: () => {},
      }),
    )
    assert.match(panelHtml, /搜索历史对话/)
    assert.match(panelHtml, /置顶/)
    assert.match(panelHtml, /今天/)
    assert.match(panelHtml, /核心实验总结/)
    assert.doesNotMatch(panelHtml, /```dsh-ui/)
    assert.match(panelHtml, /加载更多（剩余 95 条）/)
    assert.match(panelHtml, /当前/)
    assert.match(panelHtml, /全部/)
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
    assert.match(html, /dui-l1-turn-process/)
    assert.match(html, /已完成/)
  })

  it('computes viewport-clamped history drawer coordinates without left-edge clipping in narrow sidebars', () => {
    // Narrow 360px panel in a 1280px window where trigger sits near x=1060..1140
    const wide = ui.computeHistoryDrawerPosition({
      triggerRect: { left: 1050, right: 1140, top: 8, bottom: 36 },
      viewportWidth: 1280,
      viewportHeight: 800,
    })
    assert.equal(wide.width, 340)
    assert.equal(wide.left, 800)
    assert.equal(wide.top, 42)
    assert.ok(wide.left >= 8 && wide.left + wide.width <= 1280 - 8)

    // Trigger close to left edge of a tight 340px window -> clamps cleanly to margin (never negative!)
    const tight = ui.computeHistoryDrawerPosition({
      triggerRect: { left: 120, right: 200, top: 8, bottom: 36 },
      viewportWidth: 340,
      viewportHeight: 600,
    })
    assert.equal(tight.width, 324)
    assert.equal(tight.left, 8)
    assert.ok(tight.maxHeight <= 460 && tight.maxHeight >= 180)
  })

  it('renders AgentOutputView in build mode with live TextShimmer process header, timeline, and completion card', () => {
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
    assert.match(html, /dui-shimmer/)
    assert.match(html, /正在写入文件 · src\/main\.ts/)
    assert.match(html, /01:05/)
    assert.match(html, /Focus Timer/)
    assert.match(html, /立即打开/)
    assert.doesNotMatch(html, /dui-running-strip/)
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

  it('supports unlimited ResizablePanel widths and dynamic container minus minSiblingWidth clamping', () => {
    assert.equal(ui.DEFAULT_MIN_RESIZABLE_WIDTH, 140)
    assert.equal(ui.DEFAULT_MIN_SIBLING_WIDTH, 160)

    // Omitted or Infinity maxWidth removes artificial upper cap
    assert.equal(ui.clampWidth(920, 140), 920)
    assert.equal(ui.clampWidth(1280, 140, Infinity), 1280)
    assert.equal(ui.clampWidth(95, 140), 140)

    // Container-driven dynamic max clamping
    assert.equal(ui.resolveMaxResizableWidth({ containerWidth: 1200 }), 1040)
    assert.equal(ui.resolveMaxResizableWidth({ containerWidth: 1200, minSiblingWidth: 200 }), 1000)
    assert.equal(
      ui.resolveMaxResizableWidth({ maxWidth: Infinity, containerWidth: 1000, minSiblingWidth: 160 }),
      840,
    )
    // Explicit maxWidth still respected when smaller than container allowance
    assert.equal(ui.resolveMaxResizableWidth({ maxWidth: 640, containerWidth: 1200 }), 640)
    // Narrow container clamps safely below explicit maxWidth without violating minWidth
    assert.equal(
      ui.resolveMaxResizableWidth({ maxWidth: 640, containerWidth: 700, minSiblingWidth: 160 }),
      540,
    )
    assert.equal(
      ui.resolveMaxResizableWidth({ containerWidth: 220, minWidth: 140, minSiblingWidth: 160 }),
      140,
    )
    assert.equal(ui.resolveMaxResizableWidth({}), undefined)

    // SSR without maxWidth preserves wide defaultWidth (>680px), uses 140px default minWidth, omits aria-valuemax
    const unlimitedHtml = renderToStaticMarkup(
      React.createElement(
        ui.ResizablePanel,
        {
          side: 'right',
          defaultWidth: 880,
        },
        React.createElement('div', null, 'Wide AI Panel'),
      ),
    )
    assert.match(unlimitedHtml, /width:880px/)
    assert.match(unlimitedHtml, /aria-valuemin="140"/)
    assert.doesNotMatch(unlimitedHtml, /aria-valuemax=/)
  })

  it('detects, fuzzy-filters, and replaces #, @, and / ComposerTriggers cleanly', () => {
    const triggers = [
      {
        char: '#',
        title: 'Tags',
        items: [
          { id: 't1', label: 'project', description: 'Active projects', kind: 'tag' },
          { id: 't2', label: 'product-roadmap', description: 'Quarterly plan', kind: 'tag' },
          { id: 't3', label: 'reading', kind: 'tag' },
        ],
      },
      {
        char: '@',
        title: 'Notes',
        keepTriggerOnInsert: false,
        items: [
          { id: 'n1', label: 'Architecture Spec', value: '[[Architecture Spec]]', kind: 'note', meta: 'docs/' },
          { id: 'n2', label: 'Meeting Notes', value: '[[Meeting Notes]]', kind: 'note' },
        ],
      },
      {
        char: '/',
        title: 'Commands',
        items: [
          { id: 'c1', label: 'summarize', description: 'Summarize current note', kind: 'command' },
          { id: 'c2', label: 'clear', description: 'Clear thread', kind: 'command' },
        ],
      },
    ]

    // Start of input, after whitespace, and after newline
    const hashAtStart = ui.detectComposerTrigger('#pro', 4, triggers)
    assert.ok(hashAtStart)
    assert.equal(hashAtStart.char, '#')
    assert.equal(hashAtStart.startIndex, 0)
    assert.equal(hashAtStart.endIndex, 4)
    assert.equal(hashAtStart.query, 'pro')

    const atAfterSpace = ui.detectComposerTrigger('Review @arc please', 11, triggers)
    assert.ok(atAfterSpace)
    assert.equal(atAfterSpace.char, '@')
    assert.equal(atAfterSpace.startIndex, 7)
    assert.equal(atAfterSpace.endIndex, 11)
    assert.equal(atAfterSpace.query, 'arc')

    const slashAfterNewline = ui.detectComposerTrigger('Line 1\n/sum', 11, triggers)
    assert.ok(slashAfterNewline)
    assert.equal(slashAfterNewline.char, '/')
    assert.equal(slashAfterNewline.startIndex, 7)
    assert.equal(slashAfterNewline.query, 'sum')

    // Avoid false positives inside emails, URLs, or after trailing whitespace
    assert.equal(ui.detectComposerTrigger('contact alice@example.com', 25, triggers), null)
    assert.equal(ui.detectComposerTrigger('visit https://deepseek.com/docs', 31, triggers), null)
    assert.equal(ui.detectComposerTrigger('#project ', 9, triggers), null)

    // Fuzzy ranking: exact/prefix beats subsequence and drops non-matches
    const filtered = ui.filterComposerTriggerItems(triggers[0].items, 'pr')
    assert.deepEqual(
      filtered.map((item) => item.id),
      ['t1', 't2'],
    )
    const fuzzySubseq = ui.filterComposerTriggerItems(triggers[0].items, 'prrm')
    assert.deepEqual(
      fuzzySubseq.map((item) => item.id),
      ['t2'],
    )

    // Insert replacement keeping trigger char (#) + trailing space
    const insertedHash = ui.applyComposerTriggerSelection(
      'Check #pro',
      { trigger: triggers[0], char: '#', startIndex: 6, endIndex: 10, query: 'pro' },
      triggers[0].items[0],
      'insert',
    )
    assert.deepEqual(insertedHash, { text: 'Check #project ', cursor: 15 })

    // Insert replacement with keepTriggerOnInsert: false and existing trailing space
    const insertedAt = ui.applyComposerTriggerSelection(
      'Review @arc please',
      atAfterSpace,
      triggers[1].items[0],
      'insert',
    )
    assert.deepEqual(insertedAt, { text: 'Review [[Architecture Spec]] please', cursor: 28 })

    // Explicit insertText overrides label/value
    const insertedCustom = ui.applyComposerTriggerSelection(
      '/s',
      { trigger: triggers[2], char: '/', startIndex: 0, endIndex: 2, query: 's' },
      { id: 'c1', label: 'summarize', insertText: '/summarize --brief ' },
      'insert',
    )
    assert.deepEqual(insertedCustom, { text: '/summarize --brief ', cursor: 19 })

    // Consume mode removes trigger token and collapses redundant spaces cleanly
    const consumed = ui.applyComposerTriggerSelection(
      'Hello /clr world',
      { trigger: triggers[2], char: '/', startIndex: 6, endIndex: 10, query: 'clr' },
      triggers[2].items[1],
      'consume',
    )
    assert.deepEqual(consumed, { text: 'Hello world', cursor: 6 })

    // Popover SSR + AgentOutputView & CompactChatDock integration
    const popoverHtml = renderToStaticMarkup(
      React.createElement(ui.ComposerTriggerPopover, {
        open: true,
        char: '@',
        title: 'Notes',
        query: 'arc',
        items: triggers[1].items,
        activeIndex: 0,
        onSelectItem: () => {},
      }),
    )
    assert.match(popoverHtml, /dui-trigger-popover/)
    assert.match(popoverHtml, /role="listbox"/)
    assert.match(popoverHtml, /Architecture Spec/)
    assert.match(popoverHtml, /aria-selected="true"/)
    assert.match(popoverHtml, /docs\//)

    const closedPopoverHtml = renderToStaticMarkup(
      React.createElement(ui.ComposerTriggerPopover, {
        open: false,
        items: triggers[1].items,
        activeIndex: 0,
        onSelectItem: () => {},
      }),
    )
    assert.equal(closedPopoverHtml, '')

    const agentWithTriggersHtml = renderToStaticMarkup(
      React.createElement(ui.AgentOutputView, {
        mode: 'chat',
        messages: [],
        triggers,
        onSend: () => {},
      }),
    )
    assert.match(agentWithTriggersHtml, /dui-composer-anchor/)
  })

  it('renders CompactChatDock variant="compact-rect" without elevated shadow halo class', () => {
    const rectHtml = renderToStaticMarkup(
      React.createElement(ui.CompactChatDock, {
        variant: 'compact-rect',
        elevated: true,
        placeholder: '快速记录…',
        triggers: [{ char: '#', items: [{ id: '1', label: 'inbox' }] }],
        onSubmit: () => {},
      }),
    )
    assert.match(rectHtml, /dui-compact-dock-rect/)
    assert.match(rectHtml, /data-variant="compact-rect"/)
    assert.match(rectHtml, /dui-dock-anchor/)
    assert.doesNotMatch(rectHtml, /dui-compact-dock-elevated/)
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

    // 5. Borderless frameless scrollbars & restrained motion tokens
    assert.match(css, /\*::-webkit-scrollbar\s*\{/)
    assert.match(css, /\*::-webkit-scrollbar-track[\s\S]*?background:\s*transparent/)
    assert.match(css, /\*::-webkit-scrollbar-thumb\s*\{/)
    assert.match(css, /scrollbar-width:\s*thin/)
    assert.match(css, /--dui-dur-fast:\s*140ms/)
    assert.match(css, /--dui-dur-base:\s*180ms/)
    assert.match(css, /--dui-ease:\s*cubic-bezier\(0\.2,\s*0,\s*0,\s*1\)/)
    assert.match(css, /@keyframes\s+dui-fade-up/)
    assert.match(css, /@keyframes\s+dui-pop-in/)

    // 6. Tabular numbers, container queries, reduced motion, concentric double-tray
    assert.match(css, /font-variant-numeric:\s*tabular-nums/)
    assert.match(css, /container-type:\s*inline-size/)
    assert.match(css, /@container\s*\(/)
    assert.match(css, /prefers-reduced-motion:\s*reduce/)
    assert.match(css, /\.dui-tray\s*\{/)
    assert.match(css, /\.dui-tray-inner\s*\{/)
    assert.match(css, /\.dui-compact-dock-rect\s+\.dui-dock-shell[\s\S]*?box-shadow:\s*none/)
    assert.match(css, /\.dui-trigger-popover\s*\{/)
    assert.match(css, /\.dui-trigger-popover-portaled\s*\{/)
    assert.match(css, /\.dui-trigger-group-label\s*\{/)
    assert.match(css, /\.dui-model-popover\s*\{/)
    assert.match(css, /\.dui-model-popover-portaled\s*\{/)
    assert.match(css, /\.dui-composer-queue-btn\s*\{/)
    assert.match(css, /\.dui-composer-queued-pill\s*\{/)
    assert.match(css, /\.dui-history-live-badge\s*\{/)
    assert.match(css, /\.dui-history-unread-badge\s*\{/)
    assert.match(css, /\.dui-user-attachments\s*\{/)
    assert.match(css, /\.dui-selection-popover\s*\{/)
    assert.match(css, /\.dui-selection-popover-btn\s*\{/)
    assert.match(css, /\.dui-ui-select-menu\s*\{/)
    assert.match(css, /\.dui-ui-select-menu-portaled\s*\{/)
    assert.match(css, /\.dui-ui-switch\s*\{/)
    assert.match(css, /\.dui-ui-input-wrap:focus-within\s*\{/)
    assert.match(css, /\.dui-ui-input-wrap\s+:is\(input,\s*textarea\):focus/)
  })

  it('contains zero hardcoded #hex or rgb()/rgba() color literals in dist/index.js', async () => {
    const js = await readFile(join(distDir, 'index.js'), 'utf8')
    assert.doesNotMatch(js, /#[0-9a-fA-F]{3,8}\b/, 'dist/index.js must not contain hardcoded hex colors')
    assert.doesNotMatch(js, /\brgba?\s*\(/i, 'dist/index.js must not contain hardcoded rgb/rgba colors')
  })
})

describe('Global ChatComposer, Grouped Triggers, ModelSelectorPopover & History/Attachments (#22 + #24)', () => {
  const sampleCatalog = {
    default: { provider: 'deepseek', model: 'deepseek-v4.1-flash', reasoningEffort: 'high' },
    routableProviders: ['deepseek', 'anthropic'],
    groups: [
      {
        id: 'deepseek',
        name: 'DeepSeek',
        models: [
          {
            id: 'deepseek-v4.1-flash',
            name: 'DeepSeek-V4.1-Flash',
            description: 'Fast reasoning model',
            reasoning: {
              defaultEffort: 'high',
              efforts: [
                { id: 'low', name: 'Low' },
                { id: 'medium', name: 'Medium' },
                { id: 'high', name: 'High' },
                { id: 'xhigh', name: 'XHigh' },
              ],
            },
          },
          {
            id: 'deepseek-chat',
            name: 'DeepSeek-Chat',
          },
        ],
      },
      {
        id: 'anthropic',
        name: 'Anthropic',
        models: [
          {
            id: 'claude-sonnet',
            name: 'Claude Sonnet',
            reasoning: {
              defaultEffort: 'medium',
              efforts: [
                { id: 'low', name: 'Low' },
                { id: 'medium', name: 'Medium' },
                { id: 'high', name: 'High' },
              ],
            },
          },
        ],
      },
    ],
  }

  it('groupComposerTriggerItems preserves first-appearance groups and renders DSH native grouped popover', () => {
    const items = [
      {
        id: 'add-file',
        group: '添加',
        label: '附加文件',
        secondaryLabel: '本地或工作区',
        description: '从磁盘选择文件加入上下文',
        icon: React.createElement('span', { className: 'custom-row-icon' }, '+'),
      },
      {
        id: 'cmd-summarize',
        group: '指令',
        label: '/summarize',
        secondaryLabel: '总结',
        description: '提炼当前文档核心观点',
        kind: 'command',
      },
      {
        id: 'add-note',
        group: '添加',
        label: '引用笔记',
        secondaryLabel: '随记库',
        description: '插入双向链接笔记',
        kind: 'note',
      },
      {
        id: 'tag-ai',
        group: '标签',
        label: '#research',
        description: '研究与论文',
        kind: 'tag',
      },
    ]

    const grouped = ui.groupComposerTriggerItems(items)
    assert.equal(grouped.hasGroups, true)
    assert.deepEqual(
      grouped.sections.map((s) => s.group),
      ['添加', '指令', '标签'],
    )
    assert.deepEqual(
      grouped.flatItems.map((i) => i.id),
      ['add-file', 'add-note', 'cmd-summarize', 'tag-ai'],
    )
    assert.deepEqual(
      grouped.sections[0].items.map((x) => x.flatIndex),
      [0, 1],
    )
    assert.deepEqual(
      grouped.sections[1].items.map((x) => x.flatIndex),
      [2],
    )

    // Fuzzy search matches secondaryLabel & group
    assert.ok(ui.fuzzyMatchComposerItem(items[0], '工作区') > 0)
    assert.ok(ui.fuzzyMatchComposerItem(items[1], '指令') > 0)

    const html = renderToStaticMarkup(
      React.createElement(ui.ComposerTriggerPopover, {
        open: true,
        char: '/',
        items,
        activeIndex: 1,
        onSelectItem: () => {},
      }),
    )
    assert.match(html, /data-grouped="true"/)
    assert.match(html, /dui-trigger-group-label[^>]*>添加</)
    assert.match(html, /dui-trigger-group-label[^>]*>指令</)
    assert.match(html, /dui-trigger-group-label[^>]*>标签</)
    assert.match(html, /custom-row-icon/)
    assert.match(html, /dui-trigger-item-secondary[^>]*>本地或工作区</)
    assert.match(html, /dui-trigger-item-desc[^>]*title="从磁盘选择文件加入上下文"/)
    // activeIndex=1 corresponds to `add-note` (2nd item in grouped order)
    assert.match(html, /aria-selected="true"[^>]*data-active="true"[^>]*data-kind="note"/)
  })

  it('ModelSelectorPopover helpers normalize payloads, filter groups, resolve display & auto-discover from DSHApp', async () => {
    // 1. Direct catalog payload
    const direct = ui.normalizeModelCatalogPayload(sampleCatalog)
    assert.ok(direct)
    assert.equal(ui.countCatalogModels(direct), 3)
    assert.equal(direct.default.model, 'deepseek-v4.1-flash')

    // 2. Wrapped { ok, catalog, effective } payload (matching DSHApp.agent.getModelCatalog & DSHApp.llm.getModels)
    const wrapped = ui.normalizeModelCatalogPayload({
      ok: true,
      effective: { primary: { provider: 'anthropic', model: 'claude-sonnet', reasoningEffort: 'medium' } },
      catalog: {
        default: null,
        groups: sampleCatalog.groups,
      },
    })
    assert.ok(wrapped)
    assert.equal(wrapped.default.provider, 'anthropic')
    assert.equal(wrapped.default.model, 'claude-sonnet')
    assert.equal(ui.normalizeModelCatalogPayload({ groups: [] }), null)

    // 3. Display resolution & filtering
    const display = ui.resolveActiveModelDisplay(sampleCatalog, null, 'zh')
    assert.equal(display.modelName, 'DeepSeek-V4.1-Flash')
    assert.equal(display.effortId, 'high')
    assert.equal(display.effortLabel, 'High')
    assert.equal(display.supportedEfforts.length, 4)

    const filtered = ui.filterModelProviderGroups(sampleCatalog.groups, 'claude')
    assert.equal(filtered.length, 1)
    assert.equal(filtered[0].id, 'anthropic')

    // 4. Next selection preserves compatible reasoning effort or falls back to model default
    const nextWithEffort = ui.buildNextModelSelection(
      sampleCatalog.groups[1].models[0],
      'anthropic',
      { provider: 'deepseek', model: 'deepseek-v4.1-flash', reasoningEffort: 'high' },
    )
    assert.deepEqual(nextWithEffort, {
      provider: 'anthropic',
      model: 'claude-sonnet',
      reasoningEffort: 'high',
    })

    const nextWithoutEffort = ui.buildNextModelSelection(
      sampleCatalog.groups[0].models[1],
      'deepseek',
      { provider: 'deepseek', model: 'deepseek-v4.1-flash', reasoningEffort: 'high' },
    )
    assert.deepEqual(nextWithoutEffort, {
      provider: 'deepseek',
      model: 'deepseek-chat',
    })

    // 5. Auto-discovery from globalThis.DSHApp.agent.getModelCatalog() and fallback to llm.models()
    const prevDshApp = globalThis.DSHApp
    try {
      globalThis.DSHApp = {
        agent: {
          async getModelCatalog() {
            return { ok: true, catalog: sampleCatalog }
          },
        },
      }
      const fromAgent = await ui.fetchGlobalModelCatalog()
      assert.ok(fromAgent)
      assert.equal(fromAgent.groups.length, 2)

      globalThis.DSHApp = {
        llm: {
          async models() {
            return sampleCatalog
          },
        },
      }
      const fromLlm = await ui.fetchGlobalModelCatalog()
      assert.ok(fromLlm)
      assert.equal(fromLlm.default.model, 'deepseek-v4.1-flash')

      delete globalThis.DSHApp
      assert.equal(await ui.fetchGlobalModelCatalog(), null)
    } finally {
      if (prevDshApp === undefined) delete globalThis.DSHApp
      else globalThis.DSHApp = prevDshApp
    }

    // 6. SSR: renders trigger with model + effort when catalog exists, hides cleanly when empty
    const triggerHtml = renderToStaticMarkup(
      React.createElement(ui.ModelSelectorPopover, {
        catalog: sampleCatalog,
        value: { provider: 'deepseek', model: 'deepseek-v4.1-flash', reasoningEffort: 'high' },
      }),
    )
    assert.match(triggerHtml, /DeepSeek-V4\.1-Flash/)
    assert.match(triggerHtml, /dui-model-trigger-effort[^>]*>High</)

    const hiddenHtml = renderToStaticMarkup(
      React.createElement(ui.ModelSelectorPopover, {
        catalog: null,
        value: null,
      }),
    )
    assert.equal(hiddenHtml, '')
  })

  it('ChatComposer NEVER disables textarea while isRunning and renders Steer/Queue/Stop & queuedCount cleanly', () => {
    // Action state machine assertions
    assert.deepEqual(
      ui.resolveChatComposerActionState({
        isRunning: true,
        hasText: false,
        supportSteerQueue: true,
        hasOnStop: true,
        disabled: false,
        submitting: false,
      }),
      {
        primaryAction: 'stop',
        enterMode: 'steer',
        canSend: false,
        showQueueButton: false,
        showSecondaryStop: false,
      },
    )

    assert.deepEqual(
      ui.resolveChatComposerActionState({
        isRunning: true,
        hasText: true,
        supportSteerQueue: true,
        hasOnStop: true,
        disabled: false,
        submitting: false,
      }),
      {
        primaryAction: 'steer',
        enterMode: 'steer',
        canSend: true,
        showQueueButton: true,
        showSecondaryStop: true,
      },
    )

    assert.deepEqual(
      ui.resolveChatComposerActionState({
        isRunning: true,
        hasText: true,
        supportSteerQueue: false,
        hasOnStop: true,
        disabled: false,
        submitting: false,
      }),
      {
        primaryAction: 'send',
        enterMode: 'send',
        canSend: true,
        showQueueButton: false,
        showSecondaryStop: true,
      },
    )

    // 1. Running with empty input: textarea MUST NOT have disabled attribute; shows primary Stop button
    const runningEmptyHtml = renderToStaticMarkup(
      React.createElement(ui.ChatComposer, {
        value: '',
        isRunning: true,
        queuedCount: 2,
        onSend: () => {},
        onStop: () => {},
        showAddButton: true,
        onAddClick: () => {},
        showModelSelector: true,
        modelCatalog: sampleCatalog,
      }),
    )
    assert.match(runningEmptyHtml, /<textarea[^>]*class="dui-composer-textarea"/)
    assert.doesNotMatch(runningEmptyHtml, /<textarea[^>]*disabled/)
    assert.match(runningEmptyHtml, /data-action="stop"/)
    assert.match(runningEmptyHtml, /已排队 2 条/)
    assert.match(runningEmptyHtml, /dui-composer-add-btn/)
    assert.match(runningEmptyHtml, /DeepSeek-V4\.1-Flash/)

    // 2. Running with text & supportSteerQueue=true: textarea editable, shows Steer (插话) + Queue (排队) + secondary Stop
    const runningWithTextHtml = renderToStaticMarkup(
      React.createElement(ui.ChatComposer, {
        value: '顺便补充一下性能测试',
        isRunning: true,
        supportSteerQueue: true,
        onSend: () => {},
        onStop: () => {},
      }),
    )
    assert.doesNotMatch(runningWithTextHtml, /<textarea[^>]*disabled/)
    assert.match(runningWithTextHtml, /data-action="steer"/)
    assert.match(runningWithTextHtml, /插话发送 \(Enter\)/)
    assert.match(runningWithTextHtml, /data-action="queue"/)
    assert.match(runningWithTextHtml, /排队发送 \(⌘Enter\)/)
    assert.match(runningWithTextHtml, /data-action="stop-secondary"/)

    // 3. Hero variant & compact-rect variant
    const heroHtml = renderToStaticMarkup(
      React.createElement(ui.ChatComposer, {
        variant: 'hero',
        value: '',
        onSend: () => {},
        showModelSelector: true,
        modelCatalog: sampleCatalog,
        leftSlot: React.createElement('span', null, 'ModePill'),
      }),
    )
    assert.match(heroHtml, /data-variant="hero"/)
    assert.match(heroHtml, /ModePill/)
    assert.match(heroHtml, /DeepSeek-V4\.1-Flash/)

    // 4. AgentOutputView & CompactChatDock both power their inputs via ChatComposer & stay editable while isRunning
    const agentRunningHtml = renderToStaticMarkup(
      React.createElement(ui.AgentOutputView, {
        mode: 'chat',
        messages: [],
        isRunning: true,
        queuedCount: 1,
        inputValue: '换个角度分析',
        onSend: () => {},
        onStop: () => {},
        showModelSelector: true,
        modelCatalog: sampleCatalog,
      }),
    )
    assert.match(agentRunningHtml, /dui-composer/)
    assert.doesNotMatch(agentRunningHtml, /<textarea[^>]*disabled/)
    assert.match(agentRunningHtml, /data-action="steer"/)
    assert.match(agentRunningHtml, /data-action="queue"/)
    assert.match(agentRunningHtml, /已排队 1 条/)
    assert.match(agentRunningHtml, /DeepSeek-V4\.1-Flash/)

    const dockRunningHtml = renderToStaticMarkup(
      React.createElement(ui.CompactChatDock, {
        variant: 'compact-rect',
        value: '追加一句',
        isRunning: true,
        onSend: () => {},
        onStop: () => {},
        showModelSelector: true,
        modelCatalog: sampleCatalog,
      }),
    )
    assert.match(dockRunningHtml, /dui-composer/)
    assert.doesNotMatch(dockRunningHtml, /<textarea[^>]*disabled/)
    assert.match(dockRunningHtml, /data-action="steer"/)
    assert.match(dockRunningHtml, /data-action="queue"/)
  })

  it('renders History running count & unread highlight badges and sent User Message attachments (#24)', () => {
    const sessions = [
      { id: 's1', title: '正在分析的论文', updatedAt: Date.now(), running: true },
      { id: 's2', title: '后台跑完的对比', updatedAt: Date.now() - 60_000, running: true },
      { id: 's3', title: '有新回复的会话', updatedAt: Date.now() - 120_000, unread: true },
    ]

    const viewHtml = renderToStaticMarkup(
      React.createElement(ui.AgentOutputView, {
        mode: 'chat',
        sessions,
        activeSessionId: 's1',
        onSelectSession: () => {},
        messages: [
          {
            id: 'u-att',
            role: 'user',
            text: '请总结这两份资料',
            attachments: [
              { id: 'a1', kind: 'note', label: '架构设计.md', meta: 'docs/' },
              { id: 'a2', kind: 'region', label: '图 3 框选', meta: 'p.4' },
            ],
          },
          { id: 'a-reply', role: 'assistant', text: '好的，核心结论如下。' },
        ],
      }),
    )

    // Header History button: live running count + unread accent highlight
    assert.match(viewHtml, /data-has-running="true"/)
    assert.match(viewHtml, /data-has-unread="true"/)
    assert.match(viewHtml, /dui-history-live-badge/)
    assert.match(viewHtml, /2 运行中/)
    assert.match(viewHtml, /dui-history-unread-badge/)

    // Sent user message attachments rendered inside user bubble above text
    assert.match(viewHtml, /dui-user-attachments/)
    assert.match(viewHtml, /dui-user-attachment-chip/)
    assert.match(viewHtml, /架构设计\.md/)
    assert.match(viewHtml, /图 3 框选/)
    assert.match(viewHtml, /请总结这两份资料/)

    // SessionHistoryPanel rows: live spinner + 运行中 pill and unread dot
    const panelHtml = renderToStaticMarkup(
      React.createElement(ui.SessionHistoryPanel, {
        sessions,
        activeSessionId: 's1',
        onSelectSession: () => {},
      }),
    )
    assert.match(panelHtml, /data-running="true"/)
    assert.match(panelHtml, /dui-history-running-pill/)
    assert.match(panelHtml, /运行中/)
    assert.match(panelHtml, /data-unread="true"/)
    assert.match(panelHtml, /dui-history-unread-dot/)

    // normalizeAgentSessionMessages preserves attachments even with empty text
    const normalizedWithAtt = ui.normalizeAgentSessionMessages([
      {
        id: 'u-only-img',
        role: 'user',
        text: '',
        attachments: [{ id: 'img1', kind: 'image', label: 'screenshot.png' }],
      },
    ])
    assert.equal(normalizedWithAtt.length, 1)
    assert.equal(normalizedWithAtt[0].attachments.length, 1)
    assert.equal(normalizedWithAtt[0].attachments[0].label, 'screenshot.png')
    const groupedWithAtt = ui.groupChatTurns(normalizedWithAtt)
    assert.equal(groupedWithAtt.length, 1)
    assert.equal(groupedWithAtt[0].kind, 'user')
  })
})

describe('Global AgentOutputView Selection-to-Chat (Item 5)', () => {
  it('buildSelectionQuoteChip formats ZH/EN labels, source meta, preview truncation & rejects <2-char selections', () => {
    // Rejects empty, whitespace-only, and 1-char selections
    assert.equal(ui.buildSelectionQuoteChip(''), null)
    assert.equal(ui.buildSelectionQuoteChip('   \n\t  '), null)
    assert.equal(ui.buildSelectionQuoteChip('a'), null)
    assert.equal(ui.buildSelectionQuoteChip(' 中 '), null)

    // Minimum 2-char selection succeeds
    const minChip = ui.buildSelectionQuoteChip('  AI  ', { now: 1700000000000 })
    assert.deepEqual(minChip, {
      id: 'quote-1700000000000',
      kind: 'text',
      label: '引用：「AI」',
      preview: 'AI',
      meta: 'AI 回复',
    })

    // ZH assistant long multi-line text: collapses label whitespace & truncates to 18 chars + ellipsis, preserves preview lines
    const zhLong = ui.buildSelectionQuoteChip(
      '第一行关于注意力机制的详细解释非常长需要截断\n\n第二行补充说明',
      { locale: 'zh', source: 'assistant', now: 1700000001234 },
    )
    assert.equal(zhLong.id, 'quote-1700000001234')
    assert.equal(zhLong.kind, 'text')
    assert.equal(zhLong.label, '引用：「第一行关于注意力机制的详细解释非常长…」')
    assert.equal(zhLong.preview, '第一行关于注意力机制的详细解释非常长需要截断\n\n第二行补充说明')
    assert.equal(zhLong.meta, 'AI 回复')

    // ZH user bubble selection uses '对话片段' meta
    const zhUser = ui.buildSelectionQuoteChip('帮我对比这两种架构方案', {
      locale: 'zh',
      source: 'user',
      id: 'quote-custom-1',
    })
    assert.equal(zhUser.id, 'quote-custom-1')
    assert.equal(zhUser.label, '引用：「帮我对比这两种架构方案」')
    assert.equal(zhUser.meta, '对话片段')

    // EN assistant & user formatting (22 char label limit)
    const enAssistant = ui.buildSelectionQuoteChip(
      'Scaled dot-product attention computes weights over all keys efficiently.',
      { locale: 'en', source: 'assistant', now: 1700000002000 },
    )
    assert.equal(enAssistant.id, 'quote-1700000002000')
    assert.equal(enAssistant.label, 'Quote: "Scaled dot-product att…"')
    assert.equal(enAssistant.meta, 'AI reply')

    const enUser = ui.buildSelectionQuoteChip('Compare option A and B', {
      locale: 'en',
      source: 'user',
      now: 1700000003000,
    })
    assert.equal(enUser.label, 'Quote: "Compare option A and B"')
    assert.equal(enUser.meta, 'Snippet')

    // Default 2400-char preview cap & custom cap
    const huge = 'X'.repeat(3000)
    const cappedDefault = ui.buildSelectionQuoteChip(huge, { now: 1700000004000 })
    assert.equal(cappedDefault.preview.length, 2400)
    assert.ok(cappedDefault.preview.endsWith('…'))

    const cappedCustom = ui.buildSelectionQuoteChip('Hello world from agent output', {
      now: 1700000005000,
      maxPreviewChars: 12,
    })
    assert.equal(cappedCustom.preview, 'Hello world…')
  })

  it('prependQuotedChipsToMessage formats single, multi-line, multiple chips & edge cases cleanly', () => {
    // Empty chips returns original message unchanged
    assert.equal(ui.prependQuotedChipsToMessage('普通问题', []), '普通问题')

    // Single chip ZH
    const chip1 = ui.buildSelectionQuoteChip('关键公式：Attention(Q, K, V) = softmax(QK^T / sqrt(d_k))V', {
      now: 1,
    })
    const singleZh = ui.prependQuotedChipsToMessage('请解释分母的作用', [chip1], 'zh')
    assert.equal(
      singleZh,
      '【引用对话片段】\n> 关键公式：Attention(Q, K, V) = softmax(QK^T / sqrt(d_k))V\n\n请解释分母的作用',
    )

    // Multi-line chip with blank line + second chip
    const multiLineChip = ui.buildSelectionQuoteChip('第一段\r\n\r\n第二段', { now: 2 })
    const secondChip = { id: 'q2', kind: 'text', label: '引用：「备用标签」' }
    const multiZh = ui.prependQuotedChipsToMessage(
      '对比这两段',
      [multiLineChip, secondChip],
      'zh',
    )
    assert.equal(
      multiZh,
      '【引用对话片段】\n> 第一段\n>\n> 第二段\n\n> 引用：「备用标签」\n\n对比这两段',
    )

    // EN locale header
    const enChip = ui.buildSelectionQuoteChip('Latency dropped by 40%.', { locale: 'en', now: 3 })
    const singleEn = ui.prependQuotedChipsToMessage('How was this measured?', [enChip], 'en')
    assert.equal(
      singleEn,
      '[Quoted excerpt]\n> Latency dropped by 40%.\n\nHow was this measured?',
    )

    // Empty message returns quote block without trailing newlines; blank chips are ignored
    const quoteOnly = ui.prependQuotedChipsToMessage(
      '   ',
      [{ id: 'empty', label: '   ', preview: '' }, chip1],
      'zh',
    )
    assert.equal(
      quoteOnly,
      '【引用对话片段】\n> 关键公式：Attention(Q, K, V) = softmax(QK^T / sqrt(d_k))V',
    )
    assert.equal(
      ui.prependQuotedChipsToMessage('still intact', [{ id: 'blank', label: '  ' }], 'zh'),
      'still intact',
    )
  })

  it('computeSelectionPopoverPosition clamps cleanly inside container & viewport and flips below near top edge', () => {
    const containerRect = { left: 100, top: 44, right: 600, bottom: 700, width: 500, height: 656 }

    // Normal mid-stream selection -> centered above selection
    const above = ui.computeSelectionPopoverPosition({
      selectionRect: { left: 260, top: 240, right: 420, bottom: 260, width: 160, height: 20 },
      containerRect,
      viewportWidth: 1200,
      viewportHeight: 800,
      popoverWidth: 180,
      popoverHeight: 34,
    })
    assert.equal(above.placement, 'above')
    // centerX = 340 -> viewportLeft = 250 -> container-relative left = 150
    assert.equal(above.left, 150)
    // viewportTop = 240 - 34 - 8 = 198 -> container-relative top = 154
    assert.equal(above.top, 154)

    // Selection near top of container -> flips below selection
    const below = ui.computeSelectionPopoverPosition({
      selectionRect: { left: 260, top: 56, right: 420, bottom: 76, width: 160, height: 20 },
      containerRect,
      viewportWidth: 1200,
      viewportHeight: 800,
      popoverWidth: 180,
      popoverHeight: 34,
    })
    assert.equal(below.placement, 'below')
    // viewportTop = 76 + 8 = 84 -> container-relative top = 40
    assert.equal(below.top, 40)

    // Selection near left & right edges -> clamped with 8px margin
    const leftClamped = ui.computeSelectionPopoverPosition({
      selectionRect: { left: 102, top: 200, right: 122, bottom: 220, width: 20, height: 20 },
      containerRect,
      viewportWidth: 1200,
      viewportHeight: 800,
      popoverWidth: 180,
      popoverHeight: 34,
    })
    assert.equal(leftClamped.left, 8)

    const rightClamped = ui.computeSelectionPopoverPosition({
      selectionRect: { left: 570, top: 200, right: 598, bottom: 220, width: 28, height: 20 },
      containerRect,
      viewportWidth: 1200,
      viewportHeight: 800,
      popoverWidth: 180,
      popoverHeight: 34,
    })
    assert.equal(rightClamped.left, 500 - 8 - 180)

    // Tall selection spanning entire visible stage -> anchored cleanly near top margin
    const tall = ui.computeSelectionPopoverPosition({
      selectionRect: { left: 200, top: -120, right: 480, bottom: 920, width: 280, height: 1040 },
      containerRect,
      viewportWidth: 1200,
      viewportHeight: 800,
      popoverWidth: 180,
      popoverHeight: 34,
    })
    assert.equal(tall.placement, 'below')
    assert.equal(tall.top, 8)
  })

  it('AgentOutputView SSR preserves selectable user/assistant regions and accepts enableSelectionQuote + ChatComposer inputRef', () => {
    const buildHtml = renderToStaticMarkup(
      React.createElement(ui.AgentOutputView, {
        mode: 'build',
        initialPrompt: 'Create a clean note editor',
        lastAssistantText: 'Initial scaffold created.',
        enableSelectionQuote: true,
        onSend: () => {},
      }),
    )
    assert.match(buildHtml, /dui-user-bubble-text[^>]*>Create a clean note editor</)
    assert.match(buildHtml, /dui-latest-text/)
    // Popover should NOT render in initial SSR without an active browser selection
    assert.doesNotMatch(buildHtml, /dui-selection-popover/)

    const chatNoQuoteHtml = renderToStaticMarkup(
      React.createElement(ui.AgentOutputView, {
        mode: 'chat',
        enableSelectionQuote: false,
        messages: [
          { id: 'u1', role: 'user', text: 'Hello' },
          { id: 'a1', role: 'assistant', text: 'World' },
        ],
      }),
    )
    assert.match(chatNoQuoteHtml, /dui-turn-final/)
    assert.doesNotMatch(chatNoQuoteHtml, /dui-selection-popover/)

    // ChatComposer accepts inputRef prop cleanly while remaining a function component
    const refObj = { current: null }
    const composerHtml = renderToStaticMarkup(
      React.createElement(ui.ChatComposer, {
        inputRef: refObj,
        value: 'Draft text',
        onSend: () => {},
      }),
    )
    assert.equal(typeof ui.ChatComposer, 'function')
    assert.match(composerHtml, /Draft text/)
  })
})

describe('Unified Bridge Stream Tracker (createBridgeStreamTracker)', () => {
  it('parses all Bridge WS envelopes (event/tool/ptc/turn/step/assistant, delta, text-delta, reasoning-delta, message, snapshot)', () => {
    let clock = 10_000
    const updates = []
    const tracker = ui.createBridgeStreamTracker({
      messageId: 'assistant-1',
      now: () => clock,
      onUpdate: (u) => updates.push(u),
    })

    // 1. turn/start + step/start
    tracker.handleEvent({ type: 'event', event: { type: 'turn/start', time: 10_000, data: {} } })
    tracker.handleEvent({ type: 'event', event: { type: 'step/start', time: 10_050, data: {} } })

    // 2. reasoning via delta chunk + standalone reasoning-delta
    clock = 10_100
    tracker.handleEvent({ type: 'delta', chunk: { type: 'reasoning-delta', delta: 'First ' } })
    tracker.handleEvent({ type: 'reasoning-delta', delta: 'plan.' })
    assert.equal(tracker.getSnapshot().message.reasoning, 'First plan.')

    // 3. tool/call (PTC run_code) + nested tool/ptc-dispatch-start & tool/ptc-dispatch + tool/result
    clock = 10_500
    tracker.handleEvent({
      type: 'event',
      event: {
        type: 'tool/call',
        data: {
          toolCallId: 'call-ptc-1',
          toolName: 'run_code',
          arguments: JSON.stringify({
            description: 'Scan vault files',
            code: 'const list = await tools.glob({ pattern: "*.md" })',
          }),
        },
      },
    })
    let snap = tracker.getSnapshot()
    assert.equal(snap.liveActivity.phase, 'tool')
    assert.equal(snap.liveActivity.toolName, 'run_code')
    assert.equal(snap.message.reasoningDurationMs, 450)
    assert.equal(snap.message.tools.length, 1)
    assert.equal(snap.message.tools[0].summary, 'Scan vault files')
    assert.match(snap.message.tools[0].code, /tools\.glob/)

    tracker.handleEvent({
      type: 'event',
      event: {
        type: 'tool/ptc-dispatch-start',
        time: 10_600,
        data: {
          rootCallId: 'call-ptc-1',
          subCallId: 'sub-1',
          name: 'glob',
          args: { pattern: '*.md' },
        },
      },
    })
    assert.equal(tracker.getSnapshot().liveActivity.toolName, 'glob')
    assert.equal(tracker.getSnapshot().message.tools[0].subCalls.length, 1)
    assert.equal(tracker.getSnapshot().message.tools[0].subCalls[0].status, 'running')

    tracker.handleEvent({
      type: 'event',
      event: {
        type: 'tool/ptc-dispatch',
        time: 10_820,
        data: {
          rootCallId: 'call-ptc-1',
          subCallId: 'sub-1',
          name: 'glob',
          output: ['a.md', 'b.md'],
        },
      },
    })
    assert.equal(tracker.getSnapshot().message.tools[0].subCalls[0].status, 'done')
    assert.equal(tracker.getSnapshot().message.tools[0].subCalls[0].durationMs, 220)

    clock = 11_000
    tracker.handleEvent({
      type: 'event',
      event: {
        type: 'tool/result',
        data: { toolCallId: 'call-ptc-1', output: 'Found 2 notes', durationMs: 500 },
      },
    })
    assert.equal(tracker.getSnapshot().message.tools[0].status, 'done')
    assert.equal(tracker.getSnapshot().message.tools[0].durationMs, 500)
    assert.equal(tracker.getSnapshot().liveActivity.phase, 'thinking')

    // 4. delta chunk text + standalone text-delta
    tracker.handleEvent({ type: 'delta', chunk: { type: 'text-delta', delta: 'Found ' } })
    tracker.handleEvent({ type: 'text-delta', delta: '2 notes.' })
    assert.equal(tracker.getSnapshot().message.text, 'Found 2 notes.')

    // 5. snapshot timeline projection
    const timeline = { trees: [{ id: 't1', tasks: [] }], activeTreeId: 't1', error: null }
    tracker.handleEvent({ type: 'snapshot', projections: { timeline } })
    assert.deepEqual(tracker.getSnapshot().timeline, timeline)

    // 6. step/end + turn/end computes turn duration
    tracker.handleEvent({ type: 'event', event: { type: 'step/end', time: 12_100, data: {} } })
    tracker.handleEvent({ type: 'event', event: { type: 'turn/end', time: 12_400, data: {} } })
    snap = tracker.getSnapshot()
    assert.equal(snap.done, true)
    assert.equal(snap.message.turnDurationMs, 2400)
    assert.equal(snap.message.durationMs, 2400)

    // 7. finalize settles streaming flag
    const finalSnap = tracker.finalize()
    assert.equal(finalSnap.message.streaming, false)
    assert.equal(finalSnap.liveActivity, null)
    assert.ok(updates.length >= 8)

    // 8. Positional signature & assistant/message + message envelope support
    const posUpdates = []
    const posTracker = ui.createBridgeStreamTracker('msg-pos', (u) => posUpdates.push(u))
    posTracker.handleEvent({
      type: 'event',
      event: {
        event: {
          type: 'assistant/message',
          data: {
            message: {
              content: [
                { type: 'thinking', thinking: 'Block reasoning' },
                { type: 'text', text: 'Block answer' },
              ],
            },
          },
        },
      },
    })
    assert.equal(posTracker.getSnapshot().message.id, 'msg-pos')
    assert.equal(posTracker.getSnapshot().message.reasoning, 'Block reasoning')
    assert.equal(posTracker.getSnapshot().message.text, 'Block answer')

    posTracker.handleEvent({
      type: 'message',
      text: 'Overridden final text',
      contextInjections: [{ id: 'c1', label: 'AGENTS.md', content: 'rules' }],
    })
    assert.equal(posTracker.getSnapshot().message.text, 'Overridden final text')
    assert.equal(posTracker.getSnapshot().message.contextInjections.length, 1)

    posTracker.reset('msg-next')
    assert.equal(posTracker.getSnapshot().message.id, 'msg-next')
    assert.equal(posTracker.getSnapshot().message.text, '')
    assert.equal(posTracker.getSnapshot().message.tools, undefined)
  })
})

describe('Unified Custom Form Controls (UiSelect, UiSwitch, UiInput, UiNumberInput)', () => {
  it('renders custom controls with zero native <select> and outer-wrapper focus hygiene', () => {
    const selectHtml = renderToStaticMarkup(
      React.createElement(ui.UiSelect, {
        value: 'fast',
        ariaLabel: 'Execution mode',
        options: [
          { value: 'fast', label: 'Fast Mode', group: 'Presets', description: 'Low latency' },
          { value: 'deep', label: 'Deep Mode', group: 'Presets' },
        ],
        onChange: () => {},
      }),
    )
    assert.doesNotMatch(selectHtml, /<select\b/i)
    assert.match(selectHtml, /role="combobox"/)
    assert.match(selectHtml, /aria-haspopup="listbox"/)
    assert.match(selectHtml, /Fast Mode/)

    const switchHtml = renderToStaticMarkup(
      React.createElement(ui.UiSwitch, {
        checked: true,
        ariaLabel: 'Auto save',
        label: 'Auto save',
        onChange: () => {},
      }),
    )
    assert.match(switchHtml, /role="switch"/)
    assert.match(switchHtml, /aria-checked="true"/)
    assert.match(switchHtml, /dui-ui-switch-field/)

    const inputHtml = renderToStaticMarkup(
      React.createElement(ui.UiInput, {
        value: 'hello',
        mono: true,
        prefix: '@',
        onChange: () => {},
      }),
    )
    assert.match(inputHtml, /dui-ui-input-wrap/)
    assert.match(inputHtml, /<input[^>]*class="dui-ui-input dui-mono"/)

    const numHtml = renderToStaticMarkup(
      React.createElement(ui.UiNumberInput, {
        value: 20,
        min: 1,
        max: 100,
        unit: 'ms',
        onChange: () => {},
      }),
    )
    assert.match(numHtml, /dui-ui-number-wrap/)
    assert.match(numHtml, /type="number"/)
    assert.match(numHtml, /dui-num/)
    assert.match(numHtml, />ms</)
  })

  it('computeUiSelectMenuPosition flips upward near the bottom of floating windows and clamps horizontally', () => {
    // Near bottom of a 320px tall floating window -> must flip above!
    const flipped = ui.computeUiSelectMenuPosition({
      triggerRect: { top: 268, bottom: 300, left: 210, right: 330, width: 120 },
      viewportWidth: 360,
      viewportHeight: 320,
      optionCount: 5,
    })
    assert.equal(flipped.placement, 'above')
    assert.equal(flipped.top, undefined)
    assert.equal(flipped.bottom, 320 - 268 + 4)
    assert.ok(flipped.maxHeight <= 268 - 12)
    // Clamped inside 360px viewport with 8px right margin
    assert.ok(flipped.left + flipped.minWidth <= 360 - 8)
    assert.ok(flipped.left >= 8)

    // Near top of window -> opens below cleanly
    const below = ui.computeUiSelectMenuPosition({
      triggerRect: { top: 48, bottom: 80, left: 16, right: 196, width: 180 },
      viewportWidth: 800,
      viewportHeight: 600,
      optionCount: 4,
    })
    assert.equal(below.placement, 'below')
    assert.equal(below.top, 84)
    assert.equal(below.bottom, undefined)
    assert.equal(below.left, 16)
    assert.ok(below.maxWidth >= below.minWidth && below.left + below.maxWidth <= 800 - 8)

    // Narrow panel right-edge long-label protection: left + maxWidth never exceeds viewportWidth - margin
    const narrowRight = ui.computeUiSelectMenuPosition({
      triggerRect: { top: 100, bottom: 132, left: 200, right: 344, width: 144 },
      viewportWidth: 360,
      viewportHeight: 500,
      optionCount: 4,
    })
    assert.ok(narrowRight.left >= 8)
    assert.ok(narrowRight.left + narrowRight.maxWidth <= 360 - 8)
  })
})

describe('Portaled Popover Viewport-Clamped Placement & SSR Fallbacks (ModelSelectorPopover, ComposerTriggerPopover)', () => {
  it('computeModelPopoverPosition clamps inside narrow panels, aligns right when roomy, and flips vertically cleanly', () => {
    // Normal wide window, trigger near bottom-right -> aligns right edge and opens above
    const above = ui.computeModelPopoverPosition({
      triggerRect: { top: 680, bottom: 708, left: 1020, right: 1180, width: 160 },
      viewportWidth: 1280,
      viewportHeight: 760,
      preferredPlacement: 'above',
    })
    assert.equal(above.placement, 'above')
    assert.equal(above.width, 280)
    assert.equal(above.left, 900) // 1180 - 280
    assert.equal(above.bottom, 760 - 680 + 6)
    assert.equal(above.top, undefined)
    assert.ok(above.left >= 8 && above.left + above.width <= 1280 - 8)
    assert.ok(above.maxHeight <= 360 && above.bottom + above.maxHeight <= 760 - 8)

    // Narrow sidebar where trigger.right < 280 -> MUST clamp left to margin (never negative!)
    const narrowLeft = ui.computeModelPopoverPosition({
      triggerRect: { top: 420, bottom: 448, left: 80, right: 200, width: 120 },
      viewportWidth: 320,
      viewportHeight: 600,
      preferredPlacement: 'above',
    })
    assert.equal(narrowLeft.left, 8)
    assert.equal(narrowLeft.width, 280)
    assert.ok(narrowLeft.left + narrowLeft.width <= 320 - 8)

    // Ultra-narrow 240px viewport -> shrinks width to fit cleanly within margins
    const ultraNarrow = ui.computeModelPopoverPosition({
      triggerRect: { top: 300, bottom: 328, left: 40, right: 200, width: 160 },
      viewportWidth: 240,
      viewportHeight: 500,
      preferredPlacement: 'above',
    })
    assert.equal(ultraNarrow.width, 224)
    assert.equal(ultraNarrow.left, 8)
    assert.ok(ultraNarrow.left + ultraNarrow.width <= 240 - 8)

    // Preferred above but trigger near top edge -> flips below cleanly
    const flippedBelow = ui.computeModelPopoverPosition({
      triggerRect: { top: 52, bottom: 80, left: 20, right: 180, width: 160 },
      viewportWidth: 400,
      viewportHeight: 600,
      preferredPlacement: 'above',
    })
    assert.equal(flippedBelow.placement, 'below')
    assert.equal(flippedBelow.top, 86)
    assert.equal(flippedBelow.bottom, undefined)
    assert.ok(flippedBelow.top + flippedBelow.maxHeight <= 600 - 8)

    // Preferred below but trigger near bottom edge -> flips above cleanly
    const flippedAbove = ui.computeModelPopoverPosition({
      triggerRect: { top: 520, bottom: 548, left: 20, right: 180, width: 160 },
      viewportWidth: 400,
      viewportHeight: 600,
      preferredPlacement: 'below',
    })
    assert.equal(flippedAbove.placement, 'above')
    assert.equal(flippedAbove.bottom, 600 - 520 + 6)
    assert.equal(flippedAbove.top, undefined)
    assert.ok(flippedAbove.bottom + flippedAbove.maxHeight <= 600 - 8)

    // Hero Omnibox scenario: trigger at top=200 with 44px topbar (topSafeInset=52) -> spaceAbove=142 < 260, flips below!
    const heroWithTopbar = ui.computeModelPopoverPosition({
      triggerRect: { top: 200, bottom: 228, left: 520, right: 680, width: 160 },
      viewportWidth: 960,
      viewportHeight: 720,
      preferredPlacement: 'above',
      topSafeInset: 52,
    })
    assert.equal(heroWithTopbar.placement, 'below')
    assert.equal(heroWithTopbar.top, 234)
    assert.ok(heroWithTopbar.top + heroWithTopbar.maxHeight <= 720 - 8)

    // Opening above in short window with 44px topbar (topSafeInset=52) -> maxHeight clamped so top NEVER enters topbar!
    const clampedTopbar = ui.computeModelPopoverPosition({
      triggerRect: { top: 240, bottom: 268, left: 200, right: 360, width: 160 },
      viewportWidth: 600,
      viewportHeight: 320,
      preferredPlacement: 'above',
      topSafeInset: 52,
    })
    assert.equal(clampedTopbar.placement, 'above')
    const menuTopEdge = 320 - clampedTopbar.bottom - clampedTopbar.maxHeight
    assert.ok(menuTopEdge >= 52, `expected menu top edge (${menuTopEdge}) >= topSafeInset (52)`)
  })

  it('computeTriggerPopoverPosition matches anchor width, clamps inside narrow viewports, and flips above/below cleanly', () => {
    // Normal composer card near bottom -> opens above matching anchor width
    const above = ui.computeTriggerPopoverPosition({
      anchorRect: { top: 620, bottom: 710, left: 840, right: 1220, width: 380 },
      viewportWidth: 1280,
      viewportHeight: 760,
      preferredPlacement: 'above',
    })
    assert.equal(above.placement, 'above')
    assert.equal(above.left, 840)
    assert.equal(above.width, 380)
    assert.equal(above.bottom, 760 - 620 + 6)
    assert.equal(above.top, undefined)
    assert.ok(above.left >= 8 && above.left + above.width <= 1280 - 8)
    assert.ok(above.bottom + above.maxHeight <= 760 - 8)

    // Preferred above but anchor near top edge (e.g. HomeHub or scrolled top) -> flips below!
    const flippedBelow = ui.computeTriggerPopoverPosition({
      anchorRect: { top: 64, bottom: 140, left: 20, right: 320, width: 300 },
      viewportWidth: 360,
      viewportHeight: 600,
      preferredPlacement: 'above',
    })
    assert.equal(flippedBelow.placement, 'below')
    assert.equal(flippedBelow.top, 146)
    assert.equal(flippedBelow.bottom, undefined)
    assert.equal(flippedBelow.left, 20)
    assert.equal(flippedBelow.width, 300)
    assert.ok(flippedBelow.top + flippedBelow.maxHeight <= 600 - 8)

    // Preferred below but anchor near bottom edge -> flips above!
    const flippedAbove = ui.computeTriggerPopoverPosition({
      anchorRect: { top: 500, bottom: 560, left: 16, right: 344, width: 328 },
      viewportWidth: 360,
      viewportHeight: 600,
      preferredPlacement: 'below',
    })
    assert.equal(flippedAbove.placement, 'above')
    assert.equal(flippedAbove.bottom, 600 - 500 + 6)
    assert.equal(flippedAbove.top, undefined)
    assert.ok(flippedAbove.bottom + flippedAbove.maxHeight <= 600 - 8)

    // Anchor overflowing right edge or ultra-narrow 220px viewport -> strictly clamped within margins
    const clampedRight = ui.computeTriggerPopoverPosition({
      anchorRect: { top: 300, bottom: 360, left: 190, right: 350, width: 160 },
      viewportWidth: 260,
      viewportHeight: 500,
      preferredPlacement: 'above',
    })
    assert.ok(clampedRight.left >= 8)
    assert.ok(clampedRight.left + clampedRight.width <= 260 - 8)
  })

  it('SSR renders ComposerTriggerPopover safely with anchorRef, without anchorRef, and with portal=false', () => {
    const dummyAnchorRef = { current: null }
    const items = [
      { id: 'n1', label: 'Daily Note', kind: 'note' },
      { id: 'n2', label: 'Project Plan', kind: 'note' },
    ]

    // SSR with anchorRef (typeof document === 'undefined') falls back to inline markup without throwing
    const ssrWithAnchor = renderToStaticMarkup(
      React.createElement(ui.ComposerTriggerPopover, {
        open: true,
        char: '@',
        items,
        activeIndex: 0,
        anchorRef: dummyAnchorRef,
        onSelectItem: () => {},
      }),
    )
    assert.match(ssrWithAnchor, /dui-trigger-popover/)
    assert.doesNotMatch(ssrWithAnchor, /dui-trigger-popover-portaled/)
    assert.match(ssrWithAnchor, /Daily Note/)

    // SSR with explicit portal=false renders inline cleanly (compact-rect below flow)
    const ssrInline = renderToStaticMarkup(
      React.createElement(ui.ComposerTriggerPopover, {
        open: true,
        char: '#',
        items,
        activeIndex: 1,
        placement: 'below',
        anchorRef: dummyAnchorRef,
        portal: false,
        onSelectItem: () => {},
      }),
    )
    assert.match(ssrInline, /data-placement="below"/)
    assert.doesNotMatch(ssrInline, /dui-trigger-popover-portaled/)
    assert.match(ssrInline, /Project Plan/)
  })
})

describe('Conflict-Free Versioned App Storage (createVersionedAppStore + scopedStorageKey)', () => {
  it('scopedStorageKey enforces <appId>.<key> namespace isolation', () => {
    assert.equal(ui.scopedStorageKey('flow-pilot', 'sidebarWidth'), 'flow-pilot.sidebarWidth')
    assert.equal(ui.scopedStorageKey('flow-pilot.', '.theme'), 'flow-pilot.theme')
    assert.throws(() => ui.scopedStorageKey('', 'k'))
    assert.throws(() => ui.scopedStorageKey('app', '   '))
  })

  it('persists versioned JSON via Bridge, runs schema migrations, serializes concurrent writes, and syncs across windows without storms', async () => {
    const files = new Map()
    const writeLog = []
    let activeWrites = 0
    let maxConcurrentWrites = 0

    const mockBridge = {
      system: {
        async readFile({ path }) {
          if (!files.has(path)) {
            const err = new Error(`ENOENT: ${path}`)
            err.code = 'ENOENT'
            throw err
          }
          return { ok: true, content: files.get(path) }
        },
        async writeFile({ path, content }) {
          activeWrites += 1
          maxConcurrentWrites = Math.max(maxConcurrentWrites, activeWrites)
          await new Promise((r) => setTimeout(r, 15))
          files.set(path, content)
          writeLog.push({ path, parsed: JSON.parse(content) })
          activeWrites -= 1
          return { ok: true, bytes: content.length }
        },
      },
    }

    const lsMap = new Map()
    const storageListeners = new Set()
    const mockStorage = {
      getItem: (k) => (lsMap.has(k) ? lsMap.get(k) : null),
      setItem: (k, v) => {
        lsMap.set(k, String(v))
      },
      removeItem: (k) => {
        lsMap.delete(k)
      },
    }
    const mockEventTarget = {
      addEventListener(type, fn) {
        if (type === 'storage') storageListeners.add(fn)
      },
      removeEventListener(type, fn) {
        if (type === 'storage') storageListeners.delete(fn)
      },
      emitStorage(key, newValue) {
        for (const fn of Array.from(storageListeners)) {
          fn({ key, newValue })
        }
      },
    }

    // 1. Migration from legacy v0 raw JSON to schemaVersion 2
    files.set('data/workflows.json', JSON.stringify({ items: ['alpha'] }))
    const storeA = ui.createVersionedAppStore({
      appId: 'flow-pilot',
      name: 'workflows',
      schemaVersion: 2,
      defaultValue: () => ({ items: [], counter: 0 }),
      migrate: (raw, fromVersion) => {
        if (fromVersion === 0 && raw && typeof raw === 'object') {
          return { items: Array.isArray(raw.items) ? raw.items : [], counter: 1 }
        }
        return { items: [], counter: 0 }
      },
      bridge: mockBridge,
      storage: mockStorage,
      eventTarget: mockEventTarget,
      syncDebounceMs: 25,
    })

    assert.equal(storeA.filePath, 'data/workflows.json')
    assert.equal(storeA.syncKey, 'flow-pilot.sync.workflows')

    const loadedMigrated = await storeA.load()
    assert.deepEqual(loadedMigrated, { items: ['alpha'], counter: 1 })

    // 2. Concurrent updates are strictly serialized (maxConcurrentWrites === 1, zero lost updates)
    await Promise.all([
      storeA.update((cur) => ({ ...cur, counter: cur.counter + 1 })),
      storeA.update((cur) => ({ ...cur, counter: cur.counter + 1 })),
      storeA.update((cur) => ({ ...cur, items: [...cur.items, 'beta'], counter: cur.counter + 1 })),
    ])
    assert.equal(maxConcurrentWrites, 1, 'concurrent writes must be strictly serialized')
    const afterConcurrent = await storeA.load()
    assert.deepEqual(afterConcurrent, { items: ['alpha', 'beta'], counter: 4 })
    assert.equal(JSON.parse(files.get('data/workflows.json')).schemaVersion, 2)
    assert.ok(lsMap.has('flow-pilot.sync.workflows'), 'writes must broadcast namespaced sync tick')

    // 3. Cross-window sync coalesces bursts & ignores self-origin ticks
    const receivedSyncs = []
    const unsub = storeA.subscribe((data, meta) => {
      receivedSyncs.push({ data, meta })
    })
    // Self-origin tick must be ignored
    mockEventTarget.emitStorage('flow-pilot.sync.workflows', lsMap.get('flow-pilot.sync.workflows'))
    await new Promise((r) => setTimeout(r, 45))
    assert.equal(receivedSyncs.length, 0, 'self-origin sync ticks must not trigger reload')

    // Burst of 5 remote ticks from sibling window -> coalesced into a single reload
    files.set(
      'data/workflows.json',
      JSON.stringify({
        schemaVersion: 2,
        updatedAt: new Date().toISOString(),
        data: { items: ['alpha', 'beta', 'gamma'], counter: 9 },
      }),
    )
    for (let seq = 1; seq <= 5; seq += 1) {
      mockEventTarget.emitStorage(
        'flow-pilot.sync.workflows',
        JSON.stringify({ seq, ts: Date.now(), origin: 'sibling-floating', schemaVersion: 2 }),
      )
    }
    await new Promise((r) => setTimeout(r, 60))
    assert.equal(receivedSyncs.length, 1, 'rapid remote sync ticks must coalesce to avoid reload storms')
    assert.equal(receivedSyncs[0].data.counter, 9)
    assert.equal(receivedSyncs[0].meta.seq, 5)
    assert.equal(receivedSyncs[0].meta.origin, 'sibling-floating')
    unsub()
    assert.equal(storageListeners.size, 0, 'unsubscribing last listener must detach storage listener')

    // 4. Graceful localStorage fallback ONLY when running outside Bridge
    const fallbackStore = ui.createVersionedAppStore({
      appId: 'snap-pilot',
      name: 'prefs',
      schemaVersion: 1,
      defaultValue: { pinned: false },
      bridge: null,
      storage: mockStorage,
      eventTarget: mockEventTarget,
    })
    assert.deepEqual(await fallbackStore.load(), { pinned: false })
    await fallbackStore.save({ pinned: true })
    assert.deepEqual(await fallbackStore.load(), { pinned: true })
    assert.ok(lsMap.has('snap-pilot.data.prefs'))
  })

  it('createBridgeStreamTracker handles blocked turn/end, snapshot.assistantStream, block-start, and AgentOutputView hides stale thinking shimmer while streaming text', () => {
    const tracker = ui.createBridgeStreamTracker({ messageId: 'a-live' })
    tracker.handleEvent({
      type: 'snapshot',
      assistantStream: {
        content: [
          { type: 'reasoning', text: '初步推理' },
          { type: 'text', text: '增量正文' },
        ],
      },
    })
    let snap = tracker.getSnapshot()
    assert.equal(snap.message.reasoning, '初步推理')
    assert.equal(snap.message.text, '增量正文')

    // Blocked turn/end without reply surfaces explicit error instead of vanishing
    const blockedTracker = ui.createBridgeStreamTracker({ messageId: 'a-blocked' })
    blockedTracker.handleEvent({
      type: 'event',
      event: { type: 'turn/start', data: { turn: 2 } },
    })
    snap = blockedTracker.handleEvent({
      type: 'event',
      event: { type: 'turn/end', data: { turn: 2, reason: { kind: 'blocked' } } },
    })
    assert.equal(snap.done, true)
    assert.equal(snap.message.streaming, false)
    assert.match(snap.message.error || '', /blocked/)

    // block-start initializes reasoning/tool live state
    const blockTracker = ui.createBridgeStreamTracker({ messageId: 'a-block' })
    snap = blockTracker.handleEvent({
      type: 'delta',
      chunk: { type: 'block-start', blockType: 'tool-call', toolName: 'read', toolCallId: 'tc-9' },
    })
    assert.equal(snap.message.tools?.length, 1)
    assert.equal(snap.message.tools?.[0].name, 'read')
    assert.equal(snap.liveActivity?.phase, 'tool')

    // AgentOutputView hides stale "思考中" shimmer once final text is actively streaming with no active tool
    const streamingTextHtml = renderToStaticMarkup(
      React.createElement(ui.AgentOutputView, {
        mode: 'chat',
        isRunning: true,
        liveActivity: { phase: 'thinking' },
        messages: [
          { id: 'u1', role: 'user', text: '什么是自注意力？' },
          { id: 'a1', role: 'assistant', text: '自注意力机制通过计算 Q、K 的点积来分配权重。', streaming: true },
        ],
      }),
    )
    assert.match(streamingTextHtml, /自注意力机制通过计算/)
    assert.doesNotMatch(streamingTextHtml, /dui-l2-shimmer/)
  })
})

describe('WorkflowDagCanvas interactive pan, cursor-anchored zoom & centered auto-fit', () => {
  it('computeDagFitTransform fits and centers small and large graphs inside the viewport', () => {
    // Small graph fits at 100% zoom and is centered both horizontally and vertically
    const small = ui.computeDagFitTransform({
      viewportWidth: 900,
      viewportHeight: 500,
      contentWidth: 400,
      contentHeight: 160,
    })
    assert.equal(small.zoom, 1)
    assert.equal(small.x, 250)
    assert.equal(small.y, 170)

    // Wide graph scales down cleanly below 1.0 and centers vertically
    const wide = ui.computeDagFitTransform({
      viewportWidth: 600,
      viewportHeight: 400,
      contentWidth: 1200,
      contentHeight: 200,
      padding: 32,
    })
    assert.ok(wide.zoom >= ui.DAG_FIT_MIN_ZOOM && wide.zoom < 1)
    assert.ok(Math.abs(wide.x - Math.round((600 - 1200 * wide.zoom) / 2)) <= 1)
    assert.ok(Math.abs(wide.y - Math.round((400 - 200 * wide.zoom) / 2)) <= 1)
  })

  it('zoomDagTransformAtPoint keeps the world point under cursor stationary while zooming & clamps bounds', () => {
    const start = { x: 100, y: 80, zoom: 1 }
    const anchorX = 320
    const anchorY = 200
    const worldBeforeX = (anchorX - start.x) / start.zoom
    const worldBeforeY = (anchorY - start.y) / start.zoom

    const zoomedIn = ui.zoomDagTransformAtPoint({
      current: start,
      nextZoom: 1.5,
      anchorX,
      anchorY,
    })
    assert.equal(zoomedIn.zoom, 1.5)
    const worldAfterX = (anchorX - zoomedIn.x) / zoomedIn.zoom
    const worldAfterY = (anchorY - zoomedIn.y) / zoomedIn.zoom
    assert.ok(Math.abs(worldAfterX - worldBeforeX) < 0.001)
    assert.ok(Math.abs(worldAfterY - worldBeforeY) < 0.001)

    // Clamps to DAG_MIN_ZOOM / DAG_MAX_ZOOM
    const tooSmall = ui.zoomDagTransformAtPoint({
      current: start,
      nextZoom: 0.05,
      anchorX,
      anchorY,
    })
    assert.equal(tooSmall.zoom, ui.DAG_MIN_ZOOM)

    const tooLarge = ui.zoomDagTransformAtPoint({
      current: start,
      nextZoom: 8,
      anchorX,
      anchorY,
    })
    assert.equal(tooLarge.zoom, ui.DAG_MAX_ZOOM)
  })

  it('panDagTransform translates cleanly and shouldStartDagPan filters node/control clicks while allowing canvas, middle-click & space+drag', () => {
    const panned = ui.panDagTransform({ x: 50, y: 60, zoom: 1.2 }, -35, 25)
    assert.deepEqual(panned, { x: 15, y: 85, zoom: 1.2 })

    const makeEl = (matchedSelectors) => ({
      closest: (sel) =>
        matchedSelectors.some((item) => sel.includes(item)) ? { matched: true } : null,
    })

    // Empty canvas primary drag -> allow
    assert.equal(ui.shouldStartDagPan(makeEl([]), 0, false), true)
    // Right-click -> disallow
    assert.equal(ui.shouldStartDagPan(makeEl([]), 2, false), false)
    // Node primary click without Space -> disallow so node click works
    assert.equal(ui.shouldStartDagPan(makeEl(['.dui-dag-node']), 0, false), false)
    // Node primary drag WITH Space -> allow
    assert.equal(ui.shouldStartDagPan(makeEl(['.dui-dag-node']), 0, true), true)
    // Middle-click anywhere -> allow
    assert.equal(ui.shouldStartDagPan(makeEl(['.dui-dag-node']), 1, false), true)
    // Toolbar button -> disallow
    assert.equal(ui.shouldStartDagPan(makeEl(['.dui-dag-zoom-bar']), 0, true), false)
    assert.equal(ui.shouldStartDagPan(makeEl(['button']), 0, false), false)
  })

  it('SSR renders transform-based WorkflowDagCanvas stage and zoom/reset/fit toolbar cleanly', () => {
    const graph = ui.linearStepsToDagGraph([
      { id: 'trigger', kind: 'trigger', title: '定时触发', subtitle: '每天 09:00' },
      { id: 'step-1', kind: 'agent', title: '整理下载目录', subtitle: 'AI 分析归档', status: 'running' },
      { id: 'step-2', kind: 'confirm', title: '人工确认', subtitle: '确认后移动文件' },
    ])
    const html = renderToStaticMarkup(
      React.createElement(ui.WorkflowDagCanvas, {
        graph,
        fitKey: 'wf-downloads',
        selectedNodeId: 'step-1',
      }),
    )
    assert.match(html, /dui-dag-shell/)
    assert.match(html, /dui-dag-viewport/)
    assert.match(html, /translate3d\(/)
    assert.match(html, /dui-dag-zoom-bar/)
    assert.match(html, /100%/)
    assert.match(html, /适应/)
    assert.match(html, /整理下载目录/)
  })
})

describe('Unified Built-in App Design System Primitives (AppPrimitives)', () => {
  it('exports and SSR-renders AppTopbar, AppSidebar, SidebarListItem, UiButton, UiBadge, UiSegmented, UiTabs, UiEmptyState, UiSectionHeader, UiRecommendationGrid/Card', () => {
    const topbarHtml = renderToStaticMarkup(
      React.createElement(ui.AppTopbar, {
        title: '智流',
        badge: React.createElement(ui.UiBadge, { tone: 'accent' }, '3 条规则'),
        right: React.createElement(ui.UiButton, { variant: 'primary', size: 'sm' }, '新建工作流'),
      }),
    )
    assert.match(topbarHtml, /dui-app-topbar/)
    assert.match(topbarHtml, /智流/)
    assert.match(topbarHtml, /dui-badge/)
    assert.match(topbarHtml, /dui-btn-primary/)

    const sidebarHtml = renderToStaticMarkup(
      React.createElement(
        ui.AppSidebar,
        {
          title: '工作流',
          count: 2,
          searchValue: '',
          onSearchChange: () => {},
          filters: [
            { id: 'all', label: '全部', count: 2 },
            { id: 'scheduled', label: '定时', count: 1 },
          ],
          activeFilter: 'all',
          onFilterChange: () => {},
        },
        React.createElement(ui.SidebarListItem, {
          title: '下载目录智能整理',
          meta: '每天 09:00',
          active: true,
          onClick: () => {},
        }),
      ),
    )
    assert.match(sidebarHtml, /dui-app-sidebar/)
    assert.match(sidebarHtml, /dui-sidebar-search/)
    assert.match(sidebarHtml, /dui-sidebar-filter-pill/)
    assert.match(sidebarHtml, /dui-sidebar-item/)
    assert.match(sidebarHtml, /data-active="true"/)

    const controlsHtml = renderToStaticMarkup(
      React.createElement(
        'div',
        null,
        React.createElement(ui.UiSegmented, {
          items: [
            { id: 'a', label: '设计' },
            { id: 'b', label: '运行记录', badge: 4 },
          ],
          value: 'a',
          onChange: () => {},
        }),
        React.createElement(ui.UiTabs, {
          items: [
            { id: 't1', label: '全部' },
            { id: 't2', label: '收藏' },
          ],
          value: 't1',
          onChange: () => {},
        }),
        React.createElement(ui.UiSectionHeader, {
          title: 'AI 智能推荐',
          subtitle: '基于当前上下文生成',
        }),
        React.createElement(ui.UiEmptyState, {
          title: '暂无记录',
          description: '点击上方按钮创建第一条记录',
        }),
      ),
    )
    assert.match(controlsHtml, /dui-segmented/)
    assert.match(controlsHtml, /dui-tabs/)
    assert.match(controlsHtml, /dui-section-header/)
    assert.match(controlsHtml, /dui-empty-state/)

    const recHtml = renderToStaticMarkup(
      React.createElement(
        ui.UiRecommendationGrid,
        {
          title: 'AI 智能推荐',
          onRefresh: () => {},
          refreshLabel: 'AI 换一批',
          columns: 2,
        },
        React.createElement(ui.UiRecommendationCard, {
          category: '核心原理',
          tone: 'accent',
          title: '拆解 Scaled Dot-Product Attention',
          description: '从缩放因子 1/sqrt(d_k) 推导出梯度稳定性原因',
          meta: '论文第 3-4 页',
          actionLabel: '立即追问',
          onClick: () => {},
        }),
      ),
    )
    assert.match(recHtml, /dui-rec-section/)
    assert.match(recHtml, /dui-rec-card/)
    assert.match(recHtml, /AI 换一批/)
    assert.match(recHtml, /核心原理/)

    const loadingRecHtml = renderToStaticMarkup(
      React.createElement(ui.UiRecommendationGrid, {
        title: 'AI 智能推荐',
        loading: true,
        skeletonCount: 4,
      }),
    )
    assert.match(loadingRecHtml, /dui-rec-skeleton/)
    assert.match(loadingRecHtml, /aria-busy="true"/)

    // Elevated variant="list" for narrow AI sidebars: zero bottom CTA footer, zero header arrow, hover-revealed list chevron
    const listRecHtml = renderToStaticMarkup(
      React.createElement(
        ui.UiRecommendationGrid,
        {
          title: 'AI 推荐问题',
          variant: 'list',
          refreshLabel: '换一批',
          onRefresh: () => {},
        },
        React.createElement(ui.UiRecommendationCard, {
          category: '核心原理',
          tone: 'accent',
          title: '推导缩放点积注意力的梯度稳定性',
          description: '解释 1/sqrt(d_k) 如何避免 Softmax 饱和',
          actionLabel: '立即精读',
          onClick: () => {},
        }),
      ),
    )
    assert.match(listRecHtml, /data-variant="list"/)
    assert.match(listRecHtml, /dui-rec-item-list/)
    assert.match(listRecHtml, /dui-rec-list-arrow/)
    assert.match(listRecHtml, /换一批/)
    assert.doesNotMatch(listRecHtml, /dui-rec-card-foot/)
    assert.doesNotMatch(listRecHtml, /dui-rec-card-cta/)

    // variant="list" loading skeleton renders compact list skeletons
    const listLoadingHtml = renderToStaticMarkup(
      React.createElement(ui.UiRecommendationGrid, {
        title: 'AI 推荐问题',
        variant: 'list',
        loading: true,
        skeletonCount: 3,
      }),
    )
    assert.match(listLoadingHtml, /dui-rec-skeleton-list/)

    // variant="card" with actionLabel omits redundant top-right arrow (no double-CTA clutter)
    assert.doesNotMatch(recHtml, /dui-rec-card-arrow/)
    assert.match(recHtml, /dui-rec-card-cta/)

    // variant="card" without actionLabel shows single quiet hover arrow
    const cardNoCtaHtml = renderToStaticMarkup(
      React.createElement(
        ui.UiRecommendationGrid,
        { title: '推荐', variant: 'card' },
        React.createElement(ui.UiRecommendationCard, {
          title: '快速入门',
          description: '一键体验',
          onClick: () => {},
        }),
      ),
    )
    assert.match(cardNoCtaHtml, /dui-rec-card-arrow/)
    assert.doesNotMatch(cardNoCtaHtml, /dui-rec-card-foot/)
  })
})
