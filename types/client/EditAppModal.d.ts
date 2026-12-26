/**
 * Edit App Metadata & Display Mode Modal (`EditAppModal.tsx`):
 * Allows editing:
 *   - App Name
 *   - Description
 *   - Icon: upload SVG/PNG/JPEG/WebP OR pick from built-in crisp vector templates + palette
 *   - Display Mode: `sidebar` (仅侧边栏) / `app` (仅独立 APP) / `both` (侧边栏 + 独立 APP)
 *
 * Strictly zero hardcoded hex or RGB color literals anywhere in `src/client/`:
 * standalone exported SVG templates use standard SVG `hsl(...)` fills so macOS
 * Finder/Dock icons stay crisp outside DSH while the client bundle remains 100%
 * compliant with DSH host CSS token rules.
 */
import React from 'react';
import type { AppCenterApi } from './contract/slots';
import type { AppSummary, TranslateFn } from './types';
export interface EditAppModalProps {
    api: AppCenterApi;
    t: TranslateFn;
    app: AppSummary | null;
    open: boolean;
    onClose: () => void;
    onSaved: (updated: AppSummary) => Promise<void> | void;
}
export declare function EditAppModal({ api, t, app, open, onClose, onSaved, }: EditAppModalProps): React.JSX.Element | null;
