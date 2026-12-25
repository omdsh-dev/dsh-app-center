# 架构：已实现系统设计与边界

## 整体分层（已实现）

环境：macOS（`darwin`），DSH Desktop `^0.3.0-rc.4`，Node.js `>=22`。

```text
DSH Desktop (macOS)
├─ packages/ (子模块与独立可发布子包)
│  ├─ dsh-better-ptc          Git Submodule：运行时动态作用域过滤（all / app-center-only，热切换免重启）
│  ├─ dsh-better-ask-user     Git Submodule：运行时动态作用域过滤（非作用域降级为原版官方问答卡片）
│  └─ dsh-app-ui              独立 UI NPM 包（@deepseek-ai/dsh-app-ui）：AgentOutputView / CompactChatDock / QuickEditOverlay / ResizablePanel / ResizeHandle / VoiceButton / MarkdownRich / TimelineView
├─ @changfenhuang/dsh-genui   官方 GenUI 依赖包（cordis.patch.yml 挂载 id: genui；Bridge /sdk/genui-assets/:file 离线代理懒加载资源；应用内走 @changfenhuang/dsh-genui/embed）
├─ builtin-apps/ (内置推荐精品应用 v2.1.0)
│  ├─ knowledge-studio        「随记」：100% 原生 Obsidian Markdown Vault + 极简侧栏/主页图谱 + 可拖拽分栏 + 万能拖入/未知文件 Agent 回退 + Helper 悬浮胶囊 + GenUI + .docx/.pptx
│  └─ paper-reader            「论文阅读」：全屏书架（摘要/标签）+ 100% 纯直连 LLM 翻译 + 双栏语义框选/选择 + 高分原样表格与公式防重叠 + 可拖拽 Q&A + GenUI
├─ native/ (双原生 Swift 二进制 + 双 SHA-256 防漏编门禁)
│  ├─ AppCenterHelper.swift -> bin/dsh-app-helper (+ .sha256)
│  │   └─ 安装为唯一常驻 ~/.dsh/app-center/helper/DSH App Center Helper.app (LSUIElement, 仅此声明麦克风 TCC，托管录音/全局快捷键/悬浮胶囊)
│  └─ AppCenterShell.swift  -> bin/dsh-app-shell (+ .sha256)
│      └─ 零 TCC 通用 APP 外壳（移除单应用麦克风权限与本地 Carbon 热键）+ --approval-dialog + --build-panel
├─ dsh-app-center (bundle)
│  ├─ cordis.patch.yml
│  │  ├─ 禁用原生 ui-user-questions（避免 DSH 0.3.0-rc.4 槽位重复注册与 FIFO 饥饿，由 dsh-better-ask-user 兜底官方卡片）
│  │  ├─ 插入单例 dsh-better-ptc / dsh-better-ask-user / genui (@changfenhuang/dsh-genui) / timeline-experimental / app-center
│  │  ├─ 确保远程 STT/TTS 单例行（默认 deepseek-asr / deepseek-tts）
│  │  └─ 插入精简双创建预设: app-center-ordinary / app-center-professional（挂载 skills/uiux-design + skills/dsh-app-builder，含 references/04-uiux-and-interaction-patterns.md 通用交互工程标准）
│  ├─ index.js  (esbuild <- src/host/index.ts)
│  │  ├─ HelperManager      src/host/helper-manager.ts（管理 Helper.app 生命周期、仅二进制哈希变化时更新、本地 Bearer IPC）
│  │  ├─ AppRegistry        ~/.dsh/app-center/ (apps/, tokens.json, state.json [含 hotkeys/appModels/llmMaxConcurrency/pluginScopes], app-sessions.json [含 hidden/scopeKey], .icon-cache/)
│  │  ├─ AppInstaller       src/host/installer.ts (GitHub / npm / 压缩包 zip-slip 校验 / 本地目录 两步暂存安装与更新)
│  │  ├─ BuiltinsCatalog    src/host/builtins.ts (扫描 builtin-apps/ 目录、一键安装与保留数据目录无损升级)
│  │  ├─ PermissionManager  manifest 能力开关 + cua 高风险交互审批 (60s timeout)
│  │  ├─ CapabilityBridge   127.0.0.1:0 HTTP (/v1/* + /v1/llm/* [全局并发队列 + JSON 静默回退与 3 次自动重试] + /v1/stt/record/* + /v1/floating/* + /v1/internal/helper/event + /v1/apps/:id/t/:token/(ui|sdk)/* + /sdk/genui-assets/:file + /v1/system/* + /v1/net/fetch) + WS (/ws)
│  │  ├─ Packager           零 TCC Info.plist + TS 增量编译跳过 + SHA-256 .icns 缓存 + 组装 .app + ad-hoc codesign
│  │  ├─ Scope Coordinator  动态同步 pluginScopes (betterPtc / betterAsk) 至对应子模块服务（热生效免重启）
│  │  └─ /app-center RPC    43 个所有者鉴权 RPC 方法（Connection RPC { ok, value | error } 信封）
│  └─ client.js (esbuild <- src/client/index.ts, window.__ModuleLoader__.load)
│     ├─ 固定槽位           sidebar.panellist (id: 'app-center', order: 20) + main (key: 'app-center')
│     ├─ 动态应用槽位       为 displayMode ∈ {sidebar, both} 且 hasMainView 的应用动态注册 app-center-app:<id> + 融合式 34px EmbeddedAppView（含原位 QuickEditOverlay 与可拖拽 ResizablePanel 抽屉）
│     ├─ 隐藏会话过滤       通过 listHiddenSessionIds 隐藏应用内部 hidden-tag 会话，不污染 DSH 主对话侧栏
│     ├─ Views              Onboarding (v3) / AppList / BuiltinAppsSection / InstallAppModal / EditAppModal /
│     │                     CreateStudio (AgentOutputView) / AppDetail / SettingsView (含模型/Helper/全局快捷键) / EmbeddedAppView / PermissionBanner
│     └─ localStorage       dsh-app-center.mode.v1 + dsh-app-center.onboardingVersion.v1 + dsh-app-center.skipSelfVerify.v1
├─ build-panel.js           (esbuild <- src/client/build-panel-entry.tsx，独立 Swift --build-panel 浮窗复用 AgentOutputView)
└─ sdk/                     dsh-app-sdk.js (支持原生外壳/侧栏 iframe/Helper 悬浮窗) + dsh-ui.{css,js} + dsh-quick-edit.js + .d.ts + CLI
```

## 单一常驻 Helper 架构与零 TCC 用户 `.app`

为彻底解决 macOS 上用户每重新打包/重签名一次 `.app` 就重复触发麦克风 TCC 弹窗、各应用快捷键冲突以及侧栏模式无法使用桌面悬浮窗的问题，系统采用 **单一常驻辅助应用** 设计：

1. **安装位置与不可变签名（`src/host/helper-manager.ts`）**：
   - 安装在 `~/.dsh/app-center/helper/DSH App Center Helper.app`（Bundle ID：`com.deepseek.dsh.app-center.helper`，`LSUIElement = true`，`NSApplication.setActivationPolicy(.accessory)` 无 Dock/菜单栏图标）。
   - `NSMicrophoneUsageDescription` **仅声明在 Helper 上**；`ensureInstalled()` 仅在首次安装或 `native/bin/dsh-app-helper.sha256` 变化时才更新重签，任何用户 APP 的创建、修改或重打包都不会触碰 Helper 签名。
   - `src/host/packager.ts` 生成的用户 `.app` `Info.plist` **不再包含 `NSMicrophoneUsageDescription`**，`dsh-app-shell` 在 `WKUIDelegate.requestMediaCapturePermissionFor` 返回 `.deny`（同时由 `scripts/check.mjs` 静态守护零 TCC 约束）。
2. **Helper 控制 IPC（`native/AppCenterHelper.swift`）**：
   - 监听 `127.0.0.1` 随机端口，写入 `0600` 权限的 `~/.dsh/app-center/helper-runtime.json`（`{ pid, port, token, binarySha, capabilities }`），所有请求使用恒定时间 `Authorization: Bearer <token>` 鉴权。
   - **音频录制**：`POST /helper/mic/start`（AVAudioEngine 16 kHz 单声道 Int16 采集）、`GET /helper/mic/level`、`POST /helper/mic/stop`（返回 16-bit mono RIFF/WAV base64）、`POST /helper/mic/cancel`。
   - **集中式全局快捷键**：`POST /helper/hotkeys/sync`（Carbon `RegisterEventHotKey`，返回 `{ ok, registered, conflicts }`）。按键触发时 POST `{ type: "hotkey:triggered", bindingId, appId, action, shortcut, phase: "down" }` 到 Bridge `POST /v1/internal/helper/event`（`X-DSH-Helper-Token` 鉴权），由 Bridge 调度 `toggle-floating` / `focus-app` 并经 WS 广播给对应应用客户端。
   - **非抢焦悬浮胶囊/浮窗**：`POST /helper/floating/{open,toggle,resize,close}`，创建无边框透明 `FloatingNSPanel` + `DragAwareWKWebView`（原生支持 HTML5 及 macOS 原生文件拖入，自动注入 `window.dshFloating.{resize,close,setPosition,startDrag,onFilesDropped}`）。
3. **双 Swift 二进制编译防漏编门禁**：
   - 修改 `native/AppCenterShell.swift` 或 `native/AppCenterHelper.swift` 后**必须运行 `./native/build.sh`**，脚本会同步编译、ad-hoc 签名、刷新 `native/bin/dsh-app-shell.sha256` 与 `native/bin/dsh-app-helper.sha256` 并执行两者的 `--version` 与 `--self-test`；`npm run check` 自动核对两份 SHA-256 指纹。

## 可复用子包与官方 GenUI 集成（`packages/` + `@changfenhuang/dsh-genui`）

- **`packages/dsh-app-ui`（`@deepseek-ai/dsh-app-ui`）**：
  - 导出 `.`（ESM React 组件）、`./styles.css`（全套 `/uiux-design` `--dui-*` 令牌映射至 DSH `--dsw-alias-*`，零硬编码色、零左侧彩条、零回弹、零 backdrop-blur）与 `./browser`（自包含 IIFE `window.DSHAppUI`）。
  - 核心组件：
    - **`ResizablePanel` / `ResizeHandle` / `useResizableWidth` / `clampWidth`**：支持左右分栏拖拽调宽、1px `--dui-border` 细线 + 8px 隐藏热区、双击重置、键盘无障碍、`localStorage` 持久化宽度，拖拽时挂载全屏透明护盾（`z-index: 9999`）彻底避免 `<iframe>`/`<canvas>` 吞噬指针事件；已用于 APP 中心原位速改抽屉、「随记」左右双栏与「论文阅读」右侧 Q&A 栏。
    - **`AgentOutputView`**：统一 `mode="build" | "chat"`，内置「历史对话」抽屉、上下文芯片栏、KaTeX 与 `renderVisualBlock`（含 `kind: 'dsh-ui'` 围栏支持）、可点击引用与非劫持滚底。
    - **`CompactChatDock` / `QuickEditOverlay` / `MarkdownRich` / `TimelineView` / `VoiceButton`**（`MarkdownRich` 自动解析 ```` ```dsh-ui ```` 围栏块，`VoiceButton` 优先 Helper 录音）。
- **官方 `@changfenhuang/dsh-genui`（替代自研视觉插件）**：
  - 作为标准 npm 依赖安装并挂载在 `cordis.patch.yml`（`{ id: genui, name: '@changfenhuang/dsh-genui' }`），具备原生 DSH 设置面板并在全部对话生效。
  - Host Bridge 通过扁平文件名正则校验离线代理其 `lib/assets/*.js` 懒加载运行时（`mermaid.js`、`echarts-core.js`、`echarts-full.js`、`three.js`、`maplibre.js`、`icons.js`、`standalone-runtime.js`），提供 `GET /v1/apps/:appId/t/:token/sdk/genui-assets/:file`、`/v1/apps/:appId/sdk/genui-assets/:file` 与 `/sdk/genui-assets/:file`（`Cache-Control: public, max-age=31536000, immutable`）。
  - 内置与自建 APP 通过 `@changfenhuang/dsh-genui/embed`（`GenuiBlock`、`ErrorBoundary`、`processGenuiSpec`、`setGenuiAssetBase`）接入 `AgentOutputView` 的 `renderVisualBlock` 渲染 ```` ```dsh-ui ```` 交互图表。

## 严格两层 AI 模型与隐藏标签会话架构

1. **Tier 1：无状态工具型任务 → 纯直连 LLM API（零会话 + 全局并发队列 + 结构化 JSON 自动回退重试）**：
   - 全局模型与并发上限持久化于 `state.json` 的 `appModels`（`primary` 主模型默认 **DeepSeek Flash · `high`**，`auxiliary` 辅助模型默认 **DeepSeek Flash · `low`**）与 `llmMaxConcurrency`（默认 **`20`**，合法范围 `1–100`，支持 `setAppModels` / `setLlmMaxConcurrency` RPC 与设置中心热更新）。
   - **全局 FIFO 并发队列（`AsyncConcurrencyQueue`）**：所有 APP 发起的 `POST /v1/llm/complete` 与 `POST /v1/llm/stream` 共享同一 abort-safe FIFO 并发队列（支持动态调整上限 `setLimit(n)` 并即时唤醒排队请求，`GET /v1/llm/models` 与 `getState` 暴露实时 `llmQueue: { active, queued, maxConcurrency }`）。
   - **结构化 JSON 输出、静默回退与 3 次自动重试**：`POST /v1/llm/complete` 支持 `json`、`responseFormat`（`'json_object'` / `{ type: 'json_object' }` / `{ type: 'json_schema', json_schema }`）、`jsonSchema` 与 `jsonMaxRetries`（默认 `3`，范围 `0–5`）。① 优先尝试原生 API `responseFormat`（`jsonMode: 'native'`）；② 若底层模型/服务商拒绝或不支持结构化参数（如 400/422 或不支持参数错误，绝不吞掉中止/鉴权/配额错误），**静默回退**去除 `responseFormat` 并强化严格 JSON 系统提示（`jsonMode: 'prompt-fallback'`，不向调用方抛错）；③ 经 `parseStrictJsonOutput` 校验，解析失败时自动附带精确 `JSON.parse` 报错多轮纠偏重试最多 `jsonMaxRetries` 次（默认 3 次，遵守 `AbortSignal`）；成功返回 `{ ok: true, text, parsedJson, jsonMode, jsonRetries, finishReason, usage, model }`，全部失败返回 `502 LLM_INVALID_JSON`。
2. **Tier 2：多轮交互对话与工具型 Agent → 隐藏标签 DSH 会话**：
   - `app-sessions.json` 记录 `scopeKey`、`title`、`hidden`（运行时会话默认 `true`）、`preview`、`updatedAt`；`POST /v1/agent/sessions` 透传 `metadata: { dshAppCenter: true, appId, scopeKey, hidden }` 且未显式传 `model` 时自动沿用全局生效主/辅模型。
   - 提供完整 CRUD：`GET /v1/agent/sessions?scopeKey=...`、`GET /v1/agent/sessions/:id/messages`、`PATCH /v1/agent/sessions/:id`、`DELETE /v1/agent/sessions/:id`（SDK 对应 `DSHApp.agent.{listSessions,getSessionMessages,updateSession,deleteSession}`）。
   - 客户端通过 `listHiddenSessionIds` RPC 自动将应用内部隐藏会话从 DSH 主对话侧栏过滤，避免污染用户常规对话列表，而在应用内通过 `AgentOutputView` 历史抽屉集中管理。

## 子模块动态作用域协同与版本化引导（Onboarding v3）

- `packages/dsh-better-ptc`（`ctx.betterPtc`）与 `packages/dsh-better-ask-user`（`ctx.betterAskUser` + `ctx.betterAskUserScope`）均由 Host `src/host/index.ts` 统一热同步 `pluginScopes`（默认 `{ betterPtc: 'app-center-only', betterAsk: 'app-center-only' }`），修改后免重启立即生效；官方 `@changfenhuang/dsh-genui` 作为独立官方插件全会话启用并由其原生设置面板管理。
- `cordis.patch.yml` 保持 `- id: ui-user-questions / disabled: true`（避免 DSH 0.3.0-rc.4 重复槽位冲突与 FIFO 饥饿），`dsh-better-ask-user` 对非作用域会话保持 Host 原生工具不变并在 Client 降级为原版官方问答卡片（`better = undefined`）。
- **Onboarding v3（`CURRENT_ONBOARDING_VERSION = 3`）**：当 `onboardingCompletedVersion < currentOnboardingVersion` 时自动触发，提供协作模式选择、Better PTC / Better Ask 两项可视化范围控制以及预装 GenUI 能力提示。

## 主视图融合托管与本地 Bridge 路由（`src/host/bridge.ts`）

监听 `127.0.0.1:0`，原子写入 `~/.dsh/app-center/runtime.json`（`0600`）。除 `GET /v1/health`、路径 token 托管路由与 `X-DSH-Helper-Token` 内部事件路由外，其余均要求 `Authorization: Bearer <appToken>` + `X-DSH-App-Id`（`timingSafeEqual`）。

| 路由 | 方法 | 能力/鉴权 | 说明 |
|---|---|---|---|
| `/v1/health` / `/v1/app/me` | `GET` | 公开 / 鉴权 | 健康探测 / 当前 APP 清单与权限 |
| `/v1/apps/:appId/t/:token/(ui\|sdk)/*` | `GET` | 路径 token | 托管侧栏 iframe 与 Helper 悬浮窗静态资源及相对子资源（免 Cookie/Referer 鉴权，自动注入 `window.__DSH_APP_EMBED__`；兼容旧 `/v1/apps/:appId/(ui\|sdk)/*?token=...`） |
| `/v1/llm/models` | `GET` | `agent` | 查询全局主/辅模型配置（`configured` / `effective`）、模型目录与实时 `llmQueue` 并发队列状态 |
| `/v1/llm/complete` / `/v1/llm/stream` | `POST` | `agent` | 经全局 FIFO `AsyncConcurrencyQueue`（默认上限 20）直连 `ctx.llm.stream`（**零 Session 创建**）；`complete` 支持 `json`/`responseFormat`/`jsonSchema` 原生结构化输出、不支持时静默回退 prompt-guided JSON 及最多 3 次自动纠偏重试（返回 `parsedJson`/`jsonMode`/`jsonRetries`，耗尽返回 `502 LLM_INVALID_JSON`） |
| `/v1/agent/sessions` | `POST` / `GET` | `agent` | 创建隐藏标签会话（支持 `scopeKey`/`title`/`hidden`/`role`/`model`）或按 `scopeKey` 列出历史会话 |
| `/v1/agent/sessions/:id` | `PATCH` / `DELETE` | `agent` | 重命名/更新元数据或删除本 APP 归属会话 |
| `/v1/agent/sessions/:id/{messages,prompt,cancel,state}` | `GET` / `POST` | `agent` | 获取标准化消息历史、发送消息、取消运行或查询状态 |
| `/v1/agent/models` / `/v1/agent/model-catalog` | `GET` | `agent` | 列出可用模型及推理深度目录 |
| `/ws` | `WS` | 鉴权 + 归属 | RFC 6455 WebSocket 实时订阅会话事件及 Helper 广播（`hotkey:triggered` / `floating:closed`） |
| `/v1/stt/record/{start,level,stop,cancel}` | `POST` / `GET` | `stt` | 代理至唯一常驻 Helper 进行零 TCC 16 kHz 录音（`stop` 支持 `transcribe: true` 直接转写） |
| `/v1/stt/catalog` / `/v1/stt/transcribe` | `GET` / `POST` | `stt` | STT 目录查询与 base64 WAV 转写 |
| `/v1/tts/synthesize` | `POST` | `tts` | 远程语音合成（WAV / PCM） |
| `/v1/floating/{open,toggle,resize,close}` | `POST` | 鉴权 | 代理至 Helper 控制该 APP 的非抢焦悬浮胶囊/浮窗 |
| `/v1/internal/helper/event` | `POST` | Helper Token | 接收 Helper 热键与浮窗关闭事件，调度操作并经 WS 广播 |
| `/v1/cua/status` / `/v1/cua/run` | `GET` / `POST` | `cua`（高风险） | 桌面自动化状态与分级审批执行 |
| `/v1/schedule/{list,create,update,:id}` | `GET`/`POST`/`PATCH`/`DELETE` | `schedule` | 定时任务查询与管理 |
| `/v1/skills/list` / `/v1/mcp/list` | `GET` | `skills` / `mcp` | 列出可用 Skills 与 MCP Servers |
| `/v1/apps/:appId/t/:token/sdk/genui-assets/:file` | `GET` | 路径 token / 公开 `/sdk/genui-assets/:file` | 离线代理 `@changfenhuang/dsh-genui` `lib/assets/*.js` 懒加载运行时（扁平文件名校验 + 不可变长缓存） |
| `/v1/system/{pick-file,save-file,read-file,write-file,list-dir,delete-file,rename-file,mkdir,reveal-in-finder,open-external}` | `POST` | 鉴权 | 完整作用域安全文件系统（支持 `utf8`/`base64`、50 MiB 读取、默认隐藏 `.obsidian`/`.trash` 可传 `includeHidden: true`、防根目录/主目录/`appDir` 删除与重命名） |
| `/v1/net/fetch` | `POST` | 鉴权 | 免跨域 HTTP/HTTPS 代理（支持 `text`/`base64`，DNS+重定向校验拦截私网与元数据 IP） |
| `/v1/ui/build-panel` / `/v1/app/iterate` | `GET` / `POST` | 鉴权 | 独立 Swift 构建浮窗页面托管与圈选速改迭代触发 |

## `/app-center` RPC 契约（43 个方法）

定义在 `src/shared/types.ts`，由 `src/host/rpc.ts` 处理所有者鉴权；严格遵循 DSH `0.3.0-rc.4` Connection RPC `{ ok: true, value }` / `{ ok: false, error }` 信封：

| 分类 | 方法 | 用途 |
|---|---|---|
| **状态、模型与引导** | `getState` | 返回 `mode`、`onboardingCompletedVersion`、`currentOnboardingVersion`、`pluginScopes`、`appModels`、`llmMaxConcurrency`、`llmQueue`、`builtinApps`、`hotkeys`、`helper`、`bridge`、`apps`、`activeBuilds`、`pendingApprovals`、`pendingNav`、`voice`、`paths`、`defaultCuaPolicy` |
| | `setMode` / `completeOnboarding` / `setPluginScopes` / `setAppModels` / `setLlmMaxConcurrency` | 切换协作模式、提交 Onboarding v3、热切换插件作用域、配置/重置全局主辅模型、设置全局直连 LLM API 最大并发数（默认 20，范围 1–100，实时调整队列上限） |
| | `consumePendingNav` / `listHiddenSessionIds` | 消费跨窗口导航意图、返回需在 DSH 主侧栏隐藏的应用内部会话 ID 列表 |
| **Helper 与全局快捷键** | `getHelperStatus` / `ensureHelperInstalled` | 查询 Helper 运行/麦克风/辅助功能状态，或一键安装/启动 Helper |
| | `listHotkeys` / `setHotkey` / `removeHotkey` | 集中查询、绑定/修改与移除全局快捷键（含冲突检测与实时同步 Helper） |
| | `openAppFloating` / `closeAppFloating` | 从客户端（如侧栏 34px 顶栏按钮）直接唤起或关闭应用的 Helper 悬浮胶囊 |
| **应用管理与编辑** | `listApps` / `getApp` / `updateAppMeta` / `updateCapabilities` | 扫描应用、查询详情、编辑名称/简介/图标/`displayMode`、更新能力配置 |
| | `launchApp` / `quitApp` / `repackApp` / `deleteApp` | 启动、退出、重新打包签名（零 TCC）或卸载删除应用 |
| **创建、迭代与模型** | `startCreate` / `startIterate` / `getCreationPromptStatus` / `readVisualFile` | 创建预置 TS+Git 草稿、发起迭代（含原位/圈选速改）、轮询构建状态与安全读原型 |
| | `getModelCatalog` / `selectSessionModel` | 获取模型与思考深度目录，并为构建会话切换模型 |
| **外部安装与内置推荐** | `inspectInstallSource` / `confirmInstallApp` / `cancelInstallStaging` | 多源两步暂存预览、确认安装或清理暂存目录 |
| | `checkAppUpdate` / `updateInstalledApp` / `listBuiltinApps` / `installBuiltinApp` / `pickLocalInstallPath` | 检查更新/无损升级、内置推荐目录与 macOS 原生路径选择器 |
| **权限、语音与排障** | `resolveApproval` / `setDefaultCuaPolicy` / `syncVoiceRemote` / `openPathInFinder` / `runDiagnostics` / `autoFixDiagnostics` | `cua` 审批与策略、远程 STT/TTS 同步、白名单 Finder 打开与自动排障 |

## 平台、安全与样式硬约束

- **双层 macOS 门禁**：`package.json` `dsh.bundle.platforms` 仅 `["darwin"]`；Host 与 Client 启动门禁仅限 macOS。
- **Cordis 4 严格注入安全**：Host 与 Client 均严禁直接读取未声明 `inject` 的 `ctx.<service>`。
- **纯主题 Token 与 `/uiux-design` 样式**：`src/client/**` 与 `packages/dsh-app-ui/dist/index.js` 严禁写死 hex / rgb 颜色（全量映射 `--dsw-alias-*`），零左侧彩条、零回弹过冲、标准密度与 `tabular-nums`。
- **视觉原型与 GenUI 安全边界**：本地原型限制 `.html`/`.htm` + `realpath` 校验 + ≤ 256 KiB；GenUI 静态资源路由使用严格扁平文件名白名单正则防目录穿越。
