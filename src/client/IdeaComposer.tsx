/**
 * Shared DSH-Native Idea Composer (`IdeaComposer.tsx`) used in BOTH Empty Home
 * (`AppList.tsx`) and `CreateStudio.tsx` Stage 1.
 *
 * Styled pixel-for-pixel after DSH Desktop's native `InputBar`:
 * - Elevated `--dsw-specific-input-major` card with `--dsw-radius-panel` and
 *   `--dsw-elevation-soft` (`data-composer-card=""` anchors native ModelSelect toasts)
 * - Auto-growing borderless `<textarea>` (`Enter` sends, `Shift+Enter` newline, `⌘↵` sends)
 * - Bottom toolbar row:
 *   - Left: DSH-native sliding Toggle Switch (`role="switch"`) for「跳过自动校验」
 *   - Right: DSH-native `ModelSelector` + compact icon `VoiceHoldButton` +
 *     34×34 circular primary blue Send button (`↑`)
 */
import React, { useCallback, useEffect, useId, useRef } from 'react'
import { ArrowUpIcon, QuietSpinner } from './icons'
import { ModelSelector } from './ModelSelector'
import type { ModelBridge, ModelSelectionChoice, SpeechBridge, TranslateFn } from './types'
import { VoiceHoldButton } from './VoiceHoldButton'

export interface IdeaComposerProps {
  modelBridge?: ModelBridge
  speechBridge?: SpeechBridge
  t: TranslateFn
  value: string
  placeholder: string
  submitLabel: string
  submittingLabel: string
  submitting: boolean
  speechAvailable: boolean
  autoFocus?: boolean
  skipSelfVerify: boolean
  onSkipSelfVerifyChange: (next: boolean) => void
  selectedModel: ModelSelectionChoice | null
  onModelChange: (next: ModelSelectionChoice) => void
  onChange: (next: string) => void
  onSubmit: () => void
  /** Optional extra slot content (`app-center.create.composer.extra`). */
  extraNode?: React.ReactNode
}

const MIN_TEXTAREA_HEIGHT = 52
const MAX_TEXTAREA_HEIGHT = 200

export function IdeaComposer({
  modelBridge,
  speechBridge,
  t,
  value,
  placeholder,
  submitLabel,
  submittingLabel,
  submitting,
  speechAvailable,
  autoFocus = false,
  skipSelfVerify,
  onSkipSelfVerifyChange,
  selectedModel,
  onModelChange,
  onChange,
  onSubmit,
  extraNode,
}: IdeaComposerProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)
  const switchLabelId = useId()

  // Smooth auto-grow as user types, clicks a starter card, or appends voice text
  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    const nextHeight = Math.min(MAX_TEXTAREA_HEIGHT, Math.max(MIN_TEXTAREA_HEIGHT, el.scrollHeight))
    el.style.height = `${nextHeight}px`
  }, [value])

  const handleVoiceTranscript = useCallback(
    (text: string) => {
      const trimmed = value.trim()
      onChange(trimmed ? `${trimmed} ${text}` : text)
      textareaRef.current?.focus()
    },
    [value, onChange],
  )

  const handleFormSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!submitting && value.trim().length > 0) {
      onSubmit()
    }
  }

  const canSubmit = !submitting && value.trim().length > 0

  return (
    <form
      className="dsh-app-center-composer dsh-app-center-composer-hero"
      data-composer-card=""
      onSubmit={handleFormSubmit}
    >
      <div className="dsh-app-center-composer-scroll">
        <textarea
          ref={textareaRef}
          rows={2}
          className="dsh-app-center-textarea"
          value={value}
          placeholder={placeholder}
          disabled={submitting}
          autoFocus={autoFocus}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return
            if (e.key === 'Enter' && (!e.shiftKey || e.metaKey || e.ctrlKey)) {
              e.preventDefault()
              if (canSubmit) onSubmit()
            }
          }}
        />
      </div>

      <div className="dsh-app-center-composer-row">
        <div className="dsh-app-center-composer-tools">
          <div className="dsh-app-center-switch-field" title={t('skipSelfVerifyHint')}>
            <button
              type="button"
              role="switch"
              aria-checked={!skipSelfVerify}
              aria-labelledby={switchLabelId}
              className="dsh-app-center-switch"
              disabled={submitting}
              onClick={() => onSkipSelfVerifyChange(!skipSelfVerify)}
            >
              <span className="dsh-app-center-switch-thumb" aria-hidden="true" />
            </button>
            <span
              id={switchLabelId}
              className="dsh-app-center-switch-label"
              onClick={() => {
                if (!submitting) onSkipSelfVerifyChange(!skipSelfVerify)
              }}
            >
              {t('skipSelfVerifyLabel')}
            </span>
          </div>
          {extraNode}
        </div>

        <div className="dsh-app-center-composer-trailing">
          <ModelSelector
            modelBridge={modelBridge}
            t={t}
            value={selectedModel}
            menuPlacement="down"
            disabled={submitting}
            onChange={onModelChange}
          />

          <VoiceHoldButton
            speechBridge={speechBridge}
            t={t}
            speechAvailable={speechAvailable}
            variant="pill"
            compact
            disabled={submitting}
            onTranscript={handleVoiceTranscript}
          />

          <button
            type="submit"
            className="dsh-app-center-composer-send"
            disabled={!canSubmit}
            aria-busy={submitting || undefined}
            aria-label={submitting ? submittingLabel : submitLabel}
            title={submitting ? submittingLabel : submitLabel}
          >
            {submitting ? <QuietSpinner size={15} /> : <ArrowUpIcon size={16} />}
          </button>
        </div>
      </div>
    </form>
  )
}
