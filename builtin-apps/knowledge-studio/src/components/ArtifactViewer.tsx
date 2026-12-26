/**
 * Inline Word (.docx) A4 Print Preview & 16:9 PowerPoint (.pptx) Slide Stage Viewer.
 * Rendered seamlessly inside the Center Pane whenever an exported artifact is opened
 * from the unified Vault tree — zero top mode tabs needed!
 */
import React, { useEffect, useState } from 'react'
import { MarkdownRich } from '@deepseek-ai/dsh-app-ui'
import type { ExportRecord, PptDeckSpec, PptSlide, PptThemeId, WordBlock, WordDocumentSpec } from '../types'

export interface ArtifactViewerProps {
  record: ExportRecord
  leftOpen?: boolean
  rightOpen?: boolean
  onToggleLeft?: () => void
  onToggleRight?: () => void
  onBackToNotes: () => void
  onExportDocx: (spec: WordDocumentSpec, record: ExportRecord) => void
  onExportMarkdown: (spec: WordDocumentSpec) => void
  onExportPptx: (spec: PptDeckSpec, record: ExportRecord) => void
  onChangePptTheme: (record: ExportRecord, theme: PptThemeId) => void
  onRevealFile: (path: string) => void
  onOpenExternal: (path: string) => void
}

function WordBlockView({ block }: { block: WordBlock }) {
  switch (block.type) {
    case 'paragraph':
      return <MarkdownRich text={block.text} className="sj-doc-p" />
    case 'bullet_list':
      return (
        <ul className="sj-doc-ul">
          {block.items.map((it, i) => (
            <li key={i}>
              <MarkdownRich text={it} />
            </li>
          ))}
        </ul>
      )
    case 'numbered_list':
      return (
        <ol className="sj-doc-ol">
          {block.items.map((it, i) => (
            <li key={i}>
              <MarkdownRich text={it} />
            </li>
          ))}
        </ol>
      )
    case 'callout':
      return (
        <div className="sj-doc-callout">
          {block.title && <div className="sj-doc-callout-title">{block.title}</div>}
          <MarkdownRich text={block.text} className="sj-doc-callout-body" />
        </div>
      )
    case 'quote':
      return (
        <blockquote className="sj-doc-quote">
          <MarkdownRich text={block.text} />
        </blockquote>
      )
    case 'table':
      return (
        <div className="sj-table-wrap">
          <table className="sj-doc-table">
            <thead>
              <tr>
                {block.headers.map((h, i) => (
                  <th key={i}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td key={ci}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
  }
}

function SlideCanvasBody({
  slide,
  index,
  total,
  deck,
}: {
  slide: PptSlide
  index: number
  total: number
  deck: PptDeckSpec
}) {
  const numStr = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`

  if (slide.layout === 'title') {
    return (
      <div className="sj-slide-hero-card">
        {slide.kicker && <span className="sj-slide-kicker-pill">{slide.kicker}</span>}
        <h2 className="sj-slide-hero-title">{slide.title}</h2>
        {slide.subtitle && <p className="sj-slide-hero-sub">{slide.subtitle}</p>}
        <div className="sj-slide-hero-meta dui-num">
          {deck.author || '随记 · DSH'} · {deck.date || new Date().toISOString().slice(0, 10)}
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="sj-slide-top">
        {slide.kicker && <div className="sj-slide-kicker">{slide.kicker}</div>}
        <h2 className="sj-slide-title">{slide.title}</h2>
      </div>
      <div className="sj-slide-body">
        {slide.layout === 'two-column' ? (
          <div className="sj-slide-cols">
            <div className="sj-slide-card">
              <div className="sj-slide-card-head">{slide.leftTitle || '左侧要点'}</div>
              <ul className="sj-slide-bullets">
                {(slide.leftBullets || []).map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
            <div className="sj-slide-card">
              <div className="sj-slide-card-head">{slide.rightTitle || '右侧要点'}</div>
              <ul className="sj-slide-bullets">
                {(slide.rightBullets || []).map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        ) : slide.layout === 'metrics' ? (
          <>
            <div
              className="sj-slide-metrics-grid"
              style={{ ['--metric-cols' as string]: Math.max(1, (slide.metrics || []).slice(0, 4).length) }}
            >
              {(slide.metrics || []).slice(0, 4).map((m, i) => (
                <div key={i} className="sj-slide-metric-card">
                  <div className="sj-slide-metric-val dui-num">{m.value}</div>
                  <div className="sj-slide-metric-label">{m.label}</div>
                  {m.delta && <div className="sj-slide-metric-delta">{m.delta}</div>}
                </div>
              ))}
            </div>
            {slide.summary && <div className="sj-slide-callout-bar">{slide.summary}</div>}
          </>
        ) : slide.layout === 'summary' ? (
          <>
            <div className="sj-slide-card sj-slide-card-grow">
              <div className="sj-slide-card-head">核心结论</div>
              <ol className="sj-slide-num-list">
                {(slide.takeaways && slide.takeaways.length > 0 ? slide.takeaways : slide.bullets || []).map(
                  (t, i) => (
                    <li key={i}>{t}</li>
                  ),
                )}
              </ol>
            </div>
            {slide.nextSteps && slide.nextSteps.length > 0 && (
              <div className="sj-slide-callout-bar">
                <strong>下一步：</strong>
                {slide.nextSteps.join(' · ')}
              </div>
            )}
          </>
        ) : (
          <>
            <div className="sj-slide-card sj-slide-card-grow">
              <ul className="sj-slide-bullets">
                {(slide.bullets || []).map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
            {slide.callout && <div className="sj-slide-callout-bar">{slide.callout}</div>}
          </>
        )}
      </div>
      <div className="sj-slide-footer dui-num">
        <span>{deck.title}</span>
        <span>{numStr}</span>
      </div>
    </>
  )
}

export function ArtifactViewer({
  record,
  leftOpen = true,
  rightOpen = true,
  onToggleLeft,
  onToggleRight,
  onBackToNotes,
  onExportDocx,
  onExportMarkdown,
  onExportPptx,
  onChangePptTheme,
  onRevealFile,
  onOpenExternal,
}: ArtifactViewerProps) {
  const [slideIdx, setSlideIdx] = useState(0)

  useEffect(() => {
    setSlideIdx(0)
  }, [record.id])

  const deck = record.deckSpec
  const slideCount = deck?.slides?.length || 0

  useEffect(() => {
    if (!deck || slideCount <= 1) return
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) return
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault()
        setSlideIdx((i) => Math.min(slideCount - 1, i + 1))
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault()
        setSlideIdx((i) => Math.max(0, i - 1))
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [deck, slideCount])

  if (record.format === 'docx' && record.docSpec) {
    const spec = record.docSpec
    return (
      <div className="sj-center-inner">
        <div className="sj-ctx-bar">
          <div className="sj-ctx-left">
            {!leftOpen && onToggleLeft && (
              <button
                type="button"
                className="sj-icon-btn sj-pane-toggle-embedded"
                onClick={onToggleLeft}
                title="展开目录栏"
                aria-label="展开目录栏"
              >
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <rect x="2" y="2.5" width="12" height="11" rx="2" />
                  <path d="M6 2.5v11" />
                </svg>
              </button>
            )}
            <button type="button" className="sj-ghost-btn" onClick={onBackToNotes}>
              ← 返回笔记
            </button>
            <span className="sj-crumb-sep">/</span>
            <span className="sj-crumb-title">{spec.title}</span>
            <span className="sj-crumb-kind dui-num">{spec.sections.length} 章节</span>
          </div>
          <div className="sj-ctx-right">
            {record.filePath && (
              <>
                <button type="button" className="sj-ghost-btn" onClick={() => onRevealFile(record.filePath!)}>
                  访达
                </button>
                <button type="button" className="sj-ghost-btn" onClick={() => onOpenExternal(record.filePath!)}>
                  打开
                </button>
              </>
            )}
            <button type="button" className="sj-ghost-btn" onClick={() => onExportMarkdown(spec)}>
              导出 .md
            </button>
            <button type="button" className="sj-primary-btn-sm" onClick={() => onExportDocx(spec, record)}>
              导出 .docx
            </button>
            {!rightOpen && onToggleRight && (
              <button
                type="button"
                className="sj-icon-btn sj-pane-toggle-embedded"
                onClick={onToggleRight}
                title="展开右侧 AI 面板"
                aria-label="展开右侧 AI 面板"
              >
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <rect x="2" y="2.5" width="12" height="11" rx="2" />
                  <path d="M10 2.5v11" />
                </svg>
              </button>
            )}
          </div>
        </div>

        <div className="sj-ws-scroll sj-paper-stage">
          <article className="sj-a4-sheet">
            <header className="sj-doc-header">
              <h1 className="sj-doc-h1">{spec.title}</h1>
              {spec.subtitle && <p className="sj-doc-subtitle">{spec.subtitle}</p>}
              <div className="sj-doc-meta dui-num">
                {spec.author || '随记 · DSH'} · {spec.date || new Date().toISOString().slice(0, 10)}
              </div>
            </header>
            {spec.abstract && (
              <div className="sj-doc-callout">
                <div className="sj-doc-callout-title">核心摘要</div>
                <div className="sj-doc-callout-body">{spec.abstract}</div>
              </div>
            )}
            {spec.sections.map((sec, sIdx) => (
              <section key={sIdx} className="sj-doc-section">
                {sec.level === 2 ? (
                  <h3 className="sj-doc-h3">{sec.heading}</h3>
                ) : sec.level === 3 ? (
                  <h4 className="sj-doc-h4">{sec.heading}</h4>
                ) : (
                  <h2 className="sj-doc-h2">{sec.heading}</h2>
                )}
                {sec.blocks.map((blk, bIdx) => (
                  <WordBlockView key={bIdx} block={blk} />
                ))}
              </section>
            ))}
          </article>
        </div>
      </div>
    )
  }

  if (record.format === 'pptx' && deck && deck.slides.length > 0) {
    const safeIdx = Math.max(0, Math.min(deck.slides.length - 1, slideIdx))
    const activeSlide = deck.slides[safeIdx]
    const theme: PptThemeId = deck.theme || 'porcelain'

    return (
      <div className="sj-center-inner">
        <div className="sj-ctx-bar">
          <div className="sj-ctx-left">
            {!leftOpen && onToggleLeft && (
              <button
                type="button"
                className="sj-icon-btn sj-pane-toggle-embedded"
                onClick={onToggleLeft}
                title="展开目录栏"
                aria-label="展开目录栏"
              >
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <rect x="2" y="2.5" width="12" height="11" rx="2" />
                  <path d="M6 2.5v11" />
                </svg>
              </button>
            )}
            <button type="button" className="sj-ghost-btn" onClick={onBackToNotes}>
              ← 返回笔记
            </button>
            <span className="sj-crumb-sep">/</span>
            <span className="sj-crumb-title">{deck.title}</span>
            <span className="sj-crumb-kind dui-num">
              {String(safeIdx + 1).padStart(2, '0')} / {String(deck.slides.length).padStart(2, '0')}
            </span>
          </div>
          <div className="sj-ctx-right">
            <select
              className="sj-crumb-select"
              value={theme}
              aria-label="PPT 主题"
              onChange={(e) => onChangePptTheme(record, e.target.value as PptThemeId)}
            >
              <option value="porcelain">浅瓷 Porcelain</option>
              <option value="cobalt">商务蓝 Cobalt</option>
              <option value="slate">深石墨 Slate</option>
            </select>
            <button
              type="button"
              className="sj-icon-btn"
              disabled={safeIdx <= 0}
              onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
              aria-label="上一页"
            >
              ‹
            </button>
            <button
              type="button"
              className="sj-icon-btn"
              disabled={safeIdx >= deck.slides.length - 1}
              onClick={() => setSlideIdx((i) => Math.min(deck.slides.length - 1, i + 1))}
              aria-label="下一页"
            >
              ›
            </button>
            {record.filePath && (
              <>
                <button type="button" className="sj-ghost-btn" onClick={() => onRevealFile(record.filePath!)}>
                  访达
                </button>
                <button type="button" className="sj-ghost-btn" onClick={() => onOpenExternal(record.filePath!)}>
                  Keynote
                </button>
              </>
            )}
            <button type="button" className="sj-primary-btn-sm" onClick={() => onExportPptx(deck, record)}>
              导出 .pptx
            </button>
            {!rightOpen && onToggleRight && (
              <button
                type="button"
                className="sj-icon-btn sj-pane-toggle-embedded"
                onClick={onToggleRight}
                title="展开右侧 AI 面板"
                aria-label="展开右侧 AI 面板"
              >
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <rect x="2" y="2.5" width="12" height="11" rx="2" />
                  <path d="M10 2.5v11" />
                </svg>
              </button>
            )}
          </div>
        </div>

        <div className="sj-ppt-stage-wrap">
          <div className={`sj-slide-canvas sj-slide-theme-${theme}`} role="region" aria-label="幻灯片预览">
            <SlideCanvasBody slide={activeSlide} index={safeIdx} total={deck.slides.length} deck={deck} />
          </div>

          {activeSlide.notes && (
            <div className="sj-speaker-notes">
              <span className="sj-notes-label">演讲备注</span>
              <p className="sj-notes-text">{activeSlide.notes}</p>
            </div>
          )}
        </div>

        <div className="sj-filmstrip" role="tablist" aria-label="幻灯片缩略图">
          {deck.slides.map((s, idx) => (
            <button
              key={idx}
              type="button"
              className={`sj-thumb ${idx === safeIdx ? 'is-active' : ''}`}
              onClick={() => setSlideIdx(idx)}
            >
              <span className="sj-thumb-num dui-num">{String(idx + 1).padStart(2, '0')}</span>
              <span className="sj-thumb-title">{s.title}</span>
              <span className="sj-thumb-layout">{s.layout}</span>
            </button>
          ))}
        </div>
      </div>
    )
  }

  return null
}
