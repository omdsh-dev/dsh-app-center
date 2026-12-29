# APP 中心 · dsh-app-center

> **把 DeepSeek Harness 变成你的 macOS 原生应用工坊与系统级效率中枢。**

[![Platform](https://img.shields.io/badge/platform-macOS%20(darwin)-111214?style=flat-square)](https://github.com/omdsh-dev/dsh-app-center)
[![DSH Desktop](https://img.shields.io/badge/DSH%20Desktop-%5E0.4.0--rc.1-4176E6?style=flat-square)](https://github.com/omdsh-dev/dsh-app-center)
[![Node](https://img.shields.io/badge/node-%3E%3D22-339933?style=flat-square)](https://nodejs.org)
[![License](https://img.shields.io/badge/license-MIT-6b7280?style=flat-square)](LICENSE)

**APP 中心（`dsh-app-center`）** 是一款专为 macOS DSH Desktop（`^0.4.0-rc.1`）打造的插件，让你可以用自然语言快速创造、安装、打包并管理**原生 macOS 桌面应用**——它们既能以**单行 `44px` 融合顶栏**无缝融入 DSH 侧栏，也能以**纯悬浮工具窗**或**零 TCC 独立 `.app`** 独立运行；既能调用 DSH 全套能力（LLM、Agent、DeepSeek OCR/Search、免手动 VAD 语音、CUA、Schedule），也能通过 **Skill 渐进式能力暴露**向整个生态反向开放能力，并通过**系统级全局快捷键 + Spotlight 通用浮窗**在任意桌面场景下随手唤起。

---

## 你能用它做什么

### 1. 一句话创造属于你的 macOS APP（积木架 + 示范样本）
- **双模式创作，各取所需**：
  - **普通模式**：直接描述想法（支持文字、语音、参考图），DSH 基于预置严格 TypeScript + `dsh-app-center-ui` 生产积木库与 6 大内置源码示范样本快速落地，默认以统一 `44px` 融合侧栏呈现，开箱即用。
  - **专业模式**：先对齐目标范围、展示形态、技术栈与能力边界，再按确认方案精准交付（支持预设 WKWebView 外壳或任意自定义框架接入本地 Bridge / CLI）。
- **四种展示形态自由切换**：支持 **DSH 侧栏融合主视图（`sidebar`）**、**纯桌面悬浮工具（`floating`）**、**独立 macOS `.app`（`app`）** 以及 **双形态并存（`both`）**；内嵌原位画笔/框选「速改」浮层，随时圈选界面直接让 AI 迭代。
- **多源外部应用安装 & 平滑升级**：支持 GitHub、npm（含独立可发布 `dsh-app-*` 插件包）、压缩包或本地目录两步预览安装，支持 Git 双层 `upstream` 3-Way AI 平滑升级并安全保留用户 `data/` 数据。

### 2. 全局快捷键 & 一体化 Spotlight 通用浮窗
按下快捷键，在任何全屏应用上方秒级调动 AI、全生态 APP 能力与 DSH 主会话：

- **一步创建，全由 AI 生成**：新建时只需填「想做什么」并录入快捷键（实时检测已有绑定与 macOS 保留热键冲突，一键采纳不冲突组合），名称、前置采集与混排执行步骤全部由 AI 自动生成并立即生效；支持声明式 `preCapture` 零闪屏预截屏与一键「试运行」。
- **两层独立体系**：**系统通用快捷键**（自由混排全部已装 APP 能力、直连多模态 AI、委派 DSH 主会话、写入剪贴板）与 **应用快捷键**（保留内置快捷键保护与一键恢复默认）。
- **六大可自由组合的前置输入组件**：浮窗仅输入框、立即截取当前屏、框选截屏区域、立即读剪贴板、获取选中文本、纯语音速记；结果流式展示，支持**原地多轮追问**与**一键转入 DSH 主会话**。

### 3. 6 款独立 NPM 旗舰应用（单源解耦）
6 款深度打磨的原生旗舰应用均作为**独立可发布的 NPM DSH 插件（`packages/apps/dsh-app-*`）**分发，可在 DSH 插件市场直接按需安装（自动依赖 `dsh-app-center` 基座），同时其轻量源码样本内置于主包供创作 Agent 按需参考：

- **「随记」（`dsh-app-knowledge-studio`）**：100% 原生 Obsidian Markdown Vault、TipTap 所见即所得编辑器、独立知识关系图谱、单 Loop 入库 + `DSHApp.ocr` + headless `saveNote`（接入截图栏「一键入随记」）、纯 TS 导出 `.docx`/`.pptx` 与悬浮胶囊（`Alt+Space`）。
- **「论文阅读」（`dsh-app-paper-reader`）**：全屏论文书架 + 新论文发现、100% 无会话直连 LLM 双语翻译与表格/公式防重叠排布、`DSHApp.ocr` 扫描件识别、双栏框选语义问答（增量上下文保 Prefix Cache）、**「交给 DSH 复现/研究」**委派工作流及截图入书架 `addPaper`。
- **「执行悬浮窗」（`dsh-app-live-island`）**：DSH 三态桌面灵动悬浮窗（`compact` 进度环 / `peek` 节点推进自动弹出 / `expanded` 多会话 Timeline 任务树全景 + DSH 快捷指令栏，随时新建或插话控制运行中任务，`Alt+Shift+I`）。
- **「智能截图」（`dsh-app-snap-pilot`）**：声明式 `preCapture` 零闪屏区域/全屏截屏、高 DPI Canvas 标注/裁切/马赛克/贴图、`DSHApp.ocr` + Apple Vision 两阶段 OCR、表格提 CSV、开放跨插件/APP 快捷动作栏与临时 AI 一键转存 DSH 主会话（`Alt+Shift+S` / `Alt+Shift+A`）。
- **「智流」（`dsh-app-flow-pilot`）**：基于共享 `WorkflowDagCanvas` / `runWorkflowDag` 的去黑话并行步骤编排、一句话生成流程、定时巡检（`DSHApp.schedule`）、逐行隔离 CSV 批处理与悬浮接管条（`Alt+Shift+F`），接入截图栏「传给智流」。
- **「实战演练」（`dsh-app-rehearsal-coach`）**：向导式项目中心覆盖模拟面试、PPT/Keynote 演讲（CUA 实时翻页跟随）与汇报谈判；集成 **`DSHApp.stt.startAutoListen` 免手动自适应 VAD 连续语音对话** + DSH 远程 TTS 防回声轮转、GenUI 五维评分卡与悬浮提词条（`Alt+Shift+R`）。

### 4. Skill 渐进式能力暴露、标准化官方工具与零 TCC 安全架构
- **Skill 化能力治理（零全局工具膨胀）**：任意 APP 通过 `app.json` 声明 `provides.actions`（写盘首选隔离 Node 子进程 `headless`，界面跳转用 `ui-rpc`），Host 通过 `ctx.skills.registerProvider` 自动生成动态 Skill **`dsh-app-<appId>`** 并搭配唯一通用工具 **`app_center_call`** 按策略执行，配合 2 级树状跨应用白名单与声明式 `app.json` `settings`。
- **标准化 DeepSeek 官方工具 & 免手动 VAD 语音**：内置 `DSHApp.ocr.recognize`（原生直通 PDF/Word/PPT/图片）、`DSHApp.search.web`（支持 `ctx.web.search` 自动降级）与 Helper 原生自适应 VAD `DSHApp.stt.*AutoListen`（400ms pre-roll + TTS 回声保护）。
- **单一常驻 Helper，用户 `.app` 零 TCC**：麦克风、自适应 VAD、屏幕录制、辅助功能、全局快捷键与悬浮窗全部集中托管于 `~/.dsh/app-center/helper/DSH App Center Helper.app`，用户打包 `.app` 严守零 TCC，重打包永不重复弹窗。
- **单 Loop + 严格两层 AI 分流**：无状态任务走直连 `DSHApp.llm.complete/stream`（FIFO 并发队列与 JSON 3 次纠偏）；多轮与工具型任务走隐藏会话自动隐藏于 DSH 主侧栏；深度研究委派拉起可见 DSH 主会话。

---

## 快速开始

### 环境要求
- **系统**：macOS（仅限 `darwin`）
- **宿主**：DSH Desktop `^0.4.0-rc.1`
- **运行时**：Node.js `>=22`（用于构建、测试与打包 CLI）

### 安装到 DSH Desktop
- **直接安装（推荐）**：在 DSH Desktop 插件管理中通过 npm 包名 `dsh-app-center` 安装并启用 `app-center`，左侧栏即刻出现「APP 中心」入口。
- **本地开发安装**：
  ```sh
  git clone --recurse-submodules https://github.com/omdsh-dev/dsh-app-center.git
  cd dsh-app-center
  pnpm install
  npm run build
  ```
  然后在 DSH Desktop 插件管理中选择本仓库根目录加载。

---

## 架构概览

```text
DSH Desktop (macOS · ^0.4.0-rc.1 · Cordis 4.3)
├─ dsh-app-center Host (index.js · app-plugin.js · ./typert · ./types)
│  ├─ 5 域 TypertRemoteService：appCenterApps / appCenterBuilds / appCenterHelper / appCenterSettings / appCenterCapabilities
│  ├─ AppCapabilitiesManager：动态 Skill (dsh-app-<appId>) + 通用工具 app_center_call · 2 级白名单 · delegate_to_dsh · headless/ui-rpc
│  ├─ DeepSeek Official Tools：/v1/ocr (PDF/Office/图片) · /v1/search (含 ctx.web.search 降级)
│  ├─ CapabilityBridge (HTTP + WS)：/v1/ocr · /v1/search · /v1/settings · /v1/stt/auto-listen/* · /v1/llm/* · /v1/capabilities/* · /v1/dsh/* · /v1/capture/* · /v1/screenshot-actions/* · /v1/hotkey-runner/* · /v1/floating/* · /v1/system/* · /v1/net/fetch
│  └─ HelperManager / AppRegistry / AppInstaller / BuiltinsCatalog / PluginSync / PermissionManager / Packager (零 TCC)
├─ dsh-app-center Client (client.js · app-plugin-client.js · build-panel.js · hotkey-runner.js · ./remote)
│  ├─ Typert Remote + watchEvents 实时流 + dsh-client-store + 8 开放槽位 + plugins.row.config / plugins.bundle.config
│  ├─ 单视图首页 + 4-Tab 详情（声明式 settings + CUA 直显）+ Onboarding v4 + 统一 44px 融合顶栏 + lucide-react
│  └─ 两层快捷键 + 一步 AI 编排 + 一体化 Spotlight 浮窗 (hotkey-runner.js)
├─ native/ (双 Swift 原生二进制 + 双 SHA-256 防漏编门禁)
│  ├─ bin/dsh-app-helper  单一常驻 Helper：麦克风/自适应 VAD / 截屏 / 剪贴板 / 划词 / 全局热键 / 悬浮窗
│  └─ bin/dsh-app-shell   零 TCC 通用 APP 外壳（主动拉起 DSH、hiddenInset 安全区）+ --approval-dialog + --build-panel
├─ packages/
│  ├─ dsh-better-ptc · dsh-better-ask-user  Git Submodules
│  ├─ dsh-app-center-ui                            独立 UI 积木 NPM 包 (`dsh-app-center-ui`)
│  └─ apps/dsh-app-*                        6 款独立 NPM 旗舰应用（唯一源码真源；主包仅打包其源码样本供创作 Agent 参考）
└─ @changfenhuang/dsh-genui  官方 GenUI 交互图表生态 (cordis.patch.yml 挂载 + Bridge 离线代理)
```

---

## 开发、构建与发布

### 常用命令

```sh
npm run build         # 构建 index.js / app-plugin*.js / typert.*.js / client.js / build-panel.js / hotkey-runner.js 与类型声明
npm run typecheck     # TypeScript 类型校验（Host + Client）
npm run check         # 全量静态约束校验（Typert/Slots 导出、独立子包校验、双 Swift SHA-256、零 TCC 与中英双语键）
npm run test:ui       # 构建并测试独立 UI 积木包 dsh-app-center-ui
npm run check:apps    # 类型检查、构建并校验全部 6 款独立 APP 包
npm run test:apps     # 运行全部 6 款独立 APP 单元测试
npm run pack:all      # 校验主包、dsh-app-center-ui 与 6 款子 APP 的 npm pack --dry-run 产物边界
DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL=1 npm test   # 运行 Host 与 SDK 自动化测试
./native/build.sh     # 编译、ad-hoc 签名、刷新双 .sha256 并自测 dsh-app-shell 与 dsh-app-helper
node scripts/package-app.mjs <appId>                # 手动打包指定 APP 到 ~/Applications
```

### CI 与解耦独立发版（npm Trusted Publishing / OIDC）
仓库配置了 `macos-latest` 的 `.github/workflows/ci.yml`、`.github/workflows/release.yml`（主包）与 `.github/workflows/release-packages.yml`（`dsh-app-center-ui` 与 6 款独立子 APP）：
- **发布基座 `dsh-app-center`**：更新根 `package.json` `version` 后推送 `v<version>` tag（如 `git tag v0.10.1 && git push origin v0.10.1`），触发 `release.yml`。
- **独立发布 `dsh-app-center-ui` 或任意子 APP**：更新对应包的 `package.json`（子 APP 同步运行 `node scripts/apps.mjs sync-meta` 对齐 `app/app.json`）后推送 `<packageName>@<version>` tag（如 `dsh-app-center-ui@0.1.0`、`dsh-app-snap-pilot@1.3.0`），或在 GitHub Actions 手动触发 `release-packages.yml`（支持 `all` 或单个包，默认 `dry_run: true`）。
- 禁止向 npm 发布含 `link:` / `file:` / `workspace:` 的运行时依赖。

<details>
<summary><strong>查看仓库目录结构</strong></summary>

| 路径 | 作用 |
|---|---|
| `package.json`、`cordis.patch.yml`、`.gitmodules` | DSH bundle 清单、插件挂载、创建预设与子模块 |
| `packages/` | `dsh-better-ptc`、`dsh-better-ask-user`（Submodules）、`dsh-app-center-ui` 积木包、`apps/dsh-app-*` 6 款独立 NPM 旗舰应用（唯一源码真源） |
| `src/shared/` | 共享类型、JSON Schema → Zod 转换、Zod Schemas 与 Typert 契约定义 |
| `src/host/` → `index.js` + `app-plugin.js` + `typert.*.js` | 5 域 Typert 服务、Skill 化能力治理、DeepSeek OCR/Search、Helper 管理、Bridge 与打包器 |
| `src/client/` → `client.js` + `app-plugin-client.js` + `build-panel.js` + `hotkey-runner.js` | Slots/Store 前端、单视图首页、4-Tab 详情、Onboarding v4、两层快捷键与 Spotlight 浮窗 |
| `native/` | `AppCenterShell.swift`、`AppCenterHelper.swift`、预编译二进制 `bin/*` 与双 `.sha256` 指纹 |
| `sdk/` | `dsh-app-sdk.{js,mjs,d.ts}`、`dsh-ui.{css,js}`、`dsh-quick-edit.js`、`dsh-app-cli.mjs` |
| `skills/`、`prompts/`、`templates/app/` | `uiux-design` 与 `dsh-app-builder`（`references/01~05` + `init-app.mjs`）、模式提示词与新 APP 骨架 |
| `scripts/`、`locale/`、`docs/` | 构建/校验/打包脚本、中英双语元数据与完整设计文档 |

</details>

---

## 深入文档

- [docs/README.md](docs/README.md) — 文档索引与状态约定
- [docs/product.md](docs/product.md) — 产品定义、双模式、展示形态与 6 大旗舰应用介绍
- [docs/architecture.md](docs/architecture.md) — 系统架构、Cordis 4.3 + Typert 5 域服务、Skill 能力暴露、OCR/Search/Auto-VAD 与 Bridge API
- [docs/app-format.md](docs/app-format.md) — APP 目录、`app.json` v2、统一 `44px` 顶栏、双二进制编译、SDK/UI 积木与 CLI
- [docs/roadmap.md](docs/roadmap.md) — 已完成项、待验收项与演进路线图
- [AGENTS.md](AGENTS.md) — 面向协作 Agent 的仓库工程约束

## 许可

[MIT](LICENSE)
