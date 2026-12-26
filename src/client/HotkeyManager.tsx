/**
 * Centralized Global Hotkeys Manager (`HotkeyManager.tsx`):
 * Reused in BOTH `SettingsView.tsx` (all apps) and `AppDetail.tsx` (single app).
 *
 * Features:
 * - Action-tinted 32px icon badge (`toggle-floating` / `focus-app` / `workflow` / `custom`)
 * - Built-in hotkey protection: `builtin === true` shows subtle "内置" pill, NEVER shows
 *   delete button, still supports live shortcut rebinding, enable/disable toggle, and
 *   quiet "恢复默认" reset button when rebound away from `defaultShortcut`
 * - Composable workflow step chain summary (`⚡ 搜索笔记 → ↗ 打开笔记`)
 * - Dual-Mode Shortcut Composer Modal (`<dialog>`):
 *   1. Tab 1: `✦ 对话描述操作` (AI natural-language workflow planner via `appCenterHelper/planHotkeyWorkflow`)
 *   2. Tab 2: `⚙ 手动配置` (`focus-app` / `toggle-floating` / multi-step `workflow` builder)
 */
import React, { useEffect, useId, useMemo, useRef, useState } from 'react'
import type { AppCenterApi } from './contract/slots'
import {
  AppWindowIcon,
  ArrowDownIcon,
  ArrowUpIcon,
  CloseIcon,
  EditIcon,
  ExternalLinkIcon,
  FloatingPanelIcon,
  KeyboardIcon,
  PlusIcon,
  QuietSpinner,
  RotateCcwIcon,
  SlidersIcon,
  SparklesIcon,
  TrashIcon,
  WorkflowIcon,
  ZapIcon,
} from './icons'
import { formatText } from './locale'
import type {
  AppCapabilityCatalogEntry,
  AppSummary,
  ExposedCapabilityInfo,
  GlobalHotkeyAction,
  GlobalHotkeyBinding,
  HotkeyConflictInfo,
  HotkeyWorkflowStep,
  TranslateFn,
} from './types'

export function formatShortcutDisplay(shortcut: string): string {
  if (!shortcut) return '—'
  const parts = shortcut
    .split('+')
    .map((p) => p.trim())
    .filter(Boolean)
  return parts
    .map((part) => {
      const lower = part.toLowerCase()
      if (lower === 'command' || lower === 'cmd' || lower === 'meta' || lower === 'commandorcontrol') {
        return '⌘'
      }
      if (lower === 'option' || lower === 'alt') return '⌥'
      if (lower === 'control' || lower === 'ctrl') return '⌃'
      if (lower === 'shift') return '⇧'
      if (lower === 'space') return 'Space'
      if (lower === 'escape' || lower === 'esc') return 'Esc'
      if (lower === 'return' || lower === 'enter') return '↩'
      return part.length === 1 ? part.toUpperCase() : part
    })
    .join(' ')
}

function keyEventToShortcut(ev: KeyboardEvent): string | null {
  const mods: string[] = []
  if (ev.metaKey) mods.push('Command')
  if (ev.altKey) mods.push('Option')
  if (ev.ctrlKey) mods.push('Control')
  if (ev.shiftKey) mods.push('Shift')

  // Require at least one primary modifier (Command, Option, or Control) for global shortcuts
  const hasPrimaryMod = ev.metaKey || ev.altKey || ev.ctrlKey
  if (!hasPrimaryMod) return null

  const code = ev.code || ''
  let keyName = ''
  if (code === 'Space' || ev.key === ' ') {
    keyName = 'Space'
  } else if (/^Key([A-Z])$/.test(code)) {
    keyName = code.slice(3)
  } else if (/^Digit([0-9])$/.test(code)) {
    keyName = code.slice(5)
  } else if (/^F([1-9]|1[0-2])$/.test(code)) {
    keyName = code
  } else if (code === 'Minus') {
    keyName = '-'
  } else if (code === 'Equal') {
    keyName = '='
  } else if (code === 'BracketLeft') {
    keyName = '['
  } else if (code === 'BracketRight') {
    keyName = ']'
  } else if (code === 'Backquote') {
    keyName = '`'
  } else if (code === 'Slash') {
    keyName = '/'
  } else if (code === 'Period') {
    keyName = '.'
  } else if (code === 'Comma') {
    keyName = ','
  } else if (code === 'Semicolon') {
    keyName = ';'
  } else if (code === 'Quote') {
    keyName = "'"
  } else if (code === 'Enter') {
    keyName = 'Return'
  } else if (code === 'Tab') {
    keyName = 'Tab'
  } else if (ev.key && ev.key.length === 1 && !/\s/.test(ev.key)) {
    keyName = ev.key.toUpperCase()
  }

  if (!keyName) return null
  return [...mods, keyName].join('+')
}

function actionLabelKey(action: GlobalHotkeyAction): string {
  if (action === 'toggle-floating') return 'hotkeysAction_toggleFloating'
  if (action === 'focus-app') return 'hotkeysAction_focusApp'
  if (action === 'workflow') return 'hotkeysAction_workflow'
  return 'hotkeysAction_custom'
}

function renderActionIcon(action: GlobalHotkeyAction, size = 15) {
  if (action === 'toggle-floating') return <FloatingPanelIcon size={size} />
  if (action === 'focus-app') return <AppWindowIcon size={size} />
  if (action === 'workflow') return <WorkflowIcon size={size} />
  return <KeyboardIcon size={size} />
}

function actionBadgeTone(action: GlobalHotkeyAction): 'business' | 'success' | 'neutral' {
  if (action === 'toggle-floating') return 'business'
  if (action === 'workflow') return 'success'
  return 'neutral'
}

interface DraftWorkflowStep {
  uid: string
  appId: string
  action: string
  label?: string
  inputText: string
}

function makeStepUid(): string {
  return `step_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`
}

function stepToDraft(step: HotkeyWorkflowStep): DraftWorkflowStep {
  const hasInput = step.input && Object.keys(step.input).length > 0
  return {
    uid: makeStepUid(),
    appId: step.appId,
    action: step.action,
    label: step.label,
    inputText: hasInput ? JSON.stringify(step.input, null, 2) : '',
  }
}

function parseStepInput(raw: string): { ok: true; value?: Record<string, unknown> } | { ok: false } {
  const trimmed = raw.trim()
  if (!trimmed) return { ok: true, value: undefined }
  try {
    const parsed = JSON.parse(trimmed)
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return { ok: true, value: parsed as Record<string, unknown> }
    }
    return { ok: false }
  } catch {
    return { ok: false }
  }
}

export interface HotkeyManagerProps {
  t: TranslateFn
  api?: AppCenterApi
  hotkeys: readonly GlobalHotkeyBinding[]
  conflicts?: readonly HotkeyConflictInfo[]
  apps?: readonly AppSummary[]
  capabilityCatalog?: readonly AppCapabilityCatalogEntry[]
  exposedCapabilities?: readonly ExposedCapabilityInfo[]
  /** When set, shows only hotkeys for this app and binds newly created hotkeys to it. */
  filterAppId?: string
  defaultActionForNew?: GlobalHotkeyAction
  busy?: boolean
  onSaveBinding: (binding: GlobalHotkeyBinding) => Promise<void>
  onRemoveBinding: (id: string) => Promise<void>
}

export function HotkeyManager({
  t,
  api,
  hotkeys,
  conflicts = [],
  apps = [],
  capabilityCatalog = [],
  exposedCapabilities = [],
  filterAppId,
  defaultActionForNew = 'focus-app',
  busy = false,
  onSaveBinding,
  onRemoveBinding,
}: HotkeyManagerProps) {
  const [recordingId, setRecordingId] = useState<string | null>(null)

  // Dual-Mode Shortcut Composer state
  const [composerOpen, setComposerOpen] = useState(false)
  const [editingBinding, setEditingBinding] = useState<GlobalHotkeyBinding | null>(null)
  const [composerTab, setComposerTab] = useState<'ai' | 'manual'>('ai')
  const [draftAppId, setDraftAppId] = useState<string>(filterAppId ?? '')
  const [draftAction, setDraftAction] = useState<GlobalHotkeyAction>(defaultActionForNew)
  const [draftLabel, setDraftLabel] = useState('')
  const [draftShortcut, setDraftShortcut] = useState('')
  const [draftPrompt, setDraftPrompt] = useState('')
  const [draftSteps, setDraftSteps] = useState<DraftWorkflowStep[]>([])
  const [selectedPickerCap, setSelectedPickerCap] = useState('')
  const [composerRecording, setComposerRecording] = useState(false)
  const [planning, setPlanning] = useState(false)
  const [planMeta, setPlanMeta] = useState<{ summary: string; usedAi: boolean } | null>(null)
  const [composerError, setComposerError] = useState<string | null>(null)
  const [savingComposer, setSavingComposer] = useState(false)

  const composerDialogRef = useRef<HTMLDialogElement | null>(null)
  const composerTitleId = useId()

  const visibleBindings = filterAppId
    ? hotkeys.filter((b) => b.appId === filterAppId)
    : hotkeys

  const appNameMap = useMemo(() => {
    const map = new Map<string, string>()
    for (const app of apps) map.set(app.id, app.name)
    for (const entry of capabilityCatalog) {
      if (!map.has(entry.appId)) map.set(entry.appId, entry.appName)
    }
    for (const cap of exposedCapabilities) {
      if (!map.has(cap.appId)) map.set(cap.appId, cap.appName)
    }
    return map
  }, [apps, capabilityCatalog, exposedCapabilities])

  const conflictMap = useMemo(() => new Map(conflicts.map((c) => [c.id, c])), [conflicts])

  // Lookup map `${appId}::${action}` -> ExposedCapabilityInfo
  const capabilityLookup = useMemo(() => {
    const map = new Map<string, ExposedCapabilityInfo>()
    for (const entry of capabilityCatalog) {
      for (const cap of entry.capabilities) {
        map.set(`${entry.appId}::${cap.action}`, cap)
      }
    }
    for (const cap of exposedCapabilities) {
      map.set(`${cap.appId}::${cap.action}`, cap)
    }
    return map
  }, [capabilityCatalog, exposedCapabilities])

  // Callable capabilities for the selected app in the Composer
  const { selfCaps, otherCaps } = useMemo(() => {
    const activeAppId = filterAppId || draftAppId
    const selfList: ExposedCapabilityInfo[] = []
    const otherList: ExposedCapabilityInfo[] = []
    const seenSelf = new Set<string>()
    const seenOther = new Set<string>()

    if (activeAppId) {
      for (const cap of exposedCapabilities) {
        if (cap.appId === activeAppId && !seenSelf.has(cap.action)) {
          seenSelf.add(cap.action)
          selfList.push(cap)
        }
      }
      for (const entry of capabilityCatalog) {
        for (const cap of entry.capabilities) {
          if (entry.appId === activeAppId) {
            if (!seenSelf.has(cap.action)) {
              seenSelf.add(cap.action)
              selfList.push(cap)
            }
          } else if (cap.exposure.allowOtherApps !== false) {
            const key = `${entry.appId}::${cap.action}`
            if (!seenOther.has(key)) {
              seenOther.add(key)
              otherList.push(cap)
            }
          }
        }
      }
    }
    return { selfCaps: selfList, otherCaps: otherList }
  }, [filterAppId, draftAppId, exposedCapabilities, capabilityCatalog])

  const allCallableCaps = useMemo(() => [...selfCaps, ...otherCaps], [selfCaps, otherCaps])

  // Quick example chips derived from available capabilities
  const aiExampleChips = useMemo(() => {
    const chips: string[] = []
    if (allCallableCaps.length >= 2) {
      const first = allCallableCaps[0]
      const second = allCallableCaps[1]
      chips.push(
        formatText(t, 'hotkeysComposerExampleChain', {
          first: first.title || first.action,
          second: second.title || second.action,
        }),
      )
      chips.push(
        formatText(t, 'hotkeysComposerExampleSingle', {
          action: first.title || first.action,
        }),
      )
    } else if (allCallableCaps.length === 1) {
      const only = allCallableCaps[0]
      chips.push(
        formatText(t, 'hotkeysComposerExampleSingle', {
          action: only.title || only.action,
        }),
      )
    }
    return chips
  }, [allCallableCaps, t])

  const canOpenAdd = Boolean(filterAppId || apps.length > 0)

  // Open / close native <dialog>
  useEffect(() => {
    const dialog = composerDialogRef.current
    if (!dialog) return
    if (composerOpen && !dialog.open) {
      dialog.showModal()
    }
    if (!composerOpen && dialog.open) {
      dialog.close()
    }
  }, [composerOpen])

  // Inline row shortcut recorder listener
  useEffect(() => {
    if (!recordingId) return undefined

    const onKeyDown = (ev: KeyboardEvent) => {
      ev.preventDefault()
      ev.stopPropagation()

      if (ev.key === 'Escape') {
        setRecordingId(null)
        return
      }
      if (['Meta', 'Alt', 'Control', 'Shift'].includes(ev.key)) return

      const nextShortcut = keyEventToShortcut(ev)
      if (!nextShortcut) return

      const target = visibleBindings.find((b) => b.id === recordingId)
      setRecordingId(null)
      if (target && target.shortcut !== nextShortcut) {
        void onSaveBinding({ ...target, shortcut: nextShortcut })
      }
    }

    const onBlur = () => setRecordingId(null)

    window.addEventListener('keydown', onKeyDown, true)
    window.addEventListener('blur', onBlur)
    return () => {
      window.removeEventListener('keydown', onKeyDown, true)
      window.removeEventListener('blur', onBlur)
    }
  }, [recordingId, visibleBindings, onSaveBinding])

  // Composer modal shortcut recorder listener
  useEffect(() => {
    if (!composerOpen || !composerRecording) return undefined

    const onKeyDown = (ev: KeyboardEvent) => {
      ev.preventDefault()
      ev.stopPropagation()

      if (ev.key === 'Escape') {
        setComposerRecording(false)
        return
      }
      if (['Meta', 'Alt', 'Control', 'Shift'].includes(ev.key)) return

      const nextShortcut = keyEventToShortcut(ev)
      if (!nextShortcut) return

      setDraftShortcut(nextShortcut)
      setComposerRecording(false)
      setComposerError(null)
    }

    const onBlur = () => setComposerRecording(false)

    window.addEventListener('keydown', onKeyDown, true)
    window.addEventListener('blur', onBlur)
    return () => {
      window.removeEventListener('keydown', onKeyDown, true)
      window.removeEventListener('blur', onBlur)
    }
  }, [composerOpen, composerRecording])

  const openAddComposer = () => {
    setRecordingId(null)
    const fallbackAppId =
      filterAppId
      || apps.find((a) => capabilityCatalog.some((c) => c.appId === a.id && c.capabilities.length > 0))?.id
      || apps[0]?.id
      || ''
    setEditingBinding(null)
    setDraftAppId(fallbackAppId)
    const hasCapsForDefault =
      Boolean(api?.planHotkeyWorkflow)
      && (exposedCapabilities.length > 0
        || capabilityCatalog.some((e) => e.capabilities.length > 0))
    setComposerTab(hasCapsForDefault ? 'ai' : 'manual')
    setDraftAction(hasCapsForDefault ? 'workflow' : defaultActionForNew)
    setDraftLabel('')
    setDraftShortcut('')
    setDraftPrompt('')
    setDraftSteps([])
    setSelectedPickerCap('')
    setPlanMeta(null)
    setComposerError(null)
    setComposerRecording(false)
    setComposerOpen(true)
  }

  const openEditComposer = (binding: GlobalHotkeyBinding) => {
    if (binding.builtin) return
    setRecordingId(null)
    setEditingBinding(binding)
    setDraftAppId(binding.appId)
    setDraftAction(binding.action)
    setDraftLabel(binding.label || '')
    setDraftShortcut(binding.shortcut || '')
    setDraftPrompt(binding.prompt || '')
    setDraftSteps((binding.steps ?? []).map(stepToDraft))
    setComposerTab(binding.action === 'workflow' && binding.prompt ? 'ai' : 'manual')
    setSelectedPickerCap('')
    setPlanMeta(null)
    setComposerError(null)
    setComposerRecording(false)
    setComposerOpen(true)
  }

  const closeComposer = () => {
    setComposerRecording(false)
    setComposerOpen(false)
  }

  const handlePlanWorkflow = async (overrideInstruction?: string) => {
    const activeAppId = filterAppId || draftAppId
    const instruction = (overrideInstruction ?? draftPrompt).trim()
    if (!activeAppId) {
      setComposerError(t('hotkeysComposerNeedApp'))
      return
    }
    if (!instruction || !api?.planHotkeyWorkflow || planning) return

    setPlanning(true)
    setComposerError(null)
    try {
      const res = await api.planHotkeyWorkflow({ appId: activeAppId, instruction })
      const plannedDrafts = (res.steps ?? []).map(stepToDraft)
      setDraftSteps(plannedDrafts)
      setDraftAction('workflow')
      if (!draftLabel.trim() && res.label) {
        setDraftLabel(res.label)
      }
      setPlanMeta({ summary: res.summary, usedAi: res.usedAi })
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setComposerError(formatText(t, 'hotkeysComposerAiError', { error: msg }))
    } finally {
      setPlanning(false)
    }
  }

  const handleAddManualStep = () => {
    const key = selectedPickerCap || (allCallableCaps[0] ? `${allCallableCaps[0].appId}::${allCallableCaps[0].action}` : '')
    if (!key) return
    const cap = capabilityLookup.get(key)
    if (!cap) return
    setDraftSteps((prev) => [
      ...prev,
      {
        uid: makeStepUid(),
        appId: cap.appId,
        action: cap.action,
        label: cap.title || cap.action,
        inputText: '',
      },
    ])
    setDraftAction('workflow')
    setComposerError(null)
  }

  const handleMoveStep = (index: number, delta: -1 | 1) => {
    setDraftSteps((prev) => {
      const nextIndex = index + delta
      if (nextIndex < 0 || nextIndex >= prev.length) return prev
      const copy = [...prev]
      const [moved] = copy.splice(index, 1)
      copy.splice(nextIndex, 0, moved)
      return copy
    })
  }

  const handleRemoveStep = (uid: string) => {
    setDraftSteps((prev) => prev.filter((s) => s.uid !== uid))
  }

  const handleStepInputChange = (uid: string, value: string) => {
    setDraftSteps((prev) => prev.map((s) => (s.uid === uid ? { ...s, inputText: value } : s)))
  }

  const handleSaveComposer = async () => {
    const activeAppId = filterAppId || draftAppId
    if (!activeAppId) {
      setComposerError(t('hotkeysComposerNeedApp'))
      return
    }
    if (!draftShortcut.trim()) {
      setComposerError(t('hotkeysComposerNeedShortcut'))
      return
    }

    const effectiveAction: GlobalHotkeyAction =
      composerTab === 'ai' ? 'workflow' : draftAction

    let normalizedSteps: HotkeyWorkflowStep[] | undefined
    if (effectiveAction === 'workflow') {
      if (draftSteps.length === 0) {
        setComposerError(t('hotkeysComposerNeedSteps'))
        return
      }
      const parsed: HotkeyWorkflowStep[] = []
      for (const step of draftSteps) {
        const res = parseStepInput(step.inputText)
        if (!res.ok) {
          setComposerError(t('hotkeysComposerWorkflowInputInvalid'))
          return
        }
        parsed.push({
          appId: step.appId,
          action: step.action,
          ...(step.label ? { label: step.label } : {}),
          ...(res.value ? { input: res.value } : {}),
        })
      }
      normalizedSteps = parsed
    }

    const finalLabel =
      draftLabel.trim()
      || (effectiveAction === 'workflow' && normalizedSteps && normalizedSteps.length > 0
        ? normalizedSteps
            .map((s) => s.label || capabilityLookup.get(`${s.appId}::${s.action}`)?.title || s.action)
            .join(' → ')
        : t(actionLabelKey(effectiveAction)))

    const binding: GlobalHotkeyBinding = {
      id:
        editingBinding?.id
        || `${activeAppId}:${effectiveAction}:${Date.now().toString(36)}`,
      appId: activeAppId,
      shortcut: draftShortcut.trim(),
      action: effectiveAction,
      label: finalLabel,
      enabled: editingBinding ? editingBinding.enabled : true,
      ...(effectiveAction === 'workflow' && draftPrompt.trim()
        ? { prompt: draftPrompt.trim() }
        : {}),
      ...(effectiveAction === 'workflow' && normalizedSteps
        ? { steps: normalizedSteps }
        : {}),
    }

    setSavingComposer(true)
    setComposerError(null)
    try {
      await onSaveBinding(binding)
      closeComposer()
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setComposerError(formatText(t, 'hotkeysError', { error: msg }))
    } finally {
      setSavingComposer(false)
    }
  }

  const renderStepChainSubtitle = (binding: GlobalHotkeyBinding) => {
    const steps = binding.steps ?? []
    if (steps.length === 0) {
      return binding.prompt || t(actionLabelKey(binding.action))
    }
    return (
      <span className="dsh-app-center-hotkey-chain" title={binding.prompt || undefined}>
        {steps.map((step, idx) => {
          const cap = capabilityLookup.get(`${step.appId}::${step.action}`)
          const isUiRpc = cap?.mode === 'ui-rpc'
          const stepTitle = step.label || cap?.title || step.action
          return (
            <React.Fragment key={`${step.appId}:${step.action}:${idx}`}>
              {idx > 0 && (
                <span className="dsh-app-center-hotkey-chain-arrow" aria-hidden="true">
                  →
                </span>
              )}
              <span className="dsh-app-center-hotkey-chain-step">
                {isUiRpc ? <ExternalLinkIcon size={11} /> : <ZapIcon size={11} />}
                <span>{stepTitle}</span>
              </span>
            </React.Fragment>
          )
        })}
      </span>
    )
  }

  return (
    <div className="dsh-app-center-settings-card">
      {visibleBindings.length === 0 ? (
        <div className="dsh-app-center-hotkey-empty">
          <span className="dsh-app-center-hotkey-empty-text">
            {filterAppId ? t('hotkeysAppEmpty') : t('hotkeysEmpty')}
          </span>
          {canOpenAdd && (
            <button
              type="button"
              className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
              disabled={busy}
              onClick={openAddComposer}
            >
              <PlusIcon size={12} />
              <span>{t('hotkeysAddForApp')}</span>
            </button>
          )}
        </div>
      ) : (
        <>
          {visibleBindings.map((binding) => {
            const conflict = conflictMap.get(binding.id)
            const isRecording = recordingId === binding.id
            const appName = appNameMap.get(binding.appId) || binding.appId
            const isBuiltin = binding.builtin === true
            const canResetDefault = Boolean(
              isBuiltin
              && binding.defaultShortcut
              && binding.shortcut !== binding.defaultShortcut,
            )

            return (
              <div key={binding.id} className="dsh-app-center-settings-row dsh-app-center-hotkey-row">
                <div className="dsh-app-center-row-lead">
                  <span
                    className="dsh-app-center-row-badge"
                    data-tone={actionBadgeTone(binding.action)}
                    aria-hidden="true"
                  >
                    {renderActionIcon(binding.action, 15)}
                  </span>

                  <div className="dsh-app-center-settings-row-info">
                    <div className="dsh-app-center-settings-row-title-line">
                      {!filterAppId && (
                        <span className="dsh-app-center-settings-row-title">{appName}</span>
                      )}
                      <span
                        className={
                          filterAppId
                            ? 'dsh-app-center-settings-row-title'
                            : 'dsh-app-center-settings-subtle-tag'
                        }
                      >
                        {binding.label || t(actionLabelKey(binding.action))}
                      </span>
                      {isBuiltin && (
                        <span className="dsh-app-center-pill">{t('hotkeysBuiltinBadge')}</span>
                      )}
                      {conflict && (
                        <span
                          className="dsh-app-center-pill"
                          data-tone="warn"
                          title={conflict.error}
                        >
                          {t('hotkeysConflictBadge')}
                        </span>
                      )}
                    </div>
                    <div className="dsh-app-center-settings-row-desc">
                      {conflict
                        ? conflict.error
                        : binding.action === 'workflow'
                          ? renderStepChainSubtitle(binding)
                          : t(actionLabelKey(binding.action))}
                    </div>
                  </div>
                </div>

                <div className="dsh-app-center-hotkey-controls">
                  {canResetDefault && binding.defaultShortcut && (
                    <button
                      type="button"
                      className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
                      disabled={busy}
                      title={`${t('hotkeysResetDefault')} (${formatShortcutDisplay(binding.defaultShortcut)})`}
                      onClick={() =>
                        void onSaveBinding({ ...binding, shortcut: binding.defaultShortcut! })
                      }
                    >
                      <RotateCcwIcon size={12} />
                      <span>{t('hotkeysResetDefault')}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    className="dsh-app-center-hotkey-recorder dsh-app-center-num"
                    data-recording={isRecording ? 'true' : undefined}
                    disabled={busy}
                    title={isRecording ? t('hotkeysRecordCancel') : t('hotkeysRecordClickHint')}
                    onClick={() =>
                      setRecordingId((cur) => (cur === binding.id ? null : binding.id))
                    }
                  >
                    <KeyboardIcon size={12} />
                    <span>
                      {isRecording ? t('hotkeysRecordPrompt') : formatShortcutDisplay(binding.shortcut)}
                    </span>
                  </button>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={binding.enabled}
                    aria-label={t('hotkeysEnableAria')}
                    className="dsh-app-center-switch"
                    disabled={busy}
                    onClick={() => void onSaveBinding({ ...binding, enabled: !binding.enabled })}
                  >
                    <span className="dsh-app-center-switch-thumb" aria-hidden="true" />
                  </button>

                  {!isBuiltin && (
                    <>
                      <button
                        type="button"
                        className="dsh-app-center-icon-button"
                        disabled={busy}
                        aria-label={t('hotkeysEdit')}
                        title={t('hotkeysEdit')}
                        onClick={() => openEditComposer(binding)}
                      >
                        <EditIcon size={13} />
                      </button>
                      <button
                        type="button"
                        className="dsh-app-center-icon-button"
                        disabled={busy}
                        aria-label={t('hotkeysRemove')}
                        title={t('hotkeysRemove')}
                        onClick={() => void onRemoveBinding(binding.id)}
                      >
                        <TrashIcon size={13} />
                      </button>
                    </>
                  )}
                </div>
              </div>
            )
          })}

          {canOpenAdd && (
            <div className="dsh-app-center-hotkey-add-bar">
              <button
                type="button"
                className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
                disabled={busy}
                onClick={openAddComposer}
              >
                <PlusIcon size={12} />
                <span>{t('hotkeysAddForApp')}</span>
              </button>
            </div>
          )}
        </>
      )}

      {/* Dual-Mode Shortcut Composer Modal */}
      <dialog
        ref={composerDialogRef}
        className="dsh-app-center-dialog dsh-app-center-dialog-wide"
        aria-modal="true"
        aria-labelledby={composerTitleId}
        onCancel={(event) => {
          event.preventDefault()
          if (composerRecording) {
            setComposerRecording(false)
            return
          }
          closeComposer()
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeComposer()
        }}
      >
        {composerOpen && (
          <div className="dsh-app-center-dialog-content">
            <div className="dsh-app-center-dialog-header">
              <h2 id={composerTitleId} className="dsh-app-center-dialog-title">
                {editingBinding ? t('hotkeysComposerTitleEdit') : t('hotkeysComposerTitleAdd')}
              </h2>
              <button
                type="button"
                className="dsh-app-center-icon-button"
                aria-label={t('dialogClose')}
                title={t('dialogClose')}
                onClick={closeComposer}
              >
                <CloseIcon size={16} />
              </button>
            </div>

            <div className="dsh-app-center-modal-form">
              {/* Target App selector when opened from global Settings */}
              {!filterAppId && apps.length > 0 && (
                <div className="dsh-app-center-field">
                  <label className="dsh-app-center-field-label" htmlFor={`${composerTitleId}-app`}>
                    {t('hotkeysComposerAppLabel')}
                  </label>
                  <select
                    id={`${composerTitleId}-app`}
                    className="dsh-app-center-select-input"
                    value={draftAppId}
                    disabled={Boolean(editingBinding)}
                    onChange={(e) => {
                      setDraftAppId(e.target.value)
                      setSelectedPickerCap('')
                      setPlanMeta(null)
                    }}
                  >
                    {apps.map((app) => (
                      <option key={app.id} value={app.id}>
                        {app.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* 2-Tab Mode Switcher: AI Natural-Language vs Manual Setup */}
              <div className="dsh-app-center-composer-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={composerTab === 'ai'}
                  className="dsh-app-center-composer-tab"
                  onClick={() => {
                    setComposerTab('ai')
                    setComposerError(null)
                  }}
                >
                  <SparklesIcon size={13} />
                  <span>{t('hotkeysComposerTabAi')}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={composerTab === 'manual'}
                  className="dsh-app-center-composer-tab"
                  onClick={() => {
                    setComposerTab('manual')
                    setComposerError(null)
                  }}
                >
                  <SlidersIcon size={13} />
                  <span>{t('hotkeysComposerTabManual')}</span>
                </button>
              </div>

              {/* Tab 1: AI Natural-Language Workflow Planner */}
              {composerTab === 'ai' && (
                <div className="dsh-app-center-composer-pane">
                  {allCallableCaps.length === 0 ? (
                    <p className="dsh-app-center-notice" data-kind="status">
                      {t('hotkeysComposerAiNoCapsHint')}
                    </p>
                  ) : (
                    <>
                      <div className="dsh-app-center-field">
                        <label
                          className="dsh-app-center-field-label"
                          htmlFor={`${composerTitleId}-prompt`}
                        >
                          {t('hotkeysComposerAiLabel')}
                        </label>
                        <textarea
                          id={`${composerTitleId}-prompt`}
                          className="dsh-app-center-textarea-input"
                          rows={3}
                          placeholder={t('hotkeysComposerAiPlaceholder')}
                          value={draftPrompt}
                          onChange={(e) => setDraftPrompt(e.target.value)}
                          onKeyDown={(e) => {
                            if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                              e.preventDefault()
                              void handlePlanWorkflow()
                            }
                          }}
                        />
                      </div>

                      {aiExampleChips.length > 0 && (
                        <div className="dsh-app-center-composer-examples">
                          <span className="dsh-app-center-composer-examples-label">
                            {t('hotkeysComposerAiExamplesLabel')}
                          </span>
                          <div className="dsh-app-center-chip-row">
                            {aiExampleChips.map((example) => (
                              <button
                                key={example}
                                type="button"
                                className="dsh-app-center-example-chip"
                                disabled={planning}
                                onClick={() => {
                                  setDraftPrompt(example)
                                  void handlePlanWorkflow(example)
                                }}
                              >
                                {example}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="dsh-app-center-composer-ai-actions">
                        <button
                          type="button"
                          className="dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm"
                          disabled={planning || !draftPrompt.trim() || !api?.planHotkeyWorkflow}
                          onClick={() => void handlePlanWorkflow()}
                        >
                          {planning ? <QuietSpinner size={12} /> : <SparklesIcon size={12} />}
                          <span>
                            {planning
                              ? t('hotkeysComposerAiGenerating')
                              : t('hotkeysComposerAiGenerate')}
                          </span>
                        </button>
                      </div>

                      {draftSteps.length > 0 && (
                        <div className="dsh-app-center-plan-preview">
                          <div className="dsh-app-center-plan-preview-head">
                            <div className="dsh-app-center-plan-preview-title">
                              <span>
                                {formatText(t, 'hotkeysComposerAiPlanReady', {
                                  count: draftSteps.length,
                                })}
                              </span>
                              {planMeta && (
                                <span
                                  className="dsh-app-center-pill"
                                  data-tone={planMeta.usedAi ? 'business' : undefined}
                                >
                                  {planMeta.usedAi
                                    ? t('hotkeysComposerAiMatchedAi')
                                    : t('hotkeysComposerAiMatchedRule')}
                                </span>
                              )}
                            </div>
                            <button
                              type="button"
                              className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
                              onClick={() => {
                                setDraftAction('workflow')
                                setComposerTab('manual')
                              }}
                            >
                              {t('hotkeysComposerAiTweakManual')}
                            </button>
                          </div>

                          {planMeta?.summary && (
                            <p className="dsh-app-center-plan-preview-summary">
                              {planMeta.summary}
                            </p>
                          )}

                          <div className="dsh-app-center-plan-steps">
                            {draftSteps.map((step, idx) => {
                              const cap = capabilityLookup.get(`${step.appId}::${step.action}`)
                              const isUiRpc = cap?.mode === 'ui-rpc'
                              const stepAppName = appNameMap.get(step.appId) || step.appId
                              const stepTitle = step.label || cap?.title || step.action
                              return (
                                <div key={step.uid} className="dsh-app-center-plan-step-row">
                                  <span className="dsh-app-center-plan-step-num dsh-app-center-num">
                                    {idx + 1}
                                  </span>
                                  <span
                                    className="dsh-app-center-mode-badge"
                                    data-tone={isUiRpc ? 'business' : 'success'}
                                  >
                                    {isUiRpc ? (
                                      <ExternalLinkIcon size={11} />
                                    ) : (
                                      <ZapIcon size={11} />
                                    )}
                                    <span>
                                      {isUiRpc
                                        ? t('detailCapModeUiRpc')
                                        : t('detailCapModeHeadless')}
                                    </span>
                                  </span>
                                  <div className="dsh-app-center-plan-step-info">
                                    <span className="dsh-app-center-plan-step-title">
                                      {stepTitle}
                                    </span>
                                    <span className="dsh-app-center-plan-step-meta">
                                      {stepAppName}
                                      {step.inputText ? ` · ${step.inputText.replace(/\s+/g, ' ').slice(0, 48)}` : ''}
                                    </span>
                                  </div>
                                  <button
                                    type="button"
                                    className="dsh-app-center-icon-button"
                                    aria-label={t('hotkeysComposerWorkflowStepRemove')}
                                    title={t('hotkeysComposerWorkflowStepRemove')}
                                    onClick={() => handleRemoveStep(step.uid)}
                                  >
                                    <CloseIcon size={12} />
                                  </button>
                                </div>
                              )
                            })}
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}

              {/* Tab 2: Manual Setup */}
              {composerTab === 'manual' && (
                <div className="dsh-app-center-composer-pane">
                  <div className="dsh-app-center-field">
                    <span className="dsh-app-center-field-label">
                      {t('hotkeysComposerActionTypeLabel')}
                    </span>
                    <div className="dsh-app-center-action-type-grid" role="radiogroup">
                      {(
                        [
                          { key: 'focus-app', icon: <AppWindowIcon size={14} /> },
                          { key: 'toggle-floating', icon: <FloatingPanelIcon size={14} /> },
                          { key: 'workflow', icon: <WorkflowIcon size={14} /> },
                        ] as const
                      ).map((opt) => {
                        const selected = draftAction === opt.key
                        return (
                          <button
                            key={opt.key}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            className="dsh-app-center-action-type-btn"
                            data-selected={selected ? 'true' : undefined}
                            onClick={() => {
                              setDraftAction(opt.key)
                              setComposerError(null)
                            }}
                          >
                            {opt.icon}
                            <span>{t(actionLabelKey(opt.key))}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {draftAction === 'workflow' && (
                    <div className="dsh-app-center-field">
                      <span className="dsh-app-center-field-label">
                        {t('hotkeysComposerWorkflowStepsLabel')}
                      </span>

                      <div className="dsh-app-center-input-row">
                        <select
                          className="dsh-app-center-select-input"
                          value={selectedPickerCap}
                          onChange={(e) => setSelectedPickerCap(e.target.value)}
                          aria-label={t('hotkeysComposerWorkflowPickerPlaceholder')}
                        >
                          <option value="">{t('hotkeysComposerWorkflowPickerPlaceholder')}</option>
                          {selfCaps.length > 0 && (
                            <optgroup label={t('hotkeysComposerWorkflowGroupSelf')}>
                              {selfCaps.map((cap) => (
                                <option
                                  key={`${cap.appId}::${cap.action}`}
                                  value={`${cap.appId}::${cap.action}`}
                                >
                                  {cap.title || cap.action} ({cap.mode === 'ui-rpc' ? t('detailCapModeUiRpc') : t('detailCapModeHeadless')})
                                </option>
                              ))}
                            </optgroup>
                          )}
                          {otherCaps.length > 0 && (
                            <optgroup label={t('hotkeysComposerWorkflowGroupOther')}>
                              {otherCaps.map((cap) => (
                                <option
                                  key={`${cap.appId}::${cap.action}`}
                                  value={`${cap.appId}::${cap.action}`}
                                >
                                  {(appNameMap.get(cap.appId) || cap.appId)} · {cap.title || cap.action}
                                </option>
                              ))}
                            </optgroup>
                          )}
                        </select>
                        <button
                          type="button"
                          className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                          disabled={allCallableCaps.length === 0}
                          onClick={handleAddManualStep}
                        >
                          <PlusIcon size={12} />
                          <span>{t('hotkeysComposerWorkflowAddStep')}</span>
                        </button>
                      </div>

                      {draftSteps.length === 0 ? (
                        <div className="dsh-app-center-workflow-empty">
                          {t('hotkeysComposerWorkflowEmpty')}
                        </div>
                      ) : (
                        <div className="dsh-app-center-workflow-editor-list">
                          {draftSteps.map((step, idx) => {
                            const cap = capabilityLookup.get(`${step.appId}::${step.action}`)
                            const isUiRpc = cap?.mode === 'ui-rpc'
                            const stepAppName = appNameMap.get(step.appId) || step.appId
                            const stepTitle = step.label || cap?.title || step.action
                            const inputValid = parseStepInput(step.inputText).ok

                            return (
                              <div key={step.uid} className="dsh-app-center-workflow-step-card">
                                <div className="dsh-app-center-workflow-step-head">
                                  <div className="dsh-app-center-workflow-step-head-left">
                                    <span className="dsh-app-center-plan-step-num dsh-app-center-num">
                                      {idx + 1}
                                    </span>
                                    <span
                                      className="dsh-app-center-mode-badge"
                                      data-tone={isUiRpc ? 'business' : 'success'}
                                    >
                                      {isUiRpc ? (
                                        <ExternalLinkIcon size={11} />
                                      ) : (
                                        <ZapIcon size={11} />
                                      )}
                                      <span>
                                        {isUiRpc
                                          ? t('detailCapModeUiRpc')
                                          : t('detailCapModeHeadless')}
                                      </span>
                                    </span>
                                    <span className="dsh-app-center-workflow-step-title">
                                      {stepTitle}
                                    </span>
                                    <span className="dsh-app-center-workflow-step-app">
                                      {stepAppName}
                                    </span>
                                  </div>

                                  <div className="dsh-app-center-workflow-step-btns">
                                    <button
                                      type="button"
                                      className="dsh-app-center-icon-button"
                                      disabled={idx === 0}
                                      aria-label={t('hotkeysComposerWorkflowStepMoveUp')}
                                      title={t('hotkeysComposerWorkflowStepMoveUp')}
                                      onClick={() => handleMoveStep(idx, -1)}
                                    >
                                      <ArrowUpIcon size={12} />
                                    </button>
                                    <button
                                      type="button"
                                      className="dsh-app-center-icon-button"
                                      disabled={idx === draftSteps.length - 1}
                                      aria-label={t('hotkeysComposerWorkflowStepMoveDown')}
                                      title={t('hotkeysComposerWorkflowStepMoveDown')}
                                      onClick={() => handleMoveStep(idx, 1)}
                                    >
                                      <ArrowDownIcon size={12} />
                                    </button>
                                    <button
                                      type="button"
                                      className="dsh-app-center-icon-button"
                                      aria-label={t('hotkeysComposerWorkflowStepRemove')}
                                      title={t('hotkeysComposerWorkflowStepRemove')}
                                      onClick={() => handleRemoveStep(step.uid)}
                                    >
                                      <TrashIcon size={12} />
                                    </button>
                                  </div>
                                </div>

                                <div className="dsh-app-center-workflow-step-body">
                                  <div className="dsh-app-center-field-head">
                                    <span className="dsh-app-center-field-label">
                                      {t('hotkeysComposerWorkflowInputLabel')}
                                    </span>
                                    <span className="dsh-app-center-field-hint">
                                      {t('hotkeysComposerWorkflowInputHint')}
                                    </span>
                                  </div>
                                  <textarea
                                    className="dsh-app-center-textarea-input dsh-app-center-mono"
                                    rows={2}
                                    placeholder={t('hotkeysComposerWorkflowInputPlaceholder')}
                                    value={step.inputText}
                                    data-invalid={!inputValid ? 'true' : undefined}
                                    onChange={(e) =>
                                      handleStepInputChange(step.uid, e.target.value)
                                    }
                                  />
                                  {!inputValid && (
                                    <span className="dsh-app-center-field-error">
                                      {t('hotkeysComposerWorkflowInputInvalid')}
                                    </span>
                                  )}
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Common Footer: Label + Shortcut Recorder */}
              <div className="dsh-app-center-composer-common">
                <div className="dsh-app-center-field-grid-2">
                  <div className="dsh-app-center-field">
                    <label
                      className="dsh-app-center-field-label"
                      htmlFor={`${composerTitleId}-label`}
                    >
                      {t('hotkeysComposerNameLabel')}
                    </label>
                    <input
                      id={`${composerTitleId}-label`}
                      type="text"
                      className="dsh-app-center-text-input"
                      placeholder={t('hotkeysComposerNamePlaceholder')}
                      value={draftLabel}
                      onChange={(e) => setDraftLabel(e.target.value)}
                    />
                  </div>

                  <div className="dsh-app-center-field">
                    <span className="dsh-app-center-field-label">
                      {t('hotkeysComposerShortcutLabel')}
                    </span>
                    <button
                      type="button"
                      className="dsh-app-center-hotkey-recorder dsh-app-center-hotkey-recorder-full dsh-app-center-num"
                      data-recording={composerRecording ? 'true' : undefined}
                      title={
                        composerRecording
                          ? t('hotkeysRecordCancel')
                          : t('hotkeysRecordClickHint')
                      }
                      onClick={() => setComposerRecording((cur) => !cur)}
                    >
                      <KeyboardIcon size={13} />
                      <span>
                        {composerRecording
                          ? t('hotkeysRecordPrompt')
                          : draftShortcut
                            ? formatShortcutDisplay(draftShortcut)
                            : t('hotkeysComposerShortcutEmpty')}
                      </span>
                    </button>
                  </div>
                </div>

                {composerError && (
                  <p className="dsh-app-center-notice" data-kind="error" role="alert">
                    {composerError}
                  </p>
                )}
              </div>
            </div>

            <div className="dsh-app-center-dialog-actions">
              <button
                type="button"
                className="dsh-app-center-button dsh-app-center-button-subtle"
                disabled={savingComposer}
                onClick={closeComposer}
              >
                {t('cancel')}
              </button>
              <button
                type="button"
                className="dsh-app-center-button dsh-app-center-button-primary"
                disabled={savingComposer || busy}
                onClick={() => void handleSaveComposer()}
              >
                {savingComposer ? <QuietSpinner size={12} /> : null}
                <span>
                  {savingComposer ? t('hotkeysComposerSaving') : t('hotkeysComposerSave')}
                </span>
              </button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  )
}
