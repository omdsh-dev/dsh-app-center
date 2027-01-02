# 03 · 通用组件库与实现约定

每个交互语义在项目内只保留**唯一一份实现**。缺件先补组件层，禁止页面手写第二份按钮、输入框、列表行或弹窗。所有组件消费 `assets/tokens.css` 中的 `--ui-*` 语义变量。

---

## 0. 代码落地范式（框架无关令牌 + 跨栈映射）

- **唯一真相源**：CSS 变量 `--ui-*` 与 `data-theme` / `data-accent` / `data-density` 完全框架无关。
- **React / TypeScript 推荐范式**：复杂交互组件（ToolCallCard、DecisionInbox、CommandPalette、TreeView）推荐**单文件自包含 `.tsx`**——组件内以局部变量消费 `--ui-*` 回落值，无重型样式框架强绑定，易于跨项目复用。
- **Tailwind CSS / shadcn 映射**：在 `@theme` 或配置中将语义色、边框与圆角指向 `--ui-*`；shadcn 组件去掉多余默认厚阴影与缩放弹跳，对齐 `32px` 控件高度与 `6px/10px/12px` 圆角阶梯。
- **原生 HTML / Vue / Svelte**：直接复用 `.ui-*` 类名与 `data-*` / `aria-*` 契约。

---

## 1. 基础动作与表单控件

### ActionButton / IconButton
- 变体：`primary`（实心 `--ui-accent-solid`，一屏 ≤1–2）/ `secondary`（轻量中性面 + 细边，窄侧栏底部主操作首选，避免满宽亮蓝条喧宾夺主）/ `ghost` / `danger` / `danger-ghost`。
- 尺寸：默认 `32px`；紧凑 `sm` `26–28px` / `xs` `24px`；官网/登录主 CTA `lg` `40px`。
- 动效：`140ms cubic-bezier(0.2, 0, 0, 1)` 切背景与边色，按压极轻反馈 `scale(0.985)`，**不做弹性过冲**；文案动词开头、≤4 字，禁用「确定/提交」。
- 加载态：保持按钮原宽不抖动，置入极静加载器并置 `aria-busy="true"` 阻止重复点击。
- **IconButton**：`32×32`（紧凑 `26×26`），必须提供 `aria-label` 与 `title`。

### TextInput / TextArea / NumberInput / SearchField
- 高 `32px`（展示/认证页 `38–40px`），`1px solid var(--ui-line-2)`，`6px` 圆角，placeholder 用 `--ui-ink-4`。
- `focus`：`border-color: var(--ui-accent)` + `0 0 0 2px var(--ui-accent-soft)`；错误态 `aria-invalid="true"` 配 `--ui-danger` 与下方修改指引。
- `NumberInput` 右对齐 + `tabular-nums`；`SearchField` 带 `150ms` 防抖、清空键、结果计数（`N / M`）与 `⌘K`/`/` 聚焦。

### Checkbox / ToggleSwitch / SegmentedControl
- **Checkbox**：`14×14`，命中区扩至 ≥32px（移动端 ≥44px）。
- **ToggleSwitch**：`32×18`，滑块 `14px`，位移动画 `180ms cubic-bezier(0.22, 1, 0.36, 1)`（**无回弹**）。
- **SegmentedControl**：`--ui-bg-subtle` 凹陷轨道（`padding: 2px`，细发丝外框）+ 选中 `--ui-bg-base` 抬升胶囊（`--ui-shadow-xs`），**严禁出现不协调的粗黑边或裸露按钮边框**，用于 2~4 个高频切换。

---

## 2. 导航、选择与层级容器

### Tabs / SelectMenu / DropdownMenu
- **Tabs**：共享底部 `1px solid var(--ui-line-1)`，激活项文字 `--ui-ink-1` + 贴底 `2px` `--ui-accent` 下划线；支持 `←`/`→`/`Home`/`End`。
- **SelectMenu / DropdownMenu**：`10px` 圆角、`--ui-shadow-popover`；选项高 `32px`（紧凑 `28px`），**选中态使用纯圆角底色 `--ui-bg-selected` + 字重 500（严禁左侧彩条）**；超 20 项内置搜索。

### TreeView / ListRow
- 行高 `32px`（紧凑 `28px`），每级缩进 `16–18px`（上限 45% 宽度），可配 `1px` 淡缩进引导线。
- **选中态**：`border-radius: 6px; background: var(--ui-bg-selected); color: var(--ui-ink-1); font-weight: 500;`——**绝不加左侧高亮竖条**。

### Accordion / Collapsible（无跳动折叠）
```css
.ui-collapse { display: grid; grid-template-rows: 0fr; transition: grid-template-rows var(--ui-dur-collapse) var(--ui-ease); }
.ui-collapse[data-open="true"] { grid-template-rows: 1fr; }
.ui-collapse > div { min-height: 0; overflow: hidden; }
```
折叠不销毁子树；头部 `<button aria-expanded>` 与右侧操作按钮为兄弟节点，禁止按钮嵌套。

### Surface Card、推荐列表（List vs Card）与双层托盘卡片（Tray Card）
- 普通卡片：`--ui-bg-base` + `10–12px` 圆角 + `--ui-shadow-card`。
- **推荐/提示项双形态纪律**：
  - **窄侧栏（≤420px）**：采用无框透明列表态（`UiRecommendationGrid variant="list"`），用发丝分割线隔开，左侧柔和色调圆点/微图标 + 单行中等字重标题 + 可选轻柔行内分类 + 1–2 行次级描述 + 悬停淡显单箭头 `→`；**严禁在列表上方放冗长灰框说明盒，严禁堆叠「分类胶囊 + `↗` + 底部 CTA」三重冗余装饰**。
  - **宽画布网格**：采用编辑卡片态（`variant="card"`），悬停轻柔提亮（`150ms`），最多 1 个轻柔分类标签；已有底部 `actionLabel` 时不再重复显示右上角 `↗` 箭头。
  - **单行区块头**：推荐区块标题行严格 `flex-wrap: nowrap`，左侧标题截断省略，右侧 ghost `换一批` 按钮绝不折行到第二行。
- 重点分组/审批/输入盒托盘卡：外层 `--ui-bg-subtle` + `padding: 4px` + 同心外圆角（`内圆角 + 4px`）；内层 `--ui-bg-base` + `--ui-shadow-card`。

---

## 3. 通用复合组件（跨行业高频必备）

### Command Palette（`⌘K` 全局命令面板）
- 居中弹窗宽 `540–600px`，顶部无边框搜索框 + 分组动作/跳转列表 + 底部快捷键提示条（`↑↓ 选择 · ↵ 执行 · Esc 关闭`）。
- 选中行使用圆角中性填充（`--ui-bg-selected`），支持最近使用记录与空结果回退建议。

### File Uploader & Dropzone（文件上传与拖拽区）
- 默认态：`--ui-bg-subtle` 底 + `1px dashed var(--ui-line-3)`（仅上传区允许虚线语义）+ 支持点击选择与文件拖入。
- 拖入悬停态：整圈切为 `1.5px solid var(--ui-accent)` + `--ui-accent-soft` 轻底。
- 上传列表：显示文件名、大小（`tabular-nums`）、线性进度条（`3px`）、单文件取消/重试与明确失败原因（如格式不符/超限）。

### Media Container & Prose / Markdown（媒体与长文渲染）
- **媒体防抖动**：所有图片/视频容器必须声明 `aspect-ratio`（如 `16/9`、`4/3`、`1/1`），加载中显示同尺寸中性骨架，图片用 `object-fit: cover` 且加 `loading="lazy"`（首屏 Hero 图除外）。
- **Markdown / Prose**：容器限宽 `65–72ch`，正文 `15.5px/26px`；代码块右上角内置一键复制（复制后 1.5s 变对勾）；宽表格外包 `overflow-x: auto` 防止撑破移动端视口；引用块用轻底或细框，不画粗亮彩竖条。

### Stepper / Wizard & Auth Form（向导与认证表单）
- **多步骤向导**：顶部线性步骤条显示「当前步 / 总步数」与可点击回退的已完成步；每步独立校验，支持草稿留存。
- **登录/注册表单**：单列居中（`max-width: 380px`），输入框与主按钮高 `38–40px`，密码框提供显示切换，OAuth 与邮箱表单用清晰分割线隔开，错误态就地提示。

### Data Table / FactList / ChoiceCard / 状态指示器
- **Data Table**：表头 `--ui-bg-subtle`，数值列右对齐 + `tabular-nums`，支持搜索计数、排序、多选批量栏；>200 行强制虚拟化。
- **FactList**：详情/检查器键值行，空值不渲染占位行。
- **ChoiceCard**：2~3 个互斥对比项，选中用整圈 `1px var(--ui-accent)` + `--ui-accent-soft` 底。
- **StatusBadge / StatusDot / QuietSpinner**：状态徽标 `20px` 高；`StatusDot` `6px` 无闪烁发光；`QuietSpinner` 12 射线微旋（`960ms linear`）完成后平滑切为描边对勾。
- **EmptyState / ErrorBlock**：空态区分「无数据」与「无匹配」；错误态给「人话原因 + 重试 + 可折叠详情」。

---

## 组件自检

- [ ] 全站零左侧彩色高亮竖条、零弹簧回弹
- [ ] `hover / focus-visible / active / disabled` 齐全，图标按钮全带 `aria-label`
- [ ] 媒体必带 `aspect-ratio` 防 CLS，按钮加载态等宽防连点
- [ ] 所有数值 `tabular-nums`，触屏命中区 ≥44px
