/**
 * Refactored Agent-Native App Center Home (`AppList.tsx`):
 * Modeled after 随记's calm `HomeHub` + `/uiux-design` production standards:
 *   1. Clean Borderless Top Bar: Title + live running indicator | History + Import + Settings gear
 *      (General / Professional mode switching lives cleanly inside Settings).
 *   2. Centered Spacious Hero Agent Omnibox (`ChatComposer variant="hero"`):
 *      - ALWAYS visible on top as the single Agent launcher for creating, modifying,
 *        composing, and invoking APPs.
 *      - `@` mentions installed APPs (attaching clean context chips);
 *        `/` opens grouped slash commands;
 *        6 flagship reference samples are injected automatically by Host.
 *   3. Below the Omnibox: Segmented Tabs (`已安装` | `发现`) + contextual search:
 *      - `已安装`: Calm shadow-ring app cards with Open/Summon, `@` quick-mention, Settings, Edit, Iterate.
 *      - `发现`: Official 6 Flagship Apps (1-click install / update / open +「二创」remix to omnibox)
 *               + External Import banner (GitHub / npm / archive / local).
 *   (On-demand Smart Recommendations live directly beneath the Hero Omnibox.)
 */
import React from 'react';
import type { AppCenterRenderSlot } from './contract/slots';
import type { AppCenterHomeTab } from './store';
import { type ActiveBuildSummary, type AppSummary, type BuiltinAppCatalogItem, type CapabilityApprovalDecision, type CapabilityApprovalRequest, type HubSessionItem, type ModelBridge, type ModelSelectionChoice, type SpeechBridge, type TranslateFn } from './types';
export interface AppListProps {
    modelBridge?: ModelBridge;
    speechBridge?: SpeechBridge;
    renderSlot?: AppCenterRenderSlot;
    t: TranslateFn;
    headingId: string;
    headingRef: React.RefObject<HTMLHeadingElement | null>;
    apps: readonly AppSummary[];
    builtinApps: readonly BuiltinAppCatalogItem[];
    activeBuilds: readonly ActiveBuildSummary[];
    hubSessions: readonly HubSessionItem[];
    homeTab: AppCenterHomeTab;
    onHomeTabChange: (tab: AppCenterHomeTab) => void;
    loading: boolean;
    speechAvailable: boolean;
    pendingApprovals: readonly CapabilityApprovalRequest[];
    onOpenSettings: () => void;
    onOpenInstallModal: () => void;
    onOpenHubWorkspace: (opts?: {
        openHistory?: boolean;
        sessionId?: string;
    }) => void;
    onGenerateSmartRecommendations?: (input: import('./types').GenerateSmartRecommendationsRequest) => Promise<import('./types').GenerateSmartRecommendationsResult>;
    onStartHubChat: (payload: {
        prompt: string;
        mentionedAppIds: string[];
        skipSelfVerify: boolean;
        model: ModelSelectionChoice | null;
    }) => Promise<boolean | void>;
    onInstallBuiltin: (item: BuiltinAppCatalogItem, overwrite?: boolean) => Promise<void>;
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
export declare function AppList({ modelBridge, speechBridge, renderSlot, t, headingId, headingRef, apps, builtinApps, activeBuilds, hubSessions, homeTab, onHomeTabChange, loading, speechAvailable, pendingApprovals, onOpenSettings, onOpenInstallModal, onOpenHubWorkspace, onGenerateSmartRecommendations, onStartHubChat, onInstallBuiltin, onResumeBuild, onOpenDetail, onOpenSidebarApp, onOpenFloatingApp, onLaunchApp, onIterateApp, onResolveApproval, }: AppListProps): React.JSX.Element;
