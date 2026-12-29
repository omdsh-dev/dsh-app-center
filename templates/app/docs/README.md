# APP 产品与交互文档

## 产品

- 目标用户：在 macOS 上使用 DSH Desktop 的用户
- 核心场景：在 DSH 侧栏嵌入主视图、Helper 桌面悬浮胶囊或独立 macOS 桌面窗口中快速调用 DSH 能力

## 交互与托管

- **主视图**：`ui/index.html`（逻辑编写于 `src/main.ts`，构建输出 `ui/dist/main.js`），采用统一单行 `44px` `.dsh-topbar`，同时兼容 DSH 侧栏嵌入（`--dsh-host-right-inset`）与独立 `.app` `hiddenInset` 窗口（`--dsh-safe-top-left` / `--dsh-safe-top-right`）。
- **悬浮胶囊**：`ui/floating.html`（逻辑编写于 `src/floating.ts`），由单一常驻 `DSH App Center Helper.app` 托管，内层填满 `100% × 100%` 零双重描边并保留 `×` 与 `Esc` 收起。
- **存储与设置**：UI 偏好走 `<appId>.*` `localStorage`；小体量业务数据走 `<appDir>/data/*.json` 版本化文件（React 应用推荐 `createVersionedAppStore`）；大数据量/日志/历史/全文索引优先在 `headless` 脚本中用 Node 22+ `node:sqlite` `DatabaseSync` + WAL 存 `<appDir>/data/<name>.db`（`data/`、`*.db-wal`、`*.db-shm` 已被 `.gitignore` 忽略）；用户可配选项声明在 `app.json` `settings` 并通过 `DSHApp.settings.get()` / `onChange` 读取。
- **AI、入库与交互**：无状态工具任务走直连 `DSHApp.llm.complete/stream`（零会话创建；轻量打标/分类限采样 ≤ 3,000 字且 `maxTokens: 300–450`）；入库保原文（非 MD 原件存 `attachments/`，`headless` 入库脚本仅返回短回执）；文档/图像识别走 `DSHApp.ocr.recognize`；联网搜索走 `DSHApp.search.web`；多轮对话走隐藏标签会话 `DSHApp.agent.*`（常规问答用 `standard`，需工具/代码才用 `ptc`）；重度研究委派走 `DSHApp.dsh.delegateSession`；免手动语音走 `DSHApp.stt.*AutoListen`。

## 数据、权限与对外能力暴露

- 能力权限统一声明在 `app.json` 的 `capabilities` 字段；麦克风、截屏与全局快捷键收敛到唯一 `DSH App Center Helper.app`，本应用打包零 TCC 权限声明。
- 高风险能力（如桌面自动化 `cua`）受分级审批保护。
- **对外暴露能力（可选 `provides.actions`）**：通过动态 DSH Skill `dsh-app-<appId>` 渐进式暴露并由通用工具 `app_center_call({ appId, action, input })` 统一执行，同时经 `appCenterCapabilities/*` 服务向其他插件/APP 开放：
  - `mode: "headless"`：提供独立 Node 脚本（如 `handlers/query.mjs`），通过 stdin/stdout JSON 协议后台隔离执行（写盘类动作首选，避免多窗口 `ui-rpc` 竞争）。
  - `mode: "ui-rpc"`：在前端通过 `DSHApp.capabilities.registerHandler('<action>', fn)` 注册处理器，配合 `wakeMode` 支持离线自动唤醒。
  - 声明 `uiContexts: ["screenshot"]` + `screenshotMeta` 即可自动接入「智能截图」快捷动作栏。

## 验证

- 运行 `npm run check` 验证 TypeScript 类型与构建产物。
- `sidebar` 模式直接在 DSH 侧栏主视图验收；`app` / `both` 模式打包生成 `~/Applications/<Name>.app` 并校验签名与交互。
