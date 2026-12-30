/**
 * App Center Hub `@` (Installed APPs) & `/` (Slash Commands) Trigger Builders (`hub-triggers.ts`).
 *
 * Modeled directly after 随记 (`dsh-app-knowledge-studio/app/src/composer-triggers.ts`):
 * - `@` lists ONLY installed APPs (with real squircle icon, appId, description, & action count),
 *   attaching a clean `ContextChipItem` when `attachContextChips` is true.
 * - `/` provides grouped slash commands (`创作与组装` / `调度与管理`) with crisp `lucide-react` icons.
 * - Built-in flagship reference samples are injected automatically in Host prompts, NOT cluttering `@`.
 */
import React from 'react'
import {
  Download,
  History,
  Layers,
  Pencil,
  PlusCircle,
  Settings,
  Zap,
} from 'lucide-react'
import type {
  ComposerTriggerConfig,
  ComposerTriggerItem,
  ContextChipItem,
} from '../../packages/dsh-app-ui/dist/index.js'
import { AppFallbackIcon } from './icons'
import { formatText } from './locale'
import { resolveAppIconUrl } from './rpc'
import type { AppSummary, TranslateFn } from './types'

export type HubSlashActionId = 'import-app' | 'open-history' | 'open-settings'

interface HubSlashCommandDef {
  id: string
  command: string
  enCommand: string
  labelKey: string
  secondaryLabel: string
  groupKey: string
  descKey: string
  insertText: string
  enInsertText: string
  actionId?: HubSlashActionId
}

const HUB_SLASH_COMMANDS: readonly HubSlashCommandDef[] = [
  {
    id: 'hub-cmd-new',
    command: '/新建',
    enCommand: '/new',
    labelKey: 'hubSlashNewLabel',
    secondaryLabel: 'new',
    groupKey: 'hubSlashGroupBuild',
    descKey: 'hubSlashNewDesc',
    insertText: '/新建 ',
    enInsertText: '/new ',
  },
  {
    id: 'hub-cmd-edit',
    command: '/修改',
    enCommand: '/edit',
    labelKey: 'hubSlashEditLabel',
    secondaryLabel: 'edit',
    groupKey: 'hubSlashGroupBuild',
    descKey: 'hubSlashEditDesc',
    insertText: '/修改 ',
    enInsertText: '/edit ',
  },
  {
    id: 'hub-cmd-compose',
    command: '/组装',
    enCommand: '/compose',
    labelKey: 'hubSlashComposeLabel',
    secondaryLabel: 'compose',
    groupKey: 'hubSlashGroupBuild',
    descKey: 'hubSlashComposeDesc',
    insertText: '/组装 ',
    enInsertText: '/compose ',
  },
  {
    id: 'hub-cmd-call',
    command: '/调用',
    enCommand: '/call',
    labelKey: 'hubSlashCallLabel',
    secondaryLabel: 'call',
    groupKey: 'hubSlashGroupManage',
    descKey: 'hubSlashCallDesc',
    insertText: '/调用 ',
    enInsertText: '/call ',
  },
  {
    id: 'hub-cmd-import',
    command: '/导入',
    enCommand: '/import',
    labelKey: 'hubSlashImportLabel',
    secondaryLabel: 'import',
    groupKey: 'hubSlashGroupManage',
    descKey: 'hubSlashImportDesc',
    insertText: '',
    enInsertText: '',
    actionId: 'import-app',
  },
  {
    id: 'hub-cmd-history',
    command: '/历史',
    enCommand: '/history',
    labelKey: 'hubSlashHistoryLabel',
    secondaryLabel: 'history',
    groupKey: 'hubSlashGroupManage',
    descKey: 'hubSlashHistoryDesc',
    insertText: '',
    enInsertText: '',
    actionId: 'open-history',
  },
  {
    id: 'hub-cmd-settings',
    command: '/设置',
    enCommand: '/settings',
    labelKey: 'hubSlashSettingsLabel',
    secondaryLabel: 'settings',
    groupKey: 'hubSlashGroupManage',
    descKey: 'hubSlashSettingsDesc',
    insertText: '',
    enInsertText: '',
    actionId: 'open-settings',
  },
] as const

function renderSlashIcon(id: string): React.ReactNode {
  const props = { size: 15, strokeWidth: 1.65, className: 'dui-trigger-item-icon' }
  switch (id) {
    case 'hub-cmd-new':
      return React.createElement(PlusCircle, props)
    case 'hub-cmd-edit':
      return React.createElement(Pencil, props)
    case 'hub-cmd-compose':
      return React.createElement(Layers, props)
    case 'hub-cmd-call':
      return React.createElement(Zap, props)
    case 'hub-cmd-import':
      return React.createElement(Download, props)
    case 'hub-cmd-history':
      return React.createElement(History, props)
    case 'hub-cmd-settings':
      return React.createElement(Settings, props)
    default:
      return React.createElement(Zap, props)
  }
}

function renderAppMiniIcon(app: AppSummary): React.ReactNode {
  const url = resolveAppIconUrl(app)
  if (!url) {
    return React.createElement(AppFallbackIcon, { size: 15, className: 'dui-trigger-item-icon' })
  }
  return React.createElement(
    'span',
    { className: 'dsh-app-center-trigger-app-icon', 'aria-hidden': 'true' },
    React.createElement('img', { src: url, alt: '' }),
  )
}

export function createAppContextChip(app: AppSummary): ContextChipItem {
  return {
    id: `app:${app.id}`,
    kind: 'file',
    label: `@${app.name}`,
    meta: app.id,
    preview: app.description || app.id,
    imageUrl: resolveAppIconUrl(app) ?? undefined,
  }
}

export interface BuildHubTriggersOptions {
  apps: readonly AppSummary[]
  t: TranslateFn
  attachContextChips?: boolean
  onSlashAction?: (actionId: HubSlashActionId) => boolean | void
}

export function buildAppCenterHubTriggers(
  options: BuildHubTriggersOptions,
): ComposerTriggerConfig[] {
  const { apps, t, attachContextChips = true, onSlashAction } = options

  const appItems: ComposerTriggerItem[] = apps.map((app) => {
    const actionCount = Array.isArray(app.exposedActions) ? app.exposedActions.length : 0
    return {
      id: `app:${app.id}`,
      label: app.name,
      secondaryLabel: app.id,
      group: t('hubTriggerGroupApps'),
      icon: renderAppMiniIcon(app),
      value: app.name,
      description: app.description || undefined,
      meta:
        actionCount > 0
          ? formatText(t, 'hubTriggerActionsCount', { count: actionCount })
          : undefined,
      kind: 'app',
      insertText: `@${app.name} `,
      ...(attachContextChips ? { chip: createAppContextChip(app) } : {}),
    }
  })

  const isEnglish = t('cancel') === 'Cancel'
  const commandById = new Map<string, HubSlashCommandDef>()
  const commandItems: ComposerTriggerItem[] = HUB_SLASH_COMMANDS.map((cmd) => {
    commandById.set(cmd.id, cmd)
    return {
      id: cmd.id,
      label: t(cmd.labelKey),
      secondaryLabel: cmd.secondaryLabel,
      group: t(cmd.groupKey),
      icon: renderSlashIcon(cmd.id),
      value: (isEnglish ? cmd.enCommand : cmd.command).slice(1),
      description: t(cmd.descKey),
      kind: 'command',
      insertText: isEnglish ? cmd.enInsertText : cmd.insertText,
    }
  })

  return [
    {
      char: '@',
      title: t('hubTriggerAppsTitle'),
      emptyText: apps.length === 0 ? t('hubTriggerAppsEmptyNoApps') : t('hubTriggerAppsEmpty'),
      items: appItems,
      keepTriggerOnInsert: true,
      ...(attachContextChips
        ? {
            onSelect: () => 'consume' as const,
          }
        : {}),
    },
    {
      char: '/',
      title: t('hubTriggerSlashTitle'),
      emptyText: t('hubTriggerSlashEmpty'),
      items: commandItems,
      keepTriggerOnInsert: false,
      onSelect: (item) => {
        const def = commandById.get(item.id)
        if (!def?.actionId) return 'insert'
        if (onSlashAction) {
          const consumed = onSlashAction(def.actionId)
          if (consumed !== false) return 'consume'
        }
        return def.insertText ? 'insert' : 'consume'
      },
    },
  ]
}

const MENTION_BOUNDARY_BEFORE_RE = /^$|[\s(\[{"'「【（,，。:：;；/]/
const MENTION_BOUNDARY_AFTER_RE = /^$|[\s)\]}"'」】）,，。:：;；!?！？/]/

/**
 * Resolve all referenced installed app IDs from attached `ContextChipItem`s (`app:<id>`)
 * plus any typed `@appName` or `@appId` mentions in `text`.
 *
 * Uses longest-token-first boundary-aware matching so prefix-colliding names
 * (e.g. `@随记助手` vs `@随记`) never falsely match the shorter prefix app.
 */
export function extractMentionedAppIds(
  text: string,
  chips: readonly ContextChipItem[],
  apps: readonly AppSummary[],
): string[] {
  const result = new Set<string>()
  const validIds = new Set(apps.map((a) => a.id))

  for (const chip of chips) {
    if (chip.id.startsWith('app:')) {
      const id = chip.id.slice(4)
      if (validIds.has(id)) result.add(id)
    }
  }

  const trimmed = text.trim()
  if (trimmed.includes('@')) {
    const lower = trimmed.toLowerCase()
    const candidates: Array<{ token: string; appId: string }> = []
    for (const app of apps) {
      const idTok = `@${app.id.trim().toLowerCase()}`
      if (idTok.length > 1) candidates.push({ token: idTok, appId: app.id })
      const nameClean = app.name.trim().toLowerCase()
      if (nameClean.length > 0 && `@${nameClean}` !== idTok) {
        candidates.push({ token: `@${nameClean}`, appId: app.id })
      }
    }
    // Longest token first so `@随记助手` claims its span before `@随记`
    candidates.sort((a, b) => b.token.length - a.token.length)

    const claimed = new Uint8Array(lower.length)
    for (const { token, appId } of candidates) {
      let from = 0
      while (from < lower.length) {
        const idx = lower.indexOf(token, from)
        if (idx === -1) break
        const end = idx + token.length
        from = idx + 1

        let overlaps = false
        for (let i = idx; i < end; i += 1) {
          if (claimed[i]) {
            overlaps = true
            break
          }
        }
        if (overlaps) continue

        const charBefore = idx > 0 ? lower[idx - 1]! : ''
        const charAfter = end < lower.length ? lower[end]! : ''
        if (!MENTION_BOUNDARY_BEFORE_RE.test(charBefore)) continue
        if (!MENTION_BOUNDARY_AFTER_RE.test(charAfter)) continue

        for (let i = idx; i < end; i += 1) claimed[i] = 1
        result.add(appId)
      }
    }
  }

  return Array.from(result)
}

/** Format attached `@APP` chips into a concise context prefix for follow-up steer messages. */
export function formatFollowUpWithMentionedApps(
  text: string,
  chips: readonly ContextChipItem[],
  apps: readonly AppSummary[],
): string {
  const mentionedIds = extractMentionedAppIds('', chips, apps)
  if (mentionedIds.length === 0) return text
  const refs = mentionedIds
    .map((id) => {
      const app = apps.find((a) => a.id === id)
      return app ? `${app.name} (${app.id})` : id
    })
    .join('、')
  return `[点名已安装 APP：${refs}]\n${text}`
}

export interface TriggerButtonUpdateResult {
  action: 'open' | 'close'
  text: string
  caret: number
  textChanged: boolean
}

const TRAILING_STANDALONE_TRIGGER_RE = /(^|\s)([@/])$/

/**
 * Pure state transition when clicking the `@ 应用` or `/ 指令` quick-trigger button.
 * - Clicking the SAME trigger while its popover is already open toggles it closed and
 *   strips the bare trailing trigger character (preserving surrounding text).
 * - Clicking the OTHER trigger while a bare trigger is at the caret replaces it in place
 *   instead of leaving an orphaned `@ /` or `/ @`.
 * - Clicking a trigger when its bare character is already at the caret (e.g. after Esc)
 *   reopens it cleanly.
 */
export function computeTriggerButtonUpdate(
  currentText: string,
  selectionStart: number | null | undefined,
  selectionEnd: number | null | undefined,
  ch: '@' | '/',
  isSamePopoverOpen: boolean,
): TriggerButtonUpdateResult {
  const start =
    typeof selectionStart === 'number' && Number.isFinite(selectionStart)
      ? Math.max(0, Math.min(selectionStart, currentText.length))
      : currentText.length
  const end =
    typeof selectionEnd === 'number' && Number.isFinite(selectionEnd)
      ? Math.max(start, Math.min(selectionEnd, currentText.length))
      : start

  const before = currentText.slice(0, start)
  const after = currentText.slice(end)
  const match = before.match(TRAILING_STANDALONE_TRIGGER_RE)

  if (match && match[2] === ch) {
    if (isSamePopoverOpen) {
      const prefixBefore = before.slice(0, before.length - 1)
      const cleanedBefore =
        prefixBefore.endsWith(' ') && (after.length === 0 || after.startsWith(' '))
          ? prefixBefore.slice(0, -1)
          : prefixBefore
      return {
        action: 'close',
        text: `${cleanedBefore}${after}`,
        caret: cleanedBefore.length,
        textChanged: true,
      }
    }
    return {
      action: 'open',
      text: currentText,
      caret: start,
      textChanged: false,
    }
  }

  if (match && match[2] !== ch) {
    const replacedBefore = `${before.slice(0, before.length - 1)}${ch}`
    return {
      action: 'open',
      text: `${replacedBefore}${after}`,
      caret: replacedBefore.length,
      textChanged: true,
    }
  }

  const needsSpace = before.length > 0 && !/\s$/.test(before)
  const prefix = needsSpace ? ' ' : ''
  const next = `${before}${prefix}${ch}${after}`
  const nextCaret = before.length + prefix.length + ch.length
  return {
    action: 'open',
    text: next,
    caret: nextCaret,
    textChanged: true,
  }
}

/**
 * Inspect whether a portaled `ComposerTriggerPopover` is currently open for `ch`.
 * Must be read on `onMouseDown` (before document-level outside-click dismisses it).
 */
export function isTriggerPopoverOpenForChar(ch: '@' | '/'): boolean {
  if (typeof document === 'undefined') return false
  const pop = document.querySelector('.dui-trigger-popover')
  if (!pop) return false
  const badge = pop.querySelector('.dui-trigger-char-badge')
  if (badge?.textContent?.trim() === ch) return true
  const options = pop.querySelectorAll('[data-kind]')
  if (ch === '@') return Array.from(options).some((el) => el.getAttribute('data-kind') === 'app')
  return Array.from(options).some((el) => el.getAttribute('data-kind') === 'command')
}

/**
 * Focus `textarea` and reliably open `ChatComposer`'s trigger popover at `caret`.
 * Moves cursor briefly to `caret - 1` (a non-trigger boundary) first so any prior
 * `Esc` dismissal (`dismissedKeyRef`) inside `useComposerTriggers` is cleared.
 */
export function activateTextareaTrigger(
  textarea: HTMLTextAreaElement | null,
  caret: number,
  action: 'open' | 'close',
): void {
  if (!textarea) return
  textarea.focus()
  const safeCaret = Math.max(0, Math.min(caret, textarea.value.length))
  if (action === 'close') {
    textarea.setSelectionRange(safeCaret, safeCaret)
    return
  }
  const resetCaret = Math.max(0, safeCaret - 1)
  textarea.setSelectionRange(resetCaret, resetCaret)
  textarea.click()
  textarea.setSelectionRange(safeCaret, safeCaret)
  textarea.click()
}
