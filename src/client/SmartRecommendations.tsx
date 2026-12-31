/**
 * On-Demand Smart Recommendations Panel (`SmartRecommendations.tsx`).
 *
 * Attached beneath the Home Hero Omnibox and revealed on demand (click Hero heading,
 * click the lightweight「智能推荐」pill, or focus an empty Hero input).
 * Dynamically blends 3 categories tailored to the user's installed apps:
 *   1. `compose` — Existing APP actions & cross-APP combinations (auto-attaches `@APP` chips)
 *   2. `modify`  — Enhance or modify installed APPs (auto-attaches `@APP` chip + `/修改` seed)
 *   3. `build`   — 6 freshly curated modern AI-native macOS building-block starters
 */
import React, { useMemo, useState } from 'react'
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  Folder,
  Inbox,
  Layers,
  Mic,
  Pencil,
  Sparkles,
  Timer,
  X,
  Zap,
} from 'lucide-react'
import type { ContextChipItem } from '../../packages/dsh-app-ui/dist/index.js'
import { createAppContextChip } from './hub-triggers'
import { formatText } from './locale'
import type { AppSummary, TranslateFn } from './types'

export type SmartRecommendationCategory = 'compose' | 'modify' | 'build'
export type SmartRecommendationTab = 'all' | SmartRecommendationCategory

export interface SmartRecommendationItem {
  id: string
  category: SmartRecommendationCategory
  iconKind: 'layers' | 'zap' | 'pencil' | 'inbox' | 'mic' | 'compass' | 'book' | 'timer' | 'folder'
  title: string
  description: string
  badge: string
  prompt: string
  chips: ContextChipItem[]
}

/**
 * Pure builder producing dynamic recommendations from currently installed apps
 * plus 6 modern AI-native macOS building-block starters.
 */
export function buildSmartRecommendations(
  apps: readonly AppSummary[],
  t: TranslateFn,
): {
  compose: SmartRecommendationItem[]
  modify: SmartRecommendationItem[]
  build: SmartRecommendationItem[]
} {
  const byId = new Map<string, AppSummary>()
  for (const app of apps) byId.set(app.id, app)

  const compose: SmartRecommendationItem[] = []
  const usedComposeIds = new Set<string>()
  const pushCompose = (item: SmartRecommendationItem) => {
    if (usedComposeIds.has(item.id) || compose.length >= 6) return
    usedComposeIds.add(item.id)
    compose.push(item)
  }

  const ks = byId.get('knowledge-studio')
  const pr = byId.get('paper-reader')
  const sp = byId.get('snap-pilot')
  const fp = byId.get('flow-pilot')
  const rc = byId.get('rehearsal-coach')
  const li = byId.get('live-island')
  const an = byId.get('audio-notes')

  // 1. Dynamic cross-APP flagship combinations
  if (pr && ks) {
    pushCompose({
      id: 'combo-paper-notes',
      category: 'compose',
      iconKind: 'layers',
      title: t('smartRecComboPaperNotesTitle'),
      description: t('smartRecComboPaperNotesDesc'),
      badge: `${pr.name} + ${ks.name}`,
      prompt: formatText(t, 'smartRecComboPaperNotesPrompt', { paper: pr.name, notes: ks.name }),
      chips: [createAppContextChip(pr), createAppContextChip(ks)],
    })
  }
  if (sp && ks) {
    pushCompose({
      id: 'combo-snap-notes',
      category: 'compose',
      iconKind: 'layers',
      title: t('smartRecComboSnapNotesTitle'),
      description: t('smartRecComboSnapNotesDesc'),
      badge: `${sp.name} + ${ks.name}`,
      prompt: formatText(t, 'smartRecComboSnapNotesPrompt', { snap: sp.name, notes: ks.name }),
      chips: [createAppContextChip(sp), createAppContextChip(ks)],
    })
  }
  if (fp && ks) {
    pushCompose({
      id: 'combo-flow-notes',
      category: 'compose',
      iconKind: 'layers',
      title: t('smartRecComboFlowNotesTitle'),
      description: t('smartRecComboFlowNotesDesc'),
      badge: `${fp.name} + ${ks.name}`,
      prompt: formatText(t, 'smartRecComboFlowNotesPrompt', { flow: fp.name, notes: ks.name }),
      chips: [createAppContextChip(fp), createAppContextChip(ks)],
    })
  }
  if (an && ks) {
    pushCompose({
      id: 'combo-audio-notes-suiji',
      category: 'compose',
      iconKind: 'layers',
      title: t('smartRecComboAudioNotesTitle'),
      description: t('smartRecComboAudioNotesDesc'),
      badge: `${an.name} + ${ks.name}`,
      prompt: formatText(t, 'smartRecComboAudioNotesPrompt', {
        audio: an.name,
        notes: ks.name,
      }),
      chips: [createAppContextChip(an), createAppContextChip(ks)],
    })
  }
  if (rc && ks) {
    pushCompose({
      id: 'combo-rehearsal-notes',
      category: 'compose',
      iconKind: 'layers',
      title: t('smartRecComboRehearsalNotesTitle'),
      description: t('smartRecComboRehearsalNotesDesc'),
      badge: `${rc.name} + ${ks.name}`,
      prompt: formatText(t, 'smartRecComboRehearsalNotesPrompt', {
        rehearsal: rc.name,
        notes: ks.name,
      }),
      chips: [createAppContextChip(rc), createAppContextChip(ks)],
    })
  }
  if (li && (fp || pr || ks)) {
    const partner = fp || pr || ks!
    pushCompose({
      id: `combo-island-${partner.id}`,
      category: 'compose',
      iconKind: 'layers',
      title: formatText(t, 'smartRecComboIslandTitle', { partner: partner.name }),
      description: formatText(t, 'smartRecComboIslandDesc', { partner: partner.name }),
      badge: `${li.name} + ${partner.name}`,
      prompt: formatText(t, 'smartRecComboIslandPrompt', {
        island: li.name,
        partner: partner.name,
      }),
      chips: [createAppContextChip(li), createAppContextChip(partner)],
    })
  }

  // 2. Single-app real capability calls (works for both flagship & user-created custom apps)
  for (const app of apps) {
    if (compose.length >= 6) break
    const actions = Array.isArray(app.exposedActions) ? app.exposedActions : []
    if (actions.length > 0) {
      const firstAction = actions[0]!
      const actionLabel = firstAction.title?.trim() || firstAction.name
      pushCompose({
        id: `call-${app.id}-${firstAction.name}`,
        category: 'compose',
        iconKind: 'zap',
        title: formatText(t, 'smartRecCallActionTitle', {
          app: app.name,
          action: actionLabel,
        }),
        description:
          firstAction.description?.trim() ||
          formatText(t, 'smartRecCallActionDescFallback', { app: app.name }),
        badge: `@${app.name}`,
        prompt: formatText(t, 'smartRecCallActionPrompt', {
          app: app.name,
          action: actionLabel,
        }),
        chips: [createAppContextChip(app)],
      })
    }
  }

  // If user has 2+ custom apps with no preset combos, offer a generic cross-app combo
  if (compose.length === 0 && apps.length >= 2) {
    const a = apps[0]!
    const b = apps[1]!
    pushCompose({
      id: `combo-custom-${a.id}-${b.id}`,
      category: 'compose',
      iconKind: 'layers',
      title: formatText(t, 'smartRecComboGenericTitle', { first: a.name, second: b.name }),
      description: t('smartRecComboGenericDesc'),
      badge: `${a.name} + ${b.name}`,
      prompt: formatText(t, 'smartRecComboGenericPrompt', { first: a.name, second: b.name }),
      chips: [createAppContextChip(a), createAppContextChip(b)],
    })
  } else if (compose.length === 0 && apps.length === 1) {
    const solo = apps[0]!
    pushCompose({
      id: `call-solo-${solo.id}`,
      category: 'compose',
      iconKind: 'zap',
      title: formatText(t, 'smartRecCallSoloTitle', { app: solo.name }),
      description: solo.description || t('smartRecCallSoloDesc'),
      badge: `@${solo.name}`,
      prompt: formatText(t, 'smartRecCallSoloPrompt', { app: solo.name }),
      chips: [createAppContextChip(solo)],
    })
  }

  // 3. Dynamic Modify / Enhance Existing APPs (prioritize user custom apps alongside flagship apps)
  const OFFICIAL_FLAGSHIP_IDS = new Set([
    'knowledge-studio',
    'paper-reader',
    'snap-pilot',
    'flow-pilot',
    'rehearsal-coach',
    'live-island',
    'audio-notes',
  ])
  const modify: SmartRecommendationItem[] = []
  const usedModifyAppIds = new Set<string>()
  const pushModify = (
    app: AppSummary,
    item: Omit<SmartRecommendationItem, 'category' | 'iconKind' | 'badge' | 'chips'>,
  ) => {
    if (usedModifyAppIds.has(app.id) || modify.length >= 6) return
    usedModifyAppIds.add(app.id)
    modify.push({
      ...item,
      category: 'modify',
      iconKind: 'pencil',
      badge: `@${app.name}`,
      chips: [createAppContextChip(app)],
    })
  }

  // Surface up to 2 user-created / external apps first so they are never starved by flagship apps
  const customApps = apps.filter((app) => !OFFICIAL_FLAGSHIP_IDS.has(app.id))
  for (const app of customApps.slice(0, 2)) {
    pushModify(app, {
      id: `mod-generic-${app.id}`,
      title: formatText(t, 'smartRecModGenericTitle', { app: app.name }),
      description: t('smartRecModGenericDesc'),
      prompt: formatText(t, 'smartRecModGenericPrompt', { app: app.name }),
    })
  }

  if (ks) {
    pushModify(ks, {
      id: 'mod-knowledge-studio',
      title: formatText(t, 'smartRecModNotesTitle', { app: ks.name }),
      description: t('smartRecModNotesDesc'),
      prompt: formatText(t, 'smartRecModNotesPrompt', { app: ks.name }),
    })
  }
  if (pr) {
    pushModify(pr, {
      id: 'mod-paper-reader',
      title: formatText(t, 'smartRecModPaperTitle', { app: pr.name }),
      description: t('smartRecModPaperDesc'),
      prompt: formatText(t, 'smartRecModPaperPrompt', { app: pr.name }),
    })
  }
  if (sp) {
    pushModify(sp, {
      id: 'mod-snap-pilot',
      title: formatText(t, 'smartRecModSnapTitle', { app: sp.name }),
      description: t('smartRecModSnapDesc'),
      prompt: formatText(t, 'smartRecModSnapPrompt', { app: sp.name }),
    })
  }
  if (fp) {
    pushModify(fp, {
      id: 'mod-flow-pilot',
      title: formatText(t, 'smartRecModFlowTitle', { app: fp.name }),
      description: t('smartRecModFlowDesc'),
      prompt: formatText(t, 'smartRecModFlowPrompt', { app: fp.name }),
    })
  }
  if (an) {
    pushModify(an, {
      id: 'mod-audio-notes',
      title: formatText(t, 'smartRecModAudioNotesTitle', { app: an.name }),
      description: t('smartRecModAudioNotesDesc'),
      prompt: formatText(t, 'smartRecModAudioNotesPrompt', { app: an.name }),
    })
  }
  if (rc) {
    pushModify(rc, {
      id: 'mod-rehearsal-coach',
      title: formatText(t, 'smartRecModRehearsalTitle', { app: rc.name }),
      description: t('smartRecModRehearsalDesc'),
      prompt: formatText(t, 'smartRecModRehearsalPrompt', { app: rc.name }),
    })
  }
  if (li) {
    pushModify(li, {
      id: 'mod-live-island',
      title: formatText(t, 'smartRecModIslandTitle', { app: li.name }),
      description: t('smartRecModIslandDesc'),
      prompt: formatText(t, 'smartRecModIslandPrompt', { app: li.name }),
    })
  }
  // Fill any remaining slots with additional custom apps
  for (const app of apps) {
    if (modify.length >= 6) break
    pushModify(app, {
      id: `mod-generic-${app.id}`,
      title: formatText(t, 'smartRecModGenericTitle', { app: app.name }),
      description: t('smartRecModGenericDesc'),
      prompt: formatText(t, 'smartRecModGenericPrompt', { app: app.name }),
    })
  }

  // 4. Freshly Curated Modern AI-Native macOS Building-Block Starters (6 items)
  const build: SmartRecommendationItem[] = [
    {
      id: 'build-clip-hub',
      category: 'build',
      iconKind: 'inbox',
      title: t('smartRecBuildClipTitle'),
      description: t('smartRecBuildClipDesc'),
      badge: t('smartRecBuildClipMeta'),
      prompt: t('smartRecBuildClipPrompt'),
      chips: [],
    },
    {
      id: 'build-meeting-coach',
      category: 'build',
      iconKind: 'mic',
      title: t('smartRecBuildMeetingTitle'),
      description: t('smartRecBuildMeetingDesc'),
      badge: t('smartRecBuildMeetingMeta'),
      prompt: t('smartRecBuildMeetingPrompt'),
      chips: [],
    },
    {
      id: 'build-daily-brief',
      category: 'build',
      iconKind: 'compass',
      title: t('smartRecBuildBriefTitle'),
      description: t('smartRecBuildBriefDesc'),
      badge: t('smartRecBuildBriefMeta'),
      prompt: t('smartRecBuildBriefPrompt'),
      chips: [],
    },
    {
      id: 'build-web-clipper',
      category: 'build',
      iconKind: 'book',
      title: t('smartRecBuildResearchTitle'),
      description: t('smartRecBuildResearchDesc'),
      badge: t('smartRecBuildResearchMeta'),
      prompt: t('smartRecBuildResearchPrompt'),
      chips: [],
    },
    {
      id: 'build-focus-rhythm',
      category: 'build',
      iconKind: 'timer',
      title: t('smartRecBuildFocusTitle'),
      description: t('smartRecBuildFocusDesc'),
      badge: t('smartRecBuildFocusMeta'),
      prompt: t('smartRecBuildFocusPrompt'),
      chips: [],
    },
    {
      id: 'build-file-tidy',
      category: 'build',
      iconKind: 'folder',
      title: t('smartRecBuildTidyTitle'),
      description: t('smartRecBuildTidyDesc'),
      badge: t('smartRecBuildTidyMeta'),
      prompt: t('smartRecBuildTidyPrompt'),
      chips: [],
    },
  ]

  return { compose, modify, build }
}

function RecommendationIcon({ kind }: { kind: SmartRecommendationItem['iconKind'] }) {
  const props = { size: 14, strokeWidth: 1.75, 'aria-hidden': true as const }
  switch (kind) {
    case 'layers':
      return <Layers {...props} />
    case 'zap':
      return <Zap {...props} />
    case 'pencil':
      return <Pencil {...props} />
    case 'inbox':
      return <Inbox {...props} />
    case 'mic':
      return <Mic {...props} />
    case 'compass':
      return <Compass {...props} />
    case 'book':
      return <BookOpen {...props} />
    case 'timer':
      return <Timer {...props} />
    case 'folder':
      return <Folder {...props} />
  }
}

export interface SmartRecommendationsProps {
  open: boolean
  apps: readonly AppSummary[]
  t: TranslateFn
  onSelect: (item: SmartRecommendationItem) => void
  onClose: () => void
}

export function SmartRecommendations({
  open,
  apps,
  t,
  onSelect,
  onClose,
}: SmartRecommendationsProps) {
  const [activeTab, setActiveTab] = useState<SmartRecommendationTab>('all')

  const groups = useMemo(() => buildSmartRecommendations(apps, t), [apps, t])
  const hasInstalledRecs = groups.compose.length > 0 || groups.modify.length > 0

  const effectiveTab: SmartRecommendationTab =
    !hasInstalledRecs && (activeTab === 'compose' || activeTab === 'modify')
      ? 'build'
      : activeTab

  const visibleItems = useMemo<SmartRecommendationItem[]>(() => {
    if (!hasInstalledRecs) return groups.build
    if (effectiveTab === 'compose') return groups.compose
    if (effectiveTab === 'modify') return groups.modify
    if (effectiveTab === 'build') return groups.build
    // 'all': balanced showcase across all 3 categories (2 compose + 2 modify + 2 build)
    const picked: SmartRecommendationItem[] = [
      ...groups.compose.slice(0, 2),
      ...groups.modify.slice(0, 2),
      ...groups.build.slice(0, 2),
    ]
    if (picked.length < 6) {
      for (const extra of groups.build.slice(2)) {
        if (picked.length >= 6) break
        picked.push(extra)
      }
    }
    return picked
  }, [effectiveTab, groups, hasInstalledRecs])

  return (
    <div
      className="dsh-app-center-smart-recs-collapse"
      data-open={open ? 'true' : 'false'}
      aria-hidden={!open}
    >
      <div className="dsh-app-center-smart-recs-inner">
        <div
          className="dsh-app-center-smart-recs"
          role="region"
          aria-label={t('smartRecHeading')}
        >
          <div className="dsh-app-center-smart-recs-head">
            <div className="dsh-app-center-smart-recs-tabs" role="tablist" aria-label={t('smartRecHeading')}>
              {hasInstalledRecs ? (
                <>
                  <button
                    type="button"
                    role="tab"
                    tabIndex={open ? 0 : -1}
                    aria-selected={effectiveTab === 'all'}
                    className="dsh-app-center-smart-rec-tab"
                    data-active={effectiveTab === 'all' ? 'true' : undefined}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => setActiveTab('all')}
                  >
                    <Sparkles size={12} strokeWidth={1.75} aria-hidden="true" />
                    <span>{t('smartRecTabAll')}</span>
                  </button>
                  {groups.compose.length > 0 && (
                    <button
                      type="button"
                      role="tab"
                      tabIndex={open ? 0 : -1}
                      aria-selected={effectiveTab === 'compose'}
                      className="dsh-app-center-smart-rec-tab"
                      data-active={effectiveTab === 'compose' ? 'true' : undefined}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => setActiveTab('compose')}
                    >
                      <span>{t('smartRecTabCompose')}</span>
                    </button>
                  )}
                  {groups.modify.length > 0 && (
                    <button
                      type="button"
                      role="tab"
                      tabIndex={open ? 0 : -1}
                      aria-selected={effectiveTab === 'modify'}
                      className="dsh-app-center-smart-rec-tab"
                      data-active={effectiveTab === 'modify' ? 'true' : undefined}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => setActiveTab('modify')}
                    >
                      <span>{t('smartRecTabModify')}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    role="tab"
                    tabIndex={open ? 0 : -1}
                    aria-selected={effectiveTab === 'build'}
                    className="dsh-app-center-smart-rec-tab"
                    data-active={effectiveTab === 'build' ? 'true' : undefined}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => setActiveTab('build')}
                  >
                    <span>{t('smartRecTabBuild')}</span>
                  </button>
                </>
              ) : (
                <span className="dsh-app-center-smart-rec-solo-label">
                  <Sparkles size={12} strokeWidth={1.75} aria-hidden="true" />
                  <span>{t('smartRecTabBuild')}</span>
                </span>
              )}
            </div>

            <button
              type="button"
              tabIndex={open ? 0 : -1}
              className="dsh-app-center-smart-rec-close"
              aria-label={t('smartRecClose')}
              title={t('smartRecClose')}
              onMouseDown={(e) => e.preventDefault()}
              onClick={onClose}
            >
              <X size={13} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          <div className="dsh-app-center-smart-recs-grid">
            {visibleItems.map((item) => (
              <button
                key={item.id}
                type="button"
                tabIndex={open ? 0 : -1}
                className="dsh-app-center-smart-rec-card"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => onSelect(item)}
              >
                <div className="dsh-app-center-smart-rec-card-top">
                  <span
                    className="dsh-app-center-smart-rec-icon"
                    data-category={item.category}
                    aria-hidden="true"
                  >
                    <RecommendationIcon kind={item.iconKind} />
                  </span>
                  <span className="dsh-app-center-smart-rec-title">{item.title}</span>
                  <span className="dsh-app-center-smart-rec-badge dsh-app-center-num">
                    {item.badge}
                  </span>
                  <ArrowUpRight
                    size={13}
                    strokeWidth={1.75}
                    className="dsh-app-center-smart-rec-arrow"
                    aria-hidden="true"
                  />
                </div>
                <p className="dsh-app-center-smart-rec-desc">{item.description}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
