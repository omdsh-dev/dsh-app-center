/**
 * Compact `plugins.row.config` entry (`key: 'dsh-app-center#app-center'`)
 * rendered inside DSH's Plugins settings page.
 *
 * Uses `useStore` + injected typed verbs (ZERO raw `ctx`) and DSH theme tokens only.
 */
import React, { useState } from 'react'
import type { SettingsRowConfigProps } from './contract/slots'
import { ChevronRightIcon, SlidersIcon } from './icons'
import { CSS } from './styles'
import type { PluginScopeMode, UserMode } from './types'

export function SettingsRowEntry({
  view,
  t,
  useStore,
  setMode,
  setPluginScope,
  openAppCenterSettings,
}: SettingsRowConfigProps) {
  const mode = useStore((s) => s.mode ?? 'ordinary')
  const pluginScopes = useStore((s) => s.pluginScopes)
  const [busyKey, setBusyKey] = useState<string | null>(null)

  if (view === 'summary') {
    return <span>{t('rowConfigSummary')}</span>
  }

  const handleMode = async (next: UserMode) => {
    if (next === mode || busyKey !== null) return
    setBusyKey(`mode:${next}`)
    try {
      await setMode(next)
    } finally {
      setBusyKey(null)
    }
  }

  const handleScope = async (key: 'betterPtc' | 'betterAsk', next: PluginScopeMode) => {
    if (pluginScopes[key] === next || busyKey !== null) return
    setBusyKey(`scope:${key}`)
    try {
      await setPluginScope(key, next)
    } finally {
      setBusyKey(null)
    }
  }

  return (
    <div className="dsh-app-center-page dsh-app-center-row-config" data-app-center="row-config">
      <style>{CSS}</style>

      <div className="dsh-app-center-settings-card">
        <div className="dsh-app-center-settings-row">
          <div className="dsh-app-center-settings-row-info">
            <div className="dsh-app-center-settings-row-title">{t('rowConfigModeLabel')}</div>
            <div className="dsh-app-center-settings-row-desc">
              {t(
                mode === 'ordinary'
                  ? 'onboardingOrdinaryDescription'
                  : 'onboardingProfessionalDescription',
              )}
            </div>
          </div>
          <div
            className="dsh-app-center-mode-switch"
            role="group"
            aria-label={t('rowConfigModeLabel')}
          >
            <button
              type="button"
              className="dsh-app-center-mode-option"
              aria-pressed={mode === 'ordinary'}
              disabled={busyKey !== null}
              onClick={() => void handleMode('ordinary')}
            >
              {t('modeOrdinary')}
            </button>
            <button
              type="button"
              className="dsh-app-center-mode-option"
              aria-pressed={mode === 'professional'}
              disabled={busyKey !== null}
              onClick={() => void handleMode('professional')}
            >
              {t('modeProfessional')}
            </button>
          </div>
        </div>

        <div className="dsh-app-center-settings-row">
          <div className="dsh-app-center-settings-row-info">
            <div className="dsh-app-center-settings-row-title">{t('pluginScopePtcTitle')}</div>
            <div className="dsh-app-center-settings-row-desc">{t('pluginScopePtcDesc')}</div>
          </div>
          <div
            className="dsh-app-center-mode-switch"
            role="group"
            aria-label={t('pluginScopePtcTitle')}
          >
            <button
              type="button"
              className="dsh-app-center-mode-option"
              aria-pressed={pluginScopes.betterPtc === 'app-center-only'}
              disabled={busyKey !== null}
              onClick={() => void handleScope('betterPtc', 'app-center-only')}
            >
              {t('scopeAppCenterOnly')}
            </button>
            <button
              type="button"
              className="dsh-app-center-mode-option"
              aria-pressed={pluginScopes.betterPtc === 'all'}
              disabled={busyKey !== null}
              onClick={() => void handleScope('betterPtc', 'all')}
            >
              {t('scopeAllSessions')}
            </button>
          </div>
        </div>

        <div className="dsh-app-center-settings-row">
          <div className="dsh-app-center-settings-row-info">
            <div className="dsh-app-center-settings-row-title">{t('pluginScopeAskTitle')}</div>
            <div className="dsh-app-center-settings-row-desc">{t('pluginScopeAskDesc')}</div>
          </div>
          <div
            className="dsh-app-center-mode-switch"
            role="group"
            aria-label={t('pluginScopeAskTitle')}
          >
            <button
              type="button"
              className="dsh-app-center-mode-option"
              aria-pressed={pluginScopes.betterAsk === 'app-center-only'}
              disabled={busyKey !== null}
              onClick={() => void handleScope('betterAsk', 'app-center-only')}
            >
              {t('scopeAppCenterOnly')}
            </button>
            <button
              type="button"
              className="dsh-app-center-mode-option"
              aria-pressed={pluginScopes.betterAsk === 'all'}
              disabled={busyKey !== null}
              onClick={() => void handleScope('betterAsk', 'all')}
            >
              {t('scopeAllSessions')}
            </button>
          </div>
        </div>
      </div>

      <div className="dsh-app-center-row-config-foot">
        <button
          type="button"
          className="dsh-app-center-full-cta-btn"
          onClick={openAppCenterSettings}
        >
          <span className="dsh-app-center-full-cta-lead">
            <SlidersIcon size={15} />
            <span className="dsh-app-center-full-cta-label">
              {t('rowConfigOpenSettings').replace(/\s*→\s*$/, '')}
            </span>
          </span>
          <ChevronRightIcon size={15} className="dsh-app-center-full-cta-arrow" />
        </button>
      </div>
    </div>
  )
}
