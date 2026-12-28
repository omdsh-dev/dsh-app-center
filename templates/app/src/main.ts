/**
 * DSH App Starter — Main View entrypoint (strict TypeScript).
 * Works seamlessly in both DSH sidebar embedded mode (`displayMode: "sidebar" | "both"`)
 * and standalone macOS native-shell mode (`displayMode: "app" | "both"`).
 *
 * Uses hidden-tag DSH sessions (`hidden: true`) for multi-turn interactive chat so history
 * persists without polluting the DSH main sidebar. For stateless tasks (translation,
 * summarization, tagging, extraction), use `window.DSHApp.llm.complete` / `stream` instead!
 */
const SESSION_KEY = 'dsh.app.activeSessionId'

function initUnifiedTopbar(): void {
  const root = document.documentElement
  const params = new URLSearchParams(window.location.search)
  const embedded = params.get('embedded') === '1' || window.self !== window.top
  const unified = embedded && params.get('unifiedTopbar') === '1'
  const height = Math.max(36, Number(params.get('topbarHeight') || 44) || 44)
  const inset = unified ? Math.max(0, Number(params.get('hostRightInset') || 156) || 156) : 0

  if (embedded) {
    root.dataset.dshEmbedded = '1'
    root.dataset.shell = 'embedded'
    if (unified) root.dataset.dshUnifiedTopbar = '1'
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
      root.dataset.theme = data.theme
      root.style.colorScheme = data.theme
    } else if (data.type === 'dsh-embedded') {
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
      // ignore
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

let activeSessionId: string | null = localStorage.getItem(SESSION_KEY) || null
let busy = false

async function hydrateMeta(): Promise<void> {
  try {
    const me = await window.DSHApp?.me()
    const appMeta = me?.app as { name?: string; description?: string } | undefined
    if (appMeta && titleEl && descEl) {
      const nextTitle = appMeta.name || '我的应用'
      titleEl.textContent = nextTitle
      descEl.textContent = appMeta.description || '输入内容或按住说话，立即开始处理。'
      document.title = nextTitle
    }
  } catch {
    // Host/SDK handles recovery automatically
  }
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
        preset: 'ptc',
        title: titleEl?.textContent || 'DSH App',
        scopeKey: 'main',
        hidden: true,
      })
      const createdId = typeof created.sessionId === 'string' ? created.sessionId : ''
      if (!createdId) throw new Error('未能创建会话')
      sid = createdId
      activeSessionId = sid
      localStorage.setItem(SESSION_KEY, sid)
    }
    inputEl.value = ''
    const res = await window.DSHApp.agent.askAndWait(sid, text)
    replyMd.content = res.replyText || '已完成处理。'
    statusLine.textContent = ''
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
  localStorage.removeItem(SESSION_KEY)
  if (replyMd) replyMd.content = '已开启新对话。'
  window.DSHUI?.toast('已切换新对话', 'info')
})

voiceBtn?.addEventListener('dsh-transcript', (e: Event) => {
  const text = (e as CustomEvent<{ text?: string }>).detail?.text || ''
  if (text && inputEl) {
    inputEl.value = inputEl.value ? `${inputEl.value} ${text}` : text
  }
})

void hydrateMeta()
export {}
