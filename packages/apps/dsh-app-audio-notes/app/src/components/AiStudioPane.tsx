import React, { useMemo } from 'react'
import {
  ArrowUpRight,
  CheckSquare,
  FileText,
  Globe,
  ListChecks,
  Loader2,
  MessageSquare,
  Quote,
  RefreshCw,
  Sparkles,
  Square,
} from 'lucide-react'
import {
  AgentOutputView,
  MarkdownRich,
  UiButton,
  UiEmptyState,
  UiSegmented,
  UiSelect,
  UiTabs,
  type ChatMessage,
  type CitationTarget,
  type ContextChipItem,
  type DuiModelSelection,
  type HistoryScopeFilterOption,
  type HistorySessionItem,
  type LiveActivityState,
  type QuickPromptItem,
} from 'dsh-app-center-ui'
import {
  formatTimeMs,
  SUMMARY_TEMPLATES,
  type AudioNoteRecord,
  type SummaryTemplateId,
} from '../types'

export interface AiStudioPaneProps {
  record: AudioNoteRecord | null
  activeTab: 'summary' | 'qa'
  qaScope: 'current' | 'global'
  generatingSummary: boolean
  // Unified AgentOutputView chat props
  sessions: HistorySessionItem[]
  activeSessionId: string | null
  threadTitle: string
  messages: ChatMessage[]
  isRunning: boolean
  liveActivity?: LiveActivityState | null
  elapsedSec: number
  lastError: string | null
  contextChips: ContextChipItem[]
  selectedModel: DuiModelSelection | null
  historyScopeFilter: string
  delegating: boolean
  onTabChange: (tab: 'summary' | 'qa') => void
  onScopeChange: (scope: 'current' | 'global') => void
  onHistoryScopeFilterChange: (scopeId: string) => void
  onTemplateChange: (tpl: SummaryTemplateId) => void
  onGenerateSummary: (tpl: SummaryTemplateId) => void
  onToggleActionItem: (itemId: string) => void
  onSeek: (ms: number) => void
  onCitationClick: (citation: CitationTarget) => void
  onSelectSession: (sessionId: string) => void
  onNewSession: () => void
  onDeleteSession: (sessionId: string) => void | Promise<void>
  onRenameSession: (sessionId: string, nextTitle: string) => void | Promise<void>
  onTogglePinSession: (sessionId: string, pinned: boolean) => void | Promise<void>
  onModelChange: (next: DuiModelSelection) => void
  onRemoveContextChip: (id: string) => void
  onAddContextChip: (chip: ContextChipItem) => void
  onSend: (text: string) => void | Promise<void>
  onStop: () => void
  onDelegateToDsh: () => void
}

const QUICK_PROMPTS_CURRENT: QuickPromptItem[] = [
  { id: 'core', label: '提炼核心结论', prompt: '用 3 句话总结这条录音最核心的结论与决定，并附上关键时间戳' },
  { id: 'todos', label: '提取待办事项', prompt: '列出录音中所有明确提到的待办事项、负责人与时间节点' },
  { id: 'risks', label: '梳理分歧与风险', prompt: '有哪些需要进一步核实或存在分歧的观点？请引用原文时间戳说明' },
  { id: 'followup', label: '生成跟进邮件', prompt: '根据这条录音内容，帮我起草一封简洁专业的会后跟进纪要邮件' },
]

const QUICK_PROMPTS_GLOBAL: QuickPromptItem[] = [
  { id: 'themes', label: '汇总跨录音主题', prompt: '综合全部历史录音，汇总近期反复提到的核心主题与关键进展' },
  { id: 'all-todos', label: '整理全部待办', prompt: '梳理所有历史听记中提到的待办事项与跟进项，标明来源录音' },
  { id: 'compare', label: '对比观点变化', prompt: '对比不同历史录音中对同一议题的看法变化与结论演进' },
  { id: 'weekly', label: '生成近期周报', prompt: '基于最近的多条听记记录，整理一份结构化的阶段进展周报' },
]

export function AiStudioPane({
  record,
  activeTab,
  qaScope,
  generatingSummary,
  sessions,
  activeSessionId,
  threadTitle,
  messages,
  isRunning,
  liveActivity,
  elapsedSec,
  lastError,
  contextChips,
  selectedModel,
  historyScopeFilter,
  delegating,
  onTabChange,
  onScopeChange,
  onHistoryScopeFilterChange,
  onTemplateChange,
  onGenerateSummary,
  onToggleActionItem,
  onSeek,
  onCitationClick,
  onSelectSession,
  onNewSession,
  onDeleteSession,
  onRenameSession,
  onTogglePinSession,
  onModelChange,
  onRemoveContextChip,
  onAddContextChip,
  onSend,
  onStop,
  onDelegateToDsh,
}: AiStudioPaneProps) {
  const activeTemplate: SummaryTemplateId = record?.activeTemplate || 'general'
  const summaryDoc = record?.summaries[activeTemplate]

  const historyScopeFilters = useMemo<HistoryScopeFilterOption[]>(() => {
    const list: HistoryScopeFilterOption[] = [{ id: 'all', label: '全部对话' }]
    if (record) {
      list.push({ id: `record:${record.id}`, label: '当前听记' })
    }
    list.push({ id: 'global', label: '跨录音问答' })
    return list
  }, [record])

  return (
    <section className="an-studio" aria-label="AI 智囊面板">
      <UiTabs
        variant="underline"
        size="sm"
        className="an-studio-tabs"
        ariaLabel="AI 智囊模式"
        value={activeTab}
        onChange={(id) => onTabChange(id as 'summary' | 'qa')}
        items={[
          { id: 'summary', label: '要点纪要', icon: <ListChecks size={13.5} /> },
          { id: 'qa', label: 'AI 提问', icon: <MessageSquare size={13.5} /> },
        ]}
        right={
          activeTab === 'qa' && record ? (
            <div className="an-qa-header-controls">
              <UiSegmented
                size="sm"
                ariaLabel="提问范围"
                value={qaScope}
                onChange={(id) => onScopeChange(id as 'current' | 'global')}
                items={[
                  { id: 'current', label: '当前' },
                  {
                    id: 'global',
                    label: '全部',
                    icon: <Globe size={11.5} />,
                    title: '跨全部历史录音检索问答',
                  },
                ]}
              />
              <UiButton
                variant="ghost"
                size="xs"
                iconOnly
                className="an-delegate-icon-btn"
                disabled={delegating}
                icon={<ArrowUpRight size={13.5} />}
                onClick={onDelegateToDsh}
                title="委派给 DSH 主会话进行深度研究"
                aria-label="委派给 DSH 主会话"
              />
            </div>
          ) : undefined
        }
      />

      {activeTab === 'summary' ? (
        <div className="an-summary-panel">
          {!record ? (
            <UiEmptyState
              compact
              icon={<FileText size={18} strokeWidth={1.7} />}
              title="等待选择听记"
              description="选择或录制一条听记后，即可按场景一键提炼要点、时间轴与待办。"
            />
          ) : (
            <>
              <div className="an-summary-controls">
                <div style={{ flex: 1, minWidth: 0 }}>
                  <UiSelect
                    fullWidth
                    value={activeTemplate}
                    options={SUMMARY_TEMPLATES.map((t) => ({ value: t.id, label: t.label }))}
                    onChange={(val) => onTemplateChange(val as SummaryTemplateId)}
                  />
                </div>
                <UiButton
                  variant="primary"
                  size="sm"
                  loading={generatingSummary}
                  icon={!generatingSummary ? <RefreshCw size={13} /> : undefined}
                  disabled={generatingSummary || record.segments.length === 0}
                  onClick={() => onGenerateSummary(activeTemplate)}
                >
                  {summaryDoc ? '重新生成' : '生成要点'}
                </UiButton>
              </div>

              <div className="an-summary-scroll">
                {generatingSummary && !summaryDoc ? (
                  <div className="an-loading-card">
                    <Loader2 size={16} className="an-spin" />
                    <span>正在分析逐字稿并按模板提炼结构化纪要…</span>
                  </div>
                ) : !summaryDoc ? (
                  <UiEmptyState
                    compact
                    icon={<ListChecks size={18} strokeWidth={1.7} />}
                    title={`当前场景：${SUMMARY_TEMPLATES.find((t) => t.id === activeTemplate)?.label || '通用纪要'}`}
                    description={SUMMARY_TEMPLATES.find((t) => t.id === activeTemplate)?.description}
                    action={
                      <UiButton
                        variant="primary"
                        size="sm"
                        icon={<Sparkles size={14} />}
                        disabled={record.segments.length === 0}
                        onClick={() => onGenerateSummary(activeTemplate)}
                      >
                        立即提炼要点纪要
                      </UiButton>
                    }
                  />
                ) : (
                  <div className="an-summary-content">
                    {summaryDoc.overview && (
                      <div className="an-summary-block">
                        <div className="an-block-title">核心概览</div>
                        <p className="an-overview-text">{summaryDoc.overview}</p>
                      </div>
                    )}

                    {summaryDoc.keyPoints.length > 0 && (
                      <div className="an-summary-block">
                        <div className="an-block-title">关键要点</div>
                        <ul className="an-bullet-list">
                          {summaryDoc.keyPoints.map((kp, i) => (
                            <li key={i}>{kp}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {summaryDoc.actionItems.length > 0 && (
                      <div className="an-summary-block">
                        <div className="an-block-title">
                          待办事项 ({summaryDoc.actionItems.filter((a) => a.done).length}/{summaryDoc.actionItems.length})
                        </div>
                        <div className="an-action-list">
                          {summaryDoc.actionItems.map((item) => (
                            <div
                              key={item.id}
                              className={`an-action-item${item.done ? ' is-done' : ''}`}
                            >
                              <button
                                type="button"
                                className="an-action-check"
                                onClick={() => onToggleActionItem(item.id)}
                                aria-label={item.done ? '标记为未完成' : '标记为已完成'}
                              >
                                {item.done ? <CheckSquare size={15} /> : <Square size={15} />}
                              </button>
                              <div className="an-action-body">
                                <span className="an-action-text">{item.text}</span>
                                <div className="an-action-meta">
                                  {item.owner && <span>负责人：{item.owner}</span>}
                                  {item.due && <span>截止：{item.due}</span>}
                                  {typeof item.timeMs === 'number' && (
                                    <button
                                      type="button"
                                      className="an-ts-btn an-tabular"
                                      onClick={() => onSeek(item.timeMs!)}
                                    >
                                      {formatTimeMs(item.timeMs)}
                                    </button>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {summaryDoc.chapters.length > 0 && (
                      <div className="an-summary-block">
                        <div className="an-block-title">章节时间轴</div>
                        <div className="an-chapter-list">
                          {summaryDoc.chapters.map((ch, i) => (
                            <div
                              key={i}
                              className="an-chapter-item"
                              onClick={() => onSeek(ch.startMs)}
                              role="button"
                              tabIndex={0}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') onSeek(ch.startMs)
                              }}
                            >
                              <span className="an-ts-badge an-tabular">{formatTimeMs(ch.startMs)}</span>
                              <div className="an-chapter-copy">
                                <div className="an-chapter-title">{ch.title}</div>
                                <div className="an-chapter-desc">{ch.summary}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {summaryDoc.quotes.length > 0 && (
                      <div className="an-summary-block">
                        <div className="an-block-title">关键原话</div>
                        <div className="an-quote-list">
                          {summaryDoc.quotes.map((q, i) => (
                            <div key={i} className="an-quote-card">
                              <Quote size={13} className="an-quote-icon" />
                              <div>
                                <p className="an-quote-text">{q.text}</p>
                                <div className="an-quote-meta">
                                  {q.speaker && <span>{q.speaker}</span>}
                                  {typeof q.timeMs === 'number' && (
                                    <button
                                      type="button"
                                      className="an-ts-btn an-tabular"
                                      onClick={() => onSeek(q.timeMs!)}
                                    >
                                      {formatTimeMs(q.timeMs)}
                                    </button>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {summaryDoc.markdown && !summaryDoc.overview && (
                      <MarkdownRich text={summaryDoc.markdown} onCitationClick={onCitationClick} />
                    )}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      ) : (
        <div className="an-qa-panel">
          <div className="an-agent-host">
            <AgentOutputView
              mode="chat"
              locale="zh"
              compactMode
              stepDisplayMode="concise"
              collapsedReplyMode="final-only"
              showHeader
              threadTitle={threadTitle}
              sessions={sessions}
              activeSessionId={activeSessionId || undefined}
              historyScopeFilters={historyScopeFilters}
              activeHistoryScopeFilter={historyScopeFilter}
              onHistoryScopeFilterChange={onHistoryScopeFilterChange}
              onSelectSession={onSelectSession}
              onNewSession={onNewSession}
              onDeleteSession={onDeleteSession}
              onRenameSession={onRenameSession}
              onTogglePinSession={onTogglePinSession}
              messages={messages}
              emptyTitle={qaScope === 'global' ? '跨全部历史录音智能检索问答' : '基于当前逐字稿即时问答'}
              emptyDescription={
                qaScope === 'global'
                  ? '基于本地 SQLite FTS5 全文检索全部历史听记并综合回答，支持点击引用溯源跳转。'
                  : '回答自动附上可点击的时间戳标签，也可在左侧逐字稿中划词引用追问。'
              }
              quickPrompts={qaScope === 'global' ? QUICK_PROMPTS_GLOBAL : QUICK_PROMPTS_CURRENT}
              onCitationClick={onCitationClick}
              isRunning={isRunning}
              liveActivity={liveActivity}
              elapsedSec={elapsedSec}
              lastError={lastError}
              contextChips={contextChips}
              onRemoveContextChip={onRemoveContextChip}
              onAddContextChip={onAddContextChip}
              showComposer
              showVoice
              showModelSelector
              model={selectedModel}
              onModelChange={onModelChange}
              placeholder={
                qaScope === 'global'
                  ? '向全部历史录音提问…'
                  : '对当前听记提问，或在左侧划词引用追问…'
              }
              onSend={(text) => onSend(text)}
              onStop={onStop}
            />
          </div>
        </div>
      )}
    </section>
  )
}
