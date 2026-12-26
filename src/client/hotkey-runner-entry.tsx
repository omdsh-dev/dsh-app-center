/**
 * Standalone entry for the Unified Spotlight Floating Runner (`hotkey-runner.js`).
 *
 * Served by Host CapabilityBridge at `/v1/ui/hotkey-runner` + `/v1/ui/hotkey-runner.js`
 * inside `DSH App Center Helper.app`'s focusable Spotlight WKWebView panel.
 */
import React from 'react'
import { createRoot } from 'react-dom/client'
import { HotkeyRunnerOverlay, type HotkeyRunnerBootConfig } from './HotkeyRunnerOverlay'
import { HOTKEY_RUNNER_CSS } from './hotkey-runner-styles'

declare global {
  interface Window {
    __DSH_HOTKEY_RUNNER_CONFIG__?: HotkeyRunnerBootConfig
  }
}

function resolveBootConfig(): HotkeyRunnerBootConfig | null {
  const injected = window.__DSH_HOTKEY_RUNNER_CONFIG__
  const params = new URLSearchParams(window.location.search)
  const runId = (injected?.runId || params.get('runId') || '').trim()
  if (!runId) return null
  const token = (injected?.token || params.get('token') || '').trim()
  const httpUrl = (injected?.httpUrl || window.location.origin).replace(/\/+$/, '')
  const theme = injected?.theme || params.get('theme') || undefined
  const lang = injected?.lang || params.get('lang') || undefined
  return { runId, token, httpUrl, theme, lang }
}

function injectStyles() {
  const existing = document.getElementById('dsh-hotkey-runner-styles')
  if (existing) return
  const styleEl = document.createElement('style')
  styleEl.id = 'dsh-hotkey-runner-styles'
  styleEl.textContent = HOTKEY_RUNNER_CSS
  document.head.appendChild(styleEl)
}

const rootEl = document.getElementById('root')
const bootConfig = resolveBootConfig()

if (rootEl && bootConfig) {
  injectStyles()
  createRoot(rootEl).render(<HotkeyRunnerOverlay config={bootConfig} />)
}
