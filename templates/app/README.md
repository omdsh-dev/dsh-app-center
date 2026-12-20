# DSH 桌面 APP

由 DSH APP 中心生成的独立 macOS 桌面 APP。支持以 **AI 原生 / Agentic 化** 形态原生调用 DeepSeek Harness 能力（Agent、远程语音输入 STT、远程语音播报 TTS、CUA、定时任务、Skills & MCP），也支持以轻量**纯功能 / 工具型**形态独立运行于 macOS 桌面。

## 运行方式

- 从 `~/Applications` 双击打开，或在 DSH「APP 中心」点击「启动 APP」。
- 需要调用 DSH 能力时，若 DeepSeek Harness 尚未启动，APP 会先尝试自动拉起 DSH Desktop 再连接能力桥。

## 目录说明

- `app.json` — 应用清单、原生窗口/悬浮窗/托盘配置与 DSH 能力声明
- `ui/index.html` — 主界面（遵循 `uiux-design` 生产级设计规范）
- `ui/floating.html` — 悬浮窗界面
- `docs/README.md` — 产品、交互与权限说明
- `AGENTS.md` — 给维护者与 Agent 的指令
