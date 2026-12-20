/**
 * Shared production Idea Composer (`IdeaComposer.tsx`) used in BOTH Empty Home
 * (`AppList.tsx`) and `CreateStudio.tsx` Stage 1 — single source of truth per
 * `/uiux-design` Rule 8.
 *
 * Craft details:
 * - One refined elevated rounded container (`border-radius: 16px`, crisp border,
 *   smooth `:focus-within` accent halo — ZERO inner textarea focus rectangle!)
 * - Auto-growing `<textarea>` (`resize: none`, smooth 58px..200px height growth)
 * - Unified borderless bottom action row (pill `VoiceHoldButton` + `⌘↵` hint on
 *   left; rounded primary submit button with `ArrowUpIcon` on right)
 */
import React, { useCallback, useEffect, useRef } from 'react'
import { ArrowUpIcon, QuietSpinner } from './icons'
import type { DshClientContext, TranslateFn } from './types'
import { VoiceHoldButton } from './VoiceHoldButton'

export interface IdeaComposerProps {
  ctx: DshClientContext
  t: TranslateFn
  value: string
  placeholder: string
  submitLabel: string
  submittingLabel: string
  submitting: boolean
  speechAvailable: boolean
  autoFocus?: boolean
  onChange: (next: string) => void
  onSubmit: () => void
}

const MIN_TEXTAREA_HEIGHT = 60
const MAX_TEXTAREA_HEIGHT = 200

export function IdeaComposer({
  ctx,
  t,
  value,
  placeholder,
  submitLabel,
  submittingLabel,
  submitting,
  speechAvailable,
  autoFocus = false,
  onChange,
  onSubmit,
}: IdeaComposerProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)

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
    <form className="dsh-app-center-composer" onSubmit={handleFormSubmit}>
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
          if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
            e.preventDefault()
            if (canSubmit) onSubmit()
          }
        }}
      />

      <div className="dsh-app-center-composer-bar">
        <div className="dsh-app-center-composer-left">
          <VoiceHoldButton
            ctx={ctx}
            t={t}
            speechAvailable={speechAvailable}
            disabled={submitting}
            onTranscript={handleVoiceTranscript}
          />
          <span className="dsh-app-center-composer-kbd dsh-app-center-num" aria-hidden="true">
            ⌘↵
          </span>
        </div>

        <button
          type="submit"
          className="dsh-app-center-composer-submit"
          disabled={!canSubmit}
          aria-busy={submitting || undefined}
        >
          {submitting ? <QuietSpinner size={13} /> : <ArrowUpIcon size={14} />}
          <span>{submitting ? submittingLabel : submitLabel}</span>
        </button>
      </div>
    </form>
  )
}
