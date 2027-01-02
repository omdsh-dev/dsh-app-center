/**
 * Unified Form Controls (`UiControls.tsx`) — 100% DSH `--ui-*` theme tokens, ZERO raw `<select>`.
 *
 * Exports:
 * - `UiSelect`: Accessible custom popover dropdown (`32px` height, `8px` radius, `ChevronDownIcon`,
 *   smooth anchored menu using `position: fixed` viewport geometry so it NEVER clips inside
 *   `overflow: hidden` cards or native `<dialog>` modals and NEVER appends nodes to `document.body`,
 *   with check mark, optional group headers & descriptions, ArrowUp/Down/Enter/Escape keyboard nav).
 * - `UiSwitch`: Unified DSH-parity toggle switch (`role="switch"`).
 * - `UiInput` & `UiNumberInput`: Calm, outline-free text & tabular-nums numeric inputs.
 */
import React, { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { CheckIcon, ChevronDownIcon } from './icons'

export interface UiSelectOption {
  value: string
  label: string
  description?: string
  group?: string
  disabled?: boolean
}

export interface UiSelectProps {
  id?: string
  value: string
  options: readonly UiSelectOption[]
  placeholder?: string
  disabled?: boolean
  ariaLabel?: string
  className?: string
  fullWidth?: boolean
  align?: 'left' | 'right'
  onChange: (value: string) => void
}

interface MenuPosition {
  top?: number
  bottom?: number
  left: number
  minWidth: number
  maxWidth: number
  maxHeight: number
  placement: 'below' | 'above'
}

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

function detectSelectTopSafeInset(defaultMargin = 8): number {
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

export function UiSelect({
  id,
  value,
  options,
  placeholder,
  disabled = false,
  ariaLabel,
  className,
  fullWidth = false,
  align = 'left',
  onChange,
}: UiSelectProps) {
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState<number>(-1)
  const [menuPos, setMenuPos] = useState<MenuPosition | null>(null)
  const [inheritedTheme, setInheritedTheme] = useState<string | undefined>(undefined)
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const listRef = useRef<HTMLDivElement | null>(null)
  const listboxId = useId()

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === value),
    [options, value],
  )

  const groupedEntries = useMemo(() => {
    const groups: Array<{ label: string | null; items: Array<{ opt: UiSelectOption; flatIndex: number }> }> = []
    const groupMap = new Map<string, number>()
    options.forEach((opt, flatIndex) => {
      const groupKey = opt.group?.trim() || ''
      if (!groupKey) {
        const last = groups[groups.length - 1]
        if (last && last.label === null) {
          last.items.push({ opt, flatIndex })
        } else {
          groups.push({ label: null, items: [{ opt, flatIndex }] })
        }
        return
      }
      const existingIdx = groupMap.get(groupKey)
      if (existingIdx !== undefined) {
        groups[existingIdx].items.push({ opt, flatIndex })
      } else {
        groupMap.set(groupKey, groups.length)
        groups.push({ label: groupKey, items: [{ opt, flatIndex }] })
      }
    })
    return groups
  }, [options])

  const computePosition = useCallback(() => {
    const btn = triggerRef.current
    if (!btn || typeof window === 'undefined') return
    const rect = btn.getBoundingClientRect()
    const viewportW = Math.max(160, Math.round(window.innerWidth))
    const viewportH = Math.max(120, Math.round(window.innerHeight))
    const margin = 8
    const topInset = detectSelectTopSafeInset(margin)
    const gap = 4
    const spaceBelow = viewportH - rect.bottom - margin - gap
    const spaceAbove = rect.top - topInset - gap
    const preferredMax = 248
    const estimatedHeight = Math.min(preferredMax, Math.max(1, options.length) * 34 + 14)
    const flipThreshold = Math.min(180, estimatedHeight)
    const placement: 'below' | 'above' =
      spaceBelow < flipThreshold && spaceAbove > spaceBelow ? 'above' : 'below'

    const maxMenuW = Math.max(120, Math.min(340, viewportW - margin * 2))
    const minWidth = Math.min(Math.max(Math.round(rect.width), 160), maxMenuW)
    const maxLeft = Math.max(margin, viewportW - minWidth - margin)
    let left = align === 'right' ? rect.right - minWidth : rect.left
    left = Math.round(Math.max(margin, Math.min(left, maxLeft)))
    const maxWidth = Math.max(minWidth, Math.min(maxMenuW, viewportW - left - margin))

    const minComfortableH = Math.min(48, Math.max(36, viewportH - topInset - margin))
    if (placement === 'below') {
      const rawTop = Math.round(rect.bottom + gap)
      const maxTop = Math.max(topInset, viewportH - margin - minComfortableH)
      const top = Math.max(topInset, Math.min(rawTop, maxTop))
      const maxHeight = Math.min(preferredMax, Math.max(minComfortableH, viewportH - top - margin))
      setMenuPos({
        top,
        left,
        minWidth,
        maxWidth,
        maxHeight,
        placement,
      })
    } else {
      const rawBottom = Math.round(viewportH - rect.top + gap)
      const maxBottom = Math.max(margin, viewportH - topInset - minComfortableH)
      const bottom = Math.max(margin, Math.min(rawBottom, maxBottom))
      const maxHeight = Math.min(
        preferredMax,
        Math.max(minComfortableH, viewportH - bottom - topInset),
      )
      setMenuPos({
        bottom,
        left,
        minWidth,
        maxWidth,
        maxHeight,
        placement,
      })
    }
    const theme = wrapRef.current?.closest('[data-theme]')?.getAttribute('data-theme') || undefined
    setInheritedTheme(theme)
  }, [align, options.length])

  const closeMenu = useCallback((restoreFocus = false) => {
    setOpen(false)
    if (restoreFocus) {
      triggerRef.current?.focus()
    }
  }, [])

  const openMenu = useCallback(() => {
    if (disabled || options.length === 0) return
    computePosition()
    const selectedIdx = options.findIndex((o) => o.value === value && !o.disabled)
    const firstEnabled = options.findIndex((o) => !o.disabled)
    setActiveIndex(selectedIdx >= 0 ? selectedIdx : firstEnabled)
    setOpen(true)
  }, [computePosition, disabled, options, value])

  useIsomorphicLayoutEffect(() => {
    if (!open) return undefined
    computePosition()

    const onScrollOrResize = (event: Event) => {
      if (listRef.current && event.target instanceof Node && listRef.current.contains(event.target)) {
        return
      }
      computePosition()
    }

    window.addEventListener('resize', onScrollOrResize)
    window.addEventListener('scroll', onScrollOrResize, true)
    let ro: ResizeObserver | null = null
    if (triggerRef.current && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => computePosition())
      ro.observe(triggerRef.current)
    }
    return () => {
      window.removeEventListener('resize', onScrollOrResize)
      window.removeEventListener('scroll', onScrollOrResize, true)
      ro?.disconnect()
    }
  }, [open, computePosition])

  // Outside click & Escape
  useEffect(() => {
    if (!open) return undefined

    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node | null
      if (!target) return
      if (wrapRef.current?.contains(target)) return
      if (listRef.current?.contains(target)) return
      closeMenu(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        closeMenu(true)
      }
    }

    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown, true)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown, true)
    }
  }, [open, closeMenu])

  // Keep active option visible in scroll list
  useEffect(() => {
    if (!open || activeIndex < 0 || !listRef.current) return
    const el = listRef.current.querySelector<HTMLElement>(`[data-option-index="${activeIndex}"]`)
    el?.scrollIntoView({ block: 'nearest' })
  }, [open, activeIndex])

  const moveActive = (delta: 1 | -1) => {
    if (options.length === 0) return
    let idx = activeIndex
    for (let step = 0; step < options.length; step += 1) {
      idx = (idx + delta + options.length) % options.length
      if (!options[idx]?.disabled) {
        setActiveIndex(idx)
        return
      }
    }
  }

  const handleSelectOption = (opt: UiSelectOption) => {
    if (opt.disabled) return
    onChange(opt.value)
    closeMenu(true)
  }

  const handleTriggerKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (!open) openMenu()
      else moveActive(1)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (!open) openMenu()
      else moveActive(-1)
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (!open) {
        openMenu()
      } else if (activeIndex >= 0 && options[activeIndex] && !options[activeIndex].disabled) {
        handleSelectOption(options[activeIndex])
      } else {
        closeMenu(true)
      }
    } else if (event.key === 'Tab' && open) {
      closeMenu(false)
    }
  }

  const displayText = selectedOption?.label ?? placeholder ?? ''
  const isPlaceholder = !selectedOption

  const rootClass = [
    'dsh-app-center-ui-select',
    fullWidth ? 'dsh-app-center-ui-select-full' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div ref={wrapRef} className={rootClass} data-open={open ? 'true' : undefined}>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        aria-label={ariaLabel}
        disabled={disabled}
        className="dsh-app-center-ui-select-trigger"
        data-open={open ? 'true' : undefined}
        data-placeholder={isPlaceholder ? 'true' : undefined}
        onClick={() => (open ? closeMenu(false) : openMenu())}
        onKeyDown={handleTriggerKeyDown}
      >
        <span className="dsh-app-center-ui-select-value" title={displayText}>
          {displayText}
        </span>
        <ChevronDownIcon
          size={13}
          className={
            open
              ? 'dsh-app-center-ui-select-chevron dsh-app-center-ui-select-chevron-open'
              : 'dsh-app-center-ui-select-chevron'
          }
        />
      </button>

      {open &&
        menuPos &&
        (() => {
          const dialogHost = wrapRef.current?.closest('dialog[open]') ?? null
          const portalTarget = dialogHost ?? (typeof document !== 'undefined' ? document.body : null)
          const isPortaled = Boolean(portalTarget)
          const menuEl = (
            <div
              ref={listRef}
              id={listboxId}
              role="listbox"
              aria-label={ariaLabel}
              className={
                isPortaled
                  ? 'dsh-app-center-ui-select-menu dsh-app-center-ui-select-menu-portaled'
                  : 'dsh-app-center-ui-select-menu'
              }
              data-theme={isPortaled ? inheritedTheme : undefined}
              data-placement={menuPos.placement}
              style={{
                top: menuPos.top !== undefined ? `${menuPos.top}px` : undefined,
                bottom: menuPos.bottom !== undefined ? `${menuPos.bottom}px` : undefined,
                left: `${menuPos.left}px`,
                minWidth: `${menuPos.minWidth}px`,
                maxWidth: `${menuPos.maxWidth}px`,
                maxHeight: `${menuPos.maxHeight}px`,
              }}
            >
              {groupedEntries.map((group, gIdx) => (
                <div key={group.label ?? `ungrouped-${gIdx}`} className="dsh-app-center-ui-select-group">
                  {group.label && (
                    <div className="dsh-app-center-ui-select-group-label" role="presentation">
                      {group.label}
                    </div>
                  )}
                  {group.items.map(({ opt, flatIndex }) => {
                    const isSelected = opt.value === value
                    const isActive = flatIndex === activeIndex
                    return (
                      <button
                        key={`${opt.value}:${flatIndex}`}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        disabled={opt.disabled}
                        data-option-index={flatIndex}
                        data-selected={isSelected ? 'true' : undefined}
                        data-active={isActive ? 'true' : undefined}
                        className="dsh-app-center-ui-select-option"
                        onMouseEnter={() => {
                          if (!opt.disabled) setActiveIndex(flatIndex)
                        }}
                        onClick={() => handleSelectOption(opt)}
                      >
                        <span className="dsh-app-center-ui-select-option-main">
                          <span className="dsh-app-center-ui-select-option-label">{opt.label}</span>
                          {opt.description && (
                            <span className="dsh-app-center-ui-select-option-desc">
                              {opt.description}
                            </span>
                          )}
                        </span>
                        <span className="dsh-app-center-ui-select-option-check" aria-hidden="true">
                          {isSelected ? <CheckIcon size={13} /> : null}
                        </span>
                      </button>
                    )
                  })}
                </div>
              ))}
            </div>
          )
          return portalTarget ? createPortal(menuEl, portalTarget) : menuEl
        })()}
    </div>
  )
}

export interface UiSwitchProps {
  checked: boolean
  disabled?: boolean
  ariaLabel: string
  onChange: (next: boolean) => void
}

export function UiSwitch({ checked, disabled = false, ariaLabel, onChange }: UiSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      className="dsh-app-center-switch"
      disabled={disabled}
      onClick={() => onChange(!checked)}
    >
      <span className="dsh-app-center-switch-thumb" aria-hidden="true" />
    </button>
  )
}

export interface UiInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'className'> {
  className?: string
  mono?: boolean
}

export function UiInput({ className, mono = false, ...rest }: UiInputProps) {
  const merged = [
    'dsh-app-center-text-input',
    mono ? 'dsh-app-center-mono' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')
  return <input {...rest} className={merged} />
}

export interface UiNumberInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'className'> {
  className?: string
}

export function UiNumberInput({ className, ...rest }: UiNumberInputProps) {
  const merged = [
    'dsh-app-center-text-input',
    'dsh-app-center-settings-control-num',
    'dsh-app-center-num',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')
  return <input {...rest} type="number" className={merged} />
}
