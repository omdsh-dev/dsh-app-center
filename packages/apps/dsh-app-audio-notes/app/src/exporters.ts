import {
  formatTimeMs,
  sourceDisplayLabel,
  type AudioNoteRecord,
  type TranscriptSegment,
} from './types'

function formatSrtTime(ms: number): string {
  const clamped = Math.max(0, Math.floor(Number(ms) || 0))
  const hours = Math.floor(clamped / 3_600_000)
  const minutes = Math.floor((clamped % 3_600_000) / 60_000)
  const seconds = Math.floor((clamped % 60_000) / 1_000)
  const millis = clamped % 1_000
  return (
    `${String(hours).padStart(2, '0')}:` +
    `${String(minutes).padStart(2, '0')}:` +
    `${String(seconds).padStart(2, '0')},` +
    `${String(millis).padStart(3, '0')}`
  )
}

export function resolveSpeakerName(record: AudioNoteRecord, seg: TranscriptSegment): string {
  const meta = record.speakers[seg.speakerId]
  if (meta?.name) return meta.name
  if (seg.speakerName) return seg.speakerName
  if (seg.track === 'mic') return '我'
  if (seg.track === 'system') return record.sourceAppName ? `对方 · ${record.sourceAppName}` : '对方 / 系统声'
  return '说话人'
}

export function exportRecordToMarkdown(
  record: AudioNoteRecord,
  opts?: { preferRefined?: boolean },
): string {
  const preferRefined = opts?.preferRefined === true
  const lines: string[] = []
  lines.push(`# ${record.title}`)
  lines.push('')
  lines.push(`- **来源**：${sourceDisplayLabel(record.source, record.sourceAppName)}`)
  lines.push(`- **时长**：${formatTimeMs(record.durationMs)}`)
  lines.push(`- **创建时间**：${new Date(record.createdAt).toLocaleString('zh-CN')}`)
  if (record.tags.length > 0) {
    lines.push(`- **标签**：${record.tags.map((t) => `#${t}`).join(' ')}`)
  }
  lines.push('')

  const summary = record.summaries[record.activeTemplate] ?? Object.values(record.summaries)[0]
  if (summary) {
    lines.push('## 核心要点纪要')
    lines.push('')
    if (summary.overview) {
      lines.push(summary.overview)
      lines.push('')
    }
    if (summary.keyPoints.length > 0) {
      lines.push('### 关键要点')
      for (const kp of summary.keyPoints) lines.push(`- ${kp}`)
      lines.push('')
    }
    if (summary.chapters.length > 0) {
      lines.push('### 章节时间轴')
      for (const ch of summary.chapters) {
        lines.push(`- **[${formatTimeMs(ch.startMs)}] ${ch.title}**：${ch.summary}`)
      }
      lines.push('')
    }
    if (summary.actionItems.length > 0) {
      lines.push('### 待办事项')
      for (const item of summary.actionItems) {
        const box = item.done ? 'x' : ' '
        const owner = item.owner ? `（负责人：${item.owner}）` : ''
        const ts = typeof item.timeMs === 'number' ? ` [${formatTimeMs(item.timeMs)}]` : ''
        lines.push(`- [${box}] ${item.text}${owner}${ts}`)
      }
      lines.push('')
    }
    if (summary.quotes.length > 0) {
      lines.push('### 关键原话')
      for (const q of summary.quotes) {
        const ts = typeof q.timeMs === 'number' ? ` [${formatTimeMs(q.timeMs)}]` : ''
        lines.push(`> 「${q.text}」${q.speaker ? ` — ${q.speaker}` : ''}${ts}`)
      }
      lines.push('')
    }
  }

  if (record.bookmarks.length > 0) {
    lines.push('## 重点时间标记')
    for (const bm of record.bookmarks) {
      lines.push(`- **[${formatTimeMs(bm.timeMs)}]** ${bm.label}`)
    }
    lines.push('')
  }

  lines.push(preferRefined ? '## 精修逐字稿' : '## 原始逐字稿')
  lines.push('')
  for (const seg of record.segments) {
    const text = (preferRefined ? seg.refinedText || seg.rawText : seg.rawText).trim()
    if (!text) continue
    const speaker = resolveSpeakerName(record, seg)
    const star = seg.starred ? ' ★' : ''
    lines.push(`**[${formatTimeMs(seg.startMs)}] ${speaker}${star}**：${text}`)
    lines.push('')
  }

  return lines.join('\n').trim() + '\n'
}

export function exportRecordToSrt(
  record: AudioNoteRecord,
  opts?: { preferRefined?: boolean },
): string {
  const preferRefined = opts?.preferRefined === true
  const blocks: string[] = []
  let idx = 1
  for (const seg of record.segments) {
    const text = (preferRefined ? seg.refinedText || seg.rawText : seg.rawText).trim()
    if (!text) continue
    const startMs = Math.max(0, seg.startMs)
    const endMs = Math.max(startMs + 800, seg.endMs || startMs + 2500)
    const speaker = resolveSpeakerName(record, seg)
    blocks.push(`${idx}\n${formatSrtTime(startMs)} --> ${formatSrtTime(endMs)}\n${speaker}: ${text}`)
    idx += 1
  }
  return blocks.join('\n\n') + (blocks.length > 0 ? '\n' : '')
}

export async function saveRecordToSuiji(
  record: AudioNoteRecord,
  preferRefined = false,
): Promise<{ ok: boolean; path?: string; error?: string }> {
  const bridge = window.DSHApp
  if (!bridge) return { ok: false, error: 'DSHApp Bridge 不可用' }
  const summary = record.summaries[record.activeTemplate] ?? Object.values(record.summaries)[0]
  const markdown = exportRecordToMarkdown(record, { preferRefined })
  const res = await bridge.capabilities.invoke('knowledge-studio', 'saveNote', {
    title: record.title,
    folder: '听记',
    tags: Array.from(new Set(['听记', ...record.tags])),
    summary: summary?.overview?.slice(0, 58) || undefined,
    content: markdown,
  })
  if (!res.ok) {
    return {
      ok: false,
      error: res.error || '请确认已安装「随记」APP 并允许跨 APP 能力调用。',
    }
  }
  const result = res.result as { path?: string } | undefined
  return { ok: true, path: result?.path }
}
