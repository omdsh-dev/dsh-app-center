---
name: dsh-app-builder
description: DSH App Center 创建与迭代 macOS APP（积木架 + 示范样本）的精简实战入口与按需配方库。覆盖 Fast-Track 智能闸门、统一 44px 顶栏、SQLite 优先大数据存储、单 Loop 与两层 AI/Token 护栏、保原文入库、DeepSeek OCR/Search API、免手动 VAD 语音、Skill 渐进式能力暴露（dsh-app-<appId> + app_center_call）、dsh-app-center-ui 积木库、新手友好 UI/UX 铁律及 6 大内置示范样本路由索引。
---

# DSH App Builder 实战速查（积木架 + 示范样本）

> 作用域：仅在 `app-center-ordinary` 与 `app-center-professional` 创建预设中自动挂载。
> **按需查阅原则**：首回合**不要**盲目读完所有 `references/*.md` 或示范样本；先看本页速查与路由表，只在涉及对应专项形态/能力或同类参考实现时按需读取！

## 1. Fast-Track 极速工作流（中枢调度 + 积木拼装）

1. **中枢能力调度（`@APP` / 跨应用协作）**：在 APP 中心中枢会话中，Agent 与已安装 APP 享有同级互调权限（放行 `allowOtherApps || allowDsh`）。当用户希望调度或串联已安装 APP 完成任务时，加载对应 `dsh-app-<appId>` Skill 并调用 `app_center_call({ appId, action, input })`，**不要**额外创建空 APP 目录。
2. **默认工作台原生支持 React + TSX + `dsh-app-center-ui` 零等待开跑**：
   - 草稿目录与 `init-app.mjs` 均已预置 `jsx: "react-jsx"`、严格 TypeScript（`strict: true`）、esbuild、Git、统一 `44px` 顶栏、`data/` 版本化存储与声明式 `settings`（`displayMode: "sidebar"`、`hasMainView: true`）。
   - `scripts/build.mjs` 自动识别 `src/main.tsx`/`src/main.ts` 与 `src/floating.tsx`/`src/floating.ts`，并自动零等待优先解析插件本体与共享缓存（`~/.dsh/app-center/deps`）中的 `dsh-app-center-ui`、`react`、`react-dom`、`lucide-react`、`esbuild`、`typescript`（仅缺失时按需安装一次）。
   - 直接照着「随记」等示范源码复用 `dsh-app-center-ui` 积木 → 跑 `npm run check` 即在 DSH 侧栏生效。
3. **初始化新 APP 或切换形态用一键脚手架**：
   ```sh
   node <pluginRoot>/skills/dsh-app-builder/scripts/init-app.mjs \
     --app-dir <appDir> \
     --archetype <workbench|floating-capsule|menubar-popover|desktop-widget|compact-utility|dual-window> \
     [--display-mode <sidebar|app|both|floating>] [--name "<应用名>"] [--cua] --force
   ```
   - 默认 `displayMode`：`workbench` / `compact-utility` → `sidebar`；`dual-window` → `both`；`floating-capsule` → `floating`（`hasMainView: false`）；`menubar-popover` / `desktop-widget` → `app`（`hasMainView: false`）。
4. **Smart Gate（智能原型确认）**：
   - **需求清晰单一**：最多 1 次轻量确认（1 份 `prototypes/*.html` + `ask_user_question` 附 `visualPath`）；若毫无歧义或用户指定「由 AI 自主决定」则直接构建。
   - **存在明显 UX 路线分歧**：才写 **2 份** `prototypes/*.html` 分别绑定 `option.visualPath`（单选项 HTML 内严禁再画切换 Tab 或确认按钮）。
   - **迭代未说明改动**：先纯文本 `ask_user_question`（`allowTextOnly: true`）问清；来自原位/圈选速改或 `@APP` 明确指令时直接改并热重载。

## 2. 按需查阅路由表（On-Demand References）

| 参考文件 | 何时读取 | 核心内容 |
|---|---|---|
| `references/01-windows-and-frameless.md` | 做统一顶栏、独立窗、悬浮窗、托盘、桌面组件或 `preCapture` 热键时 | 单行 `44px` 顶栏与安全边距、`displayMode: "floating"`、浮窗零双重描边铁律、越界弹窗裁剪 |
| `references/02-files-and-components.md` | 选 `dsh-app-center-ui` 积木、做流式对话、持久存储/SQLite、设置或截图动作时 | 全部 UI 积木目录、`createBridgeStreamTracker`、`createVersionedAppStore`、**`node:sqlite` 大数据存储配方**、声明式 `settings`、开放截图协议、文件/网络/GenUI |
| `references/03-ai-voice-and-quick-edit.md` | 接 AI、DeepSeek OCR/Search、免手动 VAD 语音、对外能力暴露或 DSH 委派时 | **单 Loop 反模式清单**、保原文入库与 Token 护栏、两层 AI、DeepSeek `ocr`/`search`、Auto-VAD `stt.*AutoListen`、Skill 化能力暴露（`dsh-app-<appId>` + `app_center_call`） |
| `references/04-uiux-and-interaction-patterns.md` | 设计首屏布局、表单控件、图标、分栏、画布、进度/弹窗或做交付前自检时 | 新手友好冷静首屏、零原生 `<select>` / 内层焦点环、分步进度与静默自动保存、拖拽复位与 Portal 防裁切弹层、视觉 QA |
| `references/05-builtin-reference-samples.md` | 构建与内置 6 大旗舰应用相似的新 APP 时 | **6 大内置示范样本精确文件索引**（随记/论文阅读/实战演练/智流/智能截图/执行悬浮窗） |

## 3. 核心生产铁律（每次构建默认继承）

1. **统一单行 `44px` 顶栏 & 浮窗零双重描边**：
   - 主视图使用唯一 `44px` `.dsh-topbar`（React 用 `initUnifiedTopbar()`），适配 `--dsh-host-right-inset`（侧栏）与 `--dsh-safe-top-left: 78px` / `--dsh-safe-top-right: 48px`（独立 `hiddenInset` 窗），**严禁双层叠顶栏**。
   - 悬浮窗内层填满 `100% × 100%`、`border-radius: 10px; border: 0; box-shadow: none`（不与 Helper `FloatingContainerView` 双重描边），每态保留 `×` 关闭与 `Esc` 退出。
2. **新手友好冷静首屏 & 干净控件**：
   - 首屏右侧 AI/检查器抽屉**默认收起**；每视图严格 **1 个实心主 CTA**；主页不放双竞争输入框；用自然语言替代内部术语（`CUA`/`DAG`/`Playbook`/`/hf`/`#`）。
   - **零原生 `<select>`**（一律用 `UiSelect`）；输入框重置内层 `:focus`/`:focus-visible`（仅外层 `:focus-within`）；交互 chrome 加 `user-select: none`；UI 图标用 `lucide-react`（描边 SVG 必带 `fill="none"`）；严禁左侧彩条、弹簧过冲与「已连接 DSH」状态条。
   - **进度清晰、静默保存与防卡死/防裁切**：异步入库/OCR/批处理展示逐项分步进度；自动保存编辑器走防抖静默落盘（**严禁反复弹「已保存」toast，仅失败报错**）；拖拽遮罩禁被子元素 `stopPropagation()` 截断且在 `drop`/`dragend`/`blur` 必复位；窄栏下拉/弹层用 `createPortal(..., document.body)` + `fixed` 视口夹紧。
3. **复用积木 & 大数据优先 SQLite**：
   - 流式会话监听一律用 `createBridgeStreamTracker`（**严禁手写 WS 帧解析器**）；
   - **三级存储分层**：UI 偏好走 `scopedStorageKey(appId, key)`（`localStorage`）；小体量配置/列表走 `createVersionedAppStore`（`<appDir>/data/*.json`）；**大规模/结构化数据**（> 数百条记录、日志、历史、全文检索索引、分块、截图元数据、遥测）**优先用 Node 22+ 内置 `node:sqlite` `DatabaseSync` + WAL** 存 `<appDir>/data/<name>.db`（参数化查询 + 索引，`data/` 保留在 `.gitignore`），严禁硬塞大 JSON/TXT/CSV 或 `localStorage`；用户配置声明在 `app.json` `settings` + `DSHApp.settings.get()`；
   - 分栏用无上限 `ResizablePanel`（默认左 `280px` / 右 `440px`），对话用 `ChatComposer` + `AgentOutputView`（内置划词引用、Portal 历史抽屉与 GenUI），流程图用 `WorkflowDagCanvas` + `runWorkflowDag`。
4. **单 Loop + 保原文入库 + 严格 Token 护栏 + 官方工具 API**：
   - **无状态任务**（翻译/摘要/标签/分类/提取/单次 JSON）→ 严格用 `DSHApp.llm.complete/stream`（零会话创建、内置 FIFO 并发队列与 JSON 3 次纠偏）；轻量元信息/打标**采样输入 ≤ 3,000 字**并显式设 **`maxTokens: 300–450`**，无需调用时直接跳过（0 费用）；
   - **文档/网页入库保原文**：100% 完整保留转换后的 Markdown 原文（**严禁用 AI 摘要覆盖正文**，摘要仅写 frontmatter/元数据）；非 MD 原件同步存入 `attachments/` 并关联；后台 `headless` 入库脚本只向 Agent 返回短回执与首尾摘录（禁灌全文进上下文）；
   - **文档/图片识别** → 优先 `DSHApp.ocr.recognize`（原生直通 PDF/Word/PPT/图片，无需本地转换脚本）；**联网检索** → `DSHApp.search.web`；**免手动连续语音** → `DSHApp.stt.{start,pause,resume,stop}AutoListen`；
   - **多轮对话 / 工具型 Agent** → 隐藏标签会话 `DSHApp.agent.createSession({ hidden: true, scopeKey, preset })`（常规问答用 `'standard'`，需工具/代码才用 `'ptc'`）；**严禁在能力处理器内嵌套第二个 Agent Loop**，严禁把已提取全文的本地路径暴露进 prompt 诱发二次解析，严禁每轮重复塞入整段静态上下文破坏 Prefix Cache。
5. **Skill 渐进式能力暴露 & 零 TCC 权限收敛**：
   - 对外能力声明在 `app.json` `provides.actions`，系统自动以动态 Skill `dsh-app-<appId>` + 唯一通用工具 `app_center_call({ appId, action, input })` 暴露（零全局工具膨胀）；写盘动作优先 `mode: "headless"`；`exposeToSelfRuntime` 仅限本应用极少数核心工具。
   - 麦克风、截屏、全局快捷键与悬浮窗全部由单一常驻 `DSH App Center Helper.app` 托管，用户 `.app` 永不声明 TCC 权限。
6. **强制严格 TS + Git + 最小交付验证**：
   - 全部业务代码写在 `src/*.{ts,tsx}`（`strict: true`），编译至 `ui/dist/*.js`（`.gitignore` 忽略 `ui/dist/`、`node_modules/`、`data/`）；交付前运行 `npm run check` 并 `git commit`。
   - `displayMode: "sidebar" | "floating"`：`npm run check` 通过即刻生效；`displayMode: "app" | "both"`：首次或改配置跑 `node <pluginRoot>/scripts/package-app.mjs <appId> --relaunch`（仅改前端跑 `--reload-ui`）。
