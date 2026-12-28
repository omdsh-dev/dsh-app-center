/**
 * 智能截图 (`snap-pilot`) — Primary Floating Overlay Entry (`ui/floating.html` -> `ui/dist/floating.{js,css}`)
 */
import '@deepseek-ai/dsh-app-ui/styles.css'
import React from 'react'
import { createRoot } from 'react-dom/client'
import { initGenuiAssetBase } from './components/GenuiVisualBlock.tsx'
import { SnapPilotApp, syncSnapPilotTheme } from './SnapPilotApp.tsx'

syncSnapPilotTheme()
initGenuiAssetBase()
const mountEl = document.getElementById('floating-root')
if (mountEl) {
  createRoot(mountEl).render(<SnapPilotApp />)
}
