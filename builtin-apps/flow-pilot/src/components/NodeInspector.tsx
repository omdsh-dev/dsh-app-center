import React, { useMemo } from 'react'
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
    label: '触发入口',
    shortLabel: '入口',
    hint: '工作流起点，注入变量、截图路径或批量表格行',
  },
  cua: {
    label: '桌面操作 CUA',
    shortLabel: 'CUA',
    hint: '跨任意 Mac 软件与浏览器自适应点击、输入与采集',
  },
  agent: {
    label: '智能执行 Agent',
    shortLabel: 'Agent',
    hint: '调用 Shell / Python / MCP / Web 分析推理与处理数据',
  },
  'app-action': {
    label: '跨应用能力',
    shortLabel: '跨应用',
    hint: '确定性直调「随记」「论文阅读」等已安装 APP 能力',
  },
  confirm: {
    label: '人工确认断点',
    shortLabel: '确认断点',
    hint: '暂停等待人工核对中间结果或截图，放行后再继续',
  },
  merge: {
    label: '汇聚并行结果',
    shortLabel: '汇聚',
    hint: '等待全部上游并行分支完成后合并输出，供下游节点使用',
  },
}

const AGENT_TOOL_OPTIONS = ['Shell', 'Python', 'MCP', 'Web']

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
      return err instanceof Error ? err.message : 'JSON 格式无效'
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

  const handleSelectCapability = (compositeKey: string) => {
    const [appId, action] = compositeKey.split('::')
    if (!appId || !action) return
    const cap = capabilities.find((c) => c.appId === appId && c.action === action)
    const nextPatch: Partial<FlowNode> = { appId, action }
    if (cap) {
      if (!node.title || node.title === '调用跨应用能力') {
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
          <span className={`fp-step-badge fp-step-badge--${node.kind}`}>
            <NodeKindIcon kind={node.kind} />
            <span>{meta.shortLabel}</span>
          </span>
          <span className="fp-inspector-id fp-mono">{node.id}</span>
        </div>
        <div className="fp-inspector-head-btns">
          {node.kind !== 'trigger' && (
            <label className="fp-switch" title={node.enabled ? '已启用该节点' : '已跳过该节点'}>
              <input
                type="checkbox"
                checked={node.enabled}
                onChange={(e) => onChange({ enabled: e.target.checked })}
                aria-label="启用节点"
              />
              <span className="fp-switch-track" />
            </label>
          )}
          <button
            type="button"
            className="fp-icon-btn"
            onClick={onClose}
            aria-label="关闭节点属性面板"
            title="返回执行监控"
          >
            <CloseIcon size={13} />
          </button>
        </div>
      </div>

      <div className="fp-inspector-body">
        <label className="fp-field">
          <span className="fp-field-label">
            <span className="fp-field-label-text">节点名称</span>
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
          <label className="fp-field">
            <span className="fp-field-label">
              <span className="fp-field-label-text">节点类型</span>
            </span>
            <select
              className="fp-select"
              value={node.kind}
              onChange={(e) => onChange({ kind: e.target.value as FlowNodeKind })}
            >
              <option value="cua">桌面操作 CUA</option>
              <option value="agent">智能执行 Agent</option>
              <option value="app-action">跨应用能力</option>
              <option value="confirm">人工确认断点</option>
              <option value="merge">汇聚并行结果</option>
            </select>
          </label>
        )}

        {upstreamNodes.length > 0 && node.kind !== 'trigger' && (
          <div className="fp-upstream-hints">
            <span className="fp-field-hint">可引用上游输出：</span>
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
            这是工作流的起点节点。你可以在顶部展开「参数」「定时」或「批量」面板配置触发输入，或直接向下添加多个并行分支。
          </div>
        )}

        {node.kind === 'cua' && (
          <>
            <label className="fp-field">
              <span className="fp-field-label">
                <span className="fp-field-label-text">目标软件 / 窗口</span>
              </span>
              <input
                type="text"
                className="fp-input"
                value={node.targetApp || ''}
                onChange={(e) => onChange({ targetApp: e.target.value })}
                placeholder="例如：Google Chrome / 飞书 / Excel"
              />
            </label>

            <label className="fp-field">
              <span className="fp-field-label">
                <span className="fp-field-label-text">安全级别</span>
              </span>
              <select
                className="fp-select"
                value={node.safetyLevel || 'standard'}
                onChange={(e) => onChange({ safetyLevel: e.target.value as CuaSafetyLevel })}
              >
                <option value="readonly">只读巡检</option>
                <option value="standard">标准操作</option>
                <option value="careful">谨慎核对</option>
              </select>
            </label>

            <label className="fp-field">
              <span className="fp-field-label">
                <span className="fp-field-label-text">自然语言 GUI 目标</span>
              </span>
              <textarea
                className="fp-textarea"
                rows={4}
                value={node.goal || ''}
                onChange={(e) => onChange({ goal: e.target.value })}
                placeholder="描述要在目标软件中点击、输入或采集什么…"
              />
            </label>

            <label className="fp-check-inline">
              <input
                type="checkbox"
                checked={Boolean(node.verifyScreenshot)}
                onChange={(e) => onChange({ verifyScreenshot: e.target.checked })}
              />
              <CameraIcon size={13} />
              <span>完成后截取验证画面</span>
            </label>
          </>
        )}

        {node.kind === 'agent' && (
          <>
            <label className="fp-field">
              <span className="fp-field-label">
                <span className="fp-field-label-text">执行指令</span>
              </span>
              <textarea
                className="fp-textarea"
                rows={5}
                value={node.prompt || ''}
                onChange={(e) => onChange({ prompt: e.target.value })}
                placeholder="输入需要 DSH Agent 执行的分析、脚本、总结或 MCP 指令…"
              />
            </label>

            <div className="fp-field">
              <span className="fp-field-label">
                <span className="fp-field-label-text">推荐工具</span>
              </span>
              <div className="fp-chip-row">
                {AGENT_TOOL_OPTIONS.map((tool) => {
                  const active = (node.toolsHint || []).includes(tool)
                  return (
                    <button
                      key={tool}
                      type="button"
                      className={`fp-toggle-chip ${active ? 'is-active' : ''}`}
                      onClick={() => toggleToolHint(tool)}
                    >
                      {tool}
                    </button>
                  )
                })}
              </div>
            </div>
          </>
        )}

        {node.kind === 'app-action' && (
          <>
            <label className="fp-field">
              <span className="fp-field-label">
                <span className="fp-field-label-text">选择已安装的跨应用能力</span>
              </span>
              <select
                className="fp-select"
                value={node.appId && node.action ? `${node.appId}::${node.action}` : ''}
                onChange={(e) => handleSelectCapability(e.target.value)}
              >
                <option value="">-- 请选择能力 --</option>
                {capabilities.map((cap) => (
                  <option key={`${cap.appId}::${cap.action}`} value={`${cap.appId}::${cap.action}`}>
                    {cap.appName} / {cap.title || cap.action}
                  </option>
                ))}
                {node.appId &&
                  node.action &&
                  !capabilities.some((c) => c.appId === node.appId && c.action === node.action) && (
                    <option value={`${node.appId}::${node.action}`}>
                      {node.appId}.{node.action}
                    </option>
                  )}
              </select>
            </label>

            {selectedCapability && (
              <div className="fp-cap-meta">
                <span>{selectedCapability.description}</span>
                {schemaProps.length > 0 && (
                  <div className="fp-cap-params-hint">
                    {schemaProps.slice(0, 6).map((p) => (
                      <code key={p.key} className="fp-param-pill" title={p.description}>
                        {p.key}
                        {p.required ? '*' : ''}: {p.type}
                      </code>
                    ))}
                  </div>
                )}
              </div>
            )}

            <label className="fp-field">
              <span className="fp-field-label">
                <span className="fp-field-label-text">调用参数 (JSON)</span>
              </span>
              <textarea
                className={`fp-textarea fp-textarea--mono ${jsonError ? 'is-error' : ''}`}
                rows={5}
                value={node.paramsJson || '{}'}
                onChange={(e) => onChange({ paramsJson: e.target.value })}
                spellCheck={false}
              />
              {jsonError && <span className="fp-field-error">JSON 语法错误：{jsonError}</span>}
            </label>
          </>
        )}

        {node.kind === 'confirm' && (
          <>
            <label className="fp-field">
              <span className="fp-field-label">
                <span className="fp-field-label-text">断点确认提示</span>
              </span>
              <textarea
                className="fp-textarea"
                rows={3}
                value={node.confirmPrompt || ''}
                onChange={(e) => onChange({ confirmPrompt: e.target.value })}
                placeholder="运行至此挂起，等待人工核对后放行…"
              />
            </label>
            <label className="fp-check-inline">
              <input
                type="checkbox"
                checked={node.showScreenshot !== false}
                onChange={(e) => onChange({ showScreenshot: e.target.checked })}
              />
              <CameraIcon size={13} />
              <span>确认面板展示验证截图</span>
            </label>
          </>
        )}

        {node.kind === 'merge' && (
          <label className="fp-field">
            <span className="fp-field-label">
              <span className="fp-field-label-text">汇聚拼接方式</span>
            </span>
            <select
              className="fp-select"
              value={node.mergeStrategy || 'markdown-sections'}
              onChange={(e) => onChange({ mergeStrategy: e.target.value as MergeStrategy })}
            >
              <option value="markdown-sections">按分支标题分段（推荐）</option>
              <option value="concat">直接换行拼接</option>
              <option value="json-map">结构化 JSON 映射</option>
            </select>
          </label>
        )}

        {/* Quick Topology Actions */}
        <div className="fp-inspector-actions-block">
          <div className="fp-inspector-actions-label">扩展节点拓扑</div>
          <div className="fp-inspector-actions-grid">
            <button
              type="button"
              className="fp-btn fp-btn-secondary fp-btn-sm"
              onClick={() => onAddChild('agent')}
            >
              <PlusIcon size={12} />
              <span>+ 下游 Agent</span>
            </button>
            <button
              type="button"
              className="fp-btn fp-btn-secondary fp-btn-sm"
              onClick={() => onAddChild('cua')}
            >
              <MonitorIcon size={12} />
              <span>+ 下游 CUA</span>
            </button>
            <button
              type="button"
              className="fp-btn fp-btn-secondary fp-btn-sm"
              onClick={() => onAddParallel('agent')}
            >
              <SparkleIcon size={12} />
              <span>+ 并行分支</span>
            </button>
            <button
              type="button"
              className="fp-btn fp-btn-secondary fp-btn-sm"
              onClick={() => onAddChild('confirm')}
            >
              <ShieldCheckIcon size={12} />
              <span>+ 确认断点</span>
            </button>
          </div>
          {node.kind !== 'trigger' && (
            <button
              type="button"
              className="fp-btn fp-btn-danger fp-btn-sm fp-inspector-delete-btn"
              onClick={onDelete}
            >
              <TrashIcon size={12} />
              <span>删除此节点</span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
