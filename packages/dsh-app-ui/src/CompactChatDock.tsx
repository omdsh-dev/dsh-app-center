/**
 * Unified Compact Chat Dock (`CompactChatDock.tsx`):
 * - Powered directly by the global `ChatComposer` + expandable compact response/confirmation card.
 * - Reused identically by `QuickEditOverlay`, 「随记」All-in-One Floating Capsule (`floating.tsx`),
 *   and compact inline docks while remaining 100% backward-compatible with `onSubmit` & `variant="compact-rect"`.
 */
import React from 'react'
import { ChatComposer } from './ChatComposer'
import {
  AlertCircleIcon,
  CheckIcon,
  CloseIcon,
  QuietSpinner,
} from './icons'
import { MarkdownRich, type ImageUrlResolver } from './MarkdownRich'
import type {
  ChatComposerSendMode,
  CitationTarget,
  ComposerTriggerConfig,
  ContextChipItem,
  DuiLocale,
  DuiModelCatalogPayload,
  DuiModelSelection,
  VisualBlockPayload,
} from './types'
import type { VoiceButtonProps } from './VoiceButton'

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
  onSubmit?: (text: string, mode?: ChatComposerSendMode) => void | Promise<void>
  onSend?: (text: string, mode?: ChatComposerSendMode) => void | Promise<void>
  onStop?: () => void
  placeholder?: string
  isRunning?: boolean
  queuedCount?: number
  supportSteerQueue?: boolean
  submitting?: boolean
  stopping?: boolean
  disabled?: boolean
  autoFocus?: boolean
  maxInputHeight?: number
  minRows?: number
  showVoice?: boolean
  voiceProps?: Partial<Omit<VoiceButtonProps, 'onTranscript'>>
  showModelSelector?: boolean
  model?: DuiModelSelection | null
  modelCatalog?: DuiModelCatalogPayload | null
  loadModelCatalog?: () => Promise<DuiModelCatalogPayload | null>
  onModelChange?: (next: DuiModelSelection) => void | Promise<void>
  modelDisabled?: boolean
  showAddButton?: boolean
  addButtonLabel?: string
  onAddClick?: () => void
  leading?: React.ReactNode
  leftSlot?: React.ReactNode
  trailingExtra?: React.ReactNode
  footerLeft?: React.ReactNode
  footerRight?: React.ReactNode
  contextChips?: ContextChipItem[]
  onRemoveContextChip?: (id: string) => void
  onAddContextChip?: (chip: ContextChipItem) => void
  triggers?: ComposerTriggerConfig[]
  triggerPlacement?: 'above' | 'below'
  variant?: 'default' | 'hero' | 'compact-rect'
  error?: string | null
  response?: CompactDockResponse | null
  responsePlacement?: 'above' | 'below'
  elevated?: boolean
  locale?: DuiLocale
  className?: string
  onCitationClick?: (citation: CitationTarget) => void
  renderMath?: (latex: string, displayMode: boolean) => React.ReactNode
  renderVisualBlock?: (payload: VisualBlockPayload, index: number) => React.ReactNode
  resolveImageUrl?: ImageUrlResolver
}

const DEFAULT_MAX_TEXTAREA_H = 128

export function CompactChatDock({
  value,
  defaultValue = '',
  onChange,
  onSubmit,
  onSend,
  onStop,
  placeholder,
  isRunning = false,
  queuedCount = 0,
  supportSteerQueue = true,
  submitting = false,
  stopping = false,
  disabled = false,
  autoFocus = false,
  maxInputHeight = DEFAULT_MAX_TEXTAREA_H,
  minRows,
  showVoice = true,
  voiceProps,
  showModelSelector = false,
  model,
  modelCatalog,
  loadModelCatalog,
  onModelChange,
  modelDisabled = false,
  showAddButton,
  addButtonLabel,
  onAddClick,
  leading,
  leftSlot,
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
  resolveImageUrl,
}: CompactChatDockProps) {
  const isCompactRect = variant === 'compact-rect'
  const resolvedTriggerPlacement =
    triggerPlacement ?? (responsePlacement === 'above' ? 'above' : 'below')

  const handleComposerSend = (text: string, mode?: ChatComposerSendMode) => {
    const handler = onSend ?? onSubmit
    return handler?.(text, mode)
  }

  const hasResponse = Boolean(response && response.status !== 'idle')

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
                  resolveImageUrl={resolveImageUrl}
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
        <ChatComposer
          value={value}
          defaultValue={defaultValue}
          onChange={onChange}
          onSend={handleComposerSend}
          onStop={onStop}
          placeholder={
            placeholder ||
            (locale === 'en'
              ? 'Type a message or tap voice…'
              : '输入想法，或点按/按住麦克风说话…')
          }
          isRunning={isRunning}
          queuedCount={queuedCount}
          supportSteerQueue={supportSteerQueue}
          submitting={submitting}
          stopping={stopping}
          disabled={disabled}
          autoFocus={autoFocus}
          maxInputHeight={maxInputHeight}
          minRows={minRows}
          variant={variant}
          showVoice={showVoice}
          voiceProps={voiceProps}
          showModelSelector={showModelSelector}
          model={model}
          modelCatalog={modelCatalog}
          loadModelCatalog={loadModelCatalog}
          onModelChange={onModelChange}
          modelDisabled={modelDisabled}
          showAddButton={showAddButton}
          addButtonLabel={addButtonLabel}
          onAddClick={onAddClick}
          leading={leading}
          leftSlot={leftSlot}
          trailingExtra={trailingExtra}
          footerLeft={footerLeft}
          footerRight={footerRight}
          contextChips={contextChips}
          onRemoveContextChip={onRemoveContextChip}
          onAddContextChip={onAddContextChip}
          triggers={triggers}
          triggerPlacement={resolvedTriggerPlacement}
          error={error}
          locale={locale}
          formClassName="dui-dock-shell"
        />
      </div>

      {responsePlacement === 'below' && responseCard}
    </div>
  )
}
