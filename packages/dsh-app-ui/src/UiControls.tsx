/**
 * Unified Custom Form Controls (`UiControls.tsx`) — 100% `--dui-*` / DSH theme tokens,
 * ZERO native `<select>`, `user-select: none` on interactive chrome, ZERO inner input focus rings
 * (single subtle `:focus-within` border on outer wrapper only), and viewport-clamped dropdown
 * placement that flips upward automatically near the bottom of floating windows.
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
  size?: 'md' | 'sm'
  align?: 'left' | 'right'
  onChange: (value: string) => void
}

export interface UiSelectMenuPosition {
  top?: number
  bottom?: number
  left: number
  minWidth: number
  maxWidth: number
  maxHeight: number
  placement: 'below' | 'above'
}

export interface ComputeUiSelectMenuPositionInput {
  triggerRect: {
    top: number
    bottom: number
    left: number
    right: number
    width: number
  }
  viewportWidth: number
  viewportHeight: number
  align?: 'left' | 'right'
  optionCount?: number
  preferredMaxHeight?: number
  margin?: number
  /** Top safe inset (e.g. `52` when a `44px` topbar is present, or `8` in floating windows). */
  topSafeInset?: number
  gap?: number
}

function detectSelectTopSafeInset(defaultMargin = 8): number {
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
 * Computes strictly in-bounds `position: fixed` dropdown menu coordinates.
 * Automatically flips upward (`placement: 'above'`) when near the bottom of compact
 * floating windows or panels, respects `topSafeInset`, and clamps horizontally within viewport margins.
 */
export function computeUiSelectMenuPosition({
  triggerRect,
  viewportWidth,
  viewportHeight,
  align = 'left',
  optionCount,
  preferredMaxHeight = 248,
  margin = 8,
  topSafeInset,
  gap = 4,
}: ComputeUiSelectMenuPositionInput): UiSelectMenuPosition {
  const safeViewportW = Math.max(160, Math.round(viewportWidth))
  const safeViewportH = Math.max(120, Math.round(viewportHeight))
  const topInset = Math.max(margin, Math.round(topSafeInset ?? margin))
  const spaceBelow = safeViewportH - triggerRect.bottom - margin - gap
  const spaceAbove = triggerRect.top - topInset - gap
  const estimatedHeight =
    typeof optionCount === 'number' && optionCount > 0
      ? Math.min(preferredMaxHeight, optionCount * 34 + 14)
      : 160
  const flipThreshold = Math.min(180, estimatedHeight)
  const placement: 'below' | 'above' =
    spaceBelow < flipThreshold && spaceAbove > spaceBelow ? 'above' : 'below'

  const rawAvail = placement === 'below' ? spaceBelow : spaceAbove
  const boundedAvail = Math.max(48, Math.floor(rawAvail))
  const maxHeight = Math.min(preferredMaxHeight, boundedAvail)

  const maxMenuW = Math.max(120, Math.min(340, safeViewportW - margin * 2))
  const minWidth = Math.min(Math.max(Math.round(triggerRect.width), 144), maxMenuW)
  const maxLeft = Math.max(margin, safeViewportW - minWidth - margin)
  let left = align === 'right' ? triggerRect.right - minWidth : triggerRect.left
  left = Math.round(Math.max(margin, Math.min(left, maxLeft)))
  const maxWidth = Math.max(minWidth, Math.min(maxMenuW, safeViewportW - left - margin))

  const minComfortableH = Math.min(48, Math.max(36, safeViewportH - topInset - margin))
  if (placement === 'below') {
    const rawTop = Math.round(triggerRect.bottom + gap)
    const maxTop = Math.max(topInset, safeViewportH - margin - minComfortableH)
    const top = Math.max(topInset, Math.min(rawTop, maxTop))
    const clampedMaxH = Math.min(
      maxHeight,
      Math.max(minComfortableH, safeViewportH - top - margin),
    )
    return {
      top,
      left,
      minWidth,
      maxWidth,
      maxHeight: clampedMaxH,
      placement,
    }
  }
  const rawBottom = Math.round(safeViewportH - triggerRect.top + gap)
  const maxBottom = Math.max(margin, safeViewportH - topInset - minComfortableH)
  const bottom = Math.max(margin, Math.min(rawBottom, maxBottom))
  const clampedMaxH = Math.min(
    maxHeight,
    Math.max(minComfortableH, safeViewportH - bottom - topInset),
  )
  return {
    bottom,
    left,
    minWidth,
    maxWidth,
    maxHeight: clampedMaxH,
    placement,
  }
}

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

export function UiSelect({
  id,
  value,
  options,
  placeholder,
  disabled = false,
  ariaLabel,
  className,
  fullWidth = false,
  size = 'md',
  align = 'left',
  onChange,
}: UiSelectProps) {
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState<number>(-1)
  const [menuPos, setMenuPos] = useState<UiSelectMenuPosition | null>(null)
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
    const groups: Array<{
      label: string | null
      items: Array<{ opt: UiSelectOption; flatIndex: number }>
    }> = []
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
    setMenuPos(
      computeUiSelectMenuPosition({
        triggerRect: rect,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        align,
        optionCount: options.length,
        topSafeInset: detectSelectTopSafeInset(8),
      }),
    )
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
    } else if (event.key === 'Home' && open) {
      event.preventDefault()
      const first = options.findIndex((o) => !o.disabled)
      if (first >= 0) setActiveIndex(first)
    } else if (event.key === 'End' && open) {
      event.preventDefault()
      for (let i = options.length - 1; i >= 0; i -= 1) {
        if (!options[i]?.disabled) {
          setActiveIndex(i)
          break
        }
      }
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
    'dui-ui-select',
    fullWidth ? 'dui-ui-select-full' : '',
    size === 'sm' ? 'dui-ui-select-sm' : '',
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
        className="dui-ui-select-trigger"
        data-open={open ? 'true' : undefined}
        data-placeholder={isPlaceholder ? 'true' : undefined}
        onClick={() => (open ? closeMenu(false) : openMenu())}
        onKeyDown={handleTriggerKeyDown}
      >
        <span className="dui-ui-select-value" title={displayText}>
          {displayText}
        </span>
        <ChevronDownIcon
          size={13}
          className={
            open
              ? 'dui-ui-select-chevron dui-ui-select-chevron-open'
              : 'dui-ui-select-chevron'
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
                  ? 'dui-root dui-ui-select-menu dui-ui-select-menu-portaled'
                  : 'dui-ui-select-menu'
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
                <div key={group.label ?? `ungrouped-${gIdx}`} className="dui-ui-select-group">
                  {group.label && (
                    <div className="dui-ui-select-group-label" role="presentation">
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
                        className="dui-ui-select-option"
                        onMouseEnter={() => {
                          if (!opt.disabled) setActiveIndex(flatIndex)
                        }}
                        onClick={() => handleSelectOption(opt)}
                      >
                        <span className="dui-ui-select-option-main">
                          <span className="dui-ui-select-option-label">{opt.label}</span>
                          {opt.description && (
                            <span className="dui-ui-select-option-desc">{opt.description}</span>
                          )}
                        </span>
                        <span className="dui-ui-select-option-check" aria-hidden="true">
                          {isSelected ? <CheckIcon size={13} /> : null}
                        </span>
                      </button>
                    )
                  })}
                </div>
              ))}
            </div>
          )
          if (portalTarget) {
            return createPortal(menuEl, portalTarget)
          }
          return menuEl
        })()}
    </div>
  )
}

export interface UiSwitchProps {
  id?: string
  checked: boolean
  disabled?: boolean
  ariaLabel: string
  label?: string
  className?: string
  onChange: (next: boolean) => void
}

export function UiSwitch({
  id,
  checked,
  disabled = false,
  ariaLabel,
  label,
  className,
  onChange,
}: UiSwitchProps) {
  const button = (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      className={label ? 'dui-ui-switch' : ['dui-ui-switch', className ?? ''].filter(Boolean).join(' ')}
      disabled={disabled}
      onClick={() => onChange(!checked)}
    >
      <span className="dui-ui-switch-thumb" aria-hidden="true" />
    </button>
  )

  if (!label) return button

  return (
    <label
      className={['dui-ui-switch-field', className ?? ''].filter(Boolean).join(' ')}
      data-disabled={disabled ? 'true' : undefined}
    >
      {button}
      <span className="dui-ui-switch-label">{label}</span>
    </label>
  )
}

export interface UiInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'className' | 'size' | 'prefix'> {
  className?: string
  inputClassName?: string
  inputRef?: React.Ref<HTMLInputElement>
  mono?: boolean
  size?: 'md' | 'sm'
  fullWidth?: boolean
  prefix?: React.ReactNode
  suffix?: React.ReactNode
}

export function UiInput({
  className,
  inputClassName,
  inputRef,
  mono = false,
  size = 'md',
  fullWidth = true,
  prefix,
  suffix,
  disabled,
  ...rest
}: UiInputProps) {
  const wrapClass = [
    'dui-ui-input-wrap',
    fullWidth ? 'dui-ui-input-wrap-full' : '',
    size === 'sm' ? 'dui-ui-input-wrap-sm' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  const fieldClass = ['dui-ui-input', mono ? 'dui-mono' : '', inputClassName ?? '']
    .filter(Boolean)
    .join(' ')

  return (
    <div className={wrapClass} data-disabled={disabled ? 'true' : undefined}>
      {prefix ? <span className="dui-ui-input-affix">{prefix}</span> : null}
      <input ref={inputRef} {...rest} disabled={disabled} className={fieldClass} />
      {suffix ? <span className="dui-ui-input-affix">{suffix}</span> : null}
    </div>
  )
}

export interface UiNumberInputProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    'type' | 'className' | 'size' | 'prefix'
  > {
  className?: string
  inputClassName?: string
  inputRef?: React.Ref<HTMLInputElement>
  size?: 'md' | 'sm'
  fullWidth?: boolean
  unit?: string
  onValueChange?: (value: number | null) => void
}

export function UiNumberInput({
  className,
  inputClassName,
  inputRef,
  size = 'md',
  fullWidth = false,
  unit,
  disabled,
  onChange,
  onValueChange,
  ...rest
}: UiNumberInputProps) {
  const wrapClass = [
    'dui-ui-input-wrap',
    'dui-ui-number-wrap',
    fullWidth ? 'dui-ui-input-wrap-full' : '',
    size === 'sm' ? 'dui-ui-input-wrap-sm' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  const fieldClass = ['dui-ui-input', 'dui-ui-number-input', 'dui-num', inputClassName ?? '']
    .filter(Boolean)
    .join(' ')

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(event)
    if (onValueChange) {
      const raw = event.target.value.trim()
      if (!raw) {
        onValueChange(null)
      } else {
        const parsed = Number(raw)
        onValueChange(Number.isFinite(parsed) ? parsed : null)
      }
    }
  }

  return (
    <div className={wrapClass} data-disabled={disabled ? 'true' : undefined}>
      <input
        ref={inputRef}
        {...rest}
        type="number"
        disabled={disabled}
        onChange={handleChange}
        className={fieldClass}
      />
      {unit ? <span className="dui-ui-input-affix dui-ui-number-unit">{unit}</span> : null}
    </div>
  )
}
