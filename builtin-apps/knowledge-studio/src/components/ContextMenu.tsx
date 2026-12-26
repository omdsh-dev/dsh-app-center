/**
 * Clean, Accessible, Viewport-Clamped Context Menu (`ContextMenu.tsx`).
 *
 * Aligned strictly with `/uiux-design`:
 *   - Uses `--sj-*` tokens exclusively (zero hardcoded hex, zero left colored stripes).
 *   - Viewport-clamped via `useLayoutEffect` so menus never overflow screen edges.
 *   - Closes smoothly on `Escape`, outside pointer-down, window blur, or scroll.
 *   - Supports keyboard navigation (`ArrowDown` / `ArrowUp` / `Enter` / `Escape`).
 */
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

export type ContextMenuEntry =
  | {
      type?: 'item'
      id: string
      label: string
      icon?: React.ReactNode
      shortcut?: string
      danger?: boolean
      disabled?: boolean
      onSelect: () => void
    }
  | {
      type: 'separator'
      id: string
    }

export interface ContextMenuProps {
  open: boolean
  x: number
  y: number
  entries: ContextMenuEntry[]
  ariaLabel?: string
  onClose: () => void
}

export function ContextMenu({
  open,
  x,
  y,
  entries,
  ariaLabel = '快捷菜单',
  onClose,
}: ContextMenuProps) {
  const menuRef = useRef<HTMLDivElement | null>(null)
  const [pos, setPos] = useState<{ left: number; top: number }>({ left: x, top: y })
  const [activeIdx, setActiveIdx] = useState<number>(-1)

  const selectableItems = entries.filter(
    (entry): entry is Extract<ContextMenuEntry, { type?: 'item' }> =>
      entry.type !== 'separator' && !entry.disabled,
  )

  useEffect(() => {
    if (!open) return
    setPos({ left: x, top: y })
    setActiveIdx(-1)
  }, [open, x, y])

  useLayoutEffect(() => {
    if (!open || !menuRef.current) return
    const rect = menuRef.current.getBoundingClientRect()
    const pad = 8
    const vw = window.innerWidth
    const vh = window.innerHeight
    let nextLeft = x
    let nextTop = y
    if (nextLeft + rect.width + pad > vw) {
      nextLeft = Math.max(pad, vw - rect.width - pad)
    }
    if (nextTop + rect.height + pad > vh) {
      nextTop = Math.max(pad, vh - rect.height - pad)
    }
    nextLeft = Math.max(pad, nextLeft)
    nextTop = Math.max(pad, nextTop)
    setPos({ left: nextLeft, top: nextTop })
  }, [open, x, y, entries.length])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: MouseEvent) => {
      if (menuRef.current && menuRef.current.contains(e.target as Node)) return
      onClose()
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        onClose()
        return
      }
      if (selectableItems.length === 0) return
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIdx((prev) => (prev + 1) % selectableItems.length)
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIdx((prev) => (prev <= 0 ? selectableItems.length - 1 : prev - 1))
      } else if (e.key === 'Enter' && activeIdx >= 0 && activeIdx < selectableItems.length) {
        e.preventDefault()
        const target = selectableItems[activeIdx]
        onClose()
        target.onSelect()
      }
    }
    const onWindowBlur = () => onClose()
    const onScroll = (e: Event) => {
      if (menuRef.current && e.target instanceof Node && menuRef.current.contains(e.target)) return
      onClose()
    }

    document.addEventListener('mousedown', onPointerDown, true)
    document.addEventListener('keydown', onKeyDown, true)
    window.addEventListener('blur', onWindowBlur)
    window.addEventListener('scroll', onScroll, true)
    return () => {
      document.removeEventListener('mousedown', onPointerDown, true)
      document.removeEventListener('keydown', onKeyDown, true)
      window.removeEventListener('blur', onWindowBlur)
      window.removeEventListener('scroll', onScroll, true)
    }
  }, [open, onClose, selectableItems, activeIdx])

  if (!open || entries.length === 0 || typeof document === 'undefined') return null

  let selectableCounter = -1

  return createPortal(
    <div
      ref={menuRef}
      className="sj-ctx-menu"
      role="menu"
      aria-label={ariaLabel}
      style={{ left: `${pos.left}px`, top: `${pos.top}px` }}
      onContextMenu={(e) => e.preventDefault()}
    >
      {entries.map((entry) => {
        if (entry.type === 'separator') {
          return <div key={entry.id} className="sj-ctx-menu-sep" role="separator" />
        }
        const myIdx = entry.disabled ? -1 : ++selectableCounter
        const isActive = myIdx >= 0 && myIdx === activeIdx
        return (
          <button
            key={entry.id}
            type="button"
            role="menuitem"
            disabled={entry.disabled}
            className={[
              'sj-ctx-menu-item',
              entry.danger ? 'is-danger' : '',
              isActive ? 'is-active' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            onMouseEnter={() => {
              if (myIdx >= 0) setActiveIdx(myIdx)
            }}
            onClick={(e) => {
              e.stopPropagation()
              if (entry.disabled) return
              onClose()
              entry.onSelect()
            }}
          >
            {entry.icon && (
              <span className="sj-ctx-menu-icon" aria-hidden="true">
                {entry.icon}
              </span>
            )}
            <span className="sj-ctx-menu-label">{entry.label}</span>
            {entry.shortcut && <span className="sj-ctx-menu-shortcut">{entry.shortcut}</span>}
          </button>
        )
      })}
    </div>,
    document.body,
  )
}
