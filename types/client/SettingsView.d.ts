/**
 * Consumer-First Settings Center (`SettingsView.tsx`):
 * First glance shows ONLY clean, everyday essentials:
 *   1. Creation Mode (`ordinary` / `professional`)
 *   2. Voice & Desktop Helper (human status pills: Ready / Permission needed / Not running)
 *   3. Global Shortcuts (`HotkeyManager`)
 *
 * All power-user / developer controls sit cleanly inside the collapsible
 * 「高级与开发者选项」 disclosure (collapsed by default!):
 *   - Global App Models (`primary` / `auxiliary`) & Direct LLM Concurrency
 *   - Plugin Capability Scopes (`betterPtc` / `betterAsk` + bundled GenUI info)
 *   - Default CUA Policy
 *   - Technical Diagnostics (Helper PID/permissions, Voice providers, Bridge status,
 *     local storage directories in Finder, Auto-Troubleshoot, and Setup Guide)
 */
import React from 'react';
import type { AppCenterApi, AppCenterRenderSlot } from './contract/slots';
import { type AppCapabilityCatalogEntry, type AppModelsState, type AppSummary, type BridgeStatusInfo, type DefaultCuaPolicy, type ExposedCapabilityInfo, type GlobalHotkeyBinding, type HelperStatusInfo, type LlmQueueStats, type ModelBridge, type PluginScopes, type SpeechBridge, type TranslateFn, type UserMode, type VoiceStatusInfo } from './types';
export interface SettingsViewProps {
    api: AppCenterApi;
    modelBridge?: ModelBridge;
    speechBridge?: SpeechBridge;
    speechAvailable?: boolean;
    renderSlot?: AppCenterRenderSlot;
    t: TranslateFn;
    mode: UserMode;
    apps: readonly AppSummary[];
    capabilityCatalog?: readonly AppCapabilityCatalogEntry[];
    exposedCapabilities?: readonly ExposedCapabilityInfo[];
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
    onNotify?: (kind: 'status' | 'error', text: string) => void;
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
export declare function SettingsView({ api, modelBridge, speechBridge, speechAvailable, renderSlot, t, mode, apps, capabilityCatalog, exposedCapabilities, appModels, llmMaxConcurrency, llmQueue, pluginScopes, helper, hotkeys, voice, bridge, paths, defaultCuaPolicy, onNotify, onBack, onOpenTroubleshoot, onReopenOnboarding, onModeChange, onAppModelsUpdated, onLlmConcurrencyUpdated, onPluginScopesUpdated, onHelperUpdated, onHotkeysUpdated, onVoiceUpdated, onDefaultCuaPolicyUpdated, }: SettingsViewProps): React.JSX.Element;
