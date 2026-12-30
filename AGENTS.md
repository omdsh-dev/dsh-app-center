# AGENTS.md — dsh-app-center

这是在这个仓库里工作的 agent 的项目指令。先读完本文件，再读 [docs/README.md](docs/README.md)。

## 项目是什么

**APP 中心**是一个仅限 macOS 的 DSH Desktop 插件，用于发现、创建、安装、打包和管理「依附 DSH 本体、能调用 DSH 全套能力、也能通过 Skill 生态向 DSH 反向暴露能力、支持 **统一 `44px` 融合侧栏主视图**、**零双重描边 Helper 悬浮窗** 与 **零 TCC 独立 macOS `.app`**」的 macOS APP。

当前主线已完成的核心升级（v0.10.0+）：
1. **原生 Cordis 4.3 + Typert 5 域服务架构（全面对齐 DSH `^0.4.0-rc.1`）**：`src/host/services.ts` 提供 5 个领域 `TypertRemoteService`（`appCenterApps` 含声明式设置与双层 `upstream` 3-Way AI 平滑升级、`appCenterBuilds`、`appCenterHelper`、`appCenterSettings` 含 `@Remote({ mode: 'stream' }) watchEvents` 实时推送流并绑定 Cordis 4.3 `fiber.signal`，以及统一插件能力出口 **`appCenterCapabilities`**）与聚合门面 `ctx.appCenter`（含 `registerScreenshotAction` 扩展点、启动异步任务绑定 `ctx.fiber.signal` + 独立 `AbortController` 避免 `fiber.task()` 与 `runtime.dispose()` 卸载自锁，强类型 `ctx.invocation`/`ctx.typert`，Client 全面使用冒号关联服务键 `remote:<namespace>`）；`package.json` 导出 `.`、`./client`、`./app-plugin`、`./app-plugin-client`、`./typert`、`./remote`、`./types`；所有写操作远程调用强制校验 `owner` 主体；配套子模块 `packages/dsh-better-ptc`（`0.4.0`）与 `packages/dsh-better-ask-user`（`0.5.0`，含 `watchTimeout`/`autoReject`）同步完成升级。
2. **Skill 渐进式能力暴露、统一能力治理与 DSH 深度研究委派**：`src/host/app-capabilities.ts` + `src/shared/json-schema-zod.ts` 以 `appCenterCapabilities/*` 统一暴露并治理所有 `provides.actions`（含 `title?`、`uiContexts?: Array<'screenshot' | 'file' | 'text'>`、`screenshotMeta?` 与三向开关 `allowOtherApps` [默认 `true`] / `allowDsh` [默认 `false`] / `allowPlugins` [默认 `true`]，持久化于 `state.json` `appCapabilityPolicies` overlay）：
   - **动态 Skill + 单一通用工具（零全局工具膨胀）**：通过 `ctx.skills.registerProvider`（`dsh-app-center-apps`）为每个开启 `allowDsh` 或 `allowOtherApps` 的 APP 动态暴露轻量 Skill **`dsh-app-<appId>`**，搭配唯一通用工具 **`app_center_call({ appId, action, input })`** 按策略执行（取代每动作全局 `app_<appId>__<action>` 工具膨胀）；极少数应用内部高频小工具支持 `exposeToSelfRuntime: true` + `runtimeToolName`（带 `selfRuntimeToolsCache` 修复 PTC `run_code` 身份）；
   - Bridge `GET /v1/capabilities` 与 `POST /v1/capabilities/:appId/:action` 强制校验目标 `allowOtherApps` 与调用方 2 级白名单（同应用自调用豁免）；
   - `allowDshDelegation`（默认 `true`）支撑 DSH 深度研究委派与实时多会话管控：Bridge `POST /v1/dsh/{delegate-session,open-session,prompt-session}`、`GET /v1/dsh/{delegated-sessions,live-sessions}`（`delegate-session` 创建**可见主会话 `hidden: false`**，绝不进入 `listHiddenSessionIds()`；WS 250ms 防抖推送 `dsh:timeline-update`）、作用域隔离工具 `delegate_to_dsh`、SDK `DSHApp.dsh.*` 与 `DSHUI.renderDelegationCard`；
   - **屏幕捕获/剪贴板与开放截图快捷动作协议**：Bridge `POST /v1/capture/screen`（安全落盘 `<appDir>/data/captures/`）、`GET /v1/capture/clipboard`、`GET/POST /v1/screenshot-actions/*`，融合宿主插件与声明 `uiContexts: ["screenshot"]` 的 APP 能力；
   - 执行层保留 `headless`（隔离 Node 子进程，stdin/stdout JSON，写盘首选，严禁 `import()` 用户脚本）与 `ui-rpc`（Bridge WS `capability:invoke`/`capability:result` + `wakeMode` 自动唤醒）。
3. **DeepSeek 官方工具 API 与 Helper 原生自适应 VAD 免手动语音**：
   - `src/host/deepseek-api.ts` + Bridge `POST /v1/ocr` / `POST /v1/search` + SDK **`DSHApp.ocr.recognize`**（直通 PDF/DOC/DOCX/PPT/PPTX/图片，支持 `text_recognition` / `rich_layout_recognition`，免本地 PDF 转换）与 **`DSHApp.search.web`**（`text` / `text_to_image` / `image_to_image`，`text` 模式自动降级 `ctx.web.search`）。
   - `native/AppCenterHelper.swift` `MicCaptureManager` 新增持续自适应噪声基线 VAD + 400ms pre-roll 缓冲，Bridge 新增 `POST /v1/stt/auto-listen/{start,pause,resume,stop}` 与 WS `stt:auto-listen` 广播，SDK 提供 **`DSHApp.stt.{startAutoListen,pauseAutoListen,resumeAutoListen,stopAutoListen,onAutoListenEvent}`**（支持 TTS 期间 pause/resume 防回声与可选耳机 `bargeIn`）。
4. **原生 Agent 化主页（Hero Omnibox + 已安装/发现 Tab + 全宽中枢工作区）、统一 `44px` 顶栏、声明式设置与独立 npm 应用插件**：
   - Client 通过 `ctx.remote.$mount(TYPERT_REMOTE)` 挂载 5 域服务并监听 `watchEvents` 流；主页顶部常驻居中 Hero 中枢输入框（`ChatComposer variant="hero"`，支持 `@` 点名已安装 APP、`/` 分组快捷指令与默认注入 6 款旗舰示范源码路径；普通/专业模式收纳至设置页），下方提供「已安装」与「发现」（6 款官方旗舰三层一键安装 + 二创入口 + 创意积木起点 + 外部导入）双 Tab，发消息即无缝切入沉浸式全宽中枢工作区（左侧可折叠 `SessionHistoryPanel`，会话 `hidden: false` 与 DSH 主侧栏双向同步，完成后自动刷新应用列表与侧栏槽位）；Onboarding 升级为 **v4**（`CURRENT_ONBOARDING_VERSION = 4`）；UI 图标统一迁移至 `lucide-react`；
   - **两层插件边界（APP Center 为基建，仅独立发布的 APP 走 DSH 插件体系）**：`dsh-app-center` 本体作为纯基建，其 `cordis.patch.yml` 不再重复 `insert` 官方内置 bundle 行（`timeline-experimental` / STT / TTS，语音默认 provider 改为顶层纯配置覆写 + `voice-setup.ts` 运行时同步）；6 款旗舰应用（`packages/apps/dsh-app-*`）及未来独立发布的第三方 `dsh-app-*` 插件的 `cordis.patch.yml` **仅声明自身唯一一行**（`id: app-<id>` / `name: dsh-app-<id>`），绝不重复插入 `app-center` 或底座组件，彻底消除 DSH `bundle-in-use` 卸载互锁；本地新建/导入（GitHub、压缩包、本地目录）APP 仅由 APP 中心 `AppRegistry` 内部管理，不自动注册进 DSH `pluginManager`；
   - 4 种展示形态（`sidebar` / `floating` / `app` / `both`）：侧栏与独立 `.app` 统一单行 **`44px` 顶栏**（`initUnifiedTopbar` + `--dsh-host-right-inset` / `--dsh-safe-top-left: 78px` / `--dsh-safe-top-right: 48px`，零双层顶栏）；支持 `app.json` 声明式 `settings` + 可选 `settingsEntry` + `DSHApp.settings.*`（Bridge `GET/PATCH /v1/settings`）与 DSH 原生 `plugins.bundle.config` / `plugins.row.config` 融合（`plugins.bundle.config` 仅面向独立发布的 DSH 插件 APP）；6 款旗舰应用以 `packages/apps/dsh-app-*` 作为唯一源码真源独立打包发布为 npm DSH 插件（通过 `.github/workflows/release-packages.yml` 按 `<pkg>@<version>` tag 独立发版），支持 Git 双层 `upstream` 3-Way AI 平滑升级。
5. **「积木架 + 示范样本」创作知识体系、React/TSX 零等待脚手架与 `dsh-app-center-ui` 共享积木库**：
   - `packages/dsh-app-ui`（npm 包名 `dsh-app-center-ui`）完整提供 `ChatComposer`、`AgentOutputView`（内置 Quote-to-Chat 与 GenUI）、`SessionHistoryPanel`、`CompactChatDock`、`QuickEditOverlay`、无上限 `ResizablePanel`（默认 `280px`/`440px`）、`UiSelect`/`UiSwitch`/`UiInput`/`UiNumberInput`、`WorkflowDagCanvas`/`runWorkflowDag`、**`createBridgeStreamTracker`**、**`createVersionedAppStore` + `scopedStorageKey`** 与 **`initUnifiedTopbar`**；官方 `@changfenhuang/dsh-genui` 挂载于 `cordis.patch.yml`（`id: app-center-genui`）。
   - `templates/app/`、`skills/dsh-app-builder/{SKILL.md,references/01~05,scripts/init-app.mjs}` 与 `prompts/*.md` 预置开箱即用的 **React + TSX + `dsh-app-center-ui` + `lucide-react` 零等待脚手架**（自动优先解析插件本体与共享缓存依赖，兼容 `.ts`/`.tsx`），沉淀全套单 Loop AI 铁律、新手友好冷静首屏、浮窗零双重描边与 6 大示范样本精确文件索引及跨 APP 能力速查表（`05-builtin-reference-samples.md`，指向 `packages/apps/dsh-app-<id>/app/`，主包仅打包其源码样本、不含 `ui/dist`）。
6. **单一常驻 Helper、零 TCC 用户 `.app` 与两层快捷键**：`native/AppCenterHelper.swift`（`native/bin/dsh-app-helper` + `.sha256`）与 `src/host/helper-manager.ts` 管理唯一常驻 `~/.dsh/app-center/helper/DSH App Center Helper.app`（`LSUIElement = true`）；用户 `.app` `Info.plist` 严禁包含 `NSMicrophoneUsageDescription`（`npm run check` 静态守护）。
7. **6 款独立 NPM 旗舰应用（唯一源码真源：`packages/apps/dsh-app-*`）**：
   - `dsh-app-knowledge-studio`（「随记」v2.5.0）：原生 Obsidian Vault + TipTap（静默防抖保存）+ 独立图谱页 + 保原文入库（100% 完整 MD + `attachments/` 原件保留 + 3,000 字/`maxTokens: 300` 打标护栏 + `IngestQueueCard` 分步进度）+ `DSHApp.ocr`/headless `extractSource` & `saveNote` + `.docx`/`.pptx` + 悬浮胶囊 + `searchNotes`/`openNote`/`saveNote`；
   - `dsh-app-paper-reader`（「论文阅读」v2.6.2）：书架 + 纯直连翻译 + `DSHApp.ocr` + 双栏框选语义问答（增量上下文保 Prefix Cache）+ DSH 委派研究 + `addPaper`；
   - `dsh-app-live-island`（「执行悬浮窗」v1.2.2，`displayMode: "floating"`）：三态灵动悬浮窗 + 多会话 Timeline 任务树 + DSH 快捷指令栏；
   - `dsh-app-snap-pilot`（「智能截图」v1.3.2，`displayMode: "floating"`，`cuaPolicy: "allow_always"`）：声明式 `preCapture` 零闪屏区域锚定截屏 + Canvas 标注多贴图 + Apple Vision → DeepSeek 两阶段 OCR + 开放截图快捷动作栏 + 临时 AI 转存 DSH 主会话；
   - `dsh-app-flow-pilot`（「智流」v1.2.2，`cuaPolicy: "allow_always"`）：共享 `WorkflowDagCanvas` / `runWorkflowDag` 去黑话编排 + 定时巡检 + 逐行隔离批处理 + 悬浮接管条；
   - `dsh-app-rehearsal-coach`（「实战演练」v1.2.2，`cuaPolicy: "allow_always"`）：向导式项目 + `DSHApp.stt.startAutoListen` 免手动 VAD 连续语音 + TTS 防回声轮转 + GenUI 五维评分卡 + 悬浮提词条。

## 先读什么

- 产品定义与已确认决定：`docs/product.md`
- 架构实现、Cordis 4.3 + Typert 5 域服务、Skill 能力暴露、OCR/Search/Auto-VAD 与 Bridge 协议：`docs/architecture.md`
- APP 目录、`app.json` v2（含 `provides.actions` 与 `settings`）、统一 `44px` 顶栏、双二进制编译与 SDK/CLI：`docs/app-format.md`
- 完成项、后续路线图与未决问题：`docs/roadmap.md`
- 精简模式提示词与创作知识体系：`prompts/ordinary-user.md`、`prompts/professional-user.md`、`skills/dsh-app-builder/SKILL.md`
- 共享契约与 Typert 定义：`src/shared/types.ts`、`src/shared/schemas.ts`、`src/shared/typert.ts`

文档用简体中文写；界面文案同时提供简体中文和 English，统一通过 `src/client/locale.ts`（并同步 `locale/zh.json`、`locale/en.json`）读取。

## 必须保留的约定

- **仅 macOS、仅 DSH Desktop。** `package.json` 的 `dsh.bundle.platforms` 必须是 `["darwin"]`；Host 在 `process.platform !== 'darwin'` 时直接返回；客户端在 `document.documentElement.dataset.platform !== 'darwin'` 时不注册入口。
- **零 TCC 用户 `.app` 铁律**：用户打包的 `.app` `Info.plist` **严禁**添加 `NSMicrophoneUsageDescription` 或在 `dsh-app-shell` 放开 WebView 媒体采集权限；所有系统麦克风录音、自适应 VAD 自动监听、全局快捷键与悬浮窗统一走单一常驻 `DSH App Center Helper.app`。
- **原生 Typert 与隔离执行铁律**：禁止回退引入旧 `/app-center` Connection RPC 通道、3 秒轮询或 `window.CustomEvent` 事件总线；所有写操作 `@Remote` 端点在远程调用时必须校验 `owner` 主体；Per-APP `headless` 能力脚本严禁 `import()` 进 Host 进程，必须在 `realpath` 围栏内的隔离 Node 子进程中执行。
- **单 Loop + 严格两层 AI 分流、保原文入库、Token 护栏与委派主会话铁律**：
  - 无状态任务必须严格调用 `DSHApp.llm.complete/stream`（零会话创建，严禁降级 `createSession`）；辅助打标/分类/元信息等调用必须截断输入（首尾采样 ≤ 3,000 字）并显式设 `maxTokens`（300–450），无需调用时跳过（0 费用）；文档/图片识别优先 `DSHApp.ocr.recognize`；联网搜索用 `DSHApp.search.web`。
  - 知识/笔记类入库必须 100% 保留转换后的 Markdown 原文（AI 摘要仅放 metadata/frontmatter），非 MD 原件存 `attachments/` 并关联；后台 `headless` 入库脚本只向 Agent 返回短回执与首尾摘录（严禁灌全文进上下文）。
  - 应用内多轮交互（常规 Q&A 用 `preset: 'standard'`，工具/代码才用 `'ptc'`）使用 `hidden: true` 隐藏标签会话并经 `appCenterBuilds/listHiddenSessionIds` 过滤于 DSH 主侧栏之外；严禁在能力处理器内嵌套第二个 Agent Loop。
  - 经 `POST /v1/dsh/delegate-session` / `delegate_to_dsh` 委派的重度研究/复现任务创建**可见 DSH 主会话（`hidden: false`、`delegated: true`）**，绝不进入 `listHiddenSessionIds()`。
- **Skill 化能力暴露与动态侧栏**：APP 能力统一通过动态 Skill `dsh-app-<appId>` + 单一通用工具 `app_center_call` 渐进暴露，禁止退回每动作全局工具注册；仅当应用 `hasMainView !== false` 且 `displayMode` 为 `'sidebar'` 或 `'both'` 时，才动态注册侧栏槽位（`app-center-app:<appId>`），卸载或切换为 `'app'`/`'floating'` 时彻底 dispose 清理。
- **两种用户模式**：
  - `ordinary`（普通用户）：默认预设 `native-shell` + 严格 TS 工程与 `sidebar` 统一 `44px` 主视图，由 DSH 直接决策技术细节。
  - `professional`（专业用户）：先简明对齐目标范围、展示形态、技术选型（预设外壳 或 自定义框架 + Bridge/CLI）、`capabilities`、`provides.actions` 与风险，再确认实现。
  - 模式记忆：`localStorage` 键 `dsh-app-center.mode.v1`（`ordinary` / `professional`），与 Host `state.json` 同步；引导版本镜像于 `dsh-app-center.onboardingVersion.v1`（`CURRENT_ONBOARDING_VERSION = 4`）。
- **双预设与动态作用域规则（`cordis.patch.yml`）**：
  - 保持禁用原生 `ui-user-questions`（`dsh-better-ask-user` 与 `dsh-better-ptc` 根据 `pluginScopes` 动态热切换）；挂载 `@changfenhuang/dsh-genui`（`id: genui`）。
  - 创建预设（`app-center-ordinary`、`app-center-professional`）：源自 DSH `0.4.0-rc.1` `presets/ptc.patch.yml`（含 `@deepseek-ai/dsh-progress-updates`、顶层 `tool-subagent*`），**仅移除 `planning` 和 `tool-schedule`**，保留 `tool-registry-ptc`、`tool-todo`、`tool-goal`、`tool-ask-user`，挂载 `dsh-better-ask-user/visual-mode` 及内置 `skills/`。
  - 运行时预设（APP 通过 `POST /v1/agent/sessions` 创建会话时使用）：仅允许原版 `ptc`、`standard`、`minimal`，不得复用创建预设。
- **远程语音默认配置（STT / TTS）与 `cordis.patch.yml` 零重叠卸载铁律**：
  - `cordis.patch.yml` 仅通过顶层无 `name` 配置覆写将 `speech-to-text` 设为 `deepseek-asr`、`text-to-speech` 设为 `deepseek-tts`，并由 `src/host/voice-setup.ts` 运行时自动同步；**严禁**在主包 `cordis.patch.yml` 的 `- insert:` 中重复声明官方内置 bundle 行（`timeline-experimental`、STT 4 行、TTS 4 行）。
  - 主包内置的 3 个伴生插件行采用独立命名空间 `id`（`app-center-better-ptc`、`app-center-better-ask-user`、`app-center-genui`）+ `disabled: !!js` 自动退让守卫（检测到用户已独立安装同名插件时自动 `disabled: true` 让位，卸载任一方均零 `bundle-in-use` 互锁且支持无缝接管）。
  - 所有独立发布 APP 插件（`packages/apps/dsh-app-*/cordis.patch.yml`）**只能 `insert` 自身唯一一行**（`id: app-<id>` / `name: dsh-app-<id>`），严禁重复插入 `app-center` 或底座行，确保任一插件均可在 DSH 插件管理器一键卸载且不触发 `bundle-in-use`。
  - 本地自建/外部导入 APP 严禁自动调用 `pluginManager.installBundle('link:...')` 污染用户 DSH profile，且 `templates/app/` 不包含 DSH 插件 bundle 样板文件（`npm run check` 静态守护）。
- **视觉原型 Ask 仅走本地 HTML 文件引用**：`ask_user_question` 仅允许附加本地 `.html` / `.htm` 文件路径（`visualPath`、`visualLayout?: 'grid' | 'split' | 'tabs'`、`allowTextOnly?: boolean`），Host 做扩展名、`realpath` 防穿越与 256 KiB 限制。
- **统一数据与产物路径**：
  - APP 源码目录与清单：`~/.dsh/app-center/apps/<appId>/`（可用 `DSH_APP_CENTER_DIR` 覆盖）；用户持久化业务数据放 `<appDir>/data/`（被 `.gitignore` 忽略，小体量用版本化 `*.json`，**大数据量/日志/历史/全文索引/分块优先用 Node 22+ `node:sqlite` `DatabaseSync` + WAL 存 `data/<name>.db`**，严禁塞大 JSON/TXT/CSV 或 `localStorage`）。
  - Helper 与运行态凭据：`~/.dsh/app-center/helper/DSH App Center Helper.app`、`helper-runtime.json`（`0600`）、`runtime.json`（`0600`）、`tokens.json`（`0600`，`timingSafeEqual`）、`state.json`、`app-sessions.json`、`.icon-cache/`。
  - 打包产物：`~/Applications/<Name>.app`（可用 `DSH_APP_CENTER_APPLICATIONS_DIR` 覆盖）。
- **能力声明与分级权限模型**：`app.json` 声明最小 `capabilities`；高风险 `cua` 叠加全局 `defaultCuaPolicy`（`ask` / `deny`）与单应用 `permissions.cuaPolicy`（`ask` / `allow_always` / `deny`），默认 `ask` 并在 60 秒内审批。

## 代码地图与 DSH 约束

- `package.json`、`cordis.patch.yml`、`.gitmodules`：DSH bundle 清单（导出 `.` / `./client` / `./app-plugin` / `./app-plugin-client` / `./types` / `./typert` / `./remote`）、子模块与插件挂载配置。
- `packages/`：
  - Git Submodules：`packages/dsh-better-ptc`、`packages/dsh-better-ask-user`。
  - 独立 UI 积木包：`packages/dsh-app-ui`（`dsh-app-center-ui`）。
  - 独立 npm 应用插件（唯一源码真源，已移除重复 `builtin-apps/` 目录）：`packages/apps/dsh-app-*`（`dsh-app-knowledge-studio`、`dsh-app-paper-reader`、`dsh-app-live-island`、`dsh-app-snap-pilot`、`dsh-app-flow-pilot`、`dsh-app-rehearsal-coach`；主包 `dsh-app-center` 仅打包其源码样本供创作 Agent 参考，不含 `ui/dist`）。
- `skills/uiux-design/`、`skills/dsh-app-builder/`：设计总纲与「积木架 + 示范样本」按需参考配方（`references/01~05`）+ 脚手架 `scripts/init-app.mjs`。
- `src/shared/`：`types.ts`、`json-schema-zod.ts`、`schemas.ts`、`typert.ts`。
- `src/host/`：`index.ts`、`services.ts`、`app-capabilities.ts`、`deepseek-api.ts`、`plugin-sync.ts`、`app-plugin.ts`、`helper-manager.ts`、`registry.ts`、`installer.ts`、`builtins.ts`、`packager.ts`、`bridge.ts`、`bridge-system.ts`、`permissions.ts`、`presets.ts`、`voice-setup.ts`、`visual-files.ts`、`live-activity.ts`、`diagnostics.ts`、`types-dsh.ts`、`host.test.mjs`。
- `src/client/`：`index.ts`、`contract/slots.ts`、`store.ts`、`SettingsRowEntry.tsx`、`rpc.ts`、`app-plugin-client.ts` 及各视图/弹窗组件与 `build-panel-entry.tsx`、`hotkey-runner-entry.tsx`。
- `native/`：`AppCenterShell.swift`、`AppCenterHelper.swift`、`build.sh`、预编译产物 `native/bin/dsh-app-shell` 与 `native/bin/dsh-app-helper` 及双 `.sha256` 指纹。
- **双 Swift 编译强约束（防漏编）**：每次修改 `native/AppCenterShell.swift` **或** `native/AppCenterHelper.swift` 后**必须运行 `./native/build.sh`**，`npm run check` 自动校验两份指纹一致性。
- `sdk/`：`dsh-app-sdk.{js,mjs,d.ts}`、`dsh-ui.{css,js}`、`dsh-quick-edit.js`、`dsh-app-cli.mjs`、`sdk.test.mjs`。
- `scripts/`：`build.mjs`、`check.mjs`、`package-app.mjs`、`apps.mjs`（统一管理 `dsh-app-center-ui` 与 6 款子 APP 的构建、校验、测试、元数据同步与 `npm pack --dry-run`）。
- `templates/app/`：新建 APP 的 schemaVersion 2 预置 TS + Git + 统一 `44px` 顶栏 + 声明式 `settings` + `data/` 持久层骨架。
- **Cordis 4.3 严格注入与生命周期约束**：Host 与 Client 均禁止直接读取未声明 `inject` 的 `ctx.<service>`；关联服务键统一冒号分隔（`remote:<namespace>`、`std:timer` 等），监听器选项必须传 `EventOptions` 对象；**严禁**将依赖 `runtime.dispose()` 清理资源的启动/后台 I/O 任务包进 `ctx.fiber.task()`（Cordis 卸载须先等 `fiber.task` settle 才执行 disposer，会形成自锁），须绑定 `ctx.fiber.signal` + 独立 `AbortController` 并在 `ctx.effect` disposer 首行中止。
- 界面遵循 `/uiux-design` 与 DSH 宿主令牌映射：只能使用 DSH 主题 token（`--dsw-alias-*` 等），禁止写死 hex / rgb 颜色；统一 `lucide-react` 图标、自定义 `UiSelect`/`UiSwitch`/`UiInput`、零左侧彩条、零回弹过冲、标准密度（`13.5px/20px`、`tabular-nums`）；class 加 `dsh-app-center-` 前缀；禁止导入 DSH Client UI primitives 或修改 DSH 本体。

## 常用命令

```sh
npm run build         # esbuild 构建 index.js / app-plugin*.js / typert.*.js / client.js / build-panel.js / hotkey-runner.js 与类型声明
npm run typecheck     # tsc 分别校验 tsconfig.host.json 与 tsconfig.client.json
npm run check         # 静态一致性与约束校验（Typert/Slots 导出、独立子包校验、双 Swift SHA-256、零 TCC 与 node --check）
npm run test:ui       # 构建并测试独立 UI 积木包 dsh-app-center-ui
npm run check:apps    # 类型检查、构建并校验全部 6 款独立 APP 包
npm run test:apps     # 运行全部 6 款独立 APP 单测
npm run pack:all      # 校验主包、dsh-app-center-ui 与 6 款子 APP 的 npm pack --dry-run 产物边界
DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL=1 npm test   # 运行 src/host/*.test.mjs 与 sdk/*.test.mjs 单测
./native/build.sh     # 编译、ad-hoc 签名、刷新双 .sha256 并自测 dsh-app-shell 与 dsh-app-helper
node scripts/package-app.mjs <appId>   # 将指定 APP 组装并签名到 ~/Applications
```

## CI 与 Tag 自动发版（npm Trusted Publishing / OIDC）

1. 若 `packages/*`（`dsh-better-ask-user` / `dsh-better-ptc` / `dsh-app-center-ui`）有新改动，**先发布对应依赖包到 npm**，并在本仓库执行 `pnpm install --registry=https://registry.npmjs.org` 刷新 `pnpm-lock.yaml`；禁止向 npm 发布含 `link:` / `file:` / `workspace:` 的依赖。
2. **主包 `dsh-app-center`**：更新根 `package.json` 中的 `version`，推送 `v<version>` tag 触发 `.github/workflows/release.yml`。
3. **独立 UI 包与 6 款子 APP**：更新对应 `packages/dsh-app-ui/package.json` 或 `packages/apps/dsh-app-<id>/app/app.json`（运行 `node scripts/apps.mjs sync-meta` 同步版本与入口），推送 `<pkgName>@<version>` tag（如 `dsh-app-center-ui@0.1.0`、`dsh-app-snap-pilot@1.3.0`）或在 GitHub Actions 手动运行 `.github/workflows/release-packages.yml` 自动校验并发布到 npm。

## 修改之后

1. 若修改了 `native/AppCenterShell.swift` 或 `native/AppCenterHelper.swift`，**必须先运行 `./native/build.sh`**。
2. 若修改了 `src/` 或 `sdk/`，运行 `npm run build && npm run typecheck && npm run check && DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL=1 npm test`。
3. 行为、API、manifest 或目录边界有变化时，同步更新 `docs/`、`README.md`、`prompts/`、`skills/` 和 `templates/app/`。
4. 若改了界面或端到端流程，在 DSH Desktop 真机窗口中核验：Onboarding v4 → Helper 状态/Auto-VAD/快捷键/悬浮窗 → 统一 `44px` 融合顶栏与原位速改 → 6 款内置旗舰应用 → 外部应用安装与声明式设置。
5. 若需要新的产品决定（如跨平台支持、正式签名/公证、分发策略等），先与用户确认；不要自行拍板。
