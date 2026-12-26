/**
 * Dedicated Settings Center sub-view (`SettingsView.tsx`):
 *   1. Collaboration mode (`ordinary` / `professional`)
 *   2. Global App Models (`primary` / `auxiliary` with DeepSeek Flash High/Low defaults)
 *   3. Plugin Capability Scopes (`betterPtc` / `betterAsk`, live! + bundled GenUI info) + Reopen Setup Guide
 *   4. Permissions & Helper Status (`DSH App Center Helper.app`, mic/accessibility, install/start)
 *   5. Global Shortcuts (`HotkeyManager` wired to `listHotkeys`/`setHotkey`/`removeHotkey`)
 *   6. Voice & Read Aloud (`deepseek-asr` / `deepseek-tts` live status + sync button)
 *   7. Permissions & Local Storage (CUA default policy, local bridge status, Finder paths)
 */
import React from 'react';
import type { AppCenterApi, AppCenterRenderSlot } from './contract/slots';
import { type AppModelsState, type AppSummary, type BridgeStatusInfo, type DefaultCuaPolicy, type GlobalHotkeyBinding, type HelperStatusInfo, type LlmQueueStats, type ModelBridge, type PluginScopes, type TranslateFn, type UserMode, type VoiceStatusInfo } from './types';
export interface SettingsViewProps {
    api: AppCenterApi;
    modelBridge?: ModelBridge;
    renderSlot?: AppCenterRenderSlot;
    t: TranslateFn;
    mode: UserMode;
    apps: readonly AppSummary[];
    appModels: AppModelsState | null;
    llmMaxConcurrency: number;
    llmQueue: LlmQueueStats | null;
    pluginScopes: Required<PluginScopes>;
    helper: HelperStatusInfo | null;
    hotkeys: readonly GlobalHotkeyBinding[];
    voice: VoiceStatusInfo | null;
    bridge: BridgeStatusInfo | null;
    paths: {
        appsDir: string;
        applicationsDir: string;
    } | null;
    defaultCuaPolicy: DefaultCuaPolicy;
    onBack: () => void;
    onOpenTroubleshoot: () => void;
    onReopenOnboarding: () => void;
    onModeChange: (mode: UserMode) => void;
    onAppModelsUpdated: (next: AppModelsState) => void;
    onLlmConcurrencyUpdated: (next: {
        llmMaxConcurrency: number;
        llmQueue: LlmQueueStats;
    }) => void;
    onPluginScopesUpdated: (next: Required<PluginScopes>) => void;
    onHelperUpdated: (next: HelperStatusInfo) => void;
    onHotkeysUpdated: (next: GlobalHotkeyBinding[]) => void;
    onVoiceUpdated: (voice: VoiceStatusInfo) => void;
    onDefaultCuaPolicyUpdated: (policy: DefaultCuaPolicy) => void;
}
export declare function SettingsView({ api, modelBridge, renderSlot, t, mode, apps, appModels, llmMaxConcurrency, llmQueue, pluginScopes, helper, hotkeys, voice, bridge, paths, defaultCuaPolicy, onBack, onOpenTroubleshoot, onReopenOnboarding, onModeChange, onAppModelsUpdated, onLlmConcurrencyUpdated, onPluginScopesUpdated, onHelperUpdated, onHotkeysUpdated, onVoiceUpdated, onDefaultCuaPolicyUpdated, }: SettingsViewProps): React.JSX.Element;
