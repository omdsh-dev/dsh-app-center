/**
 * Home / App Library (`AppList.tsx`):
 * Clean single-view home for installed apps:
 * - Installed apps render in calm shadow-ring cards (squircle icon + title + concise
 *   description + primary Open/Summon CTA + subtle Settings gear / Edit / Chat modify
 *   + pending upgrade badge).
 * - Empty state shows Instant Studio (`IdeaComposer`) + 4 tactile macOS desktop
 *   preview starters (`StarterPreviewGrid`).
 * - Official flagship APPs are distributed as independent NPM DSH plugins (`dsh-app-*`)
 *   and installed via DSH Plugin Market or the "安装应用" modal.
 */
import React from 'react';
import type { AppCenterRenderSlot } from './contract/slots';
import { type ActiveBuildSummary, type AppSummary, type CapabilityApprovalDecision, type CapabilityApprovalRequest, type ModelBridge, type ModelSelectionChoice, type SpeechBridge, type TranslateFn } from './types';
export interface AppListProps {
    modelBridge?: ModelBridge;
    speechBridge?: SpeechBridge;
    renderSlot?: AppCenterRenderSlot;
    t: TranslateFn;
    headingId: string;
    headingRef: React.RefObject<HTMLHeadingElement | null>;
    apps: readonly AppSummary[];
    activeBuilds: readonly ActiveBuildSummary[];
    loading: boolean;
    speechAvailable: boolean;
    pendingApprovals: readonly CapabilityApprovalRequest[];
    onOpenSettings: () => void;
    onOpenInstallModal: () => void;
    onStartCreate: (initialIdea?: string) => void;
    onInstantCreate: (idea: string, opts?: {
        skipSelfVerify?: boolean;
        model?: ModelSelectionChoice | null;
    }) => Promise<void>;
    onResumeBuild: (build: ActiveBuildSummary) => void;
    onOpenDetail: (appId: string) => void;
    onOpenSidebarApp: (app: AppSummary) => void;
    onOpenFloatingApp: (app: AppSummary) => Promise<void>;
    onLaunchApp: (app: AppSummary) => Promise<void>;
    onQuitApp: (app: AppSummary) => Promise<void>;
    onEditApp: (app: AppSummary) => void;
    onIterateApp: (app: AppSummary) => void;
    onResolveApproval: (approvalId: string, decision: CapabilityApprovalDecision) => Promise<void>;
}
export declare function AppList({ modelBridge, speechBridge, renderSlot, t, headingId, headingRef, apps, activeBuilds, loading, speechAvailable, pendingApprovals, onOpenSettings, onOpenInstallModal, onStartCreate, onInstantCreate, onResumeBuild, onOpenDetail, onOpenSidebarApp, onOpenFloatingApp, onLaunchApp, onQuitApp, onEditApp, onIterateApp, onResolveApproval, }: AppListProps): React.JSX.Element;
