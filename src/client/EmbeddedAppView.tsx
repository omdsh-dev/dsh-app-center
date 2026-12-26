/**
 * Fused 34px Sidebar Embedded Main View + Standalone-Identical Quick-Edit (`EmbeddedAppView.tsx`):
 * - Sleek, borderless 34px header naturally fused with DSH chrome (zero top/bottom gap):
 *   * Left: 16×16 app squircle icon + app name only (zero bulky mode pill).
 *   * Right: icon-only ghost buttons with crisp tooltips:
 *     Quick-Edit (`WandIcon`, with live running dot when an iteration build is active),
 *     Floating Capsule (`FloatingPanelIcon` when app supports floating),
 *     Reload (`RefreshIcon`), Open Standalone Window (`AppWindowIcon`),
 *     Settings (`SlidersIcon`).
 * - Standalone-Identical Quick-Edit:
 *   * Clicking Quick-Edit captures a real zero-TCC screenshot from the embedded iframe
 *     via `postMessage({ type: 'dsh-capture-screenshot' })` (with short timeout fallback)
 *     and opens `QuickEditOverlay` (`position="absolute"`) directly over the real screenshot.
 *   * Submitting composites annotations onto PNG and invokes `startIterate` with
 *     `{ screenshotDataUrl, region, domHint, hasAnnotations, skipSelfVerify, openBuildPanel: true }`,
 *     launching the exact same independent Swift Build Panel popup (`dsh-app-shell --build-panel`)
 *     as standalone `.app` windows!
 *   * Lightweight background polling tracks only the running indicator dot (clicking
 *     Quick-Edit while running re-focuses the Swift Build Panel) and automatically reloads
 *     the iframe when the iteration finishes.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  QuickEditOverlay,
  type QuickEditSubmitPayload,
} from '../../packages/dsh-app-ui/dist/index.js'
import type { AppCenterApi, EmbeddedAppFactoryProps } from './contract/slots'
import {
  AppFallbackIcon,
  AppWindowIcon,
  FloatingPanelIcon,
  QuietSpinner,
  RefreshIcon,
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
}

const IFRAME_SCREENSHOT_TIMEOUT_MS = 1800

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

export function EmbeddedAppView({
  api,
  speechBridge,
  t,
  app,
  onAppUpdated,
  renderSlot,
}: EmbeddedAppViewProps) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null)
  const [reloadNonce, setReloadNonce] = useState(0)
  const [launchingStandalone, setLaunchingStandalone] = useState(false)
  const [openingFloating, setOpeningFloating] = useState(false)
  const [hasFloatingRuntime, setHasFloatingRuntime] = useState(
    app.formFactor === 'floating',
  )
  const { toasts, pushToast, dismissToast } = useLocalToasts()
  const setNotice = useCallback(
    (next: { kind: 'status' | 'error'; text: string } | null) => {
      if (next && next.text.trim()) {
        pushToast(next.kind, next.text)
      }
    },
    [pushToast],
  )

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
    // If a Quick-Edit build is currently running, re-focus its independent Swift Build Panel popup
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
  const iframeSrc = app.embedUrl
    ? `${app.embedUrl}${app.embedUrl.includes('?') ? '&' : '?'}_r=${reloadNonce}`
    : null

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
          <button
            type="button"
            className="dsh-app-center-embed-icon-btn"
            disabled={quickEditCapturing}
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

          {renderSlot?.('app-center.embedded.toolbar', { app })}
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

          {/* Standalone-Identical Quick-Edit Overlay over real captured iframe screenshot */}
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
