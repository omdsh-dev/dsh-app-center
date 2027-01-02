/**
 * Persistence & cross-window synchronization for 实战演练 (`rehearsal-coach`).
 *
 * - Persists session history & scorecards to `<appDir>/data/sessions.json` via
 *   `DSHApp.system.writeFile` (mirrored to `localStorage` as fast fallback).
 * - Syncs live rehearsal HUD state & commands between `ui/index.html` and
 *   `ui/floating.html` using both `localStorage` storage events and `BroadcastChannel`.
 */
import { parseSessionsPayload, serializeSessionsPayload } from './analytics.ts'
import {
  cloneStarterDemoProjects,
  parseProjectsPayload,
  serializeProjectsPayload,
} from './projects.ts'
import {
  cloneDefaultStrategies,
  parseStrategiesPayload,
  serializeStrategiesPayload,
} from './strategies.ts'
import type {
  BargeInSensitivity,
  FloatingAckMessage,
  FloatingCommandMessage,
  FloatingSyncState,
  RehearsalMode,
  RehearsalProject,
  RehearsalSessionRecord,
  RehearsalStrategy,
  SilenceDurationMs,
} from './types.ts'

export const LS_PROJECTS_KEY = 'rehearsal-coach.projects.v1'
export const LS_SESSIONS_KEY = 'rehearsal-coach.sessions.v1'
export const LS_STRATEGIES_KEY = 'rehearsal-coach.strategies.v1'
export const LS_FLOATING_STATE_KEY = 'rehearsal-coach.floating-state.v1'
export const LS_FLOATING_CMD_KEY = 'rehearsal-coach.floating-cmd.v1'
export const LS_FLOATING_ACK_KEY = 'rehearsal-coach.floating-ack.v1'
const CHANNEL_NAME = 'rehearsal-coach-live-sync-v1'

export interface CoachAppSettings {
  autoVoice: boolean
  headphoneBargeIn: boolean
  silenceMs: SilenceDurationMs
  bargeInSensitivity: BargeInSensitivity
  defaultScenario: RehearsalMode
  autoScorecard: boolean
}

export const DEFAULT_COACH_SETTINGS: CoachAppSettings = {
  autoVoice: true,
  headphoneBargeIn: false,
  silenceMs: 1500,
  bargeInSensitivity: 'medium',
  defaultScenario: 'interview',
  autoScorecard: true,
}

export function speechThresholdFromSensitivity(sensitivity: BargeInSensitivity): number {
  if (sensitivity === 'high') return 0.024
  if (sensitivity === 'low') return 0.052
  return 0.035
}

export function normalizeCoachAppSettings(
  raw: Record<string, unknown> | null | undefined,
): CoachAppSettings {
  const obj = raw && typeof raw === 'object' ? raw : {}
  const autoVoice = typeof obj.autoVoice === 'boolean' ? obj.autoVoice : DEFAULT_COACH_SETTINGS.autoVoice
  const headphoneBargeIn =
    typeof obj.headphoneBargeIn === 'boolean'
      ? obj.headphoneBargeIn
      : DEFAULT_COACH_SETTINGS.headphoneBargeIn

  const rawSilence = Number(obj.silenceMs)
  const silenceMs: SilenceDurationMs =
    rawSilence === 1000 || rawSilence === 1500 || rawSilence === 2200
      ? rawSilence
      : DEFAULT_COACH_SETTINGS.silenceMs

  const bargeInSensitivity: BargeInSensitivity =
    obj.bargeInSensitivity === 'low' || obj.bargeInSensitivity === 'high'
      ? obj.bargeInSensitivity
      : 'medium'

  const rawScenario = typeof obj.defaultScenario === 'string' ? obj.defaultScenario : ''
  const defaultScenario: RehearsalMode =
    rawScenario === 'presentation'
      ? 'presentation'
      : rawScenario === 'negotiation' || rawScenario === 'pitch'
        ? 'pitch'
        : 'interview'

  const autoScorecard =
    typeof obj.autoScorecard === 'boolean' ? obj.autoScorecard : DEFAULT_COACH_SETTINGS.autoScorecard

  return {
    autoVoice,
    headphoneBargeIn,
    silenceMs,
    bargeInSensitivity,
    defaultScenario,
    autoScorecard,
  }
}

let cachedAppDir: string | null = null

async function resolveDataFilePath(filename: string): Promise<string> {
  if (cachedAppDir) return `${cachedAppDir.replace(/\/+$/, '')}/data/${filename}`
  try {
    const cfg = await window.DSHApp?.getRuntimeConfig?.()
    if (cfg?.appDir) {
      cachedAppDir = cfg.appDir
      return `${cfg.appDir.replace(/\/+$/, '')}/data/${filename}`
    }
  } catch {
    // fallback to relative path
  }
  return `data/${filename}`
}

async function resolveSessionsPath(): Promise<string> {
  return resolveDataFilePath('sessions.json')
}

export async function loadPersistedProjects(): Promise<RehearsalProject[]> {
  try {
    const path = await resolveDataFilePath('projects.json')
    if (path && window.DSHApp?.system?.readFile) {
      const res = await window.DSHApp.system.readFile({ path, encoding: 'utf8' })
      if (res?.ok && res.content) {
        const parsed = parseProjectsPayload(JSON.parse(res.content))
        if (parsed.seeded) {
          try {
            localStorage.setItem(LS_PROJECTS_KEY, serializeProjectsPayload(parsed.projects))
          } catch {
            // ignore quota
          }
          return parsed.projects
        }
      }
    }
  } catch {
    // projects.json does not exist yet on first launch
  }

  try {
    const raw = localStorage.getItem(LS_PROJECTS_KEY)
    if (raw) {
      const parsed = parseProjectsPayload(JSON.parse(raw))
      if (parsed.seeded) return parsed.projects
    }
  } catch {
    // ignore corrupt localStorage
  }

  // First launch: automatically seed the 3 built-in starter demo projects
  const seeded = cloneStarterDemoProjects()
  void savePersistedProjects(seeded)
  return seeded
}

export async function savePersistedProjects(projects: RehearsalProject[]): Promise<void> {
  const payload = serializeProjectsPayload(projects)
  try {
    localStorage.setItem(LS_PROJECTS_KEY, payload)
  } catch {
    // ignore quota
  }

  try {
    const path = await resolveDataFilePath('projects.json')
    if (path && window.DSHApp?.system?.writeFile) {
      await window.DSHApp.system.writeFile({
        path,
        content: payload,
        encoding: 'utf8',
      })
    }
  } catch {
    // non-fatal if running outside host bridge
  }
}

const MAX_LOCAL_SESSIONS = 20
const MAX_LOCAL_MATERIAL_CHARS = 4_000

export function serializeSessionsForLocalCache(sessions: RehearsalSessionRecord[]): string {
  const compact = sessions.slice(0, MAX_LOCAL_SESSIONS).map((s) => ({
    ...s,
    materialText:
      s.materialText && s.materialText.length > MAX_LOCAL_MATERIAL_CHARS
        ? `${s.materialText.slice(0, MAX_LOCAL_MATERIAL_CHARS)}…`
        : s.materialText,
    slides: s.slides.map(({ capturedDataUrl: _drop, ...rest }) => rest),
  }))
  return serializeSessionsPayload(compact)
}

export async function loadPersistedSessions(): Promise<RehearsalSessionRecord[]> {
  try {
    const path = await resolveSessionsPath()
    if (path && window.DSHApp?.system?.readFile) {
      const res = await window.DSHApp.system.readFile({ path, encoding: 'utf8' })
      if (res?.ok && res.content) {
        const parsed = parseSessionsPayload(JSON.parse(res.content))
        try {
          localStorage.setItem(LS_SESSIONS_KEY, serializeSessionsForLocalCache(parsed))
        } catch {
          // ignore quota
        }
        return parsed
      }
    }
  } catch {
    // file may not exist yet on first launch
  }

  try {
    const raw = localStorage.getItem(LS_SESSIONS_KEY)
    if (raw) return parseSessionsPayload(JSON.parse(raw))
  } catch {
    // ignore corrupt localStorage
  }
  return []
}

export async function savePersistedSessions(sessions: RehearsalSessionRecord[]): Promise<void> {
  const payload = serializeSessionsPayload(sessions)
  try {
    localStorage.setItem(LS_SESSIONS_KEY, serializeSessionsForLocalCache(sessions))
  } catch {
    // ignore quota
  }

  try {
    const path = await resolveSessionsPath()
    if (path && window.DSHApp?.system?.writeFile) {
      await window.DSHApp.system.writeFile({
        path,
        content: payload,
        encoding: 'utf8',
      })
    }
  } catch {
    // non-fatal if running in preview without host bridge
  }
}

export function upsertSessionList(
  list: RehearsalSessionRecord[],
  record: RehearsalSessionRecord,
): RehearsalSessionRecord[] {
  const next = [record, ...list.filter((s) => s.id !== record.id)]
  return next.sort((a, b) => (Date.parse(b.updatedAt) || 0) - (Date.parse(a.updatedAt) || 0))
}

export async function loadPersistedStrategies(): Promise<RehearsalStrategy[]> {
  try {
    const path = await resolveDataFilePath('strategies.json')
    if (path && window.DSHApp?.system?.readFile) {
      const res = await window.DSHApp.system.readFile({ path, encoding: 'utf8' })
      if (res?.ok && res.content) {
        const parsed = parseStrategiesPayload(JSON.parse(res.content))
        try {
          localStorage.setItem(LS_STRATEGIES_KEY, serializeStrategiesPayload(parsed))
        } catch {
          // ignore
        }
        return parsed
      }
    }
  } catch {
    // strategies.json may not exist on first launch
  }

  try {
    const raw = localStorage.getItem(LS_STRATEGIES_KEY)
    if (raw) return parseStrategiesPayload(JSON.parse(raw))
  } catch {
    // ignore
  }
  return cloneDefaultStrategies()
}

export async function savePersistedStrategies(strategies: RehearsalStrategy[]): Promise<void> {
  const payload = serializeStrategiesPayload(strategies)
  try {
    localStorage.setItem(LS_STRATEGIES_KEY, payload)
  } catch {
    // ignore
  }
  try {
    const path = await resolveDataFilePath('strategies.json')
    if (path && window.DSHApp?.system?.writeFile) {
      await window.DSHApp.system.writeFile({
        path,
        content: payload,
        encoding: 'utf8',
      })
    }
  } catch {
    // non-fatal
  }
}

let sharedBroadcastChannel: BroadcastChannel | null = null

function getSharedBroadcastChannel(): BroadcastChannel | null {
  if (typeof BroadcastChannel === 'undefined') return null
  if (!sharedBroadcastChannel) {
    try {
      sharedBroadcastChannel = new BroadcastChannel(CHANNEL_NAME)
      ;(sharedBroadcastChannel as unknown as { unref?: () => void }).unref?.()
    } catch {
      return null
    }
  }
  return sharedBroadcastChannel
}

export function publishFloatingSyncState(state: FloatingSyncState): void {
  try {
    localStorage.setItem(LS_FLOATING_STATE_KEY, JSON.stringify(state))
  } catch {
    // ignore
  }
  try {
    getSharedBroadcastChannel()?.postMessage({ kind: 'state', state })
  } catch {
    // ignore
  }
}

export function readFloatingSyncState(): FloatingSyncState | null {
  try {
    const raw = localStorage.getItem(LS_FLOATING_STATE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as FloatingSyncState
  } catch {
    return null
  }
}

export function sendFloatingCommand(cmd: FloatingCommandMessage): void {
  try {
    localStorage.setItem(LS_FLOATING_CMD_KEY, JSON.stringify(cmd))
  } catch {
    // ignore
  }
  try {
    getSharedBroadcastChannel()?.postMessage({ kind: 'command', cmd })
  } catch {
    // ignore
  }
}

export function subscribeFloatingState(cb: (state: FloatingSyncState) => void): () => void {
  const onStorage = (ev: StorageEvent) => {
    if (ev.key === LS_FLOATING_STATE_KEY && ev.newValue) {
      try {
        cb(JSON.parse(ev.newValue) as FloatingSyncState)
      } catch {
        // ignore
      }
    }
  }
  window.addEventListener('storage', onStorage)

  let ch: BroadcastChannel | null = null
  if (typeof BroadcastChannel !== 'undefined') {
    try {
      ch = new BroadcastChannel(CHANNEL_NAME)
      ch.onmessage = (ev: MessageEvent) => {
        const msg = ev.data as { kind?: string; state?: FloatingSyncState } | null
        if (msg?.kind === 'state' && msg.state) {
          cb(msg.state)
        }
      }
    } catch {
      ch = null
    }
  }

  return () => {
    window.removeEventListener('storage', onStorage)
    ch?.close()
  }
}

export function subscribeFloatingCommands(cb: (cmd: FloatingCommandMessage) => void): () => void {
  let lastTimestamp = 0
  const dispatch = (cmd: FloatingCommandMessage) => {
    if (!cmd || cmd.timestamp <= lastTimestamp) return
    lastTimestamp = cmd.timestamp
    cb(cmd)
  }

  const onStorage = (ev: StorageEvent) => {
    if (ev.key === LS_FLOATING_CMD_KEY && ev.newValue) {
      try {
        dispatch(JSON.parse(ev.newValue) as FloatingCommandMessage)
      } catch {
        // ignore
      }
    }
  }
  window.addEventListener('storage', onStorage)

  let ch: BroadcastChannel | null = null
  if (typeof BroadcastChannel !== 'undefined') {
    try {
      ch = new BroadcastChannel(CHANNEL_NAME)
      ch.onmessage = (ev: MessageEvent) => {
        const msg = ev.data as { kind?: string; cmd?: FloatingCommandMessage } | null
        if (msg?.kind === 'command' && msg.cmd) {
          dispatch(msg.cmd)
        }
      }
    } catch {
      ch = null
    }
  }

  return () => {
    window.removeEventListener('storage', onStorage)
    ch?.close()
  }
}

export function sendFloatingAck(ack: FloatingAckMessage): void {
  try {
    localStorage.setItem(LS_FLOATING_ACK_KEY, JSON.stringify(ack))
  } catch {
    // ignore
  }
  if (typeof BroadcastChannel !== 'undefined') {
    try {
      const ch = new BroadcastChannel(CHANNEL_NAME)
      ch.postMessage({ kind: 'ack', ack })
      ch.close()
    } catch {
      // ignore
    }
  }
}

export function subscribeFloatingAcks(cb: (ack: FloatingAckMessage) => void): () => void {
  const seen = new Set<string>()
  const dispatch = (ack: FloatingAckMessage) => {
    if (!ack || !ack.requestId) return
    const key = `${ack.requestId}:${ack.status}`
    if (seen.has(key)) return
    seen.add(key)
    if (seen.size > 80) {
      const first = seen.values().next().value
      if (first) seen.delete(first)
    }
    cb(ack)
  }

  const onStorage = (ev: StorageEvent) => {
    if (ev.key === LS_FLOATING_ACK_KEY && ev.newValue) {
      try {
        dispatch(JSON.parse(ev.newValue) as FloatingAckMessage)
      } catch {
        // ignore
      }
    }
  }
  window.addEventListener('storage', onStorage)

  let ch: BroadcastChannel | null = null
  if (typeof BroadcastChannel !== 'undefined') {
    try {
      ch = new BroadcastChannel(CHANNEL_NAME)
      ch.onmessage = (ev: MessageEvent) => {
        const msg = ev.data as { kind?: string; ack?: FloatingAckMessage } | null
        if (msg?.kind === 'ack' && msg.ack) {
          dispatch(msg.ack)
        }
      }
    } catch {
      ch = null
    }
  }

  return () => {
    window.removeEventListener('storage', onStorage)
    ch?.close()
  }
}
