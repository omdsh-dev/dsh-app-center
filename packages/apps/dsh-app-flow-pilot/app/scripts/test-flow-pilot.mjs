#!/usr/bin/env node
/**
 * Comprehensive standalone offline unit tests for 智流 (`flow-pilot`).
 * Zero `../../src/` imports — 100% standalone-plugin-clean!
 *
 * Covers:
 *   1. `app.json` v2 manifest ("智流"), `cuaPolicy: "allow_always"`, `provides.actions` & JSON Schemas
 *   2. Template variable interpolation (`{{input}}`, `{{prev}}`, `{{node.<id>}}`, `{{row.col}}`, JSON params)
 *   3. CSV parser, serialization, cron helpers & batch retry-failed-rows selection
 *   4. Parallel DAG execution engine (`runWorkflowDag` concurrency, merge fan-in, `{{node.<id>}}`,
 *      confirm pause/approve/reject, takeover/resume, abort, CSV batch & retry-failed-only)
 *   5. Legacy linear `steps[]` -> DAG automatic migration & DAG graph editing helpers
 *   6. Curated parallel DAG starter recipes & AI DAG normalization
 *   7. `handlers/list-workflows.mjs` headless subprocess execution
 *
 * Run:
 *   node --test builtin-apps/flow-pilot/scripts/test-flow-pilot.mjs
 */
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { after, before, describe, it } from 'node:test'
import { fileURLToPath } from 'node:url'

import {
  describeCron,
  interpolateJsonValue,
  interpolateTemplate,
  isValidCronExpression,
  parseCsvTable,
  selectBatchRowIndices,
  serializeCsvTable,
} from '../src/template.ts'
import {
  addChildNodeToDag,
  addParallelBranchToDag,
  createStarterWorkflows,
  deleteNodeFromDag,
  ensureWorkflowDag,
  hasParallelBranches,
  normalizeGeneratedWorkflow,
} from '../src/recipes.ts'
import { buildNodePrompt, capPromptText, shouldUseDirectLlmForNode, startWorkflowRun } from '../src/runner.ts'
import {
  migrateLoadedWorkflows,
  pruneRunHistoryByRetentionDays,
  sanitizeRunForLocalCache,
  sanitizeRunForStorage,
  sendFloatingCommand,
} from '../src/storage.ts'

const __dirname = dirname(fileURLToPath(import.meta.url))
const APP_ROOT = resolve(__dirname, '..')
const LIST_HANDLER = join(APP_ROOT, 'handlers', 'list-workflows.mjs')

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
        resolvePromise({ code, parsed: JSON.parse(stdout.trim()), stderr })
      } catch (err) {
        rejectPromise(new Error(`Non-JSON output (exit ${code}): stdout=${stdout} stderr=${stderr}`))
      }
    })
    child.stdin.write(JSON.stringify(payload) + '\n')
    child.stdin.end()
  })
}

describe('智流 (flow-pilot) app.json v2 manifest & capability contracts', () => {
  const manifest = JSON.parse(readFileSync(join(APP_ROOT, 'app.json'), 'utf8'))

  it('matches required manifest metadata ("智流"), floating HUD, hotkeys, and cuaPolicy', () => {
    assert.equal(manifest.schemaVersion, 2)
    assert.equal(manifest.id, 'flow-pilot')
    assert.equal(manifest.name, '智流')
    assert.match(manifest.version, /^1\.\d+\.\d+$/)
    assert.equal(manifest.category, 'automation')
    assert.equal(manifest.displayMode, 'sidebar')
    assert.equal(manifest.hasMainView, true)
    assert.equal(manifest.highlights.length, 4)
    assert.equal(manifest.permissions.cuaPolicy, 'allow_always')

    assert.equal(manifest.runtime.floating.enabled, true)
    assert.equal(manifest.runtime.floating.entry, 'ui/floating.html')
    assert.equal(manifest.runtime.floating.width, 360)
    assert.equal(manifest.runtime.floating.height, 132)
    assert.equal(manifest.runtime.floating.shortcut, 'Alt+Shift+F')

    assert.equal(manifest.capabilities.cua, true)
    assert.equal(manifest.capabilities.agent, true)
    assert.equal(manifest.capabilities.schedule, true)
    assert.equal(manifest.capabilities.tts, false)

    const actions = manifest.provides.actions
    assert.equal(actions.length, 2)

    const listAct = actions.find((a) => a.name === 'listWorkflows')
    assert.ok(listAct)
    assert.equal(listAct.mode, 'headless')
    assert.equal(listAct.readOnly, true)
    assert.ok(existsSync(join(APP_ROOT, listAct.handler)))
    assert.equal(listAct.inputSchema.type, 'object')
    assert.equal(listAct.outputSchema.type, 'object')

    const runAct = actions.find((a) => a.name === 'runWorkflow')
    assert.ok(runAct)
    assert.equal(runAct.mode, 'ui-rpc')
    assert.equal(runAct.wakeMode, 'auto')
    assert.deepEqual(runAct.uiContexts, ['screenshot'])
    assert.equal(runAct.screenshotMeta.imageParam, 'imagePath')
    assert.equal(runAct.screenshotMeta.textParam, 'input')
    assert.equal(runAct.screenshotMeta.label, '传给智流')
  })
})

describe('Template variable interpolation, CSV parser & Cron helpers', () => {
  it('interpolates {{input}}, {{prev}}, {{node.<id>}}, {{row.col}}, {{imagePath}}, and nested JSON', () => {
    const ctx = {
      input: '整理截图',
      prev: '汇聚结果',
      imagePath: '/tmp/shot.png',
      row: { 姓名: '林致远', 金额: '386.50' },
      rowIndex: 1,
      rowTotal: 5,
      variables: { targetDir: '~/Downloads' },
      nodes: { branchA: '看板数据 +12%', branchB: '发现 3 篇新论文' },
      steps: { '0': '初始扫描完成' },
    }

    assert.equal(
      interpolateTemplate('A={{node.branchA}} B={{node.branchB.output}} 步0={{steps.0.output}}', ctx),
      'A=看板数据 +12% B=发现 3 篇新论文 步0=初始扫描完成',
    )
    assert.equal(
      interpolateTemplate('目录={{targetDir}} 输入={{input}} 行={{rowIndex}}/{{rowTotal}} {{row.姓名}} ¥{{row.金额}}', ctx),
      '目录=~/Downloads 输入=整理截图 行=2/5 林致远 ¥386.50',
    )

    const jsonOut = interpolateJsonValue(
      {
        title: '记录-{{row.姓名}}',
        summary: '{{node.branchA}}',
        tags: ['智流', '{{input}}'],
        meta: { path: '{{imagePath}}', count: 3 },
      },
      ctx,
    )
    assert.deepEqual(jsonOut, {
      title: '记录-林致远',
      summary: '看板数据 +12%',
      tags: ['智流', '整理截图'],
      meta: { path: '/tmp/shot.png', count: 3 },
    })
  })

  it('parses RFC-4180 CSV with quoted commas, escaped quotes, BOM, and round-trips cleanly', () => {
    const csv = '\uFEFF姓名,部门,备注\r\n"林,致远",研发,"包含 ""引号"" 的说明"\r\n苏婉清,产品,普通备注\r\n\r\n'
    const parsed = parseCsvTable(csv)
    assert.deepEqual(parsed.headers, ['姓名', '部门', '备注'])
    assert.equal(parsed.rows.length, 2)
    assert.equal(parsed.rows[0]['姓名'], '林,致远')
    assert.equal(parsed.rows[0]['备注'], '包含 "引号" 的说明')

    const reparsed = parseCsvTable(serializeCsvTable(parsed.headers, parsed.rows))
    assert.deepEqual(reparsed, parsed)
  })

  it('selects only failed rows when retryFailedOnly is enabled and validates cron', () => {
    const statuses = [
      { rowIndex: 0, rowData: {}, status: 'done' },
      { rowIndex: 1, rowData: {}, status: 'failed', error: 'timeout' },
      { rowIndex: 2, rowData: {}, status: 'done' },
      { rowIndex: 3, rowData: {}, status: 'failed', error: 'button not found' },
    ]
    assert.deepEqual(selectBatchRowIndices(4, statuses, false), [0, 1, 2, 3])
    assert.deepEqual(selectBatchRowIndices(4, statuses, true), [1, 3])
    assert.equal(isValidCronExpression('0 9 * * *'), true)
    assert.equal(isValidCronExpression('invalid cron'), false)
    assert.match(describeCron('0 9 * * *'), /每天早 9:00/)
  })
})

describe('Parallel DAG recipes, legacy steps[] migration & graph editing helpers', () => {
  it('ships 4 curated starter workflows including true parallel DAGs', () => {
    const starters = createStarterWorkflows()
    assert.equal(starters.length, 4)

    const briefing = starters.find((w) => w.id === 'starter-daily-briefing')
    assert.ok(briefing)
    assert.equal(hasParallelBranches(briefing), true, 'daily briefing must be a parallel DAG')

    const capture = starters.find((w) => w.id === 'starter-screenshot-dispatch')
    assert.ok(capture)
    assert.equal(hasParallelBranches(capture), true, 'screenshot dispatch must be a parallel DAG')
    const capSave = capture.nodes.find((n) => n.id === 'cap-save')
    assert.ok(capSave)
    const capSaveParams = JSON.parse(capSave.paramsJson || '{}')
    assert.equal(
      capSaveParams.source,
      '{{imagePath}}',
      'screenshot saveNote node must pass source: "{{imagePath}}" so knowledge-studio preserves the original screenshot in attachments/',
    )

    for (const wf of starters) {
      assert.ok(wf.nodes.length >= 4)
      assert.ok(wf.edges.length >= 3)
      for (const n of wf.nodes) {
        if (n.kind === 'app-action') {
          assert.ok(n.appId && n.action)
          assert.doesNotThrow(() => JSON.parse(n.paramsJson || '{}'))
        }
      }
    }
  })

  it('migrates legacy linear steps[] automatically into a connected trigger -> steps DAG', () => {
    const migrated = ensureWorkflowDag({
      id: 'legacy-wf',
      name: '旧版线性流程',
      steps: [
        { id: 's1', type: 'cua', title: '抓网页', enabled: true, goal: '打开首页' },
        { id: 's2', type: 'confirm', title: '确认', enabled: true },
        { id: 's3', type: 'app-action', title: '存随记', enabled: true, appId: 'knowledge-studio', action: 'saveNote', paramsJson: '{}' },
      ],
    })

    assert.equal(migrated.nodes.length, 4)
    assert.equal(migrated.nodes[0].kind, 'trigger')
    assert.deepEqual(
      migrated.nodes.map((n) => n.id),
      ['trigger', 's1', 's2', 's3'],
    )
    assert.deepEqual(
      migrated.edges.map((e) => `${e.from}->${e.to}`),
      ['trigger->s1', 's1->s2', 's2->s3'],
    )

    // Legacy starter ID with linear steps[] automatically upgrades to the parallel DAG starter!
    const upgradedList = migrateLoadedWorkflows([
      {
        id: 'starter-daily-briefing',
        name: '跨页面/桌面信息巡检与每日简报',
        steps: [
          { id: 's1', type: 'cua', title: '巡检', enabled: true },
          { id: 's2', type: 'agent', title: '总结', enabled: true },
          { id: 's3', type: 'app-action', title: '存随记', enabled: true },
        ],
      },
    ])
    assert.equal(upgradedList.length, 1)
    assert.equal(hasParallelBranches(upgradedList[0]), true)
    assert.equal(
      upgradedList[0].nodes.filter((n) => n.kind !== 'trigger').length,
      6,
      'legacy starter-daily-briefing must upgrade to 6-node parallel DAG',
    )
  })

  it('adds parallel branches, splices child nodes, and deletes nodes while preserving graph connectivity', () => {
    const base = ensureWorkflowDag({
      id: 'edit-test',
      name: '编辑测试',
      nodes: [
        { id: 'trigger', kind: 'trigger', title: '入口', enabled: true },
        { id: 'a', kind: 'agent', title: '分支 A', enabled: true },
        { id: 'end', kind: 'app-action', title: '保存', enabled: true, appId: 'knowledge-studio', action: 'saveNote', paramsJson: '{}' },
      ],
      edges: [
        { id: 'e1', from: 'trigger', to: 'a' },
        { id: 'e2', from: 'a', to: 'end' },
      ],
    })

    const withParallel = addParallelBranchToDag(base, 'a', 'cua')
    assert.equal(hasParallelBranches(withParallel.workflow), true)
    assert.ok(withParallel.workflow.edges.some((e) => e.from === 'trigger' && e.to === withParallel.newNodeId))
    assert.ok(withParallel.workflow.edges.some((e) => e.from === withParallel.newNodeId && e.to === 'end'))

    const withChild = addChildNodeToDag(withParallel.workflow, 'end', 'confirm')
    assert.ok(withChild.workflow.edges.some((e) => e.from === 'end' && e.to === withChild.newNodeId))

    const afterDelete = deleteNodeFromDag(withChild.workflow, withParallel.newNodeId)
    assert.equal(afterDelete.nodes.some((n) => n.id === withParallel.newNodeId), false)
  })

  it('normalizes AI-generated parallel DAG JSON cleanly', () => {
    const wf = normalizeGeneratedWorkflow(
      {
        name: '并行早报',
        category: 'monitor',
        nodes: [
          { id: 'trigger', kind: 'trigger', title: '早 9 点' },
          { id: 'b1', kind: 'cua', title: '看飞书', targetApp: 'Feishu', goal: '读未读' },
          { id: 'b2', kind: 'app-action', title: '看论文', appId: 'paper-reader', action: 'discoverPapers', params: { limit: 3 } },
          { id: 'm1', kind: 'merge', title: '汇总' },
        ],
        edges: [
          { from: 'trigger', to: 'b1', label: '并行' },
          { from: 'trigger', to: 'b2', label: '并行' },
          { from: 'b1', to: 'm1' },
          { from: 'b2', to: 'm1' },
        ],
      },
      '并行早报',
    )
    assert.equal(hasParallelBranches(wf), true)
    assert.equal(wf.nodes.length, 4)
    assert.equal(wf.edges.length, 4)
  })
})

describe('Parallel DAG Runner state machine', () => {
  it('executes sibling parallel branches concurrently via Promise.all and merges outputs into downstream {{node.<id>}} & {{prev}}', async () => {
    let activeParallel = 0
    let maxConcurrent = 0
    let finalSaveInput = null

    const wf = {
      id: 'wf-parallel-real',
      name: '真并行测试',
      description: '',
      category: 'monitor',
      icon: 'bolt',
      variables: [],
      batch: { enabled: false, csvText: '' },
      schedule: { enabled: false, cron: '', label: '' },
      createdAt: '',
      updatedAt: '',
      nodes: [
        { id: 'trigger', kind: 'trigger', title: '入口', enabled: true },
        { id: 'branchA', kind: 'app-action', title: '分支 A', enabled: true, appId: 'mock', action: 'fetchA', paramsJson: '{}' },
        { id: 'branchB', kind: 'app-action', title: '分支 B', enabled: true, appId: 'mock', action: 'fetchB', paramsJson: '{}' },
        { id: 'merge1', kind: 'merge', title: '汇聚', enabled: true, mergeStrategy: 'markdown-sections' },
        {
          id: 'save1',
          kind: 'app-action',
          title: '保存汇总',
          enabled: true,
          appId: 'knowledge-studio',
          action: 'saveNote',
          paramsJson: JSON.stringify({
            partA: '{{node.branchA}}',
            partB: '{{node.branchB}}',
            combined: '{{prev}}',
          }),
        },
      ],
      edges: [
        { id: 'e1', from: 'trigger', to: 'branchA' },
        { id: 'e2', from: 'trigger', to: 'branchB' },
        { id: 'e3', from: 'branchA', to: 'merge1' },
        { id: 'e4', from: 'branchB', to: 'merge1' },
        { id: 'e5', from: 'merge1', to: 'save1' },
      ],
    }

    const res = await startWorkflowRun({
      workflow: wf,
      trigger: 'manual',
      bridge: {
        async createSession() { return { sessionId: 's' } },
        async askSession() { return { replyText: '' } },
        async cancelSession() {},
        async invokeCapability(_appId, action, input) {
          if (action === 'fetchA' || action === 'fetchB') {
            activeParallel += 1
            if (activeParallel > maxConcurrent) maxConcurrent = activeParallel
            await new Promise((r) => setTimeout(r, 35))
            activeParallel -= 1
            return { ok: true, result: action === 'fetchA' ? '来自A的数据' : '来自B的数据' }
          }
          finalSaveInput = input
          return { ok: true, result: { saved: true } }
        },
      },
    }).promise

    assert.equal(res.status, 'completed')
    assert.equal(maxConcurrent, 2, 'branchA and branchB MUST run concurrently in parallel!')
    assert.equal(finalSaveInput.partA, '来自A的数据')
    assert.equal(finalSaveInput.partB, '来自B的数据')
    assert.match(finalSaveInput.combined, /来自A的数据/)
    assert.match(finalSaveInput.combined, /来自B的数据/)
  })

  it('reuses hidden PTC session sequentially, pauses at confirm breakpoint, propagates note, and runs legacy steps[] seamlessly', async () => {
    const sessionCreates = []
    const sessionAsks = []
    const capInvokes = []

    // Intentionally pass legacy linear `steps[]` to verify transparent migration in runner!
    const wf = {
      id: 'wf-legacy-run',
      name: '端到端测试流',
      variables: [{ name: 'folder', label: '目录', defaultValue: '归档' }],
      steps: [
        { id: 's1', type: 'cua', title: '采集页面', enabled: true, targetApp: 'Chrome', goal: '抓取 {{input}}', verifyScreenshot: true },
        { id: 's2', type: 'confirm', title: '人工放行', enabled: true, confirmPrompt: '核对 {{prev}}', showScreenshot: true },
        { id: 's3', type: 'agent', title: '生成摘要', enabled: true, prompt: '整理：\n{{prev}}' },
        {
          id: 's4',
          type: 'app-action',
          title: '写入随记',
          enabled: true,
          appId: 'knowledge-studio',
          action: 'saveNote',
          paramsJson: JSON.stringify({ folder: '{{folder}}', content: '{{prev}}' }),
        },
      ],
    }

    let approvedOnce = false
    const ctrl = startWorkflowRun({
      workflow: wf,
      trigger: 'manual',
      inputValues: { input: '仪表盘指标' },
      bridge: {
        async createSession(opts) {
          sessionCreates.push(opts)
          return { sessionId: 'sess-mock-1' }
        },
        async askSession(sessionId, prompt) {
          sessionAsks.push({ sessionId, prompt })
          if (sessionAsks.length === 1) return { replyText: '采集到关键指标：DAU +18%' }
          return { replyText: '最终简报：DAU +18%（已含人工备注）' }
        },
        async cancelSession() {},
        async captureScreen() {
          return { ok: true, dataUrl: 'data:image/png;base64,AAAA', savedPath: '/tmp/verify.png' }
        },
        async invokeCapability(appId, action, input) {
          capInvokes.push({ appId, action, input })
          return { ok: true, result: { saved: true, path: '归档/report.md' }, durationMs: 12 }
        },
      },
      onLiveSnapshot(snap) {
        if (snap.status === 'awaiting_confirm' && !approvedOnce) {
          approvedOnce = true
          assert.equal(snap.pendingConfirm.stepId, 's2')
          assert.equal(snap.pendingConfirm.screenshotDataUrl, 'data:image/png;base64,AAAA')
          queueMicrotask(() => ctrl.approve('重点突出增长原因'))
        }
      },
    })

    const result = await ctrl.promise
    assert.equal(result.status, 'completed')
    assert.equal(sessionCreates.length, 1)
    assert.equal(sessionCreates[0].hidden, true)
    assert.match(sessionAsks[1].prompt, /重点突出增长原因/)
    assert.deepEqual(capInvokes[0], {
      appId: 'knowledge-studio',
      action: 'saveNote',
      input: { folder: '归档', content: '最终简报：DAU +18%（已含人工备注）' },
    })
  })

  it('supports takeover/pause -> resume, confirm reject, and abort cleanly', async () => {
    const wf = {
      id: 'wf-takeover',
      name: '接管与拒绝测试',
      steps: [
        { id: 's1', type: 'app-action', title: '第一步', enabled: true, appId: 'a', action: 'b', paramsJson: '{}' },
        { id: 's2', type: 'confirm', title: '审批断点', enabled: true, confirmPrompt: '确认？' },
      ],
    }

    const seenStatuses = []
    let tookOver = false
    const ctrl = startWorkflowRun({
      workflow: wf,
      trigger: 'manual',
      bridge: {
        async createSession() { return { sessionId: 's' } },
        async askSession() { return { replyText: '' } },
        async cancelSession() {},
        async invokeCapability() {
          ctrl.takeover()
          return { ok: true, result: { step1: 'ok' } }
        },
      },
      onLiveSnapshot(snap) {
        seenStatuses.push(snap.status)
        if (snap.status === 'takeover' && !tookOver) {
          tookOver = true
          setTimeout(() => ctrl.resume(), 15)
        } else if (snap.status === 'awaiting_confirm') {
          queueMicrotask(() => ctrl.reject('人工复核发现数据异常'))
        }
      },
    })

    const res = await ctrl.promise
    assert.ok(seenStatuses.includes('takeover'))
    assert.equal(res.status, 'failed')
    assert.match(res.error, /人工复核发现数据异常/)

    // Abort while waiting confirm
    const ctrlAbort = startWorkflowRun({
      workflow: {
        id: 'wf-abort',
        name: '中断测试',
        steps: [{ id: 's1', type: 'confirm', title: '确认', enabled: true }],
      },
      trigger: 'manual',
      bridge: {
        async createSession() { return { sessionId: 's' } },
        async askSession() { return { replyText: '' } },
        async cancelSession() {},
        async invokeCapability() { return { ok: true } },
      },
      onLiveSnapshot(snap) {
        if (snap.status === 'awaiting_confirm') queueMicrotask(() => ctrlAbort.abort())
      },
    })
    assert.equal((await ctrlAbort.promise).status, 'cancelled')
  })

  it('executes CSV batch loop, records per-row failure, and retries ONLY failed rows cleanly', async () => {
    const invokedNames = []
    let failSecondRow = true

    const wf = {
      id: 'wf-batch',
      name: '批量填表测试',
      batch: { enabled: true, csvText: '姓名,金额\n甲,100\n乙,200\n丙,300' },
      steps: [
        {
          id: 'b1',
          type: 'app-action',
          title: '提交一行',
          enabled: true,
          appId: 'mock-erp',
          action: 'submitRow',
          paramsJson: JSON.stringify({ name: '{{row.姓名}}', amount: '{{row.金额}}' }),
        },
      ],
    }

    const bridge = {
      async createSession() { return { sessionId: 's' } },
      async askSession() { return { replyText: '' } },
      async cancelSession() {},
      async invokeCapability(_appId, _action, input) {
        invokedNames.push(input.name)
        if (input.name === '乙' && failSecondRow) {
          return { ok: false, error: '表单校验超时' }
        }
        return { ok: true, result: { submitted: input.name } }
      },
    }

    const first = await startWorkflowRun({ workflow: wf, trigger: 'manual', bridge }).promise
    assert.equal(first.status, 'failed')
    assert.deepEqual(invokedNames, ['甲', '乙', '丙'])
    assert.deepEqual(first.batchRows.map((r) => r.status), ['done', 'failed', 'done'])

    invokedNames.length = 0
    failSecondRow = false
    const retry = await startWorkflowRun({
      workflow: wf,
      trigger: 'retry-failed',
      retryFailedOnly: true,
      previousBatchRows: first.batchRows,
      bridge,
    }).promise

    assert.equal(retry.status, 'completed')
    assert.deepEqual(invokedNames, ['乙'])
    assert.deepEqual(retry.batchRows.map((r) => r.status), ['done', 'done', 'done'])
  })

  it('isolates CSV batch sessions per row, deletes completed row sessions, and honors maxParallelNodes & confirmBeforeCua settings', async () => {
    const createdSessions = []
    const deletedSessions = []
    const askSessions = []

    const batchWf = {
      id: 'wf-batch-clean-sessions',
      name: '批量隔离会话测试',
      batch: { enabled: true, csvText: '客户\n甲公司\n乙公司\n丙公司' },
      steps: [
        { id: 'a1', type: 'agent', title: '处理客户', enabled: true, prompt: '处理 {{row.客户}}' },
        { id: 'a2', type: 'agent', title: '生成回执', enabled: true, prompt: '总结 {{prev}}' },
      ],
    }

    let seq = 0
    const batchRes = await startWorkflowRun({
      workflow: batchWf,
      trigger: 'manual',
      bridge: {
        async createSession(opts) {
          seq += 1
          const sessionId = `row-sess-${seq}`
          createdSessions.push({ sessionId, ...opts })
          return { sessionId }
        },
        async askSession(sessionId, prompt) {
          askSessions.push({ sessionId, prompt })
          return { replyText: `ok:${sessionId}` }
        },
        async cancelSession() {},
        async deleteSession(sessionId) {
          deletedSessions.push(sessionId)
        },
        async invokeCapability() {
          return { ok: true }
        },
      },
    }).promise

    assert.equal(batchRes.status, 'completed')
    assert.equal(createdSessions.length, 3, 'each CSV batch row must get its own clean session')
    assert.match(createdSessions[0].scopeKey, /:row:0$/)
    assert.match(createdSessions[1].scopeKey, /:row:1$/)
    assert.match(createdSessions[2].scopeKey, /:row:2$/)
    assert.deepEqual(deletedSessions, ['row-sess-1', 'row-sess-2', 'row-sess-3'])
    // Steps within the same row still share that row's session
    assert.equal(askSessions[0].sessionId, 'row-sess-1')
    assert.equal(askSessions[1].sessionId, 'row-sess-1')
    assert.equal(askSessions[2].sessionId, 'row-sess-2')
    assert.equal(askSessions[4].sessionId, 'row-sess-3')

    // Verify `maxParallelNodes: 1` caps parallel branches cleanly
    let activeNow = 0
    let maxSeen = 0
    const parWf = {
      id: 'wf-max-par-1',
      name: '并行上限测试',
      nodes: [
        { id: 'trigger', kind: 'trigger', title: '入口', enabled: true },
        { id: 'b1', kind: 'app-action', title: 'B1', enabled: true, appId: 'm', action: 'x', paramsJson: '{}' },
        { id: 'b2', kind: 'app-action', title: 'B2', enabled: true, appId: 'm', action: 'y', paramsJson: '{}' },
      ],
      edges: [
        { id: 'e1', from: 'trigger', to: 'b1' },
        { id: 'e2', from: 'trigger', to: 'b2' },
      ],
    }
    const parRes = await startWorkflowRun({
      workflow: parWf,
      trigger: 'manual',
      settings: { maxParallelNodes: 1 },
      bridge: {
        async createSession() { return { sessionId: 's' } },
        async askSession() { return { replyText: '' } },
        async cancelSession() {},
        async invokeCapability() {
          activeNow += 1
          if (activeNow > maxSeen) maxSeen = activeNow
          await new Promise((r) => setTimeout(r, 20))
          activeNow -= 1
          return { ok: true, result: 'ok' }
        },
      },
    }).promise
    assert.equal(parRes.status, 'completed')
    assert.equal(maxSeen, 1, 'maxParallelNodes: 1 must cap concurrent branch execution to 1')

    // Verify `confirmBeforeCua: true` pauses before CUA node
    let sawCuaConfirm = false
    const cuaCtrl = startWorkflowRun({
      workflow: {
        id: 'wf-cua-confirm',
        name: 'CUA 前确认测试',
        steps: [{ id: 'c1', type: 'cua', title: '点击提交', enabled: true, targetApp: 'Chrome', goal: '点击确认' }],
      },
      trigger: 'manual',
      settings: { confirmBeforeCua: true },
      bridge: {
        async createSession() { return { sessionId: 'cua-s1' } },
        async askSession() { return { replyText: 'cua done' } },
        async cancelSession() {},
        async invokeCapability() { return { ok: true } },
      },
      onLiveSnapshot(snap) {
        if (snap.status === 'awaiting_confirm' && !sawCuaConfirm) {
          sawCuaConfirm = true
          queueMicrotask(() => cuaCtrl.approve())
        }
      },
    })
    const cuaRes = await cuaCtrl.promise
    assert.equal(sawCuaConfirm, true)
    assert.equal(cuaRes.status, 'completed')

    // Verify retention pruning helper
    const nowMs = Date.parse('2026-06-20T00:00:00Z')
    const pruned = pruneRunHistoryByRetentionDays(
      [
        { id: 'new', workflowId: 'w', workflowName: 'w', status: 'completed', trigger: 'manual', inputValues: {}, startedAt: '2026-06-15T00:00:00Z', steps: [] },
        { id: 'old', workflowId: 'w', workflowName: 'w', status: 'completed', trigger: 'manual', inputValues: {}, startedAt: '2026-05-01T00:00:00Z', steps: [] },
      ],
      14,
      nowMs,
    )
    assert.deepEqual(pruned.map((r) => r.id), ['new'])

    // Verify LLM/Agent prompt capping & non-duplication of {{prev}} in CUA nodes
    const hugeUpstream = 'A'.repeat(20_000) + 'TAIL_MARKER'
    const capped = capPromptText(hugeUpstream, 4000)
    assert.ok(capped.length <= 4100)
    assert.ok(capped.includes('TAIL_MARKER'), 'head+tail cap should preserve tail marker')

    const wfMock = ensureWorkflowDag({ id: 'cap-test', name: '上下文限制测试', nodes: [], edges: [] })
    const agentPrompt = buildNodePrompt(
      { id: 'n1', kind: 'agent', title: '汇总', enabled: true, prompt: '请分析：\n{{prev}}' },
      wfMock,
      { prev: 'X'.repeat(50_000) },
    )
    assert.ok(agentPrompt.length <= 24_200, `agent prompt should be bounded, got ${agentPrompt.length}`)

    const cuaPrompt = buildNodePrompt(
      { id: 'n2', kind: 'cua', title: '填写', enabled: true, targetApp: 'Chrome', goal: '填表：\n{{prev}}' },
      wfMock,
      { prev: 'UNIQUE_PREV_CONTENT' },
    )
    assert.equal(
      cuaPrompt.split('UNIQUE_PREV_CONTENT').length - 1,
      1,
      'CUA prompt should not duplicate {{prev}} when goal already interpolates it',
    )

    // Verify storage & localStorage cache sanitization caps outputs and strips base64 from local cache
    const hugeRun = {
      id: 'run-huge',
      workflowId: 'w',
      workflowName: 'w',
      status: 'completed',
      trigger: 'manual',
      inputValues: {},
      startedAt: '2026-06-15T00:00:00Z',
      finalOutput: 'F'.repeat(60_000),
      steps: [
        {
          stepId: 's1',
          stepTitle: 'S1',
          stepType: 'cua',
          status: 'done',
          output: 'O'.repeat(30_000),
          screenshotDataUrl: 'data:image/png;base64,' + 'Z'.repeat(250_000),
          screenshotPath: '/tmp/shot.png',
        },
      ],
    }
    const diskClean = sanitizeRunForStorage(hugeRun)
    assert.ok(diskClean.finalOutput.length < 49_000)
    assert.ok(diskClean.steps[0].output.length < 25_000)
    assert.equal(diskClean.steps[0].screenshotDataUrl, undefined)
    assert.equal(diskClean.steps[0].screenshotPath, '/tmp/shot.png')

    const localClean = sanitizeRunForLocalCache({
      ...hugeRun,
      steps: [{ ...hugeRun.steps[0], screenshotDataUrl: 'data:image/png;base64,SMALL' }],
    })
    assert.equal(localClean.steps[0].screenshotDataUrl, undefined, 'localStorage cache must strip all base64 screenshots')
    assert.ok(localClean.steps[0].output.length <= 2_010)
    assert.ok(localClean.finalOutput.length <= 4_010)

    // Verify single-run hidden PTC sessions are cleaned up on completion so they never leak
    const singleDeleted = []
    const singleRunRes = await startWorkflowRun({
      workflow: {
        id: 'wf-single-cleanup',
        name: '单次运行会话清理测试',
        steps: [{ id: 's1', type: 'agent', title: '执行', enabled: true, prompt: 'test' }],
      },
      trigger: 'manual',
      bridge: {
        async createSession() { return { sessionId: 'single-ephem-1' } },
        async askSession() { return { replyText: 'done' } },
        async cancelSession() {},
        async deleteSession(sid) { singleDeleted.push(sid) },
        async invokeCapability() { return { ok: true } },
      },
    }).promise
    assert.equal(singleRunRes.status, 'completed')
    assert.deepEqual(singleDeleted, ['single-ephem-1'], 'single-run hidden PTC session must be deleted after run settles')

    // Verify sendFloatingCommand returns a command with a single reusable id for cross-channel dedup
    const hudCmd = sendFloatingCommand('pause', { id: 'cmd-fixed-1' })
    assert.equal(hudCmd.id, 'cmd-fixed-1')
    assert.equal(hudCmd.action, 'pause')
  })

  it('executes pure-LLM agent nodes (toolsHint: []) via Tier-1 llmStream with zero session creation and auto-passes upstream {{prev}}', async () => {
    let sessionsCreated = 0
    let llmCalls = []
    const streamedEvents = []

    const wf = {
      id: 'wf-direct-llm',
      name: '极速直连 LLM 步骤测试',
      nodes: [
        { id: 'trigger', kind: 'trigger', title: '起点', enabled: true },
        { id: 's1', kind: 'app-action', title: '拉取数据', enabled: true, appId: 'mock', action: 'get', paramsJson: '{}' },
        { id: 's2', kind: 'agent', title: '总结要点', enabled: true, toolsHint: [], prompt: '请用三句话总结。' },
      ],
      edges: [
        { id: 'e1', from: 'trigger', to: 's1' },
        { id: 'e2', from: 's1', to: 's2' },
      ],
    }

    assert.equal(shouldUseDirectLlmForNode(wf.nodes[2]), true)
    assert.equal(shouldUseDirectLlmForNode({ id: 'x', kind: 'agent', title: 't', enabled: true, toolsHint: ['Shell'] }), false)

    const res = await startWorkflowRun({
      workflow: wf,
      trigger: 'manual',
      bridge: {
        async createSession() {
          sessionsCreated += 1
          return { sessionId: 'should-not-create' }
        },
        async askSession() {
          throw new Error('should not call askSession for toolsHint: []')
        },
        async cancelSession() {},
        async invokeCapability() {
          return { ok: true, result: '原始指标：收入增长 32%' }
        },
        async llmStream(opts) {
          llmCalls.push(opts)
          opts.onDelta?.('第一句：')
          opts.onDelta?.('收入增长 32%。')
          return { text: '第一句：收入增长 32%。' }
        },
      },
      onAgentEvent(ev) {
        streamedEvents.push(ev)
      },
    }).promise

    assert.equal(res.status, 'completed')
    assert.equal(sessionsCreated, 0, 'pure-LLM agent step must NOT create a heavy PTC session')
    assert.equal(llmCalls.length, 1)
    assert.match(llmCalls[0].prompt, /原始指标：收入增长 32%/, 'upstream output must be auto-injected when prompt omits {{prev}}')
    assert.equal(streamedEvents.length, 2)
    assert.equal(res.finalOutput, '第一句：收入增长 32%。')
  })
})

describe('Headless handler: handlers/list-workflows.mjs', () => {
  let tempDir

  before(() => {
    tempDir = mkdtempSync(join(tmpdir(), 'flow-pilot-handler-test-'))
  })

  after(() => {
    if (tempDir) rmSync(tempDir, { recursive: true, force: true })
  })

  it('falls back to 4 starter workflows when data/workflows.json does not exist', async () => {
    const emptyAppDir = join(tempDir, 'empty-app')
    mkdirSync(emptyAppDir, { recursive: true })

    const { code, parsed } = await invokeHandler(LIST_HANDLER, {
      appId: 'flow-pilot',
      appDir: emptyAppDir,
      action: 'listWorkflows',
      input: {},
    })

    assert.equal(code, 0)
    assert.equal(parsed.ok, true)
    assert.equal(parsed.result.source, 'starter-defaults')
    assert.equal(parsed.result.total, 4)
    assert.equal(parsed.result.workflows.length, 4)
  })

  it('reads saved DAG and legacy workflows.json and filters by query, category, and limit', async () => {
    const savedAppDir = join(tempDir, 'saved-app')
    mkdirSync(join(savedAppDir, 'data'), { recursive: true })
    writeFileSync(
      join(savedAppDir, 'data', 'workflows.json'),
      JSON.stringify([
        {
          id: 'wf-dag',
          name: '飞书并行巡检',
          description: '多分支巡检审批与日程',
          category: 'monitor',
          nodes: [
            { id: 'trigger', kind: 'trigger', title: '触发', enabled: true },
            { id: 'n1', kind: 'cua', title: '打开飞书', enabled: true },
            { id: 'n2', kind: 'agent', title: '整理', enabled: true },
          ],
          batch: { enabled: false },
          schedule: { enabled: true, cron: '0 10 * * 1-5' },
          updatedAt: '2026-03-01T00:00:00Z',
        },
        {
          id: 'wf-legacy',
          name: '发票表格批量录入',
          description: 'CSV 批量录入财务系统',
          category: 'batch',
          steps: [
            { id: '1', type: 'cua', title: '填表', enabled: true },
            { id: '2', type: 'confirm', title: '核对', enabled: true },
          ],
          batch: { enabled: true },
          schedule: { enabled: false, cron: '' },
          updatedAt: '2026-03-02T00:00:00Z',
        },
      ]),
      'utf8',
    )

    const resQuery = await invokeHandler(LIST_HANDLER, {
      appId: 'flow-pilot',
      appDir: savedAppDir,
      action: 'listWorkflows',
      input: { query: '飞书' },
    })
    assert.equal(resQuery.code, 0)
    assert.equal(resQuery.parsed.ok, true)
    assert.equal(resQuery.parsed.result.total, 1)
    assert.equal(resQuery.parsed.result.workflows[0].id, 'wf-dag')
    assert.equal(resQuery.parsed.result.workflows[0].stepCount, 2)
    assert.equal(resQuery.parsed.result.workflows[0].hasCua, true)

    const resCat = await invokeHandler(LIST_HANDLER, {
      appId: 'flow-pilot',
      appDir: savedAppDir,
      action: 'listWorkflows',
      input: { category: 'batch', limit: 1 },
    })
    assert.equal(resCat.parsed.ok, true)
    assert.equal(resCat.parsed.result.workflows[0].id, 'wf-legacy')
    assert.equal(resCat.parsed.result.workflows[0].hasBatch, true)
    assert.equal(resCat.parsed.result.workflows[0].stepCount, 2)
  })
})
