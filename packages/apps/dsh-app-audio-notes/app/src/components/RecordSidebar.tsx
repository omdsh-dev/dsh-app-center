import React, { useMemo } from 'react'
import {
  FileAudio,
  Layers,
  Loader2,
  Mic,
  MonitorSpeaker,
  Plus,
  Search,
  Sparkles,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react'
import { UiInput } from 'dsh-app-center-ui'
import {
  formatTimeMs,
  sourceDisplayLabel,
  type AudioNoteIndexItem,
  type GlobalSearchRecordHit,
  type ImportProgressJob,
  type RecordSourceKind,
} from '../types'

export type SidebarFilter = 'all' | 'recording' | 'import' | 'starred'

export interface RecordSidebarProps {
  records: AudioNoteIndexItem[]
  selectedId: string | null
  activeCaptureRecordId: string | null
  filter: SidebarFilter
  searchQuery: string
  searchingGlobal: boolean
  globalHits: GlobalSearchRecordHit[] | null
  importJobs: ImportProgressJob[]
  onSelect: (id: string, seekMs?: number) => void
  onFilterChange: (filter: SidebarFilter) => void
  onSearchChange: (q: string) => void
  onClearSearch: () => void
  onAskGlobalWithQuery: (q: string) => void
  onNewCapture: () => void
  onPickImportFiles: () => void
  onToggleStar: (id: string) => void
  onDelete: (id: string) => void
}

function SourceIcon({ source }: { source: RecordSourceKind }) {
  if (source === 'mic') return <Mic size={13} strokeWidth={1.8} />
  if (source === 'system') return <MonitorSpeaker size={13} strokeWidth={1.8} />
  if (source === 'both') return <Layers size={13} strokeWidth={1.8} />
  return <FileAudio size={13} strokeWidth={1.8} />
}

function formatShortDate(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  const now = new Date()
  const sameDay =
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  if (sameDay) {
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
  }
  return `${d.getMonth() + 1}/${d.getDate()}`
}

export function RecordSidebar({
  records,
  selectedId,
  activeCaptureRecordId,
  filter,
  searchQuery,
  searchingGlobal,
  globalHits,
  importJobs,
  onSelect,
  onFilterChange,
  onSearchChange,
  onClearSearch,
  onAskGlobalWithQuery,
  onNewCapture,
  onPickImportFiles,
  onToggleStar,
  onDelete,
}: RecordSidebarProps) {
  const filtered = useMemo(() => {
    return records.filter((item) => {
      if (filter === 'starred' && !item.starred) return false
      if (filter === 'import' && item.source !== 'import') return false
      if (filter === 'recording' && item.source === 'import') return false
      return true
    })
  }, [records, filter])

  const trimmedQuery = searchQuery.trim()
  const showGlobalResults = trimmedQuery.length > 0 && globalHits !== null

  return (
    <aside className="an-sidebar" aria-label="听记列表">
      <div className="an-sidebar-actions">
        <button
          type="button"
          className="an-btn an-btn-secondary an-btn-full"
          onClick={onNewCapture}
        >
          <Plus size={14} strokeWidth={2} />
          <span>新建录制</span>
        </button>
        <button
          type="button"
          className="an-btn an-btn-secondary an-btn-icon"
          onClick={onPickImportFiles}
          title="导入音频或视频文件"
          aria-label="导入音频或视频文件"
        >
          <Upload size={14} strokeWidth={1.8} />
        </button>
      </div>

      <UiInput
        size="sm"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="搜索全部录音与逐字稿…"
        aria-label="搜索全部录音与逐字稿"
        prefix={<Search size={13} />}
        suffix={
          searchingGlobal ? (
            <Loader2 size={13} className="an-spin" />
          ) : trimmedQuery ? (
            <button
              type="button"
              className="an-icon-tiny"
              onClick={onClearSearch}
              aria-label="清除搜索"
            >
              <X size={12} />
            </button>
          ) : undefined
        }
      />

      {!showGlobalResults && (
        <div className="an-filter-row" role="tablist" aria-label="来源筛选">
          {(
            [
              ['all', '全部'],
              ['recording', '录制'],
              ['import', '导入'],
              ['starred', '星标'],
            ] as Array<[SidebarFilter, string]>
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={filter === key}
              className={`an-filter-pill${filter === key ? ' is-active' : ''}`}
              onClick={() => onFilterChange(key)}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      {importJobs.length > 0 && (
        <div className="an-import-queue">
          {importJobs.map((job) => {
            const pct =
              job.totalChunks > 0
                ? Math.round((job.completedChunks / job.totalChunks) * 100)
                : job.phase === 'decoding'
                  ? 18
                  : job.phase === 'chunking'
                    ? 32
                    : job.phase === 'uploading'
                      ? 10
                      : 0
            return (
              <div key={job.jobId} className={`an-import-card${job.phase === 'error' ? ' is-error' : ''}`}>
                <div className="an-import-card-top">
                  {job.phase !== 'error' && job.phase !== 'done' && (
                    <Loader2 size={13} className="an-spin" />
                  )}
                  <span className="an-import-name" title={job.fileName}>
                    {job.fileName}
                  </span>
                  {job.totalChunks > 0 && (
                    <span className="an-tabular an-import-pct">{pct}%</span>
                  )}
                </div>
                <div className="an-import-msg">{job.error || job.message}</div>
                {job.phase !== 'error' && (
                  <div className="an-progress-track">
                    <div className="an-progress-fill" style={{ width: `${Math.max(8, pct)}%` }} />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}

      <div className="an-record-list">
        {showGlobalResults ? (
          <div className="an-global-hits">
            <div className="an-global-hits-bar">
              <span>全文命中 {globalHits.length} 条听记</span>
              <button
                type="button"
                className="an-link-btn"
                onClick={() => onAskGlobalWithQuery(trimmedQuery)}
              >
                <Sparkles size={12} />
                <span>跨录音提问</span>
              </button>
            </div>
            {globalHits.length === 0 ? (
              <div className="an-empty-mini">没有找到包含「{trimmedQuery}」的逐字稿或要点</div>
            ) : (
              globalHits.map((hit) => (
                <div
                  key={hit.id}
                  className={`an-record-item${selectedId === hit.id ? ' is-selected' : ''}`}
                  onClick={() => onSelect(hit.id, hit.matches[0]?.startMs)}
                >
                  <div className="an-record-head">
                    <span className="an-record-title">{hit.title}</span>
                    <span className="an-record-dur an-tabular">{formatTimeMs(hit.durationMs)}</span>
                  </div>
                  {hit.matches.length > 0 ? (
                    <div className="an-hit-snippets">
                      {hit.matches.slice(0, 3).map((m) => (
                        <button
                          key={m.segmentId}
                          type="button"
                          className="an-hit-snippet"
                          onClick={(e) => {
                            e.stopPropagation()
                            onSelect(hit.id, m.startMs)
                          }}
                        >
                          <span className="an-ts-badge an-tabular">{formatTimeMs(m.startMs)}</span>
                          <span className="an-hit-text">{m.snippet}</span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    hit.summary && <div className="an-record-preview">{hit.summary}</div>
                  )}
                </div>
              ))
            )}
          </div>
        ) : filtered.length === 0 ? (
          <div className="an-empty-mini">
            {records.length === 0
              ? '还没有听记记录，点击上方「新建录制」或直接拖入音视频文件'
              : '当前筛选下暂无匹配记录'}
          </div>
        ) : (
          filtered.map((item) => {
            const isSelected = selectedId === item.id
            const isLive = activeCaptureRecordId === item.id
            return (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                className={`an-record-item${isSelected ? ' is-selected' : ''}`}
                onClick={() => onSelect(item.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onSelect(item.id)
                  }
                }}
              >
                <div className="an-record-head">
                  <span className="an-record-title">
                    {isLive && <span className="an-live-dot" aria-label="录制中" />}
                    {item.title}
                  </span>
                  <div className="an-record-row-actions">
                    <button
                      type="button"
                      className={`an-icon-tiny${item.starred ? ' is-starred' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation()
                        onToggleStar(item.id)
                      }}
                      title={item.starred ? '取消星标' : '加星标'}
                      aria-label={item.starred ? '取消星标' : '加星标'}
                    >
                      <Star size={12} fill={item.starred ? 'currentColor' : 'none'} />
                    </button>
                    {!isLive && (
                      <button
                        type="button"
                        className="an-icon-tiny an-danger-hover"
                        onClick={(e) => {
                          e.stopPropagation()
                          onDelete(item.id)
                        }}
                        title="删除记录"
                        aria-label="删除记录"
                      >
                        <Trash2 size={12} />
                      </button>
                    )}
                  </div>
                </div>
                <div className="an-record-meta">
                  <span className="an-source-tag">
                    <SourceIcon source={item.source} />
                    <span>{sourceDisplayLabel(item.source, item.sourceAppName)}</span>
                  </span>
                  <span className="an-tabular">{formatTimeMs(item.durationMs)}</span>
                  <span>{formatShortDate(item.createdAt)}</span>
                </div>
                {item.summaryPreview && (
                  <div className="an-record-preview">{item.summaryPreview}</div>
                )}
              </div>
            )
          })
        )}
      </div>
    </aside>
  )
}
