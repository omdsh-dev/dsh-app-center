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
  EphemeralChatTurn,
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
 * Detects degenerate OCR hallucination repetition loops (e.g., layout OCR classifying a
 * desktop UI screenshot as an image and repeating the macOS menu bar 100 times).
 * Conservative thresholds avoid false positives on tables, logs, code, or markdown dividers.
 */
export function isDegenerateOcrRepetition(text: string): boolean {
  const trimmed = (text || '').trim()
  if (trimmed.length < 80) return false

  // 1. Line-level repetition check
  const rawLines = trimmed.split(/\r?\n/)
  const normLines: string[] = []
  let totalChars = 0
  for (const raw of rawLines) {
    const norm = raw
      .trim()
      .replace(/^[•·\-*>+]+\s*/, '')
      .replace(/\s+/g, ' ')
    if (!norm) continue
    normLines.push(norm)
    totalChars += norm.length
  }

  if (normLines.length >= 6 && totalChars > 0) {
    const counts = new Map<string, number>()
    for (const line of normLines) {
      counts.set(line, (counts.get(line) ?? 0) + 1)
    }
    let maxCount = 0
    let maxLine = ''
    let maxLineChars = 0
    for (const [line, count] of counts.entries()) {
      if (line.length >= 6 && count > maxCount) {
        maxCount = count
        maxLine = line
        maxLineChars = count * line.length
      }
    }
    if (
      maxLine.length >= 8 &&
      maxCount >= 5 &&
      (maxLineChars >= totalChars * 0.5 || maxCount >= normLines.length * 0.45)
    ) {
      return true
    }
    if (normLines.length >= 10 && maxCount >= 4 && counts.size / normLines.length < 0.25) {
      return true
    }
  }

  // 2. Inline consecutive phrase repetition (single-line hallucination loops)
  if (trimmed.length >= 200) {
    const inlineMatch = /(.{16,80}?)\1{4,}/.exec(trimmed)
    if (inlineMatch?.[1]) {
      const uniqueNonWs = new Set(inlineMatch[1].replace(/\s+/g, ''))
      if (uniqueNonWs.size > 2) {
        return true
      }
    }
  }

  return false
}

/**
 * Stage 2 OCR: DeepSeek Official OCR (`text_recognition` by default for desktop UI screenshots,
 * avoiding `rich_layout_recognition` classifying full IDE/browser windows as `<|ref|>image<|/ref|>`
 * figures or entering menu-bar repetition loops), with repetition-loop guard and clean
 * `role: 'auxiliary'` VLM fallback if the OCR endpoint is unavailable or returns degenerate output.
 */
export async function runDeepSeekOcr(
  pngDataUrl: string,
  imagePath?: string,
  opts?: {
    width?: number
    height?: number
    minExpectedChars?: number
    purpose?: 'text_recognition' | 'rich_layout_recognition'
  },
): Promise<OcrRunResult> {
  const started = Date.now()
  const ocr = window.DSHApp?.ocr
  const primaryPurpose = opts?.purpose ?? 'text_recognition'
  if (typeof ocr?.recognize === 'function') {
    const baseReq = {
      ...(pngDataUrl ? { dataUrl: pngDataUrl } : {}),
      ...(imagePath ? { filePath: imagePath } : {}),
      fileName: 'screenshot.png',
      mimeType: 'image/png',
    }
    const extractText = (ocrRes: { fullText?: string; pages?: Array<{ text?: string }> } | null | undefined) =>
      (
        ocrRes?.fullText ||
        (Array.isArray(ocrRes?.pages) ? ocrRes.pages.map((p) => p?.text || '').join('\n\n') : '')
      ).trim()

    try {
      const ocrRes = await ocr.recognize({
        ...baseReq,
        purpose: primaryPurpose,
      })
      let recognized = extractText(ocrRes)

      // If caller explicitly opted into `rich_layout_recognition`, retry ONCE with
      // `text_recognition` when the result is suspiciously sparse or a repetition loop.
      if (ocrRes?.ok && primaryPurpose === 'rich_layout_recognition') {
        const isHighResShot =
          typeof opts?.width === 'number' &&
          typeof opts?.height === 'number' &&
          opts.width * opts.height >= 400_000
        const minExpected =
          typeof opts?.minExpectedChars === 'number' && opts.minExpectedChars >= 80
            ? opts.minExpectedChars
            : 0
        const looksTruncated =
          (isHighResShot && recognized.length < 140) ||
          (minExpected > 0 && recognized.length < Math.round(minExpected * 0.35))
        if (looksTruncated || isDegenerateOcrRepetition(recognized)) {
          try {
            const textRes = await ocr.recognize({
              ...baseReq,
              purpose: 'text_recognition',
            })
            const plainText = extractText(textRes)
            if (
              textRes?.ok &&
              !isDegenerateOcrRepetition(plainText) &&
              (isDegenerateOcrRepetition(recognized) || plainText.length > recognized.length)
            ) {
              recognized = plainText
            }
          } catch {
            // keep initial layout result
          }
        }
      }

      if (ocrRes?.ok && !isDegenerateOcrRepetition(recognized)) {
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
  const dsDegenerate = isDegenerateOcrRepetition(dsTrim)
  const dsHasMeaningfulText = Boolean(dsTrim && dsTrim !== '未识别到文字内容。' && !dsDegenerate)
  const appleTrim = (prev.appleText || '').trim()
  const appleHasMeaningfulText = Boolean(appleTrim && appleTrim !== '未识别到文字内容。')
  // Do not replace a rich Apple Vision extraction with a sparse/truncated or degenerate DeepSeek pass
  const dsSuspiciouslySparse =
    appleHasMeaningfulText &&
    appleTrim.length >= 120 &&
    dsTrim.length < Math.round(appleTrim.length * 0.25)
  const preferApple = (!dsHasMeaningfulText && appleHasMeaningfulText) || dsSuspiciouslySparse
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

export async function runVisionTranslate(
  dataUrl: string,
  opts?: { onDelta?: (accumulated: string) => void; signal?: AbortSignal },
): Promise<string> {
  const llm = window.DSHApp?.llm
  if (!llm) throw new Error('DSH 视觉模型服务不可用，请确认 DSH 正在运行。')
  const action = getBuiltinQuickAction('translate')
  const system = '你是专业双语视觉翻译专家，擅长 UI 界面、文档、报错与论文图表的精准译解。'

  if (typeof llm.stream === 'function' && opts?.onDelta) {
    let acc = ''
    const res = await llm.stream(
      {
        role: 'auxiliary',
        reasoningEffort: 'low',
        images: [dataUrl],
        temperature: 0.2,
        maxTokens: 4096,
        system,
        prompt: action.promptTemplate,
        signal: opts.signal,
      },
      (chunk) => {
        if (opts.signal?.aborted) return
        if (chunk.type === 'text-delta') {
          acc += chunk.delta || chunk.text || ''
          opts.onDelta?.(acc)
        } else if (chunk.type === 'done' && chunk.text) {
          acc = chunk.text
          opts.onDelta?.(acc)
        }
      },
    )
    return (res.text || acc).trim()
  }

  if (!llm.complete) throw new Error('DSH 视觉模型服务不可用，请确认 DSH 正在运行。')
  const res = await llm.complete({
    role: 'auxiliary',
    images: [dataUrl],
    temperature: 0.2,
    maxTokens: 4096,
    system,
    prompt: action.promptTemplate,
    signal: opts?.signal,
  })
  const text = (res.text || '').trim()
  opts?.onDelta?.(text)
  return text
}

const ACTION_INTENT_RE =
  /(飞书|feishu|lark|日历|calendar|邮件|email|发消息|发送给|创建任务|建任务|待办|todo|终端|命令行|shell|bash|执行命令|运行代码|跑一下|改代码|修改文件|写入文件|保存到|存到|随记|智流|论文书架|点击|打开应用|打开网页|操作桌面|桌面操作|cua|mcp|skill|联网搜索|上网查|搜一下)/i

/**
 * Distinguishes pure visual Q&A ("提取要点", "解释这个报错", "翻译", follow-up questions)
 * from prompts that require external tools / MCP / Shell / CUA actions.
 */
export function isActionRequiringInstruction(instruction: string): boolean {
  return ACTION_INTENT_RE.test(String(instruction || ''))
}

/**
 * Fast Tier-1 Streaming Visual Q&A (`DSHApp.llm.stream`, zero Agent session overhead).
 * Attaches the screenshot PNG ONLY on the first user turn so follow-up turns reuse
 * the conversation history cleanly without re-uploading base64 image tokens.
 */
export async function runEphemeralVisionChatTurn(params: {
  capture: EphemeralCapture
  imageDataUrl: string
  hasAnnotations: boolean
  historyTurns: EphemeralChatTurn[]
  instruction: string
  signal?: AbortSignal
  onDelta: (accumulatedText: string) => void
}): Promise<{ replyText: string }> {
  const llm = window.DSHApp?.llm
  if (!llm) {
    throw new Error('DSH 视觉大模型服务未连接，请确认 DSH Desktop 正在运行。')
  }

  const boundedInstruction =
    params.instruction.trim().length > 4000
      ? `${params.instruction.trim().slice(0, 3950)}\n…[指令过长已截断]`
      : params.instruction.trim()

  const systemParts = [
    '你是 macOS「智能截图」的即用即弃视觉 AI 助手。请直接结合用户提供的截图回答问题，回复简洁清晰、结构化、便于直接阅读或复制。',
    params.capture.ocrText
      ? `【已提取的截图参考文字】\n${params.capture.ocrText.slice(0, 1400)}`
      : '',
  ].filter(Boolean)
  const system = systemParts.join('\n\n')

  const messages: Array<{
    role: 'user' | 'assistant'
    content: string | Array<{ type: 'text'; text: string } | { type: 'image_url'; image_url: { url: string } }>
  }> = []

  const prior = params.historyTurns.slice(-12)
  let imageAttached = false
  for (const t of prior) {
    if (t.role === 'user' && !imageAttached) {
      imageAttached = true
      messages.push({
        role: 'user',
        content: [
          { type: 'image_url', image_url: { url: params.imageDataUrl } },
          { type: 'text', text: t.text },
        ],
      })
    } else {
      messages.push({ role: t.role, content: t.text })
    }
  }

  if (!imageAttached) {
    messages.push({
      role: 'user',
      content: [
        { type: 'image_url', image_url: { url: params.imageDataUrl } },
        {
          type: 'text',
          text: params.hasAnnotations
            ? `${boundedInstruction}\n（注：截图含用户画布标注/裁切）`
            : boundedInstruction,
        },
      ],
    })
  } else {
    messages.push({ role: 'user', content: boundedInstruction })
  }

  if (typeof llm.stream === 'function') {
    let acc = ''
    const res = await llm.stream(
      {
        role: 'primary',
        reasoningEffort: 'low',
        system,
        messages,
        temperature: 0.3,
        maxTokens: 2048,
        signal: params.signal,
      },
      (chunk) => {
        if (params.signal?.aborted) return
        if (chunk.type === 'text-delta') {
          acc += chunk.delta || chunk.text || ''
          params.onDelta(acc)
        } else if (chunk.type === 'done' && chunk.text) {
          acc = chunk.text
          params.onDelta(acc)
        }
      },
    )
    if (params.signal?.aborted) return { replyText: acc.trim() }
    return { replyText: (res.text || acc).trim() }
  }

  const res = await llm.complete({
    role: 'primary',
    system,
    messages,
    temperature: 0.3,
    maxTokens: 2048,
    signal: params.signal,
  })
  const text = (res.text || '').trim()
  params.onDelta(text)
  return { replyText: text }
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
  /**
   * When true on an existing session (same unchanged screenshot & annotations),
   * skips re-attaching the base64 PNG image and repeating the OCR/context header
   * so follow-up turns do not waste vision input tokens.
   */
  imageAlreadySent?: boolean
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

  const reusedSession = Boolean(params.existingSessionId)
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
    // Await active WS readiness (bounded 600ms) when supported by SDK so early deltas are never dropped
    const readyPromise = (unsub as { ready?: Promise<boolean> })?.ready
    if (readyPromise && typeof readyPromise.then === 'function') {
      await Promise.race([
        readyPromise.catch(() => false),
        new Promise((r) => setTimeout(r, 600)),
      ])
    }
    const skipDuplicateImage = reusedSession && params.imageAlreadySent === true
    const rawInstruction = params.instruction.trim()
    const boundedInstruction =
      rawInstruction.length > 4000
        ? `${rawInstruction.slice(0, 3950)}\n…[指令过长已截断]`
        : rawInstruction

    const fullPrompt = skipDuplicateImage
      ? boundedInstruction
      : buildEphemeralAgentPrompt({
          instruction: params.instruction,
          capture: params.capture,
          imagePath: params.imagePath,
          hasAnnotations: params.hasAnnotations,
        })

    // Capture baseline message cursor before prompting so multi-turn follow-ups NEVER read stale prior replies
    let cursorAfterSeq: number | undefined
    if (reusedSession && typeof agent.getMessages === 'function') {
      try {
        const pre = await agent.getMessages(sid, { maxMessages: 1 })
        if (typeof pre?.cursor === 'number') cursorAfterSeq = pre.cursor
      } catch {
        // Optional cursor fallback
      }
    }

    await agent.prompt(sid, {
      text: fullPrompt,
      ...(skipDuplicateImage
        ? {}
        : {
            attachments: [
              {
                type: 'image',
                name: 'screenshot.png',
                mediaType: 'image/png',
                dataUrl: params.imageDataUrl,
              },
            ],
          }),
    })

    const waited = await agent.wait(sid, {
      timeoutMs: 180_000,
      maxMessages: 30,
      ...(cursorAfterSeq !== undefined ? { afterSeq: cursorAfterSeq } : {}),
    })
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
  turns?: EphemeralChatTurn[]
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
  if (params.turns && params.turns.length > 2) {
    const transcript = params.turns
      .map((t) => `${t.role === 'user' ? '用户' : 'AI'}：${t.text.trim()}`)
      .join('\n\n')
      .slice(0, 3500)
    lines.push('', '【智能截图多轮对话上下文】', transcript)
  } else {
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
