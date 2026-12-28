/**
 * Cross-Window Vault Sync & Single-Window `openNote` UI-RPC Capability Handler (`src/capability-handlers.ts`).
 *
 * Wave 2 Single-Loop Architecture:
 *   - All write/extract agent tools (`saveNote`, `exitAndIngestNote`, `extractSource`, `searchNotes`)
 *     run in `mode: "headless"` so they NEVER suffer from dual-window WS hijacking or closed-window timeouts.
 *   - ONLY `openNote` remains `ui-rpc`, registered EXCLUSIVELY in `main.tsx` (NEVER in `floating.tsx`).
 *   - Cross-window vault sync uses a debounced `BroadcastChannel('suiji-vault-sync')` +
 *     `localStorage` `suiji.vault.syncTick.v2` notification to eliminate reload storms.
 */
import type { KnowledgeItem } from './types'
import type { KnowledgeVault } from './vault'

export const SUIJI_VAULT_SYNC_KEY = 'suiji.vault.syncTick.v2'
export const SUIJI_VAULT_SYNC_CHANNEL = 'suiji-vault-sync'

let broadcastTimer: ReturnType<typeof setTimeout> | null = null
let sharedChannel: BroadcastChannel | null = null

function getSyncChannel(): BroadcastChannel | null {
  if (typeof BroadcastChannel === 'undefined' || typeof document === 'undefined') return null
  if (!sharedChannel) {
    try {
      sharedChannel = new BroadcastChannel(SUIJI_VAULT_SYNC_CHANNEL)
    } catch {
      return null
    }
  }
  return sharedChannel
}

/**
 * Broadcast a debounced vault mutation notice across windows after real disk writes.
 */
export function broadcastVaultSync(immediate = false): void {
  const emit = () => {
    broadcastTimer = null
    const tick = String(Date.now())
    try {
      localStorage.setItem(SUIJI_VAULT_SYNC_KEY, tick)
    } catch {
      // ignore storage quota / unavailable errors
    }
    try {
      getSyncChannel()?.postMessage({ type: 'vault-sync', tick })
    } catch {
      // ignore closed channel errors
    }
  }

  if (immediate) {
    if (broadcastTimer !== null) {
      clearTimeout(broadcastTimer)
      broadcastTimer = null
    }
    emit()
    return
  }

  if (broadcastTimer !== null) {
    clearTimeout(broadcastTimer)
  }
  broadcastTimer = setTimeout(emit, 160)
  const maybeNodeTimer = broadcastTimer as unknown as { unref?: () => void }
  maybeNodeTimer?.unref?.()
}

/**
 * Subscribe to cross-window vault sync ticks (via BroadcastChannel & storage events)
 * with built-in trailing debounce so burst writes trigger at most one reload.
 */
export function subscribeVaultSync(onSync: () => void, debounceMs = 160): () => void {
  let pending: ReturnType<typeof setTimeout> | null = null
  const schedule = () => {
    if (pending !== null) clearTimeout(pending)
    pending = setTimeout(() => {
      pending = null
      onSync()
    }, debounceMs)
  }

  const onStorage = (ev: StorageEvent) => {
    if (ev.key === SUIJI_VAULT_SYNC_KEY) schedule()
  }
  window.addEventListener('storage', onStorage)

  let channel: BroadcastChannel | null = null
  const onMessage = () => schedule()
  if (typeof BroadcastChannel !== 'undefined') {
    try {
      channel = new BroadcastChannel(SUIJI_VAULT_SYNC_CHANNEL)
      channel.addEventListener('message', onMessage)
    } catch {
      channel = null
    }
  }

  return () => {
    if (pending !== null) {
      clearTimeout(pending)
      pending = null
    }
    window.removeEventListener('storage', onStorage)
    if (channel) {
      channel.removeEventListener('message', onMessage)
      try {
        channel.close()
      } catch {
        // ignore
      }
    }
  }
}

export interface OpenNoteHandlerOptions {
  vault: KnowledgeVault
  ensureReady?: () => Promise<unknown>
  onReloaded?: () => void
  onSelectNote: (noteId: string, highlight: string | null) => Promise<void>
}

export function resolveOpenNoteTarget(
  vault: KnowledgeVault,
  reqPath: string,
  reqTitle: string,
): KnowledgeItem | undefined {
  const items = vault.getIndex().items
  const normPath = reqPath.replace(/\\/g, '/').replace(/^\/+/, '').trim()
  if (normPath) {
    const lower = normPath.toLowerCase()
    const withMd = lower.endsWith('.md') ? lower : `${lower}.md`
    const byPath =
      items.find((it) => it.notePath === normPath || it.id === normPath) ||
      items.find(
        (it) => it.notePath.toLowerCase() === lower || it.notePath.toLowerCase() === withMd,
      ) ||
      items.find(
        (it) =>
          it.notePath.toLowerCase().endsWith(`/${lower}`) ||
          it.notePath.toLowerCase().endsWith(`/${withMd}`),
      )
    if (byPath) return byPath
  }
  if (reqTitle) {
    const byTitle = vault.findItemByTitle(reqTitle)
    if (byTitle) return byTitle
    const lowerTitle = reqTitle.toLowerCase()
    const fuzzy = items.find(
      (it) =>
        it.title.toLowerCase().includes(lowerTitle) ||
        (it.aliases || []).some((a) => a.toLowerCase().includes(lowerTitle)),
    )
    if (fuzzy) return fuzzy
  }
  if (normPath) {
    const fallback = vault.findItemByTitle(normPath)
    if (fallback) return fallback
  }
  return undefined
}

/**
 * Register the ONLY `ui-rpc` capability (`openNote`) exclusively in `main.tsx`.
 */
export function registerOpenNoteCapabilityHandler(opts: OpenNoteHandlerOptions): () => void {
  const caps = window.DSHApp?.capabilities
  if (!caps?.registerHandler) {
    return () => {}
  }

  return caps.registerHandler('openNote', async (rawInput) => {
    const input = rawInput && typeof rawInput === 'object' ? rawInput : {}
    const reqPath = typeof input.path === 'string' ? input.path.trim() : ''
    const reqTitle = typeof input.title === 'string' ? input.title.trim() : ''
    const highlight = typeof input.highlight === 'string' ? input.highlight.trim() : ''

    if (!reqPath && !reqTitle) {
      throw new Error('openNote requires at least `path` or `title`.')
    }

    if (opts.ensureReady) {
      await opts.ensureReady()
    } else {
      await opts.vault.init()
    }

    let found = resolveOpenNoteTarget(opts.vault, reqPath, reqTitle)
    if (!found) {
      await opts.vault.reload()
      opts.onReloaded?.()
      found = resolveOpenNoteTarget(opts.vault, reqPath, reqTitle)
    }
    if (!found) {
      throw new Error(`未找到笔记：${reqPath || reqTitle}`)
    }

    await opts.onSelectNote(found.id, highlight || null)
    window.DSHApp?.window?.focus?.().catch(() => {})
    return {
      opened: true,
      path: found.notePath,
      title: found.title,
      highlighted: Boolean(highlight),
    }
  })
}
