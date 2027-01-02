# 架构：已实现系统设计与边界

## 整体分层（已实现 · v0.10.0）

环境：macOS（`darwin`），DSH Desktop `^0.4.0-rc.1`，Node.js `>=22`，Cordis `4.3.0`（冒号关联服务键 `remote:<ns>`、`fiber.signal`、`EventOptions`；启动类任务不进 `fiber.task()` 防卸载自锁）+ 原生 DSH Typert (`@deepseek-ai/dsh-typert-protocol` / `@deepseek-ai/dsh-typert-registry`) + `dsh-client-ui-slots` + `dsh-client-store`。

```text
DSH Desktop (macOS)
├─ packages/ (子模块、共享 UI 积木包与独立 npm 应用插件)
│  ├─ dsh-better-ptc          Git Submodule：BetterPtc extends TypertRemoteService (betterPtc/*) + 运行时动态作用域过滤
│  ├─ dsh-better-ask-user     Git Submodule：BetterAskUserService extends TypertRemoteService (betterAskUser/*) + 'better-ask-user.embedded-panel' + watchTimeout
│  ├─ dsh-app-center-ui       独立 UI NPM 包（`dsh-app-center-ui`）：AppTopbar / AppSidebar / SidebarListItem / UiButton / UiBadge / UiSegmented / UiTabs / UiEmptyState / UiSectionHeader / UiRecommendationGrid·UiRecommendationCard (`list` | `card`) / ChatComposer / AgentOutputView (`resolveImageUrl`) / CompactChatDock / QuickEditOverlay / ResizablePanel / UiSelect·UiSwitch·UiInput·UiNumberInput / WorkflowDagCanvas (`fitKey` 拖拽平移与缩放) & runWorkflowDag / createBridgeStreamTracker / createVersionedAppStore & scopedStorageKey / initUnifiedTopbar / VoiceButton / MarkdownRich / TimelineView + 全局 6px 透明无框细滚动条与克制动效令牌
│  └─ apps/dsh-app-*          7 款旗舰应用的唯一源码真源与独立可发布 npm 插件包（cordis.patch.yml 仅声明自身单行 app-<id>，零底座重复 insert，依赖 dsh-app-center 基建 + Git 双层 upstream 3-Way AI 平滑升级；主包仅打包其源码样本供 Agent 参考，不含 ui/dist）
│     ├─ dsh-app-knowledge-studio  「随记」v2.5.0：Obsidian Vault（图片/音视频/PDF 多媒体内联 + `/v1/system/file` Range 流式）+ TipTap（静默防抖保存）+ 单行筛选 `GraphView` + 保原文入库（attachments/ + 3,000 字/300 tok 打标护栏 + IngestQueueCard 分步进度）+ OCR/headless extractSource·saveNote + 悬浮胶囊
│     ├─ dsh-app-paper-reader      「论文阅读」v2.6.2：书架 + LLM 智能推荐（`UiRecommendationGrid` `list`/`card`）+ 纯直连翻译 + OCR + `minimal`+`reasoningEffort: 'low'` 极速增量上下文 Q&A + Agentic `delegate_to_dsh` 委派研究
│     ├─ dsh-app-live-island       「执行悬浮窗」v1.2.2 (floating)：三态灵动悬浮窗 + 多会话 Timeline + DSH 快捷指令栏
│     ├─ dsh-app-snap-pilot        「智能截图」v1.3.2 (floating, cuaPolicy: allow_always)：preCapture 零闪屏区域锚定截屏 + 标注多贴图 + Apple→DeepSeek 两阶段 OCR + 开放动作栏
│     ├─ dsh-app-flow-pilot        「智流」v1.2.2 (cuaPolicy: allow_always)：交互式 WorkflowDagCanvas（`fitKey` 居中/拖拽平移/光标缩放）并行编排 + 定时巡检 + 隔离批处理 + 悬浮接管条
│     ├─ dsh-app-rehearsal-coach   「实战演练」v1.2.2 (cuaPolicy: allow_always)：向导式项目 + Auto-VAD 连续语音对话 + TTS 轮转 + GenUI 评分卡 + 悬浮提词条
│     └─ dsh-app-audio-notes       「听记」v1.0.0：音视频拖入 + 麦克风 / macOS 系统内录（CoreAudio Process Tap 含单应用锁定）/ 组合双轨实时转写 + 多场景要点/待办 + 保原文精修 + SQLite FTS5 跨录音检索与溯源提问 + 悬浮胶囊
├─ @changfenhuang/dsh-genui   官方 GenUI 依赖包（cordis.patch.yml 以命名空间回退行 id: app-center-genui + disabled: !!js 自动退让守卫挂载；Bridge /sdk/genui-assets/:file 离线代理懒加载资源）
├─ native/ (双原生 Swift 二进制 + 双 SHA-256 防漏编门禁)
│  ├─ AppCenterHelper.swift -> bin/dsh-app-helper (+ .sha256)
│  │   └─ 唯一常驻 ~/.dsh/app-center/helper/DSH App Center Helper.app (LSUIElement，集中持有麦克风/自适应 VAD 自动监听/截屏/剪贴板/划词/全局热键/悬浮窗)
│  └─ AppCenterShell.swift  -> bin/dsh-app-shell (+ .sha256)
│      └─ 零 TCC 通用 APP 外壳（主动拉起 DSH、排障兜底、hiddenInset 安全区）+ --approval-dialog + --build-panel
├─ dsh-app-center (基础设施 bundle, exports: . / ./client / ./app-plugin / ./app-plugin-client / ./types / ./typert / ./remote)
│  ├─ cordis.patch.yml        禁用原生 ui-user-questions + 顶层无 insert 纯配置覆写 remote STT·TTS + 命名空间自动退让伴生行 app-center-better-ptc / app-center-better-ask-user / app-center-genui（零官方/独立插件行重叠，防 bundle-in-use 卸载互锁）+ app-center + 双创建预设（挂载 skills/uiux-design + skills/dsh-app-builder）
│  ├─ index.js  (src/host/) + typert.host.js + typert.remote-client.js + app-plugin.js
│  │  ├─ 5 域 TypertRemoteService  src/host/services.ts：appCenterApps / appCenterBuilds / appCenterHelper / appCenterSettings（含 watchEvents 实时流） / appCenterCapabilities + 聚合门面 ctx.appCenter
│  │  ├─ AppCapabilitiesManager    src/host/app-capabilities.ts：Skill 渐进式能力暴露（ctx.skills.registerProvider `dsh-app-center-apps` → `dsh-app-<appId>` + 单一通用工具 `app_center_call`）、策略治理、作用域隔离 `delegate_to_dsh` 与精选 `exposeToSelfRuntime`，以及 headless 隔离 Node 子进程 / ui-rpc WS 执行器
│  │  ├─ DeepSeek Standalone APIs  src/host/deepseek-api.ts：复用 DSH `llm-deepseek` 凭据调用 `/v1/tools/ocr` 与 `/v1/tools/search`（text 模式自动降级 `ctx.web.search`）
│  │  ├─ HelperManager / AppRegistry / AppInstaller / BuiltinsCatalog / PluginSync / PermissionManager / Packager
│  │  └─ CapabilityBridge          127.0.0.1:0 HTTP (/v1/* + /v1/ocr + /v1/ocr/local + /v1/search + /v1/settings + /v1/stt/auto-listen/* + /v1/llm/* + /v1/capabilities/* + /v1/dsh/* + /v1/capture/* + /v1/screenshot-actions/* + /v1/hotkey-runner/* + /v1/floating/* + /v1/system/* + /v1/net/fetch) + WS (/ws 含 stt:auto-listen / dsh:timeline-update / capability:invoke·result 帧)
│  └─ client.js (src/client/) + build-panel.js + hotkey-runner.js + app-plugin-client.js
│     ├─ Typert Remote + watchEvents 实时推送流 + dsh-client-store + 8 个开放槽位 + plugins.row.config / plugins.bundle.config + SlotFactory 'app-center.embedded-app'
│     ├─ 统一 44px 单行顶栏握手（dsh-topbar-ready + hostRightInset）+ 原生 Agent 化主页（顶部 Hero Omnibox `@`/`/` + 已安装/发现 Tab + 全宽中枢对话工作区与可折叠 `SessionHistoryPanel`，会话 `hidden: false`）+ 4-Tab 详情（含声明式 settings 与 CUA 直显开关）+ Onboarding v4 + lucide-react 图标 + 全量 Portal 弹层 DSH 令牌桥接
│     └─ 隐藏会话过滤（appCenterBuilds/listHiddenSessionIds，排除 delegated 主会话）
└─ sdk/                     dsh-app-sdk.{js,mjs,d.ts} (含 ocr/search/stt.*AutoListen/settings/capabilities/capture/screenshotActions/dsh/llm/agent/floating/system/net) + dsh-ui.{css,js} + dsh-quick-edit.js + CLI
```

## 原生 Cordis 4.3 + Typert 5 域服务架构

1. **包导出与动态发现（`package.json` + `src/shared/typert.ts`）**：
   - `./typert` → `./typert.host.js`（导出 `TYPERT` 并注册至 `ctx.typert`）；`./remote` → `./typert.remote-client.js`（Client 经 `ctx.remote.$mount(TYPERT_REMOTE)` 挂载）；`./app-plugin` 与 `./app-plugin-client` 支撑独立 npm 应用插件共享宿主运行时；所有写操作远程调用强制校验 `owner` 主体。
2. **5 个领域 `TypertRemoteService`（`src/host/services.ts`）**：
   - **`appCenterApps`**：应用生命周期、元数据/能力编辑、声明式设置读写（`getAppSettings`/`updateAppSettings`）、双层 `upstream` 3-Way AI 平滑升级（`startUpgradeApp`/`resetAppToUpstream`/`dismissPendingUpgrade`）、多源安装与官方 7 款旗舰应用三层一键安装（`pluginManager` → npm tarball → 本地回退）。
   - **`appCenterBuilds`**：APP 中心中枢可见会话（`startHubChat` / `listHubSessions` / `updateHubSession` / `deleteHubSession`，`hidden: false`）、创建/迭代会话、视觉 Ask 本地 HTML 原型安全读取、模型目录与 `listHiddenSessionIds`。
   - **`appCenterHelper`**：Helper 安装与状态、两层全局快捷键、AI 一步快捷键编排（`planHotkeyWorkflow`）与悬浮窗控制。
   - **`appCenterSettings`**：模式、Onboarding v4、子模块动态作用域、双层模型/并发上限、默认 CUA 策略、审批、排障与 `@Remote({ mode: 'stream' }) watchEvents` 实时推送流。
   - **`appCenterCapabilities`**：统一插件能力目录、Schema、策略治理与调用（`listCatalog` / `listCapabilities` / `getCapabilitySchema` / `invokeCapability` / `getPolicy` / `updatePolicy`）。
3. **聚合门面 `ctx.appCenter` 与 Cordis 4.3 约束**：
   - 开放 `completeLlm` / `streamLlm`、`registerInstallSourceProvider`、`registerLifecycleHook` 与 `registerScreenshotAction(spec)`；Client/Host 全量遵循冒号关联服务键（`remote:<ns>`）、`EventOptions` 对象与 `ctx.fiber.signal` 取消联动（启动类 I/O 不包进 `ctx.fiber.task()`，避免阻塞 `ctx.effect` disposer 中的 `runtime.dispose()` 导致卸载自锁）。

## Skill 渐进式能力暴露、权限治理与 DSH 委派（`src/host/app-capabilities.ts`）

为彻底消除“安装 APP 越多 → DSH 全局工具列表越膨胀、Token 开销越大”的问题，能力暴露已升级为 **动态 Skill + 单一通用工具** 架构：

1. **动态 Skill 注册（`ctx.skills.registerProvider` / `dsh-app-center-apps`）**：
   - 凡某已安装 APP 在 `provides.actions` 中至少有 1 个动作开启 `allowDsh` 或 `allowOtherApps`，`AppCapabilitiesManager` 动态生成一个名为 **`dsh-app-<appId>`** 的 Skill 候选条目（摘要极轻，仅列名称与简介）；当模型需要调用该应用时才按需加载其完整动作列表与 JSON Schema。
   - 应用安装、卸载或策略变更时立即调用 `skillProviderControl.invalidate()` 刷新目录。
2. **单一通用执行工具 `app_center_call`**：
   - 通过 `ctx.tools.include`（及回退注册）按作用域暴露唯一通用工具 **`app_center_call({ appId, action, input })`**（`host: 'independent'`，`isConcurrencySafe` 动态映射目标动作的 `readOnly`）：
     - 在 **APP 中心中枢与构建会话**调用时：享有与 APP 互调同级权限，放行 `allowOtherApps === true || allowDsh === true`（高风险 CUA 仍走审批）；
     - 在 **外部普通 DSH 主对话**调用时：严格校验目标动作 `allowDsh === true` 保持隔离；
     - 在 **APP 运行时会话**调用时：双向校验目标 `allowOtherApps === true` 与调用方 2 级白名单（`allowCallOtherApps` / `callOtherAppsScope` / `allowedTargets`，同应用自调用豁免）。
   - 少量核心专属工具支持通过 `exposeToSelfRuntime: true` + `runtimeToolName` 仅对该应用自身的隐藏运行时会话注册（配合 `selfRuntimeToolsCache` 缓存工具定义防止 PTC `run_code` 丢失工具身份）。
3. **双执行引擎（`headless` / `ui-rpc`）**：
   - **`headless`（写盘/查询首选）**：`realpath` 围栏校验 `<appDir>/<handler>` 后，经 `child_process.spawn(process.execPath, [handlerPath])` 在隔离 Node 子进程执行（stdin/stdout JSON，绝不 `import()` 用户脚本，避免多窗口 `ui-rpc` 路由竞争）。
   - **`ui-rpc`（界面跳转/聚焦用）**：经 Bridge WS 派发 `capability:invoke` / 接收 `capability:result`，离线时按 `wakeMode`（`auto` / `sidebar` / `floating` / `app` / `none`）自动唤醒。
4. **DSH 深度研究委派与多会话总控**：
   - `allowDshDelegation`（默认 `true`）驱动 Bridge `POST /v1/dsh/{delegate-session,open-session,prompt-session}`、`GET /v1/dsh/{delegated-sessions,live-sessions}`（`delegate-session` 创建**可见主会话 `hidden: false`**，绝不进入隐藏过滤表）及作用域隔离工具 `delegate_to_dsh`。

## DeepSeek 官方工具 API 与 Helper 免手动 VAD 连续语音

1. **DeepSeek 独立工具代理（`src/host/deepseek-api.ts`）**：
   - 自动从 `ctx.settings.get('llm-deepseek')`、`ctx.credentials.resolve/get` 与环境变量解析 DeepSeek `apiKey` 和 `baseURL`。
   - **`POST /v1/ocr`（`DSHApp.ocr.recognize`）与 `POST /v1/ocr/local`（`DSHApp.ocr.recognizeLocal`）**：`/v1/ocr/local` 经 Helper 原生 Apple Vision（`POST /helper/ocr/apple`）提供毫秒级离线图像文字识别（支持围栏校验后的 `filePath`、`dataUrl` 或 `base64`）；`/v1/ocr` 默认转发 DeepSeek `/v1/tools/ocr`（原生直通 PDF/DOC/DOCX/PPT/PPTX/图片，支持 `engine: 'deepseek' | 'apple' | 'auto'`，其中 `'auto'` 对图片优先 Apple Vision 并在空文本/不可用时自动回退 DeepSeek）。
   - **`POST /v1/search`（`DSHApp.search.web`）**：转发至 DeepSeek `/v1/tools/search`（`mode: 'text' | 'text_to_image' | 'image_to_image'`）；当 `mode === 'text'` 遇凭据缺失或上游不可用时，**自动无缝回退至 DSH 内置 `ctx.web.search`** 并归一化返回 `{ ok, mode, query, results, provider }`。
2. **单一常驻 Helper 与原生自适应 VAD 自动监听（`native/AppCenterHelper.swift` + `src/host/helper-manager.ts`）**：
   - Helper 安装于 `~/.dsh/app-center/helper/DSH App Center Helper.app`（唯一声明麦克风 TCC，用户 `.app` 零 TCC）。
   - `MicCaptureManager` 新增持续自适应噪声基线 VAD + **400ms pre-roll 环形缓冲**（防吞首字），暴露 `POST /helper/mic/auto-listen/{start,pause,resume,stop}` 并经 `POST /v1/internal/helper/event` → Bridge WS 广播 `{ type: 'stt:auto-listen', event: 'speech-start' | 'speech-end' | 'utterance' | 'level' | 'error', text?, ... }`（`transcribe: true` 时在 Host 侧自动完成远程 ASR 转写）。
   - 播报 TTS 时前端调用 `DSHApp.stt.pauseAutoListen()` / `resumeAutoListen()` 避免外放回声自激，戴耳机场景支持 `bargeIn: true` 即时打断。

## 前端 UI 组合架构与统一 `44px` 融合顶栏

- **单行 `44px` 融合顶栏**：`EmbeddedAppView` 与应用内 `initUnifiedTopbar()` 通过 `?embedded=1&unifiedTopbar=1&topbarHeight=44&hostRightInset=<px>` + `postMessage({ type: 'dsh-topbar-ready', height: 44 })` 双向握手，彻底消除双层叠顶栏；独立 `.app` `hiddenInset` 模式下由 SDK 注入 `--dsh-safe-top-left: 78px` 与 `--dsh-safe-top-right: 48px`。
- **原生 Agent 化主页与全宽中枢工作区**：主页顶部常驻居中 Hero Omnibox（`ChatComposer variant="hero"`，支持 `@` 已安装 APP 芯片与 `/` 分组快捷指令），下方切换「已安装」与「发现」（7 款官方旗舰三层一键安装 + 二创入口 + 创意积木起点 + 外部导入）；发消息即进入全宽中枢工作区（左侧可折叠 `SessionHistoryPanel`，会话 `hidden: false` 与 DSH 主侧栏双向同步），中枢运行结束（`running: true → false`）或返回主页时自动刷新状态，Host 侧 `AppCapabilitiesManager.reconcileDiscoveredApps()` 即时发现新落盘 APP（如 `init-app.mjs` React/TSX 零等待脚手架生成）并同步能力 Skill、热键与侧栏槽位。
- **响应式存储、开放插槽、Portal 桥接与图标统一**：`src/client/store.ts`（`dsh-client-store`）+ `watchEvents` 流驱动视图，开放 8 个 `app-center.*` 子槽位、`plugins.row.config` / `plugins.bundle.config` 与 `'app-center.embedded-app'` `SlotFactory`；全部 `dsh-app-center-ui` Portal 弹层（`dui-trigger-popover-portaled` / `dui-history-drawer-portaled` / `dui-ui-select-menu-portaled` / `dui-model-popover-portaled`）统一桥接至 DSH `--dsw-alias-*` 令牌；全部 UI 图标迁移至 `lucide-react`，表单全面采用自定义 `UiSelect` / `UiSwitch` / `UiInput`。

## 本地 Bridge 核心路由（`src/host/bridge.ts`）

监听 `127.0.0.1:0`，原子写入 `~/.dsh/app-center/runtime.json`（`0600`）。除 `GET /v1/health`、路径 token 托管与 `X-DSH-Helper-Token` 内部路由外，均要求 `Authorization: Bearer <appToken>` + `X-DSH-App-Id`（`timingSafeEqual`）。

| 路由 | 方法 | 能力/鉴权 | 说明 |
|---|---|---|---|
| `/v1/health` / `/v1/app/me` | `GET` | 公开 / 鉴权 | 健康探测 / 当前 APP 清单与权限 |
| `/v1/apps/:appId/t/:token/(ui\|sdk)/*` | `GET` | 路径 token | 托管侧栏 iframe 与 Helper 悬浮窗静态资源及相对子资源（自动注入 `window.__DSH_APP_EMBED__`） |
| `/v1/settings` | `GET` / `PATCH` | 鉴权 | 读取/更新声明式应用设置（持久化于 `<appDir>/data/settings.json`，变更同步推送前端 `DSHApp.settings.onChange`） |
| `/v1/ocr` / `/v1/ocr/local` / `/v1/search` | `POST` | 鉴权 | DeepSeek 官方 OCR（支持 `engine: 'deepseek' \| 'apple' \| 'auto'`）、Helper 原生 Apple Vision 本地 OCR 与 Search API（text 模式自动降级 `ctx.web.search`） |
| `/v1/stt/auto-listen/{start,pause,resume,stop}` | `POST` | `stt` | Helper 原生自适应 VAD 连续语音监听控制（事件经 `/ws` `stt:auto-listen` 推送） |
| `/v1/audio/{sources,capture/*,upload,import-transcribe,stream}` | `GET/POST` | `stt` | 多轨录音（麦克风 / CoreAudio Tap 系统内录 / 组合双轨实时转写）、`AVAssetReader` 音视频抽音轨切片转写与 HTTP 206 Range 流式播控（事件经 `/ws` `audio:capture` / `audio:import` 推送） |
| `/v1/stt/record/{start,level,stop,cancel}` / `/v1/stt/{catalog,transcribe}` / `/v1/tts/synthesize` | `GET` / `POST` | `stt` / `tts` | 零 TCC Helper 手动录音、远程语音转写与合成 |
| `/v1/llm/models` / `/v1/llm/complete` / `/v1/llm/stream` | `GET` / `POST` | `agent` | 双层模型目录与队列状态 / 全局 FIFO 并发队列直连 LLM（零会话 + JSON 3 次纠偏 + 独立 `reasoningEffort` 覆盖） |
| `/v1/agent/sessions` 及 `:id/*` | `GET`/`POST`/`PATCH`/`DELETE` | `agent` | 隐藏标签会话 CRUD（支持 `preset: 'minimal' \| 'standard' \| 'ptc'` 与独立 `reasoningEffort` 覆盖）、消息历史、提问（`steer`/`queue`）、取消与模型切换 |
| `/v1/capabilities` / `/v1/capabilities/:appId/:action` | `GET` / `POST` | 鉴权 + 策略校验 | 按跨 APP 白名单过滤的能力列表与调用（自调用豁免，拒绝返回 `403 CAPABILITY_FORBIDDEN`） |
| `/v1/dsh/{delegate-session,open-session,delegated-sessions,live-sessions,prompt-session}` | `GET` / `POST` | 鉴权 / 策略 | 可见 DSH 主会话委派跳转、实时多会话 Timeline 聚合与跨会话指令发送 |
| `/v1/capture/{screen,clipboard}` / `/v1/screenshot-actions/*` | `GET` / `POST` | 鉴权 + 策略 | Helper 截屏（返回选区坐标 `region` 并围栏落盘 `data/captures/` + `latest.meta.json`）、剪贴板与开放截图快捷动作协议 |
| `/v1/floating/{open,toggle,resize,close,hide,show,set-position}` / `/v1/hotkey-runner/*` / `/v1/internal/helper/event` | `GET` / `POST` | 鉴权 / Helper | Helper 多实例悬浮窗控制（按 `windowId` 隔离、`x/y` 选区精确锚定与 `closeAll`）、一体化 Spotlight Hotkey Runner 与内部事件回调 |
| `/v1/cua/{status,run}` / `/v1/schedule/*` / `/v1/skills/list` / `/v1/mcp/list` | `GET`/`POST`/`PATCH`/`DELETE` | 对应能力 | CUA 高风险分级审批、定时任务、Skills 与 MCP |
| `/v1/system/file` | `GET` / `HEAD` | 路径/query token 或鉴权 | 本地多媒体文件直出与流式传输（白名单图片/音频/视频/PDF，最高 **512 MiB**，支持 RFC 7233 `Range` → `206 Partial Content` 拖动定位、敏感路径拦截与 CSP 沙箱；SDK 提供 `DSHApp.system.getFileUrlSync`/`getFileUrl`） |
| `/v1/system/{pick-file,save-file,read-file,write-file,list-dir,delete-file,rename-file,mkdir,reveal-in-finder,open-external}` | `POST` | 鉴权 | 作用域安全文件系统（50 MiB 内存读写上限、过滤点目录、防根目录删除） |
| `/v1/net/fetch` / `/sdk/genui-assets/:file` | `POST` / `GET` | 鉴权 / 路径 token | 免 CORS 网络代理（拦截私网/元数据 IP）/ GenUI 离线资源代理 |
| `/ws` | `WS` | 鉴权 + 归属 | 实时订阅会话事件、`stt:auto-listen`、`dsh:timeline-update`、Helper 广播与 `capability:invoke`/`result` 帧 |

## 平台、安全与样式硬约束

- **双层 macOS 门禁**：`package.json` `dsh.bundle.platforms` 仅 `["darwin"]`；Host 与 Client 启动门禁仅限 macOS。
- **双 Swift SHA-256 防漏编 + 零 TCC 守护**：修改任一 `.swift` 文件后必须跑 `./native/build.sh`；`npm run check` 校验双 `.sha256` 指纹与用户 `.app` 零 TCC 约束。
- **纯主题 Token 与隔离边界**：`src/client/**` 严禁硬编码 hex/rgb；本地视觉原型限 `.html`/`.htm` + `realpath` + ≤ 256 KiB；`headless` 脚本严格 `realpath` 隔离在独立 Node 子进程执行。
- **APP 数据存储与入库/Token/UX 约定**：大数据量/结构化数据（> 数百条记录、日志、历史、FTS5 全文索引、分块、截图元数据、遥测）优先在 `headless` 脚本中使用 Node 22+ 内置 `node:sqlite` `DatabaseSync` + WAL 存 `<appDir>/data/<name>.db`（参数化查询、`data/` 忽略入库）；入库保原文（非 MD 原件存 `attachments/`，AI 摘要仅放 metadata），辅助 LLM 调用严格截断输入（≤ 3,000 字）并传 `maxTokens`（300–450），后台入库脚本只回传短回执与摘录；异步任务用分步进度卡、自动保存静默落盘（error-only toast）、拖拽遮罩在 `drop`/`dragend`/`blur` 必复位、`dsh-app-center-ui` 窄栏弹层（如 `SessionHistoryPanel`）走 `createPortal(..., document.body)` + `fixed` 视口夹紧。
