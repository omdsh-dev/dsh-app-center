import React, { useMemo, useState } from 'react'
import { UiButton, VoiceButton } from 'dsh-app-center-ui'
import type { WorkflowDefinition } from '../types.ts'
import { ClockIcon, FolderIcon, MonitorIcon, PlusIcon, SparkleIcon, TableIcon } from './Icons.tsx'

const FEATURED_STARTER_IDS = [
  'starter-daily-briefing',
  'starter-batch-form-fill',
  'starter-downloads-tidy',
]

export interface PromptHeroProps {
  starters: WorkflowDefinition[]
  generating: boolean
  feedback: { tone: 'loading' | 'success' | 'error'; message: string } | null
  onDismissFeedback: () => void
  onGenerate: (idea: string) => Promise<void>
  onCreateBlank: () => void
  onSelectTemplate: (wf: WorkflowDefinition) => void
}

function StarterIcon({ wf }: { wf: WorkflowDefinition }) {
  if (wf.category === 'batch') return <MonitorIcon size={15} />
  if (wf.category === 'files') return <FolderIcon size={15} />
  if (wf.category === 'monitor') return <ClockIcon size={15} />
  return <TableIcon size={15} />
}

export function PromptHero({
  starters,
  generating,
  feedback,
  onDismissFeedback,
  onGenerate,
  onCreateBlank,
  onSelectTemplate,
}: PromptHeroProps) {
  const [prompt, setPrompt] = useState('')

  const featuredStarters = useMemo(() => {
    const picked: WorkflowDefinition[] = []
    for (const id of FEATURED_STARTER_IDS) {
      const found = starters.find((s) => s.id === id)
      if (found) picked.push(found)
    }
    if (picked.length < 3) {
      for (const s of starters) {
        if (!picked.some((p) => p.id === s.id)) {
          picked.push(s)
          if (picked.length === 3) break
        }
      }
    }
    return picked.slice(0, 3)
  }, [starters])

  const handleSubmit = async (ev?: React.FormEvent) => {
    ev?.preventDefault()
    if (!prompt.trim() || generating) return
    await onGenerate(prompt)
    setPrompt('')
  }

  return (
    <div className="fp-hero-wrap">
      <div className="fp-hero-inner">
        <div className="fp-hero-head">
          <h1 className="fp-hero-title">你想自动完成什么事？</h1>
          <p className="fp-hero-sub">
            用一句话说明目标，智流会自动拆解成清晰可编辑的步骤，支持定时运行与桌面操作。
          </p>
        </div>

        <form className="fp-hero-composer" onSubmit={(e) => void handleSubmit(e)}>
          <textarea
            className="fp-hero-textarea"
            rows={3}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault()
                void handleSubmit()
              }
            }}
            placeholder="例如：每天早 9 点整理热点资讯与待办，汇总成简报存入随记…"
            aria-label="描述你想自动完成的任务"
          />
          <div className="fp-hero-composer-bar">
            <div className="fp-hero-composer-left">
              <VoiceButton
                locale="zh"
                onTranscript={(text) =>
                  setPrompt((prev) => (prev.trim() ? `${prev.trim()} ${text}` : text))
                }
              />
              <UiButton
                variant="ghost"
                size="sm"
                icon={<PlusIcon size={12} />}
                onClick={onCreateBlank}
              >
                空白创建
              </UiButton>
            </div>
            <UiButton
              type="submit"
              variant="primary"
              size="md"
              icon={<SparkleIcon size={13} />}
              loading={generating}
              disabled={!prompt.trim()}
            >
              {generating ? '正在生成流程…' : '生成流程'}
            </UiButton>
          </div>
        </form>

        {feedback && (
          <div
            className={`fp-hero-feedback is-${feedback.tone}`}
            role={feedback.tone === 'error' ? 'alert' : 'status'}
          >
            <span>{feedback.message}</span>
            {feedback.tone !== 'loading' && (
              <button
                type="button"
                className="fp-ai-gen-feedback-close"
                aria-label="关闭提示"
                onClick={onDismissFeedback}
              >
                ×
              </button>
            )}
          </div>
        )}

        <div className="fp-hero-templates">
          <div className="fp-hero-templates-label">常用场景起点</div>
          <div className="fp-hero-template-grid">
            {featuredStarters.map((wf) => {
              const stepCount = wf.nodes.filter((n) => n.enabled !== false && n.kind !== 'trigger').length
              return (
                <button
                  key={wf.id}
                  type="button"
                  className="fp-template-item"
                  onClick={() => onSelectTemplate(wf)}
                >
                  <div className="fp-template-item-top">
                    <span className="fp-template-item-icon" aria-hidden="true">
                      <StarterIcon wf={wf} />
                    </span>
                    <span className="fp-template-item-meta dsh-num">{stepCount} 步</span>
                    <span className="fp-template-item-arrow" aria-hidden="true">→</span>
                  </div>
                  <div className="fp-template-item-name">{wf.name}</div>
                  <p className="fp-template-item-desc">{wf.description}</p>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
