import React, { useState } from 'react'
import { VoiceButton } from '@deepseek-ai/dsh-app-ui'
import { hasParallelBranches } from '../recipes.ts'
import type { WorkflowDefinition } from '../types.ts'
import { BoltIcon, PlusIcon, SparkleIcon } from './Icons.tsx'

const EXAMPLE_PROMPTS = [
  '每天早 9 点并行巡检 Chrome 看板和今日热门论文，汇总成行动简报存入随记',
  '扫描下载目录并按类型生成归档方案，经我确认后再移动并写归档报告到随记',
  '按 CSV 表格逐行填写外部报销表单，每行提交前截图让我确认再提交',
  '并行识别截图内容并检索随记相关笔记，整理后归档到随记',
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
          <div className="fp-hero-badge">
            <BoltIcon size={13} />
            <span>智流 · 可视化并行自动化</span>
          </div>
          <h1 className="fp-hero-title">用一句话描述你想自动化的任务</h1>
          <p className="fp-hero-sub">
            自动拆解为支持多分支并行执行的 DAG 流程图，随时可视化编辑节点、接入桌面 CUA 与跨应用能力。
          </p>
        </div>

        <form className="fp-hero-composer" onSubmit={(e) => void handleSubmit(e)}>
          <textarea
            className="fp-hero-textarea"
            rows={3}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                void handleSubmit()
              }
            }}
            placeholder="例如：每天早 9 点并行巡检 2 个网站和最新论文，汇总成简报写入随记…"
            aria-label="用一句话描述你想自动化的任务"
          />
          <div className="fp-hero-composer-bar">
            <div className="fp-hero-composer-left">
              <VoiceButton
                locale="zh"
                onTranscript={(text) =>
                  setPrompt((prev) => (prev.trim() ? `${prev.trim()} ${text}` : text))
                }
              />
              <button
                type="button"
                className="fp-btn fp-btn-ghost fp-btn-sm"
                onClick={onCreateBlank}
              >
                <PlusIcon size={12} />
                <span>从空白画布开始</span>
              </button>
            </div>
            <button
              type="submit"
              className="fp-btn fp-btn-primary"
              disabled={generating || !prompt.trim()}
            >
              <SparkleIcon size={13} />
              <span>{generating ? '正在生成 DAG…' : '生成工作流'}</span>
            </button>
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

        <div className="fp-hero-examples">
          {EXAMPLE_PROMPTS.map((sample) => (
            <button
              key={sample}
              type="button"
              className="fp-hero-chip"
              onClick={() => setPrompt(sample)}
            >
              {sample}
            </button>
          ))}
        </div>

        <div className="fp-hero-templates">
          <div className="fp-hero-templates-label">或直接从精选工作流模板开始</div>
          <div className="fp-hero-template-grid">
            {starters.map((wf) => {
              const execCount = wf.nodes.filter((n) => n.enabled !== false && n.kind !== 'trigger').length
              const isParallel = hasParallelBranches(wf)
              return (
                <button
                  key={wf.id}
                  type="button"
                  className="fp-template-item"
                  onClick={() => onSelectTemplate(wf)}
                >
                  <div className="fp-template-item-top">
                    <span className="fp-template-item-name">{wf.name}</span>
                    {isParallel && <span className="fp-template-badge">并行 DAG</span>}
                  </div>
                  <p className="fp-template-item-desc">{wf.description}</p>
                  <div className="fp-template-item-meta dsh-num">
                    <span>{execCount} 个节点</span>
                    {wf.batch.enabled && <span>· CSV 批量</span>}
                    {wf.schedule.cron && <span>· 支持定时</span>}
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
