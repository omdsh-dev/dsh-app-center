import type { DisplayMode, LocalizedText } from './types';

export type StudioTone = 'ice' | 'lavender' | 'mint' | 'sand' | 'neutral';
export type ChapterDiagramKind = 'agent-mesh' | 'creation-blueprint';

export interface HeroStageTab {
  id: 'quick-edit' | 'interconnect' | 'create' | 'apps';
  label: LocalizedText;
  caption: LocalizedText;
  tone: StudioTone;
  video?: string;
  diagram?: ChapterDiagramKind;
  image: string;
  alt: LocalizedText;
}

export interface ChapterStep {
  id: string;
  label: LocalizedText;
  caption: LocalizedText;
  image: string;
  alt: LocalizedText;
}

export interface StoryChapter {
  id: 'modify' | 'connect' | 'create';
  anchor: string;
  indexLabel: string;
  eyebrow: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  tone: StudioTone;
  video?: string;
  poster?: string;
  videoLabel?: LocalizedText;
  videoAlt?: LocalizedText;
  duration?: string;
  diagram?: ChapterDiagramKind;
  diagramLabel?: LocalizedText;
  points: { zh: string[]; en: string[] };
  steps: ChapterStep[];
}

export interface AgentMeshScenarioMeta {
  id: 'paper-to-vault' | 'hub-multi-call' | 'dsh-skill-call';
  label: LocalizedText;
  caller: LocalizedText;
  target: LocalizedText;
  action: string;
  skillName: string;
  summary: LocalizedText;
  requiredPermission: 'allowOtherApps' | 'allowDsh' | 'allowDshDelegation';
}

export interface CreationBlueprintPrompt {
  id: string;
  label: LocalizedText;
  prompt: LocalizedText;
  defaultMode: DisplayMode;
}

export interface AppView {
  id: string;
  label: LocalizedText;
  image: string;
  alt: LocalizedText;
}

export interface GalleryApp {
  id: string;
  packageName: string;
  version: string;
  name: LocalizedText;
  purpose: LocalizedText;
  kind: 'sidebar' | 'floating';
  hotkey: string | null;
  secondaryHotkey?: string | null;
  icon: string;
  npmUrl: string;
  installCmd: string;
  tone: StudioTone;
  actions: string[];
  views?: AppView[];
  floatingNote?: LocalizedText;
}

export interface DisplayModeBrief {
  id: DisplayMode;
  label: LocalizedText;
  desc: LocalizedText;
}

export interface TrustPoint {
  id: string;
  title: LocalizedText;
  body: LocalizedText;
  techTag: string;
}

export interface QuickInstallTab {
  id: 'dsh' | 'apps' | 'source';
  label: LocalizedText;
  desc: LocalizedText;
  command: string;
  copyValue: string;
  hint: LocalizedText;
}

export const INTRO_NAV = {
  brand: { zh: 'APP 中心', en: 'APP Center' },
  links: [
    { href: '#modify', label: { zh: '原位修改', en: 'Quick Edit' } },
    { href: '#connect', label: { zh: 'Agent 联动', en: 'Agent Mesh' } },
    { href: '#create', label: { zh: '创建应用', en: 'Create' } },
    { href: '#apps', label: { zh: '内置应用', en: 'Apps' } },
    { href: '#install', label: { zh: '安装', en: 'Install' } },
  ],
};

export const SCULPTURAL_SLOGANS = {
  heroEyebrow: {
    zh: 'DEEPSEEK HARNESS · MACOS NATIVE',
    en: 'DEEPSEEK HARNESS · MACOS NATIVE',
  },
  heroLine1: {
    zh: '直接造原生应用。',
    en: 'Build native macOS apps.',
  },
  heroLine2: {
    zh: '天生拥有 DSH 全套能力。',
    en: 'Powered by full DSH intelligence.',
  },
  heroDesc: {
    zh: '用自然语言直接造出原生 macOS 应用，并即刻接入 AI 对话、本地文件、OCR、免手动语音、联网搜索、桌面操控与跨应用 Skill。',
    en: 'Create native macOS apps in plain language—wired out of the box to AI chat, local files, OCR, hands-free voice, web search, desktop automation, and cross-app skills.',
  },
  heroCapabilityPills: {
    zh: ['AI 对话与直连模型', '本地文件与 SQLite', '文档 OCR 与搜索', '免手动语音 VAD', '桌面操控 CUA', '跨应用 Skill 互通'],
    en: ['AI & Direct LLM', 'Local Files & SQLite', 'OCR & Web Search', 'Hands-free VAD', 'macOS CUA', 'Cross-App Skills'],
  },
  ribbonLine1: {
    zh: '造得出、改得动，',
    en: 'Build, edit, and connect',
  },
  ribbonLine2: {
    zh: '每款都自带 DSH 底座。',
    en: 'with full DSH power built in.',
  },
  centerpieceLine1: {
    zh: '应用与 Agent，',
    en: 'Apps and Agents,',
  },
  centerpieceLine2: {
    zh: '共享一套能力网。',
    en: 'sharing one capability mesh.',
  },
  centerpieceMono: {
    zh: '直接造应用 · Quick Edit · Agent 权限网 · 7 款旗舰',
    en: 'Direct Creation · Quick Edit · Agent Mesh · 7 Flagship Apps',
  },
  directoryEyebrow: {
    zh: '7 款独立 NPM 旗舰应用',
    en: '7 INDEPENDENT NPM FLAGSHIP APPS',
  },
  directoryTitle: {
    zh: '既是开箱即用的工具，也是造新应用的活样本。',
    en: 'Ready from day one, and live blueprints for your next app.',
  },
  directoryAction: {
    zh: '查看详情',
    en: 'Explore app',
  },
};

export const INTRO_HERO = {
  eyebrow: {
    zh: 'macOS · DeepSeek Harness 桌面插件 · v0.11.0',
    en: 'macOS · DeepSeek Harness plugin · v0.11.0',
  },
  title: {
    zh: '直接造原生应用。\n天生拥有 DSH 全套能力。',
    en: 'Build native macOS apps.\nPowered by full DSH intelligence.',
  },
  subtitle: {
    zh: '用自然语言直接创建、原位修改并串联原生 macOS 应用，即刻赋予 AI 对话、本地文件、OCR、免手动语音、桌面操控与跨应用 Skill 能力。',
    en: 'Create, edit in place, and connect native macOS apps in plain language—immediately powered by AI chat, local files, OCR, hands-free voice, desktop automation, and cross-app skills.',
  },
  primaryCta: { zh: '快速安装', en: 'Quick start' },
  secondaryCta: { zh: '查看源码', en: 'View source' },
  replayIntro: { zh: '重播开场', en: 'Replay' },
  stats: [
    { value: '7', label: { zh: '款内置旗舰应用', en: 'Built-in flagship apps' } },
    { value: '0', label: { zh: '独立应用权限弹窗', en: 'Permission popups' } },
    { value: '100%', label: { zh: '数据保存在本地', en: 'Local data ownership' } },
  ],
};

export const HERO_STAGE_TABS: HeroStageTab[] = [
  {
    id: 'quick-edit',
    label: { zh: 'Quick Edit 原位改', en: 'Quick Edit' },
    caption: {
      zh: '在应用里直接拉框圈选要改的位置，写下想法，立刻生效。',
      en: 'Drag a selection box over any part of an app, describe the change, and apply it live.',
    },
    tone: 'ice',
    video: './media/videos/quick-edit-live.mp4',
    image: './media/crops/03d-quick-edit-live.webp',
    alt: {
      zh: '随记内启用 Quick Edit 拉框圈选标题区并输入修改指令',
      en: 'Quick Edit dragging a selection box inside Knowledge Studio with an inline edit prompt',
    },
  },
  {
    id: 'interconnect',
    label: { zh: 'Agent 跨应用联动', en: 'Agent mesh' },
    caption: {
      zh: '应用内 Agent、中枢与 DSH 主会话通过动态 Skill 互通，权限开关即时生效。',
      en: 'In-app agents, the Hub, and DSH main sessions call exposed skills under live permission switches.',
    },
    tone: 'mint',
    diagram: 'agent-mesh',
    image: './media/crops/03-app-detail-capabilities.webp',
    alt: {
      zh: '跨应用 Agent 联动与 DSH 权限治理交互拓扑',
      en: 'Interactive cross-app Agent mesh and DSH permission governance topology',
    },
  },
  {
    id: 'create',
    label: { zh: '一句话新建', en: 'Create with a prompt' },
    caption: {
      zh: '说清想法即可自动装配脚手架，自由切换侧栏、悬浮窗、独立 .app 或双形态。',
      en: 'Describe your goal to assemble a native app and switch smoothly across all four macOS form factors.',
    },
    tone: 'lavender',
    diagram: 'creation-blueprint',
    image: './media/crops/10-creation-studio.webp',
    alt: {
      zh: '从自然语言提示词到四种 macOS 桌面形态的创建蓝图',
      en: 'Interactive creation blueprint morphing across four macOS form factors',
    },
  },
  {
    id: 'apps',
    label: { zh: '7 款内置应用', en: '7 Built-in apps' },
    caption: {
      zh: '论文双栏翻页、知识关系图谱、双轨听记与并行流程，每款均可独立装卸。',
      en: 'Bilingual paper reading, vault graph, dual-track audio notes, and workflows—independently installable.',
    },
    tone: 'sand',
    video: './media/videos/apps-live-tour.mp4',
    image: './media/crops/05b-paper-reader-open.webp',
    alt: {
      zh: '论文阅读双栏翻页与随记关系图谱流畅操作演示',
      en: 'Smooth live interaction across Paper Reader bilingual pages and Knowledge Studio graph view',
    },
  },
];

export const AGENT_MESH_SCENARIOS: AgentMeshScenarioMeta[] = [
  {
    id: 'paper-to-vault',
    label: { zh: '论文阅读 Agent → 随记', en: 'Paper Reader → Vault' },
    caller: { zh: '论文阅读内 Agent', en: 'Paper Reader Agent' },
    target: { zh: '随记 · saveNote', en: 'Knowledge Studio · saveNote' },
    action: 'saveNote',
    skillName: 'dsh-app-knowledge-studio',
    summary: {
      zh: '读完 DeepSeek-R1 关键章节后，论文阅读内的 Agent 经 app_center_call 静默归档到随记 Vault。',
      en: 'After summarizing a paper section, Paper Reader’s agent calls saveNote silently into your Vault.',
    },
    requiredPermission: 'allowOtherApps',
  },
  {
    id: 'hub-multi-call',
    label: { zh: '中枢 Agent 跨 3 应用汇总', en: 'Hub Agent × 3 Apps' },
    caller: { zh: 'APP 中心中枢 Agent', en: 'APP Center Hub Agent' },
    target: { zh: '听记 + 论文阅读 → 随记 + DSH', en: 'Audio + Papers → Vault + DSH' },
    action: 'searchTranscripts · discoverPapers · delegate_to_dsh',
    skillName: 'dsh-app-*',
    summary: {
      zh: '在首页中枢一句话串联听记检索、论文发现与随记写盘，重度分析再委派给可见 DSH 主会话。',
      en: 'One hub prompt chains transcript search, paper discovery, and note saving—delegating deep work to DSH.',
    },
    requiredPermission: 'allowDshDelegation',
  },
  {
    id: 'dsh-skill-call',
    label: { zh: 'DSH 主会话调用随记', en: 'DSH Session → Vault' },
    caller: { zh: 'DSH 主会话', en: 'DSH Main Session' },
    target: { zh: '随记 · searchNotes', en: 'Knowledge Studio · searchNotes' },
    action: 'searchNotes',
    skillName: 'dsh-app-knowledge-studio',
    summary: {
      zh: '开启「允许 DSH 主会话调用」后，任意 DSH 主对话都能通过轻量 Skill 检索你的本地笔记库。',
      en: 'With DSH access enabled, any main DSH conversation can query your local Vault via its lightweight skill.',
    },
    requiredPermission: 'allowDsh',
  },
];

export const CREATION_BLUEPRINT_PROMPTS: CreationBlueprintPrompt[] = [
  {
    id: 'daily-brief',
    label: { zh: '每日研发简报', en: 'Daily eng brief' },
    prompt: {
      zh: '汇总剪贴板链接与今日待办，用直连 LLM 生成晨报并按日期存进本地 SQLite。',
      en: 'Collect links and tasks into a direct-LLM morning brief archived daily in local SQLite.',
    },
    defaultMode: 'sidebar',
  },
  {
    id: 'quick-translate',
    label: { zh: '划词快译胶囊', en: 'Selection translator' },
    prompt: {
      zh: '按 Option+Shift+D 在任意窗口上方弹出快译浮窗，保留专业术语对照。',
      en: 'Pop a frameless translator over any window with Option+Shift+D while preserving glossary terms.',
    },
    defaultMode: 'floating',
  },
  {
    id: 'release-watch',
    label: { zh: '发版巡检独立版', en: 'Release watcher .app' },
    prompt: {
      zh: '定时巡检依赖与 CI 状态，打包成零弹窗独立 .app 常驻 Dock。',
      en: 'Poll dependency and CI status on a schedule inside a signed zero-TCC .app in your Dock.',
    },
    defaultMode: 'app',
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'modify',
    anchor: 'modify',
    indexLabel: '01',
    eyebrow: { zh: '原位修改 · Quick Edit', en: 'In-place editing · Quick Edit' },
    title: {
      zh: '点一下，直接在界面上改',
      en: 'Point, drag, and reshape any app',
    },
    summary: {
      zh: '觉得某个角落缺个按钮、排版太松，或者想多加一个导出功能？打开 Quick Edit 直接在界面上拉框选中，写下需求，立刻生效。',
      en: 'Missing a button, want tighter spacing, or need Markdown export? Toggle Quick Edit, drag right over the area, and describe the tweak.',
    },
    tone: 'ice',
    video: './media/videos/quick-edit-live.mp4',
    poster: './media/crops/03d-quick-edit-live.webp',
    videoLabel: { zh: '流畅录屏', en: 'Live video' },
    videoAlt: {
      zh: '随记内启用 Quick Edit 拉框圈选并输入修改指令的完整交互过程',
      en: 'Live interaction opening Quick Edit inside Knowledge Studio, dragging a box, and typing a prompt',
    },
    duration: '10.6s',
    points: {
      zh: [
        '框选、箭头、画笔直接在界面标注位置，不用费力描述在哪儿',
        '大改动可切到专属修改对话，保留完整的历史迭代记录',
        '常用偏好自动汇总成设置页，后续升级完整保留本地数据',
      ],
      en: [
        'Mark the exact area with box, arrow, or brush—no guessing required',
        'Switch to a dedicated edit chat for deeper changes with full history',
        'Preferences live in a clean settings page; updates preserve local data',
      ],
    },
    steps: [
      {
        id: 'mod-quick-edit',
        label: { zh: 'Quick Edit 圈选', en: 'Quick Edit box' },
        caption: {
          zh: '在随记顶栏点开 Quick Edit，拉框选中标题区并写下「加上一键生成目录大纲和导出 Markdown 按钮」。',
          en: 'Open Quick Edit from the topbar, box the header, and ask for an outline and Markdown export button.',
        },
        image: './media/crops/03d-quick-edit-live.webp',
        alt: { zh: 'Quick Edit 在随记界面上框选并输入修改需求', en: 'Quick Edit selecting an element inside Knowledge Studio' },
      },
      {
        id: 'mod-chat',
        label: { zh: '继续对话深改', en: 'Chat-to-edit' },
        caption: {
          zh: '需要新增页面或重构交互时，进入应用专属对话区，上下文自动锁定当前应用。',
          en: 'For larger iterations, open the app-scoped chat with full edit history attached.',
        },
        image: './media/crops/03c-app-continue-edit.webp',
        alt: { zh: '随记专属继续对话修改工作区', en: 'Knowledge Studio chat-to-edit workspace' },
      },
      {
        id: 'mod-settings',
        label: { zh: '声明式设置', en: 'Settings panel' },
        caption: {
          zh: '笔记目录、默认模板、自动整理开关与展示形态统一收纳在设置页，即改即用。',
          en: 'Vault folder, templates, auto-tagging, and display mode all stay cleanly organized in Settings.',
        },
        image: './media/crops/03b-app-detail-settings.webp',
        alt: { zh: '随记应用设置页面', en: 'Knowledge Studio settings panel' },
      },
    ],
  },
  {
    id: 'connect',
    anchor: 'connect',
    indexLabel: '02',
    eyebrow: { zh: '跨应用 Agent 联动与 DSH 权限', en: 'Cross-app Agent mesh & permissions' },
    title: {
      zh: '每个应用的 Agent，都能安全协作',
      en: 'Every app’s agent works together, under your rules',
    },
    summary: {
      zh: '应用内 Agent、APP 中心中枢与 DSH 主会话之间通过轻量 Skill（dsh-app-*）与单一通用工具互通。谁能调谁、能否委派主会话，三向开关即时生效。',
      en: 'In-app agents, the Hub, and DSH main sessions exchange actions through lightweight skills and one universal tool—governed by live three-way permission switches.',
    },
    tone: 'mint',
    diagram: 'agent-mesh',
    diagramLabel: { zh: '交互架构示意', en: 'Interactive mesh' },
    points: {
      zh: [
        '每个应用按需暴露轻量 Skill，经 app_center_call 调度，零全局工具膨胀',
        '三向开关独立治理：允许其他应用调用、允许 DSH 主会话调用、允许委派 DSH',
        '后台写盘在隔离进程静默执行，重度任务可一键委派给可见的 DSH 主会话',
      ],
      en: [
        'Apps publish lightweight skills invoked through one app_center_call tool—no tool bloat',
        'Three independent switches control cross-app calls, DSH access, and main-session delegation',
        'Background writes run in isolated subprocesses; heavy tasks delegate to visible DSH sessions',
      ],
    },
    steps: [
      {
        id: 'conn-permissions',
        label: { zh: '能力与互通页', en: 'Capabilities UI' },
        caption: {
          zh: '在应用详情页透明查看全部对外动作，独立开关其他应用、DSH 主会话与插件的调用授权。',
          en: 'Inspect every exposed action in one place with independent switches for apps, DSH, and plugins.',
        },
        image: './media/crops/03-app-detail-capabilities.webp',
        alt: { zh: '随记详情页能力与互通权限开关', en: 'Knowledge Studio capability and permission toggles' },
      },
      {
        id: 'conn-dag',
        label: { zh: '跨应用 DAG 实例', en: 'Cross-app DAG' },
        caption: {
          zh: '在智流画布中并行调用论文阅读与工作区巡检，提炼每日简报后自动归档至随记。',
          en: 'Chain Paper Reader and workspace checks in parallel inside Flow Pilot, archiving straight to Vault.',
        },
        image: './media/crops/07b-flow-pilot-dag.webp',
        alt: { zh: '智流 6 步跨源信息并行巡检流程图', en: 'Flow Pilot 6-step parallel workflow diagram' },
      },
      {
        id: 'conn-inspector',
        label: { zh: '节点能力配置', en: 'Node inspector' },
        caption: {
          zh: '点开任意流程节点即可指定目标应用动作（论文阅读 / 发现新论文）与结构化参数。',
          en: 'Click any node to configure the target app action and structured JSON inputs.',
        },
        image: './media/crops/07c-flow-pilot-inspector.webp',
        alt: { zh: '智流节点检查器配置调用论文阅读发现新论文', en: 'Flow Pilot node inspector configured for Paper Reader' },
      },
    ],
  },
  {
    id: 'create',
    anchor: 'create',
    indexLabel: '03',
    eyebrow: { zh: '一句话创建新 APP', en: 'Create from scratch' },
    title: {
      zh: '说清想法，直接长出桌面应用',
      en: 'Describe an idea. Ship a desktop app.',
    },
    summary: {
      zh: '写下需求即可自动装配界面、快捷键与本地存储，还能按场景在侧栏融合、桌面悬浮窗、独立 .app 与双形态之间自由切换。',
      en: 'Describe what you want to assemble UI, shortcuts, and local storage automatically—then run it in the sidebar, as a floating panel, as a standalone .app, or both.',
    },
    tone: 'lavender',
    diagram: 'creation-blueprint',
    diagramLabel: { zh: '创建流程与四形态', en: 'Blueprint & 4 modes' },
    points: {
      zh: [
        '敲一个 @ 即可调出所有已装应用及其能力，让新工具天生会协作',
        '普通模式静默选型直接交付；专业模式先确认形态与能力契约再开工',
        '所有独立打包 .app 严守零权限弹窗，本地数据与官方插件互不干扰',
      ],
      en: [
        'Type @ to pull existing app capabilities directly into your new tool',
        'Ordinary mode ships sensible defaults; Professional mode aligns specs before coding',
        'Packaged standalone .app bundles trigger zero permission prompts and keep data local',
      ],
    },
    steps: [
      {
        id: 'create-mention',
        label: { zh: '中枢 @ 调度', en: '@ Capability picker' },
        caption: {
          zh: '在首页输入 @ 即可浏览所有已装应用的能力清单，一句话组合新流程或新应用。',
          en: 'Type @ in the hub to inspect installed app capabilities and compose new tools.',
        },
        image: './media/crops/10-creation-studio.webp',
        alt: { zh: '首页中枢输入框展开 @ 已安装应用与能力数列表', en: 'Hub input dropdown showing installed apps and capability counts' },
      },
      {
        id: 'create-discover',
        label: { zh: '官方精选二创', en: 'Discover & remix' },
        caption: {
          zh: '官方精选 7 款应用按需一键安装，点「二创」即可在它的基础上改成更趁手的版本。',
          en: 'Install any of the 7 curated apps in one click, or hit Remix to tailor one to your workflow.',
        },
        image: './media/crops/02-app-center-discover.webp',
        alt: { zh: '发现页展示 7 款官方精选应用与二创入口', en: 'Discover tab listing 7 curated flagship apps and remix buttons' },
      },
      {
        id: 'create-home',
        label: { zh: '统一工作台', en: 'Unified hub' },
        caption: {
          zh: '自建小工具（如静默番茄）与官方旗舰应用和平共处，互不干扰。',
          en: 'Your custom tools and official flagship apps live cleanly side by side.',
        },
        image: './media/crops/01-app-center-home.webp',
        alt: { zh: 'APP 中心主页展示已安装应用与自建工具', en: 'APP Center home showing installed and custom tools' },
      },
    ],
  },
];

export const DISPLAY_MODES_BRIEF: DisplayModeBrief[] = [
  {
    id: 'sidebar',
    label: { zh: '侧栏融合', en: 'Sidebar' },
    desc: { zh: '嵌入 DSH 左侧栏，统一单行顶栏，打开即用。', en: 'Lives in the DSH sidebar with a single merged topbar.' },
  },
  {
    id: 'floating',
    label: { zh: '桌面悬浮窗', en: 'Floating' },
    desc: { zh: '任意全屏空间热键秒呼，用完自动收起。', en: 'Summon over any Space by hotkey; tucks away when idle.' },
  },
  {
    id: 'app',
    label: { zh: '独立 .app', en: 'Standalone .app' },
    desc: { zh: '打包签名到 ~/Applications，零权限弹窗。', en: 'Signed bundle in ~/Applications with zero permission prompts.' },
  },
  {
    id: 'both',
    label: { zh: '双形态同步', en: 'Both modes' },
    desc: { zh: '侧栏随手用与独立窗沉浸兼得，共享本地数据。', en: 'Open inside DSH or standalone while sharing one local data store.' },
  },
];

export const APPS_TOUR_VIDEO = {
  video: './media/videos/apps-live-tour.mp4',
  poster: './media/crops/05b-paper-reader-open.webp',
  label: { zh: '应用操作视频（11s）', en: 'Live app tour (11s)' },
  alt: {
    zh: '论文阅读双栏翻页与随记交互式关系图谱操作演示',
    en: 'Paper Reader bilingual page navigation and Knowledge Studio interactive graph tour',
  },
};

export const GALLERY_APPS: GalleryApp[] = [
  {
    id: 'knowledge-studio',
    packageName: 'dsh-app-knowledge-studio',
    version: '2.6.0',
    name: { zh: '随记', en: 'Knowledge Studio' },
    purpose: {
      zh: '直接读写你的 Obsidian 文件夹，支持关系图谱与 Alt+Space 随手记。',
      en: 'Read and write your native Obsidian folder with graph view and Alt+Space quick capture.',
    },
    kind: 'sidebar',
    hotkey: 'Alt+Space',
    icon: './icons/knowledge-studio.svg',
    npmUrl: 'https://www.npmjs.com/package/dsh-app-knowledge-studio',
    installCmd: 'dsh-app-knowledge-studio',
    tone: 'sand',
    actions: ['searchNotes', 'openNote', 'saveNote', 'exitAndIngestNote', 'extractSource'],
    views: [
      {
        id: 'ks-editor',
        label: { zh: '笔记编辑', en: 'Editor' },
        image: './media/crops/04-knowledge-studio.webp',
        alt: { zh: '随记 Obsidian Vault 文件树与 Markdown 笔记编辑界面', en: 'Knowledge Studio Obsidian Vault tree and Markdown editor' },
      },
      {
        id: 'ks-graph',
        label: { zh: '关系图谱', en: 'Graph view' },
        image: './media/crops/04b-knowledge-graph.webp',
        alt: { zh: '随记交互式知识关系图谱视图', en: 'Knowledge Studio interactive graph view' },
      },
    ],
  },
  {
    id: 'paper-reader',
    packageName: 'dsh-app-paper-reader',
    version: '2.7.0',
    name: { zh: '论文阅读', en: 'Paper Reader' },
    purpose: {
      zh: '英文论文与中文译文并排对照，公式表格整齐保留，看不懂处直接问。',
      en: 'Read English papers beside aligned Chinese translation with preserved math and inline Q&A.',
    },
    kind: 'sidebar',
    hotkey: null,
    icon: './icons/paper-reader.svg',
    npmUrl: 'https://www.npmjs.com/package/dsh-app-paper-reader',
    installCmd: 'dsh-app-paper-reader',
    tone: 'ice',
    actions: ['searchPapers', 'getPaperDetails', 'addPaper', 'openPaper', 'discoverPapers'],
    views: [
      {
        id: 'pr-bilingual',
        label: { zh: '双栏精读', en: 'Bilingual reader' },
        image: './media/crops/05b-paper-reader-open.webp',
        alt: { zh: 'DeepSeek-R1 双栏中英对照精读与右侧复现助手', en: 'DeepSeek-R1 bilingual split reader and assistant' },
      },
      {
        id: 'pr-shelf',
        label: { zh: '书架与发现', en: 'Bookshelf' },
        image: './media/crops/05-paper-reader.webp',
        alt: { zh: '论文书架与智能论文推荐卡片', en: 'Paper bookshelf and curated paper recommendations' },
      },
    ],
  },
  {
    id: 'audio-notes',
    packageName: 'dsh-app-audio-notes',
    version: '1.0.0',
    name: { zh: '听记', en: 'Audio Notes' },
    purpose: {
      zh: '把会议、播客和零散录音变成带时间轴的文字与要点，区分「我」和「对方」。',
      en: 'Turn meetings, podcasts, and voice memos into speaker-labeled transcripts and clear takeaways.',
    },
    kind: 'sidebar',
    hotkey: 'Alt+Shift+T',
    icon: './icons/audio-notes.svg',
    npmUrl: 'https://www.npmjs.com/package/dsh-app-audio-notes',
    installCmd: 'dsh-app-audio-notes',
    tone: 'mint',
    actions: ['searchTranscripts', 'importAudio', 'openRecord', 'startRecording'],
    views: [
      {
        id: 'an-main',
        label: { zh: '转写与要点', en: 'Transcript & summary' },
        image: './media/crops/06-audio-notes.webp',
        alt: { zh: '听记音频波形、说话人转写与右侧 AI 要点总结', en: 'Audio Notes waveform, speaker transcript, and AI summary' },
      },
    ],
  },
  {
    id: 'flow-pilot',
    packageName: 'dsh-app-flow-pilot',
    version: '1.3.0',
    name: { zh: '智流', en: 'Flow Pilot' },
    purpose: {
      zh: '把重复任务画成并行流程图，支持定时巡检、批量处理和跨应用串联。',
      en: 'Turn recurring routines into parallel visual workflows with schedules, batches, and app steps.',
    },
    kind: 'sidebar',
    hotkey: 'Alt+Shift+F',
    icon: './icons/flow-pilot.svg',
    npmUrl: 'https://www.npmjs.com/package/dsh-app-flow-pilot',
    installCmd: 'dsh-app-flow-pilot',
    tone: 'lavender',
    actions: ['listWorkflows', 'runWorkflow'],
    views: [
      {
        id: 'fp-dag',
        label: { zh: '并行流程画布', en: 'DAG canvas' },
        image: './media/crops/07b-flow-pilot-dag.webp',
        alt: { zh: '智流多步骤并行自动化流程画布', en: 'Flow Pilot parallel automation canvas' },
      },
      {
        id: 'fp-inspector',
        label: { zh: '跨应用节点', en: 'Node inspector' },
        image: './media/crops/07c-flow-pilot-inspector.webp',
        alt: { zh: '智流节点检查器配置跨应用调用', en: 'Flow Pilot node inspector for cross-app actions' },
      },
      {
        id: 'fp-home',
        label: { zh: '工作流首页', en: 'Starter home' },
        image: './media/crops/07-flow-pilot.webp',
        alt: { zh: '智流工作流列表与一句话创建入口', en: 'Flow Pilot workflow list and prompt starter' },
      },
    ],
  },
  {
    id: 'rehearsal-coach',
    packageName: 'dsh-app-rehearsal-coach',
    version: '1.3.0',
    name: { zh: '实战演练', en: 'Rehearsal Coach' },
    purpose: {
      zh: '像真人一样的面试和演讲陪练，免手动开口对话，演完给出评分与改进建议。',
      en: 'Practice interviews and presentations hands-free by voice, then review scores and tips.',
    },
    kind: 'sidebar',
    hotkey: 'Alt+Shift+R',
    icon: './icons/rehearsal-coach.svg',
    npmUrl: 'https://www.npmjs.com/package/dsh-app-rehearsal-coach',
    installCmd: 'dsh-app-rehearsal-coach',
    tone: 'sand',
    actions: ['listReports', 'startRehearsal'],
    views: [
      {
        id: 'rc-hub',
        label: { zh: '演练中心', en: 'Project hub' },
        image: './media/crops/08-rehearsal-coach.webp',
        alt: { zh: '实战演练 PPT 演讲、模拟面试与汇报项目卡片', en: 'Rehearsal Coach presentation, interview, and briefing cards' },
      },
    ],
  },
  {
    id: 'snap-pilot',
    packageName: 'dsh-app-snap-pilot',
    version: '1.4.0',
    name: { zh: '智能截图', en: 'Snap Pilot' },
    purpose: {
      zh: '随手框选截屏、标注、桌面贴图，秒级识字并一键发到随记或论文书架。',
      en: 'Capture, annotate, pin to desktop, OCR in two stages, and send straight to your notes or papers.',
    },
    kind: 'floating',
    hotkey: 'Alt+Shift+S',
    secondaryHotkey: 'Alt+Shift+A',
    icon: './icons/snap-pilot.svg',
    npmUrl: 'https://www.npmjs.com/package/dsh-app-snap-pilot',
    installCmd: 'dsh-app-snap-pilot',
    tone: 'ice',
    actions: ['listCaptures', 'captureAndAnalyze'],
    floatingNote: {
      zh: '桌面悬浮形态，按 ⌥⇧S 区域截屏或 ⌥⇧A 全屏截屏，支持贴图与跨应用快捷栏。',
      en: 'Floating-only tool. Press ⌥⇧S (region) or ⌥⇧A (full screen) to capture, pin, and send to other apps.',
    },
  },
  {
    id: 'live-island',
    packageName: 'dsh-app-live-island',
    version: '1.3.0',
    name: { zh: '执行悬浮窗', en: 'Live Island' },
    purpose: {
      zh: '贴在桌面边缘的小进度条，不用切回主窗口也能盯紧任务进度或随时插话。',
      en: 'A compact desktop status bar to watch running tasks and send quick follow-ups anywhere.',
    },
    kind: 'floating',
    hotkey: 'Alt+Shift+I',
    icon: './icons/live-island.svg',
    npmUrl: 'https://www.npmjs.com/package/dsh-app-live-island',
    installCmd: 'dsh-app-live-island',
    tone: 'neutral',
    actions: ['getProgressSummary', 'showIsland'],
    floatingNote: {
      zh: '桌面悬浮形态，按 ⌥⇧I 随时展开查看并发任务进度并发送快捷指令，闲置自动收起。',
      en: 'Floating-only status bar. Toggle with ⌥⇧I to track concurrent runs and send quick instructions.',
    },
  },
];

export const TRUST_POINTS: TrustPoint[] = [
  {
    id: 'local-data',
    title: { zh: '数据始终留在本地', en: 'Your data stays on your Mac' },
    body: {
      zh: '笔记、录音、论文索引全部保存在本地硬盘，升级或卸载插件都不会抹掉你的文件。',
      en: 'Notes, transcripts, and indexes stay on your own drive. Updates and uninstalls never wipe your files.',
    },
    techTag: 'node:sqlite · Markdown',
  },
  {
    id: 'zero-popups',
    title: { zh: '没有反复的权限弹窗', en: 'Zero permission fatigue' },
    body: {
      zh: '麦克风、截屏和全局快捷键由单一常驻助手统一承接，重装或打包应用不再反复询问权限。',
      en: 'Mic, screen capture, and shortcuts route through one resident helper so rebuilding never triggers repeated prompts.',
    },
    techTag: 'Helper.app · Zero TCC',
  },
  {
    id: 'open-extensible',
    title: { zh: '开源、按需独立装卸', en: 'Open & cleanly modular' },
    body: {
      zh: 'MIT 协议开源。每款应用都是独立包，喜欢哪个装哪个，不需要随时一键卸掉。',
      en: 'MIT licensed. Every app ships as an independent package you can add, update, or remove cleanly.',
    },
    techTag: 'MIT · dsh-app-*',
  },
];

export const QUICK_INSTALL_TABS: QuickInstallTab[] = [
  {
    id: 'dsh',
    label: { zh: '在 DSH 中安装', en: 'DSH Desktop' },
    desc: {
      zh: '打开 DSH Desktop → 插件管理，搜索并启用下面的主包即可。',
      en: 'Open DSH Desktop → Plugin Manager, search for the package below, and enable it.',
    },
    command: 'dsh-app-center',
    copyValue: 'dsh-app-center',
    hint: { zh: '需 macOS · DSH Desktop ^0.4.0-rc.1', en: 'Requires macOS · DSH Desktop ^0.4.0-rc.1' },
  },
  {
    id: 'apps',
    label: { zh: '按需选装应用', en: 'Individual apps' },
    desc: {
      zh: '装好主包后，可以按需要单独添加任意一款内置应用。',
      en: 'After installing the base plugin, add only the apps you actually want.',
    },
    command: `dsh-app-knowledge-studio
dsh-app-paper-reader
dsh-app-audio-notes
dsh-app-flow-pilot
dsh-app-rehearsal-coach
dsh-app-snap-pilot
dsh-app-live-island`,
    copyValue:
      'dsh-app-knowledge-studio dsh-app-paper-reader dsh-app-audio-notes dsh-app-flow-pilot dsh-app-rehearsal-coach dsh-app-snap-pilot dsh-app-live-island',
    hint: { zh: '全部 7 款独立发布，互不锁定', en: 'All 7 publish independently on npm' },
  },
  {
    id: 'source',
    label: { zh: '源码本地构建', en: 'From source' },
    desc: {
      zh: '适合想自行定制源码或参与贡献的开发者。',
      en: 'For developers who want to build locally or contribute.',
    },
    command: `git clone --recurse-submodules https://github.com/omdsh-dev/dsh-app-center.git
cd dsh-app-center
pnpm install
npm run build`,
    copyValue:
      'git clone --recurse-submodules https://github.com/omdsh-dev/dsh-app-center.git && cd dsh-app-center && pnpm install && npm run build',
    hint: { zh: '需 Node.js >= 22 与 pnpm', en: 'Requires Node.js >= 22 and pnpm' },
  },
];

export const INTRO_UI = {
  appsEyebrow: { zh: '内置应用生态', en: 'Built-in ecosystem' },
  appsTitle: { zh: '7 款开箱即用的原生应用', en: '7 native apps ready from day one' },
  appsSubtitle: {
    zh: '每一款都可以单独安装、随时对话修改，也能把能力开放给其他应用调用。',
    en: 'Install any app independently, customize it in place, and connect its actions across your workspace.',
  },
  trustTitle: { zh: '安静、可靠、数据在你手里', en: 'Quiet, reliable, and truly yours' },
  installTitle: { zh: '三分钟装好就能用', en: 'Up and running in three minutes' },
  installSubtitle: {
    zh: '仅支持 macOS。装好主包后，就能按需添加应用或自己造一个。',
    en: 'macOS only. Install the base plugin, then add apps or build your own.',
  },
  copy: { zh: '复制', en: 'Copy' },
  copied: { zh: '已复制', en: 'Copied' },
  copyPkg: { zh: '复制包名', en: 'Copy package' },
  npmLink: { zh: 'npm 主页', en: 'View on npm' },
  pauseVideo: { zh: '暂停', en: 'Pause' },
  playVideo: { zh: '播放', en: 'Play' },
  zoomHint: { zh: '查看大图', en: 'Inspect full size' },
  floatingBadge: { zh: '桌面悬浮', en: 'Floating' },
  sidebarBadge: { zh: '侧栏应用', en: 'Sidebar' },
  actionsLabel: { zh: '可被联动调用', en: 'Exposed actions' },
  hotkeyLabel: { zh: '快捷键', en: 'Shortcut' },
  floatingSectionTitle: { zh: '两款随呼随走的桌面悬浮工具', en: 'Two floating desktop tools, always one shortcut away' },
  watchTourBtn: { zh: '观看操作视频', en: 'Watch tour' },
  viewGalleryBtn: { zh: '查看应用界面', en: 'Browse app views' },
  footerNote: {
    zh: 'MIT 开源 · 专为 DeepSeek Harness Desktop (macOS) 打造',
    en: 'MIT License · Made for DeepSeek Harness Desktop (macOS)',
  },
};
