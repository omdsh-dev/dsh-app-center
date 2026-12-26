/**
 * DSH Native Model & Reasoning Effort Selector (`ModelSelector.tsx`).
 *
 * Strategy:
 * 1. Inside DSH Desktop (`modelBridge` present and `ui-model-selection` registered on
 *    `conversation.input.model`): directly mounts DSH Desktop's REAL native
 *    `ModelSelect` component (portaled MenuSurface, search, reasoning effort,
 *    provider ordering, `conversation.input.model.label` badges, and shared
 *    session directory state for active sessions, plus a lightweight
 *    pre-session directory store before a session exists in Stage 1).
 * 2. Outside DSH Desktop (standalone Swift `--build-panel` or when the native
 *    slot is unavailable): renders a DSH-token-identical fallback matching
 *    `ModelSelect.module.css`.
 *
 * Strict Cordis 4 safety:
 * - Zero raw `ctx` prop; resolves session remote & `appCenterBuilds` Typert
 *   remote (`getModelCatalog` / `selectSessionModel`) through `modelBridge`.
 * - Zero `@deepseek-ai/dsh-client-ui-primitives` imports and zero hard-coded colors.
 */
import React from 'react';
import type { ModelBridge, ModelCatalogPayload, ModelSelectionChoice, TranslateFn } from './types';
export interface ModelSelectorProps {
    modelBridge?: ModelBridge;
    t: TranslateFn;
    sessionId?: string;
    value: ModelSelectionChoice | null;
    disabled?: boolean;
    compact?: boolean;
    /** Automatically emit catalog default via onChange when value is null (default: true). */
    autoSelectDefault?: boolean;
    /** Fallback menu popover opening direction (default: 'up'). */
    menuPlacement?: 'up' | 'down';
    onChange: (next: ModelSelectionChoice) => void | Promise<void>;
    /** Optional standalone catalog loader (used in Swift --build-panel without ModelBridge). */
    loadCatalogOverride?: () => Promise<ModelCatalogPayload>;
    /** Optional standalone session model switcher (used in Swift --build-panel). */
    selectModelOverride?: (selection: ModelSelectionChoice) => Promise<void>;
}
export declare function ModelSelector(props: ModelSelectorProps): React.JSX.Element;
