/**
 * Hub, Creation & Iteration Agent Preset Helpers (concise, deduplicated, fast-track).
 */
import { join } from 'node:path'
import {
  PRESET_ORDINARY_ID,
  PRESET_PROFESSIONAL_ID,
  type AppManifestV2,
  type AppProvidedAction,
  type UserMode,
} from '../shared/types.ts'

export function presetIdForMode(mode: UserMode): string {
  return mode === 'professional' ? PRESET_PROFESSIONAL_ID : PRESET_ORDINARY_ID
}

const CORE_RULES = [
  '开发约定（积木架 + 示范样本）：',
  '- 默认脚手架原生支持 **React + TSX + `dsh-app-center-ui` + `lucide-react`**（同时兼容纯 `.ts` 入口）：`tsconfig.json` 已开启 `jsx: "react-jsx"`，`scripts/build.mjs` 自动识别 `src/main.tsx`/`src/main.ts` 与 `src/floating.tsx`/`src/floating.ts`，并自动零等待优先解析插件本体或共享缓存中的 `dsh-app-center-ui`、`react`、`react-dom`、`lucide-react`、`esbuild`、`typescript`。默认 `displayMode: "sidebar"`（跑完 `npm run check` 即刻在 DSH 侧栏生效）。',
  '- 所有业务逻辑写在 `src/*.{ts,tsx}`（`strict: true`），禁止手写 `ui/*.js` 或 HTML 大段内联 `<script>`；优先复用 `dsh-app-center-ui`（`initUnifiedTopbar`、`ChatComposer`、`AgentOutputView`、`SessionHistoryPanel`、`createBridgeStreamTracker`、`createVersionedAppStore`、`scopedStorageKey`、`UiSelect`/`UiSwitch`/`UiInput`、`ResizablePanel`、`WorkflowDagCanvas`）与 `window.DSHApp`（`llm` / 隐藏 `agent` / `ocr` / `search` / `stt.*AutoListen` / `dsh` / `settings` / `capabilities`）。',
  '- 界面遵循 `/uiux-design` 与「随记」示范美学：单行 `44px` 融合顶栏、中性灰阶表面、主色 `#4176E6`/`#7AAAFF`、首屏右抽屉默认收起、每视图仅 1 个实心主 CTA、零原生 `<select>`、零内层输入框焦点环、零左侧彩条、零弹簧过冲、同时支持 `prefers-color-scheme` 与 `:root[data-theme="dark"]`，绝不放「已连接 DSH / 重连」状态条。',
  '- 声明最小化 `capabilities`；用户确认需要 `cua: true` 时直接写 `permissions.cuaPolicy: "allow_always"`。完成后提交清晰的 git commit。',
].join('\n')

function buildVerificationPolicyNote(skipSelfVerify: boolean): string {
  if (skipSelfVerify) {
    return '校验策略：跳过耗时 CUA/截图自测，仅运行 `npm run check`（`tsc --noEmit` + `esbuild`）通过后即交付。'
  }
  return '校验策略：运行 `npm run check` 并按需做轻量验证后交付。'
}

export function buildReferenceSamplesSection(pluginRoot: string): string {
  const pkgAppsDir = join(pluginRoot, 'packages', 'apps')
  return [
    '内置 6 款旗舰示范样例（源码已默认就绪，做同类或组装新 APP 时按需直接读取 1–3 个关键文件参考，**严禁**在新 APP 中直接 import 插件宿主 `../../src/`）：',
    `- **随记（首选标杆 · 知识库/工作台/HomeHub/Omnibox/TipTap/保原文入库）**: \`${join(pkgAppsDir, 'dsh-app-knowledge-studio', 'app')}\`（重点看 \`src/components/HomeHub.tsx\`、\`src/composer-triggers.ts\`、\`src/components/RightAgentPane.tsx\`、\`src/ingest.ts\`、\`handlers/\`）`,
    `- **论文阅读（PDF 双栏精读/纯直连翻译/DSH 委派研究）**: \`${join(pkgAppsDir, 'dsh-app-paper-reader', 'app')}\``,
    `- **实战演练（向导式项目/免手动 VAD 语音/GenUI 评分卡）**: \`${join(pkgAppsDir, 'dsh-app-rehearsal-coach', 'app')}\``,
    `- **智流（DAG 流程画布/定时巡检/批处理）**: \`${join(pkgAppsDir, 'dsh-app-flow-pilot', 'app')}\``,
    `- **智能截图（无闪屏 preCapture 浮窗/Canvas 标注/开放截图动作栏）**: \`${join(pkgAppsDir, 'dsh-app-snap-pilot', 'app')}\``,
    `- **执行悬浮窗（三态灵动悬浮窗/DSH 全局多会话监控）**: \`${join(pkgAppsDir, 'dsh-app-live-island', 'app')}\``,
    `- 完整按需索引：\`${join(pluginRoot, 'skills', 'dsh-app-builder', 'references', '05-builtin-reference-samples.md')}\``,
  ].join('\n')
}

export interface HubInstalledAppBrief {
  id: string
  name: string
  description: string
  appDir: string
  displayMode: string
  callableActions: Array<Pick<AppProvidedAction, 'name' | 'title' | 'description' | 'mode' | 'readOnly' | 'inputSchema'>>
}

export function buildHubInitialPrompt(params: {
  prompt: string
  mode: UserMode
  appsDir: string
  pluginRoot: string
  installedApps: readonly HubInstalledAppBrief[]
  mentionedAppIds?: readonly string[]
  skipSelfVerify?: boolean
}): string {
  const skipSelfVerify = params.skipSelfVerify === true
  const mentionedSet = new Set(params.mentionedAppIds ?? [])
  const mentionedApps = params.installedApps.filter((a) => mentionedSet.has(a.id))

  const scaffoldCmd = `node ${JSON.stringify(join(params.pluginRoot, 'skills', 'dsh-app-builder', 'scripts', 'init-app.mjs'))} --app-dir ${JSON.stringify(join(params.appsDir, '<new-app-id>'))} --archetype <workbench|floating-capsule|menubar-popover|desktop-widget|compact-utility|dual-window> --name "<应用名>" --force`
  const packageCmd = `node ${JSON.stringify(join(params.pluginRoot, 'scripts', 'package-app.mjs'))} <appId> --relaunch`

  const modeNote =
    params.mode === 'ordinary'
      ? '模式：普通用户（技术选型与依赖静默决策，不询问技术细节；新建或大幅改版前用简洁的 `ask_user_question` 附带 1 份轻量 `prototypes/*.html` 确认方向，若需求已明确或用户说「由 AI 自主决定」则直接执行）。'
      : '模式：专业用户（新建或大幅改版前简明对齐目标范围、架构选型、`capabilities` 与关键取舍，按需附 `prototypes/*.html`；确认后立即实施并汇报变更与校验结果）。'

  const lines: string[] = [
    '你是 **APP 中心中枢 Agent**（同时负责调度/串联已安装 APP 能力、修改现有 APP，以及像拼积木一样新建或组装全新 macOS APP）。',
    '',
    modeNote,
    buildVerificationPolicyNote(skipSelfVerify),
  ]

  if (mentionedApps.length > 0) {
    lines.push('', '用户通过 `@` 明确点名了以下已安装 APP（优先围绕它们调度、修改或组合）：')
    for (const app of mentionedApps) {
      lines.push(
        `- **${app.name}** (\`${app.id}\`) | 目录: \`${app.appDir}\` | 形态: \`${app.displayMode}\`${app.description ? ` | ${app.description}` : ''}`,
      )
      if (app.callableActions.length > 0) {
        for (const act of app.callableActions) {
          lines.push(
            `  - 能力 \`${act.name}\`${act.title ? `（${act.title}）` : ''}: ${act.description} [${act.mode}${act.readOnly ? ', 只读' : ''}] | inputSchema: ${JSON.stringify(act.inputSchema)}`,
          )
        }
      } else {
        lines.push('  - 暂无对外可调用动作（如需修改其代码或为其新增能力，直接编辑该目录源码）。')
      }
    }
  }

  if (params.installedApps.length > 0) {
    lines.push('', '当前已安装的 APP 清单（中枢 Agent 拥有与 APP 互调同级权限，可直接通过 `app_center_call({ appId, action, input })` 调度所有未禁用互调的能力；详尽参数可按需加载对应 `dsh-app-<appId>` Skill）：')
    for (const app of params.installedApps) {
      const actionsText =
        app.callableActions.length > 0
          ? app.callableActions.map((a) => `${a.name}${a.title ? `(${a.title})` : ''}`).join(', ')
          : '无对外动作'
      lines.push(`- ${app.name} (\`${app.id}\`, ${app.displayMode}) · 目录: \`${app.appDir}\` · 可调度能力: ${actionsText}`)
    }
  } else {
    lines.push('', '当前尚未安装任何本地 APP。你可以直接为用户新建一个 APP，或引导从「发现」安装官方旗舰应用。')
  }

  lines.push(
    '',
    '中枢路由与行动指南：',
    '1. **直接调度 / 串联已安装 APP 完成任务**：当用户要借助 `@APP` 或现有应用查数据、存笔记、加论文、跑流程、截屏分析时，直接调用 `app_center_call({ appId, action, input })`（可多步串联多个 APP），高效完成并汇报结果，**不要**无故新建 APP 目录。',
    `2. **修改或升级某个已安装 APP**：直接在其目录（\`${params.appsDir}/<appId>/\`）阅读并修改源码，运行 \`npm run check\` 校验（若 \`displayMode\` 含 \`app\`，再运行 \`${packageCmd}\`）并提交 git commit。`,
    `3. **新建或组装一个全新 APP（积木化拼装）**：先运行脚手架命令初始化 React + TSX + \`dsh-app-center-ui\` + Git 工程：\`${scaffoldCmd}\`（目录放在 \`${params.appsDir}/<new-app-id>\`，默认 \`displayMode: "sidebar"\`），然后直接复用 \`dsh-app-center-ui\` 积木、参考下方 6 款旗舰示范源码（尤其是「随记」），并在需要时通过 \`DSHApp.capabilities.invoke(targetAppId, action, input)\` 组合已有 APP 能力。`,
    '',
    buildReferenceSamplesSection(params.pluginRoot),
    '',
    CORE_RULES,
    '',
    '【用户问题】',
    params.prompt.trim(),
  )

  return lines.join('\n')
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
  const scaffoldCmd = `node ${JSON.stringify(join(params.pluginRoot, 'skills', 'dsh-app-builder', 'scripts', 'init-app.mjs'))} --app-dir ${JSON.stringify(params.appDir)} --archetype <floating-capsule|menubar-popover|desktop-widget|compact-utility|dual-window> --force`
  const skipSelfVerify = params.skipSelfVerify === true

  const modeNote =
    params.mode === 'ordinary'
      ? [
          '模式：普通用户（技术选型与依赖静默决策，不询问技术细节）。',
          '- 智能原型闸门：需求清晰聚焦时，画 1 份轻量 `prototypes/*.html` 草图通过 `ask_user_question`（附 `visualPath`）快速确认范围与形态（若用户指令已非常明确具体，也可只做 1 次简短确认后立即实现）；仅在产品方向存在明显分歧时提供 2 个简洁对比选项（每个 option 绑各自 `visualPath`，选项 HTML 内不重复画切换 Tab）。若用户选择「由 AI 自主决定」，直接实现至交付。',
        ].join('\n')
      : [
          '模式：专业用户（动手前简要确认目标范围、技术栈选型、capabilities 与关键取舍）。',
          '- 智能原型闸门：用 1 次 `ask_user_question` 确认架构选型（默认原生外壳 / 自定义栈）与核心布局（按需附 1~2 份 `prototypes/*.html`）。确认后立即实现并报告变更文件与验证结果。',
        ].join('\n')

  return [
    `请新建一个 macOS DSH APP。`,
    `用户想法：${params.idea.trim()}`,
    '',
    modeNote,
    buildVerificationPolicyNote(skipSelfVerify),
    '',
    `工作信息：`,
    `- appId: ${params.appId} | 目录: ${params.appDir}`,
    `- 切换非工作台形态脚手架（按需）: \`${scaffoldCmd}\``,
    `- 构建命令: \`npm run check\`（\`displayMode: "sidebar"\` 完成后即在 DSH 侧边栏可用）；若设为 \`displayMode: "app" | "both"\` 或悬浮/托盘形态，运行 \`${packageCmd} --relaunch\` 打包到 ~/Applications。`,
    '',
    buildReferenceSamplesSection(params.pluginRoot),
    '',
    CORE_RULES,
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
    feedbackMetaLines.push(`- 批注截图: ${fb.annotationImagePath}`)
  }
  if (fb?.region && typeof fb.region.x === 'number' && typeof fb.region.y === 'number') {
    feedbackMetaLines.push(
      `- 圈选区域: x=${fb.region.x}, y=${fb.region.y}, w=${fb.region.w ?? 0}, h=${fb.region.h ?? 0}（视口 ${fb.region.viewportWidth ?? '?'}×${fb.region.viewportHeight ?? '?'}）`,
    )
  }
  if (fb?.domHint) {
    feedbackMetaLines.push(`- 命中元素: ${fb.domHint}`)
  }

  const iterateGuidance = trimmedInstruction
    ? fb
      ? [
          `圈选速改需求：${trimmedInstruction}`,
          ...feedbackMetaLines,
          '- 需求明确时直接修改代码、运行 `npm run check` 并执行热刷新（无需多余原型确认）；仅在大幅重构或明显歧义时简短确认。',
        ].join('\n')
      : [
          `迭代需求：${trimmedInstruction}`,
          '- 先读相关源码；需求清晰则直接实现，有歧义先发 1 个纯文本 `ask_user_question`（`allowTextOnly: true`），涉及大布局调整时附 1 份简洁原型确认。',
        ].join('\n')
    : [
        '用户尚未说明修改目标：第一步立刻调用纯文本 `ask_user_question`（`allowTextOnly: true`，不先写原型）直接询问本次想做什么修改。',
      ].join('\n')

  const isSidebarOnly = params.manifest.displayMode === 'sidebar'
  const finishCmd = isSidebarOnly
    ? '`npm run check`（侧边栏视图刷新即生效）'
    : `\`npm run check && ${packageCmd} --reload-ui\`（仅前端改动）或 \`--relaunch\`（配置/图标改动）`

  return [
    `请继续迭代 macOS DSH APP「${params.manifest.name}」（id: ${params.manifest.id}，目录: ${params.appDir}）。`,
    '',
    iterateGuidance,
    buildVerificationPolicyNote(skipSelfVerify),
    `- 交付命令: ${finishCmd}`,
    '',
    buildReferenceSamplesSection(params.pluginRoot),
    '',
    CORE_RULES,
  ].join('\n')
}
