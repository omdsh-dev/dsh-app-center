/**
 * Top-level App Center main panel (`main` slot `key: 'app-center'`).
 *
 * Pure reactive slot component consuming:
 * - `useStore` + `actions` (from `@deepseek-ai/dsh-client-store`)
 * - `api`, `modelBridge`, `speechBridge`, `sessionBridge`, `askInterceptor` (injected typed face)
 * - `renderSlot` (narrowed to the 7 `'app-center.*'` child slots)
 * - `renderFactorySlot` (renders `'better-ask-user.embedded-panel'`)
 * - `t` (framework-bound `'app-center'` locale seat)
 *
 * ZERO raw `ctx` prop-drilling, ZERO `window.CustomEvent` hacks, ZERO 3s/6s polling loops!
 */
import React from 'react';
import type { AppCenterMainSlotProps } from './contract/slots';
export declare function AppCenterPage({ t: slotT, useStore, actions, renderSlot, renderFactorySlot, api, modelBridge, speechBridge, sessionBridge, askInterceptor, }: AppCenterMainSlotProps): React.JSX.Element;
