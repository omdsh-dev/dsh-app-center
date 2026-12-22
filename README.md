# APP 中心 · dsh-app-center

为 macOS DSH Desktop 打造的 APP 中心插件：在左侧栏提供统一入口，用来发现、创建、打包并管理「依附 DSH 本体、能调用 DSH 能力、拥有独立图标」的 **AI 原生 / Agentic 化 macOS APP**（同时也支持构建无需 AI 能力的纯功能 / 工具型 macOS APP）。

当前版本 `0.4.0` 已发布至 npm（`dsh-app-center`），提供插件 Host、DSH 原生风格 Client UI（`/uiux-design` 规范 + 原生模型选择器 + 统一双模语音胶囊）、双创建预设（内嵌 `uiux-design` 与 `dsh-app-builder` 严格 TS+Git 脚手架技能）、100% 全屏可视化原型工作台、远程语音输入/朗读自动配置（`deepseek-asr` / `deepseek-tts`）、预编译 Swift/AppKit + WKWebView 通用外壳（38px 一体标题栏红绿灯对齐 / 无边框 / 菜单栏贴边 Popover / 贴桌置顶 / 纯图标快捷圈选速改 / 独立 CUA 审批浮窗 / 独立 `--build-panel` 悬浮构建面板与可视化提问自动放大回缩）、内置 Web Components、`DSHApp` SDK / CLI、自动排障、本地能力桥以及 `.app` 打包签名。

## 架构总览

```text
DSH Desktop (macOS)
├─ dsh-app-center Client (client.js + build-panel.js)
│  ├─ 侧栏入口 (sidebar.panellist) + 主面板 (main: app-center) + 跨窗自动切回 (layout.selectPanel)
│  ├─ Onboarding / AppList (空态即兴创作 + 桌面微缩预览 / 已装应用库) / AppDetail / SettingsView / PermissionBanner
│  └─ Creation Studio: IdeaComposer (DSH 原生 ModelSelect + 自动校验开关 + 统一双模语音胶囊)
│        + BuildStreamView (复用至独立 Swift --build-panel) + TimelineView + 100% 全屏 VisualAskCard
│         ↕  /app-center RPC  +  user-questions/request (仅 activeSessionId / 活跃构建浮窗)
├─ dsh-app-center Host (index.js)
│  ├─ AppRegistry (~/.dsh/app-center/apps/<id>/, tokens.json, state.json, app-sessions.json)
│  ├─ PermissionManager (manifest 声明 + cua 高风险交互审批 / 独立原生审批浮窗)
│  ├─ CapabilityBridge (127.0.0.1:0 HTTP /v1/* + WS /ws + /v1/ui/build-panel + 独立浮窗问答托管, runtime.json)
│  ├─ Packager (自动编译 TS 源码 + 6 文件 SDK 同步 + ad-hoc codesign -> ~/Applications/<Name>.app)
│  └─ 预设钩子: ctx.betterAskUser.requireVisualForPreset(...)
├─ 双创建预设 (cordis.patch.yml)
│  ├─ app-center-ordinary      (PTC 去 planning/tool-schedule + Timeline + visual-mode + uiux-design/dsh-app-builder)
│  └─ app-center-professional  (同上，先讲方案与取舍再确认)
└─ 独立 macOS .app (~/Applications/<Name>.app)
   ├─ 预设外壳: native/bin/dsh-app-shell (Swift/AppKit + WKWebView + window.dshNative + 独立 --build-panel/--approval-dialog)
   │   └─ UI (ui/index.html, ui/floating.html, ui/dist/*.js) + /sdk/{dsh-app-sdk,dsh-ui,dsh-quick-edit}.js
   └─ 或自定义技术栈: Swift/Tauri/Electron/Python + sdk/dsh-app-cli.mjs 或 HTTP/WS Bridge
```

## 核心特性

- **双用户模式（仅影响新建/迭代 APP）**：
  - **普通用户**：默认使用预设 Swift/WKWebView 外壳，由 DSH 直接决策并静默处理轻量依赖，用直观的 HTML 视觉原型代替技术问答。
  - **专业用户**：先讲清架构、技术栈选型（预设外壳 或 自定义框架 + Bridge/CLI）、能力权限与风险，确认后再实现。
  - 首次进入必选，状态保存在客户端 `localStorage`（`dsh-app-center.mode.v1`）并与 Host `state.json` 同步，可随时在右上角齿轮按钮进入**设置中心**切换。
- **混合式主界面（`AppList` + `StarterPreviewGrid`）**：
  - **极简顶栏**：仅保留「APP 中心」标题、有应用时的搜索框与「新建」按钮，以及右上角「设置中心」齿轮图标。
  - **空态即创作**：尚无 APP 时直接展示输入框、长按语音按钮与 2×2 **macOS 形态微缩预览卡片**（随身听记悬浮窗、晨间播报菜单栏、桌面理货员窗口、静默番茄计时器），点击即进入创建流程。
  - **应用库网格**：已有 APP 时展示 macOS squircle 圆角图标卡片、形态与快捷键信息（`window` / `floating` / `tray`）、2 行简介与只读 AI 能力标签，支持即时搜索。
- **独立设置中心（`SettingsView`）**：
  - 集中管理普通 / 专业协作模式切换、远程语音输入/朗读状态与一键检测同步（`deepseek-asr` / `deepseek-tts`）、全局默认桌面操控（`cua`）策略（`每次询问` / `始终拒绝`）、本地能力桥状态，以及源码目录 / 应用安装目录「在 Finder 打开」。
- **极简 Creation Studio 与 DSH 原生体验**：
  - **DSH 原生输入体验**：复用 DSH 原生 `ModelSelect` 完整模型与思考深度选择器、原生 `InputBar` 卡片与「让 Agent 自动校验 APP 功能」滑动开关（默认开启，关闭可跳过耗时 CUA 自检加快交付）。
  - **官方 Timeline 与响应式构建流（`BuildStreamView`）**：复用 `@deepseek-ai/dsh-timeline` 投影并始终呈现助手最新回复文本，响应式适配全屏、侧栏与独立悬浮构建窗。
  - **100% 全屏可视化 HTML 原型工作台**：联动 `dsh-better-ask-user`（`visual-mode` + `requireVisualForPreset`），桌面内联采用「选项 Tab + 单图预览」防裁切，`< 560px` 窄屏自动切紧凑摘要卡；展开 / 并排对比直接铺满 100% 全屏（宽屏左侧 260px 醒目方案卡栏 + 右侧全高画布，窄屏顶部等分铺满切换条，底部通栏可直接写意见与提交）。
  - **统一双模自包含语音胶囊（`VoiceHoldButton` / `<dsh-voice-input>`）**：同时支持**按住说话**（长按松开即识别）与**点按说话**（短按锁定免提录音，带实时声波、`×` 取消），全部状态与错误严格内收胶囊内不外溢，在 APP 中心、独立构建浮窗、Quick-Edit 与生成的独立 APP 内保持一致体验；插件默认声明并自动将 DSH 语音切换至远程 API（`deepseek-asr` / `deepseek-tts`）。
  - **强制 TypeScript + Git 脚手架与 `/uiux-design` 规范**：双创建预设专属挂载 `skills/uiux-design/` 与 `skills/dsh-app-builder/`（含 `scripts/init-app.mjs` 一键生成 `strict: true` TS + esbuild + Git 工程，零影响其他 DSH 会话）。
  - **AI 原生 + 纯工具双场景示例**与**一键跳转完整会话**。
- **预编译通用 macOS 原生外壳（`native/bin/dsh-app-shell`）与 Quick-Edit 速改闭环**：
  - 零外部依赖的 Swift/AppKit + WKWebView 单二进制（arm64，已 ad-hoc 签名，配合 `dsh-app-shell.sha256` 源码指纹防漏编门禁），内置回环静态 HTTP 服务（挂载 `/sdk/*`）并注入 `window.dshNative`。
  - 原生支持 `hiddenInset` 38px 紧凑一体标题栏（与系统红绿灯精准对齐）、无边框/悬浮窗（`NSPanel`）、菜单栏贴边 Popover、`windowLevel` 贴桌/置顶、系统通知、全局快捷键，以及无感拉起 DSH 与自动排障。
  - **标题栏纯图标 Quick-Edit 圈选批注 + 独立悬浮构建面板（`--build-panel`）**：支持矩形框选 / 箭头指向 / 自由画笔批注（自动锁定原生窗口防拖动，纯文本模型自动降级保留磁盘标注图与选区提示）；提交后由独立 Swift 进程承载同源 `BuildStreamView`（主 APP 热重载或重启时不中断），支持直接承接纯文本与可视化 HTML 提问（带 HTML 原型时窗口自动平滑放大，提交后自动平滑回缩），并可一键跳回 DSH APP 中心。
- **本地 DSH 能力桥与分级权限**：
  - `127.0.0.1:0` 回环 HTTP + RFC 6455 WebSocket，按 APP 独立 `0600` Bearer token + `X-DSH-App-Id` 鉴权。
  - 封装 `agent`、`stt`、`tts`、`cua`、`schedule`、`skills`、`mcp`、`workspace` 能力；常规能力由 `app.json` 开关控制，高风险 `cua` 支持 `ask`（默认，APP 中心内联审批弹卡，60s 超时）/ `allow_always` / `deny`。
- **语言无关 SDK 与 CLI（`sdk/`）**：
  - `sdk/dsh-app-sdk.js` 同时支持浏览器 `<script>`（`window.DSHApp`）与 Node ESM 导入；附完整 `dsh-app-sdk.d.ts`。
  - `sdk/dsh-app-cli.mjs` 让任意语言（Swift / Tauri / Electron / Python / Bash / Rust）以一致契约调用 DSH 能力桥。
- **统一 APP 管理与会话视图**：
  - APP 详情页采用简洁面包屑 +「更多 ⋯」菜单（重新打包、在 Finder 查看源码/应用包、卸载删除）；`app.json` 能力由创建 agent 决策声明，界面不再提供手动 8 项开关，仅以只读标签展示已启用的 AI 能力。
  - 统一展示每个 APP 名下的 `build`（创建/迭代）与 `runtime`（APP 运行时创建）会话，点击即可在 DSH 对话视图打开；APP 本身不占用额外侧栏入口。
- **完整双语支持**：简体中文 / English 跟随 DSH 语言自动切换。

## 安装要求

- macOS（仅限 `darwin`）
- DSH Desktop `^0.3.0-rc.4`
- Node.js `>=22`（运行构建、测试、打包 CLI）

可通过 npm 包名 `dsh-app-center` 直接安装（在 DSH 插件管理中添加 `dsh-app-center`），或用于本地开发时选择本仓库根目录安装。安装后启用 `app-center` 行即可在左侧栏看到「APP 中心」入口。

> 提示：本插件在 `cordis.patch.yml` 中依赖并声明了 `dsh-better-ptc`、`dsh-better-ask-user` 与 `@deepseek-ai/dsh-timeline`。

## 开发、构建与测试

```sh
npm run build         # esbuild 构建 index.js、client.js 与 build-panel.js
npm run typecheck     # TypeScript 类型检查（Host + Client）
npm run check         # 静态一致性与约束校验（含 Swift 源码 SHA-256 防漏编校验与 node --check）
DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL=1 npm test   # 运行 Host 与 SDK 自动化测试
./native/build.sh     # 重新编译、ad-hoc 签名、刷新 SHA-256 并自测 native/bin/dsh-app-shell
```

手动打包指定 APP 到 `~/Applications`：

```sh
node scripts/package-app.mjs <appId>
```

### 发布流程（Tag 自动发布到 npm）

仓库通过 `.github/workflows/release.yml` 与 npm Trusted Publishing (OIDC) 实现打 tag 自动发版（无需 `NPM_TOKEN`）：

1. 修改 `package.json` 的 `version`，提交并推送到 `main`。
2. 推送与版本号严格匹配的 `v<version>` tag：
   ```sh
   git tag v0.3.1 && git push origin v0.3.1
   ```
3. GitHub Actions 将在 `macos-latest` 自动重新编译/签名/自测 `native/bin/dsh-app-shell`、执行构建与全量测试、以 `--provenance --access public` 发布到 npm（含 `-` 预发布号走 `alpha`，正式版走 `latest`），并自动创建 GitHub Release。

### 当前验证状态

- **已通过自动化验证**：TypeScript 类型检查（0 错误）、`npm run build`（`index.js` + `client.js` + `build-panel.js`）、`npm run check`（静态一致性与 Swift SHA-256 校验 786/786）、`DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL=1 npm test`（Host + SDK 单测 22/22）、`native/bin/dsh-app-shell --self-test`（21/21）及 `codesign --verify`。
- **待真机持续回归**：DSH Desktop 窗口内的麦克风实测 STT、系统通知、全局快捷键与高风险 `cua` 真实弹窗审批需在真实 macOS 桌面环境人工复核。

## 仓库结构

| 路径 | 作用 |
|---|---|
| `package.json`、`cordis.patch.yml` | DSH bundle 清单、插件挂载与双创建预设 |
| `.github/workflows/` | macOS CI（`ci.yml`）与 Tag 自动发版 OIDC 工作流（`release.yml`） |
| `src/shared/types.ts` | Host / Client / Bridge 共享类型与 RPC 契约 |
| `src/host/` → `index.js` | Registry、Bridge（含独立浮窗问答托管）、Permissions、Packager、Voice Setup、RPC 与 Host 单测 |
| `src/client/` → `client.js` + `build-panel.js` | `/uiux-design` DSH Client UI、BuildStreamView、ModelSelector、100% 全屏 VisualAskCard、统一双模语音胶囊与独立浮窗入口 |
| `skills/uiux-design/`、`skills/dsh-app-builder/` | 创建预设专属设计规范与严格 TS + Git 脚手架技能（`scripts/init-app.mjs`） |
| `native/` | Swift/AppKit + WKWebView 通用原生外壳、预编译产物 `bin/dsh-app-shell` 与源码指纹 `.sha256` |
| `sdk/` | 双模 `dsh-app-sdk.js`、`.d.ts`、`dsh-ui.{css,js}`、`dsh-quick-edit.js`、`dsh-app-cli.mjs` 与测试 |
| `scripts/` | `build.mjs`、`check.mjs`、`package-app.mjs` |
| `prompts/` | 普通 / 专业模式提示词 |
| `templates/app/` | `schemaVersion: 2` 新 APP 可复制模板 |
| `locale/`、`icon.svg` | 插件管理双语元数据与图标 |
| `docs/` | 产品定义、架构、APP 规范与路线图 |

## 文档

- [docs/README.md](docs/README.md) — 文档索引与状态约定
- [docs/product.md](docs/product.md) — 产品定义、双模式与用户流程
- [docs/architecture.md](docs/architecture.md) — 系统架构、Bridge API、权限与视觉原型机制
- [docs/app-format.md](docs/app-format.md) — APP 目录、`app.json` v2、`window.dshNative`、`DSHApp` SDK 与 CLI
- [docs/roadmap.md](docs/roadmap.md) — 已完成项、后续规划与未决问题
- [AGENTS.md](AGENTS.md) — 在本仓库工作的 agent 指令

## 许可

MIT，见 [LICENSE](LICENSE)。
