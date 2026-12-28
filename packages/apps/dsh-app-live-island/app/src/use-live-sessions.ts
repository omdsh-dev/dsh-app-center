/**
 * Live Multi-Session Timeline hook for 执行悬浮窗 (`live-island`).
 * Subscribes to real-time WS push (`DSHApp.dsh.subscribeLiveSessions`) with
 * graceful 2.5s fallback polling when WS is unavailable, plus delta callbacks.
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import {
  aggregateSummary,
  detectTimelineDelta,
  normalizeLiveSessionsResponse,
} from './island-state'
import type { LiveSession, LiveSessionsSnapshot, PeekNotice } from './types'

const FALLBACK_POLL_MS = 2500
const WS_SAFETY_RECONCILE_MS = 9000
const WS_DEBOUNCE_MS = 140

export interface UseLiveSessionsOptions {
  includeHidden: boolean
  onDelta?: (notice: PeekNotice) => void
}

export interface UseLiveSessionsResult {
  snapshot: LiveSessionsSnapshot
  loading: boolean
  refreshing: boolean
  wsConnected: boolean
  error: string | null
  refresh: (manual?: boolean) => Promise<LiveSessionsSnapshot | null>
}

const EMPTY_SNAPSHOT: LiveSessionsSnapshot = {
  updatedAt: new Date(0).toISOString(),
  summary: aggregateSummary([]),
  sessions: [],
  recentWorkspaces: [],
}

export function useLiveSessions({
  includeHidden,
  onDelta,
}: UseLiveSessionsOptions): UseLiveSessionsResult {
  const [snapshot, setSnapshot] = useState<LiveSessionsSnapshot>(EMPTY_SNAPSHOT)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [wsConnected, setWsConnected] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const prevSessionsRef = useRef<LiveSession[]>([])
  const inFlightRef = useRef(false)
  const onDeltaRef = useRef(onDelta)
  onDeltaRef.current = onDelta

  const refresh = useCallback(
    async (manual = false): Promise<LiveSessionsSnapshot | null> => {
      const api = window.DSHApp?.dsh?.listLiveSessions
      if (!api) {
        setLoading(false)
        setError('等待 DSH 运行时连接…')
        return null
      }
      if (inFlightRef.current && !manual) return null
      inFlightRef.current = true
      if (manual) setRefreshing(true)

      try {
        const raw = await api({ includeHidden })
        const now = Date.now()
        const next = normalizeLiveSessionsResponse(raw, now)
        const prev = prevSessionsRef.current

        if (prev.length > 0 && onDeltaRef.current) {
          const delta = detectTimelineDelta(prev, next.sessions, now)
          if (delta) {
            onDeltaRef.current(delta)
          }
        }
        prevSessionsRef.current = next.sessions
        setSnapshot(next)
        setError(null)
        return next
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err)
        setError(msg || '读取会话进度失败')
        return null
      } finally {
        inFlightRef.current = false
        setLoading(false)
        setRefreshing(false)
      }
    },
    [includeHidden],
  )

  useEffect(() => {
    void refresh(false)
  }, [refresh])

  useEffect(() => {
    const subFn = window.DSHApp?.dsh?.subscribeLiveSessions
    let debounceTimer: number | null = null
    let unsub: (() => void) | undefined
    let hasWs = false

    if (typeof subFn === 'function') {
      try {
        const handle = subFn(
          (ev) => {
            if (ev?.reason && ev.reason !== 'poll') {
              setWsConnected(true)
            }
            if (debounceTimer !== null) window.clearTimeout(debounceTimer)
            debounceTimer = window.setTimeout(() => {
              debounceTimer = null
              void refresh(false)
            }, WS_DEBOUNCE_MS)
          },
          {
            fallbackPoll: true,
            fallbackPollMs: FALLBACK_POLL_MS,
            onOpen: () => setWsConnected(true),
            onClose: () => setWsConnected(false),
          },
        ) as unknown as (() => void) | { unsubscribe?: () => void; close?: () => void } | undefined
        hasWs = true
        unsub = () => {
          if (typeof handle === 'function') handle()
          else if (handle?.unsubscribe) handle.unsubscribe()
          else handle?.close?.()
        }
      } catch {
        hasWs = false
        setWsConnected(false)
      }
    } else {
      setWsConnected(false)
    }

    const intervalMs = hasWs ? WS_SAFETY_RECONCILE_MS : FALLBACK_POLL_MS
    const pollTimer = window.setInterval(() => {
      void refresh(false)
    }, intervalMs)

    return () => {
      if (debounceTimer !== null) window.clearTimeout(debounceTimer)
      window.clearInterval(pollTimer)
      unsub?.()
    }
  }, [refresh])

  return {
    snapshot,
    loading,
    refreshing,
    wsConnected,
    error,
    refresh,
  }
}
