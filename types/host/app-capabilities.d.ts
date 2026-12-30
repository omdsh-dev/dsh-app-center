import { APP_CENTER_CALL_TOOL_NAME, buildAppSkillName, type AppCapabilityCatalogEntry, type CapabilityInvokeOptions, type CapabilityInvokeResult, type DelegatedSessionInfo, type ExposedCapabilityInfo, type GlobalHotkeyBinding, type HotkeyConflictInfo, type ModelSelectionChoice, type ResolvedAppCapabilityPolicy, type UpdateCapabilityPolicyRequest } from '../shared/types.js';
import type { AppRegistry } from './registry.js';
import { type DshHostContext } from './types-dsh.js';
export declare const DELEGATE_TO_DSH_TOOL_NAME = "delegate_to_dsh";
export declare const APP_CENTER_SKILLS_PROVIDER_NAME = "dsh-app-center-apps";
export declare const APP_CENTER_SKILL_RANK = 550;
export { APP_CENTER_CALL_TOOL_NAME, buildAppSkillName };
export interface DelegateSessionInput {
    title?: string;
    prompt: string;
    cwd?: string;
    createDir?: boolean;
    preset?: 'ptc' | 'standard' | 'minimal';
    model?: ModelSelectionChoice;
    contextSummary?: string;
    metadata?: Record<string, unknown>;
    autoOpen?: boolean;
}
export interface CapabilityBridgeAdapter {
    getStatus(): {
        httpUrl: string;
        wsUrl: string;
    } | null;
    hasAppWsClient(appId: string): boolean;
    waitForAppWsClient(appId: string, timeoutMs: number, signal?: AbortSignal): Promise<boolean>;
    invokeAppUiCapability(appId: string, action: string, input: unknown, timeoutMs: number, signal?: AbortSignal): Promise<{
        ok: boolean;
        result?: unknown;
        error?: string;
    }>;
    openAppFloating(appId: string): Promise<{
        ok: boolean;
        visible: boolean;
    }>;
}
export interface AppCapabilitiesManagerOptions {
    ctx: DshHostContext;
    registry: AppRegistry;
    bridge: CapabilityBridgeAdapter;
    delegateSessionForApp?: (appId: string, opts: DelegateSessionInput) => Promise<DelegatedSessionInfo>;
    hasActiveEventSubscribers?: () => boolean;
    emitNavigateApp?: (appId: string, reason: string) => void;
    onCapabilitiesChanged?: (appId: string | undefined, capabilities: ExposedCapabilityInfo[]) => void;
    launchBundle?: (bundlePath: string) => {
        bundlePath: string;
        launched: boolean;
    };
    shellBinaryPath?: string;
    skipCodesign?: boolean;
    wakeTimeoutMs?: number;
}
/**
 * Projects an arbitrary JSON Schema into DSH 0.4.x `@deepseek-ai/dsh-tools`'s enforced
 * JSON Schema subset (`type`/`oneOf`/`properties`/`required`/`additionalProperties`/`items`/
 * `enum`/`const` + lossless annotations `description`/`title`/`default`/`examples`) so
 * `ctx.tools.register()` NEVER fails `assertSupportedJsonSchema` on user APP schemas.
 */
export declare function toDshToolJsonSchema(raw: unknown, options?: {
    requireObjectRoot?: boolean;
    depth?: number;
}): Record<string, unknown>;
export declare class AppCapabilitiesManager {
    private readonly ctx;
    private readonly registry;
    private readonly bridge;
    private readonly options;
    private readonly selfRuntimeToolsCache;
    private readonly universalCallTool;
    private activeToolsService;
    private activeSkillsService;
    private skillProviderControl;
    private disposeSkillProvider;
    private disposeUniversalCallInclusion;
    private disposeUniversalCallRegistration;
    private disposeDelegateInclusion;
    private disposeSelfRuntimeInclusion;
    private lastDiskAppsSignature;
    private lastKnownAppIds;
    private disposed;
    constructor(options: AppCapabilitiesManagerOptions);
    private captureDiskAppsSnapshot;
    private refreshDiskSnapshot;
    private bindToolsService;
    private detachToolsService;
    private bindSkillsService;
    private detachSkillsService;
    private invalidateSkillsCatalog;
    private getSkillCallableActions;
    private listAppSkillCandidates;
    private getAppSkillDefinition;
    /** Lists currently exposed dynamic Skill names (for diagnostics & tests). */
    listRegisteredSkillNames(): string[];
    private hasAnyDshEnabledAction;
    private hasAnySkillCallableAction;
    private canScopeUseUniversalCall;
    private buildUniversalCallTool;
    private registerUniversalCallTool;
    private syncUniversalCallFallbackRegistration;
    /**
     * Returns true when `scope` belongs to an App Center Hub session
     * (tagged `appId === APP_CENTER_HUB_APP_ID && role === 'build'` and not delegated,
     * or an untagged session running under an App Center preset).
     * Hub sessions are authorized at the same tier as inter-app calls (`allowOtherApps || allowDsh`),
     * while external normal DSH chats, per-app build sessions, and delegated sessions remain
     * strictly gated by `allowDsh` (preventing preset-based privilege escalation).
     */
    private isAppCenterHubScope;
    private resolveRuntimeAppIdFromScope;
    private resolveDelegationAppIdFromScope;
    private buildDelegateToDshTool;
    private registerDelegateToDshInclusion;
    private buildSelfRuntimeCapabilityTool;
    private buildSelfRuntimeToolsForApp;
    private getManifestMtimeMs;
    private getSelfRuntimeToolsForApp;
    private invalidateSelfRuntimeToolsCache;
    private registerSelfRuntimeToolsInclusion;
    /** Returns the currently active universal DSH tool names (for diagnostics & tests). */
    listRegisteredDshToolNames(): string[];
    syncAll(): Promise<void>;
    syncApp(appId: string, emitEvent?: boolean): Promise<void>;
    unregisterApp(appId: string, emitEvent?: boolean): Promise<void>;
    /**
     * Detects apps created, removed, or modified directly on disk under `appsDir`
     * (e.g. scaffolded by the Hub Agent via `init-app.mjs` without going through RPC)
     * and immediately refreshes dynamic Skills, universal/self-runtime tools, and
     * default hotkeys without requiring a DSH restart.
     */
    reconcileDiscoveredApps(options?: {
        emitEvent?: boolean;
    }): Promise<{
        changed: boolean;
        addedAppIds: string[];
        removedAppIds: string[];
        hotkeysChanged: boolean;
        hotkeys: GlobalHotkeyBinding[];
        conflicts: HotkeyConflictInfo[];
    }>;
    dispose(): Promise<void>;
    getPolicy(appId: string): ResolvedAppCapabilityPolicy;
    updatePolicy(request: UpdateCapabilityPolicyRequest): Promise<ResolvedAppCapabilityPolicy>;
    canPluginInvoke(targetAppId: string, actionName: string): boolean;
    canAppInvoke(callerAppId: string, targetAppId: string, actionName: string): {
        allowed: boolean;
        reason?: string;
    };
    canAppDelegateToDsh(appId: string): boolean;
    private buildExposedCapabilityInfo;
    listCatalog(options?: {
        includeDisabled?: boolean;
    }): AppCapabilityCatalogEntry[];
    listCapabilities(options?: {
        appId?: string;
        includeDisabled?: boolean;
    }): ExposedCapabilityInfo[];
    /**
     * Lists all declared capabilities across apps (including plugin-disabled ones),
     * intended for owner-facing App Center state snapshots & UI management.
     */
    listExposedCapabilities(appIdFilter?: string): ExposedCapabilityInfo[];
    /**
     * Lists ONLY capabilities that `callerAppId` is allowed to invoke (plus its own).
     */
    listCapabilitiesForApp(callerAppId: string, appIdFilter?: string): ExposedCapabilityInfo[];
    getCapabilitySchema(appId: string, actionName: string, options?: {
        includeDisabled?: boolean;
    }): ExposedCapabilityInfo | null;
    invokeCapability(appId: string, actionName: string, rawInput?: unknown, options?: CapabilityInvokeOptions, signal?: AbortSignal): Promise<CapabilityInvokeResult>;
    private executeHeadless;
    private executeUiRpc;
    private wakeAppUi;
    private notifyChanged;
}
