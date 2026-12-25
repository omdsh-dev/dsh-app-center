# APP 产品与交互文档

## 产品

- 目标用户：在 macOS 上使用 DSH Desktop 的用户
- 核心场景：在 DSH 侧栏嵌入主视图、Helper 桌面悬浮胶囊或独立 macOS 桌面窗口中快速调用 DSH 能力

## 交互与托管

- 主视图：`ui/index.html`（逻辑编写于 `src/main.ts`，构建输出 `ui/dist/main.js`），兼容 DSH 侧栏嵌入 iframe 与独立 `.app` 原生外壳
- 悬浮胶囊：`ui/floating.html`（由单一常驻 `DSH App Center Helper.app` 托管，支持 `window.dshFloating` 与全局快捷键呼出）
- AI 与能力调用：无状态工具任务走纯直连 `window.DSHApp.llm.complete/stream`（零会话创建）；多轮对话与工具任务走隐藏标签会话 `window.DSHApp.agent.*`；录音/文件/网络走 `window.DSHApp.stt.record*`、`DSHApp.system.*`、`DSHApp.net.fetch`

## 数据与权限

- 能力权限统一声明在 `app.json` 的 `capabilities` 字段，并在 APP 中心以只读标签展示；麦克风与全局快捷键收敛到唯一 `DSH App Center Helper.app`，本应用打包不申请 TCC 权限。
- 高风险能力（如桌面自动化 `cua`）受分级审批保护。

## 验证

- 运行 `npm run check` 验证 TypeScript 类型与构建产物。
- `sidebar` 模式直接在 DSH 侧栏主视图验收；`app` / `both` 模式打包生成 `~/Applications/<Name>.app` 并校验签名与交互。
