/**
 * Reactive App Center client store built on official `@deepseek-ai/dsh-client-store` (`defineStore`).
 *
 * Owns both synced Host backend state (apps, activeBuilds, mode, onboarding,
 * pluginScopes, appModels, llmMaxConcurrency, builtinApps, hotkeys, helper,
 * pendingApprovals, pendingNav, hiddenSessionIds, exposedCapabilities, etc.)
 * and UI navigation/modal state (activeView, selectedAppId, modals, notice).
 *
 * Shared between:
 * - `main` (`key: 'app-center'`) slot (`useStore` + `actions` synthesized by ui-renderer)
 * - `plugins.row.config` (`key: 'dsh-app-center#app-center'`) slot
 * - Background `watchEvents` Typert stream & startup hydration in `src/client/index.ts`
 * - Client-side Cordis service `ctx.appCenterClient`
 */
import { type BakedActions, type EngineStoreHandle, type EngineStoreInstance } from '@deepseek-ai/dsh-client-store';
import { type ToastItem } from './Toast';
import { type ActiveBuildSummary, type AppCapabilityCatalogEntry, type AppCenterStatePayload, type AppModelsState, type AppSummary, type BridgeStatusInfo, type BuiltinAppCatalogItem, type CapabilityApprovalRequest, type DefaultCuaPolicy, type DelegatedSessionInfo, type ExposedCapabilityInfo, type GlobalHotkeyBinding, type HelperStatusInfo, type HotkeyConflictInfo, type HubSessionItem, type LlmQueueStats, type PendingNavIntent, type PluginScopes, type UserMode, type VoiceStatusInfo } from './types';
export type AppCenterHomeTab = 'installed' | 'discover';
export type AppCenterPageView = {
    kind: 'list';
} | {
    kind: 'settings';
} | {
    kind: 'troubleshoot';
    initialError?: string;
    fromAppId?: string;
} | {
    kind: 'detail';
    appId: string;
} | {
    kind: 'create';
    initialIdea?: string;
    initialPrompt?: string;
    sessionId?: string;
    appId?: string;
    appName?: string;
    mentionedAppIds?: string[];
    openHistory?: boolean;
    iterateApp?: {
        appId: string;
        appName: string;
    };
};
export interface AppCenterNotice {
    kind: 'status' | 'error';
    text: string;
}
export interface AppCenterStoreState {
    apps: AppSummary[];
    activeBuilds: ActiveBuildSummary[];
    hubSessions: HubSessionItem[];
    mode: UserMode | null;
    onboardingCompletedVersion: number;
    currentOnboardingVersion: number;
    pluginScopes: Required<PluginScopes>;
    appModels: AppModelsState | null;
    llmMaxConcurrency: number;
    llmQueue: LlmQueueStats | null;
    builtinApps: BuiltinAppCatalogItem[];
    hotkeys: GlobalHotkeyBinding[];
    hotkeyConflicts: HotkeyConflictInfo[];
    helper: HelperStatusInfo | null;
    bridge: BridgeStatusInfo | null;
    voice: VoiceStatusInfo | null;
    paths: {
        appsDir: string;
        applicationsDir: string;
    } | null;
    defaultCuaPolicy: DefaultCuaPolicy;
    pendingApprovals: CapabilityApprovalRequest[];
    pendingNav: PendingNavIntent | null;
    hiddenSessionIds: string[];
    exposedCapabilities: ExposedCapabilityInfo[];
    capabilityCatalog: AppCapabilityCatalogEntry[];
    delegatedSessions: DelegatedSessionInfo[];
    speechAvailable: boolean;
    loading: boolean;
    hydrated: boolean;
    reopenedOnboarding: boolean;
    activeView: AppCenterPageView;
    homeTab: AppCenterHomeTab;
    selectedAppId: string | null;
    installModalOpen: boolean;
    editingApp: AppSummary | null;
    notice: AppCenterNotice | null;
    toasts: ToastItem[];
}
export type AppCenterStoreActions = {
    applyFullState: (draft: AppCenterStoreState, payload: AppCenterStatePayload) => void;
    setApps: (draft: AppCenterStoreState, apps: AppSummary[]) => void;
    upsertApp: (draft: AppCenterStoreState, app: AppSummary) => void;
    setActiveBuilds: (draft: AppCenterStoreState, builds: ActiveBuildSummary[]) => void;
    setHubSessions: (draft: AppCenterStoreState, sessions: HubSessionItem[]) => void;
    setHomeTab: (draft: AppCenterStoreState, tab: AppCenterHomeTab) => void;
    setMode: (draft: AppCenterStoreState, mode: UserMode | null) => void;
    setOnboarding: (draft: AppCenterStoreState, completedVersion: number, currentVersion?: number) => void;
    setReopenedOnboarding: (draft: AppCenterStoreState, open: boolean) => void;
    setPluginScopes: (draft: AppCenterStoreState, scopes: Partial<PluginScopes>) => void;
    setAppModels: (draft: AppCenterStoreState, appModels: AppModelsState) => void;
    setLlmConcurrency: (draft: AppCenterStoreState, maxConcurrency: number, queue?: LlmQueueStats | null) => void;
    setBuiltinApps: (draft: AppCenterStoreState, builtins: BuiltinAppCatalogItem[]) => void;
    setHotkeys: (draft: AppCenterStoreState, hotkeys: GlobalHotkeyBinding[], conflicts?: HotkeyConflictInfo[]) => void;
    setHelper: (draft: AppCenterStoreState, helper: HelperStatusInfo) => void;
    setVoice: (draft: AppCenterStoreState, voice: VoiceStatusInfo) => void;
    setDefaultCuaPolicy: (draft: AppCenterStoreState, policy: DefaultCuaPolicy) => void;
    setPendingApprovals: (draft: AppCenterStoreState, approvals: CapabilityApprovalRequest[]) => void;
    removePendingApproval: (draft: AppCenterStoreState, approvalId: string) => void;
    setPendingNav: (draft: AppCenterStoreState, nav: PendingNavIntent | null) => void;
    setHiddenSessionIds: (draft: AppCenterStoreState, sessionIds: string[]) => void;
    setExposedCapabilities: (draft: AppCenterStoreState, capabilities: ExposedCapabilityInfo[]) => void;
    setCapabilityCatalog: (draft: AppCenterStoreState, apps: AppCapabilityCatalogEntry[]) => void;
    upsertDelegatedSession: (draft: AppCenterStoreState, session: DelegatedSessionInfo) => void;
    setLoading: (draft: AppCenterStoreState, loading: boolean) => void;
    setView: (draft: AppCenterStoreState, view: AppCenterPageView) => void;
    setInstallModalOpen: (draft: AppCenterStoreState, open: boolean) => void;
    setEditingApp: (draft: AppCenterStoreState, app: AppSummary | null) => void;
    setNotice: (draft: AppCenterStoreState, notice: AppCenterNotice | null) => void;
    pushToast: (draft: AppCenterStoreState, kind: 'status' | 'error', text: string) => void;
    dismissToast: (draft: AppCenterStoreState, id: string) => void;
};
export type AppCenterStoreHandle = EngineStoreHandle<AppCenterStoreState, AppCenterStoreActions>;
export type AppCenterStoreInstance = EngineStoreInstance<AppCenterStoreState, AppCenterStoreActions>;
export type AppCenterBoundActions = BakedActions<AppCenterStoreState, AppCenterStoreActions>;
export interface CreateAppCenterStoreOptions {
    initialMode?: UserMode | null;
    initialOnboardingVersion?: number;
}
export declare function createInitialAppCenterState(options?: CreateAppCenterStoreOptions): AppCenterStoreState;
/**
 * Create one live `dsh-client-store` instance + shared `EngineStoreHandle` per plugin
 * activation (never module-global so plugin reloads stay clean).
 *
 * `handle.create()` returns the shared root `instance` so Slot components (`main` &
 * `plugins.row.config`), background `watchEvents` stream, dynamic sidebar sync, and
 * `ctx.appCenterClient` all observe the exact same reactive state tree.
 */
export declare function createAppCenterStore(options?: CreateAppCenterStoreOptions): {
    handle: AppCenterStoreHandle;
    instance: AppCenterStoreInstance;
};
