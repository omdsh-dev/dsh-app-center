# 路线图与未决问题

## 已完成（`0.10.0` 四大新旗舰内置应用 + 截图/剪贴板与实时多会话底座 + 开放截图快捷动作协议）

- **屏幕捕获与剪贴板底座（Bridge + SDK `DSHApp.capture`）**：
  - 新增 `POST /v1/capture/screen`（复用常驻 Helper `captureScreen`，支持 `region`/`screen`、缩放尺寸与 `save: true` 围栏落盘至 `<appDir>/data/captures/<safe-filename>`，无损透传取消与 `PERMISSION_DENIED`）及 `GET /v1/capture/clipboard`，统一暴露为 `DSHApp.capture.{screen,clipboard}`。
- **实时多会话 Timeline 总控与快捷指令（Bridge + SDK `DSHApp.dsh`）**：
  - 新增 `GET /v1/dsh/live-sessions?includeHidden=false`（过滤隐藏会话、子代理与 APP 中心内部 `role: 'build'` 构建会话，按运行态优先汇总 Timeline `taskStats`、`liveActivity`、严格运行态 `needsAttention` 与全局 `summary.latestUpdate`）、`POST /v1/dsh/prompt-session`（支持切模型、`steer`/`queue` 与附件），以及 Bridge WS 250ms 防抖推送 `dsh:timeline-update`，配套 `DSHApp.dsh.{listLiveSessions,promptSession,subscribeLiveSessions}`（含离线自动轮询降级）。
- **开放截图快捷动作协议、声明式 `preCapture` 热键与共享 DAG 底座**：
  - 扩展 `provides.actions` 支持 `uiContexts?: Array<'screenshot' | 'file' | 'text'>` 与 `screenshotMeta`；`ctx.appCenter.registerScreenshotAction(spec)` 允许任意 Cordis 宿主插件编程注册截图动作；Bridge `GET /v1/screenshot-actions` 与 `POST /v1/screenshot-actions/:id/invoke` 统一合并宿主插件与受跨 APP 策略过滤的 APP 能力（自动映射 `imageParam`/`textParam`）。「随记」`saveNote`、「论文阅读」`addPaper` 与「智流」`runWorkflow` 已率先接入。
  - 扩展 `AppHotkeyConfig` / `GlobalHotkeyBinding` 支持声明式 `preCapture?: 'region' | 'screen'`（零闪屏预截屏并按比例打开悬浮窗）、`sdk/dsh-app-sdk.js` 自动注入独立 `.app` 安全边距（`--dsh-safe-top-left`/`--dsh-safe-top-right`），并在 `@deepseek-ai/dsh-app-ui` 提供共享 `WorkflowDagCanvas` 与 `runWorkflowDag` 并行编排底座（供「智流」与 `HotkeyManager` 统一复用）。
- **应用详情 CUA 权限配置与 6 款内置旗舰应用全景预览**：
  - `AppDetail.tsx` 为所有声明 `capabilities.cua === true` 的应用在主权限区直接呈现消费级 **桌面控制权限 (CUA)** 开关（`始终允许` / `每次询问` / `拒绝`，实时持久化）；`BuiltinAppsSection.tsx` 补齐 4 款新内置应用的纯主题令牌微缩预览。
  - 正式落地 4 款全新内置旗舰应用（均预构建 `ui/dist/{main,floating}.{js,css}`、通过独立单测与静态检查）：**「执行悬浮窗」（`live-island`）**、**「智能截图」（`snap-pilot`）**、**「智流」（`flow-pilot`）** 与 **「实战演练」（`rehearsal-coach`）**。

## 已完成（`0.9.0` 能力精细化治理 + DSH 深度研究委派 + 消费者优先 UI/UX 主线）

- **统一插件能力服务 `appCenterCapabilities/*`（取代零散每 APP Cordis Fiber）**：
  - 新增第 5 领域 `TypertRemoteService`（`appCenterCapabilities/{listCatalog,listCapabilities,getCapabilitySchema,invokeCapability,getPolicy,updatePolicy}`），彻底移除为每个 APP 派生 `app.<appId>` Cordis 子 Fiber 与 `dsh-app-center/app/<appId>` Typert 包的复杂度，由 APP 中心统一提供清晰、可治理的跨插件调用入口。
- **精细化能力暴露策略 + 动态 `ctx.tools` 工具同步**：
  - `provides.actions` 新增友好标题 `title?` 与三向开关（`allowOtherApps` 默认 `true`、`allowDsh` 默认 `false`、`allowPlugins` 默认 `true`），用户覆写持久化在 `state.json` `appCapabilityPolicies` overlay（应用升级不丢失）。
  - `allowDsh` 默认关闭时**零工具注册、零 prompt token 开销**；开启后自动以确定性工具名 `app_<appId>__<action>` 注册进 DSH `ctx.tools`（经 `toDshToolJsonSchema` 适配 DSH 0.3.x JSON Schema 子集，直调执行无二次弹窗），关闭或卸载立即销毁。
  - Per-APP 出站调用支持 `allowCallOtherApps`（默认 `true`）、`callOtherAppsScope: 'all' | 'selected'` 2 级树状白名单（整应用或精确到单个动作）与同应用自调用豁免，在 Bridge `/v1/capabilities` 严格强制执行。
- **DSH 深度研究 / 复现委派（`allowDshDelegation`，默认 `true`）与「论文阅读」标杆工作流**：
  - Bridge 新增 `POST /v1/dsh/delegate-session`、`POST /v1/dsh/open-session`、`GET /v1/dsh/delegated-sessions`（创建**可见主会话 `hidden: false`**，不进入隐藏会话过滤表）；通过 `ctx.tools.include` 注册作用域隔离工具 `delegate_to_dsh`（仅对已开启委派的 APP 运行时会话可见，常规 DSH 主对话不可见）；SDK 新增 `DSHApp.dsh.*` 与 `DSHUI.renderDelegationCard`；`watchEvents` 推送 `open-session` 实时跳转目标 DSH 会话。
  - 「论文阅读」（`builtin-apps/paper-reader`）完整落地 Q&A 面板「交给 DSH 复现/研究」（文件夹选择 + 上下文预填）与 Agent 调用 `delegate_to_dsh` 后的持久跳转卡片；「随记」（`builtin-apps/knowledge-studio`）同步补充友好中文标题与显式默认开关。
- **消费者优先默认 UI/UX + 显式「专业详情 / 高级与开发者选项」**：
  - 首页应用卡片、应用详情页与设置中心默认呈现干净友好的消费者界面（无技术能力芯片、无裸 JSON Schema/PID/Bridge/构建日志噪音）；应用详情新增「互通与权限」（3 开关/能力 + 2 级树状白名单 + DSH 深度研究开关）与默认折叠的「专业详情」，设置中心默认仅保留 3 项核心消费级分组并折叠「高级与开发者选项」。

## 已完成（`0.8.0` 原生 Cordis + Typert + Per-APP 能力暴露 + Slots/Store 主线）

- **原生 Cordis 4 + Typert 域服务与实时推送流（彻底移除旧 `/app-center` Connection RPC）**：
  - 将 Host 能力拆分为 4 个领域 `TypertRemoteService`（`appCenterApps`、`appCenterBuilds`、`appCenterHelper`、`appCenterSettings`，含 `@Remote({ mode: 'stream' }) watchEvents` 实时事件流）与聚合门面 `ctx.appCenter`（含直连 LLM 队列与第三方宿主扩展点），通过 `./typert`、`./remote`、`./types` 导出完整 Zod + JSON Schema 反射并注册到 `ctx.typert`；所有写操作远程调用强制 `owner` 主体鉴权。
  - 配套子模块 `packages/dsh-better-ptc`（`betterPtc`）与 `packages/dsh-better-ask-user`（`betterAskUser` + Client `SlotFactory` `'better-ask-user.embedded-panel'`）同步升级为标准 Cordis + Typert 服务。
- **Per-APP 动态能力暴露引擎（`app.<appId>/*`）**：
  - 支持在 `app.json` 中声明 `provides.actions`（含 `inputSchema` / `outputSchema` JSON Schema），由 `src/host/app-capabilities.ts` 与 `src/shared/json-schema-zod.ts` 动态注册/回收每个 APP 独立的 Cordis Fiber 与 Typert 服务；提供 `headless`（隔离 Node 子进程，stdin/stdout JSON）与 `ui-rpc`（Bridge WS `capability:invoke`/`capability:result` 帧 + 离线自动唤醒）双执行模式，以及跨 APP 调用 SDK `DSHApp.capabilities.*` 与 Bridge `/v1/capabilities` 路由。
  - 在内置旗舰应用「随记」（`builtin-apps/knowledge-studio` v2.2.0）落地双模式参考实现：`searchNotes`（`headless` + `handlers/search-notes.mjs`）与 `openNote`（`ui-rpc` + `wakeMode: 'auto'`）。
- **前端 `dsh-client-ui-slots` + `dsh-client-store` 声明式组合架构**：
  - Client 通过 `ctx.remote.$mount(TYPERT_REMOTE)` 挂载 4 域远程服务并接入 `appCenterSettings/watchEvents` 流，彻底消除 3 秒轮询与 `window.CustomEvent` DOM 总线；通过 `src/client/store.ts` 与 `ctx.appCenterClient` 消除组件裸 `ctx` 透传；开放 8 个 `app-center.*` 子槽位、注册 `plugins.row.config` 快捷配置行与 `'app-center.embedded-app'` 组件工厂，并在 `CreateStudio` 复用 `'better-ask-user.embedded-panel'`。

## 已完成（`0.6.1` 升级主线）

- **单一常驻 Helper 与零 TCC 用户 `.app` 架构**：
  - 新增 `native/AppCenterHelper.swift` → `native/bin/dsh-app-helper`（`+ .sha256`）与 `src/host/helper-manager.ts`，安装为唯一常驻 `~/.dsh/app-center/helper/DSH App Center Helper.app`（`LSUIElement = true`），集中持有麦克风 TCC、Carbon 全局快捷键与非抢焦 `FloatingNSPanel` 悬浮胶囊。
  - 从用户 `.app` `Info.plist` 彻底移除 `NSMicrophoneUsageDescription`（由 `scripts/check.mjs` 静态守护），重打包永不重复触发系统权限弹窗；`./native/build.sh` 统一构建并自测 `dsh-app-shell` 与 `dsh-app-helper`。
  - Bridge 暴露 `/v1/stt/record/{start,level,stop,cancel}`、`/v1/floating/{open,toggle,resize,close}`、`/v1/internal/helper/event`、`/sdk/genui-assets/:file` 与 Obsidian 完整文件系统路由 `/v1/system/{delete-file,rename-file,mkdir}`；配合集中快捷键管理（含冲突检测）、Helper 状态/安装、悬浮窗呼出、隐藏会话列表与全局直连 LLM 并发上限调整。
- **可复用 UI 包 `@deepseek-ai/dsh-app-ui` 与官方 `@changfenhuang/dsh-genui` 集成**：
  - `@deepseek-ai/dsh-app-ui`：按 `/uiux-design` 规范封装 `AgentOutputView`（统一 `build` / `chat` 模式、内置历史切换抽屉与 ```` ```dsh-ui ```` 围栏路由）、`ResizablePanel` / `ResizeHandle` / `useResizableWidth`（全屏拖拽护盾 + 宽度持久化）、`CompactChatDock`、`QuickEditOverlay`、`MarkdownRich`、`TimelineView`、`VoiceButton` 与 `./browser` 包。
  - 官方 `@changfenhuang/dsh-genui`：直接作为标准 npm 依赖挂载在 `cordis.patch.yml`（`id: genui`），Host Bridge 离线代理其懒加载运行时资产，内置与自建 APP 通过 `@changfenhuang/dsh-genui/embed`（`GenuiBlock`）统一渲染交互式图表、Mermaid 与 3D 视图。
- **严格两层 AI 模型分流、全局并发队列与结构化 JSON 自动回退重试**：
  - 全局双角色模型（`primary` 默认 DeepSeek Flash `high`、`auxiliary` 默认 DeepSeek Flash `low`）与直连 API 最大并发数 `llmMaxConcurrency`（默认 `20`，范围 `1–100`）持久化于 `state.json`；Bridge 所有 `/v1/llm/{complete,stream}` 经全局 abort-safe FIFO `AsyncConcurrencyQueue` 调度（零会话创建）；`complete` 支持 `json`/`responseFormat`/`jsonSchema` 原生结构化输出、不支持时静默回退 prompt 模式与默认 3 次自动纠偏重试；多轮对话统一走隐藏标签 DSH 会话（`hidden: true`、`scopeKey` + CRUD 接口）并由客户端从 DSH 主对话侧栏隐藏。
- **融合式 34px 侧栏嵌入页 + 可拖拽原位速改抽屉 + Onboarding v3**：
  - `EmbeddedAppView` 升级为与 DSH 融合的 34px 无边框顶栏（纯图标原位 `QuickEditOverlay` + 可拖拽 `ResizablePanel` 构建抽屉、悬浮胶囊、刷新、独立窗与设置），设置中心新增「权限与 Helper 状态」「全局快捷键」「全局 APP 模型」；引导升级为 `CURRENT_ONBOARDING_VERSION = 3`（Better PTC / Better Ask 动态作用域 + 官方 GenUI 说明）。
- **内置旗舰应用 v2.1.0 升级（`builtin-apps/`）**：
  - **「随记」（`knowledge-studio` v2.1.0）**：升级为 **100% 原生 Obsidian Markdown Vault**（无需专有 `index.json`，支持直接打开/切换任意本机现有 Obsidian 文件夹，零 `.obsidian/` 侵入）；极简左侧栏 + 顶部默认 **「主页」**（统一输入/文件拖入中心 + 宽敞交互式知识关系图谱；主页自动全局对话，切到具体笔记自动带入上下文，彻底移除「当前笔记/全局」Tab）；左右双栏接入 `ResizablePanel`；接入 `@changfenhuang/dsh-genui/embed` 交互图表，保留纯 TS `.docx`/`.pptx` 导出、未知文件自动 Agent 回退与 Helper All-in-One 悬浮胶囊。
  - **「论文阅读」（`paper-reader` v2.1.0）**：全屏书架首页（自动中文标题、摘要、亮点与标签过滤）+ **100% 严格纯直连 LLM 翻译/摘要/标签管线（零会话创建）**；阅读页升级为全文档统一适应页宽、**双模式「框选 / 选择」（默认 `框选`）在左右双栏同步生效且自动匹配语义区域（段落/表格/公式/图注，结构化注入而非盲目截图）**、高分原样保留复杂表格与大型展示公式 + **无碰撞纵向排布** + 条件词翻译、右侧 `ResizablePanel` `AgentOutputView` 问答与 GenUI 交互图表。
- **既有基础能力持续演进**：极速创建链路（Fast-Track 智能闸门、预置 TS+Git 草稿、`.icns` SHA-256 缓存、TS 增量构建跳过）、外部多源安装与更新（GitHub / npm / 压缩包 zip-slip 防护 / 本地目录）、3 种展示形态（`sidebar` / `app` / `both`）与元数据编辑、子模块动态作用域（`dsh-better-ptc` / `dsh-better-ask-user`）、远程 STT/TTS 自动配置、纯 DSH 主题令牌与完整中英双语。

## 待真机人工验收

- 在真实 macOS DSH Desktop 窗口完整走查：
  1. Onboarding v3：模式选择 + Better PTC / Better Ask 动态作用域热切换；验证官方 `@changfenhuang/dsh-genui` 在 DSH 主对话与 APP 内的离线图表渲染。
  2. Helper 与权限收敛：首次使用语音仅触发一次 `DSH App Center Helper.app` 麦克风授权；重建/重打多个用户 `.app` 零重复弹窗；设置中心全局快捷键录制/冲突检测与 `Alt+Space` 呼出「随记」悬浮胶囊（含拖入文件、语音录音与保存确认）。
  3. 融合式 34px 侧栏嵌入与可拖拽原位速改：在侧栏页面点击顶栏原位 Quick-Edit 框选修改，拖动右侧滑出抽屉调宽并验证自动刷新；验证应用内部隐藏标签会话不出现在 DSH 主对话侧栏。
  4. 「随记」v2.1.0（打开本机真实 Obsidian 文件夹、主页统一输入与关系图谱、左右栏拖拽调宽、未知文件自动 Agent 入库、`.docx`/`.pptx` 导出）与「论文阅读」v2.1.0（全屏书架摘要/标签、左右双栏默认框选语义匹配、高分表格/公式无重叠排布、可拖拽 Q&A 与零会话创建）。

## 后续候选路线图（规划）

- **正式分发与签名**：Developer ID 正式签名、Apple 公证（notarization）、更丰富的签名信任校验。
- **独立发布子包**：将 `@deepseek-ai/dsh-app-ui` 随主线发布至 npm，供外部社区 DSH APP 直接依赖。
- **更多内置模板与行业精品应用**：面向代码评审、数据分析、语音会议纪要等场景的官方开箱即用应用。
- **跨平台评估**：如用户提出需求，再评估 Windows / Linux 桌面端的原生外壳与打包方案（当前严格限定 macOS）。

## 未决问题（需要用户决策后再推进）

1. **正式签名、公证与分发策略**：当前仅本地 ad-hoc 签名，未来是否需要接入团队签名证书或在线应用市场索引？
2. **跨设备同步**：当前模式、引导版本、快捷键、模型设置与已装 APP 目录均为本机状态，是否需要 profile 级或云端同步？
3. **跨平台支持优先级**：Windows / Linux / 远程 Web 客户端是否在后续计划内？
