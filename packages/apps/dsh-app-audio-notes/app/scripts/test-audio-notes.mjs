import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import test from 'node:test'
import { fileURLToPath, pathToFileURL } from 'node:url'
import {
  buildRecordIndexEntry,
  formatMmSs,
  saveRecordToDisk,
  searchTranscriptsInStore,
} from '../handlers/_store.mjs'

const APP_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')

function resolveEsbuild() {
  for (const base of [APP_ROOT, resolve(APP_ROOT, '..'), resolve(APP_ROOT, '../../../..')]) {
    const pkg = join(base, 'package.json')
    if (!existsSync(pkg)) continue
    try {
      const req = createRequire(pkg)
      return req(req.resolve('esbuild'))
    } catch {
      // try next
    }
  }
  throw new Error('Could not resolve esbuild for test-audio-notes.mjs')
}

test('formatMmSs formats minutes and hours accurately', () => {
  assert.equal(formatMmSs(0), '00:00')
  assert.equal(formatMmSs(65_000), '01:05')
  assert.equal(formatMmSs(3_661_000), '01:01:01')
})

test('SQLite FTS5 + CJK substring store persists and searches transcripts across records', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'dsh-audio-notes-test-'))
  try {
    const rec1 = {
      version: 1,
      id: 'rec-meeting-1',
      title: 'Q3 架构评审与上线计划',
      source: 'both',
      sourceAppName: '腾讯会议',
      durationMs: 1_820_000,
      createdAt: '2026-12-28T10:00:00.000Z',
      updatedAt: '2026-12-28T10:30:00.000Z',
      starred: true,
      tags: ['架构', '评审'],
      speakers: {
        mic: { id: 'mic', name: '我', track: 'mic' },
        system: { id: 'system', name: '张总监', track: 'system' },
      },
      segments: [
        {
          id: 's1',
          startMs: 12_000,
          endMs: 24_000,
          track: 'mic',
          speakerId: 'mic',
          rawText: '我们采用 CoreAudio Process Tap 来实现系统音频内录，无需屏幕录制权限。',
        },
        {
          id: 's2',
          startMs: 95_000,
          endMs: 112_000,
          track: 'system',
          speakerId: 'system',
          rawText: '下周五前需要把预算审批和灰度方案同步到随记。',
        },
      ],
      bookmarks: [],
      activeTemplate: 'meeting',
      summaries: {
        meeting: { overview: '确定 CoreAudio 内录方案及下周五灰度上线节点。' },
      },
      qaHistory: [],
    }

    const rec2 = {
      version: 1,
      id: 'imp-podcast-2',
      title: 'AI Agent 设计原则播客',
      source: 'import',
      durationMs: 2_400_000,
      createdAt: '2026-12-29T15:00:00.000Z',
      updatedAt: '2026-12-29T15:40:00.000Z',
      starred: false,
      tags: ['播客', 'Agent'],
      speakers: {
        speaker: { id: 'speaker', name: '主持人', track: 'import' },
      },
      segments: [
        {
          id: 'p1',
          startMs: 180_000,
          endMs: 210_000,
          track: 'import',
          speakerId: 'speaker',
          rawText: '单 Loop 架构配合技能渐进披露可以大幅降低上下文膨胀。',
        },
      ],
      bookmarks: [],
      activeTemplate: 'podcast',
      summaries: {},
      qaHistory: [],
    }

    const saved1 = saveRecordToDisk(dir, rec1)
    assert.equal(saved1.entry.segmentCount, 2)
    saveRecordToDisk(dir, rec2)

    // 1. Empty query lists all sorted by createdAt desc
    const all = await searchTranscriptsInStore(dir, { query: '', limit: 10 })
    assert.equal(all.total, 2)
    assert.equal(all.records[0].id, 'imp-podcast-2')
    assert.equal(all.records[1].id, 'rec-meeting-1')

    // 2. CJK substring query matches exact segment with timestamp
    const cjk = await searchTranscriptsInStore(dir, { query: '预算审批', limit: 10 })
    assert.equal(cjk.total, 1)
    assert.equal(cjk.records[0].id, 'rec-meeting-1')
    assert.equal(cjk.records[0].matches[0].startMs, 95_000)
    assert.equal(cjk.records[0].matches[0].speaker, '张总监')

    // 3. Multi-word English FTS5 query
    const en = await searchTranscriptsInStore(dir, { query: 'CoreAudio Tap', limit: 10 })
    assert.equal(en.total, 1)
    assert.equal(en.records[0].id, 'rec-meeting-1')

    // 4. Source filter
    const onlyImport = await searchTranscriptsInStore(dir, { query: '', source: 'import' })
    assert.equal(onlyImport.total, 1)
    assert.equal(onlyImport.records[0].id, 'imp-podcast-2')

    // 5. Headless handler CLI contract test
    const handlerPath = join(APP_ROOT, 'handlers', 'search-transcripts.mjs')
    const proc = spawnSync(process.execPath, [handlerPath], {
      input: JSON.stringify({
        appId: 'audio-notes',
        appDir: dir,
        action: 'searchTranscripts',
        input: { query: '渐进披露', limit: 5 },
      }),
      encoding: 'utf8',
    })
    assert.equal(proc.status, 0, proc.stderr)
    const out = JSON.parse(proc.stdout.trim())
    assert.equal(out.ok, true)
    assert.equal(out.result.total, 1)
    assert.equal(out.result.records[0].id, 'imp-podcast-2')
    assert.equal(buildRecordIndexEntry(rec1).title, 'Q3 架构评审与上线计划')
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test('extractGlobalSearchKeywords extracts meaningful CJK/ASCII terms and normalizeTimestampCitations wraps timestamps', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'dsh-audio-notes-ai-test-'))
  try {
    const esbuild = resolveEsbuild()
    const outfile = join(dir, 'ai-engine.mjs')
    await esbuild.build({
      entryPoints: [join(APP_ROOT, 'src', 'ai-engine.ts')],
      outfile,
      bundle: true,
      format: 'esm',
      platform: 'node',
      target: 'node20',
    })
    const { extractGlobalSearchKeywords, normalizeTimestampCitations } = await import(
      pathToFileURL(outfile).href
    )

    const kws = extractGlobalSearchKeywords('请帮我总结刚才录音里提到的预算审批和CoreAudio方案是什么？')
    assert.ok(kws.length >= 2)
    assert.ok(kws.some((k) => k.includes('预算') || k.includes('审批')))
    assert.ok(kws.some((k) => k.includes('CoreAudio')))

    assert.equal(
      normalizeTimestampCitations('参考 [04:12] 和 [[01:05:30]] 的讨论'),
      '参考 [[04:12]] 和 [[01:05:30]] 的讨论',
    )
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})
