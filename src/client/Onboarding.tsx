/**
 * Versioned 2-step Visual Onboarding Wizard (`Onboarding.tsx`, v3):
 *   - Step 1: Collaboration mode (`ordinary` vs `professional`), pre-filled when upgrading.
 *   - Step 2: Interactive visual previews & live scope toggles for Better PTC and Better Ask,
 *     plus an informational note for bundled official GenUI (`@changfenhuang/dsh-genui`).
 *
 * Strictly adheres to `/uiux-design`:
 * - Neutral porcelain/graphite surface hierarchy via `--ui-*` (DSH host tokens)
 * - Concentric double-tray cards, ZERO left vertical colored stripes, ZERO overshoot
 * - Standard density (`13.5px/20px`, `tabular-nums`), accessible stepper & controls
 */
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeftIcon, CheckIcon, PauseIcon, QuietSpinner } from './icons'
import { formatText } from './locale'
import type { PluginScopeMode, PluginScopes, TranslateFn, UserMode } from './types'

const MODE_RADIO_NAME = 'dsh-app-center-mode'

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

function ScopeSegment({
  value,
  ariaLabel,
  t,
  disabled,
  onChange,
}: {
  value: PluginScopeMode
  ariaLabel: string
  t: TranslateFn
  disabled?: boolean
  onChange: (next: PluginScopeMode) => void
}) {
  return (
    <div className="dsh-app-center-mode-switch" role="group" aria-label={ariaLabel}>
      <button
        type="button"
        className="dsh-app-center-mode-option"
        aria-pressed={value === 'app-center-only'}
        disabled={disabled}
        onClick={() => onChange('app-center-only')}
      >
        {t('scopeAppCenterOnly')}
      </button>
      <button
        type="button"
        className="dsh-app-center-mode-option"
        aria-pressed={value === 'all'}
        disabled={disabled}
        onClick={() => onChange('all')}
      >
        {t('scopeAllSessions')}
      </button>
    </div>
  )
}

/** Interactive timeline diagram comparing Standard PTC vs Better PTC. */
function BetterPtcVisualDemo({ t }: { t: TranslateFn }) {
  return (
    <div className="dsh-app-center-demo-stage" aria-hidden="true">
      <div className="dsh-app-center-ptc-compare">
        <div className="dsh-app-center-ptc-track">
          <div className="dsh-app-center-ptc-track-head">
            <span className="dsh-app-center-ptc-name">{t('pluginScopePtcStandardLabel')}</span>
            <span className="dsh-app-center-pill" data-tone="error">
              {t('pluginScopePtcStandardResult')}
            </span>
          </div>
          <div className="dsh-app-center-ptc-bar">
            <span className="dsh-app-center-ptc-seg dsh-app-center-ptc-seg-run" style={{ width: '28%' }}>
              <span>{t('pluginScopePtcStandardStep1')}</span>
            </span>
            <span className="dsh-app-center-ptc-seg dsh-app-center-ptc-seg-timeout" style={{ width: '54%' }}>
              <span className="dsh-app-center-num">{t('pluginScopePtcStandardStep2')}</span>
            </span>
            <span className="dsh-app-center-ptc-seg dsh-app-center-ptc-seg-abort" style={{ width: '18%' }}>
              <span className="dsh-app-center-num">60s ×</span>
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
          <div className="dsh-app-center-ptc-bar">
            <span className="dsh-app-center-ptc-seg dsh-app-center-ptc-seg-run" style={{ width: '26%' }}>
              <span>{t('pluginScopePtcBetterStep1')}</span>
            </span>
            <span className="dsh-app-center-ptc-seg dsh-app-center-ptc-seg-paused" style={{ width: '48%' }}>
              <PauseIcon size={10} />
              <span className="dsh-app-center-num">{t('pluginScopePtcBetterStep2')}</span>
            </span>
            <span className="dsh-app-center-ptc-seg dsh-app-center-ptc-seg-done" style={{ width: '26%' }}>
              <CheckIcon size={11} />
              <span className="dsh-app-center-num">12s</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

/** Interactive mini visual Q&A card preview where users can click tabs to switch layouts. */
function BetterAskVisualDemo({ t }: { t: TranslateFn }) {
  const [activeTab, setActiveTab] = useState<'a' | 'b'>('a')

  return (
    <div className="dsh-app-center-demo-stage">
      <div className="dsh-app-center-ask-demo-card">
        <div className="dsh-app-center-ask-demo-head">
          <div className="dsh-app-center-ask-demo-head-left">
            <span className="dsh-app-center-pill" data-tone="business">
              {t('pluginScopeAskPreviewBadge')}
            </span>
            <span className="dsh-app-center-ask-demo-q">{t('pluginScopeAskPreviewQ')}</span>
          </div>
          <span className="dsh-app-center-pill dsh-app-center-num">
            <PauseIcon size={10} />
            <span>{t('pluginScopeAskPreviewTimer')}</span>
          </span>
        </div>

        <div className="dsh-app-center-ask-demo-tabs" role="tablist" aria-label={t('pluginScopeAskPreviewBadge')}>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'a'}
            className="dsh-app-center-ask-demo-tab"
            onClick={() => setActiveTab('a')}
          >
            <span>{t('pluginScopeAskTabA')}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'b'}
            className="dsh-app-center-ask-demo-tab"
            onClick={() => setActiveTab('b')}
          >
            <span>{t('pluginScopeAskTabB')}</span>
          </button>
        </div>

        <div className="dsh-app-center-ask-demo-wireframe" aria-live="polite">
          {activeTab === 'a' ? (
            <div className="dsh-app-center-ask-demo-split">
              <div className="dsh-app-center-ask-demo-pane-side">
                <span className="dsh-app-center-mini-skel" style={{ width: '72%' }} />
                <span className="dsh-app-center-ask-demo-nav-active" />
                <span className="dsh-app-center-mini-skel" style={{ width: '64%' }} />
                <span className="dsh-app-center-mini-skel" style={{ width: '80%' }} />
              </div>
              <div className="dsh-app-center-ask-demo-pane-main">
                <span className="dsh-app-center-ask-demo-titlebar" />
                <span className="dsh-app-center-mini-skel" style={{ width: '88%' }} />
                <span className="dsh-app-center-mini-skel" style={{ width: '68%' }} />
                <span className="dsh-app-center-ask-demo-caption">
                  {t('pluginScopeAskPreviewNoteA')}
                </span>
              </div>
            </div>
          ) : (
            <div className="dsh-app-center-ask-demo-grid-wrap">
              <div className="dsh-app-center-ask-demo-grid">
                <div className="dsh-app-center-ask-demo-tile dsh-app-center-ask-demo-tile-accent">
                  <span className="dsh-app-center-mini-skel" style={{ width: '58%' }} />
                  <span className="dsh-app-center-mini-skel" style={{ width: '86%' }} />
                </div>
                <div className="dsh-app-center-ask-demo-tile">
                  <span className="dsh-app-center-mini-skel" style={{ width: '66%' }} />
                  <span className="dsh-app-center-mini-skel" style={{ width: '74%' }} />
                </div>
              </div>
              <span className="dsh-app-center-ask-demo-caption">
                {t('pluginScopeAskPreviewNoteB')}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/** Clean informational card for bundled official GenUI (`@changfenhuang/dsh-genui`). */
function GenuiBundledNotice({ t }: { t: TranslateFn }) {
  return (
    <div className="dsh-app-center-tray">
      <div className="dsh-app-center-tray-inner dsh-app-center-scope-card">
        <div className="dsh-app-center-scope-card-head">
          <div className="dsh-app-center-scope-card-info">
            <h2 className="dsh-app-center-scope-card-title">{t('pluginScopeGenuiTitle')}</h2>
            <p className="dsh-app-center-scope-card-desc">{t('pluginScopeGenuiDesc')}</p>
          </div>
          <span className="dsh-app-center-pill" data-tone="success">
            <CheckIcon size={11} />
            <span>{t('pluginScopeGenuiBadge')}</span>
          </span>
        </div>
        <div className="dsh-app-center-chip-row">
          <span className="dsh-app-center-chip">{t('pluginScopeGenuiTagCharts')}</span>
          <span className="dsh-app-center-chip">{t('pluginScopeGenuiTagMermaid')}</span>
          <span className="dsh-app-center-chip">{t('pluginScopeGenuiTag3d')}</span>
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
  const [scopes, setScopes] = useState<Required<PluginScopes>>({
    betterPtc: initialScopes.betterPtc,
    betterAsk: initialScopes.betterAsk,
    visualChat: initialScopes.visualChat,
  })
  const headingRef = useRef<HTMLHeadingElement | null>(null)

  useEffect(() => {
    if (initialMode) setSelectedMode(initialMode)
  }, [initialMode])

  useEffect(() => {
    setScopes({
      betterPtc: initialScopes.betterPtc,
      betterAsk: initialScopes.betterAsk,
      visualChat: initialScopes.visualChat,
    })
  }, [initialScopes.betterPtc, initialScopes.betterAsk, initialScopes.visualChat])

  useEffect(() => {
    headingRef.current?.focus()
  }, [step])

  const handleSubmit = useCallback(
    (event: React.FormEvent) => {
      event.preventDefault()
      if (submitting) return
      if (step === 1) {
        setStep(2)
        return
      }
      void onComplete({ mode: selectedMode, pluginScopes: scopes })
    },
    [step, selectedMode, scopes, submitting, onComplete],
  )

  return (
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

        <ol className="dsh-app-center-stepper" aria-label={formatText(t, 'onboardingStepProgress', { step, total: 2 })}>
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

      <form onSubmit={handleSubmit} aria-labelledby={headingId}>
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
            {/* Card 1: Better PTC */}
            <div className="dsh-app-center-tray">
              <div className="dsh-app-center-tray-inner dsh-app-center-scope-card">
                <div className="dsh-app-center-scope-card-head">
                  <div className="dsh-app-center-scope-card-info">
                    <h2 className="dsh-app-center-scope-card-title">{t('pluginScopePtcTitle')}</h2>
                    <p className="dsh-app-center-scope-card-desc">{t('pluginScopePtcDesc')}</p>
                  </div>
                  <ScopeSegment
                    value={scopes.betterPtc}
                    ariaLabel={t('pluginScopePtcTitle')}
                    t={t}
                    disabled={submitting}
                    onChange={(next) => setScopes((prev) => ({ ...prev, betterPtc: next }))}
                  />
                </div>
                <BetterPtcVisualDemo t={t} />
              </div>
            </div>

            {/* Card 2: Better Ask */}
            <div className="dsh-app-center-tray">
              <div className="dsh-app-center-tray-inner dsh-app-center-scope-card">
                <div className="dsh-app-center-scope-card-head">
                  <div className="dsh-app-center-scope-card-info">
                    <h2 className="dsh-app-center-scope-card-title">{t('pluginScopeAskTitle')}</h2>
                    <p className="dsh-app-center-scope-card-desc">{t('pluginScopeAskDesc')}</p>
                  </div>
                  <ScopeSegment
                    value={scopes.betterAsk}
                    ariaLabel={t('pluginScopeAskTitle')}
                    t={t}
                    disabled={submitting}
                    onChange={(next) => setScopes((prev) => ({ ...prev, betterAsk: next }))}
                  />
                </div>
                <BetterAskVisualDemo t={t} />
              </div>
            </div>

            {/* Bundled Official GenUI Info Card */}
            <GenuiBundledNotice t={t} />
          </div>
        )}

        <div className="dsh-app-center-onboarding-actions">
          {step === 2 && (
            <button
              type="button"
              className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-md"
              disabled={submitting}
              onClick={() => setStep(1)}
            >
              {t('onboardingPrev')}
            </button>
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
      </form>
    </div>
  )
}
