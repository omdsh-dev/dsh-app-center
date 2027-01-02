/**
 * 随记 All-in-One Compact Desktop Floating Capsule (`ui/floating.html` + `ui/dist/floating.js`).
 *
 * Wave 2 Architecture:
 *   - Compact rectangular native capsule (`360 × 44` collapsed, max `460px` expanded).
 *   - ZERO `ui-rpc` capability registration in floating window (all write/extract tools are headless,
 *     and `openNote` is registered exclusively in `main.tsx` — eliminating WS hijacking!).
 *   - Honors declarative `DSHApp.settings` (`vaultPath`, `autoTag`, `floatingQuickSave`).
 *   - Debounced cross-window Obsidian vault sync (`BroadcastChannel` + `suiji.vault.syncTick.v2`)
 *     & selected model sync (`suiji.selectedModel.v1`).
 */
import 'dsh-app-center-ui/styles.css'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { X } from 'lucide-react'
import {
  CompactChatDock,
  type ChatComposerSendMode,
  type CompactDockResponse,
  type DuiModelSelection,
  type VisualBlockPayload,
} from 'dsh-app-center-ui'
import {
  DEFAULT_SUIJI_SETTINGS,
  loadSuijiSettings,
  subscribeSuijiSettings,
  type SuijiAppSettings,
} from './app-settings'
import { broadcastVaultSync, subscribeVaultSync } from './capability-handlers'
import { fallbackClassifyIntent } from './capsule-intent'
import { buildSuijiComposerTriggers } from './composer-triggers'
import { initGenuiAssetBase, renderGenuiVisualBlock } from './components/GenuiVisualBlock'
import { resolveVaultMarkdownImageUrl } from './image-resolver'
import { IngestPipeline, isLikelyUrl } from './ingest'
import { SuijiSessionManager } from './session-chat'
import type { KnowledgeItem } from './types'
import { KnowledgeVault, createId } from './vault'
import {
  LS_SELECTED_MODEL_KEY,
  loadSelectedModel,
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
  const appSettingsRef = useRef<SuijiAppSettings>({ ...DEFAULT_SUIJI_SETTINGS })
  const sessionIdRef = useRef<string | null>(sessionId)
  sessionIdRef.current = sessionId
  const selectedModelRef = useRef<DuiModelSelection | null>(selectedModel)
  selectedModelRef.current = selectedModel

  const bumpVault = useCallback(() => setVaultVersion((v) => v + 1), [])

  useEffect(() => {
    initGenuiAssetBase()
    let cancelled = false

    void (async () => {
      const settings = await loadSuijiSettings()
      appSettingsRef.current = settings
      ingest.setAutoTag(settings.autoTag)
      sessionMgr.setAutoTag(settings.autoTag)
      await vault.init()
      if (settings.vaultPath && settings.vaultPath !== vault.getVaultDiskPath()) {
        await vault.openExternalVault(settings.vaultPath).catch(() => {})
      }
      if (!cancelled) bumpVault()
    })()

    const unsubSettings = subscribeSuijiSettings((next, changedKeys) => {
      appSettingsRef.current = next
      ingest.setAutoTag(next.autoTag)
      sessionMgr.setAutoTag(next.autoTag)
      if (changedKeys.includes('vaultPath')) {
        if (next.vaultPath && next.vaultPath !== vault.getVaultDiskPath()) {
          void vault.openExternalVault(next.vaultPath).then(() => {
            if (!cancelled) bumpVault()
          }).catch(() => {})
        } else if (!next.vaultPath && !vault.isDefaultVault()) {
          void vault.switchToDefaultVault().then(() => {
            if (!cancelled) bumpVault()
          }).catch(() => {})
        }
      }
    })

    const unsubSync = subscribeVaultSync(() => {
      void vault.reload().then(() => {
        if (!cancelled) bumpVault()
      })
    })
    const onStorage = (ev: StorageEvent) => {
      if (ev.key === LS_SELECTED_MODEL_KEY) {
        setSelectedModel(loadSelectedModel())
      }
    }
    window.addEventListener('storage', onStorage)
    return () => {
      cancelled = true
      unsubSettings()
      unsubSync()
      window.removeEventListener('storage', onStorage)
    }
  }, [bumpVault])

  useEffect(() => {
    const el = rootRef.current
    if (!el || typeof ResizeObserver === 'undefined') return
    let lastSentHeight = 0
    const syncHeight = () => {
      const rectH = Math.ceil(el.getBoundingClientRect().height)
      const scrollH = Math.ceil(el.scrollHeight)
      const measured = Math.max(rectH, scrollH)
      const hasResponse = Boolean(response && response.status !== 'idle')
      const target =
        hasResponse || measured > COLLAPSED_H + 1
          ? Math.max(COLLAPSED_H, measured)
          : COLLAPSED_H
      if (target !== lastSentHeight) {
        lastSentHeight = target
        requestResize(target)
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

  const handleIngestPaths = useCallback(
    async (paths: string[]) => {
      if (paths.length === 0) return
      setBusy(true)
      setResponse({
        status: 'streaming',
        title: `正在解析 ${paths.length} 个文件…`,
        text: '通过 DeepSeek OCR 与直连辅助模型单次原子入库。',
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
        broadcastVaultSync()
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
        broadcastVaultSync()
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

  const runAgentSubmit = useCallback(
    async (trimmed: string) => {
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
              } else if (liveActivity.toolName?.includes('extract_source')) {
                liveTitle = '正在提取来源内容…'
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
        broadcastVaultSync()

        const usedIngestTool = res.messages.some((m) =>
          (m.tools || []).some(
            (t) =>
              t.name.includes('exit_and_ingest') ||
              t.name === 'exitAndIngestNote' ||
              t.name === 'saveNote',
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
                          tags: appSettingsRef.current.autoTag ? ['胶囊问答'] : [],
                          markdown: res.replyText,
                          sourceRef: '随记悬浮胶囊对话',
                        })
                        .then(() => {
                          bumpVault()
                          broadcastVaultSync()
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
    [bumpVault, resetPanel],
  )

  // Unified Agent Mode submission with Steer (插话) & Queue (排队) + `floatingQuickSave` honor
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

      // Route pure URLs and explicit `/记为笔记 ...` directly through deterministic ingest
      // (zero heavy PTC Agent session spawned; strictly capped auxiliary metadata).
      const saveCmdMatch = /^\/记为笔记(?:\s+([\s\S]+))?$/.exec(trimmed)
      if (isLikelyUrl(trimmed) || (saveCmdMatch && saveCmdMatch[1]?.trim())) {
        const payloadText = saveCmdMatch && saveCmdMatch[1]?.trim() ? saveCmdMatch[1].trim() : trimmed
        setBusy(true)
        setResponse({
          status: 'streaming',
          title: isLikelyUrl(payloadText) ? '正在抓取网页并转存为笔记…' : '正在整理并存入知识库…',
          text: payloadText.slice(0, 140),
          onDismiss: resetPanel,
        })
        try {
          const savedItem = await ingest.ingestQuickInput(payloadText, '', {
            onUpdate: () => {},
            onComplete: () => {
              bumpVault()
            },
          })
          if (savedItem.status === 'ready') {
            broadcastVaultSync()
            setResponse({
              status: 'done',
              title: '已存入随记知识库',
              text: `已保存笔记 **[[${savedItem.title}]]**。`,
              onDismiss: resetPanel,
              actions: [
                { id: 'view-main', label: '在主界面查看', primary: true, onClick: () => openMainWorkspace() },
                { id: 'dismiss', label: '收起', onClick: resetPanel },
              ],
            })
          } else {
            setResponse({
              status: 'error',
              title: '入库失败',
              text: savedItem.errorMessage || '未能完成入库，可尝试在主界面由 AI 处理。',
              onDismiss: resetPanel,
              actions: [
                { id: 'ask-ai', label: '改由 AI 处理', primary: true, onClick: () => void runAgentSubmit(trimmed) },
                { id: 'dismiss', label: '收起', onClick: resetPanel },
              ],
            })
          }
        } catch (err) {
          setResponse({
            status: 'error',
            title: '入库失败',
            text: err instanceof Error ? err.message : String(err),
            onDismiss: resetPanel,
          })
        } finally {
          setBusy(false)
        }
        return
      }

      // When `floatingQuickSave` is explicitly disabled in settings, ask confirmation before saving a plain note!
      if (
        !appSettingsRef.current.floatingQuickSave &&
        !trimmed.startsWith('/') &&
        !isLikelyUrl(trimmed) &&
        fallbackClassifyIntent(trimmed, vault.getIndex().items.map((x) => x.title)).intent === 'note'
      ) {
        const preview = fallbackClassifyIntent(trimmed, vault.getIndex().items.map((x) => x.title))
        setResponse({
          status: 'confirm',
          title: `确认入库：${preview.title || '随手记'}`,
          text: trimmed,
          onDismiss: resetPanel,
          actions: [
            {
              id: 'confirm-save',
              label: '确认写入笔记',
              primary: true,
              onClick: () => {
                void vault
                  .createNote({
                    title: preview.title || '随手记',
                    topic: '',
                    tags: appSettingsRef.current.autoTag ? ['随手记'] : [],
                    markdown: trimmed,
                    sourceRef: '随记悬浮胶囊',
                  })
                  .then(({ item }) => {
                    bumpVault()
                    broadcastVaultSync()
                    setResponse({
                      status: 'done',
                      title: '已存入随记知识库',
                      text: `已保存笔记 **[[${item.title}]]**。`,
                      onDismiss: resetPanel,
                      actions: [
                        { id: 'view-main', label: '在主界面查看', primary: true, onClick: () => openMainWorkspace() },
                        { id: 'dismiss', label: '收起', onClick: resetPanel },
                      ],
                    })
                  })
                  .catch((err) => {
                    setResponse({
                      status: 'error',
                      title: '写入失败',
                      text: err instanceof Error ? err.message : String(err),
                      onDismiss: resetPanel,
                    })
                  })
              },
            },
            {
              id: 'ask-ai',
              label: '交由 AI 处理',
              onClick: () => void runAgentSubmit(trimmed),
            },
            {
              id: 'cancel',
              label: '取消',
              onClick: resetPanel,
            },
          ],
        })
        return
      }

      await runAgentSubmit(trimmed)
    },
    [bumpVault, busy, resetPanel, runAgentSubmit],
  )

  const renderVisualBlock = useCallback(
    (payload: VisualBlockPayload, idx: number) =>
      renderGenuiVisualBlock(payload, idx, sessionId || undefined),
    [sessionId],
  )

  const resolveCapsuleImageUrl = useCallback(
    (src: string) => resolveVaultMarkdownImageUrl(src, vault),
    [],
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
        placeholder={dragActive ? '松开文件立即转写入库…' : '问知识库、记想法，或拖入文件…'}
        isRunning={busy}
        queuedCount={queuedCount}
        supportSteerQueue={true}
        autoFocus
        showVoice
        elevated={false}
        locale="zh"
        response={response}
        responsePlacement="below"
        renderVisualBlock={renderVisualBlock}
        resolveImageUrl={resolveCapsuleImageUrl}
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
