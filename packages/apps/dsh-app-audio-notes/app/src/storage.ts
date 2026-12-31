import type {
  AudioNoteIndexItem,
  AudioNoteRecord,
  AudioQaSession,
  GlobalSearchRecordHit,
  LiveCaptureState,
} from './types'

const INDEX_PATH = 'data/index.json'
const QA_SESSIONS_PATH = 'data/qa-sessions.json'
const RECORD_PATH = (id: string) => `data/records/${id}.json`
const CHANNEL_NAME = 'dsh-audio-notes-sync-v1'

export type SyncBroadcastMessage =
  | { type: 'records-changed'; recordId?: string; source?: 'main' | 'floating' }
  | { type: 'capture-state'; state: LiveCaptureState }
  | { type: 'capsule-bookmark'; recordId: string; timeMs: number; label: string }
  | { type: 'open-record'; recordId: string; seekMs?: number }

let sharedChannel: BroadcastChannel | null = null
export function getSyncChannel(): BroadcastChannel | null {
  if (typeof BroadcastChannel === 'undefined') return null
  if (!sharedChannel) {
    sharedChannel = new BroadcastChannel(CHANNEL_NAME)
  }
  return sharedChannel
}

export function broadcastSync(msg: SyncBroadcastMessage): void {
  try {
    getSyncChannel()?.postMessage(msg)
  } catch {
    // ignore channel errors
  }
}

export function toIndexEntry(record: AudioNoteRecord): AudioNoteIndexItem {
  const activeSummary =
    record.summaries[record.activeTemplate] ?? Object.values(record.summaries)[0]
  const fallbackText = record.segments
    .map((s) => (s.refinedText || s.rawText || '').trim())
    .filter(Boolean)
    .join(' ')
    .slice(0, 160)
  return {
    id: record.id,
    title: record.title || '未命名听记',
    source: record.source,
    ...(record.sourceAppName ? { sourceAppName: record.sourceAppName } : {}),
    durationMs: Math.max(0, Math.floor(record.durationMs || 0)),
    ...(record.relAudioPath ? { relAudioPath: record.relAudioPath } : {}),
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
    starred: Boolean(record.starred),
    tags: Array.isArray(record.tags) ? record.tags : [],
    segmentCount: record.segments.length,
    summaryPreview: activeSummary?.overview?.trim().slice(0, 160) || fallbackText,
  }
}

export async function loadRecordIndex(): Promise<AudioNoteIndexItem[]> {
  const bridge = window.DSHApp
  if (!bridge) return []
  try {
    const res = await bridge.system.readFile({ path: INDEX_PATH, encoding: 'utf8' })
    const raw = JSON.parse(res.content || '{}') as { records?: AudioNoteIndexItem[] } | AudioNoteIndexItem[]
    const list = Array.isArray(raw) ? raw : Array.isArray(raw?.records) ? raw.records : []
    return list
      .filter((item): item is AudioNoteIndexItem => Boolean(item && typeof item.id === 'string'))
      .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')))
  } catch {
    return []
  }
}

export async function saveRecordIndex(items: AudioNoteIndexItem[]): Promise<void> {
  const bridge = window.DSHApp
  if (!bridge) return
  const sorted = [...items].sort((a, b) =>
    String(b.createdAt || '').localeCompare(String(a.createdAt || '')),
  )
  await bridge.system.writeFile({
    path: INDEX_PATH,
    content: JSON.stringify({ version: 1, updatedAt: new Date().toISOString(), records: sorted }, null, 2) + '\n',
    encoding: 'utf8',
  })
}

export async function loadRecord(id: string): Promise<AudioNoteRecord | null> {
  const bridge = window.DSHApp
  if (!bridge || !id) return null
  try {
    const res = await bridge.system.readFile({ path: RECORD_PATH(id), encoding: 'utf8' })
    const parsed = JSON.parse(res.content || 'null') as AudioNoteRecord | null
    if (!parsed || typeof parsed !== 'object' || typeof parsed.id !== 'string') return null
    return {
      version: 1,
      id: parsed.id,
      title: parsed.title || '未命名听记',
      source: parsed.source || 'import',
      sourceAppName: parsed.sourceAppName,
      originalFileName: parsed.originalFileName,
      relAudioPath: parsed.relAudioPath,
      durationMs: Math.max(0, Number(parsed.durationMs) || 0),
      createdAt: parsed.createdAt || new Date().toISOString(),
      updatedAt: parsed.updatedAt || parsed.createdAt || new Date().toISOString(),
      starred: Boolean(parsed.starred),
      tags: Array.isArray(parsed.tags) ? parsed.tags : [],
      speakers: parsed.speakers && typeof parsed.speakers === 'object' ? parsed.speakers : {},
      segments: Array.isArray(parsed.segments) ? parsed.segments : [],
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      activeTemplate: parsed.activeTemplate || 'general',
      summaries: parsed.summaries && typeof parsed.summaries === 'object' ? parsed.summaries : {},
      qaHistory: Array.isArray(parsed.qaHistory) ? parsed.qaHistory : [],
      refinedAt: parsed.refinedAt,
    }
  } catch {
    return null
  }
}

export async function saveRecord(
  record: AudioNoteRecord,
  existingIndex?: AudioNoteIndexItem[],
): Promise<AudioNoteIndexItem[]> {
  const bridge = window.DSHApp
  const updated: AudioNoteRecord = {
    ...record,
    updatedAt: new Date().toISOString(),
  }
  const entry = toIndexEntry(updated)
  const baseIndex = existingIndex ?? (await loadRecordIndex())
  const nextIndex = [entry, ...baseIndex.filter((i) => i.id !== entry.id)].sort((a, b) =>
    String(b.createdAt || '').localeCompare(String(a.createdAt || '')),
  )
  if (bridge) {
    await bridge.system.writeFile({
      path: RECORD_PATH(updated.id),
      content: JSON.stringify(updated, null, 2) + '\n',
      encoding: 'utf8',
    })
    await saveRecordIndex(nextIndex)
  }
  broadcastSync({ type: 'records-changed', recordId: updated.id, source: 'main' })
  return nextIndex
}

export async function deleteRecord(
  id: string,
  relAudioPath?: string,
  existingIndex?: AudioNoteIndexItem[],
): Promise<AudioNoteIndexItem[]> {
  const bridge = window.DSHApp
  const baseIndex = existingIndex ?? (await loadRecordIndex())
  const nextIndex = baseIndex.filter((item) => item.id !== id)
  if (bridge) {
    await bridge.system.deleteFile({ path: RECORD_PATH(id) }).catch(() => {})
    if (relAudioPath) {
      await bridge.system.deleteFile({ path: relAudioPath }).catch(() => {})
    }
    await saveRecordIndex(nextIndex)
  }
  broadcastSync({ type: 'records-changed', recordId: id, source: 'main' })
  return nextIndex
}

/**
 * Full-text SQLite FTS5 search across all recordings via self-invoked headless capability.
 */
export async function searchAllTranscripts(
  query: string,
  opts?: { source?: string; limit?: number },
): Promise<{ records: GlobalSearchRecordHit[]; total: number }> {
  const bridge = window.DSHApp
  if (!bridge) return { records: [], total: 0 }
  try {
    const resp = await bridge.capabilities.invoke('audio-notes', 'searchTranscripts', {
      query: query.trim(),
      source: opts?.source || 'all',
      limit: opts?.limit ?? 20,
    })
    if (resp.ok && resp.result && typeof resp.result === 'object') {
      const r = resp.result as { records?: GlobalSearchRecordHit[]; total?: number }
      return {
        records: Array.isArray(r.records) ? r.records : [],
        total: typeof r.total === 'number' ? r.total : 0,
      }
    }
  } catch {
    // fallback handled below
  }
  return { records: [], total: 0 }
}

export async function loadQaSessions(): Promise<AudioQaSession[]> {
  const bridge = window.DSHApp
  if (!bridge) return []
  try {
    const res = await bridge.system.readFile({ path: QA_SESSIONS_PATH, encoding: 'utf8' })
    const raw = JSON.parse(res.content || '{}') as { sessions?: AudioQaSession[] } | AudioQaSession[]
    const list = Array.isArray(raw) ? raw : Array.isArray(raw?.sessions) ? raw.sessions : []
    return list
      .filter((s): s is AudioQaSession => Boolean(s && typeof s.id === 'string' && Array.isArray(s.turns)))
      .sort((a, b) => {
        if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1
        return String(b.updatedAt || '').localeCompare(String(a.updatedAt || ''))
      })
  } catch {
    return []
  }
}

export async function saveQaSessions(sessions: AudioQaSession[]): Promise<void> {
  const bridge = window.DSHApp
  if (!bridge) return
  const sorted = [...sessions].sort((a, b) => {
    if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1
    return String(b.updatedAt || '').localeCompare(String(a.updatedAt || ''))
  })
  await bridge.system.writeFile({
    path: QA_SESSIONS_PATH,
    content: JSON.stringify({ version: 1, updatedAt: new Date().toISOString(), sessions: sorted }, null, 2) + '\n',
    encoding: 'utf8',
  })
}

export function createNewRecord(opts: {
  id: string
  title: string
  source: AudioNoteRecord['source']
  sourceAppName?: string
  originalFileName?: string
  relAudioPath?: string
}): AudioNoteRecord {
  const now = new Date().toISOString()
  const speakers: AudioNoteRecord['speakers'] = {}
  if (opts.source === 'mic' || opts.source === 'both') {
    speakers.mic = { id: 'mic', name: '我', track: 'mic' }
  }
  if (opts.source === 'system' || opts.source === 'both') {
    speakers.system = {
      id: 'system',
      name: opts.sourceAppName ? `对方 · ${opts.sourceAppName}` : '对方 / 系统声',
      track: 'system',
    }
  }
  if (opts.source === 'import') {
    speakers.speaker = { id: 'speaker', name: '说话人', track: 'import' }
  }
  return {
    version: 1,
    id: opts.id,
    title: opts.title,
    source: opts.source,
    ...(opts.sourceAppName ? { sourceAppName: opts.sourceAppName } : {}),
    ...(opts.originalFileName ? { originalFileName: opts.originalFileName } : {}),
    ...(opts.relAudioPath ? { relAudioPath: opts.relAudioPath } : {}),
    durationMs: 0,
    createdAt: now,
    updatedAt: now,
    starred: false,
    tags: [],
    speakers,
    segments: [],
    bookmarks: [],
    activeTemplate: 'general',
    summaries: {},
    qaHistory: [],
  }
}
