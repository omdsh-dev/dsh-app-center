/**
 * Consumer-First Frameless App Detail (`AppDetail.tsx`):
 * - Clean first glance: squircle icon, app title, plain description, primary Open CTA,
 *   "继续对话修改", and consumer-friendly 「互通与权限」 + Global Shortcuts.
 * - Explicit 「专业详情」 toggle (OFF by default!) reveals technical metadata,
 *   underlying system capabilities, JSON Schemas, repack/Finder maintenance, and
 *   Build & Runtime conversation logs.
 */
import React from 'react';
import type { AppCenterApi, AppCenterRenderSlot } from './contract/slots';
import { type AppCapabilityCatalogEntry, type AppSummary, type ExposedCapabilityInfo, type SpeechBridge, type TranslateFn } from './types';
export interface AppDetailProps {
    api: AppCenterApi;
    openSession: (sessionId: string) => boolean;
    speechBridge?: SpeechBridge;
    speechAvailable?: boolean;
    renderSlot?: AppCenterRenderSlot;
    apps?: readonly AppSummary[];
    exposedCapabilities?: readonly ExposedCapabilityInfo[];
    capabilityCatalog?: readonly AppCapabilityCatalogEntry[];
    t: TranslateFn;
    appId: string;
    onNotify?: (kind: 'status' | 'error', text: string) => void;
    onBack: () => void;
    onDeleted: (appName: string) => void;
    onAppUpdated: (updated: AppSummary) => Promise<void> | void;
    onOpenSidebarApp: (app: AppSummary) => void;
    onRequestIterate: (appId: string, appName: string) => void;
    onOpenBuildSession: (appId: string, appName: string, sessionId: string, initialPrompt?: string) => void;
}
export declare function AppDetail({ api, openSession, speechBridge, speechAvailable, renderSlot, apps, exposedCapabilities, capabilityCatalog, t, appId, onNotify, onBack, onDeleted, onAppUpdated, onOpenSidebarApp, onRequestIterate, onOpenBuildSession, }: AppDetailProps): React.JSX.Element;
