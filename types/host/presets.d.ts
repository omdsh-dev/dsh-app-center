import { type AppManifestV2, type UserMode } from '../shared/types.js';
export declare function presetIdForMode(mode: UserMode): string;
export declare function buildCreateInitialPrompt(params: {
    idea: string;
    mode: UserMode;
    appId: string;
    appDir: string;
    pluginRoot: string;
    skipSelfVerify?: boolean;
}): string;
export interface VisualFeedbackContext {
    annotationImagePath?: string;
    region?: {
        x?: number;
        y?: number;
        w?: number;
        h?: number;
        viewportWidth?: number;
        viewportHeight?: number;
    };
    domHint?: string;
    hasAnnotations?: boolean;
}
export declare function buildIterateInitialPrompt(params: {
    manifest: AppManifestV2;
    appDir: string;
    pluginRoot: string;
    instruction?: string;
    feedback?: VisualFeedbackContext;
    skipSelfVerify?: boolean;
}): string;
