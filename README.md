# APP 中心 · dsh-app-center

为 macOS DSH Desktop 打造的 APP 中心插件：用来发现、创建、安装、打包并管理「依附 DSH 本体、能调用 DSH 能力、也能向 DSH 生态反向暴露能力、支持 **DSH 侧栏融合主视图**、**统一 Helper 悬浮胶囊** 与 **零 TCC 独立 macOS `.app`**」的 **AI 原生 / Agentic 化 macOS APP**（同时也支持构建无需 AI 能力的纯功能 / 工具型 macOS APP）。

当前 v0.8.0 主线已完成**原生 Cordis 4 + Typert + Slots + Store 全栈架构升级**，提供：**4 域 `TypertRemoteService` 与 `ctx.typert` 动态反射发现**（彻底移除旧 `/app-center` RPC 与轮询）、**Per-APP 动态能力暴露引擎**（`provides.actions`：`headless` 隔离脚本 + `ui-rpc` 自动唤醒，内置「随记」`searchNotes` / `openNote` 标杆实现）、**开放式前端 `SlotMap` / `SlotFactoryMap` / `dsh-client-store` 组合架构**、**单一常驻 `DSH App Center Helper.app` 与零 TCC 用户 `.app`**、**可复用 UI 组件包 `@deepseek-ai/dsh-app-ui` 与官方 `@changfenhuang/dsh-genui` 交互图表生态**、**严格两层 AI 分流**、**融合式 34px 侧栏嵌入页**、**Onboarding v3**、**内置旗舰应用（「随记」v2.2.0 +「论文阅读」v2.1.0）**与完整中英双语体验。

## 架构总览

```text
DSH Desktop (macOS)
├─ packages/ (子模块与独立子包)
│  ├─ dsh-better-ptc          Git Submodule：BetterPtc TypertRemoteService + TYPERT 动态发现 + 热切换作用域
│  ├─ dsh-better-ask-user     Git Submodule：BetterAskUserService TypertRemoteService + SlotFactory 'better-ask-user.embedded-panel' + 非作用域降级原版卡片
│  └─ dsh-app-ui              @deepseek-ai/dsh-app-ui（AgentOutputView / ResizablePanel / CompactChatDock / QuickEditOverlay / VoiceButton）
├─ @changfenhuang/dsh-genui   官方 GenUI 插件（cordis.patch.yml 挂载 + Bridge /sdk/genui-assets/ 离线代理 + /embed 嵌入渲染）
├─ builtin-apps/ (内置旗舰应用，默认 sidebar 即装即用)
│  ├─ knowledge-studio        「随记」v2.2.0：100% 原生 Obsidian Vault + 主页图谱 + 可拖拽分栏 + Helper 悬浮胶囊 + GenUI + .docx/.pptx + Per-APP 能力暴露 (searchNotes / openNote)
│  └─ paper-reader            「论文阅读」v2.1.0：全屏书架 + 100% 纯直连 LLM + 双栏语义框选/选择 + 高分表格/公式防重叠 + 可拖拽 Q&A + GenUI
├─ native/ (双 Swift 原生二进制 + 双 SHA-256 防漏编门禁)
│  ├─ bin/dsh-app-helper      单一常驻 Helper.app（唯一麦克风 TCC + 集中全局快捷键 + 非抢焦悬浮胶囊）
│  └─ bin/dsh-app-shell       零 TCC 通用 APP 外壳 + --approval-dialog + --build-panel
├─ dsh-app-center Client (client.js + build-panel.js + ./remote)
│  ├─ Typert Remote + Live Stream：ctx.remote.$mount(TYPERT_REMOTE) + appCenterSettings/watchEvents 实时推送 + dsh-client-store + ctx.appCenterClient
│  ├─ 开放槽位与工厂：8 个 app-center.* 子槽位 + plugins.row.config (SettingsRowEntry) + SlotFactory 'app-center.embedded-app' + 'better-ask-user.embedded-panel'
│  └─ 隐藏会话过滤 (listHiddenSessionIds) + Onboarding v3 / AppList / AppDetail (含暴露能力 Schema) / CreateStudio / SettingsView
└─ dsh-app-center Host (index.js + ./typert + ./types)
   ├─ 4 域 TypertRemoteService (appCenterApps / appCenterBuilds / appCenterHelper / appCenterSettings) + 聚合门面 ctx.appCenter + ctx.typert.register(TYPERT)
   ├─ AppCapabilitiesManager：按 APP 动态注册/回收 app.<appId>/* (jsonSchemaToZod + headless 隔离 Node 子进程 + ui-rpc WS 自动唤醒)
   ├─ HelperManager / AppRegistry / AppInstaller / BuiltinsCatalog / PermissionManager / Scope Coordinator
   ├─ CapabilityBridge (HTTP /v1/llm/* + /v1/capabilities/* + /v1/stt/record/* + /v1/floating/* + /v1/apps/:id/t/:token/(ui|sdk)/* + /sdk/genui-assets/:file + /v1/system/* + /v1/net/fetch + WS /ws)
   └─ Packager (零 TCC Info.plist + SHA-256 .icns 缓存 + TS 增量构建跳过 + ad-hoc codesign)
```

## 核心特性

- **原生 Cordis 4 + Typert 域服务与实时事件流**：
  - 拆分 `appCenterApps`、`appCenterBuilds`、`appCenterHelper`、`appCenterSettings` 4 个标准 `TypertRemoteService` 并提供聚合门面 `ctx.appCenter`；通过 `./typert`、`./remote`、`./types` 导出完整 Zod + JSON Schema，支持其他 DSH 插件 via `ctx.typert` 动态发现与强类型调用；所有写操作远程调用强制 owner 鉴权；`appCenterSettings/watchEvents` 流式推送彻底取代 3 秒轮询与 `CustomEvent`。
- **Per-APP 动态能力暴露（`app.<appId>/*`）**：
  - 任意 APP 可在 `app.json` 中声明 `provides.actions` 与 JSON Schema，APP 中心自动转换为 Zod 校验并动态注册为 Cordis + Typert 服务：
    - `headless`：在独立隔离 Node 子进程中运行 `<appDir>/<handler>`（无需打开 UI，stdin/stdout JSON 协议）；
    - `ui-rpc`：经 Bridge WS 调用前端 `DSHApp.capabilities.registerHandler` 处理器，离线时自动按 `wakeMode` 唤醒/跳转至目标应用。
  - 同步提供 `DSHApp.capabilities.{list,invoke}` 与 Bridge `/v1/capabilities` 接口支持跨 APP 互调。
- **开放式前端 UI 组合（`SlotMap` + `SlotFactoryMap` + `dsh-client-store`）**：
  - 开放 8 个 `app-center.*` 子槽位、注册 `plugins.row.config` 快捷配置行，并通过 `SlotFactory` `'app-center.embedded-app'` 与 `dsh-better-ask-user` 的 `'better-ask-user.embedded-panel'` 实现跨插件 UI 复用；组件层彻底告别裸 `ctx` 透传。
- **单一常驻 Helper 与零 TCC 用户 `.app`**：
  - 将系统麦克风录音（`DSHApp.stt.record*`）、集中式全局快捷键与非抢焦桌面悬浮胶囊（`DSHApp.floating.*`）统一收敛到 `~/.dsh/app-center/helper/DSH App Center Helper.app`；用户 `.app` 不再声明 `NSMicrophoneUsageDescription`，反复迭代重打包永不重复弹窗。
- **可复用 UI 包与官方 GenUI 生态（`packages/dsh-app-ui` + `@changfenhuang/dsh-genui`）**：
  - **`@deepseek-ai/dsh-app-ui`**：提供 `AgentOutputView`、`ResizablePanel`、`CompactChatDock`、`QuickEditOverlay` 与 `VoiceButton`。
  - **官方 `@changfenhuang/dsh-genui`**：在 `cordis.patch.yml` 挂载，Bridge 离线代理 `/sdk/genui-assets/:file`，应用通过 `@changfenhuang/dsh-genui/embed` 渲染交互图表。
- **严格两层 AI 模型分流、全局并发队列与结构化 JSON 稳健输出**：
  - 无状态任务严格走无会话直连 `DSHApp.llm.complete` / `stream`（共享全局 FIFO 并发队列，默认上限 20；结构化 JSON 原生优先、不支持静默回退并自动纠偏重试 3 次）；多轮交互与工具型 Agent 走隐藏标签会话 `DSHApp.agent.*`。
- **内置旗舰推荐应用（`builtin-apps/`）**：
  - **「随记」（`knowledge-studio` v2.2.0）**：100% 原生 Obsidian Markdown Vault、主页万能输入与交互式关系图谱、左右可拖拽分栏、纯 TS `.docx`/`.pptx` 导出、GenUI 图表、Helper 悬浮胶囊，以及完整参考暴露能力 `searchNotes`（`headless`）与 `openNote`（`ui-rpc` 自动唤醒）。
  - **「论文阅读」（`paper-reader` v2.1.0）**：全屏书架首页、100% 纯直连 LLM 翻译管线、左右双栏默认「框选」语义区域匹配、高分表格/公式无碰撞排布、右侧可拖拽 `AgentOutputView` 与 GenUI 交互图表。

## 安装要求

- macOS（仅限 `darwin`）
- DSH Desktop `^0.3.0-rc.4`
- Node.js `>=22`（运行构建、测试、打包 CLI）

可通过 npm 包名 `dsh-app-center` 安装，或在本地开发时选择本仓库根目录安装（克隆时建议 `git clone --recurse-submodules` 或 `git submodule update --init --recursive`）。启用 `app-center` 行即可在左侧栏看到「APP 中心」入口。

## 开发、构建与测试

```sh
npm run build         # esbuild 构建 index.js、typert.host.js、typert.remote-client.js、client.js、build-panel.js 与类型声明
npm run typecheck     # TypeScript 类型检查（Host + Client）
npm run check         # 静态一致性与约束校验（含 Typert/Slots 导出、knowledge-studio 暴露能力、双 Swift SHA-256、零 TCC 与 node --check）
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
3. 推送与版本号严格匹配的 `v<version>` tag（如 `git tag v0.8.0 && git push origin v0.8.0`），CI 将自动在 `macos-latest` 编译验证并以 `--provenance --access public` 发布到 npm 及创建 GitHub Release。

## 仓库结构

| 路径 | 作用 |
|---|---|
| `package.json`、`cordis.patch.yml`、`.gitmodules` | DSH bundle 清单（含 `./typert` / `./remote` / `./types` / `./client` 导出）、插件挂载、双创建预设与子模块配置 |
| `packages/` | `dsh-better-ptc`、`dsh-better-ask-user`（Git Submodules，均已 Typert 化）、`dsh-app-ui`（可复用 UI 包） |
| `builtin-apps/` | 内置旗舰应用：`knowledge-studio`（「随记」v2.2.0，含 `handlers/search-notes.mjs` 与 `openNote`）与 `paper-reader`（「论文阅读」v2.1.0） |
| `src/shared/` | `types.ts`、`json-schema-zod.ts`、`schemas.ts`、`typert.ts`（`TYPERT` 与 `TYPERT_REMOTE`） |
| `src/host/` → `index.js` + `typert.*.js` | `services.ts`（4 域 `TypertRemoteService` + `ctx.appCenter`）、`app-capabilities.ts`（Per-APP 动态能力注册与执行）、HelperManager、Registry、Installer、Builtins、Bridge、Permissions、Packager 与测试 |
| `src/client/` → `client.js` + `build-panel.js` | `contract/slots.ts`（8 子槽位 + `plugins.row.config` + `SlotFactoryMap`）、`store.ts`（`dsh-client-store`）、`SettingsRowEntry.tsx`、Onboarding v3、融合 34px EmbeddedAppView、CreateStudio、AppDetail、SettingsView |
| `skills/uiux-design/`、`skills/dsh-app-builder/` | 创建预设专属设计规范与按需参考配方（含 `provides.actions` 指南）+ TS/Git 脚手架 |
| `native/` | `AppCenterShell.swift`（零 TCC 通用外壳）与 `AppCenterHelper.swift`（单一常驻 Helper）、预编译产物 `bin/*` 与双 `.sha256` 指纹 |
| `sdk/` | 三态 `dsh-app-sdk.js`（`capabilities` / `llm` / 隐藏会话 `agent` / Helper `stt.record*` & `floating` / 完整 Obsidian `system` / `net.fetch`）、`.d.ts`、`dsh-ui.{css,js}`、`dsh-app-cli.mjs` |
| `scripts/` | `build.mjs`、`check.mjs`、`package-app.mjs` |
| `prompts/`、`templates/app/` | 精简版普通/专业模式提示词与 `schemaVersion: 2` 预置 TS+Git 新 APP 模板 |
| `locale/`、`icon.svg`、`docs/` | 双语元数据、图标与产品/架构/规范/路线图文档 |

## 文档

- [docs/README.md](docs/README.md) — 文档索引与状态约定
- [docs/product.md](docs/product.md) — 产品定义、双模式、展示形态与旗舰应用介绍
- [docs/architecture.md](docs/architecture.md) — 系统架构、Cordis + Typert 域服务、Per-APP 能力暴露、Slots/Store 与 Bridge API
- [docs/app-format.md](docs/app-format.md) — APP 目录、`app.json` v2（含 `provides.actions`）、三态托管、双二进制编译与 `DSHApp` SDK/CLI
- [docs/roadmap.md](docs/roadmap.md) — 已完成项、待真机验收项、后续规划与未决问题
- [AGENTS.md](AGENTS.md) — 在本仓库工作的 agent 指令

## 许可

MIT，见 [LICENSE](LICENSE)。
