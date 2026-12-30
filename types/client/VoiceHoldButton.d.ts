/**
 * Unified Modern Dual-Mode Voice Input (`VoiceHoldButton.tsx`).
 *
 * Supports BOTH Hold-to-Talk (按住说话) AND Press-to-Talk / Click-to-Talk (按下说话)
 * in ONE seamless self-contained capsule (`mode?: 'hybrid' | 'hold' | 'toggle'`, default `'hybrid'`):
 * - Quick tap (< 320ms release): locks into hands-free recording with inline「点击完成」+ `×` cancel.
 * - Hold (>= 320ms) and release: stops immediately and transcribes.
 *
 * Strict containment guarantee:
 * - ALL states (`idle`, `starting`, `recording`, `transcribing`, `error`, `unavailable`)
 *   render strictly INSIDE the unified capsule — ZERO external error spans or overflow!
 */
import React from 'react';
import type { SpeechBridge, TranslateFn } from './types';
export type VoiceInputMode = 'hybrid' | 'hold' | 'toggle';
export interface VoiceHoldButtonProps {
    speechBridge?: SpeechBridge;
    t: TranslateFn;
    speechAvailable: boolean;
    disabled?: boolean;
    compact?: boolean;
    mode?: VoiceInputMode;
    /** Kept for compatibility; unified capsule always shows icon + concise label. */
    variant?: 'icon' | 'pill';
    /** Optional standalone STT handler (used by Swift --build-panel without DSH Client speechBridge). */
    transcribeAudioOverride?: (wavBase64: string) => Promise<string>;
    onTranscript: (text: string) => void;
}
export declare function VoiceHoldButton({ speechBridge, t, speechAvailable, disabled, compact, mode, variant, transcribeAudioOverride, onTranscript, }: VoiceHoldButtonProps): React.JSX.Element;
