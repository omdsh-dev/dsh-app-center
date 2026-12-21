# 窗口形态、无边框与毛玻璃配方 (`01-windows-and-frameless.md`)

原生外壳 `dsh-app-shell` 完整支持 `runtime.window` 与 `runtime.floating` 的现代 macOS 窗口配置，**不要自己找 Electron / Tauri 替代方案**，直接按下面配置写 `app.json` 即可。

## 1. `runtime.window` / `runtime.floating` 完整字段

```json
{
  "width": 960,
  "height": 680,
  "minWidth": 480,
  "minHeight": 360,
  "resizable": true,
  "showOnLaunch": true,
  "hideOnClose": false,
  "title": "应用名",
  "titleBarStyle": "default",
  "transparent": false,
  "vibrancy": "none",
  "cornerRadius": 0,
  "shadow": true,
  "alwaysOnTop": false,
  "movableByBackground": false,
  "quickEdit": true
}
```

- `titleBarStyle`:
  - `"default"`：标准 macOS 标题栏（默认带标题栏右侧圈选速改按钮）。
  - `"hiddenInset"`：沉浸式一体化标题栏（系统红绿灯嵌入内容区左上角，顶部需留约 `78px` 左侧安全边距；默认带标题栏右侧圈选速改按钮；推荐使用 `<dsh-titlebar>`）。
  - `"frameless"`：完全无边框窗口（无标题栏、无红绿灯、自动隐藏圈选速改入口、默认支持背景拖动）。
- `transparent`: `true` 时窗口与 WebView 背景透明，HTML 需在 `<html>` 和 `<body>` 加 `class="dsh-transparent"`（或 `background: transparent`）。
- `vibrancy`: `"none" | "hud" | "popover" | "sidebar" | "underWindow"`，开启后自动启用 macOS 原生 `NSVisualEffectView` 毛玻璃材质并透出桌面。
- `cornerRadius`: 透明或毛玻璃窗口的原生圆角裁剪半径（例如 `16`）。

## 2. 常见形态直接照抄

### 形态 A：沉浸式现代 macOS 应用（`hiddenInset`）

`app.json`:
```json
"window": {
  "width": 960,
  "height": 680,
  "titleBarStyle": "hiddenInset",
  "showOnLaunch": true
}
```
HTML:
```html
<dsh-titlebar title="文档助手" subtitle="智能整理与提问">
  <button slot="actions" class="dsh-btn dsh-btn-sm">新建</button>
</dsh-titlebar>
```

### 形态 B：无边框毛玻璃桌面悬浮小组件 / Spotlight 快捷条（`frameless`）

`app.json`:
```json
"window": {
  "width": 420,
  "height": 260,
  "resizable": false,
  "titleBarStyle": "frameless",
  "transparent": true,
  "vibrancy": "popover",
  "cornerRadius": 16,
  "alwaysOnTop": true,
  "movableByBackground": true,
  "showOnLaunch": true
}
```
HTML:
```html
<body class="dsh-transparent">
  <div style="height:100vh;display:flex;flex-direction:column;">
    <dsh-titlebar title="快捷翻译" frameless></dsh-titlebar>
    <div style="padding:14px;flex:1;">...</div>
  </div>
</body>
```

### 形态 C：任意自定义区域支持拖动窗口

给任意顶栏或容器添加 `data-dsh-drag` 属性即可（内部按钮/输入框自动豁免，也可加 `data-dsh-no-drag` 显式豁免）：
```html
<div class="my-header" data-dsh-drag>
  <span>标题</span>
  <button data-dsh-no-drag onclick="DSHApp.window.close()">×</button>
</div>
```

### 形态 D：纯菜单栏 + 快捷键无边框悬浮窗（`LSUIElement`）

```json
"window": { "showOnLaunch": false },
"floating": {
  "enabled": true,
  "entry": "ui/floating.html",
  "width": 380,
  "height": 240,
  "titleBarStyle": "frameless",
  "transparent": true,
  "vibrancy": "hud",
  "cornerRadius": 16,
  "alwaysOnTop": true,
  "shortcut": "opt+space"
},
"tray": {
  "enabled": true,
  "icon": "tray-template.png",
  "tooltip": "随身听记",
  "hideOnClose": true
}
```
> 提示：纯菜单栏应用必须省略 `tray.title`（不要把应用名称文字塞进顶部状态栏）。
