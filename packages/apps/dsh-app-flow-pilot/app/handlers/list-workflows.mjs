#!/usr/bin/env node
/**
 * Headless capability handler for 智流 (`app.flow-pilot/listWorkflows`).
 *
 * Protocol:
 *   - Reads a single JSON payload from stdin:
 *     `{ appId, appDir, action, input: { query?, category?, limit? } }`
 *   - Reads `<appDir>/data/workflows.json` if present (supporting both DAG `nodes[]`
 *     and legacy linear `steps[]`), otherwise returns the curated built-in starter
 *     workflows so other apps/agents can discover workflows before first UI launch.
 *   - Writes `{ ok: true, result: { workflows, total, source } }` to stdout.
 */
import { existsSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const STARTER_FALLBACK_WORKFLOWS = [
  {
    id: 'starter-daily-briefing',
    name: '跨源信息并行巡检与每日简报',
    description:
      '并行通过 CUA 巡检浏览器看板与飞书动态、调用「论文阅读」发现今日热门论文，汇总提炼每日行动简报并归档至「随记」。',
    category: 'monitor',
    nodes: [
      { id: 'trigger', kind: 'trigger', title: '每日定时 / 手动触发', enabled: true },
      { id: 'n-cua', kind: 'cua', title: 'CUA 巡检看板与飞书未读', enabled: true },
      { id: 'n-papers', kind: 'app-action', title: '发现今日热门论文', appId: 'paper-reader', action: 'discoverPapers', enabled: true },
      { id: 'n-merge', kind: 'merge', title: '汇聚并行巡检结果', enabled: true },
      { id: 'n-agent', kind: 'agent', title: '提炼每日变化与行动清单', enabled: true },
      { id: 'n-save', kind: 'app-action', title: '保存每日简报至随记', appId: 'knowledge-studio', action: 'saveNote', enabled: true },
    ],
    batch: { enabled: false },
    schedule: { enabled: false, cron: '0 9 * * *' },
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'starter-downloads-tidy',
    name: '下载目录智能整理与归档报告',
    description:
      '扫描 ~/Downloads 杂乱文件并提出按类型与日期分类的归档计划，经人工确认断点审批后安全移动重命名，并将整理报告存入「随记」。',
    category: 'files',
    nodes: [
      { id: 'trigger', kind: 'trigger', title: '手动触发', enabled: true },
      { id: 's1', kind: 'agent', title: '扫描下载目录并拟定分类方案', enabled: true },
      { id: 's2', kind: 'confirm', title: '审批文件归档计划', enabled: true },
      { id: 's3', kind: 'agent', title: '执行文件移动与重命名', enabled: true },
      { id: 's4', kind: 'app-action', title: '将归档报告存入随记', appId: 'knowledge-studio', action: 'saveNote', enabled: true },
    ],
    batch: { enabled: false },
    schedule: { enabled: false, cron: '30 17 * * 5' },
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'starter-batch-form-fill',
    name: '表格/清单逐行自动填报外部表单',
    description:
      '读取 CSV/表格清单，逐行驱动 CUA 在外部 Mac 或网页表单中填写字段，提交前触发人工确认断点，并记录逐行成功/失败状态，支持一键重试失败行。',
    category: 'batch',
    nodes: [
      { id: 'trigger', kind: 'trigger', title: 'CSV 表格逐行触发', enabled: true },
      { id: 's1', kind: 'cua', title: '按当前行数据填写外部表单', enabled: true },
      { id: 's2', kind: 'confirm', title: '提交前核对当前行表单', enabled: true },
      { id: 's3', kind: 'cua', title: '确认提交并校验回执', enabled: true },
    ],
    batch: { enabled: true },
    schedule: { enabled: false, cron: '' },
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'starter-screenshot-dispatch',
    name: '截图/素材并行解析与跨软件流转',
    description:
      '接收来自「智能截图」或本地的截图与指令，并行执行视觉结构化提取与随记历史检索，随后按需通过 CUA 分发并沉淀到「随记」。',
    category: 'capture',
    nodes: [
      { id: 'trigger', kind: 'trigger', title: '截图 / 素材输入', enabled: true },
      { id: 'c1', kind: 'agent', title: '视觉识别与结构化信息提取', enabled: true },
      { id: 'c2', kind: 'app-action', title: '检索随记相关历史笔记', appId: 'knowledge-studio', action: 'searchNotes', enabled: true },
      { id: 'c3', kind: 'merge', title: '合并视觉提取与背景知识', enabled: true },
      { id: 'c4', kind: 'cua', title: '按需跨软件流转/填写素材', enabled: true },
      { id: 'c5', kind: 'app-action', title: '沉淀素材记录到随记', appId: 'knowledge-studio', action: 'saveNote', enabled: true },
    ],
    batch: { enabled: false },
    schedule: { enabled: false, cron: '' },
    updatedAt: '2026-01-01T00:00:00.000Z',
  },
]

function readStdin() {
  return new Promise((resolvePromise, rejectPromise) => {
    const chunks = []
    process.stdin.on('data', (chunk) => chunks.push(chunk))
    process.stdin.on('end', () => resolvePromise(Buffer.concat(chunks).toString('utf8')))
    process.stdin.on('error', rejectPromise)
  })
}

function extractExecutableItems(wf) {
  if (Array.isArray(wf?.nodes) && wf.nodes.length > 0) {
    return wf.nodes
      .filter((n) => n && n.enabled !== false && n.kind !== 'trigger')
      .map((n) => ({ ...n, type: n.kind || n.type }))
  }
  const steps = Array.isArray(wf?.steps) ? wf.steps : []
  return steps.filter((s) => s && s.enabled !== false)
}

function summarizeWorkflow(wf) {
  const items = extractExecutableItems(wf)
  const rawDesc = String(wf?.description || '').replace(/\s+/g, ' ').trim()
  const description = rawDesc.length > 240 ? `${rawDesc.slice(0, 239)}…` : rawDesc
  return {
    id: String(wf?.id || ''),
    name: String(wf?.name || '未命名工作流'),
    description,
    category: String(wf?.category || 'custom'),
    stepCount: items.length,
    hasCua: items.some((s) => s?.type === 'cua'),
    hasBatch: Boolean(wf?.batch?.enabled),
    scheduleEnabled: Boolean(wf?.schedule?.enabled),
    scheduleCron: typeof wf?.schedule?.cron === 'string' ? wf.schedule.cron : '',
    updatedAt: typeof wf?.updatedAt === 'string' ? wf.updatedAt : '',
  }
}

async function main() {
  const rawStdin = (await readStdin()).trim()
  const payload = rawStdin ? JSON.parse(rawStdin) : {}
  const input = payload && typeof payload.input === 'object' && payload.input !== null ? payload.input : {}

  const query = typeof input.query === 'string' ? input.query.trim().toLowerCase() : ''
  const category = typeof input.category === 'string' ? input.category.trim().toLowerCase() : ''
  const rawLimit = typeof input.limit === 'number' && Number.isFinite(input.limit) ? Math.floor(input.limit) : 50
  const limit = Math.max(1, Math.min(100, rawLimit))

  const baseDir = typeof payload.appDir === 'string' && payload.appDir.trim() ? resolve(payload.appDir.trim()) : process.cwd()
  const dataPath = join(baseDir, 'data', 'workflows.json')

  let rawList = null
  let source = 'starter-defaults'

  if (existsSync(dataPath)) {
    try {
      const parsed = JSON.parse(readFileSync(dataPath, 'utf8'))
      if (Array.isArray(parsed)) {
        rawList = parsed
        source = dataPath
      } else if (parsed && Array.isArray(parsed.workflows)) {
        rawList = parsed.workflows
        source = dataPath
      }
    } catch {
      rawList = null
    }
  }

  const workflowsPool = Array.isArray(rawList) && rawList.length > 0 ? rawList : STARTER_FALLBACK_WORKFLOWS

  const filtered = workflowsPool.filter((wf) => {
    if (!wf || typeof wf !== 'object' || !wf.id) return false
    if (category && String(wf.category || 'custom').toLowerCase() !== category) {
      return false
    }
    if (query) {
      const items = extractExecutableItems(wf)
      const itemsText = items
        .map((s) => `${s?.title || ''} ${s?.goal || ''} ${s?.prompt || ''} ${s?.action || ''}`)
        .join(' ')
      const haystack = `${wf.id} ${wf.name || ''} ${wf.description || ''} ${wf.category || ''} ${itemsText}`.toLowerCase()
      const tokens = query.split(/[\s,，]+/).filter(Boolean)
      if (!tokens.every((tok) => haystack.includes(tok))) {
        return false
      }
    }
    return true
  })

  const workflows = filtered.slice(0, limit).map(summarizeWorkflow)

  process.stdout.write(
    JSON.stringify({
      ok: true,
      result: {
        workflows,
        total: filtered.length,
        source,
      },
    }),
  )
}

main().catch((err) => {
  const message = err instanceof Error ? err.message : String(err)
  process.stdout.write(JSON.stringify({ ok: false, error: message }))
  process.exitCode = 1
})
