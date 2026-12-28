/**
 * Reusable Declarative App Settings Form (`AppSettingsForm.tsx`):
 * Renders `AppSettingField[]` (`boolean`, `select`, `text`/`secret`, `number`, `path`)
 * grouped cleanly by `group`, saving immediately via `api.updateAppSettings({ appId, values })`.
 * If `settingsEntry` is declared, also embeds the custom `settings.html` iframe below.
 *
 * Shared cleanly between:
 * - `AppDetail.tsx` (`应用设置` tab)
 * - Native DSH Plugin Settings (`plugins.bundle.config` via `AppBundleConfigEntry`)
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { AppCenterApi } from './contract/slots'
import { CloseIcon, FolderIcon, QuietSpinner } from './icons'
import { formatText } from './locale'
import { UiInput, UiNumberInput, UiSelect, UiSwitch } from './UiControls'
import type { AppSettingField, TranslateFn } from './types'

export interface AppSettingsFormProps {
  api: AppCenterApi
  appId: string
  schema?: readonly AppSettingField[]
  settingsEntry?: string
  embedUrl?: string
  t: TranslateFn
  onNotify?: (kind: 'status' | 'error', text: string) => void
  compact?: boolean
}

function buildSettingsEntryUrl(embedUrl?: string, settingsEntry?: string): string | null {
  if (!embedUrl || !settingsEntry) return null
  const cleaned = settingsEntry.trim().replace(/^\/+/, '').replace(/^ui\//, '')
  if (!cleaned) return null
  try {
    const parsed = new URL(embedUrl)
    const uiIdx = parsed.pathname.indexOf('/ui/')
    if (uiIdx >= 0) {
      parsed.pathname = `${parsed.pathname.slice(0, uiIdx + 4)}${cleaned}`
      return parsed.toString()
    }
    const baseDir = parsed.pathname.replace(/[^/]*$/, '')
    parsed.pathname = `${baseDir}${cleaned}`
    return parsed.toString()
  } catch {
    return null
  }
}

function buildInitialValues(
  schema: readonly AppSettingField[],
  values?: Record<string, unknown>,
): Record<string, unknown> {
  const next: Record<string, unknown> = {}
  for (const field of schema) {
    if (values && Object.prototype.hasOwnProperty.call(values, field.key) && values[field.key] !== undefined) {
      next[field.key] = values[field.key]
    } else if (field.default !== undefined) {
      next[field.key] = field.default
    } else if (field.type === 'boolean') {
      next[field.key] = false
    } else if (field.type === 'number') {
      next[field.key] = field.min ?? 0
    } else {
      next[field.key] = ''
    }
  }
  return next
}

export function AppSettingsForm({
  api,
  appId,
  schema: initialSchema,
  settingsEntry: initialSettingsEntry,
  embedUrl,
  t,
  onNotify,
  compact = false,
}: AppSettingsFormProps) {
  const [schema, setSchema] = useState<AppSettingField[]>(() =>
    Array.isArray(initialSchema) ? [...initialSchema] : [],
  )
  const [settingsEntry, setSettingsEntry] = useState<string | undefined>(initialSettingsEntry)
  const [values, setValues] = useState<Record<string, unknown>>(() =>
    buildInitialValues(initialSchema ?? []),
  )
  const [loading, setLoading] = useState(true)
  const [savingKey, setSavingKey] = useState<string | null>(null)
  const [pickingKey, setPickingKey] = useState<string | null>(null)
  const [inlineError, setInlineError] = useState<string | null>(null)

  const latestValuesRef = useRef<Record<string, unknown>>(values)
  latestValuesRef.current = values

  const loadSettings = useCallback(async () => {
    setLoading(true)
    setInlineError(null)
    try {
      const res = await api.getAppSettings(appId)
      const nextSchema =
        Array.isArray(res.schema) && res.schema.length > 0
          ? res.schema
          : Array.isArray(initialSchema)
            ? [...initialSchema]
            : []
      setSchema(nextSchema)
      setSettingsEntry(res.settingsEntry ?? initialSettingsEntry)
      setValues(buildInitialValues(nextSchema, res.values))
    } catch {
      const fallbackSchema = Array.isArray(initialSchema) ? [...initialSchema] : []
      setSchema(fallbackSchema)
      setSettingsEntry(initialSettingsEntry)
      setValues(buildInitialValues(fallbackSchema))
    } finally {
      setLoading(false)
    }
  }, [api, appId, initialSchema, initialSettingsEntry])

  useEffect(() => {
    void loadSettings()
  }, [loadSettings])

  const commitFieldValue = useCallback(
    async (key: string, nextValue: unknown) => {
      const prevValues = latestValuesRef.current
      const optimistic = { ...prevValues, [key]: nextValue }
      setValues(optimistic)
      latestValuesRef.current = optimistic
      setSavingKey(key)
      setInlineError(null)
      try {
        const res = await api.updateAppSettings({
          appId,
          values: { [key]: nextValue },
        })
        if (res && res.values && typeof res.values === 'object') {
          const merged = { ...optimistic, ...res.values }
          setValues(merged)
          latestValuesRef.current = merged
        }
        onNotify?.('status', t('appSettingsSaved'))
      } catch (err) {
        setValues(prevValues)
        latestValuesRef.current = prevValues
        const msg = err instanceof Error ? err.message : String(err)
        const formatted = formatText(t, 'appSettingsSaveError', { error: msg })
        setInlineError(formatted)
        onNotify?.('error', formatted)
      } finally {
        setSavingKey((cur) => (cur === key ? null : cur))
      }
    },
    [api, appId, onNotify, t],
  )

  const handlePickPath = async (field: AppSettingField) => {
    if (pickingKey !== null) return
    setPickingKey(field.key)
    try {
      const kind = field.pathKind === 'file' ? 'file' : 'directory'
      const res = await api.pickLocalInstallPath(kind)
      if (res?.path) {
        await commitFieldValue(field.key, res.path)
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      const formatted = formatText(t, 'appSettingsSaveError', { error: msg })
      setInlineError(formatted)
      onNotify?.('error', formatted)
    } finally {
      setPickingKey(null)
    }
  }

  const groupedFields = useMemo(() => {
    const groups: Array<{ name: string; fields: AppSettingField[] }> = []
    const indexByName = new Map<string, number>()
    for (const field of schema) {
      const groupName = (field.group && field.group.trim()) || t('appSettingsGroupGeneral')
      const idx = indexByName.get(groupName)
      if (idx === undefined) {
        indexByName.set(groupName, groups.length)
        groups.push({ name: groupName, fields: [field] })
      } else {
        groups[idx].fields.push(field)
      }
    }
    return groups
  }, [schema, t])

  const customIframeUrl = useMemo(
    () => buildSettingsEntryUrl(embedUrl, settingsEntry),
    [embedUrl, settingsEntry],
  )

  if (loading && schema.length === 0 && !customIframeUrl) {
    return (
      <div className="dsh-app-center-settings-form-loading">
        <QuietSpinner size={14} />
        <span>{t('appSettingsLoading')}</span>
      </div>
    )
  }

  if (schema.length === 0 && !customIframeUrl) {
    return (
      <div className="dsh-app-center-settings-form-empty">
        {t('appSettingsEmpty')}
      </div>
    )
  }

  return (
    <div
      className={
        compact
          ? 'dsh-app-center-settings-form dsh-app-center-settings-form-compact'
          : 'dsh-app-center-settings-form'
      }
    >
      {inlineError && (
        <p className="dsh-app-center-notice" data-kind="error" role="alert">
          {inlineError}
        </p>
      )}

      {groupedFields.map((group) => (
        <div key={group.name} className="dsh-app-center-settings-form-group">
          {groupedFields.length > 1 && (
            <h3 className="dsh-app-center-settings-form-group-title">{group.name}</h3>
          )}

          <div className="dsh-app-center-settings-card">
            {group.fields.map((field) => {
              const rawValue = values[field.key]
              const isSaving = savingKey === field.key

              if (field.type === 'boolean') {
                const checked = Boolean(rawValue)
                return (
                  <div key={field.key} className="dsh-app-center-settings-row">
                    <div className="dsh-app-center-settings-row-info">
                      <div className="dsh-app-center-settings-row-title">{field.label}</div>
                      {field.description && (
                        <div className="dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap">
                          {field.description}
                        </div>
                      )}
                    </div>
                    <UiSwitch
                      checked={checked}
                      disabled={isSaving}
                      ariaLabel={field.label}
                      onChange={(next) => void commitFieldValue(field.key, next)}
                    />
                  </div>
                )
              }

              if (field.type === 'select') {
                const strVal = typeof rawValue === 'string' ? rawValue : String(rawValue ?? '')
                const options = Array.isArray(field.options) ? field.options : []
                return (
                  <div key={field.key} className="dsh-app-center-settings-row">
                    <div className="dsh-app-center-settings-row-info">
                      <div className="dsh-app-center-settings-row-title">{field.label}</div>
                      {field.description && (
                        <div className="dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap">
                          {field.description}
                        </div>
                      )}
                    </div>
                    <UiSelect
                      className="dsh-app-center-settings-control-select"
                      ariaLabel={field.label}
                      value={strVal}
                      align="right"
                      disabled={isSaving}
                      options={options.map((opt) => ({
                        value: opt.value,
                        label: opt.label,
                        description: opt.description,
                      }))}
                      onChange={(nextVal) => void commitFieldValue(field.key, nextVal)}
                    />
                  </div>
                )
              }

              if (field.type === 'number') {
                const numStr =
                  typeof rawValue === 'number' && Number.isFinite(rawValue)
                    ? String(rawValue)
                    : typeof rawValue === 'string'
                      ? rawValue
                      : ''
                return (
                  <div key={field.key} className="dsh-app-center-settings-row">
                    <div className="dsh-app-center-settings-row-info">
                      <div className="dsh-app-center-settings-row-title">{field.label}</div>
                      {field.description && (
                        <div className="dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap">
                          {field.description}
                        </div>
                      )}
                    </div>
                    <UiNumberInput
                      aria-label={field.label}
                      value={numStr}
                      min={field.min}
                      max={field.max}
                      step={field.step ?? 1}
                      disabled={isSaving}
                      onChange={(e) => {
                        const nextStr = e.target.value
                        setValues((prev) => ({ ...prev, [field.key]: nextStr }))
                      }}
                      onBlur={(e) => {
                        const parsed = Number(e.target.value)
                        if (!Number.isFinite(parsed)) return
                        let clamped = parsed
                        if (typeof field.min === 'number') clamped = Math.max(field.min, clamped)
                        if (typeof field.max === 'number') clamped = Math.min(field.max, clamped)
                        void commitFieldValue(field.key, clamped)
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.currentTarget.blur()
                        }
                      }}
                    />
                  </div>
                )
              }

              if (field.type === 'path') {
                const pathVal = typeof rawValue === 'string' ? rawValue : ''
                return (
                  <div key={field.key} className="dsh-app-center-settings-row dsh-app-center-settings-row-stack">
                    <div className="dsh-app-center-settings-row-info">
                      <div className="dsh-app-center-settings-row-title">{field.label}</div>
                      {field.description && (
                        <div className="dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap">
                          {field.description}
                        </div>
                      )}
                    </div>
                    <div className="dsh-app-center-settings-path-row">
                      <UiInput
                        type="text"
                        mono={true}
                        aria-label={field.label}
                        value={pathVal}
                        placeholder={field.placeholder || t('appSettingsPathPlaceholder')}
                        disabled={isSaving}
                        onChange={(e) => {
                          const nextStr = e.target.value
                          setValues((prev) => ({ ...prev, [field.key]: nextStr }))
                        }}
                        onBlur={(e) => {
                          void commitFieldValue(field.key, e.target.value.trim())
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') e.currentTarget.blur()
                        }}
                      />
                      {pathVal.length > 0 && (
                        <button
                          type="button"
                          className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm dsh-app-center-button-icon"
                          aria-label={t('appSettingsClearPath')}
                          title={t('appSettingsClearPath')}
                          disabled={isSaving}
                          onClick={() => void commitFieldValue(field.key, '')}
                        >
                          <CloseIcon size={12} />
                        </button>
                      )}
                      <button
                        type="button"
                        className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                        disabled={isSaving || pickingKey === field.key}
                        onClick={() => void handlePickPath(field)}
                      >
                        {pickingKey === field.key ? <QuietSpinner size={12} /> : <FolderIcon size={12} />}
                        <span>{t('appSettingsBrowsePath')}</span>
                      </button>
                    </div>
                  </div>
                )
              }

              // Default: 'text' (or secret password text)
              const textVal = typeof rawValue === 'string' ? rawValue : String(rawValue ?? '')
              return (
                <div key={field.key} className="dsh-app-center-settings-row dsh-app-center-settings-row-stack">
                  <div className="dsh-app-center-settings-row-info">
                    <div className="dsh-app-center-settings-row-title">{field.label}</div>
                    {field.description && (
                      <div className="dsh-app-center-settings-row-desc dsh-app-center-settings-row-desc-wrap">
                        {field.description}
                      </div>
                    )}
                  </div>
                  <UiInput
                    type={field.secret ? 'password' : 'text'}
                    aria-label={field.label}
                    value={textVal}
                    placeholder={
                      field.placeholder || (field.secret ? t('appSettingsSecretPlaceholder') : '')
                    }
                    disabled={isSaving}
                    onChange={(e) => {
                      const nextStr = e.target.value
                      setValues((prev) => ({ ...prev, [field.key]: nextStr }))
                    }}
                    onBlur={(e) => {
                      void commitFieldValue(field.key, e.target.value)
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') e.currentTarget.blur()
                    }}
                  />
                </div>
              )
            })}
          </div>
        </div>
      ))}

      {/* Optional Custom Embedded Settings HTML (`settingsEntry`) */}
      {customIframeUrl && (
        <div className="dsh-app-center-settings-form-group">
          <h3 className="dsh-app-center-settings-form-group-title">
            {t('appSettingsCustomSectionTitle')}
          </h3>
          <div className="dsh-app-center-settings-custom-frame-wrap">
            <iframe
              className="dsh-app-center-settings-custom-frame"
              src={customIframeUrl}
              title={t('appSettingsCustomSectionTitle')}
              sandbox="allow-scripts allow-same-origin allow-forms"
            />
          </div>
        </div>
      )}
    </div>
  )
}
