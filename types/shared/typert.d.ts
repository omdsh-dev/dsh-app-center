import type { RemoteResult, RemoteStreamHandle, TypertRemoteInfo, TypertRemoteMethod, TypertRemoteSpec } from '@deepseek-ai/dsh-typert-protocol';
import type { TypertContribution } from '@deepseek-ai/dsh-typert-registry';
import type { AppCenterStatePayload, AppCenterStreamEvent, AppDetail, AppFloatingResult, AppResult, AutoFixDiagnosticsRequest, AutoFixDiagnosticsResult, CancelInstallStagingRequest, CancelInstallStagingResult, CapabilityInvokeResult, CheckAppUpdateRequest, CheckAppUpdateResult, CloseAppFloatingRequest, CompleteOnboardingRequest, CompleteOnboardingResult, ConfirmInstallAppRequest, ConsumePendingNavResult, CreationPromptStatus, DeleteAppRequest, DeleteAppResult, DeleteHubSessionRequest, DeleteHubSessionResult, DiagnosticsReport, DismissPendingUpgradeRequest, DismissPendingUpgradeResult, EnsureHelperInstalledRequest, GenerateSmartRecommendationsRequest, GenerateSmartRecommendationsResult, GetAppRequest, GetAppSettingsRequest, GetAppSettingsResult, GetCapabilityPolicyRequest, GetCapabilityPolicyResult, GetCapabilitySchemaRequest, GetCapabilitySchemaResult, GetCreationPromptStatusRequest, HelperStatusInfo, InspectInstallSourceRequest, InstallBuiltinAppRequest, InstallPreviewPayload, InvokeCapabilityRequest, LaunchAppRequest, LaunchAppResult, ListAppsResult, ListBuiltinAppsResult, ListCapabilitiesRequest, ListCapabilitiesResult, ListCapabilityCatalogRequest, ListCapabilityCatalogResult, ListHiddenSessionIdsResult, ListHotkeysResult, ListHubSessionsResult, ModelCatalogPayload, OpenAppFloatingRequest, OpenBuildPanelRequest, OpenBuildPanelResult, OpenHelperPermissionRequest, OpenHelperPermissionResult, OpenPathInFinderRequest, OpenPathInFinderResult, PickLocalInstallPathRequest, PickLocalInstallPathResult, PlanHotkeyWorkflowRequest, PlanHotkeyWorkflowResult, QuitAppRequest, QuitAppResult, ReadVisualFileRequest, ReadVisualFileResult, RemoveHotkeyRequest, RemoveHotkeyResult, RepackAppRequest, RepackAppResult, ResetAppToUpstreamRequest, ResetAppToUpstreamResult, ResolveApprovalRequest, ResolveApprovalResult, SelectSessionModelRequest, SelectSessionModelResult, SetAppModelsRequest, SetAppModelsResult, SetDefaultCuaPolicyRequest, SetDefaultCuaPolicyResult, SetHotkeyRequest, SetHotkeyResult, SetLlmMaxConcurrencyRequest, SetLlmMaxConcurrencyResult, SetModeRequest, SetModeResult, SetPluginScopesRequest, SetPluginScopesResult, StartCreateRequest, StartCreateResult, StartHubChatRequest, StartHubChatResult, StartIterateRequest, StartIterateResult, StartUpgradeAppRequest, StartUpgradeAppResult, SyncVoiceRemoteResult, TestHotkeyRequest, TestHotkeyResult, UpdateAppMetaRequest, UpdateAppSettingsRequest, UpdateAppSettingsResult, UpdateCapabilitiesRequest, UpdateCapabilityPolicyRequest, UpdateCapabilityPolicyResult, UpdateHubSessionRequest, UpdateHubSessionResult, UpdateInstalledAppRequest } from './types.js';
export declare const APP_CENTER_PACKAGE_NAME = "dsh-app-center";
declare module '@deepseek-ai/dsh-typert-protocol' {
    interface RemoteErrorDetailsMap {
        'app-center/forbidden': {
            readonly reason?: string;
        };
        'app-center/bad-request': {
            readonly field?: string;
        };
        'app-center/not-found': {
            readonly appId?: string;
            readonly approvalId?: string;
            readonly action?: string;
        };
        'app-center/unavailable': {
            readonly service?: string;
        };
        'app-center/capability-failed': {
            readonly appId?: string;
            readonly action?: string;
        };
        'app-center/capability-timeout': {
            readonly appId?: string;
            readonly action?: string;
            readonly timeoutMs?: number;
        };
        'app-center/internal': {
            readonly detail?: string;
        };
    }
    interface TypertRemoteNamespaceAppCenterApps {
        listApps: (signal?: AbortSignal) => Promise<RemoteResult<ListAppsResult>>;
        getApp: (request: GetAppRequest, signal?: AbortSignal) => Promise<RemoteResult<AppDetail>>;
        launchApp: (request: LaunchAppRequest, signal?: AbortSignal) => Promise<RemoteResult<LaunchAppResult>>;
        quitApp: (request: QuitAppRequest, signal?: AbortSignal) => Promise<RemoteResult<QuitAppResult>>;
        repackApp: (request: RepackAppRequest, signal?: AbortSignal) => Promise<RemoteResult<RepackAppResult>>;
        deleteApp: (request: DeleteAppRequest, signal?: AbortSignal) => Promise<RemoteResult<DeleteAppResult>>;
        updateAppMeta: (request: UpdateAppMetaRequest, signal?: AbortSignal) => Promise<RemoteResult<AppResult>>;
        updateCapabilities: (request: UpdateCapabilitiesRequest, signal?: AbortSignal) => Promise<RemoteResult<AppResult>>;
        inspectInstallSource: (request: InspectInstallSourceRequest, signal?: AbortSignal) => Promise<RemoteResult<InstallPreviewPayload>>;
        confirmInstallApp: (request: ConfirmInstallAppRequest, signal?: AbortSignal) => Promise<RemoteResult<AppResult>>;
        cancelInstallStaging: (request: CancelInstallStagingRequest, signal?: AbortSignal) => Promise<RemoteResult<CancelInstallStagingResult>>;
        checkAppUpdate: (request: CheckAppUpdateRequest, signal?: AbortSignal) => Promise<RemoteResult<CheckAppUpdateResult>>;
        updateInstalledApp: (request: UpdateInstalledAppRequest, signal?: AbortSignal) => Promise<RemoteResult<AppResult>>;
        listBuiltinApps: (signal?: AbortSignal) => Promise<RemoteResult<ListBuiltinAppsResult>>;
        installBuiltinApp: (request: InstallBuiltinAppRequest, signal?: AbortSignal) => Promise<RemoteResult<AppResult>>;
        pickLocalInstallPath: (request: PickLocalInstallPathRequest, signal?: AbortSignal) => Promise<RemoteResult<PickLocalInstallPathResult>>;
        getAppSettings: (request: GetAppSettingsRequest, signal?: AbortSignal) => Promise<RemoteResult<GetAppSettingsResult>>;
        updateAppSettings: (request: UpdateAppSettingsRequest, signal?: AbortSignal) => Promise<RemoteResult<UpdateAppSettingsResult>>;
        startUpgradeApp: (request: StartUpgradeAppRequest, signal?: AbortSignal) => Promise<RemoteResult<StartUpgradeAppResult>>;
        resetAppToUpstream: (request: ResetAppToUpstreamRequest, signal?: AbortSignal) => Promise<RemoteResult<ResetAppToUpstreamResult>>;
        dismissPendingUpgrade: (request: DismissPendingUpgradeRequest, signal?: AbortSignal) => Promise<RemoteResult<DismissPendingUpgradeResult>>;
        generateSmartRecommendations: (request?: GenerateSmartRecommendationsRequest, signal?: AbortSignal) => Promise<RemoteResult<GenerateSmartRecommendationsResult>>;
    }
    interface TypertRemoteNamespaceAppCenterCapabilities {
        listCatalog: (request?: ListCapabilityCatalogRequest, signal?: AbortSignal) => Promise<RemoteResult<ListCapabilityCatalogResult>>;
        listCapabilities: (request?: ListCapabilitiesRequest, signal?: AbortSignal) => Promise<RemoteResult<ListCapabilitiesResult>>;
        getCapabilitySchema: (request: GetCapabilitySchemaRequest, signal?: AbortSignal) => Promise<RemoteResult<GetCapabilitySchemaResult>>;
        invokeCapability: (request: InvokeCapabilityRequest, signal?: AbortSignal) => Promise<RemoteResult<CapabilityInvokeResult>>;
        getPolicy: (request: GetCapabilityPolicyRequest, signal?: AbortSignal) => Promise<RemoteResult<GetCapabilityPolicyResult>>;
        updatePolicy: (request: UpdateCapabilityPolicyRequest, signal?: AbortSignal) => Promise<RemoteResult<UpdateCapabilityPolicyResult>>;
    }
    interface TypertRemoteNamespaceAppCenterBuilds {
        startCreate: (request: StartCreateRequest, signal?: AbortSignal) => Promise<RemoteResult<StartCreateResult>>;
        startHubChat: (request: StartHubChatRequest, signal?: AbortSignal) => Promise<RemoteResult<StartHubChatResult>>;
        listHubSessions: (signal?: AbortSignal) => Promise<RemoteResult<ListHubSessionsResult>>;
        updateHubSession: (request: UpdateHubSessionRequest, signal?: AbortSignal) => Promise<RemoteResult<UpdateHubSessionResult>>;
        deleteHubSession: (request: DeleteHubSessionRequest, signal?: AbortSignal) => Promise<RemoteResult<DeleteHubSessionResult>>;
        startIterate: (request: StartIterateRequest, signal?: AbortSignal) => Promise<RemoteResult<StartIterateResult>>;
        openBuildPanel: (request: OpenBuildPanelRequest, signal?: AbortSignal) => Promise<RemoteResult<OpenBuildPanelResult>>;
        getCreationPromptStatus: (request: GetCreationPromptStatusRequest, signal?: AbortSignal) => Promise<RemoteResult<CreationPromptStatus>>;
        readVisualFile: (request: ReadVisualFileRequest, signal?: AbortSignal) => Promise<RemoteResult<ReadVisualFileResult>>;
        getModelCatalog: (signal?: AbortSignal) => Promise<RemoteResult<ModelCatalogPayload>>;
        selectSessionModel: (request: SelectSessionModelRequest, signal?: AbortSignal) => Promise<RemoteResult<SelectSessionModelResult>>;
        listHiddenSessionIds: (signal?: AbortSignal) => Promise<RemoteResult<ListHiddenSessionIdsResult>>;
    }
    interface TypertRemoteNamespaceAppCenterHelper {
        getHelperStatus: (signal?: AbortSignal) => Promise<RemoteResult<HelperStatusInfo>>;
        ensureHelperInstalled: (request: EnsureHelperInstalledRequest, signal?: AbortSignal) => Promise<RemoteResult<HelperStatusInfo>>;
        listHotkeys: (signal?: AbortSignal) => Promise<RemoteResult<ListHotkeysResult>>;
        setHotkey: (request: SetHotkeyRequest, signal?: AbortSignal) => Promise<RemoteResult<SetHotkeyResult>>;
        removeHotkey: (request: RemoveHotkeyRequest, signal?: AbortSignal) => Promise<RemoteResult<RemoveHotkeyResult>>;
        openAppFloating: (request: OpenAppFloatingRequest, signal?: AbortSignal) => Promise<RemoteResult<AppFloatingResult>>;
        closeAppFloating: (request: CloseAppFloatingRequest, signal?: AbortSignal) => Promise<RemoteResult<AppFloatingResult>>;
        planHotkeyWorkflow: (request: PlanHotkeyWorkflowRequest, signal?: AbortSignal) => Promise<RemoteResult<PlanHotkeyWorkflowResult>>;
        testHotkey: (request: TestHotkeyRequest, signal?: AbortSignal) => Promise<RemoteResult<TestHotkeyResult>>;
        openHelperPermission: (request: OpenHelperPermissionRequest, signal?: AbortSignal) => Promise<RemoteResult<OpenHelperPermissionResult>>;
    }
    interface TypertRemoteNamespaceAppCenterSettings {
        getState: (signal?: AbortSignal) => Promise<RemoteResult<AppCenterStatePayload>>;
        setMode: (request: SetModeRequest, signal?: AbortSignal) => Promise<RemoteResult<SetModeResult>>;
        completeOnboarding: (request: CompleteOnboardingRequest, signal?: AbortSignal) => Promise<RemoteResult<CompleteOnboardingResult>>;
        setPluginScopes: (request: SetPluginScopesRequest, signal?: AbortSignal) => Promise<RemoteResult<SetPluginScopesResult>>;
        setAppModels: (request: SetAppModelsRequest, signal?: AbortSignal) => Promise<RemoteResult<SetAppModelsResult>>;
        setLlmMaxConcurrency: (request: SetLlmMaxConcurrencyRequest, signal?: AbortSignal) => Promise<RemoteResult<SetLlmMaxConcurrencyResult>>;
        setDefaultCuaPolicy: (request: SetDefaultCuaPolicyRequest, signal?: AbortSignal) => Promise<RemoteResult<SetDefaultCuaPolicyResult>>;
        resolveApproval: (request: ResolveApprovalRequest, signal?: AbortSignal) => Promise<RemoteResult<ResolveApprovalResult>>;
        syncVoiceRemote: (signal?: AbortSignal) => Promise<RemoteResult<SyncVoiceRemoteResult>>;
        openPathInFinder: (request: OpenPathInFinderRequest, signal?: AbortSignal) => Promise<RemoteResult<OpenPathInFinderResult>>;
        runDiagnostics: (signal?: AbortSignal) => Promise<RemoteResult<DiagnosticsReport>>;
        autoFixDiagnostics: (request: AutoFixDiagnosticsRequest, signal?: AbortSignal) => Promise<RemoteResult<AutoFixDiagnosticsResult>>;
        consumePendingNav: (signal?: AbortSignal) => Promise<RemoteResult<ConsumePendingNavResult>>;
        watchEvents: (signal?: AbortSignal) => RemoteStreamHandle<AppCenterStreamEvent, never>;
    }
    interface TypertRemoteMap {
        'appCenterApps/listApps': TypertRemoteNamespaceAppCenterApps['listApps'];
        'appCenterApps/getApp': TypertRemoteNamespaceAppCenterApps['getApp'];
        'appCenterApps/launchApp': TypertRemoteNamespaceAppCenterApps['launchApp'];
        'appCenterApps/quitApp': TypertRemoteNamespaceAppCenterApps['quitApp'];
        'appCenterApps/repackApp': TypertRemoteNamespaceAppCenterApps['repackApp'];
        'appCenterApps/deleteApp': TypertRemoteNamespaceAppCenterApps['deleteApp'];
        'appCenterApps/updateAppMeta': TypertRemoteNamespaceAppCenterApps['updateAppMeta'];
        'appCenterApps/updateCapabilities': TypertRemoteNamespaceAppCenterApps['updateCapabilities'];
        'appCenterApps/inspectInstallSource': TypertRemoteNamespaceAppCenterApps['inspectInstallSource'];
        'appCenterApps/confirmInstallApp': TypertRemoteNamespaceAppCenterApps['confirmInstallApp'];
        'appCenterApps/cancelInstallStaging': TypertRemoteNamespaceAppCenterApps['cancelInstallStaging'];
        'appCenterApps/checkAppUpdate': TypertRemoteNamespaceAppCenterApps['checkAppUpdate'];
        'appCenterApps/updateInstalledApp': TypertRemoteNamespaceAppCenterApps['updateInstalledApp'];
        'appCenterApps/listBuiltinApps': TypertRemoteNamespaceAppCenterApps['listBuiltinApps'];
        'appCenterApps/installBuiltinApp': TypertRemoteNamespaceAppCenterApps['installBuiltinApp'];
        'appCenterApps/pickLocalInstallPath': TypertRemoteNamespaceAppCenterApps['pickLocalInstallPath'];
        'appCenterApps/getAppSettings': TypertRemoteNamespaceAppCenterApps['getAppSettings'];
        'appCenterApps/updateAppSettings': TypertRemoteNamespaceAppCenterApps['updateAppSettings'];
        'appCenterApps/startUpgradeApp': TypertRemoteNamespaceAppCenterApps['startUpgradeApp'];
        'appCenterApps/resetAppToUpstream': TypertRemoteNamespaceAppCenterApps['resetAppToUpstream'];
        'appCenterApps/dismissPendingUpgrade': TypertRemoteNamespaceAppCenterApps['dismissPendingUpgrade'];
        'appCenterApps/generateSmartRecommendations': TypertRemoteNamespaceAppCenterApps['generateSmartRecommendations'];
        'appCenterCapabilities/listCatalog': TypertRemoteNamespaceAppCenterCapabilities['listCatalog'];
        'appCenterCapabilities/listCapabilities': TypertRemoteNamespaceAppCenterCapabilities['listCapabilities'];
        'appCenterCapabilities/getCapabilitySchema': TypertRemoteNamespaceAppCenterCapabilities['getCapabilitySchema'];
        'appCenterCapabilities/invokeCapability': TypertRemoteNamespaceAppCenterCapabilities['invokeCapability'];
        'appCenterCapabilities/getPolicy': TypertRemoteNamespaceAppCenterCapabilities['getPolicy'];
        'appCenterCapabilities/updatePolicy': TypertRemoteNamespaceAppCenterCapabilities['updatePolicy'];
        'appCenterBuilds/startCreate': TypertRemoteNamespaceAppCenterBuilds['startCreate'];
        'appCenterBuilds/startHubChat': TypertRemoteNamespaceAppCenterBuilds['startHubChat'];
        'appCenterBuilds/listHubSessions': TypertRemoteNamespaceAppCenterBuilds['listHubSessions'];
        'appCenterBuilds/updateHubSession': TypertRemoteNamespaceAppCenterBuilds['updateHubSession'];
        'appCenterBuilds/deleteHubSession': TypertRemoteNamespaceAppCenterBuilds['deleteHubSession'];
        'appCenterBuilds/startIterate': TypertRemoteNamespaceAppCenterBuilds['startIterate'];
        'appCenterBuilds/openBuildPanel': TypertRemoteNamespaceAppCenterBuilds['openBuildPanel'];
        'appCenterBuilds/getCreationPromptStatus': TypertRemoteNamespaceAppCenterBuilds['getCreationPromptStatus'];
        'appCenterBuilds/readVisualFile': TypertRemoteNamespaceAppCenterBuilds['readVisualFile'];
        'appCenterBuilds/getModelCatalog': TypertRemoteNamespaceAppCenterBuilds['getModelCatalog'];
        'appCenterBuilds/selectSessionModel': TypertRemoteNamespaceAppCenterBuilds['selectSessionModel'];
        'appCenterBuilds/listHiddenSessionIds': TypertRemoteNamespaceAppCenterBuilds['listHiddenSessionIds'];
        'appCenterHelper/getHelperStatus': TypertRemoteNamespaceAppCenterHelper['getHelperStatus'];
        'appCenterHelper/ensureHelperInstalled': TypertRemoteNamespaceAppCenterHelper['ensureHelperInstalled'];
        'appCenterHelper/listHotkeys': TypertRemoteNamespaceAppCenterHelper['listHotkeys'];
        'appCenterHelper/setHotkey': TypertRemoteNamespaceAppCenterHelper['setHotkey'];
        'appCenterHelper/removeHotkey': TypertRemoteNamespaceAppCenterHelper['removeHotkey'];
        'appCenterHelper/openAppFloating': TypertRemoteNamespaceAppCenterHelper['openAppFloating'];
        'appCenterHelper/closeAppFloating': TypertRemoteNamespaceAppCenterHelper['closeAppFloating'];
        'appCenterHelper/planHotkeyWorkflow': TypertRemoteNamespaceAppCenterHelper['planHotkeyWorkflow'];
        'appCenterHelper/testHotkey': TypertRemoteNamespaceAppCenterHelper['testHotkey'];
        'appCenterHelper/openHelperPermission': TypertRemoteNamespaceAppCenterHelper['openHelperPermission'];
        'appCenterSettings/getState': TypertRemoteNamespaceAppCenterSettings['getState'];
        'appCenterSettings/setMode': TypertRemoteNamespaceAppCenterSettings['setMode'];
        'appCenterSettings/completeOnboarding': TypertRemoteNamespaceAppCenterSettings['completeOnboarding'];
        'appCenterSettings/setPluginScopes': TypertRemoteNamespaceAppCenterSettings['setPluginScopes'];
        'appCenterSettings/setAppModels': TypertRemoteNamespaceAppCenterSettings['setAppModels'];
        'appCenterSettings/setLlmMaxConcurrency': TypertRemoteNamespaceAppCenterSettings['setLlmMaxConcurrency'];
        'appCenterSettings/setDefaultCuaPolicy': TypertRemoteNamespaceAppCenterSettings['setDefaultCuaPolicy'];
        'appCenterSettings/resolveApproval': TypertRemoteNamespaceAppCenterSettings['resolveApproval'];
        'appCenterSettings/syncVoiceRemote': TypertRemoteNamespaceAppCenterSettings['syncVoiceRemote'];
        'appCenterSettings/openPathInFinder': TypertRemoteNamespaceAppCenterSettings['openPathInFinder'];
        'appCenterSettings/runDiagnostics': TypertRemoteNamespaceAppCenterSettings['runDiagnostics'];
        'appCenterSettings/autoFixDiagnostics': TypertRemoteNamespaceAppCenterSettings['autoFixDiagnostics'];
        'appCenterSettings/consumePendingNav': TypertRemoteNamespaceAppCenterSettings['consumePendingNav'];
        'appCenterSettings/watchEvents': TypertRemoteNamespaceAppCenterSettings['watchEvents'];
    }
    interface TypertRemoteNamespaceMap {
        appCenterApps: TypertRemoteNamespaceAppCenterApps;
        appCenterBuilds: TypertRemoteNamespaceAppCenterBuilds;
        appCenterHelper: TypertRemoteNamespaceAppCenterHelper;
        appCenterSettings: TypertRemoteNamespaceAppCenterSettings;
        appCenterCapabilities: TypertRemoteNamespaceAppCenterCapabilities;
    }
}
export declare const APP_CENTER_REMOTE_SPEC: TypertRemoteSpec;
export type AppCenterRemoteMethods = {
    readonly 'appCenterApps/listApps': TypertRemoteMethod<Record<string, never>, ListAppsResult>;
    readonly 'appCenterApps/getApp': TypertRemoteMethod<{
        readonly request: GetAppRequest;
    }, AppDetail>;
    readonly 'appCenterApps/launchApp': TypertRemoteMethod<{
        readonly request: LaunchAppRequest;
    }, LaunchAppResult>;
    readonly 'appCenterApps/quitApp': TypertRemoteMethod<{
        readonly request: QuitAppRequest;
    }, QuitAppResult>;
    readonly 'appCenterApps/repackApp': TypertRemoteMethod<{
        readonly request: RepackAppRequest;
    }, RepackAppResult>;
    readonly 'appCenterApps/deleteApp': TypertRemoteMethod<{
        readonly request: DeleteAppRequest;
    }, DeleteAppResult>;
    readonly 'appCenterApps/updateAppMeta': TypertRemoteMethod<{
        readonly request: UpdateAppMetaRequest;
    }, AppResult>;
    readonly 'appCenterApps/updateCapabilities': TypertRemoteMethod<{
        readonly request: UpdateCapabilitiesRequest;
    }, AppResult>;
    readonly 'appCenterApps/inspectInstallSource': TypertRemoteMethod<{
        readonly request: InspectInstallSourceRequest;
    }, InstallPreviewPayload>;
    readonly 'appCenterApps/confirmInstallApp': TypertRemoteMethod<{
        readonly request: ConfirmInstallAppRequest;
    }, AppResult>;
    readonly 'appCenterApps/cancelInstallStaging': TypertRemoteMethod<{
        readonly request: CancelInstallStagingRequest;
    }, CancelInstallStagingResult>;
    readonly 'appCenterApps/checkAppUpdate': TypertRemoteMethod<{
        readonly request: CheckAppUpdateRequest;
    }, CheckAppUpdateResult>;
    readonly 'appCenterApps/updateInstalledApp': TypertRemoteMethod<{
        readonly request: UpdateInstalledAppRequest;
    }, AppResult>;
    readonly 'appCenterApps/listBuiltinApps': TypertRemoteMethod<Record<string, never>, ListBuiltinAppsResult>;
    readonly 'appCenterApps/installBuiltinApp': TypertRemoteMethod<{
        readonly request: InstallBuiltinAppRequest;
    }, AppResult>;
    readonly 'appCenterApps/pickLocalInstallPath': TypertRemoteMethod<{
        readonly request: PickLocalInstallPathRequest;
    }, PickLocalInstallPathResult>;
    readonly 'appCenterApps/getAppSettings': TypertRemoteMethod<{
        readonly request: GetAppSettingsRequest;
    }, GetAppSettingsResult>;
    readonly 'appCenterApps/updateAppSettings': TypertRemoteMethod<{
        readonly request: UpdateAppSettingsRequest;
    }, UpdateAppSettingsResult>;
    readonly 'appCenterApps/startUpgradeApp': TypertRemoteMethod<{
        readonly request: StartUpgradeAppRequest;
    }, StartUpgradeAppResult>;
    readonly 'appCenterApps/resetAppToUpstream': TypertRemoteMethod<{
        readonly request: ResetAppToUpstreamRequest;
    }, ResetAppToUpstreamResult>;
    readonly 'appCenterApps/dismissPendingUpgrade': TypertRemoteMethod<{
        readonly request: DismissPendingUpgradeRequest;
    }, DismissPendingUpgradeResult>;
    readonly 'appCenterApps/generateSmartRecommendations': TypertRemoteMethod<{
        readonly request?: GenerateSmartRecommendationsRequest;
    }, GenerateSmartRecommendationsResult>;
    readonly 'appCenterCapabilities/listCatalog': TypertRemoteMethod<{
        readonly request?: ListCapabilityCatalogRequest;
    }, ListCapabilityCatalogResult>;
    readonly 'appCenterCapabilities/listCapabilities': TypertRemoteMethod<{
        readonly request?: ListCapabilitiesRequest;
    }, ListCapabilitiesResult>;
    readonly 'appCenterCapabilities/getCapabilitySchema': TypertRemoteMethod<{
        readonly request: GetCapabilitySchemaRequest;
    }, GetCapabilitySchemaResult>;
    readonly 'appCenterCapabilities/invokeCapability': TypertRemoteMethod<{
        readonly request: InvokeCapabilityRequest;
    }, CapabilityInvokeResult>;
    readonly 'appCenterCapabilities/getPolicy': TypertRemoteMethod<{
        readonly request: GetCapabilityPolicyRequest;
    }, GetCapabilityPolicyResult>;
    readonly 'appCenterCapabilities/updatePolicy': TypertRemoteMethod<{
        readonly request: UpdateCapabilityPolicyRequest;
    }, UpdateCapabilityPolicyResult>;
    readonly 'appCenterBuilds/startCreate': TypertRemoteMethod<{
        readonly request: StartCreateRequest;
    }, StartCreateResult>;
    readonly 'appCenterBuilds/startHubChat': TypertRemoteMethod<{
        readonly request: StartHubChatRequest;
    }, StartHubChatResult>;
    readonly 'appCenterBuilds/listHubSessions': TypertRemoteMethod<Record<string, never>, ListHubSessionsResult>;
    readonly 'appCenterBuilds/updateHubSession': TypertRemoteMethod<{
        readonly request: UpdateHubSessionRequest;
    }, UpdateHubSessionResult>;
    readonly 'appCenterBuilds/deleteHubSession': TypertRemoteMethod<{
        readonly request: DeleteHubSessionRequest;
    }, DeleteHubSessionResult>;
    readonly 'appCenterBuilds/startIterate': TypertRemoteMethod<{
        readonly request: StartIterateRequest;
    }, StartIterateResult>;
    readonly 'appCenterBuilds/openBuildPanel': TypertRemoteMethod<{
        readonly request: OpenBuildPanelRequest;
    }, OpenBuildPanelResult>;
    readonly 'appCenterBuilds/getCreationPromptStatus': TypertRemoteMethod<{
        readonly request: GetCreationPromptStatusRequest;
    }, CreationPromptStatus>;
    readonly 'appCenterBuilds/readVisualFile': TypertRemoteMethod<{
        readonly request: ReadVisualFileRequest;
    }, ReadVisualFileResult>;
    readonly 'appCenterBuilds/getModelCatalog': TypertRemoteMethod<Record<string, never>, ModelCatalogPayload>;
    readonly 'appCenterBuilds/selectSessionModel': TypertRemoteMethod<{
        readonly request: SelectSessionModelRequest;
    }, SelectSessionModelResult>;
    readonly 'appCenterBuilds/listHiddenSessionIds': TypertRemoteMethod<Record<string, never>, ListHiddenSessionIdsResult>;
    readonly 'appCenterHelper/getHelperStatus': TypertRemoteMethod<Record<string, never>, HelperStatusInfo>;
    readonly 'appCenterHelper/ensureHelperInstalled': TypertRemoteMethod<{
        readonly request?: EnsureHelperInstalledRequest;
    }, HelperStatusInfo>;
    readonly 'appCenterHelper/listHotkeys': TypertRemoteMethod<Record<string, never>, ListHotkeysResult>;
    readonly 'appCenterHelper/setHotkey': TypertRemoteMethod<{
        readonly request: SetHotkeyRequest;
    }, SetHotkeyResult>;
    readonly 'appCenterHelper/removeHotkey': TypertRemoteMethod<{
        readonly request: RemoveHotkeyRequest;
    }, RemoveHotkeyResult>;
    readonly 'appCenterHelper/openAppFloating': TypertRemoteMethod<{
        readonly request: OpenAppFloatingRequest;
    }, AppFloatingResult>;
    readonly 'appCenterHelper/closeAppFloating': TypertRemoteMethod<{
        readonly request: CloseAppFloatingRequest;
    }, AppFloatingResult>;
    readonly 'appCenterHelper/planHotkeyWorkflow': TypertRemoteMethod<{
        readonly request: PlanHotkeyWorkflowRequest;
    }, PlanHotkeyWorkflowResult>;
    readonly 'appCenterHelper/testHotkey': TypertRemoteMethod<{
        readonly request: TestHotkeyRequest;
    }, TestHotkeyResult>;
    readonly 'appCenterHelper/openHelperPermission': TypertRemoteMethod<{
        readonly request: OpenHelperPermissionRequest;
    }, OpenHelperPermissionResult>;
    readonly 'appCenterSettings/getState': TypertRemoteMethod<Record<string, never>, AppCenterStatePayload>;
    readonly 'appCenterSettings/setMode': TypertRemoteMethod<{
        readonly request: SetModeRequest;
    }, SetModeResult>;
    readonly 'appCenterSettings/completeOnboarding': TypertRemoteMethod<{
        readonly request: CompleteOnboardingRequest;
    }, CompleteOnboardingResult>;
    readonly 'appCenterSettings/setPluginScopes': TypertRemoteMethod<{
        readonly request: SetPluginScopesRequest;
    }, SetPluginScopesResult>;
    readonly 'appCenterSettings/setAppModels': TypertRemoteMethod<{
        readonly request: SetAppModelsRequest;
    }, SetAppModelsResult>;
    readonly 'appCenterSettings/setLlmMaxConcurrency': TypertRemoteMethod<{
        readonly request: SetLlmMaxConcurrencyRequest;
    }, SetLlmMaxConcurrencyResult>;
    readonly 'appCenterSettings/setDefaultCuaPolicy': TypertRemoteMethod<{
        readonly request: SetDefaultCuaPolicyRequest;
    }, SetDefaultCuaPolicyResult>;
    readonly 'appCenterSettings/resolveApproval': TypertRemoteMethod<{
        readonly request: ResolveApprovalRequest;
    }, ResolveApprovalResult>;
    readonly 'appCenterSettings/syncVoiceRemote': TypertRemoteMethod<Record<string, never>, SyncVoiceRemoteResult>;
    readonly 'appCenterSettings/openPathInFinder': TypertRemoteMethod<{
        readonly request: OpenPathInFinderRequest;
    }, OpenPathInFinderResult>;
    readonly 'appCenterSettings/runDiagnostics': TypertRemoteMethod<Record<string, never>, DiagnosticsReport>;
    readonly 'appCenterSettings/autoFixDiagnostics': TypertRemoteMethod<{
        readonly request?: AutoFixDiagnosticsRequest;
    }, AutoFixDiagnosticsResult>;
    readonly 'appCenterSettings/consumePendingNav': TypertRemoteMethod<Record<string, never>, ConsumePendingNavResult>;
    readonly 'appCenterSettings/watchEvents': TypertRemoteMethod<Record<string, never>, AppCenterStreamEvent, 'stream'>;
};
export declare const TYPERT_REMOTE: TypertRemoteInfo<AppCenterRemoteMethods>;
export declare const TYPERT: TypertContribution;
export default TYPERT_REMOTE;
