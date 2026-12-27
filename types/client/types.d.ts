/**
 * Client-side TypeScript types, re-exporting shared Host<->Client contracts
 * from `src/shared/types.ts` plus DSH Client Context surfaces.
 */
export * from '../shared/types';
import type React from 'react';
import type { VisualAskQuestion } from '../shared/types';
export interface BetterAskUserEmbedService {
    subscribe(listener: () => void): () => void;
    getPending(sessionId: string): unknown | null;
    EmbeddedQuestionPanel: React.ComponentType<{
        sessionId: string;
        onLetAiDecide?: () => void;
        letAiDecideLabel?: string;
        letAiDecideMessage?: string;
    }>;
}
export interface AskAnswerItem {
    id: string;
    selected: string[];
    custom?: string;
}
export interface AskAnswerBatch {
    answers: AskAnswerItem[];
}
export type PendingApprovalOutcome = 'allowed-once' | 'rejected' | 'cancelled' | 'unavailable';
export interface PendingApprovalInteraction {
    sessionId: string;
    kind: 'approval';
    key: string;
    toolName: string;
    callId?: string;
    reason?: string;
    displayReason?: unknown;
    readonly answerable: boolean;
    answer(outcome: PendingApprovalOutcome): Promise<void>;
    delegate?(): void;
    abort?(reason: unknown): void;
}
export interface PendingInteractionGeneric {
    sessionId?: string;
    kind?: string;
    key?: string;
    answerable?: boolean;
    [key: string]: unknown;
}
export type PendingInteractionLike = PendingApprovalInteraction | PendingInteractionGeneric;
export interface PendingVisualAsk {
    key: string;
    sessionId: string;
    callId?: string;
    questions: VisualAskQuestion[];
    resolve: (answer: AskAnswerBatch) => void;
    reject: (reason?: unknown) => void;
}
export type AskWaterfallHandler = (owner: unknown, request: unknown, next: () => Promise<unknown>) => Promise<unknown>;
/**
 * Cordis service provided as `appCenterAskInterceptor` so `dsh-better-ask-user`
 * deterministically yields (`return next()`) for active CreateStudio sessions
 * regardless of FIFO plugin load order.
 */
export interface AppCenterAskInterceptor {
    claims(sessionId: string): boolean;
    claim(sessionId: string, handler?: AskWaterfallHandler): () => void;
    release(sessionId: string): void;
    dispatch(owner: unknown, request: unknown, next: () => Promise<unknown>): Promise<unknown>;
    shouldUseBetterAsk?(sessionId: string, request?: unknown): boolean;
}
export interface BetterAskScopeProvider {
    shouldHandle(sessionId: string, request?: unknown): boolean;
    isSessionInScope(sessionId: string, request?: unknown): boolean;
    subscribe(listener: () => void): () => void;
}
export interface BetterAskUserClientScopeService {
    setSessionScopeFilter?(filter: ((sessionId: string, request?: unknown) => boolean) | null): void;
    refresh?(): void;
}
export interface DshSessionListSnapshot {
    byId?: Record<string, {
        id: string;
        running?: boolean;
        title?: string;
        cwd?: string;
    }>;
    projectionsBySession?: Record<string, {
        values?: Record<string, unknown>;
    }>;
}
export interface SpeechBridge {
    hasSpeechRemote(): boolean;
    transcribeAudio(wavBase64: string, signal?: AbortSignal): Promise<string>;
    subscribeRemote(listener: () => void): () => void;
}
export interface ModelSlotEntry {
    component: unknown;
    inject?: (...args: unknown[]) => Record<string, unknown>;
    locale?: string;
}
export interface ModelBridge {
    fetchCatalog(): Promise<import('../shared/types').ModelCatalogPayload>;
    applySessionModel(sessionId: string, selection: import('../shared/types').ModelSelectionChoice): Promise<void>;
    getNativeModelSlotEntry(): ModelSlotEntry | null;
    getSlotEntries(key: string): readonly ModelSlotEntry[];
    bindLocale(ns: string): TranslateFn;
    resolveLocaleText?(value: unknown): string | undefined;
    subscribeSessions(listener: () => void): () => void;
    getSessionsSnapshot(): DshSessionListSnapshot | undefined;
    subscribeRemote(listener: () => void): () => void;
}
export interface SessionTimelineFace {
    getSnapshot(): unknown;
    subscribe(listener: () => void): () => void;
}
export interface SessionBridge {
    openSession(sessionId: string): boolean;
    steerSession(sessionId: string, text: string, signal?: AbortSignal, mode?: 'steer' | 'queue'): Promise<boolean>;
    cancelSession(sessionId: string, signal?: AbortSignal): Promise<boolean>;
    subscribeSessions(listener: () => void): () => void;
    getSessionsSnapshot(): DshSessionListSnapshot | undefined;
    getTimelineFace(sessionId: string): SessionTimelineFace | undefined;
    subscribePendingInteractions(listener: () => void): () => void;
    getPendingInteractionsSnapshot(): Map<string, PendingInteractionLike> | undefined;
    resolveLocaleText(value: unknown): string | undefined;
    getBetterAskEmbedService(): BetterAskUserEmbedService | undefined;
    hasBetterAskPanelFactory(): boolean;
    claimFallbackAskWaterfall(sessionId: string, onAsk: (ask: PendingVisualAsk | null) => void): {
        dispose: () => void;
        delegate: () => void;
    };
}
/** Minimal DSH 0.4.0-rc.1 Client Context surface consumed by App Center's entry layer (`src/client/index.ts`). */
export interface DshClientContext {
    fiber?: {
        readonly signal?: AbortSignal;
        task?<T>(callback: () => Promise<T> | T): Promise<T>;
    };
    get?<T = unknown>(key: string): T | undefined;
    inject?(deps: readonly string[], callback: (ctx: DshClientContext) => void): (() => void) | void;
    on?(event: string, listener: (...args: unknown[]) => void): () => void;
    provide?(name: string, value: unknown): (() => void) | void;
    reflect?: {
        provide(name: string, value: unknown): (() => void) | void;
    };
    effect(fn: () => (() => void) | Promise<(() => void) | void> | void, label?: string): () => void;
    locale: {
        register(ns: string, dicts: Record<string, Record<string, string>>): () => void;
        bind(ns: string): (key: string, params?: Record<string, string | number>) => string;
        resolveText?(value: unknown): string | undefined;
    };
    slots: {
        inject(name: string, fn: () => (() => void) | void): () => void;
        register(meta: Record<string, unknown>, component: unknown): () => void;
        registerFactory?(meta: Record<string, unknown>, component: unknown): () => void;
        factory?(name: string): unknown;
        entries?(key: string): ReadonlyArray<{
            component: unknown;
            options?: Record<string, unknown>;
            inject?: (...args: unknown[]) => Record<string, unknown>;
            locale?: string;
        }>;
        entriesOfSlot?(key: string): ReadonlyArray<{
            component: unknown;
            options?: Record<string, unknown>;
            inject?: (...args: unknown[]) => Record<string, unknown>;
            locale?: string;
        }>;
    };
    connection?: {
        rpc: {
            call(channel: string, method: string, payload: unknown, signal?: AbortSignal): Promise<unknown>;
        };
    };
    uiWorkspace?: {
        openSession(target: string): void;
    };
    layout?: {
        selectPanel?(panelId: string | null): void;
    };
    uiSession?: {
        pendingInteractions?: {
            getSnapshot(): Map<string, PendingInteractionLike> | undefined;
            subscribe(listener: () => void): () => void;
        };
    };
    betterAskUserEmbed?: BetterAskUserEmbedService;
    betterAskUserScope?: BetterAskUserClientScopeService;
    sessions?: {
        scopeOf?(owner: unknown): string | undefined;
        list: {
            getSnapshot(): {
                byId?: Record<string, {
                    id: string;
                    running?: boolean;
                    title?: string;
                    cwd?: string;
                }>;
                projectionsBySession?: Record<string, {
                    values?: Record<string, unknown>;
                }>;
            };
            subscribe(listener: () => void): () => void;
        };
        binding?(id: string): {
            session: {
                projections: {
                    faceOf(key: string): {
                        getSnapshot(): unknown;
                        subscribe(listener: () => void): () => void;
                    } | undefined;
                };
            };
        } | undefined;
        using?<T>(target: string, options: {
            source: string;
            signal?: AbortSignal;
        }, operation: (reference: {
            ready: Promise<{
                session: {
                    getSnapshot?(): {
                        removed?: boolean;
                        openState?: string;
                        running?: boolean;
                    };
                    prompt?(parts: Array<{
                        type: 'text';
                        text: string;
                    }>, mode: 'steer' | 'queue', signal?: AbortSignal): Promise<{
                        ok: boolean;
                        error?: {
                            message?: string;
                        };
                    }>;
                    cancel?(signal?: AbortSignal): Promise<unknown>;
                };
            }>;
        }) => Promise<T>): Promise<T>;
    };
    remote?: {
        $mount?(contribution: unknown): Promise<() => Promise<void> | void>;
        $on?(event: string, listener: (this: unknown, request: unknown, next: () => Promise<unknown>) => Promise<unknown>): () => void;
        [namespace: string]: unknown;
        speech?: {
            transcribe(request: {
                audioBase64: string;
                providerId?: string;
                language?: string;
            }, signal?: AbortSignal): Promise<{
                ok: true;
                value: {
                    text: string;
                    audioSeconds?: number;
                    inferenceSeconds?: number;
                };
            } | {
                ok: false;
                error?: {
                    code?: string;
                    message?: string;
                };
            } | {
                text: string;
                audioSeconds?: number;
                inferenceSeconds?: number;
            }>;
        };
        session?: {
            cancel?(sessionId: string, signal?: AbortSignal): Promise<unknown>;
            modelCatalog?(): Promise<unknown>;
            selectModel?(request: {
                sessionId: string;
                provider: string;
                model: string;
                reasoningEffort?: string;
            }): Promise<{
                ok?: boolean;
                error?: {
                    code?: string;
                    message?: string;
                };
            }>;
        };
        userQuestions?: {
            attachWait?(sessionId: string, callId: string, signal?: AbortSignal): AsyncIterable<{
                remainingMs: number;
            }> & {
                dispose?(): void;
            };
            answer?(sessionId: string, callId: string, answer: AskAnswerBatch): Promise<{
                ok: boolean;
                value?: boolean;
                error?: {
                    message?: string;
                };
            }>;
        };
    };
}
export type TranslateFn = (key: string, params?: Record<string, string | number>) => string;
