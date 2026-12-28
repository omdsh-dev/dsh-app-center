/**
 * Conflict-Free Versioned App Storage (`createVersionedAppStore` + `scopedStorageKey`).
 *
 * Designed for DSH APPs running across sidebar, main window, and floating capsule windows:
 *   - Persists JSON envelopes under `<appDir>/data/<name>.json` via `DSHApp.system.{readFile,writeFile}`
 *     with automatic graceful `localStorage` fallback ONLY when running outside Bridge.
 *   - Enforces `schemaVersion` + `migrate(raw, fromVersion)` hook so app upgrades never break user data.
 *   - Serializes all concurrent `save` / `update` calls via an internal promise queue (zero truncation/races).
 *   - Broadcasts cross-window sync ticks via namespaced `<appId>.sync.<name>` `localStorage` key
 *     and debounces incoming `storage` events in `subscribe(cb)` to avoid reload storms.
 *   - `scopedStorageKey(appId, key)` enforces strict `<appId>.<key>` namespace isolation for UI preferences.
 */

export interface AppStorageBridgeSystemLike {
  readFile?: (opts: string | { path: string; encoding?: 'utf8' | 'base64' }) => Promise<{
    ok?: boolean
    content?: string
  }>
  writeFile?: (opts: {
    path: string
    content: string
    encoding?: 'utf8' | 'base64'
  }) => Promise<{ ok?: boolean; bytes?: number }>
  mkdir?: (opts: string | { path: string; recursive?: boolean }) => Promise<{ ok?: boolean }>
}

export interface AppStorageBridgeLike {
  system?: AppStorageBridgeSystemLike
}

export interface AppStorageLike {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
  removeItem?(key: string): void
}

export interface StorageEventLike {
  key: string | null
  newValue: string | null
}

export interface StorageEventTargetLike {
  addEventListener(type: 'storage', listener: (ev: StorageEventLike) => void): void
  removeEventListener(type: 'storage', listener: (ev: StorageEventLike) => void): void
}

export interface VersionedStorageEnvelope<T> {
  schemaVersion: number
  updatedAt: string
  data: T
}

export interface VersionedStorageSyncMeta {
  appId: string
  name: string
  syncKey: string
  seq: number
  ts: number
  origin: string
  schemaVersion?: number
}

export interface VersionedAppStoreOptions<T> {
  /** Stable APP identifier (used to namespace sync & fallback keys). */
  appId: string
  /** Logical store file name under `<appDir>/data/<name>.json` (e.g. `workspace` or `workflows`). */
  name: string
  /** Current positive integer schema version. */
  schemaVersion: number
  /** Factory (or static value) for fresh initial state. */
  defaultValue: T | (() => T)
  /**
   * Migration hook invoked whenever persisted `schemaVersion !== opts.schemaVersion`.
   * Legacy un-enveloped JSON receives `fromVersion = 0`.
   */
  migrate?: (raw: unknown, fromVersion: number) => T
  /** Optional debounce window (ms) to coalesce rapid cross-window sync bursts (default `60`). */
  syncDebounceMs?: number
  /** Optional Bridge override (defaults to `globalThis.DSHApp`). */
  bridge?: AppStorageBridgeLike | null
  /** Optional Storage override for tests (defaults to `globalThis.localStorage`). */
  storage?: AppStorageLike | null
  /** Optional window/EventTarget override for `storage` events (defaults to `globalThis.window`). */
  eventTarget?: StorageEventTargetLike | null
  /** Optional error observer for non-fatal storage/migration issues. */
  onError?: (error: unknown, phase: 'load' | 'save' | 'migrate' | 'sync') => void
}

export interface VersionedAppStore<T> {
  readonly appId: string
  readonly name: string
  readonly filePath: string
  readonly syncKey: string
  readonly fallbackKey: string
  readonly schemaVersion: number
  /** Load and migrate current persisted data. */
  load(): Promise<T>
  /** Queue a serialized write and notify sibling windows. */
  save(data: T): Promise<T>
  /** Atomically serialize load -> transform -> save on the internal write queue. */
  update(updater: (current: T) => T | Promise<T>): Promise<T>
  /** Wait for all currently queued writes to settle. */
  flush(): Promise<void>
  /** Subscribe to cross-window updates from sibling sidebar/main/floating windows. */
  subscribe(listener: (data: T, meta: VersionedStorageSyncMeta) => void): () => void
}

/**
 * Produces a strictly namespaced localStorage key `<appId>.<key>` so APPs never collide
 * on shared WebView / localhost origins.
 */
export function scopedStorageKey(appId: string, key: string): string {
  const cleanAppId = String(appId ?? '').trim().replace(/\.+$/g, '')
  const cleanKey = String(key ?? '').trim().replace(/^\.+/g, '')
  if (!cleanAppId) {
    throw new Error('scopedStorageKey requires a non-empty appId')
  }
  if (!cleanKey) {
    throw new Error('scopedStorageKey requires a non-empty key')
  }
  return `${cleanAppId}.${cleanKey}`
}

function sanitizeStoreName(name: string): string {
  const trimmed = String(name ?? '')
    .trim()
    .replace(/^\/+/, '')
    .replace(/\.json$/i, '')
  if (!trimmed || trimmed.includes('..') || trimmed.includes('/') || trimmed.includes('\\')) {
    throw new Error(`Invalid app store name "${name}": expected a simple file name without path separators`)
  }
  return trimmed
}

function isFileNotFoundError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false
  const rec = err as { code?: unknown; status?: unknown; message?: unknown }
  const code = typeof rec.code === 'string' ? rec.code.toUpperCase() : ''
  if (code === 'ENOENT' || code === 'NOT_FOUND' || code === 'FILE_NOT_FOUND') return true
  if (rec.status === 404) return true
  const msg = typeof rec.message === 'string' ? rec.message : ''
  return /\bENOENT\b|no such file|not found/i.test(msg)
}

function isBridgeUnavailableError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false
  const rec = err as { code?: unknown; message?: unknown }
  const code = typeof rec.code === 'string' ? rec.code.toUpperCase() : ''
  if (
    code === 'BRIDGE_NOT_RUNNING' ||
    code === 'BRIDGE_NOT_CONFIGURED' ||
    code === 'NATIVE_SHELL_UNAVAILABLE' ||
    code === 'FETCH_UNAVAILABLE' ||
    code === 'NETWORK_ERROR'
  ) {
    return true
  }
  const msg = typeof rec.message === 'string' ? rec.message : ''
  return /Bridge URL not found|NATIVE_SHELL_UNAVAILABLE|Failed to connect to DSH Bridge/i.test(msg)
}

function resolveDefaultStorage(): AppStorageLike | null {
  try {
    if (typeof globalThis !== 'undefined' && globalThis.localStorage) {
      return globalThis.localStorage
    }
  } catch {
    // Restricted storage context
  }
  return null
}

function resolveDefaultEventTarget(): StorageEventTargetLike | null {
  try {
    if (
      typeof globalThis !== 'undefined' &&
      typeof (globalThis as unknown as StorageEventTargetLike).addEventListener === 'function' &&
      typeof (globalThis as unknown as StorageEventTargetLike).removeEventListener === 'function'
    ) {
      return globalThis as unknown as StorageEventTargetLike
    }
  } catch {
    // ignore
  }
  return null
}

function resolveDefaultBridge(): AppStorageBridgeLike | null {
  try {
    const candidate = (globalThis as unknown as { DSHApp?: AppStorageBridgeLike }).DSHApp
    if (candidate && typeof candidate === 'object') return candidate
  } catch {
    // ignore
  }
  return null
}

function cloneDefault<T>(defaultValue: T | (() => T)): T {
  if (typeof defaultValue === 'function') {
    return (defaultValue as () => T)()
  }
  if (defaultValue !== null && typeof defaultValue === 'object') {
    try {
      return structuredClone(defaultValue)
    } catch {
      return JSON.parse(JSON.stringify(defaultValue)) as T
    }
  }
  return defaultValue
}

let storeInstanceCounter = 0

export function createVersionedAppStore<T>(
  options: VersionedAppStoreOptions<T>,
): VersionedAppStore<T> {
  const cleanAppId = String(options.appId ?? '').trim()
  if (!cleanAppId) {
    throw new Error('createVersionedAppStore requires a non-empty appId')
  }
  const safeName = sanitizeStoreName(options.name)
  const schemaVersion = Math.floor(Number(options.schemaVersion))
  if (!Number.isFinite(schemaVersion) || schemaVersion < 1) {
    throw new Error('createVersionedAppStore requires schemaVersion >= 1')
  }

  const filePath = `data/${safeName}.json`
  const syncKey = scopedStorageKey(cleanAppId, `sync.${safeName}`)
  const fallbackKey = scopedStorageKey(cleanAppId, `data.${safeName}`)
  const syncDebounceMs =
    typeof options.syncDebounceMs === 'number' && Number.isFinite(options.syncDebounceMs)
      ? Math.max(0, options.syncDebounceMs)
      : 60

  const instanceId = `store-${++storeInstanceCounter}-${Math.random().toString(36).slice(2, 8)}`
  let writeSeq = 0
  let writeQueue: Promise<void> = Promise.resolve()

  const getBridge = (): AppStorageBridgeLike | null =>
    options.bridge !== undefined ? options.bridge : resolveDefaultBridge()

  const getStorage = (): AppStorageLike | null =>
    options.storage !== undefined ? options.storage : resolveDefaultStorage()

  const getEventTarget = (): StorageEventTargetLike | null =>
    options.eventTarget !== undefined ? options.eventTarget : resolveDefaultEventTarget()

  const parseEnvelope = (rawText: string | null | undefined): T => {
    if (!rawText || !rawText.trim()) {
      return cloneDefault(options.defaultValue)
    }
    let parsed: unknown
    try {
      parsed = JSON.parse(rawText)
    } catch (err) {
      options.onError?.(err, 'load')
      return cloneDefault(options.defaultValue)
    }

    const isEnvelope =
      parsed !== null &&
      typeof parsed === 'object' &&
      !Array.isArray(parsed) &&
      typeof (parsed as Record<string, unknown>).schemaVersion === 'number' &&
      'data' in (parsed as Record<string, unknown>)

    const fromVersion = isEnvelope
      ? Math.floor((parsed as VersionedStorageEnvelope<unknown>).schemaVersion)
      : 0
    const rawData = isEnvelope ? (parsed as VersionedStorageEnvelope<unknown>).data : parsed

    if (fromVersion === schemaVersion) {
      return rawData as T
    }

    if (typeof options.migrate === 'function') {
      try {
        return options.migrate(rawData, fromVersion)
      } catch (err) {
        options.onError?.(err, 'migrate')
        return cloneDefault(options.defaultValue)
      }
    }

    return cloneDefault(options.defaultValue)
  }

  const readRaw = async (): Promise<string | null> => {
    const bridge = getBridge()
    if (typeof bridge?.system?.readFile === 'function') {
      try {
        const res = await bridge.system.readFile({ path: filePath, encoding: 'utf8' })
        if (typeof res?.content === 'string') return res.content
        return null
      } catch (err) {
        if (isFileNotFoundError(err)) {
          return null
        }
        if (!isBridgeUnavailableError(err)) {
          options.onError?.(err, 'load')
          return null
        }
        // Outside Bridge runtime: fall through to localStorage fallback
      }
    }

    const storage = getStorage()
    if (!storage) return null
    try {
      return storage.getItem(fallbackKey)
    } catch (err) {
      options.onError?.(err, 'load')
      return null
    }
  }

  const broadcastSyncTick = () => {
    const storage = getStorage()
    if (!storage) return
    writeSeq += 1
    const payload = JSON.stringify({
      seq: writeSeq,
      ts: Date.now(),
      origin: instanceId,
      schemaVersion,
    })
    try {
      storage.setItem(syncKey, payload)
    } catch (err) {
      options.onError?.(err, 'sync')
    }
  }

  const writeRaw = async (serialized: string): Promise<void> => {
    const bridge = getBridge()
    if (typeof bridge?.system?.writeFile === 'function') {
      try {
        await bridge.system.writeFile({ path: filePath, content: serialized, encoding: 'utf8' })
        broadcastSyncTick()
        return
      } catch (err) {
        if (isFileNotFoundError(err) && typeof bridge.system.mkdir === 'function') {
          try {
            await bridge.system.mkdir({ path: 'data', recursive: true })
            await bridge.system.writeFile({ path: filePath, content: serialized, encoding: 'utf8' })
            broadcastSyncTick()
            return
          } catch (retryErr) {
            if (!isBridgeUnavailableError(retryErr)) {
              options.onError?.(retryErr, 'save')
              throw retryErr
            }
          }
        } else if (!isBridgeUnavailableError(err)) {
          options.onError?.(err, 'save')
          throw err
        }
        // Outside Bridge runtime: fall through to localStorage fallback
      }
    }

    const storage = getStorage()
    if (!storage) {
      throw new Error(`No Bridge filesystem or localStorage available to persist ${filePath}`)
    }
    try {
      storage.setItem(fallbackKey, serialized)
      broadcastSyncTick()
    } catch (err) {
      options.onError?.(err, 'save')
      throw err
    }
  }

  const serializeEnvelope = (data: T): string => {
    const envelope: VersionedStorageEnvelope<T> = {
      schemaVersion,
      updatedAt: new Date().toISOString(),
      data,
    }
    return JSON.stringify(envelope, null, 2)
  }

  const load = async (): Promise<T> => {
    const raw = await readRaw()
    return parseEnvelope(raw)
  }

  const enqueueWrite = <R>(task: () => Promise<R>): Promise<R> => {
    const run = writeQueue.then(task, task)
    writeQueue = run.then(
      () => undefined,
      () => undefined,
    )
    return run
  }

  const save = (data: T): Promise<T> =>
    enqueueWrite(async () => {
      const serialized = serializeEnvelope(data)
      await writeRaw(serialized)
      return data
    })

  const update = (updater: (current: T) => T | Promise<T>): Promise<T> =>
    enqueueWrite(async () => {
      const current = await load()
      const next = await updater(current)
      const serialized = serializeEnvelope(next)
      await writeRaw(serialized)
      return next
    })

  const flush = (): Promise<void> => writeQueue

  // Cross-window sync listener management with storm-safe coalescing
  const listeners = new Set<(data: T, meta: VersionedStorageSyncMeta) => void>()
  let attachedTarget: StorageEventTargetLike | null = null
  let debounceTimer: ReturnType<typeof setTimeout> | null = null
  let pendingMeta: VersionedStorageSyncMeta | null = null
  let syncReloadInFlight = false
  let syncReloadQueued = false

  const dispatchSyncedLoad = async () => {
    if (listeners.size === 0) return
    if (syncReloadInFlight) {
      syncReloadQueued = true
      return
    }
    syncReloadInFlight = true
    const meta = pendingMeta
    pendingMeta = null
    try {
      const freshData = await load()
      if (!meta) return
      for (const listener of Array.from(listeners)) {
        try {
          listener(freshData, meta)
        } catch (err) {
          options.onError?.(err, 'sync')
        }
      }
    } catch (err) {
      options.onError?.(err, 'sync')
    } finally {
      syncReloadInFlight = false
      if (syncReloadQueued && listeners.size > 0) {
        syncReloadQueued = false
        if (pendingMeta) {
          void dispatchSyncedLoad()
        }
      }
    }
  }

  const onStorageEvent = (ev: StorageEventLike) => {
    if (!ev || ev.key !== syncKey || !ev.newValue) return
    let parsed: { seq?: unknown; ts?: unknown; origin?: unknown; schemaVersion?: unknown }
    try {
      parsed = JSON.parse(ev.newValue) as {
        seq?: unknown
        ts?: unknown
        origin?: unknown
        schemaVersion?: unknown
      }
    } catch {
      return
    }
    const origin = typeof parsed.origin === 'string' ? parsed.origin : ''
    if (origin && origin === instanceId) return

    pendingMeta = {
      appId: cleanAppId,
      name: safeName,
      syncKey,
      seq: typeof parsed.seq === 'number' ? parsed.seq : 0,
      ts: typeof parsed.ts === 'number' ? parsed.ts : Date.now(),
      origin,
      ...(typeof parsed.schemaVersion === 'number'
        ? { schemaVersion: parsed.schemaVersion }
        : {}),
    }

    if (syncDebounceMs === 0) {
      void dispatchSyncedLoad()
      return
    }

    if (debounceTimer) {
      clearTimeout(debounceTimer)
    }
    debounceTimer = setTimeout(() => {
      debounceTimer = null
      void dispatchSyncedLoad()
    }, syncDebounceMs)
  }

  const attachListenerIfNeeded = () => {
    if (attachedTarget || listeners.size === 0) return
    const target = getEventTarget()
    if (!target) return
    target.addEventListener('storage', onStorageEvent)
    attachedTarget = target
  }

  const detachListenerIfIdle = () => {
    if (listeners.size > 0) return
    if (debounceTimer) {
      clearTimeout(debounceTimer)
      debounceTimer = null
    }
    pendingMeta = null
    syncReloadQueued = false
    if (attachedTarget) {
      attachedTarget.removeEventListener('storage', onStorageEvent)
      attachedTarget = null
    }
  }

  const subscribe = (listener: (data: T, meta: VersionedStorageSyncMeta) => void): (() => void) => {
    if (typeof listener !== 'function') {
      throw new Error('store.subscribe requires a listener function')
    }
    listeners.add(listener)
    attachListenerIfNeeded()
    return () => {
      listeners.delete(listener)
      detachListenerIfIdle()
    }
  }

  return {
    appId: cleanAppId,
    name: safeName,
    filePath,
    syncKey,
    fallbackKey,
    schemaVersion,
    load,
    save,
    update,
    flush,
    subscribe,
  }
}
