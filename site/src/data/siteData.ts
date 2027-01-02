import type {
  CorePillar,
  CreatorTemplate,
  DisplayModeInfo,
  FaqItem,
  FlagshipApp,
  InstallMethod,
  LinkFlow,
  OmniboxChip,
  QuickEditScenario,
  SiteMeta,
} from './types';

export const SITE_META: SiteMeta = {
  version: '0.11.0',
  packageName: 'dsh-app-center',
  repoUrl: 'https://github.com/omdsh-dev/dsh-app-center',
  npmUrl: 'https://www.npmjs.com/package/dsh-app-center',
  uiKitNpmUrl: 'https://www.npmjs.com/package/dsh-app-center-ui',
  docsUrl: 'https://github.com/omdsh-dev/dsh-app-center/tree/main/docs',
  releasesUrl: 'https://github.com/omdsh-dev/dsh-app-center/releases',
  license: 'MIT',
  platform: 'macOS (darwin)',
  dshEngine: '^0.4.0-rc.1',
  nodeEngine: '>=22',
  appCount: 7,
};

export const OMNIBOX_CHIPS: OmniboxChip[] = [
  {
    id: 'mention-vault',
    kind: 'app',
    label: { zh: '@随记', en: '@Vault' },
    insertText: { zh: '@随记 把今天的会议要点整理为笔记', en: '@Vault Turn today’s meeting takeaways into a note' },
  },
  {
    id: 'mention-snap',
    kind: 'app',
    label: { zh: '@智能截图', en: '@SnapPilot' },
    insertText: { zh: '@智能截图 识别表格并导出 CSV', en: '@SnapPilot OCR this table and export CSV' },
  },
  {
    id: 'mention-audio',
    kind: 'app',
    label: { zh: '@听记', en: '@AudioNotes' },
    insertText: { zh: '@听记 检索上周关于发版排期的录音', en: '@AudioNotes Search last week’s release meeting' },
  },
  {
    id: 'slash-create',
    kind: 'slash',
    label: { zh: '/新建APP', en: '/new-app' },
    insertText: { zh: '/新建APP 做一个本地 Markdown 每日简报工具', en: '/new-app Build a local Markdown daily brief tool' },
  },
  {
    id: 'slash-edit',
    kind: 'slash',
    label: { zh: '/修改界面', en: '/quick-edit' },
    insertText: { zh: '/修改界面 把详情页改成紧凑双列卡片', en: '/quick-edit Switch the inspector to a compact 2-col grid' },
  },
];

export const QUICK_EDIT_SCENARIOS: QuickEditScenario[] = [
  {
    id: 'layout-density',
    label: { zh: '调整布局密度', en: 'Tighten layout' },
    prompt: {
      zh: '把右侧详情栏改成双列卡片，默认折叠低频设置，把主按钮固定在底部。',
      en: 'Switch the inspector to a 2-column grid, collapse secondary settings by default, and pin the primary action.',
    },
    targetSelector: '.qe-preview-grid',
    badge: { zh: '原位框选速改', en: 'Quick-edit selection' },
    diffLines: [
      { kind: 'ctx', code: '<section className="detail-panel">' },
      { kind: 'del', code: '  <div className="stack-vertical gap-16">' },
      { kind: 'add', code: '  <div className="grid-2col gap-10">' },
      { kind: 'add', code: '  <Collapsible title="Advanced" defaultOpen={false} />' },
      { kind: 'ctx', code: '  <footer className="sticky-action-bar">' },
    ],
    beforeState: {
      zh: { columns: 1, advancedOpen: true, primaryBar: 'inline', note: '单列长表单 · 需滚动到底部提交' },
      en: { columns: 1, advancedOpen: true, primaryBar: 'inline', note: 'Single long column · scroll to save' },
    },
    afterState: {
      zh: { columns: 2, advancedOpen: false, primaryBar: 'sticky', note: '紧凑双列 · 主操作始终可见' },
      en: { columns: 2, advancedOpen: false, primaryBar: 'sticky', note: 'Compact 2-column · primary action pinned' },
    },
  },
  {
    id: 'add-filter',
    label: { zh: '新增筛选栏', en: 'Add filter bar' },
    prompt: {
      zh: '在列表顶部增加按状态筛选和关键词搜索，使用本地 SQLite FTS5 查询。',
      en: 'Add a status filter and keyword search above the list backed by local SQLite FTS5.',
    },
    targetSelector: '.qe-preview-toolbar',
    badge: { zh: '数据层联动', en: 'Data-layer update' },
    diffLines: [
      { kind: 'ctx', code: 'const items = queryRows({ limit: 50 });' },
      { kind: 'del', code: 'return <List rows={items} />;' },
      { kind: 'add', code: 'const [status, setStatus] = useState("all");' },
      { kind: 'add', code: 'const matched = queryFts({ status, q });' },
      { kind: 'add', code: 'return <><FilterBar /><List rows={matched} /></>;' },
    ],
    beforeState: {
      zh: { filters: [], count: 42, note: '展示全部 42 条记录，无检索入口' },
      en: { filters: [], count: 42, note: 'Showing all 42 rows with no search input' },
    },
    afterState: {
      zh: { filters: ['全部', '进行中', '已归档'], count: 6, note: '毫秒级 FTS5 筛选 · 命中 6 条' },
      en: { filters: ['All', 'Active', 'Archived'], count: 6, note: 'Instant FTS5 filter · 6 matches' },
    },
  },
  {
    id: 'theme-contrast',
    label: { zh: '提升文字对比度', en: 'Refine contrast' },
    prompt: {
      zh: '把弱化标签从三阶灰提到二阶灰，保持仅使用 DSH 主题令牌，不写死颜色值。',
      en: 'Lift muted labels from tertiary to secondary ink using DSH theme tokens only—no hardcoded colors.',
    },
    targetSelector: '.qe-preview-meta',
    badge: { zh: '宿主令牌守卫', en: 'Token-safe styling' },
    diffLines: [
      { kind: 'ctx', code: '.meta-caption {' },
      { kind: 'del', code: '  color: var(--dsw-alias-label-tertiary);' },
      { kind: 'add', code: '  color: var(--dsw-alias-label-secondary);' },
      { kind: 'add', code: '  font-variant-numeric: tabular-nums;' },
      { kind: 'ctx', code: '}' },
    ],
    beforeState: {
      zh: { contrast: '3.1:1', token: '--dsw-alias-label-tertiary', note: '亮屏下时间戳偏淡' },
      en: { contrast: '3.1:1', token: '--dsw-alias-label-tertiary', note: 'Timestamps read faint in daylight' },
    },
    afterState: {
      zh: { contrast: '5.4:1', token: '--dsw-alias-label-secondary', note: '清晰易读 · 等宽数字对齐' },
      en: { contrast: '5.4:1', token: '--dsw-alias-label-secondary', note: 'Crisp legibility · tabular numerals' },
    },
  },
  {
    id: 'add-export',
    label: { zh: '加入导出按钮', en: 'Add export action' },
    prompt: {
      zh: '在右上角加一个导出按钮，支持直接导出 Markdown 和 CSV，不离开当前窗口。',
      en: 'Add an Export button in the topbar for one-click Markdown and CSV export without leaving the view.',
    },
    targetSelector: '.qe-preview-actions',
    badge: { zh: '44px 顶栏扩展', en: '44px topbar slot' },
    diffLines: [
      { kind: 'ctx', code: '<AppTopbar title={title}>' },
      { kind: 'add', code: '  <UiButton size="sm" onClick={exportMarkdown}>' },
      { kind: 'add', code: '    Export MD / CSV' },
      { kind: 'add', code: '  </UiButton>' },
      { kind: 'ctx', code: '</AppTopbar>' },
    ],
    beforeState: {
      zh: { actions: ['刷新', '设置'], note: '需手动复制正文到外部编辑器' },
      en: { actions: ['Refresh', 'Settings'], note: 'Manual copy-paste required' },
    },
    afterState: {
      zh: { actions: ['导出 MD/CSV', '刷新', '设置'], note: '一键落盘 · 保留完整元数据' },
      en: { actions: ['Export MD/CSV', 'Refresh', 'Settings'], note: 'One-click file export with frontmatter' },
    },
  },
];

export const LINK_FLOWS: LinkFlow[] = [
  {
    id: 'snap-to-vault-and-paper',
    title: { zh: '截图直达随记与论文书架', en: 'Screenshot to Vault & Papers' },
    summary: {
      zh: '⌥⇧S 框选公式或白板后，截图栏自动聚合声明了 uiContexts: ["screenshot"] 的应用动作，一键静默入库。',
      en: 'Capture with ⌥⇧S and the floating bar surfaces every app declaring uiContexts: ["screenshot"] for one-click silent ingest.',
    },
    nodes: [
      {
        appId: 'snap-pilot',
        appName: { zh: '智能截图', en: 'Snap Pilot' },
        icon: 'scan',
        role: { zh: '触发源 · 零闪屏预截屏', en: 'Trigger · Pre-capture' },
        stepLabel: { zh: '框选 + 两阶段 OCR', en: 'Region + 2-stage OCR' },
      },
      {
        appId: 'knowledge-studio',
        appName: { zh: '随记', en: 'Knowledge Studio' },
        icon: 'book-open',
        role: { zh: 'headless 写盘', en: 'headless ingest' },
        stepLabel: { zh: 'saveNote（保留原图）', en: 'saveNote (keeps original)' },
      },
      {
        appId: 'paper-reader',
        appName: { zh: '论文阅读', en: 'Paper Reader' },
        icon: 'file-text',
        role: { zh: 'headless 入书架', en: 'headless library add' },
        stepLabel: { zh: 'addPaper（arXiv 补全）', en: 'addPaper (arXiv metadata)' },
      },
    ],
    payload: {
      tool: 'app_center_call',
      arguments: {
        appId: 'knowledge-studio',
        action: 'saveNote',
        input: {
          title: 'Attention scaling note',
          sourcePath: 'data/captures/2027-01-02-snap.png',
          preserveOriginal: true,
          tags: ['research', 'ocr'],
        },
      },
    },
    securityNote: {
      zh: '隔离 Node 子进程执行 headless 写盘；需目标开启 allowOtherApps 且命中调用方 2 级白名单。',
      en: 'Runs in an isolated Node subprocess; gated by allowOtherApps and the caller allowlist.',
    },
  },
  {
    id: 'audio-to-flow-and-dsh',
    title: { zh: '听记纪要驱动智流与主会话', en: 'Transcript to Flow & DSH' },
    summary: {
      zh: '会议录音结束后，先检索本地 FTS5 听记，再交由智流运行跟进 DAG，重度调研直接委派可见 DSH 主会话。',
      en: 'After a meeting ends, query local FTS5 transcripts, launch a Flow Pilot DAG, and delegate heavy follow-ups to a visible DSH session.',
    },
    nodes: [
      {
        appId: 'audio-notes',
        appName: { zh: '听记', en: 'Audio Notes' },
        icon: 'mic',
        role: { zh: '来源 · 双轨字幕', en: 'Source · Dual-track' },
        stepLabel: { zh: 'searchTranscripts', en: 'searchTranscripts' },
      },
      {
        appId: 'flow-pilot',
        appName: { zh: '智流', en: 'Flow Pilot' },
        icon: 'git-branch',
        role: { zh: '编排 · DAG 节点', en: 'Orchestrate · DAG' },
        stepLabel: { zh: 'runWorkflow', en: 'runWorkflow' },
      },
      {
        appId: 'dsh-main',
        appName: { zh: 'DSH 主会话', en: 'DSH Session' },
        icon: 'terminal',
        role: { zh: '委派 · hidden: false', en: 'Delegate · hidden: false' },
        stepLabel: { zh: 'delegate_to_dsh', en: 'delegate_to_dsh' },
      },
    ],
    payload: {
      tool: 'delegate_to_dsh',
      arguments: {
        title: 'Follow up Q3 launch blockers',
        sourceAppId: 'flow-pilot',
        prompt: 'Draft engineering checklist from transcript #an_8421.',
        hidden: false,
      },
    },
    securityNote: {
      zh: 'delegate_to_dsh 创建的是 DSH 主侧栏可见会话（hidden: false），不会隐藏在应用私有列表中。',
      en: 'delegate_to_dsh always opens a visible main DSH session (hidden: false) synced in the sidebar.',
    },
  },
  {
    id: 'rehearsal-to-vault',
    title: { zh: '演练复盘自动归档随记', en: 'Rehearsal report to Vault' },
    summary: {
      zh: '使用免手动 Auto-VAD 完成一轮面试或演讲后，将五维评分卡与薄弱点直接写入 Obsidian Vault 长期追踪。',
      en: 'After a hands-free Auto-VAD session, archive the five-dimension scorecard and action items straight into your Vault.',
    },
    nodes: [
      {
        appId: 'rehearsal-coach',
        appName: { zh: '实战演练', en: 'Rehearsal Coach' },
        icon: 'message-square',
        role: { zh: 'Auto-VAD + TTS 防回声', en: 'Auto-VAD + TTS guard' },
        stepLabel: { zh: 'listReports', en: 'listReports' },
      },
      {
        appId: 'knowledge-studio',
        appName: { zh: '随记', en: 'Knowledge Studio' },
        icon: 'book-open',
        role: { zh: '归档 · Obsidian MD', en: 'Archive · Obsidian MD' },
        stepLabel: { zh: 'saveNote', en: 'saveNote' },
      },
      {
        appId: 'live-island',
        appName: { zh: '执行悬浮窗', en: 'Live Island' },
        icon: 'layers',
        role: { zh: '桌面通知', en: 'Ambient status' },
        stepLabel: { zh: 'getProgressSummary', en: 'getProgressSummary' },
      },
    ],
    payload: {
      tool: 'app_center_call',
      arguments: {
        appId: 'rehearsal-coach',
        action: 'listReports',
        input: { limit: 1, includeScores: true },
      },
    },
    securityNote: {
      zh: '全局动态 Skill dsh-app-<appId> 按需渐进加载，搭配单一通用工具 app_center_call，零工具列表膨胀。',
      en: 'Dynamic skill dsh-app-<appId> loads on demand through one universal tool app_center_call—no tool bloat.',
    },
  },
  {
    id: 'snap-to-island',
    title: { zh: '截图任务实时投递执行悬浮窗', en: 'Snap analysis to Live Island' },
    summary: {
      zh: '把复杂报错截图交给智能截图分析并转入 DSH 主会话，执行悬浮窗自动弹出 peek 条追踪节点进度。',
      en: 'Hand a stack-trace screenshot to a DSH main session while Live Island automatically pops a compact peek bar.',
    },
    nodes: [
      {
        appId: 'snap-pilot',
        appName: { zh: '智能截图', en: 'Snap Pilot' },
        icon: 'scan',
        role: { zh: 'ui-rpc · 视觉分析', en: 'ui-rpc · Visual action' },
        stepLabel: { zh: 'captureAndAnalyze', en: 'captureAndAnalyze' },
      },
      {
        appId: 'dsh-main',
        appName: { zh: 'DSH 主会话', en: 'DSH Session' },
        icon: 'terminal',
        role: { zh: '代码排查', en: 'Debug session' },
        stepLabel: { zh: 'open-session', en: 'open-session' },
      },
      {
        appId: 'live-island',
        appName: { zh: '执行悬浮窗', en: 'Live Island' },
        icon: 'layers',
        role: { zh: '三态灵动条', en: '3-state island' },
        stepLabel: { zh: 'showIsland', en: 'showIsland' },
      },
    ],
    payload: {
      tool: 'app_center_call',
      arguments: {
        appId: 'live-island',
        action: 'showIsland',
        input: { state: 'peek', reason: 'build-error-investigation' },
      },
    },
    securityNote: {
      zh: '截图仅保存在当前应用 data/captures/，经 Bridge 安全路径校验后按需读取。',
      en: 'Captures stay inside the app’s data/captures/ folder and pass strict path validation before access.',
    },
  },
];

export const DISPLAY_MODES: DisplayModeInfo[] = [
  {
    id: 'sidebar',
    name: { zh: 'DSH 侧栏融合', en: 'Sidebar integrated' },
    desc: {
      zh: '统一单行 44px 顶栏，避让宿主右侧控件，构建完立即可用。',
      en: 'Single 44px merged topbar synced with host controls—ready right after build.',
    },
  },
  {
    id: 'floating',
    name: { zh: '纯桌面悬浮窗', en: 'Floating window' },
    desc: {
      zh: '无框原生浮窗，不占侧栏位置，任意全屏空间热键秒呼。',
      en: 'Frameless native panel over any Space, summoned instantly by global hotkey.',
    },
  },
  {
    id: 'app',
    name: { zh: '独立 macOS .app', en: 'Standalone .app' },
    desc: {
      zh: '签名打包到 ~/Applications，零 TCC 权限弹窗，可 Dock 常驻。',
      en: 'Signed bundle in ~/Applications with zero TCC prompts and Dock presence.',
    },
  },
  {
    id: 'both',
    name: { zh: '侧栏 + 独立双形态', en: 'Sidebar + standalone' },
    desc: {
      zh: '兼顾 DSH 内随手打开与独立全屏沉浸，共享同一份本地数据。',
      en: 'Opens inside DSH or as its own window while sharing one local data directory.',
    },
  },
];

export const CREATOR_TEMPLATES: CreatorTemplate[] = [
  {
    id: 'daily-brief',
    mode: 'ordinary',
    displayMode: 'sidebar',
    label: { zh: '每日研发简报', en: 'Daily eng brief' },
    desc: {
      zh: '普通模式：一句话描述，自动选择 native-shell + 侧栏 44px 视图 + 本地 SQLite 存储。',
      en: 'Ordinary mode: describe the outcome and let DSH choose native-shell, 44px sidebar, and SQLite.',
    },
    prompt: {
      zh: '帮我做一个「每日研发简报」应用，汇总剪贴板链接和笔记待办，用直连 LLM 生成三段式晨报，支持按日期回顾。',
      en: 'Build a Daily Eng Brief app that collects links and tasks, summarizes them via direct LLM, and archives by date.',
    },
    features: {
      zh: ['零会话直连 LLM 摘要', 'node:sqlite 按日归档', '一键导出 Markdown'],
      en: ['Sessionless direct LLM', 'SQLite daily archive', 'One-click Markdown export'],
    },
    appJsonSample: `{
  "schemaVersion": 2,
  "id": "daily-brief",
  "displayMode": "sidebar",
  "capabilities": { "agent": true, "workspace": true },
  "provides": { "actions": [{ "name": "addLink", "mode": "headless" }] }
}`,
  },
  {
    id: 'quick-translator',
    mode: 'ordinary',
    displayMode: 'floating',
    label: { zh: '划词快译胶囊', en: 'Selection translator' },
    desc: {
      zh: '普通模式：自动配置全局快捷键与零闪屏悬浮窗，不占左侧栏。',
      en: 'Ordinary mode: wires global hotkey and frameless floating panel without occupying the sidebar.',
    },
    prompt: {
      zh: '做一个悬浮划词快译工具，按 Option+Shift+D 弹出，保留专业术语对照并支持复制结果。',
      en: 'Create a floating selection translator on Option+Shift+D that preserves glossary terms with one-click copy.',
    },
    features: {
      zh: ['preCapture 划词直传', '无双重描边原生浮窗', '自定义术语表设置项'],
      en: ['preCapture selection input', 'Borderless native panel', 'Custom glossary settings'],
    },
    appJsonSample: `{
  "schemaVersion": 2,
  "id": "quick-translator",
  "displayMode": "floating",
  "hasMainView": false,
  "runtime": { "floating": { "enabled": true, "shortcut": "Alt+Shift+D" } }
}`,
  },
  {
    id: 'pr-triage-desk',
    mode: 'professional',
    displayMode: 'both',
    label: { zh: 'PR 分诊工作台', en: 'PR triage desk' },
    desc: {
      zh: '专业模式：先对齐范围、展示形态、能力白名单与 headless 动作契约，再进入实现。',
      en: 'Professional mode: aligns scope, displayMode, allowlists, and headless contracts before coding.',
    },
    prompt: {
      zh: '设计一个 PR 分诊桌面应用：both 双形态，暴露 listPending 与 triagePr 两个 headless action，支持委派 DSH 主会话复核风险 diff。',
      en: 'Design a dual-mode PR triage app exposing headless listPending/triagePr actions and delegating risky diffs to DSH.',
    },
    features: {
      zh: ['both 侧栏与独立 .app 同步', '严格 JSON Schema 输入输出', 'delegate_to_dsh 深度复核'],
      en: ['Synced sidebar + .app', 'Strict JSON Schema contracts', 'delegate_to_dsh deep review'],
    },
    appJsonSample: `{
  "schemaVersion": 2,
  "id": "pr-triage-desk",
  "displayMode": "both",
  "capabilities": { "agent": true, "workspace": true, "skills": true },
  "provides": { "actions": [{ "name": "listPending", "mode": "headless" }] }
}`,
  },
  {
    id: 'release-watcher',
    mode: 'professional',
    displayMode: 'app',
    label: { zh: '独立发版巡检器', en: 'Release watcher' },
    desc: {
      zh: '专业模式：结合定时巡检与独立 .app 签名包，Dock 常驻不打扰主工作流。',
      en: 'Professional mode: scheduled checks packaged as a standalone signed .app living in your Dock.',
    },
    prompt: {
      zh: '创建一个独立打包的发版巡检应用（app 形态），每 30 分钟用 schedule 检查依赖与 CI 状态，异常时通过执行悬浮窗提醒。',
      en: 'Create a standalone .app release watcher polling CI every 30 min via schedule and alerting Live Island on failures.',
    },
    features: {
      zh: ['~/Applications 零 TCC 包', 'DSHApp.schedule 定时任务', '跨应用状态推送'],
      en: ['Zero-TCC bundle in ~/Applications', 'DSHApp.schedule polling', 'Cross-app status alerts'],
    },
    appJsonSample: `{
  "schemaVersion": 2,
  "id": "release-watcher",
  "displayMode": "app",
  "capabilities": { "agent": true, "schedule": true, "workspace": true },
  "permissions": { "cuaPolicy": "ask" }
}`,
  },
];

export const FLAGSHIP_APPS: FlagshipApp[] = [
  {
    id: 'knowledge-studio',
    packageName: 'dsh-app-knowledge-studio',
    version: '2.6.0',
    name: { zh: '随记', en: 'Knowledge Studio' },
    tagline: {
      zh: '原生 Obsidian Vault 知识工作台，保原文入库、关系图谱与悬浮胶囊。',
      en: 'Native Obsidian Vault workspace with preserve-original ingest, graph view, and quick capsule.',
    },
    displayMode: 'sidebar',
    hotkey: 'Alt+Space',
    icon: 'book-open',
    npmUrl: 'https://www.npmjs.com/package/dsh-app-knowledge-studio',
    highlights: {
      zh: [
        '100% 兼容原生 Obsidian Vault 文件夹与 TipTap 静默保存',
        '保完整 Markdown 原文入库 + 非 MD 原件存入 attachments/',
        '独立关系图谱页 + 可拖拽分栏 + GenUI 交互图表',
        '悬浮胶囊（Alt+Space）+ 纯 TS 导出 .docx / .pptx',
      ],
      en: [
        '100% native Obsidian Vault folders with quiet TipTap autosave',
        'Preserve-original Markdown ingest with binaries in attachments/',
        'Dedicated graph view, resizable split panes, and GenUI charts',
        'Quick capsule (Alt+Space) plus native .docx / .pptx export',
      ],
    },
    actions: ['searchNotes', 'openNote', 'saveNote', 'exitAndIngestNote', 'extractSource'],
    demoType: 'vault',
    demoData: {
      vault: 'Research-Vault',
      notes: [
        { title: 'Cordis 4.3 Lifecycle Notes', tag: 'arch', updated: '2m' },
        { title: 'RAG Chunking Benchmarks', tag: 'paper', updated: '18m' },
        { title: 'Q1 Product Roadmap Draft', tag: 'plan', updated: '1h' },
      ],
      links: 48,
      attachments: 14,
    },
  },
  {
    id: 'paper-reader',
    packageName: 'dsh-app-paper-reader',
    version: '2.7.0',
    name: { zh: '论文阅读', en: 'Paper Reader' },
    tagline: {
      zh: '全屏论文书架、纯直连双语翻译、公式表格高清保真与框选语义问答。',
      en: 'Paper library with sessionless bilingual translation, preserved math layout, and box-select Q&A.',
    },
    displayMode: 'sidebar',
    hotkey: null,
    icon: 'file-text',
    npmUrl: 'https://www.npmjs.com/package/dsh-app-paper-reader',
    highlights: {
      zh: [
        '统一万能输入框 + Hugging Face / arXiv 新论文发现与导入',
        '纯直连 LLM 分块双语翻译，表格与公式防重叠排布',
        'DSHApp.ocr 扫描件识别 + KaTeX 公式渲染',
        '双侧框选语义联动、Prefix Cache 增量问答与委派复现',
      ],
      en: [
        'Omnibox search with Hugging Face & arXiv discovery queue',
        'Sessionless direct LLM translation preserving tables & math',
        'DSHApp.ocr scan recognition with crisp KaTeX rendering',
        'Two-pane box-select Q&A with prefix-cache context & delegation',
      ],
    },
    actions: ['searchPapers', 'getPaperDetails', 'addPaper', 'openPaper', 'discoverPapers'],
    demoType: 'paper',
    demoData: {
      title: 'Attention Is All You Need',
      arxiv: '1706.03762',
      pages: 15,
      translatedRatio: 100,
      sampleEn: 'We propose a new simple network architecture based solely on attention mechanisms.',
      sampleZh: '我们提出一种完全基于注意力机制的新型简洁网络架构。',
    },
  },
  {
    id: 'audio-notes',
    packageName: 'dsh-app-audio-notes',
    version: '1.0.0',
    name: { zh: '听记', en: 'Audio Notes' },
    tagline: {
      zh: '麦克风、macOS 内录（支持锁定单应用）与双轨实时字幕听记工作台。',
      en: 'Dual-track mic & macOS system audio transcription with speaker labels, summaries, and FTS5 Q&A.',
    },
    displayMode: 'sidebar',
    hotkey: 'Alt+Shift+T',
    icon: 'mic',
    npmUrl: 'https://www.npmjs.com/package/dsh-app-audio-notes',
    highlights: {
      zh: [
        '麦克风 / macOS 单应用内录 / 双轨组合录制与音视频拖入',
        '边录边实时出字幕，区分「我」与「对方 / 系统声」',
        '5 大场景要点纪要与待办 + 保原文精修可读版 + 溯源提问',
        '录音悬浮胶囊（Alt+Shift+T）+ SQLite FTS5 + 一键存随记',
      ],
      en: [
        'Mic, per-app macOS system audio, dual-track capture & media drop',
        'Live streaming subtitles separating You vs. System / Speaker',
        '5 summary templates, action items, cleaned transcript & citations',
        'Recording capsule (Alt+Shift+T), SQLite FTS5 & send to Vault',
      ],
    },
    actions: ['searchTranscripts', 'importAudio', 'openRecord', 'startRecording'],
    demoType: 'audio',
    demoData: {
      duration: '14:28',
      source: 'Mic + Zoom',
      segments: [
        { speaker: 'me', time: '02:14', text: { zh: '我们把零 TCC Helper 作为默认基线。', en: 'Let us keep the zero-TCC Helper as baseline.' } },
        { speaker: 'other', time: '02:19', text: { zh: '好，顺便把导出的 SRT 时间轴对齐一下。', en: 'Agreed, and align the exported SRT timestamps.' } },
      ],
    },
  },
  {
    id: 'live-island',
    packageName: 'dsh-app-live-island',
    version: '1.3.0',
    name: { zh: '执行悬浮窗', en: 'Live Island' },
    tagline: {
      zh: '三态桌面灵动条，实时聚合 DSH 多并发任务进度与快捷指令栏。',
      en: 'Three-state ambient desktop bar tracking concurrent DSH runs with a quick command dock.',
    },
    displayMode: 'floating',
    hotkey: 'Alt+Shift+I',
    icon: 'layers',
    npmUrl: 'https://www.npmjs.com/package/dsh-app-live-island',
    highlights: {
      zh: [
        '空闲 compact 常驻、节点完成自动弹出 peek 提醒条',
        '380×420 expanded 平铺面板，展示多会话任务树与工作区',
        '悬停自动暂停计时，10 秒无操作优雅收起',
        '内置向上防裁切模型选择器、目录选择与零 TCC 语音输入',
      ],
      en: [
        'Compact idle pill that pops a peek alert on node transitions',
        '380×420 expanded flat panel listing live sessions & workspaces',
        'Pauses timer on hover and collapses smoothly after 10 seconds',
        'Viewport-safe model picker, workspace switcher & voice input',
      ],
    },
    actions: ['getProgressSummary', 'showIsland'],
    demoType: 'island',
    demoData: {
      tasks: [
        { label: 'npm run check', status: 'done', progress: 100 },
        { label: 'Translate paper 2412.01', status: 'running', progress: 64 },
        { label: 'Approval: CUA step 2', status: 'attention', progress: 40 },
      ],
    },
  },
  {
    id: 'snap-pilot',
    packageName: 'dsh-app-snap-pilot',
    version: '1.4.0',
    name: { zh: '智能截图', en: 'Snap Pilot' },
    tagline: {
      zh: '零闪屏区域/全屏截屏、高 DPI 标注贴图与开放跨插件动作栏。',
      en: 'Zero-flash capture, high-DPI annotation pins, two-stage OCR, and extensible action bar.',
    },
    displayMode: 'floating',
    hotkey: 'Alt+Shift+S',
    secondaryHotkey: 'Alt+Shift+A',
    icon: 'scan',
    npmUrl: 'https://www.npmjs.com/package/dsh-app-snap-pilot',
    highlights: {
      zh: [
        '⌥⇧S 区域 / ⌥⇧A 全屏秒呼，即用即弃无冗余历史负担',
        'Canvas 矩形/箭头/马赛克/文字标注与无边框置顶贴图',
        'Apple Vision 秒出 → DeepSeek OCR 自动精校两阶段识别',
        '开放跨插件动作栏，直达随记、论文书架、智流或主会话',
      ],
      en: [
        '⌥⇧S region & ⌥⇧A fullscreen capture with ephemeral cache',
        'Canvas markup (arrows, mosaic, text, crop) & borderless pins',
        'Apple Vision instant pass → DeepSeek OCR precision polish',
        'Open plugin action bar connecting Vault, Papers, Flow & DSH',
      ],
    },
    actions: ['listCaptures', 'captureAndAnalyze'],
    demoType: 'snap',
    demoData: {
      shortcuts: ['⌥⇧S', '⌥⇧A'],
      actions: ['OCR', 'CSV Table', 'Translate', 'Save to Vault', 'Add Paper'],
      size: '1440×900',
    },
  },
  {
    id: 'flow-pilot',
    packageName: 'dsh-app-flow-pilot',
    version: '1.3.0',
    name: { zh: '智流', en: 'Flow Pilot' },
    tagline: {
      zh: '去黑话并行 DAG 画布，串联定时巡检、CSV 批处理与跨软件 CUA。',
      en: 'Plain-language parallel DAG canvas combining schedules, CSV batches, and macOS CUA.',
    },
    displayMode: 'sidebar',
    hotkey: 'Alt+Shift+F',
    icon: 'git-branch',
    npmUrl: 'https://www.npmjs.com/package/dsh-app-flow-pilot',
    highlights: {
      zh: [
        '共享 WorkflowDagCanvas 可视化多分支并行编排',
        '一句话自然语言生成可编辑工作流步骤',
        'CUA 跨任意 Mac 软件操作 + 定时巡检与逐行 CSV 循环',
        '人工确认断点 + 悬浮接管条（Alt+Shift+F）随时暂停继续',
      ],
      en: [
        'Interactive WorkflowDagCanvas with parallel branch execution',
        'Generate editable multi-step workflows from one plain prompt',
        'Cross-app macOS CUA, scheduled runs & isolated CSV batch loops',
        'Human approval stops plus floating takeover bar (Alt+Shift+F)',
      ],
    },
    actions: ['listWorkflows', 'runWorkflow'],
    demoType: 'dag',
    demoData: {
      nodes: [
        { id: 'trigger', label: 'Schedule 09:00', state: 'done' },
        { id: 'fetch', label: 'Fetch CSV', state: 'done' },
        { id: 'summarize', label: 'Direct LLM', state: 'running' },
        { id: 'notify', label: 'Save to Vault', state: 'queued' },
      ],
    },
  },
  {
    id: 'rehearsal-coach',
    packageName: 'dsh-app-rehearsal-coach',
    version: '1.3.0',
    name: { zh: '实战演练', en: 'Rehearsal Coach' },
    tagline: {
      zh: '面试、演讲与汇报排练，免手动 Auto-VAD 连续语音与五维评分卡。',
      en: 'Interview & keynote rehearsal with hands-free Auto-VAD voice, TTS guard, and GenUI scorecard.',
    },
    displayMode: 'sidebar',
    hotkey: 'Alt+Shift+R',
    icon: 'message-square',
    npmUrl: 'https://www.npmjs.com/package/dsh-app-rehearsal-coach',
    highlights: {
      zh: [
        '覆盖模拟面试、PPT/Keynote 演讲与汇报谈判全场景',
        'DSHApp.stt.startAutoListen 免手动连续语音 + TTS 防回声',
        'CUA 实时跟随 Keynote/PPT 翻页同步演练节奏',
        '演后 GenUI 五维评分卡与悬浮提词条（Alt+Shift+R）',
      ],
      en: [
        'Mock interviews, Keynote/PPT talks & executive Q&A drills',
        'Hands-free DSHApp.stt.startAutoListen with TTS echo guard',
        'CUA follows Keynote / PowerPoint slide advances in real time',
        'GenUI 5-axis scorecard & floating cue strip (Alt+Shift+R)',
      ],
    },
    actions: ['listReports', 'startRehearsal'],
    demoType: 'rehearsal',
    demoData: {
      scores: [
        { label: { zh: '结构', en: 'Structure' }, value: 92 },
        { label: { zh: '清晰度', en: 'Clarity' }, value: 88 },
        { label: { zh: '节奏', en: 'Pacing' }, value: 84 },
        { label: { zh: '证据', en: 'Evidence' }, value: 90 },
        { label: { zh: '应变', en: 'Q&A' }, value: 86 },
      ],
    },
  },
];

export const CORE_PILLARS: CorePillar[] = [
  {
    id: 'zero-tcc',
    span: 'wide',
    icon: 'shield',
    eyebrow: { zh: '原生安全底座', en: 'Native security' },
    title: { zh: '单一常驻 Helper，用户 .app 零 TCC 弹窗', en: 'One resident Helper. Zero TCC prompts.' },
    desc: {
      zh: '麦克风、自适应 VAD、截屏、划词与全局热键全部收敛于常驻 DSH App Center Helper.app；打包出的独立 .app Info.plist 严禁包含麦克风权限声明，重签更新永不重复弹窗。',
      en: 'Microphone, adaptive VAD, screen capture, selection, and global hotkeys live inside one signed Helper.app. Packaged user .app bundles never declare NSMicrophoneUsageDescription.',
    },
    stat: { value: '0', label: { zh: '用户 .app 权限弹窗', en: 'User .app prompts' } },
  },
  {
    id: 'skill-exposure',
    span: 'narrow',
    icon: 'puzzle',
    eyebrow: { zh: '能力互通', en: 'Capability graph' },
    title: { zh: '动态 Skill + 单一通用工具', en: 'Dynamic skills + one universal tool' },
    desc: {
      zh: '每个应用按需暴露 dsh-app-<appId> 轻量 Skill，统一经 app_center_call 与 2 级白名单执行 headless / ui-rpc 动作，彻底避免工具膨胀。',
      en: 'Apps publish lightweight dsh-app-<appId> skills invoked through a single app_center_call tool and two-tier allowlist.',
    },
    stat: { value: '1', label: { zh: '通用调度工具', en: 'Universal tool' } },
  },
  {
    id: 'deepseek-tools',
    span: 'narrow',
    icon: 'sparkles',
    eyebrow: { zh: '官方 AI 工具链', en: 'Official toolchain' },
    title: { zh: '直连 OCR、联网搜索与 Auto-VAD', en: 'Direct OCR, search & Auto-VAD' },
    desc: {
      zh: '内置 DSHApp.ocr（直通 PDF/Office/图片）、DSHApp.search.web 以及带 400ms pre-roll 与 TTS 防回声的原生自适应 VAD 监听。',
      en: 'Built-in DSHApp.ocr for PDF/Office/images, DSHApp.search.web, and adaptive VAD with 400ms pre-roll and TTS echo protection.',
    },
    stat: { value: '400ms', label: { zh: 'VAD 预录缓冲', en: 'VAD pre-roll' } },
  },
  {
    id: 'sqlite-ingest',
    span: 'wide',
    icon: 'database',
    eyebrow: { zh: '本地优先存储', en: 'Local-first storage' },
    title: { zh: 'Node 22 node:sqlite + 保原文入库', en: 'Node 22 SQLite + preserve-original ingest' },
    desc: {
      zh: '数据、日志与全文索引落盘 <appDir>/data/*.db（WAL + FTS5）；知识与录音入库 100% 保留完整 Markdown 原文与附件原件，AI 摘要仅写入元数据。',
      en: 'Structured records and FTS5 indexes stay in <appDir>/data/*.db (WAL). Documents preserve 100% original Markdown and binaries in attachments/.',
    },
    stat: { value: '100%', label: { zh: '本地数据掌控', en: 'Local ownership' } },
  },
  {
    id: 'typert-cordis',
    span: 'narrow',
    icon: 'cpu',
    eyebrow: { zh: '插件架构', en: 'Plugin architecture' },
    title: { zh: 'Cordis 4.3 + Typert 5 域服务', en: 'Cordis 4.3 + 5 Typert domains' },
    desc: {
      zh: 'Apps、Builds、Helper、Settings 与 Capabilities 五大领域服务配合 watchEvents 实时流，写操作强制 owner 校验，卸载零自锁。',
      en: 'Five typed remote domains with live watchEvents streaming, owner-checked writes, and deadlock-free disposal.',
    },
    stat: { value: '5', label: { zh: 'Typert 远程域', en: 'Remote domains' } },
  },
  {
    id: 'single-loop',
    span: 'narrow',
    icon: 'gauge',
    eyebrow: { zh: '费用与可靠性', en: 'Cost guardrails' },
    title: { zh: '单 Loop 分流 + Token 护栏', en: 'Single-loop routing + token caps' },
    desc: {
      zh: '无状态任务严格走直连 LLM API（零会话创建），辅助打标截断至 ≤ 3,000 字并显式限制 maxTokens；重度研究委派可见主会话。',
      en: 'Stateless calls hit direct LLM APIs with zero session overhead. Tagging caps input at 3,000 chars and explicit maxTokens.',
    },
    stat: { value: '3,000', label: { zh: '辅助打标字数上限', en: 'Tagging char cap' } },
  },
];

export const INSTALL_METHODS: InstallMethod[] = [
  {
    id: 'dsh-desktop',
    label: { zh: 'DSH Desktop', en: 'DSH Desktop' },
    desc: {
      zh: '推荐方式：在插件管理中一键安装基座，再按需启用任意旗舰应用。',
      en: 'Recommended: install the base plugin from Plugin Manager, then add any flagship app.',
    },
    steps: [
      { zh: '打开 DSH Desktop → 插件管理', en: 'Open DSH Desktop → Plugin Manager' },
      { zh: '搜索并安装 dsh-app-center', en: 'Install dsh-app-center and enable app-center' },
      { zh: '按需安装 dsh-app-knowledge-studio、dsh-app-audio-notes 等', en: 'Add any flagship package such as dsh-app-audio-notes' },
    ],
    command: 'dsh-app-center@0.11.0',
    copyValue: 'dsh-app-center',
  },
  {
    id: 'source-dev',
    label: { zh: '源码构建', en: 'From source' },
    desc: {
      zh: '适合二次开发与贡献代码，克隆子模块后构建并在 DSH 中选择本地目录加载。',
      en: 'For development and customization. Clone with submodules, build, and load the folder in DSH.',
    },
    steps: [
      { zh: '克隆仓库及 dsh-better-* 子模块', en: 'Clone with submodules' },
      { zh: '使用 Node.js >= 22 与 pnpm 安装并构建', en: 'Install and build with Node.js >= 22 and pnpm' },
      { zh: '在 DSH 插件管理加载仓库根目录', en: 'Load the repository root in DSH Plugin Manager' },
    ],
    command: `git clone --recurse-submodules https://github.com/omdsh-dev/dsh-app-center.git
cd dsh-app-center
pnpm install
npm run build`,
    copyValue:
      'git clone --recurse-submodules https://github.com/omdsh-dev/dsh-app-center.git && cd dsh-app-center && pnpm install && npm run build',
  },
  {
    id: 'npm-apps',
    label: { zh: '独立旗舰包', en: 'Flagship npm apps' },
    desc: {
      zh: '全部 7 款旗舰应用与 UI 积木库均以独立 npm 包发布，可单独安装、升级或卸载。',
      en: 'All 7 flagship apps and the shared UI kit publish independently to npm.',
    },
    steps: [
      { zh: '每个应用插件 cordis.patch.yml 仅声明自身单行', en: 'Each app patch declares only its own row' },
      { zh: '卸载任一应用均不会触发 bundle-in-use 互锁', en: 'Uninstall any app cleanly with zero lock-in' },
      { zh: '共享 dsh-app-center-ui 原语供自建应用直接复用', en: 'Reuse dsh-app-center-ui primitives in custom apps' },
    ],
    command: `dsh-app-knowledge-studio@2.6.0
dsh-app-paper-reader@2.7.0
dsh-app-audio-notes@1.0.0
dsh-app-live-island@1.3.0
dsh-app-snap-pilot@1.4.0
dsh-app-flow-pilot@1.3.0
dsh-app-rehearsal-coach@1.3.0`,
    copyValue:
      'dsh-app-knowledge-studio dsh-app-paper-reader dsh-app-audio-notes dsh-app-live-island dsh-app-snap-pilot dsh-app-flow-pilot dsh-app-rehearsal-coach',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'macos-only',
    q: { zh: '为什么目前仅支持 macOS？', en: 'Why is APP Center macOS-only?' },
    a: {
      zh: '原生常驻 Helper、CoreAudio 单应用内录、全局快捷键、非抢焦悬浮窗与零 TCC .app 打包都基于 Swift 与 AppKit/ScreenCaptureKit。包清单明确声明 platforms: ["darwin"]，确保体验干净一致。',
      en: 'The resident Helper, per-app CoreAudio capture, global hotkeys, non-activating floating windows, and signed .app packaging are built on Swift and macOS frameworks. The bundle declares platforms: ["darwin"].',
    },
  },
  {
    id: 'zero-tcc',
    q: { zh: '重新打包或修改我的 APP 会反复弹出麦克风权限吗？', en: 'Will rebuilding my app trigger repeated permission dialogs?' },
    a: {
      zh: '不会。所有麦克风、VAD 监听、截屏与全局快捷键统一托管在单一常驻的 DSH App Center Helper.app。用户打包的独立 .app 严禁写入 NSMicrophoneUsageDescription，通过 npm run check 静态校验守护。',
      en: 'No. Microphone, VAD, screen capture, and global hotkeys are centralized in one signed DSH App Center Helper.app. User bundles omit NSMicrophoneUsageDescription, enforced statically by npm run check.',
    },
  },
  {
    id: 'local-data',
    q: { zh: '我的笔记、录音和截图数据存在哪里？', en: 'Where do my notes, audio, and captures live?' },
    a: {
      zh: '全部保存在本地 ~/.dsh/app-center/apps/<appId>/data/（可用 DSH_APP_CENTER_DIR 自定义）。小配置用版本化 JSON，大规模索引与历史使用 Node 22 内置 node:sqlite（WAL + FTS5）。卸载或升级插件不会抹掉用户数据。',
      en: 'Everything stays locally in ~/.dsh/app-center/apps/<appId>/data/ (overridable via DSH_APP_CENTER_DIR). Configs use versioned JSON; larger indexes use Node 22 node:sqlite with WAL and FTS5.',
    },
  },
  {
    id: 'safe-modify',
    q: { zh: '我随意魔改官方应用后，还能升级上游新版本吗？', en: 'If I customize a flagship app, can I still update?' },
    a: {
      zh: '可以。每个应用使用 Git 双层 upstream 分支跟踪官方源码与你的本地修改，升级时执行 3-Way AI 平滑合并，并自动忽略 data/ 目录下的用户业务数据。',
      en: 'Yes. Each app tracks official updates and your local edits via a two-layer Git upstream model with 3-way AI merge, while keeping data/ untouched.',
    },
  },
  {
    id: 'standalone-plugins',
    q: { zh: '本地自建 APP 和 7 款旗舰 npm 插件有什么区别？', en: 'How do local custom apps differ from the 7 npm plugins?' },
    a: {
      zh: 'dsh-app-center 是纯基建。7 款旗舰应用是独立发布的 npm DSH 插件，各自 cordis.patch.yml 只声明自身一行，可一键启停卸载；本地新建或导入的 APP 仅由 APP 中心内部管理，不会污染系统插件列表。',
      en: 'dsh-app-center is the runtime base. The 7 flagship apps publish as independent npm DSH plugins declaring only their own patch row. Local or imported apps stay neatly inside APP Center’s registry.',
    },
  },
];
