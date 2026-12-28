/**
 * Typed client helpers for DSH Typert Remotes (`appCenterApps`, `appCenterBuilds`,
 * `appCenterHelper`, `appCenterSettings`), localStorage mode/onboarding persistence,
 * Cordis 4 strict-inject remote namespace capture, and typed UI service bridges
 * (`AppCenterApi`, `ModelBridge`, `SpeechBridge`, `SessionBridge`).
 *
 * ZERO legacy `/app-center` Connection RPC calls and ZERO `window.CustomEvent` bus hacks.
 */
import type { RemoteResult, RemoteStreamHandle } from '@deepseek-ai/dsh-typert-protocol';
import type { AppCenterApi } from './contract/slots';
import { type AppCenterAskInterceptor, type AppCenterStreamEvent, type DshClientContext, type ModelBridge, type PendingNavIntent, type SessionBridge, type SpeechBridge, type UserMode } from './types';
export declare function isUserMode(value: unknown): value is UserMode;
export declare function readStoredMode(): UserMode | null;
export declare function writeStoredMode(value: UserMode): boolean;
export declare function readStoredOnboardingVersion(): number;
export declare function writeStoredOnboardingVersion(version: number): boolean;
export declare function sidebarPanelIdForApp(appId: string): string;
export declare function registerInjectedLayoutService(ctx: DshClientContext, service: NonNullable<DshClientContext['layout']>): () => void;
export declare function selectDshPanel(ctx: DshClientContext, panelId: string): boolean;
/**
 * Safely read an optional Cordis 4 client service without triggering
 * `cannot get property "<name>" without inject`.
 * Always prefers `ctx.get(name)` when available; only falls back to direct
 * property access on plain test mocks without `ctx.get`.
 */
export declare function getClientService<T = unknown>(ctx: DshClientContext, name: string): T | undefined;
/**
 * Register a Cordis-injected remote namespace (captured inside `ctx.inject(['remote:<ns>'], ...)`)
 * so App Center client services can call it without triggering Cordis 4.3's
 * `cannot get property "remote:<ns>" without inject` error, and notify listeners once ready.
 */
export declare function registerInjectedRemoteNamespace(ctx: DshClientContext, namespace: string, service: unknown): () => void;
export declare function subscribeRemoteNamespace(ctx: DshClientContext | undefined, listener: () => void): () => void;
/**
 * Safely read a colon-keyed Remote namespace (e.g. `'speech'`, `'session'`, `'userQuestions'`,
 * `'appCenterApps'`, `'appCenterBuilds'`, `'appCenterHelper'`, `'appCenterSettings'`)
 * checking Cordis-injected captures first, then `ctx.get('remote:<ns>')`, then `remote[ns]`.
 */
export declare function getRemoteNamespace<T = unknown>(ctx: DshClientContext, namespace: string): T | undefined;
/**
 * Unwrap a DSH Typert `RemoteResult<T>` (`{ ok: true, value } | { ok: false, error }`)
 * cleanly into `T` or throw a readable `Error`.
 */
export declare function unwrapRemoteResult<T>(raw: RemoteResult<T> | T | unknown, endpoint: string): T;
/**
 * Open the Host Typert live push stream `appCenterSettings/watchEvents(signal)`.
 * Returns `null` if the remote namespace is not yet mounted.
 */
export declare function openWatchEventsStream(ctx: DshClientContext, signal?: AbortSignal): RemoteStreamHandle<AppCenterStreamEvent, never> | null;
/**
 * Build the typed `AppCenterApi` backed 100% by the 4 Typert Remote namespaces:
 * `appCenterApps`, `appCenterBuilds`, `appCenterHelper`, `appCenterSettings`.
 */
export declare function createAppCenterApi(ctx: DshClientContext, hooks: {
    navigateToView: (nav: PendingNavIntent) => void;
    openOnboarding: () => void;
    refreshState: (silent?: boolean) => Promise<void>;
}): AppCenterApi;
/** Open a session in the standard full DSH conversation view. */
export declare function openDshSession(ctx: DshClientContext, sessionId: string): boolean;
/** Send a follow-up / steering or queued message into a creation or iteration session. */
export declare function steerDshSession(ctx: DshClientContext, sessionId: string, text: string, signal?: AbortSignal, mode?: 'steer' | 'queue'): Promise<boolean>;
/** Cancel/stop a currently running creation session. */
export declare function cancelDshSession(ctx: DshClientContext, sessionId: string, signal?: AbortSignal): Promise<boolean>;
/** Check whether client-side DSH speech remote is reachable. */
export declare function hasClientSpeechRemote(ctx: DshClientContext): boolean;
/** Transcribe canonical 16 kHz mono PCM16 WAV base64 via DSH STT. */
export declare function transcribeAudioBase64(ctx: DshClientContext, audioBase64: string, signal?: AbortSignal): Promise<string>;
export declare function createSpeechBridge(ctx: DshClientContext): SpeechBridge;
export declare function createModelBridge(ctx: DshClientContext, api: AppCenterApi): ModelBridge;
export declare function createSessionBridge(ctx: DshClientContext, askInterceptor: AppCenterAskInterceptor): SessionBridge;
/** Safely convert raw SVG markup to a data URL for <img> rendering without innerHTML. */
export declare function svgToDataUrl(svg?: string): string | null;
/** Resolve the best displayable app icon URL (`iconDataUrl` for PNG/raster or `iconSvg`). */
export declare function resolveAppIconUrl(app?: {
    iconDataUrl?: string;
    iconSvg?: string;
} | null): string | null;
