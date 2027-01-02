/**
 * DSH Native Model & Reasoning Effort Selector (`ModelSelector.tsx`).
 *
 * Strategy:
 * 1. Inside DSH Desktop (`modelBridge` present and `ui-model-selection` registered on
 *    `conversation.input.model`): directly mounts DSH Desktop's REAL native
 *    `ModelSelect` component (portaled MenuSurface, search, reasoning effort,
 *    provider ordering, `conversation.input.model.label` badges, and shared
 *    session directory state for active sessions, plus a lightweight
 *    pre-session directory store before a session exists in Stage 1).
 * 2. Outside DSH Desktop (standalone Swift `--build-panel` or when the native
 *    slot is unavailable): renders a DSH-token-identical fallback matching
 *    `ModelSelect.module.css`.
 *
 * Strict Cordis 4 safety:
 * - Zero raw `ctx` prop; resolves session remote & `appCenterBuilds` Typert
 *   remote (`getModelCatalog` / `selectSessionModel`) through `modelBridge`.
 * - Zero `@deepseek-ai/dsh-client-ui-primitives` imports and zero hard-coded colors.
 */
import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { createPortal } from 'react-dom'
import { CheckIcon, QuietSpinner } from './icons'
import type {
  ModelBridge,
  ModelCatalogPayload,
  ModelProviderGroup,
  ModelSelectionChoice,
  ModelSlotEntry,
  TranslateFn,
} from './types'

export interface ModelSelectorProps {
  modelBridge?: ModelBridge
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
  /** Optional standalone catalog loader (used in Swift --build-panel without ModelBridge). */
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

interface NativeDocumentPortalProps {
  readonly children?: React.ReactNode
  readonly onKeyDown?: (event: KeyboardEvent) => void
  readonly onKeyDownCapture?: (event: KeyboardEvent) => void
}

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

function ClientDocumentPortal({
  children,
  onKeyDown,
  onKeyDownCapture,
}: NativeDocumentPortalProps) {
  const [layer] = useState<HTMLDivElement | null>(() => {
    if (typeof document === 'undefined') return null
    const wrapper = document.createElement('div')
    wrapper.setAttribute('data-document-portal', '')
    wrapper.style.display = 'contents'
    return wrapper
  })

  useIsomorphicLayoutEffect(() => {
    if (!onKeyDownCapture || typeof document === 'undefined') return undefined
    const listen = (event: KeyboardEvent) => onKeyDownCapture(event)
    document.addEventListener('keydown', listen, true)
    return () => document.removeEventListener('keydown', listen, true)
  }, [onKeyDownCapture])

  useIsomorphicLayoutEffect(() => {
    if (!onKeyDown || typeof document === 'undefined') return undefined
    const listen = (event: KeyboardEvent) => onKeyDown(event)
    document.addEventListener('keydown', listen, false)
    return () => document.removeEventListener('keydown', listen, false)
  }, [onKeyDown])

  const anchor = useCallback(
    (source: HTMLTemplateElement | null) => {
      if (!source || !layer || typeof document === 'undefined') return
      const owner = source.closest('[data-plugin]')?.getAttribute('data-plugin') ?? null
      if (owner === null) layer.removeAttribute('data-plugin')
      else layer.setAttribute('data-plugin', owner)
      if (!layer.isConnected && document.body) {
        document.body.append(layer)
      }
    },
    [layer],
  )

  useIsomorphicLayoutEffect(() => {
    if (!layer || typeof document === 'undefined' || !document.body) return undefined
    if (!layer.isConnected) document.body.append(layer)
    return () => {
      layer.remove()
    }
  }, [layer])

  if (!layer) {
    return React.createElement(React.Fragment, null, children)
  }
  return React.createElement(
    React.Fragment,
    null,
    React.createElement('template', { ref: anchor }),
    createPortal(children, layer),
  )
}

function useDesktopMobile(): boolean {
  return false
}

function useClientDocumentPortal(): React.ComponentType<NativeDocumentPortalProps> {
  return ClientDocumentPortal
}

function useClientDocumentViewport(): { width: number; height: number } {
  const [size, setSize] = useState(() =>
    typeof window !== 'undefined'
      ? { width: window.innerWidth, height: window.innerHeight }
      : { width: 1280, height: 800 },
  )
  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const update = () => {
      setSize((prev) =>
        prev.width === window.innerWidth && prev.height === window.innerHeight
          ? prev
          : { width: window.innerWidth, height: window.innerHeight },
      )
    }
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])
  return size
}

export interface ClientModelMenuPosition {
  left: number
  top?: number
  bottom?: number
  width: number
  maxHeight: number
  placement: 'up' | 'down'
}

export function detectClientTopSafeInset(defaultMargin = 8): number {
  if (typeof document === 'undefined') return defaultMargin
  let inset = defaultMargin
  const topbar = document.querySelector<HTMLElement>(
    '.dsh-app-center-topbar, .dsh-app-center-embed-header, .dui-agent-header, [data-dsh-topbar="1"]',
  )
  if (topbar) {
    const r = topbar.getBoundingClientRect()
    if (r.height > 0 && r.top <= 12 && r.bottom > 0 && r.bottom < 120) {
      inset = Math.max(inset, Math.ceil(r.bottom) + 8)
    }
  }
  return inset
}

/**
 * Computes strictly in-bounds `position: fixed` placement for the portaled ModelSelector menu.
 * Respects `topSafeInset` (e.g. `52px` when the `44px` topbar is present), auto-flips between
 * `'up'` and `'down'` when preferred vertical space is insufficient, and clamps `maxHeight`
 * so the dropdown NEVER gets sliced or masked at the topbar or viewport edges.
 */
export function computeClientModelMenuPosition(input: {
  triggerRect: { top: number; bottom: number; left: number; right: number; width?: number }
  viewportWidth: number
  viewportHeight: number
  preferredPlacement?: 'up' | 'down'
  preferredWidth?: number
  preferredMaxHeight?: number
  margin?: number
  topSafeInset?: number
  gap?: number
}): ClientModelMenuPosition {
  const margin = input.margin ?? 8
  const topInset = Math.max(margin, Math.round(input.topSafeInset ?? margin))
  const gap = input.gap ?? 6
  const vw = Math.max(180, Math.round(input.viewportWidth || 1024))
  const vh = Math.max(160, Math.round(input.viewportHeight || 768))
  const preferredWidth = input.preferredWidth ?? 292
  const preferredMaxHeight = input.preferredMaxHeight ?? 360
  const preferredPlacement = input.preferredPlacement ?? 'up'

  const availW = Math.max(160, vw - margin * 2)
  const width = Math.round(Math.min(preferredWidth, availW))
  const preferredLeft = input.triggerRect.right - width
  const maxLeft = Math.max(margin, vw - width - margin)
  const left = Math.round(Math.max(margin, Math.min(preferredLeft, maxLeft)))

  const spaceAbove = input.triggerRect.top - topInset - gap
  const spaceBelow = vh - input.triggerRect.bottom - margin - gap
  const flipThreshold = Math.min(260, preferredMaxHeight)

  let placement: 'up' | 'down' = preferredPlacement
  if (preferredPlacement === 'up' && spaceAbove < flipThreshold && spaceBelow > spaceAbove) {
    placement = 'down'
  } else if (preferredPlacement === 'down' && spaceBelow < flipThreshold && spaceAbove > spaceBelow) {
    placement = 'up'
  }

  const minComfortableH = Math.min(96, Math.max(56, vh - topInset - margin))
  if (placement === 'up') {
    const rawBottom = Math.round(vh - input.triggerRect.top + gap)
    const maxBottom = Math.max(margin, vh - topInset - minComfortableH)
    const bottom = Math.max(margin, Math.min(rawBottom, maxBottom))
    const maxHeight = Math.round(
      Math.min(preferredMaxHeight, Math.max(minComfortableH, vh - bottom - topInset)),
    )
    return { left, bottom, width, maxHeight, placement }
  }

  const rawTop = Math.round(input.triggerRect.bottom + gap)
  const maxTop = Math.max(topInset, vh - margin - minComfortableH)
  const top = Math.max(topInset, Math.min(rawTop, maxTop))
  const maxHeight = Math.round(
    Math.min(preferredMaxHeight, Math.max(minComfortableH, vh - top - margin)),
  )
  return { left, top, width, maxHeight, placement }
}

const EMPTY_CATALOG: ModelCatalogPayload = {
  default: null,
  routableProviders: [],
  groups: [],
  failures: [],
}

async function fetchCatalogSafely(
  modelBridge?: ModelBridge,
  loadCatalogOverride?: () => Promise<ModelCatalogPayload>,
): Promise<ModelCatalogPayload> {
  if (loadCatalogOverride) {
    return loadCatalogOverride()
  }
  if (!modelBridge) return EMPTY_CATALOG
  return modelBridge.fetchCatalog()
}

async function applySessionModelSafely(
  selection: ModelSelectionChoice,
  opts: {
    modelBridge?: ModelBridge
    sessionId?: string
    selectModelOverride?: (selection: ModelSelectionChoice) => Promise<void>
  },
): Promise<void> {
  if (opts.selectModelOverride) {
    await opts.selectModelOverride(selection)
    return
  }
  if (!opts.sessionId || !opts.modelBridge) return
  await opts.modelBridge.applySessionModel(opts.sessionId, selection)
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
  modelBridge,
  entry,
  sessionId,
  value,
  disabled,
  autoSelectDefault = true,
  onChange,
}: {
  modelBridge: ModelBridge
  entry: ModelSlotEntry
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
  const listSnapshot = useSyncExternalStore(
    useCallback((listener: () => void) => modelBridge.subscribeSessions(listener), [modelBridge]),
    useCallback(() => modelBridge.getSessionsSnapshot(), [modelBridge]),
  )

  // Try attaching to DSH's real per-session ModelDirectory when sessionId is bound
  const sessionInjected = useMemo<NativeModelSelectInjected | null>(() => {
    if (!sessionId || typeof entry.inject !== 'function') return null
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
    [modelBridge],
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
    void fetchCatalogSafely(modelBridge)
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
  }, [modelBridge, localStore, autoSelectDefault])

  // Trigger initial load on mount & automatically reload if `remote:session` becomes ready late
  useEffect(() => {
    if (sessionInjected) {
      sessionInjected.load()
      return undefined
    }
    loadLocalCatalog()
    return modelBridge.subscribeRemote(() => {
      if (localStore.getSnapshot().groups.length === 0) {
        loadLocalCatalog()
      }
    })
  }, [modelBridge, sessionInjected, loadLocalCatalog, localStore])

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
          await applySessionModelSafely(normalized, { modelBridge, sessionId })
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
    [modelBridge, sessionId, localStore],
  )

  // Bind DSH's native `model` locale dictionary
  const modelT = useMemo(
    () => modelBridge.bindLocale(entry.locale || 'model'),
    [modelBridge, entry.locale],
  )

  // Render DSH's child `conversation.input.model.label` slot if registered
  const renderLabelSlot = useCallback(
    (
      slotKey: string,
      owner: Record<string, unknown>,
      opts?: { fallback?: React.ReactNode },
    ): React.ReactNode => {
      const labelEntries = modelBridge.getSlotEntries(slotKey)
      const labelEntry = labelEntries[0]
      if (labelEntry && typeof labelEntry.component === 'function') {
        const LabelComp = labelEntry.component as React.ComponentType<Record<string, unknown>>
        const labelT = labelEntry.locale ? modelBridge.bindLocale(labelEntry.locale) : modelT
        return React.createElement(LabelComp, { ...owner, t: labelT })
      }
      if (opts && 'fallback' in opts) return opts.fallback
      const model = owner.model as { name?: string } | undefined
      return model?.name ?? null
    },
    [modelBridge, modelT],
  )

  const resolveNativeText = useCallback(
    (value: unknown): string => {
      try {
        const resolved = modelBridge.resolveLocaleText?.(value)
        if (typeof resolved === 'string') return resolved
      } catch {
        // ignore locale resolver errors
      }
      return typeof value === 'string' ? value : ''
    },
    [modelBridge],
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
    resolveText: resolveNativeText,
    t: modelT,
    renderSlot: renderLabelSlot,
    useMobile: useDesktopMobile,
    useDocumentPortal: useClientDocumentPortal,
    useDocumentViewport: useClientDocumentViewport,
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
  modelBridge,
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
  const [query, setQuery] = useState('')
  const [errorText, setErrorText] = useState<string | null>(null)
  const [menuPos, setMenuPos] = useState<ClientModelMenuPosition | null>(null)
  const [inheritedTheme, setInheritedTheme] = useState<string | undefined>(undefined)

  const rootRef = useRef<HTMLDivElement | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const menuRef = useRef<HTMLDivElement | null>(null)
  const searchRef = useRef<HTMLInputElement | null>(null)

  const updateMenuPosition = useCallback(() => {
    if (typeof window === 'undefined') return
    const trigger = triggerRef.current
    if (!trigger) return
    const rect = trigger.getBoundingClientRect()
    setMenuPos(
      computeClientModelMenuPosition({
        triggerRect: {
          top: rect.top,
          bottom: rect.bottom,
          left: rect.left,
          right: rect.right,
          width: rect.width,
        },
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        preferredPlacement: menuPlacement,
        topSafeInset: detectClientTopSafeInset(8),
      }),
    )
    const theme = rootRef.current?.closest('[data-theme]')?.getAttribute('data-theme') || undefined
    setInheritedTheme(theme)
  }, [menuPlacement])

  const loadCatalog = useCallback(async () => {
    setLoading(true)
    setErrorText(null)
    try {
      const next = await fetchCatalogSafely(modelBridge, loadCatalogOverride)
      setCatalog(next)
      if (autoSelectDefault && !value && next.default) {
        void onChange(next.default)
      }
    } catch (err) {
      setErrorText(err instanceof Error ? err.message : String(err))
    } finally {
      setLoading(false)
    }
  }, [modelBridge, loadCatalogOverride, value, onChange, autoSelectDefault])

  useEffect(() => {
    void loadCatalog()
    // Load once on mount so the trigger shows the active default model
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modelBridge, loadCatalogOverride])

  useIsomorphicLayoutEffect(() => {
    if (!open) {
      setMenuPos(null)
      return undefined
    }
    updateMenuPosition()
    const onReflow = (ev: Event) => {
      if (menuRef.current && ev.target instanceof Node && menuRef.current.contains(ev.target)) {
        return
      }
      updateMenuPosition()
    }
    window.addEventListener('resize', onReflow)
    window.addEventListener('scroll', onReflow, true)
    let ro: ResizeObserver | null = null
    if (triggerRef.current && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => updateMenuPosition())
      ro.observe(triggerRef.current)
    }
    return () => {
      window.removeEventListener('resize', onReflow)
      window.removeEventListener('scroll', onReflow, true)
      ro?.disconnect()
    }
  }, [open, updateMenuPosition])

  useEffect(() => {
    if (!open) return undefined
    const handlePointer = (ev: MouseEvent) => {
      const target = ev.target as Node | null
      if (!target) return
      if (rootRef.current?.contains(target)) return
      if (menuRef.current?.contains(target)) return
      setOpen(false)
    }
    const handleKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        ev.preventDefault()
        setOpen(false)
        triggerRef.current?.focus()
      }
    }
    document.addEventListener('mousedown', handlePointer)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handlePointer)
      document.removeEventListener('keydown', handleKey)
    }
  }, [open])

  const effectiveSelection = value ?? catalog.default

  const allModels = useMemo(
    () =>
      catalog.groups.flatMap((group) =>
        group.models.map((model) => ({ group, model })),
      ),
    [catalog.groups],
  )

  const showSearch = allModels.length > 4

  useEffect(() => {
    if (open && showSearch) {
      searchRef.current?.focus()
    }
  }, [open, showSearch])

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

  const commitSelection = async (next: ModelSelectionChoice, closeMenu = true) => {
    setErrorText(null)
    setSwitching(true)
    try {
      await applySessionModelSafely(next, { modelBridge, sessionId, selectModelOverride })
      await onChange(next)
      if (closeMenu) {
        setOpen(false)
      }
    } catch (err) {
      setErrorText(err instanceof Error ? err.message : String(err))
    } finally {
      setSwitching(false)
    }
  }

  const triggerModelName = currentMatch?.model.name
    ?? effectiveSelection?.model
    ?? (loading ? t('modelLoading') : t('modelDefault'))

  const dialogHost = rootRef.current?.closest('dialog[open]') ?? null
  const portalTarget = dialogHost ?? (typeof document !== 'undefined' ? document.body : null)
  const isPortaled = Boolean(portalTarget)
  const effectivePlacement = menuPos?.placement ?? menuPlacement

  const menuStyle: React.CSSProperties | undefined = menuPos
    ? {
        position: 'fixed',
        left: `${menuPos.left}px`,
        right: 'auto',
        top: menuPos.top !== undefined ? `${menuPos.top}px` : undefined,
        bottom: menuPos.bottom !== undefined ? `${menuPos.bottom}px` : undefined,
        width: `${menuPos.width}px`,
        maxHeight: `${menuPos.maxHeight}px`,
      }
    : undefined

  const menuEl = open ? (
    <div
      ref={menuRef}
      className={
        isPortaled
          ? 'dsh-app-center-model-menu dsh-app-center-model-menu-portaled'
          : 'dsh-app-center-model-menu'
      }
      data-theme={isPortaled ? inheritedTheme : undefined}
      data-placement={effectivePlacement}
      style={menuStyle}
      role="menu"
      aria-label={t('modelMenuAria')}
    >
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
                    const keepOpenForEffort = Boolean(
                      m.reasoning && m.reasoning.efforts.length > 0 && !isSelected,
                    )
                    void commitSelection(
                      {
                        provider: group.id,
                        model: m.id,
                        ...(nextEffort ? { reasoningEffort: nextEffort } : {}),
                      },
                      !keepOpenForEffort,
                    )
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

      {currentReasoning && currentReasoning.efforts.length > 0 && effectiveSelection && (
        <div className="dsh-app-center-model-effort-section">
          <span className="dsh-app-center-model-effort-title">{t('modelEffortLabel')}</span>
          <div
            className="dsh-app-center-model-effort-pills"
            role="group"
            aria-label={t('modelEffortLabel')}
          >
            {currentReasoning.efforts.map((eff) => {
              const isActive = effectiveEffortId === eff.id
              return (
                <button
                  key={eff.id}
                  type="button"
                  className="dsh-app-center-model-effort-pill"
                  data-active={isActive ? 'true' : undefined}
                  aria-pressed={isActive}
                  disabled={switching}
                  title={eff.description || eff.name}
                  onClick={() => {
                    void commitSelection(
                      {
                        provider: effectiveSelection.provider,
                        model: effectiveSelection.model,
                        reasoningEffort: eff.id,
                      },
                      true,
                    )
                  }}
                >
                  {eff.name}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  ) : null

  return (
    <div
      ref={rootRef}
      className={compact ? 'dsh-app-center-model-wrap dsh-app-center-model-wrap-compact' : 'dsh-app-center-model-wrap'}
    >
      <button
        ref={triggerRef}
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
          } else {
            setQuery('')
            updateMenuPosition()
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

      {menuEl && (portalTarget ? createPortal(menuEl, portalTarget) : menuEl)}
    </div>
  )
}

export function ModelSelector(props: ModelSelectorProps) {
  const {
    modelBridge,
    sessionId,
    value,
    disabled = false,
    autoSelectDefault = true,
    menuPlacement = 'up',
    onChange,
    loadCatalogOverride,
    selectModelOverride,
  } = props

  // Prefer DSH Desktop's native `conversation.input.model` slot ONLY for bottom-docked upward
  // composers (`menuPlacement !== 'down'`). Upper-page triggers (Hero Omnibox, Settings, Empty
  // Workspace) request `menuPlacement="down"` and MUST use the portaled, viewport-aware,
  // auto-flipping selector because DSH's native bottom-composer slot hardcodes upward placement
  // and clips against the 44px topbar / viewport top edge.
  const nativeEntry = useMemo(() => {
    if (!modelBridge || loadCatalogOverride || selectModelOverride || menuPlacement === 'down') {
      return null
    }
    return modelBridge.getNativeModelSlotEntry()
  }, [modelBridge, loadCatalogOverride, selectModelOverride, menuPlacement])

  const fallbackEl = <FallbackModelSelector {...props} />

  if (modelBridge && nativeEntry) {
    return (
      <NativeSelectorErrorBoundary fallback={fallbackEl}>
        <NativeDshModelSelect
          modelBridge={modelBridge}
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
