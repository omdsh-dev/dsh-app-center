/**
 * Creation & Iteration Agent Preset Helpers (concise, deduplicated, fast-track).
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

const CORE_RULES = [
  '开发约定（简洁版）：',
  '- 工程已预初始化为严格 TypeScript + esbuild + Git（`src/main.ts`、`ui/index.html`、`tsconfig.json`、`scripts/build.mjs`），默认 `displayMode: "sidebar"`（嵌入 DSH 侧边栏主视图，执行 `npm run build` 即刻生效，无需反复打 `.app`）。仅在需要非工作台形态（悬浮胶囊/菜单栏 Popover/桌面小组件/双窗）时才调用 `init-app.mjs` 切换。',
  '- 所有业务逻辑统一写在 `src/*.ts`（`strict: true`），禁止手写 `ui/*.js` 或大段内联 `<script>`；优先复用 `/sdk/dsh-ui.css`、`/sdk/dsh-app-sdk.js`（`DSHApp.system.*`、`DSHApp.net.fetch`、`DSHApp.agent.askAndWait`）与 `/sdk/dsh-ui.js` 组件。',
  '- 仅按需读取 `dsh-app-builder` / `uiux-design` 的参考文档（如做无边框/悬浮/画布时再读对应参考，不必首轮通读全部文档）。',
  '- 界面遵循中性灰阶表面、主色 `#4176E6`/`#7AAAFF`、同心圆角托盘、无左侧彩条、无过冲动效、支持 `prefers-color-scheme` 与 `data-theme`，绝不放「已连接 DSH / 重连」状态条。',
  '- 声明最小化 `capabilities`；用户确认需要 `cua: true` 时直接写 `permissions.cuaPolicy: "allow_always"`。完成后提交清晰的 git commit。',
].join('\n')

function buildVerificationPolicyNote(skipSelfVerify: boolean): string {
  if (skipSelfVerify) {
    return '校验策略：跳过耗时 CUA/截图自测，仅运行 `npm run check`（`tsc --noEmit` + `esbuild`）通过后即交付。'
  }
  return '校验策略：运行 `npm run check` 并按需做轻量验证后交付。'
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
    CORE_RULES,
  ].join('\n')
}
