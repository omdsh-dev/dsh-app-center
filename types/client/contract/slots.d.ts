/**
 * Official DSH Slot, Component Factory, Locale Namespace, and Cordis Client Service
 * declarations for `dsh-app-center`.
 *
 * Third-party plugins can import `dsh-app-center/client` (or types) to:
 * - Contribute UI into any of the 8 `'app-center.*'` child slots
 * - Embed any App Center app via `renderFactorySlot('app-center.embedded-app', { app })`
 * - Interact with `ctx.appCenterClient` via Cordis DI
 */
import type { ComposedProps, FactoryComponentPropsOf, PropsRenderFactories, PropsRenderSlots, PropsStore, SlotComponent } from '@deepseek-ai/dsh-client-ui-slots/client';
import type { AppCenterLocaleKey } from '../locale';
import type { AppCenterStoreHandle, AppCenterStoreInstance } from '../store';
import type { AppCenterAskInterceptor, AppDetail, AppDisplayMode, AppSummary, BetterAskScopeProvider, ModelBridge, PendingNavIntent, PluginScopes, SessionBridge, SpeechBridge, UserMode } from '../types';
/** Props for `dsh-better-ask-user`'s `'better-ask-user.embedded-panel'` SlotFactory. */
export interface BetterAskEmbeddedPanelProps {
    sessionId: string;
    onLetAiDecide?: () => void;
    letAiDecideLabel?: string;
    letAiDecideMessage?: string;
}
/**
 * Typed client-side API face injected into App Center UI components (zero raw `ctx`).
 * Every backend method delegates to the 4 Typert Remote namespaces (`appCenterApps`,
 * `appCenterBuilds`, `appCenterHelper`, `appCenterSettings`).
 */
export interface AppCenterApi {
    getState: (signal?: AbortSignal) => Promise<import('../types').AppCenterStatePayload>;
    setMode: (mode: UserMode) => Promise<import('../types').SetModeResult>;
    completeOnboarding: (input: import('../types').CompleteOnboardingRequest) => Promise<import('../types').CompleteOnboardingResult>;
    setPluginScopes: (pluginScopes: Partial<PluginScopes>) => Promise<import('../types').SetPluginScopesResult>;
    setAppModels: (input: import('../types').SetAppModelsRequest) => Promise<import('../types').SetAppModelsResult>;
    setLlmMaxConcurrency: (maxConcurrency: number) => Promise<import('../types').SetLlmMaxConcurrencyResult>;
    setDefaultCuaPolicy: (policy: import('../types').DefaultCuaPolicy) => Promise<import('../types').SetDefaultCuaPolicyResult>;
    resolveApproval: (input: import('../types').ResolveApprovalRequest) => Promise<import('../types').ResolveApprovalResult>;
    syncVoiceRemote: () => Promise<import('../types').SyncVoiceRemoteResult>;
    openPathInFinder: (input: import('../types').OpenPathInFinderRequest) => Promise<import('../types').OpenPathInFinderResult>;
    runDiagnostics: () => Promise<import('../types').DiagnosticsReport>;
    autoFixDiagnostics: (checkIds?: string[]) => Promise<import('../types').AutoFixDiagnosticsResult>;
    consumePendingNav: () => Promise<import('../types').ConsumePendingNavResult>;
    listApps: () => Promise<import('../types').ListAppsResult>;
    getApp: (appId: string) => Promise<AppDetail>;
    launchApp: (appId: string) => Promise<import('../types').LaunchAppResult>;
    quitApp: (appId: string) => Promise<import('../types').QuitAppResult>;
    repackApp: (appId: string, relaunch?: boolean) => Promise<import('../types').RepackAppResult>;
    deleteApp: (appId: string, removeFiles?: boolean) => Promise<import('../types').DeleteAppResult>;
    updateAppMeta: (input: import('../types').UpdateAppMetaRequest) => Promise<import('../types').AppResult>;
    updateCapabilities: (input: import('../types').UpdateCapabilitiesRequest) => Promise<import('../types').AppResult>;
    inspectInstallSource: (input: import('../types').InspectInstallSourceRequest) => Promise<import('../types').InstallPreviewPayload>;
    confirmInstallApp: (input: import('../types').ConfirmInstallAppRequest) => Promise<import('../types').AppResult>;
    cancelInstallStaging: (stagingId: string) => Promise<import('../types').CancelInstallStagingResult>;
    checkAppUpdate: (appId: string) => Promise<import('../types').CheckAppUpdateResult>;
    updateInstalledApp: (appId: string) => Promise<import('../types').AppResult>;
    listBuiltinApps: () => Promise<import('../types').ListBuiltinAppsResult>;
    installBuiltinApp: (input: import('../types').InstallBuiltinAppRequest) => Promise<import('../types').AppResult>;
    pickLocalInstallPath: (kind: 'directory' | 'archive' | 'file') => Promise<import('../types').PickLocalInstallPathResult>;
    getAppSettings: (appId: string) => Promise<import('../types').GetAppSettingsResult>;
    updateAppSettings: (input: import('../types').UpdateAppSettingsRequest) => Promise<import('../types').UpdateAppSettingsResult>;
    startUpgradeApp: (input: import('../types').StartUpgradeAppRequest) => Promise<import('../types').StartUpgradeAppResult>;
    resetAppToUpstream: (appId: string) => Promise<import('../types').ResetAppToUpstreamResult>;
    dismissPendingUpgrade: (appId: string) => Promise<import('../types').DismissPendingUpgradeResult>;
    generateSmartRecommendations: (input?: import('../types').GenerateSmartRecommendationsRequest) => Promise<import('../types').GenerateSmartRecommendationsResult>;
    listCapabilityCatalog: (input?: import('../types').ListCapabilityCatalogRequest) => Promise<import('../types').ListCapabilityCatalogResult>;
    listCapabilities: (input?: import('../types').ListCapabilitiesRequest) => Promise<import('../types').ListCapabilitiesResult>;
    getCapabilitySchema: (appId: string, action: string) => Promise<import('../types').GetCapabilitySchemaResult>;
    invokeCapability: (input: import('../types').InvokeCapabilityRequest) => Promise<import('../types').CapabilityInvokeResult>;
    getCapabilityPolicy: (appId: string) => Promise<import('../types').GetCapabilityPolicyResult>;
    updateCapabilityPolicy: (input: import('../types').UpdateCapabilityPolicyRequest) => Promise<import('../types').UpdateCapabilityPolicyResult>;
    startCreate: (input: import('../types').StartCreateRequest) => Promise<import('../types').StartCreateResult>;
    startHubChat: (input: import('../types').StartHubChatRequest) => Promise<import('../types').StartHubChatResult>;
    listHubSessions: () => Promise<import('../types').ListHubSessionsResult>;
    updateHubSession: (input: import('../types').UpdateHubSessionRequest) => Promise<import('../types').UpdateHubSessionResult>;
    deleteHubSession: (input: import('../types').DeleteHubSessionRequest) => Promise<import('../types').DeleteHubSessionResult>;
    startIterate: (input: import('../types').StartIterateRequest) => Promise<import('../types').StartIterateResult>;
    openBuildPanel: (input: import('../types').OpenBuildPanelRequest) => Promise<import('../types').OpenBuildPanelResult>;
    getCreationPromptStatus: (sessionId: string) => Promise<import('../types').CreationPromptStatus>;
    readVisualFile: (input: import('../types').ReadVisualFileRequest) => Promise<import('../types').ReadVisualFileResult>;
    getModelCatalog: () => Promise<import('../types').ModelCatalogPayload>;
    selectSessionModel: (input: import('../types').SelectSessionModelRequest) => Promise<import('../types').SelectSessionModelResult>;
    listHiddenSessionIds: () => Promise<import('../types').ListHiddenSessionIdsResult>;
    getHelperStatus: () => Promise<import('../types').HelperStatusInfo>;
    ensureHelperInstalled: (relaunch?: boolean) => Promise<import('../types').HelperStatusInfo>;
    listHotkeys: () => Promise<import('../types').ListHotkeysResult>;
    setHotkey: (binding: import('../types').GlobalHotkeyBinding) => Promise<import('../types').SetHotkeyResult>;
    removeHotkey: (id: string) => Promise<import('../types').RemoveHotkeyResult>;
    openAppFloating: (input: import('../types').OpenAppFloatingRequest) => Promise<import('../types').AppFloatingResult>;
    closeAppFloating: (appId: string) => Promise<import('../types').AppFloatingResult>;
    planHotkeyWorkflow: (input: import('../types').PlanHotkeyWorkflowRequest) => Promise<import('../types').PlanHotkeyWorkflowResult>;
    testHotkey: (input: import('../types').TestHotkeyRequest) => Promise<import('../types').TestHotkeyResult>;
    openHelperPermission: (input: import('../types').OpenHelperPermissionRequest) => Promise<import('../types').OpenHelperPermissionResult>;
    selectPanel: (panelId: string) => boolean;
    selectSidebarApp: (appId: string) => boolean;
    navigateToView: (nav: PendingNavIntent) => void;
    openOnboarding: () => void;
    refreshState: (silent?: boolean) => Promise<void>;
}
/** Business face injected into `AppCenterPage` (`main` slot `key: 'app-center'`). */
export interface AppCenterMainInjected {
    api: AppCenterApi;
    modelBridge: ModelBridge;
    speechBridge: SpeechBridge;
    sessionBridge: SessionBridge;
    askInterceptor: AppCenterAskInterceptor;
}
/** Business face injected into `'app-center.embedded-app'` Component Factory. */
export interface EmbeddedAppInjected {
    api: AppCenterApi;
    speechBridge: SpeechBridge;
    sessionBridge: SessionBridge;
    getOnboardingRequired?: () => boolean;
    subscribeStore?: (listener: () => void) => () => void;
}
/** Business face injected into `SettingsRowEntry` (`plugins.row.config` & `plugins.bundle.config`). */
export interface SettingsRowInjected {
    setMode: (mode: UserMode) => Promise<void>;
    setPluginScope: (key: 'betterPtc' | 'betterAsk', value: 'all' | 'app-center-only') => Promise<void>;
    openAppCenterSettings: () => void;
}
/** Business face injected into per-APP `plugins.bundle.config` (`AppBundleConfigEntry`). */
export interface AppBundleConfigInjected {
    api: AppCenterApi;
    appId: string;
    packageName: string;
    title?: string;
    openAppDetail: (appId: string) => void;
    openApp: (app: AppSummary) => void;
    openUpgradeBuildSession: (appId: string, appName: string, sessionId: string) => void;
}
export interface AppPluginBundleRegistration {
    packageName: string;
    appId: string;
    title?: string;
}
/** Client-side Cordis service exposed as `ctx.appCenterClient` for sibling plugins. */
export interface AppCenterClientService {
    readonly store: AppCenterStoreInstance;
    readonly api: AppCenterApi;
    readonly askInterceptor: AppCenterAskInterceptor;
    readonly betterAskScope: BetterAskScopeProvider;
    selectApp(appId: string): boolean;
    openCreate(initialIdea?: string): void;
    openSettings(): void;
    openDetail(appId: string): void;
    openOnboarding(): void;
    registerAppPluginBundleConfig(options: AppPluginBundleRegistration): () => void;
}
export type AppCenterChildSlotKey = 'app-center.header.actions' | 'app-center.home.banner' | 'app-center.home.sections' | 'app-center.app.card.actions' | 'app-center.app.detail.sections' | 'app-center.settings.sections' | 'app-center.create.composer.extra';
export declare const APP_CENTER_MAIN_CHILDREN: {
    readonly 'app-center.header.actions': {
        readonly kind: "list";
        readonly scope: "root";
    };
    readonly 'app-center.home.banner': {
        readonly kind: "list";
        readonly scope: "root";
    };
    readonly 'app-center.home.sections': {
        readonly kind: "list";
        readonly scope: "root";
    };
    readonly 'app-center.app.card.actions': {
        readonly kind: "list";
        readonly scope: "root";
    };
    readonly 'app-center.app.detail.sections': {
        readonly kind: "list";
        readonly scope: "root";
    };
    readonly 'app-center.settings.sections': {
        readonly kind: "list";
        readonly scope: "root";
    };
    readonly 'app-center.create.composer.extra': {
        readonly kind: "list";
        readonly scope: "root";
    };
};
export type AppCenterRenderSlot = PropsRenderSlots<AppCenterChildSlotKey>['renderSlot'];
export type AppCenterRenderFactorySlot = PropsRenderFactories['renderFactorySlot'];
export type AppCenterMainSlotProps = ComposedProps<'main', 'app-center', AppCenterChildSlotKey, AppCenterStoreHandle, AppCenterMainInjected, never, 'app-center'>;
export type EmbeddedAppFactoryProps = FactoryComponentPropsOf<'app-center.embedded-app'>;
export type SettingsRowConfigProps = PropsStore<AppCenterStoreHandle> & SettingsRowInjected & {
    view?: 'summary' | 'page' | string;
    t: (key: AppCenterLocaleKey, params?: Record<string, unknown>) => string;
};
export type AppBundleConfigProps = PropsStore<AppCenterStoreHandle> & AppBundleConfigInjected & {
    view?: 'summary' | 'page' | string;
    t: (key: AppCenterLocaleKey, params?: Record<string, unknown>) => string;
};
export type EmbeddedAppDisplayMode = AppDisplayMode;
export type EmbeddedAppFactoryComponent = SlotComponent<EmbeddedAppFactoryProps>;
declare module '@deepseek-ai/dsh-client-ui-slots/client' {
    interface LocaleNamespaceMap {
        'app-center': AppCenterLocaleKey;
        question: string;
    }
    interface SlotMap {
        /** DSH shell sidebar navigation panel list. */
        'sidebar.panellist': {
            kind: 'list';
            scope: 'root';
            owner: {
                size?: number | null;
            };
        };
        /** DSH shell keyed main workspace surface. */
        'main': {
            kind: 'keyed';
            scope: 'root';
        };
        /** Plugins settings page row configuration slot. */
        'plugins.row.config': {
            kind: 'keyed';
            scope: 'root';
        };
        /** Plugins settings page bundle configuration slot (native plugin Settings tab). */
        'plugins.bundle.config': {
            kind: 'keyed';
            scope: 'root';
        };
        /** Extra header actions in the App Center top bar. */
        'app-center.header.actions': {
            kind: 'list';
            scope: 'root';
            owner: {
                activeView: string;
            };
        };
        /** Banner area above the App Center home library / instant studio. */
        'app-center.home.banner': {
            kind: 'list';
            scope: 'root';
        };
        /** Extra sections rendered on the App Center home page. */
        'app-center.home.sections': {
            kind: 'list';
            scope: 'root';
        };
        /** Extra action controls rendered inside each app card footer. */
        'app-center.app.card.actions': {
            kind: 'list';
            scope: 'root';
            owner: {
                app: AppSummary;
            };
        };
        /** Extra sections rendered on the App Detail page. */
        'app-center.app.detail.sections': {
            kind: 'list';
            scope: 'root';
            owner: {
                app: AppSummary;
                detail: AppDetail;
            };
        };
        /** Extra toolbar buttons rendered inside the fused 34px EmbeddedAppView header. */
        'app-center.embedded.toolbar': {
            kind: 'list';
            scope: 'root';
            owner: {
                app: AppSummary;
            };
        };
        /** Extra sections rendered inside the App Center Settings Center. */
        'app-center.settings.sections': {
            kind: 'list';
            scope: 'root';
        };
        /** Extra controls rendered inside CreateStudio / Home IdeaComposer toolbar. */
        'app-center.create.composer.extra': {
            kind: 'list';
            scope: 'root';
        };
    }
    interface SlotFactoryMap {
        /** Reusable embedded App Center view factory (embeddable by dynamic sidebar slots and third-party plugins). */
        'app-center.embedded-app': {
            scope: 'root';
            props: {
                app: AppSummary;
                onAppUpdated?: (app: AppSummary) => void;
            };
            children: {
                'app-center.embedded.toolbar': {
                    kind: 'list';
                    scope: 'root';
                };
            };
            inject: EmbeddedAppInjected;
            locale: 'app-center';
        };
        /** Reusable embedded question panel registered by `dsh-better-ask-user`. */
        'better-ask-user.embedded-panel': {
            scope: 'root';
            props: BetterAskEmbeddedPanelProps;
            locale: 'question';
        };
    }
}
declare module '@deepseek-ai/cordis' {
    interface Context {
        /** Typed client-side App Center facade service for sibling client plugins. */
        appCenterClient: AppCenterClientService;
        /** Deterministic waterfall claim interceptor shared with `dsh-better-ask-user`. */
        appCenterAskInterceptor: AppCenterAskInterceptor;
        /** Dynamic session-scope provider read by `dsh-better-ask-user`. */
        betterAskScope: BetterAskScopeProvider;
    }
}
