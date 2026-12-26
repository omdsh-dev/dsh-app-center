/**
 * Unified Floating Toast Viewport (`Toast.tsx`):
 * - Renders inside `.dsh-app-center-page` (ZERO `document.body` portals!)
 * - Bottom-center floating capsule (macOS / Linear style) so status & error
 *   notifications NEVER shift page layout or cover topbar/section headers.
 * - Per-toast auto-dismiss (`3200ms` status / `5500ms` error) with pause-on-hover,
 *   manual `×` dismiss, deduplication, and max-3 stack cap.
 */
import React from 'react';
export interface ToastItem {
    id: string;
    kind: 'status' | 'error';
    text: string;
    createdAt: number;
}
export declare const TOAST_MAX_VISIBLE = 3;
export declare const TOAST_STATUS_DURATION_MS = 3200;
export declare const TOAST_ERROR_DURATION_MS = 5500;
export declare function makeToastId(): string;
/**
 * Pure list helper shared by both `store.ts` and `useLocalToasts()`:
 * deduplicates identical `(kind, text)` by refreshing `createdAt` and caps stack to 3.
 */
export declare function enqueueToastItem(current: readonly ToastItem[], kind: 'status' | 'error', rawText: string): ToastItem[];
/** Local toast hook for standalone views (e.g. `EmbeddedAppView`) outside `AppCenterPage`. */
export declare function useLocalToasts(): {
    toasts: ToastItem[];
    pushToast: (kind: "status" | "error", text: string) => void;
    dismissToast: (id: string) => void;
};
export interface ToastViewportProps {
    toasts: readonly ToastItem[];
    onDismiss: (id: string) => void;
    closeLabel?: string;
}
export declare function ToastViewport({ toasts, onDismiss, closeLabel, }: ToastViewportProps): React.JSX.Element | null;
