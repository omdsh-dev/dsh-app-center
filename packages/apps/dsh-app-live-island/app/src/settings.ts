/**
 * Settings & theme synchronization for 执行悬浮窗 (`live-island`).
 * Persists `autoCollapseMs`, `filter`, `selectedModel`, and `selectedWorkspace`.
 */
import type { DuiModelSelection } from '@deepseek-ai/dsh-app-ui'
import { clampAutoCollapseMs, DEFAULT_AUTO_COLLAPSE_MS } from './island-state'
import type { LiveIslandSettings, SessionFilter } from './types'

export const SETTINGS_STORAGE_KEY = 'liveIsland.settings.v1'

const DEFAULT_SETTINGS: LiveIslandSettings = {
  autoCollapseMs: DEFAULT_AUTO_COLLAPSE_MS,
  filter: 'active',
  selectedModel: null,
  selectedWorkspace: null,
}

function isValidFilter(val: unknown): val is SessionFilter {
  return val === 'active' || val === 'visible' || val === 'all'
}

function normalizeModel(raw: unknown): DuiModelSelection | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null
  const rec = raw as Record<string, unknown>
  const provider = typeof rec.provider === 'string' ? rec.provider.trim() : ''
  const model = typeof rec.model === 'string' ? rec.model.trim() : ''
  if (!provider || !model) return null
  const reasoningEffort =
    typeof rec.reasoningEffort === 'string' && rec.reasoningEffort.trim()
      ? rec.reasoningEffort.trim()
      : undefined
  return { provider, model, ...(reasoningEffort ? { reasoningEffort } : {}) }
}

function normalizeWorkspace(raw: unknown): string | null {
  if (typeof raw !== 'string') return null
  const clean = raw.trim().replace(/[\\/]+$/, '')
  return clean || null
}

export function loadSettings(): LiveIslandSettings {
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY)
    if (!raw) return { ...DEFAULT_SETTINGS }
    const parsed = JSON.parse(raw) as Record<string, unknown>
    return {
      autoCollapseMs: clampAutoCollapseMs(Number(parsed.autoCollapseMs ?? DEFAULT_AUTO_COLLAPSE_MS)),
      filter: isValidFilter(parsed.filter) ? parsed.filter : DEFAULT_SETTINGS.filter,
      selectedModel: normalizeModel(parsed.selectedModel),
      selectedWorkspace: normalizeWorkspace(parsed.selectedWorkspace),
    }
  } catch {
    return { ...DEFAULT_SETTINGS }
  }
}

export function saveSettings(patch: Partial<LiveIslandSettings>): LiveIslandSettings {
  const current = loadSettings()
  const next: LiveIslandSettings = {
    autoCollapseMs:
      patch.autoCollapseMs !== undefined
        ? clampAutoCollapseMs(patch.autoCollapseMs)
        : current.autoCollapseMs,
    filter: patch.filter !== undefined && isValidFilter(patch.filter) ? patch.filter : current.filter,
    selectedModel:
      patch.selectedModel !== undefined ? normalizeModel(patch.selectedModel) : current.selectedModel,
    selectedWorkspace:
      patch.selectedWorkspace !== undefined
        ? normalizeWorkspace(patch.selectedWorkspace)
        : current.selectedWorkspace,
  }
  try {
    window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(next))
  } catch {
    // ignore quota / private mode
  }
  return next
}

export function applyWindowTheme(theme: 'light' | 'dark'): void {
  document.documentElement.dataset.theme = theme
  document.documentElement.dataset.dshTheme = theme
  document.documentElement.style.colorScheme = theme
  try {
    window.dshFloating?.setTheme?.(theme)
  } catch {
    // ignore
  }
}

export function initThemeSync(): () => void {
  const cleanups: Array<() => void> = []
  try {
    const qTheme = new URLSearchParams(window.location.search).get('theme')
    if (qTheme === 'dark' || qTheme === 'light') {
      applyWindowTheme(qTheme)
    } else if (typeof window.matchMedia === 'function') {
      const mql = window.matchMedia('(prefers-color-scheme: dark)')
      applyWindowTheme(mql.matches ? 'dark' : 'light')
      const onChange = (ev: MediaQueryListEvent) => {
        if (!new URLSearchParams(window.location.search).get('theme')) {
          applyWindowTheme(ev.matches ? 'dark' : 'light')
        }
      }
      mql.addEventListener?.('change', onChange)
      cleanups.push(() => mql.removeEventListener?.('change', onChange))
    }
  } catch {
    // ignore
  }

  const onMessage = (ev: MessageEvent) => {
    const data = ev.data as { type?: string; theme?: string } | null
    if (data && data.type === 'dsh-theme' && (data.theme === 'dark' || data.theme === 'light')) {
      applyWindowTheme(data.theme)
    }
  }
  window.addEventListener('message', onMessage)
  cleanups.push(() => window.removeEventListener('message', onMessage))

  return () => {
    for (const fn of cleanups) fn()
  }
}
