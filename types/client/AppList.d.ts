/**
 * Home / App Library (`AppList.tsx`):
 * Clean 2-tab segmented switcher in the borderless top bar:
 * - `我的应用` (`my-apps`): Only shows installed apps in calm shadow-ring cards
 *   (squircle icon + title + concise description + primary Open/Summon CTA +
 *   subtle Settings gear / Edit / Chat modify + pending upgrade badge).
 *   Empty state shows Instant Studio (`IdeaComposer`) + clear CTA to browse `发现`
 *   + 4 tactile macOS desktop preview starters (`StarterPreviewGrid`).
 * - `发现` (`discover`): Flagship 6 recommended built-in apps showcase with miniature
 *   previews, toggle to hide already-installed apps, and Open / Update / Install actions.
 */
import React from 'react';
import type { AppCenterRenderSlot } from './contract/slots';
import { type ActiveBuildSummary, type AppDisplayMode, type AppSummary, type BuiltinAppCatalogItem, type CapabilityApprovalDecision, type CapabilityApprovalRequest, type ModelBridge, type ModelSelectionChoice, type SpeechBridge, type TranslateFn } from './types';
export type HomeTab = 'my-apps' | 'discover';
export interface AppListProps {
    modelBridge?: ModelBridge;
    speechBridge?: SpeechBridge;
    renderSlot?: AppCenterRenderSlot;
    t: TranslateFn;
    headingId: string;
    headingRef: React.RefObject<HTMLHeadingElement | null>;
    apps: readonly AppSummary[];
    builtins: readonly BuiltinAppCatalogItem[];
    busyBuiltinId: string | null;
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
    onInstallBuiltin: (builtin: BuiltinAppCatalogItem, displayMode: AppDisplayMode, overwrite?: boolean) => Promise<void>;
    onOpenSmartApp: (app: AppSummary) => void;
    onResolveApproval: (approvalId: string, decision: CapabilityApprovalDecision) => Promise<void>;
}
export declare function AppList({ modelBridge, speechBridge, renderSlot, t, headingId, headingRef, apps, builtins, busyBuiltinId, activeBuilds, loading, speechAvailable, pendingApprovals, onOpenSettings, onOpenInstallModal, onStartCreate, onInstantCreate, onResumeBuild, onOpenDetail, onOpenSidebarApp, onOpenFloatingApp, onLaunchApp, onQuitApp, onEditApp, onIterateApp, onInstallBuiltin, onOpenSmartApp, onResolveApproval, }: AppListProps): React.JSX.Element;
