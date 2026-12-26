import type { AppManifestV2 } from '../shared/types.js';
export interface PackageAppOptions {
    applicationsDir?: string;
    dataDir?: string;
    pluginRoot: string;
    shellBinaryPath?: string;
    skipCodesign?: boolean;
}
export interface PackageAppResult {
    bundlePath: string;
    executableName: string;
    signed: boolean;
    iconGenerated: boolean;
}
export declare function sanitizeBundleName(name: string, fallbackId: string): string;
export declare function sanitizeExecutableName(appId: string): string;
export declare function getBundleIdentifier(appId: string): string;
/**
 * Normalizes an SVG root tag to 1024x1024 full-bleed with a valid viewBox and
 * preserveAspectRatio="xMidYMid meet" so small SVGs (e.g. 36x36) scale cleanly
 * when rasterized by macOS QuickLook (`qlmanage -t -s 1024`).
 */
export declare function normalizeSvgForIcon(svgSource: string): string;
export declare function getBundlePath(appName: string, appId: string, applicationsDir?: string): string;
export declare function buildInfoPlist(params: {
    manifest: AppManifestV2;
    executableName: string;
}): string;
export declare const SDK_SYNC_FILES: readonly ["dsh-app-sdk.js", "dsh-app-sdk.mjs", "dsh-app-sdk.d.ts", "dsh-ui.css", "dsh-ui.js", "dsh-quick-edit.js"];
export declare function syncSdkFiles(pluginRoot: string, destDirs: readonly string[]): string[];
/**
 * If an app uses the standard TypeScript build script (`scripts/build.mjs`),
 * automatically compile `src/*.ts` -> `ui/dist/*.js` before packaging or UI reload.
 * Skips redundant builds when `ui/dist/*.js` already exists and is newer than all inputs.
 * Passes `DSH_APP_CENTER_PLUGIN_ROOT` and `NODE_PATH` so copied apps outside the repo
 * can always resolve `esbuild` / `typescript` from the plugin root.
 */
export declare function runAppBuildIfPresent(appDir: string, options?: {
    force?: boolean;
    pluginRoot?: string;
}): {
    ran: boolean;
    skipped?: boolean;
};
export declare function packageApp(appDir: string, manifest: AppManifestV2, appToken: string, options: PackageAppOptions): PackageAppResult;
export declare function launchBundle(bundlePath: string): {
    bundlePath: string;
    launched: boolean;
};
/**
 * Finds running PIDs strictly matching `<bundlePath>/Contents/MacOS/<executableName>`.
 * Never matches DSH Desktop or arbitrary processes.
 */
export declare function findRunningAppPids(appId: string, bundlePath: string): number[];
/**
 * Gracefully quits a running packaged App Center `.app` instance before repacking/relaunching.
 */
export declare function quitRunningApp(appId: string, bundlePath: string): {
    quitAttempted: boolean;
    signaledPids: number[];
};
/**
 * Sends SIGUSR1 to running instance(s) of a packaged app so `dsh-app-shell`
 * live-reloads its WKWebView(s) without restarting the app.
 */
export declare function reloadRunningAppUi(appId: string, bundlePath: string): {
    signaled: number;
    pids: number[];
};
export declare function uninstallBundle(bundlePath: string, applicationsDir: string): boolean;
