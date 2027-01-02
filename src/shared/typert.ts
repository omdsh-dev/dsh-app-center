/**
 * Official DSH Typert Host Contribution (`TYPERT`) & Client Remote Info (`TYPERT_REMOTE`)
 * for `dsh-app-center`'s 5 domain `TypertRemoteService` namespaces:
 *   - `appCenterApps`
 *   - `appCenterBuilds`
 *   - `appCenterHelper`
 *   - `appCenterSettings`
 *   - `appCenterCapabilities`
 */
import { z } from 'zod'
import { createTypertRemoteInfo } from '@deepseek-ai/dsh-typert-protocol/remote-info'
import type {
  RemoteResult,
  RemoteStreamHandle,
  TypertRemoteCodecSpec,
  TypertRemoteInfo,
  TypertRemoteMethod,
  TypertRemoteMethodSpec,
  TypertRemoteSpec,
} from '@deepseek-ai/dsh-typert-protocol'
import type { TypertContribution, TypertPackageModel } from '@deepseek-ai/dsh-typert-registry'
import * as S from './schemas.ts'
import type {
  AppCenterStatePayload,
  AppCenterStreamEvent,
  AppDetail,
  AppFloatingResult,
  AppResult,
  AutoFixDiagnosticsRequest,
  AutoFixDiagnosticsResult,
  CancelInstallStagingRequest,
  CancelInstallStagingResult,
  CapabilityInvokeResult,
  CheckAppUpdateRequest,
  CheckAppUpdateResult,
  CloseAppFloatingRequest,
  CompleteOnboardingRequest,
  CompleteOnboardingResult,
  ConfirmInstallAppRequest,
  ConsumePendingNavResult,
  CreationPromptStatus,
  DeleteAppRequest,
  DeleteAppResult,
  DeleteHubSessionRequest,
  DeleteHubSessionResult,
  DiagnosticsReport,
  DismissPendingUpgradeRequest,
  DismissPendingUpgradeResult,
  EnsureHelperInstalledRequest,
  GenerateSmartRecommendationsRequest,
  GenerateSmartRecommendationsResult,
  GetAppRequest,
  GetAppSettingsRequest,
  GetAppSettingsResult,
  GetCapabilityPolicyRequest,
  GetCapabilityPolicyResult,
  GetCapabilitySchemaRequest,
  GetCapabilitySchemaResult,
  GetCreationPromptStatusRequest,
  HelperStatusInfo,
  InspectInstallSourceRequest,
  InstallBuiltinAppRequest,
  InstallPreviewPayload,
  InvokeCapabilityRequest,
  LaunchAppRequest,
  LaunchAppResult,
  ListAppsResult,
  ListBuiltinAppsResult,
  ListCapabilitiesRequest,
  ListCapabilitiesResult,
  ListCapabilityCatalogRequest,
  ListCapabilityCatalogResult,
  ListHiddenSessionIdsResult,
  ListHotkeysResult,
  ListHubSessionsResult,
  ModelCatalogPayload,
  OpenAppFloatingRequest,
  OpenBuildPanelRequest,
  OpenBuildPanelResult,
  OpenHelperPermissionRequest,
  OpenHelperPermissionResult,
  OpenPathInFinderRequest,
  OpenPathInFinderResult,
  PickLocalInstallPathRequest,
  PickLocalInstallPathResult,
  PlanHotkeyWorkflowRequest,
  PlanHotkeyWorkflowResult,
  QuitAppRequest,
  QuitAppResult,
  ReadVisualFileRequest,
  ReadVisualFileResult,
  RemoveHotkeyRequest,
  RemoveHotkeyResult,
  RepackAppRequest,
  RepackAppResult,
  ResetAppToUpstreamRequest,
  ResetAppToUpstreamResult,
  ResolveApprovalRequest,
  ResolveApprovalResult,
  SelectSessionModelRequest,
  SelectSessionModelResult,
  SetAppModelsRequest,
  SetAppModelsResult,
  SetDefaultCuaPolicyRequest,
  SetDefaultCuaPolicyResult,
  SetHotkeyRequest,
  SetHotkeyResult,
  SetLlmMaxConcurrencyRequest,
  SetLlmMaxConcurrencyResult,
  SetModeRequest,
  SetModeResult,
  SetPluginScopesRequest,
  SetPluginScopesResult,
  StartCreateRequest,
  StartCreateResult,
  StartHubChatRequest,
  StartHubChatResult,
  StartIterateRequest,
  StartIterateResult,
  StartUpgradeAppRequest,
  StartUpgradeAppResult,
  SyncVoiceRemoteResult,
  TestHotkeyRequest,
  TestHotkeyResult,
  UpdateAppMetaRequest,
  UpdateAppSettingsRequest,
  UpdateAppSettingsResult,
  UpdateCapabilitiesRequest,
  UpdateCapabilityPolicyRequest,
  UpdateCapabilityPolicyResult,
  UpdateHubSessionRequest,
  UpdateHubSessionResult,
  UpdateInstalledAppRequest,
} from './types.ts'

export const APP_CENTER_PACKAGE_NAME = 'dsh-app-center'

/* ---------------- Protocol Module Augmentation ---------------- */

declare module '@deepseek-ai/dsh-typert-protocol' {
  interface RemoteErrorDetailsMap {
    'app-center/forbidden': { readonly reason?: string }
    'app-center/bad-request': { readonly field?: string }
    'app-center/not-found': { readonly appId?: string; readonly approvalId?: string; readonly action?: string }
    'app-center/unavailable': { readonly service?: string }
    'app-center/capability-failed': { readonly appId?: string; readonly action?: string }
    'app-center/capability-timeout': { readonly appId?: string; readonly action?: string; readonly timeoutMs?: number }
    'app-center/internal': { readonly detail?: string }
  }

  interface TypertRemoteNamespaceAppCenterApps {
    listApps: (signal?: AbortSignal) => Promise<RemoteResult<ListAppsResult>>
    getApp: (request: GetAppRequest, signal?: AbortSignal) => Promise<RemoteResult<AppDetail>>
    launchApp: (request: LaunchAppRequest, signal?: AbortSignal) => Promise<RemoteResult<LaunchAppResult>>
    quitApp: (request: QuitAppRequest, signal?: AbortSignal) => Promise<RemoteResult<QuitAppResult>>
    repackApp: (request: RepackAppRequest, signal?: AbortSignal) => Promise<RemoteResult<RepackAppResult>>
    deleteApp: (request: DeleteAppRequest, signal?: AbortSignal) => Promise<RemoteResult<DeleteAppResult>>
    updateAppMeta: (request: UpdateAppMetaRequest, signal?: AbortSignal) => Promise<RemoteResult<AppResult>>
    updateCapabilities: (request: UpdateCapabilitiesRequest, signal?: AbortSignal) => Promise<RemoteResult<AppResult>>
    inspectInstallSource: (request: InspectInstallSourceRequest, signal?: AbortSignal) => Promise<RemoteResult<InstallPreviewPayload>>
    confirmInstallApp: (request: ConfirmInstallAppRequest, signal?: AbortSignal) => Promise<RemoteResult<AppResult>>
    cancelInstallStaging: (request: CancelInstallStagingRequest, signal?: AbortSignal) => Promise<RemoteResult<CancelInstallStagingResult>>
    checkAppUpdate: (request: CheckAppUpdateRequest, signal?: AbortSignal) => Promise<RemoteResult<CheckAppUpdateResult>>
    updateInstalledApp: (request: UpdateInstalledAppRequest, signal?: AbortSignal) => Promise<RemoteResult<AppResult>>
    listBuiltinApps: (signal?: AbortSignal) => Promise<RemoteResult<ListBuiltinAppsResult>>
    installBuiltinApp: (request: InstallBuiltinAppRequest, signal?: AbortSignal) => Promise<RemoteResult<AppResult>>
    pickLocalInstallPath: (request: PickLocalInstallPathRequest, signal?: AbortSignal) => Promise<RemoteResult<PickLocalInstallPathResult>>
    getAppSettings: (request: GetAppSettingsRequest, signal?: AbortSignal) => Promise<RemoteResult<GetAppSettingsResult>>
    updateAppSettings: (request: UpdateAppSettingsRequest, signal?: AbortSignal) => Promise<RemoteResult<UpdateAppSettingsResult>>
    startUpgradeApp: (request: StartUpgradeAppRequest, signal?: AbortSignal) => Promise<RemoteResult<StartUpgradeAppResult>>
    resetAppToUpstream: (request: ResetAppToUpstreamRequest, signal?: AbortSignal) => Promise<RemoteResult<ResetAppToUpstreamResult>>
    dismissPendingUpgrade: (request: DismissPendingUpgradeRequest, signal?: AbortSignal) => Promise<RemoteResult<DismissPendingUpgradeResult>>
    generateSmartRecommendations: (request?: GenerateSmartRecommendationsRequest, signal?: AbortSignal) => Promise<RemoteResult<GenerateSmartRecommendationsResult>>
  }

  interface TypertRemoteNamespaceAppCenterCapabilities {
    listCatalog: (request?: ListCapabilityCatalogRequest, signal?: AbortSignal) => Promise<RemoteResult<ListCapabilityCatalogResult>>
    listCapabilities: (request?: ListCapabilitiesRequest, signal?: AbortSignal) => Promise<RemoteResult<ListCapabilitiesResult>>
    getCapabilitySchema: (request: GetCapabilitySchemaRequest, signal?: AbortSignal) => Promise<RemoteResult<GetCapabilitySchemaResult>>
    invokeCapability: (request: InvokeCapabilityRequest, signal?: AbortSignal) => Promise<RemoteResult<CapabilityInvokeResult>>
    getPolicy: (request: GetCapabilityPolicyRequest, signal?: AbortSignal) => Promise<RemoteResult<GetCapabilityPolicyResult>>
    updatePolicy: (request: UpdateCapabilityPolicyRequest, signal?: AbortSignal) => Promise<RemoteResult<UpdateCapabilityPolicyResult>>
  }

  interface TypertRemoteNamespaceAppCenterBuilds {
    startCreate: (request: StartCreateRequest, signal?: AbortSignal) => Promise<RemoteResult<StartCreateResult>>
    startHubChat: (request: StartHubChatRequest, signal?: AbortSignal) => Promise<RemoteResult<StartHubChatResult>>
    listHubSessions: (signal?: AbortSignal) => Promise<RemoteResult<ListHubSessionsResult>>
    updateHubSession: (request: UpdateHubSessionRequest, signal?: AbortSignal) => Promise<RemoteResult<UpdateHubSessionResult>>
    deleteHubSession: (request: DeleteHubSessionRequest, signal?: AbortSignal) => Promise<RemoteResult<DeleteHubSessionResult>>
    startIterate: (request: StartIterateRequest, signal?: AbortSignal) => Promise<RemoteResult<StartIterateResult>>
    openBuildPanel: (request: OpenBuildPanelRequest, signal?: AbortSignal) => Promise<RemoteResult<OpenBuildPanelResult>>
    getCreationPromptStatus: (request: GetCreationPromptStatusRequest, signal?: AbortSignal) => Promise<RemoteResult<CreationPromptStatus>>
    readVisualFile: (request: ReadVisualFileRequest, signal?: AbortSignal) => Promise<RemoteResult<ReadVisualFileResult>>
    getModelCatalog: (signal?: AbortSignal) => Promise<RemoteResult<ModelCatalogPayload>>
    selectSessionModel: (request: SelectSessionModelRequest, signal?: AbortSignal) => Promise<RemoteResult<SelectSessionModelResult>>
    listHiddenSessionIds: (signal?: AbortSignal) => Promise<RemoteResult<ListHiddenSessionIdsResult>>
  }

  interface TypertRemoteNamespaceAppCenterHelper {
    getHelperStatus: (signal?: AbortSignal) => Promise<RemoteResult<HelperStatusInfo>>
    ensureHelperInstalled: (request: EnsureHelperInstalledRequest, signal?: AbortSignal) => Promise<RemoteResult<HelperStatusInfo>>
    listHotkeys: (signal?: AbortSignal) => Promise<RemoteResult<ListHotkeysResult>>
    setHotkey: (request: SetHotkeyRequest, signal?: AbortSignal) => Promise<RemoteResult<SetHotkeyResult>>
    removeHotkey: (request: RemoveHotkeyRequest, signal?: AbortSignal) => Promise<RemoteResult<RemoveHotkeyResult>>
    openAppFloating: (request: OpenAppFloatingRequest, signal?: AbortSignal) => Promise<RemoteResult<AppFloatingResult>>
    closeAppFloating: (request: CloseAppFloatingRequest, signal?: AbortSignal) => Promise<RemoteResult<AppFloatingResult>>
    planHotkeyWorkflow: (request: PlanHotkeyWorkflowRequest, signal?: AbortSignal) => Promise<RemoteResult<PlanHotkeyWorkflowResult>>
    testHotkey: (request: TestHotkeyRequest, signal?: AbortSignal) => Promise<RemoteResult<TestHotkeyResult>>
    openHelperPermission: (request: OpenHelperPermissionRequest, signal?: AbortSignal) => Promise<RemoteResult<OpenHelperPermissionResult>>
  }

  interface TypertRemoteNamespaceAppCenterSettings {
    getState: (signal?: AbortSignal) => Promise<RemoteResult<AppCenterStatePayload>>
    setMode: (request: SetModeRequest, signal?: AbortSignal) => Promise<RemoteResult<SetModeResult>>
    completeOnboarding: (request: CompleteOnboardingRequest, signal?: AbortSignal) => Promise<RemoteResult<CompleteOnboardingResult>>
    setPluginScopes: (request: SetPluginScopesRequest, signal?: AbortSignal) => Promise<RemoteResult<SetPluginScopesResult>>
    setAppModels: (request: SetAppModelsRequest, signal?: AbortSignal) => Promise<RemoteResult<SetAppModelsResult>>
    setLlmMaxConcurrency: (request: SetLlmMaxConcurrencyRequest, signal?: AbortSignal) => Promise<RemoteResult<SetLlmMaxConcurrencyResult>>
    setDefaultCuaPolicy: (request: SetDefaultCuaPolicyRequest, signal?: AbortSignal) => Promise<RemoteResult<SetDefaultCuaPolicyResult>>
    resolveApproval: (request: ResolveApprovalRequest, signal?: AbortSignal) => Promise<RemoteResult<ResolveApprovalResult>>
    syncVoiceRemote: (signal?: AbortSignal) => Promise<RemoteResult<SyncVoiceRemoteResult>>
    openPathInFinder: (request: OpenPathInFinderRequest, signal?: AbortSignal) => Promise<RemoteResult<OpenPathInFinderResult>>
    runDiagnostics: (signal?: AbortSignal) => Promise<RemoteResult<DiagnosticsReport>>
    autoFixDiagnostics: (request: AutoFixDiagnosticsRequest, signal?: AbortSignal) => Promise<RemoteResult<AutoFixDiagnosticsResult>>
    consumePendingNav: (signal?: AbortSignal) => Promise<RemoteResult<ConsumePendingNavResult>>
    watchEvents: (signal?: AbortSignal) => RemoteStreamHandle<AppCenterStreamEvent, never>
  }

  interface TypertRemoteMap {
    'appCenterApps/listApps': TypertRemoteNamespaceAppCenterApps['listApps']
    'appCenterApps/getApp': TypertRemoteNamespaceAppCenterApps['getApp']
    'appCenterApps/launchApp': TypertRemoteNamespaceAppCenterApps['launchApp']
    'appCenterApps/quitApp': TypertRemoteNamespaceAppCenterApps['quitApp']
    'appCenterApps/repackApp': TypertRemoteNamespaceAppCenterApps['repackApp']
    'appCenterApps/deleteApp': TypertRemoteNamespaceAppCenterApps['deleteApp']
    'appCenterApps/updateAppMeta': TypertRemoteNamespaceAppCenterApps['updateAppMeta']
    'appCenterApps/updateCapabilities': TypertRemoteNamespaceAppCenterApps['updateCapabilities']
    'appCenterApps/inspectInstallSource': TypertRemoteNamespaceAppCenterApps['inspectInstallSource']
    'appCenterApps/confirmInstallApp': TypertRemoteNamespaceAppCenterApps['confirmInstallApp']
    'appCenterApps/cancelInstallStaging': TypertRemoteNamespaceAppCenterApps['cancelInstallStaging']
    'appCenterApps/checkAppUpdate': TypertRemoteNamespaceAppCenterApps['checkAppUpdate']
    'appCenterApps/updateInstalledApp': TypertRemoteNamespaceAppCenterApps['updateInstalledApp']
    'appCenterApps/listBuiltinApps': TypertRemoteNamespaceAppCenterApps['listBuiltinApps']
    'appCenterApps/installBuiltinApp': TypertRemoteNamespaceAppCenterApps['installBuiltinApp']
    'appCenterApps/pickLocalInstallPath': TypertRemoteNamespaceAppCenterApps['pickLocalInstallPath']
    'appCenterApps/getAppSettings': TypertRemoteNamespaceAppCenterApps['getAppSettings']
    'appCenterApps/updateAppSettings': TypertRemoteNamespaceAppCenterApps['updateAppSettings']
    'appCenterApps/startUpgradeApp': TypertRemoteNamespaceAppCenterApps['startUpgradeApp']
    'appCenterApps/resetAppToUpstream': TypertRemoteNamespaceAppCenterApps['resetAppToUpstream']
    'appCenterApps/dismissPendingUpgrade': TypertRemoteNamespaceAppCenterApps['dismissPendingUpgrade']
    'appCenterApps/generateSmartRecommendations': TypertRemoteNamespaceAppCenterApps['generateSmartRecommendations']

    'appCenterCapabilities/listCatalog': TypertRemoteNamespaceAppCenterCapabilities['listCatalog']
    'appCenterCapabilities/listCapabilities': TypertRemoteNamespaceAppCenterCapabilities['listCapabilities']
    'appCenterCapabilities/getCapabilitySchema': TypertRemoteNamespaceAppCenterCapabilities['getCapabilitySchema']
    'appCenterCapabilities/invokeCapability': TypertRemoteNamespaceAppCenterCapabilities['invokeCapability']
    'appCenterCapabilities/getPolicy': TypertRemoteNamespaceAppCenterCapabilities['getPolicy']
    'appCenterCapabilities/updatePolicy': TypertRemoteNamespaceAppCenterCapabilities['updatePolicy']

    'appCenterBuilds/startCreate': TypertRemoteNamespaceAppCenterBuilds['startCreate']
    'appCenterBuilds/startHubChat': TypertRemoteNamespaceAppCenterBuilds['startHubChat']
    'appCenterBuilds/listHubSessions': TypertRemoteNamespaceAppCenterBuilds['listHubSessions']
    'appCenterBuilds/updateHubSession': TypertRemoteNamespaceAppCenterBuilds['updateHubSession']
    'appCenterBuilds/deleteHubSession': TypertRemoteNamespaceAppCenterBuilds['deleteHubSession']
    'appCenterBuilds/startIterate': TypertRemoteNamespaceAppCenterBuilds['startIterate']
    'appCenterBuilds/openBuildPanel': TypertRemoteNamespaceAppCenterBuilds['openBuildPanel']
    'appCenterBuilds/getCreationPromptStatus': TypertRemoteNamespaceAppCenterBuilds['getCreationPromptStatus']
    'appCenterBuilds/readVisualFile': TypertRemoteNamespaceAppCenterBuilds['readVisualFile']
    'appCenterBuilds/getModelCatalog': TypertRemoteNamespaceAppCenterBuilds['getModelCatalog']
    'appCenterBuilds/selectSessionModel': TypertRemoteNamespaceAppCenterBuilds['selectSessionModel']
    'appCenterBuilds/listHiddenSessionIds': TypertRemoteNamespaceAppCenterBuilds['listHiddenSessionIds']

    'appCenterHelper/getHelperStatus': TypertRemoteNamespaceAppCenterHelper['getHelperStatus']
    'appCenterHelper/ensureHelperInstalled': TypertRemoteNamespaceAppCenterHelper['ensureHelperInstalled']
    'appCenterHelper/listHotkeys': TypertRemoteNamespaceAppCenterHelper['listHotkeys']
    'appCenterHelper/setHotkey': TypertRemoteNamespaceAppCenterHelper['setHotkey']
    'appCenterHelper/removeHotkey': TypertRemoteNamespaceAppCenterHelper['removeHotkey']
    'appCenterHelper/openAppFloating': TypertRemoteNamespaceAppCenterHelper['openAppFloating']
    'appCenterHelper/closeAppFloating': TypertRemoteNamespaceAppCenterHelper['closeAppFloating']
    'appCenterHelper/planHotkeyWorkflow': TypertRemoteNamespaceAppCenterHelper['planHotkeyWorkflow']
    'appCenterHelper/testHotkey': TypertRemoteNamespaceAppCenterHelper['testHotkey']
    'appCenterHelper/openHelperPermission': TypertRemoteNamespaceAppCenterHelper['openHelperPermission']

    'appCenterSettings/getState': TypertRemoteNamespaceAppCenterSettings['getState']
    'appCenterSettings/setMode': TypertRemoteNamespaceAppCenterSettings['setMode']
    'appCenterSettings/completeOnboarding': TypertRemoteNamespaceAppCenterSettings['completeOnboarding']
    'appCenterSettings/setPluginScopes': TypertRemoteNamespaceAppCenterSettings['setPluginScopes']
    'appCenterSettings/setAppModels': TypertRemoteNamespaceAppCenterSettings['setAppModels']
    'appCenterSettings/setLlmMaxConcurrency': TypertRemoteNamespaceAppCenterSettings['setLlmMaxConcurrency']
    'appCenterSettings/setDefaultCuaPolicy': TypertRemoteNamespaceAppCenterSettings['setDefaultCuaPolicy']
    'appCenterSettings/resolveApproval': TypertRemoteNamespaceAppCenterSettings['resolveApproval']
    'appCenterSettings/syncVoiceRemote': TypertRemoteNamespaceAppCenterSettings['syncVoiceRemote']
    'appCenterSettings/openPathInFinder': TypertRemoteNamespaceAppCenterSettings['openPathInFinder']
    'appCenterSettings/runDiagnostics': TypertRemoteNamespaceAppCenterSettings['runDiagnostics']
    'appCenterSettings/autoFixDiagnostics': TypertRemoteNamespaceAppCenterSettings['autoFixDiagnostics']
    'appCenterSettings/consumePendingNav': TypertRemoteNamespaceAppCenterSettings['consumePendingNav']
    'appCenterSettings/watchEvents': TypertRemoteNamespaceAppCenterSettings['watchEvents']
  }

  interface TypertRemoteNamespaceMap {
    appCenterApps: TypertRemoteNamespaceAppCenterApps
    appCenterBuilds: TypertRemoteNamespaceAppCenterBuilds
    appCenterHelper: TypertRemoteNamespaceAppCenterHelper
    appCenterSettings: TypertRemoteNamespaceAppCenterSettings
    appCenterCapabilities: TypertRemoteNamespaceAppCenterCapabilities
  }
}

/* ---------------- Lazy Codec & Method Spec Builders ---------------- */

function makeCodec(
  typeSymbol: string,
  schema: z.ZodType,
  description?: string,
): TypertRemoteCodecSpec {
  let cachedJsonSchema: Record<string, unknown> | undefined
  return {
    mode: 'strict',
    typeSymbol,
    create: () => schema,
    ...(description ? { description } : {}),
    get jsonSchema() {
      return (cachedJsonSchema ??= S.toJsonSchema(schema))
    },
  }
}

function unaryNoArgs(
  service: string,
  method: string,
  description: string,
  resultSchema: z.ZodType,
): TypertRemoteMethodSpec {
  return {
    service,
    description,
    invocation: { kind: 'direct' },
    parameters: [],
    cancellation: { parameter: 'signal' },
    result: makeCodec(`${APP_CENTER_PACKAGE_NAME}#${service}/${method}:result`, resultSchema),
  }
}

function unaryWithRequest(
  service: string,
  method: string,
  description: string,
  requestSchema: z.ZodType,
  resultSchema: z.ZodType,
  options?: { acceptsUndefined?: boolean },
): TypertRemoteMethodSpec {
  const codec = makeCodec(`${APP_CENTER_PACKAGE_NAME}#${service}/${method}:request`, requestSchema)
  return {
    service,
    description,
    invocation: { kind: 'direct' },
    parameters: [
      {
        name: 'request',
        wire: 'request',
        description: `Request payload for ${service}/${method}.`,
        source: 'json',
        codec,
        strictCodec: codec,
        ...(options?.acceptsUndefined ? { acceptsUndefined: true as const } : {}),
      },
    ],
    cancellation: { parameter: 'signal' },
    result: makeCodec(`${APP_CENTER_PACKAGE_NAME}#${service}/${method}:result`, resultSchema),
  }
}

function streamNoArgs(
  service: string,
  method: string,
  description: string,
  itemSchema: z.ZodType,
): TypertRemoteMethodSpec {
  return {
    service,
    description,
    mode: 'stream',
    invocation: { kind: 'direct' },
    parameters: [],
    cancellation: { parameter: 'signal' },
    result: makeCodec(`${APP_CENTER_PACKAGE_NAME}#${service}/${method}:item`, itemSchema),
  }
}

export const APP_CENTER_REMOTE_SPEC: TypertRemoteSpec = {
  package: APP_CENTER_PACKAGE_NAME,
  methods: {
    // Domain 1: appCenterApps
    'appCenterApps/listApps': unaryNoArgs(
      'appCenterApps',
      'listApps',
      'List all installed App Center applications.',
      S.ListAppsResultSchema,
    ),
    'appCenterApps/getApp': unaryWithRequest(
      'appCenterApps',
      'getApp',
      'Fetch detailed manifest, status, and sessions for one application.',
      S.GetAppRequestSchema,
      S.AppDetailSchema,
    ),
    'appCenterApps/launchApp': unaryWithRequest(
      'appCenterApps',
      'launchApp',
      'Launch an installed macOS .app bundle (packing first if needed).',
      S.LaunchAppRequestSchema,
      S.LaunchAppResultSchema,
    ),
    'appCenterApps/quitApp': unaryWithRequest(
      'appCenterApps',
      'quitApp',
      'Terminate running processes for an installed macOS .app bundle.',
      S.QuitAppRequestSchema,
      S.QuitAppResultSchema,
    ),
    'appCenterApps/repackApp': unaryWithRequest(
      'appCenterApps',
      'repackApp',
      'Rebuild and ad-hoc sign an application bundle into ~/Applications.',
      S.RepackAppRequestSchema,
      S.RepackAppResultSchema,
    ),
    'appCenterApps/deleteApp': unaryWithRequest(
      'appCenterApps',
      'deleteApp',
      'Uninstall an application bundle and optionally remove its source directory.',
      S.DeleteAppRequestSchema,
      S.DeleteAppResultSchema,
    ),
    'appCenterApps/updateAppMeta': unaryWithRequest(
      'appCenterApps',
      'updateAppMeta',
      'Update app display name, description, icon, or displayMode.',
      S.UpdateAppMetaRequestSchema,
      S.AppResultSchema,
    ),
    'appCenterApps/updateCapabilities': unaryWithRequest(
      'appCenterApps',
      'updateCapabilities',
      'Update an app’s declared capabilities and per-app CUA policy.',
      S.UpdateCapabilitiesRequestSchema,
      S.AppResultSchema,
    ),
    'appCenterApps/inspectInstallSource': unaryWithRequest(
      'appCenterApps',
      'inspectInstallSource',
      'Stage and inspect an external app source (GitHub, npm, archive, or local folder).',
      S.InspectInstallSourceRequestSchema,
      S.InstallPreviewPayloadSchema,
    ),
    'appCenterApps/confirmInstallApp': unaryWithRequest(
      'appCenterApps',
      'confirmInstallApp',
      'Confirm and finalize installation of a staged external app.',
      S.ConfirmInstallAppRequestSchema,
      S.AppResultSchema,
    ),
    'appCenterApps/cancelInstallStaging': unaryWithRequest(
      'appCenterApps',
      'cancelInstallStaging',
      'Discard a staged external app installation preview.',
      S.CancelInstallStagingRequestSchema,
      S.CancelInstallStagingResultSchema,
    ),
    'appCenterApps/checkAppUpdate': unaryWithRequest(
      'appCenterApps',
      'checkAppUpdate',
      'Check if a newer version is available for an installed app.',
      S.CheckAppUpdateRequestSchema,
      S.CheckAppUpdateResultSchema,
    ),
    'appCenterApps/updateInstalledApp': unaryWithRequest(
      'appCenterApps',
      'updateInstalledApp',
      'Update an installed app in place from its origin source.',
      S.UpdateInstalledAppRequestSchema,
      S.AppResultSchema,
    ),
    'appCenterApps/listBuiltinApps': unaryNoArgs(
      'appCenterApps',
      'listBuiltinApps',
      'List bundled flagship applications and their install/update status.',
      S.ListBuiltinAppsResultSchema,
    ),
    'appCenterApps/installBuiltinApp': unaryWithRequest(
      'appCenterApps',
      'installBuiltinApp',
      'Install or upgrade a bundled flagship application.',
      S.InstallBuiltinAppRequestSchema,
      S.AppResultSchema,
    ),
    'appCenterApps/pickLocalInstallPath': unaryWithRequest(
      'appCenterApps',
      'pickLocalInstallPath',
      'Open macOS file/folder picker for local app installation or path settings.',
      S.PickLocalInstallPathRequestSchema,
      S.PickLocalInstallPathResultSchema,
    ),
    'appCenterApps/getAppSettings': unaryWithRequest(
      'appCenterApps',
      'getAppSettings',
      'Get declarative settings schema and merged persisted values for an app.',
      S.GetAppSettingsRequestSchema,
      S.GetAppSettingsResultSchema,
    ),
    'appCenterApps/updateAppSettings': unaryWithRequest(
      'appCenterApps',
      'updateAppSettings',
      'Merge and persist declarative settings values for an app and broadcast settings:changed.',
      S.UpdateAppSettingsRequestSchema,
      S.UpdateAppSettingsResultSchema,
    ),
    'appCenterApps/startUpgradeApp': unaryWithRequest(
      'appCenterApps',
      'startUpgradeApp',
      'Start a 3-way AI merge build session to smoothly upgrade a customized app working copy.',
      S.StartUpgradeAppRequestSchema,
      S.StartUpgradeAppResultSchema,
    ),
    'appCenterApps/resetAppToUpstream': unaryWithRequest(
      'appCenterApps',
      'resetAppToUpstream',
      'Backup user changes to a git branch and reset an app working copy to the latest upstream release.',
      S.ResetAppToUpstreamRequestSchema,
      S.ResetAppToUpstreamResultSchema,
    ),
    'appCenterApps/dismissPendingUpgrade': unaryWithRequest(
      'appCenterApps',
      'dismissPendingUpgrade',
      'Dismiss/snooze the pending upstream upgrade banner for an app.',
      S.DismissPendingUpgradeRequestSchema,
      S.DismissPendingUpgradeResultSchema,
    ),
    'appCenterApps/generateSmartRecommendations': unaryWithRequest(
      'appCenterApps',
      'generateSmartRecommendations',
      'Generate personalized AI-powered smart recommendation cards tailored to installed apps and recent hub context.',
      S.GenerateSmartRecommendationsRequestSchema,
      S.GenerateSmartRecommendationsResultSchema,
      { acceptsUndefined: true },
    ),

    // Domain 5: appCenterCapabilities (Unified Plugin & Policy Capability API)
    'appCenterCapabilities/listCatalog': unaryWithRequest(
      'appCenterCapabilities',
      'listCatalog',
      'List all installed apps and their plugin-exposed capabilities as a structured catalog.',
      S.ListCapabilityCatalogRequestSchema,
      S.ListCapabilityCatalogResultSchema,
      { acceptsUndefined: true },
    ),
    'appCenterCapabilities/listCapabilities': unaryWithRequest(
      'appCenterCapabilities',
      'listCapabilities',
      'List exposed capability actions across installed apps (filtered by allowPlugins unless includeDisabled=true as owner).',
      S.ListCapabilitiesRequestSchema,
      S.ListCapabilitiesResultSchema,
      { acceptsUndefined: true },
    ),
    'appCenterCapabilities/getCapabilitySchema': unaryWithRequest(
      'appCenterCapabilities',
      'getCapabilitySchema',
      'Return metadata, exposure flags, and JSON Schema for one app capability action.',
      S.GetCapabilitySchemaRequestSchema,
      S.GetCapabilitySchemaResultSchema,
    ),
    'appCenterCapabilities/invokeCapability': unaryWithRequest(
      'appCenterCapabilities',
      'invokeCapability',
      'Enforce allowPlugins policy, validate input, and invoke an exposed app capability action.',
      S.InvokeCapabilityRequestSchema,
      S.CapabilityInvokeResultSchema,
    ),
    'appCenterCapabilities/getPolicy': unaryWithRequest(
      'appCenterCapabilities',
      'getPolicy',
      'Get resolved per-action exposure flags, outbound app allowlist, and DSH delegation policy for one app.',
      S.GetCapabilityPolicyRequestSchema,
      S.GetCapabilityPolicyResultSchema,
    ),
    'appCenterCapabilities/updatePolicy': unaryWithRequest(
      'appCenterCapabilities',
      'updatePolicy',
      'Owner-only: persist partial capability exposure, outbound app allowlist, or DSH delegation policy updates and resync DSH tools.',
      S.UpdateCapabilityPolicyRequestSchema,
      S.UpdateCapabilityPolicyResultSchema,
    ),

    // Domain 2: appCenterBuilds
    'appCenterBuilds/startCreate': unaryWithRequest(
      'appCenterBuilds',
      'startCreate',
      'Scaffold a new app workspace and launch a guided creation agent session.',
      S.StartCreateRequestSchema,
      S.StartCreateResultSchema,
    ),
    'appCenterBuilds/startHubChat': unaryWithRequest(
      'appCenterBuilds',
      'startHubChat',
      'Start a visible App Center Hub Agent session able to orchestrate @mentioned apps, edit apps, or create new apps.',
      S.StartHubChatRequestSchema,
      S.StartHubChatResultSchema,
    ),
    'appCenterBuilds/listHubSessions': unaryNoArgs(
      'appCenterBuilds',
      'listHubSessions',
      'List all visible App Center Hub and app build conversations for history navigation.',
      S.ListHubSessionsResultSchema,
    ),
    'appCenterBuilds/updateHubSession': unaryWithRequest(
      'appCenterBuilds',
      'updateHubSession',
      'Rename or pin/unpin an App Center Hub or build conversation.',
      S.UpdateHubSessionRequestSchema,
      S.UpdateHubSessionResultSchema,
    ),
    'appCenterBuilds/deleteHubSession': unaryWithRequest(
      'appCenterBuilds',
      'deleteHubSession',
      'Remove an App Center Hub or build conversation from history.',
      S.DeleteHubSessionRequestSchema,
      S.DeleteHubSessionResultSchema,
    ),
    'appCenterBuilds/startIterate': unaryWithRequest(
      'appCenterBuilds',
      'startIterate',
      'Start an iteration agent session for an existing app.',
      S.StartIterateRequestSchema,
      S.StartIterateResultSchema,
    ),
    'appCenterBuilds/openBuildPanel': unaryWithRequest(
      'appCenterBuilds',
      'openBuildPanel',
      'Open or focus the standalone Swift Build Panel popup for an app iteration session.',
      S.OpenBuildPanelRequestSchema,
      S.OpenBuildPanelResultSchema,
    ),
    'appCenterBuilds/getCreationPromptStatus': unaryWithRequest(
      'appCenterBuilds',
      'getCreationPromptStatus',
      'Read live status, timeline, messages, and activity for a build session.',
      S.GetCreationPromptStatusRequestSchema,
      S.CreationPromptStatusSchema,
    ),
    'appCenterBuilds/readVisualFile': unaryWithRequest(
      'appCenterBuilds',
      'readVisualFile',
      'Safely read a local HTML prototype file referenced by visual ask_user_question.',
      S.ReadVisualFileRequestSchema,
      S.ReadVisualFileResultSchema,
    ),
    'appCenterBuilds/getModelCatalog': unaryNoArgs(
      'appCenterBuilds',
      'getModelCatalog',
      'List available Host LLM providers and models.',
      S.ModelCatalogPayloadSchema,
    ),
    'appCenterBuilds/selectSessionModel': unaryWithRequest(
      'appCenterBuilds',
      'selectSessionModel',
      'Switch the active LLM model for a build session.',
      S.SelectSessionModelRequestSchema,
      S.SelectSessionModelResultSchema,
    ),
    'appCenterBuilds/listHiddenSessionIds': unaryNoArgs(
      'appCenterBuilds',
      'listHiddenSessionIds',
      'Return IDs of hidden app-scoped runtime sessions excluded from the DSH chat sidebar.',
      S.ListHiddenSessionIdsResultSchema,
    ),

    // Domain 3: appCenterHelper
    'appCenterHelper/getHelperStatus': unaryNoArgs(
      'appCenterHelper',
      'getHelperStatus',
      'Inspect installation, running state, TCC permissions, and panels of DSH App Center Helper.app.',
      S.HelperStatusInfoSchema,
    ),
    'appCenterHelper/ensureHelperInstalled': unaryWithRequest(
      'appCenterHelper',
      'ensureHelperInstalled',
      'Ensure DSH App Center Helper.app is installed, running, and synced with hotkeys.',
      S.EnsureHelperInstalledRequestSchema,
      S.HelperStatusInfoSchema,
      { acceptsUndefined: true },
    ),
    'appCenterHelper/listHotkeys': unaryNoArgs(
      'appCenterHelper',
      'listHotkeys',
      'List all centralized global shortcuts and any conflicts.',
      S.ListHotkeysResultSchema,
    ),
    'appCenterHelper/setHotkey': unaryWithRequest(
      'appCenterHelper',
      'setHotkey',
      'Create or update a centralized global shortcut and sync to Helper.',
      S.SetHotkeyRequestSchema,
      S.SetHotkeyResultSchema,
    ),
    'appCenterHelper/removeHotkey': unaryWithRequest(
      'appCenterHelper',
      'removeHotkey',
      'Remove a centralized global shortcut and sync to Helper.',
      S.RemoveHotkeyRequestSchema,
      S.RemoveHotkeyResultSchema,
    ),
    'appCenterHelper/openAppFloating': unaryWithRequest(
      'appCenterHelper',
      'openAppFloating',
      'Open an app’s non-activating floating capsule or panel via Helper.',
      S.OpenAppFloatingRequestSchema,
      S.AppFloatingResultSchema,
    ),
    'appCenterHelper/closeAppFloating': unaryWithRequest(
      'appCenterHelper',
      'closeAppFloating',
      'Close an app’s floating panel via Helper.',
      S.CloseAppFloatingRequestSchema,
      S.AppFloatingResultSchema,
    ),
    'appCenterHelper/planHotkeyWorkflow': unaryWithRequest(
      'appCenterHelper',
      'planHotkeyWorkflow',
      'Plan a composable universal or app-scoped hotkey workflow from natural language.',
      S.PlanHotkeyWorkflowRequestSchema,
      S.PlanHotkeyWorkflowResultSchema,
    ),
    'appCenterHelper/testHotkey': unaryWithRequest(
      'appCenterHelper',
      'testHotkey',
      'Trigger a saved global hotkey binding immediately to test its collectors, runner, and workflow.',
      S.TestHotkeyRequestSchema,
      S.TestHotkeyResultSchema,
    ),
    'appCenterHelper/openHelperPermission': unaryWithRequest(
      'appCenterHelper',
      'openHelperPermission',
      'Open macOS System Settings privacy pane for a Helper permission (microphone, screen-recording, accessibility).',
      S.OpenHelperPermissionRequestSchema,
      S.OpenHelperPermissionResultSchema,
    ),

    // Domain 4: appCenterSettings
    'appCenterSettings/getState': unaryNoArgs(
      'appCenterSettings',
      'getState',
      'Fetch complete App Center state snapshot for initializing the Client store.',
      S.AppCenterStatePayloadSchema,
    ),
    'appCenterSettings/setMode': unaryWithRequest(
      'appCenterSettings',
      'setMode',
      'Switch user experience mode (ordinary or professional).',
      S.SetModeRequestSchema,
      S.SetModeResultSchema,
    ),
    'appCenterSettings/completeOnboarding': unaryWithRequest(
      'appCenterSettings',
      'completeOnboarding',
      'Mark onboarding completed and persist chosen mode and companion plugin scopes.',
      S.CompleteOnboardingRequestSchema,
      S.CompleteOnboardingResultSchema,
    ),
    'appCenterSettings/setPluginScopes': unaryWithRequest(
      'appCenterSettings',
      'setPluginScopes',
      'Hot-update companion plugin scopes (betterPtc, betterAsk) without restarting DSH.',
      S.SetPluginScopesRequestSchema,
      S.SetPluginScopesResultSchema,
    ),
    'appCenterSettings/setAppModels': unaryWithRequest(
      'appCenterSettings',
      'setAppModels',
      'Configure primary and auxiliary two-tier AI models for all apps.',
      S.SetAppModelsRequestSchema,
      S.SetAppModelsResultSchema,
    ),
    'appCenterSettings/setLlmMaxConcurrency': unaryWithRequest(
      'appCenterSettings',
      'setLlmMaxConcurrency',
      'Dynamically adjust the global direct-LLM concurrency limit (1-100).',
      S.SetLlmMaxConcurrencyRequestSchema,
      S.SetLlmMaxConcurrencyResultSchema,
    ),
    'appCenterSettings/setDefaultCuaPolicy': unaryWithRequest(
      'appCenterSettings',
      'setDefaultCuaPolicy',
      'Set global default Computer Use approval policy (ask or deny).',
      S.SetDefaultCuaPolicyRequestSchema,
      S.SetDefaultCuaPolicyResultSchema,
    ),
    'appCenterSettings/resolveApproval': unaryWithRequest(
      'appCenterSettings',
      'resolveApproval',
      'Approve or deny a pending high-risk capability approval request.',
      S.ResolveApprovalRequestSchema,
      S.ResolveApprovalResultSchema,
    ),
    'appCenterSettings/syncVoiceRemote': unaryNoArgs(
      'appCenterSettings',
      'syncVoiceRemote',
      'Probe and switch DSH STT/TTS providers to remote DeepSeek ASR/TTS.',
      S.SyncVoiceRemoteResultSchema,
    ),
    'appCenterSettings/openPathInFinder': unaryWithRequest(
      'appCenterSettings',
      'openPathInFinder',
      'Open or reveal an App Center directory or .app bundle in macOS Finder.',
      S.OpenPathInFinderRequestSchema,
      S.OpenPathInFinderResultSchema,
    ),
    'appCenterSettings/runDiagnostics': unaryNoArgs(
      'appCenterSettings',
      'runDiagnostics',
      'Run environment, Bridge, Helper, and voice diagnostics.',
      S.DiagnosticsReportSchema,
    ),
    'appCenterSettings/autoFixDiagnostics': unaryWithRequest(
      'appCenterSettings',
      'autoFixDiagnostics',
      'Attempt automatic remediation for fixable diagnostic warnings/errors.',
      S.AutoFixDiagnosticsRequestSchema,
      S.AutoFixDiagnosticsResultSchema,
      { acceptsUndefined: true },
    ),
    'appCenterSettings/consumePendingNav': unaryNoArgs(
      'appCenterSettings',
      'consumePendingNav',
      'Read and clear any pending cross-window navigation intent.',
      S.ConsumePendingNavResultSchema,
    ),
    'appCenterSettings/watchEvents': streamNoArgs(
      'appCenterSettings',
      'watchEvents',
      'Open a live Typert push stream of App Center state, capability, approval, and navigation events.',
      S.AppCenterStreamEventSchema,
    ),
  },
}

export type AppCenterRemoteMethods = {
  readonly 'appCenterApps/listApps': TypertRemoteMethod<Record<string, never>, ListAppsResult>
  readonly 'appCenterApps/getApp': TypertRemoteMethod<{ readonly request: GetAppRequest }, AppDetail>
  readonly 'appCenterApps/launchApp': TypertRemoteMethod<{ readonly request: LaunchAppRequest }, LaunchAppResult>
  readonly 'appCenterApps/quitApp': TypertRemoteMethod<{ readonly request: QuitAppRequest }, QuitAppResult>
  readonly 'appCenterApps/repackApp': TypertRemoteMethod<{ readonly request: RepackAppRequest }, RepackAppResult>
  readonly 'appCenterApps/deleteApp': TypertRemoteMethod<{ readonly request: DeleteAppRequest }, DeleteAppResult>
  readonly 'appCenterApps/updateAppMeta': TypertRemoteMethod<{ readonly request: UpdateAppMetaRequest }, AppResult>
  readonly 'appCenterApps/updateCapabilities': TypertRemoteMethod<{ readonly request: UpdateCapabilitiesRequest }, AppResult>
  readonly 'appCenterApps/inspectInstallSource': TypertRemoteMethod<{ readonly request: InspectInstallSourceRequest }, InstallPreviewPayload>
  readonly 'appCenterApps/confirmInstallApp': TypertRemoteMethod<{ readonly request: ConfirmInstallAppRequest }, AppResult>
  readonly 'appCenterApps/cancelInstallStaging': TypertRemoteMethod<{ readonly request: CancelInstallStagingRequest }, CancelInstallStagingResult>
  readonly 'appCenterApps/checkAppUpdate': TypertRemoteMethod<{ readonly request: CheckAppUpdateRequest }, CheckAppUpdateResult>
  readonly 'appCenterApps/updateInstalledApp': TypertRemoteMethod<{ readonly request: UpdateInstalledAppRequest }, AppResult>
  readonly 'appCenterApps/listBuiltinApps': TypertRemoteMethod<Record<string, never>, ListBuiltinAppsResult>
  readonly 'appCenterApps/installBuiltinApp': TypertRemoteMethod<{ readonly request: InstallBuiltinAppRequest }, AppResult>
  readonly 'appCenterApps/pickLocalInstallPath': TypertRemoteMethod<{ readonly request: PickLocalInstallPathRequest }, PickLocalInstallPathResult>
  readonly 'appCenterApps/getAppSettings': TypertRemoteMethod<{ readonly request: GetAppSettingsRequest }, GetAppSettingsResult>
  readonly 'appCenterApps/updateAppSettings': TypertRemoteMethod<{ readonly request: UpdateAppSettingsRequest }, UpdateAppSettingsResult>
  readonly 'appCenterApps/startUpgradeApp': TypertRemoteMethod<{ readonly request: StartUpgradeAppRequest }, StartUpgradeAppResult>
  readonly 'appCenterApps/resetAppToUpstream': TypertRemoteMethod<{ readonly request: ResetAppToUpstreamRequest }, ResetAppToUpstreamResult>
  readonly 'appCenterApps/dismissPendingUpgrade': TypertRemoteMethod<{ readonly request: DismissPendingUpgradeRequest }, DismissPendingUpgradeResult>
  readonly 'appCenterApps/generateSmartRecommendations': TypertRemoteMethod<{ readonly request?: GenerateSmartRecommendationsRequest }, GenerateSmartRecommendationsResult>

  readonly 'appCenterCapabilities/listCatalog': TypertRemoteMethod<{ readonly request?: ListCapabilityCatalogRequest }, ListCapabilityCatalogResult>
  readonly 'appCenterCapabilities/listCapabilities': TypertRemoteMethod<{ readonly request?: ListCapabilitiesRequest }, ListCapabilitiesResult>
  readonly 'appCenterCapabilities/getCapabilitySchema': TypertRemoteMethod<{ readonly request: GetCapabilitySchemaRequest }, GetCapabilitySchemaResult>
  readonly 'appCenterCapabilities/invokeCapability': TypertRemoteMethod<{ readonly request: InvokeCapabilityRequest }, CapabilityInvokeResult>
  readonly 'appCenterCapabilities/getPolicy': TypertRemoteMethod<{ readonly request: GetCapabilityPolicyRequest }, GetCapabilityPolicyResult>
  readonly 'appCenterCapabilities/updatePolicy': TypertRemoteMethod<{ readonly request: UpdateCapabilityPolicyRequest }, UpdateCapabilityPolicyResult>

  readonly 'appCenterBuilds/startCreate': TypertRemoteMethod<{ readonly request: StartCreateRequest }, StartCreateResult>
  readonly 'appCenterBuilds/startHubChat': TypertRemoteMethod<{ readonly request: StartHubChatRequest }, StartHubChatResult>
  readonly 'appCenterBuilds/listHubSessions': TypertRemoteMethod<Record<string, never>, ListHubSessionsResult>
  readonly 'appCenterBuilds/updateHubSession': TypertRemoteMethod<{ readonly request: UpdateHubSessionRequest }, UpdateHubSessionResult>
  readonly 'appCenterBuilds/deleteHubSession': TypertRemoteMethod<{ readonly request: DeleteHubSessionRequest }, DeleteHubSessionResult>
  readonly 'appCenterBuilds/startIterate': TypertRemoteMethod<{ readonly request: StartIterateRequest }, StartIterateResult>
  readonly 'appCenterBuilds/openBuildPanel': TypertRemoteMethod<{ readonly request: OpenBuildPanelRequest }, OpenBuildPanelResult>
  readonly 'appCenterBuilds/getCreationPromptStatus': TypertRemoteMethod<{ readonly request: GetCreationPromptStatusRequest }, CreationPromptStatus>
  readonly 'appCenterBuilds/readVisualFile': TypertRemoteMethod<{ readonly request: ReadVisualFileRequest }, ReadVisualFileResult>
  readonly 'appCenterBuilds/getModelCatalog': TypertRemoteMethod<Record<string, never>, ModelCatalogPayload>
  readonly 'appCenterBuilds/selectSessionModel': TypertRemoteMethod<{ readonly request: SelectSessionModelRequest }, SelectSessionModelResult>
  readonly 'appCenterBuilds/listHiddenSessionIds': TypertRemoteMethod<Record<string, never>, ListHiddenSessionIdsResult>

  readonly 'appCenterHelper/getHelperStatus': TypertRemoteMethod<Record<string, never>, HelperStatusInfo>
  readonly 'appCenterHelper/ensureHelperInstalled': TypertRemoteMethod<{ readonly request?: EnsureHelperInstalledRequest }, HelperStatusInfo>
  readonly 'appCenterHelper/listHotkeys': TypertRemoteMethod<Record<string, never>, ListHotkeysResult>
  readonly 'appCenterHelper/setHotkey': TypertRemoteMethod<{ readonly request: SetHotkeyRequest }, SetHotkeyResult>
  readonly 'appCenterHelper/removeHotkey': TypertRemoteMethod<{ readonly request: RemoveHotkeyRequest }, RemoveHotkeyResult>
  readonly 'appCenterHelper/openAppFloating': TypertRemoteMethod<{ readonly request: OpenAppFloatingRequest }, AppFloatingResult>
  readonly 'appCenterHelper/closeAppFloating': TypertRemoteMethod<{ readonly request: CloseAppFloatingRequest }, AppFloatingResult>
  readonly 'appCenterHelper/planHotkeyWorkflow': TypertRemoteMethod<{ readonly request: PlanHotkeyWorkflowRequest }, PlanHotkeyWorkflowResult>
  readonly 'appCenterHelper/testHotkey': TypertRemoteMethod<{ readonly request: TestHotkeyRequest }, TestHotkeyResult>
  readonly 'appCenterHelper/openHelperPermission': TypertRemoteMethod<{ readonly request: OpenHelperPermissionRequest }, OpenHelperPermissionResult>

  readonly 'appCenterSettings/getState': TypertRemoteMethod<Record<string, never>, AppCenterStatePayload>
  readonly 'appCenterSettings/setMode': TypertRemoteMethod<{ readonly request: SetModeRequest }, SetModeResult>
  readonly 'appCenterSettings/completeOnboarding': TypertRemoteMethod<{ readonly request: CompleteOnboardingRequest }, CompleteOnboardingResult>
  readonly 'appCenterSettings/setPluginScopes': TypertRemoteMethod<{ readonly request: SetPluginScopesRequest }, SetPluginScopesResult>
  readonly 'appCenterSettings/setAppModels': TypertRemoteMethod<{ readonly request: SetAppModelsRequest }, SetAppModelsResult>
  readonly 'appCenterSettings/setLlmMaxConcurrency': TypertRemoteMethod<{ readonly request: SetLlmMaxConcurrencyRequest }, SetLlmMaxConcurrencyResult>
  readonly 'appCenterSettings/setDefaultCuaPolicy': TypertRemoteMethod<{ readonly request: SetDefaultCuaPolicyRequest }, SetDefaultCuaPolicyResult>
  readonly 'appCenterSettings/resolveApproval': TypertRemoteMethod<{ readonly request: ResolveApprovalRequest }, ResolveApprovalResult>
  readonly 'appCenterSettings/syncVoiceRemote': TypertRemoteMethod<Record<string, never>, SyncVoiceRemoteResult>
  readonly 'appCenterSettings/openPathInFinder': TypertRemoteMethod<{ readonly request: OpenPathInFinderRequest }, OpenPathInFinderResult>
  readonly 'appCenterSettings/runDiagnostics': TypertRemoteMethod<Record<string, never>, DiagnosticsReport>
  readonly 'appCenterSettings/autoFixDiagnostics': TypertRemoteMethod<{ readonly request?: AutoFixDiagnosticsRequest }, AutoFixDiagnosticsResult>
  readonly 'appCenterSettings/consumePendingNav': TypertRemoteMethod<Record<string, never>, ConsumePendingNavResult>
  readonly 'appCenterSettings/watchEvents': TypertRemoteMethod<Record<string, never>, AppCenterStreamEvent, 'stream'>
}

export const TYPERT_REMOTE: TypertRemoteInfo<AppCenterRemoteMethods> = createTypertRemoteInfo(
  APP_CENTER_REMOTE_SPEC,
  z,
) as unknown as TypertRemoteInfo<AppCenterRemoteMethods>

const APP_CENTER_PACKAGE_MODEL: TypertPackageModel = {
  services: [
    {
      key: 'appCenter',
      exportName: 'AppCenterService',
      summary: 'Aggregate App Center Host facade holding the 5 domain services, direct LLM queue execution, and third-party extension hooks.',
      description: 'Aggregate Cordis service facade (`ctx.appCenter`) for App Center Host capabilities and extension hooks.',
      tags: [],
      members: [
        { kind: 'property', name: 'apps', signature: 'readonly apps: AppCenterAppsService', summary: 'App lifecycle, external installation, and built-in catalog service.' },
        { kind: 'property', name: 'builds', signature: 'readonly builds: AppCenterBuildsService', summary: 'Creation/iteration session and visual prototype service.' },
        { kind: 'property', name: 'helper', signature: 'readonly helper: AppCenterHelperService', summary: 'Persistent Helper, centralized hotkeys, and floating panels service.' },
        { kind: 'property', name: 'settings', signature: 'readonly settings: AppCenterSettingsService', summary: 'Settings, diagnostics, approvals, and live event stream service.' },
        { kind: 'property', name: 'capabilitiesService', signature: 'readonly capabilitiesService: AppCenterCapabilitiesService', summary: 'Unified plugin-facing capability catalog, invocation, and policy service.' },
        { kind: 'property', name: 'capabilities', signature: 'readonly capabilities: AppCapabilitiesManager', summary: 'Per-APP capability policy engine, DSH tool registry sync, and execution dispatcher.' },
        { kind: 'method', name: 'completeLlm', signature: 'completeLlm(options: DirectLlmRequestOptions): Promise<DirectLlmCompleteResult>', summary: 'Execute a stateless direct LLM completion via the global concurrency queue.' },
        { kind: 'method', name: 'streamLlm', signature: 'streamLlm(options: DirectLlmRequestOptions, onChunk?: (chunk: Record<string, unknown>) => void): Promise<DirectLlmCompleteResult>', summary: 'Execute a stateless streaming LLM completion via the global concurrency queue.' },
        { kind: 'method', name: 'registerInstallSourceProvider', signature: 'registerInstallSourceProvider(provider: InstallSourceProvider): () => void', summary: 'Register a third-party external app installation source provider.' },
        { kind: 'method', name: 'registerLifecycleHook', signature: 'registerLifecycleHook(hook: AppLifecycleHook): () => void', summary: 'Register a lifecycle hook observing app install, update, launch, and delete.' },
        { kind: 'method', name: 'registerAppPlugin', signature: 'registerAppPlugin(spec: AppPluginRegistrationSpec): Promise<SyncPluginPackageResult>', summary: 'Register an independent DSH APP plugin bundle and synchronize its editable working copy.' },
      ],
      types: [],
    },
    {
      key: 'appCenterApps',
      exportName: 'AppCenterAppsService',
      summary: 'App lifecycle, external installation, built-in catalog, and per-APP capability discovery & invocation.',
      description: 'TypertRemoteService (`appCenterApps/*`) for managing App Center applications and invoking exposed per-APP capabilities.',
      tags: [],
      members: Object.entries(APP_CENTER_REMOTE_SPEC.methods)
        .filter(([ep]) => ep.startsWith('appCenterApps/'))
        .map(([ep, spec]) => ({
          kind: 'method' as const,
          name: ep.slice('appCenterApps/'.length),
          signature: `@Remote ${ep.slice('appCenterApps/'.length)}(${spec.parameters.length > 0 ? 'request, signal?' : 'signal?'})`,
          summary: spec.description,
        })),
      types: [],
    },
    {
      key: 'appCenterBuilds',
      exportName: 'AppCenterBuildsService',
      summary: 'App creation/iteration sessions, visual Ask prototypes, model catalog, and hidden session index.',
      description: 'TypertRemoteService (`appCenterBuilds/*`) for build/iteration sessions.',
      tags: [],
      members: Object.entries(APP_CENTER_REMOTE_SPEC.methods)
        .filter(([ep]) => ep.startsWith('appCenterBuilds/'))
        .map(([ep, spec]) => ({
          kind: 'method' as const,
          name: ep.slice('appCenterBuilds/'.length),
          signature: `@Remote ${ep.slice('appCenterBuilds/'.length)}(${spec.parameters.length > 0 ? 'request, signal?' : 'signal?'})`,
          summary: spec.description,
        })),
      types: [],
    },
    {
      key: 'appCenterHelper',
      exportName: 'AppCenterHelperService',
      summary: 'Single persistent macOS Helper, centralized global hotkeys, and floating capsules.',
      description: 'TypertRemoteService (`appCenterHelper/*`) for DSH App Center Helper.app management.',
      tags: [],
      members: Object.entries(APP_CENTER_REMOTE_SPEC.methods)
        .filter(([ep]) => ep.startsWith('appCenterHelper/'))
        .map(([ep, spec]) => ({
          kind: 'method' as const,
          name: ep.slice('appCenterHelper/'.length),
          signature: `@Remote ${ep.slice('appCenterHelper/'.length)}(${spec.parameters.length > 0 ? 'request, signal?' : 'signal?'})`,
          summary: spec.description,
        })),
      types: [],
    },
    {
      key: 'appCenterSettings',
      exportName: 'AppCenterSettingsService',
      summary: 'Settings, onboarding, companion plugin scopes, AI models, diagnostics, approvals, and live watchEvents stream.',
      description: 'TypertRemoteService (`appCenterSettings/*`) for App Center configuration and live state stream.',
      tags: [],
      members: Object.entries(APP_CENTER_REMOTE_SPEC.methods)
        .filter(([ep]) => ep.startsWith('appCenterSettings/'))
        .map(([ep, spec]) => ({
          kind: 'method' as const,
          name: ep.slice('appCenterSettings/'.length),
          signature: spec.mode === 'stream'
            ? `@Remote({ mode: 'stream' }) ${ep.slice('appCenterSettings/'.length)}(signal?)`
            : `@Remote ${ep.slice('appCenterSettings/'.length)}(${spec.parameters.length > 0 ? 'request, signal?' : 'signal?'})`,
          summary: spec.description,
        })),
      types: [],
    },
    {
      key: 'appCenterCapabilities',
      exportName: 'AppCenterCapabilitiesService',
      summary: 'Unified plugin-facing capability catalog, schema inspection, invocation, and per-APP governance policy management.',
      description: 'TypertRemoteService (`appCenterCapabilities/*`) exposing installed APP capabilities cleanly to DSH plugins without per-APP service sprawl.',
      tags: [],
      members: Object.entries(APP_CENTER_REMOTE_SPEC.methods)
        .filter(([ep]) => ep.startsWith('appCenterCapabilities/'))
        .map(([ep, spec]) => ({
          kind: 'method' as const,
          name: ep.slice('appCenterCapabilities/'.length),
          signature: `@Remote ${ep.slice('appCenterCapabilities/'.length)}(${spec.parameters.length > 0 ? 'request, signal?' : 'signal?'})`,
          summary: spec.description,
        })),
      types: [],
    },
  ],
  events: [
    { name: 'app-center/apps-changed', mode: 'emit', signature: '(payload: { appId?: string; reason?: string }) => void', summary: 'Emitted when an app is created, installed, updated, repacked, or deleted.', tags: [] },
    { name: 'app-center/app-launched', mode: 'emit', signature: '(payload: { appId: string; bundlePath: string; mode?: AppDisplayMode }) => void', summary: 'Emitted when a standalone app bundle is launched.', tags: [] },
    { name: 'app-center/hotkey-triggered', mode: 'emit', signature: '(payload: { bindingId: string; appId: string; action: string; shortcut?: string }) => void', summary: 'Emitted when a centralized global hotkey fires from Helper.', tags: [] },
    { name: 'app-center/approval-requested', mode: 'emit', signature: '(request: CapabilityApprovalRequest) => void', summary: 'Emitted when a high-risk capability requires user approval.', tags: [] },
    { name: 'app-center/plugin-scopes-changed', mode: 'emit', signature: '(scopes: PluginScopes) => void', summary: 'Emitted when companion plugin scopes (betterPtc/betterAsk) change.', tags: [] },
    { name: 'app-center/capabilities-changed', mode: 'emit', signature: '(payload: { appId?: string; capabilities: ExposedCapabilityInfo[] }) => void', summary: 'Emitted when exposed per-APP capabilities or exposure policies change.', tags: [] },
    { name: 'app-center/navigate-app', mode: 'emit', signature: '(payload: { appId: string; reason?: string }) => void', summary: 'Emitted when Host requests Client to focus/open an embedded sidebar app (e.g. ui-rpc auto-wake).', tags: [] },
    { name: 'app-center/open-session', mode: 'emit', signature: '(payload: { sessionId: string; appId?: string; title?: string; cwd?: string }) => void', summary: 'Emitted when an APP requests DSH Client to jump to a visible main DSH session.', tags: [] },
    { name: 'app-center/delegated-session-created', mode: 'emit', signature: '(session: DelegatedSessionInfo) => void', summary: 'Emitted when an APP delegates a serious research task into a visible main DSH session.', tags: [] },
    { name: 'app-center/hidden-sessions-changed', mode: 'emit', signature: '(sessionIds: string[]) => void', summary: 'Emitted when hidden app session IDs change.', tags: [] },
    { name: 'app-center/pending-nav', mode: 'emit', signature: '(nav: PendingNavIntent) => void', summary: 'Emitted when a cross-window navigation intent arrives.', tags: [] },
    { name: 'app-center/build-activity', mode: 'emit', signature: '(payload: { sessionId: string; appId?: string }) => void', summary: 'Emitted when build session activity changes.', tags: [] },
  ],
  objects: [],
}

export const TYPERT: TypertContribution = {
  package: APP_CENTER_PACKAGE_NAME,
  face: 'host',
  schemas: [
    { name: 'AppSummary', create: () => S.AppSummarySchema },
    { name: 'AppDetail', create: () => S.AppDetailSchema },
    { name: 'AppManifestV2', create: () => S.AppManifestV2Schema },
    { name: 'AppSettingField', create: () => S.AppSettingFieldSchema },
    { name: 'AppPendingUpgradeInfo', create: () => S.AppPendingUpgradeInfoSchema },
    { name: 'AppProvidedAction', create: () => S.AppProvidedActionSchema },
    { name: 'ExposedCapabilityInfo', create: () => S.ExposedCapabilityInfoSchema },
    { name: 'AppCapabilityCatalogEntry', create: () => S.AppCapabilityCatalogEntrySchema },
    { name: 'ResolvedAppCapabilityPolicy', create: () => S.ResolvedAppCapabilityPolicySchema },
    { name: 'DelegatedSessionInfo', create: () => S.DelegatedSessionInfoSchema },
    { name: 'CapabilityInvokeRequest', create: () => S.InvokeCapabilityRequestSchema },
    { name: 'CapabilityInvokeResult', create: () => S.CapabilityInvokeResultSchema },
    { name: 'AppCenterStatePayload', create: () => S.AppCenterStatePayloadSchema },
    { name: 'AppCenterStreamEvent', create: () => S.AppCenterStreamEventSchema },
    { name: 'StartCreateRequest', create: () => S.StartCreateRequestSchema },
    { name: 'GlobalHotkeyBinding', create: () => S.GlobalHotkeyBindingSchema },
    { name: 'HotkeyWorkflowStep', create: () => S.HotkeyWorkflowStepSchema },
    { name: 'PlanHotkeyWorkflowRequest', create: () => S.PlanHotkeyWorkflowRequestSchema },
    { name: 'PlanHotkeyWorkflowResult', create: () => S.PlanHotkeyWorkflowResultSchema },
    { name: 'PluginScopes', create: () => S.PluginScopesSchema },
    { name: 'HelperStatusInfo', create: () => S.HelperStatusInfoSchema },
    { name: 'DiagnosticsReport', create: () => S.DiagnosticsReportSchema },
  ],
  model: APP_CENTER_PACKAGE_MODEL,
  get invocations() {
    return TYPERT_REMOTE.descriptors
  },
}

export default TYPERT_REMOTE
