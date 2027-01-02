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
import React from 'react';
import { type ContextChipItem } from '../../packages/dsh-app-ui/dist/index.js';
import type { AppSummary, GenerateSmartRecommendationsRequest, GenerateSmartRecommendationsResult, SmartRecommendationCategory, SmartRecommendationIconKind, TranslateFn } from './types';
export type { SmartRecommendationCategory };
export type SmartRecommendationTab = 'all' | SmartRecommendationCategory;
export interface SmartRecommendationItem {
    id: string;
    category: SmartRecommendationCategory;
    iconKind: SmartRecommendationIconKind;
    title: string;
    description: string;
    badge: string;
    actionLabel?: string;
    prompt: string;
    chips: ContextChipItem[];
    source?: 'ai' | 'fallback';
}
/**
 * Pure builder producing instant deterministic fallback recommendations from currently
 * installed apps plus 6 modern AI-native macOS building-block starters.
 */
export declare function buildSmartRecommendations(apps: readonly AppSummary[], t: TranslateFn): {
    compose: SmartRecommendationItem[];
    modify: SmartRecommendationItem[];
    build: SmartRecommendationItem[];
};
export interface SmartRecommendationsProps {
    open: boolean;
    apps: readonly AppSummary[];
    locale?: 'zh' | 'en';
    t: TranslateFn;
    onGenerate?: (input: GenerateSmartRecommendationsRequest) => Promise<GenerateSmartRecommendationsResult>;
    onSelect: (item: SmartRecommendationItem) => void;
    onClose: () => void;
}
export declare function SmartRecommendations({ open, apps, locale, t, onGenerate, onSelect, onClose, }: SmartRecommendationsProps): React.JSX.Element;
