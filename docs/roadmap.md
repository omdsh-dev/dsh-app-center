# 路线图与未决问题

## 已完成（`0.2.0`，代码与自动化验证通过）

- **工程与构建体系**：TypeScript + esbuild 构建管线（`scripts/build.mjs`），产出 `index.js`（Host ESM）与 `client.js`（DSH ModuleLoader 封装），完整静态一致性校验（`scripts/check.mjs`，476/476）。
- **Host 核心能力**（`src/host/`）：
  - `AppRegistry`：管理 `~/.dsh/app-center/apps/<appId>/`、schemaVersion 1/2 `app.json`、`0600` 分 APP `tokens.json`、`state.json`、`app-sessions.json`（`build` / `runtime` 会话标签）。
  - `CapabilityBridge`：`127.0.0.1:0` 回环 HTTP `/v1/*` + RFC 6455 WebSocket `/ws`（自动写入与清理 `runtime.json`），完整封装 `agent`、`stt`、`tts`、`cua`、`schedule`、`skills`、`mcp`。
  - `PermissionManager`：manifest 显式声明 + `cua` 高风险能力分级交互审批（`allow_once` / `allow_always` / `deny` / 60s 超时）。
  - `Packager` & `scripts/package-app.mjs`：组装 `~/Applications/<Name>.app`（`Info.plist`、`AppIcon.icns`、`0600` `app-runtime.json`、SDK）并 ad-hoc 签名。
  - `/app-center` 所有者鉴权 RPC（13 个方法）与 `readVisualFile` 安全 HTML 读取。
- **双预设与视觉原型 Ask**：
  - `cordis.patch.yml`：禁用 `ui-user-questions`，挂载 `dsh-better-ptc`、`dsh-better-ask-user`、`@deepseek-ai/dsh-timeline` 与双创建预设（`app-center-ordinary` / `app-center-professional`，均基于原版 `ptc.patch.yml` 仅移除 `planning` 与 `tool-schedule`，并挂载 `dsh-better-ask-user/visual-mode`）。
  - Host `ctx.betterAskUser.requireVisualForPreset` 钩子强制约束视觉原型问答。
- **原生通用外壳与 SDK/CLI**：
  - `native/AppCenterShell.swift` → 预编译产物 `native/bin/dsh-app-shell`（Swift/AppKit + WKWebView、主窗口/悬浮窗/托盘/通知/快捷键/自动拉起 DSH），`--self-test` 14/14 通过且 `codesign --verify` 有效。
  - `sdk/dsh-app-sdk.js`（Browser `window.DSHApp` + Node ESM）、`dsh-app-sdk.d.ts`、`dsh-app-cli.mjs`，测试 7/7 通过。
- **Client UI**（`src/client/`）：
  - 首次模式选择与页头切换（`localStorage` + Host `state.json` 同步）。
  - APP 列表（含真实空态）、APP 详情（启动/重新打包/迭代/卸载/8 项能力开关/统一 `build` & `runtime` 会话）、内联权限审批条。
  - 极简 Creation Studio：官方 Timeline 进度视图、沙盒 HTML 视觉原型卡片（仅拦截 `activeSessionId`）、长按语音输入（16 kHz PCM16 WAV + STT）、一键「查看完整会话」。
  - 全量简体中文 / English 双语字典（173 对匹配键）与纯 DSH `--dsw-alias-*` 主题 token。
- **自动化测试**：`npm test` 13/13 通过（Host + SDK）；关联仓库 `dsh-better-ask-user` 视觉模式 103 passed, 0 failed（7 skipped）。

## 待真机人工验收

- 在真实 macOS DSH Desktop 窗口安装/重载 bundle，完整走查：
  1. 左侧栏入口 → 首次选择普通/专业模式 → 刷新/重开记忆 → 页头切换。
  2. 普通模式新建真实 APP：Timeline 渲染、沙盒 HTML 原型卡片对比选择与放大预览、长按麦克风实测 STT、完成后打包到 `~/Applications`。
  3. 专业模式新建/迭代流程：先输出方案与取舍再确认。
  4. 独立 `.app` 双击启动、悬浮窗、菜单栏托盘、系统通知、全局快捷键、DSH 未启动时自动拉起。
  5. 高风险 `cua` 请求触发 APP 中心内联审批卡片及 3 种决策结果。

## 后续候选路线图（规划）

- **APP 生态与体验增强**：APP 分类/搜索、图标自定义编辑器、创建过程原型历史对比回看。
- **正式分发与签名**：Developer ID 正式签名、Apple 公证（notarization）、APP 自动更新与导入/导出。
- **更多语言与 SDK**：面向自定义框架的 Python / Swift 原生轻量 SDK 封装模板。
- **跨平台评估**：如用户提出需求，再评估 Windows / Linux 桌面端的原生外壳与打包方案（当前严格限定 macOS）。

## 未决问题（需要用户决策后再推进）

1. **「DSH 特色」能力标准清单**：是否要将一组固定的 DSH 特色体验写入产品标准与新建模板引导？
2. **正式签名、公证与分发策略**：当前仅本地 ad-hoc 签名，未来是否需要接入团队签名证书或在线分发？
3. **跨设备模式/APP 同步**：当前模式记录与 APP 目录均为本机状态，是否需要云端或 profile 级同步？
4. **跨平台支持优先级**：Windows / Linux / 远程 Web 客户端是否在后续计划内？
