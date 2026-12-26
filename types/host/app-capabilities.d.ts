import { type CapabilityInvokeOptions, type CapabilityInvokeResult, type ExposedCapabilityInfo } from '../shared/types.js';
import type { AppRegistry } from './registry.js';
import { type DshHostContext } from './types-dsh.js';
export interface CapabilityBridgeAdapter {
    getStatus(): {
        httpUrl: string;
        wsUrl: string;
    } | null;
    hasAppWsClient(appId: string): boolean;
    waitForAppWsClient(appId: string, timeoutMs: number, signal?: AbortSignal): Promise<boolean>;
    invokeAppUiCapability(appId: string, action: string, input: unknown, timeoutMs: number, signal?: AbortSignal): Promise<{
        ok: boolean;
        result?: unknown;
        error?: string;
    }>;
    openAppFloating(appId: string): Promise<{
        ok: boolean;
        visible: boolean;
    }>;
}
export interface AppCapabilitiesManagerOptions {
    ctx: DshHostContext;
    registry: AppRegistry;
    bridge: CapabilityBridgeAdapter;
    hasActiveEventSubscribers?: () => boolean;
    emitNavigateApp?: (appId: string, reason: string) => void;
    onCapabilitiesChanged?: (appId: string | undefined, capabilities: ExposedCapabilityInfo[]) => void;
    launchBundle?: (bundlePath: string) => {
        bundlePath: string;
        launched: boolean;
    };
    shellBinaryPath?: string;
    skipCodesign?: boolean;
    wakeTimeoutMs?: number;
}
export declare class AppCapabilitiesManager {
    private readonly ctx;
    private readonly registry;
    private readonly bridge;
    private readonly options;
    private readonly fibers;
    private disposed;
    constructor(options: AppCapabilitiesManagerOptions);
    /**
     * Scan all installed apps and synchronize their dynamic Cordis + Typert capability registrations.
     */
    syncAll(): Promise<void>;
    /**
     * Synchronize one app's dynamic Cordis service (`app.<appId>`) and Typert contribution
     * (`dsh-app-center/app/<appId>`). Disposes any previous registration before re-registering.
     */
    syncApp(appId: string, emitEvent?: boolean): Promise<void>;
    unregisterApp(appId: string, emitEvent?: boolean): Promise<void>;
    dispose(): Promise<void>;
    listExposedCapabilities(appIdFilter?: string): ExposedCapabilityInfo[];
    getCapabilitySchema(appId: string, actionName: string): ExposedCapabilityInfo | null;
    invokeCapability(appId: string, actionName: string, rawInput?: unknown, options?: CapabilityInvokeOptions, signal?: AbortSignal): Promise<CapabilityInvokeResult>;
    private executeHeadless;
    private executeUiRpc;
    private wakeAppUi;
    private buildContribution;
    private mountAppFiber;
    private notifyChanged;
}
