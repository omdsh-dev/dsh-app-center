# 产品定义：APP 中心

## 一句话

APP 中心是 macOS DSH Desktop 的左侧栏插件，用来发现、创建、打包和管理「依附 DSH 本体、能调用 DSH 能力、拥有独立图标」的 **AI 原生 / Agentic 化 macOS APP**（同时支持无需 AI 能力的纯功能 / 工具型 macOS APP）。

## APP 是什么

已确认并已实现的核心属性：

- **依附 DSH 本体（按需启用）**：通过本地回环 Capability Bridge（HTTP + WebSocket）复用 DSH 的 Agent、远程 STT/TTS（默认 `deepseek-asr` / `deepseek-tts`）、CUA、Schedule、Skills、MCP 与工作区能力，不复制第二套 Agent 循环；构建纯工具型 APP 时可在 `app.json` 中关闭未使用的 AI 能力。
- **独立 macOS 应用**：通过 `scripts/package-app.mjs` 组装并 ad-hoc 签名到 `~/Applications/<Name>.app`，拥有独立图标，可从访达、聚焦或启动台直接打开。
- **默认通用原生外壳 + 开放自定义形态**：
  - 默认形态（**已实现**）：预编译 Swift/AppKit + WKWebView 外壳（`native/bin/dsh-app-shell`），支持主窗口、可置顶悬浮窗（`NSPanel`）、菜单栏常驻托盘、系统通知与全局快捷键。
  - 自定义形态（**已实现契约**）：专业用户可在 `app.json` 中声明 `runtime.type: "custom"`，自选 SwiftUI / Tauri / Electron / Python 等框架，经语言无关的 Bridge API 或 `sdk/dsh-app-cli.mjs` 接入 DSH。
- **自动拉起 DSH**：独立 APP 启动时若 DSH 未运行，会先尝试自动拉起 `DeepSeek Harness` 并轮询健康检查；超时失败再给出清晰提示。
- **统一管理、不占侧栏**：所有 APP 由 APP 中心统一发现、启停、配置权限与管理会话；**每个 APP 不再额外占用 DSH 左侧栏**。

## APP 中心负责什么（已实现）

- 左侧栏入口（`sidebar.panellist`）与独立主面板（`main: app-center`）。
- 首次进入选择用户模式，记忆并在**设置中心**随时切换。
- **混合式首页**：无 APP 时直接呈现即兴创作框与 2×2 macOS 形态微缩预览卡片；有 APP 时展示清爽的 macOS squircle 图标应用库与搜索过滤。
- 极简 **Creation Studio**：用文字或长按语音提出想法 → 展示官方 Timeline 进度 → 在关键决策处以沙盒 HTML 视觉原型卡片互动确认 → 完成后打包到 `~/Applications`。创建预设内嵌 `/uiux-design` 设计规范，保证原型与成品界面的视觉一致性。
- **独立设置中心**：从主界面右上角齿轮按钮进入，集中管理普通/专业协作模式、远程 STT/TTS 状态与一键同步、默认 `cua` 权限策略、本地能力桥接状态，以及在 Finder 中打开源码与安装目录。
- **APP 详情页**：启动、继续对话修改、「更多 ⋯」菜单（重新打包、在 Finder 查看源码/应用包、卸载删除）、只读 AI 能力标签（能力由 AI 在 `app.json` 中自动决策声明，无需用户手动逐项开关），以及统一会话列表（区分 `build` 构建与迭代会话 与 `runtime` 运行记录，点击直达 DSH 对话视图）。
- **高风险权限内联审批**：当 APP 请求桌面自动化（`cua`）且全局/单应用允许询问时，在 APP 中心顶部弹出审批卡片（允许一次 / 始终允许 / 拒绝，60 秒超时）。

## 两种用户模式

| 模式 | 用户定位 | 对应预设 | 行为 |
|---|---|---|---|
| 普通用户（`ordinary`） | 不想关心技术细节 | `app-center-ordinary` | 默认用预设 Swift/WKWebView 外壳，由 DSH 直接决定架构与实现细节、静默处理轻量依赖，通过本地 HTML 视觉原型做直观选择 |
| 专业用户（`professional`） | 需要关心技术细节 | `app-center-professional` | 动手前先讲清方案、技术栈选型（预设外壳或自定义框架）、`app.json` 能力权限、取舍与风险；关键界面通过 HTML 原型确认 |

- 模式**只影响 APP 中心新建/迭代 APP 时选用的预设与提示词**，不影响其他 DSH 会话。
- 首次进入必选；客户端保存在 `localStorage` 键 `dsh-app-center.mode.v1`（值 `ordinary` / `professional`），并通过 `/app-center` RPC 同步到 Host `state.json`。
- 可在**设置中心**（主界面右上角齿轮图标）随时切换。
- 提示词源文本位于 `prompts/ordinary-user.md` 与 `prompts/professional-user.md`（与 `cordis.patch.yml` 中的预设 persona 保持一致）。

## 核心用户流程

1. **首次进入**：点击左侧栏「APP 中心」→ 选择「普通用户」或「专业用户」→ 进入主界面（尚无 APP 时展示真实空态）。
2. **新建 APP**：点击「新建 APP」进入 Creation Studio → 输入想法或长按语音按钮口述 → 启动 `startCreate`，创建 APP 目录与对应模式的创建会话。
3. **协同创作**：
   - 顶部或主区展示官方 Timeline 进度（任务阶段、串行/并行状态）。
   - Agent 需要确认产品方向、视觉风格或交互方案时，写入本地 `prototypes/*.html` 并调用 `ask_user_question`（附带 `visualPath`），Creation Studio 拦截当前会话的提问并在沙盒 `<iframe>` 中渲染可交互对比卡片。
   - 用户可随时用底部输入栏或长按语音补充指令、停止生成，或点击「查看完整会话」跳回原生 DSH 对话视图。
4. **交付与运行**：Agent 更新 `app.json`（v2）并调用打包脚本生成 `~/Applications/<Name>.app`；完成后可直接在 APP 中心启动或查看详情。
5. **管理与权限**：在 APP 详情页查看只读 AI 能力标签、打开 `build` 与 `runtime` 会话、发起迭代、在 Finder 定位或卸载；全局默认 `cua` 策略可在设置中心调整，高风险 `cua` 请求在 `ask` 策略下会在 APP 中心内联弹卡审批。

## 当前范围边界

- **已实现**：macOS（`darwin`）DSH Desktop 插件完整链路、预编译原生外壳、本地能力桥、SDK/CLI、打包签名、双语 UI（简体中文 / English）。
- **暂不包含**：Windows / Linux / 普通 Web 客户端、Developer ID 正式签名与 Apple 公证、在线 APP 市场/自动更新分发、全局跨设备同步。

## 名称与语言

- 中文显示名：**APP 中心**；英文：**App Center**。
- 包名 `dsh-app-center`；入口与主面板 id `app-center`。
- 界面跟随 DSH 语言提供简体中文与 English；文档使用简体中文。
