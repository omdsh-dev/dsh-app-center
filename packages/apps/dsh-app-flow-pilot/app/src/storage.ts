import { createStarterWorkflows, ensureWorkflowDag } from './recipes.ts'
import type {
  FloatingCommandMessage,
  LiveRunSnapshot,
  RunRecord,
  WorkflowDefinition,
  WorkflowQuickSummary,
} from './types.ts'

const WORKFLOWS_REL_PATH = 'data/workflows.json'
const RUNS_REL_PATH = 'data/runs.json'
const LIVE_RUN_REL_PATH = 'data/live-run.json'

export const LS_WORKFLOWS_KEY = 'flow-pilot.workflows.v2'
export const LS_RUNS_KEY = 'flow-pilot.runs.v1'
export const LS_LIVE_RUN_KEY = 'flow-pilot.live-run.v1'
export const LS_WORKFLOWS_SUMMARY_KEY = 'flow-pilot.workflows-summary.v1'
export const LS_HUD_CMD_KEY = 'flow-pilot.hud-cmd.v1'
export const BROADCAST_CHANNEL_NAME = 'dsh-flow-pilot-sync-v1'

const MAX_RUN_HISTORY = 40
const MAX_LOCAL_RUN_HISTORY = 20
const MAX_DISK_STEP_OUTPUT_CHARS = 24_000
const MAX_DISK_FINAL_OUTPUT_CHARS = 48_000
const MAX_LOCAL_STEP_OUTPUT_CHARS = 2_000
const MAX_LOCAL_FINAL_OUTPUT_CHARS = 4_000
const MAX_LOCAL_CSV_CHARS = 120_000

let sharedChannel: BroadcastChannel | null = null

function getChannel(): BroadcastChannel | null {
  if (typeof BroadcastChannel === 'undefined') return null
  if (!sharedChannel) {
    try {
      sharedChannel = new BroadcastChannel(BROADCAST_CHANNEL_NAME)
      ;(sharedChannel as unknown as { unref?: () => void }).unref?.()
    } catch {
      return null
    }
  }
  return sharedChannel
}

async function readAppJson<T>(relPath: string): Promise<T | null> {
  const sys = window.DSHApp?.system
  if (!sys?.readFile) return null
  try {
    const res = await sys.readFile({ path: relPath, encoding: 'utf8' })
    if (res?.ok && typeof res.content === 'string' && res.content.trim()) {
      return JSON.parse(res.content) as T
    }
  } catch {
    // file does not exist yet
  }
  return null
}

async function writeAppJson(relPath: string, data: unknown): Promise<void> {
  const sys = window.DSHApp?.system
  if (!sys?.writeFile) return
  try {
    await sys.writeFile({
      path: relPath,
      content: JSON.stringify(data, null, 2) + '\n',
      encoding: 'utf8',
    })
  } catch {
    // ignore outside bridge
  }
}

export function summarizeWorkflowsForHud(workflows: readonly WorkflowDefinition[]): WorkflowQuickSummary[] {
  return workflows.map((wf) => ({
    id: wf.id,
    name: wf.name,
    category: wf.category,
    stepCount: wf.nodes.filter((n) => n.enabled !== false && n.kind !== 'trigger').length,
    pinned: wf.pinned,
  }))
}

export function migrateLoadedWorkflows(rawList: Partial<WorkflowDefinition>[]): WorkflowDefinition[] {
  const freshStarters = new Map(createStarterWorkflows().map((s) => [s.id, s]))
  return rawList.map((raw) => {
    const isLegacyLinear = !Array.isArray(raw.nodes) || raw.nodes.length === 0
    if (isLegacyLinear && raw.id && freshStarters.has(raw.id)) {
      const upgraded = freshStarters.get(raw.id)!
      return {
        ...upgraded,
        schedule: raw.schedule ? { ...upgraded.schedule, ...raw.schedule } : upgraded.schedule,
        batch: raw.batch && raw.batch.csvText ? raw.batch : upgraded.batch,
      }
    }
    return ensureWorkflowDag(raw)
  })
}

export async function loadWorkflows(): Promise<WorkflowDefinition[]> {
  const fromDisk = await readAppJson<Partial<WorkflowDefinition>[] | { workflows?: Partial<WorkflowDefinition>[] }>(
    WORKFLOWS_REL_PATH,
  )
  const diskList = Array.isArray(fromDisk)
    ? fromDisk
    : fromDisk && Array.isArray(fromDisk.workflows)
      ? fromDisk.workflows
      : null

  if (diskList && diskList.length > 0) {
    const migrated = migrateLoadedWorkflows(diskList)
    const hadLegacy = diskList.some((w) => !Array.isArray(w?.nodes) || w.nodes.length === 0)
    if (hadLegacy) {
      void writeAppJson(WORKFLOWS_REL_PATH, migrated)
    }
    syncWorkflowsSummaryToHud(migrated)
    return migrated
  }

  try {
    const cached = window.localStorage.getItem(LS_WORKFLOWS_KEY) || window.localStorage.getItem('flow-pilot.workflows.v1')
    if (cached) {
      const parsed = JSON.parse(cached)
      if (Array.isArray(parsed) && parsed.length > 0) {
        const migrated = migrateLoadedWorkflows(parsed as Partial<WorkflowDefinition>[])
        void writeAppJson(WORKFLOWS_REL_PATH, migrated)
        syncWorkflowsSummaryToHud(migrated)
        return migrated
      }
    }
  } catch {
    // ignore storage errors
  }

  const starters = createStarterWorkflows()
  await saveWorkflows(starters)
  return starters
}

export function syncWorkflowsSummaryToHud(workflows: readonly WorkflowDefinition[]): void {
  const summary = summarizeWorkflowsForHud(workflows)
  try {
    window.localStorage.setItem(LS_WORKFLOWS_SUMMARY_KEY, JSON.stringify(summary))
  } catch {
    // ignore
  }
  try {
    getChannel()?.postMessage({ type: 'workflows-summary', workflows: summary })
  } catch {
    // ignore
  }
}

export async function saveWorkflows(workflows: readonly WorkflowDefinition[]): Promise<void> {
  try {
    const localSafe = workflows.map((wf) =>
      wf.batch?.csvText && wf.batch.csvText.length > MAX_LOCAL_CSV_CHARS
        ? { ...wf, batch: { ...wf.batch, csvText: wf.batch.csvText.slice(0, MAX_LOCAL_CSV_CHARS) } }
        : wf,
    )
    window.localStorage.setItem(LS_WORKFLOWS_KEY, JSON.stringify(localSafe))
  } catch {
    // ignore
  }
  syncWorkflowsSummaryToHud(workflows)
  await writeAppJson(WORKFLOWS_REL_PATH, workflows)
}

export function pruneRunHistoryByRetentionDays(
  runs: readonly RunRecord[],
  retentionDays = 14,
  nowMs = Date.now(),
): RunRecord[] {
  const days = Number.isFinite(retentionDays) ? Math.max(1, Math.min(90, Math.floor(retentionDays))) : 14
  const cutoffMs = nowMs - days * 24 * 60 * 60 * 1000
  return runs
    .filter((r) => {
      const ts = Date.parse(r.endedAt || r.startedAt || '')
      return !Number.isFinite(ts) || ts >= cutoffMs
    })
    .slice(0, MAX_RUN_HISTORY)
}

export async function loadRunHistory(retentionDays = 14): Promise<RunRecord[]> {
  const fromDisk = await readAppJson<RunRecord[]>(RUNS_REL_PATH)
  if (Array.isArray(fromDisk)) {
    return pruneRunHistoryByRetentionDays(fromDisk, retentionDays)
  }
  try {
    const raw = window.localStorage.getItem(LS_RUNS_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return pruneRunHistoryByRetentionDays(parsed as RunRecord[], retentionDays)
    }
  } catch {
    // ignore
  }
  return []
}

export function sanitizeRunForStorage(run: RunRecord): RunRecord {
  return {
    ...run,
    finalOutput:
      run.finalOutput && run.finalOutput.length > MAX_DISK_FINAL_OUTPUT_CHARS
        ? `${run.finalOutput.slice(0, MAX_DISK_FINAL_OUTPUT_CHARS)}\n…[输出已截断]`
        : run.finalOutput,
    steps: run.steps.map((s) => ({
      ...s,
      output:
        s.output && s.output.length > MAX_DISK_STEP_OUTPUT_CHARS
          ? `${s.output.slice(0, MAX_DISK_STEP_OUTPUT_CHARS)}\n…[输出已截断]`
          : s.output,
      screenshotDataUrl:
        s.screenshotDataUrl && s.screenshotDataUrl.length > 200_000 ? undefined : s.screenshotDataUrl,
    })),
  }
}

export function sanitizeRunForLocalCache(run: RunRecord): RunRecord {
  return {
    ...run,
    finalOutput:
      run.finalOutput && run.finalOutput.length > MAX_LOCAL_FINAL_OUTPUT_CHARS
        ? `${run.finalOutput.slice(0, MAX_LOCAL_FINAL_OUTPUT_CHARS)}…`
        : run.finalOutput,
    steps: run.steps.map((s) => ({
      ...s,
      output:
        s.output && s.output.length > MAX_LOCAL_STEP_OUTPUT_CHARS
          ? `${s.output.slice(0, MAX_LOCAL_STEP_OUTPUT_CHARS)}…`
          : s.output,
      screenshotDataUrl: undefined,
    })),
  }
}

export async function saveRunHistory(runs: readonly RunRecord[], retentionDays = 14): Promise<void> {
  const trimmed = pruneRunHistoryByRetentionDays(runs, retentionDays).map(sanitizeRunForStorage)
  try {
    const compactLocal = trimmed.slice(0, MAX_LOCAL_RUN_HISTORY).map(sanitizeRunForLocalCache)
    window.localStorage.setItem(LS_RUNS_KEY, JSON.stringify(compactLocal))
  } catch {
    // ignore quota errors
  }
  await writeAppJson(RUNS_REL_PATH, trimmed)
}

export function publishLiveRunSnapshot(snapshot: LiveRunSnapshot): void {
  const compact: LiveRunSnapshot = {
    ...snapshot,
    pendingConfirm: snapshot.pendingConfirm
      ? {
          ...snapshot.pendingConfirm,
          prevOutput: snapshot.pendingConfirm.prevOutput.slice(0, 600),
          screenshotDataUrl: undefined,
        }
      : null,
  }
  try {
    window.localStorage.setItem(LS_LIVE_RUN_KEY, JSON.stringify(compact))
  } catch {
    // ignore
  }
  try {
    getChannel()?.postMessage({ type: 'live-run', snapshot: compact })
  } catch {
    // ignore
  }
  void writeAppJson(LIVE_RUN_REL_PATH, compact)
}

export function readLiveRunSnapshotSync(): LiveRunSnapshot | null {
  try {
    const raw = window.localStorage.getItem(LS_LIVE_RUN_KEY)
    if (raw) return JSON.parse(raw) as LiveRunSnapshot
  } catch {
    // ignore
  }
  return null
}

export async function readLiveRunSnapshotDisk(): Promise<LiveRunSnapshot | null> {
  return await readAppJson<LiveRunSnapshot>(LIVE_RUN_REL_PATH)
}

export function readWorkflowsSummarySync(): WorkflowQuickSummary[] {
  try {
    const raw = window.localStorage.getItem(LS_WORKFLOWS_SUMMARY_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed as WorkflowQuickSummary[]
    }
  } catch {
    // ignore
  }
  return summarizeWorkflowsForHud(createStarterWorkflows())
}

export function sendFloatingCommand(
  action: FloatingCommandMessage['action'],
  extra?: { id?: string; workflowId?: string; note?: string },
): FloatingCommandMessage {
  const msg: FloatingCommandMessage = {
    id: extra?.id || `cmd-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    action,
    workflowId: extra?.workflowId,
    note: extra?.note,
    timestamp: Date.now(),
  }
  try {
    window.localStorage.setItem(LS_HUD_CMD_KEY, JSON.stringify(msg))
  } catch {
    // ignore
  }
  try {
    getChannel()?.postMessage({ type: 'hud-cmd', command: msg })
  } catch {
    // ignore
  }
  return msg
}

export function subscribeFloatingCommands(onCommand: (cmd: FloatingCommandMessage) => void): () => void {
  const seen = new Set<string>()
  const handle = (cmd: FloatingCommandMessage | null | undefined) => {
    if (!cmd || !cmd.id || seen.has(cmd.id)) return
    seen.add(cmd.id)
    if (seen.size > 80) {
      const first = seen.values().next().value
      if (first) seen.delete(first)
    }
    onCommand(cmd)
  }

  const onStorage = (ev: StorageEvent) => {
    if (ev.key === LS_HUD_CMD_KEY && ev.newValue) {
      try {
        handle(JSON.parse(ev.newValue) as FloatingCommandMessage)
      } catch {
        // ignore
      }
    }
  }

  const ch = getChannel()
  const onMsg = (ev: MessageEvent) => {
    const data = ev.data as { type?: string; command?: FloatingCommandMessage } | null
    if (data?.type === 'hud-cmd' && data.command) {
      handle(data.command)
    }
  }

  window.addEventListener('storage', onStorage)
  ch?.addEventListener('message', onMsg)
  return () => {
    window.removeEventListener('storage', onStorage)
    ch?.removeEventListener('message', onMsg)
  }
}

export function subscribeLiveRunUpdates(callbacks: {
  onLiveRun: (snapshot: LiveRunSnapshot) => void
  onWorkflowsSummary: (workflows: WorkflowQuickSummary[]) => void
}): () => void {
  const onStorage = (ev: StorageEvent) => {
    if (ev.key === LS_LIVE_RUN_KEY && ev.newValue) {
      try {
        callbacks.onLiveRun(JSON.parse(ev.newValue) as LiveRunSnapshot)
      } catch {
        // ignore
      }
    } else if (ev.key === LS_WORKFLOWS_SUMMARY_KEY && ev.newValue) {
      try {
        const parsed = JSON.parse(ev.newValue)
        if (Array.isArray(parsed)) callbacks.onWorkflowsSummary(parsed as WorkflowQuickSummary[])
      } catch {
        // ignore
      }
    }
  }

  const ch = getChannel()
  const onMsg = (ev: MessageEvent) => {
    const data = ev.data as
      | { type: 'live-run'; snapshot: LiveRunSnapshot }
      | { type: 'workflows-summary'; workflows: WorkflowQuickSummary[] }
      | null
    if (!data) return
    if (data.type === 'live-run' && data.snapshot) {
      callbacks.onLiveRun(data.snapshot)
    } else if (data.type === 'workflows-summary' && Array.isArray(data.workflows)) {
      callbacks.onWorkflowsSummary(data.workflows)
    }
  }

  window.addEventListener('storage', onStorage)
  ch?.addEventListener('message', onMsg)
  return () => {
    window.removeEventListener('storage', onStorage)
    ch?.removeEventListener('message', onMsg)
  }
}
