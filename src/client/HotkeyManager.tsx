/**
 * Centralized Global Hotkeys Manager (`HotkeyManager.tsx`):
 * Reused in BOTH `SettingsView.tsx` (all apps) and `AppDetail.tsx` (single app).
 *
 * Features:
 * - Live macOS shortcut recorder (`⌘`/`⌥`/`⌃`/`⇧` + key -> canonical `Command+Shift+K`)
 * - Pretty macOS glyph formatting (`⌥ Space`, `⌘ ⇧ K`)
 * - Enable/disable toggle switch (`role="switch"`)
 * - Conflict warning badge matched from `conflicts: HotkeyConflictInfo[]`
 * - Action label (`toggle-floating` / `focus-app` / `custom`) & remove button
 */
import React, { useEffect, useState } from 'react'
import { KeyboardIcon, PlusIcon, TrashIcon } from './icons'
import type {
  AppSummary,
  GlobalHotkeyAction,
  GlobalHotkeyBinding,
  HotkeyConflictInfo,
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
  return 'hotkeysAction_custom'
}

export interface HotkeyManagerProps {
  t: TranslateFn
  hotkeys: readonly GlobalHotkeyBinding[]
  conflicts?: readonly HotkeyConflictInfo[]
  apps?: readonly AppSummary[]
  /** When set, shows only hotkeys for this app and allows adding a new binding for it. */
  filterAppId?: string
  defaultActionForNew?: GlobalHotkeyAction
  busy?: boolean
  onSaveBinding: (binding: GlobalHotkeyBinding) => Promise<void>
  onRemoveBinding: (id: string) => Promise<void>
}

export function HotkeyManager({
  t,
  hotkeys,
  conflicts = [],
  apps = [],
  filterAppId,
  defaultActionForNew = 'focus-app',
  busy = false,
  onSaveBinding,
  onRemoveBinding,
}: HotkeyManagerProps) {
  const [recordingId, setRecordingId] = useState<string | null>(null)
  const [addingForApp, setAddingForApp] = useState(false)

  const visibleBindings = filterAppId
    ? hotkeys.filter((b) => b.appId === filterAppId)
    : hotkeys

  const appNameMap = new Map(apps.map((a) => [a.id, a.name]))
  const conflictMap = new Map(conflicts.map((c) => [c.id, c]))

  useEffect(() => {
    if (!recordingId && !addingForApp) return undefined

    const onKeyDown = (ev: KeyboardEvent) => {
      ev.preventDefault()
      ev.stopPropagation()

      if (ev.key === 'Escape') {
        setRecordingId(null)
        setAddingForApp(false)
        return
      }

      // Ignore pure modifier presses
      if (['Meta', 'Alt', 'Control', 'Shift'].includes(ev.key)) {
        return
      }

      const nextShortcut = keyEventToShortcut(ev)
      if (!nextShortcut) return

      if (addingForApp && filterAppId) {
        const newBinding: GlobalHotkeyBinding = {
          id: `${filterAppId}:${defaultActionForNew}:${Date.now().toString(36)}`,
          appId: filterAppId,
          shortcut: nextShortcut,
          action: defaultActionForNew,
          label: t(actionLabelKey(defaultActionForNew)),
          enabled: true,
        }
        setAddingForApp(false)
        void onSaveBinding(newBinding)
        return
      }

      if (recordingId) {
        const target = visibleBindings.find((b) => b.id === recordingId)
        setRecordingId(null)
        if (target && target.shortcut !== nextShortcut) {
          void onSaveBinding({ ...target, shortcut: nextShortcut })
        }
      }
    }

    const onBlur = () => {
      setRecordingId(null)
      setAddingForApp(false)
    }

    window.addEventListener('keydown', onKeyDown, true)
    window.addEventListener('blur', onBlur)
    return () => {
      window.removeEventListener('keydown', onKeyDown, true)
      window.removeEventListener('blur', onBlur)
    }
  }, [
    recordingId,
    addingForApp,
    filterAppId,
    defaultActionForNew,
    visibleBindings,
    onSaveBinding,
    t,
  ])

  return (
    <div className="dsh-app-center-settings-card">
      {visibleBindings.length === 0 ? (
        <div className="dsh-app-center-hotkey-empty">
          <span className="dsh-app-center-hotkey-empty-text">
            {filterAppId ? t('hotkeysAppEmpty') : t('hotkeysEmpty')}
          </span>
          {filterAppId && (
            <button
              type="button"
              className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
              disabled={busy}
              onClick={() => {
                setRecordingId(null)
                setAddingForApp((prev) => !prev)
              }}
            >
              {addingForApp ? (
                <span>{t('hotkeysRecordPrompt')} ({t('hotkeysRecordCancel')})</span>
              ) : (
                <>
                  <PlusIcon size={12} />
                  <span>{t('hotkeysAddForApp')}</span>
                </>
              )}
            </button>
          )}
        </div>
      ) : (
        <>
          {visibleBindings.map((binding) => {
            const conflict = conflictMap.get(binding.id)
            const isRecording = recordingId === binding.id
            const appName = appNameMap.get(binding.appId) || binding.appId
            return (
              <div key={binding.id} className="dsh-app-center-settings-row dsh-app-center-hotkey-row">
                <div className="dsh-app-center-settings-row-info">
                  <div className="dsh-app-center-settings-row-title-line">
                    {!filterAppId && (
                      <span className="dsh-app-center-settings-row-title">{appName}</span>
                    )}
                    <span className={filterAppId ? 'dsh-app-center-settings-row-title' : 'dsh-app-center-settings-subtle-tag'}>
                      {binding.label || t(actionLabelKey(binding.action))}
                    </span>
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
                    {conflict ? conflict.error : t(actionLabelKey(binding.action))}
                  </div>
                </div>

                <div className="dsh-app-center-hotkey-controls">
                  <button
                    type="button"
                    className="dsh-app-center-hotkey-recorder dsh-app-center-num"
                    data-recording={isRecording ? 'true' : undefined}
                    disabled={busy}
                    title={isRecording ? t('hotkeysRecordCancel') : t('hotkeysRecordClickHint')}
                    onClick={() => {
                      setAddingForApp(false)
                      setRecordingId((cur) => (cur === binding.id ? null : binding.id))
                    }}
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
                </div>
              </div>
            )
          })}

          {filterAppId && (
            <div className="dsh-app-center-hotkey-add-bar">
              <button
                type="button"
                className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
                disabled={busy}
                onClick={() => {
                  setRecordingId(null)
                  setAddingForApp((prev) => !prev)
                }}
              >
                {addingForApp ? (
                  <span>{t('hotkeysRecordPrompt')} ({t('hotkeysRecordCancel')})</span>
                ) : (
                  <>
                    <PlusIcon size={12} />
                    <span>{t('hotkeysAddForApp')}</span>
                  </>
                )}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
