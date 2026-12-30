/**
 * Compact Modern Creative Prompt Starters (`StarterPreviewGrid.tsx`).
 * Clean, lightweight clickable cards (soft icon + short title + 1-line scenario)
 * that fill and focus the top Hero Agent Omnibox without bulky miniature mockups.
 */
import React from 'react'
import { ArrowUpRight, Folder, Mic, Sun, Timer } from 'lucide-react'
import type { TranslateFn } from './types'

type StarterIconKind = 'voice' | 'brief' | 'tidy' | 'timer'

interface StarterCardSpec {
  id: string
  iconKind: StarterIconKind
  nameKey: string
  formKey: string
  descKey: string
  promptKey: string
}

const STARTERS: readonly StarterCardSpec[] = [
  {
    id: 'voice-buddy',
    iconKind: 'voice',
    nameKey: 'starterVoiceName',
    formKey: 'starterVoiceForm',
    descKey: 'starterVoiceDesc',
    promptKey: 'starterVoicePrompt',
  },
  {
    id: 'morning-brief',
    iconKind: 'brief',
    nameKey: 'starterMorningName',
    formKey: 'starterMorningForm',
    descKey: 'starterMorningDesc',
    promptKey: 'starterMorningPrompt',
  },
  {
    id: 'desk-tidy',
    iconKind: 'tidy',
    nameKey: 'starterTidyName',
    formKey: 'starterTidyForm',
    descKey: 'starterTidyDesc',
    promptKey: 'starterTidyPrompt',
  },
  {
    id: 'pure-pomo',
    iconKind: 'timer',
    nameKey: 'starterPomoName',
    formKey: 'starterPomoForm',
    descKey: 'starterPomoDesc',
    promptKey: 'starterPomoPrompt',
  },
]

function StarterIcon({ kind }: { kind: StarterIconKind }) {
  const props = { size: 15, strokeWidth: 1.75, 'aria-hidden': true as const }
  switch (kind) {
    case 'voice':
      return <Mic {...props} />
    case 'brief':
      return <Sun {...props} />
    case 'tidy':
      return <Folder {...props} />
    case 'timer':
      return <Timer {...props} />
  }
}

export interface StarterPreviewGridProps {
  t: TranslateFn
  hideHeading?: boolean
  onSelectIdea: (idea: string) => void
}

export function StarterPreviewGrid({ t, hideHeading = false, onSelectIdea }: StarterPreviewGridProps) {
  return (
    <div className="dsh-app-center-starter-section">
      {!hideHeading && <div className="dsh-app-center-quick-label">{t('starterSectionHeading')}</div>}
      <div className="dsh-app-center-starter-grid">
        {STARTERS.map((starter) => (
          <button
            key={starter.id}
            type="button"
            className="dsh-app-center-starter-card"
            onClick={() => onSelectIdea(t(starter.promptKey))}
          >
            <div className="dsh-app-center-starter-card-head">
              <span className="dsh-app-center-starter-icon" aria-hidden="true">
                <StarterIcon kind={starter.iconKind} />
              </span>
              <span className="dsh-app-center-starter-title">{t(starter.nameKey)}</span>
              <ArrowUpRight
                size={13}
                strokeWidth={1.75}
                className="dsh-app-center-starter-arrow"
                aria-hidden="true"
              />
            </div>
            <p className="dsh-app-center-starter-desc">{t(starter.descKey)}</p>
            <span className="dsh-app-center-starter-meta dsh-app-center-num">
              {t(starter.formKey)}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
