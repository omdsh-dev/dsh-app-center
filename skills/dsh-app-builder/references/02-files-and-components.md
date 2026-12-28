# UI 积木库、流式跟踪器、版本化存储、声明式设置与开放截图协议 (`02-files-and-components.md`)

所有 APP（无论运行在 **DSH 侧栏嵌入 iframe**、**Helper 悬浮窗** 还是 **独立 `.app`**）均可加载托管的 `/sdk/dsh-ui.css`、`/sdk/dsh-app-sdk.js` 与 `/sdk/dsh-ui.js`。**React + TypeScript 应用强烈推荐直接复用 `@deepseek-ai/dsh-app-ui`（`packages/dsh-app-ui`）的全部标准积木**，避免重复造轮子与跨应用行为漂移。

---

## 1. `@deepseek-ai/dsh-app-ui` 积木总览

导入样式：`import '@deepseek-ai/dsh-app-ui/styles.css'`（或加载零构建浏览器包 `./browser` → `window.DSHAppUI`）。

| 积木 / 工具 | 用途与关键特性 |
|---|---|
| **`ChatComposer`** + `ComposerTriggers` | 生产级多模态对话输入器：支持 `#` / `@` / `/` 模糊触发菜单、运行中 **`steer`（插话）/ `queue`（排队）**、附件与引用芯片快照、内置 `VoiceButton` 与 `ModelSelectorPopover` |
| **`AgentOutputView`** + `SessionHistoryPanel` | 统一 `mode="build" \| "chat"` 渲染器：内置 **划词引用到对话（Quote-to-Chat）浮条**、`GenUI` 围栏路由（`renderVisualBlock`）、KaTeX 钩子、可折叠工具/PTC 轨迹、历史会话抽屉与非劫持智能滚底 |
| **`CompactChatDock`** | 紧凑输入条 + 点击/按住双模 Helper `VoiceButton` + `grid-template-rows` 平滑展开回复/确认卡（适用于悬浮胶囊与速改底栏） |
| **`QuickEditOverlay`** | 跨模式（`fixed` / `absolute`）圈选/箭头/画笔批注层 + 语音/文字提交 + 「跳过自动校验」 |
| **`ResizablePanel`** / `ResizeHandle` / `useResizableWidth` | **无硬上限拖拽分栏**（默认左 `280px` / 右 `440px`；省略 `maxWidth` 或传 `Infinity` 时自动按父容器宽减 `minSiblingWidth` 动态限位），带 `localStorage` 记忆、双击复位、键盘无障碍与拖拽透明护盾（防 `<iframe>`/`<canvas>` 吞事件） |
| **`UiSelect`** / **`UiSwitch`** / **`UiInput`** / **`UiNumberInput`** | 100% `--dui-*` 主题令牌自定义表单控件：**零原生 `<select>`**、零输入框内层焦点环（仅外层 `:focus-within`）、`UiSelect` 自动视口夹紧与近底向上翻转（`computeUiSelectMenuPosition`） |
| **`WorkflowDagCanvas`** + **`runWorkflowDag`** | Dify 风格可视化 DAG 并行编排画布与并发执行引擎（支持 `cua` / `agent` / `app-action` / `confirm` 节点、`computeDagLayout`、`addChildNodeToDag`、`addParallelBranchToDag`） |
| **`createBridgeStreamTracker`** | **唯一推荐的 Bridge WS 流式状态机**（见 §2） |
| **`createVersionedAppStore`** + **`scopedStorageKey`** | **唯一推荐的防冲突版本化存储底座**（见 §3） |
| **`initUnifiedTopbar`** | 统一 `44px` 顶栏与宿主题/安全区握手（见 `01-windows-and-frameless.md`） |
| **`MarkdownRich`** / **`TimelineView`** / **`VoiceButton`** | Markdown + ```` ```dsh-ui ```` 解析、任务树 Timeline、零 TCC Helper 录音按钮 |

---

## 2. 统一流式跟踪器：`createBridgeStreamTracker`（严禁手写 WS 解析器！）

Bridge WebSocket 会按阶段推送多种封装帧（`{ type: 'event', event: { type: 'tool/call' | 'tool/result' | 'tool/ptc-dispatch*' | 'turn/*' | 'step/*' | 'assistant/message' } }`、`delta`、`text-delta`、`reasoning-delta`、`message`、`snapshot`、`error`）。**严禁自己写 `if (ev.type === ...)` 碎片解析器**，直接复用 `createBridgeStreamTracker`：

```ts
import { createBridgeStreamTracker } from '@deepseek-ai/dsh-app-ui'

const tracker = createBridgeStreamTracker({
  messageId: `assistant-${Date.now()}`,
  onUpdate: ({ message, liveActivity, timeline, done }) => {
    setStreamingMsg(message)
    setLiveActivity(liveActivity)
    if (timeline) setTimeline(timeline)
    if (done) setBusy(false)
  },
})

const off = DSHApp.agent.subscribe(sessionId, (ev) => {
  tracker.handleEvent(ev)
})
// 结束或报错兜底：tracker.finalize({ text })；开启新一轮：tracker.reset()
```

---

## 3. 防冲突持久化存储：`createVersionedAppStore` + `scopedStorageKey`

不同 APP 在侧栏 iframe / Helper 悬浮窗 / 独立窗中可能共享源或跨窗并发写入，必须遵守**严格两层存储边界**：

1. **UI 偏好（面板宽度、折叠状态、最近选中 ID）→ 仅放 `localStorage`，必须使用 `scopedStorageKey(appId, key)`**（生成 `<appId>.<key>`，杜绝跨 APP 键冲突）。
2. **持久化用户业务数据（项目、流程、报告、书架索引）→ 必须放 `<appDir>/data/<name>.json`**，通过 **`createVersionedAppStore`** 管理：
   - 自动封装 `{ schemaVersion, updatedAt, data }` 信封，升级版本时触发 `migrate(raw, fromVersion)` 无损迁移（兼容 `fromVersion === 0` 的旧平铺 JSON）；
   - 内部串行 Promise 写队列，并发 `save` / `update` 绝不截断或互相覆盖；
   - 自动通过 `<appId>.sync.<name>` 广播轻量跨窗同步 tick 并内置防抖（默认 `60ms`），主窗与悬浮窗实时联动且**绝不引发重载风暴**；
   - 仅在脱离 Bridge 运行时优雅降级到命名空间 `localStorage`。
3. **平滑升级边界（Dual-Layer `upstream`）**：独立 npm 发布的 APP 插件在升级时采用代码层 Git 3-Way AI 合并，而用户数据一律隔离在 `<appDir>/data/`（被 `.gitignore` 忽略），升级或一键「还原官方版本」永远安全保留用户数据。

```ts
import { createVersionedAppStore, scopedStorageKey } from '@deepseek-ai/dsh-app-ui'

const projectsStore = createVersionedAppStore<ProjectState>({
  appId: 'my-app',
  name: 'projects', // -> <appDir>/data/projects.json
  schemaVersion: 2,
  defaultValue: () => ({ items: [] }),
  migrate: (raw, fromVersion) => {
    if (fromVersion < 2) return upgradeV1ToV2(raw)
    return raw as ProjectState
  },
})

const state = await projectsStore.load()
await projectsStore.update((cur) => ({ ...cur, items: [...cur.items, nextItem] }))
const unsub = projectsStore.subscribe((fresh) => setState(fresh))

// UI 偏好走严格命名空间
const panelKey = scopedStorageKey('my-app', 'rightPanelWidth')
```

---

## 4. 声明式应用设置 (`app.json` `settings` + `DSHApp.settings`)

凡用户可调节的偏好（工作目录、默认模板、快捷键行为、自动保存等），**不要自己在主页面顶栏堆齿轮弹窗**，直接声明在 `app.json` `settings` 数组中，APP 中心详情页与 DSH 原生插件配置行会自动渲染统一表单（可选 `settingsEntry` 挂载自定义设置页）：

```json
"settings": [
  {
    "key": "workspaceDir",
    "type": "path",
    "pathKind": "directory",
    "label": "默认工作目录",
    "group": "常规",
    "default": ""
  },
  {
    "key": "tone",
    "type": "select",
    "label": "输出风格",
    "group": "常规",
    "default": "concise",
    "options": [
      { "value": "concise", "label": "简洁" },
      { "value": "detailed", "label": "详尽" }
    ]
  },
  { "key": "autoSave", "type": "boolean", "label": "自动保存", "group": "常规", "default": true }
]
```
支持字段类型：`boolean` | `select` | `text`（支持 `secret: true`）| `number`（`min`/`max`/`step`）| `path`（`pathKind: 'directory' | 'file'`）。读取与监听：

```ts
const all = await DSHApp.settings.get()
const autoSave = await DSHApp.settings.get<boolean>('autoSave')
await DSHApp.settings.set({ autoSave: false })
const off = DSHApp.settings.onChange((values, { changedKeys }) => { /* 实时响应 */ })
```

---

## 5. 屏幕捕获、剪贴板与开放截图快捷动作协议

- **截屏与剪贴板（`DSHApp.capture.*`）**：
  ```ts
  const shot = await DSHApp.capture.screen({ mode: 'region', save: true }) // 围栏落盘 <appDir>/data/captures/
  const clip = await DSHApp.capture.clipboard() // { ok, kind: 'image'|'files'|'text'|'empty', ... }
  ```
- **让你的 APP 出现在「智能截图」快捷动作栏**：在 `app.json` `provides.actions` 的目标动作上追加 `uiContexts: ["screenshot"]` 与 `screenshotMeta`：
  ```json
  {
    "name": "saveNote",
    "title": "保存笔记",
    "mode": "headless",
    "handler": "handlers/save-note.mjs",
    "uiContexts": ["screenshot"],
    "screenshotMeta": {
      "label": "一键入随记",
      "description": "将截图和识别文字直接保存到笔记库",
      "imageParam": "source",
      "textParam": "content",
      "category": "知识沉淀"
    }
  }
  ```
- **调用开放动作栏（截图类应用）**：`await DSHApp.screenshotActions.list()` 与 `await DSHApp.screenshotActions.invoke(id, { imagePath, imageDataUrl, prompt, ocrText })`（Host 自动合并 Cordis 宿主插件与受跨 APP 策略校验的 APP 能力）。

---

## 6. 安全文件系统 (`DSHApp.system.*`)、网络代理 (`DSHApp.net.fetch`) 与 GenUI

- **文件系统**：默认放行 `<appDir>`（单文件读上限 **50 MiB**）与经 `pickFile`/`saveFile` 授权的路径。支持 `pickFile`、`saveFile`、`readFile`（`utf8`/`base64`）、`writeFile`、`listDir`（默认隐藏 `.obsidian`/`.trash`）、`mkdir`、`renameFile`、`deleteFile`（禁止删根目录/主目录/`appDir`）、`revealInFinder`、`openExternal`。
- **免 CORS 网络代理**：`await DSHApp.net.fetch(url, { responseType: 'text' | 'base64', timeoutMs })`（Host DNS+重定向校验拦截私网与云元数据 IP）。
- **官方 GenUI 离线渲染（`@changfenhuang/dsh-genui/embed`）**：导入 `GenuiBlock`、`ErrorBoundary`、`setGenuiAssetBase`，将资源基址指向 `/sdk/genui-assets/`（或带 token 路径 `/v1/apps/<appId>/t/<token>/sdk/genui-assets/`），挂到 `AgentOutputView` 的 `renderVisualBlock`（`kind === 'dsh-ui'`）即可零 CDN 离线渲染交互图表/Mermaid/3D。
- **零依赖 Web Components（`/sdk/dsh-ui.js`）**：适合极简页面，提供 `<dsh-voice-input compact>`、`<dsh-markdown>`、`<dsh-file-picker>`、`DSHUI.toast(msg, tone)` 与 `DSHUI.renderDelegationCard(session)`。
