/**
 * Shared Spotlight-grade Universal Input Component (`QuickInputBox.tsx`).
 *
 * Used inside the Global Hotkeys Composer ("按下快捷键时做什么？", "一句话让 AI 修改方案")
 * and exported so standalone Spotlight runner or other surfaces can share the exact same
 * universal input ergonomics & visual grammar:
 * - Auto-resizing textarea (single-to-multi-line, zero manual resize handle)
 * - `Enter` (optional) and `⌘+Enter` / `Ctrl+Enter` submit shortcuts
 * - Built-in hybrid voice hold/tap input (`VoiceHoldButton`)
 * - Selectable 6 Universal Pre-Input Source chips (`prompt`, `screenshot-screen`,
 *   `screenshot-region`, `clipboard`, `selection`, `voice`) — multi-select or leave empty
 *   for AI to auto-detect
 * - Optional quick inspiration chips row
 */
import React, { useEffect, useRef } from 'react'
import {
  ClipboardIcon,
  CropIcon,
  MessageSquareIcon,
  MicIcon,
  MonitorIcon,
  TextSelectIcon,
} from './icons'
import { formatText } from './locale'
import {
  ALL_HOTKEY_INPUT_SOURCES,
  type HotkeyInputSource,
  type SpeechBridge,
  type TranslateFn,
} from './types'
import { VoiceHoldButton } from './VoiceHoldButton'

export interface HotkeyInputSourceDescriptor {
  id: HotkeyInputSource
  labelKey:
    | 'hotkeysInput_prompt'
    | 'hotkeysInput_screenshotScreen'
    | 'hotkeysInput_screenshotRegion'
    | 'hotkeysInput_clipboard'
    | 'hotkeysInput_selection'
    | 'hotkeysInput_voice'
  hintKey:
    | 'hotkeysInputHint_prompt'
    | 'hotkeysInputHint_screenshotScreen'
    | 'hotkeysInputHint_screenshotRegion'
    | 'hotkeysInputHint_clipboard'
    | 'hotkeysInputHint_selection'
    | 'hotkeysInputHint_voice'
}

export const HOTKEY_INPUT_SOURCE_META: readonly HotkeyInputSourceDescriptor[] = [
  { id: 'prompt', labelKey: 'hotkeysInput_prompt', hintKey: 'hotkeysInputHint_prompt' },
  {
    id: 'screenshot-screen',
    labelKey: 'hotkeysInput_screenshotScreen',
    hintKey: 'hotkeysInputHint_screenshotScreen',
  },
  {
    id: 'screenshot-region',
    labelKey: 'hotkeysInput_screenshotRegion',
    hintKey: 'hotkeysInputHint_screenshotRegion',
  },
  { id: 'clipboard', labelKey: 'hotkeysInput_clipboard', hintKey: 'hotkeysInputHint_clipboard' },
  { id: 'selection', labelKey: 'hotkeysInput_selection', hintKey: 'hotkeysInputHint_selection' },
  { id: 'voice', labelKey: 'hotkeysInput_voice', hintKey: 'hotkeysInputHint_voice' },
] as const

export function getHotkeyInputDescriptor(
  source: HotkeyInputSource,
): HotkeyInputSourceDescriptor {
  return (
    HOTKEY_INPUT_SOURCE_META.find((item) => item.id === source) ?? HOTKEY_INPUT_SOURCE_META[0]
  )
}

export function renderHotkeyInputIcon(source: HotkeyInputSource, size = 12): React.ReactNode {
  switch (source) {
    case 'prompt':
      return <MessageSquareIcon size={size} />
    case 'screenshot-screen':
      return <MonitorIcon size={size} />
    case 'screenshot-region':
      return <CropIcon size={size} />
    case 'clipboard':
      return <ClipboardIcon size={size} />
    case 'selection':
      return <TextSelectIcon size={size} />
    case 'voice':
      return <MicIcon size={size} />
  }
}

export interface QuickInputBoxProps {
  t: TranslateFn
  id?: string
  value: string
  onChange: (next: string) => void
  placeholder?: string
  disabled?: boolean
  autoFocus?: boolean
  compact?: boolean
  /** When true, pressing Enter without Shift triggers onSubmit; Cmd/Ctrl+Enter always submits. */
  submitOnEnter?: boolean
  onSubmit?: () => void
  /** Optional selected pre-input sources (multi-select). Omit `onToggleInput` to hide source chips. */
  selectedInputs?: readonly HotkeyInputSource[]
  onToggleInput?: (source: HotkeyInputSource) => void
  showInputSources?: boolean
  /** Optional quick inspiration chip texts. Clicking fills the prompt cleanly. */
  inspirations?: readonly string[]
  inspirationsLabel?: string
  onSelectInspiration?: (text: string) => void
  /** Optional voice bridge for built-in voice hold/tap input. */
  speechBridge?: SpeechBridge
  speechAvailable?: boolean
  transcribeAudioOverride?: (wavBase64: string) => Promise<string>
  /** Optional right-side action node inside the input box bottom toolbar. */
  trailingAction?: React.ReactNode
}

export function QuickInputBox({
  t,
  id,
  value,
  onChange,
  placeholder,
  disabled = false,
  autoFocus = false,
  compact = false,
  submitOnEnter = false,
  onSubmit,
  selectedInputs = [],
  onToggleInput,
  showInputSources = false,
  inspirations = [],
  inspirationsLabel,
  onSelectInspiration,
  speechBridge,
  speechAvailable = false,
  transcribeAudioOverride,
  trailingAction,
}: QuickInputBoxProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)

  // Auto-resize textarea height smoothly without manual resize grip
  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    const minHeight = compact ? 38 : 64
    const maxHeight = compact ? 110 : 148
    const next = Math.max(minHeight, Math.min(maxHeight, el.scrollHeight))
    el.style.height = `${next}px`
  }, [value, compact])

  useEffect(() => {
    if (!autoFocus) return
    const timer = window.setTimeout(() => {
      textareaRef.current?.focus()
    }, 30)
    return () => window.clearTimeout(timer)
  }, [autoFocus])

  const selectedSet = new Set(selectedInputs)
  const showVoice = Boolean(speechBridge || transcribeAudioOverride)

  const handleVoiceTranscript = (transcript: string) => {
    const clean = transcript.trim()
    if (!clean) return
    const current = value.trim()
    const next = current ? `${current} ${clean}` : clean
    onChange(next)
    textareaRef.current?.focus()
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.nativeEvent.isComposing) return
    if (event.key === 'Enter') {
      if (event.metaKey || event.ctrlKey || (submitOnEnter && !event.shiftKey)) {
        if (onSubmit) {
          event.preventDefault()
          onSubmit()
        }
      }
    }
  }

  const handleInspirationClick = (text: string) => {
    if (onSelectInspiration) {
      onSelectInspiration(text)
    } else {
      onChange(text)
    }
    textareaRef.current?.focus()
  }

  return (
    <div
      className={
        compact
          ? 'dsh-app-center-quick-input dsh-app-center-quick-input-compact'
          : 'dsh-app-center-quick-input'
      }
    >
      <div className="dsh-app-center-quick-input-box" data-disabled={disabled ? 'true' : undefined}>
        <textarea
          ref={textareaRef}
          id={id}
          className="dsh-app-center-quick-input-textarea"
          rows={compact ? 1 : 2}
          placeholder={placeholder}
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
        />

        {(showVoice || trailingAction) && (
          <div className="dsh-app-center-quick-input-bar">
            <div className="dsh-app-center-quick-input-bar-left">
              {showVoice && (
                <VoiceHoldButton
                  speechBridge={speechBridge}
                  speechAvailable={speechAvailable}
                  transcribeAudioOverride={transcribeAudioOverride}
                  t={t}
                  compact
                  mode="hybrid"
                  disabled={disabled}
                  onTranscript={handleVoiceTranscript}
                />
              )}
            </div>
            {trailingAction && (
              <div className="dsh-app-center-quick-input-bar-right">{trailingAction}</div>
            )}
          </div>
        )}
      </div>

      {showInputSources && onToggleInput && (
        <div className="dsh-app-center-input-sources">
          <div className="dsh-app-center-input-sources-head">
            <span className="dsh-app-center-input-sources-label">
              {t('hotkeysComposerInputsLabel')}
            </span>
            <span className="dsh-app-center-input-sources-hint dsh-app-center-num">
              {selectedInputs.length === 0
                ? t('hotkeysComposerInputsAutoHint')
                : formatText(t, 'hotkeysComposerInputsSelectedCount', {
                    count: selectedInputs.length,
                  })}
            </span>
          </div>
          <div className="dsh-app-center-input-source-chips" role="group" aria-label={t('hotkeysComposerInputsLabel')}>
            {ALL_HOTKEY_INPUT_SOURCES.map((source) => {
              const desc = getHotkeyInputDescriptor(source)
              const active = selectedSet.has(source)
              return (
                <button
                  key={source}
                  type="button"
                  className="dsh-app-center-source-chip"
                  aria-pressed={active}
                  data-active={active ? 'true' : undefined}
                  disabled={disabled}
                  title={t(desc.hintKey)}
                  onClick={() => onToggleInput(source)}
                >
                  {renderHotkeyInputIcon(source, 12)}
                  <span>{t(desc.labelKey)}</span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {inspirations.length > 0 && (
        <div className="dsh-app-center-composer-examples">
          {inspirationsLabel && (
            <span className="dsh-app-center-composer-examples-label">{inspirationsLabel}</span>
          )}
          <div className="dsh-app-center-chip-row">
            {inspirations.map((example) => (
              <button
                key={example}
                type="button"
                className="dsh-app-center-example-chip"
                disabled={disabled}
                onClick={() => handleInspirationClick(example)}
              >
                {example}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
