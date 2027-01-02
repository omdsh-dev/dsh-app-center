/**
 * DSH App Starter — React + TSX + `dsh-app-center-ui` Workbench (`src/App.tsx`).
 *
 * Out-of-the-box building blocks:
 *  - `AppTopbar` + `initUnifiedTopbar()` single 44px topbar (DSH sidebar + standalone hiddenInset safe areas)
 *  - `UiButton`, `ChatComposer`, `MarkdownRich` (with `defaultResolveImageUrl` & zero-TCC voice)
 *  - Fast Q&A defaults (`preset: 'minimal'` + `reasoningEffort: 'low'`)
 *  - `createVersionedAppStore` (`<appDir>/data/app-state.json`) + `scopedStorageKey`
 *  - `DSHApp.settings.get()` / `onChange` declarative settings sync
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { Plus, Sparkles } from 'lucide-react'
import {
  AppTopbar,
  ChatComposer,
  MarkdownRich,
  UiButton,
  createVersionedAppStore,
  defaultResolveImageUrl,
  initUnifiedTopbar,
  scopedStorageKey,
} from 'dsh-app-center-ui'

interface PersistedEntry {
  id: string
  prompt: string
  reply: string
  createdAt: string
}

interface PersistedAppState {
  entries: PersistedEntry[]
}

interface AppSettings {
  workspaceDir: string
  replyStyle: 'concise' | 'detailed'
  autoSave: boolean
}

function normalizeSettings(raw: Record<string, unknown> | undefined): AppSettings {
  return {
    workspaceDir: typeof raw?.workspaceDir === 'string' ? raw.workspaceDir.trim() : '',
    replyStyle: raw?.replyStyle === 'detailed' ? 'detailed' : 'concise',
    autoSave: raw?.autoSave !== false,
  }
}

export function App() {
  const [appId, setAppId] = useState(
    () => window.__DSH_APP_EMBED__?.appId || window.dshNative?.meta?.appId || 'my-app',
  )
  const [appName, setAppName] = useState('我的应用')
  const [appDesc, setAppDesc] = useState('输入想法或语音口述，立即开始处理。')
  const [settings, setSettings] = useState<AppSettings>(() => normalizeSettings(undefined))
  const [entries, setEntries] = useState<PersistedEntry[]>([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null)

  const dataStore = useMemo(
    () =>
      createVersionedAppStore<PersistedAppState>({
        appId,
        name: 'app-state',
        schemaVersion: 1,
        defaultValue: () => ({ entries: [] }),
        migrate: (raw) => {
          const rec = raw && typeof raw === 'object' ? (raw as Partial<PersistedAppState>) : {}
          return { entries: Array.isArray(rec.entries) ? rec.entries.slice(-50) : [] }
        },
      }),
    [appId],
  )

  useEffect(() => {
    initUnifiedTopbar({ height: 44 })
  }, [])

  useEffect(() => {
    let active = true
    let unsubSettings: (() => void) | undefined

    const hydrate = async () => {
      let resolvedId = appId
      try {
        const me = await window.DSHApp?.me()
        if (!active) return
        if (me?.app?.id) {
          resolvedId = me.app.id
          setAppId(me.app.id)
        }
        if (me?.app?.name) {
          setAppName(me.app.name)
          document.title = me.app.name
        }
        if (me?.app?.description) {
          setAppDesc(me.app.description)
        }
      } catch {
        // Running standalone outside Bridge
      }

      try {
        const savedSid = localStorage.getItem(scopedStorageKey(resolvedId, 'activeSessionId'))
        if (savedSid && active) setActiveSessionId(savedSid)
      } catch {
        // ignore storage errors
      }

      try {
        const current = await window.DSHApp?.settings?.get()
        if (active && current) setSettings(normalizeSettings(current))
        unsubSettings = window.DSHApp?.settings?.onChange((values) => {
          if (active) setSettings(normalizeSettings(values))
        })
      } catch {
        // ignore outside Bridge
      }

      try {
        const loaded = await dataStore.load()
        if (active && Array.isArray(loaded.entries)) {
          setEntries(loaded.entries)
        }
      } catch {
        // ignore initial load miss
      }
    }

    void hydrate()
    return () => {
      active = false
      unsubSettings?.()
    }
  }, [appId, dataStore])

  const handleNewChat = useCallback(() => {
    setActiveSessionId(null)
    try {
      localStorage.removeItem(scopedStorageKey(appId, 'activeSessionId'))
    } catch {
      // ignore
    }
    window.DSHUI?.toast('已开启新对话', 'info')
  }, [appId])

  const handleSend = useCallback(
    async (rawText: string) => {
      const text = rawText.trim()
      if (!text || busy) return
      setBusy(true)
      setInput('')
      try {
        let sid = activeSessionId
        if (!sid) {
          const created = await window.DSHApp.agent.createSession({
            preset: 'minimal',
            reasoningEffort: 'low',
            title: appName,
            scopeKey: 'main',
            hidden: true,
          })
          sid = typeof created.sessionId === 'string' ? created.sessionId : ''
          if (!sid) throw new Error('未能创建会话')
          setActiveSessionId(sid)
          try {
            localStorage.setItem(scopedStorageKey(appId, 'activeSessionId'), sid)
          } catch {
            // ignore
          }
        }
        const promptText =
          settings.replyStyle === 'detailed' ? `${text}\n\n（请详尽展开说明）` : text
        const res = await window.DSHApp.agent.askAndWait(sid, promptText)
        const reply = res.replyText || '已完成处理。'
        const nextEntry: PersistedEntry = {
          id: `${Date.now()}`,
          prompt: text,
          reply,
          createdAt: new Date().toISOString(),
        }
        setEntries((prev) => {
          const next = [...prev.slice(-49), nextEntry]
          if (settings.autoSave) {
            void dataStore.save({ entries: next }).catch(() => {})
          }
          return next
        })
      } catch (err) {
        const msg = err instanceof Error ? err.message : '处理失败，请重试'
        window.DSHUI?.toast(msg, 'error')
      } finally {
        setBusy(false)
      }
    },
    [activeSessionId, appId, appName, busy, dataStore, settings.autoSave, settings.replyStyle],
  )

  const latest = entries[entries.length - 1]

  return (
    <div className="dui-root app-page">
      <AppTopbar
        icon={<Sparkles size={15} strokeWidth={1.75} aria-hidden="true" />}
        title={appName}
        right={
          <UiButton
            variant="ghost"
            size="sm"
            icon={<Plus size={13} strokeWidth={1.75} aria-hidden="true" />}
            onClick={handleNewChat}
          >
            新对话
          </UiButton>
        }
      />

      <main className="app-main">
        <p className="app-desc">{appDesc}</p>

        <ChatComposer
          variant="hero"
          locale="zh"
          value={input}
          onChange={setInput}
          onSend={handleSend}
          isRunning={busy}
          submitting={busy}
          showVoice
          placeholder="输入你的需求，Enter 发送…"
        />

        <section className="reply-tray">
          <div className="reply-card">
            <MarkdownRich
              text={latest ? latest.reply : '准备就绪。输入一句话或使用语音按钮开始。'}
              resolveImageUrl={defaultResolveImageUrl}
            />
          </div>
        </section>
      </main>
    </div>
  )
}
