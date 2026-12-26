/**
 * Centralized Global Hotkeys Manager (`HotkeyManager.tsx`):
 * Reused in BOTH `SettingsView.tsx` (all apps) and `AppDetail.tsx` (single app).
 *
 * Features:
 * - Live macOS shortcut recorder (`⌘`/`⌥`/`⌃`/`⇧` + key -> canonical `Command+Shift+K`)
 * - Pretty macOS glyph formatting (`⌥ Space`, `⌘ ⇧ K`)
 * - Enable/disable toggle switch (`role="switch"`)
 * - Conflict warning badge matched from `conflicts: HotkeyConflictInfo[]`
 * - Action label (`toggle-floating` / `focus-app` / `custom`) & remove button
 */
import React from 'react';
import type { AppSummary, GlobalHotkeyAction, GlobalHotkeyBinding, HotkeyConflictInfo, TranslateFn } from './types';
export declare function formatShortcutDisplay(shortcut: string): string;
export interface HotkeyManagerProps {
    t: TranslateFn;
    hotkeys: readonly GlobalHotkeyBinding[];
    conflicts?: readonly HotkeyConflictInfo[];
    apps?: readonly AppSummary[];
    /** When set, shows only hotkeys for this app and allows adding a new binding for it. */
    filterAppId?: string;
    defaultActionForNew?: GlobalHotkeyAction;
    busy?: boolean;
    onSaveBinding: (binding: GlobalHotkeyBinding) => Promise<void>;
    onRemoveBinding: (id: string) => Promise<void>;
}
export declare function HotkeyManager({ t, hotkeys, conflicts, apps, filterAppId, defaultActionForNew, busy, onSaveBinding, onRemoveBinding, }: HotkeyManagerProps): React.JSX.Element;
