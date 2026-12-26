/**
 * Right AI Panel powered by unified `AgentOutputView` (`mode="chat"`) from `@deepseek-ai/dsh-app-ui`
 * + official `@changfenhuang/dsh-genui/embed` for `dsh-ui` interactive visuals!
 *
 * - ZERO「当前笔记 / 全局知识库」scope tabs!
 * - On Home -> automatically Global Vault chat (`scopeKey: "vault:global"`).
 * - On a Note -> seamlessly includes the open note as active context alongside any
 *   dragged/selected chips while still searching the entire Obsidian vault!
 */
import React, { useCallback, useState } from 'react'
import {
  AgentOutputView,
  type ChatMessage,
  type CitationTarget,
  type ComposerTriggerConfig,
  type ContextChipItem,
  type HistorySessionItem,
  type LiveActivityState,
  type QuickPromptItem,
  type VisualBlockPayload,
} from '@deepseek-ai/dsh-app-ui'
import type { ActiveCenterView, ContextAttachment } from '../types'
import { renderGenuiVisualBlock } from './GenuiVisualBlock'
import { SUIJI_DRAG_MIME, type SuijiDragPayload } from './VaultSidebar'

export interface RightAgentPaneProps {
  activeView: ActiveCenterView
  activeNoteTitle?: string
  sessions: HistorySessionItem[]
  activeSessionId: string | null
  threadTitle: string
  messages: ChatMessage[]
  timeline?: unknown
  isRunning: boolean
  liveActivity?: LiveActivityState | null
  elapsedSec: number
  lastError: string | null
  attachments: ContextAttachment[]
  triggers?: ComposerTriggerConfig[]
  onAddContextChip?: (chip: ContextChipItem) => void
  onCollapseRight?: () => void
  onSelectSession: (sessionId: string) => void
  onNewSession: () => void
  onDeleteSession: (sessionId: string) => void | Promise<void>
  onRenameSession?: (sessionId: string, nextTitle: string) => void | Promise<void>
  onTogglePinSession?: (sessionId: string, pinned: boolean) => void | Promise<void>
  onSend: (text: string) => void | Promise<void>
  onStop: () => void
  onRemoveAttachment: (id: string) => void
  onDropVaultItem: (payload: SuijiDragPayload) => void
  onCitationClick: (citation: CitationTarget) => void
  onSaveReplyAsNote: (replyText: string) => void
  onExportReplyAs: (replyText: string, format: 'docx' | 'pptx') => void
}

const QUICK_PROMPTS: QuickPromptItem[] = [
  {
    id: 'word-report',
    label: '写 Word 深度报告',
    prompt: '基于知识库与附加材料，梳理核心洞察并撰写结构化深度研究报告',
  },
  {
    id: 'ppt-deck',
    label: '生成 8 页汇报 PPT',
    prompt: '基于知识库提炼核心论点与关键指标，输出一份 8 页汇报 PPT 方案',
  },
  {
    id: 'compare',
    label: '对比核心观点',
    prompt: '对比知识库中相关笔记的核心观点与异同，用 [[笔记标题]] 标明出处',
  },
  {
    id: 'genui-diagram',
    label: '绘制知识脉络图',
    prompt: '梳理当前知识库的脉络关系，并用 ```dsh-ui 输出一张清晰的可视化结构图',
  },
]

export function RightAgentPane({
  activeView,
  activeNoteTitle,
  sessions,
  activeSessionId,
  threadTitle,
  messages,
  timeline,
  isRunning,
  liveActivity,
  elapsedSec,
  lastError,
  attachments,
  triggers,
  onAddContextChip,
  onCollapseRight,
  onSelectSession,
  onNewSession,
  onDeleteSession,
  onRenameSession,
  onTogglePinSession,
  onSend,
  onStop,
  onRemoveAttachment,
  onDropVaultItem,
  onCitationClick,
  onSaveReplyAsNote,
  onExportReplyAs,
}: RightAgentPaneProps) {
  const [dragOver, setDragOver] = useState(false)

  const handleDragOver = (e: React.DragEvent) => {
    if (e.dataTransfer.types.includes(SUIJI_DRAG_MIME)) {
      e.preventDefault()
      e.dataTransfer.dropEffect = 'copy'
      if (!dragOver) setDragOver(true)
    }
  }

  const handleDragLeave = (e: React.DragEvent) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setDragOver(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    setDragOver(false)
    const raw = e.dataTransfer.getData(SUIJI_DRAG_MIME)
    if (!raw) return
    e.preventDefault()
    e.stopPropagation()
    try {
      const payload = JSON.parse(raw) as SuijiDragPayload
      if (payload && payload.id && payload.title) {
        onDropVaultItem(payload)
      }
    } catch {
      // ignore invalid drag data
    }
  }

  const contextChips: ContextChipItem[] = attachments.map((a) => ({
    id: a.id,
    kind: a.kind,
    label: a.label,
    preview: a.content.slice(0, 120),
    meta: a.meta,
  }))

  const lastAssistantMsg = [...messages].reverse().find((m) => m.role === 'assistant' && m.text.trim())

  const renderVisualBlock = useCallback(
    (payload: VisualBlockPayload, idx: number) =>
      renderGenuiVisualBlock(payload, idx, activeSessionId || undefined),
    [activeSessionId],
  )

  const scopeHint =
    activeView === 'note' && activeNoteTitle
      ? `全库 + ${activeNoteTitle.slice(0, 12)}`
      : '全局对话'

  return (
    <div
      className={`sj-right-panel-inner ${dragOver ? 'is-drag-over' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="sj-agent-view-host">
        <AgentOutputView
          mode="chat"
          locale="zh"
          compactMode
          stepDisplayMode="concise"
          collapsedReplyMode="final-only"
          timelineAutoCollapse={true}
          showHeader
          threadTitle={threadTitle}
          scopeLabel={scopeHint}
          headerActions={
            onCollapseRight ? (
              <button
                type="button"
                className="dui-icon-btn dui-icon-btn-sm sj-pane-toggle-embedded"
                onClick={onCollapseRight}
                title="收起右侧 AI 面板"
                aria-label="收起右侧 AI 面板"
              >
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <rect x="2" y="2.5" width="12" height="11" rx="2" />
                  <path d="M10 2.5v11" />
                </svg>
              </button>
            ) : undefined
          }
          sessions={sessions}
          activeSessionId={activeSessionId || undefined}
          onSelectSession={onSelectSession}
          onNewSession={onNewSession}
          onDeleteSession={onDeleteSession}
          onRenameSession={onRenameSession}
          onTogglePinSession={onTogglePinSession}
          messages={messages}
          timeline={timeline}
          emptyTitle="随时问答、记灵感或分析链接"
          emptyDescription="拖入左侧笔记、划词引用，或直接输入 # 标签 / @ 引用 / 命令。"
          quickPrompts={QUICK_PROMPTS}
          renderVisualBlock={renderVisualBlock}
          onCitationClick={onCitationClick}
          isRunning={isRunning}
          liveActivity={liveActivity}
          elapsedSec={elapsedSec}
          lastError={lastError}
          contextChips={contextChips}
          onRemoveContextChip={onRemoveAttachment}
          onAddContextChip={onAddContextChip}
          triggers={triggers}
          showComposer
          showVoice
          placeholder="问知识库、随手记灵感、贴链接分析…（输入 # @ / 触发补全）"
          onSend={onSend}
          onStop={onStop}
        />
      </div>

      {lastAssistantMsg && !isRunning && (
        <div className="sj-reply-convert-bar">
          <button
            type="button"
            className="sj-ghost-btn sj-ghost-btn-xs"
            onClick={() => onSaveReplyAsNote(lastAssistantMsg.text)}
          >
            存为双链笔记
          </button>
          <button
            type="button"
            className="sj-ghost-btn sj-ghost-btn-xs"
            onClick={() => onExportReplyAs(lastAssistantMsg.text, 'docx')}
          >
            导出 Word
          </button>
          <button
            type="button"
            className="sj-ghost-btn sj-ghost-btn-xs"
            onClick={() => onExportReplyAs(lastAssistantMsg.text, 'pptx')}
          >
            导出 PPT
          </button>
        </div>
      )}

      {dragOver && (
        <div className="sj-panel-drop-hint" aria-hidden="true">
          松开即可将笔记作为 AI 上下文
        </div>
      )}
    </div>
  )
}
