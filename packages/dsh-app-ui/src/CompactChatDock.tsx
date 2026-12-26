/**
 * Unified Compact Chat Dock (`CompactChatDock.tsx`):
 * - Ultra-clean compact input + click-or-hold `VoiceButton` (Helper mic + browser fallback)
 *   + circular Send/Stop action button + expandable compact response/confirmation card.
 * - Designed to be reused identically by BOTH `QuickEditOverlay` AND 「随记」All-in-One Floating Capsule!
 */
import React, { useEffect, useRef, useState } from 'react'
import {
  ComposerTriggerPopover,
  useComposerTriggers,
} from './ComposerTriggers'
import {
  AlertCircleIcon,
  ArrowUpIcon,
  CheckIcon,
  CloseIcon,
  FileTextIcon,
  ImageIcon,
  QuietSpinner,
  StopIcon,
} from './icons'
import { MarkdownRich } from './MarkdownRich'
import type {
  CitationTarget,
  ComposerTriggerConfig,
  ContextChipItem,
  DuiLocale,
  VisualBlockPayload,
} from './types'
import { VoiceButton, type VoiceButtonProps } from './VoiceButton'

export interface CompactDockAction {
  id: string
  label: string
  primary?: boolean
  danger?: boolean
  disabled?: boolean
  onClick: () => void
}

export interface CompactDockResponse {
  status: 'idle' | 'streaming' | 'done' | 'confirm' | 'error'
  title?: string
  text?: string
  detail?: string
  actions?: CompactDockAction[]
  onDismiss?: () => void
}

export interface CompactChatDockProps {
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  onSubmit: (text: string) => void | Promise<void>
  onStop?: () => void
  placeholder?: string
  isRunning?: boolean
  submitting?: boolean
  stopping?: boolean
  disabled?: boolean
  autoFocus?: boolean
  maxInputHeight?: number
  showVoice?: boolean
  voiceProps?: Partial<Omit<VoiceButtonProps, 'onTranscript'>>
  leading?: React.ReactNode
  trailingExtra?: React.ReactNode
  footerLeft?: React.ReactNode
  footerRight?: React.ReactNode
  contextChips?: ContextChipItem[]
  onRemoveContextChip?: (id: string) => void
  onAddContextChip?: (chip: ContextChipItem) => void
  triggers?: ComposerTriggerConfig[]
  triggerPlacement?: 'above' | 'below'
  variant?: 'default' | 'compact-rect'
  error?: string | null
  response?: CompactDockResponse | null
  responsePlacement?: 'above' | 'below'
  elevated?: boolean
  locale?: DuiLocale
  className?: string
  onCitationClick?: (citation: CitationTarget) => void
  renderMath?: (latex: string, displayMode: boolean) => React.ReactNode
  renderVisualBlock?: (payload: VisualBlockPayload, index: number) => React.ReactNode
}

const MIN_TEXTAREA_H = 34
const COMPACT_RECT_MIN_TEXTAREA_H = 26
const DEFAULT_MAX_TEXTAREA_H = 128

export function CompactChatDock({
  value,
  defaultValue = '',
  onChange,
  onSubmit,
  onStop,
  placeholder,
  isRunning = false,
  submitting = false,
  stopping = false,
  disabled = false,
  autoFocus = false,
  maxInputHeight = DEFAULT_MAX_TEXTAREA_H,
  showVoice = true,
  voiceProps,
  leading,
  trailingExtra,
  footerLeft,
  footerRight,
  contextChips,
  onRemoveContextChip,
  onAddContextChip,
  triggers,
  triggerPlacement,
  variant = 'default',
  error,
  response,
  responsePlacement = 'below',
  elevated = true,
  locale = 'zh',
  className,
  onCitationClick,
  renderMath,
  renderVisualBlock,
}: CompactChatDockProps) {
  const [internalValue, setInternalValue] = useState(defaultValue)
  const isControlled = value !== undefined
  const text = isControlled ? value : internalValue
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)
  const isCompactRect = variant === 'compact-rect'
  const minTextareaH = isCompactRect ? COMPACT_RECT_MIN_TEXTAREA_H : MIN_TEXTAREA_H
  const resolvedTriggerPlacement =
    triggerPlacement ?? (responsePlacement === 'above' ? 'above' : 'below')

  const setText = (next: string) => {
    if (!isControlled) setInternalValue(next)
    onChange?.(next)
  }

  const triggerCtrl = useComposerTriggers({
    value: text,
    onChange: setText,
    textareaRef,
    triggers,
    disabled: disabled || submitting,
    placement: resolvedTriggerPlacement,
    locale,
    onAddChip: onAddContextChip,
  })

  useEffect(() => {
    if (autoFocus) {
      textareaRef.current?.focus()
    }
  }, [autoFocus])

  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    const nextH = Math.min(maxInputHeight, Math.max(minTextareaH, el.scrollHeight))
    el.style.height = `${nextH}px`
  }, [text, maxInputHeight, minTextareaH])

  const trimmed = text.trim()
  const canSubmit = !disabled && !submitting && trimmed.length > 0

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault()
    if (!canSubmit) return
    void onSubmit(trimmed)
  }

  const handleVoiceTranscript = (transcript: string) => {
    const t = transcript.trim()
    if (!t) return
    const cur = text.trim()
    setText(cur ? `${cur} ${t}` : t)
    textareaRef.current?.focus()
  }

  const hasResponse = Boolean(response && response.status !== 'idle')
  const showFooter = Boolean(footerLeft || footerRight)

  const responseCard = (
    <div className="dui-collapse" data-open={hasResponse ? 'true' : undefined}>
      <div className="dui-collapse-body">
        {hasResponse && response && (
          <div
            className="dui-dock-response"
            data-status={response.status}
            data-placement={responsePlacement}
            role={response.status === 'error' ? 'alert' : 'status'}
          >
            <div className="dui-dock-response-head">
              <div className="dui-dock-response-title-row">
                {response.status === 'streaming' && <QuietSpinner size={12} />}
                {response.status === 'confirm' && (
                  <span className="dui-dock-status-icon" data-tone="success" aria-hidden="true">
                    <CheckIcon size={11} />
                  </span>
                )}
                {response.status === 'error' && (
                  <span className="dui-dock-status-icon" data-tone="danger" aria-hidden="true">
                    <AlertCircleIcon size={12} />
                  </span>
                )}
                <span className="dui-dock-response-title">
                  {response.title ||
                    (response.status === 'streaming'
                      ? locale === 'en'
                        ? 'Thinking…'
                        : '正在回复…'
                      : response.status === 'confirm'
                        ? locale === 'en'
                          ? 'Saved'
                          : '已完成'
                        : response.status === 'error'
                          ? locale === 'en'
                            ? 'Something went wrong'
                            : '执行失败'
                          : locale === 'en'
                            ? 'Reply'
                            : '回复')}
                </span>
              </div>
              {response.onDismiss && (
                <button
                  type="button"
                  className="dui-icon-btn dui-icon-btn-xs"
                  aria-label={locale === 'en' ? 'Dismiss' : '收起'}
                  onClick={response.onDismiss}
                >
                  <CloseIcon size={12} />
                </button>
              )}
            </div>

            {response.text && (
              <div className="dui-dock-response-body">
                <MarkdownRich
                  text={response.text}
                  locale={locale}
                  onCitationClick={onCitationClick}
                  renderMath={renderMath}
                  renderVisualBlock={renderVisualBlock}
                />
              </div>
            )}

            {response.detail && <p className="dui-dock-response-detail">{response.detail}</p>}

            {response.actions && response.actions.length > 0 && (
              <div className="dui-dock-response-actions">
                {response.actions.map((act) => (
                  <button
                    key={act.id}
                    type="button"
                    disabled={act.disabled}
                    className={
                      act.primary
                        ? 'dui-btn dui-btn-sm dui-btn-primary'
                        : act.danger
                          ? 'dui-btn dui-btn-sm dui-btn-danger'
                          : 'dui-btn dui-btn-sm dui-btn-subtle'
                    }
                    onClick={act.onClick}
                  >
                    {act.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )

  return (
    <div
      className={[
        'dui-root',
        'dui-compact-dock',
        elevated && !isCompactRect ? 'dui-compact-dock-elevated' : '',
        isCompactRect ? 'dui-compact-dock-rect' : '',
        className || '',
      ]
        .filter(Boolean)
        .join(' ')}
      data-variant={variant}
    >
      {responsePlacement === 'above' && responseCard}

      <div className="dui-dock-anchor">
        {resolvedTriggerPlacement === 'above' && (
          <ComposerTriggerPopover {...triggerCtrl.popoverProps} />
        )}

        <form className="dui-dock-shell" onSubmit={handleSubmit}>
        {contextChips && contextChips.length > 0 && (
          <div className="dui-context-bar dui-context-bar-compact" role="list" aria-label={locale === 'en' ? 'Attached context' : '已附加内容'}>
            {contextChips.map((chip) => (
              <span key={chip.id} className="dui-context-chip" role="listitem" title={chip.preview || chip.label}>
                {chip.imageUrl ? (
                  <img className="dui-context-chip-thumb" src={chip.imageUrl} alt="" />
                ) : chip.kind === 'image' || chip.kind === 'region' ? (
                  <ImageIcon size={12} className="dui-context-chip-icon" />
                ) : (
                  <FileTextIcon size={12} className="dui-context-chip-icon" />
                )}
                <span className="dui-context-chip-label">{chip.label}</span>
                {onRemoveContextChip && (
                  <button
                    type="button"
                    className="dui-context-chip-remove"
                    aria-label={`${locale === 'en' ? 'Remove' : '移除'} ${chip.label}`}
                    onClick={() => onRemoveContextChip(chip.id)}
                  >
                    <CloseIcon size={10} />
                  </button>
                )}
              </span>
            ))}
          </div>
        )}

        <div className="dui-dock-input-row">
          {leading && <div className="dui-dock-leading">{leading}</div>}

          <textarea
            ref={textareaRef}
            rows={1}
            className="dui-dock-textarea"
            value={text}
            disabled={disabled || submitting}
            placeholder={
              placeholder ||
              (locale === 'en'
                ? 'Type a message or tap voice…'
                : '输入想法，或点按/按住麦克风说话…')
            }
            onChange={(e) => {
              const nextVal = e.target.value
              setText(nextVal)
              triggerCtrl.syncCursor(nextVal, e.target.selectionStart ?? nextVal.length)
            }}
            onClick={(e) => {
              triggerCtrl.syncCursor(
                e.currentTarget.value,
                e.currentTarget.selectionStart ?? e.currentTarget.value.length,
              )
            }}
            onKeyUp={(e) => {
              if (
                e.key === 'ArrowLeft' ||
                e.key === 'ArrowRight' ||
                e.key === 'Home' ||
                e.key === 'End'
              ) {
                triggerCtrl.syncCursor(
                  e.currentTarget.value,
                  e.currentTarget.selectionStart ?? e.currentTarget.value.length,
                )
              }
            }}
            onCompositionStart={triggerCtrl.handleCompositionStart}
            onCompositionEnd={triggerCtrl.handleCompositionEnd}
            onKeyDown={(e) => {
              if (triggerCtrl.handleKeyDown(e)) return
              if (e.nativeEvent.isComposing) return
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                if (canSubmit) handleSubmit()
              }
            }}
          />

          <div className="dui-dock-trailing">
            {trailingExtra}

            {showVoice && (
              <VoiceButton
                compact
                locale={locale}
                disabled={disabled || submitting}
                {...voiceProps}
                onTranscript={handleVoiceTranscript}
              />
            )}

            {isRunning && canSubmit && onStop && (
              <button
                type="button"
                className="dui-composer-stop-secondary"
                disabled={stopping}
                aria-label={locale === 'en' ? 'Stop' : '停止'}
                title={locale === 'en' ? 'Stop' : '停止'}
                onClick={onStop}
              >
                {stopping ? <QuietSpinner size={12} /> : <StopIcon size={10} />}
              </button>
            )}

            {isRunning && !canSubmit && onStop ? (
              <button
                type="button"
                className="dui-composer-send dui-composer-send-stop"
                disabled={stopping}
                aria-label={locale === 'en' ? 'Stop' : '停止生成'}
                title={locale === 'en' ? 'Stop' : '停止生成'}
                onClick={onStop}
              >
                {stopping ? <QuietSpinner size={13} /> : <StopIcon size={11} />}
              </button>
            ) : (
              <button
                type="submit"
                className="dui-composer-send"
                disabled={!canSubmit}
                aria-busy={submitting || undefined}
                aria-label={locale === 'en' ? 'Send' : '发送'}
                title={locale === 'en' ? 'Send (Enter)' : '发送 (Enter)'}
              >
                {submitting ? <QuietSpinner size={13} /> : <ArrowUpIcon size={15} />}
              </button>
            )}
          </div>
        </div>

        {showFooter && (
          <div className="dui-dock-footer">
            <div className="dui-dock-footer-left">{footerLeft}</div>
            <div className="dui-dock-footer-right">{footerRight}</div>
          </div>
        )}

        {error && (
          <p className="dui-dock-error" role="alert">
            {error}
          </p>
        )}
        </form>

        {resolvedTriggerPlacement === 'below' && (
          <ComposerTriggerPopover {...triggerCtrl.popoverProps} />
        )}
      </div>

      {responsePlacement === 'below' && responseCard}
    </div>
  )
}
