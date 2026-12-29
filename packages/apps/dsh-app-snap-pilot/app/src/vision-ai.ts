/**
 * Ephemeral Two-Tier AI Engine + 1-Click Save-to-DSH for 智能截图 (`snap-pilot`):
 * - Tier 1 (Zero-Session OCR & Auxiliary VLM):
 *   - OCR via DeepSeek Official OCR (`DSHApp.ocr.recognize` with `rich_layout_recognition`),
 *     with clean `role: 'auxiliary'` VLM fallback ONLY if the OCR endpoint is unavailable.
 *   - Structured Table -> CSV extraction & Bilingual Visual Translation via `role: 'auxiliary'`.
 * - Tier 2 (Ephemeral Hidden-Tag `ptc` Agent Session via `DSHApp.agent.*`):
 *   Feishu tasks via MCP/Skills, Code debugging, CUA continuation, and inline prompts.
 *   Uses `createBridgeStreamTracker` for normalized Bridge WS streaming and sends clean image
 *   attachments materialized by Bridge `ctx.attachments.saveImage`.
 *   Session is automatically deleted via `DSHApp.agent.deleteSession` on close / recapture!
 * - Explicit Promotion (`saveToDshMainSession` via `DSHApp.dsh.delegateSession`):
 *   Promotes the screenshot + Q&A context into a visible DSH main session ONLY when the user clicks
 *   「保存到 DSH 主会话」!
 */
import { createBridgeStreamTracker } from 'dsh-app-center-ui'
import { getBuiltinQuickAction } from './action-hub.ts'
import type { DshDelegatedSession, DshModelSelection } from './env.d.ts'
import { parseVisionTableResponse } from './table-utils.ts'
import type {
  EphemeralCapture,
  EphemeralResultState,
  ExtractedTable,
  OcrViewMode,
} from './types.ts'

export interface OcrRunResult {
  text: string
  durationMs: number
  engine: 'apple-vision' | 'deepseek-ocr' | 'vlm-fallback'
}

/**
 * Stage 1 OCR: macOS native Apple Vision OCR (~80-150ms, works completely offline).
 */
export async function runAppleVisionOcr(
  pngDataUrl: string,
  imagePath?: string,
): Promise<OcrRunResult> {
  const recognizeLocal = window.DSHApp?.ocr?.recognizeLocal
  if (typeof recognizeLocal !== 'function') {
    throw new Error('Apple 本地识别接口暂不可用')
  }
  const started = Date.now()
  const res = await recognizeLocal({
    ...(imagePath ? { filePath: imagePath } : { dataUrl: pngDataUrl }),
    recognitionLevel: 'accurate',
  })
  if (!res?.ok) {
    throw new Error(res?.error || 'Apple 本地识别失败')
  }
  const text = (res.fullText || res.text || '').trim()
  const durationMs =
    typeof res.durationMs === 'number' && Number.isFinite(res.durationMs) && res.durationMs >= 0
      ? Math.round(res.durationMs)
      : Math.max(1, Date.now() - started)
  return {
    text,
    durationMs,
    engine: 'apple-vision',
  }
}

/**
 * Stage 2 OCR: DeepSeek Official OCR (`rich_layout_recognition`), with clean `role: 'auxiliary'`
 * VLM fallback if the DeepSeek OCR endpoint is unavailable.
 */
export async function runDeepSeekOcr(
  pngDataUrl: string,
  imagePath?: string,
): Promise<OcrRunResult> {
  const started = Date.now()
  const ocr = window.DSHApp?.ocr
  if (typeof ocr?.recognize === 'function') {
    try {
      const ocrRes = await ocr.recognize({
        ...(pngDataUrl ? { dataUrl: pngDataUrl } : {}),
        ...(imagePath ? { filePath: imagePath } : {}),
        fileName: 'screenshot.png',
        mimeType: 'image/png',
        purpose: 'rich_layout_recognition',
      })
      const recognized = (
        ocrRes?.fullText ||
        (Array.isArray(ocrRes?.pages) ? ocrRes.pages.map((p) => p?.text || '').join('\n\n') : '')
      ).trim()
      if (ocrRes?.ok) {
        return {
          text: recognized,
          durationMs: Math.max(1, Date.now() - started),
          engine: 'deepseek-ocr',
        }
      }
    } catch {
      // Fall through cleanly to auxiliary VLM fallback when OCR endpoint is unavailable
    }
  }

  const llm = window.DSHApp?.llm
  if (!llm?.complete) throw new Error('DSH OCR 与视觉模型服务均不可用，请确认 DSH 正在运行。')
  const action = getBuiltinQuickAction('ocr')
  const res = await llm.complete({
    role: 'auxiliary',
    images: [pngDataUrl],
    temperature: 0.1,
    maxTokens: 4096,
    system: '你是高精度视觉 OCR 引擎，忠实还原图中文字、符号、代码与排版结构。',
    prompt: action.promptTemplate,
  })
  return {
    text: (res.text || '').trim(),
    durationMs: Math.max(1, Date.now() - started),
    engine: 'vlm-fallback',
  }
}

export async function runVisionOcr(dataUrl: string, filePath?: string): Promise<string> {
  const res = await runDeepSeekOcr(dataUrl, filePath)
  return res.text
}

export function createInitialOcrResult(
  id: string,
  title = '提取文字',
  promptUsed = '识别截图中的全部文字',
): EphemeralResultState {
  return {
    id,
    kind: 'vision-ocr',
    sourceLabel: '提取文字',
    title,
    status: 'running',
    promptUsed,
    text: '',
    ocrStage: 'apple-running',
  }
}

export function applyAppleOcrStage(
  prev: EphemeralResultState,
  appleRes: OcrRunResult,
  autoRefine: boolean,
): EphemeralResultState {
  return {
    ...prev,
    status: 'done',
    sourceLabel: '提取文字',
    text: appleRes.text,
    durationMs: appleRes.durationMs,
    ocrStage: autoRefine ? 'apple-ready-refining' : 'apple-only',
    appleText: appleRes.text,
    appleDurationMs: appleRes.durationMs,
    activeOcrView: 'apple',
    deepseekError: undefined,
    error: undefined,
  }
}

export function applyDeepSeekOcrStage(
  prev: EphemeralResultState,
  dsRes: OcrRunResult,
): EphemeralResultState {
  const dsTrim = (dsRes.text || '').trim()
  const dsHasMeaningfulText = Boolean(dsTrim && dsTrim !== '未识别到文字内容。')
  const appleTrim = (prev.appleText || '').trim()
  const appleHasMeaningfulText = Boolean(appleTrim && appleTrim !== '未识别到文字内容。')
  const preferApple = !dsHasMeaningfulText && appleHasMeaningfulText
  const resolvedText = preferApple ? (prev.appleText || '') : (dsRes.text || prev.appleText || '')
  return {
    ...prev,
    status: 'done',
    sourceLabel: '提取文字',
    text: resolvedText,
    durationMs: preferApple ? (prev.appleDurationMs ?? dsRes.durationMs) : dsRes.durationMs,
    ocrStage: 'done',
    deepseekText: dsRes.text,
    deepseekDurationMs: dsRes.durationMs,
    deepseekEngine: dsRes.engine === 'vlm-fallback' ? 'vlm-fallback' : 'deepseek-ocr',
    deepseekError: undefined,
    activeOcrView: preferApple ? 'apple' : 'deepseek',
    error: undefined,
  }
}

export function applyDeepSeekOcrFailure(
  prev: EphemeralResultState,
  errorMessage: string,
): EphemeralResultState {
  if (typeof prev.appleText === 'string') {
    return {
      ...prev,
      status: 'done',
      ocrStage: 'apple-only',
      text: prev.appleText,
      activeOcrView: 'apple',
      deepseekError: errorMessage,
      error: undefined,
    }
  }
  return {
    ...prev,
    status: 'error',
    ocrStage: 'done',
    error: errorMessage,
  }
}

export function switchOcrResultView(
  prev: EphemeralResultState,
  view: OcrViewMode,
): EphemeralResultState {
  if (prev.kind !== 'vision-ocr') return prev
  const nextText =
    view === 'apple'
      ? (prev.appleText ?? prev.text)
      : (prev.deepseekText ?? prev.text)
  const nextDuration =
    view === 'apple'
      ? (prev.appleDurationMs ?? prev.durationMs)
      : (prev.deepseekDurationMs ?? prev.durationMs)
  return {
    ...prev,
    activeOcrView: view,
    text: nextText,
    durationMs: nextDuration,
  }
}

export function getActiveOcrText(result: EphemeralResultState): string {
  if (result.kind !== 'vision-ocr') return result.text
  if (result.activeOcrView === 'apple' && typeof result.appleText === 'string') {
    return result.appleText
  }
  if (result.activeOcrView === 'deepseek' && typeof result.deepseekText === 'string') {
    return result.deepseekText
  }
  return result.text
}

export async function runVisionTableExtract(
  dataUrl: string,
): Promise<{ table: ExtractedTable | null; rawText: string }> {
  const llm = window.DSHApp?.llm
  if (!llm?.complete) throw new Error('DSH 视觉模型服务不可用，请确认 DSH 正在运行。')
  const action = getBuiltinQuickAction('table-csv')
  const res = await llm.complete({
    role: 'auxiliary',
    json: true,
    images: [dataUrl],
    temperature: 0.1,
    maxTokens: 4096,
    system: '你是结构化表格视觉提取专家，严格按 JSON 返回表格的 title、headers、rows 和 notes。',
    prompt: action.promptTemplate,
  })
  const table = parseVisionTableResponse(res.text || '', res.parsedJson)
  return { table, rawText: (res.text || '').trim() }
}

export async function runVisionTranslate(dataUrl: string): Promise<string> {
  const llm = window.DSHApp?.llm
  if (!llm?.complete) throw new Error('DSH 视觉模型服务不可用，请确认 DSH 正在运行。')
  const action = getBuiltinQuickAction('translate')
  const res = await llm.complete({
    role: 'auxiliary',
    images: [dataUrl],
    temperature: 0.2,
    maxTokens: 4096,
    system: '你是专业双语视觉翻译专家，擅长 UI 界面、文档、报错与论文图表的精准译解。',
    prompt: action.promptTemplate,
  })
  return (res.text || '').trim()
}

export function buildEphemeralAgentPrompt(params: {
  instruction: string
  capture: EphemeralCapture
  imagePath: string
  hasAnnotations: boolean
}): string {
  const lines = [
    '【当前截图上下文】',
    `- 截图尺寸：${params.capture.width} × ${params.capture.height}`,
    `- 本地 PNG 路径：${params.imagePath}${params.hasAnnotations ? '（含用户画布标注/裁切/打码）' : ''}`,
  ]
  if (params.capture.ocrText) {
    lines.push(`- 已有 OCR 摘录：\n${params.capture.ocrText.slice(0, 1200)}`)
  }
  const rawInstruction = params.instruction.trim()
  const boundedInstruction =
    rawInstruction.length > 4000 ? `${rawInstruction.slice(0, 3950)}\n…[指令过长已截断]` : rawInstruction
  lines.push(
    '',
    '【执行要求】',
    '结合附件截图与路径直接完成用户指令。如涉及飞书任务、文档、终端排障或 CUA 桌面操作，优先使用可用 MCP / Skill / CUA 工具落地；回复保持简洁清晰、可直接复制使用。',
    '',
    '【用户指令】',
    boundedInstruction,
  )
  return lines.join('\n')
}

export async function runEphemeralAgentTurn(params: {
  existingSessionId: string | null
  capture: EphemeralCapture
  imagePath: string
  imageDataUrl: string
  hasAnnotations: boolean
  instruction: string
  role?: 'primary' | 'auxiliary'
  model?: DshModelSelection
  onSessionCreated: (sessionId: string) => void
  onDelta: (update: { text: string; toolName?: string; detail?: string }) => void
}): Promise<{ sessionId: string; replyText: string }> {
  const agent = window.DSHApp?.agent
  if (!agent) {
    throw new Error('DSH Agent 服务未连接，请确认 DSH Desktop 正在运行。')
  }

  let sid = params.existingSessionId
  if (!sid) {
    const created = await agent.createSession({
      preset: 'ptc',
      hidden: true,
      scopeKey: `ephemeral:${params.capture.id}`,
      title: `临时截图 · ${params.capture.title}`,
      ...(params.role ? { role: params.role } : {}),
      ...(params.model ? { model: params.model } : {}),
    })
    sid = created?.sessionId || created?.id || created?.session?.id || ''
    if (!sid) throw new Error('创建临时截图会话失败')
    params.onSessionCreated(sid)
  }

  const tracker = createBridgeStreamTracker({
    messageId: `snap-${params.capture.id}`,
    initialActivity: { phase: 'thinking' },
    onUpdate: (snap) => {
      const activeTool =
        snap.liveActivity?.phase === 'tool' ? snap.liveActivity.toolName : undefined
      const detail = snap.liveActivity?.detail
      if (snap.message.text || activeTool) {
        params.onDelta({
          text: snap.message.text,
          ...(activeTool ? { toolName: activeTool } : {}),
          ...(detail ? { detail } : {}),
        })
      }
    },
  })

  const unsub = agent.subscribe(
    sid,
    (ev: Record<string, unknown>) => {
      tracker.handleEvent(ev)
    },
    { autoReconnect: true },
  )

  try {
    const fullPrompt = buildEphemeralAgentPrompt({
      instruction: params.instruction,
      capture: params.capture,
      imagePath: params.imagePath,
      hasAnnotations: params.hasAnnotations,
    })

    await agent.prompt(sid, {
      text: fullPrompt,
      attachments: [
        {
          type: 'image',
          name: 'screenshot.png',
          mediaType: 'image/png',
          dataUrl: params.imageDataUrl,
        },
      ],
    })

    const waited = await agent.wait(sid, { timeoutMs: 180_000, maxMessages: 30 })
    const settled = tracker.finalize()
    const replyText = (waited.replyText || settled.message.text || '').trim()
    return { sessionId: sid, replyText }
  } finally {
    try {
      unsub()
    } catch {
      // ignore
    }
  }
}

export async function saveToDshMainSession(params: {
  capture: EphemeralCapture
  imagePath: string
  promptUsed?: string
  resultText: string
  resultTitle: string
}): Promise<DshDelegatedSession> {
  const dsh = window.DSHApp?.dsh
  if (!dsh?.delegateSession) {
    throw new Error('当前 DSH 版本不支持保存到主会话')
  }

  const lines = [
    '从「智能截图」转存至 DSH 主会话继续处理：',
    `- 截图本地文件：${params.imagePath}`,
    `- 尺寸：${params.capture.width} × ${params.capture.height}`,
  ]
  if (params.promptUsed) {
    lines.push(`- 原始指令：${params.promptUsed}`)
  }
  if (params.resultText.trim()) {
    lines.push(
      '',
      '【智能截图已有初步分析】',
      params.resultText.trim().slice(0, 3000),
    )
  }
  lines.push('', '请基于上述截图与上下文继续深入分析或协助我完成后续操作。')

  const res = await dsh.delegateSession({
    title: `截图 · ${params.resultTitle.slice(0, 22)}`,
    prompt: lines.join('\n'),
    preset: 'ptc',
    contextSummary: params.resultTitle,
    metadata: {
      captureId: params.capture.id,
      imagePath: params.imagePath,
    },
    autoOpen: true,
  })
  if (!res?.ok || !res.session) {
    throw new Error('保存到 DSH 主会话失败')
  }
  return res.session
}
