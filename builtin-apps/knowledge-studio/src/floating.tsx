/**
 * 随记 All-in-One Compact Desktop Floating Capsule (`ui/floating.html` + `ui/dist/floating.js`).
 *
 * Upgraded Architecture:
 *   - Compact rectangular native capsule (`360 × 44` collapsed, max `460px` expanded).
 *   - Global unified `ChatComposer` via `CompactChatDock` with `showModelSelector`,
 *     Steer (插话) & Queue (排队) support (`queuedCount`), and grouped `#`/`@`/`/` triggers.
 *   - Live cross-window Obsidian vault sync (`suiji.vault.syncTick.v2`) & model sync (`suiji.selectedModel.v1`).
 */
import '@deepseek-ai/dsh-app-ui/styles.css'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { X } from 'lucide-react'
import {
  CompactChatDock,
  type ChatComposerSendMode,
  type CompactDockResponse,
  type DuiModelSelection,
  type VisualBlockPayload,
} from '@deepseek-ai/dsh-app-ui'
import { registerSuijiAgentCapabilityHandlers } from './capability-handlers'
import { buildSuijiComposerTriggers } from './composer-triggers'
import { initGenuiAssetBase, renderGenuiVisualBlock } from './components/GenuiVisualBlock'
import { IngestPipeline } from './ingest'
import { SuijiSessionManager } from './session-chat'
import type { KnowledgeItem } from './types'
import { KnowledgeVault, createId } from './vault'
import {
  LS_SELECTED_MODEL_KEY,
  loadSelectedModel,
  saveSelectedModel,
} from './workspace-state'

const CAPSULE_W = 360
const COLLAPSED_H = 44
const MAX_EXPANDED_H = 460

const vault = new KnowledgeVault()
const ingest = new IngestPipeline(vault)
const sessionMgr = new SuijiSessionManager(vault)

function requestResize(height: number): void {
  const clamped = Math.max(COLLAPSED_H, Math.min(MAX_EXPANDED_H, Math.ceil(height)))
  try {
    window.dshFloating?.resize?.(CAPSULE_W, clamped)
  } catch {
    // ignore
  }
  void window.DSHApp?.floating?.resize?.(CAPSULE_W, clamped, { animate: true }).catch(() => {})
}

function closeCapsule(): void {
  try {
    window.dshFloating?.close?.()
  } catch {
    // ignore
  }
  void window.DSHApp?.floating?.close?.().catch(() => {})
}

function openMainWorkspace(sessionId?: string | null): void {
  if (window.DSHApp?.openAppCenter) {
    void window.DSHApp.openAppCenter({ view: 'app', sessionId: sessionId || undefined }).catch(() => {})
  }
  if (window.DSHApp?.window?.show) {
    void window.DSHApp.window.show().catch(() => {})
  }
  if (window.DSHApp?.window?.focus) {
    void window.DSHApp.window.focus().catch(() => {})
  }
  closeCapsule()
}

function applyCapsuleTheme(theme: 'light' | 'dark'): void {
  document.documentElement.dataset.theme = theme
  document.documentElement.style.colorScheme = theme
  try {
    window.dshFloating?.setTheme?.(theme)
  } catch {
    // ignore
  }
}

function syncCapsuleTheme(): void {
  try {
    const qTheme = new URLSearchParams(window.location.search).get('theme')
    if (qTheme === 'dark' || qTheme === 'light') {
      applyCapsuleTheme(qTheme)
    } else if (typeof window.matchMedia === 'function') {
      const mql = window.matchMedia('(prefers-color-scheme: dark)')
      applyCapsuleTheme(mql.matches ? 'dark' : 'light')
      mql.addEventListener?.('change', (ev) => {
        if (!new URLSearchParams(window.location.search).get('theme')) {
          applyCapsuleTheme(ev.matches ? 'dark' : 'light')
        }
      })
    }
  } catch {
    // ignore
  }
  window.addEventListener('message', (ev: MessageEvent) => {
    const data = ev.data as { type?: string; theme?: string } | null
    if (data && data.type === 'dsh-theme' && (data.theme === 'dark' || data.theme === 'light')) {
      applyCapsuleTheme(data.theme)
    }
  })
}

function FloatingCapsuleApp() {
  const [vaultVersion, setVaultVersion] = useState(0)
  const [inputVal, setInputVal] = useState('')
  const [busy, setBusy] = useState(false)
  const [queuedCount, setQueuedCount] = useState(0)
  const [dragActive, setDragActive] = useState(false)
  const [response, setResponse] = useState<CompactDockResponse | null>(null)
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [selectedModel, setSelectedModel] = useState<DuiModelSelection | null>(() => loadSelectedModel())

  const rootRef = useRef<HTMLDivElement | null>(null)
  const vaultReadyRef = useRef<Promise<unknown> | null>(null)
  const sessionIdRef = useRef<string | null>(sessionId)
  sessionIdRef.current = sessionId
  const selectedModelRef = useRef<DuiModelSelection | null>(selectedModel)
  selectedModelRef.current = selectedModel

  const bumpVault = useCallback(() => setVaultVersion((v) => v + 1), [])

  useEffect(() => {
    initGenuiAssetBase()
    const initPromise = vault.init()
    vaultReadyRef.current = initPromise
    void initPromise.then(() => bumpVault())

    const onStorage = (ev: StorageEvent) => {
      if (ev.key === 'suiji.vault.syncTick.v2') {
        void vault.reload().then(() => bumpVault())
      } else if (ev.key === LS_SELECTED_MODEL_KEY) {
        setSelectedModel(loadSelectedModel())
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [bumpVault])

  useEffect(() => {
    return registerSuijiAgentCapabilityHandlers({
      vault,
      ingest,
      ensureReady: () => vaultReadyRef.current || vault.init(),
      onVaultMutated: () => bumpVault(),
      sourceRef: '随记悬浮胶囊',
    })
  }, [bumpVault])

  useEffect(() => {
    const el = rootRef.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const syncHeight = () => {
      const h = Math.ceil(el.scrollHeight)
      const hasResponse = Boolean(response && response.status !== 'idle')
      if (hasResponse || h > COLLAPSED_H + 2) {
        requestResize(Math.max(COLLAPSED_H, h))
      } else {
        requestResize(COLLAPSED_H)
      }
    }
    syncHeight()
    const ro = new ResizeObserver(syncHeight)
    ro.observe(el)
    return () => ro.disconnect()
  }, [response])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (response && response.status !== 'idle') {
          setResponse(null)
          requestResize(COLLAPSED_H)
        } else {
          closeCapsule()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [response])

  const allItems = useMemo(() => vault.getIndex().items, [vaultVersion])
  const folders = useMemo(() => vault.getFolders(), [vaultVersion])
  const allTags = useMemo(() => vault.getAllTags(), [vaultVersion])

  const triggers = useMemo(
    () =>
      buildSuijiComposerTriggers({
        items: allItems,
        folders,
        allTags,
        attachContextChips: false,
      }),
    [allItems, folders, allTags],
  )

  const resetPanel = useCallback(() => {
    setResponse(null)
    requestResize(COLLAPSED_H)
  }, [])

  const handleModelChange = useCallback(async (next: DuiModelSelection) => {
    setSelectedModel(next)
    saveSelectedModel(next)
    if (sessionIdRef.current) {
      await sessionMgr.selectSessionModel(sessionIdRef.current, next)
    }
  }, [])

  const handleIngestPaths = useCallback(
    async (paths: string[]) => {
      if (paths.length === 0) return
      setBusy(true)
      setResponse({
        status: 'streaming',
        title: `正在解析 ${paths.length} 个文件…`,
        text: '常见格式零会话转写；复杂格式自动交由后台 Agent 工具解析。',
        onDismiss: resetPanel,
      })

      const savedTitles: string[] = []
      const errors: string[] = []
      for (const p of paths) {
        await ingest.ingestFilePath(p, '', {
          onUpdate: () => {},
          onComplete: (item: KnowledgeItem) => {
            savedTitles.push(item.title)
            bumpVault()
          },
          onError: (_it, err) => {
            errors.push(err.message)
          },
        })
      }
      setBusy(false)

      if (savedTitles.length > 0) {
        setResponse({
          status: 'done',
          title: `已入库 ${savedTitles.length} 份资料`,
          text: savedTitles.map((t) => `- [[${t}]]`).join('\n'),
          onDismiss: resetPanel,
          actions: [
            { id: 'view-main', label: '在主界面查看', primary: true, onClick: () => openMainWorkspace() },
            { id: 'done', label: '完成', onClick: resetPanel },
          ],
        })
      } else {
        setResponse({
          status: 'error',
          title: '导入失败',
          text: errors.join('\n') || '无法解析拖入的文件。',
          onDismiss: resetPanel,
        })
      }
    },
    [bumpVault, resetPanel],
  )

  const handleIngestBrowserFiles = useCallback(
    async (files: File[]) => {
      if (files.length === 0) return
      setBusy(true)
      setResponse({
        status: 'streaming',
        title: `正在转写 ${files.length} 个文件…`,
        text: files.map((f) => `- ${f.name}`).join('\n'),
        onDismiss: resetPanel,
      })
      const savedTitles: string[] = []
      const errors: string[] = []
      for (const f of files) {
        await ingest.ingestBrowserFile(f, '', {
          onUpdate: () => {},
          onComplete: (item) => {
            savedTitles.push(item.title)
            bumpVault()
          },
          onError: (_it, err) => errors.push(err.message),
        })
      }
      setBusy(false)

      if (savedTitles.length > 0) {
        setResponse({
          status: 'done',
          title: `已转写入库 (${savedTitles.length})`,
          text: savedTitles.map((t) => `- [[${t}]]`).join('\n'),
          onDismiss: resetPanel,
          actions: [
            { id: 'view-main', label: '在主界面查看', primary: true, onClick: () => openMainWorkspace() },
            { id: 'done', label: '完成', onClick: resetPanel },
          ],
        })
      } else {
        setResponse({
          status: 'error',
          title: '导入失败',
          text: errors.join('\n') || '解析文件失败。',
          onDismiss: resetPanel,
        })
      }
    },
    [bumpVault, resetPanel],
  )

  useEffect(() => {
    const unsub = window.dshFloating?.onFilesDropped?.((paths) => {
      if (Array.isArray(paths) && paths.length > 0) {
        void handleIngestPaths(paths)
      }
    })
    return () => {
      unsub?.()
    }
  }, [handleIngestPaths])

  // Unified Agent Mode submission with Steer (插话) & Queue (排队) support while busy
  const handleSubmitText = useCallback(
    async (rawText: string, mode?: ChatComposerSendMode) => {
      const trimmed = rawText.trim()
      if (!trimmed) return

      // If already running with an active session -> immediately Steer or Queue without blocking!
      if (busy && sessionIdRef.current) {
        const sendMode: 'steer' | 'queue' = mode === 'queue' ? 'queue' : 'steer'
        setInputVal('')
        if (sendMode === 'queue') {
          setQueuedCount((c) => c + 1)
        }
        try {
          await sessionMgr.steerOrQueueInSession({
            sessionId: sessionIdRef.current,
            mode: sendMode,
            userText: trimmed,
            attachments: [],
          })
        } catch (err) {
          if (sendMode === 'queue') setQueuedCount((c) => Math.max(0, c - 1))
          setResponse({
            status: 'error',
            title: sendMode === 'steer' ? '插话失败' : '排队失败',
            text: err instanceof Error ? err.message : String(err),
            onDismiss: resetPanel,
          })
        }
        return
      }

      if (busy) return

      setInputVal('')
      setBusy(true)
      setQueuedCount(0)
      setResponse({
        status: 'streaming',
        title: '随记 AI 处理中…',
        text: '',
        onDismiss: resetPanel,
      })

      try {
        const res = await sessionMgr.sendPromptInSession({
          sessionId: sessionIdRef.current,
          scopeKey: 'vault:global',
          userText: trimmed,
          attachments: [],
          model: selectedModelRef.current,
          streamAssistantId: createId('cap'),
          onSessionCreated: (newSid) => {
            sessionIdRef.current = newSid
            setSessionId(newSid)
          },
          onStreamUpdate: ({ message, liveActivity }) => {
            let liveTitle = '随记 AI 处理中…'
            if (liveActivity?.phase === 'tool') {
              if (liveActivity.toolName?.includes('exit_and_ingest')) {
                liveTitle = '正在整理并存入知识库…'
              } else if (liveActivity.toolName?.includes('ingest_source')) {
                liveTitle = '正在抓取来源并入库…'
              } else {
                liveTitle = liveActivity.detail ? `执行中 · ${liveActivity.detail}` : '正在检索知识库…'
              }
            }
            setResponse({
              status: 'streaming',
              title: liveTitle,
              text: message.text || '',
              onDismiss: resetPanel,
            })
          },
        })

        sessionIdRef.current = res.sessionId
        setSessionId(res.sessionId)
        await vault.reload().catch(() => {})
        bumpVault()

        const usedIngestTool = res.messages.some((m) =>
          (m.tools || []).some(
            (t) =>
              t.name.includes('exit_and_ingest') ||
              t.name.includes('ingest_source') ||
              t.name === 'exitAndIngestNote' ||
              t.name === 'ingestSource',
          ),
        )

        setResponse({
          status: 'done',
          title: usedIngestTool ? '已处理并同步知识库' : '随记助手',
          text: res.replyText || '已完成。',
          onDismiss: resetPanel,
          actions: [
            {
              id: 'continue-main',
              label: '在主界面继续',
              primary: true,
              onClick: () => openMainWorkspace(res.sessionId),
            },
            ...(!usedIngestTool && res.replyText.trim()
              ? [
                  {
                    id: 'save-qa-note',
                    label: '存为笔记',
                    onClick: () => {
                      void vault
                        .createNote({
                          title: trimmed.slice(0, 26),
                          topic: '',
                          tags: ['胶囊问答'],
                          markdown: res.replyText,
                          sourceRef: '随记悬浮胶囊对话',
                        })
                        .then(() => {
                          bumpVault()
                          setResponse({
                            status: 'confirm',
                            title: '已存入随记知识库',
                            text: `已保存笔记 **[[${trimmed.slice(0, 26)}]]**。`,
                            onDismiss: resetPanel,
                          })
                        })
                    },
                  },
                ]
              : []),
            {
              id: 'dismiss',
              label: '收起',
              onClick: resetPanel,
            },
          ],
        })
      } catch (err) {
        setResponse({
          status: 'error',
          title: '处理失败',
          text: err instanceof Error ? err.message : String(err),
          onDismiss: resetPanel,
        })
      } finally {
        setBusy(false)
        setQueuedCount(0)
      }
    },
    [bumpVault, busy, resetPanel],
  )

  const renderVisualBlock = useCallback(
    (payload: VisualBlockPayload, idx: number) =>
      renderGenuiVisualBlock(payload, idx, sessionId || undefined),
    [sessionId],
  )

  return (
    <div
      ref={rootRef}
      className={`sj-capsule-root ${dragActive ? 'is-drag-over' : ''}`}
      onDragOver={(e) => {
        e.preventDefault()
        if (!dragActive) setDragActive(true)
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setDragActive(false)
        }
      }}
      onDrop={(e) => {
        e.preventDefault()
        setDragActive(false)
        const files = Array.from(e.dataTransfer?.files || [])
        if (files.length > 0) {
          void handleIngestBrowserFiles(files)
          return
        }
        const droppedText = e.dataTransfer?.getData('text/uri-list') || e.dataTransfer?.getData('text/plain')
        if (droppedText && droppedText.trim()) {
          void handleSubmitText(droppedText.trim())
        }
      }}
    >
      <CompactChatDock
        variant="compact-rect"
        triggerPlacement="below"
        triggers={triggers}
        value={inputVal}
        onChange={setInputVal}
        onSend={(text, mode) => void handleSubmitText(text, mode)}
        onStop={() => {
          if (sessionIdRef.current) void sessionMgr.cancelSession(sessionIdRef.current)
          setBusy(false)
          setQueuedCount(0)
        }}
        placeholder={dragActive ? '松开文件立即转写入库…' : '问知识库、记想法，或输入 # @ /…'}
        isRunning={busy}
        queuedCount={queuedCount}
        supportSteerQueue={true}
        autoFocus
        showVoice
        showModelSelector
        model={selectedModel}
        onModelChange={handleModelChange}
        elevated={false}
        locale="zh"
        response={response}
        responsePlacement="below"
        renderVisualBlock={renderVisualBlock}
        trailingExtra={
          <button
            type="button"
            className="sj-capsule-close"
            title="收起 (Esc)"
            aria-label="收起悬浮胶囊"
            onClick={closeCapsule}
          >
            <X size={13} strokeWidth={1.75} />
          </button>
        }
      />
    </div>
  )
}

syncCapsuleTheme()
initGenuiAssetBase()
const mountEl = document.getElementById('floating-root')
if (mountEl) {
  createRoot(mountEl).render(<FloatingCapsuleApp />)
}
