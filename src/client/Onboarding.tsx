/**
 * Streamlined first-time mode selection screen (`ordinary` vs `professional`).
 */
import React, { useCallback, useEffect, useRef, useState } from 'react'
import type { TranslateFn, UserMode } from './types'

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
  onChoose: (mode: UserMode) => void
}

export function Onboarding({ t, headingId, onChoose }: OnboardingProps) {
  const [selected, setSelected] = useState<UserMode | null>('ordinary')
  const headingRef = useRef<HTMLHeadingElement | null>(null)

  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  const handleSubmit = useCallback(
    (event: React.FormEvent) => {
      event.preventDefault()
      if (selected !== null) onChoose(selected)
    },
    [selected, onChoose],
  )

  return (
    <div className="dsh-app-center-onboarding">
      <div className="dsh-app-center-onboarding-hero">
        <h1
          id={headingId}
          ref={headingRef}
          tabIndex={-1}
          className="dsh-app-center-onboarding-title"
        >
          {t('onboardingTitle')}
        </h1>
        <p className="dsh-app-center-onboarding-subtitle">{t('onboardingSubtitle')}</p>
      </div>

      <form onSubmit={handleSubmit} aria-labelledby={headingId}>
        <div className="dsh-app-center-tray">
          <fieldset className="dsh-app-center-choices">
            <legend className="dsh-app-center-sr-only">{t('modeLabel')}</legend>
            {MODE_OPTIONS.map((option) => (
              <label
                key={option.value}
                className="dsh-app-center-choice"
                data-selected={selected === option.value ? 'true' : undefined}
              >
                <span className="dsh-app-center-choice-head">
                  <span className="dsh-app-center-choice-title">{t(option.label)}</span>
                  <input
                    type="radio"
                    className="dsh-app-center-choice-radio"
                    name={MODE_RADIO_NAME}
                    value={option.value}
                    checked={selected === option.value}
                    onChange={() => setSelected(option.value)}
                  />
                </span>
                <span className="dsh-app-center-choice-hint">{t(option.hint)}</span>
                <span className="dsh-app-center-choice-description">{t(option.description)}</span>
              </label>
            ))}
          </fieldset>
        </div>

        <div className="dsh-app-center-onboarding-actions">
          <button
            type="submit"
            className="dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-md"
            disabled={selected === null}
          >
            {t('continue')}
          </button>
        </div>
      </form>
    </div>
  )
}
