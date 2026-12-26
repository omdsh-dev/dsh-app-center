/**
 * Version B Tactile Miniature macOS Desktop Preview Cards (`StarterPreviewGrid.tsx`).
 * Reused in BOTH Empty Home (`apps.length === 0`) and CreateStudio Stage 1.
 * Clean shadow-ring cards over soft `--ui-bg-subtle` backdrops with crisp
 * macOS desktop mini-artworks and right-aligned form-factor metadata.
 */
import React from 'react';
import type { TranslateFn } from './types';
export interface StarterPreviewGridProps {
    t: TranslateFn;
    onSelectIdea: (idea: string) => void;
}
export declare function StarterPreviewGrid({ t, onSelectIdea }: StarterPreviewGridProps): React.JSX.Element;
