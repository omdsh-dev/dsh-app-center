/**
 * Ephemeral Screenshot Helper (`ephemeral-store.ts`):
 * - Zero permanent gallery or history clutter!
 * - Writes ONLY a single temp PNG (`data/captures/current.png`) on disk when handing off
 *   an `imagePath` to cross-plugin actions, Agent, or DSH delegation, and keeps a lightweight
 *   1-item `data/index.json` so headless `listCaptures` works cleanly if queried.
 * - Provides image decoding, PNG clipboard copy, PNG/CSV export dialogs, and ephemeral
 *   Agent session cleanup (`cleanupEphemeralAgentSession`).
 */
import type { CaptureRegion, CaptureSource, EphemeralCapture, EphemeralResultState } from './types.ts'
import type { DshFloatingOpenOptions } from './env.d.ts'
import {
  applyAppleOcrStage,
  applyDeepSeekOcrFailure,
  applyDeepSeekOcrStage,
  isDegenerateOcrRepetition,
  type OcrRunResult,
} from './vision-ai.ts'

const LATEST_PNG_REL = 'data/captures/latest.png'
const LATEST_META_REL = 'data/captures/latest.meta.json'
const LATEST_LEGACY_META_REL = 'data/captures/latest.json'
const INDEX_REL = 'data/index.json'

function clamp(value: number, min: number, max: number): number {
  if (max < min) return min
  return Math.max(min, Math.min(max, value))
}

export function parseCaptureRegion(raw: unknown): CaptureRegion | undefined {
  if (!raw || typeof raw !== 'object') return undefined
  const rec = raw as Record<string, unknown>
  const x = Number(rec.x)
  const y = Number(rec.y)
  const width = Number(rec.width)
  const height = Number(rec.height)
  if (
    !Number.isFinite(x) ||
    !Number.isFinite(y) ||
    !Number.isFinite(width) ||
    !Number.isFinite(height) ||
    width <= 0 ||
    height <= 0
  ) {
    return undefined
  }
  const region: CaptureRegion = {
    x: Math.round(x),
    y: Math.round(y),
    width: Math.round(width),
    height: Math.round(height),
  }
  const scaleFactor = Number(rec.scaleFactor)
  if (Number.isFinite(scaleFactor) && scaleFactor > 0) region.scaleFactor = scaleFactor
  const screenX = Number(rec.screenX)
  if (Number.isFinite(screenX)) region.screenX = Math.round(screenX)
  const screenY = Number(rec.screenY)
  if (Number.isFinite(screenY)) region.screenY = Math.round(screenY)
  const screenWidth = Number(rec.screenWidth)
  if (Number.isFinite(screenWidth) && screenWidth > 0) region.screenWidth = Math.round(screenWidth)
  const screenHeight = Number(rec.screenHeight)
  if (Number.isFinite(screenHeight) && screenHeight > 0) {
    region.screenHeight = Math.round(screenHeight)
  }
  return region
}

let cachedAppDir: string | null = null

export function createEphemeralId(prefix = 'snap'): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`
}

export function stripDataUrlPrefix(dataUrl: string): { mimeType: string; base64: string } {
  const match = /^data:([^;,]+);base64,(.*)$/s.exec(dataUrl)
  if (match) return { mimeType: match[1] || 'image/png', base64: match[2] || '' }
  return { mimeType: 'image/png', base64: dataUrl }
}

export function toDataUrl(base64: string, mimeType = 'image/png'): string {
  if (base64.startsWith('data:')) return base64
  return `data:${mimeType};base64,${base64}`
}

export function guessMimeTypeFromPath(filePath: string): string {
  const lower = filePath.toLowerCase()
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg'
  if (lower.endsWith('.webp')) return 'image/webp'
  if (lower.endsWith('.gif')) return 'image/gif'
  return 'image/png'
}

export async function resolveAppDir(): Promise<string | null> {
  if (cachedAppDir) return cachedAppDir
  if (typeof window !== 'undefined') {
    if (window.__DSH_APP_EMBED__?.appDir) {
      cachedAppDir = window.__DSH_APP_EMBED__.appDir
      return cachedAppDir
    }
    try {
      const cfg = await window.DSHApp?.getRuntimeConfig?.()
      if (cfg?.appDir) {
        cachedAppDir = cfg.appDir
        return cachedAppDir
      }
    } catch {
      // ignore
    }
  }
  return null
}

export function loadImageElement(dataUrl: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('无法解码截图图像'))
    img.src = dataUrl
  })
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') resolve(reader.result)
      else reject(new Error('读取图片失败'))
    }
    reader.onerror = () => reject(new Error('读取图片失败'))
    reader.readAsDataURL(file)
  })
}

export async function normalizeDataUrlToPng(
  dataUrl: string,
): Promise<{ dataUrl: string; width: number; height: number }> {
  const img = await loadImageElement(dataUrl)
  const width = img.naturalWidth || img.width || 1
  const height = img.naturalHeight || img.height || 1
  if (dataUrl.startsWith('data:image/png;base64,')) {
    return { dataUrl, width, height }
  }
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) return { dataUrl, width, height }
  ctx.drawImage(img, 0, 0, width, height)
  return { dataUrl: canvas.toDataURL('image/png'), width, height }
}

export function makeEphemeralCapture(params: {
  dataUrl: string
  width: number
  height: number
  source: CaptureSource
  title?: string
  filePath?: string
  region?: CaptureRegion
}): EphemeralCapture {
  const sourceLabels: Record<CaptureSource, string> = {
    region: '区域截图',
    screen: '全屏截图',
    clipboard: '剪贴板截图',
    file: '图片',
    drop: '拖入图片',
  }
  const now = new Date()
  const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
  const parsedRegion = parseCaptureRegion(params.region)
  return {
    id: createEphemeralId('cap'),
    title: params.title?.trim() || `${sourceLabels[params.source]} ${hhmm}`,
    source: params.source,
    dataUrl: params.dataUrl,
    width: params.width,
    height: params.height,
    filePath: params.filePath,
    ...(parsedRegion ? { region: parsedRegion } : {}),
    createdAt: now.toISOString(),
  }
}

export interface PreCapturedLatestPayload {
  dataUrl: string
  width: number
  height: number
  mode: 'region' | 'screen'
  region?: CaptureRegion
  savedPath?: string
  relativePath: string
  capturedAt?: string
}

/**
 * Loads the pre-captured screenshot written by Host `preCapture` (`data/captures/latest.png`
 * + `data/captures/latest.meta.json`, with fallback to `latest.json`) so the floating window
 * opens directly onto the canvas right over the captured region with ZERO empty placeholder step!
 */
export async function loadPreCapturedLatest(): Promise<PreCapturedLatestPayload | null> {
  const sys = window.DSHApp?.system
  if (!sys?.readFile) return null

  try {
    const [imgRes, primaryMetaRes, legacyMetaRes] = await Promise.all([
      sys.readFile({ path: LATEST_PNG_REL, encoding: 'base64', maxBytes: 30 * 1024 * 1024 }),
      sys.readFile({ path: LATEST_META_REL, encoding: 'utf8' }).catch(() => null),
      sys.readFile({ path: LATEST_LEGACY_META_REL, encoding: 'utf8' }).catch(() => null),
    ])
    if (!imgRes?.ok || !imgRes.content) return null

    let meta: Record<string, unknown> = {}
    const metaContent =
      (primaryMetaRes?.ok && primaryMetaRes.content) ||
      (legacyMetaRes?.ok && legacyMetaRes.content) ||
      ''
    if (metaContent) {
      try {
        meta = JSON.parse(metaContent) as Record<string, unknown>
      } catch {
        meta = {}
      }
    }

    const dataUrl = toDataUrl(imgRes.content, 'image/png')
    const mode: 'region' | 'screen' = meta.mode === 'screen' ? 'screen' : 'region'
    const region = parseCaptureRegion(meta.region)
    let width = typeof meta.width === 'number' && meta.width > 0 ? Math.round(meta.width) : 0
    let height = typeof meta.height === 'number' && meta.height > 0 ? Math.round(meta.height) : 0

    if (!width || !height) {
      const img = await loadImageElement(dataUrl)
      width = img.naturalWidth || img.width || 800
      height = img.naturalHeight || img.height || 500
    }

    return {
      dataUrl,
      width,
      height,
      mode,
      ...(region ? { region } : {}),
      savedPath:
        (typeof meta.savedPath === 'string' && meta.savedPath.trim()) || imgRes.path || undefined,
      relativePath:
        (typeof meta.relativePath === 'string' && meta.relativePath.trim()) || LATEST_PNG_REL,
      capturedAt: typeof meta.capturedAt === 'string' ? meta.capturedAt : undefined,
    }
  } catch {
    return null
  }
}

/**
 * Computes clean floating studio window bounds fitting a captured screenshot's aspect ratio
 * plus toolbar & compact AI bar chrome (fallback when no desktop `region` is available).
 */
export function computeStudioWindowSize(
  imageWidth: number,
  imageHeight: number,
): { width: number; height: number } {
  const w = Math.max(1, imageWidth || 840)
  const h = Math.max(1, imageHeight || 420)
  const aspect = w / h
  const chromeH = 168
  const desiredCanvasW = Math.min(900, Math.max(640, Math.round(w * 0.65)))
  const desiredCanvasH = Math.round(desiredCanvasW / aspect)
  const width = Math.max(840, Math.min(940, desiredCanvasW + 24))
  const height = Math.max(280, Math.min(660, desiredCanvasH + chromeH))
  return { width, height }
}

export interface AnchoredStudioBounds {
  width: number
  height: number
  x?: number
  y?: number
  anchored: boolean
}

/**
 * Anchors the floating editor directly over the user's captured desktop region (zero center jump!).
 * - `minW = Math.min(840, Math.max(320, screenWidth - 24))`
 * - `width = clamp(max(region.width + 24, minW), minW, screenWidth - 24)`
 * - `height = clamp(region.height + 168, 280, screenHeight - 40)`
 * - `x` aligned near `region.x - 12`, clamped inside screen bounds
 * - `y` aligned near `region.y - 8`, clamped inside screen bounds
 */
export function computeAnchoredStudioBounds(
  imageWidth: number,
  imageHeight: number,
  region?: CaptureRegion | null,
  source: CaptureSource = 'region',
): AnchoredStudioBounds {
  const validRegion = parseCaptureRegion(region)
  if (!validRegion || source !== 'region') {
    return {
      ...computeStudioWindowSize(imageWidth, imageHeight),
      anchored: false,
    }
  }

  const screenX = typeof validRegion.screenX === 'number' ? validRegion.screenX : 0
  const screenY = typeof validRegion.screenY === 'number' ? validRegion.screenY : 0
  const fallbackScreenW =
    typeof window !== 'undefined' && window.screen?.availWidth > 0 ? window.screen.availWidth : 1440
  const fallbackScreenH =
    typeof window !== 'undefined' && window.screen?.availHeight > 0 ? window.screen.availHeight : 900
  const screenWidth =
    typeof validRegion.screenWidth === 'number' && validRegion.screenWidth > 0
      ? validRegion.screenWidth
      : fallbackScreenW
  const screenHeight =
    typeof validRegion.screenHeight === 'number' && validRegion.screenHeight > 0
      ? validRegion.screenHeight
      : fallbackScreenH

  const maxW = Math.max(320, Math.round(screenWidth - 24))
  const minW = Math.min(840, maxW)
  const maxH = Math.max(280, Math.round(screenHeight - 40))

  const width = clamp(Math.max(Math.round(validRegion.width) + 24, minW), minW, maxW)
  const height = clamp(Math.round(validRegion.height) + 168, 280, maxH)

  const minX = Math.round(screenX + 12)
  const maxX = Math.max(minX, Math.round(screenX + screenWidth - width - 12))
  const x = clamp(Math.round(validRegion.x - 12), minX, maxX)

  const minY = Math.round(screenY + 8)
  const maxY = Math.max(minY, Math.round(screenY + screenHeight - height - 12))
  const y = clamp(Math.round(validRegion.y - 8), minY, maxY)

  return { width, height, x, y, anchored: true }
}

/**
 * Persists only the active temp PNG (`data/captures/latest.png`) on disk when handing off
 * to cross-plugin actions, Agent, or DSH delegation — zero history accumulation!
 */
export async function syncTempCaptureToDisk(params: {
  capture: EphemeralCapture
  pngDataUrl: string
  width: number
  height: number
}): Promise<string> {
  const appDir = await resolveAppDir()
  const fallbackPath = appDir
    ? `${appDir.replace(/\/+$/, '')}/${LATEST_PNG_REL}`
    : params.capture.filePath || LATEST_PNG_REL

  const sys = window.DSHApp?.system
  if (!sys?.writeFile) return fallbackPath

  try {
    await sys.mkdir?.({ path: 'data/captures', recursive: true }).catch(() => {})
    const { base64 } = stripDataUrlPrefix(params.pngDataUrl)
    const writeRes = await sys.writeFile({
      path: LATEST_PNG_REL,
      content: base64,
      encoding: 'base64',
    })
    const absPath = writeRes?.path || fallbackPath
    const metaJson = JSON.stringify(
      {
        width: params.width,
        height: params.height,
        mode: params.capture.source === 'screen' ? 'screen' : 'region',
        ...(params.capture.region ? { region: params.capture.region } : {}),
        capturedAt: params.capture.createdAt,
        savedPath: absPath,
        relativePath: LATEST_PNG_REL,
      },
      null,
      2,
    )
    await Promise.all([
      sys
        .writeFile({
          path: LATEST_META_REL,
          content: metaJson,
          encoding: 'utf8',
        })
        .catch(() => {}),
      sys
        .writeFile({
          path: LATEST_LEGACY_META_REL,
          content: metaJson,
          encoding: 'utf8',
        })
        .catch(() => {}),
    ])
    await sys
      .writeFile({
        path: INDEX_REL,
        content: JSON.stringify(
          {
            version: 1,
            items: [
              {
                id: params.capture.id,
                title: params.capture.title,
                summary: '',
                tags: [],
                width: params.width,
                height: params.height,
                relativePath: LATEST_PNG_REL,
                filePath: absPath,
                ocrText: params.capture.ocrText || '',
                source: params.capture.source,
                createdAt: params.capture.createdAt,
              },
            ],
          },
          null,
          2,
        ),
        encoding: 'utf8',
      })
      .catch(() => {})
    return absPath
  } catch {
    return fallbackPath
  }
}

export async function cleanupEphemeralAgentSession(sessionId: string | null | undefined): Promise<void> {
  if (!sessionId) return
  const agent = window.DSHApp?.agent
  if (!agent) return
  try {
    await agent.cancel?.(sessionId).catch(() => {})
    await agent.deleteSession?.(sessionId).catch(() => {})
  } catch {
    // ignore cleanup failures
  }
}

export async function copyPngToClipboard(dataUrl: string): Promise<boolean> {
  try {
    if (
      typeof navigator !== 'undefined' &&
      navigator.clipboard?.write &&
      typeof ClipboardItem !== 'undefined'
    ) {
      const resp = await fetch(dataUrl)
      const blob = await resp.blob()
      const pngBlob = blob.type === 'image/png' ? blob : new Blob([blob], { type: 'image/png' })
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': pngBlob })])
      return true
    }
  } catch {
    // fallback below
  }
  try {
    if (window.DSHApp?.system?.copyText) {
      await window.DSHApp.system.copyText(dataUrl)
      return true
    }
  } catch {
    // ignore
  }
  return false
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (window.DSHApp?.system?.copyText) {
      await window.DSHApp.system.copyText(text)
      return true
    }
  } catch {
    // fallback
  }
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // ignore
  }
  return false
}

export async function savePngWithDialog(
  dataUrl: string,
  defaultName: string,
  defaultDir?: string,
): Promise<string | null> {
  const safeName = defaultName.endsWith('.png') ? defaultName : `${defaultName}.png`
  const sys = window.DSHApp?.system
  if (sys?.saveFile && sys?.writeFile) {
    const cleanDir = typeof defaultDir === 'string' && defaultDir.trim() ? defaultDir.trim() : undefined
    const pick = await sys.saveFile({
      title: '保存截图',
      buttonLabel: '保存 PNG',
      defaultName: safeName,
      ...(cleanDir ? { defaultDir: cleanDir } : {}),
      allowedExtensions: ['png'],
    })
    if (pick.canceled || !pick.path) return null
    const { base64 } = stripDataUrlPrefix(dataUrl)
    await sys.writeFile({ path: pick.path, content: base64, encoding: 'base64' })
    return pick.path
  }
  const a = document.createElement('a')
  a.href = dataUrl
  a.download = safeName
  a.click()
  return safeName
}

export async function saveCsvWithDialog(
  csvContent: string,
  defaultName: string,
  defaultDir?: string,
): Promise<string | null> {
  const safeName = defaultName.endsWith('.csv') ? defaultName : `${defaultName}.csv`
  const sys = window.DSHApp?.system
  if (sys?.saveFile && sys?.writeFile) {
    const cleanDir = typeof defaultDir === 'string' && defaultDir.trim() ? defaultDir.trim() : undefined
    const pick = await sys.saveFile({
      title: '导出表格 CSV',
      buttonLabel: '导出 CSV',
      defaultName: safeName,
      ...(cleanDir ? { defaultDir: cleanDir } : {}),
      allowedExtensions: ['csv'],
    })
    if (pick.canceled || !pick.path) return null
    await sys.writeFile({ path: pick.path, content: csvContent, encoding: 'utf8' })
    return pick.path
  }
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = safeName
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
  return safeName
}

/**
 * Computes crisp proportional Pin Sticker window dimensions clamped neatly for macOS desktop.
 * Honors exact logical captured `region.width × region.height` when available, otherwise falls
 * back to HiDPI logical size (`width / 2 × height / 2`) clamped to comfortable desktop bounds.
 */
export function computePinStickerSize(
  imageWidth: number,
  imageHeight: number,
  region?: CaptureRegion | null,
): { width: number; height: number } {
  const validRegion = parseCaptureRegion(region)
  if (validRegion) {
    const maxW =
      validRegion.screenWidth && validRegion.screenWidth > 200
        ? Math.round(validRegion.screenWidth - 40)
        : 1280
    const maxH =
      validRegion.screenHeight && validRegion.screenHeight > 200
        ? Math.round(validRegion.screenHeight - 60)
        : 820
    const scale = Math.min(1, maxW / validRegion.width, maxH / validRegion.height)
    return {
      width: Math.max(80, Math.round(validRegion.width * scale)),
      height: Math.max(60, Math.round(validRegion.height * scale)),
    }
  }

  const w = Math.max(1, imageWidth || 640)
  const h = Math.max(1, imageHeight || 400)
  const logicalW = w / 2
  const logicalH = h / 2
  const aspect = logicalW / logicalH

  let targetW = clamp(Math.round(logicalW), 120, 800)
  let targetH = Math.round(targetW / aspect)
  if (targetH > 620) {
    targetH = 620
    targetW = Math.max(80, Math.round(targetH * aspect))
  }
  if (targetH < 60) {
    targetH = 60
    targetW = clamp(Math.round(targetH * aspect), 80, 960)
  }
  return { width: targetW, height: targetH }
}

export function buildPinWindowEntryUrl(pinId: string, width: number, height: number): string {
  return `ui/floating.html?pinId=${encodeURIComponent(pinId)}&w=${Math.max(80, Math.round(width))}&h=${Math.max(60, Math.round(height))}`
}

export function buildPinWindowOpenOptions(params: {
  pinId: string
  width: number
  height: number
  region?: CaptureRegion | null
  opacity?: number
}): DshFloatingOpenOptions {
  const validRegion = parseCaptureRegion(params.region)
  const size = computePinStickerSize(params.width, params.height, validRegion)
  return {
    windowId: params.pinId,
    entry: buildPinWindowEntryUrl(params.pinId, size.width, size.height),
    ...(validRegion ? { x: validRegion.x, y: validRegion.y } : {}),
    width: size.width,
    height: size.height,
    minWidth: 80,
    minHeight: 60,
    alwaysOnTop: true,
    ...(typeof params.opacity === 'number' ? { opacity: params.opacity } : {}),
    mode: 'panel',
    title: '桌面贴图',
  }
}

export interface PinBootParams {
  pinId: string | null
  width?: number
  height?: number
}

export function parsePinBootParams(search: string): PinBootParams {
  try {
    const qs = new URLSearchParams(search)
    const rawId = qs.get('pinId')?.trim() || ''
    if (!rawId) return { pinId: null }
    const w = Number(qs.get('w'))
    const h = Number(qs.get('h'))
    return {
      pinId: rawId,
      ...(Number.isFinite(w) && w >= 80 ? { width: Math.round(w) } : {}),
      ...(Number.isFinite(h) && h >= 60 ? { height: Math.round(h) } : {}),
    }
  } catch {
    return { pinId: null }
  }
}

export function scalePinStickerSize(
  currentWidth: number,
  currentHeight: number,
  factor: number,
  aspectRatio?: number,
): { width: number; height: number } {
  const ratio =
    aspectRatio && Number.isFinite(aspectRatio) && aspectRatio > 0
      ? aspectRatio
      : Math.max(0.1, currentWidth / Math.max(1, currentHeight))
  let nextW = clamp(Math.round(currentWidth * factor), 80, 1600)
  let nextH = Math.max(60, Math.round(nextW / ratio))
  if (nextH > 1000) {
    nextH = 1000
    nextW = clamp(Math.round(nextH * ratio), 80, 1600)
  }
  if (nextH < 60) {
    nextH = 60
    nextW = clamp(Math.round(nextH * ratio), 80, 1600)
  }
  return { width: nextW, height: nextH }
}

/**
 * Merges a completed Apple Vision OCR result into the current OCR result state.
 * - If DeepSeek OCR already completed first (cold-ANE compile race), silently populates
 *   `appleText` / `appleDurationMs` so the `DeepSeek 精校 | Apple 本地` toggle appears
 *   WITHOUT overwriting the active DeepSeek text, view tab, or completion stage.
 * - Otherwise renders Apple text immediately (with refining indicator when `autoRefine` is true).
 */
export function applyParallelAppleOcrStage(
  prev: EphemeralResultState,
  appleRes: OcrRunResult,
  opts: { autoRefine: boolean; deepseekError?: string },
): EphemeralResultState {
  if (typeof prev.deepseekText === 'string') {
    const dsTrim = prev.deepseekText.trim()
    const appleTrim = (appleRes.text || '').trim()
    const dsBroken = !dsTrim || dsTrim === '未识别到文字内容。' || isDegenerateOcrRepetition(dsTrim)
    const appleValid = Boolean(appleTrim && appleTrim !== '未识别到文字内容。')
    if (dsBroken && appleValid) {
      return {
        ...prev,
        text: appleRes.text,
        durationMs: appleRes.durationMs,
        appleText: appleRes.text,
        appleDurationMs: appleRes.durationMs,
        activeOcrView: 'apple',
      }
    }
    return {
      ...prev,
      appleText: appleRes.text,
      appleDurationMs: appleRes.durationMs,
    }
  }
  const next = applyAppleOcrStage(prev, appleRes, opts.autoRefine)
  if (!opts.autoRefine && opts.deepseekError) {
    return {
      ...next,
      deepseekError: opts.deepseekError,
    }
  }
  return next
}

export interface ParallelOcrRunOptions {
  runApple: () => Promise<OcrRunResult>
  runDeepSeek: () => Promise<OcrRunResult>
  isStale: () => boolean
  waitForFullOcr?: boolean
  onStateUpdate: (updater: (prev: EphemeralResultState) => EphemeralResultState) => void
  onCaptureText?: (text: string, source: 'apple' | 'deepseek') => void
  onFirstReady?: () => void
  onAllSettled?: () => void
}

export interface ParallelOcrRunOutcome {
  text: string
  appleText: string | null
  deepseekText: string | null
  firstWinner: 'apple' | 'deepseek' | null
  allDone: Promise<void>
}

/**
 * Runs Apple Vision OCR and DeepSeek OCR concurrently in `apple-then-deepseek` mode.
 * Whichever finishes first renders immediately:
 * - Warm path (Apple ~100ms < DeepSeek ~2s): shows Apple immediately + refining badge;
 *   when DeepSeek finishes, updates `deepseekText`, switches active tab to `'deepseek'`,
 *   clears refining badge, and keeps `'apple'` toggleable.
 * - Cold-ANE path (DeepSeek ~2.2s < Apple ~12s): shows DeepSeek immediately with zero stall;
 *   when Apple finishes later, silently populates `appleText` so the segmented toggle appears
 *   without overwriting the DeepSeek view.
 */
export async function runParallelTwoStageOcr(
  opts: ParallelOcrRunOptions,
): Promise<ParallelOcrRunOutcome> {
  let appleText: string | null = null
  let deepseekText: string | null = null
  let appleSettled = false
  let deepseekSettled = false
  let appleError: string | null = null
  let deepseekError: string | null = null
  let firstWinner: 'apple' | 'deepseek' | null = null
  let firstReadyFired = false

  let resolveFirst!: () => void
  const firstReadyPromise = new Promise<void>((r) => {
    resolveFirst = r
  })

  const notifyFirstReady = () => {
    if (firstReadyFired) return
    firstReadyFired = true
    if (!opts.isStale()) opts.onFirstReady?.()
    resolveFirst()
  }

  const maybeFinalizeBothFailed = () => {
    if (!appleSettled || !deepseekSettled) return
    if (appleText === null && deepseekText === null) {
      if (!opts.isStale()) {
        const msg = deepseekError || appleError || '文字识别失败'
        opts.onStateUpdate((prev) => applyDeepSeekOcrFailure(prev, msg))
      }
      notifyFirstReady()
    }
  }

  const applePromise = Promise.resolve()
    .then(() => opts.runApple())
    .then((appleRes) => {
      appleSettled = true
      appleText = appleRes.text
      if (!firstWinner) firstWinner = 'apple'
      if (!opts.isStale()) {
        if (deepseekText === null) {
          opts.onCaptureText?.(appleRes.text, 'apple')
        }
        opts.onStateUpdate((prev) =>
          applyParallelAppleOcrStage(prev, appleRes, {
            autoRefine: !deepseekSettled,
            deepseekError: deepseekError ?? undefined,
          }),
        )
      }
      notifyFirstReady()
      return appleRes
    })
    .catch((err) => {
      appleSettled = true
      appleError = err instanceof Error ? err.message : String(err)
      maybeFinalizeBothFailed()
      return null
    })

  const deepseekPromise = Promise.resolve()
    .then(() => opts.runDeepSeek())
    .then((dsRes) => {
      deepseekSettled = true
      deepseekText = dsRes.text
      if (!firstWinner) firstWinner = 'deepseek'
      if (!opts.isStale()) {
        opts.onCaptureText?.(dsRes.text, 'deepseek')
        opts.onStateUpdate((prev) => applyDeepSeekOcrStage(prev, dsRes))
      }
      notifyFirstReady()
      return dsRes
    })
    .catch((err) => {
      deepseekSettled = true
      deepseekError = err instanceof Error ? err.message : String(err)
      if (!opts.isStale() && appleText !== null) {
        opts.onStateUpdate((prev) => applyDeepSeekOcrFailure(prev, deepseekError!))
      }
      maybeFinalizeBothFailed()
      return null
    })

  const allDone = Promise.allSettled([applePromise, deepseekPromise]).then(() => {
    if (!opts.isStale()) opts.onAllSettled?.()
    resolveFirst()
  })

  if (opts.waitForFullOcr) {
    await deepseekPromise
    if (deepseekText === null) {
      await applePromise
    }
    return {
      text: deepseekText ?? appleText ?? '',
      appleText,
      deepseekText,
      firstWinner,
      allDone,
    }
  }

  await firstReadyPromise
  return {
    text: deepseekText ?? appleText ?? '',
    appleText,
    deepseekText,
    firstWinner,
    allDone,
  }
}
