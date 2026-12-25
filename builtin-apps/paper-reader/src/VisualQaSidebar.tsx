/**
 * Visual Q&A Sidebar (`VisualQaSidebar.tsx`, v2.1) — Powered by Unified `AgentOutputView` (`mode="chat"`)
 * from `@deepseek-ai/dsh-app-ui` + official `@changfenhuang/dsh-genui/embed` (`GenuiBlock`)
 * + Hidden-Tag DSH Session History (`scopeKey: "paper:" + paper.id`).
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  AgentOutputView,
  type ChatMessage,
  type ChatToolTrace,
  type CitationTarget,
  type ContextChipItem,
  type HistorySessionItem,
  type LiveActivityState,
  type QuickPromptItem,
  type VisualBlockPayload,
} from '@deepseek-ai/dsh-app-ui'
import {
  ErrorBoundary,
  GenuiBlock,
  isRenderableProcess,
  processGenuiSpec,
  setGenuiAssetBase,
} from '@changfenhuang/dsh-genui/embed'
import type { DshAgentMessageRecord, DshAgentSessionSummary } from './env.d.ts'
import type { PaperRecord, QaContextAttachment } from './types.ts'

export interface VisualQaSidebarProps {
  paper: PaperRecord
  currentPage: number
  attachments: QaContextAttachment[]
  onRemoveAttachment: (id: string) => void
  onClearAttachments: () => void
  getPageText: (page: number) => Promise<string>
  getOutlineContext: () => Promise<string>
  onJumpToPage: (page: number) => void
  onToast?: (msg: string, tone?: 'info' | 'success' | 'error') => void
}

let genuiBaseInitialized = false

function ensureGenuiAssetsConfigured(): void {
  if (genuiBaseInitialized || typeof window === 'undefined') return
  genuiBaseInitialized = true
  try {
    setGenuiAssetBase('/sdk/genui-assets/')
  } catch {
    // ignore
  }
  void (async () => {
    try {
      const cfg = await window.DSHApp?.getRuntimeConfig?.()
      if (cfg?.httpUrl && cfg.appId && cfg.appToken) {
        const base = `${cfg.httpUrl.replace(/\/+$/, '')}/v1/apps/${encodeURIComponent(cfg.appId)}/t/${encodeURIComponent(cfg.appToken)}/sdk/genui-assets/`
        setGenuiAssetBase(base)
      }
    } catch {
      // keep default /sdk/genui-assets/
    }
  })()
}

function renderKatexReact(latex: string, displayMode: boolean): React.ReactNode {
  const clean = latex.trim()
  if (!clean) return null
  if (typeof window !== 'undefined' && window.katex?.renderToString) {
    try {
      const html = window.katex.renderToString(clean, {
        displayMode,
        throwOnError: true,
        strict: false,
      })
      if (!html.includes('katex-error')) {
        return (
          <span
            className={displayMode ? 'pr-qa-katex-block' : 'pr-qa-katex-inline'}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        )
      }
    } catch {
      // Clean non-red fallback
    }
  }
  return displayMode ? (
    <pre className="pr-math-fallback">
      <code>{clean}</code>
    </pre>
  ) : (
    <code className="pr-math-clean">{clean}</code>
  )
}

function sanitizeLegacySvg(raw: string): string {
  return raw
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/javascript:/gi, '')
    .trim()
}

function normalizeVisualFromRecord(raw: Record<string, unknown>): VisualBlockPayload | null {
  const content = typeof raw.content === 'string' ? raw.content : ''
  if (!content.trim()) return null
  const kindRaw = String(raw.kind || 'dsh-ui').toLowerCase()
  const kind: VisualBlockPayload['kind'] =
    kindRaw === 'dsh-ui' || kindRaw === 'html' || kindRaw === 'diagram' || kindRaw === 'chart'
      ? kindRaw
      : 'svg'
  return {
    kind,
    content,
    title: typeof raw.title === 'string' ? raw.title : undefined,
    caption: typeof raw.caption === 'string' ? raw.caption : undefined,
    aspectRatio: typeof raw.aspectRatio === 'string' ? raw.aspectRatio : undefined,
    height: typeof raw.height === 'number' ? raw.height : undefined,
  }
}

function normalizeAgentMessages(records: DshAgentMessageRecord[]): ChatMessage[] {
  return records
    .filter((r) => r && (r.role === 'user' || r.role === 'assistant'))
    .map((r, idx) => {
      let displayText = String(r.text || '')
      if (r.role === 'user') {
        const markerIdx = displayText.lastIndexOf('【用户问题】')
        if (markerIdx >= 0) {
          displayText = displayText.slice(markerIdx + '【用户问题】'.length).trim()
        }
      }
      const tools: ChatToolTrace[] | undefined = Array.isArray(r.tools)
        ? r.tools.map((t, ti) => ({
            id: t.id || `tool-${idx}-${ti}`,
            name: t.name,
            summary: t.summary,
            status: t.status === 'error' ? 'error' : t.status === 'running' ? 'running' : 'done',
            durationMs: t.durationMs,
            input: t.input,
            output: t.output,
          }))
        : undefined
      const visuals: VisualBlockPayload[] | undefined = Array.isArray(r.visuals)
        ? r.visuals
            .map((v) => normalizeVisualFromRecord(v))
            .filter((v): v is VisualBlockPayload => v !== null)
        : undefined
      return {
        id: r.id || `msg-${idx}-${r.seq ?? idx}`,
        role: r.role,
        text: displayText,
        createdAt: r.createdAt || r.timestamp,
        tools: tools && tools.length > 0 ? tools : undefined,
        visuals: visuals && visuals.length > 0 ? visuals : undefined,
      }
    })
}

function normalizeSessions(
  list: DshAgentSessionSummary[] | undefined,
  activeSessionId: string | null,
): HistorySessionItem[] {
  if (!Array.isArray(list)) return []
  return list
    .map((item) => {
      const id = String(item.sessionId || item.id || '')
      if (!id) return null
      return {
        id,
        title: String(item.title || '新对话'),
        preview: typeof item.preview === 'string' ? item.preview : undefined,
        updatedAt: item.updatedAt ?? item.createdAt,
        scopeKey: item.scopeKey,
        messageCount: item.messageCount,
        active: id === activeSessionId,
      } as HistorySessionItem
    })
    .filter((s): s is HistorySessionItem => s !== null)
}

function GenuiFenceView({ payload, stateKey }: { payload: VisualBlockPayload; stateKey: string }) {
  const rendered = useMemo(() => {
    try {
      const parsed = JSON.parse(payload.content)
      const processed = processGenuiSpec(parsed)
      if (isRenderableProcess(processed) && processed.spec) {
        return { ok: true as const, spec: processed.spec }
      }
      return { ok: false as const, error: processed.errors.join('; ') || 'Invalid GenUI spec' }
    } catch (err) {
      return { ok: false as const, error: err instanceof Error ? err.message : String(err) }
    }
  }, [payload.content])

  if (!rendered.ok) {
    return (
      <div className="pr-genui-fallback">
        <div className="pr-genui-fallback-head">GenUI 组件预览（加载或解析中）</div>
        <pre className="pr-genui-fallback-code">
          <code>{payload.content}</code>
        </pre>
      </div>
    )
  }

  return (
    <div className="pr-genui-wrap">
      <ErrorBoundary label="GenUI">
        <GenuiBlock spec={rendered.spec} stateKey={stateKey} animateEntrance={false} />
      </ErrorBoundary>
    </div>
  )
}

export function VisualQaSidebar({
  paper,
  currentPage,
  attachments,
  onRemoveAttachment,
  onClearAttachments,
  getPageText,
  getOutlineContext,
  onJumpToPage,
  onToast,
}: VisualQaSidebarProps) {
  const scopeKey = `paper:${paper.id}`
  const [sessions, setSessions] = useState<HistorySessionItem[]>([])
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isRunning, setIsRunning] = useState(false)
  const [elapsedSec, setElapsedSec] = useState(0)
  const [liveActivity, setLiveActivity] = useState<LiveActivityState | null>(null)
  const [lastError, setLastError] = useState<string | null>(null)
  const [inputValue, setInputValue] = useState('')

  const unsubRef = useRef<(() => void) | null>(null)
  const activeSessionRef = useRef<string | null>(null)
  const paperRef = useRef<PaperRecord>(paper)
  paperRef.current = paper
  activeSessionRef.current = activeSessionId

  useEffect(() => {
    ensureGenuiAssetsConfigured()
  }, [])

  const refreshSessions = useCallback(
    async (selectId?: string | null): Promise<HistorySessionItem[]> => {
      const agent = window.DSHApp?.agent
      if (!agent?.listSessions) return []
      try {
        const res = await agent.listSessions({ scopeKey })
        const rawList = Array.isArray(res?.sessions) ? res.sessions : []
        const targetId = selectId !== undefined ? selectId : activeSessionRef.current
        const normalized = normalizeSessions(rawList, targetId)
        setSessions(normalized)
        return normalized
      } catch {
        return []
      }
    },
    [scopeKey],
  )

  const loadSessionMessages = useCallback(async (sessionId: string) => {
    const agent = window.DSHApp?.agent
    const fetcher = agent?.getSessionMessages ?? agent?.getMessages
    if (!fetcher) return
    try {
      const res = await fetcher(sessionId, { maxMessages: 80 })
      if (res && Array.isArray(res.messages)) {
        setMessages(normalizeAgentMessages(res.messages))
      }
    } catch (err) {
      console.warn('[paper-reader/qa] loadSessionMessages failed:', err)
    }
  }, [])

  useEffect(() => {
    let canceled = false
    setMessages([])
    setActiveSessionId(null)
    setLastError(null)
    setIsRunning(false)
    setLiveActivity(null)
    if (unsubRef.current) {
      unsubRef.current()
      unsubRef.current = null
    }

    void (async () => {
      const list = await refreshSessions(null)
      if (canceled) return
      if (list.length > 0) {
        const latest = list[0]
        setActiveSessionId(latest.id)
        setSessions(list.map((s) => ({ ...s, active: s.id === latest.id })))
        await loadSessionMessages(latest.id)
      }
    })()

    return () => {
      canceled = true
      if (unsubRef.current) {
        unsubRef.current()
        unsubRef.current = null
      }
    }
  }, [paper.id, refreshSessions, loadSessionMessages])

  useEffect(() => {
    if (!isRunning) {
      setElapsedSec(0)
      return
    }
    const started = Date.now()
    const timer = setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - started) / 1000))
    }, 1000)
    return () => clearInterval(timer)
  }, [isRunning])

  const handleSelectSession = useCallback(
    async (sessionId: string) => {
      if (isRunning) {
        onToast?.('请先等待或停止当前回答', 'info')
        return
      }
      setActiveSessionId(sessionId)
      setLastError(null)
      setSessions((prev) => prev.map((s) => ({ ...s, active: s.id === sessionId })))
      await loadSessionMessages(sessionId)
    },
    [isRunning, loadSessionMessages, onToast],
  )

  const handleNewSession = useCallback(() => {
    if (isRunning) return
    setActiveSessionId(null)
    setMessages([])
    setLastError(null)
    setSessions((prev) => prev.map((s) => ({ ...s, active: false })))
  }, [isRunning])

  const handleDeleteSession = useCallback(
    async (sessionId: string) => {
      const agent = window.DSHApp?.agent
      if (!agent?.deleteSession) return
      try {
        await agent.deleteSession(sessionId)
        const nextActive = activeSessionRef.current === sessionId ? null : activeSessionRef.current
        if (nextActive === null) {
          setActiveSessionId(null)
          setMessages([])
        }
        await refreshSessions(nextActive)
        onToast?.('已删除对话记录', 'info')
      } catch (err) {
        onToast?.(`删除对话失败：${err instanceof Error ? err.message : String(err)}`, 'error')
      }
    },
    [refreshSessions, onToast],
  )

  const sendQuestion = useCallback(
    async (rawText: string, includeOutline = false) => {
      const question = rawText.trim()
      if (!question || isRunning) return
      const agent = window.DSHApp?.agent
      if (!agent) {
        setLastError('DSH Agent 服务未就绪，请确认 DSH 本体正在运行。')
        return
      }

      const curAttachments = [...attachments]
      const targetPage = curAttachments[0]?.page ?? currentPage
      onClearAttachments()
      setLastError(null)
      setIsRunning(true)
      setLiveActivity({ phase: 'thinking', detail: '正在分析论文上下文…' })

      const tempUserMsg: ChatMessage = {
        id: `u-${Date.now().toString(36)}`,
        role: 'user',
        text: question,
        createdAt: new Date().toISOString(),
      }
      const streamAssistantId = `a-${Date.now().toString(36)}`
      const isFirstTurn = messages.length === 0 && !activeSessionRef.current

      setMessages((prev) => [
        ...prev,
        tempUserMsg,
        {
          id: streamAssistantId,
          role: 'assistant',
          text: '',
          streaming: true,
          createdAt: new Date().toISOString(),
        },
      ])

      try {
        let sid = activeSessionRef.current
        const shortTitle = question.replace(/\s+/g, ' ').slice(0, 32)
        if (!sid) {
          const created = await agent.createSession({
            preset: 'ptc',
            scopeKey,
            hidden: true,
            role: 'primary',
            title: shortTitle,
          })
          sid = String(created.sessionId || created.id || '')
          if (!sid) throw new Error('未能创建论文问答会话')
          setActiveSessionId(sid)
          void refreshSessions(sid)
        }

        const pageText = await getPageText(targetPage)
        const outlineText = includeOutline ? await getOutlineContext() : ''
        const p = paperRef.current

        const promptParts: string[] = [
          '你是顶级的科研论文精读与可视化讲解导师。请用清晰、严谨且富有直觉的简体中文回答用户问题。',
          '格式规范：',
          '- 数学公式一律使用严格合法的 LaTeX（行内 `$...$`，独立公式 `$$...$$`）。',
          '- 引用具体页面内容时使用 `[p.N]` 标注页码（例如 `[p.3]`），前端会自动渲染为可点击跳转按钮。',
          '- 当解释模型架构、数据流、实验对比指标或交互式概念时，优先输出 ```dsh-ui 围栏内的 GenUI JSON 规范（例如 `diagram`、`chart`、`metric`、`table`、`card`、`callout`、`tabs` 等组件）以呈现清晰直观的交互可视化卡片。',
          '',
          `【论文信息】标题：${p.title}${p.zhTitle ? `（${p.zhTitle}）` : ''}`,
          p.arxivId ? `arXiv：${p.arxivId}` : '',
          p.abstract ? `摘要：${p.abstract.slice(0, 1200)}` : '',
          `当前阅读页：第 ${targetPage} 页（共 ${p.pageCount} 页）`,
        ].filter(Boolean)

        if (outlineText) {
          promptParts.push('', '【论文前几页内容摘录】', outlineText.slice(0, 8500))
        } else if (pageText) {
          promptParts.push('', `【第 ${targetPage} 页文本】`, pageText.slice(0, 4200))
        }

        for (const att of curAttachments) {
          if (att.kind === 'semantic-box') {
            promptParts.push(
              '',
              `【用户框选语义区域（${att.label}）】`,
              att.text || '',
              att.savedPath ? `附带纯图表截图本地路径：${att.savedPath}（如有需要可读取查看视觉细节）` : '',
            )
          } else if (att.kind === 'region') {
            promptParts.push(
              '',
              `【用户框选的第 ${att.page} 页图表截图】`,
              att.savedPath ? `截图本地路径：${att.savedPath}（请直接读取并查看图片细节）` : '',
              att.text ? `附近文本与图注：${att.text}` : '',
            )
          } else {
            promptParts.push(
              '',
              `【用户选中的第 ${att.page} 页${att.kind === 'formula' ? '公式' : '段落'}】`,
              att.text,
              att.translatedText ? `中文译文：${att.translatedText}` : '',
            )
          }
        }

        promptParts.push('', '【用户问题】', question)
        const fullPrompt = promptParts.filter(Boolean).join('\n')

        let streamedBuffer = ''
        if (unsubRef.current) {
          unsubRef.current()
          unsubRef.current = null
        }
        if (agent.subscribe) {
          unsubRef.current = agent.subscribe(sid, (ev) => {
            const type = String(ev?.type || '')
            if (type === 'text-delta' || type === 'assistant.delta') {
              const delta = String(ev.delta || ev.text || '')
              if (delta) {
                streamedBuffer += delta
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === streamAssistantId ? { ...m, text: streamedBuffer, streaming: true } : m,
                  ),
                )
              }
            } else if (type.includes('tool')) {
              const toolName = String(ev.toolName || ev.name || 'tool')
              setLiveActivity({ phase: 'tool', toolName })
            }
          })
        }

        const res = await agent.askAndWait(sid, fullPrompt, { timeoutMs: 180000 })
        if (unsubRef.current) {
          unsubRef.current()
          unsubRef.current = null
        }

        const finalReply = (res?.replyText || streamedBuffer || '').trim()
        if (agent.updateSession) {
          void agent.updateSession(sid, {
            ...(isFirstTurn ? { title: shortTitle } : {}),
            preview: (finalReply || question).replace(/\s+/g, ' ').slice(0, 90),
          })
        }

        await loadSessionMessages(sid)
        if (!finalReply) {
          setMessages((prev) => {
            const last = prev[prev.length - 1]
            if (last && last.role === 'assistant' && !last.text) {
              return prev.map((m, i) =>
                i === prev.length - 1 ? { ...m, text: '未能获取到回答内容，请重试。', streaming: false } : m,
              )
            }
            return prev
          })
        }
        void refreshSessions(sid)
      } catch (err) {
        if (unsubRef.current) {
          unsubRef.current()
          unsubRef.current = null
        }
        const msg = err instanceof Error ? err.message : String(err)
        setLastError(msg)
        setMessages((prev) =>
          prev.map((m) =>
            m.id === streamAssistantId
              ? { ...m, text: `请求失败：${msg}`, streaming: false, error: msg }
              : m,
          ),
        )
        onToast?.(`问答失败：${msg}`, 'error')
      } finally {
        setIsRunning(false)
        setLiveActivity(null)
      }
    },
    [
      attachments,
      currentPage,
      getOutlineContext,
      getPageText,
      isRunning,
      loadSessionMessages,
      messages.length,
      onClearAttachments,
      onToast,
      refreshSessions,
      scopeKey,
    ],
  )

  const handleStop = useCallback(() => {
    const sid = activeSessionRef.current
    if (!sid || !window.DSHApp?.agent?.cancel) return
    void window.DSHApp.agent.cancel(sid).catch(() => {})
    setIsRunning(false)
    setLiveActivity(null)
  }, [])

  const handleRunGuide = useCallback(() => {
    const prompt = [
      '请为这篇论文生成一份结构化的「一键论文导读」，包含以下 5 个板块：',
      '1. **核心贡献**（痛点与关键创新）',
      '2. **方法架构**（附一张 ```dsh-ui 交互架构/流程可视化卡片）',
      '3. **必读公式**（用 LaTeX `$$...$$` 给出最关键的 1-2 个公式及直觉推导）',
      '4. **主要实验结论**（可用 ```dsh-ui 的 `metric` 或 `table` 呈现核心指标对比）',
      '5. **局限性与启发**',
      '要求：关键论点附带 `[p.N]` 页码引用。',
    ].join('\n')
    void sendQuestion(prompt, true)
  }, [sendQuestion])

  const contextChips: ContextChipItem[] = useMemo(
    () =>
      attachments.map((att) => ({
        id: att.id,
        kind: att.imageUrl ? 'region' : 'text',
        label: att.label,
        preview: att.text ? att.text.slice(0, 100) : undefined,
        imageUrl: att.imageUrl,
        meta: `p.${att.page}`,
      })),
    [attachments],
  )

  const quickPrompts: QuickPromptItem[] = useMemo(() => {
    const hasBox = attachments.some((a) => a.kind === 'semantic-box' || a.kind === 'region')
    if (hasBox) {
      return [
        {
          id: 'explain-box-detail',
          label: '深度讲解框选内容',
          prompt: '请深度拆解我框选的论文内容（公式推导、实验数据或核心论点），并给出直觉理解。',
        },
        {
          id: 'translate-box-fine',
          label: '学术精译与术语解析',
          prompt: '请对我框选的内容做高质量学术精译，并逐条解释其中的专业术语与符号含义。',
        },
      ]
    }
    return [
      {
        id: 'arch-diagram',
        label: '生成方法架构 GenUI 图解',
        prompt: '请用清晰的中文和一个 ```dsh-ui 可视化架构图解卡片，直观解释本文的方法框架与数据流向，并用 [p.N] 标出页码。',
      },
      {
        id: 'key-formulas',
        label: '拆解本文核心公式与推导',
        prompt: '请提取并逐步拆解当前页及本文最核心的数学公式（用 LaTeX 排版），解释每个符号的直觉与推导步骤。',
      },
      {
        id: 'explain-page',
        label: `梳理第 ${currentPage} 页核心论点`,
        prompt: `请通俗清晰地梳理第 ${currentPage} 页的核心内容、关键概念与逻辑脉络，标注 [p.${currentPage}] 引用。`,
      },
    ]
  }, [attachments, currentPage])

  const handleCitationClick = useCallback(
    (citation: CitationTarget) => {
      if (citation.kind === 'page' && citation.page && citation.page > 0) {
        onJumpToPage(citation.page)
      }
    },
    [onJumpToPage],
  )

  const renderVisualBlock = useCallback(
    (payload: VisualBlockPayload, index: number) => {
      if (payload.kind === 'dsh-ui') {
        return (
          <GenuiFenceView
            key={`genui-${index}-${payload.title || 'spec'}`}
            payload={payload}
            stateKey={`pr-${paper.id}-${activeSessionId || 'draft'}-${index}`}
          />
        )
      }
      if (payload.kind === 'svg' || payload.kind === 'diagram') {
        const clean = sanitizeLegacySvg(payload.content)
        return (
          <div key={`svg-${index}`} className="pr-legacy-visual-card">
            {payload.title && <div className="pr-legacy-visual-title">{payload.title}</div>}
            <div className="pr-legacy-svg-wrap" dangerouslySetInnerHTML={{ __html: clean }} />
          </div>
        )
      }
      return (
        <div key={`html-${index}`} className="pr-legacy-visual-card">
          {payload.title && <div className="pr-legacy-visual-title">{payload.title}</div>}
          <iframe
            className="pr-legacy-iframe"
            sandbox="allow-scripts"
            srcDoc={payload.content}
            title={payload.title || '可视化卡片'}
          />
        </div>
      )
    },
    [activeSessionId, paper.id],
  )

  const activeSession = sessions.find((s) => s.id === activeSessionId)

  return (
    <div className="pr-qa-shell">
      <AgentOutputView
        mode="chat"
        locale="zh"
        compactMode
        className="pr-qa-output-view"
        showHeader
        threadTitle={activeSession?.title || '可视化问答'}
        scopeLabel={`p.${currentPage}`}
        sessions={sessions}
        activeSessionId={activeSessionId || undefined}
        onSelectSession={(sid) => {
          void handleSelectSession(sid)
        }}
        onNewSession={handleNewSession}
        onDeleteSession={(sid) => {
          void handleDeleteSession(sid)
        }}
        headerActions={
          <button
            type="button"
            className="pr-ghost-btn pr-guide-btn"
            disabled={isRunning}
            onClick={handleRunGuide}
            title="一键生成论文结构化导读"
          >
            导读
          </button>
        }
        messages={messages}
        emptyTitle="可视化论文助手"
        emptyDescription="在左侧原文或译文页直接拖拽「框选」任意段落、公式、表格或图表，即可附带结构化语义上下文提问；历史对话按论文自动归档。"
        quickPrompts={quickPrompts}
        renderMath={renderKatexReact}
        renderVisualBlock={renderVisualBlock}
        onCitationClick={handleCitationClick}
        isRunning={isRunning}
        elapsedSec={elapsedSec}
        liveActivity={liveActivity}
        lastError={lastError}
        contextChips={contextChips}
        onRemoveContextChip={onRemoveAttachment}
        showComposer
        inputValue={inputValue}
        onInputChange={setInputValue}
        onSend={(text) => {
          setInputValue('')
          return sendQuestion(text, false)
        }}
        onStop={handleStop}
        sending={isRunning}
        placeholder="提问公式推导、架构图解或实验结论…"
        showVoice={false}
      />
    </div>
  )
}
