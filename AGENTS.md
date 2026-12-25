# AGENTS.md — dsh-app-center

这是在这个仓库里工作的 agent 的项目指令。先读完本文件，再读 [docs/README.md](docs/README.md)。

## 项目是什么

**APP 中心**是一个仅限 macOS 的 DSH Desktop 插件，用于发现、创建、安装、打包和管理「依附 DSH 本体、能调用 DSH 能力、支持 **DSH 侧栏融合主视图**、**统一 Helper 悬浮胶囊** 与 **零 TCC 独立 macOS `.app`**」的 macOS APP。

当前主线已完成的核心升级（v0.6.1）：
1. **极速创建链路与提示词去重**：精简 `prompts/*.md`、`skills/dsh-app-builder/SKILL.md`、`cordis.patch.yml` 与 `src/host/presets.ts`，引入 Fast-Track 智能闸门与按需查阅参考文档；草稿目录预置严格 TS + esbuild + Git 工作台工程（`displayMode: "sidebar"`、`hasMainView: true`），`skipSelfVerify` 默认开启；Packager 支持 `.icns` SHA-256 缓存与增量 TS 构建跳过。
2. **外部 APP 多源安装与更新**：`src/host/installer.ts` + `InstallAppModal.tsx` 支持 GitHub、npm、本地压缩包（`.zip`/`.tar.gz`/`.tgz`，严格 zip-slip 防护）与本地文件夹两步预览安装、风险审查及更新检查。
3. **3 种展示形态、融合式 34px 侧栏原位速改与完整文件系统**：支持 `displayMode: 'sidebar' | 'app' | 'both'` 与 `hasMainView`；`sidebar`/`both` 应用动态注册 DSH 侧栏槽位（`app-center-app:<id>`），通过融合式 34px 无边框顶栏 `EmbeddedAppView`（自带原位 `QuickEditOverlay` + 可拖拽 `ResizablePanel` 构建抽屉、悬浮胶囊、刷新、独立窗与设置图标）+ Bridge `/v1/apps/:appId/t/:token/(ui|sdk)/*`、`/sdk/genui-assets/:file`、`/v1/system/{...,delete-file,rename-file,mkdir}`（`listDir` 默认过滤 `.obsidian`/`.trash`）、`/v1/net/fetch` 运行，SDK 自动同步 DSH 宿主题；支持 `updateAppMeta` / `EditAppModal` 编辑名称、简介、图标与展示形态。
4. **单一常驻 Helper、零 TCC 用户 `.app` 与集中式全局快捷键**：`native/AppCenterHelper.swift`（`native/bin/dsh-app-helper` + `.sha256`）与 `src/host/helper-manager.ts` 管理唯一常驻 `~/.dsh/app-center/helper/DSH App Center Helper.app`（`LSUIElement = true`，仅此声明麦克风 TCC，仅二进制哈希变更时才重签）；用户 `.app` `Info.plist` 严禁包含 `NSMicrophoneUsageDescription`（`npm run check` 静态守护）；通过 Bridge `/v1/stt/record/*`、`/v1/floating/*`、`/v1/internal/helper/event` 及设置中心提供统一录音、非抢焦悬浮胶囊与集中快捷键防冲突管理。
5. **可复用 UI 包与官方 GenUI 集成**：`packages/dsh-app-ui`（`@deepseek-ai/dsh-app-ui`：`AgentOutputView`、`ResizablePanel`、`ResizeHandle`、`useResizableWidth`、`CompactChatDock`、`QuickEditOverlay`、`VoiceButton`、`MarkdownRich`、`TimelineView`）与官方 `@changfenhuang/dsh-genui`（在 `cordis.patch.yml` 挂载 `{ id: genui, name: '@changfenhuang/dsh-genui' }`，Bridge 离线代理 `/sdk/genui-assets/:file`，APP 内通过 `@changfenhuang/dsh-genui/embed` `GenuiBlock` + ```` ```dsh-ui ```` 渲染交互图表）。
6. **严格两层 AI 模型、全局并发队列、JSON 自动回退重试与隐藏标签会话架构**：`state.json` 持久化 `appModels`（`primary` 默认 DeepSeek Flash `high`、`auxiliary` 默认 DeepSeek Flash `low`，支持 `setAppModels` 配置与重置）与 `llmMaxConcurrency`（默认 `20`，范围 `1–100`，支持 `setLlmMaxConcurrency` 动态调整）；无状态任务（翻译、摘要、标签、分类、提取）**严格走无会话直连 `DSHApp.llm.complete/stream`**（Bridge `/v1/llm/*` 经全局 abort-safe FIFO `AsyncConcurrencyQueue` 直调 `ctx.llm.stream`，零会话创建；`complete` 支持 `json`/`responseFormat`/`jsonSchema` 原生结构化输出、不支持时静默回退 prompt 模式及默认 3 次自动纠偏重试，返回 `parsedJson`/`jsonMode`/`jsonRetries` 或 `502 LLM_INVALID_JSON`）；多轮对话与工具型 Agent 任务走 **隐藏标签会话**（`DSHApp.agent.{createSession,listSessions,getSessionMessages,updateSession,deleteSession}`，`hidden: true` + `scopeKey`），客户端通过 `listHiddenSessionIds` 自动从 DSH 主对话侧栏隐藏。
7. **动态作用域协同与 Onboarding v3**：`packages/dsh-better-ptc` 与 `packages/dsh-better-ask-user`（Git Submodules）支持运行时热切换动态作用域（`pluginScopes: { betterPtc, betterAsk }`，默认 `app-center-only`）；`cordis.patch.yml` 保持禁用原生 `ui-user-questions` 而由 `dsh-better-ask-user` 对作用域外会话降级为原版官方问答卡片（`better = undefined`）；官方 `@changfenhuang/dsh-genui` 全会话启用；`Onboarding` 升级为 `CURRENT_ONBOARDING_VERSION = 3`。
8. **内置旗舰应用 v2.1.0**：`builtin-apps/knowledge-studio`（「随记」v2.1.0：100% 原生 Obsidian Markdown Vault 支持打开任意本机 Obsidian 目录、极简侧栏 + 顶部「主页」统一输入/关系图谱、主页自动全局对话、左右可拖拽 `ResizablePanel`、GenUI 交互图表、Helper All-in-One 悬浮胶囊与纯 TS `.docx`/`.pptx` 导出）与 `builtin-apps/paper-reader`（「论文阅读」v2.1.0：全屏书架摘要/标签、100% 纯直连 LLM 翻译管线、左右双栏默认「框选 / 选择」语义区域匹配、高分原样表格与复杂公式 + 无碰撞纵向排布与条件词翻译、右侧可拖拽 `AgentOutputView` + GenUI 图表与 `[p.N]` 跳转）。

## 先读什么

- 产品定义与已确认决定：`docs/product.md`
- 架构实现、Helper、子包/视觉插件、Bridge 协议与 43 个 RPC：`docs/architecture.md`
- APP 目录、`app.json` v2、三态托管、双二进制编译与 SDK/CLI：`docs/app-format.md`
- 完成项、后续路线图与未决问题：`docs/roadmap.md`
- 精简模式提示词：`prompts/ordinary-user.md`、`prompts/professional-user.md`
- 共享契约类型：`src/shared/types.ts`

文档用简体中文写；界面文案同时提供简体中文和 English，统一通过 `src/client/locale.ts`（并同步 `locale/zh.json`、`locale/en.json` 插件管理元数据）读取。

## 必须保留的约定

- **仅 macOS、仅 DSH Desktop。** `package.json` 的 `dsh.bundle.platforms` 必须是 `["darwin"]`；Host 在 `process.platform !== 'darwin'` 时直接返回；客户端在 `document.documentElement.dataset.platform !== 'darwin'` 时不注册入口。不要顺手扩到 Windows、Linux 或普通 Web。
- **零 TCC 用户 `.app` 铁律**：用户打包的 `.app` `Info.plist` **严禁**添加 `NSMicrophoneUsageDescription` 或在 `dsh-app-shell` 放开 WebView 媒体采集权限；所有系统麦克风录音、全局快捷键与悬浮胶囊统一走单一常驻 `DSH App Center Helper.app`。
- **严格两层 AI 分流铁律**：无状态任务（翻译、摘要、自动标签、意图分类、单次提取）必须严格调用 `DSHApp.llm.complete/stream`（零会话创建，严禁降级 `createSession`）；多轮交互与工具型 Agent 任务统一使用 `hidden: true` 隐藏标签会话并经 `listHiddenSessionIds` 过滤于 DSH 主侧栏之外。
- **管理模式与动态侧栏**：APP 由 APP 中心统一发现、安装、创建与管理，不在插件内维护第二套 agent 循环；仅当应用 `hasMainView !== false` 且 `displayMode` 为 `'sidebar'` 或 `'both'` 时，才由客户端动态注册对应侧栏槽位（`app-center-app:<appId>`），卸载或切换为 `'app'` 时彻底 dispose 清理。
- **两种用户模式**：
  - `ordinary`（普通用户）：默认使用预设 `native-shell` + 严格 TS 工程与 `sidebar` 嵌入主视图，由 DSH 直接决策并静默处理轻量依赖。
  - `professional`（专业用户）：先简明对齐目标范围、展示形态、技术选型（预设外壳 或 自定义框架 + DSH Bridge HTTP/WS / `sdk/dsh-app-cli.mjs`）、`capabilities` 与风险，再确认实现。
  - 模式记忆：`localStorage` 键 `dsh-app-center.mode.v1`（`ordinary` / `professional`），与 Host `state.json` 同步；引导版本镜像于 `dsh-app-center.onboardingVersion.v1`（`CURRENT_ONBOARDING_VERSION = 3`），可在设置中心随时切换或重开指引。
- **双预设与动态作用域规则（`cordis.patch.yml`）**：
  - **禁用 `ui-user-questions` + 动态作用域官方降级**：`cordis.patch.yml` 保持禁用原生 `ui-user-questions` 以避免 DSH 0.3.0-rc.4 槽位重复注册崩溃与 FIFO 饥饿；`dsh-better-ask-user` 与 `dsh-better-ptc` 根据运行期 `pluginScopes`（默认 `app-center-only`）动态过滤作用域，热切换无需重启 DSH；官方 `@changfenhuang/dsh-genui` 挂载为 `{ id: genui, name: '@changfenhuang/dsh-genui' }` 全会话可用。
  - 创建预设（`app-center-ordinary`、`app-center-professional`）：源自 DSH `0.3.0-rc.4` `presets/ptc.patch.yml`，**仅移除 `planning` 和 `tool-schedule`**，保留 `tool-registry-ptc`、`tool-todo`（驱动 Timeline）、`tool-goal`、`tool-ask-user`，并挂载 `dsh-better-ask-user/visual-mode` 及内置 `skills/`（`uiux-design` + `dsh-app-builder`）。
  - 运行时预设（APP 通过 `POST /v1/agent/sessions` 创建会话时使用）：仅允许原版 `ptc`（默认）、`standard`、`minimal`，不得复用创建预设。
- **远程语音默认配置（STT / TTS）**：`cordis.patch.yml` 声明单例行并将 `speech-to-text` 默认设为 `deepseek-asr`、`text-to-speech` 默认设为 `deepseek-tts`；Host 启动时由 `src/host/voice-setup.ts` 自动探测并切换至远程 API 提供商。
- **视觉原型 Ask 仅走本地 HTML 文件引用**：`ask_user_question` 仅允许附加本地 `.html` / `.htm` 文件路径（`visualPath`、`visualLayout?: 'grid' | 'split' | 'tabs'`、`allowTextOnly?: boolean`），由 Host 做扩展名、`realpath` 防穿越与 256 KiB 限制后，在 `<iframe sandbox="allow-scripts" srcDoc={html} />` 中渲染。
- **统一数据与产物路径**：
  - APP 源码目录与清单：`~/.dsh/app-center/apps/<appId>/`（可用 `DSH_APP_CENTER_DIR` 覆盖数据根目录）。
  - Helper 与运行态凭据：`~/.dsh/app-center/helper/DSH App Center Helper.app`、`helper-runtime.json`（`0600`）、`runtime.json`（`0600`）、`tokens.json`（`0600`，`timingSafeEqual`）、`state.json`、`app-sessions.json`、`.icon-cache/`。
  - 打包产物：`~/Applications/<Name>.app`（可用 `DSH_APP_CENTER_APPLICATIONS_DIR` 覆盖）。
- **能力声明与分级权限模型**：`app.json` 声明最小 `capabilities`（`agent` / `stt` / `tts` / `cua` / `schedule` / `mcp` / `skills` / `workspace`），UI 以只读标签展示；高风险 `cua` 叠加全局 `defaultCuaPolicy`（`ask` / `deny`）与单应用 `permissions.cuaPolicy`（`ask` / `allow_always` / `deny`），默认 `ask` 并在 60 秒内审批。

## 代码地图与 DSH 约束

- `package.json`、`cordis.patch.yml`、`.gitmodules`：DSH bundle 清单、子模块与插件挂载配置（`files` 包含 `builtin-apps`、构建产物、`native/bin/dsh-app-shell*`、`native/bin/dsh-app-helper*`、`sdk`、`skills`、`docs`、`prompts`、`templates`、`scripts`）。
- `packages/`：
  - Git Submodules：`packages/dsh-better-ptc` 与 `packages/dsh-better-ask-user`（动态作用域过滤 API）。
  - 独立子包：`packages/dsh-app-ui`（`@deepseek-ai/dsh-app-ui`，含 `ResizablePanel`）；官方交互图表插件直接依赖 `@changfenhuang/dsh-genui`。
- `builtin-apps/`：预构建内置旗舰应用 v2.1.0 `knowledge-studio/`（「随记」）与 `paper-reader/`（「论文阅读」）。
- `skills/uiux-design/`、`skills/dsh-app-builder/`：内嵌于创建预设的设计规范与按需参考配方、一键 TS+Git 脚手架 `scripts/init-app.mjs`（支持 `--display-mode <sidebar|app|both>`）。
- `src/shared/types.ts`：Host / Client / Bridge 共享类型与 43 个 `/app-center` RPC 契约（严格遵循 DSH `0.3.0-rc.4` Connection RPC `{ ok: true, value }` / `{ ok: false, error }` 信封）。
- `src/host/` → 由 `scripts/build.mjs`（esbuild）打包为 `index.js`（ESM）：
  - `index.ts`、`helper-manager.ts`、`registry.ts`、`installer.ts`、`builtins.ts`、`packager.ts`、`bridge.ts`、`bridge-system.ts`、`permissions.ts`、`rpc.ts`、`presets.ts`、`voice-setup.ts`、`visual-files.ts`、`live-activity.ts`、`diagnostics.ts`、`types-dsh.ts`、`host.test.mjs`。
- `src/client/` → 由 `scripts/build.mjs` 打包为 `client.js`（外层包裹 `window.__ModuleLoader__.load({ id: "dsh-app-center", ... })`，仅 external `react` 与 `react/jsx-runtime`）与 `build-panel.js`（供独立 Swift `--build-panel` 浮窗复用 `AgentOutputView`）：
  - `index.ts`、`AppCenterPage.tsx`、`Onboarding.tsx`、`AppList.tsx`、`BuiltinAppsSection.tsx`、`InstallAppModal.tsx`、`EditAppModal.tsx`、`EmbeddedAppView.tsx`、`AppDetail.tsx`、`SettingsView.tsx`、`StarterPreviewGrid.tsx`、`CreateStudio.tsx`、`BuildStreamView.tsx`、`IdeaComposer.tsx`、`ModelSelector.tsx`、`VisualAskCard.tsx`、`TimelineView.tsx`、`VoiceHoldButton.tsx`、`PermissionBanner.tsx`、`rpc.ts`、`wav.ts`、`locale.ts`、`styles.ts`、`icons.tsx`、`types.ts`、`build-panel-entry.tsx`。
- `native/`：`AppCenterShell.swift`、`AppCenterHelper.swift`、`build.sh`、预编译产物 `native/bin/dsh-app-shell` 与 `native/bin/dsh-app-helper` 及对应源码 SHA-256 指纹 `native/bin/dsh-app-shell.sha256`、`native/bin/dsh-app-helper.sha256`。
- **双 Swift 编译强约束（防漏编）**：每次修改 `native/AppCenterShell.swift` **或** `native/AppCenterHelper.swift` 后**必须运行 `./native/build.sh`** 重新编译、ad-hoc 签名、刷新两份 `.sha256` 并通过 `--version` / `--self-test`；`npm run check` 自动校验两份指纹一致性。
- `sdk/`：`dsh-app-sdk.js`（支持原生外壳、DSH 嵌入 iframe 与 Helper 悬浮窗，提供 `llm` / 隐藏会话 `agent` / Helper `stt.record*` & `floating` / 完整 Obsidian `system.{...,deleteFile,renameFile,mkdir}` / `net.fetch` / 宿主题同步）、`dsh-app-sdk.mjs`、`dsh-app-sdk.d.ts`、`dsh-ui.css`、`dsh-ui.js`、`dsh-quick-edit.js`、`dsh-app-cli.mjs`、`sdk.test.mjs`。
- `scripts/`：`build.mjs`、`check.mjs`、`package-app.mjs`。
- `templates/app/`：新建 APP 的 schemaVersion 2 预置 TS + Git + `displayMode: "sidebar"` + `hasMainView: true` 可复制骨架。
- **Cordis 4 严格注入约束**：Host 与 Client 均禁止在未声明 `inject` 的前提下直接读取 `ctx.<service>`；可选服务统一通过 `ctx.get(...)` / `getHostService(...)` / `getClientService(...)` 或 `ctx.inject([...], ...)` 获取。
- 界面遵循 `/uiux-design` 规范与 DSH 宿主令牌映射：只能使用 DSH 主题 token（`--dsw-alias-*`、`--dsw-radius-*`、`--dsw-elevation-*` 映射至作用域 `--ui-*`），禁止写死 hex / rgb 颜色；采用同心双托盘结构、零左侧彩条、无过冲克制动效与标准密度（`13.5px/20px`、`tabular-nums`）；class 统一加 `dsh-app-center-` 前缀；禁止导入 DSH Client UI primitives；禁止修改 DSH 本体或给 `document.body` 追加节点。
- 不要直接写用户 profile 的 `package.json` / `cordis.patch.yml`；安装或重载应走 `plugin_manager` 的 bundle 操作。
- 保持最小改动与 KISS，不要引入不必要的运行时依赖或状态管理框架。

## 常用命令

```sh
npm run build         # esbuild 构建 index.js + client.js + build-panel.js
npm run typecheck     # tsc 分别校验 tsconfig.host.json 与 tsconfig.client.json
npm run check         # 静态一致性与约束校验（含双 Swift SHA-256 防漏编、零 TCC 校验与 node --check）
DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL=1 npm test   # 运行 src/host/*.test.mjs 与 sdk/*.test.mjs 单测
./native/build.sh     # 编译、ad-hoc 签名、刷新双 .sha256 并自测 dsh-app-shell 与 dsh-app-helper
node scripts/package-app.mjs <appId>   # 将指定 APP 组装并签名到 ~/Applications
```

## CI 与 Tag 自动发版（npm Trusted Publishing / OIDC）

仓库已配置两条 `macos-latest` GitHub Actions 工作流（`.github/workflows/ci.yml` 与 `.github/workflows/release.yml`），并在 npmjs.com 绑定了 Trusted Publisher (OIDC)：

1. 若 `packages/*`（`dsh-better-ask-user` / `dsh-better-ptc` / `dsh-app-ui`）有新改动，**先发布对应依赖包到 npm**，并在本仓库执行 `pnpm install --registry=https://registry.npmjs.org` 刷新 `pnpm-lock.yaml`；禁止向 npm 发布含 `link:` / `file:` / `workspace:` 的依赖。
2. 更新 `package.json` 中的 `version`，确保 `src/` / `native/` / `packages/` / `builtin-apps/` 构建产物已同步且本地全量检查通过。
3. 提交并推送到 `main`，等待 CI 变绿后打 `v<version>` tag 并推送即可自动发布到 npm 并创建 GitHub Release。

## 修改之后

1. 若修改了 `native/AppCenterShell.swift` 或 `native/AppCenterHelper.swift`，**必须先运行 `./native/build.sh`**。
2. 若修改了 `src/` 或 `sdk/`，运行 `npm run build && npm run typecheck && npm run check && DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL=1 npm test`。
3. 行为、API、manifest 或目录边界有变化时，同步更新 `docs/`、`README.md`、`prompts/`、`skills/` 和 `templates/app/`。
4. 若改了界面或端到端流程，在 DSH Desktop 真机窗口中核验：Onboarding v3 → Helper 状态/全局快捷键/悬浮胶囊 → 融合 34px 侧栏与可拖拽原位速改 → 「随记」与「论文阅读」v2.1.0 → 外部应用安装与元数据编辑。
5. 若需要新的产品决定（如跨平台支持、正式签名/公证、分发策略等），先与用户确认；不要自行拍板。
