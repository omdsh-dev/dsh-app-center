import React, { useMemo } from 'react'
import {
  UiBadge,
  UiButton,
  UiSelect,
  UiSwitch,
  type UiBadgeTone,
  type UiSelectOption,
} from 'dsh-app-center-ui'
import type { DshExposedCapability } from '../env.d.ts'
import type { CuaSafetyLevel, FlowNode, FlowNodeKind, MergeStrategy } from '../types.ts'
import {
  BoltIcon,
  CameraIcon,
  CloseIcon,
  MonitorIcon,
  PlugIcon,
  PlusIcon,
  ShieldCheckIcon,
  SparkleIcon,
  TrashIcon,
} from './Icons.tsx'

export const NODE_KIND_META: Record<
  FlowNodeKind,
  { label: string; shortLabel: string; hint: string }
> = {
  trigger: {
    label: '流程起点',
    shortLabel: '起点',
    hint: '设定触发方式、输入参数或批量数据表',
  },
  cua: {
    label: '操作桌面应用',
    shortLabel: '操作桌面应用',
    hint: '自动打开任意桌面软件或网页完成点击、输入与读取',
  },
  agent: {
    label: 'AI 处理',
    shortLabel: 'AI 处理',
    hint: '让 AI 负责整理分析、联网查询或处理本地文件',
  },
  'app-action': {
    label: '调用已装应用',
    shortLabel: '调用已装应用',
    hint: '直接联动「随记」「论文阅读」等已安装应用',
  },
  confirm: {
    label: '人工确认',
    shortLabel: '人工确认',
    hint: '运行到此处暂停，等待你核对结果或截图后再继续',
  },
  merge: {
    label: '汇总结果',
    shortLabel: '汇总结果',
    hint: '等待前面并行的步骤全部完成后合并内容',
  },
}

const AGENT_TOOL_OPTIONS: ReadonlyArray<{ id: string; label: string }> = [
  { id: 'Shell', label: '系统命令' },
  { id: 'Python', label: '数据处理' },
  { id: 'MCP', label: '扩展工具' },
  { id: 'Web', label: '网页检索' },
]

const NODE_KIND_SELECT_OPTIONS: readonly UiSelectOption[] = [
  { value: 'cua', label: '操作桌面应用' },
  { value: 'agent', label: 'AI 处理' },
  { value: 'app-action', label: '调用已装应用' },
  { value: 'confirm', label: '人工确认' },
  { value: 'merge', label: '汇总结果' },
]

const CUA_SAFETY_OPTIONS: readonly UiSelectOption[] = [
  { value: 'readonly', label: '仅查看不修改' },
  { value: 'standard', label: '常规操作' },
  { value: 'careful', label: '谨慎核对' },
]

const MERGE_STRATEGY_OPTIONS: readonly UiSelectOption[] = [
  { value: 'markdown-sections', label: '按步骤标题分段（推荐）' },
  { value: 'concat', label: '直接按顺序拼接' },
  { value: 'json-map', label: '结构化汇总' },
]

function NodeKindIcon({ kind }: { kind: FlowNodeKind }) {
  switch (kind) {
    case 'trigger':
      return <BoltIcon size={13} />
    case 'cua':
      return <MonitorIcon size={13} />
    case 'agent':
      return <SparkleIcon size={13} />
    case 'app-action':
      return <PlugIcon size={13} />
    case 'confirm':
      return <ShieldCheckIcon size={13} />
    case 'merge':
      return <PlusIcon size={13} />
  }
}

function nodeKindBadgeTone(kind: FlowNodeKind): UiBadgeTone {
  if (kind === 'cua' || kind === 'agent') return 'accent'
  if (kind === 'confirm') return 'warning'
  if (kind === 'app-action' || kind === 'trigger' || kind === 'merge') return 'success'
  return 'neutral'
}

export interface NodeInspectorProps {
  node: FlowNode
  upstreamNodes: FlowNode[]
  capabilities: DshExposedCapability[]
  onChange: (patch: Partial<FlowNode>) => void
  onAddChild: (kind: FlowNodeKind) => void
  onAddParallel: (kind: FlowNodeKind) => void
  onDelete: () => void
  onClose: () => void
}

export function NodeInspector({
  node,
  upstreamNodes,
  capabilities,
  onChange,
  onAddChild,
  onAddParallel,
  onDelete,
  onClose,
}: NodeInspectorProps) {
  const meta = NODE_KIND_META[node.kind]

  const jsonError = useMemo(() => {
    if (node.kind !== 'app-action') return null
    const raw = (node.paramsJson || '').trim()
    if (!raw) return null
    try {
      JSON.parse(raw)
      return null
    } catch (err) {
      return err instanceof Error ? err.message : '参数格式无效'
    }
  }, [node.kind, node.paramsJson])

  const selectedCapability = useMemo(() => {
    if (node.kind !== 'app-action') return null
    return capabilities.find((c) => c.appId === node.appId && c.action === node.action) || null
  }, [node.kind, node.appId, node.action, capabilities])

  const schemaProps = useMemo(() => {
    const schema = selectedCapability?.inputSchema
    if (!schema || typeof schema !== 'object') return []
    const props = (schema as { properties?: Record<string, { type?: string; description?: string }> }).properties
    if (!props || typeof props !== 'object') return []
    const reqSet = new Set(
      Array.isArray((schema as { required?: string[] }).required)
        ? ((schema as { required?: string[] }).required as string[])
        : [],
    )
    return Object.entries(props).map(([key, spec]) => ({
      key,
      type: spec?.type || 'any',
      description: spec?.description || '',
      required: reqSet.has(key),
    }))
  }, [selectedCapability])

  const capabilitySelectOptions = useMemo<UiSelectOption[]>(() => {
    const opts: UiSelectOption[] = capabilities.map((cap) => ({
      value: `${cap.appId}::${cap.action}`,
      label: `${cap.appName} / ${cap.title || cap.action}`,
      description: cap.description,
    }))
    if (
      node.appId &&
      node.action &&
      !capabilities.some((c) => c.appId === node.appId && c.action === node.action)
    ) {
      opts.push({
        value: `${node.appId}::${node.action}`,
        label: `${node.appId}.${node.action}`,
      })
    }
    return opts
  }, [capabilities, node.action, node.appId])

  const handleSelectCapability = (compositeKey: string) => {
    const [appId, action] = compositeKey.split('::')
    if (!appId || !action) return
    const cap = capabilities.find((c) => c.appId === appId && c.action === action)
    const nextPatch: Partial<FlowNode> = { appId, action }
    if (cap) {
      if (!node.title || node.title === '调用已装应用' || node.title === '调用跨应用能力') {
        nextPatch.title = `${cap.appName} · ${cap.title || cap.action}`
      }
      const props = (cap.inputSchema as { properties?: Record<string, { type?: string; default?: unknown }> })?.properties
      if (props && typeof props === 'object') {
        const templateObj: Record<string, unknown> = {}
        for (const [k, spec] of Object.entries(props)) {
          if (spec?.default !== undefined) templateObj[k] = spec.default
          else if (k === 'content' || k === 'input' || k === 'text') templateObj[k] = '{{prev}}'
          else if (spec?.type === 'array') templateObj[k] = []
          else if (spec?.type === 'boolean') templateObj[k] = false
          else if (spec?.type === 'string') templateObj[k] = ''
        }
        nextPatch.paramsJson = JSON.stringify(templateObj, null, 2)
      }
    }
    onChange(nextPatch)
  }

  const toggleToolHint = (tool: string) => {
    const current = new Set(node.toolsHint || [])
    if (current.has(tool)) current.delete(tool)
    else current.add(tool)
    onChange({ toolsHint: Array.from(current) })
  }

  return (
    <div className="fp-node-inspector">
      <div className="fp-inspector-header">
        <div className="fp-inspector-title-group">
          <UiBadge tone={nodeKindBadgeTone(node.kind)} size="sm" icon={<NodeKindIcon kind={node.kind} />}>
            {meta.shortLabel}
          </UiBadge>
        </div>
        <div className="fp-inspector-head-btns">
          {node.kind !== 'trigger' && (
            <UiSwitch
              checked={node.enabled}
              ariaLabel="启用步骤"
              onChange={(checked) => onChange({ enabled: checked })}
            />
          )}
          <UiButton
            variant="ghost"
            size="xs"
            iconOnly
            icon={<CloseIcon size={13} />}
            onClick={onClose}
            aria-label="关闭步骤设置"
            title="收起步骤设置"
          />
        </div>
      </div>

      <div className="fp-inspector-body">
        <label className="fp-field">
          <span className="fp-field-label">
            <span className="fp-field-label-text">步骤名称</span>
          </span>
          <input
            type="text"
            className="fp-input"
            value={node.title}
            onChange={(e) => onChange({ title: e.target.value })}
            placeholder={meta.label}
          />
        </label>

        {node.kind !== 'trigger' && (
          <div className="fp-field">
            <span className="fp-field-label">
              <span className="fp-field-label-text">步骤类型</span>
            </span>
            <UiSelect
              fullWidth
              size="sm"
              ariaLabel="步骤类型"
              value={node.kind}
              options={NODE_KIND_SELECT_OPTIONS}
              onChange={(val) => onChange({ kind: val as FlowNodeKind })}
            />
          </div>
        )}

        {upstreamNodes.length > 0 && node.kind !== 'trigger' && (
          <div className="fp-upstream-hints">
            <span className="fp-field-hint">可引用上一步输出：</span>
            <code className="fp-param-pill">{'{{prev}}'}</code>
            {upstreamNodes.map((up) => (
              <code key={up.id} className="fp-param-pill" title={`引用「${up.title}」输出`}>
                {`{{node.${up.id}}}`}
              </code>
            ))}
          </div>
        )}

        {node.kind === 'trigger' && (
          <div className="fp-subtle-meta">
            这是整个流程的起点。你可以在上方工具栏开启「定时运行」或「批量运行」，或在下方继续添加步骤。
          </div>
        )}

        {node.kind === 'cua' && (
          <>
            <label className="fp-field">
              <span className="fp-field-label">
                <span className="fp-field-label-text">目标应用或窗口</span>
              </span>
              <input
                type="text"
                className="fp-input"
                value={node.targetApp || ''}
                onChange={(e) => onChange({ targetApp: e.target.value })}
                placeholder="例如：Google Chrome / 飞书 / Excel"
              />
            </label>

            <div className="fp-field">
              <span className="fp-field-label">
                <span className="fp-field-label-text">操作谨慎度</span>
              </span>
              <UiSelect
                fullWidth
                size="sm"
                ariaLabel="操作谨慎度"
                value={node.safetyLevel || 'standard'}
                options={CUA_SAFETY_OPTIONS}
                onChange={(val) => onChange({ safetyLevel: val as CuaSafetyLevel })}
              />
            </div>

            <label className="fp-field">
              <span className="fp-field-label">
                <span className="fp-field-label-text">要自动完成的操作</span>
              </span>
              <textarea
                className="fp-textarea"
                rows={4}
                value={node.goal || ''}
                onChange={(e) => onChange({ goal: e.target.value })}
                placeholder="用自然语言说明要在目标软件里点击、输入或收集什么…"
              />
            </label>

            <label className="fp-check-inline">
              <input
                type="checkbox"
                checked={Boolean(node.verifyScreenshot)}
                onChange={(e) => onChange({ verifyScreenshot: e.target.checked })}
              />
              <CameraIcon size={13} />
              <span>完成后截图留底</span>
            </label>
          </>
        )}

        {node.kind === 'agent' && (
          <>
            <label className="fp-field">
              <span className="fp-field-label">
                <span className="fp-field-label-text">要让 AI 做什么</span>
              </span>
              <textarea
                className="fp-textarea"
                rows={5}
                value={node.prompt || ''}
                onChange={(e) => onChange({ prompt: e.target.value })}
                placeholder="描述需要 AI 整理、总结、分析或处理的任务内容…"
              />
            </label>

            <div className="fp-field">
              <span className="fp-field-label">
                <span className="fp-field-label-text">可用辅助能力</span>
              </span>
              <div className="fp-chip-row">
                {AGENT_TOOL_OPTIONS.map((tool) => {
                  const active = (node.toolsHint || []).includes(tool.id)
                  return (
                    <button
                      key={tool.id}
                      type="button"
                      className={`fp-toggle-chip ${active ? 'is-active' : ''}`}
                      onClick={() => toggleToolHint(tool.id)}
                    >
                      {tool.label}
                    </button>
                  )
                })}
              </div>
              <span className="fp-field-hint">
                {(node.toolsHint || []).length === 0
                  ? '当前未勾选工具：将直连大模型极速流式生成（适合总结/翻译/改写）。'
                  : '已勾选工具：将启用完整 Agent 执行环境。'}
              </span>
            </div>
          </>
        )}

        {node.kind === 'app-action' && (
          <>
            <div className="fp-field">
              <span className="fp-field-label">
                <span className="fp-field-label-text">选择要调用的应用功能</span>
              </span>
              <UiSelect
                fullWidth
                size="sm"
                ariaLabel="选择要调用的应用功能"
                placeholder="-- 请选择应用功能 --"
                value={node.appId && node.action ? `${node.appId}::${node.action}` : ''}
                options={capabilitySelectOptions}
                onChange={handleSelectCapability}
              />
            </div>

            {selectedCapability && (
              <div className="fp-cap-meta">
                <span>{selectedCapability.description}</span>
                {schemaProps.length > 0 && (
                  <div className="fp-cap-params-hint">
                    {schemaProps.slice(0, 6).map((p) => (
                      <code key={p.key} className="fp-param-pill" title={p.description}>
                        {p.key}
                        {p.required ? '*' : ''}
                      </code>
                    ))}
                  </div>
                )}
              </div>
            )}

            <label className="fp-field">
              <span className="fp-field-label">
                <span className="fp-field-label-text">传入参数</span>
              </span>
              <textarea
                className={`fp-textarea fp-textarea--mono ${jsonError ? 'is-error' : ''}`}
                rows={5}
                value={node.paramsJson || '{}'}
                onChange={(e) => onChange({ paramsJson: e.target.value })}
                spellCheck={false}
              />
              {jsonError && <span className="fp-field-error">参数格式错误：{jsonError}</span>}
            </label>
          </>
        )}

        {node.kind === 'confirm' && (
          <>
            <label className="fp-field">
              <span className="fp-field-label">
                <span className="fp-field-label-text">暂停时的确认提示</span>
              </span>
              <textarea
                className="fp-textarea"
                rows={3}
                value={node.confirmPrompt || ''}
                onChange={(e) => onChange({ confirmPrompt: e.target.value })}
                placeholder="运行到此暂停，提醒自己需要核对哪些信息…"
              />
            </label>
            <label className="fp-check-inline">
              <input
                type="checkbox"
                checked={node.showScreenshot !== false}
                onChange={(e) => onChange({ showScreenshot: e.target.checked })}
              />
              <CameraIcon size={13} />
              <span>确认时展示最新截图</span>
            </label>
          </>
        )}

        {node.kind === 'merge' && (
          <div className="fp-field">
            <span className="fp-field-label">
              <span className="fp-field-label-text">结果合并方式</span>
            </span>
            <UiSelect
              fullWidth
              size="sm"
              ariaLabel="结果合并方式"
              value={node.mergeStrategy || 'markdown-sections'}
              options={MERGE_STRATEGY_OPTIONS}
              onChange={(val) => onChange({ mergeStrategy: val as MergeStrategy })}
            />
          </div>
        )}

        {/* Quick Step Additions */}
        <div className="fp-inspector-actions-block">
          <div className="fp-inspector-actions-label">继续添加步骤</div>
          <div className="fp-inspector-actions-grid">
            <UiButton
              variant="secondary"
              size="sm"
              icon={<SparkleIcon size={12} />}
              onClick={() => onAddChild('agent')}
            >
              + AI 处理
            </UiButton>
            <UiButton
              variant="secondary"
              size="sm"
              icon={<MonitorIcon size={12} />}
              onClick={() => onAddChild('cua')}
            >
              + 操作应用
            </UiButton>
            <UiButton
              variant="secondary"
              size="sm"
              icon={<PlusIcon size={12} />}
              onClick={() => onAddParallel('agent')}
            >
              + 同时执行
            </UiButton>
            <UiButton
              variant="secondary"
              size="sm"
              icon={<ShieldCheckIcon size={12} />}
              onClick={() => onAddChild('confirm')}
            >
              + 人工确认
            </UiButton>
          </div>
          {node.kind !== 'trigger' && (
            <UiButton
              variant="danger"
              size="sm"
              fullWidth
              icon={<TrashIcon size={12} />}
              className="fp-inspector-delete-btn"
              onClick={onDelete}
            >
              删除此步骤
            </UiButton>
          )}
        </div>
      </div>
    </div>
  )
}
