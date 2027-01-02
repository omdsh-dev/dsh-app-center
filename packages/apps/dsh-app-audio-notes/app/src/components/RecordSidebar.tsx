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
import {
  AppSidebar,
  SidebarListItem,
  UiButton,
  UiEmptyState,
} from 'dsh-app-center-ui'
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

  const sidebarFilters = useMemo(
    () =>
      showGlobalResults
        ? undefined
        : [
            { id: 'all', label: '全部' },
            { id: 'recording', label: '录制' },
            { id: 'import', label: '导入' },
            { id: 'starred', label: '星标' },
          ],
    [showGlobalResults],
  )

  return (
    <AppSidebar
      className="an-sidebar"
      searchValue={searchQuery}
      onSearchChange={onSearchChange}
      searchPlaceholder="搜索全部录音与逐字稿…"
      searchAriaLabel="搜索全部录音与逐字稿"
      filters={sidebarFilters}
      activeFilter={filter}
      onFilterChange={(id) => onFilterChange(id as SidebarFilter)}
      headerExtra={
        <>
          <div className="an-sidebar-actions">
            <UiButton
              variant="secondary"
              size="sm"
              className="an-new-capture-btn"
              icon={<Plus size={14} strokeWidth={1.9} />}
              onClick={onNewCapture}
            >
              新建录制
            </UiButton>
            <UiButton
              variant="ghost"
              size="sm"
              iconOnly
              className="an-import-icon-btn"
              icon={<Upload size={14} strokeWidth={1.75} />}
              onClick={onPickImportFiles}
              title="导入音频或视频文件"
              aria-label="导入音频或视频文件"
            />
          </div>

          {searchingGlobal && (
            <div className="an-sidebar-searching">
              <Loader2 size={12} className="an-spin" />
              <span>全文检索中…</span>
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
        </>
      }
      empty={
        !showGlobalResults && filtered.length === 0 ? (
          <UiEmptyState
            compact
            icon={records.length === 0 ? <Mic size={18} strokeWidth={1.7} /> : <Search size={18} strokeWidth={1.7} />}
            title={records.length === 0 ? '还没有听记记录' : '暂无匹配记录'}
            description={
              records.length === 0
                ? '点击上方「新建录制」或直接拖入音视频文件开始'
                : '试试切换其他来源筛选或清空搜索词'
            }
          />
        ) : undefined
      }
    >
      {showGlobalResults ? (
        <div className="an-global-hits">
          <div className="an-global-hits-bar">
            <span>全文命中 {globalHits.length} 条听记</span>
            <div className="an-global-hits-actions">
              <button
                type="button"
                className="an-link-btn"
                onClick={() => onAskGlobalWithQuery(trimmedQuery)}
              >
                <Sparkles size={12} />
                <span>跨录音提问</span>
              </button>
              <button
                type="button"
                className="an-icon-tiny"
                onClick={onClearSearch}
                aria-label="清除搜索"
                title="清除搜索"
              >
                <X size={12} />
              </button>
            </div>
          </div>
          {globalHits.length === 0 ? (
            <UiEmptyState
              compact
              icon={<Search size={18} strokeWidth={1.7} />}
              title={`未找到「${trimmedQuery}」`}
              description="当前逐字稿与要点中无匹配片段"
            />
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
      ) : (
        filtered.map((item) => {
          const isSelected = selectedId === item.id
          const isLive = activeCaptureRecordId === item.id
          return (
            <SidebarListItem
              key={item.id}
              active={isSelected}
              className="an-sidebar-list-item"
              onClick={() => onSelect(item.id)}
              title={
                <span className="an-record-title">
                  {isLive && <span className="an-live-dot" aria-label="录制中" />}
                  <span>{item.title}</span>
                </span>
              }
              subtitle={item.summaryPreview || undefined}
              meta={
                <span className="an-record-meta">
                  <span className="an-source-tag">
                    <SourceIcon source={item.source} />
                    <span>{sourceDisplayLabel(item.source, item.sourceAppName)}</span>
                  </span>
                  <span className="an-tabular">{formatTimeMs(item.durationMs)}</span>
                  <span>{formatShortDate(item.createdAt)}</span>
                </span>
              }
              trailing={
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
              }
            />
          )
        })
      )}
    </AppSidebar>
  )
}
