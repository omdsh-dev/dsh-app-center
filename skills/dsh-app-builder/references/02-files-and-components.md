# 文件读写、网络代理、嵌入兼容与 UI 组件包复用 (`02-files-and-components.md`)

所有 APP（无论运行在 **DSH 侧栏嵌入 iframe**、**Helper 悬浮胶囊** 还是 **独立 macOS `.app`**）均可直接加载托管的 `/sdk/dsh-ui.css`、`/sdk/dsh-app-sdk.js` 与 `/sdk/dsh-ui.js`；对于 React + TypeScript 复杂工作台，还推荐直接复用内置 UI 组件包 **`@deepseek-ai/dsh-app-ui`**（`packages/dsh-app-ui`）与官方 **`@changfenhuang/dsh-genui/embed`**（GenUI 可视化图表/Mermaid/3D 渲染）。

```html
<link rel="stylesheet" href="/sdk/dsh-ui.css" />
<script src="/sdk/dsh-app-sdk.js"></script>
<script src="/sdk/dsh-ui.js"></script>
```

## 1. 嵌入 iframe / Helper 悬浮窗 / 独立 `.app` 三态自动兼容

当 APP 以 `displayMode: "sidebar"` 或 `"both"` 在 DSH 侧栏主视图或 Helper 悬浮窗打开时，Host Bridge 通过路径携带令牌的 `/v1/apps/<appId>/t/<token>/ui/<entry>?embedded=1`（向后兼容 `/v1/apps/<appId>/ui/<entry>?token=...&embedded=1`）托管页面与相对子资源（CSS 字体 / ESM / Worker），并自动注入 `window.__DSH_APP_EMBED__`：

- **鉴权零配置**：`window.DSHApp` 自动识别 `window.__DSH_APP_EMBED__` 与路径 token，业务代码无需手动传 token 或配置端口。
- **文件系统自动桥接**：当原生 `window.dshNative` 不存在时，`DSHApp.system.*` 自动透明路由至 Host Bridge `/v1/system/*`，签名与返回值完全一致。
- **宿主题实时同步**：SDK 自动监听 `postMessage({ type: 'dsh-theme', theme: 'light' | 'dark' })`，实时更新 `document.documentElement.dataset.theme` 与 `colorScheme`。

## 2. 文件选择、目录遍历与安全读写 (`DSHApp.system.*`)

> **安全边界**：`readFile` / `writeFile` / `listDir` 默认放行 `<appDir>` 内任意相对路径（单文件读取支持最大 **50 MiB**，便于处理 PDF/Office 文档），以及经 `pickFile` / `saveFile` 由用户显式授权的文件或目录。

```ts
// 1. 选择本地文件或目录
const picked = await DSHApp.system.pickFile({
  title: '选择文档',
  multiple: true,
  allowedExtensions: ['md', 'txt', 'pdf'],
})
if (!picked.canceled && picked.paths.length > 0) {
  const file = await DSHApp.system.readFile({ path: picked.paths[0], encoding: 'utf8' })
  // 二进制（PDF/图片）使用 encoding: 'base64'
}

// 2. 导出并保存到用户指定路径
const saved = await DSHApp.system.saveFile({
  title: '导出结果',
  defaultName: 'report.docx',
  allowedExtensions: ['docx', 'md'],
})
if (!saved.canceled && saved.path) {
  await DSHApp.system.writeFile({ path: saved.path, content: base64Data, encoding: 'base64' })
  await DSHApp.system.revealInFinder(saved.path)
}

// 3. 在 <appDir> 或用户授权的外部工作区（如本地 Obsidian Vault）内完整管理文件与目录
await DSHApp.system.mkdir({ path: 'vault/projects' }) // 递归建目录
await DSHApp.system.writeFile({ path: 'vault/projects/demo.md', content: '# Demo\n', encoding: 'utf8' })
await DSHApp.system.renameFile({ from: 'vault/projects/demo.md', to: 'vault/projects/renamed.md' })
await DSHApp.system.deleteFile({ path: 'vault/projects/renamed.md', recursive: false }) // 严格禁止删除根目录/用户主目录/appDir
// listDir 默认自动过滤 `.obsidian`、`.trash` 等隐藏点文件/点目录；需要时可传 includeHidden: true
const listed = await DSHApp.system.listDir({ path: 'vault', recursive: true, includeHidden: false })
// listed.entries: Array<{ name, path, relativePath, isDirectory, size, mtimeMs }>

// 4. 用系统默认应用/浏览器打开 URL 或本地文件
await DSHApp.system.openExternal(saved.path)
```

轻量页也可直接用 `<dsh-file-picker accept=".md,.txt,.pdf" multiple></dsh-file-picker>`（加 `directories` 选目录），监听 `dsh-change` 后调用 `picker.readAll('utf8' | 'base64')`。

## 3. 免跨域网络代理 (`DSHApp.net.fetch`)

通过鉴权本地代理 `POST /v1/net/fetch` 免 CORS 拉取公开网页、arXiv 元数据与二进制 PDF（仅允许 `http://`/`https://`，Host 侧通过 DNS 与重定向校验严格屏蔽私网段、回环与云元数据 IP）：

```ts
const metaRes = await DSHApp.net.fetch('https://export.arxiv.org/api/query?id_list=2312.00752', {
  responseType: 'text',
  timeoutMs: 20_000,
})
const pdfRes = await DSHApp.net.fetch('https://arxiv.org/pdf/2312.00752.pdf', {
  responseType: 'base64',
  timeoutMs: 60_000,
})
```
返回：`{ ok, status, statusText, url, contentType, headers, body, byteLength }`。

## 4. 复用 `@deepseek-ai/dsh-app-ui` 与 `@changfenhuang/dsh-genui/embed`（推荐用于 React 应用）

- **`packages/dsh-app-ui`（`@deepseek-ai/dsh-app-ui`）**：遵循 `/uiux-design` 规范的通用 DSH APP UI 组件库（导出 `.`、`./styles.css` 与零构建浏览器包 `./browser` → `window.DSHAppUI`）：
  - **`ResizablePanel` / `ResizeHandle` / `useResizableWidth` / `clampWidth`**：可拖拽分栏原语（`side="left" | "right"`，`localStorage` 持久化宽度，1px 细线 + 8px 隐藏热区，双击重置，键盘无障碍，拖拽时覆盖全屏透明护盾防 `<iframe>`/`<canvas>` 抢占指针事件）。
  - **`AgentOutputView`**：统一支持 `mode="build"`（构建流/Timeline/Ask/审批）与 `mode="chat"`（多轮交互对话、内置「历史对话」抽屉切换与删除、上下文芯片栏、`renderMath` KaTeX 钩子、`renderVisualBlock` 支持 `kind: 'dsh-ui'` 钩子、`[p.N]`/`[[note]]` 可点击引用、可折叠工具轨迹与非劫持智能滚底）。
  - **`CompactChatDock`**：紧凑输入条 + 点击/按住双模 Helper 录音 `VoiceButton` + 平滑 `grid-template-rows` 展开回复/确认卡（适用于悬浮胶囊与速改底栏）。
  - **`QuickEditOverlay`**：跨模式（`position="fixed" | "absolute"`）圈选/箭头/画笔批注覆盖层 + `CompactChatDock` + 「跳过自动校验」开关。
  - **`MarkdownRich` / `TimelineView` / `VoiceButton`**（`MarkdownRich` 自动解析 ```` ```dsh-ui ```` 围栏块交由 `renderVisualBlock` 渲染；`VoiceButton` 优先调用零 TCC Helper 录音 `DSHApp.stt.recordStart/recordLevel/recordStop/recordCancel`）。
- **`@changfenhuang/dsh-genui/embed`（官方 GenUI 嵌入式渲染）**：导出 `GenuiBlock`、`ErrorBoundary`、`processGenuiSpec`、`setGenuiAssetBase`；启动时将 `setGenuiAssetBase` 指向 Bridge 托管的离线懒加载资源路径（`/v1/apps/<appId>/t/<token>/sdk/genui-assets/` 或 `/sdk/genui-assets/`，托管 `mermaid.js`、`echarts-core.js`、`echarts-full.js`、`three.js`、`maplibre.js`、`icons.js`、`standalone-runtime.js`），挂载到 `AgentOutputView` 的 `renderVisualBlock`（`kind === 'dsh-ui'`）即可在任意 APP 内零 CDN 离线渲染交互式图表、Mermaid 流程图与 3D 视图。

## 5. 零依赖内置 Web Components (`/sdk/dsh-ui.js`)

适合无 React 轻量工具页直接调用：
- `<dsh-voice-input compact></dsh-voice-input>`（默认双模按住/点按说话，优先走零 TCC Helper 录音）
- `<dsh-markdown id="reply-md"></dsh-markdown>`（XSS 安全渲染 + 代码块复制）
- `<dsh-titlebar title="标题" subtitle="说明"></dsh-titlebar>`（38px 紧凑一体栏对齐）
- `<dsh-empty-state>` 与 `DSHUI.toast('已保存', 'success')`
