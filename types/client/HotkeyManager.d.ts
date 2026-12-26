/**
 * Centralized Global Hotkeys Manager (`HotkeyManager.tsx`):
 * Reused in BOTH `SettingsView.tsx` (independent System Universal Hotkeys & App Hotkeys lists)
 * and `AppDetail.tsx` (single app scope).
 *
 * Features:
 * - Two-tier scope awareness (`scope: 'system' | 'app'`), backward-compatible via `resolveHotkeyScope`
 * - Enhanced rows with pre-input source micro-badges, 6-kind mixed workflow step chain,
 *   built-in hotkey protection (never deletable, rebindable + resettable), and 1-click Test Run (`▶`)
 * - Real-time conflict pre-check against ALL existing bindings AND macOS system-reserved shortcuts,
 *   with a 1-click "使用推荐组合" conflict-free shortcut suggestion chip
 * - Ultra-streamlined 1-step Add modal: ONLY "按下快捷键时做什么？" (`<QuickInputBox>`) + "录入快捷键";
 *   clicking "创建快捷键" plans via AI and saves immediately (with quiet "或手动配置 →" link)
 * - Edit modal with summary + Test Run + "一句话让 AI 修改方案" + collapsed-by-default "高级手动编辑"
 *   supporting all 6 pre-input sources and all 6 workflow step kinds
 */
import React from 'react';
import type { AppCenterApi } from './contract/slots';
import { type AppCapabilityCatalogEntry, type AppSummary, type ExposedCapabilityInfo, type GlobalHotkeyAction, type GlobalHotkeyBinding, type HotkeyConflictInfo, type HotkeyScope, type SpeechBridge, type TranslateFn } from './types';
export declare function formatShortcutDisplay(shortcut: string): string;
/** Normalize shortcut strings into canonical sorted modifier + key form for conflict checks. */
export declare function normalizeShortcutCanonical(shortcut: string): string;
export type ShortcutConflictCheck = {
    kind: 'system';
    reason: string;
} | {
    kind: 'binding';
    binding: GlobalHotkeyBinding;
} | null;
export declare function checkShortcutConflict(shortcut: string, allHotkeys: readonly GlobalHotkeyBinding[], excludeId?: string): ShortcutConflictCheck;
export declare function suggestConflictFreeShortcut(allHotkeys: readonly GlobalHotkeyBinding[], excludeId?: string): string;
export interface HotkeyManagerProps {
    t: TranslateFn;
    api?: AppCenterApi;
    /** Complete global hotkey list (used for real-time cross-tier conflict detection). */
    hotkeys: readonly GlobalHotkeyBinding[];
    conflicts?: readonly HotkeyConflictInfo[];
    apps?: readonly AppSummary[];
    capabilityCatalog?: readonly AppCapabilityCatalogEntry[];
    exposedCapabilities?: readonly ExposedCapabilityInfo[];
    /** When set, shows only hotkeys of this tier (`'system'` or `'app'`). */
    scope?: HotkeyScope;
    /** When set, shows only hotkeys for this app and binds newly created hotkeys to it. */
    filterAppId?: string;
    defaultActionForNew?: GlobalHotkeyAction;
    speechBridge?: SpeechBridge;
    speechAvailable?: boolean;
    busy?: boolean;
    onNotify?: (kind: 'status' | 'error', text: string) => void;
    onSaveBinding: (binding: GlobalHotkeyBinding) => Promise<void>;
    onRemoveBinding: (id: string) => Promise<void>;
}
export declare function HotkeyManager({ t, api, hotkeys, conflicts, apps, capabilityCatalog, exposedCapabilities, scope, filterAppId, defaultActionForNew, speechBridge, speechAvailable, busy, onNotify, onSaveBinding, onRemoveBinding, }: HotkeyManagerProps): React.JSX.Element;
