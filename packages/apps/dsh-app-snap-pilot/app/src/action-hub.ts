import type {
  BuiltinQuickActionDef,
  BuiltinQuickActionId,
  CustomQuickAction,
  PluginScreenshotAction,
} from './types.ts'

export const BUILTIN_QUICK_ACTIONS: ReadonlyArray<BuiltinQuickActionDef> = [
  {
    id: 'ocr',
    label: '提取文字',
    shortLabel: '提取文字',
    description: '快速识别并提取截图中的全部文字与代码',
    tier: 'vision-llm',
    category: 'vision',
    promptTemplate:
      '请准确识别并提取图片中的全部文字内容。保留原有段落、列表和代码缩进；不要遗漏数字、URL 或专有名词；直接输出干净的纯文本/Markdown，不要添加多余开场白。',
  },
  {
    id: 'table-csv',
    label: '识别表格',
    shortLabel: '识别表格',
    description: '提取截图中的表格数据，支持一键复制或导出 CSV',
    tier: 'vision-llm',
    category: 'vision',
    promptTemplate:
      '请识别图片中的表格或结构化对比数据，并严格返回合法 JSON 对象：{"title":"表格标题","headers":["列1","列2"],"rows":[["值1","值2"]],"notes":"可选补充说明"}。保持所有数字、单位和百分比精确无误。',
  },
  {
    id: 'translate',
    label: '双语翻译',
    shortLabel: '翻译',
    description: '对照翻译截图中的文字，保留原意与界面语境',
    tier: 'vision-llm',
    category: 'vision',
    promptTemplate:
      '请翻译这张截图中的所有核心文字内容（英文译为自然流畅的简体中文；若原图为中文则译为地道英文）。按画面区块输出清晰的「原文 → 译文」对照，并在末尾用 2-3 点总结画面核心含义。',
  },
  {
    id: 'debug-code',
    label: '排查报错 / 解释代码',
    shortLabel: '排查报错',
    description: '分析报错信息或代码片段，定位原因并给出修复方案',
    tier: 'agent-ptc',
    category: 'code',
    promptTemplate:
      '请分析截图中的报错信息、终端日志或代码片段：1) 准确指出根本原因；2) 给出可直接复制的修复方案或命令；3) 如有必要列出建议验证步骤。',
  },
  {
    id: 'feishu-task',
    label: '整理飞书任务',
    shortLabel: '转飞书任务',
    description: '提取任务标题、负责人与截止时间，整理为可执行任务清单',
    tier: 'agent-ptc',
    category: 'productivity',
    promptTemplate:
      '请仔细查看这张截图，提取其中的任务标题、背景说明、负责人（若有）、截止时间（若有）和可执行子任务清单。优先检测并使用可用的飞书 / 任务相关 MCP 或 Skill 工具直接创建任务（若当前环境没有飞书 MCP 工具，再提供结构化任务卡片并说明可一键执行或用 CUA 创建）。输出清晰的中文结构化预览与执行结果。',
  },
  {
    id: 'cua-continue',
    label: '按图继续操作',
    shortLabel: '按图续做',
    description: '理解当前截图画面，自动在桌面上帮你继续完成下一步',
    tier: 'agent-ptc',
    category: 'automation',
    promptTemplate:
      '请先理解这张截图所在的软件界面与当前状态，明确用户的下一步目标。若提供了补充说明请严格按要求使用 CUA / 自动化工具在桌面继续完成操作；若未指定具体动作，先识别最显而易见的下一步操作并安全执行或汇报进度。',
  },
]

export function getBuiltinQuickAction(id: BuiltinQuickActionId): BuiltinQuickActionDef {
  return BUILTIN_QUICK_ACTIONS.find((item) => item.id === id) || BUILTIN_QUICK_ACTIONS[0]
}

export interface RawScreenshotActionInput {
  id?: string
  kind?: 'app-capability' | 'host-plugin' | string
  label?: string
  description?: string
  category?: string
  icon?: string
  sourceId?: string
  sourceName?: string
  appId?: string
  action?: string
  imageParam?: string
  textParam?: string
  online?: boolean
}

export function formatPluginActionBadge(action: {
  sourceName?: string
  label?: string
  sourceId?: string
}): string {
  const source = String(action.sourceName || action.sourceId || '').trim()
  const label = String(action.label || '').trim()
  if (!source) return label || '插件动作'
  if (!label) return source
  if (label.startsWith(source)) return label
  return `${source} · ${label}`
}

/**
 * Concise chip label for the compact floating quick bar: avoids redundant repetition
 * like `快捷指令 · 传给快捷指令` or `随记 · 一键入随记` when the label already contains
 * the source name (or a clean 2-char core of it).
 */
export function formatCompactPluginChipLabel(action: {
  sourceName?: string
  label?: string
  sourceId?: string
}): { showSource: boolean; sourceName: string; label: string } {
  const sourceName = String(action.sourceName || action.sourceId || '').trim()
  const label = String(action.label || '').trim()
  if (!sourceName || !label) {
    return { showSource: false, sourceName, label: label || sourceName || '插件动作' }
  }
  const coreSource = sourceName.length >= 2 ? sourceName.slice(0, 2) : sourceName
  if (label.includes(sourceName) || (coreSource.length >= 2 && label.includes(coreSource))) {
    return { showSource: false, sourceName, label }
  }
  return { showSource: true, sourceName, label }
}

export function normalizePluginActions(
  rawList: ReadonlyArray<RawScreenshotActionInput> | null | undefined,
): PluginScreenshotAction[] {
  if (!Array.isArray(rawList)) return []
  const seen = new Set<string>()
  const normalized: PluginScreenshotAction[] = []

  for (const raw of rawList) {
    if (!raw || typeof raw !== 'object') continue
    const id = typeof raw.id === 'string' ? raw.id.trim() : ''
    if (!id || seen.has(id)) continue
    seen.add(id)

    const kind: 'app-capability' | 'host-plugin' =
      raw.kind === 'host-plugin' ? 'host-plugin' : 'app-capability'
    const sourceId = String(raw.sourceId || raw.appId || 'plugin').trim()
    const sourceName = String(raw.sourceName || sourceId).trim()
    const label = String(raw.label || raw.action || id).trim()
    const description = String(raw.description || '').trim()
    const online = raw.online !== false

    normalized.push({
      id,
      kind,
      label,
      description,
      ...(raw.category ? { category: String(raw.category) } : {}),
      ...(raw.icon ? { icon: String(raw.icon) } : {}),
      sourceId,
      sourceName,
      ...(raw.appId ? { appId: String(raw.appId) } : {}),
      ...(raw.action ? { action: String(raw.action) } : {}),
      ...(raw.imageParam ? { imageParam: String(raw.imageParam) } : {}),
      ...(raw.textParam ? { textParam: String(raw.textParam) } : {}),
      online,
      displayBadge: formatPluginActionBadge({ sourceName, label, sourceId }),
    })
  }

  normalized.sort((a, b) => {
    if (a.online !== b.online) return a.online ? -1 : 1
    if (a.kind !== b.kind) return a.kind === 'app-capability' ? -1 : 1
    return a.displayBadge.localeCompare(b.displayBadge, 'zh-CN')
  })

  return normalized
}

export interface ScreenshotActionDispatchContext {
  imagePath?: string
  imageDataUrl?: string
  prompt?: string
  ocrText?: string
  width?: number
  height?: number
  extra?: Record<string, unknown>
}

export function buildScreenshotActionInvokePayload(
  ctx: ScreenshotActionDispatchContext,
): Record<string, unknown> {
  const payload: Record<string, unknown> = {}
  if (ctx.imagePath && ctx.imagePath.trim()) payload.imagePath = ctx.imagePath.trim()
  if (ctx.imageDataUrl && ctx.imageDataUrl.trim()) payload.imageDataUrl = ctx.imageDataUrl.trim()
  if (ctx.prompt && ctx.prompt.trim()) payload.prompt = ctx.prompt.trim()
  if (ctx.ocrText && ctx.ocrText.trim()) payload.ocrText = ctx.ocrText.trim()
  if (typeof ctx.width === 'number' && Number.isFinite(ctx.width) && ctx.width > 0) {
    payload.width = Math.round(ctx.width)
  }
  if (typeof ctx.height === 'number' && Number.isFinite(ctx.height) && ctx.height > 0) {
    payload.height = Math.round(ctx.height)
  }
  if (ctx.extra && Object.keys(ctx.extra).length > 0) {
    payload.extra = ctx.extra
  }
  return payload
}

export function formatActionResultPreview(result: unknown): string {
  if (result === null || result === undefined) return '执行成功（无额外返回内容）。'
  if (typeof result === 'string') return result.trim() || '执行成功。'
  if (typeof result === 'object') {
    const rec = result as Record<string, unknown>
    for (const key of ['message', 'summary', 'text', 'replyText', 'title', 'path']) {
      if (typeof rec[key] === 'string' && rec[key].trim()) {
        const extras: string[] = []
        if (key !== 'path' && typeof rec.path === 'string' && rec.path.trim()) {
          extras.push(`路径：\`${rec.path.trim()}\``)
        }
        if (typeof rec.attachmentPath === 'string' && rec.attachmentPath.trim()) {
          extras.push(`原图附件：\`${rec.attachmentPath.trim()}\``)
        }
        return extras.length > 0 ? `${rec[key].trim()}\n${extras.join('\n')}` : rec[key].trim()
      }
    }
    try {
      return `\`\`\`json\n${JSON.stringify(result, null, 2)}\n\`\`\``
    } catch {
      return String(result)
    }
  }
  return String(result)
}

export function createCustomQuickAction(
  existing: ReadonlyArray<CustomQuickAction>,
  input: { label: string; prompt: string; mode?: 'agent-ptc' | 'vision-llm'; category?: string },
): CustomQuickAction[] {
  const label = input.label.trim().slice(0, 28)
  const prompt = input.prompt.trim()
  if (!label || !prompt) {
    throw new Error('快捷动作名称与指令内容不能为空')
  }
  const next: CustomQuickAction = {
    id: `custom_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    label,
    prompt,
    mode: input.mode === 'vision-llm' ? 'vision-llm' : 'agent-ptc',
    ...(input.category?.trim() ? { category: input.category.trim() } : {}),
    createdAt: new Date().toISOString(),
  }
  return [next, ...existing]
}

export function updateCustomQuickAction(
  existing: ReadonlyArray<CustomQuickAction>,
  id: string,
  patch: { label?: string; prompt?: string; mode?: 'agent-ptc' | 'vision-llm' },
): CustomQuickAction[] {
  return existing.map((item) => {
    if (item.id !== id) return item
    const nextLabel = patch.label !== undefined ? patch.label.trim().slice(0, 28) : item.label
    const nextPrompt = patch.prompt !== undefined ? patch.prompt.trim() : item.prompt
    if (!nextLabel || !nextPrompt) return item
    return {
      ...item,
      label: nextLabel,
      prompt: nextPrompt,
      mode: patch.mode ?? item.mode,
    }
  })
}

export function deleteCustomQuickAction(
  existing: ReadonlyArray<CustomQuickAction>,
  id: string,
): CustomQuickAction[] {
  return existing.filter((item) => item.id !== id)
}
