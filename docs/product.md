# 产品定义：APP 中心

## 一句话

APP 中心是 macOS DSH Desktop 的左侧栏插件，用来发现、创建、安装、打包和管理「依附 DSH 本体、能调用 DSH 全套能力（LLM、Agent、DeepSeek OCR/Search、免手动 VAD 语音、CUA、Schedule）、能通过 Skill 生态反向暴露能力、支持 **统一 `44px` 融合侧栏主视图**、**零双重描边 Helper 悬浮窗** 与 **零 TCC 独立 macOS `.app`**」的 **AI 原生 / Agentic 化 macOS APP**（同时支持无需 AI 的纯功能工具）。

## APP 是什么

已确认并已实现的核心属性：

- **四种展示形态（`displayMode`）**：
  - **`sidebar`（主视图应用默认）**：动态注册为 DSH 左侧栏入口，采用**唯一单行 `44px` 融合顶栏**（通过 `dsh-topbar-ready` 与 `--dsh-host-right-inset` 避让宿主右侧原位速改、悬浮窗、刷新、独立窗与设置图标，零双层顶栏）；构建（`npm run build`）后立即生效，无需等待 `.app` 打包。
  - **`floating`（纯悬浮工具，`hasMainView: false`）**：不占左侧栏，通过全局快捷键（支持声明式 `preCapture` 零闪屏预截屏）或 APP 中心秒开 Helper 桌面悬浮窗，适合截图工具、灵动执行监控窗与 Spotlight 胶囊。
  - **`app`**：通过 `scripts/package-app.mjs` 组装并 ad-hoc 签名到 `~/Applications/<Name>.app`（**零 TCC 权限声明**，重打包永不重复弹窗），支持独立窗口（自动适配 `--dsh-safe-top-left: 78px` / `--dsh-safe-top-right: 48px`）、主动拉起 DSH、菜单栏托盘与桌面小组件。
  - **`both`**：同时在 DSH 左侧栏提供即时主视图，并在 `~/Applications` 保留独立 `.app`。
- **单常驻 Helper 收敛系统权限（`DSH App Center Helper.app`）**：
  - 麦克风录音与**原生自适应 VAD 免手动连续语音监听**（400ms pre-roll + TTS 回声保护）、屏幕捕获、剪贴板/划词、集中式全局快捷键与非抢焦桌面悬浮窗统一收敛至 `~/.dsh/app-center/helper/DSH App Center Helper.app`（`LSUIElement = true`，仅 Helper 二进制变更时更新重签）。
- **单 Loop + 严格两层 AI 与标准化官方工具**：
  - **Tier 1 无状态工具任务**（翻译、摘要、标签、意图分类、单次 JSON）：严格调用直连 LLM API（`DSHApp.llm.complete` / `stream`，共享全局 FIFO 并发队列默认 `20` 与结构化 JSON 原生优先/静默回退/3 次自动纠偏，**零 DSH 会话创建**）。
  - **标准化 DeepSeek 官方工具**：内置 `DSHApp.ocr.recognize`（原生直通 PDF / DOC / DOCX / PPT / PPTX / 常见图片，免本地转换脚本）与 `DSHApp.search.web`（文本 / 文搜图 / 图搜图 + `ctx.web.search` 自动降级）。
  - **Tier 2 多轮交互对话与工具型 Agent**：统一采用**隐藏标签 DSH 会话**（`hidden: true` + `scopeKey`，常规 Q&A 用 `standard` preset，需工具/代码才用 `ptc`），自动从 DSH 主侧栏隐藏；重度研究/代码复现则通过 `DSHApp.dsh.delegateSession` 拉起**可见 DSH 主会话（`hidden: false`）**。
- **两层插件边界（APP Center 作为基建，仅独立发布的 APP 走 DSH 插件体系）**：
  - `dsh-app-center` 本体是纯基建插件，不与 DSH 官方内置 bundle 重复声明组件行，支持随时独立启停与卸载；
  - 7 款旗舰应用作为唯一源码真源独立维护于 `packages/apps/dsh-app-*`，分别作为独立 npm DSH 插件发布（`cordis.patch.yml` 仅声明自身单行 `app-<id>`，启用 `dsh-app-center` 基建后通过 `ctx.inject(['appCenter'])` 自动接入），支持随时一键卸载且不互锁，并采用 Git 双层 `upstream` + **3-Way AI 平滑升级**安全保留 `<appDir>/data/` 用户数据；
  - 本地自建或通过 GitHub / 压缩包 / 本地目录导入的 APP 仅由 APP 中心内部管理，不再自动写入 DSH 系统插件列表。
- **「积木架 + 示范样本」创作体系**：
  - 结合 `dsh-app-center-ui` 全套生产原语（`AppTopbar`、`AppSidebar`、`SidebarListItem`、`UiButton`、`UiBadge`、`UiSegmented`、`UiTabs`、`UiEmptyState`、`UiSectionHeader`、`UiRecommendationGrid`/`UiRecommendationCard` `list` vs `card`、`ChatComposer`、`AgentOutputView`、`UiSelect`/`UiSwitch`/`UiInput`、无上限 `ResizablePanel`、交互式 `WorkflowDagCanvas`、`createBridgeStreamTracker`、`createVersionedAppStore`、`initUnifiedTopbar` 与全局无边框细滚动条/克制动效）、声明式 `app.json` `settings` 与 7 大内置源码示范样本按需索引（主包仅打入轻量源码样本，不含 `ui/dist`），让 AI 快速交付高一致性、新手友好的生产级 APP。

## APP 中心负责什么（已实现）

- **原生 Agent 化主页（「顶部中枢输入框 + 已安装 / 发现」+ 沉浸式全宽对话工作区）**：
  - 主页顶部常驻居中 Hero 中枢输入框（`ChatComposer variant="hero"`，参考「随记」`HomeHub` 美学），作为调度/串联所有已安装 APP、修改现有 APP 与从零组装新 APP 的统一入口：输入 `@` 点名已安装 APP（附带上下文芯片），输入 `/` 唤起分组快捷指令，7 款旗舰示范样例源码路径默认注入中枢 Agent；普通/专业模式切换收敛在设置页。
  - 发送消息后无缝切入「沉浸式全宽对话工作区」（左侧可折叠 `SessionHistoryPanel` 历史会话侧栏，支持搜索、按日期分组、置顶、内联重命名与二次确认删除；所有中枢会话均设 `hidden: false`，与 DSH 左侧主会话栏双向同步可见）；点击返回即回到主页。
  - 下方提供「已安装」与「发现」双标签页：「已安装」展示冷静卡片（支持打开/呼出、`@` 快速点名、设置、编辑与对话修改）；「发现」展示 7 款官方旗舰应用（三层一键安装：优先 `pluginManager` 装官方 DSH 插件 → 回退 npm tarball → 本地离线回退；卡片同时带「二创」按钮将参考灵感一键填入顶部输入框）+ 精简「创意积木起点」卡片 + 「从外部导入（GitHub / npm / 压缩包 / 本地）」横幅入口。
  - 默认新建与 `init-app.mjs` 脚手架原生支持 **React + TSX + `dsh-app-center-ui` + `lucide-react`**（同时兼容纯 `.ts` 入口），构建脚本零等待优先解析插件本体与共享缓存（`~/.dsh/app-center/deps`）中的依赖。
- **Onboarding v4（`CURRENT_ONBOARDING_VERSION = 4`）**：
  - 首次进入或版本升级自动触发：支持默认/自定义复选框配置、对齐 60 秒 PTC 时间线展示、高保真 Better Ask 视觉预览、窄窗口粘性底栏，以及 Better PTC / Better Ask 运行时作用域热切换与官方 `@changfenhuang/dsh-genui` 说明。
- **7 款独立 NPM 旗舰应用（`packages/apps/dsh-app-*`，主包内置其源码示范样本）**：
  - **随记（`knowledge-studio`，v2.5.0）**：100% 原生 Obsidian Markdown Vault + TipTap 所见即所得编辑器、独立关系图谱页、统一 `ChatComposer`、单 Loop 入库 + `DSHApp.ocr` + headless `extractSource`/`saveNote`（接入截图栏「一键入随记」）、纯 TS `.docx`/`.pptx` 导出与 Helper 悬浮胶囊（`Alt+Space`）。
  - **论文阅读（`paper-reader`，v2.6.2）**：全屏书架 + 发现新论文、100% 纯直连 LLM 双语翻译（高分表格/公式无碰撞排布）、`DSHApp.ocr` 复杂版式/扫描件识别、双栏默认框选语义问答（增量上下文保 Prefix Cache）、`DSHApp.dsh.delegateSession` 深度研究委派与 `addPaper`（接入截图栏「识别论文入书架」）。
  - **执行悬浮窗（`live-island`，v1.2.2，`displayMode: "floating"`）**：三态灵动悬浮窗（`compact` / `peek` 悬停暂停 10 秒收起 / `expanded` 多会话 Timeline 任务树 + DSH 快捷指令栏，过滤构建会话）与 `Alt+Shift+I`。
  - **智能截图（`snap-pilot`，v1.3.2，`displayMode: "floating"`，`cuaPolicy: "allow_always"`）**：声明式 `preCapture` 零闪屏区域/全屏截屏、高 DPI Canvas 标注/裁切/马赛克/贴图、开放截图快捷动作栏、`DSHApp.ocr` + 表格提 CSV、临时 AI + 一键保存 DSH 主会话（`Alt+Shift+S` / `Alt+Shift+A`）。
  - **智流（`flow-pilot`，v1.2.2，`cuaPolicy: "allow_always"`）**：基于共享 `WorkflowDagCanvas` / `runWorkflowDag` 的去黑话流程编排、自然语言一句话生成步骤、定时巡检（`DSHApp.schedule`）、逐行隔离会话 CSV 批处理与悬浮接管条（`Alt+Shift+F`），接入截图栏 `runWorkflow`（「传给智流」）。
  - **实战演练（`rehearsal-coach`，v1.2.2，`cuaPolicy: "allow_always"`）**：项目中心 + 新建向导与入门示例，覆盖模拟面试、PPT/Keynote 演讲（CUA 实时翻页跟随）与汇报谈判；集成 **`DSHApp.stt.startAutoListen` 免手动连续 VAD 语音对话** + DSH 远程 TTS 防回声轮转、GenUI 五维评分卡与悬浮提词条（`Alt+Shift+R`）。
  - **听记（`audio-notes`，v1.0.0）**：支持拖入音视频（含 mp4/mov/mkv/webm 自动抽音轨）、麦克风录制、macOS 系统内录（CoreAudio Process Tap 免屏录权限，支持锁定单个应用，13.x 自动回退 ScreenCaptureKit）与双轨组合录制；边录边实时出字幕并区分「我 / 对方」，内置 5 场景要点纪要与待办、保原文精修可读版、时间戳溯源与跨录音 FTS5 全局 AI 提问、迷你录音悬浮胶囊（`Alt+Shift+T`）与一键存入随记。
- **4-Tab 应用详情、声明式设置与原生插件配置融合**：
  - 应用详情支持声明式 `settings`（及可选 `settingsEntry`）表单、Skill 化能力互通与 2 级树状白名单、单应用 CUA 权限直显切换（`始终允许 / 每次询问 / 拒绝`）与默认折叠的「专业详情」；在 DSH 原生插件配置槽位（`plugins.bundle.config` / `plugins.row.config`）提供直达设置入口。
- **外部多源安装、Creation Studio 与系统级全局快捷键**：
  - 支持 GitHub / npm / 压缩包（防 zip-slip）/ 本地目录两步预览安装；支持两层全局快捷键（系统通用 + 应用快捷键）、AI 一步编排与一体化 Spotlight 通用浮窗。

## 两种用户模式

| 模式 | 用户定位 | 对应预设 | 行为 |
|---|---|---|---|
| 普通用户（`ordinary`） | 不想关心技术细节 | `app-center-ordinary` | 默认采用预设 `native-shell` + 严格 TS 工程与 `sidebar` 统一 `44px` 主视图，由 DSH 静默决策技术细节与轻量依赖，通过精简 HTML 视觉原型确认体验 |
| 专业用户（`professional`） | 需要关心技术细节 | `app-center-professional` | 动手前先简明对齐目标范围、展示形态（`sidebar` / `floating` / `app` / `both`）、技术选型（预设外壳或自定义框架 + Bridge/CLI）、`capabilities`、`provides.actions` 与风险 |

- 模式**只影响 APP 中心新建/迭代 APP 时选用的预设与提示词**，不影响其他 DSH 会话；保存在 `localStorage` 键 `dsh-app-center.mode.v1` 并与 Host `state.json` 同步。

## 当前范围边界

- **已实现**：macOS（`darwin`）DSH Desktop `^0.4.0-rc.1` 完整链路、单一常驻 Helper（麦克风/自适应 VAD 自动监听/截屏/剪贴板/划词/全局热键/悬浮窗）与零 TCC 用户 `.app`、Skill 渐进式能力暴露（`dsh-app-<appId>` + `app_center_call`）、DeepSeek 官方 `DSHApp.ocr` / `DSHApp.search`、Bridge `GET/HEAD /v1/system/file` 多媒体 + HTTP `Range` 流式加载、声明式 `app.json` `settings` 与 `DSHApp.settings`、7 款独立 npm 应用插件与 Git 3-Way AI 平滑升级、统一 `44px` 融合顶栏、全套 `dsh-app-center-ui` 统一原语与 `@changfenhuang/dsh-genui` 集成、Onboarding v4、双语 UI（简体中文 / English）。
- **暂不包含**：Windows / Linux / 普通 Web 客户端、Developer ID 正式签名与 Apple 公证、在线公开商店索引、跨设备云同步。

## 名称与语言

- 中文显示名：**APP 中心**；英文：**App Center**。
- 包名 `dsh-app-center`；入口与主面板 id `app-center`。
- 界面跟随 DSH 语言提供简体中文与 English；文档使用简体中文。
