/**
 * Editable Rehearsal Strategy Slide-Over / Modal (`data/strategies.json`).
 *
 * Allows users to inspect and customize every strategy preset (`友善引导` / `资深专家` / `压力深挖`),
 * create new custom strategies, or restore defaults.
 */
import React, { useEffect, useState } from 'react'
import { CloseXIcon, TrashBinIcon } from '../icons.tsx'
import type { RehearsalStrategy, StrictnessLevel } from '../types.ts'

export interface StrategyEditorModalProps {
  open: boolean
  strategies: RehearsalStrategy[]
  activeStrategyId: string
  onClose: () => void
  onSaveStrategy: (strategy: RehearsalStrategy) => void
  onDeleteStrategy: (id: string) => void
  onResetDefaults: () => void
  onSelectStrategy: (id: string) => void
}

export function StrategyEditorModal({
  open,
  strategies,
  activeStrategyId,
  onClose,
  onSaveStrategy,
  onDeleteStrategy,
  onResetDefaults,
  onSelectStrategy,
}: StrategyEditorModalProps) {
  const [selectedId, setSelectedId] = useState(activeStrategyId)
  const [name, setName] = useState('')
  const [baseLevel, setBaseLevel] = useState<StrictnessLevel>('senior')
  const [personaPrompt, setPersonaPrompt] = useState('')
  const [focusText, setFocusText] = useState('')
  const [targetSeconds, setTargetSeconds] = useState(75)
  const [isBuiltin, setIsBuiltin] = useState(true)

  useEffect(() => {
    if (!open) return
    const target = strategies.find((s) => s.id === activeStrategyId) || strategies[0]
    if (target) {
      setSelectedId(target.id)
      setName(target.name)
      setBaseLevel(target.baseLevel)
      setPersonaPrompt(target.personaPrompt)
      setFocusText(target.focusAreas.join('、'))
      setTargetSeconds(target.targetSeconds)
      setIsBuiltin(Boolean(target.isBuiltin))
    }
  }, [open, activeStrategyId, strategies])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const loadIntoForm = (s: RehearsalStrategy) => {
    setSelectedId(s.id)
    setName(s.name)
    setBaseLevel(s.baseLevel)
    setPersonaPrompt(s.personaPrompt)
    setFocusText(s.focusAreas.join('、'))
    setTargetSeconds(s.targetSeconds)
    setIsBuiltin(Boolean(s.isBuiltin))
  }

  const handleCreateNew = () => {
    const newId = `custom_${Date.now().toString(36)}`
    const draft: RehearsalStrategy = {
      id: newId,
      name: '我的定制策略',
      baseLevel: 'senior',
      personaPrompt: '请结合真实业务场景逐层追问，重点核查数据口径、边界假设与落地风险。',
      focusAreas: ['业务洞察', '数据严谨性', '风险兜底'],
      targetSeconds: 75,
      isBuiltin: false,
    }
    onSaveStrategy(draft)
    onSelectStrategy(newId)
    loadIntoForm(draft)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const cleanName = name.trim() || '自定义策略'
    const focusAreas = focusText
      .split(/[,，、;\n]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 8)
    const updated: RehearsalStrategy = {
      id: selectedId,
      name: cleanName.slice(0, 28),
      baseLevel,
      personaPrompt: personaPrompt.trim() || '专业客观地针对核心要点进行深入追问。',
      focusAreas: focusAreas.length > 0 ? focusAreas : ['逻辑结构'],
      targetSeconds: Math.max(20, Math.min(300, Math.round(Number(targetSeconds) || 75))),
      isBuiltin,
    }
    onSaveStrategy(updated)
    onSelectStrategy(updated.id)
    onClose()
  }

  return (
    <div className="rc-drawer-backdrop" onClick={onClose}>
      <aside
        className="rc-drawer rc-strategy-drawer"
        role="dialog"
        aria-label="编辑演练策略"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="rc-drawer-head">
          <div>
            <div className="rc-drawer-title">演练策略设置</div>
            <div className="rc-meta-muted">可随时查看与自定义考官人设、考察维度和单轮时长</div>
          </div>
          <button type="button" className="rc-icon-btn" aria-label="关闭策略编辑" onClick={onClose}>
            <CloseXIcon size={15} />
          </button>
        </div>

        {/* Strategy Selector Strip */}
        <div className="rc-strategy-tabs">
          {strategies.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`rc-chip ${s.id === selectedId ? 'is-selected' : ''}`}
              onClick={() => loadIntoForm(s)}
            >
              {s.name}
            </button>
          ))}
          <button type="button" className="rc-chip rc-chip-add" onClick={handleCreateNew}>
            + 新增策略
          </button>
        </div>

        <form className="rc-strategy-form" onSubmit={handleSubmit}>
          <div className="rc-form-field">
            <label className="rc-form-label" htmlFor="rc-strat-name">策略名称</label>
            <div className="rc-input-shell">
              <input
                id="rc-strat-name"
                type="text"
                className="rc-bare-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="例如：架构师终面 / 投资人快问快答"
                maxLength={28}
              />
            </div>
          </div>

          <div className="rc-form-row-2">
            <div className="rc-form-field">
              <span className="rc-form-label">追问强度基调</span>
              <div className="rc-segmented rc-segmented-sm" role="radiogroup" aria-label="追问强度基调">
                {(
                  [
                    ['friendly', '友善'],
                    ['senior', '专业'],
                    ['pressure', '高压'],
                  ] as const
                ).map(([lvl, lbl]) => (
                  <button
                    key={lvl}
                    type="button"
                    role="radio"
                    aria-checked={baseLevel === lvl}
                    className={`rc-seg-btn ${baseLevel === lvl ? 'is-active' : ''}`}
                    onClick={() => setBaseLevel(lvl)}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            <div className="rc-form-field">
              <label className="rc-form-label" htmlFor="rc-strat-sec">单轮建议时长 (秒)</label>
              <div className="rc-input-shell">
                <input
                  id="rc-strat-sec"
                  type="number"
                  min={20}
                  max={300}
                  step={5}
                  className="rc-bare-input dsh-num"
                  value={targetSeconds}
                  onChange={(e) => setTargetSeconds(Number(e.target.value))}
                />
              </div>
            </div>
          </div>

          <div className="rc-form-field">
            <label className="rc-form-label" htmlFor="rc-strat-persona">考官 / 观众人设与追问风格</label>
            <div className="rc-textarea-shell">
              <textarea
                id="rc-strat-persona"
                className="rc-bare-textarea rc-strategy-textarea"
                rows={4}
                value={personaPrompt}
                onChange={(e) => setPersonaPrompt(e.target.value)}
                placeholder="描述 AI 教练扮演什么角色、如何点评、偏好怎么追问…"
              />
            </div>
          </div>

          <div className="rc-form-field">
            <label className="rc-form-label" htmlFor="rc-strat-focus">重点考察维度（顿号或逗号分隔）</label>
            <div className="rc-input-shell">
              <input
                id="rc-strat-focus"
                type="text"
                className="rc-bare-input"
                value={focusText}
                onChange={(e) => setFocusText(e.target.value)}
                placeholder="例如：技术深度、量化结果、关键权衡取舍"
              />
            </div>
          </div>

          <div className="rc-strategy-footer">
            <div className="rc-strategy-footer-left">
              <button
                type="button"
                className="rc-btn rc-btn-sm rc-btn-ghost"
                onClick={onResetDefaults}
              >
                恢复默认
              </button>
              {!isBuiltin && (
                <button
                  type="button"
                  className="rc-btn rc-btn-sm rc-btn-ghost rc-btn-danger-text"
                  onClick={() => onDeleteStrategy(selectedId)}
                >
                  <TrashBinIcon size={13} />
                  <span>删除</span>
                </button>
              )}
            </div>
            <div className="rc-strategy-footer-right">
              <button type="button" className="rc-btn rc-btn-sm" onClick={onClose}>
                取消
              </button>
              <button type="submit" className="rc-btn rc-btn-sm rc-btn-primary">
                保存并应用
              </button>
            </div>
          </div>
        </form>
      </aside>
    </div>
  )
}
