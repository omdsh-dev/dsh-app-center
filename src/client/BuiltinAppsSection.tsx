/**
 * Built-in Recommended Apps Section (`BuiltinAppsSection.tsx`):
 * Apple / Linear / Craft editorial 2-column showcase of flagship built-in apps
 * (Knowledge Studio & Paper Reader), shown cleanly on both empty & populated Home.
 *
 * Visual restraint per `/uiux-design`:
 * - Calm recessed miniature preview stage (`124px`) with crisp neutral craft
 * - Zero bullet+chip double clutter: concise 2-line description + max 3 subtle highlight chips
 * - Single focal action per card (borderless mode select + soft-tonal or primary install/open CTA)
 */
import React, { useState } from 'react'
import {
  AppFallbackIcon,
  CheckIcon,
  DownloadIcon,
  PlayIcon,
  QuietSpinner,
  RefreshIcon,
} from './icons'
import { formatText } from './locale'
import { resolveAppIconUrl } from './rpc'
import type {
  AppDisplayMode,
  AppSummary,
  BuiltinAppCatalogItem,
  TranslateFn,
} from './types'

export interface BuiltinAppsSectionProps {
  t: TranslateFn
  builtins: readonly BuiltinAppCatalogItem[]
  installedApps: readonly AppSummary[]
  busyId: string | null
  onInstall: (builtin: BuiltinAppCatalogItem, displayMode: AppDisplayMode, overwrite?: boolean) => Promise<void>
  onOpenApp: (app: AppSummary) => void
}

function BuiltinMiniPreview({ builtin, t }: { builtin: BuiltinAppCatalogItem; t: TranslateFn }) {
  const idLower = builtin.id.toLowerCase()

  if (idLower.includes('knowledge') || idLower.includes('doc')) {
    return (
      <div className="dsh-app-center-mini-stage dsh-app-center-mini-stage-builtin" aria-hidden="true">
        <div className="dsh-app-center-mini-builtin-doc">
          <div className="dsh-app-center-mini-builtin-doc-side">
            <span className="dsh-app-center-mini-skel" style={{ width: '72%' }} />
            <span className="dsh-app-center-mini-builtin-nav-active" />
            <span className="dsh-app-center-mini-skel" style={{ width: '58%' }} />
            <span className="dsh-app-center-mini-skel" style={{ width: '68%' }} />
          </div>
          <div className="dsh-app-center-mini-builtin-doc-main">
            <div className="dsh-app-center-mini-builtin-bar">
              <span className="dsh-app-center-mini-title">{t('builtinPreviewKnowledgeBadge')}</span>
              <span className="dsh-app-center-mini-kbd">{t('builtinPreviewKnowledgeExport')}</span>
            </div>
            <span className="dsh-app-center-mini-skel" style={{ width: '90%' }} />
            <span className="dsh-app-center-mini-skel" style={{ width: '76%' }} />
            <span className="dsh-app-center-mini-skel" style={{ width: '52%' }} />
          </div>
        </div>
      </div>
    )
  }

  if (idLower.includes('paper') || idLower.includes('pdf') || idLower.includes('reader')) {
    return (
      <div className="dsh-app-center-mini-stage dsh-app-center-mini-stage-builtin" aria-hidden="true">
        <div className="dsh-app-center-mini-builtin-paper">
          <div className="dsh-app-center-mini-builtin-paper-page">
            <div className="dsh-app-center-mini-builtin-bar">
              <span className="dsh-app-center-mini-title">{t('builtinPreviewPaperBadge')}</span>
              <span className="dsh-app-center-mini-play">{t('builtinPreviewPaperAsk')}</span>
            </div>
            <div className="dsh-app-center-mini-builtin-cols">
              <div className="dsh-app-center-mini-builtin-col">
                <span className="dsh-app-center-mini-skel" style={{ width: '92%' }} />
                <span className="dsh-app-center-mini-builtin-hl" />
                <span className="dsh-app-center-mini-skel" style={{ width: '74%' }} />
              </div>
              <div className="dsh-app-center-mini-builtin-col">
                <span className="dsh-app-center-mini-skel" style={{ width: '82%' }} />
                <span className="dsh-app-center-mini-skel" style={{ width: '88%' }} />
                <span className="dsh-app-center-mini-skel" style={{ width: '60%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="dsh-app-center-mini-stage dsh-app-center-mini-stage-builtin" aria-hidden="true">
      <div className="dsh-app-center-mini-window">
        <div className="dsh-app-center-mini-winbar">
          <span className="dsh-app-center-mini-traffic" />
          <span className="dsh-app-center-mini-traffic" />
          <span className="dsh-app-center-mini-traffic" />
        </div>
        <div className="dsh-app-center-mini-winbody">
          <span className="dsh-app-center-mini-skel" style={{ width: '68%' }} />
          <span className="dsh-app-center-mini-skel" style={{ width: '84%' }} />
        </div>
      </div>
    </div>
  )
}

export function BuiltinAppsSection({
  t,
  builtins,
  installedApps,
  busyId,
  onInstall,
  onOpenApp,
}: BuiltinAppsSectionProps) {
  const [modeById, setModeById] = useState<Record<string, AppDisplayMode>>({})

  if (!builtins || builtins.length === 0) return null

  return (
    <section className="dsh-app-center-builtin-section" aria-label={t('builtinSectionHeading')}>
      <div className="dsh-app-center-section-head">
        <div>
          <h2 className="dsh-app-center-section-title">{t('builtinSectionHeading')}</h2>
          <p className="dsh-app-center-section-sub">{t('builtinSectionSubtitle')}</p>
        </div>
      </div>

      <div className="dsh-app-center-builtin-grid">
        {builtins.map((item) => {
          const iconUrl = resolveAppIconUrl(item)
          const selectedMode: AppDisplayMode =
            modeById[item.id] ?? (item.hasMainView ? item.suggestedDisplayMode || 'sidebar' : 'app')
          const matchedApp = item.installedAppId
            ? installedApps.find((a) => a.id === item.installedAppId)
            : installedApps.find((a) => a.id === item.id || a.source?.builtinId === item.id)
          const isBusy = busyId === item.id
          const tags = Array.isArray(item.highlights) ? item.highlights.slice(0, 3) : []

          return (
            <article key={item.id} className="dsh-app-center-builtin-card">
              <BuiltinMiniPreview builtin={item} t={t} />

              <div className="dsh-app-center-builtin-body">
                <div className="dsh-app-center-app-card-top">
                  <div className="dsh-app-center-squircle dsh-app-center-squircle-sm" aria-hidden="true">
                    {iconUrl ? <img src={iconUrl} alt="" /> : <AppFallbackIcon size={18} />}
                  </div>
                  <div className="dsh-app-center-app-info">
                    <div className="dsh-app-center-app-name-row">
                      <h3 className="dsh-app-center-app-name" title={item.name}>
                        {item.name}
                      </h3>
                      {item.installed && item.hasUpdate && (
                        <span className="dsh-app-center-pill" data-tone="business">
                          {t('builtinUpdateBadge')}
                        </span>
                      )}
                    </div>
                    <div className="dsh-app-center-form-meta dsh-app-center-num">
                      {item.category ? `${item.category} · v${item.version}` : `v${item.version}`}
                    </div>
                  </div>
                </div>

                <p className="dsh-app-center-app-desc">{item.description}</p>

                {tags.length > 0 && (
                  <div className="dsh-app-center-chip-row">
                    {tags.map((hl) => (
                      <span key={hl} className="dsh-app-center-chip">
                        {hl}
                      </span>
                    ))}
                  </div>
                )}

                <div className="dsh-app-center-builtin-foot">
                  {!item.installed ? (
                    <>
                      {item.hasMainView ? (
                        <select
                          className="dsh-app-center-compact-select"
                          aria-label={t('displayModeLabel')}
                          value={selectedMode}
                          disabled={isBusy}
                          onChange={(e) =>
                            setModeById((prev) => ({
                              ...prev,
                              [item.id]: e.target.value as AppDisplayMode,
                            }))
                          }
                        >
                          <option value="sidebar">{t('displayMode_sidebar')}</option>
                          <option value="app">{t('displayMode_app')}</option>
                          <option value="both">{t('displayMode_both')}</option>
                        </select>
                      ) : (
                        <span className="dsh-app-center-form-meta">
                          {t('displayModeShort_app')}
                        </span>
                      )}
                      <button
                        type="button"
                        className="dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm"
                        disabled={isBusy}
                        aria-busy={isBusy || undefined}
                        onClick={() => void onInstall(item, selectedMode, false)}
                      >
                        {isBusy ? <QuietSpinner size={12} /> : <DownloadIcon size={12} />}
                        <span>{isBusy ? t('builtinInstalling') : t('builtinInstallNow')}</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <span className="dsh-app-center-status-inline" data-tone="success">
                        <CheckIcon size={12} />
                        <span>{t('builtinInstalledBadge')}</span>
                      </span>
                      <div className="dsh-app-center-app-foot-actions">
                        {item.hasUpdate && (
                          <button
                            type="button"
                            className="dsh-app-center-button dsh-app-center-button-primary dsh-app-center-button-sm"
                            disabled={isBusy}
                            aria-busy={isBusy || undefined}
                            onClick={() =>
                              void onInstall(
                                item,
                                matchedApp?.displayMode ?? selectedMode,
                                true,
                              )
                            }
                          >
                            {isBusy ? <QuietSpinner size={12} /> : <RefreshIcon size={12} />}
                            <span>
                              {isBusy
                                ? t('builtinUpdating')
                                : formatText(t, 'builtinUpdateNow', { version: item.version })}
                            </span>
                          </button>
                        )}
                        {matchedApp && (
                          <button
                            type="button"
                            className="dsh-app-center-button dsh-app-center-button-subtle dsh-app-center-button-sm"
                            disabled={isBusy}
                            onClick={() => onOpenApp(matchedApp)}
                          >
                            <PlayIcon size={11} />
                            <span>{t('openApp')}</span>
                          </button>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
