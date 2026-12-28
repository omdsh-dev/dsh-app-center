/**
 * DSH App Starter — Floating Capsule entrypoint (strict TypeScript).
 *
 * Floating anti-double-border & dismissal rules:
 *  - Helper's native `FloatingContainerView` already draws the 10px rounded shadow shell.
 *  - Inner root fills `100% × 100%` with `border-radius: 10px; border: 0; box-shadow: none`.
 *  - Always provides an explicit `×` close button and `Esc` keyboard dismissal.
 */

function syncTheme(): void {
  const root = document.documentElement
  try {
    const qTheme = new URLSearchParams(window.location.search).get('theme')
    if (qTheme === 'light' || qTheme === 'dark') {
      root.dataset.theme = qTheme
      root.style.colorScheme = qTheme
    }
  } catch {
    // ignore
  }
  window.addEventListener('message', (ev: MessageEvent) => {
    const data = ev.data as { type?: string; theme?: string } | null
    if (data?.type === 'dsh-theme' && (data.theme === 'light' || data.theme === 'dark')) {
      root.dataset.theme = data.theme
      root.style.colorScheme = data.theme
    }
  })
}

function dismissFloating(): void {
  if (window.dshFloating?.close) {
    window.dshFloating.close()
    return
  }
  void window.DSHApp?.floating?.hide?.().catch(() => {})
}

syncTheme()

window.addEventListener('keydown', (e: KeyboardEvent) => {
  if (e.key === 'Escape') {
    e.preventDefault()
    dismissFloating()
  }
})

document.getElementById('btn-close')?.addEventListener('click', () => {
  dismissFloating()
})

document.getElementById('btn-main')?.addEventListener('click', () => {
  void window.DSHApp?.window?.show?.().then(() => window.DSHApp?.window?.focus?.()).catch(() => {})
})

export {}
