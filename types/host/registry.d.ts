import { type ActiveBuildSummary, type AppCapabilities, type AppCapabilityPolicyOverride, type AppDetail, type AppDisplayMode, type AppFormFactor, type AppManifestV2, type AppModelsConfig, type AppPendingUpgradeInfo, type AppSessionInfo, type AppSessionRole, type AppSettingField, type AppSummary, type CuaPolicy, type DefaultCuaPolicy, type GlobalHotkeyBinding, type HotkeyConflictInfo, type HubSessionItem, type ModelSelectionChoice, type PendingNavIntent, type PluginScopes, type ResolvedAppCapabilityPolicy, type UserMode } from '../shared/types.js';
import type { LiveActivityTracker } from './live-activity.js';
import { type DshHostContext, type DshSessionListEntry } from './types-dsh.js';
export interface SessionTagRecord {
    appId: string;
    role: AppSessionRole;
    presetId?: string;
    scopeKey?: string;
    title?: string;
    initialPrompt?: string;
    hidden?: boolean;
    delegated?: boolean;
    cwd?: string;
    preview?: string;
    pinned?: boolean;
    dismissed?: boolean;
    messageCount?: number;
    createdAt: string;
    updatedAt?: string;
}
export declare function cleanSessionTitle(raw: string): string;
export declare function isChildSessionEntry(entry: DshSessionListEntry): boolean;
export interface HostStateFile {
    mode: UserMode | null;
    defaultCuaPolicy?: DefaultCuaPolicy;
    onboardingCompletedVersion?: number;
    pluginScopes?: PluginScopes;
    appModels?: AppModelsConfig;
    llmMaxConcurrency?: number;
    hotkeys?: GlobalHotkeyBinding[];
    appCapabilityPolicies?: Record<string, AppCapabilityPolicyOverride>;
    pendingUpgrades?: Record<string, AppPendingUpgradeInfo>;
    updatedAt?: string;
}
export declare function deriveFormFactor(manifest: AppManifestV2): AppFormFactor;
export declare function derivePrimaryShortcut(manifest: AppManifestV2): string | undefined;
export interface AppRegistryOptions {
    dataDir?: string;
    applicationsDir?: string;
    pluginRoot?: string;
}
export declare function resolvePluginRoot(startDir?: string): string;
export declare function isValidAppId(appId: string): boolean;
export declare class AppRegistry {
    readonly dataDir: string;
    readonly appsDir: string;
    readonly applicationsDir: string;
    readonly pluginRoot: string;
    private readonly statePath;
    private readonly tokensPath;
    private readonly sessionsPath;
    private readonly pendingNavPath;
    private readonly statCache;
    constructor(options?: AppRegistryOptions);
    ensureDataDirs(): void;
    getAppDir(appId: string): string;
    private readHostState;
    getMode(): UserMode | null;
    setMode(mode: UserMode): UserMode;
    getDefaultCuaPolicy(): DefaultCuaPolicy;
    setDefaultCuaPolicy(policy: DefaultCuaPolicy): DefaultCuaPolicy;
    getOnboardingCompletedVersion(): number;
    getPluginScopes(): PluginScopes;
    setPluginScopes(patch: Partial<PluginScopes>): Required<PluginScopes>;
    getAppCapabilityPolicyOverride(appId: string): AppCapabilityPolicyOverride;
    setAppCapabilityPolicyOverride(appId: string, patch: Partial<AppCapabilityPolicyOverride>): AppCapabilityPolicyOverride;
    deleteAppCapabilityPolicyOverride(appId: string): void;
    resolveAppCapabilityPolicy(appId: string, manifestOverride?: AppManifestV2 | null): ResolvedAppCapabilityPolicy;
    private collectManifestDeclaredHotkeys;
    listHotkeys(): GlobalHotkeyBinding[];
    private writeHotkeys;
    setHotkey(binding: GlobalHotkeyBinding): {
        binding: GlobalHotkeyBinding;
        hotkeys: GlobalHotkeyBinding[];
        conflicts: HotkeyConflictInfo[];
    };
    removeHotkey(id: string): {
        removed: boolean;
        hotkeys: GlobalHotkeyBinding[];
    };
    removeHotkeysForApp(appId: string): GlobalHotkeyBinding[];
    /**
     * Registers default hotkeys declared in an app's `app.json` (`runtime.hotkeys` and
     * `runtime.floating.shortcut`) without overriding existing user-edited bindings.
     * Marks them `builtin: true` with `defaultShortcut` (also retroactively upgrading legacy entries).
     * Conflicting shortcuts are added disabled and reported cleanly without throwing.
     */
    registerDefaultHotkeysForApp(manifest: AppManifestV2): {
        added: GlobalHotkeyBinding[];
        conflicts: HotkeyConflictInfo[];
        hotkeys: GlobalHotkeyBinding[];
    };
    syncAllAppDefaultHotkeys(): {
        hotkeys: GlobalHotkeyBinding[];
        conflicts: HotkeyConflictInfo[];
    };
    getAppModelsConfig(): AppModelsConfig;
    setAppModelsConfig(patch: {
        primary?: ModelSelectionChoice | null;
        auxiliary?: ModelSelectionChoice | null;
    }): AppModelsConfig;
    getLlmMaxConcurrency(): number;
    setLlmMaxConcurrency(value: number): number;
    completeOnboarding(params: {
        version: number;
        mode: UserMode;
        pluginScopes: PluginScopes;
    }): {
        onboardingCompletedVersion: number;
        mode: UserMode;
        pluginScopes: PluginScopes;
    };
    writePendingNav(nav: Omit<PendingNavIntent, 'createdAt'>): PendingNavIntent;
    peekPendingNav(): PendingNavIntent | null;
    consumePendingNav(): PendingNavIntent | null;
    private readTokens;
    private writeTokens;
    getOrCreateToken(appId: string): string;
    verifyToken(appId: string, candidateToken: string): boolean;
    readManifest(appId: string): AppManifestV2 | null;
    writeManifest(appId: string, manifest: AppManifestV2): AppManifestV2;
    listAppIds(): string[];
    createDraftApp(params: {
        idea: string;
        name?: string;
        mode?: UserMode;
        displayMode?: AppDisplayMode;
    }): {
        appId: string;
        appDir: string;
        manifest: AppManifestV2;
        appToken: string;
    };
    updateAppMeta(params: {
        appId: string;
        name?: string;
        description?: string;
        iconSvg?: string;
        iconDataUrl?: string;
        displayMode?: AppDisplayMode;
    }, options?: {
        shellBinaryPath?: string;
        skipCodesign?: boolean;
        quitRunningApp?: (appId: string, bundlePath: string) => unknown;
    }): AppManifestV2;
    getAppSettingsPath(appId: string): string;
    getAppSettings(appId: string): {
        schema: AppSettingField[];
        values: Record<string, unknown>;
        settingsEntry?: string;
    };
    updateAppSettings(appId: string, patch: Record<string, unknown>): {
        values: Record<string, unknown>;
        changedKeys: string[];
    };
    getPendingUpgrade(appId: string): AppPendingUpgradeInfo | null;
    setPendingUpgrade(appId: string, info: AppPendingUpgradeInfo | null): void;
    dismissPendingUpgrade(appId: string): AppPendingUpgradeInfo | null;
    updateCapabilities(appId: string, patch: Partial<AppCapabilities>, cuaPolicy?: CuaPolicy): AppManifestV2;
    setCuaPolicy(appId: string, policy: CuaPolicy): void;
    private readSessionTags;
    private writeSessionTags;
    tagSession(sessionId: string, appId: string, role: AppSessionRole, presetId?: string, meta?: {
        title?: string;
        initialPrompt?: string;
        scopeKey?: string;
        hidden?: boolean;
        preview?: string;
        pinned?: boolean;
        messageCount?: number;
    }): SessionTagRecord | null;
    getSessionTag(sessionId: string): SessionTagRecord | null;
    updateSessionTag(sessionId: string, patch: {
        title?: string;
        scopeKey?: string;
        preview?: string;
        hidden?: boolean;
        pinned?: boolean;
        messageCount?: number;
    }): SessionTagRecord | null;
    deleteSessionTag(sessionId: string): boolean;
    dismissHubSession(sessionId: string): boolean;
    listHiddenSessionIds(): string[];
    tagDelegatedSession(sessionId: string, appId: string, info: {
        title: string;
        cwd: string;
        preset: string;
        prompt?: string;
    }): SessionTagRecord | null;
    listDelegatedSessionTags(appId?: string): Array<{
        sessionId: string;
        record: SessionTagRecord;
    }>;
    buildFloatingUrl(manifest: AppManifestV2, bridgeHttpUrl: string, entryOverride?: string): string;
    private resolveSessionCwd;
    discoverAllHostSessions(ctx?: DshHostContext, signal?: AbortSignal): Promise<DshSessionListEntry[]>;
    listSessionsForApp(appId: string, ctx?: DshHostContext, prefetchedSessions?: DshSessionListEntry[]): Promise<{
        build: AppSessionInfo[];
        runtime: AppSessionInfo[];
    }>;
    readIconPreview(appDir: string, iconFile: string): {
        iconSvg?: string;
        iconDataUrl?: string;
    };
    private buildSummary;
    countActiveSubagents(parentSessionId: string, ctx?: DshHostContext, signal?: AbortSignal): Promise<number>;
    listActiveBuilds(ctx?: DshHostContext, prefetchedSessions?: DshSessionListEntry[], liveActivity?: LiveActivityTracker): Promise<ActiveBuildSummary[]>;
    /**
     * Lists all visible App Center Hub & App Build/Iterate conversations (`role === 'build'`)
     * across `__app_center_hub__` and all installed apps, sorted pinned-first then newest-first.
     */
    listHubSessions(ctx?: DshHostContext, prefetchedSessions?: DshSessionListEntry[]): Promise<HubSessionItem[]>;
    listAppSummaries(ctx?: DshHostContext, bridgeHttpUrl?: string): Promise<AppSummary[]>;
    getAppDetail(appId: string, ctx?: DshHostContext, bridgeHttpUrl?: string): Promise<AppDetail | null>;
    deleteAppRecord(appId: string, options?: {
        removeFiles?: boolean;
    }): {
        bundlePath?: string;
    };
}
