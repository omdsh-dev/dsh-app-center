import type { ComposerTriggerConfig, ContextChipItem } from '../../packages/dsh-app-ui/dist/index.js';
import type { AppSummary, TranslateFn } from './types';
export type HubSlashActionId = 'import-app' | 'open-history' | 'open-settings';
export declare function createAppContextChip(app: AppSummary): ContextChipItem;
export interface BuildHubTriggersOptions {
    apps: readonly AppSummary[];
    t: TranslateFn;
    attachContextChips?: boolean;
    onSlashAction?: (actionId: HubSlashActionId) => boolean | void;
}
export declare function buildAppCenterHubTriggers(options: BuildHubTriggersOptions): ComposerTriggerConfig[];
/**
 * Resolve all referenced installed app IDs from attached `ContextChipItem`s (`app:<id>`)
 * plus any typed `@appName` or `@appId` mentions in `text`.
 *
 * Uses longest-token-first boundary-aware matching so prefix-colliding names
 * (e.g. `@随记助手` vs `@随记`) never falsely match the shorter prefix app.
 */
export declare function extractMentionedAppIds(text: string, chips: readonly ContextChipItem[], apps: readonly AppSummary[]): string[];
/** Format attached `@APP` chips into a concise context prefix for follow-up steer messages. */
export declare function formatFollowUpWithMentionedApps(text: string, chips: readonly ContextChipItem[], apps: readonly AppSummary[]): string;
export interface TriggerButtonUpdateResult {
    action: 'open' | 'close';
    text: string;
    caret: number;
    textChanged: boolean;
}
/**
 * Pure state transition when clicking the `@ 应用` or `/ 指令` quick-trigger button.
 * - Clicking the SAME trigger while its popover is already open toggles it closed and
 *   strips the bare trailing trigger character (preserving surrounding text).
 * - Clicking the OTHER trigger while a bare trigger is at the caret replaces it in place
 *   instead of leaving an orphaned `@ /` or `/ @`.
 * - Clicking a trigger when its bare character is already at the caret (e.g. after Esc)
 *   reopens it cleanly.
 */
export declare function computeTriggerButtonUpdate(currentText: string, selectionStart: number | null | undefined, selectionEnd: number | null | undefined, ch: '@' | '/', isSamePopoverOpen: boolean): TriggerButtonUpdateResult;
/**
 * Inspect whether a portaled `ComposerTriggerPopover` is currently open for `ch`.
 * Must be read on `onMouseDown` (before document-level outside-click dismisses it).
 */
export declare function isTriggerPopoverOpenForChar(ch: '@' | '/'): boolean;
/**
 * Focus `textarea` and reliably open `ChatComposer`'s trigger popover at `caret`.
 * Moves cursor briefly to `caret - 1` (a non-trigger boundary) first so any prior
 * `Esc` dismissal (`dismissedKeyRef`) inside `useComposerTriggers` is cleared.
 */
export declare function activateTextareaTrigger(textarea: HTMLTextAreaElement | null, caret: number, action: 'open' | 'close'): void;
