/**
 * View 1: 「演练项目」大厅 (`ProjectHubView` — Default Landing Screen).
 *
 * Calm, consumer-friendly project hub:
 *   - Clean single 44px unified topbar (`实战演练` + project count on left;
 *     quiet `复盘记录` + primary `+ 新建演练项目` on right before `--dsh-host-right-inset`)
 *   - Spacious 2–3 column project card grid with clear scenario badges, material pills,
 *     latest rehearsal score or "尚未演练", and clean `进入演练` CTA
 *   - Built-in 3 starter demo projects ready to try in 1 click
 */
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  BriefcaseIcon,
  EditPenIcon,
  FileTextIcon,
  HistoryClockIcon,
  LayersIcon,
  MoreHorizontalIcon,
  PitchIcon,
  PlayIcon,
  PlusIcon,
  PresentationIcon,
  RefreshIcon,
  ScreenSyncIcon,
  TrashBinIcon,
} from '../icons.tsx'
import {
  MODE_META,
  describeProjectMaterial,
  difficultyLabel,
  getLatestSessionForProject,
  getProjectMaterialSnippet,
} from '../projects.ts'
import type { RehearsalMode, RehearsalProject, RehearsalSessionRecord } from '../types.ts'

export interface ProjectHubViewProps {
  showBrand: boolean
  projects: RehearsalProject[]
  sessions: RehearsalSessionRecord[]
  onEnterProject: (project: RehearsalProject) => void
  onOpenNewProjectWizard: () => void
  onEditProject: (project: RehearsalProject) => void
  onDeleteProject: (projectId: string) => void
  onRestoreStarterDemos: () => void
  onOpenHistory: () => void
  onOpenScorecardSession: (session: RehearsalSessionRecord) => void
}

function ScenarioIcon({ mode, size = 13 }: { mode: RehearsalMode; size?: number }) {
  if (mode === 'presentation') return <PresentationIcon size={size} />
  if (mode === 'pitch') return <PitchIcon size={size} />
  return <BriefcaseIcon size={size} />
}

export function ProjectHubView({
  showBrand,
  projects,
  sessions,
  onEnterProject,
  onOpenNewProjectWizard,
  onEditProject,
  onDeleteProject,
  onRestoreStarterDemos,
  onOpenHistory,
  onOpenScorecardSession,
}: ProjectHubViewProps) {
  const [filterMode, setFilterMode] = useState<'all' | RehearsalMode>('all')
  const [openMenuProjectId, setOpenMenuProjectId] = useState<string | null>(null)
  const [cardMenuPos, setCardMenuPos] = useState<{ top: number; left: number } | null>(null)
  const menuContainerRef = useRef<HTMLDivElement | null>(null)
  const cardMenuRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!openMenuProjectId) {
      setCardMenuPos(null)
      return undefined
    }
    const updatePos = () => {
      const rect = menuContainerRef.current?.getBoundingClientRect()
      if (!rect) return
      const menuW = 160
      const menuH = 84
      const margin = 8
      const left = Math.max(margin, Math.min(rect.right - menuW, window.innerWidth - menuW - margin))
      const top =
        rect.bottom + 6 + menuH <= window.innerHeight - margin
          ? rect.bottom + 6
          : Math.max(margin, rect.top - menuH - 6)
      setCardMenuPos({ top, left })
    }
    updatePos()
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node | null
      if (
        target &&
        !menuContainerRef.current?.contains(target) &&
        !cardMenuRef.current?.contains(target)
      ) {
        setOpenMenuProjectId(null)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenuProjectId(null)
    }
    window.addEventListener('resize', updatePos)
    window.addEventListener('scroll', updatePos, true)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('resize', updatePos)
      window.removeEventListener('scroll', updatePos, true)
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [openMenuProjectId])

  const filteredProjects = useMemo(
    () => (filterMode === 'all' ? projects : projects.filter((p) => p.mode === filterMode)),
    [projects, filterMode],
  )

  const reportCount = sessions.length

  return (
    <div className="rc-hub-shell">
      {/* Clean Single 44px Unified Topbar */}
      <header className="rc-topbar">
        <div className="rc-topbar-left">
          {showBrand && <span className="rc-brand-title">实战演练</span>}
          <span className="rc-topbar-count dsh-num">
            {projects.length} 个项目
          </span>
        </div>

        <div className="rc-topbar-right">
          {reportCount > 0 && (
            <button
              type="button"
              className="rc-btn rc-btn-sm rc-btn-ghost"
              onClick={onOpenHistory}
              title="查看历史演练与五维复盘记录"
            >
              <HistoryClockIcon size={14} />
              <span className="dsh-num">复盘记录 ({reportCount})</span>
            </button>
          )}
          <button
            type="button"
            className="rc-btn rc-btn-sm rc-btn-primary"
            onClick={onOpenNewProjectWizard}
          >
            <PlusIcon size={14} />
            <span>新建演练项目</span>
          </button>
        </div>
      </header>

      {/* Spacious Project Hub Canvas */}
      <main className="rc-hub-scroll">
        <div className="rc-hub-container">
          <div className="rc-hub-intro">
            <div className="rc-hub-intro-copy">
              <h1 className="rc-hub-heading">演练项目</h1>
              <p className="rc-hub-subtitle">
                选择一个项目直接进入语音实战，或新建项目导入你的 PPT、简历与汇报提纲。
              </p>
            </div>

            {projects.length > 0 && (
              <div className="rc-hub-filters" role="tablist" aria-label="按演练类型筛选">
                {(
                  [
                    ['all', '全部'],
                    ['presentation', 'PPT 演讲'],
                    ['interview', '模拟面试'],
                    ['pitch', '汇报谈判'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={filterMode === key}
                    className={`rc-chip ${filterMode === key ? 'is-selected' : ''}`}
                    onClick={() => setFilterMode(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {projects.length === 0 ? (
            <section className="rc-hub-empty">
              <div className="rc-hub-empty-title">还没有演练项目</div>
              <p className="rc-hub-empty-desc">
                创建一个项目并导入你的演示文稿、简历或汇报提纲，也可以一键恢复内置示例先体验流程。
              </p>
              <div className="rc-hub-empty-actions">
                <button
                  type="button"
                  className="rc-btn rc-btn-primary"
                  onClick={onOpenNewProjectWizard}
                >
                  <PlusIcon size={14} />
                  <span>新建演练项目</span>
                </button>
                <button
                  type="button"
                  className="rc-btn"
                  onClick={onRestoreStarterDemos}
                >
                  <RefreshIcon size={14} />
                  <span>恢复内置示例项目</span>
                </button>
              </div>
            </section>
          ) : filteredProjects.length === 0 ? (
            <section className="rc-hub-empty">
              <div className="rc-hub-empty-title">
                暂无「{MODE_META[filterMode as RehearsalMode].label}」项目
              </div>
              <p className="rc-hub-empty-desc">
                点击下方按钮新建一个该类型项目，或切换查看全部演练项目。
              </p>
              <div className="rc-hub-empty-actions">
                <button
                  type="button"
                  className="rc-btn rc-btn-primary"
                  onClick={onOpenNewProjectWizard}
                >
                  <PlusIcon size={14} />
                  <span>新建演练项目</span>
                </button>
                <button
                  type="button"
                  className="rc-btn"
                  onClick={() => setFilterMode('all')}
                >
                  查看全部项目
                </button>
              </div>
            </section>
          ) : (
            <section className="rc-project-grid" aria-label="演练项目列表">
              {filteredProjects.map((project) => {
                const modeMeta = MODE_META[project.mode]
                const latestSession = getLatestSessionForProject(project, sessions)
                const latestScore = latestSession?.scorecard || null
                const materialSummary = describeProjectMaterial(project)
                const snippet = getProjectMaterialSnippet(project)
                const menuOpen = openMenuProjectId === project.id

                const subtitleParts: string[] = []
                if (project.mode === 'interview' && project.role) {
                  subtitleParts.push(`目标岗位：${project.role}`)
                } else if (project.mode === 'pitch' && project.stakeholder) {
                  subtitleParts.push(`对象：${project.stakeholder}`)
                } else if (project.mode === 'presentation') {
                  subtitleParts.push(
                    project.slideSyncDefault ? '支持桌面 PPT 实时跟页' : '按讲稿大纲逐页彩排',
                  )
                }
                subtitleParts.push(`${difficultyLabel(project.strictness)}强度`)

                return (
                  <article key={project.id} className="rc-project-card">
                    {/* Card Top: Scenario Badge + Starter Badge + Quiet Menu */}
                    <div className="rc-project-card-head">
                      <div className="rc-project-badges">
                        <span className="rc-scenario-badge">
                          <ScenarioIcon mode={project.mode} size={13} />
                          <span>{modeMeta.label}</span>
                        </span>
                        {project.isStarterDemo && (
                          <span className="rc-demo-badge">内置体验</span>
                        )}
                      </div>

                      <div
                        className="rc-card-menu-wrap"
                        ref={menuOpen ? menuContainerRef : undefined}
                      >
                        <button
                          type="button"
                          className="rc-icon-btn"
                          aria-label={`更多操作：${project.title}`}
                          aria-haspopup="menu"
                          aria-expanded={menuOpen}
                          onClick={() =>
                            setOpenMenuProjectId((cur) => (cur === project.id ? null : project.id))
                          }
                        >
                          <MoreHorizontalIcon size={15} />
                        </button>

                        {menuOpen &&
                          cardMenuPos &&
                          typeof document !== 'undefined' &&
                          createPortal(
                            <div
                              ref={cardMenuRef}
                              className="rc-popover-menu rc-card-menu"
                              role="menu"
                              style={{ top: `${cardMenuPos.top}px`, left: `${cardMenuPos.left}px` }}
                            >
                              <button
                                type="button"
                                role="menuitem"
                                className="rc-card-menu-item"
                                onClick={() => {
                                  setOpenMenuProjectId(null)
                                  onEditProject(project)
                                }}
                              >
                                <EditPenIcon size={13} />
                                <span>编辑材料与设置</span>
                              </button>
                              <button
                                type="button"
                                role="menuitem"
                                className="rc-card-menu-item is-danger"
                                onClick={() => {
                                  setOpenMenuProjectId(null)
                                  onDeleteProject(project.id)
                                }}
                              >
                                <TrashBinIcon size={13} />
                                <span>删除项目</span>
                              </button>
                            </div>,
                            document.body,
                          )}
                      </div>
                    </div>

                    {/* Card Body: Title + Subtitle + Attached Material Pill */}
                    <div className="rc-project-card-body">
                      <h2 className="rc-project-card-title" title={project.title}>
                        {project.title}
                      </h2>
                      <div className="rc-project-card-sub">{subtitleParts.join(' · ')}</div>

                      <div className="rc-material-pill" title={materialSummary}>
                        <span className="rc-material-pill-icon">
                          {project.mode === 'presentation' ? (
                            <LayersIcon size={13} />
                          ) : (
                            <FileTextIcon size={13} />
                          )}
                        </span>
                        <span className="rc-material-pill-text">{materialSummary}</span>
                        {project.mode === 'presentation' && project.slideSyncDefault && (
                          <span className="rc-material-sync-tag" title="已开启桌面 Keynote / PowerPoint 实时跟页">
                            <ScreenSyncIcon size={11} />
                            <span>跟页</span>
                          </span>
                        )}
                      </div>

                      <p className="rc-project-snippet">{snippet}</p>
                    </div>

                    {/* Card Footer: Latest Score / Status + Enter CTA */}
                    <div className="rc-project-card-footer">
                      {latestScore && latestSession ? (
                        <button
                          type="button"
                          className="rc-score-status-link dsh-num"
                          onClick={() => onOpenScorecardSession(latestSession)}
                          title="点击查看最近一次复盘评分卡"
                        >
                          最近评分 <strong>{latestScore.overallScore}</strong> ({latestScore.grade})
                        </button>
                      ) : (
                        <span className="rc-score-status-muted">尚未演练</span>
                      )}

                      <button
                        type="button"
                        className="rc-btn rc-btn-sm rc-btn-primary"
                        onClick={() => onEnterProject(project)}
                      >
                        <PlayIcon size={11} />
                        <span>进入演练</span>
                      </button>
                    </div>
                  </article>
                )
              })}
            </section>
          )}
        </div>
      </main>
    </div>
  )
}
