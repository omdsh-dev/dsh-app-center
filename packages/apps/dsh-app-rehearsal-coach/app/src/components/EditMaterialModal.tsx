/**
 * Clean Project & Material Editor Modal (`EditMaterialModal`).
 *
 * Keeps the main Rehearsal Room completely clutter-free while giving users
 * full power to edit material, upload replacement files, import from 随记,
 * attach a local code repository for Tier-2 Agent analysis, or customize strategies.
 */
import React, { useEffect, useState } from 'react'
import { parseSlideOutline } from '../analytics.ts'
import type { SuijiNoteSearchItem } from '../coach-engine.ts'
import {
  BookNoteIcon,
  CloseXIcon,
  FileUploadIcon,
  FolderCodeIcon,
  ScreenSyncIcon,
  SparkleIcon,
} from '../icons.tsx'
import { MODE_META } from '../projects.ts'
import type {
  ProjectMaterialSource,
  RehearsalLanguage,
  RehearsalMode,
  RehearsalProject,
  RehearsalStrategy,
  SlideCard,
  StrictnessLevel,
} from '../types.ts'
import type { ParsedImportedDocument } from './NewProjectWizardModal.tsx'

export interface EditMaterialModalProps {
  open: boolean
  project: RehearsalProject | null
  strategies: RehearsalStrategy[]
  importingFile: boolean
  importStatus?: string
  repoAnalyzing: boolean
  repoAnalyzeStatus: string
  onClose: () => void
  onOpenStrategyEditor: () => void
  onPickLocalDocument: (mode: RehearsalMode) => Promise<ParsedImportedDocument | null>
  onPickProjectFolder: () => Promise<string | null>
  onRunRepoAgentAnalysis: (projectPath: string, role: string) => Promise<string | null>
  onSearchSuijiNotes: (query: string) => Promise<SuijiNoteSearchItem[]>
  onSaveProject: (updated: RehearsalProject) => void
}

export function EditMaterialModal({
  open,
  project,
  strategies,
  importingFile,
  importStatus,
  repoAnalyzing,
  repoAnalyzeStatus,
  onClose,
  onOpenStrategyEditor,
  onPickLocalDocument,
  onPickProjectFolder,
  onRunRepoAgentAnalysis,
  onSearchSuijiNotes,
  onSaveProject,
}: EditMaterialModalProps) {
  const [title, setTitle] = useState('')
  const [role, setRole] = useState('')
  const [stakeholder, setStakeholder] = useState('')
  const [strategyId, setStrategyId] = useState('senior')
  const [strictness, setStrictness] = useState<StrictnessLevel>('senior')
  const [language, setLanguage] = useState<RehearsalLanguage>('zh')
  const [materialTitle, setMaterialTitle] = useState('')
  const [materialSource, setMaterialSource] = useState<ProjectMaterialSource>('paste')
  const [materialText, setMaterialText] = useState('')
  const [slides, setSlides] = useState<SlideCard[]>([])
  const [slideSyncDefault, setSlideSyncDefault] = useState(false)
  const [projectPath, setProjectPath] = useState('')
  const [projectGrillBrief, setProjectGrillBrief] = useState('')

  const [suijiOpen, setSuijiOpen] = useState(false)
  const [suijiQuery, setSuijiQuery] = useState('')
  const [suijiLoading, setSuijiLoading] = useState(false)
  const [suijiResults, setSuijiResults] = useState<SuijiNoteSearchItem[]>([])

  useEffect(() => {
    if (!open || !project) return
    setTitle(project.title)
    setRole(project.role)
    setStakeholder(project.stakeholder)
    setStrategyId(project.strategyId || project.strictness)
    setStrictness(project.strictness)
    setLanguage(project.language)
    setMaterialTitle(project.materialTitle)
    setMaterialSource(project.materialSource)
    setMaterialText(project.materialText)
    setSlides(project.slides)
    setSlideSyncDefault(project.slideSyncDefault)
    setProjectPath(project.projectPath || '')
    setProjectGrillBrief(project.projectGrillBrief || '')
    setSuijiOpen(false)
  }, [open, project])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open || !project) return null

  const meta = MODE_META[project.mode]

  const handlePickFile = async () => {
    const parsed = await onPickLocalDocument(project.mode)
    if (!parsed) return
    setMaterialTitle(parsed.fileName)
    setMaterialText(parsed.text)
    setMaterialSource('file')
    setSlides(parsed.slides || (project.mode === 'presentation' ? parseSlideOutline(parsed.text) : []))
  }

  const handleOpenSuiji = async () => {
    const next = !suijiOpen
    setSuijiOpen(next)
    if (next) {
      setSuijiLoading(true)
      try {
        setSuijiResults(await onSearchSuijiNotes(suijiQuery))
      } finally {
        setSuijiLoading(false)
      }
    }
  }

  const handleSearchSuiji = async (q: string) => {
    setSuijiQuery(q)
    setSuijiLoading(true)
    try {
      setSuijiResults(await onSearchSuijiNotes(q))
    } finally {
      setSuijiLoading(false)
    }
  }

  const handlePickRepo = async () => {
    const folder = await onPickProjectFolder()
    if (folder) setProjectPath(folder)
  }

  const handleRunAgentGrill = async () => {
    if (!projectPath) return
    const brief = await onRunRepoAgentAnalysis(projectPath, role || meta.defaultRole)
    if (brief) setProjectGrillBrief(brief)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const cleanText = materialText.trim()
    const nextSlides =
      project.mode === 'presentation'
        ? slides.length > 0 && cleanText === project.materialText
          ? slides
          : parseSlideOutline(cleanText)
        : []
    const matchedStrategy = strategies.find((s) => s.id === strategyId)

    onSaveProject({
      ...project,
      title: title.trim() || project.title,
      role: role.trim() || meta.defaultRole,
      stakeholder: stakeholder.trim() || meta.defaultStakeholder,
      strategyId: matchedStrategy?.id || strategyId,
      strictness: matchedStrategy?.baseLevel || strictness,
      language,
      materialTitle: materialTitle.trim() || meta.defaultMaterialTitle,
      materialSource,
      materialText: cleanText,
      slides: nextSlides,
      slideSyncDefault: project.mode === 'presentation' ? slideSyncDefault : false,
      projectPath: project.mode === 'interview' ? projectPath || undefined : undefined,
      projectGrillBrief: project.mode === 'interview' ? projectGrillBrief || undefined : undefined,
      updatedAt: new Date().toISOString(),
    })
    onClose()
  }

  return (
    <div className="rc-modal-backdrop" onClick={onClose}>
      <div
        className="rc-modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="编辑演练材料与项目设置"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="rc-modal-head">
          <div className="rc-modal-head-left">
            <h2 className="rc-modal-title">编辑材料与设置</h2>
            <span className="rc-scenario-badge">{meta.label}</span>
          </div>
          <button type="button" className="rc-icon-btn" aria-label="关闭弹窗" onClick={onClose}>
            <CloseXIcon size={15} />
          </button>
        </div>

        <form className="rc-modal-body" onSubmit={handleSubmit}>
          <div className="rc-form-row-2-even">
            <div className="rc-form-field">
              <label className="rc-form-label" htmlFor="rc-edit-title">
                项目名称
              </label>
              <div className="rc-input-shell">
                <input
                  id="rc-edit-title"
                  type="text"
                  className="rc-bare-input"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
            </div>

            {project.mode !== 'presentation' ? (
              <div className="rc-form-field">
                <label className="rc-form-label" htmlFor="rc-edit-subject">
                  {project.mode === 'interview' ? '目标岗位' : '评审 / 听众角色'}
                </label>
                <div className="rc-input-shell">
                  <input
                    id="rc-edit-subject"
                    type="text"
                    className="rc-bare-input"
                    value={project.mode === 'interview' ? role : stakeholder}
                    onChange={(e) =>
                      project.mode === 'interview'
                        ? setRole(e.target.value)
                        : setStakeholder(e.target.value)
                    }
                  />
                </div>
              </div>
            ) : (
              <div className="rc-form-field">
                <span className="rc-form-label">演练语言</span>
                <div className="rc-segmented" role="radiogroup" aria-label="演练语言">
                  {(
                    [
                      ['zh', '中文'],
                      ['en', 'EN'],
                      ['bilingual', '双语'],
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
            )}
          </div>

          <div className="rc-wizard-pref-row">
            <div className="rc-form-field">
              <div className="rc-label-row">
                <span className="rc-form-label">教练策略</span>
                <button type="button" className="rc-link-btn" onClick={onOpenStrategyEditor}>
                  自定义策略
                </button>
              </div>
              <div className="rc-segmented" role="radiogroup" aria-label="教练策略">
                {strategies.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    role="radio"
                    aria-checked={strategyId === s.id}
                    className={`rc-seg-btn ${strategyId === s.id ? 'is-active' : ''}`}
                    onClick={() => {
                      setStrategyId(s.id)
                      setStrictness(s.baseLevel)
                    }}
                  >
                    {s.name}
                  </button>
                ))}
              </div>
            </div>

            {project.mode !== 'presentation' && (
              <div className="rc-form-field">
                <span className="rc-form-label">演练语言</span>
                <div className="rc-segmented" role="radiogroup" aria-label="演练语言">
                  {(
                    [
                      ['zh', '中文'],
                      ['en', 'EN'],
                      ['bilingual', '双语'],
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
            )}
          </div>

          {project.mode === 'presentation' && (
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
                  <span>进入演练室默认开启桌面 Keynote / PowerPoint 实时跟页</span>
                </div>
              </div>
            </label>
          )}

          {/* Local Repo Attachment for Interview */}
          {project.mode === 'interview' && (
            <div className="rc-repo-inline-box">
              <div className="rc-repo-inline-left">
                <FolderCodeIcon size={14} />
                <span>
                  {projectPath
                    ? `已附加代码目录：${projectPath.split('/').pop()}`
                    : '可选：附加本地项目代码目录，让面试官针对真实代码深挖'}
                </span>
              </div>
              <div className="rc-repo-inline-actions">
                <button type="button" className="rc-btn rc-btn-sm" onClick={() => void handlePickRepo()}>
                  {projectPath ? '更换目录' : '选择目录'}
                </button>
                {projectPath && (
                  <button
                    type="button"
                    className="rc-btn rc-btn-sm rc-btn-accent-soft"
                    disabled={repoAnalyzing}
                    onClick={() => void handleRunAgentGrill()}
                  >
                    <SparkleIcon size={13} />
                    <span>{repoAnalyzing ? '分析中…' : '提炼拷打题纲'}</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {repoAnalyzeStatus && (
            <div className="rc-inline-notice" role="status">
              <SparkleIcon size={13} />
              <span>{repoAnalyzeStatus}</span>
            </div>
          )}

          {importingFile && importStatus && (
            <div className="rc-inline-notice" role="status" aria-live="polite">
              <SparkleIcon size={13} />
              <span>{importStatus}</span>
            </div>
          )}

          {/* Material Content & Quick Re-import */}
          <div className="rc-form-field">
            <div className="rc-label-row">
              <span className="rc-form-label">
                演练材料正文（{materialTitle || '未命名材料'}）
              </span>
              <div className="rc-label-actions">
                <button
                  type="button"
                  className="rc-link-btn"
                  disabled={importingFile}
                  onClick={() => void handlePickFile()}
                >
                  <FileUploadIcon size={12} />
                  <span>{importingFile ? '解析中…' : '重新导入文件'}</span>
                </button>
                <button
                  type="button"
                  className="rc-link-btn"
                  onClick={() => void handleOpenSuiji()}
                >
                  <BookNoteIcon size={12} />
                  <span>从随记导入</span>
                </button>
              </div>
            </div>

            {suijiOpen && (
              <div className="rc-inline-suiji-box">
                <div className="rc-suiji-drawer-head">
                  <div className="rc-search-shell">
                    <input
                      type="search"
                      className="rc-bare-input"
                      value={suijiQuery}
                      onChange={(e) => void handleSearchSuiji(e.target.value)}
                      placeholder="搜索随记笔记…"
                    />
                  </div>
                  <button
                    type="button"
                    className="rc-icon-btn"
                    aria-label="关闭随记列表"
                    onClick={() => setSuijiOpen(false)}
                  >
                    <CloseXIcon size={13} />
                  </button>
                </div>
                <div className="rc-suiji-list">
                  {suijiLoading ? (
                    <div className="rc-empty-quiet">检索中…</div>
                  ) : suijiResults.length === 0 ? (
                    <div className="rc-empty-quiet">无匹配笔记</div>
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
                          if (project.mode === 'presentation') setSlides(parseSlideOutline(combined))
                          setSuijiOpen(false)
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

            <div className="rc-textarea-shell">
              <textarea
                className="rc-bare-textarea rc-edit-textarea"
                rows={8}
                value={materialText}
                onChange={(e) => {
                  setMaterialText(e.target.value)
                  if (project.mode === 'presentation') {
                    setSlides(parseSlideOutline(e.target.value))
                  }
                }}
              />
            </div>
          </div>

          <div className="rc-modal-footer">
            <button type="button" className="rc-btn" onClick={onClose}>
              取消
            </button>
            <button type="submit" className="rc-btn rc-btn-primary">
              保存更改
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
