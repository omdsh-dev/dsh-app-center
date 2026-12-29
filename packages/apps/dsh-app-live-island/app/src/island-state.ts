/**
 * Pure, deterministic state machine, dynamic sizing & Timeline aggregation logic
 * for 执行悬浮窗 (`live-island`).
 * Zero React or DOM dependencies — directly unit-tested via `scripts/test-live-island.mjs`.
 */
import type { DuiModelSelection, TimelineData, TimelineTask, TimelineTree } from 'dsh-app-center-ui'
import type {
  BridgeLiveSessionItem,
  BridgeLiveSessionsResult,
  BridgeWorkspaceItem,
} from './env.d.ts'
import type {
  ComposerAttachment,
  ComposerDispatchMode,
  ComposerTarget,
  IslandAction,
  IslandMode,
  IslandState,
  LiveActivityInfo,
  LiveSession,
  LiveSessionsSnapshot,
  LiveSummary,
  LiveTaskStats,
  PeekNotice,
  SessionFilter,
  SessionPhase,
  WorkspaceOption,
} from './types.ts'

export const DEFAULT_AUTO_COLLAPSE_MS = 10_000
export const ALLOWED_AUTO_COLLAPSE_OPTIONS = [5_000, 10_000, 15_000, 20_000] as const

export const COMPACT_MAX_VISIBLE_ROWS = 3

/**
 * Dynamic native floating window dimensions matching real macOS Dynamic Island craft:
 *   - `compact`:
 *       * 0 active sessions (idle):  252 × 40
 *       * 1 active session:          340 × 42
 *       * 2+ concurrent sessions:    360 × 44 (ultra-crisp single-line pill with status dots)
 *   - `peek`:                        350 × 86
 *   - `expanded`:                    380 × 420
 */
export function getIslandDimensions(
  mode: IslandMode,
  activeSessionCount = 0,
): { width: number; height: number } {
  if (mode === 'peek') {
    return { width: 350, height: 86 }
  }
  if (mode === 'expanded') {
    return { width: 380, height: 420 }
  }
  const active = Math.max(0, Math.floor(activeSessionCount))
  if (active === 0) {
    return { width: 252, height: 40 }
  }
  if (active === 1) {
    return { width: 340, height: 42 }
  }
  return { width: 360, height: 44 }
}

export function clampAutoCollapseMs(ms: number): number {
  if (!Number.isFinite(ms) || ms <= 0) return DEFAULT_AUTO_COLLAPSE_MS
  return Math.max(2_000, Math.min(60_000, Math.round(ms)))
}

export function getPathBasename(rawPath?: string | null): string {
  if (!rawPath || typeof rawPath !== 'string') return ''
  const trimmed = rawPath.trim().replace(/[\\/]+$/, '')
  if (!trimmed) return ''
  const parts = trimmed.split(/[\\/]/)
  return parts[parts.length - 1] || trimmed
}

const RAW_SESSION_ID_RE = /^(?:session[-_]?[0-9a-z]{3,}|[0-9a-f]{8,}|sess[-_]?[0-9a-z]{3,})$/i

/**
 * Ensures we NEVER display raw opaque `session-a9ff` IDs as human titles.
 * Prefers real title -> timeline tree title -> active/done step -> workspace folder -> 'DSH 会话'.
 */
export function resolveHumanSessionTitle(params: {
  rawTitle?: string
  timeline: TimelineData | null
  taskStats: LiveTaskStats
  cwd?: string
}): string {
  const candidate = typeof params.rawTitle === 'string' ? params.rawTitle.trim() : ''
  if (candidate && !RAW_SESSION_ID_RE.test(candidate)) {
    return candidate
  }
  const treeTitle = params.timeline?.trees?.[0]?.title?.trim()
  if (treeTitle && !RAW_SESSION_ID_RE.test(treeTitle)) {
    return treeTitle
  }
  if (params.taskStats.activeTaskTitle) {
    return params.taskStats.activeTaskTitle
  }
  if (params.taskStats.latestDoneTaskTitle) {
    return params.taskStats.latestDoneTaskTitle
  }
  const folder = getPathBasename(params.cwd)
  if (folder) {
    return `${folder} 会话`
  }
  return 'DSH 会话'
}

function isRecord(val: unknown): val is Record<string, unknown> {
  return typeof val === 'object' && val !== null && !Array.isArray(val)
}

function parseTimestamp(value: unknown, fallback: number): number {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value < 1e12 ? value * 1000 : value
  }
  if (typeof value === 'string' && value.trim()) {
    const parsed = Date.parse(value)
    if (Number.isFinite(parsed)) return parsed
    const num = Number(value)
    if (Number.isFinite(num)) return num < 1e12 ? num * 1000 : num
  }
  return fallback
}

const VALID_TASK_STATUSES = new Set(['pending', 'active', 'paused', 'blocked', 'done', 'retired'])

export function normalizeTimeline(raw: unknown): TimelineData | null {
  if (!isRecord(raw) || !Array.isArray(raw.trees)) return null
  const trees: TimelineTree[] = []
  for (const rawTree of raw.trees) {
    if (!isRecord(rawTree) || typeof rawTree.id !== 'string') continue
    const tasks: TimelineTask[] = []
    if (Array.isArray(rawTree.tasks)) {
      for (const rawTask of rawTree.tasks) {
        if (!isRecord(rawTask) || typeof rawTask.id !== 'string' || typeof rawTask.title !== 'string') {
          continue
        }
        const status =
          typeof rawTask.status === 'string' && VALID_TASK_STATUSES.has(rawTask.status)
            ? (rawTask.status as TimelineTask['status'])
            : 'pending'
        const donePair: [number, number] | undefined =
          Array.isArray(rawTask.done) &&
          rawTask.done.length === 2 &&
          typeof rawTask.done[0] === 'number' &&
          typeof rawTask.done[1] === 'number' &&
          rawTask.done[1] > 0
            ? [rawTask.done[0], rawTask.done[1]]
            : undefined
        tasks.push({
          id: rawTask.id,
          parent: typeof rawTask.parent === 'string' ? rawTask.parent : null,
          title: rawTask.title,
          description: typeof rawTask.description === 'string' ? rawTask.description : undefined,
          status,
          done: donePair,
          timeShare: typeof rawTask.timeShare === 'number' && rawTask.timeShare > 0 ? rawTask.timeShare : undefined,
          remaining: typeof rawTask.remaining === 'number' && rawTask.remaining >= 0 ? rawTask.remaining : undefined,
          mode: rawTask.mode === 'parallel' ? 'parallel' : 'serial',
          note: typeof rawTask.note === 'string' ? rawTask.note : undefined,
          details: typeof rawTask.details === 'string' ? rawTask.details : undefined,
        })
      }
    }
    trees.push({
      id: rawTree.id,
      title: typeof rawTree.title === 'string' ? rawTree.title : undefined,
      tasks,
      createdAt: typeof rawTree.createdAt === 'number' ? rawTree.createdAt : undefined,
    })
  }
  if (trees.length === 0) return null
  return {
    trees,
    activeTreeId: typeof raw.activeTreeId === 'string' ? raw.activeTreeId : null,
    error: typeof raw.error === 'string' ? raw.error : null,
  }
}

export function getActiveTimelineTasks(timeline: TimelineData | null): TimelineTask[] {
  if (!timeline || timeline.trees.length === 0) return []
  const activeTree =
    (timeline.activeTreeId ? timeline.trees.find((tr) => tr.id === timeline.activeTreeId) : null) ??
    timeline.trees[timeline.trees.length - 1]
  if (!activeTree) return []
  return activeTree.tasks.filter((task) => task.status !== 'retired')
}

export function computeSessionTaskStats(
  timeline: TimelineData | null,
  fallback?: Partial<{ total: number; done: number; active: number; pending: number; blocked: number }> | null,
): LiveTaskStats {
  const tasks = getActiveTimelineTasks(timeline)
  if (tasks.length > 0) {
    const parentIds = new Set<string>()
    for (const task of tasks) {
      if (task.parent) parentIds.add(task.parent)
    }
    const leaves = tasks.filter((t) => !parentIds.has(t.id))
    const counted = leaves.length > 0 ? leaves : tasks

    let done = 0
    let active = 0
    let pending = 0
    let blocked = 0
    let activeTaskTitle: string | undefined
    let activeTaskNote: string | undefined
    let latestDoneTaskTitle: string | undefined

    for (const task of counted) {
      if (task.status === 'done') {
        done += 1
        latestDoneTaskTitle = task.title
      } else if (task.status === 'active') {
        active += 1
        activeTaskTitle = task.title
        if (task.note) activeTaskNote = task.note
      } else if (task.status === 'blocked') {
        blocked += 1
        if (!activeTaskTitle) {
          activeTaskTitle = task.title
          if (task.note) activeTaskNote = task.note
        }
      } else {
        pending += 1
      }
    }

    const total = counted.length
    const progressRatio = total > 0 ? Math.max(0, Math.min(1, done / total)) : 0
    return {
      total,
      done,
      active,
      pending,
      blocked,
      progressRatio,
      ...(activeTaskTitle ? { activeTaskTitle } : {}),
      ...(activeTaskNote ? { activeTaskNote } : {}),
      ...(latestDoneTaskTitle ? { latestDoneTaskTitle } : {}),
    }
  }

  const total = Math.max(0, Math.floor(Number(fallback?.total) || 0))
  const done = Math.max(0, Math.min(total, Math.floor(Number(fallback?.done) || 0)))
  const active = Math.max(0, Math.floor(Number(fallback?.active) || 0))
  const pending = Math.max(0, Math.floor(Number(fallback?.pending) || 0))
  const blocked = Math.max(0, Math.floor(Number(fallback?.blocked) || 0))
  return {
    total,
    done,
    active,
    pending,
    blocked,
    progressRatio: total > 0 ? Math.max(0, Math.min(1, done / total)) : 0,
  }
}

function extractPendingInputList(pi: BridgeLiveSessionItem['pendingInput']): string[] {
  if (Array.isArray(pi)) {
    return pi
      .map((entry) => String(entry || '').trim().toLowerCase())
      .filter((entry) => entry.length > 0)
  }
  if (pi === true) return ['other']
  if (typeof pi === 'string' && pi.trim()) {
    const low = pi.trim().toLowerCase()
    if (low.includes('approv') || low.includes('confirm')) return ['approval']
    if (low.includes('question') || low.includes('ask')) return ['question']
    return ['other']
  }
  if (isRecord(pi) && Object.keys(pi).length > 0) {
    const kindStr = String(pi.kind ?? pi.type ?? '').toLowerCase()
    if (kindStr.includes('approv') || kindStr.includes('confirm')) return ['approval']
    if (kindStr.includes('question') || kindStr.includes('ask')) return ['question']
    return ['other']
  }
  return []
}

function detectAttention(
  item: BridgeLiveSessionItem,
  phaseRaw: string,
  running: boolean,
  pendingInput: readonly string[],
): {
  needsAttention: boolean
  attentionKind?: 'approval' | 'question' | 'input'
} {
  // Pending user input (approval/question) always demands attention even if the turn is paused
  if (pendingInput.length > 0) {
    if (pendingInput.includes('approval')) return { needsAttention: true, attentionKind: 'approval' }
    if (pendingInput.includes('question')) return { needsAttention: true, attentionKind: 'question' }
    return { needsAttention: true, attentionKind: 'input' }
  }
  // Never treat a stopped/historical idle session as needing attention
  if (!running) {
    return { needsAttention: false }
  }
  if (phaseRaw === 'approval') return { needsAttention: true, attentionKind: 'approval' }
  if (phaseRaw === 'question') return { needsAttention: true, attentionKind: 'question' }
  if (item.needsAttention === true) return { needsAttention: true, attentionKind: 'input' }
  return { needsAttention: false }
}

function resolveSessionPhase(
  running: boolean,
  attentionKind: LiveSession['attentionKind'],
  rawPhase: string | undefined,
  taskStats: LiveTaskStats,
): SessionPhase {
  if (attentionKind === 'approval') return 'approval'
  if (attentionKind === 'question') return 'question'
  const normalized = (rawPhase || '').toLowerCase()
  if (normalized === 'approval' || normalized === 'question') return normalized
  if (running) {
    if (normalized === 'tool' || normalized === 'subagent' || normalized === 'thinking') {
      return normalized
    }
    return 'thinking'
  }
  if (taskStats.total > 0 && taskStats.done >= taskStats.total) return 'done'
  return 'idle'
}

export function normalizeLiveSession(item: BridgeLiveSessionItem, nowMs = Date.now()): LiveSession | null {
  const id = String(item.id ?? item.sessionId ?? '').trim()
  if (!id) return null
  const cwd = typeof item.cwd === 'string' && item.cwd.trim() ? item.cwd.trim() : undefined
  const cwdName = cwd ? getPathBasename(cwd) : undefined
  const timeline = normalizeTimeline(item.timeline)
  const taskStats = computeSessionTaskStats(timeline, item.taskStats)
  const title = resolveHumanSessionTitle({
    rawTitle: item.title,
    timeline,
    taskStats,
    cwd,
  })
  const running = Boolean(item.running)
  const hidden = Boolean(item.hidden)
  const rawPhase =
    (typeof item.liveActivity?.phase === 'string' && item.liveActivity.phase) ||
    (typeof item.phase === 'string' && item.phase) ||
    ''
  const pendingInput = extractPendingInputList(item.pendingInput)
  const attention = detectAttention(item, rawPhase.toLowerCase(), running, pendingInput)
  const phase = resolveSessionPhase(running, attention.attentionKind, rawPhase, taskStats)
  const updatedAt = parseTimestamp(item.updatedAt ?? item.createdAt, nowMs)
  const liveActivity: LiveActivityInfo = {
    phase,
    toolName: typeof item.liveActivity?.toolName === 'string' ? item.liveActivity.toolName : undefined,
    detail: typeof item.liveActivity?.detail === 'string' ? item.liveActivity.detail : undefined,
    elapsedMs: typeof item.liveActivity?.elapsedMs === 'number' ? item.liveActivity.elapsedMs : undefined,
    activeSubagents: typeof item.liveActivity?.activeSubagents === 'number' ? item.liveActivity.activeSubagents : 0,
    recentActions: Array.isArray(item.liveActivity?.recentActions)
      ? item.liveActivity.recentActions.filter((a): a is string => typeof a === 'string' && a.trim().length > 0)
      : [],
  }

  return {
    id,
    title,
    ...(cwd ? { cwd, cwdName } : {}),
    running,
    hidden,
    pendingInput,
    needsAttention: attention.needsAttention,
    attentionKind: attention.attentionKind,
    updatedAt,
    updatedAtIso: new Date(updatedAt).toISOString(),
    timeline,
    liveActivity,
    taskStats,
    agentPreset: typeof item.agentPreset === 'string' ? item.agentPreset : undefined,
  }
}

export function extractRecentWorkspaces(
  rawWorkspaces: readonly BridgeWorkspaceItem[] | undefined,
  sessions: readonly LiveSession[],
): WorkspaceOption[] {
  const seen = new Set<string>()
  const out: WorkspaceOption[] = []

  const add = (rawPath?: string, rawName?: string) => {
    const clean = typeof rawPath === 'string' ? rawPath.trim().replace(/[\\/]+$/, '') : ''
    if (!clean || seen.has(clean)) return
    seen.add(clean)
    const name = (typeof rawName === 'string' && rawName.trim()) || getPathBasename(clean) || clean
    out.push({ path: clean, name })
  }

  if (Array.isArray(rawWorkspaces)) {
    for (const w of rawWorkspaces) {
      if (w && typeof w.path === 'string') add(w.path, w.name)
    }
  }
  for (const s of sessions) {
    if (!s.hidden && s.cwd) add(s.cwd, s.cwdName)
  }
  return out
}

export function isSessionActive(session: LiveSession): boolean {
  return session.running === true || session.pendingInput.length > 0
}

export function filterSessions(
  sessions: readonly LiveSession[],
  filter: SessionFilter,
  searchQuery = '',
): LiveSession[] {
  const q = searchQuery.trim().toLowerCase()
  const filtered = sessions.filter((s) => {
    if (filter === 'active') {
      if (s.hidden) return false
      if (!isSessionActive(s)) return false
    } else if (filter === 'visible') {
      if (s.hidden) return false
    }
    if (q) {
      const hay = [
        s.title,
        s.id,
        s.cwd || '',
        s.taskStats.activeTaskTitle || '',
        s.liveActivity.detail || '',
      ]
        .join(' ')
        .toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })

  return [...filtered].sort((a, b) => {
    if (a.needsAttention !== b.needsAttention) return a.needsAttention ? -1 : 1
    if (a.running !== b.running) return a.running ? -1 : 1
    return b.updatedAt - a.updatedAt
  })
}

export function getActiveGlanceSessions(sessions: readonly LiveSession[]): LiveSession[] {
  return filterSessions(sessions, 'active')
}

export function aggregateSummary(sessions: readonly LiveSession[]): LiveSummary {
  let runningCount = 0
  let attentionCount = 0
  let totalTasks = 0
  let doneTasks = 0
  let activeTasks = 0
  let blockedTasks = 0

  for (const s of sessions) {
    if (s.running) runningCount += 1
    if (s.needsAttention) attentionCount += 1
    totalTasks += s.taskStats.total
    doneTasks += s.taskStats.done
    activeTasks += s.taskStats.active
    blockedTasks += s.taskStats.blocked
  }

  const progressRatio = totalTasks > 0 ? Math.max(0, Math.min(1, doneTasks / totalTasks)) : 0
  return {
    totalSessions: sessions.length,
    runningCount,
    attentionCount,
    totalTasks,
    doneTasks,
    activeTasks,
    blockedTasks,
    progressRatio,
  }
}

export function normalizeLiveSessionsResponse(
  raw: BridgeLiveSessionsResult | null | undefined,
  nowMs = Date.now(),
): LiveSessionsSnapshot {
  const rawSessions = Array.isArray(raw?.sessions) ? raw.sessions : []
  const sessions = rawSessions
    .map((item) => normalizeLiveSession(item, nowMs))
    .filter((s): s is LiveSession => s !== null)

  const visible = sessions.filter((s) => !s.hidden)
  const summaryBase = aggregateSummary(visible.length > 0 ? visible : sessions)
  const latest = raw?.summary?.latestUpdate
  const summary: LiveSummary = {
    ...summaryBase,
    ...(latest && typeof latest.text === 'string' && latest.text.trim()
      ? {
          latestUpdate: {
            sessionId: String(latest.sessionId || ''),
            sessionTitle: String(latest.sessionTitle || ''),
            text: latest.text.trim(),
            kind: String(latest.kind || 'update'),
            at:
              typeof latest.at === 'string'
                ? latest.at
                : new Date(parseTimestamp(latest.at, nowMs)).toISOString(),
          },
        }
      : {}),
  }

  const recentWorkspaces = extractRecentWorkspaces(raw?.recentWorkspaces, sessions)

  return {
    updatedAt: typeof raw?.updatedAt === 'string' && raw.updatedAt ? raw.updatedAt : new Date(nowMs).toISOString(),
    summary,
    sessions,
    recentWorkspaces,
  }
}

export function detectTimelineDelta(
  prevSessions: readonly LiveSession[],
  nextSessions: readonly LiveSession[],
  nowMs = Date.now(),
): PeekNotice | null {
  if (prevSessions.length === 0) return null

  const prevMap = new Map<string, LiveSession>()
  for (const s of prevSessions) {
    prevMap.set(s.id, s)
  }

  const candidates: Array<{ priority: number; notice: PeekNotice }> = []

  for (const next of nextSessions) {
    if (next.hidden) continue
    const prev = prevMap.get(next.id)

    const buildNotice = (
      kind: PeekNotice['kind'],
      badge: string,
      headline: string,
      detail?: string,
    ): PeekNotice => ({
      id: `${next.id}:${kind}:${next.taskStats.done}/${next.taskStats.total}:${headline}:${nowMs}`,
      sessionId: next.id,
      sessionTitle: next.title,
      kind,
      badge,
      headline,
      detail,
      progressRatio: next.taskStats.progressRatio,
      doneTasks: next.taskStats.done,
      totalTasks: next.taskStats.total,
      at: nowMs,
    })

    // 1. Newly needs approval or user question
    if (next.needsAttention && (!prev || !prev.needsAttention)) {
      const badge = '待你确认'
      const headline =
        next.attentionKind === 'approval'
          ? '需要你确认后继续'
          : next.attentionKind === 'question'
            ? '等待你回复问题'
            : '需要你确认输入'
      candidates.push({
        priority: 100,
        notice: buildNotice('attention', badge, headline, next.taskStats.activeTaskTitle || next.liveActivity.detail),
      })
      continue
    }

    if (!prev) {
      if (next.running) {
        candidates.push({
          priority: 40,
          notice: buildNotice(
            'session-started',
            '已启动',
            next.taskStats.activeTaskTitle || next.liveActivity.detail || '开始执行任务',
          ),
        })
      }
      continue
    }

    // 2. Task completed
    const prevTasks = getActiveTimelineTasks(prev.timeline)
    const nextTasks = getActiveTimelineTasks(next.timeline)
    const prevStatusById = new Map(prevTasks.map((t) => [t.id, t.status]))
    const newlyDoneTask = nextTasks.find((t) => t.status === 'done' && prevStatusById.get(t.id) !== 'done')

    if (newlyDoneTask || next.taskStats.done > prev.taskStats.done) {
      const completedTitle = newlyDoneTask?.title || next.taskStats.latestDoneTaskTitle || '完成一项子任务'
      candidates.push({
        priority: 90,
        notice: buildNotice(
          'task-done',
          '已完成',
          completedTitle,
          next.taskStats.activeTaskTitle ? `下一步：${next.taskStats.activeTaskTitle}` : undefined,
        ),
      })
      continue
    }

    // 3. Active Timeline step changed
    const nextActiveTitle = next.taskStats.activeTaskTitle
    const prevActiveTitle = prev.taskStats.activeTaskTitle
    if (nextActiveTitle && nextActiveTitle !== prevActiveTitle) {
      candidates.push({
        priority: 80,
        notice: buildNotice('step-active', '运行中', nextActiveTitle, next.taskStats.activeTaskNote),
      })
      continue
    }

    // 4. Session finished running
    if (prev.running && !next.running) {
      const allDone = next.taskStats.total > 0 && next.taskStats.done >= next.taskStats.total
      candidates.push({
        priority: 70,
        notice: buildNotice(
          'session-done',
          '已完成',
          allDone ? `全部 ${next.taskStats.total} 项步骤已完成` : '本轮执行已完成',
        ),
      })
      continue
    }

    // 5. Existing session resumed running
    if (!prev.running && next.running) {
      candidates.push({
        priority: 50,
        notice: buildNotice(
          'session-started',
          '运行中',
          next.taskStats.activeTaskTitle || next.liveActivity.detail || '继续执行任务',
        ),
      })
    }
  }

  if (candidates.length === 0) return null
  candidates.sort((a, b) => b.priority - a.priority)
  return candidates[0].notice
}

export function createIslandState(options?: {
  autoCollapseMs?: number
  mode?: IslandMode
  nowMs?: number
}): IslandState {
  const autoCollapseMs = clampAutoCollapseMs(options?.autoCollapseMs ?? DEFAULT_AUTO_COLLAPSE_MS)
  const nowMs = options?.nowMs ?? Date.now()
  return {
    mode: options?.mode ?? 'compact',
    pinned: false,
    hovered: false,
    autoCollapseMs,
    peekNotice: null,
    peekRemainingMs: autoCollapseMs,
    peekAnchorAt: nowMs,
    selectedSessionId: null,
  }
}

export function computePeekRemainingMs(state: IslandState, nowMs: number): number {
  if (state.mode !== 'peek') return state.autoCollapseMs
  if (state.hovered || state.pinned) return Math.max(0, state.peekRemainingMs)
  const elapsed = Math.max(0, nowMs - state.peekAnchorAt)
  return Math.max(0, state.peekRemainingMs - elapsed)
}

export function islandReducer(state: IslandState, action: IslandAction): IslandState {
  switch (action.type) {
    case 'DELTA_DETECTED': {
      if (state.mode === 'expanded') {
        return {
          ...state,
          peekNotice: action.notice,
        }
      }
      return {
        ...state,
        mode: 'peek',
        peekNotice: action.notice,
        peekRemainingMs: state.autoCollapseMs,
        peekAnchorAt: action.nowMs,
      }
    }

    case 'OPEN_EXPANDED': {
      return {
        ...state,
        mode: 'expanded',
        selectedSessionId:
          action.sessionId !== undefined ? action.sessionId : state.selectedSessionId,
      }
    }

    case 'COLLAPSE': {
      return {
        ...state,
        mode: 'compact',
        pinned: false,
        peekRemainingMs: state.autoCollapseMs,
        peekAnchorAt: action.nowMs ?? state.peekAnchorAt,
      }
    }

    case 'TOGGLE_EXPANDED': {
      if (state.mode === 'expanded') {
        return {
          ...state,
          mode: 'compact',
          pinned: false,
          peekRemainingMs: state.autoCollapseMs,
          peekAnchorAt: action.nowMs ?? state.peekAnchorAt,
        }
      }
      return {
        ...state,
        mode: 'expanded',
      }
    }

    case 'POINTER_ENTER': {
      if (state.hovered) return state
      const remaining =
        state.mode === 'peek' ? computePeekRemainingMs(state, action.nowMs) : state.peekRemainingMs
      return {
        ...state,
        hovered: true,
        peekRemainingMs: remaining,
        peekAnchorAt: action.nowMs,
      }
    }

    case 'POINTER_LEAVE': {
      if (!state.hovered) return state
      return {
        ...state,
        hovered: false,
        peekAnchorAt: action.nowMs,
      }
    }

    case 'TICK': {
      if (state.mode !== 'peek' || state.hovered || state.pinned) {
        return state
      }
      const remaining = computePeekRemainingMs(state, action.nowMs)
      if (remaining <= 0) {
        return {
          ...state,
          mode: 'compact',
          peekRemainingMs: state.autoCollapseMs,
          peekAnchorAt: action.nowMs,
        }
      }
      return state
    }

    case 'SET_AUTO_COLLAPSE_MS': {
      const nextMs = clampAutoCollapseMs(action.ms)
      return {
        ...state,
        autoCollapseMs: nextMs,
        peekRemainingMs: state.mode === 'peek' ? Math.min(state.peekRemainingMs, nextMs) : nextMs,
        peekAnchorAt: action.nowMs,
      }
    }

    case 'SET_PINNED': {
      return {
        ...state,
        pinned: action.pinned,
        peekAnchorAt: action.nowMs,
      }
    }

    case 'SELECT_SESSION': {
      return {
        ...state,
        selectedSessionId: action.sessionId,
      }
    }

    case 'SHOW_ISLAND_ACTION': {
      const targetMode = action.mode
      return {
        ...state,
        mode: targetMode,
        selectedSessionId:
          action.sessionId !== undefined ? action.sessionId : state.selectedSessionId,
        peekRemainingMs: state.autoCollapseMs,
        peekAnchorAt: action.nowMs,
      }
    }

    default:
      return state
  }
}

export function formatSessionStepSummary(session: LiveSession): string {
  if (session.needsAttention) {
    return session.attentionKind === 'approval' ? '等待你确认执行' : '等待你的回复'
  }
  if (session.taskStats.activeTaskTitle) {
    return session.taskStats.activeTaskTitle
  }
  if (session.liveActivity.detail) {
    return session.liveActivity.detail
  }
  if (session.liveActivity.toolName) {
    return `执行 ${session.liveActivity.toolName}`
  }
  if (session.running) {
    return '正在处理中…'
  }
  if (session.taskStats.total > 0 && session.taskStats.done >= session.taskStats.total) {
    return `已完成 ${session.taskStats.done}/${session.taskStats.total}`
  }
  return '已完成'
}

export function formatCompactStatusLine(summary: LiveSummary): string {
  if (summary.attentionCount > 0) {
    return `${summary.attentionCount} 个任务待你确认`
  }
  if (summary.runningCount > 0) {
    if (summary.totalTasks > 0) {
      return `${summary.runningCount} 个任务运行中 · ${summary.doneTasks}/${summary.totalTasks}`
    }
    return `${summary.runningCount} 个任务运行中`
  }
  return '空闲 · ⌥⇧I 发指令'
}

export function formatPhaseLabel(phase: SessionPhase): string {
  switch (phase) {
    case 'thinking':
      return '运行中'
    case 'tool':
      return '运行中'
    case 'subagent':
      return '运行中'
    case 'approval':
      return '待你确认'
    case 'question':
      return '待你确认'
    case 'done':
      return '已完成'
    default:
      return '已完成'
  }
}

export interface ComposerDispatchPlan {
  action: 'delegate' | 'prompt'
  sessionId?: string
  mode?: ComposerDispatchMode
  title?: string
  cwd?: string
  prompt: string
  contextSummary?: string
  attachments: unknown[]
  model?: DuiModelSelection | null
  autoOpen?: boolean
}

export const MAX_COMPOSER_ATTACHMENTS = 6
export const MAX_CLIPBOARD_ATTACHMENT_CHARS = 12_000
export const MAX_CONTEXT_SUMMARY_CHARS = 1_200

export function resolveComposerDispatch(params: {
  text: string
  target: ComposerTarget
  sessions: readonly LiveSession[]
  attachments?: readonly ComposerAttachment[]
  model?: DuiModelSelection | null
  cwd?: string | null
}): ComposerDispatchPlan | null {
  const trimmed = params.text.trim()
  const attachments = (params.attachments ?? []).slice(0, MAX_COMPOSER_ATTACHMENTS)
  if (!trimmed && attachments.length === 0) return null

  const textAttachments = attachments.filter((a) => a.kind === 'clipboard-text' && a.text?.trim())
  const imageAttachments = attachments.filter(
    (a) => (a.kind === 'screenshot' || a.kind === 'clipboard-image') && (a.dataUrl || a.savedPath),
  )

  const contextLines: string[] = []
  for (const att of textAttachments) {
    const rawText = att.text!.trim()
    const boundedText =
      rawText.length > MAX_CLIPBOARD_ATTACHMENT_CHARS
        ? `${rawText.slice(0, MAX_CLIPBOARD_ATTACHMENT_CHARS)}\n…（已截断，原长 ${rawText.length} 字符）`
        : rawText
    contextLines.push(`[剪贴板文本]\n${boundedText}`)
  }
  for (const att of imageAttachments) {
    if (att.savedPath) {
      contextLines.push(`[附带截图: ${att.savedPath}]`)
    } else {
      contextLines.push(`[附带截图: ${att.label}]`)
    }
  }

  const promptText =
    trimmed || (imageAttachments.length > 0 ? '请结合附带的截图内容帮我分析并处理。' : '请处理附带的剪贴板内容。')

  const sdkAttachments = imageAttachments.map((att) => ({
    type: 'image',
    name: att.label,
    ...(att.dataUrl ? { dataUrl: att.dataUrl } : {}),
    ...(att.savedPath ? { path: att.savedPath } : {}),
  }))

  const fullPrompt =
    contextLines.length > 0
      ? `${promptText}\n\n---\n${contextLines.join('\n\n')}`
      : promptText

  const rawSummary = contextLines.length > 0 ? contextLines.join('\n') : ''
  const contextSummary =
    rawSummary.length > MAX_CONTEXT_SUMMARY_CHARS
      ? `${rawSummary.slice(0, MAX_CONTEXT_SUMMARY_CHARS)}…`
      : rawSummary || undefined

  const target = params.target
  if (target.kind === 'session') {
    const exists = params.sessions.some((s) => s.id === target.sessionId)
    if (exists) {
      return {
        action: 'prompt',
        sessionId: target.sessionId,
        mode: target.mode,
        prompt: fullPrompt,
        attachments: sdkAttachments,
        model: params.model ?? null,
      }
    }
  }

  const cleanCwd = typeof params.cwd === 'string' && params.cwd.trim() ? params.cwd.trim() : undefined
  const autoTitle = promptText.replace(/\s+/g, ' ').slice(0, 28)
  return {
    action: 'delegate',
    title: autoTitle,
    ...(cleanCwd ? { cwd: cleanCwd } : {}),
    prompt: fullPrompt,
    contextSummary,
    attachments: sdkAttachments,
    model: params.model ?? null,
    autoOpen: false,
  }
}
