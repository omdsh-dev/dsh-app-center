/**
 * Unified Spotlight Floating Runner UI (`HotkeyRunnerOverlay`).
 *
 * Loaded inside `DSH App Center Helper.app` WKWebView at `/v1/ui/hotkey-runner`.
 * Handles all 4 states seamlessly in one calm, keyboard-first overlay:
 *   1. Permission Required (`permission_required`) — Screen Recording / Accessibility / Mic
 *   2. Spotlight Input (`awaiting_input`) — context strip (screenshots/clipboard/selection),
 *      auto-focused textarea, built-in voice recording with live mic level bars
 *   3. Running + Streaming Result + Multi-Turn Follow-up (`running` | `streaming` | `completed`)
 *      — sleek ~64px HUD toast with 2s auto-close (hover-paused) OR expanded Markdown card
 *      with step pills, copy, delegate to DSH main session, and in-place follow-up input
 *   4. Error State (`error`) — never silently disappears; Retry + Close
 */
import React from 'react';
export interface HotkeyRunnerBootConfig {
    runId: string;
    token: string;
    httpUrl: string;
    theme?: 'light' | 'dark' | string;
    lang?: 'zh' | 'en' | string;
}
export declare function HotkeyRunnerOverlay({ config }: {
    config: HotkeyRunnerBootConfig;
}): React.JSX.Element;
