import { type AppModelRole, type AppModelsState, type BridgeStatusInfo, type CapabilityInvokeOptions, type CapabilityInvokeResult, type ContextInjectionRecord, type DelegatedSessionInfo, type ExposedCapabilityInfo, type ExtractedPtcSubCall, type ExtractedSessionMessage, type ExtractedToolTrace, type GlobalHotkeyBinding, type HostScreenshotActionSpec, type HotkeyCollectedImage, type HotkeyRunState, type HotkeyWorkflowStepKind, type LlmQueueStats, type ModelCatalogPayload, type ModelSelectionChoice, type PendingNavIntent } from '../shared/types.js';
import type { DelegateSessionInput } from './app-capabilities.js';
import { type LiveActivityTracker } from './live-activity.js';
import { type HelperCaptureRegion, type HelperManager } from './helper-manager.js';
import { type AppRegistry } from './registry.js';
import type { PermissionManager } from './permissions.js';
import { type DshHostContext, type DshSessionController } from './types-dsh.js';
/**
 * Computes floating studio window bounds for pre-capture flows.
 * - When Helper returns a `region` (top-left global logical screen points):
 *   - `mode === 'region'`: anchors the window right over the captured region so the image
 *     stays in place instead of jumping to the center of the screen.
 *   - `mode === 'screen'`: centers a comfortable studio window on the captured display.
 * - When `region` is absent: falls back to legacy pixel-dimension clamping.
 */
export declare function computeRegionAnchoredStudioBounds(mode: 'region' | 'screen', imgWidth?: number, imgHeight?: number, region?: HelperCaptureRegion): {
    x?: number;
    y?: number;
    width: number;
    height: number;
};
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
export interface WorkflowTemplateStepRecord {
    kind?: HotkeyWorkflowStepKind;
    appId: string;
    action: string;
    ok: boolean;
    result?: unknown;
    error?: string;
}
export interface WorkflowTemplateInputContext {
    text: string;
    clipboard: string;
    clipboardKind?: string;
    selection: string;
    files: string[];
    imageCount: number;
    images: HotkeyCollectedImage[];
}
export interface WorkflowTemplateContext {
    input?: WorkflowTemplateInputContext;
    prev?: WorkflowTemplateStepRecord;
    steps: WorkflowTemplateStepRecord[];
}
/**
 * Resolves `{{input.*}}`, `{{prev.*}}`, and `{{steps[i].*}}` template expressions recursively across
 * step input objects/arrays/strings. Standalone `{{...}}` string values preserve resolved types;
 * embedded expressions inside larger strings stringify cleanly.
 */
export declare function resolveWorkflowTemplate(value: unknown, ctx: WorkflowTemplateContext): unknown;
export interface HotkeyExecutionResult {
    ok: boolean;
    action: string;
    runId?: string;
    skipped?: boolean;
    results?: CapabilityInvokeResult[];
    error?: string;
}
export interface BridgeCapabilitiesProvider {
    listExposedCapabilities(appIdFilter?: string): ExposedCapabilityInfo[];
    listCapabilitiesForApp(callerAppId: string, appIdFilter?: string): ExposedCapabilityInfo[];
    canAppInvoke(callerAppId: string, targetAppId: string, actionName: string): {
        allowed: boolean;
        reason?: string;
    };
    canAppDelegateToDsh(appId: string): boolean;
    invokeCapability(appId: string, action: string, input?: unknown, options?: CapabilityInvokeOptions, signal?: AbortSignal): Promise<CapabilityInvokeResult>;
}
export interface DirectLlmRequestOptions {
    role?: AppModelRole;
    model?: ModelSelectionChoice;
    reasoningEffort?: string;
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
    fetchImpl?: typeof fetch;
    onPendingNav?: (nav: PendingNavIntent) => void;
    onHotkeyTriggered?: (payload: {
        bindingId: string;
        appId: string;
        action: string;
        shortcut?: string;
    }) => void;
    onHiddenSessionsChanged?: (sessionIds: string[]) => void;
    onOpenSession?: (payload: {
        sessionId: string;
        appId?: string;
        title?: string;
        cwd?: string;
    }) => void;
    onDelegatedSessionCreated?: (session: DelegatedSessionInfo) => void;
}
export declare class CapabilityBridge {
    private readonly ctx;
    private readonly registry;
    private readonly permissions;
    private readonly liveActivity?;
    private readonly helperManager?;
    private readonly fetchImpl?;
    private readonly llmQueue;
    private readonly host;
    private readonly requestedPort;
    private readonly wsPollIntervalMs;
    private readonly runtimeFilePath;
    private readonly wsClients;
    private readonly wsAppWaiters;
    private readonly autoListenOptions;
    private readonly audioCaptureOptions;
    private readonly audioSegmentQueues;
    private readonly pendingUiCapabilities;
    private capabilitiesProvider;
    private readonly onPendingNav?;
    private readonly onHotkeyTriggered?;
    private readonly onHiddenSessionsChanged?;
    private readonly onOpenSession?;
    private readonly onDelegatedSessionCreated?;
    private readonly buildPanels;
    private readonly pendingBuildPanelSessions;
    private readonly pendingPanelQuestions;
    private readonly rememberedPanelQuestions;
    private readonly hotkeyRuns;
    private readonly hostScreenshotActions;
    private readonly sessionPromptTitleCache;
    private readonly liveTimelineDebounceTimers;
    private disposeQuestionListener;
    private disposeLiveTimelineListener;
    private server;
    private boundPort;
    private startedAt;
    private stopped;
    constructor(ctx: DshHostContext, registry: AppRegistry, permissions: PermissionManager, options?: CapabilityBridgeOptions);
    setCapabilitiesProvider(provider: BridgeCapabilitiesProvider | null): void;
    registerHostScreenshotAction(spec: HostScreenshotActionSpec): () => void;
    listHostScreenshotActions(): HostScreenshotActionSpec[];
    private scheduleLiveTimelineBroadcast;
    private attachLiveTimelineBroadcastListener;
    private saveCapturedImageToApp;
    private writeCaptureLatestMeta;
    private extractTimelineFromProjection;
    private computeTimelineTaskStats;
    private toIsoStringOrUndefined;
    private toEpochMs;
    private isRawSessionIdTitle;
    private pickHumanSessionTitle;
    private resolveFirstUserPromptTitle;
    private buildLiveSessionsPayload;
    private listScreenshotActionsForApp;
    private invokeScreenshotActionForApp;
    private resolveDelegationCwd;
    delegateSessionForApp(appId: string, opts: DelegateSessionInput): Promise<DelegatedSessionInfo>;
    openDshSession(sessionId: string, appId?: string, meta?: {
        title?: string;
        cwd?: string;
    }): void;
    /**
     * Delegates a heavy/multi-step task from either a system universal hotkey or an app-scoped
     * hotkey into a VISIBLE DSH main session (`hidden: false`, `delegated: true`), supporting
     * optional collected screenshot images with graceful text-only fallback.
     */
    private delegateSessionFromHotkey;
    getHotkeyRunState(runId: string): HotkeyRunState | null;
    private pruneOldHotkeyRuns;
    private disposeHotkeyRunSession;
    private verifyRunnerToken;
    private extractRunnerToken;
    private emitHotkeyRunState;
    private createHotkeyRunSession;
    private openHotkeyRunnerPanel;
    private collectHotkeyInputs;
    private buildTemplateInputContext;
    private runHotkeySessionSteps;
    /**
     * Executes a centralized global hotkey binding (supporting 2-tier system/app scopes,
     * 6 composable pre-input collectors, Spotlight interactive floating runner, and
     * 6 mixed workflow step kinds).
     */
    executeHotkeyBinding(binding: GlobalHotkeyBinding, signal?: AbortSignal): Promise<HotkeyExecutionResult>;
    private renderHotkeyRunnerHtml;
    private handleHotkeyRunnerHttp;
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
    start(signal?: AbortSignal): Promise<BridgeStatusInfo>;
    broadcastToApp(appId: string, payload: Record<string, unknown>): number;
    private sanitizeWindowId;
    private validateFloatingEntry;
    private buildFloatingPanelOptions;
    private computePreCaptureWindowBounds;
    private resolvePrimaryAppPreCapture;
    private runPreCaptureAndOpenFloating;
    openAppFloating(appId: string, overrides?: Parameters<CapabilityBridge['buildFloatingPanelOptions']>[1] & {
        skipPreCapture?: boolean;
    }): Promise<{
        ok: boolean;
        visible: boolean;
    }>;
    toggleAppFloating(appId: string, overrides?: Parameters<CapabilityBridge['buildFloatingPanelOptions']>[1]): Promise<{
        ok: boolean;
        visible: boolean;
    }>;
    closeAppFloating(appId: string, opts?: {
        windowId?: string;
        closeAll?: boolean;
    }): Promise<{
        ok: boolean;
        visible: boolean;
    }>;
    hideAppFloating(appId: string, opts?: {
        windowId?: string;
    }): Promise<{
        ok: boolean;
        visible: boolean;
    }>;
    showAppFloating(appId: string, opts?: {
        windowId?: string;
        x?: number;
        y?: number;
        width?: number;
        height?: number;
        minWidth?: number;
        minHeight?: number;
        opacity?: number;
        alwaysOnTop?: boolean;
        focus?: boolean;
    }): Promise<{
        ok: boolean;
        visible: boolean;
    }>;
    setAppFloatingPosition(appId: string, opts: {
        x: number;
        y: number;
        windowId?: string;
    }): Promise<{
        ok: boolean;
    }>;
    private runLocalAppleOcr;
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
    openBuildPanel(appId: string, sessionId: string, appName?: string): boolean;
    claimPendingBuildPanelSession(sessionId: string, appId: string): void;
    releasePendingBuildPanelSession(sessionId: string): void;
    private openOrFocusBuildPanel;
    private renderBuildPanelHtml;
    private verifySessionBelongsToApp;
    private handleHttp;
    private handleUpgrade;
    private handleWsMessage;
}
