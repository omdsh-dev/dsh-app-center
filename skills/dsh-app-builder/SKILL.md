---
name: dsh-app-builder
description: DSH App Center 创建与迭代独立 macOS 桌面 APP 的开箱即用实战指南与组件配方库。覆盖先对齐再动手工作流、无边框/沉浸式/毛玻璃窗口配置、原生文件选择与安全读写、内置 /sdk/dsh-ui Web Components 组件库、零感知 DSH 底座规则、CUA 创建默认放行与顶部标题栏圈选速改。创建或迭代任何 DSH 桌面 APP 时必须激活，直接复用配方无需自由探索。
---

# DSH App Builder 实战指南（开箱即用版）

> 作用域：仅在 `app-center-ordinary` 与 `app-center-professional` 创建预设中自动挂载，不影响其他 DSH 会话。
> 界面视觉规范同时激活并遵循 **`uiux-design`** skill；常用窗口/文件/组件代码直接查阅本目录下的 `references/` 配方库，**不要从零探索或手写脆弱替代品**。

## 配方库索引（直接照抄复用）

- **窗口形态、无边框与毛玻璃**：`references/01-windows-and-frameless.md`（标准窗口 / `hiddenInset` 沉浸标题栏 / `frameless` 无边框透明浮卡 / `vibrancy` 毛玻璃 / 窗口拖拽 `[data-dsh-drag]` / 菜单栏纯图标）
- **文件选择、安全读写与内置 Web Components**：`references/02-files-and-components.md`（`<dsh-file-picker>`、`<dsh-voice-input>`、`<dsh-markdown>`、`<dsh-titlebar>`、`<dsh-empty-state>`、`DSHUI.toast`、`pickFile` / `saveFile` / `readFile` / `writeFile` / `revealInFinder`）
- **AI 对话、语音、CUA 与圈选速改**：`references/03-ai-voice-and-quick-edit.md`（`askAndWait` / WS 流式订阅、长音频分片转写、TTS、CUA 默认放行策略、`<dsh-quick-edit>` 复用组件）

## 1. 强制首步闸门：「先对齐再动手」

> **普通用户模式 vs 专业用户模式的唯一区别**：普通用户**不需要**被询问或确认技术栈、底层架构或依赖方案（直接用预设 `native-shell` + `/sdk/dsh-ui`）；**除此之外，产品形态、界面设计、交互流程、核心功能范围，两种模式在动手编码前都必须先和用户确认！**

- **新建 APP — HARD GATE（严禁跳过）**：在调用 `ask_user_question`（附带 `prototypes/*.html` 极简可交互 HTML 视觉原型）并收到明确确认（或「由 AI 自主决定，不再询问」）之前，**严禁修改 `app.json`、严禁编写 `ui/*` 正式代码、严禁运行打包脚本**。第一回合只允许写 `prototypes/*.html` 并立刻提问。
- **迭代现有 APP**：
  - 若用户未说明改什么：先用纯文本 `ask_user_question`（`allowTextOnly: true`）直接问想改什么，严禁瞎猜画原型。
  - **圈选速改快速通道**：如果本次会话来自运行中 APP 标题栏右侧的「圈选批注快捷修改」（附带 `.dsh-feedback/*.png` 批注图或明确微调指令），且需求明确，**直接修改代码并运行 `--reload-ui` 热刷新当前窗口**，无需多余原型反问；仅在大改或有歧义时才确认。

## 2. 铁律：让用户零感知底层细节

1. **严禁在 APP 界面放「已连接 DSH / 连接中 / 重新连接 DSH」状态标签或按钮！**
   - `DSHApp` SDK 与原生外壳已内置全自动后台拉起与端口变更静默重试；仅当连续拉起均失败时，原生外壳会统一弹出标准排障引导层（带「重试」和「打开 APP 中心自动排障」）。
   - 应用代码直接调用 `DSHApp.agent.*` / `DSHApp.stt.*` / `DSHApp.tts.*` 即可，界面只聚焦业务本身。
2. **创建需要 CUA 的 APP 时默认放行**：
   - 若用户确认创建的应用需要桌面操作能力（`capabilities.cua: true`），直接在 `app.json` 写入 `"permissions": { "cuaPolicy": "allow_always" }`，避免首次运行就被弹窗打断。
   - 其余仍为 `ask` 的运行期 CUA 请求，Host 会直接在屏幕右上角弹出原生悬浮审批卡，无需切回 DSH。
3. **标题栏右侧快捷圈选速改入口**：
   - 所有标准有框主窗口（`titleBarStyle: "default"` 或 `"hiddenInset"`）默认由原生外壳自动注入右上角速改入口（点击即可框选/画笔批注 + 语音/文字提交修改，改完自动热重载）。
   - `frameless` 无边框窗口、悬浮窗（`floating`）与纯托盘图标**自动不注入**；如需手动关闭可在 `app.json` 设置 `runtime.window.quickEdit: false`。

## 3. 优先复用 `/sdk/dsh-ui` 开箱即用组件（拒绝重复造轮子）

在 HTML `<head>` 与 `<body>` 直接引入即可（原生外壳与打包器自动托管 `/sdk/*`）：

```html
<link rel="stylesheet" href="/sdk/dsh-ui.css" />
<script src="/sdk/dsh-app-sdk.js"></script>
<script src="/sdk/dsh-ui.js"></script>
```

- **选文件 / 拖放文件**：直接用 `<dsh-file-picker accept=".md,.txt,.pdf" multiple></dsh-file-picker>` + `picker.readAll()` 或 `DSHApp.system.pickFile()` / `saveFile()` / `readFile()` / `writeFile()`。
- **按住说话语音输入**：直接用 `<dsh-voice-input mode="hold"></dsh-voice-input>`（已内置防 WKWebView 松手竞态与自动 STT 转写，监听 `dsh-transcript` 事件）。
- **Markdown 展示**：直接用 `<dsh-markdown></dsh-markdown>`（零依赖、XSS 安全、自带代码块复制，禁止手写 200 行解析器）。
- **无边框 / 沉浸式标题栏**：直接用 `<dsh-titlebar title="标题"></dsh-titlebar>` 或给自定义顶栏加 `data-dsh-drag` 属性即可原生拖动窗口。
- **轻提示 / 空态**：直接用 `DSHUI.toast('已保存', 'success')` 与 `<dsh-empty-state>`。

## 4. 及时更新 Timeline（`todo`）与并行提速

- 拆成 **4–6 个用户看得懂的简短里程碑**；第一回合绘制原型前就建好 `todo` 并把第 1 步标为 `in_progress`。
- 每完成一个阶段立刻标为 `completed` 并推进下一步，禁止停在 `0/5` 空转。
- 独立任务（多份 `prototypes/*.html`、`icon.svg` + UI）主动使用 `subagent` / `subagent_fork` 并行加速。

## 5. macOS 默认工艺与打包命令

- **菜单栏图标**：仅用清晰的 `18×18` 图标（推荐 `36×36` 的 `tray-template.png`），**严禁把应用名塞进 `runtime.tray.title`**（除非用户要显示倒计时/实时数值）。
- **应用图标 (`icon.svg`)**：`viewBox="0 0 1024 1024" width="1024" height="1024"`，四周留 ~9% macOS squircle 安全内边距。
- **打包与热重载**：
  - 首次打包或改了 `app.json` / 图标 / 窗口形态：`node <pluginRoot>/scripts/package-app.mjs <appId> --relaunch`
  - 仅改了 HTML / CSS / JS 界面代码：`node <pluginRoot>/scripts/package-app.mjs <appId> --reload-ui`
- **Runtime Session 复用**：持久化并复用同一 `sessionId`，仅用户主动点击「新对话」时才新建；获取完整回复必须用 `DSHApp.agent.askAndWait()` 或 `getMessages()`（严禁读截断的 `turnOutline.response`）。
