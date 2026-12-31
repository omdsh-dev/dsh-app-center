/**
 * Shared Node.js persistence & SQLite FTS5 full-text index store for 听记 (`audio-notes`).
 *
 * Layout inside `<appDir>/data/`:
 *   - `index.json`         : Lightweight catalog metadata for fast sidebar listing
 *   - `records/<id>.json`  : Full per-record document (segments, refinedText, bookmarks, summaries, qa)
 *   - `audio/<id>.<ext>`   : Durable original/recorded audio files
 *   - `search.db`          : Node 22+ `node:sqlite` (`DatabaseSync` + WAL + FTS5) synced incrementally
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

let cachedSqlite = null
async function loadNodeSqlite() {
  if (cachedSqlite !== null) return cachedSqlite
  try {
    cachedSqlite = await import('node:sqlite')
  } catch {
    cachedSqlite = false
  }
  return cachedSqlite
}

export function getDataDirs(appDir) {
  const dataDir = resolve(appDir, 'data')
  const recordsDir = join(dataDir, 'records')
  const audioDir = join(dataDir, 'audio')
  const indexPath = join(dataDir, 'index.json')
  const dbPath = join(dataDir, 'search.db')
  mkdirSync(recordsDir, { recursive: true })
  mkdirSync(audioDir, { recursive: true })
  return { dataDir, recordsDir, audioDir, indexPath, dbPath }
}

export function formatMmSs(ms) {
  const sec = Math.max(0, Math.floor((Number(ms) || 0) / 1000))
  const h = Math.floor(sec / 3600)
  const m = Math.floor((sec % 3600) / 60)
  const s = sec % 60
  if (h > 0) {
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function buildRecordIndexEntry(record) {
  const segments = Array.isArray(record.segments) ? record.segments : []
  const firstText = segments
    .map((s) => String(s?.refinedText || s?.rawText || '').trim())
    .filter(Boolean)
    .join(' ')
    .slice(0, 180)
  const activeSummary =
    record.summaries && typeof record.summaries === 'object'
      ? record.summaries[record.activeTemplate || 'general'] || Object.values(record.summaries)[0]
      : null
  return {
    id: String(record.id),
    title: String(record.title || '未命名听记'),
    source: String(record.source || 'import'),
    sourceAppName: record.sourceAppName ? String(record.sourceAppName) : undefined,
    durationMs: Math.max(0, Math.floor(Number(record.durationMs) || 0)),
    relAudioPath: record.relAudioPath ? String(record.relAudioPath) : undefined,
    createdAt: String(record.createdAt || new Date().toISOString()),
    updatedAt: String(record.updatedAt || new Date().toISOString()),
    starred: Boolean(record.starred),
    tags: Array.isArray(record.tags) ? record.tags.map(String) : [],
    segmentCount: segments.length,
    summaryPreview:
      typeof activeSummary?.overview === 'string' && activeSummary.overview.trim()
        ? activeSummary.overview.trim().slice(0, 180)
        : firstText,
  }
}

export function readAllRecordsFromDisk(appDir) {
  const { recordsDir } = getDataDirs(appDir)
  if (!existsSync(recordsDir)) return []
  const out = []
  for (const entry of readdirSync(recordsDir, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.json')) continue
    const full = join(recordsDir, entry.name)
    try {
      const parsed = JSON.parse(readFileSync(full, 'utf8'))
      if (parsed && typeof parsed === 'object' && typeof parsed.id === 'string') {
        const st = statSync(full)
        out.push({ record: parsed, mtimeMs: Math.floor(st.mtimeMs) })
      }
    } catch {
      // skip malformed files
    }
  }
  out.sort((a, b) => String(b.record.createdAt || '').localeCompare(String(a.record.createdAt || '')))
  return out
}

export function saveRecordToDisk(appDir, record) {
  const { recordsDir, indexPath } = getDataDirs(appDir)
  const recordPath = join(recordsDir, `${record.id}.json`)
  writeFileSync(recordPath, JSON.stringify(record, null, 2) + '\n', 'utf8')

  let indexItems = []
  if (existsSync(indexPath)) {
    try {
      const raw = JSON.parse(readFileSync(indexPath, 'utf8'))
      if (Array.isArray(raw?.records)) indexItems = raw.records
      else if (Array.isArray(raw)) indexItems = raw
    } catch {
      indexItems = []
    }
  }
  const entry = buildRecordIndexEntry(record)
  const filtered = indexItems.filter((item) => item && item.id !== entry.id)
  filtered.unshift(entry)
  filtered.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')))
  writeFileSync(
    indexPath,
    JSON.stringify({ version: 1, updatedAt: new Date().toISOString(), records: filtered }, null, 2) + '\n',
    'utf8',
  )
  return { recordPath, entry }
}

function makeSnippet(text, query) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim()
  if (!clean) return ''
  const q = String(query || '').trim().toLowerCase()
  if (!q) return clean.slice(0, 140)
  const idx = clean.toLowerCase().indexOf(q)
  if (idx < 0) return clean.slice(0, 140)
  const start = Math.max(0, idx - 36)
  const end = Math.min(clean.length, idx + q.length + 72)
  return `${start > 0 ? '…' : ''}${clean.slice(start, end)}${end < clean.length ? '…' : ''}`
}

async function openAndSyncSqlite(appDir) {
  const sqlite = await loadNodeSqlite()
  if (!sqlite || typeof sqlite.DatabaseSync !== 'function') return null

  const { dbPath } = getDataDirs(appDir)
  const db = new sqlite.DatabaseSync(dbPath)
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA synchronous = NORMAL;
    CREATE TABLE IF NOT EXISTS records (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      source TEXT NOT NULL,
      duration_ms INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      tags_json TEXT NOT NULL DEFAULT '[]',
      summary_text TEXT NOT NULL DEFAULT '',
      file_mtime_ms INTEGER NOT NULL DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS segments (
      id TEXT PRIMARY KEY,
      record_id TEXT NOT NULL,
      start_ms INTEGER NOT NULL DEFAULT 0,
      end_ms INTEGER NOT NULL DEFAULT 0,
      speaker TEXT NOT NULL DEFAULT '',
      raw_text TEXT NOT NULL DEFAULT '',
      refined_text TEXT NOT NULL DEFAULT ''
    );
    CREATE INDEX IF NOT EXISTS idx_segments_record ON segments(record_id, start_ms);
    CREATE VIRTUAL TABLE IF NOT EXISTS segments_fts USING fts5(
      record_id UNINDEXED,
      segment_id UNINDEXED,
      title,
      speaker,
      content,
      tokenize = 'unicode61'
    );
  `)

  const diskRecords = readAllRecordsFromDisk(appDir)
  const diskIds = new Set(diskRecords.map((r) => r.record.id))

  const existingRows = db.prepare('SELECT id, file_mtime_ms FROM records').all()
  const existingMap = new Map(existingRows.map((row) => [String(row.id), Number(row.file_mtime_ms) || 0]))

  const delRec = db.prepare('DELETE FROM records WHERE id = ?')
  const delSeg = db.prepare('DELETE FROM segments WHERE record_id = ?')
  const delFts = db.prepare('DELETE FROM segments_fts WHERE record_id = ?')
  const insRec = db.prepare(`
    INSERT OR REPLACE INTO records
      (id, title, source, duration_ms, created_at, updated_at, tags_json, summary_text, file_mtime_ms)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `)
  const insSeg = db.prepare(`
    INSERT OR REPLACE INTO segments
      (id, record_id, start_ms, end_ms, speaker, raw_text, refined_text)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `)
  const insFts = db.prepare(`
    INSERT INTO segments_fts (record_id, segment_id, title, speaker, content)
    VALUES (?, ?, ?, ?, ?)
  `)

  db.exec('BEGIN')
  try {
    // Remove deleted records
    for (const [id] of existingMap) {
      if (!diskIds.has(id)) {
        delRec.run(id)
        delSeg.run(id)
        delFts.run(id)
      }
    }

    // Upsert new or modified records
    for (const { record, mtimeMs } of diskRecords) {
      if (existingMap.get(record.id) === mtimeMs) continue
      const idxEntry = buildRecordIndexEntry(record)
      const speakerMap =
        record.speakers && typeof record.speakers === 'object' ? record.speakers : {}
      const tags = Array.isArray(record.tags) ? record.tags.map(String) : []

      delSeg.run(record.id)
      delFts.run(record.id)
      insRec.run(
        record.id,
        idxEntry.title,
        idxEntry.source,
        idxEntry.durationMs,
        idxEntry.createdAt,
        idxEntry.updatedAt,
        JSON.stringify(tags),
        idxEntry.summaryPreview || '',
        mtimeMs,
      )

      // Index metadata row for title/tags/summary matching
      insFts.run(
        record.id,
        '__meta__',
        idxEntry.title,
        '',
        [idxEntry.title, tags.join(' '), idxEntry.summaryPreview || ''].filter(Boolean).join(' '),
      )

      const segments = Array.isArray(record.segments) ? record.segments : []
      for (const seg of segments) {
        if (!seg || typeof seg !== 'object') continue
        const segId = String(seg.id || `${record.id}-${seg.startMs || 0}`)
        const spkKey = String(seg.speakerId || seg.track || 'speaker')
        const spkName = String(speakerMap[spkKey]?.name || seg.speakerName || (seg.track === 'mic' ? '我' : seg.track === 'system' ? '对方' : '说话人'))
        const rawText = String(seg.rawText || '')
        const refinedText = String(seg.refinedText || '')
        insSeg.run(
          segId,
          record.id,
          Math.max(0, Math.floor(Number(seg.startMs) || 0)),
          Math.max(0, Math.floor(Number(seg.endMs) || 0)),
          spkName,
          rawText,
          refinedText,
        )
        const searchable = refinedText && refinedText !== rawText ? `${rawText}\n${refinedText}` : rawText
        if (searchable.trim()) {
          insFts.run(record.id, segId, idxEntry.title, spkName, searchable)
        }
      }
    }
    db.exec('COMMIT')
  } catch (err) {
    db.exec('ROLLBACK')
    throw err
  }

  return db
}

export async function searchTranscriptsInStore(appDir, opts = {}) {
  const query = String(opts.query || '').trim()
  const source = String(opts.source || 'all').trim().toLowerCase()
  const limit = Math.max(1, Math.min(50, Number.parseInt(String(opts.limit ?? 10), 10) || 10))

  const db = await openAndSyncSqlite(appDir)
  if (db) {
    try {
      if (!query) {
        const rows =
          source && source !== 'all'
            ? db
                .prepare('SELECT * FROM records WHERE source = ? ORDER BY created_at DESC LIMIT ?')
                .all(source, limit)
            : db.prepare('SELECT * FROM records ORDER BY created_at DESC LIMIT ?').all(limit)
        const totalRow =
          source && source !== 'all'
            ? db.prepare('SELECT COUNT(*) AS c FROM records WHERE source = ?').get(source)
            : db.prepare('SELECT COUNT(*) AS c FROM records').get()
        return {
          records: rows.map((r) => ({
            id: String(r.id),
            title: String(r.title),
            source: String(r.source),
            durationMs: Number(r.duration_ms) || 0,
            createdAt: String(r.created_at),
            tags: JSON.parse(String(r.tags_json || '[]')),
            summary: String(r.summary_text || ''),
            matches: [],
          })),
          total: Number(totalRow?.c) || rows.length,
        }
      }

      // Dual-path search: FTS5 MATCH for ASCII/word phrases + LIKE substring for CJK precision
      const likePattern = `%${query.replace(/[%_]/g, '')}%`
      const matchedRecordIds = new Map() // recordId -> matches[]

      // 1. Substring scan on segments (works accurately for any CJK or ASCII fragment)
      const segRows = db
        .prepare(`
          SELECT s.id AS segment_id, s.record_id, s.start_ms, s.speaker, s.raw_text, s.refined_text, r.source
          FROM segments s
          JOIN records r ON r.id = s.record_id
          WHERE (s.raw_text LIKE ? OR s.refined_text LIKE ? OR s.speaker LIKE ?)
            ${source && source !== 'all' ? 'AND r.source = ?' : ''}
          ORDER BY r.created_at DESC, s.start_ms ASC
          LIMIT 200
        `)
        .all(
          ...(source && source !== 'all'
            ? [likePattern, likePattern, likePattern, source]
            : [likePattern, likePattern, likePattern]),
        )

      for (const row of segRows) {
        const rid = String(row.record_id)
        const list = matchedRecordIds.get(rid) ?? []
        if (list.length < 5) {
          const text = String(row.refined_text || row.raw_text || '')
          list.push({
            segmentId: String(row.segment_id),
            startMs: Number(row.start_ms) || 0,
            speaker: String(row.speaker || ''),
            snippet: makeSnippet(text, query),
          })
          matchedRecordIds.set(rid, list)
        }
      }

      // 2. Also match record title / tags / summary
      const metaRows = db
        .prepare(`
          SELECT id FROM records
          WHERE (title LIKE ? OR tags_json LIKE ? OR summary_text LIKE ?)
            ${source && source !== 'all' ? 'AND source = ?' : ''}
          ORDER BY created_at DESC
          LIMIT 100
        `)
        .all(
          ...(source && source !== 'all'
            ? [likePattern, likePattern, likePattern, source]
            : [likePattern, likePattern, likePattern]),
        )
      for (const row of metaRows) {
        const rid = String(row.id)
        if (!matchedRecordIds.has(rid)) {
          matchedRecordIds.set(rid, [])
        }
      }

      // 3. FTS5 token match for multi-word English/space-separated queries
      const safeFtsTokens = query
        .split(/\s+/)
        .map((tok) => tok.replace(/["'*^()[\]{}:]/g, '').trim())
        .filter((tok) => tok.length >= 2)
      if (safeFtsTokens.length >= 2) {
        const ftsExpr = safeFtsTokens.map((t) => `"${t}"`).join(' AND ')
        try {
          const ftsRows = db
            .prepare(`
              SELECT f.record_id, f.segment_id, f.speaker, f.content, r.source
              FROM segments_fts f
              JOIN records r ON r.id = f.record_id
              WHERE segments_fts MATCH ?
                ${source && source !== 'all' ? 'AND r.source = ?' : ''}
              LIMIT 120
            `)
            .all(...(source && source !== 'all' ? [ftsExpr, source] : [ftsExpr]))
          for (const row of ftsRows) {
            const rid = String(row.record_id)
            const list = matchedRecordIds.get(rid) ?? []
            const segId = String(row.segment_id)
            if (segId !== '__meta__' && list.length < 5 && !list.some((m) => m.segmentId === segId)) {
              const segMeta = db.prepare('SELECT start_ms FROM segments WHERE id = ?').get(segId)
              list.push({
                segmentId: segId,
                startMs: Number(segMeta?.start_ms) || 0,
                speaker: String(row.speaker || ''),
                snippet: makeSnippet(String(row.content || ''), safeFtsTokens[0]),
              })
            }
            matchedRecordIds.set(rid, list)
          }
        } catch {
          // ignore FTS syntax edge cases
        }
      }

      const ids = Array.from(matchedRecordIds.keys())
      const results = []
      const getRec = db.prepare('SELECT * FROM records WHERE id = ?')
      for (const rid of ids) {
        const r = getRec.get(rid)
        if (!r) continue
        results.push({
          id: String(r.id),
          title: String(r.title),
          source: String(r.source),
          durationMs: Number(r.duration_ms) || 0,
          createdAt: String(r.created_at),
          tags: JSON.parse(String(r.tags_json || '[]')),
          summary: String(r.summary_text || ''),
          matches: matchedRecordIds.get(rid) ?? [],
        })
      }
      results.sort((a, b) => {
        if (b.matches.length !== a.matches.length) return b.matches.length - a.matches.length
        return b.createdAt.localeCompare(a.createdAt)
      })
      return {
        records: results.slice(0, limit),
        total: results.length,
      }
    } finally {
      db.close()
    }
  }

  // Fallback pure JS scan if node:sqlite is ever unavailable
  const all = readAllRecordsFromDisk(appDir)
  const qLower = query.toLowerCase()
  const matched = []
  for (const { record } of all) {
    const entry = buildRecordIndexEntry(record)
    if (source && source !== 'all' && entry.source !== source) continue
    const segments = Array.isArray(record.segments) ? record.segments : []
    const hits = []
    if (qLower) {
      for (const seg of segments) {
        const text = String(seg.refinedText || seg.rawText || '')
        if (text.toLowerCase().includes(qLower)) {
          hits.push({
            segmentId: String(seg.id || ''),
            startMs: Number(seg.startMs) || 0,
            speaker: String(seg.speakerName || ''),
            snippet: makeSnippet(text, query),
          })
          if (hits.length >= 5) break
        }
      }
      const metaHit =
        entry.title.toLowerCase().includes(qLower) ||
        entry.tags.some((t) => t.toLowerCase().includes(qLower)) ||
        (entry.summaryPreview || '').toLowerCase().includes(qLower)
      if (!metaHit && hits.length === 0) continue
    }
    matched.push({
      id: entry.id,
      title: entry.title,
      source: entry.source,
      durationMs: entry.durationMs,
      createdAt: entry.createdAt,
      tags: entry.tags,
      summary: entry.summaryPreview || '',
      matches: hits,
    })
  }
  return {
    records: matched.slice(0, limit),
    total: matched.length,
  }
}
