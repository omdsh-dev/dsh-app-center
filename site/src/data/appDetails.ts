import type { DisplayMode, FlagshipAppId, LocalizedText } from './types';

export type TileTone = 'tile-ice' | 'tile-mint' | 'tile-lavender' | 'tile-peach' | 'tile-cyan' | 'tile-sand';
export type PastelToneClass =
  | 'pastel-ice'
  | 'pastel-mint'
  | 'pastel-lavender'
  | 'pastel-sand'
  | 'pastel-cyan'
  | 'pastel-blush'
  | 'pastel-peach';

export interface AppMediaItem {
  type: 'video' | 'image';
  src: string;
  poster?: string;
  label: LocalizedText;
  caption: LocalizedText;
}

export interface DshCapabilityCard {
  title: LocalizedText;
  apiTag: string;
  desc: LocalizedText;
}

export interface ExposedActionItem {
  name: string;
  mode: 'headless' | 'ui-rpc';
  title: LocalizedText;
  desc: LocalizedText;
}

export interface SynergyStory {
  title: LocalizedText;
  partner: LocalizedText;
  flowTag: string;
  desc: LocalizedText;
}

export interface AppDetail {
  id: FlagshipAppId;
  packageName: string;
  version: string;
  name: LocalizedText;
  tagline: LocalizedText;
  heroDescription: LocalizedText;
  displayMode: DisplayMode;
  hotkey: string | null;
  secondaryHotkey?: string | null;
  icon: string;
  tileTone: TileTone;
  pastelTone: PastelToneClass;
  npmUrl: string;
  installCmd: string;
  media: AppMediaItem[];
  dshCapabilities: DshCapabilityCard[];
  exposedActions: ExposedActionItem[];
  synergyStories: SynergyStory[];
}

export const APP_DETAIL_ORDER: FlagshipAppId[] = [
  'knowledge-studio',
  'paper-reader',
  'audio-notes',
  'flow-pilot',
  'rehearsal-coach',
  'snap-pilot',
  'live-island',
];

export const APP_DETAILS_MAP: Record<FlagshipAppId, AppDetail> = {
  'knowledge-studio': {
    id: 'knowledge-studio',
    packageName: 'dsh-app-knowledge-studio',
    version: '2.6.0',
    name: { zh: '随记', en: 'Knowledge Studio' },
    tagline: {
      zh: '原生 Obsidian Vault 知识工作台，保原文入库、关系图谱与悬浮胶囊。',
      en: 'Native Obsidian Vault workspace with preserve-original ingest, graph view, and quick capsule.',
    },
    heroDescription: {
      zh: '直接打开你本机的 Obsidian Markdown 文件夹，无私有锁库。支持 TipTap 静默保存、独立交互式关系图谱、Alt+Space 桌面悬浮胶囊，以及一键导出 .docx / .pptx。',
      en: 'Opens your local Obsidian Markdown folder directly with zero format lock-in. Includes quiet TipTap autosave, an interactive knowledge graph, an Alt+Space floating capsule, and native .docx / .pptx export.',
    },
    displayMode: 'sidebar',
    hotkey: 'Alt+Space',
    icon: './icons/knowledge-studio.svg',
    tileTone: 'tile-sand',
    pastelTone: 'pastel-sand',
    npmUrl: 'https://www.npmjs.com/package/dsh-app-knowledge-studio',
    installCmd: 'dsh-app-knowledge-studio',
    media: [
      {
        type: 'video',
        src: './media/videos/quick-edit-live.mp4',
        poster: './media/crops/03d-quick-edit-live.webp',
        label: { zh: 'Quick Edit 原位改', en: 'Quick Edit live' },
        caption: {
          zh: '在随记界面里直接拉框圈选标题与元数据区，写下需求即可原位新增大纲与导出按钮。',
          en: 'Drag a Quick Edit box right over the note header to add an outline or export action in place.',
        },
      },
      {
        type: 'image',
        src: './media/crops/04-knowledge-studio.webp',
        label: { zh: 'Obsidian 笔记编辑', en: 'Obsidian editor' },
        caption: {
          zh: '原生文件夹树、YAML 标签元数据与所见即所得 Markdown 编辑，完整保留正文与附件。',
          en: 'Native Vault tree, YAML frontmatter, and WYSIWYG Markdown editing with full original fidelity.',
        },
      },
      {
        type: 'image',
        src: './media/crops/04b-knowledge-graph.webp',
        label: { zh: '知识关系图谱', en: 'Knowledge graph' },
        caption: {
          zh: '独立交互式图谱视图，按标签筛选并点击节点直达对应笔记。',
          en: 'Dedicated interactive graph view with tag filtering and click-to-open note navigation.',
        },
      },
      {
        type: 'image',
        src: './media/crops/03-app-detail-capabilities.webp',
        label: { zh: '能力与权限治理', en: 'Skills & permissions' },
        caption: {
          zh: '5 项对外动作独立管理应用互调与 DSH 主会话访问权限。',
          en: 'Manage all 5 exposed actions independently across apps, DSH sessions, and plugins.',
        },
      },
    ],
    dshCapabilities: [
      {
        title: { zh: '直连打标与原文入库', en: 'Direct tagging & ingest' },
        apiTag: 'DSHApp.llm.complete',
        desc: {
          zh: '100% 保留完整 Markdown 原文与 attachments/ 原件，辅助打标首尾采样 ≤ 3,000 字零会话开销。',
          en: 'Preserves 100% original Markdown and binaries in attachments/ with capped direct-LLM tagging.',
        },
      },
      {
        title: { zh: '文档与图片 OCR 直通', en: 'Direct document OCR' },
        apiTag: 'DSHApp.ocr.recognize',
        desc: {
          zh: '拖入 PDF、Office 或截图直接识别排版内容并整理为双链笔记。',
          en: 'Drop PDFs, Office files, or images to extract structured Markdown directly into your Vault.',
        },
      },
      {
        title: { zh: '零弹窗桌面悬浮胶囊', en: 'Zero-TCC floating capsule' },
        apiTag: 'Helper · Alt+Space',
        desc: {
          zh: '在任意全屏窗口上方按 Alt+Space 呼出速记与语音输入，由常驻 Helper 统一承载。',
          en: 'Summon over any Space with Alt+Space for instant text or voice capture via resident Helper.',
        },
      },
      {
        title: { zh: '应用内 Agent 与 GenUI', en: 'In-app Agent & GenUI' },
        apiTag: 'DSHApp.agent · GenUI',
        desc: {
          zh: '围绕当前 Vault 自由提问、生成交互图表，并支持隔离进程后台写盘。',
          en: 'Ask questions across your Vault, render interactive GenUI charts, and write safely in background.',
        },
      },
    ],
    exposedActions: [
      {
        name: 'searchNotes',
        mode: 'headless',
        title: { zh: '搜索笔记', en: 'Search notes' },
        desc: {
          zh: '无需打开窗口，按关键词或标签快速检索本地知识库并返回标题与摘要。',
          en: 'Query local Vault notes by keyword or tag without opening the UI.',
        },
      },
      {
        name: 'openNote',
        mode: 'ui-rpc',
        title: { zh: '打开笔记', en: 'Open note' },
        desc: {
          zh: '在随记中直接定位到指定路径或标题的笔记并高亮关键词。',
          en: 'Jump straight to a specific note in the editor and highlight matched text.',
        },
      },
      {
        name: 'saveNote',
        mode: 'headless',
        title: { zh: '静默入库', en: 'Save note silently' },
        desc: {
          zh: '后台直接将文本、网页链接或截图原件写入标准 Obsidian .md 双链笔记。',
          en: 'Write text, URLs, or screenshot attachments silently as Obsidian Markdown.',
        },
      },
      {
        name: 'exitAndIngestNote',
        mode: 'headless',
        title: { zh: '保原文原子入库', en: 'Preserve-original ingest' },
        desc: {
          zh: '以原子方式保原文转换并归档本地文件或网页，非 MD 原件自动存入 attachments/。',
          en: 'Atomically convert and archive files or URLs while storing binaries in attachments/.',
        },
      },
      {
        name: 'extractSource',
        mode: 'headless',
        title: { zh: '提取来源节选', en: 'Extract source excerpt' },
        desc: {
          zh: '确定性提取网页或本地文件摘录（默认上限 8,000 字），避免撑爆对话上下文。',
          en: 'Deterministically extract bounded excerpts from URLs or local files.',
        },
      },
    ],
    synergyStories: [
      {
        title: { zh: '智流每日巡检自动入库', en: 'Automated daily briefs from Flow Pilot' },
        partner: { zh: '智流 + 论文阅读 → 随记', en: 'Flow Pilot + Paper Reader → Vault' },
        flowTag: 'app_center_call · saveNote',
        desc: {
          zh: '智流并行拉取热门论文与工作区进展后，直接调用 saveNote 静默归档为当日双链笔记。',
          en: 'Flow Pilot gathers trending papers and workspace updates, then calls saveNote to archive the brief.',
        },
      },
      {
        title: { zh: '截图与录音一键沉淀知识库', en: 'One-click archive from Snap & Audio' },
        partner: { zh: '智能截图 / 听记 → 随记', en: 'Snap Pilot / Audio Notes → Vault' },
        flowTag: 'uiContexts: ["screenshot"]',
        desc: {
          zh: '智能截图快捷栏和听记详情页均可一键将原图、OCR 文本或会议纪要写入随记 Vault。',
          en: 'Send annotated captures or meeting takeaways straight into your Vault with attachments preserved.',
        },
      },
    ],
  },

  'paper-reader': {
    id: 'paper-reader',
    packageName: 'dsh-app-paper-reader',
    version: '2.7.0',
    name: { zh: '论文阅读', en: 'Paper Reader' },
    tagline: {
      zh: '全屏论文书架、纯直连双语翻译、公式表格高清保真与框选语义问答。',
      en: 'Paper library with sessionless bilingual translation, preserved math layout, and box-select Q&A.',
    },
    heroDescription: {
      zh: '把 arXiv、Hugging Face 与本地 PDF 汇成清爽书架。纯直连 LLM 分块双语翻译不占对话历史，保留公式与表格排版，看不懂处框选即问，深挖代码直接委派 DSH 主会话。',
      en: 'Organize arXiv, Hugging Face, and local PDFs in one calm shelf. Direct LLM translation keeps math and tables intact without bloating chat sessions, and deep reproduction delegates straight to DSH.',
    },
    displayMode: 'sidebar',
    hotkey: null,
    icon: './icons/paper-reader.svg',
    tileTone: 'tile-ice',
    pastelTone: 'pastel-cyan',
    npmUrl: 'https://www.npmjs.com/package/dsh-app-paper-reader',
    installCmd: 'dsh-app-paper-reader',
    media: [
      {
        type: 'video',
        src: './media/videos/apps-live-tour.mp4',
        poster: './media/crops/05b-paper-reader-open.webp',
        label: { zh: '双栏翻页与图谱', en: 'Live bilingual tour' },
        caption: {
          zh: 'DeepSeek-R1 双栏对照翻页、GRPO 公式排版、双语/译文切换及联动浏览。',
          en: 'Smooth page navigation across DeepSeek-R1 bilingual pages, GRPO formulas, and layout switches.',
        },
      },
      {
        type: 'image',
        src: './media/crops/05b-paper-reader-open.webp',
        label: { zh: 'DeepSeek-R1 双栏精读', en: 'Bilingual split view' },
        caption: {
          zh: '英文原文与像素对齐中文译文对照阅读，右侧可一键委派 DSH 主会话复现。',
          en: 'Aligned English and Chinese columns beside an AI assistant with one-click DSH delegation.',
        },
      },
      {
        type: 'image',
        src: './media/crops/05-paper-reader.webp',
        label: { zh: '书架与智能发现', en: 'Shelf & discovery' },
        caption: {
          zh: '顶部万能输入框支持粘贴链接或拖入 PDF，下方展示热门论文推荐与个人书架进度。',
          en: 'Omnibox import paired with curated AI paper recommendations and per-paper translation progress.',
        },
      },
    ],
    dshCapabilities: [
      {
        title: { zh: '纯直连分块双语翻译', en: 'Sessionless bilingual translation' },
        apiTag: 'DSHApp.llm.stream',
        desc: {
          zh: '并发 FIFO 队列直连 LLM 翻译全文，不产生冗余会话，兼顾表格与 KaTeX 公式防重叠排布。',
          en: 'Streams chunked translations directly through LLM APIs with zero session clutter and crisp math.',
        },
      },
      {
        title: { zh: '复杂版式与扫描件 OCR', en: 'Layout-aware PDF OCR' },
        apiTag: 'DSHApp.ocr.recognize',
        desc: {
          zh: '对双栏扫描 PDF 或公式截图自动启用深度版式识别，免去本地转换脚本。',
          en: 'Recognizes scanned PDFs and complex equation layouts directly via DeepSeek OCR.',
        },
      },
      {
        title: { zh: '一键委派 DSH 复现研究', en: 'Delegate reproduction to DSH' },
        apiTag: 'DSHApp.dsh.delegateSession',
        desc: {
          zh: '读到核心算法时一键拉起可见 DSH 主会话，直接写代码、跑实验并追踪实时进度。',
          en: 'Launch a visible main DSH session straight from a paper to implement and test algorithms.',
        },
      },
      {
        title: { zh: '增量缓存语义问答', en: 'Prefix-cached semantic Q&A' },
        apiTag: 'DSHApp.agent · standard',
        desc: {
          zh: '框选图表或公式即可带上下文追问，增量上下文设计最大化命中 Prefix Cache。',
          en: 'Select any figure or equation to ask contextual questions while keeping prompt prefix caching warm.',
        },
      },
    ],
    exposedActions: [
      {
        name: 'searchPapers',
        mode: 'headless',
        title: { zh: '搜索论文', en: 'Search papers' },
        desc: {
          zh: '按关键词、标签、作者或 arXiv 编号检索本地书架，返回摘要与本地 PDF 路径。',
          en: 'Search your local paper shelf by keyword, tag, author, or arXiv ID.',
        },
      },
      {
        name: 'getPaperDetails',
        mode: 'headless',
        title: { zh: '读取论文详情', en: 'Get paper details' },
        desc: {
          zh: '读取指定论文完整元数据、本地 PDF 路径与已缓存的中文译文页内容。',
          en: 'Fetch metadata, local PDF path, and cached bilingual pages for any paper.',
        },
      },
      {
        name: 'addPaper',
        mode: 'headless',
        title: { zh: '添加论文到书架', en: 'Add paper to shelf' },
        desc: {
          zh: '后台静默下载 arXiv / Hugging Face 链接或导入本地 PDF，自动去重。',
          en: 'Silently download arXiv/Hugging Face papers or import local PDFs with deduplication.',
        },
      },
      {
        name: 'openPaper',
        mode: 'ui-rpc',
        title: { zh: '打开论文', en: 'Open paper' },
        desc: {
          zh: '在论文阅读界面中打开指定论文并跳转到目标页码。',
          en: 'Open a specific paper in the reader and jump directly to a page number.',
        },
      },
      {
        name: 'discoverPapers',
        mode: 'headless',
        title: { zh: '发现新论文', en: 'Discover papers' },
        desc: {
          zh: '实时拉取 Hugging Face Daily Papers 与 arXiv 热门论文并标注本地入库状态。',
          en: 'Fetch trending papers from Hugging Face Daily Papers and arXiv with shelf status.',
        },
      },
    ],
    synergyStories: [
      {
        title: { zh: '智流定时抓取热门论文', en: 'Scheduled discovery via Flow Pilot' },
        partner: { zh: '智流 → 论文阅读 → 随记', en: 'Flow Pilot → Paper Reader → Vault' },
        flowTag: 'discoverPapers → saveNote',
        desc: {
          zh: '每天定时调用 discoverPapers 筛出高相关论文，汇总要点后自动写入随记晨报。',
          en: 'Run discoverPapers on a daily schedule and archive curated takeaways directly to Vault.',
        },
      },
      {
        title: { zh: '截图识别论文一键入书架', en: 'Capture a citation straight to your shelf' },
        partner: { zh: '智能截图 → 论文阅读', en: 'Snap Pilot → Paper Reader' },
        flowTag: 'uiContexts: ["screenshot"] · addPaper',
        desc: {
          zh: '在幻灯片或网页看到论文标题，⌥⇧S 截屏即可从快捷栏一键检索并导入书架。',
          en: 'Snap a slide citation with ⌥⇧S and send it straight to addPaper from the floating action bar.',
        },
      },
    ],
  },

  'audio-notes': {
    id: 'audio-notes',
    packageName: 'dsh-app-audio-notes',
    version: '1.0.0',
    name: { zh: '听记', en: 'Audio Notes' },
    tagline: {
      zh: '麦克风、macOS 单应用内录与双轨实时字幕听记工作台。',
      en: 'Dual-track mic & per-app macOS audio transcription with live subtitles and FTS5 Q&A.',
    },
    heroDescription: {
      zh: '支持麦克风、macOS 系统内录（可锁定单个应用，免屏录权限）、双轨组合录制及拖入音视频自动抽音轨。边录边区分「我 / 对方」实时出字幕，自动提炼 5 场景纪要、待办与溯源提问。',
      en: 'Capture mic, per-app macOS system audio (no screen-recording prompt), dual tracks, or drop any video/audio file. Live subtitles separate You vs. Speaker alongside 5 summary templates, action items, and FTS5 search.',
    },
    displayMode: 'sidebar',
    hotkey: 'Alt+Shift+T',
    icon: './icons/audio-notes.svg',
    tileTone: 'tile-mint',
    pastelTone: 'pastel-blush',
    npmUrl: 'https://www.npmjs.com/package/dsh-app-audio-notes',
    installCmd: 'dsh-app-audio-notes',
    media: [
      {
        type: 'image',
        src: './media/crops/06-audio-notes.webp',
        label: { zh: '双轨波形与 AI 要点', en: 'Waveform & AI summary' },
        caption: {
          zh: '音频波形播放、说话人时间戳转写，与右侧核心概览、关键要点、章节时间轴同步呈现。',
          en: 'Interactive waveform and speaker-labeled transcript paired with structured AI takeaways and chapters.',
        },
      },
      {
        type: 'image',
        src: './media/crops/09-settings-center.webp',
        label: { zh: '语音引擎与权限状态', en: 'Voice & Helper status' },
        caption: {
          zh: '语音识别与桌面辅助服务由单一常驻 Helper 统一托管，开箱即用。',
          en: 'Speech recognition and system audio permissions stay centralized inside one resident Helper.',
        },
      },
    ],
    dshCapabilities: [
      {
        title: { zh: '单应用内录与双轨转写', en: 'Per-app & dual-track capture' },
        apiTag: 'Helper · CoreAudio Tap',
        desc: {
          zh: '基于 macOS CoreAudio Process Tap 锁定单个会议/播客应用内录，零屏录弹窗。',
          en: 'Captures a single macOS app cleanly via CoreAudio Process Tap without screen-recording prompts.',
        },
      },
      {
        title: { zh: '流式语音识别与词表纠偏', en: 'Streaming STT & glossary' },
        apiTag: 'DSHApp.stt · deepseek-asr',
        desc: {
          zh: '边录边出区分「我 / 对方」的带时间轴字幕，支持专属术语词表自动校正。',
          en: 'Streams speaker-separated subtitles with custom terminology correction.',
        },
      },
      {
        title: { zh: 'Node 22 SQLite FTS5 索引', en: 'Local SQLite FTS5 index' },
        apiTag: 'node:sqlite · WAL',
        desc: {
          zh: '全部转写与原音文件安全落盘本地，支持跨录音全文毫秒检索与时间戳溯源提问。',
          en: 'All transcripts and audio stay local in SQLite WAL with instant cross-recording FTS5 search.',
        },
      },
      {
        title: { zh: '5 大场景直连要点提炼', en: '5-template direct summaries' },
        apiTag: 'DSHApp.llm.complete',
        desc: {
          zh: '会议纪要、播客笔记、课程考点、访谈调研一键结构化提炼，同时保留精修原文。',
          en: 'Generates structured notes and action items for meetings, podcasts, lectures, and interviews.',
        },
      },
    ],
    exposedActions: [
      {
        name: 'searchTranscripts',
        mode: 'headless',
        title: { zh: '检索历史听记', en: 'Search transcripts' },
        desc: {
          zh: '基于本地 SQLite FTS5 索引，无需打开窗口即可按关键词或时间检索历史录音片段与要点。',
          en: 'Query all historical recordings and summaries via local SQLite FTS5 without opening the UI.',
        },
      },
      {
        name: 'importAudio',
        mode: 'headless',
        title: { zh: '静默导入并转写', en: 'Silent media import' },
        desc: {
          zh: '后台将本地音频或视频（mp4/mov/mkv/webm）抽音轨、分段转写并同步全文索引。',
          en: 'Extract audio from local media files, transcribe in background, and index into SQLite.',
        },
      },
      {
        name: 'openRecord',
        mode: 'ui-rpc',
        title: { zh: '打开指定听记', en: 'Open recording' },
        desc: {
          zh: '在听记界面中打开指定记录，支持直接跳播到精确时间戳或高亮关键词。',
          en: 'Open a specific recording and jump playback directly to a timestamp or matched line.',
        },
      },
      {
        name: 'startRecording',
        mode: 'ui-rpc',
        title: { zh: '一键开始录制', en: 'Start recording' },
        desc: {
          zh: '按指定音源（麦克风、Mac 系统内录或双轨组合）立即唤醒并开始实时听记。',
          en: 'Wake Audio Notes and immediately start live capture from mic, system audio, or both.',
        },
      },
    ],
    synergyStories: [
      {
        title: { zh: '会议纪要一键归档进随记', en: 'Archive meeting notes to Vault' },
        partner: { zh: '听记 → 随记', en: 'Audio Notes → Knowledge Studio' },
        flowTag: 'app_center_call · saveNote',
        desc: {
          zh: '录音结束后将带时间轴的精修纪要与待办一键存入 Obsidian Vault，随时反链查阅。',
          en: 'Send cleaned meeting notes and action items straight into your Obsidian Vault in one click.',
        },
      },
      {
        title: { zh: '中枢跨录音检索并委派跟进', en: 'Cross-recording recall via Hub' },
        partner: { zh: 'APP 中心中枢 → 听记 → DSH 主会话', en: 'Hub → Audio Notes → DSH Session' },
        flowTag: 'searchTranscripts → delegate_to_dsh',
        desc: {
          zh: '在首页 @听记 查出上周评审结论，再委派 DSH 主会话直接生成工程落地清单。',
          en: 'Mention @AudioNotes in the hub to pull last week’s decisions and delegate follow-up tasks to DSH.',
        },
      },
    ],
  },

  'flow-pilot': {
    id: 'flow-pilot',
    packageName: 'dsh-app-flow-pilot',
    version: '1.3.0',
    name: { zh: '智流', en: 'Flow Pilot' },
    tagline: {
      zh: '去黑话并行 DAG 画布，串联定时巡检、CSV 批处理与跨软件 CUA。',
      en: 'Plain-language parallel DAG canvas combining schedules, CSV batches, and macOS CUA.',
    },
    heroDescription: {
      zh: '用大白话描述想自动化的日常流程，一键生成可编辑的多分支并行 DAG 画布。原生支持定时巡检、逐行隔离 CSV 批处理、CUA 跨任意 Mac 软件操作、人工断点确认与悬浮接管条。',
      en: 'Describe a routine in plain language to generate an editable parallel DAG canvas. Combines scheduled runs, isolated CSV batch loops, macOS CUA automation, human approval stops, and a floating takeover bar.',
    },
    displayMode: 'sidebar',
    hotkey: 'Alt+Shift+F',
    icon: './icons/flow-pilot.svg',
    tileTone: 'tile-lavender',
    pastelTone: 'pastel-peach',
    npmUrl: 'https://www.npmjs.com/package/dsh-app-flow-pilot',
    installCmd: 'dsh-app-flow-pilot',
    media: [
      {
        type: 'image',
        src: './media/crops/07b-flow-pilot-dag.webp',
        label: { zh: '6 步并行 DAG 画布', en: '6-step parallel DAG' },
        caption: {
          zh: '「跨源信息并行巡检与每日简报」：3 路并行采集汇聚提炼，最终自动归档至随记。',
          en: 'Three parallel inspection branches converge into a daily brief archived automatically to Vault.',
        },
      },
      {
        type: 'image',
        src: './media/crops/07c-flow-pilot-inspector.webp',
        label: { zh: '跨应用节点检查器', en: 'Cross-app node inspector' },
        caption: {
          zh: '选中任意节点即可配置调用已装应用（论文阅读 / 发现新论文）及结构化输入参数。',
          en: 'Inspect any node to wire actions from other installed apps with structured JSON inputs.',
        },
      },
      {
        type: 'image',
        src: './media/crops/07-flow-pilot.webp',
        label: { zh: '一句话创建入口', en: 'Prompt starter home' },
        caption: {
          zh: '左侧统一管理全部工作流，右侧用一句话生成新流程或直接从场景起点开始。',
          en: 'Manage workflows on the left and spin up new automations from one plain prompt on the right.',
        },
      },
    ],
    dshCapabilities: [
      {
        title: { zh: '跨应用 Skill 节点直连', en: 'Native cross-app skill nodes' },
        apiTag: 'app_center_call · dsh-app-*',
        desc: {
          zh: '节点检查器自动发现所有已装应用的对外动作，像搭积木一样串联整个工具箱。',
          en: 'Automatically discovers exposed actions from installed apps so you can wire them visually.',
        },
      },
      {
        title: { zh: 'CUA 桌面跨软件操控', en: 'macOS CUA desktop automation' },
        apiTag: 'DSHApp.cua · allow_always',
        desc: {
          zh: '可跨浏览器、飞书与任意 Mac 软件执行巡检采集，并支持人工断点随时接管。',
          en: 'Operates across browsers and native Mac apps with human approval breakpoints and live takeover.',
        },
      },
      {
        title: { zh: '定时巡检与逐行批处理', en: 'Schedules & isolated batches' },
        apiTag: 'DSHApp.schedule',
        desc: {
          zh: '支持 Cron 与快捷周期定时触发，CSV 逐行批处理各自隔离会话防止上下文串扰。',
          en: 'Supports cron schedules and row-isolated CSV batch execution without context bleed.',
        },
      },
      {
        title: { zh: '悬浮接管条随时介入', en: 'Floating takeover bar' },
        apiTag: 'Helper · Alt+Shift+F',
        desc: {
          zh: '自动流程在后台或桌面运行时，随时按 Alt+Shift+F 暂停、人工接管或继续执行。',
          en: 'Press Alt+Shift+F anytime during a run to pause, take manual control, or resume.',
        },
      },
    ],
    exposedActions: [
      {
        name: 'listWorkflows',
        mode: 'headless',
        title: { zh: '列出工作流', en: 'List workflows' },
        desc: {
          zh: '无需打开窗口，返回已保存与预置的自动化工作流清单，支持关键词与分类筛选。',
          en: 'Return saved and preset automation workflows without opening the UI.',
        },
      },
      {
        name: 'runWorkflow',
        mode: 'ui-rpc',
        title: { zh: '运行工作流', en: 'Run workflow' },
        desc: {
          zh: '启动指定工作流并传入截图路径、文本指令或变量，支持由智能截图快捷栏一键触发。',
          en: 'Launch a workflow with screenshot paths, instructions, or custom variables.',
        },
      },
    ],
    synergyStories: [
      {
        title: { zh: '跨源信息并行巡检简报', en: 'Parallel multi-source daily brief' },
        partner: { zh: '智流 → 论文阅读 + CUA → 随记', en: 'Flow Pilot → Paper Reader + CUA → Vault' },
        flowTag: 'discoverPapers + CUA → saveNote',
        desc: {
          zh: '并行拉取论文阅读热门论文、巡检看板与扫描本地进展，汇总提炼后自动写入随记。',
          en: 'Fetches trending papers, inspects dashboards, and scans local workspaces before saving to Vault.',
        },
      },
      {
        title: { zh: '截图直接送进自动化流程', en: 'Trigger a workflow from a screenshot' },
        partner: { zh: '智能截图 → 智流', en: 'Snap Pilot → Flow Pilot' },
        flowTag: 'uiContexts: ["screenshot"] · runWorkflow',
        desc: {
          zh: '截取工单、表格或报错画面后，在截图栏点「传给智流」即可自动跑完后续整理动作。',
          en: 'Capture an error or table and click Flow Pilot in the capture bar to trigger downstream automation.',
        },
      },
    ],
  },

  'rehearsal-coach': {
    id: 'rehearsal-coach',
    packageName: 'dsh-app-rehearsal-coach',
    version: '1.3.0',
    name: { zh: '实战演练', en: 'Rehearsal Coach' },
    tagline: {
      zh: '面试、演讲与汇报排练，免手动 Auto-VAD 连续语音与五维评分卡。',
      en: 'Interview & keynote rehearsal with hands-free Auto-VAD voice, TTS guard, and GenUI scorecard.',
    },
    heroDescription: {
      zh: '面向模拟面试、PPT/Keynote 演讲与管理层汇报谈判的高强度排练室。集成免手动自适应 VAD 连续语音与 TTS 防回声轮转、CUA 实时跟随翻页，以及演后 GenUI 五维评分卡。',
      en: 'A voice-first practice studio for mock interviews, Keynote/PPT talks, and executive briefings. Features hands-free adaptive VAD with TTS echo protection, live CUA slide sync, and a 5-axis GenUI scorecard.',
    },
    displayMode: 'sidebar',
    hotkey: 'Alt+Shift+R',
    icon: './icons/rehearsal-coach.svg',
    tileTone: 'tile-peach',
    pastelTone: 'pastel-lavender',
    npmUrl: 'https://www.npmjs.com/package/dsh-app-rehearsal-coach',
    installCmd: 'dsh-app-rehearsal-coach',
    media: [
      {
        type: 'image',
        src: './media/crops/08-rehearsal-coach.webp',
        label: { zh: '演练项目中心', en: 'Project hub' },
        caption: {
          zh: '覆盖 PPT 演讲（支持跟页与评分追踪）、高级前端面试与预算评审汇报三大高频场景。',
          en: 'Built-in rehearsal tracks for slide-synced keynotes, technical interviews, and executive Q&A.',
        },
      },
      {
        type: 'image',
        src: './media/crops/09-settings-center.webp',
        label: { zh: '语音与辅助服务就绪', en: 'Voice & Helper setup' },
        caption: {
          zh: '自适应 VAD 自动监听与远端语音朗读由全局设置中心统一配置，无需反复授权。',
          en: 'Adaptive VAD listening and remote TTS share one centralized zero-prompt Helper setup.',
        },
      },
    ],
    dshCapabilities: [
      {
        title: { zh: '免手动自适应 VAD 语音', en: 'Hands-free adaptive VAD' },
        apiTag: 'DSHApp.stt.startAutoListen',
        desc: {
          zh: '400ms pre-roll 缓冲持续追踪环境噪底，开口即收音，无需按住说话键。',
          en: 'Continuous noise-floor tracking with 400ms pre-roll captures natural speech hands-free.',
        },
      },
      {
        title: { zh: 'TTS 追问与防回声轮转', en: 'TTS follow-ups & echo guard' },
        apiTag: 'DSHApp.tts · pause/resume',
        desc: {
          zh: 'AI 考官朗读追问期间自动暂停收音防回声，戴耳机时支持随时打断插话。',
          en: 'Automatically guards mic capture during TTS playback while supporting optional headphone barge-in.',
        },
      },
      {
        title: { zh: 'Keynote / PPT 实时跟页', en: 'Live slide tracking' },
        apiTag: 'DSHApp.cua · slide sync',
        desc: {
          zh: '演讲彩排时实时感知当前页码，结合提词条提醒时间节奏与关键论点。',
          en: 'Follows Keynote and PowerPoint advances in real time alongside pacing cues.',
        },
      },
      {
        title: { zh: 'GenUI 五维复盘评分卡', en: '5-axis GenUI scorecard' },
        apiTag: 'dsh-genui · Alt+Shift+R',
        desc: {
          zh: '演练结束即时生成结构、清晰度、节奏、证据与应变五维雷达评分与提词浮窗。',
          en: 'Produces a five-dimension evaluation card after every session plus an Alt+Shift+R cue strip.',
        },
      },
    ],
    exposedActions: [
      {
        name: 'listReports',
        mode: 'headless',
        title: { zh: '查看演练复盘报告', en: 'List rehearsal reports' },
        desc: {
          zh: '无需打开窗口，快速读取历史演练记录、五维评分摘要、语速与薄弱项复盘。',
          en: 'Read historical practice sessions, five-axis scores, pacing metrics, and feedback.',
        },
      },
      {
        name: 'startRehearsal',
        mode: 'ui-rpc',
        title: { zh: '发起实战演练', en: 'Start rehearsal' },
        desc: {
          zh: '按指定场景、考官严格度、语言与背景材料直接进入一场语音模拟演练。',
          en: 'Launch a voice rehearsal session configured with scenario, strictness, language, and materials.',
        },
      },
    ],
    synergyStories: [
      {
        title: { zh: '演后复盘自动沉淀到随记', en: 'Archive scorecards to Vault' },
        partner: { zh: '实战演练 → 随记', en: 'Rehearsal Coach → Knowledge Studio' },
        flowTag: 'listReports → saveNote',
        desc: {
          zh: '每次面试或演讲排练结束后，把五维得分与改进清单直接存入随记长期对照复盘。',
          en: 'Save post-session scorecards and improvement checklists into your Obsidian Vault for tracking.',
        },
      },
      {
        title: { zh: '读完论文直接发起答辩彩排', en: 'Turn a paper into a Q&A drill' },
        partner: { zh: '论文阅读 → 实战演练', en: 'Paper Reader → Rehearsal Coach' },
        flowTag: 'getPaperDetails → startRehearsal',
        desc: {
          zh: '在组会汇报前，将论文要点直接带入实战演练模拟高强度学术追问。',
          en: 'Pass key paper sections into Rehearsal Coach to drill tough seminar questions beforehand.',
        },
      },
    ],
  },

  'snap-pilot': {
    id: 'snap-pilot',
    packageName: 'dsh-app-snap-pilot',
    version: '1.4.0',
    name: { zh: '智能截图', en: 'Snap Pilot' },
    tagline: {
      zh: '零闪屏区域/全屏截屏、原位标注贴图、两阶段 OCR 精校与开放动作栏。',
      en: 'Zero-flash capture, high-DPI pins, two-stage OCR refinement, and open plugin action bar.',
    },
    heroDescription: {
      zh: '纯桌面悬浮形态（displayMode: floating），不占侧栏空间。按 ⌥⇧S 区域截屏或 ⌥⇧A 全屏截屏即可标注、置顶多张无边框桌面贴图、两阶段 OCR 识字，或一键送往随记、论文书架与智流。',
      en: 'A frameless floating-only tool that never clutters your sidebar. Press ⌥⇧S (region) or ⌥⇧A (fullscreen) to annotate, pin borderless reference shots, run two-stage OCR, or dispatch to Vault, Papers, and Flow.',
    },
    displayMode: 'floating',
    hotkey: 'Alt+Shift+S',
    secondaryHotkey: 'Alt+Shift+A',
    icon: './icons/snap-pilot.svg',
    tileTone: 'tile-cyan',
    pastelTone: 'pastel-ice',
    npmUrl: 'https://www.npmjs.com/package/dsh-app-snap-pilot',
    installCmd: 'dsh-app-snap-pilot',
    media: [
      {
        type: 'image',
        src: './media/crops/01-app-center-home.webp',
        label: { zh: '悬浮应用入口', en: 'Floating app launcher' },
        caption: {
          zh: '纯桌面悬浮工具，按 ⌥⇧S（区域）或 ⌥⇧A（全屏）随时在任意空间上方零闪屏唤起。',
          en: 'Floating-only app summoned cleanly over any Space with ⌥⇧S (region) or ⌥⇧A (full screen).',
        },
      },
      {
        type: 'image',
        src: './media/crops/03-app-detail-capabilities.webp',
        label: { zh: '开放截图动作生态', en: 'Open screenshot ecosystem' },
        caption: {
          zh: '凡声明 uiContexts: ["screenshot"] 的应用动作都会自动出现在智能截图底部动作栏。',
          en: 'Any app action declaring uiContexts: ["screenshot"] surfaces automatically on the capture bar.',
        },
      },
    ],
    dshCapabilities: [
      {
        title: { zh: '声明式零闪屏预截屏', en: 'Zero-flash preCapture' },
        apiTag: 'Helper · preCapture',
        desc: {
          zh: '按下热键瞬间由常驻 Helper 定格屏幕画面，无窗口闪烁，支持多显示器无缝框选。',
          en: 'Freezes the screen via resident Helper before the overlay opens—zero window flicker.',
        },
      },
      {
        title: { zh: 'Apple Vision → DeepSeek 两阶段 OCR', en: 'Two-stage OCR pipeline' },
        apiTag: 'Vision + DSHApp.ocr',
        desc: {
          zh: '先由 macOS 本地 Vision 毫秒出字，后台自动衔接 DeepSeek OCR 精校排版与表格 CSV。',
          en: 'Extracts text instantly with Apple Vision, then refines layout and CSV tables with DeepSeek OCR.',
        },
      },
      {
        title: { zh: '开放跨插件截图动作栏', en: 'Extensible screenshot bar' },
        apiTag: 'registerScreenshotAction',
        desc: {
          zh: '自动聚合所有声明 screenshot 上下文的应用与宿主插件动作，截完一步到位。',
          en: 'Dynamically aggregates host plugins and apps exposing screenshot actions right under your capture.',
        },
      },
      {
        title: { zh: '临时 AI 分析与转存主会话', en: 'Ephemeral AI & promote to DSH' },
        apiTag: 'DSHApp.dsh.openSession',
        desc: {
          zh: '截图后原地翻译、查报错或提任务，需要深挖时一键转为可见 DSH 主会话继续。',
          en: 'Run quick visual Q&A in place and promote promising threads into a full main DSH session.',
        },
      },
    ],
    exposedActions: [
      {
        name: 'listCaptures',
        mode: 'headless',
        title: { zh: '检索最近截图', en: 'List recent captures' },
        desc: {
          zh: '检索当前临时缓存的最近截图元数据、OCR 摘要与安全本地文件路径。',
          en: 'Read metadata, OCR previews, and validated paths for recent ephemeral captures.',
        },
      },
      {
        name: 'captureAndAnalyze',
        mode: 'ui-rpc',
        title: { zh: '截屏并智能分析', en: 'Capture & analyze' },
        desc: {
          zh: '触发一次区域/全屏截屏并执行 OCR、表格提 CSV、翻译或自定义自然语言指令。',
          en: 'Trigger a capture and run OCR, CSV extraction, translation, or a custom prompt.',
        },
      },
    ],
    synergyStories: [
      {
        title: { zh: '框选白板与公式一键入随记', en: 'Snap whiteboards straight to Vault' },
        partner: { zh: '智能截图 → 随记', en: 'Snap Pilot → Knowledge Studio' },
        flowTag: 'screenshot action · saveNote',
        desc: {
          zh: '截屏完成后点底部「静默入库」，自动把原图与 OCR 精校文本一并归档至随记。',
          en: 'Click Save to Vault on the capture bar to archive both the original image and refined OCR text.',
        },
      },
      {
        title: { zh: '截报错画面直接交给智流或 DSH', en: 'Send errors to Flow or DSH' },
        partner: { zh: '智能截图 → 智流 / DSH 主会话', en: 'Snap Pilot → Flow / DSH Session' },
        flowTag: 'runWorkflow · delegate_to_dsh',
        desc: {
          zh: '遇到复杂堆栈报错时一键触发智流排查流程或转存为 DSH 主会话深入定位。',
          en: 'Hand stack-trace screenshots directly to a Flow Pilot run or a main DSH debug session.',
        },
      },
    ],
  },

  'live-island': {
    id: 'live-island',
    packageName: 'dsh-app-live-island',
    version: '1.3.0',
    name: { zh: '执行悬浮窗', en: 'Live Island' },
    tagline: {
      zh: '三态桌面灵动条，实时聚合 DSH 多并发任务进度与快捷指令栏。',
      en: 'Three-state ambient bar aggregating concurrent DSH runs with a quick command dock.',
    },
    heroDescription: {
      zh: '贴在桌面边缘的三态原生灵动悬浮窗（displayMode: floating）。空闲紧凑常驻，节点完成或待审批时自动弹出提醒，展开后平铺展示全部并发任务树，并内置防裁切快捷指令栏。',
      en: 'A three-state floating status bar on your desktop edge. Stays compact when idle, peeks on progress milestones or approvals, expands into a clean multi-session task tree, and includes a quick composer.',
    },
    displayMode: 'floating',
    hotkey: 'Alt+Shift+I',
    icon: './icons/live-island.svg',
    tileTone: 'tile-ice',
    pastelTone: 'pastel-mint',
    npmUrl: 'https://www.npmjs.com/package/dsh-app-live-island',
    installCmd: 'dsh-app-live-island',
    media: [
      {
        type: 'image',
        src: './media/crops/01-app-center-home.webp',
        label: { zh: '悬浮任务中枢', en: 'Ambient status hub' },
        caption: {
          zh: '纯桌面悬浮形态，按 ⌥⇧I 在任意全屏应用上方展开查看 DSH 并发会话与待审批节点。',
          en: 'Floating-only ambient bar summoned over any fullscreen app with ⌥⇧I.',
        },
      },
      {
        type: 'image',
        src: './media/crops/09-settings-center.webp',
        label: { zh: '常驻 Helper 快捷键', en: 'Resident Helper shortcuts' },
        caption: {
          zh: '由单一常驻 Helper 统一管理非抢焦浮窗与全局热键，零额外权限弹窗。',
          en: 'Non-activating floating panels and global shortcuts run cleanly via resident Helper.',
        },
      },
    ],
    dshCapabilities: [
      {
        title: { zh: '多会话实时进度流', en: 'Live multi-session stream' },
        apiTag: 'WS · dsh:timeline-update',
        desc: {
          zh: '250ms 防抖推送所有活跃主会话的节点推进、阶段切换与等待审批状态。',
          en: 'Streams debounced timeline updates for every active DSH session and pending approval.',
        },
      },
      {
        title: { zh: '三态非抢焦原生浮窗', en: '3-state non-activating panel' },
        apiTag: 'Helper · compact/peek/expanded',
        desc: {
          zh: 'compact 胶囊、peek 10 秒自动收起提醒条、expanded 380×420 平铺任务面板无缝切换。',
          en: 'Transitions cleanly across compact pill, auto-collapsing peek bar, and expanded task panel.',
        },
      },
      {
        title: { zh: '边界安全快捷指令栏', en: 'Viewport-safe quick composer' },
        apiTag: 'DSHApp.dsh.promptSession',
        desc: {
          zh: '内置向上防裁切模型、工作区选择器与零 TCC 语音输入，随时新建主会话或插话。',
          en: 'Start new sessions or inject follow-ups with viewport-safe model pickers and voice input.',
        },
      },
      {
        title: { zh: '跨应用状态广播接口', en: 'Cross-app status API' },
        apiTag: 'app_center_call · showIsland',
        desc: {
          zh: '任何后台流程或定时巡检都能通过 showIsland 主动弹出桌面状态提醒。',
          en: 'Any workflow or scheduled job can surface a subtle desktop alert through showIsland.',
        },
      },
    ],
    exposedActions: [
      {
        name: 'getProgressSummary',
        mode: 'ui-rpc',
        title: { zh: '获取执行进度总览', en: 'Get progress summary' },
        desc: {
          zh: '读取当前多会话运行状态、Timeline 完成进度、待确认审批数与最新节点。',
          en: 'Inspect active session counts, timeline completion, pending approvals, and latest nodes.',
        },
      },
      {
        name: 'showIsland',
        mode: 'ui-rpc',
        title: { zh: '显示或切换悬浮窗', en: 'Show or switch island' },
        desc: {
          zh: '呼出桌面执行悬浮窗，并可指定切换到 compact、peek、expanded 或聚焦指定会话。',
          en: 'Summon the floating bar in compact, peek, or expanded state focused on a session.',
        },
      },
    ],
    synergyStories: [
      {
        title: { zh: '论文复现与重度研究实时盯盘', en: 'Track delegated paper runs live' },
        partner: { zh: '论文阅读 → DSH 主会话 → 执行悬浮窗', en: 'Paper Reader → DSH → Live Island' },
        flowTag: 'delegate_to_dsh → dsh:timeline-update',
        desc: {
          zh: '从论文阅读一键委派代码复现后，可安心继续看论文，进度节点会通过灵动条自动提醒。',
          en: 'Keep reading while a delegated reproduction runs—Live Island peeks automatically on milestones.',
        },
      },
      {
        title: { zh: '定时巡检异常即时桌面提醒', en: 'Instant desktop alerts for workflows' },
        partner: { zh: '智流 → 执行悬浮窗', en: 'Flow Pilot → Live Island' },
        flowTag: 'app_center_call · showIsland',
        desc: {
          zh: '后台巡检遇到需要人工拍板的断点时，执行悬浮窗立即标出「需介入」并一键直达。',
          en: 'When a scheduled workflow hits a human approval gate, Live Island flags it for one-click jump.',
        },
      },
    ],
  },
};

export const APP_DETAIL_UI = {
  backHome: { zh: '返回 APP 中心', en: 'Back to APP Center' },
  dshCapsEyebrow: { zh: 'DSH 底座赋予的能力', en: 'POWERED BY DSH CAPABILITIES' },
  dshCapsTitle: { zh: '原生接入 DeepSeek Harness 全套能力', en: 'Wired directly into DeepSeek Harness' },
  actionsEyebrow: { zh: '对外暴露能力 · provides.actions', en: 'EXPOSED CAPABILITIES · provides.actions' },
  actionsTitle: { zh: '可被其他应用与 Agent 安全调用', en: 'Callable by other apps and Agents' },
  synergyEyebrow: { zh: '跨应用协作场景', en: 'CROSS-APP SYNERGY' },
  synergyTitle: { zh: '和其他应用联手，事半功倍', en: 'Stronger together across your desktop' },
  installLabel: { zh: '在 DSH 插件管理搜索安装', en: 'Install via DSH Plugin Manager' },
  copyPkg: { zh: '复制包名', en: 'Copy package' },
  npmLink: { zh: '在 npm 查看', en: 'View on npm' },
  hotkeyLabel: { zh: '全局快捷键', en: 'Global hotkey' },
  noHotkey: { zh: '随手侧栏打开', en: 'Opens from sidebar' },
  modeSidebar: { zh: '侧栏融合 · 44px', en: 'Sidebar · 44px' },
  modeFloating: { zh: '桌面悬浮窗', en: 'Floating panel' },
  modeApp: { zh: '独立 macOS .app', en: 'Standalone .app' },
  modeBoth: { zh: '侧栏 + 独立双形态', en: 'Sidebar + .app' },
  modeHeadless: { zh: '后台静默 · headless', en: 'Silent · headless' },
  modeUiRpc: { zh: '界面联动 · ui-rpc', en: 'UI action · ui-rpc' },
  prevApp: { zh: '上一款应用', en: 'Previous app' },
  nextApp: { zh: '下一款应用', en: 'Next app' },
};
