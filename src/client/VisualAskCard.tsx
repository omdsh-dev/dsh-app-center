/**
 * Fallback Visual Prototype Ask Card (`VisualAskCard.tsx`):
 * Used ONLY when `betterAskUserEmbed` is absent.
 * - Renders pending `user-questions/request` inside CreateStudio.
 * - Uses `ScaledPrototypeFrame` (`ResizeObserver` logical 900px viewport) so
 *   desktop HTML prototypes fit cleanly edge-to-edge without clipping or ugly
 *   horizontal scrollbars.
 * - Supports max 2-column side-by-side comparison lightbox (`并排对比`) with
 *   fit-to-view / 1:1 toggle, plus single-item zoom lightbox, single/multi
 *   select, optional custom text + `VoiceHoldButton`, and「由 AI 自主决定，不再询问」.
 */
import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { CheckIcon, CloseIcon, ExpandIcon } from './icons'
import { formatText } from './locale'
import { callAppCenterRpc } from './rpc'
import type {
  AskAnswerBatch,
  DshClientContext,
  PendingVisualAsk,
  TranslateFn,
  VisualAskOption,
  VisualAskQuestion,
  VisualFilePayload,
} from './types'
import { VoiceHoldButton } from './VoiceHoldButton'

const LOGICAL_PREVIEW_WIDTH = 900

interface ResolvedVisualState {
  status: 'loading' | 'ready' | 'error'
  html?: string
  error?: string
}

function getInlineHtml(visual?: VisualFilePayload, directHtml?: string): string | undefined {
  if (typeof directHtml === 'string' && directHtml.trim().length > 0) return directHtml
  if (typeof visual?.html === 'string' && visual.html.trim().length > 0) return visual.html
  return undefined
}

function getVisualPath(visual?: VisualFilePayload, directPath?: string): string | undefined {
  if (typeof directPath === 'string' && directPath.trim().length > 0) return directPath.trim()
  if (typeof visual?.path === 'string' && visual.path.trim().length > 0) return visual.path.trim()
  return undefined
}

interface ScaledPrototypeFrameProps {
  html: string
  title: string
  variant?: 'card' | 'tall' | 'compare'
  fitMode?: 'fit' | 'actual'
}

function ScaledPrototypeFrame({
  html,
  title,
  variant = 'card',
  fitMode = 'fit',
}: ScaledPrototypeFrameProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [size, setSize] = useState<{ width: number; height: number }>({ width: 0, height: 0 })

  useEffect(() => {
    const el = containerRef.current
    if (!el) return undefined
    const measure = () => {
      const rect = el.getBoundingClientRect()
      setSize((prev) =>
        Math.abs(prev.width - rect.width) < 1 && Math.abs(prev.height - rect.height) < 1
          ? prev
          : { width: rect.width, height: rect.height },
      )
    }
    measure()
    if (typeof ResizeObserver === 'function') {
      const ro = new ResizeObserver(measure)
      ro.observe(el)
      return () => ro.disconnect()
    }
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  const shouldScale =
    fitMode === 'fit' && size.width > 0 && size.width < LOGICAL_PREVIEW_WIDTH
  const scale = shouldScale ? size.width / LOGICAL_PREVIEW_WIDTH : 1
  const iframeStyle: React.CSSProperties = shouldScale
    ? {
        width: `${LOGICAL_PREVIEW_WIDTH}px`,
        height: `${Math.max(240, Math.ceil((size.height || 240) / scale))}px`,
        transform: `scale(${scale})`,
      }
    : {
        width: '100%',
        height: '100%',
      }

  const viewportClass = [
    'dsh-app-center-scaled-viewport',
    variant === 'tall' ? 'dsh-app-center-scaled-viewport-tall' : '',
    variant === 'compare' ? 'dsh-app-center-scaled-viewport-compare' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div ref={containerRef} className={viewportClass} data-mode={fitMode}>
      <iframe
        className="dsh-app-center-scaled-iframe"
        style={iframeStyle}
        sandbox="allow-scripts"
        srcDoc={html}
        title={title}
      />
    </div>
  )
}

interface PrototypeFrameProps {
  t: TranslateFn
  title: string
  state: ResolvedVisualState | undefined
  tall?: boolean
  onZoom: (title: string, html: string) => void
}

function PrototypeFrame({ t, title, state, tall = false, onZoom }: PrototypeFrameProps) {
  return (
    <div
      className="dsh-app-center-visual-frame-box"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="dsh-app-center-visual-frame-toolbar">
        <span>{title}</span>
        {state?.status === 'ready' && state.html && (
          <button
            type="button"
            className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
            onClick={(e) => {
              e.stopPropagation()
              onZoom(title, state.html!)
            }}
          >
            <ExpandIcon size={12} />
            <span>{t('askZoomIn')}</span>
          </button>
        )}
      </div>

      {!state || state.status === 'loading' ? (
        <div className="dsh-app-center-visual-placeholder">{t('askLoadingVisual')}</div>
      ) : state.status === 'error' || !state.html ? (
        <div className="dsh-app-center-visual-placeholder">
          {formatText(t, 'askVisualLoadError', { error: state.error ?? 'empty' })}
        </div>
      ) : (
        <ScaledPrototypeFrame
          html={state.html}
          title={title}
          variant={tall ? 'tall' : 'card'}
          fitMode="fit"
        />
      )}
    </div>
  )
}

export interface VisualAskCardProps {
  ctx: DshClientContext
  t: TranslateFn
  ask: PendingVisualAsk
  appId?: string
  speechAvailable: boolean
  onSubmitted?: () => void
}

export function VisualAskCard({
  ctx,
  t,
  ask,
  appId,
  speechAvailable,
  onSubmitted,
}: VisualAskCardProps) {
  const [stepIndex, setStepIndex] = useState(0)
  const [activeTabIdx, setActiveTabIdx] = useState(0)
  const [selections, setSelections] = useState<Record<string, string[]>>({})
  const [customNotes, setCustomNotes] = useState<Record<string, string>>({})
  const [visualCache, setVisualCache] = useState<Record<string, ResolvedVisualState>>({})
  const [submitting, setSubmitting] = useState(false)
  const [errorText, setErrorText] = useState<string | null>(null)
  const [zoomed, setZoomed] = useState<{ title: string; html: string } | null>(null)
  const [compareOpen, setCompareOpen] = useState(false)
  const [compareFitMode, setCompareFitMode] = useState<'fit' | 'actual'>('fit')

  const lightboxRef = useRef<HTMLDialogElement | null>(null)
  const compareRef = useRef<HTMLDialogElement | null>(null)
  const lightboxTitleId = useId()
  const compareTitleId = useId()

  // Reset state when a new ask arrives
  useEffect(() => {
    setStepIndex(0)
    setActiveTabIdx(0)
    setSelections({})
    setCustomNotes({})
    setSubmitting(false)
    setErrorText(null)
    setZoomed(null)
    setCompareOpen(false)
    setCompareFitMode('fit')
  }, [ask.key])

  useEffect(() => {
    setActiveTabIdx(0)
  }, [stepIndex])

  // Open/close single lightbox modal
  useEffect(() => {
    const dialog = lightboxRef.current
    if (!dialog) return
    if (zoomed && !dialog.open) dialog.showModal()
    if (!zoomed && dialog.open) dialog.close()
  }, [zoomed])

  // Open/close side-by-side compare modal
  useEffect(() => {
    const dialog = compareRef.current
    if (!dialog) return
    if (compareOpen && !dialog.open) dialog.showModal()
    if (!compareOpen && dialog.open) dialog.close()
  }, [compareOpen])

  // Collect and resolve all visual paths needed across all questions
  const pathsToFetch = useMemo(() => {
    const paths = new Set<string>()
    for (const q of ask.questions) {
      const qDirect = (q as unknown as { html?: string }).html
      const qInline = getInlineHtml(q.visual, qDirect)
      const qPath = getVisualPath(q.visual, q.visualPath)
      if (!qInline && qPath) paths.add(qPath)
      for (const opt of q.options ?? []) {
        const optDirect = (opt as unknown as { html?: string }).html
        const optInline = getInlineHtml(opt.visual, optDirect)
        const optPath = getVisualPath(opt.visual, opt.visualPath)
        if (!optInline && optPath) paths.add(optPath)
      }
    }
    return [...paths]
  }, [ask])

  useEffect(() => {
    let cancelled = false
    for (const visualPath of pathsToFetch) {
      setVisualCache((prev) => {
        if (prev[visualPath]) return prev
        return { ...prev, [visualPath]: { status: 'loading' } }
      })
      void callAppCenterRpc(ctx, 'readVisualFile', {
        sessionId: ask.sessionId,
        ...(appId ? { appId } : {}),
        visualPath,
      })
        .then((res) => {
          if (cancelled) return
          setVisualCache((prev) => ({
            ...prev,
            [visualPath]: { status: 'ready', html: res.html },
          }))
        })
        .catch((err) => {
          if (cancelled) return
          const msg = err instanceof Error ? err.message : String(err)
          setVisualCache((prev) => ({
            ...prev,
            [visualPath]: { status: 'error', error: msg },
          }))
        })
    }
    return () => {
      cancelled = true
    }
  }, [ctx, ask.sessionId, appId, pathsToFetch])

  const resolveVisualState = useCallback(
    (visual?: VisualFilePayload, directPath?: string, directHtml?: string): ResolvedVisualState | undefined => {
      const inline = getInlineHtml(visual, directHtml)
      if (inline) return { status: 'ready', html: inline }
      if (visual?.error) return { status: 'error', error: visual.error }
      const p = getVisualPath(visual, directPath)
      if (!p) return undefined
      return visualCache[p] ?? { status: 'loading' }
    },
    [visualCache],
  )

  const questions = ask.questions
  const currentQuestion: VisualAskQuestion | undefined = questions[stepIndex] ?? questions[0]
  if (!currentQuestion) return null

  const currentSelected = selections[currentQuestion.id] ?? []
  const currentCustom = customNotes[currentQuestion.id] ?? ''
  const isMulti = Boolean(currentQuestion.multiSelect)

  const toggleOption = (label: string) => {
    setErrorText(null)
    setSelections((prev) => {
      const cur = prev[currentQuestion.id] ?? []
      if (isMulti) {
        const exists = cur.includes(label)
        return {
          ...prev,
          [currentQuestion.id]: exists ? cur.filter((x) => x !== label) : [...cur, label],
        }
      }
      return {
        ...prev,
        [currentQuestion.id]: [label],
      }
    })
  }

  const updateCustom = (value: string) => {
    setErrorText(null)
    setCustomNotes((prev) => ({ ...prev, [currentQuestion.id]: value }))
  }

  const appendVoiceCustom = (text: string) => {
    setErrorText(null)
    setCustomNotes((prev) => {
      const cur = (prev[currentQuestion.id] ?? '').trim()
      return { ...prev, [currentQuestion.id]: cur ? `${cur} ${text}` : text }
    })
  }

  const questionDirectHtml = (currentQuestion as unknown as { html?: string }).html
  const questionVisualState = resolveVisualState(
    currentQuestion.visual,
    currentQuestion.visualPath,
    questionDirectHtml,
  )

  const options: readonly VisualAskOption[] = currentQuestion.options ?? []
  const optionVisualStates = options.map((opt) =>
    resolveVisualState(opt.visual, opt.visualPath, (opt as unknown as { html?: string }).html),
  )
  const hasOptionVisuals = optionVisualStates.some((st) => st !== undefined)
  const comparableItems = options
    .map((opt, idx) => ({ opt, state: optionVisualStates[idx] }))
    .filter((entry) => entry.state !== undefined)
  const hasAnyVisual = questionVisualState !== undefined || hasOptionVisuals

  const canProceedCurrent =
    currentSelected.length > 0 || currentCustom.trim().length > 0 || options.length === 0

  const handleSubmitAll = async () => {
    if (!canProceedCurrent) {
      setErrorText(t('askSelectRequired'))
      return
    }
    setSubmitting(true)
    setErrorText(null)
    try {
      const answers: AskAnswerBatch['answers'] = questions.map((q) => {
        const picked = selections[q.id] ?? []
        const custom = (customNotes[q.id] ?? '').trim()
        return {
          id: q.id,
          selected: picked,
          ...(custom ? { custom } : {}),
        }
      })
      ask.resolve({ answers })
      onSubmitted?.()
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setErrorText(formatText(t, 'askSubmitError', { error: msg }))
      setSubmitting(false)
    }
  }

  /** "Let AI decide, stop asking" — submits standard answer batch instructing agent to proceed autonomously. */
  const handleLetAiDecide = () => {
    if (submitting) return
    setSubmitting(true)
    setErrorText(null)
    try {
      const directive = t('askLetAiDecidePayload')
      const answers: AskAnswerBatch['answers'] = questions.map((q) => ({
        id: q.id,
        selected: [],
        custom: directive,
      }))
      ask.resolve({ answers })
      onSubmitted?.()
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setErrorText(formatText(t, 'askSubmitError', { error: msg }))
      setSubmitting(false)
    }
  }

  const renderOptions = () => (
    <div
      className={
        hasOptionVisuals
          ? 'dsh-app-center-ask-option-grid'
          : 'dsh-app-center-ask-option-list'
      }
    >
      {options.map((opt, idx) => {
        const selected = currentSelected.includes(opt.label)
        const optVisual = optionVisualStates[idx]
        return (
          <div
            key={opt.label}
            role={isMulti ? 'checkbox' : 'radio'}
            aria-checked={selected}
            tabIndex={0}
            className="dsh-app-center-ask-option-card"
            data-selected={selected ? 'true' : undefined}
            onClick={() => toggleOption(opt.label)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                toggleOption(opt.label)
              }
            }}
          >
            <div className="dsh-app-center-ask-option-head">
              <div>
                <div className="dsh-app-center-ask-option-label">{opt.label}</div>
                {opt.description && (
                  <p className="dsh-app-center-ask-option-desc">{opt.description}</p>
                )}
              </div>
              <span
                className="dsh-app-center-ask-check"
                data-multi={isMulti ? 'true' : undefined}
                data-selected={selected ? 'true' : undefined}
                aria-hidden="true"
              >
                {selected && <CheckIcon size={11} />}
              </span>
            </div>

            {optVisual && (
              <PrototypeFrame
                t={t}
                title={opt.label}
                state={optVisual}
                onZoom={(title, html) => setZoomed({ title, html })}
              />
            )}
          </div>
        )
      })}
    </div>
  )

  const effectiveLayout: 'grid' | 'split' | 'tabs' =
    currentQuestion.visualLayout === 'tabs' && hasOptionVisuals
      ? 'tabs'
      : currentQuestion.visualLayout === 'split' || (questionVisualState !== undefined && !hasOptionVisuals)
        ? 'split'
        : 'grid'

  const renderTabsView = () => {
    const safeIdx = Math.min(activeTabIdx, Math.max(0, options.length - 1))
    const activeOpt = options[safeIdx]
    const activeVisual = optionVisualStates[safeIdx]
    if (!activeOpt) return null
    const selected = currentSelected.includes(activeOpt.label)

    return (
      <div className="dsh-app-center-ask-option-list">
        <div className="dsh-app-center-tabstrip" role="tablist">
          {options.map((opt, idx) => {
            const isPicked = currentSelected.includes(opt.label)
            return (
              <button
                key={opt.label}
                type="button"
                role="tab"
                aria-selected={idx === safeIdx}
                className="dsh-app-center-tab"
                onClick={() => setActiveTabIdx(idx)}
              >
                <span>{opt.label}</span>
                {isPicked && <CheckIcon size={11} />}
              </button>
            )
          })}
        </div>

        <div
          role={isMulti ? 'checkbox' : 'radio'}
          aria-checked={selected}
          tabIndex={0}
          className="dsh-app-center-ask-option-card"
          data-selected={selected ? 'true' : undefined}
          onClick={() => toggleOption(activeOpt.label)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              toggleOption(activeOpt.label)
            }
          }}
        >
          <div className="dsh-app-center-ask-option-head">
            <div>
              <div className="dsh-app-center-ask-option-label">{activeOpt.label}</div>
              {activeOpt.description && (
                <p className="dsh-app-center-ask-option-desc">{activeOpt.description}</p>
              )}
            </div>
            <span
              className="dsh-app-center-ask-check"
              data-multi={isMulti ? 'true' : undefined}
              data-selected={selected ? 'true' : undefined}
              aria-hidden="true"
            >
              {selected && <CheckIcon size={11} />}
            </span>
          </div>

          {activeVisual && (
            <PrototypeFrame
              t={t}
              title={activeOpt.label}
              state={activeVisual}
              tall
              onZoom={(title, html) => setZoomed({ title, html })}
            />
          )}
        </div>
      </div>
    )
  }

  return (
    <section className="dsh-app-center-ask-section" aria-live="polite">
      <div className="dsh-app-center-ask-meta-row">
        <div className="dsh-app-center-chip-row">
          <span className="dsh-app-center-pill" data-tone="warn">
            {currentQuestion.header || t('askNeedConfirm')}
          </span>
          {hasAnyVisual && (
            <span className="dsh-app-center-pill">{t('askVisualBadge')}</span>
          )}
          <span className="dsh-app-center-pill">
            {isMulti ? t('askMultiSelectHint') : t('askSingleSelectHint')}
          </span>
        </div>

        <div className="dsh-app-center-ask-nav">
          {comparableItems.length >= 2 && (
            <button
              type="button"
              className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
              onClick={() => setCompareOpen(true)}
            >
              <ExpandIcon size={12} />
              <span>{t('askCompareAll')}</span>
            </button>
          )}
          {questions.length > 1 && (
            <span className="dsh-app-center-pill dsh-app-center-num">
              {formatText(t, 'askStepProgress', {
                current: stepIndex + 1,
                total: questions.length,
              })}
            </span>
          )}
        </div>
      </div>

      <div className="dsh-app-center-ask-title-block">
        <h2 className="dsh-app-center-ask-question">{currentQuestion.question}</h2>
        {currentQuestion.detail && (
          <p className="dsh-app-center-ask-detail">{currentQuestion.detail}</p>
        )}
      </div>

      {/* Layout: tabs, split (question-level visual + options), or grid (option-level visual cards) */}
      {effectiveLayout === 'tabs' ? (
        renderTabsView()
      ) : effectiveLayout === 'split' && questionVisualState ? (
        <div className="dsh-app-center-ask-split">
          <PrototypeFrame
            t={t}
            title={currentQuestion.header || t('askZoomTitle')}
            state={questionVisualState}
            tall
            onZoom={(title, html) => setZoomed({ title, html })}
          />
          {renderOptions()}
        </div>
      ) : (
        <>
          {questionVisualState && (
            <PrototypeFrame
              t={t}
              title={currentQuestion.header || t('askZoomTitle')}
              state={questionVisualState}
              tall
              onZoom={(title, html) => setZoomed({ title, html })}
            />
          )}
          {options.length > 0 && renderOptions()}
        </>
      )}

      {/* Optional custom feedback + VoiceHoldButton */}
      <div className="dsh-app-center-ask-custom-row">
        <input
          type="text"
          className="dsh-app-center-steer-input"
          value={currentCustom}
          placeholder={t('askCustomPlaceholder')}
          onChange={(e) => updateCustom(e.target.value)}
        />
        <VoiceHoldButton
          ctx={ctx}
          t={t}
          speechAvailable={speechAvailable}
          compact
          disabled={submitting}
          onTranscript={appendVoiceCustom}
        />
      </div>

      {errorText && (
        <p className="dsh-app-center-notice" data-kind="error" role="alert">
          {errorText}
        </p>
      )}

      <div className="dsh-app-center-ask-footer">
        <div className="dsh-app-center-ask-nav">
          {questions.length > 1 && stepIndex > 0 && (
            <button
              type="button"
              className="dsh-app-center-button dsh-app-center-button-subtle"
              disabled={submitting}
              onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
            >
              {t('askPrev')}
            </button>
          )}
          <button
            type="button"
            className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-ask-skip"
            disabled={submitting}
            onClick={handleLetAiDecide}
          >
            {t('askLetAiDecide')}
          </button>
        </div>

        <div className="dsh-app-center-ask-nav">
          {questions.length > 1 && stepIndex < questions.length - 1 ? (
            <button
              type="button"
              className="dsh-app-center-button dsh-app-center-button-primary"
              disabled={!canProceedCurrent}
              onClick={() => setStepIndex((i) => Math.min(questions.length - 1, i + 1))}
            >
              {t('askNext')}
            </button>
          ) : (
            <button
              type="button"
              className="dsh-app-center-button dsh-app-center-button-primary"
              disabled={submitting || !canProceedCurrent}
              onClick={() => void handleSubmitAll()}
            >
              {submitting ? t('askSubmitting') : t('askSubmit')}
            </button>
          )}
        </div>
      </div>

      {/* Lightbox Modal for single zoomed prototype preview */}
      <dialog
        ref={lightboxRef}
        className="dsh-app-center-dialog dsh-app-center-dialog-lightbox"
        aria-modal="true"
        aria-labelledby={lightboxTitleId}
        onCancel={(event) => {
          event.preventDefault()
          setZoomed(null)
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) setZoomed(null)
        }}
      >
        {zoomed && (
          <>
            <div className="dsh-app-center-dialog-header">
              <h3 id={lightboxTitleId} className="dsh-app-center-dialog-title">
                {zoomed.title}
              </h3>
              <button
                type="button"
                className="dsh-app-center-icon-button"
                aria-label={t('dialogClose')}
                title={t('dialogClose')}
                onClick={() => setZoomed(null)}
              >
                <CloseIcon size={16} />
              </button>
            </div>
            <iframe
              className="dsh-app-center-lightbox-iframe"
              sandbox="allow-scripts"
              srcDoc={zoomed.html}
              title={zoomed.title}
            />
          </>
        )}
      </dialog>

      {/* Max 2-Column Side-by-Side Compare Modal with Scaled Viewport Fitting */}
      <dialog
        ref={compareRef}
        className="dsh-app-center-dialog dsh-app-center-dialog-lightbox"
        aria-modal="true"
        aria-labelledby={compareTitleId}
        onCancel={(event) => {
          event.preventDefault()
          setCompareOpen(false)
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) setCompareOpen(false)
        }}
      >
        {compareOpen && (
          <>
            <div className="dsh-app-center-dialog-header">
              <h3 id={compareTitleId} className="dsh-app-center-dialog-title">
                {t('askCompareTitle')}
              </h3>
              <div className="dsh-app-center-dialog-header-actions">
                <button
                  type="button"
                  className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                  onClick={() =>
                    setCompareFitMode((prev) => (prev === 'fit' ? 'actual' : 'fit'))
                  }
                >
                  {compareFitMode === 'fit' ? t('askCompareActual') : t('askCompareFit')}
                </button>
                <button
                  type="button"
                  className="dsh-app-center-icon-button"
                  aria-label={t('dialogClose')}
                  title={t('dialogClose')}
                  onClick={() => setCompareOpen(false)}
                >
                  <CloseIcon size={16} />
                </button>
              </div>
            </div>

            <div className="dsh-app-center-compare-body">
              <div className="dsh-app-center-compare-grid">
                {comparableItems.map(({ opt, state }) => {
                  const selected = currentSelected.includes(opt.label)
                  return (
                    <div
                      key={opt.label}
                      className="dsh-app-center-compare-pane"
                      data-selected={selected ? 'true' : undefined}
                    >
                      <div className="dsh-app-center-compare-head">
                        <span className="dsh-app-center-compare-title" title={opt.label}>
                          {opt.label}
                        </span>
                        <button
                          type="button"
                          className={
                            selected
                              ? 'dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm'
                              : 'dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm'
                          }
                          onClick={() => toggleOption(opt.label)}
                        >
                          {selected && <CheckIcon size={11} />}
                          <span>
                            {selected ? t('askSelectedOption') : t('askSelectThisOption')}
                          </span>
                        </button>
                      </div>

                      {!state || state.status === 'loading' ? (
                        <div className="dsh-app-center-visual-placeholder">
                          {t('askLoadingVisual')}
                        </div>
                      ) : state.status === 'error' || !state.html ? (
                        <div className="dsh-app-center-visual-placeholder">
                          {formatText(t, 'askVisualLoadError', { error: state.error ?? 'empty' })}
                        </div>
                      ) : (
                        <ScaledPrototypeFrame
                          html={state.html}
                          title={opt.label}
                          variant="compare"
                          fitMode={compareFitMode}
                        />
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  )
}
