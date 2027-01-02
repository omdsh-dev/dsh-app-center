# 内置 7 大示范样本按需索引 (`05-builtin-reference-samples.md`)

`<pluginRoot>/packages/apps/dsh-app-<id>/app/` 内置了 7 款经过生产打磨的旗舰 APP 源码示范样本（各子 APP 均已独立发布为 npm DSH 插件包 `dsh-app-*`，主包默认内置其轻量源码样本并向中枢/创作 Agent 默认注入路径索引）。**创建或组装新 APP 时，不要凭空从零摸索——先根据下表定位最贴近的示范样本，再按需精准读取 1–3 个核心源码文件直接借鉴其架构、视觉层次与交互细节！**

> **黄金首推标杆：「随记」（`dsh-app-knowledge-studio`）**
> 如果你在构建任何带首页 Omnibox、对话工作区、文档/知识管理、文件入库或侧栏工作台体验的 APP，优先读 `dsh-app-knowledge-studio/app/src/components/HomeHub.tsx`、`src/composer-triggers.ts`、`src/components/RightAgentPane.tsx`、`src/components/IngestQueueCard.tsx` 与 `src/ingest.ts`——它完整示范了最克制美观的现代 DSH 原生 Agent 风格（冷静单行 `44px` 顶栏 + 居中 `ChatComposer variant="hero"` + `@`/`/` 触发器 + 轻盈卡片网格 + 保原文入库 + 静默防抖保存）。
>
> 路径提示：`<pluginRoot>` 即当前 `dsh-app-center` 插件根目录（可通过 `DSH_APP_CENTER_PLUGIN_ROOT` 或中枢初始提示词里的绝对路径定位）。**严禁**在用户新建 APP 的代码里 `import` 插件宿主源码（`../../src/`），只借鉴模式并直接引用零等待可用的 `dsh-app-center-ui`、`react`、`lucide-react` 与 `window.DSHApp`！

---

## 1. 场景 → 示范样本快速路由表

| 你要做的 APP 类型 | 首选参考样本 | 核心借鉴点 | 推荐按需读取的文件（相对 `<pluginRoot>/packages/apps/`） |
|---|---|---|---|
| **知识库 / 笔记 / 本地 Markdown 工作台 / 多媒体嵌入 / 文档导出** | **`knowledge-studio`**（「随记」，`dsh-app-knowledge-studio`） | 原生 Obsidian Markdown Vault（含 `![[attachments/...]]` 图片/音视频/PDF 多媒体内联与 Bridge `/v1/system/file` HTTP Range 流式加载、`resolveImageUrl` 适配 `AgentOutputView`/`MarkdownRich`）、TipTap 所见即所得（防抖静默保存）、单行筛选栏 `GraphView` + 冷静无框激活 `VaultSidebar` + 单顶栏 `RightAgentPane`、**保原文入库（100% 完整 MD + 非 MD 原件存 `attachments/`）**、**3,000 字 / `maxTokens: 300` 打标护栏**、**`IngestQueueCard` 分步进度卡**、`DSHApp.ocr` + headless `extractSource`/`saveNote`、悬浮胶囊跨窗同步 | `dsh-app-knowledge-studio/app/app.json`<br>`dsh-app-knowledge-studio/app/src/image-resolver.ts` · `ingest.ts` · `vault.ts`<br>`dsh-app-knowledge-studio/app/src/components/HomeHub.tsx` · `VaultSidebar.tsx` · `GraphView.tsx`<br>`dsh-app-knowledge-studio/app/src/components/InlinePdfPreview.tsx` · `ArtifactViewer.tsx`<br>`dsh-app-knowledge-studio/app/src/components/IngestQueueCard.tsx` · `TipTapMarkdownEditor.tsx` · `NoteEditorPane.tsx` · `RightAgentPane.tsx`<br>`dsh-app-knowledge-studio/app/handlers/extract-source.mjs` · `save-note.mjs` · `search-notes.mjs` |
| **PDF / 论文 / 双栏对照阅读 / Agentic 委派 / LLM 推荐** | **`paper-reader`**（「论文阅读」，`dsh-app-paper-reader`） | 全屏书架 + **LLM 智能推荐**（`recommendations.ts` 无状态 `DSHApp.llm.complete` + `localStorage` 缓存 + `换一批`；边栏 `UiRecommendationGrid variant="list"`、书架 `variant="card"`）、100% 纯直连 LLM 双语翻译与无碰撞排布、`DSHApp.ocr` 扫描件/复杂版式识别、双栏语义框选、**`preset: 'minimal'` + `reasoningEffort: 'low'` 极速增量上下文 Q&A**、**Agentic 委派（自然对话确认范围与目录后直接调 `delegate_to_dsh`，零手工表单弹窗）**、`exposeToSelfRuntime` 专属小工具 | `dsh-app-paper-reader/app/app.json`<br>`dsh-app-paper-reader/app/src/recommendations.ts` · `qa-prompt.ts`<br>`dsh-app-paper-reader/app/src/VisualQaSidebar.tsx` · `BookshelfView.tsx`<br>`dsh-app-paper-reader/app/src/ocr.ts` · `pure-llm.ts` · `layout-engine.ts`<br>`dsh-app-paper-reader/app/handlers/add-paper.mjs` · `search-papers.mjs` |
| **语音陪练 / 面试官 / 演讲提词 / 向导式项目应用** | **`rehearsal-coach`**（「实战演练」，`dsh-app-rehearsal-coach`） | 项目中心 + 新建向导首屏、`DSHApp.stt.startAutoListen` 免手动自适应 VAD 连续语音对话 + TTS 静音防自激轮转、CUA PPT 翻页跟随、演后 GenUI 五维评分卡、悬浮提词条 | `dsh-app-rehearsal-coach/app/app.json`<br>`dsh-app-rehearsal-coach/app/src/coach-engine.ts`<br>`dsh-app-rehearsal-coach/app/src/components/VoiceCoachPanel.tsx`<br>`dsh-app-rehearsal-coach/app/src/components/NewProjectWizardModal.tsx`<br>`dsh-app-rehearsal-coach/app/src/components/GenuiScorecardBlock.tsx`<br>`dsh-app-rehearsal-coach/app/src/floating.tsx` |
| **自动化流程 / 交互式 DAG 编排 / 定时巡检 / CSV 批处理** | **`flow-pilot`**（「智流」，`dsh-app-flow-pilot`） | `dsh-app-center-ui` 交互式 `WorkflowDagCanvas`（`fitKey` 自动居中缩放、空白拖拽/中键/`Space+拖拽` 平移、光标锚定缩放）+ `runWorkflowDag` 并行编排、自然语言一键生成流程、去黑话消费级文案、`DSHApp.schedule` 定时巡检、每行独立隔离会话的 CSV 批处理与失败行重试、悬浮接管条 | `dsh-app-flow-pilot/app/app.json`<br>`dsh-app-flow-pilot/app/src/main.tsx` · `runner.ts` · `recipes.ts`<br>`dsh-app-flow-pilot/app/src/components/NodeInspector.tsx` · `BatchTableEditor.tsx` · `ScheduleSection.tsx`<br>`dsh-app-flow-pilot/app/src/floating.tsx`<br>`dsh-app-flow-pilot/app/handlers/list-workflows.mjs` |
| **截图 / 标注贴图 / 视觉快问 / 开放动作中枢** | **`snap-pilot`**（「智能截图」，`dsh-app-snap-pilot`） | `displayMode: "floating"` (`hasMainView: false`) + 声明式 `preCapture: "region" \| "screen"` 零闪屏截屏、高 DPI Canvas 标注/裁切/马赛克/贴图、`DSHApp.ocr` + 表格提取 CSV、开放截图动作协议 `DSHApp.screenshotActions`、临时 AI + 一键转存 DSH 主会话 | `dsh-app-snap-pilot/app/app.json`<br>`dsh-app-snap-pilot/app/src/SnapPilotApp.tsx`<br>`dsh-app-snap-pilot/app/src/annotation-engine.ts`<br>`dsh-app-snap-pilot/app/src/action-hub.ts`<br>`dsh-app-snap-pilot/app/src/vision-ai.ts`<br>`dsh-app-snap-pilot/app/src/ephemeral-store.ts`<br>`dsh-app-snap-pilot/app/src/floating.tsx` |
| **灵动岛 / 多态悬浮监控 / DSH 全局任务总控** | **`live-island`**（「执行悬浮窗」，`dsh-app-live-island`） | `displayMode: "floating"` 三态动态缩放（`compact` / `peek` 悬停暂停自动收起 / `expanded`）、`DSHApp.dsh.{listLiveSessions,promptSession,delegateSession,subscribeLiveSessions}`、越界自翻转浮层 `InBoundsPickers`、零双重描边浮窗样式 | `dsh-app-live-island/app/app.json`<br>`dsh-app-live-island/app/src/floating.tsx`<br>`dsh-app-live-island/app/src/use-live-sessions.ts`<br>`dsh-app-live-island/app/src/island-state.ts`<br>`dsh-app-live-island/app/src/components/InBoundsPickers.tsx`<br>`dsh-app-live-island/app/src/components/QuickComposer.tsx`<br>`dsh-app-live-island/app/ui/floating.css` |
| **会议听记 / 音视频转写 / macOS 系统内录 / 播客笔记** | **`audio-notes`**（「听记」，`dsh-app-audio-notes`） | `DSHApp.audio.*` 麦克风/macOS 系统内录（CoreAudio Process Tap 含单应用锁定）/组合双轨实时录制与边录边出字幕（自动区分「我 / 对方」）、原生 `AVAssetReader` 音视频拖入抽音轨、HTTP 206 Range 流式播控、SQLite FTS5 跨录音全文检索与全局问答、5 场景要点模板与待办、保原文精修、迷你录音悬浮胶囊（`Alt+Shift+T`） | `dsh-app-audio-notes/app/app.json`<br>`dsh-app-audio-notes/app/src/main.tsx`<br>`dsh-app-audio-notes/app/src/ai-engine.ts`<br>`dsh-app-audio-notes/app/src/components/WaveformPlayerBar.tsx`<br>`dsh-app-audio-notes/app/src/components/TranscriptStream.tsx`<br>`dsh-app-audio-notes/app/src/floating.tsx`<br>`dsh-app-audio-notes/app/handlers/_store.mjs` · `search-transcripts.mjs` · `import-audio.mjs` |

---

## 2. 按通用技术主题速查对应样本

- **统一 `44px` 顶栏 & 侧栏/独立窗双态适配**：看 `dsh-app-knowledge-studio`、`dsh-app-paper-reader` 或 `dsh-app-audio-notes` 的 `app/src/main.tsx` + `AppTopbar`。
- **本地多媒体直出与 HTTP Range 流式播放（`/v1/system/file` + `resolveImageUrl`）**：看 `dsh-app-knowledge-studio/app/src/image-resolver.ts` 与 `dsh-app-audio-notes/app/src/components/WaveformPlayerBar.tsx`。
- **LLM 智能推荐 + `UiRecommendationGrid` (`list` vs `card`) & Agentic `delegate_to_dsh`**：看 `dsh-app-paper-reader/app/src/recommendations.ts`、`VisualQaSidebar.tsx`、`BookshelfView.tsx` 与 `qa-prompt.ts`。
- **交互式 DAG 拖拽平移与光标缩放画布**：看 `dsh-app-flow-pilot/app/src/main.tsx` 中 `WorkflowDagCanvas` 的 `fitKey` 与回调接入。
- **SQLite FTS5 全文检索（`node:sqlite`）**：看 `dsh-app-audio-notes/app/handlers/_store.mjs` 与 `search-transcripts.mjs`。
- **声明式 `settings` + `DSHApp.settings`**：看 `dsh-app-live-island/app/app.json` + `dsh-app-live-island/app/src/settings.ts`。
- **接入「智能截图」开放动作栏（`uiContexts: ["screenshot"]`）**：看 `dsh-app-knowledge-studio/app/app.json`（`saveNote`）、`dsh-app-paper-reader/app/app.json`（`addPaper`）与 `dsh-app-flow-pilot/app/app.json`（`runWorkflow`）。
- **版本化 `<appDir>/data/*.json` 持久化**：看 `dsh-app-rehearsal-coach/app/src/storage.ts` 或 `dsh-app-flow-pilot/app/src/storage.ts`（新应用直接优先调用 `dsh-app-center-ui` `createVersionedAppStore`）。
- **GenUI 交互图表离线接入**：看 `dsh-app-knowledge-studio/app/src/components/GenuiVisualBlock.tsx` 或 `dsh-app-rehearsal-coach/app/src/components/GenuiScorecardBlock.tsx`。

---

## 3. 7 款示范应用可组装跨 APP 能力速查表（积木拼装指南）

新建或改造 APP 时，可直接通过 `DSHApp.capabilities.list()` 探测用户当前已安装的跨应用能力，并用 **`DSHApp.capabilities.invoke(appId, action, input)`**（注意方法名是 `invoke`，严禁误写为 `call`）像拼积木一样组合以下 7 款旗舰应用的真实开放动作（`allowOtherApps: true`）：

| `appId` | 应用名（当前版本） | 开放动作 (`provides.actions`) | 模式 / 只读 | 核心输入参数（精简） | 典型组合场景 |
|---|---|---|---|---|---|
| **`knowledge-studio`** | 随记 (`v2.5.0`) | `searchNotes` | `headless` / 只读 | `{ query?, tag?, limit?, vaultPath? }` | 检索本地 Obsidian 笔记作为上下文或参考资料 |
| | | `saveNote` | `headless` / 写盘 | `{ content?, title?, folder?, tags?, links?, summary?, source?, append? }` | 将新 APP 产出的总结、调研、截图或文件静默写入随记（支持 `uiContexts: ["screenshot"]`） |
| | | `openNote` | `ui-rpc` (`auto`) | `{ path?, title?, highlight? }` | 在随记界面打开目标笔记并高亮关键词 |
| **`paper-reader`** | 论文阅读 (`v2.6.2`) | `searchPapers` | `headless` / 只读 | `{ query?, tag?, author?, arxivId?, limit? }` | 检索本地书架中的论文摘要、亮点与 PDF 路径 |
| | | `getPaperDetails` | `headless` / 只读 | `{ paperId?, arxivId?, title?, includeTranslations?, pages? }` | 读取论文元数据与已翻译中文页内容 |
| | | `discoverPapers` | `headless` / 只读 | `{ source?: "huggingface"\|"arxiv"\|"all", query?, date?, limit? }` | 拉取 HF Daily Papers / arXiv 最新热门论文 |
| | | `addPaper` | `headless` / 写盘 | `{ source, title?, tags? }` | 将 arXiv 编号/链接/本地 PDF 静默导入书架（支持 `uiContexts: ["screenshot"]`） |
| | | `openPaper` | `ui-rpc` (`auto`) | `{ paperId?, arxivId?, title?, page? }` | 在论文阅读界面打开指定论文并跳到目标页 |
| **`live-island`** | 执行悬浮窗 (`v1.2.2`) | `getProgressSummary` | `ui-rpc` (`none`) / 只读 | `{ includeHidden? }` | 读取当前 DSH 多会话运行进度与待介入任务数 |
| | | `showIsland` | `ui-rpc` (`floating`) | `{ mode?: "compact"\|"peek"\|"expanded", sessionId? }` | 呼出执行悬浮窗并切换到指定形态或会话 |
| **`snap-pilot`** | 智能截图 (`v1.3.2`) | `listCaptures` | `headless` / 只读 | `{ query?, tag?, limit? }` | 获取最近一次临时截图的文件路径与 OCR 预览 |
| | | `captureAndAnalyze` | `ui-rpc` (`floating`) | `{ mode?: "region"\|"screen"\|"latest", action?: "ocr"\|"table-csv"\|"translate"\|"prompt", prompt? }` | 唤起截屏并直接返回 OCR / 表格 CSV / 视觉分析文本 |
| **`flow-pilot`** | 智流 (`v1.2.2`) | `listWorkflows` | `headless` / 只读 | `{ query?, category?, limit? }` | 列出已配置的自动化工作流清单 |
| | | `runWorkflow` | `ui-rpc` (`auto`) | `{ workflowId?, workflowName?, input?, imagePath?, variables?, autoRun? }` | 以文本或截图为输入启动指定自动化流程（支持 `uiContexts: ["screenshot"]`） |
| **`rehearsal-coach`** | 实战演练 (`v1.2.2`) | `listReports` | `headless` / 只读 | `{ mode?: "interview"\|"presentation"\|"pitch"\|"all", query?, limit?, includeTurns? }` | 读取历史模拟面试/演讲复盘评分与薄弱项 |
| | | `startRehearsal` | `ui-rpc` (`auto`) | `{ mode?, title?, role?, strictness?, language?, material?, enableSlideSync?, autoBegin? }` | 带入简历/大纲材料一键发起一场语音模拟面试或演讲彩排 |
| **`audio-notes`** | 听记 (`v1.0.0`) | `searchTranscripts` | `headless` / 只读 | `{ query?, source?: "all"\|"mic"\|"system"\|"both"\|"import", limit? }` | 基于 SQLite FTS5 跨全部历史听记检索逐字稿、要点与精确时间戳 |
| | | `importAudio` | `headless` / 写盘 | `{ filePath, title?, language?, tags? }` | 后台静默解码并分段转写本地音视频文件落盘 |
| | | `openRecord` | `ui-rpc` (`auto`) | `{ id?, query?, seekMs? }` | 在听记界面打开指定录音并直接跳播到对应时间戳 |
| | | `startRecording` | `ui-rpc` (`auto`) | `{ source?: "mic"\|"system"\|"both", title?, targetAppName? }` | 一键唤醒听记按指定音源（含单应用内录）开始实时录制转写 |

> **组合调用示例（在新建 APP 前端 TS/TSX 中使用 `window.DSHApp.capabilities.invoke`）**：
>
> ```ts
> // 示例 1：每日论文晨报 APP —— 发现热门论文 → 挑重点静默归档到「随记」
> const found = await window.DSHApp.capabilities.invoke('paper-reader', 'discoverPapers', {
>   source: 'huggingface',
>   query: 'agent',
>   limit: 5,
> })
> if (found.ok) {
>   const papers = (found.result as { papers?: Array<{ title: string; arxivId: string; summary: string }> })?.papers ?? []
>   const md = papers.map((p) => `- **${p.title}** (\`arXiv:${p.arxivId}\`)\n  ${p.summary}`).join('\n')
>   await window.DSHApp.capabilities.invoke('knowledge-studio', 'saveNote', {
>     title: `论文晨报 ${new Date().toISOString().slice(0, 10)}`,
>     folder: '论文追踪',
>     tags: ['paper', 'agent'],
>     content: md,
>   })
> }
>
> // 示例 2：面试备考工作台 —— 读取「随记」里的项目笔记 → 一键发起「实战演练」模拟面试
> const notesRes = await window.DSHApp.capabilities.invoke('knowledge-studio', 'searchNotes', {
>   query: '项目复盘',
>   limit: 3,
> })
> if (notesRes.ok) {
>   const snippets = ((notesRes.result as { notes?: Array<{ title: string; snippet: string }> })?.notes ?? [])
>     .map((n) => `## ${n.title}\n${n.snippet}`)
>     .join('\n\n')
>   await window.DSHApp.capabilities.invoke('rehearsal-coach', 'startRehearsal', {
>     mode: 'interview',
>     role: '资深架构师',
>     strictness: 'senior',
>     material: snippets,
>   })
> }
> ```
>
> **健壮性提示**：调用跨 APP 能力前可先用 `await window.DSHApp.capabilities.list()` 检查目标应用是否已安装并开放该动作，未安装或用户关闭互调开关时优雅降级提示，切勿直接抛未捕获异常。
