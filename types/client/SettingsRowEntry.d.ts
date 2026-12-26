/**
 * Compact `plugins.row.config` entry (`key: 'dsh-app-center#app-center'`)
 * rendered inside DSH's Plugins settings page.
 *
 * Uses `useStore` + injected typed verbs (ZERO raw `ctx`) and DSH theme tokens only.
 */
import React from 'react';
import type { SettingsRowConfigProps } from './contract/slots';
export declare function SettingsRowEntry({ view, t, useStore, setMode, setPluginScope, openAppCenterSettings, }: SettingsRowConfigProps): React.JSX.Element;
