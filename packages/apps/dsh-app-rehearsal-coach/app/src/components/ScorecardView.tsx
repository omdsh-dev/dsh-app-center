/**
 * View 3: Post-Rehearsal Editorial Scorecard & Turn-by-Turn Annotated Replay View.
 *
 * Clean hairline-divided editorial report with unified 44px topbar (`--dsh-host-right-inset` safe):
 *   - Clean navigation back to Project Hub or Rehearsal Room, plus 1-click Save to 随记,
 *     Delegate to DSH, and Practice Again
 *   - Open editorial Hero (large tabular score, grade pill, summary, inline save feedback)
 *   - Interactive GenUI 5-dim radar & pacing chart section
 *   - Hairline-divided 3-column insights (表现亮点 | 暴露薄弱项 | 下次必做改进)
 *   - Flat turn-by-turn diff rows for「原句 → 推荐升级表达」
 */
import React, { useEffect, useRef, useState } from 'react'
import { AppTopbar, UiBadge, UiButton, UiEmptyState } from 'dsh-app-center-ui'
import { formatSecondsMmSs, splitFillerHighlights } from '../analytics.ts'
import type { DshDelegatedSession } from '../env.d.ts'
import {
  ArrowLeftIcon,
  BookNoteIcon,
  CheckCircleIcon,
  SparkleIcon,
} from '../icons.tsx'
import type { RehearsalSessionRecord } from '../types.ts'
import { GenuiScorecardBlock } from './GenuiScorecardBlock.tsx'

export interface ScorecardViewProps {
  session: RehearsalSessionRecord
  onBackToRoom: () => void
  onBackToHub: () => void
  onStartNewRound: () => void
  onSaveToSuiji: () => Promise<void>
  savingToSuiji: boolean
  saveSuijiFeedback?: { tone: 'success' | 'error'; message: string } | null
  onDelegateToDsh: () => Promise<DshDelegatedSession | null>
  delegatingToDsh: boolean
  delegatedSession: DshDelegatedSession | null
  onRegenerateScorecard?: () => Promise<void>
  isScoring?: boolean
}

export function ScorecardView(props: ScorecardViewProps) {
  const {
    session,
    onBackToRoom,
    onBackToHub,
    onStartNewRound,
    onSaveToSuiji,
    savingToSuiji,
    saveSuijiFeedback,
    onDelegateToDsh,
    delegatingToDsh,
    delegatedSession,
    onRegenerateScorecard,
    isScoring = false,
  } = props

  const [copiedTurnId, setCopiedTurnId] = useState<string | null>(null)
  const delegationCardHostRef = useRef<HTMLDivElement | null>(null)

  const scorecard = session.scorecard
  const userTurns = session.turns.filter((t) => t.role === 'user')
  const evalMap = new Map((scorecard?.turnEvaluations || []).map((e) => [e.turnId, e]))

  useEffect(() => {
    const host = delegationCardHostRef.current
    if (!host) return
    host.innerHTML = ''
    if (delegatedSession && typeof window.DSHUI?.renderDelegationCard === 'function') {
      const card = window.DSHUI.renderDelegationCard(delegatedSession, {
        ctaLabel: '前往 DSH 专项补强会话',
        onOpen: (sid) => {
          void window.DSHApp?.dsh?.openSession?.(sid).catch(() => {})
        },
      })
      host.appendChild(card)
    }
  }, [delegatedSession])

  const handleCopyUpgrade = async (turnId: string, text: string) => {
    try {
      if (window.DSHApp?.system?.copyText) {
        await window.DSHApp.system.copyText(text)
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
      }
      setCopiedTurnId(turnId)
      window.setTimeout(() => setCopiedTurnId((cur) => (cur === turnId ? null : cur)), 1800)
    } catch {
      // ignore
    }
  }

  return (
    <div className="rc-scorecard-page">
      {/* Unified 44px Topbar (respects --dsh-host-right-inset) */}
      <AppTopbar
        left={
          <>
            <UiButton
              variant="ghost"
              size="sm"
              icon={<ArrowLeftIcon size={14} />}
              onClick={onBackToHub}
            >
              返回项目
            </UiButton>
            <span className="rc-topbar-sep" aria-hidden="true">/</span>
          </>
        }
        title={`${session.title} · 复盘评分卡`}
        right={
          <>
            <UiButton variant="ghost" size="sm" onClick={onBackToRoom}>
              回到演练室
            </UiButton>
            <UiButton variant="primary" size="sm" onClick={onStartNewRound}>
              再练一次
            </UiButton>
          </>
        }
      />

      {!scorecard ? (
        <div className="rc-scorecard-empty">
          <UiEmptyState
            title="尚未生成复盘评分卡"
            description="完成至少一轮语音或文字回答后即可生成五维评分卡与升级表达。"
            action={
              <UiButton variant="primary" size="md" onClick={onBackToRoom}>
                返回演练室
              </UiButton>
            }
          />
        </div>
      ) : (
        <div className="rc-scorecard-scroll">
          {scorecard.fallbackUsed && (
            <div className="rc-feedback-banner is-error" role="status" aria-live="polite">
              <span>AI 深度评分暂时不可用，当前展示本地基础估算指标。</span>
              {onRegenerateScorecard && (
                <UiButton
                  variant="ghost"
                  size="sm"
                  loading={isScoring}
                  onClick={() => void onRegenerateScorecard()}
                >
                  {isScoring ? '重新评分中…' : '重新生成 AI 评分'}
                </UiButton>
              )}
            </div>
          )}

          {saveSuijiFeedback && (
            <div
              className={`rc-feedback-banner ${saveSuijiFeedback.tone === 'error' ? 'is-error' : 'is-success'}`}
              role="status"
              aria-live="polite"
            >
              {saveSuijiFeedback.tone === 'success' && <CheckCircleIcon size={14} />}
              <span>{saveSuijiFeedback.message}</span>
            </div>
          )}

          {/* Open Editorial Hero Summary + Action Strip */}
          <section className="rc-report-hero">
            <div className="rc-report-score-col">
              <div className="rc-score-big dsh-num">{scorecard.overallScore}</div>
              <UiBadge tone="accent" size="md">
                评级 {scorecard.grade}
              </UiBadge>
            </div>
            <div className="rc-report-summary-col">
              <div className="rc-score-hero-meta dsh-num">
                <span>时长 {formatSecondsMmSs(session.durationSec)}</span>
                <span>·</span>
                <span>{userTurns.length} 轮作答</span>
                <span>·</span>
                <span>平均语速 {scorecard.avgWpm || '—'} 字/分</span>
                <span>·</span>
                <span>口癖 {scorecard.totalFillers} 次</span>
              </div>
              <p className="rc-score-summary">{scorecard.summary}</p>
              <div className="rc-report-hero-actions">
                <UiButton
                  variant="secondary"
                  size="sm"
                  loading={savingToSuiji}
                  icon={session.savedToSuijiPath ? <CheckCircleIcon size={14} /> : <BookNoteIcon size={14} />}
                  className={session.savedToSuijiPath ? 'rc-btn-ok-soft' : undefined}
                  onClick={() => void onSaveToSuiji()}
                >
                  {savingToSuiji
                    ? '正在写入随记…'
                    : session.savedToSuijiPath
                      ? '已保存至随记'
                      : '保存复盘报告到随记'}
                </UiButton>
                <UiButton
                  variant="primary"
                  size="sm"
                  loading={delegatingToDsh}
                  icon={<SparkleIcon size={14} />}
                  onClick={() => void onDelegateToDsh()}
                >
                  {delegatingToDsh ? '正在委派 DSH…' : '交给 DSH 做专项补强'}
                </UiButton>
              </div>
              {session.savedToSuijiPath && (
                <div className="rc-saved-note-hint">
                  <CheckCircleIcon size={13} />
                  <span>已归档 Obsidian 笔记至随记：{session.savedToSuijiPath}</span>
                </div>
              )}
            </div>
          </section>

          {/* Delegated DSH Deep Study Jump Slot */}
          {delegatedSession && (
            <section className="rc-report-section">
              <div ref={delegationCardHostRef} />
              {typeof window.DSHUI?.renderDelegationCard !== 'function' && (
                <div className="rc-delegation-row">
                  <div>
                    <div className="rc-section-title">{delegatedSession.title}</div>
                    <div className="rc-meta-muted">已创建可见 DSH 专项补强会话，可随时前往深度练习。</div>
                  </div>
                  <UiButton
                    variant="primary"
                    size="sm"
                    onClick={() => void window.DSHApp?.dsh?.openSession?.(delegatedSession.sessionId)}
                  >
                    打开 DSH 会话
                  </UiButton>
                </div>
              )}
            </section>
          )}

          {/* Hairline-Divided Interactive GenUI 5-Dim Radar & Pacing Block */}
          <section className="rc-report-section">
            <GenuiScorecardBlock sessionId={session.id} scorecard={scorecard} turns={session.turns} />
          </section>

          {/* Hairline-Divided 3-Column Insights */}
          <section className="rc-report-section rc-insights-grid">
            <div className="rc-insight-col">
              <h2 className="rc-eyebrow">表现亮点</h2>
              <ul className="rc-bullet-list">
                {scorecard.strengths.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ul>
            </div>
            <div className="rc-insight-col">
              <h2 className="rc-eyebrow">暴露薄弱项</h2>
              <ul className="rc-bullet-list">
                {scorecard.weaknesses.map((w, idx) => (
                  <li key={idx}>{w}</li>
                ))}
              </ul>
            </div>
            <div className="rc-insight-col">
              <h2 className="rc-eyebrow">下次必做改进</h2>
              <ul className="rc-bullet-list">
                {scorecard.actionItems.map((a, idx) => (
                  <li key={idx}>{a}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* Flat Hairline-Divided Turn-by-Turn Diff Rows */}
          <section className="rc-report-section">
            <div className="rc-section-bar">
              <h2 className="rc-section-title">逐轮批注复盘 · 原句 → 推荐升级表达</h2>
              <span className="rc-meta-muted dsh-num">共 {userTurns.length} 轮</span>
            </div>

            <div className="rc-replay-list">
              {userTurns.map((turn, idx) => {
                const prevCoach = [...session.turns]
                  .slice(0, session.turns.indexOf(turn))
                  .reverse()
                  .find((t) => t.role === 'coach')
                const ev = evalMap.get(turn.id) || turn.coaching
                return (
                  <article key={turn.id} className="rc-replay-row">
                    <div className="rc-replay-row-head">
                      <span className="rc-replay-round dsh-num">第 {idx + 1} 轮</span>
                      {turn.slideTitle && <span className="rc-turn-tag">{turn.slideTitle}</span>}
                      <div className="rc-replay-kpis dsh-num">
                        {ev && <span className="rc-replay-score">{ev.score} 分</span>}
                        {turn.metrics && <span>{turn.metrics.wpm} 字/分</span>}
                        {turn.metrics && (
                          <span className={turn.metrics.fillerCount >= 3 ? 'is-warn' : ''}>
                            口癖 {turn.metrics.fillerCount} 次
                          </span>
                        )}
                      </div>
                    </div>

                    {prevCoach && (
                      <div className="rc-replay-question">
                        <span className="rc-replay-label">追问：</span>
                        <span>{prevCoach.text}</span>
                      </div>
                    )}

                    <div className="rc-replay-diff">
                      <div className="rc-replay-orig">
                        <div className="rc-diff-tag">原句</div>
                        <p className="rc-diff-text">
                          {splitFillerHighlights(turn.text).map((seg, sIdx) =>
                            seg.isFiller ? (
                              <mark key={sIdx} className="rc-filler-mark">
                                {seg.text}
                              </mark>
                            ) : (
                              <React.Fragment key={sIdx}>{seg.text}</React.Fragment>
                            ),
                          )}
                        </p>
                        {ev && (
                          <div className="rc-inline-notes">
                            <span className="rc-note-ok">亮点：{ev.strengths.join('；')}</span>
                            <span className="rc-note-sep">·</span>
                            <span className="rc-note-warn">改进：{ev.gaps.join('；')}</span>
                          </div>
                        )}
                      </div>

                      {ev && (
                        <div className="rc-replay-upgrade">
                          <div className="rc-upgrade-head">
                            <span className="rc-diff-tag is-accent">推荐升级表达</span>
                            <UiButton
                              variant="ghost"
                              size="xs"
                              onClick={() => void handleCopyUpgrade(turn.id, ev.upgradedAnswer)}
                            >
                              {copiedTurnId === turn.id ? '已复制' : '复制'}
                            </UiButton>
                          </div>
                          <p className="rc-diff-text">{ev.upgradedAnswer}</p>
                        </div>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  )
}
