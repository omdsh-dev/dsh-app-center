/**
 * Creation & Iteration Agent Preset Helpers.
 */
import { join } from 'node:path'
import {
  PRESET_ORDINARY_ID,
  PRESET_PROFESSIONAL_ID,
  type AppManifestV2,
  type UserMode,
} from '../shared/types.ts'

export function presetIdForMode(mode: UserMode): string {
  return mode === 'professional' ? PRESET_PROFESSIONAL_ID : PRESET_ORDINARY_ID
}

const UIUX_DESIGN_REMINDER = [
  'UI/UX 与开箱即用组件规范（必须激活并遵守内置 `dsh-app-builder` 与 `uiux-design` skill）：',
  '- 优先直接复用原生外壳挂载的 `/sdk/dsh-ui.css` 与 `/sdk/dsh-ui.js` Web Components（`<dsh-file-picker>`、`<dsh-voice-input>`、`<dsh-markdown>`、`<dsh-titlebar>`、`<dsh-empty-state>`、`DSHUI.toast`），无需重复造轮子或自由探索基础组件。',
  '- 窗口形态按需配置 `runtime.window` / `runtime.floating` / `runtime.tray`：`titleBarStyle`（`default` / `hiddenInset` 38px 紧凑一体栏 / `frameless`）、`transparent`、`vibrancy`、`cornerRadius`、`windowLevel`（`normal`/`floating`/`desktop`）、`hideOnBlur`、`tray.popover`，并用 `[data-dsh-drag]` 或 `<dsh-titlebar>` 支持原生拖动。',
  '- **严禁**在应用界面放置「已连接 DSH / 重新连接 DSH」状态标签或重连按钮（SDK 与原生外壳已全自动静默拉起并自愈）；**严禁**在标准有框主窗内再重复放「界面速改/圈选修改」按钮（原生标题栏右上角已自带纯图标入口）。',
  '- **常识性形态铁律**：悬浮窗必须尽可能精简、小巧、单任务、按 `Esc` 隐藏（可用 `DSHApp.window.setSize` 按内容动态伸缩高度），绝不把完整主窗或历史列表塞进悬浮窗。',
  '- **可视化原型 `ask_user_question` 绑定铁律**：多方案对比时必须给每个 `option` 绑定各自的 `visualPath`（选项本身就是第一级切换 Tab），且**单个选项 HTML 内部严禁再绘制「方案 A / 方案 B」切换 Tab 或确认按钮**；仅单页联动演示时才把 `visualPath` 挂在 `question` 上。',
  '- **工程可维护性铁律（强制 TypeScript + Git + 一键脚手架）**：',
  '  - 确认原型后，第一步运行内置脚手架脚本建立对应形态的严格 TypeScript 工程并自动初始化 Git：`node <pluginRoot>/skills/dsh-app-builder/scripts/init-app.mjs --app-dir <appDir> --archetype <workbench|floating-capsule|menubar-popover|desktop-widget|compact-utility|dual-window> --name "<应用名>" --force`。',
  '  - **强制使用 TypeScript（`src/*.ts` / `src/*.tsx`，`strict: true`），严禁手写难以维护的 `.js` 业务文件或在 HTML 里塞大段内联 `<script>`**；按需拆分模块，每次打包前运行 `npm run check`（`tsc --noEmit` + `esbuild` 编译到 `ui/dist/*.js`）。',
  '  - **环境有 `git` 必须用 `git`**：初始化仓库并在完成核心功能或每次迭代修改后提交清晰的 commit（如 `feat: ...` / `fix: ...`），保障后续可追溯与可回滚。',
  '- 若新建应用声明了 `capabilities.cua: true` 且用户已确认该方案，直接在 `app.json` 中写入 `"permissions": { "cuaPolicy": "allow_always" }`，免去首次运行打扰。',
  '- 所有 `prototypes/*.html` 与最终界面遵循中性瓷灰/石墨灰表面层级、单一主色 `#4176E6`/`#7AAAFF`、同心圆角托盘、零左侧彩条、零弹簧过冲动效与 `tabular-nums`。',
].join('\n')

function buildVerificationPolicyNote(skipSelfVerify: boolean): string {
  if (skipSelfVerify) {
    return [
      '【校验策略：由用户亲自验收（已开启跳过耗时自动校验）】',
      '- 实现完成后，**严禁**调用 CUA 桌面操控、截图点击或跑耗时的端到端自测循环来验证 UI。',
      '- 仅需执行快速的静态/语法校验（如 `app.json` 合法性、脚本语法检查），通过后立刻打包（`--relaunch` 或 `--reload-ui`）并简洁汇报，交由用户亲自打开验收。',
    ].join('\n')
  }
  return [
    '【校验策略：允许完整自检验证】',
    '- 实现并打包后，可按需执行轻量端到端验证或界面检查，确认核心交互正常后再汇报结果。',
  ].join('\n')
}

export function buildCreateInitialPrompt(params: {
  idea: string
  mode: UserMode
  appId: string
  appDir: string
  pluginRoot: string
  skipSelfVerify?: boolean
}): string {
  const packageCmd = `node ${JSON.stringify(join(params.pluginRoot, 'scripts', 'package-app.mjs'))} ${params.appId}`
  const scaffoldCmd = `node ${JSON.stringify(join(params.pluginRoot, 'skills', 'dsh-app-builder', 'scripts', 'init-app.mjs'))} --app-dir ${JSON.stringify(params.appDir)} --archetype <workbench|floating-capsule|menubar-popover|desktop-widget|compact-utility|dual-window> --force`
  const modeNote =
    params.mode === 'ordinary'
      ? [
          '用户模式：普通用户（不想关心技术细节）。',
          '- 我们主打构建 **AI 原生 / Agentic 化的 macOS 桌面 APP**（可直接调用 DSH Agent、远程 STT/TTS、CUA 桌面自动化、定时任务、Skills/MCP 以及 macOS 主窗口/悬浮窗/菜单栏/通知/全局快捷键）；如果用户想要的是轻量纯功能/效率小工具，也完全支持，在 `app.json` 中仅开启实际需要的能力即可。',
          '- 请使用预设的 macOS 原生外壳（Swift/AppKit + WKWebView），在当前目录的 `ui/index.html`（及按需 `ui/floating.html`）编写界面并通过 `window.DSHApp` 调用所需能力。',
          '- 需要用户确认产品方向、布局或交互方案时，必须先将极简可交互 HTML 原型写入 `prototypes/*.html`，再通过 `ask_user_question` 并附带 `visualPath` 让用户直观选择。',
          '- 全程通过 todo/timeline 清晰同步进度，自动处理轻量依赖，完成后运行打包命令生成 `~/Applications` 下的独立 `.app`。',
        ].join('\n')
      : [
          '用户模式：专业用户（需要关心技术细节）。',
          '- 支持构建 **AI 原生 / Agentic 化的 macOS 桌面 APP**（完整调用 DSH Agent、远程 STT/TTS、CUA、定时任务、Skills/MCP）以及轻量纯功能/工具型 macOS APP（在 `app.json` 中按需关闭未使用的 AI 能力）。',
          '- 动手实现前，先讲清目标范围、技术栈选型（预设 Swift/WKWebView 外壳 或 自选 Swift/Tauri/Electron/Python + DSH Bridge SDK/CLI）、能力与权限声明、关键取舍和风险。',
          '- 关键页面/交互方案请生成本地极简 HTML 原型（`prototypes/*.html`）并通过 `ask_user_question`（携带 `visualPath`）与用户视觉确认。',
          '- 用户确认后再实现并验证，最后运行打包命令生成独立 `.app` 并报告验证结果。',
        ].join('\n')

  const hardPreBuildGate = [
    '【HARD STEP-0 GATE — 动手写正式代码前的强制设计确认闸门（普通/专业模式均必须遵守）】',
    '- 在调用 `ask_user_question`（附 `prototypes/*.html` 极简可交互视觉草图）获得用户对产品形态、界面设计与核心功能的明确确认（或用户选择/回复「由 AI 自主决定，不再询问」）之前，**严禁修改 `app.json`、严禁编写任何 `ui/*` 代码、严禁运行打包脚本**。',
    '- 普通用户与专业用户的唯一区别是普通用户不需要被询问技术栈/架构/依赖选型；产品形态、界面布局、交互流程与第一版功能范围在两种模式下都必须先向用户出视觉草图确认。',
    '- 第一回合请先建立清晰的 `todo` 清单（4~6 步），立刻将「构思方案并绘制交互草图」标为 `in_progress`，写入 `prototypes/*.html` 后立刻调用 `ask_user_question`；并在之后每个阶段切换时第一时间更新 `todo` 状态。',
  ].join('\n')

  const skipSelfVerify = params.skipSelfVerify === true

  return [
    `请帮我新建一个独立 macOS 桌面 APP（支持 AI 原生 / Agentic 能力，也支持纯功能工具）。`,
    '',
    `用户想法：${params.idea.trim()}`,
    '',
    hardPreBuildGate,
    '',
    buildVerificationPolicyNote(skipSelfVerify),
    '',
    `工作目录与清单：`,
    `- appId: ${params.appId}`,
    `- APP 源码目录 (cwd): ${params.appDir}`,
    `- 一键初始化 TypeScript + Git 工程命令（原型确认后立即运行）: \`${scaffoldCmd}\``,
    `- 清单文件: ${join(params.appDir, 'app.json')}（由你根据功能精准更新 APP 名称、描述、窗口/悬浮窗/托盘/快捷键与最小化 capabilities；用户不手动开关能力，已启用的 AI 能力会自动作为只读标签展示在 APP 中心）`,
    `- 打包为 ~/Applications 下的独立 .app 命令: \`${packageCmd}\`（会自动先编译 TS 再打包）`,
    '',
    UIUX_DESIGN_REMINDER,
    '',
    modeNote,
  ].join('\n')
}

export interface VisualFeedbackContext {
  annotationImagePath?: string
  region?: {
    x?: number
    y?: number
    w?: number
    h?: number
    viewportWidth?: number
    viewportHeight?: number
  }
  domHint?: string
  hasAnnotations?: boolean
}

export function buildIterateInitialPrompt(params: {
  manifest: AppManifestV2
  appDir: string
  pluginRoot: string
  instruction?: string
  feedback?: VisualFeedbackContext
  skipSelfVerify?: boolean
}): string {
  const packageCmd = `node ${JSON.stringify(join(params.pluginRoot, 'scripts', 'package-app.mjs'))} ${params.manifest.id}`
  const trimmedInstruction = params.instruction?.trim()
  const fb = params.feedback
  const skipSelfVerify = params.skipSelfVerify === true

  const feedbackMetaLines: string[] = []
  if (fb?.annotationImagePath) {
    feedbackMetaLines.push(`- 批注截图文件: ${fb.annotationImagePath}（请先读取或查看附带的批注图，蓝色框/红线标出了用户圈选的精确位置）`)
  }
  if (fb?.region && typeof fb.region.x === 'number' && typeof fb.region.y === 'number') {
    feedbackMetaLines.push(
      `- 圈选归一化坐标: x=${fb.region.x}, y=${fb.region.y}, w=${fb.region.w ?? 0}, h=${fb.region.h ?? 0}（视口 ${fb.region.viewportWidth ?? '?'}×${fb.region.viewportHeight ?? '?'}）`,
    )
  }
  if (fb?.domHint) {
    feedbackMetaLines.push(`- 命中元素参考: ${fb.domHint}`)
  }

  const iterateGuidance = trimmedInstruction
    ? fb
      ? [
          `本次速改需求（来自运行中 APP 顶部标题栏的圈选批注快捷入口）：${trimmedInstruction}`,
          ...feedbackMetaLines,
          '',
          '【圈选速改快速通道（免冗余打扰）】',
          '- 先阅读对应界面代码（及批注截图/定位信息），直接理解用户想改的区域和效果。',
          '- **如果需求明确（如局部样式调整、文案/布局微调、按钮或小功能增改），请直接完成修改并立即运行 `--reload-ui` 热刷新当前窗口**，不要画多份多余的原型反问用户！',
          '- 仅当改动涉及大幅重构、破坏性变更或存在明显歧义时，再发 1 个简洁的 `ask_user_question` 确认。',
        ].join('\n')
      : [
          `本次迭代需求：${trimmedInstruction}`,
          '',
          '【迭代工作流（先澄清再针对性出图，拒绝瞎猜）】',
          '- 先快速阅读当前 APP 目录的相关文件（`app.json`、`ui/*` 等）并评估需求是否清晰。',
          '- 如果需求存在歧义或关键边界未明确，**先使用纯文本 `ask_user_question`（设置 `allowTextOnly: true`）问 1 个简洁的澄清问题**，不要盲目猜测多个方向并画一堆无关原型。',
          '- 确认范围后：若改动涉及界面/布局/交互调整，请针对该具体改动绘制 1~2 个精简的 `prototypes/*.html` 视觉原型并通过 `ask_user_question`（附 `visualPath`）确认后再改正式代码；若仅为纯逻辑/缺陷修复且不改界面，可直接实现并验证。',
        ].join('\n')
    : [
        '用户尚未说明具体要修改什么。',
        '',
        '【迭代首步强制规则（纯文本先问清楚，严禁盲目画原型）】',
        '- **第一步必须立刻调用纯文本 `ask_user_question`（务必设置 `allowTextOnly: true`，不要先写任何 `prototypes/*.html`！）**，简洁友好地直接问用户：本次想对这个 APP 做什么修改、新增什么功能，或修复什么问题。',
        '- **严禁**在还没听清用户真实诉求前，自己编造 3~4 个升级方向并画一堆原型文件。',
        '- 收到用户的具体修改诉求后，如果涉及界面或布局变动，再针对该具体改动绘制精简的 `prototypes/*.html` 视觉原型并确认后再改正式代码。',
      ].join('\n')

  return [
    `请帮我继续迭代现有 macOS 桌面 APP「${params.manifest.name}」（id: ${params.manifest.id}）。`,
    '',
    iterateGuidance,
    '',
    buildVerificationPolicyNote(skipSelfVerify),
    '',
    `工作目录与打包：`,
    `- APP 目录: ${params.appDir}（若目录尚无 \`.git\` 且本机有 \`git\`，先 \`git init\` 并为每次迭代提交清晰 commit；所有业务代码统一用 TypeScript 写在 \`src/*.ts\`，禁止手写 \`.js\` 或大段内联 \`<script>\`）`,
    `- 若仅修改了前端代码，可运行 \`npm run check && ${packageCmd} --reload-ui\` 热刷新运行中的界面；若修改了配置/图标/结构，请运行 \`npm run check && ${packageCmd} --relaunch\` 重新组装签名并重启（打包脚本也会自动编译 \`scripts/build.mjs\`）。`,
    '',
    UIUX_DESIGN_REMINDER,
  ].join('\n')
}
