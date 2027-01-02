/**
 * Left Pane of Focused Rehearsal Room (`MaterialStage`).
 *
 * Calm, clutter-free stage tailored to the active project's scenario:
 *   - ZERO multi-row toolbars or 10-button setup sprawl (editing lives cleanly in `编辑材料` modal).
 *   - PPT 演讲: Obvious "桌面 PPT 实时跟页" toggle switch + Current Slide focus card + Deck strip.
 *   - 模拟面试 / 汇报谈判: Clean context summary strip + Readable Resume / Proposal document + Key Points checklist.
 *   - Supports drag-and-drop file replacement directly onto the stage.
 */
import React, { useCallback, useEffect, useState } from 'react'
import { MarkdownRich, UiBadge, UiButton, UiSwitch, type ImageUrlResolver } from 'dsh-app-center-ui'
import { formatSecondsMmSs } from '../analytics.ts'
import {
  CheckCircleIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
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

export interface MaterialStageProps {
  mode: RehearsalMode
  role: string
  stakeholder: string
  language: RehearsalLanguage
  activeStrategy: RehearsalStrategy
  materialTitle: string
  materialFilePath?: string
  materialText: string
  projectPath: string
  projectGrillBrief: string
  repoAnalyzing: boolean
  repoAnalyzeStatus: string
  importStatus?: string
  onRunRepoAgentAnalysis: () => void
  onDropLocalFile: (file: File) => void
  onOpenEditMaterial: () => void
  slides: SlideCard[]
  activeSlideIndex: number
  onSelectSlide: (idx: number) => void
  slideSyncEnabled: boolean
  onToggleSlideSync: () => void
  slideSyncBusy: boolean
  onManualSyncSlide: () => void
  lastCaptureDataUrl: string
  talkingPoints: TalkingPointItem[]
  onToggleTalkingPoint: (id: string) => void
  onAddTalkingPoint: (text: string) => void
  onAskAboutCurrentSlide: () => void
}

function languageLabel(lang: RehearsalLanguage): string {
  if (lang === 'en') return 'English'
  if (lang === 'bilingual') return '中英双语'
  return '中文'
}

export const MaterialStage = React.memo(function MaterialStage(props: MaterialStageProps) {
  const {
    mode,
    role,
    stakeholder,
    language,
    activeStrategy,
    materialTitle,
    materialFilePath,
    materialText,
    projectPath,
    projectGrillBrief,
    repoAnalyzing,
    repoAnalyzeStatus,
    importStatus,
    onRunRepoAgentAnalysis,
    onDropLocalFile,
    onOpenEditMaterial,
    slides,
    activeSlideIndex,
    onSelectSlide,
    slideSyncEnabled,
    onToggleSlideSync,
    slideSyncBusy,
    onManualSyncSlide,
    lastCaptureDataUrl,
    talkingPoints,
    onToggleTalkingPoint,
    onAddTalkingPoint,
    onAskAboutCurrentSlide,
  } = props

  const [newPointText, setNewPointText] = useState('')
  const [dragActive, setDragActive] = useState(false)

  // Always reset drag-drop overlay on window dragend / drop / blur so it can never get stuck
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

  const resolveMaterialImageUrl = useCallback<ImageUrlResolver>(
    (rawSrc) => {
      const src = rawSrc.trim()
      if (!src) return null
      if (/^(?:https?:|data:|blob:|\/v1\/|\/|~\/|file:)/i.test(src)) return undefined
      const baseDir = materialFilePath
        ? materialFilePath.replace(/[\\/][^\\/]+$/, '')
        : projectPath
          ? projectPath.replace(/[\\/]+$/, '')
          : ''
      if (!baseDir) return undefined
      const rel = src.replace(/^\.\//, '')
      return `${baseDir}/${rel}`
    },
    [materialFilePath, projectPath],
  )

  const activeSlide = slides[activeSlideIndex] || null
  const coveredCount = talkingPoints.filter((p) => p.covered).length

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

  return (
    <div
      className={`rc-stage ${dragActive ? 'is-drag-over' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="rc-stage-scroll">
        {importStatus && (
          <div className="rc-inline-notice" role="status" aria-live="polite">
            <RefreshIcon size={13} className="rc-spin" />
            <span>{importStatus}</span>
          </div>
        )}
        {/* PPT 演讲: Clean Live Slide Follow Switch + Current Slide Stage + Slide Strip */}
        {mode === 'presentation' ? (
          <>
            <section className={`rc-slide-follow-banner ${slideSyncEnabled ? 'is-active' : ''}`}>
              <div className="rc-slide-follow-main">
                <div className="rc-switch-row">
                  <UiSwitch
                    checked={slideSyncEnabled}
                    ariaLabel="桌面 PPT 实时跟页"
                    onChange={() => onToggleSlideSync()}
                  />
                  <span className="rc-switch-copy" onClick={onToggleSlideSync}>
                    <span className="rc-switch-title">
                      桌面 PPT 实时跟页
                      {slideSyncEnabled && <UiBadge tone="success" size="sm" dot>跟随中</UiBadge>}
                    </span>
                    <span className="rc-switch-desc">
                      播放 Keynote / PowerPoint 时自动识别当前页、计时并同步提问
                    </span>
                  </span>
                </div>

                <UiButton
                  variant="secondary"
                  size="sm"
                  icon={<RefreshIcon size={13} className={slideSyncBusy ? 'rc-spin' : ''} />}
                  onClick={onManualSyncSlide}
                  disabled={slideSyncBusy}
                  title="立刻捕获并识别当前桌面的幻灯片画面"
                >
                  {slideSyncBusy ? '识别中…' : '同步当前页'}
                </UiButton>
              </div>
            </section>

            {/* Current Slide Focus Stage */}
            <section className="rc-flat-section">
              <div className="rc-section-bar">
                <div className="rc-slide-head-left">
                  <span className="rc-eyebrow">
                    {activeSlide ? `第 ${activeSlide.index + 1} / ${slides.length} 页` : '幻灯片讲稿'}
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

                {slides.length > 0 && (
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
                    <UiButton
                      variant="secondary"
                      size="sm"
                      onClick={onAskAboutCurrentSlide}
                    >
                      针对本页提问
                    </UiButton>
                  </div>
                )}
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
                <div className="rc-empty-stage-card">
                  <p className="rc-empty-quiet">
                    当前项目暂无分页讲稿。点击顶栏「编辑材料」导入 .pptx / .pdf 文件，或开启上方「桌面 PPT 实时跟页」。
                  </p>
                  <UiButton variant="secondary" size="sm" onClick={onOpenEditMaterial}>
                    导入或编辑讲稿
                  </UiButton>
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
          </>
        ) : (
          /* 模拟面试 & 汇报谈判: Clean Context Strip + Calm Document View */
          <>
            <div className="rc-context-strip">
              <span className="rc-context-pill">
                {mode === 'interview' ? `目标岗位：${role || '未设置'}` : `评审对象：${stakeholder || '未设置'}`}
              </span>
              <span className="rc-context-pill">教练策略：{activeStrategy.name}</span>
              <span className="rc-context-pill">{languageLabel(language)}</span>
            </div>

            {mode === 'interview' && projectPath && (
              <div className="rc-attached-repo-card">
                <div className="rc-repo-inline-left">
                  <FolderCodeIcon size={14} />
                  <span>已附加代码目录：{projectPath.split('/').pop()}</span>
                </div>
                <UiButton
                  variant="secondary"
                  size="sm"
                  icon={<SparkleIcon size={13} />}
                  loading={repoAnalyzing}
                  onClick={onRunRepoAgentAnalysis}
                >
                  {repoAnalyzing ? '正在读取代码…' : projectGrillBrief ? '重新提炼代码题纲' : '提炼代码拷打题纲'}
                </UiButton>
              </div>
            )}

            {repoAnalyzeStatus && (
              <div className="rc-inline-notice" role="status">
                <span>{repoAnalyzeStatus}</span>
              </div>
            )}

            <section className="rc-flat-section">
              <div className="rc-section-bar">
                <span className="rc-eyebrow">
                  {materialTitle || (mode === 'interview' ? '候选人简历与岗位要求' : '汇报提案与核心要点')}
                </span>
                <span className="rc-meta-muted dsh-num">{materialText.length} 字</span>
              </div>
              <div className="rc-doc-surface">
                <div className="rc-doc-prose">
                  <MarkdownRich text={materialText} resolveImageUrl={resolveMaterialImageUrl} />
                </div>
              </div>
            </section>

            {projectGrillBrief && (
              <section className="rc-flat-section rc-section-divider">
                <div className="rc-section-bar">
                  <span className="rc-eyebrow">代码深挖拷打题纲</span>
                  <span className="rc-quiet-badge">已注入面试上下文</span>
                </div>
                <div className="rc-doc-surface">
                  <div className="rc-doc-prose">
                    <MarkdownRich text={projectGrillBrief} resolveImageUrl={resolveMaterialImageUrl} />
                  </div>
                </div>
              </section>
            )}
          </>
        )}

        {/* Clean Talking Points Checklist */}
        <section className="rc-flat-section rc-section-divider">
          <div className="rc-section-bar">
            <span className="rc-eyebrow">必讲关键要点</span>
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
            <div className="rc-empty-quiet">可在下方补充本次演练必须讲到的核心数据或论点。</div>
          )}

          <form className="rc-add-point-shell" onSubmit={handleAddPoint}>
            <input
              type="text"
              className="rc-bare-input"
              value={newPointText}
              onChange={(e) => setNewPointText(e.target.value)}
              placeholder="+ 添加必讲要点，回车确认…"
              aria-label="添加必讲关键要点"
            />
            {newPointText.trim() && (
              <UiButton type="submit" variant="ghost" size="sm">
                添加
              </UiButton>
            )}
          </form>
        </section>
      </div>

      {dragActive && (
        <div className="rc-drop-overlay" aria-hidden="true">
          松开替换当前项目的演练材料
        </div>
      )}
    </div>
  )
})
