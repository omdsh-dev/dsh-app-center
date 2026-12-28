/**
 * Left Pane Material & Slide Stage — Clean Single-Row Studio Setup.
 *
 * - ONE calm setup strip per mode (editable role/audience input with quick-pick popover,
 *   editable strategy pills +「编辑策略」, unified「导入材料 ▾」menu,「编辑文本」,「开始演练」).
 * - Real drag-and-drop & file picker for `.pptx` / `.pdf` / `.docx` / `.md` / `.txt`.
 * - Plain-language「自动跟随 Keynote / PPT 翻页」control with clear 1-line explanation.
 * - Zero nested card-in-card soup, zero box-in-box input ghost outlines.
 */
import React, { useEffect, useRef, useState } from 'react'
import { formatSecondsMmSs } from '../analytics.ts'
import type { SuijiNoteSearchItem } from '../coach-engine.ts'
import {
  BookNoteIcon,
  CheckCircleIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseXIcon,
  FileUploadIcon,
  FloatingPillIcon,
  FolderCodeIcon,
  RefreshIcon,
  ScreenSyncIcon,
  SparkleIcon,
} from '../icons.tsx'
import type {
  RehearsalLanguage,
  RehearsalMode,
  RehearsalStrategy,
  SlideCard,
  TalkingPointItem,
} from '../types.ts'

const INTERVIEW_ROLE_SUGGESTIONS = ['前端架构', '后端系统', 'AI 算法', '产品经理', '系统设计', '工程管理']
const PITCH_AUDIENCE_SUGGESTIONS = ['投资人', '大客户决策层', '技术评审委员会', '高管述职', '英文 Standup']

export interface MaterialStageProps {
  mode: RehearsalMode
  role: string
  onRoleChange: (role: string) => void
  strategies: RehearsalStrategy[]
  activeStrategy: RehearsalStrategy
  onSelectStrategy: (id: string) => void
  onOpenStrategyEditor: () => void
  language: RehearsalLanguage
  onLanguageChange: (lang: RehearsalLanguage) => void
  stakeholder: string
  onStakeholderChange: (s: string) => void
  materialTitle: string
  materialText: string
  onMaterialTextChange: (text: string, title?: string) => void
  projectPath: string
  onClearProjectFolder: () => void
  projectGrillBrief: string
  repoAnalyzing: boolean
  repoAnalyzeStatus: string
  importingFile: boolean
  onPickLocalFile: () => void
  onDropLocalFile: (file: File) => void
  onPickProjectFolder: () => void
  onRunRepoAgentAnalysis: () => void
  onSearchSuijiNotes: (q: string) => Promise<SuijiNoteSearchItem[]>
  onImportSuijiNote: (note: SuijiNoteSearchItem) => void
  slides: SlideCard[]
  activeSlideIndex: number
  onSelectSlide: (idx: number) => void
  slideSyncEnabled: boolean
  onToggleSlideSync: () => void
  slideSyncBusy: boolean
  onManualSyncSlide: () => void
  lastCaptureDataUrl: string
  onOpenFloatingHud: () => void
  talkingPoints: TalkingPointItem[]
  onToggleTalkingPoint: (id: string) => void
  onAddTalkingPoint: (text: string) => void
  isRehearsing: boolean
  onStartRehearsal: () => void
  onAskAboutCurrentSlide: () => void
}

export function MaterialStage(props: MaterialStageProps) {
  const {
    mode,
    role,
    onRoleChange,
    strategies,
    activeStrategy,
    onSelectStrategy,
    onOpenStrategyEditor,
    language,
    onLanguageChange,
    stakeholder,
    onStakeholderChange,
    materialTitle,
    materialText,
    onMaterialTextChange,
    projectPath,
    onClearProjectFolder,
    projectGrillBrief,
    repoAnalyzing,
    repoAnalyzeStatus,
    importingFile,
    onPickLocalFile,
    onDropLocalFile,
    onPickProjectFolder,
    onRunRepoAgentAnalysis,
    onSearchSuijiNotes,
    onImportSuijiNote,
    slides,
    activeSlideIndex,
    onSelectSlide,
    slideSyncEnabled,
    onToggleSlideSync,
    slideSyncBusy,
    onManualSyncSlide,
    lastCaptureDataUrl,
    onOpenFloatingHud,
    talkingPoints,
    onToggleTalkingPoint,
    onAddTalkingPoint,
    isRehearsing,
    onStartRehearsal,
    onAskAboutCurrentSlide,
  } = props

  const [showMaterialEditor, setShowMaterialEditor] = useState(false)
  const [importMenuOpen, setImportMenuOpen] = useState(false)
  const [roleSuggestOpen, setRoleSuggestOpen] = useState(false)
  const [suijiOpen, setSuijiOpen] = useState(false)
  const [suijiQuery, setSuijiQuery] = useState('')
  const [suijiResults, setSuijiResults] = useState<SuijiNoteSearchItem[]>([])
  const [suijiLoading, setSuijiLoading] = useState(false)
  const [newPointText, setNewPointText] = useState('')
  const [dragActive, setDragActive] = useState(false)

  const importMenuRef = useRef<HTMLDivElement | null>(null)
  const roleBoxRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!importMenuOpen && !roleSuggestOpen) return
    const onDown = (e: MouseEvent) => {
      if (importMenuOpen && importMenuRef.current && !importMenuRef.current.contains(e.target as Node)) {
        setImportMenuOpen(false)
      }
      if (roleSuggestOpen && roleBoxRef.current && !roleBoxRef.current.contains(e.target as Node)) {
        setRoleSuggestOpen(false)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setImportMenuOpen(false)
        setRoleSuggestOpen(false)
      }
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [importMenuOpen, roleSuggestOpen])

  const activeSlide = slides[activeSlideIndex] || null
  const coveredCount = talkingPoints.filter((p) => p.covered).length

  const handleOpenSuiji = async () => {
    setImportMenuOpen(false)
    setSuijiOpen(true)
    setSuijiLoading(true)
    try {
      const items = await onSearchSuijiNotes(suijiQuery)
      setSuijiResults(items)
    } finally {
      setSuijiLoading(false)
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

  const handleAddPoint = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newPointText.trim()) return
    onAddTalkingPoint(newPointText.trim())
    setNewPointText('')
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    if (!dragActive) setDragActive(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragActive(false)
    const file = e.dataTransfer?.files?.[0]
    if (file) onDropLocalFile(file)
  }

  const suggestions = mode === 'pitch' ? PITCH_AUDIENCE_SUGGESTIONS : INTERVIEW_ROLE_SUGGESTIONS
  const subjectValue = mode === 'pitch' ? stakeholder : role
  const onSubjectChange = mode === 'pitch' ? onStakeholderChange : onRoleChange

  return (
    <div
      className={`rc-stage ${dragActive ? 'is-drag-over' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* ONE Clean, Calm Setup Strip */}
      <div className="rc-stage-toolbar">
        <div className="rc-setup-strip">
          {/* Editable Role / Audience Combobox (Interview & Pitch) */}
          {mode !== 'presentation' && (
            <div ref={roleBoxRef} className="rc-combo-wrap">
              <div className="rc-combo-shell">
                <span className="rc-combo-label">
                  {mode === 'pitch' ? '听众' : '岗位'}
                </span>
                <input
                  type="text"
                  className="rc-bare-input rc-combo-input"
                  value={subjectValue}
                  onFocus={() => setRoleSuggestOpen(true)}
                  onChange={(e) => onSubjectChange(e.target.value)}
                  placeholder={mode === 'pitch' ? '输入听众角色…' : '输入岗位或主题…'}
                  aria-label={mode === 'pitch' ? '听众或对手角色' : '演练岗位或主题'}
                />
              </div>
              {roleSuggestOpen && (
                <div className="rc-popover-menu rc-suggest-popover" role="listbox" aria-label="快捷角色推荐">
                  <div className="rc-popover-hint">常用快捷选择（可直接输入任意主题）</div>
                  <div className="rc-suggest-grid">
                    {suggestions.map((item) => (
                      <button
                        key={item}
                        type="button"
                        role="option"
                        aria-selected={subjectValue === item}
                        className={`rc-chip ${subjectValue === item ? 'is-selected' : ''}`}
                        onClick={() => {
                          onSubjectChange(item)
                          setRoleSuggestOpen(false)
                        }}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Language Toggle (Pitch mode) */}
          {mode === 'pitch' && (
            <div className="rc-segmented rc-segmented-sm" role="radiogroup" aria-label="语言">
              {(
                [
                  ['zh', '中文'],
                  ['en', 'EN'],
                  ['bilingual', '双语'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  role="radio"
                  aria-checked={language === key}
                  className={`rc-seg-btn ${language === key ? 'is-active' : ''}`}
                  onClick={() => onLanguageChange(key)}
                >
                  {label}
                </button>
              ))}
            </div>
          )}

          {/* Editable Strategy Presets + 「编辑策略」 */}
          <div className="rc-strategy-group">
            <div className="rc-segmented rc-segmented-sm" role="radiogroup" aria-label="演练策略">
              {strategies.map((strat) => (
                <button
                  key={strat.id}
                  type="button"
                  role="radio"
                  aria-checked={activeStrategy.id === strat.id}
                  className={`rc-seg-btn ${activeStrategy.id === strat.id ? 'is-active' : ''}`}
                  onClick={() => onSelectStrategy(strat.id)}
                  title={`${strat.name}：${strat.personaPrompt}`}
                >
                  {strat.name}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="rc-btn rc-btn-sm rc-btn-ghost"
              onClick={onOpenStrategyEditor}
              title="查看并编辑考官人设、考察维度与单轮建议时长"
            >
              编辑策略
            </button>
          </div>

          {/* Unified 「导入材料 ▾」 Dropdown */}
          <div ref={importMenuRef} className="rc-dropdown-wrap">
            <button
              type="button"
              className="rc-btn rc-btn-sm"
              aria-haspopup="menu"
              aria-expanded={importMenuOpen}
              disabled={importingFile}
              onClick={() => setImportMenuOpen((v) => !v)}
            >
              <FileUploadIcon size={13} />
              <span>{importingFile ? '解析文件中…' : '导入材料 ▾'}</span>
            </button>

            {importMenuOpen && (
              <div className="rc-popover-menu rc-import-menu" role="menu">
                <button
                  type="button"
                  role="menuitem"
                  className="rc-menu-item"
                  onClick={() => {
                    setImportMenuOpen(false)
                    onPickLocalFile()
                  }}
                >
                  <FileUploadIcon size={14} className="rc-menu-icon" />
                  <div className="rc-menu-copy">
                    <div className="rc-menu-title">
                      {mode === 'presentation'
                        ? '导入演示文稿 / 大纲（.pptx / .pdf / .md / .txt）'
                        : mode === 'interview'
                          ? '导入简历 / JD 文件（.pdf / .md / .txt / .docx）'
                          : '导入汇报提案文件（.pdf / .md / .txt / .docx）'}
                    </div>
                    <div className="rc-menu-desc">
                      {mode === 'presentation'
                        ? '自动解析每一页标题、要点与演讲者备注，也支持直接拖拽文件进来'
                        : '自动提取文本内容并生成关键表达要点清单'}
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  className="rc-menu-item"
                  onClick={() => void handleOpenSuiji()}
                >
                  <BookNoteIcon size={14} className="rc-menu-icon" />
                  <div className="rc-menu-copy">
                    <div className="rc-menu-title">从随记导入笔记</div>
                    <div className="rc-menu-desc">直接检索并导入你在「随记」中整理的准备资料</div>
                  </div>
                </button>

                {mode === 'interview' && (
                  <button
                    type="button"
                    role="menuitem"
                    className="rc-menu-item"
                    onClick={() => {
                      setImportMenuOpen(false)
                      onPickProjectFolder()
                    }}
                  >
                    <FolderCodeIcon size={14} className="rc-menu-icon" />
                    <div className="rc-menu-copy">
                      <div className="rc-menu-title">附加本地项目目录</div>
                      <div className="rc-menu-desc">让面试官读取你的真实代码细节并提炼深挖拷打题纲</div>
                    </div>
                  </button>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            className={`rc-btn rc-btn-sm ${showMaterialEditor ? 'rc-btn-accent-soft' : 'rc-btn-ghost'}`}
            onClick={() => setShowMaterialEditor((v) => !v)}
          >
            {showMaterialEditor ? '完成编辑' : '编辑文本'}
          </button>

          {!isRehearsing && (
            <button
              type="button"
              className="rc-btn rc-btn-sm rc-btn-primary rc-ml-auto"
              onClick={onStartRehearsal}
            >
              开始演练
            </button>
          )}
        </div>

        {/* Attached Local Project Strip (only appears once user explicitly attaches a repo) */}
        {mode === 'interview' && projectPath && (
          <div className="rc-attached-repo-bar">
            <FolderCodeIcon size={13} />
            <span className="rc-attached-repo-name">已附加项目：{projectPath.split('/').pop()}</span>
            <button
              type="button"
              className="rc-btn rc-btn-sm rc-btn-accent-soft"
              onClick={onRunRepoAgentAnalysis}
              disabled={repoAnalyzing}
            >
              <SparkleIcon size={13} />
              <span>{repoAnalyzing ? '正在读取代码…' : '读取代码提炼拷打题纲'}</span>
            </button>
            <button
              type="button"
              className="rc-icon-btn rc-ml-auto"
              onClick={onClearProjectFolder}
              title="移除附加项目目录"
              aria-label="移除附加项目目录"
            >
              <CloseXIcon size={13} />
            </button>
          </div>
        )}

        {repoAnalyzeStatus && (
          <div className="rc-inline-notice" role="status">
            <SparkleIcon size={13} />
            <span>{repoAnalyzeStatus}</span>
          </div>
        )}
      </div>

      {/* Inline Suiji Importer Strip */}
      {suijiOpen && (
        <div className="rc-suiji-drawer">
          <div className="rc-suiji-drawer-head">
            <div className="rc-search-shell">
              <input
                type="search"
                className="rc-bare-input"
                value={suijiQuery}
                onChange={(e) => void handleSearchSuiji(e.target.value)}
                placeholder="搜索随记中的简历、项目复盘、演讲稿…"
                autoFocus
              />
            </div>
            <button
              type="button"
              className="rc-icon-btn"
              aria-label="关闭随记导入"
              onClick={() => setSuijiOpen(false)}
            >
              <CloseXIcon size={14} />
            </button>
          </div>
          <div className="rc-suiji-list">
            {suijiLoading ? (
              <div className="rc-empty-quiet">正在检索随记知识库…</div>
            ) : suijiResults.length === 0 ? (
              <div className="rc-empty-quiet">未找到匹配的随记笔记</div>
            ) : (
              suijiResults.map((note) => (
                <button
                  key={note.path}
                  type="button"
                  className="rc-suiji-row"
                  onClick={() => {
                    onImportSuijiNote(note)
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

      {/* Full-Bleed Clean Reading / Slide Canvas */}
      <div className="rc-stage-scroll">
        {/* Presentation Visual Slide Stage */}
        {mode === 'presentation' && (
          <section className="rc-flat-section">
            {/* Plain-Language Auto-Follow Keynote / PPT Toggle Row */}
            <div className="rc-slide-follow-row">
              <div className="rc-slide-follow-copy">
                <label className="rc-toggle-label">
                  <input
                    type="checkbox"
                    className="rc-toggle-checkbox"
                    checked={slideSyncEnabled}
                    onChange={onToggleSlideSync}
                  />
                  <span className="rc-toggle-title">自动跟随 Keynote / PPT 翻页</span>
                </label>
                <div className="rc-slide-follow-desc">
                  全屏放映演示文稿时，自动识别当前讲到哪一页、统计每页用时，并针对当前页内容提问
                </div>
              </div>
              <div className="rc-slide-follow-actions">
                <button
                  type="button"
                  className="rc-btn rc-btn-sm"
                  onClick={onManualSyncSlide}
                  disabled={slideSyncBusy}
                  title="立刻识别当前屏幕上的演示页"
                >
                  <RefreshIcon size={13} className={slideSyncBusy ? 'rc-spin' : ''} />
                  <span>{slideSyncBusy ? '识别中…' : '同步当前页'}</span>
                </button>
                <button
                  type="button"
                  className="rc-btn rc-btn-sm rc-btn-ghost"
                  onClick={onOpenFloatingHud}
                  title="切到 340×156 悬浮提词窗 (Alt+Shift+R)"
                >
                  <FloatingPillIcon size={13} />
                  <span>悬浮提词窗</span>
                </button>
              </div>
            </div>

            <div className="rc-section-bar">
              <div className="rc-slide-head-left">
                <span className="rc-eyebrow">
                  {activeSlide ? `第 ${activeSlide.index + 1} / ${slides.length} 页` : '幻灯片舞台'}
                </span>
                {activeSlide && (
                  <span
                    className={`rc-slide-timer-pill dsh-num ${
                      activeSlide.spentSec > activeSlide.targetSec ? 'is-over' : ''
                    }`}
                  >
                    {formatSecondsMmSs(activeSlide.spentSec)} / {formatSecondsMmSs(activeSlide.targetSec)}
                  </span>
                )}
              </div>
              <div className="rc-slide-nav-btns">
                <button
                  type="button"
                  className="rc-icon-btn"
                  disabled={activeSlideIndex <= 0}
                  onClick={() => onSelectSlide(Math.max(0, activeSlideIndex - 1))}
                  aria-label="上一页"
                >
                  <ChevronLeftIcon size={14} />
                </button>
                <button
                  type="button"
                  className="rc-icon-btn"
                  disabled={activeSlideIndex >= slides.length - 1}
                  onClick={() => onSelectSlide(Math.min(slides.length - 1, activeSlideIndex + 1))}
                  aria-label="下一页"
                >
                  <ChevronRightIcon size={14} />
                </button>
                <button
                  type="button"
                  className="rc-btn rc-btn-sm rc-btn-accent-soft"
                  onClick={onAskAboutCurrentSlide}
                >
                  针对本页提问
                </button>
              </div>
            </div>

            {(activeSlide?.capturedDataUrl || lastCaptureDataUrl) && (
              <div className="rc-capture-stage">
                <img
                  src={activeSlide?.capturedDataUrl || lastCaptureDataUrl}
                  alt="当前同步的演示画面"
                  className="rc-capture-img"
                />
                {activeSlide?.visionSummary && (
                  <div className="rc-capture-caption">
                    <span className="rc-capture-badge">
                      <ScreenSyncIcon size={11} /> 实时画面识别
                    </span>
                    <span>{activeSlide.visionSummary}</span>
                  </div>
                )}
              </div>
            )}

            {activeSlide ? (
              <div className="rc-slide-canvas">
                <h2 className="rc-slide-canvas-title">{activeSlide.title}</h2>
                {activeSlide.bullets.length > 0 && (
                  <ul className="rc-slide-bullets">
                    {activeSlide.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}
                {activeSlide.notes && <p className="rc-slide-notes">讲稿备注：{activeSlide.notes}</p>}
              </div>
            ) : (
              <div className="rc-empty-quiet">
                点击「导入材料」或直接拖入 `.pptx` / `.pdf` / `.md` 演示文稿，也可开启上方「自动跟随 Keynote / PPT 翻页」。
              </div>
            )}

            {slides.length > 0 && (
              <div className="rc-slide-strip" role="list" aria-label="幻灯片页列表">
                {slides.map((s) => {
                  const ratio = Math.min(100, Math.round((s.spentSec / Math.max(1, s.targetSec)) * 100))
                  const over = s.spentSec > s.targetSec
                  return (
                    <button
                      key={s.index}
                      type="button"
                      className={`rc-slide-tab ${s.index === activeSlideIndex ? 'is-selected' : ''}`}
                      onClick={() => onSelectSlide(s.index)}
                    >
                      <div className="rc-slide-tab-top">
                        <span className="dsh-num">P{s.index + 1}</span>
                        <span className={`dsh-num ${over ? 'is-over' : ''}`}>
                          {formatSecondsMmSs(s.spentSec)}
                        </span>
                      </div>
                      <div className="rc-slide-tab-title">{s.title}</div>
                      <div className="rc-slide-mini-bar">
                        <div
                          className={`rc-slide-mini-fill ${over ? 'is-over' : ''}`}
                          style={{ width: `${ratio}%` }}
                        />
                      </div>
                    </button>
                  )
                })}
              </div>
            )}
          </section>
        )}

        {/* Full-Bleed Clean Document Reading / Editing Surface */}
        {(showMaterialEditor || mode !== 'presentation') && (
          <section className="rc-flat-section">
            <div className="rc-section-bar">
              <span className="rc-eyebrow">
                {materialTitle ||
                  (mode === 'interview'
                    ? '简历与经历参考'
                    : mode === 'presentation'
                      ? '演讲大纲原文（--- 或 ## 分页）'
                      : '汇报 / 谈判背景材料')}
              </span>
              <span className="rc-meta-muted dsh-num">{materialText.length} 字</span>
            </div>

            {showMaterialEditor || !materialText.trim() ? (
              <div className="rc-doc-editor-shell">
                <textarea
                  className="rc-bare-textarea"
                  value={materialText}
                  onChange={(e) => onMaterialTextChange(e.target.value)}
                  placeholder={
                    mode === 'interview'
                      ? '粘贴你的简历要点、核心项目经历，或直接拖入 .pdf / .docx / .md 文件…'
                      : mode === 'presentation'
                        ? '## 第1页：背景与核心目标 (60s)\n- 业务增长瓶颈与核心假设\n---\n## 第2页：架构升级方案 (90s)\n- 延迟降低 42%，吞吐提升 2.3x'
                        : '粘贴本次汇报提案、预算底线、核心卖点或英文 Standup 背景…'
                  }
                  rows={8}
                />
              </div>
            ) : (
              <div className="rc-doc-prose">{materialText}</div>
            )}
          </section>
        )}

        {/* Agent Deep Project Grill Brief (Hairline-Separated Section) */}
        {projectGrillBrief && (
          <section className="rc-flat-section rc-section-divider">
            <div className="rc-section-bar">
              <span className="rc-eyebrow">代码深挖拷打题纲</span>
              <span className="rc-quiet-badge">已注入面试上下文</span>
            </div>
            <div className="rc-doc-prose">{projectGrillBrief}</div>
          </section>
        )}

        {/* Minimal Flat Talking Points Checklist */}
        <section className="rc-flat-section rc-section-divider">
          <div className="rc-section-bar">
            <span className="rc-eyebrow">关键表达要点</span>
            <span className="rc-meta-muted dsh-num">
              已覆盖 {coveredCount} / {talkingPoints.length}
            </span>
          </div>

          {talkingPoints.length > 0 ? (
            <div className="rc-checklist">
              {talkingPoints.map((pt) => (
                <button
                  key={pt.id}
                  type="button"
                  className={`rc-check-row ${pt.covered ? 'is-covered' : ''}`}
                  onClick={() => onToggleTalkingPoint(pt.id)}
                >
                  <CheckCircleIcon size={15} className="rc-check-icon" />
                  <span className="rc-check-text">{pt.text}</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="rc-empty-quiet">导入材料后将自动提取必讲要点，也可在下方直接补充。</div>
          )}

          <form className="rc-add-point-shell" onSubmit={handleAddPoint}>
            <input
              type="text"
              className="rc-bare-input"
              value={newPointText}
              onChange={(e) => setNewPointText(e.target.value)}
              placeholder="+ 添加必讲核心论点或数据指标，回车确认…"
              aria-label="添加关键表达要点"
            />
            {newPointText.trim() && (
              <button type="submit" className="rc-btn rc-btn-sm rc-btn-ghost">
                添加
              </button>
            )}
          </form>
        </section>
      </div>

      {dragActive && (
        <div className="rc-drop-overlay" aria-hidden="true">
          松开导入 {mode === 'presentation' ? '.pptx / .pdf / .md' : '.pdf / .docx / .md / .txt'} 文件
        </div>
      )}
    </div>
  )
}
