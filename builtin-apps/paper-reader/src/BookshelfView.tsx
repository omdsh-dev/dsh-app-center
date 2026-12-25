/**
 * Full-Page Editorial Bookshelf Home View (`BookshelfView.tsx`).
 *
 * Entering Paper Reader opens this full-page library (no permanent left sidebar shrinking the reader):
 * - Top bar: Search, arXiv ID/URL quick import, local PDF picker (plus global drag-drop PDF)
 * - Auto-Tag Filter Bar: `全部` + auto-generated domain/topic tags with counts
 * - Editorial Paper Cards: EN + ZH title, authors/year/arXiv ID, auto-generated concise Chinese
 *   1-line summary + 2-3 bullet highlights, clickable tag pills, translation progress, delete
 */
import React, { useMemo, useState } from 'react'
import { collectBookshelfTags, filterBookshelfPapers } from './pure-llm.ts'
import type { PaperRecord } from './types.ts'

export interface BookshelfViewProps {
  papers: PaperRecord[]
  importing: boolean
  importStatus: string | null
  embedded: boolean
  onOpenPaper: (paper: PaperRecord) => void
  onImportArxiv: (rawInput: string) => Promise<boolean>
  onPickLocalPdf: () => void
  onDeletePaper: (paperId: string) => void
  onRetryMetadata: (paper: PaperRecord) => void
}

const SAMPLE_ARXIV_PAPERS = [
  { id: '1706.03762', title: 'Attention Is All You Need', tag: 'Transformer' },
  { id: '2312.00752', title: 'Mamba: Linear-Time Sequence Modeling', tag: 'SSM' },
  { id: '2501.12948', title: 'DeepSeek-R1: Incentivizing Reasoning', tag: 'Reasoning' },
]

function extractYear(published?: string): string {
  if (!published) return ''
  const match = /^(\d{4})/.exec(published.trim())
  return match ? match[1] : ''
}

function formatAuthors(authors: string[]): string {
  if (!authors || authors.length === 0) return ''
  if (authors.length <= 3) return authors.join(', ')
  return `${authors.slice(0, 3).join(', ')} 等 ${authors.length} 人`
}

export function BookshelfView({
  papers,
  importing,
  importStatus,
  embedded,
  onOpenPaper,
  onImportArxiv,
  onPickLocalPdf,
  onDeletePaper,
  onRetryMetadata,
}: BookshelfViewProps) {
  const [arxivInput, setArxivInput] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTag, setActiveTag] = useState<string | null>(null)
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null)

  const tagStats = useMemo(() => collectBookshelfTags(papers), [papers])
  const filteredPapers = useMemo(
    () => filterBookshelfPapers(papers, activeTag, searchQuery),
    [papers, activeTag, searchQuery],
  )

  const handleArxivSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault()
    const val = arxivInput.trim()
    if (!val || importing) return
    const ok = await onImportArxiv(val)
    if (ok) setArxivInput('')
  }

  return (
    <div className="pr-bookshelf-page">
      <header className="pr-shelf-topbar" {...(embedded ? {} : { 'data-dsh-drag': '' })}>
        <div className="pr-shelf-topbar-left" data-dsh-no-drag>
          <span className="pr-brand-title">论文阅读</span>
          <span className="pr-brand-count dsh-num">{papers.length} 篇</span>
        </div>

        <div className="pr-shelf-topbar-center" data-dsh-no-drag>
          <form className="pr-home-arxiv-bar" onSubmit={handleArxivSubmit}>
            <input
              type="text"
              className="pr-home-arxiv-input"
              placeholder="粘贴 arXiv ID 或链接（如 2312.00752），回车拉取…"
              value={arxivInput}
              disabled={importing}
              onChange={(e) => setArxivInput(e.target.value)}
            />
            <button
              type="submit"
              className="pr-home-arxiv-btn"
              disabled={importing || !arxivInput.trim()}
            >
              {importing ? '拉取中…' : '获取论文'}
            </button>
          </form>
        </div>

        <div className="pr-shelf-topbar-right" data-dsh-no-drag>
          <div className="pr-home-search">
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
              <circle cx="7" cy="7" r="4.5" />
              <path d="M10.5 10.5L13.5 13.5" />
            </svg>
            <input
              type="search"
              className="pr-home-search-input"
              placeholder="搜索标题、摘要、标签…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="搜索书架论文"
            />
          </div>
          <button
            type="button"
            className="pr-primary-soft-btn"
            disabled={importing}
            onClick={onPickLocalPdf}
          >
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
              <path d="M8 3v10M3 8h10" />
            </svg>
            <span>导入 PDF</span>
          </button>
        </div>
      </header>

      {importStatus && (
        <div className="pr-home-progress-strip" role="status">
          <span className="pr-dot-pulse" />
          <span>{importStatus}</span>
        </div>
      )}

      <div className="pr-bookshelf-scroll">
        <div className="pr-bookshelf-inner">
          {/* Auto-Tag Filter Bar */}
          {papers.length > 0 && (
            <div className="pr-tag-bar" role="tablist" aria-label="论文标签筛选">
              <button
                type="button"
                role="tab"
                aria-selected={activeTag === null}
                className={`pr-tag-pill${activeTag === null ? ' is-active' : ''}`}
                onClick={() => setActiveTag(null)}
              >
                <span>全部</span>
                <span className="pr-tag-count dsh-num">{papers.length}</span>
              </button>
              {tagStats.map(({ tag, count }) => (
                <button
                  key={tag}
                  type="button"
                  role="tab"
                  aria-selected={activeTag === tag}
                  className={`pr-tag-pill${activeTag === tag ? ' is-active' : ''}`}
                  onClick={() => setActiveTag((prev) => (prev === tag ? null : tag))}
                >
                  <span>{tag}</span>
                  <span className="pr-tag-count dsh-num">{count}</span>
                </button>
              ))}
            </div>
          )}

          {/* Empty Library State */}
          {papers.length === 0 ? (
            <div className="pr-home-empty-wrap">
              <div className="pr-welcome-tray">
                <div className="pr-welcome-card">
                  <div className="pr-welcome-kicker">全屏书架 · 保留排版 KaTeX 翻译 · 可视化问答</div>
                  <h1 className="pr-welcome-title">开始精读你的下一篇论文</h1>
                  <p className="pr-welcome-desc">
                    粘贴任意 arXiv 编号或拖入本地 PDF，自动提炼中文标题、核心摘要与领域标签，纯 API 零会话污染生成保留排版译文与 KaTeX 公式。
                  </p>
                  <div className="pr-welcome-or">
                    <button type="button" className="dsh-btn dsh-btn-primary" onClick={onPickLocalPdf} disabled={importing}>
                      选择本地 PDF 文件…
                    </button>
                    <span className="pr-welcome-hint">或直接将 .pdf 文件拖入窗口任意位置</span>
                  </div>

                  <div className="pr-sample-section">
                    <div className="pr-sample-label">一键试读经典论文（自动从 arXiv 拉取并生成中文摘要与标签）</div>
                    <div className="pr-sample-grid">
                      {SAMPLE_ARXIV_PAPERS.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          className="pr-sample-card"
                          disabled={importing}
                          onClick={() => {
                            void onImportArxiv(s.id)
                          }}
                        >
                          <div className="pr-sample-top">
                            <span className="dsh-mono pr-sample-id">{s.id}</span>
                            <span className="pr-sample-tag">{s.tag}</span>
                          </div>
                          <div className="pr-sample-name">{s.title}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : filteredPapers.length === 0 ? (
            <div className="pr-no-match">
              <div className="pr-no-match-title">没有匹配的论文</div>
              <p className="pr-no-match-desc">试试更换搜索关键词或清除当前标签筛选。</p>
              <button
                type="button"
                className="pr-sheet-retry-btn"
                onClick={() => {
                  setActiveTag(null)
                  setSearchQuery('')
                }}
              >
                清除筛选
              </button>
            </div>
          ) : (
            <div className="pr-card-grid">
              {filteredPapers.map((paper) => {
                const year = extractYear(paper.published)
                const authorStr = formatAuthors(paper.authors)
                const translatedCount = paper.translatedPages?.length ?? 0
                const totalPages = paper.pageCount || 0
                const progressPct = totalPages > 0 ? Math.min(100, Math.round((translatedCount / totalPages) * 100)) : 0
                const metaGenerating = paper.metaStatus === 'generating'
                const metaError = paper.metaStatus === 'error'
                const displaySummary = paper.summary || (paper.abstract ? paper.abstract.slice(0, 140) : '')

                const isConfirmingDelete = confirmDeleteId === paper.id

                return (
                  <article
                    key={paper.id}
                    className="pr-paper-card"
                    onMouseLeave={() => {
                      if (isConfirmingDelete) setConfirmDeleteId(null)
                    }}
                  >
                    {/* True sibling stretched open trigger — ZERO nested buttons inside role="button"! */}
                    <button
                      type="button"
                      className="pr-card-open-layer"
                      aria-label={`打开论文：${paper.zhTitle || paper.title}`}
                      onClick={() => onOpenPaper(paper)}
                    />

                    <div className="pr-paper-card-top">
                      <div className="pr-paper-card-meta-row">
                        <span className="pr-paper-source dsh-mono">
                          {paper.arxivId ? `arXiv:${paper.arxivId}` : '本地 PDF'}
                        </span>
                        {year && <span className="pr-meta-dot">·</span>}
                        {year && <span className="dsh-num">{year}</span>}
                        {totalPages > 0 && <span className="pr-meta-dot">·</span>}
                        {totalPages > 0 && <span className="dsh-num">{totalPages} 页</span>}
                      </div>
                      {isConfirmingDelete ? (
                        <div className="pr-card-del-confirm">
                          <button
                            type="button"
                            className="pr-card-del-confirm-btn"
                            onClick={() => {
                              setConfirmDeleteId(null)
                              onDeletePaper(paper.id)
                            }}
                          >
                            确认移除
                          </button>
                          <button
                            type="button"
                            className="pr-card-del-cancel-btn"
                            onClick={() => setConfirmDeleteId(null)}
                          >
                            取消
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          className="pr-card-del-btn"
                          aria-label={`移除论文 ${paper.zhTitle || paper.title}`}
                          title="从书架移除"
                          onClick={() => setConfirmDeleteId(paper.id)}
                        >
                          ×
                        </button>
                      )}
                    </div>

                    <div className="pr-paper-titles">
                      <h2 className="pr-paper-zh-title">{paper.zhTitle || paper.title}</h2>
                      {paper.zhTitle && paper.zhTitle !== paper.title && (
                        <div className="pr-paper-en-title" title={paper.title}>
                          {paper.title}
                        </div>
                      )}
                      {authorStr && <div className="pr-paper-authors">{authorStr}</div>}
                    </div>

                    <div className="pr-paper-summary-box">
                      {metaGenerating ? (
                        <div className="pr-meta-generating">
                          <span className="pr-dot-pulse" />
                          <span>正在通过纯 API 提炼中文摘要与标签…</span>
                        </div>
                      ) : (
                        <>
                          {displaySummary && <p className="pr-paper-summary">{displaySummary}</p>}
                          {paper.highlights && paper.highlights.length > 0 && (
                            <ul className="pr-paper-highlights">
                              {paper.highlights.slice(0, 3).map((item, idx) => (
                                <li key={idx}>{item}</li>
                              ))}
                            </ul>
                          )}
                          {(metaError || (!paper.summary && paper.metaStatus !== 'done')) && (
                            <div className="pr-meta-retry-row">
                              <span className="pr-meta-retry-hint">
                                {metaError ? paper.metaError || '摘要生成失败' : '尚未生成中文摘要与标签'}
                              </span>
                              <button
                                type="button"
                                className="pr-mini-btn"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  onRetryMetadata(paper)
                                }}
                              >
                                {metaError ? '重试生成' : '生成摘要'}
                              </button>
                            </div>
                          )}
                        </>
                      )}
                    </div>

                    <div className="pr-paper-card-footer">
                      <div className="pr-card-tags">
                        {(paper.tags ?? []).slice(0, 4).map((tag) => (
                          <button
                            key={tag}
                            type="button"
                            className={`pr-card-tag${activeTag === tag ? ' is-active' : ''}`}
                            onClick={(e) => {
                              e.stopPropagation()
                              setActiveTag((prev) => (prev === tag ? null : tag))
                            }}
                          >
                            {tag}
                          </button>
                        ))}
                      </div>

                      <div className="pr-card-progress" title={`已翻译 ${translatedCount} / ${totalPages || '?'} 页`}>
                        <span className="pr-card-progress-text dsh-num">
                          {translatedCount > 0 && totalPages > 0
                            ? `已译 ${translatedCount}/${totalPages}`
                            : totalPages > 0
                              ? `未译`
                              : '打开阅读'}
                        </span>
                        {totalPages > 0 && translatedCount > 0 && (
                          <span className="pr-progress-track">
                            <span className="pr-progress-fill" style={{ width: `${progressPct}%` }} />
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
