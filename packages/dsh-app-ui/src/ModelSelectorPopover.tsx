/**
 * Global Model & Reasoning Effort Selector (`ModelSelectorPopover.tsx`):
 * - Matches DSH Native Composer model trigger aesthetic (`ModelName  Effort ⌄`).
 * - Renders a calm, zero-overshoot upward/downward popover listing provider groups,
 *   auto search filter when > 6 models, and inline reasoning effort pills
 *   (`low` / `medium` / `high` / `xhigh`) when supported by the selected model.
 * - Auto-discovers catalog from `window.DSHApp?.agent?.getModelCatalog?.()`,
 *   `window.DSHApp?.llm?.models?.()`, `window.DSHApp?.llm?.getModels?.()`, or
 *   `window.DSHApp?.agent?.listModels?.()` when `loadCatalog` is omitted, and
 *   gracefully hides when no models are available in standalone/mock environments.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { CheckIcon, ChevronDownIcon, QuietSpinner, SearchIcon } from './icons'
import type {
  DshAppGlobalLike,
  DuiLocale,
  DuiModelCatalogPayload,
  DuiModelInfo,
  DuiModelProviderGroup,
  DuiModelReasoningEffort,
  DuiModelSelection,
} from './types'

export interface ModelSelectorPopoverProps {
  value?: DuiModelSelection | null
  catalog?: DuiModelCatalogPayload | null
  loadCatalog?: () => Promise<DuiModelCatalogPayload | null>
  onChange?: (next: DuiModelSelection) => void | Promise<void>
  disabled?: boolean
  compact?: boolean
  placement?: 'above' | 'below'
  /** Emit catalog default via `onChange` automatically when `value` is null. Default: `false`. */
  autoSelectDefault?: boolean
  locale?: DuiLocale
  className?: string
}

export interface ActiveModelDisplay {
  selection: DuiModelSelection | null
  modelName: string
  providerName?: string
  matchedModel?: DuiModelInfo
  effortId?: string
  effortLabel?: string
  supportedEfforts: DuiModelReasoningEffort[]
}

const KNOWN_EFFORT_LABELS: Record<string, string> = {
  none: 'Off',
  minimal: 'Min',
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  xhigh: 'XHigh',
  max: 'Max',
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return Boolean(v && typeof v === 'object' && !Array.isArray(v))
}

function normalizeSelection(raw: unknown): DuiModelSelection | null {
  if (!isRecord(raw)) return null
  const provider = typeof raw.provider === 'string' ? raw.provider.trim() : ''
  const model = typeof raw.model === 'string' ? raw.model.trim() : ''
  if (!provider || !model) return null
  const reasoningEffort =
    typeof raw.reasoningEffort === 'string' && raw.reasoningEffort.trim()
      ? raw.reasoningEffort.trim()
      : undefined
  return {
    provider,
    model,
    ...(reasoningEffort ? { reasoningEffort } : {}),
  }
}

function normalizeEffort(raw: unknown): DuiModelReasoningEffort | null {
  if (typeof raw === 'string' && raw.trim()) {
    const id = raw.trim()
    return { id, name: formatReasoningEffortLabel(id) }
  }
  if (!isRecord(raw)) return null
  const id = typeof raw.id === 'string' ? raw.id.trim() : ''
  if (!id) return null
  const name =
    typeof raw.name === 'string' && raw.name.trim()
      ? raw.name.trim()
      : formatReasoningEffortLabel(id)
  const description =
    typeof raw.description === 'string' && raw.description.trim()
      ? raw.description.trim()
      : undefined
  return { id, name, ...(description ? { description } : {}) }
}

function normalizeModelInfo(raw: unknown): DuiModelInfo | null {
  if (!isRecord(raw)) return null
  const id = typeof raw.id === 'string' ? raw.id.trim() : ''
  if (!id) return null
  const name = typeof raw.name === 'string' && raw.name.trim() ? raw.name.trim() : id
  const description =
    typeof raw.description === 'string' && raw.description.trim()
      ? raw.description.trim()
      : undefined

  let reasoning: DuiModelInfo['reasoning']
  if (isRecord(raw.reasoning) && Array.isArray(raw.reasoning.efforts)) {
    const efforts = raw.reasoning.efforts
      .map(normalizeEffort)
      .filter((item): item is DuiModelReasoningEffort => item !== null)
    if (efforts.length > 0) {
      const defaultEffort =
        typeof raw.reasoning.defaultEffort === 'string' && raw.reasoning.defaultEffort.trim()
          ? raw.reasoning.defaultEffort.trim()
          : undefined
      reasoning = { efforts, ...(defaultEffort ? { defaultEffort } : {}) }
    }
  }

  return {
    id,
    name,
    ...(description ? { description } : {}),
    ...(reasoning ? { reasoning } : {}),
  }
}

function normalizeProviderGroup(raw: unknown): DuiModelProviderGroup | null {
  if (!isRecord(raw)) return null
  const id = typeof raw.id === 'string' ? raw.id.trim() : ''
  if (!id) return null
  const name = typeof raw.name === 'string' && raw.name.trim() ? raw.name.trim() : id
  const modelsRaw = Array.isArray(raw.models) ? raw.models : []
  const models = modelsRaw
    .map(normalizeModelInfo)
    .filter((item): item is DuiModelInfo => item !== null)
  if (models.length === 0) return null
  return { id, name, models }
}

/**
 * Normalize diverse DSH model catalog payloads into `DuiModelCatalogPayload`:
 * supports direct `{ groups, default }`, `DSHApp.llm.getModels()` (`{ catalog, effective, configured }`),
 * and provider-list payloads. Returns `null` when no valid groups exist.
 */
export function normalizeModelCatalogPayload(raw: unknown): DuiModelCatalogPayload | null {
  if (!isRecord(raw)) return null

  const container = isRecord(raw.catalog) ? raw.catalog : raw
  const rawGroups = Array.isArray(container.groups)
    ? container.groups
    : Array.isArray(container.providers)
      ? container.providers
      : null

  if (!rawGroups) return null

  const groups = rawGroups
    .map(normalizeProviderGroup)
    .filter((g): g is DuiModelProviderGroup => g !== null)

  if (groups.length === 0) return null

  const effectivePrimary =
    isRecord(raw.effective) ? normalizeSelection(raw.effective.primary) : null
  const configuredPrimary =
    isRecord(raw.configured) ? normalizeSelection(raw.configured.primary) : null
  const catalogDefault = normalizeSelection(container.default)

  const defaultSelection = catalogDefault ?? effectivePrimary ?? configuredPrimary ?? null

  const routableProviders = Array.isArray(container.routableProviders)
    ? container.routableProviders.filter((p): p is string => typeof p === 'string' && p.length > 0)
    : undefined

  const failures = Array.isArray(container.failures)
    ? container.failures
        .filter(isRecord)
        .map((f) => ({
          id: typeof f.id === 'string' ? f.id : '',
          name: typeof f.name === 'string' ? f.name : '',
          message: typeof f.message === 'string' ? f.message : '',
        }))
        .filter((f) => f.id || f.message)
    : undefined

  return {
    default: defaultSelection,
    ...(routableProviders ? { routableProviders } : {}),
    groups,
    ...(failures && failures.length > 0 ? { failures } : {}),
  }
}

/**
 * Auto-fetch the available model catalog from `globalThis.DSHApp`.
 * Returns `null` gracefully in standalone or mock environments without DSH bridge.
 */
export async function fetchGlobalModelCatalog(): Promise<DuiModelCatalogPayload | null> {
  if (typeof globalThis === 'undefined') return null
  const g = globalThis as unknown as { DSHApp?: DshAppGlobalLike }
  const app = g.DSHApp
  if (!app) return null

  const candidates: Array<(() => Promise<unknown>) | undefined> = [
    typeof app.agent?.getModelCatalog === 'function'
      ? () => app.agent!.getModelCatalog!()
      : undefined,
    typeof app.llm?.models === 'function' ? () => app.llm!.models!() : undefined,
    typeof app.llm?.getModels === 'function' ? () => app.llm!.getModels!() : undefined,
    typeof app.agent?.listModels === 'function' ? () => app.agent!.listModels!() : undefined,
  ]

  for (const loader of candidates) {
    if (!loader) continue
    try {
      const payload = await loader()
      const normalized = normalizeModelCatalogPayload(payload)
      if (normalized && normalized.groups.length > 0) {
        return normalized
      }
    } catch {
      // Try next available catalog endpoint
    }
  }

  return null
}

export function countCatalogModels(catalog: DuiModelCatalogPayload | null | undefined): number {
  if (!catalog || !Array.isArray(catalog.groups)) return 0
  return catalog.groups.reduce((sum, group) => sum + group.models.length, 0)
}

export function filterModelProviderGroups(
  groups: readonly DuiModelProviderGroup[],
  query: string,
): DuiModelProviderGroup[] {
  const q = query.trim().toLowerCase()
  if (!q) return [...groups]

  const out: DuiModelProviderGroup[] = []
  for (const group of groups) {
    const groupMatches = group.name.toLowerCase().includes(q) || group.id.toLowerCase().includes(q)
    const models = groupMatches
      ? group.models
      : group.models.filter(
          (m) =>
            m.name.toLowerCase().includes(q) ||
            m.id.toLowerCase().includes(q) ||
            (m.description ? m.description.toLowerCase().includes(q) : false),
        )
    if (models.length > 0) {
      out.push({ ...group, models })
    }
  }
  return out
}

export function formatReasoningEffortLabel(
  effortId: string,
  efforts?: readonly DuiModelReasoningEffort[],
): string {
  const found = efforts?.find((e) => e.id === effortId)
  if (found?.name) return found.name
  const key = effortId.trim().toLowerCase()
  if (KNOWN_EFFORT_LABELS[key]) return KNOWN_EFFORT_LABELS[key]
  return effortId.length > 0 ? effortId[0].toUpperCase() + effortId.slice(1) : effortId
}

export function resolveActiveModelDisplay(
  catalog: DuiModelCatalogPayload | null | undefined,
  selection: DuiModelSelection | null | undefined,
  locale: DuiLocale = 'zh',
): ActiveModelDisplay {
  const fallbackFirst: DuiModelSelection | null =
    catalog && catalog.groups.length > 0 && catalog.groups[0].models.length > 0
      ? {
          provider: catalog.groups[0].id,
          model: catalog.groups[0].models[0].id,
          ...(catalog.groups[0].models[0].reasoning?.defaultEffort
            ? { reasoningEffort: catalog.groups[0].models[0].reasoning.defaultEffort }
            : {}),
        }
      : null

  const effective = selection ?? catalog?.default ?? fallbackFirst

  let matchedGroup: DuiModelProviderGroup | undefined
  let matchedModel: DuiModelInfo | undefined

  if (effective && catalog) {
    matchedGroup = catalog.groups.find((g) => g.id === effective.provider)
    matchedModel = matchedGroup?.models.find((m) => m.id === effective.model)
    if (!matchedModel) {
      for (const g of catalog.groups) {
        const hit = g.models.find((m) => m.id === effective.model)
        if (hit) {
          matchedGroup = g
          matchedModel = hit
          break
        }
      }
    }
  }

  const supportedEfforts = matchedModel?.reasoning?.efforts ?? []
  const effortId =
    supportedEfforts.length > 0
      ? effective?.reasoningEffort &&
        supportedEfforts.some((e) => e.id === effective.reasoningEffort)
        ? effective.reasoningEffort
        : matchedModel?.reasoning?.defaultEffort ?? supportedEfforts[0]?.id
      : effective?.reasoningEffort

  const effortLabel = effortId ? formatReasoningEffortLabel(effortId, supportedEfforts) : undefined

  const modelName =
    matchedModel?.name ??
    effective?.model ??
    (locale === 'en' ? 'Default model' : '默认模型')

  return {
    selection: effective,
    modelName,
    providerName: matchedGroup?.name,
    matchedModel,
    effortId,
    effortLabel,
    supportedEfforts,
  }
}

export function buildNextModelSelection(
  model: DuiModelInfo,
  providerId: string,
  currentSelection: DuiModelSelection | null | undefined,
): DuiModelSelection {
  const efforts = model.reasoning?.efforts ?? []
  let reasoningEffort: string | undefined
  if (efforts.length > 0) {
    const keepCurrent =
      currentSelection?.reasoningEffort &&
      efforts.some((e) => e.id === currentSelection.reasoningEffort)
    reasoningEffort = keepCurrent
      ? currentSelection!.reasoningEffort
      : model.reasoning?.defaultEffort ?? efforts[0]?.id
  }
  return {
    provider: providerId,
    model: model.id,
    ...(reasoningEffort ? { reasoningEffort } : {}),
  }
}

export function ModelSelectorPopover({
  value,
  catalog: controlledCatalog,
  loadCatalog,
  onChange,
  disabled = false,
  compact = false,
  placement = 'above',
  autoSelectDefault = false,
  locale = 'zh',
  className,
}: ModelSelectorPopoverProps) {
  const [loadedCatalog, setLoadedCatalog] = useState<DuiModelCatalogPayload | null>(null)
  const [loading, setLoading] = useState(false)
  const [switching, setSwitching] = useState(false)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  const rootRef = useRef<HTMLDivElement | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const searchRef = useRef<HTMLInputElement | null>(null)
  const autoSelectedRef = useRef(false)

  const catalog = controlledCatalog !== undefined ? controlledCatalog : loadedCatalog

  const fetchCatalog = useCallback(async () => {
    if (controlledCatalog !== undefined) return
    setLoading(true)
    try {
      const next = loadCatalog
        ? normalizeModelCatalogPayload(await loadCatalog())
        : await fetchGlobalModelCatalog()
      setLoadedCatalog(next)
      if (autoSelectDefault && !autoSelectedRef.current && !value && next?.default && onChange) {
        autoSelectedRef.current = true
        void onChange(next.default)
      }
    } catch {
      // Gracefully keep empty catalog
    } finally {
      setLoading(false)
    }
  }, [controlledCatalog, loadCatalog, autoSelectDefault, value, onChange])

  useEffect(() => {
    if (controlledCatalog !== undefined) {
      if (
        autoSelectDefault &&
        !autoSelectedRef.current &&
        !value &&
        controlledCatalog?.default &&
        onChange
      ) {
        autoSelectedRef.current = true
        void onChange(controlledCatalog.default)
      }
      return
    }
    void fetchCatalog()
  }, [controlledCatalog, fetchCatalog, autoSelectDefault, value, onChange])

  useEffect(() => {
    if (!open) return undefined
    const onMouseDown = (ev: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(ev.target as Node)) {
        setOpen(false)
      }
    }
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        ev.preventDefault()
        setOpen(false)
        triggerRef.current?.focus()
      }
    }
    document.addEventListener('mousedown', onMouseDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onMouseDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const totalModels = useMemo(() => countCatalogModels(catalog), [catalog])
  const showSearch = totalModels > 6

  useEffect(() => {
    if (open && showSearch) {
      searchRef.current?.focus()
    }
  }, [open, showSearch])

  const display = useMemo(
    () => resolveActiveModelDisplay(catalog, value, locale),
    [catalog, value, locale],
  )

  const filteredGroups = useMemo(
    () => (catalog ? filterModelProviderGroups(catalog.groups, query) : []),
    [catalog, query],
  )

  // Gracefully hide when no models are available in standalone/mock environments
  if (totalModels === 0 && !value) {
    return null
  }

  const commit = async (next: DuiModelSelection, closeMenu: boolean) => {
    if (!onChange) {
      if (closeMenu) setOpen(false)
      return
    }
    setSwitching(true)
    try {
      await onChange(next)
      if (closeMenu) setOpen(false)
    } finally {
      setSwitching(false)
    }
  }

  const canOpen = totalModels > 0 && !disabled
  const triggerTitle = display.effortLabel
    ? `${display.modelName} · ${display.effortLabel}`
    : display.modelName

  return (
    <div
      ref={rootRef}
      className={[
        'dui-model-selector',
        compact ? 'dui-model-selector-compact' : '',
        className || '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <button
        ref={triggerRef}
        type="button"
        className="dui-model-trigger"
        disabled={disabled || switching || !canOpen}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={
          locale === 'en'
            ? `Model: ${triggerTitle}`
            : `选择模型：${triggerTitle}`
        }
        title={triggerTitle}
        onClick={() => {
          if (!canOpen) return
          if (open) {
            setOpen(false)
          } else {
            setQuery('')
            setOpen(true)
            if (controlledCatalog === undefined) {
              void fetchCatalog()
            }
          }
        }}
      >
        <span className="dui-model-trigger-name">{display.modelName}</span>
        {display.effortLabel && (
          <span className="dui-model-trigger-effort">{display.effortLabel}</span>
        )}
        {switching || (loading && totalModels === 0) ? (
          <QuietSpinner size={11} />
        ) : (
          <ChevronDownIcon
            size={11}
            className={open ? 'dui-model-trigger-chevron dui-model-chevron-open' : 'dui-model-trigger-chevron'}
          />
        )}
      </button>

      {open && (
        <div
          className="dui-model-popover"
          data-placement={placement}
          role="menu"
          aria-label={locale === 'en' ? 'Select model' : '选择模型'}
        >
          {showSearch && (
            <div className="dui-model-search-wrap">
              <SearchIcon size={13} className="dui-model-search-icon" />
              <input
                ref={searchRef}
                type="text"
                className="dui-model-search"
                value={query}
                placeholder={locale === 'en' ? 'Filter models…' : '搜索模型…'}
                aria-label={locale === 'en' ? 'Filter models' : '搜索模型'}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          )}

          <div className="dui-model-list">
            {filteredGroups.length === 0 ? (
              <div className="dui-model-empty">
                {locale === 'en' ? 'No matching models' : '未找到匹配的模型'}
              </div>
            ) : (
              filteredGroups.map((group) => (
                <div key={group.id} className="dui-model-group" role="group" aria-label={group.name}>
                  <div className="dui-model-group-label">{group.name}</div>
                  {group.models.map((m) => {
                    const isSelected =
                      display.selection?.provider === group.id &&
                      display.selection?.model === m.id
                    return (
                      <button
                        key={`${group.id}/${m.id}`}
                        type="button"
                        role="menuitemradio"
                        aria-checked={isSelected}
                        data-selected={isSelected ? 'true' : undefined}
                        className="dui-model-option"
                        disabled={switching}
                        onClick={() => {
                          const next = buildNextModelSelection(m, group.id, display.selection)
                          const keepOpenForEffort = Boolean(m.reasoning && m.reasoning.efforts.length > 0 && !isSelected)
                          void commit(next, !keepOpenForEffort)
                        }}
                      >
                        <span className="dui-model-option-main">
                          <span className="dui-model-option-name">{m.name}</span>
                          {m.description && (
                            <span className="dui-model-option-desc">{m.description}</span>
                          )}
                        </span>
                        {isSelected && (
                          <span className="dui-model-option-check" aria-hidden="true">
                            <CheckIcon size={13} />
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
              ))
            )}
          </div>

          {display.supportedEfforts.length > 0 && display.selection && (
            <div className="dui-model-effort-section">
              <span className="dui-model-effort-title">
                {locale === 'en' ? 'Reasoning effort' : '推理强度'}
              </span>
              <div className="dui-model-effort-pills" role="group" aria-label={locale === 'en' ? 'Reasoning effort' : '推理强度'}>
                {display.supportedEfforts.map((eff) => {
                  const isActive = display.effortId === eff.id
                  return (
                    <button
                      key={eff.id}
                      type="button"
                      className="dui-model-effort-pill"
                      data-active={isActive ? 'true' : undefined}
                      aria-pressed={isActive}
                      disabled={switching}
                      title={eff.description || eff.name}
                      onClick={() => {
                        void commit(
                          {
                            provider: display.selection!.provider,
                            model: display.selection!.model,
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
      )}
    </div>
  )
}
