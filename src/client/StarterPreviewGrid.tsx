/**
 * Version B Tactile Miniature macOS Desktop Preview Cards (`StarterPreviewGrid.tsx`).
 * Reused in BOTH Empty Home (`apps.length === 0`) and CreateStudio Stage 1.
 * Clean shadow-ring cards over soft `--ui-bg-subtle` backdrops with crisp
 * macOS desktop mini-artworks and right-aligned form-factor metadata.
 */
import React from 'react'
import type { TranslateFn } from './types'

type StarterPreviewKind = 'floating' | 'menubar' | 'window' | 'utility'

interface StarterCardSpec {
  id: string
  kind: StarterPreviewKind
  nameKey: string
  formKey: string
  descKey: string
  promptKey: string
}

const STARTERS: readonly StarterCardSpec[] = [
  {
    id: 'voice-buddy',
    kind: 'floating',
    nameKey: 'starterVoiceName',
    formKey: 'starterVoiceForm',
    descKey: 'starterVoiceDesc',
    promptKey: 'starterVoicePrompt',
  },
  {
    id: 'morning-brief',
    kind: 'menubar',
    nameKey: 'starterMorningName',
    formKey: 'starterMorningForm',
    descKey: 'starterMorningDesc',
    promptKey: 'starterMorningPrompt',
  },
  {
    id: 'desk-tidy',
    kind: 'window',
    nameKey: 'starterTidyName',
    formKey: 'starterTidyForm',
    descKey: 'starterTidyDesc',
    promptKey: 'starterTidyPrompt',
  },
  {
    id: 'pure-pomo',
    kind: 'utility',
    nameKey: 'starterPomoName',
    formKey: 'starterPomoForm',
    descKey: 'starterPomoDesc',
    promptKey: 'starterPomoPrompt',
  },
]

function MiniaturePreview({ kind, t }: { kind: StarterPreviewKind; t: TranslateFn }) {
  if (kind === 'floating') {
    return (
      <div className="dsh-app-center-mini-stage" aria-hidden="true">
        <div className="dsh-app-center-mini-float">
          <div className="dsh-app-center-mini-float-head">
            <span className="dsh-app-center-mini-title">{t('starterVoiceName')}</span>
            <span className="dsh-app-center-mini-kbd">⌥ Space</span>
          </div>
          <div className="dsh-app-center-mini-float-row">
            <span className="dsh-app-center-mini-dot" data-tone="accent" />
            <span className="dsh-app-center-mini-wave">
              <span style={{ height: '6px', opacity: 0.5 }} />
              <span style={{ height: '13px' }} />
              <span style={{ height: '8px', opacity: 0.78 }} />
              <span style={{ height: '11px' }} />
              <span style={{ height: '5px', opacity: 0.5 }} />
            </span>
            <span className="dsh-app-center-mini-muted">{t('starterVoicePreviewHint')}</span>
          </div>
        </div>
      </div>
    )
  }

  if (kind === 'menubar') {
    return (
      <div className="dsh-app-center-mini-stage dsh-app-center-mini-stage-menubar" aria-hidden="true">
        <div className="dsh-app-center-mini-menubar">
          <span className="dsh-app-center-mini-tray-mark" />
          <span className="dsh-app-center-num">09:00</span>
        </div>
        <div className="dsh-app-center-mini-popover-wrap">
          <div className="dsh-app-center-mini-popover">
            <div className="dsh-app-center-mini-popover-head">
              <span className="dsh-app-center-mini-title">{t('starterMorningPreviewTitle')}</span>
              <span className="dsh-app-center-mini-play">{t('starterMorningPreviewPlay')}</span>
            </div>
            <div className="dsh-app-center-mini-skel" style={{ width: '84%' }} />
            <div className="dsh-app-center-mini-skel" style={{ width: '62%' }} />
          </div>
        </div>
      </div>
    )
  }

  if (kind === 'window') {
    return (
      <div className="dsh-app-center-mini-stage" aria-hidden="true">
        <div className="dsh-app-center-mini-window">
          <div className="dsh-app-center-mini-winbar">
            <span className="dsh-app-center-mini-traffic" />
            <span className="dsh-app-center-mini-traffic" />
            <span className="dsh-app-center-mini-traffic" />
            <span className="dsh-app-center-mini-winmeta dsh-app-center-num">
              {t('starterTidyPreviewStatus')}
            </span>
          </div>
          <div className="dsh-app-center-mini-winbody">
            <div className="dsh-app-center-mini-winrow">
              <span className="dsh-app-center-mini-dot" data-tone="success" />
              <span className="dsh-app-center-mini-skel" style={{ width: '62%' }} />
            </div>
            <div className="dsh-app-center-mini-winrow">
              <span className="dsh-app-center-mini-dot" data-tone="accent" />
              <span className="dsh-app-center-mini-skel" style={{ width: '78%' }} />
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="dsh-app-center-mini-stage" aria-hidden="true">
      <div className="dsh-app-center-mini-timer">
        <div className="dsh-app-center-mini-timer-digits dsh-app-center-num">24:58</div>
        <div className="dsh-app-center-mini-timer-caption">{t('starterPomoPreviewCaption')}</div>
        <div className="dsh-app-center-mini-timer-track">
          <div className="dsh-app-center-mini-timer-fill" />
        </div>
      </div>
    </div>
  )
}

export interface StarterPreviewGridProps {
  t: TranslateFn
  onSelectIdea: (idea: string) => void
}

export function StarterPreviewGrid({ t, onSelectIdea }: StarterPreviewGridProps) {
  return (
    <div className="dsh-app-center-starter-section">
      <div className="dsh-app-center-quick-label">{t('starterSectionHeading')}</div>
      <div className="dsh-app-center-starter-grid">
        {STARTERS.map((starter) => (
          <button
            key={starter.id}
            type="button"
            className="dsh-app-center-preview-card"
            onClick={() => onSelectIdea(t(starter.promptKey))}
          >
            <MiniaturePreview kind={starter.kind} t={t} />
            <div className="dsh-app-center-preview-foot">
              <div className="dsh-app-center-preview-head">
                <div className="dsh-app-center-preview-name">{t(starter.nameKey)}</div>
                <span className="dsh-app-center-preview-form dsh-app-center-num">
                  {t(starter.formKey)}
                </span>
              </div>
              <p className="dsh-app-center-preview-desc">{t(starter.descKey)}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
