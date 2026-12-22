---
name: dsh-app-builder
description: DSH App Center 创建与迭代独立 macOS 桌面 APP 的开箱即用实战指南与组件配方库。覆盖先对齐再动手工作流、完整 macOS 窗口/悬浮窗/菜单栏 Popover/桌面小组件形态蓝图与常识铁律、原生文件选择与安全读写、内置 /sdk/dsh-ui Web Components 组件库、零感知 DSH 底座规则、better-ask 原型绑定铁律、CUA 创建默认放行与顶部标题栏纯图标圈选速改。创建或迭代任何 DSH 桌面 APP 时必须激活，直接复用配方无需自由探索。
---

# DSH App Builder 实战指南（开箱即用版）

> 作用域：仅在 `app-center-ordinary` 与 `app-center-professional` 创建预设中自动挂载，不影响其他 DSH 会话。
> 界面视觉规范同时激活并遵循 **`uiux-design`** skill；常用窗口/悬浮窗/文件/组件代码直接查阅本目录下的 `references/` 配方库，**不要从零探索或手写脆弱替代品**。

## 配方库与一键脚手架索引（直接照抄复用）

- **一键初始化 TypeScript + Git 工程脚本（原型确认后必跑）**：`scripts/init-app.mjs`
  ```sh
  node <pluginRoot>/skills/dsh-app-builder/scripts/init-app.mjs \
    --app-dir <appDir> \
    --archetype <workbench|floating-capsule|menubar-popover|desktop-widget|compact-utility|dual-window> \
    --name "<应用名>" [--cua] --force
  ```
  自动生成：`tsconfig.json`（`strict: true`）、`package.json`、`scripts/build.mjs`（零安装极速 esbuild + tsc 校验）、`src/types.d.ts`（完整 `window.DSHApp` / `DSHUI` 类型）、`src/main.ts`（及按需 `src/floating.ts`）、对应形态的 `app.json` / `ui/*.html` / `.gitignore`，并自动 `git init` + 首条提交！
- **全形态 macOS 窗口、无边框、菜单栏 Popover、悬浮胶囊与桌面小组件**：`references/01-windows-and-frameless.md`（标准 38px `hiddenInset` 工作台 / 极简无边框悬浮胶囊 & Spotlight 命令条 / 菜单栏贴边 Popover 弹层 `tray.popover` + `hideOnBlur` / 桌面常驻小组件 & 迷你 HUD `windowLevel: "desktop"|"floating"` / 无边框紧凑工具窗 / `window.setSize` 动态伸缩 / `[data-dsh-drag]` 拖拽）
- **文件选择、安全读写与内置 Web Components**：`references/02-files-and-components.md`（`<dsh-file-picker>`、`<dsh-voice-input>`、`<dsh-markdown>`、`<dsh-titlebar>`、`<dsh-empty-state>`、`DSHUI.toast`、`pickFile` / `saveFile` / `readFile` / `writeFile` / `revealInFinder`）
- **AI 对话、语音、CUA 与圈选速改**：`references/03-ai-voice-and-quick-edit.md`（`askAndWait` / WS 流式订阅、长音频分片转写、TTS、CUA 默认放行策略、原生纯图标圈选速改与独立 Swift 构建浮窗）

## 1. 强制首步闸门与 `better-ask` 原型铁律

> **普通用户模式 vs 专业用户模式的唯一区别**：普通用户**不需要**被询问或确认技术栈、底层架构或依赖方案（直接用预设 `native-shell` + `/sdk/dsh-ui`）；**除此之外，产品形态、界面设计、交互流程、核心功能范围，两种模式在动手编码前都必须先和用户确认！**

- **新建 APP — HARD GATE（严禁跳过）**：在调用 `ask_user_question`（附带 `prototypes/*.html` 极简可交互 HTML 视觉原型）并收到明确确认（或「由 AI 自主决定，不再询问」）之前，**严禁修改 `app.json`、严禁编写 `ui/*` 正式代码、严禁运行打包脚本**。第一回合只允许写 `prototypes/*.html` 并立刻提问。
- **`better-ask` 选项 ↔ HTML 绑定铁律（消除多层重复切换）**：
  1. **对比多个方案时**：必须给每个 `option` 绑定各自的 `visualPath`（例如 `prototypes/option-a.html`、`prototypes/option-b.html`），UI 会自动把**选项本身作为第一级切换 Tab**（单选模式点 Tab 即切换预览并选中，支持一键并排自适应缩放对比）。**严禁在单个选项 HTML 内部再绘制「方案 A / 方案 B」切换 Tab、方案选择器或确认提交按钮！**每份 HTML 只纯粹展示该方案自身的真实界面。
  2. **单页联动演示时**：仅当确实只需要 1 份统一原型在页面内演示多种状态切换时，才把 `visualPath` 挂在 `question` 上（且不给 `option` 挂 `visualPath`），由下方简洁选项行做最终确认。
- **迭代现有 APP**：
  - 若用户未说明改什么：先用纯文本 `ask_user_question`（`allowTextOnly: true`）直接问想改什么，严禁瞎猜画原型。
  - **圈选速改快速通道**：如果本次会话来自运行中 APP 标题栏右侧的纯图标圈选入口（附带 `.dsh-feedback/*.png` 批注图或明确微调指令），且需求明确，**直接修改代码并运行 `--reload-ui` 热刷新当前窗口**，无需多余原型反问。

## 2. 工程可维护性与 APP 常识性形态铁律（必须遵守）

0. **强制 TypeScript + Git，禁用手写 `.js` 业务代码**：
   - 原型确认后，先运行 `scripts/init-app.mjs` 自动按形态建立 `src/*.ts` + `tsconfig.json`（`strict: true`）+ `scripts/build.mjs` + `.gitignore` + `git init`。
   - **所有业务逻辑与界面交互必须写在 `src/*.ts`（按职责拆模块）**，严禁手写 `.js` 业务脚本或在 `ui/*.html` 中塞入大段内联 `<script>`！每次改动后运行 `npm run check`（类型检查 + 编译 `ui/dist/*.js`），并在完成里程碑/迭代后用 `git commit` 记录清晰提交。
1. **悬浮窗必须尽可能精简、小巧、单任务、即呼即走**：
   - 悬浮窗（`runtime.floating` 或 `frameless` 快捷条）默认尺寸要克制紧凑（如快捷输入条 `420×68` 起步，紧凑浮卡 `340×220`~`380×320`），按 `Esc` 立即收起（`DSHApp.floating.hide()`），有结果输出时再用 `DSHApp.window.setSize(w, h, { animate: true })` 平滑增高。
   - **绝不**把完整主窗口、左侧导航栏、长历史列表、设置面板或大段说明塞进悬浮窗！主窗负责管理/回顾，悬浮窗负责极速触发/单次操作。
2. **标题栏与红绿灯严格对齐（38px 紧凑一体栏）**：
   - 使用 `titleBarStyle: "hiddenInset"` 时，原生外壳已启用 macOS `.unifiedCompact` 一体栏并注入 CSS 变量 `--dsh-titlebar-height: 38px`。
   - 直接使用 `<dsh-titlebar title="应用名" subtitle="副标题">`（已自动对齐红绿灯与右侧速改图标留白），或自定义顶栏务必设置 `height: var(--dsh-titlebar-height, 38px); padding-left: 78px; padding-right: 48px; display: flex; align-items: center;`。
3. **严禁放置冗余底层/速改文字按钮**：
   - **严禁**在 APP 界面放置「已连接 DSH / 连接中 / 重新连接 DSH」状态标签或按钮（SDK 与原生外壳已全自动静默拉起并自愈，连续失败时由外壳统一弹出自动排障引导）。
   - **严禁**在标准有框主窗（`default` / `hiddenInset`）内再手动嵌入 `<dsh-quick-edit mode="inline">` 或自己写「界面速改 / 圈选修改」按钮——原生标题栏右上角已自动提供纯图标速改入口，且提交后会自动唤起独立 Swift 构建浮窗。
4. **CUA 能力创建默认放行**：
   - 若用户确认创建的应用需要桌面操作能力（`capabilities.cua: true`），直接在 `app.json` 写入 `"permissions": { "cuaPolicy": "allow_always" }`，避免首次运行被弹窗打断。

## 3. 优先复用 `/sdk/dsh-ui` 开箱即用组件（拒绝重复造轮子）

在 HTML 中直接引入即可（原生外壳与打包器自动托管 `/sdk/*`）：

```html
<link rel="stylesheet" href="/sdk/dsh-ui.css" />
<script src="/sdk/dsh-app-sdk.js"></script>
<script src="/sdk/dsh-ui.js"></script>
```

- **选文件 / 拖放文件**：`<dsh-file-picker accept=".md,.txt,.pdf" multiple></dsh-file-picker>` + `picker.readAll()`，或 `DSHApp.system.pickFile()` / `saveFile()` / `readFile()` / `writeFile()` / `revealInFinder()`。
- **按住说话语音输入**：`<dsh-voice-input mode="hold"></dsh-voice-input>`（已内置防 WKWebView 松手竞态与自动 STT 转写，监听 `dsh-transcript`）。
- **Markdown 展示**：`<dsh-markdown></dsh-markdown>`（零依赖、XSS 安全、自带代码块复制）。
- **38px 对齐标题栏**：`<dsh-titlebar title="标题"></dsh-titlebar>` 或自定义顶栏加 `data-dsh-drag`。
- **轻提示 / 空态**：`DSHUI.toast('已保存', 'success')` 与 `<dsh-empty-state>`。

## 4. 校验策略、Timeline 更新与打包命令

- **尊重用户自验开关**：当提示词指示「由用户亲自验收（跳过耗时自动校验）」时，**严禁调用 CUA 桌面操作或耗时自测循环**，做好基础静态/语法检查后立刻打包交付。
- **及时更新 Timeline（`todo`）**：拆成 4–6 个用户看得懂的简短里程碑；第一回合绘制原型前就建好并把第 1 步标为 `in_progress`，每次切换阶段立刻更新，严禁停在 `0/5` 空转。
- **菜单栏图标**：仅用清晰 `18×18` 图标（推荐 `36×36` `tray-template.png`），**严禁把应用名塞进 `runtime.tray.title`**（除非展示倒计时/实时数值）。
- **应用图标 (`icon.svg`)**：`viewBox="0 0 1024 1024" width="1024" height="1024"`，四周留 ~9% macOS squircle 安全内边距。
- **打包与热重载**：
  - 首次打包或改了 `app.json` / 图标 / 窗口形态：`node <pluginRoot>/scripts/package-app.mjs <appId> --relaunch`
  - 仅改了 HTML / CSS / JS 界面代码：`node <pluginRoot>/scripts/package-app.mjs <appId> --reload-ui`
- **Runtime Session 复用**：持久化并复用同一 `sessionId`，仅用户主动点「新对话」时新建；获取完整回复必须用 `DSHApp.agent.askAndWait()` 或 `getMessages()`（严禁读截断的 `turnOutline.response`）。
