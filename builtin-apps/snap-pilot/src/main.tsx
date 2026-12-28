/**
 * 智能截图 (`snap-pilot`) — Fallback Direct Window Entry (`ui/index.html` -> `ui/dist/main.{js,css}`)
 * Renders the exact same lightweight Snipaste/CleanShot overlay if opened directly.
 */
import '@deepseek-ai/dsh-app-ui/styles.css'
import React from 'react'
import { createRoot } from 'react-dom/client'
import { initGenuiAssetBase } from './components/GenuiVisualBlock.tsx'
import { SnapPilotApp, syncSnapPilotTheme } from './SnapPilotApp.tsx'

syncSnapPilotTheme()
initGenuiAssetBase()
const mountEl = document.getElementById('root')
if (mountEl) {
  createRoot(mountEl).render(<SnapPilotApp />)
}
