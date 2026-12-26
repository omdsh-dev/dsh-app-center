/**
 * External App Install Modal (`InstallAppModal.tsx`):
 * Supports installing DSH apps from:
 *   - GitHub (`owner/repo` or URL, optional branch/tag & subdirectory)
 *   - npm (`pkg` or `@scope/pkg@version`)
 *   - Archive (`.zip`, `.tar.gz`, `.tgz` via native picker or path input)
 *   - Local folder (via native picker or path input)
 *
 * Two-step flow:
 *   1. Inspect & Preview -> calls `inspectInstallSource`, renders candidate card(s),
 *      read-only capability risk chips, displayMode selector (default `sidebar`),
 *      and optional custom app name.
 *   2. Confirm Install -> calls `confirmInstallApp`, refreshes apps & sidebar slots,
 *      and offers immediate open CTA!
 */
import React from 'react';
import type { AppCenterApi } from './contract/slots';
import { type AppSummary, type TranslateFn } from './types';
export interface InstallAppModalProps {
    api: AppCenterApi;
    t: TranslateFn;
    open: boolean;
    onClose: () => void;
    onInstalled: (app: AppSummary) => Promise<void> | void;
    onOpenInstalledApp: (app: AppSummary) => void;
}
export declare function InstallAppModal({ api, t, open, onClose, onInstalled, onOpenInstalledApp, }: InstallAppModalProps): React.JSX.Element | null;
