# AGENTS.md — DSH 桌面 APP 模板

> 这是 APP 中心的 v2 APP 模板（默认 `displayMode: "sidebar"`、`hasMainView: true`，严格 TypeScript + Git）。创建具体 APP 时，请将本文件更新为该 APP 的真实说明。

## 这个 APP 是什么

说明给谁用、解决什么问题，以及它是 **AI 原生 / Agentic 桌面 APP**（调用无会话直连 LLM `DSHApp.llm.*`、隐藏标签会话 `DSHApp.agent.*`、零 TCC Helper 语音/悬浮窗/快捷键、远程 STT/TTS、CUA、Schedule、Skills/MCP、免跨域代理 `DSHApp.net.fetch`）还是**纯功能 / 工具型 macOS APP**（无需 AI 能力时在 `app.json` 中关闭未使用的 `capabilities`）。

## 展示模式与双态托管

- **`displayMode: "sidebar"`（默认）**：动态注册到 DSH 左侧栏，融合式 34px 顶栏支持原位 Quick-Edit 速改与一键呼出悬浮胶囊；构建（`npm run build`）后立即生效。
- **`displayMode: "app"` / `"both"`**：组装并 ad-hoc 签名到 `~/Applications/<Name>.app`（零 TCC 权限声明，不重复弹系统麦克风提示）。
- **统一 SDK 兼容**：`window.DSHApp`（`/sdk/dsh-app-sdk.js`）在 DSH 侧栏 iframe、Helper 悬浮胶囊与独立 `.app` 中自动适配鉴权、`DSHApp.llm.*`、`DSHApp.agent.*`、`DSHApp.stt.record*`、`DSHApp.floating.*`、`DSHApp.system.*`、`DSHApp.net.fetch` 与明暗主题同步（`data-theme` + `prefers-color-scheme`）。

## 两层 AI 与会话分流约定

- **无状态工具任务**（翻译、摘要、标签、分类、提取、单次结构化输出）：严格使用 `DSHApp.llm.complete` / `DSHApp.llm.stream`（默认 DeepSeek Flash High/Low，**零会话创建**）。
- **多轮交互对话与工具型 Agent 任务**：使用隐藏标签会话 `DSHApp.agent.createSession({ preset: 'ptc', hidden: true, scopeKey })` + `listSessions` / `getSessionMessages` / `updateSession` / `deleteSession`（持久化历史且自动隐藏于 DSH 主侧栏）；React 应用推荐复用 `@deepseek-ai/dsh-app-ui`（`AgentOutputView` / `CompactChatDock` / `ResizablePanel`）与官方 `@changfenhuang/dsh-genui/embed`（`GenuiBlock` + ```` ```dsh-ui ````）。

## UI/UX 设计基线（遵循内置 `uiux-design` Skill）

- 浅色冷瓷灰画布（`#F6F7F9`）+ 纯白抬升面（`#FFFFFF`）；深色纯中性石墨灰（`#111214` / `#17181B` / `#1E2024`），同时响应 `prefers-color-scheme` 与 `:root[data-theme="dark"]`。
- 默认主色浅 `#4176E6` / 深 `#7AAAFF`，同心圆角托盘结构，克制去线框；严禁左侧彩色高亮竖条、弹簧回弹过冲动效与「已连接 DSH」状态条；标准密度 `13.5px/20px`、`tabular-nums`。
- **通用交互工程标准**（详见插件 `skills/dsh-app-builder/references/04-uiux-and-interaction-patterns.md`）：侧边栏与右侧 Agent 输出区默认可拖拽调宽（复用 `ResizablePanel`）；清爽「主页」收敛输入与全局概览，避免顶部多排 Tab 与「当前/全局」对话割裂 Tab；文档/画布优先双栏语义框选并自动清场浮条；卡片操作按钮与打开热区必须平级隔离（严禁嵌套删除按钮防误删）。

## 代码规范与可维护性（强制 TypeScript + Git）

- **强制 TypeScript**：所有业务逻辑与界面代码写在 `src/*.ts`（`strict: true`），通过 `npm run check` / `npm run build` 编译到 `ui/dist/*.js`；禁止手写 `.js` 业务文件或在 HTML 中塞大段内联 `<script>`。
- **使用 Git 版本控制**：项目初始化与每次迭代完成后提交清晰 commit（`git add -A && git commit -m "..."`）。

## 目录结构

- `app.json` — APP 清单（`schemaVersion: 2`，含 `displayMode`、`hasMainView`、`runtime`、`capabilities`、`permissions` 及可选对外能力声明 `provides.actions`）
- `handlers/*.mjs` — 可选无界面后台能力脚本（`mode: "headless"`，stdin/stdout JSON 协议）
- `tsconfig.json` / `package.json` / `scripts/build.mjs` — 严格 TypeScript 类型检查与 esbuild 构建配置
- `src/main.ts`（及按需 `src/floating.ts`、`src/types.d.ts`）— 应用 TypeScript 源码
- `ui/index.html` / `ui/floating.html` / `ui/styles.css` — 页面入口（引用 `./dist/*.js` 与 `/sdk/dsh-ui.*`）
- `sdk/` — DSH App SDK、内置组件与 `.d.ts` 类型声明（由 Host 自动同步最新版）
- `prototypes/*.html` — 与用户确认方案时生成的轻量 HTML 原型
- `icon.svg` — `1024×1024` 应用图标
- `AGENTS.md` / `README.md` / `docs/README.md` — 文档

## 验证与交付

- `sidebar` 模式：运行 `npm run check` 确保类型检查与 `ui/dist/*.js` 编译通过，即刻在 DSH 侧栏打开验证。
- `app` / `both` 模式：运行 `npm run check` 后通过打包脚本生成签名后的 `~/Applications/<Name>.app`（前端热重载用 `--reload-ui`，全量重打用 `--relaunch`）。
