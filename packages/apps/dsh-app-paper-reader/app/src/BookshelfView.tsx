/**
 * Full-Page Editorial Bookshelf Home View (`BookshelfView.tsx`).
 *
 * Modeled after 随记's `HomeHub.tsx` calm editorial aesthetics:
 *   - Compact Bookshelf Header: title, paper count, subtle local search, PDF import,
 *     and collapsible Right Global AI Panel toggle.
 *   - Super All-in-One Hero Omnibox (`ChatComposer variant="hero"`):
 *     * `#` tags / `@` paper citations / `/` discovery & comparison commands
 *     * Smart routing: pure arXiv ID, arXiv URL, or `huggingface.co/papers/<id>` -> fast import;
 *       natural language / `/hf` / `/找论文` / `/对比` -> opens Right Global AI Panel!
 *     * Drag-drop local PDF files OR drag any Bookshelf paper card directly onto the Hero card
 *       or Right Global AI Panel to attach as context chips.
 *   - Auto-Tag Filter Bar + Editorial Draggable Paper Cards Grid (zero nested buttons!).
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  AppTopbar,
  ChatComposer,
  FileTextIcon,
  SearchIcon,
  UiBadge,
  UiButton,
  UiEmptyState,
  UiRecommendationCard,
  UiRecommendationGrid,
  UiSectionHeader,
  type ComposerTriggerConfig,
  type ContextChipItem,
  type DuiModelSelection,
} from 'dsh-app-center-ui'
import { parseArxivIdentifier } from './arxiv.ts'
import { PAPER_DRAG_MIME } from './composer-triggers.ts'
import { collectBookshelfTags, filterBookshelfPapers } from './pure-llm.ts'
import {
  computeBookshelfSignature,
  generateBookshelfRecommendations,
  type BookshelfRecommendation,
} from './recommendations.ts'
import type { PaperDragPayload, PaperRecord } from './types.ts'

export interface BookshelfViewProps {
  papers: PaperRecord[]
  importing: boolean
  activeImportCount?: number
  importStatus: string | null
  onShowImportQueue?: () => void
  embedded: boolean
  showBrand?: boolean
  globalQaOpen: boolean
  triggers: ComposerTriggerConfig[]
  selectedModel: DuiModelSelection | null
  onModelChange: (next: DuiModelSelection) => void | Promise<void>
  contextChips: ContextChipItem[]
  onRemoveContextChip: (id: string) => void
  onAddContextChip: (chip: ContextChipItem) => void
  onToggleGlobalQa: () => void
  onSubmitOmnibox: (rawText: string) => void | Promise<void>
  onOpenPaper: (paper: PaperRecord) => void
  onImportArxiv: (rawInput: string) => Promise<boolean>
  onPickLocalPdf: () => void
  onDropPdfFiles: (files: File[]) => void
  onDropPaperCard: (payload: PaperDragPayload) => void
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
  activeImportCount = 0,
  importStatus,
  onShowImportQueue,
  embedded,
  showBrand = !embedded,
  globalQaOpen,
  triggers,
  selectedModel,
  onModelChange,
  contextChips,
  onRemoveContextChip,
  onAddContextChip,
  onToggleGlobalQa,
  onSubmitOmnibox,
  onOpenPaper,
  onImportArxiv,
  onPickLocalPdf,
  onDropPdfFiles,
  onDropPaperCard,
  onDeletePaper,
  onRetryMetadata,
}: BookshelfViewProps) {
  const [heroInput, setHeroInput] = useState('')
  const [heroDragKind, setHeroDragKind] = useState<'none' | 'file' | 'paper'>('none')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTag, setActiveTag] = useState<string | null>(null)
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null)

  // Real LLM API Bookshelf AI Paper Recommendations
  const [aiRecs, setAiRecs] = useState<BookshelfRecommendation[]>([])
  const [loadingAiRecs, setLoadingAiRecs] = useState(false)
  const [refreshingAiRecs, setRefreshingAiRecs] = useState(false)
  const [importingRecId, setImportingRecId] = useState<string | null>(null)
  const aiRecsAbortRef = useRef<AbortController | null>(null)
  const aiRecsRef = useRef<BookshelfRecommendation[]>([])
  aiRecsRef.current = aiRecs
  const papersRef = useRef<PaperRecord[]>(papers)
  papersRef.current = papers
  const bookshelfSig = useMemo(() => computeBookshelfSignature(papers), [papers])

  const loadBookshelfRecs = useCallback(async (forceRefresh = false) => {
    aiRecsAbortRef.current?.abort()
    const ctrl = new AbortController()
    aiRecsAbortRef.current = ctrl
    if (forceRefresh) setRefreshingAiRecs(true)
    else setLoadingAiRecs(true)
    try {
      const res = await generateBookshelfRecommendations({
        papers: papersRef.current,
        forceRefresh,
        previousTitles: forceRefresh ? aiRecsRef.current.map((r) => r.title) : [],
        signal: ctrl.signal,
      })
      if (!ctrl.signal.aborted) {
        setAiRecs(res.items)
      }
    } catch {
      // non-fatal
    } finally {
      if (!ctrl.signal.aborted) {
        setLoadingAiRecs(false)
        setRefreshingAiRecs(false)
      }
    }
  }, [])

  useEffect(() => {
    void loadBookshelfRecs(false)
    return () => {
      aiRecsAbortRef.current?.abort()
    }
  }, [bookshelfSig, loadBookshelfRecs])

  // Map existing arXiv IDs -> PaperRecord for 1-click "打开阅读" vs "一键导入"
  const paperByArxivId = useMemo(() => {
    const map = new Map<string, PaperRecord>()
    for (const p of papers) {
      if (p.arxivId) {
        const parsed = parseArxivIdentifier(p.arxivId)
        if (parsed?.id) map.set(parsed.id.toLowerCase(), p)
      }
    }
    return map
  }, [papers])

  // Always clear hero drag highlight on window dragend / blur / external drop
  useEffect(() => {
    const clearHeroDrag = () => setHeroDragKind('none')
    window.addEventListener('dragend', clearHeroDrag)
    window.addEventListener('blur', clearHeroDrag)
    window.addEventListener('drop', clearHeroDrag)
    return () => {
      window.removeEventListener('dragend', clearHeroDrag)
      window.removeEventListener('blur', clearHeroDrag)
      window.removeEventListener('drop', clearHeroDrag)
    }
  }, [])

  const tagStats = useMemo(() => collectBookshelfTags(papers), [papers])
  const filteredPapers = useMemo(
    () => filterBookshelfPapers(papers, activeTag, searchQuery),
    [papers, activeTag, searchQuery],
  )

  const handleSendFromHero = (rawText: string) => {
    const trimmed = rawText.trim()
    if (!trimmed) return
    setHeroInput('')
    void onSubmitOmnibox(trimmed)
  }

  const triggerHeroPrompt = (prompt: string, submitImmediately: boolean) => {
    if (submitImmediately) {
      setHeroInput('')
      void onSubmitOmnibox(prompt)
      return
    }
    setHeroInput(prompt)
    requestAnimationFrame(() => {
      const textarea = document.querySelector<HTMLTextAreaElement>('.pr-hero-tray textarea')
      if (textarea) {
        textarea.focus()
        textarea.setSelectionRange(prompt.length, prompt.length)
      }
    })
  }

  return (
    <div className="pr-bookshelf-page">
      <AppTopbar
        className="pr-shelf-topbar"
        ignoreSafeInsets={globalQaOpen}
        left={
          showBrand ? (
            <>
              <span className="pr-brand-title">论文阅读</span>
              <UiBadge tone="neutral" size="sm" className="dsh-num">
                {papers.length} 篇
              </UiBadge>
            </>
          ) : (
            <>
              <div className="pr-home-search pr-home-search-embedded">
                <SearchIcon size={13} />
                <input
                  type="search"
                  className="pr-home-search-input"
                  placeholder="筛选书架论文…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="筛选书架论文"
                />
              </div>
              <UiBadge tone="neutral" size="sm" className="dsh-num">
                {papers.length} 篇
              </UiBadge>
            </>
          )
        }
        right={
          <>
            {showBrand && (
              <div className="pr-home-search">
                <SearchIcon size={13} />
                <input
                  type="search"
                  className="pr-home-search-input"
                  placeholder="筛选书架论文…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="筛选书架论文"
                />
              </div>
            )}
            <UiButton
              variant="primary"
              size="sm"
              disabled={importing}
              onClick={onPickLocalPdf}
              icon={
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
                  <path d="M8 3v10M3 8h10" />
                </svg>
              }
            >
              导入 PDF
            </UiButton>
            <UiButton
              variant="ghost"
              size="sm"
              active={globalQaOpen}
              onClick={onToggleGlobalQa}
              title={globalQaOpen ? '收起右侧全局 AI 助手' : '展开右侧全局 AI 助手'}
              aria-label={globalQaOpen ? '收起右侧全局 AI 助手' : '展开右侧全局 AI 助手'}
              icon={
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2.5" width="12" height="11" rx="2" />
                  <path d="M10.25 2.5v11" />
                </svg>
              }
            >
              AI 助手
            </UiButton>
          </>
        }
      />

      {importStatus && (
        <div className="pr-home-progress-strip" role="status">
          <span className="pr-dot-pulse" />
          <span>{importStatus}</span>
        </div>
      )}

      <div className="pr-bookshelf-scroll">
        <div className="pr-bookshelf-inner">
          {/* Super All-in-One Hero Omnibox (modeled after 随记 HomeHub) */}
          <section
            className={`pr-hero-tray${heroDragKind !== 'none' ? ' is-drag-over' : ''}`}
            aria-label="论文发现、导入与智能问答入口"
            onDragOver={(e) => {
              const types = e.dataTransfer.types
              if (types.includes(PAPER_DRAG_MIME)) {
                e.preventDefault()
                e.dataTransfer.dropEffect = 'copy'
                if (heroDragKind !== 'paper') setHeroDragKind('paper')
              } else if (types.includes('Files')) {
                e.preventDefault()
                e.dataTransfer.dropEffect = 'copy'
                if (heroDragKind !== 'file') setHeroDragKind('file')
              }
            }}
            onDragLeave={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setHeroDragKind('none')
              }
            }}
            onDrop={(e) => {
              const paperRaw = e.dataTransfer.getData(PAPER_DRAG_MIME)
              if (paperRaw) {
                e.preventDefault()
                e.stopPropagation()
                setHeroDragKind('none')
                try {
                  const parsed = JSON.parse(paperRaw) as PaperDragPayload
                  if (parsed?.id) onDropPaperCard(parsed)
                } catch {
                  // ignore malformed drag payload
                }
                return
              }
              const files = Array.from(e.dataTransfer.files || [])
              if (files.length > 0) {
                e.preventDefault()
                setHeroDragKind('none')
                // Do NOT call stopPropagation(): let the outer `.pr-app` drop handler reset
                // the full-window drop overlay while skipping duplicate ingest via `__prHandled`.
                ;(e.nativeEvent as DragEvent & { __prHandled?: boolean }).__prHandled = true
                onDropPdfFiles(files)
              }
            }}
          >
            <ChatComposer
              variant="hero"
              locale="zh"
              value={heroInput}
              onChange={setHeroInput}
              onSend={handleSendFromHero}
              triggers={triggers}
              triggerPlacement="below"
              showAddButton
              addButtonLabel="导入本地 PDF"
              onAddClick={onPickLocalPdf}
              showVoice={false}
              showModelSelector
              model={selectedModel}
              onModelChange={onModelChange}
              contextChips={contextChips}
              onRemoveContextChip={onRemoveContextChip}
              onAddContextChip={onAddContextChip}
              minRows={2}
              placeholder={
                heroDragKind === 'paper'
                  ? '松开论文卡片，附加到本次提问或对比上下文…'
                  : heroDragKind === 'file'
                    ? '松开 PDF 文件，立即导入到书架…'
                    : '粘贴 arXiv / Hugging Face 链接直接导入，拖入本地 PDF，或让 AI 帮你找论文、做对比…'
              }
              leftSlot={
                <div className="pr-hero-quick-actions" aria-label="快捷操作">
                  <button
                    type="button"
                    className="pr-quick-action-pill"
                    onClick={() => triggerHeroPrompt('/hf 推荐今日热门论文', true)}
                  >
                    今日热门论文
                  </button>
                  <button
                    type="button"
                    className="pr-quick-action-pill"
                    onClick={() => triggerHeroPrompt('帮我找几篇关于 ', false)}
                  >
                    按主题找论文
                  </button>
                  <button
                    type="button"
                    className="pr-quick-action-pill"
                    onClick={() =>
                      papers.length >= 2
                        ? triggerHeroPrompt('请对比我书架中论文的核心方法、创新点与主要结论', true)
                        : triggerHeroPrompt('请帮我对比几篇论文的核心思路：', false)
                    }
                  >
                    对比已读论文
                  </button>
                  {(importing || activeImportCount > 0) && (
                    <button
                      type="button"
                      className="pr-hero-ingesting pr-hero-ingesting-btn"
                      onClick={() => onShowImportQueue?.()}
                      title="查看论文导入进度"
                    >
                      <span className="pr-dot-pulse" />
                      <span>
                        {activeImportCount > 0
                          ? `正在导入 (${activeImportCount}) · 查看进度`
                          : '导入中…'}
                      </span>
                    </button>
                  )}
                </div>
              }
            />
          </section>

          {/* AI 智能论文推荐 — Real LLM API Curated Recommendations */}
          <UiRecommendationGrid
            variant="card"
            className="pr-bookshelf-ai-recs"
            title="AI 智能论文推荐"
            subtitle={
              papers.length > 0
                ? '结合你的书架研究方向精选延伸与前沿论文'
                : '经典与前沿必读论文精选'
            }
            icon={null}
            columns={2}
            loading={loadingAiRecs && aiRecs.length === 0}
            skeletonCount={4}
            refreshLabel="换一批"
            refreshing={refreshingAiRecs}
            onRefresh={() => void loadBookshelfRecs(true)}
          >
            {aiRecs.map((rec) => {
              const existingPaper = rec.arxivId
                ? paperByArxivId.get(rec.arxivId.toLowerCase()) ?? null
                : null
              const isImportingThis = importingRecId === rec.id
              const metaParts: string[] = []
              if (rec.arxivId) metaParts.push(`arXiv:${rec.arxivId}`)
              if (rec.year) metaParts.push(rec.year)
              if (rec.tags[0]) metaParts.push(rec.tags[0])

              return (
                <UiRecommendationCard
                  key={rec.id}
                  className="pr-bookshelf-rec-card"
                  category={rec.topic}
                  tone={existingPaper ? 'success' : rec.arxivId ? 'accent' : 'neutral'}
                  icon={<FileTextIcon size={14} />}
                  title={
                    <span className="pr-rec-title-stack">
                      <span className="pr-rec-title-main">{rec.zhTitle || rec.title}</span>
                      {rec.zhTitle && rec.zhTitle !== rec.title && (
                        <span className="pr-rec-title-en">{rec.title}</span>
                      )}
                    </span>
                  }
                  description={rec.rationale}
                  meta={metaParts.join(' · ') || undefined}
                  disabled={importing && !existingPaper}
                  actionLabel={
                    existingPaper
                      ? '打开阅读'
                      : isImportingThis
                        ? '导入中…'
                        : rec.arxivId
                          ? '一键导入'
                          : 'AI 检索'
                  }
                  onClick={() => {
                    if (existingPaper) {
                      onOpenPaper(existingPaper)
                      return
                    }
                    if (rec.arxivId) {
                      setImportingRecId(rec.id)
                      void onImportArxiv(rec.arxivId).finally(() => {
                        setImportingRecId((cur) => (cur === rec.id ? null : cur))
                      })
                      return
                    }
                    void onSubmitOmnibox(
                      `请帮我检索论文《${rec.title}》（${rec.zhTitle || ''}），确认它的 arXiv 编号与核心亮点，并询问是否添加到书架。`,
                    )
                  }}
                />
              )
            })}
          </UiRecommendationGrid>

          {/* Auto-Tag Filter Bar */}
          {papers.length > 0 && (
            <div className="pr-library-section-wrap">
              <UiSectionHeader
                title="我的论文书架"
                badge={<UiBadge tone="neutral" size="sm" className="dsh-num">{papers.length}</UiBadge>}
              />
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
                {tagStats.slice(0, 8).map(({ tag, count }) => (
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
            </div>
          )}

          {/* Empty Library State */}
          {papers.length === 0 ? (
            <div className="pr-home-empty-wrap">
              <div className="pr-welcome-tray">
                <div className="pr-welcome-card">
                  <div className="pr-welcome-kicker">全屏书架 · 保留排版 KaTeX 翻译 · AI 论文发现</div>
                  <h1 className="pr-welcome-title">开始精读你的下一篇论文</h1>
                  <p className="pr-welcome-desc">
                    在上方粘贴任意 arXiv / Hugging Face 论文链接、拖入本地 PDF，或点击上方「AI 智能论文推荐」一键导入精读。
                  </p>
                  <div className="pr-welcome-or">
                    <UiButton variant="primary" size="md" onClick={onPickLocalPdf} disabled={importing}>
                      选择本地 PDF 文件…
                    </UiButton>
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
            <UiEmptyState
              icon={<SearchIcon size={20} />}
              title="没有匹配的论文"
              description="试试更换搜索关键词或清除当前标签筛选。"
              action={
                <UiButton
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setActiveTag(null)
                    setSearchQuery('')
                  }}
                >
                  清除筛选
                </UiButton>
              }
            />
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
                    draggable
                    onDragStart={(e) => {
                      const payload: PaperDragPayload = {
                        id: paper.id,
                        title: paper.title,
                        zhTitle: paper.zhTitle,
                        arxivId: paper.arxivId,
                      }
                      e.dataTransfer.setData(PAPER_DRAG_MIME, JSON.stringify(payload))
                      e.dataTransfer.setData('text/plain', paper.zhTitle || paper.title)
                      e.dataTransfer.effectAllowed = 'copy'
                    }}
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

                    <div className="pr-paper-summary-area">
                      {metaGenerating ? (
                        <div className="pr-meta-generating">
                          <span className="pr-dot-pulse" />
                          <span>正在提炼中文摘要…</span>
                        </div>
                      ) : (
                        <>
                          {displaySummary && <p className="pr-paper-summary">{displaySummary}</p>}
                          {(metaError || (!paper.summary && paper.metaStatus !== 'done')) && (
                            <div className="pr-meta-retry-row">
                              <span className="pr-meta-retry-hint">
                                {metaError ? paper.metaError || '摘要生成失败' : '尚未生成中文摘要'}
                              </span>
                              <button
                                type="button"
                                className="pr-mini-btn"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  onRetryMetadata(paper)
                                }}
                              >
                                {metaError ? '重试' : '生成摘要'}
                              </button>
                            </div>
                          )}
                        </>
                      )}
                    </div>

                    <div className="pr-paper-card-footer">
                      <div className="pr-card-tags">
                        {(paper.tags ?? []).slice(0, 2).map((tag) => (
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
                        {(paper.tags?.length ?? 0) > 2 && (
                          <span className="pr-card-tag-more dsh-num">+{(paper.tags?.length ?? 0) - 2}</span>
                        )}
                      </div>

                      <div className="pr-card-progress" title={`已翻译 ${translatedCount} / ${totalPages || '?'} 页`}>
                        <span className="pr-card-progress-text dsh-num">
                          {translatedCount > 0 && totalPages > 0
                            ? `已译 ${translatedCount}/${totalPages}`
                            : totalPages > 0
                              ? '未译'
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
