/**
 * Global Unified Trigger Autocomplete (`ComposerTriggers.tsx`):
 * - Supports `#` tags, `@` notes/folders/files, `/` slash commands, or any custom trigger prefix.
 * - Pure helpers: `detectComposerTrigger`, `fuzzyMatchComposerItem`,
 *   `filterComposerTriggerItems`, `applyComposerTriggerSelection`.
 * - Reusable React hook `useComposerTriggers` (IME-safe, keyboard-navigable, async-safe)
 *   + calm `/uiux-design` `ComposerTriggerPopover` built strictly on `--dui-*` tokens.
 */
import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  FileTextIcon,
  LayersIcon,
  QuietSpinner,
  SearchIcon,
  SparklesIcon,
  TerminalIcon,
} from './icons'
import type {
  ComposerTriggerConfig,
  ComposerTriggerItem,
  ContextChipItem,
  DuiLocale,
} from './types'

export type { ComposerTriggerConfig, ComposerTriggerItem }

export interface ActiveComposerTrigger {
  trigger: ComposerTriggerConfig
  char: string
  /** Inclusive start index of the trigger character in the input text. */
  startIndex: number
  /** Exclusive end index (the current cursor position). */
  endIndex: number
  /** Text typed after the trigger character up to the cursor. */
  query: string
}

/**
 * Detect an active trigger token immediately before `cursorPos` when positioned
 * at the start of the input, at the start of a line, or right after whitespace.
 * Avoids false positives inside emails (`user@host`) or URLs (`https://a/b`).
 */
export function detectComposerTrigger(
  text: string,
  cursorPos: number,
  triggers: readonly ComposerTriggerConfig[] | undefined,
): ActiveComposerTrigger | null {
  if (!triggers || triggers.length === 0) return null
  const safeCursor = Math.max(0, Math.min(cursorPos, text.length))

  // Walk backwards from cursor to the nearest whitespace or start of string
  let tokenStart = safeCursor
  while (tokenStart > 0 && !/\s/.test(text[tokenStart - 1])) {
    tokenStart -= 1
  }

  const token = text.slice(tokenStart, safeCursor)
  if (!token) return null

  // Match longest trigger prefix first so multi-char triggers take precedence
  const ordered = [...triggers]
    .filter((t) => typeof t.char === 'string' && t.char.length > 0)
    .sort((a, b) => b.char.length - a.char.length)

  for (const trigger of ordered) {
    if (token.startsWith(trigger.char)) {
      return {
        trigger,
        char: trigger.char,
        startIndex: tokenStart,
        endIndex: safeCursor,
        query: token.slice(trigger.char.length),
      }
    }
  }

  return null
}

function scoreFieldMatch(targetRaw: string | undefined, q: string): number {
  if (!targetRaw) return 0
  const target = targetRaw.toLowerCase()
  if (!target) return 0
  if (target === q) return 100
  if (target.startsWith(q)) return 82

  // Word or path segment boundary match
  const boundaryIdx = target.indexOf(q)
  if (boundaryIdx > 0) {
    const prev = target[boundaryIdx - 1]
    if (prev === ' ' || prev === '/' || prev === '-' || prev === '_' || prev === '.') {
      return 68 - Math.min(12, boundaryIdx)
    }
    return 52 - Math.min(20, boundaryIdx)
  }

  // Ordered subsequence fuzzy match
  let qi = 0
  let consecutive = 0
  let maxConsecutive = 0
  let firstMatch = -1
  let lastMatch = -1
  for (let ti = 0; ti < target.length && qi < q.length; ti += 1) {
    if (target[ti] === q[qi]) {
      if (firstMatch === -1) firstMatch = ti
      lastMatch = ti
      qi += 1
      consecutive += 1
      if (consecutive > maxConsecutive) maxConsecutive = consecutive
    } else {
      consecutive = 0
    }
  }

  if (qi < q.length) return 0
  const span = Math.max(1, lastMatch - firstMatch + 1)
  const density = q.length / span
  return Math.round(14 + density * 14 + Math.min(10, maxConsecutive * 2))
}

/**
 * Score how well a `ComposerTriggerItem` matches `query`.
 * Returns `> 0` when matched (`1` for empty query), `0` when not matched.
 */
export function fuzzyMatchComposerItem(item: ComposerTriggerItem, query: string): number {
  const q = query.trim().toLowerCase()
  if (!q) return 1

  const scores = [
    scoreFieldMatch(item.label, q) * 1.0,
    scoreFieldMatch(item.value, q) * 0.92,
    scoreFieldMatch(item.secondaryLabel, q) * 0.78,
    scoreFieldMatch(item.description, q) * 0.65,
    scoreFieldMatch(item.meta, q) * 0.55,
    scoreFieldMatch(item.group, q) * 0.45,
    scoreFieldMatch(item.id, q) * 0.5,
  ]
  return Math.max(...scores)
}

export interface ComposerTriggerGroupSection {
  group: string | null
  items: Array<{ item: ComposerTriggerItem; flatIndex: number }>
}

/**
 * Group trigger items by optional `item.group` in first-appearance order while
 * producing deterministic flat indices aligned 1:1 with keyboard navigation.
 */
export function groupComposerTriggerItems(items: readonly ComposerTriggerItem[]): {
  sections: ComposerTriggerGroupSection[]
  flatItems: ComposerTriggerItem[]
  hasGroups: boolean
} {
  if (items.length === 0) {
    return { sections: [], flatItems: [], hasGroups: false }
  }

  let hasGroups = false
  const buckets = new Map<string, ComposerTriggerItem[]>()
  const order: string[] = []
  const UNGROUPED_KEY = '\0__ungrouped__'

  for (const item of items) {
    const trimmed = typeof item.group === 'string' ? item.group.trim() : ''
    if (trimmed) hasGroups = true
    const key = trimmed || UNGROUPED_KEY
    let list = buckets.get(key)
    if (!list) {
      list = []
      buckets.set(key, list)
      order.push(key)
    }
    list.push(item)
  }

  const sections: ComposerTriggerGroupSection[] = []
  const flatItems: ComposerTriggerItem[] = []

  for (const key of order) {
    const list = buckets.get(key) ?? []
    const sectionItems: Array<{ item: ComposerTriggerItem; flatIndex: number }> = []
    for (const item of list) {
      const flatIndex = flatItems.length
      flatItems.push(item)
      sectionItems.push({ item, flatIndex })
    }
    sections.push({
      group: key === UNGROUPED_KEY ? null : key,
      items: sectionItems,
    })
  }

  return { sections, flatItems, hasGroups }
}

/**
 * Fuzzy-filter and rank a list of trigger items for `query`, preserving original order on ties.
 */
export function filterComposerTriggerItems(
  items: readonly ComposerTriggerItem[],
  query: string,
): ComposerTriggerItem[] {
  const q = query.trim()
  if (!q) return [...items]

  const scored: Array<{ item: ComposerTriggerItem; score: number; index: number }> = []
  items.forEach((item, index) => {
    const score = fuzzyMatchComposerItem(item, q)
    if (score > 0) {
      scored.push({ item, score, index })
    }
  })

  scored.sort((a, b) => b.score - a.score || a.index - b.index)
  return scored.map((entry) => entry.item)
}

/**
 * Compute updated composer text and caret position after selecting a trigger item.
 * - `'insert'` (default): replaces `[startIndex, endIndex]` with `insertText` or `[char]value` + trailing space.
 * - `'consume'`: removes `[startIndex, endIndex]` cleanly (for slash commands or chip-only attachments).
 */
export function applyComposerTriggerSelection(
  text: string,
  active: ActiveComposerTrigger,
  item: ComposerTriggerItem,
  mode: 'insert' | 'consume' = 'insert',
): { text: string; cursor: number } {
  const before = text.slice(0, active.startIndex)
  const after = text.slice(active.endIndex)

  if (mode === 'consume') {
    if (before.endsWith(' ') && after.startsWith(' ')) {
      return { text: `${before}${after.slice(1)}`, cursor: before.length }
    }
    if (before.length === 0 && after.startsWith(' ')) {
      return { text: after.slice(1), cursor: 0 }
    }
    return { text: `${before}${after}`, cursor: before.length }
  }

  const keepTrigger = active.trigger.keepTriggerOnInsert ?? true
  const base = item.value ?? item.label
  const rawInserted =
    item.insertText !== undefined
      ? item.insertText
      : keepTrigger
        ? base.startsWith(active.char)
          ? base
          : `${active.char}${base}`
        : base

  const appendSpace = rawInserted.length > 0 && !/\s$/.test(rawInserted) && !/^\s/.test(after)
  const inserted = appendSpace ? `${rawInserted} ` : rawInserted
  const nextText = `${before}${inserted}${after}`
  const cursor = before.length + inserted.length
  return { text: nextText, cursor }
}

function defaultTriggerTitle(char: string | undefined, locale: DuiLocale): string {
  if (char === '#') return locale === 'en' ? 'Tags' : '标签'
  if (char === '@') return locale === 'en' ? 'References' : '引用'
  if (char === '/') return locale === 'en' ? 'Commands' : '快捷命令'
  return locale === 'en' ? 'Suggestions' : '建议'
}

function renderItemLeading(item: ComposerTriggerItem, char?: string): React.ReactNode {
  if (item.icon !== undefined && item.icon !== null) {
    return item.icon
  }
  const kind = (item.kind || '').toLowerCase()
  if (kind === 'command' || char === '/') {
    return <TerminalIcon size={15} className="dui-trigger-item-icon" />
  }
  if (kind === 'folder' || kind === 'directory') {
    return <LayersIcon size={15} className="dui-trigger-item-icon" />
  }
  if (kind === 'note' || kind === 'file' || kind === 'doc') {
    return <FileTextIcon size={15} className="dui-trigger-item-icon" />
  }
  if (kind === 'search') {
    return <SearchIcon size={15} className="dui-trigger-item-icon" />
  }
  if (kind === 'tag' || char === '#') {
    return (
      <span className="dui-trigger-item-glyph" aria-hidden="true">
        #
      </span>
    )
  }
  if (char === '@') {
    return (
      <span className="dui-trigger-item-glyph" aria-hidden="true">
        @
      </span>
    )
  }
  return <SparklesIcon size={15} className="dui-trigger-item-icon" />
}

export interface ComputeTriggerPopoverPositionInput {
  anchorRect: {
    top: number
    bottom: number
    left: number
    right: number
    width?: number
  }
  viewportWidth: number
  viewportHeight: number
  preferredPlacement?: 'above' | 'below'
  preferredMaxHeight?: number
  minWidth?: number
  maxWidth?: number
  margin?: number
  /** Top safe inset (e.g. `52` when a `44px` topbar is present, or `8` in floating windows). */
  topSafeInset?: number
  gap?: number
}

export interface TriggerPopoverPosition {
  left: number
  top?: number
  bottom?: number
  width: number
  maxHeight: number
  placement: 'above' | 'below'
}

function detectTriggerTopSafeInset(defaultMargin = 8): number {
  if (typeof document === 'undefined') return defaultMargin
  const docEl = document.documentElement
  let inset = defaultMargin
  if (docEl?.dataset?.dshUnifiedTopbar === '1') {
    const rawH =
      typeof getComputedStyle === 'function'
        ? Number.parseFloat(getComputedStyle(docEl).getPropertyValue('--dsh-topbar-height') || '')
        : NaN
    const topbarH = Number.isFinite(rawH) && rawH > 0 ? rawH : 44
    inset = Math.max(inset, Math.ceil(topbarH) + 8)
  }
  const topbarEl = document.querySelector<HTMLElement>(
    '.dsh-app-center-topbar, .dui-agent-header, header[data-dsh-topbar], [data-dsh-topbar="1"]',
  )
  if (topbarEl) {
    const r = topbarEl.getBoundingClientRect()
    if (r.height > 0 && r.top <= 12 && r.bottom > 0 && r.bottom < 120) {
      inset = Math.max(inset, Math.ceil(r.bottom) + 8)
    }
  }
  return inset
}

/**
 * Pure viewport-clamped `position: fixed` placement for portaled `ComposerTriggerPopover`.
 * Escapes `overflow: hidden` / `container-type: inline-size` ancestors, matches the composer
 * anchor width within viewport bounds, respects `topSafeInset`, and flips `above`/`below` cleanly.
 */
export function computeTriggerPopoverPosition(
  input: ComputeTriggerPopoverPositionInput,
): TriggerPopoverPosition {
  const margin = input.margin ?? 8
  const topInset = Math.max(margin, Math.round(input.topSafeInset ?? margin))
  const gap = input.gap ?? 6
  const vw = Math.max(180, Math.round(input.viewportWidth || 1024))
  const vh = Math.max(160, Math.round(input.viewportHeight || 768))
  const preferredMaxHeight = input.preferredMaxHeight ?? 320
  const preferredPlacement = input.preferredPlacement ?? 'above'

  const availW = Math.max(140, vw - margin * 2)
  const anchorW =
    typeof input.anchorRect.width === 'number' && input.anchorRect.width > 0
      ? input.anchorRect.width
      : Math.max(0, input.anchorRect.right - input.anchorRect.left)
  const minW = Math.min(input.minWidth ?? 200, availW)
  const maxW = Math.min(input.maxWidth ?? availW, availW)
  const width = Math.round(Math.min(maxW, Math.max(minW, anchorW)))

  const maxLeft = Math.max(margin, vw - width - margin)
  const left = Math.round(Math.max(margin, Math.min(input.anchorRect.left, maxLeft)))

  const spaceAbove = input.anchorRect.top - topInset - gap
  const spaceBelow = vh - input.anchorRect.bottom - margin - gap
  const flipThreshold = Math.min(200, preferredMaxHeight)

  let placement: 'above' | 'below' = preferredPlacement
  if (preferredPlacement === 'above' && spaceAbove < flipThreshold && spaceBelow > spaceAbove) {
    placement = 'below'
  } else if (
    preferredPlacement === 'below' &&
    spaceBelow < flipThreshold &&
    spaceAbove > spaceBelow
  ) {
    placement = 'above'
  }

  const minComfortableH = Math.min(80, Math.max(48, vh - topInset - margin))
  if (placement === 'above') {
    const rawBottom = Math.round(vh - input.anchorRect.top + gap)
    const maxBottom = Math.max(margin, vh - topInset - minComfortableH)
    const bottom = Math.max(margin, Math.min(rawBottom, maxBottom))
    const maxHeight = Math.round(
      Math.min(preferredMaxHeight, Math.max(minComfortableH, vh - bottom - topInset)),
    )
    return { left, bottom, width, maxHeight, placement }
  }

  const rawTop = Math.round(input.anchorRect.bottom + gap)
  const maxTop = Math.max(topInset, vh - margin - minComfortableH)
  const top = Math.max(topInset, Math.min(rawTop, maxTop))
  const maxHeight = Math.round(
    Math.min(preferredMaxHeight, Math.max(minComfortableH, vh - top - margin)),
  )
  return { left, top, width, maxHeight, placement }
}

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

export interface ComposerTriggerPopoverProps {
  open: boolean
  char?: string
  title?: string
  query?: string
  items: ComposerTriggerItem[]
  loading?: boolean
  activeIndex: number
  emptyText?: string
  placement?: 'above' | 'below'
  locale?: DuiLocale
  className?: string
  onHoverIndex?: (index: number) => void
  onSelectItem: (item: ComposerTriggerItem) => void
  popoverRef?: React.RefObject<HTMLDivElement | null>
  /** Anchor element (e.g. composer card or textarea) used to compute portaled viewport coordinates. */
  anchorRef?: React.RefObject<HTMLElement | null>
  /** Portal to `document.body` when `anchorRef` is provided. Default: `true`. */
  portal?: boolean
}

export function ComposerTriggerPopover({
  open,
  char,
  title,
  query,
  items,
  loading = false,
  activeIndex,
  emptyText,
  placement = 'above',
  locale = 'zh',
  className,
  onHoverIndex,
  onSelectItem,
  popoverRef,
  anchorRef,
  portal = true,
}: ComposerTriggerPopoverProps) {
  const listRef = useRef<HTMLDivElement | null>(null)
  const localPopoverRef = useRef<HTMLDivElement | null>(null)
  const [popoverPos, setPopoverPos] = useState<TriggerPopoverPosition | null>(null)
  const [inheritedTheme, setInheritedTheme] = useState<string | undefined>(undefined)
  const grouped = useMemo(() => groupComposerTriggerItems(items), [items])

  const setPopoverEl = useCallback(
    (el: HTMLDivElement | null) => {
      localPopoverRef.current = el
      if (popoverRef && 'current' in popoverRef) {
        ;(popoverRef as React.MutableRefObject<HTMLDivElement | null>).current = el
      }
    },
    [popoverRef],
  )

  const shouldPortal =
    portal && Boolean(anchorRef) && typeof document !== 'undefined' && Boolean(document.body)

  const updatePopoverPosition = useCallback(() => {
    if (!shouldPortal || typeof window === 'undefined') return
    const anchor = anchorRef?.current
    if (!anchor) return
    const rect = anchor.getBoundingClientRect()
    setPopoverPos(
      computeTriggerPopoverPosition({
        anchorRect: {
          top: rect.top,
          bottom: rect.bottom,
          left: rect.left,
          right: rect.right,
          width: rect.width,
        },
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        preferredPlacement: placement,
        topSafeInset: detectTriggerTopSafeInset(8),
      }),
    )
    const theme = anchor.closest('[data-theme]')?.getAttribute('data-theme') || undefined
    setInheritedTheme(theme)
  }, [anchorRef, placement, shouldPortal])

  useIsomorphicLayoutEffect(() => {
    if (!open || !shouldPortal) {
      setPopoverPos(null)
      return undefined
    }
    updatePopoverPosition()
    const onReflow = (ev: Event) => {
      if (
        localPopoverRef.current &&
        ev.target instanceof Node &&
        localPopoverRef.current.contains(ev.target)
      ) {
        return
      }
      updatePopoverPosition()
    }
    window.addEventListener('resize', onReflow)
    window.addEventListener('scroll', onReflow, true)
    let ro: ResizeObserver | null = null
    if (anchorRef?.current && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => updatePopoverPosition())
      ro.observe(anchorRef.current)
    }
    return () => {
      window.removeEventListener('resize', onReflow)
      window.removeEventListener('scroll', onReflow, true)
      ro?.disconnect()
    }
  }, [open, shouldPortal, updatePopoverPosition, anchorRef])

  useEffect(() => {
    if (!open || !listRef.current) return
    const activeEl = listRef.current.querySelector<HTMLElement>('[data-active="true"]')
    if (activeEl && typeof activeEl.scrollIntoView === 'function') {
      activeEl.scrollIntoView({ block: 'nearest' })
    }
  }, [open, activeIndex, grouped.flatItems.length])

  if (!open) return null

  const resolvedTitle = title || defaultTriggerTitle(char, locale)
  const resolvedEmpty = emptyText || (locale === 'en' ? 'No matches' : '没有匹配项')
  const totalCount = grouped.flatItems.length
  const clampedActive = totalCount > 0 ? Math.max(0, Math.min(activeIndex, totalCount - 1)) : -1
  const showHeader = !grouped.hasGroups || Boolean(query && query.trim().length > 0)

  const usePortaledLayout = shouldPortal && popoverPos !== null
  const effectivePlacement = usePortaledLayout ? popoverPos.placement : placement
  const popoverStyle: React.CSSProperties | undefined = usePortaledLayout
    ? {
        position: 'fixed',
        left: `${popoverPos.left}px`,
        right: 'auto',
        top: popoverPos.top !== undefined ? `${popoverPos.top}px` : undefined,
        bottom: popoverPos.bottom !== undefined ? `${popoverPos.bottom}px` : undefined,
        width: `${popoverPos.width}px`,
        maxHeight: `${popoverPos.maxHeight}px`,
      }
    : undefined

  const popoverEl = (
    <div
      ref={setPopoverEl}
      className={[
        shouldPortal ? 'dui-root dui-trigger-popover dui-trigger-popover-portaled' : 'dui-trigger-popover',
        className || '',
      ]
        .filter(Boolean)
        .join(' ')}
      data-theme={shouldPortal ? inheritedTheme : undefined}
      data-placement={effectivePlacement}
      data-grouped={grouped.hasGroups ? 'true' : undefined}
      style={popoverStyle}
      role="listbox"
      aria-label={resolvedTitle}
    >
      {showHeader && (
        <div className="dui-trigger-head">
          <div className="dui-trigger-head-left">
            {char && (
              <span className="dui-trigger-char-badge dui-mono" aria-hidden="true">
                {char}
              </span>
            )}
            <span className="dui-trigger-title">{resolvedTitle}</span>
            {query && <span className="dui-trigger-query">{query}</span>}
          </div>
          <span className="dui-trigger-hint dui-num" aria-hidden="true">
            ↑↓ · ⏎
          </span>
        </div>
      )}

      <div ref={listRef} className="dui-trigger-list">
        {loading ? (
          <div className="dui-trigger-empty">
            <QuietSpinner size={12} />
            <span>{locale === 'en' ? 'Loading…' : '加载中…'}</span>
          </div>
        ) : totalCount === 0 ? (
          <div className="dui-trigger-empty">{resolvedEmpty}</div>
        ) : (
          grouped.sections.map((section, sectionIdx) => (
            <div
              key={section.group ?? `section-${sectionIdx}`}
              className="dui-trigger-group"
              role="group"
              aria-label={section.group ?? undefined}
            >
              {section.group && (
                <div className="dui-trigger-group-label" aria-hidden="true">
                  {section.group}
                </div>
              )}
              {section.items.map(({ item, flatIndex }) => {
                const isActive = flatIndex === clampedActive
                const hasRightAside = Boolean(item.description || item.meta)
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    data-active={isActive ? 'true' : undefined}
                    data-kind={item.kind || undefined}
                    className="dui-trigger-item"
                    onMouseDown={(e) => {
                      // Prevent textarea blur so caret and focus stay intact
                      e.preventDefault()
                    }}
                    onMouseEnter={() => onHoverIndex?.(flatIndex)}
                    onClick={() => onSelectItem(item)}
                  >
                    <span className="dui-trigger-item-lead" aria-hidden="true">
                      {renderItemLeading(item, char)}
                    </span>
                    <span className="dui-trigger-item-main">
                      <span className="dui-trigger-item-label">{item.label}</span>
                      {item.secondaryLabel && (
                        <span className="dui-trigger-item-secondary">{item.secondaryLabel}</span>
                      )}
                    </span>
                    {hasRightAside && (
                      <span className="dui-trigger-item-aside">
                        {item.description && (
                          <span className="dui-trigger-item-desc" title={item.description}>
                            {item.description}
                          </span>
                        )}
                        {item.meta && (
                          <span className="dui-trigger-item-meta dui-num">{item.meta}</span>
                        )}
                      </span>
                    )}
                  </button>
                )
              })}
            </div>
          ))
        )}
      </div>
    </div>
  )

  if (shouldPortal) {
    return createPortal(popoverEl, document.body)
  }
  return popoverEl
}

export interface UseComposerTriggersOptions {
  value: string
  onChange: (nextValue: string) => void
  textareaRef: React.RefObject<HTMLTextAreaElement | null>
  /** Optional anchor element for portaled popover positioning (defaults to `textareaRef`). */
  anchorRef?: React.RefObject<HTMLElement | null>
  /** Portal popover to `document.body` to escape `overflow: hidden` ancestors. Default: `true`. */
  portal?: boolean
  triggers?: ComposerTriggerConfig[]
  disabled?: boolean
  placement?: 'above' | 'below'
  locale?: DuiLocale
  onAddChip?: (chip: ContextChipItem) => void
}

export interface UseComposerTriggersResult {
  isOpen: boolean
  activeTrigger: ActiveComposerTrigger | null
  items: ComposerTriggerItem[]
  loading: boolean
  activeIndex: number
  setActiveIndex: (index: number) => void
  selectItem: (item: ComposerTriggerItem) => void
  dismiss: () => void
  syncCursor: (nextValue?: string, cursorPos?: number) => void
  handleKeyDown: (e: React.KeyboardEvent<HTMLTextAreaElement>) => boolean
  handleCompositionStart: () => void
  handleCompositionEnd: (e: React.CompositionEvent<HTMLTextAreaElement>) => void
  popoverProps: ComposerTriggerPopoverProps
}

export function useComposerTriggers({
  value,
  onChange,
  textareaRef,
  anchorRef,
  portal = true,
  triggers,
  disabled = false,
  placement = 'above',
  locale = 'zh',
  onAddChip,
}: UseComposerTriggersOptions): UseComposerTriggersResult {
  const [activeTrigger, setActiveTrigger] = useState<ActiveComposerTrigger | null>(null)
  const [items, setItems] = useState<ComposerTriggerItem[]>([])
  const [loading, setLoading] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  const popoverRef = useRef<HTMLDivElement | null>(null)
  const composingRef = useRef(false)
  const dismissedKeyRef = useRef<string | null>(null)
  const requestIdRef = useRef(0)

  const valueRef = useRef(value)
  valueRef.current = value
  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange
  const onAddChipRef = useRef(onAddChip)
  onAddChipRef.current = onAddChip
  const triggersRef = useRef(triggers)
  triggersRef.current = triggers

  const hasTriggers = Boolean(triggers && triggers.length > 0 && !disabled)

  const dismiss = useCallback(() => {
    setActiveTrigger((prev) => {
      if (prev) {
        dismissedKeyRef.current = `${prev.startIndex}:${prev.char}:${prev.query}`
      }
      return null
    })
    setLoading(false)
  }, [])

  const syncCursor = useCallback(
    (nextValue?: string, cursorPos?: number) => {
      if (!hasTriggers || composingRef.current) {
        if (!hasTriggers) setActiveTrigger(null)
        return
      }
      const text = nextValue ?? valueRef.current
      const el = textareaRef.current
      const pos =
        cursorPos !== undefined
          ? cursorPos
          : el && typeof el.selectionStart === 'number'
            ? el.selectionStart
            : text.length

      const detected = detectComposerTrigger(text, pos, triggersRef.current)
      if (!detected) {
        dismissedKeyRef.current = null
        setActiveTrigger(null)
        return
      }

      const key = `${detected.startIndex}:${detected.char}:${detected.query}`
      if (dismissedKeyRef.current === key) {
        setActiveTrigger(null)
        return
      }

      dismissedKeyRef.current = null
      setActiveTrigger(detected)
    },
    [hasTriggers, textareaRef],
  )

  // Clear when disabled or triggers removed
  useEffect(() => {
    if (!hasTriggers) {
      setActiveTrigger(null)
      setItems([])
      setLoading(false)
    }
  }, [hasTriggers])

  // Close stale popover if input value changed externally (e.g. submit clear or session switch)
  useEffect(() => {
    if (!activeTrigger) return
    const expected = `${activeTrigger.char}${activeTrigger.query}`
    if (value.slice(activeTrigger.startIndex, activeTrigger.endIndex) !== expected) {
      setActiveTrigger(null)
      setLoading(false)
    }
  }, [value, activeTrigger])

  // Resolve items whenever activeTrigger changes
  const activeChar = activeTrigger?.char
  const activeQuery = activeTrigger?.query ?? ''
  const activeConfig = activeTrigger?.trigger

  useEffect(() => {
    if (!activeConfig) {
      setItems([])
      setLoading(false)
      setActiveIndex(0)
      return
    }

    const reqId = ++requestIdRef.current
    setActiveIndex(0)

    if (activeConfig.getItems) {
      try {
        const res = activeConfig.getItems(activeQuery)
        if (res && typeof (res as Promise<ComposerTriggerItem[]>).then === 'function') {
          setLoading(true)
          ;(res as Promise<ComposerTriggerItem[]>)
            .then((resolved) => {
              if (requestIdRef.current !== reqId) return
              const arr = Array.isArray(resolved) ? resolved : []
              setItems(groupComposerTriggerItems(arr).flatItems)
              setLoading(false)
            })
            .catch(() => {
              if (requestIdRef.current !== reqId) return
              setItems([])
              setLoading(false)
            })
        } else {
          const arr = Array.isArray(res) ? res : []
          setItems(groupComposerTriggerItems(arr).flatItems)
          setLoading(false)
        }
      } catch {
        setItems([])
        setLoading(false)
      }
      return
    }

    const baseList = activeConfig.items ?? []
    setItems(groupComposerTriggerItems(filterComposerTriggerItems(baseList, activeQuery)).flatItems)
    setLoading(false)
  }, [activeConfig, activeChar, activeQuery])

  // Dismiss on outside click
  useEffect(() => {
    if (!activeTrigger) return undefined
    const onMouseDown = (ev: MouseEvent) => {
      const target = ev.target as Node | null
      if (!target) return
      if (textareaRef.current?.contains(target)) return
      if (popoverRef.current?.contains(target)) return
      dismiss()
    }
    document.addEventListener('mousedown', onMouseDown)
    return () => document.removeEventListener('mousedown', onMouseDown)
  }, [activeTrigger, dismiss, textareaRef])

  const selectItem = useCallback(
    (item: ComposerTriggerItem) => {
      if (!activeTrigger) return
      const decision = activeTrigger.trigger.onSelect?.(item)
      if (item.chip) {
        onAddChipRef.current?.(item.chip)
      }
      const mode: 'insert' | 'consume' = decision === 'consume' ? 'consume' : 'insert'
      const applied = applyComposerTriggerSelection(valueRef.current, activeTrigger, item, mode)

      // Record post-selection suppression so an immediate focus/select doesn't flicker open
      const postDetect = detectComposerTrigger(applied.text, applied.cursor, triggersRef.current)
      dismissedKeyRef.current = postDetect
        ? `${postDetect.startIndex}:${postDetect.char}:${postDetect.query}`
        : null

      setActiveTrigger(null)
      setLoading(false)
      onChangeRef.current(applied.text)

      if (typeof window !== 'undefined') {
        window.requestAnimationFrame(() => {
          const el = textareaRef.current
          if (!el) return
          el.focus()
          if (typeof el.setSelectionRange === 'function') {
            el.setSelectionRange(applied.cursor, applied.cursor)
          }
        })
      }
    },
    [activeTrigger, textareaRef],
  )

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>): boolean => {
      if (!activeTrigger) return false
      const nativeEv = e.nativeEvent as KeyboardEvent
      if (nativeEv.isComposing || composingRef.current || nativeEv.keyCode === 229) {
        return false
      }

      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        dismiss()
        return true
      }

      if (items.length === 0) return false

      if (e.key === 'ArrowDown') {
        e.preventDefault()
        e.stopPropagation()
        setActiveIndex((prev) => (prev + 1) % items.length)
        return true
      }

      if (e.key === 'ArrowUp') {
        e.preventDefault()
        e.stopPropagation()
        setActiveIndex((prev) => (prev - 1 + items.length) % items.length)
        return true
      }

      if ((e.key === 'Enter' && !e.shiftKey) || e.key === 'Tab') {
        e.preventDefault()
        e.stopPropagation()
        const idx = Math.max(0, Math.min(activeIndex, items.length - 1))
        const target = items[idx]
        if (target) selectItem(target)
        return true
      }

      return false
    },
    [activeTrigger, items, activeIndex, dismiss, selectItem],
  )

  const handleCompositionStart = useCallback(() => {
    composingRef.current = true
  }, [])

  const handleCompositionEnd = useCallback(
    (e: React.CompositionEvent<HTMLTextAreaElement>) => {
      composingRef.current = false
      const el = e.currentTarget
      syncCursor(el.value, el.selectionStart ?? el.value.length)
    },
    [syncCursor],
  )

  const isOpen = Boolean(activeTrigger)

  const resolvedAnchorRef = (anchorRef ?? textareaRef) as React.RefObject<HTMLElement | null>

  const popoverProps: ComposerTriggerPopoverProps = useMemo(
    () => ({
      open: isOpen,
      char: activeTrigger?.char,
      title: activeTrigger?.trigger.title,
      query: activeTrigger?.query,
      items,
      loading,
      activeIndex,
      emptyText: activeTrigger?.trigger.emptyText,
      placement,
      locale,
      onHoverIndex: setActiveIndex,
      onSelectItem: selectItem,
      popoverRef,
      anchorRef: resolvedAnchorRef,
      portal,
    }),
    [
      isOpen,
      activeTrigger,
      items,
      loading,
      activeIndex,
      placement,
      locale,
      selectItem,
      resolvedAnchorRef,
      portal,
    ],
  )

  return {
    isOpen,
    activeTrigger,
    items,
    loading,
    activeIndex,
    setActiveIndex,
    selectItem,
    dismiss,
    syncCursor,
    handleKeyDown,
    handleCompositionStart,
    handleCompositionEnd,
    popoverProps,
  }
}
