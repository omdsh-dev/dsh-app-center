/* Built from src/shared/types.ts by scripts/build.mjs — do not edit directly. */

// src/shared/types.ts
var ALL_APP_CAPABILITIES = [
  "agent",
  "stt",
  "tts",
  "cua",
  "schedule",
  "mcp",
  "skills",
  "workspace"
];
var HIGH_RISK_CAPABILITIES = ["cua"];
var APP_CENTER_MODE_STORAGE_KEY = "dsh-app-center.mode.v1";
var APP_CENTER_ONBOARDING_VERSION_STORAGE_KEY = "dsh-app-center.onboardingVersion.v1";
var APP_CENTER_SKIP_VERIFY_STORAGE_KEY = "dsh-app-center.skipSelfVerify.v1";
var APP_CENTER_AUTO_VERIFY_STORAGE_KEY = "dsh-app-center.autoVerify.v1";
var CURRENT_ONBOARDING_VERSION = 3;
var DEFAULT_LLM_MAX_CONCURRENCY = 20;
var MIN_LLM_MAX_CONCURRENCY = 1;
var MAX_LLM_MAX_CONCURRENCY = 100;
function normalizeLlmMaxConcurrency(value) {
  const num = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(num)) return DEFAULT_LLM_MAX_CONCURRENCY;
  return Math.max(MIN_LLM_MAX_CONCURRENCY, Math.min(MAX_LLM_MAX_CONCURRENCY, Math.floor(num)));
}
var DEFAULT_PLUGIN_SCOPES = {
  betterPtc: "app-center-only",
  betterAsk: "app-center-only",
  visualChat: "all"
};
var PRESET_ORDINARY_ID = "app-center-ordinary";
var PRESET_PROFESSIONAL_ID = "app-center-professional";
function normalizePluginScopes(input) {
  return {
    betterPtc: input?.betterPtc === "all" ? "all" : "app-center-only",
    betterAsk: input?.betterAsk === "all" ? "all" : "app-center-only",
    visualChat: input?.visualChat === "app-center-only" ? "app-center-only" : "all"
  };
}
function deriveHasMainView(manifest) {
  if (typeof manifest.hasMainView === "boolean") return manifest.hasMainView;
  const rt = manifest.runtime;
  if (!rt) return true;
  if (rt.type === "custom" && !rt.entry) return false;
  if (rt.window?.showOnLaunch === false && (rt.tray?.enabled || rt.floating?.enabled)) {
    return false;
  }
  return Boolean(rt.entry ?? "ui/index.html");
}
function resolveDisplayMode(manifest, fallbackForLegacyBundleInstalled = false) {
  const hasMain = deriveHasMainView(manifest);
  if (!hasMain) return "app";
  if (manifest.displayMode === "sidebar" || manifest.displayMode === "app" || manifest.displayMode === "both") {
    return manifest.displayMode;
  }
  return fallbackForLegacyBundleInstalled ? "app" : "sidebar";
}
function normalizeCapabilities(input) {
  return {
    agent: Boolean(input?.agent ?? true),
    stt: Boolean(input?.stt ?? false),
    tts: Boolean(input?.tts ?? false),
    cua: Boolean(input?.cua ?? false),
    schedule: Boolean(input?.schedule ?? false),
    mcp: Boolean(input?.mcp ?? false),
    skills: Boolean(input?.skills ?? false),
    workspace: Boolean(input?.workspace ?? true)
  };
}
var ACTION_NAME_PATTERN = /^[A-Za-z][A-Za-z0-9_.-]{0,63}$/;
function normalizeProvidesConfig(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return void 0;
  const rec = raw;
  if (!Array.isArray(rec.actions)) return void 0;
  const actions = [];
  const seen = /* @__PURE__ */ new Set();
  for (const item of rec.actions) {
    if (!item || typeof item !== "object" || Array.isArray(item)) continue;
    const a = item;
    const name = typeof a.name === "string" ? a.name.trim() : "";
    if (!name || !ACTION_NAME_PATTERN.test(name) || seen.has(name)) continue;
    const mode = a.mode === "ui-rpc" ? "ui-rpc" : "headless";
    const description = typeof a.description === "string" && a.description.trim() ? a.description.trim() : `${name} action`;
    const handler = typeof a.handler === "string" && a.handler.trim() ? a.handler.trim() : void 0;
    if (mode === "headless" && !handler) continue;
    const wakeMode = a.wakeMode === "auto" || a.wakeMode === "sidebar" || a.wakeMode === "floating" || a.wakeMode === "app" || a.wakeMode === "none" ? a.wakeMode : mode === "ui-rpc" ? "auto" : void 0;
    const timeoutMs = typeof a.timeoutMs === "number" && Number.isFinite(a.timeoutMs) && a.timeoutMs > 0 ? Math.min(6e4, Math.max(500, Math.floor(a.timeoutMs))) : void 0;
    const inputSchema = a.inputSchema && typeof a.inputSchema === "object" && !Array.isArray(a.inputSchema) ? a.inputSchema : { type: "object", properties: {}, additionalProperties: true };
    const outputSchema = a.outputSchema && typeof a.outputSchema === "object" && !Array.isArray(a.outputSchema) ? a.outputSchema : void 0;
    const readOnly = a.readOnly === true;
    seen.add(name);
    actions.push({
      name,
      description,
      mode,
      ...handler ? { handler } : {},
      ...wakeMode ? { wakeMode } : {},
      ...timeoutMs !== void 0 ? { timeoutMs } : {},
      inputSchema,
      ...outputSchema ? { outputSchema } : {},
      readOnly
    });
  }
  return actions.length > 0 ? { actions } : void 0;
}
export {
  ALL_APP_CAPABILITIES,
  APP_CENTER_AUTO_VERIFY_STORAGE_KEY,
  APP_CENTER_MODE_STORAGE_KEY,
  APP_CENTER_ONBOARDING_VERSION_STORAGE_KEY,
  APP_CENTER_SKIP_VERIFY_STORAGE_KEY,
  CURRENT_ONBOARDING_VERSION,
  DEFAULT_LLM_MAX_CONCURRENCY,
  DEFAULT_PLUGIN_SCOPES,
  HIGH_RISK_CAPABILITIES,
  MAX_LLM_MAX_CONCURRENCY,
  MIN_LLM_MAX_CONCURRENCY,
  PRESET_ORDINARY_ID,
  PRESET_PROFESSIONAL_ID,
  deriveHasMainView,
  normalizeCapabilities,
  normalizeLlmMaxConcurrency,
  normalizePluginScopes,
  normalizeProvidesConfig,
  resolveDisplayMode
};
