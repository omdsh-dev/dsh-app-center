# 路线图与未决问题

## 已完成（`0.10.x` 平台积木底座 + Skill 化能力暴露 + DeepSeek OCR/Search + 免手动 VAD + 示范样本体系）

- **Skill 渐进式能力暴露（取代每动作全局工具膨胀）**：
  - `src/host/app-capabilities.ts` 通过 `ctx.skills.registerProvider`（`dsh-app-center-apps`）为每个开启 `allowDsh` 或 `allowOtherApps` 的 APP 动态暴露一个轻量 Skill **`dsh-app-<appId>`**，搭配全系统唯一的通用执行工具 **`app_center_call({ appId, action, input })`**，安装再多 APP 也不再导致 DSH 全局工具列表膨胀；保留聚焦的 `exposeToSelfRuntime` + `runtimeToolName`（修复 PTC `run_code` 工具身份缓存）与作用域隔离工具 `delegate_to_dsh`。
- **标准化 DeepSeek 官方独立工具 API（`src/host/deepseek-api.ts` + Bridge + SDK）**：
  - 新增 `POST /v1/ocr` → **`DSHApp.ocr.recognize`**（复用 DSH `llm-deepseek` 凭据调用 `/v1/tools/ocr`，原生直通 PDF、DOC/DOCX、PPT/PPTX 与常见图片，支持 `text_recognition` / `rich_layout_recognition`，免本地 PDF 转换工具）。
  - 新增 `POST /v1/search` → **`DSHApp.search.web`**（调用 `/v1/tools/search`，支持 `text` / `text_to_image` / `image_to_image`，`text` 模式自动降级至 `ctx.web.search`）。
- **Helper 原生自适应 VAD 免手动连续语音监听**：
  - `native/AppCenterHelper.swift` `MicCaptureManager` 新增持续自适应噪声基线 VAD + 400ms pre-roll 缓冲，Bridge 新增 `POST /v1/stt/auto-listen/{start,pause,resume,stop}` 与 WS `stt:auto-listen` 实时事件推送，SDK 新增 **`DSHApp.stt.{startAutoListen,pauseAutoListen,resumeAutoListen,stopAutoListen,onAutoListenEvent}`**（支持 TTS 播报防回声 pause/resume 与可选耳机 `bargeIn`）。
- **`dsh-app-center-ui` 核心生产积木补齐**：
  - 新增 **`UiSelect` / `UiSwitch` / `UiInput` / `UiNumberInput`**（100% 令牌、零原生 `<select>`、向上翻转防截断、零内层焦点环）、**`createBridgeStreamTracker`**（统一 WS 流式状态机，禁止手写帧解析）、**`createVersionedAppStore` + `scopedStorageKey`**（`<appDir>/data/*.json` 版本化信封 + 串行写队列 + 防抖跨窗同步）与 **`initUnifiedTopbar`**（单行 `44px` 顶栏与宿主题/安全区握手）；`ResizablePanel` 默认左 `280px` / 右 `440px` 且支持无硬上限拖拽。
- **两层插件边界收口与 DSH 卸载零互锁（APP Center 纯基建 + 独立发布 APP 单行插件）**：
  - 6 款旗舰应用彻底移除重复的 `builtin-apps/` 副本，以 `packages/apps/dsh-app-*` 作为唯一源码真源独立打包发布为 npm DSH 插件（`scripts/apps.mjs` + `.github/workflows/release-packages.yml` OIDC 独立发版）；其 `cordis.patch.yml` 均严格收敛为仅声明自身单行（`app-<id>`），主包 `cordis.patch.yml` 移除与 DSH 官方内置 bundle 撞车的 9 行 `insert` 改为顶层纯配置覆写，本地新建/导入 APP 不再注册进 DSH `pluginManager`，彻底消除 DSH 插件管理器卸载时的 `bundle-in-use` 锁死；主包 `dsh-app-center` 仅保留轻量源码样本供创作 Agent 参考（不含 `ui/dist`）；
  - 支持 `app.json` 声明式 `settings` 与自定义 `settingsEntry`、`GET/PATCH /v1/settings`、`DSHApp.settings.*` 及 DSH 原生 `plugins.bundle.config` / `plugins.row.config` 融合；
  - 首页精简为简洁单视图（移除内置「发现」标签页）；Onboarding 升级至 v4（`CURRENT_ONBOARDING_VERSION = 4`）；UI 图标全面迁移至 `lucide-react`；统一侧栏与独立 `.app` 为单行 `44px` 顶栏；
  - 全面升级 **「积木架 + 示范样本」创作知识体系**（`templates/app/`、`init-app.mjs`、`skills/dsh-app-builder/references/01~05`、`prompts/`、`cordis.patch.yml` 与全套文档）。

## 已完成（`0.10.0` 四大新旗舰内置应用 + 截图/剪贴板与实时多会话底座 + 开放截图快捷动作协议）

- **屏幕捕获与剪贴板底座**：`POST /v1/capture/screen`（围栏落盘 `<appDir>/data/captures/`）与 `GET /v1/capture/clipboard`（`DSHApp.capture.{screen,clipboard}`）。
- **实时多会话 Timeline 总控与快捷指令**：`GET /v1/dsh/live-sessions`、`POST /v1/dsh/prompt-session` 与 WS 250ms 防抖 `dsh:timeline-update`（`DSHApp.dsh.{listLiveSessions,promptSession,subscribeLiveSessions}`）。
- **开放截图快捷动作协议、声明式 `preCapture` 热键与共享 DAG 底座**：`uiContexts: ["screenshot"]` + `screenshotMeta`、`ctx.appCenter.registerScreenshotAction`、Bridge `/v1/screenshot-actions/*`、声明式 `preCapture: 'region' | 'screen'` 与共享 `WorkflowDagCanvas` / `runWorkflowDag`。
- **7 款内置旗舰应用全部落地**：**随记**（`knowledge-studio`）、**论文阅读**（`paper-reader`）、**执行悬浮窗**（`live-island`）、**智能截图**（`snap-pilot`）、**智流**（`flow-pilot`）、**实战演练**（`rehearsal-coach`）与 **听记**（`audio-notes`，配套原生 macOS CoreAudio Process Tap / ScreenCaptureKit 系统内录与 `DSHApp.audio.*` 通用多轨录制/解码/Range 流式播控底座）。

## 已完成（`0.8.0` – `0.9.0` 原生 Cordis 4.3 + Typert 5 域服务 + 能力精细治理 + DSH 委派 + Helper 架构）

- **原生 Cordis 4.3 + Typert 5 域服务**：`appCenterApps`、`appCenterBuilds`、`appCenterHelper`、`appCenterSettings`（含 `@Remote({ mode: 'stream' }) watchEvents`）与 `appCenterCapabilities`，彻底移除旧 `/app-center` RPC 与轮询；配套 `dsh-better-ptc` 与 `dsh-better-ask-user` 同步升级 DSH 0.4.0-rc.1。
- **单一常驻 Helper 与零 TCC 用户 `.app`**：麦克风、截屏、全局快捷键与非抢焦悬浮窗统一收敛至 `DSH App Center Helper.app`，用户 `.app` 永不声明麦克风 TCC 权限。
- **严格两层 AI 分流与全局并发队列**：无状态任务直连 `DSHApp.llm.complete/stream`（FIFO 并发上限默认 `20` + JSON 3 次纠偏）；多轮对话走隐藏标签会话自动从 DSH 主侧栏隐藏；深度研究委派拉起可见 DSH 主会话。

## 待真机人工验收

- 在真实 macOS DSH Desktop 窗口完整走查：
  1. Onboarding v4（默认/自定义配置、Better PTC / Better Ask 动态作用域热切换）与 2-Tab 首页安装模式确认。
  2. Helper 与权限收敛：首次使用语音/截屏仅授权 `DSH App Center Helper.app`；验证「实战演练」免手动 Auto-VAD 连续语音对话与 TTS 防回声轮转；验证「智能截图」声明式 `preCapture` 零闪屏区域截屏与开放截图快捷动作栏。
  3. 统一 `44px` 融合顶栏、零双重描边悬浮窗与可拖拽原位速改：在侧栏与独立 `.app` 核验窄宽不折行、右侧抽屉默认收起、深浅主题与声明式 `settings` 实时联动。
  4. 6 款内置旗舰应用与新建 APP 脚手架端到端体验（含 Skill `dsh-app-<appId>` + `app_center_call` 跨应用调用与 `DSHApp.ocr` / `DSHApp.search`）。

## 后续候选路线图（规划）

- **正式分发与签名**：Developer ID 正式签名、Apple 公证（notarization）、更丰富的签名信任校验。
- **独立发布子包与旗舰应用 npm 包**：随主线发布 `dsh-app-center-ui` 与 6 款 `dsh-app-*` 独立插件包至 npm。
- **更多行业精品示范应用**：面向代码评审、数据分析、语音会议纪要等场景的官方开箱即用应用。
- **跨平台评估**：如用户提出需求，再评估 Windows / Linux 桌面端的原生外壳与打包方案（当前严格限定 macOS）。

## 未决问题（需要用户决策后再推进）

1. **正式签名、公证与分发策略**：当前仅本地 ad-hoc 签名，未来是否需要接入团队签名证书或在线应用市场索引？
2. **跨设备同步**：当前模式、引导版本、快捷键、模型设置与已装 APP 目录均为本机状态，是否需要 profile 级或云端同步？
3. **跨平台支持优先级**：Windows / Linux / 远程 Web 客户端是否在后续计划内？
