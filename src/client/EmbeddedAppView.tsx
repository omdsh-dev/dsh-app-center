/**
 * Fused 34px Sidebar Embedded Main View + In-Place Quick-Edit (`EmbeddedAppView.tsx`):
 * - Sleek, borderless 34px header naturally fused with DSH chrome:
 *   * Left: 16×16 app squircle icon + app name only (zero bulky mode pill).
 *   * Right: icon-only ghost buttons with crisp tooltips:
 *     Quick-Edit (`WandIcon`), Floating Capsule (`FloatingPanelIcon` when app supports
 *     floating), Reload (`RefreshIcon`), Open Standalone Window (`AppWindowIcon`),
 *     Settings (`SlidersIcon`).
 * - In-Place Quick-Edit:
 *   * Clicking Quick-Edit opens `QuickEditOverlay` (`position="absolute"`) directly over
 *     the iframe body with Box / Arrow / Freehand Pen annotation + `CompactChatDock`
 *     (Helper voice mic + text) + `"跳过自动校验"` switch.
 *   * Submitting calls `startIterate` RPC and opens an inline right-side slide-over drawer
 *     rendering unified `AgentOutputView` (`mode="build"`) live — and automatically
 *     reloads the iframe as soon as the iteration build finishes!
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  AgentOutputView,
  QuickEditOverlay,
  ResizablePanel,
  normalizeAgentSessionMessages,
} from '../../packages/dsh-app-ui/src/index'
import type {
  ChatMessage,
  LiveActivityState,
  QuickEditSubmitPayload,
} from '../../packages/dsh-app-ui/src/types'
import { resolvePolledMessages, type OptimisticUserState } from './BuildStreamView'
import {
  AppFallbackIcon,
  AppWindowIcon,
  CloseIcon,
  ExternalLinkIcon,
  FloatingPanelIcon,
  QuietSpinner,
  RefreshIcon,
  SlidersIcon,
  WandIcon,
} from './icons'
import { formatText } from './locale'
import {
  callAppCenterRpc,
  cancelDshSession,
  dispatchAppsUpdatedEvent,
  navigateToAppCenterView,
  resolveAppIconUrl,
  steerDshSession,
  transcribeAudioBase64,
} from './rpc'
import { CSS } from './styles'
import type {
  AppSummary,
  DshClientContext,
  LiveBuildActivity,
  TranslateFn,
} from './types'

export interface EmbeddedAppViewProps {
  ctx: DshClientContext
  t: TranslateFn
  app: AppSummary
  onAppUpdated?: (app: AppSummary) => void
}

function detectCurrentDshTheme(): 'light' | 'dark' {
  if (typeof document === 'undefined') return 'light'
  const root = document.documentElement
  const attr = (
    root.dataset.theme
    || root.getAttribute('data-color-scheme')
    || root.getAttribute('data-mode')
    || ''
  ).toLowerCase()
  if (attr.includes('dark')) return 'dark'
  if (attr.includes('light')) return 'light'
  if (root.classList.contains('dark') || root.classList.contains('theme-dark')) return 'dark'
  if (root.classList.contains('light') || root.classList.contains('theme-light')) return 'light'
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark'
  }
  return 'light'
}

function buildQuickEditInstruction(payload: QuickEditSubmitPayload): string {
  const parts: string[] = [payload.instruction.trim()]
  if (payload.hasAnnotations) {
    const meta: string[] = [`annotations=${payload.annotations.length}`]
    if (payload.region) {
      meta.push(
        `region=(x:${payload.region.x}, y:${payload.region.y}, w:${payload.region.w}, h:${payload.region.h} in ${payload.region.viewportWidth}x${payload.region.viewportHeight})`,
      )
    }
    if (payload.domHint) {
      meta.push(`target=${payload.domHint}`)
    }
    parts.push(`[Visual annotation context: ${meta.join('; ')}]`)
  }
  return parts.join('\n\n')
}

export function EmbeddedAppView({ ctx, t, app, onAppUpdated }: EmbeddedAppViewProps) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null)
  const [reloadNonce, setReloadNonce] = useState(0)
  const [launchingStandalone, setLaunchingStandalone] = useState(false)
  const [openingFloating, setOpeningFloating] = useState(false)
  const [hasFloatingRuntime, setHasFloatingRuntime] = useState(
    app.formFactor === 'floating',
  )
  const [notice, setNotice] = useState<{ kind: 'status' | 'error'; text: string } | null>(null)

  // In-place Quick-Edit overlay & slide-over build drawer state
  const [quickEditOpen, setQuickEditOpen] = useState(false)
  const [quickEditSubmitting, setQuickEditSubmitting] = useState(false)
  const [quickEditError, setQuickEditError] = useState<string | null>(null)

  const [drawerSessionId, setDrawerSessionId] = useState<string | null>(null)
  const [drawerPrompt, setDrawerPrompt] = useState<string>('')
  const [drawerMessages, setDrawerMessages] = useState<ChatMessage[]>([])
  const [drawerRunning, setDrawerRunning] = useState(false)
  const [drawerHadRun, setDrawerHadRun] = useState(false)
  const [drawerElapsedSec, setDrawerElapsedSec] = useState(0)
  const [drawerAssistantText, setDrawerAssistantText] = useState<string | undefined>(undefined)
  const [drawerTimeline, setDrawerTimeline] = useState<unknown>(undefined)
  const [drawerActivity, setDrawerActivity] = useState<LiveBuildActivity | null>(null)
  const [drawerError, setDrawerError] = useState<string | null>(null)
  const [drawerSteerText, setDrawerSteerText] = useState('')
  const [drawerSendingSteer, setDrawerSendingSteer] = useState(false)
  const [drawerStopping, setDrawerStopping] = useState(false)

  const drawerStartedAtRef = useRef<number | null>(null)
  const prevDrawerRunningRef = useRef<boolean>(false)
  const drawerOptimisticRef = useRef<OptimisticUserState | null>(null)

  const locale = useMemo<'zh' | 'en'>(
    () => (t('cancel') === 'Cancel' ? 'en' : 'zh'),
    [t],
  )

  // Inspect manifest once per appId to discover `runtime.floating` capability
  useEffect(() => {
    let cancelled = false
    setHasFloatingRuntime(app.formFactor === 'floating')
    void callAppCenterRpc(ctx, 'getApp', { appId: app.id })
      .then((detail) => {
        if (cancelled) return
        const fl = detail.manifest?.runtime?.floating
        setHasFloatingRuntime(Boolean(fl?.enabled || fl?.entry || app.formFactor === 'floating'))
      })
      .catch(() => {
        // non-fatal
      })
    return () => {
      cancelled = true
    }
  }, [ctx, app.id, app.formFactor])

  const postThemeToIframe = useCallback(() => {
    const win = iframeRef.current?.contentWindow
    if (!win) return
    const theme = detectCurrentDshTheme()
    try {
      win.postMessage({ type: 'dsh-theme', theme }, '*')
    } catch {
      // ignore cross-origin transient failures
    }
  }, [])

  // Keep embedded iframe theme synchronized live whenever DSH switches light/dark
  useEffect(() => {
    if (typeof document === 'undefined') return undefined
    const observer = new MutationObserver(() => {
      postThemeToIframe()
    })
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'data-color-scheme', 'data-mode', 'class', 'style'],
    })
    const mql = typeof window !== 'undefined'
      ? window.matchMedia?.('(prefers-color-scheme: dark)')
      : undefined
    const onMediaChange = () => postThemeToIframe()
    mql?.addEventListener?.('change', onMediaChange)
    return () => {
      observer.disconnect()
      mql?.removeEventListener?.('change', onMediaChange)
    }
  }, [postThemeToIframe])

  useEffect(() => {
    if (!notice || notice.kind !== 'status') return undefined
    const timer = window.setTimeout(() => setNotice(null), 3500)
    return () => window.clearTimeout(timer)
  }, [notice])

  // Drawer elapsed timer while Quick-Edit iteration is running
  useEffect(() => {
    if (!drawerSessionId || !drawerRunning) {
      drawerStartedAtRef.current = null
      return undefined
    }
    if (drawerStartedAtRef.current === null) {
      drawerStartedAtRef.current = Date.now()
    }
    const id = window.setInterval(() => {
      if (drawerStartedAtRef.current !== null) {
        setDrawerElapsedSec(Math.max(0, Math.floor((Date.now() - drawerStartedAtRef.current) / 1000)))
      }
    }, 1000)
    return () => window.clearInterval(id)
  }, [drawerSessionId, drawerRunning])

  // Poll Quick-Edit build session status & auto-reload iframe when finished
  useEffect(() => {
    if (!drawerSessionId) return undefined
    let disposed = false
    let timer: number | undefined

    const poll = async () => {
      if (disposed) return
      let nextRunning = drawerRunning
      if (typeof document === 'undefined' || !document.hidden) {
        try {
          const st = await callAppCenterRpc(ctx, 'getCreationPromptStatus', {
            sessionId: drawerSessionId,
          })
          if (disposed) return
          nextRunning = Boolean(st.running)
          setDrawerRunning(nextRunning)
          if (nextRunning) setDrawerHadRun(true)
          if (st.timeline !== undefined && st.timeline !== null) {
            setDrawerTimeline(st.timeline)
          }
          if (typeof st.lastAssistantText === 'string' && st.lastAssistantText.trim()) {
            setDrawerAssistantText(st.lastAssistantText)
          }
          if (Array.isArray(st.messages)) {
            const normalized = normalizeAgentSessionMessages(
              st.messages as unknown as ReadonlyArray<Record<string, unknown>>,
            )
            const resolved = resolvePolledMessages(
              normalized,
              nextRunning,
              drawerOptimisticRef.current,
            )
            drawerOptimisticRef.current = resolved.nextOptimistic
            setDrawerMessages(resolved.messages)
          }
          setDrawerActivity(st.liveActivity ?? null)
          setDrawerError(st.lastError ?? null)

          if (prevDrawerRunningRef.current && !nextRunning && !st.lastError) {
            // Auto-reload iframe immediately upon build completion
            setReloadNonce((n) => n + 1)
            setNotice({ kind: 'status', text: t('embeddedQuickEditDoneReloaded') })
          }
          prevDrawerRunningRef.current = nextRunning
        } catch {
          // ignore transient poll failure
        }
      }
      if (!disposed) {
        timer = window.setTimeout(() => { void poll() }, nextRunning ? 1200 : 3500)
      }
    }

    void poll()
    return () => {
      disposed = true
      if (timer !== undefined) window.clearTimeout(timer)
    }
  }, [ctx, drawerSessionId, t]) // eslint-disable-line react-hooks/exhaustive-deps

  const handleOpenFloating = async () => {
    if (openingFloating) return
    setOpeningFloating(true)
    setNotice(null)
    try {
      await callAppCenterRpc(ctx, 'openAppFloating', { appId: app.id })
      setNotice({ kind: 'status', text: t('embeddedFloatingOpened') })
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'embeddedFloatingError', { error: msg }) })
    } finally {
      setOpeningFloating(false)
    }
  }

  const handleOpenStandalone = async () => {
    if (launchingStandalone) return
    setLaunchingStandalone(true)
    setNotice(null)
    try {
      if (app.displayMode === 'sidebar') {
        const updated = await callAppCenterRpc(ctx, 'updateAppMeta', {
          appId: app.id,
          displayMode: 'both',
        })
        onAppUpdated?.(updated.app)
        const listRes = await callAppCenterRpc(ctx, 'listApps', undefined)
        dispatchAppsUpdatedEvent(listRes.apps)
      }
      await callAppCenterRpc(ctx, 'launchApp', { appId: app.id })
      setNotice({ kind: 'status', text: formatText(t, 'launchSuccess', { name: app.name }) })
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'launchError', { error: msg }) })
    } finally {
      setLaunchingStandalone(false)
    }
  }

  const handleOpenSettings = () => {
    navigateToAppCenterView(ctx, {
      view: 'detail',
      appId: app.id,
      createdAt: new Date().toISOString(),
    })
  }

  const handleOpenTroubleshoot = () => {
    navigateToAppCenterView(ctx, {
      view: 'troubleshoot',
      appId: app.id,
      createdAt: new Date().toISOString(),
    })
  }

  const handleQuickEditSubmit = async (payload: QuickEditSubmitPayload) => {
    if (quickEditSubmitting) return
    setQuickEditSubmitting(true)
    setQuickEditError(null)
    try {
      const fullInstruction = buildQuickEditInstruction(payload)
      const res = await callAppCenterRpc(ctx, 'startIterate', {
        appId: app.id,
        instruction: fullInstruction,
        skipSelfVerify: payload.skipSelfVerify,
      })
      const cleanPrompt = payload.instruction.trim()
      const optId = `qe-opt-${Date.now()}`
      setQuickEditOpen(false)
      setDrawerSessionId(res.sessionId)
      setDrawerPrompt(cleanPrompt)
      if (cleanPrompt) {
        drawerOptimisticRef.current = { id: optId, text: cleanPrompt, minCount: 1 }
        setDrawerMessages([{ id: optId, role: 'user', text: cleanPrompt, createdAt: Date.now() }])
      } else {
        drawerOptimisticRef.current = null
        setDrawerMessages([])
      }
      setDrawerRunning(true)
      setDrawerHadRun(true)
      prevDrawerRunningRef.current = true
      drawerStartedAtRef.current = Date.now()
      setDrawerElapsedSec(0)
      setDrawerAssistantText(undefined)
      setDrawerTimeline(undefined)
      setDrawerActivity(null)
      setDrawerError(null)
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setQuickEditError(formatText(t, 'iterateStartError', { error: msg }))
    } finally {
      setQuickEditSubmitting(false)
    }
  }

  const handleDrawerSendSteer = async (text: string) => {
    const cleanText = text.trim()
    if (!drawerSessionId || !cleanText || drawerSendingSteer) return
    setDrawerSendingSteer(true)
    try {
      const sent = await steerDshSession(ctx, drawerSessionId, cleanText)
      const optId = `qe-opt-${Date.now()}`
      if (!sent) {
        const nextRes = await callAppCenterRpc(ctx, 'startIterate', {
          appId: app.id,
          instruction: cleanText,
          skipSelfVerify: true,
        })
        drawerOptimisticRef.current = { id: optId, text: cleanText, minCount: 1 }
        setDrawerMessages([{ id: optId, role: 'user', text: cleanText, createdAt: Date.now() }])
        setDrawerSessionId(nextRes.sessionId)
      } else {
        setDrawerMessages((prev) => {
          const nextMinCount = prev.length + 1
          drawerOptimisticRef.current = { id: optId, text: cleanText, minCount: nextMinCount }
          return [...prev, { id: optId, role: 'user', text: cleanText, createdAt: Date.now() }]
        })
      }
      setDrawerSteerText('')
      setDrawerRunning(true)
      setDrawerHadRun(true)
      prevDrawerRunningRef.current = true
      drawerStartedAtRef.current = Date.now()
      setDrawerElapsedSec(0)
    } catch (err) {
      setDrawerError(err instanceof Error ? err.message : String(err))
    } finally {
      setDrawerSendingSteer(false)
    }
  }

  const handleDrawerStop = async () => {
    if (!drawerSessionId || drawerStopping) return
    setDrawerStopping(true)
    try {
      await cancelDshSession(ctx, drawerSessionId)
      setDrawerRunning(false)
      prevDrawerRunningRef.current = false
    } catch {
      // ignore
    } finally {
      setDrawerStopping(false)
    }
  }

  const handlePopoutDrawer = () => {
    if (!drawerSessionId) return
    navigateToAppCenterView(ctx, {
      view: 'create',
      appId: app.id,
      sessionId: drawerSessionId,
      createdAt: new Date().toISOString(),
    })
  }

  const transcribeOverride = useCallback(
    (wavBase64: string) => transcribeAudioBase64(ctx, wavBase64),
    [ctx],
  )

  const iconUrl = resolveAppIconUrl(app)
  const iframeSrc = app.embedUrl
    ? `${app.embedUrl}${app.embedUrl.includes('?') ? '&' : '?'}_r=${reloadNonce}`
    : null
  const drawerCompleted = !drawerRunning && drawerHadRun && !drawerError

  return (
    <section
      className="dsh-app-center-page dsh-app-center-embed-shell"
      data-app-center="embedded"
      aria-label={app.name}
    >
      <style>{CSS}</style>

      {/* Fused 34px Borderless Header */}
      <header className="dsh-app-center-embed-header" data-window-drag="">
        <div className="dsh-app-center-embed-header-left">
          <span className="dsh-app-center-embed-icon" aria-hidden="true">
            {iconUrl ? <img src={iconUrl} alt="" /> : <AppFallbackIcon size={12} />}
          </span>
          <span className="dsh-app-center-embed-name" title={app.name}>
            {app.name}
          </span>
        </div>

        <div className="dsh-app-center-embed-header-right">
          {notice && (
            <span
              className="dsh-app-center-embed-toast"
              data-kind={notice.kind}
              role={notice.kind === 'error' ? 'alert' : 'status'}
            >
              {notice.text}
            </span>
          )}

          <button
            type="button"
            className="dsh-app-center-embed-icon-btn"
            data-active={quickEditOpen || Boolean(drawerSessionId) ? 'true' : undefined}
            aria-label={t('embeddedQuickEdit')}
            title={t('embeddedQuickEdit')}
            onClick={() => {
              setQuickEditError(null)
              setQuickEditOpen((prev) => !prev)
            }}
          >
            <WandIcon size={13} />
          </button>

          {hasFloatingRuntime && (
            <button
              type="button"
              className="dsh-app-center-embed-icon-btn"
              disabled={openingFloating}
              aria-label={t('embeddedFloatingOpen')}
              title={t('embeddedFloatingOpen')}
              onClick={() => void handleOpenFloating()}
            >
              {openingFloating ? <QuietSpinner size={12} /> : <FloatingPanelIcon size={13} />}
            </button>
          )}

          <button
            type="button"
            className="dsh-app-center-embed-icon-btn"
            aria-label={t('embeddedReload')}
            title={t('embeddedReload')}
            onClick={() => setReloadNonce((n) => n + 1)}
          >
            <RefreshIcon size={13} />
          </button>

          <button
            type="button"
            className="dsh-app-center-embed-icon-btn"
            disabled={launchingStandalone}
            aria-busy={launchingStandalone || undefined}
            aria-label={
              app.displayMode === 'both' ? t('openStandaloneApp') : t('switchToBothAndOpen')
            }
            title={
              app.displayMode === 'both' ? t('openStandaloneApp') : t('switchToBothAndOpen')
            }
            onClick={() => void handleOpenStandalone()}
          >
            {launchingStandalone ? <QuietSpinner size={12} /> : <AppWindowIcon size={13} />}
          </button>

          <button
            type="button"
            className="dsh-app-center-embed-icon-btn"
            aria-label={t('embeddedSettings')}
            title={t('embeddedSettings')}
            onClick={handleOpenSettings}
          >
            <SlidersIcon size={13} />
          </button>
        </div>
      </header>

      <div className="dsh-app-center-embed-workspace">
        <div className="dsh-app-center-embed-body">
          {iframeSrc ? (
            <iframe
              key={`${app.id}:${reloadNonce}`}
              ref={iframeRef}
              className="dsh-app-center-embed-iframe"
              src={iframeSrc}
              title={app.name}
              sandbox="allow-scripts allow-same-origin allow-forms allow-downloads allow-modals allow-popups"
              onLoad={postThemeToIframe}
            />
          ) : (
            <div className="dsh-app-center-embed-empty">
              <h2 className="dsh-app-center-embed-empty-title">{t('embeddedUnavailableTitle')}</h2>
              <p className="dsh-app-center-embed-empty-desc">{t('embeddedUnavailableDesc')}</p>
              <div className="dsh-app-center-embed-empty-actions">
                <button
                  type="button"
                  className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                  onClick={() => setReloadNonce((n) => n + 1)}
                >
                  <RefreshIcon size={13} />
                  <span>{t('refresh')}</span>
                </button>
                <button
                  type="button"
                  className="dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm"
                  onClick={handleOpenTroubleshoot}
                >
                  <span>{t('embeddedOpenTroubleshoot')}</span>
                </button>
              </div>
            </div>
          )}

          {/* Cross-Mode In-Place Quick-Edit Overlay over iframe */}
          <QuickEditOverlay
            open={quickEditOpen}
            position="absolute"
            locale={locale}
            defaultSkipSelfVerify={true}
            submitting={quickEditSubmitting}
            error={quickEditError}
            voiceProps={{
              available: true,
              transcribeAudio: transcribeOverride,
            }}
            onClose={() => setQuickEditOpen(false)}
            onSubmit={handleQuickEditSubmit}
          />
        </div>

        {/* Resizable Right-Side Slide-Over Drawer powered by ResizablePanel + AgentOutputView */}
        {drawerSessionId && (
          <ResizablePanel
            side="right"
            defaultWidth={400}
            minWidth={300}
            maxWidth={720}
            storageKey="dsh-app-center.quickEditWidth"
            className="dsh-app-center-embed-drawer"
            handleLabel={t('embeddedQuickEditResizeHandle')}
          >
            <div className="dsh-app-center-embed-drawer-head">
              <div className="dsh-app-center-embed-drawer-title-group">
                {drawerRunning ? (
                  <QuietSpinner size={12} />
                ) : (
                  <span
                    className="dsh-app-center-dot"
                    data-state={drawerError ? 'error' : drawerCompleted ? 'done' : 'idle'}
                    aria-hidden="true"
                  />
                )}
                <span className="dsh-app-center-embed-drawer-title">
                  {t('embeddedQuickEditDrawerTitle')}
                </span>
              </div>
              <div className="dsh-app-center-embed-drawer-actions">
                <button
                  type="button"
                  className="dsh-app-center-embed-icon-btn"
                  aria-label={t('embeddedQuickEditPopout')}
                  title={t('embeddedQuickEditPopout')}
                  onClick={handlePopoutDrawer}
                >
                  <ExternalLinkIcon size={13} />
                </button>
                <button
                  type="button"
                  className="dsh-app-center-embed-icon-btn"
                  aria-label={t('dialogClose')}
                  title={t('dialogClose')}
                  onClick={() => {
                    setDrawerSessionId(null)
                    setDrawerMessages([])
                    drawerOptimisticRef.current = null
                  }}
                >
                  <CloseIcon size={13} />
                </button>
              </div>
            </div>

            <div className="dsh-app-center-embed-drawer-body">
              <AgentOutputView
                mode="build"
                locale={locale}
                compactMode
                stepDisplayMode="concise"
                collapsedReplyMode="final-only"
                timelineAutoCollapse={true}
                showHeader={false}
                appName={app.name}
                initialPrompt={drawerPrompt}
                messages={drawerMessages}
                lastAssistantText={drawerAssistantText}
                fallbackNarrative={
                  drawerCompleted
                    ? t('studioNarrativeDone')
                    : drawerRunning
                      ? t('studioNarrativeWorking')
                      : t('studioNarrativeIdle')
                }
                liveActivity={
                  drawerActivity
                    ? ({
                        phase:
                          drawerActivity.phase === 'tool' || drawerActivity.phase === 'subagent'
                            ? drawerActivity.phase
                            : 'thinking',
                        toolName: drawerActivity.toolName,
                        detail: drawerActivity.detail,
                        activeSubagents: drawerActivity.activeSubagents,
                        recentActions: drawerActivity.recentActions,
                      } satisfies LiveActivityState)
                    : null
                }
                timeline={drawerTimeline}
                isRunning={drawerRunning}
                isCompleted={drawerCompleted}
                elapsedSec={drawerElapsedSec}
                lastError={drawerError}
                showComposer
                inputValue={drawerSteerText}
                onInputChange={setDrawerSteerText}
                onSend={(text) => void handleDrawerSendSteer(text)}
                onStop={() => void handleDrawerStop()}
                sending={drawerSendingSteer}
                stopping={drawerStopping}
                placeholder={t('studioSteerPlaceholder')}
                voiceProps={{
                  available: true,
                  transcribeAudio: transcribeOverride,
                }}
              />
            </div>
          </ResizablePanel>
        )}
      </div>
    </section>
  )
}
