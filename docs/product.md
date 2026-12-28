# 产品定义：APP 中心

## 一句话

APP 中心是 macOS DSH Desktop 的左侧栏插件，用来发现、创建、安装、打包和管理「依附 DSH 本体、能调用 DSH 能力、支持 **DSH 侧栏融合主视图**、**统一 Helper 悬浮胶囊** 与 **独立零 TCC macOS `.app`**」的 **AI 原生 / Agentic 化 macOS APP**（同时支持无需 AI 能力的纯功能 / 工具型 macOS APP）。

## APP 是什么

已确认并已实现的核心属性：

- **三种展示形态（`displayMode`）**：
  - **`sidebar`（主视图应用默认）**：应用动态注册为 DSH 左侧栏入口，点击即在 DSH 主区以融合式 **34px 无边框极简顶栏 + 全幅嵌入式主视图**打开（顶栏支持原位 Quick-Edit 圈选速改、呼出悬浮胶囊、刷新、打开独立窗与设置）；构建（`npm run build`）后立即生效，无需等待 `.app` 打包。
  - **`app`**：通过 `scripts/package-app.mjs` 组装并 ad-hoc 签名到 `~/Applications/<Name>.app`（**零 TCC 权限声明**，不再包含单应用 `NSMicrophoneUsageDescription`，重打包永不重复弹窗），拥有独立图标、独立窗口、菜单栏托盘与桌面小组件；无主视图的纯托盘/纯小组件应用（`hasMainView: false`）固定使用此模式。
  - **`both`**：同时在 DSH 左侧栏提供即时主视图，并在 `~/Applications` 保留独立 `.app`。
- **单常驻 Helper 收敛系统权限（`DSH App Center Helper.app`）**：
  - 麦克风录音（`DSHApp.stt.record*`）、全局快捷键与非抢焦桌面悬浮胶囊（`DSHApp.floating.*`）统一收敛至 `~/.dsh/app-center/helper/DSH App Center Helper.app`（`LSUIElement = true`，仅在 Helper 二进制哈希变更时才重签，用户 APP 重建从不触发 TCC 复授权）。
- **严格两层 AI 与会话架构（零污染 + 全局并发与 JSON 稳健保障）**：
  - **无状态工具型任务**（翻译、自动摘要、自动标签、意图分类、信息提取、单次结构化输出）：严格调用纯直连 LLM API（`DSHApp.llm.complete` / `stream`，按主/辅双角色路由，**零 DSH 会话创建**）；所有 APP 共享全局 FIFO 并发队列（默认最大并发 `20`，可在设置中心 1–100 调节），且结构化 JSON 请求自动优先原生 `responseFormat`、不支持时静默回退提示词模式并最多自动纠偏重试 3 次。
  - **多轮交互对话与工具型 Agent 任务**：统一采用 **隐藏标签 DSH 会话**（`hidden: true` + `scopeKey`），自动从 DSH 主对话侧栏隐藏，同时在应用内通过 `AgentOutputView` 历史抽屉持久化查看、切换与删除，跨重载与多形态无缝衔接。
- **官方 `@changfenhuang/dsh-genui` 交互式可视化生态**：在 `cordis.patch.yml` 挂载官方 GenUI 插件（`{ id: genui, name: '@changfenhuang/dsh-genui' }`），为 DSH 主对话提供原生交互式图表/Mermaid/3D 视图，并通过 Bridge `/sdk/genui-assets/` 与 `@changfenhuang/dsh-genui/embed`（`GenuiBlock` + ```` ```dsh-ui ```` 围栏）为 APP 内部提供零 CDN 离线渲染。
- **默认通用原生外壳 + 开放自定义形态**：
  - 默认形态：预编译 Swift/AppKit + WKWebView 外壳（`native/bin/dsh-app-shell`），与 DSH 侧栏嵌入 iframe 及 Helper 悬浮胶囊共享 `window.DSHApp` SDK 与组件包（`@deepseek-ai/dsh-app-ui` / `/sdk/dsh-ui.*`）。
  - 自定义形态：专业用户可在 `app.json` 中声明 `runtime.type: "custom"`，自选 SwiftUI / Tauri / Electron / Python 等框架，经语言无关 Bridge API 或 `sdk/dsh-app-cli.mjs` 接入 DSH。

## APP 中心负责什么（已实现）

- **左侧栏统一管理 + 动态融合式应用槽位**：APP 中心注册为 `sidebar.panellist`（`id: 'app-center'`）与主面板（`main: app-center`）；启用了 `sidebar` 或 `both` 且拥有主视图的 APP 动态挂载侧栏图标入口（`app-center-app:<appId>`）与融合式 34px 顶栏 `EmbeddedAppView`（自带原位 `QuickEditOverlay` 圈选速改与可自由拖拽调整宽度的右侧滑出构建流抽屉）。
- **版本化可视化引导（`CURRENT_ONBOARDING_VERSION = 3`）**：
  - 首次进入或插件引导版本升级时自动触发（升级时预填旧配置），也可在设置中心随时重开。
  - 可视化向导：① 选择普通/专业协作模式；② 直观配置 **Better PTC**（默认 `app-center-only`）与 **Better Ask**（默认 `app-center-only`）的运行时生效范围（热切换免重启），并展示已预装的官方 **GenUI（`@changfenhuang/dsh-genui`）** 交互式图表能力说明。
- **内置 6 款精品旗舰应用（`builtin-apps/`）**：
  - 首页推荐区提供 6 款应用的定制微缩预览、一键安装与无损版本升级（保留用户 `vault/`、`library/`、`data/`），默认 `sidebar` 即装即用：
    - **随记（`knowledge-studio`，v2.2.0）**：100% 原生 Obsidian Markdown Vault（支持直接打开/切换本机任意现有 Obsidian 文件夹，零 `.obsidian/` 侵入）、主页万能输入与交互式关系图谱、可拖拽分栏、GenUI 交互图表、纯 TS `.docx`/`.pptx` 导出与 Helper 悬浮胶囊（`Alt+Space`），并对外暴露 `searchNotes`、`openNote` 与支持截图快存的 `saveNote`（「一键入随记」）。
    - **论文阅读（`paper-reader`，v2.4.0）**：全屏论文书架 + Hugging Face / arXiv 新论文发现、100% 严格纯直连 LLM 保留排版双语翻译（表格/复杂公式高分保真与防重叠排布）、双侧默认「框选」语义问答、「交给 DSH 复现/研究」委派工作流及支持截图入书架的 `addPaper`（「识别论文入书架」）。
    - **执行悬浮窗（`live-island`，v1.0.0）**：DSH 桌面三态灵动悬浮窗（`compact` 进度环胶囊 / `peek` 节点推进自动弹出、悬停暂停 10 秒自动收起 / `expanded` 多会话 Timeline 任务树全景 + DSH 同款快捷指令栏，支持直接新建可见 DSH 主会话或对运行中会话插话/排队）与侧栏总控台（`Alt+Shift+I`）。
    - **智能截图（`snap-pilot`，v1.0.0，`displayMode: "floating"`，默认 `cuaPolicy: "allow_always"`）**：支持声明式 `preCapture` 零闪屏直达区域/全屏截图、高 DPI Canvas 标注/裁切/马赛克打码与置顶贴图模式；截图页直达开放式跨插件/APP 快捷动作栏（动态接入「随记」「论文阅读」「智流」与宿主插件注册的动作）以及 OCR、表格提 CSV、视觉翻译、飞书任务整理、CUA 按图续做与一句话指令（`Alt+Shift+S` / `Alt+Shift+A`）。
    - **智流（`flow-pilot`，v1.0.0，默认 `cuaPolicy: "allow_always"`）**：基于共享 `@deepseek-ai/dsh-app-ui` DAG 引擎的可视化并行步骤编排（`cua` / `agent` / `app-action` / `confirm` 人工确认断点）与纯 LLM 一句话生成流程，内置开箱配方，支持 DSH 定时巡检、CSV 逐行批处理（失败行一键重试）与运行中悬浮接管条（`Alt+Shift+F`），并接入截图快捷动作栏（`runWorkflow`「传给智流」）。
    - **实战演练（`rehearsal-coach`，v1.0.0，默认 `cuaPolicy: "allow_always"`）**：覆盖模拟面试、PPT/Keynote 演讲彩排（支持 CUA 实时跟随翻页计时与按页追问）与高难度汇报/英语谈判，结合 Helper 零弹窗语音与 DSH 远程 TTS 即时打断、演后 GenUI 五维评分卡与一键存入随记，配套全屏演讲悬浮提词条（`Alt+Shift+R`）。
- **外部 APP 多源安装（`InstallAppModal`）**：支持 **GitHub**、**npm**、**本地压缩包**（`.zip` / `.tar.gz` / `.tgz`，严格防 zip-slip）与 **本地文件夹** 两步预览安装及更新检查。
- **极速 Creation Studio 与原位速改**：采用 **Fast-Track 智能闸门** 与预置 TS + Git 草稿工程，统一由 `@deepseek-ai/dsh-app-ui` 的 `AgentOutputView` 驱动构建流，默认关闭耗时自动校验（`skipSelfVerify` 默认开启）。
- **独立设置中心**：集中管理协作模式、**全局 APP 模型与 API 并发配置**（主模型默认 `DeepSeek Flash · High`、辅助模型默认 `DeepSeek Flash · Low`、**全局 API 最大并发数默认 `20`** 含实时队列状态与恢复默认）、**权限与 Helper 状态**（安装/启动 Helper、麦克风/辅助功能状态）、**集中式全局快捷键管理**（按键录制、启用/禁用与冲突警告）、**插件能力范围**（Better PTC / Better Ask 作用域开关 + 官方 `@changfenhuang/dsh-genui` 状态说明）、重开引导、远程 STT/TTS 一键同步、默认 `cua` 策略、自动排障与目录直达。
- **高风险权限内联审批与单应用 CUA 策略配置**：凡声明 `capabilities.cua === true` 的应用，应用详情页「跨应用与 DSH 权限」主区域直接提供消费级 **桌面控制权限 (CUA)** 三态配置（`始终允许` / `每次询问` / `拒绝`，实时持久化至 `app.json` `permissions.cuaPolicy`）；当策略为 `ask` 且 APP 请求桌面自动化时，在 APP 中心顶部横幅或独立原生审批浮窗弹出审批卡片（允许一次 / 始终允许 / 拒绝，60 秒超时）。

## 两种用户模式

| 模式 | 用户定位 | 对应预设 | 行为 |
|---|---|---|---|
| 普通用户（`ordinary`） | 不想关心技术细节 | `app-center-ordinary` | 默认采用预设 `native-shell` + 严格 TS 工程与 `sidebar` 即时主视图，由 DSH 静默决策技术细节与轻量依赖，通过精简 HTML 视觉原型确认体验 |
| 专业用户（`professional`） | 需要关心技术细节 | `app-center-professional` | 动手前先简明对齐目标范围、展示形态（`sidebar` / `app` / `both`）、技术选型（预设外壳或自定义框架 + Bridge/CLI）、`capabilities` 与风险；必要时通过 HTML 原型确认 |

- 模式**只影响 APP 中心新建/迭代 APP 时选用的预设与提示词**，不影响其他 DSH 会话。
- 客户端保存在 `localStorage` 键 `dsh-app-center.mode.v1`，并与 Host `state.json` 同步；可在设置中心或引导向导中随时切换。

## 当前范围边界

- **已实现**：macOS（`darwin`）DSH Desktop 插件完整链路、单一常驻 Helper 与零 TCC 用户 `.app`、集中全局快捷键（含声明式 `preCapture`）与 Helper 悬浮胶囊、可复用 UI 包 `@deepseek-ai/dsh-app-ui`（含可拖拽分栏 `ResizablePanel` 与共享 `WorkflowDagCanvas` / `runWorkflowDag` DAG 编排底座）与官方 `@changfenhuang/dsh-genui` 交互图表集成、严格两层 AI 分流（纯直连 LLM vs 隐藏标签会话）、屏幕捕获/剪贴板与开放截图快捷动作协议、实时多会话 Timeline 总控与快捷指令、4 种展示形态（含纯悬浮 `floating`）与融合式 34px 侧栏原位速改、应用详情 CUA 权限直显配置、外部多源安装与更新、内置 6 款旗舰应用（随记、论文阅读、执行悬浮窗、智能截图、智流、实战演练）、Onboarding v3 与动态作用域控制、双语 UI（简体中文 / English）。
- **暂不包含**：Windows / Linux / 普通 Web 客户端、Developer ID 正式签名与 Apple 公证、在线公开商店索引、跨设备云同步。

## 名称与语言

- 中文显示名：**APP 中心**；英文：**App Center**。
- 包名 `dsh-app-center`；入口与主面板 id `app-center`。
- 界面跟随 DSH 语言提供简体中文与 English；文档使用简体中文。
