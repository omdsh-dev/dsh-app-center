/**
 * Minimal fallback entry (`ui/index.html` -> `ui/dist/main.{js,css}`).
 * `live-island` is a floating-only app (`displayMode: "floating"`, `hasMainView: false`)
 * whose sole primary UI is `ui/floating.html`; if `ui/index.html` is ever opened directly,
 * it cleanly mounts the same `FloatingIslandApp`.
 */
import '@deepseek-ai/dsh-app-ui/styles.css'
import React from 'react'
import { createRoot } from 'react-dom/client'
import { FloatingIslandApp } from './floating'
import { initThemeSync } from './settings'

initThemeSync()
const mountEl = document.getElementById('root')
if (mountEl) {
  createRoot(mountEl).render(<FloatingIslandApp />)
}
