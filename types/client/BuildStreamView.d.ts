/**
 * Shared DSH-Native Responsive Build Stream View (`BuildStreamView.tsx`).
 *
 * Wraps the unified `AgentOutputView` (`mode="build"`) from `dsh-app-center-ui`
 * (`packages/dsh-app-ui/src/AgentOutputView.tsx`) so CreateStudio Stage 2,
 * EmbeddedAppView's in-place Quick-Edit drawer, and Swift `--build-panel` all share
 * ONE single-source-of-truth build stream UI while keeping full DSH-native
 * `TimelineView`, `ModelSelector`, `VoiceHoldButton`, `VisualAskCard`, and
 * `SessionApprovalCard` integration.
 */
import React from 'react';
import { AgentOutputView, formatElapsedMmSs, type ChatComposerSendMode, type ChatMessage, type ComposerTriggerConfig, type ContextChipItem, type ImageUrlResolver } from '../../packages/dsh-app-ui/dist/index.js';
import { type TimelineSessionSource } from './TimelineView';
import type { LiveBuildActivity, ModelBridge, ModelCatalogPayload, ModelSelectionChoice, SpeechBridge, TranslateFn } from './types';
export { AgentOutputView, formatElapsedMmSs };
export interface OptimisticUserState {
    id: string;
    text: string;
    minCount: number;
}
/**
 * Reconcile normalized polled session messages with any pending optimistic user bubble
 * and mark the tail assistant message as `streaming: true` while the session is actively
 * running so `AgentOutputView` renders live 4-layer `TextShimmer` progress without flicker.
 */
export declare function resolvePolledMessages(normalized: ChatMessage[], isRunning: boolean, optimistic: OptimisticUserState | null): {
    messages: ChatMessage[];
    nextOptimistic: OptimisticUserState | null;
};
export declare function formatLiveActivityLabel(activity: LiveBuildActivity | null, t: TranslateFn): {
    primary: string;
    showSubagentPill: boolean;
};
export declare function CompactMarkdown({ text }: {
    text: string;
}): React.JSX.Element;
export interface BuildStreamViewProps {
    sessionBridge?: TimelineSessionSource;
    modelBridge?: ModelBridge;
    speechBridge?: SpeechBridge;
    t: TranslateFn;
    sessionId: string;
    appId?: string;
    appName: string;
    initialPrompt?: string;
    isRunning: boolean;
    isCompleted: boolean;
    elapsedSec: number;
    lastError: string | null;
    notice?: {
        kind: 'status' | 'error';
        text: string;
    } | null;
    /** Unified multi-turn messages for DSH native 4-layer rendering. */
    messages?: ChatMessage[];
    lastAssistantText?: string;
    fallbackNarrative: string;
    liveActivity: LiveBuildActivity | null;
    fallbackTimeline?: unknown;
    /** Optional custom inline approval element rendered above timeline/text. */
    approvalNode?: React.ReactNode;
    /** Optional custom inline visual ask element (better-ask or VisualAskCard). */
    askNode?: React.ReactNode;
    /** Compact floating panel mode (used in Swift --build-panel and Quick-Edit drawer). */
    compactMode?: boolean;
    /** Steer / follow-up bar props */
    steerText: string;
    sendingSteer: boolean;
    stopping: boolean;
    speechAvailable?: boolean;
    /** Optional standalone STT handler (used by Swift --build-panel without DSH Client ctx). */
    transcribeAudioOverride?: (wavBase64: string) => Promise<string>;
    onSteerChange: (value: string) => void;
    onSendSteer: (text?: string, mode?: ChatComposerSendMode) => void | Promise<void>;
    onStop: () => void;
    /** Model selector props */
    selectedModel: ModelSelectionChoice | null;
    onModelChange: (next: ModelSelectionChoice) => void | Promise<void>;
    loadCatalogOverride?: () => Promise<ModelCatalogPayload>;
    selectModelOverride?: (selection: ModelSelectionChoice) => Promise<void>;
    /** Completion actions */
    launching?: boolean;
    onLaunchBuiltApp?: () => void;
    onOpenAppDetail?: () => void;
    /** Optional unified `@` / `/` composer triggers and context chips. */
    triggers?: ComposerTriggerConfig[];
    contextChips?: ContextChipItem[];
    onRemoveContextChip?: (id: string) => void;
    onAddContextChip?: (chip: ContextChipItem) => void;
    /** Optional sync/async resolver for embedded images in markdown replies. */
    resolveImageUrl?: ImageUrlResolver;
}
export declare function BuildStreamView({ sessionBridge, modelBridge, speechBridge, t, sessionId, appName, initialPrompt, isRunning, isCompleted, elapsedSec, lastError, notice, messages, lastAssistantText, fallbackNarrative, liveActivity, fallbackTimeline, approvalNode, askNode, compactMode, steerText, sendingSteer, stopping, speechAvailable, transcribeAudioOverride, onSteerChange, onSendSteer, onStop, selectedModel, onModelChange, loadCatalogOverride, selectModelOverride, launching, onLaunchBuiltApp, onOpenAppDetail, triggers, contextChips, onRemoveContextChip, onAddContextChip, resolveImageUrl, }: BuildStreamViewProps): React.JSX.Element;
