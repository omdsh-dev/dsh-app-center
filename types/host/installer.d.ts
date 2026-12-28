import { type AppDisplayMode, type AppManifestV2, type InstallPreviewPayload, type InstallSourceType } from '../shared/types.js';
import { type AppRegistry } from './registry.js';
export interface ParsedGitHubLocation {
    owner: string;
    repo: string;
    ref?: string;
    subpath?: string;
    repoUrl: string;
    canonicalLocation: string;
}
export declare function parseGitHubLocation(location: string, explicitRef?: string, explicitSubpath?: string): ParsedGitHubLocation;
export interface ParsedNpmSpec {
    packageName: string;
    version?: string;
    spec: string;
}
export declare function parseNpmSpec(location: string, explicitRef?: string): ParsedNpmSpec;
/**
 * Validates archive entry paths against zip-slip / tar-slip path traversal
 * BEFORE extraction.
 */
export declare function validateArchiveEntries(entries: readonly string[], destDir: string): void;
export declare function extractArchiveSafely(archivePath: string, destDir: string): void;
export declare class AppInstaller {
    private readonly registry;
    private readonly stagings;
    constructor(registry: AppRegistry);
    private cleanupExpired;
    dispose(): void;
    cancelStaging(stagingId: string): boolean;
    inspectInstallSource(params: {
        sourceType: InstallSourceType;
        location: string;
        ref?: string;
        subpath?: string;
    }): Promise<InstallPreviewPayload>;
    private fetchGitHubToDir;
    private fetchNpmToDir;
    confirmInstallApp(params: {
        stagingId: string;
        candidateIndex?: number;
        appId?: string;
        name?: string;
        displayMode: AppDisplayMode;
        overwrite?: boolean;
    }, options?: {
        shellBinaryPath?: string;
        skipCodesign?: boolean;
    }): {
        appId: string;
        appDir: string;
        manifest: AppManifestV2;
    };
    checkAppUpdate(appId: string): Promise<{
        hasUpdate: boolean;
        currentVersion: string;
        latestVersion?: string;
        reason?: string;
    }>;
    updateInstalledApp(appId: string, options?: {
        shellBinaryPath?: string;
        skipCodesign?: boolean;
    }): Promise<{
        appId: string;
        appDir: string;
        manifest: AppManifestV2;
    }>;
}
/**
 * Prompts macOS Finder picker for selecting a local directory or archive file.
 */
export declare function pickLocalInstallPathMacOS(kind: 'directory' | 'archive' | 'file'): Promise<string | null>;
