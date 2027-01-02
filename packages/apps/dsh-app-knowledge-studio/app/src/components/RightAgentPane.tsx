/**
 * Right AI Panel powered by unified `AgentOutputView` (`mode="chat"`) from `dsh-app-center-ui`
 * + official `@changfenhuang/dsh-genui/embed` for `dsh-ui` interactive visuals!
 *
 * - Unified `ChatComposer` with `showModelSelector`, Steer/Queue (`onSend(text, mode)`),
 *   `queuedCount`, and live History running/unread badges.
 * - Custom right-click `ContextMenu` (`新建对话`, `清空已附加内容`, `复制最新回复`,
 *   `将最新回复存为双链笔记`, `导出最新回复为 Word`, `导出最新回复为 PPT`).
 */
import React, { useCallback, useMemo, useState } from 'react'
import {
  Copy,
  FileDown,
  FilePlus2,
  MessageSquarePlus,
  PanelRightClose,
  Presentation,
  XCircle,
} from 'lucide-react'
import {
  AgentOutputView,
  UiButton,
  type ChatComposerSendMode,
  type ChatMessage,
  type CitationTarget,
  type ComposerTriggerConfig,
  type ContextChipItem,
  type DuiModelSelection,
  type HistorySessionItem,
  type ImageUrlResolver,
  type LiveActivityState,
  type QuickPromptItem,
  type VisualBlockPayload,
} from 'dsh-app-center-ui'
import type { ActiveCenterView, ContextAttachment } from '../types'
import { ContextMenu, type ContextMenuEntry } from './ContextMenu'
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
  queuedCount?: number
  liveActivity?: LiveActivityState | null
  elapsedSec: number
  lastError: string | null
  attachments: ContextAttachment[]
  triggers?: ComposerTriggerConfig[]
  selectedModel: DuiModelSelection | null
  onModelChange: (next: DuiModelSelection) => void | Promise<void>
  onAddContextChip?: (chip: ContextChipItem) => void
  onClearAttachments?: () => void
  onCopyText?: (text: string, label?: string) => void
  onCollapseRight?: () => void
  onSelectSession: (sessionId: string) => void
  onNewSession: () => void
  onDeleteSession: (sessionId: string) => void | Promise<void>
  onRenameSession?: (sessionId: string, nextTitle: string) => void | Promise<void>
  onTogglePinSession?: (sessionId: string, pinned: boolean) => void | Promise<void>
  onSend: (text: string, mode?: ChatComposerSendMode) => void | Promise<void>
  onStop: () => void
  onRemoveAttachment: (id: string) => void
  onDropVaultItem: (payload: SuijiDragPayload) => void
  onCitationClick: (citation: CitationTarget) => void
  resolveImageUrl?: ImageUrlResolver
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
  queuedCount = 0,
  liveActivity,
  elapsedSec,
  lastError,
  attachments,
  triggers,
  selectedModel,
  onModelChange,
  onAddContextChip,
  onClearAttachments,
  onCopyText,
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
  resolveImageUrl,
  onSaveReplyAsNote,
  onExportReplyAs,
}: RightAgentPaneProps) {
  const [dragOver, setDragOver] = useState(false)
  const [ctxMenu, setCtxMenu] = useState<{ x: number; y: number } | null>(null)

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

  const resolvedHeaderTitle =
    threadTitle && threadTitle !== '随记 AI 对话' ? threadTitle : 'AI 助手'

  const ctxMenuEntries = useMemo<ContextMenuEntry[]>(() => {
    const list: ContextMenuEntry[] = [
      {
        id: 'ai-new-chat',
        label: '新建对话',
        icon: <MessageSquarePlus size={14} strokeWidth={1.65} />,
        onSelect: () => onNewSession(),
      },
    ]

    if (attachments.length > 0 && onClearAttachments) {
      list.push({
        id: 'ai-clear-att',
        label: `清空已附加内容 (${attachments.length})`,
        icon: <XCircle size={14} strokeWidth={1.65} />,
        onSelect: () => onClearAttachments(),
      })
    }

    if (lastAssistantMsg) {
      list.push({ type: 'separator', id: 'ai-sep-reply' })
      list.push({
        id: 'ai-copy-reply',
        label: '复制最新回复',
        icon: <Copy size={14} strokeWidth={1.65} />,
        onSelect: () => {
          if (onCopyText) {
            onCopyText(lastAssistantMsg.text, '已复制最新回复')
          } else {
            void navigator.clipboard?.writeText?.(lastAssistantMsg.text).catch(() => {})
          }
        },
      })
      list.push({
        id: 'ai-save-note',
        label: '将最新回复存为双链笔记',
        icon: <FilePlus2 size={14} strokeWidth={1.65} />,
        onSelect: () => onSaveReplyAsNote(lastAssistantMsg.text),
      })
      list.push({
        id: 'ai-export-word',
        label: '导出最新回复为 Word',
        icon: <FileDown size={14} strokeWidth={1.65} />,
        onSelect: () => onExportReplyAs(lastAssistantMsg.text, 'docx'),
      })
      list.push({
        id: 'ai-export-ppt',
        label: '导出最新回复为 PPT',
        icon: <Presentation size={14} strokeWidth={1.65} />,
        onSelect: () => onExportReplyAs(lastAssistantMsg.text, 'pptx'),
      })
    }

    return list
  }, [
    attachments.length,
    lastAssistantMsg,
    onClearAttachments,
    onCopyText,
    onExportReplyAs,
    onNewSession,
    onSaveReplyAsNote,
  ])

  const handleContextMenu = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement | null
    if (target?.closest('textarea, input')) return
    e.preventDefault()
    setCtxMenu({ x: e.clientX, y: e.clientY })
  }

  return (
    <div
      className={`sj-right-panel-inner ${dragOver ? 'is-drag-over' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onContextMenu={handleContextMenu}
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
          threadTitle={resolvedHeaderTitle}
          headerActions={
            onCollapseRight ? (
              <UiButton
                variant="ghost"
                size="xs"
                iconOnly
                icon={<PanelRightClose size={14} strokeWidth={1.7} />}
                onClick={onCollapseRight}
                title="收起 AI 助手"
                aria-label="收起 AI 助手"
              />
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
          resolveImageUrl={resolveImageUrl}
          isRunning={isRunning}
          queuedCount={queuedCount}
          supportSteerQueue={true}
          liveActivity={liveActivity}
          elapsedSec={elapsedSec}
          lastError={lastError}
          contextChips={contextChips}
          onRemoveContextChip={onRemoveAttachment}
          onAddContextChip={onAddContextChip}
          triggers={triggers}
          showComposer
          showVoice
          showModelSelector
          model={selectedModel}
          onModelChange={onModelChange}
          placeholder="问知识库、随手记灵感、贴链接分析…（输入 # @ / 触发补全）"
          onSend={onSend}
          onStop={onStop}
        />
      </div>

      {lastAssistantMsg && !isRunning && (
        <div className="sj-reply-convert-bar dui-scroll-hidden" aria-label="转化最新回复">
          <button
            type="button"
            className="sj-reply-convert-btn"
            onClick={() => onSaveReplyAsNote(lastAssistantMsg.text)}
          >
            <FilePlus2 size={12} strokeWidth={1.65} />
            <span>存为双链笔记</span>
          </button>
          <button
            type="button"
            className="sj-reply-convert-btn"
            onClick={() => onExportReplyAs(lastAssistantMsg.text, 'docx')}
          >
            <FileDown size={12} strokeWidth={1.65} />
            <span>导出 Word</span>
          </button>
          <button
            type="button"
            className="sj-reply-convert-btn"
            onClick={() => onExportReplyAs(lastAssistantMsg.text, 'pptx')}
          >
            <Presentation size={12} strokeWidth={1.65} />
            <span>导出 PPT</span>
          </button>
        </div>
      )}

      {dragOver && (
        <div className="sj-panel-drop-hint" aria-hidden="true">
          松开即可将笔记作为 AI 上下文
        </div>
      )}

      <ContextMenu
        open={Boolean(ctxMenu)}
        x={ctxMenu?.x ?? 0}
        y={ctxMenu?.y ?? 0}
        entries={ctxMenuEntries}
        ariaLabel="右侧 AI 快捷菜单"
        onClose={() => setCtxMenu(null)}
      />
    </div>
  )
}
