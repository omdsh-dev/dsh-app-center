/**
 * ONE Unified Global ChatComposer (`ChatComposer.tsx`):
 * - Modeled directly on the DSH Native Composer aesthetic + `/uiux-design` tokens.
 * - Powers `AgentOutputView`, `CompactChatDock`, `HomeHub`, and any DSH APP through one
 *   single consistent implementation across 3 variants:
 *     * `'default'`      — rounded 16px DSH native card
 *     * `'hero'`         — spacious HomeHub omnibox card with identical unified controls
 *     * `'compact-rect'` — sleek 44px floating capsule bar (zero outer shadow halo)
 * - CRITICAL UX guarantees:
 *     * NEVER disables `<textarea>` while `isRunning` is true! Users always type freely.
 *     * Steer (插话, `Enter`) & Queue (排队, `⌘Enter`/`Ctrl+Enter`) while `isRunning` is true.
 *     * Unified grouped `ComposerTriggerPopover` (`#`, `@`, `/`), Context Chips,
 *       `ModelSelectorPopover`, monochrome `VoiceButton`, and inline `queuedCount` pill.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  ComposerTriggerPopover,
  useComposerTriggers,
} from './ComposerTriggers'
import {
  ArrowUpIcon,
  CloseIcon,
  FileTextIcon,
  ImageIcon,
  PlusIcon,
  QuietSpinner,
  StopIcon,
} from './icons'
import { ModelSelectorPopover } from './ModelSelectorPopover'
import type {
  ChatComposerSendMode,
  ComposerTriggerConfig,
  ContextChipItem,
  DuiLocale,
  DuiModelCatalogPayload,
  DuiModelSelection,
} from './types'
import { VoiceButton, type VoiceButtonProps } from './VoiceButton'

export interface ChatComposerProps {
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  placeholder?: string
  autoFocus?: boolean
  disabled?: boolean
  submitting?: boolean
  stopping?: boolean
  maxInputHeight?: number
  minRows?: number
  variant?: 'default' | 'hero' | 'compact-rect'
  isRunning?: boolean
  queuedCount?: number
  onSend: (text: string, mode?: ChatComposerSendMode) => void | Promise<void>
  onStop?: () => void
  /** Enable Steer (`Enter`) & Queue (`⌘Enter` / pill) controls while `isRunning`. Default: `true`. */
  supportSteerQueue?: boolean
  contextChips?: ContextChipItem[]
  onRemoveContextChip?: (id: string) => void
  onAddContextChip?: (chip: ContextChipItem) => void
  triggers?: ComposerTriggerConfig[]
  triggerPlacement?: 'above' | 'below'
  showAddButton?: boolean
  addButtonLabel?: string
  onAddClick?: () => void
  leading?: React.ReactNode
  leftSlot?: React.ReactNode
  trailingExtra?: React.ReactNode
  footerLeft?: React.ReactNode
  footerRight?: React.ReactNode
  showVoice?: boolean
  voiceProps?: Partial<Omit<VoiceButtonProps, 'onTranscript'>>
  showModelSelector?: boolean
  model?: DuiModelSelection | null
  modelCatalog?: DuiModelCatalogPayload | null
  loadModelCatalog?: () => Promise<DuiModelCatalogPayload | null>
  onModelChange?: (next: DuiModelSelection) => void | Promise<void>
  modelDisabled?: boolean
  error?: string | null
  locale?: DuiLocale
  className?: string
  /** Optional extra class applied to the inner `<form>` shell (e.g. `dui-dock-shell`). */
  formClassName?: string
  /** Optional ref forwarded to the underlying `<textarea>` for programmatic focus. */
  inputRef?: React.Ref<HTMLTextAreaElement>
}

export interface ChatComposerActionState {
  primaryAction: 'stop' | 'steer' | 'send'
  enterMode: ChatComposerSendMode
  canSend: boolean
  showQueueButton: boolean
  showSecondaryStop: boolean
}

/**
 * Pure state machine resolving primary/secondary composer action controls.
 * Guarantees typing & steer/queue remain available whenever `isRunning` is true.
 */
export function resolveChatComposerActionState(opts: {
  isRunning: boolean
  hasText: boolean
  supportSteerQueue: boolean
  hasOnStop: boolean
  disabled: boolean
  submitting: boolean
}): ChatComposerActionState {
  const { isRunning, hasText, supportSteerQueue, hasOnStop, disabled, submitting } = opts
  const canSend = !disabled && !submitting && hasText

  if (isRunning && !hasText && hasOnStop) {
    return {
      primaryAction: 'stop',
      enterMode: supportSteerQueue ? 'steer' : 'send',
      canSend: false,
      showQueueButton: false,
      showSecondaryStop: false,
    }
  }

  if (isRunning && hasText && supportSteerQueue) {
    return {
      primaryAction: 'steer',
      enterMode: 'steer',
      canSend,
      showQueueButton: true,
      showSecondaryStop: hasOnStop,
    }
  }

  return {
    primaryAction: 'send',
    enterMode: isRunning && supportSteerQueue ? 'steer' : 'send',
    canSend,
    showQueueButton: false,
    showSecondaryStop: Boolean(isRunning && hasText && hasOnStop),
  }
}

const LINE_HEIGHT_PX = 20

function resolveMinTextareaHeight(
  variant: 'default' | 'hero' | 'compact-rect',
  minRows?: number,
): number {
  if (typeof minRows === 'number' && Number.isFinite(minRows) && minRows >= 1) {
    const pad = variant === 'compact-rect' ? 6 : 16
    return Math.max(26, Math.round(minRows * LINE_HEIGHT_PX + pad))
  }
  if (variant === 'compact-rect') return 22
  if (variant === 'hero') return 54
  return 36
}

export function ChatComposer({
  value,
  defaultValue = '',
  onChange,
  placeholder,
  autoFocus = false,
  disabled = false,
  submitting = false,
  stopping = false,
  maxInputHeight,
  minRows,
  variant = 'default',
  isRunning = false,
  queuedCount = 0,
  onSend,
  onStop,
  supportSteerQueue = true,
  contextChips,
  onRemoveContextChip,
  onAddContextChip,
  triggers,
  triggerPlacement = 'above',
  showAddButton,
  addButtonLabel,
  onAddClick,
  leading,
  leftSlot,
  trailingExtra,
  footerLeft,
  footerRight,
  showVoice = true,
  voiceProps,
  showModelSelector = false,
  model,
  modelCatalog,
  loadModelCatalog,
  onModelChange,
  modelDisabled = false,
  error = null,
  locale = 'zh',
  className,
  formClassName,
  inputRef,
}: ChatComposerProps) {
  const [internalValue, setInternalValue] = useState(defaultValue)
  const isControlled = value !== undefined
  const text = isControlled ? value : internalValue
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)
  const cardRef = useRef<HTMLFormElement | null>(null)

  const setTextareaEl = useCallback(
    (el: HTMLTextAreaElement | null) => {
      textareaRef.current = el
      if (typeof inputRef === 'function') {
        inputRef(el)
      } else if (inputRef && 'current' in inputRef) {
        ;(inputRef as React.MutableRefObject<HTMLTextAreaElement | null>).current = el
      }
    },
    [inputRef],
  )

  const isCompactRect = variant === 'compact-rect'
  const isHero = variant === 'hero'
  const minTextareaH = resolveMinTextareaHeight(variant, minRows)
  const resolvedMaxH = maxInputHeight ?? (isCompactRect ? 128 : isHero ? 200 : 160)
  const resolvedRows = minRows ?? (isHero ? 2 : 1)

  const setText = useCallback(
    (next: string) => {
      if (!isControlled) setInternalValue(next)
      onChange?.(next)
    },
    [isControlled, onChange],
  )

  // Triggers remain active while `isRunning` so users can compose steer/queue messages freely.
  // Keep `compact-rect` + `below` in-flow so 44px floating capsules auto-grow via ResizeObserver.
  const triggerCtrl = useComposerTriggers({
    value: text,
    onChange: setText,
    textareaRef,
    anchorRef: cardRef,
    portal: !(isCompactRect && triggerPlacement === 'below'),
    triggers,
    disabled,
    placement: triggerPlacement,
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
    if (text.length === 0) {
      el.style.height = `${minTextareaH}px`
      el.style.overflowY = 'hidden'
      return
    }
    el.style.height = 'auto'
    const rawScrollH = el.scrollHeight
    const nextH = Math.min(resolvedMaxH, Math.max(minTextareaH, rawScrollH))
    el.style.height = `${nextH}px`
    el.style.overflowY = rawScrollH > resolvedMaxH ? 'auto' : 'hidden'
  }, [text, resolvedMaxH, minTextareaH])

  const trimmed = text.trim()
  const hasText = trimmed.length > 0

  const actionState = useMemo(
    () =>
      resolveChatComposerActionState({
        isRunning,
        hasText,
        supportSteerQueue,
        hasOnStop: Boolean(onStop),
        disabled,
        submitting,
      }),
    [isRunning, hasText, supportSteerQueue, onStop, disabled, submitting],
  )

  const sendWithMode = useCallback(
    (mode: ChatComposerSendMode) => {
      if (!actionState.canSend) return
      const payload = text.trim()
      if (!payload) return
      if (!isControlled) setInternalValue('')
      void onSend(payload, mode)
    },
    [actionState.canSend, isControlled, onSend, text],
  )

  const handleFormSubmit = (e?: React.FormEvent) => {
    e?.preventDefault()
    if (!actionState.canSend) return
    sendWithMode(actionState.enterMode)
  }

  const handleVoiceTranscript = useCallback(
    (transcript: string) => {
      const clean = transcript.trim()
      if (!clean) return
      const cur = text.trim()
      setText(cur ? `${cur} ${clean}` : clean)
      textareaRef.current?.focus()
    },
    [setText, text],
  )

  const shouldShowAdd = showAddButton ?? Boolean(onAddClick)
  const resolvedAddLabel =
    addButtonLabel || (locale === 'en' ? 'Add context or attachment' : '添加内容')
  const resolvedPlaceholder =
    placeholder ||
    (isRunning && supportSteerQueue
      ? locale === 'en'
        ? 'Type to steer (Enter) or queue (⌘Enter)…'
        : '输入内容插话（Enter）或排队（⌘Enter）…'
      : locale === 'en'
        ? 'Ask anything… (Enter to send)'
        : '输入问题…（Enter 发送，Shift+Enter 换行）')

  const modelPlacement: 'above' | 'below' = triggerPlacement === 'below' ? 'below' : 'above'

  const renderQueuedPill = () => {
    if (!queuedCount || queuedCount <= 0) return null
    return (
      <span className="dui-composer-queued-pill dui-num" role="status" aria-live="polite">
        {locale === 'en' ? `${queuedCount} queued` : `已排队 ${queuedCount} 条`}
      </span>
    )
  }

  const renderAddButton = () => {
    if (!shouldShowAdd) return null
    return (
      <button
        type="button"
        className="dui-composer-add-btn"
        disabled={disabled || !onAddClick}
        aria-label={resolvedAddLabel}
        title={resolvedAddLabel}
        onClick={onAddClick}
      >
        <PlusIcon size={15} />
      </button>
    )
  }

  const renderActionButtons = () => (
    <div className="dui-composer-actions">
      {actionState.showQueueButton && (
        <button
          type="button"
          className="dui-composer-queue-btn"
          data-action="queue"
          disabled={!actionState.canSend}
          aria-label={locale === 'en' ? 'Queue message' : '排队发送'}
          title={locale === 'en' ? 'Queue message (⌘Enter)' : '排队发送 (⌘Enter)'}
          onClick={() => sendWithMode('queue')}
        >
          {locale === 'en' ? 'Queue' : '排队'}
        </button>
      )}

      {actionState.showSecondaryStop && onStop && (
        <button
          type="button"
          className="dui-composer-stop-secondary"
          data-action="stop-secondary"
          disabled={stopping}
          aria-label={locale === 'en' ? 'Stop' : '停止生成'}
          title={locale === 'en' ? 'Stop' : '停止生成'}
          onClick={onStop}
        >
          {stopping ? <QuietSpinner size={12} /> : <StopIcon size={10} />}
        </button>
      )}

      {actionState.primaryAction === 'stop' && onStop ? (
        <button
          type="button"
          className="dui-composer-send dui-composer-send-stop"
          data-action="stop"
          disabled={stopping}
          aria-label={locale === 'en' ? 'Stop' : '停止生成'}
          title={locale === 'en' ? 'Stop' : '停止生成'}
          onClick={onStop}
        >
          {stopping ? <QuietSpinner size={13} /> : <StopIcon size={11} />}
        </button>
      ) : actionState.primaryAction === 'steer' ? (
        <button
          type="submit"
          className={
            isCompactRect
              ? 'dui-composer-send dui-composer-send-steer'
              : 'dui-composer-send dui-composer-send-steer dui-composer-send-steer-pill'
          }
          data-action="steer"
          data-mode="steer"
          disabled={!actionState.canSend}
          aria-busy={submitting || undefined}
          aria-label={locale === 'en' ? 'Steer send' : '插话发送'}
          title={locale === 'en' ? 'Steer send (Enter)' : '插话发送 (Enter)'}
        >
          {!isCompactRect && (
            <span className="dui-composer-steer-label">
              {locale === 'en' ? 'Steer' : '插话'}
            </span>
          )}
          {submitting ? <QuietSpinner size={13} /> : <ArrowUpIcon size={isCompactRect ? 14 : 15} />}
        </button>
      ) : (
        <button
          type="submit"
          className="dui-composer-send"
          data-action="send"
          data-mode="send"
          disabled={!actionState.canSend}
          aria-busy={submitting || undefined}
          aria-label={locale === 'en' ? 'Send' : '发送'}
          title={locale === 'en' ? 'Send (Enter)' : '发送 (Enter)'}
        >
          {submitting ? <QuietSpinner size={13} /> : <ArrowUpIcon size={isCompactRect ? 14 : 15} />}
        </button>
      )}
    </div>
  )

  const renderTextarea = () => (
    <textarea
      ref={setTextareaEl}
      rows={resolvedRows}
      className={isCompactRect ? 'dui-composer-textarea dui-dock-textarea' : 'dui-composer-textarea'}
      value={text}
      disabled={disabled}
      placeholder={resolvedPlaceholder}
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
        if (e.key === 'Enter' && (e.metaKey || e.ctrlKey) && isRunning && supportSteerQueue) {
          e.preventDefault()
          if (actionState.canSend) sendWithMode('queue')
          return
        }
        if (e.key === 'Enter' && !e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey) {
          e.preventDefault()
          if (actionState.canSend) sendWithMode(actionState.enterMode)
        }
      }}
    />
  )

  const renderContextChips = () => {
    if (!contextChips || contextChips.length === 0) return null
    return (
      <div
        className={isCompactRect ? 'dui-context-bar dui-context-bar-compact' : 'dui-context-bar'}
        role="list"
        aria-label={locale === 'en' ? 'Attached context' : '上下文引用'}
      >
        {contextChips.map((chip) => (
          <span
            key={chip.id}
            className="dui-context-chip"
            data-kind={chip.kind || 'text'}
            role="listitem"
            title={chip.preview || chip.label}
          >
            {chip.imageUrl ? (
              <img className="dui-context-chip-thumb" src={chip.imageUrl} alt="" />
            ) : chip.kind === 'image' || chip.kind === 'region' ? (
              <ImageIcon size={12} className="dui-context-chip-icon" />
            ) : (
              <FileTextIcon size={12} className="dui-context-chip-icon" />
            )}
            <span className="dui-context-chip-label">{chip.label}</span>
            {chip.meta && <span className="dui-context-chip-meta dui-num">{chip.meta}</span>}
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
    )
  }

  const hasSeparateFooter = isCompactRect
    ? Boolean(showModelSelector || leftSlot || footerLeft || footerRight)
    : Boolean(footerRight)

  return (
    <div
      className={['dui-root', 'dui-composer', className || ''].filter(Boolean).join(' ')}
      data-variant={variant}
      data-running={isRunning ? 'true' : undefined}
    >
      {triggerPlacement === 'above' && (
        <ComposerTriggerPopover {...triggerCtrl.popoverProps} />
      )}

      <form
        ref={cardRef}
        className={['dui-composer-card', formClassName || ''].filter(Boolean).join(' ')}
        data-composer-card=""
        onSubmit={handleFormSubmit}
      >
        {renderContextChips()}

        {isCompactRect ? (
          <div className="dui-dock-input-row">
            {leading && <div className="dui-dock-leading">{leading}</div>}
            {renderAddButton()}
            {renderTextarea()}
            <div className="dui-dock-trailing">
              {renderQueuedPill()}
              {showVoice && (
                <VoiceButton
                  compact
                  iconOnly
                  locale={locale}
                  disabled={disabled}
                  {...voiceProps}
                  onTranscript={handleVoiceTranscript}
                />
              )}
              {renderActionButtons()}
              {trailingExtra}
            </div>
          </div>
        ) : (
          <>
            <div className="dui-composer-scroll">
              {leading && <div className="dui-composer-leading">{leading}</div>}
              {renderTextarea()}
            </div>

            <div className="dui-composer-row">
              <div className="dui-composer-tools">
                {renderAddButton()}
                {leftSlot}
                {!hasSeparateFooter && footerLeft}
                {renderQueuedPill()}
              </div>

              <div className="dui-composer-trailing">
                {showModelSelector && (
                  <ModelSelectorPopover
                    compact
                    placement={modelPlacement}
                    value={model}
                    catalog={modelCatalog}
                    loadCatalog={loadModelCatalog}
                    onChange={onModelChange}
                    disabled={disabled || modelDisabled}
                    locale={locale}
                  />
                )}
                {trailingExtra}
                {showVoice && (
                  <VoiceButton
                    compact
                    iconOnly
                    locale={locale}
                    disabled={disabled}
                    {...voiceProps}
                    onTranscript={handleVoiceTranscript}
                  />
                )}
                {renderActionButtons()}
              </div>
            </div>
          </>
        )}

        {hasSeparateFooter && (
          <div className="dui-dock-footer dui-composer-footer">
            <div className="dui-dock-footer-left">
              {isCompactRect && leftSlot}
              {footerLeft}
            </div>
            <div className="dui-dock-footer-right">
              {isCompactRect && showModelSelector && (
                <ModelSelectorPopover
                  compact
                  placement={modelPlacement}
                  value={model}
                  catalog={modelCatalog}
                  loadCatalog={loadModelCatalog}
                  onChange={onModelChange}
                  disabled={disabled || modelDisabled}
                  locale={locale}
                />
              )}
              {footerRight}
            </div>
          </div>
        )}

        {error && (
          <p className="dui-dock-error dui-composer-error" role="alert">
            {error}
          </p>
        )}
      </form>

      {triggerPlacement === 'below' && (
        <ComposerTriggerPopover {...triggerCtrl.popoverProps} />
      )}
    </div>
  )
}
