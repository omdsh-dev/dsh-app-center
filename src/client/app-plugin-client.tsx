/**
 * Native DSH Plugin Settings Panel (`plugins.bundle.config`) & Standalone App Plugin Client Factory:
 * - `AppBundleConfigEntry`: Renders directly inside DSH's Plugins -> Settings tab for every
 *   installed APP with a `packageName`:
 *     1. App status/version header + quick Open/Summon button
 *     2. Pending Upgrade banner (if `pendingUpgrade && !dismissed`) with 1-click "交给 AI 平滑升级"
 *     3. Display Mode selector (`sidebar` / `app` / `both`) or "纯悬浮窗形态" badge
 *     4. Reusable declarative `AppSettingsForm`
 *     5. CUA policy selector (if `capabilities.cua === true`)
 *     6. Footer button: "在 APP 中心打开完整设置（能力互通 / 快捷键 / 高级）" -> AppDetail
 * - `defineAppPluginClient`: Minimal Cordis client plugin factory for standalone `dsh-app-*`
 *   packages, delegating cleanly via `ctx.inject(['appCenterClient'], ...)`.
 */
import React, { useCallback, useState } from 'react'
import { AppSettingsForm } from './AppSettingsForm'
import type {
  AppBundleConfigProps,
  AppCenterClientService,
  AppPluginBundleRegistration,
} from './contract/slots'
import {
  AppFallbackIcon,
  ArrowUpCircleIcon,
  ChevronRightIcon,
  FloatingPanelIcon,
  GitMergeIcon,
  MonitorIcon,
  PlayIcon,
  QuietSpinner,
  SlidersIcon,
} from './icons'
import { formatText, type AppCenterLocaleKey } from './locale'
import { getClientService, resolveAppIconUrl } from './rpc'
import { CSS } from './styles'
import type { AppDisplayMode, CuaPolicy, DshClientContext, TranslateFn } from './types'

export function AppBundleConfigEntry({
  view,
  t: slotT,
  useStore,
  api,
  appId,
  packageName,
  title,
  openAppDetail,
  openApp,
  openUpgradeBuildSession,
}: AppBundleConfigProps) {
  const t: TranslateFn = useCallback(
    (key: string, params?: Record<string, string | number>) =>
      slotT(key as AppCenterLocaleKey, params),
    [slotT],
  )

  const app = useStore((s) =>
    s.apps.find((item) => item.id === appId || item.packageName === packageName),
  )

  const [busyKey, setBusyKey] = useState<string | null>(null)
  const [statusNotice, setStatusNotice] = useState<{ kind: 'status' | 'error'; text: string } | null>(
    null,
  )

  const handleNotify = useCallback((kind: 'status' | 'error', text: string) => {
    setStatusNotice({ kind, text })
  }, [])

  if (view === 'summary') {
    return (
      <span>
        {app
          ? `${app.name} · v${app.version}`
          : title || packageName}
      </span>
    )
  }

  if (!app) {
    return (
      <div className="dsh-app-center-page dsh-app-center-bundle-config" data-app-center="bundle-config">
        <style>{CSS}</style>
        <div className="dsh-app-center-settings-card">
          <div className="dsh-app-center-settings-row">
            <div className="dsh-app-center-settings-row-info">
              <div className="dsh-app-center-settings-row-title">{title || packageName}</div>
              <div className="dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap">
                {t('bundleConfigAppNotSynced')}
              </div>
            </div>
            <span className="dsh-app-center-pill">{t('bundleConfigStatusNotReady')}</span>
          </div>
        </div>
        <div className="dsh-app-center-row-config-foot">
          <button
            type="button"
            className="dsh-app-center-full-cta-btn"
            onClick={() => openAppDetail(appId)}
          >
            <span className="dsh-app-center-full-cta-lead">
              <SlidersIcon size={15} />
              <span className="dsh-app-center-full-cta-label">
                {t('bundleConfigOpenFullSettings')}
              </span>
            </span>
            <ChevronRightIcon size={15} className="dsh-app-center-full-cta-arrow" />
          </button>
        </div>
      </div>
    )
  }

  const iconUrl = resolveAppIconUrl(app)
  const isFloatingOnly = app.displayMode === 'floating' && !app.hasMainView
  const pendingUpgrade =
    app.pendingUpgrade && !app.pendingUpgrade.dismissed ? app.pendingUpgrade : null

  const handleDisplayMode = async (nextMode: AppDisplayMode) => {
    if (app.displayMode === nextMode || busyKey !== null) return
    setBusyKey(`mode:${nextMode}`)
    setStatusNotice(null)
    try {
      await api.updateAppMeta({ appId: app.id, displayMode: nextMode })
      await api.refreshState(true)
      setStatusNotice({ kind: 'status', text: t('detailDisplayModeSaved') })
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setStatusNotice({
        kind: 'error',
        text: formatText(t, 'detailDisplayModeSaveError', { error: msg }),
      })
    } finally {
      setBusyKey(null)
    }
  }

  const handleCuaPolicy = async (nextPolicy: CuaPolicy) => {
    if ((app.cuaPolicy ?? 'ask') === nextPolicy || busyKey !== null) return
    setBusyKey(`cua:${nextPolicy}`)
    setStatusNotice(null)
    try {
      await api.updateCapabilities({
        appId: app.id,
        capabilities: app.capabilities,
        cuaPolicy: nextPolicy,
      })
      await api.refreshState(true)
      setStatusNotice({ kind: 'status', text: t('detailCuaPolicySaved') })
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setStatusNotice({
        kind: 'error',
        text: formatText(t, 'detailCuaPolicySaveError', { error: msg }),
      })
    } finally {
      setBusyKey(null)
    }
  }

  const handleStartUpgrade = async () => {
    if (busyKey !== null) return
    setBusyKey('upgrade')
    setStatusNotice(null)
    try {
      const res = await api.startUpgradeApp({ appId: app.id })
      openUpgradeBuildSession(app.id, app.name, res.sessionId)
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setStatusNotice({
        kind: 'error',
        text: formatText(t, 'detailUpgradeError', { error: msg }),
      })
    } finally {
      setBusyKey(null)
    }
  }

  return (
    <div className="dsh-app-center-page dsh-app-center-bundle-config" data-app-center="bundle-config">
      <style>{CSS}</style>

      {/* Status & Version Header */}
      <div className="dsh-app-center-settings-card">
        <div className="dsh-app-center-settings-row">
          <div className="dsh-app-center-row-lead">
            <div className="dsh-app-center-squircle dsh-app-center-squircle-sm" aria-hidden="true">
              {iconUrl ? <img src={iconUrl} alt="" /> : <AppFallbackIcon size={18} />}
            </div>
            <div className="dsh-app-center-settings-row-info">
              <div className="dsh-app-center-settings-row-title-line">
                <span className="dsh-app-center-settings-row-title">{app.name}</span>
                <span className="dsh-app-center-pill dsh-app-center-num">v{app.version}</span>
                <span
                  className="dsh-app-center-pill"
                  data-tone={app.running ? 'business' : 'success'}
                >
                  {app.running ? t('runningBadge') : t('bundleConfigStatusInstalled')}
                </span>
              </div>
              <div className="dsh-app-center-settings-row-desc">
                {app.description || t('noDescription')}
              </div>
            </div>
          </div>

          <button
            type="button"
            className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
            onClick={() => openApp(app)}
          >
            {app.displayMode === 'floating' ? <FloatingPanelIcon size={12} /> : <PlayIcon size={11} />}
            <span>{app.displayMode === 'floating' ? t('summonApp') : t('bundleConfigOpenApp')}</span>
          </button>
        </div>

        {/* Display Mode Row */}
        <div className="dsh-app-center-settings-row">
          <div className="dsh-app-center-settings-row-info">
            <div className="dsh-app-center-settings-row-title">
              {t('bundleConfigDisplayModeLabel')}
            </div>
            <div className="dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap">
              {isFloatingOnly ? t('displayModeFloatingHint') : t('detailDisplayModeRowDesc')}
            </div>
          </div>

          {isFloatingOnly ? (
            <span className="dsh-app-center-pill" data-tone="business">
              <FloatingPanelIcon size={11} />
              <span>
                {app.primaryShortcut
                  ? `${t('bundleConfigFloatingBadge')} · ${app.primaryShortcut}`
                  : t('bundleConfigFloatingBadge')}
              </span>
            </span>
          ) : (
            <div
              className="dsh-app-center-mode-switch"
              role="group"
              aria-label={t('bundleConfigDisplayModeLabel')}
            >
              {(['sidebar', 'app', 'both'] as const).map((option) => {
                const disabledOption = !app.hasMainView && option !== 'app'
                return (
                  <button
                    key={option}
                    type="button"
                    className="dsh-app-center-mode-option"
                    aria-pressed={app.displayMode === option}
                    disabled={busyKey !== null || disabledOption}
                    onClick={() => void handleDisplayMode(option)}
                  >
                    {t(`displayModeShort_${option}`)}
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* CUA Policy Row (if capabilities.cua) */}
        {app.capabilities?.cua === true && (
          <div className="dsh-app-center-settings-row">
            <div className="dsh-app-center-row-lead">
              <span className="dsh-app-center-row-badge" data-tone="warning" aria-hidden="true">
                <MonitorIcon size={14} />
              </span>
              <div className="dsh-app-center-settings-row-info">
                <div className="dsh-app-center-settings-row-title">{t('detailCuaPolicyTitle')}</div>
                <div className="dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap">
                  {t('detailCuaPolicyDesc')}
                </div>
              </div>
            </div>
            <div
              className="dsh-app-center-mode-switch"
              role="group"
              aria-label={t('detailCuaPolicyTitle')}
            >
              {(['allow_always', 'ask', 'deny'] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  className="dsh-app-center-mode-option"
                  aria-pressed={(app.cuaPolicy ?? 'ask') === option}
                  disabled={busyKey !== null}
                  onClick={() => void handleCuaPolicy(option)}
                >
                  {t(`detailCuaPolicy_${option}`)}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Pending Smooth AI Upgrade Banner */}
      {pendingUpgrade && (
        <div className="dsh-app-center-tray">
          <div className="dsh-app-center-tray-inner dsh-app-center-upgrade-card">
            <div className="dsh-app-center-upgrade-head">
              <div className="dsh-app-center-upgrade-title-row">
                <span className="dsh-app-center-row-badge" data-tone="business" aria-hidden="true">
                  <ArrowUpCircleIcon size={14} />
                </span>
                <span className="dsh-app-center-upgrade-title dsh-app-center-num">
                  {formatText(t, 'detailUpgradeTitle', {
                    fromVersion: pendingUpgrade.fromVersion,
                    toVersion: pendingUpgrade.toVersion,
                  })}
                </span>
              </div>
              <button
                type="button"
                className="dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm"
                disabled={busyKey !== null}
                onClick={() => void handleStartUpgrade()}
              >
                {busyKey === 'upgrade' ? <QuietSpinner size={12} /> : <GitMergeIcon size={12} />}
                <span>
                  {busyKey === 'upgrade' ? t('detailUpgradeAiMerging') : t('detailUpgradeAiMerge')}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Declarative App Settings Form */}
      <AppSettingsForm
        api={api}
        appId={app.id}
        schema={app.settingsSchema}
        settingsEntry={app.settingsEntry}
        embedUrl={app.embedUrl}
        t={t}
        compact={true}
        onNotify={handleNotify}
      />

      {statusNotice && (
        <p
          className="dsh-app-center-notice"
          data-kind={statusNotice.kind}
          role={statusNotice.kind === 'error' ? 'alert' : 'status'}
        >
          {statusNotice.text}
        </p>
      )}

      {/* Full-Width Prominent CTA: Jump to Full Settings in App Center */}
      <div className="dsh-app-center-row-config-foot">
        <button
          type="button"
          className="dsh-app-center-full-cta-btn"
          onClick={() => openAppDetail(app.id)}
        >
          <span className="dsh-app-center-full-cta-lead">
            <SlidersIcon size={15} />
            <span className="dsh-app-center-full-cta-label">
              {t('bundleConfigOpenFullSettings')}
            </span>
          </span>
          <ChevronRightIcon size={15} className="dsh-app-center-full-cta-arrow" />
        </button>
      </div>
    </div>
  )
}

/**
 * Factory for standalone APP plugin packages (`dsh-app-*`) to register their native
 * DSH `plugins.bundle.config` settings panel via `ctx.appCenterClient` (Cordis DI).
 */
export function defineAppPluginClient(options: AppPluginBundleRegistration) {
  return {
    name: options.packageName,
    inject: ['slots', 'locale'] as const,
    apply(ctx: DshClientContext): void {
      if (typeof document === 'undefined' || document.documentElement.dataset.platform !== 'darwin') {
        return
      }
      if (typeof ctx.inject === 'function') {
        ctx.inject(['appCenterClient'], (acCtx) => {
          const client = getClientService<AppCenterClientService>(acCtx, 'appCenterClient')
          if (client && typeof client.registerAppPluginBundleConfig === 'function') {
            acCtx.effect(
              () => client.registerAppPluginBundleConfig(options),
              `${options.packageName}: bundle config`,
            )
          }
        })
      }
    },
  }
}
