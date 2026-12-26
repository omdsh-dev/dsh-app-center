/**
 * Home / App Library (`AppList.tsx`):
 * - Borderless top bar: title (+ count when populated) on left;
 *   soft subtle search, `安装` external installer trigger, blue `+ 新建`, quiet `⚙` settings on right.
 * - Active Build Banner (`2f`) at top whenever builds are running.
 * - Empty State: Instant Studio (`IdeaComposer`) + Built-in Recommended Apps (`BuiltinAppsSection`)
 *   + 4 tactile macOS desktop preview starters (`StarterPreviewGrid`).
 * - Populated State: 2-column grid of shadow-ring app cards with display-mode badges,
 *   smart primary/secondary CTAs (sidebar vs standalone `.app`), quick Edit button,
 *   read-only AI capability chips, plus Built-in Recommended Apps section below.
 */
import React from 'react';
import type { AppCenterRenderSlot } from './contract/slots';
import { type ActiveBuildSummary, type AppDisplayMode, type AppSummary, type BuiltinAppCatalogItem, type CapabilityApprovalDecision, type CapabilityApprovalRequest, type ModelBridge, type ModelSelectionChoice, type SpeechBridge, type TranslateFn } from './types';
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
    notice: {
        kind: 'status' | 'error';
        text: string;
    } | null;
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
    onLaunchApp: (app: AppSummary) => Promise<void>;
    onQuitApp: (app: AppSummary) => Promise<void>;
    onEditApp: (app: AppSummary) => void;
    onIterateApp: (app: AppSummary) => void;
    onInstallBuiltin: (builtin: BuiltinAppCatalogItem, displayMode: AppDisplayMode, overwrite?: boolean) => Promise<void>;
    onOpenSmartApp: (app: AppSummary) => void;
    onResolveApproval: (approvalId: string, decision: CapabilityApprovalDecision) => Promise<void>;
}
export declare function AppList({ modelBridge, speechBridge, renderSlot, t, headingId, headingRef, apps, builtins, busyBuiltinId, activeBuilds, loading, speechAvailable, pendingApprovals, notice, onOpenSettings, onOpenInstallModal, onStartCreate, onInstantCreate, onResumeBuild, onOpenDetail, onOpenSidebarApp, onLaunchApp, onQuitApp, onEditApp, onIterateApp, onInstallBuiltin, onOpenSmartApp, onResolveApproval, }: AppListProps): React.JSX.Element;
