/**
 * Live Multi-Session Timeline hook for 执行悬浮窗 (`live-island`).
 * Subscribes to real-time WS push (`DSHApp.dsh.subscribeLiveSessions`), which
 * already manages automatic disconnected fallback polling — ZERO redundant
 * competing polling loops! Refreshes gently on window focus / visibility restore.
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import {
  aggregateSummary,
  detectTimelineDelta,
  normalizeLiveSessionsResponse,
} from './island-state'
import type { LiveSession, LiveSessionsSnapshot, PeekNotice } from './types'

const SDK_FALLBACK_POLL_MS = 4000
const NO_WS_FALLBACK_POLL_MS = 5000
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
  const pendingRefreshRef = useRef(false)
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
      if (inFlightRef.current && !manual) {
        pendingRefreshRef.current = true
        return null
      }
      inFlightRef.current = true
      pendingRefreshRef.current = false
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
        if (pendingRefreshRef.current) {
          pendingRefreshRef.current = false
          void refresh(false)
        }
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
    let fallbackPollTimer: number | null = null
    let unsub: (() => void) | undefined
    let subscribed = false

    const scheduleRefresh = () => {
      if (debounceTimer !== null) window.clearTimeout(debounceTimer)
      debounceTimer = window.setTimeout(() => {
        debounceTimer = null
        void refresh(false)
      }, WS_DEBOUNCE_MS)
    }

    if (typeof subFn === 'function') {
      try {
        const handle = subFn(
          (ev) => {
            if (ev?.reason && ev.reason !== 'poll') {
              setWsConnected(true)
            }
            scheduleRefresh()
          },
          {
            fallbackPoll: true,
            fallbackPollMs: SDK_FALLBACK_POLL_MS,
            onOpen: () => {
              setWsConnected(true)
              scheduleRefresh()
            },
            onClose: () => setWsConnected(false),
          },
        ) as unknown as (() => void) | { unsubscribe?: () => void; close?: () => void } | undefined
        subscribed = true
        unsub = () => {
          if (typeof handle === 'function') handle()
          else if (handle?.unsubscribe) handle.unsubscribe()
          else handle?.close?.()
        }
      } catch {
        subscribed = false
        setWsConnected(false)
      }
    } else {
      setWsConnected(false)
    }

    // Only install a local fallback timer if `subscribeLiveSessions` itself is unavailable
    // (when `subscribeLiveSessions` is active, it owns both WS push and disconnected fallback polling).
    if (!subscribed) {
      fallbackPollTimer = window.setInterval(() => {
        if (document.visibilityState === 'hidden') return
        void refresh(false)
      }, NO_WS_FALLBACK_POLL_MS)
    }

    // Single gentle safety refresh whenever the window regains focus or becomes visible
    // (coalesced via `scheduleRefresh` so simultaneous focus + visibilitychange only fire once)
    const onFocusOrVisible = () => {
      if (document.visibilityState === 'hidden') return
      scheduleRefresh()
    }
    window.addEventListener('focus', onFocusOrVisible)
    document.addEventListener('visibilitychange', onFocusOrVisible)

    return () => {
      if (debounceTimer !== null) window.clearTimeout(debounceTimer)
      if (fallbackPollTimer !== null) window.clearInterval(fallbackPollTimer)
      window.removeEventListener('focus', onFocusOrVisible)
      document.removeEventListener('visibilitychange', onFocusOrVisible)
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
