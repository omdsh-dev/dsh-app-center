import { type AppCenterAskInterceptor, type DshClientContext } from './types';
export type { AppBundleConfigInjected, AppBundleConfigProps, AppCenterApi, AppCenterChildSlotKey, AppCenterClientService, AppCenterMainInjected, AppCenterMainSlotProps, AppCenterRenderFactorySlot, AppCenterRenderSlot, AppPluginBundleRegistration, BetterAskEmbeddedPanelProps, EmbeddedAppFactoryProps, EmbeddedAppInjected, SettingsRowConfigProps, SettingsRowInjected, } from './contract/slots';
export type { AppCenterNotice, AppCenterPageView, AppCenterStoreActions, AppCenterStoreHandle, AppCenterStoreInstance, AppCenterStoreState, } from './store';
export type { AppCenterLocaleKey, LocaleKey } from './locale';
export declare const inject: string[];
export declare function resolveRequestSessionId(ctx: DshClientContext, owner: unknown, request: Record<string, unknown>): string | undefined;
export declare function createAskInterceptor(ctx: DshClientContext, shouldUseBetterAsk?: (sessionId: string, request?: unknown) => boolean): AppCenterAskInterceptor;
export declare function apply(ctx: DshClientContext): void;
