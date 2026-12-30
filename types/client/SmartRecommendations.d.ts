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
import React from 'react';
import type { ContextChipItem } from '../../packages/dsh-app-ui/dist/index.js';
import type { AppSummary, TranslateFn } from './types';
export type SmartRecommendationCategory = 'compose' | 'modify' | 'build';
export type SmartRecommendationTab = 'all' | SmartRecommendationCategory;
export interface SmartRecommendationItem {
    id: string;
    category: SmartRecommendationCategory;
    iconKind: 'layers' | 'zap' | 'pencil' | 'inbox' | 'mic' | 'compass' | 'book' | 'timer' | 'folder';
    title: string;
    description: string;
    badge: string;
    prompt: string;
    chips: ContextChipItem[];
}
/**
 * Pure builder producing dynamic recommendations from currently installed apps
 * plus 6 modern AI-native macOS building-block starters.
 */
export declare function buildSmartRecommendations(apps: readonly AppSummary[], t: TranslateFn): {
    compose: SmartRecommendationItem[];
    modify: SmartRecommendationItem[];
    build: SmartRecommendationItem[];
};
export interface SmartRecommendationsProps {
    open: boolean;
    apps: readonly AppSummary[];
    t: TranslateFn;
    onSelect: (item: SmartRecommendationItem) => void;
    onClose: () => void;
}
export declare function SmartRecommendations({ open, apps, t, onSelect, onClose, }: SmartRecommendationsProps): React.JSX.Element;
