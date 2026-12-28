/**
 * Persistent Workspace UI State, Selected Model, and Per-Session Sent Attachments
 * (`src/workspace-state.ts`).
 *
 * Ensures ZERO state loss on DSH sidebar switch or reload:
 *   - `suiji.uiState.v1`: keyed by vault path -> restores `activeView`, `activeNoteId`,
 *     `activeExportId`, `activeSessionId`, `leftOpen`, `rightOpen`, `viewMode`,
 *     `selectedModel`, and `unreadSessionIds`.
 *   - `suiji.selectedModel.v1`: shared selected model across HomeHub, RightAgentPane,
 *     and Floating Capsule.
 *   - `suiji.msgAttachments.v1.<sessionId>`: preserves sent user attachment chips on
 *     user message bubbles across session switches and reloads.
 */
import type { ChatMessage, ContextChipItem, DuiModelSelection } from '@deepseek-ai/dsh-app-ui'
import type { ActiveCenterView, ContextAttachment, NoteViewMode } from './types'

export const LS_UI_STATE_KEY = 'suiji.uiState.v1'
export const LS_SELECTED_MODEL_KEY = 'suiji.selectedModel.v1'
export const LS_MSG_ATTACHMENTS_PREFIX = 'suiji.msgAttachments.v1.'

export interface PersistedWorkspaceUiState {
  activeView: ActiveCenterView
  activeNoteId: string | null
  activeExportId: string | null
  activeSessionId: string | null
  leftOpen: boolean
  rightOpen: boolean
  viewMode: NoteViewMode
  selectedModel: DuiModelSelection | null
  unreadSessionIds: string[]
}

export interface PersistedMessageAttachmentEntry {
  text: string
  createdAt?: number
  attachments: ContextChipItem[]
}

function normalizeVaultKey(vaultPath: string): string {
  const clean = String(vaultPath || '').trim().replace(/\/+$/, '')
  return clean || '__default__'
}

function isValidModelSelection(raw: unknown): raw is DuiModelSelection {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false
  const rec = raw as Record<string, unknown>
  return (
    typeof rec.provider === 'string' &&
    rec.provider.trim().length > 0 &&
    typeof rec.model === 'string' &&
    rec.model.trim().length > 0
  )
}

export function normalizeModelSelection(raw: unknown): DuiModelSelection | null {
  if (!isValidModelSelection(raw)) return null
  const out: DuiModelSelection = {
    provider: raw.provider.trim(),
    model: raw.model.trim(),
  }
  if (typeof raw.reasoningEffort === 'string' && raw.reasoningEffort.trim()) {
    out.reasoningEffort = raw.reasoningEffort.trim()
  }
  return out
}

export function loadSelectedModel(): DuiModelSelection | null {
  try {
    const raw = localStorage.getItem(LS_SELECTED_MODEL_KEY)
    if (!raw) return null
    return normalizeModelSelection(JSON.parse(raw))
  } catch {
    return null
  }
}

export function saveSelectedModel(model: DuiModelSelection | null): void {
  try {
    const clean = normalizeModelSelection(model)
    if (clean) {
      localStorage.setItem(LS_SELECTED_MODEL_KEY, JSON.stringify(clean))
    } else {
      localStorage.removeItem(LS_SELECTED_MODEL_KEY)
    }
  } catch {
    // ignore storage errors
  }
}

function readAllUiStates(): Record<string, PersistedWorkspaceUiState> {
  try {
    const raw = localStorage.getItem(LS_UI_STATE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {}
    return parsed as Record<string, PersistedWorkspaceUiState>
  } catch {
    return {}
  }
}

export function loadWorkspaceUiState(vaultPath: string): PersistedWorkspaceUiState | null {
  const all = readAllUiStates()
  const key = normalizeVaultKey(vaultPath)
  const raw = all[key]
  if (!raw || typeof raw !== 'object') return null

  const activeView: ActiveCenterView =
    raw.activeView === 'note' ||
    raw.activeView === 'artifact' ||
    raw.activeView === 'graph' ||
    raw.activeView === 'home'
      ? raw.activeView
      : 'home'
  const viewMode: NoteViewMode = raw.viewMode === 'source' ? 'source' : 'wysiwyg'

  return {
    activeView,
    activeNoteId: typeof raw.activeNoteId === 'string' && raw.activeNoteId ? raw.activeNoteId : null,
    activeExportId:
      typeof raw.activeExportId === 'string' && raw.activeExportId ? raw.activeExportId : null,
    activeSessionId:
      typeof raw.activeSessionId === 'string' && raw.activeSessionId ? raw.activeSessionId : null,
    leftOpen: typeof raw.leftOpen === 'boolean' ? raw.leftOpen : true,
    rightOpen: typeof raw.rightOpen === 'boolean' ? raw.rightOpen : false,
    viewMode,
    selectedModel: normalizeModelSelection(raw.selectedModel),
    unreadSessionIds: Array.isArray(raw.unreadSessionIds)
      ? Array.from(
          new Set(
            raw.unreadSessionIds.filter((x): x is string => typeof x === 'string' && x.length > 0),
          ),
        )
      : [],
  }
}

export function saveWorkspaceUiState(vaultPath: string, state: PersistedWorkspaceUiState): void {
  try {
    const all = readAllUiStates()
    const key = normalizeVaultKey(vaultPath)
    all[key] = {
      activeView: state.activeView,
      activeNoteId: state.activeNoteId,
      activeExportId: state.activeExportId,
      activeSessionId: state.activeSessionId,
      leftOpen: state.leftOpen,
      rightOpen: state.rightOpen,
      viewMode: state.viewMode,
      selectedModel: normalizeModelSelection(state.selectedModel),
      unreadSessionIds: Array.from(new Set(state.unreadSessionIds.filter(Boolean))),
    }
    // Keep at most 16 vaults persisted
    const keys = Object.keys(all)
    if (keys.length > 16) {
      for (const oldKey of keys.slice(0, keys.length - 16)) {
        if (oldKey !== key) delete all[oldKey]
      }
    }
    localStorage.setItem(LS_UI_STATE_KEY, JSON.stringify(all))
  } catch {
    // ignore storage errors
  }
}

export function attachmentsToContextChips(attachments: readonly ContextAttachment[]): ContextChipItem[] {
  return attachments.map((a) => ({
    id: a.id,
    kind: a.kind,
    label: a.label,
    preview: a.content ? a.content.slice(0, 120) : undefined,
    meta: a.meta,
  }))
}

/**
 * Append a generic/quoted `ContextChipItem` (e.g. `quote-*` from `AgentOutputView`)
 * into composer `ContextAttachment[]`, preserving full `preview` text and deduping
 * by `id` or identical `content`.
 */
export function appendContextChipAttachment(
  prev: readonly ContextAttachment[],
  chip: ContextChipItem,
  fallbackId: string,
): ContextAttachment[] {
  const content = (chip.preview || chip.label || '').trim()
  if (!content) return prev as ContextAttachment[]
  const nextId = chip.id?.trim() || fallbackId
  if (prev.some((a) => a.id === nextId || a.content === content)) {
    return prev as ContextAttachment[]
  }
  return [
    ...prev,
    {
      id: nextId,
      kind: 'text',
      label: chip.label || content.slice(0, 24),
      content,
      ...(chip.meta ? { meta: chip.meta } : {}),
    },
  ]
}

function normalizeTextKey(text: string): string {
  return String(text || '')
    .replace(/\s+/g, ' ')
    .trim()
}

export function loadSessionMessageAttachments(sessionId: string): PersistedMessageAttachmentEntry[] {
  if (!sessionId) return []
  try {
    const raw = localStorage.getItem(`${LS_MSG_ATTACHMENTS_PREFIX}${sessionId}`)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter(
        (entry): entry is PersistedMessageAttachmentEntry =>
          Boolean(
            entry &&
              typeof entry === 'object' &&
              typeof entry.text === 'string' &&
              Array.isArray(entry.attachments) &&
              entry.attachments.length > 0,
          ),
      )
      .map((entry) => ({
        text: entry.text,
        createdAt: typeof entry.createdAt === 'number' ? entry.createdAt : undefined,
        attachments: entry.attachments
          .filter(
            (chip): chip is ContextChipItem =>
              Boolean(chip && typeof chip === 'object' && typeof chip.label === 'string'),
          )
          .map((chip) => ({
            id: String(chip.id || chip.label),
            kind: chip.kind,
            label: chip.label,
            ...(chip.preview ? { preview: chip.preview.slice(0, 120) } : {}),
            ...(chip.meta ? { meta: chip.meta } : {}),
          })),
      }))
      .filter((entry) => entry.attachments.length > 0)
  } catch {
    return []
  }
}

export function saveSessionMessageAttachments(
  sessionId: string,
  entry: { text: string; createdAt?: number; attachments: ContextChipItem[] },
): void {
  if (!sessionId || !entry.attachments || entry.attachments.length === 0) return
  try {
    const existing = loadSessionMessageAttachments(sessionId)
    const compactChips: ContextChipItem[] = entry.attachments.map((chip) => ({
      id: chip.id,
      kind: chip.kind,
      label: chip.label,
      ...(chip.preview ? { preview: chip.preview.slice(0, 120) } : {}),
      ...(chip.meta ? { meta: chip.meta } : {}),
    }))
    const next = [
      ...existing,
      {
        text: entry.text,
        createdAt: entry.createdAt ?? Date.now(),
        attachments: compactChips,
      },
    ].slice(-60)
    localStorage.setItem(`${LS_MSG_ATTACHMENTS_PREFIX}${sessionId}`, JSON.stringify(next))
  } catch {
    // ignore storage errors
  }
}

export function clearSessionMessageAttachments(sessionId: string): void {
  if (!sessionId) return
  try {
    localStorage.removeItem(`${LS_MSG_ATTACHMENTS_PREFIX}${sessionId}`)
  } catch {
    // ignore
  }
}

/**
 * Merge persisted sent attachment chips back onto `role === 'user'` messages loaded from Bridge
 * history so user message bubbles continue showing attached note/folder/excerpt chips after reload.
 */
export function mergeSessionMessageAttachments(
  sessionId: string,
  messages: ChatMessage[],
): ChatMessage[] {
  if (!sessionId || messages.length === 0) return messages
  const saved = loadSessionMessageAttachments(sessionId)
  if (saved.length === 0) return messages

  const usedIndices = new Set<number>()
  let changed = false

  const merged = messages.map((msg) => {
    if (msg.role !== 'user') return msg
    if (msg.attachments && msg.attachments.length > 0) return msg
    const msgKey = normalizeTextKey(msg.text)
    if (!msgKey) return msg

    const matchIdx = saved.findIndex(
      (entry, idx) => !usedIndices.has(idx) && normalizeTextKey(entry.text) === msgKey,
    )
    if (matchIdx < 0) return msg
    usedIndices.add(matchIdx)
    changed = true
    return {
      ...msg,
      attachments: saved[matchIdx].attachments,
    }
  })

  return changed ? merged : messages
}
