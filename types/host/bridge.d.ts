import { type AppModelRole, type AppModelsState, type BridgeStatusInfo, type CapabilityInvokeOptions, type CapabilityInvokeResult, type ContextInjectionRecord, type ExposedCapabilityInfo, type ExtractedPtcSubCall, type ExtractedSessionMessage, type ExtractedToolTrace, type LlmQueueStats, type ModelCatalogPayload, type ModelSelectionChoice, type PendingNavIntent } from '../shared/types.js';
import { type LiveActivityTracker } from './live-activity.js';
import type { HelperManager } from './helper-manager.js';
import { type AppRegistry } from './registry.js';
import type { PermissionManager } from './permissions.js';
import { type DshHostContext, type DshSessionController } from './types-dsh.js';
export type { ContextInjectionRecord, ExtractedPtcSubCall, ExtractedSessionMessage, ExtractedToolTrace };
export declare function extractContextInjectionsFromText(text: string, idPrefix?: string): ContextInjectionRecord[];
export declare function stripInternalReminderMarkup(text: string): string;
export declare function extractMessagesFromRecords(records: unknown[] | undefined): {
    messages: ExtractedSessionMessage[];
    lastAssistantText: string;
};
export declare function readSessionMessages(controller: DshSessionController, sessionId: string, signal: AbortSignal, maxMessages?: number): Promise<{
    messages: ExtractedSessionMessage[];
    lastAssistantText: string;
}>;
export declare function readLastAssistantText(controller: DshSessionController, sessionId: string, signal: AbortSignal): Promise<string>;
export declare function normalizeModelCatalog(raw: unknown): ModelCatalogPayload;
export declare function resolveHostModelCatalog(ctx: DshHostContext): Promise<ModelCatalogPayload>;
export declare function parseModelSelection(raw: unknown): ModelSelectionChoice | undefined;
/**
 * Resolves default global App Models from the live host catalog:
 * - Prefers DeepSeek Flash (provider matching `deepseek`, model matching `flash`)
 *   with `reasoningEffort: 'high'` for `primary` and `reasoningEffort: 'low'` for `auxiliary`.
 * - Falls back cleanly to catalog default or first available model when Flash isn't present.
 */
export declare function resolveDefaultAppModels(catalog: ModelCatalogPayload): {
    primary: ModelSelectionChoice | null;
    auxiliary: ModelSelectionChoice | null;
};
export declare function resolveAppModelsState(ctx: DshHostContext, registry: AppRegistry): Promise<{
    state: AppModelsState;
    catalog: ModelCatalogPayload;
}>;
export declare class AsyncConcurrencyQueue {
    private limit;
    private active;
    private readonly waiters;
    constructor(maxConcurrency?: number);
    getStats(): LlmQueueStats;
    setLimit(nextLimit: number): LlmQueueStats;
    private createRelease;
    private drain;
    acquire(signal?: AbortSignal): Promise<() => void>;
}
export declare function parseStrictJsonOutput(rawText: string): {
    ok: true;
    value: unknown;
    normalizedText: string;
} | {
    ok: false;
    error: string;
};
export interface BridgeCapabilitiesProvider {
    listExposedCapabilities(appIdFilter?: string): ExposedCapabilityInfo[];
    invokeCapability(appId: string, action: string, input?: unknown, options?: CapabilityInvokeOptions, signal?: AbortSignal): Promise<CapabilityInvokeResult>;
}
export interface DirectLlmRequestOptions {
    role?: AppModelRole;
    model?: ModelSelectionChoice;
    system?: string;
    prompt?: string;
    messages?: Array<Record<string, unknown>>;
    images?: unknown[];
    allowImageFallback?: boolean;
    temperature?: number;
    maxTokens?: number;
    stop?: string[];
    json?: boolean;
    responseFormat?: unknown;
    jsonSchema?: Record<string, unknown>;
    jsonMaxRetries?: number;
    signal?: AbortSignal;
}
export interface DirectLlmCompleteResult {
    ok: boolean;
    text: string;
    parsedJson?: unknown;
    jsonMode?: 'native' | 'prompt-fallback';
    jsonRetries?: number;
    imageFallbackUsed?: boolean;
    reasoning?: string;
    finishReason: string;
    usage?: Record<string, unknown>;
    model: ModelSelectionChoice;
}
export interface CapabilityBridgeOptions {
    host?: string;
    port?: number;
    wsPollIntervalMs?: number;
    liveActivity?: LiveActivityTracker;
    helperManager?: HelperManager;
    onPendingNav?: (nav: PendingNavIntent) => void;
    onHotkeyTriggered?: (payload: {
        bindingId: string;
        appId: string;
        action: string;
        shortcut?: string;
    }) => void;
    onHiddenSessionsChanged?: (sessionIds: string[]) => void;
}
export declare class CapabilityBridge {
    private readonly ctx;
    private readonly registry;
    private readonly permissions;
    private readonly liveActivity?;
    private readonly helperManager?;
    private readonly llmQueue;
    private readonly host;
    private readonly requestedPort;
    private readonly wsPollIntervalMs;
    private readonly runtimeFilePath;
    private readonly wsClients;
    private readonly wsAppWaiters;
    private readonly pendingUiCapabilities;
    private capabilitiesProvider;
    private readonly onPendingNav?;
    private readonly onHotkeyTriggered?;
    private readonly onHiddenSessionsChanged?;
    private readonly buildPanels;
    private readonly pendingBuildPanelSessions;
    private readonly pendingPanelQuestions;
    private readonly rememberedPanelQuestions;
    private disposeQuestionListener;
    private server;
    private boundPort;
    private startedAt;
    private stopped;
    constructor(ctx: DshHostContext, registry: AppRegistry, permissions: PermissionManager, options?: CapabilityBridgeOptions);
    setCapabilitiesProvider(provider: BridgeCapabilitiesProvider | null): void;
    hasAppWsClient(appId: string): boolean;
    waitForAppWsClient(appId: string, timeoutMs: number, signal?: AbortSignal): Promise<boolean>;
    private notifyAppWsWaiters;
    invokeAppUiCapability(appId: string, action: string, input: unknown, timeoutMs: number, signal?: AbortSignal): Promise<{
        ok: boolean;
        result?: unknown;
        error?: string;
    }>;
    completeLlmDirect(options: DirectLlmRequestOptions): Promise<DirectLlmCompleteResult>;
    streamLlmDirect(options: DirectLlmRequestOptions, onChunk?: (chunk: Record<string, unknown>) => void): Promise<DirectLlmCompleteResult>;
    getLlmQueueStats(): LlmQueueStats;
    setLlmMaxConcurrency(limit: number): LlmQueueStats;
    getStatus(): BridgeStatusInfo | null;
    start(): Promise<BridgeStatusInfo>;
    broadcastToApp(appId: string, payload: Record<string, unknown>): number;
    private buildFloatingPanelOptions;
    openAppFloating(appId: string, overrides?: Parameters<CapabilityBridge['buildFloatingPanelOptions']>[1]): Promise<{
        ok: boolean;
        visible: boolean;
    }>;
    toggleAppFloating(appId: string, overrides?: Parameters<CapabilityBridge['buildFloatingPanelOptions']>[1]): Promise<{
        ok: boolean;
        visible: boolean;
    }>;
    closeAppFloating(appId: string): Promise<{
        ok: boolean;
        visible: boolean;
    }>;
    private findLiveBuildPanelAppId;
    private handoffPendingPanelQuestion;
    private attachBuildPanelQuestionListener;
    stop(): Promise<void>;
    private authenticateRequest;
    private setCorsHeaders;
    private sendJson;
    private parseCookieToken;
    private authenticateAppAssetRequest;
    private readJsonBody;
    private checkCapability;
    private openOrFocusBuildPanel;
    private renderBuildPanelHtml;
    private verifySessionBelongsToApp;
    private handleHttp;
    private handleUpgrade;
    private handleWsMessage;
}
