/**
 * Compact Modern Creative Prompt Starters (`StarterPreviewGrid.tsx`).
 * Clean, lightweight clickable cards (soft icon + short title + 1-line scenario)
 * that fill and focus the top Hero Agent Omnibox without bulky miniature mockups.
 */
import React from 'react';
import type { TranslateFn } from './types';
export interface StarterPreviewGridProps {
    t: TranslateFn;
    hideHeading?: boolean;
    onSelectIdea: (idea: string) => void;
}
export declare function StarterPreviewGrid({ t, hideHeading, onSelectIdea }: StarterPreviewGridProps): React.JSX.Element;
