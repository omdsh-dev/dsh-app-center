# APP 目录、Manifest v2、Helper 架构、对外能力暴露与 SDK 规范

> **状态：已实现。** `HelperManager`、`AppRegistry`、`AppCapabilitiesManager`（Skill 渐进式能力暴露）、`DeepSeek OCR/Search`、`AppInstaller`、`BuiltinsCatalog`、`Packager`、双原生 Swift 二进制、`sdk/dsh-app-sdk.js`、`sdk/dsh-app-cli.mjs`、`packages/dsh-app-ui` 与 `@changfenhuang/dsh-genui` 集成均已按本规范落地。

## 存储与产物路径

- **数据根目录**：`~/.dsh/app-center/`（可用环境变量 `DSH_APP_CENTER_DIR` 覆盖）
  - `runtime.json`（`0600`）：本地 Capability Bridge 运行时发现信息（`version`、`pid`、`host`、`port`、`httpUrl`、`wsUrl`、`startedAt`）。
  - `helper/DSH App Center Helper.app`：唯一常驻 Helper 应用（`com.deepseek.dsh.app-center.helper`，`LSUIElement = true`，集中持有麦克风 TCC、自适应 VAD 自动监听、截屏、全局快捷键与悬浮窗）。
  - `helper-runtime.json`（`0600`）：Helper 控制服务发现文件（`pid`、`port`、`token`、`binarySha`、`capabilities`）。
  - `tokens.json`（`0600`）：按 `appId` 隔离的随机 Bearer token 表。
  - `state.json`：全局状态（`mode`、`defaultCuaPolicy`、`onboardingCompletedVersion` [v4]、`pluginScopes`、`appModels`、`llmMaxConcurrency` [默认 `20`]、`hotkeys`、`appCapabilityPolicies` overlay）。
  - `app-sessions.json`：各 APP 会话归属、角色（`build` / `runtime`）、`scopeKey`、`title`、`hidden`、`delegated`、`cwd`、`preview` 与时间戳。
  - `.icon-cache/`：按图标源 SHA-256 缓存的 `.icns` 文件。
  - `apps/<appId>/`：各 APP 源代码工作区（内含 Git 仓库与独立 `data/` 用户数据目录）。
- **打包产物目录**：`~/Applications/<Name>.app`（可用 `DSH_APP_CENTER_APPLICATIONS_DIR` 覆盖）。

## APP 源目录结构（模板见 [templates/app](../templates/app/)）

新建草稿默认预置严格 TypeScript + esbuild + Git + 统一 `44px` 顶栏 + 声明式 `settings` + `data/` 版本化存储骨架（`displayMode: "sidebar"`、`hasMainView: true`）：

```text
~/.dsh/app-center/apps/<appId>/
├─ app.json             身份、展示形态、声明式 settings、运行时/悬浮窗/快捷键、能力、权限与 provides.actions（schemaVersion: 2）
├─ icon.svg             APP 图标（1024×1024，留 ~9% macOS squircle 安全边距）
├─ tsconfig.json        strict: true TypeScript 配置
├─ package.json         build / typecheck / check 脚本（纯本地工程，不包含 DSH bundle 字段；仅独立发布的 npm 插件包才声明 dsh.bundle）
├─ scripts/build.mjs    esbuild + tsc 极速构建脚本（src/*.{ts,tsx} -> ui/dist/*.js）
├─ handlers/            可选：mode: "headless" 对外能力脚本（隔离 Node 子进程，stdin/stdout JSON 协议）
├─ data/                运行时用户数据目录（settings.json、小体量 *.json 版本化存储、大数据量 *.db SQLite [WAL 伴生 -wal/-shm]、captures/；被 .gitignore 忽略，升级/还原安全保留）
├─ src/
│  ├─ types.d.ts        DSHApp（含 ocr/search/stt.*AutoListen/settings/dsh/system.getFileUrl* 等）与 DSHUI 类型声明
│  ├─ App.tsx           React + TSX 主视图源码（`AppTopbar` + `UiButton` + `ChatComposer` + `MarkdownRich` + `initUnifiedTopbar` + `data/` 持久层 + `settings` 读取）
│  ├─ main.ts           严格 TypeScript 入口（引入 `dsh-app-center-ui/styles.css` 并挂载 `App.tsx`，亦兼容纯 TS 无 React 入口）
│  └─ floating.ts       悬浮窗 TypeScript 源码（100%×100% 零双重描边 + × 与 Esc 退出）
├─ ui/
│  ├─ index.html        主视图入口（`/sdk/dsh-ui.css` + `./dist/main.css` + `./styles.css` + `./dist/main.js`）
│  ├─ styles.css        消费 `--dui-*` 令牌、全局无边框细滚动条、统一 `44px` 顶栏安全区与零内层焦点环
│  ├─ floating.html     Helper 悬浮窗入口
│  └─ dist/*.{js,css}   esbuild 编译产物（.gitignore 忽略，内置/发布应用预构建）
├─ sdk/                 由 Host 自动同步的最新 6 文件 SDK（含 dsh-app-sdk.d.ts）
├─ prototypes/          创建/迭代时供 visualPath 引用的本地 HTML 原型
├─ .gitignore           忽略 node_modules/、ui/dist/、data/（含 *.db、*.db-wal、*.db-shm）、.dsh-feedback/、prototypes/ 等
├─ AGENTS.md / README.md / docs/README.md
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
      "width": 400,
      "height": 64,
      "alwaysOnTop": true
    },
    "hotkeys": [
      {
        "id": "my-app-capsule",
        "shortcut": "Alt+Space",
        "action": "toggle-floating",
        "label": "呼出悬浮窗",
        "preCapture": "region"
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
  "settings": [
    {
      "key": "workspaceDir",
      "type": "path",
      "pathKind": "directory",
      "label": "默认工作目录",
      "group": "常规",
      "default": ""
    },
    {
      "key": "autoSave",
      "type": "boolean",
      "label": "自动保存记录",
      "group": "常规",
      "default": true
    }
  ],
  "provides": {
    "actions": [
      {
        "name": "saveNote",
        "title": "保存笔记",
        "description": "保存内容到本地笔记库（无需打开 UI）",
        "mode": "headless",
        "handler": "handlers/save-note.mjs",
        "readOnly": false,
        "allowOtherApps": true,
        "allowDsh": false,
        "allowPlugins": true,
        "uiContexts": ["screenshot"],
        "screenshotMeta": {
          "label": "一键入随记",
          "imageParam": "source",
          "textParam": "content"
        },
        "inputSchema": {
          "type": "object",
          "properties": {
            "content": { "type": "string" },
            "source": { "type": "string" }
          },
          "additionalProperties": false
        }
      }
    ]
  }
}
```

### 关键字段说明

- **`displayMode`**：`"sidebar" | "floating" | "app" | "both"`（主视图默认 `"sidebar"`；纯悬浮工具用 `"floating"` 且 `hasMainView: false`）。
- **`runtime.hotkeys[].preCapture`**：可选 `'region' | 'screen'`，按下热键时先由 Helper 完成零闪屏截屏，再把截图带入悬浮窗。
- **`settings`（`AppSettingField[]`）与可选 `settingsEntry`**：声明式用户配置 Schema（支持 `boolean` / `select` / `text` / `number` / `path`，自动持久化至 `<appDir>/data/settings.json` 并在 APP 中心详情页与 DSH 插件设置行渲染）。
- **`provides.actions`（`AppProvidedAction[]`）**：
  - 由 `AppCapabilitiesManager` 统一通过 **动态 Skill `dsh-app-<appId>` + 单一通用工具 `app_center_call({ appId, action, input })`** 渐进式暴露（零全局工具膨胀），并通过 `appCenterCapabilities/*` 服务向其他插件开放；
  - `mode: "headless"`（写盘/查询首选，独立 Node 子进程 stdin/stdout JSON）或 `mode: "ui-rpc"`（WS 路由 + `wakeMode` 自动唤醒）；
  - `allowOtherApps`（默认 `true`）/ `allowDsh`（默认 `false`）/ `allowPlugins`（默认 `true`）持久化在 `state.json` `appCapabilityPolicies` overlay；
  - `exposeToSelfRuntime?: boolean` + `runtimeToolName?: string`：仅对本应用自身运行时会话暴露的极少数聚焦专属工具；
  - `uiContexts?: Array<'screenshot' | 'file' | 'text'>` + `screenshotMeta`：声明后自动接入「智能截图」开放动作栏。

## 四态托管与统一 `44px` 顶栏

1. **DSH 侧栏融合主视图（`sidebar` / `both`）**：Bridge 经 `/v1/apps/<appId>/t/<token>/ui/<entry>?embedded=1&unifiedTopbar=1&topbarHeight=44&hostRightInset=<px>` 托管并注入 `window.__DSH_APP_EMBED__`；应用调用 `initUnifiedTopbar()` 发送 `dsh-topbar-ready` 后，应用内唯一 `44px` `.dsh-topbar` 与宿主右侧悬浮按钮无缝融合，零双层顶栏。
2. **Helper 悬浮窗（`floating` 或伴随浮窗）**：由 `DSH App Center Helper.app` 托管为非抢焦 `FloatingNSPanel`（已绘制 `10px` 圆角与阴影）；前端根容器填满 `100% × 100%`、`border-radius: 10px; border: 0; box-shadow: none`，每态保留 `×` 关闭与 `Esc` 退出，页内自动注入 `window.dshFloating`。
3. **零 TCC 独立 macOS `.app`（`app` / `both`）**：`node scripts/package-app.mjs <appId>` 组装并 ad-hoc 签名至 `~/Applications/<Name>.app`，`Info.plist` 严禁包含 `NSMicrophoneUsageDescription`；`hiddenInset` 独立窗下 SDK 自动注入 `--dsh-safe-top-left: 78px` 与 `--dsh-safe-top-right: 48px`。
4. **独立 npm 应用插件（`packages/apps/dsh-app-*`）**：只有独立发布的 APP 插件才走 DSH 插件体系；其 `cordis.patch.yml` 仅声明自身唯一一行（`id: app-<id>` / `name: dsh-app-<id>`），不重复插入 `app-center` 或底座组件（避免 DSH `bundle-in-use` 卸载互锁），在 `dsh-app-center` 基建启用后通过 `ctx.inject(['appCenter'])` 自动同步并支持 Git 双层 `upstream` + 3-Way AI 平滑升级。本地新建/导入 APP 仅归 APP 中心 `AppRegistry` 管理，不注册进 DSH `pluginManager`。

## 原生二进制编译约定（`native/build.sh`）

- `native/AppCenterShell.swift` → `native/bin/dsh-app-shell`（`+ .sha256`）
- `native/AppCenterHelper.swift` → `native/bin/dsh-app-helper`（`+ .sha256`）
- 凡修改任一 `.swift` 文件，必须运行 `./native/build.sh` 编译、ad-hoc 签名、刷新两份 `.sha256` 并通过 `--version` / `--self-test`。

## `DSHApp` SDK、共享 UI 积木包与 CLI

### 1. `sdk/dsh-app-sdk.js`（浏览器 `window.DSHApp` + Node ESM，完整类型见 `sdk/dsh-app-sdk.d.ts`）

- **基础**：`configure`, `getRuntimeConfig`, `ensureDSH`, `openTroubleshoot`, `openAppCenter`, `health`, `me`, `isNativeShell`, `isEmbedded`
- **`ocr`（DeepSeek 官方 OCR，免本地转换）**：`recognize({ filePath?, base64?, dataUrl?, fileName?, mimeType?, purpose?: 'text_recognition' | 'rich_layout_recognition', timeoutMs?, signal? })` → `{ ok, id, purpose, pageCount, pages, fullText, usage? }`
- **`search`（DeepSeek 官方 Search + `ctx.web.search` 回退）**：`web({ query, mode?: 'text' | 'text_to_image' | 'image_to_image', imageUrl?, maxResults?, timeoutMs?, signal? })` → `{ ok, mode, query, results, provider? }`
- **`settings`（声明式设置）**：`get(key?)`, `getSchema()`, `set(patchOrKey, val?)`, `onChange((values, meta) => void)`
- **`stt`（零 TCC Helper 手动录音 + 自适应 VAD 连续监听）**：
  - 手动：`recordStart()`, `recordLevel()`, `recordStop({ transcribe?, language?, provider? })`, `recordCancel()`
  - 免手动 VAD：`startAutoListen({ silenceMs?, minSpeechMs?, preRollMs?, speechThreshold?, maxUtteranceMs?, bargeIn?, transcribe?, language?, provider? })`, `pauseAutoListen()`, `resumeAutoListen()`, `stopAutoListen()`, `onAutoListenEvent((ev) => void)`
  - 通用：`catalog`, `transcribe`, `transcribeWav`, `startRecording`, `recordAndTranscribe`, `encodePcm16Wav`
- **`llm`（严格无状态直连 — 零会话 + 全局 FIFO 队列 + JSON 3 次纠偏）**：`getModels()`, `complete(opts)`, `stream(opts, onChunk)`（均支持独立 **`reasoningEffort`** 覆盖，例如 `role: 'auxiliary', reasoningEffort: 'low'` 用于极速结构化输出/打标/LLM 智能推荐）
- **`agent`（隐藏标签多轮会话）**：`createSession(opts)`（支持 `preset?: 'minimal' | 'standard' | 'ptc'` 与独立 **`reasoningEffort`** 覆盖，常规文档 Q&A 首选 `preset: 'minimal'` + `reasoningEffort: 'low'` 规避慢思考卡顿）、`listSessions`, `getSessionMessages`, `updateSession`, `deleteSession`, `prompt`, `steer`, `queue`, `cancel`, `getState`, `getMessages`, `getLastReply`, `wait`, `askAndWait`, `getModelCatalog`, `selectModel`, `subscribe`
- **`dsh`（可见主会话委派与实时多会话总控）**：`delegateSession`, `openSession`, `listDelegatedSessions`, `listLiveSessions`, `promptSession`, `subscribeLiveSessions`（推荐在对话型应用中走 Agentic 模式：由 Agent 自然对话确认范围与目录后直接调 `delegate_to_dsh`，无需手工表单弹窗）
- **`system`（安全文件系统与多媒体流式 URL）**：`pickFile`, `saveFile`, `readFile`（50 MiB 内存读写）, `writeFile`, `listDir`, `deleteFile`, `renameFile`, `mkdir`, `revealInFinder`, `openExternal`, `copyText`, `readClipboard`, **`getFileUrlSync(filePath)`**, **`getFileUrl(filePath)`**（构造带鉴权的 Bridge `GET/HEAD /v1/system/file` URL，支持图片/音频/视频/PDF 最高 **512 MiB** 与 RFC 7233 HTTP **`Range` `206 Partial Content`** 拖动播控及 CSP 沙箱）
- **`capabilities` / `capture` / `screenshotActions`**：`registerHandler`, `unregisterHandler`, `list`, `invoke`；`capture.{screen,clipboard}`；`screenshotActions.{list,invoke}`
- **`audio` / `tts` / `cua` / `schedule` / `skills` / `mcp` / `net` / `floating` / `hotkey` / `window` / `tray` / `notify` / `app` / `quickEdit`**

### 2. 共享 UI 积木包 `dsh-app-center-ui`（`packages/dsh-app-ui`）与 `@changfenhuang/dsh-genui/embed`

- **数据存储分层约定（UI 偏好 / 小 JSON / SQLite 优先 / 可读文档）**：
  - **UI 偏好**仅存 `localStorage`，使用 `scopedStorageKey(appId, key)`；
  - **小体量配置/状态**存 `<appDir>/data/*.json`（通过 `createVersionedAppStore` 管理 `schemaVersion` 信封与串行写队列）；
  - **大数据量 / 结构化数据**（> 数百条记录、运行日志、任务历史、全文检索索引、分块、截图元数据、遥测等）**优先在 `headless` handler 中使用 Node 22+ 内置 `node:sqlite` `DatabaseSync`** 落盘 `<appDir>/data/<name>.db`（开启 `PRAGMA journal_mode = WAL`、`busy_timeout = 5000`、合理索引与参数化查询，严禁塞进大 JSON/TXT/CSV 或 `localStorage`）；
  - **知识/笔记类用户文档**完整保留转换后的 Markdown 原文（AI 摘要仅放 metadata/frontmatter），非 MD 原件同步存入 `attachments/` 并关联；后台 `headless` 入库脚本只返回短回执与首尾摘录。
- **`dsh-app-center-ui` 统一生产原语（导出 `.`、`./styles.css`、`./browser`）**：
  - **布局与导航原语**：`AppTopbar`（统一 `44px` 安全区顶栏）、`AppSidebar`、`SidebarListItem`（无边框柔和激活填充 `--dui-bg-active`）、`ResizablePanel` / `ResizeHandle` / `useResizableWidth`；
  - **控件与推荐原语**：`UiButton`（`primary`/`secondary`/`ghost`/`danger`）、`UiBadge`、`UiSegmented`（凹陷轨道 + 抬升选中胶囊，零黑框）、`UiTabs`、`UiEmptyState`、`UiSectionHeader`、`UiRecommendationGrid` / `UiRecommendationCard`（支持 `UiRecommendationVariant = 'card' | 'list'`：`variant="list"` 用于窄侧栏透明无外框发丝列表 + 单行 `nowrap` 标题 + 行内 `换一批`，`variant="card"` 用于宽画布编辑卡片）、`UiSelect` / `UiSwitch` / `UiInput` / `UiNumberInput`；
  - **AI 对话、可视化编排与底座**：`ChatComposer`、`ComposerTriggers`、`AgentOutputView`（含 `resolveImageUrl` 嵌入式图片解析、Quote-to-Chat、`createPortal` 视口夹紧 `SessionHistoryPanel`）、`SessionHistoryPanel`、`ModelSelectorPopover`、`CompactChatDock`、`QuickEditOverlay`、`WorkflowDagCanvas`（支持 `fitKey` 自动居中适配、空白/中键/`Space+拖拽` 平移与光标锚定平滑缩放） / `runWorkflowDag`、`createBridgeStreamTracker`、`createVersionedAppStore` / `scopedStorageKey`、`initUnifiedTopbar`、`MarkdownRich`（含 `defaultResolveImageUrl` / `resolveImageUrl`）、`TimelineView`、`VoiceButton`；
  - **全局无框细滚动条与动效令牌**：`styles.css`（及 `sdk/dsh-ui.css`）全局生效 `6px` 透明无轨细滚动条（`--dui-scrollbar-thumb*` / `--ui-scrollbar-thumb*`、悬停显现圆角滑块，`.dui-scroll-hidden` 隐藏横向条），动效令牌统一 `--dui-dur-fast: 140ms`、`--dui-dur-base: 180ms`、`--dui-ease: cubic-bezier(0.2, 0, 0, 1)`、`--dui-ease-out: cubic-bezier(0.22, 1, 0.36, 1)` 及 `.dui-fade-up` / `.dui-pop-in`（零过冲且尊重 `prefers-reduced-motion`）。
- **`@changfenhuang/dsh-genui/embed`**：`GenuiBlock`、`ErrorBoundary`、`processGenuiSpec`、`setGenuiAssetBase`（指向 Bridge `/sdk/genui-assets/`）。

### 3. `sdk/dsh-app-cli.mjs`（语言无关 CLI）

供 Swift、Tauri、Electron、Python、Bash、Rust 等自定义 APP 调用本地 Bridge：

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
