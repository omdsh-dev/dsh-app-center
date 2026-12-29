/**
 * 「主页」Hub (`HomeHub.tsx`) — Calm, Focused Unified Omnibox + Recent Notes:
 *   1. Clean 44px Unified Topbar: clear `主页` title on left + single quiet `AI 助手` toggle on right.
 *   2. Centered Hero `<ChatComposer variant="hero" />` from `dsh-app-center-ui`:
 *      - NEVER disabled while `chatRunning` is true — users can always launch a brand-new
 *        parallel session from HomeHub without interrupting running background sessions!
 *      - Includes global `ModelSelectorPopover`, `#`/`@`/`/` triggers, context chips,
 *        file picker (`+`), drag-and-drop file ingest, and zero-TCC Helper voice.
 *   3. Calm, Airy Recent Notes Grid (up to 6 clean cards: Title + 2-line excerpt + quiet folder/date).
 */
import React, { useMemo, useState } from 'react'
import { PanelLeftOpen, Sparkles } from 'lucide-react'
import {
  ChatComposer,
  type ComposerTriggerConfig,
  type ContextChipItem,
  type DuiModelSelection,
} from 'dsh-app-center-ui'
import type { KnowledgeItem } from '../types'

export interface HomeHubProps {
  items: KnowledgeItem[]
  ingestingCount: number
  onShowIngestQueue?: () => void
  triggers?: ComposerTriggerConfig[]
  selectedModel: DuiModelSelection | null
  onModelChange: (next: DuiModelSelection) => void | Promise<void>
  contextChips?: ContextChipItem[]
  onRemoveContextChip?: (id: string) => void
  onAddContextChip?: (chip: ContextChipItem) => void
  leftOpen?: boolean
  rightOpen?: boolean
  onToggleLeft?: () => void
  onToggleRight?: () => void
  onSubmitInput: (rawText: string) => void
  onPickFiles: () => void
  onDropFiles: (files: File[]) => void
  onSelectNote: (id: string) => void
}

function formatQuietDate(iso?: string): string {
  if (!iso) return ''
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  const now = new Date()
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const startOfTarget = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime()
  const diffDays = Math.round((startOfToday - startOfTarget) / 86400000)
  if (diffDays === 0) return '今天'
  if (diffDays === 1) return '昨天'
  if (date.getFullYear() === now.getFullYear()) {
    return `${date.getMonth() + 1}月${date.getDate()}日`
  }
  return `${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()}`
}

export function HomeHub({
  items,
  ingestingCount,
  onShowIngestQueue,
  triggers,
  selectedModel,
  onModelChange,
  contextChips,
  onRemoveContextChip,
  onAddContextChip,
  leftOpen = true,
  rightOpen = false,
  onToggleLeft,
  onToggleRight,
  onSubmitInput,
  onPickFiles,
  onDropFiles,
  onSelectNote,
}: HomeHubProps) {
  const [inputVal, setInputVal] = useState('')
  const [cardDragOver, setCardDragOver] = useState(false)

  const recentItems = useMemo(() => items.slice(0, 6), [items])

  const handleSendFromHero = (rawText: string) => {
    const trimmed = rawText.trim()
    if (!trimmed) return
    setInputVal('')
    onSubmitInput(trimmed)
  }

  return (
    <div className="sj-center-inner">
      {/* 1. Clean 44px Unified Topbar */}
      <header className="sj-ctx-bar sj-home-topbar">
        <div className="sj-ctx-left">
          {!leftOpen && onToggleLeft && (
            <button
              type="button"
              className="sj-icon-btn sj-pane-toggle-embedded"
              onClick={onToggleLeft}
              title="展开目录栏"
              aria-label="展开目录栏"
            >
              <PanelLeftOpen size={15} strokeWidth={1.7} />
            </button>
          )}
          <span className="sj-topbar-page-title">主页</span>
        </div>

        <div className="sj-ctx-right">
          {onToggleRight && (
            <button
              type="button"
              className={`sj-ai-toggle-btn ${rightOpen ? 'is-active' : ''}`}
              onClick={onToggleRight}
              title={rightOpen ? '收起 AI 助手' : '打开 AI 助手'}
              aria-label={rightOpen ? '收起 AI 助手' : '打开 AI 助手'}
            >
              <Sparkles size={13.5} strokeWidth={1.75} aria-hidden="true" />
              <span>AI 助手</span>
            </button>
          )}
        </div>
      </header>

      <div className="sj-home-scroll">
        <div className="sj-home-inner">
          {/* 2. Centered Spacious Hero Composer */}
          <section
            className={`sj-hero-tray ${cardDragOver ? 'is-drag-over' : ''}`}
            aria-label="随记快速记录与提问"
            onDragOver={(e) => {
              if (e.dataTransfer.types.includes('Files')) {
                e.preventDefault()
                setCardDragOver(true)
              }
            }}
            onDragLeave={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setCardDragOver(false)
              }
            }}
            onDrop={(e) => {
              const files = Array.from(e.dataTransfer.files || [])
              if (files.length > 0) {
                e.preventDefault()
                setCardDragOver(false)
                // Do NOT call stopPropagation() here if window listener handles overlay reset,
                // or mark event handled so window listener clears overlay without double-ingesting!
                ;(e.nativeEvent as DragEvent & { __suijiHandled?: boolean }).__suijiHandled = true
                onDropFiles(files)
              }
            }}
          >
            <ChatComposer
              variant="hero"
              locale="zh"
              value={inputVal}
              onChange={setInputVal}
              onSend={handleSendFromHero}
              triggers={triggers}
              triggerPlacement="below"
              showAddButton
              addButtonLabel="导入本地文件"
              onAddClick={onPickFiles}
              showVoice
              showModelSelector
              model={selectedModel}
              onModelChange={onModelChange}
              contextChips={contextChips}
              onRemoveContextChip={onRemoveContextChip}
              onAddContextChip={onAddContextChip}
              minRows={3}
              placeholder={
                cardDragOver
                  ? '松开文件，立即转为 Markdown 并保留原件…'
                  : '随手记灵感、粘贴链接入库，或向知识库提问…'
              }
              leftSlot={
                <div className="sj-hero-quiet-hint">
                  {ingestingCount > 0 ? (
                    <button
                      type="button"
                      className="sj-hero-ingesting sj-hero-ingesting-btn"
                      onClick={onShowIngestQueue}
                    >
                      <span className="sj-spinner" />
                      正在入库 ({ingestingCount}) · 查看进度
                    </button>
                  ) : (
                    <span>拖入任意文件转为 Markdown 并留原件，或粘贴链接、语音口述</span>
                  )}
                </div>
              }
            />
          </section>

          {/* 3. Calm, Airy Recent Notes */}
          {recentItems.length > 0 && (
            <section className="sj-home-recent" aria-label="最近笔记">
              <div className="sj-section-head">
                <span className="sj-section-label">最近笔记</span>
              </div>
              <div className="sj-recent-grid">
                {recentItems.map((it) => {
                  const dateLabel = formatQuietDate(it.updatedAt || it.createdAt)
                  return (
                    <button
                      key={it.id}
                      type="button"
                      className="sj-recent-card"
                      onClick={() => onSelectNote(it.id)}
                    >
                      <div className="sj-recent-card-title">{it.title}</div>
                      <div className="sj-recent-card-excerpt">
                        {it.excerpt || it.summary || '点击打开继续编辑…'}
                      </div>
                      <div className="sj-recent-card-meta">
                        <span>{it.topic || '根目录'}</span>
                        {dateLabel && (
                          <>
                            <span className="sj-fact-dot">·</span>
                            <span className="dui-num">{dateLabel}</span>
                          </>
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}
