import { Context } from '@deepseek-ai/cordis';
import { type PluginScopes } from '../shared/types.js';
import { TYPERT, TYPERT_REMOTE } from '../shared/typert.js';
import { AppCapabilitiesManager, DELEGATE_TO_DSH_TOOL_NAME, toDshToolJsonSchema } from './app-capabilities.js';
import { CapabilityBridge } from './bridge.js';
import { HelperManager } from './helper-manager.js';
import { AppInstaller } from './installer.js';
import { LiveActivityTracker } from './live-activity.js';
import { packageApp, type PackageAppResult } from './packager.js';
import { PermissionManager } from './permissions.js';
import { AppRegistry } from './registry.js';
import { AppCenterAppsService, AppCenterBuildsService, AppCenterCapabilitiesService, AppCenterEventHub, AppCenterHelperService, AppCenterService, AppCenterSettingsService, type AppLifecycleHook, type InstallSourceProvider } from './services.js';
export declare function isAppCenterAgent(registry: AppRegistry, agent: unknown): boolean;
export declare function isAppCenterPtcContext(registry: AppRegistry, ptcCtx: {
    sessionId?: string;
    spec?: {
        cwd?: string;
        sessionId?: string;
        sandboxPolicy?: {
            sessionId?: string;
            workspaceRoot?: string;
        };
        stateOwner?: {
            sessionId?: string;
            session?: {
                id?: string;
            };
        };
    };
}): boolean;
export declare const name = "dsh-app-center";
export interface CreateAppCenterServicesOptions {
    registry?: AppRegistry;
    installer?: AppInstaller;
    helperManager?: HelperManager;
    permissions?: PermissionManager;
    bridge?: CapabilityBridge;
    liveActivity?: LiveActivityTracker;
    shellBinaryPath?: string;
    skipCodesign?: boolean;
    wakeTimeoutMs?: number;
    onPluginScopesChanged?: (scopes: PluginScopes) => void;
    openInFinder?: (targetPath: string, reveal: boolean) => Promise<void>;
    pickLocalInstallPath?: (kind: 'directory' | 'archive' | 'file') => Promise<string | null>;
    quitRunningApp?: (appId: string, bundlePath: string) => unknown;
    launchBundle?: (bundlePath: string) => {
        bundlePath: string;
        launched: boolean;
    };
    openBuildPanel?: (appId: string, sessionId: string, appName?: string) => boolean;
}
/**
 * Mounts the 4 domain `TypertRemoteService`s, aggregate `ctx.appCenter`,
 * `AppCapabilitiesManager`, and `TYPERT` registration onto a Cordis `Context`.
 * Also exported for direct Host integration tests.
 */
export declare function mountAppCenterServices(ctx: Context, options?: CreateAppCenterServicesOptions): {
    registry: AppRegistry;
    installer: AppInstaller;
    helperManager: HelperManager;
    permissions: PermissionManager;
    bridge: CapabilityBridge;
    capabilities: AppCapabilitiesManager;
    events: AppCenterEventHub;
    liveActivity: LiveActivityTracker;
    apps: AppCenterAppsService;
    builds: AppCenterBuildsService;
    helper: AppCenterHelperService;
    settings: AppCenterSettingsService;
    capabilitiesService: AppCenterCapabilitiesService;
    appCenter: AppCenterService;
    dispose: () => Promise<void>;
};
export declare function apply(ctx: Context): void;
/**
 * Convenience CLI/programmatic helper used by `scripts/package-app.mjs`
 * so the creation agent can assemble and ad-hoc sign an app into `~/Applications`.
 */
export declare function packageAppById(appId: string, options?: {
    dataDir?: string;
    applicationsDir?: string;
    pluginRoot?: string;
    shellBinaryPath?: string;
    relaunch?: boolean;
    skipBuild?: boolean;
}): PackageAppResult & {
    relaunched?: boolean;
    built?: boolean;
};
export declare function reloadAppUiById(appId: string, options?: {
    dataDir?: string;
    applicationsDir?: string;
    pluginRoot?: string;
    skipBuild?: boolean;
}): {
    appId: string;
    bundlePath: string;
    signaled: number;
    pids: number[];
    built?: boolean;
};
export { AppCapabilitiesManager, AppCenterAppsService, AppCenterBuildsService, AppCenterCapabilitiesService, AppCenterEventHub, AppCenterHelperService, AppCenterService, AppCenterSettingsService, AppInstaller, AppRegistry, CapabilityBridge, DELEGATE_TO_DSH_TOOL_NAME, HelperManager, LiveActivityTracker, PermissionManager, TYPERT, TYPERT_REMOTE, packageApp, toDshToolJsonSchema, type AppLifecycleHook, type InstallSourceProvider, };
export type { AppProvidedActionScreenshotMeta, AppProvidedActionUiContext, HostScreenshotActionSpec, LiveSessionItem, LiveSessionLatestUpdate, LiveSessionTaskStats, LiveSessionsPayload, LiveSessionsSummary, ScreenshotActionInvokeInput, ScreenshotActionInvokeResult, ScreenshotActionItem, } from '../shared/types.js';
export { buildHelperInfoPlist, HELPER_BUNDLE_ID } from './helper-manager.js';
export { AsyncConcurrencyQueue, parseStrictJsonOutput, resolveAppModelsState, resolveDefaultAppModels, resolveWorkflowTemplate, } from './bridge.js';
export { buildThreeWayUpgradePrompt, detectWorkingCopyModifications, ensureAppBundleScaffolding, ensureAppGitignore, ensureAppGitRepo, readUpstreamMeta, registerLocalAppBundleWithDsh, resetAppToUpstream, syncPluginPackage, unregisterAppBundleFromDsh, UPSTREAM_META_FILENAME, } from './plugin-sync.js';
export { defineAppPluginHost, type AppPluginHostOptions, type AppPluginRegistrationSpec } from './app-plugin.js';
export { compareSemver, installBuiltinApp, listBuiltinApps, readBuiltinAppManifest } from './builtins.js';
export { extractArchiveSafely, parseGitHubLocation, parseNpmSpec, pickLocalInstallPathMacOS, validateArchiveEntries, } from './installer.js';
export { assertSafePublicUrl, injectEmbedBootstrapScript, isPrivateOrReservedIp, netFetchProxy, resolveJailedFile, } from './bridge-system.js';
export { autoFixDiagnostics, runDiagnostics } from './diagnostics.js';
export { extractSanitizedToolDetail } from './live-activity.js';
export { readVisualHtmlFile } from './visual-files.js';
export { jsonSchemaToZod, sanitizeJsonSchema } from '../shared/json-schema-zod.js';
export { buildInfoPlist, findRunningAppPids, getBundleIdentifier, getBundlePath, launchBundle, normalizeSvgForIcon, quitRunningApp, reloadRunningAppUi, runAppBuildIfPresent, SDK_SYNC_FILES, syncSdkFiles, uninstallBundle, } from './packager.js';
export { REMOTE_STT_PROVIDER_ID, REMOTE_TTS_PROVIDER_ID, bindRemoteVoiceSetup, ensureRemoteStt, ensureRemoteTts, ensureRemoteVoiceCapabilities, getVoiceStatus, } from './voice-setup.js';
