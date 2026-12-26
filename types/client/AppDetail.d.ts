/**
 * Frameless App Detail (`AppDetail.tsx`):
 * - Top bar: `‹ APP 中心 / <AppName>` on left;
 *   `编辑` (opens `EditAppModal`), optional `检查更新` (for github/npm/builtin apps),
 *   `重装并重启` (when standalone app mode or installed), and `⋯` overflow menu.
 * - Frameless Hero with smart open CTAs (sidebar / standalone / both), display-mode
 *   pill, source pill, read-only AI capability tags, and optional inline update banner.
 * - Unified Conversations (`构建与迭代` / `运行记录`).
 */
import React from 'react';
import type { AppCenterApi, AppCenterRenderSlot } from './contract/slots';
import { type AppSummary, type ExposedCapabilityInfo, type TranslateFn } from './types';
export interface AppDetailProps {
    api: AppCenterApi;
    openSession: (sessionId: string) => boolean;
    renderSlot?: AppCenterRenderSlot;
    exposedCapabilities?: readonly ExposedCapabilityInfo[];
    t: TranslateFn;
    appId: string;
    onBack: () => void;
    onDeleted: (appName: string) => void;
    onAppUpdated: (updated: AppSummary) => Promise<void> | void;
    onOpenSidebarApp: (app: AppSummary) => void;
    onRequestIterate: (appId: string, appName: string) => void;
    onOpenBuildSession: (appId: string, appName: string, sessionId: string, initialPrompt?: string) => void;
}
export declare function AppDetail({ api, openSession, renderSlot, exposedCapabilities, t, appId, onBack, onDeleted, onAppUpdated, onOpenSidebarApp, onRequestIterate, onOpenBuildSession, }: AppDetailProps): React.JSX.Element;
