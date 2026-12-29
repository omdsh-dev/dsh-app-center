import { type AppDisplayMode, type AppManifestV2, type BuiltinAppCatalogItem } from '../shared/types.js';
import { type AppRegistry } from './registry.js';
export declare function compareSemver(a: string, b: string): number;
export declare function getBuiltinAppsRoot(pluginRoot: string): string;
export declare function getPackageAppsRoot(pluginRoot: string): string;
export declare function resolveBuiltinAppDir(pluginRoot: string, builtinId: string): string | null;
export declare function readBuiltinAppManifest(pluginRoot: string, builtinId: string): {
    dir: string;
    manifest: AppManifestV2;
} | null;
export declare function listBuiltinApps(registry: AppRegistry): BuiltinAppCatalogItem[];
export interface InstallBuiltinOptions {
    displayMode?: AppDisplayMode;
    overwrite?: boolean;
    targetAppId?: string;
    preserveDisplayMode?: boolean;
    shellBinaryPath?: string;
    skipCodesign?: boolean;
}
export declare function installBuiltinApp(registry: AppRegistry, builtinId: string, options?: InstallBuiltinOptions): {
    appId: string;
    appDir: string;
    manifest: AppManifestV2;
};
