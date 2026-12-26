import type { ExtractedSessionMessage, LiveBuildActivity } from '../shared/types.js';
import type { DshHostContext } from './types-dsh.js';
interface ActiveToolFrame {
    callId?: string;
    toolName: string;
    detail?: string;
}
interface SessionActivityState {
    startedAt: number;
    lastActivityAt: number;
    phase: LiveBuildActivity['phase'];
    toolName?: string;
    detail?: string;
    activeTools: number;
    activeToolStack: ActiveToolFrame[];
    trackedSubagents: number;
    recentActions: string[];
    liveReasoning: string;
    liveText: string;
    liveReasoningStartedAt?: number;
    liveStreamSeq: number;
}
export declare function extractSanitizedToolDetail(toolName: string, rawArgs: unknown): string | undefined;
export declare class LiveActivityTracker {
    private readonly sessions;
    attach(ctx: DshHostContext): () => void;
    private extractSessionId;
    private getOrCreate;
    private resetLiveStreamBuffer;
    private appendCapped;
    private extractStreamDelta;
    private pushRecentAction;
    handleAssistantStream(sessionId: string, frame: Record<string, unknown>, now?: number): void;
    handleSessionEvent(sessionId: string, event: Record<string, unknown>, now?: number): void;
    get(sessionId: string): SessionActivityState | undefined;
    getLiveStreamMessage(sessionId: string, now?: number): ExtractedSessionMessage | null;
    snapshot(sessionId: string, opts: {
        running: boolean;
        activeSubagents: number;
        pendingInput?: Array<'approval' | 'question' | 'other'>;
        now?: number;
    }): LiveBuildActivity;
}
/**
 * Append an in-flight streaming assistant draft (live reasoning / text) to polled
 * `ExtractedSessionMessage[]` without duplicating an already-committed tail message.
 */
export declare function appendLiveStreamDraft(messages: ExtractedSessionMessage[], draft: ExtractedSessionMessage | null): ExtractedSessionMessage[];
export {};
