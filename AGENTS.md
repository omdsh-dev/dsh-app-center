# AGENTS.md — dsh-app-center

这是在这个仓库里工作的 agent 的项目指令。先读完本文件，再读 [docs/README.md](docs/README.md)。

## 项目是什么

**APP 中心**是一个仅限 macOS 的 DSH Desktop 插件，用于发现、创建、安装、打包和管理「依附 DSH 本体、能调用 DSH 能力、也能向 DSH 生态暴露能力、支持 **DSH 侧栏融合主视图**、**统一 Helper 悬浮胶囊** 与 **零 TCC 独立 macOS `.app`**」的 macOS APP。

当前主线已完成的核心升级（v0.10.0）：
1. **原生 Cordis 4.3 + Typert 5 域服务架构（全面对齐 DSH 0.4.0-rc.1）**：`src/host/services.ts` 提供 5 个领域 `TypertRemoteService`（`appCenterApps`、`appCenterBuilds`、`appCenterHelper`、`appCenterSettings` 含 `@Remote({ mode: 'stream' }) watchEvents` 实时推送流并绑定 Cordis 4.3 `fiber.signal`，以及统一插件能力出口 **`appCenterCapabilities`**）与聚合门面 `ctx.appCenter`（含 `registerScreenshotAction` 扩展点、启动异步任务纳入 `ctx.fiber.task()`，强类型 `ctx.invocation`/`ctx.typert`，Client 全面使用冒号关联服务键 `remote:<namespace>`）；`src/shared/{schemas,typert}.ts` 构建完整 Zod + JSON Schema 反射并通过 `package.json` 导出 `./typert`（`typert.host.js`）、`./remote`（`typert.remote-client.js`）、`./types`、`./client`；所有写操作远程调用强制校验 `owner` 主体；配套子模块 `packages/dsh-better-ptc`（`betterPtc` `0.4.0`）与 `packages/dsh-better-ask-user`（`betterAskUser` `0.5.0`，含 0.4.0 `watchTimeout`/`autoReject` 阻塞超时支持）同步完成 DSH 0.4.0-rc.1 与 Cordis 4.3.0 升级。
2. **统一能力治理、动态 DSH 工具、实时多会话时间线与开放截图快捷动作协议**：`src/host/app-capabilities.ts` + `src/shared/json-schema-zod.ts` 取代零散的每 APP `app.<appId>` Cordis Fiber，以 `appCenterCapabilities/{listCatalog,listCapabilities,getCapabilitySchema,invokeCapability,getPolicy,updatePolicy}` 统一暴露并治理所有 `provides.actions`（含友好标题 `title?`、`uiContexts?: Array<'screenshot' | 'file' | 'text'>`、`screenshotMeta?` 与三向开关 `allowOtherApps` [默认 `true`] / `allowDsh` [默认 `false`] / `allowPlugins` [默认 `true`]，持久化于 `state.json` `appCapabilityPolicies` overlay）：
   - `allowDsh: true` 动态注册独立 DSH 工具 `app_<appId>__<action>` 到 `ctx.tools`（经 `toDshToolJsonSchema` 适配 DSH 0.3.x 子集，直调执行无二次审批；默认关闭时零工具零 token 开销）；
   - Bridge `GET /v1/capabilities` 与 `POST /v1/capabilities/:appId/:action` 强制校验目标 `allowOtherApps` 与调用方 2 级白名单（`allowCallOtherApps`、`callOtherAppsScope: 'all' | 'selected'`、`allowedTargets`，同应用自调用豁免）；
   - `allowDshDelegation`（默认 `true`）支撑 DSH 深度研究委派与实时多会话管控：Bridge `POST /v1/dsh/{delegate-session,open-session,prompt-session}`、`GET /v1/dsh/{delegated-sessions,live-sessions}`（`delegate-session` 创建**可见主会话 `hidden: false`**，绝不进入 `listHiddenSessionIds()`；`live-sessions` 汇聚可见会话 Timeline `taskStats` 与 `liveActivity`；WS 250ms 防抖推送 `dsh:timeline-update`）、通过 `ctx.tools.include` 注册仅对已启用 APP 运行时会话可见的 `delegate_to_dsh` 工具、SDK `DSHApp.dsh.*` 与 `DSHUI.renderDelegationCard`；
   - **屏幕捕获/剪贴板与开放截图快捷动作生态**：Bridge 新增 `POST /v1/capture/screen`（复用 Helper `captureScreen`，支持 `save: true` 安全落盘 `<appDir>/data/captures/`）、`GET /v1/capture/clipboard`、`GET /v1/screenshot-actions` 与 `POST /v1/screenshot-actions/:id/invoke`，统一融合 `ctx.appCenter.registerScreenshotAction` 注册的 Cordis 宿主插件与声明 `uiContexts: ["screenshot"]` 的已安装 APP 能力（自动映射 `imageParam`/`textParam` 并受跨 APP 策略校验），对应 SDK `DSHApp.capture.*` 与 `DSHApp.screenshotActions.*`；
   - 执行层保留 `headless`（隔离 Node 子进程，stdin/stdout JSON，严禁 `import()` 用户脚本）与 `ui-rpc`（Bridge WS `capability:invoke`/`capability:result` 帧 + 离线自动按 `wakeMode` 唤醒/跳转）。
3. **前端 `dsh-client-ui-slots` + `dsh-client-store` 声明式组合架构与消费者优先 UI/UX**：Client 通过 `ctx.remote.$mount(TYPERT_REMOTE)` 挂载 5 域远程服务并监听 `appCenterSettings/watchEvents` 流（含 `open-session` 实时跳转目标 DSH 会话，彻底移除 3 秒轮询与 `window.CustomEvent`）；首页卡片、内置推荐 6 大定制微缩预览（`BuiltinAppsSection`）、应用详情（「互通与权限」3 开关 + 2 级树状白名单 + 深度研究开关 + `capabilities.cua === true` 应用主界面直显 CUA 权限策略 `allow_always` / `ask` / `deny`）与设置中心默认呈现无技术噪音的消费者界面，将 JSON Schema/构建日志/模型/并发/诊断统一收口在显式 **「专业详情 / 高级与开发者选项」** 开关下；`src/client/store.ts` 与 `ctx.appCenterClient` 消除组件裸 `ctx` 透传，`src/client/contract/slots.ts` 开放 8 个 `app-center.*` 子槽位、注册 `plugins.row.config` 与 `'app-center.embedded-app'` `SlotFactory` 并复用 `'better-ask-user.embedded-panel'`。
4. **极速创建链路与外部 APP 多源安装**：精简 `prompts/*.md`、`skills/dsh-app-builder/SKILL.md` 与 `src/host/presets.ts`，引入 Fast-Track 智能闸门与预置严格 TS + esbuild + Git 草稿（`displayMode: "sidebar"`、`hasMainView: true`）；`src/host/installer.ts` 支持 GitHub、npm、压缩包（防 zip-slip）与本地目录两步预览安装及更新。
5. **3 种展示形态、融合式 34px 侧栏原位速改与完整文件系统**：支持 `displayMode: 'sidebar' | 'app' | 'both'` 与 `hasMainView`；动态侧栏槽位 `app-center-app:<id>` 通过 `'app-center.embedded-app'` 渲染融合式 34px 无边框顶栏 `EmbeddedAppView`（自带原位 `QuickEditOverlay` + 可拖拽 `ResizablePanel` 构建抽屉、悬浮胶囊、刷新、独立窗与设置图标）+ Bridge `/v1/apps/:appId/t/:token/(ui|sdk)/*`、`/sdk/genui-assets/:file`、`/v1/system/{...,delete-file,rename-file,mkdir}`、`/v1/net/fetch`。
6. **单一常驻 Helper、零 TCC 用户 `.app` 与集中式全局快捷键**：`native/AppCenterHelper.swift`（`native/bin/dsh-app-helper` + `.sha256`）与 `src/host/helper-manager.ts` 管理唯一常驻 `~/.dsh/app-center/helper/DSH App Center Helper.app`（`LSUIElement = true`，仅此声明麦克风 TCC）；用户 `.app` `Info.plist` 严禁包含 `NSMicrophoneUsageDescription`（`npm run check` 静态守护）。
7. **可复用 UI 包、官方 GenUI、严格两层 AI 模型与隐藏标签会话**：`packages/dsh-app-ui`（`@deepseek-ai/dsh-app-ui`）+ 官方 `@changfenhuang/dsh-genui`（`cordis.patch.yml` 挂载 `{ id: genui, name: '@changfenhuang/dsh-genui' }`）；无状态任务严格走无会话直连 `DSHApp.llm.complete/stream`（全局 FIFO 并发队列默认 `20` + JSON 原生优先/静默回退/3 次自动重试）；多轮对话与工具型 Agent 走隐藏标签会话（`hidden: true` + `scopeKey`）并通过 `appCenterBuilds/listHiddenSessionIds` 自动从 DSH 主侧栏隐藏；Onboarding v3（`CURRENT_ONBOARDING_VERSION = 3`）支持 Better PTC / Better Ask 动态作用域热切换。
8. **内置 6 款旗舰应用（`builtin-apps/`）**：
   - `knowledge-studio`（「随记」v2.2.0）：100% 原生 Obsidian Markdown Vault、主页统一输入/关系图谱、可拖拽分栏、GenUI、Helper 悬浮胶囊、纯 TS `.docx`/`.pptx` 导出，以及能力暴露 `searchNotes`/`openNote`/`saveNote`（含 `uiContexts: ["screenshot"]` 一键入随记）；
   - `paper-reader`（「论文阅读」v2.4.0）：全屏书架、100% 纯直连 LLM 翻译、双栏默认「框选」语义匹配、高分表格/公式防重叠排布、可拖拽 Q&A、「交给 DSH 复现/研究」委派及 `addPaper`（含 `uiContexts: ["screenshot"]` 识别论文入书架）；
   - `live-island`（「执行悬浮窗」v1.0.0，`displayMode: "floating"`）：三态灵动悬浮窗（`compact`/`peek` 悬停暂停 10 秒自动收起/`expanded` 多会话 Timeline 任务树 + DSH 快捷指令栏 `delegateSession`/`promptSession`，过滤构建会话并严格区分运行中 `needsAttention`），暴露 `getProgressSummary`/`showIsland`；
   - `snap-pilot`（「智能截图」v1.0.0，`displayMode: "floating"`，`cuaPolicy: "allow_always"`）：声明式 `preCapture` 零闪屏直达区域/全屏截图、高 DPI Canvas 标注/裁切/马赛克与置顶贴图模式、截图页直达快捷动作（动态接入 `DSHApp.screenshotActions` + OCR/表格 CSV/飞书任务/CUA 续做）与一句话指令，暴露 `captureAndAnalyze`；
   - `flow-pilot`（「智流」v1.0.0，`cuaPolicy: "allow_always"`）：基于共享 `@deepseek-ai/dsh-app-ui` `WorkflowDagCanvas` / `runWorkflowDag` 的 Dify 风格 DAG 并行编排（`cua`/`agent`/`app-action`/`confirm`）、纯 LLM 一句话生成流程、定时巡检（`DSHApp.schedule`）、CSV 逐行批处理（失败行重试）与悬浮接管条，暴露 `listWorkflows`/`runWorkflow`（含 `uiContexts: ["screenshot"]` 传给智流）；
   - `rehearsal-coach`（「实战演练」v1.0.0，`cuaPolicy: "allow_always"`）：模拟面试/PPT 演讲（CUA 实时跟随翻页）/汇报谈判全场景，Helper 零弹窗语音 + DSH 远程 TTS 即时打断、演后 GenUI 五维评分卡与悬浮提词条，暴露 `listReports`/`startRehearsal`。

## 先读什么

- 产品定义与已确认决定：`docs/product.md`
- 架构实现、Cordis + Typert 域服务、Per-APP 能力暴露、Slots/Store、Helper 与 Bridge 协议：`docs/architecture.md`
- APP 目录、`app.json` v2（含 `provides.actions`）、三态托管、双二进制编译与 SDK/CLI：`docs/app-format.md`
- 完成项、后续路线图与未决问题：`docs/roadmap.md`
- 精简模式提示词：`prompts/ordinary-user.md`、`prompts/professional-user.md`
- 共享契约与 Typert 定义：`src/shared/types.ts`、`src/shared/schemas.ts`、`src/shared/typert.ts`

文档用简体中文写；界面文案同时提供简体中文和 English，统一通过 `src/client/locale.ts`（并同步 `locale/zh.json`、`locale/en.json` 插件管理元数据）读取。

## 必须保留的约定

- **仅 macOS、仅 DSH Desktop。** `package.json` 的 `dsh.bundle.platforms` 必须是 `["darwin"]`；Host 在 `process.platform !== 'darwin'` 时直接返回；客户端在 `document.documentElement.dataset.platform !== 'darwin'` 时不注册入口。不要顺手扩到 Windows、Linux 或普通 Web。
- **零 TCC 用户 `.app` 铁律**：用户打包的 `.app` `Info.plist` **严禁**添加 `NSMicrophoneUsageDescription` 或在 `dsh-app-shell` 放开 WebView 媒体采集权限；所有系统麦克风录音、全局快捷键与悬浮胶囊统一走单一常驻 `DSH App Center Helper.app`。
- **原生 Typert 与隔离执行铁律**：禁止回退引入旧 `/app-center` Connection RPC 通道、3 秒轮询或 `window.CustomEvent` 事件总线；所有写操作 `@Remote` 端点在远程调用时必须校验 `owner` 主体；Per-APP `headless` 能力脚本严禁 `import()` 进 Host 进程，必须在 `realpath` 围栏内的隔离 Node 子进程中执行。
- **严格两层 AI 分流与委派主会话铁律**：无状态任务（翻译、摘要、自动标签、意图分类、单次提取）必须严格调用 `DSHApp.llm.complete/stream`（零会话创建，严禁降级 `createSession`）；应用内多轮交互与工具型 Agent 任务统一使用 `hidden: true` 隐藏标签会话并经 `appCenterBuilds/listHiddenSessionIds` 过滤于 DSH 主侧栏之外；而经 `POST /v1/dsh/delegate-session` / `delegate_to_dsh` 委派的重度研究/复现任务则创建 **可见 DSH 主会话（`hidden: false`、`delegated: true`）**，绝不进入 `listHiddenSessionIds()`。
- **管理模式与动态侧栏**：APP 由 APP 中心统一发现、安装、创建与管理，不在插件内维护第二套 agent 循环；仅当应用 `hasMainView !== false` 且 `displayMode` 为 `'sidebar'` 或 `'both'` 时，才由客户端动态注册对应侧栏槽位（`app-center-app:<appId>`），卸载或切换为 `'app'` 时彻底 dispose 清理。
- **两种用户模式**：
  - `ordinary`（普通用户）：默认使用预设 `native-shell` + 严格 TS 工程与 `sidebar` 嵌入主视图，由 DSH 直接决策并静默处理轻量依赖。
  - `professional`（专业用户）：先简明对齐目标范围、展示形态、技术选型（预设外壳 或 自定义框架 + DSH Bridge HTTP/WS / `sdk/dsh-app-cli.mjs`）、`capabilities`、`provides.actions` 与风险，再确认实现。
  - 模式记忆：`localStorage` 键 `dsh-app-center.mode.v1`（`ordinary` / `professional`），与 Host `state.json` 同步；引导版本镜像于 `dsh-app-center.onboardingVersion.v1`（`CURRENT_ONBOARDING_VERSION = 3`），可在设置中心随时切换或重开指引。
- **双预设与动态作用域规则（`cordis.patch.yml`）**：
  - **禁用 `ui-user-questions` + 动态作用域官方降级**：`cordis.patch.yml` 保持禁用原生 `ui-user-questions` 以避免 DSH 0.4.0-rc.1 槽位重复注册崩溃与 FIFO 饥饿；`dsh-better-ask-user` 与 `dsh-better-ptc` 根据运行期 `pluginScopes`（默认 `app-center-only`）动态过滤作用域，热切换无需重启 DSH，并同步原生 `watchTimeout`/`autoReject` 阻塞超时倒计时；官方 `@changfenhuang/dsh-genui`（`^0.22.0`）挂载为 `{ id: genui, name: '@changfenhuang/dsh-genui' }` 全会话可用。
  - 创建预设（`app-center-ordinary`、`app-center-professional`）：源自 DSH `0.4.0-rc.1` `presets/ptc.patch.yml`（含 `@deepseek-ai/dsh-progress-updates`、顶层 `tool-subagent*`，已彻底移除废弃的 `delegation`/`workflow-ptc`/`tool-workflow`），**仅移除 `planning` 和 `tool-schedule`**，保留 `tool-registry-ptc`、`tool-todo`（驱动 Timeline）、`tool-goal`、`tool-ask-user`，并挂载 `dsh-better-ask-user/visual-mode` 及内置 `skills/`（`uiux-design` + `dsh-app-builder`）。
  - 运行时预设（APP 通过 `POST /v1/agent/sessions` 创建会话时使用）：仅允许原版 `ptc`（默认）、`standard`、`minimal`，不得复用创建预设。
- **远程语音默认配置（STT / TTS）**：`cordis.patch.yml` 声明单例行并将 `speech-to-text` 默认设为 `deepseek-asr`、`text-to-speech` 默认设为 `deepseek-tts`；Host 启动时由 `src/host/voice-setup.ts` 自动探测并切换至远程 API 提供商。
- **视觉原型 Ask 仅走本地 HTML 文件引用**：`ask_user_question` 仅允许附加本地 `.html` / `.htm` 文件路径（`visualPath`、`visualLayout?: 'grid' | 'split' | 'tabs'`、`allowTextOnly?: boolean`），由 Host 做扩展名、`realpath` 防穿越与 256 KiB 限制后，在 `<iframe sandbox="allow-scripts" srcDoc={html} />` 中渲染。
- **统一数据与产物路径**：
  - APP 源码目录与清单：`~/.dsh/app-center/apps/<appId>/`（可用 `DSH_APP_CENTER_DIR` 覆盖数据根目录）。
  - Helper 与运行态凭据：`~/.dsh/app-center/helper/DSH App Center Helper.app`、`helper-runtime.json`（`0600`）、`runtime.json`（`0600`）、`tokens.json`（`0600`，`timingSafeEqual`）、`state.json`、`app-sessions.json`、`.icon-cache/`。
  - 打包产物：`~/Applications/<Name>.app`（可用 `DSH_APP_CENTER_APPLICATIONS_DIR` 覆盖）。
- **能力声明与分级权限模型**：`app.json` 声明最小 `capabilities`（`agent` / `stt` / `tts` / `cua` / `schedule` / `mcp` / `skills` / `workspace`），UI 以只读标签展示；高风险 `cua` 叠加全局 `defaultCuaPolicy`（`ask` / `deny`）与单应用 `permissions.cuaPolicy`（`ask` / `allow_always` / `deny`），默认 `ask` 并在 60 秒内审批。

## 代码地图与 DSH 约束

- `package.json`、`cordis.patch.yml`、`.gitmodules`：DSH bundle 清单（导出 `.` / `./client` / `./types` / `./typert` / `./remote`）、子模块与插件挂载配置。
- `packages/`：
  - Git Submodules：`packages/dsh-better-ptc`（`betterPtc` Typert 服务）与 `packages/dsh-better-ask-user`（`betterAskUser` Typert 服务 + `'better-ask-user.embedded-panel'` `SlotFactory`）。
  - 独立子包：`packages/dsh-app-ui`（`@deepseek-ai/dsh-app-ui`，含 `ResizablePanel`）；官方交互图表插件直接依赖 `@changfenhuang/dsh-genui`。
- `builtin-apps/`：6 款预构建内置旗舰应用：`knowledge-studio/`（「随记」v2.2.0）、`paper-reader/`（「论文阅读」v2.4.0）、`live-island/`（「执行悬浮窗」v1.0.0）、`snap-pilot/`（「智能截图」v1.0.0）、`flow-pilot/`（「智流」v1.0.0）、`rehearsal-coach/`（「实战演练」v1.0.0）。
- `skills/uiux-design/`、`skills/dsh-app-builder/`：内嵌于创建预设的设计规范与按需参考配方（含 `provides.actions` 指南）、一键 TS+Git 脚手架 `scripts/init-app.mjs`。
- `src/shared/`：`types.ts`、`json-schema-zod.ts`、`schemas.ts`、`typert.ts`（`TYPERT` + `TYPERT_REMOTE`）。
- `src/host/` → 由 `scripts/build.mjs`（esbuild）打包为 `index.js`、`typert.host.js`、`typert.remote-client.js`（ESM）及类型声明：
  - `index.ts`、`services.ts`、`app-capabilities.ts`、`helper-manager.ts`、`registry.ts`、`installer.ts`、`builtins.ts`、`packager.ts`、`bridge.ts`、`bridge-system.ts`、`permissions.ts`、`presets.ts`、`voice-setup.ts`、`visual-files.ts`、`live-activity.ts`、`diagnostics.ts`、`types-dsh.ts`、`host.test.mjs`。
- `src/client/` → 由 `scripts/build.mjs` 打包为 `client.js`（外层包裹 `window.__ModuleLoader__.load({ id: "dsh-app-center", ... })`，仅 external `react` 与 `react/jsx-runtime`）与 `build-panel.js`：
  - `index.ts`、`contract/slots.ts`、`store.ts`、`SettingsRowEntry.tsx`、`rpc.ts`（Typert Remote 客户端适配与 `watchEvents` 流）、`AppCenterPage.tsx`、`Onboarding.tsx`、`AppList.tsx`、`BuiltinAppsSection.tsx`、`InstallAppModal.tsx`、`EditAppModal.tsx`、`EmbeddedAppView.tsx`、`AppDetail.tsx`、`SettingsView.tsx`、`StarterPreviewGrid.tsx`、`CreateStudio.tsx`、`BuildStreamView.tsx`、`IdeaComposer.tsx`、`ModelSelector.tsx`、`VisualAskCard.tsx`、`TimelineView.tsx`、`VoiceHoldButton.tsx`、`PermissionBanner.tsx`、`wav.ts`、`locale.ts`、`styles.ts`、`icons.tsx`、`types.ts`、`build-panel-entry.tsx`。
- `native/`：`AppCenterShell.swift`、`AppCenterHelper.swift`、`build.sh`、预编译产物 `native/bin/dsh-app-shell` 与 `native/bin/dsh-app-helper` 及双 `.sha256` 指纹。
- **双 Swift 编译强约束（防漏编）**：每次修改 `native/AppCenterShell.swift` **或** `native/AppCenterHelper.swift` 后**必须运行 `./native/build.sh`** 重新编译、ad-hoc 签名、刷新两份 `.sha256` 并通过 `--version` / `--self-test`；`npm run check` 自动校验两份指纹一致性。
- `sdk/`：`dsh-app-sdk.js`（含 `capture` / `screenshotActions` / `capabilities` / `dsh.{delegateSession,openSession,listDelegatedSessions,listLiveSessions,promptSession,subscribeLiveSessions}` / `llm` / 隐藏会话 `agent` / Helper `stt.record*` & `floating` / 完整 Obsidian `system` / `net.fetch` / 宿主题同步）、`dsh-app-sdk.mjs`、`dsh-app-sdk.d.ts`、`dsh-ui.css`、`dsh-ui.js`（含 `DSHUI.renderDelegationCard`）、`dsh-quick-edit.js`、`dsh-app-cli.mjs`、`sdk.test.mjs`。
- `scripts/`：`build.mjs`、`check.mjs`、`package-app.mjs`。
- `templates/app/`：新建 APP 的 schemaVersion 2 预置 TS + Git + `displayMode: "sidebar"` + `hasMainView: true` 可复制骨架。
- **Cordis 4.3 严格注入与生命周期约束**：Host 与 Client 均禁止在未声明 `inject` 的前提下直接读取 `ctx.<service>`；可选服务统一通过 `ctx.get(...)` / `getHostService(...)` / `getClientService(...)` 或 `ctx.inject([...], ...)` 获取；关联服务键统一使用冒号分隔（`remote:<namespace>`、`std:timer` 等），监听器选项必须传 `EventOptions` 对象（禁止布尔简写），异步启动任务与实时推送流统一接入 `ctx.fiber.task()` / `ctx.fiber.signal`。
- 界面遵循 `/uiux-design` 规范与 DSH 宿主令牌映射：只能使用 DSH 主题 token（`--dsw-alias-*`、`--dsw-radius-*`、`--dsw-elevation-*` 映射至作用域 `--ui-*`），禁止写死 hex / rgb 颜色；采用同心双托盘结构、零左侧彩条、无过冲克制动效与标准密度（`13.5px/20px`、`tabular-nums`）；class 统一加 `dsh-app-center-` 前缀；禁止导入 DSH Client UI primitives；禁止修改 DSH 本体或给 `document.body` 追加节点。
- 不要直接写用户 profile 的 `package.json` / `cordis.patch.yml`；安装或重载应走 `plugin_manager` 的 bundle 操作。
- 保持最小改动与 KISS，不要引入不必要的运行时依赖或状态管理框架。

## 常用命令

```sh
npm run build         # esbuild 构建 index.js + typert.host.js + typert.remote-client.js + client.js + build-panel.js 与类型声明
npm run typecheck     # tsc 分别校验 tsconfig.host.json 与 tsconfig.client.json
npm run check         # 静态一致性与约束校验（含 Typert/Slots 导出、knowledge-studio 暴露能力、双 Swift SHA-256 防漏编、零 TCC 校验与 node --check）
DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL=1 npm test   # 运行 src/host/*.test.mjs 与 sdk/*.test.mjs 单测
./native/build.sh     # 编译、ad-hoc 签名、刷新双 .sha256 并自测 dsh-app-shell 与 dsh-app-helper
node scripts/package-app.mjs <appId>   # 将指定 APP 组装并签名到 ~/Applications
```

## CI 与 Tag 自动发版（npm Trusted Publishing / OIDC）

仓库已配置两条 `macos-latest` GitHub Actions 工作流（`.github/workflows/ci.yml` 与 `.github/workflows/release.yml`），并在 npmjs.com 绑定了 Trusted Publisher (OIDC)：

1. 若 `packages/*`（`dsh-better-ask-user` / `dsh-better-ptc` / `dsh-app-ui`）有新改动，**先发布对应依赖包到 npm**，并在本仓库执行 `pnpm install --registry=https://registry.npmjs.org` 刷新 `pnpm-lock.yaml`；禁止向 npm 发布含 `link:` / `file:` / `workspace:` 的依赖。
2. 更新 `package.json` 中的 `version`，确保 `src/` / `native/` / `packages/` / `builtin-apps/` 构建产物已同步且本地全量检查通过。
3. 提交并推送到 `main`，等待 CI 变绿后打 `v<version>` tag 并推送即可自动发布到 npm 并创建 GitHub Release。

## 修改之后

1. 若修改了 `native/AppCenterShell.swift` 或 `native/AppCenterHelper.swift`，**必须先运行 `./native/build.sh`**。
2. 若修改了 `src/` 或 `sdk/`，运行 `npm run build && npm run typecheck && npm run check && DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL=1 npm test`。
3. 行为、API、manifest 或目录边界有变化时，同步更新 `docs/`、`README.md`、`prompts/`、`skills/` 和 `templates/app/`。
4. 若改了界面或端到端流程，在 DSH Desktop 真机窗口中核验：Onboarding v3 → Helper 状态/全局快捷键/悬浮胶囊 → 融合 34px 侧栏与可拖拽原位速改 → 「随记」v2.2.0（含 `searchNotes`/`openNote` 能力暴露）与「论文阅读」v2.1.0 → 外部应用安装与元数据编辑。
5. 若需要新的产品决定（如跨平台支持、正式签名/公证、分发策略等），先与用户确认；不要自行拍板。
