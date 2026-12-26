/**
 * Unified Floating Toast Viewport (`Toast.tsx`):
 * - Renders inside `.dsh-app-center-page` (ZERO `document.body` portals!)
 * - Bottom-center floating capsule (macOS / Linear style) so status & error
 *   notifications NEVER shift page layout or cover topbar/section headers.
 * - Per-toast auto-dismiss (`3200ms` status / `5500ms` error) with pause-on-hover,
 *   manual `×` dismiss, deduplication, and max-3 stack cap.
 */
import React, { useCallback, useEffect, useState } from 'react'
import { CheckIcon, CloseIcon, ShieldAlertIcon } from './icons'

export interface ToastItem {
  id: string
  kind: 'status' | 'error'
  text: string
  createdAt: number
}

export const TOAST_MAX_VISIBLE = 3
export const TOAST_STATUS_DURATION_MS = 3200
export const TOAST_ERROR_DURATION_MS = 5500

export function makeToastId(): string {
  return `toast_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`
}

/**
 * Pure list helper shared by both `store.ts` and `useLocalToasts()`:
 * deduplicates identical `(kind, text)` by refreshing `createdAt` and caps stack to 3.
 */
export function enqueueToastItem(
  current: readonly ToastItem[],
  kind: 'status' | 'error',
  rawText: string,
): ToastItem[] {
  const text = rawText.trim()
  if (!text) return [...current]
  const now = Date.now()
  const existingIdx = current.findIndex((item) => item.kind === kind && item.text === text)
  if (existingIdx >= 0) {
    const existing = current[existingIdx]
    const next = current.filter((_, idx) => idx !== existingIdx)
    next.push({ ...existing, createdAt: now })
    return next.slice(-TOAST_MAX_VISIBLE)
  }
  const next = [
    ...current,
    {
      id: makeToastId(),
      kind,
      text,
      createdAt: now,
    },
  ]
  return next.slice(-TOAST_MAX_VISIBLE)
}

/** Local toast hook for standalone views (e.g. `EmbeddedAppView`) outside `AppCenterPage`. */
export function useLocalToasts() {
  const [toasts, setToasts] = useState<ToastItem[]>([])

  const pushToast = useCallback((kind: 'status' | 'error', text: string) => {
    setToasts((prev) => enqueueToastItem(prev, kind, text))
  }, [])

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id))
  }, [])

  return { toasts, pushToast, dismissToast }
}

function ToastCard({
  toast,
  onDismiss,
  closeLabel,
}: {
  toast: ToastItem
  onDismiss: (id: string) => void
  closeLabel: string
}) {
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const duration =
      toast.kind === 'error' ? TOAST_ERROR_DURATION_MS : TOAST_STATUS_DURATION_MS
    const timer = window.setTimeout(() => {
      onDismiss(toast.id)
    }, duration)
    return () => window.clearTimeout(timer)
  }, [toast.id, toast.kind, toast.createdAt, paused, onDismiss])

  return (
    <div
      className="dsh-app-center-toast"
      data-kind={toast.kind}
      role={toast.kind === 'error' ? 'alert' : 'status'}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <span
        className="dsh-app-center-toast-icon"
        data-kind={toast.kind}
        aria-hidden="true"
      >
        {toast.kind === 'error' ? <ShieldAlertIcon size={13} /> : <CheckIcon size={12} />}
      </span>
      <span className="dsh-app-center-toast-text">{toast.text}</span>
      <button
        type="button"
        className="dsh-app-center-toast-close"
        aria-label={closeLabel}
        title={closeLabel}
        onClick={() => onDismiss(toast.id)}
      >
        <CloseIcon size={12} />
      </button>
    </div>
  )
}

export interface ToastViewportProps {
  toasts: readonly ToastItem[]
  onDismiss: (id: string) => void
  closeLabel?: string
}

export function ToastViewport({
  toasts,
  onDismiss,
  closeLabel = 'Close',
}: ToastViewportProps) {
  if (toasts.length === 0) return null
  return (
    <div
      className="dsh-app-center-toast-viewport"
      aria-live="polite"
      aria-relevant="additions text"
    >
      {toasts.map((toast) => (
        <ToastCard
          key={toast.id}
          toast={toast}
          onDismiss={onDismiss}
          closeLabel={closeLabel}
        />
      ))}
    </div>
  )
}
