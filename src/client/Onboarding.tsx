/**
 * Versioned 2-step Visual Onboarding Wizard (`Onboarding.tsx`, v4):
 *   - Step 1: Collaboration mode (`ordinary` vs `professional`), pre-filled when upgrading.
 *   - Step 2: Clean top-level Default (`推荐默认`, conservative `'app-center-only'`) vs
 *     Custom (`自定义` checkboxes) scope selection + high-fidelity visual demos:
 *     * Better PTC: Shared vertical `60s 超时红线` spanning both tracks; Ordinary PTC stops
 *       and aborts at 60s while Better PTC's paused segment extends clearly past 60s before
 *       resuming and finishing in 12s!
 *     * Better Ask: Interactive high-fidelity miniature workspace vs bento dashboard preview
 *       with clickable option switching & confirm bar.
 *   - Responsive Narrow-Screen Layout: Scrollable body with sticky bottom action footer so
 *     primary actions are never clipped on small DSH windows.
 *
 * Strictly adheres to `/uiux-design`:
 * - Neutral porcelain/graphite surface hierarchy via `--ui-*` (DSH host tokens ONLY)
 * - Concentric double-tray cards, ZERO left vertical colored stripes, ZERO overshoot
 */
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeftIcon, CheckIcon, PauseIcon, QuietSpinner, SparklesIcon } from './icons'
import { formatText } from './locale'
import type { PluginScopes, TranslateFn, UserMode } from './types'

const MODE_RADIO_NAME = 'dsh-app-center-mode'
const PRESET_RADIO_NAME = 'dsh-app-center-scope-preset'

interface ModeOption {
  value: UserMode
  label: string
  hint: string
  description: string
}

const MODE_OPTIONS: readonly ModeOption[] = [
  {
    value: 'ordinary',
    label: 'modeOrdinary',
    hint: 'modeOrdinaryHint',
    description: 'onboardingOrdinaryDescription',
  },
  {
    value: 'professional',
    label: 'modeProfessional',
    hint: 'modeProfessionalHint',
    description: 'onboardingProfessionalDescription',
  },
]

export interface OnboardingProps {
  t: TranslateFn
  headingId: string
  initialMode?: UserMode | null
  initialScopes: Required<PluginScopes>
  isUpgrade?: boolean
  canCancel?: boolean
  submitting?: boolean
  error?: string | null
  onCancel?: () => void
  onComplete: (payload: { mode: UserMode; pluginScopes: Required<PluginScopes> }) => Promise<void> | void
}

/**
 * Better PTC vs Standard PTC timeline comparison with a shared vertical `60s 超时红线`.
 * Standard PTC exhausts 60s and aborts at the red line (56%);
 * Better PTC's paused segment visibly extends past the 60s line (to 78%) before resuming
 * and finishing cleanly in 12s.
 */
function BetterPtcVisualDemo({ t }: { t: TranslateFn }) {
  return (
    <div className="dsh-app-center-demo-stage" aria-hidden="true">
      <div className="dsh-app-center-ptc-compare dsh-app-center-ptc-compare-v4">
        <div className="dsh-app-center-ptc-deadline-row">
          <span className="dsh-app-center-ptc-deadline-badge dsh-app-center-num">
            {t('onboardingPtcDeadlineLabel')}
          </span>
        </div>

        <div className="dsh-app-center-ptc-tracks-wrap">
          {/* Shared vertical 60s timeout red line spanning both tracks */}
          <div className="dsh-app-center-ptc-deadline-line" />

          <div className="dsh-app-center-ptc-track">
            <div className="dsh-app-center-ptc-track-head">
              <span className="dsh-app-center-ptc-name">{t('pluginScopePtcStandardLabel')}</span>
              <span className="dsh-app-center-pill" data-tone="error">
                {t('pluginScopePtcStandardResult')}
              </span>
            </div>
            <div className="dsh-app-center-ptc-bar dsh-app-center-ptc-bar-v4">
              <span className="dsh-app-center-ptc-seg dsh-app-center-ptc-seg-run" style={{ width: '18%' }}>
                <span>{t('pluginScopePtcStandardStep1')}</span>
              </span>
              <span className="dsh-app-center-ptc-seg dsh-app-center-ptc-seg-timeout" style={{ width: '38%' }}>
                <span className="dsh-app-center-num">{t('pluginScopePtcStandardStep2')}</span>
              </span>
              <span className="dsh-app-center-ptc-seg dsh-app-center-ptc-seg-abort" style={{ width: '16%' }}>
                <span className="dsh-app-center-num">{t('onboardingPtcAbortLabel')}</span>
              </span>
            </div>
          </div>

          <div className="dsh-app-center-ptc-track dsh-app-center-ptc-track-better">
            <div className="dsh-app-center-ptc-track-head">
              <span className="dsh-app-center-ptc-name">{t('pluginScopePtcBetterLabel')}</span>
              <span className="dsh-app-center-pill" data-tone="success">
                <CheckIcon size={11} />
                <span>{t('pluginScopePtcBetterResult')}</span>
              </span>
            </div>
            <div className="dsh-app-center-ptc-bar dsh-app-center-ptc-bar-v4">
              <span className="dsh-app-center-ptc-seg dsh-app-center-ptc-seg-run" style={{ width: '18%' }}>
                <span>{t('pluginScopePtcBetterStep1')}</span>
              </span>
              <span className="dsh-app-center-ptc-seg dsh-app-center-ptc-seg-paused" style={{ width: '58%' }}>
                <PauseIcon size={10} />
                <span className="dsh-app-center-num">{t('onboardingPtcBetterPausedLong')}</span>
              </span>
              <span className="dsh-app-center-ptc-seg dsh-app-center-ptc-seg-done" style={{ width: '24%' }}>
                <CheckIcon size={11} />
                <span className="dsh-app-center-num">{t('onboardingPtcBetterResumeDone')}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * High-fidelity interactive Better Ask prototype comparison:
 * realistic miniature workspace (active nav indicator + content card + mini bar chart)
 * vs bento metric dashboard (KPI badge + status cards), with interactive radio/tab choice
 * and bottom confirm bar.
 */
function BetterAskVisualDemo({ t }: { t: TranslateFn }) {
  const [selectedOption, setSelectedOption] = useState<'a' | 'b'>('a')
  const [confirmedOption, setConfirmedOption] = useState<'a' | 'b' | null>(null)

  const selectedLabel = selectedOption === 'a' ? t('pluginScopeAskTabA') : t('pluginScopeAskTabB')

  return (
    <div className="dsh-app-center-demo-stage">
      <div className="dsh-app-center-ask-demo-card">
        <div className="dsh-app-center-ask-demo-head">
          <div className="dsh-app-center-ask-demo-head-left">
            <span className="dsh-app-center-pill" data-tone="business">
              <SparklesIcon size={10} />
              <span>{t('pluginScopeAskPreviewBadge')}</span>
            </span>
            <span className="dsh-app-center-ask-demo-q">{t('pluginScopeAskPreviewQ')}</span>
          </div>
          <span className="dsh-app-center-pill dsh-app-center-num">
            <PauseIcon size={10} />
            <span>{t('pluginScopeAskPreviewTimer')}</span>
          </span>
        </div>

        {/* Interactive Radio/Tab Option Switcher */}
        <div
          className="dsh-app-center-ask-demo-tabs"
          role="radiogroup"
          aria-label={t('pluginScopeAskPreviewQ')}
        >
          <button
            type="button"
            role="radio"
            aria-checked={selectedOption === 'a'}
            className="dsh-app-center-ask-demo-tab"
            data-selected={selectedOption === 'a' ? 'true' : undefined}
            onClick={() => {
              setSelectedOption('a')
              setConfirmedOption(null)
            }}
          >
            <span className="dsh-app-center-ask-demo-radio" data-selected={selectedOption === 'a' ? 'true' : undefined} />
            <span>{t('pluginScopeAskTabA')}</span>
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={selectedOption === 'b'}
            className="dsh-app-center-ask-demo-tab"
            data-selected={selectedOption === 'b' ? 'true' : undefined}
            onClick={() => {
              setSelectedOption('b')
              setConfirmedOption(null)
            }}
          >
            <span className="dsh-app-center-ask-demo-radio" data-selected={selectedOption === 'b' ? 'true' : undefined} />
            <span>{t('pluginScopeAskTabB')}</span>
          </button>
        </div>

        {/* High-Fidelity Miniature Prototype Viewport */}
        <div className="dsh-app-center-ask-demo-wireframe" aria-live="polite">
          {selectedOption === 'a' ? (
            <div className="dsh-app-center-ask-hifi-split">
              <div className="dsh-app-center-ask-hifi-sidebar">
                <div className="dsh-app-center-ask-hifi-nav dsh-app-center-ask-hifi-nav-active">
                  <span className="dsh-app-center-ask-hifi-dot" data-tone="accent" />
                  <span>{t('onboardingAskDemoNav1')}</span>
                </div>
                <div className="dsh-app-center-ask-hifi-nav">
                  <span className="dsh-app-center-ask-hifi-dot" />
                  <span>{t('onboardingAskDemoNav2')}</span>
                </div>
                <div className="dsh-app-center-ask-hifi-nav">
                  <span className="dsh-app-center-ask-hifi-dot" />
                  <span>{t('onboardingAskDemoNav3')}</span>
                </div>
              </div>

              <div className="dsh-app-center-ask-hifi-main">
                <div className="dsh-app-center-ask-hifi-main-head">
                  <span className="dsh-app-center-ask-hifi-title">{t('onboardingAskDemoDocTitle')}</span>
                  <span className="dsh-app-center-ask-hifi-badge" data-tone="success">
                    {t('onboardingAskDemoSynced')}
                  </span>
                </div>
                <div className="dsh-app-center-ask-hifi-chart-row">
                  <div className="dsh-app-center-ask-hifi-bars" aria-hidden="true">
                    <span className="dsh-app-center-ask-hifi-bar" style={{ height: '42%' }} />
                    <span className="dsh-app-center-ask-hifi-bar" style={{ height: '68%' }} />
                    <span className="dsh-app-center-ask-hifi-bar" style={{ height: '55%' }} />
                    <span className="dsh-app-center-ask-hifi-bar dsh-app-center-ask-hifi-bar-peak" style={{ height: '92%' }} />
                    <span className="dsh-app-center-ask-hifi-bar" style={{ height: '76%' }} />
                  </div>
                  <div className="dsh-app-center-ask-hifi-chart-meta">
                    <span className="dsh-app-center-ask-hifi-metric dsh-app-center-num">14 / 16</span>
                    <span className="dsh-app-center-ask-demo-caption">{t('onboardingAskDemoChartLabel')}</span>
                  </div>
                </div>
                <span className="dsh-app-center-ask-demo-caption">{t('pluginScopeAskPreviewNoteA')}</span>
              </div>
            </div>
          ) : (
            <div className="dsh-app-center-ask-hifi-bento">
              <div className="dsh-app-center-ask-hifi-bento-card dsh-app-center-ask-hifi-bento-accent">
                <div className="dsh-app-center-ask-hifi-bento-top">
                  <span className="dsh-app-center-ask-demo-caption">{t('onboardingAskDemoKpiTitle')}</span>
                  <span className="dsh-app-center-ask-hifi-badge dsh-app-center-num" data-tone="success">
                    {t('onboardingAskDemoKpiDelta')}
                  </span>
                </div>
                <div className="dsh-app-center-ask-hifi-kpi dsh-app-center-num">98.4%</div>
                <div className="dsh-app-center-ask-hifi-progress">
                  <span style={{ width: '84%' }} />
                </div>
              </div>

              <div className="dsh-app-center-ask-hifi-bento-card">
                <div className="dsh-app-center-ask-hifi-bento-top">
                  <span className="dsh-app-center-ask-hifi-title">{t('onboardingAskDemoQueueTitle')}</span>
                  <span className="dsh-app-center-ask-hifi-badge dsh-app-center-num" data-tone="warn">3</span>
                </div>
                <div className="dsh-app-center-ask-hifi-tags">
                  <span className="dsh-app-center-ask-hifi-tag" data-tone="accent">{t('onboardingAskDemoTag1')}</span>
                  <span className="dsh-app-center-ask-hifi-tag">{t('onboardingAskDemoTag2')}</span>
                </div>
                <span className="dsh-app-center-ask-demo-caption">{t('pluginScopeAskPreviewNoteB')}</span>
              </div>
            </div>
          )}
        </div>

        {/* Interactive Bottom Confirm Strip */}
        <div className="dsh-app-center-ask-demo-foot">
          <span className="dsh-app-center-ask-demo-caption">
            {confirmedOption
              ? formatText(t, 'onboardingAskDemoConfirmedMsg', {
                  option: confirmedOption === 'a' ? t('pluginScopeAskTabA') : t('pluginScopeAskTabB'),
                })
              : formatText(t, 'onboardingAskDemoSelectedLabel', { option: selectedLabel })}
          </span>
          <button
            type="button"
            className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
            onClick={() => setConfirmedOption(selectedOption)}
          >
            {confirmedOption === selectedOption ? <CheckIcon size={11} /> : null}
            <span>{t('onboardingAskDemoConfirmBtn')}</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export function Onboarding({
  t,
  headingId,
  initialMode,
  initialScopes,
  isUpgrade = false,
  canCancel = false,
  submitting = false,
  error = null,
  onCancel,
  onComplete,
}: OnboardingProps) {
  const [step, setStep] = useState<1 | 2>(1)
  const [selectedMode, setSelectedMode] = useState<UserMode>(initialMode ?? 'ordinary')
  const [scopePreset, setScopePreset] = useState<'default' | 'custom'>(() =>
    initialScopes.betterPtc === 'all' || initialScopes.betterAsk === 'all'
      ? 'custom'
      : 'default',
  )
  const [scopes, setScopes] = useState<Required<PluginScopes>>({
    betterPtc: initialScopes.betterPtc,
    betterAsk: initialScopes.betterAsk,
    visualChat: initialScopes.visualChat,
  })
  const headingRef = useRef<HTMLHeadingElement | null>(null)
  const scrollBodyRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (initialMode) setSelectedMode(initialMode)
  }, [initialMode])

  useEffect(() => {
    setScopes({
      betterPtc: initialScopes.betterPtc,
      betterAsk: initialScopes.betterAsk,
      visualChat: initialScopes.visualChat,
    })
    setScopePreset(
      initialScopes.betterPtc === 'all' || initialScopes.betterAsk === 'all'
        ? 'custom'
        : 'default',
    )
  }, [initialScopes.betterPtc, initialScopes.betterAsk, initialScopes.visualChat])

  useEffect(() => {
    headingRef.current?.focus()
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0
    }
  }, [step])

  const handleSelectPreset = (nextPreset: 'default' | 'custom') => {
    setScopePreset(nextPreset)
    if (nextPreset === 'default') {
      setScopes((prev) => ({
        ...prev,
        betterPtc: 'app-center-only',
        betterAsk: 'app-center-only',
      }))
    }
  }

  const handleSubmit = useCallback(
    (event: React.FormEvent) => {
      event.preventDefault()
      if (submitting) return
      if (step === 1) {
        setStep(2)
        return
      }
      const effectiveScopes: Required<PluginScopes> =
        scopePreset === 'default'
          ? {
              betterPtc: 'app-center-only',
              betterAsk: 'app-center-only',
              visualChat: scopes.visualChat,
            }
          : scopes
      void onComplete({ mode: selectedMode, pluginScopes: effectiveScopes })
    },
    [step, selectedMode, scopePreset, scopes, submitting, onComplete],
  )

  return (
    <form
      className="dsh-app-center-onboarding-shell"
      onSubmit={handleSubmit}
      aria-labelledby={headingId}
    >
      <div className="dsh-app-center-onboarding-body" ref={scrollBodyRef}>
        <div className="dsh-app-center-onboarding dsh-app-center-onboarding-wide">
          {/* Top Linear Stepper */}
          <div className="dsh-app-center-stepper-bar">
            {canCancel && onCancel ? (
              <button
                type="button"
                className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
                disabled={submitting}
                onClick={onCancel}
              >
                <ArrowLeftIcon size={13} />
                <span>{t('onboardingCancelReturn')}</span>
              </button>
            ) : (
              <span className="dsh-app-center-stepper-spacer" aria-hidden="true" />
            )}

            <ol
              className="dsh-app-center-stepper"
              aria-label={formatText(t, 'onboardingStepProgress', { step, total: 2 })}
            >
              <li>
                <button
                  type="button"
                  className="dsh-app-center-stepper-item"
                  data-state={step === 1 ? 'active' : 'done'}
                  disabled={submitting}
                  onClick={() => setStep(1)}
                >
                  <span className="dsh-app-center-stepper-index dsh-app-center-num">
                    {step > 1 ? <CheckIcon size={11} /> : '1'}
                  </span>
                  <span>{t('onboardingStep1Label')}</span>
                </button>
              </li>
              <li className="dsh-app-center-stepper-line" aria-hidden="true" />
              <li>
                <button
                  type="button"
                  className="dsh-app-center-stepper-item"
                  data-state={step === 2 ? 'active' : 'pending'}
                  disabled={submitting}
                  onClick={() => setStep(2)}
                >
                  <span className="dsh-app-center-stepper-index dsh-app-center-num">2</span>
                  <span>{t('onboardingStep2Label')}</span>
                </button>
              </li>
            </ol>

            <span className="dsh-app-center-stepper-meta dsh-app-center-num">
              {formatText(t, 'onboardingStepProgress', { step, total: 2 })}
            </span>
          </div>

          {/* Hero Header */}
          <div className="dsh-app-center-onboarding-hero">
            {isUpgrade && (
              <div className="dsh-app-center-onboarding-badge-row">
                <span className="dsh-app-center-pill" data-tone="business">
                  {t('onboardingUpdateBadge')}
                </span>
              </div>
            )}
            <h1
              id={headingId}
              ref={headingRef}
              tabIndex={-1}
              className="dsh-app-center-onboarding-title"
            >
              {step === 1 ? t('onboardingStep1Title') : t('onboardingStep2Title')}
            </h1>
            <p className="dsh-app-center-onboarding-subtitle">
              {step === 1 ? t('onboardingStep1Subtitle') : t('onboardingStep2Subtitle')}
            </p>
          </div>

          {error && (
            <p className="dsh-app-center-notice" data-kind="error" role="alert">
              {error}
            </p>
          )}

          {step === 1 ? (
            <div className="dsh-app-center-tray">
              <fieldset className="dsh-app-center-choices">
                <legend className="dsh-app-center-sr-only">{t('modeLabel')}</legend>
                {MODE_OPTIONS.map((option) => (
                  <label
                    key={option.value}
                    className="dsh-app-center-choice"
                    data-selected={selectedMode === option.value ? 'true' : undefined}
                  >
                    <span className="dsh-app-center-choice-head">
                      <span className="dsh-app-center-choice-title">{t(option.label)}</span>
                      <input
                        type="radio"
                        className="dsh-app-center-choice-radio"
                        name={MODE_RADIO_NAME}
                        value={option.value}
                        checked={selectedMode === option.value}
                        onChange={() => setSelectedMode(option.value)}
                      />
                    </span>
                    <span className="dsh-app-center-choice-hint">{t(option.hint)}</span>
                    <span className="dsh-app-center-choice-description">{t(option.description)}</span>
                  </label>
                ))}
              </fieldset>
            </div>
          ) : (
            <div className="dsh-app-center-scope-stack">
              {/* Top-Level Default vs Custom Preset Choice */}
              <div className="dsh-app-center-tray">
                <fieldset className="dsh-app-center-choices">
                  <legend className="dsh-app-center-sr-only">{t('onboardingStep2Label')}</legend>
                  <label
                    className="dsh-app-center-choice"
                    data-selected={scopePreset === 'default' ? 'true' : undefined}
                  >
                    <span className="dsh-app-center-choice-head">
                      <span className="dsh-app-center-choice-title-row">
                        <span className="dsh-app-center-choice-title">
                          {t('onboardingStep2PresetDefaultTitle')}
                        </span>
                        <span className="dsh-app-center-pill" data-tone="business">
                          {t('onboardingStep2PresetDefaultBadge')}
                        </span>
                      </span>
                      <input
                        type="radio"
                        className="dsh-app-center-choice-radio"
                        name={PRESET_RADIO_NAME}
                        value="default"
                        checked={scopePreset === 'default'}
                        disabled={submitting}
                        onChange={() => handleSelectPreset('default')}
                      />
                    </span>
                    <span className="dsh-app-center-choice-description">
                      {t('onboardingStep2PresetDefaultDesc')}
                    </span>
                  </label>

                  <label
                    className="dsh-app-center-choice"
                    data-selected={scopePreset === 'custom' ? 'true' : undefined}
                  >
                    <span className="dsh-app-center-choice-head">
                      <span className="dsh-app-center-choice-title">
                        {t('onboardingStep2PresetCustomTitle')}
                      </span>
                      <input
                        type="radio"
                        className="dsh-app-center-choice-radio"
                        name={PRESET_RADIO_NAME}
                        value="custom"
                        checked={scopePreset === 'custom'}
                        disabled={submitting}
                        onChange={() => handleSelectPreset('custom')}
                      />
                    </span>
                    <span className="dsh-app-center-choice-description">
                      {t('onboardingStep2PresetCustomDesc')}
                    </span>
                  </label>
                </fieldset>
              </div>

              {/* Compact Summary (Default) OR Clean Checkboxes (Custom) */}
              {scopePreset === 'default' ? (
                <div className="dsh-app-center-scope-summary-bar">
                  <span className="dsh-app-center-chip">
                    <CheckIcon size={11} />
                    <span>{t('onboardingStep2DefaultSummaryPtc')}</span>
                  </span>
                  <span className="dsh-app-center-chip">
                    <CheckIcon size={11} />
                    <span>{t('onboardingStep2DefaultSummaryAsk')}</span>
                  </span>
                  <span className="dsh-app-center-chip">
                    <CheckIcon size={11} />
                    <span>{t('onboardingStep2DefaultSummaryGenui')}</span>
                  </span>
                </div>
              ) : (
                <div className="dsh-app-center-settings-card dsh-app-center-scope-checks-card">
                  <label className="dsh-app-center-checkbox-row dsh-app-center-scope-check-row">
                    <input
                      type="checkbox"
                      checked={scopes.betterPtc === 'all'}
                      disabled={submitting}
                      onChange={(e) =>
                        setScopes((prev) => ({
                          ...prev,
                          betterPtc: e.target.checked ? 'all' : 'app-center-only',
                        }))
                      }
                    />
                    <span className="dsh-app-center-scope-check-text">
                      <span className="dsh-app-center-scope-check-label">
                        {t('onboardingStep2CheckPtc')}
                      </span>
                      <span className="dsh-app-center-scope-check-desc">
                        {t('pluginScopePtcDesc')}
                      </span>
                    </span>
                  </label>

                  <label className="dsh-app-center-checkbox-row dsh-app-center-scope-check-row">
                    <input
                      type="checkbox"
                      checked={scopes.betterAsk === 'all'}
                      disabled={submitting}
                      onChange={(e) =>
                        setScopes((prev) => ({
                          ...prev,
                          betterAsk: e.target.checked ? 'all' : 'app-center-only',
                        }))
                      }
                    />
                    <span className="dsh-app-center-scope-check-text">
                      <span className="dsh-app-center-scope-check-label">
                        {t('onboardingStep2CheckAsk')}
                      </span>
                      <span className="dsh-app-center-scope-check-desc">
                        {t('pluginScopeAskDesc')}
                      </span>
                    </span>
                  </label>
                </div>
              )}

              {/* Interactive Visual Demo 1: Better PTC with shared 60s timeout line */}
              <div className="dsh-app-center-tray">
                <div className="dsh-app-center-tray-inner dsh-app-center-scope-card">
                  <div className="dsh-app-center-scope-card-head">
                    <div className="dsh-app-center-scope-card-info">
                      <h2 className="dsh-app-center-scope-card-title">{t('pluginScopePtcTitle')}</h2>
                      <p className="dsh-app-center-scope-card-desc">{t('pluginScopePtcDesc')}</p>
                    </div>
                  </div>
                  <BetterPtcVisualDemo t={t} />
                </div>
              </div>

              {/* Interactive Visual Demo 2: High-Fidelity Better Ask Prototype Comparison */}
              <div className="dsh-app-center-tray">
                <div className="dsh-app-center-tray-inner dsh-app-center-scope-card">
                  <div className="dsh-app-center-scope-card-head">
                    <div className="dsh-app-center-scope-card-info">
                      <h2 className="dsh-app-center-scope-card-title">{t('pluginScopeAskTitle')}</h2>
                      <p className="dsh-app-center-scope-card-desc">{t('pluginScopeAskDesc')}</p>
                    </div>
                  </div>
                  <BetterAskVisualDemo t={t} />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sticky Bottom Action Footer — always reachable even on narrow/short DSH windows */}
      <footer className="dsh-app-center-onboarding-footer">
        <div className="dsh-app-center-onboarding-footer-inner">
          {step === 2 ? (
            <button
              type="button"
              className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-md"
              disabled={submitting}
              onClick={() => setStep(1)}
            >
              {t('onboardingPrev')}
            </button>
          ) : (
            <span />
          )}

          <button
            type="submit"
            className="dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-md"
            disabled={submitting}
            aria-busy={submitting || undefined}
          >
            {submitting && <QuietSpinner size={14} />}
            <span>
              {step === 1
                ? t('onboardingNext')
                : submitting
                  ? t('onboardingSaving')
                  : t('onboardingFinish')}
            </span>
          </button>
        </div>
      </footer>
    </form>
  )
}
