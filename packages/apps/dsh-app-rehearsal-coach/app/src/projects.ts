/**
 * Project-based domain model, built-in starter demo projects, and pure helpers
 * for 实战演练 (`rehearsal-coach`).
 *
 * Intentionally zero DOM/React dependencies so both browser UI and Node tests
 * can import and test directly.
 */
import { extractTalkingPoints, parseSlideOutline } from './analytics.ts'
import type {
  ProjectMaterialSource,
  RehearsalLanguage,
  RehearsalMode,
  RehearsalProject,
  RehearsalSessionRecord,
  SlideCard,
  StrictnessLevel,
} from './types.ts'

export const MODE_META: Record<
  RehearsalMode,
  {
    label: string
    wizardTitle: string
    wizardDescription: string
    namePlaceholder: string
    sampleButtonLabel: string
    defaultRole: string
    defaultStakeholder: string
    defaultMaterialTitle: string
  }
> = {
  presentation: {
    label: 'PPT 演讲',
    wizardTitle: 'PPT 演讲彩排',
    wizardDescription: '导入 PPT/PDF 或跟随桌面 Keynote/PowerPoint，AI 听你讲并模拟现场提问',
    namePlaceholder: '例如：Q4 产品年度发布演讲',
    sampleButtonLabel: '暂不导入，使用内置示例 PPT 体验',
    defaultRole: '现场听众与演讲教练',
    defaultStakeholder: '现场听众',
    defaultMaterialTitle: 'AI 产品年度发布演示文稿（5 页示例）',
  },
  interview: {
    label: '模拟面试',
    wizardTitle: '模拟面试',
    wizardDescription: '导入简历与目标岗位，AI 扮演面试官逐轮深挖追问',
    namePlaceholder: '例如：高级前端架构师模拟面试',
    sampleButtonLabel: '暂不导入，使用内置示例简历体验',
    defaultRole: '高级前端架构师',
    defaultStakeholder: '资深技术面试官',
    defaultMaterialTitle: '候选人简历 + 岗位要求（示例）',
  },
  pitch: {
    label: '汇报谈判',
    wizardTitle: '汇报与谈判',
    wizardDescription: '导入方案或提纲，AI 扮演评审/客户进行压力演练',
    namePlaceholder: '例如：Q4 核心项目预算评审汇报',
    sampleButtonLabel: '暂不导入，使用内置示例提纲体验',
    defaultRole: '预算评审委员会',
    defaultStakeholder: '预算评审委员会',
    defaultMaterialTitle: 'Q4 预算评审提案与答辩要点（示例）',
  },
}

export const DIFFICULTY_OPTIONS: ReadonlyArray<{
  value: StrictnessLevel
  label: string
  hint: string
}> = [
  { value: 'friendly', label: '温和', hint: '鼓励启发为主，适合首轮顺稿' },
  { value: 'senior', label: '标准', hint: '专业客观深挖，贴近真实场景' },
  { value: 'pressure', label: '高压', hint: '犀利追问数据与边界，练抗压' },
]

export function difficultyLabel(level: StrictnessLevel): string {
  if (level === 'friendly') return '温和'
  if (level === 'pressure') return '高压'
  return '标准'
}

export const STARTER_MATERIAL_BY_MODE: Record<
  RehearsalMode,
  {
    title: string
    materialTitle: string
    role: string
    stakeholder: string
    materialText: string
  }
> = {
  presentation: {
    title: '示例：AI 产品年度发布演讲',
    materialTitle: 'AI 产品年度发布演示文稿（5 页示例）',
    role: '发布会观众与媒体评审',
    stakeholder: '现场听众',
    materialText: [
      '## 第1页：行业拐点与年度主题 (45s)',
      '- 企业知识工作正从「单点对话框」迈向「桌面原生协同工作台」',
      '- 年度主题：让 AI 直接融入你的文档、演示与日常决策闭环',
      '备注：开场 15 秒抛出一个真实高频切换窗口的痛点，吸引听众注意力；演练时可开启上方「桌面 PPT 实时跟页」同步 Keynote / PowerPoint。',
      '---',
      '## 第2页：核心产品突破 · 三大实战场景 (60s)',
      '- 智能知识库「随记」：零迁移兼容本地 Markdown，自动提炼图谱与关联',
      '- 全场景「实战演练」：语音实时打断追问 + 跟随 PPT 翻页计时',
      '- 桌面自动化「智流」：一句话生成跨应用工作流，关键步骤人工确认',
      '备注：控制每项功能一句话讲清用户价值，不要陷入参数罗列。',
      '---',
      '## 第3页：真实客户效率数据验证 (55s)',
      '- 24 家种子团队内测 8 周：周度汇报准备时间平均缩短 46%',
      '- 跨团队知识检索命中率提升 2.4 倍，核心功能次月留存率达 78%',
      '备注：停顿 1 秒强调 46% 与 78% 两个数字，准备应对“样本规模是否具有代表性”的追问。',
      '---',
      '## 第4页：底层架构与数据安全边界 (60s)',
      '- 两层 AI 路由：高频交互毫秒直连，复杂任务交由受控 Agent 沙箱执行',
      '- 本地优先与最小权限：敏感文件留存本机，高风险桌面操作支持逐次审批',
      '备注：面向企业 IT 决策者，讲清楚安全可控而不是黑盒自动执行。',
      '---',
      '## 第5页：商业化版本与 Q4 交付节奏 (45s)',
      '- 个人专业版与企业团队版即日起开放试用，提供零代码迁移工具',
      '- 未来 90 天计划：开放生态插件市场与多模态离线增强',
      '备注：用一句有力的行动号召收尾，邀请现场听众扫码体验。',
    ].join('\n'),
  },
  interview: {
    title: '示例：高级前端架构师模拟面试',
    materialTitle: '候选人简历 + 岗位要求（示例）',
    role: '高级前端架构师',
    stakeholder: '资深技术面试官',
    materialText: [
      '# 目标岗位要求 · 高级前端架构师',
      '- 负责大型桌面/Web 复合工作台架构设计与核心性能优化，具备跨进程通信、插件化与工程体系建设经验。',
      '- 具备复杂状态治理、高并发流式 AI 交互体验优化及团队技术落地推动能力。',
      '',
      '# 候选人核心经历摘要',
      '- 主导企业级桌面工作台前端架构升级与本地 Bridge 通信重构：首屏可交互时间（TTI）缩短 48%，弱网与睡眠唤醒重连成功率提升至 99.7%。',
      '- 设计多源插件隔离与动态 Slot 挂载体系：通过子进程沙箱与细粒度能力白名单，实现 12 个业务插件按需加载与零崩溃隔离。',
      '- 构建高并发流式 AI 响应与本地缓存调度层：在 20 路并发流式输出场景下保持 60fps 滚动，P95 渲染卡顿降至 12ms 以内。',
      '- 建立前端可观测性与自动化回归体系：核心链路线上白屏率连续 3 个季度保持 0.00%，版本发布周期缩短 40%。',
    ].join('\n'),
  },
  pitch: {
    title: '示例：Q4 核心项目预算评审',
    materialTitle: 'Q4 核心项目预算评审提纲（示例）',
    role: '预算评审委员会',
    stakeholder: '预算评审委员会',
    materialText: [
      '# 提案核心诉求',
      '- 申请 Q4 专项研发与算力预算 85 万元（3 名资深研发 + 阶段性推理算力），交付「智能客户交付与演示协同平台」1.0 版本。',
      '',
      '# 量化投入产出比（ROI）',
      '- 售前方案与标书准备人天从平均 4.5 天降至 1.8 天，预计 Q1 起每季度直接节省人力成本 140 万元。',
      '- 方案标准化复用率提升至 65% 以上，大客户 PoC 交付周期缩短 35%，预计带动季度赢单率提升 4～6 个百分点。',
      '',
      '# 关键里程碑与风险兜底',
      '- 第 4 周：完成 2 个重点行业标杆团队灰度上线，验证真实工时降幅 ≥ 35%。',
      '- 第 8 周：未达灰度验收门槛自动冻结二期 40% 算力预算，确保资金下行风险严格可控。',
      '- 重点应对质询：人力排期是否挤占主线需求、模型幻觉导致的合规审校机制、竞品采购与自研成本对比。',
    ].join('\n'),
  },
}

function buildStarterProject(id: string, mode: RehearsalMode, createdAt: string): RehearsalProject {
  const tpl = STARTER_MATERIAL_BY_MODE[mode]
  const slides = mode === 'presentation' ? parseSlideOutline(tpl.materialText) : []
  const talkingPoints = extractTalkingPoints(tpl.materialText, slides)
  return {
    id,
    title: tpl.title,
    mode,
    isStarterDemo: true,
    role: tpl.role,
    stakeholder: tpl.stakeholder,
    strictness: 'senior',
    strategyId: 'senior',
    language: 'zh',
    materialTitle: tpl.materialTitle,
    materialSource: 'demo',
    materialText: tpl.materialText,
    slides,
    talkingPoints,
    slideSyncDefault: mode === 'presentation',
    createdAt,
    updatedAt: createdAt,
  }
}

export function cloneStarterDemoProjects(): RehearsalProject[] {
  const baseTs = '2026-01-01T00:00:00.000Z'
  return [
    buildStarterProject('demo_ppt_annual_launch', 'presentation', '2026-01-01T00:03:00.000Z'),
    buildStarterProject('demo_interview_fe_arch', 'interview', '2026-01-01T00:02:00.000Z'),
    buildStarterProject('demo_pitch_q4_budget', 'pitch', '2026-01-01T00:01:00.000Z'),
  ].map((p) => ({
    ...p,
    createdAt: p.createdAt || baseTs,
    updatedAt: p.updatedAt || baseTs,
    slides: p.slides.map((s) => ({ ...s, bullets: [...s.bullets] })),
    talkingPoints: p.talkingPoints.map((tp) => ({ ...tp })),
  }))
}

export function createProjectId(): string {
  return `proj_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`
}

export interface CreateProjectDraft {
  id?: string
  title: string
  mode: RehearsalMode
  role?: string
  stakeholder?: string
  strictness?: StrictnessLevel
  strategyId?: string
  language?: RehearsalLanguage
  materialTitle?: string
  materialFilePath?: string
  materialSource?: ProjectMaterialSource
  materialText: string
  slides?: SlideCard[]
  slideSyncDefault?: boolean
  projectPath?: string
  projectGrillBrief?: string
  isStarterDemo?: boolean
}

export function createProjectFromDraft(draft: CreateProjectDraft): RehearsalProject {
  const meta = MODE_META[draft.mode]
  const now = new Date().toISOString()
  const materialText = draft.materialText.trim()
  const slides =
    draft.mode === 'presentation'
      ? draft.slides && draft.slides.length > 0
        ? draft.slides.map((s, idx) => ({ ...s, index: idx, spentSec: 0 }))
        : parseSlideOutline(materialText)
      : []
  const talkingPoints = extractTalkingPoints(materialText, slides)
  const strictness: StrictnessLevel =
    draft.strictness === 'friendly' || draft.strictness === 'pressure' ? draft.strictness : 'senior'

  return {
    id: draft.id || createProjectId(),
    title: draft.title.trim() || `${meta.label}项目`,
    mode: draft.mode,
    isStarterDemo: Boolean(draft.isStarterDemo),
    role: (draft.role || '').trim() || meta.defaultRole,
    stakeholder: (draft.stakeholder || draft.role || '').trim() || meta.defaultStakeholder,
    strictness,
    strategyId: draft.strategyId || strictness,
    language: draft.language === 'en' || draft.language === 'bilingual' ? draft.language : 'zh',
    materialTitle: (draft.materialTitle || '').trim() || meta.defaultMaterialTitle,
    materialFilePath: draft.materialFilePath?.trim() || undefined,
    materialSource: draft.materialSource || 'paste',
    materialText,
    slides,
    talkingPoints,
    slideSyncDefault: draft.mode === 'presentation' ? Boolean(draft.slideSyncDefault) : false,
    projectPath: draft.projectPath?.trim() || undefined,
    projectGrillBrief: draft.projectGrillBrief?.trim() || undefined,
    createdAt: now,
    updatedAt: now,
  }
}

export function createSessionForProject(
  project: RehearsalProject,
  sessionId?: string,
): RehearsalSessionRecord {
  const now = new Date().toISOString()
  const slides =
    project.mode === 'presentation'
      ? (project.slides.length > 0 ? project.slides : parseSlideOutline(project.materialText)).map(
          (s, idx) => ({
            ...s,
            index: idx,
            spentSec: 0,
            capturedDataUrl: undefined,
            visionSummary: undefined,
            bullets: [...s.bullets],
          }),
        )
      : []
  const talkingPoints = (
    project.talkingPoints.length > 0
      ? project.talkingPoints
      : extractTalkingPoints(project.materialText, slides)
  ).map((tp) => ({ ...tp, covered: false }))

  return {
    id: sessionId || `rc_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
    projectId: project.id,
    title: project.title,
    mode: project.mode,
    role: project.role,
    strictness: project.strictness,
    strategyId: project.strategyId || project.strictness,
    language: project.language,
    stakeholder: project.stakeholder,
    materialTitle: project.materialTitle,
    materialFilePath: project.materialFilePath,
    materialText: project.materialText,
    projectPath: project.projectPath,
    projectGrillBrief: project.projectGrillBrief,
    slides,
    talkingPoints,
    turns: [],
    durationSec: 0,
    createdAt: now,
    updatedAt: now,
    scorecard: null,
  }
}

export function describeProjectMaterial(project: RehearsalProject): string {
  if (project.mode === 'presentation') {
    const count = project.slides.length
    if (count > 0) {
      return `演示文稿 · ${count} 页讲稿`
    }
    return project.slideSyncDefault ? '桌面 Keynote / PPT 实时跟页' : project.materialTitle || '演讲大纲'
  }
  if (project.mode === 'interview') {
    const hasRepo = Boolean(project.projectPath)
    if (project.materialSource === 'file' && project.materialTitle) {
      return hasRepo ? `${project.materialTitle} + 代码仓库` : project.materialTitle
    }
    return hasRepo ? '候选人简历 + 本地代码仓库' : '候选人简历 + 岗位要求'
  }
  if (project.materialSource === 'file' && project.materialTitle) {
    return project.materialTitle
  }
  const tpCount = project.talkingPoints.length
  return tpCount > 0 ? `汇报提纲 · ${tpCount} 项要点` : '汇报方案提纲'
}

export function getProjectMaterialSnippet(project: RehearsalProject): string {
  if (project.mode === 'presentation' && project.slides.length > 0) {
    const titles = project.slides
      .slice(0, 3)
      .map((s) => s.title.replace(/\s*\(\d+\s*[sm秒分]+\)\s*$/i, '').trim())
      .filter(Boolean)
    if (titles.length > 0) return titles.join(' → ')
  }
  const lines = project.materialText
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((l) => l.replace(/^#+\s*/, '').replace(/^[-*•·]\s*/, '').trim())
    .filter((l) => l.length >= 6 && !/^---+$/.test(l))
  return lines[0] || '已配置演练材料，进入演练室即可开始语音实战'
}

export function getLatestSessionForProject(
  project: RehearsalProject,
  sessions: RehearsalSessionRecord[],
): RehearsalSessionRecord | null {
  const byId = sessions.filter((s) => s.projectId === project.id)
  if (byId.length > 0) {
    const scored = byId.find((s) => Boolean(s.scorecard))
    return scored || byId[0] || null
  }
  // Legacy fallback for sessions created before projectId existed
  const byTitleAndMode = sessions.filter((s) => !s.projectId && s.mode === project.mode && s.title === project.title)
  if (byTitleAndMode.length > 0) {
    return byTitleAndMode.find((s) => Boolean(s.scorecard)) || byTitleAndMode[0] || null
  }
  return null
}

export function normalizeProject(raw: unknown): RehearsalProject | null {
  if (!raw || typeof raw !== 'object') return null
  const obj = raw as Record<string, unknown>
  const id = typeof obj.id === 'string' && obj.id.trim() ? obj.id.trim() : ''
  if (!id) return null
  const mode: RehearsalMode =
    obj.mode === 'presentation' || obj.mode === 'pitch' ? obj.mode : 'interview'
  const meta = MODE_META[mode]
  const materialText = typeof obj.materialText === 'string' ? obj.materialText : ''
  const rawSlides = Array.isArray(obj.slides) ? (obj.slides as SlideCard[]) : []
  const slides =
    mode === 'presentation'
      ? rawSlides.length > 0
        ? rawSlides.map((s, idx) => ({
            index: idx,
            title: typeof s?.title === 'string' && s.title.trim() ? s.title : `第 ${idx + 1} 页`,
            bullets: Array.isArray(s?.bullets) ? s.bullets.map(String) : [],
            notes: typeof s?.notes === 'string' ? s.notes : '',
            targetSec: typeof s?.targetSec === 'number' && Number.isFinite(s.targetSec) ? s.targetSec : 60,
            spentSec: 0,
          }))
        : parseSlideOutline(materialText)
      : []
  const rawPoints = Array.isArray(obj.talkingPoints) ? obj.talkingPoints : []
  const talkingPoints =
    rawPoints.length > 0
      ? rawPoints
          .filter((p): p is { id: string; text: string; covered?: boolean } => Boolean(p && typeof p === 'object'))
          .map((p, idx) => ({
            id: typeof p.id === 'string' && p.id ? p.id : `tp_${idx + 1}`,
            text: String(p.text || ''),
            covered: Boolean(p.covered),
          }))
          .filter((p) => p.text)
      : extractTalkingPoints(materialText, slides)

  const strictness: StrictnessLevel =
    obj.strictness === 'friendly' || obj.strictness === 'pressure' ? obj.strictness : 'senior'
  const source: ProjectMaterialSource =
    obj.materialSource === 'demo' ||
    obj.materialSource === 'file' ||
    obj.materialSource === 'suiji' ||
    obj.materialSource === 'live-screen'
      ? obj.materialSource
      : 'paste'

  return {
    id,
    title: typeof obj.title === 'string' && obj.title.trim() ? obj.title.trim() : `${meta.label}项目`,
    mode,
    isStarterDemo: Boolean(obj.isStarterDemo),
    role: typeof obj.role === 'string' && obj.role.trim() ? obj.role.trim() : meta.defaultRole,
    stakeholder:
      typeof obj.stakeholder === 'string' && obj.stakeholder.trim()
        ? obj.stakeholder.trim()
        : meta.defaultStakeholder,
    strictness,
    strategyId: typeof obj.strategyId === 'string' && obj.strategyId.trim() ? obj.strategyId.trim() : strictness,
    language: obj.language === 'en' || obj.language === 'bilingual' ? obj.language : 'zh',
    materialTitle:
      typeof obj.materialTitle === 'string' && obj.materialTitle.trim()
        ? obj.materialTitle.trim()
        : meta.defaultMaterialTitle,
    materialFilePath:
      typeof obj.materialFilePath === 'string' && obj.materialFilePath.trim()
        ? obj.materialFilePath.trim()
        : undefined,
    materialSource: source,
    materialText,
    slides,
    talkingPoints,
    slideSyncDefault: mode === 'presentation' ? Boolean(obj.slideSyncDefault) : false,
    projectPath: typeof obj.projectPath === 'string' && obj.projectPath.trim() ? obj.projectPath : undefined,
    projectGrillBrief:
      typeof obj.projectGrillBrief === 'string' && obj.projectGrillBrief.trim()
        ? obj.projectGrillBrief
        : undefined,
    createdAt: typeof obj.createdAt === 'string' && obj.createdAt ? obj.createdAt : new Date().toISOString(),
    updatedAt: typeof obj.updatedAt === 'string' && obj.updatedAt ? obj.updatedAt : new Date().toISOString(),
  }
}

export function parseProjectsPayload(raw: unknown): { seeded: boolean; projects: RehearsalProject[] } {
  if (!raw || typeof raw !== 'object') {
    return { seeded: false, projects: [] }
  }
  const obj = raw as { seeded?: unknown; projects?: unknown }
  const list = Array.isArray(raw) ? raw : Array.isArray(obj.projects) ? obj.projects : []
  const seen = new Set<string>()
  const projects: RehearsalProject[] = []
  for (const item of list) {
    const normalized = normalizeProject(item)
    if (!normalized || seen.has(normalized.id)) continue
    seen.add(normalized.id)
    projects.push(normalized)
  }
  projects.sort((a, b) => (Date.parse(b.updatedAt) || 0) - (Date.parse(a.updatedAt) || 0))
  return {
    seeded: Boolean(obj.seeded) || projects.length > 0,
    projects,
  }
}

export function serializeProjectsPayload(projects: RehearsalProject[]): string {
  const clean = projects.slice(0, 80).map((p) => ({
    ...p,
    slides: p.slides.map(({ capturedDataUrl: _drop, ...rest }) => rest),
  }))
  return JSON.stringify(
    {
      version: 1,
      seeded: true,
      updatedAt: new Date().toISOString(),
      projects: clean,
    },
    null,
    2,
  )
}

export function upsertProjectList(
  projects: RehearsalProject[],
  nextProject: RehearsalProject,
): RehearsalProject[] {
  const stamped: RehearsalProject = {
    ...nextProject,
    updatedAt: new Date().toISOString(),
  }
  const merged = [stamped, ...projects.filter((p) => p.id !== stamped.id)]
  return merged.sort((a, b) => (Date.parse(b.updatedAt) || 0) - (Date.parse(a.updatedAt) || 0))
}
