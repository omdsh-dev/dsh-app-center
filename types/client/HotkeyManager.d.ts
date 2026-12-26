/**
 * Centralized Global Hotkeys Manager (`HotkeyManager.tsx`):
 * Reused in BOTH `SettingsView.tsx` (all apps) and `AppDetail.tsx` (single app).
 *
 * Features:
 * - Action-tinted 32px icon badge (`toggle-floating` / `focus-app` / `workflow` / `custom`)
 * - Built-in hotkey protection: `builtin === true` shows subtle "内置" pill, NEVER shows
 *   delete button, still supports live shortcut rebinding, enable/disable toggle, and
 *   quiet "恢复默认" reset button when rebound away from `defaultShortcut`
 * - Composable workflow step chain summary (`⚡ 搜索笔记 → ↗ 打开笔记`)
 * - Dual-Mode Shortcut Composer Modal (`<dialog>`):
 *   1. Tab 1: `✦ 对话描述操作` (AI natural-language workflow planner via `appCenterHelper/planHotkeyWorkflow`)
 *   2. Tab 2: `⚙ 手动配置` (`focus-app` / `toggle-floating` / multi-step `workflow` builder)
 */
import React from 'react';
import type { AppCenterApi } from './contract/slots';
import type { AppCapabilityCatalogEntry, AppSummary, ExposedCapabilityInfo, GlobalHotkeyAction, GlobalHotkeyBinding, HotkeyConflictInfo, TranslateFn } from './types';
export declare function formatShortcutDisplay(shortcut: string): string;
export interface HotkeyManagerProps {
    t: TranslateFn;
    api?: AppCenterApi;
    hotkeys: readonly GlobalHotkeyBinding[];
    conflicts?: readonly HotkeyConflictInfo[];
    apps?: readonly AppSummary[];
    capabilityCatalog?: readonly AppCapabilityCatalogEntry[];
    exposedCapabilities?: readonly ExposedCapabilityInfo[];
    /** When set, shows only hotkeys for this app and binds newly created hotkeys to it. */
    filterAppId?: string;
    defaultActionForNew?: GlobalHotkeyAction;
    busy?: boolean;
    onSaveBinding: (binding: GlobalHotkeyBinding) => Promise<void>;
    onRemoveBinding: (id: string) => Promise<void>;
}
export declare function HotkeyManager({ t, api, hotkeys, conflicts, apps, capabilityCatalog, exposedCapabilities, filterAppId, defaultActionForNew, busy, onSaveBinding, onRemoveBinding, }: HotkeyManagerProps): React.JSX.Element;
