/**
 * Unified 4-Tab App Detail (`AppDetail.tsx`):
 *   1. `应用设置` (`settings`):
 *      - Pending Upgrade Banner (if `app.pendingUpgrade && !dismissed`:
 *        「交给 AI 平滑升级」 / 「备份并重置为官方新版」 / 「暂缓」)
 *      - Reusable declarative `AppSettingsForm` (+ optional `settingsEntry` iframe)
 *      - Display Mode selector (`sidebar` / `app` / `both` or floating-only badge) + Name/Icon edit trigger
 *      - CUA Policy selector (when `capabilities.cua === true`)
 *   2. `能力与互通` (`capabilities`):
 *      - Exposed actions 3-way toggles (`allowOtherApps` / `allowDsh` / `allowPlugins`)
 *      - Outbound cross-app whitelist (all / selected 2-level tree)
 *      - DSH Deep Research delegation toggle
 *   3. `快捷键` (`hotkeys`):
 *      - App-scoped `HotkeyManager`
 *   4. `高级与会话` (`advanced`):
 *      - Technical metadata, read-only system capabilities, Repack / Check updates / Reveal in Finder / Uninstall
 *      - Full JSON Schema reference for exposed capabilities
 *      - Build & Runtime sessions list
 */
import React, { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AppSettingsForm } from './AppSettingsForm'
import type { AppCenterApi, AppCenterRenderSlot } from './contract/slots'
import { EditAppModal } from './EditAppModal'
import { HotkeyManager, formatShortcutDisplay } from './HotkeyManager'
import {
  AppFallbackIcon,
  AppWindowIcon,
  ArrowLeftIcon,
  ArrowsExchangeIcon,
  ArrowUpCircleIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  CloseIcon,
  DownloadIcon,
  EditIcon,
  ExternalLinkIcon,
  FloatingPanelIcon,
  FolderIcon,
  GitMergeIcon,
  GridAppsIcon,
  KeyboardIcon,
  LayersIcon,
  LayoutSidebarIcon,
  MonitorIcon,
  MoreHorizontalIcon,
  PlayIcon,
  PlugIcon,
  QuietSpinner,
  RefreshIcon,
  RotateCcwIcon,
  Settings2Icon,
  SlidersIcon,
  SparklesIcon,
  TerminalIcon,
  TrashIcon,
  ZapIcon,
} from './icons'
import { formatText } from './locale'
import { resolveAppIconUrl } from './rpc'
import {
  HIGH_RISK_CAPABILITIES,
  type ActionExposureFlags,
  type AppAllowedTarget,
  type AppCapabilityCatalogEntry,
  type AppCapabilityKey,
  type AppDetail as AppDetailData,
  type AppDisplayMode,
  type AppProvidedAction,
  type AppSessionInfo,
  type AppSummary,
  type CallOtherAppsScope,
  type CuaPolicy,
  type ExposedCapabilityInfo,
  type GlobalHotkeyBinding,
  type HotkeyConflictInfo,
  type ResolvedAppCapabilityPolicy,
  type SpeechBridge,
  type TranslateFn,
} from './types'

export type AppDetailTab = 'settings' | 'capabilities' | 'hotkeys' | 'advanced'

const DISPLAY_AI_CAPABILITIES: readonly AppCapabilityKey[] = [
  'agent',
  'stt',
  'tts',
  'cua',
  'schedule',
  'mcp',
  'skills',
]

export interface AppDetailProps {
  api: AppCenterApi
  openSession: (sessionId: string) => boolean
  speechBridge?: SpeechBridge
  speechAvailable?: boolean
  renderSlot?: AppCenterRenderSlot
  apps?: readonly AppSummary[]
  exposedCapabilities?: readonly ExposedCapabilityInfo[]
  capabilityCatalog?: readonly AppCapabilityCatalogEntry[]
  t: TranslateFn
  appId: string
  onNotify?: (kind: 'status' | 'error', text: string) => void
  onBack: () => void
  onDeleted: (appName: string) => void
  onAppUpdated: (updated: AppSummary) => Promise<void> | void
  onOpenSidebarApp: (app: AppSummary) => void
  onRequestIterate: (appId: string, appName: string) => void
  onOpenBuildSession: (
    appId: string,
    appName: string,
    sessionId: string,
    initialPrompt?: string,
  ) => void
}

function summarizeSchema(schema?: Record<string, unknown>): string {
  if (!schema || typeof schema !== 'object') return '{}'
  try {
    return JSON.stringify(schema, null, 2)
  } catch {
    return '{}'
  }
}

function formatUpdatedAt(value?: string | number): string {
  if (value === undefined || value === null || value === '') return ''
  const ts = typeof value === 'number' ? value : Date.parse(value)
  if (!Number.isFinite(ts)) return ''
  try {
    return new Intl.DateTimeFormat(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(ts))
  } catch {
    return ''
  }
}

function defaultPolicyForApp(appId: string): ResolvedAppCapabilityPolicy {
  return {
    appId,
    actions: {},
    allowCallOtherApps: true,
    callOtherAppsScope: 'all',
    allowedTargets: [],
    allowDshDelegation: true,
  }
}

/** Accessible tri-state checkbox supporting real `indeterminate` DOM state. */
function TargetCheckbox({
  checked,
  indeterminate = false,
  disabled,
  ariaLabel,
  onChange,
}: {
  checked: boolean
  indeterminate?: boolean
  disabled?: boolean
  ariaLabel: string
  onChange: () => void
}) {
  const ref = useRef<HTMLInputElement | null>(null)
  useEffect(() => {
    if (ref.current) {
      ref.current.indeterminate = indeterminate
    }
  }, [indeterminate])
  return (
    <input
      ref={ref}
      type="checkbox"
      className="dsh-app-center-target-check"
      checked={checked}
      disabled={disabled}
      aria-label={ariaLabel}
      onChange={onChange}
    />
  )
}

export function AppDetail({
  api,
  openSession,
  speechBridge,
  speechAvailable = false,
  renderSlot,
  apps,
  exposedCapabilities,
  capabilityCatalog,
  t,
  appId,
  onNotify,
  onBack,
  onDeleted,
  onAppUpdated,
  onOpenSidebarApp,
  onRequestIterate,
  onOpenBuildSession,
}: AppDetailProps) {
  const [activeTab, setActiveTab] = useState<AppDetailTab>('settings')
  const [detail, setDetail] = useState<AppDetailData | null>(null)
  const [loading, setLoading] = useState(true)
  const [busyAction, setBusyAction] = useState<string | null>(null)

  const setNotice = useCallback(
    (next: { kind: 'status' | 'error'; text: string } | null) => {
      if (next && next.text.trim()) {
        onNotify?.(next.kind, next.text)
      }
    },
    [onNotify],
  )
  const [sessionTab, setSessionTab] = useState<'build' | 'runtime'>('build')
  const [menuOpen, setMenuOpen] = useState(false)
  const [editOpen, setEditOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false)
  const [removeFiles, setRemoveFiles] = useState(true)
  const [hotkeys, setHotkeys] = useState<GlobalHotkeyBinding[]>([])
  const [hotkeyConflicts, setHotkeyConflicts] = useState<HotkeyConflictInfo[]>([])
  const [hotkeyBusy, setHotkeyBusy] = useState(false)
  const [updateInfo, setUpdateInfo] = useState<{
    hasUpdate: boolean
    currentVersion: string
    latestVersion?: string
  } | null>(null)

  const [showSchemaDetails, setShowSchemaDetails] = useState(false)
  const [expandedCaps, setExpandedCaps] = useState<Record<string, boolean>>({})
  const [detailCaps, setDetailCaps] = useState<ExposedCapabilityInfo[]>([])
  const [policy, setPolicy] = useState<ResolvedAppCapabilityPolicy>(() =>
    defaultPolicyForApp(appId),
  )
  const [policySaving, setPolicySaving] = useState(false)
  const [cuaPolicySaving, setCuaPolicySaving] = useState(false)
  const [displayModeSaving, setDisplayModeSaving] = useState(false)
  const [localCatalog, setLocalCatalog] = useState<AppCapabilityCatalogEntry[]>([])
  const [expandedTargets, setExpandedTargets] = useState<Record<string, boolean>>({})

  const menuRef = useRef<HTMLDivElement | null>(null)
  const menuBtnRef = useRef<HTMLButtonElement | null>(null)
  const menuPopoverRef = useRef<HTMLDivElement | null>(null)
  const [menuStyle, setMenuStyle] = useState<React.CSSProperties | null>(null)
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const resetDialogRef = useRef<HTMLDialogElement | null>(null)
  const cancelBtnRef = useRef<HTMLButtonElement | null>(null)
  const confirmTitleId = useId()
  const resetTitleId = useId()

  const loadDetail = useCallback(async () => {
    setLoading(true)
    try {
      const [data, hk, caps, pol, cat] = await Promise.all([
        api.getApp(appId),
        api.listHotkeys().catch(() => null),
        api.listCapabilities({ appId, includeDisabled: true }).catch(() => null),
        api.getCapabilityPolicy(appId).catch(() => null),
        api.listCapabilityCatalog({ includeDisabled: true }).catch(() => null),
      ])
      setDetail(data)
      if (hk) {
        setHotkeys(hk.hotkeys)
        setHotkeyConflicts(hk.conflicts ?? [])
      }
      if (caps && Array.isArray(caps.capabilities)) {
        setDetailCaps(caps.capabilities)
      }
      if (pol?.policy) {
        setPolicy(pol.policy)
      }
      if (cat && Array.isArray(cat.apps)) {
        setLocalCatalog(cat.apps)
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: msg })
    } finally {
      setLoading(false)
    }
  }, [api, appId, setNotice])

  useEffect(() => {
    setActiveTab('settings')
    setUpdateInfo(null)
    setShowSchemaDetails(false)
    setExpandedCaps({})
    setPolicy(defaultPolicyForApp(appId))
    void loadDetail()
  }, [appId, loadDetail])

  const updateMenuPosition = useCallback(() => {
    const btn = menuBtnRef.current
    if (!btn || typeof window === 'undefined') return
    const rect = btn.getBoundingClientRect()
    const margin = 8
    const gap = 6
    const vw = Math.max(200, Math.round(window.innerWidth))
    const vh = Math.max(160, Math.round(window.innerHeight))
    const menuWidth = Math.min(220, vw - margin * 2)
    const preferredLeft = rect.right - menuWidth
    const left = Math.round(Math.max(margin, Math.min(preferredLeft, vw - menuWidth - margin)))
    const spaceBelow = vh - rect.bottom - margin - gap
    const spaceAbove = rect.top - margin - gap
    const flipAbove = spaceBelow < 180 && spaceAbove > spaceBelow
    if (flipAbove) {
      const bottom = Math.round(vh - rect.top + gap)
      const maxHeight = Math.max(96, Math.min(340, vh - bottom - margin))
      setMenuStyle({
        position: 'fixed',
        left: `${left}px`,
        right: 'auto',
        top: 'auto',
        bottom: `${bottom}px`,
        minWidth: `${menuWidth}px`,
        maxHeight: `${maxHeight}px`,
      })
    } else {
      const top = Math.round(Math.max(margin, rect.bottom + gap))
      const maxHeight = Math.max(96, Math.min(340, vh - top - margin))
      setMenuStyle({
        position: 'fixed',
        left: `${left}px`,
        right: 'auto',
        top: `${top}px`,
        bottom: 'auto',
        minWidth: `${menuWidth}px`,
        maxHeight: `${maxHeight}px`,
      })
    }
  }, [])

  useLayoutEffect(() => {
    if (!menuOpen) {
      setMenuStyle(null)
      return undefined
    }
    updateMenuPosition()
    const onReflow = () => updateMenuPosition()
    window.addEventListener('resize', onReflow)
    window.addEventListener('scroll', onReflow, true)
    return () => {
      window.removeEventListener('resize', onReflow)
      window.removeEventListener('scroll', onReflow, true)
    }
  }, [menuOpen, updateMenuPosition])

  // Close "More" menu on outside click or Escape
  useEffect(() => {
    if (!menuOpen) return undefined
    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node | null
      if (!target) return
      if (menuRef.current?.contains(target)) return
      if (menuPopoverRef.current?.contains(target)) return
      setMenuOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (confirmOpen && !dialog.open) {
      dialog.showModal()
      cancelBtnRef.current?.focus()
    }
    if (!confirmOpen && dialog.open) dialog.close()
  }, [confirmOpen])

  useEffect(() => {
    const dialog = resetDialogRef.current
    if (!dialog) return
    if (resetConfirmOpen && !dialog.open) {
      dialog.showModal()
    }
    if (!resetConfirmOpen && dialog.open) dialog.close()
  }, [resetConfirmOpen])

  const commitPolicyUpdate = useCallback(
    async (
      patch: Parameters<AppCenterApi['updateCapabilityPolicy']>[0],
      optimisticNext: ResolvedAppCapabilityPolicy,
    ) => {
      if (policySaving) return
      const previous = policy
      setPolicy(optimisticNext)
      setPolicySaving(true)
      try {
        const res = await api.updateCapabilityPolicy(patch)
        if (res?.policy) {
          setPolicy(res.policy)
        }
        const refreshedCaps = await api
          .listCapabilities({ appId, includeDisabled: true })
          .catch(() => null)
        if (refreshedCaps && Array.isArray(refreshedCaps.capabilities)) {
          setDetailCaps(refreshedCaps.capabilities)
        }
        setNotice({ kind: 'status', text: t('detailInteropSaved') })
      } catch (err) {
        setPolicy(previous)
        const msg = err instanceof Error ? err.message : String(err)
        setNotice({ kind: 'error', text: formatText(t, 'detailInteropSaveError', { error: msg }) })
      } finally {
        setPolicySaving(false)
      }
    },
    [api, appId, policy, policySaving, setNotice, t],
  )

  const handleToggleActionExposure = (
    actionName: string,
    currentFlags: ActionExposureFlags,
    key: keyof ActionExposureFlags,
  ) => {
    const nextFlags: ActionExposureFlags = {
      ...currentFlags,
      [key]: !currentFlags[key],
    }
    const optimisticNext: ResolvedAppCapabilityPolicy = {
      ...policy,
      actions: {
        ...policy.actions,
        [actionName]: nextFlags,
      },
    }
    void commitPolicyUpdate(
      {
        appId,
        actions: { [actionName]: { [key]: nextFlags[key] } },
      },
      optimisticNext,
    )
  }

  const handleToggleCallOtherApps = () => {
    const nextVal = !policy.allowCallOtherApps
    void commitPolicyUpdate(
      { appId, allowCallOtherApps: nextVal },
      { ...policy, allowCallOtherApps: nextVal },
    )
  }

  const handleChangeCallScope = (scope: CallOtherAppsScope) => {
    if (policy.callOtherAppsScope === scope) return
    void commitPolicyUpdate(
      { appId, callOtherAppsScope: scope },
      { ...policy, callOtherAppsScope: scope },
    )
  }

  const handleToggleDshDelegation = () => {
    const nextVal = !policy.allowDshDelegation
    void commitPolicyUpdate(
      { appId, allowDshDelegation: nextVal },
      { ...policy, allowDshDelegation: nextVal },
    )
  }

  const handleChangeDisplayMode = async (nextMode: AppDisplayMode) => {
    if (!detail || displayModeSaving) return
    if (detail.app.displayMode === nextMode) return
    const previousDetail = detail
    setDisplayModeSaving(true)
    setDetail({
      ...detail,
      app: { ...detail.app, displayMode: nextMode },
      manifest: { ...detail.manifest, displayMode: nextMode },
    })
    try {
      const res = await api.updateAppMeta({
        appId: detail.app.id,
        displayMode: nextMode,
      })
      if (res?.app) {
        setDetail((prev) =>
          prev
            ? { ...prev, app: res.app, manifest: { ...prev.manifest, displayMode: res.app.displayMode } }
            : prev,
        )
        await onAppUpdated(res.app)
      }
      setNotice({ kind: 'status', text: t('detailDisplayModeSaved') })
    } catch (err) {
      setDetail(previousDetail)
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'detailDisplayModeSaveError', { error: msg }) })
    } finally {
      setDisplayModeSaving(false)
    }
  }

  const handleChangeCuaPolicy = async (nextPolicy: CuaPolicy) => {
    if (!detail || cuaPolicySaving) return
    const currentPolicy = detail.app.cuaPolicy ?? 'ask'
    if (currentPolicy === nextPolicy) return
    const previousDetail = detail
    setCuaPolicySaving(true)
    setDetail({
      ...detail,
      app: { ...detail.app, cuaPolicy: nextPolicy },
      manifest: {
        ...detail.manifest,
        permissions: { ...(detail.manifest.permissions ?? {}), cuaPolicy: nextPolicy },
      },
    })
    try {
      const res = await api.updateCapabilities({
        appId: detail.app.id,
        capabilities: detail.app.capabilities,
        cuaPolicy: nextPolicy,
      })
      if (res?.app) {
        setDetail((prev) =>
          prev
            ? {
                ...prev,
                app: res.app,
                manifest: {
                  ...prev.manifest,
                  permissions: { ...(prev.manifest.permissions ?? {}), cuaPolicy: res.app.cuaPolicy },
                },
              }
            : prev,
        )
        await onAppUpdated(res.app)
      }
      setNotice({ kind: 'status', text: t('detailCuaPolicySaved') })
    } catch (err) {
      setDetail(previousDetail)
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'detailCuaPolicySaveError', { error: msg }) })
    } finally {
      setCuaPolicySaving(false)
    }
  }

  const handleStartAiUpgrade = async () => {
    if (!detail || busyAction !== null) return
    setBusyAction('aiUpgrade')
    try {
      const res = await api.startUpgradeApp({ appId: detail.app.id })
      onOpenBuildSession(
        detail.app.id,
        detail.app.name,
        res.sessionId,
        `${detail.app.name} v${res.fromVersion} → v${res.toVersion}`,
      )
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'detailUpgradeError', { error: msg }) })
    } finally {
      setBusyAction(null)
    }
  }

  const handleResetToUpstream = async () => {
    if (!detail || busyAction !== null) return
    setBusyAction('resetUpstream')
    try {
      const res = await api.resetAppToUpstream(detail.app.id)
      setResetConfirmOpen(false)
      setNotice({
        kind: 'status',
        text: res.backupBranch
          ? formatText(t, 'detailUpgradeResetDone', {
              version: res.version,
              branch: res.backupBranch,
            })
          : formatText(t, 'detailUpgradeResetDoneNoBranch', { version: res.version }),
      })
      await onAppUpdated(res.app)
      await loadDetail()
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'detailUpgradeError', { error: msg }) })
    } finally {
      setBusyAction(null)
    }
  }

  const handleDismissPendingUpgrade = async () => {
    if (!detail || busyAction !== null) return
    setBusyAction('dismissUpgrade')
    try {
      await api.dismissPendingUpgrade(detail.app.id)
      setDetail((prev) =>
        prev && prev.app.pendingUpgrade
          ? {
              ...prev,
              app: {
                ...prev.app,
                pendingUpgrade: { ...prev.app.pendingUpgrade, dismissed: true },
              },
            }
          : prev,
      )
      setNotice({ kind: 'status', text: t('detailUpgradeDismissed') })
      await api.refreshState(true)
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'detailUpgradeError', { error: msg }) })
    } finally {
      setBusyAction(null)
    }
  }

  const handleToggleTargetApp = (targetAppId: string, currentlyFullyChecked: boolean) => {
    const remaining = policy.allowedTargets.filter((entry) => entry.appId !== targetAppId)
    const nextTargets: AppAllowedTarget[] = currentlyFullyChecked
      ? remaining
      : [...remaining, { appId: targetAppId }]
    void commitPolicyUpdate(
      { appId, allowedTargets: nextTargets },
      { ...policy, allowedTargets: nextTargets },
    )
  }

  const handleToggleTargetAction = (
    targetEntry: AppCapabilityCatalogEntry,
    actionName: string,
  ) => {
    const allActionNames = targetEntry.capabilities.map((c) => c.action)
    const existing = policy.allowedTargets.find((entry) => entry.appId === targetEntry.appId)
    const remaining = policy.allowedTargets.filter((entry) => entry.appId !== targetEntry.appId)

    let nextSelected: string[]
    if (!existing) {
      nextSelected = [actionName]
    } else if (!existing.actions || existing.actions.length === 0) {
      nextSelected = allActionNames.filter((name) => name !== actionName)
    } else if (existing.actions.includes(actionName)) {
      nextSelected = existing.actions.filter((name) => name !== actionName)
    } else {
      nextSelected = [...existing.actions, actionName]
    }

    let nextTargets: AppAllowedTarget[]
    if (nextSelected.length === 0) {
      nextTargets = remaining
    } else if (
      allActionNames.length > 0
      && allActionNames.every((name) => nextSelected.includes(name))
    ) {
      nextTargets = [...remaining, { appId: targetEntry.appId }]
    } else {
      nextTargets = [...remaining, { appId: targetEntry.appId, actions: nextSelected }]
    }

    void commitPolicyUpdate(
      { appId, allowedTargets: nextTargets },
      { ...policy, allowedTargets: nextTargets },
    )
  }

  const handleSaveHotkey = async (binding: GlobalHotkeyBinding) => {
    if (hotkeyBusy) return
    const isNew = !hotkeys.some((item) => item.id === binding.id)
    setHotkeyBusy(true)
    setNotice(null)
    try {
      const res = await api.setHotkey(binding)
      setHotkeys(res.hotkeys)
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
      setHotkeys(res.hotkeys)
      setHotkeyConflicts(res.conflicts ?? [])
      setNotice({ kind: 'status', text: t('hotkeysRemoved') })
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'hotkeysError', { error: msg }) })
    } finally {
      setHotkeyBusy(false)
    }
  }

  const handleLaunch = async () => {
    if (!detail) return
    setBusyAction('launch')
    try {
      await api.launchApp(detail.app.id)
      setNotice({ kind: 'status', text: formatText(t, 'launchSuccess', { name: detail.app.name }) })
      void loadDetail()
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'launchError', { error: msg }) })
    } finally {
      setBusyAction(null)
    }
  }

  const handleSummonFloating = async () => {
    if (!detail) return
    setBusyAction('floating')
    try {
      await api.openAppFloating({ appId: detail.app.id })
      setNotice({ kind: 'status', text: formatText(t, 'summonSuccess', { name: detail.app.name }) })
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'summonError', { error: msg }) })
    } finally {
      setBusyAction(null)
    }
  }

  const handleQuit = async () => {
    if (!detail) return
    setBusyAction('quit')
    try {
      await api.quitApp(detail.app.id)
      setNotice({ kind: 'status', text: formatText(t, 'quitSuccess', { name: detail.app.name }) })
      void loadDetail()
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'quitError', { error: msg }) })
    } finally {
      setBusyAction(null)
    }
  }

  const handleRepack = async (relaunch: boolean) => {
    if (!detail) return
    setMenuOpen(false)
    setBusyAction(relaunch ? 'relaunch' : 'repack')
    try {
      const res = await api.repackApp(detail.app.id, relaunch ? true : undefined)
      setNotice({
        kind: 'status',
        text: relaunch
          ? formatText(t, 'repackRelaunchSuccess', { name: detail.app.name })
          : formatText(t, 'repackSuccess', { path: res.bundlePath }),
      })
      await loadDetail()
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'repackError', { error: msg }) })
    } finally {
      setBusyAction(null)
    }
  }

  const handleCheckUpdate = async () => {
    if (!detail) return
    setMenuOpen(false)
    setBusyAction('checkUpdate')
    setNotice(null)
    try {
      const res = await api.checkAppUpdate(detail.app.id)
      setUpdateInfo({
        hasUpdate: res.hasUpdate,
        currentVersion: res.currentVersion,
        latestVersion: res.latestVersion,
      })
      if (!res.hasUpdate) {
        setNotice({
          kind: 'status',
          text: formatText(t, 'updateUpToDateNotice', { current: res.currentVersion }),
        })
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'updateErrorNotice', { error: msg }) })
    } finally {
      setBusyAction(null)
    }
  }

  const handleApplyUpdate = async () => {
    if (!detail) return
    setBusyAction('update')
    setNotice(null)
    try {
      const res = await api.updateInstalledApp(detail.app.id)
      setUpdateInfo(null)
      setNotice({
        kind: 'status',
        text: formatText(t, 'updateSuccessNotice', {
          name: res.app.name,
          version: res.app.version,
        }),
      })
      await onAppUpdated(res.app)
      await loadDetail()
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'updateErrorNotice', { error: msg }) })
    } finally {
      setBusyAction(null)
    }
  }

  const handleRevealInFinder = async (target: 'appDir' | 'bundle') => {
    if (!detail) return
    setMenuOpen(false)
    try {
      await api.openPathInFinder({ target, appId: detail.app.id })
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'settingsOpenFinderError', { error: msg }) })
    }
  }

  const handleIterate = () => {
    if (!detail) return
    onRequestIterate(detail.app.id, detail.app.name)
  }

  const handleDeleteConfirm = async () => {
    if (!detail) return
    setBusyAction('delete')
    try {
      await api.deleteApp(detail.app.id, removeFiles)
      setConfirmOpen(false)
      onDeleted(detail.app.name)
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setNotice({ kind: 'error', text: formatText(t, 'deleteError', { error: msg }) })
      setConfirmOpen(false)
    } finally {
      setBusyAction(null)
    }
  }

  const app = detail?.app
  const iconUrl = resolveAppIconUrl(app)
  const aiCaps = app
    ? DISPLAY_AI_CAPABILITIES.filter((key) => Boolean(app.capabilities?.[key]))
    : []
  const buildSessions: AppSessionInfo[] = detail?.sessions.build ?? []
  const runtimeSessions: AppSessionInfo[] = detail?.sessions.runtime ?? []
  const activeSessions = sessionTab === 'build' ? buildSessions : runtimeSessions
  const formLabel = app ? t(`formFactor_${app.formFactor || 'window'}`) : ''
  const formMeta = app?.primaryShortcut
    ? `${formLabel} · ${formatShortcutDisplay(app.primaryShortcut)}`
    : formLabel
  const displayMode = app?.displayMode ?? 'app'
  const canFloating = Boolean(app && displayMode === 'floating')
  const canSidebar = Boolean(
    app && !canFloating && app.hasMainView !== false && (displayMode === 'sidebar' || displayMode === 'both'),
  )
  const canStandalone = Boolean(app && !canFloating && (displayMode === 'app' || displayMode === 'both'))
  const canCheckUpdate = Boolean(
    app?.source?.kind === 'github'
    || app?.source?.kind === 'npm'
    || app?.source?.kind === 'builtin',
  )
  const pendingUpgrade = app?.pendingUpgrade ?? null

  const manifestActions: readonly AppProvidedAction[] = detail?.manifest?.provides?.actions ?? []
  const liveCapsForApp = (exposedCapabilities ?? []).filter((item) => item.appId === appId)
  const resolvedCaps: readonly ExposedCapabilityInfo[] = useMemo(() => {
    const base =
      detailCaps.length > 0
        ? detailCaps
        : liveCapsForApp.length > 0
          ? liveCapsForApp
          : manifestActions.map((act): ExposedCapabilityInfo => ({
              appId,
              appName: app?.name ?? appId,
              action: act.name,
              title: act.title,
              description: act.description,
              mode: act.mode,
              wakeMode: act.wakeMode,
              timeoutMs: act.timeoutMs,
              readOnly: Boolean(act.readOnly),
              inputSchema: act.inputSchema,
              outputSchema: act.outputSchema,
              exposure: {
                allowOtherApps: act.allowOtherApps !== false,
                allowDsh: act.allowDsh === true,
                allowPlugins: act.allowPlugins !== false,
              },
              online: act.mode === 'headless',
            }))
    return base.map((cap) => {
      const override = policy.actions[cap.action]
      return override ? { ...cap, exposure: override } : cap
    })
  }, [detailCaps, liveCapsForApp, manifestActions, appId, app?.name, policy.actions])

  const mergedCatalog = useMemo(() => {
    return localCatalog.length > 0 ? localCatalog : (capabilityCatalog ?? [])
  }, [localCatalog, capabilityCatalog])

  const otherTargetApps = useMemo(() => {
    return mergedCatalog.filter((entry) => entry.appId !== appId && entry.capabilities.length > 0)
  }, [mergedCatalog, appId])

  const appHotkeyCount = useMemo(
    () => hotkeys.filter((item) => item.appId === appId).length,
    [hotkeys, appId],
  )

  useEffect(() => {
    if (!showSchemaDetails || resolvedCaps.length === 0) return
    setExpandedCaps((prev) => {
      const next = { ...prev }
      let changed = false
      for (const cap of resolvedCaps) {
        if (!next[cap.action]) {
          next[cap.action] = true
          changed = true
        }
      }
      return changed ? next : prev
    })
  }, [showSchemaDetails, resolvedCaps])

  const detailTabs: ReadonlyArray<{
    id: AppDetailTab
    label: string
    icon: React.ReactNode
    count?: number
  }> = [
    {
      id: 'settings',
      label: t('detailTabSettings'),
      icon: <Settings2Icon size={13} />,
    },
    {
      id: 'capabilities',
      label: t('detailTabCapabilities'),
      icon: <ArrowsExchangeIcon size={13} />,
      count: resolvedCaps.length > 0 ? resolvedCaps.length : undefined,
    },
    {
      id: 'hotkeys',
      label: t('detailTabHotkeys'),
      icon: <KeyboardIcon size={13} />,
      count: appHotkeyCount > 0 ? appHotkeyCount : undefined,
    },
    {
      id: 'advanced',
      label: t('detailTabAdvanced'),
      icon: <TerminalIcon size={13} />,
    },
  ]

  return (
    <div className="dsh-app-center-view">
      {/* Full-Bleed Borderless Top Bar */}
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
            {app && (
              <>
                <span className="dsh-app-center-breadcrumb-sep" aria-hidden="true">/</span>
                <span className="dsh-app-center-breadcrumb-current" title={app.name}>
                  {app.name}
                </span>
              </>
            )}
          </nav>
        </div>

        {app && (
          <div className="dsh-app-center-topbar-right">
            <button
              type="button"
              className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
              disabled={busyAction !== null}
              onClick={() => setEditOpen(true)}
            >
              <EditIcon size={12} />
              <span>{t('editAppAction')}</span>
            </button>

            <div className="dsh-app-center-menu-wrap" ref={menuRef}>
              <button
                ref={menuBtnRef}
                type="button"
                className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm dsh-app-center-button-icon"
                aria-label={t('moreActions')}
                title={t('moreActions')}
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                onClick={() => {
                  if (!menuOpen) updateMenuPosition()
                  setMenuOpen((prev) => !prev)
                }}
              >
                <MoreHorizontalIcon size={15} />
              </button>

              {menuOpen &&
                (() => {
                  const portalTarget = typeof document !== 'undefined' ? document.body : null
                  const menuEl = (
                    <div
                      ref={menuPopoverRef}
                      className={
                        portalTarget
                          ? 'dsh-app-center-popover-menu dsh-app-center-popover-menu-portaled'
                          : 'dsh-app-center-popover-menu'
                      }
                      style={menuStyle ?? undefined}
                      role="menu"
                    >
                      {canCheckUpdate && (
                        <button
                          type="button"
                          role="menuitem"
                          className="dsh-app-center-menu-item"
                          disabled={busyAction !== null}
                          onClick={() => void handleCheckUpdate()}
                        >
                          <DownloadIcon size={13} />
                          <span>
                            {busyAction === 'checkUpdate' ? t('checkingUpdate') : t('checkUpdateAction')}
                          </span>
                        </button>
                      )}
                      {(canStandalone || app.bundleInstalled) && (
                        <button
                          type="button"
                          role="menuitem"
                          className="dsh-app-center-menu-item"
                          disabled={busyAction !== null}
                          onClick={() => void handleRepack(true)}
                        >
                          <RefreshIcon size={13} />
                          <span>
                            {busyAction === 'relaunch'
                              ? t('repackingAndRelaunching')
                              : t('repackAndRelaunch')}
                          </span>
                        </button>
                      )}
                      <button
                        type="button"
                        role="menuitem"
                        className="dsh-app-center-menu-item"
                        onClick={() => void handleRevealInFinder('appDir')}
                      >
                        <FolderIcon size={13} />
                        <span>{t('revealSourceInFinder')}</span>
                      </button>
                      {app.bundleInstalled && (
                        <button
                          type="button"
                          role="menuitem"
                          className="dsh-app-center-menu-item"
                          onClick={() => void handleRevealInFinder('bundle')}
                        >
                          <FolderIcon size={13} />
                          <span>{t('revealBundleInFinder')}</span>
                        </button>
                      )}
                      <div className="dsh-app-center-menu-sep" role="separator" />
                      <button
                        type="button"
                        role="menuitem"
                        className="dsh-app-center-menu-item dsh-app-center-menu-item-danger"
                        disabled={busyAction !== null}
                        onClick={() => {
                          setMenuOpen(false)
                          setConfirmOpen(true)
                        }}
                      >
                        <TrashIcon size={13} />
                        <span>{t('uninstallApp')}</span>
                      </button>
                    </div>
                  )
                  return portalTarget ? createPortal(menuEl, portalTarget) : menuEl
                })()}
            </div>

            {renderSlot?.('app-center.header.actions', { activeView: 'detail' })}
          </div>
        )}
      </header>

      <div className="dsh-app-center-scroll">
        <div className="dsh-app-center-container-detail">
          {updateInfo?.hasUpdate && app && (
            <div className="dsh-app-center-tray dsh-app-center-update-banner">
              <div className="dsh-app-center-tray-inner dsh-app-center-active-build-inner">
                <div className="dsh-app-center-active-build-left">
                  <span className="dsh-app-center-dot" data-state="active" aria-hidden="true" />
                  <span className="dsh-app-center-active-build-name dsh-app-center-num">
                    {formatText(t, 'updateAvailableNotice', {
                      latest: updateInfo.latestVersion || 'latest',
                      current: updateInfo.currentVersion,
                    })}
                  </span>
                </div>
                <button
                  type="button"
                  className="dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm"
                  disabled={busyAction !== null}
                  onClick={() => void handleApplyUpdate()}
                >
                  {busyAction === 'update' ? <QuietSpinner size={12} /> : <DownloadIcon size={12} />}
                  <span>{busyAction === 'update' ? t('updatingApp') : t('updateNowAction')}</span>
                </button>
              </div>
            </div>
          )}

          {loading && !app ? (
            <div className="dsh-app-center-loading-state">
              <QuietSpinner size={16} />
              <span>{t('loadingApps')}</span>
            </div>
          ) : app ? (
            <>
              {/* Clean Consumer Hero */}
              <section className="dsh-app-center-detail-hero">
                <div className="dsh-app-center-detail-identity">
                  <div className="dsh-app-center-squircle dsh-app-center-squircle-lg" aria-hidden="true">
                    {iconUrl ? <img src={iconUrl} alt="" /> : <AppFallbackIcon size={26} />}
                  </div>
                  <div className="dsh-app-center-app-info">
                    <div className="dsh-app-center-title-row">
                      <h1 className="dsh-app-center-detail-title">{app.name}</h1>
                      <span className="dsh-app-center-pill dsh-app-center-num">v{app.version}</span>
                      {app.running && (
                        <span className="dsh-app-center-pill" data-tone="business">
                          {t('runningBadge')}
                        </span>
                      )}
                    </div>
                    <p className="dsh-app-center-detail-desc">
                      {app.description || t('noDescription')}
                    </p>
                  </div>
                </div>

                <div className="dsh-app-center-detail-actions">
                  {canFloating && (
                    <button
                      type="button"
                      className="dsh-app-center-button dsh-app-center-button-primary"
                      disabled={busyAction !== null}
                      onClick={() => void handleSummonFloating()}
                    >
                      <FloatingPanelIcon size={13} />
                      <span>{t('summonFloatingApp')}</span>
                    </button>
                  )}

                  {canSidebar && (
                    <button
                      type="button"
                      className="dsh-app-center-button dsh-app-center-button-primary"
                      disabled={busyAction !== null}
                      onClick={() => onOpenSidebarApp(app)}
                    >
                      <LayoutSidebarIcon size={13} />
                      <span>{t('openApp')}</span>
                    </button>
                  )}

                  {canStandalone && (
                    <button
                      type="button"
                      className={
                        canSidebar
                          ? 'dsh-app-center-button dsh-app-center-button-subtle'
                          : 'dsh-app-center-button dsh-app-center-button-primary'
                      }
                      disabled={busyAction !== null}
                      onClick={() => void handleLaunch()}
                    >
                      {canSidebar ? <AppWindowIcon size={13} /> : <PlayIcon size={12} />}
                      <span>
                        {busyAction === 'launch'
                          ? t('openingApp')
                          : app.running
                            ? t('focusApp')
                            : canSidebar
                              ? t('openStandaloneApp')
                              : t('openApp')}
                      </span>
                    </button>
                  )}

                  {app.running && (
                    <button
                      type="button"
                      className="dsh-app-center-button dsh-app-center-button-subtle"
                      disabled={busyAction !== null}
                      onClick={() => void handleQuit()}
                    >
                      <span>{busyAction === 'quit' ? t('quittingApp') : t('quitApp')}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    className="dsh-app-center-button dsh-app-center-button-subtle"
                    disabled={busyAction !== null}
                    onClick={handleIterate}
                  >
                    <span>{t('continueChatModify')}</span>
                  </button>
                </div>
              </section>

              {/* 4-Tab Navigation Bar */}
              <div
                className="dsh-app-center-tabstrip dsh-app-center-detail-tabs"
                role="tablist"
                aria-label={app.name}
              >
                {detailTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    className="dsh-app-center-tab"
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                    {tab.count !== undefined && (
                      <span className="dsh-app-center-tab-count">{tab.count}</span>
                    )}
                  </button>
                ))}
              </div>

              {/* TAB 1: 应用设置 (`settings`) */}
              {activeTab === 'settings' && (
                <div className="dsh-app-center-detail-tab-panel" role="tabpanel">
                  {/* Pending Smooth AI Upgrade Banner */}
                  {pendingUpgrade && (
                    <div className="dsh-app-center-tray dsh-app-center-upgrade-tray">
                      <div className="dsh-app-center-tray-inner dsh-app-center-upgrade-card">
                        <div className="dsh-app-center-upgrade-head">
                          <div className="dsh-app-center-upgrade-title-row">
                            <span className="dsh-app-center-row-badge" data-tone="business" aria-hidden="true">
                              <ArrowUpCircleIcon size={15} />
                            </span>
                            <div>
                              <h3 className="dsh-app-center-upgrade-title dsh-app-center-num">
                                {formatText(t, 'detailUpgradeTitle', {
                                  fromVersion: pendingUpgrade.fromVersion,
                                  toVersion: pendingUpgrade.toVersion,
                                })}
                              </h3>
                              {pendingUpgrade.changedFiles?.length > 0 && (
                                <span className="dsh-app-center-form-meta dsh-app-center-num">
                                  {formatText(t, 'detailUpgradeChangedFiles', {
                                    count: pendingUpgrade.changedFiles.length,
                                  })}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <p className="dsh-app-center-upgrade-desc">{t('detailUpgradeDesc')}</p>

                        <div className="dsh-app-center-upgrade-actions">
                          <button
                            type="button"
                            className="dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm"
                            disabled={busyAction !== null}
                            aria-busy={busyAction === 'aiUpgrade' || undefined}
                            onClick={() => void handleStartAiUpgrade()}
                          >
                            {busyAction === 'aiUpgrade' ? (
                              <QuietSpinner size={12} />
                            ) : (
                              <GitMergeIcon size={12} />
                            )}
                            <span>
                              {busyAction === 'aiUpgrade'
                                ? t('detailUpgradeAiMerging')
                                : t('detailUpgradeAiMerge')}
                            </span>
                          </button>

                          <button
                            type="button"
                            className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                            disabled={busyAction !== null}
                            onClick={() => setResetConfirmOpen(true)}
                          >
                            <RotateCcwIcon size={12} />
                            <span>{t('detailUpgradeResetUpstream')}</span>
                          </button>

                          {!pendingUpgrade.dismissed && (
                            <button
                              type="button"
                              className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
                              disabled={busyAction !== null}
                              onClick={() => void handleDismissPendingUpgrade()}
                            >
                              <span>{t('detailUpgradeDismiss')}</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Declarative App Settings Form */}
                  <section className="dsh-app-center-detail-section" aria-label={t('appSettingsTitle')}>
                    <div className="dsh-app-center-section-head">
                      <h2 className="dsh-app-center-section-title">
                        <SlidersIcon size={14} className="dsh-app-center-section-icon" />
                        <span>{t('appSettingsTitle')}</span>
                      </h2>
                    </div>
                    <AppSettingsForm
                      api={api}
                      appId={app.id}
                      schema={detail?.manifest?.settings ?? app.settingsSchema}
                      settingsEntry={detail?.manifest?.settingsEntry ?? app.settingsEntry}
                      embedUrl={app.embedUrl}
                      t={t}
                      onNotify={onNotify}
                    />
                  </section>

                  {/* Display Mode & Identity */}
                  <section
                    className="dsh-app-center-detail-section"
                    aria-label={t('detailDisplaySectionTitle')}
                  >
                    <div className="dsh-app-center-section-head">
                      <h2 className="dsh-app-center-section-title">
                        <LayersIcon size={14} className="dsh-app-center-section-icon" />
                        <span>{t('detailDisplaySectionTitle')}</span>
                      </h2>
                    </div>

                    <div className="dsh-app-center-settings-card">
                      <div className="dsh-app-center-settings-row">
                        <div className="dsh-app-center-settings-row-info">
                          <div className="dsh-app-center-settings-row-title">
                            {t('detailDisplayModeRowTitle')}
                          </div>
                          <div className="dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap">
                            {canFloating && !app.hasMainView
                              ? t('displayModeFloatingHint')
                              : t('detailDisplayModeRowDesc')}
                          </div>
                        </div>

                        {canFloating && !app.hasMainView ? (
                          <span className="dsh-app-center-pill" data-tone="business">
                            <FloatingPanelIcon size={11} />
                            <span>{t('bundleConfigFloatingBadge')}</span>
                          </span>
                        ) : (
                          <div
                            className="dsh-app-center-mode-switch"
                            role="group"
                            aria-label={t('detailDisplayModeRowTitle')}
                          >
                            {(['sidebar', 'app', 'both'] as const).map((option) => {
                              const disabledOption = !app.hasMainView && option !== 'app'
                              return (
                                <button
                                  key={option}
                                  type="button"
                                  className="dsh-app-center-mode-option"
                                  aria-pressed={displayMode === option}
                                  disabled={displayModeSaving || disabledOption}
                                  onClick={() => void handleChangeDisplayMode(option)}
                                >
                                  {t(`displayModeShort_${option}`)}
                                </button>
                              )
                            })}
                          </div>
                        )}
                      </div>

                      <div className="dsh-app-center-settings-row">
                        <div className="dsh-app-center-settings-row-info">
                          <div className="dsh-app-center-settings-row-title">
                            {t('detailDisplayIdentityRowTitle')}
                          </div>
                          <div className="dsh-app-center-settings-row-desc">
                            {t('detailDisplayIdentityRowDesc')}
                          </div>
                        </div>
                        <button
                          type="button"
                          className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                          onClick={() => setEditOpen(true)}
                        >
                          <EditIcon size={12} />
                          <span>{t('editAppAction')}</span>
                        </button>
                      </div>

                      {/* CUA Policy (when capabilities.cua === true) */}
                      {app.capabilities?.cua === true && (
                        <div className="dsh-app-center-settings-row">
                          <div className="dsh-app-center-row-lead">
                            <span
                              className="dsh-app-center-row-badge"
                              data-tone="warning"
                              aria-hidden="true"
                            >
                              <MonitorIcon size={15} />
                            </span>
                            <div className="dsh-app-center-settings-row-info">
                              <div className="dsh-app-center-settings-row-title">
                                {t('detailCuaPolicyTitle')}
                              </div>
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
                                disabled={cuaPolicySaving}
                                onClick={() => void handleChangeCuaPolicy(option)}
                              >
                                {t(`detailCuaPolicy_${option}`)}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </section>

                  {detail && (
                    <div className="dsh-app-center-slot-stack" style={{ marginTop: '18px' }}>
                      {renderSlot?.('app-center.app.detail.sections', { app, detail })}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 2: 能力与互通 (`capabilities`) */}
              {activeTab === 'capabilities' && (
                <div className="dsh-app-center-detail-tab-panel" role="tabpanel">
                  {resolvedCaps.length > 0 && (
                    <section
                      className="dsh-app-center-detail-section"
                      aria-label={t('detailInteropProvidedTitle')}
                    >
                      <div className="dsh-app-center-section-head">
                        <h2 className="dsh-app-center-section-title">
                          <ExternalLinkIcon size={14} className="dsh-app-center-section-icon" />
                          <span>{t('detailInteropProvidedTitle')}</span>
                        </h2>
                        <button
                          type="button"
                          className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
                          onClick={() => setShowSchemaDetails((prev) => !prev)}
                        >
                          {showSchemaDetails
                            ? t('detailInteropHideSchema')
                            : t('detailInteropShowSchema')}
                        </button>
                      </div>

                      <div className="dsh-app-center-settings-card">
                        {resolvedCaps.map((cap) => {
                          const flags = cap.exposure
                          const friendlyTitle = cap.title || cap.action
                          const isUiRpc = cap.mode === 'ui-rpc'
                          const isExpanded = Boolean(expandedCaps[cap.action])
                          const hasAnyAudience =
                            flags.allowOtherApps || flags.allowDsh || flags.allowPlugins

                          return (
                            <div key={cap.action} className="dsh-app-center-cap-row-item">
                              <button
                                type="button"
                                className="dsh-app-center-cap-summary-btn"
                                aria-expanded={isExpanded}
                                onClick={() =>
                                  setExpandedCaps((prev) => ({
                                    ...prev,
                                    [cap.action]: !prev[cap.action],
                                  }))
                                }
                              >
                                <div className="dsh-app-center-row-lead">
                                  <span
                                    className="dsh-app-center-row-badge"
                                    data-tone={isUiRpc ? 'business' : 'success'}
                                    aria-hidden="true"
                                  >
                                    {isUiRpc ? <AppWindowIcon size={15} /> : <ZapIcon size={15} />}
                                  </span>

                                  <div className="dsh-app-center-cap-summary-text">
                                    <div className="dsh-app-center-cap-summary-title-line">
                                      <span className="dsh-app-center-interop-action-title">
                                        {friendlyTitle}
                                      </span>
                                      <span
                                        className="dsh-app-center-mode-badge"
                                        data-tone={isUiRpc ? 'business' : 'success'}
                                        title={
                                          isUiRpc
                                            ? t('detailCapModeUiRpcTooltip')
                                            : t('detailCapModeHeadlessTooltip')
                                        }
                                      >
                                        {isUiRpc ? (
                                          <ExternalLinkIcon size={11} />
                                        ) : (
                                          <ZapIcon size={11} />
                                        )}
                                        <span>
                                          {isUiRpc
                                            ? t('detailCapModeUiRpc')
                                            : t('detailCapModeHeadless')}
                                        </span>
                                      </span>
                                    </div>
                                    {cap.description && (
                                      <p
                                        className="dsh-app-center-cap-summary-desc"
                                        data-expanded={isExpanded ? 'true' : undefined}
                                      >
                                        {cap.description}
                                      </p>
                                    )}
                                  </div>
                                </div>

                                <div className="dsh-app-center-cap-summary-right">
                                  <div className="dsh-app-center-audience-list">
                                    {flags.allowOtherApps && (
                                      <span className="dsh-app-center-audience-badge">
                                        <GridAppsIcon size={11} />
                                        <span>{t('detailCapAudienceApps')}</span>
                                      </span>
                                    )}
                                    {flags.allowDsh && (
                                      <span
                                        className="dsh-app-center-audience-badge"
                                        data-tone="business"
                                      >
                                        <SparklesIcon size={11} />
                                        <span>{t('detailCapAudienceDsh')}</span>
                                      </span>
                                    )}
                                    {flags.allowPlugins && (
                                      <span className="dsh-app-center-audience-badge">
                                        <PlugIcon size={11} />
                                        <span>{t('detailCapAudiencePlugins')}</span>
                                      </span>
                                    )}
                                    {!hasAnyAudience && (
                                      <span
                                        className="dsh-app-center-audience-badge"
                                        data-tone="muted"
                                      >
                                        <span>{t('detailCapAudienceNone')}</span>
                                      </span>
                                    )}
                                  </div>

                                  <ChevronRightIcon
                                    size={13}
                                    className={
                                      isExpanded
                                        ? 'dsh-app-center-cap-chevron dsh-app-center-cap-chevron-open'
                                        : 'dsh-app-center-cap-chevron'
                                    }
                                  />
                                </div>
                              </button>

                              <div
                                className="dsh-app-center-cap-expand-wrap"
                                data-open={isExpanded ? 'true' : undefined}
                              >
                                <div className="dsh-app-center-cap-expand-inner">
                                  <div className="dsh-app-center-cap-expand-panel">
                                    <div className="dsh-app-center-cap-perm-list">
                                      <div className="dsh-app-center-interop-toggle-row">
                                        <div className="dsh-app-center-interop-toggle-lead">
                                          <GridAppsIcon
                                            size={13}
                                            className="dsh-app-center-interop-toggle-icon"
                                          />
                                          <div className="dsh-app-center-interop-toggle-text">
                                            <span className="dsh-app-center-interop-toggle-label">
                                              {t('detailInteropAllowOtherApps')}
                                            </span>
                                          </div>
                                        </div>
                                        <button
                                          type="button"
                                          role="switch"
                                          aria-checked={flags.allowOtherApps}
                                          aria-label={`${friendlyTitle} · ${t('detailInteropAllowOtherApps')}`}
                                          className="dsh-app-center-switch"
                                          disabled={policySaving}
                                          onClick={() =>
                                            handleToggleActionExposure(
                                              cap.action,
                                              flags,
                                              'allowOtherApps',
                                            )
                                          }
                                        >
                                          <span
                                            className="dsh-app-center-switch-thumb"
                                            aria-hidden="true"
                                          />
                                        </button>
                                      </div>

                                      <div className="dsh-app-center-interop-toggle-row">
                                        <div className="dsh-app-center-interop-toggle-lead">
                                          <SparklesIcon
                                            size={13}
                                            className="dsh-app-center-interop-toggle-icon"
                                          />
                                          <div className="dsh-app-center-interop-toggle-text">
                                            <span className="dsh-app-center-interop-toggle-label">
                                              {t('detailInteropAllowDsh')}
                                            </span>
                                            <span className="dsh-app-center-interop-toggle-hint">
                                              {t('detailInteropAllowDshHint')}
                                            </span>
                                          </div>
                                        </div>
                                        <button
                                          type="button"
                                          role="switch"
                                          aria-checked={flags.allowDsh}
                                          aria-label={`${friendlyTitle} · ${t('detailInteropAllowDsh')}`}
                                          className="dsh-app-center-switch"
                                          disabled={policySaving}
                                          onClick={() =>
                                            handleToggleActionExposure(cap.action, flags, 'allowDsh')
                                          }
                                        >
                                          <span
                                            className="dsh-app-center-switch-thumb"
                                            aria-hidden="true"
                                          />
                                        </button>
                                      </div>

                                      <div className="dsh-app-center-interop-toggle-row">
                                        <div className="dsh-app-center-interop-toggle-lead">
                                          <PlugIcon
                                            size={13}
                                            className="dsh-app-center-interop-toggle-icon"
                                          />
                                          <div className="dsh-app-center-interop-toggle-text">
                                            <span className="dsh-app-center-interop-toggle-label">
                                              {t('detailInteropAllowPlugins')}
                                            </span>
                                          </div>
                                        </div>
                                        <button
                                          type="button"
                                          role="switch"
                                          aria-checked={flags.allowPlugins}
                                          aria-label={`${friendlyTitle} · ${t('detailInteropAllowPlugins')}`}
                                          className="dsh-app-center-switch"
                                          disabled={policySaving}
                                          onClick={() =>
                                            handleToggleActionExposure(
                                              cap.action,
                                              flags,
                                              'allowPlugins',
                                            )
                                          }
                                        >
                                          <span
                                            className="dsh-app-center-switch-thumb"
                                            aria-hidden="true"
                                          />
                                        </button>
                                      </div>
                                    </div>

                                    {showSchemaDetails && (
                                      <div className="dsh-app-center-interop-schema-panel">
                                        <div className="dsh-app-center-cap-name-row">
                                          <span className="dsh-app-center-pill dsh-app-center-mono">
                                            {cap.action}
                                          </span>
                                          {flags.allowDsh && (cap.dshSkillName || cap.dshToolName) && (
                                            <span
                                              className="dsh-app-center-pill dsh-app-center-mono"
                                              data-tone="business"
                                            >
                                              {formatText(t, 'detailInteropDshToolLabel', {
                                                skill: cap.dshSkillName || `dsh-app-${cap.appId}`,
                                                tool: cap.dshToolName || 'app_center_call',
                                              })}
                                            </span>
                                          )}
                                          <span
                                            className="dsh-app-center-pill"
                                            data-tone={cap.mode === 'headless' ? 'success' : 'business'}
                                          >
                                            {cap.mode === 'headless'
                                              ? t('detailCapabilityMode_headless')
                                              : t('detailCapabilityMode_uiRpc')}
                                          </span>
                                          <span className="dsh-app-center-pill">
                                            {cap.readOnly
                                              ? t('detailCapabilityReadOnly')
                                              : t('detailCapabilityMutating')}
                                          </span>
                                          {cap.mode === 'ui-rpc' && cap.wakeMode && (
                                            <span className="dsh-app-center-pill">
                                              {formatText(t, 'detailCapabilityWakeMode', {
                                                mode: cap.wakeMode,
                                              })}
                                            </span>
                                          )}
                                        </div>

                                        <div className="dsh-app-center-cap-schemas">
                                          <div className="dsh-app-center-cap-schema-box">
                                            <span className="dsh-app-center-cap-schema-label">
                                              {t('detailCapabilitySchemaInput')}
                                            </span>
                                            <pre className="dsh-app-center-cap-schema-code">
                                              {summarizeSchema(cap.inputSchema)}
                                            </pre>
                                          </div>
                                          {cap.outputSchema && (
                                            <div className="dsh-app-center-cap-schema-box">
                                              <span className="dsh-app-center-cap-schema-label">
                                                {t('detailCapabilitySchemaOutput')}
                                              </span>
                                              <pre className="dsh-app-center-cap-schema-code">
                                                {summarizeSchema(cap.outputSchema)}
                                              </pre>
                                            </div>
                                          )}
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </section>
                  )}

                  {/* Cross-App Outbound Whitelist & DSH Delegation */}
                  <section
                    className="dsh-app-center-detail-section"
                    aria-label={t('detailCrossAppSectionTitle')}
                  >
                    <div className="dsh-app-center-section-head">
                      <h2 className="dsh-app-center-section-title">
                        <ArrowsExchangeIcon size={14} className="dsh-app-center-section-icon" />
                        <span>{t('detailCrossAppSectionTitle')}</span>
                      </h2>
                    </div>

                    <div className="dsh-app-center-settings-card">
                      <div className="dsh-app-center-settings-row">
                        <div className="dsh-app-center-row-lead">
                          <span
                            className="dsh-app-center-row-badge"
                            data-tone="neutral"
                            aria-hidden="true"
                          >
                            <GridAppsIcon size={15} />
                          </span>
                          <div className="dsh-app-center-settings-row-info">
                            <div className="dsh-app-center-settings-row-title">
                              {t('detailInteropCallOtherAppsTitle')}
                            </div>
                            <div className="dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap">
                              {t('detailInteropCallOtherAppsDesc')}
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={policy.allowCallOtherApps}
                          aria-label={t('detailInteropCallOtherAppsTitle')}
                          className="dsh-app-center-switch"
                          disabled={policySaving}
                          onClick={handleToggleCallOtherApps}
                        >
                          <span className="dsh-app-center-switch-thumb" aria-hidden="true" />
                        </button>
                      </div>

                      {policy.allowCallOtherApps && (
                        <div className="dsh-app-center-target-picker dsh-app-center-target-picker-indented">
                          <div className="dsh-app-center-target-scope-bar">
                            <div
                              className="dsh-app-center-mode-switch"
                              role="group"
                              aria-label={t('detailInteropCallOtherAppsTitle')}
                            >
                              <button
                                type="button"
                                className="dsh-app-center-mode-option"
                                aria-pressed={policy.callOtherAppsScope === 'all'}
                                disabled={policySaving}
                                onClick={() => handleChangeCallScope('all')}
                              >
                                {t('detailInteropScopeAll')}
                              </button>
                              <button
                                type="button"
                                className="dsh-app-center-mode-option"
                                aria-pressed={policy.callOtherAppsScope === 'selected'}
                                disabled={policySaving}
                                onClick={() => handleChangeCallScope('selected')}
                              >
                                {t('detailInteropScopeSelected')}
                              </button>
                            </div>
                          </div>

                          {policy.callOtherAppsScope === 'selected' && (
                            <div className="dsh-app-center-target-tree">
                              {otherTargetApps.length === 0 ? (
                                <div className="dsh-app-center-target-empty">
                                  {t('detailInteropTargetsEmpty')}
                                </div>
                              ) : (
                                otherTargetApps.map((targetApp) => {
                                  const totalCount = targetApp.capabilities.length
                                  const targetEntry = policy.allowedTargets.find(
                                    (item) => item.appId === targetApp.appId,
                                  )
                                  const isWholeApp = Boolean(
                                    targetEntry
                                    && (!targetEntry.actions || targetEntry.actions.length === 0),
                                  )
                                  const selectedActionSet = new Set<string>(
                                    isWholeApp
                                      ? targetApp.capabilities.map((c) => c.action)
                                      : targetEntry?.actions ?? [],
                                  )
                                  const selectedCount = targetApp.capabilities.filter((c) =>
                                    selectedActionSet.has(c.action),
                                  ).length
                                  const isFullyChecked =
                                    isWholeApp || (totalCount > 0 && selectedCount === totalCount)
                                  const isIndeterminate = !isFullyChecked && selectedCount > 0
                                  const isExpanded = Boolean(expandedTargets[targetApp.appId])
                                  const targetIconUrl = resolveAppIconUrl(targetApp)

                                  return (
                                    <div key={targetApp.appId} className="dsh-app-center-target-node">
                                      <div className="dsh-app-center-target-app-row">
                                        <button
                                          type="button"
                                          className="dsh-app-center-target-expand-btn"
                                          aria-expanded={isExpanded}
                                          aria-label={targetApp.appName}
                                          onClick={() =>
                                            setExpandedTargets((prev) => ({
                                              ...prev,
                                              [targetApp.appId]: !prev[targetApp.appId],
                                            }))
                                          }
                                        >
                                          {isExpanded ? (
                                            <ChevronDownIcon size={12} />
                                          ) : (
                                            <ChevronRightIcon size={12} />
                                          )}
                                        </button>

                                        <TargetCheckbox
                                          checked={isFullyChecked}
                                          indeterminate={isIndeterminate}
                                          disabled={policySaving}
                                          ariaLabel={targetApp.appName}
                                          onChange={() =>
                                            handleToggleTargetApp(targetApp.appId, isFullyChecked)
                                          }
                                        />

                                        <span className="dsh-app-center-target-icon" aria-hidden="true">
                                          {targetIconUrl ? (
                                            <img src={targetIconUrl} alt="" />
                                          ) : (
                                            <AppFallbackIcon size={12} />
                                          )}
                                        </span>

                                        <span
                                          className="dsh-app-center-target-app-name"
                                          onClick={() =>
                                            setExpandedTargets((prev) => ({
                                              ...prev,
                                              [targetApp.appId]: !prev[targetApp.appId],
                                            }))
                                          }
                                        >
                                          {targetApp.appName}
                                        </span>

                                        <span className="dsh-app-center-pill dsh-app-center-num">
                                          {formatText(t, 'detailInteropTargetCount', {
                                            selected: selectedCount,
                                            total: totalCount,
                                          })}
                                        </span>
                                      </div>

                                      <div
                                        className="dsh-app-center-target-children-wrap"
                                        data-open={isExpanded ? 'true' : undefined}
                                      >
                                        <div className="dsh-app-center-target-children">
                                          {targetApp.capabilities.map((cap) => {
                                            const checked = selectedActionSet.has(cap.action)
                                            const disabledByTarget = !cap.exposure.allowOtherApps
                                            const capLabel = cap.title || cap.action
                                            return (
                                              <label
                                                key={cap.action}
                                                className="dsh-app-center-target-action-row"
                                                data-dimmed={disabledByTarget ? 'true' : undefined}
                                              >
                                                <input
                                                  type="checkbox"
                                                  className="dsh-app-center-target-check"
                                                  checked={checked}
                                                  disabled={policySaving}
                                                  onChange={() =>
                                                    handleToggleTargetAction(targetApp, cap.action)
                                                  }
                                                />
                                                <span className="dsh-app-center-target-action-text">
                                                  <span className="dsh-app-center-target-action-title-line">
                                                    <span className="dsh-app-center-target-action-title">
                                                      {capLabel}
                                                    </span>
                                                    {disabledByTarget && (
                                                      <span className="dsh-app-center-pill">
                                                        {t('detailInteropTargetDisabledNote')}
                                                      </span>
                                                    )}
                                                  </span>
                                                  {cap.description && (
                                                    <span className="dsh-app-center-target-action-desc">
                                                      {cap.description}
                                                    </span>
                                                  )}
                                                </span>
                                              </label>
                                            )
                                          })}
                                        </div>
                                      </div>
                                    </div>
                                  )
                                })
                              )}
                            </div>
                          )}
                        </div>
                      )}

                      <div className="dsh-app-center-settings-row">
                        <div className="dsh-app-center-row-lead">
                          <span
                            className="dsh-app-center-row-badge"
                            data-tone="business"
                            aria-hidden="true"
                          >
                            <SparklesIcon size={15} />
                          </span>
                          <div className="dsh-app-center-settings-row-info">
                            <div className="dsh-app-center-settings-row-title">
                              {t('detailInteropDshDelegationTitle')}
                            </div>
                            <div className="dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap">
                              {t('detailInteropDshDelegationDesc')}
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={policy.allowDshDelegation}
                          aria-label={t('detailInteropDshDelegationTitle')}
                          className="dsh-app-center-switch"
                          disabled={policySaving}
                          onClick={handleToggleDshDelegation}
                        >
                          <span className="dsh-app-center-switch-thumb" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </section>
                </div>
              )}

              {/* TAB 3: 快捷键 (`hotkeys`) */}
              {activeTab === 'hotkeys' && (
                <div className="dsh-app-center-detail-tab-panel" role="tabpanel">
                  <section
                    className="dsh-app-center-detail-section"
                    aria-label={t('hotkeysDetailSection')}
                  >
                    <HotkeyManager
                      api={api}
                      t={t}
                      scope="app"
                      hotkeys={hotkeys}
                      conflicts={hotkeyConflicts}
                      apps={apps && apps.length > 0 ? apps : [app]}
                      capabilityCatalog={mergedCatalog}
                      exposedCapabilities={resolvedCaps}
                      filterAppId={app.id}
                      defaultActionForNew={
                        detail?.manifest?.runtime?.floating?.enabled
                        || detail?.manifest?.runtime?.floating?.entry
                          ? 'toggle-floating'
                          : 'focus-app'
                      }
                      speechBridge={speechBridge}
                      speechAvailable={speechAvailable}
                      busy={hotkeyBusy}
                      onNotify={onNotify}
                      onSaveBinding={handleSaveHotkey}
                      onRemoveBinding={handleRemoveHotkey}
                    />
                  </section>
                </div>
              )}

              {/* TAB 4: 高级与会话 (`advanced`) */}
              {activeTab === 'advanced' && (
                <div className="dsh-app-center-detail-tab-panel" role="tabpanel">
                  {/* Technical Metadata & Maintenance */}
                  <section
                    className="dsh-app-center-detail-section"
                    aria-label={t('detailProSectionTitle')}
                  >
                    <h2 className="dsh-app-center-settings-label">{t('detailProSectionTitle')}</h2>

                    <div className="dsh-app-center-settings-card">
                      <div className="dsh-app-center-settings-row">
                        <div className="dsh-app-center-settings-row-info">
                          <div className="dsh-app-center-settings-row-title">
                            {t('detailProMetaLabel')}
                          </div>
                          <div className="dsh-app-center-settings-row-desc dsh-app-center-num">
                            <span>v{app.version}</span>
                            <span> · </span>
                            <span>{t(`displayMode_${displayMode}`)}</span>
                            {formMeta && (
                              <>
                                <span> · </span>
                                <span>{formMeta}</span>
                              </>
                            )}
                            {app.source?.kind && app.source.kind !== 'created' && (
                              <>
                                <span> · </span>
                                <span>
                                  {t(`installSourceKind_${app.source.kind}`)}
                                  {app.source.location ? ` (${app.source.location})` : ''}
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                        <span
                          className="dsh-app-center-pill"
                          data-tone={
                            app.running
                              ? 'business'
                              : app.bundleInstalled || displayMode === 'sidebar' || displayMode === 'floating'
                                ? 'success'
                                : undefined
                          }
                        >
                          {app.running
                            ? t('runningBadge')
                            : displayMode === 'floating'
                              ? t('displayModeShort_floating')
                              : displayMode === 'sidebar'
                                ? t('displayModeShort_sidebar')
                                : app.bundleInstalled
                                  ? t('packagedBadge')
                                  : t('draftBadge')}
                        </span>
                      </div>

                      {app.packageName && (
                        <div className="dsh-app-center-settings-row">
                          <div className="dsh-app-center-settings-row-info">
                            <div className="dsh-app-center-settings-row-title">
                              {t('detailAdvancedPackageLabel')}
                            </div>
                            <div className="dsh-app-center-settings-row-desc dsh-app-center-mono">
                              {app.packageName}
                            </div>
                          </div>
                        </div>
                      )}

                      {aiCaps.length > 0 && (
                        <div className="dsh-app-center-settings-row">
                          <div className="dsh-app-center-settings-row-info">
                            <div className="dsh-app-center-settings-row-title">
                              {t('detailProSystemCapsLabel')}
                            </div>
                            <div className="dsh-app-center-chip-row" style={{ marginTop: '6px' }}>
                              {aiCaps.map((cap) => (
                                <span
                                  key={cap}
                                  className="dsh-app-center-chip"
                                  data-risk={HIGH_RISK_CAPABILITIES.includes(cap) ? 'high' : undefined}
                                >
                                  {t(`cap_${cap}`)}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="dsh-app-center-settings-row dsh-app-center-settings-row-stack">
                        <div className="dsh-app-center-settings-row-info">
                          <div className="dsh-app-center-settings-row-title">
                            {t('detailProActionsLabel')}
                          </div>
                          <div className="dsh-app-center-settings-row-desc dsh-app-center-mono">
                            {app.appDir}
                          </div>
                        </div>
                        <div className="dsh-app-center-chip-row">
                          {canCheckUpdate && (
                            <button
                              type="button"
                              className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                              disabled={busyAction !== null}
                              onClick={() => void handleCheckUpdate()}
                            >
                              <DownloadIcon size={12} />
                              <span>
                                {busyAction === 'checkUpdate'
                                  ? t('checkingUpdate')
                                  : t('checkUpdateAction')}
                              </span>
                            </button>
                          )}
                          {(canStandalone || app.bundleInstalled) && (
                            <button
                              type="button"
                              className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                              disabled={busyAction !== null}
                              onClick={() => void handleRepack(true)}
                            >
                              {busyAction === 'relaunch' ? (
                                <QuietSpinner size={12} />
                              ) : (
                                <RefreshIcon size={12} />
                              )}
                              <span>
                                {busyAction === 'relaunch'
                                  ? t('repackingAndRelaunching')
                                  : t('repackAndRelaunch')}
                              </span>
                            </button>
                          )}
                          <button
                            type="button"
                            className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                            disabled={busyAction !== null}
                            onClick={() => void handleRepack(false)}
                          >
                            <span>{busyAction === 'repack' ? t('repackingApp') : t('repackApp')}</span>
                          </button>
                          <button
                            type="button"
                            className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                            onClick={() => void handleRevealInFinder('appDir')}
                          >
                            <FolderIcon size={12} />
                            <span>{t('revealSourceInFinder')}</span>
                          </button>
                          {app.bundleInstalled && (
                            <button
                              type="button"
                              className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                              onClick={() => void handleRevealInFinder('bundle')}
                            >
                              <FolderIcon size={12} />
                              <span>{t('revealBundleInFinder')}</span>
                            </button>
                          )}
                          <button
                            type="button"
                            className="dsh-app-center-button dsh-app-center-button-danger dsh-app-center-button-sm"
                            disabled={busyAction !== null}
                            onClick={() => setConfirmOpen(true)}
                          >
                            <TrashIcon size={12} />
                            <span>{t('uninstallApp')}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* JSON Schema Reference */}
                  {resolvedCaps.length > 0 && (
                    <section
                      className="dsh-app-center-detail-section"
                      aria-label={t('detailAdvancedSchemasTitle')}
                    >
                      <h2 className="dsh-app-center-settings-label">
                        {t('detailAdvancedSchemasTitle')}
                      </h2>
                      <div className="dsh-app-center-settings-card dsh-app-center-schema-list-card">
                        {resolvedCaps.map((cap) => (
                          <div key={cap.action} className="dsh-app-center-interop-schema-panel">
                            <div className="dsh-app-center-cap-name-row">
                              <span className="dsh-app-center-pill dsh-app-center-mono">
                                {cap.action}
                              </span>
                              <span
                                className="dsh-app-center-pill"
                                data-tone={cap.mode === 'headless' ? 'success' : 'business'}
                              >
                                {cap.mode === 'headless'
                                  ? t('detailCapabilityMode_headless')
                                  : t('detailCapabilityMode_uiRpc')}
                              </span>
                              <span className="dsh-app-center-pill">
                                {cap.readOnly
                                  ? t('detailCapabilityReadOnly')
                                  : t('detailCapabilityMutating')}
                              </span>
                              {cap.exposure.allowDsh && (cap.dshSkillName || cap.dshToolName) && (
                                <span
                                  className="dsh-app-center-pill dsh-app-center-mono"
                                  data-tone="business"
                                >
                                  {formatText(t, 'detailInteropDshToolLabel', {
                                    skill: cap.dshSkillName || `dsh-app-${cap.appId}`,
                                    tool: cap.dshToolName || 'app_center_call',
                                  })}
                                </span>
                              )}
                            </div>
                            <div className="dsh-app-center-cap-schemas">
                              <div className="dsh-app-center-cap-schema-box">
                                <span className="dsh-app-center-cap-schema-label">
                                  {t('detailCapabilitySchemaInput')}
                                </span>
                                <pre className="dsh-app-center-cap-schema-code">
                                  {summarizeSchema(cap.inputSchema)}
                                </pre>
                              </div>
                              {cap.outputSchema && (
                                <div className="dsh-app-center-cap-schema-box">
                                  <span className="dsh-app-center-cap-schema-label">
                                    {t('detailCapabilitySchemaOutput')}
                                  </span>
                                  <pre className="dsh-app-center-cap-schema-code">
                                    {summarizeSchema(cap.outputSchema)}
                                  </pre>
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Build & Runtime Conversations */}
                  <section
                    className="dsh-app-center-detail-sessions"
                    aria-label={t('sessionsTitle')}
                  >
                    <h2 className="dsh-app-center-settings-label">{t('detailProSessionsLabel')}</h2>
                    <div className="dsh-app-center-tabstrip" role="tablist">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={sessionTab === 'build'}
                        className="dsh-app-center-tab"
                        onClick={() => setSessionTab('build')}
                      >
                        <span>{t('sessionsTabBuild')}</span>
                        <span className="dsh-app-center-tab-count">{buildSessions.length}</span>
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={sessionTab === 'runtime'}
                        className="dsh-app-center-tab"
                        onClick={() => setSessionTab('runtime')}
                      >
                        <span>{t('sessionsTabRuntime')}</span>
                        <span className="dsh-app-center-tab-count">{runtimeSessions.length}</span>
                      </button>
                    </div>

                    <div className="dsh-app-center-session-body">
                      {activeSessions.length === 0 ? (
                        <div className="dsh-app-center-session-empty">
                          {sessionTab === 'build'
                            ? t('sessionsEmptyBuild')
                            : t('sessionsEmptyRuntime')}
                        </div>
                      ) : (
                        <div className="dsh-app-center-session-list">
                          {activeSessions.map((session) => {
                            const displayTitle =
                              session.title || session.initialPrompt || t('sessionUntitled')
                            const isBuildTab = sessionTab === 'build'

                            if (isBuildTab) {
                              return (
                                <div
                                  key={session.id}
                                  role="button"
                                  tabIndex={0}
                                  className="dsh-app-center-session-row"
                                  onClick={() =>
                                    onOpenBuildSession(
                                      app.id,
                                      app.name,
                                      session.id,
                                      session.initialPrompt ?? session.title,
                                    )
                                  }
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                      e.preventDefault()
                                      onOpenBuildSession(
                                        app.id,
                                        app.name,
                                        session.id,
                                        session.initialPrompt ?? session.title,
                                      )
                                    }
                                  }}
                                >
                                  <span className="dsh-app-center-session-left">
                                    <span
                                      className="dsh-app-center-dot"
                                      data-state={session.running ? 'active' : 'idle'}
                                      aria-hidden="true"
                                    />
                                    <span
                                      className="dsh-app-center-session-title"
                                      title={displayTitle}
                                    >
                                      {displayTitle}
                                    </span>
                                    {session.running && (
                                      <span className="dsh-app-center-pill" data-tone="business">
                                        {t('sessionRunning')}
                                      </span>
                                    )}
                                  </span>

                                  <span className="dsh-app-center-session-right">
                                    <span>
                                      {formatUpdatedAt(session.updatedAt ?? session.createdAt)}
                                    </span>
                                    <span className="dsh-app-center-session-action-pill">
                                      {t('returnToBuildView')}
                                    </span>
                                    <button
                                      type="button"
                                      className="dsh-app-center-icon-button"
                                      aria-label={t('openRawSession')}
                                      title={t('openRawSession')}
                                      onClick={(e) => {
                                        e.stopPropagation()
                                        openSession(session.id)
                                      }}
                                    >
                                      <ExternalLinkIcon size={13} />
                                    </button>
                                  </span>
                                </div>
                              )
                            }

                            return (
                              <button
                                key={session.id}
                                type="button"
                                className="dsh-app-center-session-row"
                                onClick={() => openSession(session.id)}
                              >
                                <span className="dsh-app-center-session-left">
                                  <span
                                    className="dsh-app-center-dot"
                                    data-state={session.running ? 'active' : 'idle'}
                                    aria-hidden="true"
                                  />
                                  <span
                                    className="dsh-app-center-session-title"
                                    title={displayTitle}
                                  >
                                    {displayTitle}
                                  </span>
                                  {session.running && (
                                    <span className="dsh-app-center-pill" data-tone="business">
                                      {t('sessionRunning')}
                                    </span>
                                  )}
                                </span>
                                <span className="dsh-app-center-session-right">
                                  <span>
                                    {formatUpdatedAt(session.updatedAt ?? session.createdAt)}
                                  </span>
                                  <ExternalLinkIcon size={13} />
                                </span>
                              </button>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  </section>
                </div>
              )}

              <EditAppModal
                api={api}
                t={t}
                app={app}
                open={editOpen}
                onClose={() => setEditOpen(false)}
                onSaved={async (updated) => {
                  setNotice({
                    kind: 'status',
                    text: formatText(t, 'editSaveSuccess', { name: updated.name }),
                  })
                  await onAppUpdated(updated)
                  await loadDetail()
                }}
              />

              {/* Confirm Backup & Reset to Official Upstream Dialog */}
              <dialog
                ref={resetDialogRef}
                className="dsh-app-center-dialog"
                aria-modal="true"
                aria-labelledby={resetTitleId}
                onCancel={(event) => {
                  event.preventDefault()
                  if (busyAction !== 'resetUpstream') setResetConfirmOpen(false)
                }}
                onClick={(event) => {
                  if (event.target === event.currentTarget && busyAction !== 'resetUpstream') {
                    setResetConfirmOpen(false)
                  }
                }}
              >
                {pendingUpgrade && (
                  <div className="dsh-app-center-dialog-content">
                    <div className="dsh-app-center-dialog-header">
                      <h2 id={resetTitleId} className="dsh-app-center-dialog-title">
                        {t('detailUpgradeResetUpstream')}
                      </h2>
                      <button
                        type="button"
                        className="dsh-app-center-icon-button"
                        aria-label={t('dialogClose')}
                        title={t('dialogClose')}
                        disabled={busyAction === 'resetUpstream'}
                        onClick={() => setResetConfirmOpen(false)}
                      >
                        <CloseIcon size={16} />
                      </button>
                    </div>
                    <p className="dsh-app-center-dialog-description">
                      {formatText(t, 'detailUpgradeResetConfirm', {
                        toVersion: pendingUpgrade.toVersion,
                      })}
                    </p>
                    <div className="dsh-app-center-dialog-actions">
                      <button
                        type="button"
                        className="dsh-app-center-button dsh-app-center-button-subtle"
                        disabled={busyAction === 'resetUpstream'}
                        onClick={() => setResetConfirmOpen(false)}
                      >
                        {t('cancel')}
                      </button>
                      <button
                        type="button"
                        className="dsh-app-center-button dsh-app-center-button-primary"
                        disabled={busyAction === 'resetUpstream'}
                        onClick={() => void handleResetToUpstream()}
                      >
                        {busyAction === 'resetUpstream' ? <QuietSpinner size={12} /> : <RotateCcwIcon size={12} />}
                        <span>
                          {busyAction === 'resetUpstream'
                            ? t('detailUpgradeResetting')
                            : t('detailUpgradeResetUpstream')}
                        </span>
                      </button>
                    </div>
                  </div>
                )}
              </dialog>

              {/* Confirm Uninstall Dialog */}
              <dialog
                ref={dialogRef}
                className="dsh-app-center-dialog"
                aria-modal="true"
                aria-labelledby={confirmTitleId}
                onCancel={(event) => {
                  event.preventDefault()
                  setConfirmOpen(false)
                }}
                onClick={(event) => {
                  if (event.target === event.currentTarget) setConfirmOpen(false)
                }}
              >
                <div className="dsh-app-center-dialog-content">
                  <div className="dsh-app-center-dialog-header">
                    <h2 id={confirmTitleId} className="dsh-app-center-dialog-title">
                      {formatText(t, 'uninstallConfirmTitle', { name: app.name })}
                    </h2>
                    <button
                      type="button"
                      className="dsh-app-center-icon-button"
                      aria-label={t('dialogClose')}
                      title={t('dialogClose')}
                      onClick={() => setConfirmOpen(false)}
                    >
                      <CloseIcon size={16} />
                    </button>
                  </div>
                  <p className="dsh-app-center-dialog-description">{t('uninstallConfirmBody')}</p>
                  <label className="dsh-app-center-checkbox-row">
                    <input
                      type="checkbox"
                      checked={removeFiles}
                      onChange={(e) => setRemoveFiles(e.target.checked)}
                    />
                    <span>{t('uninstallRemoveFiles')}</span>
                  </label>
                  <div className="dsh-app-center-dialog-actions">
                    <button
                      ref={cancelBtnRef}
                      type="button"
                      className="dsh-app-center-button dsh-app-center-button-subtle"
                      onClick={() => setConfirmOpen(false)}
                    >
                      {t('cancel')}
                    </button>
                    <button
                      type="button"
                      className="dsh-app-center-button dsh-app-center-button-danger-solid"
                      disabled={busyAction === 'delete'}
                      onClick={() => void handleDeleteConfirm()}
                    >
                      {busyAction === 'delete' ? t('deleting') : t('confirmDelete')}
                    </button>
                  </div>
                </div>
              </dialog>
            </>
          ) : null}
        </div>
      </div>
    </div>
  )
}
