/**
 * 随记 All-in-One Desktop Floating Capsule (`ui/floating.html` + `ui/dist/floating.js`).
 *
 * Features:
 *   - Compact draggable desktop capsule (`420 × 64` collapsed, smoothly resizes via `window.dshFloating.resize`)
 *   - Drag-drop ANY file/link/text directly onto the capsule (HTML5 drop + native `window.dshFloating.onFilesDropped`)
 *   - Click-toggle OR Press-and-hold zero-TCC Helper voice + text input via `CompactChatDock` (`@deepseek-ai/dsh-app-ui`)
 *   - Official `@changfenhuang/dsh-genui/embed` renderer for ```` ```dsh-ui ```` visual blocks
 *   - Auto-Intent Routing (`classifyCapsuleIntent` via stateless `DSHApp.llm.complete({ role: 'auxiliary', json: true })`):
 *       * Note / Transcription -> expands preview + suggested `[[wikilinks]]` and asks explicit user confirmation
 *         (`整理并加双链入库` / `原文保存` / `改作问答` / `取消`) — NEVER saves silently!
 *       * Q&A / Search -> expands downward and answers via unified hidden-tag DSH session (`vault:global`),
 *         with `在主界面继续` button to focus the main app on that session!
 */
import '@deepseek-ai/dsh-app-ui/styles.css'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  CompactChatDock,
  type CompactDockResponse,
  type VisualBlockPayload,
} from '@deepseek-ai/dsh-app-ui'
import { classifyCapsuleIntent } from './capsule-intent'
import { initGenuiAssetBase, renderGenuiVisualBlock } from './components/GenuiVisualBlock'
import { IngestPipeline, isLikelyUrl } from './ingest'
import { SuijiSessionManager } from './session-chat'
import type { CapsuleIntentResult, KnowledgeItem } from './types'
import { KnowledgeVault } from './vault'
import { appendWikilinksSection } from './wikilinks'

const CAPSULE_W = 420
const COLLAPSED_H = 64
const MAX_EXPANDED_H = 480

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

function syncCapsuleTheme(): void {
  try {
    const qTheme = new URLSearchParams(window.location.search).get('theme')
    if (qTheme === 'dark' || qTheme === 'light') {
      document.documentElement.dataset.theme = qTheme
      document.documentElement.style.colorScheme = qTheme
    }
  } catch {
    // ignore
  }
  window.addEventListener('message', (ev: MessageEvent) => {
    const data = ev.data as { type?: string; theme?: string } | null
    if (data && data.type === 'dsh-theme' && (data.theme === 'dark' || data.theme === 'light')) {
      document.documentElement.dataset.theme = data.theme
      document.documentElement.style.colorScheme = data.theme
    }
  })
}

function FloatingCapsuleApp() {
  const [inputVal, setInputVal] = useState('')
  const [busy, setBusy] = useState(false)
  const [dragActive, setDragActive] = useState(false)
  const [response, setResponse] = useState<CompactDockResponse | null>(null)
  const [qaSessionId, setQaSessionId] = useState<string | null>(null)

  const rootRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    initGenuiAssetBase()
    void vault.init()
  }, [])

  // Keep native floating window frame synced with rendered content height
  useEffect(() => {
    const el = rootRef.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => {
      const h = el.scrollHeight
      requestResize(response && response.status !== 'idle' ? Math.max(h + 6, 160) : COLLAPSED_H)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [response])

  // Escape dismisses response first, or closes capsule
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

  const resetPanel = useCallback(() => {
    setResponse(null)
    requestResize(COLLAPSED_H)
  }, [])

  const runQaTurn = useCallback(
    async (question: string) => {
      setBusy(true)
      setResponse({
        status: 'streaming',
        title: '正在检索「随记」知识库…',
        text: '',
        onDismiss: resetPanel,
      })

      try {
        const res = await sessionMgr.sendPromptInSession({
          sessionId: qaSessionId,
          scopeKey: 'vault:global',
          userText: question,
          attachments: [],
        })
        setQaSessionId(res.sessionId)
        setResponse({
          status: 'done',
          title: '随记问答',
          text: res.replyText || '已完成检索。',
          onDismiss: resetPanel,
          actions: [
            {
              id: 'continue-main',
              label: '在主界面继续',
              primary: true,
              onClick: () => openMainWorkspace(res.sessionId),
            },
            {
              id: 'save-qa-note',
              label: '存为笔记',
              onClick: () => {
                void vault
                  .createNote({
                    title: question.slice(0, 26),
                    topic: '',
                    tags: ['胶囊问答'],
                    markdown: res.replyText,
                    sourceRef: '随记悬浮胶囊问答',
                  })
                  .then(() => {
                    setResponse({
                      status: 'done',
                      title: '已存入随记知识库',
                      text: `已保存笔记《${question.slice(0, 26)}》。`,
                      onDismiss: resetPanel,
                    })
                  })
              },
            },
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
          title: '问答失败',
          text: err instanceof Error ? err.message : String(err),
          onDismiss: resetPanel,
        })
      } finally {
        setBusy(false)
      }
    },
    [qaSessionId, resetPanel],
  )

  const confirmSaveNote = useCallback(
    async (intent: CapsuleIntentResult, cleaned: boolean) => {
      const title = (intent.title || intent.rawInput.slice(0, 24) || '随手记').trim()
      let body = cleaned ? intent.cleanedMarkdown || intent.rawInput : intent.rawInput
      if (cleaned && intent.suggestedLinks && intent.suggestedLinks.length > 0) {
        body = appendWikilinksSection(body, intent.suggestedLinks)
      }
      const cleanFolder = intent.topic && intent.topic !== '未分类' && intent.topic !== '全部' ? intent.topic : ''
      const { item } = await vault.createNote({
        title,
        topic: cleanFolder,
        tags: intent.tags && intent.tags.length > 0 ? intent.tags : ['随手记'],
        summary: intent.summary,
        markdown: body,
        sourceType: 'note',
        sourceRef: '随记悬浮胶囊记录',
      })
      setResponse({
        status: 'done',
        title: '已入库',
        text: `已保存为笔记 **[[${item.title}]]**（${item.topic || '根目录'}）。`,
        onDismiss: resetPanel,
        actions: [
          {
            id: 'open-main',
            label: '在主界面查看',
            primary: true,
            onClick: () => openMainWorkspace(),
          },
          {
            id: 'close-ok',
            label: '完成',
            onClick: resetPanel,
          },
        ],
      })
    },
    [resetPanel],
  )

  const handleIngestPaths = useCallback(
    async (paths: string[]) => {
      if (paths.length === 0) return
      setBusy(true)
      setResponse({
        status: 'streaming',
        title: `正在解析 ${paths.length} 个文件…`,
        text: '常见格式零会话转写；未知或复杂格式自动交由后台 Agent 工具解析。',
        onDismiss: resetPanel,
      })

      const savedTitles: string[] = []
      const errors: string[] = []
      for (const p of paths) {
        await ingest.ingestFilePath(p, '', {
          onUpdate: () => {},
          onComplete: (item: KnowledgeItem) => {
            savedTitles.push(item.title)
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
    [resetPanel],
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
          onComplete: (item) => savedTitles.push(item.title),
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
    [resetPanel],
  )

  // Listen for native Helper `window.dshFloating.onFilesDropped(paths)`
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

  const handleSubmitText = useCallback(
    async (rawText: string) => {
      const trimmed = rawText.trim()
      if (!trimmed || busy) return
      setInputVal('')

      // Direct URL drop/paste -> immediately fetch & transcribe
      if (isLikelyUrl(trimmed)) {
        setBusy(true)
        setResponse({
          status: 'streaming',
          title: '正在抓取网页并转写…',
          text: trimmed,
          onDismiss: resetPanel,
        })
        try {
          const item = await ingest.ingestUrl(trimmed, '', { onUpdate: () => {} })
          setResponse({
            status: item.status === 'ready' ? 'done' : 'error',
            title: item.status === 'ready' ? '网页已转写入库' : '网页抓取失败',
            text: item.status === 'ready' ? `已保存笔记 **[[${item.title}]]**。\n\n${item.summary}` : item.errorMessage || '失败',
            onDismiss: resetPanel,
            actions: [
              { id: 'open', label: '在主界面查看', primary: true, onClick: () => openMainWorkspace() },
              { id: 'close', label: '完成', onClick: resetPanel },
            ],
          })
        } finally {
          setBusy(false)
        }
        return
      }

      // Auto-intent classification via pure stateless auxiliary LLM (ZERO sessions!)
      setBusy(true)
      setResponse({
        status: 'streaming',
        title: '识别意图（记录 / 问答）…',
        text: '',
        onDismiss: resetPanel,
      })

      try {
        const titles = vault.getIndex().items.map((x) => x.title)
        const folders = vault.getFolders()
        const classified = await classifyCapsuleIntent(trimmed, titles, folders)
        setBusy(false)

        if (classified.intent === 'qa') {
          await runQaTurn(classified.refinedQuestion || trimmed)
          return
        }

        // Intent = 'note': ALWAYS ask explicit user confirmation before saving!
        const linksPreview =
          classified.suggestedLinks && classified.suggestedLinks.length > 0
            ? `\n\n**推荐双链**：${classified.suggestedLinks.map((l) => `[[${l}]]`).join(' · ')}`
            : ''
        const folderLabel = classified.topic && classified.topic !== '未分类' ? classified.topic : '根目录'
        const previewMd = `**${classified.title || '随手记'}** · \`${folderLabel}\`\n\n${
          classified.cleanedMarkdown || trimmed
        }${linksPreview}`

        setResponse({
          status: 'confirm',
          title: '识别为「记录 / 转录」，确认入库方式',
          text: previewMd,
          onDismiss: resetPanel,
          actions: [
            {
              id: 'save-clean',
              label: '整理并加双链入库',
              primary: true,
              onClick: () => void confirmSaveNote(classified, true),
            },
            {
              id: 'save-raw',
              label: '原文保存',
              onClick: () => void confirmSaveNote(classified, false),
            },
            {
              id: 'switch-qa',
              label: '改作问答',
              onClick: () => void runQaTurn(trimmed),
            },
            {
              id: 'cancel',
              label: '取消',
              onClick: resetPanel,
            },
          ],
        })
      } catch (err) {
        setBusy(false)
        setResponse({
          status: 'error',
          title: '意图识别失败',
          text: err instanceof Error ? err.message : String(err),
          onDismiss: resetPanel,
        })
      }
    },
    [busy, confirmSaveNote, resetPanel, runQaTurn],
  )

  const renderVisualBlock = useCallback(
    (payload: VisualBlockPayload, idx: number) =>
      renderGenuiVisualBlock(payload, idx, qaSessionId || undefined),
    [qaSessionId],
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
        value={inputVal}
        onChange={setInputVal}
        onSubmit={handleSubmitText}
        onStop={() => {
          if (qaSessionId) void sessionMgr.cancelSession(qaSessionId)
          setBusy(false)
        }}
        placeholder={dragActive ? '松开文件立即转写入「随记」…' : '说想法、问知识库，或拖入任意文件…'}
        isRunning={busy}
        autoFocus
        showVoice
        elevated
        locale="zh"
        response={response}
        responsePlacement="below"
        renderVisualBlock={renderVisualBlock}
        leading={
          <button
            type="button"
            className="sj-capsule-drag-grip"
            title="拖动悬浮胶囊（双击打开主界面）"
            aria-label="拖动悬浮胶囊"
            onMouseDown={(e) => {
              if (e.button !== 0 || e.detail >= 2) return
              window.dshFloating?.startDrag?.()
              void window.DSHApp?.window?.startDrag?.().catch(() => {})
            }}
            onDoubleClick={() => openMainWorkspace(qaSessionId)}
          >
            <span className="sj-grip-dots" aria-hidden="true" />
          </button>
        }
        trailingExtra={
          <button
            type="button"
            className="sj-capsule-close"
            title="收起 (Esc)"
            aria-label="收起悬浮胶囊"
            onClick={closeCapsule}
          >
            ×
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
