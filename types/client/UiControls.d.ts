/**
 * Unified Form Controls (`UiControls.tsx`) — 100% DSH `--ui-*` theme tokens, ZERO raw `<select>`.
 *
 * Exports:
 * - `UiSelect`: Accessible custom popover dropdown (`32px` height, `8px` radius, `ChevronDownIcon`,
 *   smooth anchored menu using `position: fixed` viewport geometry so it NEVER clips inside
 *   `overflow: hidden` cards or native `<dialog>` modals and NEVER appends nodes to `document.body`,
 *   with check mark, optional group headers & descriptions, ArrowUp/Down/Enter/Escape keyboard nav).
 * - `UiSwitch`: Unified DSH-parity toggle switch (`role="switch"`).
 * - `UiInput` & `UiNumberInput`: Calm, outline-free text & tabular-nums numeric inputs.
 */
import React from 'react';
export interface UiSelectOption {
    value: string;
    label: string;
    description?: string;
    group?: string;
    disabled?: boolean;
}
export interface UiSelectProps {
    id?: string;
    value: string;
    options: readonly UiSelectOption[];
    placeholder?: string;
    disabled?: boolean;
    ariaLabel?: string;
    className?: string;
    fullWidth?: boolean;
    align?: 'left' | 'right';
    onChange: (value: string) => void;
}
export declare function UiSelect({ id, value, options, placeholder, disabled, ariaLabel, className, fullWidth, align, onChange, }: UiSelectProps): React.JSX.Element;
export interface UiSwitchProps {
    checked: boolean;
    disabled?: boolean;
    ariaLabel: string;
    onChange: (next: boolean) => void;
}
export declare function UiSwitch({ checked, disabled, ariaLabel, onChange }: UiSwitchProps): React.JSX.Element;
export interface UiInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'className'> {
    className?: string;
    mono?: boolean;
}
export declare function UiInput({ className, mono, ...rest }: UiInputProps): React.JSX.Element;
export interface UiNumberInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'className'> {
    className?: string;
}
export declare function UiNumberInput({ className, ...rest }: UiNumberInputProps): React.JSX.Element;
