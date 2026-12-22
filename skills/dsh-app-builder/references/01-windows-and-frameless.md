# macOS 全形态窗口、无边框、悬浮窗与桌面小组件配方 (`01-windows-and-frameless.md`)

原生外壳 `dsh-app-shell`（Swift/AppKit + WKWebView）完整支持现代 macOS 全形态窗口配置，**不要自由探索 Electron / Tauri 替代方案**，直接按需求从下表选型并照抄 `app.json` 与 HTML 配方。

---

## 1. APP 形态速查决策表（先定形态再写代码）

| 形态 | 典型场景 | 推荐尺寸 | 核心 `app.json` 组合 |
| :--- | :--- | :--- | :--- |
| **A. 标准生产力工作台** | 知识库、笔记、听记库、AI 助手主窗 | `960×680`（最小 `680×480`） | `titleBarStyle: "hiddenInset"`（原生 38px 紧凑一体栏） |
| **B. 极简悬浮胶囊 / Spotlight 命令条** | 随口一问、快译、剪贴板速查、快速记一条 | 收起 `440×64` → 展开 `440×320` | `floating` + `titleBarStyle: "frameless"` + `vibrancy: "hud"` + `cornerRadius: 16` + `hideOnBlur: true` + `DSHApp.window.setSize` |
| **C. 菜单栏贴边 Popover 弹层** | 待办快览、番茄钟、汇率/词典、系统监控 | `320×380` ~ `360×440` | `window.showOnLaunch: false` + `tray: { enabled: true, popover: true }` + `floating: { titleBarStyle: "frameless", vibrancy: "popover", cornerRadius: 14, hideOnBlur: true }` |
| **D. 桌面常驻小组件 / 迷你 HUD 浮标** | 倒计时胶囊、录音波形条、桌面便签、日程卡片 | `240×72`（条状）或 `280×220`（卡片） | `titleBarStyle: "frameless"` + `transparent: true` + `vibrancy: "hud"` + `windowLevel: "desktop"`（贴桌）或 `"floating"`（置顶） |
| **E. 无边框紧凑工具窗** | 图片压缩、格式转换、正则测试、颜色吸管 | `460×340` ~ `560×420` | `titleBarStyle: "frameless"` + `vibrancy: "popover"` + `cornerRadius: 14` + 自定义极简关闭按钮 |
| **F. 主窗 + 悬浮胶囊双形态** | 平时快捷键呼出极简悬浮条，需要整理回顾时开主窗 | 主窗 `960×680` + 悬浮条 `420×72` | 主窗 `hiddenInset` + `floating` 极简无边框 + `tray.enabled: true` + `BroadcastChannel` 实时同步 |
| **G. 其他延伸形态** | 分屏文档/预览编辑器、后台静默定时伴侣、多面板检查器 | 按内容自适应 | 按需组合 `window` / `floating` / `tray` / `hotkeys` / `schedule` |

---

## 2. `runtime.window` / `runtime.floating` / `runtime.tray` 完整字段

```json
{
  "window": {
    "width": 960,
    "height": 680,
    "minWidth": 480,
    "minHeight": 360,
    "resizable": true,
    "showOnLaunch": true,
    "hideOnClose": false,
    "hideOnBlur": false,
    "title": "应用名",
    "titleBarStyle": "hiddenInset",
    "transparent": false,
    "vibrancy": "none",
    "cornerRadius": 0,
    "shadow": true,
    "alwaysOnTop": false,
    "windowLevel": "normal",
    "movableByBackground": false,
    "quickEdit": true
  },
  "floating": {
    "enabled": true,
    "entry": "ui/floating.html",
    "width": 420,
    "height": 68,
    "alwaysOnTop": true,
    "windowLevel": "floating",
    "nonActivating": false,
    "showOnLaunch": false,
    "hideOnBlur": true,
    "titleBarStyle": "frameless",
    "transparent": true,
    "vibrancy": "hud",
    "cornerRadius": 16,
    "shadow": true,
    "movableByBackground": true,
    "shortcut": "opt+space"
  },
  "tray": {
    "enabled": true,
    "icon": "tray-template.png",
    "tooltip": "应用名",
    "hideOnClose": true,
    "popover": false
  }
}
```

- `titleBarStyle`:
  - `"hiddenInset"`（标准主窗推荐）：原生 macOS `.unifiedCompact` **38px** 一体标题栏，红绿灯与右侧纯图标速改按钮严格垂直居中对齐；自动注入 CSS 变量 `--dsh-titlebar-height: 38px`。
  - `"default"`：传统 28px 原生标题栏（自动带右侧纯图标速改按钮）。
  - `"frameless"`：完全无边框窗口（无标题栏、无红绿灯、自动隐藏速改入口、默认可背景拖动）。
- `windowLevel`:
  - `"normal"`：普通应用层级
  - `"floating"`：置顶悬浮层级（覆盖常规窗口，全桌面可见）
  - `"desktop"`：贴桌面层级（位于壁纸/桌面图标之上、普通窗口之下，适合桌面常驻小组件）
- `vibrancy`: `"none" | "hud" | "popover" | "sidebar" | "underWindow"`（开启后自动挂载原生 `NSVisualEffectView` 毛玻璃，HTML 需在 `<html>`/`<body>` 加 `class="dsh-transparent"`）。
- `hideOnBlur`: 窗口失去焦点时自动隐藏（菜单栏 Popover 与 Spotlight 悬浮胶囊强烈推荐开启）。
- `tray.popover`: 设为 `true` 时，左键点击菜单栏图标直接在图标正下方弹出 `floating` 面板（失焦自动收起），右键显示常规退出菜单。

---

## 3. 常识性体验铁律（交付前逐条核对）

1. **悬浮窗要做到极致精简小巧**：
   - 默认收起态只保留核心 1 个输入/动作区（如 `420×68` 单行胶囊），**绝不**塞入侧栏、历史记录列表、多 Tab 导航或大段教学文字。
   - 必须监听 `Escape` 键一键隐藏（`DSHApp.floating.hide()`）。
   - 有结果时调用 `DSHApp.window.setSize(420, 320, { animate: true })` 平滑向下展开（原生外壳自动锚定顶部边缘），清空/收起时恢复 `setSize(420, 68, { animate: true })`。
2. **红绿灯对齐与标题栏克制**：
   - 使用 `hiddenInset` 时直接用 `<dsh-titlebar title="应用名" subtitle="一句话说明">`，高度与红绿灯严格 38px 对齐；如需自写顶栏，务必用 `height: var(--dsh-titlebar-height, 38px); padding: 0 48px 0 78px; display: flex; align-items: center;`。
   - **严禁**在有框主窗中额外塞「界面速改」「圈选修改」按钮——原生标题栏右上角已有纯图标入口。
3. **菜单栏纯图标**：
   - 绝不把应用名称塞进 `tray.title`（除非用户要求显示倒计时 `24:59`、网速、温度等实时短数值）。

---

## 4. 开箱即用配方直接照抄

### 配方 A：38px 沉浸式现代工作台（`hiddenInset`）

`app.json`:
```json
"window": {
  "width": 980,
  "height": 680,
  "minWidth": 680,
  "minHeight": 480,
  "titleBarStyle": "hiddenInset",
  "showOnLaunch": true
}
```
HTML:
```html
<dsh-titlebar title="文档助手" subtitle="整理与提问">
  <button slot="actions" class="dsh-btn dsh-btn-primary dsh-btn-sm">新建</button>
</dsh-titlebar>
```

### 配方 B：极简无边框悬浮胶囊（可动态伸缩 + Esc 隐藏）

`app.json`:
```json
"floating": {
  "enabled": true,
  "entry": "ui/floating.html",
  "width": 440,
  "height": 64,
  "titleBarStyle": "frameless",
  "transparent": true,
  "vibrancy": "hud",
  "cornerRadius": 16,
  "alwaysOnTop": true,
  "hideOnBlur": true,
  "movableByBackground": true,
  "shortcut": "opt+space"
}
```
HTML (`ui/floating.html`):
```html
<body class="dsh-transparent" style="margin:0;overflow:hidden;">
  <div style="padding:12px 14px;display:flex;flex-direction:column;gap:10px;" data-dsh-drag>
    <div style="display:flex;align-items:center;gap:8px;" data-dsh-no-drag>
      <input id="q" style="flex:1;height:38px;border:0;outline:none;background:transparent;font-size:14px;color:var(--ui-ink-1);" placeholder="输入想法或按住说话…" autofocus />
      <dsh-voice-input id="mic" mode="hold" compact></dsh-voice-input>
    </div>
    <div id="result" style="display:none;max-height:220px;overflow-y:auto;">
      <dsh-markdown id="md"></dsh-markdown>
    </div>
  </div>
  <script>
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') window.DSHApp.floating.hide().catch(() => {})
    })
    function expandResult(markdown) {
      document.getElementById('result').style.display = 'block'
      document.getElementById('md').content = markdown
      window.DSHApp.window.setSize(440, 310, { animate: true }).catch(() => {})
    }
  </script>
</body>
```

### 配方 C：菜单栏贴边 Popover 弹层（左键贴图标弹出、失焦收起）

`app.json`:
```json
"window": { "showOnLaunch": false },
"floating": {
  "enabled": true,
  "entry": "ui/floating.html",
  "width": 340,
  "height": 400,
  "titleBarStyle": "frameless",
  "transparent": true,
  "vibrancy": "popover",
  "cornerRadius": 14,
  "hideOnBlur": true
},
"tray": {
  "enabled": true,
  "icon": "tray-template.png",
  "tooltip": "快捷待办",
  "popover": true,
  "hideOnClose": true
}
```

### 配方 D：桌面常驻毛玻璃小组件 / 迷你 HUD 浮标

`app.json`（贴桌面小组件将 `windowLevel` 设为 `"desktop"`；置顶迷你条设为 `"floating"`）:
```json
"window": {
  "width": 260,
  "height": 84,
  "resizable": false,
  "titleBarStyle": "frameless",
  "transparent": true,
  "vibrancy": "hud",
  "cornerRadius": 18,
  "windowLevel": "desktop",
  "movableByBackground": true,
  "showOnLaunch": true
}
```

### 配方 E：任意区域原生拖动

给顶栏或空白区域加 `data-dsh-drag`，交互按钮/输入框自动豁免，也可显式加 `data-dsh-no-drag`：
```html
<div class="bar" data-dsh-drag>
  <span>标题</span>
  <button data-dsh-no-drag onclick="DSHApp.window.close()">×</button>
</div>
```
