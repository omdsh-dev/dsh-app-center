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
import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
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
  maxHeight: number
  placement: 'below' | 'above'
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
    const viewportW = window.innerWidth
    const viewportH = window.innerHeight
    const margin = 8
    const gap = 4
    const spaceBelow = viewportH - rect.bottom - margin - gap
    const spaceAbove = rect.top - margin - gap
    const preferredMax = 248
    const placement: 'below' | 'above' =
      spaceBelow < 160 && spaceAbove > spaceBelow ? 'above' : 'below'
    const availHeight = placement === 'below' ? spaceBelow : spaceAbove
    const maxHeight = Math.max(110, Math.min(preferredMax, Math.floor(availHeight)))
    const minWidth = Math.max(Math.round(rect.width), 160)
    const maxMenuW = Math.min(340, viewportW - margin * 2)
    let left = align === 'right' ? rect.right - Math.min(minWidth, maxMenuW) : rect.left
    left = Math.max(margin, Math.min(left, viewportW - minWidth - margin))

    if (placement === 'below') {
      setMenuPos({
        top: Math.round(rect.bottom + gap),
        left: Math.round(left),
        minWidth: Math.min(minWidth, maxMenuW),
        maxHeight,
        placement,
      })
    } else {
      setMenuPos({
        bottom: Math.round(viewportH - rect.top + gap),
        left: Math.round(left),
        minWidth: Math.min(minWidth, maxMenuW),
        maxHeight,
        placement,
      })
    }
  }, [align])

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

  // Outside click, Escape, and viewport reposition
  useEffect(() => {
    if (!open) return undefined
    computePosition()

    const onPointerDown = (event: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        closeMenu(false)
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        closeMenu(true)
      }
    }
    const onScrollOrResize = (event: Event) => {
      if (listRef.current && event.target instanceof Node && listRef.current.contains(event.target)) {
        return
      }
      computePosition()
    }

    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown, true)
    window.addEventListener('resize', onScrollOrResize)
    window.addEventListener('scroll', onScrollOrResize, true)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown, true)
      window.removeEventListener('resize', onScrollOrResize)
      window.removeEventListener('scroll', onScrollOrResize, true)
    }
  }, [open, computePosition, closeMenu])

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

      {open && menuPos && (
        <div
          ref={listRef}
          id={listboxId}
          role="listbox"
          aria-label={ariaLabel}
          className="dsh-app-center-ui-select-menu"
          data-placement={menuPos.placement}
          style={{
            top: menuPos.top !== undefined ? `${menuPos.top}px` : undefined,
            bottom: menuPos.bottom !== undefined ? `${menuPos.bottom}px` : undefined,
            left: `${menuPos.left}px`,
            minWidth: `${menuPos.minWidth}px`,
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
      )}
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
