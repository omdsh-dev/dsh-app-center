# DSH 桌面 APP

由 DSH APP 中心生成的 macOS APP，默认以 **DSH 侧栏嵌入式主视图（`displayMode: "sidebar"`）** 即开即用（采用统一单行 `44px` 融合顶栏、支持原位速改与 Helper 悬浮胶囊），也可一键切换为 `~/Applications` 下的**零 TCC 独立 macOS `.app`（`displayMode: "app"` / `"both"`）**或纯悬浮窗（`displayMode: "floating"`）。

## 运行方式

- **DSH 侧栏模式**：在 DSH 左侧栏直接点击本应用图标打开主视图。
- **独立 APP 模式**：在 APP 中心切换为「仅独立 APP」或「侧栏 + 独立 APP」后，从 `~/Applications` 双击打开或在 APP 中心点击「打开 APP」。

## 开发与构建

```sh
npm run check   # TypeScript 类型检查 + esbuild 编译 ui/dist/*.js
npm run build   # 编译 src/*.{ts,tsx} -> ui/dist/*.js
```

## 目录说明

- `app.json` — 应用清单、展示模式（`displayMode`）、声明式 `settings`、窗口/悬浮胶囊/快捷键配置与能力声明
- `src/App.tsx` / `src/main.ts` / `src/floating.ts` / `src/types.d.ts` — 严格 TypeScript + React + `dsh-app-center-ui` 统一原语（`AppTopbar`/`UiButton`/`ChatComposer`/`MarkdownRich`）、版本化 `data/` 持久层（小体量 `*.json`；大数据量优先 `node:sqlite` `data/*.db` + WAL）与 SDK 类型
- `ui/index.html` / `ui/floating.html` / `ui/styles.css` — 主视图与悬浮窗壳（统一 `44px` 顶栏 + `--dui-*` 令牌 + 全局无框细滚动条 + 双态明暗主题）
- `docs/README.md` — 产品、交互与权限说明
- `AGENTS.md` — 给维护者与 Agent 的工程指令
