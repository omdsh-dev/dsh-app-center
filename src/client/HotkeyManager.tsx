/**
 * Centralized Global Hotkeys Manager (`HotkeyManager.tsx`):
 * Reused in BOTH `SettingsView.tsx` (independent System Universal Hotkeys & App Hotkeys lists)
 * and `AppDetail.tsx` (single app scope).
 *
 * Features:
 * - Two-tier scope awareness (`scope: 'system' | 'app'`), backward-compatible via `resolveHotkeyScope`
 * - Enhanced rows with pre-input source micro-badges, 6-kind mixed workflow step chain,
 *   built-in hotkey protection (never deletable, rebindable + resettable), and 1-click Test Run (`▶`)
 * - Real-time conflict pre-check against ALL existing bindings AND macOS system-reserved shortcuts,
 *   with a 1-click "使用推荐组合" conflict-free shortcut suggestion chip
 * - Ultra-streamlined 1-step Add modal: ONLY "按下快捷键时做什么？" (`<QuickInputBox>`) + "录入快捷键";
 *   clicking "创建快捷键" plans via AI and saves immediately (with quiet "或手动配置 →" link)
 * - Edit modal with summary + Test Run + "一句话让 AI 修改方案" + collapsed-by-default "高级手动编辑"
 *   supporting all 6 pre-input sources and all 6 workflow step kinds
 */
import React, { useEffect, useId, useMemo, useRef, useState } from 'react'
import {
  WorkflowDagCanvas,
  linearStepsToDagGraph,
  type WorkflowDagNodeKind,
} from '../../packages/dsh-app-ui/dist/index.js'
import type { AppCenterApi } from './contract/slots'
import {
  AlertTriangleIcon,
  AppWindowIcon,
  ArrowDownIcon,
  ArrowUpIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ClipboardIcon,
  CloseIcon,
  EditIcon,
  ExternalLinkIcon,
  FloatingPanelIcon,
  GlobeIcon,
  KeyboardIcon,
  PlayIcon,
  PlusIcon,
  QuietSpinner,
  RotateCcwIcon,
  SparklesIcon,
  TrashIcon,
  WorkflowIcon,
  ZapIcon,
} from './icons'
import { formatText } from './locale'
import {
  getHotkeyInputDescriptor,
  QuickInputBox,
  renderHotkeyInputIcon,
} from './QuickInputBox'
import {
  ALL_HOTKEY_INPUT_SOURCES,
  resolveHotkeyScope,
  SYSTEM_HOTKEY_APP_ID,
  type AppCapabilityCatalogEntry,
  type AppModelRole,
  type AppSummary,
  type ExposedCapabilityInfo,
  type GlobalHotkeyAction,
  type GlobalHotkeyBinding,
  type HotkeyConflictInfo,
  type HotkeyInputSource,
  type HotkeyScope,
  type HotkeyWorkflowStep,
  type HotkeyWorkflowStepKind,
  type SpeechBridge,
  type TranslateFn,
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

/** Normalize shortcut strings into canonical sorted modifier + key form for conflict checks. */
export function normalizeShortcutCanonical(shortcut: string): string {
  const parts = shortcut
    .split('+')
    .map((p) => p.trim())
    .filter(Boolean)
  let hasCmd = false
  let hasOpt = false
  let hasCtrl = false
  let hasShift = false
  let key = ''

  for (const part of parts) {
    const lower = part.toLowerCase()
    if (lower === 'command' || lower === 'cmd' || lower === 'meta' || lower === 'commandorcontrol') {
      hasCmd = true
    } else if (lower === 'option' || lower === 'alt') {
      hasOpt = true
    } else if (lower === 'control' || lower === 'ctrl') {
      hasCtrl = true
    } else if (lower === 'shift') {
      hasShift = true
    } else if (lower === 'space' || part === ' ') {
      key = 'Space'
    } else if (lower === 'return' || lower === 'enter') {
      key = 'Return'
    } else if (lower === 'tab') {
      key = 'Tab'
    } else if (lower === 'escape' || lower === 'esc') {
      key = 'Escape'
    } else {
      key = part.length === 1 ? part.toUpperCase() : part
    }
  }

  if (!key) return ''
  const mods: string[] = []
  if (hasCmd) mods.push('Command')
  if (hasOpt) mods.push('Option')
  if (hasCtrl) mods.push('Control')
  if (hasShift) mods.push('Shift')
  return [...mods, key].join('+')
}

const MACOS_RESERVED_SHORTCUTS: Readonly<Record<string, string>> = {
  'Command+Space': 'Spotlight',
  'Command+Tab': 'App Switcher',
  'Command+Q': 'Quit',
  'Command+W': 'Close Window',
  'Command+C': 'Copy',
  'Command+V': 'Paste',
  'Command+X': 'Cut',
  'Command+Z': 'Undo',
  'Command+A': 'Select All',
  'Command+H': 'Hide',
  'Command+M': 'Minimize',
  'Command+Shift+3': 'Screenshot',
  'Command+Shift+4': 'Region Screenshot',
  'Command+Shift+5': 'Screenshot Toolbar',
}

const SUGGESTED_SHORTCUT_POOL: readonly string[] = [
  'Option+Shift+K',
  'Option+Shift+Space',
  'Option+Shift+S',
  'Option+Shift+T',
  'Option+Shift+D',
  'Option+Shift+A',
  'Option+Shift+F',
  'Option+Shift+G',
  'Option+Shift+N',
  'Option+Shift+R',
  'Option+Shift+E',
  'Option+Shift+P',
  'Option+Shift+W',
  'Option+Shift+1',
  'Option+Shift+2',
  'Option+Shift+3',
  'Control+Option+K',
  'Control+Option+S',
  'Control+Option+T',
  'Control+Option+Space',
]

export type ShortcutConflictCheck =
  | { kind: 'system'; reason: string }
  | { kind: 'binding'; binding: GlobalHotkeyBinding }
  | null

export function checkShortcutConflict(
  shortcut: string,
  allHotkeys: readonly GlobalHotkeyBinding[],
  excludeId?: string,
): ShortcutConflictCheck {
  const canonical = normalizeShortcutCanonical(shortcut)
  if (!canonical) return null

  const reservedReason = MACOS_RESERVED_SHORTCUTS[canonical]
  if (reservedReason) {
    return { kind: 'system', reason: reservedReason }
  }

  const matched = allHotkeys.find(
    (b) => b.id !== excludeId && normalizeShortcutCanonical(b.shortcut) === canonical,
  )
  if (matched) {
    return { kind: 'binding', binding: matched }
  }

  return null
}

export function suggestConflictFreeShortcut(
  allHotkeys: readonly GlobalHotkeyBinding[],
  excludeId?: string,
): string {
  for (const candidate of SUGGESTED_SHORTCUT_POOL) {
    if (!checkShortcutConflict(candidate, allHotkeys, excludeId)) {
      return candidate
    }
  }
  return 'Control+Option+Shift+K'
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

function resolveStepKind(step: Pick<HotkeyWorkflowStep, 'kind'>): HotkeyWorkflowStepKind {
  return step.kind ?? 'app-capability'
}

function stepKindLabelKey(kind: HotkeyWorkflowStepKind): string {
  switch (kind) {
    case 'ai-prompt':
      return 'hotkeysStepKind_aiPrompt'
    case 'delegate-dsh':
      return 'hotkeysStepKind_delegateDsh'
    case 'clipboard-write':
      return 'hotkeysStepKind_clipboardWrite'
    case 'open-app':
      return 'hotkeysStepKind_openApp'
    case 'toggle-floating':
      return 'hotkeysStepKind_toggleFloating'
    default:
      return 'hotkeysStepKind_appCapability'
  }
}

function renderStepKindIcon(
  kind: HotkeyWorkflowStepKind,
  size = 11,
  isUiRpc = false,
): React.ReactNode {
  switch (kind) {
    case 'ai-prompt':
      return <SparklesIcon size={size} />
    case 'delegate-dsh':
      return <ExternalLinkIcon size={size} />
    case 'clipboard-write':
      return <ClipboardIcon size={size} />
    case 'open-app':
      return <AppWindowIcon size={size} />
    case 'toggle-floating':
      return <FloatingPanelIcon size={size} />
    default:
      return isUiRpc ? <ExternalLinkIcon size={size} /> : <ZapIcon size={size} />
  }
}

function stepKindTone(
  kind: HotkeyWorkflowStepKind,
  isUiRpc = false,
): 'business' | 'success' | 'neutral' {
  if (kind === 'ai-prompt' || kind === 'delegate-dsh' || kind === 'toggle-floating') {
    return 'business'
  }
  if (kind === 'app-capability') {
    return isUiRpc ? 'business' : 'success'
  }
  return 'neutral'
}

function renderBindingIcon(binding: GlobalHotkeyBinding, size = 15) {
  if (resolveHotkeyScope(binding) === 'system') {
    const firstKind = binding.steps?.[0]?.kind
    if (firstKind === 'ai-prompt') return <SparklesIcon size={size} />
    if (firstKind === 'delegate-dsh') return <ExternalLinkIcon size={size} />
    return <GlobeIcon size={size} />
  }
  if (binding.action === 'toggle-floating') return <FloatingPanelIcon size={size} />
  if (binding.action === 'focus-app') return <AppWindowIcon size={size} />
  if (binding.action === 'workflow') return <WorkflowIcon size={size} />
  return <KeyboardIcon size={size} />
}

function bindingBadgeTone(binding: GlobalHotkeyBinding): 'business' | 'success' | 'neutral' {
  if (resolveHotkeyScope(binding) === 'system') return 'business'
  if (binding.action === 'toggle-floating') return 'business'
  if (binding.action === 'workflow') return 'success'
  return 'neutral'
}

interface DraftWorkflowStep {
  uid: string
  kind: HotkeyWorkflowStepKind
  appId: string
  action: string
  label: string
  inputText: string
  prompt: string
  systemPrompt: string
  includeImages: boolean
  showResult: boolean
  role: AppModelRole
  title: string
  text: string
}

function makeStepUid(): string {
  return `step_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`
}

function stepToDraft(step: HotkeyWorkflowStep): DraftWorkflowStep {
  const kind = resolveStepKind(step)
  const hasInput = step.input && Object.keys(step.input).length > 0
  return {
    uid: makeStepUid(),
    kind,
    appId: step.appId ?? '',
    action: step.action ?? '',
    label: step.label ?? '',
    inputText: hasInput ? JSON.stringify(step.input, null, 2) : '',
    prompt: step.prompt ?? '',
    systemPrompt: step.systemPrompt ?? '',
    includeImages: step.includeImages !== false,
    showResult: step.showResult !== false,
    role: step.role === 'auxiliary' ? 'auxiliary' : 'primary',
    title: step.title ?? '',
    text: step.text ?? '',
  }
}

function parseStepInput(
  raw: string,
): { ok: true; value?: Record<string, unknown> } | { ok: false } {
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

function draftStepsToWorkflowSteps(
  draftSteps: readonly DraftWorkflowStep[],
): { ok: true; steps: HotkeyWorkflowStep[] } | { ok: false; errorKey: string } {
  const result: HotkeyWorkflowStep[] = []
  for (const step of draftSteps) {
    const label = step.label.trim() || undefined
    if (step.kind === 'app-capability') {
      const parsed = parseStepInput(step.inputText)
      if (!parsed.ok) {
        return { ok: false, errorKey: 'hotkeysComposerWorkflowInputInvalid' }
      }
      result.push({
        kind: 'app-capability',
        appId: step.appId,
        action: step.action,
        ...(parsed.value ? { input: parsed.value } : {}),
        ...(label ? { label } : {}),
      })
    } else if (step.kind === 'ai-prompt') {
      result.push({
        kind: 'ai-prompt',
        prompt: step.prompt.trim() || '{{input.text}}',
        ...(step.systemPrompt.trim() ? { systemPrompt: step.systemPrompt.trim() } : {}),
        includeImages: step.includeImages,
        showResult: step.showResult,
        role: step.role,
        ...(label ? { label } : {}),
      })
    } else if (step.kind === 'delegate-dsh') {
      result.push({
        kind: 'delegate-dsh',
        prompt: step.prompt.trim() || '{{input.text}}',
        ...(step.title.trim() ? { title: step.title.trim() } : {}),
        includeImages: step.includeImages,
        ...(label ? { label } : {}),
      })
    } else if (step.kind === 'clipboard-write') {
      result.push({
        kind: 'clipboard-write',
        text: step.text.trim() || '{{prev.text}}',
        ...(label ? { label } : {}),
      })
    } else if (step.kind === 'open-app' || step.kind === 'toggle-floating') {
      result.push({
        kind: step.kind,
        appId: step.appId,
        ...(label ? { label } : {}),
      })
    }
  }
  return { ok: true, steps: result }
}

const ALL_STEP_KINDS: readonly HotkeyWorkflowStepKind[] = [
  'ai-prompt',
  'app-capability',
  'delegate-dsh',
  'clipboard-write',
  'open-app',
  'toggle-floating',
] as const

export interface HotkeyManagerProps {
  t: TranslateFn
  api?: AppCenterApi
  /** Complete global hotkey list (used for real-time cross-tier conflict detection). */
  hotkeys: readonly GlobalHotkeyBinding[]
  conflicts?: readonly HotkeyConflictInfo[]
  apps?: readonly AppSummary[]
  capabilityCatalog?: readonly AppCapabilityCatalogEntry[]
  exposedCapabilities?: readonly ExposedCapabilityInfo[]
  /** When set, shows only hotkeys of this tier (`'system'` or `'app'`). */
  scope?: HotkeyScope
  /** When set, shows only hotkeys for this app and binds newly created hotkeys to it. */
  filterAppId?: string
  defaultActionForNew?: GlobalHotkeyAction
  speechBridge?: SpeechBridge
  speechAvailable?: boolean
  busy?: boolean
  onNotify?: (kind: 'status' | 'error', text: string) => void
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
  scope,
  filterAppId,
  defaultActionForNew = 'focus-app',
  speechBridge,
  speechAvailable = false,
  busy = false,
  onNotify,
  onSaveBinding,
  onRemoveBinding,
}: HotkeyManagerProps) {
  const effectiveScope: HotkeyScope = filterAppId
    ? 'app'
    : scope === 'system'
      ? 'system'
      : scope === 'app'
        ? 'app'
        : 'app'
  const isSystemScope = effectiveScope === 'system'

  const [recordingId, setRecordingId] = useState<string | null>(null)
  const [testingId, setTestingId] = useState<string | null>(null)

  // Modal state
  const [composerOpen, setComposerOpen] = useState(false)
  const [editingBinding, setEditingBinding] = useState<GlobalHotkeyBinding | null>(null)
  const [addManualMode, setAddManualMode] = useState(false)
  const [editAdvancedOpen, setEditAdvancedOpen] = useState(false)

  // Draft fields
  const [draftAppId, setDraftAppId] = useState<string>(
    isSystemScope ? SYSTEM_HOTKEY_APP_ID : (filterAppId ?? ''),
  )
  const [draftAction, setDraftAction] = useState<GlobalHotkeyAction>(
    isSystemScope ? 'workflow' : defaultActionForNew,
  )
  const [draftLabel, setDraftLabel] = useState('')
  const [draftShortcut, setDraftShortcut] = useState('')
  const [draftPrompt, setDraftPrompt] = useState('')
  const [draftInputs, setDraftInputs] = useState<HotkeyInputSource[]>([])
  const [draftSteps, setDraftSteps] = useState<DraftWorkflowStep[]>([])

  // Edit mode: one-sentence AI modify
  const [editAiPrompt, setEditAiPrompt] = useState('')
  const [aiModifyNotice, setAiModifyNotice] = useState<string | null>(null)

  // Advanced step adder
  const [newStepKind, setNewStepKind] = useState<HotkeyWorkflowStepKind>('ai-prompt')
  const [selectedPickerCap, setSelectedPickerCap] = useState('')

  // Recording / submission state
  const [composerRecording, setComposerRecording] = useState(false)
  const [planning, setPlanning] = useState(false)
  const [savingComposer, setSavingComposer] = useState(false)
  const [composerError, setComposerError] = useState<string | null>(null)

  const composerDialogRef = useRef<HTMLDialogElement | null>(null)
  const composerTitleId = useId()

  // Filter rows according to tier / appId
  const visibleBindings = useMemo(() => {
    if (filterAppId) {
      return hotkeys.filter(
        (b) => b.appId === filterAppId && resolveHotkeyScope(b) === 'app',
      )
    }
    if (scope === 'system') {
      return hotkeys.filter((b) => resolveHotkeyScope(b) === 'system')
    }
    if (scope === 'app') {
      return hotkeys.filter((b) => resolveHotkeyScope(b) === 'app')
    }
    return hotkeys
  }, [hotkeys, filterAppId, scope])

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

  // Deduplicated target apps for open-app / toggle-floating steps (works even when `apps` prop is omitted)
  const targetAppOptions = useMemo(() => {
    const seen = new Set<string>()
    const list: Array<{ id: string; name: string }> = []
    const push = (id?: string, name?: string) => {
      if (!id || id === SYSTEM_HOTKEY_APP_ID || seen.has(id)) return
      seen.add(id)
      list.push({ id, name: name || appNameMap.get(id) || id })
    }
    for (const app of apps) push(app.id, app.name)
    for (const entry of capabilityCatalog) push(entry.appId, entry.appName)
    for (const cap of exposedCapabilities) push(cap.appId, cap.appName)
    if (filterAppId) push(filterAppId, appNameMap.get(filterAppId))
    return list
  }, [apps, capabilityCatalog, exposedCapabilities, filterAppId, appNameMap])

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

  // Callable capabilities for the current scope/app in the Advanced editor
  const { selfCaps, otherCaps } = useMemo(() => {
    const selfList: ExposedCapabilityInfo[] = []
    const otherList: ExposedCapabilityInfo[] = []
    const seenSelf = new Set<string>()
    const seenOther = new Set<string>()

    if (isSystemScope) {
      for (const entry of capabilityCatalog) {
        for (const cap of entry.capabilities) {
          if (cap.exposure.allowOtherApps !== false) {
            const key = `${entry.appId}::${cap.action}`
            if (!seenOther.has(key)) {
              seenOther.add(key)
              otherList.push(cap)
            }
          }
        }
      }
      for (const cap of exposedCapabilities) {
        if (cap.exposure.allowOtherApps !== false) {
          const key = `${cap.appId}::${cap.action}`
          if (!seenOther.has(key)) {
            seenOther.add(key)
            otherList.push(cap)
          }
        }
      }
      return { selfCaps: selfList, otherCaps: otherList }
    }

    const activeAppId = filterAppId || draftAppId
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
  }, [isSystemScope, filterAppId, draftAppId, exposedCapabilities, capabilityCatalog])

  const allCallableCaps = useMemo(() => [...selfCaps, ...otherCaps], [selfCaps, otherCaps])

  // Quick inspiration chips tailored to system vs app scope
  const inspirationChips = useMemo(() => {
    if (isSystemScope) {
      return [
        t('hotkeysInspireSystem1'),
        t('hotkeysInspireSystem2'),
        t('hotkeysInspireSystem3'),
        t('hotkeysInspireSystem4'),
      ]
    }
    const chips: string[] = []
    if (selfCaps.length >= 2) {
      const first = selfCaps[0]
      const second = selfCaps[1]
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
    } else if (selfCaps.length === 1) {
      const only = selfCaps[0]
      chips.push(
        formatText(t, 'hotkeysComposerExampleSingle', {
          action: only.title || only.action,
        }),
      )
    } else if (otherCaps.length >= 1) {
      const first = otherCaps[0]
      chips.push(
        formatText(t, 'hotkeysComposerExampleSingle', {
          action: first.title || first.action,
        }),
      )
    }
    return chips
  }, [isSystemScope, selfCaps, otherCaps, t])

  // Real-time conflict check on the composer's draftShortcut
  const draftConflict = useMemo(
    () => checkShortcutConflict(draftShortcut, hotkeys, editingBinding?.id),
    [draftShortcut, hotkeys, editingBinding?.id],
  )

  const suggestedShortcut = useMemo(
    () => suggestConflictFreeShortcut(hotkeys, editingBinding?.id),
    [hotkeys, editingBinding?.id],
  )

  const canOpenAdd = isSystemScope || Boolean(filterAppId || apps.length > 0)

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
      if (!target || target.shortcut === nextShortcut) return

      const conflict = checkShortcutConflict(nextShortcut, hotkeys, target.id)
      if (conflict?.kind === 'system') {
        onNotify?.(
          'error',
          formatText(t, 'hotkeysConflictWithSystem', { reason: conflict.reason }),
        )
        return
      }
      void onSaveBinding({ ...target, shortcut: nextShortcut })
    }

    const onBlur = () => setRecordingId(null)

    window.addEventListener('keydown', onKeyDown, true)
    window.addEventListener('blur', onBlur)
    return () => {
      window.removeEventListener('keydown', onKeyDown, true)
      window.removeEventListener('blur', onBlur)
    }
  }, [recordingId, visibleBindings, hotkeys, onSaveBinding, onNotify, t])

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
    const fallbackAppId = isSystemScope
      ? SYSTEM_HOTKEY_APP_ID
      : filterAppId
        || apps.find((a) => capabilityCatalog.some((c) => c.appId === a.id && c.capabilities.length > 0))?.id
        || apps[0]?.id
        || ''
    setEditingBinding(null)
    setAddManualMode(false)
    setEditAdvancedOpen(false)
    setDraftAppId(fallbackAppId)
    setDraftAction(isSystemScope ? 'workflow' : defaultActionForNew)
    setDraftLabel('')
    setDraftShortcut('')
    setDraftPrompt('')
    setDraftInputs([])
    setDraftSteps([])
    setEditAiPrompt('')
    setAiModifyNotice(null)
    setNewStepKind('ai-prompt')
    setSelectedPickerCap('')
    setComposerError(null)
    setComposerRecording(false)
    setComposerOpen(true)
  }

  const openEditComposer = (binding: GlobalHotkeyBinding) => {
    if (binding.builtin) return
    setRecordingId(null)
    setEditingBinding(binding)
    setAddManualMode(false)
    setEditAdvancedOpen(false)
    setDraftAppId(binding.appId)
    setDraftAction(binding.action)
    setDraftLabel(binding.label || '')
    setDraftShortcut(binding.shortcut || '')
    setDraftPrompt(binding.prompt || '')
    setDraftInputs(Array.isArray(binding.inputs) ? [...binding.inputs] : [])
    setDraftSteps((binding.steps ?? []).map(stepToDraft))
    setEditAiPrompt('')
    setAiModifyNotice(null)
    setNewStepKind('ai-prompt')
    setSelectedPickerCap('')
    setComposerError(null)
    setComposerRecording(false)
    setComposerOpen(true)
  }

  const closeComposer = () => {
    setComposerRecording(false)
    setComposerOpen(false)
  }

  const toggleDraftInput = (source: HotkeyInputSource) => {
    setDraftInputs((prev) =>
      prev.includes(source) ? prev.filter((item) => item !== source) : [...prev, source],
    )
  }

  const handleTestHotkey = async (binding: GlobalHotkeyBinding) => {
    if (!api?.testHotkey || testingId !== null) return
    setTestingId(binding.id)
    try {
      const res = await api.testHotkey({ id: binding.id })
      if (res.ok) {
        onNotify?.(
          'status',
          formatText(t, 'hotkeysTestTriggered', {
            name: binding.label || t(actionLabelKey(binding.action)),
          }),
        )
      } else {
        onNotify?.(
          'error',
          formatText(t, 'hotkeysTestError', { error: res.error || 'Unknown error' }),
        )
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      onNotify?.('error', formatText(t, 'hotkeysTestError', { error: msg }))
    } finally {
      setTestingId(null)
    }
  }

  /**
   * One-Step Add Flow:
   * User enters what to do + shortcut -> click "创建快捷键" -> AI plans label/inputs/steps/action ->
   * saves immediately and closes modal!
   */
  const handleOneStepCreate = async () => {
    const activeScope: HotkeyScope = isSystemScope ? 'system' : 'app'
    const activeAppId = isSystemScope ? SYSTEM_HOTKEY_APP_ID : (filterAppId || draftAppId)
    const instruction = draftPrompt.trim()

    if (!isSystemScope && !activeAppId) {
      setComposerError(t('hotkeysComposerNeedApp'))
      return
    }
    if (!instruction) {
      setComposerError(t('hotkeysComposerNeedPrompt'))
      return
    }
    if (!draftShortcut.trim()) {
      setComposerError(t('hotkeysComposerNeedShortcut'))
      return
    }
    if (draftConflict?.kind === 'system') {
      setComposerError(
        formatText(t, 'hotkeysConflictWithSystem', { reason: draftConflict.reason }),
      )
      return
    }
    if (!api?.planHotkeyWorkflow) {
      setComposerError(t('hotkeysComposerAiNoCapsHint'))
      return
    }

    setPlanning(true)
    setComposerError(null)
    try {
      const planned = await api.planHotkeyWorkflow({
        scope: activeScope,
        appId: activeAppId,
        instruction,
        ...(draftInputs.length > 0 ? { inputsHint: draftInputs } : {}),
      })

      const finalAction: GlobalHotkeyAction = planned.action || 'workflow'
      const finalInputs: HotkeyInputSource[] | undefined =
        planned.inputs && planned.inputs.length > 0
          ? planned.inputs
          : draftInputs.length > 0
            ? draftInputs
            : undefined
      const finalSteps: HotkeyWorkflowStep[] | undefined =
        planned.steps && planned.steps.length > 0 ? planned.steps : undefined
      const finalLabel =
        planned.label?.trim()
        || instruction.slice(0, 20)
        || t(actionLabelKey(finalAction))

      const binding: GlobalHotkeyBinding = {
        id: `${activeScope === 'system' ? 'sys' : activeAppId}:${finalAction}:${Date.now().toString(36)}`,
        scope: activeScope,
        appId: activeAppId,
        shortcut: draftShortcut.trim(),
        action: finalAction,
        label: finalLabel,
        enabled: true,
        prompt: instruction,
        ...(finalInputs ? { inputs: finalInputs } : {}),
        ...(finalSteps ? { steps: finalSteps } : {}),
      }

      await onSaveBinding(binding)
      closeComposer()
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setComposerError(formatText(t, 'hotkeysComposerAiError', { error: msg }))
    } finally {
      setPlanning(false)
    }
  }

  /**
   * Edit Mode: "One-Sentence AI Modify" -> updates current draft smoothly with existingBinding context.
   */
  const handleEditAiModify = async () => {
    const instruction = editAiPrompt.trim()
    if (!instruction || !api?.planHotkeyWorkflow || planning) return
    const activeScope: HotkeyScope = editingBinding
      ? resolveHotkeyScope(editingBinding)
      : effectiveScope
    const activeAppId = activeScope === 'system'
      ? SYSTEM_HOTKEY_APP_ID
      : (filterAppId || draftAppId)

    setPlanning(true)
    setComposerError(null)
    setAiModifyNotice(null)
    try {
      const stepsRes = draftStepsToWorkflowSteps(draftSteps)
      const currentExisting: GlobalHotkeyBinding = {
        id: editingBinding?.id || 'draft',
        scope: activeScope,
        appId: activeAppId,
        shortcut: draftShortcut || editingBinding?.shortcut || '',
        action: draftAction,
        label: draftLabel || editingBinding?.label || '',
        enabled: editingBinding?.enabled ?? true,
        ...(draftPrompt ? { prompt: draftPrompt } : {}),
        ...(draftInputs.length > 0 ? { inputs: draftInputs } : {}),
        ...(stepsRes.ok && stepsRes.steps.length > 0 ? { steps: stepsRes.steps } : {}),
      }

      const planned = await api.planHotkeyWorkflow({
        scope: activeScope,
        appId: activeAppId,
        instruction,
        ...(draftInputs.length > 0 ? { inputsHint: draftInputs } : {}),
        existingBinding: currentExisting,
      })

      if (planned.label?.trim()) setDraftLabel(planned.label.trim())
      if (planned.action) setDraftAction(planned.action)
      if (Array.isArray(planned.inputs)) setDraftInputs(planned.inputs)
      if (Array.isArray(planned.steps)) setDraftSteps(planned.steps.map(stepToDraft))
      setDraftPrompt(instruction)
      setEditAiPrompt('')
      setAiModifyNotice(planned.summary?.trim() || t('hotkeysComposerEditAiUpdated'))
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setComposerError(formatText(t, 'hotkeysComposerAiError', { error: msg }))
    } finally {
      setPlanning(false)
    }
  }

  /**
   * Manual Save (used in Edit Mode & Add-Manual Mode).
   */
  const handleSaveManualComposer = async () => {
    const activeScope: HotkeyScope = editingBinding
      ? resolveHotkeyScope(editingBinding)
      : effectiveScope
    const activeAppId = activeScope === 'system'
      ? SYSTEM_HOTKEY_APP_ID
      : (filterAppId || draftAppId)

    if (activeScope === 'app' && !activeAppId) {
      setComposerError(t('hotkeysComposerNeedApp'))
      return
    }
    if (!draftShortcut.trim()) {
      setComposerError(t('hotkeysComposerNeedShortcut'))
      return
    }
    if (draftConflict?.kind === 'system') {
      setComposerError(
        formatText(t, 'hotkeysConflictWithSystem', { reason: draftConflict.reason }),
      )
      return
    }

    const effectiveAction: GlobalHotkeyAction =
      activeScope === 'system' ? 'workflow' : draftAction

    let normalizedSteps: HotkeyWorkflowStep[] | undefined
    if (effectiveAction === 'workflow') {
      if (draftSteps.length === 0) {
        setComposerError(t('hotkeysComposerNeedSteps'))
        return
      }
      const converted = draftStepsToWorkflowSteps(draftSteps)
      if (!converted.ok) {
        setComposerError(t(converted.errorKey))
        return
      }
      normalizedSteps = converted.steps
    }

    const finalLabel =
      draftLabel.trim()
      || (effectiveAction === 'workflow' && normalizedSteps && normalizedSteps.length > 0
        ? normalizedSteps.map((s) => formatStepDisplayName(s)).join(' → ')
        : t(actionLabelKey(effectiveAction)))

    const binding: GlobalHotkeyBinding = {
      id:
        editingBinding?.id
        || `${activeScope === 'system' ? 'sys' : activeAppId}:${effectiveAction}:${Date.now().toString(36)}`,
      scope: activeScope,
      appId: activeAppId,
      shortcut: draftShortcut.trim(),
      action: effectiveAction,
      label: finalLabel,
      enabled: editingBinding ? editingBinding.enabled : true,
      ...(draftPrompt.trim() ? { prompt: draftPrompt.trim() } : {}),
      ...(draftInputs.length > 0 ? { inputs: draftInputs } : {}),
      ...(effectiveAction === 'workflow' && normalizedSteps ? { steps: normalizedSteps } : {}),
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

  const handleAddManualStep = () => {
    const defaultTargetAppId =
      (!isSystemScope ? (filterAppId || draftAppId) : targetAppOptions[0]?.id)
      || targetAppOptions[0]?.id
      || ''

    if (newStepKind === 'app-capability') {
      const key =
        selectedPickerCap
        || (allCallableCaps[0] ? `${allCallableCaps[0].appId}::${allCallableCaps[0].action}` : '')
      const cap = key ? capabilityLookup.get(key) : undefined
      setDraftSteps((prev) => [
        ...prev,
        {
          uid: makeStepUid(),
          kind: 'app-capability',
          appId: cap?.appId ?? defaultTargetAppId,
          action: cap?.action ?? '',
          label: cap?.title || cap?.action || t('hotkeysStepKind_appCapability'),
          inputText: '',
          prompt: '',
          systemPrompt: '',
          includeImages: true,
          showResult: true,
          role: 'primary',
          title: '',
          text: '',
        },
      ])
    } else if (newStepKind === 'ai-prompt') {
      setDraftSteps((prev) => [
        ...prev,
        {
          uid: makeStepUid(),
          kind: 'ai-prompt',
          appId: '',
          action: '',
          label: t('hotkeysStepKind_aiPrompt'),
          inputText: '',
          prompt: '{{input.text}}',
          systemPrompt: '',
          includeImages: true,
          showResult: true,
          role: 'primary',
          title: '',
          text: '',
        },
      ])
    } else if (newStepKind === 'delegate-dsh') {
      setDraftSteps((prev) => [
        ...prev,
        {
          uid: makeStepUid(),
          kind: 'delegate-dsh',
          appId: '',
          action: '',
          label: t('hotkeysStepKind_delegateDsh'),
          inputText: '',
          prompt: '{{input.text}}',
          systemPrompt: '',
          includeImages: true,
          showResult: true,
          role: 'primary',
          title: '',
          text: '',
        },
      ])
    } else if (newStepKind === 'clipboard-write') {
      setDraftSteps((prev) => [
        ...prev,
        {
          uid: makeStepUid(),
          kind: 'clipboard-write',
          appId: '',
          action: '',
          label: t('hotkeysStepKind_clipboardWrite'),
          inputText: '',
          prompt: '',
          systemPrompt: '',
          includeImages: false,
          showResult: false,
          role: 'primary',
          title: '',
          text: '{{prev.text}}',
        },
      ])
    } else {
      // open-app or toggle-floating
      setDraftSteps((prev) => [
        ...prev,
        {
          uid: makeStepUid(),
          kind: newStepKind,
          appId: defaultTargetAppId,
          action: '',
          label: t(stepKindLabelKey(newStepKind)),
          inputText: '',
          prompt: '',
          systemPrompt: '',
          includeImages: false,
          showResult: false,
          role: 'primary',
          title: '',
          text: '',
        },
      ])
    }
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

  const handlePatchStep = (uid: string, patch: Partial<DraftWorkflowStep>) => {
    setDraftSteps((prev) => prev.map((s) => (s.uid === uid ? { ...s, ...patch } : s)))
  }

  const formatStepDisplayName = (step: HotkeyWorkflowStep): string => {
    const kind = resolveStepKind(step)
    if (step.label?.trim()) return step.label.trim()
    if (kind === 'app-capability') {
      const cap = step.appId && step.action ? capabilityLookup.get(`${step.appId}::${step.action}`) : undefined
      return cap?.title || step.action || t('hotkeysStepKind_appCapability')
    }
    if (kind === 'open-app' || kind === 'toggle-floating') {
      const name = step.appId ? appNameMap.get(step.appId) || step.appId : ''
      return name ? `${t(stepKindLabelKey(kind))} ${name}` : t(stepKindLabelKey(kind))
    }
    return t(stepKindLabelKey(kind))
  }

  const mapHotkeyStepKindToDagKind = (kind: HotkeyWorkflowStepKind): WorkflowDagNodeKind => {
    switch (kind) {
      case 'app-capability':
        return 'app-action'
      case 'ai-prompt':
        return 'ai-prompt'
      case 'delegate-dsh':
        return 'agent'
      case 'clipboard-write':
        return 'clipboard'
      case 'open-app':
      case 'toggle-floating':
      default:
        return 'trigger'
    }
  }

  const renderStepChain = (steps: readonly HotkeyWorkflowStep[], fallbackText?: string) => {
    if (steps.length === 0) {
      return fallbackText ? <span>{fallbackText}</span> : null
    }
    const dagGraph = linearStepsToDagGraph(
      steps.map((step, idx) => {
        const kind = resolveStepKind(step)
        return {
          id: `hk-step-${idx}`,
          kind: mapHotkeyStepKindToDagKind(kind),
          title: formatStepDisplayName(step),
          badge: t(stepKindLabelKey(kind)),
        }
      }),
    )
    return (
      <div className="dui-root dsh-app-center-hotkey-dag-wrap">
        <WorkflowDagCanvas mode="compact" readOnly graph={dagGraph} />
      </div>
    )
  }

  const renderInputBadges = (inputs?: readonly HotkeyInputSource[]) => {
    if (!inputs || inputs.length === 0) return null
    return (
      <span className="dsh-app-center-hotkey-inputs-strip">
        {inputs.map((source) => {
          const desc = getHotkeyInputDescriptor(source)
          return (
            <span
              key={source}
              className="dsh-app-center-hotkey-input-badge"
              title={t(desc.hintKey)}
            >
              {renderHotkeyInputIcon(source, 10)}
              <span>{t(desc.labelKey)}</span>
            </span>
          )
        })}
      </span>
    )
  }

  const renderShortcutRecorderWithConflict = () => (
    <div className="dsh-app-center-field">
      <span className="dsh-app-center-field-label">{t('hotkeysComposerShortcutLabel')}</span>
      <button
        type="button"
        className="dsh-app-center-hotkey-recorder dsh-app-center-hotkey-recorder-lg dsh-app-center-num"
        data-recording={composerRecording ? 'true' : undefined}
        data-conflict={draftConflict ? 'true' : undefined}
        title={composerRecording ? t('hotkeysRecordCancel') : t('hotkeysRecordClickHint')}
        onClick={() => setComposerRecording((cur) => !cur)}
      >
        <KeyboardIcon size={14} />
        <span>
          {composerRecording
            ? t('hotkeysRecordPrompt')
            : draftShortcut
              ? formatShortcutDisplay(draftShortcut)
              : t('hotkeysComposerShortcutEmpty')}
        </span>
      </button>

      {draftConflict && (
        <div className="dsh-app-center-conflict-bar" role="status">
          <span className="dsh-app-center-conflict-text">
            <AlertTriangleIcon size={13} />
            <span>
              {draftConflict.kind === 'system'
                ? formatText(t, 'hotkeysConflictWithSystem', { reason: draftConflict.reason })
                : formatText(t, 'hotkeysConflictWithBinding', {
                    name:
                      draftConflict.binding.label
                      || appNameMap.get(draftConflict.binding.appId)
                      || draftConflict.binding.shortcut,
                  })}
            </span>
          </span>
          <button
            type="button"
            className="dsh-app-center-conflict-suggest-chip dsh-app-center-num"
            onClick={() => {
              setDraftShortcut(suggestedShortcut)
              setComposerError(null)
            }}
          >
            {formatText(t, 'hotkeysConflictUseSuggested', {
              shortcut: formatShortcutDisplay(suggestedShortcut),
            })}
          </button>
        </div>
      )}
    </div>
  )

  const renderAdvancedManualFields = (activeScope: HotkeyScope) => (
    <div className="dsh-app-center-composer-pane">
      {/* Label */}
      <div className="dsh-app-center-field">
        <label className="dsh-app-center-field-label" htmlFor={`${composerTitleId}-label`}>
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

      {/* 6 Pre-input sources */}
      <div className="dsh-app-center-input-sources">
        <div className="dsh-app-center-input-sources-head">
          <span className="dsh-app-center-input-sources-label">
            {t('hotkeysComposerInputsLabel')}
          </span>
          <span className="dsh-app-center-input-sources-hint dsh-app-center-num">
            {draftInputs.length === 0
              ? t('hotkeysComposerInputsAutoHint')
              : formatText(t, 'hotkeysComposerInputsSelectedCount', { count: draftInputs.length })}
          </span>
        </div>
        <div className="dsh-app-center-input-source-chips" role="group">
          {ALL_HOTKEY_INPUT_SOURCES.map((source) => {
            const desc = getHotkeyInputDescriptor(source)
            const active = draftInputs.includes(source)
            return (
              <button
                key={source}
                type="button"
                className="dsh-app-center-source-chip"
                aria-pressed={active}
                data-active={active ? 'true' : undefined}
                title={t(desc.hintKey)}
                onClick={() => toggleDraftInput(source)}
              >
                {renderHotkeyInputIcon(source, 12)}
                <span>{t(desc.labelKey)}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Action type (only for app scope; system scope is always workflow) */}
      {activeScope === 'app' && (
        <div className="dsh-app-center-field">
          <span className="dsh-app-center-field-label">{t('hotkeysComposerActionTypeLabel')}</span>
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
      )}

      {/* Multi-step workflow editor supporting all 6 step kinds */}
      {(activeScope === 'system' || draftAction === 'workflow') && (
        <div className="dsh-app-center-field">
          <span className="dsh-app-center-field-label">
            {t('hotkeysComposerWorkflowStepsLabel')}
          </span>

          <div className="dsh-app-center-input-row">
            <select
              className="dsh-app-center-select-input"
              value={newStepKind}
              aria-label={t('hotkeysStepAddKindLabel')}
              onChange={(e) => setNewStepKind(e.target.value as HotkeyWorkflowStepKind)}
            >
              {ALL_STEP_KINDS.map((kind) => (
                <option key={kind} value={kind}>
                  {t(stepKindLabelKey(kind))}
                </option>
              ))}
            </select>

            {newStepKind === 'app-capability' && (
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
                        {cap.title || cap.action}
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
                        {appNameMap.get(cap.appId) || cap.appId} · {cap.title || cap.action}
                      </option>
                    ))}
                  </optgroup>
                )}
              </select>
            )}

            <button
              type="button"
              className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
              disabled={newStepKind === 'app-capability' && allCallableCaps.length === 0}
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
                const cap =
                  step.kind === 'app-capability' && step.appId && step.action
                    ? capabilityLookup.get(`${step.appId}::${step.action}`)
                    : undefined
                const isUiRpc = cap?.mode === 'ui-rpc'
                const inputValid =
                  step.kind !== 'app-capability' || parseStepInput(step.inputText).ok

                return (
                  <div key={step.uid} className="dsh-app-center-workflow-step-card">
                    <div className="dsh-app-center-workflow-step-head">
                      <div className="dsh-app-center-workflow-step-head-left">
                        <span className="dsh-app-center-plan-step-num dsh-app-center-num">
                          {idx + 1}
                        </span>
                        <span
                          className="dsh-app-center-mode-badge"
                          data-tone={stepKindTone(step.kind, isUiRpc)}
                        >
                          {renderStepKindIcon(step.kind, 11, isUiRpc)}
                          <span>{t(stepKindLabelKey(step.kind))}</span>
                        </span>
                        <input
                          type="text"
                          className="dsh-app-center-step-label-inline"
                          value={step.label}
                          placeholder={t(stepKindLabelKey(step.kind))}
                          onChange={(e) => handlePatchStep(step.uid, { label: e.target.value })}
                        />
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
                      {step.kind === 'ai-prompt' && (
                        <>
                          <div className="dsh-app-center-field-head">
                            <span className="dsh-app-center-field-label">
                              {t('hotkeysStepPromptLabel')}
                            </span>
                            <span className="dsh-app-center-field-hint">
                              {t('hotkeysStepTemplateHint')}
                            </span>
                          </div>
                          <textarea
                            className="dsh-app-center-textarea-input"
                            rows={3}
                            placeholder={t('hotkeysStepPromptPlaceholder')}
                            value={step.prompt}
                            onChange={(e) => handlePatchStep(step.uid, { prompt: e.target.value })}
                          />
                          <div className="dsh-app-center-field-grid-2">
                            <input
                              type="text"
                              className="dsh-app-center-text-input"
                              placeholder={t('hotkeysStepSystemPromptPlaceholder')}
                              value={step.systemPrompt}
                              onChange={(e) =>
                                handlePatchStep(step.uid, { systemPrompt: e.target.value })
                              }
                            />
                            <select
                              className="dsh-app-center-select-input"
                              value={step.role}
                              aria-label={t('hotkeysStepRoleLabel')}
                              onChange={(e) =>
                                handlePatchStep(step.uid, {
                                  role: e.target.value === 'auxiliary' ? 'auxiliary' : 'primary',
                                })
                              }
                            >
                              <option value="primary">{t('hotkeysStepRolePrimary')}</option>
                              <option value="auxiliary">{t('hotkeysStepRoleAuxiliary')}</option>
                            </select>
                          </div>
                          <div className="dsh-app-center-step-checks">
                            <label className="dsh-app-center-checkbox-row">
                              <input
                                type="checkbox"
                                checked={step.includeImages}
                                onChange={(e) =>
                                  handlePatchStep(step.uid, { includeImages: e.target.checked })
                                }
                              />
                              <span>{t('hotkeysStepIncludeImages')}</span>
                            </label>
                            <label className="dsh-app-center-checkbox-row">
                              <input
                                type="checkbox"
                                checked={step.showResult}
                                onChange={(e) =>
                                  handlePatchStep(step.uid, { showResult: e.target.checked })
                                }
                              />
                              <span>{t('hotkeysStepShowResult')}</span>
                            </label>
                          </div>
                        </>
                      )}

                      {step.kind === 'delegate-dsh' && (
                        <>
                          <div className="dsh-app-center-field-head">
                            <span className="dsh-app-center-field-label">
                              {t('hotkeysStepPromptLabel')}
                            </span>
                            <span className="dsh-app-center-field-hint">
                              {t('hotkeysStepTemplateHint')}
                            </span>
                          </div>
                          <textarea
                            className="dsh-app-center-textarea-input"
                            rows={3}
                            placeholder={t('hotkeysStepPromptPlaceholder')}
                            value={step.prompt}
                            onChange={(e) => handlePatchStep(step.uid, { prompt: e.target.value })}
                          />
                          <div className="dsh-app-center-step-checks">
                            <input
                              type="text"
                              className="dsh-app-center-text-input"
                              placeholder={t('hotkeysStepDelegateTitlePlaceholder')}
                              value={step.title}
                              onChange={(e) =>
                                handlePatchStep(step.uid, { title: e.target.value })
                              }
                            />
                            <label className="dsh-app-center-checkbox-row">
                              <input
                                type="checkbox"
                                checked={step.includeImages}
                                onChange={(e) =>
                                  handlePatchStep(step.uid, { includeImages: e.target.checked })
                                }
                              />
                              <span>{t('hotkeysStepIncludeImages')}</span>
                            </label>
                          </div>
                        </>
                      )}

                      {step.kind === 'clipboard-write' && (
                        <>
                          <div className="dsh-app-center-field-head">
                            <span className="dsh-app-center-field-label">
                              {t('hotkeysStepClipboardTextLabel')}
                            </span>
                            <span className="dsh-app-center-field-hint">
                              {t('hotkeysStepTemplateHint')}
                            </span>
                          </div>
                          <input
                            type="text"
                            className="dsh-app-center-text-input dsh-app-center-mono"
                            placeholder={t('hotkeysStepClipboardTextPlaceholder')}
                            value={step.text}
                            onChange={(e) => handlePatchStep(step.uid, { text: e.target.value })}
                          />
                        </>
                      )}

                      {(step.kind === 'open-app' || step.kind === 'toggle-floating') && (
                        <div className="dsh-app-center-field">
                          <span className="dsh-app-center-field-label">
                            {t('hotkeysStepTargetAppLabel')}
                          </span>
                          <select
                            className="dsh-app-center-select-input"
                            value={step.appId}
                            onChange={(e) => handlePatchStep(step.uid, { appId: e.target.value })}
                          >
                            {step.appId && !targetAppOptions.some((o) => o.id === step.appId) && (
                              <option value={step.appId}>
                                {appNameMap.get(step.appId) || step.appId}
                              </option>
                            )}
                            {targetAppOptions.map((opt) => (
                              <option key={opt.id} value={opt.id}>
                                {opt.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}

                      {step.kind === 'app-capability' && (
                        <>
                          <select
                            className="dsh-app-center-select-input"
                            value={step.appId && step.action ? `${step.appId}::${step.action}` : ''}
                            onChange={(e) => {
                              const [nextAppId, nextAction] = e.target.value.split('::')
                              if (nextAppId && nextAction) {
                                const nextCap = capabilityLookup.get(e.target.value)
                                handlePatchStep(step.uid, {
                                  appId: nextAppId,
                                  action: nextAction,
                                  label: nextCap?.title || nextAction,
                                })
                              }
                            }}
                          >
                            {allCallableCaps.map((c) => (
                              <option key={`${c.appId}::${c.action}`} value={`${c.appId}::${c.action}`}>
                                {(appNameMap.get(c.appId) || c.appId)} · {c.title || c.action}
                              </option>
                            ))}
                          </select>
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
                            rows={3}
                            placeholder={t('hotkeysComposerWorkflowInputPlaceholder')}
                            value={step.inputText}
                            data-invalid={!inputValid ? 'true' : undefined}
                            onChange={(e) =>
                              handlePatchStep(step.uid, { inputText: e.target.value })
                            }
                          />
                          {!inputValid && (
                            <span className="dsh-app-center-field-error">
                              {t('hotkeysComposerWorkflowInputInvalid')}
                            </span>
                          )}
                        </>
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
  )

  const addBtnLabel = isSystemScope
    ? t('hotkeysSystemAddBtn')
    : filterAppId
      ? t('hotkeysAddForApp')
      : t('hotkeysAppAddBtn')

  const emptyLabel = isSystemScope
    ? t('hotkeysSystemEmpty')
    : filterAppId
      ? t('hotkeysAppEmpty')
      : t('hotkeysEmpty')

  const isEditing = editingBinding !== null
  const isSplitAdvanced = isEditing && editAdvancedOpen
  const activeModalScope: HotkeyScope = editingBinding
    ? resolveHotkeyScope(editingBinding)
    : effectiveScope
  const currentDraftStepsPreview = useMemo(() => {
    const res = draftStepsToWorkflowSteps(draftSteps)
    return res.ok ? res.steps : []
  }, [draftSteps])

  return (
    <div className="dsh-app-center-settings-card">
      {visibleBindings.length === 0 ? (
        <div className="dsh-app-center-hotkey-empty">
          <span className="dsh-app-center-hotkey-empty-text">{emptyLabel}</span>
          {canOpenAdd && (
            <button
              type="button"
              className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
              disabled={busy}
              onClick={openAddComposer}
            >
              <PlusIcon size={12} />
              <span>{addBtnLabel}</span>
            </button>
          )}
        </div>
      ) : (
        <>
          {visibleBindings.map((binding) => {
            const conflict = conflictMap.get(binding.id)
            const isRecording = recordingId === binding.id
            const isTesting = testingId === binding.id
            const bindingScope = resolveHotkeyScope(binding)
            const appName = appNameMap.get(binding.appId) || binding.appId
            const isBuiltin = binding.builtin === true
            const canResetDefault = Boolean(
              isBuiltin
              && binding.defaultShortcut
              && binding.shortcut !== binding.defaultShortcut,
            )
            const hasInputs = Array.isArray(binding.inputs) && binding.inputs.length > 0
            const hasSteps = Array.isArray(binding.steps) && binding.steps.length > 0

            return (
              <div
                key={binding.id}
                className="dsh-app-center-settings-row dsh-app-center-hotkey-row"
              >
                <div className="dsh-app-center-row-lead">
                  <span
                    className="dsh-app-center-row-badge"
                    data-tone={bindingBadgeTone(binding)}
                    aria-hidden="true"
                  >
                    {renderBindingIcon(binding, 15)}
                  </span>

                  <div className="dsh-app-center-settings-row-info">
                    <div className="dsh-app-center-settings-row-title-line">
                      {bindingScope === 'app' && !filterAppId && (
                        <span className="dsh-app-center-settings-row-title">{appName}</span>
                      )}
                      <span
                        className={
                          bindingScope === 'system' || filterAppId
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

                    <div className="dsh-app-center-settings-row-desc dsh-app-center-hotkey-subline">
                      {conflict ? (
                        <span>{conflict.error}</span>
                      ) : (
                        <>
                          {hasInputs && renderInputBadges(binding.inputs)}
                          {hasSteps
                            ? renderStepChain(binding.steps!)
                            : binding.action === 'workflow'
                              ? binding.prompt || t(actionLabelKey(binding.action))
                              : t(actionLabelKey(binding.action))}
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="dsh-app-center-hotkey-controls">
                  {api?.testHotkey && (
                    <button
                      type="button"
                      className="dsh-app-center-icon-button"
                      disabled={busy || !binding.enabled || testingId !== null}
                      aria-label={t('hotkeysTestRun')}
                      title={t('hotkeysTestRun')}
                      onClick={() => void handleTestHotkey(binding)}
                    >
                      {isTesting ? <QuietSpinner size={12} /> : <PlayIcon size={12} />}
                    </button>
                  )}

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
                      {isRecording
                        ? t('hotkeysRecordPrompt')
                        : formatShortcutDisplay(binding.shortcut)}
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
                <span>{addBtnLabel}</span>
              </button>
            </div>
          )}
        </>
      )}

      {/* Streamlined 1-Step Add / Smart Edit Dialog */}
      <dialog
        ref={composerDialogRef}
        className="dsh-app-center-dialog dsh-app-center-dialog-wide dsh-app-center-dialog-hotkey"
        data-split={isSplitAdvanced ? 'true' : undefined}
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
          <div
            className="dsh-app-center-dialog-content dsh-app-center-hotkey-dialog-content"
            data-split={isSplitAdvanced ? 'true' : undefined}
          >
            <div className="dsh-app-center-dialog-header">
              <h2 id={composerTitleId} className="dsh-app-center-dialog-title">
                {isEditing
                  ? t('hotkeysComposerTitleEdit')
                  : isSystemScope
                    ? t('hotkeysComposerTitleAddSystem')
                    : t('hotkeysComposerTitleAdd')}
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

            <div
              className="dsh-app-center-modal-form dsh-app-center-hotkey-modal-body"
              data-split={isSplitAdvanced ? 'true' : undefined}
            >
              {/* Target App selector ONLY when adding an App Hotkey from global Settings (never for System hotkeys!) */}
              {!isEditing && !isSystemScope && !filterAppId && apps.length > 0 && (
                <div className="dsh-app-center-field">
                  <label className="dsh-app-center-field-label" htmlFor={`${composerTitleId}-app`}>
                    {t('hotkeysComposerAppLabel')}
                  </label>
                  <select
                    id={`${composerTitleId}-app`}
                    className="dsh-app-center-select-input"
                    value={draftAppId}
                    onChange={(e) => {
                      setDraftAppId(e.target.value)
                      setSelectedPickerCap('')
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

              {/* ==== MODE A: Ultra-Streamlined 1-Step Add ==== */}
              {!isEditing && !addManualMode && (
                <>
                  <div className="dsh-app-center-field">
                    <label
                      className="dsh-app-center-field-label"
                      htmlFor={`${composerTitleId}-prompt`}
                    >
                      {t('hotkeysComposerAiLabel')}
                    </label>
                    <QuickInputBox
                      t={t}
                      id={`${composerTitleId}-prompt`}
                      value={draftPrompt}
                      onChange={(next) => {
                        setDraftPrompt(next)
                        setComposerError(null)
                      }}
                      placeholder={
                        isSystemScope
                          ? t('hotkeysComposerAiPlaceholder')
                          : t('hotkeysComposerAiAppPlaceholder')
                      }
                      disabled={planning}
                      autoFocus
                      selectedInputs={draftInputs}
                      onToggleInput={toggleDraftInput}
                      showInputSources
                      inspirations={inspirationChips}
                      inspirationsLabel={t('hotkeysComposerAiExamplesLabel')}
                      speechBridge={speechBridge}
                      speechAvailable={speechAvailable}
                      onSubmit={() => {
                        if (draftPrompt.trim() && draftShortcut.trim() && !planning) {
                          void handleOneStepCreate()
                        }
                      }}
                    />
                  </div>

                  {renderShortcutRecorderWithConflict()}
                </>
              )}

              {/* ==== MODE B: Add Manual Fallback (only if power user clicked "或手动配置 →") ==== */}
              {!isEditing && addManualMode && (
                <>
                  {renderAdvancedManualFields(activeModalScope)}
                  <div className="dsh-app-center-composer-common">
                    {renderShortcutRecorderWithConflict()}
                  </div>
                </>
              )}

              {/* ==== MODE C: Edit Mode (Summary + 1-Sentence AI Modify + Side-by-Side Expandable Advanced Editor) ==== */}
              {isEditing && editingBinding && (
                <div
                  className="dsh-app-center-hotkey-edit-layout"
                  data-split={isSplitAdvanced ? 'true' : undefined}
                >
                  <div className="dsh-app-center-hotkey-edit-primary">
                    {/* Clean summary card */}
                    <div className="dsh-app-center-edit-summary">
                      <div className="dsh-app-center-edit-summary-head">
                        <div className="dsh-app-center-edit-summary-title-row">
                          <span className="dsh-app-center-edit-summary-name">
                            {draftLabel || editingBinding.label || t(actionLabelKey(draftAction))}
                          </span>
                          <span className="dsh-app-center-pill" data-tone={activeModalScope === 'system' ? 'business' : undefined}>
                            {activeModalScope === 'system'
                              ? t('hotkeysScopeSystemBadge')
                              : appNameMap.get(editingBinding.appId) || editingBinding.appId}
                          </span>
                        </div>
                        {api?.testHotkey && (
                          <button
                            type="button"
                            className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                            disabled={!editingBinding.enabled || testingId !== null}
                            onClick={() => void handleTestHotkey(editingBinding)}
                          >
                            {testingId === editingBinding.id ? (
                              <QuietSpinner size={12} />
                            ) : (
                              <PlayIcon size={12} />
                            )}
                            <span>{t('hotkeysTestRun')}</span>
                          </button>
                        )}
                      </div>

                      {(draftInputs.length > 0 || currentDraftStepsPreview.length > 0) && (
                        <div className="dsh-app-center-edit-summary-flow">
                          {renderInputBadges(draftInputs)}
                          {renderStepChain(
                            currentDraftStepsPreview,
                            t(actionLabelKey(draftAction)),
                          )}
                        </div>
                      )}
                    </div>

                    {/* Shortcut recorder with live conflict pre-check */}
                    {renderShortcutRecorderWithConflict()}

                    {/* One-Sentence AI Modify */}
                    {api?.planHotkeyWorkflow && (
                      <div className="dsh-app-center-field">
                        <label
                          className="dsh-app-center-field-label"
                          htmlFor={`${composerTitleId}-ai-modify`}
                        >
                          {t('hotkeysComposerEditAiTitle')}
                        </label>
                        <QuickInputBox
                          t={t}
                          id={`${composerTitleId}-ai-modify`}
                          compact
                          submitOnEnter
                          value={editAiPrompt}
                          onChange={setEditAiPrompt}
                          placeholder={t('hotkeysComposerEditAiPlaceholder')}
                          disabled={planning}
                          speechBridge={speechBridge}
                          speechAvailable={speechAvailable}
                          onSubmit={() => void handleEditAiModify()}
                          trailingAction={
                            <button
                              type="button"
                              className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                              disabled={planning || !editAiPrompt.trim()}
                              onClick={() => void handleEditAiModify()}
                            >
                              {planning ? <QuietSpinner size={12} /> : <SparklesIcon size={12} />}
                              <span>
                                {planning
                                  ? t('hotkeysComposerEditAiUpdating')
                                  : t('hotkeysComposerEditAiApply')}
                              </span>
                            </button>
                          }
                        />
                        {aiModifyNotice && (
                          <p className="dsh-app-center-notice dsh-app-center-notice-compact" data-kind="status">
                            {aiModifyNotice}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Toggle for Side-by-Side Advanced Manual Editor */}
                    <div className="dsh-app-center-advanced-disclosure">
                      <button
                        type="button"
                        className="dsh-app-center-advanced-trigger dsh-app-center-advanced-trigger-sm"
                        data-expanded={editAdvancedOpen ? 'true' : undefined}
                        aria-expanded={editAdvancedOpen}
                        onClick={() => setEditAdvancedOpen((prev) => !prev)}
                      >
                        <span className="dsh-app-center-advanced-trigger-left">
                          <span className="dsh-app-center-advanced-trigger-title">
                            {t('hotkeysComposerAdvancedToggle')}
                          </span>
                          <span className="dsh-app-center-advanced-trigger-desc">
                            {t('hotkeysComposerAdvancedHint')}
                          </span>
                        </span>
                        <span
                          className="dsh-app-center-advanced-trigger-chevron"
                          data-expanded={editAdvancedOpen ? 'true' : undefined}
                          aria-hidden="true"
                        >
                          <ChevronRightIcon size={14} />
                        </span>
                      </button>
                    </div>

                    {composerError && (
                      <p
                        className="dsh-app-center-notice dsh-app-center-notice-compact"
                        data-kind="error"
                        role="alert"
                      >
                        {composerError}
                      </p>
                    )}
                  </div>

                  {editAdvancedOpen && (
                    <div className="dsh-app-center-hotkey-edit-advanced">
                      {renderAdvancedManualFields(activeModalScope)}
                    </div>
                  )}
                </div>
              )}

              {!isEditing && composerError && (
                <p
                  className="dsh-app-center-notice dsh-app-center-notice-compact"
                  data-kind="error"
                  role="alert"
                >
                  {composerError}
                </p>
              )}
            </div>

            {/* Footer actions */}
            <div className="dsh-app-center-dialog-actions dsh-app-center-dialog-actions-split">
              <div>
                {!isEditing && (
                  <button
                    type="button"
                    className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
                    disabled={planning || savingComposer}
                    onClick={() => {
                      setAddManualMode((prev) => !prev)
                      setComposerError(null)
                    }}
                  >
                    {addManualMode
                      ? t('hotkeysComposerBackToQuick')
                      : t('hotkeysComposerOrManual')}
                  </button>
                )}
              </div>

              <div className="dsh-app-center-dialog-actions-group">
                <button
                  type="button"
                  className="dsh-app-center-button dsh-app-center-button-subtle"
                  disabled={planning || savingComposer}
                  onClick={closeComposer}
                >
                  {t('cancel')}
                </button>

                {!isEditing && !addManualMode ? (
                  <button
                    type="button"
                    className="dsh-app-center-button dsh-app-center-button-primary"
                    disabled={planning || busy || !draftPrompt.trim() || !draftShortcut.trim()}
                    onClick={() => void handleOneStepCreate()}
                  >
                    {planning ? <QuietSpinner size={12} /> : <SparklesIcon size={12} />}
                    <span>
                      {planning
                        ? t('hotkeysComposerCreating')
                        : t('hotkeysComposerCreateBtn')}
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    className="dsh-app-center-button dsh-app-center-button-primary"
                    disabled={savingComposer || planning || busy}
                    onClick={() => void handleSaveManualComposer()}
                  >
                    {savingComposer ? <QuietSpinner size={12} /> : null}
                    <span>
                      {savingComposer
                        ? t('hotkeysComposerSaving')
                        : isEditing
                          ? t('hotkeysComposerSave')
                          : t('hotkeysComposerCreateBtn')}
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  )
}
