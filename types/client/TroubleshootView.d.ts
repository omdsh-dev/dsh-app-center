/**
 * Auto-Troubleshoot & System Health View (`TroubleshootView.tsx`):
 * Reached either from Settings Center or directly via cross-window deep-link
 * when an external standalone APP fails to connect to DeepSeek Harness.
 * Uses only DSH theme tokens (no hard-coded hex/rgb colors).
 */
import React from 'react';
import type { AppCenterApi } from './contract/slots';
import type { TranslateFn } from './types';
export interface TroubleshootViewProps {
    api: AppCenterApi;
    t: TranslateFn;
    initialError?: string;
    fromAppId?: string;
    onNotify?: (kind: 'status' | 'error', text: string) => void;
    onBack: () => void;
    onFixed?: () => void;
}
export declare function TroubleshootView({ api, t, initialError, fromAppId, onNotify, onBack, onFixed, }: TroubleshootViewProps): React.JSX.Element;
