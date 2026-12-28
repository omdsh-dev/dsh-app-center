import React, { useState } from 'react'
import { CRON_PRESETS, describeCron, isValidCronExpression } from '../template.ts'
import type { WorkflowDefinition, WorkflowSchedule } from '../types.ts'
import { ClockIcon, RotateCcwIcon } from './Icons.tsx'

export interface ScheduleSectionProps {
  workflow: WorkflowDefinition
  scheduleOnline: boolean
  scheduleError?: string | null
  onChangeSchedule: (next: WorkflowSchedule) => void
  onSyncSchedule: (next: WorkflowSchedule) => Promise<void>
}

export function ScheduleSection({
  workflow,
  scheduleOnline,
  scheduleError,
  onChangeSchedule,
  onSyncSchedule,
}: ScheduleSectionProps) {
  const [syncing, setSyncing] = useState(false)
  const [localMsg, setLocalMsg] = useState<string | null>(null)
  const { schedule } = workflow
  const validCron = !schedule.cron.trim() || isValidCronExpression(schedule.cron)

  const handleToggle = async (enabled: boolean) => {
    const cron = schedule.cron.trim() || '0 9 * * *'
    const next: WorkflowSchedule = {
      ...schedule,
      enabled,
      cron,
      label: describeCron(cron),
    }
    onChangeSchedule(next)
    setSyncing(true)
    setLocalMsg(null)
    try {
      await onSyncSchedule(next)
      setLocalMsg(enabled ? '已同步至 DSH 定时调度器' : '已停用定时任务')
    } catch (err) {
      setLocalMsg(err instanceof Error ? err.message : '定时服务暂未在线，已保存本地计划')
    } finally {
      setSyncing(false)
    }
  }

  const handleApplyCron = async (cron: string, label?: string) => {
    const next: WorkflowSchedule = {
      ...schedule,
      cron,
      label: label || describeCron(cron),
    }
    onChangeSchedule(next)
    if (next.enabled && isValidCronExpression(cron)) {
      setSyncing(true)
      setLocalMsg(null)
      try {
        await onSyncSchedule(next)
        setLocalMsg('已更新定时周期')
      } catch (err) {
        setLocalMsg(err instanceof Error ? err.message : '已更新本地计划（定时服务离线）')
      } finally {
        setSyncing(false)
      }
    }
  }

  return (
    <section className="fp-inline-drawer" aria-label="定时巡检配置">
      <div className="fp-drawer-head">
        <div className="fp-drawer-title">
          <ClockIcon size={13} />
          <span>定时巡检</span>
          <span className={`fp-drawer-meta ${schedule.enabled ? 'is-on' : ''}`}>
            {schedule.enabled ? describeCron(schedule.cron) : '未启用'}
          </span>
        </div>
        <label className="fp-switch">
          <input
            type="checkbox"
            checked={schedule.enabled}
            disabled={syncing}
            onChange={(e) => void handleToggle(e.target.checked)}
            aria-label="开启定时巡检"
          />
          <span className="fp-switch-track" />
        </label>
      </div>

      <div className="fp-preset-row">
        {CRON_PRESETS.map((preset) => {
          const active = schedule.cron.trim() === preset.cron
          return (
            <button
              key={preset.id}
              type="button"
              className={`fp-toggle-chip ${active ? 'is-active' : ''}`}
              title={preset.hint}
              onClick={() => void handleApplyCron(preset.cron, preset.label)}
            >
              {preset.label}
            </button>
          )
        })}
      </div>

      <div className="fp-form-row fp-form-row--tight">
        <label className="fp-field fp-field--grow">
          <span className="fp-field-label">
            <span className="fp-field-label-text">Cron 表达式（分 时 日 月 周）</span>
          </span>
          <input
            type="text"
            className={`fp-input fp-mono ${!validCron ? 'is-error' : ''}`}
            value={schedule.cron}
            onChange={(e) =>
              onChangeSchedule({
                ...schedule,
                cron: e.target.value,
                label: describeCron(e.target.value),
              })
            }
            placeholder="0 9 * * *"
          />
        </label>
        <button
          type="button"
          className="fp-btn fp-btn-secondary fp-btn-sm fp-align-end"
          disabled={syncing || !validCron}
          onClick={() => void handleApplyCron(schedule.cron.trim() || '0 9 * * *')}
        >
          <RotateCcwIcon size={12} />
          <span>{syncing ? '同步中…' : '同步调度'}</span>
        </button>
      </div>

      {!validCron && <div className="fp-field-error">请输入标准 5 段 Cron 表达式（例如 `0 9 * * *`）</div>}

      <div className="fp-subtle-meta">
        {localMsg ? (
          <span>{localMsg}</span>
        ) : !scheduleOnline ? (
          <span>{scheduleError || 'DSH Schedule 服务暂未连接，计划已保存在本地。'}</span>
        ) : schedule.scheduleId ? (
          <span className="fp-mono">Schedule ID: {schedule.scheduleId}</span>
        ) : (
          <span>开启后将在后台按周期由 DSH 调度器触发执行。</span>
        )}
      </div>
    </section>
  )
}
