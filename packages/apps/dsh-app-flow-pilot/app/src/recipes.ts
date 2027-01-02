import type {
  FlowEdge,
  FlowNode,
  FlowNodeKind,
  WorkflowCategory,
  WorkflowDefinition,
  WorkflowStep,
} from './types.ts'

export function createWorkflowId(prefix = 'wf'): string {
  const rand = Math.random().toString(36).slice(2, 7)
  return `${prefix}-${Date.now().toString(36)}-${rand}`
}

export function createNodeId(prefix = 'node'): string {
  const rand = Math.random().toString(36).slice(2, 6)
  return `${prefix}-${rand}`
}

export function createEdgeId(from: string, to: string): string {
  return `e-${from}--${to}`
}

const DEFAULT_BATCH_CSV = [
  '姓名,部门,报销类目,金额,备注',
  '林致远,产品设计,差旅交通,386.50,深圳客户回访高铁票',
  '苏婉清,基础研发,云服务测试,620.00,压测集群按量资源',
  '陈景行,用户增长,素材采购,240.00,季度活动配图授权',
].join('\n')

/**
 * Automatically migrates a legacy linear `steps[]` workflow (or normalizes a DAG workflow)
 * into a well-formed DAG (`nodes[]` + `edges[]`) with a root `trigger` node.
 */
export function ensureWorkflowDag(raw: Partial<WorkflowDefinition>): WorkflowDefinition {
  const now = new Date().toISOString()
  const existingNodes = Array.isArray(raw.nodes) && raw.nodes.length > 0 ? raw.nodes : null
  const existingEdges = Array.isArray(raw.edges) ? raw.edges : []

  let nodes: FlowNode[]
  let edges: FlowEdge[]

  if (existingNodes) {
    nodes = existingNodes.map((n, idx) => ({
      ...n,
      id: n.id || createNodeId(`n${idx}`),
      kind: normalizeNodeKind(n.kind),
      title: n.title || `节点 ${idx + 1}`,
      enabled: n.enabled !== false,
    }))
    const validIds = new Set(nodes.map((n) => n.id))
    edges = existingEdges
      .filter((e) => e && validIds.has(e.from) && validIds.has(e.to) && e.from !== e.to)
      .map((e) => ({
        id: e.id || createEdgeId(e.from, e.to),
        from: e.from,
        to: e.to,
        ...(e.label ? { label: e.label } : {}),
      }))
    // If nodes exist without any edges and there are >= 2 nodes, link linearly as fallback
    if (edges.length === 0 && nodes.length > 1) {
      for (let i = 0; i < nodes.length - 1; i += 1) {
        edges.push({
          id: createEdgeId(nodes[i].id, nodes[i + 1].id),
          from: nodes[i].id,
          to: nodes[i + 1].id,
        })
      }
    }
  } else {
    // Migrate legacy linear `steps[]` -> `trigger -> step0 -> step1 -> ...`
    const legacySteps: WorkflowStep[] = Array.isArray(raw.steps) ? raw.steps : []
    const triggerNode: FlowNode = {
      id: 'trigger',
      kind: 'trigger',
      title: raw.batch?.enabled
        ? 'CSV 批量触发'
        : raw.schedule?.enabled
          ? '定时 / 手动触发'
          : '手动触发',
      enabled: true,
    }
    nodes = [
      triggerNode,
      ...legacySteps.map((s, idx) => ({
        id: s.id || createNodeId(`s${idx + 1}`),
        kind: normalizeNodeKind(s.type),
        title: s.title || `步骤 ${idx + 1}`,
        enabled: s.enabled !== false,
        targetApp: s.targetApp,
        goal: s.goal,
        verifyScreenshot: s.verifyScreenshot,
        safetyLevel: s.safetyLevel,
        directAction: s.directAction,
        prompt: s.prompt,
        toolsHint: s.toolsHint,
        appId: s.appId,
        action: s.action,
        paramsJson: s.paramsJson,
        confirmPrompt: s.confirmPrompt,
        showScreenshot: s.showScreenshot,
      })),
    ]
    edges = []
    for (let i = 0; i < nodes.length - 1; i += 1) {
      edges.push({
        id: createEdgeId(nodes[i].id, nodes[i + 1].id),
        from: nodes[i].id,
        to: nodes[i + 1].id,
      })
    }
  }

  return {
    id: raw.id || createWorkflowId('wf'),
    name: raw.name || '未命名工作流',
    description: raw.description || '',
    category: normalizeCategory(raw.category),
    icon: raw.icon || 'bolt',
    pinned: Boolean(raw.pinned),
    isStarter: Boolean(raw.isStarter),
    variables: Array.isArray(raw.variables) ? raw.variables : [],
    batch: raw.batch ? { enabled: Boolean(raw.batch.enabled), csvText: raw.batch.csvText || '', filename: raw.batch.filename } : { enabled: false, csvText: '' },
    schedule: raw.schedule
      ? {
          enabled: Boolean(raw.schedule.enabled),
          cron: raw.schedule.cron || '',
          label: raw.schedule.label || '',
          scheduleId: raw.schedule.scheduleId,
          lastSyncedAt: raw.schedule.lastSyncedAt,
        }
      : { enabled: false, cron: '0 9 * * *', label: '每天早 9:00' },
    nodes,
    edges,
    createdAt: raw.createdAt || now,
    updatedAt: raw.updatedAt || now,
  }
}

export function normalizeNodeKind(raw: unknown): FlowNodeKind {
  const s = String(raw || 'agent').toLowerCase()
  if (
    s === 'trigger' ||
    s === 'cua' ||
    s === 'agent' ||
    s === 'app-action' ||
    s === 'confirm' ||
    s === 'merge'
  ) {
    return s
  }
  return 'agent'
}

function normalizeCategory(raw: unknown): WorkflowCategory {
  if (raw === 'files' || raw === 'monitor' || raw === 'batch' || raw === 'capture' || raw === 'custom') {
    return raw
  }
  return 'custom'
}

export function hasParallelBranches(wf: Pick<WorkflowDefinition, 'edges'>): boolean {
  const outCount = new Map<string, number>()
  for (const e of wf.edges) {
    const next = (outCount.get(e.from) || 0) + 1
    if (next > 1) return true
    outCount.set(e.from, next)
  }
  return false
}

const FRIENDLY_APP_NAMES: Record<string, string> = {
  'knowledge-studio': '随记',
  'paper-reader': '论文阅读',
  'snap-pilot': '智能截图',
  'flow-pilot': '智流',
  'live-island': '执行悬浮窗',
  'rehearsal-coach': '实战演练',
}

const FRIENDLY_ACTION_NAMES: Record<string, string> = {
  saveNote: '保存笔记',
  searchNotes: '查找笔记',
  openNote: '打开笔记',
  discoverPapers: '获取热门论文',
  addPaper: '加入论文书架',
  captureAndAnalyze: '截图并分析',
  runWorkflow: '运行流程',
  listWorkflows: '查看流程列表',
  startRehearsal: '开始演练',
}

export function summarizeNodeSubtitle(node: FlowNode): string {
  switch (node.kind) {
    case 'trigger':
      return '流程起点'
    case 'cua': {
      const target = node.targetApp?.trim()
      return target ? `操作 ${target}` : '操作桌面应用'
    }
    case 'agent': {
      const snippet = (node.prompt || '').replace(/\s+/g, ' ').trim()
      return snippet ? snippet.slice(0, 26) : 'AI 处理'
    }
    case 'app-action': {
      if (!node.appId || !node.action) return '调用已装应用'
      const appName = FRIENDLY_APP_NAMES[node.appId] || node.appId
      const actName = FRIENDLY_ACTION_NAMES[node.action] || node.action
      return `${appName} · ${actName}`
    }
    case 'confirm':
      return (node.confirmPrompt || '等待人工确认后继续').replace(/\s+/g, ' ').slice(0, 26)
    case 'merge':
      return '合并多路结果'
  }
}

export function createStarterWorkflows(): WorkflowDefinition[] {
  const now = new Date().toISOString()
  return [
    {
      id: 'starter-daily-briefing',
      name: '每天整理热点资讯存入随记',
      description:
        '同时收集项目看板动态、今日热门论文与本地进展，自动汇总成每日简报并存入「随记」。',
      category: 'monitor',
      icon: 'radar',
      pinned: true,
      isStarter: true,
      variables: [
        {
          name: 'targets',
          label: '巡检页面 / 软件',
          defaultValue: 'Chrome 项目看板与飞书未读待办',
          placeholder: '输入需要查看的桌面应用或网页',
          required: true,
        },
        {
          name: 'paperTopic',
          label: '关注主题',
          defaultValue: 'agent reasoning',
          placeholder: '用于检索最新论文的关键词',
        },
      ],
      batch: { enabled: false, csvText: '' },
      schedule: {
        enabled: false,
        cron: '0 9 * * *',
        label: '每天早 9:00',
      },
      nodes: [
        {
          id: 'trigger',
          kind: 'trigger',
          title: '每日早 9:00 / 手动启动',
          enabled: true,
        },
        {
          id: 'brief-cua',
          kind: 'cua',
          title: '查看看板与飞书动态',
          enabled: true,
          targetApp: 'Google Chrome / 飞书',
          safetyLevel: 'readonly',
          verifyScreenshot: true,
          goal:
            '以只读方式巡检以下目标：{{targets}}。\n' +
            '读取核心指标变化、告警与今日需要回复的未读待办，整理原始事实输出（不要发送消息或修改数据）。',
        },
        {
          id: 'brief-papers',
          kind: 'app-action',
          title: '获取今日热门论文',
          enabled: true,
          appId: 'paper-reader',
          action: 'discoverPapers',
          paramsJson: JSON.stringify(
            {
              source: 'all',
              query: '{{paperTopic}}',
              limit: 5,
            },
            null,
            2,
          ),
        },
        {
          id: 'brief-local',
          kind: 'agent',
          title: '梳理本地工作区进展',
          enabled: true,
          toolsHint: ['Shell', 'Python'],
          prompt:
            '检查当前工作区最近 24 小时的关键变更或待办提醒（只读检查），用 3-5 条精炼要点总结当前开发与任务状态。',
        },
        {
          id: 'brief-merge',
          kind: 'merge',
          title: '汇总三路收集结果',
          enabled: true,
          mergeStrategy: 'markdown-sections',
        },
        {
          id: 'brief-synth',
          kind: 'agent',
          title: '提炼每日行动简报',
          enabled: true,
          toolsHint: [],
          prompt:
            '基于以下并行汇聚的多源巡检结果，撰写一份高信息密度的「每日巡检简报」：\n\n{{prev}}\n\n' +
            '要求：\n1. 顶部 3 条以内要点总结「今日最需关注的变化」；\n2. 区分「高优先级待办」「前沿论文速览」「工作区进展」三个区块；\n3. 附一个简洁的 ```dsh-ui GenUI 指标摘要卡片。',
        },
        {
          id: 'brief-save',
          kind: 'app-action',
          title: '保存每日简报至随记',
          enabled: true,
          appId: 'knowledge-studio',
          action: 'saveNote',
          paramsJson: JSON.stringify(
            {
              title: '每日多源巡检简报',
              folder: '每日简报',
              tags: ['每日简报', '并行巡检', '智流'],
              content: '{{prev}}',
            },
            null,
            2,
          ),
        },
      ],
      edges: [
        { id: 'e-t-cua', from: 'trigger', to: 'brief-cua', label: '并行' },
        { id: 'e-t-papers', from: 'trigger', to: 'brief-papers', label: '并行' },
        { id: 'e-t-local', from: 'trigger', to: 'brief-local', label: '并行' },
        { id: 'e-cua-m', from: 'brief-cua', to: 'brief-merge' },
        { id: 'e-papers-m', from: 'brief-papers', to: 'brief-merge' },
        { id: 'e-local-m', from: 'brief-local', to: 'brief-merge' },
        { id: 'e-m-synth', from: 'brief-merge', to: 'brief-synth' },
        { id: 'e-synth-save', from: 'brief-synth', to: 'brief-save' },
      ],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'starter-screenshot-dispatch',
      name: '截图识别并自动同步到随记',
      description:
        '接收截图与补充说明，自动提取画面要点、关联随记历史笔记，并按需同步填写与保存。',
      category: 'capture',
      icon: 'image',
      pinned: true,
      isStarter: true,
      variables: [
        {
          name: 'dispatchTarget',
          label: '目标应用',
          defaultValue: '仅整理入库至随记（如指令提及飞书/日历则同步分发）',
          placeholder: '例如 飞书多维表格 / Notion / 日历',
        },
      ],
      batch: { enabled: false, csvText: '' },
      schedule: { enabled: false, cron: '', label: '手动或截图触发' },
      nodes: [
        {
          id: 'trigger',
          kind: 'trigger',
          title: '截图 / 素材输入',
          enabled: true,
        },
        {
          id: 'cap-vision',
          kind: 'agent',
          title: '提取截图文字与要点',
          enabled: true,
          toolsHint: ['Python', 'MCP'],
          prompt:
            '分析传入的截图与补充指令：\n- 截图路径：{{imagePath}}\n- 补充指令：{{input}}\n\n' +
            '提取画面中的所有关键文本、表格数据、时间、任务项或链接，整理为结构化 Markdown 摘要。',
        },
        {
          id: 'cap-search',
          kind: 'app-action',
          title: '查找随记相关笔记',
          enabled: true,
          appId: 'knowledge-studio',
          action: 'searchNotes',
          paramsJson: JSON.stringify(
            {
              query: '{{input}}',
              limit: 5,
            },
            null,
            2,
          ),
        },
        {
          id: 'cap-merge',
          kind: 'merge',
          title: '合并截图与历史笔记',
          enabled: true,
          mergeStrategy: 'markdown-sections',
        },
        {
          id: 'cap-cua',
          kind: 'cua',
          title: '按需填写到目标应用',
          enabled: true,
          targetApp: '{{dispatchTarget}}',
          safetyLevel: 'standard',
          verifyScreenshot: false,
          goal:
            '检查流转目标「{{dispatchTarget}}」及用户指令「{{input}}」：\n' +
            '- 若明确要求写入特定外部桌面软件，使用 CUA 填入对应内容；\n' +
            '- 若只需归档整理，跳过界面操作并返回确认摘要。\n\n待流转内容：\n{{prev}}',
        },
        {
          id: 'cap-save',
          kind: 'app-action',
          title: '保存记录到随记',
          enabled: true,
          appId: 'knowledge-studio',
          action: 'saveNote',
          paramsJson: JSON.stringify(
            {
              title: '截图素材流转记录',
              folder: '截图流转',
              tags: ['智能截图', '素材流转', '智流'],
              source: '{{imagePath}}',
              content:
                '## 来源说明\n- 截图：`{{imagePath}}`\n- 补充指令：{{input}}\n\n## 提取与流转结果\n{{prev}}',
            },
            null,
            2,
          ),
        },
      ],
      edges: [
        { id: 'e-ct-vis', from: 'trigger', to: 'cap-vision', label: '并行' },
        { id: 'e-ct-src', from: 'trigger', to: 'cap-search', label: '并行' },
        { id: 'e-cvis-m', from: 'cap-vision', to: 'cap-merge' },
        { id: 'e-csrc-m', from: 'cap-search', to: 'cap-merge' },
        { id: 'e-cm-cua', from: 'cap-merge', to: 'cap-cua' },
        { id: 'e-ccua-save', from: 'cap-cua', to: 'cap-save' },
      ],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'starter-downloads-tidy',
      name: '批量整理文件并生成汇总报告',
      description:
        '扫描下载目录拟定分类方案，经你人工确认后安全归档文件，并将汇总报告存入「随记」。',
      category: 'files',
      icon: 'folder',
      pinned: true,
      isStarter: true,
      variables: [
        {
          name: 'targetDir',
          label: '目标目录',
          defaultValue: '~/Downloads',
          placeholder: '例如 ~/Downloads 或 ~/Desktop',
          required: true,
        },
        {
          name: 'archiveRule',
          label: '整理偏好',
          defaultValue: '按 文档/图片/安装包/压缩包 分类，保留近 3 天临时文件不动',
          placeholder: '描述分类规则或排除项',
        },
      ],
      batch: { enabled: false, csvText: '' },
      schedule: { enabled: false, cron: '30 17 * * 5', label: '每周五 17:30' },
      nodes: [
        { id: 'trigger', kind: 'trigger', title: '手动 / 每周五启动', enabled: true },
        {
          id: 'tidy-scan',
          kind: 'agent',
          title: '扫描目录并拟定方案',
          enabled: true,
          toolsHint: ['Shell', 'Python'],
          prompt:
            '请先以只读方式扫描目录 `{{targetDir}}`（只扫描顶层及一层子目录，严禁移动或删除任何文件）。\n' +
            '整理规则：{{archiveRule}}。\n输出 Markdown 分类对照表与需人工复核的大文件清单。',
        },
        {
          id: 'tidy-confirm',
          kind: 'confirm',
          title: '人工确认整理方案',
          enabled: true,
          confirmPrompt: '请核对上一步生成的分类方案，确认无误后点击「继续执行」移动文件。',
          showScreenshot: false,
        },
        {
          id: 'tidy-execute',
          kind: 'agent',
          title: '安全归档与重命名',
          enabled: true,
          toolsHint: ['Shell', 'Python'],
          prompt:
            '按已批准方案安全归档文件（严禁删除任何用户文件，同名自动追加序号）：\n\n{{prev}}\n\n' +
            '完成后输出精炼的 Markdown 归档报告。',
        },
        {
          id: 'tidy-save',
          kind: 'app-action',
          title: '汇总报告存入随记',
          enabled: true,
          appId: 'knowledge-studio',
          action: 'saveNote',
          paramsJson: JSON.stringify(
            {
              title: '下载目录归档报告',
              folder: '自动化归档',
              tags: ['智流', '文件整理'],
              content: '# 下载目录归档报告\n\n目标目录：`{{targetDir}}`\n\n{{prev}}',
            },
            null,
            2,
          ),
        },
      ],
      edges: [
        { id: 'e-dt-1', from: 'trigger', to: 'tidy-scan' },
        { id: 'e-d1-2', from: 'tidy-scan', to: 'tidy-confirm' },
        { id: 'e-d2-3', from: 'tidy-confirm', to: 'tidy-execute' },
        { id: 'e-d3-4', from: 'tidy-execute', to: 'tidy-save' },
      ],
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'starter-batch-form-fill',
      name: '自动操作桌面应用完成重复填表',
      description:
        '按表格清单逐行自动填写网页或桌面表单，每条提交前由你确认核对，失败行支持一键重试。',
      category: 'batch',
      icon: 'table',
      pinned: true,
      isStarter: true,
      variables: [
        {
          name: 'formTarget',
          label: '目标表单窗口',
          defaultValue: 'Google Chrome 中的费用报销 / 审批填报页',
          placeholder: '填写目标浏览器标签或桌面应用名称',
          required: true,
        },
      ],
      batch: {
        enabled: true,
        csvText: DEFAULT_BATCH_CSV,
        filename: '示例报销清单.csv',
      },
      schedule: { enabled: false, cron: '', label: '手动触发' },
      nodes: [
        { id: 'trigger', kind: 'trigger', title: '按表格逐行启动', enabled: true },
        {
          id: 'batch-fill',
          kind: 'cua',
          title: '自动填写当前行表单',
          enabled: true,
          targetApp: '{{formTarget}}',
          safetyLevel: 'careful',
          verifyScreenshot: true,
          goal:
            '正在处理第 {{rowIndex}} / {{rowTotal}} 行。\n' +
            '在目标表单（{{formTarget}}）中填写以下字段（先不要点击提交）：\n' +
            '- 姓名：{{row.姓名}}\n- 部门：{{row.部门}}\n- 类目：{{row.报销类目}}\n- 金额：{{row.金额}}\n- 备注：{{row.备注}}',
        },
        {
          id: 'batch-confirm',
          kind: 'confirm',
          title: '提交前人工核对',
          enabled: true,
          confirmPrompt:
            '第 {{rowIndex}}/{{rowTotal}} 行（{{row.姓名}} · {{row.报销类目}} ¥{{row.金额}}）已填好，核对截图无误后放行提交。',
          showScreenshot: true,
        },
        {
          id: 'batch-submit',
          kind: 'cua',
          title: '确认提交并检查回执',
          enabled: true,
          targetApp: '{{formTarget}}',
          safetyLevel: 'careful',
          verifyScreenshot: true,
          goal: '点击表单「提交」按钮，等待成功回执并准备好下一条空白表单。\n备注：{{prev}}',
        },
      ],
      edges: [
        { id: 'e-bt-1', from: 'trigger', to: 'batch-fill' },
        { id: 'e-b1-2', from: 'batch-fill', to: 'batch-confirm' },
        { id: 'e-b2-3', from: 'batch-confirm', to: 'batch-submit' },
      ],
      createdAt: now,
      updatedAt: now,
    },
  ]
}

export function createBlankNode(kind: FlowNodeKind): FlowNode {
  const id = createNodeId(kind)
  switch (kind) {
    case 'trigger':
      return { id, kind: 'trigger', title: '流程起点', enabled: true }
    case 'cua':
      return {
        id,
        kind: 'cua',
        title: '操作桌面应用',
        enabled: true,
        targetApp: '',
        goal: '',
        verifyScreenshot: true,
        safetyLevel: 'standard',
      }
    case 'agent':
      return {
        id,
        kind: 'agent',
        title: 'AI 处理',
        enabled: true,
        prompt: '',
        toolsHint: ['Shell', 'Python'],
      }
    case 'app-action':
      return {
        id,
        kind: 'app-action',
        title: '调用已装应用',
        enabled: true,
        appId: 'knowledge-studio',
        action: 'saveNote',
        paramsJson: JSON.stringify({ title: '智流结果', tags: ['智流'], content: '{{prev}}' }, null, 2),
      }
    case 'confirm':
      return {
        id,
        kind: 'confirm',
        title: '人工确认',
        enabled: true,
        confirmPrompt: '请核对上一步结果，确认无误后点击「继续执行」。',
        showScreenshot: true,
      }
    case 'merge':
      return {
        id,
        kind: 'merge',
        title: '汇总结果',
        enabled: true,
        mergeStrategy: 'markdown-sections',
      }
  }
}

export function createBlankWorkflow(): WorkflowDefinition {
  const now = new Date().toISOString()
  const firstNode = createBlankNode('agent')
  firstNode.title = 'AI 处理任务'
  return {
    id: createWorkflowId('wf'),
    name: '新建自动化流程',
    description: '可视化编排自动化步骤',
    category: 'custom',
    icon: 'bolt',
    pinned: false,
    variables: [
      {
        name: 'input',
        label: '输入内容',
        defaultValue: '',
        placeholder: '运行前可填写目标上下文、路径或网址',
      },
    ],
    batch: { enabled: false, csvText: '' },
    schedule: { enabled: false, cron: '0 9 * * *', label: '每天早 9:00' },
    nodes: [{ id: 'trigger', kind: 'trigger', title: '手动启动', enabled: true }, firstNode],
    edges: [{ id: createEdgeId('trigger', firstNode.id), from: 'trigger', to: firstNode.id }],
    createdAt: now,
    updatedAt: now,
  }
}

/**
 * Adds a downstream child node after `parentId`.
 * If `parentId` already has downstream children, splices the new node between `parentId`
 * and its first child when `splice` is true, or adds as a clean new branch edge.
 */
export function addChildNodeToDag(
  wf: WorkflowDefinition,
  parentId: string,
  kind: FlowNodeKind = 'agent',
): { workflow: WorkflowDefinition; newNodeId: string } {
  const newNode = createBlankNode(kind)
  const outgoing = wf.edges.filter((e) => e.from === parentId)
  let nextEdges: FlowEdge[]
  if (outgoing.length === 1) {
    // Cleanly splice in-series between parent and its single child
    const existing = outgoing[0]
    nextEdges = [
      ...wf.edges.filter((e) => e.id !== existing.id),
      { id: createEdgeId(parentId, newNode.id), from: parentId, to: newNode.id },
      { id: createEdgeId(newNode.id, existing.to), from: newNode.id, to: existing.to },
    ]
  } else {
    nextEdges = [
      ...wf.edges,
      { id: createEdgeId(parentId, newNode.id), from: parentId, to: newNode.id },
    ]
  }
  return {
    workflow: {
      ...wf,
      nodes: [...wf.nodes, newNode],
      edges: nextEdges,
    },
    newNodeId: newNode.id,
  }
}

/**
 * Adds a parallel sibling branch alongside `nodeId`:
 * Shares the same upstream parent(s) as `nodeId`, and converges into the same downstream
 * target if `nodeId` already points to a downstream node (auto-creating fan-in!).
 */
export function addParallelBranchToDag(
  wf: WorkflowDefinition,
  nodeId: string,
  kind: FlowNodeKind = 'agent',
): { workflow: WorkflowDefinition; newNodeId: string } {
  const targetNode = wf.nodes.find((n) => n.id === nodeId)
  if (!targetNode) return { workflow: wf, newNodeId: nodeId }

  // If invoked on the root trigger itself, fan out a new parallel branch from trigger
  if (targetNode.kind === 'trigger') {
    const newNode = createBlankNode(kind)
    newNode.title = `并行分支 · ${newNode.title}`
    return {
      workflow: {
        ...wf,
        nodes: [...wf.nodes, newNode],
        edges: [
          ...wf.edges,
          { id: createEdgeId(nodeId, newNode.id), from: nodeId, to: newNode.id, label: '并行' },
        ],
      },
      newNodeId: newNode.id,
    }
  }

  const newNode = createBlankNode(kind)
  newNode.title = `并行 · ${newNode.title}`
  const parents = wf.edges.filter((e) => e.to === nodeId).map((e) => e.from)
  const children = wf.edges.filter((e) => e.from === nodeId).map((e) => e.to)
  const fallbackParent = parents.length > 0 ? parents : [wf.nodes[0]?.id].filter(Boolean)

  const addedEdges: FlowEdge[] = []
  for (const p of fallbackParent) {
    addedEdges.push({ id: createEdgeId(p, newNode.id), from: p, to: newNode.id, label: '并行' })
  }
  for (const c of children) {
    addedEdges.push({ id: createEdgeId(newNode.id, c), from: newNode.id, to: c })
  }

  return {
    workflow: {
      ...wf,
      nodes: [...wf.nodes, newNode],
      edges: [...wf.edges, ...addedEdges],
    },
    newNodeId: newNode.id,
  }
}

/**
 * Removes a non-trigger node from the DAG while reconnecting its immediate parents
 * to its immediate children so the graph stays intact.
 */
export function deleteNodeFromDag(wf: WorkflowDefinition, nodeId: string): WorkflowDefinition {
  const target = wf.nodes.find((n) => n.id === nodeId)
  if (!target || target.kind === 'trigger') return wf

  const parents = wf.edges.filter((e) => e.to === nodeId).map((e) => e.from)
  const children = wf.edges.filter((e) => e.from === nodeId).map((e) => e.to)

  const remainingEdges = wf.edges.filter((e) => e.from !== nodeId && e.to !== nodeId)
  const existingKeys = new Set(remainingEdges.map((e) => `${e.from}->${e.to}`))

  for (const p of parents) {
    for (const c of children) {
      if (p !== c && !existingKeys.has(`${p}->${c}`)) {
        remainingEdges.push({ id: createEdgeId(p, c), from: p, to: c })
        existingKeys.add(`${p}->${c}`)
      }
    }
  }

  return {
    ...wf,
    nodes: wf.nodes.filter((n) => n.id !== nodeId),
    edges: remainingEdges,
  }
}

export function normalizeGeneratedWorkflow(raw: unknown, fallbackPrompt: string): WorkflowDefinition {
  const obj = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {}
  const now = new Date().toISOString()

  const parseNodeRecord = (s: Record<string, unknown>, idx: number): FlowNode => {
    const kind = normalizeNodeKind(s.kind ?? s.type)
    const id =
      typeof s.id === 'string' && s.id.trim()
        ? s.id.trim().replace(/[^a-zA-Z0-9_-]/g, '_')
        : createNodeId(`${kind}-${idx + 1}`)
    const base: FlowNode = {
      id,
      kind,
      title: typeof s.title === 'string' && s.title.trim() ? s.title.trim() : `节点 ${idx + 1}`,
      enabled: s.enabled !== false,
    }
    if (kind === 'cua') {
      base.targetApp = typeof s.targetApp === 'string' ? s.targetApp.trim() : ''
      base.goal = typeof s.goal === 'string' ? s.goal.trim() : ''
      base.verifyScreenshot = s.verifyScreenshot !== false
      base.safetyLevel =
        s.safetyLevel === 'readonly' || s.safetyLevel === 'careful' ? s.safetyLevel : 'standard'
    } else if (kind === 'agent') {
      base.prompt = typeof s.prompt === 'string' ? s.prompt.trim() : ''
      base.toolsHint = Array.isArray(s.toolsHint)
        ? s.toolsHint.map((x) => String(x)).filter(Boolean)
        : ['Shell', 'Python']
    } else if (kind === 'app-action') {
      base.appId = typeof s.appId === 'string' && s.appId.trim() ? s.appId.trim() : 'knowledge-studio'
      base.action = typeof s.action === 'string' && s.action.trim() ? s.action.trim() : 'saveNote'
      if (typeof s.paramsJson === 'string' && s.paramsJson.trim()) {
        base.paramsJson = s.paramsJson.trim()
      } else if (s.params && typeof s.params === 'object') {
        base.paramsJson = JSON.stringify(s.params, null, 2)
      } else {
        base.paramsJson = JSON.stringify({ content: '{{prev}}' }, null, 2)
      }
    } else if (kind === 'confirm') {
      base.confirmPrompt =
        typeof s.confirmPrompt === 'string' && s.confirmPrompt.trim()
          ? s.confirmPrompt.trim()
          : '请核对上游结果无误后放行继续。'
      base.showScreenshot = s.showScreenshot !== false
    } else if (kind === 'merge') {
      base.mergeStrategy = 'markdown-sections'
    }
    return base
  }

  let nodes: FlowNode[] = []
  let edges: FlowEdge[] = []

  if (Array.isArray(obj.nodes) && obj.nodes.length > 0) {
    nodes = obj.nodes
      .filter((n): n is Record<string, unknown> => Boolean(n && typeof n === 'object'))
      .map(parseNodeRecord)

    if (!nodes.some((n) => n.kind === 'trigger')) {
      const trigger: FlowNode = { id: 'trigger', kind: 'trigger', title: '工作流入口', enabled: true }
      const firstId = nodes[0]?.id
      nodes = [trigger, ...nodes]
      if (firstId) {
        edges.push({ id: createEdgeId('trigger', firstId), from: 'trigger', to: firstId })
      }
    }

    const validIds = new Set(nodes.map((n) => n.id))
    const rawEdges = Array.isArray(obj.edges) ? obj.edges : []
    for (const e of rawEdges) {
      if (!e || typeof e !== 'object') continue
      const rec = e as Record<string, unknown>
      const from = typeof rec.from === 'string' ? rec.from.trim() : ''
      const to = typeof rec.to === 'string' ? rec.to.trim() : ''
      if (from && to && from !== to && validIds.has(from) && validIds.has(to)) {
        edges.push({
          id: createEdgeId(from, to),
          from,
          to,
          ...(typeof rec.label === 'string' && rec.label.trim() ? { label: rec.label.trim() } : {}),
        })
      }
    }
    if (edges.length === 0 && nodes.length > 1) {
      for (let i = 0; i < nodes.length - 1; i += 1) {
        edges.push({ id: createEdgeId(nodes[i].id, nodes[i + 1].id), from: nodes[i].id, to: nodes[i + 1].id })
      }
    }
  } else if (Array.isArray(obj.steps) && obj.steps.length > 0) {
    const parsedSteps = obj.steps
      .filter((s): s is Record<string, unknown> => Boolean(s && typeof s === 'object'))
      .map(parseNodeRecord)
    nodes = [{ id: 'trigger', kind: 'trigger', title: '工作流入口', enabled: true }, ...parsedSteps]
    for (let i = 0; i < nodes.length - 1; i += 1) {
      edges.push({ id: createEdgeId(nodes[i].id, nodes[i + 1].id), from: nodes[i].id, to: nodes[i + 1].id })
    }
  } else {
    const fallbackNode: FlowNode = {
      id: createNodeId('agent'),
      kind: 'agent',
      title: '执行用户目标',
      enabled: true,
      prompt: fallbackPrompt,
      toolsHint: ['Shell', 'Python'],
    }
    nodes = [{ id: 'trigger', kind: 'trigger', title: '工作流入口', enabled: true }, fallbackNode]
    edges = [{ id: createEdgeId('trigger', fallbackNode.id), from: 'trigger', to: fallbackNode.id }]
  }

  const rawVars = Array.isArray(obj.variables) ? obj.variables : []
  const variables = rawVars
    .filter((v): v is Record<string, unknown> => Boolean(v && typeof v === 'object' && typeof v.name === 'string'))
    .map((v) => ({
      name: String(v.name).trim().replace(/[^a-zA-Z0-9_\u4e00-\u9fff]/g, '') || 'input',
      label: typeof v.label === 'string' && v.label.trim() ? v.label.trim() : String(v.name),
      defaultValue: typeof v.defaultValue === 'string' ? v.defaultValue : '',
      placeholder: typeof v.placeholder === 'string' ? v.placeholder : '',
    }))

  const rawSchedule = obj.schedule && typeof obj.schedule === 'object' ? (obj.schedule as Record<string, unknown>) : {}
  const cron = typeof rawSchedule.cron === 'string' ? rawSchedule.cron.trim() : ''
  const rawBatch = obj.batch && typeof obj.batch === 'object' ? (obj.batch as Record<string, unknown>) : {}

  return {
    id: createWorkflowId('ai'),
    name:
      typeof obj.name === 'string' && obj.name.trim()
        ? obj.name.trim().slice(0, 40)
        : fallbackPrompt.slice(0, 22),
    description:
      typeof obj.description === 'string' && obj.description.trim()
        ? obj.description.trim()
        : fallbackPrompt,
    category: normalizeCategory(obj.category),
    icon: typeof obj.icon === 'string' && obj.icon.trim() ? obj.icon.trim() : 'bolt',
    pinned: false,
    variables,
    batch: {
      enabled: Boolean(rawBatch.enabled),
      csvText: typeof rawBatch.csvText === 'string' ? rawBatch.csvText : '',
    },
    schedule: {
      enabled: Boolean(rawSchedule.enabled && cron),
      cron: cron || '0 9 * * *',
      label: typeof rawSchedule.label === 'string' && rawSchedule.label.trim() ? rawSchedule.label.trim() : '自定义计划',
    },
    nodes,
    edges,
    createdAt: now,
    updatedAt: now,
  }
}

export async function generateWorkflowFromPrompt(
  idea: string,
  availableCapabilities: Array<{ appId: string; appName: string; action: string; title?: string; description: string }>,
): Promise<WorkflowDefinition> {
  const trimmed = idea.trim()
  if (!trimmed) throw new Error('请输入想自动化的任务描述')
  const boundedIdea = trimmed.length > 4000 ? `${trimmed.slice(0, 3900)}\n…[已截断]` : trimmed

  const llm = window.DSHApp?.llm
  if (!llm?.complete) {
    throw new Error('当前环境未连接 DSH 直连 LLM 服务，请从模板或空白画布开始。')
  }

  const capList = availableCapabilities
    .slice(0, 20)
    .map((c) => {
      const desc = String(c.description || '').replace(/\s+/g, ' ').trim().slice(0, 140)
      return `- ${c.appId}.${c.action} (${c.title || c.action}): ${desc}`
    })
    .join('\n')

  const system = `你是 macOS「智流 (Flow Pilot)」的并行 DAG 自动化工作流架构师。
请将用户的一句话自动化想法转化为结构化 DAG 工作流 JSON（支持多分支并行执行与汇聚！）。
严格仅返回一个合法 JSON 对象，字段如下：
{
  "name": "简短中文名称（<=18字）",
  "description": "一句话清晰说明流程作用",
  "category": "files | monitor | batch | capture | custom",
  "variables": [{ "name": "英文变量名", "label": "中文标签", "defaultValue": "合理默认值", "placeholder": "提示" }],
  "batch": { "enabled": false, "csvText": "" },
  "schedule": { "enabled": false, "cron": "0 9 * * *", "label": "每天早 9:00" },
  "nodes": [
    { "id": "trigger", "kind": "trigger", "title": "触发入口" },
    // 可选节点 kind：
    // - "cua": { "id": "n1", "kind": "cua", "title": "...", "targetApp": "软件名", "goal": "自然语言 GUI 目标（可用 {{prev}} / {{node.id}} / {{var}} / {{row.列}}）", "verifyScreenshot": true, "safetyLevel": "readonly | standard | careful" }
    // - "agent": { "id": "n2", "kind": "agent", "title": "...", "prompt": "执行指令", "toolsHint": ["Shell", "Python", "MCP", "Web"] }
    //   （注意：如果该步骤仅做文本整理、总结、翻译、分类、改写等纯大模型处理，不需要读写文件/命令行/联网/MCP，请将 toolsHint 设为 [] 以启用极速流式生成！）
    // - "app-action": { "id": "n3", "kind": "app-action", "title": "...", "appId": "...", "action": "...", "params": { ... } }
    // - "confirm": { "id": "n4", "kind": "confirm", "title": "...", "confirmPrompt": "给用户的确认说明", "showScreenshot": true }
    // - "merge": { "id": "m1", "kind": "merge", "title": "汇聚并行结果" }
  ],
  "edges": [
    { "from": "trigger", "to": "n1", "label": "并行" },
    { "from": "trigger", "to": "n2", "label": "并行" },
    { "from": "n1", "to": "m1" },
    { "from": "n2", "to": "m1" }
  ]
}
原则：
- 当任务包含 2 个以上独立数据源/采集/检索动作时，主动从 trigger 或上游节点扇出并行分支，再汇聚到 merge 或下游 agent 节点！
- 涉及发消息、移动/删除文件、最终提交表单等高风险动作前，务必插入一个 "confirm" 人工确认断点；
- 若用户提到定时/每天/每周，填充对应 5 段 cron；若提到表格/CSV/批量逐行，设置 batch.enabled: true 并给 2-3 行示例 csvText。
- 可用跨应用能力：
${capList || '- knowledge-studio.saveNote (静默入库): 保存 Markdown 笔记至随记'}`

  const res = await llm.complete({
    role: 'primary',
    system,
    prompt: `请为以下自动化需求生成完整可执行的「智流」DAG 工作流 JSON：\n\n${boundedIdea}`,
    json: true,
    temperature: 0.25,
    maxTokens: 2800,
    jsonMaxRetries: 3,
  })

  let parsed = res.parsedJson
  if (!parsed && res.text) {
    const fenced = /```(?:json)?\s*([\s\S]*?)```/i.exec(res.text)
    const candidate = fenced?.[1]?.trim() || /\{[\s\S]*\}/.exec(res.text)?.[0]
    if (candidate) {
      try {
        parsed = JSON.parse(candidate)
      } catch {
        parsed = undefined
      }
    }
  }
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('模型返回的 DAG JSON 无效，请重试或补充描述。')
  }
  return normalizeGeneratedWorkflow(parsed, trimmed)
}
