# APP 目录、Manifest v2、Helper 架构、对外能力暴露与 SDK 规范

> **状态：已实现。** `HelperManager`、`AppRegistry`、`AppCapabilitiesManager`、`AppInstaller`、`BuiltinsCatalog`、`Packager`、`native/bin/dsh-app-helper`、`native/bin/dsh-app-shell`、`sdk/dsh-app-sdk.js`、`sdk/dsh-app-cli.mjs`、`packages/dsh-app-ui` 与官方 `@changfenhuang/dsh-genui` 集成均已按本规范落地。

## 存储与产物路径

- **数据根目录**：`~/.dsh/app-center/`（可通过环境变量 `DSH_APP_CENTER_DIR` 覆盖）
  - `runtime.json`（`0600`）：本地 Capability Bridge 运行时发现信息（`version`、`pid`、`host`、`port`、`httpUrl`、`wsUrl`、`startedAt`）。
  - `helper/DSH App Center Helper.app`：唯一常驻 Helper 应用（`com.deepseek.dsh.app-center.helper`，`LSUIElement = true`，统一持有麦克风 TCC、全局快捷键与悬浮胶囊；仅 Helper 二进制哈希变化时更新重签）。
  - `helper-runtime.json`（`0600`）：Helper 控制服务发现文件（`pid`、`port`、`token`、`binarySha`、`capabilities`）。
  - `tokens.json`（`0600`）：按 `appId` 隔离的随机 Bearer token 表。
  - `state.json`：全局状态（`mode`、`defaultCuaPolicy`、`onboardingCompletedVersion`、`pluginScopes`、`appModels`、`llmMaxConcurrency` [默认 `20`，范围 `1–100`]、`hotkeys`、`appCapabilityPolicies` [按 `appId` 叠加持久化能力三向暴露开关、2 级跨应用调用白名单与 `allowDshDelegation`，升级/重打包不丢失]）。
  - `app-sessions.json`：每个 APP 的会话归属、角色（`build` / `runtime`）、`scopeKey`、`title`、`hidden`、`delegated`（标记委派至 DSH 主侧栏的可见深度研究会话）、`cwd`、`preview` 与时间戳。
  - `.icon-cache/`：按图标源 SHA-256 缓存的预生成 `.icns` 文件，加速重复打包。
  - `apps/<appId>/`：各 APP 源代码目录。
- **打包产物目录**：`~/Applications/<Name>.app`（可通过环境变量 `DSH_APP_CENTER_APPLICATIONS_DIR` 覆盖）。

## APP 源目录结构（模板见 [templates/app](../templates/app/)）

新建草稿默认预置严格 TypeScript + esbuild + Git 工作台结构（`displayMode: "sidebar"`、`hasMainView: true`）：

```text
~/.dsh/app-center/apps/<appId>/
├─ app.json             身份、展示形态、运行时/悬浮胶囊/快捷键配置、能力、权限、来源元数据与可选对外能力 provides.actions（schemaVersion: 2）
├─ icon.svg             APP 图标（1024×1024，留 ~9% macOS squircle 安全边距）
├─ tsconfig.json        strict: true TypeScript 配置
├─ package.json         build / typecheck / check 脚本
├─ scripts/build.mjs    esbuild + tsc 极速构建脚本（src/*.ts -> ui/dist/*.js）
├─ handlers/            可选：mode: "headless" 对外能力脚本（独立 Node 子进程，stdin/stdout JSON 协议）
├─ src/
│  ├─ types.d.ts        引用 ../sdk/dsh-app-sdk.d.ts 与 Window.DSHUI
│  ├─ main.ts           主视图 TypeScript 源码（可调用 DSHApp.capabilities.registerHandler 注册 ui-rpc 能力）
│  └─ floating.ts       可选悬浮胶囊 TypeScript 源码
├─ ui/
│  ├─ index.html        主视图入口（加载 /sdk/dsh-ui.css、./styles.css、/sdk/dsh-app-sdk.js、./dist/main.js）
│  ├─ styles.css        主视图样式（支持 prefers-color-scheme 与 [data-theme="dark"]）
│  ├─ floating.html     可选 Helper 悬浮胶囊入口
│  └─ dist/*.js         esbuild 编译产物（内置/分发应用预构建以实现零构建即开）
├─ sdk/                 由 Host 自动同步的最新 6 文件 SDK（含 dsh-app-sdk.d.ts）
├─ prototypes/          创建/迭代时供 visualPath 引用的本地 HTML 原型
├─ .gitignore           忽略 node_modules/、.dsh-feedback/、prototypes/ 等
├─ AGENTS.md            该 APP 自己的 agent 指令
├─ README.md            使用与维护说明
└─ docs/README.md       该 APP 自己的文档入口
```

- `<appId>` 须匹配 `^[a-z0-9][a-z0-9-]{0,62}$`。

## `app.json` schemaVersion 2

`AppRegistry` 兼容读取 `schemaVersion: 1` 与 `2`，新模板与内置应用统一使用 `2`：

```json
{
  "schemaVersion": 2,
  "id": "my-app",
  "name": "我的 APP",
  "description": "用一句话说明这个 APP 做什么。",
  "version": "0.1.0",
  "icon": "icon.svg",
  "displayMode": "sidebar",
  "hasMainView": true,
  "category": "productivity",
  "highlights": ["特性一", "特性二"],
  "source": {
    "kind": "created",
    "installedAt": "2026-12-24T00:00:00.000Z"
  },
  "runtime": {
    "type": "native-shell",
    "entry": "ui/index.html",
    "window": {
      "width": 980,
      "height": 680,
      "minWidth": 680,
      "minHeight": 480,
      "resizable": true,
      "showOnLaunch": true,
      "title": "我的 APP",
      "titleBarStyle": "hiddenInset",
      "quickEdit": true
    },
    "floating": {
      "enabled": true,
      "entry": "ui/floating.html",
      "mode": "capsule",
      "width": 400,
      "height": 64,
      "alwaysOnTop": true
    },
    "tray": {
      "enabled": false,
      "tooltip": "我的 APP",
      "hideOnClose": true
    },
    "hotkeys": [
      {
        "id": "my-app-capsule",
        "shortcut": "Alt+Space",
        "action": "toggle-floating",
        "label": "呼出悬浮窗"
      }
    ]
  },
  "capabilities": {
    "agent": true,
    "stt": false,
    "tts": false,
    "cua": false,
    "schedule": false,
    "mcp": false,
    "skills": false,
    "workspace": true
  },
  "permissions": {
    "cuaPolicy": "ask"
  },
  "provides": {
    "actions": [
      {
        "name": "searchNotes",
        "title": "搜索笔记",
        "description": "在后台检索本地笔记（无需打开 UI）",
        "mode": "headless",
        "handler": "handlers/search-notes.mjs",
        "readOnly": true,
        "allowOtherApps": true,
        "allowDsh": false,
        "allowPlugins": true,
        "timeoutMs": 10000,
        "inputSchema": {
          "type": "object",
          "properties": {
            "query": { "type": "string", "description": "搜索关键词" },
            "limit": { "type": "integer", "minimum": 1, "maximum": 50, "default": 10 }
          },
          "additionalProperties": false
        }
      },
      {
        "name": "openNote",
        "title": "打开笔记",
        "description": "在应用界面中打开指定笔记（离线自动唤醒）",
        "mode": "ui-rpc",
        "wakeMode": "auto",
        "readOnly": false,
        "allowOtherApps": true,
        "allowDsh": false,
        "allowPlugins": true,
        "timeoutMs": 15000,
        "inputSchema": {
          "type": "object",
          "properties": {
            "path": { "type": "string" },
            "title": { "type": "string" },
            "highlight": { "type": "string" }
          },
          "additionalProperties": false
        }
      }
    ]
  }
}
```

### 字段说明

- `displayMode`：`"sidebar" | "app" | "both"`（主视图默认 `"sidebar"`；无主视图固定 `"app"`）。
- `hasMainView`：`boolean`，声明应用是否具有常规主视图（缺失时由 `deriveHasMainView` 推导）。
- `runtime.floating`：声明 `entry`、`mode`（`'capsule' | 'panel'`）、默认宽高与 `alwaysOnTop`；支持在任意 `displayMode` 下由常驻 Helper 托管唤起。
- `runtime.hotkeys`：声明默认全局快捷键数组 `{ id, shortcut, action: 'toggle-floating' | 'focus-app' | string, label? }`，应用安装/启动时自动注册至 APP 中心集中快捷键表。
- `source`（`AppSourceMetadata`）：`kind: 'created' | 'builtin' | 'github' | 'npm' | 'archive' | 'local'` 等溯源信息。
- `capabilities`：8 项能力开关；`permissions.cuaPolicy`：`"ask"` / `"allow_always"` / `"deny"`。
- `provides.actions`（`AppProvidedAction[]`）：可选对外暴露的能力列表，由 APP 中心通过统一插件服务 **`appCenterCapabilities/*`**（`listCatalog` / `listCapabilities` / `getCapabilitySchema` / `invokeCapability` / `getPolicy` / `updatePolicy`）对外暴露，并按策略动态同步 DSH Agent 工具（`ctx.tools`）与跨 APP 桥接鉴权：
  - `name`：动作名（如 `searchNotes`、`openNote`）。
  - `title`：可选，面向普通用户的友好标题（如 `"搜索笔记"`、`"打开笔记"`）。
  - `description`：给普通用户、其他插件与 Agent 阅读的功能描述。
  - `mode`：`"headless"`（隔离 Node 子进程执行 `handler`）或 `"ui-rpc"`（经 Bridge WS 路由到前端 `DSHApp.capabilities.registerHandler`）。
  - `handler`：仅 `headless` 模式必填，相对 `<appDir>` 的脚本路径（经 `realpath` 校验严防目录穿越）。子进程从 stdin 读取 `{ appId, appDir, action, input, bridgeUrl, appToken }` JSON，向 stdout 输出 `{ ok, result, error }` JSON。
  - `wakeMode`：仅 `ui-rpc` 模式有效，`"auto" | "sidebar" | "floating" | "app" | "none"`（默认 `"auto"`），定义 APP 离线时的自动唤醒/跳转策略。
  - `timeoutMs`：单次执行超时（默认 `15000`，最大 `60000`）。
  - `readOnly`：`boolean`，只读动作标记；非只读动作远程调用强制校验 owner 主体。
  - `allowOtherApps`（默认 `true`）/ `allowDsh`（默认 `false`）/ `allowPlugins`（默认 `true`）：声明清单级默认暴露策略，用户可在 APP 详情页「互通与权限」随时覆写（持久化在 `state.json` `appCapabilityPolicies` overlay 中，升级应用不丢失）。
  - `inputSchema` / `outputSchema`：标准 JSON Schema 对象（支持 `object`、`string`、`number`、`integer`、`boolean`、`array`、`enum`、`const`、`nullable`、`required`、`additionalProperties`、`minLength`/`maxLength`、`minimum`/`maximum`、`description`、`default`；同步注册为 DSH 工具时自动裁剪为 DSH 0.3.x 受支持 JSON Schema 子集）。

## 三态托管：侧栏融合主视图、Helper 悬浮胶囊与零 TCC 独立 `.app`

1. **DSH 侧栏融合主视图（`displayMode: "sidebar" | "both"`）**：
   - Bridge 通过路径携带令牌的 `GET /v1/apps/<appId>/t/<token>/ui/<entry>?embedded=1` 托管页面、相对字体/CSS/ESM/Worker 与 `/sdk/*`，并自动注入 `window.__DSH_APP_EMBED__`。
   - 动态侧栏面板 `app-center-app:<id>` 通过 `SlotFactory` `'app-center.embedded-app'` 渲染融合式 **34px 无边框极简顶栏**（图标 + 名称；右侧纯图标原位 Quick-Edit、悬浮胶囊、刷新、独立窗、设置与 `app-center.embedded.toolbar` 扩展槽位）与沙盒 `<iframe>`，实时同步 `dsh-theme` 宿主题。
2. **Helper 全局悬浮胶囊（`DSHApp.floating.*` + `window.dshFloating`）**：
   - 由 `DSH App Center Helper.app` 托管为非抢焦无边框透明 `FloatingNSPanel` + `DragAwareWKWebView`，页内自动注入 `window.dshFloating.{resize,close,setPosition,startDrag,onFilesDropped}`，支持原生文件拖入与 HTML5 drop。
3. **零 TCC 独立 macOS `.app`（`displayMode: "app" | "both"`）**：
   - 执行 `node scripts/package-app.mjs <appId>` 组装并 ad-hoc 签名到 `~/Applications/<Name>.app`：
     - `Contents/MacOS/<executable>`：复制自 `native/bin/dsh-app-shell`（或 `runtime.executable`）。
     - `Contents/Info.plist`：包含 Bundle ID、版本、显示名、`LSUIElement`（按需），**刻意不包含 `NSMicrophoneUsageDescription`**（零 TCC 权限声明）。
     - `Contents/Resources/AppIcon.icns`：命中 `<dataDir>/.icon-cache/` SHA-256 缓存或自动生成。
     - `Contents/Resources/app-runtime.json`（`0600`）与全部 6 个 SDK 文件同步。

## 原生二进制编译约定（`native/build.sh`）

`native/` 包含两个零外部依赖的 Swift/AppKit 二进制：
1. **`native/AppCenterShell.swift` → `native/bin/dsh-app-shell`（`+ .sha256`）**：零 TCC 通用 APP 外壳（主窗口 / 38px `hiddenInset` / 无边框 / 托盘 Popover / 贴桌置顶 / 标题栏纯图标速改）+ `--approval-dialog` + `--build-panel`。
2. **`native/AppCenterHelper.swift` → `native/bin/dsh-app-helper`（`+ .sha256`）**：单一常驻 Helper 二进制（`AVAudioEngine` 16 kHz 录音、Carbon 全局快捷键与非抢焦 `FloatingNSPanel` 悬浮胶囊）。

> **编译必做约定**：凡修改 `native/AppCenterShell.swift` 或 `native/AppCenterHelper.swift`，必须运行 `./native/build.sh`（同步编译、ad-hoc 签名、写入两份 `.sha256` 并运行 `--version` / `--self-test`）。`npm run check` 自动核对两份 SHA-256 指纹。

## `DSHApp` SDK 与 CLI（`sdk/`）

### 1. `sdk/dsh-app-sdk.js`（浏览器 `window.DSHApp` + Node ESM）

同时兼容 DSH 侧栏嵌入 iframe、Helper 悬浮胶囊与独立 `.app` 原生外壳（完整类型见 `sdk/dsh-app-sdk.d.ts`）：

- **基础**：`configure`, `getRuntimeConfig`, `ensureDSH`, `health`, `me`, `isNativeShell`, `isEmbedded`
- **`capabilities`（Per-APP 对外能力注册与跨 APP 互调）**：
  - `registerHandler(action, fn)` → 返回注销函数；自动建立/复用 Bridge WS 连接接收 `capability:invoke` 帧并回发 `capability:result`。
  - `unregisterHandler(action)`
  - `list(appId?)` → 调 `GET /v1/capabilities` 查询当前 APP 有权调用的暴露能力与 JSON Schema（受目标 `allowOtherApps` 与本应用 2 级白名单约束）。
  - `invoke(appId, action, input?, options?: { autoWake?, timeoutMs? })` → 调 `POST /v1/capabilities/:appId/:action` 执行目标 APP 能力（无权时返回 `403 CAPABILITY_FORBIDDEN`，自调用始终允许）。
- **`dsh`（DSH 深度研究 / 复现任务委派与跳转）**：
  - `delegateSession({ title?, prompt, cwd?, createDir?, preset?, contextSummary?, metadata?, autoOpen? })` → 调 `POST /v1/dsh/delegate-session` 在指定文件夹开启**可见的 DSH 主会话**并启动深度研究（若用户关闭 `allowDshDelegation` 则返回 `403 DSH_DELEGATION_DISABLED`）。
  - `openSession(sessionId)` → 调 `POST /v1/dsh/open-session` 通知 DSH 客户端立即跳转到该主会话。
  - `listDelegatedSessions()` → 调 `GET /v1/dsh/delegated-sessions` 列出本应用创建过的深度研究会话及实时运行状态。
  - 配合 `sdk/dsh-ui.js` 提供的 `DSHUI.renderDelegationCard(session, { onOpen?, compact?, ctaLabel? })` 可一键渲染带文件夹路径与「前往 DSH 查看 →」按钮的标准跳转卡片。
- **`llm`（严格无状态直连模型 — 零 DSH 会话创建 + 全局并发队列 + 结构化 JSON 自动回退重试）**：
  - `getModels()` → `{ ok, configured, effective, catalog, llmQueue: { active, queued, maxConcurrency } }`
  - `complete({ role?, model?, system?, prompt?, messages?, temperature?, maxTokens?, stop?, json?, responseFormat?, jsonSchema?, jsonMaxRetries?, signal? })` → `{ ok, text, parsedJson?, jsonMode?, jsonRetries?, reasoning?, finishReason, usage?, model }`
  - `stream(opts, onChunk)` → 经同一全局 FIFO 并发队列 SSE 流式回调并 resolve 最终结果
- **`agent`（隐藏标签多轮会话与统一历史管理）**：
  - `createSession({ preset?, title?, cwd?, scopeKey?, hidden?, role?, model? })`（默认 `hidden: true`）
  - `listSessions(queryOrScopeKey?)`、`getSessionMessages(sessionId, opts?)`、`updateSession(sessionId, patch)`、`deleteSession(sessionId)`
  - `prompt`, `askAndWait`, `getMessages`, `getLastReply`, `wait`, `cancel`, `getState`, `listModels`, `subscribe(sessionId, onEvent)`
- **`stt`（零 TCC Helper 录音优先）**：`recordStart()`, `recordLevel()`, `recordStop({ transcribe?, language?, provider? })`, `recordCancel()`, `catalog`, `transcribe`, `transcribeWav`, `startRecording`, `recordAndTranscribe`, `encodePcm16Wav`
- **`floating`（Helper 托管悬浮胶囊）**：`open`, `toggle`, `resize`, `close`, `show`, `hide`, `setFrame`, `setAlwaysOnTop`, `load`
- **`hotkey`**：`onTrigger(cb)`、`register`/`unregister`
- **`tts` / `cua` / `schedule` / `skills` / `mcp`**：`synthesize`/`speak`、`status`/`run`、`list`/`create`/`update`/`delete`、`list`
- **`net`**：`fetch(url, { method?, headers?, body?, responseType?: 'text' | 'base64', timeoutMs?, signal? })`
- **`system`**：`pickFile`, `saveFile`, `readFile`, `writeFile`, `listDir`, `deleteFile`, `renameFile`, `mkdir`, `revealInFinder`, `openExternal`, `copyText`, `readClipboard`, `quit`
- **原生外壳透传**：`window`, `tray`, `notify`, `app`, `quickEdit`

### 2. 可复用 UI 与 GenUI 嵌入渲染（`packages/dsh-app-ui` + `@changfenhuang/dsh-genui`）

- **`@deepseek-ai/dsh-app-ui`**（`packages/dsh-app-ui`）：`AgentOutputView`、`CompactChatDock`、`QuickEditOverlay`、`ResizablePanel`、`ResizeHandle`、`useResizableWidth`、`clampWidth`、`MarkdownRich`、`TimelineView`、`VoiceButton`（及 `./styles.css`、`./browser`）。
- **`@changfenhuang/dsh-genui/embed`**：`GenuiBlock`、`ErrorBoundary`、`processGenuiSpec`、`setGenuiAssetBase`（指向 Bridge `/sdk/genui-assets/` 实现离线图表/Mermaid/3D 渲染）。

### 3. `sdk/dsh-app-cli.mjs`（语言无关 CLI）

供 Swift、Tauri、Electron、Python、Bash、Rust 等自定义 APP 以一致契约调用本地 Bridge：

```sh
node <pluginRoot>/sdk/dsh-app-cli.mjs health | ensure-dsh | me
node <pluginRoot>/sdk/dsh-app-cli.mjs agent create|list|prompt|cancel|state|models|subscribe
node <pluginRoot>/sdk/dsh-app-cli.mjs stt catalog|transcribe
node <pluginRoot>/sdk/dsh-app-cli.mjs tts synthesize [--out file.wav]
node <pluginRoot>/sdk/dsh-app-cli.mjs cua status|run
node <pluginRoot>/sdk/dsh-app-cli.mjs schedule list|create|update|delete
node <pluginRoot>/sdk/dsh-app-cli.mjs skills list
node <pluginRoot>/sdk/dsh-app-cli.mjs mcp list
```
