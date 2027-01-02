import { Context, Service } from '@deepseek-ai/cordis';
import { TypertRemoteService, type RemoteStream } from '@deepseek-ai/dsh-typert-protocol';
import { type AppCenterStatePayload, type AppCenterStreamEvent, type AppDetail, type AppDisplayMode, type AppFloatingResult, type AppResult, type AutoFixDiagnosticsRequest, type AutoFixDiagnosticsResult, type CancelInstallStagingRequest, type CancelInstallStagingResult, type CapabilityApprovalRequest, type CapabilityInvokeResult, type CheckAppUpdateRequest, type CheckAppUpdateResult, type CloseAppFloatingRequest, type CompleteOnboardingRequest, type CompleteOnboardingResult, type ConfirmInstallAppRequest, type ConsumePendingNavResult, type CreationPromptStatus, type DeleteAppRequest, type DeleteAppResult, type DeleteHubSessionRequest, type DeleteHubSessionResult, type DelegatedSessionInfo, type DiagnosticsReport, type DismissPendingUpgradeRequest, type DismissPendingUpgradeResult, type EnsureHelperInstalledRequest, type ExposedCapabilityInfo, type GenerateSmartRecommendationsRequest, type GenerateSmartRecommendationsResult, type GetAppRequest, type GetAppSettingsRequest, type GetAppSettingsResult, type GetCapabilityPolicyRequest, type GetCapabilityPolicyResult, type GetCapabilitySchemaRequest, type GetCapabilitySchemaResult, type GetCreationPromptStatusRequest, type HelperStatusInfo, type HostScreenshotActionSpec, type InspectInstallSourceRequest, type InstallBuiltinAppRequest, type InstallPreviewPayload, type InvokeCapabilityRequest, type LaunchAppRequest, type LaunchAppResult, type ListAppsResult, type ListBuiltinAppsResult, type ListCapabilitiesRequest, type ListCapabilitiesResult, type ListCapabilityCatalogRequest, type ListCapabilityCatalogResult, type ListHiddenSessionIdsResult, type ListHotkeysResult, type ListHubSessionsResult, type ModelCatalogPayload, type OpenAppFloatingRequest, type OpenBuildPanelRequest, type OpenBuildPanelResult, type OpenHelperPermissionRequest, type OpenHelperPermissionResult, type OpenPathInFinderRequest, type OpenPathInFinderResult, type PendingNavIntent, type PickLocalInstallPathRequest, type PickLocalInstallPathResult, type PlanHotkeyWorkflowRequest, type PlanHotkeyWorkflowResult, type PluginScopes, type QuitAppRequest, type QuitAppResult, type ReadVisualFileRequest, type ReadVisualFileResult, type RemoveHotkeyRequest, type RemoveHotkeyResult, type RepackAppRequest, type RepackAppResult, type ResetAppToUpstreamRequest, type ResetAppToUpstreamResult, type ResolveApprovalRequest, type ResolveApprovalResult, type SelectSessionModelRequest, type SelectSessionModelResult, type SetAppModelsRequest, type SetAppModelsResult, type SetDefaultCuaPolicyRequest, type SetDefaultCuaPolicyResult, type SetHotkeyRequest, type SetHotkeyResult, type SetLlmMaxConcurrencyRequest, type SetLlmMaxConcurrencyResult, type SetModeRequest, type SetModeResult, type SetPluginScopesRequest, type SetPluginScopesResult, type StartCreateRequest, type StartCreateResult, type StartHubChatRequest, type StartHubChatResult, type StartIterateRequest, type StartIterateResult, type StartUpgradeAppRequest, type StartUpgradeAppResult, type SyncVoiceRemoteResult, type TestHotkeyRequest, type TestHotkeyResult, type UpdateAppMetaRequest, type UpdateAppSettingsRequest, type UpdateAppSettingsResult, type UpdateCapabilitiesRequest, type UpdateCapabilityPolicyRequest, type UpdateCapabilityPolicyResult, type UpdateHubSessionRequest, type UpdateHubSessionResult, type UpdateInstalledAppRequest } from '../shared/types.js';
import type { AppCapabilitiesManager } from './app-capabilities.js';
import { type CapabilityBridge, type DirectLlmCompleteResult, type DirectLlmRequestOptions } from './bridge.js';
import type { HelperManager } from './helper-manager.js';
import { AppInstaller } from './installer.js';
import { type LiveActivityTracker } from './live-activity.js';
import type { PermissionManager } from './permissions.js';
import type { AppPluginRegistrationSpec } from './app-plugin.js';
import { type SyncPluginPackageResult } from './plugin-sync.js';
import type { AppRegistry } from './registry.js';
import { type DshHostContext } from './types-dsh.js';
declare module '@deepseek-ai/cordis' {
    interface Context {
        appCenter: AppCenterService;
        appCenterApps: AppCenterAppsService;
        appCenterBuilds: AppCenterBuildsService;
        appCenterHelper: AppCenterHelperService;
        appCenterSettings: AppCenterSettingsService;
        appCenterCapabilities: AppCenterCapabilitiesService;
    }
    interface Events {
        'app-center/apps-changed'(payload: {
            appId?: string;
            reason?: string;
        }): void;
        'app-center/app-launched'(payload: {
            appId: string;
            bundlePath: string;
            mode?: AppDisplayMode;
        }): void;
        'app-center/hotkey-triggered'(payload: {
            bindingId: string;
            appId: string;
            action: string;
            shortcut?: string;
        }): void;
        'app-center/approval-requested'(request: CapabilityApprovalRequest): void;
        'app-center/plugin-scopes-changed'(scopes: PluginScopes): void;
        'app-center/capabilities-changed'(payload: {
            appId?: string;
            capabilities: ExposedCapabilityInfo[];
        }): void;
        'app-center/navigate-app'(payload: {
            appId: string;
            reason?: string;
        }): void;
        'app-center/open-session'(payload: {
            sessionId: string;
            appId?: string;
            title?: string;
            cwd?: string;
        }): void;
        'app-center/delegated-session-created'(session: DelegatedSessionInfo): void;
        'app-center/hidden-sessions-changed'(sessionIds: string[]): void;
        'app-center/pending-nav'(nav: PendingNavIntent): void;
        'app-center/build-activity'(payload: {
            sessionId: string;
            appId?: string;
        }): void;
    }
}
export interface InstallSourceProvider {
    readonly id: string;
    matches(request: InspectInstallSourceRequest): boolean;
    inspect(request: InspectInstallSourceRequest): Promise<InstallPreviewPayload>;
}
export interface AppLifecycleHook {
    readonly id?: string;
    afterInstall?(payload: {
        appId: string;
        source?: string;
    }): void | Promise<void>;
    afterUpdate?(payload: {
        appId: string;
    }): void | Promise<void>;
    afterLaunch?(payload: {
        appId: string;
        bundlePath: string;
    }): void | Promise<void>;
    afterDelete?(payload: {
        appId: string;
        removeFiles: boolean;
    }): void | Promise<void>;
}
export declare class AppCenterEventHub {
    private readonly subscribers;
    hasSubscribers(): boolean;
    subscriberCount(): number;
    push(event: AppCenterStreamEvent): void;
    subscribe(signal?: AbortSignal): AsyncGenerator<AppCenterStreamEvent>;
    dispose(): void;
}
export interface AppCenterRuntimeDeps {
    ctx: DshHostContext;
    registry: AppRegistry;
    permissions: PermissionManager;
    bridge: CapabilityBridge;
    capabilities: AppCapabilitiesManager;
    events: AppCenterEventHub;
    helperManager?: HelperManager;
    installer: AppInstaller;
    liveActivity?: LiveActivityTracker;
    shellBinaryPath?: string;
    skipCodesign?: boolean;
    onPluginScopesChanged?: (scopes: PluginScopes) => void;
    openInFinder?: (targetPath: string, reveal: boolean) => Promise<void>;
    pickLocalInstallPath?: (kind: 'directory' | 'archive' | 'file') => Promise<string | null>;
    quitRunningApp?: (appId: string, bundlePath: string) => unknown;
    launchBundle?: (bundlePath: string) => {
        bundlePath: string;
        launched: boolean;
    };
    openBuildPanel?: (appId: string, sessionId: string, appName?: string) => boolean;
    installSourceProviders: InstallSourceProvider[];
    lifecycleHooks: AppLifecycleHook[];
}
export declare class AppCenterAppsService extends TypertRemoteService {
    private readonly deps;
    constructor(ctx: Context, deps: AppCenterRuntimeDeps);
    private bridgeHttpUrl;
    private emitAppsChanged;
    listApps(_signal?: AbortSignal): Promise<ListAppsResult>;
    getApp(request: GetAppRequest, _signal?: AbortSignal): Promise<AppDetail>;
    launchApp(request: LaunchAppRequest, _signal?: AbortSignal): Promise<LaunchAppResult>;
    quitApp(request: QuitAppRequest, _signal?: AbortSignal): Promise<QuitAppResult>;
    repackApp(request: RepackAppRequest, _signal?: AbortSignal): Promise<RepackAppResult>;
    deleteApp(request: DeleteAppRequest, _signal?: AbortSignal): Promise<DeleteAppResult>;
    updateAppMeta(request: UpdateAppMetaRequest, _signal?: AbortSignal): Promise<AppResult>;
    updateCapabilities(request: UpdateCapabilitiesRequest, _signal?: AbortSignal): Promise<AppResult>;
    inspectInstallSource(request: InspectInstallSourceRequest, _signal?: AbortSignal): Promise<InstallPreviewPayload>;
    confirmInstallApp(request: ConfirmInstallAppRequest, _signal?: AbortSignal): Promise<AppResult>;
    cancelInstallStaging(request: CancelInstallStagingRequest, _signal?: AbortSignal): Promise<CancelInstallStagingResult>;
    checkAppUpdate(request: CheckAppUpdateRequest, _signal?: AbortSignal): Promise<CheckAppUpdateResult>;
    updateInstalledApp(request: UpdateInstalledAppRequest, _signal?: AbortSignal): Promise<AppResult>;
    listBuiltinApps(_signal?: AbortSignal): Promise<ListBuiltinAppsResult>;
    installBuiltinApp(request: InstallBuiltinAppRequest, _signal?: AbortSignal): Promise<AppResult>;
    pickLocalInstallPath(request: PickLocalInstallPathRequest, _signal?: AbortSignal): Promise<PickLocalInstallPathResult>;
    getAppSettings(request: GetAppSettingsRequest, _signal?: AbortSignal): Promise<GetAppSettingsResult>;
    updateAppSettings(request: UpdateAppSettingsRequest, _signal?: AbortSignal): Promise<UpdateAppSettingsResult>;
    startUpgradeApp(request: StartUpgradeAppRequest, _signal?: AbortSignal): Promise<StartUpgradeAppResult>;
    resetAppToUpstream(request: ResetAppToUpstreamRequest, _signal?: AbortSignal): Promise<ResetAppToUpstreamResult>;
    dismissPendingUpgrade(request: DismissPendingUpgradeRequest, _signal?: AbortSignal): Promise<DismissPendingUpgradeResult>;
    generateSmartRecommendations(request?: GenerateSmartRecommendationsRequest, signal?: AbortSignal): Promise<GenerateSmartRecommendationsResult>;
}
export declare class AppCenterCapabilitiesService extends TypertRemoteService {
    private readonly deps;
    constructor(ctx: Context, deps: AppCenterRuntimeDeps);
    listCatalog(request?: ListCapabilityCatalogRequest, _signal?: AbortSignal): Promise<ListCapabilityCatalogResult>;
    listCapabilities(request?: ListCapabilitiesRequest, _signal?: AbortSignal): Promise<ListCapabilitiesResult>;
    getCapabilitySchema(request: GetCapabilitySchemaRequest, _signal?: AbortSignal): Promise<GetCapabilitySchemaResult>;
    invokeCapability(request: InvokeCapabilityRequest, signal?: AbortSignal): Promise<CapabilityInvokeResult>;
    getPolicy(request: GetCapabilityPolicyRequest, _signal?: AbortSignal): Promise<GetCapabilityPolicyResult>;
    updatePolicy(request: UpdateCapabilityPolicyRequest, _signal?: AbortSignal): Promise<UpdateCapabilityPolicyResult>;
}
export declare class AppCenterBuildsService extends TypertRemoteService {
    private readonly deps;
    constructor(ctx: Context, deps: AppCenterRuntimeDeps);
    startCreate(request: StartCreateRequest, _signal?: AbortSignal): Promise<StartCreateResult>;
    startHubChat(request: StartHubChatRequest, _signal?: AbortSignal): Promise<StartHubChatResult>;
    listHubSessions(signal?: AbortSignal): Promise<ListHubSessionsResult>;
    updateHubSession(request: UpdateHubSessionRequest, _signal?: AbortSignal): Promise<UpdateHubSessionResult>;
    deleteHubSession(request: DeleteHubSessionRequest, _signal?: AbortSignal): Promise<DeleteHubSessionResult>;
    startIterate(request: StartIterateRequest, _signal?: AbortSignal): Promise<StartIterateResult>;
    openBuildPanel(request: OpenBuildPanelRequest, _signal?: AbortSignal): Promise<OpenBuildPanelResult>;
    getCreationPromptStatus(request: GetCreationPromptStatusRequest, signal?: AbortSignal): Promise<CreationPromptStatus>;
    readVisualFile(request: ReadVisualFileRequest, signal?: AbortSignal): Promise<ReadVisualFileResult>;
    getModelCatalog(_signal?: AbortSignal): Promise<ModelCatalogPayload>;
    selectSessionModel(request: SelectSessionModelRequest, _signal?: AbortSignal): Promise<SelectSessionModelResult>;
    listHiddenSessionIds(_signal?: AbortSignal): Promise<ListHiddenSessionIdsResult>;
}
export declare class AppCenterHelperService extends TypertRemoteService {
    private readonly deps;
    constructor(ctx: Context, deps: AppCenterRuntimeDeps);
    getHelperStatus(_signal?: AbortSignal): Promise<HelperStatusInfo>;
    ensureHelperInstalled(request?: EnsureHelperInstalledRequest, _signal?: AbortSignal): Promise<HelperStatusInfo>;
    listHotkeys(_signal?: AbortSignal): Promise<ListHotkeysResult>;
    setHotkey(request: SetHotkeyRequest, _signal?: AbortSignal): Promise<SetHotkeyResult>;
    removeHotkey(request: RemoveHotkeyRequest, _signal?: AbortSignal): Promise<RemoveHotkeyResult>;
    openAppFloating(request: OpenAppFloatingRequest, _signal?: AbortSignal): Promise<AppFloatingResult>;
    closeAppFloating(request: CloseAppFloatingRequest, _signal?: AbortSignal): Promise<AppFloatingResult>;
    testHotkey(request: TestHotkeyRequest, signal?: AbortSignal): Promise<TestHotkeyResult>;
    openHelperPermission(request: OpenHelperPermissionRequest, _signal?: AbortSignal): Promise<OpenHelperPermissionResult>;
    planHotkeyWorkflow(request: PlanHotkeyWorkflowRequest, signal?: AbortSignal): Promise<PlanHotkeyWorkflowResult>;
}
export declare class AppCenterSettingsService extends TypertRemoteService {
    private readonly deps;
    constructor(ctx: Context, deps: AppCenterRuntimeDeps);
    getState(signal?: AbortSignal): Promise<AppCenterStatePayload>;
    setMode(request: SetModeRequest, _signal?: AbortSignal): Promise<SetModeResult>;
    completeOnboarding(request: CompleteOnboardingRequest, _signal?: AbortSignal): Promise<CompleteOnboardingResult>;
    setPluginScopes(request: SetPluginScopesRequest, _signal?: AbortSignal): Promise<SetPluginScopesResult>;
    setAppModels(request: SetAppModelsRequest, _signal?: AbortSignal): Promise<SetAppModelsResult>;
    setLlmMaxConcurrency(request: SetLlmMaxConcurrencyRequest, _signal?: AbortSignal): Promise<SetLlmMaxConcurrencyResult>;
    setDefaultCuaPolicy(request: SetDefaultCuaPolicyRequest, _signal?: AbortSignal): Promise<SetDefaultCuaPolicyResult>;
    resolveApproval(request: ResolveApprovalRequest, _signal?: AbortSignal): Promise<ResolveApprovalResult>;
    syncVoiceRemote(_signal?: AbortSignal): Promise<SyncVoiceRemoteResult>;
    openPathInFinder(request: OpenPathInFinderRequest, _signal?: AbortSignal): Promise<OpenPathInFinderResult>;
    runDiagnostics(_signal?: AbortSignal): Promise<DiagnosticsReport>;
    autoFixDiagnostics(request?: AutoFixDiagnosticsRequest, _signal?: AbortSignal): Promise<AutoFixDiagnosticsResult>;
    consumePendingNav(_signal?: AbortSignal): Promise<ConsumePendingNavResult>;
    watchEvents(signal?: AbortSignal): RemoteStream<AppCenterStreamEvent>;
}
export declare class AppCenterService extends Service {
    readonly apps: AppCenterAppsService;
    readonly builds: AppCenterBuildsService;
    readonly helper: AppCenterHelperService;
    readonly settings: AppCenterSettingsService;
    readonly capabilitiesService: AppCenterCapabilitiesService;
    readonly capabilities: AppCapabilitiesManager;
    readonly events: AppCenterEventHub;
    private readonly deps;
    constructor(ctx: Context, deps: AppCenterRuntimeDeps, domains: {
        apps: AppCenterAppsService;
        builds: AppCenterBuildsService;
        helper: AppCenterHelperService;
        settings: AppCenterSettingsService;
        capabilitiesService: AppCenterCapabilitiesService;
    });
    completeLlm(options: DirectLlmRequestOptions): Promise<DirectLlmCompleteResult>;
    streamLlm(options: DirectLlmRequestOptions, onChunk?: (chunk: Record<string, unknown>) => void): Promise<DirectLlmCompleteResult>;
    registerInstallSourceProvider(provider: InstallSourceProvider): () => void;
    registerLifecycleHook(hook: AppLifecycleHook): () => void;
    registerScreenshotAction(spec: HostScreenshotActionSpec): () => void;
    registerAppPlugin(spec: AppPluginRegistrationSpec): Promise<SyncPluginPackageResult>;
}
