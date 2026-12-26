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
import React from 'react';
import type { AppDisplayMode, AppSummary, BuiltinAppCatalogItem, TranslateFn } from './types';
export interface BuiltinAppsSectionProps {
    t: TranslateFn;
    builtins: readonly BuiltinAppCatalogItem[];
    installedApps: readonly AppSummary[];
    busyId: string | null;
    onInstall: (builtin: BuiltinAppCatalogItem, displayMode: AppDisplayMode, overwrite?: boolean) => Promise<void>;
    onOpenApp: (app: AppSummary) => void;
}
export declare function BuiltinAppsSection({ t, builtins, installedApps, busyId, onInstall, onOpenApp, }: BuiltinAppsSectionProps): React.JSX.Element | null;
