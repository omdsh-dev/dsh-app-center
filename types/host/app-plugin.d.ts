/**
 * Standalone DSH APP Plugin Host Factory (`dsh-app-center/app-plugin`).
 *
 * Used by independent publishable APP plugin packages (`dsh-app-<id>/index.js`)
 * and local scaffolded APPs (`plugin-host.js`) to register themselves with
 * `ctx.appCenter` and synchronize their editable working copy.
 */
import type { Context } from '@deepseek-ai/cordis';
export interface AppPluginHostOptions {
    /** NPM / DSH plugin package name (e.g. `dsh-app-paper-reader`). */
    packageName: string;
    /** Canonical App Center appId (e.g. `paper-reader`). */
    appId: string;
    /** Directory containing the upstream `app.json` payload (accepts `URL` or absolute path). */
    appDir: string | URL;
    /** Semver version of this upstream plugin package. */
    version: string;
    /** Optional display name override. */
    name?: string;
}
export interface AppPluginRegistrationSpec {
    packageName: string;
    appId: string;
    upstreamDir: string;
    version: string;
    name?: string;
}
export interface DefinedAppPluginHost {
    readonly name: string;
    readonly inject: readonly ['appCenter'];
    apply(ctx: Context): void;
}
/**
 * Creates a standard Cordis Host plugin that waits for `appCenter` via
 * `ctx.inject(['appCenter'], ...)` and calls `ctx.appCenter.registerAppPlugin(...)`.
 */
export declare function defineAppPluginHost(options: AppPluginHostOptions): DefinedAppPluginHost;
export default defineAppPluginHost;
