---
name: dsh-app-builder
description: DSH App Center 创建与迭代 macOS APP（支持 DSH 侧栏嵌入、Helper 悬浮胶囊与独立 .app）的精简实战速查与按需配方库。覆盖 Fast-Track 智能闸门、两层 AI 分流（纯直连 DSHApp.llm vs 隐藏标签会话 DSHApp.agent）、零 TCC Helper 录音/悬浮窗/全局快捷键、displayMode、预置 TS+Git 工程、Obsidian 完整文件 API、/sdk/dsh-ui 与 packages/dsh-app-ui + @changfenhuang/dsh-genui 复用及打包命令。
---

# DSH App Builder 实战速查

> 作用域：仅在 `app-center-ordinary` 与 `app-center-professional` 创建预设中自动挂载。
> **按需查阅原则**：不要在首回合盲目读完所有 `references/*.md` 或 `uiux-design/references/*.md`；只有遇到对应专项形态/能力时再打开对应参考文件！

## 1. Fast-Track 极速工作流

1. **草稿目录已预置严格 TS + esbuild + Git**：
   - 新建草稿默认即为 `workbench` 工作台（`displayMode: "sidebar"`、`hasMainView: true`），已含 `tsconfig.json`、`package.json`、`scripts/build.mjs`、`src/main.ts`、`src/types.d.ts`、`ui/index.html`、`ui/styles.css`、`.gitignore` 与初始 git 仓库。
   - **默认工作台直接写 `src/*.ts` → 跑 `npm run check`（编译 `ui/dist/main.js`）即可在 DSH 侧栏主视图即时生效，无需重跑 `init-app.mjs`，也无需等待 `.app` 打包！**
2. **仅非工作台形态运行一键脚手架**：
   ```sh
   node <pluginRoot>/skills/dsh-app-builder/scripts/init-app.mjs \
     --app-dir <appDir> \
     --archetype <workbench|floating-capsule|menubar-popover|desktop-widget|compact-utility|dual-window> \
     [--display-mode <sidebar|app|both>] [--name "<应用名>"] [--cua] --force
   ```
   - `--display-mode` 默认规则：`workbench` / `compact-utility` → `sidebar`（`hasMainView: true`）；`dual-window` → `both`（`hasMainView: true`）；`floating-capsule` / `menubar-popover` / `desktop-widget` → `app`（`hasMainView: false`）。
3. **Smart Gate（智能原型确认）**：
   - **需求清晰单一**：发 1 次简短确认（1 份轻量 `prototypes/*.html` + `ask_user_question` 附 `visualPath`），或需求已毫无歧义/用户选择「由 AI 自主决定」时直接构建。
   - **存在明显 UX 路线分歧**：才写 **2 份** `prototypes/*.html` 并分别绑定 `option.visualPath`（选项即第一级 Tab，**单个选项 HTML 内严禁再画方案切换 Tab 或确认按钮**）。
   - **迭代未说明改动**：先纯文本 `ask_user_question`（`allowTextOnly: true`）问清；来自侧栏原位速改或独立窗口圈选速改且指令明确时直接改并热重载。

## 2. 按需查阅参考配方（On-Demand References）

- **全形态窗口、Helper 悬浮胶囊、集中全局快捷键与 `displayMode`**：`references/01-windows-and-frameless.md`
- **文件读写（含 `deleteFile`/`renameFile`/`mkdir`）、嵌入 iframe 兼容、`DSHApp.net.fetch`、`/sdk/dsh-ui` 与 `dsh-app-ui` / `@changfenhuang/dsh-genui` 复用**：`references/02-files-and-components.md`
- **两层 AI 分流（纯直连 `DSHApp.llm` vs 隐藏标签会话 `DSHApp.agent`）、零 TCC Helper 录音、CUA、对外能力暴露（`provides.actions` + `DSHApp.capabilities`）与速改**：`references/03-ai-voice-and-quick-edit.md`
- **通用 UI/UX 与交互工程标准（信息架构、可拖拽分栏、语义框选、防误触、渲染性能）**：`references/04-uiux-and-interaction-patterns.md`

## 3. 通用 UI/UX 与交互硬标准（每次构建默认继承）

1. **极简侧栏 + 整页「主页」收敛**：拒绝顶部多排模式 Tab 与窄侧栏塞表单/标签云；顶栏保持单行 `34–40px` 零折行，把统一输入/拖入枢纽与全局概览（图谱/书架）收敛在「主页」。
2. **默认可拖拽分栏**：所有侧边栏与右侧 Agent 输出区默认支持水平拖拽调宽，优先复用 `@deepseek-ai/dsh-app-ui` 的 `ResizablePanel` / `ResizeHandle` / `useResizableWidth`（带宽度记忆、双击复位与拖拽防 iframe/canvas 吃事件护盾），`onResizeEnd` 时联动画布重算自适应尺寸。
3. **统一对话上下文（零「当前页/全局」Tab 割裂）**：主页自动全局对话，进入具体对象自动带入上下文并支持拖拽/划选追加芯片；多轮交互走 `AgentOutputView` + 隐藏标签会话 + `@changfenhuang/dsh-genui/embed`，无状态加工严格走 `DSHApp.llm.complete/stream`。
4. **语义框选、浮条清场与防误删**：文档/双栏/画布优先提供左右双栏一致的「框选 / 选择」双模式（默认框选做坐标→语义块自动匹配，非纯图形不无脑截图）；选区浮条在滚动/翻页/缩放/切模式时自动销毁；**严禁 `<article role="button">` / `<button>` 内嵌套删除按钮**（改用平级遮罩打开按钮 `z-index: 1` + 平级操作按钮 `z-index: 2` + 二次确认）。
5. **渲染感知性能与排版稳健**：多页缩放默认全文统一适应页宽 + 双缓冲离屏重绘防闪烁；懒加载预取 Observer 与零边距可视中心页码追踪彻底解耦；双栏译文按真实栏宽合并段落并做同栏防重叠排布，复杂表格/公式优先高分原样保留 + 安全回退不裸露红字错误。
6. **零 TCC 原生协同与写入前确认**：录音/全局快捷键/悬浮胶囊统一走 Helper，用户 `.app` 零 TCC；悬浮窗复用 `CompactChatDock` 且 AI 触发写入/入库前先轻量确认；严格遵循 `/uiux-design`（中性表面层级、同心托盘、零左侧彩条、零回弹过冲、双态明暗、`tabular-nums`）。

## 4. 必守工程与交付铁律

- **严格两层 AI 与会话分流**：
  - **无状态工具任务**（翻译、摘要、自动标签、意图分类、快速抽取、单次结构化输出）→ **严格使用 `DSHApp.llm.complete` / `DSHApp.llm.stream`**（轻量 `role: 'auxiliary'`，深度 `role: 'primary'`，默认 DeepSeek Flash Low/High，**零 DSH 会话创建，严禁降级 `createSession`**）。需要结构化输出时直接传 `json: true` / `jsonSchema` 并读取 `res.parsedJson`（Bridge 已内置全局 FIFO 并发队列 [默认 20]、原生 `responseFormat`→prompt 静默回退与 3 次自动 JSON 纠偏重试，**无需手写并发信号量或 JSON 重试循环**）。
  - **多轮交互对话与工具型 Agent 任务** → 使用 **隐藏标签会话** `DSHApp.agent.createSession({ preset: 'ptc', hidden: true, scopeKey })` + `listSessions(scopeKey)` / `getSessionMessages` / `updateSession` / `deleteSession`（持久化历史且不污染 DSH 主对话侧栏）。
- **零 TCC 权限收口（统一走 `DSH App Center Helper.app`）**：
  - 麦克风录音统一经 `DSHApp.stt.recordStart/recordLevel/recordStop/recordCancel`（或 `<dsh-voice-input>` / `dsh-app-ui` `VoiceButton`），单个用户 `.app` 不申请 `NSMicrophoneUsageDescription`，重打包永不重复弹窗。
  - 全局悬浮胶囊统一由 Helper 托管（`DSHApp.floating.{open,toggle,resize,close}`，页内自动注入 `window.dshFloating.{resize,close,setPosition,startDrag,onFilesDropped}`）；全局快捷键在 `app.json` `runtime.hotkeys` 声明并由 APP 中心集中注册与防冲突管理（`DSHApp.hotkey.onTrigger` 在侧栏 iframe 与独立窗口均可用）。
- **强制 TypeScript + Git**：全部业务逻辑写在 `src/*.ts`（`strict: true`），编译至 `ui/dist/*.js`，禁止手写 `.js` 或大段内联 `<script>`；交付前跑 `npm run check` 并 `git commit`。
- **双态主题与 UI 复用**：同时适配 `prefers-color-scheme` 与 `:root[data-theme="dark"]`；轻量单页直接引入 `/sdk/dsh-ui.{css,js}` + `/sdk/dsh-app-sdk.js`，复杂 React 工作台/分栏/对话/速改/可视化图表推荐直接复用 `@deepseek-ai/dsh-app-ui`（`AgentOutputView`、`CompactChatDock`、`QuickEditOverlay`、`ResizablePanel`、`VoiceButton`）与官方 `@changfenhuang/dsh-genui/embed`（`GenuiBlock` + ```` ```dsh-ui ````）。
- **零冗余 UI & macOS 常识**：严禁放置「已连接/重连 DSH」状态条或重复速改按钮；悬浮窗精简单任务、按 `Esc` 隐藏；`hiddenInset` 用 38px `<dsh-titlebar>`；托盘默认纯 18×18 图标；`icon.svg` 用 `1024×1024` 留 ~9% 安全边距；确认需 `cua` 写 `cuaPolicy: "allow_always"`；尊重跳过自动校验开关并及时更新 4–6 步 `todo`。
- **对外暴露能力（可选 `provides.actions`）**：当 APP 拥有值得被 DSH 其他插件、DSH 主对话 Agent 或其他 APP 调用的核心能力（如检索本地知识库、打开指定文档/页面）时，可在 `app.json` 声明 `provides.actions`（务必附带面向普通用户的简短 `title`、清晰描述 `description`、`inputSchema` 与显式默认开关 `allowOtherApps: true`、`allowDsh: false`、`allowPlugins: true`；由 `appCenterCapabilities/*` 统一暴露治理并在 `allowDsh` 开启时动态同步到 DSH `ctx.tools`）：
  - `mode: "headless"`：提供独立 Node 脚本（`handlers/*.mjs`，stdin/stdout JSON），无需打开 UI 即可隔离执行（详见参考实现 `builtin-apps/knowledge-studio/handlers/search-notes.mjs`）。
  - `mode: "ui-rpc"`：前端通过 `DSHApp.capabilities.registerHandler(action, fn)` 注册处理器，配合 `wakeMode: "auto"` 支持离线自动唤醒/跳转；调用其他 APP 能力可使用 `DSHApp.capabilities.list()` 与 `DSHApp.capabilities.invoke(appId, action, input)`（受目标 `allowOtherApps` 与本应用 2 级调用白名单约束）。
- **交给 DSH 做深度研究 / 复现（`DSHApp.dsh` + `DSHUI.renderDelegationCard`）**：当 APP 需要承接重度工程/论文复现/长程代码研究任务时，可直接调用 `DSHApp.dsh.delegateSession({ title, prompt, cwd, createDir: true, contextSummary })` 在用户指定文件夹拉起**可见 DSH 主会话**，并用 `DSHUI.renderDelegationCard(session)`（或自定义卡片调用 `DSHApp.dsh.openSession(sessionId)`）渲染带文件夹路径与「前往 DSH 查看 →」按钮的跳转卡片；同时 APP 的运行时 Q&A Agent 自动获得作用域隔离的 `delegate_to_dsh` 工具（关闭策略时 `delegateSession` 返回 `403 DSH_DELEGATION_DISABLED`，需友好提示用户去应用详情页开启）。参考实现见 `builtin-apps/paper-reader`。
- **交付命令**：
  - `displayMode: "sidebar"`：`npm run check` 通过即可在 DSH 侧栏立即打开（含悬浮胶囊也可从侧栏 34px 顶栏图标或全局快捷键直接唤起，无需打包独立 `.app`！）。
  - `displayMode: "app" | "both"`：首次或改配置/图标跑 `node <pluginRoot>/scripts/package-app.mjs <appId> --relaunch`；仅改前端跑 `node <pluginRoot>/scripts/package-app.mjs <appId> --reload-ui`。
