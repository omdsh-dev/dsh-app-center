import 'dsh-app-center-ui/styles.css'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { createRoot } from 'react-dom/client'
import {
  AppSidebar,
  AppTopbar,
  ResizablePanel,
  SidebarListItem,
  UiBadge,
  UiButton,
  UiEmptyState,
  WorkflowDagCanvas,
  createBridgeStreamTracker,
  initUnifiedTopbar,
  readUnifiedTopbarState,
  type BridgeStreamTracker,
  type ChatMessage,
  type LiveActivityState,
  type WorkflowDagGraph,
  type WorkflowDagNodeStatus,
} from 'dsh-app-center-ui'
import { BatchTableEditor } from './components/BatchTableEditor.tsx'
import { initGenuiAssetBase } from './components/GenuiVisualBlock.tsx'
import {
  BoltIcon,
  ClockIcon,
  CopyIcon,
  MonitorIcon,
  MoreHorizontalIcon,
  PlaySolidIcon,
  PlugIcon,
  PlusIcon,
  ShieldCheckIcon,
  SparkleIcon,
  StopSolidIcon,
  TableIcon,
  TrashIcon,
} from './components/Icons.tsx'
import { NODE_KIND_META, NodeInspector } from './components/NodeInspector.tsx'
import { PromptHero } from './components/PromptHero.tsx'
import { RunMonitorPanel } from './components/RunMonitorPanel.tsx'
import { ScheduleSection } from './components/ScheduleSection.tsx'
import type { DshDelegatedSession, DshExposedCapability } from './env.d.ts'
import {
  addChildNodeToDag,
  addParallelBranchToDag,
  createBlankWorkflow,
  createNodeId,
  createStarterWorkflows,
  createWorkflowId,
  deleteNodeFromDag,
  generateWorkflowFromPrompt,
  hasParallelBranches,
  summarizeNodeSubtitle,
} from './recipes.ts'
import { startWorkflowRun, type RunnerBridge, type WorkflowRunController } from './runner.ts'
import {
  loadRunHistory,
  loadWorkflows,
  pruneRunHistoryByRetentionDays,
  publishLiveRunSnapshot,
  saveRunHistory,
  saveWorkflows,
  subscribeFloatingCommands,
} from './storage.ts'
import { describeCron, parseCsvTable } from './template.ts'
import type {
  CuaStatusSnapshot,
  FloatingCommandMessage,
  FlowNode,
  FlowNodeKind,
  LiveRunSnapshot,
  PendingConfirmState,
  RunRecord,
  StepRunStatus,
  WorkflowDefinition,
  WorkflowSchedule,
} from './types.ts'

function toast(message: string, tone: 'info' | 'success' | 'error' = 'info'): void {
  try {
    window.DSHUI?.toast?.(message, tone)
  } catch {
    // ignore
  }
}

function applyTheme(theme: 'light' | 'dark'): void {
  document.documentElement.dataset.theme = theme
  document.documentElement.style.colorScheme = theme
}

function syncThemeAndShellInsets(): void {
  initUnifiedTopbar({ height: 44 })
  try {
    if (!new URLSearchParams(window.location.search).get('theme') && typeof window.matchMedia === 'function') {
      const mql = window.matchMedia('(prefers-color-scheme: dark)')
      applyTheme(mql.matches ? 'dark' : 'light')
      mql.addEventListener?.('change', (ev) => {
        if (!new URLSearchParams(window.location.search).get('theme')) {
          applyTheme(ev.matches ? 'dark' : 'light')
        }
      })
    }
  } catch {
    // ignore
  }
}

function buildDshRunnerBridge(): RunnerBridge {
  return {
    async createSession(opts) {
      const agent = window.DSHApp?.agent
      if (!agent?.createSession) {
        throw new Error('DSH Agent 服务未就绪，请检查 DSH Desktop 连接状态。')
      }
      const res = await agent.createSession({
        preset: opts.preset,
        title: opts.title,
        scopeKey: opts.scopeKey,
        hidden: opts.hidden,
      })
      const sid = String(res?.sessionId || res?.id || '').trim()
      if (!sid) throw new Error('未能创建 DSH 运行会话')
      return { sessionId: sid }
    },
    async askSession(sessionId, prompt, opts) {
      const agent = window.DSHApp?.agent
      if (!agent?.askAndWait) {
        throw new Error('DSH Agent askAndWait 不可用')
      }
      let unsub: ((() => void) & { close?: () => void }) | null = null
      if (agent.subscribe && opts?.onEvent) {
        try {
          unsub = agent.subscribe(sessionId, (ev) => opts.onEvent?.(ev), { autoReconnect: false })
        } catch {
          unsub = null
        }
      }
      try {
        const waited = await agent.askAndWait(sessionId, prompt, {
          timeoutMs: opts?.timeoutMs ?? 10 * 60 * 1000,
          maxMessages: 40,
        })
        return {
          replyText: waited?.replyText || '',
          messages: waited?.messages || [],
        }
      } finally {
        try {
          unsub?.()
        } catch {
          // ignore
        }
      }
    },
    async cancelSession(sessionId) {
      await window.DSHApp?.agent?.cancel?.(sessionId)
    },
    async deleteSession(sessionId) {
      await window.DSHApp?.agent?.deleteSession?.(sessionId)
    },
    async invokeCapability(appId, action, input) {
      const caps = window.DSHApp?.capabilities
      if (!caps?.invoke) {
        return { ok: false, error: '当前环境不支持跨应用能力调用（DSHApp.capabilities.invoke 缺失）' }
      }
      const res = await caps.invoke(appId, action, input, { autoWake: true, timeoutMs: 45_000 })
      return {
        ok: Boolean(res?.ok),
        result: res?.result,
        error: res?.error,
        durationMs: res?.durationMs,
      }
    },
    async cuaRun(opts) {
      const cua = window.DSHApp?.cua
      if (!cua?.run) throw new Error('CUA 引擎不可用')
      return await cua.run(opts)
    },
    async captureScreen() {
      const cap = window.DSHApp?.capture
      if (!cap?.screen) return { ok: false, error: '截图能力不可用' }
      const res = await cap.screen({ mode: 'screen', maxDimension: 1440, save: true })
      return {
        ok: Boolean(res?.ok),
        dataUrl: res?.dataUrl,
        savedPath: res?.savedPath,
        error: res?.error,
      }
    },
    async llmStream(opts) {
      const llm = window.DSHApp?.llm
      if (!llm) throw new Error('DSH 直连大模型服务未就绪')
      if (typeof llm.stream === 'function') {
        let acc = ''
        const res = await llm.stream(
          {
            role: 'primary',
            reasoningEffort: 'low',
            system: opts.system,
            prompt: opts.prompt,
            maxTokens: 4096,
            signal: opts.signal,
          },
          (chunk) => {
            if (opts.signal?.aborted) return
            if (chunk.type === 'text-delta') {
              const delta = chunk.delta || chunk.text || ''
              if (delta) {
                acc += delta
                opts.onDelta?.(delta)
              }
            } else if (chunk.type === 'done' && chunk.text && !acc) {
              acc = chunk.text
              opts.onDelta?.(chunk.text)
            }
          },
        )
        return { text: (res.text || acc).trim() }
      }
      if (typeof llm.complete === 'function') {
        const res = await llm.complete({
          role: 'primary',
          system: opts.system,
          prompt: opts.prompt,
          maxTokens: 4096,
          signal: opts.signal,
        })
        const text = (res.text || '').trim()
        if (text) opts.onDelta?.(text)
        return { text }
      }
      throw new Error('DSH 直连大模型服务未就绪')
    },
  }
}

function mapStepStatusToDagStatus(status?: StepRunStatus): WorkflowDagNodeStatus {
  switch (status) {
    case 'running':
      return 'running'
    case 'waiting_confirm':
      return 'waiting'
    case 'done':
      return 'done'
    case 'failed':
      return 'error'
    case 'skipped':
      return 'skipped'
    default:
      return 'idle'
  }
}

function FlowPilotApp() {
  const [workflows, setWorkflows] = useState<WorkflowDefinition[]>([])
  const [topbarState] = useState(() => readUnifiedTopbarState(44))
  const isEmbedded = topbarState.embedded
  const isUnifiedTopbar = topbarState.unifiedTopbar
  const showBrand = !topbarState.embedded || topbarState.unifiedTopbar
  const [viewMode, setViewMode] = useState<'hero' | 'canvas'>('hero')
  const [monitorOpen, setMonitorOpen] = useState(false)
  const [monitorTab, setMonitorTab] = useState<'live' | 'history'>('live')
  const [addStepMenuOpen, setAddStepMenuOpen] = useState(false)
  const [stepMenuPos, setStepMenuPos] = useState<{ top: number; left: number; maxHeight: number } | null>(null)
  const [wfMenuOpen, setWfMenuOpen] = useState(false)
  const [wfMenuPos, setWfMenuPos] = useState<{ top: number; left: number; maxHeight: number } | null>(null)
  const [cuaPopoverPos, setCuaPopoverPos] = useState<{ top: number; left: number; maxHeight: number } | null>(null)
  const addStepBtnRef = useRef<HTMLButtonElement | null>(null)
  const wfMenuBtnRef = useRef<HTMLButtonElement | null>(null)
  const wfMenuRef = useRef<HTMLDivElement | null>(null)
  const cuaBtnRef = useRef<HTMLButtonElement | null>(null)
  const cuaPopoverRef = useRef<HTMLDivElement | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeDrawer, setActiveDrawer] = useState<'none' | 'vars' | 'schedule' | 'batch'>('none')
  const [editingDesc, setEditingDesc] = useState(false)

  // Prompt-First Hero AI generation state
  const [generating, setGenerating] = useState(false)
  const [genFeedback, setGenFeedback] = useState<{
    tone: 'loading' | 'success' | 'error'
    message: string
  } | null>(null)

  // Self-contained toast
  const [appToast, setAppToast] = useState<{
    id: number
    tone: 'info' | 'success' | 'error'
    message: string
  } | null>(null)
  const toastTimerRef = useRef<number | null>(null)

  const notify = useCallback((message: string, tone: 'info' | 'success' | 'error' = 'info') => {
    if (typeof window.DSHUI?.toast === 'function') {
      toast(message, tone)
      return
    }
    const id = Date.now()
    setAppToast({ id, tone, message })
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => {
      setAppToast((cur) => (cur?.id === id ? null : cur))
    }, tone === 'error' ? 5200 : 3400)
  }, [])

  // Live capabilities, CUA status, schedule status, delegated sessions
  const [capabilities, setCapabilities] = useState<DshExposedCapability[]>([])
  const [cuaStatus, setCuaStatus] = useState<CuaStatusSnapshot>({
    checked: false,
    available: false,
    provider: '',
    policy: 'allow_always',
    detail: '正在检查桌面操作权限状态…',
  })
  const [showCuaTip, setShowCuaTip] = useState(false)
  const [scheduleOnline, setScheduleOnline] = useState(false)
  const [scheduleError, setScheduleError] = useState<string | null>(null)
  const [delegatedSessions, setDelegatedSessions] = useState<DshDelegatedSession[]>([])

  // Runtime inputs & attached image
  const [runtimeInputs, setRuntimeInputs] = useState<Record<string, Record<string, string>>>({})
  const [attachedImagePath, setAttachedImagePath] = useState<string>('')

  // Execution state
  const [activeRun, setActiveRun] = useState<RunRecord | null>(null)
  const [runHistory, setRunHistory] = useState<RunRecord[]>([])
  const [liveMessages, setLiveMessages] = useState<ChatMessage[]>([])
  const [liveActivity, setLiveActivity] = useState<LiveActivityState | null>(null)
  const [pendingConfirm, setPendingConfirm] = useState<PendingConfirmState | null>(null)
  const [appSettings, setAppSettings] = useState<{
    maxParallelNodes: number
    confirmBeforeCua: boolean
    logRetentionDays: number
  }>({
    maxParallelNodes: 3,
    confirmBeforeCua: true,
    logRetentionDays: 14,
  })
  const appSettingsRef = useRef(appSettings)
  appSettingsRef.current = appSettings

  const controllerRef = useRef<WorkflowRunController | null>(null)
  const workflowsRef = useRef<WorkflowDefinition[]>(workflows)
  workflowsRef.current = workflows
  const saveTimerRef = useRef<number | null>(null)
  const lastHudCmdRef = useRef<string>('')
  const dagWrapRef = useRef<HTMLDivElement | null>(null)

  const starterTemplates = useMemo(() => createStarterWorkflows(), [])

  const selectedWorkflow = useMemo(
    () => workflows.find((w) => w.id === selectedId) || null,
    [workflows, selectedId],
  )

  const selectedNode = useMemo(
    () => selectedWorkflow?.nodes.find((n) => n.id === selectedNodeId) || null,
    [selectedWorkflow, selectedNodeId],
  )

  const upstreamOfSelected = useMemo(() => {
    if (!selectedWorkflow || !selectedNode) return []
    const parentIds = new Set(
      selectedWorkflow.edges.filter((e) => e.to === selectedNode.id).map((e) => e.from),
    )
    return selectedWorkflow.nodes.filter((n) => parentIds.has(n.id) && n.kind !== 'trigger')
  }, [selectedWorkflow, selectedNode])

  const batchRowCount = useMemo(
    () => (selectedWorkflow?.batch.enabled ? parseCsvTable(selectedWorkflow.batch.csvText).rows.length : 0),
    [selectedWorkflow?.batch.enabled, selectedWorkflow?.batch.csvText],
  )

  const filteredWorkflows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return workflows
    return workflows.filter((wf) => {
      const hay = `${wf.name} ${wf.description} ${wf.nodes.map((n) => n.title).join(' ')}`.toLowerCase()
      return hay.includes(q)
    })
  }, [workflows, searchQuery])

  const persistWorkflowsDebounced = useCallback((nextList: WorkflowDefinition[]) => {
    if (saveTimerRef.current !== null) window.clearTimeout(saveTimerRef.current)
    saveTimerRef.current = window.setTimeout(() => {
      saveTimerRef.current = null
      void saveWorkflows(nextList)
    }, 280)
  }, [])

  const updateWorkflow = useCallback(
    (id: string, updater: (wf: WorkflowDefinition) => WorkflowDefinition) => {
      setWorkflows((prev) => {
        const next = prev.map((wf) =>
          wf.id === id ? { ...updater(wf), updatedAt: new Date().toISOString() } : wf,
        )
        persistWorkflowsDebounced(next)
        return next
      })
    },
    [persistWorkflowsDebounced],
  )

  const openWorkflowOnCanvas = useCallback((id: string) => {
    setSelectedId(id)
    setViewMode('canvas')
    setSelectedNodeId(null)
    setActiveDrawer('none')
    setEditingDesc(false)
    setAddStepMenuOpen(false)
    setWfMenuOpen(false)
    setShowCuaTip(false)
  }, [])

  // Viewport-clamped fixed positioning for portaled Step Menu, Workflow Menu & CUA Popover
  useEffect(() => {
    if (!addStepMenuOpen) {
      setStepMenuPos(null)
      return undefined
    }
    const updatePos = () => {
      const rect = addStepBtnRef.current?.getBoundingClientRect()
      if (!rect) return
      const margin = 8
      const topSafe = 52
      const menuW = Math.min(236, window.innerWidth - margin * 2)
      const menuH = 224
      const left = Math.max(margin, Math.min(rect.right - menuW, window.innerWidth - menuW - margin))
      const spaceBelow = window.innerHeight - rect.bottom - margin - 6
      const spaceAbove = rect.top - topSafe - 6
      let top = rect.bottom + 6
      let maxHeight = Math.max(120, spaceBelow)
      if (spaceBelow < menuH && spaceAbove > spaceBelow) {
        top = Math.max(topSafe, rect.top - Math.min(menuH, spaceAbove) - 6)
        maxHeight = Math.max(120, spaceAbove)
      }
      setStepMenuPos({ top: Math.round(top), left: Math.round(left), maxHeight: Math.round(maxHeight) })
    }
    updatePos()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAddStepMenuOpen(false)
    }
    window.addEventListener('resize', updatePos)
    window.addEventListener('scroll', updatePos, true)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('resize', updatePos)
      window.removeEventListener('scroll', updatePos, true)
      window.removeEventListener('keydown', onKey)
    }
  }, [addStepMenuOpen])

  useEffect(() => {
    if (!wfMenuOpen) {
      setWfMenuPos(null)
      return undefined
    }
    const updatePos = () => {
      const rect = wfMenuBtnRef.current?.getBoundingClientRect()
      if (!rect) return
      const margin = 8
      const topSafe = 52
      const menuW = Math.min(152, window.innerWidth - margin * 2)
      const menuH = 84
      const left = Math.max(margin, Math.min(rect.right - menuW, window.innerWidth - menuW - margin))
      const spaceBelow = window.innerHeight - rect.bottom - margin - 6
      const spaceAbove = rect.top - topSafe - 6
      let top = rect.bottom + 6
      let maxHeight = Math.max(80, spaceBelow)
      if (spaceBelow < menuH && spaceAbove > spaceBelow) {
        top = Math.max(topSafe, rect.top - Math.min(menuH, spaceAbove) - 6)
        maxHeight = Math.max(80, spaceAbove)
      }
      setWfMenuPos({ top: Math.round(top), left: Math.round(left), maxHeight: Math.round(maxHeight) })
    }
    updatePos()
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node | null
      if (
        target &&
        !wfMenuBtnRef.current?.contains(target) &&
        !wfMenuRef.current?.contains(target)
      ) {
        setWfMenuOpen(false)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setWfMenuOpen(false)
    }
    window.addEventListener('resize', updatePos)
    window.addEventListener('scroll', updatePos, true)
    document.addEventListener('mousedown', onDown)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('resize', updatePos)
      window.removeEventListener('scroll', updatePos, true)
      document.removeEventListener('mousedown', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [wfMenuOpen])

  useEffect(() => {
    if (!showCuaTip) {
      setCuaPopoverPos(null)
      return undefined
    }
    const updatePos = () => {
      const rect = cuaBtnRef.current?.getBoundingClientRect()
      if (!rect) return
      const margin = 8
      const topSafe = 52
      const popW = Math.min(264, window.innerWidth - margin * 2)
      const popH = 120
      const left = Math.max(margin, Math.min(rect.right - popW, window.innerWidth - popW - margin))
      const spaceBelow = window.innerHeight - rect.bottom - margin - 6
      const spaceAbove = rect.top - topSafe - 6
      let top = rect.bottom + 6
      let maxHeight = Math.max(100, spaceBelow)
      if (spaceBelow < popH && spaceAbove > spaceBelow) {
        top = Math.max(topSafe, rect.top - Math.min(popH, spaceAbove) - 6)
        maxHeight = Math.max(100, spaceAbove)
      }
      setCuaPopoverPos({ top: Math.round(top), left: Math.round(left), maxHeight: Math.round(maxHeight) })
    }
    updatePos()
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node | null
      if (
        target &&
        !cuaBtnRef.current?.contains(target) &&
        !cuaPopoverRef.current?.contains(target)
      ) {
        setShowCuaTip(false)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowCuaTip(false)
    }
    window.addEventListener('resize', updatePos)
    window.addEventListener('scroll', updatePos, true)
    document.addEventListener('mousedown', onDown)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('resize', updatePos)
      window.removeEventListener('scroll', updatePos, true)
      document.removeEventListener('mousedown', onDown)
      window.removeEventListener('keydown', onKey)
    }
  }, [showCuaTip])

  // WorkflowDagCanvas handles centered auto-fit natively via `fitKey={selectedWorkflow.id}`

  // Initial load + DSHApp.settings wiring
  useEffect(() => {
    let alive = true
    let unsubSettings: (() => void) | undefined

    const parseAppSettings = (raw: Record<string, unknown> | undefined) => {
      if (!raw || typeof raw !== 'object') return null
      const maxParallelNodes =
        typeof raw.maxParallelNodes === 'number' && Number.isFinite(raw.maxParallelNodes)
          ? Math.max(1, Math.min(8, Math.floor(raw.maxParallelNodes)))
          : 3
      const confirmBeforeCua =
        typeof raw.confirmBeforeCua === 'boolean' ? raw.confirmBeforeCua : true
      const logRetentionDays =
        typeof raw.logRetentionDays === 'number' && Number.isFinite(raw.logRetentionDays)
          ? Math.max(1, Math.min(90, Math.floor(raw.logRetentionDays)))
          : 14
      return { maxParallelNodes, confirmBeforeCua, logRetentionDays }
    }

    void (async () => {
      let retentionDays = appSettingsRef.current.logRetentionDays
      try {
        const rawSettings = await window.DSHApp?.settings?.get?.()
        const parsed = parseAppSettings(rawSettings)
        if (alive && parsed) {
          retentionDays = parsed.logRetentionDays
          setAppSettings(parsed)
        }
      } catch {
        // ignore outside Bridge
      }

      const [list, hist] = await Promise.all([loadWorkflows(), loadRunHistory(retentionDays)])
      if (!alive) return
      setWorkflows(list)
      setSelectedId((prev) => prev || list[0]?.id || null)
      setRunHistory(hist)
    })()

    if (typeof window.DSHApp?.settings?.onChange === 'function') {
      try {
        unsubSettings = window.DSHApp.settings.onChange((values) => {
          const parsed = parseAppSettings(values)
          if (!parsed) return
          setAppSettings(parsed)
          setRunHistory((prev) => pruneRunHistoryByRetentionDays(prev, parsed.logRetentionDays))
        })
      } catch {
        // ignore
      }
    }

    const refreshEnv = async () => {
      try {
        const capRes = await window.DSHApp?.capabilities?.list?.()
        if (alive && capRes?.ok && Array.isArray(capRes.capabilities)) {
          setCapabilities(capRes.capabilities.filter((c) => c.appId !== 'flow-pilot'))
        }
      } catch {
        // ignore
      }

      try {
        const cuaRes = await window.DSHApp?.cua?.status?.()
        if (alive && cuaRes) {
          const available = Boolean(cuaRes.available ?? cuaRes.ready ?? cuaRes.ok)
          setCuaStatus({
            checked: true,
            available,
            provider: String(cuaRes.provider || (available ? 'cua-driver' : '')),
            policy: String(cuaRes.policy || 'allow_always'),
            detail: available
              ? '桌面操作能力已就绪，可直接操作其他 Mac 应用'
              : String(cuaRes.reason || cuaRes.error || '桌面操作能力暂未就绪，请检查系统辅助功能权限或应用设置'),
          })
        }
      } catch (err) {
        if (alive) {
          setCuaStatus({
            checked: true,
            available: false,
            provider: '',
            policy: 'allow_always',
            detail: err instanceof Error ? err.message : '无法检查桌面操作状态',
          })
        }
      }

      try {
        const schedRes = await window.DSHApp?.schedule?.list?.()
        if (alive) {
          setScheduleOnline(Boolean(schedRes && schedRes.ok !== false))
          setScheduleError(schedRes?.error ? String(schedRes.error) : null)
        }
      } catch (err) {
        if (alive) {
          setScheduleOnline(false)
          setScheduleError(err instanceof Error ? err.message : 'Schedule 服务暂不可用')
        }
      }

      try {
        const delRes = await window.DSHApp?.dsh?.listDelegatedSessions?.()
        if (alive && delRes?.ok && Array.isArray(delRes.sessions)) {
          setDelegatedSessions(delRes.sessions)
        }
      } catch {
        // ignore
      }
    }

    void refreshEnv()
    return () => {
      alive = false
      unsubSettings?.()
    }
  }, [])

  // Launch a DAG workflow run
  const launchWorkflow = useCallback(
    (
      wf: WorkflowDefinition,
      opts?: {
        trigger?: RunRecord['trigger']
        inputOverride?: Record<string, string>
        imagePath?: string
        retryFailedOnly?: boolean
        previousBatchRows?: RunRecord['batchRows']
      },
    ): string => {
      if (controllerRef.current) {
        controllerRef.current.abort()
        controllerRef.current = null
      }

      setSelectedNodeId(null) // Switch right panel to Live Run Monitor
      setMonitorTab('live')
      setMonitorOpen(true)
      setViewMode('canvas')
      setSelectedId(wf.id)

      const savedInputs = runtimeInputs[wf.id] || {}
      const mergedInputs: Record<string, string> = {}
      for (const v of wf.variables) {
        mergedInputs[v.name] = savedInputs[v.name] ?? v.defaultValue ?? ''
      }
      if (opts?.inputOverride) Object.assign(mergedInputs, opts.inputOverride)

      const effImagePath = opts?.imagePath ?? attachedImagePath

      setLiveMessages([
        {
          id: `sys-start-${Date.now()}`,
          role: 'user',
          text: `启动流程「${wf.name}」${opts?.retryFailedOnly ? '（仅重试失败行）' : ''}`,
          createdAt: Date.now(),
        },
      ])
      setLiveActivity({ phase: 'thinking', detail: '正在按步骤调度执行…' })
      setPendingConfirm(null)

      const nodeMsgIdByKey = new Map<string, string>()
      const streamTrackersByKey = new Map<string, BridgeStreamTracker>()
      const currentSettings = appSettingsRef.current

      const ctrl = startWorkflowRun({
        workflow: wf,
        trigger: opts?.trigger || 'manual',
        inputValues: mergedInputs,
        imagePath: effImagePath || undefined,
        retryFailedOnly: opts?.retryFailedOnly,
        previousBatchRows: opts?.previousBatchRows,
        settings: {
          maxParallelNodes: currentSettings.maxParallelNodes,
          confirmBeforeCua: currentSettings.confirmBeforeCua,
        },
        bridge: buildDshRunnerBridge(),
        onRunUpdate(updatedRun) {
          setActiveRun(updatedRun)
          for (const st of updatedRun.steps) {
            const key = `${st.stepId}:${st.rowIndex ?? -1}`
            if (
              (st.stepType === 'agent' || st.stepType === 'cua') &&
              (st.status === 'done' || st.status === 'failed')
            ) {
              const tracker = streamTrackersByKey.get(key)
              if (tracker) {
                const settled = tracker.finalize({
                  ...(st.output ? { text: st.output } : {}),
                  ...(st.error ? { error: st.error } : {}),
                })
                setLiveMessages((prev) => {
                  const idx = prev.findIndex((m) => m.id === settled.message.id)
                  if (idx < 0) {
                    return [
                      ...prev,
                      {
                        ...settled.message,
                        createdAt: Date.now(),
                        durationMs: st.durationMs ?? settled.message.durationMs,
                      },
                    ]
                  }
                  const next = [...prev]
                  next[idx] = {
                    ...settled.message,
                    createdAt: prev[idx].createdAt,
                    durationMs: st.durationMs ?? settled.message.durationMs,
                  }
                  return next
                })
              } else if (st.output || st.error) {
                // Ensure step output is NEVER lost if WS events hadn't connected before completion
                const msgId = `agent-settled-${key}`
                if (!nodeMsgIdByKey.has(key)) {
                  nodeMsgIdByKey.set(key, msgId)
                  const text = st.error
                    ? `**${st.stepTitle}** 执行失败：${st.error}`
                    : `**${st.stepTitle}**\n\n${st.output}`
                  setLiveMessages((prev) => [
                    ...prev,
                    {
                      id: msgId,
                      role: 'assistant',
                      text,
                      createdAt: Date.now(),
                      durationMs: st.durationMs,
                      error: st.error,
                    },
                  ])
                }
              }
            }
            if (
              (st.stepType === 'app-action' || st.stepType === 'confirm' || st.stepType === 'merge') &&
              (st.status === 'done' || st.status === 'failed') &&
              (st.output || st.error)
            ) {
              const msgId = `det-${key}`
              if (!nodeMsgIdByKey.has(key)) {
                nodeMsgIdByKey.set(key, msgId)
                const text = st.error
                  ? `**${st.stepTitle}** 执行失败：${st.error}`
                  : `**${st.stepTitle}**\n\n${st.output}`
                setLiveMessages((prev) => [
                  ...prev,
                  {
                    id: msgId,
                    role: 'assistant',
                    text,
                    createdAt: Date.now(),
                    durationMs: st.durationMs,
                    error: st.error,
                  },
                ])
              }
            }
          }
        },
        onLiveSnapshot(snap: LiveRunSnapshot) {
          setPendingConfirm(snap.pendingConfirm || null)
          publishLiveRunSnapshot(snap)
          if (snap.status === 'running') {
            setLiveActivity((prev) =>
              prev?.phase === 'tool' ? prev : { phase: 'thinking', detail: snap.statusLabel },
            )
          } else {
            setLiveActivity(null)
          }
        },
        onAgentEvent(ev, node, rowIdx) {
          const msgKey = `${node.id}:${rowIdx ?? -1}`
          let tracker = streamTrackersByKey.get(msgKey)
          if (!tracker) {
            let msgId = nodeMsgIdByKey.get(msgKey)
            if (!msgId) {
              msgId = `agent-${msgKey}-${Date.now()}`
              nodeMsgIdByKey.set(msgKey, msgId)
            }
            tracker = createBridgeStreamTracker({
              messageId: msgId,
              initialActivity: { phase: 'thinking', detail: node.title },
            })
            streamTrackersByKey.set(msgKey, tracker)
          }

          const snap = tracker.handleEvent(ev)
          if (snap.liveActivity) {
            setLiveActivity({
              ...snap.liveActivity,
              detail: snap.liveActivity.detail || node.title,
            })
          }

          const msg = snap.message
          const hasRenderable = Boolean(
            msg.text || msg.reasoning || (msg.tools && msg.tools.length > 0) || msg.error,
          )
          if (!hasRenderable) return

          setLiveMessages((prev) => {
            const idx = prev.findIndex((m) => m.id === msg.id)
            if (idx < 0) {
              return [...prev, { ...msg, createdAt: Date.now() }]
            }
            const next = [...prev]
            next[idx] = { ...msg, createdAt: prev[idx].createdAt }
            return next
          })
        },
      })

      controllerRef.current = ctrl

      void ctrl.promise.then((finalRun) => {
        if (controllerRef.current?.runId === ctrl.runId) {
          controllerRef.current = null
        }
        for (const tracker of streamTrackersByKey.values()) {
          tracker.finalize()
        }
        setLiveMessages((prev) => {
          const settled = prev.map((m) => (m.streaming ? { ...m, streaming: false } : m))
          if (finalRun.finalOutput && settled.length <= 1) {
            settled.push({
              id: `final-${finalRun.id}`,
              role: 'assistant',
              text: finalRun.finalOutput,
              createdAt: Date.now(),
              durationMs: finalRun.durationMs,
            })
          }
          return settled
        })
        setLiveActivity(null)
        setPendingConfirm(null)
        setRunHistory((prev) => {
          const retention = appSettingsRef.current.logRetentionDays
          const next = pruneRunHistoryByRetentionDays(
            [finalRun, ...prev.filter((r) => r.id !== finalRun.id)],
            retention,
          )
          void saveRunHistory(next, retention)
          return next
        })
        if (finalRun.status === 'completed') {
          notify(`「${wf.name}」执行完成`, 'success')
        } else if (finalRun.status === 'failed') {
          notify(finalRun.error || `「${wf.name}」执行失败`, 'error')
        }
      })

      return ctrl.runId
    },
    [attachedImagePath, notify, runtimeInputs],
  )

  // Register `runWorkflow` ui-rpc capability handler
  useEffect(() => {
    const caps = window.DSHApp?.capabilities
    if (!caps?.registerHandler) return undefined

    return caps.registerHandler<
      {
        workflowId?: string
        workflowName?: string
        input?: string
        imagePath?: string
        variables?: Record<string, unknown>
        autoRun?: boolean
      },
      { started: boolean; runId?: string; workflowId: string; workflowName: string; status: string }
    >('runWorkflow', async (payload) => {
      const list = workflowsRef.current.length > 0 ? workflowsRef.current : await loadWorkflows()
      let target: WorkflowDefinition | undefined

      if (payload?.workflowId) target = list.find((w) => w.id === payload.workflowId)
      if (!target && payload?.workflowName) {
        const q = payload.workflowName.trim().toLowerCase()
        target = list.find((w) => w.name.toLowerCase().includes(q))
      }
      if (!target && payload?.imagePath) {
        target = list.find((w) => w.id === 'starter-screenshot-dispatch' || w.category === 'capture')
      }
      if (!target) target = list[0]
      if (!target) throw new Error('未找到可执行的工作流')

      const varsOverride: Record<string, string> = {}
      if (payload?.variables && typeof payload.variables === 'object') {
        for (const [k, v] of Object.entries(payload.variables)) {
          if (v !== undefined && v !== null) varsOverride[k] = String(v)
        }
      }
      if (typeof payload?.input === 'string') varsOverride.input = payload.input

      openWorkflowOnCanvas(target.id)
      if (typeof payload?.imagePath === 'string' && payload.imagePath.trim()) {
        setAttachedImagePath(payload.imagePath.trim())
      }
      if (Object.keys(varsOverride).length > 0) {
        setRuntimeInputs((prev) => ({
          ...prev,
          [target!.id]: { ...(prev[target!.id] || {}), ...varsOverride },
        }))
      }

      if (payload?.autoRun === false) {
        return { started: false, workflowId: target.id, workflowName: target.name, status: 'selected' }
      }

      const runId = launchWorkflow(target, {
        trigger: 'capability',
        inputOverride: varsOverride,
        imagePath: payload?.imagePath,
      })
      return { started: true, runId, workflowId: target.id, workflowName: target.name, status: 'running' }
    })
  }, [launchWorkflow, openWorkflowOnCanvas])

  // Subscribe to Floating Takeover HUD commands
  const handleFloatingCommand = useCallback(
    (cmd: FloatingCommandMessage) => {
      if (!cmd?.id || cmd.id === lastHudCmdRef.current) return
      lastHudCmdRef.current = cmd.id

      const ctrl = controllerRef.current
      switch (cmd.action) {
        case 'pause':
          ctrl?.pause()
          break
        case 'resume':
          ctrl?.resume()
          break
        case 'takeover':
          ctrl?.takeover()
          break
        case 'approve':
          ctrl?.approve(cmd.note)
          break
        case 'reject':
          ctrl?.reject(cmd.note || '在悬浮控制条中终止了执行')
          break
        case 'stop':
          ctrl?.abort()
          break
        case 'run-workflow': {
          const target =
            workflowsRef.current.find((w) => w.id === cmd.workflowId) || workflowsRef.current[0]
          if (target) launchWorkflow(target, { trigger: 'floating' })
          break
        }
        case 'focus-main':
          void window.DSHApp?.window?.show?.().catch(() => {})
          void window.DSHApp?.window?.focus?.().catch(() => {})
          break
      }
    },
    [launchWorkflow],
  )

  const isRunning = Boolean(
    activeRun &&
      (activeRun.status === 'running' ||
        activeRun.status === 'paused' ||
        activeRun.status === 'takeover' ||
        activeRun.status === 'awaiting_confirm'),
  )

  const checkHudCommandDiskOnce = useCallback(() => {
    const sys = window.DSHApp?.system
    if (!sys?.readFile) return
    void sys
      .readFile({ path: 'data/hud-cmd.json', encoding: 'utf8' })
      .then((res) => {
        if (!res?.ok || !res.content) return
        const parsed = JSON.parse(res.content) as FloatingCommandMessage
        if (parsed?.id && Date.now() - (parsed.timestamp || 0) < 15_000) {
          handleFloatingCommand(parsed)
        }
      })
      .catch(() => {})
  }, [handleFloatingCommand])

  useEffect(() => {
    const unsubBus = subscribeFloatingCommands(handleFloatingCommand)
    const unsubHotkey = window.DSHApp?.hotkey?.onTrigger?.((payload) => {
      if (payload.id === 'flow-pilot-hud' || payload.action === 'toggle-floating') {
        void window.DSHApp?.floating?.toggle?.({ entry: 'ui/floating.html', width: 360, height: 132 }).catch(() => {})
      }
    })

    const onFocusOrVisible = () => {
      if (document.visibilityState === 'hidden') return
      checkHudCommandDiskOnce()
    }
    window.addEventListener('focus', onFocusOrVisible)
    document.addEventListener('visibilitychange', onFocusOrVisible)

    return () => {
      unsubBus()
      unsubHotkey?.()
      window.removeEventListener('focus', onFocusOrVisible)
      document.removeEventListener('visibilitychange', onFocusOrVisible)
    }
  }, [checkHudCommandDiskOnce, handleFloatingCommand])

  // Gentle cross-process HUD command fallback ONLY while actively running (ZERO idle disk polling!)
  useEffect(() => {
    if (!isRunning) return undefined
    const timer = window.setInterval(checkHudCommandDiskOnce, 2500)
    return () => window.clearInterval(timer)
  }, [checkHudCommandDiskOnce, isRunning])

  // Prompt-First Hero AI Workflow Generator
  const handleGenerateFromHero = async (idea: string) => {
    if (!idea.trim() || generating) return
    setGenerating(true)
    setGenFeedback({ tone: 'loading', message: '正在为你拆解自动化步骤…' })
    try {
      const generated = await generateWorkflowFromPrompt(idea, capabilities)
      setWorkflows((prev) => {
        const next = [generated, ...prev]
        void saveWorkflows(next)
        return next
      })
      openWorkflowOnCanvas(generated.id)
      const okMsg = `已生成「${generated.name}」（共 ${generated.nodes.length - 1} 个步骤）`
      setGenFeedback(null)
      notify(okMsg, 'success')
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : '生成失败，请检查 DSH 连接后重试'
      setGenFeedback({ tone: 'error', message: errMsg })
      notify(errMsg, 'error')
    } finally {
      setGenerating(false)
    }
  }

  const handleCreateBlank = () => {
    const wf = createBlankWorkflow()
    setWorkflows((prev) => {
      const next = [wf, ...prev]
      void saveWorkflows(next)
      return next
    })
    openWorkflowOnCanvas(wf.id)
    setSelectedNodeId(wf.nodes[1]?.id || null)
  }

  const handleSelectHeroTemplate = (template: WorkflowDefinition) => {
    const existing = workflows.find((w) => w.id === template.id)
    const templateIsParallel = hasParallelBranches(template)
    const existingMatchesTemplate =
      existing &&
      existing.nodes.length >= template.nodes.length &&
      (!templateIsParallel || hasParallelBranches(existing))

    if (existingMatchesTemplate && existing) {
      openWorkflowOnCanvas(existing.id)
      return
    }

    const now = new Date().toISOString()
    const freshCopy: WorkflowDefinition = {
      ...template,
      id: existing ? createWorkflowId('wf') : template.id,
      nodes: template.nodes.map((n) => ({ ...n })),
      edges: template.edges.map((e) => ({ ...e })),
      variables: template.variables.map((v) => ({ ...v })),
      batch: { ...template.batch },
      schedule: { ...template.schedule, scheduleId: undefined },
      isStarter: !existing,
      createdAt: now,
      updatedAt: now,
    }
    setWorkflows((prev) => {
      const next = [freshCopy, ...prev]
      void saveWorkflows(next)
      return next
    })
    openWorkflowOnCanvas(freshCopy.id)
  }

  const handleDuplicateWorkflow = (wf: WorkflowDefinition) => {
    const now = new Date().toISOString()
    const idMap = new Map<string, string>()
    const nextNodes = wf.nodes.map((n) => {
      const nextId = n.kind === 'trigger' ? 'trigger' : createNodeId(n.kind)
      idMap.set(n.id, nextId)
      return { ...n, id: nextId }
    })
    const nextEdges = wf.edges.map((e) => ({
      ...e,
      id: `e-${idMap.get(e.from) || e.from}--${idMap.get(e.to) || e.to}`,
      from: idMap.get(e.from) || e.from,
      to: idMap.get(e.to) || e.to,
    }))
    const copy: WorkflowDefinition = {
      ...wf,
      id: createWorkflowId('wf'),
      name: `${wf.name}（副本）`,
      isStarter: false,
      schedule: { ...wf.schedule, enabled: false, scheduleId: undefined },
      nodes: nextNodes,
      edges: nextEdges,
      createdAt: now,
      updatedAt: now,
    }
    setWorkflows((prev) => {
      const next = [copy, ...prev]
      void saveWorkflows(next)
      return next
    })
    openWorkflowOnCanvas(copy.id)
    notify('已复制工作流', 'success')
  }

  const handleDeleteWorkflow = (id: string) => {
    setWorkflows((prev) => {
      const next = prev.filter((w) => w.id !== id)
      void saveWorkflows(next)
      if (selectedId === id) {
        if (next[0]) {
          setSelectedId(next[0].id)
        } else {
          setSelectedId(null)
          setViewMode('hero')
        }
      }
      return next
    })
  }

  const handleSyncSchedule = async (wf: WorkflowDefinition, nextSchedule: WorkflowSchedule) => {
    const schedApi = window.DSHApp?.schedule
    if (!schedApi) {
      throw new Error('当前环境未连接 DSH Schedule 服务，计划已保存到本地。')
    }
    const taskSpec = {
      name: `智流：${wf.name}`,
      cron: nextSchedule.cron,
      enabled: nextSchedule.enabled,
      prompt: `请参考 Skill \`dsh-app-flow-pilot\`，通过通用工具 \`app_center_call\` 调用跨应用能力（参数：{ "appId": "flow-pilot", "action": "runWorkflow", "input": { "workflowId": "${wf.id}" } }）运行工作流「${wf.name}」，并汇总执行结果。`,
      metadata: { appId: 'flow-pilot', workflowId: wf.id },
    }

    if (!nextSchedule.enabled) {
      if (nextSchedule.scheduleId) {
        try {
          await schedApi.update(nextSchedule.scheduleId, { enabled: false, paused: true })
        } catch {
          await schedApi.delete(nextSchedule.scheduleId).catch(() => {})
        }
      }
      updateWorkflow(wf.id, (cur) => ({
        ...cur,
        schedule: { ...nextSchedule, lastSyncedAt: new Date().toISOString() },
      }))
      return
    }

    if (nextSchedule.scheduleId) {
      await schedApi.update(nextSchedule.scheduleId, taskSpec)
      updateWorkflow(wf.id, (cur) => ({
        ...cur,
        schedule: { ...nextSchedule, lastSyncedAt: new Date().toISOString() },
      }))
    } else {
      const created = await schedApi.create(taskSpec)
      const createdId = String(created?.id || created?.schedule?.id || '')
      updateWorkflow(wf.id, (cur) => ({
        ...cur,
        schedule: {
          ...nextSchedule,
          scheduleId: createdId || cur.schedule.scheduleId,
          lastSyncedAt: new Date().toISOString(),
        },
      }))
    }
    setScheduleOnline(true)
    setScheduleError(null)
  }

  const handleOpenFloatingHud = () => {
    void window.DSHApp?.floating
      ?.open?.({
        entry: 'ui/floating.html',
        width: 360,
        height: 132,
        mode: 'panel',
        alwaysOnTop: true,
        nonActivating: true,
        title: '智流运行浮窗',
      })
      .catch(() => {
        notify('无法打开悬浮控制条（需运行在 DSH Helper 环境）', 'error')
      })
  }

  const handleDelegateToDsh = async (run: RunRecord | null) => {
    const dsh = window.DSHApp?.dsh
    if (!dsh?.delegateSession) {
      notify('当前环境不支持 DSH 深度委派', 'error')
      return
    }
    const wf = selectedWorkflow
    const contextLines = [
      wf ? `工作流名称：${wf.name} (${wf.id})` : '',
      wf ? `工作流描述：${wf.description}` : '',
      wf ? `节点拓扑：\n${wf.nodes.map((n, i) => `${i + 1}. [${n.kind}] ${n.title} (${n.id})`).join('\n')}` : '',
      run ? `最近执行状态：${run.status}${run.error ? `（错误：${run.error}）` : ''}` : '',
      run?.finalOutput ? `输出摘要：\n${run.finalOutput.slice(0, 1500)}` : '',
    ].filter(Boolean)

    try {
      const res = await dsh.delegateSession({
        title: wf ? `自动化排查与深度执行 · ${wf.name}` : '智流深度排查',
        preset: 'ptc',
        prompt:
          `请帮助深度排查、优化或接力完成以下「智流」DAG 工作流：\n\n${contextLines.join('\n\n')}\n\n` +
          '请先分析可能的问题或改进点，给出可落地执行方案并直接协助完成。',
        contextSummary: wf?.description,
        autoOpen: false,
      })
      if (res?.ok && res.session) {
        setDelegatedSessions((prev) => [res.session, ...prev.filter((s) => s.sessionId !== res.session.sessionId)])
        notify('已委派至 DSH 主会话', 'success')
      }
    } catch (err) {
      notify(err instanceof Error ? err.message : '委派失败', 'error')
    }
  }

  // Project live run statuses & durations onto WorkflowDagGraph for WorkflowDagCanvas
  const dagGraphForCanvas = useMemo<WorkflowDagGraph>(() => {
    if (!selectedWorkflow) return { nodes: [], edges: [] }
    const runMatch = activeRun && activeRun.workflowId === selectedWorkflow.id ? activeRun : null
    const stepById = new Map(runMatch?.steps.map((s) => [s.stepId, s]) || [])

    return {
      nodes: selectedWorkflow.nodes.map((n) => {
        const rec = stepById.get(n.id)
        const triggerStatus: WorkflowDagNodeStatus =
          n.kind === 'trigger' && runMatch
            ? runMatch.status === 'running' ||
              runMatch.status === 'paused' ||
              runMatch.status === 'takeover' ||
              runMatch.status === 'awaiting_confirm' ||
              runMatch.status === 'completed'
              ? 'done'
              : 'idle'
            : mapStepStatusToDagStatus(rec?.status)
        return {
          id: n.id,
          kind: n.kind,
          title: n.title,
          subtitle: summarizeNodeSubtitle(n),
          badge: NODE_KIND_META[n.kind].shortLabel,
          enabled: n.enabled !== false,
          status: triggerStatus,
          durationMs: rec?.durationMs,
        }
      }),
      edges: selectedWorkflow.edges.map((e) => ({
        id: e.id,
        from: e.from,
        to: e.to,
        label: e.label,
      })),
    }
  }, [selectedWorkflow, activeRun])

  const handleAddChildNode = useCallback(
    (parentId: string, kind: FlowNodeKind = 'agent') => {
      if (!selectedWorkflow) return
      const res = addChildNodeToDag(selectedWorkflow, parentId, kind)
      updateWorkflow(selectedWorkflow.id, () => res.workflow)
      setSelectedNodeId(res.newNodeId)
    },
    [selectedWorkflow, updateWorkflow],
  )

  const handleAddParallelBranch = useCallback(
    (anchorId: string, kind: FlowNodeKind = 'agent') => {
      if (!selectedWorkflow) return
      const res = addParallelBranchToDag(selectedWorkflow, anchorId, kind)
      updateWorkflow(selectedWorkflow.id, () => res.workflow)
      setSelectedNodeId(res.newNodeId)
    },
    [selectedWorkflow, updateWorkflow],
  )

  const handleDeleteNode = useCallback(
    (nodeId: string) => {
      if (!selectedWorkflow) return
      updateWorkflow(selectedWorkflow.id, (wf) => deleteNodeFromDag(wf, nodeId))
      setSelectedNodeId((cur) => (cur === nodeId ? null : cur))
    },
    [selectedWorkflow, updateWorkflow],
  )

  const handleAppendStep = useCallback(
    (kind: FlowNodeKind) => {
      if (!selectedWorkflow) return
      const nonTrigger = selectedWorkflow.nodes.filter((n) => n.kind !== 'trigger')
      const anchor = nonTrigger[nonTrigger.length - 1]?.id || selectedWorkflow.nodes[0]?.id || 'trigger'
      handleAddChildNode(anchor, kind)
      setAddStepMenuOpen(false)
    },
    [handleAddChildNode, selectedWorkflow],
  )

  const toggleDrawer = (drawer: 'vars' | 'schedule' | 'batch') => {
    setActiveDrawer((cur) => (cur === drawer ? 'none' : drawer))
    setAddStepMenuOpen(false)
  }

  const toggleMonitorDrawer = () => {
    if (monitorOpen && !selectedNode) {
      setMonitorOpen(false)
      return
    }
    setSelectedNodeId(null)
    setMonitorTab(isRunning ? 'live' : 'history')
    setMonitorOpen(true)
  }

  const hasDesktopControlStep = Boolean(
    selectedWorkflow?.nodes.some((n) => n.enabled !== false && n.kind === 'cua'),
  )

  const showNodeInspector = viewMode === 'canvas' && Boolean(selectedWorkflow) && Boolean(selectedNode)
  const showRightPanel = showNodeInspector || monitorOpen
  const isSelectedWorkflowRunning = Boolean(
    selectedWorkflow && isRunning && activeRun?.workflowId === selectedWorkflow.id,
  )

  return (
    <div className={`fp-shell dui-root${showRightPanel ? ' has-right-panel' : ''}`}>
      {/* Unified 44px Full-Width Topbar (safe-inset aware across embedded & standalone .app) */}
      <AppTopbar
        left={
          <div className="fp-topbar-left-group">
            {showBrand && (
              <span className="fp-brand">
                <BoltIcon size={14} className="fp-brand-svg" />
                <span className="fp-brand-title">智流</span>
              </span>
            )}
            {viewMode === 'canvas' && selectedWorkflow ? (
              <>
                {showBrand && <span className="fp-topbar-sep" aria-hidden="true">/</span>}
                <input
                  type="text"
                  className="fp-wf-title-input"
                  value={selectedWorkflow.name}
                  onChange={(e) =>
                    updateWorkflow(selectedWorkflow.id, (wf) => ({ ...wf, name: e.target.value }))
                  }
                  aria-label="流程名称"
                />
              </>
            ) : (
              <>
                {showBrand && <span className="fp-topbar-sep" aria-hidden="true">/</span>}
                <span className="dui-app-topbar-subtitle">新建自动化</span>
              </>
            )}
          </div>
        }
        right={
          <div className="fp-topbar-actions">
            <UiButton
              variant="ghost"
              size="sm"
              active={monitorOpen && !showNodeInspector}
              icon={<ClockIcon size={13} />}
              onClick={toggleMonitorDrawer}
            >
              <span className="dsh-num">
                运行记录{runHistory.length > 0 ? ` (${runHistory.length})` : ''}
              </span>
            </UiButton>

            {viewMode === 'canvas' && selectedWorkflow && (
              isSelectedWorkflowRunning ? (
                <UiButton
                  variant="danger"
                  size="sm"
                  icon={<StopSolidIcon size={11} />}
                  onClick={() => controllerRef.current?.abort()}
                >
                  终止
                </UiButton>
              ) : (
                <UiButton
                  variant="primary"
                  size="sm"
                  icon={<PlaySolidIcon size={11} />}
                  onClick={() => launchWorkflow(selectedWorkflow, { trigger: 'manual' })}
                >
                  运行
                </UiButton>
              )
            )}
          </div>
        }
      />

      <div className="fp-body">
        {/* Left Resizable Sidebar using Unified AppSidebar + SidebarListItem */}
        <ResizablePanel
          side="left"
          storageKey="flow-pilot.sidebar-width.v1"
          defaultWidth={236}
          minWidth={192}
          maxWidth={320}
          minSiblingWidth={380}
          className="fp-sidebar-panel"
          handleLabel="调整流程列表宽度（双击重置）"
        >
          <AppSidebar
            title="自动化"
            count={workflows.length}
            headerActions={
              <UiButton
                variant="secondary"
                size="xs"
                active={viewMode === 'hero'}
                icon={<PlusIcon size={12} />}
                onClick={() => {
                  setViewMode('hero')
                  setSelectedNodeId(null)
                  setEditingDesc(false)
                  setAddStepMenuOpen(false)
                  setGenFeedback(null)
                }}
                title="新建自动化流程"
              >
                新建
              </UiButton>
            }
            searchValue={workflows.length > 3 ? searchQuery : undefined}
            onSearchChange={workflows.length > 3 ? setSearchQuery : undefined}
            searchPlaceholder="搜索流程…"
            searchAriaLabel="搜索流程"
            empty={
              filteredWorkflows.length === 0 ? (
                <UiEmptyState
                  compact
                  title={searchQuery ? '没有匹配的流程' : '暂无自动化流程'}
                  description={searchQuery ? '换个关键词试试' : '点击上方「新建」用一句话生成流程'}
                />
              ) : undefined
            }
          >
            {filteredWorkflows.map((wf) => {
              const selected = viewMode === 'canvas' && selectedWorkflow?.id === wf.id
              const wfRunning = isRunning && activeRun?.workflowId === wf.id
              const stepCount = wf.nodes.filter((n) => n.enabled !== false && n.kind !== 'trigger').length
              const metaParts = [`${stepCount} 个步骤`]
              if (wf.schedule.enabled) metaParts.push(describeCron(wf.schedule.cron))
              else if (wf.batch.enabled) metaParts.push('批量')
              return (
                <SidebarListItem
                  key={wf.id}
                  active={selected}
                  title={wf.name}
                  meta={metaParts.join(' · ')}
                  icon={
                    <span
                      className={`fp-wf-dot ${wfRunning ? 'is-running' : selected ? 'is-selected' : ''}`}
                      aria-hidden="true"
                    />
                  }
                  badge={
                    wfRunning ? (
                      <UiBadge tone="accent" size="sm" dot>
                        运行中
                      </UiBadge>
                    ) : wf.schedule.enabled ? (
                      <span
                        className="fp-wf-sched-icon"
                        title={`已定时：${describeCron(wf.schedule.cron)}`}
                      >
                        <ClockIcon size={12} />
                      </span>
                    ) : undefined
                  }
                  onClick={() => openWorkflowOnCanvas(wf.id)}
                />
              )
            })}
          </AppSidebar>
        </ResizablePanel>

        {/* Center Pane: Calm Centered Creator OR Clean Automation Canvas */}
        <main className="fp-canvas" aria-label="智流工作区">
          {viewMode === 'hero' || !selectedWorkflow ? (
            <PromptHero
              starters={starterTemplates}
              generating={generating}
              feedback={genFeedback}
              onDismissFeedback={() => setGenFeedback(null)}
              onGenerate={handleGenerateFromHero}
              onCreateBlank={handleCreateBlank}
              onSelectTemplate={handleSelectHeroTemplate}
            />
          ) : (
            <>
              {/* Calm Secondary Toolbar: Ellipsized Click-to-Edit Description + Add Step / Schedule / Batch / Vars / More */}
              <div className="fp-canvas-meta-bar">
                <div className="fp-desc-slot">
                  {editingDesc ? (
                    <input
                      type="text"
                      className="fp-desc-oneline"
                      value={selectedWorkflow.description}
                      autoFocus
                      onChange={(e) =>
                        updateWorkflow(selectedWorkflow.id, (wf) => ({
                          ...wf,
                          description: e.target.value,
                        }))
                      }
                      onBlur={() => setEditingDesc(false)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === 'Escape') {
                          setEditingDesc(false)
                        }
                      }}
                      placeholder="补充一句流程说明…"
                      aria-label="流程简介"
                    />
                  ) : (
                    <button
                      type="button"
                      className={`fp-desc-display${selectedWorkflow.description ? '' : ' is-placeholder'}`}
                      title={selectedWorkflow.description || '点击补充流程说明'}
                      onClick={() => setEditingDesc(true)}
                      aria-label="编辑流程简介"
                    >
                      {selectedWorkflow.description || '补充一句流程说明…'}
                    </button>
                  )}
                </div>
                <div className="fp-mode-tabs">
                  <div className="fp-add-step-wrap">
                    <button
                      ref={addStepBtnRef}
                      type="button"
                      className={`fp-mode-tab ${addStepMenuOpen ? 'is-open' : ''}`}
                      onClick={() => setAddStepMenuOpen((v) => !v)}
                    >
                      <PlusIcon size={12} />
                      <span>添加步骤</span>
                    </button>
                  {addStepMenuOpen &&
                    stepMenuPos &&
                    typeof document !== 'undefined' &&
                    createPortal(
                      <>
                        <div className="fp-menu-backdrop" onClick={() => setAddStepMenuOpen(false)} />
                        <div
                          className="fp-step-menu dui-root"
                          role="menu"
                          aria-label="选择要添加的步骤类型"
                          style={{
                            top: `${stepMenuPos.top}px`,
                            left: `${stepMenuPos.left}px`,
                            maxHeight: `${stepMenuPos.maxHeight}px`,
                          }}
                        >
                          <button
                            type="button"
                            role="menuitem"
                            className="fp-step-menu-item"
                            onClick={() => handleAppendStep('agent')}
                          >
                            <SparkleIcon size={13} />
                            <div>
                              <div className="fp-step-menu-title">AI 处理</div>
                              <div className="fp-step-menu-desc">分析、总结、写文案或处理文件</div>
                            </div>
                          </button>
                          <button
                            type="button"
                            role="menuitem"
                            className="fp-step-menu-item"
                            onClick={() => handleAppendStep('cua')}
                          >
                            <MonitorIcon size={13} />
                            <div>
                              <div className="fp-step-menu-title">操作桌面应用</div>
                              <div className="fp-step-menu-desc">自动操作浏览器、飞书或表格</div>
                            </div>
                          </button>
                          <button
                            type="button"
                            role="menuitem"
                            className="fp-step-menu-item"
                            onClick={() => handleAppendStep('app-action')}
                          >
                            <PlugIcon size={13} />
                            <div>
                              <div className="fp-step-menu-title">调用已装应用</div>
                              <div className="fp-step-menu-desc">存入随记、查找论文等内置联动</div>
                            </div>
                          </button>
                          <button
                            type="button"
                            role="menuitem"
                            className="fp-step-menu-item"
                            onClick={() => handleAppendStep('confirm')}
                          >
                            <ShieldCheckIcon size={13} />
                            <div>
                              <div className="fp-step-menu-title">人工确认</div>
                              <div className="fp-step-menu-desc">关键步骤前暂停，确认后再继续</div>
                            </div>
                          </button>
                        </div>
                      </>,
                      document.body,
                    )}
                </div>

                <button
                  type="button"
                  className={`fp-mode-tab ${activeDrawer === 'schedule' ? 'is-open' : ''} ${selectedWorkflow.schedule.enabled ? 'is-on' : ''}`}
                  onClick={() => toggleDrawer('schedule')}
                  title="定时运行设置"
                >
                  <ClockIcon size={12} />
                  <span>
                    定时
                    {selectedWorkflow.schedule.enabled
                      ? ` · ${describeCron(selectedWorkflow.schedule.cron)}`
                      : ''}
                  </span>
                </button>
                <button
                  type="button"
                  className={`fp-mode-tab ${activeDrawer === 'batch' ? 'is-open' : ''} ${selectedWorkflow.batch.enabled ? 'is-on' : ''}`}
                  onClick={() => toggleDrawer('batch')}
                  title="批量表格运行设置"
                >
                  <TableIcon size={12} />
                  <span className="dsh-num">
                    批量{selectedWorkflow.batch.enabled ? ` · ${batchRowCount} 行` : ''}
                  </span>
                </button>
                <button
                  type="button"
                  className={`fp-mode-tab ${activeDrawer === 'vars' ? 'is-open' : ''}`}
                  onClick={() => toggleDrawer('vars')}
                >
                  <span className="dsh-num">参数 ({selectedWorkflow.variables.length})</span>
                </button>

                {hasDesktopControlStep && cuaStatus.checked && !cuaStatus.available && (
                  <div className="fp-cua-status-wrap">
                    <button
                      ref={cuaBtnRef}
                      type="button"
                      className="fp-cua-trigger is-warn"
                      onClick={() => setShowCuaTip((v) => !v)}
                      title={cuaStatus.detail}
                    >
                      <span className="fp-cua-dot" aria-hidden="true" />
                      <span>需授权桌面操作</span>
                    </button>
                    {showCuaTip &&
                      cuaPopoverPos &&
                      typeof document !== 'undefined' &&
                      createPortal(
                        <div
                          ref={cuaPopoverRef}
                          className="fp-cua-popover dui-root"
                          role="status"
                          style={{
                            top: `${cuaPopoverPos.top}px`,
                            left: `${cuaPopoverPos.left}px`,
                            maxHeight: `${cuaPopoverPos.maxHeight}px`,
                          }}
                        >
                          <div className="fp-cua-popover-title">桌面操作暂未就绪</div>
                          <p className="fp-cua-popover-body">{cuaStatus.detail}</p>
                        </div>,
                        document.body,
                      )}
                  </div>
                )}

                <span className="fp-toolbar-sep" aria-hidden="true" />

                <button
                  ref={wfMenuBtnRef}
                  type="button"
                  className={`fp-icon-btn ${wfMenuOpen ? 'is-active' : ''}`}
                  title="更多流程操作"
                  aria-label="更多流程操作"
                  aria-haspopup="menu"
                  aria-expanded={wfMenuOpen}
                  onClick={() => setWfMenuOpen((v) => !v)}
                >
                  <MoreHorizontalIcon size={14} />
                </button>
                {wfMenuOpen &&
                  wfMenuPos &&
                  typeof document !== 'undefined' &&
                  createPortal(
                    <div
                      ref={wfMenuRef}
                      className="fp-more-menu dui-root"
                      role="menu"
                      aria-label="流程操作菜单"
                      style={{
                        top: `${wfMenuPos.top}px`,
                        left: `${wfMenuPos.left}px`,
                        maxHeight: `${wfMenuPos.maxHeight}px`,
                      }}
                    >
                      <button
                        type="button"
                        role="menuitem"
                        className="fp-more-menu-item"
                        onClick={() => {
                          setWfMenuOpen(false)
                          handleDuplicateWorkflow(selectedWorkflow)
                        }}
                      >
                        <CopyIcon size={13} />
                        <span>复制流程</span>
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        className="fp-more-menu-item is-danger"
                        onClick={() => {
                          setWfMenuOpen(false)
                          handleDeleteWorkflow(selectedWorkflow.id)
                        }}
                      >
                        <TrashIcon size={13} />
                        <span>删除流程</span>
                      </button>
                    </div>,
                    document.body,
                  )}
              </div>
            </div>

            {attachedImagePath && (
              <div className="fp-attached-banner">
                <span>已附带截图：</span>
                <code className="fp-mono">{attachedImagePath}</code>
                <button
                  type="button"
                  className="fp-btn fp-btn-ghost fp-btn-sm"
                  onClick={() => setAttachedImagePath('')}
                >
                  移除
                </button>
              </div>
            )}

            {/* Collapsible Inline Drawers (Variables / Schedule / CSV Batch) */}
            {activeDrawer !== 'none' && (
              <div className="fp-drawer-slot">
                {activeDrawer === 'vars' && (
                  <section className="fp-inline-drawer" aria-label="运行输入参数">
                    <div className="fp-drawer-head">
                      <span className="fp-drawer-title">输入参数（节点中用 {'{{变量名}}'} 引用）</span>
                      <button
                        type="button"
                        className="fp-btn fp-btn-ghost fp-btn-sm"
                        onClick={() =>
                          updateWorkflow(selectedWorkflow.id, (wf) => ({
                            ...wf,
                            variables: [
                              ...wf.variables,
                              {
                                name: `var${wf.variables.length + 1}`,
                                label: `变量 ${wf.variables.length + 1}`,
                                defaultValue: '',
                              },
                            ],
                          }))
                        }
                      >
                        <PlusIcon size={12} />
                        <span>添加参数</span>
                      </button>
                    </div>
                    {selectedWorkflow.variables.length === 0 ? (
                      <div className="fp-subtle-meta">暂无自定义参数，可直接运行或点击「添加参数」。</div>
                    ) : (
                      <div className="fp-vars-grid">
                        {selectedWorkflow.variables.map((v, vIdx) => {
                          const currentVal =
                            runtimeInputs[selectedWorkflow.id]?.[v.name] ?? v.defaultValue
                          return (
                            <div key={`${v.name}-${vIdx}`} className="fp-var-row">
                              <input
                                type="text"
                                className="fp-input fp-var-key fp-mono"
                                value={v.name}
                                onChange={(e) => {
                                  const nextName = e.target.value.replace(/[^a-zA-Z0-9_\u4e00-\u9fff]/g, '')
                                  updateWorkflow(selectedWorkflow.id, (wf) => ({
                                    ...wf,
                                    variables: wf.variables.map((item, idx) =>
                                      idx === vIdx ? { ...item, name: nextName } : item,
                                    ),
                                  }))
                                }}
                                aria-label="变量名"
                              />
                              <input
                                type="text"
                                className="fp-input fp-var-label"
                                value={v.label}
                                onChange={(e) =>
                                  updateWorkflow(selectedWorkflow.id, (wf) => ({
                                    ...wf,
                                    variables: wf.variables.map((item, idx) =>
                                      idx === vIdx ? { ...item, label: e.target.value } : item,
                                    ),
                                  }))
                                }
                                placeholder="标签"
                                aria-label="变量标签"
                              />
                              <input
                                type="text"
                                className="fp-input fp-var-val"
                                value={currentVal}
                                onChange={(e) => {
                                  const val = e.target.value
                                  setRuntimeInputs((prev) => ({
                                    ...prev,
                                    [selectedWorkflow.id]: {
                                      ...(prev[selectedWorkflow.id] || {}),
                                      [v.name]: val,
                                    },
                                  }))
                                  updateWorkflow(selectedWorkflow.id, (wf) => ({
                                    ...wf,
                                    variables: wf.variables.map((item, idx) =>
                                      idx === vIdx ? { ...item, defaultValue: val } : item,
                                    ),
                                  }))
                                }}
                                placeholder={v.placeholder || '默认值'}
                                aria-label={`变量 ${v.label} 的值`}
                              />
                              <button
                                type="button"
                                className="fp-icon-btn fp-icon-btn--danger"
                                onClick={() =>
                                  updateWorkflow(selectedWorkflow.id, (wf) => ({
                                    ...wf,
                                    variables: wf.variables.filter((_, idx) => idx !== vIdx),
                                  }))
                                }
                                aria-label={`删除变量 ${v.label}`}
                              >
                                <TrashIcon size={12} />
                              </button>
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </section>
                )}

                {activeDrawer === 'schedule' && (
                  <ScheduleSection
                    workflow={selectedWorkflow}
                    scheduleOnline={scheduleOnline}
                    scheduleError={scheduleError}
                    onChangeSchedule={(nextSchedule) =>
                      updateWorkflow(selectedWorkflow.id, (wf) => ({ ...wf, schedule: nextSchedule }))
                    }
                    onSyncSchedule={(nextSchedule) => handleSyncSchedule(selectedWorkflow, nextSchedule)}
                  />
                )}

                {activeDrawer === 'batch' && (
                  <BatchTableEditor
                    batch={selectedWorkflow.batch}
                    onChange={(nextBatch) =>
                      updateWorkflow(selectedWorkflow.id, (wf) => ({ ...wf, batch: nextBatch }))
                    }
                  />
                )}
              </div>
            )}

            {/* Interactive Visual Automation Canvas */}
            <div ref={dagWrapRef} className="fp-dag-stage-wrap">
              <WorkflowDagCanvas
                mode="canvas"
                fitKey={selectedWorkflow.id}
                graph={dagGraphForCanvas}
                selectedNodeId={selectedNodeId}
                onSelectNode={(nodeId) => setSelectedNodeId(nodeId)}
                onAddParallelBranch={(anchorId) => handleAddParallelBranch(anchorId, 'agent')}
                onAddChildNode={(parentId) => handleAddChildNode(parentId, 'agent')}
                onDeleteNode={handleDeleteNode}
                emptyLabel="暂无自动化步骤"
              />
            </div>
          </>
        )}
      </main>

      {/* Right Resizable Slide-Over Panel: Collapsed by default! Opens ONLY when clicking a step OR Run / Run History */}
      {showRightPanel && (
        showNodeInspector && selectedWorkflow && selectedNode ? (
          <ResizablePanel
            side="right"
            storageKey="flow-pilot.inspector-width.v1"
            defaultWidth={336}
            minWidth={280}
            maxWidth={480}
            minSiblingWidth={380}
            className="fp-right-inspector"
            handleLabel="调整步骤设置面板宽度（双击重置）"
          >
            <NodeInspector
              node={selectedNode}
              upstreamNodes={upstreamOfSelected}
              capabilities={capabilities}
              onChange={(patch: Partial<FlowNode>) =>
                updateWorkflow(selectedWorkflow.id, (wf) => ({
                  ...wf,
                  nodes: wf.nodes.map((n) => (n.id === selectedNode.id ? { ...n, ...patch } : n)),
                }))
              }
              onAddChild={(kind) => handleAddChildNode(selectedNode.id, kind)}
              onAddParallel={(kind) => handleAddParallelBranch(selectedNode.id, kind)}
              onDelete={() => handleDeleteNode(selectedNode.id)}
              onClose={() => setSelectedNodeId(null)}
            />
          </ResizablePanel>
        ) : (
          <RunMonitorPanel
            activeRun={activeRun}
            runHistory={runHistory}
            liveMessages={liveMessages}
            liveActivity={liveActivity}
            pendingConfirm={pendingConfirm}
            delegatedSessions={delegatedSessions}
            activeTab={monitorTab}
            onTabChange={setMonitorTab}
            onClose={() => setMonitorOpen(false)}
            hideFloatingButton={isEmbedded}
            compactHeader={isUnifiedTopbar}
            onPause={() => controllerRef.current?.pause()}
            onResume={() => controllerRef.current?.resume()}
            onTakeover={() => controllerRef.current?.takeover()}
            onStop={() => controllerRef.current?.abort()}
            onApproveConfirm={(note) => controllerRef.current?.approve(note)}
            onRejectConfirm={(reason) => controllerRef.current?.reject(reason)}
            onRetryFailedRows={(run) => {
              const wf = workflows.find((w) => w.id === run.workflowId)
              if (!wf) {
                notify('找不到对应的流程定义', 'error')
                return
              }
              launchWorkflow(wf, {
                trigger: 'retry-failed',
                inputOverride: run.inputValues,
                retryFailedOnly: true,
                previousBatchRows: run.batchRows,
              })
            }}
            onRerunHistory={(run) => {
              const wf = workflows.find((w) => w.id === run.workflowId)
              if (!wf) {
                notify('找不到对应的流程定义', 'error')
                return
              }
              launchWorkflow(wf, {
                trigger: 'manual',
                inputOverride: run.inputValues,
                imagePath: run.imagePath,
              })
            }}
            onOpenFloatingHud={handleOpenFloatingHud}
            onDelegateToDsh={handleDelegateToDsh}
            onOpenDelegatedSession={(sessionId) => {
              void window.DSHApp?.dsh?.openSession?.(sessionId).catch(() => {})
            }}
          />
        )
      )}
      </div>

      {appToast && (
        <div
          className={`fp-toast is-${appToast.tone}`}
          role={appToast.tone === 'error' ? 'alert' : 'status'}
          aria-live="polite"
        >
          <span>{appToast.message}</span>
          <button
            type="button"
            className="fp-toast-close"
            aria-label="关闭通知"
            onClick={() => setAppToast(null)}
          >
            ×
          </button>
        </div>
      )}
    </div>
  )
}

syncThemeAndShellInsets()
initGenuiAssetBase()
const mountEl = document.getElementById('app')
if (mountEl) {
  createRoot(mountEl).render(<FlowPilotApp />)
}
