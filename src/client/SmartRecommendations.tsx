/**
 * On-Demand AI-Powered Smart Recommendations Panel (`SmartRecommendations.tsx`).
 *
 * Attached beneath the Home Hero Omnibox and revealed on demand (click Hero heading,
 * click the lightweight「智能推荐」pill, or focus an empty Hero input).
 *
 * Architecture:
 *   - Uses unified `UiRecommendationGrid` & `UiRecommendationCard` from `dsh-app-center-ui`
 *     for Apple-grade visual scannability (category icon tile + tone pill, app badge,
 *     crisp title + 1-2 line rationale, footer metadata + 1-click action cue, shimmer skeleton).
 *   - Backed by real Host LLM (`appCenterApps/generateSmartRecommendations`, `reasoningEffort: 'low'`),
 *     cached locally in `localStorage` per installed-app fingerprint + locale (6h TTL),
 *     with crisp `AI 换一批` refresh trigger & instant deterministic fallback cards (`buildSmartRecommendations`).
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  BookOpen,
  Compass,
  Folder,
  Inbox,
  Layers,
  Mic,
  Pencil,
  Timer,
  Zap,
} from 'lucide-react'
import {
  UiBadge,
  UiRecommendationCard,
  UiRecommendationGrid,
  type ContextChipItem,
  type UiRecommendationTone,
  type UiSegmentedItem,
} from '../../packages/dsh-app-ui/dist/index.js'
import { createAppContextChip } from './hub-triggers'
import { formatText } from './locale'
import type {
  AppSummary,
  GenerateSmartRecommendationsRequest,
  GenerateSmartRecommendationsResult,
  SmartRecommendationCategory,
  SmartRecommendationDto,
  SmartRecommendationIconKind,
  TranslateFn,
} from './types'

export type { SmartRecommendationCategory }
export type SmartRecommendationTab = 'all' | SmartRecommendationCategory

export interface SmartRecommendationItem {
  id: string
  category: SmartRecommendationCategory
  iconKind: SmartRecommendationIconKind
  title: string
  description: string
  badge: string
  actionLabel?: string
  prompt: string
  chips: ContextChipItem[]
  source?: 'ai' | 'fallback'
}

const SMART_REC_CACHE_PREFIX = 'dsh-app-center.smart-recs.v1'
const SMART_REC_CACHE_TTL_MS = 6 * 60 * 60 * 1000

interface CachedRecommendationsPayload {
  items: SmartRecommendationDto[]
  generatedAt: string
  savedAt: number
}

function buildAppsFingerprint(apps: readonly AppSummary[]): string {
  return [...apps]
    .map((a) => `${a.id}:${(a.exposedActions?.length ?? 0)}`)
    .sort()
    .join(',')
}

function readCachedRecommendations(
  cacheKey: string,
): CachedRecommendationsPayload | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(cacheKey)
    if (!raw) return null
    const parsed = JSON.parse(raw) as CachedRecommendationsPayload
    if (
      !parsed ||
      !Array.isArray(parsed.items) ||
      parsed.items.length === 0 ||
      typeof parsed.savedAt !== 'number'
    ) {
      return null
    }
    if (Date.now() - parsed.savedAt > SMART_REC_CACHE_TTL_MS) {
      return null
    }
    return parsed
  } catch {
    return null
  }
}

function writeCachedRecommendations(
  cacheKey: string,
  items: SmartRecommendationDto[],
  generatedAt: string,
): void {
  if (typeof window === 'undefined' || items.length === 0) return
  try {
    const payload: CachedRecommendationsPayload = {
      items,
      generatedAt,
      savedAt: Date.now(),
    }
    window.localStorage.setItem(cacheKey, JSON.stringify(payload))
  } catch {
    // ignore quota/sandbox errors
  }
}

function hydrateDtoItems(
  dtos: readonly SmartRecommendationDto[],
  apps: readonly AppSummary[],
): SmartRecommendationItem[] {
  const byId = new Map<string, AppSummary>()
  for (const app of apps) byId.set(app.id, app)
  return dtos.map((dto) => {
    const chips: ContextChipItem[] = []
    for (const appId of dto.appIds) {
      const matched = byId.get(appId)
      if (matched) chips.push(createAppContextChip(matched))
    }
    return {
      id: dto.id,
      category: dto.category,
      iconKind: dto.iconKind,
      title: dto.title,
      description: dto.description,
      badge: dto.badge,
      actionLabel: dto.actionLabel,
      prompt: dto.prompt,
      chips,
      source: 'ai',
    }
  })
}

/**
 * Pure builder producing instant deterministic fallback recommendations from currently
 * installed apps plus 6 modern AI-native macOS building-block starters.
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
    compose.push({ ...item, source: 'fallback' })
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

  // 2. Single-app real capability calls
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

  // 3. Dynamic Modify / Enhance Existing APPs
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
    item: Omit<SmartRecommendationItem, 'category' | 'iconKind' | 'badge' | 'chips' | 'source'>,
  ) => {
    if (usedModifyAppIds.has(app.id) || modify.length >= 6) return
    usedModifyAppIds.add(app.id)
    modify.push({
      ...item,
      category: 'modify',
      iconKind: 'pencil',
      badge: `@${app.name}`,
      chips: [createAppContextChip(app)],
      source: 'fallback',
    })
  }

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
  for (const app of apps) {
    if (modify.length >= 6) break
    pushModify(app, {
      id: `mod-generic-${app.id}`,
      title: formatText(t, 'smartRecModGenericTitle', { app: app.name }),
      description: t('smartRecModGenericDesc'),
      prompt: formatText(t, 'smartRecModGenericPrompt', { app: app.name }),
    })
  }

  // 4. Freshly Curated Modern AI-Native macOS Building-Block Starters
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
      source: 'fallback',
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
      source: 'fallback',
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
      source: 'fallback',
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
      source: 'fallback',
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
      source: 'fallback',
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
      source: 'fallback',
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
    case 'sparkles':
    default:
      return <Compass {...props} />
  }
}

function toneForCategory(category: SmartRecommendationCategory): UiRecommendationTone {
  if (category === 'compose') return 'accent'
  if (category === 'modify') return 'warning'
  return 'success'
}

function categoryLabel(category: SmartRecommendationCategory, t: TranslateFn): string {
  if (category === 'compose') return t('smartRecCatCompose')
  if (category === 'modify') return t('smartRecCatModify')
  return t('smartRecCatBuild')
}

function defaultActionLabel(category: SmartRecommendationCategory, t: TranslateFn): string {
  if (category === 'compose') return t('smartRecActionCompose')
  if (category === 'modify') return t('smartRecActionModify')
  return t('smartRecActionBuild')
}

export interface SmartRecommendationsProps {
  open: boolean
  apps: readonly AppSummary[]
  locale?: 'zh' | 'en'
  t: TranslateFn
  onGenerate?: (
    input: GenerateSmartRecommendationsRequest,
  ) => Promise<GenerateSmartRecommendationsResult>
  onSelect: (item: SmartRecommendationItem) => void
  onClose: () => void
}

export function SmartRecommendations({
  open,
  apps,
  locale = 'zh',
  t,
  onGenerate,
  onSelect,
  onClose,
}: SmartRecommendationsProps) {
  const [activeTab, setActiveTab] = useState<SmartRecommendationTab>('all')
  const [aiItems, setAiItems] = useState<SmartRecommendationItem[]>([])
  const [loadingMode, setLoadingMode] = useState<'idle' | 'initial' | 'refresh'>('idle')

  const appsFingerprint = useMemo(() => buildAppsFingerprint(apps), [apps])
  const cacheKey = `${SMART_REC_CACHE_PREFIX}:${locale}:${appsFingerprint}`

  const hydratedCacheKeyRef = useRef<string | null>(null)
  const fetchedKeyRef = useRef<string | null>(null)
  const requestSeqRef = useRef(0)
  const onGenerateRef = useRef(onGenerate)
  onGenerateRef.current = onGenerate
  const appsRef = useRef(apps)
  appsRef.current = apps
  const aiItemsRef = useRef(aiItems)
  aiItemsRef.current = aiItems

  // Hydrate cached AI recommendations when fingerprint/locale changes
  useEffect(() => {
    if (hydratedCacheKeyRef.current === cacheKey) return
    hydratedCacheKeyRef.current = cacheKey
    const cached = readCachedRecommendations(cacheKey)
    if (cached) {
      setAiItems(hydrateDtoItems(cached.items, appsRef.current))
      fetchedKeyRef.current = cacheKey
    } else {
      setAiItems([])
      fetchedKeyRef.current = null
    }
  }, [cacheKey])

  const triggerGenerate = useCallback(
    async (refresh: boolean) => {
      const genFn = onGenerateRef.current
      if (!genFn) return
      const seq = ++requestSeqRef.current
      setLoadingMode(refresh ? 'refresh' : 'initial')
      try {
        const excludeTitles = refresh ? aiItemsRef.current.map((item) => item.title) : undefined
        const result = await genFn({
          locale,
          refresh,
          ...(excludeTitles && excludeTitles.length > 0 ? { excludeTitles } : {}),
        })
        if (requestSeqRef.current !== seq) return
        if (result.usedAi && Array.isArray(result.items) && result.items.length > 0) {
          writeCachedRecommendations(cacheKey, result.items, result.generatedAt)
          setAiItems(hydrateDtoItems(result.items, appsRef.current))
        }
      } catch {
        // Silently retain instant fallback cards if LLM is unavailable
      } finally {
        if (requestSeqRef.current === seq) {
          setLoadingMode('idle')
        }
      }
    },
    [locale, cacheKey],
  )

  // Auto-generate real AI recommendations once when opened without a valid cache
  useEffect(() => {
    if (!open || !onGenerateRef.current) return
    if (fetchedKeyRef.current === cacheKey) return
    fetchedKeyRef.current = cacheKey
    void triggerGenerate(false)
  }, [open, cacheKey, triggerGenerate])

  const fallbackGroups = useMemo(() => buildSmartRecommendations(apps, t), [apps, t])

  // Merge AI recommendations cleanly with deterministic fallback groups so every tab is populated
  const groups = useMemo(() => {
    if (aiItems.length === 0) return fallbackGroups
    const mergeCategory = (
      aiList: SmartRecommendationItem[],
      fallbackList: SmartRecommendationItem[],
    ): SmartRecommendationItem[] => {
      const merged: SmartRecommendationItem[] = [...aiList]
      const seen = new Set(aiList.map((i) => i.title.toLowerCase()))
      for (const fb of fallbackList) {
        if (merged.length >= 6) break
        if (!seen.has(fb.title.toLowerCase())) {
          seen.add(fb.title.toLowerCase())
          merged.push(fb)
        }
      }
      return merged
    }
    return {
      compose: mergeCategory(
        aiItems.filter((i) => i.category === 'compose'),
        fallbackGroups.compose,
      ),
      modify: mergeCategory(
        aiItems.filter((i) => i.category === 'modify'),
        fallbackGroups.modify,
      ),
      build: mergeCategory(
        aiItems.filter((i) => i.category === 'build'),
        fallbackGroups.build,
      ),
    }
  }, [aiItems, fallbackGroups])

  const hasInstalledRecs = groups.compose.length > 0 || groups.modify.length > 0

  const effectiveTab: SmartRecommendationTab =
    !hasInstalledRecs && (activeTab === 'compose' || activeTab === 'modify')
      ? 'build'
      : activeTab

  const visibleItems = useMemo<SmartRecommendationItem[]>(() => {
    if (!hasInstalledRecs) return groups.build.slice(0, 6)
    if (effectiveTab === 'compose') return groups.compose.slice(0, 6)
    if (effectiveTab === 'modify') return groups.modify.slice(0, 6)
    if (effectiveTab === 'build') return groups.build.slice(0, 6)
    // 'all': if we have a full AI batch of 6, showcase them directly; else balanced 2+2+2
    if (aiItems.length >= 4) {
      const picked: SmartRecommendationItem[] = [...aiItems.slice(0, 6)]
      if (picked.length < 6) {
        for (const fb of [...fallbackGroups.compose, ...fallbackGroups.modify, ...fallbackGroups.build]) {
          if (picked.length >= 6) break
          if (!picked.some((p) => p.title === fb.title)) picked.push(fb)
        }
      }
      return picked
    }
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
  }, [effectiveTab, groups, hasInstalledRecs, aiItems, fallbackGroups])

  const tabs = useMemo<UiSegmentedItem[]>(() => {
    if (!hasInstalledRecs) return []
    const out: UiSegmentedItem[] = [
      {
        id: 'all',
        label: t('smartRecTabAll'),
      },
    ]
    if (groups.compose.length > 0) {
      out.push({ id: 'compose', label: t('smartRecTabCompose') })
    }
    if (groups.modify.length > 0) {
      out.push({ id: 'modify', label: t('smartRecTabModify') })
    }
    out.push({ id: 'build', label: t('smartRecTabBuild') })
    return out
  }, [hasInstalledRecs, groups.compose.length, groups.modify.length, t])

  const isRefreshing = loadingMode !== 'idle'
  const showSkeleton = loadingMode === 'refresh' || (loadingMode === 'initial' && aiItems.length === 0)

  return (
    <div
      className="dsh-app-center-smart-recs-collapse"
      data-open={open ? 'true' : 'false'}
      aria-hidden={!open}
    >
      <div className="dsh-app-center-smart-recs-inner">
        <UiRecommendationGrid
          className="dsh-app-center-smart-recs-grid-shell"
          variant="card"
          title={hasInstalledRecs ? undefined : t('smartRecTabBuild')}
          badge={
            aiItems.length > 0 ? (
              <UiBadge tone="accent" size="sm">
                {t('smartRecAiBadge')}
              </UiBadge>
            ) : undefined
          }
          tabs={tabs}
          activeTab={effectiveTab}
          onTabChange={(id) => setActiveTab(id as SmartRecommendationTab)}
          loading={showSkeleton}
          skeletonCount={6}
          refreshLabel={isRefreshing ? t('smartRecRefreshing') : t('smartRecRefresh')}
          refreshing={isRefreshing}
          onRefresh={onGenerate ? () => void triggerGenerate(true) : undefined}
          onClose={onClose}
          closeLabel={t('smartRecClose')}
          columns={2}
          compact
        >
          {visibleItems.map((item) => {
            const tone = toneForCategory(item.category)
            return (
              <UiRecommendationCard
                key={item.id}
                variant="card"
                tabIndex={open ? 0 : -1}
                tone={tone}
                icon={<RecommendationIcon kind={item.iconKind} />}
                category={categoryLabel(item.category, t)}
                title={item.title}
                description={item.description}
                meta={item.badge || (item.source === 'ai' ? t('smartRecAiBadge') : undefined)}
                actionLabel={item.actionLabel || defaultActionLabel(item.category, t)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => onSelect(item)}
              />
            )
          })}
        </UiRecommendationGrid>
      </div>
    </div>
  )
}
