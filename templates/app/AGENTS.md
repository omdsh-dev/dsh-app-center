# AGENTS.md — DSH 桌面 APP 模板

> 这是 APP 中心的 v2 APP 模板（默认 `displayMode: "sidebar"`、`hasMainView: true`，严格 TypeScript + Git，单行 `44px` 融合顶栏）。创建具体 APP 时，请将本文件更新为该 APP 的真实说明。

## 这个 APP 是什么

说明给谁用、解决什么问题，以及它是 **AI 原生 / Agentic 桌面 APP**（调用直连 LLM `DSHApp.llm.*`、隐藏标签会话 `DSHApp.agent.*`、DeepSeek `DSHApp.ocr` / `DSHApp.search`、零 TCC Helper 录音与自动 VAD `DSHApp.stt.*AutoListen`、悬浮窗/快捷键、CUA、Schedule、Skills/MCP、免跨域代理 `DSHApp.net.fetch`）还是**纯功能 / 工具型 macOS APP**（无需 AI 能力时在 `app.json` 中关闭未使用的 `capabilities`）。

## 展示模式与统一 `44px` 顶栏

- **`displayMode: "sidebar"`（默认）**：动态注册到 DSH 左侧栏，页面自带**唯一 `44px` `.dsh-topbar`**（通过 `dsh-topbar-ready` 握手与 `--dsh-host-right-inset` 给宿主右侧按钮留白，**零双层顶栏**），支持原位 Quick-Edit 速改与一键呼出悬浮胶囊；构建（`npm run build`）后立即生效。
- **`displayMode: "app"` / `"both"`**：组装并 ad-hoc 签名到 `~/Applications/<Name>.app`（零 TCC 权限声明）；`hiddenInset` 独立窗下顶栏自动适配 `--dsh-safe-top-left: 78px` 与 `--dsh-safe-top-right: 48px`。
- **`displayMode: "floating"`（`hasMainView: false`）**：纯悬浮工具窗（支持声明式 `preCapture` 截屏热键）；浮窗根容器填满 `100% × 100%`、`border-radius: 10px; border: 0; box-shadow: none`（不与 Helper `FloatingContainerView` 双重描边），每态保留 `×` 关闭与 `Esc` 退出。

## 存储与设置分层

- **UI 偏好**：仅使用带命名空间的 `<appId>.*` `localStorage` 键（React 应用用 `@deepseek-ai/dsh-app-ui` `scopedStorageKey(appId, key)`）。
- **持久化业务数据**：写入 `<appDir>/data/*.json` 版本化信封（含 `schemaVersion` + 串行写队列；React 应用优先用 `createVersionedAppStore`），并在 `.gitignore` 忽略 `data/`。
- **用户设置**：在 `app.json` 声明 `settings` schema，通过 `DSHApp.settings.get()` / `onChange` 读取，自动接入 DSH 与 APP 中心设置页。

## 单 Loop 与严格两层 AI 约定

- **无状态工具任务**（翻译、摘要、标签、分类、提取、单次结构化输出）：严格使用 `DSHApp.llm.complete` / `DSHApp.llm.stream`（**零会话创建**）；文档/图片识别优先用 `DSHApp.ocr.recognize`；联网检索用 `DSHApp.search.web`。
- **多轮对话与工具型 Agent**：使用隐藏标签会话 `DSHApp.agent.createSession({ hidden: true, scopeKey, preset })`（常规问答用 `preset: 'standard'`，仅在确需文件/代码/多步工具时才用 `'ptc'`）；**严禁在能力处理器或工具内嵌套第二套 Agent Loop**；重度研究/代码复现使用 `DSHApp.dsh.delegateSession` 拉起可见 DSH 主会话。
- **能力暴露（`provides.actions`）**：通过动态 Skill `dsh-app-<appId>` + 通用工具 `app_center_call` 渐进暴露（避免全局工具膨胀）；磁盘/数据写入优先使用 `mode: "headless"` 独立脚本。

## UI/UX 基线（遵循内置 `uiux-design` Skill）

- 中性浅冷瓷灰 / 深纯石墨灰表面，同时响应 `prefers-color-scheme` 与 `:root[data-theme="dark"]`；默认主色浅 `#4176E6` / 深 `#7AAAFF`。
- 新手友好冷静首屏：右侧 AI/检查器抽屉默认收起、每视图仅 1 个实心主 CTA、无 native `<select>`（用 `UiSelect`）、无输入框内层焦点环（仅外层 `:focus-within`）、交互控件加 `user-select: none`、图标优先 `lucide-react`。

## 代码规范与验证

- **强制严格 TypeScript + Git**：全部业务逻辑写在 `src/*.ts`（`strict: true`），编译至 `ui/dist/*.js`，禁止手写 `.js` 或 HTML 大段内联 `<script>`；交付前跑 `npm run check` 并 `git commit`。
- `sidebar` 模式：`npm run check` 通过即刻在 DSH 侧栏验证；`app` / `both` 模式通过 `scripts/package-app.mjs` 打包签名到 `~/Applications/<Name>.app`。
