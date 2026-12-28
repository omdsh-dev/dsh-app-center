/**
 * 智能截图 (`snap-pilot`) — Lightweight Snipaste/CleanShot-Grade Floating Screenshot Tool
 *
 * Design philosophy:
 *   - Floating / Hotkey-Only (`Alt+Shift+S` region, `Alt+Shift+A` fullscreen)
 *   - Edge-to-edge zero-double-border native macOS surface
 *   - Screenshot canvas owns ~80% of the viewport
 *   - Single crisp Snipaste-style horizontal toolbar (annotate + Pin / Save / Copy / Recapture / Close)
 *   - Compact hairline-separated bottom AI quick bar (inline prompt + Voice + built-in & live plugin chips)
 *   - Ephemeral by default: NO permanent gallery or stale sessions; auto-deletes temporary hidden Agent
 *     session on close/Esc/recapture; user explicitly promotes to DSH only via 「保存到 DSH 主会话」!
 */
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { VoiceButton } from '@deepseek-ai/dsh-app-ui'
import {
  BUILTIN_QUICK_ACTIONS,
  buildScreenshotActionInvokePayload,
  formatActionResultPreview,
  formatCompactPluginChipLabel,
  getBuiltinQuickAction,
  normalizePluginActions,
} from './action-hub.ts'
import { ANNOTATION_COLORS, STROKE_WIDTHS } from './annotation-engine.ts'
import { EphemeralResultSheet } from './components/EphemeralResultSheet.tsx'
import { initGenuiAssetBase } from './components/GenuiVisualBlock.tsx'
import {
  ArrowToolIcon,
  CheckSmallIcon,
  ClipboardIcon,
  CloseSmallIcon,
  CopySmallIcon,
  CropIcon,
  HighlightToolIcon,
  MosaicToolIcon,
  PinIcon,
  PointerSelectIcon,
  RectToolIcon,
  RefreshIcon,
  RegionCaptureIcon,
  SaveIcon,
  ScreenCaptureIcon,
  SendArrowIcon,
  ShieldAlertIcon,
  TextToolIcon,
  UndoIcon,
} from './components/Icons.tsx'
import { SnapCanvas, type SnapCanvasHandle } from './components/SnapCanvas.tsx'
import {
  cleanupEphemeralAgentSession,
  computePinStickerSize,
  computeStudioWindowSize,
  copyPngToClipboard,
  createEphemeralId,
  guessMimeTypeFromPath,
  loadPreCapturedLatest,
  makeEphemeralCapture,
  normalizeDataUrlToPng,
  readFileAsDataUrl,
  saveCsvWithDialog,
  savePngWithDialog,
  syncTempCaptureToDisk,
  toDataUrl,
} from './ephemeral-store.ts'
import { serializeTableToCsv } from './table-utils.ts'
import type {
  AnnotationTool,
  BuiltinQuickActionId,
  CaptureSource,
  EphemeralCapture,
  EphemeralResultState,
  ExtractedTable,
  PermissionErrorState,
  PluginScreenshotAction,
} from './types.ts'
import {
  runEphemeralAgentTurn,
  runVisionOcr,
  runVisionTableExtract,
  runVisionTranslate,
  saveToDshMainSession,
} from './vision-ai.ts'

const STUDIO_W = 760
const STUDIO_H = 520

interface SnapPilotAppSettings {
  saveDir: string
  defaultCaptureMode: 'region' | 'screen'
  autoCopyClipboard: boolean
  pinOpacity: number
}

const DEFAULT_SNAP_SETTINGS: SnapPilotAppSettings = {
  saveDir: '',
  defaultCaptureMode: 'region',
  autoCopyClipboard: true,
  pinOpacity: 100,
}

function parseSnapSettings(raw: Record<string, unknown> | undefined): SnapPilotAppSettings {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_SNAP_SETTINGS }
  const saveDir = typeof raw.saveDir === 'string' ? raw.saveDir.trim() : ''
  const defaultCaptureMode: 'region' | 'screen' =
    raw.defaultCaptureMode === 'fullscreen' || raw.defaultCaptureMode === 'screen'
      ? 'screen'
      : 'region'
  const autoCopyClipboard =
    typeof raw.autoCopyClipboard === 'boolean' ? raw.autoCopyClipboard : true
  const rawOpacity = Number(raw.pinOpacity)
  const pinOpacity =
    Number.isFinite(rawOpacity) ? Math.max(50, Math.min(100, Math.round(rawOpacity))) : 100
  return { saveDir, defaultCaptureMode, autoCopyClipboard, pinOpacity }
}

const TOOLBAR_ANNOTATION_TOOLS: ReadonlyArray<{
  id: AnnotationTool
  label: string
  shortcut: string
  icon: React.FC<{ size?: number }>
}> = [
  { id: 'rect', label: '矩形', shortcut: 'R', icon: RectToolIcon },
  { id: 'arrow', label: '箭头', shortcut: 'A', icon: ArrowToolIcon },
  { id: 'highlight', label: '荧光笔', shortcut: 'H', icon: HighlightToolIcon },
  { id: 'mosaic', label: '马赛克', shortcut: 'M', icon: MosaicToolIcon },
  { id: 'text', label: '文字', shortcut: 'T', icon: TextToolIcon },
  { id: 'crop', label: '裁切', shortcut: 'C', icon: CropIcon },
  { id: 'select', label: '选择', shortcut: 'V', icon: PointerSelectIcon },
]

function requestWindowResize(width: number, height: number): void {
  const w = Math.max(200, Math.min(1160, Math.round(width)))
  const h = Math.max(140, Math.min(820, Math.round(height)))
  try {
    window.dshFloating?.resize?.(w, h)
  } catch {
    // ignore
  }
  void window.DSHApp?.floating?.resize?.(w, h, { animate: true }).catch(() => {})
}

function closeFloatingWindow(): void {
  try {
    window.dshFloating?.close?.()
  } catch {
    // ignore
  }
  void window.DSHApp?.floating?.close?.().catch(() => {})
}

function startWindowDrag(): void {
  try {
    window.dshFloating?.startDrag?.()
  } catch {
    // ignore
  }
  void window.DSHApp?.window?.startDrag?.().catch(() => {})
}

export function syncSnapPilotTheme(): void {
  const apply = (theme: 'light' | 'dark') => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    try {
      window.dshFloating?.setTheme?.(theme)
    } catch {
      // ignore
    }
  }
  try {
    const q = new URLSearchParams(window.location.search).get('theme')
    if (q === 'dark' || q === 'light') {
      apply(q)
    } else if (typeof window.matchMedia === 'function') {
      const mql = window.matchMedia('(prefers-color-scheme: dark)')
      apply(mql.matches ? 'dark' : 'light')
      mql.addEventListener?.('change', (ev) => {
        if (!new URLSearchParams(window.location.search).get('theme')) {
          apply(ev.matches ? 'dark' : 'light')
        }
      })
    }
  } catch {
    // ignore
  }
  window.addEventListener('message', (ev: MessageEvent) => {
    const data = ev.data as { type?: string; theme?: string } | null
    if (data?.type === 'dsh-theme' && (data.theme === 'dark' || data.theme === 'light')) {
      apply(data.theme)
    }
  })
}

export function SnapPilotApp() {
  const [capture, setCapture] = useState<EphemeralCapture | null>(null)
  const [bootLoading, setBootLoading] = useState<boolean>(() => {
    try {
      return new URLSearchParams(window.location.search).get('capture') === 'latest'
    } catch {
      return false
    }
  })
  const [capturing, setCapturing] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const [permissionErr, setPermissionErr] = useState<PermissionErrorState | null>(null)

  // Annotation toolbar state
  const [tool, setTool] = useState<AnnotationTool>('rect')
  const [color, setColor] = useState<string>(ANNOTATION_COLORS[0].value)
  const [strokeIdx, setStrokeIdx] = useState<number>(1)
  const [historyMeta, setHistoryMeta] = useState({
    canUndo: false,
    canRedo: false,
    count: 0,
    cropped: false,
  })
  const [copySuccess, setCopySuccess] = useState(false)

  // Open plugin actions + ephemeral AI result sheet
  const [pluginActions, setPluginActions] = useState<PluginScreenshotAction[]>([])
  const [loadingPlugins, setLoadingPlugins] = useState(false)
  const [busyKey, setBusyKey] = useState<string | null>(null)
  const [promptValue, setPromptValue] = useState('')
  const [result, setResult] = useState<EphemeralResultState | null>(null)
  const [savingToDsh, setSavingToDsh] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  // Frameless Pin to Desktop Sticker Mode
  const [pinMode, setPinMode] = useState<{
    dataUrl: string
    width: number
    height: number
    opacity: number
    showOpacityHud: boolean
  } | null>(null)

  const canvasRef = useRef<SnapCanvasHandle | null>(null)
  const promptInputRef = useRef<HTMLInputElement | null>(null)
  const ephemeralSessionIdRef = useRef<string | null>(null)
  const captureRef = useRef<EphemeralCapture | null>(null)
  const appSettingsRef = useRef<SnapPilotAppSettings>({ ...DEFAULT_SNAP_SETTINGS })
  const toastTimerRef = useRef<number | null>(null)
  const opacityHudTimerRef = useRef<number | null>(null)

  captureRef.current = capture
  const strokeWidth = STROKE_WIDTHS[strokeIdx] ?? 4

  const showToast = useCallback((msg: string) => {
    setToast(msg)
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2200)
  }, [])

  const disposeEphemeralSession = useCallback(() => {
    const sid = ephemeralSessionIdRef.current
    ephemeralSessionIdRef.current = null
    if (sid) {
      void cleanupEphemeralAgentSession(sid)
    }
  }, [])

  const handleCloseCleanly = useCallback(() => {
    disposeEphemeralSession()
    setResult(null)
    closeFloatingWindow()
  }, [disposeEphemeralSession])

  const refreshPluginActions = useCallback(async () => {
    const api = window.DSHApp?.screenshotActions
    if (!api?.list) return
    setLoadingPlugins(true)
    try {
      const res = await api.list()
      if (res?.ok && Array.isArray(res.actions)) {
        setPluginActions(normalizePluginActions(res.actions))
      }
    } catch {
      // ignore
    } finally {
      setLoadingPlugins(false)
    }
  }, [])

  useEffect(() => {
    initGenuiAssetBase()
    void refreshPluginActions()

    let alive = true
    let unsubSettings: (() => void) | undefined

    void (async () => {
      try {
        const raw = await window.DSHApp?.settings?.get?.()
        if (alive && raw) {
          appSettingsRef.current = parseSnapSettings(raw)
        }
      } catch {
        // ignore outside Bridge
      }
    })()

    if (typeof window.DSHApp?.settings?.onChange === 'function') {
      try {
        unsubSettings = window.DSHApp.settings.onChange((values) => {
          appSettingsRef.current = parseSnapSettings(values)
        })
      } catch {
        // ignore
      }
    }

    return () => {
      alive = false
      unsubSettings?.()
      disposeEphemeralSession()
    }
  }, [refreshPluginActions, disposeEphemeralSession])

  const loadNewImage = useCallback(
    async (params: {
      dataUrl: string
      source: CaptureSource
      title?: string
      width?: number
      height?: number
      savedPath?: string
    }): Promise<EphemeralCapture> => {
      disposeEphemeralSession()
      setResult(null)
      setPermissionErr(null)
      setPinMode(null)

      const normalized = await normalizeDataUrlToPng(params.dataUrl)
      const next = makeEphemeralCapture({
        dataUrl: normalized.dataUrl,
        width: params.width || normalized.width,
        height: params.height || normalized.height,
        source: params.source,
        title: params.title,
        filePath: params.savedPath,
      })
      setCapture(next)
      captureRef.current = next
      return next
    },
    [disposeEphemeralSession],
  )

  const handleScreenCapture = useCallback(
    async (
      mode: 'region' | 'screen',
      opts?: { closeOnCancel?: boolean; resizeToFit?: boolean },
    ): Promise<EphemeralCapture | null> => {
      const capApi = window.DSHApp?.capture
      if (!capApi?.screen) {
        showToast('未连接截屏服务，可按 ⌘V 粘贴或拖入图片')
        return null
      }
      setCapturing(true)
      setPermissionErr(null)
      let hidFloating = false
      let shouldStayHidden = false
      try {
        if (window.DSHApp?.floating?.hide) {
          await window.DSHApp.floating.hide().catch(() => {})
          hidFloating = true
          await new Promise((r) => window.setTimeout(r, 150))
        }
        const res = await capApi.screen({ mode, save: true, filename: 'latest.png' })
        if (res.cancelled) {
          if (opts?.closeOnCancel && !captureRef.current) {
            shouldStayHidden = true
            closeFloatingWindow()
          }
          return null
        }
        if (hidFloating && window.DSHApp?.floating?.show) {
          await window.DSHApp.floating.show().catch(() => {})
          hidFloating = false
        }
        if (!res.ok) {
          if (res.code === 'PERMISSION_DENIED') {
            setPermissionErr({
              code: res.code,
              permission: res.permission || 'screen-recording',
              message:
                res.error || '请在「系统设置 → 隐私与安全性 → 屏幕录制」授权 DSH App Center Helper。',
            })
            return null
          }
          showToast(res.error || '截屏失败')
          return null
        }
        if (!res.dataUrl) {
          showToast('未获取到截图图像')
          return null
        }
        const loaded = await loadNewImage({
          dataUrl: res.dataUrl,
          source: mode,
          width: res.width,
          height: res.height,
          savedPath: res.savedPath,
        })
        if (appSettingsRef.current.autoCopyClipboard) {
          void copyPngToClipboard(loaded.dataUrl).catch(() => {})
        }
        if (pinMode || opts?.resizeToFit) {
          const sz = computeStudioWindowSize(loaded.width, loaded.height)
          requestWindowResize(sz.width, sz.height)
        }
        return loaded
      } catch (err) {
        showToast(err instanceof Error ? err.message : '截屏失败')
        return null
      } finally {
        if (hidFloating && !shouldStayHidden && window.DSHApp?.floating?.show) {
          await window.DSHApp.floating.show().catch(() => {})
        }
        setCapturing(false)
      }
    },
    [loadNewImage, pinMode, showToast],
  )

  const handlePasteClipboard = useCallback(async () => {
    try {
      const clip = await window.DSHApp?.capture?.clipboard?.()
      if (clip?.ok && clip.imageDataUrl) {
        await loadNewImage({ dataUrl: clip.imageDataUrl, source: 'clipboard' })
        showToast('已粘贴剪贴板图片')
        return
      }
      if (clip?.ok && clip.files?.[0] && window.DSHApp?.system?.readFile) {
        const first = clip.files[0]
        const readRes = await window.DSHApp.system.readFile({ path: first, encoding: 'base64' })
        if (readRes?.ok && readRes.content) {
          await loadNewImage({
            dataUrl: toDataUrl(readRes.content, guessMimeTypeFromPath(first)),
            source: 'clipboard',
            title: readRes.name.replace(/\.[^.]+$/, ''),
          })
          showToast('已导入剪贴板图片文件')
          return
        }
      }
    } catch {
      // fallback to browser clipboard
    }

    try {
      if (navigator.clipboard?.read) {
        const items = await navigator.clipboard.read()
        for (const ci of items) {
          const imgType = ci.types.find((t) => t.startsWith('image/'))
          if (imgType) {
            const blob = await ci.getType(imgType)
            const url = await readFileAsDataUrl(new File([blob], 'clip.png', { type: imgType }))
            await loadNewImage({ dataUrl: url, source: 'clipboard' })
            showToast('已粘贴剪贴板图片')
            return
          }
        }
      }
    } catch {
      // ignore
    }
    showToast('剪贴板中未检测到图片')
  }, [loadNewImage, showToast])

  // Instant image boot: load pre-captured `latest.png` from Host `preCapture` flow,
  // OR immediately trigger region capture if opened directly without a fresh capture!
  const bootInitRef = useRef(false)
  useEffect(() => {
    if (bootInitRef.current) return
    bootInitRef.current = true
    void (async () => {
      let captureParam: string | null = null
      try {
        captureParam = new URLSearchParams(window.location.search).get('capture')
      } catch {
        captureParam = null
      }

      if (captureParam === 'latest') {
        const latest = await loadPreCapturedLatest()
        if (latest) {
          const loaded = await loadNewImage({
            dataUrl: latest.dataUrl,
            source: latest.mode,
            width: latest.width,
            height: latest.height,
            savedPath: latest.savedPath,
          })
          if (appSettingsRef.current.autoCopyClipboard) {
            void copyPngToClipboard(loaded.dataUrl).catch(() => {})
          }
          setBootLoading(false)
          return
        }
        setBootLoading(false)
      }

      // Load settings first so defaultCaptureMode is honored on direct open
      try {
        const rawSettings = await window.DSHApp?.settings?.get?.()
        if (rawSettings) {
          appSettingsRef.current = parseSnapSettings(rawSettings)
        }
      } catch {
        // ignore
      }

      // Direct fallback open without `?capture=latest`: immediately start native capture
      // (quietly closing if user cancels with Esc), unless running outside DSH Bridge.
      if (window.DSHApp?.capture?.screen) {
        await handleScreenCapture(appSettingsRef.current.defaultCaptureMode, {
          closeOnCancel: true,
          resizeToFit: true,
        })
      }
      setBootLoading(false)
    })()
  }, [handleScreenCapture, loadNewImage])

  // Global hotkeys (`Alt+Shift+S` region, `Alt+Shift+A` fullscreen)
  useEffect(() => {
    const unsub = window.DSHApp?.hotkey?.onTrigger?.((payload) => {
      if (payload?.preCapture) {
        void loadPreCapturedLatest().then((latest) => {
          if (latest) {
            void loadNewImage({
              dataUrl: latest.dataUrl,
              source: latest.mode,
              width: latest.width,
              height: latest.height,
              savedPath: latest.savedPath,
            })
          }
        })
        return
      }
      if (payload?.id === 'snap-pilot-fullscreen') {
        void handleScreenCapture('screen', { resizeToFit: true })
      } else if (payload?.id === 'snap-pilot-region') {
        void handleScreenCapture('region', { resizeToFit: true })
      }
    })
    return () => unsub?.()
  }, [handleScreenCapture, loadNewImage])

  // Native drag-drop file paths
  useEffect(() => {
    const unsub = window.dshFloating?.onFilesDropped?.((paths) => {
      const first = paths?.[0]
      if (!first || !window.DSHApp?.system?.readFile) return
      void window.DSHApp.system
        .readFile({ path: first, encoding: 'base64', maxBytes: 25 * 1024 * 1024 })
        .then((res) => {
          if (res?.ok && res.content) {
            void loadNewImage({
              dataUrl: toDataUrl(res.content, guessMimeTypeFromPath(first)),
              source: 'drop',
              title: res.name.replace(/\.[^.]+$/, ''),
            })
          }
        })
    })
    return () => unsub?.()
  }, [loadNewImage])

  // Global Cmd+V paste + Escape close
  useEffect(() => {
    const onPaste = (ev: ClipboardEvent) => {
      const target = ev.target as HTMLElement | null
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return
      const items = ev.clipboardData?.items
      if (items) {
        for (let i = 0; i < items.length; i += 1) {
          if (items[i].type.startsWith('image/')) {
            const file = items[i].getAsFile()
            if (file) {
              ev.preventDefault()
              void readFileAsDataUrl(file).then((url) =>
                loadNewImage({ dataUrl: url, source: 'clipboard' }).then(() =>
                  showToast('已粘贴剪贴板图片'),
                ),
              )
              return
            }
          }
        }
      }
      if (!ev.clipboardData?.getData('text/plain')) {
        void handlePasteClipboard()
      }
    }

    const onKeyDown = (ev: KeyboardEvent) => {
      const tag = (ev.target as HTMLElement | null)?.tagName
      if (ev.key === 'Escape') {
        if (pinMode) {
          setPinMode(null)
          requestWindowResize(STUDIO_W, STUDIO_H)
        } else if (result && tag !== 'INPUT') {
          disposeEphemeralSession()
          setResult(null)
        } else {
          handleCloseCleanly()
        }
        return
      }
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      const k = ev.key.toLowerCase()
      if (!ev.metaKey && !ev.ctrlKey && !ev.altKey && captureRef.current && !pinMode) {
        const matched = TOOLBAR_ANNOTATION_TOOLS.find((t) => t.shortcut.toLowerCase() === k)
        if (matched) setTool(matched.id)
      }
    }

    window.addEventListener('paste', onPaste)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('paste', onPaste)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [handlePasteClipboard, loadNewImage, showToast, pinMode, result, disposeEphemeralSession, handleCloseCleanly])

  // Export composited PNG & sync single temp PNG to disk for plugin/Agent/DSH handoff
  const prepareImageForHandoff = useCallback(async () => {
    const cap = captureRef.current
    if (!cap) return null
    const exported = canvasRef.current?.exportAnnotatedPng()
    const pngDataUrl = exported?.dataUrl || cap.dataUrl
    const width = exported?.width || cap.width
    const height = exported?.height || cap.height
    const hasAnnotations = Boolean(exported?.hasAnnotations)
    const imagePath = await syncTempCaptureToDisk({
      capture: cap,
      pngDataUrl,
      width,
      height,
    })
    return { capture: { ...cap, filePath: imagePath }, pngDataUrl, imagePath, width, height, hasAnnotations }
  }, [])

  const handleCopyPng = useCallback(async () => {
    const cap = captureRef.current
    if (!cap) return
    const exported = canvasRef.current?.exportAnnotatedPng()
    const ok = await copyPngToClipboard(exported?.dataUrl || cap.dataUrl)
    if (ok) {
      setCopySuccess(true)
      showToast('已复制 PNG 到剪贴板')
      setTimeout(() => setCopySuccess(false), 1600)
    } else {
      showToast('复制失败，请点击保存')
    }
  }, [showToast])

  const handleSavePng = useCallback(async () => {
    const cap = captureRef.current
    if (!cap) return
    const exported = canvasRef.current?.exportAnnotatedPng()
    const saved = await savePngWithDialog(
      exported?.dataUrl || cap.dataUrl,
      `${cap.title.replace(/[\\/:*?"<>|]/g, '_')}.png`,
      appSettingsRef.current.saveDir,
    )
    if (saved) showToast('已保存截图 PNG')
  }, [showToast])

  const enterPinStickerMode = useCallback(() => {
    const cap = captureRef.current
    if (!cap) return
    const exported = canvasRef.current?.exportAnnotatedPng()
    const dataUrl = exported?.dataUrl || cap.dataUrl
    const width = exported?.width || cap.width
    const height = exported?.height || cap.height
    const size = computePinStickerSize(width, height)
    const initialOpacity = Math.max(0.5, Math.min(1, appSettingsRef.current.pinOpacity / 100))
    setPinMode({ dataUrl, width, height, opacity: initialOpacity, showOpacityHud: false })
    requestWindowResize(size.width, size.height)
  }, [])

  const exitPinStickerMode = useCallback(() => {
    setPinMode(null)
    requestWindowResize(STUDIO_W, STUDIO_H)
  }, [])

  // Run ephemeral hidden Agent prompt
  const runAgentInstruction = useCallback(
    async (instruction: string, opts?: { title?: string; busyId?: string }): Promise<string> => {
      const prepared = await prepareImageForHandoff()
      if (!prepared) {
        showToast('请先截屏或粘贴一张图片')
        return ''
      }

      const started = Date.now()
      const resId = createEphemeralId('res')
      const title = opts?.title || instruction.slice(0, 26)
      setBusyKey(opts?.busyId || 'agent-prompt')
      setResult({
        id: resId,
        kind: 'agent',
        sourceLabel: 'AI 助手',
        title,
        status: 'running',
        promptUsed: instruction,
        text: '',
      })

      try {
        const res = await runEphemeralAgentTurn({
          existingSessionId: ephemeralSessionIdRef.current,
          capture: prepared.capture,
          imagePath: prepared.imagePath,
          imageDataUrl: prepared.pngDataUrl,
          hasAnnotations: prepared.hasAnnotations,
          instruction,
          onSessionCreated: (sid) => {
            ephemeralSessionIdRef.current = sid
          },
          onDelta: ({ text, toolName }) => {
            setResult((prev) =>
              prev && prev.id === resId
                ? { ...prev, text, liveToolName: toolName }
                : prev,
            )
          },
        })
        setResult({
          id: resId,
          kind: 'agent',
          sourceLabel: 'AI 助手',
          title,
          status: 'done',
          promptUsed: instruction,
          text: res.replyText || '已完成。',
          durationMs: Date.now() - started,
        })
        return res.replyText
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err)
        setResult({
          id: resId,
          kind: 'agent',
          sourceLabel: 'AI 助手',
          title,
          status: 'error',
          promptUsed: instruction,
          text: '',
          error: msg,
          durationMs: Date.now() - started,
        })
        return ''
      } finally {
        setBusyKey(null)
      }
    },
    [prepareImageForHandoff, showToast],
  )

  const handleRunBuiltinAction = useCallback(
    async (actionId: BuiltinQuickActionId, extraPrompt?: string): Promise<string> => {
      const def = getBuiltinQuickAction(actionId)
      const prepared = await prepareImageForHandoff()
      if (!prepared) {
        showToast('请先截屏或粘贴一张图片')
        return ''
      }

      if (def.tier === 'agent-ptc') {
        const prompt = extraPrompt?.trim()
          ? `${def.promptTemplate}\n\n用户补充：${extraPrompt.trim()}`
          : def.promptTemplate
        return runAgentInstruction(prompt, { title: def.label, busyId: `builtin:${actionId}` })
      }

      // Tier-1 Zero-Session Pure-LLM Vision
      const started = Date.now()
      const resId = createEphemeralId('vis')
      const kindMap: Record<string, EphemeralResultState['kind']> = {
        ocr: 'vision-ocr',
        'table-csv': 'vision-table',
        translate: 'vision-translate',
      }
      setBusyKey(`builtin:${actionId}`)
      setResult({
        id: resId,
        kind: kindMap[actionId] || 'vision-ocr',
        sourceLabel: '画面识别',
        title: def.label,
        status: 'running',
        promptUsed: def.label,
        text: '',
      })

      try {
        if (actionId === 'ocr') {
          const text = await runVisionOcr(prepared.pngDataUrl, prepared.imagePath)
          setCapture((prev) => (prev ? { ...prev, ocrText: text } : prev))
          setResult({
            id: resId,
            kind: 'vision-ocr',
            sourceLabel: '提取文字',
            title: def.label,
            status: 'done',
            promptUsed: '识别截图中的全部文字',
            text,
            durationMs: Date.now() - started,
          })
          return text
        }
        if (actionId === 'table-csv') {
          const { table, rawText } = await runVisionTableExtract(prepared.pngDataUrl)
          const text = table ? serializeTableToCsv(table) : rawText
          setResult({
            id: resId,
            kind: 'vision-table',
            sourceLabel: '识别表格',
            title: table?.title || def.label,
            status: 'done',
            promptUsed: '提取截图中的表格数据',
            text,
            table: table || undefined,
            durationMs: Date.now() - started,
          })
          return text
        }
        const translated = await runVisionTranslate(prepared.pngDataUrl)
        setResult({
          id: resId,
          kind: 'vision-translate',
          sourceLabel: '双语翻译',
          title: def.label,
          status: 'done',
          promptUsed: '双语视觉翻译截图内容',
          text: translated,
          durationMs: Date.now() - started,
        })
        return translated
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err)
        setResult({
          id: resId,
          kind: kindMap[actionId] || 'vision-ocr',
          sourceLabel: '画面识别',
          title: def.label,
          status: 'error',
          text: '',
          error: msg,
          durationMs: Date.now() - started,
        })
        return ''
      } finally {
        setBusyKey(null)
      }
    },
    [prepareImageForHandoff, runAgentInstruction, showToast],
  )

  const handleRunPluginAction = useCallback(
    async (action: PluginScreenshotAction) => {
      const api = window.DSHApp?.screenshotActions
      if (!api?.invoke) {
        showToast('跨插件动作服务暂不可用')
        return
      }
      const prepared = await prepareImageForHandoff()
      if (!prepared) {
        showToast('请先截屏或粘贴一张图片')
        return
      }
      const started = Date.now()
      const resId = createEphemeralId('plg')
      setBusyKey(`plugin:${action.id}`)
      setResult({
        id: resId,
        kind: 'plugin',
        sourceLabel: action.sourceName,
        title: action.label,
        status: 'running',
        promptUsed: promptValue.trim() || action.displayBadge,
        text: `正在发送到 ${action.displayBadge}…`,
      })

      try {
        const payload = buildScreenshotActionInvokePayload({
          imagePath: prepared.imagePath,
          imageDataUrl: prepared.pngDataUrl,
          prompt: promptValue.trim() || undefined,
          ocrText: prepared.capture.ocrText,
          width: prepared.width,
          height: prepared.height,
        })
        const res = await api.invoke(action.id, payload)
        if (!res.ok) throw new Error(res.error || `调用 ${action.displayBadge} 失败`)
        setResult({
          id: resId,
          kind: 'plugin',
          sourceLabel: action.sourceName,
          title: action.label,
          status: 'done',
          promptUsed: promptValue.trim() || action.displayBadge,
          text: formatActionResultPreview(res.result),
          durationMs: res.durationMs || Date.now() - started,
        })
        showToast(`已完成：${action.displayBadge}`)
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err)
        setResult({
          id: resId,
          kind: 'plugin',
          sourceLabel: action.sourceName,
          title: action.label,
          status: 'error',
          text: '',
          error: msg,
          durationMs: Date.now() - started,
        })
      } finally {
        setBusyKey(null)
      }
    },
    [prepareImageForHandoff, promptValue, showToast],
  )

  const handleSaveToDsh = useCallback(async () => {
    if (!result) return
    const prepared = await prepareImageForHandoff()
    if (!prepared) return
    setSavingToDsh(true)
    try {
      const session = await saveToDshMainSession({
        capture: prepared.capture,
        imagePath: prepared.imagePath,
        promptUsed: result.promptUsed,
        resultText: result.text,
        resultTitle: result.title,
      })
      setResult((prev) =>
        prev
          ? {
              ...prev,
              savedDshSessionId: session.sessionId,
              savedDshSessionTitle: session.title,
            }
          : prev,
      )
      showToast('已保存到 DSH 主会话')
    } catch (err) {
      showToast(err instanceof Error ? err.message : '保存到 DSH 主会话失败')
    } finally {
      setSavingToDsh(false)
    }
  }, [prepareImageForHandoff, result, showToast])

  const handleExportCsv = useCallback(
    async (table: ExtractedTable) => {
      const csv = serializeTableToCsv(table, { includeBom: true })
      const saved = await saveCsvWithDialog(
        csv,
        `${(table.title || 'table').replace(/[\\/:*?"<>|]/g, '_')}.csv`,
        appSettingsRef.current.saveDir,
      )
      if (saved) showToast('已导出 CSV 文件')
    },
    [showToast],
  )

  // Register `captureAndAnalyze` UI-RPC capability handler
  useEffect(() => {
    const cap = window.DSHApp?.capabilities
    if (!cap?.registerHandler) return
    const unsub = cap.registerHandler<
      { mode?: 'region' | 'screen' | 'latest'; action?: string; prompt?: string },
      Record<string, unknown>
    >('captureAndAnalyze', async (input) => {
      const mode = input?.mode || appSettingsRef.current.defaultCaptureMode
      const action = (input?.action || 'ocr') as BuiltinQuickActionId | 'prompt'
      let target = captureRef.current
      if (mode === 'region' || mode === 'screen') {
        target = await handleScreenCapture(mode)
        if (!target) {
          return {
            captureId: '',
            title: '',
            filePath: '',
            width: 0,
            height: 0,
            action,
            analysisText: '',
            cancelled: true,
          }
        }
      }
      if (!target) {
        throw new Error('当前画布无截图，请传入 region 或 screen 截屏模式')
      }
      const analysisText =
        action === 'prompt'
          ? await runAgentInstruction(input?.prompt?.trim() || '请分析这张截图的核心内容。')
          : await handleRunBuiltinAction(action, input?.prompt)
      return {
        captureId: target.id,
        title: target.title,
        filePath: target.filePath || 'data/captures/latest.png',
        width: target.width,
        height: target.height,
        action,
        analysisText,
        cancelled: false,
      }
    })
    return () => unsub()
  }, [handleScreenCapture, handleRunBuiltinAction, runAgentInstruction])

  // --- Mode B: True Frameless Pin to Desktop Sticker ---
  if (pinMode) {
    return (
      <div
        className="sp-sticker-root"
        style={{ opacity: pinMode.opacity }}
        onMouseDown={(e) => {
          if ((e.target as HTMLElement).closest('button')) return
          startWindowDrag()
        }}
        onWheel={(e) => {
          e.preventDefault()
          const delta = e.deltaY < 0 ? 0.06 : -0.06
          setPinMode((prev) =>
            prev
              ? {
                  ...prev,
                  opacity: Math.max(0.35, Math.min(1, Number((prev.opacity + delta).toFixed(2)))),
                  showOpacityHud: true,
                }
              : null,
          )
          if (opacityHudTimerRef.current !== null) window.clearTimeout(opacityHudTimerRef.current)
          opacityHudTimerRef.current = window.setTimeout(() => {
            setPinMode((prev) => (prev ? { ...prev, showOpacityHud: false } : null))
          }, 1100)
        }}
      >
        <img src={pinMode.dataUrl} alt="桌面贴图" className="sp-sticker-img" draggable={false} />
        <div className="sp-sticker-pill">
          <button
            type="button"
            className="sp-sticker-btn"
            title="复制 PNG"
            onClick={() => void copyPngToClipboard(pinMode.dataUrl).then(() => showToast('已复制 PNG'))}
          >
            <CopySmallIcon size={12} />
            <span>复制</span>
          </button>
          <button type="button" className="sp-sticker-btn" title="回到标注视图" onClick={exitPinStickerMode}>
            <span>标注</span>
          </button>
          <button
            type="button"
            className="sp-sticker-btn is-icon"
            title="关闭贴图 (Esc)"
            aria-label="关闭贴图"
            onClick={handleCloseCleanly}
          >
            <CloseSmallIcon size={12} />
          </button>
        </div>
        {pinMode.showOpacityHud && (
          <div className="sp-sticker-opacity dsh-num">{Math.round(pinMode.opacity * 100)}%</div>
        )}
        {toast && <div className="sp-toast">{toast}</div>}
      </div>
    )
  }

  const isRunning = busyKey !== null
  const showDrawStyleControls =
    tool === 'rect' || tool === 'arrow' || tool === 'highlight' || tool === 'text'

  // --- Mode A: Lightweight Snipaste / CleanShot Screenshot Overlay ---
  return (
    <div
      className={`sp-shell ${dragOver ? 'is-drag-over' : ''}`}
      onDragOver={(e) => {
        e.preventDefault()
        if (!dragOver) setDragOver(true)
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDragOver(false)
      }}
      onDrop={(e) => {
        e.preventDefault()
        setDragOver(false)
        const file = Array.from(e.dataTransfer?.files || []).find((f) => f.type.startsWith('image/'))
        if (file) {
          void readFileAsDataUrl(file).then((url) =>
            loadNewImage({ dataUrl: url, source: 'drop', title: file.name.replace(/\.[^.]+$/, '') }),
          )
        }
      }}
    >
      {/* Slim macOS Permission Banner (only if Screen Recording denied) */}
      {permissionErr && (
        <div className="sp-perm-strip" role="alert">
          <ShieldAlertIcon size={14} />
          <span className="sp-perm-text">{permissionErr.message}</span>
          <button type="button" className="sp-mini-link is-accent" onClick={() => void handleScreenCapture('region')}>
            重试
          </button>
          <button
            type="button"
            className="sp-icon-btn"
            aria-label="关闭提示"
            onClick={() => setPermissionErr(null)}
          >
            <CloseSmallIcon size={12} />
          </button>
        </div>
      )}

      {/* Main Workspace (~80% height): Screenshot Canvas + Optional Collapsible Ephemeral Result Sheet */}
      <div className="sp-stage-row">
        {capture ? (
          <SnapCanvas
            ref={canvasRef}
            captureId={capture.id}
            imageDataUrl={capture.dataUrl}
            tool={tool}
            color={color}
            strokeWidth={strokeWidth}
            onHistoryMetaChange={setHistoryMeta}
            onToolAutoSwitch={setTool}
            onStatusToast={showToast}
            onStartWindowDrag={startWindowDrag}
          />
        ) : bootLoading ? (
          <div className="sp-empty-stage">
            <div className="sp-canvas-loading">正在载入截图…</div>
          </div>
        ) : (
          <div
            className="sp-empty-stage"
            onMouseDown={(e) => {
              if ((e.target as HTMLElement).closest('button')) return
              startWindowDrag()
            }}
          >
            <div className="sp-empty-head">
              <div className="sp-empty-title">随时截屏，即标即用</div>
              <div className="sp-empty-hint">
                按 <kbd className="sp-kbd">⌥⇧S</kbd> 框选区域、<kbd className="sp-kbd">⌥⇧A</kbd> 截取全屏，或直接 <kbd className="sp-kbd">⌘V</kbd> 粘贴 / 拖入图片
              </div>
            </div>
            <div className="sp-empty-actions">
              <button
                type="button"
                className="sp-btn sp-btn-primary"
                disabled={capturing}
                onClick={() => void handleScreenCapture('region', { resizeToFit: true })}
              >
                <RegionCaptureIcon size={15} />
                <span>{capturing ? '截屏中…' : '区域截图'}</span>
                <kbd className="sp-kbd is-on-primary">⌥⇧S</kbd>
              </button>
              <button
                type="button"
                className="sp-btn"
                disabled={capturing}
                onClick={() => void handleScreenCapture('screen', { resizeToFit: true })}
              >
                <ScreenCaptureIcon size={15} />
                <span>全屏截图</span>
                <kbd className="sp-kbd">⌥⇧A</kbd>
              </button>
              <button type="button" className="sp-btn" onClick={() => void handlePasteClipboard()}>
                <ClipboardIcon size={15} />
                <span>粘贴剪贴板</span>
                <kbd className="sp-kbd">⌘V</kbd>
              </button>
            </div>
          </div>
        )}

        {result && (
          <EphemeralResultSheet
            result={result}
            savingToDsh={savingToDsh}
            onSaveToDsh={handleSaveToDsh}
            onOpenSavedDshSession={async (sid) => {
              await window.DSHApp?.dsh?.openSession?.(sid)
              closeFloatingWindow()
            }}
            onExportCsv={handleExportCsv}
            onClose={() => {
              disposeEphemeralSession()
              setResult(null)
            }}
            onStatusToast={showToast}
          />
        )}
      </div>

      {/* Single Crisp Horizontal Screenshot Toolbar (Snipaste / CleanShot Style) */}
      <div
        className="sp-main-toolbar"
        role="toolbar"
        aria-label="截图标注与操作栏"
        onMouseDown={(e) => {
          if ((e.target as HTMLElement).closest('button')) return
          startWindowDrag()
        }}
      >
        {/* Left: Snipaste-style compact icon-only annotation tools (fits 1 single row at 760px!) */}
        <div className="sp-tb-group">
          {TOOLBAR_ANNOTATION_TOOLS.map((t) => {
            const Icon = t.icon
            const active = Boolean(capture) && tool === t.id
            return (
              <button
                key={t.id}
                type="button"
                className={`sp-tb-icon sp-tb-tool-icon ${active ? 'is-active' : ''}`}
                disabled={!capture}
                title={`${t.label} (${t.shortcut})`}
                aria-label={`${t.label} (${t.shortcut})`}
                aria-pressed={active}
                onClick={() => setTool(t.id)}
              >
                <Icon size={15} />
              </button>
            )
          })}

          <button
            type="button"
            className="sp-tb-icon"
            disabled={!capture || !historyMeta.canUndo}
            title="撤销 (⌘Z)"
            aria-label="撤销"
            onClick={() => canvasRef.current?.undo()}
          >
            <UndoIcon size={14} />
          </button>

          {capture && showDrawStyleControls && (
            <>
              <span className="sp-tb-sep" aria-hidden="true" />
              <div className="sp-tb-swatches" role="group" aria-label="颜色与线宽">
                {ANNOTATION_COLORS.slice(0, 5).map((sw) => (
                  <button
                    key={sw.id}
                    type="button"
                    className={`sp-swatch-btn ${color === sw.value ? 'is-active' : ''}`}
                    title={sw.label}
                    aria-label={sw.label}
                    onClick={() => setColor(sw.value)}
                  >
                    <span className="sp-swatch-dot" style={{ backgroundColor: sw.value }} />
                  </button>
                ))}
                <button
                  type="button"
                  className="sp-tb-icon"
                  title={`切换线宽（当前 ${strokeWidth}px）`}
                  aria-label={`线宽 ${strokeWidth}px`}
                  onClick={() => setStrokeIdx((i) => (i + 1) % STROKE_WIDTHS.length)}
                >
                  <span
                    className="sp-stroke-dot"
                    style={{ width: `${strokeWidth + 3}px`, height: `${strokeWidth + 3}px` }}
                  />
                </button>
              </div>
            </>
          )}
        </div>

        <div className="sp-tb-spacer" />

        <span className="sp-tb-sep" aria-hidden="true" />

        {/* Right: Output Actions (Pin Sticker · Save · Copy) + Recapture · Close */}
        <div className="sp-tb-group">
          <button
            type="button"
            className="sp-tb-btn"
            disabled={!capture}
            title="无边框置顶贴图到桌面"
            onClick={enterPinStickerMode}
          >
            <PinIcon size={14} />
            <span>贴图置顶</span>
          </button>
          <button
            type="button"
            className="sp-tb-btn"
            disabled={!capture}
            title="保存标注后的图片到本地"
            onClick={() => void handleSavePng()}
          >
            <SaveIcon size={14} />
            <span>保存</span>
          </button>
          <button
            type="button"
            className="sp-tb-btn is-primary"
            disabled={!capture}
            title="复制图片到剪贴板"
            onClick={() => void handleCopyPng()}
          >
            {copySuccess ? <CheckSmallIcon size={14} /> : <CopySmallIcon size={14} />}
            <span>{copySuccess ? '已复制' : '复制'}</span>
          </button>
          <span className="sp-tb-sep" aria-hidden="true" />
          <button
            type="button"
            className="sp-tb-btn"
            disabled={capturing}
            title="重新区域截屏 (⌥⇧S)"
            onClick={() => void handleScreenCapture('region', { resizeToFit: true })}
          >
            <RegionCaptureIcon size={14} />
            <span>重截</span>
          </button>
          <button
            type="button"
            className="sp-tb-icon sp-tb-close"
            title="关闭 (Esc)"
            aria-label="关闭"
            onClick={handleCloseCleanly}
          >
            <CloseSmallIcon size={14} />
          </button>
        </div>
      </div>

      {/* Compact Hairline-Separated Bottom AI Quick Bar (Ephemeral + Open Plugin Actions) */}
      <div className="sp-ai-dock" aria-label="快捷动作与一句话指令">
        <div className="sp-ai-chips-row">
          {BUILTIN_QUICK_ACTIONS.map((act) => {
            const active = busyKey === `builtin:${act.id}`
            return (
              <button
                key={act.id}
                type="button"
                className={`sp-chip ${active ? 'is-running' : ''}`}
                disabled={!capture || isRunning}
                title={act.description}
                onClick={() => void handleRunBuiltinAction(act.id)}
              >
                <span>{act.shortLabel}</span>
              </button>
            )
          })}

          {pluginActions.length > 0 && <span className="sp-tb-sep" aria-hidden="true" />}

          {pluginActions.map((act) => {
            const active = busyKey === `plugin:${act.id}`
            const compact = formatCompactPluginChipLabel(act)
            return (
              <button
                key={act.id}
                type="button"
                className={`sp-chip sp-chip-plugin ${active ? 'is-running' : ''}`}
                disabled={!capture || isRunning}
                title={act.description || act.displayBadge}
                onClick={() => void handleRunPluginAction(act)}
              >
                <span className={`sp-dot ${act.online ? 'is-ok' : 'is-wake'}`} aria-hidden="true" />
                {compact.showSource && (
                  <>
                    <span className="sp-chip-src">{compact.sourceName}</span>
                    <span className="sp-chip-sep">·</span>
                  </>
                )}
                <span>{compact.label}</span>
              </button>
            )
          })}

          <button
            type="button"
            className="sp-tb-icon sp-chip-refresh"
            title="刷新跨插件快捷动作"
            aria-label="刷新跨插件快捷动作"
            onClick={() => void refreshPluginActions()}
          >
            <RefreshIcon size={12} className={loadingPlugins ? 'sp-spin' : undefined} />
          </button>
        </div>

        {/* Single-line Prompt Composer — strictly ZERO inner border/outline inside outer container */}
        <div className="sp-prompt-bar">
          <input
            ref={promptInputRef}
            type="text"
            className="sp-prompt-input"
            disabled={!capture}
            placeholder={
              capture
                ? '想对这张截图做什么？直接输入并回车（如「提取要点」「解释这个报错」）…'
                : '按 ⌥⇧S 截屏或 ⌘V 粘贴图片后，即可一键分析或发送到其他应用…'
            }
            value={promptValue}
            onChange={(e) => setPromptValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault()
                const trimmed = promptValue.trim()
                if (trimmed && capture && !isRunning) {
                  setPromptValue('')
                  void runAgentInstruction(trimmed)
                }
              }
            }}
          />

          <div className="sp-prompt-right">
            <VoiceButton
              compact
              iconOnly
              locale="zh"
              disabled={!capture}
              onTranscript={(text) => {
                const next = promptValue ? `${promptValue.trim()} ${text}` : text
                setPromptValue(next)
                promptInputRef.current?.focus()
              }}
            />

            {isRunning && ephemeralSessionIdRef.current ? (
              <button
                type="button"
                className="sp-send-btn is-stop"
                title="停止执行"
                aria-label="停止执行"
                onClick={() => {
                  const sid = ephemeralSessionIdRef.current
                  if (sid) void window.DSHApp?.agent?.cancel?.(sid)
                  setBusyKey(null)
                }}
              >
                <span className="sp-stop-sq" />
              </button>
            ) : (
              <button
                type="button"
                className="sp-send-btn"
                disabled={!capture || isRunning || !promptValue.trim()}
                title="执行指令 (Enter)"
                aria-label="执行指令"
                onClick={() => {
                  const trimmed = promptValue.trim()
                  if (trimmed && capture) {
                    setPromptValue('')
                    void runAgentInstruction(trimmed)
                  }
                }}
              >
                <SendArrowIcon size={13} />
              </button>
            )}
          </div>
        </div>
      </div>

      {toast && (
        <div className="sp-toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  )
}
