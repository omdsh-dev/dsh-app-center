/**
 * Compact, Edge-Safe Quick Command Composer for the Floating Dynamic Island (`380×420`).
 *
 * Features:
 *   - Default target: new visible DSH main session (`delegateSession({ prompt, cwd, model, autoOpen: false })`)
 *   - Targeted session: follow-up `steer` (插话) or `queue` (排队) via `promptSession`
 *   - In-bounds upward Model Picker & Workspace (`cwd`) Picker — NEVER clips off-screen!
 *   - Zero-TCC Helper Voice input (`VoiceButton`), optional region screen capture & clipboard attach
 *   - Instant dispatch toast with 1-click 「前往 DSH」 jump
 */
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  ArrowUpIcon,
  CloseIcon,
  PlusIcon,
  QuietSpinner,
  UiSegmented,
  VoiceButton,
  defaultResolveImageUrl,
  type DuiModelSelection,
} from 'dsh-app-center-ui'
import {
  MAX_CLIPBOARD_ATTACHMENT_CHARS,
  MAX_COMPOSER_ATTACHMENTS,
  resolveComposerDispatch,
} from '../island-state'
import type {
  ComposerAttachment,
  ComposerDispatchMode,
  ComposerTarget,
  LiveSession,
  WorkspaceOption,
} from '../types'
import { ClipboardIcon, ExternalOpenIcon, ScreenCropIcon } from './Icons'
import { InBoundsModelPicker, InBoundsWorkspacePicker } from './InBoundsPickers'

export interface QuickComposerProps {
  target: ComposerTarget
  sessions: readonly LiveSession[]
  workspaces: readonly WorkspaceOption[]
  selectedWorkspace: string | null
  selectedModel: DuiModelSelection | null
  onWorkspaceChange: (nextPath: string) => void
  onModelChange: (next: DuiModelSelection) => void
  onTargetChange: (next: ComposerTarget) => void
  onDispatched?: (info: { sessionId: string; title: string; action: 'delegate' | 'prompt' }) => void
  autoFocus?: boolean
}

interface DispatchToast {
  id: number
  kind: 'success' | 'error'
  message: string
  sessionId?: string
}

let attCounter = 0
function nextAttId(): string {
  attCounter += 1
  return `att_${Date.now()}_${attCounter}`
}

function normalizeModelPayload(
  model: DuiModelSelection | null | undefined,
): DuiModelSelection | undefined {
  if (!model || typeof model !== 'object') return undefined
  const provider = typeof model.provider === 'string' ? model.provider.trim() : ''
  const modelId = typeof model.model === 'string' ? model.model.trim() : ''
  if (!provider || !modelId) return undefined
  const reasoningEffort =
    typeof model.reasoningEffort === 'string' && model.reasoningEffort.trim()
      ? model.reasoningEffort.trim()
      : undefined
  return {
    provider,
    model: modelId,
    ...(reasoningEffort ? { reasoningEffort } : {}),
  }
}

export function QuickComposer({
  target,
  sessions,
  workspaces,
  selectedWorkspace,
  selectedModel,
  onWorkspaceChange,
  onModelChange,
  onTargetChange,
  onDispatched,
  autoFocus = false,
}: QuickComposerProps) {
  const [text, setText] = useState('')
  const [attachments, setAttachments] = useState<ComposerAttachment[]>([])
  const [sending, setSending] = useState(false)
  const [capturing, setCapturing] = useState<'none' | 'screen' | 'clipboard'>('none')
  const [toast, setToast] = useState<DispatchToast | null>(null)
  const [openPicker, setOpenPicker] = useState<'none' | 'model' | 'workspace' | 'attach'>('none')
  const [attachMenuPos, setAttachMenuPos] = useState<{ bottom: number; right: number }>({
    bottom: 44,
    right: 8,
  })

  const textareaRef = useRef<HTMLTextAreaElement | null>(null)
  const attachBtnRef = useRef<HTMLButtonElement | null>(null)
  const toastTimerRef = useRef<number | null>(null)

  useEffect(() => {
    if (openPicker !== 'attach') return undefined
    const updatePos = () => {
      const rect = attachBtnRef.current?.getBoundingClientRect()
      const margin = 8
      if (!rect) {
        setAttachMenuPos({ bottom: 44, right: margin })
        return
      }
      const menuW = Math.min(164, window.innerWidth - margin * 2)
      const right = Math.max(margin, Math.min(window.innerWidth - rect.right, window.innerWidth - menuW - margin))
      const bottom = Math.max(margin, Math.round(window.innerHeight - rect.top + 6))
      setAttachMenuPos({ bottom, right: Math.round(right) })
    }
    updatePos()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        setOpenPicker('none')
      }
    }
    window.addEventListener('resize', updatePos)
    window.addEventListener('keydown', onKey, true)
    return () => {
      window.removeEventListener('resize', updatePos)
      window.removeEventListener('keydown', onKey, true)
    }
  }, [openPicker])

  const showToast = useCallback((next: Omit<DispatchToast, 'id'>) => {
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current)
    setToast({ ...next, id: Date.now() })
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null)
      toastTimerRef.current = null
    }, 5500)
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current)
    }
  }, [])

  useEffect(() => {
    if (autoFocus) {
      textareaRef.current?.focus()
    }
  }, [autoFocus])

  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(72, Math.max(30, el.scrollHeight))}px`
  }, [text])

  const handleCaptureScreen = useCallback(async () => {
    if (capturing !== 'none') return
    if (attachments.length >= MAX_COMPOSER_ATTACHMENTS) {
      showToast({ kind: 'error', message: `最多附带 ${MAX_COMPOSER_ATTACHMENTS} 项上下文` })
      return
    }
    const fn = window.DSHApp?.capture?.screen
    if (!fn) {
      showToast({ kind: 'error', message: '暂不支持截屏接口' })
      return
    }
    setCapturing('screen')
    try {
      const res = await fn({ mode: 'region', maxDimension: 1600, save: true })
      if (res.cancelled) return
      if (!res.ok) {
        showToast({ kind: 'error', message: res.error || '截屏失败' })
        return
      }
      setAttachments((prev) => [
        ...prev.slice(-(MAX_COMPOSER_ATTACHMENTS - 1)),
        {
          id: nextAttId(),
          kind: 'screenshot',
          label: res.width && res.height ? `截屏 ${res.width}×${res.height}` : '区域截屏',
          dataUrl: res.dataUrl,
          savedPath: res.savedPath,
          relativePath: res.relativePath,
          width: res.width,
          height: res.height,
        },
      ])
    } catch (err) {
      showToast({ kind: 'error', message: err instanceof Error ? err.message : '截屏失败' })
    } finally {
      setCapturing('none')
    }
  }, [attachments.length, capturing, showToast])

  const handleAttachClipboard = useCallback(async () => {
    if (capturing !== 'none') return
    if (attachments.length >= MAX_COMPOSER_ATTACHMENTS) {
      showToast({ kind: 'error', message: `最多附带 ${MAX_COMPOSER_ATTACHMENTS} 项上下文` })
      return
    }
    const fn = window.DSHApp?.capture?.clipboard
    if (!fn) {
      showToast({ kind: 'error', message: '暂不支持剪贴板接口' })
      return
    }
    setCapturing('clipboard')
    try {
      const res = await fn()
      if (!res.ok) {
        showToast({ kind: 'error', message: res.error || '读取剪贴板失败' })
        return
      }
      if (res.imageDataUrl) {
        setAttachments((prev) => [
          ...prev.slice(-(MAX_COMPOSER_ATTACHMENTS - 1)),
          { id: nextAttId(), kind: 'clipboard-image', label: '剪贴板图片', dataUrl: res.imageDataUrl },
        ])
        return
      }
      const clipText = (res.text || '').trim()
      if (clipText) {
        const bounded =
          clipText.length > MAX_CLIPBOARD_ATTACHMENT_CHARS
            ? `${clipText.slice(0, MAX_CLIPBOARD_ATTACHMENT_CHARS)}\n…（已截断，原长 ${clipText.length} 字符）`
            : clipText
        const preview = clipText.replace(/\s+/g, ' ').slice(0, 20)
        setAttachments((prev) => [
          ...prev.slice(-(MAX_COMPOSER_ATTACHMENTS - 1)),
          {
            id: nextAttId(),
            kind: 'clipboard-text',
            label: preview.length < clipText.length ? `剪贴板：${preview}…` : `剪贴板：${preview}`,
            text: bounded,
          },
        ])
        return
      }
      if (Array.isArray(res.files) && res.files.length > 0) {
        setAttachments((prev) => [
          ...prev.slice(-(MAX_COMPOSER_ATTACHMENTS - 1)),
          { id: nextAttId(), kind: 'clipboard-text', label: `文件 (${res.files!.length})`, text: res.files!.join('\n') },
        ])
        return
      }
      showToast({ kind: 'error', message: '剪贴板为空' })
    } catch (err) {
      showToast({ kind: 'error', message: err instanceof Error ? err.message : '读取剪贴板失败' })
    } finally {
      setCapturing('none')
    }
  }, [attachments.length, capturing, showToast])

  const setDispatchMode = useCallback(
    (mode: ComposerDispatchMode) => {
      if (target.kind === 'session') {
        onTargetChange({ ...target, mode })
      }
    },
    [onTargetChange, target],
  )

  const handleSubmit = useCallback(async () => {
    if (sending) return

    // If dispatching a new DSH session with unsaved clipboard images, materialize them to
    // `data/captures/` first so `delegateSession` receives a real inspectable file path!
    let preparedAttachments = attachments
    const needsDiskSave =
      target.kind === 'new' &&
      attachments.some((a) => a.kind === 'clipboard-image' && a.dataUrl && !a.savedPath)
    if (needsDiskSave && window.DSHApp?.system?.writeFile) {
      const nextAtts: ComposerAttachment[] = []
      for (const att of attachments) {
        if (att.kind === 'clipboard-image' && att.dataUrl && !att.savedPath) {
          try {
            const commaIdx = att.dataUrl.indexOf(',')
            const base64 = commaIdx >= 0 ? att.dataUrl.slice(commaIdx + 1) : att.dataUrl
            const relPath = `data/captures/clip-${Date.now()}-${Math.random().toString(36).slice(2, 6)}.png`
            await window.DSHApp.system.mkdir?.({ path: 'data/captures', recursive: true }).catch(() => {})
            const written = await window.DSHApp.system.writeFile({
              path: relPath,
              content: base64,
              encoding: 'base64',
            })
            if (written?.ok && written.path) {
              nextAtts.push({ ...att, savedPath: written.path, relativePath: relPath })
              continue
            }
          } catch {
            // fall through with original attachment
          }
        }
        nextAtts.push(att)
      }
      preparedAttachments = nextAtts
    }

    const plan = resolveComposerDispatch({
      text,
      target,
      sessions,
      attachments: preparedAttachments,
      model: selectedModel,
      cwd: selectedWorkspace,
    })
    if (!plan) return

    setOpenPicker('none')
    setSending(true)
    const normalizedModel = normalizeModelPayload(plan.model)
    try {
      if (plan.action === 'prompt' && plan.sessionId) {
        const promptFn = window.DSHApp?.dsh?.promptSession
        if (!promptFn) throw new Error('DSH 会话指令接口暂不可用')
        const res = await promptFn(plan.sessionId, {
          text: plan.prompt,
          mode: plan.mode ?? 'steer',
          attachments: plan.attachments.length > 0 ? plan.attachments : undefined,
          ...(normalizedModel ? { model: normalizedModel } : {}),
        })
        if (!res.ok) throw new Error(res.error || '发送指令失败')
        setText('')
        setAttachments([])
        const targetTitle =
          target.kind === 'session' ? target.sessionTitle : plan.sessionId.slice(0, 8)
        showToast({
          kind: 'success',
          message: `${plan.mode === 'queue' ? '已排队' : '已插话'} → ${targetTitle}`,
          sessionId: plan.sessionId,
        })
        onDispatched?.({ sessionId: plan.sessionId, title: targetTitle, action: 'prompt' })
      } else {
        const delegateFn = window.DSHApp?.dsh?.delegateSession
        if (!delegateFn) throw new Error('DSH 新建会话接口暂不可用')
        const res = await delegateFn({
          title: plan.title,
          prompt: plan.prompt,
          ...(plan.cwd ? { cwd: plan.cwd } : {}),
          contextSummary: plan.contextSummary,
          ...(normalizedModel ? { model: normalizedModel } : {}),
          preset: 'ptc',
          autoOpen: false,
        })
        if (!res.ok) throw new Error(res.error || '创建主会话失败')
        const createdId = res.session?.sessionId || res.session?.id || res.sessionId || ''
        const createdTitle = res.session?.title || plan.title || '新 DSH 会话'
        setText('')
        setAttachments([])
        showToast({
          kind: 'success',
          message: `已发起：${createdTitle}`,
          sessionId: createdId || undefined,
        })
        if (createdId) {
          onDispatched?.({ sessionId: createdId, title: createdTitle, action: 'delegate' })
        }
      }
    } catch (err) {
      showToast({
        kind: 'error',
        message: err instanceof Error ? err.message : String(err),
      })
    } finally {
      setSending(false)
    }
  }, [attachments, onDispatched, selectedModel, selectedWorkspace, sending, sessions, showToast, target, text])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
        e.preventDefault()
        void handleSubmit()
      }
    },
    [handleSubmit],
  )

  const handleTranscript = useCallback((transcript: string) => {
    const clean = transcript.trim()
    if (!clean) return
    setText((prev) => (prev.trim() ? `${prev.trimEnd()} ${clean}` : clean))
    textareaRef.current?.focus()
  }, [])

  const canSend = !sending && (text.trim().length > 0 || attachments.length > 0)

  const placeholder =
    target.kind === 'session'
      ? target.mode === 'queue'
        ? `向「${target.sessionTitle}」排队追加指令…`
        : `向「${target.sessionTitle}」补充说明…`
      : '输入指令，回车直接发起新任务…'

  return (
    <div className="li-composer">
      {toast && (
        <div className="li-toast" data-kind={toast.kind} role="status" aria-live="polite">
          <span className="li-toast-msg">{toast.message}</span>
          {toast.sessionId && (
            <button
              type="button"
              className="li-toast-jump"
              onClick={() => void window.DSHApp?.dsh?.openSession?.(toast.sessionId!).catch(() => {})}
            >
              <span>前往</span>
              <ExternalOpenIcon size={10} />
            </button>
          )}
          <button
            type="button"
            className="li-icon-xs"
            aria-label="关闭提示"
            onClick={() => setToast(null)}
          >
            <CloseIcon size={10} />
          </button>
        </div>
      )}

      {/* Session follow-up target strip (shown cleanly when targeting an existing session) */}
      {target.kind === 'session' && (
        <div className="li-target-row">
          <span className="li-target-chip" title={target.sessionTitle}>
            <span className="li-target-dot" />
            <span className="li-target-name">{target.sessionTitle}</span>
            <button
              type="button"
              className="li-target-clear"
              aria-label="切换为新建主会话"
              title="切换为新建主会话"
              onClick={() => onTargetChange({ kind: 'new' })}
            >
              <CloseIcon size={10} />
            </button>
          </span>
          <UiSegmented
            size="sm"
            className="li-exp-segmented"
            ariaLabel="发送模式"
            value={target.mode}
            onChange={(id) => setDispatchMode(id === 'queue' ? 'queue' : 'steer')}
            items={[
              { id: 'steer', label: '插话' },
              { id: 'queue', label: '排队' },
            ]}
          />
        </div>
      )}

      {attachments.length > 0 && (
        <div className="li-att-row">
          {attachments.map((att) => {
            const thumbSrc =
              att.dataUrl || (att.savedPath ? defaultResolveImageUrl(att.savedPath) : null)
            return (
              <span key={att.id} className="li-att-chip" title={att.text || att.savedPath || att.label}>
                {thumbSrc && <img src={thumbSrc} alt={att.label} className="li-att-thumb" />}
                <span className="li-att-label">{att.label}</span>
                <button
                  type="button"
                  className="li-att-rm"
                  aria-label={`移除 ${att.label}`}
                  onClick={() => setAttachments((prev) => prev.filter((item) => item.id !== att.id))}
                >
                  <CloseIcon size={9} />
                </button>
              </span>
            )
          })}
        </div>
      )}

      {/* Input line */}
      <div className="li-input-wrap">
        <textarea
          ref={textareaRef}
          className="li-input"
          rows={1}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={sending}
          aria-label="快捷指令输入"
        />
      </div>

      {/* Bottom toolbar: In-Bounds Model Picker + Workspace Picker + Capture + Voice + Send */}
      <div className="li-toolbar">
        <div className="li-toolbar-left">
          <InBoundsModelPicker
            value={selectedModel}
            onChange={onModelChange}
            open={openPicker === 'model'}
            onOpenChange={(isOpen) => setOpenPicker(isOpen ? 'model' : 'none')}
            disabled={sending}
          />
          {target.kind === 'new' && (
            <InBoundsWorkspacePicker
              value={selectedWorkspace}
              workspaces={workspaces}
              onChange={onWorkspaceChange}
              open={openPicker === 'workspace'}
              onOpenChange={(isOpen) => setOpenPicker(isOpen ? 'workspace' : 'none')}
              disabled={sending}
            />
          )}
        </div>

        <div className="li-toolbar-right">
          <div className="li-attach-wrap">
            <button
              ref={attachBtnRef}
              type="button"
              className={`li-icon-sm ${openPicker === 'attach' ? 'is-active' : ''}`}
              disabled={capturing !== 'none' || sending}
              onClick={() => setOpenPicker((cur) => (cur === 'attach' ? 'none' : 'attach'))}
              title={
                capturing === 'screen'
                  ? '正在截屏…'
                  : capturing === 'clipboard'
                    ? '正在读取剪贴板…'
                    : '附带截屏或剪贴板'
              }
              aria-label="附带截屏或剪贴板"
              aria-expanded={openPicker === 'attach'}
              aria-haspopup="menu"
            >
              {capturing !== 'none' ? <QuietSpinner size={12} /> : <PlusIcon size={13} />}
            </button>
            {openPicker === 'attach' &&
              typeof document !== 'undefined' &&
              createPortal(
                <>
                  <div className="li-sheet-backdrop" onClick={() => setOpenPicker('none')} />
                  <div
                    className="li-attach-menu dui-root"
                    role="menu"
                    aria-label="附带上下文"
                    style={{
                      bottom: `${attachMenuPos.bottom}px`,
                      right: `${attachMenuPos.right}px`,
                    }}
                  >
                    <button
                      type="button"
                      role="menuitem"
                      className="li-sheet-item"
                      onClick={() => {
                        setOpenPicker('none')
                        void handleCaptureScreen()
                      }}
                    >
                      <span className="li-attach-item-left">
                        <ScreenCropIcon size={12} />
                        <span>附带区域截屏</span>
                      </span>
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      className="li-sheet-item"
                      onClick={() => {
                        setOpenPicker('none')
                        void handleAttachClipboard()
                      }}
                    >
                      <span className="li-attach-item-left">
                        <ClipboardIcon size={12} />
                        <span>附带剪贴板内容</span>
                      </span>
                    </button>
                  </div>
                </>,
                document.body,
              )}
          </div>
          <VoiceButton
            onTranscript={handleTranscript}
            compact
            iconOnly
            mode="hybrid"
            locale="zh"
            disabled={sending}
          />
          <button
            type="button"
            className="li-send-btn"
            disabled={!canSend}
            onClick={() => void handleSubmit()}
            title="发送 (Enter)"
            aria-label="发送指令"
          >
            {sending ? <QuietSpinner size={12} /> : <ArrowUpIcon size={13} />}
          </button>
        </div>
      </div>
    </div>
  )
}
