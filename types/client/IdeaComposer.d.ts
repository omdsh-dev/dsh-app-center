/**
 * Shared DSH-Native Idea Composer (`IdeaComposer.tsx`) used in BOTH Empty Home
 * (`AppList.tsx`) and `CreateStudio.tsx` Stage 1.
 *
 * Styled pixel-for-pixel after DSH Desktop's native `InputBar`:
 * - Elevated `--dsw-specific-input-major` card with `--dsw-radius-panel` and
 *   `--dsw-elevation-soft` (`data-composer-card=""` anchors native ModelSelect toasts)
 * - Auto-growing borderless `<textarea>` (`Enter` sends, `Shift+Enter` newline, `⌘↵` sends)
 * - Bottom toolbar row:
 *   - Left: DSH-native sliding Toggle Switch (`role="switch"`) for「跳过自动校验」
 *   - Right: DSH-native `ModelSelector` + compact icon `VoiceHoldButton` +
 *     34×34 circular primary blue Send button (`↑`)
 */
import React from 'react';
import type { ModelBridge, ModelSelectionChoice, SpeechBridge, TranslateFn } from './types';
export interface IdeaComposerProps {
    modelBridge?: ModelBridge;
    speechBridge?: SpeechBridge;
    t: TranslateFn;
    value: string;
    placeholder: string;
    submitLabel: string;
    submittingLabel: string;
    submitting: boolean;
    speechAvailable: boolean;
    autoFocus?: boolean;
    skipSelfVerify: boolean;
    onSkipSelfVerifyChange: (next: boolean) => void;
    selectedModel: ModelSelectionChoice | null;
    onModelChange: (next: ModelSelectionChoice) => void;
    onChange: (next: string) => void;
    onSubmit: () => void;
    /** Optional extra slot content (`app-center.create.composer.extra`). */
    extraNode?: React.ReactNode;
}
export declare function IdeaComposer({ modelBridge, speechBridge, t, value, placeholder, submitLabel, submittingLabel, submitting, speechAvailable, autoFocus, skipSelfVerify, onSkipSelfVerifyChange, selectedModel, onModelChange, onChange, onSubmit, extraNode, }: IdeaComposerProps): React.JSX.Element;
