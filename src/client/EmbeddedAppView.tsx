/**
 * True Single Unified 44px Topbar Embedded View + Standalone-Identical Quick-Edit (`EmbeddedAppView.tsx`):
 * - **True Fused Single-Bar Mode (`unifiedTopbar`)**:
 *   * Active immediately (zero flash) for built-in flagship apps (`app.source?.kind === 'builtin'`
 *     or known flagship IDs) and dynamically for any app posting `{ type: 'dsh-topbar-ready', height? }`.
 *   * The `<iframe>` fills 100% height from `top: 0` — ZERO separate host header row stacked above!
 *   * Host utility cluster (`[Upgrade pill?] [Quick-Edit] [Floating?] [Reload] [Standalone] [Settings]`)
 *     overlays cleanly at `top: 0; right: 0; height: 44px` with a delicate `1px × 16px` left hairline,
 *     measured via `ResizeObserver` and synced to the iframe via `?embedded=1&unifiedTopbar=1&topbarHeight=44&hostRightInset=<px>`
 *     + live `postMessage({ type: 'dsh-embedded', ... })` + same-origin CSS custom properties.
 * - **Legacy Fallback Mode**:
 *   * Quiet 36px stacked topbar retained ONLY for legacy third-party apps that do not opt into
 *     unified topbar, or when showing the uninitialized onboarding gate / unavailable state.
 * - **Item 6a Uninitialized Gate**:
 *   * When App Center has not completed onboarding (`onboardingRequired`), shows a calm centered
 *     prompt card ("请先完成 APP 中心初始化引导") with a primary 1-click jump button.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import {
  QuickEditOverlay,
  type QuickEditSubmitPayload,
} from '../../packages/dsh-app-ui/dist/index.js'
import type { AppCenterApi, EmbeddedAppFactoryProps } from './contract/slots'
import {
  AppFallbackIcon,
  AppWindowIcon,
  ArrowUpCircleIcon,
  FloatingPanelIcon,
  QuietSpinner,
  RefreshIcon,
  SidebarIcon,
  SlidersIcon,
  WandIcon,
} from './icons'
import { formatText } from './locale'
import { resolveAppIconUrl } from './rpc'
import { CSS } from './styles'
import { ToastViewport, useLocalToasts } from './Toast'
import type {
  AppSummary,
  SessionBridge,
  SpeechBridge,
  TranslateFn,
} from './types'

export interface EmbeddedAppViewProps {
  api: AppCenterApi
  speechBridge: SpeechBridge
  sessionBridge: SessionBridge
  t: TranslateFn
  app: AppSummary
  onAppUpdated?: (app: AppSummary) => void
  renderSlot?: EmbeddedAppFactoryProps['renderSlot']
  getOnboardingRequired?: () => boolean
  subscribeStore?: (listener: () => void) => () => void
  onboardingRequired?: boolean
}

const IFRAME_SCREENSHOT_TIMEOUT_MS = 1800
const DEFAULT_UNIFIED_TOPBAR_HEIGHT = 44
const NOOP_SUBSCRIBE = () => () => {}

const BUILTIN_UNIFIED_TOPBAR_APP_IDS = new Set([
  'knowledge-studio',
  'paper-reader',
  'flow-pilot',
  'rehearsal-coach',
  'live-island',
  'snap-pilot',
  'audio-notes',
])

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

function estimateHostClusterWidth(hasFloating: boolean, hasUpgradePill: boolean): number {
  let width = 136 // 4 ghost icon buttons (26px) + gaps + left divider + padding
  if (hasFloating) width += 28
  if (hasUpgradePill) width += 126
  return width
}

export function EmbeddedAppView({
  api,
  speechBridge,
  t,
  app,
  onAppUpdated,
  renderSlot,
  getOnboardingRequired,
  subscribeStore,
  onboardingRequired: onboardingRequiredProp,
}: EmbeddedAppViewProps) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null)
  const hostClusterRef = useRef<HTMLDivElement | null>(null)
  const [reloadNonce, setReloadNonce] = useState(0)
  const [launchingStandalone, setLaunchingStandalone] = useState(false)
  const [openingFloating, setOpeningFloating] = useState(false)
  const [startingUpgrade, setStartingUpgrade] = useState(false)
  const [hasFloatingRuntime, setHasFloatingRuntime] = useState(
    app.formFactor === 'floating',
  )
  const [iframeDeclaredUnified, setIframeDeclaredUnified] = useState(false)
  const [unifiedTopbarHeight, setUnifiedTopbarHeight] = useState(DEFAULT_UNIFIED_TOPBAR_HEIGHT)
  const [measuredHostInset, setMeasuredHostInset] = useState<number | null>(null)

  const { toasts, pushToast, dismissToast } = useLocalToasts()
  const setNotice = useCallback(
    (next: { kind: 'status' | 'error'; text: string } | null) => {
      if (next && next.text.trim()) {
        pushToast(next.kind, next.text)
      }
    },
    [pushToast],
  )

  const liveOnboardingRequired = useSyncExternalStore(
    subscribeStore ?? NOOP_SUBSCRIBE,
    () => (getOnboardingRequired ? getOnboardingRequired() : false),
    () => false,
  )
  const onboardingRequired = onboardingRequiredProp ?? liveOnboardingRequired

  // Quick-Edit overlay & lightweight active-build tracker (Build Panel runs in standalone Swift window)
  const [quickEditOpen, setQuickEditOpen] = useState(false)
  const [quickEditCapturing, setQuickEditCapturing] = useState(false)
  const [quickEditScreenshot, setQuickEditScreenshot] = useState<string | undefined>(undefined)
  const [quickEditSubmitting, setQuickEditSubmitting] = useState(false)
  const [quickEditError, setQuickEditError] = useState<string | null>(null)

  const [activeBuildSessionId, setActiveBuildSessionId] = useState<string | null>(null)
  const [activeBuildRunning, setActiveBuildRunning] = useState(false)
  const prevBuildRunningRef = useRef<boolean>(false)

  const locale = useMemo<'zh' | 'en'>(
    () => (t('cancel') === 'Cancel' ? 'en' : 'zh'),
    [t],
  )

  const pendingUpgrade =
    app.pendingUpgrade && !app.pendingUpgrade.dismissed ? app.pendingUpgrade : null

  const supportsUnifiedByDefault =
    app.source?.kind === 'builtin' || BUILTIN_UNIFIED_TOPBAR_APP_IDS.has(app.id)

  const unifiedTopbar =
    !onboardingRequired
    && Boolean(app.embedUrl)
    && (supportsUnifiedByDefault || iframeDeclaredUnified)

  const estimatedHostInset = estimateHostClusterWidth(
    hasFloatingRuntime,
    Boolean(pendingUpgrade),
  )
  const effectiveHostInset = unifiedTopbar
    ? (measuredHostInset ?? estimatedHostInset)
    : 0

  // Reset per-app handshake state when switching apps
  useEffect(() => {
    setIframeDeclaredUnified(false)
    setUnifiedTopbarHeight(DEFAULT_UNIFIED_TOPBAR_HEIGHT)
    setMeasuredHostInset(null)
  }, [app.id])

  // Inspect manifest once per appId to discover `runtime.floating` capability
  useEffect(() => {
    let cancelled = false
    setHasFloatingRuntime(app.formFactor === 'floating')
    void api
      .getApp(app.id)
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
  }, [api, app.id, app.formFactor])

  const syncIframeHostState = useCallback(() => {
    const iframe = iframeRef.current
    const win = iframe?.contentWindow
    if (!win) return
    const theme = detectCurrentDshTheme()
    const inset = unifiedTopbar ? effectiveHostInset : 0
    try {
      const docEl = iframe?.contentDocument?.documentElement
      if (docEl) {
        docEl.dataset.dshEmbedded = '1'
        if (unifiedTopbar) {
          docEl.dataset.dshUnifiedTopbar = '1'
          docEl.style.setProperty('--dsh-topbar-height', `${unifiedTopbarHeight}px`)
          docEl.style.setProperty('--dsh-host-right-inset', `${inset}px`)
        } else {
          delete docEl.dataset.dshUnifiedTopbar
          docEl.style.setProperty('--dsh-host-right-inset', '0px')
        }
      }
    } catch {
      // cross-origin iframe — synced via query params & postMessage below
    }
    try {
      win.postMessage(
        {
          type: 'dsh-embedded',
          embedded: true,
          unifiedTopbar,
          topbarHeight: unifiedTopbarHeight,
          hostRightInset: inset,
        },
        '*',
      )
      win.postMessage({ type: 'dsh-theme', theme }, '*')
    } catch {
      // ignore cross-origin transient failures
    }
  }, [unifiedTopbar, unifiedTopbarHeight, effectiveHostInset])

  // Push live updates whenever unified mode, topbar height, or measured inset changes
  useEffect(() => {
    syncIframeHostState()
  }, [syncIframeHostState])

  // Listen for `{ type: 'dsh-topbar-ready', height? }` from any embedded app iframe
  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const onMessage = (event: MessageEvent) => {
      const win = iframeRef.current?.contentWindow
      if (!win || event.source !== win) return
      const data = event.data
      if (!data || typeof data !== 'object' || data.type !== 'dsh-topbar-ready') return
      setIframeDeclaredUnified(true)
      if (typeof data.height === 'number' && Number.isFinite(data.height)) {
        const clamped = Math.max(32, Math.min(64, Math.round(data.height)))
        setUnifiedTopbarHeight(clamped)
      }
    }
    window.addEventListener('message', onMessage)
    return () => {
      window.removeEventListener('message', onMessage)
    }
  }, [])

  // Measure the exact pixel width of the fused host utility cluster via ResizeObserver
  useEffect(() => {
    if (!unifiedTopbar) {
      setMeasuredHostInset(null)
      return undefined
    }
    const el = hostClusterRef.current
    if (!el) return undefined

    const measure = () => {
      const rect = el.getBoundingClientRect()
      const next = Math.ceil(rect.width)
      if (next > 0) {
        setMeasuredHostInset((prev) => (prev === next ? prev : next))
      }
    }
    measure()

    if (typeof ResizeObserver === 'undefined') return undefined
    const observer = new ResizeObserver(() => measure())
    observer.observe(el)
    return () => {
      observer.disconnect()
    }
  }, [unifiedTopbar, hasFloatingRuntime, pendingUpgrade])

  // Keep embedded iframe theme synchronized live whenever DSH switches light/dark
  useEffect(() => {
    if (typeof document === 'undefined') return undefined
    const observer = new MutationObserver(() => {
      syncIframeHostState()
    })
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'data-color-scheme', 'data-mode', 'class', 'style'],
    })
    const mql = typeof window !== 'undefined'
      ? window.matchMedia?.('(prefers-color-scheme: dark)')
      : undefined
    const onMediaChange = () => syncIframeHostState()
    mql?.addEventListener?.('change', onMediaChange)
    return () => {
      observer.disconnect()
      mql?.removeEventListener?.('change', onMediaChange)
    }
  }, [syncIframeHostState])

  // Lightweight background status polling ONLY while an active Quick-Edit session is running
  useEffect(() => {
    if (!activeBuildSessionId) return undefined
    let disposed = false
    let timer: number | undefined

    const poll = async () => {
      if (disposed) return
      let nextRunning = prevBuildRunningRef.current
      if (typeof document === 'undefined' || !document.hidden) {
        try {
          const st = await api.getCreationPromptStatus(activeBuildSessionId)
          if (disposed) return
          nextRunning = Boolean(st.running)
          setActiveBuildRunning(nextRunning)

          if (prevBuildRunningRef.current && !nextRunning) {
            prevBuildRunningRef.current = false
            setActiveBuildSessionId(null)
            if (!st.lastError) {
              setReloadNonce((n) => n + 1)
              setNotice({ kind: 'status', text: t('embeddedQuickEditDoneReloaded') })
            }
            return
          }
          prevBuildRunningRef.current = nextRunning
        } catch {
          // ignore transient poll failure
        }
      }
      if (!disposed) {
        timer = window.setTimeout(() => { void poll() }, nextRunning ? 1500 : 3000)
      }
    }

    void poll()
    return () => {
      disposed = true
      if (timer !== undefined) window.clearTimeout(timer)
    }
  }, [api, activeBuildSessionId, setNotice, t])

  // Zero-TCC live viewport screenshot capture from the embedded iframe via postMessage
  const captureIframeScreenshot = useCallback(async (): Promise<string | undefined> => {
    const win = iframeRef.current?.contentWindow
    if (!win || typeof window === 'undefined') return undefined
    const requestId = `qe-cap-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
    return await new Promise<string | undefined>((resolve) => {
      let settled = false
      const finish = (dataUrl?: string) => {
        if (settled) return
        settled = true
        window.clearTimeout(timer)
        window.removeEventListener('message', onMessage)
        resolve(dataUrl)
      }
      const onMessage = (ev: MessageEvent) => {
        const data = ev?.data
        if (
          !data ||
          typeof data !== 'object' ||
          data.type !== 'dsh-capture-screenshot-result' ||
          data.requestId !== requestId
        ) {
          return
        }
        if (
          data.ok === true &&
          typeof data.dataUrl === 'string' &&
          data.dataUrl.startsWith('data:image/')
        ) {
          finish(data.dataUrl)
        } else {
          finish(undefined)
        }
      }
      const timer = window.setTimeout(() => finish(undefined), IFRAME_SCREENSHOT_TIMEOUT_MS)
      window.addEventListener('message', onMessage)
      try {
        win.postMessage({ type: 'dsh-capture-screenshot', requestId }, '*')
      } catch {
        finish(undefined)
      }
    })
  }, [])

  const handleQuickEditButtonClick = async () => {
    if (quickEditCapturing) return
    if (activeBuildSessionId && activeBuildRunning) {
      try {
        const res = await api.openBuildPanel({
          appId: app.id,
          sessionId: activeBuildSessionId,
        })
        if (!res.opened) {
          api.navigateToView({
            view: 'create',
            appId: app.id,
            sessionId: activeBuildSessionId,
            createdAt: new Date().toISOString(),
          })
        }
      } catch {
        api.navigateToView({
          view: 'create',
          appId: app.id,
          sessionId: activeBuildSessionId,
          createdAt: new Date().toISOString(),
        })
      }
      return
    }
    if (quickEditOpen) {
      setQuickEditOpen(false)
      setQuickEditScreenshot(undefined)
      return
    }
    setQuickEditError(null)
    setQuickEditCapturing(true)
    try {
      const dataUrl = await captureIframeScreenshot()
      setQuickEditScreenshot(dataUrl)
    } finally {
      setQuickEditCapturing(false)
      setQuickEditOpen(true)
    }
  }

  const handleSmoothUpgrade = async () => {
    if (startingUpgrade) return
    setStartingUpgrade(true)
    try {
      const res = await api.startUpgradeApp({ appId: app.id })
      api.navigateToView({
        view: 'create',
        appId: app.id,
        sessionId: res.sessionId,
        createdAt: new Date().toISOString(),
      })
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'detailUpgradeError', { error: msg }) })
    } finally {
      setStartingUpgrade(false)
    }
  }

  const handleOpenFloating = async () => {
    if (openingFloating) return
    setOpeningFloating(true)
    setNotice(null)
    try {
      await api.openAppFloating({ appId: app.id })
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
        const updated = await api.updateAppMeta({
          appId: app.id,
          displayMode: 'both',
        })
        onAppUpdated?.(updated.app)
      }
      await api.launchApp(app.id)
      setNotice({ kind: 'status', text: formatText(t, 'launchSuccess', { name: app.name }) })
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'launchError', { error: msg }) })
    } finally {
      setLaunchingStandalone(false)
    }
  }

  const handleOpenSettings = () => {
    api.navigateToView({
      view: 'detail',
      appId: app.id,
      createdAt: new Date().toISOString(),
    })
  }

  const handleOpenTroubleshoot = () => {
    api.navigateToView({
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
      const res = await api.startIterate({
        appId: app.id,
        instruction: payload.instruction.trim(),
        ...(payload.screenshotDataUrl ? { screenshotDataUrl: payload.screenshotDataUrl } : {}),
        ...(payload.region ? { region: payload.region } : {}),
        ...(payload.domHint ? { domHint: payload.domHint } : {}),
        hasAnnotations: payload.hasAnnotations,
        skipSelfVerify: payload.skipSelfVerify,
        openBuildPanel: true,
      })
      setQuickEditOpen(false)
      setQuickEditScreenshot(undefined)
      setActiveBuildSessionId(res.sessionId)
      setActiveBuildRunning(true)
      prevBuildRunningRef.current = true
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setQuickEditError(formatText(t, 'iterateStartError', { error: msg }))
    } finally {
      setQuickEditSubmitting(false)
    }
  }

  const transcribeOverride = useCallback(
    (wavBase64: string) => speechBridge.transcribeAudio(wavBase64),
    [speechBridge],
  )

  const iconUrl = resolveAppIconUrl(app)

  // Stable iframe URL per (app.embedUrl, reloadNonce) so ResizeObserver inset refinements
  // update via postMessage without ever reloading the iframe!
  const initialQueryInsetRef = useRef<{ key: string; inset: number }>({
    key: '',
    inset: estimatedHostInset,
  })
  const urlKey = `${app.id}:${app.embedUrl ?? ''}:${reloadNonce}`
  if (initialQueryInsetRef.current.key !== urlKey) {
    initialQueryInsetRef.current = {
      key: urlKey,
      inset: estimatedHostInset,
    }
  }

  const iframeSrc = useMemo(() => {
    if (!app.embedUrl) return null
    const sep = app.embedUrl.includes('?') ? '&' : '?'
    const params = supportsUnifiedByDefault
      ? `embedded=1&unifiedTopbar=1&topbarHeight=${DEFAULT_UNIFIED_TOPBAR_HEIGHT}&hostRightInset=${initialQueryInsetRef.current.inset}&_r=${reloadNonce}`
      : `embedded=1&_r=${reloadNonce}`
    return `${app.embedUrl}${sep}${params}`
  }, [app.embedUrl, reloadNonce, supportsUnifiedByDefault])

  const hostActionButtons = (
    <>
      {pendingUpgrade && !onboardingRequired && (
        <button
          type="button"
          className="dsh-app-center-embed-upgrade-pill"
          disabled={startingUpgrade}
          title={formatText(t, 'embeddedUpgradeTooltip', {
            version: pendingUpgrade.toVersion,
          })}
          onClick={() => void handleSmoothUpgrade()}
        >
          {startingUpgrade ? <QuietSpinner size={11} /> : <ArrowUpCircleIcon size={12} />}
          <span>{t('embeddedUpgradePill')}</span>
        </button>
      )}

      <button
        type="button"
        className="dsh-app-center-embed-icon-btn"
        disabled={quickEditCapturing || onboardingRequired}
        data-active={quickEditOpen || activeBuildRunning ? 'true' : undefined}
        aria-label={t('embeddedQuickEdit')}
        title={t('embeddedQuickEdit')}
        onClick={() => void handleQuickEditButtonClick()}
      >
        {quickEditCapturing ? <QuietSpinner size={12} /> : <WandIcon size={13} />}
        {activeBuildRunning && (
          <span className="dsh-app-center-embed-run-dot" aria-hidden="true" />
        )}
      </button>

      {hasFloatingRuntime && (
        <button
          type="button"
          className="dsh-app-center-embed-icon-btn"
          disabled={openingFloating || onboardingRequired}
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
        disabled={onboardingRequired}
        aria-label={t('embeddedReload')}
        title={t('embeddedReload')}
        onClick={() => setReloadNonce((n) => n + 1)}
      >
        <RefreshIcon size={13} />
      </button>

      <button
        type="button"
        className="dsh-app-center-embed-icon-btn"
        disabled={launchingStandalone || onboardingRequired}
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

      {renderSlot?.('app-center.embedded.toolbar', { app })}
    </>
  )

  return (
    <section
      className="dsh-app-center-page dsh-app-center-embed-shell"
      data-app-center="embedded"
      data-unified-topbar={unifiedTopbar ? 'true' : undefined}
      aria-label={app.name}
    >
      <style>{CSS}</style>

      {/* Legacy stacked 36px fallback header ONLY when not in True Fused Single-Bar Mode */}
      {!unifiedTopbar && (
        <header className="dsh-app-center-embed-header" data-window-drag="">
          <div className="dsh-app-center-embed-header-left">
            <span className="dsh-app-center-embed-icon" aria-hidden="true">
              {iconUrl ? <img src={iconUrl} alt="" /> : <AppFallbackIcon size={12} />}
            </span>
            <span className="dsh-app-center-embed-name" title={app.name}>
              {app.name}
            </span>
          </div>

          <div className="dsh-app-center-embed-header-right">{hostActionButtons}</div>
        </header>
      )}

      <div className="dsh-app-center-embed-workspace">
        <div className="dsh-app-center-embed-body">
          {onboardingRequired ? (
            /* Item 6a: Uninitialized App Center Gate */
            <div className="dsh-app-center-embed-gate">
              <div className="dsh-app-center-tray dsh-app-center-embed-gate-tray">
                <div className="dsh-app-center-tray-inner dsh-app-center-embed-gate-card">
                  <div className="dsh-app-center-embed-gate-icon" aria-hidden="true">
                    <SidebarIcon size={22} />
                  </div>
                  <h2 className="dsh-app-center-embed-empty-title">
                    {t('embeddedInitGateTitle')}
                  </h2>
                  <p className="dsh-app-center-embed-empty-desc">
                    {formatText(t, 'embeddedInitGateDesc', { name: app.name })}
                  </p>
                  <div className="dsh-app-center-embed-empty-actions">
                    <button
                      type="button"
                      className="dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-md"
                      onClick={() => api.openOnboarding()}
                    >
                      <span>{t('embeddedInitGateAction')}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : iframeSrc ? (
            <>
              <iframe
                key={`${app.id}:${reloadNonce}`}
                ref={iframeRef}
                className="dsh-app-center-embed-iframe"
                src={iframeSrc}
                title={app.name}
                sandbox="allow-scripts allow-same-origin allow-forms allow-downloads allow-modals allow-popups"
                onLoad={syncIframeHostState}
              />

              {/* True Fused Single-Bar Mode: transparent top-right host utility cluster */}
              {unifiedTopbar && (
                <div
                  ref={hostClusterRef}
                  className="dsh-app-center-embed-host-cluster"
                  style={{ height: `${unifiedTopbarHeight}px` }}
                >
                  {hostActionButtons}
                </div>
              )}
            </>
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

          {/* Standalone-Identical Quick-Edit Overlay over real captured iframe screenshot */}
          {!onboardingRequired && (
            <QuickEditOverlay
              open={quickEditOpen}
              screenshotDataUrl={quickEditScreenshot}
              position="absolute"
              locale={locale}
              defaultSkipSelfVerify={true}
              submitting={quickEditSubmitting}
              error={quickEditError}
              captureDomHint={() => ''}
              voiceProps={{
                available: true,
                transcribeAudio: transcribeOverride,
              }}
              onClose={() => {
                setQuickEditOpen(false)
                setQuickEditScreenshot(undefined)
              }}
              onSubmit={handleQuickEditSubmit}
            />
          )}
        </div>
      </div>

      <ToastViewport
        toasts={toasts}
        onDismiss={dismissToast}
        closeLabel={t('dialogClose')}
      />
    </section>
  )
}
