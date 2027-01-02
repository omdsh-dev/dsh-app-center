# UI 积木库、流式跟踪器、版本化存储、声明式设置与开放截图协议 (`02-files-and-components.md`)

所有 APP（无论运行在 **DSH 侧栏嵌入 iframe**、**Helper 悬浮窗** 还是 **独立 `.app`**）均可加载托管的 `/sdk/dsh-ui.css`、`/sdk/dsh-app-sdk.js` 与 `/sdk/dsh-ui.js`。**React + TypeScript 应用强烈推荐直接复用 `dsh-app-center-ui`（`packages/dsh-app-ui`）的全部标准积木**，避免重复造轮子与跨应用行为漂移。

---

## 1. `dsh-app-center-ui` 统一原语与积木总览（零等待开箱即用）

新建与脚手架生成的 APP 已原生支持 **React + TSX + `dsh-app-center-ui` + `lucide-react`**（`scripts/build.mjs` 自动优先从插件根目录或共享缓存 `~/.dsh/app-center/deps` 解析依赖，零等待直编；同时兼容纯 `.ts` 入口）。导入样式：`import 'dsh-app-center-ui/styles.css'`（或加载零构建浏览器包 `./browser` → `window.DSHAppUI`）。

### 1.1 布局、导航与基础原语（`AppPrimitives.tsx` & `UiControls.tsx`）

| 积木 / 导出类型 | 用途与关键 Props / 行为 |
|---|---|
| **`AppTopbar`** (`AppTopbarProps`) | 统一 `44px` 单行顶栏，自动适配 `--dsh-safe-top-left` / `--dsh-host-right-inset`（子栏可传 `ignoreSafeInsets`）：`left` / `center` / `right` / `icon` / `title` / `subtitle` / `badge` |
| **`AppSidebar`** (`AppSidebarProps`, `AppSidebarFilter`) | 统一左侧栏壳（标题 + 计数 + 搜索框 + 过滤胶囊 + 滚动列表 + 底部动作区）：`title` / `count` / `headerActions` / `searchValue` / `onSearchChange` / `filters` / `activeFilter` / `onFilterChange` / `headerExtra` / `footer` / `empty` |
| **`SidebarListItem`** (`SidebarListItemProps`) | 冷静原生侧栏行：**无边框柔和激活填充**（`background: var(--dui-bg-active); border: 0; box-shadow: none;`），严禁刺眼蓝框或左侧彩条：`title` / `subtitle` / `meta` / `icon` / `badge` / `trailing` / `active` / `disabled` / `onClick` |
| **`UiButton`** (`UiButtonProps`, `UiButtonVariant`, `UiButtonSize`) | 统一按钮（`variant: 'primary' \| 'secondary' \| 'ghost' \| 'danger'`，`size: 'xs' \| 'sm' \| 'md'`，`icon` / `iconRight` / `loading` / `active` / `iconOnly` / `fullWidth`，按压微缩 `scale(0.985)`、`white-space: nowrap`）；窄侧栏底操作首选 `variant="secondary"` |
| **`UiBadge`** (`UiBadgeProps`, `UiBadgeTone`) | 统一语义状态徽标：`tone: 'neutral' \| 'accent' \| 'success' \| 'warning' \| 'danger'`、`size: 'sm' \| 'md'`、`dot`、`icon` |
| **`UiSegmented`** (`UiSegmentedProps`, `UiSegmentedItem`) | 协调凹陷轨道 + 抬升选中胶囊（零黑框）：`items` / `value` / `onChange` / `size: 'sm' \| 'md'` / `fullWidth` |
| **`UiTabs`** (`UiTabsProps`, `UiTabItem`) | 页内标签栏：`variant: 'underline' \| 'pill'`、`size: 'sm' \| 'md'`、`right` 扩展槽 |
| **`UiEmptyState`** (`UiEmptyStateProps`) | 统一空态引导：`icon` / `title` / `description` / `action` / `compact` |
| **`UiSectionHeader`** (`UiSectionHeaderProps`) | 统一区块标题头：`title` / `subtitle` / `icon` / `badge` / `actions` |
| **`UiRecommendationGrid`** + **`UiRecommendationCard`** (`UiRecommendationVariant = 'card' \| 'list'`, `UiRecommendationTone`) | **双形态智能推荐组件**（`variant` 通过 Context 自动透传给子卡片；单行 `flex-wrap: nowrap` 标题栏 + 行内 ghost `换一批` 永不折行）：<br>• **`variant="list"`**（窄侧栏如 AI 精读边栏必选）：透明无外框 + 发丝行分割 + 柔和色调圆点/微图标 + `13px` 标题 + 可选轻柔行内分类 + 1–2 行次级描述 + 悬停淡显单箭头 `→`（**无堆叠胶囊、`↗` 或底部 CTA**），加载态自动渲染 `.dui-rec-skeleton-list`；<br>• **`variant="card"`**（宽画布如书架/APP 中心主页）：编辑风卡片 + `150ms` 悬停提亮，最多 1 个轻柔分类标签，传 `actionLabel` 时自动隐藏右上角箭头防重复 |
| **`UiSelect`** / **`UiSwitch`** / **`UiInput`** / **`UiNumberInput`** | 100% `--dui-*` 主题令牌自定义表单控件：**零原生 `<select>`**、零输入框内层焦点环（仅外层 `:focus-within`）、`UiSelect` Portal 到 `body` + `computeUiSelectMenuPosition` 视口夹紧与近底向上翻转 |
| **`ResizablePanel`** / `ResizeHandle` / `useResizableWidth` | **无硬上限拖拽分栏**（默认左 `280px` / 右 `440px`；省略 `maxWidth` 或传 `Infinity` 按父容器宽减 `minSiblingWidth` 动态限位），带 `localStorage` 记忆、双击复位、键盘无障碍与拖拽透明护盾 |

### 1.2 AI 对话、可视化编排与运行时底座

| 积木 / 工具 | 用途与关键特性 |
|---|---|
| **`ChatComposer`** + `ComposerTriggers` | 生产级多模态对话输入器：支持 `#` / `@` / `/` 模糊触发菜单、运行中 **`steer`（插话）/ `queue`（排队）**、附件与引用芯片快照、内置 `VoiceButton` 与 `ModelSelectorPopover` |
| **`AgentOutputView`** + `SessionHistoryPanel` | 统一 `mode="build" \| "chat"` 渲染器：4 层无框 Agent 过程树 + `TextShimmer`、内置 **划词引用到对话（Quote-to-Chat）**、`resolveImageUrl?: ImageUrlResolver` 本地/库内图片无缝渲染、`GenUI` 围栏路由（`renderVisualBlock`）、KaTeX 钩子、Portal 视口夹紧历史会话抽屉与非劫持智能滚底 |
| **`MarkdownRich`** (`defaultResolveImageUrl`, `ImageUrlResolver`) | 零依赖富文本 Markdown + LaTeX + ```` ```dsh-ui ```` + 引用 `[p.N]` / `[[note]]` + **嵌入式图片渲染**：自动经 `resolveImageUrl`（默认 `defaultResolveImageUrl` 调用 Bridge `/v1/system/file`）安全加载本地/库内与远程图片（点击灯箱放大） |
| **`WorkflowDagCanvas`** + **`runWorkflowDag`** | Dify 风格交互式 DAG 画布与并发执行引擎：`mode="canvas" \| "compact"`，支持 **`fitKey`**（切换流程时自动居中缩放适配，范围 `0.45x–1.0x`）、空白处拖拽/中键/`Space+拖拽` 平移、触控板双指平移与光标锚定平滑缩放（`0.35x–2.0x`）、`−`/`%`/`+`/`适应` 控件及 `addChildNodeToDag`/`addParallelBranchToDag` |
| **`CompactChatDock`** / **`QuickEditOverlay`** | 悬浮胶囊紧凑输入条（`grid-template-rows` 展开回复）/ 跨模式圈选批注速改层 |
| **`createBridgeStreamTracker`** | **唯一推荐的 Bridge WS 流式状态机**（见 §2） |
| **`createVersionedAppStore`** + **`scopedStorageKey`** | **唯一推荐的防冲突版本化存储底座**（见 §3） |
| **`initUnifiedTopbar`** | 统一 `44px` 顶栏与宿主题/安全区握手（见 `01-windows-and-frameless.md`） |
| **`TimelineView`** / **`VoiceButton`** | 任务树 Timeline、零 TCC Helper 录音按钮 |

### 1.3 全局无边框细滚动条与克制动效令牌（自动生效）

引入 `dsh-app-center-ui/styles.css` 或 `/sdk/dsh-ui.css` 后，自动获得以下生产级令牌与样式，**严禁在应用 CSS 中再写灰底带框滚动条覆盖**：

- **无边框细滚动条**：全局 `*::-webkit-scrollbar` 宽 `6px` 透明轨道（`track`/`track-piece`/`corner` 零背景零边框，`button { display: none }`），滑块静息透明、悬停或聚焦时淡显 `999px` 圆角胶囊（`1.5px` 透明内边距 + `background-clip: content-box`）；提供 `--dui-scrollbar-thumb` / `--dui-scrollbar-thumb-hover` / `--dui-scrollbar-thumb-active`（`sdk/dsh-ui.css` 对应 `--ui-scrollbar-thumb*`）及隐藏横向滚动条工具类 **`.dui-scroll-hidden`**（适合筛选胶囊栏与 Tab 条）。
- **语义与动效令牌**：`--dui-ink-muted`（`var(--dui-ink-3)`）、`--dui-bg-active`（`var(--dui-bg-selected)`）、`--dui-dur-fast: 140ms`、`--dui-dur-base: 180ms`、`--dui-ease: cubic-bezier(0.2, 0, 0, 1)`、`--dui-ease-out: cubic-bezier(0.22, 1, 0.36, 1)`，以及遵守 `prefers-reduced-motion` 的入场工具类 `.dui-fade-up` / `.dui-pop-in`。

---

## 2. 统一流式跟踪器：`createBridgeStreamTracker`（严禁手写 WS 解析器！）

Bridge WebSocket 会按阶段推送多种封装帧（`{ type: 'event', event: { type: 'tool/call' | 'tool/result' | 'tool/ptc-dispatch*' | 'turn/*' | 'step/*' | 'assistant/message' } }`、`delta`、`text-delta`、`reasoning-delta`、`message`、`snapshot`、`error`）。**严禁自己写 `if (ev.type === ...)` 碎片解析器**，直接复用 `createBridgeStreamTracker`：

```ts
import { createBridgeStreamTracker } from 'dsh-app-center-ui'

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

## 3. 三级持久化存储：UI 偏好 / 小 JSON / **大数据量优先 SQLite (`node:sqlite`)**

不同 APP 在侧栏 iframe / Helper 悬浮窗 / 独立窗中可能共享源或跨窗并发写入，必须按数据量级遵守**严格三级存储边界**：

| 数据类型与量级 | 存储介质与路径 | 推荐方式 |
|---|---|---|
| **UI 偏好**（面板宽度、折叠状态、最近选中 ID） | `localStorage` | `scopedStorageKey(appId, key)`（生成 `<appId>.<key>`，杜绝跨 APP 键冲突） |
| **小体量配置 / 状态**（几十条以内项目、设置、轻量索引） | `<appDir>/data/<name>.json` | **`createVersionedAppStore`**（信封 + 迁移 + 串行写队列 + 跨窗 sync） |
| **大数据量 / 结构化数据**（**> 数百条记录**、运行日志、会话/任务历史、全文检索索引、分块、截图元数据、遥测、多表关联） | **`<appDir>/data/<name>.db`（SQLite）** | **Node 22+ 内置 `node:sqlite` `DatabaseSync` + WAL 模式**（在 `headless` handler / 后端脚本中执行，严禁塞进大 JSON/TXT/CSV 或 `localStorage`） |
| **面向用户的可读文档 / 附件**（如笔记库） | `<vault>/*.md` + `attachments/` | 原生 Markdown 原文保留 + 非 MD 原件存 `attachments/`（可选配 `.db` 做搜索/元数据索引） |

### 3.1 小体量数据：`createVersionedAppStore`

- 自动封装 `{ schemaVersion, updatedAt, data }` 信封，升级版本时触发 `migrate(raw, fromVersion)` 无损迁移（兼容 `fromVersion === 0` 的旧平铺 JSON）；
- 内部串行 Promise 写队列，并发 `save` / `update` 绝不截断或互相覆盖；
- 自动通过 `<appId>.sync.<name>` 广播轻量跨窗同步 tick 并内置防抖（默认 `60ms`），主窗与悬浮窗实时联动且**绝不引发重载风暴**；
- 仅在脱离 Bridge 运行时优雅降级到命名空间 `localStorage`。
- **平滑升级边界（Dual-Layer `upstream`）**：独立 npm 发布的 APP 插件在升级时采用代码层 Git 3-Way AI 合并，而用户数据（`.json` / `.db` / `.db-wal` / `.db-shm` / `captures/`）一律隔离在 `<appDir>/data/`（被 `.gitignore` 忽略），升级或一键「还原官方版本」永远安全保留用户数据。

```ts
import { createVersionedAppStore, scopedStorageKey } from 'dsh-app-center-ui'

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

### 3.2 大数据量 / 结构化数据优先 SQLite：`node:sqlite` (`DatabaseSync` + WAL)

**不要**把数百上千条记录、运行日志、检索索引或截图历史反复 `JSON.parse` / `JSON.stringify` 整文件重写，更不要塞进有 5MB 配额限制的 `localStorage`。直接利用 DSH Desktop 自带 Node 22+（`>=22.5`）原生内置的 **`node:sqlite`**（零外部依赖、免原生编译），在 `handlers/*.mjs`（`mode: "headless"`）中读写 `<appDir>/data/<name>.db`：

- **必开 WAL 模式与 `busy_timeout`**：支持多进程/并发读不阻塞写；
- **必建索引 & 参数化查询**：严禁字符串拼接 SQL，防注入与类型错误；
- **大文本 / 搜索场景**：按需建 `FTS5` 虚表（`USING fts5(...)`）做毫秒级全文检索；
- **保持 `.gitignore` 忽略 `data/`**（同时忽略 `*.db-wal`、`*.db-shm`，切勿把数据库提交进 Git）。

```js
// handlers/store-db.mjs（mode: "headless" 隔离 Node 子进程共用）
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { DatabaseSync } from 'node:sqlite'

export function openAppDb(appDir, name = 'app') {
  const dataDir = join(appDir, 'data')
  mkdirSync(dataDir, { recursive: true })
  const db = new DatabaseSync(join(dataDir, `${name}.db`))
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA synchronous = NORMAL;
    PRAGMA busy_timeout = 5000;
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS records (
      id TEXT PRIMARY KEY,
      kind TEXT NOT NULL,
      title TEXT NOT NULL,
      body TEXT NOT NULL DEFAULT '',
      created_at INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_records_kind_time
      ON records(kind, created_at DESC);
  `)
  return db
}

// 写入与分页查询（参数化，严禁拼接 SQL）
export function insertRecord(db, rec) {
  db.prepare(
    'INSERT OR REPLACE INTO records (id, kind, title, body, created_at) VALUES (?, ?, ?, ?, ?)'
  ).run(rec.id, rec.kind, rec.title, rec.body, rec.createdAt)
}

export function listRecentRecords(db, kind, limit = 50, offset = 0) {
  return db.prepare(
    'SELECT id, kind, title, created_at FROM records WHERE kind = ? ORDER BY created_at DESC LIMIT ? OFFSET ?'
  ).all(kind, limit, offset)
}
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
      "description": "完整保留转换后 Markdown 原文，非 MD 原件同步存入 attachments/ 并关联",
      "imageParam": "source",
      "textParam": "content",
      "category": "知识沉淀"
    }
  }
  ```
- **调用开放动作栏（截图类应用）**：`await DSHApp.screenshotActions.list()` 与 `await DSHApp.screenshotActions.invoke(id, { imagePath, imageDataUrl, prompt, ocrText })`（Host 自动合并 Cordis 宿主插件与受跨 APP 策略校验的 APP 能力）。

---

## 6. 安全文件系统 (`DSHApp.system.*`)、多媒体流式加载 (`/v1/system/file`)、网络代理与 GenUI

- **文件系统**：默认放行 `<appDir>`（单文件内存读写上限 **50 MiB**）与经 `pickFile`/`saveFile` 授权的路径。支持 `pickFile`、`saveFile`、`readFile`（`utf8`/`base64`）、`writeFile`、`listDir`（默认隐藏 `.obsidian`/`.trash`）、`mkdir`、`renameFile`、`deleteFile`（禁止删根目录/主目录/`appDir`）、`revealInFinder`、`openExternal`。
- **本地多媒体直出与 HTTP `Range` 流式播控（`GET/HEAD /v1/system/file`）**：
  - 展示本地图片、音频、视频或 PDF（如 Obsidian `![[attachments/demo.mp4]]`、语音回放、内联 PDF 预览）时，**不要**用 `readFile({ encoding: 'base64' })` 把几十上百 MB 文件读进内存！直接调用 **`DSHApp.system.getFileUrlSync(filePath)`**（同步，适合渲染期直接拼 `src`）或 **`await DSHApp.system.getFileUrl(filePath)`**（异步，必要时自动拉取运行时配置）：
    ```ts
    const mediaUrl =
      DSHApp.system.getFileUrlSync(absOrRelPath) ??
      (await DSHApp.system.getFileUrl(absOrRelPath))
    // 直接绑定 <img src={mediaUrl} />、<audio controls src={mediaUrl} />、<video controls src={mediaUrl} /> 或 PDF 预览
    ```
  - 路由支持白名单多媒体后缀（图片 `.png/.jpg/.jpeg/.webp/.gif/.svg/.avif/.heic` 等、音频 `.m4a/.mp3/.wav/.ogg/.aac/.flac/.opus/.caf` 等、视频 `.mp4/.mov/.webm/.m4v`、文档 `.pdf`），单文件上限 **512 MiB**，完整支持 RFC 7233 **`Range: bytes=...` → `206 Partial Content`** 拖动定位、敏感路径拦截与安全 `Content-Security-Policy` 沙箱。
  - 在 `AgentOutputView` / `MarkdownRich` 中传入 `resolveImageUrl`（参考 `dsh-app-knowledge-studio/app/src/image-resolver.ts`）即可自动把笔记库相对图片路径解析为 `/v1/system/file` URL。
- **免 CORS 网络代理**：`await DSHApp.net.fetch(url, { responseType: 'text' | 'base64', timeoutMs })`（Host DNS+重定向校验拦截私网与云元数据 IP）。
- **官方 GenUI 离线渲染（`@changfenhuang/dsh-genui/embed`）**：导入 `GenuiBlock`、`ErrorBoundary`、`setGenuiAssetBase`，将资源基址指向 `/sdk/genui-assets/`（或带 token 路径 `/v1/apps/<appId>/t/<token>/sdk/genui-assets/`），挂到 `AgentOutputView` 的 `renderVisualBlock`（`kind === 'dsh-ui'`）即可零 CDN 离线渲染交互图表/Mermaid/3D。
- **零依赖 Web Components（`/sdk/dsh-ui.js`）**：适合极简页面，提供 `<dsh-voice-input compact>`、`<dsh-markdown>`、`<dsh-file-picker>`、`DSHUI.toast(msg, tone)` 与 `DSHUI.renderDelegationCard(session)`。
