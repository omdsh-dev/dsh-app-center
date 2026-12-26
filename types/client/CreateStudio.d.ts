/**
 * Version B · Editorial Stream 2-Stage Creation Studio (`CreateStudio.tsx`):
 * - Consumes typed verbs/bridges (`api`, `sessionBridge`, `modelBridge`, `speechBridge`),
 *   `renderSlot`, and `renderFactorySlot` — ZERO raw `ctx` prop-drilling!
 * - Renders `dsh-better-ask-user`'s `'better-ask-user.embedded-panel'` via
 *   `renderFactorySlot('better-ask-user.embedded-panel', ...)` with graceful fallback
 *   to `betterAskUserEmbed` or `VisualAskCard`.
 * - Renders child slots `'app-center.header.actions'` and `'app-center.create.composer.extra'`.
 */
import React from 'react';
import type { AppCenterApi, AppCenterRenderFactorySlot, AppCenterRenderSlot } from './contract/slots';
import { type AppCenterAskInterceptor, type ModelBridge, type SessionBridge, type SpeechBridge, type TranslateFn, type UserMode } from './types';
export interface CreateStudioProps {
    api: AppCenterApi;
    sessionBridge: SessionBridge;
    modelBridge: ModelBridge;
    speechBridge: SpeechBridge;
    renderSlot?: AppCenterRenderSlot;
    renderFactorySlot?: AppCenterRenderFactorySlot;
    t: TranslateFn;
    mode: UserMode;
    speechAvailable: boolean;
    askInterceptor?: AppCenterAskInterceptor;
    initialIdea?: string;
    initialPrompt?: string;
    initialSessionId?: string;
    initialAppId?: string;
    initialAppName?: string;
    iterateApp?: {
        appId: string;
        appName: string;
    };
    onNotify?: (kind: 'status' | 'error', text: string) => void;
    onBack: () => void;
    onOpenAppDetail: (appId: string) => void;
    onAppCreated?: () => void;
}
export declare function CreateStudio({ api, sessionBridge, modelBridge, speechBridge, renderSlot, renderFactorySlot, t, mode, speechAvailable, askInterceptor, initialIdea, initialPrompt, initialSessionId, initialAppId, initialAppName, iterateApp, onNotify, onBack, onOpenAppDetail, onAppCreated, }: CreateStudioProps): React.JSX.Element;
