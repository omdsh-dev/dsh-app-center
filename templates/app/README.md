# DSH 桌面 APP

由 DSH APP 中心生成的 macOS APP，默认以 **DSH 侧栏嵌入式主视图（`displayMode: "sidebar"`）** 即开即用（支持融合 34px 顶栏原位速改与 Helper 悬浮胶囊），也可一键切换或同时打包为 `~/Applications` 下的**零 TCC 独立 macOS `.app`（`displayMode: "app"` / `"both"`）**。

## 运行方式

- **DSH 侧栏模式**：在 DSH 左侧栏直接点击本应用图标打开主视图。
- **独立 APP 模式**：在 APP 中心切换为「仅独立 APP」或「侧栏 + 独立 APP」后，从 `~/Applications` 双击打开或在 APP 中心点击「打开 APP」。

## 开发与构建

```sh
npm run check   # TypeScript 类型检查 + esbuild 编译 ui/dist/*.js
npm run build   # 编译 src/*.ts -> ui/dist/*.js
```

## 目录说明

- `app.json` — 应用清单、展示模式（`displayMode`）、窗口/悬浮胶囊/全局快捷键配置与 DSH 能力声明
- `src/main.ts` — 严格 TypeScript 业务逻辑与交互源码
- `ui/index.html` / `ui/styles.css` — 主界面壳（遵循 `uiux-design` 规范，双态适配侧栏与独立窗口）
- `ui/floating.html` — 可选 Helper 悬浮胶囊界面
- `docs/README.md` — 产品、交互与权限说明
- `AGENTS.md` — 给维护者与 Agent 的指令
