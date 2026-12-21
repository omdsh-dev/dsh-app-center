# AGENTS.md — dsh-app-center

这是在这个仓库里工作的 agent 的项目指令。先读完本文件，再读 [docs/README.md](docs/README.md)。

## 项目是什么

**APP 中心**是一个仅限 macOS 的 DSH Desktop 插件，用于发现、创建、打包和管理「依附 DSH 本体、能调用 DSH 能力、拥有独立图标」的 macOS APP。APP 中心本身注册在 DSH 的左侧栏；每个 APP 不再额外占一个 DSH 侧栏入口。

当前版本（`0.3.0`）已完成**完整桌面应用体验升级与 npm 公开发布**：TypeScript + esbuild 构建体系、Host 注册表/权限/本地能力桥/自动排障/`.app` 打包器、双创建预设（`app-center-ordinary` / `app-center-professional`）、预编译 Swift/AppKit + WKWebView 通用原生外壳（`native/bin/dsh-app-shell`，支持无边框/毛玻璃/文件读写/标题栏快捷编辑/独立 CUA 浮窗审批）、内置 Web Components 与快捷编辑浮层（`sdk/`）、极简 Creation Studio、APP 详情与统一会话列表（`build` / `runtime`）。静态校验、类型检查、构建、自动化单测与 macOS CI 均已通过；DSH Desktop 真机窗口里的端到端交互验收仍待用户执行。

## 先读什么

- 产品定义与已确认决定：`docs/product.md`
- 架构实现、Bridge 协议与边界：`docs/architecture.md`
- APP 目录、`app.json` v2、SDK/CLI 与启动规范：`docs/app-format.md`
- 完成项、后续路线图与未决问题：`docs/roadmap.md`
- 模式提示词：`prompts/ordinary-user.md`、`prompts/professional-user.md`
- 共享契约类型：`src/shared/types.ts`

文档用简体中文写；界面文案同时提供简体中文和 English，统一通过 `src/client/locale.ts`（并同步 `locale/zh.json`、`locale/en.json` 插件管理元数据）读取。

## 必须保留的约定

- **仅 macOS、仅 DSH Desktop。** `package.json` 的 `dsh.bundle.platforms` 必须是 `["darwin"]`；Host 在 `process.platform !== 'darwin'` 时直接返回；客户端在 `document.documentElement.dataset.platform !== 'darwin'` 时不注册入口。不要顺手扩到 Windows、Linux 或普通 Web。
- **管理模式**：APP 由 APP 中心发现、创建和管理；每个 APP 不占 DSH 侧栏，也不在插件内维护第二套 agent 循环。
- **两种用户模式**：
  - `ordinary`（普通用户）：默认使用预设 Swift/AppKit + WKWebView 外壳（`ui/index.html` + `window.DSHApp`），由 DSH 直接决策并静默处理轻量依赖。
  - `professional`（专业用户）：先讲清目标范围、技术栈选型（预设外壳 或 自定义 Swift/Tauri/Electron/Python + DSH Bridge HTTP/WS / `sdk/dsh-app-cli.mjs`）、`capabilities` 与风险，再确认实现。
  - 模式记忆：客户端保留 `localStorage` 键 `dsh-app-center.mode.v1`（值为 `ordinary` / `professional`），并通过 RPC 与 Host `state.json` 同步；可在**设置中心**（主界面右上角齿轮按钮）随时切换。
- **双预设规则（`cordis.patch.yml`）**：
  - 创建预设（`app-center-ordinary`、`app-center-professional`）：从 DSH `0.3.0-rc.4` 原版 `presets/ptc.patch.yml` 复制，**仅移除 `planning` 和 `tool-schedule`**，保留 `tool-registry-ptc`、`tool-todo`（驱动官方 Timeline）、`tool-goal`、`tool-ask-user`，并挂载 `dsh-better-ask-user/visual-mode`（且 Host 侧通过 `ctx.betterAskUser.requireVisualForPreset` 绑定强制视觉模式）。
  - 创建模式专属设计规范：仅在双创建预设的 `skill-filesystem` `config.customSkillDirs` 中挂载内置 `skills/uiux-design/`（零影响其他 DSH 会话），引导所有 HTML 原型与最终 APP 界面遵循 `/uiux-design` 规范。
  - 运行时预设（已打包 APP 通过 `POST /v1/agent/sessions` 创建会话时使用）：仅允许原版 `ptc`（默认）、`standard`、`minimal`，不得复用创建预设。
- **远程语音默认配置（STT / TTS）**：`cordis.patch.yml` 声明单例行并将 `speech-to-text` 默认设为 `deepseek-asr`、`text-to-speech` 默认设为 `deepseek-tts`；Host 启动时由 `src/host/voice-setup.ts`（`bindRemoteVoiceSetup`）以 Cordis 4 安全方式自动探测并切换至远程 API 提供商。
- **定位**：主打构建 **AI 原生 / Agentic 化的 macOS 桌面 APP**（复用 DSH Agent、远程 STT/TTS、CUA、Schedule、Skills/MCP），同时也欢迎不需要 AI 能力的纯功能/工具型 macOS APP（在 `app.json` 中关闭不用的 AI 能力）。
- **视觉原型 Ask 仅走本地 HTML 文件引用**：`ask_user_question` 仅允许附加本地 `.html` / `.htm` 文件路径（`visualPath`、`visualLayout?: 'grid' | 'split' | 'tabs'`、`allowTextOnly?: boolean`），由 Host 做扩展名、`realpath` 防穿越/防符号链接逃逸与 256 KiB 体积限制后，在 `<iframe sandbox="allow-scripts" srcDoc={html} />` 中渲染。
- **统一数据与产物路径**：
  - APP 源码目录与清单：`~/.dsh/app-center/apps/<appId>/`（可用 `DSH_APP_CENTER_DIR` 覆盖数据根目录）。
  - 运行态与凭据：`~/.dsh/app-center/runtime.json`（`0600`）、`tokens.json`（`0600`，`timingSafeEqual`）、`state.json`、`app-sessions.json`（区分 `build` / `runtime` 会话标签）。
  - 打包产物：`~/Applications/<Name>.app`（可用 `DSH_APP_CENTER_APPLICATIONS_DIR` 覆盖）。
- **能力声明与展示**：由创建 agent 在 `app.json` 中按需声明最小 `capabilities`；用户界面不再提供手动 8 项能力开关矩阵，仅在 APP 卡片与详情页以只读标签安静展示已启用的 AI 能力（省略 `workspace`，纯本地工具无标签行）。
- **分级权限模型**：`app.json` 声明 `capabilities`（`agent` / `stt` / `tts` / `cua` / `schedule` / `mcp` / `skills` / `workspace`）。常规能力按清单开关放行；高风险能力 `cua` 额外受全局 `defaultCuaPolicy`（`ask` / `deny`，于设置中心配置，保存在 `state.json`）及单应用 `permissions.cuaPolicy`（`ask` / `allow_always` / `deny`）管控，默认 `ask` 并在 APP 中心内联弹卡审批（60 秒超时）；当全局为 `deny` 且未授予单应用 `allow_always` 时直接拒绝。

## 代码地图与 DSH 约束

- `package.json`：DSH bundle 清单（`0.3.0`，`engines.dsh: "^0.3.0-rc.4"`，`dependencies` 声明已发布的 `dsh-better-ptc` / `dsh-better-ask-user`）；`cordis.patch.yml`：禁用默认 `ui-user-questions`，插入 `dsh-better-ptc`、`dsh-better-ask-user`、`timeline-experimental`（`@deepseek-ai/dsh-timeline`）、语音输入/朗读单例行（默认 `deepseek-asr` / `deepseek-tts`）、`app-center` 与双创建预设。
- `skills/uiux-design/`：内嵌于创建预设的 UI/UX 生产设计规范（`SKILL.md`、`assets/tokens.css`、`references/01..06`）。
- `src/shared/types.ts`：Host / Client / Bridge 共享类型与 16 个 `/app-center` RPC 契约（严格遵循 DSH `0.3.0-rc.4` Connection RPC `{ ok: true, value }` / `{ ok: false, error: { code, message, details } }` 信封）。
- `src/host/` → 由 `scripts/build.mjs`（esbuild）打包为 `index.js`（ESM）：
  - `index.ts`、`registry.ts`、`packager.ts`、`bridge.ts`、`permissions.ts`、`rpc.ts`、`presets.ts`、`voice-setup.ts`、`visual-files.ts`、`types-dsh.ts`、`host.test.mjs`。
- `src/client/` → 由 `scripts/build.mjs`（esbuild）打包为 `client.js`（外层包裹 `window.__ModuleLoader__.load({ id: "dsh-app-center", ... })`，仅 external `react` 与 `react/jsx-runtime`）：
  - `index.ts`、`AppCenterPage.tsx`、`Onboarding.tsx`、`AppList.tsx`、`AppDetail.tsx`、`SettingsView.tsx`、`StarterPreviewGrid.tsx`、`CreateStudio.tsx`、`VisualAskCard.tsx`、`TimelineView.tsx`、`VoiceHoldButton.tsx`、`PermissionBanner.tsx`、`rpc.ts`、`wav.ts`、`locale.ts`、`styles.ts`、`icons.tsx`、`types.ts`。
- `native/`：`AppCenterShell.swift`、`build.sh`、预编译产物 `native/bin/dsh-app-shell`（零外部依赖 Swift/AppKit + WKWebView 通用外壳）。
- `sdk/`：`dsh-app-sdk.js`（双模 Browser `window.DSHApp` + Node ESM）、`dsh-app-sdk.d.ts`、`dsh-app-cli.mjs`、`sdk.test.mjs`。
- `scripts/`：`build.mjs`（构建）、`check.mjs`（静态一致性校验）、`package-app.mjs`（打包签名 `.app` CLI）。
- `templates/app/`：新建 APP 的 schemaVersion 2 可复制骨架（`app.json`、`ui/index.html`、`ui/floating.html`、`icon.svg`、`AGENTS.md`、`README.md`、`docs/README.md`，内置 `/uiux-design` 视觉范例）。
- 客户端只注册两个槽位：`sidebar.panellist`（`id: 'app-center'`，`order: 20`）和 keyed `main`（`key: 'app-center'`）。通过 `appCenterAskInterceptor` 服务与 `dsh-better-ask-user` 协作，确保 `CreateStudio` 仅在挂载期间确定性地接管 `activeSessionId` 的 `user-questions/request`，其余会话一律 `next()` 放行。
- **Cordis 4 严格注入约束**：Host 与 Client 均禁止在未声明 `inject` 的前提下直接读取 `ctx.<service>`；可选服务统一通过 `ctx.get(...)` / `getHostService(...)` / `getClientService(...)` 或 `ctx.inject([...], ...)` 获取。
- 界面遵循 `/uiux-design` 规范与 DSH 宿主令牌映射：只能使用 DSH 主题 token（`--dsw-alias-*`、`--dsw-radius-*`、`--dsw-elevation-*` 映射至作用域 `--ui-*`），禁止写死 hex / rgb 颜色；采用同心双托盘结构、零左侧彩条、无过冲克制动效与标准密度（`13.5px/20px`、`tabular-nums`）；class 统一加 `dsh-app-center-` 前缀；样式通过组件内 `<style>` 注入并随卸载清理；禁止导入 DSH Client UI primitives；禁止修改 DSH 本体或给 `document.body` 追加节点。
- 不要直接写用户 profile 的 `package.json` / `cordis.patch.yml`；安装或重载应走 `plugin_manager` 的 bundle 操作。
- 保持最小改动与 KISS，不要引入不必要的运行时依赖或状态管理框架。

## 常用命令

```sh
npm run build         # esbuild 构建 index.js + client.js
npm run typecheck     # tsc 分别校验 tsconfig.host.json 与 tsconfig.client.json
npm run check         # 静态一致性与约束校验（含 node --check）
DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL=1 npm test   # 运行 src/host/*.test.mjs 与 sdk/*.test.mjs 单测（无头模式禁止弹系统浮窗）
./native/build.sh     # 编译、ad-hoc 签名并自测 native/bin/dsh-app-shell
node scripts/package-app.mjs <appId>   # 将指定 APP 组装并签名到 ~/Applications
```

## CI 与 Tag 自动发版（npm Trusted Publishing / OIDC）

仓库已配置两条 `macos-latest` GitHub Actions 工作流，并在 npmjs.com 绑定了 **Trusted Publisher (OIDC)**（`omdsh-dev/dsh-app-center` → `.github/workflows/release.yml`，无需配置 `NPM_TOKEN` Secret）：

- **持续集成（`.github/workflows/ci.yml`）**：`main` push 与 PR 自动执行 `pnpm install --frozen-lockfile` → `./native/build.sh` → `pnpm run build` → `pnpm run typecheck` → `pnpm run check` → `DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL=1 pnpm test` → `npm pack --dry-run`。
- **Tag 自动发版（`.github/workflows/release.yml`）**：推送 `v*` tag 自动触发，流程依次为：校验 tag 与 `package.json` 版本一致 → 在 `macos-latest` 重新编译/签名/自测 `native/bin/dsh-app-shell` 并跑完所有校验与测试 → 通过 OIDC 以 `--provenance --access public` 发布到 npm → 自动创建对应 GitHub Release。

**标准发版步骤**：

1. 若依赖的 `dsh-better-ask-user` 或 `dsh-better-ptc` 有本地新改动，**先发布对应依赖包到 npm**，并在本仓库执行 `pnpm install --registry=https://registry.npmjs.org` 刷新 `pnpm-lock.yaml`；禁止向 npm 发布含 `link:` / `file:` 的依赖。
2. 更新 `package.json` 中的 `version`（如 `0.3.1` 或预发布号 `0.3.1-alpha.1`），确保 `src/` / `native/` 构建产物已同步且本地全量检查通过。
3. 提交并推送到 `main`，等待 CI 变绿：
   ```sh
   git push origin main
   ```
4. 打与 `package.json` 版本号严格一致的 `v<version>` tag 并推送，自动触发发版：
   ```sh
   git tag v0.3.1 && git push origin v0.3.1
   ```

**发版约定**：
- **Tag 与版本强校验**：tag 必须为 `v<package.json.version>`，否则工作流直接中止。
- **Dist-tag 规则**：版本号包含 `-`（如 `0.3.1-alpha.1`）自动发布到 npm `alpha` dist-tag，并将 GitHub Release 标为 Prerelease；正式版本号自动发布到 `latest`。
- **幂等与预演**：若该版本已存在于 npm，工作流会自动跳过 `npm publish`（仅补建缺失的 GitHub Release）；也可以在 GitHub Actions 页面通过 `workflow_dispatch`（默认 `dry_run: true`）预演发版打包。

## 修改之后

1. 若修改了 `src/`，运行 `npm run build && npm run typecheck && npm run check && npm test`；若修改了 `native/`，额外运行 `./native/build.sh`。
2. 行为、API、manifest 或目录边界有变化时，同步更新 `docs/`、`README.md`、`prompts/` 和 `templates/app/`。
3. 若改了界面或端到端创建流程，在 DSH Desktop 真机窗口中核验：左侧栏入口 → 首次模式选择/切换 → 列表与详情 → Creation Studio（Timeline、视觉原型 Ask、语音输入）→ 打包启动与权限审批。
4. 若需要新的产品决定（如跨平台支持、正式签名/公证、分发策略等），先与用户确认；不要自行拍板。

## 当前验证状态与限制

- 自动化校验已覆盖：Host/SDK 单元与集成测试（`npm test`）、TypeScript 类型检查、静态约束校验（`scripts/check.mjs`）、`dsh-app-shell --self-test` 与 ad-hoc 签名校验。
- 尚无自动化 DOM/E2E 浏览器测试；DSH Desktop 窗口内的完整交互链路（特别是麦克风实测 STT、系统通知、全局快捷键与高风险 `cua` 真实弹窗审批）需在真实 macOS 桌面环境人工验收。
- 本地打包当前使用 ad-hoc 签名（`codesign --force --deep --sign -`），不包含 Developer ID 正式签名与 Apple 公证。
