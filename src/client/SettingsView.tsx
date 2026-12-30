/**
 * Consumer-First Settings Center (`SettingsView.tsx`):
 * First glance shows ONLY clean, everyday essentials:
 *   1. Creation Mode (`ordinary` / `professional`)
 *   2. Voice & Desktop Helper (human status pills: Ready / Permission needed / Not running)
 *   3. Global Shortcuts (`HotkeyManager`)
 *
 * All power-user / developer controls sit cleanly inside the collapsible
 * 「高级与开发者选项」 disclosure (collapsed by default!):
 *   - Global App Models (`primary` / `auxiliary`) & Direct LLM Concurrency
 *   - Plugin Capability Scopes (`betterPtc` / `betterAsk` + bundled GenUI info)
 *   - Default CUA Policy
 *   - Technical Diagnostics (Helper PID/permissions, Voice providers, Bridge status,
 *     local storage directories in Finder, Auto-Troubleshoot, and Setup Guide)
 */
import React, { useCallback, useEffect, useState } from 'react'
import type { AppCenterApi, AppCenterRenderSlot } from './contract/slots'
import { HotkeyManager } from './HotkeyManager'
import {
  AccessibilityIcon,
  ArrowLeftIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ExternalLinkIcon,
  FolderIcon,
  GlobeIcon,
  KeyboardIcon,
  MicIcon,
  MonitorIcon,
  QuietSpinner,
  RefreshIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from './icons'
import { formatText } from './locale'
import { ModelSelector } from './ModelSelector'
import {
  APP_CENTER_AUTO_VERIFY_STORAGE_KEY,
  DEFAULT_LLM_MAX_CONCURRENCY,
  MAX_LLM_MAX_CONCURRENCY,
  MIN_LLM_MAX_CONCURRENCY,
  normalizeLlmMaxConcurrency,
  type AppCapabilityCatalogEntry,
  type AppModelRole,
  type AppModelsState,
  type AppSummary,
  type BridgeStatusInfo,
  type DefaultCuaPolicy,
  type ExposedCapabilityInfo,
  type GlobalHotkeyBinding,
  type HelperPermissionKind,
  type HelperStatusInfo,
  type HotkeyConflictInfo,
  type LlmQueueStats,
  type ModelBridge,
  type ModelSelectionChoice,
  type PluginScopeMode,
  type PluginScopes,
  type SpeechBridge,
  type TranslateFn,
  type UserMode,
  type VoiceStatusInfo,
} from './types'

export interface SettingsViewProps {
  api: AppCenterApi
  modelBridge?: ModelBridge
  speechBridge?: SpeechBridge
  speechAvailable?: boolean
  renderSlot?: AppCenterRenderSlot
  t: TranslateFn
  mode: UserMode
  apps: readonly AppSummary[]
  capabilityCatalog?: readonly AppCapabilityCatalogEntry[]
  exposedCapabilities?: readonly ExposedCapabilityInfo[]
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
  onNotify?: (kind: 'status' | 'error', text: string) => void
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
  api,
  modelBridge,
  speechBridge,
  speechAvailable = false,
  renderSlot,
  t,
  mode,
  apps,
  capabilityCatalog,
  exposedCapabilities,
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
  onNotify,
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
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [syncingVoice, setSyncingVoice] = useState(false)
  const [savingPolicy, setSavingPolicy] = useState(false)
  const [savingModelRole, setSavingModelRole] = useState<AppModelRole | null>(null)
  const [savingConcurrency, setSavingConcurrency] = useState(false)
  const [concurrencyInput, setConcurrencyInput] = useState<string>(() => String(llmMaxConcurrency))
  const [savingScopeKey, setSavingScopeKey] = useState<keyof Required<PluginScopes> | null>(null)
  const [helperBusy, setHelperBusy] = useState(false)
  const [openingPermission, setOpeningPermission] = useState<HelperPermissionKind | null>(null)
  const [hotkeyBusy, setHotkeyBusy] = useState(false)
  const [hotkeyConflicts, setHotkeyConflicts] = useState<HotkeyConflictInfo[]>(
    helper?.hotkeyConflicts ?? [],
  )
  const [localCatalog, setLocalCatalog] = useState<AppCapabilityCatalogEntry[]>([])
  const [openingTarget, setOpeningTarget] = useState<'appsDir' | 'applicationsDir' | null>(null)
  const [autoVerifyEnabled, setAutoVerifyEnabled] = useState<boolean>(() => {
    try {
      return window.localStorage?.getItem(APP_CENTER_AUTO_VERIFY_STORAGE_KEY) === 'true'
    } catch {
      return false
    }
  })

  const setNotice = useCallback(
    (next: { kind: 'status' | 'error'; text: string } | null) => {
      if (next && next.text.trim()) {
        onNotify?.(next.kind, next.text)
      }
    },
    [onNotify],
  )

  const handleToggleAutoVerify = () => {
    const next = !autoVerifyEnabled
    setAutoVerifyEnabled(next)
    try {
      window.localStorage?.setItem(APP_CENTER_AUTO_VERIFY_STORAGE_KEY, String(next))
    } catch {
      // ignore storage errors
    }
    setNotice({
      kind: 'status',
      text: next ? t('settingsAutoVerifySavedOn') : t('settingsAutoVerifySavedOff'),
    })
  }

  const refreshHelperAndHotkeys = useCallback(async () => {
    try {
      const [hRes, kRes, catRes] = await Promise.all([
        api.getHelperStatus().catch(() => null),
        api.listHotkeys().catch(() => null),
        api.listCapabilityCatalog({ includeDisabled: true }).catch(() => null),
      ])
      if (hRes) onHelperUpdated(hRes)
      if (kRes) {
        onHotkeysUpdated(kRes.hotkeys)
        setHotkeyConflicts(kRes.conflicts ?? [])
      }
      if (catRes && Array.isArray(catRes.apps)) {
        setLocalCatalog(catRes.apps)
      }
    } catch {
      // ignore transient errors
    }
  }, [api, onHelperUpdated, onHotkeysUpdated])

  useEffect(() => {
    void refreshHelperAndHotkeys()
  }, [refreshHelperAndHotkeys])

  const handleEnsureHelper = async () => {
    if (helperBusy) return
    setHelperBusy(true)
    setNotice(null)
    try {
      const next = await api.ensureHelperInstalled(Boolean(helper?.running))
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

  const handleOpenPermission = async (permission: HelperPermissionKind) => {
    if (openingPermission !== null) return
    setOpeningPermission(permission)
    setNotice(null)
    try {
      await api.openHelperPermission({ permission })
      setNotice({ kind: 'status', text: t('helperPermOpening') })
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'helperPermOpenError', { error: msg }) })
    } finally {
      setOpeningPermission(null)
    }
  }

  const handleSaveHotkey = async (binding: GlobalHotkeyBinding) => {
    if (hotkeyBusy) return
    const isNew = !hotkeys.some((item) => item.id === binding.id)
    setHotkeyBusy(true)
    setNotice(null)
    try {
      const res = await api.setHotkey(binding)
      onHotkeysUpdated(res.hotkeys)
      setHotkeyConflicts(res.conflicts ?? [])
      setNotice({
        kind: 'status',
        text: isNew
          ? formatText(t, 'hotkeysCreated', { name: binding.label || binding.shortcut })
          : t('hotkeysSaved'),
      })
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
      const res = await api.removeHotkey(id)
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
    onLlmConcurrencyUpdated({
      llmMaxConcurrency: normalized,
      llmQueue: { ...prevQueue, maxConcurrency: normalized },
    })
    try {
      const res = await api.setLlmMaxConcurrency(normalized)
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
      const res = await api.setAppModels({ [role]: next })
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
      const res = await api.setPluginScopes({ [key]: value })
      const normalized: Required<PluginScopes> = {
        betterPtc: res.pluginScopes.betterPtc,
        betterAsk: res.pluginScopes.betterAsk,
        visualChat: res.pluginScopes.visualChat === 'app-center-only' ? 'app-center-only' : 'all',
      }
      onPluginScopesUpdated(normalized)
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
      const res = await api.syncVoiceRemote()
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
      const res = await api.setDefaultCuaPolicy(policy)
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
      await api.openPathInFinder({ target })
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'settingsOpenFinderError', { error: msg }) })
    } finally {
      setOpeningTarget(null)
    }
  }

  const voiceReady = Boolean(voice?.sttAvailable && voice?.ttsAvailable)
  const micGranted = helper?.micPermission === 'authorized'
  const screenGranted = helper?.screenRecordingGranted === true
  const accessibilityGranted = helper?.accessibilityTrusted === true
  const allPermsGranted = micGranted && screenGranted && accessibilityGranted
  const helperNeedsAuth = Boolean(helper?.running && !allPermsGranted)
  const helperConsumerStatus: 'ready' | 'auth' | 'stopped' = !helper?.running
    ? 'stopped'
    : helperNeedsAuth
      ? 'auth'
      : 'ready'

  const helperPermissionRows: ReadonlyArray<{
    kind: HelperPermissionKind
    icon: React.ReactNode
    label: string
    hint: string
    granted: boolean
    statusText: string
  }> = [
    {
      kind: 'microphone',
      icon: <MicIcon size={13} />,
      label: t('helperMicLabel'),
      hint: t('helperPermMicHint'),
      granted: micGranted,
      statusText:
        helper?.micPermission === 'authorized'
          ? t('helperPermAuthorized')
          : helper?.micPermission === 'denied'
            ? t('helperPermDenied')
            : helper?.micPermission === 'notDetermined'
              ? t('helperPermNotDetermined')
              : t('helperPermUnknown'),
    },
    {
      kind: 'screen-recording',
      icon: <MonitorIcon size={13} />,
      label: t('helperScreenRecordingLabel'),
      hint: t('helperPermScreenHint'),
      granted: screenGranted,
      statusText: screenGranted ? t('helperPermAuthorized') : t('helperPermUntrusted'),
    },
    {
      kind: 'accessibility',
      icon: <AccessibilityIcon size={13} />,
      label: t('helperAccessibilityLabel'),
      hint: t('helperPermAccessibilityHint'),
      granted: accessibilityGranted,
      statusText: accessibilityGranted ? t('helperPermTrusted') : t('helperPermUntrusted'),
    },
  ]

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
        <div className="dsh-app-center-topbar-right">
          {renderSlot?.('app-center.header.actions', { activeView: 'settings' })}
        </div>
      </header>

      <div className="dsh-app-center-scroll">
        <div className="dsh-app-center-container-settings dsh-app-center-settings">
          {/* Consumer Group 1: Creation Mode */}
          <section className="dsh-app-center-settings-group">
            <h2 className="dsh-app-center-settings-label">{t('settingsCreationModeTitle')}</h2>
            <p className="dsh-app-center-settings-group-hint">{t('settingsCreationModeHint')}</p>
            <div className="dsh-app-center-tray">
              <div
                className="dsh-app-center-choices"
                role="radiogroup"
                aria-label={t('settingsCreationModeTitle')}
              >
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

            <div className="dsh-app-center-settings-card">
              <div className="dsh-app-center-settings-row">
                <div className="dsh-app-center-settings-row-info">
                  <div className="dsh-app-center-settings-row-title">
                    {t('skipSelfVerifyLabel')}
                  </div>
                  <div className="dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap">
                    {t('skipSelfVerifyHint')}
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={autoVerifyEnabled}
                  aria-label={t('skipSelfVerifyLabel')}
                  className="dsh-app-center-switch"
                  onClick={handleToggleAutoVerify}
                >
                  <span className="dsh-app-center-switch-thumb" aria-hidden="true" />
                </button>
              </div>
            </div>
          </section>

          {/* Consumer Group 2: Voice & Desktop Helper */}
          <section className="dsh-app-center-settings-group">
            <h2 className="dsh-app-center-settings-label">{t('settingsAssistantSection')}</h2>

            <div className="dsh-app-center-settings-card">
              <div className="dsh-app-center-settings-row">
                <div className="dsh-app-center-settings-row-info">
                  <div className="dsh-app-center-settings-row-title-line">
                    <span className="dsh-app-center-settings-row-title">
                      {t('settingsAssistantVoiceTitle')}
                    </span>
                    <span
                      className="dsh-app-center-status-inline"
                      data-tone={voiceReady ? 'success' : 'muted'}
                    >
                      <span
                        className="dsh-app-center-dot"
                        data-state={voiceReady ? 'online' : 'warn'}
                        aria-hidden="true"
                      />
                      <span>
                        {voiceReady ? t('settingsAssistantReady') : t('settingsVoiceNotReady')}
                      </span>
                    </span>
                  </div>
                  <div className="dsh-app-center-settings-row-desc">
                    {voiceReady
                      ? t('settingsAssistantVoiceReadyDesc')
                      : t('settingsAssistantVoiceNeedsSyncDesc')}
                  </div>
                </div>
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

              <div className="dsh-app-center-settings-row">
                <div className="dsh-app-center-settings-row-info">
                  <div className="dsh-app-center-settings-row-title-line">
                    <span className="dsh-app-center-settings-row-title">
                      {t('settingsAssistantHelperTitle')}
                    </span>
                    <span
                      className="dsh-app-center-status-inline"
                      data-tone={helperConsumerStatus === 'ready' ? 'success' : 'muted'}
                    >
                      <span
                        className="dsh-app-center-dot"
                        data-state={
                          helperConsumerStatus === 'ready'
                            ? 'online'
                            : helperConsumerStatus === 'auth'
                              ? 'warn'
                              : 'idle'
                        }
                        aria-hidden="true"
                      />
                      <span>
                        {helperConsumerStatus === 'ready'
                          ? t('settingsAssistantReady')
                          : helperConsumerStatus === 'auth'
                            ? t('settingsAssistantNeedsAuth')
                            : t('settingsAssistantNotStarted')}
                      </span>
                    </span>
                  </div>
                  <div className="dsh-app-center-settings-row-desc">
                    {helperConsumerStatus === 'ready'
                      ? t('helperPermAllReadyDesc')
                      : helperConsumerStatus === 'auth'
                        ? t('helperPermMissingDesc')
                        : t('settingsAssistantHelperStoppedDesc')}
                  </div>
                </div>
                <div className="dsh-app-center-chip-row">
                  <button
                    type="button"
                    className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
                    disabled={helperBusy}
                    title={t('helperRefreshBtn')}
                    onClick={() => void refreshHelperAndHotkeys()}
                  >
                    <RefreshIcon size={12} />
                    <span>{t('helperRefreshBtn')}</span>
                  </button>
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
              </div>

              {/* Three Unified Helper macOS Permissions */}
              <div className="dsh-app-center-helper-perms" role="list">
                {helperPermissionRows.map((perm) => (
                  <div
                    key={perm.kind}
                    role="listitem"
                    className="dsh-app-center-helper-perm-row"
                  >
                    <div className="dsh-app-center-helper-perm-left">
                      <span
                        className="dsh-app-center-helper-perm-icon"
                        data-granted={perm.granted ? 'true' : undefined}
                        aria-hidden="true"
                      >
                        {perm.icon}
                      </span>
                      <div className="dsh-app-center-helper-perm-info">
                        <span className="dsh-app-center-helper-perm-label">{perm.label}</span>
                        <span className="dsh-app-center-helper-perm-hint">{perm.hint}</span>
                      </div>
                    </div>
                    <div className="dsh-app-center-helper-perm-right">
                      <span
                        className="dsh-app-center-pill"
                        data-tone={perm.granted ? 'success' : 'warn'}
                      >
                        {perm.statusText}
                      </span>
                      {!perm.granted && (
                        <button
                          type="button"
                          className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                          disabled={openingPermission !== null}
                          onClick={() => void handleOpenPermission(perm.kind)}
                        >
                          {openingPermission === perm.kind ? (
                            <QuietSpinner size={11} />
                          ) : (
                            <ExternalLinkIcon size={11} />
                          )}
                          <span>{t('helperPermGrantBtn')}</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Consumer Group 3: System Universal Hotkeys (Independent Tier 1) */}
          <section className="dsh-app-center-settings-group">
            <div className="dsh-app-center-settings-group-head">
              <h2 className="dsh-app-center-settings-label dsh-app-center-settings-label-icon">
                <GlobeIcon size={13} />
                <span>{t('settingsSectionSystemHotkeys')}</span>
              </h2>
            </div>
            <p className="dsh-app-center-settings-group-hint">{t('hotkeysSystemSectionDesc')}</p>
            <HotkeyManager
              api={api}
              t={t}
              scope="system"
              hotkeys={hotkeys}
              conflicts={hotkeyConflicts}
              apps={apps}
              capabilityCatalog={localCatalog.length > 0 ? localCatalog : capabilityCatalog}
              exposedCapabilities={exposedCapabilities}
              speechBridge={speechBridge}
              speechAvailable={speechAvailable}
              busy={hotkeyBusy}
              onNotify={onNotify}
              onSaveBinding={handleSaveHotkey}
              onRemoveBinding={handleRemoveHotkey}
            />
          </section>

          {/* Consumer Group 4: App Hotkeys (Independent Tier 2) */}
          <section className="dsh-app-center-settings-group">
            <div className="dsh-app-center-settings-group-head">
              <h2 className="dsh-app-center-settings-label dsh-app-center-settings-label-icon">
                <KeyboardIcon size={13} />
                <span>{t('settingsSectionAppHotkeys')}</span>
              </h2>
            </div>
            <p className="dsh-app-center-settings-group-hint">{t('hotkeysAppSectionDesc')}</p>
            <HotkeyManager
              api={api}
              t={t}
              scope="app"
              hotkeys={hotkeys}
              conflicts={hotkeyConflicts}
              apps={apps}
              capabilityCatalog={localCatalog.length > 0 ? localCatalog : capabilityCatalog}
              exposedCapabilities={exposedCapabilities}
              speechBridge={speechBridge}
              speechAvailable={speechAvailable}
              busy={hotkeyBusy}
              onNotify={onNotify}
              onSaveBinding={handleSaveHotkey}
              onRemoveBinding={handleRemoveHotkey}
            />
          </section>

          {/* Collapsible Advanced & Developer Options (Collapsed by default!) */}
          <section className="dsh-app-center-advanced-disclosure">
            <button
              type="button"
              className="dsh-app-center-advanced-trigger"
              aria-expanded={showAdvanced}
              onClick={() => setShowAdvanced((prev) => !prev)}
            >
              <span className="dsh-app-center-advanced-trigger-left">
                <span className="dsh-app-center-advanced-trigger-title">
                  {showAdvanced ? t('settingsAdvancedToggleHide') : t('settingsAdvancedToggleShow')}
                </span>
                <span className="dsh-app-center-advanced-trigger-desc">
                  {t('settingsAdvancedHint')}
                </span>
              </span>
              {showAdvanced ? <ChevronDownIcon size={14} /> : <ChevronRightIcon size={14} />}
            </button>

            {showAdvanced && (
              <div className="dsh-app-center-advanced-body">
                {/* Advanced 1: Global App Models & Concurrency */}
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
                            modelBridge={modelBridge}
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
                            modelBridge={modelBridge}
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

                {/* Advanced 2: Plugin Capability Scopes */}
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
                        <div className="dsh-app-center-settings-row-title">
                          {t('settingsReopenOnboardingTitle')}
                        </div>
                        <div className="dsh-app-center-settings-row-desc">
                          {t('settingsReopenOnboardingDesc')}
                        </div>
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

                {/* Advanced 3: Permissions, Technical Diagnostics & Local Storage */}
                <section className="dsh-app-center-settings-group">
                  <div className="dsh-app-center-settings-group-head">
                    <h2 className="dsh-app-center-settings-label">
                      {t('settingsTechDiagnosticsTitle')}
                    </h2>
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
                          {helper?.port ? ` · :${helper.port}` : ''}
                          {helper?.binarySha ? ` · ${helper.binarySha.slice(0, 8)}` : ''}
                        </div>
                      </div>
                      <span className="dsh-app-center-chip-row">
                        <span className="dsh-app-center-pill">
                          {t('helperMicLabel')}: {micPermLabel}
                        </span>
                        <span className="dsh-app-center-pill">
                          {t('helperScreenRecordingLabel')}:{' '}
                          {screenGranted ? t('helperPermAuthorized') : t('helperPermUntrusted')}
                        </span>
                        <span className="dsh-app-center-pill">
                          {t('helperAccessibilityLabel')}:{' '}
                          {accessibilityGranted ? t('helperPermTrusted') : t('helperPermUntrusted')}
                        </span>
                      </span>
                    </div>

                    <div className="dsh-app-center-settings-row">
                      <div className="dsh-app-center-settings-row-info">
                        <div className="dsh-app-center-settings-row-title">{t('settingsSttTitle')}</div>
                        <div className="dsh-app-center-settings-row-desc">{sttSub}</div>
                      </div>
                      <div className="dsh-app-center-settings-row-info" style={{ textAlign: 'right' }}>
                        <div className="dsh-app-center-settings-row-title">{t('settingsTtsTitle')}</div>
                        <div className="dsh-app-center-settings-row-desc">{ttsSub}</div>
                      </div>
                    </div>

                    <div className="dsh-app-center-settings-row">
                      <div className="dsh-app-center-settings-row-info">
                        <div className="dsh-app-center-settings-row-title">{t('settingsBridgeTitle')}</div>
                        <div className="dsh-app-center-settings-row-desc dsh-app-center-mono">
                          {bridgeOnline && bridge?.httpUrl
                            ? bridge.httpUrl
                            : bridgeOnline
                              ? t('settingsBridgeReady')
                              : t('settingsBridgeOffline')}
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
                        <div className="dsh-app-center-settings-row-title">
                          {t('settingsApplicationsDirTitle')}
                        </div>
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
            )}
          </section>

          {renderSlot?.('app-center.settings.sections', {})}
        </div>
      </div>
    </div>
  )
}
