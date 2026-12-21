/**
 * Dedicated Settings Center sub-view (`SettingsView.tsx`) — Version B borderless top bar:
 *   1. Collaboration mode (`ordinary` / `professional`)
 *   2. Voice & Read Aloud (`deepseek-asr` / `deepseek-tts` live status + sync button)
 *   3. Permissions & Local Storage (CUA default policy, local bridge status, Finder paths)
 */
import React, { useEffect, useState } from 'react'
import { ArrowLeftIcon, FolderIcon, RefreshIcon } from './icons'
import { formatText } from './locale'
import { callAppCenterRpc } from './rpc'
import type {
  BridgeStatusInfo,
  DefaultCuaPolicy,
  DshClientContext,
  TranslateFn,
  UserMode,
  VoiceStatusInfo,
} from './types'

export interface SettingsViewProps {
  ctx: DshClientContext
  t: TranslateFn
  mode: UserMode
  voice: VoiceStatusInfo | null
  bridge: BridgeStatusInfo | null
  paths: { appsDir: string; applicationsDir: string } | null
  defaultCuaPolicy: DefaultCuaPolicy
  onBack: () => void
  onOpenTroubleshoot: () => void
  onModeChange: (mode: UserMode) => void
  onVoiceUpdated: (voice: VoiceStatusInfo) => void
  onDefaultCuaPolicyUpdated: (policy: DefaultCuaPolicy) => void
}

export function SettingsView({
  ctx,
  t,
  mode,
  voice,
  bridge,
  paths,
  defaultCuaPolicy,
  onBack,
  onOpenTroubleshoot,
  onModeChange,
  onVoiceUpdated,
  onDefaultCuaPolicyUpdated,
}: SettingsViewProps) {
  const [syncingVoice, setSyncingVoice] = useState(false)
  const [savingPolicy, setSavingPolicy] = useState(false)
  const [openingTarget, setOpeningTarget] = useState<'appsDir' | 'applicationsDir' | null>(null)
  const [notice, setNotice] = useState<{ kind: 'status' | 'error'; text: string } | null>(null)

  useEffect(() => {
    if (!notice || notice.kind !== 'status') return undefined
    const timer = window.setTimeout(() => setNotice(null), 3500)
    return () => window.clearTimeout(timer)
  }, [notice])

  const handleSyncVoice = async () => {
    setSyncingVoice(true)
    setNotice(null)
    try {
      const res = await callAppCenterRpc(ctx, 'syncVoiceRemote', undefined)
      onVoiceUpdated(res.voice)
      setNotice({ kind: 'status', text: t('settingsSyncVoiceDone') })
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'settingsSyncVoiceError', { error: msg }) })
    } finally {
      setSyncingVoice(false)
    }
  }

  const handleChangeCuaPolicy = async (policy: DefaultCuaPolicy) => {
    if (policy === defaultCuaPolicy || savingPolicy) return
    setSavingPolicy(true)
    setNotice(null)
    try {
      const res = await callAppCenterRpc(ctx, 'setDefaultCuaPolicy', { policy })
      onDefaultCuaPolicyUpdated(res.defaultCuaPolicy)
      setNotice({ kind: 'status', text: t('settingsCuaSaved') })
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: msg })
    } finally {
      setSavingPolicy(false)
    }
  }

  const handleOpenFinder = async (target: 'appsDir' | 'applicationsDir') => {
    setOpeningTarget(target)
    try {
      await callAppCenterRpc(ctx, 'openPathInFinder', { target })
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'settingsOpenFinderError', { error: msg }) })
    } finally {
      setOpeningTarget(null)
    }
  }

  const sttSub = !voice || !voice.sttAvailable
    ? t('settingsVoiceUnavailable')
    : formatText(t, voice.sttIsRemote ? 'settingsVoiceRemote' : 'settingsVoiceLocal', {
        provider: voice.sttProvider || 'deepseek-asr',
      })

  const ttsSub = !voice || !voice.ttsAvailable
    ? t('settingsVoiceUnavailable')
    : formatText(t, voice.ttsIsRemote ? 'settingsVoiceRemote' : 'settingsVoiceLocal', {
        provider: voice.ttsProvider || 'deepseek-tts',
      })

  const bridgeOnline = bridge?.running === true

  return (
    <div className="dsh-app-center-view">
      <header className="dsh-app-center-topbar" data-window-drag="">
        <div className="dsh-app-center-topbar-left">
          <nav className="dsh-app-center-breadcrumb" aria-label="Breadcrumb">
            <button
              type="button"
              className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
              onClick={onBack}
            >
              <ArrowLeftIcon size={13} />
              <span>{t('backToList')}</span>
            </button>
            <span className="dsh-app-center-breadcrumb-sep" aria-hidden="true">/</span>
            <h1 className="dsh-app-center-breadcrumb-current" style={{ margin: 0, fontSize: 'inherit' }}>
              {t('settingsTitle')}
            </h1>
          </nav>
        </div>
      </header>

      <div className="dsh-app-center-scroll">
        <div className="dsh-app-center-container-settings dsh-app-center-settings">
          {notice && (
            <p
              className="dsh-app-center-notice"
              data-kind={notice.kind}
              role={notice.kind === 'error' ? 'alert' : 'status'}
            >
              {notice.text}
            </p>
          )}

          {/* Group 1: Collaboration Mode */}
          <section className="dsh-app-center-settings-group">
            <h2 className="dsh-app-center-settings-label">{t('settingsSectionMode')}</h2>
            <div className="dsh-app-center-tray">
              <div className="dsh-app-center-choices" role="radiogroup" aria-label={t('settingsSectionMode')}>
                {(['ordinary', 'professional'] as const).map((option) => {
                  const selected = mode === option
                  return (
                    <button
                      key={option}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      className="dsh-app-center-choice"
                      data-selected={selected ? 'true' : undefined}
                      onClick={() => {
                        if (!selected) onModeChange(option)
                      }}
                    >
                      <span className="dsh-app-center-choice-head">
                        <span className="dsh-app-center-choice-title">
                          {t(option === 'ordinary' ? 'modeOrdinary' : 'modeProfessional')}
                        </span>
                        <span
                          className="dsh-app-center-radio-dot"
                          data-selected={selected ? 'true' : undefined}
                          aria-hidden="true"
                        />
                      </span>
                      <span className="dsh-app-center-choice-description">
                        {t(
                          option === 'ordinary'
                            ? 'onboardingOrdinaryDescription'
                            : 'onboardingProfessionalDescription',
                        )}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </section>

          {/* Group 2: Voice & Read Aloud */}
          <section className="dsh-app-center-settings-group">
            <div className="dsh-app-center-settings-group-head">
              <h2 className="dsh-app-center-settings-label">{t('settingsSectionVoice')}</h2>
              <button
                type="button"
                className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                disabled={syncingVoice}
                onClick={() => void handleSyncVoice()}
              >
                <RefreshIcon size={12} />
                <span>{syncingVoice ? t('settingsSyncingVoice') : t('settingsSyncVoice')}</span>
              </button>
            </div>

            <div className="dsh-app-center-settings-card">
              <div className="dsh-app-center-settings-row">
                <div className="dsh-app-center-settings-row-info">
                  <div className="dsh-app-center-settings-row-title">{t('settingsSttTitle')}</div>
                  <div className="dsh-app-center-settings-row-desc">{sttSub}</div>
                </div>
                <span
                  className="dsh-app-center-status-inline"
                  data-tone={voice?.sttAvailable ? 'success' : 'muted'}
                >
                  <span
                    className="dsh-app-center-dot"
                    data-state={voice?.sttAvailable ? 'online' : 'idle'}
                    aria-hidden="true"
                  />
                  <span>{voice?.sttAvailable ? t('settingsVoiceReady') : t('settingsVoiceNotReady')}</span>
                </span>
              </div>

              <div className="dsh-app-center-settings-row">
                <div className="dsh-app-center-settings-row-info">
                  <div className="dsh-app-center-settings-row-title">{t('settingsTtsTitle')}</div>
                  <div className="dsh-app-center-settings-row-desc">{ttsSub}</div>
                </div>
                <span
                  className="dsh-app-center-status-inline"
                  data-tone={voice?.ttsAvailable ? 'success' : 'muted'}
                >
                  <span
                    className="dsh-app-center-dot"
                    data-state={voice?.ttsAvailable ? 'online' : 'idle'}
                    aria-hidden="true"
                  />
                  <span>{voice?.ttsAvailable ? t('settingsVoiceReady') : t('settingsVoiceNotReady')}</span>
                </span>
              </div>
            </div>
          </section>

          {/* Group 3: Permissions & Local Storage */}
          <section className="dsh-app-center-settings-group">
            <h2 className="dsh-app-center-settings-label">{t('settingsSectionStorage')}</h2>

            <div className="dsh-app-center-settings-card">
              <div className="dsh-app-center-settings-row">
                <div className="dsh-app-center-settings-row-info">
                  <div className="dsh-app-center-settings-row-title">{t('settingsCuaPolicyTitle')}</div>
                  <div className="dsh-app-center-settings-row-desc">{t('settingsCuaPolicyDesc')}</div>
                </div>
                <div className="dsh-app-center-mode-switch" role="group" aria-label={t('settingsCuaPolicyTitle')}>
                  <button
                    type="button"
                    className="dsh-app-center-mode-option"
                    aria-pressed={defaultCuaPolicy === 'ask'}
                    disabled={savingPolicy}
                    onClick={() => void handleChangeCuaPolicy('ask')}
                  >
                    {t('settingsCuaAsk')}
                  </button>
                  <button
                    type="button"
                    className="dsh-app-center-mode-option"
                    aria-pressed={defaultCuaPolicy === 'deny'}
                    disabled={savingPolicy}
                    onClick={() => void handleChangeCuaPolicy('deny')}
                  >
                    {t('settingsCuaDeny')}
                  </button>
                </div>
              </div>

              <div className="dsh-app-center-settings-row">
                <div className="dsh-app-center-settings-row-info">
                  <div className="dsh-app-center-settings-row-title">{t('settingsBridgeTitle')}</div>
                  <div className="dsh-app-center-settings-row-desc">
                    {bridgeOnline ? t('settingsBridgeReady') : t('settingsBridgeOffline')}
                  </div>
                </div>
                <div className="dsh-app-center-chip-row">
                  <span
                    className="dsh-app-center-status-inline"
                    data-tone={bridgeOnline ? 'success' : 'muted'}
                  >
                    <span
                      className="dsh-app-center-dot"
                      data-state={bridgeOnline ? 'online' : 'warn'}
                      aria-hidden="true"
                    />
                    <span>{bridgeOnline ? t('settingsBridgeReady') : t('settingsBridgeOffline')}</span>
                  </span>
                  <button
                    type="button"
                    className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                    onClick={onOpenTroubleshoot}
                  >
                    <span>{t('settingsOpenTroubleshoot')}</span>
                  </button>
                </div>
              </div>

              <div className="dsh-app-center-settings-row">
                <div className="dsh-app-center-settings-row-info">
                  <div className="dsh-app-center-settings-row-title">{t('settingsAppsDirTitle')}</div>
                  <div className="dsh-app-center-settings-row-desc dsh-app-center-mono" title={paths?.appsDir}>
                    {paths?.appsDir || '~/.dsh/app-center/apps'}
                  </div>
                </div>
                <button
                  type="button"
                  className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                  disabled={openingTarget !== null}
                  onClick={() => void handleOpenFinder('appsDir')}
                >
                  <FolderIcon size={12} />
                  <span>{t('settingsOpenInFinder')}</span>
                </button>
              </div>

              <div className="dsh-app-center-settings-row">
                <div className="dsh-app-center-settings-row-info">
                  <div className="dsh-app-center-settings-row-title">{t('settingsApplicationsDirTitle')}</div>
                  <div
                    className="dsh-app-center-settings-row-desc dsh-app-center-mono"
                    title={paths?.applicationsDir}
                  >
                    {paths?.applicationsDir || '~/Applications'}
                  </div>
                </div>
                <button
                  type="button"
                  className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                  disabled={openingTarget !== null}
                  onClick={() => void handleOpenFinder('applicationsDir')}
                >
                  <FolderIcon size={12} />
                  <span>{t('settingsOpenInFinder')}</span>
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
