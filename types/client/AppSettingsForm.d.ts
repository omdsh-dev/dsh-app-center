/**
 * Reusable Declarative App Settings Form (`AppSettingsForm.tsx`):
 * Renders `AppSettingField[]` (`boolean`, `select`, `text`/`secret`, `number`, `path`)
 * grouped cleanly by `group`, saving immediately via `api.updateAppSettings({ appId, values })`.
 * If `settingsEntry` is declared, also embeds the custom `settings.html` iframe below.
 *
 * Shared cleanly between:
 * - `AppDetail.tsx` (`应用设置` tab)
 * - Native DSH Plugin Settings (`plugins.bundle.config` via `AppBundleConfigEntry`)
 */
import React from 'react';
import type { AppCenterApi } from './contract/slots';
import type { AppSettingField, TranslateFn } from './types';
export interface AppSettingsFormProps {
    api: AppCenterApi;
    appId: string;
    schema?: readonly AppSettingField[];
    settingsEntry?: string;
    embedUrl?: string;
    t: TranslateFn;
    onNotify?: (kind: 'status' | 'error', text: string) => void;
    compact?: boolean;
}
export declare function AppSettingsForm({ api, appId, schema: initialSchema, settingsEntry: initialSettingsEntry, embedUrl, t, onNotify, compact, }: AppSettingsFormProps): React.JSX.Element;
