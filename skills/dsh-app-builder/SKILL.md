---
name: dsh-app-builder
description: DSH App Center 创建与迭代 macOS APP（积木架 + 示范样本）的精简实战入口与按需配方库。覆盖 Fast-Track 智能闸门、统一 44px 顶栏、全局无框细滚动条与克制动效、SQLite 优先大数据存储、单 Loop 与极速 Q&A（minimal + reasoningEffort: 'low'）、Agentic 委派（delegate_to_dsh）、LLM 推荐卡片、Bridge /v1/system/file 多媒体 Range 流式传输、保原文入库、DeepSeek OCR/Search API、免手动 VAD 语音、Skill 渐进式能力暴露（dsh-app-<appId> + app_center_call）、dsh-app-center-ui 全套统一原语及 7 大内置示范样本路由索引。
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
| `references/02-files-and-components.md` | 选 `dsh-app-center-ui` 统一原语、做流式对话、持久存储/SQLite、多媒体流式加载、设置或截图动作时 | 完整 UI 原语目录（`AppTopbar`/`AppSidebar`/`SidebarListItem`/`UiButton`/`UiBadge`/`UiSegmented`/`UiTabs`/`UiEmptyState`/`UiSectionHeader`/`UiRecommendationGrid` `list` vs `card`/`WorkflowDagCanvas`/`AgentOutputView` `resolveImageUrl`）、无框滚动条与动效令牌、`createBridgeStreamTracker`、`createVersionedAppStore`、**`node:sqlite` 大数据存储配方**、**Bridge `/v1/system/file` 多媒体 + Range 流式**、声明式 `settings`、开放截图协议 |
| `references/03-ai-voice-and-quick-edit.md` | 接 AI、极速问答、Agentic 委派、LLM 智能推荐、DeepSeek OCR/Search、免手动 VAD 语音或对外能力暴露时 | **单 Loop 反模式清单**、**`preset: 'minimal'` + `reasoningEffort: 'low'` 极速 Q&A**、**Agentic 委派范式（`delegate_to_dsh`，零手工表单弹窗）**、**LLM 缓存可刷新推荐**、保原文入库与 Token 护栏、DeepSeek `ocr`/`search`、Auto-VAD `stt.*AutoListen`、Skill 化能力暴露（`dsh-app-<appId>` + `app_center_call`） |
| `references/04-uiux-and-interaction-patterns.md` | 设计首屏布局、无框滚动条、侧栏激活态、表单控件、图标、分栏、推荐列表或交付前自检时 | 新手友好冷静首屏、全局无边框细滚动条、冷静侧栏激活态与按钮克制、反廉价顶栏/抽屉/推荐卡纪律、零原生 `<select>` / 内层焦点环、分步进度与静默自动保存、拖拽复位与 Portal 防裁切弹层、视觉 QA |
| `references/05-builtin-reference-samples.md` | 构建与内置 7 大旗舰应用相似的新 APP 时 | **7 大内置示范样本精确文件索引**（随记/论文阅读/实战演练/智流/智能截图/执行悬浮窗/听记）与跨 APP 能力速查表 |

## 3. 核心生产铁律（每次构建默认继承）

1. **统一单行 `44px` 顶栏 & 浮窗零双重描边**：
   - 主视图使用唯一 `44px` `.dsh-topbar`（React 用 `initUnifiedTopbar()`），适配 `--dsh-host-right-inset`（侧栏）与 `--dsh-safe-top-left: 78px` / `--dsh-safe-top-right: 48px`（独立 `hiddenInset` 窗），**严禁双层叠顶栏**。
   - 悬浮窗内层填满 `100% × 100%`、`border-radius: 10px; border: 0; box-shadow: none`（不与 Helper `FloatingContainerView` 双重描边），每态保留 `×` 关闭与 `Esc` 退出。
2. **新手友好冷静首屏、无框细滚动条与反廉价 UI 纪律**：
   - 首屏右侧 AI/检查器抽屉**默认收起**；每视图严格 **1 个实心主 CTA**；主页不放双竞争输入框；用自然语言替代内部术语（`CUA`/`DAG`/`Playbook`/`/hf`/`#`）。
   - **全局无框细滚动条与克制动效**：`dsh-app-center-ui/styles.css` 与 `sdk/dsh-ui.css` 已提供全局 `6px` 透明无轨细滚动条（悬停显现圆角滑块，横向条用 `.dui-scroll-hidden`）与 `140–180ms cubic-bezier(0.2, 0, 0, 1)` 零过冲动效，**严禁应用自写灰底带框滚动条覆盖**。
   - **冷静原生激活态 & 反双叠/三重装饰**：侧栏选中行用 `SidebarListItem` 无边框柔和填充（`--dui-bg-active`，禁刺眼蓝框）；窄侧栏底操作用克制 `UiButton variant="secondary"`；分段切换用 `UiSegmented`（禁黑框）；右抽屉展开时主栏禁留重复/被遮挡的开关按钮、抽屉内禁叠双标题栏；窄侧栏推荐列表必用 `UiRecommendationGrid variant="list"`（禁在上方放灰框引导盒、禁叠「分类胶囊 + `↗` + 按钮」三重装饰，宽画布用 `variant="card"`）；已完成导入浮条禁盖住主阅读正文。
   - **干净控件与体验底线**：**零原生 `<select>`**（用 `UiSelect`）、零内层输入框焦点环（仅外层 `:focus-within`）、交互 chrome 加 `user-select: none`、图标用 `lucide-react`（描边 SVG 必带 `fill="none"`）、严禁左侧彩条与「已连接 DSH」状态条；异步任务展示逐项分步进度、自动保存静默落盘（error-only toast）、拖拽遮罩在 `drop`/`dragend`/`blur` 必复位、窄栏弹层用 `createPortal(..., document.body)` + `fixed` 视口夹紧。
3. **复用全套 `dsh-app-center-ui` 统一原语、多媒体流式加载 & 大数据优先 SQLite**：
   - 统一优先复用 `AppTopbar`、`AppSidebar`、`SidebarListItem`、`UiButton`、`UiBadge`、`UiSegmented`、`UiTabs`、`UiEmptyState`、`UiSectionHeader`、`UiRecommendationGrid`/`UiRecommendationCard`（`list` / `card`）、`UiSelect`/`UiSwitch`/`UiInput`/`UiNumberInput`、`ResizablePanel`、`ChatComposer`、`AgentOutputView`（支持 `resolveImageUrl` 本地/库内插图）、`MarkdownRich`、`WorkflowDagCanvas`（带 `fitKey` 自动居中适配 + 拖拽平移 + 光标锚定缩放）与 `createBridgeStreamTracker`（**严禁手写 WS 解析器**）；
   - 本地图片/音频/视频/PDF 一律走 Bridge `GET/HEAD /v1/system/file`（`DSHApp.system.getFileUrlSync` / `getFileUrl`，支持最高 512 MiB 与 HTTP `206 Range` 拖动播控，免 base64 膨胀）；
   - **三级存储分层**：UI 偏好走 `scopedStorageKey(appId, key)`；小体量配置/列表走 `createVersionedAppStore`（`<appDir>/data/*.json`）；**大规模/结构化数据**（> 数百条记录、日志、历史、全文检索索引、分块、截图元数据、遥测）**优先用 Node 22+ 内置 `node:sqlite` `DatabaseSync` + WAL** 存 `<appDir>/data/<name>.db`（参数化查询 + 索引，`data/` 保留在 `.gitignore`），严禁硬塞大 JSON/TXT/CSV 或 `localStorage`；用户配置声明在 `app.json` `settings` + `DSHApp.settings.get()`。
4. **单 Loop + 极速 Q&A + Agentic 委派 + LLM 推荐 + Token 护栏**：
   - **无状态任务**（翻译/摘要/标签/分类/提取/单次 JSON/智能推荐）→ 严格用 `DSHApp.llm.complete/stream`（加 `role: 'auxiliary', reasoningEffort: 'low'`，零会话创建、内置 FIFO 并发队列与 JSON 3 次纠偏）；轻量元信息/打标**采样输入 ≤ 3,000 字**并设 **`maxTokens: 300–450`**（无需时 0 费用跳过）；AI 推荐走 `DSHApp.llm.complete` + `localStorage` 缓存 + `换一批` 强制刷新；
   - **文档/网页入库保原文**：100% 完整保留转换后的 Markdown 原文（**严禁用 AI 摘要覆盖正文**，摘要仅写 frontmatter/元数据）；非 MD 原件同步存入 `attachments/` 并关联；后台 `headless` 入库脚本只向 Agent 返回短回执与首尾摘录（禁灌全文进上下文）；
   - **文档/图片识别** → 优先 `DSHApp.ocr.recognize`（原生直通 PDF/Word/PPT/图片）；**联网检索** → `DSHApp.search.web`；**免手动连续语音** → `DSHApp.stt.{start,pause,resume,stop}AutoListen`；
   - **极速多轮 Q&A & Agentic 委派**：常规文档/阅读问答使用 **`preset: 'minimal'` + `reasoningEffort: 'low'`**（规避 `ptc + high` 动辄 3 分钟卡顿，同时仍保留本应用工具、`read_image`、`validate_dsh_ui` 与 `delegate_to_dsh`）；仅需文件/代码/多步工具才用 `'ptc'`；**重度研究/代码复现走自然对话 Agentic 委派**——**严禁在输入框里塞笨重的手工「委派给 DSH」表单弹窗/按钮**，让 Agent 对话确认范围与目录后直接调 `delegate_to_dsh`！严禁在能力处理器内嵌套第二个 Agent Loop，严禁已提取全文后暴露本地路径诱发二次解析，严禁每轮重复塞静态上下文破坏 Prefix Cache。
5. **Skill 渐进式能力暴露 & 零 TCC 权限收敛**：
   - 对外能力声明在 `app.json` `provides.actions`，系统自动以动态 Skill `dsh-app-<appId>` + 唯一通用工具 `app_center_call({ appId, action, input })` 暴露（零全局工具膨胀）；写盘动作优先 `mode: "headless"`；`exposeToSelfRuntime` 仅限本应用极少数核心工具。
   - 麦克风、截屏、全局快捷键与悬浮窗全部由单一常驻 `DSH App Center Helper.app` 托管，用户 `.app` 永不声明 TCC 权限。
6. **强制严格 TS + Git + 最小交付验证**：
   - 全部业务代码写在 `src/*.{ts,tsx}`（`strict: true`），编译至 `ui/dist/*.js`（`.gitignore` 忽略 `ui/dist/`、`node_modules/`、`data/`）；交付前运行 `npm run check` 并 `git commit`。
   - `displayMode: "sidebar" | "floating"`：`npm run check` 通过即刻生效；`displayMode: "app" | "both"`：首次或改配置跑 `node <pluginRoot>/scripts/package-app.mjs <appId> --relaunch`（仅改前端跑 `--reload-ui`）。
