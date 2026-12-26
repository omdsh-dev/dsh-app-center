import { type HotkeyRunnerBootConfig } from './HotkeyRunnerOverlay';
declare global {
    interface Window {
        __DSH_HOTKEY_RUNNER_CONFIG__?: HotkeyRunnerBootConfig;
    }
}
