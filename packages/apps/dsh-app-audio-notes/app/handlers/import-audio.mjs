#!/usr/bin/env node
/**
 * Headless capability handler for 听记 (`audio-notes/importAudio`).
 * Silently decodes & transcribes a local audio/video file via the DSH Bridge,
 * persists the full transcript record under `<appDir>/data/records/<id>.json`,
 * updates SQLite FTS5 index, and returns a concise receipt (never dumps full text into context).
 */
import { randomBytes } from 'node:crypto'
import { basename, extname } from 'node:path'
import { saveRecordToDisk, searchTranscriptsInStore } from './_store.mjs'

function readStdin() {
  return new Promise((resolvePromise, rejectPromise) => {
    const chunks = []
    process.stdin.on('data', (chunk) => chunks.push(chunk))
    process.stdin.on('end', () => resolvePromise(Buffer.concat(chunks).toString('utf8')))
    process.stdin.on('error', rejectPromise)
  })
}

async function main() {
  const raw = await readStdin()
  const payload = raw.trim() ? JSON.parse(raw) : {}
  const appId = String(payload.appId || 'audio-notes')
  const appDir = String(payload.appDir || process.cwd())
  const bridgeUrl = String(payload.bridgeUrl || '').replace(/\/+$/, '')
  const appToken = String(payload.appToken || '')
  const input = payload.input && typeof payload.input === 'object' ? payload.input : {}

  const filePath = typeof input.filePath === 'string' ? input.filePath.trim() : ''
  if (!filePath) {
    throw new Error('filePath is required for importAudio.')
  }
  if (!bridgeUrl || !appToken) {
    throw new Error('Bridge credentials unavailable in headless importAudio handler.')
  }

  const recordId = `imp-${Date.now()}-${randomBytes(3).toString('hex')}`
  const resp = await fetch(`${bridgeUrl}/v1/audio/import-transcribe`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${appToken}`,
      'X-DSH-App-Id': appId,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      filePath,
      recordId,
      ...(typeof input.language === 'string' && input.language.trim()
        ? { language: input.language.trim() }
        : {}),
      copyOriginal: true,
    }),
  })

  const data = await resp.json().catch(() => ({}))
  if (!resp.ok || data.ok === false) {
    throw new Error(data.error || `Audio import failed (HTTP ${resp.status})`)
  }

  const rawName = basename(filePath)
  const ext = extname(rawName)
  const fallbackTitle = ext ? rawName.slice(0, -ext.length) : rawName
  const title =
    typeof input.title === 'string' && input.title.trim() ? input.title.trim() : fallbackTitle
  const now = new Date().toISOString()

  const rawSegs = Array.isArray(data.segments) ? data.segments : []
  const segments = rawSegs
    .filter((s) => s && typeof s.text === 'string' && s.text.trim().length > 0)
    .map((s, idx) => ({
      id: `${recordId}-seg-${idx}`,
      startMs: Math.max(0, Math.floor(Number(s.startMs) || 0)),
      endMs: Math.max(0, Math.floor(Number(s.endMs) || 0)),
      track: 'import',
      speakerId: 'speaker',
      speakerName: '说话人',
      rawText: String(s.text).trim(),
      starred: false,
    }))

  const record = {
    version: 1,
    id: recordId,
    title,
    source: 'import',
    originalFileName: rawName,
    relAudioPath: String(data.relAudioPath || ''),
    durationMs: Math.max(0, Math.floor(Number(data.durationMs) || 0)),
    createdAt: now,
    updatedAt: now,
    starred: false,
    tags: Array.isArray(input.tags)
      ? input.tags.filter((t) => typeof t === 'string' && t.trim()).map((t) => t.trim())
      : ['导入音视频'],
    speakers: {
      speaker: { id: 'speaker', name: '说话人', track: 'import' },
    },
    segments,
    bookmarks: [],
    activeTemplate: 'general',
    summaries: {},
    qaHistory: [],
  }

  saveRecordToDisk(appDir, record)
  // Trigger incremental SQLite FTS5 sync
  await searchTranscriptsInStore(appDir, { query: '', limit: 1 }).catch(() => {})

  const fullText = segments.map((s) => s.rawText).join(' ')
  const excerpt = fullText.length > 260 ? `${fullText.slice(0, 260)}…` : fullText

  process.stdout.write(
    JSON.stringify({
      ok: true,
      result: {
        imported: true,
        id: recordId,
        title,
        durationMs: record.durationMs,
        segmentCount: segments.length,
        excerpt,
        audioPath: String(data.audioPath || ''),
      },
    }) + '\n',
  )
}

main().catch((err) => {
  process.stdout.write(
    JSON.stringify({ ok: false, error: err instanceof Error ? err.message : String(err) }) + '\n',
  )
  process.exitCode = 1
})
