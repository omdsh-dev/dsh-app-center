# AGENTS.md — DSH 桌面 APP 模板

> 这是 APP 中心的 v2 APP 模板。创建具体 APP 时，请将本文件更新为该 APP 的真实说明。

## 这个 APP 是什么

说明给谁用、解决什么问题，以及它是 **AI 原生 / Agentic 桌面 APP**（调用 DSH Agent、远程 STT/TTS、CUA、定时任务、Skills/MCP）还是**纯功能 / 工具型 macOS APP**（无需 AI 能力时在 `app.json` 中关闭未使用的 `capabilities`）。

## 先读什么

- `app.json` — APP 身份、原生窗口/悬浮窗/托盘/快捷键配置与 DSH 能力权限清单（`schemaVersion: 2`）。
- `README.md` 与 `docs/README.md` — 产品、交互与验证说明。
- `ui/index.html` 与 `ui/floating.html` — 默认 macOS 原生外壳（Swift/AppKit + WKWebView）加载的界面入口。
- `sdk/dsh-app-sdk.js` — 暴露 `window.DSHApp` 的零依赖 SDK。

## UI/UX 设计基线（遵循内置 `uiux-design` Skill）

- 浅色冷瓷灰画布（`#F6F7F9`）+ 纯白抬升面（`#FFFFFF`）；深色纯中性石墨灰（`#111214` / `#17181B` / `#1E2024`），自动响应 `prefers-color-scheme`。
- 默认主色浅 `#4176E6` / 深 `#7AAAFF`，仅在主行动、激活与焦点处使用；重点区块使用同心圆角「外托盘 + 抬升内卡」结构。
- 严禁左侧彩色高亮竖条（`border-left` / `::before` 彩条）、弹簧回弹过冲动效与廉价发光特效；动效统一使用无过冲 `cubic-bezier(0.22, 1, 0.36, 1)` 并尊重 `prefers-reduced-motion`。
- 标准密度 `13.5px/20px`、`32px` 控件高度，数字/计时/计数统一 `tabular-nums`。

## 与 DSH 的边界

- 需要 DSH 能力的 APP 通过本地 Capability Bridge（`~/.dsh/app-center/runtime.json`）调用 DSH，并在启动时调用 `window.DSHApp.ensureDSH()`（若 DSH 未运行，原生外壳会自动尝试启动 DSH Desktop）。
- 纯功能 / 工具型 APP 可仅使用原生 macOS 外壳能力（窗口、悬浮窗、菜单栏、系统通知、全局快捷键），并在 `app.json` 中关闭不需要的 AI 能力。
- 不要复制或重写 DSH 的模型、会话、Agent、STT、TTS、CUA、定时任务等能力；不要改动 DSH 本体；不要绕过 `app.json` 的 `capabilities` 与高风险能力审批机制；不要自行注册 DSH 左侧栏入口。

## 代码规范与可维护性（强制 TypeScript + Git）

- **强制 TypeScript**：所有应用业务逻辑与界面代码必须写在 `src/*.ts` / `src/*.tsx`（启用 `strict: true`），通过 `npm run check` / `npm run build` 编译到 `ui/dist/*.js`；**严禁手写难以维护的 `.js` 业务文件或在 HTML 中塞入大段内联 `<script>`**。
- **使用 Git 版本控制**：若本机安装了 `git`，项目初始化与每次迭代修改完成后均应提交清晰的 commit（`git add -A && git commit -m "..."`），保证改动可追踪、可回滚。

## 目录结构

- `app.json` — APP 清单（`schemaVersion: 2`）
- `tsconfig.json` / `package.json` / `scripts/build.mjs` — 严格 TypeScript 类型检查与 esbuild 构建配置
- `src/main.ts`（及按需 `src/floating.ts`、`src/types.d.ts`）— 应用 TypeScript 源码
- `ui/index.html` / `ui/floating.html` / `ui/styles.css` — 原生外壳页面壳（引用 `./dist/*.js` 与 `/sdk/dsh-ui.*`）
- `sdk/` — DSH App SDK、内置组件与 `.d.ts` 类型声明（打包与热重载时自动同步最新版）
- `prototypes/*.html` — 与用户确认方案时生成的极简 HTML 原型
- `icon.svg` — APP 图标（打包时自动生成 `.icns`）
- `AGENTS.md` / `README.md` / `docs/README.md` — 文档

## 验证与打包

- 修改界面或 `app.json` 后，可在 APP 中心点击「重新打包到 ~/Applications」或运行打包脚本生成签名后的 `.app`。
- 记录每次改动实际运行过的验证命令与手动检查步骤。
