# 通用生产级 UI/UX、新手首屏与交互工程规范 (`04-uiux-and-interaction-patterns.md`)

本规范提炼自 6 大内置应用与多轮真实 DSH Desktop 视觉/交互 QA 复盘，适用于**所有新建与迭代的 macOS APP**。

---

## 1. 新手友好的冷静首屏（Novice-First Calm First Screen）

1. **右侧 AI / 检查器抽屉默认收起**：首页、书架、项目中心、画布初始态**默认折叠右侧 AI 对话/属性抽屉**，只在顶栏放 1 个清晰入口图标按需展开，把呼吸感与焦点还给主内容。
2. **每视图严格 1 个实心主 CTA**：避免满屏蓝色实心按钮竞争注意力；次要操作一律用中性 ghost / muted 按钮或收入菜单。
3. **首页绝不放双竞争输入框**：不要在首页同时放「顶部大搜索框 + 中部大提问框 + 右侧对话框」三个输入入口；统一收敛为一个清晰主入口或向导卡。
4. **全面去工程黑话**：面向用户的按钮、空态与引导提示**禁止裸露内部术语**——把 `CUA` 写成「自动操作电脑」、`DAG` 写成「步骤流程」、`Playbook` 写成「配方/模板」、`/hf` 写成「发现新论文」、`#` 写成「引用内容」等自然语言标签。
5. **次级视图从首屏移出**：知识图谱、历史记录、设置面板等次级视图作为独立导航页或抽屉，不硬塞在首屏侧栏或底部造成拥挤；顶栏移除原始路径字符串、文件计数噪音与「已连接 DSH」状态条。

---

## 2. 统一 `44px` 单行顶栏与空间秩序

- **单行唯一 `44px` 顶栏**：遵循 `01-windows-and-frameless.md` 的单行融合顶栏（适配 `--dsh-host-right-inset` 与 `--dsh-safe-top-left` / `--dsh-safe-top-right`），**零双层/三层堆叠顶栏**；顶栏内所有控件 `white-space: nowrap; flex-shrink: 0`，在窄窗口（如 `760px`）下严禁折行或与右侧宿主速改按钮重叠。
- **用 `1px` 发丝分割线取代嵌套叠卡片**：避免「大灰卡包白卡再包小灰卡」的俄罗斯套娃边框；只在核心焦点区使用同心托盘（`.dsh-tray > .dsh-card`），列表与参数分区用轻柔 `1px solid var(--ui-border)` 分隔。
- **警惕列向 Flex 的幽灵留白 Bug**：在 `flex-direction: column` 容器内，对子元素写 `flex: 1 1 260px` 会把 `260px` 当成**最小高度**而非宽度，导致大段空白！列向固定/自然高度子块一律写 `flex: none`。

---

## 3. 表单控件、焦点环与图标硬约束

1. **零原生 `<select>`**：macOS WKWebView 里的原生 `<select>` 在深浅主题与窄浮窗中违和且无视令牌，**一律使用 `@deepseek-ai/dsh-app-ui` 的 `UiSelect`**（自带键盘导航与向上翻转防截断）。
2. **零内层输入框焦点环（仅外层 `:focus-within`）**：凡包裹在复合容器（搜索框、Composer、表单壳）内的 `<input>` / `<textarea>`，必须清除内层浏览器默认焦点环，只在**外层容器**用 `:focus-within` 画单一细描边：
   ```css
   input:focus, input:focus-visible,
   textarea:focus, textarea:focus-visible {
     outline: none;
     box-shadow: none;
   }
   .field-wrap:focus-within {
     border-color: var(--ui-accent);
     box-shadow: 0 0 0 2px var(--ui-accent-soft);
   }
   ```
3. **交互 chrome 禁止误选中文本**：按钮、Tab、顶栏、分割线手柄、开关与自定义下拉触发器统一加 `user-select: none; -webkit-user-select: none`。
4. **图标统一用 `lucide-react`**：
   - React 应用直接用 `lucide-react`（线条统一 `strokeWidth={1.75}`，尺寸 `14–18px`），**不要随手手写风格迥异的散装内联 SVG**；
   - 极少数确需自定义描边 SVG 时，**必须在 `<svg>` 上显式写 `fill="none"`**，避免浏览器默认 `fill: black` 把闭合路径涂成黑块！

---

## 4. 无上限可拖拽分栏与语义交互

- **侧栏与右侧 Agent 面板默认可拖拽调宽**：复用 `@deepseek-ai/dsh-app-ui` 的 `ResizablePanel`（默认左 `280px` / 右 `440px`，**不传硬编码窄 `maxWidth`**，由容器宽度减去 `minSiblingWidth` 动态限位），宽度持久化用 `scopedStorageKey(appId, 'panelWidth')`，`onResizeEnd` 联动中间画布重算自适应尺寸。
- **统一对话上下文（零「当前页/全局」Tab 割裂）**：主页自动全局上下文，进入具体对象自动带入该对象并支持拖拽/划词引用追加芯片；`AgentOutputView` 已内置划词 Quote-to-Chat 浮条。
- **双栏文档语义框选 & 浮条清场**：文档/双栏阅读优先提供一致的「框选 / 选择」双模式（默认框选做归一化坐标→语义块匹配，仅纯图形才附高分裁切图）；悬浮浮条在滚动 ≥ 8px、翻页、缩放或切模式时自动销毁。
- **防 macOS `AXPress` 误删铁律**：**严禁在 `<article role="button">` 或 `<button>` 内嵌套删除/重命名子按钮**！改为卡片内平级透明打开遮罩按钮（`z-index: 1`）+ 平级操作按钮组（`z-index: 2`）+ 破坏性操作二次确认。

---

## 5. 画布渲染稳健性与交付前真实宿主视觉 QA 清单

- **无闪烁双缓冲 & 独立焦点追踪**：多页缩放默认 `fit-width` 全局一致缩放 + 离屏双缓冲原子替换 + 过期渲染 token 取消；懒加载预取 Observer（带 `rootMargin`）与零边距可视中心页码追踪彻底解耦；双栏译文按栏宽合并自然段并做同栏无碰撞纵向排布，行内公式 KaTeX 渲染失败安全回退纯文本（绝不裸露红字错误）。
- **交付前必过 6 项视觉与交互自查**（切勿未经验证直接交付）：
  1. **浅色 + 深色双态检查**：同时验证 `prefers-color-scheme` 与 `:root[data-theme="dark"]` / `"light"`，确认文字对比度、边框与图标均无黑块/隐身。
  2. **单行顶栏与速改按钮避让**：在嵌入侧栏（带 `--dsh-host-right-inset`）与独立窗（`760px` 窄宽）下确认顶栏零折行、不遮挡右侧宿主图标。
  3. **抽屉收起态 & 展开态**：首屏右抽屉默认折叠；展开后拖拽边界流畅、无横向溢出、不压住 QuickEdit 区域。
  4. **表单与浮窗细节**：零原生 `<select>`、输入框无双层焦点环、浮窗无双重描边且每态有 `×` 与 `Esc`。
  5. **空态与加载态**：空数据态给出 1 个清晰的引导行动或示例体验，而非孤零零一行「暂无数据」。
  6. **交互防抖与持久化**：连点按钮幂等、刷新后 `<appDir>/data/*.json` 与 `DSHApp.settings` 正常恢复。
