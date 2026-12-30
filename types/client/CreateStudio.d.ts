/**
 * Immersive Full-Width Agent Hub Workspace (`CreateStudio.tsx`):
 * - Replaces the legacy 2-stage creation page with an immersive full-width conversation
 *   workspace backed by a collapsible `SessionHistoryPanel` sidebar (left) + unified
 *   `BuildStreamView` (`AgentOutputView` + `TimelineView` + `dsh-better-ask-user` /
 *   `VisualAskCard` + `SessionApprovalCard` + `@`/`/` triggers).
 * - Supports:
 *     1. Seamless switching across all visible App Center Hub & App Build sessions
 *        (synchronized 1:1 with DSH's left main sidebar via `hidden: false`).
 *     2. Pinning, inline renaming, and 2-step deletion in the History Sidebar.
 *     3. Starting a fresh Hub conversation or iterating on a specific app right inside
 *        the workspace, with `@` installed APP mention chips and `/` slash commands.
 */
import React from 'react';
import type { AppCenterApi, AppCenterRenderFactorySlot, AppCenterRenderSlot } from './contract/slots';
import { type AppCenterAskInterceptor, type AppSummary, type HubSessionItem, type ModelBridge, type SessionBridge, type SpeechBridge, type TranslateFn, type UserMode } from './types';
export interface CreateStudioProps {
    api: AppCenterApi;
    sessionBridge: SessionBridge;
    modelBridge: ModelBridge;
    speechBridge: SpeechBridge;
    renderSlot?: AppCenterRenderSlot;
    renderFactorySlot?: AppCenterRenderFactorySlot;
    t: TranslateFn;
    mode: UserMode;
    apps: readonly AppSummary[];
    hubSessions: readonly HubSessionItem[];
    onHubSessionsUpdated?: (sessions: HubSessionItem[]) => void;
    onOpenInstallModal?: () => void;
    onOpenSettings?: () => void;
    speechAvailable: boolean;
    askInterceptor?: AppCenterAskInterceptor;
    initialIdea?: string;
    initialPrompt?: string;
    initialSessionId?: string;
    initialAppId?: string;
    initialAppName?: string;
    initialOpenHistory?: boolean;
    iterateApp?: {
        appId: string;
        appName: string;
    };
    onNotify?: (kind: 'status' | 'error', text: string) => void;
    onBack: () => void;
    onOpenAppDetail: (appId: string) => void;
    onAppCreated?: () => void;
}
export declare function CreateStudio({ api, sessionBridge, modelBridge, speechBridge, renderSlot, renderFactorySlot, t, mode, apps, hubSessions, onHubSessionsUpdated, onOpenInstallModal, onOpenSettings, speechAvailable, askInterceptor, initialIdea, initialPrompt, initialSessionId, initialAppId, initialAppName, initialOpenHistory, iterateApp, onNotify, onBack, onOpenAppDetail, onAppCreated, }: CreateStudioProps): React.JSX.Element;
