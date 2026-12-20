---
name: dsh-app-builder
description: DSH App Center 创建与迭代独立 macOS 桌面 APP 的实战指南。覆盖先对齐再动手工作流、并行 subagent、联网检索与生态复用、macOS 菜单栏/图标默认规范、DSHApp SDK/Bridge/原生外壳速查表、热重载与重装命令及最小 app.json v2 schema。创建或迭代任何 DSH 桌面 APP 时必须激活。
---

# DSH App Builder 实战指南

> 作用域：仅在 `app-center-ordinary` 与 `app-center-professional` 创建预设中自动挂载，不影响其他 DSH 会话。
> 界面视觉与交互规范请同时激活并遵循 **`uiux-design`** skill。

## 1. 强制首步闸门：「先对齐再动手」（普通与专业模式通用）

> **普通用户模式 vs 专业用户模式的唯一区别**：普通用户**不需要**被询问或确认技术栈、底层架构或依赖方案（这些由你直接决策）；**除此之外，产品形态、界面设计、交互流程、核心功能范围，无论普通用户还是专业用户，都必须在动手编码前先和用户确认！**

- **新建 APP — HARD GATE（严禁跳过）**：**在调用 `ask_user_question`（附带 `prototypes/*.html` 极简可交互 HTML 视觉原型）并收到用户的明确确认（或用户回复/点击「由 AI 自主决定，不再询问」）之前，严禁修改 `app.json`、严禁编写 `ui/*` 正式代码、严禁运行打包脚本！**
  - **第一回合唯一允许的文件写操作**：写入 `prototypes/*.html` 视觉原型文件并立即调用 `ask_user_question`。不要嫌用户描述已经写了几个词就跳过确认——即使需求里提到了悬浮窗或快捷键，界面长什么样、主交互怎么排布、第一版包含哪 2–3 个动作、菜单栏图标形态等仍必须先出草图给用户确认。
- **迭代现有 APP — 先用纯文本问清需求**：如果用户还没说清想改什么，**第一步必须先用纯文本 `ask_user_question`（设置 `allowTextOnly: true`）直接问用户想做什么修改**，严禁还没问清方向就瞎猜并画一堆原型！收到明确需求后，若涉及界面/布局改动，再针对该具体改动出精简 HTML 原型确认。
- **自然对齐、不过度僵化**：围绕最影响产品体验的产品形态、界面布局与功能范围自然提问即可，不要套用机械审讯模板；首版坚持聚焦最核心的 **2–3 个动作**，不要在 v1 堆砌历史记录、复杂设置页或过度抽象的偏好系统。
- **尊重「由 AI 自主决定，不再询问」**：一旦用户选择或回复由 AI 自主决定，立即停止提问，按最佳工程判断一次性完成实现、验证与打包。

### 视觉原型与界面工艺（配合 `uiux-design`）

- **告别复古线框与白底套白框**：浅色用冷瓷灰画布托起纯白浮卡或无框发丝线分隔，深色用纯中性石墨灰；禁止到处套 `1px` 硬灰框、双层嵌套边框、大片空洞留白与重复状态胶囊。
- **统一主色与柔和次级控件**：全页主 CTA 统一单一主色（不混用纯黑和蓝色主按钮），次级按钮用柔和中性底色填充。输入框禁止 `resize: vertical` 拖拽柄，取消内部默认蓝框轮廓，改由外层容器呈现柔和 `:focus-within` 光晕且不加生硬内割线。
- **Show, don't tell（零营销口号）**：应用标题、说明与标签里严禁堆砌「AI 原生」「AI-Native」「Agentic」「纯功能」等术语，用直观形态、场景文案与克制只读能力标签自然表达。
- **原型适配并排对比**：`prototypes/*.html` 必须响应式自适应容器宽度（不要写死过宽 `min-width` 导致窄预览裁切与白边滚动条），响应 `prefers-color-scheme` 明暗双态，一次对比聚焦 2–3 个真正有差异的方案。

## 2. 及时更新 Timeline（`todo`）进度

- 把工作拆成 **4–6 个简短、具体、用户看得懂的里程碑**（不要笼统写一大段）。
- **每进入一个阶段都必须立刻更新 `todo`**：在开始下一批文件写入或工具调用**之前**，先把刚完成的步骤标为 `completed`，把下一步标为 `in_progress` 并附上最新通俗进展说明；**严禁**一边写完整个应用一边把第 1 步停在 `0/5` 空转！
- **第一回合立即启动 Timeline**：在绘制 `prototypes/*.html` 准备提问之前，先创建初始 `todo` 列表并立刻把「构思方案并绘制交互草图」标记为 `in_progress`，让用户第一时间看到真实动态进展。

## 3. 速度与并行 Subagent

- 本预设已启用 **`subagent`** 与 **`subagent_fork`**：遇到相互独立的工作（例如并行生成 2 份 `prototypes/*.html` 视觉原型，或并行编写 UI / `icon.svg` / Bridge 胶水代码），主动派发并行 subagent 提速。
- **保持验证轻量快速**：优先使用 `package-app.mjs <appId> --relaunch` / `--reload-ui` 和精准的小检查，不要为了简单小工具拉起沉重的无头浏览器测试套件。

## 4. 善用联网搜索与复用生态，不重复造轮子

- 遇到不熟悉的 macOS API、文件格式规范、成熟交互方案或边界问题时，**主动使用内置 `web` 搜索工具**查证最新最佳实践，不要靠猜试错。
- **优先复用**：
  - 首先复用 DSH 本体已有能力（Agent、远程 STT `deepseek-asr`、远程 TTS `deepseek-tts`、CUA、Schedule、Skills、MCP）。
  - 其次复用成熟可靠的开源软件包或标准库，不要从零手写脆弱的替代实现（普通用户模式下静默处理轻量依赖）。

## 5. macOS 桌面 APP 常识默认项

- **菜单栏托盘（`runtime.tray`）**：
  - **始终显示清晰的 18×18 Logo 图标**（显式指定 `runtime.tray.icon`，或自动回退到 `icon.svg` → `AppIcon.icns` → `sf:<symbol>` 单色模板图标）。
  - **禁止把应用名称文字塞进 `runtime.tray.title`**！除非用户明确要求菜单栏显示文字（如倒计时、股票/状态数值），否则留空或省略 `tray.title`。
- **Dock / 应用图标（`icon.svg`）**：
  - 始终使用 **`viewBox="0 0 1024 1024" width="1024" height="1024"`**，保留约 **9% 的 macOS squircle 安全内边距**，在早期打包时即核验 `AppIcon.icns` 效果。
- **窗口形态**：
  - 纯菜单栏驻留或快捷键呼出悬浮窗的 APP：设置 `runtime.window.showOnLaunch: false` 与 `runtime.tray.enabled: true`（打包器会自动写入 `LSUIElement`）。

## 6. SDK、Bridge 与原生外壳速查表

### 引入 SDK

- **HTML 页面（预设 `native-shell` 推荐）**：使用纯经典 IIFE（无 ESM `export` 语法错误），自动挂载 `window.DSHApp`：
  ```html
  <script src="/sdk/dsh-app-sdk.js"></script>
  ```
- **ESM / Node 环境**：引入 `sdk/dsh-app-sdk.mjs`（或任意语言调用 `sdk/dsh-app-cli.mjs` / 直连 `~/.dsh/app-center/runtime.json` 提供的 HTTP + WS Bridge）。

### 核心 DSH 能力（不要猜接口，直接按此调用）

- **启动探测与拉起**：`await DSHApp.ensureDSH()`（DSH 未运行时自动尝试拉起并轮询 `GET /v1/health`）。
- **获取完整未截断的 AI 回复（关键！）**：
  - **必须使用** `DSHApp.agent.askAndWait(sessionId, text)`，或 `DSHApp.agent.getMessages(sessionId)` / `GET /v1/agent/sessions/:id/messages`。
  - **严禁**依赖 `state.turnOutline.response` 作为正文回复（它只是约 120 字符的截断摘要）。
- **实时流式订阅**：使用 `DSHApp.agent.subscribe(sessionId, onEvent)`（WebSocket `/ws`，推送 `delta` / `message` / `state` / `event` 帧，自动重连）。
- **语音输入 / 朗读（STT / TTS）**：优先复用内置辅助方法，不要手写音频编码管线：
  - STT：`DSHApp.stt.transcribeWav(...)` / `DSHApp.stt.recordAndTranscribe(...)`（16 kHz 单声道 PCM16 WAV）。
  - TTS：`DSHApp.tts.speak(text)` / `DSHApp.tts.synthesize(text)`（默认远程 `deepseek-tts`）。
- **其他能力**：`DSHApp.cua.status() / run(...)`（高风险，受分级审批管控）、`DSHApp.schedule.list() / create(...) / update(...) / delete(...)`、`DSHApp.skills.list()`、`DSHApp.mcp.list()`。

### 原生外壳能力（`window.dshNative`）

- `window.dshNative.window`：`show`, `hide`, `focus`, `setTitle`, `setSize`, `center`, `minimize`, `close`
- `window.dshNative.floating`：`show`, `hide`, `toggle`, `setFrame`, `setAlwaysOnTop`, `load`
- `window.dshNative.tray`：`setVisible`, `setTitle`, `setTooltip`, `setIcon`, `setMenu`, `onMenuClick`
- `window.dshNative.notify`：`send`, `onClick`
- `window.dshNative.hotkey`：`register`, `unregister`, `onTrigger`
- `window.dshNative.system`：`openExternal`, `copyText`, `readClipboard`, `pickFile`, `quit`
- `window.dshNative.app.reload()`：无重启热重载主窗口与悬浮窗 WebView

### 打包、重装与热重载命令

- **完整重打包 + 退出旧进程 + ad-hoc 签名 + 重新启动**：
  ```sh
  node <pluginRoot>/scripts/package-app.mjs <appId> --relaunch
  ```
- **仅修改 HTML/CSS/JS 后的瞬时 WebView 热重载（无需重启 APP）**：
  ```sh
  node <pluginRoot>/scripts/package-app.mjs <appId> --reload-ui
  ```

## 7. 最小 `app.json` v2 Schema 参考

```json
{
  "schemaVersion": 2,
  "id": "my-app",
  "name": "我的 APP",
  "description": "一句话说明功能。",
  "version": "0.1.0",
  "icon": "icon.svg",
  "runtime": {
    "type": "native-shell",
    "entry": "ui/index.html",
    "window": {
      "width": 960,
      "height": 680,
      "showOnLaunch": true,
      "title": "我的 APP"
    },
    "floating": {
      "enabled": false,
      "entry": "ui/floating.html",
      "width": 360,
      "height": 260,
      "alwaysOnTop": true,
      "shortcut": "cmd+shift+space"
    },
    "tray": {
      "enabled": true,
      "tooltip": "我的 APP",
      "hideOnClose": true
    },
    "hotkeys": []
  },
  "capabilities": {
    "agent": true,
    "stt": false,
    "tts": false,
    "cua": false,
    "schedule": false,
    "mcp": false,
    "skills": false,
    "workspace": true
  },
  "permissions": {
    "cuaPolicy": "ask"
  }
}
```

- 能力由你按实际需要声明；用户不在 APP 中心手动切换开关，启用的 AI 能力会自动以克制的只读标签显示在应用卡片与详情页上。
- `runtime.type: "custom"`（仅专业模式需要自定义 SwiftUI/Tauri/Electron/Python 时使用）需填 `runtime.executable` 并通过 `sdk/dsh-app-cli.mjs` 或 Bridge HTTP/WS 接入 DSH。
- 已打包 APP 创建运行时会话（`POST /v1/agent/sessions`）仅允许使用原版预设 `ptc`（默认）、`standard` 或 `minimal`。

## 8. 实测避坑与推荐模式（来自真机运行复盘）

1. **Runtime Session 复用原则（严防刷爆「运行记录」）**：
   - 不要在每次点击、语音提问或剪贴板操作时都调用 `DSHApp.agent.createSession()`；每次调用都会永久出现在 APP 详情的「运行记录」列表中。
   - 正确做法：持久化并复用同一个 `sessionId` 处理连续交互，仅在用户主动点击「新对话」时新建；冒烟测试同样复用同一会话。
2. **长音频转写分片 & WKWebView 按住说话竞态**：
   - `deepseek-asr` 单次请求上限约 **`120s` / `4 MB`**。处理拖入或上传的 MP3/M4A/WAV 等长音频时，先经 `AudioContext.decodeAudioData` → 单声道 16 kHz 重采样 → 按 **≤70s** 切分 → `DSHApp.encodePcm16Wav` → 逐片调用 `DSHApp.stt.transcribeWav` 后拼接文本。
   - 按住说话必须维护 `starting` / `released` / `cancelled` 状态位：若用户在 `startRecording()` 完成前就松手或取消，待其 resolve 后立即调用 `handle.cancel()`，防止 WKWebView 麦克风采集卡死。
3. **实测可靠的 macOS 原生模式（推荐直接复用）**：
   - 菜单栏纯图标推荐 **`36×36`（`18pt @2x`）** 且文件名包含 `template` 的透明 PNG（如 `tray-template.png`，原生外壳会自动开启 `isTemplate = true` 完美适配浅/深色菜单栏），同时省略 `runtime.tray.title`。
   - 主窗口（`ui/index.html`）与悬浮窗（`ui/floating.html`）之间优先使用原生 **`BroadcastChannel`** 同步状态，零依赖几行代码即可互通。
   - 读取剪贴板优先 `DSHApp.system.readClipboard()`，失败时回退 `navigator.clipboard.readText()`。
4. **克制 v1 交付体积（拒绝过度工程）**：
   - 确认 v1 范围后只实现已确认的核心动作；不要在第一版手写 200 行 Markdown 解析器或批量生成十余张构建截图（除非用户要求）。需要富格式展示时优先使用轻量成熟方案或简洁原生排版。
