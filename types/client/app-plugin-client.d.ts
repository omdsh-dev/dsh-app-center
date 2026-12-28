/**
 * Native DSH Plugin Settings Panel (`plugins.bundle.config`) & Standalone App Plugin Client Factory:
 * - `AppBundleConfigEntry`: Renders directly inside DSH's Plugins -> Settings tab for every
 *   installed APP with a `packageName`:
 *     1. App status/version header + quick Open/Summon button
 *     2. Pending Upgrade banner (if `pendingUpgrade && !dismissed`) with 1-click "交给 AI 平滑升级"
 *     3. Display Mode selector (`sidebar` / `app` / `both`) or "纯悬浮窗形态" badge
 *     4. Reusable declarative `AppSettingsForm`
 *     5. CUA policy selector (if `capabilities.cua === true`)
 *     6. Footer button: "在 APP 中心打开完整设置（能力互通 / 快捷键 / 高级）" -> AppDetail
 * - `defineAppPluginClient`: Minimal Cordis client plugin factory for standalone `dsh-app-*`
 *   packages, delegating cleanly via `ctx.inject(['appCenterClient'], ...)`.
 */
import React from 'react';
import type { AppBundleConfigProps, AppPluginBundleRegistration } from './contract/slots';
import type { DshClientContext } from './types';
export declare function AppBundleConfigEntry({ view, t: slotT, useStore, api, appId, packageName, title, openAppDetail, openApp, openUpgradeBuildSession, }: AppBundleConfigProps): React.JSX.Element;
/**
 * Factory for standalone APP plugin packages (`dsh-app-*`) to register their native
 * DSH `plugins.bundle.config` settings panel via `ctx.appCenterClient` (Cordis DI).
 */
export declare function defineAppPluginClient(options: AppPluginBundleRegistration): {
    name: string;
    inject: readonly ["slots", "locale"];
    apply(ctx: DshClientContext): void;
};
