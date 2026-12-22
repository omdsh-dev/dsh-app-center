# APP 目录、Manifest v2、原生外壳与 SDK 规范

> **状态：已实现。** `AppRegistry`、`Packager`、`native/bin/dsh-app-shell`、`sdk/dsh-app-sdk.js`、`sdk/dsh-app-cli.mjs` 均已按本规范落地。

## 存储与产物路径

- **数据根目录**：`~/.dsh/app-center/`（可通过环境变量 `DSH_APP_CENTER_DIR` 覆盖）
  - `runtime.json`（`0600`）：本地 Capability Bridge 运行时发现信息（`version`、`pid`、`host`、`port`、`httpUrl`、`wsUrl`、`startedAt`）。
  - `tokens.json`（`0600`）：按 `appId` 隔离的随机 Bearer token 表。
  - `state.json`：全局用户模式记录（`ordinary` / `professional`）。
  - `app-sessions.json`：每个 APP 的会话归属与角色标签（`build` / `runtime`）。
  - `apps/<appId>/`：各 APP 源代码目录。
- **打包产物目录**：`~/Applications/<Name>.app`（可通过环境变量 `DSH_APP_CENTER_APPLICATIONS_DIR` 覆盖）。

## APP 源目录结构（模板见 [templates/app](../templates/app/)）

```text
~/.dsh/app-center/apps/<appId>/
├─ app.json             身份、运行时配置、能力与权限清单（schemaVersion: 2）
├─ icon.svg             APP 图标（打包时自动生成 AppIcon.icns）
├─ ui/
│  ├─ index.html        主窗口入口（native-shell 默认）
│  └─ floating.html     可选悬浮窗入口
├─ prototypes/          创建/迭代时存放供 visualPath 引用的本地 HTML 原型
├─ AGENTS.md            该 APP 自己的 agent 指令
├─ README.md            使用与维护说明
└─ docs/README.md       该 APP 自己的文档入口
```

- `<appId>` 须匹配 `^[a-z0-9][a-z0-9-]{0,62}$`。
- 每个 APP 的对话会话统一归档在 APP 中心详情页（`build` 与 `runtime`），不占用额外 DSH 侧栏入口。

## `app.json` schemaVersion 2

`AppRegistry` 兼容读取 `schemaVersion: 1` 与 `2`，新模板默认使用 `2`：

```json
{
  "schemaVersion": 2,
  "id": "my-app",
  "name": "我的 APP",
  "description": "用一句话说明这个 APP 做什么。",
  "version": "0.1.0",
  "icon": "icon.svg",
  "runtime": {
    "type": "native-shell",
    "entry": "ui/index.html",
    "window": {
      "width": 960,
      "height": 680,
      "minWidth": 520,
      "minHeight": 400,
      "resizable": true,
      "showOnLaunch": true,
      "title": "我的 APP"
    },
    "floating": {
      "enabled": true,
      "entry": "ui/floating.html",
      "width": 360,
      "height": 260,
      "alwaysOnTop": true,
      "shortcut": "cmd+shift+space"
    },
    "tray": {
      "enabled": true,
      "title": "我的 APP",
      "tooltip": "我的 APP",
      "hideOnClose": true
    },
    "hotkeys": []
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
  }
}
```

### 字段说明

- `runtime.type`：
  - `"native-shell"`（默认）：使用预编译 Swift/AppKit + WKWebView 外壳 `native/bin/dsh-app-shell` 托管 `runtime.entry`（及可选 `floating.entry`）。
  - `"custom"`：使用自定义可执行文件 `runtime.executable`（如 SwiftUI、Tauri、Electron、Python 封装）。
- `runtime.tray`：启用 `hideOnClose: true` 且 `window.showOnLaunch: false` 时，打包器会在 `Info.plist` 中配置 `LSUIElement` 支持纯托盘常驻模式。
- `capabilities`：8 项能力开关，默认为 `agent: true, workspace: true`，其余 `false`。
- `permissions.cuaPolicy`：高风险 `cua` 权限策略，取值为 `"ask"`（默认）、`"allow_always"`、`"deny"`。

## `.app` 打包结构（`src/host/packager.ts`）

执行 `node scripts/package-app.mjs <appId>`（或在 APP 中心点击「重新打包」）会在 `~/Applications/<Name>.app` 生成并执行 `/usr/bin/codesign --force --deep --sign -` ad-hoc 签名：

- `Contents/MacOS/<executable>`：复制自 `native/bin/dsh-app-shell`（或 `runtime.executable`）。
- `Contents/Info.plist`：包含 Bundle ID、版本、显示名称、`LSUIElement`（按需）与 `NSMicrophoneUsageDescription`（麦克风权限说明）。
- `Contents/Resources/AppIcon.icns`：从 `icon.svg` 自动转换生成（`qlmanage` / `sips` / `iconutil`，含纯 JS PNG 回退）。
- `Contents/Resources/app-runtime.json`（`0600`）：注入 `appId`、`appDir`、Bridge 发现路径与该 APP 专属 Bearer token。
- 同步全部 6 个 SDK 文件（`dsh-app-sdk.js`、`dsh-app-sdk.mjs`、`dsh-app-sdk.d.ts`、`dsh-ui.css`、`dsh-ui.js`、`dsh-quick-edit.js`）到 `<appDir>/sdk/` 与 `Contents/Resources/sdk/`，由原生外壳回环 HTTP 服务挂载在 `/sdk/*`（`--reload-ui` 也会先同步 `<appDir>/sdk/` 并自动运行 `<appDir>/scripts/build.mjs` 编译 TypeScript 后再发送 `SIGUSR1`）。

## TypeScript + Git 工程脚手架（`skills/dsh-app-builder/scripts/init-app.mjs`）

所有由 APP 中心创建的桌面应用强制采用严格 TypeScript（`src/*.ts`，`strict: true`，禁用手写 `.js` 业务文件）与 Git 版本控制。原型确认后运行内置脚手架即可一键生成对应形态工程并初始化 Git 仓库：

```sh
node <pluginRoot>/skills/dsh-app-builder/scripts/init-app.mjs \
  --app-dir ~/.dsh/app-center/apps/<appId> \
  --archetype <workbench|floating-capsule|menubar-popover|desktop-widget|compact-utility|dual-window> \
  --name "<应用名>" [--cua] --force
```

生成内容包含 `tsconfig.json`、`package.json`、`scripts/build.mjs`（自动复用插件或本地 `esbuild`/`tsc`，编译 `src/*.ts` → `ui/dist/*.js`）、`src/types.d.ts`、`src/main.ts`（及按需 `src/floating.ts`）、`ui/*.html`、`.gitignore` 与初始 Git commit。

## 原生外壳编译与独立浮窗模式（`native/AppCenterShell.swift`）

`native/bin/dsh-app-shell` 由 Swift/AppKit + WKWebView 编译而成（零外部依赖），同时支持三种运行模式：
1. **默认 APP 外壳模式**：托管主窗口（`default` / `hiddenInset` 38px 紧凑一体栏 / `frameless`、`vibrancy`、`windowLevel`、`hideOnBlur`）、悬浮窗（`NSPanel`）、菜单栏图标与贴边 Popover 弹层（`tray.popover: true`）、全局快捷键、系统通知与作用域文件读写。
2. **`--approval-dialog` 模式**：独立 macOS 悬浮审批 `NSPanel`，用于运行期 `cua` 权限一键审批。
3. **`--build-panel` 模式**：独立 macOS 悬浮构建 `NSPanel` 进程，加载 Host Bridge `/v1/ui/build-panel` 呈现与 `CreateStudio` 同源的响应式 `BuildStreamView`（在目标 APP 执行 `--reload-ui` 或 `--relaunch` 时完全不中断）。

> **编译必做约定**：凡修改 `native/AppCenterShell.swift`，必须运行 `./native/build.sh`（执行 `swiftc -O -whole-module-optimization -warnings-as-errors` 编译、ad-hoc 签名、写入 `native/bin/dsh-app-shell.sha256` 并运行 `--self-test`）。`npm run check` 会自动核对 `AppCenterShell.swift` 的 SHA-256，防止源码改动后漏编译。

## 原生外壳桥接：`window.dshNative`

`native/AppCenterShell.swift` 在主窗口与悬浮窗 `NSPanel` 的 WKWebView 文档加载起始阶段自动注入 `window.dshNative` 与 `--dsh-titlebar-height`（`hiddenInset` 为 `38px`）：

| 命名空间 | 方法 |
|---|---|
| `window` | `show()`, `hide()`, `focus()`, `setTitle(title)`, `setSize(w, h, opts?)`, `center()`, `minimize()`, `close(opts?)`, `startDrag()`, `setMovable(bool)`, `setAlwaysOnTop(bool)`, `setLevel('normal'\|'floating'\|'desktop')` |
| `floating` | `show(opts?)`, `hide()`, `toggle()`, `setFrame(rect)`, `setAlwaysOnTop(bool)`, `load(relPath)` |
| `tray` | `setVisible(bool)`, `setTitle(title)`, `setTooltip(text)`, `setIcon(pathOrSvg)`, `setMenu(items)`, `onMenuClick(cb)` |
| `notify` | `send({ id?, title, subtitle?, body })`, `onClick(cb)`（`.app` 内使用 `UNUserNotificationCenter`，非 `.app` 回退 `osascript`） |
| `hotkey` | `register(id, shortcut)`, `unregister(id)`, `onTrigger(cb)`（Carbon `RegisterEventHotKey`，如 `cmd+shift+space`、`ctrl+opt+k`） |
| `dsh` | `getRuntimeConfig()`, `ensureRunning(timeoutMs?)`, `openTroubleshoot(opts?)`, `openAppCenter(opts?)` |
| `app` | `reload()`, `captureScreenshot()`, `saveFeedbackScreenshot(opts)`, `iterate(opts)`, `getIterateStatus(sessionId)`, `openBuildPanel(sessionId)` |
| `quickEdit` | `setStatus(opts)`, `onToggle(cb)` |
| `system` | `openExternal(url)`, `copyText(text)`, `readClipboard()`, `pickFile(opts?)`, `saveFile(opts?)`, `readFile(opts)`, `writeFile(opts)`, `revealInFinder(path)`, `quit()` |

内置 POSIX 回环静态 HTTP 服务监听 `127.0.0.1:0`，严格校验规范化路径防目录穿越，并同时支持经典 `<script>` 与 ESM 方式提供 `/sdk/dsh-app-sdk.js`。

## `DSHApp` SDK 与 CLI（`sdk/`）

### 1. `sdk/dsh-app-sdk.js`（浏览器 `window.DSHApp` + Node ESM）

在 HTML 中直接引入：

```html
<script src="/sdk/dsh-app-sdk.js"></script>
<script>
  await window.DSHApp.ensureDSH()
  const { sessionId } = await window.DSHApp.agent.createSession({ preset: 'ptc' })
  await window.DSHApp.agent.prompt(sessionId, '你好，帮我总结今天的工作')
</script>
```

主要接口（完整类型见 `sdk/dsh-app-sdk.d.ts`）：

- 基础：`configure`, `getRuntimeConfig`, `ensureDSH`, `health`, `me`, `isNativeShell`
- `agent`：`createSession`, `listSessions`, `prompt`, `cancel`, `getState`, `listModels`, `subscribe(sessionId, onEvent)`（WS 自动重连）
- `stt`：`catalog`, `transcribe`, `startRecording`, `recordAndTranscribe`, `encodePcm16Wav`（16 kHz 单声道 PCM16 WAV）
- `tts`：`synthesize`, `speak`
- `cua`：`status`, `run`
- `schedule`：`list`, `create`, `update`, `delete`
- `skills`：`list`
- `mcp`：`list`
- 原生能力透传：`window`, `floating`, `tray`, `notify`, `hotkey`, `system`

### 2. `sdk/dsh-app-cli.mjs`（语言无关 CLI）

供 Swift、Tauri、Electron、Python、Bash、Rust 等任意自定义 APP 调用，契约与 SDK 完全一致：

```sh
node <pluginRoot>/sdk/dsh-app-cli.mjs health
node <pluginRoot>/sdk/dsh-app-cli.mjs ensure-dsh
node <pluginRoot>/sdk/dsh-app-cli.mjs me
node <pluginRoot>/sdk/dsh-app-cli.mjs agent create|list|prompt|cancel|state|models|subscribe
node <pluginRoot>/sdk/dsh-app-cli.mjs stt catalog|transcribe
node <pluginRoot>/sdk/dsh-app-cli.mjs tts synthesize [--out file.wav]
node <pluginRoot>/sdk/dsh-app-cli.mjs cua status|run
node <pluginRoot>/sdk/dsh-app-cli.mjs schedule list|create|update|delete
node <pluginRoot>/sdk/dsh-app-cli.mjs skills list
node <pluginRoot>/sdk/dsh-app-cli.mjs mcp list
```
