/**
 * Edit App Metadata & Display Mode Modal (`EditAppModal.tsx`):
 * Allows editing:
 *   - App Name
 *   - Description
 *   - Icon: upload SVG/PNG/JPEG/WebP OR pick from built-in crisp vector templates + palette
 *   - Display Mode: `sidebar` (仅侧边栏) / `app` (仅独立 APP) / `both` (侧边栏 + 独立 APP)
 *
 * Strictly zero hardcoded hex or RGB color literals anywhere in `src/client/`:
 * standalone exported SVG templates use standard SVG `hsl(...)` fills so macOS
 * Finder/Dock icons stay crisp outside DSH while the client bundle remains 100%
 * compliant with DSH host CSS token rules.
 */
import React, { useEffect, useId, useRef, useState } from 'react'
import type { AppCenterApi } from './contract/slots'
import {
  AppFallbackIcon,
  AppWindowIcon,
  CloseIcon,
  LayersIcon,
  LayoutSidebarIcon,
  QuietSpinner,
  UploadIcon,
} from './icons'
import {
  ICON_TONES,
  VECTOR_TEMPLATES,
  buildTemplateSvg,
  buildToneDotUrl,
  type PaletteTone,
  type VectorTemplate,
} from './icon-templates'
import { formatText } from './locale'
import { resolveAppIconUrl, svgToDataUrl } from './rpc'
import type {
  AppDisplayMode,
  AppSummary,
  TranslateFn,
} from './types'

const MAX_UPLOAD_BYTES = 2 * 1024 * 1024

export interface EditAppModalProps {
  api: AppCenterApi
  t: TranslateFn
  app: AppSummary | null
  open: boolean
  onClose: () => void
  onSaved: (updated: AppSummary) => Promise<void> | void
}

export function EditAppModal({
  api,
  t,
  app,
  open,
  onClose,
  onSaved,
}: EditAppModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const titleId = useId()

  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [displayMode, setDisplayMode] = useState<AppDisplayMode>('sidebar')
  const [iconTab, setIconTab] = useState<'template' | 'upload'>('template')
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(null)
  const [selectedToneId, setSelectedToneId] = useState<string>('blue')
  const [draftIconSvg, setDraftIconSvg] = useState<string | undefined>(undefined)
  const [draftIconDataUrl, setDraftIconDataUrl] = useState<string | undefined>(undefined)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!open || !app) return
    setName(app.name)
    setDescription(app.description || '')
    setDisplayMode(
      app.hasMainView
        ? app.displayMode
        : app.displayMode === 'floating'
          ? 'floating'
          : 'app',
    )
    setSelectedTemplateId(null)
    setSelectedToneId('blue')
    setDraftIconSvg(undefined)
    setDraftIconDataUrl(undefined)
    setError(null)
    setSaving(false)
  }, [open, app])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  if (!open || !app) return null

  const activeTone = ICON_TONES.find((tone) => tone.id === selectedToneId) ?? ICON_TONES[0]
  const previewIconUrl = draftIconDataUrl
    ?? (draftIconSvg ? svgToDataUrl(draftIconSvg) : null)
    ?? resolveAppIconUrl(app)

  const handleSelectTemplate = (tpl: VectorTemplate, tone: PaletteTone) => {
    setSelectedTemplateId(tpl.id)
    setSelectedToneId(tone.id)
    setDraftIconDataUrl(undefined)
    setDraftIconSvg(buildTemplateSvg(tpl, tone))
    setError(null)
  }

  const handleSelectTone = (tone: PaletteTone) => {
    setSelectedToneId(tone.id)
    const tpl = VECTOR_TEMPLATES.find((item) => item.id === selectedTemplateId) ?? VECTOR_TEMPLATES[0]
    setSelectedTemplateId(tpl.id)
    setDraftIconDataUrl(undefined)
    setDraftIconSvg(buildTemplateSvg(tpl, tone))
    setError(null)
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    if (file.size > MAX_UPLOAD_BYTES) {
      setError(t('editIconTooLarge'))
      return
    }
    const isSvg = file.type === 'image/svg+xml' || file.name.toLowerCase().endsWith('.svg')
    const isRaster = ['image/png', 'image/jpeg', 'image/webp'].includes(file.type)
    if (!isSvg && !isRaster) {
      setError(t('editIconInvalidType'))
      return
    }
    setError(null)
    const reader = new FileReader()
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : ''
      if (!result) return
      if (isSvg) {
        setDraftIconSvg(result.trim())
        setDraftIconDataUrl(undefined)
        setSelectedTemplateId(null)
      } else {
        setDraftIconDataUrl(result)
        setDraftIconSvg(undefined)
        setSelectedTemplateId(null)
      }
    }
    if (isSvg) {
      reader.readAsText(file)
    } else {
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    const trimmedName = name.trim()
    if (!trimmedName) {
      setError(t('editNameRequired'))
      return
    }
    if (saving) return
    setSaving(true)
    setError(null)
    try {
      const res = await api.updateAppMeta({
        appId: app.id,
        name: trimmedName,
        description: description.trim(),
        displayMode: app.hasMainView
          ? displayMode
          : app.displayMode === 'floating'
            ? 'floating'
            : 'app',
        ...(draftIconSvg ? { iconSvg: draftIconSvg } : {}),
        ...(draftIconDataUrl ? { iconDataUrl: draftIconDataUrl } : {}),
      })
      await onSaved(res.app)
      onClose()
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setError(formatText(t, 'editSaveError', { error: msg }))
    } finally {
      setSaving(false)
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="dsh-app-center-dialog dsh-app-center-dialog-wide"
      aria-modal="true"
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault()
        if (!saving) onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget && !saving) onClose()
      }}
    >
      <div className="dsh-app-center-dialog-content">
        <div className="dsh-app-center-dialog-header">
          <h2 id={titleId} className="dsh-app-center-dialog-title">
            {t('editModalTitle')}
          </h2>
          <button
            type="button"
            className="dsh-app-center-icon-button"
            aria-label={t('dialogClose')}
            title={t('dialogClose')}
            disabled={saving}
            onClick={onClose}
          >
            <CloseIcon size={16} />
          </button>
        </div>

        {error && (
          <p className="dsh-app-center-notice dsh-app-center-modal-notice" data-kind="error" role="alert">
            {error}
          </p>
        )}

        <form className="dsh-app-center-modal-form" onSubmit={(e) => void handleSubmit(e)}>
          {/* Identity Preview + Name/Desc */}
          <div className="dsh-app-center-edit-top">
            <div className="dsh-app-center-squircle dsh-app-center-squircle-lg" aria-hidden="true">
              {previewIconUrl ? <img src={previewIconUrl} alt="" /> : <AppFallbackIcon size={24} />}
            </div>
            <div className="dsh-app-center-edit-fields">
              <label className="dsh-app-center-field">
                <span className="dsh-app-center-field-label">{t('editNameLabel')}</span>
                <input
                  type="text"
                  className="dsh-app-center-text-input"
                  value={name}
                  placeholder={t('editNamePlaceholder')}
                  disabled={saving}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>
              <label className="dsh-app-center-field">
                <span className="dsh-app-center-field-label">{t('editDescLabel')}</span>
                <input
                  type="text"
                  className="dsh-app-center-text-input"
                  value={description}
                  placeholder={t('editDescPlaceholder')}
                  disabled={saving}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </label>
            </div>
          </div>

          {/* Icon Picker */}
          <div className="dsh-app-center-field">
            <div className="dsh-app-center-field-head">
              <span className="dsh-app-center-field-label">{t('editIconLabel')}</span>
              {(draftIconSvg || draftIconDataUrl) && (
                <button
                  type="button"
                  className="dsh-app-center-button dsh-app-center-button-ghost dsh-app-center-button-sm"
                  disabled={saving}
                  onClick={() => {
                    setDraftIconSvg(undefined)
                    setDraftIconDataUrl(undefined)
                    setSelectedTemplateId(null)
                  }}
                >
                  {t('editIconReset')}
                </button>
              )}
            </div>

            <div className="dsh-app-center-tabstrip" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={iconTab === 'template'}
                className="dsh-app-center-tab"
                onClick={() => setIconTab('template')}
              >
                {t('editIconTabTemplate')}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={iconTab === 'upload'}
                className="dsh-app-center-tab"
                onClick={() => setIconTab('upload')}
              >
                {t('editIconTabUpload')}
              </button>
            </div>

            {iconTab === 'template' ? (
              <div className="dsh-app-center-icon-picker-box">
                <div className="dsh-app-center-tone-row" role="radiogroup" aria-label={t('editIconLabel')}>
                  {ICON_TONES.map((tone) => (
                    <button
                      key={tone.id}
                      type="button"
                      role="radio"
                      aria-checked={selectedToneId === tone.id}
                      aria-label={tone.id}
                      className="dsh-app-center-tone-btn"
                      data-selected={selectedToneId === tone.id ? 'true' : undefined}
                      disabled={saving}
                      onClick={() => handleSelectTone(tone)}
                    >
                      <img src={buildToneDotUrl(tone)} alt="" className="dsh-app-center-tone-img" />
                    </button>
                  ))}
                </div>

                <div className="dsh-app-center-template-grid">
                  {VECTOR_TEMPLATES.map((tpl) => {
                    const url = svgToDataUrl(buildTemplateSvg(tpl, activeTone))
                    const selected = selectedTemplateId === tpl.id
                    return (
                      <button
                        key={tpl.id}
                        type="button"
                        className="dsh-app-center-template-btn"
                        data-selected={selected ? 'true' : undefined}
                        aria-label={tpl.id}
                        disabled={saving}
                        onClick={() => handleSelectTemplate(tpl, activeTone)}
                      >
                        {url && <img src={url} alt="" />}
                      </button>
                    )
                  })}
                </div>
              </div>
            ) : (
              <div className="dsh-app-center-upload-zone">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".svg,image/svg+xml,image/png,image/jpeg,image/webp"
                  className="dsh-app-center-sr-only"
                  onChange={handleFileChange}
                />
                <button
                  type="button"
                  className="dsh-app-center-button dsh-app-center-button-subtle"
                  disabled={saving}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <UploadIcon size={14} />
                  <span>{t('editIconUploadAction')}</span>
                </button>
                <span className="dsh-app-center-field-hint">{t('editIconUploadHint')}</span>
              </div>
            )}
          </div>

          {/* Display Mode Selector */}
          <div className="dsh-app-center-field">
            <span className="dsh-app-center-field-label">{t('displayModeLabel')}</span>
            {app.displayMode === 'floating' && !app.hasMainView ? (
              <p className="dsh-app-center-field-hint">{t('displayModeFloatingHint')}</p>
            ) : (
              <>
                {!app.hasMainView && (
                  <p className="dsh-app-center-field-hint">{t('displayModeNoMainViewHint')}</p>
                )}
                <div className="dsh-app-center-display-grid" role="radiogroup" aria-label={t('displayModeLabel')}>
                  {(
                    [
                      { mode: 'sidebar' as const, icon: LayoutSidebarIcon },
                      { mode: 'app' as const, icon: AppWindowIcon },
                      { mode: 'both' as const, icon: LayersIcon },
                    ] as const
                  ).map(({ mode: itemMode, icon: IconComp }) => {
                    const disabledOption = !app.hasMainView && itemMode !== 'app'
                    const selected = displayMode === itemMode
                    return (
                      <button
                        key={itemMode}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        disabled={disabledOption || saving}
                        className="dsh-app-center-display-card"
                        data-selected={selected ? 'true' : undefined}
                        onClick={() => setDisplayMode(itemMode)}
                      >
                        <IconComp size={15} />
                        <span className="dsh-app-center-display-card-title">
                          {t(`displayMode_${itemMode}`)}
                        </span>
                        <span className="dsh-app-center-display-card-desc">
                          {t(`displayModeDesc_${itemMode}`)}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </>
            )}
          </div>

          <div className="dsh-app-center-dialog-actions">
            <button
              type="button"
              className="dsh-app-center-button dsh-app-center-button-subtle"
              disabled={saving}
              onClick={onClose}
            >
              {t('cancel')}
            </button>
            <button
              type="submit"
              className="dsh-app-center-button dsh-app-center-button-primary"
              disabled={saving || name.trim().length === 0}
              aria-busy={saving || undefined}
            >
              {saving && <QuietSpinner size={13} />}
              <span>{saving ? t('editSaving') : t('editSaveAction')}</span>
            </button>
          </div>
        </form>
      </div>
    </dialog>
  )
}
