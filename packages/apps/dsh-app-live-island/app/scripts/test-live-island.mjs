/**
 * Comprehensive unit test suite for 执行悬浮窗 (`live-island`).
 * Covers:
 *   - Dynamic multi-concurrent-session compact sizing + peek + expanded dimensions
 *   - Human-readable session title sanitization (never exposes raw `session-xxxx`)
 *   - `recentWorkspaces` extraction & deduplication
 *   - Timeline parsing & leaf task progress computation
 *   - Multi-session aggregation & hidden session filtering
 *   - Timeline delta detection (attention, task-done, step-active, session-done)
 *   - 3-state Dynamic Island state machine (10s auto-collapse + hover-pause/resume)
 *   - Composer target routing (`new` -> `delegateSession` with `cwd` + `model`, `session` -> `promptSession`)
 *   - Floating-only `app.json` v2 manifest validation
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

import {
  DEFAULT_AUTO_COLLAPSE_MS,
  MAX_CLIPBOARD_ATTACHMENT_CHARS,
  MAX_COMPOSER_ATTACHMENTS,
  MAX_CONTEXT_SUMMARY_CHARS,
  aggregateSummary,
  computePeekRemainingMs,
  computeSessionTaskStats,
  createIslandState,
  detectTimelineDelta,
  extractRecentWorkspaces,
  filterSessions,
  formatCompactStatusLine,
  getIslandDimensions,
  islandReducer,
  normalizeLiveSessionsResponse,
  resolveComposerDispatch,
  resolveHumanSessionTitle,
} from '../src/island-state.ts'

const APP_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')

function makeTimeline(tasks, title = '执行计划') {
  return {
    trees: [{ id: 'tree-1', title, tasks }],
    activeTreeId: 'tree-1',
    error: null,
  }
}

function makeRawSession(overrides = {}) {
  return {
    id: overrides.id ?? 'sess-1',
    title: overrides.title ?? '重构核心模块',
    cwd: overrides.cwd ?? '/Users/dev/dsh-app-center',
    running: overrides.running ?? true,
    hidden: overrides.hidden ?? false,
    pendingInput: overrides.pendingInput ?? null,
    updatedAt: overrides.updatedAt ?? '2026-12-27T08:00:00.000Z',
    timeline: overrides.timeline ?? null,
    liveActivity: overrides.liveActivity ?? { phase: 'thinking', activeSubagents: 0, recentActions: [] },
    taskStats: overrides.taskStats ?? null,
  }
}

test('getIslandDimensions computes compact dynamic sizes for idle, single, and 2+ concurrent sessions', () => {
  assert.deepEqual(getIslandDimensions('compact', 0), { width: 252, height: 40 })
  assert.deepEqual(getIslandDimensions('compact', 1), { width: 340, height: 42 })
  assert.deepEqual(getIslandDimensions('compact', 2), { width: 360, height: 44 })
  assert.deepEqual(getIslandDimensions('compact', 6), { width: 360, height: 44 })
  assert.deepEqual(getIslandDimensions('peek', 2), { width: 350, height: 86 })
  assert.deepEqual(getIslandDimensions('expanded', 2), { width: 380, height: 420 })
})

test('resolveHumanSessionTitle never exposes raw session-xxxx IDs', () => {
  const emptyStats = computeSessionTaskStats(null)
  assert.equal(
    resolveHumanSessionTitle({ rawTitle: 'session-a9ff', timeline: null, taskStats: emptyStats, cwd: '/Users/dev/dsh-app-center' }),
    'dsh-app-center 会话',
  )
  assert.equal(
    resolveHumanSessionTitle({ rawTitle: 'session-a9ff', timeline: null, taskStats: emptyStats }),
    'DSH 会话',
  )
  const tl = makeTimeline([{ id: 't1', parent: null, title: '编译 Swift Helper', status: 'active' }], '构建与签名')
  assert.equal(
    resolveHumanSessionTitle({ rawTitle: 'sess_1234abcd', timeline: tl, taskStats: computeSessionTaskStats(tl) }),
    '构建与签名',
  )
  assert.equal(
    resolveHumanSessionTitle({ rawTitle: '论文实验复现', timeline: tl, taskStats: computeSessionTaskStats(tl) }),
    '论文实验复现',
  )
})

test('computeSessionTaskStats computes leaf progress and excludes retired tasks', () => {
  const tl = makeTimeline([
    { id: 'stage-1', parent: null, title: '阶段一：调研', status: 'active' },
    { id: 't1', parent: 'stage-1', title: '阅读架构文档', status: 'done' },
    { id: 't2', parent: 'stage-1', title: '编写实现代码', status: 'active', note: 'editing bridge.ts' },
    { id: 't3', parent: 'stage-1', title: '补充单测', status: 'pending' },
    { id: 't4', parent: 'stage-1', title: '废弃步骤', status: 'retired' },
    { id: 't5', parent: null, title: '卡住的审批步骤', status: 'blocked' },
  ])

  const stats = computeSessionTaskStats(tl)
  assert.equal(stats.total, 4)
  assert.equal(stats.done, 1)
  assert.equal(stats.active, 1)
  assert.equal(stats.pending, 1)
  assert.equal(stats.blocked, 1)
  assert.equal(stats.progressRatio, 0.25)
  assert.equal(stats.activeTaskTitle, '编写实现代码')
  assert.equal(stats.latestDoneTaskTitle, '阅读架构文档')
})

test('normalizeLiveSessionsResponse aggregates visible sessions and deduplicates recentWorkspaces', () => {
  const snapshot = normalizeLiveSessionsResponse({
    ok: true,
    updatedAt: '2026-12-27T08:10:00.000Z',
    recentWorkspaces: [
      { path: '/Users/dev/dsh-app-center', name: 'dsh-app-center' },
      { path: '/Users/dev/notes-vault/', name: 'notes-vault' },
    ],
    sessions: [
      makeRawSession({
        id: 'vis-1',
        title: '论文代码复现',
        cwd: '/Users/dev/dsh-app-center',
        running: true,
        timeline: makeTimeline([
          { id: 'a', parent: null, title: '下载数据集', status: 'done' },
          { id: 'b', parent: null, title: '训练基准模型', status: 'active' },
        ]),
      }),
      makeRawSession({
        id: 'vis-2',
        title: 'CI 修复',
        cwd: '/Users/dev/api-service',
        running: true,
        pendingInput: ['approval'],
        timeline: makeTimeline([
          { id: 'c', parent: null, title: '定位失败测试', status: 'done' },
          { id: 'd', parent: null, title: '执行回归测试', status: 'done' },
        ]),
      }),
      makeRawSession({
        id: 'hid-1',
        title: '后台应用内部会话',
        cwd: '/Users/dev/hidden-only',
        hidden: true,
        running: true,
      }),
    ],
  })

  assert.equal(snapshot.summary.totalSessions, 2)
  assert.equal(snapshot.summary.runningCount, 2)
  assert.equal(snapshot.summary.attentionCount, 1)
  assert.equal(snapshot.summary.totalTasks, 4)
  assert.equal(snapshot.summary.doneTasks, 3)
  assert.equal(formatCompactStatusLine(snapshot.summary), '1 个任务待你确认')
  assert.equal(formatCompactStatusLine(aggregateSummary([])), '空闲 · ⌥⇧I 发指令')

  // recentWorkspaces deduplicates trailing slash and includes visible session cwd, excluding hidden
  assert.deepEqual(
    snapshot.recentWorkspaces.map((w) => w.path),
    ['/Users/dev/dsh-app-center', '/Users/dev/notes-vault', '/Users/dev/api-service'],
  )
  assert.equal(extractRecentWorkspaces(undefined, snapshot.sessions).length, 2)
})

test('filterSessions properly enforces active / visible / all and never treats stopped/blocked historical sessions as active', () => {
  const snapshot = normalizeLiveSessionsResponse({
    sessions: [
      makeRawSession({ id: 's-run', title: '前端构建', running: true, hidden: false, updatedAt: 3000 }),
      makeRawSession({
        id: 's-idle-stale',
        title: '历史遗留任务',
        running: false,
        hidden: false,
        needsAttention: true,
        timeline: makeTimeline([
          { id: 'old-1', parent: null, title: '旧活跃步骤', status: 'active' },
          { id: 'old-2', parent: null, title: '旧阻塞步骤', status: 'blocked' },
        ]),
        updatedAt: 2500,
      }),
      makeRawSession({ id: 's-idle', title: '历史调研报告', running: false, hidden: false, updatedAt: 2000 }),
      makeRawSession({ id: 's-att', title: '部署审批', running: false, hidden: false, pendingInput: ['approval'], updatedAt: 1000 }),
      makeRawSession({ id: 's-hid', title: '后台隐藏会话', running: true, hidden: true, updatedAt: 4000 }),
    ],
  })

  // Stopped historical session with stale active/blocked tasks is NOT active and NOT needsAttention
  const stale = snapshot.sessions.find((s) => s.id === 's-idle-stale')
  assert.equal(stale?.needsAttention, false)
  // Paused session with real pendingInput IS active & needsAttention
  assert.deepEqual(filterSessions(snapshot.sessions, 'active').map((s) => s.id), ['s-att', 's-run'])
  assert.deepEqual(filterSessions(snapshot.sessions, 'visible').map((s) => s.id), ['s-att', 's-run', 's-idle-stale', 's-idle'])
  assert.equal(filterSessions(snapshot.sessions, 'all').length, 5)
  assert.deepEqual(filterSessions(snapshot.sessions, 'visible', '调研').map((s) => s.id), ['s-idle'])
})

test('detectTimelineDelta detects task completion, attention, and completion without false positives', () => {
  const base = normalizeLiveSessionsResponse({
    sessions: [
      makeRawSession({
        id: 's1',
        title: '代码重构',
        running: true,
        timeline: makeTimeline([
          { id: 't1', parent: null, title: '分析依赖', status: 'active' },
          { id: 't2', parent: null, title: '迁移接口', status: 'pending' },
        ]),
      }),
    ],
  }).sessions

  assert.equal(detectTimelineDelta(base, base, 1000), null)

  const stepDone = normalizeLiveSessionsResponse({
    sessions: [
      makeRawSession({
        id: 's1',
        title: '代码重构',
        running: true,
        timeline: makeTimeline([
          { id: 't1', parent: null, title: '分析依赖', status: 'done' },
          { id: 't2', parent: null, title: '迁移接口', status: 'active' },
        ]),
      }),
    ],
  }).sessions

  const doneNotice = detectTimelineDelta(base, stepDone, 2000)
  assert.ok(doneNotice)
  assert.equal(doneNotice.kind, 'task-done')
  assert.equal(doneNotice.headline, '分析依赖')

  const needApproval = normalizeLiveSessionsResponse({
    sessions: [
      makeRawSession({
        id: 's1',
        title: '代码重构',
        running: true,
        pendingInput: ['approval'],
        timeline: makeTimeline([
          { id: 't1', parent: null, title: '分析依赖', status: 'done' },
          { id: 't2', parent: null, title: '迁移接口', status: 'active' },
        ]),
      }),
    ],
  }).sessions

  const attnNotice = detectTimelineDelta(stepDone, needApproval, 3000)
  assert.ok(attnNotice)
  assert.equal(attnNotice.kind, 'attention')
  assert.equal(attnNotice.badge, '待你确认')
})

test('3-state Dynamic Island state machine handles 10s auto-collapse, hover-pause, resume, and expanded lock', () => {
  let state = createIslandState({ nowMs: 0 })
  assert.equal(state.mode, 'compact')
  assert.equal(state.autoCollapseMs, DEFAULT_AUTO_COLLAPSE_MS)

  const notice = {
    id: 'n1',
    sessionId: 's1',
    sessionTitle: '构建插件',
    kind: 'task-done',
    badge: '已完成',
    headline: '编译 TypeScript',
    progressRatio: 0.5,
    doneTasks: 1,
    totalTasks: 2,
    at: 1000,
  }

  state = islandReducer(state, { type: 'DELTA_DETECTED', notice, nowMs: 1000 })
  assert.equal(state.mode, 'peek')
  assert.equal(computePeekRemainingMs(state, 5000), 6000)

  state = islandReducer(state, { type: 'POINTER_ENTER', nowMs: 5000 })
  assert.equal(state.hovered, true)
  state = islandReducer(state, { type: 'TICK', nowMs: 25000 })
  assert.equal(state.mode, 'peek')

  state = islandReducer(state, { type: 'POINTER_LEAVE', nowMs: 25000 })
  state = islandReducer(state, { type: 'TICK', nowMs: 30999 })
  assert.equal(state.mode, 'peek')
  state = islandReducer(state, { type: 'TICK', nowMs: 31000 })
  assert.equal(state.mode, 'compact')

  state = islandReducer(state, { type: 'OPEN_EXPANDED', sessionId: 's1', nowMs: 32000 })
  assert.equal(state.mode, 'expanded')
  state = islandReducer(state, { type: 'DELTA_DETECTED', notice, nowMs: 33000 })
  assert.equal(state.mode, 'expanded')
})

test('resolveComposerDispatch passes selected workspace cwd & model to delegateSession and routes steer/queue', () => {
  const sessions = normalizeLiveSessionsResponse({
    sessions: [makeRawSession({ id: 'sess-live', title: '后端 API 调试', running: true })],
  }).sessions

  const newPlan = resolveComposerDispatch({
    text: '帮我分析今天的代码变更',
    target: { kind: 'new' },
    sessions,
    cwd: '/Users/dev/dsh-app-center',
    model: { provider: 'deepseek', model: 'deepseek-reasoner' },
  })
  assert.ok(newPlan)
  assert.equal(newPlan.action, 'delegate')
  assert.equal(newPlan.cwd, '/Users/dev/dsh-app-center')
  assert.deepEqual(newPlan.model, { provider: 'deepseek', model: 'deepseek-reasoner' })
  assert.equal(newPlan.autoOpen, false)

  const steerPlan = resolveComposerDispatch({
    text: '先跑一下单测',
    target: { kind: 'session', sessionId: 'sess-live', sessionTitle: '后端 API 调试', mode: 'steer' },
    sessions,
  })
  assert.ok(steerPlan)
  assert.equal(steerPlan.action, 'prompt')
  assert.equal(steerPlan.sessionId, 'sess-live')
  assert.equal(steerPlan.mode, 'steer')
})

test('app.json v2 manifest enforces floating-only architecture and zero-TCC constraints', () => {
  const manifest = JSON.parse(readFileSync(join(APP_ROOT, 'app.json'), 'utf8'))
  assert.equal(manifest.schemaVersion, 2)
  assert.equal(manifest.id, 'live-island')
  assert.equal(manifest.name, '执行悬浮窗')
  assert.equal(manifest.displayMode, 'floating')
  assert.equal(manifest.hasMainView, false)
  assert.equal(manifest.runtime.entry, 'ui/floating.html')
  assert.equal(manifest.runtime.floating.enabled, true)
  assert.equal(manifest.runtime.floating.entry, 'ui/floating.html')
  assert.equal(manifest.runtime.floating.width, 252)
  assert.equal(manifest.runtime.floating.height, 40)
  assert.equal(manifest.runtime.floating.mode, 'capsule')
  assert.equal(manifest.runtime.floating.shortcut, 'Alt+Shift+I')

  const actions = manifest.provides?.actions ?? []
  const byName = new Map(actions.map((a) => [a.name, a]))
  assert.ok(byName.has('getProgressSummary'))
  assert.ok(byName.has('showIsland'))
})

test('resolveComposerDispatch bounds huge clipboard text, contextSummary, and attachment count', () => {
  const hugeText = 'L'.repeat(MAX_CLIPBOARD_ATTACHMENT_CHARS + 5000)
  const manyAtts = Array.from({ length: MAX_COMPOSER_ATTACHMENTS + 4 }, (_, idx) => ({
    id: `att-${idx}`,
    kind: 'clipboard-text',
    label: `剪贴板 ${idx}`,
    text: idx === 0 ? hugeText : `snippet-${idx}`,
  }))

  const plan = resolveComposerDispatch({
    text: '分析这些日志',
    target: { kind: 'new' },
    sessions: [],
    attachments: manyAtts,
  })
  assert.ok(plan)
  assert.ok(plan.prompt.includes('已截断'), 'oversized clipboard text must be truncated with notice')
  assert.ok(!plan.prompt.includes('L'.repeat(MAX_CLIPBOARD_ATTACHMENT_CHARS + 100)))
  assert.ok(!plan.prompt.includes(`snippet-${MAX_COMPOSER_ATTACHMENTS}`), 'excess attachments beyond cap must be dropped')
  assert.ok(
    (plan.contextSummary?.length ?? 0) <= MAX_CONTEXT_SUMMARY_CHARS + 4,
    'contextSummary must stay bounded even with large clipboard attachments',
  )
})

test('floating UI guards: hover-release on blur/mouseleave and narrow-panel picker CSS bounds', () => {
  const floatingSrc = readFileSync(join(APP_ROOT, 'src/floating.tsx'), 'utf8')
  const cssSrc = readFileSync(join(APP_ROOT, 'ui/floating.css'), 'utf8')
  assert.ok(floatingSrc.includes("addEventListener('blur'"), 'floating.tsx must clear stuck hover state on window blur')
  assert.ok(floatingSrc.includes("addEventListener('mouseleave'"), 'floating.tsx must clear stuck hover state on document mouseleave')
  assert.ok(cssSrc.includes('.li-picker-trigger:only-child'), 'floating.css should size dual pickers within 380px toolbar without caret clipping')
  assert.ok(cssSrc.includes('flex-wrap: wrap'), 'floating.css should allow sheet header/effort pills to wrap cleanly')
})
