# 架构：已实现系统设计与边界

## 整体分层（已实现）

环境：macOS（`darwin`），DSH Desktop `^0.3.0-rc.4`，Node.js `>=22`。

```text
DSH Desktop (macOS)
├─ dsh-app-center (bundle)
│  ├─ cordis.patch.yml
│  │  ├─ 禁用 ui-user-questions
│  │  ├─ 插入单例 dsh-better-ptc / dsh-better-ask-user / timeline-experimental / app-center
│  │  ├─ 确保远程 STT/TTS 单例行（默认 deepseek-asr / deepseek-tts）
│  │  └─ 插入双创建预设: app-center-ordinary / app-center-professional（仅挂载 skills/uiux-design/）
│  ├─ index.js  (esbuild <- src/host/index.ts)
│  │  ├─ AppRegistry        ~/.dsh/app-center/ (apps/, tokens.json, state.json, app-sessions.json)
│  │  ├─ PermissionManager  manifest 能力开关 + cua 高风险交互审批 (60s timeout)
│  │  ├─ CapabilityBridge   127.0.0.1:0 HTTP (/v1/*) + RFC 6455 WS (/ws), runtime.json (0600)
│  │  ├─ Packager           组装 .app + Info.plist + AppIcon.icns + ad-hoc codesign
│  │  ├─ Voice Setup        src/host/voice-setup.ts 自动切换远程 deepseek-asr / deepseek-tts
│  │  ├─ /app-center RPC    16 个所有者鉴权 RPC 方法（Connection RPC { ok, value | error } 信封）
│  │  └─ betterAskUser 钩子 requireVisualForPreset('app-center-ordinary' | 'app-center-professional')
│  └─ client.js (esbuild <- src/client/index.ts, window.__ModuleLoader__.load)
│     ├─ sidebar.panellist  id: 'app-center', order: 20
│     ├─ main (keyed)       key: 'app-center'
│     ├─ Views              Onboarding / AppList / StarterPreviewGrid / CreateStudio / AppDetail / SettingsView
│     ├─ appCenterAskInterceptor  确定性接管 CreateStudio 当前会话提问
│     ├─ locale namespace   appCenter (zh / en, src/client/locale.ts)
│     └─ localStorage       dsh-app-center.mode.v1 (与 Host state.json 同步)
├─ native/bin/dsh-app-shell (Swift/AppKit + WKWebView 通用外壳，含 --approval-dialog / --build-panel 独立原生浮窗模式)
├─ native/bin/dsh-app-shell.sha256 (AppCenterShell.swift 源码哈希指纹，npm run check 强制防漏编)
├─ build-panel.js           (esbuild <- src/client/build-panel-entry.tsx，由 Bridge /v1/ui/build-panel 托管给 Swift 独立构建浮窗，与 CreateStudio 100% 复用 BuildStreamView)
└─ sdk/                     dsh-app-sdk.js + dsh-ui.{css,js} + dsh-quick-edit.js + .d.ts + dsh-app-cli.mjs
```

## 平台与样式硬约束

- **双层 macOS 门禁**：`package.json` 的 `dsh.bundle.platforms` 仅限 `["darwin"]`；Host 在 `process.platform !== 'darwin'` 时直接退出；Client 在 `document.documentElement.dataset.platform !== 'darwin'` 时不注册任何槽位。
- **不侵入 DSH 本体**：仅注册 `sidebar.panellist`（`id: 'app-center'`，`order: 20`）与 keyed `main`（`key: 'app-center'`），不修改 DSH 源码、不向 `document.body` 追加节点、不引入 DSH Client UI primitives。
- **纯主题 Token 与 `/uiux-design` 样式**：在 `.dsh-app-center-page` / `.dsh-app-center-dialog` 上将作用域 `--ui-*` 严格映射至 DSH `--dsw-alias-*` / `--dsw-radius-*` / `--dsw-elevation-*` 变量，禁止写死 hex / rgb 颜色；采用同心双托盘结构（`16px = 12px + 4px`）、零左侧彩条、无过冲克制动效（`cubic-bezier(0.22, 1, 0.36, 1)`）、`aspect-ratio` 防抖与 `tabular-nums`；class 均以 `dsh-app-center-` 为前缀，随组件内 `<style>` 挂载/卸载自动清理。
- **Cordis 4 严格注入安全**：Host 与 Client 均禁止直接读取未声明 `inject` 的 `ctx.<service>`；可选服务一律经 `ctx.get(...)` / `getHostService(...)` / `getClientService(...)` 或 `ctx.inject([...], ...)` 获取，并通过 Cordis 4 严格代理回归测试校验。
- **构建产物与 Swift 编译防漏编门禁**：
  - `scripts/build.mjs` 使用 esbuild 将 `src/host/index.ts` 打为 `index.js`（ESM）、将 `src/client/index.ts` 打为 `client.js`（`window.__ModuleLoader__.load`，external `react`）、并将 `src/client/build-panel-entry.tsx` 打为独立自包含 `build-panel.js`（供 Swift `--build-panel` 浮窗加载）。
  - **Swift 独立浮窗与原生外壳编译**：`native/AppCenterShell.swift` 承载全部原生窗口能力、纯图标标题栏速改入口、独立 CUA 审批浮窗（`--approval-dialog`）与独立构建进度浮窗（`--build-panel`，独立进程运行 `NSPanel`，目标 APP `--reload-ui`/`--relaunch` 时完全存活）。每次改动 `native/AppCenterShell.swift` 后**必须执行 `./native/build.sh`**，脚本会自动写入 `native/bin/dsh-app-shell.sha256`；`scripts/check.mjs`（`npm run check`）会比对源码实时哈希与指纹文件，未重新编译直接阻断失败。

## 双预设与视觉原型 Ask 机制（已实现）

### 1. 创建预设 vs 运行时预设

- **创建预设（`cordis.patch.yml`）**：`app-center-ordinary` 与 `app-center-professional` 均逐字源自 `0.3.0-rc.4` 的 `presets/ptc.patch.yml`，**仅移除 `planning` 与 `tool-schedule`**：
  - 保留：`tool-registry-ptc`、`tool-todo`（`allowParallelInProgress: true`，驱动官方 Timeline）、`tool-goal`、`tool-ask-user`、`tool-bash`、`tool-fs`、`tool-web`、`tool-subagent` 等。
  - 新增：`dsh-better-ask-user/visual-mode`（作用域严格限定在该 preset 的 `agentCtx` 内，不泄漏给其他会话）。
  - 新增技能目录：仅在双创建预设的 `skill-filesystem` `config.customSkillDirs` 中追加 `dsh-app-center/skills`（内嵌 `skills/uiux-design/`，零影响其他 DSH 模式）。
  - Host 同时通过 `ctx.inject(['betterAskUser'], ...)` 调用 `ctx.betterAskUser.requireVisualForPreset` 对这两个 preset 强制启用视觉原型约束。
- **运行时预设**：已打包 APP 调用 `POST /v1/agent/sessions` 创建业务会话时，仅允许原版 `ptc`（默认）、`standard`、`minimal`，与创建预设彻底隔离。

### 2. 本地 HTML 文件引用视觉原型（`dsh-better-ask-user`）

- 在 `ask_user_question` schema 中以增量可选字段扩展：
  - 问题级：`visualPath?: string`、`visualLayout?: 'grid' | 'split' | 'tabs'`、`allowTextOnly?: boolean`
  - 选项级：`visualPath?: string`
- 启用强制视觉模式后，若问题与选项均未提供 `visualPath` 且未显式声明 `allowTextOnly: true`，工具校验会返回明确错误要求模型先写入 HTML 原型。
- **安全边界**（`dsh-better-ask-user/src/visual.ts` 与本仓库 `src/host/visual-files.ts`）：
  - 仅接受 `.html` / `.htm` 扩展名（`realpath` 前后双重校验）。
  - 词法路径与符号链接解析后必须位于会话 `cwd` 或 `~/.dsh/app-center/` 内，严防路径穿越与符号链接逃逸。
  - 仅允许常规文件，体积上限 **256 KiB**。
  - 客户端渲染使用 `<iframe sandbox="allow-scripts" srcDoc={html} />`，隔离宿主源权限。
- **确定性会话拦截（消除 FIFO 瀑布流竞争）**：`dsh-app-center` 在客户端加载时提供 `appCenterAskInterceptor` 服务并在 `ctx.inject(['remote'], ...)` 内监听 `user-questions/request`；`dsh-better-ask-user` 在 `answerQuestion` 中检查 `ctx.get('appCenterAskInterceptor')?.claims?.(sessionId)`，若当前会话已被 `CreateStudio` Stage 2 认领则先缓存视觉 HTML 再立即调用 `next()` 移交渲染；其余会话一律由 `dsh-better-ask-user` 正常处理，卸载或点击「查看完整会话」时先释放认领。
- **冷缓存回退**：本仓库提供 `readVisualFile` RPC；`dsh-better-ask-user` 同时挂载鉴权路由 `GET /api/better-ask-user/visual`（`Cache-Control: no-store`、`X-Content-Type-Options: nosniff`）供历史回顾读取。

## 远程语音默认配置（`src/host/voice-setup.ts`）

- `cordis.patch.yml` 插入语音输入与朗读相关单例行，默认配置 `speech-to-text` 为 `defaultProvider: deepseek-asr`（`autoOrder: [deepseek-asr, sensevoice-local]`）以及 `text-to-speech` 为 `defaultProvider: deepseek-tts`。
- Host 启动时通过 `bindRemoteVoiceSetup(ctx)`（内部严格使用 `ctx.inject(['speechController'], ...)` 与 `ctx.inject(['textToSpeech'], ...)`）自动检测当前提供商：若存在 `deepseek-asr` 且处于 `auto` 或本地提供商，则调用 `speechController.configure({ providerId: 'deepseek-asr' })`；若 `text-to-speech` 非 `deepseek-tts`，则通过 `settings.update` 切换；缺失服务时静默跳过，绝不修改用户 profile 的 `package.json`。

## Quick-Edit 构建产物、打包与热重载链路

Quick-Edit（标题栏纯图标入口 + 全窗批注 + 独立 Swift 构建浮窗）横跨插件构建、npm 发包与独立 `.app` 组装三个阶段，完整链路与核对点如下：

1. **插件侧构建产物（`npm run build` + `./native/build.sh`）**：
   - `index.js`（Host Bridge 托管 `/v1/app/iterate`、`/v1/ui/build-panel`、`/v1/ui/build-panel.js`、`/v1/agent/model-catalog`）
   - `client.js`（DSH Desktop 插件前端，复用 `BuildStreamView`）
   - `build-panel.js`（由 `src/client/build-panel-entry.tsx` 打出的自包含 IIFE 包，内置 React 19 与同源 `BuildStreamView`，供独立 Swift `--build-panel` WKWebView 加载）
   - `native/bin/dsh-app-shell` + `native/bin/dsh-app-shell.sha256`（编译进纯图标标题栏按钮、窗口防拖锁 `window.setMovable` 与独立 `--build-panel` 浮窗进程）
   - `sdk/dsh-quick-edit.js` + `sdk/dsh-ui.{css,js}` + `sdk/dsh-app-sdk.{js,mjs,d.ts}`
2. **npm 发包校验（`package.json` `files` + `scripts/check.mjs`）**：
   - `scripts/check.mjs` 强校验 `build-panel.js`、`native/bin/dsh-app-shell`、`native/bin/dsh-app-shell.sha256`、`sdk`、`skills` 全部存在于 `package.json` `files` 且通过语法/SHA-256 校验；运行期「自动排障」（`src/host/diagnostics.ts`）也会校验 `quick-edit-artifacts` 完好性。
3. **独立 `.app` 同步与重载隔离（`src/host/packager.ts` + `src/host/index.ts`）**：
   - `createDraftApp`、`packageApp` 与 `reloadAppUiById` 统一调用 `syncSdkFiles` 将全部 6 个 SDK 文件（含 `dsh-quick-edit.js` 与 `dsh-app-sdk.d.ts`）同步到 `<appDir>/sdk/`（及 `.app/Contents/Resources/sdk/`），因为原生外壳 `LocalHTTPServer` 优先读取 `<appDir>/sdk/`，所以即使仅执行 `--reload-ui` 也能立即生效最新 Quick-Edit 与 UI 组件。
   - 若应用目录下存在脚手架生成的 `scripts/build.mjs`，`packageAppById` 与 `reloadAppUiById` 会自动先编译 `src/*.ts` → `ui/dist/*.js`，防止忘记编译导致加载旧产物。
   - `quitRunningApp` 仅按 `<bundlePath>/Contents/MacOS/<executableName>` 精确匹配目标 APP 进程，不会误杀由 `<pluginRoot>/native/bin/dsh-app-shell --build-panel` 启动的独立构建浮窗进程，因此无论 `--reload-ui` 还是 `--relaunch`，构建浮窗均全程存活。

## `/app-center` RPC 契约

定义在 `src/shared/types.ts`，由 `src/host/rpc.ts` 处理所有者鉴权；返回格式严格遵循 DSH `0.3.0-rc.4` Connection RPC 信封（成功 `{ ok: true, value: T }`，失败 `{ ok: false, error: { code, message, details } }`）：

| 方法 | 用途 |
|---|---|
| `getState` | 返回当前 `mode`、`bridge` 状态、`apps`（含派生 `formFactor`/`primaryShortcut`）、`pendingApprovals`、`speechAvailable`、`voice`、`paths` 与 `defaultCuaPolicy` |
| `setMode` | 持久化 `ordinary` / `professional` 至 `state.json` |
| `listApps` | 扫描并返回 `AppSummary[]` |
| `getApp` | 返回 `AppDetail`（含 manifest 及 `build` / `runtime` 会话列表） |
| `startCreate` | 按模板初始化 APP 目录、写入初始清单并启动对应预设的创建会话 |
| `startIterate` | 针对已有 APP 启动迭代会话 |
| `launchApp` | 启动 `~/Applications/<Name>.app` |
| `repackApp` | 重新组装并 ad-hoc 签名 `.app` |
| `deleteApp` | 卸载 `.app`（可选同时删除源目录） |
| `updateCapabilities` | 更新 `app.json` 的 `capabilities` 与 `permissions.cuaPolicy`（供程序化/维护调用，UI 仅作只读展示） |
| `resolveApproval` | 响应高风险权限审批（`allow_once` / `allow_always` / `deny`） |
| `readVisualFile` | 安全读取本地 HTML 原型文件内容 |
| `getCreationPromptStatus` | 轮询创建会话运行状态、Timeline 投影、错误与打包状态 |
| `syncVoiceRemote` | 重新检测并切换 STT/TTS 至远程 API（`deepseek-asr` / `deepseek-tts`），返回最新 `VoiceStatusInfo` |
| `setDefaultCuaPolicy` | 持久化全局默认 `cua` 策略（`ask` / `deny`）至 `state.json` |
| `openPathInFinder` | 仅限白名单目标（`appsDir` / `applicationsDir` / 已注册 `appDir` / `bundle`）在 Finder 打开，严拒任意路径 |

## 本地 DSH Capability Bridge（`src/host/bridge.ts`）

- 监听 `127.0.0.1:0`（随机空闲端口），启动后原子写入 `~/.dsh/app-center/runtime.json`（权限 `0600`），插件卸载时自动清理。
- **鉴权**：除公开的 `GET /v1/health`（供原生外壳自动拉起轮询）外，所有 HTTP 与 WebSocket 请求必须携带有效 `Authorization: Bearer <appToken>` 与 `X-DSH-App-Id`（与 `~/.dsh/app-center/tokens.json` 中 `0600` token 通过 `timingSafeEqual` 比对）。

| 路由 | 方法 | 能力要求 | 说明 |
|---|---|---|---|
| `/v1/health` | `GET` | 公开 | 服务健康检查与各 DSH 服务可用性探测 |
| `/v1/app/me` | `GET` | 鉴权 | 返回当前 APP manifest、目录与权限配置 |
| `/v1/agent/sessions` | `POST` | `agent` | 创建运行时会话（`ptc` / `standard` / `minimal`），标记 `role: 'runtime'` |
| `/v1/agent/sessions` | `GET` | `agent` | 列出当前 APP 的会话 |
| `/v1/agent/sessions/:id/prompt` | `POST` | `agent` | 向归属本 APP 的会话发送消息 |
| `/v1/agent/sessions/:id/cancel` | `POST` | `agent` | 取消会话运行 |
| `/v1/agent/sessions/:id/state` | `GET` | `agent` | 获取会话状态与投影 |
| `/v1/agent/models` | `GET` | `agent` | 列出可用模型 |
| `/ws` | `WS` | 鉴权 + 归属 | RFC 6455 WebSocket 实时订阅会话事件流（支持自动重连） |
| `/v1/stt/catalog` | `GET` | `stt` | 查询 STT 模型/提供商目录 |
| `/v1/stt/transcribe` | `POST` | `stt` | 转写 base64 WAV 音频（兼容 `audioBase64` / `wavBase64`） |
| `/v1/tts/synthesize` | `POST` | `tts` | 合成语音（默认将 PCM16 封装为 `audio/wav`，也支持 `pcm`） |
| `/v1/cua/status` | `GET` | 鉴权 | 查询 CUA 可用性、manifest 开关与当前 `cuaPolicy` |
| `/v1/cua/run` | `POST` | `cua`（高风险） | 执行桌面自动化，按分级审批策略放行/阻断 |
| `/v1/schedule/list` | `GET` | `schedule` | 列出定时任务 |
| `/v1/schedule/create` | `POST` | `schedule` | 创建定时任务 |
| `/v1/schedule/update` | `POST` | `schedule` | 更新定时任务（对接 DSH `schedule.edit`） |
| `/v1/schedule/:id` | `PATCH` / `DELETE` | `schedule` | 修改或取消/删除定时任务 |
| `/v1/skills/list` | `GET` | `skills` | 列出可用 Skills |
| `/v1/mcp/list` | `GET` | `mcp` | 列出 MCP Servers |

## 分级权限模型（`src/host/permissions.ts`）

1. **清单显式声明**：8 项能力（`agent` / `stt` / `tts` / `cua` / `schedule` / `mcp` / `skills` / `workspace`）均需在 `app.json` 中显式为 `true`，未开启返回 `403`。
2. **常规能力自动放行**：除 `cua` 外的 7 项能力在 `app.json` 开启后即可调用。
3. **高风险能力（`cua`）交互审批（叠加全局默认策略）**：
   - 单应用 `cuaPolicy: 'allow_always'`：直接放行（优先于全局默认策略）。
   - 单应用 `cuaPolicy: 'deny'`：直接返回 `403`。
   - 全局 `defaultCuaPolicy: 'deny'`（设置中心配置，默认 `'ask'`）且无单应用 `allow_always` 授权：直接返回 `403`，不弹卡打扰。
   - `ask` 策略：挂起请求并在 APP 中心 `PermissionBanner` 显示审批卡片（`allow_once` / `allow_always` / `deny`）；选择 `allow_always` 会自动写回 `app.json`；超时 60 秒返回 `408`。

## 设计原则

- **复用 DSH，不复制 DSH**：会话、模型、STT/TTS、CUA、Schedule、Skills、MCP、Timeline 与视觉问答全部复用 DSH 本体与配套插件。
- **最小权限与显式边界**：Token 分 APP 隔离、文件 `0600`、HTML 沙盒渲染、路径 `realpath` 防穿越。
- **用户可见状态真实**：无伪造示例数据；未完成验证的真机环节明确标注。
