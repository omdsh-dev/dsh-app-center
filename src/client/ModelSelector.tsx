/**
 * DSH Native Model & Reasoning Effort Selector (`ModelSelector.tsx`).
 *
 * Strategy:
 * 1. Inside DSH Desktop (`ctx` present and `ui-model-selection` registered on
 *    `conversation.input.model`): directly mounts DSH Desktop's REAL native
 *    `ModelSelect` component (portaled MenuSurface, search, reasoning effort,
 *    provider ordering, `conversation.input.model.label` badges, and shared
 *    `ctx.modelDirectories` state for active sessions, plus a lightweight
 *    pre-session directory store before a session exists in Stage 1).
 * 2. Outside DSH Desktop (standalone Swift `--build-panel` or when the native
 *    slot is unavailable): renders a DSH-token-identical fallback matching
 *    `ModelSelect.module.css`.
 *
 * Strict Cordis 4 safety:
 * - NEVER accesses `ctx.remote.session` directly without inject.
 * - Always resolves dotted remote namespaces via `getRemoteNamespace(ctx, 'session')`
 *   and falls back to `/app-center` RPC (`getModelCatalog` / `selectSessionModel`).
 * - Zero `@deepseek-ai/dsh-client-ui-primitives` imports and zero hard-coded colors.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { CheckIcon, ChevronRightIcon, QuietSpinner } from './icons'
import {
  callAppCenterRpc,
  getClientService,
  getRemoteNamespace,
  subscribeRemoteNamespace,
} from './rpc'
import type {
  DshClientContext,
  ModelCatalogItem,
  ModelCatalogPayload,
  ModelProviderGroup,
  ModelSelectionChoice,
  TranslateFn,
} from './types'

export interface ModelSelectorProps {
  ctx?: DshClientContext
  t: TranslateFn
  sessionId?: string
  value: ModelSelectionChoice | null
  disabled?: boolean
  compact?: boolean
  /** Automatically emit catalog default via onChange when value is null (default: true). */
  autoSelectDefault?: boolean
  /** Fallback menu popover opening direction (default: 'up'). */
  menuPlacement?: 'up' | 'down'
  onChange: (next: ModelSelectionChoice) => void | Promise<void>
  /** Optional standalone catalog loader (used in Swift --build-panel without Cordis ctx). */
  loadCatalogOverride?: () => Promise<ModelCatalogPayload>
  /** Optional standalone session model switcher (used in Swift --build-panel). */
  selectModelOverride?: (selection: ModelSelectionChoice) => Promise<void>
}

interface NativeDirectorySnapshot {
  current: ModelSelectionChoice | null
  retainedEffort?: string
  routable: boolean | null
  groups: readonly ModelProviderGroup[]
  failures: ReadonlyArray<{ id: string; name: string; message: string }>
  status: 'idle' | 'loading' | 'ready' | 'selecting' | 'error'
  pending: ModelSelectionChoice | null
  error: string | null
}

interface NativeDirectoryStore {
  getSnapshot(): NativeDirectorySnapshot
  subscribe(listener: () => void): () => void
}

interface NativeModelSelectInjected {
  available: boolean
  directory: NativeDirectoryStore
  load: () => void
  select: (selection: ModelSelectionChoice) => Promise<
    | { ok: true; value: undefined }
    | { ok: false; error: { code: string; message: string } }
    | undefined
  >
}

interface NativeSlotEntry {
  component: unknown
  inject?: (...args: unknown[]) => Record<string, unknown>
  locale?: string
}

const EMPTY_CATALOG: ModelCatalogPayload = {
  default: null,
  routableProviders: [],
  groups: [],
  failures: [],
}

const NOOP_SUBSCRIBE = () => () => {}

function unwrapRemotePayload(raw: unknown): unknown {
  if (raw && typeof raw === 'object' && 'ok' in raw) {
    const rec = raw as { ok?: boolean; value?: unknown }
    if (rec.ok === true && 'value' in rec) return rec.value
  }
  return raw
}

function normalizeClientCatalog(raw: unknown): ModelCatalogPayload {
  const unwrapped = unwrapRemotePayload(raw)
  if (!unwrapped || typeof unwrapped !== 'object') return EMPTY_CATALOG
  const rec = unwrapped as Record<string, unknown>
  const defRaw = rec.default && typeof rec.default === 'object' ? (rec.default as Record<string, unknown>) : null
  const defaultSel: ModelSelectionChoice | null =
    defRaw && typeof defRaw.provider === 'string' && typeof defRaw.model === 'string'
      ? {
          provider: defRaw.provider,
          model: defRaw.model,
          ...(typeof defRaw.reasoningEffort === 'string' ? { reasoningEffort: defRaw.reasoningEffort } : {}),
        }
      : null
  const groups: ModelProviderGroup[] = Array.isArray(rec.groups)
    ? rec.groups
        .filter((g): g is Record<string, unknown> => Boolean(g && typeof g === 'object'))
        .map((g) => ({
          id: String(g.id ?? ''),
          name: String(g.name ?? g.id ?? ''),
          models: Array.isArray(g.models)
            ? g.models
                .filter((m): m is Record<string, unknown> => Boolean(m && typeof m === 'object'))
                .map((m): ModelCatalogItem => {
                  const rRaw = m.reasoning && typeof m.reasoning === 'object'
                    ? (m.reasoning as Record<string, unknown>)
                    : null
                  const efforts = rRaw && Array.isArray(rRaw.efforts)
                    ? rRaw.efforts
                        .filter((e): e is Record<string, unknown> => Boolean(e && typeof e === 'object'))
                        .map((e) => ({
                          id: String(e.id ?? ''),
                          name: String(e.name ?? e.id ?? ''),
                          ...(typeof e.description === 'string' ? { description: e.description } : {}),
                        }))
                        .filter((e) => e.id.length > 0)
                    : []
                  return {
                    id: String(m.id ?? ''),
                    name: String(m.name ?? m.id ?? ''),
                    ...(typeof m.description === 'string' ? { description: m.description } : {}),
                    ...(efforts.length > 0
                      ? {
                          reasoning: {
                            efforts,
                            ...(typeof rRaw?.defaultEffort === 'string'
                              ? { defaultEffort: rRaw.defaultEffort }
                              : {}),
                          },
                        }
                      : {}),
                  }
                })
                .filter((m) => m.id.length > 0)
            : [],
        }))
        .filter((g) => g.id.length > 0 && g.models.length > 0)
    : []
  const failures = Array.isArray(rec.failures)
    ? rec.failures
        .filter((f): f is Record<string, unknown> => Boolean(f && typeof f === 'object'))
        .map((f) => ({
          id: String(f.id ?? ''),
          name: String(f.name ?? f.id ?? ''),
          message: String(f.message ?? ''),
        }))
        .filter((f) => f.id.length > 0)
    : []
  return {
    default: defaultSel,
    routableProviders: Array.isArray(rec.routableProviders)
      ? rec.routableProviders.filter((p): p is string => typeof p === 'string')
      : groups.map((g) => g.id),
    groups,
    failures,
  }
}

async function fetchCatalogSafely(
  ctx?: DshClientContext,
  loadCatalogOverride?: () => Promise<ModelCatalogPayload>,
): Promise<ModelCatalogPayload> {
  if (loadCatalogOverride) {
    return loadCatalogOverride()
  }
  if (!ctx) return EMPTY_CATALOG

  let next: ModelCatalogPayload = EMPTY_CATALOG
  let lastError: unknown = null

  // 1. Direct DSH Client Remote (`remote.session.modelCatalog`)
  const remoteSession = getRemoteNamespace(ctx, 'session')
  if (typeof remoteSession?.modelCatalog === 'function') {
    try {
      const raw = await remoteSession.modelCatalog()
      if (raw && typeof raw === 'object' && (raw as { ok?: boolean }).ok === false) {
        const errObj = (raw as { error?: { code?: string; message?: string } }).error
        lastError = new Error(errObj?.message || errObj?.code || 'modelCatalog failed')
      } else {
        next = normalizeClientCatalog(raw)
      }
    } catch (err) {
      lastError = err
    }
  }

  // 2. Host `/app-center` RPC (`getModelCatalog`, backed by `resolveHostModelCatalog`)
  if (next.groups.length === 0) {
    try {
      const viaRpc = await callAppCenterRpc(ctx, 'getModelCatalog', undefined)
      if (viaRpc.groups.length > 0 || viaRpc.failures.length > 0 || !lastError) {
        next = viaRpc
      }
    } catch (err) {
      if (!lastError) lastError = err
    }
  }

  if (next.groups.length === 0 && next.failures.length === 0 && lastError) {
    throw lastError
  }
  return next
}

async function applySessionModelSafely(
  selection: ModelSelectionChoice,
  opts: {
    ctx?: DshClientContext
    sessionId?: string
    selectModelOverride?: (selection: ModelSelectionChoice) => Promise<void>
  },
): Promise<void> {
  if (opts.selectModelOverride) {
    await opts.selectModelOverride(selection)
    return
  }
  if (!opts.sessionId || !opts.ctx) return

  const remoteSession = getRemoteNamespace(opts.ctx, 'session')
  let applied = false
  if (typeof remoteSession?.selectModel === 'function') {
    try {
      const res = await remoteSession.selectModel({
        sessionId: opts.sessionId,
        provider: selection.provider,
        model: selection.model,
        ...(selection.reasoningEffort ? { reasoningEffort: selection.reasoningEffort } : {}),
      })
      if (!res || res.ok !== false) applied = true
    } catch {
      // Fall back to App Center RPC
    }
  }
  if (!applied) {
    await callAppCenterRpc(opts.ctx, 'selectSessionModel', {
      sessionId: opts.sessionId,
      provider: selection.provider,
      model: selection.model,
      ...(selection.reasoningEffort ? { reasoningEffort: selection.reasoningEffort } : {}),
    })
  }
}

function getSlotEntries(ctx: DshClientContext | undefined, key: string): readonly NativeSlotEntry[] {
  if (!ctx) return []
  const slots = getClientService<DshClientContext['slots']>(ctx, 'slots')
  if (!slots) return []
  try {
    if (typeof slots.entriesOfSlot === 'function') {
      const entries = slots.entriesOfSlot(key)
      if (Array.isArray(entries) && entries.length > 0) return entries
    }
    if (typeof slots.entries === 'function') {
      const entries = slots.entries(key)
      if (Array.isArray(entries) && entries.length > 0) return entries
    }
  } catch {
    // Ignore strict slot access errors
  }
  return []
}

function createLocalDirectoryStore(initial: NativeDirectorySnapshot): NativeDirectoryStore & {
  set(next: NativeDirectorySnapshot): void
  patch(partial: Partial<NativeDirectorySnapshot>): void
} {
  let snapshot = initial
  const listeners = new Set<() => void>()
  const emit = () => {
    for (const listener of listeners) listener()
  }
  return {
    getSnapshot: () => snapshot,
    subscribe: (listener) => {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
    set: (next) => {
      snapshot = next
      emit()
    },
    patch: (partial) => {
      snapshot = { ...snapshot, ...partial }
      emit()
    },
  }
}

function isSameSelection(
  a: ModelSelectionChoice | null | undefined,
  b: ModelSelectionChoice | null | undefined,
): boolean {
  if (a === b) return true
  if (!a || !b) return false
  return (
    a.provider === b.provider
    && a.model === b.model
    && (a.reasoningEffort ?? undefined) === (b.reasoningEffort ?? undefined)
  )
}

/**
 * Mounts DSH Desktop's real native `ModelSelect` (`conversation.input.model`)
 * either bound directly to the session's shared `ModelDirectory` (Stage 2) or
 * backed by a pre-session local directory store (Stage 1).
 */
function NativeDshModelSelect({
  ctx,
  entry,
  sessionId,
  value,
  disabled,
  autoSelectDefault = true,
  onChange,
}: {
  ctx: DshClientContext
  entry: NativeSlotEntry
  sessionId?: string
  value: ModelSelectionChoice | null
  disabled: boolean
  autoSelectDefault?: boolean
  onChange: (next: ModelSelectionChoice) => void | Promise<void>
}) {
  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange
  const valueRef = useRef(value)
  valueRef.current = value

  // Re-evaluate when the session list changes (handles newly created sessionId binding)
  const sessionsService = getClientService<DshClientContext['sessions']>(ctx, 'sessions')
  const sessionList = sessionsService?.list
  const listSnapshot = useSyncExternalStore(
    useCallback(
      (listener: () => void) => (sessionList ? sessionList.subscribe(listener) : NOOP_SUBSCRIBE()),
      [sessionList],
    ),
    useCallback(() => (sessionList ? sessionList.getSnapshot() : undefined), [sessionList]),
  )

  // Try attaching to DSH's real per-session ModelDirectory when sessionId is bound
  const sessionInjected = useMemo<NativeModelSelectInjected | null>(() => {
    if (!sessionId || typeof entry.inject !== 'function') return null
    // Touch listSnapshot so we retry once the session appears in ctx.sessions
    void listSnapshot?.byId?.[sessionId]
    try {
      const res = entry.inject(sessionId) as Partial<NativeModelSelectInjected> | undefined
      if (
        res
        && typeof res.available === 'boolean'
        && res.directory
        && typeof res.directory.getSnapshot === 'function'
        && typeof res.directory.subscribe === 'function'
        && typeof res.load === 'function'
        && typeof res.select === 'function'
      ) {
        return res as NativeModelSelectInjected
      }
    } catch {
      // Session binding not ready yet; fall back to pre-session local directory
    }
    return null
  }, [entry, sessionId, listSnapshot])

  // Local pre-session directory store (Stage 1 or while Stage 2 binding is initializing)
  const localStore = useMemo(
    () =>
      createLocalDirectoryStore({
        current: value,
        routable: null,
        groups: [],
        failures: [],
        status: 'idle',
        pending: null,
        error: null,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [ctx],
  )

  // Sync controlled `value` into localStore when operating in pre-session mode
  useEffect(() => {
    if (sessionInjected) return
    const snap = localStore.getSnapshot()
    if (value && !isSameSelection(snap.current, value)) {
      const routable = snap.groups.length > 0
        ? snap.groups.some((g) => g.id === value.provider && g.models.some((m) => m.id === value.model))
        : snap.routable
      localStore.patch({ current: value, routable })
    }
  }, [sessionInjected, value, localStore])

  const loadLocalCatalog = useCallback(() => {
    const cur = localStore.getSnapshot()
    if (cur.status === 'loading') return
    localStore.patch({ status: 'loading', error: null })
    void fetchCatalogSafely(ctx)
      .then((cat) => {
        const current = valueRef.current ?? localStore.getSnapshot().current ?? cat.default
        const routable = current
          ? cat.groups.some((g) => g.id === current.provider && g.models.some((m) => m.id === current.model))
          : null
        localStore.set({
          current,
          routable,
          groups: cat.groups,
          failures: cat.failures,
          status: 'ready',
          pending: null,
          error: null,
        })
        if (autoSelectDefault && !valueRef.current && cat.default) {
          void onChangeRef.current(cat.default)
        }
      })
      .catch((err) => {
        localStore.patch({
          status: 'error',
          error: err instanceof Error ? err.message : String(err),
        })
      })
  }, [ctx, localStore])

  // Trigger initial load on mount & automatically reload if `remote.session` becomes ready late
  useEffect(() => {
    if (sessionInjected) {
      sessionInjected.load()
      return undefined
    }
    loadLocalCatalog()
    return subscribeRemoteNamespace(ctx, () => {
      if (localStore.getSnapshot().groups.length === 0) {
        loadLocalCatalog()
      }
    })
  }, [ctx, sessionInjected, loadLocalCatalog, localStore])

  // Mirror session-backed selection back to parent `onChange`
  useEffect(() => {
    if (!sessionInjected) return undefined
    const sync = () => {
      const cur = sessionInjected.directory.getSnapshot()?.current
      if (cur && !isSameSelection(cur, valueRef.current)) {
        void onChangeRef.current(cur)
      }
    }
    sync()
    return sessionInjected.directory.subscribe(sync)
  }, [sessionInjected])

  const selectLocal = useCallback(
    async (selection: ModelSelectionChoice) => {
      const snap = localStore.getSnapshot()
      const matchedModel = snap.groups
        .find((g) => g.id === selection.provider)
        ?.models.find((m) => m.id === selection.model)
      const normalized: ModelSelectionChoice = {
        provider: selection.provider,
        model: selection.model,
        ...(selection.reasoningEffort !== undefined
          ? { reasoningEffort: selection.reasoningEffort }
          : matchedModel?.reasoning?.defaultEffort !== undefined
            ? { reasoningEffort: matchedModel.reasoning.defaultEffort }
            : {}),
      }
      localStore.patch({ status: 'selecting', pending: normalized, error: null })
      try {
        if (sessionId) {
          await applySessionModelSafely(normalized, { ctx, sessionId })
        }
        await onChangeRef.current(normalized)
        localStore.patch({
          current: normalized,
          routable: true,
          status: 'ready',
          pending: null,
          error: null,
        })
        return { ok: true as const, value: undefined }
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err)
        localStore.patch({ status: 'error', pending: null, error: msg })
        return { ok: false as const, error: { code: 'app-center/select-failed', message: msg } }
      }
    },
    [ctx, sessionId, localStore],
  )

  // Bind DSH's native `model` locale dictionary
  const modelT = useMemo(() => {
    const locale = getClientService<DshClientContext['locale']>(ctx, 'locale')
    if (typeof locale?.bind === 'function') {
      try {
        return locale.bind(entry.locale || 'model')
      } catch {
        // fallback below
      }
    }
    return (key: string) => key
  }, [ctx, entry.locale])

  // Render DSH's child `conversation.input.model.label` slot if registered
  const renderLabelSlot = useCallback(
    (
      slotKey: string,
      owner: Record<string, unknown>,
      opts?: { fallback?: React.ReactNode },
    ): React.ReactNode => {
      const labelEntries = getSlotEntries(ctx, slotKey)
      const labelEntry = labelEntries[0]
      if (labelEntry && typeof labelEntry.component === 'function') {
        const LabelComp = labelEntry.component as React.ComponentType<Record<string, unknown>>
        const locale = getClientService<DshClientContext['locale']>(ctx, 'locale')
        const labelT =
          labelEntry.locale && typeof locale?.bind === 'function'
            ? locale.bind(labelEntry.locale)
            : modelT
        return React.createElement(LabelComp, { ...owner, t: labelT })
      }
      if (opts && 'fallback' in opts) return opts.fallback
      const model = owner.model as { name?: string } | undefined
      return model?.name ?? null
    },
    [ctx, modelT],
  )

  const NativeComp = entry.component as React.ComponentType<Record<string, unknown>>
  const activeInjected: NativeModelSelectInjected = sessionInjected ?? {
    available: true,
    directory: localStore,
    load: loadLocalCatalog,
    select: selectLocal,
  }

  return React.createElement(NativeComp, {
    locked: disabled,
    available: activeInjected.available,
    directory: activeInjected.directory,
    load: activeInjected.load,
    select: activeInjected.select,
    t: modelT,
    renderSlot: renderLabelSlot,
  })
}

class NativeSelectorErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true }
  }
  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}

/**
 * Fallback DSH-styled model selector used in standalone Swift `--build-panel`
 * (where DSH's Cordis `ui-model-selection` slot is absent) or if native slot
 * rendering fails.
 */
function FallbackModelSelector({
  ctx,
  t,
  sessionId,
  value,
  disabled = false,
  compact = false,
  autoSelectDefault = true,
  menuPlacement = 'up',
  onChange,
  loadCatalogOverride,
  selectModelOverride,
}: ModelSelectorProps) {
  const [catalog, setCatalog] = useState<ModelCatalogPayload>(EMPTY_CATALOG)
  const [loading, setLoading] = useState(false)
  const [switching, setSwitching] = useState(false)
  const [open, setOpen] = useState(false)
  const [pane, setPane] = useState<'root' | 'model' | 'effort'>('root')
  const [query, setQuery] = useState('')
  const [errorText, setErrorText] = useState<string | null>(null)

  const rootRef = useRef<HTMLDivElement | null>(null)
  const searchRef = useRef<HTMLInputElement | null>(null)

  const loadCatalog = useCallback(async () => {
    setLoading(true)
    setErrorText(null)
    try {
      const next = await fetchCatalogSafely(ctx, loadCatalogOverride)
      setCatalog(next)
      if (autoSelectDefault && !value && next.default) {
        void onChange(next.default)
      }
    } catch (err) {
      setErrorText(err instanceof Error ? err.message : String(err))
    } finally {
      setLoading(false)
    }
  }, [ctx, loadCatalogOverride, value, onChange])

  useEffect(() => {
    void loadCatalog()
    // Load once on mount so the trigger shows the active default model
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ctx, loadCatalogOverride])

  useEffect(() => {
    if (!open) return undefined
    const handlePointer = (ev: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(ev.target as Node)) {
        setOpen(false)
        setPane('root')
      }
    }
    const handleKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        ev.preventDefault()
        if (pane !== 'root') {
          setPane('root')
        } else {
          setOpen(false)
        }
      }
    }
    document.addEventListener('mousedown', handlePointer)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handlePointer)
      document.removeEventListener('keydown', handleKey)
    }
  }, [open, pane])

  useEffect(() => {
    if (open && pane === 'model') {
      searchRef.current?.focus()
    }
  }, [open, pane])

  const effectiveSelection = value ?? catalog.default

  const allModels = useMemo(
    () =>
      catalog.groups.flatMap((group) =>
        group.models.map((model) => ({ group, model })),
      ),
    [catalog.groups],
  )

  const currentMatch = useMemo(() => {
    if (!effectiveSelection) return undefined
    return allModels.find(
      (item) =>
        item.group.id === effectiveSelection.provider &&
        item.model.id === effectiveSelection.model,
    )
  }, [allModels, effectiveSelection])

  const currentReasoning = currentMatch?.model.reasoning
  const effectiveEffortId =
    effectiveSelection?.reasoningEffort ?? currentReasoning?.defaultEffort
  const currentEffortLabel = useMemo(() => {
    if (!currentReasoning || !effectiveEffortId) return undefined
    return (
      currentReasoning.efforts.find((e) => e.id === effectiveEffortId)?.name ??
      effectiveEffortId
    )
  }, [currentReasoning, effectiveEffortId])

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return catalog.groups
    return catalog.groups
      .map((group) => ({
        ...group,
        models: group.models.filter(
          (m) =>
            m.name.toLowerCase().includes(q) ||
            m.id.toLowerCase().includes(q) ||
            group.name.toLowerCase().includes(q),
        ),
      }))
      .filter((group) => group.models.length > 0)
  }, [catalog.groups, query])

  const commitSelection = async (next: ModelSelectionChoice) => {
    setErrorText(null)
    setSwitching(true)
    try {
      await applySessionModelSafely(next, { ctx, sessionId, selectModelOverride })
      await onChange(next)
      setOpen(false)
      setPane('root')
    } catch (err) {
      setErrorText(err instanceof Error ? err.message : String(err))
    } finally {
      setSwitching(false)
    }
  }

  const triggerModelName = currentMatch?.model.name
    ?? effectiveSelection?.model
    ?? (loading ? t('modelLoading') : t('modelDefault'))

  const showSearch = allModels.length > 4

  return (
    <div
      ref={rootRef}
      className={compact ? 'dsh-app-center-model-wrap dsh-app-center-model-wrap-compact' : 'dsh-app-center-model-wrap'}
    >
      <button
        type="button"
        className="dsh-app-center-model-trigger"
        disabled={disabled || switching}
        aria-haspopup="menu"
        aria-expanded={open}
        title={
          currentEffortLabel
            ? `${triggerModelName} · ${currentEffortLabel}`
            : triggerModelName
        }
        onClick={() => {
          if (open) {
            setOpen(false)
            setPane('root')
          } else {
            setQuery('')
            setPane(currentReasoning ? 'root' : 'model')
            setOpen(true)
            void loadCatalog()
          }
        }}
      >
        <span className="dsh-app-center-model-name">{triggerModelName}</span>
        {currentEffortLabel && (
          <span className="dsh-app-center-model-effort">{currentEffortLabel}</span>
        )}
        {switching ? (
          <QuietSpinner size={11} />
        ) : (
          <svg
            className="dsh-app-center-model-chevron"
            data-open={open ? 'true' : undefined}
            width="12"
            height="12"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4.5 6.25L8 9.75l3.5-3.5" />
          </svg>
        )}
      </button>

      {open && (
        <div
          className="dsh-app-center-model-menu"
          data-placement={menuPlacement}
          role="menu"
          aria-label={t('modelMenuAria')}
        >
          {pane === 'root' && (
            <>
              <button
                type="button"
                role="menuitem"
                className="dsh-app-center-model-row"
                onClick={() => setPane('model')}
              >
                <span className="dsh-app-center-model-row-label">{t('modelLabel')}</span>
                <span className="dsh-app-center-model-row-val">{triggerModelName}</span>
                <ChevronRightIcon size={12} />
              </button>
              {currentReasoning && (
                <button
                  type="button"
                  role="menuitem"
                  className="dsh-app-center-model-row"
                  onClick={() => setPane('effort')}
                >
                  <span className="dsh-app-center-model-row-label">{t('modelEffortLabel')}</span>
                  <span className="dsh-app-center-model-row-val">
                    {currentEffortLabel ?? t('modelEffortDefault')}
                  </span>
                  <ChevronRightIcon size={12} />
                </button>
              )}
            </>
          )}

          {pane === 'model' && (
            <>
              {currentReasoning && (
                <div className="dsh-app-center-model-pane-head">
                  <button
                    type="button"
                    className="dsh-app-center-model-back"
                    onClick={() => setPane('root')}
                  >
                    ‹ {t('modelLabel')}
                  </button>
                </div>
              )}
              {showSearch && (
                <div className="dsh-app-center-model-search-row">
                  <input
                    ref={searchRef}
                    type="text"
                    className="dsh-app-center-model-search"
                    value={query}
                    placeholder={t('modelSearchPlaceholder')}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>
              )}
              {loading && catalog.groups.length === 0 && (
                <div className="dsh-app-center-model-status">{t('modelLoading')}</div>
              )}
              {errorText && (
                <div className="dsh-app-center-model-err">
                  <span>{errorText}</span>
                  <button
                    type="button"
                    className="dsh-app-center-model-retry"
                    onClick={() => void loadCatalog()}
                  >
                    {t('retryAction')}
                  </button>
                </div>
              )}
              <div className="dsh-app-center-model-groups">
                {filteredGroups.map((group) => (
                  <div key={group.id} className="dsh-app-center-model-group">
                    <div className="dsh-app-center-model-group-title">{group.name}</div>
                    {group.models.map((m) => {
                      const isSelected =
                        effectiveSelection?.provider === group.id &&
                        effectiveSelection?.model === m.id
                      return (
                        <button
                          key={`${group.id}/${m.id}`}
                          type="button"
                          role="menuitemradio"
                          aria-checked={isSelected}
                          className="dsh-app-center-model-opt"
                          data-selected={isSelected ? 'true' : undefined}
                          disabled={switching}
                          onClick={() => {
                            const nextEffort = isSelected
                              ? effectiveSelection?.reasoningEffort ?? m.reasoning?.defaultEffort
                              : m.reasoning?.defaultEffort
                            void commitSelection({
                              provider: group.id,
                              model: m.id,
                              ...(nextEffort ? { reasoningEffort: nextEffort } : {}),
                            })
                          }}
                        >
                          <span className="dsh-app-center-model-opt-name" title={m.name}>
                            {m.name}
                          </span>
                          {isSelected && (
                            <span className="dsh-app-center-model-check">
                              <CheckIcon size={13} />
                            </span>
                          )}
                        </button>
                      )
                    })}
                  </div>
                ))}
                {!loading && filteredGroups.length === 0 && (
                  <div className="dsh-app-center-model-status">{t('modelEmpty')}</div>
                )}
              </div>
            </>
          )}

          {pane === 'effort' && currentReasoning && effectiveSelection && (
            <>
              <div className="dsh-app-center-model-pane-head">
                <button
                  type="button"
                  className="dsh-app-center-model-back"
                  onClick={() => setPane('root')}
                >
                  ‹ {t('modelEffortLabel')}
                </button>
              </div>
              <div className="dsh-app-center-model-groups">
                {currentReasoning.efforts.map((eff) => {
                  const isSelected = effectiveEffortId === eff.id
                  return (
                    <button
                      key={eff.id}
                      type="button"
                      role="menuitemradio"
                      aria-checked={isSelected}
                      className="dsh-app-center-model-opt"
                      data-selected={isSelected ? 'true' : undefined}
                      disabled={switching}
                      onClick={() => {
                        void commitSelection({
                          provider: effectiveSelection.provider,
                          model: effectiveSelection.model,
                          reasoningEffort: eff.id,
                        })
                      }}
                    >
                      <span className="dsh-app-center-model-opt-name">{eff.name}</span>
                      {isSelected && (
                        <span className="dsh-app-center-model-check">
                          <CheckIcon size={13} />
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}

export function ModelSelector(props: ModelSelectorProps) {
  const {
    ctx,
    sessionId,
    value,
    disabled = false,
    autoSelectDefault = true,
    onChange,
    loadCatalogOverride,
    selectModelOverride,
  } = props

  // Prefer DSH Desktop's native `conversation.input.model` slot whenever available
  // and not running in standalone override mode (Swift --build-panel).
  const nativeEntry = useMemo(() => {
    if (!ctx || loadCatalogOverride || selectModelOverride) return null
    const entries = getSlotEntries(ctx, 'conversation.input.model')
    const head = entries[0]
    if (head && typeof head.component === 'function') return head
    return null
  }, [ctx, loadCatalogOverride, selectModelOverride])

  const fallbackEl = <FallbackModelSelector {...props} />

  if (ctx && nativeEntry) {
    return (
      <NativeSelectorErrorBoundary fallback={fallbackEl}>
        <NativeDshModelSelect
          ctx={ctx}
          entry={nativeEntry}
          sessionId={sessionId}
          value={value}
          disabled={disabled}
          autoSelectDefault={autoSelectDefault}
          onChange={onChange}
        />
      </NativeSelectorErrorBoundary>
    )
  }

  return fallbackEl
}
