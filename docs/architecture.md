# 架构：已实现系统设计与边界

## 整体分层（已实现 · v0.8.0）

环境：macOS（`darwin`），DSH Desktop `^0.3.0-rc.4`，Node.js `>=22`，Cordis 4 + 原生 DSH Typert (`@deepseek-ai/dsh-typert-protocol` / `@deepseek-ai/dsh-typert-registry`) + `dsh-client-ui-slots` + `dsh-client-store`。

```text
DSH Desktop (macOS)
├─ packages/ (子模块与独立可发布子包)
│  ├─ dsh-better-ptc          Git Submodule：BetterPtc extends TypertRemoteService (betterPtc/*) + TYPERT 注册 + 运行时动态作用域过滤 + Cordis 事件 better-ptc/scope-changed
│  ├─ dsh-better-ask-user     Git Submodule：BetterAskUserService extends TypertRemoteService (betterAskUser/*) + TYPERT 注册 + Client SlotFactory 'better-ask-user.embedded-panel' + 动态作用域降级官方卡片
│  └─ dsh-app-ui              独立 UI NPM 包（@deepseek-ai/dsh-app-ui）：AgentOutputView / CompactChatDock / QuickEditOverlay / ResizablePanel / ResizeHandle / VoiceButton / MarkdownRich / TimelineView
├─ @changfenhuang/dsh-genui   官方 GenUI 依赖包（cordis.patch.yml 挂载 id: genui；Bridge /sdk/genui-assets/:file 离线代理懒加载资源；应用内走 @changfenhuang/dsh-genui/embed）
├─ builtin-apps/ (内置推荐精品应用)
│  ├─ knowledge-studio        「随记」v2.2.0：100% 原生 Obsidian Markdown Vault + 极简侧栏/主页图谱 + 可拖拽分栏 + Helper 悬浮胶囊 + GenUI + .docx/.pptx + Per-APP 能力暴露参考实现 (searchNotes headless + openNote ui-rpc auto-wake)
│  └─ paper-reader            「论文阅读」v2.1.0：全屏书架（摘要/标签）+ 100% 纯直连 LLM 翻译 + 双栏语义框选/选择 + 高分原样表格与公式防重叠 + 可拖拽 Q&A + GenUI
├─ native/ (双原生 Swift 二进制 + 双 SHA-256 防漏编门禁)
│  ├─ AppCenterHelper.swift -> bin/dsh-app-helper (+ .sha256)
│  │   └─ 安装为唯一常驻 ~/.dsh/app-center/helper/DSH App Center Helper.app (LSUIElement, 仅此声明麦克风 TCC，托管录音/全局快捷键/悬浮胶囊)
│  └─ AppCenterShell.swift  -> bin/dsh-app-shell (+ .sha256)
│      └─ 零 TCC 通用 APP 外壳（移除单应用麦克风权限与本地 Carbon 热键）+ --approval-dialog + --build-panel
├─ dsh-app-center (bundle, exports: . / ./client / ./types / ./typert / ./remote)
│  ├─ cordis.patch.yml
│  │  ├─ 禁用原生 ui-user-questions（避免 DSH 0.3.0-rc.4 槽位重复注册与 FIFO 饥饿，由 dsh-better-ask-user 兜底官方卡片）
│  │  ├─ 插入单例 dsh-better-ptc / dsh-better-ask-user / genui (@changfenhuang/dsh-genui) / timeline-experimental / app-center
│  │  ├─ 确保远程 STT/TTS 单例行（默认 deepseek-asr / deepseek-tts）
│  │  └─ 插入精简双创建预设: app-center-ordinary / app-center-professional（挂载 skills/uiux-design + skills/dsh-app-builder）
│  ├─ index.js  (esbuild <- src/host/index.ts) + typert.host.js + typert.remote-client.js
│  │  ├─ 4 域 TypertRemoteService  src/host/services.ts：appCenterApps / appCenterBuilds / appCenterHelper / appCenterSettings（含 watchEvents 实时流）+ 聚合门面 ctx.appCenter + ctx.typert.register(TYPERT)
│  │  ├─ AppCapabilitiesManager    src/host/app-capabilities.ts：按 APP 动态注册/回收 app.<appId>/* TypertRemoteService + ctx.typert 贡献（jsonSchemaToZod 校验、headless 隔离 Node 子进程、ui-rpc WS 自动唤醒）
│  │  ├─ HelperManager             src/host/helper-manager.ts（管理 Helper.app 生命周期、仅二进制哈希变化时更新、本地 Bearer IPC）
│  │  ├─ AppRegistry               ~/.dsh/app-center/ (apps/, tokens.json, state.json [含 hotkeys/appModels/llmMaxConcurrency/pluginScopes], app-sessions.json [含 hidden/scopeKey], .icon-cache/)
│  │  ├─ AppInstaller              src/host/installer.ts (GitHub / npm / 压缩包 zip-slip 校验 / 本地目录 两步暂存安装与更新)
│  │  ├─ BuiltinsCatalog           src/host/builtins.ts (扫描 builtin-apps/ 目录、一键安装与保留数据目录无损升级)
│  │  ├─ PermissionManager         manifest 能力开关 + cua 高风险交互审批 (60s timeout)
│  │  ├─ CapabilityBridge          127.0.0.1:0 HTTP (/v1/* + /v1/llm/* + /v1/capabilities/* + /v1/stt/record/* + /v1/floating/* + /v1/internal/helper/event + /v1/apps/:id/t/:token/(ui|sdk)/* + /sdk/genui-assets/:file + /v1/system/* + /v1/net/fetch) + WS (/ws 含 capability:invoke/result 帧)
│  │  ├─ Packager                  零 TCC Info.plist + TS 增量编译跳过 + SHA-256 .icns 缓存 + 组装 .app + ad-hoc codesign
│  │  └─ Scope Coordinator         动态同步 pluginScopes (betterPtc / betterAsk) 至对应子模块服务（热生效免重启）
│  └─ client.js (esbuild <- src/client/index.ts, window.__ModuleLoader__.load)
│     ├─ Typert Remote + Live Stream  ctx.remote.$mount(TYPERT_REMOTE) 挂载 4 域远程服务 + appCenterSettings/watchEvents 实时推送（彻底移除旧 /app-center RPC、3 秒轮询与 CustomEvent 总线）
│     ├─ Reactive Store & Service     src/client/store.ts (dsh-client-store) + ctx.appCenterClient 客户端服务，组件零裸 ctx 透传
│     ├─ Open Slots & Factories       src/client/contract/slots.ts：8 个 app-center.* 子槽位 + plugins.row.config (SettingsRowEntry) + SlotFactory 'app-center.embedded-app' + 复用 'better-ask-user.embedded-panel'
│     ├─ 固定与动态主槽位              sidebar.panellist (id: 'app-center') + main (key: 'app-center') + 动态 app-center-app:<id> (通过 renderFactorySlot('app-center.embedded-app', ...) 渲染融合式 34px EmbeddedAppView)
│     ├─ 隐藏会话过滤                  通过 appCenterBuilds/listHiddenSessionIds 隐藏应用内部 hidden-tag 会话，不污染 DSH 主对话侧栏
│     └─ localStorage                 dsh-app-center.mode.v1 + dsh-app-center.onboardingVersion.v1 + dsh-app-center.skipSelfVerify.v1
├─ build-panel.js           (esbuild <- src/client/build-panel-entry.tsx，独立 Swift --build-panel 浮窗复用 AgentOutputView)
└─ sdk/                     dsh-app-sdk.js (含 DSHApp.capabilities / llm / agent / stt / floating / system / net) + dsh-ui.{css,js} + dsh-quick-edit.js + .d.ts + CLI
```

## 原生 Cordis 4 + Typert 域服务架构（取代旧 `/app-center` RPC）

v0.8.0 彻底移除了旧的 `connection.rpc.handle('/app-center', ...)` 通道与 `src/host/rpc.ts`，全面迁移至官方 DSH **Cordis 4 + Typert** 协议栈：

1. **包导出与动态发现（`package.json` + `src/shared/typert.ts`）**：
   - `./typert` → `./typert.host.js`（导出 `TYPERT: TypertContribution`，包含 `schemas`、`TypertPackageModel` 与 `invocations`，由 Host 启动时通过 `ctx.typert.register(TYPERT)` 注册，支持 `ctx.typert.list()` / `getPackage()` / `toJSONSchema()` 动态反射）。
   - `./remote` → `./typert.remote-client.js`（导出 `TYPERT_REMOTE` via `createTypertRemoteInfo(spec, z)` 与 `@deepseek-ai/dsh-typert-protocol` 模块增量声明，由 Client 通过 `ctx.remote.$mount(TYPERT_REMOTE)` 挂载并进入 `ctx.typert.remotes`）。
   - `./types` → `./types/shared/types.d.ts`；`.` → `./index.js`；`./client` → `./client.js`。
2. **4 个领域 `TypertRemoteService`（`src/host/services.ts`）**：
   所有带参数方法均采用单请求对象 `(request, signal?)` 与 Zod 严格 Schema 校验（`src/shared/schemas.ts`）；**所有写操作远程调用强制校验 owner 主体**（`this.ctx.invocation && this.ctx.invocation.peer.principal.kind !== 'owner'` 时抛出 `RemoteError('app-center/forbidden', ...)`），进程内 Cordis 直调（`invocation === undefined`）放行：

   | 命名空间 / 服务键 | 方法清单 | 用途 |
   |---|---|---|
   | **`appCenterApps`** (`ctx.appCenterApps`) | `listApps`, `getApp`, `launchApp`, `quitApp`, `repackApp`, `deleteApp`, `updateAppMeta`, `updateCapabilities`, `inspectInstallSource`, `confirmInstallApp`, `cancelInstallStaging`, `checkAppUpdate`, `updateInstalledApp`, `listBuiltinApps`, `installBuiltinApp`, `pickLocalInstallPath`, `listExposedCapabilities`, `getCapabilitySchema`, `invokeCapability` | 应用全生命周期管理、外部多源安装、内置推荐目录以及 Per-APP 能力发现、Schema 查询与调用 |
   | **`appCenterBuilds`** (`ctx.appCenterBuilds`) | `startCreate`, `startIterate`, `getCreationPromptStatus`, `readVisualFile`, `getModelCatalog`, `selectSessionModel`, `listHiddenSessionIds` | 应用创建/迭代会话、视觉 Ask 本地 HTML 原型安全读取、模型目录与隐藏会话过滤表 |
   | **`appCenterHelper`** (`ctx.appCenterHelper`) | `getHelperStatus`, `ensureHelperInstalled`, `listHotkeys`, `setHotkey`, `removeHotkey`, `openAppFloating`, `closeAppFloating` | 单一常驻 Helper 生命周期、集中式全局快捷键录制/冲突检测与非抢焦悬浮胶囊控制 |
   | **`appCenterSettings`** (`ctx.appCenterSettings`) | `getState`, `setMode`, `completeOnboarding`, `setPluginScopes`, `setAppModels`, `setLlmMaxConcurrency`, `setDefaultCuaPolicy`, `resolveApproval`, `syncVoiceRemote`, `openPathInFinder`, `runDiagnostics`, `autoFixDiagnostics`, `consumePendingNav`, **`watchEvents(signal?)`** (`@Remote({ mode: 'stream' })`) | 全局设置、Onboarding v3、子模块作用域热切换、双层模型/并发上限、高风险审批、排障，以及替代轮询的实时推送流 |

   - **`appCenterSettings/watchEvents` 实时流事件（`AppCenterStreamEvent`）**：推送 `apps-changed`、`plugin-scopes-changed`、`hidden-sessions-changed`、`pending-nav`、`approvals-changed`、`hotkeys-changed`、`capabilities-changed`、`navigate-app`、`build-activity`、`state-invalidated`，彻底取代 3 秒轮询与 `window.CustomEvent` DOM 事件总线。
3. **聚合门面服务 `ctx.appCenter` 与 Cordis 事件**：
   - `AppCenterService`（`ctx.appCenter`）汇聚 `apps` / `builds` / `helper` / `settings` / `capabilities`，并向第三方宿主插件开放 `completeLlm` / `streamLlm`（走全局直连队列）、`registerInstallSourceProvider` 与 `registerLifecycleHook` 扩展点。
   - 通过 `declare module '@deepseek-ai/cordis'` 声明强类型事件：`app-center/apps-changed`、`app-center/app-launched`、`app-center/hotkey-triggered`、`app-center/approval-requested`、`app-center/plugin-scopes-changed`、`app-center/capabilities-changed`、`app-center/navigate-app`。
4. **配套子模块 Typert 化（`packages/dsh-better-ptc`、`packages/dsh-better-ask-user`）**：
   - `BetterPtc`（`ctx.betterPtc`，`betterPtc/getStatus` + owner 鉴权 `betterPtc/setGlobalEnabled`，事件 `better-ptc/scope-changed`）与 `BetterAskUserService`（`ctx.betterAskUser`，`betterAskUser/getStatus` + owner 鉴权 `betterAskUser/resolveVisual`，事件 `better-ask-user/scope-changed`）均已升级为 `TypertRemoteService` 并导出 `./typert`、`./remote`、`./types`。

## Per-APP 动态能力暴露架构（`src/host/app-capabilities.ts`）

任意已安装 APP 可在 `app.json` 中通过 `provides.actions` 声明对外能力，Host 在启动及应用安装/更新/删除时自动同步：

1. **JSON Schema → Zod 自动转换与动态 Cordis/Typert 注册**：
   - `src/shared/json-schema-zod.ts`（`jsonSchemaToZod`）将每个 action 的 `inputSchema` / `outputSchema` 转为运行时 Zod 校验器与 JSON Schema 元数据。
   - `AppCapabilitiesManager` 为每个声明了 `provides.actions` 的应用拉起独立子 Cordis Fiber，动态注册：
     - 命名空间为 `app.<appId>` 的 `TypertRemoteService`（端点 `app.<appId>/<action>`，非 `readOnly` 或远程调用执行 owner 鉴权）；
     - 写入 `ctx.typert.register({ package: 'dsh-app-center/app/' + appId, face: 'host', ... })` 的动态 `TypertContribution`。
   - 应用更新或卸载时，自动 dispose 旧 Fiber 并按新清单重建，零泄漏。
2. **双执行引擎**：
   - **`headless`（无界面隔离执行）**：校验 `<appDir>/<handler>` 的 `realpath` 严格位于 `appDir` 内后，通过 `child_process.spawn(process.execPath, [handlerPath])` 在独立 Node 子进程运行（**绝不将用户脚本 `import()` 进 Host 进程**），stdin 传入 `{ appId, appDir, action, input, bridgeUrl, appToken }` JSON，stdout 读取 `{ ok, result, error }` JSON，并施加超时（默认 `15000ms`，上限 `60000ms`）与输出字节上限。
   - **`ui-rpc`（界面内执行 + 自动唤醒）**：通过 CapabilityBridge 维护每个 `appId` 的在线 WS 连接表。在线时直接发送 `{ type: 'capability:invoke', requestId, action, input }` 并等待 `capability:result`；若 APP 离线且 `wakeMode !== 'none'`（调用方未传 `autoWake: false`），按 `wakeMode` 自动唤醒（`floating` → `openAppFloating`；`app` 或纯 `.app` 模式 → 启动 `.app`；`auto` / `sidebar` → 广播 `navigate-app` 流事件驱动客户端切换至 `app-center-app:<appId>` 面板），等待 WS 注册就绪（默认 8 秒）后再派发调用。
3. **跨 APP SDK 与参考实现**：
   - Bridge 暴露 `GET /v1/capabilities` 与 `POST /v1/capabilities/:appId/:action`，SDK 提供 `DSHApp.capabilities.{registerHandler,unregisterHandler,list,invoke}`。
   - 内置「随记」（`builtin-apps/knowledge-studio` v2.2.0）提供完整双模式参考实现：`searchNotes`（`headless` + `readOnly: true` + `handlers/search-notes.mjs`）与 `openNote`（`ui-rpc` + `wakeMode: 'auto'` + `src/main.tsx` 注册）。

## 前端 UI 组合架构（`dsh-client-ui-slots` + `dsh-client-store`）

- **声明式状态存储（`src/client/store.ts`）**：使用 `@deepseek-ai/dsh-client-store` 持有全部同步后端状态与视图状态，由 `appCenterSettings/watchEvents` 实时流增量驱动，所有 React 组件仅接收强类型 `api` / `store` / `renderSlot` / `renderFactorySlot` / `t`，**彻底消除裸 `ctx` 属性透传**。
- **客户端 Cordis 服务（`ctx.appCenterClient`）**：向同级客户端插件暴露 `store`、`api`、`askInterceptor`、`betterAskScope` 及 `selectApp` / `openCreate` / `openSettings` / `openDetail`。
- **开放标准插槽与组件工厂（`src/client/contract/slots.ts`）**：
  - **8 个开放 `SlotMap` 子槽位**：`app-center.header.actions`、`app-center.home.banner`、`app-center.home.sections`、`app-center.app.card.actions`、`app-center.app.detail.sections`、`app-center.embedded.toolbar`、`app-center.settings.sections`、`app-center.create.composer.extra`。
  - **插件行配置槽位 `plugins.row.config`**：注册 `key: 'dsh-app-center#app-center'`（`SettingsRowEntry.tsx`），在 DSH 插件管理列表内直接提供协作模式切换、Better PTC / Better Ask 作用域开关与直达设置中心入口。
  - **组件工厂 `SlotFactoryMap`**：
    - `'app-center.embedded-app'`：注册可复用的嵌入式应用视图工厂（自带 `app-center.embedded.toolbar` 子槽位），既驱动 APP 中心自身的动态侧栏面板 `app-center-app:<id>`，也允许第三方插件通过 `renderFactorySlot('app-center.embedded-app', { app })` 嵌入任意 APP。
    - `'better-ask-user.embedded-panel'`：由 `dsh-better-ask-user` 注册并在 `CreateStudio` 中通过 `renderFactorySlot` 复用渲染视觉问答卡片。

## 单一常驻 Helper 架构与零 TCC 用户 `.app`

为彻底解决 macOS 上用户每重新打包/重签名一次 `.app` 就重复触发麦克风 TCC 弹窗、各应用快捷键冲突以及侧栏模式无法使用桌面悬浮窗的问题，系统采用 **单一常驻辅助应用** 设计：

1. **安装位置与不可变签名（`src/host/helper-manager.ts`）**：
   - 安装在 `~/.dsh/app-center/helper/DSH App Center Helper.app`（Bundle ID：`com.deepseek.dsh.app-center.helper`，`LSUIElement = true`，`NSApplication.setActivationPolicy(.accessory)` 无 Dock/菜单栏图标）。
   - `NSMicrophoneUsageDescription` **仅声明在 Helper 上**；`ensureInstalled()` 仅在首次安装或 `native/bin/dsh-app-helper.sha256` 变化时才更新重签，任何用户 APP 的创建、修改或重打包都不会触碰 Helper 签名。
   - `src/host/packager.ts` 生成的用户 `.app` `Info.plist` **不再包含 `NSMicrophoneUsageDescription`**，`dsh-app-shell` 在 `WKUIDelegate.requestMediaCapturePermissionFor` 返回 `.deny`（同时由 `scripts/check.mjs` 静态守护零 TCC 约束）。
2. **Helper 控制 IPC（`native/AppCenterHelper.swift`）**：
   - 监听 `127.0.0.1` 随机端口，写入 `0600` 权限的 `~/.dsh/app-center/helper-runtime.json`（`{ pid, port, token, binarySha, capabilities }`），所有请求使用恒定时间 `Authorization: Bearer <token>` 鉴权。
   - **音频录制**：`POST /helper/mic/start`（AVAudioEngine 16 kHz 单声道 Int16 采集）、`GET /helper/mic/level`、`POST /helper/mic/stop`（返回 16-bit mono RIFF/WAV base64）、`POST /helper/mic/cancel`。
   - **集中式全局快捷键**：`POST /helper/hotkeys/sync`（Carbon `RegisterEventHotKey`，返回 `{ ok, registered, conflicts }`）。按键触发时 POST 到 Bridge `POST /v1/internal/helper/event`（`X-DSH-Helper-Token` 鉴权），由 Bridge 调度 `toggle-floating` / `focus-app` 并经 WS 广播给对应应用客户端。
   - **非抢焦悬浮胶囊/浮窗**：`POST /helper/floating/{open,toggle,resize,close}`，创建无边框透明 `FloatingNSPanel` + `DragAwareWKWebView`（自动注入 `window.dshFloating.{resize,close,setPosition,startDrag,onFilesDropped}`）。
3. **双 Swift 二进制编译防漏编门禁**：
   - 修改 `native/AppCenterShell.swift` 或 `native/AppCenterHelper.swift` 后**必须运行 `./native/build.sh`**，刷新 `native/bin/dsh-app-shell.sha256` 与 `native/bin/dsh-app-helper.sha256` 并执行 `--version` 与 `--self-test`；`npm run check` 自动核对两份 SHA-256 指纹。

## 可复用子包与官方 GenUI 集成（`packages/` + `@changfenhuang/dsh-genui`）

- **`packages/dsh-app-ui`（`@deepseek-ai/dsh-app-ui`）**：导出 `.`、`./styles.css` 与 `./browser`，提供 `ResizablePanel` / `ResizeHandle` / `useResizableWidth` / `AgentOutputView` / `CompactChatDock` / `QuickEditOverlay` / `MarkdownRich` / `TimelineView` / `VoiceButton`。
- **官方 `@changfenhuang/dsh-genui`**：在 `cordis.patch.yml` 挂载 `{ id: genui, name: '@changfenhuang/dsh-genui' }`；Host Bridge 通过扁平文件名白名单离线代理 `/sdk/genui-assets/:file`；APP 内通过 `@changfenhuang/dsh-genui/embed`（`GenuiBlock`）渲染 ```` ```dsh-ui ```` 交互图表。

## 严格两层 AI 模型与隐藏标签会话架构

1. **Tier 1：无状态工具型任务 → 纯直连 LLM API（零会话 + 全局并发队列 + 结构化 JSON 自动回退重试）**：
   - `state.json` 持久化 `appModels`（`primary` 默认 DeepSeek Flash `high`，`auxiliary` 默认 DeepSeek Flash `low`）与 `llmMaxConcurrency`（默认 `20`，范围 `1–100`）。
   - 所有 APP 发起的 `POST /v1/llm/complete` / `stream` 共享全局 abort-safe FIFO `AsyncConcurrencyQueue`；`complete` 支持 `json` / `responseFormat` / `jsonSchema` 原生结构化输出、不支持时静默回退 prompt 约束及默认 3 次自动纠偏重试（失败返回 `502 LLM_INVALID_JSON`）。
2. **Tier 2：多轮交互对话与工具型 Agent → 隐藏标签 DSH 会话**：
   - `POST /v1/agent/sessions` 默认写入 `hidden: true` + `scopeKey` 并提供完整 CRUD；客户端通过 `appCenterBuilds/listHiddenSessionIds` 与 `hidden-sessions-changed` 实时流将其从 DSH 主对话侧栏过滤。

## 主视图融合托管与本地 Bridge 路由（`src/host/bridge.ts`）

监听 `127.0.0.1:0`，原子写入 `~/.dsh/app-center/runtime.json`（`0600`）。除 `GET /v1/health`、路径 token 托管路由与 `X-DSH-Helper-Token` 内部事件路由外，其余均要求 `Authorization: Bearer <appToken>` + `X-DSH-App-Id`（`timingSafeEqual`）。

| 路由 | 方法 | 能力/鉴权 | 说明 |
|---|---|---|---|
| `/v1/health` / `/v1/app/me` | `GET` | 公开 / 鉴权 | 健康探测 / 当前 APP 清单与权限 |
| `/v1/apps/:appId/t/:token/(ui\|sdk)/*` | `GET` | 路径 token | 托管侧栏 iframe 与 Helper 悬浮窗静态资源及相对子资源（自动注入 `window.__DSH_APP_EMBED__`） |
| `/v1/capabilities` | `GET` | 鉴权 | 列出所有已安装 APP 暴露的能力元数据与 JSON Schema（可选 `?appId=...`） |
| `/v1/capabilities/:appId/:action` | `POST` | 鉴权 | 跨 APP 调用目标应用暴露的 `headless` 或 `ui-rpc` 能力（含 Zod 校验与自动唤醒） |
| `/v1/llm/models` / `/v1/llm/complete` / `/v1/llm/stream` | `GET` / `POST` | `agent` | 查询双层模型与队列状态 / 经全局 FIFO 并发队列直连 `ctx.llm.stream`（零会话 + JSON 自动回退重试） |
| `/v1/agent/sessions` 及 `:id/*` | `GET`/`POST`/`PATCH`/`DELETE` | `agent` | 隐藏标签会话 CRUD、标准化消息历史、提问、取消与模型目录 |
| `/ws` | `WS` | 鉴权 + 归属 | RFC 6455 WebSocket 实时订阅会话事件、Helper 广播及 `capability:invoke` / `capability:result` 双向帧 |
| `/v1/stt/record/{start,level,stop,cancel}` / `/v1/stt/{catalog,transcribe}` / `/v1/tts/synthesize` | `GET` / `POST` | `stt` / `tts` | 零 TCC Helper 录音代理、远程语音转写与合成 |
| `/v1/floating/{open,toggle,resize,close}` / `/v1/internal/helper/event` | `POST` | 鉴权 / Helper Token | Helper 悬浮胶囊控制与内部事件回调 |
| `/v1/cua/{status,run}` / `/v1/schedule/*` / `/v1/skills/list` / `/v1/mcp/list` | `GET`/`POST`/`PATCH`/`DELETE` | 对应能力 | CUA 高风险分级审批执行、定时任务、Skills 与 MCP 列表 |
| `/v1/apps/:appId/t/:token/sdk/genui-assets/:file` | `GET` | 路径 token / 公开 | 离线代理 `@changfenhuang/dsh-genui` `lib/assets/*.js` |
| `/v1/system/{pick-file,save-file,read-file,write-file,list-dir,delete-file,rename-file,mkdir,reveal-in-finder,open-external}` | `POST` | 鉴权 | 作用域安全文件系统（支持 50 MiB 读取、默认隐藏 `.obsidian`/`.trash`、防根目录/主目录/`appDir` 删除） |
| `/v1/net/fetch` | `POST` | 鉴权 | 免跨域 HTTP/HTTPS 代理（DNS + 重定向校验拦截私网与元数据 IP） |
| `/v1/ui/build-panel` / `/v1/app/iterate` | `GET` / `POST` | 鉴权 | 独立 Swift 构建浮窗页面托管与圈选速改迭代触发 |

## 平台、安全与样式硬约束

- **双层 macOS 门禁**：`package.json` `dsh.bundle.platforms` 仅 `["darwin"]`；Host 与 Client 启动门禁仅限 macOS。
- **Cordis 4 严格注入安全**：Host 与 Client 均严禁直接读取未声明 `inject` 的 `ctx.<service>`。
- **纯主题 Token 与 `/uiux-design` 样式**：`src/client/**` 与 `packages/dsh-app-ui/dist/index.js` 严禁写死 hex / rgb 颜色（全量映射 `--dsw-alias-*`），零左侧彩条、零回弹过冲、标准密度与 `tabular-nums`。
- **视觉原型、能力脚本与 GenUI 安全边界**：本地原型限制 `.html`/`.htm` + `realpath` 校验 + ≤ 256 KiB；`headless` 能力脚本严格 `realpath` 限制于 `appDir` 且仅在隔离 Node 子进程运行；GenUI 资源路由使用扁平文件名白名单正则防目录穿越。
