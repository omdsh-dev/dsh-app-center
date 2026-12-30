import { type AppDisplayMode, type AppManifestV2, type AppPendingUpgradeInfo } from '../shared/types.js';
import { type AppRegistry } from './registry.js';
import { type DshHostContext } from './types-dsh.js';
export declare const UPSTREAM_META_FILENAME = ".app-center-upstream.json";
export interface UpstreamTrackingMeta {
    packageName: string;
    appId: string;
    upstreamVersion: string;
    upstreamDir: string;
    baselineCommit: string;
    syncedAt: string;
}
export interface SyncPluginPackageOptions {
    packageName: string;
    appId: string;
    upstreamDir: string;
    version: string;
    name?: string;
    displayMode?: AppDisplayMode;
    shellBinaryPath?: string;
    skipCodesign?: boolean;
    emitAppsChanged?: (appId: string, reason: string) => void;
}
export interface SyncPluginPackageResult {
    status: 'installed' | 'up-to-date' | 'fast-forwarded' | 'pending-upgrade';
    appId: string;
    version: string;
    fromVersion?: string;
    toVersion?: string;
    baselineCommit?: string;
    pendingUpgrade?: AppPendingUpgradeInfo;
}
export interface ResetAppToUpstreamResultInternal {
    appId: string;
    backupBranch?: string;
    version: string;
    baselineCommit: string;
}
export declare function ensureAppGitignore(appDir: string): void;
export declare function ensureAppGitRepo(appDir: string): boolean;
export declare function readUpstreamMeta(appDir: string): UpstreamTrackingMeta | null;
export declare function writeUpstreamMeta(appDir: string, meta: UpstreamTrackingMeta): void;
export declare function detectWorkingCopyModifications(appDir: string, baselineCommit: string): {
    dirty: boolean;
    changedFiles: string[];
};
/**
 * Synchronizes an immutable upstream NPM DSH APP plugin payload into its editable
 * Git working copy under `~/.dsh/app-center/apps/<appId>/`.
 */
export declare function syncPluginPackage(registry: AppRegistry, options: SyncPluginPackageOptions): SyncPluginPackageResult;
/**
 * Backs up the user's customized working copy onto a `backup/before-upgrade-<ts>`
 * git branch, then cleanly resets the working copy to the latest upstream release
 * while strictly preserving `data/` (and `vault/` / `library/`).
 */
export declare function resetAppToUpstream(registry: AppRegistry, appId: string, options?: {
    shellBinaryPath?: string;
    skipCodesign?: boolean;
    emitAppsChanged?: (appId: string, reason: string) => void;
}): ResetAppToUpstreamResultInternal;
/**
 * Constructs a rich 3-way merge prompt containing both:
 *   1. User customizations (`git diff baselineCommit..HEAD` + working tree)
 *   2. Upstream release changes (`baselineCommit..newUpstream`)
 * so CreateStudio can smoothly merge the upgrade without clobbering user edits.
 */
export declare function buildThreeWayUpgradePrompt(registry: AppRegistry, appId: string, pending: AppPendingUpgradeInfo): string;
export declare function resolveAppPackageName(manifest: Pick<AppManifestV2, 'id' | 'packageName'>): string;
/**
 * Optional publish-time helper that scaffolds DSH plugin bundle files
 * (`package.json`, `cordis.patch.yml`, `plugin-host.js`, `plugin-client.js`,
 * `locale/{zh,en}.json`) for an APP being prepared as an independent DSH plugin.
 *
 * NOTE: Local/created APPs are managed purely inside App Center and do NOT call
 * this automatically. Generated `cordis.patch.yml` declares ONLY this APP's own
 * row (`app-<id>`) so it never causes DSH `bundle-in-use` uninstall deadlocks.
 */
export declare function ensureAppBundleScaffolding(appDir: string, manifest: AppManifestV2): {
    packageName: string;
};
/**
 * Registers a local/created/installed app directory with DSH's `pluginManager`
 * via `installBundle('link:' + appDir)`. Graceful no-op when `pluginManager` is absent.
 * NEVER mutates user profile `package.json` directly.
 */
export declare function registerLocalAppBundleWithDsh(ctx: DshHostContext, appDir: string, manifest: AppManifestV2): Promise<{
    registered: boolean;
    packageName: string;
    reason?: string;
}>;
/**
 * Removes an uninstalled app bundle from DSH's `pluginManager` if registered.
 * Graceful no-op when `pluginManager` is absent.
 */
export declare function unregisterAppBundleFromDsh(ctx: DshHostContext, packageName?: string): Promise<{
    removed: boolean;
    reason?: string;
}>;
