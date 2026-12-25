# 通用生产级 UI/UX 与交互工程规范 (`04-uiux-and-interaction-patterns.md`)

本规范沉淀自 DSH App Center 真实 macOS 桌面应用打磨与 GUI 自动化验证经验，适用于**所有新建与迭代的桌面 APP**（不绑定具体业务领域）。编写界面与交互逻辑前，逐条对齐以下六大工程标准。

---

## 1. 清爽信息架构与「主页」收敛

- **拒绝顶部多排 Tab 与窄侧栏塞满控件**：
  - 严禁在顶部堆砌多排模式 Tab（如「管理 / 写作 / 导出」强拆页），也严禁把复杂 URL/文本表单、臃肿标签云或迷你图谱硬塞进 200–250px 的窄左侧栏。
  - **左侧栏保持极简**：顶部「主页」主导航 + 轻量搜索框 + 干净的可折叠目录/对象树 + 底部轻量新建操作（如 `+ 新建` / `+ 文件夹`）。
  - **一体化「主页」枢纽**：将全局统一输入/文件拖入中心、全局概览视图（关系图谱 / 卡片书架 / 仪表盘）收敛到整页「主页」中，打开即有呼吸感与明确行动入口。
- **单行克制顶栏（`34–40px`）**：
  - 顶栏高度严格控制在 `34–40px` 单行，内部按钮与统计数值加 `white-space: nowrap; flex-shrink: 0`，**零折行、零截断、零冗余文字状态胶囊**。
  - 优先使用纯图标 ghost 按钮（附清晰 tooltip）与克制的分段控件（segmented control），每个区域只保留 **1 个主强调 CTA**。

---

## 2. 默认可拖动侧边栏与 Agent 输出区

- **凡有默认侧边栏或右侧 Agent 输出区，必须支持水平拖拽调宽**：
  - 优先直接复用 `@deepseek-ai/dsh-app-ui` 导出的 `ResizablePanel`、`ResizeHandle` 与 `useResizableWidth`：
    ```tsx
    import { ResizablePanel } from '@deepseek-ai/dsh-app-ui'

    <ResizablePanel
      side="right"
      defaultWidth={380}
      minWidth={290}
      maxWidth={680}
      storageKey="my-app.right-width"
      onResizeEnd={() => canvasController?.fitWidth()}
    >
      {/* AgentOutputView 或右侧面板 */}
    </ResizablePanel>
    ```
  - 自带特性：`1px` 发丝线 + `8px` 不可见热区（`cursor: col-resize`）、`localStorage` 自动记忆宽度、双击分割线复位默认值、键盘无障碍（`role="separator"`）、拖拽瞬间覆盖全屏透明护盾（`z-index: 9999`）防止 `<iframe>` / `<canvas>` / PDF 层吞噬指针事件。
  - **画布联动**：拖动结束（`onResizeEnd`）或面板折叠/展开时，务必通知中间自适应画布/文档视图重新计算 `fitWidth()` 布局。

---

## 3. 统一对话上下文与零割裂作用域

- **严禁在右侧 Agent 面板强行做「当前页 / 全局」双 Tab 割裂**：
  - 停留在「主页」时，右侧 Agent 自动进入全局上下文（如 `scopeKey: "workspace:global"`）。
  - 进入具体文档/对象时，右侧 Agent 自动将该对象纳入当前上下文，并允许用户通过**拖拽左侧条目**或**划选正文浮条「丢给右侧 AI」**追加精确上下文芯片（Context Chips），同时依然保持全库检索能力——无需用户手动切 Tab。
- **严格两层 AI 与历史分流**：
  - **多轮交互对话与工具型 Agent 任务**：统一复用 `AgentOutputView`（`mode="chat"`）+ 隐藏标签 DSH 会话（`DSHApp.agent.{createSession,listSessions,getSessionMessages,updateSession,deleteSession}`，`hidden: true` + `scopeKey`），自带统一「历史对话」抽屉与持久化，不污染 DSH 主对话侧栏；交互式图表/流程图/3D 视图接入 `@changfenhuang/dsh-genui/embed`（`GenuiBlock` + ```` ```dsh-ui ````，资产基址指向 Bridge `/sdk/genui-assets/`）。
  - **无状态加工任务**（翻译、自动摘要、自动打标、意图分类、单次结构化提取）：**严格调用 `DSHApp.llm.complete` / `DSHApp.llm.stream`**（默认 `role: 'auxiliary'` / `'primary'`），**零会话创建，严禁降级 `createSession`**。

---

## 4. 语义交互、浮条生命周期与防误触铁律

- **文档 / 双栏 / 画布类 AI 交互优先提供「框选 / 选择」双模式（默认 `框选`）**：
  - 双栏对照界面中，两种模式都必须同时在**左栏与右栏**一致工作。
  - **语义匹配优先于无脑截图**：框选矩形统一转换为归一化坐标 `(x, y, w, h)`，自动匹配相交的语义块（段落、表格、公式、图注等）并在**双栏同步高亮**，直接提取结构化原文/译文/LaTeX 作为上下文芯片注入右侧对话；**仅当选区覆盖无文本表示的纯图形区域时**，才附带高分裁切图。
- **悬浮操作浮条（Popover）生命周期严格清场**：
  - 所有选区/框选悬浮操作条必须在**容器滚动（如位移 ≥ 8px）、翻页跳转、缩放变化、模式切换、面板显隐或窗口 Resize** 时自动销毁，严禁残留漂浮遮挡无关正文或页眉。
- **可访问性与防误删铁律（macOS `AXPress` 必避坑）**：
  - **严禁在 `<article role="button">` 或 `<button>` 内嵌套删除、标签、重命名等子 `<button>`！** macOS 辅助功能（`AXPress`）与部分屏幕阅读器会误触容器内第一个子按钮，导致点击卡片直接触发误删。
  - **标准平级遮罩模式**：
    ```tsx
    <article className="item-card" style={{ position: 'relative' }}>
      {/* 平级透明打开按钮覆盖整卡（z-index: 1） */}
      <button type="button" className="card-open-hit" aria-label={`打开 ${item.title}`} onClick={() => openItem(item.id)} />
      {/* 展示内容（pointer-events: none 或位于 hit 之上不拦截） */}
      <div className="card-body">...</div>
      {/* 平级次级操作按钮（z-index: 2，置于最上层独立点击） */}
      <div className="card-actions" style={{ position: 'relative', zIndex: 2 }}>
        <button type="button" onClick={() => requestDelete(item.id)}>删除</button>
      </div>
    </article>
    ```
  - 所有破坏性删除操作必须提供**二次确认（或内联确认状态）或可撤销提示**。

---

## 5. 画布 / 文档渲染的感知性能与排版稳健性

- **全文档统一缩放（默认 `fit-width` 适应页宽）**：
  - 缩放比例统一作用于**全部页面槽位**（同步更新所有页面容器尺寸），不要设武断的 `860px` 单栏硬上限，也绝不做单页割裂缩放。
  - **无闪烁双缓冲重绘**：缩放或切屏重绘高分 `<canvas>` 时，先在离屏/新 canvas 完成绘制再一次性原子替换，并取消过期未完成的渲染任务（render token / `cancel()`），彻底杜绝白屏闪烁与错帧覆盖。
- **预取与当前焦点追踪彻底解耦**：
  - 懒加载预取使用带较大 `rootMargin`（如 `500px`）的 `IntersectionObserver`；**当前页码 / 焦点指示器严禁复用预取 Observer**，必须使用 `requestAnimationFrame` 节流的零边距可视交集高度（同高度按距视口中心最近裁决）计算，防止页码超前漂移。
- **双栏 / 覆盖式排版防错乱与防重叠**：
  - 先按真实栏宽合并属于同一自然段的折行文本块，避免窄碎片导致一句话被硬折成两行。
  - 放置译文块后执行**同栏无碰撞纵向排布**（译文高于原文框时顺延下方块并同步撑开容器 `minHeight`），杜绝文字压表格/压公式。
  - **复杂表格与大型展示公式稳健策略**：PDF 文本提取易损的复杂表格与多行公式优先保留**高分原样视觉裁切** + 翻译标题/条件说明词（如 `where`→`其中`、`subject to`→`约束条件为`）；行内公式经 KaTeX 渲染时必须校验无解析错误并准备纯文本安全回退，**绝不在界面裸露红字解析报错**。

---

## 6. 桌面原生交互与 `/uiux-design` 视觉底线

- **零 TCC 权限收敛与写入前确认**：
  - 麦克风录音（`DSHApp.stt.record*`）、全局快捷键（`runtime.hotkeys`）与非抢焦置顶悬浮窗（`DSHApp.floating.*`）统一走单一常驻 `DSH App Center Helper.app`，用户 `.app` 永不声明 `NSMicrophoneUsageDescription`。
  - 悬浮胶囊优先复用 `CompactChatDock`；当 AI 自动意图分类触发写入/入库/修改本地文件类动作时，必须先展开轻量预览并**请用户显式确认或一键纠正**（如「确认入库 / 改作问答 / 取消」），绝不静默落盘。
- **`/uiux-design` 视觉基线**：
  - 中性冷瓷灰/石墨灰表面层级、同心双托盘结构、去线框堆砌（取消无意义的多重 1px 嵌套灰框与重复标签胶囊）。
  - 严禁左侧彩色高亮竖条（`border-left` / `::before` 彩条）、严禁弹簧回弹过冲（统一 `cubic-bezier(0.22, 1, 0.36, 1)`，尊重 `prefers-reduced-motion`）。
  - 明暗双态同时适配 `prefers-color-scheme` 与 `:root[data-theme="dark"]`；正文 `13.5px/20px`、数字/页码/缩放/计时一律 `tabular-nums`。
