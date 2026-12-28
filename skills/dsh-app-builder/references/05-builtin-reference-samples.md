# 内置 6 大示范样本按需索引 (`05-builtin-reference-samples.md`)

`<pluginRoot>/builtin-apps/` 内置了 6 款经过生产打磨的旗舰 APP。**创建相似形态的新 APP 时，不要凭空从零摸索——先根据下表定位最贴近的示范样本，再按需精准读取对应 1–3 个源码文件参考其架构与交互！**

> 路径提示：`<pluginRoot>` 即当前 `dsh-app-center` 插件根目录（可通过 `DSH_APP_CENTER_PLUGIN_ROOT` 或已知插件路径定位）。**严禁**在用户新建 APP 的代码里 `import` 插件宿主源码（`../../src/`），只借鉴模式并引用 `@deepseek-ai/dsh-app-ui` / `window.DSHApp`！

---

## 1. 场景 → 示范样本快速路由表

| 你要做的 APP 类型 | 首选参考样本 | 核心借鉴点 | 推荐按需读取的文件（相对 `<pluginRoot>/builtin-apps/`） |
|---|---|---|---|
| **知识库 / 笔记 / 本地 Markdown 工作台 / 文档导出** | **`knowledge-studio`**（「随记」） | 原生 Obsidian Markdown Vault、TipTap 所见即所得编辑器、统一 `ChatComposer`、单 Loop 入库 + `DSHApp.ocr` + headless `extractSource`/`saveNote`、双模式能力暴露、悬浮胶囊跨窗同步 | `knowledge-studio/app.json`<br>`knowledge-studio/src/ingest.ts`<br>`knowledge-studio/src/vault.ts`<br>`knowledge-studio/src/components/TipTapMarkdownEditor.tsx`<br>`knowledge-studio/src/components/RightAgentPane.tsx`<br>`knowledge-studio/src/floating.tsx`<br>`knowledge-studio/handlers/extract-source.mjs` · `save-note.mjs` · `search-notes.mjs` |
| **PDF / 论文 / 双栏对照阅读 / 深度研究委派** | **`paper-reader`**（「论文阅读」） | 全屏书架 + 发现流、100% 纯直连 LLM 双语翻译与无碰撞排布、`DSHApp.ocr` 扫描件/复杂版式识别、双栏语义框选、增量上下文 Q&A（`standard` preset 保 Prefix Cache）、`DSHApp.dsh.delegateSession` 委派研究 + 跳转卡、`exposeToSelfRuntime` 专属小工具 | `paper-reader/app.json`<br>`paper-reader/src/ocr.ts` · `pure-llm.ts`<br>`paper-reader/src/layout-engine.ts`<br>`paper-reader/src/qa-prompt.ts`<br>`paper-reader/src/VisualQaSidebar.tsx`<br>`paper-reader/src/delegation.ts`<br>`paper-reader/handlers/add-paper.mjs` · `search-papers.mjs` |
| **语音陪练 / 面试官 / 演讲提词 / 向导式项目应用** | **`rehearsal-coach`**（「实战演练」） | 项目中心 + 新建向导首屏、`DSHApp.stt.startAutoListen` 免手动自适应 VAD 连续语音对话 + TTS 静音防自激轮转、CUA PPT 翻页跟随、演后 GenUI 五维评分卡、悬浮提词条 | `rehearsal-coach/app.json`<br>`rehearsal-coach/src/coach-engine.ts`<br>`rehearsal-coach/src/components/VoiceCoachPanel.tsx`<br>`rehearsal-coach/src/components/NewProjectWizardModal.tsx`<br>`rehearsal-coach/src/components/GenuiScorecardBlock.tsx`<br>`rehearsal-coach/src/floating.tsx` |
| **自动化流程 / DAG 编排 / 定时巡检 / CSV 批处理** | **`flow-pilot`**（「智流」） | `@deepseek-ai/dsh-app-ui` `WorkflowDagCanvas` + `runWorkflowDag` 并行编排、自然语言一键生成流程、去黑话消费级文案、`DSHApp.schedule` 定时巡检、每行独立隔离会话的 CSV 批处理与失败行重试、悬浮接管条 | `flow-pilot/app.json`<br>`flow-pilot/src/runner.ts`<br>`flow-pilot/src/recipes.ts`<br>`flow-pilot/src/components/BatchTableEditor.tsx`<br>`flow-pilot/src/components/ScheduleSection.tsx`<br>`flow-pilot/src/floating.tsx`<br>`flow-pilot/handlers/list-workflows.mjs` |
| **截图 / 标注贴图 / 视觉快问 / 开放动作中枢** | **`snap-pilot`**（「智能截图」） | `displayMode: "floating"` (`hasMainView: false`) + 声明式 `preCapture: "region" \| "screen"` 零闪屏截屏、高 DPI Canvas 标注/裁切/马赛克/贴图、`DSHApp.ocr` + 表格提取 CSV、开放截图动作协议 `DSHApp.screenshotActions`、临时 AI + 一键转存 DSH 主会话 | `snap-pilot/app.json`<br>`snap-pilot/src/SnapPilotApp.tsx`<br>`snap-pilot/src/annotation-engine.ts`<br>`snap-pilot/src/action-hub.ts`<br>`snap-pilot/src/vision-ai.ts`<br>`snap-pilot/src/ephemeral-store.ts`<br>`snap-pilot/src/floating.tsx` |
| **灵动岛 / 多态悬浮监控 / DSH 全局任务总控** | **`live-island`**（「执行悬浮窗」） | `displayMode: "floating"` 三态动态缩放（`compact` / `peek` 悬停暂停自动收起 / `expanded`）、`DSHApp.dsh.{listLiveSessions,promptSession,delegateSession,subscribeLiveSessions}`、越界自翻转浮层 `InBoundsPickers`、零双重描边浮窗样式 | `live-island/app.json`<br>`live-island/src/floating.tsx`<br>`live-island/src/use-live-sessions.ts`<br>`live-island/src/island-state.ts`<br>`live-island/src/components/InBoundsPickers.tsx`<br>`live-island/src/components/QuickComposer.tsx`<br>`live-island/ui/floating.css` |

---

## 2. 按通用技术主题速查对应样本

- **统一 `44px` 顶栏 & 侧栏/独立窗双态适配**：看任意主视图样本的 `src/main.tsx` + `ui/styles.css`（推荐 `knowledge-studio` 或 `flow-pilot`）。
- **声明式 `settings` + `DSHApp.settings`**：看 `live-island/app.json` + `live-island/src/settings.ts`。
- **接入「智能截图」开放动作栏（`uiContexts: ["screenshot"]`）**：看 `knowledge-studio/app.json`（`saveNote`）、`paper-reader/app.json`（`addPaper`）与 `flow-pilot/app.json`（`runWorkflow`）。
- **版本化 `<appDir>/data/*.json` 持久化**：看 `rehearsal-coach/src/storage.ts` 或 `flow-pilot/src/storage.ts`（新应用直接优先调用 `@deepseek-ai/dsh-app-ui` `createVersionedAppStore`）。
- **GenUI 交互图表离线接入**：看 `knowledge-studio/src/components/GenuiVisualBlock.tsx` 或 `rehearsal-coach/src/components/GenuiScorecardBlock.tsx`。
