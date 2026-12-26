# APP 中心 · dsh-app-center

> **把 DeepSeek Harness 变成你的 macOS 原生应用工坊与系统级效率中枢。**

[![Platform](https://img.shields.io/badge/platform-macOS%20(darwin)-111214?style=flat-square)](https://github.com/omdsh-dev/dsh-app-center)
[![DSH Desktop](https://img.shields.io/badge/DSH%20Desktop-%5E0.3.0--rc.4-4176E6?style=flat-square)](https://github.com/omdsh-dev/dsh-app-center)
[![Node](https://img.shields.io/badge/node-%3E%3D22-339933?style=flat-square)](https://nodejs.org)
[![License](https://img.shields.io/badge/license-MIT-6b7280?style=flat-square)](LICENSE)

**APP 中心（`dsh-app-center`）** 是一款专为 macOS DSH Desktop 打造的插件，让你可以用自然语言快速创造、安装、打包并管理**原生 macOS 桌面应用**——它们既能无缝融入 DSH 侧栏，也能打包为独立 `.app` 与桌面悬浮窗，既能调用 DSH 的 AI、语音与 Agent 能力，也能向整个生态反向暴露能力，并通过**系统级全局快捷键 + Spotlight 通用浮窗**在任意桌面场景下随手唤起。

---

## 你能用它做什么

### 1. 一句话创造属于你的 macOS APP
- **双模式创作，各取所需**：
  - **普通模式**：直接描述想法（支持文字、语音、参考图），DSH 自动完成架构选型、严格 TypeScript 工程搭建与自检，默认以融合侧栏呈现，开箱即用。
  - **专业模式**：先对齐目标范围、展示形态、技术栈与能力边界，再按确认方案精准落地。
- **三种展示形态自由切换**：支持 **DSH 侧栏融合主视图**（34px 无边框顶栏）、**独立 macOS `.app`**（安装至 `~/Applications`）以及**双形态并存**；内嵌原位画笔/框选「速改」浮层，随时圈选界面直接让 AI 迭代。
- **多源外部应用安装**：支持从 GitHub 仓库、npm 包、压缩包或本地目录两步预览安装与一键更新。

### 2. 全局快捷键 & 一体化 Spotlight 通用浮窗
按下快捷键，在任何全屏应用上方秒级调动 AI、全生态 APP 能力与 DSH 主会话：

- **一步创建，全由 AI 生成**：新建时只需填「想做什么」并录入快捷键（实时检测已有绑定与 macOS 保留热键冲突，一键采纳不冲突组合），名称、前置采集与混排执行步骤全部由 AI 自动生成并立即生效；后续支持「一句话让 AI 修改方案」、左右双栏展开的「高级手动编辑」与一键「试运行」。
- **两层独立体系**：
  - **系统通用快捷键**：不绑定单个应用，可自由混排全部已安装 APP 能力、直连多模态 AI、委派 DSH 主会话、写入剪贴板与切换应用窗口/浮窗。
  - **应用快捷键**：归属对应 APP，保留内置快捷键保护（可改键、停用与一键恢复默认）。
- **六大可自由组合的前置输入组件**（可手动点选，也可交给 AI 自动推断）：

| 输入组件 | 触发瞬间做什么 | 典型场景 |
|---|---|---|
| **浮窗仅输入框** | 弹出 Spotlight 轻量输入框（内置语音） | 随时记一条灵感、向 AI 提问 |
| **立即截取当前屏** | 静默截取鼠标所在显示器全屏 | 一键让 AI / DSH 排查当前报错界面 |
| **框选截屏区域** | 呼出系统级十字框选，截取选区图片 | 框选公式、图表或英文段落再追问 |
| **立即读剪贴板** | 自动识别剪贴板中的文本、图片或文件 | 一键总结剪贴板长文、整理摘录入库 |
| **获取选中文本** | 无感捕获当前划词文字（自动恢复原剪贴板） | 划词直出流式翻译或术语解释 |
| **纯语音速记** | 弹出浮窗即自动录音转文字，确认后提交 | 动口不动手，语音记笔记或发指令 |

- **一体化 Spotlight 通用浮窗**：输入、进度、结果在同一块原生圆角浮窗中无缝衔接——支持截图缩略预览与放大、流式 Markdown 输出、一键复制、**原地多轮追问**（直连零会话污染）、**一键转入 DSH 主会话**；纯后台动作成功后展示 2 秒轻量 HUD 自动收起，权限不足时原地给出系统设置直达引导与自动重试。

### 3. 内置旗舰应用，开箱即用
无需从零构建，启用插件即可一键安装两款深度打磨的原生旗舰应用：

- **「随记」（Knowledge Studio）**
  - 100% 原生 Obsidian Markdown Vault 兼容，内置 **TipTap 所见即所得编辑器**、悬浮 BubbleMenu、递归文件夹树与交互式关系图谱；
  - 支持统一 AI 创作与 `ChatComposer`、GenUI 交互图表、纯 TS 导出 `.docx` / `.pptx`、360×44 圆角常驻悬浮胶囊，以及参考暴露能力 `searchNotes`（headless）与 `openNote`（ui-rpc 自动唤醒）。
- **「论文阅读」（Paper Reader）**
  - 全屏论文书架、100% 无会话直连 LLM 极速翻译管线、左右双栏默认「框选」语义对照与高分表格/公式防重叠排布；
  - 右侧可拖拽问答抽屉与 GenUI 图表，支持 **「交给 DSH 复现 / 深度研究」**（选择本地目录、预填上下文、在可见 DSH 主会话中继续执行并保留持久跳转卡片）。

### 4. 应用互通、能力治理与零 TCC 安全架构
- **统一能力治理**：任意 APP 可通过 `app.json` 声明 `provides.actions`（隔离 Node 子进程 `headless` 或 WS 自动唤醒 `ui-rpc`），每项能力可独立控制是否开放给其他 APP、其他插件或动态注册为 DSH 工具（`allowDsh` 默认关闭，零 Token 开销），并配备 2 级树状跨应用调用白名单。
- **单一常驻 Helper，用户 `.app` 零 TCC**：麦克风、屏幕录制、辅助功能权限、全局快捷键与桌面浮窗全部集中托管于 `~/.dsh/app-center/helper/DSH App Center Helper.app`，授权一次全生态通用；所有用户打包 `.app` 严守零 TCC，反复修改重打包永不重复弹窗。
- **严格两层 AI 分流**：翻译、摘要、标签等无状态任务走无会话直连 `DSHApp.llm.complete/stream`（共享 FIFO 并发队列与结构化 JSON 自动纠偏）；多轮与工具型任务走隐藏会话自动从 DSH 主侧栏隐藏；重度研究委派则创建可见 DSH 主会话。

---

## 快速开始

### 环境要求
- **系统**：macOS（仅限 `darwin`）
- **宿主**：DSH Desktop `^0.3.0-rc.4`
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
DSH Desktop (macOS)
├─ dsh-app-center Host (index.js · ./typert · ./types)
│  ├─ 5 域 TypertRemoteService：appCenterApps / appCenterBuilds / appCenterHelper / appCenterSettings / appCenterCapabilities
│  ├─ AppCapabilitiesManager：三向暴露治理 · 2 级白名单 · 动态 ctx.tools · 作用域 delegate_to_dsh · headless/ui-rpc
│  ├─ CapabilityBridge (HTTP + WS)：/v1/llm/* · /v1/capabilities/* · /v1/dsh/* · /v1/hotkey-runner/* · /v1/floating/* · /v1/system/* · /v1/net/fetch
│  └─ HelperManager / AppRegistry / AppInstaller / BuiltinsCatalog / PermissionManager / Packager (零 TCC)
├─ dsh-app-center Client (client.js · build-panel.js · hotkey-runner.js · ./remote)
│  ├─ Typert Remote + watchEvents 实时推送流 + dsh-client-store + 8 个开放槽位 & SlotFactory
│  ├─ 消费者优先 UI + 显式「专业详情 / 高级与开发者选项」+ Onboarding v3 + 融合 34px 侧栏
│  └─ QuickInputBox 通用输入器 · 一步 AI 快捷键编排 · 独立一体化 Spotlight 浮窗 (hotkey-runner.js)
├─ native/ (双 Swift 原生二进制 + 双 SHA-256 防漏编门禁)
│  ├─ bin/dsh-app-helper (v1.1.0)  单一常驻 Helper：麦克风 / 截屏 / 剪贴板 / 划词 / 全局热键 / 悬浮胶囊 & Spotlight 浮窗
│  └─ bin/dsh-app-shell  (v1.3.0)  零 TCC 通用 APP 外壳 + --approval-dialog + --build-panel
├─ builtin-apps/                   「随记」(knowledge-studio) 与「论文阅读」(paper-reader)
├─ packages/                       dsh-better-ptc · dsh-better-ask-user (Submodules) · @deepseek-ai/dsh-app-ui
└─ @changfenhuang/dsh-genui        官方 GenUI 交互图表生态 (cordis.patch.yml 挂载 + Bridge 离线代理)
```

---

## 开发、构建与发布

### 常用命令

```sh
npm run build         # 构建 index.js / typert.*.js / client.js / build-panel.js / hotkey-runner.js 与类型声明
npm run typecheck     # TypeScript 类型校验（Host + Client）
npm run check         # 全量静态约束校验（Typert/Slots 导出、双 Swift SHA-256、零 TCC 与中英双语键）
DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL=1 npm test   # 运行 Host 与 SDK 自动化测试
./native/build.sh     # 编译、ad-hoc 签名、刷新双 .sha256 并自测 dsh-app-shell 与 dsh-app-helper
node scripts/package-app.mjs <appId>                # 手动打包指定 APP 到 ~/Applications
```

### CI 与自动发版（npm Trusted Publishing / OIDC）
仓库配置了 `macos-latest` 的 `.github/workflows/ci.yml` 与 `.github/workflows/release.yml`：
1. 若 `packages/*` 中发布的独立 npm 包有更新，先发布依赖包并刷新 `pnpm-lock.yaml`（禁止含 `link:` / `file:` / `workspace:` 依赖）。
2. 更新 `package.json` 中的 `version`，完成本地构建与全量校验后提交推送到 `main`。
3. 推送与版本号一致的 `v<version>` tag（如 `git tag v0.10.0 && git push origin v0.10.0`），CI 将自动完成编译校验、以 `--provenance --access public` 发布到 npm 并生成 GitHub Release。

<details>
<summary><strong>查看仓库目录结构</strong></summary>

| 路径 | 作用 |
|---|---|
| `package.json`、`cordis.patch.yml`、`.gitmodules` | DSH bundle 清单（`./typert` / `./remote` / `./types` / `./client`）、插件挂载、创建预设与子模块 |
| `packages/` | `dsh-better-ptc`、`dsh-better-ask-user`（Git Submodules）、`@deepseek-ai/dsh-app-ui` 可复用 UI 组件包 |
| `builtin-apps/` | 内置旗舰应用：`knowledge-studio`（「随记」）与 `paper-reader`（「论文阅读」） |
| `src/shared/` | 共享类型、JSON Schema → Zod 转换、Zod Schemas 与 Typert 契约定义 |
| `src/host/` → `index.js` + `typert.*.js` | 5 域 Typert 服务、能力治理、Helper 管理、多源安装、Bridge（含 Hotkey Runner & AI 规划）与打包器 |
| `src/client/` → `client.js` + `build-panel.js` + `hotkey-runner.js` | Slots/Store 前端架构、QuickInputBox、两层快捷键与左右分栏高级编辑、一体化 Spotlight 浮窗、Settings/AppDetail |
| `native/` | `AppCenterShell.swift`、`AppCenterHelper.swift`、预编译二进制 `bin/*` 与双 `.sha256` 指纹 |
| `sdk/` | `dsh-app-sdk.{js,mjs,d.ts}`、`dsh-ui.{css,js}`、`dsh-quick-edit.js`、`dsh-app-cli.mjs` |
| `skills/`、`prompts/`、`templates/app/` | `uiux-design` 与 `dsh-app-builder` 技能、普通/专业模式提示词与 TS+Git 新 APP 骨架 |
| `scripts/`、`locale/`、`docs/` | 构建/校验/打包脚本、中英双语元数据与完整设计文档 |

</details>

---

## 深入文档

- [docs/README.md](docs/README.md) — 文档索引与状态约定
- [docs/product.md](docs/product.md) — 产品定义、双模式、展示形态与旗舰应用介绍
- [docs/architecture.md](docs/architecture.md) — 系统架构、Cordis + Typert 域服务、能力治理、Slots/Store 与 Bridge API
- [docs/app-format.md](docs/app-format.md) — APP 目录、`app.json` v2、三态托管、双二进制编译与 SDK/CLI
- [docs/roadmap.md](docs/roadmap.md) — 已完成项、待验收项与演进路线图
- [AGENTS.md](AGENTS.md) — 面向协作 Agent 的仓库工程约束

## 许可

[MIT](LICENSE)
