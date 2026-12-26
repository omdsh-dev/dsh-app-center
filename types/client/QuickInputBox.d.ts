/**
 * Shared Spotlight-grade Universal Input Component (`QuickInputBox.tsx`).
 *
 * Used inside the Global Hotkeys Composer ("按下快捷键时做什么？", "一句话让 AI 修改方案")
 * and exported so standalone Spotlight runner or other surfaces can share the exact same
 * universal input ergonomics & visual grammar:
 * - Auto-resizing textarea (single-to-multi-line, zero manual resize handle)
 * - `Enter` (optional) and `⌘+Enter` / `Ctrl+Enter` submit shortcuts
 * - Built-in hybrid voice hold/tap input (`VoiceHoldButton`)
 * - Selectable 6 Universal Pre-Input Source chips (`prompt`, `screenshot-screen`,
 *   `screenshot-region`, `clipboard`, `selection`, `voice`) — multi-select or leave empty
 *   for AI to auto-detect
 * - Optional quick inspiration chips row
 */
import React from 'react';
import { type HotkeyInputSource, type SpeechBridge, type TranslateFn } from './types';
export interface HotkeyInputSourceDescriptor {
    id: HotkeyInputSource;
    labelKey: 'hotkeysInput_prompt' | 'hotkeysInput_screenshotScreen' | 'hotkeysInput_screenshotRegion' | 'hotkeysInput_clipboard' | 'hotkeysInput_selection' | 'hotkeysInput_voice';
    hintKey: 'hotkeysInputHint_prompt' | 'hotkeysInputHint_screenshotScreen' | 'hotkeysInputHint_screenshotRegion' | 'hotkeysInputHint_clipboard' | 'hotkeysInputHint_selection' | 'hotkeysInputHint_voice';
}
export declare const HOTKEY_INPUT_SOURCE_META: readonly HotkeyInputSourceDescriptor[];
export declare function getHotkeyInputDescriptor(source: HotkeyInputSource): HotkeyInputSourceDescriptor;
export declare function renderHotkeyInputIcon(source: HotkeyInputSource, size?: number): React.ReactNode;
export interface QuickInputBoxProps {
    t: TranslateFn;
    id?: string;
    value: string;
    onChange: (next: string) => void;
    placeholder?: string;
    disabled?: boolean;
    autoFocus?: boolean;
    compact?: boolean;
    /** When true, pressing Enter without Shift triggers onSubmit; Cmd/Ctrl+Enter always submits. */
    submitOnEnter?: boolean;
    onSubmit?: () => void;
    /** Optional selected pre-input sources (multi-select). Omit `onToggleInput` to hide source chips. */
    selectedInputs?: readonly HotkeyInputSource[];
    onToggleInput?: (source: HotkeyInputSource) => void;
    showInputSources?: boolean;
    /** Optional quick inspiration chip texts. Clicking fills the prompt cleanly. */
    inspirations?: readonly string[];
    inspirationsLabel?: string;
    onSelectInspiration?: (text: string) => void;
    /** Optional voice bridge for built-in voice hold/tap input. */
    speechBridge?: SpeechBridge;
    speechAvailable?: boolean;
    transcribeAudioOverride?: (wavBase64: string) => Promise<string>;
    /** Optional right-side action node inside the input box bottom toolbar. */
    trailingAction?: React.ReactNode;
}
export declare function QuickInputBox({ t, id, value, onChange, placeholder, disabled, autoFocus, compact, submitOnEnter, onSubmit, selectedInputs, onToggleInput, showInputSources, inspirations, inspirationsLabel, onSelectInspiration, speechBridge, speechAvailable, transcribeAudioOverride, trailingAction, }: QuickInputBoxProps): React.JSX.Element;
