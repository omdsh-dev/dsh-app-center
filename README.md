<div align="center">

<img src="./icon.svg" width="80" height="80" alt="APP 中心 · dsh-app-center" />

# APP 中心 · `dsh-app-center`

**把 DeepSeek Harness 变成你的 macOS 原生应用工坊与系统级效率中枢**

用自然语言创造、安装、打包并编排 macOS 原生桌面 APP——无缝融入 DSH 单行 `44px` 侧栏、桌面悬浮窗与零 TCC 独立 `.app`，共享全套 AI 能力与系统级快捷键生态。

<p>
  <a href="https://www.npmjs.com/package/dsh-app-center"><img src="https://img.shields.io/npm/v/dsh-app-center?style=flat-square&color=4176E6&label=npm" alt="npm version" /></a>
  <a href="https://github.com/omdsh-dev/dsh-app-center/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/omdsh-dev/dsh-app-center/ci.yml?style=flat-square&label=CI" alt="CI" /></a>
  <img src="https://img.shields.io/badge/platform-macOS%20(darwin)-111214?style=flat-square" alt="macOS only" />
  <img src="https://img.shields.io/badge/DSH%20Desktop-%5E0.4.0--rc.1-4176E6?style=flat-square" alt="DSH Desktop" />
  <img src="https://img.shields.io/badge/node-%3E%3D22-339933?style=flat-square" alt="Node >= 22" />
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-6b7280?style=flat-square" alt="MIT License" /></a>
</p>

<p>
  <a href="#核心能力">核心能力</a> &nbsp;·&nbsp;
  <a href="#旗舰应用生态">旗舰应用生态</a> &nbsp;·&nbsp;
  <a href="#快速开始">快速开始</a> &nbsp;·&nbsp;
  <a href="#系统架构">系统架构</a> &nbsp;·&nbsp;
  <a href="#开发构建与发布">开发与发布</a> &nbsp;·&nbsp;
  <a href="#深入文档">深入文档</a>
</p>

</div>

---

## 核心能力

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>一句话创造原生 macOS APP</h3>
      <p>提供<strong>普通模式</strong>（自动选型、开箱即用）与<strong>专业模式</strong>（先对齐边界与技术栈再交付），基于「积木架（<code>dsh-app-center-ui</code>）+ 6 大示范样本」体系，内置<strong>原位画笔/框选速改</strong>，支持 GitHub / npm / 压缩包 / 本地目录安装与 Git 双层 <code>upstream</code> 3-Way AI 平滑升级。</p>
    </td>
    <td width="50%" valign="top">
      <h3>全局快捷键 &amp; Spotlight 通用浮窗</h3>
      <p>任意全屏应用上方秒级唤起：新建时只需写下「想做什么」并录入快捷键（实时检测热键冲突），由 AI 自动编排步骤与声明式零闪屏 <code>preCapture</code>。自由组合截屏、剪贴板、划词、语音等 6 类前置输入，支持流式输出、原地多轮追问与一键转入 DSH 主会话。</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>Skill 渐进式能力暴露 &amp; 深度协作</h3>
      <p>APP 在 <code>app.json</code> 声明 <code>provides.actions</code>（隔离 Node 子进程 <code>headless</code> 写盘 / <code>ui-rpc</code> 界面联动），自动生成动态 Skill <code>dsh-app-&lt;appId&gt;</code> 并通过唯一通用工具 <code>app_center_call</code> 治理调用——彻底避免全局工具膨胀；内置 2 级跨应用白名单与 <code>delegate_to_dsh</code> 主会话委派。</p>
    </td>
    <td width="50%" valign="top">
      <h3>零 TCC 安全底座 &amp; 官方 AI 工具链</h3>
      <p>麦克风、自适应 VAD 免手动语音（<code>DSHApp.stt.*AutoListen</code>）、截屏、划词与全局热键全部托管在单一常驻 <code>Helper.app</code>，用户打包 <code>.app</code> 严守<strong>零 TCC 权限弹窗</strong>。开箱直连 DeepSeek 官方 OCR（PDF/Office/图片）与联网搜索，内置大数据 <code>node:sqlite</code>、保原文入库与 Token 费用护栏。</p>
    </td>
  </tr>
</table>

### 四种展示形态，按场景自由切换

| 展示形态 | `displayMode` | 适用场景 | 交互体验 |
| :--- | :---: | :--- | :--- |
| **DSH 侧栏融合** | `sidebar` | 笔记、论文、编排、演练等主工作台 | 统一单行 `44px` 融合顶栏，零双层顶栏，无缝嵌入 DSH 侧栏 |
| **纯桌面悬浮窗** | `floating` | 灵动执行浮窗、截图工具、快捷胶囊 | 零双重描边原生无框浮窗，任意桌面空间随呼随走 |
| **独立 macOS `.app`** | `app` | 需要 Dock 驻留与独立窗口的应用 | 签名打包到 `~/Applications`，零 TCC，主动拉起 DSH 底座 |
| **侧栏 + 独立双形态** | `both` | 兼顾 DSH 内随手用与独立全屏沉浸 | 同源配置与本地 `data/` 实时同步 |

---

## 旗舰应用生态

6 款深度打磨的原生旗舰应用与共享 UI 积木库均以**独立 NPM 包**解耦发布，可在 DSH 插件市场按需安装（自动依赖 `dsh-app-center` 基座），源码同时作为创作 Agent 的高质量示范样本：

| 图标 | 应用 / 包名 | 形态 &amp; 快捷键 | 核心亮点 |
| :---: | :--- | :--- | :--- |
| <img src="./packages/apps/dsh-app-knowledge-studio/icon.svg" width="32" height="32" alt="随记" /> | **随记**<br/>[`dsh-app-knowledge-studio`](https://www.npmjs.com/package/dsh-app-knowledge-studio) | `sidebar` · 悬浮胶囊 `Alt+Space` | 100% 原生 Obsidian Vault + TipTap 静默防抖自动保存 + 独立关系图谱；**保完整 Markdown 原文入库 + 非 MD 原件存 `attachments/`** + 分步进度队列 `IngestQueueCard` + 3,000 字打标护栏 + `.docx`/`.pptx` 导出 |
| <img src="./packages/apps/dsh-app-paper-reader/icon.svg" width="32" height="32" alt="论文阅读" /> | **论文阅读**<br/>[`dsh-app-paper-reader`](https://www.npmjs.com/package/dsh-app-paper-reader) | `sidebar` · 截图入书架 | 全屏论文书架与 arXiv/本地批量分步导入队列、无会话直连 LLM 分块双语翻译与表格/公式防重叠排布、`DSHApp.ocr` 扫描件识别、双栏框选语义问答（增量上下文保 Prefix Cache）与「交给 DSH 复现」委派 |
| <img src="./packages/apps/dsh-app-live-island/icon.svg" width="32" height="32" alt="执行悬浮窗" /> | **执行悬浮窗**<br/>[`dsh-app-live-island`](https://www.npmjs.com/package/dsh-app-live-island) | `floating` · `Alt+Shift+I` | DSH 三态桌面灵动悬浮窗（`compact` 进度环 / `peek` 节点推进自动弹出 / `expanded` 多会话 Timeline 任务树全景 + 快捷指令栏），随时新建或插话控制运行中任务 |
| <img src="./packages/apps/dsh-app-snap-pilot/icon.svg" width="32" height="32" alt="智能截图" /> | **智能截图**<br/>[`dsh-app-snap-pilot`](https://www.npmjs.com/package/dsh-app-snap-pilot) | `floating` · `Alt+Shift+S` / `A` | 声明式 `preCapture` 零闪屏区域/全屏截屏、高 DPI Canvas 标注/裁切/马赛克/多贴图、Apple Vision → DeepSeek 两阶段 OCR、开放跨插件动作栏（含原图+文本一键入随记）与临时 AI 转存 DSH 主会话 |
| <img src="./packages/apps/dsh-app-flow-pilot/icon.svg" width="32" height="32" alt="智流" /> | **智流**<br/>[`dsh-app-flow-pilot`](https://www.npmjs.com/package/dsh-app-flow-pilot) | `sidebar` · 接管条 `Alt+Shift+F` | 基于共享 `WorkflowDagCanvas` 的去黑话并行 DAG 编排、一句话生成工作流、定时巡检（`DSHApp.schedule`）、逐行隔离 CSV 批处理与跨应用能力串联 |
| <img src="./packages/apps/dsh-app-rehearsal-coach/icon.svg" width="32" height="32" alt="实战演练" /> | **实战演练**<br/>[`dsh-app-rehearsal-coach`](https://www.npmjs.com/package/dsh-app-rehearsal-coach) | `sidebar` · 提词条 `Alt+Shift+R` | 模拟面试、PPT/Keynote 演讲（CUA 实时翻页跟随）与汇报谈判；集成 **`DSHApp.stt.startAutoListen` 免手动自适应 VAD 连续语音** + TTS 防回声轮转与 GenUI 五维评分卡 |

> **共享积木库 [`dsh-app-center-ui`](https://www.npmjs.com/package/dsh-app-center-ui)**：面向所有 DSH APP 开放的生产级 React UI 积木包，内置 `ChatComposer`、`AgentOutputView`（支持 Quote-to-Chat 与 GenUI）、`CompactChatDock`、`QuickEditOverlay`、`ResizablePanel`、`WorkflowDagCanvas`、`createBridgeStreamTracker`、`initUnifiedTopbar` 与全量 Portal 视口防裁切弹层（历史对话、模型选择、下拉框、触发补全）。

---

## 快速开始

### 环境要求

- **操作系统**：macOS（仅限 `darwin`）
- **宿主应用**：DSH Desktop `^0.4.0-rc.1`
- **运行时**：Node.js `>= 22`（原生支持 `node:sqlite`，用于构建、测试与打包）

### 方式一：在 DSH Desktop 一键安装（推荐）

1. 打开 **DSH Desktop → 插件管理**；
2. 搜索或通过 npm 包名安装 **`dsh-app-center`** 并启用 `app-center`，左侧栏即刻出现「APP 中心」；
3. 按需在同一界面安装任意旗舰应用（如 `dsh-app-knowledge-studio`、`dsh-app-paper-reader`、`dsh-app-snap-pilot` 等）。

### 方式二：源码本地开发加载

```sh
git clone --recurse-submodules https://github.com/omdsh-dev/dsh-app-center.git
cd dsh-app-center
pnpm install
npm run build
```

然后在 **DSH Desktop → 插件管理** 中选择本仓库根目录加载即可。

---

## 系统架构

```mermaid
flowchart LR
  subgraph Client["DSH Desktop Client (Web · Cordis 4.3)"]
    UI["APP 中心前端<br/>Slots · dsh-client-store · 44px 顶栏"]
    Runner["Spotlight 通用浮窗<br/>hotkey-runner.js · build-panel.js"]
  end

  subgraph Host["dsh-app-center Host (Node 22 · Typert 5 域服务)"]
    Services["5 域 TypertRemoteService<br/>Apps · Builds · Helper · Settings · Capabilities"]
    Skills["AppCapabilitiesManager<br/>动态 Skill dsh-app-* · app_center_call · delegate_to_dsh"]
    Bridge["CapabilityBridge (HTTP + WS)<br/>LLM · OCR · Search · Auto-VAD · Settings · FS · CUA"]
  end

  subgraph Native["macOS 原生双二进制 (Swift · 双 SHA-256)"]
    Helper["DSH App Center Helper.app<br/>唯一常驻 · 麦克风/VAD · 截屏 · 热键 · 浮窗"]
    Shell["dsh-app-shell<br/>零 TCC 独立 .app 外壳 · 审批/构建窗"]
  end

  subgraph Ecosystem["独立 NPM 生态包"]
    Kit["dsh-app-center-ui<br/>共享 UI 积木与 Portal 弹层"]
    Apps["packages/apps/dsh-app-*<br/>6 款独立旗舰 APP 插件"]
  end

  UI <-->|"Typert Remote + watchEvents 流"| Services
  Runner <-->|"Loopback HTTP + WS"| Bridge
  Services <--> Skills
  Services <--> Bridge
  Bridge <-->|"本地控制通道 (0600 Token)"| Helper
  Bridge <-->|"SDK / Bridge / Headless"| Apps
  Shell -->|"WKWebView 零 TCC 加载"| Apps
  Kit -.->|"构建期积木依赖"| Apps
```

<details>
<summary><strong>核心工程铁律与质量基线（供协作者与创作 Agent 参考）</strong></summary>

- **严格单 Loop + 两层 AI 分流**：无状态任务走直连 `DSHApp.llm.complete/stream`（内置 FIFO 队列与 JSON 3 次纠偏）；常规 Q&A 用隐藏 `standard` 会话；工具/代码执行用 `ptc`；深度研究用 `delegate_to_dsh` 拉起可见主会话；严禁嵌套第二套 Agent Loop。
- **保原文入库 + 费用护栏**：文档/网页入库 100% 保留完整 Markdown 原文，非 MD 原件同步存入 `attachments/` 并关联，AI 摘要仅放 frontmatter；辅助打标/分类强制首尾采样 ≤ 3,000 字 + 显式 `maxTokens`（300–450），无需调用时 0 费用跳过。
- **大数据优先 SQLite**：凡涉及数百条以上记录、日志、历史、FTS5 全文索引或结构化数据表，优先在 `headless` handler 中使用 Node 22+ 内置 `node:sqlite`（`DatabaseSync` + WAL 模式 + 索引 + 参数化查询）落盘 `<appDir>/data/*.db`，严禁塞进大纯文本 JSON/TXT/CSV 或 `localStorage`。
- **零 TCC 与卸载安全**：用户 `.app` 严禁声明麦克风权限；Host 启动类异步 I/O 绑定 `ctx.fiber.signal` + 独立 `AbortController`（严禁包进 `ctx.fiber.task()` 与 `runtime.dispose()` 形成 Cordis 4.3 卸载自锁）。
- **克制、可靠的 UI 交互**：长耗时任务提供分步进度卡片；编辑器采用防抖静默自动保存（仅失败报错）；窄栏/浮窗弹层必须 `createPortal(..., document.body)` + 视口防裁切；拖拽遮罩在 `drop`/`dragend`/`blur` 必复位。

</details>

<details>
<summary><strong>查看仓库目录结构</strong></summary>

| 路径 | 职责 |
| :--- | :--- |
| `package.json` · `cordis.patch.yml` · `.gitmodules` | DSH bundle 清单、插件挂载、双创作预设与子模块配置 |
| `src/shared/` | 共享类型、JSON Schema → Zod 转换、Zod Schemas 与 Typert 契约 |
| `src/host/` → `index.js` · `app-plugin.js` · `typert.*.js` | 5 域 Typert 服务、Skill 化能力治理、DeepSeek OCR/Search、Helper 管理、Bridge 与零 TCC 打包器 |
| `src/client/` → `client.js` · `build-panel.js` · `hotkey-runner.js` | Slots/Store 前端、单视图首页、4-Tab 详情、Onboarding v4、两层快捷键与 Spotlight 浮窗 |
| `native/` | `AppCenterShell.swift`、`AppCenterHelper.swift`、预编译双二进制 `bin/*` 与双 `.sha256` 指纹 |
| `packages/dsh-app-ui/` | 独立 UI 积木包 `dsh-app-center-ui` |
| `packages/apps/dsh-app-*` | 6 款独立 NPM 旗舰应用唯一源码真源（主包仅打包源码样本供创作 Agent 参考，不含 `ui/dist`） |
| `packages/dsh-better-{ptc,ask-user}` | Git Submodules（增强 PTC 与 HTML 视觉原型问答） |
| `sdk/` | `dsh-app-sdk.{js,mjs,d.ts}`、`dsh-ui.{css,js}`、`dsh-quick-edit.js`、`dsh-app-cli.mjs` |
| `skills/` · `prompts/` · `templates/app/` | `uiux-design` 与 `dsh-app-builder`（`references/01~05` + `init-app.mjs`）、双模式提示词与新 APP 骨架 |
| `scripts/` · `locale/` · `docs/` | 构建/校验/多包管理脚本、中英双语词典与完整架构文档 |

</details>

---

## 开发、构建与发布

### 常用命令

| 场景 | 命令 | 说明 |
| :--- | :--- | :--- |
| **构建与校验** | `npm run build && npm run typecheck && npm run check` | 构建全部主包产物、TS 校验与 2,350+ 项静态一致性检查 |
| **Host &amp; SDK 测试** | `DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL=1 npm test` | 运行 Host 与 SDK 自动化测试套件 |
| **UI 积木包** | `npm run test:ui` | 构建并测试 `dsh-app-center-ui` |
| **6 款旗舰 APP** | `npm run check:apps && npm run test:apps` | 类型检查、构建并测试全部 6 款独立子 APP |
| **产物边界校验** | `npm run pack:all` | 校验主包、UI 包与 6 款子 APP 的 `npm pack --dry-run` |
| **原生 Swift 重编** | `./native/build.sh` | 编译、ad-hoc 签名、刷新双 `.sha256` 并自测双二进制 |
| **单应用打包** | `node scripts/package-app.mjs <appId>` | 将指定 APP 组装并签名到 `~/Applications` |

### CI 与独立发版（npm Trusted Publishing / OIDC）

仓库配置了基于 `macos-latest` 的三条自动化流水线（无需 `NPM_TOKEN`，自动附带 npm provenance）：

- **主包 `dsh-app-center`**（`.github/workflows/release.yml`）：更新根 `package.json` `version` 后推送 `v<version>` tag（如 `git tag v0.10.3 && git push origin v0.10.3`）。
- **独立 UI 包 &amp; 6 款子 APP**（`.github/workflows/release-packages.yml`）：更新目标包版本（子 APP 运行 `node scripts/apps.mjs sync-meta` 同步 `app.json` 与入口），推送 `<packageName>@<version>` tag 或在 GitHub Actions 手动运行 `release-packages.yml`（支持 `target=all` 一键发布）。
- 发布依赖严禁包含 `link:` / `file:` / `workspace:` 协议。

---

## 深入文档

| 文档 | 内容 |
| :--- | :--- |
| [docs/README.md](docs/README.md) | 文档总览与状态约定 |
| [docs/product.md](docs/product.md) | 产品定义、双模式、展示形态与 6 款旗舰应用详解 |
| [docs/architecture.md](docs/architecture.md) | Cordis 4.3 + Typert 5 域服务、Skill 能力暴露、OCR/Search/Auto-VAD 与 Bridge 协议 |
| [docs/app-format.md](docs/app-format.md) | APP 目录、`app.json` v2、SQLite 存储规范、统一 `44px` 顶栏、双二进制编译与 SDK/CLI |
| [docs/roadmap.md](docs/roadmap.md) | 已完成里程碑、待验收项与演进路线图 |
| [AGENTS.md](AGENTS.md) | 面向协作 Agent 的仓库工程约束与发版清单 |

---

<div align="center">

基于 [MIT](LICENSE) 协议开源 · Made for **DeepSeek Harness Desktop (macOS)**

</div>
