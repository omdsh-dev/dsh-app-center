# APP 中心 · dsh-app-center

为 macOS DSH Desktop 打造的 APP 中心插件：用来发现、创建、安装、打包并管理「依附 DSH 本体、能调用 DSH 能力、支持 **DSH 侧栏融合主视图**、**统一 Helper 悬浮胶囊** 与 **零 TCC 独立 macOS `.app`**」的 **AI 原生 / Agentic 化 macOS APP**（同时也支持构建无需 AI 能力的纯功能 / 工具型 macOS APP）。

当前 v0.6.1 主线提供：**单一常驻 `DSH App Center Helper.app` 与零 TCC 用户 `.app`**（收敛麦克风权限、集中式全局快捷键与非抢焦悬浮胶囊）、**可复用 UI 组件包 `@deepseek-ai/dsh-app-ui`（含可拖拽分栏 `ResizablePanel`）与官方 `@changfenhuang/dsh-genui` 交互图表生态**、**严格两层 AI 分流（纯直连无会话 LLM vs 隐藏标签持久化会话）**、**融合式 34px 侧栏嵌入页与可拖拽原位 Quick-Edit 抽屉**、**Onboarding v3**、**内置旗舰应用 v2.1.0（「随记」原生 Obsidian 工作区 +「论文阅读」双栏语义框选与高分表格/公式防重叠）**、极速创建链路、外部多源安装与更新以及完整中英双语体验。

## 架构总览

```text
DSH Desktop (macOS)
├─ packages/ (子模块与独立子包)
│  ├─ dsh-better-ptc          Git Submodule：热切换 all / app-center-only
│  ├─ dsh-better-ask-user     Git Submodule：热切换 all / app-center-only（非作用域降级原版官方卡片）
│  └─ dsh-app-ui              @deepseek-ai/dsh-app-ui（AgentOutputView / ResizablePanel / CompactChatDock / QuickEditOverlay / VoiceButton）
├─ @changfenhuang/dsh-genui   官方 GenUI 插件（cordis.patch.yml 挂载 + Bridge /sdk/genui-assets/ 离线代理 + /embed 嵌入渲染）
├─ builtin-apps/ (内置旗舰应用 v2.1.0，默认 sidebar 即装即用)
│  ├─ knowledge-studio        「随记」：100% 原生 Obsidian Vault + 极简侧栏/主页图谱 + 可拖拽分栏 + Helper 悬浮胶囊 + GenUI + .docx/.pptx
│  └─ paper-reader            「论文阅读」：全屏书架 + 100% 纯直连 LLM + 双栏语义框选/选择 + 高分表格/公式防重叠 + 可拖拽 Q&A + GenUI
├─ native/ (双 Swift 原生二进制 + 双 SHA-256 防漏编门禁)
│  ├─ bin/dsh-app-helper      单一常驻 Helper.app（唯一麦克风 TCC + 集中全局快捷键 + 非抢焦悬浮胶囊）
│  └─ bin/dsh-app-shell       零 TCC 通用 APP 外壳 + --approval-dialog + --build-panel
├─ dsh-app-center Client (client.js + build-panel.js)
│  ├─ 固定槽位 (app-center) + 动态融合式 34px 侧栏槽位 (app-center-app:<id> -> EmbeddedAppView + 原位 QuickEditOverlay + ResizablePanel)
│  ├─ 隐藏会话过滤 (listHiddenSessionIds) — 应用内部对话不污染 DSH 主对话侧栏
│  └─ Onboarding v3 / AppList / BuiltinAppsSection / InstallAppModal / EditAppModal / CreateStudio / SettingsView
└─ dsh-app-center Host (index.js)
   ├─ HelperManager / AppRegistry / AppInstaller / BuiltinsCatalog / PermissionManager / Scope Coordinator
   ├─ CapabilityBridge (HTTP /v1/llm/* + /v1/stt/record/* + /v1/floating/* + /v1/apps/:id/t/:token/(ui|sdk)/* + /sdk/genui-assets/:file + /v1/system/* + /v1/net/fetch + WS /ws)
   └─ Packager (零 TCC Info.plist + SHA-256 .icns 缓存 + TS 增量构建跳过 + ad-hoc codesign)
```

## 核心特性

- **单一常驻 Helper 与零 TCC 用户 `.app`**：
  - 将系统麦克风录音（`DSHApp.stt.record*`）、集中式全局快捷键与非抢焦桌面悬浮胶囊（`DSHApp.floating.*`）统一收敛到 `~/.dsh/app-center/helper/DSH App Center Helper.app`；用户 `.app` 不再声明 `NSMicrophoneUsageDescription`，反复迭代重打包永不重复弹窗；设置中心提供 Helper 状态面板与全局快捷键录制/冲突检测。
- **可复用 UI 包与官方 GenUI 生态（`packages/dsh-app-ui` + `@changfenhuang/dsh-genui`）**：
  - **`@deepseek-ai/dsh-app-ui`**：提供遵循 `/uiux-design` 规范的 `AgentOutputView`（统一 `build`/`chat` 流、历史抽屉与 ```` ```dsh-ui ```` 围栏）、`ResizablePanel` / `ResizeHandle` / `useResizableWidth`（全屏拖拽护盾与宽度记忆）、`CompactChatDock`、`QuickEditOverlay` 与 Helper 优先 `VoiceButton`。
  - **官方 `@changfenhuang/dsh-genui`**：在 `cordis.patch.yml` 挂载为 `{ id: genui, name: '@changfenhuang/dsh-genui' }`，Host Bridge 离线代理 `/sdk/genui-assets/:file`，应用通过 `@changfenhuang/dsh-genui/embed`（`GenuiBlock`）渲染交互式图表、Mermaid 与 3D 视图。
- **严格两层 AI 模型分流、全局并发队列与结构化 JSON 稳健输出**：
  - 设置中心统一配置全局 **主模型**（默认 `DeepSeek Flash · High`）、**辅助模型**（默认 `DeepSeek Flash · Low`）与 **全局 API 最大并发数**（默认 `20`，范围 `1–100`）。
  - 翻译、自动摘要、自动标签、意图分类等无状态任务严格走无会话直连 `DSHApp.llm.complete` / `stream`（**零 Session 创建**，共享全局 FIFO 并发队列；结构化 JSON 优先走原生 `responseFormat`，不支持时静默回退提示词约束并自动纠偏重试最多 3 次）；多轮交互对话与工具型 Agent 任务走隐藏标签会话 `DSHApp.agent.*`（`hidden: true` + `scopeKey`），自动隐藏于 DSH 主侧栏并在应用内历史抽屉持久化管理。
- **融合式 34px 侧栏主视图 + 可拖拽原位 Quick-Edit 抽屉**：
  - `sidebar` / `both` 应用动态注册至 DSH 左侧栏，配备与宿主融为一体的 34px 无边框极简顶栏，支持一键原位开启 `QuickEditOverlay` 框选批注与可自由拖拽宽度的右侧构建抽屉、呼出 Helper 悬浮胶囊、刷新、打开独立窗口与编辑元数据。
- **内置旗舰推荐应用 v2.1.0（`builtin-apps/`）**：
  - **「随记」（`knowledge-studio` v2.1.0）**：**100% 原生 Obsidian Markdown Vault**（直接打开/切换本机任意 Obsidian 文件夹，零 `.obsidian/` 侵入，完整 `DSHApp.system.{deleteFile,renameFile,mkdir}` 支撑）；极简左侧栏 + 顶部 **「主页」**（统一输入/文件拖入中心 + 宽敞交互式关系图谱 + 主页自动全局对话，消除混乱范围 Tab）；左右可拖拽分栏、纯 TS `.docx`/`.pptx` 导出、GenUI 交互图表与 `Alt+Space` 呼出的 **All-in-One 悬浮胶囊**。
  - **「论文阅读」（`paper-reader` v2.1.0）**：全屏书架首页（自动中文标题、摘要、亮点与标签过滤）、100% 纯直连 LLM 翻译/摘要/标签管线、全文统一 **适应页宽** 缩放、**左右双栏同步生效的「框选 / 选择」双模式（默认 `框选` 自动匹配语义段落/表格/公式，结构化上下文非盲目截图）**、高分原样表格与复杂公式 + 无碰撞纵向排布与条件词翻译、右侧可拖拽 `AgentOutputView` 问答与 GenUI 交互图表。
- **极速创建、外部多源安装与动态作用域**：
  - Fast-Track 智能闸门 + 预置 TS/Git 草稿 + `.icns` 缓存与增量构建；支持 GitHub / npm / 压缩包（防 zip-slip）/ 本地目录两步预览安装与更新；Better PTC / Better Ask 运行时作用域热切换与 Onboarding v3；完整中英双语与纯 DSH `--dsw-alias-*` 主题令牌。

## 安装要求

- macOS（仅限 `darwin`）
- DSH Desktop `^0.3.0-rc.4`
- Node.js `>=22`（运行构建、测试、打包 CLI）

可通过 npm 包名 `dsh-app-center` 安装，或在本地开发时选择本仓库根目录安装（克隆时建议 `git clone --recurse-submodules` 或 `git submodule update --init --recursive`）。启用 `app-center` 行即可在左侧栏看到「APP 中心」入口。

## 开发、构建与测试

```sh
npm run build         # esbuild 构建 index.js、client.js 与 build-panel.js
npm run typecheck     # TypeScript 类型检查（Host + Client）
npm run check         # 静态一致性与约束校验（含双 Swift SHA-256 防漏编、零 TCC 校验与 node --check）
DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL=1 npm test   # 运行 Host 与 SDK 自动化测试
./native/build.sh     # 编译、ad-hoc 签名、刷新双 .sha256 并自测 dsh-app-shell 与 dsh-app-helper
```

手动打包指定 APP 到 `~/Applications`：

```sh
node scripts/package-app.mjs <appId>
```

### 发布流程（Tag 自动发布到 npm）

仓库通过 `.github/workflows/release.yml` 与 npm Trusted Publishing (OIDC) 实现打 tag 自动发版（无需 `NPM_TOKEN`）：

1. 若 `packages/*` 有新改动，先发布对应依赖包并同步 `pnpm-lock.yaml`（禁止发布含 `link:` / `file:` 的依赖）。
2. 修改 `package.json` 的 `version`，提交并推送到 `main`。
3. 推送与版本号严格匹配的 `v<version>` tag（如 `git tag v0.6.0 && git push origin v0.6.0`），CI 将自动在 `macos-latest` 编译验证并以 `--provenance --access public` 发布到 npm 及创建 GitHub Release。

## 仓库结构

| 路径 | 作用 |
|---|---|
| `package.json`、`cordis.patch.yml`、`.gitmodules` | DSH bundle 清单、插件挂载、双创建预设与子模块配置 |
| `packages/` | `dsh-better-ptc`、`dsh-better-ask-user`（Git Submodules）、`dsh-app-ui`（可复用 UI 包，含 `ResizablePanel`）；交互图表由官方 npm 依赖 `@changfenhuang/dsh-genui` 提供 |
| `builtin-apps/` | 内置旗舰应用 v2.1.0：`knowledge-studio`（「随记」）与 `paper-reader`（「论文阅读」） |
| `src/shared/types.ts` | Host / Client / Bridge 共享类型与 43 个 RPC 契约 |
| `src/host/` → `index.js` | HelperManager、Registry、Installer、Builtins、Bridge（LLM/Helper 录音/悬浮窗/嵌入/文件/net.fetch）、Permissions、Packager、RPC 与测试 |
| `src/client/` → `client.js` + `build-panel.js` | `/uiux-design` DSH Client UI、Onboarding v3、融合 34px EmbeddedAppView（含原位 QuickEditOverlay）、快捷键/Helper/模型设置与独立浮窗入口 |
| `skills/uiux-design/`、`skills/dsh-app-builder/` | 创建预设专属设计规范与按需参考配方 + TS/Git 脚手架（`scripts/init-app.mjs`） |
| `native/` | `AppCenterShell.swift`（零 TCC 通用外壳）与 `AppCenterHelper.swift`（单一常驻 Helper）、预编译产物 `bin/*` 与双 `.sha256` 指纹 |
| `sdk/` | 三态 `dsh-app-sdk.js`（`llm` / 隐藏会话 `agent` / Helper `stt.record*` & `floating` / 完整 Obsidian `system` / `net.fetch`）、`.d.ts`、`dsh-ui.{css,js}`、`dsh-app-cli.mjs` |
| `scripts/` | `build.mjs`、`check.mjs`、`package-app.mjs` |
| `prompts/`、`templates/app/` | 精简版普通/专业模式提示词与 `schemaVersion: 2` 预置 TS+Git 新 APP 模板 |
| `locale/`、`icon.svg`、`docs/` | 双语元数据、图标与产品/架构/规范/路线图文档 |

## 文档

- [docs/README.md](docs/README.md) — 文档索引与状态约定
- [docs/product.md](docs/product.md) — 产品定义、双模式、展示形态与旗舰应用介绍
- [docs/architecture.md](docs/architecture.md) — 系统架构、Helper 机制、子包/插件生态、Bridge API 与 43 个 RPC 契约
- [docs/app-format.md](docs/app-format.md) — APP 目录、`app.json` v2、三态托管、双二进制编译与 `DSHApp` SDK/CLI
- [docs/roadmap.md](docs/roadmap.md) — 已完成项、待真机验收项、后续规划与未决问题
- [AGENTS.md](AGENTS.md) — 在本仓库工作的 agent 指令

## 许可

MIT，见 [LICENSE](LICENSE)。
