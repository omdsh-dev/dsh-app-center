/**
 * Local DSH Capability Bridge (loopback HTTP + RFC 6455 WebSocket server).
 *
 * Binds `127.0.0.1:0`, writes `~/.dsh/app-center/runtime.json` (`0600`),
 * authenticates every request with `Authorization: Bearer <appToken>` + `X-DSH-App-Id`,
 * enforces manifest-declared + tiered permissions (`permissions.ts`),
 * and forwards requests to DSH Host Cordis services.
 */
import { spawn, type ChildProcess } from 'node:child_process'
import { createHash, randomBytes, randomUUID, timingSafeEqual } from 'node:crypto'
import {
  chmodSync,
  copyFileSync,
  createReadStream,
  createWriteStream,
  existsSync,
  mkdirSync,
  readFileSync,
  realpathSync,
  rmSync,
  statSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs'
import { createServer, type IncomingMessage, type Server, type ServerResponse } from 'node:http'
import { homedir } from 'node:os'
import type { Duplex } from 'node:stream'
import { basename, dirname, extname, join, relative, resolve, sep } from 'node:path'
import type { AddressInfo } from 'node:net'
import {
  DEFAULT_LLM_MAX_CONCURRENCY,
  HOTKEY_RUNNER_APP_ID,
  SYSTEM_HOTKEY_APP_ID,
  normalizeLlmMaxConcurrency,
  resolveHotkeyScope,
  type AppCapabilityKey,
  type AppModelRole,
  type AppModelsState,
  type BridgeRuntimeFile,
  type BridgeStatusInfo,
  type CapabilityInvokeOptions,
  type CapabilityInvokeResult,
  type ContextInjectionRecord,
  type DelegatedSessionInfo,
  type ExposedCapabilityInfo,
  type ExtractedPtcSubCall,
  type ExtractedSessionMessage,
  type ExtractedToolTrace,
  type GlobalHotkeyBinding,
  type HelperPermissionKind,
  type HostScreenshotActionSpec,
  type HotkeyCollectedImage,
  type HotkeyCollectedInputs,
  type HotkeyInputSource,
  type HotkeyRunState,
  type HotkeyRunnerMessage,
  type HotkeyRunnerStepState,
  type HotkeyWorkflowStep,
  type HotkeyWorkflowStepKind,
  type LiveBuildActivity,
  type LiveSessionItem,
  type LiveSessionLatestUpdate,
  type LiveSessionTaskStats,
  type LiveSessionsPayload,
  type LiveSessionsSummary,
  type LiveWorkspaceEntry,
  type LlmQueueStats,
  type ModelCatalogPayload,
  type ModelSelectionChoice,
  type PendingNavIntent,
  type ScreenshotActionInvokeInput,
  type ScreenshotActionInvokeResult,
  type ScreenshotActionItem,
  type TimelineView,
  type UserMode,
} from '../shared/types.ts'
import type { DelegateSessionInput } from './app-capabilities.ts'
import {
  DeepSeekApiError,
  runDeepSeekOcr,
  runDeepSeekSearch,
} from './deepseek-api.ts'
import {
  MAX_AUDIO_UPLOAD_BYTES,
  serveAudioStreamWithRange,
  transcribeAudioFilePipeline,
} from './audio-pipeline.ts'
import { appendLiveStreamDraft, type LiveActivityTracker } from './live-activity.ts'
import {
  normalizeCaptureRegion,
  type HelperAppleOcrResult,
  type HelperCaptureRegion,
  type HelperManager,
} from './helper-manager.ts'
import { getBundlePath, launchBundle, SDK_SYNC_FILES } from './packager.ts'
import { buildIterateInitialPrompt, presetIdForMode } from './presets.ts'
import { cleanSessionTitle, type AppRegistry } from './registry.ts'
import type { PermissionManager } from './permissions.ts'
import { readVisualHtmlFile } from './visual-files.ts'
import {
  SystemFileResolveError,
  getMimeType,
  injectEmbedBootstrapScript,
  netFetchProxy,
  parseByteRange,
  resolveAppMediaFile,
  resolveAppSystemPath,
  resolveGenuiAssetFile,
  resolveJailedFile,
  systemDeleteFile,
  systemListDir,
  systemMkdir,
  systemOpenExternal,
  systemPickFile,
  systemReadFile,
  systemRenameFile,
  systemRevealInFinder,
  systemSaveFile,
  systemWriteFile,
} from './bridge-system.ts'
import {
  getHostService,
  type DshAttachmentRef,
  type DshAttachmentsService,
  type DshComputerUseService,
  type DshCuaAccessService,
  type DshHostContext,
  type DshLlmContentPart,
  type DshLlmImageMediaType,
  type DshLlmResponseFormat,
  type DshMcpManagerService,
  type DshScheduleService,
  type DshSessionController,
  type DshSessionPersistence,
  type DshSkillService,
  type DshSpeechController,
  type DshTextToSpeechService,
  type DshWorkspaceRegistryService,
} from './types-dsh.ts'

const WS_MAGIC_GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11'
const MAX_HTTP_BODY_BYTES = 16 * 1024 * 1024 // 16 MiB (default; supports base64 WAV audio)
const MAX_LLM_BODY_BYTES = 36 * 1024 * 1024 // 36 MiB (supports up to 4 x 6 MiB base64 images + prompt)
const MAX_DIRECT_LLM_IMAGES = 4
const MAX_DIRECT_LLM_IMAGE_BYTES = 6 * 1024 * 1024 // 6 MiB decoded per image
const MAX_WRITE_BODY_BYTES = 70 * 1024 * 1024 // 70 MiB (base64 of 50 MiB PDFs/exports)
const MAX_WS_FRAME_BYTES = 2 * 1024 * 1024
const PUBLIC_SDK_FILES = new Set<string>(SDK_SYNC_FILES)
const ALLOWED_IMAGE_MEDIA_TYPES = new Set<DshLlmImageMediaType>([
  'image/png',
  'image/jpeg',
  'image/webp',
])

const IMAGE_OCR_EXT_RE = /\.(png|jpe?g|webp|gif|bmp|tiff?|heic|heif)$/i
const DOC_OCR_EXT_RE = /\.(pdf|docx?|pptx?)$/i

function isImageOcrRequest(body: Record<string, unknown>): boolean {
  const mime = typeof body.mimeType === 'string' ? body.mimeType.trim().toLowerCase() : ''
  if (mime) {
    return mime.startsWith('image/')
  }
  const dataUrl = typeof body.dataUrl === 'string' ? body.dataUrl.trim().toLowerCase() : ''
  if (dataUrl.startsWith('data:')) {
    return dataUrl.startsWith('data:image/')
  }
  const fileName = typeof body.fileName === 'string' ? body.fileName.trim() : ''
  if (fileName) {
    if (IMAGE_OCR_EXT_RE.test(fileName)) return true
    if (DOC_OCR_EXT_RE.test(fileName)) return false
  }
  const filePath = typeof body.filePath === 'string' ? body.filePath.trim() : ''
  if (filePath) {
    if (IMAGE_OCR_EXT_RE.test(filePath)) return true
    if (DOC_OCR_EXT_RE.test(filePath)) return false
  }
  const b64 = typeof body.base64 === 'string' ? body.base64.trim() : ''
  if (b64) {
    if (/^data:image\//i.test(b64)) return true
    if (/^data:/i.test(b64)) return false
    if (
      b64.startsWith('iVBOR') ||
      b64.startsWith('/9j/') ||
      b64.startsWith('UklGR') ||
      b64.startsWith('R0lGOD') ||
      b64.startsWith('SUkq') ||
      b64.startsWith('TU0A')
    ) {
      return true
    }
  }
  return false
}

function clampNumber(value: number, min: number, max: number): number {
  if (max < min) return min
  return Math.min(max, Math.max(min, value))
}

/**
 * Computes floating studio window bounds for pre-capture flows.
 * - When Helper returns a `region` (top-left global logical screen points):
 *   - `mode === 'region'`: anchors the window right over the captured region so the image
 *     stays in place instead of jumping to the center of the screen.
 *   - `mode === 'screen'`: centers a comfortable studio window on the captured display.
 * - When `region` is absent: falls back to legacy pixel-dimension clamping.
 */
export function computeRegionAnchoredStudioBounds(
  mode: 'region' | 'screen',
  imgWidth?: number,
  imgHeight?: number,
  region?: HelperCaptureRegion,
): { x?: number; y?: number; width: number; height: number } {
  const validRegion = normalizeCaptureRegion(region)
  if (validRegion) {
    const screenX = validRegion.screenX ?? 0
    const screenY = validRegion.screenY ?? 0
    const screenWidth =
      validRegion.screenWidth ?? Math.max(1280, Math.round(validRegion.x + validRegion.width + 48))
    const screenHeight =
      validRegion.screenHeight ?? Math.max(800, Math.round(validRegion.y + validRegion.height + 200))

    const maxWinW = Math.max(320, Math.round(screenWidth - 24))
    const minWinW = Math.min(840, maxWinW)

    if (mode === 'screen') {
      const maxWinH = Math.max(280, Math.round(screenHeight - 40))
      const winWidth = clampNumber(Math.min(1040, Math.round(screenWidth - 80)), minWinW, maxWinW)
      const winHeight = clampNumber(Math.min(700, Math.round(screenHeight - 80)), 280, maxWinH)
      const winX = Math.round(screenX + (screenWidth - winWidth) / 2)
      const winY = Math.round(screenY + (screenHeight - winHeight) / 2)
      return { x: winX, y: winY, width: winWidth, height: winHeight }
    }

    const winWidth = clampNumber(
      Math.max(Math.round(validRegion.width) + 24, minWinW),
      minWinW,
      maxWinW,
    )
    const maxWinH = Math.max(280, Math.round(screenHeight - 40))
    const winHeight = clampNumber(Math.round(validRegion.height) + 168, 280, maxWinH)

    const minX = Math.round(screenX + 12)
    const maxX = Math.max(minX, Math.round(screenX + screenWidth - winWidth - 12))
    const centeredX = Math.round(validRegion.x + validRegion.width / 2 - winWidth / 2)
    const winX = clampNumber(centeredX, minX, maxX)

    const minY = Math.round(screenY + 12)
    const maxY = Math.max(minY, Math.round(screenY + screenHeight - winHeight - 12))
    const winY = clampNumber(Math.round(validRegion.y - 8), minY, maxY)

    return { x: winX, y: winY, width: winWidth, height: winHeight }
  }

  const MIN_W = 680
  const MAX_W = 940
  const MIN_H = 400
  const MAX_H = 660
  const CHROME_H = 32
  const CHROME_V = 116
  if (
    typeof imgWidth === 'number' &&
    Number.isFinite(imgWidth) &&
    imgWidth > 0 &&
    typeof imgHeight === 'number' &&
    Number.isFinite(imgHeight) &&
    imgHeight > 0
  ) {
    const maxCanvasW = MAX_W - CHROME_H
    const maxCanvasH = MAX_H - CHROME_V
    const scale = Math.min(maxCanvasW / imgWidth, maxCanvasH / imgHeight, 1)
    const desiredW = Math.round(imgWidth * scale) + CHROME_H
    const desiredH = Math.round(imgHeight * scale) + CHROME_V
    return {
      width: Math.max(MIN_W, Math.min(MAX_W, desiredW)),
      height: Math.max(MIN_H, Math.min(MAX_H, desiredH)),
    }
  }
  return { width: 820, height: 560 }
}

/* ---------------- Session Message & Stream Extraction Helpers ---------------- */

export type { ContextInjectionRecord, ExtractedPtcSubCall, ExtractedSessionMessage, ExtractedToolTrace }

const MAX_TOOL_INPUT_CHARS = 3000
const MAX_TOOL_CODE_CHARS = 8000
const MAX_TOOL_OUTPUT_CHARS = 4000
const MAX_TOOL_SUMMARY_CHARS = 80
const MAX_CONTEXT_INJECTION_CHARS = 4000

const INTERNAL_REMINDER_BLOCK_RE =
  /<(system-reminder|skill_content|command-message|local-command-stdout)(?:\s[^>]*)?>[\s\S]*?<\/\1>/gi
const INTERNAL_REMINDER_UNCLOSED_RE =
  /<(system-reminder|skill_content|command-message|local-command-stdout)(?:\s[^>]*)?>[\s\S]*$/gi
const CONTEXT_INJECTION_BLOCK_RE =
  /<(system-reminder|skill_content)(?:\s([^>]*))?>([\s\S]*?)<\/\1>/gi
const CONTEXT_INJECTION_UNCLOSED_RE =
  /<(system-reminder|skill_content)(?:\s([^>]*))?>([\s\S]*)$/i

function cleanInstructionPath(raw: string): string {
  return raw
    .trim()
    .replace(/^['"`(\[]+/, '')
    .replace(/\s*\([^)]*\)\s*$/, '')
    .replace(/['"`)\],:;]+$/, '')
    .trim()
}

function extractInstructionPaths(body: string): string[] {
  const paths: string[] = []
  const seen = new Set<string>()
  const addPath = (candidate: string) => {
    const cleaned = cleanInstructionPath(candidate)
    if (!cleaned || seen.has(cleaned)) return
    seen.add(cleaned)
    paths.push(cleaned)
  }

  const fromRe = /Instructions from:\s*([^\r\n]+)/gi
  let m: RegExpExecArray | null
  while ((m = fromRe.exec(body)) !== null) {
    for (const part of m[1].split(',')) {
      addPath(part)
    }
  }

  if (paths.length === 0) {
    const mdRe = /(?:~\/|\/|\.\.?\/)?(?:[\w.@+-]+\/)*(?:AGENTS|CLAUDE)\.md\b/gi
    while ((m = mdRe.exec(body)) !== null) {
      addPath(m[0])
    }
  }

  return paths
}

function classifyContextInjection(
  tagName: string,
  attrs: string,
  body: string,
): { label: string; tags?: string[] } {
  const lowerTag = tagName.toLowerCase()

  if (lowerTag === 'skill_content') {
    const nameMatch = /\bname\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s>]+))/i.exec(attrs)
    const skillName = (nameMatch?.[1] ?? nameMatch?.[2] ?? nameMatch?.[3] ?? '').trim()
    return {
      label: skillName || 'skill-catalog',
    }
  }

  if (/instructions from:/i.test(body) || /\b(?:AGENTS|CLAUDE)\.md\b/i.test(body)) {
    const paths = extractInstructionPaths(body)
    if (paths.length > 0) {
      return {
        label: paths.join(', '),
        tags: paths.map((p) => `${p} 已载入`),
      }
    }
  }

  if (/time sampled while preparing turn|browser time zone/i.test(body)) {
    return { label: 'time-context' }
  }

  if (
    /(?:skill[-_\s]?catalog|available[-_\s]?skills|skill_content|skills?\s+(?:are\s+)?available|<available_skills>)/i.test(
      body,
    )
  ) {
    return { label: 'skill-catalog' }
  }

  if (/\b(?:runtime(?:\s+context)?|working directory|current working directory|platform|workspace)\b/i.test(body)) {
    return { label: 'runtime-context' }
  }

  return { label: 'context-injection' }
}

export function extractContextInjectionsFromText(
  text: string,
  idPrefix = 'ctx',
): ContextInjectionRecord[] {
  if (typeof text !== 'string' || !text) return []
  const records: ContextInjectionRecord[] = []
  let idx = 0

  const pushBlock = (tagName: string, attrs: string, rawBody: string) => {
    const trimmed = rawBody.trim()
    if (!trimmed) return
    idx += 1
    const { label, tags } = classifyContextInjection(tagName, attrs, trimmed)
    records.push({
      id: `${idPrefix}-${idx}`,
      label,
      ...(tags && tags.length > 0 ? { tags } : {}),
      content: capString(trimmed, MAX_CONTEXT_INJECTION_CHARS),
    })
  }

  const closedRe = new RegExp(CONTEXT_INJECTION_BLOCK_RE.source, 'gi')
  let remainder = ''
  let lastIndex = 0
  let match: RegExpExecArray | null
  while ((match = closedRe.exec(text)) !== null) {
    remainder += text.slice(lastIndex, match.index)
    lastIndex = match.index + match[0].length
    pushBlock(match[1] ?? 'system-reminder', match[2] ?? '', match[3] ?? '')
  }
  remainder += text.slice(lastIndex)

  const unclosedMatch = CONTEXT_INJECTION_UNCLOSED_RE.exec(remainder)
  if (unclosedMatch) {
    pushBlock(
      unclosedMatch[1] ?? 'system-reminder',
      unclosedMatch[2] ?? '',
      unclosedMatch[3] ?? '',
    )
  }

  return records
}

function extractContextInjectionsFromEvent(
  ev: Record<string, unknown>,
  idPrefix: string,
): ContextInjectionRecord[] {
  const evType = typeof ev.type === 'string' ? ev.type : ''
  const data = (ev.data && typeof ev.data === 'object' ? ev.data : ev) as Record<string, unknown>
  const messageObj = (
    data.message && typeof data.message === 'object' ? data.message : data
  ) as Record<string, unknown>
  const isMetaOrSynthetic =
    ev.isMeta === true ||
    data.isMeta === true ||
    messageObj.isMeta === true ||
    ev.synthetic === true ||
    data.synthetic === true ||
    messageObj.synthetic === true ||
    ev.hidden === true ||
    data.hidden === true ||
    messageObj.hidden === true

  if (evType !== 'user/message' && !isMetaOrSynthetic) {
    return []
  }

  const content = messageObj.content ?? data.content ?? ev.content
  const rawText = extractTextFromContent(content)
  if (!rawText) return []
  return extractContextInjectionsFromText(rawText, idPrefix)
}

export function stripInternalReminderMarkup(text: string): string {
  if (typeof text !== 'string' || !text) return ''
  let cleaned = text
  for (let i = 0; i < 4; i += 1) {
    const next = cleaned.replace(INTERNAL_REMINDER_BLOCK_RE, '')
    if (next === cleaned) break
    cleaned = next
  }
  return cleaned
    .replace(INTERNAL_REMINDER_UNCLOSED_RE, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

function cleanSessionPreview(raw: string, maxLen = 120): string {
  let text = stripInternalReminderMarkup(raw)
  const markerIdx = text.lastIndexOf('【用户问题】')
  if (markerIdx >= 0) {
    text = text.slice(markerIdx + '【用户问题】'.length).replace(/^[:：\s]+/, '')
  }
  text = text.replace(/\s+/g, ' ').trim()
  if (text.length > maxLen) {
    return `${text.slice(0, maxLen - 1).trimEnd()}…`
  }
  return text
}

function capString(value: string, maxChars: number): string {
  if (value.length <= maxChars) return value
  return `${value.slice(0, Math.max(0, maxChars - 1))}…`
}

function stringifyToolInput(raw: unknown): string | undefined {
  if (raw === undefined || raw === null) return undefined
  if (typeof raw === 'string') {
    const trimmed = raw.trim()
    return trimmed ? capString(trimmed, MAX_TOOL_INPUT_CHARS) : undefined
  }
  try {
    const serialized = JSON.stringify(raw, null, 2)
    return serialized ? capString(serialized, MAX_TOOL_INPUT_CHARS) : undefined
  } catch {
    const fallback = String(raw).trim()
    return fallback ? capString(fallback, MAX_TOOL_INPUT_CHARS) : undefined
  }
}

function pickFirstCodeLine(code: string): string {
  const lines = code.split(/\r?\n/).map((l) => l.trim()).filter(Boolean)
  if (lines.length === 0) return ''
  const nonComment = lines.find(
    (l) => !l.startsWith('#') && !l.startsWith('//') && !l.startsWith('/*') && !l.startsWith('*'),
  )
  return nonComment ?? lines[0]
}

function summarizeToolInput(raw: unknown): string | undefined {
  if (raw === undefined || raw === null) return undefined
  let parsed: unknown = raw
  if (typeof raw === 'string') {
    const trimmed = raw.trim()
    if (!trimmed) return undefined
    if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
      try {
        parsed = JSON.parse(trimmed)
      } catch {
        parsed = trimmed
      }
    } else {
      parsed = trimmed
    }
  }

  let candidate = ''
  if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
    const obj = parsed as Record<string, unknown>
    const primaryKeys = [
      'description',
      'path',
      'file_path',
      'filePath',
      'filepath',
      'target_path',
      'targetPath',
      'dir',
      'directory',
      'command',
      'cmd',
      'shell_command',
      'query',
      'q',
      'pattern',
      'regex',
      'search',
      'keyword',
      'url',
      'href',
    ]
    for (const key of primaryKeys) {
      const v = obj[key]
      if (typeof v === 'string' && v.trim()) {
        candidate = v.trim()
        break
      }
    }
    if (!candidate) {
      for (const codeKey of ['code', 'script', 'source', 'expression']) {
        const v = obj[codeKey]
        if (typeof v === 'string' && v.trim()) {
          candidate = pickFirstCodeLine(v)
          break
        }
      }
    }
    if (!candidate) {
      for (const key of ['title', 'name', 'prompt', 'message', 'text', 'goal', 'task']) {
        const v = obj[key]
        if (typeof v === 'string' && v.trim()) {
          candidate = pickFirstCodeLine(v)
          break
        }
      }
    }
    if (!candidate) {
      for (const v of Object.values(obj)) {
        if (typeof v === 'string' && v.trim()) {
          candidate = pickFirstCodeLine(v)
          break
        }
      }
    }
    if (!candidate) {
      try {
        const compact = JSON.stringify(obj)
        if (compact && compact !== '{}') candidate = compact
      } catch {
        // ignore
      }
    }
  } else if (typeof parsed === 'string') {
    candidate = pickFirstCodeLine(parsed)
  } else if (Array.isArray(parsed) && parsed.length > 0) {
    try {
      candidate = JSON.stringify(parsed)
    } catch {
      candidate = String(parsed)
    }
  }

  const singleLine = candidate.replace(/\s+/g, ' ').trim()
  if (!singleLine) return undefined
  return singleLine.length > MAX_TOOL_SUMMARY_CHARS
    ? `${singleLine.slice(0, MAX_TOOL_SUMMARY_CHARS - 1).trimEnd()}…`
    : singleLine
}

function extractToolOutputText(raw: unknown): string {
  if (raw === undefined || raw === null) return ''
  if (typeof raw === 'string') return raw
  if (Array.isArray(raw)) {
    const parts: string[] = []
    for (const item of raw) {
      if (typeof item === 'string') {
        if (item) parts.push(item)
      } else if (item && typeof item === 'object') {
        const rec = item as Record<string, unknown>
        if (typeof rec.text === 'string') {
          parts.push(rec.text)
        } else if ('content' in rec) {
          const nested = extractToolOutputText(rec.content)
          if (nested) parts.push(nested)
        } else {
          try {
            parts.push(JSON.stringify(rec))
          } catch {
            // ignore
          }
        }
      }
    }
    return parts.join('\n')
  }
  if (typeof raw === 'object') {
    const rec = raw as Record<string, unknown>
    if (typeof rec.text === 'string') return rec.text
    if (typeof rec.stdout === 'string' || typeof rec.stderr === 'string') {
      const outParts: string[] = []
      if (typeof rec.stdout === 'string' && rec.stdout) outParts.push(rec.stdout)
      if (typeof rec.stderr === 'string' && rec.stderr) outParts.push(rec.stderr)
      if (outParts.length > 0) return outParts.join('\n')
    }
    if ('output' in rec && rec.output !== undefined) return extractToolOutputText(rec.output)
    if ('result' in rec && rec.result !== undefined) return extractToolOutputText(rec.result)
    if ('content' in rec && rec.content !== undefined) return extractToolOutputText(rec.content)
    if (typeof rec.message === 'string') return rec.message
    try {
      return JSON.stringify(rec, null, 2)
    } catch {
      return String(rec)
    }
  }
  return String(raw)
}

function capToolSummary(raw: string): string | undefined {
  const singleLine = raw.replace(/\s+/g, ' ').trim()
  if (!singleLine) return undefined
  return singleLine.length > MAX_TOOL_SUMMARY_CHARS
    ? `${singleLine.slice(0, MAX_TOOL_SUMMARY_CHARS - 1).trimEnd()}…`
    : singleLine
}

function parseRunCodeArguments(raw: unknown): { code?: string; description?: string } {
  if (raw === undefined || raw === null) return {}
  let parsed: unknown = raw
  if (typeof raw === 'string') {
    const trimmed = raw.trim()
    if (!trimmed) return {}
    if (trimmed.startsWith('{')) {
      try {
        parsed = JSON.parse(trimmed)
      } catch {
        return {}
      }
    } else {
      return {}
    }
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {}
  const obj = parsed as Record<string, unknown>
  const rawDesc = typeof obj.description === 'string' ? obj.description.trim() : ''
  const rawCode =
    typeof obj.code === 'string'
      ? obj.code
      : typeof obj.script === 'string'
        ? obj.script
        : typeof obj.source === 'string'
          ? obj.source
          : ''
  return {
    ...(rawDesc ? { description: rawDesc } : {}),
    ...(rawCode.trim() ? { code: rawCode } : {}),
  }
}

function enrichToolTraceWithArgs(
  trace: ExtractedToolTrace,
  toolName: string,
  rawArgs: unknown,
): void {
  if (rawArgs === undefined || rawArgs === null) return
  if (toolName === 'run_code') {
    const { code, description } = parseRunCodeArguments(rawArgs)
    if (description) {
      const cleanDesc = capToolSummary(description)
      if (cleanDesc) trace.summary = cleanDesc
    } else if (!trace.summary) {
      const fallbackSummary = summarizeToolInput(rawArgs)
      if (fallbackSummary) trace.summary = fallbackSummary
    }
    if (code) {
      const hadCode = Boolean(trace.code)
      const cappedCode = capString(code, MAX_TOOL_CODE_CHARS)
      if (!hadCode || cappedCode.length > (trace.code?.length ?? 0)) {
        trace.code = cappedCode
      }
      const cappedInput = capString(code, MAX_TOOL_INPUT_CHARS)
      if (!hadCode || !trace.input || cappedInput.length > trace.input.length) {
        trace.input = cappedInput
      }
    } else if (!trace.input) {
      const fallbackInput = stringifyToolInput(rawArgs)
      if (fallbackInput) trace.input = fallbackInput
    }
    return
  }

  const nextSummary = summarizeToolInput(rawArgs)
  if (nextSummary && !trace.summary) {
    trace.summary = nextSummary
  }
  const nextInput = stringifyToolInput(rawArgs)
  if (nextInput && (!trace.input || nextInput.length > trace.input.length)) {
    trace.input = nextInput
  }
}

function buildToolTraceFromCall(
  toolName: string,
  callId: string | undefined,
  rawArgs: unknown,
): ExtractedToolTrace {
  const trace: ExtractedToolTrace = {
    ...(callId ? { id: callId } : {}),
    name: toolName,
  }
  enrichToolTraceWithArgs(trace, toolName, rawArgs)
  return trace
}

function extractReasoningFromContent(content: unknown, fallback?: unknown): string | undefined {
  const parts: string[] = []
  if (Array.isArray(content)) {
    for (const block of content) {
      if (!block || typeof block !== 'object') continue
      const rec = block as Record<string, unknown>
      if (rec.type === 'reasoning' || rec.type === 'thinking') {
        const chunk =
          typeof rec.text === 'string' && rec.text.trim()
            ? rec.text
            : typeof rec.thinking === 'string' && rec.thinking.trim()
              ? rec.thinking
              : typeof rec.reasoning === 'string' && rec.reasoning.trim()
                ? rec.reasoning
                : rec.content !== undefined
                  ? extractTextFromContent(rec.content)
                  : ''
        if (chunk.trim()) parts.push(chunk.trim())
      }
    }
  }
  if (parts.length === 0 && typeof fallback === 'string' && fallback.trim()) {
    parts.push(fallback.trim())
  }
  return parts.length > 0 ? parts.join('\n\n') : undefined
}

function hasNonTextUserAttachment(content: unknown): boolean {
  if (!Array.isArray(content)) return false
  for (const block of content) {
    if (!block || typeof block !== 'object') continue
    const rec = block as Record<string, unknown>
    const bType = typeof rec.type === 'string' ? rec.type : ''
    if (
      bType === 'text' ||
      bType === 'thinking' ||
      bType === 'reasoning' ||
      bType === 'tool-call' ||
      bType === 'tool_use' ||
      bType === 'tool-result' ||
      bType === 'tool_result'
    ) {
      continue
    }
    if (
      bType === 'image' ||
      bType === 'image_url' ||
      bType === 'file' ||
      bType === 'audio' ||
      bType === 'video' ||
      bType === 'document' ||
      bType === 'attachment' ||
      Boolean(rec.attachment && typeof rec.attachment === 'object')
    ) {
      return true
    }
  }
  return false
}

function parseEventTimestampMs(
  ev: Record<string, unknown>,
  data: Record<string, unknown>,
): number | undefined {
  const raw =
    ev.time ??
    ev.timestamp ??
    ev.createdAt ??
    data.time ??
    data.timestamp ??
    data.createdAt
  if (typeof raw === 'number' && Number.isFinite(raw)) return raw
  if (typeof raw === 'string' && raw.trim()) {
    const parsed = Date.parse(raw)
    if (Number.isFinite(parsed)) return parsed
  }
  return undefined
}

function parseNonNegativeDurationMs(...candidates: unknown[]): number | undefined {
  for (const c of candidates) {
    if (typeof c === 'number' && Number.isFinite(c) && c >= 0) {
      return Math.round(c)
    }
  }
  return undefined
}

interface ExtractedToolResultSignal {
  callId?: string
  toolName?: string
  output: string
  isError: boolean
  durationMs?: number
  tsMs?: number
}

function extractToolResultsFromEvent(ev: Record<string, unknown>): ExtractedToolResultSignal[] {
  const results: ExtractedToolResultSignal[] = []
  const data = (ev.data && typeof ev.data === 'object' ? ev.data : ev) as Record<string, unknown>
  const messageObj = (
    data.message && typeof data.message === 'object' ? data.message : data
  ) as Record<string, unknown>
  const tsMs = parseEventTimestampMs(ev, data)

  const evType = typeof ev.type === 'string' ? ev.type : ''
  if (evType === 'tool/result' || evType === 'tool-result' || evType === 'tool_result') {
    const messageSource =
      messageObj.source && typeof messageObj.source === 'object'
        ? (messageObj.source as Record<string, unknown>)
        : undefined
    const dataSource =
      data.source && typeof data.source === 'object'
        ? (data.source as Record<string, unknown>)
        : undefined
    const callIdCandidate =
      data.toolCallId ??
      data.callId ??
      data.tool_use_id ??
      messageObj.toolCallId ??
      messageObj.callId ??
      messageObj.tool_use_id ??
      messageSource?.toolCallId ??
      messageSource?.callId ??
      dataSource?.toolCallId ??
      dataSource?.callId ??
      ev.toolCallId ??
      ev.callId ??
      ev.tool_use_id ??
      data.id ??
      ev.id
    const callId =
      typeof callIdCandidate === 'string' && callIdCandidate.trim()
        ? callIdCandidate.trim()
        : undefined
    const nameCandidate =
      data.toolName ??
      data.name ??
      messageObj.toolName ??
      messageObj.name ??
      messageSource?.toolName ??
      messageSource?.name ??
      dataSource?.toolName ??
      dataSource?.name ??
      ev.toolName ??
      ev.name
    const toolName =
      typeof nameCandidate === 'string' && nameCandidate.trim()
        ? nameCandidate.trim()
        : undefined
    const rawError = data.error ?? messageObj.error ?? ev.error
    const isError =
      data.isError === true ||
      data.is_error === true ||
      messageObj.isError === true ||
      messageObj.is_error === true ||
      messageSource?.isError === true ||
      ev.isError === true ||
      ev.is_error === true ||
      data.status === 'error' ||
      messageObj.status === 'error' ||
      ev.status === 'error' ||
      data.ok === false ||
      Boolean(rawError && rawError !== false)
    const rawOut =
      data.output ??
      data.result ??
      data.content ??
      messageObj.output ??
      messageObj.result ??
      messageObj.content ??
      ev.output ??
      ev.result ??
      ev.content ??
      (rawError && rawError !== true ? rawError : undefined)
    const output = capString(extractToolOutputText(rawOut).trim(), MAX_TOOL_OUTPUT_CHARS)
    const durationMs = parseNonNegativeDurationMs(
      data.durationMs,
      data.duration_ms,
      data.elapsedMs,
      messageObj.durationMs,
      messageObj.duration_ms,
      messageObj.elapsedMs,
      ev.durationMs,
      ev.duration_ms,
      ev.elapsedMs,
    )
    results.push({ callId, toolName, output, isError, durationMs, tsMs })
    return results
  }

  const content = messageObj.content ?? data.content ?? ev.content
  if (Array.isArray(content)) {
    for (const block of content) {
      if (!block || typeof block !== 'object') continue
      const rec = block as Record<string, unknown>
      if (rec.type !== 'tool-result' && rec.type !== 'tool_result') continue
      const callIdCandidate = rec.toolCallId ?? rec.callId ?? rec.tool_use_id ?? rec.id
      const callId =
        typeof callIdCandidate === 'string' && callIdCandidate.trim()
          ? callIdCandidate.trim()
          : undefined
      const nameCandidate = rec.toolName ?? rec.name
      const toolName =
        typeof nameCandidate === 'string' && nameCandidate.trim()
          ? nameCandidate.trim()
          : undefined
      const rawError = rec.error
      const isError =
        rec.isError === true ||
        rec.is_error === true ||
        rec.status === 'error' ||
        rec.ok === false ||
        Boolean(rawError && rawError !== false)
      const rawOut =
        rec.output ??
        rec.result ??
        rec.content ??
        rec.text ??
        (rawError && rawError !== true ? rawError : undefined)
      const output = capString(extractToolOutputText(rawOut).trim(), MAX_TOOL_OUTPUT_CHARS)
      const durationMs = parseNonNegativeDurationMs(
        rec.durationMs,
        rec.duration_ms,
        rec.elapsedMs,
      )
      results.push({ callId, toolName, output, isError, durationMs, tsMs })
    }
  }

  return results
}

function extractTextFromContent(content: unknown): string {
  if (typeof content === 'string') return content
  if (Array.isArray(content)) {
    const parts: string[] = []
    for (const block of content) {
      if (typeof block === 'string') {
        parts.push(block)
      } else if (block && typeof block === 'object') {
        const rec = block as Record<string, unknown>
        if (rec.type === 'text' && typeof rec.text === 'string') {
          parts.push(rec.text)
        } else if (
          typeof rec.text === 'string' &&
          rec.type !== 'thinking' &&
          rec.type !== 'reasoning' &&
          rec.type !== 'tool-result' &&
          rec.type !== 'tool_result' &&
          rec.type !== 'tool-call' &&
          rec.type !== 'tool_use'
        ) {
          parts.push(rec.text)
        }
      }
    }
    return parts.join('')
  }
  if (content && typeof content === 'object') {
    const rec = content as Record<string, unknown>
    if (typeof rec.text === 'string') return rec.text
    if ('content' in rec) return extractTextFromContent(rec.content)
  }
  return ''
}

function unwrapSessionEvent(record: unknown): Record<string, unknown> | null {
  if (!record || typeof record !== 'object') return null
  const rec = record as Record<string, unknown>
  if (rec.type === 'event' && rec.event && typeof rec.event === 'object') {
    return rec.event as Record<string, unknown>
  }
  if (typeof rec.type === 'string') {
    return rec
  }
  return null
}

function extractMessageFromEvent(ev: Record<string, unknown>): ExtractedSessionMessage | null {
  const evType = ev.type
  if (evType !== 'assistant/message' && evType !== 'user/message') return null
  const role: 'user' | 'assistant' = evType === 'assistant/message' ? 'assistant' : 'user'
  const data = (ev.data && typeof ev.data === 'object' ? ev.data : ev) as Record<string, unknown>
  const messageObj = (data.message && typeof data.message === 'object' ? data.message : data) as Record<string, unknown>
  const content = messageObj.content ?? data.content ?? ev.content

  if (role === 'user') {
    const isMetaUser =
      ev.isMeta === true ||
      data.isMeta === true ||
      messageObj.isMeta === true ||
      ev.synthetic === true ||
      data.synthetic === true ||
      messageObj.synthetic === true ||
      ev.hidden === true ||
      data.hidden === true ||
      messageObj.hidden === true
    if (isMetaUser) return null
  }

  const rawText = extractTextFromContent(content)
  const text = role === 'user' ? stripInternalReminderMarkup(rawText) : rawText
  if (role === 'user' && !text && !hasNonTextUserAttachment(content)) {
    return null
  }

  const seq = typeof ev.seq === 'number' ? ev.seq : undefined
  const tsRaw =
    ev.time ??
    ev.timestamp ??
    ev.createdAt ??
    data.time ??
    data.timestamp ??
    data.createdAt
  const timestamp =
    typeof tsRaw === 'string'
      ? tsRaw
      : typeof tsRaw === 'number'
        ? new Date(tsRaw).toISOString()
        : undefined
  const id =
    (typeof messageObj.id === 'string' && messageObj.id) ||
    (typeof ev.id === 'string' && ev.id) ||
    (seq !== undefined ? `msg-${seq}` : randomUUID())

  const reasoning =
    role === 'assistant'
      ? extractReasoningFromContent(
          content,
          messageObj.reasoning ?? messageObj.thinking ?? data.reasoning ?? data.thinking,
        )
      : undefined

  const tools: ExtractedToolTrace[] = []
  const visuals: Array<Record<string, unknown>> = []
  if (role === 'assistant' && Array.isArray(content)) {
    for (const block of content) {
      if (!block || typeof block !== 'object') continue
      const rec = block as Record<string, unknown>
      if (rec.type === 'tool-call' || rec.type === 'tool_use') {
        const toolName =
          typeof rec.name === 'string' && rec.name
            ? rec.name
            : typeof rec.toolName === 'string' && rec.toolName
              ? rec.toolName
              : ''
        if (!toolName) continue
        const callId =
          (typeof rec.id === 'string' && rec.id) ||
          (typeof rec.toolCallId === 'string' && rec.toolCallId) ||
          (typeof rec.callId === 'string' && rec.callId) ||
          undefined
        const rawArgs = rec.arguments !== undefined ? rec.arguments : rec.input
        tools.push(buildToolTraceFromCall(toolName, callId, rawArgs))
        if (toolName === 'render_visual') {
          if (typeof rawArgs === 'string') {
            try {
              const parsed = JSON.parse(rawArgs) as Record<string, unknown>
              if (parsed && typeof parsed === 'object') visuals.push(parsed)
            } catch {
              // ignore partial JSON
            }
          } else if (rawArgs && typeof rawArgs === 'object' && !Array.isArray(rawArgs)) {
            visuals.push(rawArgs as Record<string, unknown>)
          }
        }
      }
    }
  }

  return {
    id,
    role,
    text,
    ...(reasoning ? { reasoning } : {}),
    content,
    seq,
    timestamp,
    createdAt: timestamp,
    ...(tools.length > 0 ? { tools } : {}),
    ...(visuals.length > 0 ? { visuals } : {}),
  }
}

export function extractMessagesFromRecords(records: unknown[] | undefined): {
  messages: ExtractedSessionMessage[]
  lastAssistantText: string
} {
  const messages: ExtractedSessionMessage[] = []
  let lastAssistantText = ''
  if (!Array.isArray(records)) {
    return { messages, lastAssistantText }
  }

  const toolTraceById = new Map<string, { trace: ExtractedToolTrace; callTsMs?: number }>()
  const allTraces: Array<{ trace: ExtractedToolTrace; callTsMs?: number }> = []
  const ptcSubCallById = new Map<string, { subCall: ExtractedPtcSubCall; startTsMs?: number }>()
  let ptcSubCallCounter = 0
  let pendingContextInjections: ContextInjectionRecord[] = []
  let injectionBatchIndex = 0
  let turnStartTsMs: number | undefined
  let hasExplicitTurnStart = false
  let stepStartTsMs: number | undefined
  let seenAssistantInTurn = false

  const attachToolResult = (res: ExtractedToolResultSignal) => {
    let target = res.callId ? toolTraceById.get(res.callId) : undefined
    if (!target && res.toolName) {
      for (let i = allTraces.length - 1; i >= 0; i -= 1) {
        const candidate = allTraces[i]
        if (
          candidate.trace.name === res.toolName &&
          (candidate.trace.status === undefined || candidate.trace.status === 'running')
        ) {
          target = candidate
          break
        }
      }
    }
    if (!target) return
    target.trace.status = res.isError ? 'error' : 'done'
    if (res.output) {
      target.trace.output = res.output
    }
    if (res.durationMs !== undefined) {
      target.trace.durationMs = res.durationMs
    } else if (
      target.callTsMs !== undefined &&
      res.tsMs !== undefined &&
      res.tsMs >= target.callTsMs
    ) {
      target.trace.durationMs = Math.round(res.tsMs - target.callTsMs)
    }
  }

  const resolvePtcParentTrace = (data: Record<string, unknown>) => {
    const rootCallId =
      typeof data.rootCallId === 'string' && data.rootCallId.trim()
        ? data.rootCallId.trim()
        : undefined
    const parentCallId =
      typeof data.parentCallId === 'string' && data.parentCallId.trim()
        ? data.parentCallId.trim()
        : undefined
    const direct =
      (rootCallId ? toolTraceById.get(rootCallId) : undefined) ??
      (parentCallId ? toolTraceById.get(parentCallId) : undefined)
    if (direct) return direct
    if (!rootCallId && !parentCallId) {
      for (let i = allTraces.length - 1; i >= 0; i -= 1) {
        const candidate = allTraces[i]
        if (
          candidate.trace.name === 'run_code' &&
          (candidate.trace.status === undefined || candidate.trace.status === 'running')
        ) {
          return candidate
        }
      }
    }
    return undefined
  }

  for (const record of records) {
    const ev = unwrapSessionEvent(record)
    if (!ev) continue

    const evType = typeof ev.type === 'string' ? ev.type : ''
    const data = (ev.data && typeof ev.data === 'object' ? ev.data : ev) as Record<string, unknown>
    const messageObj = (
      data.message && typeof data.message === 'object' ? data.message : data
    ) as Record<string, unknown>
    const evTsMs = parseEventTimestampMs(ev, data)

    const toolResults = extractToolResultsFromEvent(ev)
    for (const tr of toolResults) {
      attachToolResult(tr)
    }

    // Handle standalone tool/call events enriching an announced tool-call (arguments & exact start time)
    if (evType === 'tool/call') {
      const callIdRaw =
        data.callId ?? data.toolCallId ?? data.id ?? ev.callId ?? ev.toolCallId
      const callId =
        typeof callIdRaw === 'string' && callIdRaw.trim() ? callIdRaw.trim() : undefined
      const nameRaw = data.name ?? data.toolName ?? ev.name ?? ev.toolName
      const toolName =
        typeof nameRaw === 'string' && nameRaw.trim() ? nameRaw.trim() : ''
      const rawArgs =
        data.arguments !== undefined
          ? data.arguments
          : data.args !== undefined
            ? data.args
            : data.input !== undefined
              ? data.input
              : ev.arguments ?? ev.args ?? ev.input

      let entry = callId ? toolTraceById.get(callId) : undefined
      if (!entry && toolName) {
        for (let i = allTraces.length - 1; i >= 0; i -= 1) {
          const candidate = allTraces[i]
          if (
            candidate.trace.name === toolName &&
            candidate.trace.status === undefined &&
            (!callId || !candidate.trace.id)
          ) {
            entry = candidate
            break
          }
        }
      }

      if (entry) {
        if (callId && !entry.trace.id) {
          entry.trace.id = callId
          toolTraceById.set(callId, entry)
        }
        if (evTsMs !== undefined) {
          entry.callTsMs = evTsMs
        }
        if (entry.trace.status === undefined) {
          entry.trace.status = 'running'
        }
        enrichToolTraceWithArgs(entry.trace, entry.trace.name || toolName, rawArgs)
      } else if (toolName) {
        const trace = buildToolTraceFromCall(toolName, callId, rawArgs)
        trace.status = 'running'
        const newEntry = { trace, callTsMs: evTsMs }
        allTraces.push(newEntry)
        if (callId) {
          toolTraceById.set(callId, newEntry)
        }
        const lastMsg = messages[messages.length - 1]
        if (seenAssistantInTurn && lastMsg && lastMsg.role === 'assistant') {
          if (!Array.isArray(lastMsg.tools)) lastMsg.tools = []
          lastMsg.tools.push(trace)
        }
      }
      continue
    }

    // Handle PTC nested sub-call lifecycle (`tool/ptc-dispatch-start` & `tool/ptc-dispatch`)
    if (evType === 'tool/ptc-dispatch-start' || evType === 'tool/ptc-dispatch') {
      const parentEntry = resolvePtcParentTrace(data)
      if (!parentEntry) continue
      if (!Array.isArray(parentEntry.trace.subCalls)) {
        parentEntry.trace.subCalls = []
      }
      const rawSubId = data.subCallId ?? data.callId ?? data.id ?? ev.subCallId
      const subCallId =
        typeof rawSubId === 'string' && rawSubId.trim() ? rawSubId.trim() : undefined
      const rawSubName = data.name ?? data.toolName ?? ev.name ?? ev.toolName
      const subName =
        typeof rawSubName === 'string' && rawSubName.trim() ? rawSubName.trim() : 'tool'
      const subArgs =
        data.arguments !== undefined
          ? data.arguments
          : data.args !== undefined
            ? data.args
            : data.input !== undefined
              ? data.input
              : ev.arguments ?? ev.args ?? ev.input
      const subSummary = summarizeToolInput(subArgs)
      const subInput = stringifyToolInput(subArgs)

      let subEntry = subCallId ? ptcSubCallById.get(subCallId) : undefined
      if (!subEntry && evType === 'tool/ptc-dispatch' && !subCallId) {
        const runningMatch = [...parentEntry.trace.subCalls]
          .reverse()
          .find((s) => s.name === subName && s.status === 'running')
        if (runningMatch) {
          subEntry = ptcSubCallById.get(runningMatch.id) ?? { subCall: runningMatch }
        }
      }

      if (!subEntry) {
        const resolvedId =
          subCallId ??
          `${parentEntry.trace.id ?? 'ptc'}:ptc:${++ptcSubCallCounter}`
        const subCall: ExtractedPtcSubCall = {
          id: resolvedId,
          name: subName,
          ...(subSummary ? { summary: subSummary } : {}),
          ...(subInput ? { input: subInput } : {}),
          status: 'running',
        }
        parentEntry.trace.subCalls.push(subCall)
        subEntry = {
          subCall,
          startTsMs: evType === 'tool/ptc-dispatch-start' ? evTsMs : undefined,
        }
        ptcSubCallById.set(resolvedId, subEntry)
      } else {
        if (subSummary && !subEntry.subCall.summary) {
          subEntry.subCall.summary = subSummary
        }
        if (subInput && (!subEntry.subCall.input || subInput.length > subEntry.subCall.input.length)) {
          subEntry.subCall.input = subInput
        }
        if (evType === 'tool/ptc-dispatch-start' && evTsMs !== undefined && subEntry.startTsMs === undefined) {
          subEntry.startTsMs = evTsMs
        }
      }

      if (evType === 'tool/ptc-dispatch') {
        const rawError = data.error ?? ev.error
        const isError =
          data.isError === true ||
          data.is_error === true ||
          ev.isError === true ||
          ev.is_error === true ||
          data.status === 'error' ||
          data.ok === false ||
          Boolean(rawError && rawError !== false)
        const rawOut =
          data.output ??
          data.result ??
          data.content ??
          ev.output ??
          ev.result ??
          ev.content ??
          (rawError && rawError !== true ? rawError : undefined)
        const output = capString(extractToolOutputText(rawOut).trim(), MAX_TOOL_OUTPUT_CHARS)
        subEntry.subCall.status = isError ? 'error' : 'done'
        if (output) {
          subEntry.subCall.output = output
        }
        const explicitSubDur = parseNonNegativeDurationMs(
          data.durationMs,
          data.duration_ms,
          data.elapsedMs,
          ev.durationMs,
          ev.duration_ms,
          ev.elapsedMs,
        )
        if (explicitSubDur !== undefined) {
          subEntry.subCall.durationMs = explicitSubDur
        } else if (
          subEntry.startTsMs !== undefined &&
          evTsMs !== undefined &&
          evTsMs >= subEntry.startTsMs
        ) {
          subEntry.subCall.durationMs = Math.round(evTsMs - subEntry.startTsMs)
        }
      }
      continue
    }

    // Extract structured context injections (<system-reminder> / <skill_content>) without leaking user bubbles
    const seqTag = typeof ev.seq === 'number' ? String(ev.seq) : String(++injectionBatchIndex)
    const extractedInjections = extractContextInjectionsFromEvent(ev, `ctx-${seqTag}`)
    if (extractedInjections.length > 0) {
      pendingContextInjections.push(...extractedInjections)
    }

    // Track per-step boundaries for accurate reasoningDurationMs
    if (
      evType === 'step/start' ||
      evType === 'step/started' ||
      evType === 'step.start' ||
      evType === 'step.started'
    ) {
      if (evTsMs !== undefined) {
        stepStartTsMs = evTsMs
      }
      continue
    }

    if (
      evType === 'step/end' ||
      evType === 'step/ended' ||
      evType === 'step/completed' ||
      evType === 'step.end'
    ) {
      stepStartTsMs = undefined
      continue
    }

    // Track explicit turn boundary events when present (`turn/start` & `turn/started`)
    if (
      evType === 'turn/start' ||
      evType === 'turn/started' ||
      evType === 'turn.start' ||
      evType === 'turn.started'
    ) {
      if (evTsMs !== undefined) {
        turnStartTsMs = evTsMs
        hasExplicitTurnStart = true
        seenAssistantInTurn = false
        stepStartTsMs = undefined
      }
      continue
    }

    if (
      evType === 'turn/end' ||
      evType === 'turn/ended' ||
      evType === 'turn/completed' ||
      evType === 'turn.end' ||
      evType === 'turn.completed' ||
      evType === 'turn/finished'
    ) {
      const lastMsg = messages[messages.length - 1]
      if (seenAssistantInTurn && lastMsg && lastMsg.role === 'assistant') {
        const turnDur =
          parseNonNegativeDurationMs(
            data.turnDurationMs,
            data.durationMs,
            data.duration_ms,
            data.elapsedMs,
            ev.turnDurationMs,
            ev.durationMs,
            ev.duration_ms,
            ev.elapsedMs,
          ) ??
          (turnStartTsMs !== undefined && evTsMs !== undefined && evTsMs >= turnStartTsMs
            ? Math.round(evTsMs - turnStartTsMs)
            : undefined)
        if (turnDur !== undefined) {
          lastMsg.turnDurationMs = turnDur
          lastMsg.durationMs = turnDur
        }
      }
      hasExplicitTurnStart = false
      stepStartTsMs = undefined
      continue
    }

    const msg = extractMessageFromEvent(ev)
    if (!msg) {
      // Synthetic/meta user record (not a mid-turn tool_result) can seed turnStartTsMs if none yet
      if (
        evType === 'user/message' &&
        toolResults.length === 0 &&
        evTsMs !== undefined &&
        turnStartTsMs === undefined
      ) {
        turnStartTsMs = evTsMs
      }
      continue
    }

    if (msg.role === 'user') {
      stepStartTsMs = undefined
      if (seenAssistantInTurn) {
        turnStartTsMs = evTsMs
        hasExplicitTurnStart = false
        seenAssistantInTurn = false
      } else if (!hasExplicitTurnStart && evTsMs !== undefined) {
        turnStartTsMs = evTsMs
      }
      messages.push(msg)
      continue
    }

    // Assistant message
    seenAssistantInTurn = true
    if (pendingContextInjections.length > 0) {
      msg.contextInjections = pendingContextInjections
      pendingContextInjections = []
    }

    if (msg.reasoning) {
      const explicitReasoningDur = parseNonNegativeDurationMs(
        data.reasoningDurationMs,
        messageObj.reasoningDurationMs,
        ev.reasoningDurationMs,
      )
      if (explicitReasoningDur !== undefined) {
        msg.reasoningDurationMs = explicitReasoningDur
      } else if (stepStartTsMs !== undefined && evTsMs !== undefined && evTsMs >= stepStartTsMs) {
        msg.reasoningDurationMs = Math.round(evTsMs - stepStartTsMs)
      }
    }
    stepStartTsMs = undefined

    const explicitDurationMs = parseNonNegativeDurationMs(
      data.durationMs,
      data.duration_ms,
      data.elapsedMs,
      messageObj.durationMs,
      messageObj.duration_ms,
      messageObj.elapsedMs,
      ev.durationMs,
      ev.duration_ms,
      ev.elapsedMs,
    )
    if (explicitDurationMs !== undefined) {
      msg.durationMs = explicitDurationMs
    } else if (turnStartTsMs !== undefined && evTsMs !== undefined && evTsMs >= turnStartTsMs) {
      msg.durationMs = Math.round(evTsMs - turnStartTsMs)
    }

    messages.push(msg)

    if (msg.text) {
      lastAssistantText = msg.text
    }
    if (Array.isArray(msg.tools) && msg.tools.length > 0) {
      for (const trace of msg.tools) {
        const entry = { trace, callTsMs: evTsMs }
        allTraces.push(entry)
        if (trace.id) {
          toolTraceById.set(trace.id, entry)
        }
      }
    }
  }

  return { messages, lastAssistantText }
}

export async function readSessionMessages(
  controller: DshSessionController,
  sessionId: string,
  signal: AbortSignal,
  maxMessages = 60,
): Promise<{ messages: ExtractedSessionMessage[]; lastAssistantText: string }> {
  const address = { kind: 'session' as const, sessionId }
  try {
    if (typeof controller.events === 'function') {
      const page = await controller.events({ address, maxMessages }, signal)
      return extractMessagesFromRecords(page?.records)
    }
  } catch {
    // ignore transient read failures
  }
  return { messages: [], lastAssistantText: '' }
}

export async function readLastAssistantText(
  controller: DshSessionController,
  sessionId: string,
  signal: AbortSignal,
): Promise<string> {
  const { lastAssistantText } = await readSessionMessages(controller, sessionId, signal, 30)
  return lastAssistantText
}

function parseModalitiesForVision(val: unknown): boolean | undefined {
  if (typeof val === 'boolean') return val
  if (typeof val === 'string') {
    const inputSide = val.includes('->') ? val.split('->')[0] : val
    if (/\b(?:image|images|vision|multimodal)\b/i.test(inputSide)) return true
    if (/\btext\b/i.test(inputSide)) return false
    return undefined
  }
  if (Array.isArray(val)) {
    const strItems = val.filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
    if (strItems.length === 0) return undefined
    return strItems.some((item) => /image|vision|photo|picture|multimodal/i.test(item))
  }
  if (val && typeof val === 'object') {
    const rec = val as Record<string, unknown>
    if ('input' in rec) {
      const fromInput = parseModalitiesForVision(rec.input)
      if (fromInput !== undefined) return fromInput
    }
    for (const key of ['image', 'images', 'vision', 'imageInput', 'image_input', 'multimodal']) {
      if (typeof rec[key] === 'boolean') return rec[key] as boolean
    }
  }
  return undefined
}

function extractSupportsVisionFromRecord(raw: unknown): boolean | undefined {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined
  const rec = raw as Record<string, unknown>

  for (const key of [
    'supportsVision',
    'supports_vision',
    'vision',
    'supportsImages',
    'supports_images',
    'supportsImage',
    'supportsImageInput',
    'imageInput',
    'image_input',
    'multimodal',
  ]) {
    if (typeof rec[key] === 'boolean') return rec[key] as boolean
  }

  for (const key of ['inputModalities', 'input_modalities', 'modalities']) {
    if (key in rec && rec[key] !== undefined) {
      const parsed = parseModalitiesForVision(rec[key])
      if (parsed !== undefined) return parsed
    }
  }

  for (const nestedKey of ['capabilities', 'features', 'architecture', 'spec', 'meta']) {
    const nested = rec[nestedKey]
    if (nested && typeof nested === 'object' && !Array.isArray(nested)) {
      const nRec = nested as Record<string, unknown>
      for (const key of [
        'supportsVision',
        'vision',
        'image',
        'images',
        'imageInput',
        'image_input',
        'multimodal',
      ]) {
        if (typeof nRec[key] === 'boolean') return nRec[key] as boolean
      }
      for (const key of ['inputModalities', 'input_modalities', 'modalities', 'modality']) {
        if (key in nRec && nRec[key] !== undefined) {
          const parsed = parseModalitiesForVision(nRec[key])
          if (parsed !== undefined) return parsed
        }
      }
    }
  }

  return undefined
}

async function enrichCatalogWithVisionInfo(
  ctx: DshHostContext,
  catalog: ModelCatalogPayload,
): Promise<ModelCatalogPayload> {
  if (catalog.groups.length === 0) return catalog
  const llm = getHostService<DshHostContext['llm']>(ctx, 'llm')
  if (!llm || (typeof llm.resolveModelInfo !== 'function' && typeof llm.listModels !== 'function')) {
    return catalog
  }
  const needsEnrichment = catalog.groups.some((g) =>
    g.models.some((m) => (m as { supportsVision?: boolean }).supportsVision === undefined),
  )
  if (!needsEnrichment) return catalog

  const enrichedGroups = await Promise.all(
    catalog.groups.map(async (group) => {
      const groupNeeds = group.models.some(
        (m) => (m as { supportsVision?: boolean }).supportsVision === undefined,
      )
      if (!groupNeeds) return group

      let listedMap: Map<string, Record<string, unknown>> | null = null
      if (typeof llm.listModels === 'function') {
        try {
          const rawListed = await llm.listModels(group.id)
          if (Array.isArray(rawListed)) {
            listedMap = new Map()
            for (const item of rawListed) {
              if (item && typeof item === 'object' && typeof (item as Record<string, unknown>).id === 'string') {
                listedMap.set(String((item as Record<string, unknown>).id), item as Record<string, unknown>)
              }
            }
          }
        } catch {
          // non-fatal enrichment failure
        }
      }

      const models = await Promise.all(
        group.models.map(async (model) => {
          if ((model as { supportsVision?: boolean }).supportsVision !== undefined) {
            return model
          }
          let supportsVision: boolean | undefined = listedMap
            ? extractSupportsVisionFromRecord(listedMap.get(model.id))
            : undefined
          if (typeof llm.resolveModelInfo === 'function') {
            try {
              const info = await llm.resolveModelInfo(group.id, model.id)
              const fromInfo = extractSupportsVisionFromRecord(info)
              if (fromInfo !== undefined) supportsVision = fromInfo
            } catch {
              // non-fatal enrichment failure
            }
          }
          if (supportsVision === undefined) return model
          return { ...model, supportsVision } as typeof model
        }),
      )
      return { ...group, models }
    }),
  )

  return {
    ...catalog,
    groups: enrichedGroups,
  }
}

export function normalizeModelCatalog(raw: unknown): ModelCatalogPayload {
  const empty: ModelCatalogPayload = {
    default: null,
    routableProviders: [],
    groups: [],
    failures: [],
  }
  if (!raw || typeof raw !== 'object') return empty
  const rec = raw as Record<string, unknown>
  const defRaw = rec.default && typeof rec.default === 'object' ? (rec.default as Record<string, unknown>) : null
  const defaultSel: ModelSelectionChoice | null =
    defRaw && typeof defRaw.provider === 'string' && typeof defRaw.model === 'string'
      ? {
          provider: defRaw.provider,
          model: defRaw.model,
          ...(typeof defRaw.reasoningEffort === 'string' ? { reasoningEffort: defRaw.reasoningEffort } : {}),
        }
      : null
  const groups: ModelCatalogPayload['groups'] = Array.isArray(rec.groups)
    ? rec.groups
        .filter((g): g is Record<string, unknown> => Boolean(g && typeof g === 'object'))
        .map((g) => ({
          id: String(g.id ?? ''),
          name: String(g.name ?? g.id ?? ''),
          models: Array.isArray(g.models)
            ? g.models
                .filter((m): m is Record<string, unknown> => Boolean(m && typeof m === 'object'))
                .map((m) => {
                  const rRaw = m.reasoning && typeof m.reasoning === 'object'
                    ? (m.reasoning as Record<string, unknown>)
                    : null
                  const efforts = rRaw && Array.isArray(rRaw.efforts)
                    ? rRaw.efforts
                        .filter((e): e is Record<string, unknown> => Boolean(e && typeof e === 'object'))
                        .map((e) => ({
                          id: String(e.id ?? ''),
                          name: String(e.name ?? e.id ?? ''),
                          ...(typeof e.description === 'string' ? { description: e.description } : {}),
                        }))
                        .filter((e) => e.id.length > 0)
                    : []
                  const supportsVision = extractSupportsVisionFromRecord(m)
                  return {
                    id: String(m.id ?? ''),
                    name: String(m.name ?? m.id ?? ''),
                    ...(typeof m.description === 'string' ? { description: m.description } : {}),
                    ...(supportsVision !== undefined ? { supportsVision } : {}),
                    ...(efforts.length > 0
                      ? {
                          reasoning: {
                            efforts,
                            ...(typeof rRaw?.defaultEffort === 'string'
                              ? { defaultEffort: rRaw.defaultEffort }
                              : {}),
                          },
                        }
                      : {}),
                  } as ModelCatalogPayload['groups'][number]['models'][number]
                })
                .filter((m) => m.id.length > 0)
            : [],
        }))
        .filter((g) => g.id.length > 0 && g.models.length > 0)
    : []
  const failures: ModelCatalogPayload['failures'] = Array.isArray(rec.failures)
    ? rec.failures
        .filter((f): f is Record<string, unknown> => Boolean(f && typeof f === 'object'))
        .map((f) => ({
          id: String(f.id ?? ''),
          name: String(f.name ?? f.id ?? ''),
          message: String(f.message ?? 'Load failed'),
        }))
        .filter((f) => f.id.length > 0)
    : []
  const routableProviders = Array.isArray(rec.routableProviders)
    ? rec.routableProviders.filter((p): p is string => typeof p === 'string')
    : groups.map((g) => g.id)
  return { default: defaultSel, routableProviders, groups, failures }
}

export async function resolveHostModelCatalog(ctx: DshHostContext): Promise<ModelCatalogPayload> {
  const empty: ModelCatalogPayload = {
    default: null,
    routableProviders: [],
    groups: [],
    failures: [],
  }

  // 1. Try sessionController.modelCatalog() when available (and works without caller-ctx inject error)
  const controller = getHostService<DshSessionController>(ctx, 'sessionController')
  if (typeof controller?.modelCatalog === 'function') {
    try {
      const normalized = normalizeModelCatalog(await controller.modelCatalog())
      if (normalized.groups.length > 0 || normalized.failures.length > 0) {
        return await enrichCatalogWithVisionInfo(ctx, normalized)
      }
    } catch {
      // In Cordis 4, calling a Service method directly binds `this.ctx` to the caller's ctx;
      // fall through to direct Cordis-safe `ctx.get('llm')` + `ctx.get('agentDefaultModel')`.
    }
  }

  // 2. Direct Cordis-safe assembly mirroring `@deepseek-ai/dsh-api-session-controller/src/catalog.ts`
  const llm = getHostService<DshHostContext['llm']>(ctx, 'llm')
  if (!llm || typeof llm.listProviders !== 'function' || typeof llm.listModels !== 'function') {
    return empty
  }

  let defaultSel: ModelSelectionChoice | null = null
  const defaultModelSvc = getHostService<DshHostContext['agentDefaultModel']>(ctx, 'agentDefaultModel')
  if (typeof defaultModelSvc?.currentSelection === 'function') {
    try {
      const rawDef = defaultModelSvc.currentSelection()
      if (rawDef && typeof rawDef.provider === 'string' && typeof rawDef.model === 'string') {
        defaultSel = {
          provider: rawDef.provider,
          model: rawDef.model,
          ...(typeof rawDef.reasoningEffort === 'string' ? { reasoningEffort: rawDef.reasoningEffort } : {}),
        }
      }
    } catch {
      // ignore default selection read error
    }
  }

  let providers: Array<{ id: string; name?: string }> = []
  try {
    const rawProviders = llm.listProviders()
    if (Array.isArray(rawProviders)) providers = rawProviders
  } catch {
    return { ...empty, default: defaultSel }
  }

  const groups: ModelCatalogPayload['groups'] = []
  const failures: ModelCatalogPayload['failures'] = []

  await Promise.all(
    providers.map(async (provider) => {
      if (!provider || typeof provider.id !== 'string' || !provider.id) return
      const providerName = typeof provider.name === 'string' && provider.name ? provider.name : provider.id
      try {
        const rawModels = await llm.listModels!(provider.id)
        const modelList = Array.isArray(rawModels) ? rawModels : []
        const entries = await Promise.all(
          modelList
            .filter((m): m is { id: string; name?: string; description?: string; [key: string]: unknown } =>
              Boolean(m && typeof m.id === 'string' && m.id),
            )
            .map(async (model) => {
              let reasoning: ModelCatalogPayload['groups'][number]['models'][number]['reasoning'] | undefined
              let supportsVision = extractSupportsVisionFromRecord(model)
              if (typeof llm.resolveModelInfo === 'function') {
                try {
                  const info = await llm.resolveModelInfo(provider.id, model.id)
                  const infoVision = extractSupportsVisionFromRecord(info)
                  if (infoVision !== undefined) supportsVision = infoVision
                  const rawEfforts = info?.reasoning?.efforts
                  if (Array.isArray(rawEfforts) && rawEfforts.length > 0) {
                    const efforts = rawEfforts
                      .filter((e): e is { id: string; name?: string; description?: string } => Boolean(e && typeof e.id === 'string' && e.id))
                      .map((e) => ({
                        id: e.id,
                        name: typeof e.name === 'string' && e.name ? e.name : e.id,
                        ...(typeof e.description === 'string' ? { description: e.description } : {}),
                      }))
                    if (efforts.length > 0) {
                      reasoning = {
                        efforts,
                        ...(typeof info?.reasoning?.defaultEffort === 'string'
                          ? { defaultEffort: info.reasoning.defaultEffort }
                          : {}),
                      }
                    }
                  }
                } catch {
                  // keep model without reasoning/vision metadata if resolveModelInfo fails
                }
              }
              return {
                id: model.id,
                name: typeof model.name === 'string' && model.name ? model.name : model.id,
                ...(typeof model.description === 'string' ? { description: model.description } : {}),
                ...(supportsVision !== undefined ? { supportsVision } : {}),
                ...(reasoning ? { reasoning } : {}),
              } as ModelCatalogPayload['groups'][number]['models'][number]
            }),
        )
        if (entries.length > 0) {
          groups.push({ id: provider.id, name: providerName, models: entries })
        }
      } catch (err) {
        failures.push({
          id: provider.id,
          name: providerName,
          message: err instanceof Error ? err.message : String(err),
        })
      }
    }),
  )

  return {
    default: defaultSel,
    routableProviders: groups.map((g) => g.id),
    groups,
    failures,
  }
}

export function parseModelSelection(raw: unknown): ModelSelectionChoice | undefined {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined
  const rec = raw as Record<string, unknown>
  const provider = typeof rec.provider === 'string' ? rec.provider.trim() : ''
  const model = typeof rec.model === 'string' ? rec.model.trim() : ''
  if (!provider || !model) return undefined
  const reasoningEffort =
    typeof rec.reasoningEffort === 'string' && rec.reasoningEffort.trim()
      ? rec.reasoningEffort.trim()
      : undefined
  return { provider, model, ...(reasoningEffort ? { reasoningEffort } : {}) }
}

/**
 * Resolves default global App Models from the live host catalog:
 * - Prefers DeepSeek Flash (provider matching `deepseek`, model matching `flash`)
 *   with `reasoningEffort: 'high'` for `primary` and `reasoningEffort: 'low'` for `auxiliary`.
 * - Falls back cleanly to catalog default or first available model when Flash isn't present.
 */
export function resolveDefaultAppModels(catalog: ModelCatalogPayload): {
  primary: ModelSelectionChoice | null
  auxiliary: ModelSelectionChoice | null
} {
  type Candidate = {
    provider: string
    model: string
    efforts?: Array<{ id: string }>
    defaultEffort?: string
    isFlash: boolean
  }

  let matched: Candidate | null = null

  // Priority 1: provider matches deepseek AND model id/name matches flash
  for (const g of catalog.groups) {
    const isDeepSeekProvider = /deepseek/i.test(g.id) || /deepseek/i.test(g.name)
    if (!isDeepSeekProvider) continue
    for (const m of g.models) {
      if (/flash/i.test(m.id) || /flash/i.test(m.name)) {
        matched = {
          provider: g.id,
          model: m.id,
          efforts: m.reasoning?.efforts,
          defaultEffort: m.reasoning?.defaultEffort,
          isFlash: true,
        }
        break
      }
    }
    if (matched) break
  }

  // Priority 2: any provider whose model id/name contains both deepseek and flash
  if (!matched) {
    for (const g of catalog.groups) {
      for (const m of g.models) {
        const label = `${g.id} ${g.name} ${m.id} ${m.name}`
        if (/deepseek/i.test(label) && /flash/i.test(label)) {
          matched = {
            provider: g.id,
            model: m.id,
            efforts: m.reasoning?.efforts,
            defaultEffort: m.reasoning?.defaultEffort,
            isFlash: true,
          }
          break
        }
      }
      if (matched) break
    }
  }

  // Priority 3: catalog default selection (enriched with reasoning efforts if listed)
  if (!matched && catalog.default) {
    const g = catalog.groups.find((x) => x.id === catalog.default?.provider)
    const m = g?.models.find((x) => x.id === catalog.default?.model)
    matched = {
      provider: catalog.default.provider,
      model: catalog.default.model,
      efforts: m?.reasoning?.efforts,
      defaultEffort: m?.reasoning?.defaultEffort ?? catalog.default.reasoningEffort,
      isFlash: /flash/i.test(catalog.default.model),
    }
  }

  // Priority 4: first available model in catalog
  if (!matched && catalog.groups.length > 0 && catalog.groups[0].models.length > 0) {
    const g = catalog.groups[0]
    const m = g.models[0]
    matched = {
      provider: g.id,
      model: m.id,
      efforts: m.reasoning?.efforts,
      defaultEffort: m.reasoning?.defaultEffort,
      isFlash: /flash/i.test(m.id) || /flash/i.test(m.name),
    }
  }

  if (!matched) {
    return { primary: null, auxiliary: null }
  }

  const pickEffort = (preferred: 'high' | 'low'): string | undefined => {
    const efforts = matched!.efforts
    if (Array.isArray(efforts) && efforts.length > 0) {
      const exact = efforts.find((e) => e.id.toLowerCase() === preferred)
      if (exact) return exact.id
      return preferred === 'high' ? efforts[efforts.length - 1].id : efforts[0].id
    }
    if (matched!.isFlash) return preferred
    return matched!.defaultEffort
  }

  const primaryEffort = pickEffort('high')
  const auxiliaryEffort = pickEffort('low')

  return {
    primary: {
      provider: matched.provider,
      model: matched.model,
      ...(primaryEffort ? { reasoningEffort: primaryEffort } : {}),
    },
    auxiliary: {
      provider: matched.provider,
      model: matched.model,
      ...(auxiliaryEffort ? { reasoningEffort: auxiliaryEffort } : {}),
    },
  }
}

export async function resolveAppModelsState(
  ctx: DshHostContext,
  registry: AppRegistry,
): Promise<{ state: AppModelsState; catalog: ModelCatalogPayload }> {
  const catalog = await resolveHostModelCatalog(ctx)
  const configured = registry.getAppModelsConfig()
  const defaults = resolveDefaultAppModels(catalog)
  return {
    catalog,
    state: {
      configured,
      effective: {
        primary: configured.primary ?? defaults.primary,
        auxiliary: configured.auxiliary ?? defaults.auxiliary,
      },
    },
  }
}

const STRICT_JSON_PROMPT_SUFFIX =
  'Return ONLY valid JSON with no surrounding markdown code fences or extra commentary. 仅输出合法 JSON，禁止 Markdown 代码块或任何解释文字。'

/* ---------------- Global Direct LLM FIFO Concurrency Queue ---------------- */

interface QueueWaiter {
  resolve: (release: () => void) => void
  reject: (err: Error) => void
  signal?: AbortSignal
  onAbort?: () => void
  settled: boolean
}

export class AsyncConcurrencyQueue {
  private limit: number
  private active = 0
  private readonly waiters: QueueWaiter[] = []

  constructor(maxConcurrency = DEFAULT_LLM_MAX_CONCURRENCY) {
    this.limit = normalizeLlmMaxConcurrency(maxConcurrency)
  }

  getStats(): LlmQueueStats {
    return {
      active: this.active,
      queued: this.waiters.length,
      maxConcurrency: this.limit,
    }
  }

  setLimit(nextLimit: number): LlmQueueStats {
    this.limit = normalizeLlmMaxConcurrency(nextLimit)
    this.drain()
    return this.getStats()
  }

  private createRelease(): () => void {
    let released = false
    return () => {
      if (released) return
      released = true
      this.active = Math.max(0, this.active - 1)
      this.drain()
    }
  }

  private drain(): void {
    while (this.active < this.limit && this.waiters.length > 0) {
      const next = this.waiters.shift()!
      if (next.settled) continue
      if (next.signal && next.onAbort) {
        next.signal.removeEventListener('abort', next.onAbort)
      }
      if (next.signal?.aborted) {
        next.settled = true
        next.reject(new Error('Aborted while waiting in LLM concurrency queue'))
        continue
      }
      next.settled = true
      this.active += 1
      next.resolve(this.createRelease())
    }
  }

  acquire(signal?: AbortSignal): Promise<() => void> {
    if (signal?.aborted) {
      return Promise.reject(new Error('Aborted before acquiring LLM concurrency slot'))
    }
    if (this.active < this.limit && this.waiters.length === 0) {
      this.active += 1
      return Promise.resolve(this.createRelease())
    }
    return new Promise<() => void>((resolve, reject) => {
      const waiter: QueueWaiter = {
        resolve,
        reject,
        signal,
        settled: false,
      }
      if (signal) {
        const onAbort = () => {
          if (waiter.settled) return
          waiter.settled = true
          const idx = this.waiters.indexOf(waiter)
          if (idx >= 0) this.waiters.splice(idx, 1)
          reject(new Error('Aborted while waiting in LLM concurrency queue'))
        }
        waiter.onAbort = onAbort
        signal.addEventListener('abort', onAbort, { once: true })
      }
      this.waiters.push(waiter)
    })
  }
}

/* ---------------- Strict JSON Extraction & Structured Output Helpers ---------------- */

function extractOutermostBalancedJson(text: string): string | null {
  let start = -1
  let openChar = ''
  let closeChar = ''
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i]
    if (ch === '{' || ch === '[') {
      start = i
      openChar = ch
      closeChar = ch === '{' ? '}' : ']'
      break
    }
  }
  if (start === -1) return null

  let depth = 0
  let inString = false
  let escaped = false
  for (let i = start; i < text.length; i += 1) {
    const ch = text[i]
    if (inString) {
      if (escaped) {
        escaped = false
      } else if (ch === '\\') {
        escaped = true
      } else if (ch === '"') {
        inString = false
      }
      continue
    }
    if (ch === '"') {
      inString = true
    } else if (ch === openChar) {
      depth += 1
    } else if (ch === closeChar) {
      depth -= 1
      if (depth === 0) {
        return text.slice(start, i + 1)
      }
    }
  }
  return null
}

export function parseStrictJsonOutput(
  rawText: string,
): { ok: true; value: unknown; normalizedText: string } | { ok: false; error: string } {
  const trimmed = String(rawText ?? '').trim()
  if (!trimmed) {
    return { ok: false, error: 'Empty response text' }
  }

  let firstError = 'Invalid JSON'
  try {
    const value = JSON.parse(trimmed)
    return { ok: true, value, normalizedText: trimmed }
  } catch (err) {
    firstError = err instanceof Error ? err.message : String(err)
  }

  // Try fenced ```json ... ``` or ``` ... ``` blocks
  const fenceRegex = /```(?:json)?\s*([\s\S]*?)```/gi
  let match: RegExpExecArray | null
  while ((match = fenceRegex.exec(trimmed)) !== null) {
    const candidate = match[1].trim()
    if (!candidate) continue
    try {
      const value = JSON.parse(candidate)
      return { ok: true, value, normalizedText: candidate }
    } catch {
      // try next fence
    }
  }

  // Try outermost balanced {...} or [...]
  const balanced = extractOutermostBalancedJson(trimmed)
  if (balanced) {
    try {
      const value = JSON.parse(balanced)
      return { ok: true, value, normalizedText: balanced }
    } catch {
      // fall through
    }
  }

  return { ok: false, error: firstError }
}

interface StructuredJsonSpec {
  requested: boolean
  responseFormat?: DshLlmResponseFormat
  jsonSchema?: Record<string, unknown>
  maxRetries: number
}

function resolveStructuredJsonSpec(body: Record<string, unknown>): StructuredJsonSpec {
  const maxRetriesRaw =
    typeof body.jsonMaxRetries === 'number' && Number.isFinite(body.jsonMaxRetries)
      ? Math.floor(body.jsonMaxRetries)
      : 3
  const maxRetries = Math.max(0, Math.min(5, maxRetriesRaw))

  if (body.jsonSchema && typeof body.jsonSchema === 'object' && !Array.isArray(body.jsonSchema)) {
    const schemaObj = body.jsonSchema as Record<string, unknown>
    return {
      requested: true,
      responseFormat: { type: 'json_schema', json_schema: schemaObj },
      jsonSchema: schemaObj,
      maxRetries,
    }
  }

  if (body.responseFormat === 'json_object') {
    return {
      requested: true,
      responseFormat: { type: 'json_object' },
      maxRetries,
    }
  }

  if (
    body.responseFormat &&
    typeof body.responseFormat === 'object' &&
    !Array.isArray(body.responseFormat)
  ) {
    const rf = body.responseFormat as Record<string, unknown>
    if (
      rf.type === 'json_schema' &&
      rf.json_schema &&
      typeof rf.json_schema === 'object' &&
      !Array.isArray(rf.json_schema)
    ) {
      const schemaObj = rf.json_schema as Record<string, unknown>
      return {
        requested: true,
        responseFormat: { type: 'json_schema', json_schema: schemaObj },
        jsonSchema: schemaObj,
        maxRetries,
      }
    }
    if (rf.type === 'json_object') {
      return {
        requested: true,
        responseFormat: { type: 'json_object' },
        maxRetries,
      }
    }
  }

  if (body.json === true) {
    return {
      requested: true,
      responseFormat: { type: 'json_object' },
      maxRetries,
    }
  }

  return { requested: false, maxRetries: 0 }
}

function isImageUnsupportedError(
  errMsg: string,
  errCode?: string,
  errStatus?: number,
): boolean {
  const code = String(errCode || '').toUpperCase()
  if (
    code === 'ABORTED' ||
    code === 'INVALID_CREDENTIAL' ||
    code === 'QUOTA_EXCEEDED' ||
    code === 'ACCOUNT_QUOTA_EXCEEDED' ||
    code === 'RATE_LIMITED' ||
    code === 'TRANSPORT' ||
    code === 'TRANSPORT_ERROR' ||
    code === 'NETWORK_ERROR' ||
    code === 'TIMEOUT' ||
    code === 'ETIMEDOUT' ||
    code === 'ECONNRESET' ||
    code === 'ECONNREFUSED' ||
    code === 'ENOTFOUND' ||
    code === 'SERVICE_UNAVAILABLE' ||
    code === 'BAD_GATEWAY' ||
    code === 'GATEWAY_TIMEOUT' ||
    code === 'OVERLOADED'
  ) {
    return false
  }
  if (
    errStatus === 401 ||
    errStatus === 403 ||
    errStatus === 408 ||
    errStatus === 429 ||
    errStatus === 502 ||
    errStatus === 503 ||
    errStatus === 504
  ) {
    return false
  }
  if (
    /\b(?:transport\s+failed|network\s+error|timed?\s*out|socket\s+hang\s+up|econnreset|econnrefused|fetch\s+failed)\b/i.test(
      errMsg,
    )
  ) {
    return false
  }
  if (/IMAGE_UNSUPPORTED|UNSUPPORTED_IMAGE|VISION_NOT_SUPPORTED|MULTIMODAL_NOT_SUPPORTED/i.test(code)) {
    return true
  }
  const haystack = `${code} ${errMsg}`
  return (
    /(?:does\s+not|doesn't|not|cannot|can't|unable\s+to|no)\s+(?:support|accept|handle|process|allow|include)[\s\S]{0,40}\b(?:image|images|vision|multimodal|image_url|input_image)\b/i.test(
      haystack,
    ) ||
    /\b(?:image|images|image_url|input_image|vision|multimodal)\b[\s\S]{0,40}(?:not\s+supported|unsupported|not\s+allowed|not\s+accepted|not\s+enabled|only\s+supported\s+by|disabled|disallowed)/i.test(
      haystack,
    ) ||
    /\b(?:input_modalities|inputModalities)\b[\s\S]{0,60}\b(?:image|vision|unsupported|not\s+supported|not\s+allowed|does\s+not\s+include|only|invalid|mismatch)\b/i.test(
      haystack,
    ) ||
    /\b(?:unsupported|invalid|not\s+supported|missing)\b[\s\S]{0,40}\b(?:input_modalities|inputModalities)\b/i.test(
      haystack,
    ) ||
    /\bunsupported\s+(?:image|images|vision|multimodal|image_url|input_image)\b/i.test(haystack) ||
    /\b(?:unsupported|invalid|unknown)\s+(?:content\s+type|part\s+type|modality|modalities|variant)[\s\S]{0,40}\b(?:image|image_url|input_image|vision)\b/i.test(
      haystack,
    ) ||
    /\b(?:text[\s-]only|only\s+supports?\s+text|expected\s+[`'"]?text[`'"]?)\b/i.test(haystack)
  )
}

function shouldSilentFallbackFromNativeJson(
  errMsg: string,
  errCode?: string,
  errStatus?: number,
): boolean {
  if (isImageUnsupportedError(errMsg, errCode, errStatus)) {
    return false
  }
  const code = String(errCode || '').toUpperCase()
  if (
    code === 'ABORTED' ||
    code === 'INVALID_CREDENTIAL' ||
    code === 'QUOTA_EXCEEDED' ||
    code === 'ACCOUNT_QUOTA_EXCEEDED'
  ) {
    return false
  }
  if (errStatus === 401 || errStatus === 403 || errStatus === 429) {
    return false
  }
  if (errStatus === 400 || errStatus === 422) {
    return true
  }
  return /response.?format|json_schema|json_object|structured|unsupported|unknown.*param|invalid.*param|not.*support|unrecognized|extra_forbidden|bad.?request|schema/i.test(
    `${code} ${errMsg}`,
  )
}

function normalizeImageMediaType(raw: unknown): DshLlmImageMediaType | null {
  if (typeof raw !== 'string') return null
  const lower = raw.trim().toLowerCase()
  const normalized = lower === 'image/jpg' ? 'image/jpeg' : lower
  if (ALLOWED_IMAGE_MEDIA_TYPES.has(normalized as DshLlmImageMediaType)) {
    return normalized as DshLlmImageMediaType
  }
  return null
}

function parseImageDataUrl(url: string): { mediaType: DshLlmImageMediaType; data: string } {
  const match = /^data:([^;,]+);base64,([\s\S]+)$/i.exec(url.trim())
  if (!match) {
    throw new Error(
      'Unsupported image URL: expected a base64 data URL (data:image/png|jpeg|webp;base64,...).',
    )
  }
  const mediaType = normalizeImageMediaType(match[1])
  if (!mediaType) {
    throw new Error(
      `Unsupported image mediaType "${match[1]}". Allowed: image/png, image/jpeg, image/webp.`,
    )
  }
  return { mediaType, data: match[2] }
}

function validateAndNormalizeImagePart(
  mediaTypeRaw: unknown,
  dataRaw: string,
  nameRaw?: unknown,
): Extract<DshLlmContentPart, { type: 'image' }> {
  const trimmed = dataRaw.trim()
  let mediaType: DshLlmImageMediaType
  let rawBase64: string

  if (/^data:/i.test(trimmed)) {
    const parsed = parseImageDataUrl(trimmed)
    if (mediaTypeRaw !== undefined && mediaTypeRaw !== null && String(mediaTypeRaw).trim() !== '') {
      const explicitMime = normalizeImageMediaType(mediaTypeRaw)
      if (!explicitMime) {
        throw new Error(
          `Unsupported image mediaType "${String(mediaTypeRaw)}". Allowed: image/png, image/jpeg, image/webp.`,
        )
      }
    }
    mediaType = parsed.mediaType
    rawBase64 = parsed.data
  } else {
    const resolvedMime = normalizeImageMediaType(mediaTypeRaw)
    if (!resolvedMime) {
      throw new Error(
        `Unsupported or missing image mediaType "${String(mediaTypeRaw ?? '')}". Allowed: image/png, image/jpeg, image/webp.`,
      )
    }
    mediaType = resolvedMime
    rawBase64 = trimmed
  }

  const cleanBase64 = rawBase64.replace(/\s+/g, '')
  if (
    !cleanBase64 ||
    cleanBase64.length % 4 === 1 ||
    !/^[A-Za-z0-9+/]+={0,2}$/.test(cleanBase64)
  ) {
    throw new Error('Image data must be a valid non-empty base64 string.')
  }

  const padding = cleanBase64.endsWith('==') ? 2 : cleanBase64.endsWith('=') ? 1 : 0
  const decodedBytes = Math.floor((cleanBase64.length * 3) / 4) - padding
  if (decodedBytes <= 0) {
    throw new Error('Image data must be non-empty.')
  }
  if (decodedBytes > MAX_DIRECT_LLM_IMAGE_BYTES) {
    throw new Error(
      `Image exceeds maximum allowed size of ${MAX_DIRECT_LLM_IMAGE_BYTES} bytes (6 MiB).`,
    )
  }

  const name =
    typeof nameRaw === 'string' && nameRaw.trim() ? nameRaw.trim().slice(0, 120) : undefined
  return {
    type: 'image',
    mediaType,
    data: cleanBase64,
    ...(name ? { name } : {}),
  }
}

function normalizeImageInputItem(raw: unknown): Extract<DshLlmContentPart, { type: 'image' }> {
  if (typeof raw === 'string') {
    return validateAndNormalizeImagePart(undefined, raw)
  }
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    const rec = raw as Record<string, unknown>
    if (rec.type === 'image_url' || 'image_url' in rec) {
      const urlVal =
        typeof rec.image_url === 'string'
          ? rec.image_url
          : rec.image_url && typeof rec.image_url === 'object' && !Array.isArray(rec.image_url)
            ? (rec.image_url as Record<string, unknown>).url
            : undefined
      if (typeof urlVal !== 'string' || !urlVal.trim()) {
        throw new Error('image_url part requires a non-empty url string.')
      }
      return validateAndNormalizeImagePart(undefined, urlVal, rec.name)
    }
    if (typeof rec.data !== 'string' || !rec.data.trim()) {
      throw new Error('Image input requires a non-empty base64 data string.')
    }
    return validateAndNormalizeImagePart(rec.mediaType ?? rec.mimeType, rec.data, rec.name)
  }
  throw new Error(
    'Invalid image input: expected a base64 data URL string or { mediaType, data } object.',
  )
}

function normalizeMessageContentParts(
  content: unknown,
  allowImages: boolean,
  imageCounter: { count: number },
): DshLlmContentPart[] {
  if (typeof content === 'string') {
    return content ? [{ type: 'text', text: content }] : []
  }
  if (Array.isArray(content)) {
    const parts: DshLlmContentPart[] = []
    for (const block of content) {
      if (typeof block === 'string') {
        if (block) parts.push({ type: 'text', text: block })
        continue
      }
      if (!block || typeof block !== 'object' || Array.isArray(block)) continue
      const rec = block as Record<string, unknown>
      if (rec.type === 'image' || rec.type === 'image_url') {
        if (!allowImages) continue
        imageCounter.count += 1
        if (imageCounter.count > MAX_DIRECT_LLM_IMAGES) {
          throw new Error(
            `Too many images in LLM request (maximum ${MAX_DIRECT_LLM_IMAGES}).`,
          )
        }
        parts.push(normalizeImageInputItem(rec))
      } else if (rec.type === 'text' && typeof rec.text === 'string') {
        if (rec.text) parts.push({ type: 'text', text: rec.text })
      } else if (
        typeof rec.text === 'string' &&
        rec.type !== 'thinking' &&
        rec.type !== 'reasoning'
      ) {
        if (rec.text) parts.push({ type: 'text', text: rec.text })
      }
    }
    return parts
  }
  const fallbackText = extractTextFromContent(content)
  return fallbackText ? [{ type: 'text', text: fallbackText }] : []
}

function isImageContentPart(part: unknown): boolean {
  if (!part || typeof part !== 'object') return false
  const rec = part as Record<string, unknown>
  if (rec.type === 'image' || rec.type === 'image_url') return true
  if (
    rec.attachment &&
    typeof rec.attachment === 'object' &&
    typeof (rec.attachment as Record<string, unknown>).mediaType === 'string' &&
    String((rec.attachment as Record<string, unknown>).mediaType).toLowerCase().startsWith('image/')
  ) {
    return true
  }
  return false
}

function isInlineImageContentPart(
  part: unknown,
): part is { type: 'image'; mediaType: DshLlmImageMediaType; data: string; name?: string } {
  if (!part || typeof part !== 'object') return false
  const rec = part as Record<string, unknown>
  return (
    rec.type === 'image' &&
    typeof rec.data === 'string' &&
    typeof rec.mediaType === 'string' &&
    !rec.attachment
  )
}

function imageExtensionForMediaType(mediaType: string): string {
  if (mediaType === 'image/png') return 'png'
  if (mediaType === 'image/webp') return 'webp'
  return 'jpg'
}

function messagesHaveImages(messages: Array<Record<string, unknown>>): boolean {
  for (const msg of messages) {
    if (!Array.isArray(msg.content)) continue
    for (const part of msg.content) {
      if (isImageContentPart(part)) {
        return true
      }
    }
  }
  return false
}

function stripImagesFromMessages(
  messages: Array<Record<string, unknown>>,
): Array<Record<string, unknown>> {
  const out: Array<Record<string, unknown>> = []
  for (const msg of messages) {
    if (!Array.isArray(msg.content)) {
      out.push(msg)
      continue
    }
    const textParts = msg.content.filter((part) => !isImageContentPart(part))
    if (textParts.length > 0) {
      out.push({ ...msg, content: textParts })
    } else if (msg.role === 'user') {
      out.push({
        ...msg,
        content: [{ type: 'text', text: '[image omitted: model does not support image input]' }],
      })
    }
  }
  return out
}

function stripImagesFromLlmOptions<T extends { messages: Array<Record<string, unknown>> }>(
  opts: T,
): T {
  return {
    ...opts,
    messages: stripImagesFromMessages(opts.messages),
  }
}

async function materializeLlmImageParts<T extends { messages: Array<Record<string, unknown>> }>(
  ctx: DshHostContext,
  genOpts: T,
): Promise<T> {
  if (!messagesHaveImages(genOpts.messages)) {
    return genOpts
  }
  const attachments = getHostService<DshAttachmentsService>(ctx, 'attachments')
  if (typeof attachments?.saveImage !== 'function') {
    return genOpts
  }

  let changed = false
  const nextMessages: Array<Record<string, unknown>> = []
  for (const msg of genOpts.messages) {
    if (!Array.isArray(msg.content)) {
      nextMessages.push(msg)
      continue
    }
    let msgChanged = false
    const nextContent: unknown[] = []
    for (const part of msg.content) {
      if (!isInlineImageContentPart(part)) {
        nextContent.push(part)
        continue
      }
      const buf = Buffer.from(part.data, 'base64')
      const ext = imageExtensionForMediaType(part.mediaType)
      const ref = await attachments.saveImage({
        data: buf,
        mediaType: part.mediaType,
        name: part.name || `llm-image.${ext}`,
      })
      if (!ref || typeof ref.attachmentId !== 'string' || !ref.attachmentId) {
        throw new Error('DSH attachments.saveImage() returned an invalid attachment reference.')
      }
      const resolvedName = ref.name || part.name
      const attachment: DshAttachmentRef = {
        attachmentId: ref.attachmentId,
        mediaType: ref.mediaType ?? part.mediaType,
        bytes: ref.bytes ?? buf.byteLength,
        ...(typeof ref.width === 'number' ? { width: ref.width } : {}),
        ...(typeof ref.height === 'number' ? { height: ref.height } : {}),
        ...(resolvedName ? { name: resolvedName } : {}),
      }
      nextContent.push({
        type: 'image',
        attachment,
      })
      msgChanged = true
      changed = true
    }
    nextMessages.push(msgChanged ? { ...msg, content: nextContent } : msg)
  }

  return changed ? { ...genOpts, messages: nextMessages } : genOpts
}

function tryExtractInlinePromptImagePart(
  part: Record<string, unknown>,
): { type: 'image'; mediaType: DshLlmImageMediaType; data: string; name?: string } | null {
  if (part.type === 'image' && part.attachment && typeof part.attachment === 'object') {
    return null
  }
  const typeStr = typeof part.type === 'string' ? part.type.trim().toLowerCase() : ''
  const rawDataUrl = typeof part.dataUrl === 'string' ? part.dataUrl.trim() : ''
  const rawData = typeof part.data === 'string' ? part.data.trim() : ''
  const rawBase64 = typeof part.base64 === 'string' ? part.base64.trim() : ''
  const rawImageUrl =
    typeof part.image_url === 'string'
      ? part.image_url.trim()
      : part.image_url && typeof part.image_url === 'object' && !Array.isArray(part.image_url)
        ? typeof (part.image_url as Record<string, unknown>).url === 'string'
          ? String((part.image_url as Record<string, unknown>).url).trim()
          : ''
        : ''
  const mimeRaw = part.mediaType ?? part.mimeType
  const hasImageMime = typeof mimeRaw === 'string' && /^image\//i.test(mimeRaw.trim())

  const looksLikeImage =
    typeStr === 'image' ||
    typeStr === 'image_url' ||
    /^data:image\//i.test(rawDataUrl) ||
    /^data:image\//i.test(rawData) ||
    /^data:image\//i.test(rawBase64) ||
    /^data:image\//i.test(rawImageUrl) ||
    (hasImageMime && Boolean(rawDataUrl || rawData || rawBase64))

  if (!looksLikeImage) return null
  const payload = rawDataUrl || rawImageUrl || rawData || rawBase64
  if (!payload) return null
  const normalized = validateAndNormalizeImagePart(mimeRaw, payload, part.name)
  return isInlineImageContentPart(normalized) ? normalized : null
}

async function materializePromptContentParts(
  ctx: DshHostContext,
  parts: Array<{ type: string; text?: string; [key: string]: unknown }>,
): Promise<Array<{ type: string; text?: string; [key: string]: unknown }>> {
  const attachments = getHostService<DshAttachmentsService>(ctx, 'attachments')
  const out: Array<{ type: string; text?: string; [key: string]: unknown }> = []

  for (const part of parts) {
    if (!part || typeof part !== 'object') continue
    const inlineImg = tryExtractInlinePromptImagePart(part)
    if (!inlineImg) {
      out.push(part)
      continue
    }
    if (typeof attachments?.saveImage !== 'function') {
      out.push(inlineImg as { type: string; [key: string]: unknown })
      continue
    }
    const buf = Buffer.from(inlineImg.data, 'base64')
    const ext = imageExtensionForMediaType(inlineImg.mediaType)
    const ref = await attachments.saveImage({
      data: buf,
      mediaType: inlineImg.mediaType,
      name: inlineImg.name || `attachment.${ext}`,
    })
    if (!ref || typeof ref.attachmentId !== 'string' || !ref.attachmentId) {
      throw new Error('DSH attachments.saveImage() returned an invalid attachment reference.')
    }
    const resolvedName = ref.name || inlineImg.name
    const attachment: DshAttachmentRef = {
      attachmentId: ref.attachmentId,
      mediaType: ref.mediaType ?? inlineImg.mediaType,
      bytes: ref.bytes ?? buf.byteLength,
      ...(typeof ref.width === 'number' ? { width: ref.width } : {}),
      ...(typeof ref.height === 'number' ? { height: ref.height } : {}),
      ...(resolvedName ? { name: resolvedName } : {}),
    }
    out.push({
      type: 'image',
      attachment,
    })
  }

  return out
}

function appendStrongJsonSystemPrompt(
  existingSystem: string | undefined,
  jsonSchema?: Record<string, unknown>,
): string {
  const existing = existingSystem ? existingSystem.trim() : ''
  const parts: string[] = existing ? [existing] : []
  if (jsonSchema && !existing.includes('Required JSON schema:')) {
    parts.push(`Required JSON schema:\n${JSON.stringify(jsonSchema)}`)
  }
  const combined = parts.join('\n\n')
  if (!combined.includes('仅输出合法 JSON')) {
    parts.push(STRICT_JSON_PROMPT_SUFFIX)
  }
  return parts.join('\n\n')
}

function buildDirectLlmOptions(
  body: Record<string, unknown>,
  resolvedModel: ModelSelectionChoice,
  signal: AbortSignal,
  structuredSpec?: StructuredJsonSpec,
): {
  provider: string
  model: string
  reasoningEffort?: string
  system?: string
  messages: Array<Record<string, unknown>>
  temperature?: number
  maxTokens?: number
  stop?: string[]
  responseFormat?: DshLlmResponseFormat
  signal: AbortSignal
} {
  const systemParts: string[] = []
  if (typeof body.system === 'string' && body.system.trim()) {
    systemParts.push(body.system.trim())
  }

  const imageCounter = { count: 0 }
  const outMessages: Array<Record<string, unknown>> = []
  if (Array.isArray(body.messages)) {
    for (const raw of body.messages) {
      if (!raw || typeof raw !== 'object') continue
      const rec = raw as Record<string, unknown>
      const role = typeof rec.role === 'string' ? rec.role.trim().toLowerCase() : 'user'
      if (role === 'system') {
        const text = extractTextFromContent(rec.content)
        if (text) systemParts.push(text)
      } else if (role === 'assistant') {
        const text = extractTextFromContent(rec.content)
        if (!text) continue
        outMessages.push({
          role: 'assistant',
          id: randomUUID(),
          content: [{ type: 'text', text }],
          source: {
            kind: 'model',
            provider: resolvedModel.provider,
            model: resolvedModel.model,
          },
        })
      } else {
        const parts = normalizeMessageContentParts(rec.content, true, imageCounter)
        if (parts.length === 0) continue
        outMessages.push({
          role: 'user',
          content: parts,
        })
      }
    }
  }

  if (typeof body.prompt === 'string' && body.prompt.trim()) {
    outMessages.push({
      role: 'user',
      content: [{ type: 'text', text: body.prompt }],
    })
  }

  if (body.images !== undefined) {
    if (!Array.isArray(body.images)) {
      throw new Error('images must be an array.')
    }
    if (body.images.length > 0) {
      const topImages: Array<Extract<DshLlmContentPart, { type: 'image' }>> = []
      for (const rawImg of body.images) {
        imageCounter.count += 1
        if (imageCounter.count > MAX_DIRECT_LLM_IMAGES) {
          throw new Error(
            `Too many images in LLM request (maximum ${MAX_DIRECT_LLM_IMAGES}).`,
          )
        }
        topImages.push(normalizeImageInputItem(rawImg))
      }
      let targetUserMsg: Record<string, unknown> | undefined
      for (let i = outMessages.length - 1; i >= 0; i -= 1) {
        if (outMessages[i].role === 'user') {
          targetUserMsg = outMessages[i]
          break
        }
      }
      if (targetUserMsg && Array.isArray(targetUserMsg.content)) {
        targetUserMsg.content = [...targetUserMsg.content, ...topImages]
      } else {
        outMessages.push({
          role: 'user',
          content: topImages,
        })
      }
    }
  }

  if (outMessages.length === 0) {
    throw new Error('LLM request requires non-empty prompt, messages, or images.')
  }

  if (structuredSpec?.requested || body.json === true) {
    const combined = systemParts.join('\n\n')
    if (structuredSpec?.jsonSchema && !combined.includes('Required JSON schema')) {
      systemParts.push(`Required JSON schema:\n${JSON.stringify(structuredSpec.jsonSchema)}`)
    }
    if (!/\bjson\b/i.test(combined)) {
      systemParts.push(STRICT_JSON_PROMPT_SUFFIX)
    }
  }

  const system = systemParts.length > 0 ? systemParts.join('\n\n') : undefined
  const temperature =
    typeof body.temperature === 'number' && Number.isFinite(body.temperature)
      ? body.temperature
      : undefined
  const maxTokens =
    typeof body.maxTokens === 'number' && Number.isFinite(body.maxTokens) && body.maxTokens > 0
      ? Math.floor(body.maxTokens)
      : undefined
  const stop = Array.isArray(body.stop)
    ? body.stop.filter((s): s is string => typeof s === 'string' && s.length > 0)
    : undefined

  return {
    provider: resolvedModel.provider,
    model: resolvedModel.model,
    ...(resolvedModel.reasoningEffort ? { reasoningEffort: resolvedModel.reasoningEffort } : {}),
    ...(system ? { system } : {}),
    messages: outMessages,
    ...(temperature !== undefined ? { temperature } : {}),
    ...(maxTokens !== undefined ? { maxTokens } : {}),
    ...(stop && stop.length > 0 ? { stop } : {}),
    ...(structuredSpec?.responseFormat ? { responseFormat: structuredSpec.responseFormat } : {}),
    signal,
  }
}

function classifyStreamChunk(chunk: unknown): {
  text: string
  reasoning: string
  kind?: string
} {
  if (typeof chunk === 'string') return { text: chunk, reasoning: '' }
  if (!chunk || typeof chunk !== 'object') return { text: '', reasoning: '' }
  const rec = chunk as Record<string, unknown>
  const chunkType = typeof rec.type === 'string' ? rec.type : undefined
  const chunkKind = typeof rec.kind === 'string' ? rec.kind : undefined

  const isReasoningChunk =
    chunkType === 'reasoning-delta' ||
    chunkType === 'thinking-delta' ||
    chunkType === 'reasoning' ||
    chunkType === 'thinking' ||
    chunkKind === 'reasoning' ||
    chunkKind === 'thinking'

  if (isReasoningChunk) {
    const reasoningText =
      typeof rec.delta === 'string'
        ? rec.delta
        : typeof rec.text === 'string'
          ? rec.text
          : typeof rec.thinking === 'string'
            ? rec.thinking
            : typeof rec.reasoning === 'string'
              ? rec.reasoning
              : rec.delta && typeof rec.delta === 'object' && typeof (rec.delta as Record<string, unknown>).text === 'string'
                ? String((rec.delta as Record<string, unknown>).text)
                : typeof rec.content === 'string'
                  ? rec.content
                  : ''
    return { text: '', reasoning: reasoningText, kind: 'reasoning' }
  }

  if (
    (typeof rec.reasoning === 'string' || typeof rec.thinking === 'string') &&
    typeof rec.delta !== 'string' &&
    typeof rec.text !== 'string'
  ) {
    return {
      text: '',
      reasoning: typeof rec.reasoning === 'string' ? rec.reasoning : String(rec.thinking),
      kind: 'reasoning',
    }
  }

  const text = extractStreamChunkText(chunk)
  return {
    text,
    reasoning: '',
    ...(chunkType ? { kind: chunkType } : {}),
  }
}

function extractStreamChunkText(chunk: unknown): string {
  if (typeof chunk === 'string') return chunk
  if (!chunk || typeof chunk !== 'object') return ''
  const rec = chunk as Record<string, unknown>
  if (typeof rec.delta === 'string') return rec.delta
  if (typeof rec.text === 'string') return rec.text
  if (rec.delta && typeof rec.delta === 'object') {
    const d = rec.delta as Record<string, unknown>
    if (typeof d.text === 'string') return d.text
  }
  if (typeof rec.content === 'string') return rec.content
  return ''
}

/* ---------------- RFC 6455 Minimal WebSocket Helpers ---------------- */

function encodeWsFrame(opcode: number, payload: Buffer): Buffer {
  const len = payload.length
  let header: Buffer
  if (len < 126) {
    header = Buffer.alloc(2)
    header[0] = 0x80 | (opcode & 0x0f)
    header[1] = len
  } else if (len < 65536) {
    header = Buffer.alloc(4)
    header[0] = 0x80 | (opcode & 0x0f)
    header[1] = 126
    header.writeUInt16BE(len, 2)
  } else {
    header = Buffer.alloc(10)
    header[0] = 0x80 | (opcode & 0x0f)
    header[1] = 127
    header.writeBigUInt64BE(BigInt(len), 2)
  }
  return Buffer.concat([header, payload])
}

class WsClient {
  readonly socket: Duplex
  readonly appId: string
  readonly registeredCapabilities = new Set<string>()
  private readonly onCloseCb: (client: WsClient) => void
  private buffer: Buffer = Buffer.alloc(0)
  private fragmentedOpcode: number | null = null
  private fragmentedChunks: Buffer[] = []
  private closed = false
  private closeNotified = false
  private readonly subscriptions = new Map<string, () => void>()

  constructor(
    socket: Duplex,
    appId: string,
    onMessage: (client: WsClient, text: string) => void,
    onClose: (client: WsClient) => void,
  ) {
    this.socket = socket
    this.appId = appId
    this.onCloseCb = onClose

    socket.on('data', (chunk: Buffer) => {
      if (this.closed) return
      this.buffer = Buffer.concat([this.buffer, chunk])
      this.drainFrames(onMessage)
    })
    const cleanup = () => {
      this.closed = true
      this.clearSubscriptions()
      this.notifyClosedOnce()
    }
    socket.on('close', cleanup)
    socket.on('end', cleanup)
    socket.on('error', cleanup)
  }

  get isClosed(): boolean {
    return this.closed || this.socket.destroyed
  }

  private notifyClosedOnce(): void {
    if (this.closeNotified) return
    this.closeNotified = true
    try {
      this.onCloseCb(this)
    } catch {
      // ignore
    }
  }

  sendJson(payload: unknown): void {
    if (this.closed || this.socket.destroyed) return
    try {
      const data = Buffer.from(JSON.stringify(payload), 'utf8')
      this.socket.write(encodeWsFrame(0x1, data))
    } catch {
      this.close()
    }
  }

  hasSubscription(sessionId: string): boolean {
    return this.subscriptions.has(sessionId)
  }

  setSubscription(sessionId: string, stopFn: () => void): void {
    this.removeSubscription(sessionId)
    this.subscriptions.set(sessionId, stopFn)
  }

  removeSubscription(sessionId: string): void {
    const stop = this.subscriptions.get(sessionId)
    if (stop) {
      this.subscriptions.delete(sessionId)
      try {
        stop()
      } catch {
        // ignore cleanup error
      }
    }
  }

  clearSubscriptions(): void {
    for (const stop of this.subscriptions.values()) {
      try {
        stop()
      } catch {
        // ignore
      }
    }
    this.subscriptions.clear()
  }

  close(code = 1000): void {
    if (this.closed) {
      this.notifyClosedOnce()
      return
    }
    this.closed = true
    this.clearSubscriptions()
    try {
      const buf = Buffer.alloc(2)
      buf.writeUInt16BE(code, 0)
      this.socket.write(encodeWsFrame(0x8, buf))
    } catch {
      // ignore
    }
    this.socket.destroy()
    this.notifyClosedOnce()
  }

  private drainFrames(onMessage: (client: WsClient, text: string) => void): void {
    while (this.buffer.length >= 2) {
      const b0 = this.buffer[0]
      const b1 = this.buffer[1]
      const fin = (b0 & 0x80) !== 0
      const opcode = b0 & 0x0f
      const masked = (b1 & 0x80) !== 0
      let payloadLen = b1 & 0x7f
      let offset = 2

      if (payloadLen === 126) {
        if (this.buffer.length < 4) return
        payloadLen = this.buffer.readUInt16BE(2)
        offset = 4
      } else if (payloadLen === 127) {
        if (this.buffer.length < 10) return
        const bigLen = this.buffer.readBigUInt64BE(2)
        if (bigLen > BigInt(MAX_WS_FRAME_BYTES)) {
          this.close(1009)
          return
        }
        payloadLen = Number(bigLen)
        offset = 10
      }

      if (payloadLen > MAX_WS_FRAME_BYTES) {
        this.close(1009)
        return
      }

      const maskLen = masked ? 4 : 0
      const totalLen = offset + maskLen + payloadLen
      if (this.buffer.length < totalLen) return

      let payload = Buffer.from(this.buffer.subarray(offset + maskLen, totalLen))
      if (masked) {
        const maskKey = this.buffer.subarray(offset, offset + 4)
        for (let i = 0; i < payload.length; i += 1) {
          payload[i] ^= maskKey[i & 3]
        }
      }
      this.buffer = this.buffer.subarray(totalLen)

      if (opcode === 0x8) {
        this.close(1000)
        return
      }
      if (opcode === 0x9) {
        // Ping -> Pong
        try {
          this.socket.write(encodeWsFrame(0xA, payload))
        } catch {
          this.close()
        }
        continue
      }
      if (opcode === 0xA) {
        continue
      }

      if (opcode === 0x1 || opcode === 0x2) {
        if (fin) {
          if (opcode === 0x1) onMessage(this, payload.toString('utf8'))
        } else {
          this.fragmentedOpcode = opcode
          this.fragmentedChunks = [payload]
        }
      } else if (opcode === 0x0 && this.fragmentedOpcode !== null) {
        this.fragmentedChunks.push(payload)
        if (fin) {
          const full = Buffer.concat(this.fragmentedChunks)
          const op = this.fragmentedOpcode
          this.fragmentedOpcode = null
          this.fragmentedChunks = []
          if (op === 0x1) onMessage(this, full.toString('utf8'))
        }
      }
    }
  }
}

/* ---------------- WAV Wrapper for Raw PCM16 TTS ---------------- */

function wrapPcm16AsWav(pcm: Buffer, sampleRate = 24000, channels = 1): Buffer {
  if (pcm.length >= 12 && pcm.subarray(0, 4).toString('ascii') === 'RIFF') {
    return pcm
  }
  const bitsPerSample = 16
  const byteRate = sampleRate * channels * (bitsPerSample / 8)
  const blockAlign = channels * (bitsPerSample / 8)
  const header = Buffer.alloc(44)
  header.write('RIFF', 0, 'ascii')
  header.writeUInt32LE(36 + pcm.length, 4)
  header.write('WAVE', 8, 'ascii')
  header.write('fmt ', 12, 'ascii')
  header.writeUInt32LE(16, 16)
  header.writeUInt16LE(1, 20) // PCM
  header.writeUInt16LE(channels, 22)
  header.writeUInt32LE(sampleRate, 24)
  header.writeUInt32LE(byteRate, 28)
  header.writeUInt16LE(blockAlign, 32)
  header.writeUInt16LE(bitsPerSample, 34)
  header.write('data', 36, 'ascii')
  header.writeUInt32LE(pcm.length, 40)
  return Buffer.concat([header, pcm])
}

async function collectTtsBytes(result: unknown): Promise<{ pcm: Buffer; sampleRate: number }> {
  let sampleRate = 24000
  if (result instanceof Uint8Array) {
    return { pcm: Buffer.from(result), sampleRate }
  }
  if (result && typeof result === 'object') {
    const obj = result as Record<string, unknown>
    if (typeof obj.sampleRate === 'number' && obj.sampleRate > 0) {
      sampleRate = obj.sampleRate
    }
    if (obj.audio instanceof Uint8Array) {
      return { pcm: Buffer.from(obj.audio), sampleRate }
    }
    if (typeof obj.audioBase64 === 'string') {
      return { pcm: Buffer.from(obj.audioBase64, 'base64'), sampleRate }
    }
    if (Symbol.asyncIterator in obj) {
      const chunks: Buffer[] = []
      for await (const item of obj as AsyncIterable<unknown>) {
        if (item instanceof Uint8Array) {
          chunks.push(Buffer.from(item))
        } else if (item && typeof item === 'object') {
          const rec = item as Record<string, unknown>
          if (typeof rec.sampleRate === 'number' && rec.sampleRate > 0) {
            sampleRate = rec.sampleRate
          }
          const bytes = rec.pcm ?? rec.audio ?? rec.chunk ?? rec.data
          if (bytes instanceof Uint8Array) {
            chunks.push(Buffer.from(bytes))
          } else if (typeof bytes === 'string') {
            chunks.push(Buffer.from(bytes, 'base64'))
          }
        }
      }
      return { pcm: Buffer.concat(chunks), sampleRate }
    }
  }
  return { pcm: Buffer.alloc(0), sampleRate }
}

/* ---------------- Bridge Server ---------------- */

export interface WorkflowTemplateStepRecord {
  kind?: HotkeyWorkflowStepKind
  appId: string
  action: string
  ok: boolean
  result?: unknown
  error?: string
}

export interface WorkflowTemplateInputContext {
  text: string
  clipboard: string
  clipboardKind?: string
  selection: string
  files: string[]
  imageCount: number
  images: HotkeyCollectedImage[]
}

export interface WorkflowTemplateContext {
  input?: WorkflowTemplateInputContext
  prev?: WorkflowTemplateStepRecord
  steps: WorkflowTemplateStepRecord[]
}

function parseTemplatePathTokens(expr: string): Array<string | number> {
  const tokens: Array<string | number> = []
  const re = /([A-Za-z0-9_-]+)|\[(\d+)\]/g
  let match: RegExpExecArray | null
  while ((match = re.exec(expr)) !== null) {
    if (match[1] !== undefined) tokens.push(match[1])
    else if (match[2] !== undefined) tokens.push(Number(match[2]))
  }
  return tokens
}

function walkPath(rootVal: unknown, tokens: Array<string | number>): unknown {
  let cur: unknown = rootVal
  for (const tok of tokens) {
    if (cur === null || cur === undefined) return undefined
    if (typeof tok === 'number') {
      if (!Array.isArray(cur)) return undefined
      cur = cur[tok]
    } else {
      if (typeof cur !== 'object') return undefined
      if (!Object.prototype.hasOwnProperty.call(cur, tok)) return undefined
      cur = (cur as Record<string, unknown>)[tok]
    }
  }
  return cur
}

function lookupWorkflowExpression(expr: string, ctx: WorkflowTemplateContext): unknown {
  const tokens = parseTemplatePathTokens(expr.trim())
  if (tokens.length === 0) return undefined
  const head = tokens[0]
  if (head === 'input') {
    if (!ctx.input) return undefined
    const rest = tokens.slice(1)
    if (rest.length === 0) return ctx.input
    return walkPath(ctx.input, rest)
  }
  if (head === 'prev') {
    if (!ctx.prev) return undefined
    const rest = tokens.slice(1)
    if (rest.length === 0) return ctx.prev.result
    if (rest[0] === 'result') {
      return walkPath(ctx.prev.result, rest.slice(1))
    }
    const fromResult = walkPath(ctx.prev.result, rest)
    if (fromResult !== undefined) return fromResult
    return walkPath(ctx.prev, rest)
  }
  if (head === 'steps' && typeof tokens[1] === 'number') {
    const step = ctx.steps[tokens[1]]
    if (!step) return undefined
    const rest = tokens.slice(2)
    if (rest.length === 0) return step.result
    if (rest[0] === 'result') {
      return walkPath(step.result, rest.slice(1))
    }
    const fromResult = walkPath(step.result, rest)
    if (fromResult !== undefined) return fromResult
    return walkPath(step, rest)
  }
  return undefined
}

/**
 * Resolves `{{input.*}}`, `{{prev.*}}`, and `{{steps[i].*}}` template expressions recursively across
 * step input objects/arrays/strings. Standalone `{{...}}` string values preserve resolved types;
 * embedded expressions inside larger strings stringify cleanly.
 */
export function resolveWorkflowTemplate(
  value: unknown,
  ctx: WorkflowTemplateContext,
): unknown {
  if (typeof value === 'string') {
    const single = /^\{\{\s*([^}]+?)\s*\}\}$/.exec(value)
    if (single) {
      return lookupWorkflowExpression(single[1]!, ctx)
    }
    if (!value.includes('{{')) return value
    return value.replace(/\{\{\s*([^}]+?)\s*\}\}/g, (_full, expr: string) => {
      const resolved = lookupWorkflowExpression(expr, ctx)
      if (resolved === undefined || resolved === null) return ''
      if (typeof resolved === 'string') return resolved
      if (typeof resolved === 'number' || typeof resolved === 'boolean') return String(resolved)
      if (Array.isArray(resolved) && resolved.every((item) => typeof item === 'string')) {
        return resolved.join('\n')
      }
      try {
        return JSON.stringify(resolved)
      } catch {
        return String(resolved)
      }
    })
  }
  if (Array.isArray(value)) {
    return value.map((item) => resolveWorkflowTemplate(item, ctx))
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      const resolved = resolveWorkflowTemplate(v, ctx)
      if (resolved !== undefined) {
        out[k] = resolved
      }
    }
    return out
  }
  return value
}

export interface HotkeyExecutionResult {
  ok: boolean
  action: string
  runId?: string
  skipped?: boolean
  results?: CapabilityInvokeResult[]
  error?: string
}

interface HotkeyRunSessionInternal {
  runId: string
  token: string
  binding: GlobalHotkeyBinding
  state: HotkeyRunState
  sseClients: Set<ServerResponse>
  closed: boolean
  panelOpened: boolean
  abortController?: AbortController
  createdAt: number
  lastEmitAt: number
  emitTimer?: ReturnType<typeof setTimeout>
}

export interface BridgeCapabilitiesProvider {
  listExposedCapabilities(appIdFilter?: string): ExposedCapabilityInfo[]
  listCapabilitiesForApp(callerAppId: string, appIdFilter?: string): ExposedCapabilityInfo[]
  canAppInvoke(
    callerAppId: string,
    targetAppId: string,
    actionName: string,
  ): { allowed: boolean; reason?: string }
  canAppDelegateToDsh(appId: string): boolean
  invokeCapability(
    appId: string,
    action: string,
    input?: unknown,
    options?: CapabilityInvokeOptions,
    signal?: AbortSignal,
  ): Promise<CapabilityInvokeResult>
}

export interface DirectLlmRequestOptions {
  role?: AppModelRole
  model?: ModelSelectionChoice
  reasoningEffort?: string
  system?: string
  prompt?: string
  messages?: Array<Record<string, unknown>>
  images?: unknown[]
  allowImageFallback?: boolean
  temperature?: number
  maxTokens?: number
  stop?: string[]
  json?: boolean
  responseFormat?: unknown
  jsonSchema?: Record<string, unknown>
  jsonMaxRetries?: number
  signal?: AbortSignal
}

export interface DirectLlmCompleteResult {
  ok: boolean
  text: string
  parsedJson?: unknown
  jsonMode?: 'native' | 'prompt-fallback'
  jsonRetries?: number
  imageFallbackUsed?: boolean
  reasoning?: string
  finishReason: string
  usage?: Record<string, unknown>
  model: ModelSelectionChoice
}

export interface CapabilityBridgeOptions {
  host?: string
  port?: number
  wsPollIntervalMs?: number
  liveActivity?: LiveActivityTracker
  helperManager?: HelperManager
  fetchImpl?: typeof fetch
  onPendingNav?: (nav: PendingNavIntent) => void
  onHotkeyTriggered?: (payload: {
    bindingId: string
    appId: string
    action: string
    shortcut?: string
  }) => void
  onHiddenSessionsChanged?: (sessionIds: string[]) => void
  onOpenSession?: (payload: {
    sessionId: string
    appId?: string
    title?: string
    cwd?: string
  }) => void
  onDelegatedSessionCreated?: (session: DelegatedSessionInfo) => void
}

interface PendingPanelQuestionEntry {
  key: string
  sessionId: string
  appId: string
  callId?: string
  questions: unknown[]
  answer: (payload: { answers: Array<{ id: string; selected: string[]; custom?: string }> }) => void
  handoff: () => void
  cancel: () => void
}

export class CapabilityBridge {
  private readonly ctx: DshHostContext
  private readonly registry: AppRegistry
  private readonly permissions: PermissionManager
  private readonly liveActivity?: LiveActivityTracker
  private readonly helperManager?: HelperManager
  private readonly fetchImpl?: typeof fetch
  private readonly llmQueue: AsyncConcurrencyQueue
  private readonly host: string
  private readonly requestedPort: number
  private readonly wsPollIntervalMs: number
  private readonly runtimeFilePath: string
  private readonly wsClients = new Set<WsClient>()
  private readonly wsAppWaiters = new Map<string, Set<(connected: boolean) => void>>()
  private readonly autoListenOptions = new Map<
    string,
    {
      transcribe: boolean
      includeAudio: boolean
      language?: string
      provider?: string
    }
  >()
  private readonly audioCaptureOptions = new Map<
    string,
    {
      captureId: string
      recordId?: string
      source: 'mic' | 'system' | 'both'
      wavPath: string
      relWavPath: string
      transcribe: boolean
      language?: string
      provider?: string
    }
  >()
  private readonly audioSegmentQueues = new Map<string, Promise<void>>()
  private readonly pendingUiCapabilities = new Map<
    string,
    {
      appId: string
      resolve: (value: { ok: boolean; result?: unknown; error?: string }) => void
      timer: ReturnType<typeof setTimeout>
      cleanupAbort?: () => void
    }
  >()
  private capabilitiesProvider: BridgeCapabilitiesProvider | null = null
  private readonly onPendingNav?: (nav: PendingNavIntent) => void
  private readonly onHotkeyTriggered?: (payload: {
    bindingId: string
    appId: string
    action: string
    shortcut?: string
  }) => void
  private readonly onHiddenSessionsChanged?: (sessionIds: string[]) => void
  private readonly onOpenSession?: (payload: {
    sessionId: string
    appId?: string
    title?: string
    cwd?: string
  }) => void
  private readonly onDelegatedSessionCreated?: (session: DelegatedSessionInfo) => void
  private readonly buildPanels = new Map<string, { sessionId: string; proc: ChildProcess }>()
  private readonly pendingBuildPanelSessions = new Map<string, string>() // sessionId -> appId (claimed before spawn)
  private readonly pendingPanelQuestions = new Map<string, PendingPanelQuestionEntry>()
  private readonly rememberedPanelQuestions = new Map<string, { key: string; callId?: string; questions: unknown[] }>()
  private readonly hotkeyRuns = new Map<string, HotkeyRunSessionInternal>()
  private readonly hostScreenshotActions = new Map<string, HostScreenshotActionSpec>()
  private readonly sessionPromptTitleCache = new Map<string, string>()
  private readonly liveTimelineDebounceTimers = new Map<
    string,
    { timer: ReturnType<typeof setTimeout>; reason: string }
  >()
  private disposeQuestionListener: (() => void) | null = null
  private disposeLiveTimelineListener: (() => void) | null = null

  private server: Server | null = null
  private boundPort = 0
  private startedAt = ''
  private stopped = false

  constructor(
    ctx: DshHostContext,
    registry: AppRegistry,
    permissions: PermissionManager,
    options?: CapabilityBridgeOptions,
  ) {
    this.ctx = ctx
    this.registry = registry
    this.permissions = permissions
    this.liveActivity = options?.liveActivity
    this.helperManager = options?.helperManager
    this.fetchImpl = options?.fetchImpl
    this.llmQueue = new AsyncConcurrencyQueue(registry.getLlmMaxConcurrency())
    this.host = options?.host ?? '127.0.0.1'
    this.requestedPort = options?.port ?? 0
    this.wsPollIntervalMs = options?.wsPollIntervalMs ?? 750
    this.onPendingNav = options?.onPendingNav
    this.onHotkeyTriggered = options?.onHotkeyTriggered
    this.onHiddenSessionsChanged = options?.onHiddenSessionsChanged
    this.onOpenSession = options?.onOpenSession
    this.onDelegatedSessionCreated = options?.onDelegatedSessionCreated
    this.runtimeFilePath = join(registry.dataDir, 'runtime.json')
    this.attachBuildPanelQuestionListener()
    this.attachLiveTimelineBroadcastListener()
  }

  setCapabilitiesProvider(provider: BridgeCapabilitiesProvider | null): void {
    this.capabilitiesProvider = provider
  }

  registerHostScreenshotAction(spec: HostScreenshotActionSpec): () => void {
    const id = typeof spec?.id === 'string' ? spec.id.trim() : ''
    const pluginId = typeof spec?.pluginId === 'string' ? spec.pluginId.trim() : ''
    const label = typeof spec?.label === 'string' ? spec.label.trim() : ''
    if (!id) throw new Error('registerScreenshotAction requires a non-empty id.')
    if (!pluginId) throw new Error('registerScreenshotAction requires a non-empty pluginId.')
    if (!label) throw new Error('registerScreenshotAction requires a non-empty label.')
    if (typeof spec?.handler !== 'function') {
      throw new Error('registerScreenshotAction requires a handler function.')
    }
    const normalized: HostScreenshotActionSpec = {
      id,
      pluginId,
      label,
      ...(typeof spec.description === 'string' && spec.description.trim()
        ? { description: spec.description.trim() }
        : {}),
      ...(typeof spec.category === 'string' && spec.category.trim()
        ? { category: spec.category.trim() }
        : {}),
      ...(typeof spec.icon === 'string' && spec.icon.trim() ? { icon: spec.icon.trim() } : {}),
      handler: spec.handler,
    }
    this.hostScreenshotActions.set(id, normalized)
    return () => {
      if (this.hostScreenshotActions.get(id) === normalized) {
        this.hostScreenshotActions.delete(id)
      }
    }
  }

  listHostScreenshotActions(): HostScreenshotActionSpec[] {
    return [...this.hostScreenshotActions.values()]
  }

  private scheduleLiveTimelineBroadcast(sessionId: string, reason: string): void {
    if (!sessionId || this.stopped) return
    const existing = this.liveTimelineDebounceTimers.get(sessionId)
    if (existing) {
      clearTimeout(existing.timer)
    }
    const timer = setTimeout(() => {
      this.liveTimelineDebounceTimers.delete(sessionId)
      if (this.stopped) return
      const payload = {
        type: 'dsh:timeline-update',
        sessionId,
        reason,
        at: new Date().toISOString(),
      }
      for (const client of this.wsClients) {
        if (!client.isClosed) {
          client.sendJson(payload)
        }
      }
    }, 250)
    if (typeof timer.unref === 'function') timer.unref()
    this.liveTimelineDebounceTimers.set(sessionId, { timer, reason })
  }

  private attachLiveTimelineBroadcastListener(): void {
    if (this.disposeLiveTimelineListener) return
    const ctxOn = (this.ctx as unknown as {
      on?: (
        event: string,
        listener: (...args: unknown[]) => unknown,
        options?: { global?: boolean; prepend?: boolean },
      ) => (() => void) | void
    }).on
    if (typeof ctxOn !== 'function') return

    const dispose = ctxOn.call(
      this.ctx,
      'session/event',
      (session: unknown, event: unknown) => {
        let sid = ''
        if (session && typeof session === 'object') {
          const s = session as Record<string, unknown>
          if (typeof s.id === 'string' && s.id) sid = s.id
          else if (typeof s.sessionId === 'string' && s.sessionId) sid = s.sessionId
        }
        const evObj =
          event && typeof event === 'object' ? (event as Record<string, unknown>) : undefined
        if (!sid && evObj && typeof evObj.sessionId === 'string' && evObj.sessionId) {
          sid = evObj.sessionId
        }
        if (!sid) return
        const evType = typeof evObj?.type === 'string' ? evObj.type : 'session/event'
        const reason =
          evType.startsWith('turn/')
            ? evType
            : evType.startsWith('approval/')
              ? evType
              : evType.includes('timeline') || evType.includes('todo')
                ? 'timeline'
                : evType === 'tool/call' || evType === 'tool/result'
                  ? evType
                  : evType
        this.scheduleLiveTimelineBroadcast(sid, reason)
      },
      { global: true },
    )
    if (typeof dispose === 'function') {
      this.disposeLiveTimelineListener = dispose
    }
  }

  private saveCapturedImageToApp(
    appId: string,
    dataUrl: string,
    requestedFilename?: string,
  ): { savedPath: string; relativePath: string } {
    const match = /^data:(image\/(?:png|jpeg|jpg|webp));base64,([A-Za-z0-9+/=\s]+)$/i.exec(
      dataUrl.trim(),
    )
    if (!match) {
      throw new Error('Captured screenshot is not a valid base64 PNG/JPEG/WebP data URL.')
    }
    const rawMime = match[1]!.toLowerCase()
    const ext = rawMime === 'image/png' ? 'png' : rawMime === 'image/webp' ? 'webp' : 'jpg'
    const cleanB64 = match[2]!.replace(/\s+/g, '')
    const buffer = Buffer.from(cleanB64, 'base64')
    if (buffer.length === 0) {
      throw new Error('Captured screenshot buffer is empty.')
    }

    const appDir = this.registry.getAppDir(appId)
    mkdirSync(appDir, { recursive: true })
    const realAppDir = realpathSync(appDir)
    const capturesDir = resolve(realAppDir, 'data', 'captures')
    if (capturesDir !== realAppDir && !capturesDir.startsWith(realAppDir + sep)) {
      throw new Error('Captures directory escapes app directory.')
    }
    mkdirSync(capturesDir, { recursive: true })
    const realCapturesDir = realpathSync(capturesDir)
    if (realCapturesDir !== realAppDir && !realCapturesDir.startsWith(realAppDir + sep)) {
      throw new Error('Captures directory symlink escapes app directory.')
    }

    let safeFilename = ''
    if (typeof requestedFilename === 'string' && requestedFilename.trim()) {
      const base = basename(requestedFilename.trim())
        .replace(/[^A-Za-z0-9._-]+/g, '-')
        .replace(/^\.+/, '')
        .slice(0, 120)
      if (base) {
        safeFilename = /\.(png|jpe?g|webp)$/i.test(base) ? base : `${base}.${ext}`
      }
    }
    if (!safeFilename) {
      safeFilename = `capture-${Date.now()}-${randomBytes(3).toString('hex')}.${ext}`
    }

    const savedPath = resolve(realCapturesDir, safeFilename)
    if (!savedPath.startsWith(realCapturesDir + sep)) {
      throw new Error('Invalid capture filename.')
    }
    writeFileSync(savedPath, buffer)
    return {
      savedPath,
      relativePath: `data/captures/${safeFilename}`,
    }
  }

  private writeCaptureLatestMeta(
    savedPath: string,
    meta: Record<string, unknown>,
  ): void {
    const serialized = JSON.stringify(meta, null, 2) + '\n'
    const dir = dirname(savedPath)
    writeFileSync(resolve(dir, 'latest.meta.json'), serialized, 'utf8')
    writeFileSync(resolve(dir, 'latest.json'), serialized, 'utf8')
  }

  private extractTimelineFromProjection(raw: unknown): TimelineView | null {
    if (!raw || typeof raw !== 'object') return null
    const obj = raw as Record<string, unknown>
    const direct = obj.timeline ?? (obj.values as Record<string, unknown> | undefined)?.timeline
    if (direct && typeof direct === 'object' && Array.isArray((direct as TimelineView).trees)) {
      return direct as TimelineView
    }
    if (Array.isArray(obj.trees)) {
      return obj as unknown as TimelineView
    }
    return null
  }

  private computeTimelineTaskStats(timeline: TimelineView | null): LiveSessionTaskStats {
    const stats: LiveSessionTaskStats = { total: 0, done: 0, active: 0, pending: 0, blocked: 0 }
    if (!timeline || !Array.isArray(timeline.trees)) return stats
    for (const tree of timeline.trees) {
      if (!tree || !Array.isArray(tree.tasks)) continue
      for (const task of tree.tasks) {
        if (!task || task.status === 'retired') continue
        stats.total += 1
        if (task.status === 'done') stats.done += 1
        else if (task.status === 'active') stats.active += 1
        else if (task.status === 'blocked') stats.blocked += 1
        else stats.pending += 1
      }
    }
    return stats
  }

  private toIsoStringOrUndefined(raw: unknown): string | undefined {
    if (typeof raw === 'number' && Number.isFinite(raw)) {
      return new Date(raw).toISOString()
    }
    if (typeof raw === 'string' && raw.trim()) {
      const parsed = Date.parse(raw)
      if (Number.isFinite(parsed)) return new Date(parsed).toISOString()
      return raw.trim()
    }
    return undefined
  }

  private toEpochMs(raw: unknown): number {
    if (typeof raw === 'number' && Number.isFinite(raw)) return raw
    if (typeof raw === 'string' && raw.trim()) {
      const parsed = Date.parse(raw)
      if (Number.isFinite(parsed)) return parsed
    }
    return 0
  }

  private isRawSessionIdTitle(candidate: string, sessionId: string): boolean {
    const trimmed = candidate.trim()
    if (!trimmed) return true
    const lower = trimmed.toLowerCase()
    const sidLower = sessionId.trim().toLowerCase()
    if (lower === sidLower || (sidLower.length >= 8 && lower === sidLower.slice(0, 12))) {
      return true
    }
    if (/^session[-_][a-z0-9_-]{3,}$/i.test(trimmed)) return true
    if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(trimmed)) return true
    return false
  }

  private pickHumanSessionTitle(
    candidates: readonly unknown[],
    sessionId: string,
    maxLen = 48,
  ): string | undefined {
    for (const raw of candidates) {
      if (typeof raw !== 'string') continue
      const stripped = stripInternalReminderMarkup(raw).replace(/\s+/g, ' ').trim()
      if (!stripped) continue
      const cleaned = cleanSessionTitle(stripped)
      if (!cleaned || this.isRawSessionIdTitle(cleaned, sessionId)) continue
      return cleaned.length > maxLen ? `${cleaned.slice(0, maxLen - 1).trimEnd()}…` : cleaned
    }
    return undefined
  }

  private async resolveFirstUserPromptTitle(
    controller: DshSessionController | undefined,
    sessionId: string,
    signal: AbortSignal,
  ): Promise<string | undefined> {
    if (this.sessionPromptTitleCache.has(sessionId)) {
      return this.sessionPromptTitleCache.get(sessionId) || undefined
    }
    if (!controller) return undefined

    let records: unknown[] = []
    try {
      if (typeof controller.read === 'function') {
        const readRes = await controller.read({ sessionId, limit: 6 }, signal)
        if (Array.isArray(readRes)) {
          records = readRes
        } else if (readRes && typeof readRes === 'object') {
          const obj = readRes as Record<string, unknown>
          if (Array.isArray(obj.records)) records = obj.records
          else if (Array.isArray(obj.events)) records = obj.events
          else if (Array.isArray(obj.messages)) records = obj.messages
        }
      } else if (typeof controller.events === 'function') {
        const page = await controller.events(
          { address: { kind: 'session', sessionId }, maxMessages: 6 },
          signal,
        )
        if (Array.isArray(page?.records)) records = page.records
      }
    } catch {
      return undefined
    }

    let resolved = ''
    if (records.length > 0) {
      const { messages } = extractMessagesFromRecords(records)
      const firstUser = messages.find((m) => m.role === 'user' && m.text.trim())
      if (firstUser) {
        resolved = this.pickHumanSessionTitle([firstUser.text], sessionId, 40) ?? ''
      } else {
        // Fallback for raw `{ role: 'user', content/text }` arrays from controller.read()
        for (const rec of records) {
          if (!rec || typeof rec !== 'object') continue
          const obj = rec as Record<string, unknown>
          if (obj.role === 'user') {
            const txt = extractTextFromContent(obj.content ?? obj.text)
            const picked = this.pickHumanSessionTitle([txt], sessionId, 40)
            if (picked) {
              resolved = picked
              break
            }
          }
        }
      }
    }

    if (this.sessionPromptTitleCache.size >= 256) {
      const oldestKey = this.sessionPromptTitleCache.keys().next().value
      if (oldestKey !== undefined) this.sessionPromptTitleCache.delete(oldestKey)
    }
    this.sessionPromptTitleCache.set(sessionId, resolved)
    return resolved || undefined
  }

  private async buildLiveSessionsPayload(
    includeHidden: boolean,
    signal: AbortSignal,
  ): Promise<LiveSessionsPayload> {
    const nowIso = new Date().toISOString()
    const controller = getHostService<DshSessionController>(this.ctx, 'sessionController')
    const persistence = getHostService<DshSessionPersistence>(this.ctx, 'sessionPersistence')
    const rawHostSessions = await this.registry.discoverAllHostSessions(this.ctx, signal)
    const hiddenSet = new Set(this.registry.listHiddenSessionIds())

    const seen = new Set<string>()
    const candidates = rawHostSessions.filter((entry) => {
      const sid = String(entry.id ?? entry.sessionId ?? '').trim()
      if (!sid || seen.has(sid)) return false
      seen.add(sid)
      const origin = entry.origin ?? entry.header?.origin
      const parentId = entry.parentSessionId ?? entry.header?.parentSession
      if (origin === 'subagent' || Boolean(parentId)) return false
      if (!includeHidden && hiddenSet.has(sid)) return false
      if (!includeHidden) {
        const tag = this.registry.getSessionTag(sid)
        if (tag?.role === 'build') return false
      }
      return true
    })

    candidates.sort((a, b) => {
      const runDiff = Number(Boolean(b.running)) - Number(Boolean(a.running))
      if (runDiff !== 0) return runDiff
      const aTs = this.toEpochMs(
        a.updatedAt ?? a.header?.updatedAt ?? a.createdAt ?? a.header?.createdAt,
      )
      const bTs = this.toEpochMs(
        b.updatedAt ?? b.header?.updatedAt ?? b.createdAt ?? b.header?.createdAt,
      )
      return bTs - aTs
    })

    const capped = candidates.slice(0, 30)
    const enriched = await Promise.all(
      capped.map(async (entry): Promise<LiveSessionItem> => {
        const sessionId = String(entry.id ?? entry.sessionId ?? '').trim()
        const tag = this.registry.getSessionTag(sessionId)
        const manifest = tag?.appId ? this.registry.readManifest(tag.appId) : null

        let stateObj: Record<string, unknown> | null = null
        let projObj: Record<string, unknown> | null = null
        let timeline: TimelineView | null = null
        if (controller) {
          const [stRes, projRes] = await Promise.all([
            typeof controller.state === 'function'
              ? controller.state({ sessionId }, signal).catch(() => null)
              : Promise.resolve(null),
            typeof controller.projections === 'function'
              ? controller.projections({ sessionId }, signal).catch(() => null)
              : Promise.resolve(null),
          ])
          if (stRes && typeof stRes === 'object') {
            stateObj = stRes as Record<string, unknown>
          }
          if (projRes && typeof projRes === 'object') {
            projObj = projRes as Record<string, unknown>
            timeline = this.extractTimelineFromProjection(projRes)
          }
        }

        const running =
          stateObj !== null
            ? Boolean(stateObj.running ?? stateObj.busy ?? stateObj.active)
            : Boolean(entry.running)

        const pendingInput: Array<'approval' | 'question' | 'other'> = Array.isArray(
          stateObj?.pendingInput,
        )
          ? (stateObj!.pendingInput as unknown[]).filter(
              (item): item is 'approval' | 'question' | 'other' =>
                item === 'approval' || item === 'question' || item === 'other',
            )
          : []

        const liveActivity: LiveBuildActivity = this.liveActivity
          ? this.liveActivity.snapshot(sessionId, {
              running,
              activeSubagents: 0,
              pendingInput,
            })
          : {
              phase: pendingInput.includes('approval')
                ? 'approval'
                : pendingInput.includes('question')
                  ? 'question'
                  : running
                    ? 'thinking'
                    : 'idle',
              activeSubagents: 0,
            }

        const taskStats = this.computeTimelineTaskStats(timeline)
        const needsAttention =
          (running &&
            (liveActivity.phase === 'approval' ||
              liveActivity.phase === 'question' ||
              taskStats.blocked > 0)) ||
          pendingInput.length > 0

        let cwd =
          (typeof stateObj?.cwd === 'string' && stateObj.cwd.trim()) ||
          (typeof entry.cwd === 'string' && entry.cwd.trim()) ||
          (typeof entry.header?.cwd === 'string' && entry.header.cwd.trim()) ||
          tag?.cwd ||
          undefined

        // Priority 1: Direct human title from state / host list entry / tag
        let title = this.pickHumanSessionTitle(
          [
            stateObj?.title,
            entry.title,
            entry.header?.title,
            entry.name,
            entry.header?.name,
            entry.summary,
            entry.header?.summary,
            tag?.title,
          ],
          sessionId,
        )

        // Priority 2: sessionPersistence.stat(sessionId) for title and/or missing cwd
        if ((!title || !cwd) && typeof persistence?.stat === 'function') {
          try {
            const st = await persistence.stat(sessionId)
            if (st && typeof st === 'object') {
              if (!cwd) {
                const statCwd = st.cwd ?? st.header?.cwd
                if (typeof statCwd === 'string' && statCwd.trim()) cwd = statCwd.trim()
              }
              if (!title) {
                title = this.pickHumanSessionTitle(
                  [
                    st.title,
                    st.header?.title,
                    st.name,
                    st.header?.name,
                    st.summary,
                    st.header?.summary,
                  ],
                  sessionId,
                )
              }
            }
          } catch {
            // non-fatal persistence stat failure
          }
        }

        // Priority 3: Projections metadata, Timeline tree title, or first active/done task title
        if (!title) {
          const projValues =
            projObj?.values && typeof projObj.values === 'object'
              ? (projObj.values as Record<string, unknown>)
              : undefined
          const allTasks = (timeline?.trees ?? []).flatMap((tree) => tree.tasks ?? [])
          const primaryTaskTitle =
            allTasks.find((t) => t.status === 'active')?.title ??
            allTasks.find((t) => t.status === 'done')?.title ??
            allTasks[0]?.title
          title = this.pickHumanSessionTitle(
            [
              projObj?.title,
              projValues?.title,
              projValues?.summary,
              timeline?.trees?.[0]?.title,
              primaryTaskTitle,
            ],
            sessionId,
          )
        }

        // Priority 4: Cached first user prompt via controller.read() / events() or tag.initialPrompt
        if (!title) {
          const promptTitle = await this.resolveFirstUserPromptTitle(controller, sessionId, signal)
          title =
            promptTitle ??
            this.pickHumanSessionTitle([tag?.initialPrompt], sessionId, 40)
        }

        // Priority 5: Human-readable workspace fallback (NEVER expose raw session-xxxx IDs!)
        if (!title) {
          const folderName = cwd ? basename(cwd).trim() : ''
          title = folderName ? `${folderName} 会话` : 'DSH 会话'
        }

        const createdAt = this.toIsoStringOrUndefined(
          stateObj?.createdAt ?? entry.createdAt ?? entry.header?.createdAt ?? tag?.createdAt,
        )
        const updatedAt = this.toIsoStringOrUndefined(
          stateObj?.updatedAt ??
            entry.updatedAt ??
            entry.header?.updatedAt ??
            liveActivity.lastActivityAt ??
            tag?.updatedAt ??
            createdAt,
        )

        return {
          sessionId,
          title,
          ...(cwd ? { cwd } : {}),
          running,
          hidden: hiddenSet.has(sessionId),
          ...(tag?.appId ? { appId: tag.appId } : {}),
          ...(manifest?.name ? { appName: manifest.name } : {}),
          ...(tag?.delegated === true ? { delegated: true } : {}),
          pendingInput,
          needsAttention,
          timeline,
          taskStats,
          liveActivity,
          ...(createdAt ? { createdAt } : {}),
          ...(updatedAt ? { updatedAt } : {}),
        }
      }),
    )

    enriched.sort((a, b) => {
      const runDiff = Number(b.running) - Number(a.running)
      if (runDiff !== 0) return runDiff
      const attDiff = Number(b.needsAttention) - Number(a.needsAttention)
      if (attDiff !== 0) return attDiff
      return this.toEpochMs(b.updatedAt ?? b.createdAt) - this.toEpochMs(a.updatedAt ?? a.createdAt)
    })

    const recentWorkspaces: LiveWorkspaceEntry[] = []
    const seenWorkspaces = new Set<string>()
    for (const s of enriched) {
      if (!s.cwd) continue
      const normalizedCwd = s.cwd.replace(/\/+$/, '') || '/'
      if (seenWorkspaces.has(normalizedCwd)) continue
      seenWorkspaces.add(normalizedCwd)
      recentWorkspaces.push({
        path: normalizedCwd,
        name: basename(normalizedCwd) || normalizedCwd,
      })
      if (recentWorkspaces.length >= 12) break
    }

    let runningCount = 0
    let attentionCount = 0
    let totalTasks = 0
    let doneTasks = 0
    let activeTasks = 0
    let latestUpdate: LiveSessionLatestUpdate | undefined
    let latestScore = -1
    let latestTs = -1

    for (const s of enriched) {
      if (s.running) runningCount += 1
      if (s.needsAttention) attentionCount += 1
      totalTasks += s.taskStats.total
      doneTasks += s.taskStats.done
      activeTasks += s.taskStats.active

      const at = s.updatedAt ?? s.createdAt ?? nowIso
      const ts = this.toEpochMs(at)
      let candidate: LiveSessionLatestUpdate | undefined
      let score = 0

      if (s.needsAttention) {
        const text =
          s.pendingInput.includes('approval') || s.liveActivity.phase === 'approval'
            ? s.liveActivity.toolName
              ? `等待审批: ${s.liveActivity.toolName}`
              : '等待审批确认'
            : s.pendingInput.includes('question') || s.liveActivity.phase === 'question'
              ? '等待用户输入回答'
              : '存在阻塞任务需要关注'
        candidate = { sessionId: s.sessionId, sessionTitle: s.title, text, kind: 'attention', at }
        score = 4
      } else {
        const allTasks = (s.timeline?.trees ?? []).flatMap((tree) => tree.tasks ?? [])
        const activeTask = allTasks.find((t) => t.status === 'active')
        const doneTasksList = allTasks.filter((t) => t.status === 'done')
        const latestDoneTask =
          doneTasksList.length > 0
            ? [...doneTasksList].sort(
                (x, y) => this.toEpochMs(y.updatedAt) - this.toEpochMs(x.updatedAt),
              )[0]
            : undefined

        if (activeTask) {
          candidate = {
            sessionId: s.sessionId,
            sessionTitle: s.title,
            text: activeTask.title,
            kind: 'active',
            at: this.toIsoStringOrUndefined(activeTask.updatedAt) ?? at,
          }
          score = s.running ? 3 : 2
        } else if (s.running && (s.liveActivity.detail || s.liveActivity.toolName)) {
          const text = s.liveActivity.detail
            ? `${s.liveActivity.toolName ? `${s.liveActivity.toolName} · ` : ''}${s.liveActivity.detail}`
            : s.liveActivity.toolName!
          candidate = { sessionId: s.sessionId, sessionTitle: s.title, text, kind: 'active', at }
          score = 2
        } else if (latestDoneTask) {
          candidate = {
            sessionId: s.sessionId,
            sessionTitle: s.title,
            text: latestDoneTask.title,
            kind: 'done',
            at: this.toIsoStringOrUndefined(latestDoneTask.updatedAt) ?? at,
          }
          score = 1
        }
      }

      if (candidate && (score > latestScore || (score === latestScore && ts > latestTs))) {
        latestUpdate = candidate
        latestScore = score
        latestTs = ts
      }
    }

    const summary: LiveSessionsSummary = {
      totalSessions: enriched.length,
      runningCount,
      attentionCount,
      totalTasks,
      doneTasks,
      activeTasks,
      progressRatio: totalTasks > 0 ? Math.min(1, Math.max(0, doneTasks / totalTasks)) : 0,
      ...(latestUpdate ? { latestUpdate } : {}),
    }

    return {
      ok: true,
      updatedAt: nowIso,
      summary,
      recentWorkspaces,
      sessions: enriched,
    }
  }

  private listScreenshotActionsForApp(callerAppId: string): ScreenshotActionItem[] {
    const actions: ScreenshotActionItem[] = []

    // (a) Host plugin registered screenshot actions
    for (const spec of this.hostScreenshotActions.values()) {
      actions.push({
        id: spec.id,
        kind: 'host-plugin',
        label: spec.label,
        description: spec.description ?? '',
        ...(spec.category ? { category: spec.category } : {}),
        ...(spec.icon ? { icon: spec.icon } : {}),
        sourceId: spec.pluginId,
        sourceName: spec.pluginId,
        online: true,
      })
    }

    // (b) Installed APP capabilities declaring uiContexts containing 'screenshot'
    const caps = this.capabilitiesProvider
      ? this.capabilitiesProvider.listCapabilitiesForApp(callerAppId)
      : []
    for (const cap of caps) {
      if (!Array.isArray(cap.uiContexts) || !cap.uiContexts.includes('screenshot')) continue
      actions.push({
        id: `app:${cap.appId}:${cap.action}`,
        kind: 'app-capability',
        label: cap.screenshotMeta?.label || cap.title || cap.action,
        description: cap.screenshotMeta?.description || cap.description,
        ...(cap.screenshotMeta?.category ? { category: cap.screenshotMeta.category } : {}),
        sourceId: cap.appId,
        sourceName: cap.appName,
        appId: cap.appId,
        action: cap.action,
        ...(cap.screenshotMeta?.imageParam ? { imageParam: cap.screenshotMeta.imageParam } : {}),
        ...(cap.screenshotMeta?.textParam ? { textParam: cap.screenshotMeta.textParam } : {}),
        online: cap.online,
      })
    }

    return actions
  }

  private async invokeScreenshotActionForApp(
    callerAppId: string,
    actionId: string,
    payload: ScreenshotActionInvokeInput,
    signal: AbortSignal,
  ): Promise<{ status: number; body: ScreenshotActionInvokeResult & { code?: string } }> {
    const startedAt = Date.now()
    const trimmedId = actionId.trim()

    // 1. Check host-plugin screenshot actions (exact id or plugin:<pluginId>:<id>)
    let hostSpec = this.hostScreenshotActions.get(trimmedId)
    if (!hostSpec) {
      for (const candidate of this.hostScreenshotActions.values()) {
        if (`plugin:${candidate.pluginId}:${candidate.id}` === trimmedId) {
          hostSpec = candidate
          break
        }
      }
    }
    if (hostSpec) {
      try {
        const result = await hostSpec.handler({
          ...payload,
          callerAppId,
        })
        return {
          status: 200,
          body: {
            ok: true,
            id: hostSpec.id,
            kind: 'host-plugin',
            result,
            durationMs: Date.now() - startedAt,
          },
        }
      } catch (err) {
        return {
          status: 500,
          body: {
            ok: false,
            id: hostSpec.id,
            kind: 'host-plugin',
            code: 'HOST_ACTION_FAILED',
            error: err instanceof Error ? err.message : String(err),
            durationMs: Date.now() - startedAt,
          },
        }
      }
    }

    // 2. Check APP capability actions (`app:<appId>:<action>` or `<appId>:<action>`)
    if (!this.capabilitiesProvider) {
      return {
        status: 503,
        body: {
          ok: false,
          id: trimmedId,
          kind: 'app-capability',
          code: 'CAPABILITIES_UNAVAILABLE',
          error: 'AppCapabilitiesManager is not available.',
          durationMs: Date.now() - startedAt,
        },
      }
    }

    let targetAppId = ''
    let targetAction = ''
    const appPrefixedMatch = /^app:([^:]+):(.+)$/.exec(trimmedId)
    if (appPrefixedMatch) {
      targetAppId = appPrefixedMatch[1]!
      targetAction = appPrefixedMatch[2]!
    } else {
      const colonIdx = trimmedId.indexOf(':')
      if (colonIdx > 0) {
        targetAppId = trimmedId.slice(0, colonIdx)
        targetAction = trimmedId.slice(colonIdx + 1)
      }
    }

    if (!targetAppId || !targetAction) {
      return {
        status: 404,
        body: {
          ok: false,
          id: trimmedId,
          kind: 'app-capability',
          code: 'SCREENSHOT_ACTION_NOT_FOUND',
          error: `Screenshot action "${trimmedId}" not found.`,
          durationMs: Date.now() - startedAt,
        },
      }
    }

    const permCheck = this.capabilitiesProvider.canAppInvoke(callerAppId, targetAppId, targetAction)
    if (!permCheck.allowed) {
      return {
        status: 403,
        body: {
          ok: false,
          id: trimmedId,
          kind: 'app-capability',
          code: 'CAPABILITY_FORBIDDEN',
          error: permCheck.reason || `Capability "${targetAppId}/${targetAction}" is not allowed.`,
          durationMs: Date.now() - startedAt,
        },
      }
    }

    const exposed = this.capabilitiesProvider
      .listCapabilitiesForApp(callerAppId, targetAppId)
      .find((c) => c.action === targetAction)
    if (!exposed || !Array.isArray(exposed.uiContexts) || !exposed.uiContexts.includes('screenshot')) {
      return {
        status: 404,
        body: {
          ok: false,
          id: trimmedId,
          kind: 'app-capability',
          code: 'SCREENSHOT_ACTION_NOT_FOUND',
          error: `Screenshot action "${trimmedId}" is not declared with uiContexts: ["screenshot"].`,
          durationMs: Date.now() - startedAt,
        },
      }
    }

    const mappedInput: Record<string, unknown> =
      payload.extra && typeof payload.extra === 'object' && !Array.isArray(payload.extra)
        ? { ...payload.extra }
        : {}

    const imageParam = exposed.screenshotMeta?.imageParam
    const textParam = exposed.screenshotMeta?.textParam
    const imageVal =
      (typeof payload.imagePath === 'string' && payload.imagePath.trim()) ||
      (typeof payload.imageDataUrl === 'string' && payload.imageDataUrl.trim()) ||
      undefined
    const promptStr = typeof payload.prompt === 'string' ? payload.prompt.trim() : ''
    const ocrStr = typeof payload.ocrText === 'string' ? payload.ocrText.trim() : ''
    const combinedText =
      textParam === 'title'
        ? (promptStr || ocrStr).split(/\r?\n/)[0]?.trim() || ''
        : promptStr && ocrStr
          ? `${promptStr}\n\n${ocrStr}`
          : promptStr || ocrStr

    if (imageParam && imageVal && mappedInput[imageParam] === undefined) {
      mappedInput[imageParam] = imageVal
    }
    if (textParam && combinedText && mappedInput[textParam] === undefined) {
      mappedInput[textParam] = combinedText
    }
    if (!imageParam && !textParam) {
      if (payload.imagePath && mappedInput.imagePath === undefined) {
        mappedInput.imagePath = payload.imagePath
      }
      if (payload.imageDataUrl && mappedInput.imageDataUrl === undefined) {
        mappedInput.imageDataUrl = payload.imageDataUrl
      }
      if (promptStr && mappedInput.prompt === undefined) mappedInput.prompt = promptStr
      if (ocrStr && mappedInput.ocrText === undefined) mappedInput.ocrText = ocrStr
    }

    try {
      const outcome = await this.capabilitiesProvider.invokeCapability(
        targetAppId,
        targetAction,
        mappedInput,
        undefined,
        signal,
      )
      return {
        status: outcome.ok ? 200 : 500,
        body: {
          ok: outcome.ok,
          id: trimmedId,
          kind: 'app-capability',
          ...(outcome.ok ? { result: outcome.result } : { error: outcome.error }),
          durationMs: Date.now() - startedAt,
        },
      }
    } catch (err) {
      const code =
        err && typeof err === 'object' && typeof (err as { code?: unknown }).code === 'string'
          ? (err as { code: string }).code
          : 'CAPABILITY_ERROR'
      const status =
        code === 'app-center/not-found'
          ? 404
          : code === 'app-center/bad-request'
            ? 400
            : code === 'app-center/forbidden'
              ? 403
              : code === 'app-center/capability-timeout'
                ? 504
                : 500
      return {
        status,
        body: {
          ok: false,
          id: trimmedId,
          kind: 'app-capability',
          code,
          error: err instanceof Error ? err.message : String(err),
          durationMs: Date.now() - startedAt,
        },
      }
    }
  }

  private resolveDelegationCwd(
    rawCwd: string | undefined,
    fallbackDir: string,
    createDir: boolean,
  ): string {
    const trimmed = typeof rawCwd === 'string' ? rawCwd.trim() : ''
    let target = fallbackDir
    if (trimmed) {
      if (trimmed.includes('\0')) {
        throw Object.assign(new Error('Invalid cwd path: contains null byte.'), {
          code: 'INVALID_CWD',
          status: 400,
        })
      }
      if (trimmed === '~') {
        target = homedir()
      } else if (trimmed.startsWith('~/')) {
        target = resolve(homedir(), trimmed.slice(2))
      } else {
        target = resolve(fallbackDir, trimmed)
      }
    }
    const blockedRoots = new Set([
      '/',
      '/System',
      '/usr',
      '/bin',
      '/sbin',
      '/etc',
      '/private/etc',
    ])
    for (const root of blockedRoots) {
      if (target === root || (root !== '/' && target.startsWith(`${root}/`))) {
        throw Object.assign(
          new Error(`Refusing to delegate DSH session into protected system path "${target}".`),
          { code: 'INVALID_CWD', status: 400 },
        )
      }
    }
    if (!existsSync(target)) {
      if (!createDir) {
        throw Object.assign(new Error(`Target directory does not exist: "${target}".`), {
          code: 'CWD_NOT_FOUND',
          status: 400,
        })
      }
      mkdirSync(target, { recursive: true })
    } else {
      const st = statSync(target)
      if (!st.isDirectory()) {
        throw Object.assign(new Error(`Target cwd is not a directory: "${target}".`), {
          code: 'INVALID_CWD',
          status: 400,
        })
      }
    }
    return target
  }

  async delegateSessionForApp(
    appId: string,
    opts: DelegateSessionInput,
  ): Promise<DelegatedSessionInfo> {
    const manifest = this.registry.readManifest(appId)
    if (!manifest) {
      throw Object.assign(new Error(`App not found: "${appId}"`), {
        code: 'APP_NOT_FOUND',
        status: 404,
      })
    }
    const allowed = this.capabilitiesProvider
      ? this.capabilitiesProvider.canAppDelegateToDsh(appId)
      : this.registry.resolveAppCapabilityPolicy(appId, manifest).allowDshDelegation
    if (!allowed) {
      throw Object.assign(
        new Error(`DSH delegation is disabled for app "${manifest.name}" (${appId}).`),
        { code: 'DSH_DELEGATION_DISABLED', status: 403 },
      )
    }

    const promptText = typeof opts?.prompt === 'string' ? opts.prompt.trim() : ''
    if (!promptText) {
      throw Object.assign(new Error('prompt is required to delegate a DSH session.'), {
        code: 'INVALID_PROMPT',
        status: 400,
      })
    }

    const controller = getHostService<DshSessionController>(this.ctx, 'sessionController')
    if (!controller) {
      throw Object.assign(new Error('DSH sessionController is not available.'), {
        code: 'SERVICE_UNAVAILABLE',
        status: 503,
      })
    }

    const appDir = this.registry.getAppDir(appId)
    const cwd = this.resolveDelegationCwd(opts.cwd, appDir, opts.createDir !== false)
    const presetRaw = typeof opts.preset === 'string' ? opts.preset.trim() : 'ptc'
    const preset =
      presetRaw === 'standard' || presetRaw === 'minimal' || presetRaw === 'ptc'
        ? presetRaw
        : 'ptc'

    const cleanedTitle =
      typeof opts.title === 'string' ? cleanSessionTitle(opts.title) : ''
    const title = cleanedTitle || `[${manifest.name}] 研究任务`

    const extraMeta =
      opts.metadata && typeof opts.metadata === 'object' && !Array.isArray(opts.metadata)
        ? opts.metadata
        : {}

    const created = await controller.create({
      cwd,
      agentPreset: preset,
      metadata: {
        ...extraMeta,
        dshAppCenter: true,
        delegatedFromAppId: appId,
        delegatedResearch: true,
        hidden: false,
      },
    })
    const sessionId = created.sessionId ?? created.id
    if (!sessionId) {
      throw Object.assign(new Error('Failed to obtain sessionId from DSH.'), {
        code: 'DELEGATE_FAILED',
        status: 500,
      })
    }

    if (typeof controller.rename === 'function') {
      try {
        await controller.rename({ sessionId, title })
      } catch {
        // best-effort rename
      }
    }

    if (opts.model && typeof controller.selectModel === 'function') {
      try {
        await controller.selectModel({
          sessionId,
          provider: opts.model.provider,
          model: opts.model.model,
          ...(opts.model.reasoningEffort ? { reasoningEffort: opts.model.reasoningEffort } : {}),
        })
      } catch {
        // non-fatal best-effort model switch
      }
    }

    const tagRecord = this.registry.tagDelegatedSession(sessionId, appId, {
      title,
      cwd,
      preset,
      prompt: promptText,
    })

    const contextSummary =
      typeof opts.contextSummary === 'string' ? opts.contextSummary.trim() : ''
    const combinedPrompt = contextSummary
      ? `【来源上下文（${manifest.name}）】\n${contextSummary}\n\n【研究任务】\n${promptText}`
      : promptText

    const promptSignal = new AbortController().signal
    void Promise.resolve(
      controller.prompt(
        {
          sessionId,
          requestId: randomUUID(),
          content: [{ type: 'text', text: combinedPrompt }],
          mode: 'queue',
        },
        promptSignal,
      ),
    ).catch(() => {})

    const nowIso = tagRecord?.createdAt ?? new Date().toISOString()
    const session: DelegatedSessionInfo = {
      sessionId,
      appId,
      appName: manifest.name,
      title,
      cwd,
      preset,
      prompt: promptText,
      running: true,
      createdAt: nowIso,
      updatedAt: nowIso,
    }

    this.onDelegatedSessionCreated?.(session)
    if (opts.autoOpen === true) {
      this.openDshSession(sessionId, appId, { title, cwd })
    }
    return session
  }

  openDshSession(
    sessionId: string,
    appId?: string,
    meta?: { title?: string; cwd?: string },
  ): void {
    this.onOpenSession?.({
      sessionId,
      ...(appId ? { appId } : {}),
      ...(meta?.title ? { title: meta.title } : {}),
      ...(meta?.cwd ? { cwd: meta.cwd } : {}),
    })
    if (
      process.platform === 'darwin' &&
      process.env.DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL !== '1'
    ) {
      try {
        const child = spawn(
          'osascript',
          ['-e', 'tell application "System Events" to set frontmost of (first process whose name contains "DSH" or name contains "DeepSeek") to true'],
          { stdio: 'ignore' },
        )
        child.unref()
      } catch {
        // non-fatal best-effort focus
      }
    }
  }

  /**
   * Delegates a heavy/multi-step task from either a system universal hotkey or an app-scoped
   * hotkey into a VISIBLE DSH main session (`hidden: false`, `delegated: true`), supporting
   * optional collected screenshot images with graceful text-only fallback.
   */
  private async delegateSessionFromHotkey(
    originAppId: string,
    opts: {
      title?: string
      prompt: string
      contextSummary?: string
      images?: HotkeyCollectedImage[]
      autoOpen?: boolean
    },
  ): Promise<DelegatedSessionInfo> {
    const isSystem = originAppId === SYSTEM_HOTKEY_APP_ID || !this.registry.readManifest(originAppId)
    const manifest = isSystem ? null : this.registry.readManifest(originAppId)
    const effectiveAppId = manifest ? manifest.id : SYSTEM_HOTKEY_APP_ID
    const effectiveAppName = manifest ? manifest.name : '系统快捷键'

    if (manifest) {
      const allowed = this.capabilitiesProvider
        ? this.capabilitiesProvider.canAppDelegateToDsh(manifest.id)
        : this.registry.resolveAppCapabilityPolicy(manifest.id, manifest).allowDshDelegation
      if (!allowed) {
        throw Object.assign(
          new Error(`DSH delegation is disabled for app "${manifest.name}" (${manifest.id}).`),
          { code: 'DSH_DELEGATION_DISABLED', status: 403 },
        )
      }
    }

    const promptText = opts.prompt.trim()
    if (!promptText) {
      throw Object.assign(new Error('prompt is required to delegate a DSH session.'), {
        code: 'INVALID_PROMPT',
        status: 400,
      })
    }

    const controller = getHostService<DshSessionController>(this.ctx, 'sessionController')
    if (!controller) {
      throw Object.assign(new Error('DSH sessionController is not available.'), {
        code: 'SERVICE_UNAVAILABLE',
        status: 503,
      })
    }

    const cwd = manifest ? this.registry.getAppDir(manifest.id) : homedir()
    const preset = 'ptc'
    const cleanedTitle = typeof opts.title === 'string' ? cleanSessionTitle(opts.title) : ''
    const title = cleanedTitle || `[${effectiveAppName}] ${promptText.slice(0, 28)}`

    const created = await controller.create({
      cwd,
      agentPreset: preset,
      metadata: {
        dshAppCenter: true,
        delegatedFromAppId: effectiveAppId,
        delegatedResearch: true,
        delegatedFromHotkey: true,
        hidden: false,
      },
    })
    const sessionId = created.sessionId ?? created.id
    if (!sessionId) {
      throw Object.assign(new Error('Failed to obtain sessionId from DSH.'), {
        code: 'DELEGATE_FAILED',
        status: 500,
      })
    }

    if (typeof controller.rename === 'function') {
      try {
        await controller.rename({ sessionId, title })
      } catch {
        // best-effort rename
      }
    }

    const tagRecord = this.registry.tagDelegatedSession(sessionId, effectiveAppId, {
      title,
      cwd,
      preset,
      prompt: promptText,
    })

    const contextSummary =
      typeof opts.contextSummary === 'string' ? opts.contextSummary.trim() : ''
    const combinedPrompt = contextSummary
      ? `【来源上下文（${effectiveAppName}）】\n${contextSummary}\n\n【任务】\n${promptText}`
      : promptText

    const textOnlyContent: Array<{ type: string; text?: string; [key: string]: unknown }> = [
      { type: 'text', text: combinedPrompt },
    ]
    const content: Array<{ type: string; text?: string; [key: string]: unknown }> = [
      ...textOnlyContent,
    ]
    if (Array.isArray(opts.images) && opts.images.length > 0) {
      for (const img of opts.images.slice(0, MAX_DIRECT_LLM_IMAGES)) {
        const parsed = /^data:(image\/(?:png|jpeg|jpg|webp));base64,([A-Za-z0-9+/=\s]+)$/i.exec(
          img.dataUrl.trim(),
        )
        if (!parsed) continue
        const rawMime = parsed[1]!.toLowerCase()
        const mediaType = rawMime === 'image/jpg' ? 'image/jpeg' : rawMime
        content.push({
          type: 'image',
          mediaType,
          data: parsed[2]!.replace(/\s+/g, ''),
          name: `hotkey-capture-${img.index + 1}.${mediaType === 'image/jpeg' ? 'jpg' : 'png'}`,
        })
      }
    }

    const promptSignal = new AbortController().signal
    void (async () => {
      try {
        await controller.prompt(
          {
            sessionId,
            requestId: randomUUID(),
            content,
            mode: 'queue',
          },
          promptSignal,
        )
      } catch {
        if (content.length > 1) {
          try {
            await controller.prompt(
              {
                sessionId,
                requestId: randomUUID(),
                content: textOnlyContent,
                mode: 'queue',
              },
              promptSignal,
            )
          } catch {
            // ignore
          }
        }
      }
    })()

    const nowIso = tagRecord?.createdAt ?? new Date().toISOString()
    const session: DelegatedSessionInfo = {
      sessionId,
      appId: effectiveAppId,
      appName: effectiveAppName,
      title,
      cwd,
      preset,
      prompt: promptText,
      running: true,
      createdAt: nowIso,
      updatedAt: nowIso,
    }

    this.onDelegatedSessionCreated?.(session)
    if (opts.autoOpen !== false) {
      this.openDshSession(sessionId, effectiveAppId, { title, cwd })
    }
    return session
  }

  /* ---------------- Universal Floating Hotkey Runner Runtime ---------------- */

  getHotkeyRunState(runId: string): HotkeyRunState | null {
    return this.hotkeyRuns.get(runId)?.state ?? null
  }

  private pruneOldHotkeyRuns(): void {
    const now = Date.now()
    for (const [id, sess] of this.hotkeyRuns.entries()) {
      if (sess.closed && now - sess.createdAt > 5 * 60_000) {
        this.hotkeyRuns.delete(id)
      } else if (now - sess.createdAt > 30 * 60_000 && sess.sseClients.size === 0) {
        this.hotkeyRuns.delete(id)
      }
    }
    while (this.hotkeyRuns.size > 24) {
      const oldestKey = this.hotkeyRuns.keys().next().value
      if (!oldestKey) break
      const oldest = this.hotkeyRuns.get(oldestKey)
      if (oldest) this.disposeHotkeyRunSession(oldest)
      this.hotkeyRuns.delete(oldestKey)
    }
  }

  private disposeHotkeyRunSession(session: HotkeyRunSessionInternal): void {
    session.closed = true
    if (session.emitTimer) {
      clearTimeout(session.emitTimer)
      session.emitTimer = undefined
    }
    try {
      session.abortController?.abort()
    } catch {
      // ignore
    }
    for (const client of [...session.sseClients]) {
      try {
        if (!client.writableEnded) {
          client.write(`event: closed\ndata: ${JSON.stringify({ runId: session.runId })}\n\n`)
          client.end()
        }
      } catch {
        // ignore
      }
    }
    session.sseClients.clear()
  }

  private verifyRunnerToken(runId: string, candidate: string): HotkeyRunSessionInternal | null {
    const session = this.hotkeyRuns.get(runId)
    if (!session || !candidate) return null
    const a = Buffer.from(session.token, 'utf8')
    const b = Buffer.from(candidate, 'utf8')
    if (a.length !== b.length) return null
    if (!timingSafeEqual(a, b)) return null
    return session
  }

  private extractRunnerToken(req: IncomingMessage, url: URL): string {
    const header = req.headers['x-dsh-runner-token']
    if (typeof header === 'string' && header.trim()) return header.trim()
    const query = url.searchParams.get('token')
    if (query && query.trim()) return query.trim()
    return ''
  }

  private emitHotkeyRunState(
    session: HotkeyRunSessionInternal,
    options?: { throttle?: boolean; eventName?: 'state' | 'closed' },
  ): void {
    session.state.updatedAt = Date.now()
    if (session.sseClients.size === 0) return

    const flush = () => {
      session.emitTimer = undefined
      session.lastEmitAt = Date.now()
      const ev = options?.eventName ?? 'state'
      const payload =
        ev === 'closed'
          ? JSON.stringify({ runId: session.runId })
          : JSON.stringify(session.state)
      const frame = `event: ${ev}\ndata: ${payload}\n\n`
      for (const client of [...session.sseClients]) {
        if (client.writableEnded || client.destroyed) {
          session.sseClients.delete(client)
          continue
        }
        try {
          client.write(frame)
        } catch {
          session.sseClients.delete(client)
        }
      }
    }

    if (options?.throttle) {
      const elapsed = Date.now() - session.lastEmitAt
      if (elapsed < 32) {
        if (!session.emitTimer) {
          session.emitTimer = setTimeout(flush, 32 - elapsed)
          if (typeof session.emitTimer.unref === 'function') session.emitTimer.unref()
        }
        return
      }
    }
    if (session.emitTimer) {
      clearTimeout(session.emitTimer)
      session.emitTimer = undefined
    }
    flush()
  }

  private createHotkeyRunSession(binding: GlobalHotkeyBinding): HotkeyRunSessionInternal {
    this.pruneOldHotkeyRuns()
    const runId = randomUUID()
    const token = randomBytes(24).toString('base64url')
    const scope = resolveHotkeyScope(binding)
    const inputs: HotkeyInputSource[] = Array.isArray(binding.inputs) ? [...binding.inputs] : []
    const steps: HotkeyRunnerStepState[] = (binding.steps ?? []).map((step, index) => {
      const kind: HotkeyWorkflowStepKind = step.kind ?? 'app-capability'
      return {
        index,
        kind,
        label:
          step.label?.trim() ||
          (kind === 'ai-prompt'
            ? 'AI 处理'
            : kind === 'delegate-dsh'
              ? '交给 DSH'
              : kind === 'clipboard-write'
                ? '写入剪贴板'
                : kind === 'open-app'
                  ? `打开 ${step.appId ?? ''}`
                  : kind === 'toggle-floating'
                    ? `切换悬浮窗 ${step.appId ?? ''}`
                    : `${step.appId ?? ''}/${step.action ?? ''}`),
        ...(step.appId ? { appId: step.appId } : {}),
        ...(step.action ? { action: step.action } : {}),
        status: 'pending',
      }
    })
    const needsInteractiveInput = inputs.includes('prompt') || inputs.includes('voice')
    const hasVisibleAiStep = (binding.steps ?? []).some(
      (s) => (s.kind ?? 'app-capability') === 'ai-prompt' && s.showResult !== false,
    )
    const hudMode = !needsInteractiveInput && !hasVisibleAiStep
    const now = Date.now()
    const state: HotkeyRunState = {
      runId,
      bindingId: binding.id,
      bindingLabel: binding.label || binding.id,
      shortcut: binding.shortcut || '',
      scope,
      appId: binding.appId,
      status: 'collecting',
      hudMode,
      autoRecordVoice: inputs.includes('voice'),
      inputs,
      collected: { text: '', images: [] },
      steps,
      outputText: '',
      messages: [],
      speechAvailable: Boolean(getHostService(this.ctx, 'speechController')),
      updatedAt: now,
    }
    const session: HotkeyRunSessionInternal = {
      runId,
      token,
      binding,
      state,
      sseClients: new Set(),
      closed: false,
      panelOpened: false,
      createdAt: now,
      lastEmitAt: 0,
    }
    this.hotkeyRuns.set(runId, session)
    return session
  }

  private async openHotkeyRunnerPanel(
    session: HotkeyRunSessionInternal,
    initialHeight?: number,
  ): Promise<boolean> {
    if (!this.helperManager || this.boundPort === 0) return false
    // Dispose any previous still-open runner on the shared HOTKEY_RUNNER_APP_ID panel
    // so an older stream cannot keep updating, resizing, or closing the new runner.
    for (const other of [...this.hotkeyRuns.values()]) {
      if (other !== session && other.panelOpened && !other.closed) {
        this.disposeHotkeyRunSession(other)
      }
    }
    const runnerUrl =
      `http://${this.host}:${this.boundPort}/v1/ui/hotkey-runner` +
      `?runId=${encodeURIComponent(session.runId)}&token=${encodeURIComponent(session.token)}`
    const height =
      initialHeight ??
      (session.state.status === 'permission_required'
        ? 220
        : session.state.hudMode
          ? 76
          : session.state.status === 'streaming'
            ? 360
            : 196)
    try {
      await this.helperManager.floatingOpen({
        appId: HOTKEY_RUNNER_APP_ID,
        url: runnerUrl,
        title: session.state.bindingLabel || 'DSH 快捷运行',
        width: 580,
        height,
        mode: 'spotlight',
        focus: !session.state.hudMode,
        hideOnBlur: false,
        centerOnMouseScreen: true,
        alwaysOnTop: true,
        resizable: false,
        movable: true,
      })
      session.panelOpened = true
      return true
    } catch {
      return false
    }
  }

  private async collectHotkeyInputs(
    session: HotkeyRunSessionInternal,
  ): Promise<{ outcome: 'ready' | 'cancelled' | 'permission_required' }> {
    const inputs = session.state.inputs
    const collected: HotkeyCollectedInputs = { text: '', images: [] }
    session.state.collected = collected
    session.state.missingPermission = undefined
    session.state.error = undefined
    session.state.status = 'collecting'

    if (inputs.length === 0 || !this.helperManager) {
      return { outcome: 'ready' }
    }

    for (const source of inputs) {
      if (source === 'screenshot-screen' || source === 'screenshot-region') {
        const mode = source === 'screenshot-region' ? 'region' : 'screen'
        try {
          const cap = await this.helperManager.captureScreen(mode, 1920)
          if (cap.cancelled) {
            return { outcome: 'cancelled' }
          }
          if (!cap.ok) {
            if (cap.code === 'PERMISSION_DENIED' || cap.permission === 'screen-recording') {
              session.state.status = 'permission_required'
              session.state.hudMode = false
              session.state.missingPermission = 'screen-recording'
              session.state.error = cap.error || '需要「屏幕录制」权限才能截取屏幕。'
              this.emitHotkeyRunState(session)
              return { outcome: 'permission_required' }
            }
            session.state.error = cap.error || '截屏失败'
          } else if (cap.dataUrl) {
            collected.images.push({
              index: collected.images.length,
              source,
              dataUrl: cap.dataUrl,
              mimeType: cap.mimeType || 'image/png',
              ...(typeof cap.width === 'number' ? { width: cap.width } : {}),
              ...(typeof cap.height === 'number' ? { height: cap.height } : {}),
            })
          }
        } catch (err) {
          session.state.error = err instanceof Error ? err.message : String(err)
        }
      } else if (source === 'clipboard') {
        try {
          const cb = await this.helperManager.readClipboard()
          collected.clipboard = {
            kind: cb.kind,
            ...(typeof cb.text === 'string' ? { text: cb.text } : {}),
            ...(Array.isArray(cb.files) && cb.files.length > 0 ? { files: cb.files } : {}),
            ...(cb.imageDataUrl ? { hasImage: true } : {}),
          }
          if (Array.isArray(cb.files) && cb.files.length > 0) {
            collected.files = [...(collected.files ?? []), ...cb.files]
          }
          if (cb.imageDataUrl) {
            collected.images.push({
              index: collected.images.length,
              source: 'clipboard',
              dataUrl: cb.imageDataUrl,
              mimeType: cb.imageMimeType || 'image/png',
            })
          }
        } catch {
          // non-fatal clipboard read error
        }
      } else if (source === 'selection') {
        try {
          const sel = await this.helperManager.captureSelection()
          if (!sel.ok) {
            if (sel.code === 'PERMISSION_DENIED' || sel.permission === 'accessibility') {
              session.state.status = 'permission_required'
              session.state.hudMode = false
              session.state.missingPermission = 'accessibility'
              session.state.error = sel.error || '需要「辅助功能」权限才能读取当前选中文本。'
              this.emitHotkeyRunState(session)
              return { outcome: 'permission_required' }
            }
          } else if (typeof sel.text === 'string' && sel.text.length > 0) {
            collected.selection = sel.text
          }
        } catch {
          // non-fatal
        }
      }
    }

    return { outcome: 'ready' }
  }

  private buildTemplateInputContext(collected: HotkeyCollectedInputs): WorkflowTemplateInputContext {
    return {
      text: collected.text || '',
      clipboard: collected.clipboard?.text || '',
      clipboardKind: collected.clipboard?.kind || 'empty',
      selection: collected.selection || '',
      files: collected.files ?? collected.clipboard?.files ?? [],
      imageCount: collected.images.length,
      images: collected.images,
    }
  }

  private async runHotkeySessionSteps(
    session: HotkeyRunSessionInternal,
    signal?: AbortSignal,
  ): Promise<HotkeyExecutionResult> {
    const binding = session.binding
    const bindingScope = resolveHotkeyScope(binding)
    const steps: HotkeyWorkflowStep[] = Array.isArray(binding.steps) ? binding.steps : []
    const ac = new AbortController()
    session.abortController = ac
    const onExternalAbort = () => ac.abort()
    signal?.addEventListener('abort', onExternalAbort, { once: true })

    const results: CapabilityInvokeResult[] = []
    const stepRecords: WorkflowTemplateStepRecord[] = []
    const inputCtx = this.buildTemplateInputContext(session.state.collected)

    session.state.error = undefined
    session.state.missingPermission = undefined
    session.state.status = 'running'
    session.state.steps.forEach((s) => {
      s.status = 'pending'
      s.error = undefined
      s.summary = undefined
    })
    this.emitHotkeyRunState(session)

    try {
      for (let i = 0; i < steps.length; i += 1) {
        if (ac.signal.aborted) {
          throw new Error('Workflow execution was cancelled.')
        }
        const step = steps[i]!
        const kind: HotkeyWorkflowStepKind = step.kind ?? 'app-capability'
        const uiStep = session.state.steps[i]
        if (uiStep) {
          uiStep.status = 'running'
          this.emitHotkeyRunState(session)
        }

        const tmplCtx: WorkflowTemplateContext = {
          input: inputCtx,
          prev: stepRecords[stepRecords.length - 1],
          steps: stepRecords,
        }

        if (kind === 'app-capability') {
          if (!this.capabilitiesProvider) {
            throw new Error('AppCapabilitiesManager is not available.')
          }
          const targetAppId = (step.appId ?? '').trim()
          const targetAction = (step.action ?? '').trim()
          if (!targetAppId || !targetAction) {
            throw new Error(`Workflow step #${i + 1} is missing appId or action.`)
          }

          if (bindingScope === 'system') {
            const caps = this.capabilitiesProvider.listExposedCapabilities(targetAppId)
            const matched = caps.find((c) => c.appId === targetAppId && c.action === targetAction)
            if (!matched) {
              throw new Error(`Capability "${targetAppId}/${targetAction}" is not exposed.`)
            }
            if (matched.exposure.allowOtherApps === false) {
              throw new Error(
                `Capability "${targetAppId}/${targetAction}" does not allow cross-app/system hotkey invocation.`,
              )
            }
          } else {
            const perm = this.capabilitiesProvider.canAppInvoke(
              binding.appId,
              targetAppId,
              targetAction,
            )
            if (!perm.allowed) {
              throw new Error(
                perm.reason ||
                  `Workflow step "${targetAppId}/${targetAction}" is not allowed for app "${binding.appId}".`,
              )
            }
          }

          const resolvedInput = resolveWorkflowTemplate(step.input ?? {}, tmplCtx)
          const outcome = await this.capabilitiesProvider.invokeCapability(
            targetAppId,
            targetAction,
            resolvedInput,
            { autoWake: true },
            ac.signal,
          )
          results.push(outcome)
          stepRecords.push({
            kind,
            appId: targetAppId,
            action: targetAction,
            ok: outcome.ok,
            result: outcome.result,
            error: outcome.error,
          })
          if (!outcome.ok) {
            throw new Error(
              outcome.error || `Workflow step "${targetAppId}/${targetAction}" failed.`,
            )
          }
          if (uiStep) {
            uiStep.status = 'done'
            uiStep.summary = uiStep.label
          }
          session.state.summaryText = `已完成：${uiStep?.label ?? `${targetAppId}/${targetAction}`}`
          this.emitHotkeyRunState(session)
          continue
        }

        if (kind === 'ai-prompt') {
          const rawPrompt = typeof step.prompt === 'string' ? step.prompt : ''
          const resolvedPromptRaw = resolveWorkflowTemplate(rawPrompt, tmplCtx)
          let resolvedPrompt =
            typeof resolvedPromptRaw === 'string'
              ? resolvedPromptRaw.trim()
              : resolvedPromptRaw != null
                ? JSON.stringify(resolvedPromptRaw)
                : ''
          if (!resolvedPrompt) {
            const fallbackParts = [
              inputCtx.text,
              inputCtx.selection ? `【选中文本】\n${inputCtx.selection}` : '',
              inputCtx.clipboard ? `【剪贴板】\n${inputCtx.clipboard}` : '',
              inputCtx.files.length > 0 ? `【文件】\n${inputCtx.files.join('\n')}` : '',
            ].filter(Boolean)
            resolvedPrompt = fallbackParts.join('\n\n') || '请根据当前上下文给出简洁、清晰的回答。'
          }

          let resolvedSystem: string | undefined
          if (typeof step.systemPrompt === 'string' && step.systemPrompt.trim()) {
            const sysRes = resolveWorkflowTemplate(step.systemPrompt, tmplCtx)
            if (typeof sysRes === 'string' && sysRes.trim()) resolvedSystem = sysRes.trim()
          }

          const attachImages =
            step.includeImages !== false && session.state.collected.images.length > 0
              ? session.state.collected.images.slice(0, MAX_DIRECT_LLM_IMAGES).map((img) => img.dataUrl)
              : undefined

          const showResult = step.showResult !== false
          let assistantMsg: HotkeyRunnerMessage | undefined
          if (showResult) {
            session.state.hudMode = false
            session.state.status = 'streaming'
            session.state.outputText = ''
            if (session.state.messages.length === 0) {
              session.state.messages.push({
                id: randomUUID(),
                role: 'user',
                text: inputCtx.text || resolvedPrompt,
                createdAt: Date.now(),
              })
            }
            assistantMsg = {
              id: randomUUID(),
              role: 'assistant',
              text: '',
              streaming: true,
              createdAt: Date.now(),
            }
            session.state.messages.push(assistantMsg)
            if (!session.panelOpened) {
              void this.openHotkeyRunnerPanel(session, 360)
            }
            this.emitHotkeyRunState(session)
          }

          const llmRes = await this.streamLlmDirect(
            {
              role: step.role === 'auxiliary' ? 'auxiliary' : 'primary',
              ...(resolvedSystem ? { system: resolvedSystem } : {}),
              prompt: resolvedPrompt,
              ...(attachImages ? { images: attachImages } : {}),
              allowImageFallback: true,
              signal: ac.signal,
            },
            (chunk) => {
              if (!showResult) return
              if (chunk.type === 'text-delta' && typeof chunk.text === 'string') {
                session.state.outputText += chunk.text
                if (assistantMsg) assistantMsg.text += chunk.text
                this.emitHotkeyRunState(session, { throttle: true })
              }
            },
          )

          if (showResult) {
            if (!session.state.outputText && llmRes.text) {
              session.state.outputText = llmRes.text
            }
            if (assistantMsg) {
              if (!assistantMsg.text && llmRes.text) assistantMsg.text = llmRes.text
              assistantMsg.streaming = false
            }
          }

          const aiResult = {
            text: llmRes.text,
            ...(llmRes.reasoning ? { reasoning: llmRes.reasoning } : {}),
          }
          stepRecords.push({
            kind,
            appId: SYSTEM_HOTKEY_APP_ID,
            action: 'ai-prompt',
            ok: true,
            result: aiResult,
          })
          if (uiStep) {
            uiStep.status = 'done'
            uiStep.summary = `${llmRes.text.length} 字`
          }
          session.state.summaryText = 'AI 处理完成'
          this.emitHotkeyRunState(session)
          continue
        }

        if (kind === 'delegate-dsh') {
          const resolvedPromptRaw = resolveWorkflowTemplate(step.prompt ?? '', tmplCtx)
          let resolvedPrompt =
            typeof resolvedPromptRaw === 'string'
              ? resolvedPromptRaw.trim()
              : resolvedPromptRaw != null
                ? JSON.stringify(resolvedPromptRaw)
                : ''
          if (!resolvedPrompt) {
            resolvedPrompt =
              inputCtx.text || inputCtx.selection || inputCtx.clipboard || binding.label || '请协助处理此任务'
          }
          const resolvedTitleRaw = step.title
            ? resolveWorkflowTemplate(step.title, tmplCtx)
            : undefined
          const resolvedTitle =
            typeof resolvedTitleRaw === 'string' && resolvedTitleRaw.trim()
              ? resolvedTitleRaw.trim()
              : undefined

          const delegated = await this.delegateSessionFromHotkey(binding.appId, {
            title: resolvedTitle,
            prompt: resolvedPrompt,
            images: step.includeImages !== false ? session.state.collected.images : undefined,
            autoOpen: true,
          })

          session.state.delegatedSessionId = delegated.sessionId
          session.state.summaryText = '已转入 DSH 主会话'
          stepRecords.push({
            kind,
            appId: delegated.appId,
            action: 'delegate-dsh',
            ok: true,
            result: {
              sessionId: delegated.sessionId,
              title: delegated.title,
              cwd: delegated.cwd,
            },
          })
          if (uiStep) {
            uiStep.status = 'done'
            uiStep.summary = delegated.title
          }
          this.emitHotkeyRunState(session)
          continue
        }

        if (kind === 'clipboard-write') {
          const resolvedTextRaw = resolveWorkflowTemplate(step.text ?? '{{prev.text}}', tmplCtx)
          const textToWrite =
            typeof resolvedTextRaw === 'string'
              ? resolvedTextRaw
              : resolvedTextRaw != null
                ? JSON.stringify(resolvedTextRaw)
                : ''
          if (this.helperManager) {
            await this.helperManager.writeClipboard(textToWrite)
          }
          stepRecords.push({
            kind,
            appId: SYSTEM_HOTKEY_APP_ID,
            action: 'clipboard-write',
            ok: true,
            result: { written: true, text: textToWrite, length: textToWrite.length },
          })
          if (uiStep) {
            uiStep.status = 'done'
            uiStep.summary = '已复制'
          }
          session.state.summaryText = '已复制到剪贴板'
          this.emitHotkeyRunState(session)
          continue
        }

        if (kind === 'open-app') {
          const targetAppId = (step.appId ?? binding.appId ?? '').trim()
          const manifest = targetAppId ? this.registry.readManifest(targetAppId) : null
          if (!manifest) {
            throw new Error(`App not found: "${targetAppId}"`)
          }
          const bundlePath = getBundlePath(manifest.name, manifest.id, this.registry.applicationsDir)
          if (manifest.displayMode === 'app' && existsSync(bundlePath)) {
            launchBundle(bundlePath)
          } else {
            const nav = this.registry.writePendingNav({ view: 'detail', appId: targetAppId })
            this.onPendingNav?.(nav)
          }
          stepRecords.push({
            kind,
            appId: targetAppId,
            action: 'open-app',
            ok: true,
            result: { appId: targetAppId, opened: true },
          })
          if (uiStep) {
            uiStep.status = 'done'
            uiStep.summary = manifest.name
          }
          session.state.summaryText = `已打开 ${manifest.name}`
          this.emitHotkeyRunState(session)
          continue
        }

        if (kind === 'toggle-floating') {
          const targetAppId = (step.appId ?? binding.appId ?? '').trim()
          const toggled = await this.toggleAppFloating(targetAppId)
          stepRecords.push({
            kind,
            appId: targetAppId,
            action: 'toggle-floating',
            ok: toggled.ok,
            result: toggled,
          })
          if (uiStep) {
            uiStep.status = 'done'
          }
          session.state.summaryText = toggled.visible ? '已打开悬浮窗' : '已隐藏悬浮窗'
          this.emitHotkeyRunState(session)
          continue
        }
      }

      session.state.status = 'completed'
      if (!session.state.summaryText) {
        session.state.summaryText = `已完成：${binding.label || binding.id}`
      }
      this.emitHotkeyRunState(session)
      return { ok: true, action: binding.action, runId: session.runId, results }
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      const runningStep = session.state.steps.find((s) => s.status === 'running')
      if (runningStep) {
        runningStep.status = 'error'
        runningStep.error = message
      }
      session.state.status = 'error'
      session.state.hudMode = false
      session.state.error = message
      this.emitHotkeyRunState(session)
      console.warn(`[dsh-app-center] hotkey workflow "${binding.id}" failed: ${message}`)
      return { ok: false, action: binding.action, runId: session.runId, results, error: message }
    } finally {
      signal?.removeEventListener('abort', onExternalAbort)
    }
  }

  /**
   * Executes a centralized global hotkey binding (supporting 2-tier system/app scopes,
   * 6 composable pre-input collectors, Spotlight interactive floating runner, and
   * 6 mixed workflow step kinds).
   */
  async executeHotkeyBinding(
    binding: GlobalHotkeyBinding,
    signal?: AbortSignal,
  ): Promise<HotkeyExecutionResult> {
    if (!binding || binding.enabled === false) {
      return { ok: true, action: binding?.action ?? 'custom', skipped: true }
    }

    const hasInputs = Array.isArray(binding.inputs) && binding.inputs.length > 0
    const hasSteps = Array.isArray(binding.steps) && binding.steps.length > 0

    if (!hasInputs && !hasSteps) {
      const preCapture =
        binding.preCapture === 'region' || binding.preCapture === 'screen'
          ? binding.preCapture
          : undefined
      if (preCapture) {
        try {
          const res = await this.runPreCaptureAndOpenFloating(binding.appId, preCapture)
          if (res.skipped) {
            return { ok: true, action: binding.action, skipped: true }
          }
          return {
            ok: res.ok,
            action: binding.action,
            ...(res.error ? { error: res.error } : {}),
          }
        } catch (err) {
          return {
            ok: false,
            action: binding.action,
            error: err instanceof Error ? err.message : String(err),
          }
        }
      }

      if (binding.action === 'toggle-floating') {
        try {
          await this.toggleAppFloating(binding.appId)
        } catch {
          // non-fatal if app missing or helper busy
        }
        return { ok: true, action: 'toggle-floating' }
      }

      if (binding.action === 'focus-app') {
        const manifest = this.registry.readManifest(binding.appId)
        if (manifest) {
          const bundlePath = getBundlePath(manifest.name, manifest.id, this.registry.applicationsDir)
          if (manifest.displayMode === 'app' && existsSync(bundlePath)) {
            try {
              launchBundle(bundlePath)
            } catch {
              // ignore
            }
          } else {
            const nav = this.registry.writePendingNav({ view: 'detail', appId: binding.appId })
            this.onPendingNav?.(nav)
          }
        }
        return { ok: true, action: 'focus-app' }
      }

      return { ok: true, action: binding.action }
    }

    const session = this.createHotkeyRunSession(binding)
    const collected = await this.collectHotkeyInputs(session)

    if (collected.outcome === 'cancelled') {
      this.disposeHotkeyRunSession(session)
      this.hotkeyRuns.delete(session.runId)
      return { ok: true, action: binding.action, skipped: true }
    }

    if (collected.outcome === 'permission_required') {
      await this.openHotkeyRunnerPanel(session, 220)
      return {
        ok: false,
        action: binding.action,
        runId: session.runId,
        error: session.state.error,
      }
    }

    const needsInteractiveInput =
      session.state.inputs.includes('prompt') || session.state.inputs.includes('voice')

    if (needsInteractiveInput) {
      session.state.status = 'awaiting_input'
      session.state.hudMode = false
      this.emitHotkeyRunState(session)
      await this.openHotkeyRunnerPanel(session, 204)
      return {
        ok: true,
        action: binding.action,
        runId: session.runId,
      }
    }

    if (this.helperManager) {
      await this.openHotkeyRunnerPanel(session, session.state.hudMode ? 76 : 360)
    }

    return await this.runHotkeySessionSteps(session, signal)
  }

  private renderHotkeyRunnerHtml(
    runId: string,
    token: string,
    themeParam: string,
    langParam: string,
  ): string {
    const theme = themeParam === 'dark' ? 'dark' : themeParam === 'light' ? 'light' : 'auto'
    const lang = langParam === 'en' ? 'en' : 'zh'
    const configJson = JSON.stringify({
      runId,
      token,
      httpUrl: `http://${this.host}:${this.boundPort}`,
      theme,
      lang,
    }).replace(/</g, '\\u003c')
    const scriptSrc = `/v1/ui/hotkey-runner.js?runId=${encodeURIComponent(runId)}&token=${encodeURIComponent(token)}`
    return [
      '<!doctype html>',
      `<html lang="${lang === 'en' ? 'en' : 'zh-CN'}"${theme !== 'auto' ? ` data-theme="${theme}"` : ''}>`,
      '<head>',
      '  <meta charset="utf-8" />',
      '  <meta name="viewport" content="width=device-width, initial-scale=1" />',
      '  <title>DSH Hotkey Runner</title>',
      '  <style>',
      '    :root {',
      '      color-scheme: light dark;',
      '      --dsw-alias-bg-page: #ffffff;',
      '      --dsw-alias-bg-layer: #f7f8fa;',
      '      --dsw-alias-bg-elevated: #ffffff;',
      '      --dsw-alias-bg-subtle: #f1f3f6;',
      '      --dsw-alias-bg-hover: rgba(15, 23, 42, 0.05);',
      '      --dsw-alias-text-primary: #111827;',
      '      --dsw-alias-text-secondary: #4b5563;',
      '      --dsw-alias-text-tertiary: #6b7280;',
      '      --dsw-alias-border-primary: rgba(15, 23, 42, 0.12);',
      '      --dsw-alias-border-subtle: rgba(15, 23, 42, 0.07);',
      '      --dsw-alias-brand-primary: #4176e6;',
      '      --dsw-alias-brand-primary-hover: #3567d4;',
      '      --dsw-alias-brand-bg-subtle: rgba(65, 118, 230, 0.1);',
      '      --dsw-alias-success-primary: #16a34a;',
      '      --dsw-alias-success-bg: rgba(22, 163, 74, 0.1);',
      '      --dsw-alias-warning-primary: #d97706;',
      '      --dsw-alias-warning-bg: rgba(217, 119, 6, 0.1);',
      '      --dsw-alias-danger-primary: #dc2626;',
      '      --dsw-alias-danger-bg: rgba(220, 38, 38, 0.1);',
      '      --dsw-radius-sm: 6px;',
      '      --dsw-radius-md: 10px;',
      '      --dsw-radius-lg: 14px;',
      '      --dsw-elevation-md: 0 10px 32px rgba(15, 23, 42, 0.14), 0 2px 8px rgba(15, 23, 42, 0.06);',
      '    }',
      '    @media (prefers-color-scheme: dark) {',
      '      :root:not([data-theme="light"]) {',
      '        --dsw-alias-bg-page: #181a1f;',
      '        --dsw-alias-bg-layer: #1f2229;',
      '        --dsw-alias-bg-elevated: #232730;',
      '        --dsw-alias-bg-subtle: #282c36;',
      '        --dsw-alias-bg-hover: rgba(255, 255, 255, 0.06);',
      '        --dsw-alias-text-primary: #f3f4f6;',
      '        --dsw-alias-text-secondary: #b4bcc8;',
      '        --dsw-alias-text-tertiary: #8b95a5;',
      '        --dsw-alias-border-primary: rgba(255, 255, 255, 0.12);',
      '        --dsw-alias-border-subtle: rgba(255, 255, 255, 0.07);',
      '        --dsw-alias-brand-primary: #7aaaff;',
      '        --dsw-alias-brand-primary-hover: #90b9ff;',
      '        --dsw-alias-brand-bg-subtle: rgba(122, 170, 255, 0.14);',
      '        --dsw-alias-success-primary: #4ade80;',
      '        --dsw-alias-success-bg: rgba(74, 222, 128, 0.14);',
      '        --dsw-alias-warning-primary: #fbbf24;',
      '        --dsw-alias-warning-bg: rgba(251, 191, 36, 0.14);',
      '        --dsw-alias-danger-primary: #f87171;',
      '        --dsw-alias-danger-bg: rgba(248, 113, 113, 0.14);',
      '        --dsw-elevation-md: 0 14px 36px rgba(0, 0, 0, 0.45), 0 2px 10px rgba(0, 0, 0, 0.25);',
      '      }',
      '    }',
      '    :root[data-theme="dark"] {',
      '      --dsw-alias-bg-page: #181a1f;',
      '      --dsw-alias-bg-layer: #1f2229;',
      '      --dsw-alias-bg-elevated: #232730;',
      '      --dsw-alias-bg-subtle: #282c36;',
      '      --dsw-alias-bg-hover: rgba(255, 255, 255, 0.06);',
      '      --dsw-alias-text-primary: #f3f4f6;',
      '      --dsw-alias-text-secondary: #b4bcc8;',
      '      --dsw-alias-text-tertiary: #8b95a5;',
      '      --dsw-alias-border-primary: rgba(255, 255, 255, 0.12);',
      '      --dsw-alias-border-subtle: rgba(255, 255, 255, 0.07);',
      '      --dsw-alias-brand-primary: #7aaaff;',
      '      --dsw-alias-brand-primary-hover: #90b9ff;',
      '      --dsw-alias-brand-bg-subtle: rgba(122, 170, 255, 0.14);',
      '      --dsw-alias-success-primary: #4ade80;',
      '      --dsw-alias-success-bg: rgba(74, 222, 128, 0.14);',
      '      --dsw-alias-warning-primary: #fbbf24;',
      '      --dsw-alias-warning-bg: rgba(251, 191, 36, 0.14);',
      '      --dsw-alias-danger-primary: #f87171;',
      '      --dsw-alias-danger-bg: rgba(248, 113, 113, 0.14);',
      '      --dsw-elevation-md: 0 14px 36px rgba(0, 0, 0, 0.45), 0 2px 10px rgba(0, 0, 0, 0.25);',
      '    }',
      '    html, body, #root { margin: 0; padding: 0; width: 100%; background: transparent; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", sans-serif; }',
      '  </style>',
      '</head>',
      '<body>',
      '  <div id="root"></div>',
      `  <script>window.__DSH_HOTKEY_RUNNER_CONFIG__ = ${configJson};</script>`,
      `  <script src="${scriptSrc}"></script>`,
      '</body>',
      '</html>',
    ].join('\n')
  }

  private async handleHotkeyRunnerHttp(
    req: IncomingMessage,
    res: ServerResponse,
    method: string,
    pathname: string,
    url: URL,
    signal: AbortSignal,
  ): Promise<boolean> {
    if (method === 'GET' && pathname === '/v1/ui/hotkey-runner') {
      const runId = (url.searchParams.get('runId') ?? '').trim()
      const token = this.extractRunnerToken(req, url)
      const session = this.verifyRunnerToken(runId, token)
      if (!session) {
        this.sendJson(res, 401, { ok: false, error: 'Unauthorized runner session.' })
        return true
      }
      const theme = (url.searchParams.get('theme') ?? 'auto').trim()
      const lang = (url.searchParams.get('lang') ?? 'zh').trim()
      const html = this.renderHotkeyRunnerHtml(runId, token, theme, lang)
      this.setCorsHeaders(res)
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Content-Length': Buffer.byteLength(html),
        'Cache-Control': 'no-store',
      })
      res.end(html)
      return true
    }

    if (method === 'GET' && pathname === '/v1/ui/hotkey-runner.js') {
      const runId = (url.searchParams.get('runId') ?? '').trim()
      const token = this.extractRunnerToken(req, url)
      if (!this.verifyRunnerToken(runId, token)) {
        this.sendJson(res, 401, { ok: false, error: 'Unauthorized runner bundle request.' })
        return true
      }
      const bundlePath = join(this.registry.pluginRoot, 'hotkey-runner.js')
      if (!existsSync(bundlePath)) {
        this.sendJson(res, 404, {
          ok: false,
          error: 'hotkey-runner.js bundle not found. Run npm run build.',
        })
        return true
      }
      const js = readFileSync(bundlePath, 'utf8')
      this.setCorsHeaders(res)
      res.writeHead(200, {
        'Content-Type': 'application/javascript; charset=utf-8',
        'Content-Length': Buffer.byteLength(js),
        'Cache-Control': 'no-store',
      })
      res.end(js)
      return true
    }

    const match = /^\/v1\/hotkey-runner\/([^/]+)(?:\/(.*))?$/.exec(pathname)
    if (!match) return false

    const runId = decodeURIComponent(match[1]!)
    const sub = (match[2] ?? '').replace(/\/+$/, '')
    const token = this.extractRunnerToken(req, url)
    const session = this.verifyRunnerToken(runId, token)
    if (!session) {
      this.sendJson(res, 401, { ok: false, error: 'Unauthorized or expired hotkey runner session.' })
      return true
    }

    if (method === 'GET' && sub === '') {
      this.sendJson(res, 200, { ok: true, state: session.state })
      return true
    }

    if (method === 'GET' && sub === 'events') {
      this.setCorsHeaders(res)
      res.writeHead(200, {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache, no-transform',
        Connection: 'keep-alive',
      })
      session.sseClients.add(res)
      res.write(`event: state\ndata: ${JSON.stringify(session.state)}\n\n`)
      const ping = setInterval(() => {
        if (res.writableEnded || res.destroyed) return
        try {
          res.write(': ping\n\n')
        } catch {
          // ignore
        }
      }, 15_000)
      if (typeof ping.unref === 'function') ping.unref()
      const cleanup = () => {
        clearInterval(ping)
        session.sseClients.delete(res)
      }
      req.once('close', cleanup)
      res.once('close', cleanup)
      return true
    }

    if (method === 'POST' && sub === 'submit') {
      const body = await this.readJsonBody(req)
      if (typeof body.text === 'string') {
        session.state.collected.text = body.text.trim()
      }
      if (Array.isArray(body.removeImageIndexes) && body.removeImageIndexes.length > 0) {
        const removeSet = new Set(
          body.removeImageIndexes.filter((n): n is number => typeof n === 'number'),
        )
        session.state.collected.images = session.state.collected.images
          .filter((img) => !removeSet.has(img.index))
          .map((img, idx) => ({ ...img, index: idx }))
      }
      if (body.clearClipboard === true) {
        session.state.collected.clipboard = undefined
        session.state.collected.files = undefined
      }
      if (body.clearSelection === true) {
        session.state.collected.selection = undefined
      }

      session.state.status = 'running'
      this.emitHotkeyRunState(session)

      void this.runHotkeySessionSteps(session).catch(() => {})
      this.sendJson(res, 200, { ok: true, state: session.state })
      return true
    }

    if (method === 'POST' && sub === 'followup') {
      const body = await this.readJsonBody(req)
      const text = typeof body.text === 'string' ? body.text.trim() : ''
      if (!text) {
        this.sendJson(res, 400, { ok: false, error: 'text is required for follow-up.' })
        return true
      }

      const userMsg: HotkeyRunnerMessage = {
        id: randomUUID(),
        role: 'user',
        text,
        createdAt: Date.now(),
      }
      const assistantMsg: HotkeyRunnerMessage = {
        id: randomUUID(),
        role: 'assistant',
        text: '',
        streaming: true,
        createdAt: Date.now(),
      }
      session.state.messages.push(userMsg, assistantMsg)
      session.state.status = 'streaming'
      session.state.hudMode = false
      session.state.error = undefined
      this.emitHotkeyRunState(session)

      const llmMessages: Array<Record<string, unknown>> = session.state.messages
        .slice(0, -1)
        .map((m) => ({
          role: m.role,
          content: m.text,
        }))
      const images =
        session.state.collected.images.length > 0
          ? session.state.collected.images.slice(0, MAX_DIRECT_LLM_IMAGES).map((img) => img.dataUrl)
          : undefined

      const ac = new AbortController()
      session.abortController = ac
      void (async () => {
        try {
          const llmRes = await this.streamLlmDirect(
            {
              role: 'primary',
              messages: llmMessages,
              ...(images ? { images } : {}),
              allowImageFallback: true,
              signal: ac.signal,
            },
            (chunk) => {
              if (chunk.type === 'text-delta' && typeof chunk.text === 'string') {
                assistantMsg.text += chunk.text
                session.state.outputText = assistantMsg.text
                this.emitHotkeyRunState(session, { throttle: true })
              }
            },
          )
          if (!assistantMsg.text && llmRes.text) {
            assistantMsg.text = llmRes.text
            session.state.outputText = llmRes.text
          }
          assistantMsg.streaming = false
          session.state.status = 'completed'
          this.emitHotkeyRunState(session)
        } catch (err) {
          assistantMsg.streaming = false
          session.state.status = 'error'
          session.state.error = err instanceof Error ? err.message : String(err)
          this.emitHotkeyRunState(session)
        }
      })()

      this.sendJson(res, 200, { ok: true, state: session.state })
      return true
    }

    if (method === 'POST' && sub === 'delegate') {
      const body = await this.readJsonBody(req)
      const customPrompt = typeof body.prompt === 'string' ? body.prompt.trim() : ''
      const customTitle = typeof body.title === 'string' ? body.title.trim() : undefined

      const contextLines: string[] = []
      if (session.state.collected.selection) {
        contextLines.push(`【选中文本】\n${session.state.collected.selection}`)
      }
      if (session.state.collected.clipboard?.text) {
        contextLines.push(`【剪贴板文本】\n${session.state.collected.clipboard.text}`)
      }
      if (session.state.collected.files?.length) {
        contextLines.push(`【文件】\n${session.state.collected.files.join('\n')}`)
      }
      if (session.state.messages.length > 0) {
        const transcript = session.state.messages
          .filter((m) => m.text.trim())
          .map((m) => `${m.role === 'user' ? '用户' : '助手'}：${m.text}`)
          .join('\n\n')
        if (transcript) {
          contextLines.push(`【浮窗对话记录】\n${transcript}`)
        }
      }

      const finalPrompt =
        customPrompt ||
        session.state.collected.text ||
        session.state.messages[0]?.text ||
        session.binding.prompt ||
        session.state.bindingLabel ||
        '请继续深入处理上述内容'

      try {
        const delegated = await this.delegateSessionFromHotkey(session.binding.appId, {
          title: customTitle || session.state.bindingLabel,
          prompt: finalPrompt,
          contextSummary: contextLines.join('\n\n') || undefined,
          images: session.state.collected.images,
          autoOpen: true,
        })
        session.state.delegatedSessionId = delegated.sessionId
        session.state.summaryText = '已转入 DSH 主会话'
        this.emitHotkeyRunState(session)
        if (this.helperManager) {
          await this.helperManager.floatingClose(HOTKEY_RUNNER_APP_ID).catch(() => {})
        }
        this.disposeHotkeyRunSession(session)
        this.sendJson(res, 200, {
          ok: true,
          sessionId: delegated.sessionId,
          state: session.state,
        })
      } catch (err) {
        this.sendJson(res, 500, {
          ok: false,
          error: err instanceof Error ? err.message : String(err),
        })
      }
      return true
    }

    if (method === 'POST' && sub === 'retry') {
      if (session.state.status === 'permission_required') {
        const collected = await this.collectHotkeyInputs(session)
        if (collected.outcome === 'cancelled') {
          if (this.helperManager) {
            await this.helperManager.floatingClose(HOTKEY_RUNNER_APP_ID).catch(() => {})
          }
          this.disposeHotkeyRunSession(session)
          this.sendJson(res, 200, { ok: true, state: session.state })
          return true
        }
        if (collected.outcome === 'permission_required') {
          this.sendJson(res, 200, { ok: true, state: session.state })
          return true
        }
        const needsInteractiveInput =
          session.state.inputs.includes('prompt') || session.state.inputs.includes('voice')
        if (needsInteractiveInput) {
          session.state.status = 'awaiting_input'
          this.emitHotkeyRunState(session)
          this.sendJson(res, 200, { ok: true, state: session.state })
          return true
        }
      }
      session.state.status = 'running'
      this.emitHotkeyRunState(session)
      void this.runHotkeySessionSteps(session).catch(() => {})
      this.sendJson(res, 200, { ok: true, state: session.state })
      return true
    }

    if (method === 'POST' && sub === 'copy') {
      const body = await this.readJsonBody(req)
      const text = typeof body.text === 'string' ? body.text : session.state.outputText
      if (this.helperManager) {
        await this.helperManager.writeClipboard(text)
      }
      this.sendJson(res, 200, { ok: true })
      return true
    }

    if (method === 'POST' && sub === 'permission/open') {
      const body = await this.readJsonBody(req)
      const perm =
        body.permission === 'microphone' ||
        body.permission === 'screen-recording' ||
        body.permission === 'accessibility'
          ? (body.permission as HelperPermissionKind)
          : session.state.missingPermission ?? 'screen-recording'
      if (this.helperManager) {
        await this.helperManager.openPermissionSettings(perm)
      }
      this.sendJson(res, 200, { ok: true, permission: perm })
      return true
    }

    if (method === 'POST' && sub === 'voice/start') {
      if (!this.helperManager) {
        this.sendJson(res, 503, { ok: false, error: 'HelperManager is unavailable.' })
        return true
      }
      try {
        const started = await this.helperManager.micStart()
        this.sendJson(res, 200, { ok: true, ...(started.recordingId ? { recordingId: started.recordingId } : {}) })
      } catch (err) {
        this.sendJson(res, 500, {
          ok: false,
          error: err instanceof Error ? err.message : String(err),
        })
      }
      return true
    }

    if ((method === 'GET' || method === 'POST') && sub === 'voice/level') {
      if (!this.helperManager) {
        this.sendJson(res, 503, { ok: false, error: 'HelperManager is unavailable.' })
        return true
      }
      try {
        const lv = await this.helperManager.micLevel()
        this.sendJson(res, 200, lv)
      } catch (err) {
        this.sendJson(res, 500, {
          ok: false,
          error: err instanceof Error ? err.message : String(err),
        })
      }
      return true
    }

    if (method === 'POST' && sub === 'voice/stop') {
      if (!this.helperManager) {
        this.sendJson(res, 503, { ok: false, error: 'HelperManager is unavailable.' })
        return true
      }
      try {
        const stopped = await this.helperManager.micStop()
        const speech = getHostService<DshSpeechController>(this.ctx, 'speechController')
        if (!speech) {
          this.sendJson(res, 503, {
            ok: false,
            error: 'DSH speechController (STT) is not available.',
          })
          return true
        }
        const tr = await speech.transcribe(
          {
            audioBase64: stopped.wavBase64,
          },
          signal,
        )
        const text =
          typeof tr?.text === 'string'
            ? tr.text.trim()
            : typeof (tr as Record<string, unknown>)?.transcript === 'string'
              ? String((tr as Record<string, unknown>).transcript).trim()
              : ''
        this.sendJson(res, 200, {
          ok: true,
          text,
          durationMs: stopped.durationMs ?? 0,
        })
      } catch (err) {
        this.sendJson(res, 500, {
          ok: false,
          error: err instanceof Error ? err.message : String(err),
        })
      }
      return true
    }

    if (method === 'POST' && sub === 'voice/cancel') {
      if (this.helperManager) {
        await this.helperManager.micCancel().catch(() => {})
      }
      this.sendJson(res, 200, { ok: true })
      return true
    }

    if (method === 'POST' && sub === 'resize') {
      if (session.closed) {
        this.sendJson(res, 200, { ok: false })
        return true
      }
      const body = await this.readJsonBody(req)
      const height = Math.max(56, Math.min(720, Number(body.height) || 180))
      const width = Math.max(360, Math.min(820, Number(body.width) || 580))
      if (this.helperManager) {
        await this.helperManager
          .floatingResize({
            appId: HOTKEY_RUNNER_APP_ID,
            width,
            height,
            animate: body.animate !== false,
          })
          .catch(() => {})
      }
      this.sendJson(res, 200, { ok: true })
      return true
    }

    if (method === 'POST' && sub === 'close') {
      if (!session.closed && this.helperManager) {
        await this.helperManager.floatingClose(HOTKEY_RUNNER_APP_ID).catch(() => {})
      }
      this.disposeHotkeyRunSession(session)
      this.sendJson(res, 200, { ok: true })
      return true
    }

    this.sendJson(res, 404, { ok: false, error: `Unknown hotkey runner route: ${method} ${pathname}` })
    return true
  }

  hasAppWsClient(appId: string): boolean {
    for (const client of this.wsClients) {
      if (client.appId === appId && !client.isClosed) return true
    }
    return false
  }

  waitForAppWsClient(appId: string, timeoutMs: number, signal?: AbortSignal): Promise<boolean> {
    if (this.hasAppWsClient(appId)) return Promise.resolve(true)
    if (signal?.aborted) return Promise.resolve(false)
    return new Promise<boolean>((resolvePromise) => {
      let settled = false
      const done = (connected: boolean) => {
        if (settled) return
        settled = true
        clearTimeout(timer)
        signal?.removeEventListener('abort', onAbort)
        const set = this.wsAppWaiters.get(appId)
        if (set) {
          set.delete(onConnect)
          if (set.size === 0) this.wsAppWaiters.delete(appId)
        }
        resolvePromise(connected)
      }
      const onConnect = (connected: boolean) => done(connected)
      const onAbort = () => done(false)
      const timer = setTimeout(() => done(false), Math.max(200, timeoutMs))
      if (typeof timer.unref === 'function') timer.unref()
      signal?.addEventListener('abort', onAbort, { once: true })
      let set = this.wsAppWaiters.get(appId)
      if (!set) {
        set = new Set()
        this.wsAppWaiters.set(appId, set)
      }
      set.add(onConnect)
    })
  }

  private notifyAppWsWaiters(appId: string): void {
    const set = this.wsAppWaiters.get(appId)
    if (!set || set.size === 0) return
    for (const cb of [...set]) {
      try {
        cb(true)
      } catch {
        // ignore
      }
    }
  }

  invokeAppUiCapability(
    appId: string,
    action: string,
    input: unknown,
    timeoutMs: number,
    signal?: AbortSignal,
  ): Promise<{ ok: boolean; result?: unknown; error?: string }> {
    const candidates: WsClient[] = []
    for (const client of this.wsClients) {
      if (client.appId === appId && !client.isClosed) candidates.push(client)
    }
    if (candidates.length === 0) {
      return Promise.resolve({ ok: false, error: `No connected WebSocket client for app "${appId}".` })
    }
    // Prefer a client that explicitly announced the requested capability action
    const target =
      [...candidates].reverse().find((c) => c.registeredCapabilities.has(action)) ??
      candidates[candidates.length - 1]!

    if (signal?.aborted) {
      return Promise.resolve({ ok: false, error: 'Capability invocation aborted.' })
    }

    const requestId = randomUUID()
    return new Promise((resolvePromise) => {
      const finish = (outcome: { ok: boolean; result?: unknown; error?: string }) => {
        const entry = this.pendingUiCapabilities.get(requestId)
        if (!entry) return
        this.pendingUiCapabilities.delete(requestId)
        clearTimeout(entry.timer)
        entry.cleanupAbort?.()
        resolvePromise(outcome)
      }

      const timer = setTimeout(() => {
        finish({
          ok: false,
          error: `UI RPC capability "${appId}/${action}" timed out after ${timeoutMs}ms.`,
        })
      }, Math.max(500, timeoutMs))
      if (typeof timer.unref === 'function') timer.unref()

      const onAbort = () => {
        finish({ ok: false, error: `UI RPC capability "${appId}/${action}" was cancelled.` })
      }
      signal?.addEventListener('abort', onAbort, { once: true })

      this.pendingUiCapabilities.set(requestId, {
        appId,
        resolve: finish,
        timer,
        cleanupAbort: () => signal?.removeEventListener('abort', onAbort),
      })

      target.sendJson({
        type: 'capability:invoke',
        requestId,
        appId,
        action,
        input,
      })
    })
  }

  async completeLlmDirect(options: DirectLlmRequestOptions): Promise<DirectLlmCompleteResult> {
    const llm = getHostService<DshHostContext['llm']>(this.ctx, 'llm')
    const streamFn = llm?.stream
    if (typeof streamFn !== 'function') {
      throw new Error('DSH direct llm.stream service is not available.')
    }
    const role: AppModelRole = options.role === 'auxiliary' ? 'auxiliary' : 'primary'
    const effortOverride =
      typeof options.reasoningEffort === 'string' && options.reasoningEffort.trim()
        ? options.reasoningEffort.trim()
        : undefined
    let resolvedModel =
      parseModelSelection(options.model) ??
      (await resolveAppModelsState(this.ctx, this.registry)).state.effective[role] ??
      undefined
    if (!resolvedModel) {
      throw new Error('No LLM model is configured or available in DSH.')
    }
    if (effortOverride && !options.model?.reasoningEffort) {
      resolvedModel = { ...resolvedModel, reasoningEffort: effortOverride }
    }
    const body = options as unknown as Record<string, unknown>
    const structuredSpec = resolveStructuredJsonSpec(body)
    const effectiveSignal = options.signal ?? new AbortController().signal
    let genOpts = buildDirectLlmOptions(body, resolvedModel, effectiveSignal, structuredSpec)
    const release = await this.llmQueue.acquire(effectiveSignal)
    try {
      genOpts = await materializeLlmImageParts(this.ctx, genOpts)

      const runStreamOnce = async (
        callOpts: typeof genOpts,
      ): Promise<{
        ok: boolean
        text: string
        reasoning: string
        finishReason: string
        usage?: Record<string, unknown>
        errorMessage?: string
        errorCode?: string
        errorStatus?: number
      }> => {
        let text = ''
        let reasoning = ''
        let finishReason = 'stop'
        let usage: Record<string, unknown> | undefined
        try {
          for await (const chunk of streamFn.call(llm, callOpts)) {
            if (effectiveSignal.aborted) {
              return { ok: false, text, reasoning, finishReason: 'aborted', errorMessage: 'LLM request aborted' }
            }
            if (!chunk || typeof chunk !== 'object') continue
            if (chunk.type === 'text-delta' && typeof chunk.text === 'string') text += chunk.text
            else if (chunk.type === 'reasoning-delta' && typeof chunk.text === 'string') reasoning += chunk.text
            else if (chunk.type === 'usage' && chunk.usage) usage = chunk.usage as Record<string, unknown>
            else if (chunk.type === 'finish' && chunk.reason) {
              finishReason = typeof chunk.reason.kind === 'string' ? chunk.reason.kind : 'stop'
              if (finishReason === 'error' || finishReason === 'aborted') {
                const fail = chunk.reason.failure as
                  | { code?: string; message?: string; status?: number }
                  | undefined
                return {
                  ok: false,
                  text,
                  reasoning,
                  finishReason,
                  usage,
                  errorMessage: fail?.message || `LLM finished with ${finishReason}`,
                  errorCode: fail?.code || (finishReason === 'aborted' ? 'ABORTED' : 'LLM_ERROR'),
                  errorStatus: fail?.status,
                }
              }
            } else if (chunk.type === 'error') {
              const errObj = (chunk.error ?? chunk) as Record<string, unknown>
              const msg =
                typeof errObj?.message === 'string'
                  ? errObj.message
                  : typeof chunk.message === 'string'
                    ? chunk.message
                    : 'LLM stream error'
              const code = typeof errObj?.code === 'string' ? errObj.code : undefined
              const status = typeof errObj?.status === 'number' ? errObj.status : undefined
              return { ok: false, text, reasoning, finishReason: 'error', errorMessage: msg, errorCode: code, errorStatus: status }
            }
          }
          return { ok: true, text, reasoning, finishReason, usage }
        } catch (err) {
          const rec = (err && typeof err === 'object' ? err : {}) as Record<string, unknown>
          const msg = err instanceof Error ? err.message : String(err)
          const code = typeof rec.code === 'string' ? rec.code : undefined
          const status = typeof rec.status === 'number' ? rec.status : undefined
          return { ok: false, text, reasoning, finishReason: 'error', errorMessage: msg, errorCode: code, errorStatus: status }
        }
      }

      if (!structuredSpec.requested) {
        const attempt = await runStreamOnce(genOpts)
        if (!attempt.ok) {
          throw new Error(attempt.errorMessage || 'LLM request failed')
        }
        return {
          ok: true,
          text: attempt.text,
          ...(attempt.reasoning ? { reasoning: attempt.reasoning } : {}),
          finishReason: attempt.finishReason,
          ...(attempt.usage ? { usage: attempt.usage } : {}),
          model: resolvedModel,
        }
      }

      let jsonMode: 'native' | 'prompt-fallback' = genOpts.responseFormat ? 'native' : 'prompt-fallback'
      let currentOpts: typeof genOpts = {
        ...genOpts,
        messages: [...genOpts.messages],
      }
      let jsonRetries = 0
      let lastAttempt = await runStreamOnce(currentOpts)

      while (true) {
        if (
          !effectiveSignal.aborted &&
          jsonMode === 'native' &&
          currentOpts.responseFormat &&
          ((!lastAttempt.ok &&
            shouldSilentFallbackFromNativeJson(
              lastAttempt.errorMessage || '',
              lastAttempt.errorCode,
              lastAttempt.errorStatus,
            )) ||
            (lastAttempt.ok && !lastAttempt.text.trim()))
        ) {
          jsonMode = 'prompt-fallback'
          const { responseFormat: _stripped, ...restOpts } = currentOpts
          currentOpts = {
            ...restOpts,
            system: appendStrongJsonSystemPrompt(restOpts.system, structuredSpec.jsonSchema),
          }
          lastAttempt = await runStreamOnce(currentOpts)
        }

        if (!lastAttempt.ok) {
          throw new Error(lastAttempt.errorMessage || 'LLM request failed')
        }

        const parsedOut = parseStrictJsonOutput(lastAttempt.text)
        if (parsedOut.ok) {
          return {
            ok: true,
            text: parsedOut.normalizedText,
            parsedJson: parsedOut.value,
            jsonMode,
            jsonRetries,
            ...(lastAttempt.reasoning ? { reasoning: lastAttempt.reasoning } : {}),
            finishReason: lastAttempt.finishReason,
            ...(lastAttempt.usage ? { usage: lastAttempt.usage } : {}),
            model: resolvedModel,
          }
        }

        if (effectiveSignal.aborted || jsonRetries >= structuredSpec.maxRetries) {
          return {
            ok: true,
            text: lastAttempt.text,
            jsonMode,
            jsonRetries,
            ...(lastAttempt.reasoning ? { reasoning: lastAttempt.reasoning } : {}),
            finishReason: lastAttempt.finishReason,
            ...(lastAttempt.usage ? { usage: lastAttempt.usage } : {}),
            model: resolvedModel,
          }
        }

        jsonRetries += 1
        const maxEchoChars = 1200
        const rawAttemptText = lastAttempt.text || '(empty response)'
        const compactAttemptText =
          rawAttemptText.length > maxEchoChars
            ? `${rawAttemptText.slice(0, maxEchoChars)}…[truncated ${rawAttemptText.length - maxEchoChars} chars]`
            : rawAttemptText
        const nextMaxTokens =
          lastAttempt.finishReason === 'length' && typeof currentOpts.maxTokens === 'number'
            ? Math.min(8192, Math.round(currentOpts.maxTokens * 1.5))
            : currentOpts.maxTokens
        currentOpts = {
          ...currentOpts,
          ...(nextMaxTokens !== undefined ? { maxTokens: nextMaxTokens } : {}),
          system: appendStrongJsonSystemPrompt(currentOpts.system, structuredSpec.jsonSchema),
          messages: [
            ...currentOpts.messages,
            {
              role: 'assistant',
              content: [{ type: 'text', text: compactAttemptText }],
            },
            {
              role: 'user',
              content: [
                {
                  type: 'text',
                  text: `上一次输出不是合法完整的 JSON（${parsedOut.error}）。请只输出一个完整、合法的 JSON 对象，不要包含 Markdown 代码块或任何解释文字。`,
                },
              ],
            },
          ],
        }
        lastAttempt = await runStreamOnce(currentOpts)
      }
    } finally {
      release()
    }
  }

  async streamLlmDirect(
    options: DirectLlmRequestOptions,
    onChunk?: (chunk: Record<string, unknown>) => void,
  ): Promise<DirectLlmCompleteResult> {
    const llm = getHostService<DshHostContext['llm']>(this.ctx, 'llm')
    const streamFn = llm?.stream
    if (typeof streamFn !== 'function') {
      throw new Error('DSH direct llm.stream service is not available.')
    }
    const role: AppModelRole = options.role === 'auxiliary' ? 'auxiliary' : 'primary'
    const effortOverride =
      typeof options.reasoningEffort === 'string' && options.reasoningEffort.trim()
        ? options.reasoningEffort.trim()
        : undefined
    let resolvedModel =
      parseModelSelection(options.model) ??
      (await resolveAppModelsState(this.ctx, this.registry)).state.effective[role] ??
      undefined
    if (!resolvedModel) {
      throw new Error('No LLM model is configured or available in DSH.')
    }
    if (effortOverride && !options.model?.reasoningEffort) {
      resolvedModel = { ...resolvedModel, reasoningEffort: effortOverride }
    }
    const body = options as unknown as Record<string, unknown>
    const structuredSpec = resolveStructuredJsonSpec(body)
    const effectiveSignal = options.signal ?? new AbortController().signal
    let genOpts = buildDirectLlmOptions(body, resolvedModel, effectiveSignal, structuredSpec)
    const release = await this.llmQueue.acquire(effectiveSignal)
    try {
      genOpts = await materializeLlmImageParts(this.ctx, genOpts)
      let text = ''
      let reasoning = ''
      let finishReason = 'stop'
      let usage: Record<string, unknown> | undefined
      for await (const chunk of streamFn.call(llm, genOpts)) {
        if (effectiveSignal.aborted) throw new Error('LLM stream aborted')
        if (!chunk || typeof chunk !== 'object') continue
        if (chunk.type === 'text-delta' && typeof chunk.text === 'string') {
          text += chunk.text
          onChunk?.({ type: 'text-delta', text: chunk.text })
        } else if (chunk.type === 'reasoning-delta' && typeof chunk.text === 'string') {
          reasoning += chunk.text
          onChunk?.({ type: 'reasoning-delta', text: chunk.text })
        } else if (chunk.type === 'usage' && chunk.usage) {
          usage = chunk.usage as Record<string, unknown>
          onChunk?.({ type: 'usage', usage })
        } else if (chunk.type === 'finish' && chunk.reason) {
          finishReason = typeof chunk.reason.kind === 'string' ? chunk.reason.kind : 'stop'
        }
      }
      const donePayload: DirectLlmCompleteResult = {
        ok: true,
        text,
        ...(reasoning ? { reasoning } : {}),
        finishReason,
        ...(usage ? { usage } : {}),
        model: resolvedModel,
      }
      onChunk?.({ type: 'done', ...donePayload })
      return donePayload
    } finally {
      release()
    }
  }

  getLlmQueueStats(): LlmQueueStats {
    return this.llmQueue.getStats()
  }

  setLlmMaxConcurrency(limit: number): LlmQueueStats {
    return this.llmQueue.setLimit(limit)
  }

  getStatus(): BridgeStatusInfo | null {
    if (!this.server || this.boundPort === 0 || this.stopped) return null
    return {
      running: true,
      host: this.host,
      port: this.boundPort,
      httpUrl: `http://${this.host}:${this.boundPort}`,
      wsUrl: `ws://${this.host}:${this.boundPort}/ws`,
      startedAt: this.startedAt,
      runtimeFile: this.runtimeFilePath,
    }
  }

  async start(signal?: AbortSignal): Promise<BridgeStatusInfo> {
    if (signal?.aborted) {
      return {
        running: false,
        host: this.host,
        port: 0,
        httpUrl: '',
        wsUrl: '',
        startedAt: '',
        runtimeFile: this.runtimeFilePath,
      }
    }
    this.stopped = false
    if (this.server && this.boundPort !== 0) {
      return this.getStatus()!
    }

    const server = createServer((req, res) => {
      void this.handleHttp(req, res)
    })

    server.on('upgrade', (req, socket) => {
      this.handleUpgrade(req, socket)
    })

    this.server = server

    await new Promise<void>((resolve, reject) => {
      let settled = false
      const finish = (err?: Error) => {
        if (settled) return
        settled = true
        server.removeListener('error', onError)
        server.removeListener('close', onClose)
        signal?.removeEventListener('abort', onAbort)
        if (err) reject(err)
        else resolve()
      }
      const onError = (err: Error) => finish(err)
      const onClose = () => finish()
      const onAbort = () => {
        this.stopped = true
        finish()
      }
      server.once('error', onError)
      server.once('close', onClose)
      signal?.addEventListener('abort', onAbort, { once: true })
      server.listen(this.requestedPort, this.host, () => finish())
    })

    // Handle race where stop() or abort signal fired while listen() was still pending
    if (this.stopped || signal?.aborted) {
      if (this.server === server) {
        this.server = null
        this.boundPort = 0
      }
      server.closeIdleConnections?.()
      server.closeAllConnections?.()
      await new Promise<void>((resolve) => {
        const timer = setTimeout(resolve, 1_500)
        if (typeof timer.unref === 'function') timer.unref()
        try {
          server.close(() => {
            clearTimeout(timer)
            resolve()
          })
        } catch {
          clearTimeout(timer)
          resolve()
        }
      })
      return {
        running: false,
        host: this.host,
        port: 0,
        httpUrl: '',
        wsUrl: '',
        startedAt: '',
        runtimeFile: this.runtimeFilePath,
      }
    }

    const addr = server.address() as AddressInfo
    this.boundPort = addr.port
    this.startedAt = new Date().toISOString()

    const runtimeRecord: BridgeRuntimeFile = {
      version: 1,
      pid: process.pid,
      host: this.host,
      port: this.boundPort,
      httpUrl: `http://${this.host}:${this.boundPort}`,
      wsUrl: `ws://${this.host}:${this.boundPort}/ws`,
      startedAt: this.startedAt,
    }

    mkdirSync(dirname(this.runtimeFilePath), { recursive: true })
    writeFileSync(
      this.runtimeFilePath,
      JSON.stringify(runtimeRecord, null, 2) + '\n',
      { encoding: 'utf8', mode: 0o600 },
    )
    try {
      chmodSync(this.runtimeFilePath, 0o600)
    } catch {
      // ignore
    }

    this.attachBuildPanelQuestionListener()
    this.attachLiveTimelineBroadcastListener()
    this.helperManager?.setBridgeUrl(`http://${this.host}:${this.boundPort}`)

    return this.getStatus()!
  }

  broadcastToApp(appId: string, payload: Record<string, unknown>): number {
    let sent = 0
    for (const client of this.wsClients) {
      if (client.appId === appId && !client.isClosed) {
        client.sendJson(payload)
        sent += 1
      }
    }
    return sent
  }

  private sanitizeWindowId(raw: unknown): string | undefined {
    if (typeof raw !== 'string') return undefined
    const trimmed = raw.trim()
    if (!trimmed || trimmed.length > 96) return undefined
    if (!/^[A-Za-z0-9._:-]+$/.test(trimmed)) return undefined
    return trimmed
  }

  private validateFloatingEntry(appId: string, rawEntry: string): string {
    const trimmed = rawEntry.trim()
    if (!trimmed) {
      throw new Error('Floating entry must not be empty.')
    }
    const qIdx = trimmed.indexOf('?')
    const rawPath = qIdx >= 0 ? trimmed.slice(0, qIdx) : trimmed
    const rawQuery = qIdx >= 0 ? trimmed.slice(qIdx + 1) : ''
    if (
      !rawPath ||
      rawPath.includes('\0') ||
      rawPath.includes('\\') ||
      rawPath.startsWith('//') ||
      /^[A-Za-z][A-Za-z0-9+.-]*:/.test(rawPath)
    ) {
      throw new Error(`Invalid floating entry path: ${rawEntry}`)
    }
    let decodedPath = rawPath
    try {
      decodedPath = decodeURIComponent(rawPath)
    } catch {
      throw new Error(`Malformed floating entry path: ${rawEntry}`)
    }
    const segments = decodedPath.replace(/^\/+/, '').split('/')
    if (segments.some((seg) => seg === '..')) {
      throw new Error(`Floating entry path escapes app directory: ${rawEntry}`)
    }
    const appDir = this.registry.getAppDir(appId)
    const realAppDir = existsSync(appDir) ? realpathSync(appDir) : resolve(appDir)
    const cleanRel = decodedPath.replace(/^\/+/, '')
    const candidate = resolve(realAppDir, cleanRel)
    if (candidate !== realAppDir && !candidate.startsWith(realAppDir + sep)) {
      throw new Error(`Floating entry path escapes app directory: ${rawEntry}`)
    }
    if (existsSync(candidate)) {
      const realCandidate = realpathSync(candidate)
      if (realCandidate !== realAppDir && !realCandidate.startsWith(realAppDir + sep)) {
        throw new Error(`Floating entry symlink escapes app directory: ${rawEntry}`)
      }
    }
    return rawQuery ? `${rawPath}?${rawQuery}` : rawPath
  }

  private buildFloatingPanelOptions(
    appId: string,
    overrides?: {
      windowId?: string
      url?: string
      entry?: string
      query?: Record<string, string | number | boolean | null | undefined>
      title?: string
      width?: number
      height?: number
      minWidth?: number
      minHeight?: number
      x?: number
      y?: number
      opacity?: number
      mode?: 'capsule' | 'panel' | 'spotlight'
      focus?: boolean
      hideOnBlur?: boolean
      alwaysOnTop?: boolean
      resizable?: boolean
      movable?: boolean
    },
  ) {
    const manifest = this.registry.readManifest(appId)
    if (!manifest) {
      throw new Error(`App "${appId}" not found.`)
    }
    const status = this.getStatus()
    if (!status?.httpUrl) {
      throw new Error('Capability Bridge is not running.')
    }
    const fl = manifest.runtime?.floating
    const safeEntry =
      typeof overrides?.entry === 'string' && overrides.entry.trim()
        ? this.validateFloatingEntry(appId, overrides.entry)
        : undefined
    let url =
      (typeof overrides?.url === 'string' && overrides.url.trim()) ||
      this.registry.buildFloatingUrl(manifest, status.httpUrl, safeEntry)
    if (overrides?.query && typeof overrides.query === 'object' && !Array.isArray(overrides.query)) {
      const parsed = new URL(url)
      for (const [k, v] of Object.entries(overrides.query)) {
        if (!k || v === undefined || v === null) continue
        parsed.searchParams.set(k, String(v))
      }
      url = parsed.toString()
    }
    const windowId = this.sanitizeWindowId(overrides?.windowId)
    const minWidth =
      typeof overrides?.minWidth === 'number' && Number.isFinite(overrides.minWidth) && overrides.minWidth > 0
        ? Math.round(overrides.minWidth)
        : undefined
    const minHeight =
      typeof overrides?.minHeight === 'number' && Number.isFinite(overrides.minHeight) && overrides.minHeight > 0
        ? Math.round(overrides.minHeight)
        : undefined
    const opacity =
      typeof overrides?.opacity === 'number' && Number.isFinite(overrides.opacity)
        ? Math.min(1, Math.max(0.2, overrides.opacity))
        : undefined
    return {
      appId,
      ...(windowId ? { windowId } : {}),
      url,
      title: overrides?.title ?? fl?.title ?? manifest.name,
      width: overrides?.width ?? fl?.width ?? 440,
      height: overrides?.height ?? fl?.height ?? 72,
      ...(minWidth !== undefined ? { minWidth } : {}),
      ...(minHeight !== undefined ? { minHeight } : {}),
      ...(typeof overrides?.x === 'number' && Number.isFinite(overrides.x)
        ? { x: overrides.x }
        : typeof fl?.x === 'number'
          ? { x: fl.x }
          : {}),
      ...(typeof overrides?.y === 'number' && Number.isFinite(overrides.y)
        ? { y: overrides.y }
        : typeof fl?.y === 'number'
          ? { y: fl.y }
          : {}),
      ...(opacity !== undefined ? { opacity } : {}),
      mode: overrides?.mode ?? ((fl?.height ?? 72) <= 120 ? ('capsule' as const) : ('panel' as const)),
      alwaysOnTop: overrides?.alwaysOnTop ?? fl?.alwaysOnTop ?? true,
      resizable: overrides?.resizable ?? false,
      movable: overrides?.movable ?? fl?.movableByBackground ?? true,
      ...(typeof overrides?.focus === 'boolean' ? { focus: overrides.focus } : {}),
      ...(typeof overrides?.hideOnBlur === 'boolean' ? { hideOnBlur: overrides.hideOnBlur } : {}),
    }
  }

  private computePreCaptureWindowBounds(
    mode: 'region' | 'screen',
    imgWidth?: number,
    imgHeight?: number,
    region?: HelperCaptureRegion,
  ): { x?: number; y?: number; width: number; height: number } {
    return computeRegionAnchoredStudioBounds(mode, imgWidth, imgHeight, region)
  }

  private resolvePrimaryAppPreCapture(appId: string): 'region' | 'screen' | undefined {
    const manifest = this.registry.readManifest(appId)
    const declared = manifest?.runtime?.hotkeys
    if (Array.isArray(declared) && declared.length > 0) {
      const primaryToggle = declared.find(
        (hk) =>
          hk &&
          hk.action === 'toggle-floating' &&
          (hk.preCapture === 'region' || hk.preCapture === 'screen'),
      )
      if (primaryToggle?.preCapture === 'region' || primaryToggle?.preCapture === 'screen') {
        return primaryToggle.preCapture
      }
      const first = declared[0]
      if (first?.preCapture === 'region' || first?.preCapture === 'screen') {
        return first.preCapture
      }
    }
    const bindings = this.registry
      .listHotkeys()
      .filter((h) => h.appId === appId && h.enabled !== false && (!h.steps || h.steps.length === 0))
    const matched = bindings.find(
      (h) => h.preCapture === 'region' || h.preCapture === 'screen',
    )
    return matched?.preCapture
  }

  private async runPreCaptureAndOpenFloating(
    appId: string,
    mode: 'region' | 'screen',
  ): Promise<{ ok: boolean; visible: boolean; skipped?: boolean; error?: string }> {
    if (!this.helperManager) {
      throw new Error('HelperManager is unavailable.')
    }
    const manifest = this.registry.readManifest(appId)
    if (!manifest) {
      throw new Error(`App "${appId}" not found.`)
    }
    const cap = await this.helperManager.captureScreen(mode, 2560)
    if (cap.cancelled) {
      return { ok: true, visible: false, skipped: true }
    }
    if (!cap.ok || typeof cap.dataUrl !== 'string' || !cap.dataUrl) {
      return {
        ok: false,
        visible: false,
        error: cap.error || 'Screen capture failed.',
      }
    }
    const region = normalizeCaptureRegion(cap.region)
    const saved = this.saveCapturedImageToApp(appId, cap.dataUrl, 'latest.png')
    const meta = {
      ...(typeof cap.width === 'number' && Number.isFinite(cap.width) ? { width: cap.width } : {}),
      ...(typeof cap.height === 'number' && Number.isFinite(cap.height) ? { height: cap.height } : {}),
      mimeType: cap.mimeType || 'image/png',
      mode,
      capturedAt: new Date().toISOString(),
      savedPath: saved.savedPath,
      relativePath: saved.relativePath,
      ...(region ? { region } : {}),
    }
    this.writeCaptureLatestMeta(saved.savedPath, meta)

    const bounds = this.computePreCaptureWindowBounds(mode, cap.width, cap.height, region)
    const baseEntry =
      manifest.runtime?.floating?.entry || manifest.runtime?.entry || 'ui/floating.html'
    const sepChar = baseEntry.includes('?') ? '&' : '?'
    const entry = `${baseEntry}${sepChar}capture=latest&ts=${Date.now()}`

    const opened = await this.openAppFloating(appId, {
      entry,
      ...(typeof bounds.x === 'number' ? { x: bounds.x } : {}),
      ...(typeof bounds.y === 'number' ? { y: bounds.y } : {}),
      width: bounds.width,
      height: bounds.height,
      mode: 'panel',
      resizable: true,
      skipPreCapture: true,
    })
    return {
      ok: Boolean(opened.ok),
      visible: Boolean(opened.visible),
      skipped: false,
    }
  }

  async openAppFloating(
    appId: string,
    overrides?: Parameters<CapabilityBridge['buildFloatingPanelOptions']>[1] & {
      skipPreCapture?: boolean
    },
  ): Promise<{ ok: boolean; visible: boolean }> {
    if (!this.helperManager) {
      throw new Error('HelperManager is unavailable.')
    }
    const hasExplicitWindowId = Boolean(this.sanitizeWindowId(overrides?.windowId))
    if (!overrides?.skipPreCapture && !hasExplicitWindowId && !overrides?.entry && !overrides?.url) {
      const primaryPreCapture = this.resolvePrimaryAppPreCapture(appId)
      if (primaryPreCapture) {
        const res = await this.runPreCaptureAndOpenFloating(appId, primaryPreCapture)
        return { ok: res.ok, visible: res.visible }
      }
    }
    const opts = this.buildFloatingPanelOptions(appId, overrides)
    return await this.helperManager.floatingOpen(opts)
  }

  async toggleAppFloating(
    appId: string,
    overrides?: Parameters<CapabilityBridge['buildFloatingPanelOptions']>[1],
  ): Promise<{ ok: boolean; visible: boolean }> {
    if (!this.helperManager) {
      throw new Error('HelperManager is unavailable.')
    }
    const opts = this.buildFloatingPanelOptions(appId, overrides)
    return await this.helperManager.floatingToggle(opts)
  }

  async closeAppFloating(
    appId: string,
    opts?: { windowId?: string; closeAll?: boolean },
  ): Promise<{ ok: boolean; visible: boolean }> {
    if (!this.helperManager) {
      throw new Error('HelperManager is unavailable.')
    }
    const windowId = this.sanitizeWindowId(opts?.windowId)
    const closeAll = opts?.closeAll === true
    const res =
      windowId || closeAll
        ? await this.helperManager.floatingClose({
            appId,
            ...(windowId ? { windowId } : {}),
            ...(closeAll ? { closeAll: true } : {}),
          })
        : await this.helperManager.floatingClose(appId)
    return { ok: Boolean(res.ok), visible: false }
  }

  async hideAppFloating(
    appId: string,
    opts?: { windowId?: string },
  ): Promise<{ ok: boolean; visible: boolean }> {
    if (!this.helperManager) {
      throw new Error('HelperManager is unavailable.')
    }
    const windowId = this.sanitizeWindowId(opts?.windowId)
    const res = await this.helperManager.floatingHide(
      windowId ? { appId, windowId } : { appId },
    )
    return { ok: Boolean(res.ok), visible: false }
  }

  async showAppFloating(
    appId: string,
    opts?: {
      windowId?: string
      x?: number
      y?: number
      width?: number
      height?: number
      minWidth?: number
      minHeight?: number
      opacity?: number
      alwaysOnTop?: boolean
      focus?: boolean
    },
  ): Promise<{ ok: boolean; visible: boolean }> {
    if (!this.helperManager) {
      throw new Error('HelperManager is unavailable.')
    }
    const windowId = this.sanitizeWindowId(opts?.windowId)
    const opacity =
      typeof opts?.opacity === 'number' && Number.isFinite(opts.opacity)
        ? Math.min(1, Math.max(0.2, opts.opacity))
        : undefined
    const res = await this.helperManager.floatingShow({
      appId,
      ...(windowId ? { windowId } : {}),
      ...(typeof opts?.x === 'number' && Number.isFinite(opts.x) ? { x: opts.x } : {}),
      ...(typeof opts?.y === 'number' && Number.isFinite(opts.y) ? { y: opts.y } : {}),
      ...(typeof opts?.width === 'number' && Number.isFinite(opts.width) && opts.width > 0
        ? { width: opts.width }
        : {}),
      ...(typeof opts?.height === 'number' && Number.isFinite(opts.height) && opts.height > 0
        ? { height: opts.height }
        : {}),
      ...(typeof opts?.minWidth === 'number' && Number.isFinite(opts.minWidth) && opts.minWidth > 0
        ? { minWidth: Math.round(opts.minWidth) }
        : {}),
      ...(typeof opts?.minHeight === 'number' && Number.isFinite(opts.minHeight) && opts.minHeight > 0
        ? { minHeight: Math.round(opts.minHeight) }
        : {}),
      ...(opacity !== undefined ? { opacity } : {}),
      ...(typeof opts?.alwaysOnTop === 'boolean' ? { alwaysOnTop: opts.alwaysOnTop } : {}),
      ...(typeof opts?.focus === 'boolean' ? { focus: opts.focus } : {}),
    })
    return { ok: Boolean(res.ok), visible: res.visible ?? true }
  }

  async setAppFloatingPosition(
    appId: string,
    opts: { x: number; y: number; windowId?: string },
  ): Promise<{ ok: boolean }> {
    if (!this.helperManager) {
      throw new Error('HelperManager is unavailable.')
    }
    const windowId = this.sanitizeWindowId(opts.windowId)
    return await this.helperManager.floatingSetPosition({
      appId,
      ...(windowId ? { windowId } : {}),
      x: opts.x,
      y: opts.y,
    })
  }

  private async runLocalAppleOcr(
    appId: string,
    body: Record<string, unknown>,
  ): Promise<{ status: number; body: Record<string, unknown> }> {
    if (!this.helperManager) {
      return {
        status: 503,
        body: {
          ok: false,
          engine: 'apple-vision',
          code: 'HELPER_UNAVAILABLE',
          error: 'DSH App Center Helper is unavailable.',
        },
      }
    }
    const rawFilePath = typeof body.filePath === 'string' ? body.filePath.trim() : ''
    const rawBase64 = typeof body.base64 === 'string' ? body.base64.trim() : ''
    const rawDataUrl = typeof body.dataUrl === 'string' ? body.dataUrl.trim() : ''
    if (!rawFilePath && !rawBase64 && !rawDataUrl) {
      return {
        status: 400,
        body: {
          ok: false,
          engine: 'apple-vision',
          code: 'INVALID_INPUT',
          error: 'Local OCR request requires one of filePath, dataUrl, or base64.',
        },
      }
    }

    let safeFilePath: string | undefined
    if (rawFilePath) {
      const appDir = this.registry.getAppDir(appId)
      try {
        safeFilePath = resolveAppSystemPath(appDir, rawFilePath)
      } catch (err) {
        return {
          status: 403,
          body: {
            ok: false,
            engine: 'apple-vision',
            code: 'PATH_FORBIDDEN',
            error: err instanceof Error ? err.message : String(err),
          },
        }
      }
      if (!existsSync(safeFilePath)) {
        return {
          status: 400,
          body: {
            ok: false,
            engine: 'apple-vision',
            code: 'FILE_NOT_FOUND',
            error: `File not found: ${safeFilePath}`,
          },
        }
      }
      const st = statSync(safeFilePath)
      if (!st.isFile()) {
        return {
          status: 400,
          body: {
            ok: false,
            engine: 'apple-vision',
            code: 'INVALID_FILE',
            error: `Not a regular file: ${safeFilePath}`,
          },
        }
      }
    }

    const languages = Array.isArray(body.languages)
      ? body.languages.filter((l): l is string => typeof l === 'string' && l.trim().length > 0)
      : undefined
    const recognitionLevel =
      body.recognitionLevel === 'accurate' || body.recognitionLevel === 'fast'
        ? body.recognitionLevel
        : undefined
    const usesLanguageCorrection =
      typeof body.usesLanguageCorrection === 'boolean' ? body.usesLanguageCorrection : undefined

    try {
      const result: HelperAppleOcrResult = await this.helperManager.recognizeTextApple({
        ...(safeFilePath ? { filePath: safeFilePath } : {}),
        ...(rawBase64 ? { base64: rawBase64 } : {}),
        ...(rawDataUrl ? { dataUrl: rawDataUrl } : {}),
        ...(languages && languages.length > 0 ? { languages } : {}),
        ...(recognitionLevel ? { recognitionLevel } : {}),
        ...(usesLanguageCorrection !== undefined ? { usesLanguageCorrection } : {}),
      })
      if (!result.ok) {
        const status = result.code === 'INVALID_INPUT' ? 400 : 502
        return {
          status,
          body: {
            ok: false,
            engine: 'apple-vision',
            code: result.code || 'APPLE_OCR_FAILED',
            error: result.error || 'Apple Vision OCR failed.',
          },
        }
      }
      return {
        status: 200,
        body: {
          ok: true,
          engine: 'apple-vision',
          text: result.text,
          fullText: result.fullText,
          lines: result.lines,
          ...(result.durationMs !== undefined ? { durationMs: result.durationMs } : {}),
        },
      }
    } catch (err) {
      return {
        status: 503,
        body: {
          ok: false,
          engine: 'apple-vision',
          code: 'APPLE_OCR_FAILED',
          error: err instanceof Error ? err.message : String(err),
        },
      }
    }
  }

  private findLiveBuildPanelAppId(sessionId: string): string | undefined {
    for (const [panelAppId, entry] of this.buildPanels.entries()) {
      if (entry.sessionId === sessionId && !entry.proc.killed && entry.proc.exitCode === null) {
        return panelAppId
      }
    }
    return this.pendingBuildPanelSessions.get(sessionId)
  }

  private handoffPendingPanelQuestion(sessionId: string): void {
    const entry = this.pendingPanelQuestions.get(sessionId)
    if (entry) {
      entry.handoff()
    }
  }

  private attachBuildPanelQuestionListener(): void {
    if (this.disposeQuestionListener) return
    const ctxOn = (this.ctx as unknown as {
      on?: (
        event: string,
        listener: (...args: unknown[]) => unknown,
        options?: { global?: boolean; prepend?: boolean },
      ) => (() => void) | void
    }).on
    if (typeof ctxOn !== 'function') return

    const dispose = ctxOn.call(
      this.ctx,
      'user-questions/request',
      (rawRequest: unknown, rawNext: unknown) => {
        const next = typeof rawNext === 'function' ? (rawNext as () => Promise<unknown>) : () => Promise.resolve(undefined)
        if (!rawRequest || typeof rawRequest !== 'object') {
          return next()
        }
        const reqObj = rawRequest as {
          agent?: { id?: string; session?: { id?: string } }
          sessionId?: string
          questions?: unknown[]
          wait?: { callId?: string }
          signal?: AbortSignal
        }
        const sessionId =
          (typeof reqObj.agent?.id === 'string' && reqObj.agent.id) ||
          (typeof reqObj.agent?.session?.id === 'string' && reqObj.agent.session.id) ||
          (typeof reqObj.sessionId === 'string' && reqObj.sessionId) ||
          ''
        if (!sessionId || !Array.isArray(reqObj.questions) || reqObj.questions.length === 0) {
          return next()
        }
        this.scheduleLiveTimelineBroadcast(sessionId, 'question')
        // Always remember full questions (with visualPath & resolved HTML) for any app session
        // so late-opened build panels or post-timeout `continued` projections never lose HTML visuals.
        if (this.registry.getSessionTag(sessionId) || this.findLiveBuildPanelAppId(sessionId)) {
          const callId = typeof reqObj.wait?.callId === 'string' ? reqObj.wait.callId : undefined
          this.rememberedPanelQuestions.set(sessionId, {
            key: callId || randomUUID(),
            callId,
            questions: reqObj.questions,
          })
        }
        const panelAppId = this.findLiveBuildPanelAppId(sessionId)
        if (!panelAppId) {
          return next()
        }
        if (reqObj.signal?.aborted) {
          return next()
        }

        return new Promise((resolvePromise, rejectPromise) => {
          let settled = false
          const cleanup = () => {
            reqObj.signal?.removeEventListener('abort', onAbort)
            if (this.pendingPanelQuestions.get(sessionId)?.key === entryKey) {
              this.pendingPanelQuestions.delete(sessionId)
            }
          }
          const onAbort = () => {
            if (settled) return
            settled = true
            cleanup()
            const err = new Error('ask_user_question was aborted before the user answered') as Error & { code?: string }
            err.name = 'UserQuestionError'
            err.code = 'ASK_ABORTED'
            rejectPromise(err)
          }
          const entryKey = randomUUID()
          reqObj.signal?.addEventListener('abort', onAbort, { once: true })
          this.pendingPanelQuestions.set(sessionId, {
            key: entryKey,
            sessionId,
            appId: panelAppId,
            callId: typeof reqObj.wait?.callId === 'string' ? reqObj.wait.callId : undefined,
            questions: reqObj.questions ?? [],
            answer: (payload) => {
              if (settled) return
              settled = true
              cleanup()
              resolvePromise(payload)
            },
            handoff: () => {
              if (settled) return
              settled = true
              cleanup()
              void Promise.resolve(next()).then(resolvePromise, rejectPromise)
            },
            cancel: () => {
              if (settled) return
              settled = true
              cleanup()
              const err = new Error('the user cancelled ask_user_question') as Error & { code?: string }
              err.name = 'UserQuestionError'
              err.code = 'ASK_CANCELLED'
              rejectPromise(err)
            },
          })
        })
      },
      { global: true, prepend: true },
    )
    if (typeof dispose === 'function') {
      this.disposeQuestionListener = dispose
    }
  }

  async stop(): Promise<void> {
    this.stopped = true
    if (this.disposeQuestionListener) {
      try {
        this.disposeQuestionListener()
      } catch {
        // ignore
      }
      this.disposeQuestionListener = null
    }
    if (this.disposeLiveTimelineListener) {
      try {
        this.disposeLiveTimelineListener()
      } catch {
        // ignore
      }
      this.disposeLiveTimelineListener = null
    }
    for (const entry of this.liveTimelineDebounceTimers.values()) {
      clearTimeout(entry.timer)
    }
    this.liveTimelineDebounceTimers.clear()
    for (const entry of [...this.pendingPanelQuestions.values()]) {
      entry.handoff()
    }
    this.pendingPanelQuestions.clear()
    for (const entry of [...this.pendingUiCapabilities.values()]) {
      entry.resolve({ ok: false, error: 'Capability Bridge is stopping.' })
    }
    this.pendingUiCapabilities.clear()
    for (const set of [...this.wsAppWaiters.values()]) {
      for (const cb of [...set]) {
        try {
          cb(false)
        } catch {
          // ignore
        }
      }
    }
    this.wsAppWaiters.clear()
    for (const client of [...this.wsClients]) {
      client.close(1001)
    }
    this.wsClients.clear()
    for (const entry of this.buildPanels.values()) {
      try {
        if (!entry.proc.killed) entry.proc.kill('SIGTERM')
      } catch {
        // ignore
      }
    }
    this.buildPanels.clear()
    for (const session of [...this.hotkeyRuns.values()]) {
      this.disposeHotkeyRunSession(session)
    }
    this.hotkeyRuns.clear()

    if (this.server) {
      const srv = this.server
      this.server = null
      this.boundPort = 0
      srv.closeIdleConnections?.()
      srv.closeAllConnections?.()
      await new Promise<void>((resolve) => {
        const timer = setTimeout(resolve, 2_000)
        if (typeof timer.unref === 'function') timer.unref()
        try {
          srv.close(() => {
            clearTimeout(timer)
            resolve()
          })
        } catch {
          clearTimeout(timer)
          resolve()
        }
      })
    }

    // Remove runtime.json only if we wrote it (matching pid)
    if (existsSync(this.runtimeFilePath)) {
      try {
        const parsed = JSON.parse(readFileSync(this.runtimeFilePath, 'utf8')) as Partial<BridgeRuntimeFile>
        if (parsed.pid === process.pid) {
          unlinkSync(this.runtimeFilePath)
        }
      } catch {
        // ignore
      }
    }
  }

  /* ---------------- Auth & HTTP Utilities ---------------- */

  private authenticateRequest(req: IncomingMessage, url: URL): { appId: string } | null {
    const headerAppId = typeof req.headers['x-dsh-app-id'] === 'string'
      ? req.headers['x-dsh-app-id'].trim()
      : ''
    const appId = headerAppId || (url.searchParams.get('appId') ?? '').trim()

    let token = ''
    const authHeader = typeof req.headers.authorization === 'string'
      ? req.headers.authorization.trim()
      : ''
    if (authHeader.toLowerCase().startsWith('bearer ')) {
      token = authHeader.slice(7).trim()
    } else {
      token = (url.searchParams.get('token') ?? '').trim()
    }

    if (!appId || !token) return null
    if (!this.registry.verifyToken(appId, token)) return null
    return { appId }
  }

  private setCorsHeaders(res: ServerResponse): void {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type, X-DSH-App-Id, Range')
    res.setHeader('Access-Control-Expose-Headers', 'Accept-Ranges, Content-Range, Content-Length')
    res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, POST, PUT, PATCH, DELETE, OPTIONS')
  }

  private sendJson(res: ServerResponse, status: number, payload: unknown): void {
    this.setCorsHeaders(res)
    const body = JSON.stringify(payload)
    res.writeHead(status, {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Length': Buffer.byteLength(body),
      'Cache-Control': 'no-store',
    })
    res.end(body)
  }

  private parseCookieToken(req: IncomingMessage, appId: string): string {
    const cookieHeader = typeof req.headers.cookie === 'string' ? req.headers.cookie : ''
    if (!cookieHeader) return ''
    const expectedName = `dsh_app_tok_${appId.replace(/[^a-zA-Z0-9_-]/g, '_')}`
    for (const part of cookieHeader.split(';')) {
      const idx = part.indexOf('=')
      if (idx <= 0) continue
      const k = part.slice(0, idx).trim()
      if (k === expectedName) {
        try {
          return decodeURIComponent(part.slice(idx + 1).trim())
        } catch {
          return part.slice(idx + 1).trim()
        }
      }
    }
    return ''
  }

  private authenticateAppAssetRequest(
    req: IncomingMessage,
    url: URL,
    appId: string,
  ): { token: string; fromQuery: boolean } | null {
    const authHeader = typeof req.headers.authorization === 'string' ? req.headers.authorization.trim() : ''
    if (authHeader.toLowerCase().startsWith('bearer ')) {
      const tok = authHeader.slice(7).trim()
      if (this.registry.verifyToken(appId, tok)) return { token: tok, fromQuery: false }
    }
    const queryTok = (url.searchParams.get('token') ?? '').trim()
    if (queryTok && this.registry.verifyToken(appId, queryTok)) {
      return { token: queryTok, fromQuery: true }
    }
    const cookieTok = this.parseCookieToken(req, appId)
    if (cookieTok && this.registry.verifyToken(appId, cookieTok)) {
      return { token: cookieTok, fromQuery: false }
    }
    const referer = typeof req.headers.referer === 'string' ? req.headers.referer : ''
    if (referer) {
      try {
        const refUrl = new URL(referer)
        const refTok = (refUrl.searchParams.get('token') ?? '').trim()
        if (refTok && this.registry.verifyToken(appId, refTok)) {
          return { token: refTok, fromQuery: false }
        }
      } catch {
        // ignore invalid referer
      }
    }
    return null
  }

  private async readJsonBody(
    req: IncomingMessage,
    maxBytes = MAX_HTTP_BODY_BYTES,
  ): Promise<Record<string, unknown>> {
    const chunks: Buffer[] = []
    let total = 0
    for await (const chunk of req) {
      const buf = typeof chunk === 'string' ? Buffer.from(chunk) : chunk
      total += buf.length
      if (total > maxBytes) {
        throw new Error('Request body too large')
      }
      chunks.push(buf)
    }
    if (total === 0) return {}
    const text = Buffer.concat(chunks).toString('utf8').trim()
    if (!text) return {}
    const parsed = JSON.parse(text)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error('JSON body must be an object')
    }
    return parsed as Record<string, unknown>
  }

  private async checkCapability(
    res: ServerResponse,
    appId: string,
    capability: AppCapabilityKey,
    action: string,
    summary: string,
    details?: Record<string, unknown>,
  ): Promise<boolean> {
    const verdict = await this.permissions.authorize({
      appId,
      capability,
      action,
      summary,
      details,
    })
    if (!verdict.allowed) {
      this.sendJson(res, verdict.status, { ok: false, error: verdict.error })
      return false
    }
    return true
  }

  openBuildPanel(appId: string, sessionId: string, appName?: string): boolean {
    return this.openOrFocusBuildPanel(appId, sessionId, appName)
  }

  claimPendingBuildPanelSession(sessionId: string, appId: string): void {
    if (sessionId && appId) {
      this.pendingBuildPanelSessions.set(sessionId, appId)
    }
  }

  releasePendingBuildPanelSession(sessionId: string): void {
    if (sessionId) {
      this.pendingBuildPanelSessions.delete(sessionId)
    }
  }

  private openOrFocusBuildPanel(appId: string, sessionId: string, appName?: string): boolean {
    if (
      process.platform !== 'darwin' ||
      process.env.DSH_APP_CENTER_DISABLE_NATIVE_APPROVAL === '1' ||
      !this.boundPort
    ) {
      return false
    }
    const existing = this.buildPanels.get(appId)
    if (existing && !existing.proc.killed && existing.proc.exitCode === null) {
      if (existing.sessionId === sessionId) {
        try {
          existing.proc.kill('SIGUSR2')
          return true
        } catch {
          // fall through to respawn
        }
      } else {
        try {
          existing.proc.kill('SIGTERM')
        } catch {
          // ignore
        }
        this.buildPanels.delete(appId)
      }
    }
    const shellBin = join(this.registry.pluginRoot, 'native', 'bin', 'dsh-app-shell')
    if (!existsSync(shellBin)) return false
    const token = this.registry.getOrCreateToken(appId)
    const panelUrl =
      `http://${this.host}:${this.boundPort}/v1/ui/build-panel` +
      `?appId=${encodeURIComponent(appId)}&sessionId=${encodeURIComponent(sessionId)}&token=${encodeURIComponent(token)}`
    const payload = {
      url: panelUrl,
      appId,
      appName: appName || this.registry.readManifest(appId)?.name || appId,
      sessionId,
      token,
      width: 420,
      height: 560,
      alwaysOnTop: true,
    }
    const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64')
    try {
      const child = spawn(shellBin, ['--build-panel', '--build-panel-payload', encoded], {
        stdio: 'ignore',
        detached: false,
      })
      child.once('exit', () => {
        const cur = this.buildPanels.get(appId)
        if (cur?.proc === child) {
          this.buildPanels.delete(appId)
          this.handoffPendingPanelQuestion(sessionId)
        }
      })
      this.buildPanels.set(appId, { sessionId, proc: child })
      this.pendingBuildPanelSessions.delete(sessionId)
      return true
    } catch {
      return false
    }
  }

  private renderBuildPanelHtml(appId: string, sessionId: string, token: string): string {
    const manifest = this.registry.readManifest(appId)
    const appName = manifest?.name || appId
    const configJson = JSON.stringify({
      appId,
      appName,
      sessionId,
      token,
      httpUrl: `http://${this.host}:${this.boundPort}`,
    }).replace(/</g, '\\u003c')
    const scriptSrc = `/v1/ui/build-panel.js?appId=${encodeURIComponent(appId)}&token=${encodeURIComponent(token)}`
    return [
      '<!doctype html>',
      '<html lang="zh-CN">',
      '<head>',
      '  <meta charset="utf-8" />',
      '  <meta name="viewport" content="width=device-width, initial-scale=1" />',
      `  <title>${appName.replace(/[<>&"]/g, '')} · 构建进度</title>`,
      '  <style>',
      '    html, body, #root { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; background: transparent; }',
      '  </style>',
      '</head>',
      '<body>',
      '  <div id="root"></div>',
      `  <script>window.__DSH_BUILD_PANEL_CONFIG__ = ${configJson};</script>`,
      `  <script src="${scriptSrc}"></script>`,
      '</body>',
      '</html>',
    ].join('\n')
  }

  private async verifySessionBelongsToApp(appId: string, sessionId: string): Promise<boolean> {
    const tag = this.registry.getSessionTag(sessionId)
    if (tag && tag.appId === appId) return true
    const sessions = await this.registry.listSessionsForApp(appId, this.ctx)
    return (
      sessions.runtime.some((s) => s.id === sessionId) ||
      sessions.build.some((s) => s.id === sessionId)
    )
  }

  /* ---------------- HTTP Router ---------------- */

  private async handleHttp(req: IncomingMessage, res: ServerResponse): Promise<void> {
    const method = (req.method ?? 'GET').toUpperCase()
    const url = new URL(req.url ?? '/', `http://${this.host}:${this.boundPort || 1}`)
    const pathname = url.pathname

    if (method === 'OPTIONS') {
      this.setCorsHeaders(res)
      res.writeHead(204)
      res.end()
      return
    }

    const reqAbort = new AbortController()
    const onClose = () => {
      if (!res.writableEnded) reqAbort.abort()
    }
    res.once('close', onClose)
    const signal = reqAbort.signal

    try {
      // Public health endpoint for native shell auto-launch polling
      if (method === 'GET' && pathname === '/v1/health') {
        this.sendJson(res, 200, {
          ok: true,
          version: 1,
          pid: process.pid,
          startedAt: this.startedAt,
          services: {
            agent: Boolean(getHostService(this.ctx, 'sessionController')),
            stt: Boolean(getHostService(this.ctx, 'speechController')),
            tts: Boolean(getHostService(this.ctx, 'textToSpeech')),
            schedule: Boolean(getHostService(this.ctx, 'schedule')),
            cua: Boolean(
              getHostService(this.ctx, 'cuaAccess') ||
                getHostService<DshComputerUseService>(this.ctx, 'computerUse')?.providerName,
            ),
            skills: Boolean(
              getHostService(this.ctx, 'skill') || getHostService(this.ctx, 'skills'),
            ),
            mcp: Boolean(getHostService(this.ctx, 'mcpManager')),
          },
        })
        return
      }

      // Public static SDK & GenUI lazy runtime assets (`/sdk/dsh-app-sdk.js`, `/sdk/genui-assets/*.js`)
      if (method === 'GET' && pathname.startsWith('/sdk/')) {
        const relFile = pathname.slice('/sdk/'.length)
        if (relFile.startsWith('genui-assets/')) {
          const assetFile = relFile.slice('genui-assets/'.length)
          const resolvedAsset = resolveGenuiAssetFile(this.registry.pluginRoot, assetFile)
          if (!resolvedAsset) {
            this.sendJson(res, 404, { ok: false, error: 'GenUI asset not found.' })
            return
          }
          const data = readFileSync(resolvedAsset)
          this.setCorsHeaders(res)
          res.writeHead(200, {
            'Content-Type': 'application/javascript; charset=utf-8',
            'Content-Length': data.byteLength,
            'Cache-Control': 'public, max-age=31536000, immutable',
          })
          res.end(data)
          return
        }
        if (!PUBLIC_SDK_FILES.has(relFile)) {
          this.sendJson(res, 404, { ok: false, error: 'SDK asset not found.' })
          return
        }
        const resolvedSdk = resolveJailedFile(join(this.registry.pluginRoot, 'sdk'), relFile)
        if (!resolvedSdk) {
          this.sendJson(res, 404, { ok: false, error: 'SDK asset not found.' })
          return
        }
        const data = readFileSync(resolvedSdk)
        this.setCorsHeaders(res)
        res.writeHead(200, {
          'Content-Type': getMimeType(resolvedSdk),
          'Content-Length': data.byteLength,
          'Cache-Control': 'no-store',
        })
        res.end(data)
        return
      }

      // Embedded App UI & SDK Static Hosting:
      //   GET /v1/apps/:appId/t/:token/(ui|sdk)/*   (token-in-path: works for nested CSS @font-face & ES modules in cross-site iframes without cookies!)
      //   GET /v1/apps/:appId/(ui|sdk)/*            (legacy query/Bearer/Cookie/Referer auth)
      const embeddedAppTokenMatch = /^\/v1\/apps\/([^/]+)\/t\/([^/]+)\/(ui|sdk)(?:\/(.*))?$/.exec(pathname)
      const embeddedAppMatch = embeddedAppTokenMatch
        ? null
        : /^\/v1\/apps\/([^/]+)\/(ui|sdk)(?:\/(.*))?$/.exec(pathname)
      if (method === 'GET' && (embeddedAppTokenMatch || embeddedAppMatch)) {
        const targetAppId = decodeURIComponent(
          embeddedAppTokenMatch ? embeddedAppTokenMatch[1] : embeddedAppMatch![1],
        )
        const pathToken = embeddedAppTokenMatch ? decodeURIComponent(embeddedAppTokenMatch[2]) : ''
        const bucket = embeddedAppTokenMatch ? embeddedAppTokenMatch[3] : embeddedAppMatch![2]
        const relAsset = (embeddedAppTokenMatch ? embeddedAppTokenMatch[4] : embeddedAppMatch![3]) ?? ''

        let assetAuth: { token: string; fromQuery: boolean } | null = null
        if (embeddedAppTokenMatch) {
          if (pathToken && this.registry.verifyToken(targetAppId, pathToken)) {
            assetAuth = { token: pathToken, fromQuery: false }
          }
        } else {
          assetAuth = this.authenticateAppAssetRequest(req, url, targetAppId)
        }
        if (!assetAuth) {
          this.sendJson(res, 401, {
            ok: false,
            error: 'Unauthorized: valid app token is required to load embedded app assets.',
          })
          return
        }

        if (bucket === 'sdk') {
          if (relAsset.startsWith('genui-assets/')) {
            const assetFile = relAsset.slice('genui-assets/'.length)
            const resolvedAsset = resolveGenuiAssetFile(this.registry.pluginRoot, assetFile)
            if (!resolvedAsset) {
              this.sendJson(res, 404, { ok: false, error: 'GenUI asset not found.' })
              return
            }
            const data = readFileSync(resolvedAsset)
            this.setCorsHeaders(res)
            res.writeHead(200, {
              'Content-Type': 'application/javascript; charset=utf-8',
              'Content-Length': data.byteLength,
              'Cache-Control': 'public, max-age=31536000, immutable',
            })
            res.end(data)
            return
          }
          const resolvedSdk = resolveJailedFile(join(this.registry.pluginRoot, 'sdk'), relAsset)
          if (!resolvedSdk) {
            this.sendJson(res, 404, { ok: false, error: 'SDK asset not found.' })
            return
          }
          const data = readFileSync(resolvedSdk)
          this.setCorsHeaders(res)
          res.writeHead(200, {
            'Content-Type': getMimeType(resolvedSdk),
            'Content-Length': data.byteLength,
            'Cache-Control': 'no-store',
          })
          res.end(data)
          return
        }

        const manifest = this.registry.readManifest(targetAppId)
        if (!manifest) {
          this.sendJson(res, 404, { ok: false, error: `App "${targetAppId}" not found.` })
          return
        }
        const appDir = this.registry.getAppDir(targetAppId)
        const uiRoot = join(appDir, 'ui')
        const defaultEntry = (manifest.runtime?.entry ?? 'ui/index.html')
          .replace(/^\/+/, '')
          .replace(/^ui\/+/, '') || 'index.html'
        const targetRel = relAsset || defaultEntry
        const resolvedUi = resolveJailedFile(uiRoot, targetRel)
        if (!resolvedUi) {
          this.sendJson(res, 404, { ok: false, error: `UI asset not found: ${targetRel}` })
          return
        }

        const mime = getMimeType(resolvedUi)
        const headers: Record<string, string | number | string[]> = {
          'Content-Type': mime,
          'Cache-Control': 'no-store',
        }
        if (assetAuth.fromQuery) {
          const cookieName = `dsh_app_tok_${targetAppId.replace(/[^a-zA-Z0-9_-]/g, '_')}`
          headers['Set-Cookie'] = `${cookieName}=${encodeURIComponent(assetAuth.token)}; Path=/v1/apps/${encodeURIComponent(targetAppId)}/; HttpOnly; SameSite=Lax`
        }

        let payloadBuf: Buffer
        if (mime.startsWith('text/html')) {
          const rawHtml = readFileSync(resolvedUi, 'utf8')
          const injected = injectEmbedBootstrapScript(rawHtml, {
            appId: targetAppId,
            token: assetAuth.token,
            httpUrl: `http://${this.host}:${this.boundPort}`,
            wsUrl: `ws://${this.host}:${this.boundPort}/ws`,
            appDir,
            embedded: true,
          })
          payloadBuf = Buffer.from(injected, 'utf8')
        } else {
          payloadBuf = readFileSync(resolvedUi)
        }

        this.setCorsHeaders(res)
        headers['Content-Length'] = payloadBuf.byteLength
        res.writeHead(200, headers)
        res.end(payloadBuf)
        return
      }

      // Internal Helper Event Webhook (`POST /v1/internal/helper/event`, authenticated via `X-DSH-Helper-Token`)
      if (method === 'POST' && pathname === '/v1/internal/helper/event') {
        const helperTok = typeof req.headers['x-dsh-helper-token'] === 'string'
          ? req.headers['x-dsh-helper-token'].trim()
          : ''
        if (!this.helperManager || !this.helperManager.verifyHelperToken(helperTok)) {
          this.sendJson(res, 401, { ok: false, error: 'Unauthorized helper event token.' })
          return
        }
        const body = await this.readJsonBody(req)
        const evType = typeof body.type === 'string' ? body.type.trim() : ''
        const targetAppId = typeof body.appId === 'string' ? body.appId.trim() : ''
        let handledAction: string | undefined

        if (evType === 'hotkey:triggered' && targetAppId) {
          const bindingId = typeof body.bindingId === 'string' ? body.bindingId.trim() : ''
          const rawAction = typeof body.action === 'string' ? body.action.trim() : 'custom'
          const hotkeys = this.registry.listHotkeys()
          const matchedBinding =
            (bindingId ? hotkeys.find((h) => h.id === bindingId) : undefined) ??
            hotkeys.find((h) => h.appId === targetAppId && h.action === rawAction)

          if (matchedBinding && matchedBinding.enabled === false) {
            this.sendJson(res, 200, { ok: true, type: evType, skipped: true })
            return
          }

          const effectiveBinding: GlobalHotkeyBinding = matchedBinding ?? {
            id: bindingId || `${targetAppId}:${rawAction}`,
            appId: targetAppId,
            shortcut: typeof body.shortcut === 'string' ? body.shortcut : '',
            action:
              rawAction === 'toggle-floating' ||
              rawAction === 'focus-app' ||
              rawAction === 'workflow' ||
              rawAction === 'custom'
                ? rawAction
                : 'custom',
            label: bindingId || rawAction,
            enabled: true,
          }

          handledAction = effectiveBinding.action
          // Do NOT pass the incoming Helper webhook's reqAbort.signal: Helper's
          // BridgeEventPoster has a 3-5s timeout and closing that socket must not
          // abort multi-second region captures or streaming AI workflows.
          const execRes = await this.executeHotkeyBinding(effectiveBinding)

          this.onHotkeyTriggered?.({
            bindingId: effectiveBinding.id,
            appId: targetAppId,
            action: effectiveBinding.action,
            shortcut: typeof body.shortcut === 'string' ? body.shortcut : effectiveBinding.shortcut,
          })
          if (targetAppId !== SYSTEM_HOTKEY_APP_ID) {
            this.broadcastToApp(targetAppId, {
              type: 'hotkey:triggered',
              bindingId: effectiveBinding.id,
              id: effectiveBinding.id,
              appId: targetAppId,
              action: effectiveBinding.action,
              shortcut: typeof body.shortcut === 'string' ? body.shortcut : effectiveBinding.shortcut,
              phase: body.phase ?? 'down',
            })
          }
          this.sendJson(res, 200, {
            ok: true,
            type: evType,
            handledAction,
            ...(execRes.runId ? { runId: execRes.runId } : {}),
            ...(execRes.skipped ? { skipped: true } : {}),
          })
          return
        } else if (evType === 'floating:closed' && targetAppId) {
          if (targetAppId === HOTKEY_RUNNER_APP_ID) {
            for (const sess of [...this.hotkeyRuns.values()]) {
              if (sess.panelOpened && !sess.closed) {
                this.disposeHotkeyRunSession(sess)
              }
            }
          } else {
            this.broadcastToApp(targetAppId, {
              type: 'floating:closed',
              appId: targetAppId,
              ...(typeof body.windowId === 'string' && body.windowId.trim()
                ? { windowId: body.windowId.trim() }
                : {}),
            })
          }
        } else if (
          (evType === 'mic-speech-start' ||
            evType === 'mic-speech-end' ||
            evType === 'mic-level' ||
            evType === 'mic-error') &&
          targetAppId
        ) {
          const eventName = evType.slice('mic-'.length) as
            | 'speech-start'
            | 'speech-end'
            | 'level'
            | 'error'
          this.broadcastToApp(targetAppId, {
            type: 'stt:auto-listen',
            event: eventName,
            appId: targetAppId,
            ...(typeof body.listenId === 'string' ? { listenId: body.listenId } : {}),
            ...(typeof body.level === 'number' ? { level: body.level } : {}),
            ...(typeof body.speaking === 'boolean' ? { speaking: body.speaking } : {}),
            ...(typeof body.paused === 'boolean' ? { paused: body.paused } : {}),
            ...(typeof body.bargeIn === 'boolean' ? { bargeIn: body.bargeIn } : {}),
            ...(typeof body.durationMs === 'number' ? { durationMs: body.durationMs } : {}),
            ...(typeof body.error === 'string' ? { error: body.error } : {}),
            ...(typeof body.code === 'string' ? { code: body.code } : {}),
            ts: typeof body.ts === 'number' ? body.ts : Date.now(),
          })
          this.sendJson(res, 200, { ok: true, type: evType, forwarded: true })
          return
        } else if (evType === 'mic-utterance' && targetAppId) {
          const listenId = typeof body.listenId === 'string' ? body.listenId : undefined
          const bargeIn = typeof body.bargeIn === 'boolean' ? body.bargeIn : undefined
          const wavBase64 =
            typeof body.wavBase64 === 'string'
              ? body.wavBase64
              : typeof body.audioBase64 === 'string'
                ? body.audioBase64
                : ''
          const durationMs =
            typeof body.durationMs === 'number' && Number.isFinite(body.durationMs)
              ? body.durationMs
              : 0
          const ts = typeof body.ts === 'number' ? body.ts : Date.now()
          const opts = this.autoListenOptions.get(targetAppId) ?? {
            transcribe: true,
            includeAudio: false,
          }

          // Respond immediately so Helper's webhook HTTP client is never blocked by STT latency.
          this.sendJson(res, 200, { ok: true, type: evType, accepted: true })

          void (async () => {
            if (opts.transcribe === false) {
              this.broadcastToApp(targetAppId, {
                type: 'stt:auto-listen',
                event: 'utterance',
                appId: targetAppId,
                ...(listenId ? { listenId } : {}),
                ...(bargeIn !== undefined ? { bargeIn } : {}),
                text: '',
                durationMs,
                ts,
                ...(wavBase64 ? { wavBase64 } : {}),
              })
              return
            }

            if (!wavBase64) {
              this.broadcastToApp(targetAppId, {
                type: 'stt:auto-listen',
                event: 'utterance',
                appId: targetAppId,
                ...(listenId ? { listenId } : {}),
                ...(bargeIn !== undefined ? { bargeIn } : {}),
                text: '',
                durationMs,
                ts,
                error: 'Empty utterance audio payload.',
              })
              return
            }

            const speech = getHostService<DshSpeechController>(this.ctx, 'speechController')
            if (!speech) {
              this.broadcastToApp(targetAppId, {
                type: 'stt:auto-listen',
                event: 'utterance',
                appId: targetAppId,
                ...(listenId ? { listenId } : {}),
                ...(bargeIn !== undefined ? { bargeIn } : {}),
                text: '',
                durationMs,
                ts,
                ...(opts.includeAudio ? { wavBase64 } : {}),
                error: 'DSH speechController (STT) is not available.',
              })
              return
            }

            const ac = new AbortController()
            const timer = setTimeout(() => ac.abort(), 60_000)
            if (typeof timer.unref === 'function') timer.unref()
            try {
              const tr = await speech.transcribe(
                {
                  audioBase64: wavBase64,
                  ...(opts.language ? { language: opts.language } : {}),
                  ...(opts.provider ? { provider: opts.provider } : {}),
                },
                ac.signal,
              )
              const text =
                typeof tr?.text === 'string'
                  ? tr.text
                  : typeof tr?.transcript === 'string'
                    ? tr.transcript
                    : ''
              this.broadcastToApp(targetAppId, {
                type: 'stt:auto-listen',
                event: 'utterance',
                appId: targetAppId,
                ...(listenId ? { listenId } : {}),
                ...(bargeIn !== undefined ? { bargeIn } : {}),
                text,
                durationMs,
                ts,
                ...(opts.includeAudio ? { wavBase64 } : {}),
              })
            } catch (err) {
              this.broadcastToApp(targetAppId, {
                type: 'stt:auto-listen',
                event: 'utterance',
                appId: targetAppId,
                ...(listenId ? { listenId } : {}),
                ...(bargeIn !== undefined ? { bargeIn } : {}),
                text: '',
                durationMs,
                ts,
                ...(opts.includeAudio ? { wavBase64 } : {}),
                error: err instanceof Error ? err.message : String(err),
              })
            } finally {
              clearTimeout(timer)
            }
          })()
          return
        } else if (evType === 'audio-level' && targetAppId) {
          const captureId = typeof body.captureId === 'string' ? body.captureId : undefined
          const capOpts = this.audioCaptureOptions.get(targetAppId)
          this.broadcastToApp(targetAppId, {
            type: 'audio:capture',
            event: 'level',
            appId: targetAppId,
            ...(captureId ? { captureId } : {}),
            ...(capOpts?.recordId ? { recordId: capOpts.recordId } : {}),
            micLevel: typeof body.micLevel === 'number' ? body.micLevel : 0,
            systemLevel: typeof body.systemLevel === 'number' ? body.systemLevel : 0,
            durationMs: typeof body.durationMs === 'number' ? body.durationMs : 0,
            paused: body.paused === true,
            ts: typeof body.ts === 'number' ? body.ts : Date.now(),
          })
          this.sendJson(res, 200, { ok: true, type: evType, forwarded: true })
          return
        } else if (evType === 'audio-error' && targetAppId) {
          const captureId = typeof body.captureId === 'string' ? body.captureId : undefined
          const capOpts = this.audioCaptureOptions.get(targetAppId)
          this.broadcastToApp(targetAppId, {
            type: 'audio:capture',
            event: 'error',
            appId: targetAppId,
            ...(captureId ? { captureId } : {}),
            ...(capOpts?.recordId ? { recordId: capOpts.recordId } : {}),
            error: typeof body.error === 'string' ? body.error : 'Audio capture error',
            ts: typeof body.ts === 'number' ? body.ts : Date.now(),
          })
          this.sendJson(res, 200, { ok: true, type: evType, forwarded: true })
          return
        } else if (evType === 'audio-segment' && targetAppId) {
          const captureId = typeof body.captureId === 'string' ? body.captureId : ''
          const track = body.track === 'system' ? 'system' : 'mic'
          const segmentIndex =
            typeof body.segmentIndex === 'number' && Number.isFinite(body.segmentIndex)
              ? body.segmentIndex
              : 0
          const startMs =
            typeof body.startMs === 'number' && Number.isFinite(body.startMs) ? body.startMs : 0
          const endMs =
            typeof body.endMs === 'number' && Number.isFinite(body.endMs) ? body.endMs : startMs
          const durationMs =
            typeof body.durationMs === 'number' && Number.isFinite(body.durationMs)
              ? body.durationMs
              : Math.max(0, endMs - startMs)
          const wavBase64 = typeof body.wavBase64 === 'string' ? body.wavBase64 : ''
          const ts = typeof body.ts === 'number' ? body.ts : Date.now()
          const capOpts = this.audioCaptureOptions.get(targetAppId)
          const recordId = capOpts?.recordId

          // Respond immediately so Helper webhook never stalls on STT latency
          this.sendJson(res, 200, { ok: true, type: evType, accepted: true })

          this.broadcastToApp(targetAppId, {
            type: 'audio:capture',
            event: 'segment-pending',
            appId: targetAppId,
            captureId,
            ...(recordId ? { recordId } : {}),
            track,
            segmentIndex,
            startMs,
            endMs,
            durationMs,
            ts,
          })

          if (capOpts && capOpts.transcribe === false) {
            return
          }

          const queueKey = `${targetAppId}:${captureId || 'default'}`
          const prev = this.audioSegmentQueues.get(queueKey) ?? Promise.resolve()
          const next = prev
            .catch(() => {})
            .then(async () => {
              if (!wavBase64) return
              const speech = getHostService<DshSpeechController>(this.ctx, 'speechController')
              if (!speech) {
                this.broadcastToApp(targetAppId, {
                  type: 'audio:capture',
                  event: 'segment-error',
                  appId: targetAppId,
                  captureId,
                  ...(recordId ? { recordId } : {}),
                  track,
                  segmentIndex,
                  startMs,
                  endMs,
                  durationMs,
                  error: 'DSH speechController (STT) is not available.',
                  ts: Date.now(),
                })
                return
              }
              const ac = new AbortController()
              const timer = setTimeout(() => ac.abort(), 60_000)
              if (typeof timer.unref === 'function') timer.unref()
              try {
                const tr = await speech.transcribe(
                  {
                    audioBase64: wavBase64,
                    ...(capOpts?.language ? { language: capOpts.language } : {}),
                    ...(capOpts?.provider ? { provider: capOpts.provider } : {}),
                  },
                  ac.signal,
                )
                const text =
                  typeof tr?.text === 'string'
                    ? tr.text.trim()
                    : typeof tr?.transcript === 'string'
                      ? tr.transcript.trim()
                      : ''
                this.broadcastToApp(targetAppId, {
                  type: 'audio:capture',
                  event: 'segment-transcribed',
                  appId: targetAppId,
                  captureId,
                  ...(recordId ? { recordId } : {}),
                  track,
                  segmentIndex,
                  startMs,
                  endMs,
                  durationMs,
                  text,
                  ts: Date.now(),
                })
              } catch (err) {
                this.broadcastToApp(targetAppId, {
                  type: 'audio:capture',
                  event: 'segment-error',
                  appId: targetAppId,
                  captureId,
                  ...(recordId ? { recordId } : {}),
                  track,
                  segmentIndex,
                  startMs,
                  endMs,
                  durationMs,
                  error: err instanceof Error ? err.message : String(err),
                  ts: Date.now(),
                })
              } finally {
                clearTimeout(timer)
              }
            })
          this.audioSegmentQueues.set(queueKey, next)
          return
        }

        this.sendJson(res, 200, { ok: true, type: evType, handledAction })
        return
      }

      // Universal Floating Hotkey Runner UI, JS bundle, & Runner API (`/v1/ui/hotkey-runner*`, `/v1/hotkey-runner/:runId*`)
      if (
        pathname === '/v1/ui/hotkey-runner' ||
        pathname === '/v1/ui/hotkey-runner.js' ||
        pathname.startsWith('/v1/hotkey-runner/')
      ) {
        const handled = await this.handleHotkeyRunnerHttp(req, res, method, pathname, url, signal)
        if (handled) return
      }

      // All other endpoints require app token authentication
      const auth = this.authenticateRequest(req, url)
      if (!auth) {
        this.sendJson(res, 401, {
          ok: false,
          error: 'Unauthorized: valid Authorization Bearer token and X-DSH-App-Id are required.',
        })
        return
      }
      const { appId } = auth

      // GET /v1/app/me
      if (method === 'GET' && pathname === '/v1/app/me') {
        const manifest = this.registry.readManifest(appId)
        if (!manifest) {
          this.sendJson(res, 404, { ok: false, error: `App "${appId}" not found` })
          return
        }
        this.sendJson(res, 200, {
          ok: true,
          app: {
            id: manifest.id,
            name: manifest.name,
            description: manifest.description,
            version: manifest.version,
            ...(manifest.packageName ? { packageName: manifest.packageName } : {}),
            appDir: this.registry.getAppDir(appId),
            runtime: manifest.runtime,
            capabilities: manifest.capabilities,
            permissions: manifest.permissions,
            ...(manifest.settings ? { settings: manifest.settings } : {}),
            ...(manifest.settingsEntry ? { settingsEntry: manifest.settingsEntry } : {}),
          },
        })
        return
      }

      // GET /v1/settings & PATCH /v1/settings (Declarative App Settings backed by <appDir>/data/settings.json)
      if (pathname === '/v1/settings' && method === 'GET') {
        try {
          const settings = this.registry.getAppSettings(appId)
          this.sendJson(res, 200, {
            ok: true,
            appId,
            schema: settings.schema,
            values: settings.values,
            ...(settings.settingsEntry ? { settingsEntry: settings.settingsEntry } : {}),
          })
        } catch (err) {
          this.sendJson(res, 404, {
            ok: false,
            error: err instanceof Error ? err.message : String(err),
          })
        }
        return
      }

      if (pathname === '/v1/settings' && (method === 'PATCH' || method === 'PUT' || method === 'POST')) {
        const body = await this.readJsonBody(req)
        const patchRaw =
          body && typeof body === 'object' && !Array.isArray(body)
            ? body.values && typeof body.values === 'object' && !Array.isArray(body.values)
              ? (body.values as Record<string, unknown>)
              : body.patch && typeof body.patch === 'object' && !Array.isArray(body.patch)
                ? (body.patch as Record<string, unknown>)
                : (body as Record<string, unknown>)
            : null
        if (!patchRaw) {
          this.sendJson(res, 400, {
            ok: false,
            error: 'Invalid settings payload: expected JSON object.',
          })
          return
        }
        try {
          const { values, changedKeys } = this.registry.updateAppSettings(appId, patchRaw)
          if (changedKeys.length > 0) {
            this.broadcastToApp(appId, {
              type: 'settings:changed',
              appId,
              values,
              changedKeys,
              updatedAt: new Date().toISOString(),
            })
          }
          this.sendJson(res, 200, {
            ok: true,
            appId,
            values,
            changedKeys,
          })
        } catch (err) {
          this.sendJson(res, 400, {
            ok: false,
            error: err instanceof Error ? err.message : String(err),
          })
        }
        return
      }

      // POST /v1/app-center/navigate (cross-window deep-link to Troubleshoot / CreateStudio / Detail)
      if (method === 'POST' && pathname === '/v1/app-center/navigate') {
        const body = await this.readJsonBody(req)
        const rawView = typeof body.view === 'string' ? body.view.trim() : 'list'
        const view =
          rawView === 'troubleshoot' || rawView === 'create' || rawView === 'detail'
            ? rawView
            : 'list'
        const navSessionId =
          typeof body.sessionId === 'string' && body.sessionId.trim() ? body.sessionId.trim() : undefined
        const nav = this.registry.writePendingNav({
          view,
          appId: typeof body.appId === 'string' && body.appId.trim() ? body.appId.trim() : appId,
          sessionId: navSessionId,
          error: typeof body.error === 'string' && body.error.trim() ? body.error.trim() : undefined,
        })
        if (navSessionId) {
          this.handoffPendingPanelQuestion(navSessionId)
        }
        this.onPendingNav?.(nav)
        this.sendJson(res, 200, { ok: true, nav })
        return
      }

      /* -------- Per-APP Capability Discovery & Cross-App Invocation (`/v1/capabilities`) -------- */
      if (method === 'GET' && pathname === '/v1/capabilities') {
        const filterAppId = (url.searchParams.get('appId') ?? '').trim() || undefined
        const capabilities = this.capabilitiesProvider
          ? this.capabilitiesProvider.listCapabilitiesForApp(appId, filterAppId)
          : []
        this.sendJson(res, 200, { ok: true, capabilities })
        return
      }

      const capInvokeMatch = /^\/v1\/capabilities\/([^/]+)\/([^/]+)$/.exec(pathname)
      if (capInvokeMatch && method === 'POST') {
        const targetAppId = decodeURIComponent(capInvokeMatch[1]!)
        const targetAction = decodeURIComponent(capInvokeMatch[2]!)
        if (!this.capabilitiesProvider) {
          this.sendJson(res, 503, { ok: false, error: 'AppCapabilitiesManager is not available.' })
          return
        }
        const permCheck = this.capabilitiesProvider.canAppInvoke(appId, targetAppId, targetAction)
        if (!permCheck.allowed) {
          this.sendJson(res, 403, {
            ok: false,
            code: 'CAPABILITY_FORBIDDEN',
            error: permCheck.reason || `Capability "${targetAppId}/${targetAction}" is not allowed.`,
          })
          return
        }
        const body = await this.readJsonBody(req)
        const rawOptions =
          body.options && typeof body.options === 'object' && !Array.isArray(body.options)
            ? (body.options as CapabilityInvokeOptions)
            : undefined
        try {
          const outcome = await this.capabilitiesProvider.invokeCapability(
            targetAppId,
            targetAction,
            body.input,
            rawOptions,
            signal,
          )
          this.sendJson(res, outcome.ok ? 200 : 500, outcome)
        } catch (err) {
          const code =
            err && typeof err === 'object' && typeof (err as { code?: unknown }).code === 'string'
              ? ((err as { code: string }).code)
              : 'CAPABILITY_ERROR'
          const status =
            code === 'app-center/not-found'
              ? 404
              : code === 'app-center/bad-request'
                ? 400
                : code === 'app-center/forbidden'
                  ? 403
                  : code === 'app-center/capability-timeout'
                    ? 504
                    : 500
          this.sendJson(res, status, {
            ok: false,
            code,
            error: err instanceof Error ? err.message : String(err),
          })
        }
        return
      }

      /* -------- DSH Serious Research Delegation (`/v1/dsh/*`) -------- */
      if (method === 'POST' && pathname === '/v1/dsh/delegate-session') {
        const body = await this.readJsonBody(req)
        try {
          const parsedModel = parseModelSelection(body.model)
          const session = await this.delegateSessionForApp(appId, {
            title: typeof body.title === 'string' ? body.title : undefined,
            prompt: typeof body.prompt === 'string' ? body.prompt : '',
            cwd: typeof body.cwd === 'string' ? body.cwd : undefined,
            createDir: body.createDir !== false,
            preset:
              body.preset === 'standard' || body.preset === 'minimal' || body.preset === 'ptc'
                ? body.preset
                : 'ptc',
            ...(parsedModel ? { model: parsedModel } : {}),
            contextSummary:
              typeof body.contextSummary === 'string' ? body.contextSummary : undefined,
            metadata:
              body.metadata && typeof body.metadata === 'object' && !Array.isArray(body.metadata)
                ? (body.metadata as Record<string, unknown>)
                : undefined,
            autoOpen: body.autoOpen === true,
          })
          this.sendJson(res, 200, { ok: true, session })
        } catch (err) {
          const code =
            err && typeof err === 'object' && typeof (err as { code?: unknown }).code === 'string'
              ? ((err as { code: string }).code)
              : 'DELEGATE_ERROR'
          const status =
            err && typeof err === 'object' && typeof (err as { status?: unknown }).status === 'number'
              ? ((err as { status: number }).status)
              : 500
          this.sendJson(res, status, {
            ok: false,
            code,
            error: err instanceof Error ? err.message : String(err),
          })
        }
        return
      }

      if (method === 'POST' && pathname === '/v1/dsh/open-session') {
        const body = await this.readJsonBody(req)
        const targetSessionId =
          typeof body.sessionId === 'string' ? body.sessionId.trim() : ''
        if (!targetSessionId) {
          this.sendJson(res, 400, {
            ok: false,
            code: 'INVALID_SESSION_ID',
            error: 'sessionId is required.',
          })
          return
        }
        const tag = this.registry.getSessionTag(targetSessionId)
        this.openDshSession(targetSessionId, appId, {
          title: tag?.title,
          cwd: tag?.cwd,
        })
        this.sendJson(res, 200, { ok: true, sessionId: targetSessionId })
        return
      }

      if (method === 'GET' && pathname === '/v1/dsh/delegated-sessions') {
        const manifest = this.registry.readManifest(appId)
        const appName = manifest?.name ?? appId
        const tagged = this.registry.listDelegatedSessionTags(appId)
        const hostSessions = await this.registry.discoverAllHostSessions(this.ctx, signal)
        const runningById = new Map<string, boolean>()
        for (const hs of hostSessions) {
          const sid = hs.id ?? hs.sessionId
          if (sid) runningById.set(sid, Boolean(hs.running))
        }
        const sessions: DelegatedSessionInfo[] = tagged.map(({ sessionId: sid, record }) => ({
          sessionId: sid,
          appId: record.appId,
          appName,
          title: record.title || `[${appName}] 研究任务`,
          cwd: record.cwd || this.registry.getAppDir(appId),
          preset: record.presetId || 'ptc',
          ...(record.initialPrompt ? { prompt: record.initialPrompt } : {}),
          running: runningById.get(sid) ?? false,
          createdAt: record.createdAt,
          ...(record.updatedAt ? { updatedAt: record.updatedAt } : {}),
        }))
        this.sendJson(res, 200, { ok: true, sessions })
        return
      }

      /* -------- Live Multi-Session Timeline & Quick Command (`/v1/dsh/{live-sessions,prompt-session}`) -------- */
      if (method === 'GET' && pathname === '/v1/dsh/live-sessions') {
        const rawIncludeHidden = (url.searchParams.get('includeHidden') ?? '').trim().toLowerCase()
        const includeHidden = rawIncludeHidden === 'true' || rawIncludeHidden === '1'
        const payload = await this.buildLiveSessionsPayload(includeHidden, signal)
        this.sendJson(res, 200, payload)
        return
      }

      if (method === 'POST' && pathname === '/v1/dsh/prompt-session') {
        if (!(await this.checkCapability(res, appId, 'agent', 'dsh.promptSession', 'Send prompt to DSH session'))) {
          return
        }
        const body = await this.readJsonBody(req, MAX_LLM_BODY_BYTES)
        const targetSessionId = typeof body.sessionId === 'string' ? body.sessionId.trim() : ''
        const rawText = typeof body.text === 'string' ? body.text.trim() : ''
        if (!targetSessionId) {
          this.sendJson(res, 400, {
            ok: false,
            code: 'INVALID_SESSION_ID',
            error: 'sessionId is required.',
          })
          return
        }
        if (!rawText) {
          this.sendJson(res, 400, {
            ok: false,
            code: 'INVALID_PROMPT',
            error: 'text must be a non-empty string.',
          })
          return
        }
        const controller = getHostService<DshSessionController>(this.ctx, 'sessionController')
        if (!controller) {
          this.sendJson(res, 503, {
            ok: false,
            code: 'SERVICE_UNAVAILABLE',
            error: 'DSH sessionController is not available.',
          })
          return
        }

        const parsedModel = parseModelSelection(body.model)
        if (parsedModel && typeof controller.selectModel === 'function') {
          try {
            await controller.selectModel({
              sessionId: targetSessionId,
              provider: parsedModel.provider,
              model: parsedModel.model,
              ...(parsedModel.reasoningEffort ? { reasoningEffort: parsedModel.reasoningEffort } : {}),
            })
          } catch {
            // non-fatal best-effort model switch
          }
        }

        const content: Array<{ type: string; text?: string; [key: string]: unknown }> = [
          { type: 'text', text: rawText },
        ]
        if (Array.isArray(body.attachments)) {
          for (const att of body.attachments) {
            if (att && typeof att === 'object') {
              const rec = att as Record<string, unknown>
              content.push(
                typeof rec.type === 'string'
                  ? (rec as { type: string; [key: string]: unknown })
                  : { type: 'file', ...rec },
              )
            }
          }
        }

        let finalizedContent: Array<{ type: string; text?: string; [key: string]: unknown }>
        try {
          finalizedContent = await materializePromptContentParts(this.ctx, content)
        } catch (err) {
          this.sendJson(res, 400, {
            ok: false,
            code: 'INVALID_ATTACHMENT',
            error: err instanceof Error ? err.message : String(err),
          })
          return
        }

        const mode: 'steer' | 'queue' = body.mode === 'steer' ? 'steer' : 'queue'
        try {
          await controller.prompt(
            {
              sessionId: targetSessionId,
              requestId: randomUUID(),
              content: finalizedContent,
              mode,
            },
            signal,
          )
          this.scheduleLiveTimelineBroadcast(targetSessionId, 'prompt')
          this.sendJson(res, 200, { ok: true, sessionId: targetSessionId, mode })
        } catch (err) {
          this.sendJson(res, 500, {
            ok: false,
            code: 'PROMPT_FAILED',
            error: err instanceof Error ? err.message : String(err),
          })
        }
        return
      }

      /* -------- DeepSeek Official & Apple Vision OCR / Search APIs (`/v1/ocr`, `/v1/ocr/local`, `/v1/search`) -------- */
      if (method === 'POST' && pathname === '/v1/ocr/local') {
        const body = await this.readJsonBody(req, MAX_WRITE_BODY_BYTES)
        const outcome = await this.runLocalAppleOcr(appId, body)
        this.sendJson(res, outcome.status, outcome.body)
        return
      }

      if (method === 'POST' && pathname === '/v1/ocr') {
        const body = await this.readJsonBody(req, MAX_WRITE_BODY_BYTES)
        const engine =
          body.engine === 'apple' || body.engine === 'auto' ? body.engine : 'deepseek'

        if (engine === 'apple') {
          const outcome = await this.runLocalAppleOcr(appId, body)
          if (outcome.status === 200 && outcome.body.ok === true) {
            const text = typeof outcome.body.text === 'string' ? outcome.body.text : ''
            this.sendJson(res, 200, {
              ...outcome.body,
              purpose:
                typeof body.purpose === 'string' ? body.purpose : 'text_recognition',
              pageCount: 1,
              pages: [{ index: 0, text, finishReason: 'stop' }],
            })
            return
          }
          this.sendJson(res, outcome.status, outcome.body)
          return
        }

        if (engine === 'auto' && this.helperManager && isImageOcrRequest(body)) {
          const localOutcome = await this.runLocalAppleOcr(appId, body)
          const localText =
            typeof localOutcome.body.text === 'string' ? localOutcome.body.text.trim() : ''
          if (localOutcome.status === 200 && localOutcome.body.ok === true && localText.length > 0) {
            const text = typeof localOutcome.body.text === 'string' ? localOutcome.body.text : ''
            this.sendJson(res, 200, {
              ...localOutcome.body,
              purpose:
                typeof body.purpose === 'string' ? body.purpose : 'text_recognition',
              pageCount: 1,
              pages: [{ index: 0, text, finishReason: 'stop' }],
            })
            return
          }
        }

        const appDir = this.registry.getAppDir(appId)
        try {
          const result = await runDeepSeekOcr(
            this.ctx,
            appDir,
            {
              filePath: typeof body.filePath === 'string' ? body.filePath : undefined,
              base64: typeof body.base64 === 'string' ? body.base64 : undefined,
              dataUrl: typeof body.dataUrl === 'string' ? body.dataUrl : undefined,
              fileName: typeof body.fileName === 'string' ? body.fileName : undefined,
              mimeType: typeof body.mimeType === 'string' ? body.mimeType : undefined,
              purpose:
                body.purpose !== undefined
                  ? (body.purpose as 'text_recognition' | 'rich_layout_recognition')
                  : undefined,
              timeoutMs: typeof body.timeoutMs === 'number' ? body.timeoutMs : undefined,
            },
            { signal, fetchImpl: this.fetchImpl },
          )
          this.sendJson(res, 200, result)
        } catch (err) {
          if (err instanceof DeepSeekApiError) {
            this.sendJson(res, err.status, {
              ok: false,
              code: err.code,
              ...(err.upstreamStatus !== undefined ? { upstreamStatus: err.upstreamStatus } : {}),
              error: err.message,
            })
            return
          }
          this.sendJson(res, 502, {
            ok: false,
            code: 'OCR_FAILED',
            error: err instanceof Error ? err.message : String(err),
          })
        }
        return
      }

      if (method === 'POST' && pathname === '/v1/search') {
        const body = await this.readJsonBody(req)
        try {
          const result = await runDeepSeekSearch(
            this.ctx,
            {
              query: typeof body.query === 'string' ? body.query : undefined,
              mode:
                body.mode !== undefined
                  ? (body.mode as 'text' | 'text_to_image' | 'image_to_image')
                  : undefined,
              imageUrl: typeof body.imageUrl === 'string' ? body.imageUrl : undefined,
              maxResults: typeof body.maxResults === 'number' ? body.maxResults : undefined,
              needContent: body.needContent === true,
              timeoutMs: typeof body.timeoutMs === 'number' ? body.timeoutMs : undefined,
            },
            { signal, fetchImpl: this.fetchImpl },
          )
          this.sendJson(res, 200, result)
        } catch (err) {
          if (err instanceof DeepSeekApiError) {
            this.sendJson(res, err.status, {
              ok: false,
              code: err.code,
              ...(err.upstreamStatus !== undefined ? { upstreamStatus: err.upstreamStatus } : {}),
              error: err.message,
            })
            return
          }
          this.sendJson(res, 502, {
            ok: false,
            code: 'SEARCH_FAILED',
            error: err instanceof Error ? err.message : String(err),
          })
        }
        return
      }

      /* -------- Screen Capture & Clipboard (`/v1/capture/*`) -------- */
      if (method === 'POST' && pathname === '/v1/capture/screen') {
        if (!this.helperManager) {
          this.sendJson(res, 503, {
            ok: false,
            code: 'HELPER_UNAVAILABLE',
            error: 'DSH App Center Helper is unavailable.',
          })
          return
        }
        const body = await this.readJsonBody(req)
        const mode: 'region' | 'screen' = body.mode === 'screen' ? 'screen' : 'region'
        const rawMaxDim = typeof body.maxDimension === 'number' ? body.maxDimension : 1920
        const maxDimension = Number.isFinite(rawMaxDim)
          ? Math.min(4096, Math.max(128, Math.floor(rawMaxDim)))
          : 1920
        try {
          const cap = await this.helperManager.captureScreen(mode, maxDimension)
          const region = normalizeCaptureRegion(cap.region)
          let savedPath: string | undefined
          let relativePath: string | undefined
          if (body.save === true && cap.ok && typeof cap.dataUrl === 'string' && cap.dataUrl) {
            const saved = this.saveCapturedImageToApp(
              appId,
              cap.dataUrl,
              typeof body.filename === 'string' ? body.filename : undefined,
            )
            savedPath = saved.savedPath
            relativePath = saved.relativePath
            this.writeCaptureLatestMeta(saved.savedPath, {
              ...(typeof cap.width === 'number' && Number.isFinite(cap.width)
                ? { width: cap.width }
                : {}),
              ...(typeof cap.height === 'number' && Number.isFinite(cap.height)
                ? { height: cap.height }
                : {}),
              mimeType: cap.mimeType || 'image/png',
              mode,
              capturedAt: new Date().toISOString(),
              savedPath: saved.savedPath,
              relativePath: saved.relativePath,
              ...(region ? { region } : {}),
            })
          }
          this.sendJson(res, 200, {
            ok: Boolean(cap.ok),
            ...(cap.cancelled !== undefined ? { cancelled: cap.cancelled } : {}),
            ...(cap.dataUrl ? { dataUrl: cap.dataUrl } : {}),
            ...(cap.mimeType ? { mimeType: cap.mimeType } : {}),
            ...(typeof cap.width === 'number' ? { width: cap.width } : {}),
            ...(typeof cap.height === 'number' ? { height: cap.height } : {}),
            ...(region ? { region } : {}),
            ...(savedPath ? { savedPath, relativePath } : {}),
            ...(cap.code ? { code: cap.code } : {}),
            ...(cap.permission ? { permission: cap.permission } : {}),
            ...(cap.error ? { error: cap.error } : {}),
          })
        } catch (err) {
          this.sendJson(res, 503, {
            ok: false,
            code: 'CAPTURE_FAILED',
            error: err instanceof Error ? err.message : String(err),
          })
        }
        return
      }

      if (method === 'GET' && pathname === '/v1/capture/clipboard') {
        if (!this.helperManager) {
          this.sendJson(res, 503, {
            ok: false,
            kind: 'empty',
            error: 'DSH App Center Helper is unavailable.',
          })
          return
        }
        try {
          const cb = await this.helperManager.readClipboard()
          this.sendJson(res, 200, {
            ok: Boolean(cb.ok),
            kind: cb.kind,
            ...(cb.text !== undefined ? { text: cb.text } : {}),
            ...(cb.files !== undefined ? { files: cb.files } : {}),
            ...(cb.imageDataUrl !== undefined ? { imageDataUrl: cb.imageDataUrl } : {}),
            ...(cb.imageMimeType !== undefined ? { imageMimeType: cb.imageMimeType } : {}),
            ...(cb.error !== undefined ? { error: cb.error } : {}),
          })
        } catch (err) {
          this.sendJson(res, 503, {
            ok: false,
            kind: 'empty',
            error: err instanceof Error ? err.message : String(err),
          })
        }
        return
      }

      /* -------- Extensible Screenshot Quick Actions (`/v1/screenshot-actions`) -------- */
      if (method === 'GET' && pathname === '/v1/screenshot-actions') {
        const actions = this.listScreenshotActionsForApp(appId)
        this.sendJson(res, 200, { ok: true, actions })
        return
      }

      const screenshotActionInvokeMatch = /^\/v1\/screenshot-actions\/([^/]+)\/invoke$/.exec(pathname)
      if (screenshotActionInvokeMatch && method === 'POST') {
        const actionId = decodeURIComponent(screenshotActionInvokeMatch[1]!)
        const body = await this.readJsonBody(req)
        const payload: ScreenshotActionInvokeInput = {
          ...(typeof body.imagePath === 'string' ? { imagePath: body.imagePath } : {}),
          ...(typeof body.imageDataUrl === 'string' ? { imageDataUrl: body.imageDataUrl } : {}),
          ...(typeof body.prompt === 'string' ? { prompt: body.prompt } : {}),
          ...(typeof body.ocrText === 'string' ? { ocrText: body.ocrText } : {}),
          ...(typeof body.width === 'number' && Number.isFinite(body.width) ? { width: body.width } : {}),
          ...(typeof body.height === 'number' && Number.isFinite(body.height) ? { height: body.height } : {}),
          ...(body.extra && typeof body.extra === 'object' && !Array.isArray(body.extra)
            ? { extra: body.extra as Record<string, unknown> }
            : {}),
        }
        const outcome = await this.invokeScreenshotActionForApp(appId, actionId, payload, signal)
        this.sendJson(res, outcome.status, outcome.body)
        return
      }

      // GET /v1/ui/build-panel & /v1/ui/build-panel.js (Standalone Swift floating Build Panel UI)
      if (method === 'GET' && pathname === '/v1/ui/build-panel') {
        const sessionId = (url.searchParams.get('sessionId') ?? '').trim()
        const token = (url.searchParams.get('token') ?? '').trim()
        if (!sessionId) {
          this.sendJson(res, 400, { ok: false, error: 'sessionId is required' })
          return
        }
        const html = this.renderBuildPanelHtml(appId, sessionId, token)
        this.setCorsHeaders(res)
        res.writeHead(200, {
          'Content-Type': 'text/html; charset=utf-8',
          'Content-Length': Buffer.byteLength(html),
          'Cache-Control': 'no-store',
        })
        res.end(html)
        return
      }

      if (method === 'GET' && pathname === '/v1/ui/build-panel.js') {
        const bundlePath = join(this.registry.pluginRoot, 'build-panel.js')
        if (!existsSync(bundlePath)) {
          this.sendJson(res, 404, { ok: false, error: 'build-panel.js bundle not found. Run npm run build.' })
          return
        }
        const js = readFileSync(bundlePath, 'utf8')
        this.setCorsHeaders(res)
        res.writeHead(200, {
          'Content-Type': 'application/javascript; charset=utf-8',
          'Content-Length': Buffer.byteLength(js),
          'Cache-Control': 'no-store',
        })
        res.end(js)
        return
      }

      // POST /v1/app/build-panel/open (focus or spawn standalone Swift build panel)
      if (method === 'POST' && pathname === '/v1/app/build-panel/open') {
        const body = await this.readJsonBody(req)
        const sessionId = typeof body.sessionId === 'string' ? body.sessionId.trim() : ''
        if (!sessionId) {
          this.sendJson(res, 400, { ok: false, error: 'sessionId is required' })
          return
        }
        const opened = this.openOrFocusBuildPanel(appId, sessionId)
        this.sendJson(res, 200, { ok: true, opened })
        return
      }

      // POST /v1/app/iterate (quick-edit annotation entry -> standard startIterate pipeline + Swift build panel)
      if (method === 'POST' && pathname === '/v1/app/iterate') {
        const manifest = this.registry.readManifest(appId)
        if (!manifest) {
          this.sendJson(res, 404, { ok: false, error: `App "${appId}" not found` })
          return
        }
        const controller = getHostService<DshSessionController>(this.ctx, 'sessionController')
        if (!controller) {
          this.sendJson(res, 503, { ok: false, error: 'DSH sessionController is not available.' })
          return
        }
        const body = await this.readJsonBody(req)
        const instruction = typeof body.instruction === 'string' ? body.instruction.trim() : ''
        if (!instruction) {
          this.sendJson(res, 400, { ok: false, error: 'instruction is required.' })
          return
        }
        const skipSelfVerify = body.skipSelfVerify === true
        const selectedModel = parseModelSelection(body.model)

        const appDir = this.registry.getAppDir(appId)
        const mode: UserMode = manifest.mode ?? this.registry.getMode() ?? 'ordinary'
        const desiredPreset = presetIdForMode(mode)
        const presetsSvc = getHostService<{ has?: (id: string) => boolean; get?: (id: string) => unknown }>(
          this.ctx,
          'agentPresets',
        )
        const presetId =
          presetsSvc &&
          ((typeof presetsSvc.has === 'function' && !presetsSvc.has(desiredPreset)) ||
            (typeof presetsSvc.get === 'function' && !presetsSvc.get(desiredPreset)))
            ? 'ptc'
            : desiredPreset

        const created = await controller.create({ cwd: appDir, agentPreset: presetId })
        const sessionId = created.sessionId ?? created.id
        if (!sessionId) {
          this.sendJson(res, 500, { ok: false, error: 'Failed to create iteration session.' })
          return
        }

        if (selectedModel && typeof controller.selectModel === 'function') {
          try {
            await controller.selectModel({
              sessionId,
              provider: selectedModel.provider,
              model: selectedModel.model,
              ...(selectedModel.reasoningEffort ? { reasoningEffort: selectedModel.reasoningEffort } : {}),
            })
          } catch {
            // Non-fatal: continue with default model
          }
        }

        const iterTitle = instruction.split(/\r?\n/)[0].slice(0, 36)
        this.registry.tagSession(sessionId, appId, 'build', presetId, {
          title: iterTitle,
          initialPrompt: instruction,
        })
        if (typeof controller.rename === 'function') {
          void Promise.resolve(controller.rename({ sessionId, title: iterTitle })).catch(() => {})
        }

        // Validate optional annotation screenshot strictly inside appDir
        let safeImagePath: string | undefined
        if (typeof body.annotationImagePath === 'string' && body.annotationImagePath.trim()) {
          const absAppDir = resolve(appDir)
          const candidate = resolve(body.annotationImagePath.trim())
          if (
            (candidate === absAppDir || candidate.startsWith(absAppDir + '/')) &&
            existsSync(candidate)
          ) {
            safeImagePath = candidate
          }
        }

        const region =
          body.region && typeof body.region === 'object' && !Array.isArray(body.region)
            ? (body.region as Record<string, unknown>)
            : undefined
        const domHint = typeof body.domHint === 'string' ? body.domHint.trim().slice(0, 180) : undefined

        const promptText = buildIterateInitialPrompt({
          manifest,
          appDir,
          pluginRoot: this.registry.pluginRoot,
          instruction,
          skipSelfVerify,
          feedback: {
            annotationImagePath: safeImagePath,
            region: region
              ? {
                  x: typeof region.x === 'number' ? region.x : undefined,
                  y: typeof region.y === 'number' ? region.y : undefined,
                  w: typeof region.w === 'number' ? region.w : undefined,
                  h: typeof region.h === 'number' ? region.h : undefined,
                  viewportWidth: typeof region.viewportWidth === 'number' ? region.viewportWidth : undefined,
                  viewportHeight: typeof region.viewportHeight === 'number' ? region.viewportHeight : undefined,
                }
              : undefined,
            domHint,
            hasAnnotations: body.hasAnnotations === true || Boolean(safeImagePath),
          },
        })

        const textOnlyContent: Array<{ type: string; text?: string; [key: string]: unknown }> = [
          { type: 'text', text: promptText },
        ]
        const content: Array<{ type: string; text?: string; [key: string]: unknown }> = [
          ...textOnlyContent,
        ]
        if (safeImagePath) {
          try {
            const imgData = readFileSync(safeImagePath)
            if (imgData.length > 0 && imgData.length <= 6 * 1024 * 1024) {
              content.push({
                type: 'image',
                mediaType: 'image/png',
                data: imgData.toString('base64'),
                name: 'quick-edit-annotation.png',
              })
            }
          } catch {
            // Non-fatal: promptText still points to annotationImagePath on disk
          }
        }

        const wantsBuildPanel = body.openBuildPanel !== false
        if (wantsBuildPanel) {
          this.pendingBuildPanelSessions.set(sessionId, appId)
        }

        const promptSignal = new AbortController().signal
        let imageFallbackUsed = false
        try {
          await controller.prompt(
            {
              sessionId,
              requestId: randomUUID(),
              content,
              mode: 'queue',
            },
            promptSignal,
          )
        } catch (primaryErr) {
          if (content.length > 1) {
            // Current model may not accept image input modality (e.g. text-only model):
            // retry cleanly with text-only prompt which still carries the saved annotationImagePath & DOM/region hints.
            imageFallbackUsed = true
            try {
              await controller.prompt(
                {
                  sessionId,
                  requestId: randomUUID(),
                  content: textOnlyContent,
                  mode: 'queue',
                },
                promptSignal,
              )
            } catch (fallbackErr) {
              this.pendingBuildPanelSessions.delete(sessionId)
              const msg = fallbackErr instanceof Error ? fallbackErr.message : String(fallbackErr)
              this.sendJson(res, 500, { ok: false, error: msg })
              return
            }
          } else {
            this.pendingBuildPanelSessions.delete(sessionId)
            const msg = primaryErr instanceof Error ? primaryErr.message : String(primaryErr)
            this.sendJson(res, 500, { ok: false, error: msg })
            return
          }
        }

        const buildPanelOpened = wantsBuildPanel
          ? this.openOrFocusBuildPanel(appId, sessionId, manifest.name)
          : false
        if (!buildPanelOpened) {
          this.pendingBuildPanelSessions.delete(sessionId)
        }

        this.sendJson(res, 200, { ok: true, sessionId, presetId, buildPanelOpened, imageFallbackUsed })
        return
      }

      // POST /v1/app/iterate/stt (builder voice input inside standalone Swift build panel)
      if (method === 'POST' && pathname === '/v1/app/iterate/stt') {
        const speech = getHostService<DshSpeechController>(this.ctx, 'speechController')
        if (!speech) {
          this.sendJson(res, 503, { ok: false, error: 'DSH speechController (STT) is not available.' })
          return
        }
        const body = await this.readJsonBody(req)
        const audioBase64 =
          typeof body.audioBase64 === 'string'
            ? body.audioBase64
            : typeof body.wavBase64 === 'string'
              ? body.wavBase64
              : ''
        if (!audioBase64) {
          this.sendJson(res, 400, { ok: false, error: 'audioBase64 is required.' })
          return
        }
        const result = await speech.transcribe(
          {
            audioBase64,
            language: typeof body.language === 'string' ? body.language : undefined,
            provider: typeof body.provider === 'string' ? body.provider : undefined,
          },
          signal,
        )
        this.sendJson(res, 200, { ok: true, ...result })
        return
      }

      // GET /v1/app/iterate/:sessionId/visual?path=... (safe local HTML prototype read for build panel)
      const iterVisualMatch = /^\/v1\/app\/iterate\/([^/]+)\/visual$/.exec(pathname)
      if (method === 'GET' && iterVisualMatch) {
        const sessionId = decodeURIComponent(iterVisualMatch[1])
        if (!(await this.verifySessionBelongsToApp(appId, sessionId))) {
          this.sendJson(res, 403, { ok: false, error: `Session "${sessionId}" does not belong to app "${appId}".` })
          return
        }
        const visualPath = (url.searchParams.get('path') ?? '').trim()
        if (!visualPath) {
          this.sendJson(res, 400, { ok: false, error: 'path query parameter is required.' })
          return
        }
        try {
          const appDir = this.registry.getAppDir(appId)
          const loaded = readVisualHtmlFile({
            visualPath,
            sessionCwd: appDir,
            appDir,
            dataDir: this.registry.dataDir,
          })
          this.sendJson(res, 200, { ok: true, html: loaded.html, resolvedPath: loaded.resolvedPath })
        } catch (err) {
          this.sendJson(res, 400, {
            ok: false,
            error: err instanceof Error ? err.message : String(err),
          })
        }
        return
      }

      // POST /v1/app/iterate/:sessionId/answer-question (answer/cancel pending ask_user_question from build panel)
      const iterAnswerMatch = /^\/v1\/app\/iterate\/([^/]+)\/answer-question$/.exec(pathname)
      if (method === 'POST' && iterAnswerMatch) {
        const sessionId = decodeURIComponent(iterAnswerMatch[1])
        if (!(await this.verifySessionBelongsToApp(appId, sessionId))) {
          this.sendJson(res, 403, { ok: false, error: `Session "${sessionId}" does not belong to app "${appId}".` })
          return
        }
        const body = await this.readJsonBody(req)
        const liveEntry = this.pendingPanelQuestions.get(sessionId)
        if (liveEntry) {
          this.rememberedPanelQuestions.delete(sessionId)
          if (body.cancel === true) {
            liveEntry.cancel()
            this.sendJson(res, 200, { ok: true, cancelled: true })
            return
          }
          const answers = Array.isArray(body.answers)
            ? (body.answers as Array<{ id: string; selected: string[]; custom?: string }>)
            : []
          liveEntry.answer({ answers })
          this.sendJson(res, 200, { ok: true, answered: true, channel: 'waterfall' })
          return
        }

        // Fallback: answer a timed-out `continued` question via Host userQuestions service
        const callId = typeof body.callId === 'string' ? body.callId.trim() : ''
        const answers = Array.isArray(body.answers)
          ? (body.answers as Array<{ id: string; selected: string[]; custom?: string }>)
          : []
        const userQuestionsSvc = getHostService<{
          answer?: (agent: unknown, callId: string, ans: { answers: unknown[] }) => boolean
        }>(this.ctx, 'userQuestions')
        const agentsSvc = getHostService<{ get?: (id: string) => unknown }>(this.ctx, 'agents')
        const agent = agentsSvc?.get?.(sessionId)
        if (userQuestionsSvc?.answer && agent && callId) {
          try {
            const accepted = userQuestionsSvc.answer(agent, callId, { answers })
            if (accepted) {
              this.rememberedPanelQuestions.delete(sessionId)
              this.sendJson(res, 200, { ok: true, answered: true, channel: 'rpc' })
              return
            }
          } catch (err) {
            this.sendJson(res, 400, {
              ok: false,
              error: err instanceof Error ? err.message : String(err),
            })
            return
          }
        }
        this.sendJson(res, 404, { ok: false, error: 'No pending question found for this session.' })
        return
      }

      // GET /v1/app/iterate/:sessionId/status (live full status for standalone Swift build panel & quick-edit)
      const iterStatusMatch = /^\/v1\/app\/iterate\/([^/]+)\/status$/.exec(pathname)
      if (method === 'GET' && iterStatusMatch) {
        const sessionId = decodeURIComponent(iterStatusMatch[1])
        if (!(await this.verifySessionBelongsToApp(appId, sessionId))) {
          this.sendJson(res, 403, { ok: false, error: `Session "${sessionId}" does not belong to app "${appId}".` })
          return
        }
        const controller = getHostService<DshSessionController>(this.ctx, 'sessionController')
        let running = false
        let lastError: string | undefined
        let pendingInput: Array<'approval' | 'question' | 'other'> = []
        let currentStep = ''
        let timeline: TimelineView | null = null
        let lastAssistantText = ''
        let messages: ExtractedSessionMessage[] = []
        let projectedPendingQuestion: { key: string; callId?: string; questions: unknown[] } | null = null

        if (controller) {
          try {
            const st = await controller.state({ sessionId }, signal)
            running = Boolean(st?.running ?? st?.busy ?? st?.active)
            if (typeof st?.lastError === 'string') lastError = st.lastError
            else if (typeof st?.error === 'string') lastError = st.error
            if (Array.isArray(st?.pendingInput)) {
              pendingInput = st.pendingInput.filter(
                (item): item is 'approval' | 'question' | 'other' =>
                  item === 'approval' || item === 'question' || item === 'other',
              )
            }
          } catch {
            // ignore
          }
          if (controller.projections) {
            try {
              const proj = await controller.projections({ sessionId }, signal)
              const projValues = (proj?.values as Record<string, unknown> | undefined) ?? (proj as Record<string, unknown>)
              const rawTl = (proj?.timeline ?? projValues?.timeline) as TimelineView | undefined
              if (rawTl && Array.isArray(rawTl.trees)) {
                timeline = rawTl
                for (const tree of rawTl.trees) {
                  const activeTask = tree.tasks?.find((t) => t.status === 'active')
                  if (activeTask?.title) {
                    currentStep = activeTask.note ? `${activeTask.title} · ${activeTask.note}` : activeTask.title
                    break
                  }
                }
              }
              const uqProj = projValues?.userQuestions as
                | { questions?: { active?: Array<{ callId?: string; questions?: unknown[]; state?: string }> }; active?: Array<{ callId?: string; questions?: unknown[]; state?: string }> }
                | undefined
              const activeList = uqProj?.questions?.active ?? uqProj?.active
              if (Array.isArray(activeList) && activeList.length > 0) {
                const latest = activeList[activeList.length - 1]
                if (latest && Array.isArray(latest.questions) && latest.questions.length > 0) {
                  projectedPendingQuestion = {
                    key: latest.callId || `proj-${sessionId}`,
                    callId: latest.callId,
                    questions: latest.questions,
                  }
                }
              }
            } catch {
              // optional
            }
          }
          const extracted = await readSessionMessages(controller, sessionId, signal, 60)
          messages = extracted.messages
          lastAssistantText = extracted.lastAssistantText
        }

        if (running && this.liveActivity) {
          messages = appendLiveStreamDraft(
            messages,
            this.liveActivity.getLiveStreamMessage(sessionId),
          )
        }

        const liveQuestion = this.pendingPanelQuestions.get(sessionId)
        const remembered = this.rememberedPanelQuestions.get(sessionId)
        const hydratedProjected = projectedPendingQuestion
          ? {
              ...projectedPendingQuestion,
              // Hydrate visualPath/visual stripped by userQuestions projection when available
              questions:
                remembered &&
                (!projectedPendingQuestion.callId ||
                  !remembered.callId ||
                  remembered.callId === projectedPendingQuestion.callId) &&
                remembered.questions.length === projectedPendingQuestion.questions.length
                  ? remembered.questions
                  : projectedPendingQuestion.questions,
            }
          : null
        const pendingQuestion = liveQuestion
          ? {
              key: liveQuestion.key,
              callId: liveQuestion.callId,
              questions: liveQuestion.questions,
              channel: 'waterfall' as const,
            }
          : hydratedProjected
            ? {
                ...hydratedProjected,
                channel: 'rpc' as const,
              }
            : pendingInput.includes('question') && remembered
              ? {
                  ...remembered,
                  channel: 'rpc' as const,
                }
              : null

        if (pendingQuestion && !pendingInput.includes('question')) {
          pendingInput = [...pendingInput, 'question']
        }

        const live = this.liveActivity
          ? this.liveActivity.snapshot(sessionId, { running, activeSubagents: 0, pendingInput })
          : undefined
        const tag = this.registry.getSessionTag(sessionId)
        const manifest = this.registry.readManifest(appId)
        const bundleInstalled = manifest
          ? existsSync(getBundlePath(manifest.name, manifest.id, this.registry.applicationsDir))
          : undefined

        this.sendJson(res, 200, {
          ok: true,
          sessionId,
          appId,
          appName: manifest?.name ?? appId,
          title: tag?.title,
          initialPrompt: tag?.initialPrompt,
          bundleInstalled,
          running,
          timeline,
          pendingInput,
          pendingQuestion,
          speechAvailable: Boolean(getHostService(this.ctx, 'speechController')),
          currentStep,
          lastAssistantText: lastAssistantText || undefined,
          messages,
          liveActivity: live,
          lastError,
        })
        return
      }

      // POST /v1/app/iterate/:sessionId/steer (follow-up message from standalone Swift build panel)
      const iterSteerMatch = /^\/v1\/app\/iterate\/([^/]+)\/steer$/.exec(pathname)
      if (method === 'POST' && iterSteerMatch) {
        const sessionId = decodeURIComponent(iterSteerMatch[1])
        if (!(await this.verifySessionBelongsToApp(appId, sessionId))) {
          this.sendJson(res, 403, { ok: false, error: `Session "${sessionId}" does not belong to app "${appId}".` })
          return
        }
        const controller = getHostService<DshSessionController>(this.ctx, 'sessionController')
        if (!controller) {
          this.sendJson(res, 503, { ok: false, error: 'DSH sessionController is not available.' })
          return
        }
        const body = await this.readJsonBody(req)
        const text = typeof body.text === 'string' ? body.text.trim() : ''
        if (!text) {
          this.sendJson(res, 400, { ok: false, error: 'text is required.' })
          return
        }
        const steerMode = body.mode === 'steer' ? 'steer' : 'queue'
        const promptSignal = new AbortController().signal
        void Promise.resolve(
          controller.prompt(
            {
              sessionId,
              requestId: randomUUID(),
              content: [{ type: 'text', text }],
              mode: steerMode,
            },
            promptSignal,
          ),
        ).catch(() => {})
        this.sendJson(res, 200, { ok: true, sessionId })
        return
      }

      // POST /v1/app/iterate/:sessionId/cancel (stop active build from standalone Swift build panel)
      const iterCancelMatch = /^\/v1\/app\/iterate\/([^/]+)\/cancel$/.exec(pathname)
      if (method === 'POST' && iterCancelMatch) {
        const sessionId = decodeURIComponent(iterCancelMatch[1])
        if (!(await this.verifySessionBelongsToApp(appId, sessionId))) {
          this.sendJson(res, 403, { ok: false, error: `Session "${sessionId}" does not belong to app "${appId}".` })
          return
        }
        const controller = getHostService<DshSessionController>(this.ctx, 'sessionController')
        if (controller) {
          await Promise.resolve(controller.cancel({ sessionId })).catch(() => {})
        }
        this.sendJson(res, 200, { ok: true, sessionId })
        return
      }

      /* -------- Agent Endpoints -------- */
      if (pathname === '/v1/agent/sessions' && method === 'POST') {
        if (!(await this.checkCapability(res, appId, 'agent', 'agent.createSession', 'Create agent session'))) {
          return
        }
        const controller = getHostService<DshSessionController>(this.ctx, 'sessionController')
        if (!controller) {
          this.sendJson(res, 503, { ok: false, error: 'DSH sessionController is not available.' })
          return
        }
        const body = await this.readJsonBody(req)
        const presetRaw = typeof body.preset === 'string' ? body.preset.trim() : 'ptc'
        const allowedPresets = new Set(['ptc', 'standard', 'minimal'])
        const preset = allowedPresets.has(presetRaw) ? presetRaw : 'ptc'
        const appDir = this.registry.getAppDir(appId)
        const scopeKey =
          typeof body.scopeKey === 'string' && body.scopeKey.trim()
            ? body.scopeKey.trim()
            : undefined
        const hidden = body.hidden !== false
        const pinned = typeof body.pinned === 'boolean' ? body.pinned : undefined
        const rawTitle = typeof body.title === 'string' ? cleanSessionTitle(body.title) : ''
        const title = rawTitle || undefined

        const created = await controller.create({
          cwd: appDir,
          agentPreset: preset,
          metadata: {
            dshAppCenter: true,
            appId,
            ...(scopeKey ? { scopeKey } : {}),
            hidden,
          },
        })
        const sessionId = created.sessionId ?? created.id
        if (!sessionId) {
          this.sendJson(res, 500, { ok: false, error: 'Failed to obtain sessionId from DSH' })
          return
        }

        // Apply explicit model selection, or auto-apply global effective primary/role App Model
        if (typeof controller.selectModel === 'function') {
          try {
            let targetModel = parseModelSelection(body.model)
            const explicitEffort =
              typeof body.reasoningEffort === 'string' && body.reasoningEffort.trim()
                ? body.reasoningEffort.trim()
                : undefined
            if (!targetModel) {
              const role: AppModelRole = body.role === 'auxiliary' ? 'auxiliary' : 'primary'
              const { state: appModelsState } = await resolveAppModelsState(this.ctx, this.registry)
              targetModel = appModelsState.effective[role] ?? undefined
            }
            if (targetModel && explicitEffort && !parseModelSelection(body.model)?.reasoningEffort) {
              targetModel = { ...targetModel, reasoningEffort: explicitEffort }
            }
            if (targetModel) {
              await controller.selectModel({
                sessionId,
                provider: targetModel.provider,
                model: targetModel.model,
                ...(targetModel.reasoningEffort ? { reasoningEffort: targetModel.reasoningEffort } : {}),
              })
            }
          } catch {
            // Non-fatal: fall back to session default model
          }
        }

        this.registry.tagSession(sessionId, appId, 'runtime', preset, {
          title,
          scopeKey,
          hidden,
          ...(pinned !== undefined ? { pinned } : {}),
        })
        if (hidden) {
          this.onHiddenSessionsChanged?.(this.registry.listHiddenSessionIds())
        }
        if (title && controller.rename) {
          try {
            await controller.rename({ sessionId, title })
          } catch {
            // Optional rename
          }
        }
        this.sendJson(res, 200, {
          ok: true,
          sessionId,
          cwd: appDir,
          preset,
          title,
          scopeKey,
          hidden,
          ...(pinned !== undefined ? { pinned } : {}),
        })
        return
      }

      if (pathname === '/v1/agent/sessions' && method === 'GET') {
        if (!(await this.checkCapability(res, appId, 'agent', 'agent.listSessions', 'List agent sessions'))) {
          return
        }
        const scopeKeyFilter = (url.searchParams.get('scopeKey') ?? '').trim()
        const qFilter = (url.searchParams.get('q') ?? '').trim().toLowerCase()
        const limitParam = url.searchParams.get('limit')
        const offsetParam = url.searchParams.get('offset')
        const sessions = await this.registry.listSessionsForApp(appId, this.ctx)
        let filteredRuntime = scopeKeyFilter
          ? sessions.runtime.filter((s) => s.scopeKey === scopeKeyFilter)
          : sessions.runtime
        if (qFilter) {
          filteredRuntime = filteredRuntime.filter((s) => {
            const haystack = [s.title, s.preview, s.scopeKey]
              .filter((v): v is string => typeof v === 'string' && v.length > 0)
              .join('\n')
              .toLowerCase()
            return haystack.includes(qFilter)
          })
        }
        const total = filteredRuntime.length
        const parsedOffset =
          offsetParam !== null && offsetParam !== '' ? Number(offsetParam) : 0
        const offset =
          Number.isFinite(parsedOffset) && parsedOffset > 0 ? Math.floor(parsedOffset) : 0
        const parsedLimit =
          limitParam !== null && limitParam !== '' ? Number(limitParam) : undefined
        const limit =
          parsedLimit !== undefined && Number.isFinite(parsedLimit) && parsedLimit >= 0
            ? Math.floor(parsedLimit)
            : undefined
        const pagedSessions =
          limit !== undefined
            ? filteredRuntime.slice(offset, offset + limit)
            : offset > 0
              ? filteredRuntime.slice(offset)
              : filteredRuntime
        const controller = getHostService<DshSessionController>(this.ctx, 'sessionController')
        const liveRunningById = new Map<string, boolean>()
        const enrichedSessions = await Promise.all(
          pagedSessions.map(async (session) => {
            if (typeof controller?.state !== 'function') {
              const running = Boolean(session.running)
              liveRunningById.set(session.id, running)
              return { ...session, running }
            }
            try {
              const st = await controller.state({ sessionId: session.id }, signal)
              const running = Boolean(st?.running ?? st?.busy ?? st?.active)
              liveRunningById.set(session.id, running)
              return { ...session, running }
            } catch {
              liveRunningById.set(session.id, false)
              return { ...session, running: false }
            }
          }),
        )
        const allSessions = {
          build: sessions.build,
          runtime: sessions.runtime.map((s) =>
            liveRunningById.has(s.id) ? { ...s, running: liveRunningById.get(s.id)! } : s,
          ),
        }
        this.sendJson(res, 200, {
          ok: true,
          sessions: enrichedSessions,
          total,
          all: allSessions,
        })
        return
      }

      // PATCH / DELETE /v1/agent/sessions/:sessionId
      const agentSessionDirectMatch = /^\/v1\/agent\/sessions\/([^/]+)$/.exec(pathname)
      if (agentSessionDirectMatch && (method === 'PATCH' || method === 'DELETE')) {
        const sessionId = decodeURIComponent(agentSessionDirectMatch[1])
        if (
          !(await this.checkCapability(
            res,
            appId,
            'agent',
            method === 'PATCH' ? 'agent.updateSession' : 'agent.deleteSession',
            method === 'PATCH' ? 'Update agent session' : 'Delete agent session',
          ))
        ) {
          return
        }
        if (!(await this.verifySessionBelongsToApp(appId, sessionId))) {
          this.sendJson(res, 403, { ok: false, error: `Session "${sessionId}" does not belong to app "${appId}".` })
          return
        }
        const controller = getHostService<DshSessionController>(this.ctx, 'sessionController')

        if (method === 'PATCH') {
          const body = await this.readJsonBody(req)
          const patch: {
            title?: string
            scopeKey?: string
            hidden?: boolean
            preview?: string
            pinned?: boolean
            messageCount?: number
          } = {}
          if (typeof body.title === 'string') patch.title = cleanSessionTitle(body.title)
          if (typeof body.scopeKey === 'string') patch.scopeKey = body.scopeKey.trim()
          if (typeof body.hidden === 'boolean') patch.hidden = body.hidden
          if (typeof body.preview === 'string') patch.preview = cleanSessionPreview(body.preview)
          if (typeof body.pinned === 'boolean') patch.pinned = body.pinned
          if (
            typeof body.messageCount === 'number' &&
            Number.isFinite(body.messageCount) &&
            body.messageCount >= 0
          ) {
            patch.messageCount = Math.floor(body.messageCount)
          }

          const updated = this.registry.updateSessionTag(sessionId, patch)
          if (patch.title && typeof controller?.rename === 'function') {
            try {
              await controller.rename({ sessionId, title: patch.title })
            } catch {
              // non-fatal
            }
          }
          this.sendJson(res, 200, { ok: true, sessionId, session: updated })
          return
        }

        // DELETE
        const prevTag = this.registry.getSessionTag(sessionId)
        this.registry.deleteSessionTag(sessionId)
        if (prevTag?.hidden !== false) {
          this.onHiddenSessionsChanged?.(this.registry.listHiddenSessionIds())
        }
        let hardDeleted = false
        if (controller) {
          try {
            if (typeof controller.delete === 'function') {
              await controller.delete({ sessionId })
              hardDeleted = true
            } else if (typeof controller.archive === 'function') {
              await controller.archive({ sessionId })
              hardDeleted = true
            }
          } catch {
            // non-fatal if underlying host does not support hard delete
          }
        }
        // DSH 0.4.0-rc.1 sessionController has no delete/archive; archive retired/ephemeral
        // sessions on workspaceRegistry so deleted sessions never leak into DSH's visible sidebar.
        if (!hardDeleted) {
          const workspaceRegistry = getHostService<DshWorkspaceRegistryService>(
            this.ctx,
            'workspaceRegistry',
          )
          if (typeof workspaceRegistry?.archiveSession === 'function') {
            try {
              await workspaceRegistry.archiveSession(sessionId, { stopActivity: true })
            } catch {
              // non-fatal if already archived or unknown
            }
          }
        }
        this.sendJson(res, 200, { ok: true, sessionId, deleted: true })
        return
      }

      const agentSessionMatch = /^\/v1\/agent\/sessions\/([^/]+)\/(prompt|cancel|state|messages|wait)$/.exec(pathname)
      if (agentSessionMatch) {
        const sessionId = decodeURIComponent(agentSessionMatch[1])
        const action = agentSessionMatch[2]
        if (!(await this.checkCapability(res, appId, 'agent', `agent.${action}`, `Agent ${action}`))) {
          return
        }
        const controller = getHostService<DshSessionController>(this.ctx, 'sessionController')
        if (!controller) {
          this.sendJson(res, 503, { ok: false, error: 'DSH sessionController is not available.' })
          return
        }
        if (!(await this.verifySessionBelongsToApp(appId, sessionId))) {
          this.sendJson(res, 403, { ok: false, error: `Session "${sessionId}" does not belong to app "${appId}".` })
          return
        }

        const readSessionPage = async (opts?: {
          maxMessages?: number
          throughSeq?: number
          beforeSeq?: number
        }) => {
          const reqObj = {
            address: { kind: 'session' as const, sessionId },
            maxMessages: opts?.maxMessages,
            throughSeq: opts?.throughSeq,
            beforeSeq: opts?.beforeSeq,
          }
          if (typeof controller.page === 'function') {
            return await controller.page(reqObj, signal)
          }
          if (typeof controller.events === 'function') {
            return await controller.events(reqObj, signal)
          }
          return { cursor: 0, records: [], hasMore: false }
        }

        if (action === 'prompt' && method === 'POST') {
          const body = await this.readJsonBody(req, MAX_LLM_BODY_BYTES)
          let content: Array<{ type: string; text?: string; [key: string]: unknown }> = []
          if (Array.isArray(body.content)) {
            content = [...(body.content as Array<{ type: string; text?: string }>)]
          } else if (typeof body.text === 'string' && body.text.trim()) {
            content = [{ type: 'text', text: body.text }]
          } else if (typeof body.content === 'string' && body.content.trim()) {
            content = [{ type: 'text', text: body.content }]
          }
          if (Array.isArray(body.attachments)) {
            for (const att of body.attachments) {
              if (att && typeof att === 'object') {
                const rec = att as Record<string, unknown>
                content.push(
                  typeof rec.type === 'string'
                    ? (rec as { type: string; [key: string]: unknown })
                    : { type: 'file', ...rec },
                )
              }
            }
          }
          if (content.length === 0) {
            this.sendJson(res, 400, { ok: false, error: 'Prompt requires non-empty text, content, or attachments.' })
            return
          }
          try {
            content = await materializePromptContentParts(this.ctx, content)
          } catch (err) {
            this.sendJson(res, 400, {
              ok: false,
              error: err instanceof Error ? err.message : String(err),
            })
            return
          }
          const requestId =
            typeof body.requestId === 'string' && body.requestId.trim()
              ? body.requestId.trim()
              : randomUUID()
          const mode: 'queue' | 'steer' = body.mode === 'steer' ? 'steer' : 'queue'
          // Self-heal: DSH 0.4.0-rc.1 ArchivedSessionGate rejects every `agent/pre-step` on
          // archived sessions with `turn/end { reason: { kind: 'blocked' } }`. If a hidden app
          // runtime session was previously archived by an older client, unarchive it before prompt.
          const workspaceRegistry = getHostService<DshWorkspaceRegistryService>(
            this.ctx,
            'workspaceRegistry',
          )
          if (
            workspaceRegistry &&
            typeof workspaceRegistry.unarchiveSession === 'function' &&
            Array.isArray(workspaceRegistry.archivedSessionIds) &&
            workspaceRegistry.archivedSessionIds.includes(sessionId)
          ) {
            try {
              await workspaceRegistry.unarchiveSession(sessionId)
            } catch {
              // non-fatal best-effort unarchive
            }
          }
          const result = await controller.prompt(
            {
              sessionId,
              requestId,
              content,
              mode,
            },
            signal,
          )
          const previewText = cleanSessionPreview(extractTextFromContent(content), 120)
          const prevTag = this.registry.getSessionTag(sessionId)
          const nextMessageCount = (prevTag?.messageCount ?? 0) + 1
          this.registry.updateSessionTag(sessionId, {
            ...(previewText ? { preview: previewText } : {}),
            messageCount: nextMessageCount,
          })
          this.sendJson(res, 200, { ok: true, sessionId, requestId, mode, result })
          return
        }

        if (action === 'cancel' && method === 'POST') {
          await controller.cancel({ sessionId })
          this.sendJson(res, 200, { ok: true, sessionId, cancelled: true })
          return
        }

        if (action === 'state' && method === 'GET') {
          const state = await controller.state({ sessionId }, signal)
          let projections: Record<string, unknown> | undefined
          if (controller.projections) {
            try {
              projections = await controller.projections({ sessionId }, signal)
            } catch {
              // optional
            }
          }
          let lastAssistantText = ''
          try {
            const page = await readSessionPage({ maxMessages: 20 })
            lastAssistantText = extractMessagesFromRecords(page.records).lastAssistantText
          } catch {
            // non-fatal enrichment
          }
          this.sendJson(res, 200, { ok: true, sessionId, state, projections, lastAssistantText })
          return
        }

        if (action === 'messages' && method === 'GET') {
          const maxMessagesParam = url.searchParams.get('maxMessages')
          const throughSeqParam = url.searchParams.get('throughSeq')
          const beforeSeqParam = url.searchParams.get('beforeSeq')
          const cursorOnlyParam = (url.searchParams.get('cursorOnly') ?? '').trim().toLowerCase()
          const cursorOnly = cursorOnlyParam === '1' || cursorOnlyParam === 'true'
          const maxMessages = maxMessagesParam ? Number(maxMessagesParam) : 50
          const throughSeq = throughSeqParam ? Number(throughSeqParam) : undefined
          const beforeSeq = beforeSeqParam ? Number(beforeSeqParam) : undefined

          if (cursorOnly) {
            const page = await readSessionPage({
              maxMessages: 1,
              throughSeq: Number.isFinite(throughSeq) ? throughSeq : undefined,
              beforeSeq: Number.isFinite(beforeSeq) ? beforeSeq : undefined,
            })
            this.sendJson(res, 200, {
              ok: true,
              sessionId,
              cursor: page.cursor ?? 0,
              hasMore: Boolean(page.hasMore),
              messages: [],
              lastAssistantText: '',
            })
            return
          }

          const [page, projResult, stateResult] = await Promise.all([
            readSessionPage({
              maxMessages: Number.isFinite(maxMessages) && maxMessages > 0 ? maxMessages : 50,
              throughSeq: Number.isFinite(throughSeq) ? throughSeq : undefined,
              beforeSeq: Number.isFinite(beforeSeq) ? beforeSeq : undefined,
            }),
            typeof controller.projections === 'function'
              ? Promise.resolve(controller.projections({ sessionId }, signal)).catch(() => null)
              : Promise.resolve(null),
            typeof controller.state === 'function'
              ? Promise.resolve(controller.state({ sessionId }, signal)).catch(() => null)
              : Promise.resolve(null),
          ])
          const records = Array.isArray(page.records) ? page.records : []
          const { messages, lastAssistantText } = extractMessagesFromRecords(records)
          let timeline: TimelineView | null = null
          if (projResult && typeof projResult === 'object') {
            const proj = projResult as Record<string, unknown>
            const projValues = (proj.values as Record<string, unknown> | undefined) ?? proj
            const rawTl = (proj.timeline ?? projValues?.timeline) as TimelineView | undefined
            if (rawTl && Array.isArray(rawTl.trees)) {
              timeline = rawTl
            }
          }
          const st: Record<string, unknown> | null =
            stateResult && typeof stateResult === 'object'
              ? (stateResult as Record<string, unknown>)
              : null
          const running = Boolean(st?.running ?? st?.busy ?? st?.active)
          const tag = this.registry.getSessionTag(sessionId)
          this.sendJson(res, 200, {
            ok: true,
            sessionId,
            title: tag?.title ?? '',
            scopeKey: tag?.scopeKey,
            pinned: Boolean(tag?.pinned),
            ...(typeof tag?.messageCount === 'number' ? { messageCount: tag.messageCount } : {}),
            running,
            state: st ?? null,
            messages,
            lastAssistantText,
            timeline,
            cursor: page.cursor ?? 0,
            hasMore: Boolean(page.hasMore),
            records,
          })
          return
        }

        if (action === 'wait' && method === 'POST') {
          const body = await this.readJsonBody(req)
          const timeoutMs =
            typeof body.timeoutMs === 'number' && Number.isFinite(body.timeoutMs) && body.timeoutMs > 0
              ? body.timeoutMs
              : 120_000
          const afterSeq =
            typeof body.afterSeq === 'number' && Number.isFinite(body.afterSeq)
              ? body.afterSeq
              : undefined
          const maxMessages =
            typeof body.maxMessages === 'number' && Number.isFinite(body.maxMessages) && body.maxMessages > 0
              ? body.maxMessages
              : 50

          const inspectLastTurnEnd = (
            recs: unknown[],
          ): { kind?: string; error?: string } | null => {
            for (let i = recs.length - 1; i >= 0; i -= 1) {
              const unwrapped = unwrapSessionEvent(recs[i])
              if (!unwrapped) continue
              const evType = typeof unwrapped.type === 'string' ? unwrapped.type.toLowerCase() : ''
              if (
                evType === 'turn/end' ||
                evType === 'turn/ended' ||
                evType === 'turn/completed' ||
                evType === 'turn.end' ||
                evType === 'turn.completed' ||
                evType === 'turn/finished'
              ) {
                const data = (
                  unwrapped.data && typeof unwrapped.data === 'object' ? unwrapped.data : unwrapped
                ) as Record<string, unknown>
                const reasonObj =
                  data.reason && typeof data.reason === 'object'
                    ? (data.reason as Record<string, unknown>)
                    : null
                const kind =
                  typeof reasonObj?.kind === 'string'
                    ? reasonObj.kind
                    : typeof data.reason === 'string'
                      ? data.reason
                      : undefined
                const errObj =
                  reasonObj?.error && typeof reasonObj.error === 'object'
                    ? (reasonObj.error as Record<string, unknown>)
                    : null
                const errMsg =
                  typeof errObj?.message === 'string'
                    ? errObj.message
                    : typeof reasonObj?.message === 'string'
                      ? reasonObj.message
                      : undefined
                return { ...(kind ? { kind } : {}), ...(errMsg ? { error: errMsg } : {}) }
              }
            }
            return null
          }

          if (typeof controller.wait === 'function') {
            const waited = await controller.wait(
              { sessionId, timeoutMs, afterSeq, maxMessages },
              signal,
            )
            let records = Array.isArray(waited?.output?.records) ? waited.output.records : []
            let { messages, lastAssistantText } = extractMessagesFromRecords(records)
            const turnEnd = inspectLastTurnEnd(records)
            const turnFailed = turnEnd?.kind === 'blocked' || turnEnd?.kind === 'error'
            if (!lastAssistantText && !turnFailed) {
              try {
                const page = await readSessionPage({ maxMessages })
                const fallbackRecords = Array.isArray(page.records) ? page.records : []
                const fallback = extractMessagesFromRecords(fallbackRecords)
                if (fallback.lastAssistantText) {
                  lastAssistantText = fallback.lastAssistantText
                  if (messages.length === 0) {
                    messages = fallback.messages
                    records = fallbackRecords
                  }
                }
              } catch {
                // non-fatal
              }
            }
            const turnError =
              turnFailed && !lastAssistantText
                ? turnEnd?.error ||
                  (turnEnd?.kind === 'blocked'
                    ? '本轮请求被会话门禁拦截（blocked），请重试或新建对话。'
                    : '本轮对话执行失败，请重试。')
                : undefined
            this.sendJson(res, 200, {
              ok: true,
              sessionId,
              reason: waited?.reason ?? 'idle',
              ...(turnEnd?.kind ? { turnEndReason: turnEnd.kind } : {}),
              ...(turnEnd?.kind === 'blocked' ? { blocked: true } : {}),
              ...(turnError ? { error: turnError } : {}),
              state: waited?.state ?? null,
              replyText: lastAssistantText,
              messages,
              records,
            })
            return
          }

          // Fallback when controller.wait is unavailable: poll state until idle/timeout
          const deadline = Date.now() + timeoutMs
          let latestState: Record<string, unknown> = {}
          let reason = 'timeout'
          while (Date.now() < deadline && !signal.aborted) {
            latestState = await controller.state({ sessionId }, signal)
            const running = Boolean(latestState?.running ?? latestState?.busy ?? latestState?.active)
            if (!running) {
              reason = 'idle'
              break
            }
            await new Promise((r) => setTimeout(r, 200))
          }
          const page = await readSessionPage({ maxMessages })
          const records = Array.isArray(page.records) ? page.records : []
          const { messages, lastAssistantText } = extractMessagesFromRecords(records)
          this.sendJson(res, 200, {
            ok: true,
            sessionId,
            reason,
            state: latestState,
            replyText: lastAssistantText,
            messages,
            records,
          })
          return
        }
      }

      if (pathname === '/v1/agent/model-catalog' && method === 'GET') {
        const catalog = await resolveHostModelCatalog(this.ctx)
        this.sendJson(res, 200, { ok: true, catalog })
        return
      }

      const selectModelMatch = /^\/v1\/agent\/sessions\/([^/]+)\/select-model$/.exec(pathname)
      if (method === 'POST' && selectModelMatch) {
        const sessionId = decodeURIComponent(selectModelMatch[1])
        if (!(await this.verifySessionBelongsToApp(appId, sessionId))) {
          this.sendJson(res, 403, { ok: false, error: `Session "${sessionId}" does not belong to app "${appId}".` })
          return
        }
        const controller = getHostService<DshSessionController>(this.ctx, 'sessionController')
        const body = await this.readJsonBody(req)
        const selected = parseModelSelection(body)
        if (!selected) {
          this.sendJson(res, 400, { ok: false, error: 'provider and model are required.' })
          return
        }
        if (typeof controller?.selectModel !== 'function') {
          this.sendJson(res, 503, { ok: false, error: 'DSH sessionController.selectModel is not available.' })
          return
        }
        await controller.selectModel({
          sessionId,
          provider: selected.provider,
          model: selected.model,
          ...(selected.reasoningEffort ? { reasoningEffort: selected.reasoningEffort } : {}),
        })
        this.sendJson(res, 200, { ok: true, model: selected })
        return
      }

      if (pathname === '/v1/agent/models' && method === 'GET') {
        if (!(await this.checkCapability(res, appId, 'agent', 'agent.listModels', 'List available models'))) {
          return
        }
        const llm = getHostService<{ listModels?: () => unknown; models?: unknown }>(this.ctx, 'llm')
        let models: unknown = []
        if (llm?.listModels) {
          models = await llm.listModels()
        } else if (Array.isArray(llm?.models)) {
          models = llm.models
        }
        this.sendJson(res, 200, { ok: true, models })
        return
      }

      /* -------- Direct Stateless Zero-Session LLM Endpoints (`ctx.llm.stream`) -------- */
      if (pathname === '/v1/llm/models' && method === 'GET') {
        if (!(await this.checkCapability(res, appId, 'agent', 'llm.models', 'Read configured app models'))) {
          return
        }
        const { state: appModelsState, catalog } = await resolveAppModelsState(this.ctx, this.registry)
        this.sendJson(res, 200, {
          ok: true,
          configured: appModelsState.configured,
          effective: appModelsState.effective,
          catalog,
          llmQueue: this.llmQueue.getStats(),
        })
        return
      }

      if ((pathname === '/v1/llm/complete' || pathname === '/v1/llm/stream') && method === 'POST') {
        const isStream = pathname === '/v1/llm/stream'
        if (
          !(await this.checkCapability(
            res,
            appId,
            'agent',
            isStream ? 'llm.stream' : 'llm.complete',
            isStream ? 'Direct LLM streaming completion' : 'Direct LLM completion',
          ))
        ) {
          return
        }
        const llm = getHostService<DshHostContext['llm']>(this.ctx, 'llm')
        if (typeof llm?.stream !== 'function') {
          this.sendJson(res, 503, { ok: false, error: 'DSH direct llm.stream service is not available.' })
          return
        }
        const body = await this.readJsonBody(req, MAX_LLM_BODY_BYTES)
        const role: AppModelRole = body.role === 'auxiliary' ? 'auxiliary' : 'primary'
        const allowImageFallback = body.allowImageFallback === true
        const explicitModel = parseModelSelection(body.model)
        const explicitEffort =
          typeof body.reasoningEffort === 'string' && body.reasoningEffort.trim()
            ? body.reasoningEffort.trim()
            : undefined
        let resolvedModel = explicitModel
        if (!resolvedModel) {
          const { state: appModelsState } = await resolveAppModelsState(this.ctx, this.registry)
          resolvedModel = appModelsState.effective[role] ?? undefined
        }
        if (!resolvedModel) {
          this.sendJson(res, 503, {
            ok: false,
            error: 'No LLM model is configured or available in DSH.',
          })
          return
        }
        if (explicitEffort && !explicitModel?.reasoningEffort) {
          resolvedModel = { ...resolvedModel, reasoningEffort: explicitEffort }
        }

        const structuredSpec = resolveStructuredJsonSpec(body)
        let genOpts: ReturnType<typeof buildDirectLlmOptions>
        try {
          genOpts = buildDirectLlmOptions(body, resolvedModel, signal, structuredSpec)
        } catch (err) {
          this.sendJson(res, 400, {
            ok: false,
            error: err instanceof Error ? err.message : String(err),
          })
          return
        }

        // Acquire global direct-LLM concurrency slot (FIFO, abort-safe)
        let releaseSlot: () => void
        try {
          releaseSlot = await this.llmQueue.acquire(signal)
        } catch (err) {
          if (!res.writableEnded) {
            this.sendJson(res, 499, {
              ok: false,
              code: 'ABORTED',
              error: err instanceof Error ? err.message : 'Request aborted while queued',
            })
          }
          return
        }

        try {
          genOpts = await materializeLlmImageParts(this.ctx, genOpts)

          if (!isStream) {
            const runSingleAttempt = async (
              opts: ReturnType<typeof buildDirectLlmOptions>,
            ): Promise<
              | {
                  ok: true
                  text: string
                  reasoning: string
                  finishReason: string
                  usage?: Record<string, unknown>
                }
              | {
                  ok: false
                  aborted: boolean
                  code: string
                  message: string
                  status?: number
                }
            > => {
              let text = ''
              let reasoning = ''
              let finishReason = 'stop'
              let usage: Record<string, unknown> | undefined
              try {
                for await (const chunk of llm.stream!(opts)) {
                  if (!chunk || typeof chunk !== 'object') continue
                  if (chunk.type === 'text-delta' && typeof chunk.text === 'string') {
                    text += chunk.text
                  } else if (chunk.type === 'reasoning-delta' && typeof chunk.text === 'string') {
                    reasoning += chunk.text
                  } else if (chunk.type === 'usage' && chunk.usage) {
                    usage = chunk.usage as Record<string, unknown>
                  } else if (chunk.type === 'finish' && chunk.reason) {
                    finishReason = chunk.reason.kind || 'stop'
                    if (finishReason === 'error' || finishReason === 'aborted') {
                      return {
                        ok: false,
                        aborted: finishReason === 'aborted' || signal.aborted,
                        code: chunk.reason.failure?.code || (finishReason === 'aborted' ? 'ABORTED' : 'LLM_ERROR'),
                        message: chunk.reason.failure?.message || `LLM finished with ${finishReason}`,
                        status: chunk.reason.failure?.status,
                      }
                    }
                  }
                }
              } catch (err) {
                const rec = err as { code?: string; status?: number; message?: string }
                return {
                  ok: false,
                  aborted: signal.aborted || rec?.code === 'ABORTED',
                  code: typeof rec?.code === 'string' ? rec.code : 'LLM_ERROR',
                  message: err instanceof Error ? err.message : String(err),
                  status: typeof rec?.status === 'number' ? rec.status : undefined,
                }
              }
              return { ok: true, text, reasoning, finishReason, usage }
            }

            let imageFallbackUsed = false
            let currentOpts: ReturnType<typeof buildDirectLlmOptions> = {
              ...genOpts,
              messages: [...genOpts.messages],
            }

            const runAttemptWithImageFallback = async () => {
              let attempt = await runSingleAttempt(currentOpts)
              if (
                !attempt.ok &&
                !attempt.aborted &&
                messagesHaveImages(currentOpts.messages) &&
                isImageUnsupportedError(attempt.message, attempt.code, attempt.status)
              ) {
                if (!allowImageFallback) {
                  return {
                    ...attempt,
                    code: 'IMAGE_UNSUPPORTED',
                  }
                }
                imageFallbackUsed = true
                currentOpts = stripImagesFromLlmOptions(currentOpts)
                attempt = await runSingleAttempt(currentOpts)
              }
              return attempt
            }

            if (!structuredSpec.requested) {
              const attempt = await runAttemptWithImageFallback()
              if (!attempt.ok) {
                const status = attempt.aborted
                  ? 499
                  : attempt.code === 'IMAGE_UNSUPPORTED'
                    ? 400
                    : 502
                this.sendJson(res, status, {
                  ok: false,
                  code: attempt.code,
                  error: attempt.message,
                })
                return
              }
              this.sendJson(res, 200, {
                ok: true,
                text: attempt.text,
                ...(imageFallbackUsed ? { imageFallbackUsed: true } : {}),
                ...(attempt.reasoning ? { reasoning: attempt.reasoning } : {}),
                finishReason: attempt.finishReason,
                ...(attempt.usage ? { usage: attempt.usage } : {}),
                model: resolvedModel,
              })
              return
            }

            // Structured JSON mode:
            // 1) Try native responseFormat first (with multimodal image parts preserved).
            // 2) If provider rejects image modality -> return IMAGE_UNSUPPORTED or fall back text-only if allowImageFallback=true.
            // 3) If provider rejects native responseFormat -> silently fall back to prompt-guided JSON.
            // 4) Validate JSON & auto-retry up to structuredSpec.maxRetries (default 3) with corrective turn.
            let jsonMode: 'native' | 'prompt-fallback' = currentOpts.responseFormat
              ? 'native'
              : 'prompt-fallback'
            let jsonRetries = 0
            let lastText = ''
            let lastParseError = 'Invalid JSON'

            while (true) {
              if (signal.aborted) {
                this.sendJson(res, 499, { ok: false, code: 'ABORTED', error: 'Request aborted.' })
                return
              }

              let attempt = await runAttemptWithImageFallback()
              if (
                !attempt.ok &&
                !attempt.aborted &&
                attempt.code !== 'IMAGE_UNSUPPORTED' &&
                jsonMode === 'native' &&
                currentOpts.responseFormat &&
                shouldSilentFallbackFromNativeJson(attempt.message, attempt.code, attempt.status)
              ) {
                // Silent fallback: strip native responseFormat & strengthen prompt-guided JSON instruction
                jsonMode = 'prompt-fallback'
                const { responseFormat: _stripped, ...restOpts } = currentOpts
                currentOpts = {
                  ...restOpts,
                  system: appendStrongJsonSystemPrompt(restOpts.system, structuredSpec.jsonSchema),
                }
                attempt = await runAttemptWithImageFallback()
              }

              if (!attempt.ok) {
                const status = attempt.aborted
                  ? 499
                  : attempt.code === 'IMAGE_UNSUPPORTED'
                    ? 400
                    : 502
                this.sendJson(res, status, {
                  ok: false,
                  code: attempt.code,
                  error: attempt.message,
                })
                return
              }

              lastText = attempt.text
              const parsed = parseStrictJsonOutput(attempt.text)
              if (parsed.ok) {
                this.sendJson(res, 200, {
                  ok: true,
                  text: parsed.normalizedText,
                  parsedJson: parsed.value,
                  jsonMode,
                  jsonRetries,
                  ...(imageFallbackUsed ? { imageFallbackUsed: true } : {}),
                  ...(attempt.reasoning ? { reasoning: attempt.reasoning } : {}),
                  finishReason: attempt.finishReason,
                  ...(attempt.usage ? { usage: attempt.usage } : {}),
                  model: resolvedModel,
                })
                return
              }

              lastParseError = parsed.error
              if (jsonRetries >= structuredSpec.maxRetries) {
                this.sendJson(res, 502, {
                  ok: false,
                  code: 'LLM_INVALID_JSON',
                  error: `Model output could not be parsed as valid JSON after ${jsonRetries} retries (${lastParseError}).`,
                  jsonRetries,
                  ...(imageFallbackUsed ? { imageFallbackUsed: true } : {}),
                  lastText,
                })
                return
              }

              jsonRetries += 1
              const maxEchoChars = 1200
              const rawAttemptText = attempt.text || '(empty response)'
              const compactAttemptText =
                rawAttemptText.length > maxEchoChars
                  ? `${rawAttemptText.slice(0, maxEchoChars)}…[truncated ${rawAttemptText.length - maxEchoChars} chars]`
                  : rawAttemptText
              currentOpts = {
                ...currentOpts,
                system: appendStrongJsonSystemPrompt(currentOpts.system, structuredSpec.jsonSchema),
                messages: [
                  ...currentOpts.messages,
                  {
                    role: 'assistant',
                    id: randomUUID(),
                    content: [{ type: 'text', text: compactAttemptText }],
                    source: {
                      kind: 'model',
                      provider: resolvedModel.provider,
                      model: resolvedModel.model,
                    },
                  },
                  {
                    role: 'user',
                    content: [
                      {
                        type: 'text',
                        text: `Your previous output could not be parsed as valid JSON (JSON.parse error: ${lastParseError}). Please output ONLY valid JSON with no markdown fences, no commentary, and no extra text. 仅输出合法 JSON，禁止 Markdown 代码块或任何解释文字。`,
                      },
                    ],
                  },
                ],
              }
            }
          }

          // SSE streaming path (`/v1/llm/stream`)
          this.setCorsHeaders(res)
          res.writeHead(200, {
            'Content-Type': 'text/event-stream; charset=utf-8',
            'Cache-Control': 'no-cache, no-transform',
            Connection: 'keep-alive',
          })
          const sendSse = (payload: Record<string, unknown>) => {
            if (!res.writableEnded) {
              res.write(`data: ${JSON.stringify(payload)}\n\n`)
            }
          }
          let text = ''
          let reasoning = ''
          let finishReason = 'stop'
          let usage: Record<string, unknown> | undefined
          let streamOpts = genOpts
          let imageFallbackUsed = false

          const runStreamPass = async (): Promise<
            | { ok: true }
            | { ok: false; code: string; message: string; status?: number; emittedAny: boolean }
          > => {
            let emittedAny = false
            try {
              for await (const chunk of llm.stream!(streamOpts)) {
                if (signal.aborted || res.writableEnded) break
                if (!chunk || typeof chunk !== 'object') continue
                if (chunk.type === 'text-delta' && typeof chunk.text === 'string') {
                  emittedAny = true
                  text += chunk.text
                  sendSse({ type: 'text-delta', text: chunk.text })
                } else if (chunk.type === 'reasoning-delta' && typeof chunk.text === 'string') {
                  emittedAny = true
                  reasoning += chunk.text
                  sendSse({ type: 'reasoning-delta', text: chunk.text })
                } else if (chunk.type === 'usage' && chunk.usage) {
                  usage = chunk.usage as Record<string, unknown>
                  sendSse({ type: 'usage', usage })
                } else if (chunk.type === 'finish' && chunk.reason) {
                  finishReason = chunk.reason.kind || 'stop'
                  if (finishReason === 'error' || finishReason === 'aborted') {
                    return {
                      ok: false,
                      code: chunk.reason.failure?.code || 'LLM_ERROR',
                      message: chunk.reason.failure?.message || `LLM finished with ${finishReason}`,
                      status: chunk.reason.failure?.status,
                      emittedAny,
                    }
                  }
                }
              }
              return { ok: true }
            } catch (err) {
              const rec = err as { code?: string; status?: number }
              return {
                ok: false,
                code: typeof rec?.code === 'string' ? rec.code : 'LLM_STREAM_ERROR',
                message: err instanceof Error ? err.message : String(err),
                status: typeof rec?.status === 'number' ? rec.status : undefined,
                emittedAny,
              }
            }
          }

          try {
            let pass = await runStreamPass()
            if (
              !pass.ok &&
              !pass.emittedAny &&
              !signal.aborted &&
              messagesHaveImages(streamOpts.messages) &&
              isImageUnsupportedError(pass.message, pass.code, pass.status)
            ) {
              if (!allowImageFallback) {
                sendSse({
                  type: 'error',
                  code: 'IMAGE_UNSUPPORTED',
                  error: pass.message,
                })
                res.end()
                return
              }
              imageFallbackUsed = true
              streamOpts = stripImagesFromLlmOptions(streamOpts)
              pass = await runStreamPass()
            }
            if (!pass.ok) {
              sendSse({
                type: 'error',
                code: pass.code,
                error: pass.message,
              })
              res.end()
              return
            }
            sendSse({
              type: 'done',
              text,
              ...(imageFallbackUsed ? { imageFallbackUsed: true } : {}),
              ...(reasoning ? { reasoning } : {}),
              finishReason,
              ...(usage ? { usage } : {}),
              model: resolvedModel,
            })
          } finally {
            if (!res.writableEnded) res.end()
          }
          return
        } finally {
          releaseSlot()
        }
      }

      /* -------- STT Endpoints -------- */
      if (pathname === '/v1/stt/catalog' && method === 'GET') {
        if (!(await this.checkCapability(res, appId, 'stt', 'stt.catalog', 'Read STT catalog'))) {
          return
        }
        const speech = getHostService<DshSpeechController>(this.ctx, 'speechController')
        if (!speech) {
          this.sendJson(res, 503, { ok: false, error: 'DSH speechController (STT) is not available.' })
          return
        }
        const catalog = await speech.catalog()
        this.sendJson(res, 200, { ok: true, catalog })
        return
      }

      if (pathname === '/v1/stt/transcribe' && method === 'POST') {
        if (!(await this.checkCapability(res, appId, 'stt', 'stt.transcribe', 'Transcribe audio'))) {
          return
        }
        const speech = getHostService<DshSpeechController>(this.ctx, 'speechController')
        if (!speech) {
          this.sendJson(res, 503, { ok: false, error: 'DSH speechController (STT) is not available.' })
          return
        }
        const body = await this.readJsonBody(req)
        const audioBase64 =
          typeof body.audioBase64 === 'string'
            ? body.audioBase64
            : typeof body.wavBase64 === 'string'
              ? body.wavBase64
              : ''
        if (!audioBase64) {
          this.sendJson(res, 400, { ok: false, error: 'audioBase64 (or wavBase64) is required.' })
          return
        }
        const result = await speech.transcribe(
          {
            audioBase64,
            language: typeof body.language === 'string' ? body.language : undefined,
            provider: typeof body.provider === 'string' ? body.provider : undefined,
          },
          signal,
        )
        this.sendJson(res, 200, { ok: true, ...result })
        return
      }

      /* -------- Helper-Backed Centralized Audio Capture (`/v1/stt/record/*`) -------- */
      if (pathname === '/v1/stt/record/start' && method === 'POST') {
        if (!(await this.checkCapability(res, appId, 'stt', 'stt.recordStart', 'Start Helper audio recording'))) {
          return
        }
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: 'DSH App Center Helper is unavailable.' })
          return
        }
        try {
          const started = await this.helperManager.micStart()
          this.sendJson(res, 200, started)
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) })
        }
        return
      }

      if (pathname === '/v1/stt/record/level' && method === 'GET') {
        if (!(await this.checkCapability(res, appId, 'stt', 'stt.recordLevel', 'Read Helper audio level'))) {
          return
        }
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: 'DSH App Center Helper is unavailable.' })
          return
        }
        try {
          const level = await this.helperManager.micLevel()
          this.sendJson(res, 200, level)
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) })
        }
        return
      }

      if (pathname === '/v1/stt/record/stop' && method === 'POST') {
        if (!(await this.checkCapability(res, appId, 'stt', 'stt.recordStop', 'Stop Helper audio recording'))) {
          return
        }
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: 'DSH App Center Helper is unavailable.' })
          return
        }
        const body = await this.readJsonBody(req)
        try {
          const stopped = await this.helperManager.micStop()
          const wantsTranscribe = body.transcribe === true
          if (wantsTranscribe && stopped.wavBase64) {
            const speech = getHostService<DshSpeechController>(this.ctx, 'speechController')
            if (!speech) {
              this.sendJson(res, 503, {
                ok: false,
                error: 'DSH speechController (STT) is not available.',
                wavBase64: stopped.wavBase64,
                durationMs: stopped.durationMs,
              })
              return
            }
            const tr = await speech.transcribe(
              {
                audioBase64: stopped.wavBase64,
                language: typeof body.language === 'string' ? body.language : undefined,
                provider: typeof body.provider === 'string' ? body.provider : undefined,
              },
              signal,
            )
            this.sendJson(res, 200, {
              ok: true,
              wavBase64: stopped.wavBase64,
              durationMs: stopped.durationMs,
              ...tr,
            })
            return
          }
          this.sendJson(res, 200, stopped)
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) })
        }
        return
      }

      if (pathname === '/v1/stt/record/cancel' && method === 'POST') {
        if (!(await this.checkCapability(res, appId, 'stt', 'stt.recordCancel', 'Cancel Helper audio recording'))) {
          return
        }
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: 'DSH App Center Helper is unavailable.' })
          return
        }
        try {
          const canceled = await this.helperManager.micCancel()
          this.sendJson(res, 200, canceled)
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) })
        }
        return
      }

      /* -------- Helper Continuous Auto-Listen (`/v1/stt/auto-listen/*`) -------- */
      if (pathname === '/v1/stt/auto-listen/start' && method === 'POST') {
        if (
          !(await this.checkCapability(
            res,
            appId,
            'stt',
            'stt.autoListenStart',
            'Start Helper continuous auto-listen',
          ))
        ) {
          return
        }
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: 'DSH App Center Helper is unavailable.' })
          return
        }
        const body = await this.readJsonBody(req)
        const transcribe = body.transcribe !== false
        const includeAudio = body.includeAudio === true
        const language =
          typeof body.language === 'string' && body.language.trim()
            ? body.language.trim()
            : undefined
        const provider =
          typeof body.provider === 'string' && body.provider.trim()
            ? body.provider.trim()
            : undefined
        this.autoListenOptions.set(appId, {
          transcribe,
          includeAudio,
          ...(language ? { language } : {}),
          ...(provider ? { provider } : {}),
        })

        const helperParams: Record<string, unknown> = { appId }
        for (const key of [
          'speechThreshold',
          'vadThreshold',
          'preRollMs',
          'silenceMs',
          'minSpeechMs',
          'maxUtteranceMs',
          'levelIntervalMs',
        ]) {
          if (typeof body[key] === 'number' && Number.isFinite(body[key])) {
            helperParams[key] = body[key]
          }
        }
        if (helperParams.speechThreshold === undefined && typeof helperParams.vadThreshold === 'number') {
          helperParams.speechThreshold = helperParams.vadThreshold
        }
        if (typeof body.bargeIn === 'boolean') {
          helperParams.bargeIn = body.bargeIn
        }

        try {
          const started = await this.helperManager.startAutoListen(
            helperParams as { appId: string; [key: string]: unknown },
          )
          this.sendJson(res, 200, { ok: true, ...started })
        } catch (err) {
          this.autoListenOptions.delete(appId)
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) })
        }
        return
      }

      if (pathname === '/v1/stt/auto-listen/pause' && method === 'POST') {
        if (
          !(await this.checkCapability(
            res,
            appId,
            'stt',
            'stt.autoListenPause',
            'Pause Helper continuous auto-listen',
          ))
        ) {
          return
        }
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: 'DSH App Center Helper is unavailable.' })
          return
        }
        try {
          const paused = await this.helperManager.pauseAutoListen()
          this.sendJson(res, 200, { ok: true, ...paused })
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) })
        }
        return
      }

      if (pathname === '/v1/stt/auto-listen/resume' && method === 'POST') {
        if (
          !(await this.checkCapability(
            res,
            appId,
            'stt',
            'stt.autoListenResume',
            'Resume Helper continuous auto-listen',
          ))
        ) {
          return
        }
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: 'DSH App Center Helper is unavailable.' })
          return
        }
        try {
          const resumed = await this.helperManager.resumeAutoListen()
          this.sendJson(res, 200, { ok: true, ...resumed })
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) })
        }
        return
      }

      if (pathname === '/v1/stt/auto-listen/stop' && method === 'POST') {
        if (
          !(await this.checkCapability(
            res,
            appId,
            'stt',
            'stt.autoListenStop',
            'Stop Helper continuous auto-listen',
          ))
        ) {
          return
        }
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: 'DSH App Center Helper is unavailable.' })
          return
        }
        this.autoListenOptions.delete(appId)
        try {
          const stopped = await this.helperManager.stopAutoListen()
          this.sendJson(res, 200, { ok: true, ...stopped })
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) })
        }
        return
      }

      /* -------- Multi-Track Audio Capture, Import/Decode & Range Streaming (`/v1/audio/*`) -------- */
      if (pathname === '/v1/audio/sources' && method === 'GET') {
        if (!(await this.checkCapability(res, appId, 'stt', 'audio.listSources', 'List audio capture sources'))) {
          return
        }
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: 'DSH App Center Helper is unavailable.' })
          return
        }
        try {
          const sources = await this.helperManager.audioListSources()
          this.sendJson(res, 200, sources)
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) })
        }
        return
      }

      if (pathname === '/v1/audio/capture/status' && method === 'GET') {
        if (!(await this.checkCapability(res, appId, 'stt', 'audio.captureStatus', 'Read audio capture status'))) {
          return
        }
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: 'DSH App Center Helper is unavailable.' })
          return
        }
        try {
          const st = await this.helperManager.audioCaptureStatus()
          const meta = this.audioCaptureOptions.get(appId)
          this.sendJson(res, 200, {
            ...st,
            ...(meta?.recordId ? { recordId: meta.recordId } : {}),
            ...(meta?.relWavPath ? { relAudioPath: meta.relWavPath } : {}),
          })
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) })
        }
        return
      }

      if (pathname === '/v1/audio/capture/start' && method === 'POST') {
        if (!(await this.checkCapability(res, appId, 'stt', 'audio.captureStart', 'Start multi-track audio capture'))) {
          return
        }
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: 'DSH App Center Helper is unavailable.' })
          return
        }
        const body = await this.readJsonBody(req)
        const source =
          body.source === 'mic' || body.source === 'system' || body.source === 'both'
            ? body.source
            : 'both'
        const rawRecordId =
          typeof body.recordId === 'string' && /^[a-zA-Z0-9._-]{1,80}$/.test(body.recordId.trim())
            ? body.recordId.trim()
            : `rec-${Date.now()}-${randomBytes(3).toString('hex')}`
        const appDir = this.registry.getAppDir(appId)
        const audioDir = resolve(appDir, 'data', 'audio')
        mkdirSync(audioDir, { recursive: true })
        const relWavPath = `data/audio/${rawRecordId}.wav`
        const outputWavPath = resolve(appDir, relWavPath)
        const targetPid =
          typeof body.targetPid === 'number' && Number.isFinite(body.targetPid) && body.targetPid > 0
            ? Math.floor(body.targetPid)
            : undefined
        const silenceMs =
          typeof body.silenceMs === 'number' && Number.isFinite(body.silenceMs)
            ? body.silenceMs
            : undefined
        const maxSegmentMs =
          typeof body.maxSegmentMs === 'number' && Number.isFinite(body.maxSegmentMs)
            ? body.maxSegmentMs
            : undefined
        const transcribe = body.transcribe !== false
        const language =
          typeof body.language === 'string' && body.language.trim() ? body.language.trim() : undefined
        const provider =
          typeof body.provider === 'string' && body.provider.trim() ? body.provider.trim() : undefined

        try {
          const started = await this.helperManager.audioCaptureStart({
            appId,
            source,
            outputWavPath,
            ...(targetPid ? { targetPid } : {}),
            ...(silenceMs ? { silenceMs } : {}),
            ...(maxSegmentMs ? { maxSegmentMs } : {}),
          })
          if (!started.ok || started.data.ok === false) {
            this.sendJson(res, started.status >= 400 ? started.status : 500, {
              ok: false,
              ...started.data,
            })
            return
          }
          const captureId =
            typeof started.data.captureId === 'string' ? started.data.captureId : randomUUID()
          this.audioCaptureOptions.set(appId, {
            captureId,
            recordId: rawRecordId,
            source,
            wavPath: outputWavPath,
            relWavPath,
            transcribe,
            ...(language ? { language } : {}),
            ...(provider ? { provider } : {}),
          })
          this.broadcastToApp(appId, {
            type: 'audio:capture',
            event: 'started',
            appId,
            captureId,
            recordId: rawRecordId,
            source,
            relAudioPath: relWavPath,
            audioPath: outputWavPath,
            ts: Date.now(),
          })
          this.sendJson(res, 200, {
            ok: true,
            ...started.data,
            captureId,
            recordId: rawRecordId,
            relAudioPath: relWavPath,
            audioPath: outputWavPath,
          })
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) })
        }
        return
      }

      if (pathname === '/v1/audio/capture/pause' && method === 'POST') {
        if (!(await this.checkCapability(res, appId, 'stt', 'audio.capturePause', 'Pause audio capture'))) {
          return
        }
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: 'DSH App Center Helper is unavailable.' })
          return
        }
        try {
          const paused = await this.helperManager.audioCapturePause()
          const meta = this.audioCaptureOptions.get(appId)
          this.broadcastToApp(appId, {
            type: 'audio:capture',
            event: 'paused',
            appId,
            ...(meta?.captureId ? { captureId: meta.captureId } : {}),
            ...(meta?.recordId ? { recordId: meta.recordId } : {}),
            ts: Date.now(),
          })
          this.sendJson(res, 200, { ok: true, ...paused })
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) })
        }
        return
      }

      if (pathname === '/v1/audio/capture/resume' && method === 'POST') {
        if (!(await this.checkCapability(res, appId, 'stt', 'audio.captureResume', 'Resume audio capture'))) {
          return
        }
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: 'DSH App Center Helper is unavailable.' })
          return
        }
        try {
          const resumed = await this.helperManager.audioCaptureResume()
          const meta = this.audioCaptureOptions.get(appId)
          this.broadcastToApp(appId, {
            type: 'audio:capture',
            event: 'resumed',
            appId,
            ...(meta?.captureId ? { captureId: meta.captureId } : {}),
            ...(meta?.recordId ? { recordId: meta.recordId } : {}),
            ts: Date.now(),
          })
          this.sendJson(res, 200, { ok: true, ...resumed })
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) })
        }
        return
      }

      if (pathname === '/v1/audio/capture/stop' && method === 'POST') {
        if (!(await this.checkCapability(res, appId, 'stt', 'audio.captureStop', 'Stop audio capture'))) {
          return
        }
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: 'DSH App Center Helper is unavailable.' })
          return
        }
        try {
          const meta = this.audioCaptureOptions.get(appId)
          const stopped = await this.helperManager.audioCaptureStop()
          const queueKey = `${appId}:${meta?.captureId || 'default'}`
          const pending = this.audioSegmentQueues.get(queueKey)
          if (pending) {
            await Promise.race([pending, new Promise((r) => setTimeout(r, 15_000))])
            this.audioSegmentQueues.delete(queueKey)
          }
          this.audioCaptureOptions.delete(appId)
          this.broadcastToApp(appId, {
            type: 'audio:capture',
            event: 'stopped',
            appId,
            ...(meta?.captureId ? { captureId: meta.captureId } : {}),
            ...(meta?.recordId ? { recordId: meta.recordId } : {}),
            ...(meta?.relWavPath ? { relAudioPath: meta.relWavPath } : {}),
            ...(meta?.wavPath ? { audioPath: meta.wavPath } : {}),
            durationMs: typeof stopped.durationMs === 'number' ? stopped.durationMs : 0,
            ts: Date.now(),
          })
          this.sendJson(res, 200, {
            ok: true,
            ...stopped,
            ...(meta?.recordId ? { recordId: meta.recordId } : {}),
            ...(meta?.relWavPath ? { relAudioPath: meta.relWavPath } : {}),
            ...(meta?.wavPath ? { audioPath: meta.wavPath } : {}),
          })
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) })
        }
        return
      }

      if (pathname === '/v1/audio/capture/cancel' && method === 'POST') {
        if (!(await this.checkCapability(res, appId, 'stt', 'audio.captureCancel', 'Cancel audio capture'))) {
          return
        }
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: 'DSH App Center Helper is unavailable.' })
          return
        }
        const meta = this.audioCaptureOptions.get(appId)
        this.audioCaptureOptions.delete(appId)
        try {
          const canceled = await this.helperManager.audioCaptureCancel()
          this.broadcastToApp(appId, {
            type: 'audio:capture',
            event: 'canceled',
            appId,
            ...(meta?.captureId ? { captureId: meta.captureId } : {}),
            ...(meta?.recordId ? { recordId: meta.recordId } : {}),
            ts: Date.now(),
          })
          this.sendJson(res, 200, { ...canceled, ok: canceled.ok !== false })
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) })
        }
        return
      }

      if (pathname === '/v1/audio/upload' && method === 'POST') {
        if (!(await this.checkCapability(res, appId, 'stt', 'audio.upload', 'Upload audio/video file'))) {
          return
        }
        const appDir = this.registry.getAppDir(appId)
        const audioDir = resolve(appDir, 'data', 'audio')
        mkdirSync(audioDir, { recursive: true })
        const rawFileName = basename((url.searchParams.get('fileName') ?? 'audio.bin').trim() || 'audio.bin')
        const rawExt = extname(rawFileName).toLowerCase()
        const safeExt = /^[.][a-z0-9]{1,8}$/.test(rawExt) ? rawExt : '.bin'
        const rawRecordId = (url.searchParams.get('recordId') ?? '').trim()
        const safeId =
          rawRecordId && /^[a-zA-Z0-9._-]{1,80}$/.test(rawRecordId)
            ? rawRecordId
            : `imp-${Date.now()}-${randomBytes(3).toString('hex')}`
        const relAudioPath = `data/audio/${safeId}${safeExt}`
        const absAudioPath = resolve(appDir, relAudioPath)

        try {
          const byteLength = await new Promise<number>((resolveWrite, rejectWrite) => {
            const ws = createWriteStream(absAudioPath)
            let total = 0
            let failed = false
            const fail = (err: Error) => {
              if (failed) return
              failed = true
              ws.destroy()
              try {
                rmSync(absAudioPath, { force: true })
              } catch {
                // ignore
              }
              rejectWrite(err)
            }
            req.on('data', (chunk: Buffer) => {
              total += chunk.byteLength
              if (total > MAX_AUDIO_UPLOAD_BYTES) {
                fail(new Error(`File exceeds maximum 512 MiB limit (${total} bytes).`))
                req.destroy()
                return
              }
              if (!ws.write(chunk)) {
                req.pause()
                ws.once('drain', () => req.resume())
              }
            })
            req.on('end', () => {
              if (failed) return
              ws.end()
            })
            req.on('error', (err) => fail(err instanceof Error ? err : new Error(String(err))))
            ws.on('error', (err) => fail(err instanceof Error ? err : new Error(String(err))))
            ws.on('finish', () => {
              if (!failed) resolveWrite(total)
            })
          })
          this.sendJson(res, 200, {
            ok: true,
            recordId: safeId,
            fileName: rawFileName,
            relAudioPath,
            audioPath: absAudioPath,
            byteLength,
          })
        } catch (err) {
          this.sendJson(res, 400, { ok: false, error: err instanceof Error ? err.message : String(err) })
        }
        return
      }

      if (pathname === '/v1/audio/import-transcribe' && method === 'POST') {
        if (!(await this.checkCapability(res, appId, 'stt', 'audio.importTranscribe', 'Import and transcribe audio/video'))) {
          return
        }
        const speech = getHostService<DshSpeechController>(this.ctx, 'speechController')
        if (!speech) {
          this.sendJson(res, 503, { ok: false, error: 'DSH speechController (STT) is not available.' })
          return
        }
        const body = await this.readJsonBody(req)
        const rawPath = typeof body.filePath === 'string' ? body.filePath.trim() : ''
        if (!rawPath) {
          this.sendJson(res, 400, { ok: false, error: 'filePath is required.' })
          return
        }
        const appDir = this.registry.getAppDir(appId)
        let sourceAbsPath: string
        try {
          sourceAbsPath = resolveAppSystemPath(appDir, rawPath)
        } catch (err) {
          this.sendJson(res, 403, { ok: false, error: err instanceof Error ? err.message : String(err) })
          return
        }
        if (!existsSync(sourceAbsPath) || !statSync(sourceAbsPath).isFile()) {
          this.sendJson(res, 404, { ok: false, error: `Audio/video file not found: ${sourceAbsPath}` })
          return
        }

        const audioDir = resolve(appDir, 'data', 'audio')
        const tempDir = resolve(appDir, 'data', '.tmp-audio')
        mkdirSync(audioDir, { recursive: true })
        mkdirSync(tempDir, { recursive: true })

        const rawRecordId =
          typeof body.recordId === 'string' && /^[a-zA-Z0-9._-]{1,80}$/.test(body.recordId.trim())
            ? body.recordId.trim()
            : `imp-${Date.now()}-${randomBytes(3).toString('hex')}`
        const jobId =
          typeof body.jobId === 'string' && body.jobId.trim() ? body.jobId.trim() : randomUUID()

        const ext = extname(sourceAbsPath).toLowerCase() || '.wav'
        let relAudioPath: string
        let storedAudioPath: string
        const realAudioDir = realpathSync(audioDir)
        const realSrc = realpathSync(sourceAbsPath)
        if (realSrc.startsWith(realAudioDir + sep)) {
          storedAudioPath = realSrc
          relAudioPath = relative(realpathSync(appDir), realSrc).split(sep).join('/')
        } else {
          relAudioPath = `data/audio/${rawRecordId}${ext}`
          storedAudioPath = resolve(appDir, relAudioPath)
          if (body.copyOriginal !== false) {
            copyFileSync(sourceAbsPath, storedAudioPath)
          } else {
            storedAudioPath = sourceAbsPath
          }
        }

        const language =
          typeof body.language === 'string' && body.language.trim() ? body.language.trim() : undefined
        const provider =
          typeof body.provider === 'string' && body.provider.trim() ? body.provider.trim() : undefined

        try {
          const result = await transcribeAudioFilePipeline({
            inputPath: storedAudioPath,
            tempDir,
            jobId,
            speech,
            helperManager: this.helperManager,
            ...(language ? { language } : {}),
            ...(provider ? { provider } : {}),
            signal,
            onProgress: (ev) => {
              this.broadcastToApp(appId, {
                type: 'audio:import',
                appId,
                recordId: rawRecordId,
                ...ev,
              })
            },
          })
          this.sendJson(res, 200, {
            ok: true,
            jobId,
            recordId: rawRecordId,
            relAudioPath,
            audioPath: storedAudioPath,
            fileName: basename(sourceAbsPath),
            ...result,
          })
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err)
          this.broadcastToApp(appId, {
            type: 'audio:import',
            appId,
            recordId: rawRecordId,
            jobId,
            phase: 'error',
            error: msg,
            ts: Date.now(),
          })
          this.sendJson(res, 500, { ok: false, error: msg })
        }
        return
      }

      if (pathname === '/v1/audio/stream' && (method === 'GET' || method === 'HEAD')) {
        const relPath = (url.searchParams.get('path') ?? '').trim()
        if (!relPath) {
          this.sendJson(res, 400, { ok: false, error: 'path query parameter is required.' })
          return
        }
        const appDir = this.registry.getAppDir(appId)
        const dataDir = resolve(appDir, 'data')
        const normalizedRel = relPath.replace(/^data[\\/]/, '')
        const jailed = resolveJailedFile(dataDir, normalizedRel)
        if (!jailed) {
          this.sendJson(res, 404, { ok: false, error: 'Audio file not found inside app data directory.' })
          return
        }
        serveAudioStreamWithRange(req, res, jailed, getMimeType(jailed), {
          'Access-Control-Allow-Origin': '*',
        })
        return
      }

      if (pathname === '/v1/helper/permissions/open' && method === 'POST') {
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: 'DSH App Center Helper is unavailable.' })
          return
        }
        const body = await this.readJsonBody(req)
        const perm =
          body.permission === 'microphone' ||
          body.permission === 'system-audio' ||
          body.permission === 'screen-recording' ||
          body.permission === 'accessibility'
            ? (body.permission as HelperPermissionKind)
            : null
        if (!perm) {
          this.sendJson(res, 400, {
            ok: false,
            error: 'permission must be microphone, system-audio, screen-recording, or accessibility.',
          })
          return
        }
        try {
          const opened = await this.helperManager.openPermissionSettings(perm)
          this.sendJson(res, 200, opened)
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) })
        }
        return
      }

      /* -------- Helper-Backed Floating Window Endpoints (`/v1/floating/*`) -------- */
      if (pathname === '/v1/floating/open' && method === 'POST') {
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: 'DSH App Center Helper is unavailable.' })
          return
        }
        const body = await this.readJsonBody(req)
        const windowId = this.sanitizeWindowId(body.windowId)
        const query =
          body.query && typeof body.query === 'object' && !Array.isArray(body.query)
            ? (body.query as Record<string, string | number | boolean | null | undefined>)
            : undefined
        try {
          const result = await this.openAppFloating(appId, {
            windowId,
            url: typeof body.url === 'string' ? body.url : undefined,
            entry: typeof body.entry === 'string' ? body.entry : undefined,
            query,
            title: typeof body.title === 'string' ? body.title : undefined,
            width: typeof body.width === 'number' ? body.width : undefined,
            height: typeof body.height === 'number' ? body.height : undefined,
            minWidth: typeof body.minWidth === 'number' ? body.minWidth : undefined,
            minHeight: typeof body.minHeight === 'number' ? body.minHeight : undefined,
            x: typeof body.x === 'number' ? body.x : undefined,
            y: typeof body.y === 'number' ? body.y : undefined,
            opacity: typeof body.opacity === 'number' ? body.opacity : undefined,
            mode:
              body.mode === 'capsule' || body.mode === 'panel' || body.mode === 'spotlight'
                ? body.mode
                : undefined,
            alwaysOnTop: typeof body.alwaysOnTop === 'boolean' ? body.alwaysOnTop : undefined,
            resizable: typeof body.resizable === 'boolean' ? body.resizable : undefined,
            movable: typeof body.movable === 'boolean' ? body.movable : undefined,
            focus: typeof body.focus === 'boolean' ? body.focus : undefined,
            hideOnBlur: typeof body.hideOnBlur === 'boolean' ? body.hideOnBlur : undefined,
            skipPreCapture: Boolean(windowId) || body.preCapture !== true,
          })
          this.sendJson(res, 200, result)
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err)
          const status = /Invalid floating entry|escapes app directory|Malformed floating entry/i.test(msg)
            ? 400
            : 503
          this.sendJson(res, status, { ok: false, error: msg })
        }
        return
      }

      if (pathname === '/v1/floating/toggle' && method === 'POST') {
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: 'DSH App Center Helper is unavailable.' })
          return
        }
        const body = await this.readJsonBody(req)
        const query =
          body.query && typeof body.query === 'object' && !Array.isArray(body.query)
            ? (body.query as Record<string, string | number | boolean | null | undefined>)
            : undefined
        try {
          const result = await this.toggleAppFloating(appId, {
            windowId: this.sanitizeWindowId(body.windowId),
            url: typeof body.url === 'string' ? body.url : undefined,
            entry: typeof body.entry === 'string' ? body.entry : undefined,
            query,
            title: typeof body.title === 'string' ? body.title : undefined,
            width: typeof body.width === 'number' ? body.width : undefined,
            height: typeof body.height === 'number' ? body.height : undefined,
            minWidth: typeof body.minWidth === 'number' ? body.minWidth : undefined,
            minHeight: typeof body.minHeight === 'number' ? body.minHeight : undefined,
            x: typeof body.x === 'number' ? body.x : undefined,
            y: typeof body.y === 'number' ? body.y : undefined,
            opacity: typeof body.opacity === 'number' ? body.opacity : undefined,
            mode:
              body.mode === 'capsule' || body.mode === 'panel' || body.mode === 'spotlight'
                ? body.mode
                : undefined,
            alwaysOnTop: typeof body.alwaysOnTop === 'boolean' ? body.alwaysOnTop : undefined,
            resizable: typeof body.resizable === 'boolean' ? body.resizable : undefined,
            movable: typeof body.movable === 'boolean' ? body.movable : undefined,
            focus: typeof body.focus === 'boolean' ? body.focus : undefined,
            hideOnBlur: typeof body.hideOnBlur === 'boolean' ? body.hideOnBlur : undefined,
          })
          this.sendJson(res, 200, result)
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err)
          const status = /Invalid floating entry|escapes app directory|Malformed floating entry/i.test(msg)
            ? 400
            : 503
          this.sendJson(res, status, { ok: false, error: msg })
        }
        return
      }

      if (pathname === '/v1/floating/resize' && method === 'POST') {
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: 'DSH App Center Helper is unavailable.' })
          return
        }
        const body = await this.readJsonBody(req)
        const width = Number(body.width)
        const height = Number(body.height)
        if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
          this.sendJson(res, 400, { ok: false, error: 'Valid positive width and height are required.' })
          return
        }
        const windowId = this.sanitizeWindowId(body.windowId)
        try {
          const result = await this.helperManager.floatingResize({
            appId,
            ...(windowId ? { windowId } : {}),
            width,
            height,
            ...(typeof body.x === 'number' && Number.isFinite(body.x) ? { x: body.x } : {}),
            ...(typeof body.y === 'number' && Number.isFinite(body.y) ? { y: body.y } : {}),
            animate: typeof body.animate === 'boolean' ? body.animate : true,
          })
          this.sendJson(res, 200, result)
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) })
        }
        return
      }

      if (pathname === '/v1/floating/close' && method === 'POST') {
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: 'DSH App Center Helper is unavailable.' })
          return
        }
        const body = await this.readJsonBody(req)
        try {
          const result = await this.closeAppFloating(appId, {
            windowId: this.sanitizeWindowId(body.windowId),
            closeAll: body.closeAll === true,
          })
          this.sendJson(res, 200, result)
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) })
        }
        return
      }

      if (pathname === '/v1/floating/hide' && method === 'POST') {
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: 'DSH App Center Helper is unavailable.' })
          return
        }
        const body = await this.readJsonBody(req)
        try {
          const result = await this.hideAppFloating(appId, {
            windowId: this.sanitizeWindowId(body.windowId),
          })
          this.sendJson(res, 200, result)
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) })
        }
        return
      }

      if (pathname === '/v1/floating/show' && method === 'POST') {
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: 'DSH App Center Helper is unavailable.' })
          return
        }
        const body = await this.readJsonBody(req)
        try {
          const result = await this.showAppFloating(appId, {
            windowId: this.sanitizeWindowId(body.windowId),
            x: typeof body.x === 'number' ? body.x : undefined,
            y: typeof body.y === 'number' ? body.y : undefined,
            width: typeof body.width === 'number' ? body.width : undefined,
            height: typeof body.height === 'number' ? body.height : undefined,
            minWidth: typeof body.minWidth === 'number' ? body.minWidth : undefined,
            minHeight: typeof body.minHeight === 'number' ? body.minHeight : undefined,
            opacity: typeof body.opacity === 'number' ? body.opacity : undefined,
            alwaysOnTop: typeof body.alwaysOnTop === 'boolean' ? body.alwaysOnTop : undefined,
            focus: typeof body.focus === 'boolean' ? body.focus : undefined,
          })
          this.sendJson(res, 200, result)
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) })
        }
        return
      }

      if (pathname === '/v1/floating/set-position' && method === 'POST') {
        if (!this.helperManager) {
          this.sendJson(res, 503, { ok: false, error: 'DSH App Center Helper is unavailable.' })
          return
        }
        const body = await this.readJsonBody(req)
        const x = Number(body.x)
        const y = Number(body.y)
        if (!Number.isFinite(x) || !Number.isFinite(y)) {
          this.sendJson(res, 400, { ok: false, error: 'Valid finite x and y are required.' })
          return
        }
        try {
          const result = await this.setAppFloatingPosition(appId, {
            windowId: this.sanitizeWindowId(body.windowId),
            x,
            y,
          })
          this.sendJson(res, 200, result)
        } catch (err) {
          this.sendJson(res, 503, { ok: false, error: err instanceof Error ? err.message : String(err) })
        }
        return
      }

      /* -------- TTS Endpoint -------- */
      if (pathname === '/v1/tts/synthesize' && method === 'POST') {
        if (!(await this.checkCapability(res, appId, 'tts', 'tts.synthesize', 'Synthesize speech'))) {
          return
        }
        const tts = getHostService<DshTextToSpeechService>(this.ctx, 'textToSpeech')
        if (!tts) {
          this.sendJson(res, 503, { ok: false, error: 'DSH textToSpeech (TTS) is not available.' })
          return
        }
        const body = await this.readJsonBody(req)
        const text = typeof body.text === 'string' ? body.text.trim() : ''
        if (!text) {
          this.sendJson(res, 400, { ok: false, error: 'text is required.' })
          return
        }
        const voice = typeof body.voice === 'string' ? body.voice : undefined
        const format = body.format === 'pcm' ? 'pcm' : 'wav'
        const spec = tts.resolve({ text, voice })
        const raw = await tts.synthesize(spec, signal)
        const { pcm, sampleRate } = await collectTtsBytes(raw)
        const outputBytes = format === 'pcm' ? pcm : wrapPcm16AsWav(pcm, sampleRate, 1)
        this.sendJson(res, 200, {
          ok: true,
          audioBase64: outputBytes.toString('base64'),
          mimeType: format === 'pcm' ? 'audio/pcm' : 'audio/wav',
          sampleRate,
          format,
        })
        return
      }

      /* -------- CUA Endpoints (High-Risk Tiered Approval) -------- */
      if (pathname === '/v1/cua/status' && method === 'GET') {
        const manifest = this.registry.readManifest(appId)
        const computerUse = getHostService<DshComputerUseService>(this.ctx, 'computerUse')
        const cuaAccess = getHostService<DshCuaAccessService>(this.ctx, 'cuaAccess')
        this.sendJson(res, 200, {
          ok: true,
          available: Boolean(cuaAccess || computerUse?.providerName),
          providerName: computerUse?.providerName ?? (cuaAccess ? 'cuaAccess' : null),
          enabledInManifest: Boolean(manifest?.capabilities?.cua),
          policy: manifest?.permissions?.cuaPolicy ?? 'ask',
        })
        return
      }

      if (pathname === '/v1/cua/run' && method === 'POST') {
        const body = await this.readJsonBody(req)
        const actionName =
          typeof body.action === 'string' && body.action.trim()
            ? body.action.trim()
            : 'cua_run_code'
        const codePreview =
          typeof body.code === 'string' ? body.code.trim().slice(0, 140) : actionName
        const summary = `Requesting macOS GUI automation (${actionName}): ${codePreview}`

        if (!(await this.checkCapability(res, appId, 'cua', actionName, summary, body))) {
          return
        }

        const cuaAccess = getHostService<DshCuaAccessService>(this.ctx, 'cuaAccess')
        const mcpManager = getHostService<DshMcpManagerService>(this.ctx, 'mcpManager')
        if (cuaAccess?.runCode && typeof body.code === 'string') {
          const result = await cuaAccess.runCode(body.code, body)
          this.sendJson(res, 200, { ok: true, result })
          return
        }
        if (cuaAccess?.run) {
          const result = await cuaAccess.run(body)
          this.sendJson(res, 200, { ok: true, result })
          return
        }
        if (mcpManager?.callTool) {
          const result = await mcpManager.callTool('cua', actionName, body)
          this.sendJson(res, 200, { ok: true, result })
          return
        }
        this.sendJson(res, 503, {
          ok: false,
          error: 'DSH CUA provider is not enabled or available in this Desktop session.',
        })
        return
      }

      /* -------- Schedule Endpoints -------- */
      if (pathname === '/v1/schedule/list' && method === 'GET') {
        if (!(await this.checkCapability(res, appId, 'schedule', 'schedule.list', 'List schedules'))) {
          return
        }
        const schedule = getHostService<DshScheduleService>(this.ctx, 'schedule')
        if (!schedule) {
          this.sendJson(res, 503, { ok: false, error: 'DSH schedule service is not available.' })
          return
        }
        const schedules = await schedule.list({})
        this.sendJson(res, 200, { ok: true, schedules })
        return
      }

      if (pathname === '/v1/schedule/create' && method === 'POST') {
        if (!(await this.checkCapability(res, appId, 'schedule', 'schedule.create', 'Create schedule'))) {
          return
        }
        const schedule = getHostService<DshScheduleService>(this.ctx, 'schedule')
        if (!schedule) {
          this.sendJson(res, 503, { ok: false, error: 'DSH schedule service is not available.' })
          return
        }
        const body = await this.readJsonBody(req)
        const result = await schedule.create(body, `app-center:${appId}`, signal)
        this.sendJson(res, 200, { ok: true, result })
        return
      }

      if (pathname === '/v1/schedule/update' && method === 'POST') {
        if (!(await this.checkCapability(res, appId, 'schedule', 'schedule.update', 'Update schedule'))) {
          return
        }
        const schedule = getHostService<DshScheduleService>(this.ctx, 'schedule')
        if (!schedule) {
          this.sendJson(res, 503, { ok: false, error: 'DSH schedule service is not available.' })
          return
        }
        const body = await this.readJsonBody(req)
        const id = typeof body.id === 'string' ? body.id.trim() : ''
        if (!id) {
          this.sendJson(res, 400, { ok: false, error: 'Schedule update requires id.' })
          return
        }
        let patch: Record<string, unknown>
        if (body.patch && typeof body.patch === 'object' && !Array.isArray(body.patch)) {
          patch = body.patch as Record<string, unknown>
        } else {
          const { id: _id, action: _action, ...rest } = body
          patch = rest
        }
        if (Object.keys(patch).length === 0) {
          this.sendJson(res, 400, { ok: false, error: 'Schedule update requires a non-empty patch.' })
          return
        }
        const result = await schedule.edit(
          { id, action: 'update', patch },
          `app-center:${appId}`,
          signal,
        )
        this.sendJson(res, 200, { ok: true, result })
        return
      }

      const scheduleIdMatch = /^\/v1\/schedule\/([^/]+)$/.exec(pathname)
      if (scheduleIdMatch && (method === 'DELETE' || method === 'PATCH')) {
        const id = decodeURIComponent(scheduleIdMatch[1])
        if (!(await this.checkCapability(res, appId, 'schedule', `schedule.${method.toLowerCase()}`, `Modify schedule ${id}`))) {
          return
        }
        const schedule = getHostService<DshScheduleService>(this.ctx, 'schedule')
        if (!schedule) {
          this.sendJson(res, 503, { ok: false, error: 'DSH schedule service is not available.' })
          return
        }
        let result: unknown
        if (method === 'DELETE') {
          result = await schedule.edit(
            { id, action: 'delete' },
            `app-center:${appId}`,
            signal,
          )
        } else {
          const body = await this.readJsonBody(req)
          const patch =
            body.patch && typeof body.patch === 'object' && !Array.isArray(body.patch)
              ? (body.patch as Record<string, unknown>)
              : (() => {
                  const { id: _id, action: _action, ...rest } = body
                  return rest
                })()
          if (Object.keys(patch).length === 0) {
            this.sendJson(res, 400, { ok: false, error: 'Schedule patch requires at least one field.' })
            return
          }
          result = await schedule.edit(
            { id, action: 'update', patch },
            `app-center:${appId}`,
            signal,
          )
        }
        this.sendJson(res, 200, { ok: true, id, result })
        return
      }

      /* -------- Skills & MCP Endpoints -------- */
      if (pathname === '/v1/skills/list' && method === 'GET') {
        if (!(await this.checkCapability(res, appId, 'skills', 'skills.list', 'List skills'))) {
          return
        }
        const skillSvc =
          getHostService<DshSkillService>(this.ctx, 'skill') ??
          getHostService<DshSkillService>(this.ctx, 'skills')
        const skills = skillSvc?.list
          ? await skillSvc.list()
          : skillSvc?.snapshot
            ? await skillSvc.snapshot()
            : []
        this.sendJson(res, 200, { ok: true, skills })
        return
      }

      if (pathname === '/v1/mcp/list' && method === 'GET') {
        if (!(await this.checkCapability(res, appId, 'mcp', 'mcp.list', 'List MCP servers'))) {
          return
        }
        const mcpManager = getHostService<DshMcpManagerService>(this.ctx, 'mcpManager')
        const servers = mcpManager?.list
          ? await mcpManager.list()
          : mcpManager?.listServers
            ? await mcpManager.listServers()
            : (mcpManager?.servers ?? [])
        this.sendJson(res, 200, { ok: true, servers })
        return
      }

      /* -------- System File / OS Endpoints (for Embedded iframe & CLI parity) -------- */
      if (pathname === '/v1/system/pick-file' && method === 'POST') {
        const body = await this.readJsonBody(req)
        const result = await systemPickFile({
          title: typeof body.title === 'string' ? body.title : undefined,
          multiple: body.multiple === true,
          directories: body.directories === true,
          canChooseDirectories: body.canChooseDirectories === true,
          files: typeof body.files === 'boolean' ? body.files : undefined,
          allowedExtensions: Array.isArray(body.allowedExtensions)
            ? body.allowedExtensions.map(String)
            : undefined,
          extensions: Array.isArray(body.extensions) ? body.extensions.map(String) : undefined,
          defaultDir: typeof body.defaultDir === 'string' ? body.defaultDir : undefined,
        })
        this.sendJson(res, 200, result)
        return
      }

      if (pathname === '/v1/system/save-file' && method === 'POST') {
        const body = await this.readJsonBody(req)
        const result = await systemSaveFile({
          title: typeof body.title === 'string' ? body.title : undefined,
          defaultName: typeof body.defaultName === 'string' ? body.defaultName : undefined,
          defaultDir: typeof body.defaultDir === 'string' ? body.defaultDir : undefined,
        })
        this.sendJson(res, 200, result)
        return
      }

      if (pathname === '/v1/system/read-file' && method === 'POST') {
        const body = await this.readJsonBody(req)
        const appDir = this.registry.getAppDir(appId)
        try {
          const result = systemReadFile(appDir, {
            path: typeof body.path === 'string' ? body.path : '',
            encoding: body.encoding === 'base64' ? 'base64' : 'utf8',
            maxBytes: typeof body.maxBytes === 'number' ? body.maxBytes : undefined,
          })
          this.sendJson(res, 200, result)
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err)
          const status = msg.includes('Access denied') ? 403 : msg.includes('not found') ? 404 : 400
          this.sendJson(res, status, { ok: false, error: msg })
        }
        return
      }

      if (pathname === '/v1/system/write-file' && method === 'POST') {
        const body = await this.readJsonBody(req, MAX_WRITE_BODY_BYTES)
        const appDir = this.registry.getAppDir(appId)
        try {
          const result = systemWriteFile(appDir, {
            path: typeof body.path === 'string' ? body.path : '',
            content: typeof body.content === 'string' ? body.content : '',
            encoding: body.encoding === 'base64' ? 'base64' : 'utf8',
          })
          this.sendJson(res, 200, result)
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err)
          const status = msg.includes('Access denied') ? 403 : 400
          this.sendJson(res, status, { ok: false, error: msg })
        }
        return
      }

      if (pathname === '/v1/system/list-dir' && method === 'POST') {
        const body = await this.readJsonBody(req)
        const appDir = this.registry.getAppDir(appId)
        try {
          const result = systemListDir(appDir, {
            path: typeof body.path === 'string' ? body.path : undefined,
            recursive: body.recursive === true,
            maxDepth: typeof body.maxDepth === 'number' ? body.maxDepth : undefined,
            includeHidden: body.includeHidden === true,
          })
          this.sendJson(res, 200, result)
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err)
          const status = msg.includes('Access denied') ? 403 : 400
          this.sendJson(res, status, { ok: false, error: msg })
        }
        return
      }

      if (pathname === '/v1/system/delete-file' && method === 'POST') {
        const body = await this.readJsonBody(req)
        const appDir = this.registry.getAppDir(appId)
        try {
          const result = systemDeleteFile(appDir, {
            path: typeof body.path === 'string' ? body.path : '',
            recursive: body.recursive === true,
          })
          this.sendJson(res, 200, result)
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err)
          const status =
            msg.includes('Access denied') || msg.includes('Refusing')
              ? 403
              : msg.includes('not found')
                ? 404
                : 400
          this.sendJson(res, status, { ok: false, error: msg })
        }
        return
      }

      if (pathname === '/v1/system/rename-file' && method === 'POST') {
        const body = await this.readJsonBody(req)
        const appDir = this.registry.getAppDir(appId)
        try {
          const result = systemRenameFile(appDir, {
            from: typeof body.from === 'string' ? body.from : '',
            to: typeof body.to === 'string' ? body.to : '',
            overwrite: body.overwrite === true,
          })
          this.sendJson(res, 200, result)
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err)
          const status =
            msg.includes('Access denied') || msg.includes('Refusing')
              ? 403
              : msg.includes('not found')
                ? 404
                : msg.includes('already exists')
                  ? 409
                  : 400
          this.sendJson(res, status, { ok: false, error: msg })
        }
        return
      }

      if (pathname === '/v1/system/mkdir' && method === 'POST') {
        const body = await this.readJsonBody(req)
        const appDir = this.registry.getAppDir(appId)
        try {
          const result = systemMkdir(appDir, {
            path: typeof body.path === 'string' ? body.path : '',
            recursive: body.recursive !== false,
          })
          this.sendJson(res, 200, result)
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err)
          const status = msg.includes('Access denied') ? 403 : 400
          this.sendJson(res, status, { ok: false, error: msg })
        }
        return
      }

      if (pathname === '/v1/system/reveal-in-finder' && method === 'POST') {
        const body = await this.readJsonBody(req)
        const appDir = this.registry.getAppDir(appId)
        try {
          const result = await systemRevealInFinder(
            appDir,
            typeof body.path === 'string' ? body.path : '',
          )
          this.sendJson(res, 200, result)
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err)
          const status = msg.includes('Access denied') ? 403 : msg.includes('not found') ? 404 : 400
          this.sendJson(res, status, { ok: false, error: msg })
        }
        return
      }

      if (pathname === '/v1/system/file' && (method === 'GET' || method === 'HEAD')) {
        const rawPath = (url.searchParams.get('path') ?? url.searchParams.get('file') ?? '').trim()
        const appDir = this.registry.getAppDir(appId)
        try {
          const resolved = resolveAppMediaFile(appDir, rawPath)
          const isPdf = resolved.mimeType === 'application/pdf'
          const csp = isPdf
            ? "default-src 'none'; object-src 'self'; frame-ancestors 'self' http://127.0.0.1:*"
            : "default-src 'none'; img-src 'self' data:; media-src 'self' data:; style-src 'unsafe-inline'; sandbox"
          const baseHeaders: Record<string, string | number> = {
            'Content-Type': resolved.mimeType,
            'Accept-Ranges': 'bytes',
            'Cache-Control': 'no-store',
            'X-Content-Type-Options': 'nosniff',
            'Content-Security-Policy': csp,
          }
          this.setCorsHeaders(res)

          const rangeHeader = typeof req.headers.range === 'string' ? req.headers.range : undefined
          const rangeParsed = parseByteRange(rangeHeader, resolved.size)

          if (rangeParsed.kind === 'unsatisfied') {
            res.writeHead(416, {
              ...baseHeaders,
              'Content-Range': `bytes */${resolved.size}`,
              'Content-Length': 0,
            })
            res.end()
            return
          }

          if (rangeParsed.kind === 'partial') {
            const chunkSize = rangeParsed.end - rangeParsed.start + 1
            res.writeHead(206, {
              ...baseHeaders,
              'Content-Range': `bytes ${rangeParsed.start}-${rangeParsed.end}/${resolved.size}`,
              'Content-Length': chunkSize,
            })
            if (method === 'HEAD') {
              res.end()
              return
            }
            const stream = createReadStream(resolved.path, {
              start: rangeParsed.start,
              end: rangeParsed.end,
            })
            stream.on('error', () => {
              if (!res.headersSent) {
                res.writeHead(500)
              }
              res.end()
            })
            stream.pipe(res)
            return
          }

          res.writeHead(200, {
            ...baseHeaders,
            'Content-Length': resolved.size,
          })
          if (method === 'HEAD') {
            res.end()
            return
          }
          const stream = createReadStream(resolved.path)
          stream.on('error', () => {
            if (!res.headersSent) {
              res.writeHead(500)
            }
            res.end()
          })
          stream.pipe(res)
        } catch (err) {
          if (err instanceof SystemFileResolveError) {
            this.sendJson(res, err.status, { ok: false, code: err.code, error: err.message })
          } else {
            const msg = err instanceof Error ? err.message : String(err)
            this.sendJson(res, 400, { ok: false, error: msg })
          }
        }
        return
      }

      if (pathname === '/v1/system/open-external' && method === 'POST') {
        const body = await this.readJsonBody(req)
        const appDir = this.registry.getAppDir(appId)
        try {
          const result = await systemOpenExternal(
            appDir,
            typeof body.url === 'string'
              ? body.url
              : typeof body.path === 'string'
                ? body.path
                : '',
          )
          this.sendJson(res, 200, result)
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err)
          const status = msg.includes('Access denied') ? 403 : 400
          this.sendJson(res, status, { ok: false, error: msg })
        }
        return
      }

      /* -------- Authenticated Network Proxy (CORS-free fetch, SSRF-protected) -------- */
      if (pathname === '/v1/net/fetch' && method === 'POST') {
        const body = await this.readJsonBody(req)
        const targetUrl = typeof body.url === 'string' ? body.url.trim() : ''
        if (!targetUrl) {
          this.sendJson(res, 400, { ok: false, error: 'url is required.' })
          return
        }
        try {
          const result = await netFetchProxy(
            {
              url: targetUrl,
              method: typeof body.method === 'string' ? body.method : 'GET',
              headers:
                body.headers && typeof body.headers === 'object' && !Array.isArray(body.headers)
                  ? (body.headers as Record<string, string>)
                  : undefined,
              body: typeof body.body === 'string' ? body.body : undefined,
              responseType: body.responseType === 'base64' ? 'base64' : 'text',
              timeoutMs: typeof body.timeoutMs === 'number' ? body.timeoutMs : undefined,
            },
            signal,
          )
          this.sendJson(res, 200, result)
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err)
          const status =
            msg.includes('Blocked') || msg.includes('Unsupported protocol') ? 403 : 502
          this.sendJson(res, status, { ok: false, error: msg })
        }
        return
      }

      this.sendJson(res, 404, { ok: false, error: `Route not found: ${method} ${pathname}` })
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err)
      this.sendJson(res, 500, { ok: false, error: message })
    } finally {
      res.removeListener('close', onClose)
    }
  }

  /* ---------------- WebSocket Upgrade & Streaming ---------------- */

  private handleUpgrade(req: IncomingMessage, socket: Duplex): void {
    const url = new URL(req.url ?? '/', `http://${this.host}:${this.boundPort || 1}`)
    if (url.pathname !== '/ws') {
      socket.write('HTTP/1.1 404 Not Found\r\nConnection: close\r\n\r\n')
      socket.destroy()
      return
    }

    const auth = this.authenticateRequest(req, url)
    if (!auth) {
      socket.write('HTTP/1.1 401 Unauthorized\r\nConnection: close\r\n\r\n')
      socket.destroy()
      return
    }

    const wsKey = req.headers['sec-websocket-key']
    if (typeof wsKey !== 'string' || !wsKey) {
      socket.write('HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n')
      socket.destroy()
      return
    }

    const accept = createHash('sha1')
      .update(wsKey + WS_MAGIC_GUID)
      .digest('base64')

    const tcpSocket = socket as unknown as { setNoDelay?: (noDelay?: boolean) => void }
    tcpSocket.setNoDelay?.(true)

    socket.write(
      [
        'HTTP/1.1 101 Switching Protocols',
        'Upgrade: websocket',
        'Connection: Upgrade',
        `Sec-WebSocket-Accept: ${accept}`,
        '',
        '',
      ].join('\r\n'),
    )

    const client = new WsClient(
      socket,
      auth.appId,
      (c, text) => {
        void this.handleWsMessage(c, text)
      },
      (c) => {
        this.wsClients.delete(c)
        if (!this.hasAppWsClient(c.appId)) {
          for (const [reqId, pending] of [...this.pendingUiCapabilities.entries()]) {
            if (pending.appId === c.appId) {
              pending.resolve({
                ok: false,
                error: `App "${c.appId}" WebSocket disconnected before completing capability call.`,
              })
              this.pendingUiCapabilities.delete(reqId)
            }
          }
        }
      },
    )
    this.wsClients.add(client)
    this.notifyAppWsWaiters(auth.appId)
    client.sendJson({ type: 'ready', appId: auth.appId })

    const initialSessionId = (url.searchParams.get('sessionId') ?? '').trim()
    if (initialSessionId) {
      void this.handleWsMessage(
        client,
        JSON.stringify({ type: 'subscribe', sessionId: initialSessionId }),
      )
    }
  }

  private async handleWsMessage(client: WsClient, rawText: string): Promise<void> {
    let msg: Record<string, unknown>
    try {
      msg = JSON.parse(rawText) as Record<string, unknown>
    } catch {
      client.sendJson({ type: 'error', error: 'Invalid JSON frame' })
      return
    }

    if (msg.type === 'ping') {
      client.sendJson({ type: 'pong', ts: Date.now() })
      return
    }

    if (msg.type === 'subscribe-live-sessions') {
      client.sendJson({ type: 'live-sessions:subscribed', ts: Date.now() })
      return
    }

    if (msg.type === 'unsubscribe-live-sessions') {
      client.sendJson({ type: 'live-sessions:unsubscribed', ts: Date.now() })
      return
    }

    if (msg.type === 'capability:register' && Array.isArray(msg.actions)) {
      client.registeredCapabilities.clear()
      for (const a of msg.actions) {
        if (typeof a === 'string' && a.trim()) {
          client.registeredCapabilities.add(a.trim())
        }
      }
      client.sendJson({
        type: 'capability:registered',
        actions: [...client.registeredCapabilities],
      })
      return
    }

    if (msg.type === 'capability:result' && typeof msg.requestId === 'string') {
      const pending = this.pendingUiCapabilities.get(msg.requestId)
      if (pending && pending.appId === client.appId) {
        pending.resolve({
          ok: msg.ok !== false && typeof msg.error !== 'string',
          ...('result' in msg ? { result: msg.result } : {}),
          ...(typeof msg.error === 'string' ? { error: msg.error } : {}),
        })
      }
      return
    }

    if (msg.type === 'unsubscribe' && typeof msg.sessionId === 'string') {
      client.removeSubscription(msg.sessionId)
      client.sendJson({ type: 'unsubscribed', sessionId: msg.sessionId })
      return
    }

    if (msg.type === 'subscribe' && typeof msg.sessionId === 'string') {
      const sessionId = msg.sessionId
      if (client.hasSubscription(sessionId)) {
        client.sendJson({ type: 'subscribed', sessionId })
        return
      }
      const verdict = await this.permissions.authorize({
        appId: client.appId,
        capability: 'agent',
        action: 'agent.subscribe',
        summary: `Subscribe to session ${sessionId}`,
      })
      if (!verdict.allowed) {
        client.sendJson({ type: 'error', sessionId, error: verdict.error })
        return
      }
      if (!(await this.verifySessionBelongsToApp(client.appId, sessionId))) {
        client.sendJson({
          type: 'error',
          sessionId,
          error: `Session "${sessionId}" does not belong to app "${client.appId}".`,
        })
        return
      }

      const controller = getHostService<DshSessionController>(this.ctx, 'sessionController')
      if (!controller) {
        client.sendJson({ type: 'error', sessionId, error: 'sessionController unavailable' })
        return
      }

      const ac = new AbortController()
      let timer: ReturnType<typeof setInterval> | null = null
      client.setSubscription(sessionId, () => {
        ac.abort()
        if (timer) clearInterval(timer)
      })

      client.sendJson({ type: 'subscribed', sessionId })

      // Push initial state snapshot
      let lastSerialized = ''
      const pushState = async () => {
        if (ac.signal.aborted) return
        try {
          const state = await controller.state({ sessionId }, ac.signal)
          const serialized = JSON.stringify(state)
          if (serialized !== lastSerialized) {
            lastSerialized = serialized
            client.sendJson({ type: 'state', sessionId, state })
          }
        } catch {
          // ignore transient state poll errors
        }
      }

      const startPollingFallback = () => {
        if (ac.signal.aborted || timer !== null) return
        timer = setInterval(() => {
          void pushState()
        }, this.wsPollIntervalMs)
        if (typeof timer.unref === 'function') timer.unref()
      }

      let livePendingContextInjections: ContextInjectionRecord[] = []
      let liveTurnStartTsMs: number | undefined
      let liveHasExplicitTurnStart = false
      let liveStepStartTsMs: number | undefined
      let liveInjectionCounter = 0

      const emitSessionEvent = (ev: unknown) => {
        const unwrapped = unwrapSessionEvent(ev)
        if (!unwrapped) {
          client.sendJson({ type: 'event', sessionId, event: ev })
          return
        }
        const evType = typeof unwrapped.type === 'string' ? unwrapped.type : ''
        const data = (
          unwrapped.data && typeof unwrapped.data === 'object' ? unwrapped.data : unwrapped
        ) as Record<string, unknown>
        const evTsMs = parseEventTimestampMs(unwrapped, data)

        let turnDurationMs: number | undefined
        if (
          evType === 'turn/end' ||
          evType === 'turn/ended' ||
          evType === 'turn/completed' ||
          evType === 'turn.end' ||
          evType === 'turn.completed' ||
          evType === 'turn/finished'
        ) {
          turnDurationMs =
            parseNonNegativeDurationMs(
              data.turnDurationMs,
              data.durationMs,
              data.duration_ms,
              data.elapsedMs,
              unwrapped.turnDurationMs,
              unwrapped.durationMs,
              unwrapped.duration_ms,
              unwrapped.elapsedMs,
            ) ??
            (liveTurnStartTsMs !== undefined && evTsMs !== undefined && evTsMs >= liveTurnStartTsMs
              ? Math.round(evTsMs - liveTurnStartTsMs)
              : undefined)
          liveHasExplicitTurnStart = false
          liveStepStartTsMs = undefined
        }

        client.sendJson({
          type: 'event',
          sessionId,
          event: ev,
          ...(turnDurationMs !== undefined ? { turnDurationMs } : {}),
        })

        const seqTag =
          typeof unwrapped.seq === 'number' ? String(unwrapped.seq) : String(++liveInjectionCounter)
        const injections = extractContextInjectionsFromEvent(unwrapped, `ctx-${seqTag}`)
        if (injections.length > 0) {
          livePendingContextInjections.push(...injections)
        }

        if (
          evType === 'turn/start' ||
          evType === 'turn/started' ||
          evType === 'turn.start' ||
          evType === 'turn.started'
        ) {
          if (evTsMs !== undefined) {
            liveTurnStartTsMs = evTsMs
            liveHasExplicitTurnStart = true
            liveStepStartTsMs = undefined
          }
          return
        }

        if (
          evType === 'step/start' ||
          evType === 'step/started' ||
          evType === 'step.start' ||
          evType === 'step.started'
        ) {
          if (evTsMs !== undefined) {
            liveStepStartTsMs = evTsMs
          }
          return
        }

        if (
          evType === 'step/end' ||
          evType === 'step/ended' ||
          evType === 'step/completed' ||
          evType === 'step.end'
        ) {
          liveStepStartTsMs = undefined
          return
        }

        if (evType === 'user/message') {
          const toolResults = extractToolResultsFromEvent(unwrapped)
          if (toolResults.length === 0 && evTsMs !== undefined && !liveHasExplicitTurnStart) {
            liveTurnStartTsMs = evTsMs
          }
          return
        }

        if (evType === 'assistant/message') {
          const extracted = extractMessageFromEvent(unwrapped)
          if (extracted) {
            const contextInjections =
              livePendingContextInjections.length > 0 ? livePendingContextInjections : undefined
            livePendingContextInjections = []
            const reasoningDurationMs = extracted.reasoning
              ? parseNonNegativeDurationMs(
                  data.reasoningDurationMs,
                  unwrapped.reasoningDurationMs,
                ) ??
                (liveStepStartTsMs !== undefined &&
                evTsMs !== undefined &&
                evTsMs >= liveStepStartTsMs
                  ? Math.round(evTsMs - liveStepStartTsMs)
                  : undefined)
              : undefined
            liveStepStartTsMs = undefined
            const durationMs =
              liveTurnStartTsMs !== undefined && evTsMs !== undefined && evTsMs >= liveTurnStartTsMs
                ? Math.round(evTsMs - liveTurnStartTsMs)
                : undefined
            client.sendJson({
              type: 'message',
              sessionId,
              role: 'assistant',
              text: extracted.text,
              ...(extracted.reasoning ? { reasoning: extracted.reasoning } : {}),
              ...(reasoningDurationMs !== undefined ? { reasoningDurationMs } : {}),
              ...(extracted.tools ? { tools: extracted.tools } : {}),
              ...(contextInjections ? { contextInjections } : {}),
              ...(durationMs !== undefined ? { durationMs } : {}),
              event: unwrapped,
            })
          }
        }
      }

      // Attach live stream listener BEFORE awaiting initial state so fast first-turn deltas are never missed
      // Primary path (DSH 0.4.0-rc.1): controller.follow with address + assistantStream
      if (typeof controller.follow === 'function') {
        void (async () => {
          try {
            for await (const frame of controller.follow!(
              {
                address: { kind: 'session', sessionId },
                assistantStream: true,
              },
              ac.signal,
            )) {
              if (ac.signal.aborted) break
              if (!frame || typeof frame !== 'object') continue
              const fType = frame.type
              if (fType === 'snapshot') {
                const records = Array.isArray(frame.records) ? frame.records : []
                const { messages, lastAssistantText } = extractMessagesFromRecords(records)
                client.sendJson({
                  type: 'snapshot',
                  sessionId,
                  cursor: frame.cursor ?? 0,
                  records,
                  projections: frame.projections,
                  state: frame.state,
                  ...(frame.assistantStream !== undefined
                    ? { assistantStream: frame.assistantStream }
                    : {}),
                  messages,
                  lastAssistantText,
                })
              } else if (fType === 'assistant-stream') {
                const inner = (frame.frame && typeof frame.frame === 'object'
                  ? frame.frame
                  : frame) as Record<string, unknown>
                const chunk = inner.chunk ?? frame.chunk
                const { text, reasoning, kind } = classifyStreamChunk(chunk)
                client.sendJson({
                  type: 'delta',
                  sessionId,
                  frame: inner,
                  chunk,
                  text,
                  ...(reasoning ? { reasoning } : {}),
                  ...(kind ? { kind } : {}),
                })
              } else if (fType === 'event') {
                emitSessionEvent(frame.event ?? frame)
              } else {
                client.sendJson({ type: 'event', sessionId, event: frame })
              }
            }
          } catch {
            // Stream ended or failed; fall back to state polling if still subscribed
          } finally {
            if (!ac.signal.aborted) {
              startPollingFallback()
            }
          }
        })()
        void pushState()
      } else {
        await pushState()
        let attachedStream = false
        if (typeof controller.observeEvent === 'function') {
          attachedStream = true
          void (async () => {
            try {
              for await (const item of controller.observeEvent!(
                { address: { kind: 'session', sessionId } },
                ac.signal,
              )) {
                if (ac.signal.aborted) break
                if (item && typeof item === 'object' && item.type === 'ready') continue
                if (item && typeof item === 'object' && item.type === 'event' && 'event' in item) {
                  emitSessionEvent(item.event)
                } else {
                  emitSessionEvent(item)
                }
              }
            } catch {
              // Stream ended or aborted
            } finally {
              if (!ac.signal.aborted) {
                startPollingFallback()
              }
            }
          })()
        }
        if (typeof controller.observeState === 'function') {
          attachedStream = true
          void (async () => {
            try {
              for await (const state of controller.observeState!({ sessionId }, ac.signal)) {
                if (ac.signal.aborted) break
                const serialized = JSON.stringify(state)
                if (serialized !== lastSerialized) {
                  lastSerialized = serialized
                  client.sendJson({ type: 'state', sessionId, state })
                }
              }
            } catch {
              // Stream ended or aborted
            } finally {
              if (!ac.signal.aborted) {
                startPollingFallback()
              }
            }
          })()
        }
        if (!attachedStream) {
          startPollingFallback()
        }
      }
    }
  }
}
