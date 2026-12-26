/**
 * Auto-configures DSH Voice Input (STT) and Read Aloud (TTS) to use
 * remote API providers (`deepseek-asr` and `deepseek-tts`) whenever available.
 *
 * Strictly Cordis 4 safe: uses `ctx.inject([...], ...)` and `getHostService(ctx, ...)`
 * exclusively — never performs undeclared direct `ctx.<prop>` reads.
 */
import type { VoiceStatusInfo } from '../shared/types.js';
import { type DshHostContext } from './types-dsh.js';
export declare const REMOTE_STT_PROVIDER_ID = "deepseek-asr";
export declare const REMOTE_TTS_PROVIDER_ID = "deepseek-tts";
export type VoiceSetupOutcome = 'configured' | 'already-remote' | 'provider-unavailable' | 'missing' | 'error';
export interface RemoteVoiceSetupResult {
    stt: VoiceSetupOutcome;
    tts: VoiceSetupOutcome;
    voice: VoiceStatusInfo;
    errors: string[];
}
export declare function getVoiceStatus(ctx: DshHostContext): Promise<VoiceStatusInfo>;
export declare function ensureRemoteStt(ctx: DshHostContext): Promise<{
    status: VoiceSetupOutcome;
    error?: string;
}>;
export declare function ensureRemoteTts(ctx: DshHostContext): Promise<{
    status: VoiceSetupOutcome;
    error?: string;
}>;
export declare function ensureRemoteVoiceCapabilities(ctx: DshHostContext): Promise<RemoteVoiceSetupResult>;
/**
 * Hooks into Cordis lifecycle so remote STT (`deepseek-asr`) and TTS (`deepseek-tts`)
 * are automatically configured as soon as those services mount (never blocks startup).
 */
export declare function bindRemoteVoiceSetup(ctx: DshHostContext): void;
