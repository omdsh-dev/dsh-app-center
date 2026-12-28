/**
 * Built-in Recommended Apps Section (`BuiltinAppsSection.tsx`):
 * Apple / Linear / Craft editorial 2-column showcase of flagship 6 built-in apps.
 *
 * Universal Explicit Install Confirmation Modal:
 * - Clicking "安装" on ANY app (multi-mode, floating-only, or standalone-only)
 *   ALWAYS opens the confirmation modal requiring explicit user confirmation!
 * - Floating-only apps (`!hasMainView && suggestedDisplayMode === 'floating'`) explicitly
 *   explain that only the floating panel & global shortcut will be installed (without
 *   occupying the sidebar), showing their shortcut and declared capability chips.
 */
import React from 'react';
import { type AppDisplayMode, type AppSummary, type BuiltinAppCatalogItem, type TranslateFn } from './types';
export interface BuiltinAppsSectionProps {
    t: TranslateFn;
    builtins: readonly BuiltinAppCatalogItem[];
    installedApps: readonly AppSummary[];
    busyId: string | null;
    hideHeader?: boolean;
    hideInstalled?: boolean;
    searchQuery?: string;
    onShowAllInstalled?: () => void;
    onClearSearch?: () => void;
    onInstall: (builtin: BuiltinAppCatalogItem, displayMode: AppDisplayMode, overwrite?: boolean) => Promise<void>;
    onOpenApp: (app: AppSummary) => void;
}
export declare function BuiltinAppsSection({ t, builtins, installedApps, busyId, hideHeader, hideInstalled, searchQuery, onShowAllInstalled, onClearSearch, onInstall, onOpenApp, }: BuiltinAppsSectionProps): React.JSX.Element | null;
