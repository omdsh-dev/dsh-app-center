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
