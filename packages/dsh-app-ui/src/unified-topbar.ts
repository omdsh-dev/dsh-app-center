/**
 * Shared Unified 44px Topbar & Embedded Shell Handshake (`unified-topbar.ts`).
 *
 * Synchronizes BOTH:
 *   1. DSH Sidebar Embedded Unified Mode (`?embedded=1&unifiedTopbar=1&topbarHeight=44&hostRightInset=<px>`
 *      + live `postMessage({ type: 'dsh-embedded', ... })` + `{ type: 'dsh-topbar-ready', height: 44 }`),
 *   2. Standalone macOS `.app` Native Shell (`dshNative.meta.titleBarStyle === 'hiddenInset'`).
 *
 * Sets CSS custom properties on `document.documentElement`:
 *   - `--dsh-topbar-height` (default `44px`)
 *   - `--dsh-host-right-inset` (`0px` in standalone, exact measured host cluster width in unified embedded)
 * And data attributes:
 *   - `data-dsh-embedded="1"`
 *   - `data-dsh-unified-topbar="1"`
 *   - `data-shell="embedded" | "hiddenInset"`
 *   - `data-quick-edit="1" | "0"` (standalone native shell only)
 */

export interface UnifiedTopbarState {
  embedded: boolean
  unifiedTopbar: boolean
  topbarHeight: number
  hostLeftInset: number
  hostRightInset: number
  isNativeShell: boolean
}

export interface InitUnifiedTopbarOptions {
  /** Target topbar height in px (default 44). */
  height?: number
  /** Optional callback invoked whenever the host updates inset/mode via postMessage. */
  onChange?: (state: UnifiedTopbarState) => void
  /** Optional callback invoked whenever DSH posts a theme update. */
  onTheme?: (theme: 'light' | 'dark') => void
}

function parseNonNegNumber(raw: unknown, fallback: number): number {
  if (typeof raw === 'number' && Number.isFinite(raw) && raw >= 0) return Math.round(raw)
  if (typeof raw === 'string' && raw.trim() !== '') {
    const parsed = Number(raw)
    if (Number.isFinite(parsed) && parsed >= 0) return Math.round(parsed)
  }
  return fallback
}

export function readUnifiedTopbarState(defaultHeight = 44): UnifiedTopbarState {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return {
      embedded: false,
      unifiedTopbar: false,
      topbarHeight: defaultHeight,
      hostLeftInset: 0,
      hostRightInset: 0,
      isNativeShell: false,
    }
  }

  const root = document.documentElement
  const win = window as unknown as {
    __DSH_APP_EMBED__?: unknown
    dshNative?: {
      meta?: {
        isNativeShell?: boolean
        titleBarStyle?: string
        quickEditEnabled?: boolean
        titleBarHeight?: number
      }
    }
  }

  let params: URLSearchParams | null = null
  try {
    params = new URLSearchParams(window.location.search)
  } catch {
    params = null
  }

  const embedded = Boolean(
    root.dataset.dshEmbedded === '1' ||
      win.__DSH_APP_EMBED__ ||
      params?.get('embedded') === '1' ||
      window.self !== window.top,
  )

  const unifiedParam = params?.get('unifiedTopbar')
  const unifiedTopbar = embedded && (
    root.dataset.dshUnifiedTopbar === '1' ||
    unifiedParam === '1' ||
    unifiedParam === 'true'
  )

  const nativeMeta = win.dshNative?.meta
  const isNativeShell = Boolean(
    !embedded && (nativeMeta?.isNativeShell || nativeMeta?.titleBarStyle === 'hiddenInset'),
  )

  const rawHeight = unifiedTopbar
    ? parseNonNegNumber(params?.get('topbarHeight'), defaultHeight)
    : isNativeShell
      ? Math.max(defaultHeight, parseNonNegNumber(nativeMeta?.titleBarHeight, defaultHeight))
      : defaultHeight

  const topbarHeight = Math.max(36, rawHeight || defaultHeight)
  const hostLeftInset = unifiedTopbar
    ? parseNonNegNumber(params?.get('hostLeftInset'), 0)
    : 0
  const hostRightInset = unifiedTopbar
    ? parseNonNegNumber(params?.get('hostRightInset'), 76)
    : 0

  return {
    embedded,
    unifiedTopbar,
    topbarHeight,
    hostLeftInset,
    hostRightInset,
    isNativeShell,
  }
}

export function applyUnifiedTopbarState(state: UnifiedTopbarState): void {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  const win = window as unknown as {
    dshNative?: { meta?: { titleBarStyle?: string; quickEditEnabled?: boolean } }
  }

  if (state.embedded) {
    root.dataset.dshEmbedded = '1'
    root.dataset.shell = 'embedded'
    delete root.dataset.quickEdit
    if (state.unifiedTopbar) {
      root.dataset.dshUnifiedTopbar = '1'
    } else {
      delete root.dataset.dshUnifiedTopbar
    }
  } else {
    delete root.dataset.dshEmbedded
    delete root.dataset.dshUnifiedTopbar
    if (state.isNativeShell) {
      root.dataset.shell = win.dshNative?.meta?.titleBarStyle || 'hiddenInset'
      root.dataset.quickEdit = win.dshNative?.meta?.quickEditEnabled === false ? '0' : '1'
    }
  }

  root.style.setProperty('--dsh-topbar-height', `${state.topbarHeight}px`)
  root.style.setProperty('--dsh-titlebar-height', `${state.topbarHeight}px`)
  root.style.setProperty('--dsh-host-left-inset', `${state.unifiedTopbar ? state.hostLeftInset : 0}px`)
  root.style.setProperty('--dsh-host-right-inset', `${state.unifiedTopbar ? state.hostRightInset : 0}px`)
  if (state.unifiedTopbar) {
    root.style.setProperty('--dsh-safe-top-left', `${state.hostLeftInset}px`)
  }
}

export function initUnifiedTopbar(options: InitUnifiedTopbarOptions = {}): UnifiedTopbarState {
  const defaultHeight = options.height ?? 44
  let current = readUnifiedTopbarState(defaultHeight)
  applyUnifiedTopbarState(current)

  if (typeof window !== 'undefined') {
    const applyTheme = (theme: 'light' | 'dark') => {
      document.documentElement.dataset.theme = theme
      document.documentElement.style.colorScheme = theme
      options.onTheme?.(theme)
    }

    try {
      const qTheme = new URLSearchParams(window.location.search).get('theme')
      if (qTheme === 'light' || qTheme === 'dark') {
        applyTheme(qTheme)
      }
    } catch {
      // ignore
    }

    window.addEventListener('message', (ev: MessageEvent) => {
      const data = ev.data as {
        type?: string
        theme?: string
        embedded?: boolean
        unifiedTopbar?: boolean
        topbarHeight?: number
        hostLeftInset?: number
        hostRightInset?: number
      } | null
      if (!data || typeof data !== 'object') return

      if (data.type === 'dsh-theme' && (data.theme === 'light' || data.theme === 'dark')) {
        applyTheme(data.theme)
        return
      }

      if (data.type === 'dsh-embedded') {
        const nextEmbedded = data.embedded !== false
        const nextUnified =
          typeof data.unifiedTopbar === 'boolean'
            ? nextEmbedded && data.unifiedTopbar
            : current.unifiedTopbar
        const nextHeight = Math.max(
          36,
          parseNonNegNumber(data.topbarHeight, current.topbarHeight || defaultHeight),
        )
        const nextLeftInset = nextUnified
          ? parseNonNegNumber(data.hostLeftInset, current.hostLeftInset)
          : 0
        const nextRightInset = nextUnified
          ? parseNonNegNumber(
              data.hostRightInset,
              current.hostRightInset > 0 ? current.hostRightInset : 76,
            )
          : 0

        current = {
          ...current,
          embedded: nextEmbedded,
          unifiedTopbar: nextUnified,
          topbarHeight: nextHeight,
          hostLeftInset: nextLeftInset,
          hostRightInset: nextRightInset,
          isNativeShell: nextEmbedded ? false : current.isNativeShell,
        }
        applyUnifiedTopbarState(current)
        options.onChange?.(current)
      }
    })

    // Notify host EmbeddedAppView that this app supports the True Single Unified 44px Topbar
    if (window.self !== window.top) {
      try {
        window.parent.postMessage({ type: 'dsh-topbar-ready', height: defaultHeight }, '*')
      } catch {
        // ignore cross-origin transient failures
      }
    }
  }

  return current
}
