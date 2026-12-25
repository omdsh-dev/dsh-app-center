# macOS 全形态窗口、Helper 悬浮胶囊、全局快捷键与展示模式配方 (`01-windows-and-frameless.md`)

DSH APP 支持 **DSH 侧栏嵌入主视图**、**统一 Helper 托管的全局悬浮胶囊/浮窗** 与 **独立 macOS 原生外壳 `dsh-app-shell`（Swift/AppKit + WKWebView）** 三者无缝协同。

---

## 0. 三种展示模式 (`displayMode`)、Helper 悬浮窗与全局快捷键

在 `app.json`（v2）顶层声明：

- `displayMode`: `"sidebar" | "app" | "both"`
  - **`"sidebar"`（主视图应用默认）**：应用动态注册为 DSH 左侧栏入口，点击即在 DSH 主区（融合式 34px 极简顶栏 + 全幅 iframe，由 Bridge `/v1/apps/<appId>/t/<token>/ui/*` 路径鉴权托管）即时打开；`npm run build` 后立即生效，**无需等待 `.app` 打包**。若声明了 `runtime.floating` 或 `runtime.hotkeys`，**即使仅在 `sidebar` 模式下也能通过顶栏图标或全局快捷键直接唤起由 `DSH App Center Helper.app` 托管的桌面悬浮胶囊！**
  - **`"app"`**：打包为独立 `~/Applications/<Name>.app`（零 TCC 权限声明，不重复弹窗），支持独立窗口、菜单栏托盘与桌面小组件；无主视图的纯托盘/纯小组件应用（`hasMainView: false`）固定使用此模式。
  - **`"both"`**：同时拥有 DSH 侧栏快捷主视图与独立 `.app`。
- `hasMainView`: `boolean`（默认按 `runtime` 推导：有常规主窗入口为 `true`，纯托盘/纯悬浮为 `false`）。
- **统一全局快捷键（由 Helper 集中托管）**：
  - 在 `app.json` 的 `runtime.hotkeys` 声明默认快捷键，例如：
    ```json
    "hotkeys": [
      { "id": "suiji-capsule", "shortcut": "Alt+Space", "action": "toggle-floating", "label": "呼出悬浮窗" }
    ]
    ```
  - 安装/启动时自动注册到 APP 中心集中快捷键表（支持用户在设置中心/应用详情页随时改键、启用禁用与冲突检测），原生侧由唯一常驻 `DSH App Center Helper.app` 统一监听 Carbon 热键并经 Bridge WS 广播到 `DSHApp.hotkey.onTrigger`（侧栏 iframe 与独立窗口均能接收）。
- **明暗主题双态适配**：在 CSS 中同时支持 `@media (prefers-color-scheme: dark)` 与 `:root[data-theme="dark"]`（SDK 自动同步宿主 `{ type: 'dsh-theme', theme }` `postMessage`）。

---

## 1. APP 形态速查决策表

| 形态 | 典型场景 | 默认 `displayMode` | 推荐尺寸 | 核心 `app.json` 组合 |
| :--- | :--- | :--- | :--- | :--- |
| **A. 标准生产力工作台** | 知识库、论文阅读、笔记、AI 助手主窗 | `sidebar`（`hasMainView: true`） | `980×680`（最小 `680×480`） | `titleBarStyle: "hiddenInset"`（独立窗原生 38px 紧凑一体栏） |
| **B. 侧栏工作台 + Helper 悬浮胶囊（推荐双态）** | 平时 `Alt+Space` 呼出桌面悬浮胶囊速记/拖入文件/语音问答，整理回顾时在 DSH 侧栏打开主视图 | `sidebar` 或 `both`（`hasMainView: true`） | 主窗 `1120×740` + 胶囊 `400×64` | `runtime.floating: { enabled: true, entry: "ui/floating.html", width: 400, height: 64, mode: "capsule", alwaysOnTop: true }` + `runtime.hotkeys` |
| **C. 纯悬浮胶囊 / Spotlight 命令条** | 随口一问、快译、剪贴板速查、快速记一条 | `app`（`hasMainView: false`） | 收起 `420×64` → 展开 `420×340` | `floating` (`mode: "capsule"`, `alwaysOnTop: true`) + `hotkeys` + `window.dshFloating.resize` |
| **D. 菜单栏贴边 Popover 弹层** | 待办快览、番茄钟、汇率/词典、系统监控 | `app`（`hasMainView: false`） | `320×380` ~ `360×440` | `window.showOnLaunch: false` + `tray: { enabled: true, popover: true }` + `floating: { titleBarStyle: "frameless", vibrancy: "popover", cornerRadius: 14, hideOnBlur: true }` |
| **E. 桌面常驻小组件 / 迷你 HUD 浮标** | 倒计时胶囊、录音波形条、桌面便签、日程卡片 | `app`（`hasMainView: false`） | `240×72`（条状）或 `280×220`（卡片） | `titleBarStyle: "frameless"` + `transparent: true` + `vibrancy: "hud"` + `windowLevel: "desktop"`（贴桌）或 `"floating"`（置顶） |
| **F. 无边框紧凑工具窗** | 图片压缩、格式转换、正则测试、颜色吸管 | `sidebar`（`hasMainView: true`） | `460×340` ~ `560×420` | `titleBarStyle: "frameless"` + `vibrancy: "popover"` + `cornerRadius: 14` |

---

## 2. Helper 托管悬浮胶囊（`DSHApp.floating.*` + `window.dshFloating`）

Helper（`dsh-app-helper`）提供非抢焦透明无边框 `FloatingNSPanel` + `DragAwareWKWebView`，原生支持：
- **从主应用或任意处控制**：
  ```ts
  await DSHApp.floating.open({ mode: 'capsule', width: 400, height: 64 })
  await DSHApp.floating.toggle()
  await DSHApp.floating.resize(400, 340, { animate: true })
  await DSHApp.floating.close()
  ```
- **悬浮页面内自动注入 `window.dshFloating`**：
  ```ts
  // 动态平滑伸缩（顶部居中/左上锚定）
  window.dshFloating?.resize(400, 320)
  // 拖动胶囊（或使用 CSS -webkit-app-region: drag）
  window.dshFloating?.startDrag?.()
  // 监听原生文件拖入（同时兼容 HTML5 drop 事件）
  const off = window.dshFloating?.onFilesDropped?.((paths) => {
    console.log('原生拖入文件路径:', paths)
  })
  // 按 Esc 立即收起
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') window.dshFloating?.close()
  })
  ```

---

## 3. `runtime.window` / `runtime.floating` / `runtime.tray` / `runtime.hotkeys` 完整字段

```json
{
  "displayMode": "sidebar",
  "hasMainView": true,
  "runtime": {
    "type": "native-shell",
    "entry": "ui/index.html",
    "window": {
      "width": 980,
      "height": 680,
      "minWidth": 680,
      "minHeight": 480,
      "resizable": true,
      "showOnLaunch": true,
      "hideOnClose": false,
      "title": "应用名",
      "titleBarStyle": "hiddenInset",
      "quickEdit": true
    },
    "floating": {
      "enabled": true,
      "entry": "ui/floating.html",
      "mode": "capsule",
      "width": 400,
      "height": 64,
      "alwaysOnTop": true,
      "windowLevel": "floating",
      "nonActivating": true,
      "hideOnBlur": false,
      "titleBarStyle": "frameless",
      "transparent": true,
      "vibrancy": "hud",
      "cornerRadius": 16,
      "shadow": true,
      "movableByBackground": true
    },
    "tray": {
      "enabled": false,
      "icon": "tray-template.png",
      "tooltip": "应用名",
      "hideOnClose": true,
      "popover": false
    },
    "hotkeys": [
      { "id": "my-app-capsule", "shortcut": "Alt+Space", "action": "toggle-floating", "label": "呼出悬浮窗" }
    ]
  }
}
```

- `titleBarStyle`：`"hiddenInset"`（独立主窗推荐 38px 紧凑一体栏，注入 `--dsh-titlebar-height: 38px`）、`"default"`（传统 28px）、`"frameless"`（完全无边框）。
- `windowLevel`：`"normal"` | `"floating"`（全桌面置顶） | `"desktop"`（贴壁纸/桌面图标之上、常规窗口之下）。
- `vibrancy`：`"none" | "hud" | "popover" | "sidebar" | "underWindow"`（HTML 需在 `<html>`/`<body>` 加 `class="dsh-transparent"`）。

---

## 4. 常识性体验铁律

1. **悬浮胶囊极致精简小巧**：收起态只留 1 个核心输入/语音/拖放区（`400×64`），按 `Esc` 立即收起，有内容时平滑增高；绝不塞完整侧栏或设置面板。
2. **红绿灯对齐与顶栏融合**：独立主窗用 `<dsh-titlebar title="应用名">`（38px 精准对齐）；在 DSH 侧栏嵌入模式下（`window.__DSH_APP_EMBED__`），宿主已提供融合式 34px 极简顶栏（含原位速改、悬浮胶囊、刷新、独立窗与设置图标），页面内容区直接全高铺满，无需重复标题栏或速改按钮。
3. **菜单栏纯图标**：绝不把应用名塞进 `tray.title`（仅允许倒计时/网速等实时短数值）。
4. **任意区域拖动**：给顶栏或空白区域加 `data-dsh-drag`（或悬浮页调 `window.dshFloating?.startDrag?.()`），交互按钮自动豁免或加 `data-dsh-no-drag`。
