/**
 * DSH App Starter — Main View entrypoint (strict TypeScript).
 *
 * Key platform conventions baked in:
 *  - Unified single 44px topbar honoring `--dsh-host-right-inset` (DSH sidebar embedded)
 *    and `--dsh-safe-top-left` / `--dsh-safe-top-right` (standalone `hiddenInset` window).
 *  - Clean storage split: namespaced `<appId>.*` localStorage for UI preferences ONLY,
 *    and versioned JSON under `<appDir>/data/app-state.json` via `DSHApp.system` for durable
 *    user data (React apps should use `createVersionedAppStore` + `scopedStorageKey` from
 *    `@deepseek-ai/dsh-app-ui`).
 *  - Declarative `settings` loaded via `DSHApp.settings.get()` + live `onChange`.
 *  - Strict two-tier AI split: `DSHApp.llm.complete/stream` for stateless transforms,
 *    hidden-tag `DSHApp.agent.*` (`preset: 'standard'` for routine Q&A, `'ptc'` only when
 *    tools/code are needed) for multi-turn chat, plus `DSHApp.ocr`, `DSHApp.search`,
 *    `DSHApp.stt.*AutoListen`, and `DSHApp.dsh`.
 */

interface PersistedEntry {
  id: string
  prompt: string
  reply: string
  createdAt: string
}

interface PersistedAppState {
  entries: PersistedEntry[]
}

interface VersionedEnvelope<T> {
  schemaVersion: number
  updatedAt: string
  data: T
}

interface AppSettings {
  workspaceDir: string
  replyStyle: 'concise' | 'detailed'
  autoSave: boolean
}

const DATA_SCHEMA_VERSION = 1
const DATA_FILE_PATH = 'data/app-state.json'

let appId = window.__DSH_APP_EMBED__?.appId || window.dshNative?.meta?.appId || 'my-app'
let activeSessionId: string | null = null
let busy = false
let writeQueue: Promise<void> = Promise.resolve()
let appState: PersistedAppState = { entries: [] }
let settings: AppSettings = {
  workspaceDir: '',
  replyStyle: 'concise',
  autoSave: true,
}

function uiPrefKey(key: string): string {
  return `${appId}.${key}`
}

function initUnifiedTopbar(): void {
  const root = document.documentElement
  const params = new URLSearchParams(window.location.search)
  const embedded = Boolean(
    root.dataset.dshEmbedded === '1' ||
      window.__DSH_APP_EMBED__ ||
      params.get('embedded') === '1' ||
      window.self !== window.top,
  )
  const unified = embedded && (root.dataset.dshUnifiedTopbar === '1' || params.get('unifiedTopbar') === '1')
  const height = Math.max(36, Number(params.get('topbarHeight') || 44) || 44)
  const inset = unified ? Math.max(0, Number(params.get('hostRightInset') || 156) || 156) : 0
  const isNativeShell = Boolean(
    !embedded && (window.dshNative?.meta?.isNativeShell || window.dshNative?.meta?.titleBarStyle === 'hiddenInset'),
  )

  const applyTheme = (theme: 'light' | 'dark'): void => {
    root.dataset.theme = theme
    root.style.colorScheme = theme
  }

  const qTheme = params.get('theme')
  if (qTheme === 'light' || qTheme === 'dark') {
    applyTheme(qTheme)
  }

  if (embedded) {
    root.dataset.dshEmbedded = '1'
    root.dataset.shell = 'embedded'
    delete root.dataset.quickEdit
    if (unified) root.dataset.dshUnifiedTopbar = '1'
  } else if (isNativeShell) {
    root.dataset.shell = window.dshNative?.meta?.titleBarStyle || 'hiddenInset'
    root.dataset.quickEdit = window.dshNative?.meta?.quickEditEnabled === false ? '0' : '1'
  }

  root.style.setProperty('--dsh-topbar-height', `${height}px`)
  root.style.setProperty('--dsh-host-right-inset', `${inset}px`)

  window.addEventListener('message', (ev: MessageEvent) => {
    const data = ev.data as {
      type?: string
      theme?: string
      embedded?: boolean
      unifiedTopbar?: boolean
      topbarHeight?: number
      hostRightInset?: number
    } | null
    if (!data || typeof data !== 'object') return
    if (data.type === 'dsh-theme' && (data.theme === 'light' || data.theme === 'dark')) {
      applyTheme(data.theme)
      return
    }
    if (data.type === 'dsh-embedded') {
      const nextEmbedded = data.embedded !== false
      const nextUnified = nextEmbedded && data.unifiedTopbar === true
      root.dataset.dshEmbedded = nextEmbedded ? '1' : ''
      if (nextUnified) root.dataset.dshUnifiedTopbar = '1'
      else delete root.dataset.dshUnifiedTopbar
      if (typeof data.topbarHeight === 'number' && data.topbarHeight >= 36) {
        root.style.setProperty('--dsh-topbar-height', `${Math.round(data.topbarHeight)}px`)
      }
      root.style.setProperty(
        '--dsh-host-right-inset',
        `${nextUnified && typeof data.hostRightInset === 'number' ? Math.max(0, Math.round(data.hostRightInset)) : 0}px`,
      )
    }
  })

  if (window.self !== window.top) {
    try {
      window.parent.postMessage({ type: 'dsh-topbar-ready', height: 44 }, '*')
    } catch {
      // ignore transient cross-origin errors
    }
  }
}

initUnifiedTopbar()

const titleEl = document.getElementById('app-title') as HTMLElement | null
const descEl = document.getElementById('app-desc') as HTMLElement | null
const inputEl = document.getElementById('prompt-input') as HTMLTextAreaElement | null
const sendBtn = document.getElementById('btn-send') as HTMLButtonElement | null
const newChatBtn = document.getElementById('btn-new-chat') as HTMLButtonElement | null
const voiceBtn = document.getElementById('voice-btn') as HTMLElement | null
const statusLine = document.getElementById('status-line') as HTMLElement | null
const replyMd = document.getElementById('reply-md') as (HTMLElement & { content: string }) | null

function normalizeSettings(raw: Record<string, unknown> | undefined): AppSettings {
  return {
    workspaceDir: typeof raw?.workspaceDir === 'string' ? raw.workspaceDir.trim() : '',
    replyStyle: raw?.replyStyle === 'detailed' ? 'detailed' : 'concise',
    autoSave: raw?.autoSave !== false,
  }
}

async function loadPersistedState(): Promise<void> {
  try {
    const file = await window.DSHApp?.system?.readFile({ path: DATA_FILE_PATH, encoding: 'utf8' })
    if (!file?.content) return
    const parsed = JSON.parse(file.content) as Partial<VersionedEnvelope<PersistedAppState>>
    if (parsed && typeof parsed === 'object' && parsed.data && Array.isArray(parsed.data.entries)) {
      appState = { entries: parsed.data.entries.slice(-50) }
      const last = appState.entries[appState.entries.length - 1]
      if (last && replyMd) {
        replyMd.content = last.reply
      }
    }
  } catch {
    // First launch (file does not exist yet) or running outside Bridge
  }
}

function savePersistedState(next: PersistedAppState): Promise<void> {
  appState = next
  writeQueue = writeQueue
    .catch(() => {})
    .then(async () => {
      if (!window.DSHApp?.system?.writeFile) return
      try {
        await window.DSHApp.system.mkdir?.({ path: 'data', recursive: true })
        const envelope: VersionedEnvelope<PersistedAppState> = {
          schemaVersion: DATA_SCHEMA_VERSION,
          updatedAt: new Date().toISOString(),
          data: next,
        }
        await window.DSHApp.system.writeFile({
          path: DATA_FILE_PATH,
          content: JSON.stringify(envelope, null, 2) + '\n',
          encoding: 'utf8',
        })
      } catch {
        // Ignore transient disk write failures
      }
    })
  return writeQueue
}

async function hydrateApp(): Promise<void> {
  try {
    const me = await window.DSHApp?.me()
    const appMeta = me?.app
    if (appMeta?.id) appId = appMeta.id
    if (appMeta && titleEl && descEl) {
      const nextTitle = appMeta.name || '我的应用'
      titleEl.textContent = nextTitle
      descEl.textContent = appMeta.description || '输入内容或按住说话，立即开始处理。'
      document.title = nextTitle
    }
  } catch {
    // Host/SDK handles recovery automatically
  }

  activeSessionId = localStorage.getItem(uiPrefKey('activeSessionId')) || null

  try {
    const currentSettings = await window.DSHApp?.settings?.get()
    settings = normalizeSettings(currentSettings)
    window.DSHApp?.settings?.onChange((values) => {
      settings = normalizeSettings(values)
    })
  } catch {
    // Settings unavailable outside Bridge
  }

  await loadPersistedState()
}

async function sendPrompt(): Promise<void> {
  if (!inputEl || !sendBtn || !statusLine || !replyMd) return
  const text = inputEl.value.trim()
  if (!text || busy) return
  busy = true
  sendBtn.disabled = true
  statusLine.textContent = '正在处理…'
  try {
    let sid = activeSessionId
    if (!sid) {
      const created = await window.DSHApp.agent.createSession({
        preset: 'standard',
        title: titleEl?.textContent || 'DSH App',
        scopeKey: 'main',
        hidden: true,
      })
      const createdId = typeof created.sessionId === 'string' ? created.sessionId : ''
      if (!createdId) throw new Error('未能创建会话')
      sid = createdId
      activeSessionId = sid
      localStorage.setItem(uiPrefKey('activeSessionId'), sid)
    }
    inputEl.value = ''
    const promptText =
      settings.replyStyle === 'detailed' ? `${text}\n\n（请详尽展开说明）` : text
    const res = await window.DSHApp.agent.askAndWait(sid, promptText)
    const replyText = res.replyText || '已完成处理。'
    replyMd.content = replyText
    statusLine.textContent = ''
    if (settings.autoSave) {
      await savePersistedState({
        entries: [
          ...appState.entries.slice(-49),
          {
            id: `${Date.now()}`,
            prompt: text,
            reply: replyText,
            createdAt: new Date().toISOString(),
          },
        ],
      })
    }
  } catch (err) {
    statusLine.textContent = ''
    const msg = err instanceof Error ? err.message : '处理失败，请重试'
    window.DSHUI?.toast(msg, 'error')
  } finally {
    busy = false
    sendBtn.disabled = false
  }
}

sendBtn?.addEventListener('click', () => {
  void sendPrompt()
})

inputEl?.addEventListener('keydown', (e: KeyboardEvent) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    void sendPrompt()
  }
})

newChatBtn?.addEventListener('click', () => {
  activeSessionId = null
  localStorage.removeItem(uiPrefKey('activeSessionId'))
  if (replyMd) replyMd.content = '已开启新对话。'
  window.DSHUI?.toast('已切换新对话', 'info')
})

voiceBtn?.addEventListener('dsh-transcript', (e: Event) => {
  const text = (e as CustomEvent<{ text?: string }>).detail?.text || ''
  if (text && inputEl) {
    inputEl.value = inputEl.value ? `${inputEl.value} ${text}` : text
  }
})

void hydrateApp()
export {}
