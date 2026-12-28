/**
 * Unified 4-Tab App Detail (`AppDetail.tsx`):
 *   1. `应用设置` (`settings`):
 *      - Pending Upgrade Banner (if `app.pendingUpgrade && !dismissed`:
 *        「交给 AI 平滑升级」 / 「备份并重置为官方新版」 / 「暂缓」)
 *      - Reusable declarative `AppSettingsForm` (+ optional `settingsEntry` iframe)
 *      - Display Mode selector (`sidebar` / `app` / `both` or floating-only badge) + Name/Icon edit trigger
 *      - CUA Policy selector (when `capabilities.cua === true`)
 *   2. `能力与互通` (`capabilities`):
 *      - Exposed actions 3-way toggles (`allowOtherApps` / `allowDsh` / `allowPlugins`)
 *      - Outbound cross-app whitelist (all / selected 2-level tree)
 *      - DSH Deep Research delegation toggle
 *   3. `快捷键` (`hotkeys`):
 *      - App-scoped `HotkeyManager`
 *   4. `高级与会话` (`advanced`):
 *      - Technical metadata, read-only system capabilities, Repack / Check updates / Reveal in Finder / Uninstall
 *      - Full JSON Schema reference for exposed capabilities
 *      - Build & Runtime sessions list
 */
import React from 'react';
import type { AppCenterApi, AppCenterRenderSlot } from './contract/slots';
import { type AppCapabilityCatalogEntry, type AppSummary, type ExposedCapabilityInfo, type SpeechBridge, type TranslateFn } from './types';
export type AppDetailTab = 'settings' | 'capabilities' | 'hotkeys' | 'advanced';
export interface AppDetailProps {
    api: AppCenterApi;
    openSession: (sessionId: string) => boolean;
    speechBridge?: SpeechBridge;
    speechAvailable?: boolean;
    renderSlot?: AppCenterRenderSlot;
    apps?: readonly AppSummary[];
    exposedCapabilities?: readonly ExposedCapabilityInfo[];
    capabilityCatalog?: readonly AppCapabilityCatalogEntry[];
    t: TranslateFn;
    appId: string;
    onNotify?: (kind: 'status' | 'error', text: string) => void;
    onBack: () => void;
    onDeleted: (appName: string) => void;
    onAppUpdated: (updated: AppSummary) => Promise<void> | void;
    onOpenSidebarApp: (app: AppSummary) => void;
    onRequestIterate: (appId: string, appName: string) => void;
    onOpenBuildSession: (appId: string, appName: string, sessionId: string, initialPrompt?: string) => void;
}
export declare function AppDetail({ api, openSession, speechBridge, speechAvailable, renderSlot, apps, exposedCapabilities, capabilityCatalog, t, appId, onNotify, onBack, onDeleted, onAppUpdated, onOpenSidebarApp, onRequestIterate, onOpenBuildSession, }: AppDetailProps): React.JSX.Element;
