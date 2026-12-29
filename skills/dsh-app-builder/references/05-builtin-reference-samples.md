# 内置 6 大示范样本按需索引 (`05-builtin-reference-samples.md`)

`<pluginRoot>/packages/apps/dsh-app-<id>/app/` 内置了 6 款经过生产打磨的旗舰 APP 源码示范样本（各子 APP 均已独立发布为 npm DSH 插件包 `dsh-app-*`，主包仅内置其轻量源码样本供 Agent 参考）。**创建相似形态的新 APP 时，不要凭空从零摸索——先根据下表定位最贴近的示范样本，再按需精准读取对应 1–3 个源码文件参考其架构与交互！**

> 路径提示：`<pluginRoot>` 即当前 `dsh-app-center` 插件根目录（可通过 `DSH_APP_CENTER_PLUGIN_ROOT` 或已知插件路径定位）。**严禁**在用户新建 APP 的代码里 `import` 插件宿主源码（`../../src/`），只借鉴模式并引用 `dsh-app-center-ui` / `window.DSHApp`！

---

## 1. 场景 → 示范样本快速路由表

| 你要做的 APP 类型 | 首选参考样本 | 核心借鉴点 | 推荐按需读取的文件（相对 `<pluginRoot>/packages/apps/`） |
|---|---|---|---|
| **知识库 / 笔记 / 本地 Markdown 工作台 / 文档导出** | **`knowledge-studio`**（「随记」，`dsh-app-knowledge-studio`） | 原生 Obsidian Markdown Vault、TipTap 所见即所得（防抖静默保存）、统一 `ChatComposer`、**保原文入库（100% 完整 MD + 非 MD 原件存 `attachments/`）**、**3,000 字 / `maxTokens: 300` 打标护栏**、**`IngestQueueCard` 分步进度卡**、`DSHApp.ocr` + headless `extractSource`/`saveNote`（仅返回短回执与摘录）、双模式能力暴露、悬浮胶囊跨窗同步 | `dsh-app-knowledge-studio/app/app.json`<br>`dsh-app-knowledge-studio/app/src/ingest.ts`<br>`dsh-app-knowledge-studio/app/src/vault.ts`<br>`dsh-app-knowledge-studio/app/src/components/IngestQueueCard.tsx`<br>`dsh-app-knowledge-studio/app/src/components/TipTapMarkdownEditor.tsx`<br>`dsh-app-knowledge-studio/app/src/components/NoteEditorPane.tsx`<br>`dsh-app-knowledge-studio/app/src/components/RightAgentPane.tsx`<br>`dsh-app-knowledge-studio/app/src/floating.tsx`<br>`dsh-app-knowledge-studio/app/handlers/extract-source.mjs` · `save-note.mjs` · `search-notes.mjs` |
| **PDF / 论文 / 双栏对照阅读 / 深度研究委派** | **`paper-reader`**（「论文阅读」，`dsh-app-paper-reader`） | 全屏书架 + 发现流、100% 纯直连 LLM 双语翻译与无碰撞排布、`DSHApp.ocr` 扫描件/复杂版式识别、双栏语义框选、增量上下文 Q&A（`standard` preset 保 Prefix Cache）、`DSHApp.dsh.delegateSession` 委派研究 + 跳转卡、`exposeToSelfRuntime` 专属小工具 | `dsh-app-paper-reader/app/app.json`<br>`dsh-app-paper-reader/app/src/ocr.ts` · `pure-llm.ts`<br>`dsh-app-paper-reader/app/src/layout-engine.ts`<br>`dsh-app-paper-reader/app/src/qa-prompt.ts`<br>`dsh-app-paper-reader/app/src/VisualQaSidebar.tsx`<br>`dsh-app-paper-reader/app/src/delegation.ts`<br>`dsh-app-paper-reader/app/handlers/add-paper.mjs` · `search-papers.mjs` |
| **语音陪练 / 面试官 / 演讲提词 / 向导式项目应用** | **`rehearsal-coach`**（「实战演练」，`dsh-app-rehearsal-coach`） | 项目中心 + 新建向导首屏、`DSHApp.stt.startAutoListen` 免手动自适应 VAD 连续语音对话 + TTS 静音防自激轮转、CUA PPT 翻页跟随、演后 GenUI 五维评分卡、悬浮提词条 | `dsh-app-rehearsal-coach/app/app.json`<br>`dsh-app-rehearsal-coach/app/src/coach-engine.ts`<br>`dsh-app-rehearsal-coach/app/src/components/VoiceCoachPanel.tsx`<br>`dsh-app-rehearsal-coach/app/src/components/NewProjectWizardModal.tsx`<br>`dsh-app-rehearsal-coach/app/src/components/GenuiScorecardBlock.tsx`<br>`dsh-app-rehearsal-coach/app/src/floating.tsx` |
| **自动化流程 / DAG 编排 / 定时巡检 / CSV 批处理** | **`flow-pilot`**（「智流」，`dsh-app-flow-pilot`） | `dsh-app-center-ui` `WorkflowDagCanvas` + `runWorkflowDag` 并行编排、自然语言一键生成流程、去黑话消费级文案、`DSHApp.schedule` 定时巡检、每行独立隔离会话的 CSV 批处理与失败行重试、悬浮接管条 | `dsh-app-flow-pilot/app/app.json`<br>`dsh-app-flow-pilot/app/src/runner.ts`<br>`dsh-app-flow-pilot/app/src/recipes.ts`<br>`dsh-app-flow-pilot/app/src/components/BatchTableEditor.tsx`<br>`dsh-app-flow-pilot/app/src/components/ScheduleSection.tsx`<br>`dsh-app-flow-pilot/app/src/floating.tsx`<br>`dsh-app-flow-pilot/app/handlers/list-workflows.mjs` |
| **截图 / 标注贴图 / 视觉快问 / 开放动作中枢** | **`snap-pilot`**（「智能截图」，`dsh-app-snap-pilot`） | `displayMode: "floating"` (`hasMainView: false`) + 声明式 `preCapture: "region" \| "screen"` 零闪屏截屏、高 DPI Canvas 标注/裁切/马赛克/贴图、`DSHApp.ocr` + 表格提取 CSV、开放截图动作协议 `DSHApp.screenshotActions`、临时 AI + 一键转存 DSH 主会话 | `dsh-app-snap-pilot/app/app.json`<br>`dsh-app-snap-pilot/app/src/SnapPilotApp.tsx`<br>`dsh-app-snap-pilot/app/src/annotation-engine.ts`<br>`dsh-app-snap-pilot/app/src/action-hub.ts`<br>`dsh-app-snap-pilot/app/src/vision-ai.ts`<br>`dsh-app-snap-pilot/app/src/ephemeral-store.ts`<br>`dsh-app-snap-pilot/app/src/floating.tsx` |
| **灵动岛 / 多态悬浮监控 / DSH 全局任务总控** | **`live-island`**（「执行悬浮窗」，`dsh-app-live-island`） | `displayMode: "floating"` 三态动态缩放（`compact` / `peek` 悬停暂停自动收起 / `expanded`）、`DSHApp.dsh.{listLiveSessions,promptSession,delegateSession,subscribeLiveSessions}`、越界自翻转浮层 `InBoundsPickers`、零双重描边浮窗样式 | `dsh-app-live-island/app/app.json`<br>`dsh-app-live-island/app/src/floating.tsx`<br>`dsh-app-live-island/app/src/use-live-sessions.ts`<br>`dsh-app-live-island/app/src/island-state.ts`<br>`dsh-app-live-island/app/src/components/InBoundsPickers.tsx`<br>`dsh-app-live-island/app/src/components/QuickComposer.tsx`<br>`dsh-app-live-island/app/ui/floating.css` |

---

## 2. 按通用技术主题速查对应样本

- **统一 `44px` 顶栏 & 侧栏/独立窗双态适配**：看任意主视图样本的 `app/src/main.tsx` + `app/ui/styles.css`（推荐 `dsh-app-knowledge-studio` 或 `dsh-app-flow-pilot`）。
- **声明式 `settings` + `DSHApp.settings`**：看 `dsh-app-live-island/app/app.json` + `dsh-app-live-island/app/src/settings.ts`。
- **接入「智能截图」开放动作栏（`uiContexts: ["screenshot"]`）**：看 `dsh-app-knowledge-studio/app/app.json`（`saveNote`）、`dsh-app-paper-reader/app/app.json`（`addPaper`）与 `dsh-app-flow-pilot/app/app.json`（`runWorkflow`）。
- **版本化 `<appDir>/data/*.json` 持久化**：看 `dsh-app-rehearsal-coach/app/src/storage.ts` 或 `dsh-app-flow-pilot/app/src/storage.ts`（新应用直接优先调用 `dsh-app-center-ui` `createVersionedAppStore`）。
- **GenUI 交互图表离线接入**：看 `dsh-app-knowledge-studio/app/src/components/GenuiVisualBlock.tsx` 或 `dsh-app-rehearsal-coach/app/src/components/GenuiScorecardBlock.tsx`。
