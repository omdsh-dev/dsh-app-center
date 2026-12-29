/**
 * Guided 2-Step 「新建演练项目」 Wizard Modal (`NewProjectWizardModal`).
 *
 * Step 1 — 选择演练类型与项目名称:
 *   - 3 clear selectable scenario cards with plain 1-sentence descriptions
 *   - Project Name input with smart placeholder + Difficulty (`温和`/`标准`/`高压`)
 *
 * Step 2 — 导入演练材料（明确引导，绝不迷茫！）:
 *   - Tailored upload/import zone for PPT / Resume / Proposal
 *   - For PPT: explicit toggle for "演练时自动跟随桌面正在播放的 Keynote / PowerPoint"
 *   - Explicit 1-click button: "暂不导入，使用内置示例 PPT/简历/提纲体验"
 *   - Validation: must provide/import material OR load built-in starter sample
 */
import React, { useEffect, useState } from 'react'
import { parseSlideOutline } from '../analytics.ts'
import type { SuijiNoteSearchItem } from '../coach-engine.ts'
import {
  ArrowLeftIcon,
  BookNoteIcon,
  BriefcaseIcon,
  CheckCircleIcon,
  CloseXIcon,
  FileUploadIcon,
  FolderCodeIcon,
  PitchIcon,
  PresentationIcon,
  ScreenSyncIcon,
  SparkleIcon,
} from '../icons.tsx'
import {
  DIFFICULTY_OPTIONS,
  MODE_META,
  STARTER_MATERIAL_BY_MODE,
  type CreateProjectDraft,
} from '../projects.ts'
import type {
  ProjectMaterialSource,
  RehearsalLanguage,
  RehearsalMode,
  SlideCard,
  StrictnessLevel,
} from '../types.ts'

export interface ParsedImportedDocument {
  fileName: string
  text: string
  slides?: SlideCard[]
}

export interface NewProjectWizardModalProps {
  open: boolean
  defaultScenario?: RehearsalMode
  importingFile: boolean
  importStatus?: string
  onClose: () => void
  onPickLocalDocument: (mode: RehearsalMode) => Promise<ParsedImportedDocument | null>
  onParseDroppedFile: (file: File, mode: RehearsalMode) => Promise<ParsedImportedDocument | null>
  onPickProjectFolder: () => Promise<string | null>
  onSearchSuijiNotes: (query: string) => Promise<SuijiNoteSearchItem[]>
  onCreateProject: (draft: CreateProjectDraft) => void
}

const INTERVIEW_ROLE_CHIPS = ['高级前端架构师', '后端系统工程师', 'AI 算法工程师', '产品经理', '技术负责人']
const PITCH_AUDIENCE_CHIPS = ['预算评审委员会', '技术评审委员会', '投资人', '大客户决策层']

const SCENARIO_ORDER: RehearsalMode[] = ['presentation', 'interview', 'pitch']

function ScenarioCardIcon({ mode }: { mode: RehearsalMode }) {
  if (mode === 'presentation') return <PresentationIcon size={18} />
  if (mode === 'pitch') return <PitchIcon size={18} />
  return <BriefcaseIcon size={18} />
}

export function NewProjectWizardModal({
  open,
  defaultScenario = 'presentation',
  importingFile,
  importStatus,
  onClose,
  onPickLocalDocument,
  onParseDroppedFile,
  onPickProjectFolder,
  onSearchSuijiNotes,
  onCreateProject,
}: NewProjectWizardModalProps) {
  const [step, setStep] = useState<1 | 2>(1)
  const [mode, setMode] = useState<RehearsalMode>(defaultScenario)
  const [title, setTitle] = useState('')
  const [strictness, setStrictness] = useState<StrictnessLevel>('senior')
  const [language, setLanguage] = useState<RehearsalLanguage>('zh')

  // Step 2 state
  const [role, setRole] = useState('')
  const [stakeholder, setStakeholder] = useState('')
  const [materialTitle, setMaterialTitle] = useState('')
  const [materialText, setMaterialText] = useState('')
  const [materialSource, setMaterialSource] = useState<ProjectMaterialSource>('paste')
  const [slides, setSlides] = useState<SlideCard[]>([])
  const [slideSyncDefault, setSlideSyncDefault] = useState(true)
  const [projectPath, setProjectPath] = useState('')
  const [dragActive, setDragActive] = useState(false)
  const [validationError, setValidationError] = useState('')

  // Inline Suiji picker
  const [suijiOpen, setSuijiOpen] = useState(false)
  const [suijiQuery, setSuijiQuery] = useState('')
  const [suijiLoading, setSuijiLoading] = useState(false)
  const [suijiResults, setSuijiResults] = useState<SuijiNoteSearchItem[]>([])

  // Reset form whenever opened
  useEffect(() => {
    if (!open) return
    setStep(1)
    setMode(defaultScenario)
    setTitle('')
    setStrictness('senior')
    setLanguage('zh')
    setRole('')
    setStakeholder('')
    setMaterialTitle('')
    setMaterialText('')
    setMaterialSource('paste')
    setSlides([])
    setSlideSyncDefault(defaultScenario === 'presentation')
    setProjectPath('')
    setValidationError('')
    setDragActive(false)
    setSuijiOpen(false)
    setSuijiQuery('')
    setSuijiResults([])
  }, [open, defaultScenario])

  // Always reset drag highlight on window dragend / drop / blur so it never sticks
  useEffect(() => {
    if (!dragActive) return undefined
    const reset = () => setDragActive(false)
    window.addEventListener('dragend', reset)
    window.addEventListener('drop', reset)
    window.addEventListener('blur', reset)
    return () => {
      window.removeEventListener('dragend', reset)
      window.removeEventListener('drop', reset)
      window.removeEventListener('blur', reset)
    }
  }, [dragActive])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const meta = MODE_META[mode]

  const handleModeSelect = (nextMode: RehearsalMode) => {
    if (nextMode === mode) return
    setMode(nextMode)
    // Clear sample material if user switches type before finishing
    if (materialSource === 'demo') {
      setMaterialText('')
      setMaterialTitle('')
      setSlides([])
      setMaterialSource('paste')
    }
    setSlideSyncDefault(nextMode === 'presentation')
    setValidationError('')
  }

  const handleGoStep2 = (e: React.FormEvent) => {
    e.preventDefault()
    setValidationError('')
    setStep(2)
  }

  const handlePickFile = async () => {
    setValidationError('')
    const parsed = await onPickLocalDocument(mode)
    if (!parsed) return
    setMaterialTitle(parsed.fileName)
    setMaterialText(parsed.text)
    setMaterialSource('file')
    setSlides(parsed.slides || (mode === 'presentation' ? parseSlideOutline(parsed.text) : []))
  }

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault()
    setDragActive(false)
    setValidationError('')
    const file = e.dataTransfer?.files?.[0]
    if (!file) return
    const parsed = await onParseDroppedFile(file, mode)
    if (!parsed) return
    setMaterialTitle(parsed.fileName)
    setMaterialText(parsed.text)
    setMaterialSource('file')
    setSlides(parsed.slides || (mode === 'presentation' ? parseSlideOutline(parsed.text) : []))
  }

  const handleUseBuiltInSample = () => {
    const sample = STARTER_MATERIAL_BY_MODE[mode]
    setMaterialTitle(sample.materialTitle)
    setMaterialText(sample.materialText)
    setMaterialSource('demo')
    if (mode === 'presentation') {
      setSlides(parseSlideOutline(sample.materialText))
    } else {
      setSlides([])
    }
    if (mode === 'interview' && !role.trim()) {
      setRole(sample.role)
    }
    if (mode === 'pitch' && !stakeholder.trim()) {
      setStakeholder(sample.stakeholder)
    }
    setValidationError('')
  }

  const handleOpenSuiji = async () => {
    setSuijiOpen((v) => !v)
    if (!suijiOpen) {
      setSuijiLoading(true)
      try {
        const items = await onSearchSuijiNotes(suijiQuery)
        setSuijiResults(items)
      } finally {
        setSuijiLoading(false)
      }
    }
  }

  const handleSearchSuiji = async (q: string) => {
    setSuijiQuery(q)
    setSuijiLoading(true)
    try {
      const items = await onSearchSuijiNotes(q)
      setSuijiResults(items)
    } finally {
      setSuijiLoading(false)
    }
  }

  const handlePickRepo = async () => {
    const folder = await onPickProjectFolder()
    if (folder) setProjectPath(folder)
  }

  const handleMaterialTextEdit = (nextText: string) => {
    setMaterialText(nextText)
    if (materialSource === 'demo') setMaterialSource('paste')
    if (mode === 'presentation') {
      setSlides(parseSlideOutline(nextText))
    }
    if (nextText.trim()) setValidationError('')
  }

  const handleFinish = (e: React.FormEvent) => {
    e.preventDefault()
    if (!materialText.trim()) {
      setValidationError(
        `请先导入文件或粘贴演练材料，也可以点击下方「${meta.sampleButtonLabel}」立刻开始。`,
      )
      return
    }

    const finalTitle =
      title.trim() ||
      (mode === 'interview' && role.trim()
        ? `${role.trim()} 模拟面试`
        : mode === 'pitch' && stakeholder.trim()
          ? `面向${stakeholder.trim()}的汇报演练`
          : materialTitle && materialSource === 'file'
            ? materialTitle.replace(/\.[^.]+$/, '')
            : `${meta.label}演练`)

    onCreateProject({
      title: finalTitle,
      mode,
      role: mode === 'interview' ? role.trim() || meta.defaultRole : meta.defaultRole,
      stakeholder: mode === 'pitch' ? stakeholder.trim() || meta.defaultStakeholder : meta.defaultStakeholder,
      strictness,
      strategyId: strictness,
      language,
      materialTitle: materialTitle.trim() || meta.defaultMaterialTitle,
      materialSource,
      materialText: materialText.trim(),
      slides: mode === 'presentation' ? (slides.length > 0 ? slides : parseSlideOutline(materialText)) : [],
      slideSyncDefault: mode === 'presentation' ? slideSyncDefault : false,
      projectPath: mode === 'interview' ? projectPath || undefined : undefined,
      isStarterDemo: false,
    })
  }

  const parsedSlideCount = mode === 'presentation' ? parseSlideOutline(materialText).length : 0

  return (
    <div className="rc-modal-backdrop" onClick={onClose}>
      <div
        className="rc-modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="新建演练项目"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header with Clean 2-Step Progress */}
        <div className="rc-modal-head">
          <div className="rc-modal-head-left">
            <h2 className="rc-modal-title">新建演练项目</h2>
            <div className="rc-wizard-steps" aria-label="创建步骤">
              <span className={`rc-wizard-step ${step === 1 ? 'is-current' : 'is-done'}`}>
                <span className="rc-step-num dsh-num">1</span>
                <span>类型与名称</span>
              </span>
              <span className="rc-wizard-sep" aria-hidden="true">→</span>
              <span className={`rc-wizard-step ${step === 2 ? 'is-current' : ''}`}>
                <span className="rc-step-num dsh-num">2</span>
                <span>导入演练材料</span>
              </span>
            </div>
          </div>
          <button type="button" className="rc-icon-btn" aria-label="关闭弹窗" onClick={onClose}>
            <CloseXIcon size={15} />
          </button>
        </div>

        {step === 1 ? (
          <form className="rc-modal-body" onSubmit={handleGoStep2}>
            <div className="rc-form-field">
              <span className="rc-form-label">选择演练类型</span>
              <div className="rc-type-card-list" role="radiogroup" aria-label="演练类型">
                {SCENARIO_ORDER.map((key) => {
                  const item = MODE_META[key]
                  const selected = mode === key
                  return (
                    <button
                      key={key}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      className={`rc-type-card ${selected ? 'is-selected' : ''}`}
                      onClick={() => handleModeSelect(key)}
                    >
                      <span className="rc-type-card-icon">
                        <ScenarioCardIcon mode={key} />
                      </span>
                      <span className="rc-type-card-copy">
                        <span className="rc-type-card-title">{item.wizardTitle}</span>
                        <span className="rc-type-card-desc">{item.wizardDescription}</span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="rc-form-field">
              <label className="rc-form-label" htmlFor="rc-wizard-title">
                项目名称
              </label>
              <div className="rc-input-shell">
                <input
                  id="rc-wizard-title"
                  type="text"
                  className="rc-bare-input"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={meta.namePlaceholder}
                  autoFocus
                />
              </div>
            </div>

            <div className="rc-wizard-pref-row">
              <div className="rc-form-field">
                <span className="rc-form-label">演练强度（可选）</span>
                <div className="rc-segmented" role="radiogroup" aria-label="演练强度">
                  {DIFFICULTY_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      role="radio"
                      aria-checked={strictness === opt.value}
                      className={`rc-seg-btn ${strictness === opt.value ? 'is-active' : ''}`}
                      onClick={() => setStrictness(opt.value)}
                      title={opt.hint}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rc-form-field">
                <span className="rc-form-label">演练语言</span>
                <div className="rc-segmented" role="radiogroup" aria-label="演练语言">
                  {(
                    [
                      ['zh', '中文'],
                      ['en', 'English'],
                      ['bilingual', '中英双语'],
                    ] as const
                  ).map(([val, lbl]) => (
                    <button
                      key={val}
                      type="button"
                      role="radio"
                      aria-checked={language === val}
                      className={`rc-seg-btn ${language === val ? 'is-active' : ''}`}
                      onClick={() => setLanguage(val)}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="rc-modal-footer">
              <button type="button" className="rc-btn" onClick={onClose}>
                取消
              </button>
              <button type="submit" className="rc-btn rc-btn-primary">
                下一步：导入演练材料
              </button>
            </div>
          </form>
        ) : (
          <form className="rc-modal-body" onSubmit={handleFinish}>
            {/* Tailored Context Field per Scenario */}
            {mode === 'interview' && (
              <div className="rc-form-field">
                <label className="rc-form-label" htmlFor="rc-wizard-role">
                  目标岗位
                </label>
                <div className="rc-input-shell">
                  <input
                    id="rc-wizard-role"
                    type="text"
                    className="rc-bare-input"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="输入目标面试岗位，例如：高级前端架构师"
                  />
                </div>
                <div className="rc-quick-chips">
                  {INTERVIEW_ROLE_CHIPS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`rc-chip ${role === item ? 'is-selected' : ''}`}
                      onClick={() => setRole(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {mode === 'pitch' && (
              <div className="rc-form-field">
                <label className="rc-form-label" htmlFor="rc-wizard-stakeholder">
                  评审 / 听众角色
                </label>
                <div className="rc-input-shell">
                  <input
                    id="rc-wizard-stakeholder"
                    type="text"
                    className="rc-bare-input"
                    value={stakeholder}
                    onChange={(e) => setStakeholder(e.target.value)}
                    placeholder="输入对方身份，例如：预算评审委员会 / 投资人"
                  />
                </div>
                <div className="rc-quick-chips">
                  {PITCH_AUDIENCE_CHIPS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`rc-chip ${stakeholder === item ? 'is-selected' : ''}`}
                      onClick={() => setStakeholder(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {mode === 'presentation' && (
              <label className={`rc-live-follow-card ${slideSyncDefault ? 'is-enabled' : ''}`}>
                <input
                  type="checkbox"
                  className="rc-toggle-checkbox"
                  checked={slideSyncDefault}
                  onChange={(e) => setSlideSyncDefault(e.target.checked)}
                />
                <div className="rc-live-follow-copy">
                  <div className="rc-live-follow-title">
                    <ScreenSyncIcon size={14} />
                    <span>演练时自动跟随桌面正在播放的 Keynote / PowerPoint</span>
                  </div>
                  <div className="rc-live-follow-desc">
                    开启后，当你全屏放映幻灯片时，AI 会自动识别当前讲到哪一页、统计每页用时，并针对该页画面提问。
                  </div>
                </div>
              </label>
            )}

            {/* Tailored Material Upload Dropzone */}
            <div className="rc-form-field">
              <div className="rc-label-row">
                <span className="rc-form-label">
                  {mode === 'presentation'
                    ? '导入 PPT / PDF 讲稿大纲'
                    : mode === 'interview'
                      ? '导入简历或岗位说明'
                      : '导入汇报方案或提纲'}
                </span>
                <div className="rc-label-actions">
                  <button
                    type="button"
                    className="rc-link-btn"
                    onClick={() => void handleOpenSuiji()}
                  >
                    <BookNoteIcon size={12} />
                    <span>从随记导入</span>
                  </button>
                  {mode === 'interview' && (
                    <button
                      type="button"
                      className="rc-link-btn"
                      onClick={() => void handlePickRepo()}
                    >
                      <FolderCodeIcon size={12} />
                      <span>{projectPath ? `已附加：${projectPath.split('/').pop()}` : '附加本地代码目录'}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Inline Suiji Picker */}
              {suijiOpen && (
                <div className="rc-inline-suiji-box">
                  <div className="rc-suiji-drawer-head">
                    <div className="rc-search-shell">
                      <input
                        type="search"
                        className="rc-bare-input"
                        value={suijiQuery}
                        onChange={(e) => void handleSearchSuiji(e.target.value)}
                        placeholder="搜索随记中的简历、项目复盘或演讲稿…"
                      />
                    </div>
                    <button
                      type="button"
                      className="rc-icon-btn"
                      aria-label="收起随记列表"
                      onClick={() => setSuijiOpen(false)}
                    >
                      <CloseXIcon size={13} />
                    </button>
                  </div>
                  <div className="rc-suiji-list">
                    {suijiLoading ? (
                      <div className="rc-empty-quiet">正在检索随记…</div>
                    ) : suijiResults.length === 0 ? (
                      <div className="rc-empty-quiet">未找到匹配的随记笔记</div>
                    ) : (
                      suijiResults.map((note) => (
                        <button
                          key={note.path}
                          type="button"
                          className="rc-suiji-row"
                          onClick={() => {
                            const combined = `# ${note.title}\n${note.snippet || ''}`
                            setMaterialTitle(`随记：${note.title}`)
                            setMaterialText(combined)
                            setMaterialSource('suiji')
                            if (mode === 'presentation') setSlides(parseSlideOutline(combined))
                            setSuijiOpen(false)
                            setValidationError('')
                          }}
                        >
                          <span className="rc-suiji-row-title">{note.title}</span>
                          <span className="rc-suiji-row-snippet">{note.snippet || note.path}</span>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}

              <div
                className={`rc-upload-zone ${dragActive ? 'is-drag-over' : ''} ${
                  materialText.trim() ? 'has-content' : ''
                }`}
                onDragOver={(e) => {
                  e.preventDefault()
                  if (!dragActive) setDragActive(true)
                }}
                onDragLeave={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                    setDragActive(false)
                  }
                }}
                onDrop={(e) => void handleDrop(e)}
              >
                <div className="rc-upload-zone-top">
                  <div className="rc-upload-zone-copy">
                    <FileUploadIcon size={16} className="rc-upload-icon" />
                    <div>
                      <div className="rc-upload-title">
                        {mode === 'presentation'
                          ? '拖入或选择 .pptx / .pdf / 幻灯片图片 / .md'
                          : mode === 'interview'
                            ? '拖入或选择简历文件（.pdf / .docx / 图片 / .md）'
                            : '拖入或选择方案文档（.pdf / .docx / 图片 / .md）'}
                      </div>
                      <div className="rc-upload-sub">
                        {mode === 'presentation'
                          ? '优先通过 DeepSeek OCR 识别版面与扫描件，自动拆解每页标题与要点'
                          : '支持 PDF 简历、Word 文档与扫描图片 OCR 识别，自动提取必讲要点'}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="rc-btn rc-btn-sm"
                    disabled={importingFile}
                    onClick={() => void handlePickFile()}
                  >
                    {importingFile ? '解析中…' : '选择文件'}
                  </button>
                </div>

                {importingFile && importStatus && (
                  <div className="rc-inline-notice" role="status" aria-live="polite">
                    <SparkleIcon size={13} />
                    <span>{importStatus}</span>
                  </div>
                )}

                {materialText.trim() && (
                  <div className="rc-material-ready-bar">
                    <CheckCircleIcon size={14} />
                    <span>
                      已就绪：{materialTitle || '已输入演练材料'}
                      {mode === 'presentation' && parsedSlideCount > 0 ? ` · 共 ${parsedSlideCount} 页` : ''}
                      {`（${materialText.trim().length} 字）`}
                    </span>
                    <button
                      type="button"
                      className="rc-link-btn rc-ml-auto"
                      onClick={() => {
                        setMaterialText('')
                        setMaterialTitle('')
                        setSlides([])
                        setMaterialSource('paste')
                      }}
                    >
                      清空重选
                    </button>
                  </div>
                )}
              </div>

              {/* Paste Material Textarea */}
              <div className="rc-textarea-shell">
                <textarea
                  className="rc-bare-textarea rc-wizard-textarea"
                  rows={5}
                  value={materialText}
                  onChange={(e) => handleMaterialTextEdit(e.target.value)}
                  placeholder={
                    mode === 'presentation'
                      ? '或直接粘贴你的演讲大纲（使用 --- 或 ## 分隔每一页）…'
                      : mode === 'interview'
                        ? '或直接粘贴你的简历核心经历与目标岗位要求…'
                        : '或直接粘贴本次汇报方案的核心结论、预算数据与可能被问到的问题…'
                  }
                />
              </div>
            </div>

            {/* Crystal-Clear Built-in Starter Sample Option */}
            <div className="rc-sample-cta-bar">
              <div className="rc-sample-cta-copy">
                <SparkleIcon size={14} className="rc-sample-icon" />
                <span>手边暂时没有准备好的材料？可以先用内置真实案例体验完整流程</span>
              </div>
              <button
                type="button"
                className="rc-btn rc-btn-sm rc-btn-accent-soft"
                onClick={handleUseBuiltInSample}
              >
                {meta.sampleButtonLabel}
              </button>
            </div>

            {validationError && (
              <div className="rc-voice-error" role="alert">
                {validationError}
              </div>
            )}

            <div className="rc-modal-footer">
              <button
                type="button"
                className="rc-btn rc-btn-ghost"
                onClick={() => {
                  setValidationError('')
                  setStep(1)
                }}
              >
                <ArrowLeftIcon size={13} />
                <span>上一步</span>
              </button>
              <button type="submit" className="rc-btn rc-btn-primary">
                创建并进入演练
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
