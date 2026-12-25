/**
 * Dedicated Settings Center sub-view (`SettingsView.tsx`):
 *   1. Collaboration mode (`ordinary` / `professional`)
 *   2. Global App Models (`primary` / `auxiliary` with DeepSeek Flash High/Low defaults)
 *   3. Plugin Capability Scopes (`betterPtc` / `betterAsk`, live! + bundled GenUI info) + Reopen Setup Guide
 *   4. Permissions & Helper Status (`DSH App Center Helper.app`, mic/accessibility, install/start)
 *   5. Global Shortcuts (`HotkeyManager` wired to `listHotkeys`/`setHotkey`/`removeHotkey`)
 *   6. Voice & Read Aloud (`deepseek-asr` / `deepseek-tts` live status + sync button)
 *   7. Permissions & Local Storage (CUA default policy, local bridge status, Finder paths)
 */
import React, { useCallback, useEffect, useState } from 'react'
import { HotkeyManager } from './HotkeyManager'
import {
  ArrowLeftIcon,
  FolderIcon,
  QuietSpinner,
  RefreshIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from './icons'
import { formatText } from './locale'
import { ModelSelector } from './ModelSelector'
import { callAppCenterRpc, dispatchPluginScopesUpdatedEvent } from './rpc'
import {
  DEFAULT_LLM_MAX_CONCURRENCY,
  MAX_LLM_MAX_CONCURRENCY,
  MIN_LLM_MAX_CONCURRENCY,
  normalizeLlmMaxConcurrency,
  type AppModelRole,
  type AppModelsState,
  type AppSummary,
  type BridgeStatusInfo,
  type DefaultCuaPolicy,
  type DshClientContext,
  type GlobalHotkeyBinding,
  type HelperStatusInfo,
  type HotkeyConflictInfo,
  type LlmQueueStats,
  type ModelSelectionChoice,
  type PluginScopeMode,
  type PluginScopes,
  type TranslateFn,
  type UserMode,
  type VoiceStatusInfo,
} from './types'

export interface SettingsViewProps {
  ctx: DshClientContext
  t: TranslateFn
  mode: UserMode
  apps: readonly AppSummary[]
  appModels: AppModelsState | null
  llmMaxConcurrency: number
  llmQueue: LlmQueueStats | null
  pluginScopes: Required<PluginScopes>
  helper: HelperStatusInfo | null
  hotkeys: readonly GlobalHotkeyBinding[]
  voice: VoiceStatusInfo | null
  bridge: BridgeStatusInfo | null
  paths: { appsDir: string; applicationsDir: string } | null
  defaultCuaPolicy: DefaultCuaPolicy
  onBack: () => void
  onOpenTroubleshoot: () => void
  onReopenOnboarding: () => void
  onModeChange: (mode: UserMode) => void
  onAppModelsUpdated: (next: AppModelsState) => void
  onLlmConcurrencyUpdated: (next: { llmMaxConcurrency: number; llmQueue: LlmQueueStats }) => void
  onPluginScopesUpdated: (next: Required<PluginScopes>) => void
  onHelperUpdated: (next: HelperStatusInfo) => void
  onHotkeysUpdated: (next: GlobalHotkeyBinding[]) => void
  onVoiceUpdated: (voice: VoiceStatusInfo) => void
  onDefaultCuaPolicyUpdated: (policy: DefaultCuaPolicy) => void
}

export function SettingsView({
  ctx,
  t,
  mode,
  apps,
  appModels,
  llmMaxConcurrency,
  llmQueue,
  pluginScopes,
  helper,
  hotkeys,
  voice,
  bridge,
  paths,
  defaultCuaPolicy,
  onBack,
  onOpenTroubleshoot,
  onReopenOnboarding,
  onModeChange,
  onAppModelsUpdated,
  onLlmConcurrencyUpdated,
  onPluginScopesUpdated,
  onHelperUpdated,
  onHotkeysUpdated,
  onVoiceUpdated,
  onDefaultCuaPolicyUpdated,
}: SettingsViewProps) {
  const [syncingVoice, setSyncingVoice] = useState(false)
  const [savingPolicy, setSavingPolicy] = useState(false)
  const [savingModelRole, setSavingModelRole] = useState<AppModelRole | null>(null)
  const [savingConcurrency, setSavingConcurrency] = useState(false)
  const [concurrencyInput, setConcurrencyInput] = useState<string>(() => String(llmMaxConcurrency))
  const [savingScopeKey, setSavingScopeKey] = useState<keyof Required<PluginScopes> | null>(null)
  const [helperBusy, setHelperBusy] = useState(false)
  const [hotkeyBusy, setHotkeyBusy] = useState(false)
  const [hotkeyConflicts, setHotkeyConflicts] = useState<HotkeyConflictInfo[]>(
    helper?.hotkeyConflicts ?? [],
  )
  const [openingTarget, setOpeningTarget] = useState<'appsDir' | 'applicationsDir' | null>(null)
  const [notice, setNotice] = useState<{ kind: 'status' | 'error'; text: string } | null>(null)

  useEffect(() => {
    if (!notice || notice.kind !== 'status') return undefined
    const timer = window.setTimeout(() => setNotice(null), 3500)
    return () => window.clearTimeout(timer)
  }, [notice])

  const refreshHelperAndHotkeys = useCallback(async () => {
    try {
      const [hRes, kRes] = await Promise.all([
        callAppCenterRpc(ctx, 'getHelperStatus', undefined).catch(() => null),
        callAppCenterRpc(ctx, 'listHotkeys', undefined).catch(() => null),
      ])
      if (hRes) onHelperUpdated(hRes)
      if (kRes) {
        onHotkeysUpdated(kRes.hotkeys)
        setHotkeyConflicts(kRes.conflicts ?? [])
      }
    } catch {
      // ignore transient errors
    }
  }, [ctx, onHelperUpdated, onHotkeysUpdated])

  useEffect(() => {
    void refreshHelperAndHotkeys()
  }, [refreshHelperAndHotkeys])

  const handleEnsureHelper = async () => {
    if (helperBusy) return
    setHelperBusy(true)
    setNotice(null)
    try {
      const next = await callAppCenterRpc(ctx, 'ensureHelperInstalled', {
        relaunch: Boolean(helper?.running),
      })
      onHelperUpdated(next)
      if (next.hotkeyConflicts) setHotkeyConflicts(next.hotkeyConflicts)
      setNotice({ kind: 'status', text: t('helperInstallDone') })
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'helperInstallError', { error: msg }) })
    } finally {
      setHelperBusy(false)
    }
  }

  const handleSaveHotkey = async (binding: GlobalHotkeyBinding) => {
    if (hotkeyBusy) return
    setHotkeyBusy(true)
    setNotice(null)
    try {
      const res = await callAppCenterRpc(ctx, 'setHotkey', { binding })
      onHotkeysUpdated(res.hotkeys)
      setHotkeyConflicts(res.conflicts ?? [])
      setNotice({ kind: 'status', text: t('hotkeysSaved') })
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'hotkeysError', { error: msg }) })
    } finally {
      setHotkeyBusy(false)
    }
  }

  const handleRemoveHotkey = async (id: string) => {
    if (hotkeyBusy) return
    setHotkeyBusy(true)
    setNotice(null)
    try {
      const res = await callAppCenterRpc(ctx, 'removeHotkey', { id })
      onHotkeysUpdated(res.hotkeys)
      setHotkeyConflicts(res.conflicts ?? [])
      setNotice({ kind: 'status', text: t('hotkeysRemoved') })
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'hotkeysError', { error: msg }) })
    } finally {
      setHotkeyBusy(false)
    }
  }

  useEffect(() => {
    setConcurrencyInput(String(llmMaxConcurrency))
  }, [llmMaxConcurrency])

  const commitLlmConcurrency = async (rawNext: number) => {
    const normalized = normalizeLlmMaxConcurrency(rawNext)
    setConcurrencyInput(String(normalized))
    if (normalized === llmMaxConcurrency || savingConcurrency) return
    const prevValue = llmMaxConcurrency
    const prevQueue = llmQueue ?? { active: 0, queued: 0, maxConcurrency: prevValue }
    setSavingConcurrency(true)
    setNotice(null)
    // Optimistic update
    onLlmConcurrencyUpdated({
      llmMaxConcurrency: normalized,
      llmQueue: { ...prevQueue, maxConcurrency: normalized },
    })
    try {
      const res = await callAppCenterRpc(ctx, 'setLlmMaxConcurrency', {
        maxConcurrency: normalized,
      })
      onLlmConcurrencyUpdated({
        llmMaxConcurrency: res.llmMaxConcurrency,
        llmQueue: res.llmQueue,
      })
      setConcurrencyInput(String(res.llmMaxConcurrency))
      setNotice({
        kind: 'status',
        text: formatText(t, 'settingsLlmConcurrencySaved', { value: res.llmMaxConcurrency }),
      })
    } catch (err) {
      // Rollback on failure
      onLlmConcurrencyUpdated({ llmMaxConcurrency: prevValue, llmQueue: prevQueue })
      setConcurrencyInput(String(prevValue))
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({
        kind: 'error',
        text: formatText(t, 'settingsLlmConcurrencySaveError', { error: msg }),
      })
    } finally {
      setSavingConcurrency(false)
    }
  }

  const handleChangeAppModel = async (
    role: AppModelRole,
    next: ModelSelectionChoice | null,
  ) => {
    if (savingModelRole !== null) return
    setSavingModelRole(role)
    setNotice(null)
    try {
      const res = await callAppCenterRpc(ctx, 'setAppModels', { [role]: next })
      onAppModelsUpdated(res.appModels)
      setNotice({
        kind: 'status',
        text: next === null ? t('settingsModelResetDone') : t('settingsModelSaved'),
      })
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'settingsModelSaveError', { error: msg }) })
    } finally {
      setSavingModelRole(null)
    }
  }

  const handleChangePluginScope = async (
    key: keyof Required<PluginScopes>,
    value: PluginScopeMode,
  ) => {
    if (pluginScopes[key] === value || savingScopeKey !== null) return
    setSavingScopeKey(key)
    setNotice(null)
    try {
      const res = await callAppCenterRpc(ctx, 'setPluginScopes', {
        pluginScopes: { [key]: value },
      })
      const normalized: Required<PluginScopes> = {
        betterPtc: res.pluginScopes.betterPtc,
        betterAsk: res.pluginScopes.betterAsk,
        visualChat: res.pluginScopes.visualChat === 'app-center-only' ? 'app-center-only' : 'all',
      }
      onPluginScopesUpdated(normalized)
      dispatchPluginScopesUpdatedEvent(normalized)
      setNotice({ kind: 'status', text: t('pluginScopeSaved') })
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'pluginScopeSaveError', { error: msg }) })
    } finally {
      setSavingScopeKey(null)
    }
  }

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
  const micPermLabel =
    helper?.micPermission === 'authorized'
      ? t('helperPermAuthorized')
      : helper?.micPermission === 'denied'
        ? t('helperPermDenied')
        : helper?.micPermission === 'notDetermined'
          ? t('helperPermNotDetermined')
          : t('helperPermUnknown')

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

          {/* Group 2: Global App Models (Primary & Auxiliary) */}
          <section className="dsh-app-center-settings-group">
            <div className="dsh-app-center-settings-group-head">
              <h2 className="dsh-app-center-settings-label">{t('settingsSectionAppModels')}</h2>
            </div>
            <p className="dsh-app-center-settings-group-hint">{t('settingsAppModelsHint')}</p>

            <div className="dsh-app-center-settings-card dsh-app-center-settings-card-overflow">
              <div className="dsh-app-center-settings-row">
                <div className="dsh-app-center-settings-row-info">
                  <div className="dsh-app-center-settings-row-title-line">
                    <span className="dsh-app-center-settings-row-title">
                      {t('settingsPrimaryModelTitle')}
                    </span>
                    {!appModels?.configured.primary && (
                      <span className="dsh-app-center-settings-subtle-tag">
                        {t('settingsModelDefaultTag')}
                      </span>
                    )}
                  </div>
                  <div className="dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap">
                    {t('settingsPrimaryModelDesc')}
                  </div>
                </div>
                <div className="dsh-app-center-settings-model-controls">
                  {appModels?.configured.primary && (
                    <button
                      type="button"
                      className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
                      disabled={savingModelRole !== null}
                      onClick={() => void handleChangeAppModel('primary', null)}
                    >
                      {t('settingsModelReset')}
                    </button>
                  )}
                  <div className="dsh-app-center-settings-model-picker" data-composer-card="">
                    <ModelSelector
                      ctx={ctx}
                      t={t}
                      value={appModels?.effective.primary ?? null}
                      autoSelectDefault={false}
                      menuPlacement="down"
                      disabled={savingModelRole !== null}
                      onChange={(next) => handleChangeAppModel('primary', next)}
                    />
                  </div>
                </div>
              </div>

              <div className="dsh-app-center-settings-row">
                <div className="dsh-app-center-settings-row-info">
                  <div className="dsh-app-center-settings-row-title-line">
                    <span className="dsh-app-center-settings-row-title">
                      {t('settingsAuxiliaryModelTitle')}
                    </span>
                    {!appModels?.configured.auxiliary && (
                      <span className="dsh-app-center-settings-subtle-tag">
                        {t('settingsModelDefaultTag')}
                      </span>
                    )}
                  </div>
                  <div className="dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap">
                    {t('settingsAuxiliaryModelDesc')}
                  </div>
                </div>
                <div className="dsh-app-center-settings-model-controls">
                  {appModels?.configured.auxiliary && (
                    <button
                      type="button"
                      className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
                      disabled={savingModelRole !== null}
                      onClick={() => void handleChangeAppModel('auxiliary', null)}
                    >
                      {t('settingsModelReset')}
                    </button>
                  )}
                  <div className="dsh-app-center-settings-model-picker" data-composer-card="">
                    <ModelSelector
                      ctx={ctx}
                      t={t}
                      value={appModels?.effective.auxiliary ?? null}
                      autoSelectDefault={false}
                      menuPlacement="down"
                      disabled={savingModelRole !== null}
                      onChange={(next) => handleChangeAppModel('auxiliary', next)}
                    />
                  </div>
                </div>
              </div>

              <div className="dsh-app-center-settings-row">
                <div className="dsh-app-center-settings-row-info">
                  <div className="dsh-app-center-settings-row-title-line">
                    <span className="dsh-app-center-settings-row-title">
                      {t('settingsLlmConcurrencyTitle')}
                    </span>
                    {llmMaxConcurrency === DEFAULT_LLM_MAX_CONCURRENCY && (
                      <span className="dsh-app-center-settings-subtle-tag">
                        {t('settingsModelDefaultTag')}
                      </span>
                    )}
                    {llmQueue && (llmQueue.active > 0 || llmQueue.queued > 0) && (
                      <span className="dsh-app-center-pill dsh-app-center-num" data-tone="business">
                        {formatText(t, 'settingsLlmConcurrencyQueueStatus', {
                          active: llmQueue.active,
                          queued: llmQueue.queued,
                        })}
                      </span>
                    )}
                  </div>
                  <div className="dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap">
                    {t('settingsLlmConcurrencyDesc')}
                  </div>
                </div>
                <div className="dsh-app-center-settings-model-controls">
                  {llmMaxConcurrency !== DEFAULT_LLM_MAX_CONCURRENCY && (
                    <button
                      type="button"
                      className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
                      disabled={savingConcurrency}
                      onClick={() => void commitLlmConcurrency(DEFAULT_LLM_MAX_CONCURRENCY)}
                    >
                      {t('settingsLlmConcurrencyReset')}
                    </button>
                  )}
                  <div
                    className="dsh-app-center-stepper-control"
                    role="group"
                    aria-label={t('settingsLlmConcurrencyTitle')}
                  >
                    <button
                      type="button"
                      className="dsh-app-center-stepper-btn"
                      aria-label={t('settingsLlmConcurrencyDecrease')}
                      disabled={savingConcurrency || llmMaxConcurrency <= MIN_LLM_MAX_CONCURRENCY}
                      onClick={() => void commitLlmConcurrency(llmMaxConcurrency - 1)}
                    >
                      −
                    </button>
                    <input
                      type="text"
                      inputMode="numeric"
                      aria-label={t('settingsLlmConcurrencyTitle')}
                      className="dsh-app-center-stepper-field dsh-app-center-num"
                      value={concurrencyInput}
                      disabled={savingConcurrency}
                      onChange={(e) => {
                        const digits = e.target.value.replace(/[^\d]/g, '').slice(0, 3)
                        setConcurrencyInput(digits)
                      }}
                      onBlur={() => {
                        const parsed = Number.parseInt(concurrencyInput, 10)
                        if (Number.isFinite(parsed)) {
                          void commitLlmConcurrency(parsed)
                        } else {
                          setConcurrencyInput(String(llmMaxConcurrency))
                        }
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.currentTarget.blur()
                        } else if (e.key === 'Escape') {
                          setConcurrencyInput(String(llmMaxConcurrency))
                          e.currentTarget.blur()
                        } else if (e.key === 'ArrowUp') {
                          e.preventDefault()
                          void commitLlmConcurrency(llmMaxConcurrency + 1)
                        } else if (e.key === 'ArrowDown') {
                          e.preventDefault()
                          void commitLlmConcurrency(llmMaxConcurrency - 1)
                        }
                      }}
                    />
                    <button
                      type="button"
                      className="dsh-app-center-stepper-btn"
                      aria-label={t('settingsLlmConcurrencyIncrease')}
                      disabled={savingConcurrency || llmMaxConcurrency >= MAX_LLM_MAX_CONCURRENCY}
                      onClick={() => void commitLlmConcurrency(llmMaxConcurrency + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Group 3: Plugin Capability Scopes (Better PTC, Better Ask + Bundled GenUI Info) */}
          <section className="dsh-app-center-settings-group">
            <h2 className="dsh-app-center-settings-label">{t('settingsSectionPlugins')}</h2>
            <div className="dsh-app-center-settings-card">
              <div className="dsh-app-center-settings-row">
                <div className="dsh-app-center-settings-row-info">
                  <div className="dsh-app-center-settings-row-title">{t('pluginScopePtcTitle')}</div>
                  <div className="dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap">
                    {t('pluginScopePtcDesc')}
                  </div>
                </div>
                <div className="dsh-app-center-mode-switch" role="group" aria-label={t('pluginScopePtcTitle')}>
                  <button
                    type="button"
                    className="dsh-app-center-mode-option"
                    aria-pressed={pluginScopes.betterPtc === 'app-center-only'}
                    disabled={savingScopeKey !== null}
                    onClick={() => void handleChangePluginScope('betterPtc', 'app-center-only')}
                  >
                    {t('scopeAppCenterOnly')}
                  </button>
                  <button
                    type="button"
                    className="dsh-app-center-mode-option"
                    aria-pressed={pluginScopes.betterPtc === 'all'}
                    disabled={savingScopeKey !== null}
                    onClick={() => void handleChangePluginScope('betterPtc', 'all')}
                  >
                    {t('scopeAllSessions')}
                  </button>
                </div>
              </div>

              <div className="dsh-app-center-settings-row">
                <div className="dsh-app-center-settings-row-info">
                  <div className="dsh-app-center-settings-row-title">{t('pluginScopeAskTitle')}</div>
                  <div className="dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap">
                    {t('pluginScopeAskDesc')}
                  </div>
                </div>
                <div className="dsh-app-center-mode-switch" role="group" aria-label={t('pluginScopeAskTitle')}>
                  <button
                    type="button"
                    className="dsh-app-center-mode-option"
                    aria-pressed={pluginScopes.betterAsk === 'app-center-only'}
                    disabled={savingScopeKey !== null}
                    onClick={() => void handleChangePluginScope('betterAsk', 'app-center-only')}
                  >
                    {t('scopeAppCenterOnly')}
                  </button>
                  <button
                    type="button"
                    className="dsh-app-center-mode-option"
                    aria-pressed={pluginScopes.betterAsk === 'all'}
                    disabled={savingScopeKey !== null}
                    onClick={() => void handleChangePluginScope('betterAsk', 'all')}
                  >
                    {t('scopeAllSessions')}
                  </button>
                </div>
              </div>

              <div className="dsh-app-center-settings-row">
                <div className="dsh-app-center-settings-row-info">
                  <div className="dsh-app-center-settings-row-title">{t('pluginScopeGenuiTitle')}</div>
                  <div className="dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap">
                    {t('pluginScopeGenuiDesc')}
                  </div>
                </div>
                <span className="dsh-app-center-pill" data-tone="success">
                  {t('pluginScopeGenuiBadge')}
                </span>
              </div>

              <div className="dsh-app-center-settings-row">
                <div className="dsh-app-center-settings-row-info">
                  <div className="dsh-app-center-settings-row-title">{t('settingsReopenOnboardingTitle')}</div>
                  <div className="dsh-app-center-settings-row-desc">{t('settingsReopenOnboardingDesc')}</div>
                </div>
                <button
                  type="button"
                  className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                  onClick={onReopenOnboarding}
                >
                  <SparklesIcon size={12} />
                  <span>{t('settingsReopenOnboardingBtn')}</span>
                </button>
              </div>
            </div>
          </section>

          {/* Group 4: Permissions & Helper Status */}
          <section className="dsh-app-center-settings-group">
            <div className="dsh-app-center-settings-group-head">
              <h2 className="dsh-app-center-settings-label">{t('settingsSectionHelper')}</h2>
              <button
                type="button"
                className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
                disabled={helperBusy}
                onClick={() => void refreshHelperAndHotkeys()}
              >
                <RefreshIcon size={12} />
                <span>{t('helperRefreshBtn')}</span>
              </button>
            </div>
            <p className="dsh-app-center-settings-group-hint">{t('helperSectionDesc')}</p>

            <div className="dsh-app-center-settings-card">
              <div className="dsh-app-center-settings-row">
                <div className="dsh-app-center-settings-row-info">
                  <div className="dsh-app-center-settings-row-title-line">
                    <span className="dsh-app-center-settings-row-title">{t('helperStatusTitle')}</span>
                    <span
                      className="dsh-app-center-status-inline dsh-app-center-num"
                      data-tone={helper?.running ? 'success' : 'muted'}
                    >
                      <span
                        className="dsh-app-center-dot"
                        data-state={helper?.running ? 'online' : helper?.installed ? 'warn' : 'idle'}
                        aria-hidden="true"
                      />
                      <span>
                        {helper?.running && helper.pid
                          ? formatText(t, 'helperStatusRunning', { pid: helper.pid })
                          : helper?.installed
                            ? t('helperStatusInstalledStopped')
                            : t('helperStatusNotInstalled')}
                      </span>
                    </span>
                  </div>
                  <div className="dsh-app-center-settings-row-desc dsh-app-center-num">
                    {helper?.error
                      ? helper.error
                      : formatText(t, 'helperStatsSummary', {
                          hotkeys: helper?.hotkeys?.length ?? hotkeys.filter((b) => b.enabled).length,
                          panels: helper?.floatingPanels?.length ?? 0,
                        })}
                  </div>
                </div>
                <button
                  type="button"
                  className={
                    helper?.running
                      ? 'dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm'
                      : 'dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm'
                  }
                  disabled={helperBusy}
                  aria-busy={helperBusy || undefined}
                  onClick={() => void handleEnsureHelper()}
                >
                  {helperBusy ? <QuietSpinner size={12} /> : <ShieldCheckIcon size={12} />}
                  <span>
                    {helperBusy
                      ? t('helperInstalling')
                      : helper?.running
                        ? t('helperRestartBtn')
                        : t('helperInstallStartBtn')}
                  </span>
                </button>
              </div>

              <div className="dsh-app-center-settings-row">
                <div className="dsh-app-center-settings-row-info">
                  <div className="dsh-app-center-settings-row-title">{t('helperMicLabel')}</div>
                </div>
                <span
                  className="dsh-app-center-status-inline"
                  data-tone={helper?.micPermission === 'authorized' ? 'success' : 'muted'}
                >
                  <span
                    className="dsh-app-center-dot"
                    data-state={
                      helper?.micPermission === 'authorized'
                        ? 'online'
                        : helper?.micPermission === 'denied'
                          ? 'error'
                          : 'idle'
                    }
                    aria-hidden="true"
                  />
                  <span>{micPermLabel}</span>
                </span>
              </div>

              <div className="dsh-app-center-settings-row">
                <div className="dsh-app-center-settings-row-info">
                  <div className="dsh-app-center-settings-row-title">{t('helperAccessibilityLabel')}</div>
                </div>
                <span
                  className="dsh-app-center-status-inline"
                  data-tone={helper?.accessibilityTrusted ? 'success' : 'muted'}
                >
                  <span
                    className="dsh-app-center-dot"
                    data-state={helper?.accessibilityTrusted ? 'online' : 'idle'}
                    aria-hidden="true"
                  />
                  <span>
                    {helper?.accessibilityTrusted ? t('helperPermTrusted') : t('helperPermUntrusted')}
                  </span>
                </span>
              </div>
            </div>
          </section>

          {/* Group 5: Centralized Global Shortcuts */}
          <section className="dsh-app-center-settings-group">
            <h2 className="dsh-app-center-settings-label">{t('settingsSectionHotkeys')}</h2>
            <p className="dsh-app-center-settings-group-hint">{t('hotkeysSectionDesc')}</p>
            <HotkeyManager
              t={t}
              hotkeys={hotkeys}
              conflicts={hotkeyConflicts}
              apps={apps}
              busy={hotkeyBusy}
              onSaveBinding={handleSaveHotkey}
              onRemoveBinding={handleRemoveHotkey}
            />
          </section>

          {/* Group 6: Voice & Read Aloud */}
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

          {/* Group 7: Permissions & Local Storage */}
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
