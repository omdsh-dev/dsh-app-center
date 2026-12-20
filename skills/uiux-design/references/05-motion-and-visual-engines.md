# 05 · 生产动效体系与 12 个视觉/图形引擎选型指南

本手册适用于所有前端场景（应用微交互、官网动效、2D 白板/拓扑、矢量插画、3D 展示及程序化视频/GIF 导出），统一约束动效物理与 12 个主流引擎的选型边界。

---

## 1. 生产动效铁律（先于任何库）

1. **零弹簧过冲（No Bounce / No Overshoot）**：禁用橡皮筋弹跳（如 `cubic-bezier(0.34, 1.4, ...)` 或低阻尼 spring）；需要物理驱动时必须使用**临界阻尼（`bounce: 0`）**或纯减速曲线 `cubic-bezier(0.22, 1, 0.36, 1)`。
2. **只动合成层属性**：常规 DOM 动效只动 `opacity`、`transform`、`clip-path` 与 `grid-template-rows`（手风琴）；避免高频动画 `width/height/top/left/box-shadow`。
3. **时长预算**：
   - 微状态（hover / focus / 选中）：`100–120ms`
   - 控件与浮层（switch / dropdown / popover / dialog）：`160–200ms`
   - 折叠、布局重排与页面区块显现：`220–280ms`
   - 连续拖拽（分割线 / 节点 / 画布平移）：`0ms`（rAF 批处理）
4. **必须响应无障碍降级**：所有引擎启动前检测 `prefers-reduced-motion: reduce`，降级为瞬间切换或静态关键帧。

---

## 2. 12 个主流引擎选型决策矩阵

先回答「**动的对象是什么、交付形态是什么**」，优先选最轻量的原生/合适方案：

### 第一层：DOM / Web UI 交互动效

| 引擎 | 仓库 | 最佳场景 | 生产配置要点 |
|---|---|---|---|
| **原生 CSS** | 内置（首选） | 90% 按钮、Tab、折叠卡、抽屉、弹窗、官网轻显现 | 零依赖；统一消费 `--ui-dur-*` 与 `--ui-ease` |
| **Motion**（Framer Motion） | `motiondivision/motion` | React 列表重排（`layout`）、共享元素过渡（`layoutId`）、手势抽屉、卸载动画（`AnimatePresence`） | 覆盖默认弹簧为无过冲：`transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}` 或 `bounce: 0`；外层必包 `<MotionConfig reducedMotion="user">` |
| **Anime.js** | `juliangarnier/anime` | 框架无关的多元素错峰编排（stagger）、SVG 路径描边绘制、滚动/数值时间轴 | 适用 Vue/原生 HTML 或复杂 SVG 动效；统一用 `cubicBezier(0.22,1,0.36,1)`，卸载时必调用 `cancel()` |
| **Shifty** | `jeremyckahn/shifty` | 极轻量 TypeScript 数值补间（驱动自定义 Canvas / 图表 / 状态机插值） | 无 DOM 耦合、体积小，适合高精度自定义数值过渡 |
| **TweenJS** | `CreateJS/TweenJS` | 既有 CreateJS 生态或传统链式 Canvas 时间轴补间 | 新项目优先原生 CSS / Motion / Anime / Shifty；维护或对接 CreateJS 工程时选用 |

### 第二层：2D 交互画布、白板、编辑器与 GIF 导出

| 引擎 | 仓库 | 最佳场景 | 生产配置要点 |
|---|---|---|---|
| **Konva** | `konvajs/konva` | 高交互 2D Canvas：流程图/拓扑编辑器、白板、图形变换手柄（Transformer）、分层缓存、大节点数（≥50~1000+）缩放平移 | 必做 HiDPI `pixelRatio`；静态网格层 / 连线层 / 交互节点层分离减少重绘；监听主题切换重绘 |
| **Two.js** | `jonobr1/two.js` | 渲染器无关（SVG / Canvas2D / WebGL 无缝切换）的声明式 2D 矢量绘图与数据图形 | 当同一份几何代码需要兼顾 SVG 矢量导出与高帧率 Canvas/WebGL 渲染时选用 |
| **gifenc** | `mattdesl/gifenc` | 浏览器端高速将 Canvas 帧序列编码为轻量 GIF（动效预览、图表/拓扑回放一键导出分享） | `quantize` + `applyPalette` 控制色板（≤128/256 色）与帧率（15–24fps），放入 Web Worker 防阻塞主线程 |

### 第三层：矢量动效与 GPU 3D HTML 渲染

| 引擎 | 仓库 | 最佳场景 | 生产配置要点 |
|---|---|---|---|
| **Lottie Web** | `airbnb/lottie-web` | 设计师 After Effects 导出的品牌微图标、空态精细矢量插画、引导动效 | 优先 `svg` 渲染器；动态同步深浅色与 `--ui-accent`；不可见时 `pause()`，卸载时 `destroy()` |
| **Lume** | `lume/lume` | 声明式 HTML/Web Components 的 GPU 加速 3D 场景与 DOM-3D 混合展示（硬件/空间架构展示） | **严禁把 3D 倾斜滥用到普通卡片与表单**；仅限明确需要三维空间表达的独立展区，并提供 2D 降级方案 |

### 第四层：程序化视频、架构演进与数学动画

| 引擎 | 仓库 | 最佳场景 | 生产配置要点 |
|---|---|---|---|
| **Remotion** | `remotion-dev/skills` | 用 React 组件编写产品发布视频、数据汇报短片、自动化 MP4/WebM 渲染 | 帧驱动（`useCurrentFrame()` + `interpolate`），禁依赖 CSS `transition` 定时；直接复用 `--ui-*` 令牌保持品牌一致 |
| **Motion Canvas** | `motion-canvas/motion-canvas` | 工程代码/架构/算法流程可视化讲解视频（TS 生成器时间轴 + 实时编辑器） | 适合技术分享与系统链路演进演示，配色对齐 `--ui-bg-canvas` / `--ui-accent` / `--ui-series-*` |
| **Manim** | `ManimCommunity/manim` | Python 编写的数学公式、矩阵变换、几何与论文推导动画 | 渲染导出为受控 `<video>` 嵌入文档或交互式教学页，不替代常规交互 UI |

---

## 3. 快速选型路由

1. **常规按钮 / 开关 / Tab / 折叠 / 弹窗 / 官网轻显现** → **原生 CSS**
2. **React 列表重排 / 共享元素过渡 / 卸载动画** → **`motion`**（设 `bounce: 0` + `reducedMotion="user"`）
3. **非 React 复杂 SVG 编排 / 错峰序列** → **`anime.js`**（极轻数值插值用 **`shifty`**）
4. **节点数 <50 的交互拓扑/流程图** → **HTML 节点 + SVG 连线**（文字锐度与无障碍最佳）
5. **节点数 ≥50 或白板绘图/框选/缩放平移** → **`konva`**（多渲染器切换用 **`two.js`**）
6. **设计师 AE 精细矢量微动效** → **`lottie-web`**
7. **Canvas 动画前端直接导出 GIF** → **`gifenc`**（Worker 编码）
8. **明确需要 GPU 3D 展示区** → **`lume`**（限定独立展区）
9. **输出产品/技术/数学视频** → React 用 **`Remotion`**、代码架构讲解用 **`Motion Canvas`**、数学推导用 **`Manim`**

---

## 4. 跨引擎令牌同步与生命周期契约

Canvas、WebGL、Lottie、代码编辑器与终端无法自动继承 CSS 变量，必须遵循统一同步协议：
1. **运行时读取令牌**：封装 `readUiTokens()` 从 `getComputedStyle(document.documentElement)` 读取 `--ui-bg-base`、`--ui-ink-1`、`--ui-line-2`、`--ui-accent`、`--ui-series-1..6`。
2. **监听主题/主色变化**：通过 `MutationObserver` 监听 `<html>` 的 `data-theme` / `data-accent` 与 `prefers-color-scheme`，实时触发画布与图表重绘。
3. **严格资源回收**：组件卸载或 `document.hidden === true` 时暂停/销毁所有 `rAF`、动画实例、Konva Stage、Lottie 与 Lume 场景，杜绝后台耗电与内存泄漏。
