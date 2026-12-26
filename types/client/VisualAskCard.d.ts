/**
 * Fallback Visual Prototype Ask Card (`VisualAskCard.tsx`):
 * Used ONLY when `betterAskUserEmbed` is absent.
 * - Renders pending `user-questions/request` inside CreateStudio.
 * - Uses `ScaledPrototypeFrame` (`ResizeObserver` logical 900px viewport) so
 *   desktop HTML prototypes fit cleanly edge-to-edge without clipping or ugly
 *   horizontal scrollbars.
 * - Supports max 2-column side-by-side comparison lightbox (`并排对比`) with
 *   fit-to-view / 1:1 toggle, plus single-item zoom lightbox, single/multi
 *   select, optional custom text + `VoiceHoldButton`, and「由 AI 自主决定，不再询问」.
 */
import React from 'react';
import type { PendingVisualAsk, SpeechBridge, TranslateFn } from './types';
export interface VisualAskCardProps {
    speechBridge?: SpeechBridge;
    t: TranslateFn;
    ask: PendingVisualAsk;
    appId?: string;
    speechAvailable: boolean;
    /** Visual HTML loader (`appCenterBuilds.readVisualFile` wrapper or standalone override). */
    loadVisualOverride?: (visualPath: string) => Promise<string>;
    /** Optional standalone STT handler (used by Swift --build-panel). */
    transcribeAudioOverride?: (wavBase64: string) => Promise<string>;
    onSubmitted?: () => void;
}
export declare function VisualAskCard({ speechBridge, t, ask, speechAvailable, loadVisualOverride, transcribeAudioOverride, onSubmitted, }: VisualAskCardProps): React.JSX.Element | null;
