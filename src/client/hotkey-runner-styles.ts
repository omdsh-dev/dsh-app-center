/**
 * Self-contained scoped stylesheet for the Unified Spotlight Floating Runner
 * (`HotkeyRunnerOverlay`), loaded inside `DSH App Center Helper.app` WKWebView
 * via `/v1/ui/hotkey-runner`.
 *
 * Design contract (`uiux-design` + DSH Desktop host tokens):
 * - Maps `--ui-*` to host-injected `--dsw-alias-*` tokens with clean neutral
 *   light (cool porcelain) & dark (pure neutral graphite) fallback variables.
 * - ZERO hardcoded colors inside component rules (only `--ui-*` tokens).
 * - ZERO neon/glass blur bloat, ZERO left vertical accent bars, ZERO bounce.
 * - Critically damped ease-out motion `cubic-bezier(0.22, 1, 0.36, 1)`.
 * - Standard density `13.5px/20px`, `tabular-nums`, keyboard-first focus rings.
 */

export const HOTKEY_RUNNER_CSS = `
:root {
  color-scheme: light dark;
  --hr-fb-bg-canvas: #f6f7f9;
  --hr-fb-bg-base: #ffffff;
  --hr-fb-bg-subtle: #f2f3f6;
  --hr-fb-bg-muted: #ebedf2;
  --hr-fb-bg-hover: rgba(15, 23, 42, 0.045);
  --hr-fb-bg-active: rgba(15, 23, 42, 0.082);
  --hr-fb-ink-1: #14161a;
  --hr-fb-ink-2: #4c525f;
  --hr-fb-ink-3: #767d8c;
  --hr-fb-ink-4: #9ea5b3;
  --hr-fb-on-solid: #ffffff;
  --hr-fb-line-1: rgba(15, 23, 42, 0.075);
  --hr-fb-line-2: rgba(15, 23, 42, 0.125);
  --hr-fb-line-3: rgba(15, 23, 42, 0.20);
  --hr-fb-accent: #4176e6;
  --hr-fb-accent-solid: #4176e6;
  --hr-fb-accent-hover: #3464cc;
  --hr-fb-success: #18794e;
  --hr-fb-warn: #ad6707;
  --hr-fb-danger: #c6363c;
  --hr-fb-shadow-panel: 0 0 0 1px rgba(15, 23, 42, 0.11), 0 14px 34px -8px rgba(15, 23, 42, 0.18), 0 4px 12px -2px rgba(15, 23, 42, 0.08);
  --hr-fb-shadow-xs: 0 1px 2px rgba(15, 23, 42, 0.05);
}

:root[data-theme="light"] {
  color-scheme: light;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --hr-fb-bg-canvas: #111214;
    --hr-fb-bg-base: #17181b;
    --hr-fb-bg-subtle: #1e2024;
    --hr-fb-bg-muted: #25272d;
    --hr-fb-bg-hover: rgba(255, 255, 255, 0.055);
    --hr-fb-bg-active: rgba(255, 255, 255, 0.095);
    --hr-fb-ink-1: #ededf0;
    --hr-fb-ink-2: #a0a6b2;
    --hr-fb-ink-3: #6f7685;
    --hr-fb-ink-4: #4f5563;
    --hr-fb-on-solid: #ffffff;
    --hr-fb-line-1: rgba(255, 255, 255, 0.08);
    --hr-fb-line-2: rgba(255, 255, 255, 0.13);
    --hr-fb-line-3: rgba(255, 255, 255, 0.22);
    --hr-fb-accent: #7aaaff;
    --hr-fb-accent-solid: #4176e6;
    --hr-fb-accent-hover: #5284ec;
    --hr-fb-success: #3cc984;
    --hr-fb-warn: #e5a33c;
    --hr-fb-danger: #f0656d;
    --hr-fb-shadow-panel: 0 0 0 1px rgba(255, 255, 255, 0.12), 0 18px 42px -8px rgba(0, 0, 0, 0.56), 0 4px 12px -2px rgba(0, 0, 0, 0.32);
    --hr-fb-shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.28);
  }
}

:root[data-theme="dark"] {
  color-scheme: dark;
  --hr-fb-bg-canvas: #111214;
  --hr-fb-bg-base: #17181b;
  --hr-fb-bg-subtle: #1e2024;
  --hr-fb-bg-muted: #25272d;
  --hr-fb-bg-hover: rgba(255, 255, 255, 0.055);
  --hr-fb-bg-active: rgba(255, 255, 255, 0.095);
  --hr-fb-ink-1: #ededf0;
  --hr-fb-ink-2: #a0a6b2;
  --hr-fb-ink-3: #6f7685;
  --hr-fb-ink-4: #4f5563;
  --hr-fb-on-solid: #ffffff;
  --hr-fb-line-1: rgba(255, 255, 255, 0.08);
  --hr-fb-line-2: rgba(255, 255, 255, 0.13);
  --hr-fb-line-3: rgba(255, 255, 255, 0.22);
  --hr-fb-accent: #7aaaff;
  --hr-fb-accent-solid: #4176e6;
  --hr-fb-accent-hover: #5284ec;
  --hr-fb-success: #3cc984;
  --hr-fb-warn: #e5a33c;
  --hr-fb-danger: #f0656d;
  --hr-fb-shadow-panel: 0 0 0 1px rgba(255, 255, 255, 0.12), 0 18px 42px -8px rgba(0, 0, 0, 0.56), 0 4px 12px -2px rgba(0, 0, 0, 0.32);
  --hr-fb-shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.28);
}

html,
body,
#root {
  margin: 0;
  padding: 0;
  width: 100%;
  background: transparent;
  overflow: hidden;
}

.dsh-hr-root {
  /* Semantic --ui-* tokens mapped from DSH host tokens with clean fallback */
  --ui-font-sans: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "PingFang SC", "Hiragino Sans GB", sans-serif;
  --ui-font-mono: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace;

  --ui-bg-canvas: var(--dsw-alias-bg-base, var(--hr-fb-bg-canvas));
  --ui-bg-base: var(--dsw-alias-bg-layer-1, var(--hr-fb-bg-base));
  --ui-bg-subtle: var(--dsw-alias-bg-module-platform, var(--dsw-alias-bg-layer-2, var(--hr-fb-bg-subtle)));
  --ui-bg-muted: var(--dsw-alias-bg-layer-3, var(--hr-fb-bg-muted));
  --ui-bg-hover: var(--dsw-alias-interactive-bg-hover, var(--hr-fb-bg-hover));
  --ui-bg-active: var(--dsw-alias-interactive-bg-active, var(--hr-fb-bg-active));
  --ui-bg-selected: var(--dsw-alias-interactive-bg-active, var(--hr-fb-bg-active));

  --ui-ink-1: var(--dsw-alias-label-primary, var(--hr-fb-ink-1));
  --ui-ink-2: var(--dsw-alias-label-secondary, var(--hr-fb-ink-2));
  --ui-ink-3: var(--dsw-alias-label-tertiary, var(--hr-fb-ink-3));
  --ui-ink-4: var(--dsw-alias-label-caption, var(--hr-fb-ink-4));
  --ui-on-solid: var(--dsw-alias-label-primary-foreground, var(--hr-fb-on-solid));

  --ui-line-1: var(--dsw-alias-border-l1, var(--hr-fb-line-1));
  --ui-line-2: var(--dsw-alias-border-l2, var(--hr-fb-line-2));
  --ui-line-3: var(--dsw-alias-border-l3, var(--hr-fb-line-3));

  --ui-accent: var(--dsw-alias-state-business-primary, var(--hr-fb-accent));
  --ui-accent-solid: var(--dsw-alias-button-info-fill, var(--dsw-alias-state-business-primary, var(--hr-fb-accent-solid)));
  --ui-accent-hover: var(--dsw-alias-button-info-hover, color-mix(in srgb, var(--ui-accent-solid) 88%, var(--ui-ink-1)));
  --ui-accent-soft: color-mix(in srgb, var(--ui-accent) 12%, transparent);
  --ui-accent-ring: color-mix(in srgb, var(--ui-accent) 34%, transparent);

  --ui-success: var(--dsw-alias-state-success-primary, var(--hr-fb-success));
  --ui-success-soft: color-mix(in srgb, var(--ui-success) 12%, transparent);
  --ui-warn: var(--dsw-alias-state-warn-primary, var(--hr-fb-warn));
  --ui-warn-soft: color-mix(in srgb, var(--ui-warn) 12%, transparent);
  --ui-danger: var(--dsw-alias-state-error-primary, var(--hr-fb-danger));
  --ui-danger-soft: color-mix(in srgb, var(--ui-danger) 12%, transparent);

  --ui-radius-xs: 5px;
  --ui-radius-sm: 8px;
  --ui-radius-md: 10px;
  --ui-radius-lg: 12px;
  --ui-radius-xl: 14px;

  --ui-dur-fast: 110ms;
  --ui-dur: 160ms;
  --ui-dur-collapse: 220ms;
  --ui-ease: cubic-bezier(0.22, 1, 0.36, 1);

  --ui-shadow-panel: var(--dsw-elevation-prominent, var(--hr-fb-shadow-panel));
  --ui-shadow-xs: var(--hr-fb-shadow-xs);

  box-sizing: border-box;
  width: 100%;
  height: auto;
  padding: 0;
  font-family: var(--ui-font-sans);
  font-size: 13.5px;
  line-height: 20px;
  letter-spacing: -0.006em;
  color: var(--ui-ink-1);
  accent-color: var(--ui-accent);
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

.dsh-hr-root *,
.dsh-hr-root *::before,
.dsh-hr-root *::after {
  box-sizing: border-box;
}

.dsh-hr-root :is(button, a, [role='button'], [role='tab']):focus-visible {
  outline: 2px solid var(--ui-accent);
  outline-offset: 1px;
}

.dsh-hr-root :is(input, textarea),
.dsh-hr-root :is(input, textarea):focus,
.dsh-hr-root :is(input, textarea):focus-visible {
  outline: none;
}

.dsh-hr-num {
  font-variant-numeric: tabular-nums;
}

.dsh-hr-mono {
  font-family: var(--ui-font-mono);
  font-size: 12px;
  letter-spacing: 0;
}

/* ---- Main Elevated Spotlight Card ---- */
/* Fills native FloatingContainerView (14px circular radius, native NSPanel shadow) edge-to-edge with zero outer halo. */

.dsh-hr-card {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-height: 560px;
  background: var(--ui-bg-base);
  border-radius: var(--ui-radius-xl);
  border: 1px solid var(--ui-line-2);
  box-shadow: none;
  overflow: hidden;
  animation: dsh-hr-enter var(--ui-dur-fast) var(--ui-ease);
}

.dsh-hr-card[data-hud="true"] {
  border-radius: var(--ui-radius-xl);
}

@keyframes dsh-hr-enter {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* ---- Quiet Spinner ---- */

.dsh-hr-spinner {
  flex: none;
  animation: dsh-hr-spin 960ms linear infinite;
}

@keyframes dsh-hr-spin {
  to {
    transform: rotate(360deg);
  }
}

/* ---- Top Header Bar (Drag Handle + Shortcut Label) ---- */

.dsh-hr-header {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 10px 7px 14px;
  border-bottom: 1px solid var(--ui-line-1);
  background: var(--ui-bg-base);
  user-select: none;
  -webkit-user-select: none;
}

.dsh-hr-header-left {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  flex: 1;
}

.dsh-hr-header-right {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: none;
}

.dsh-hr-badge-icon {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 6px;
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
}

.dsh-hr-badge-icon[data-tone="warn"] {
  background: var(--ui-warn-soft);
  color: var(--ui-warn);
}

.dsh-hr-badge-icon[data-tone="danger"] {
  background: var(--ui-danger-soft);
  color: var(--ui-danger);
}

.dsh-hr-badge-icon[data-tone="success"] {
  background: var(--ui-success-soft);
  color: var(--ui-success);
}

.dsh-hr-label {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-hr-scope-pill {
  flex: none;
  display: inline-flex;
  align-items: center;
  height: 19px;
  padding: 0 6px;
  border-radius: var(--ui-radius-xs);
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-3);
  font-size: 11px;
  font-weight: 500;
}

.dsh-hr-kbd {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 20px;
  padding: 0 6px;
  border-radius: var(--ui-radius-xs);
  background: var(--ui-bg-subtle);
  border: 1px solid var(--ui-line-1);
  color: var(--ui-ink-3);
  font-family: var(--ui-font-mono);
  font-size: 11px;
  line-height: 1;
}

.dsh-hr-icon-btn {
  appearance: none;
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  padding: 0;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--ui-ink-3);
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), color var(--ui-dur-fast) var(--ui-ease);
}

.dsh-hr-icon-btn:hover:not(:disabled) {
  background: var(--ui-bg-hover);
  color: var(--ui-ink-1);
}

.dsh-hr-icon-btn:active:not(:disabled) {
  background: var(--ui-bg-active);
}

.dsh-hr-icon-btn:disabled {
  opacity: 0.42;
  cursor: default;
}

/* ---- Buttons ---- */

.dsh-hr-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 30px;
  padding: 0 11px;
  border: 1px solid transparent;
  border-radius: var(--ui-radius-sm);
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), border-color var(--ui-dur-fast) var(--ui-ease), color var(--ui-dur-fast) var(--ui-ease), opacity var(--ui-dur-fast) var(--ui-ease);
}

.dsh-hr-btn:disabled {
  opacity: 0.45;
  cursor: default;
}

.dsh-hr-btn-primary {
  background: var(--ui-accent-solid);
  color: var(--ui-on-solid);
}

.dsh-hr-btn-primary:hover:not(:disabled) {
  background: var(--ui-accent-hover);
}

.dsh-hr-btn-secondary {
  background: var(--ui-bg-subtle);
  border-color: var(--ui-line-1);
  color: var(--ui-ink-1);
}

.dsh-hr-btn-secondary:hover:not(:disabled) {
  background: var(--ui-bg-hover);
  border-color: var(--ui-line-2);
}

.dsh-hr-btn-ghost {
  background: transparent;
  color: var(--ui-ink-2);
}

.dsh-hr-btn-ghost:hover:not(:disabled) {
  background: var(--ui-bg-hover);
  color: var(--ui-ink-1);
}

.dsh-hr-btn-sm {
  height: 26px;
  padding: 0 9px;
  font-size: 12px;
}

/* ---- State 1: Permission Required ---- */

.dsh-hr-perm-body {
  padding: 14px 16px 15px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dsh-hr-perm-head {
  display: flex;
  align-items: flex-start;
  gap: 11px;
}

.dsh-hr-perm-icon {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: var(--ui-radius-md);
  background: var(--ui-warn-soft);
  color: var(--ui-warn);
}

.dsh-hr-perm-text {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dsh-hr-perm-title {
  margin: 0;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-hr-perm-desc {
  margin: 0;
  font-size: 12.5px;
  line-height: 18px;
  color: var(--ui-ink-2);
}

.dsh-hr-perm-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.dsh-hr-perm-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  color: var(--ui-ink-3);
}

.dsh-hr-perm-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

/* ---- State 2: Spotlight Input ---- */

.dsh-hr-context-strip {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
  padding: 10px 14px 2px;
}

.dsh-hr-img-chip {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 3px 6px 3px 3px;
  border-radius: var(--ui-radius-sm);
  background: var(--ui-bg-subtle);
  border: 1px solid var(--ui-line-1);
  max-width: 210px;
  transition: border-color var(--ui-dur-fast) var(--ui-ease), background-color var(--ui-dur-fast) var(--ui-ease);
}

.dsh-hr-img-chip:hover {
  border-color: var(--ui-line-2);
  background: var(--ui-bg-hover);
}

.dsh-hr-img-thumb-btn {
  appearance: none;
  padding: 0;
  border: 0;
  background: transparent;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  cursor: zoom-in;
  color: var(--ui-ink-2);
  font: inherit;
  font-size: 12px;
}

.dsh-hr-img-thumb {
  width: 38px;
  height: 28px;
  object-fit: cover;
  border-radius: 5px;
  border: 1px solid var(--ui-line-1);
  background: var(--ui-bg-muted);
  flex: none;
}

.dsh-hr-img-meta {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 11.5px;
  color: var(--ui-ink-2);
}

.dsh-hr-ctx-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  max-width: 280px;
  padding: 0 5px 0 9px;
  border-radius: var(--ui-radius-sm);
  background: var(--ui-bg-subtle);
  border: 1px solid var(--ui-line-1);
  color: var(--ui-ink-2);
  font-size: 12px;
}

.dsh-hr-ctx-pill-icon {
  flex: none;
  color: var(--ui-ink-3);
  display: inline-flex;
  align-items: center;
}

.dsh-hr-ctx-pill-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}

.dsh-hr-ctx-pill-kind {
  flex: none;
  font-weight: 500;
  color: var(--ui-ink-1);
}

.dsh-hr-chip-remove {
  appearance: none;
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--ui-ink-3);
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), color var(--ui-dur-fast) var(--ui-ease);
}

.dsh-hr-chip-remove:hover {
  background: var(--ui-bg-active);
  color: var(--ui-ink-1);
}

.dsh-hr-composer {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  padding: 10px 12px 10px 14px;
}

.dsh-hr-textarea {
  flex: 1;
  min-width: 0;
  min-height: 24px;
  max-height: 124px;
  margin: 0;
  padding: 4px 0;
  border: 0;
  background: transparent;
  color: var(--ui-ink-1);
  font-family: inherit;
  font-size: 14px;
  line-height: 21px;
  resize: none;
  outline: none;
  overflow-y: auto;
}

.dsh-hr-textarea::placeholder {
  color: var(--ui-ink-4);
}

.dsh-hr-composer-tools {
  flex: none;
  display: flex;
  align-items: center;
  gap: 6px;
}

.dsh-hr-voice-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 30px;
  min-width: 30px;
  padding: 0 7px;
  border-radius: var(--ui-radius-sm);
  border: 1px solid var(--ui-line-1);
  background: var(--ui-bg-subtle);
  color: var(--ui-ink-2);
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), border-color var(--ui-dur-fast) var(--ui-ease), color var(--ui-dur-fast) var(--ui-ease);
}

.dsh-hr-voice-btn:hover:not(:disabled) {
  background: var(--ui-bg-hover);
  border-color: var(--ui-line-2);
  color: var(--ui-ink-1);
}

.dsh-hr-voice-btn[data-recording="true"] {
  background: var(--ui-danger-soft);
  border-color: color-mix(in srgb, var(--ui-danger) 36%, transparent);
  color: var(--ui-danger);
  padding: 0 9px;
}

.dsh-hr-voice-btn[data-transcribing="true"] {
  background: var(--ui-accent-soft);
  border-color: color-mix(in srgb, var(--ui-accent) 28%, transparent);
  color: var(--ui-accent);
  padding: 0 9px;
}

.dsh-hr-voice-btn:disabled {
  opacity: 0.45;
  cursor: default;
}

.dsh-hr-voice-bars {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  height: 14px;
}

.dsh-hr-voice-bar {
  width: 2.5px;
  border-radius: 2px;
  background: currentColor;
  transition: height 75ms var(--ui-ease);
}

.dsh-hr-submit-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  height: 30px;
  min-width: 32px;
  padding: 0 10px;
  border: 0;
  border-radius: var(--ui-radius-sm);
  background: var(--ui-accent-solid);
  color: var(--ui-on-solid);
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), opacity var(--ui-dur-fast) var(--ui-ease);
}

.dsh-hr-submit-btn:hover:not(:disabled) {
  background: var(--ui-accent-hover);
}

.dsh-hr-submit-btn:disabled {
  opacity: 0.38;
  cursor: default;
}

.dsh-hr-inline-notice {
  margin: 0 14px 8px;
  padding: 6px 10px;
  border-radius: var(--ui-radius-sm);
  background: var(--ui-danger-soft);
  color: var(--ui-danger);
  font-size: 12px;
  line-height: 17px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.dsh-hr-composer-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 14px 8px;
  border-top: 1px solid var(--ui-line-1);
  background: var(--ui-bg-subtle);
  font-size: 11.5px;
  color: var(--ui-ink-3);
  user-select: none;
  -webkit-user-select: none;
}

.dsh-hr-hint-group {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

/* ---- State 3a: Compact HUD Mode ---- */

.dsh-hr-hud {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 50px;
  padding: 10px 12px 10px 14px;
}

.dsh-hr-hud-main {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  flex: 1;
}

.dsh-hr-hud-status-icon {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--ui-accent-soft);
  color: var(--ui-accent);
}

.dsh-hr-hud-status-icon[data-state="completed"] {
  background: var(--ui-success-soft);
  color: var(--ui-success);
}

.dsh-hr-hud-status-icon[data-state="error"] {
  background: var(--ui-danger-soft);
  color: var(--ui-danger);
}

.dsh-hr-hud-copy {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.dsh-hr-hud-title {
  font-size: 13.5px;
  font-weight: 500;
  color: var(--ui-ink-1);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-hr-hud-sub {
  font-size: 11.5px;
  color: var(--ui-ink-3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-hr-hud-actions {
  flex: none;
  display: flex;
  align-items: center;
  gap: 6px;
}

/* ---- State 3b: Expanded Result & Streaming ---- */

.dsh-hr-steps-bar {
  flex: none;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  padding: 8px 14px;
  border-bottom: 1px solid var(--ui-line-1);
  background: var(--ui-bg-subtle);
}

.dsh-hr-step-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 22px;
  padding: 0 8px;
  border-radius: var(--ui-radius-xs);
  background: var(--ui-bg-base);
  border: 1px solid var(--ui-line-1);
  font-size: 11.5px;
  color: var(--ui-ink-2);
  max-width: 220px;
}

.dsh-hr-step-pill[data-status="running"] {
  border-color: color-mix(in srgb, var(--ui-accent) 34%, transparent);
  color: var(--ui-ink-1);
}

.dsh-hr-step-pill[data-status="completed"],
.dsh-hr-step-pill[data-status="done"] {
  color: var(--ui-ink-2);
}

.dsh-hr-step-pill[data-status="error"],
.dsh-hr-step-pill[data-status="failed"] {
  border-color: color-mix(in srgb, var(--ui-danger) 35%, transparent);
  background: var(--ui-danger-soft);
  color: var(--ui-danger);
}

.dsh-hr-step-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-hr-step-sep {
  color: var(--ui-ink-4);
  font-size: 11px;
  user-select: none;
}

.dsh-hr-step-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--ui-ink-4);
  flex: none;
}

.dsh-hr-step-check {
  color: var(--ui-success);
  display: inline-flex;
  align-items: center;
  flex: none;
}

.dsh-hr-result-scroll {
  flex: 1 1 auto;
  min-height: 76px;
  max-height: 316px;
  overflow-y: auto;
  padding: 13px 16px 14px;
  background: var(--ui-bg-base);
}

.dsh-hr-running-placeholder {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 6px 0;
  color: var(--ui-ink-2);
  font-size: 13px;
}

.dsh-hr-thread {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dsh-hr-turn-user {
  align-self: flex-end;
  max-width: 86%;
  padding: 7px 11px;
  border-radius: var(--ui-radius-md);
  background: var(--ui-bg-subtle);
  border: 1px solid var(--ui-line-1);
  color: var(--ui-ink-1);
  font-size: 13px;
  line-height: 19px;
  white-space: pre-wrap;
  word-break: break-word;
}

.dsh-hr-turn-assistant {
  min-width: 0;
}

.dsh-hr-stream-cursor {
  display: inline-block;
  width: 6px;
  height: 14px;
  margin-left: 2px;
  vertical-align: -2px;
  border-radius: 1.5px;
  background: var(--ui-accent);
  animation: dsh-hr-caret 900ms var(--ui-ease) infinite;
}

@keyframes dsh-hr-caret {
  0%, 45% { opacity: 0.9; }
  55%, 100% { opacity: 0.15; }
}

/* ---- Markdown Prose (Zero Left Accent Bar, Calm Neutral Hierarchy) ---- */

.dsh-hr-md {
  color: var(--ui-ink-1);
  font-size: 13.5px;
  line-height: 21px;
  word-break: break-word;
  user-select: text;
  -webkit-user-select: text;
}

.dsh-hr-md > :first-child {
  margin-top: 0;
}

.dsh-hr-md > :last-child {
  margin-bottom: 0;
}

.dsh-hr-md h1,
.dsh-hr-md h2,
.dsh-hr-md h3,
.dsh-hr-md h4 {
  margin: 14px 0 6px;
  font-weight: 600;
  letter-spacing: -0.012em;
  color: var(--ui-ink-1);
}

.dsh-hr-md h1 { font-size: 16px; line-height: 23px; }
.dsh-hr-md h2 { font-size: 14.5px; line-height: 21px; }
.dsh-hr-md h3,
.dsh-hr-md h4 { font-size: 13.5px; line-height: 20px; }

.dsh-hr-md p {
  margin: 0 0 8px;
}

.dsh-hr-md ul,
.dsh-hr-md ol {
  margin: 0 0 8px;
  padding-left: 20px;
}

.dsh-hr-md li {
  margin: 2px 0;
}

.dsh-hr-md strong {
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-hr-md a {
  color: var(--ui-accent);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.dsh-hr-md hr {
  border: 0;
  border-top: 1px solid var(--ui-line-1);
  margin: 10px 0;
}

.dsh-hr-md blockquote {
  margin: 8px 0;
  padding: 8px 11px;
  border-radius: var(--ui-radius-sm);
  background: var(--ui-bg-subtle);
  border: 1px solid var(--ui-line-1);
  color: var(--ui-ink-2);
}

.dsh-hr-md blockquote p:last-child {
  margin-bottom: 0;
}

.dsh-hr-md code:not(.dsh-hr-code-block-content) {
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--ui-bg-subtle);
  border: 1px solid var(--ui-line-1);
  font-family: var(--ui-font-mono);
  font-size: 12px;
  color: var(--ui-ink-1);
}

.dsh-hr-code-wrap {
  margin: 8px 0;
  border-radius: var(--ui-radius-sm);
  border: 1px solid var(--ui-line-1);
  background: var(--ui-bg-subtle);
  overflow: hidden;
}

.dsh-hr-code-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 4px 8px 4px 10px;
  border-bottom: 1px solid var(--ui-line-1);
  background: var(--ui-bg-muted);
  font-size: 11px;
  color: var(--ui-ink-3);
}

.dsh-hr-code-lang {
  font-family: var(--ui-font-mono);
  text-transform: lowercase;
}

.dsh-hr-code-copy {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 20px;
  padding: 0 6px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--ui-ink-2);
  font-family: inherit;
  font-size: 11px;
  cursor: pointer;
  transition: background-color var(--ui-dur-fast) var(--ui-ease), color var(--ui-dur-fast) var(--ui-ease);
}

.dsh-hr-code-copy:hover {
  background: var(--ui-bg-hover);
  color: var(--ui-ink-1);
}

.dsh-hr-code-pre {
  margin: 0;
  padding: 9px 11px;
  overflow-x: auto;
  font-family: var(--ui-font-mono);
  font-size: 12px;
  line-height: 18px;
  color: var(--ui-ink-1);
}

.dsh-hr-md table {
  width: 100%;
  border-collapse: collapse;
  margin: 8px 0;
  font-size: 12.5px;
}

.dsh-hr-md th,
.dsh-hr-md td {
  padding: 5px 8px;
  border: 1px solid var(--ui-line-1);
  text-align: left;
}

.dsh-hr-md th {
  background: var(--ui-bg-subtle);
  font-weight: 600;
}

/* ---- Action Bar & In-Place Follow-up ---- */

.dsh-hr-actions-bar {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 12px;
  border-top: 1px solid var(--ui-line-1);
  background: var(--ui-bg-base);
}

.dsh-hr-actions-left,
.dsh-hr-actions-right {
  display: flex;
  align-items: center;
  gap: 6px;
}

.dsh-hr-followup-bar {
  flex: none;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 8px 12px;
  border-top: 1px solid var(--ui-line-1);
  background: var(--ui-bg-subtle);
}

.dsh-hr-followup-input {
  flex: 1;
  min-width: 0;
  height: 30px;
  padding: 0 10px;
  border: 1px solid var(--ui-line-1);
  border-radius: var(--ui-radius-sm);
  background: var(--ui-bg-base);
  color: var(--ui-ink-1);
  font-family: inherit;
  font-size: 13px;
  outline: none;
  transition: border-color var(--ui-dur-fast) var(--ui-ease), box-shadow var(--ui-dur-fast) var(--ui-ease);
}

.dsh-hr-followup-input:focus {
  border-color: var(--ui-accent);
  box-shadow: 0 0 0 2.5px var(--ui-accent-soft);
}

.dsh-hr-followup-input::placeholder {
  color: var(--ui-ink-4);
}

/* ---- State 4: Error Card ---- */

.dsh-hr-error-body {
  padding: 13px 16px 14px;
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.dsh-hr-error-head {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.dsh-hr-error-icon {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: var(--ui-radius-sm);
  background: var(--ui-danger-soft);
  color: var(--ui-danger);
}

.dsh-hr-error-text {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.dsh-hr-error-title {
  margin: 0;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ui-ink-1);
}

.dsh-hr-error-msg {
  margin: 0;
  font-size: 12.5px;
  line-height: 18px;
  color: var(--ui-ink-2);
  word-break: break-word;
  user-select: text;
  -webkit-user-select: text;
}

.dsh-hr-error-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
}

/* ---- Image Zoom Preview Modal inside Card ---- */

.dsh-hr-lightbox {
  position: fixed;
  inset: 0;
  z-index: 40;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: color-mix(in srgb, var(--ui-bg-canvas) 82%, transparent);
}

.dsh-hr-lightbox-inner {
  max-width: 100%;
  max-height: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px;
  border-radius: var(--ui-radius-lg);
  background: var(--ui-bg-base);
  border: 1px solid var(--ui-line-2);
  box-shadow: var(--ui-shadow-panel);
}

.dsh-hr-lightbox-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  color: var(--ui-ink-2);
}

.dsh-hr-lightbox-img {
  display: block;
  max-width: 100%;
  max-height: 440px;
  object-fit: contain;
  border-radius: var(--ui-radius-sm);
  border: 1px solid var(--ui-line-1);
  background: var(--ui-bg-subtle);
}

@media (prefers-reduced-motion: reduce) {
  .dsh-hr-root *,
  .dsh-hr-root *::before,
  .dsh-hr-root *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
`
