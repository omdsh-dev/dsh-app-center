# 全形态窗口、统一 44px 顶栏、悬浮窗防双重描边与热键配方 (`01-windows-and-frameless.md`)

DSH APP 支持 **DSH 侧栏嵌入主视图**、**统一 Helper 托管的全局悬浮窗/胶囊（`displayMode: "floating"` 或伴随浮窗）** 与 **零 TCC 独立 macOS `.app`（`dsh-app-shell`）** 三态协同。

---

## 1. 统一单行 `44px` 顶栏协议（零双层顶栏铁律）

无论是 DSH 侧栏嵌入模式还是独立 `.app` `hiddenInset` 窗口，应用主视图都**只渲染唯一一条 `44px` 顶栏（`.dsh-topbar`）**，绝不允许出现「宿主顶栏 + 应用自画顶栏」双层/三层堆叠：

- **React 应用推荐直接调用 `packages/dsh-app-ui` 的 `initUnifiedTopbar()`**：
  ```ts
  import { initUnifiedTopbar } from 'dsh-app-center-ui'

  // 自动完成：
  // 1) 读取 ?embedded=1&unifiedTopbar=1&topbarHeight=44&hostRightInset=<px>
  // 2) 监听宿主 postMessage({ type: 'dsh-embedded' | 'dsh-theme' }) 实时更新变量与主题
  // 3) 向父窗口发送 { type: 'dsh-topbar-ready', height: 44 } 开启单行融合模式
  initUnifiedTopbar({ height: 44 })
  ```
- **核心安全区 CSS 变量（主视图必配）**：
  - **侧栏嵌入融合态**（`:root[data-dsh-unified-topbar="1"]`）：
    - 顶栏高度 `--dsh-topbar-height: 44px`；
    - 顶栏右侧留出宿主悬浮按钮组宽度：`padding-right: calc(var(--dsh-host-right-inset, 0px) + 10px)`；左侧 `padding-left: 14px`。
  - **独立 macOS `.app` `hiddenInset` 态**（`:root[data-shell="hiddenInset"]`）：
    - `sdk/dsh-app-sdk.js` 自动注入安全边距变量：**`--dsh-safe-top-left: 78px`**（避让红绿灯）与 **`--dsh-safe-top-right: 48px`**（避让右上角速改按钮，仅在 `[data-quick-edit="1"]` 时生效）；
    - 顶栏加 `data-dsh-drag`（或 `-webkit-app-region: drag`），内部可点击按钮/输入框加 `data-dsh-no-drag`（`-webkit-app-region: no-drag`）。
- **弃用旧 `<dsh-titlebar>` 38px 独立条**：新建与改造工作台一律采用标准 `<header class="dsh-topbar">`（`44px`）。

---

## 2. 四种展示模式 (`displayMode`) 与形态决策表

在 `app.json`（v2）顶层声明 `displayMode` 与 `hasMainView`：

- **`"sidebar"`（主视图应用默认，`hasMainView: true`）**：动态注册 DSH 侧栏入口，以单行 `44px` 融合顶栏即开即用，`npm run build` 后即时生效；若配置了 `runtime.floating` / `runtime.hotkeys`，**无需打包独立 `.app` 即可直接唤起 Helper 桌面悬浮窗**。
- **`"floating"`（纯悬浮工具首选，`hasMainView: false`）**：专为截图工具（如「智能截图」）、灵动执行监控条（如「执行悬浮窗」）、Spotlight 胶囊等轻交互工具设计，不占 DSH 左侧栏，按全局快捷键或从 APP 中心秒开 Helper 非抢焦悬浮窗。
- **`"app"`**：打包为独立 `~/Applications/<Name>.app`（零 TCC），适用于纯菜单栏托盘或桌面贴壁纸小组件（`hasMainView: false`）或只需独立窗口的应用。
- **`"both"`（`hasMainView: true`）**：同时提供 DSH 侧栏主视图与独立 `.app`。

| 形态 | 典型场景 | 默认 `displayMode` | 推荐尺寸 | 核心 `app.json` 组合 |
| :--- | :--- | :--- | :--- | :--- |
| **A. 标准工作台** | 知识库、论文阅读、流程编排、演练台 | `sidebar` (`hasMainView: true`) | `980×680`（最小 `680×480`） | `titleBarStyle: "hiddenInset"` + 统一 `44px` `.dsh-topbar` |
| **B. 侧栏工作台 + Helper 悬浮胶囊** | 平时热键呼出速记/提词/接管条，整理回看走侧栏 | `sidebar` 或 `both` (`hasMainView: true`) | 主窗 `1120×740` + 浮窗 `360–420px` | `runtime.floating` + `runtime.hotkeys` |
| **C. 纯悬浮工具 / 胶囊** | 智能截图、执行悬浮窗、随口快问 | **`floating`** (`hasMainView: false`) | 收起 `360×44` ~ `420×68` → 展开自适应 | `runtime.floating` + `runtime.hotkeys`（可选 `preCapture`） |
| **D. 菜单栏贴边 Popover** | 待办快览、番茄钟、汇率词典 | `app` (`hasMainView: false`) | `320×380` ~ `360×440` | `tray: { enabled: true, popover: true }` + `floating` (`hideOnBlur: true`) |
| **E. 桌面常驻小组件 / 迷你 HUD** | 倒计时、桌面便签、日程卡 | `app` (`hasMainView: false`) | `240×72` 或 `280×220` | `titleBarStyle: "frameless"` + `windowLevel: "desktop" \| "floating"` |
| **F. 紧凑工具窗** | 图片压缩、格式转换、正则测试 | `sidebar` (`hasMainView: true`) | `460×340` ~ `560×420` | `titleBarStyle: "hiddenInset"` + 统一 `44px` 顶栏 |

---

## 3. 悬浮窗防双重描边、越界裁剪与退出铁律（生产血泪教训）

Helper 原生层（`AppCenterHelper.swift` `FloatingContainerView`）**已经**为悬浮窗绘制了 `10px` 圆角裁切与原生系统投影。因此浮窗前端 HTML/CSS **必须**遵守以下 5 条硬规则：

1. **零双重描边 / 零双重阴影**：
   - `<html>`、`<body>` 加 `class="dsh-transparent"`，`margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden`。
   - 浮窗最外层容器**必须填满 `100% × 100%`**，样式设为：
     ```css
     .floating-root {
       width: 100%;
       height: 100%;
       border-radius: 10px;
       border: 0;
       box-shadow: none;
       background: var(--ui-surface);
       overflow: hidden;
     }
     ```
   - **严禁**在外层再加 `margin`/`padding` 露出透明边，也**严禁**套 `border-radius: 999px` 胶囊内边框形成「方圆角套胶囊」双框割裂！
2. **每一个视觉状态都必须有 `×` 关闭与 `Esc` 退出**：无论是紧凑收起态、加载态、结果态还是报错态，都要提供显式 `×` 关闭按钮（或 hover 显示）并监听 `Escape` 调用 `window.dshFloating?.close()` / `DSHApp.floating.hide()`。
3. **弹窗/菜单严格视口内裁剪 + 自动向上翻转**：浮窗高度通常只有 `44–360px`，下拉菜单必须使用 `position: fixed` + 边界夹紧与近底自动向上翻转（直接复用 `UiSelect`，它已内置 `computeUiSelectMenuPosition`；自定义浮层参考 `packages/apps/dsh-app-live-island/app/src/components/InBoundsPickers.tsx`）。
4. **严禁把 `ModelSelectorPopover` 硬塞进 `360px` 单行紧凑条**：`360×44`~`360×64` 的紧凑悬浮条只留 1 个核心输入 + 语音/提交 + `×`；模型切换或复杂选项只在展开态（宽度 ≥ `400px`、高度 ≥ `260px`）中呈现。
5. **原生拖动与文件拖放**：给标题栏/空白区加 `data-dsh-drag`（或调 `window.dshFloating?.startDrag?.()`），交互按钮加 `data-dsh-no-drag`；监听原生文件拖入用 `window.dshFloating?.onFilesDropped?.(paths => ...)`；平滑改尺寸用 `window.dshFloating?.resize(w, h)`。

---

## 4. 集中式全局快捷键与声明式 `preCapture` 零闪屏截屏

在 `app.json` 的 `runtime.hotkeys` 声明默认快捷键，由 APP 中心集中管理（自动冲突检测、用户可改键/停用/恢复默认，由常驻 Helper 监听 Carbon 热键）：

```json
"hotkeys": [
  {
    "id": "snap-region",
    "shortcut": "Alt+Shift+S",
    "action": "toggle-floating",
    "label": "区域智能截图",
    "preCapture": "region"
  },
  {
    "id": "snap-screen",
    "shortcut": "Alt+Shift+A",
    "action": "toggle-floating",
    "label": "全屏智能截图",
    "preCapture": "screen"
  }
]
```

- **`preCapture?: 'region' | 'screen'`**：声明后，按下快捷键时 Helper 会**先静默完成系统区域框选或全屏截屏，再把截图结果带入并按比例打开浮窗**，彻底杜绝「先闪出浮窗挡住目标画面再截屏」的体验瑕疵。
- 应用内监听热键触发：`DSHApp.hotkey.onTrigger(({ id, action, shortcut }) => ...)`（在侧栏 iframe、悬浮窗与独立 `.app` 中统一可用）。
- 菜单栏纯图标常识：绝不把应用名塞进 `tray.title`（仅允许倒计时/网速等实时短数值）。
