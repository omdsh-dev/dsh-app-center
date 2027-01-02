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
import { createPortal } from 'react-dom'
import { ChevronDownIcon, UiButton, UiEmptyState, VoiceButton } from 'dsh-app-center-ui'
import {
  BUILTIN_QUICK_ACTIONS,
  buildScreenshotActionInvokePayload,
  formatActionResultPreview,
  formatCompactPluginChipLabel,
  getBuiltinQuickAction,
  normalizePluginActions,
} from './action-hub.ts'
import {
  ANNOTATION_COLORS,
  STROKE_WIDTHS,
  STROKE_WIDTH_OPTIONS,
} from './annotation-engine.ts'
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
  buildPinWindowOpenOptions,
  cleanupEphemeralAgentSession,
  computeAnchoredStudioBounds,
  computePinStickerSize,
  computeStudioWindowSize,
  copyPngToClipboard,
  createEphemeralId,
  guessMimeTypeFromPath,
  loadImageElement,
  loadPreCapturedLatest,
  makeEphemeralCapture,
  normalizeDataUrlToPng,
  parsePinBootParams,
  readFileAsDataUrl,
  runParallelTwoStageOcr,
  saveCsvWithDialog,
  savePngWithDialog,
  scalePinStickerSize,
  stripDataUrlPrefix,
  syncTempCaptureToDisk,
  toDataUrl,
  type AnchoredStudioBounds,
} from './ephemeral-store.ts'
import { serializeTableToCsv } from './table-utils.ts'
import type {
  AnnotationTool,
  BuiltinQuickActionId,
  CaptureRegion,
  CaptureSource,
  EphemeralCapture,
  EphemeralChatTurn,
  EphemeralResultState,
  ExtractedTable,
  OcrStrategy,
  OcrViewMode,
  PermissionErrorState,
  PluginScreenshotAction,
} from './types.ts'
import {
  applyAppleOcrStage,
  applyDeepSeekOcrFailure,
  applyDeepSeekOcrStage,
  createInitialOcrResult,
  getActiveOcrText,
  isActionRequiringInstruction,
  runAppleVisionOcr,
  runDeepSeekOcr,
  runEphemeralAgentTurn,
  runEphemeralVisionChatTurn,
  runVisionTableExtract,
  runVisionTranslate,
  saveToDshMainSession,
  switchOcrResultView,
} from './vision-ai.ts'

const STUDIO_W = 840
const STUDIO_H = 520

interface SnapPilotAppSettings {
  saveDir: string
  defaultCaptureMode: 'region' | 'screen'
  autoCopyClipboard: boolean
  pinOpacity: number
  ocrStrategy: OcrStrategy
}

const DEFAULT_SNAP_SETTINGS: SnapPilotAppSettings = {
  saveDir: '',
  defaultCaptureMode: 'region',
  autoCopyClipboard: true,
  pinOpacity: 100,
  ocrStrategy: 'apple-then-deepseek',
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
  const ocrStrategy: OcrStrategy =
    raw.ocrStrategy === 'apple-only' || raw.ocrStrategy === 'deepseek-only'
      ? raw.ocrStrategy
      : 'apple-then-deepseek'
  return { saveDir, defaultCaptureMode, autoCopyClipboard, pinOpacity, ocrStrategy }
}

const TOOLBAR_ANNOTATION_TOOLS: ReadonlyArray<{
  id: AnnotationTool
  label: string
  shortcut: string
  tooltip?: string
  icon: React.FC<{ size?: number }>
}> = [
  { id: 'rect', label: '矩形', shortcut: 'R', icon: RectToolIcon },
  { id: 'arrow', label: '箭头', shortcut: 'A', icon: ArrowToolIcon },
  {
    id: 'highlight',
    label: '高亮',
    shortcut: 'H',
    tooltip: '荧光笔高亮 (H)，按住 Shift 画水平直线',
    icon: HighlightToolIcon,
  },
  { id: 'mosaic', label: '马赛克', shortcut: 'M', icon: MosaicToolIcon },
  { id: 'text', label: '文字', shortcut: 'T', icon: TextToolIcon },
  { id: 'crop', label: '裁切', shortcut: 'C', icon: CropIcon },
  { id: 'select', label: '选择', shortcut: 'V', icon: PointerSelectIcon },
]

function requestWindowBounds(
  bounds: { width: number; height: number; x?: number; y?: number },
  opts?: { animate?: boolean; windowId?: string },
): Promise<void> {
  const w = Math.max(80, Math.round(bounds.width))
  const h = Math.max(60, Math.round(bounds.height))
  const hasPos = typeof bounds.x === 'number' && typeof bounds.y === 'number'
  const resizeApi = window.DSHApp?.floating?.resize
  if (typeof resizeApi === 'function') {
    return resizeApi(w, h, {
      animate: opts?.animate ?? false,
      ...(opts?.windowId ? { windowId: opts.windowId } : {}),
      ...(hasPos ? { x: Math.round(bounds.x!), y: Math.round(bounds.y!) } : {}),
    })
      .then(() => {})
      .catch(() => {})
  }
  try {
    if (hasPos) window.dshFloating?.setPosition?.(Math.round(bounds.x!), Math.round(bounds.y!))
    window.dshFloating?.resize?.(w, h)
  } catch {
    // ignore
  }
  return Promise.resolve()
}

function requestWindowResize(width: number, height: number): void {
  requestWindowBounds({ width, height }, { animate: true })
}

function closeFloatingWindow(windowId?: string): void {
  const targetId = windowId || window.dshFloating?.windowId
  if (typeof window.dshFloating?.close === 'function') {
    try {
      window.dshFloating.close()
      return
    } catch {
      // fall through
    }
  }
  void window.DSHApp?.floating?.close?.(targetId ? { windowId: targetId } : undefined).catch(() => {})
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

/**
 * Independent Multi-Pin Desktop Sticker Window (`?pinId=<pinId>`):
 * - Completely isolated from main editor: never registers `captureAndAnalyze` or `hotkey` handlers.
 * - Drag anywhere, scroll adjusts opacity, ⌘+Scroll scales proportionally, double-click / Esc / × closes
 *   ONLY this sticker instance and cleans up `data/pins/<pinId>.png`.
 */
function IndependentPinSticker({
  pinId,
  initialWidth,
  initialHeight,
}: {
  pinId: string
  initialWidth?: number
  initialHeight?: number
}) {
  const [dataUrl, setDataUrl] = useState<string | null>(null)
  const [naturalSize, setNaturalSize] = useState<{ w: number; h: number }>({
    w: initialWidth || 320,
    h: initialHeight || 220,
  })
  const [opacity, setOpacity] = useState<number>(1)
  const [hudText, setHudText] = useState<string | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [loadErr, setLoadErr] = useState<string | null>(null)

  const currentWinSizeRef = useRef<{ w: number; h: number }>({
    w: initialWidth || (typeof window !== 'undefined' ? window.innerWidth : 320),
    h: initialHeight || (typeof window !== 'undefined' ? window.innerHeight : 220),
  })
  const hudTimerRef = useRef<number | null>(null)
  const toastTimerRef = useRef<number | null>(null)

  const showHud = useCallback((text: string) => {
    setHudText(text)
    if (hudTimerRef.current !== null) window.clearTimeout(hudTimerRef.current)
    hudTimerRef.current = window.setTimeout(() => setHudText(null), 1100)
  }, [])

  const showToast = useCallback((msg: string) => {
    setToast(msg)
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => setToast(null), 1800)
  }, [])

  const closeOwnSticker = useCallback(() => {
    void window.DSHApp?.system
      ?.deleteFile?.({ path: `data/pins/${pinId}.png` })
      .catch(() => {})
    if (typeof window.dshFloating?.close === 'function') {
      try {
        window.dshFloating.close()
        return
      } catch {
        // fallback below
      }
    }
    void window.DSHApp?.floating?.close?.({ windowId: pinId }).catch(() => {})
  }, [pinId])

  useEffect(() => {
    let alive = true
    void (async () => {
      try {
        const rawSettings = await window.DSHApp?.settings?.get?.()
        if (alive && rawSettings) {
          const parsed = parseSnapSettings(rawSettings)
          setOpacity(Math.max(0.5, Math.min(1, parsed.pinOpacity / 100)))
        }
      } catch {
        // ignore
      }

      const sys = window.DSHApp?.system
      if (!sys?.readFile) {
        if (alive) setLoadErr('无法读取贴图文件')
        return
      }
      try {
        const res = await sys.readFile({
          path: `data/pins/${pinId}.png`,
          encoding: 'base64',
          maxBytes: 30 * 1024 * 1024,
        })
        if (!alive) return
        if (!res?.ok || !res.content) {
          setLoadErr('贴图文件不存在或已被清理')
          return
        }
        const url = toDataUrl(res.content, 'image/png')
        setDataUrl(url)
        try {
          const img = await loadImageElement(url)
          if (alive) {
            setNaturalSize({
              w: img.naturalWidth || img.width || initialWidth || 320,
              h: img.naturalHeight || img.height || initialHeight || 220,
            })
          }
        } catch {
          // ignore
        }
      } catch (err) {
        if (alive) setLoadErr(err instanceof Error ? err.message : '载入贴图失败')
      }
    })()

    const onResize = () => {
      if (window.innerWidth >= 80 && window.innerHeight >= 60) {
        currentWinSizeRef.current = { w: window.innerWidth, h: window.innerHeight }
      }
    }
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        ev.preventDefault()
        closeOwnSticker()
      }
    }
    const onBeforeUnload = () => {
      void window.DSHApp?.system?.deleteFile?.({ path: `data/pins/${pinId}.png` }).catch(() => {})
    }
    window.addEventListener('resize', onResize)
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => {
      alive = false
      window.removeEventListener('resize', onResize)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('beforeunload', onBeforeUnload)
    }
  }, [pinId, initialWidth, initialHeight, closeOwnSticker])

  const handleReEditInMain = useCallback(async () => {
    if (!dataUrl) return
    const cap = makeEphemeralCapture({
      dataUrl,
      width: naturalSize.w,
      height: naturalSize.h,
      source: 'file',
      title: '桌面贴图',
    })
    await syncTempCaptureToDisk({
      capture: cap,
      pngDataUrl: dataUrl,
      width: naturalSize.w,
      height: naturalSize.h,
    })
    const sz = computeStudioWindowSize(naturalSize.w, naturalSize.h)
    await window.DSHApp?.floating
      ?.open?.({
        windowId: 'main',
        entry: `ui/floating.html?capture=latest&t=${Date.now()}`,
        width: sz.width,
        height: sz.height,
        alwaysOnTop: true,
        mode: 'panel',
        title: '智能截图',
      })
      .catch(() => {})
    closeOwnSticker()
  }, [dataUrl, naturalSize, closeOwnSticker])

  return (
    <div
      className="sp-sticker-root dui-root"
      style={{ opacity }}
      onMouseDown={(e) => {
        if ((e.target as HTMLElement).closest('button')) return
        startWindowDrag()
      }}
      onDoubleClick={(e) => {
        if ((e.target as HTMLElement).closest('button')) return
        closeOwnSticker()
      }}
      onWheel={(e) => {
        e.preventDefault()
        if (e.metaKey || e.ctrlKey) {
          const factor = e.deltaY < 0 ? 1.08 : 0.92
          const cur = currentWinSizeRef.current
          const aspect = naturalSize.w / Math.max(1, naturalSize.h)
          const next = scalePinStickerSize(cur.w, cur.h, factor, aspect)
          currentWinSizeRef.current = { w: next.width, h: next.height }
          if (typeof window.dshFloating?.resize === 'function') {
            try {
              window.dshFloating.resize(next.width, next.height)
            } catch {
              // ignore
            }
          } else {
            void window.DSHApp?.floating
              ?.resize?.(next.width, next.height, { animate: false, windowId: pinId })
              .catch(() => {})
          }
          showHud(`${next.width} × ${next.height}`)
          return
        }
        const delta = e.deltaY < 0 ? 0.06 : -0.06
        setOpacity((prev) => {
          const next = Math.max(0.35, Math.min(1, Number((prev + delta).toFixed(2))))
          showHud(`${Math.round(next * 100)}%`)
          return next
        })
      }}
    >
      {dataUrl ? (
        <img src={dataUrl} alt="桌面贴图" className="sp-sticker-img" draggable={false} />
      ) : (
        <div className="sp-sticker-loading">{loadErr || '载入贴图…'}</div>
      )}

      <div className="sp-sticker-pill">
        {dataUrl && (
          <>
            <button
              type="button"
              className="sp-sticker-btn"
              title="复制 PNG"
              onClick={() => void copyPngToClipboard(dataUrl).then(() => showToast('已复制 PNG'))}
            >
              <CopySmallIcon size={12} />
              <span>复制</span>
            </button>
            <button
              type="button"
              className="sp-sticker-btn"
              title="加载到主标注窗口继续编辑"
              onClick={() => void handleReEditInMain()}
            >
              <span>重新标注</span>
            </button>
          </>
        )}
        <button
          type="button"
          className="sp-sticker-btn is-icon"
          title="关闭贴图 (Esc / 双击)"
          aria-label="关闭贴图"
          onClick={closeOwnSticker}
        >
          <CloseSmallIcon size={12} />
        </button>
      </div>

      {hudText && <div className="sp-sticker-opacity dsh-num">{hudText}</div>}
      {toast && <div className="sp-toast">{toast}</div>}
    </div>
  )
}

export function SnapPilotApp() {
  const pinBoot = parsePinBootParams(typeof window !== 'undefined' ? window.location.search : '')
  if (pinBoot.pinId) {
    return (
      <IndependentPinSticker
        pinId={pinBoot.pinId}
        initialWidth={pinBoot.width}
        initialHeight={pinBoot.height}
      />
    )
  }
  return <SnapPilotStudio />
}

function SnapPilotStudio() {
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
  const [moreActionsOpen, setMoreActionsOpen] = useState(false)
  const [moreMenuPos, setMoreMenuPos] = useState<{
    top?: number
    bottom?: number
    right: number
    maxHeight: number
  } | null>(null)
  const [stylePopoverOpen, setStylePopoverOpen] = useState(false)
  const [stylePopoverPos, setStylePopoverPos] = useState<{
    top?: number
    bottom?: number
    left: number
    maxHeight: number
  } | null>(null)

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
  const moreBtnRef = useRef<HTMLButtonElement | null>(null)
  const moreMenuRef = useRef<HTMLDivElement | null>(null)
  const styleBtnRef = useRef<HTMLButtonElement | null>(null)
  const stylePopoverRef = useRef<HTMLDivElement | null>(null)
  const ephemeralSessionIdRef = useRef<string | null>(null)
  const lastSentImageSigRef = useRef<string | null>(null)
  const visionChatTurnsRef = useRef<EphemeralChatTurn[]>([])
  const llmAbortRef = useRef<AbortController | null>(null)
  const captureRef = useRef<EphemeralCapture | null>(null)
  const appSettingsRef = useRef<SnapPilotAppSettings>({ ...DEFAULT_SNAP_SETTINGS })
  const ocrRunTokenRef = useRef<number>(0)
  const toastTimerRef = useRef<number | null>(null)
  const opacityHudTimerRef = useRef<number | null>(null)

  captureRef.current = capture
  const strokeWidth = STROKE_WIDTHS[strokeIdx] ?? 4

  const selectTool = useCallback((nextTool: AnnotationTool) => {
    setTool(nextTool)
    if (nextTool === 'highlight') {
      setColor((cur) => (cur === '#1A1D24' || cur === '#FFFFFF' ? '#FACC15' : cur))
    }
  }, [])

  const showToast = useCallback((msg: string) => {
    setToast(msg)
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2200)
  }, [])

  const disposeEphemeralSession = useCallback(() => {
    llmAbortRef.current?.abort()
    llmAbortRef.current = null
    visionChatTurnsRef.current = []
    const sid = ephemeralSessionIdRef.current
    ephemeralSessionIdRef.current = null
    lastSentImageSigRef.current = null
    if (sid) {
      void cleanupEphemeralAgentSession(sid)
    }
  }, [])

  const handleCloseCleanly = useCallback(() => {
    ocrRunTokenRef.current += 1
    setBusyKey((cur) => (cur === 'builtin:ocr' ? null : cur))
    disposeEphemeralSession()
    setResult(null)
    closeFloatingWindow(window.dshFloating?.windowId || 'main')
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
      region?: CaptureRegion
    }): Promise<EphemeralCapture> => {
      ocrRunTokenRef.current += 1
      setBusyKey((cur) => (cur === 'builtin:ocr' ? null : cur))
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
        region: params.region,
      })
      setCapture(next)
      captureRef.current = next
      return next
    },
    [disposeEphemeralSession],
  )

  const snapWindowToCapture = useCallback(
    async (loaded: EphemeralCapture, forceResize = false): Promise<AnchoredStudioBounds> => {
      const bounds: AnchoredStudioBounds = computeAnchoredStudioBounds(
        loaded.width,
        loaded.height,
        loaded.region,
        loaded.source,
      )
      if (bounds.anchored || forceResize) {
        await requestWindowBounds(bounds, {
          animate: false,
          windowId: window.dshFloating?.windowId || 'main',
        })
      }
      return bounds
    },
    [],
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
      const mainWinId = window.dshFloating?.windowId || 'main'
      setCapturing(true)
      setPermissionErr(null)
      let hidFloating = false
      let shouldStayHidden = false
      try {
        if (window.DSHApp?.floating?.hide) {
          await window.DSHApp.floating.hide({ windowId: mainWinId }).catch(() => {})
          hidFloating = true
          await new Promise((r) => window.setTimeout(r, 150))
        }
        const res = await capApi.screen({ mode, save: true, filename: 'latest.png' })
        if (res.cancelled) {
          if (opts?.closeOnCancel && !captureRef.current) {
            shouldStayHidden = true
            closeFloatingWindow(mainWinId)
          }
          return null
        }
        if (!res.ok) {
          if (hidFloating && window.DSHApp?.floating?.show) {
            await window.DSHApp.floating.show({ windowId: mainWinId }).catch(() => {})
            hidFloating = false
          }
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
          if (hidFloating && window.DSHApp?.floating?.show) {
            await window.DSHApp.floating.show({ windowId: mainWinId }).catch(() => {})
            hidFloating = false
          }
          showToast('未获取到截图图像')
          return null
        }
        const loaded = await loadNewImage({
          dataUrl: res.dataUrl,
          source: mode,
          width: res.width,
          height: res.height,
          savedPath: res.savedPath,
          region: res.region,
        })
        if (appSettingsRef.current.autoCopyClipboard) {
          void copyPngToClipboard(loaded.dataUrl).catch(() => {})
        }
        // Position BEFORE showing so the editor snaps right over the newly captured region with zero jump!
        const bounds = await snapWindowToCapture(loaded, Boolean(pinMode || opts?.resizeToFit))
        if (hidFloating && window.DSHApp?.floating?.show) {
          await window.DSHApp.floating
            .show({
              windowId: mainWinId,
              width: bounds.width,
              height: bounds.height,
              ...(typeof bounds.x === 'number' && typeof bounds.y === 'number'
                ? { x: bounds.x, y: bounds.y }
                : {}),
            })
            .catch(() => {})
          hidFloating = false
        }
        return loaded
      } catch (err) {
        showToast(err instanceof Error ? err.message : '截屏失败')
        return null
      } finally {
        if (hidFloating && !shouldStayHidden && window.DSHApp?.floating?.show) {
          await window.DSHApp.floating.show({ windowId: mainWinId }).catch(() => {})
        }
        setCapturing(false)
      }
    },
    [loadNewImage, pinMode, showToast, snapWindowToCapture],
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
            region: latest.region,
          })
          snapWindowToCapture(loaded, false)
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
  }, [handleScreenCapture, loadNewImage, snapWindowToCapture])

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
              region: latest.region,
            }).then((loaded) => {
              snapWindowToCapture(loaded, true)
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
  }, [handleScreenCapture, loadNewImage, snapWindowToCapture])

  // Always reset drag-drop overlay highlight on window dragend / drop / blur so it never sticks
  useEffect(() => {
    if (!dragOver) return undefined
    const reset = () => setDragOver(false)
    window.addEventListener('dragend', reset)
    window.addEventListener('drop', reset)
    window.addEventListener('blur', reset)
    return () => {
      window.removeEventListener('dragend', reset)
      window.removeEventListener('drop', reset)
      window.removeEventListener('blur', reset)
    }
  }, [dragOver])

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
        if (matched) selectTool(matched.id)
      }
    }

    window.addEventListener('paste', onPaste)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('paste', onPaste)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [
    handlePasteClipboard,
    loadNewImage,
    showToast,
    pinMode,
    result,
    disposeEphemeralSession,
    handleCloseCleanly,
    selectTool,
  ])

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

  const enterPinStickerMode = useCallback(async () => {
    const cap = captureRef.current
    if (!cap) return
    const exported = canvasRef.current?.exportAnnotatedPng()
    const dataUrl = exported?.dataUrl || cap.dataUrl
    const width = exported?.width || cap.width
    const height = exported?.height || cap.height
    const initialOpacity = Math.max(0.5, Math.min(1, appSettingsRef.current.pinOpacity / 100))

    // Adjust captured region size proportionally if the user cropped the image
    let pinRegion: CaptureRegion | undefined = cap.region
    if (
      cap.region &&
      cap.width > 0 &&
      cap.height > 0 &&
      (width !== cap.width || height !== cap.height)
    ) {
      const sx = cap.region.width / cap.width
      const sy = cap.region.height / cap.height
      pinRegion = {
        ...cap.region,
        width: Math.max(80, Math.round(width * sx)),
        height: Math.max(60, Math.round(height * sy)),
      }
    }

    const floatingOpen = window.DSHApp?.floating?.open
    const sys = window.DSHApp?.system
    if (typeof floatingOpen === 'function' && typeof sys?.writeFile === 'function') {
      try {
        const pinId = createEphemeralId('pin')
        await sys.mkdir?.({ path: 'data/pins', recursive: true }).catch(() => {})
        const { base64 } = stripDataUrlPrefix(dataUrl)
        await sys.writeFile({
          path: `data/pins/${pinId}.png`,
          content: base64,
          encoding: 'base64',
        })
        const openOpts = buildPinWindowOpenOptions({
          pinId,
          width,
          height,
          region: pinRegion,
          opacity: initialOpacity,
        })
        const openRes = await floatingOpen(openOpts)
        if (openRes?.ok !== false) {
          ocrRunTokenRef.current += 1
          setBusyKey((cur) => (cur === 'builtin:ocr' ? null : cur))
          disposeEphemeralSession()
          const mainWinId = window.dshFloating?.windowId || 'main'
          if (typeof window.DSHApp?.floating?.close === 'function') {
            await window.DSHApp.floating.close({ windowId: mainWinId }).catch(() => {})
          } else {
            closeFloatingWindow(mainWinId)
          }
          return
        }
      } catch {
        // Fall through cleanly to single-window inline sticker fallback
      }
    }

    // Fallback ONLY when multi-window `DSHApp.floating.open` is unavailable (e.g. standalone browser)
    const size = computePinStickerSize(width, height, pinRegion)
    setPinMode({ dataUrl, width, height, opacity: initialOpacity, showOpacityHud: false })
    requestWindowResize(size.width, size.height)
  }, [disposeEphemeralSession])

  const exitPinStickerMode = useCallback(() => {
    setPinMode(null)
    requestWindowResize(STUDIO_W, STUDIO_H)
  }, [])

  // Viewport-clamped upward/auto-flip popover for secondary screenshot actions
  useEffect(() => {
    if (!moreActionsOpen) {
      setMoreMenuPos(null)
      return undefined
    }
    const updatePos = () => {
      const rect = moreBtnRef.current?.getBoundingClientRect()
      if (!rect) return
      const margin = 8
      const menuW = Math.min(248, window.innerWidth - margin * 2)
      const right = Math.max(margin, Math.min(window.innerWidth - rect.right, window.innerWidth - menuW - margin))
      const spaceAbove = rect.top - margin - 6
      const spaceBelow = window.innerHeight - rect.bottom - margin - 6
      if (spaceAbove >= 140 || spaceAbove >= spaceBelow) {
        setMoreMenuPos({
          bottom: Math.round(Math.max(margin, window.innerHeight - rect.top + 6)),
          right: Math.round(right),
          maxHeight: Math.round(Math.max(100, Math.min(280, spaceAbove))),
        })
      } else {
        setMoreMenuPos({
          top: Math.round(Math.max(margin, rect.bottom + 6)),
          right: Math.round(right),
          maxHeight: Math.round(Math.max(100, Math.min(280, spaceBelow))),
        })
      }
    }
    updatePos()
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node | null
      if (
        target &&
        !moreBtnRef.current?.contains(target) &&
        !moreMenuRef.current?.contains(target)
      ) {
        setMoreActionsOpen(false)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        setMoreActionsOpen(false)
      }
    }
    window.addEventListener('resize', updatePos)
    document.addEventListener('mousedown', onDown)
    window.addEventListener('keydown', onKey, true)
    return () => {
      window.removeEventListener('resize', updatePos)
      document.removeEventListener('mousedown', onDown)
      window.removeEventListener('keydown', onKey, true)
    }
  }, [moreActionsOpen])

  // Viewport-clamped upward/auto-flip popover for annotation color & stroke width
  useEffect(() => {
    if (!stylePopoverOpen) {
      setStylePopoverPos(null)
      return undefined
    }
    const updatePos = () => {
      const rect = styleBtnRef.current?.getBoundingClientRect()
      if (!rect) return
      const margin = 8
      const popW = Math.min(216, window.innerWidth - margin * 2)
      const left = Math.max(margin, Math.min(rect.left, window.innerWidth - popW - margin))
      const spaceAbove = rect.top - margin - 6
      const spaceBelow = window.innerHeight - rect.bottom - margin - 6
      if (spaceAbove >= 92 || spaceAbove >= spaceBelow) {
        setStylePopoverPos({
          bottom: Math.round(Math.max(margin, window.innerHeight - rect.top + 6)),
          left: Math.round(left),
          maxHeight: Math.round(Math.max(80, spaceAbove)),
        })
      } else {
        setStylePopoverPos({
          top: Math.round(Math.max(margin, rect.bottom + 6)),
          left: Math.round(left),
          maxHeight: Math.round(Math.max(80, spaceBelow)),
        })
      }
    }
    updatePos()
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node | null
      if (
        target &&
        !styleBtnRef.current?.contains(target) &&
        !stylePopoverRef.current?.contains(target)
      ) {
        setStylePopoverOpen(false)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        setStylePopoverOpen(false)
      }
    }
    window.addEventListener('resize', updatePos)
    document.addEventListener('mousedown', onDown)
    window.addEventListener('keydown', onKey, true)
    return () => {
      window.removeEventListener('resize', updatePos)
      document.removeEventListener('mousedown', onDown)
      window.removeEventListener('keydown', onKey, true)
    }
  }, [stylePopoverOpen])

  // Run ephemeral AI instruction:
  // - Pure visual Q&A -> Tier-1 fast streaming `DSHApp.llm.stream` (zero session cold-start!)
  // - Action/tool prompts (`feishu-task`, `debug-code`, `cua-continue`, etc.) -> Tier-2 hidden `ptc` session
  const runAgentInstruction = useCallback(
    async (
      instruction: string,
      opts?: { title?: string; busyId?: string; forceAgent?: boolean },
    ): Promise<string> => {
      const prepared = await prepareImageForHandoff()
      if (!prepared) {
        showToast('请先截屏或粘贴一张图片')
        return ''
      }

      const started = Date.now()
      const resId = createEphemeralId('res')
      const title = opts?.title || instruction.slice(0, 26)
      const imageSig = `${prepared.capture.id}:${prepared.width}x${prepared.height}:${prepared.hasAnnotations ? 1 : 0}:${prepared.pngDataUrl.length}:${prepared.pngDataUrl.slice(-32)}`
      const imageChanged = lastSentImageSigRef.current !== null && lastSentImageSigRef.current !== imageSig
      if (imageChanged) {
        visionChatTurnsRef.current = []
      }
      const priorTurns = [...visionChatTurnsRef.current]
      const userTurn: EphemeralChatTurn = {
        id: createEphemeralId('q'),
        role: 'user',
        text: instruction.trim(),
      }
      const assistantTurnId = createEphemeralId('a')

      const canUseFastVision =
        !opts?.forceAgent &&
        !ephemeralSessionIdRef.current &&
        !isActionRequiringInstruction(instruction) &&
        Boolean(window.DSHApp?.llm?.stream || window.DSHApp?.llm?.complete)

      setBusyKey(opts?.busyId || 'agent-prompt')
      setResult({
        id: resId,
        kind: 'agent',
        sourceLabel: canUseFastVision ? '视觉问答' : 'AI 助手',
        title,
        status: 'running',
        promptUsed: instruction,
        text: '',
        turns: [...priorTurns, userTurn, { id: assistantTurnId, role: 'assistant', text: '' }],
      })

      try {
        if (canUseFastVision) {
          llmAbortRef.current?.abort()
          const controller = new AbortController()
          llmAbortRef.current = controller
          const res = await runEphemeralVisionChatTurn({
            capture: prepared.capture,
            imageDataUrl: prepared.pngDataUrl,
            hasAnnotations: prepared.hasAnnotations,
            historyTurns: priorTurns,
            instruction,
            signal: controller.signal,
            onDelta: (acc) => {
              setResult((prev) =>
                prev && prev.id === resId
                  ? {
                      ...prev,
                      text: acc,
                      turns: [
                        ...priorTurns,
                        userTurn,
                        { id: assistantTurnId, role: 'assistant', text: acc },
                      ],
                    }
                  : prev,
              )
            },
          })
          if (llmAbortRef.current === controller) llmAbortRef.current = null
          const finalText = res.replyText || '已完成。'
          const nextTurns: EphemeralChatTurn[] = [
            ...priorTurns,
            userTurn,
            { id: assistantTurnId, role: 'assistant', text: finalText },
          ]
          visionChatTurnsRef.current = nextTurns
          lastSentImageSigRef.current = imageSig
          setResult({
            id: resId,
            kind: 'agent',
            sourceLabel: '视觉问答',
            title,
            status: 'done',
            promptUsed: instruction,
            text: finalText,
            turns: nextTurns,
            durationMs: Date.now() - started,
          })
          return finalText
        }

        const imageAlreadySent =
          Boolean(ephemeralSessionIdRef.current) && lastSentImageSigRef.current === imageSig
        // If upgrading from Tier-1 visual Q&A to Tier-2 Agent, carry prior Q&A summary along cleanly
        const agentInstruction =
          !ephemeralSessionIdRef.current && priorTurns.length > 0
            ? `${instruction}\n\n【此前截图问答上下文】\n${priorTurns
                .slice(-4)
                .map((t) => `${t.role === 'user' ? '用户' : 'AI'}：${t.text.slice(0, 600)}`)
                .join('\n')}`
            : instruction

        const res = await runEphemeralAgentTurn({
          existingSessionId: ephemeralSessionIdRef.current,
          capture: prepared.capture,
          imagePath: prepared.imagePath,
          imageDataUrl: prepared.pngDataUrl,
          hasAnnotations: prepared.hasAnnotations,
          imageAlreadySent,
          instruction: agentInstruction,
          onSessionCreated: (sid) => {
            ephemeralSessionIdRef.current = sid
          },
          onDelta: ({ text, toolName }) => {
            setResult((prev) =>
              prev && prev.id === resId
                ? {
                    ...prev,
                    text,
                    liveToolName: toolName,
                    turns: [
                      ...priorTurns,
                      userTurn,
                      { id: assistantTurnId, role: 'assistant', text },
                    ],
                  }
                : prev,
            )
          },
        })
        lastSentImageSigRef.current = imageSig
        const finalText = res.replyText || '已完成。'
        const nextTurns: EphemeralChatTurn[] = [
          ...priorTurns,
          userTurn,
          { id: assistantTurnId, role: 'assistant', text: finalText },
        ]
        visionChatTurnsRef.current = nextTurns
        setResult({
          id: resId,
          kind: 'agent',
          sourceLabel: 'AI 助手',
          title,
          status: 'done',
          promptUsed: instruction,
          text: finalText,
          turns: nextTurns,
          durationMs: Date.now() - started,
        })
        return finalText
      } catch (err) {
        const isAbort = (err as { name?: string })?.name === 'AbortError'
        const msg = isAbort ? '已停止生成' : err instanceof Error ? err.message : String(err)
        setResult((prev) => ({
          id: resId,
          kind: 'agent',
          sourceLabel: canUseFastVision ? '视觉问答' : 'AI 助手',
          title,
          status: isAbort && prev?.text ? 'done' : 'error',
          promptUsed: instruction,
          text: isAbort && prev?.text ? prev.text : '',
          turns: priorTurns.length > 0 ? priorTurns : undefined,
          error: isAbort && prev?.text ? undefined : msg,
          durationMs: Date.now() - started,
        }))
        return ''
      } finally {
        setBusyKey(null)
      }
    },
    [prepareImageForHandoff, showToast],
  )

  const runDeepSeekRefinementOnResult = useCallback(
    async (
      resId: string,
      token: number,
      captureId: string,
      pngDataUrl: string,
      imagePath: string,
      dims?: { width?: number; height?: number },
    ): Promise<string> => {
      const isStale = () =>
        ocrRunTokenRef.current !== token || captureRef.current?.id !== captureId
      try {
        const dsRes = await runDeepSeekOcr(pngDataUrl, imagePath, dims)
        if (isStale()) return dsRes.text
        setCapture((prev) =>
          prev && prev.id === captureId ? { ...prev, ocrText: dsRes.text || prev.ocrText } : prev,
        )
        setResult((prev) => (prev && prev.id === resId ? applyDeepSeekOcrStage(prev, dsRes) : prev))
        return dsRes.text
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err)
        if (isStale()) return ''
        setResult((prev) =>
          prev && prev.id === resId ? applyDeepSeekOcrFailure(prev, msg) : prev,
        )
        return ''
      }
    },
    [],
  )

  const handleManualDeepSeekRefine = useCallback(async () => {
    if (!result || result.kind !== 'vision-ocr') return
    const prepared = await prepareImageForHandoff()
    if (!prepared) return
    const token = ocrRunTokenRef.current + 1
    ocrRunTokenRef.current = token
    const resId = result.id
    setResult((prev) =>
      prev && prev.id === resId
        ? { ...prev, ocrStage: 'apple-ready-refining', deepseekError: undefined }
        : prev,
    )
    await runDeepSeekRefinementOnResult(
      resId,
      token,
      prepared.capture.id,
      prepared.pngDataUrl,
      prepared.imagePath,
      { width: prepared.width, height: prepared.height },
    )
  }, [prepareImageForHandoff, result, runDeepSeekRefinementOnResult])

  const handleSwitchOcrView = useCallback((view: OcrViewMode) => {
    setResult((prev) => (prev ? switchOcrResultView(prev, view) : prev))
  }, [])

  const handleRunBuiltinAction = useCallback(
    async (
      actionId: BuiltinQuickActionId,
      extraPrompt?: string,
      opts?: { waitForFullOcr?: boolean },
    ): Promise<string> => {
      const def = getBuiltinQuickAction(actionId)
      const prepared = await prepareImageForHandoff()
      if (!prepared) {
        showToast('请先截屏或粘贴一张图片')
        return ''
      }

      if (def.tier === 'agent-ptc') {
        ocrRunTokenRef.current += 1
        const prompt = extraPrompt?.trim()
          ? `${def.promptTemplate}\n\n用户补充：${extraPrompt.trim()}`
          : def.promptTemplate
        return runAgentInstruction(prompt, {
          title: def.label,
          busyId: `builtin:${actionId}`,
          forceAgent: true,
        })
      }

      // Two-Stage OCR: Apple Native Vision (~100ms) + DeepSeek OCR (launched concurrently!)
      if (actionId === 'ocr') {
        const token = ocrRunTokenRef.current + 1
        ocrRunTokenRef.current = token
        const captureId = prepared.capture.id
        const resId = createEphemeralId('vis')
        const strategy = appSettingsRef.current.ocrStrategy
        const canUseLocal = typeof window.DSHApp?.ocr?.recognizeLocal === 'function'
        const isStale = () =>
          ocrRunTokenRef.current !== token || captureRef.current?.id !== captureId

        setBusyKey('builtin:ocr')
        const initPromptLabel =
          strategy === 'deepseek-only' || !canUseLocal
            ? '正在使用 DeepSeek OCR 深度识别版面与文字…'
            : strategy === 'apple-only'
              ? '正在使用 Apple 本地极速识别文字…'
              : '正在并行识别：Apple 本地极速识别 + DeepSeek 深度精校…'
        setResult(createInitialOcrResult(resId, def.label, initPromptLabel))

        if (strategy === 'deepseek-only' || !canUseLocal) {
          try {
            const dsText = await runDeepSeekRefinementOnResult(
              resId,
              token,
              captureId,
              prepared.pngDataUrl,
              prepared.imagePath,
              { width: prepared.width, height: prepared.height },
            )
            return dsText
          } finally {
            setBusyKey((cur) => (cur === 'builtin:ocr' ? null : cur))
          }
        }

        if (strategy === 'apple-only') {
          try {
            const appleRes = await runAppleVisionOcr(prepared.pngDataUrl, prepared.imagePath)
            if (isStale()) return appleRes.text
            setCapture((prev) =>
              prev && prev.id === captureId ? { ...prev, ocrText: appleRes.text } : prev,
            )
            setResult((prev) =>
              prev && prev.id === resId ? applyAppleOcrStage(prev, appleRes, false) : prev,
            )
            return appleRes.text
          } catch {
            if (isStale()) return ''
            return await runDeepSeekRefinementOnResult(
              resId,
              token,
              captureId,
              prepared.pngDataUrl,
              prepared.imagePath,
              { width: prepared.width, height: prepared.height },
            )
          } finally {
            setBusyKey((cur) => (cur === 'builtin:ocr' ? null : cur))
          }
        }

        // `apple-then-deepseek`: launch BOTH Apple Vision & DeepSeek OCR concurrently
        // so cold Apple ANE compilation (~12s) NEVER stalls DeepSeek (~2.2s)!
        const outcome = await runParallelTwoStageOcr({
          runApple: () => runAppleVisionOcr(prepared.pngDataUrl, prepared.imagePath),
          runDeepSeek: () =>
            runDeepSeekOcr(prepared.pngDataUrl, prepared.imagePath, {
              width: prepared.width,
              height: prepared.height,
            }),
          isStale,
          waitForFullOcr: opts?.waitForFullOcr,
          onCaptureText: (text) => {
            setCapture((prev) =>
              prev && prev.id === captureId ? { ...prev, ocrText: text || prev.ocrText } : prev,
            )
          },
          onStateUpdate: (updater) => {
            setResult((prev) => (prev && prev.id === resId ? updater(prev) : prev))
          },
          onFirstReady: () => {
            setBusyKey((cur) => (cur === 'builtin:ocr' ? null : cur))
          },
          onAllSettled: () => {
            setBusyKey((cur) => (cur === 'builtin:ocr' ? null : cur))
          },
        })

        void outcome.allDone
        return outcome.text
      }

      // Other Tier-1 Zero-Session Pure-LLM Vision (Table CSV / Translate)
      ocrRunTokenRef.current += 1
      const started = Date.now()
      const resId = createEphemeralId('vis')
      const kindMap: Record<string, EphemeralResultState['kind']> = {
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
        llmAbortRef.current?.abort()
        const translateAbort = new AbortController()
        llmAbortRef.current = translateAbort
        const translated = await runVisionTranslate(prepared.pngDataUrl, {
          signal: translateAbort.signal,
          onDelta: (acc) => {
            setResult((prev) => (prev && prev.id === resId ? { ...prev, text: acc } : prev))
          },
        })
        if (llmAbortRef.current === translateAbort) llmAbortRef.current = null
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
    [prepareImageForHandoff, runAgentInstruction, runDeepSeekRefinementOnResult, showToast],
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
        const activeResultText =
          result && result.status === 'done' && result.kind !== 'plugin'
            ? getActiveOcrText(result).trim()
            : ''
        const payload = buildScreenshotActionInvokePayload({
          imagePath: prepared.imagePath,
          imageDataUrl: prepared.pngDataUrl,
          prompt: promptValue.trim() || undefined,
          ocrText: activeResultText || prepared.capture.ocrText,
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
    [prepareImageForHandoff, promptValue, result, showToast],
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
        resultText: getActiveOcrText(result),
        resultTitle: result.title,
        turns: result.turns,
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
          : await handleRunBuiltinAction(action, input?.prompt, { waitForFullOcr: true })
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
        className="sp-sticker-root dui-root"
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
      className={`sp-shell dui-root ${dragOver ? 'is-drag-over' : ''}`}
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
            <UiEmptyState
              title="随时截屏，即标即用"
              description={
                <>
                  按 <kbd className="sp-kbd">⌥⇧S</kbd> 框选区域、<kbd className="sp-kbd">⌥⇧A</kbd> 截取全屏，或直接 <kbd className="sp-kbd">⌘V</kbd> 粘贴 / 拖入图片
                </>
              }
              action={
                <div className="sp-empty-actions">
                  <UiButton
                    variant="primary"
                    size="md"
                    icon={<RegionCaptureIcon size={15} />}
                    loading={capturing}
                    onClick={() => void handleScreenCapture('region', { resizeToFit: true })}
                  >
                    <span>{capturing ? '截屏中…' : '区域截图'}</span>
                    <kbd className="sp-kbd is-on-primary">⌥⇧S</kbd>
                  </UiButton>
                  <UiButton
                    variant="secondary"
                    size="md"
                    icon={<ScreenCaptureIcon size={15} />}
                    disabled={capturing}
                    onClick={() => void handleScreenCapture('screen', { resizeToFit: true })}
                  >
                    <span>全屏截图</span>
                    <kbd className="sp-kbd">⌥⇧A</kbd>
                  </UiButton>
                  <UiButton
                    variant="secondary"
                    size="md"
                    icon={<ClipboardIcon size={15} />}
                    onClick={() => void handlePasteClipboard()}
                  >
                    <span>粘贴剪贴板</span>
                    <kbd className="sp-kbd">⌘V</kbd>
                  </UiButton>
                </div>
              }
            />
          </div>
        )}

        {result && (
          <EphemeralResultSheet
            result={result}
            savingToDsh={savingToDsh}
            onSaveToDsh={handleSaveToDsh}
            onOpenSavedDshSession={async (sid) => {
              await window.DSHApp?.dsh?.openSession?.(sid)
              closeFloatingWindow(window.dshFloating?.windowId || 'main')
            }}
            onExportCsv={handleExportCsv}
            onSwitchOcrView={handleSwitchOcrView}
            onTriggerDeepSeekRefine={handleManualDeepSeekRefine}
            onClose={() => {
              ocrRunTokenRef.current += 1
              setBusyKey((cur) => (cur === 'builtin:ocr' ? null : cur))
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
        {/* Left: Snipaste-style compact icon-only annotation tools (fits 1 single row!) */}
        <div className="sp-tb-group">
          {TOOLBAR_ANNOTATION_TOOLS.map((t) => {
            const Icon = t.icon
            const active = Boolean(capture) && tool === t.id
            const titleText = t.tooltip || `${t.label} (${t.shortcut})`
            return (
              <button
                key={t.id}
                type="button"
                className={`sp-tb-icon sp-tb-tool-icon ${active ? 'is-active' : ''}`}
                disabled={!capture}
                title={titleText}
                aria-label={`${t.label} (${t.shortcut})`}
                aria-pressed={active}
                onClick={() => selectTool(t.id)}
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

          {capture && showDrawStyleControls && (() => {
            const activeSwatch =
              ANNOTATION_COLORS.find((sw) => sw.value === color) || ANNOTATION_COLORS[0]
            const activeStroke = STROKE_WIDTH_OPTIONS[strokeIdx] || STROKE_WIDTH_OPTIONS[1]
            return (
              <>
                <span className="sp-tb-sep" aria-hidden="true" />
                <button
                  ref={styleBtnRef}
                  type="button"
                  className={`sp-style-trigger ${stylePopoverOpen ? 'is-open' : ''}`}
                  aria-haspopup="dialog"
                  aria-expanded={stylePopoverOpen}
                  aria-label={`标注样式：${activeSwatch.label} · 线宽 ${activeStroke.label}`}
                  title={`颜色与线宽 (${activeSwatch.label} · ${activeStroke.label})`}
                  onClick={() => setStylePopoverOpen((v) => !v)}
                >
                  <span
                    className={`sp-swatch-dot${activeSwatch.ring === 'light' ? ' is-dark-swatch' : ''}${activeSwatch.ring === 'dark' ? ' is-light-swatch' : ''}`}
                    style={{ backgroundColor: activeSwatch.value }}
                  />
                  <span className="sp-style-trigger-label">{activeStroke.label}</span>
                  <ChevronDownIcon size={10} />
                </button>
                {stylePopoverOpen &&
                  stylePopoverPos &&
                  typeof document !== 'undefined' &&
                  createPortal(
                    <div
                      ref={stylePopoverRef}
                      className="sp-style-popover dui-root"
                      role="dialog"
                      aria-label="标注颜色与线宽"
                      style={{
                        ...(typeof stylePopoverPos.top === 'number'
                          ? { top: `${stylePopoverPos.top}px` }
                          : { bottom: `${stylePopoverPos.bottom ?? 8}px` }),
                        left: `${stylePopoverPos.left}px`,
                        maxHeight: `${stylePopoverPos.maxHeight}px`,
                      }}
                    >
                      <div className="sp-style-popover-row">
                        <span className="sp-style-popover-label">颜色</span>
                        <div className="sp-tb-swatches" role="group" aria-label="标注颜色">
                          {ANNOTATION_COLORS.map((sw) => (
                            <button
                              key={sw.id}
                              type="button"
                              className={`sp-swatch-btn ${color === sw.value ? 'is-active' : ''}`}
                              title={sw.label}
                              aria-label={sw.label}
                              aria-pressed={color === sw.value}
                              onClick={() => setColor(sw.value)}
                            >
                              <span
                                className={`sp-swatch-dot${sw.ring === 'light' ? ' is-dark-swatch' : ''}${sw.ring === 'dark' ? ' is-light-swatch' : ''}`}
                                style={{ backgroundColor: sw.value }}
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="sp-style-popover-row">
                        <span className="sp-style-popover-label">线宽</span>
                        <div className="sp-tb-strokes" role="group" aria-label="线条粗细">
                          {STROKE_WIDTH_OPTIONS.map((opt, idx) => {
                            const active = strokeIdx === idx
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                className={`sp-stroke-btn ${active ? 'is-active' : ''}`}
                                title={`${opt.label} (${opt.width}px)`}
                                aria-label={`线宽 ${opt.label} ${opt.width}px`}
                                aria-pressed={active}
                                onClick={() => setStrokeIdx(idx)}
                              >
                                <span
                                  className="sp-stroke-dot"
                                  style={{ width: `${opt.dotSize}px`, height: `${opt.dotSize}px` }}
                                />
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    </div>,
                    document.body,
                  )}
              </>
            )
          })()}
        </div>

        <div className="sp-tb-spacer" />

        <span className="sp-tb-sep" aria-hidden="true" />

        {/* Right: Output Actions (Pin Sticker · Save · Copy) + Recapture · Close */}
        <div className="sp-tb-group">
          <button
            type="button"
            className="sp-tb-btn"
            disabled={!capture}
            title="无边框置顶贴图到桌面（支持同时贴多张）"
            onClick={() => void enterPinStickerMode()}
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

      {/* Compact Hairline-Separated Bottom AI Quick Bar (Single Calm Non-Wrapping Row + Overflow Popover) */}
      <div className="sp-ai-dock" aria-label="快捷动作与一句话指令">
        {(() => {
          const primaryBuiltin = BUILTIN_QUICK_ACTIONS.filter((a) => a.tier === 'vision-llm')
          const secondaryBuiltin = BUILTIN_QUICK_ACTIONS.filter((a) => a.tier !== 'vision-llm')
          const inlinePlugins = pluginActions.slice(0, 3)
          const overflowPlugins = pluginActions.slice(3)
          const overflowBusy =
            secondaryBuiltin.some((a) => busyKey === `builtin:${a.id}`) ||
            overflowPlugins.some((a) => busyKey === `plugin:${a.id}`)

          return (
            <div className="sp-ai-chips-row">
              {primaryBuiltin.map((act) => {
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

              {inlinePlugins.length > 0 && <span className="sp-tb-sep" aria-hidden="true" />}

              {inlinePlugins.map((act) => {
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

              <div className="sp-tb-spacer" />

              <button
                ref={moreBtnRef}
                type="button"
                className={`sp-chip sp-chip-more ${moreActionsOpen ? 'is-open' : ''} ${overflowBusy ? 'is-running' : ''}`}
                aria-haspopup="menu"
                aria-expanded={moreActionsOpen}
                title="更多智能动作与跨插件联动"
                onClick={() => setMoreActionsOpen((v) => !v)}
              >
                <span>更多动作</span>
                <ChevronDownIcon size={11} />
              </button>

              {moreActionsOpen &&
                moreMenuPos &&
                typeof document !== 'undefined' &&
                createPortal(
                  <div
                    ref={moreMenuRef}
                    className="sp-more-menu dui-root"
                    role="menu"
                    aria-label="更多截屏动作"
                    style={{
                      ...(typeof moreMenuPos.top === 'number'
                        ? { top: `${moreMenuPos.top}px` }
                        : { bottom: `${moreMenuPos.bottom ?? 8}px` }),
                      right: `${moreMenuPos.right}px`,
                      maxHeight: `${moreMenuPos.maxHeight}px`,
                    }}
                  >
                    <div className="sp-more-section-label">智能执行动作</div>
                    {secondaryBuiltin.map((act) => (
                      <button
                        key={act.id}
                        type="button"
                        role="menuitem"
                        className="sp-more-item"
                        disabled={!capture || isRunning}
                        onClick={() => {
                          setMoreActionsOpen(false)
                          void handleRunBuiltinAction(act.id)
                        }}
                      >
                        <span className="sp-more-item-title">{act.label}</span>
                        <span className="sp-more-item-desc">{act.description}</span>
                      </button>
                    ))}

                    {overflowPlugins.length > 0 && (
                      <>
                        <div className="sp-more-divider" />
                        <div className="sp-more-section-label">更多跨应用联动</div>
                        {overflowPlugins.map((act) => {
                          const compact = formatCompactPluginChipLabel(act)
                          return (
                            <button
                              key={act.id}
                              type="button"
                              role="menuitem"
                              className="sp-more-item"
                              disabled={!capture || isRunning}
                              onClick={() => {
                                setMoreActionsOpen(false)
                                void handleRunPluginAction(act)
                              }}
                            >
                              <span className="sp-more-item-title">
                                <span
                                  className={`sp-dot ${act.online ? 'is-ok' : 'is-wake'}`}
                                  aria-hidden="true"
                                />
                                <span>
                                  {compact.showSource
                                    ? `${compact.sourceName} · ${compact.label}`
                                    : compact.label}
                                </span>
                              </span>
                              {act.description && (
                                <span className="sp-more-item-desc">{act.description}</span>
                              )}
                            </button>
                          )
                        })}
                      </>
                    )}

                    <div className="sp-more-divider" />
                    <button
                      type="button"
                      role="menuitem"
                      className="sp-more-item is-inline"
                      onClick={() => void refreshPluginActions()}
                    >
                      <RefreshIcon size={12} className={loadingPlugins ? 'sp-spin' : undefined} />
                      <span>{loadingPlugins ? '正在刷新跨插件动作…' : '刷新跨插件动作'}</span>
                    </button>
                  </div>,
                  document.body,
                )}
            </div>
          )
        })()}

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

            {isRunning && (ephemeralSessionIdRef.current || llmAbortRef.current) ? (
              <button
                type="button"
                className="sp-send-btn is-stop"
                title="停止执行"
                aria-label="停止执行"
                onClick={() => {
                  llmAbortRef.current?.abort()
                  llmAbortRef.current = null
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
