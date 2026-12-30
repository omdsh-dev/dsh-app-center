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
var SYSTEM_HOTKEY_APP_ID = "__system__";
var HOTKEY_RUNNER_APP_ID = "__hotkey_runner__";
var APP_CENTER_HUB_APP_ID = "__app_center_hub__";
var ALL_HOTKEY_INPUT_SOURCES = [
  "prompt",
  "screenshot-screen",
  "screenshot-region",
  "clipboard",
  "selection",
  "voice"
];
function resolveHotkeyScope(binding) {
  if (binding.scope === "system" || binding.appId === SYSTEM_HOTKEY_APP_ID) {
    return "system";
  }
  return "app";
}
var APP_CENTER_MODE_STORAGE_KEY = "dsh-app-center.mode.v1";
var APP_CENTER_ONBOARDING_VERSION_STORAGE_KEY = "dsh-app-center.onboardingVersion.v1";
var APP_CENTER_SKIP_VERIFY_STORAGE_KEY = "dsh-app-center.skipSelfVerify.v1";
var APP_CENTER_AUTO_VERIFY_STORAGE_KEY = "dsh-app-center.autoVerify.v1";
var CURRENT_ONBOARDING_VERSION = 4;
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
  if (!hasMain) {
    if (manifest.displayMode === "floating") return "floating";
    if (manifest.runtime?.floating?.enabled === true && !manifest.runtime?.tray?.enabled) {
      return "floating";
    }
    return "app";
  }
  if (manifest.displayMode === "sidebar" || manifest.displayMode === "app" || manifest.displayMode === "both" || manifest.displayMode === "floating") {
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
var RUNTIME_TOOL_NAME_PATTERN = /^[A-Za-z][A-Za-z0-9_-]{0,63}$/;
var RESERVED_RUNTIME_TOOL_NAMES = /* @__PURE__ */ new Set(["delegate_to_dsh"]);
var DEFAULT_ACTION_EXPOSURE = {
  allowOtherApps: true,
  allowDsh: false,
  allowPlugins: true
};
function resolveActionExposure(action, override) {
  return {
    allowOtherApps: typeof override?.allowOtherApps === "boolean" ? override.allowOtherApps : typeof action.allowOtherApps === "boolean" ? action.allowOtherApps : DEFAULT_ACTION_EXPOSURE.allowOtherApps,
    allowDsh: typeof override?.allowDsh === "boolean" ? override.allowDsh : typeof action.allowDsh === "boolean" ? action.allowDsh : DEFAULT_ACTION_EXPOSURE.allowDsh,
    allowPlugins: typeof override?.allowPlugins === "boolean" ? override.allowPlugins : typeof action.allowPlugins === "boolean" ? action.allowPlugins : DEFAULT_ACTION_EXPOSURE.allowPlugins
  };
}
function sanitizeToolToken(raw) {
  const cleaned = String(raw || "").replace(/[^a-zA-Z0-9_-]+/g, "_").replace(/^_+|_+$/g, "");
  return cleaned || "x";
}
function shortStableHash(input) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36).padStart(7, "0").slice(0, 7);
}
var APP_CENTER_CALL_TOOL_NAME = "app_center_call";
function buildAppSkillName(appId) {
  const slug = String(appId || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").replace(/-+/g, "-");
  return `dsh-app-${slug || "app"}`;
}
function buildDshToolName(appId, actionName) {
  const appPart = sanitizeToolToken(appId);
  const actionPart = sanitizeToolToken(actionName);
  const raw = `app_${appPart}__${actionPart}`;
  if (raw.length <= 64) return raw;
  const suffix = `_${shortStableHash(`${appId}::${actionName}`)}`;
  const maxBody = 64 - suffix.length;
  const appBudget = Math.min(appPart.length, Math.max(8, Math.floor((maxBody - 6) / 2)));
  const actionBudget = Math.max(8, maxBody - 6 - appBudget);
  return `app_${appPart.slice(0, appBudget)}__${actionPart.slice(0, actionBudget)}${suffix}`;
}
function buildSelfRuntimeToolName(appId, action) {
  const custom = typeof action.runtimeToolName === "string" ? action.runtimeToolName.trim() : "";
  if (custom && RUNTIME_TOOL_NAME_PATTERN.test(custom) && !RESERVED_RUNTIME_TOOL_NAMES.has(custom)) {
    return custom;
  }
  return buildDshToolName(appId, action.name);
}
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
    const title = typeof a.title === "string" && a.title.trim() ? a.title.trim() : void 0;
    const mode = a.mode === "ui-rpc" ? "ui-rpc" : "headless";
    const description = typeof a.description === "string" && a.description.trim() ? a.description.trim() : `${name} action`;
    const handler = typeof a.handler === "string" && a.handler.trim() ? a.handler.trim() : void 0;
    if (mode === "headless" && !handler) continue;
    const wakeMode = a.wakeMode === "auto" || a.wakeMode === "sidebar" || a.wakeMode === "floating" || a.wakeMode === "app" || a.wakeMode === "none" ? a.wakeMode : mode === "ui-rpc" ? "auto" : void 0;
    const timeoutMs = typeof a.timeoutMs === "number" && Number.isFinite(a.timeoutMs) && a.timeoutMs > 0 ? Math.min(6e4, Math.max(500, Math.floor(a.timeoutMs))) : void 0;
    const inputSchema = a.inputSchema && typeof a.inputSchema === "object" && !Array.isArray(a.inputSchema) ? a.inputSchema : { type: "object", properties: {}, additionalProperties: true };
    const outputSchema = a.outputSchema && typeof a.outputSchema === "object" && !Array.isArray(a.outputSchema) ? a.outputSchema : void 0;
    const readOnly = a.readOnly === true;
    const rawRuntimeToolName = typeof a.runtimeToolName === "string" ? a.runtimeToolName.trim() : "";
    const runtimeToolName = rawRuntimeToolName && RUNTIME_TOOL_NAME_PATTERN.test(rawRuntimeToolName) && !RESERVED_RUNTIME_TOOL_NAMES.has(rawRuntimeToolName) ? rawRuntimeToolName : void 0;
    const uiContexts = Array.isArray(a.uiContexts) ? [
      ...new Set(
        a.uiContexts.filter(
          (ctxVal) => ctxVal === "screenshot" || ctxVal === "file" || ctxVal === "text"
        )
      )
    ] : void 0;
    let screenshotMeta;
    if (a.screenshotMeta && typeof a.screenshotMeta === "object" && !Array.isArray(a.screenshotMeta)) {
      const sm = a.screenshotMeta;
      const normalizedMeta = {};
      if (typeof sm.label === "string" && sm.label.trim()) normalizedMeta.label = sm.label.trim();
      if (typeof sm.description === "string" && sm.description.trim()) {
        normalizedMeta.description = sm.description.trim();
      }
      if (typeof sm.imageParam === "string" && sm.imageParam.trim()) {
        normalizedMeta.imageParam = sm.imageParam.trim();
      }
      if (typeof sm.textParam === "string" && sm.textParam.trim()) {
        normalizedMeta.textParam = sm.textParam.trim();
      }
      if (typeof sm.category === "string" && sm.category.trim()) {
        normalizedMeta.category = sm.category.trim();
      }
      if (Object.keys(normalizedMeta).length > 0) {
        screenshotMeta = normalizedMeta;
      }
    }
    seen.add(name);
    actions.push({
      name,
      ...title ? { title } : {},
      description,
      mode,
      ...handler ? { handler } : {},
      ...wakeMode ? { wakeMode } : {},
      ...timeoutMs !== void 0 ? { timeoutMs } : {},
      inputSchema,
      ...outputSchema ? { outputSchema } : {},
      readOnly,
      ...typeof a.allowOtherApps === "boolean" ? { allowOtherApps: a.allowOtherApps } : {},
      ...typeof a.allowDsh === "boolean" ? { allowDsh: a.allowDsh } : {},
      ...typeof a.allowPlugins === "boolean" ? { allowPlugins: a.allowPlugins } : {},
      ...typeof a.exposeToSelfRuntime === "boolean" ? { exposeToSelfRuntime: a.exposeToSelfRuntime } : {},
      ...runtimeToolName ? { runtimeToolName } : {},
      ...uiContexts && uiContexts.length > 0 ? { uiContexts } : {},
      ...screenshotMeta ? { screenshotMeta } : {}
    });
  }
  return actions.length > 0 ? { actions } : void 0;
}
var SETTING_KEY_PATTERN = /^[A-Za-z][A-Za-z0-9_.-]{0,63}$/;
function normalizeAppSettingsSchema(raw) {
  if (!Array.isArray(raw)) return void 0;
  const fields = [];
  const seen = /* @__PURE__ */ new Set();
  for (const item of raw) {
    if (!item || typeof item !== "object" || Array.isArray(item)) continue;
    const rec = item;
    const key = typeof rec.key === "string" ? rec.key.trim() : "";
    if (!key || !SETTING_KEY_PATTERN.test(key) || seen.has(key)) continue;
    const type = rec.type === "boolean" || rec.type === "select" || rec.type === "text" || rec.type === "number" || rec.type === "path" ? rec.type : null;
    if (!type) continue;
    const label = typeof rec.label === "string" && rec.label.trim() ? rec.label.trim() : key;
    const description = typeof rec.description === "string" && rec.description.trim() ? rec.description.trim() : void 0;
    const group = typeof rec.group === "string" && rec.group.trim() ? rec.group.trim() : void 0;
    const placeholder = typeof rec.placeholder === "string" && rec.placeholder.trim() ? rec.placeholder.trim() : void 0;
    const defaultVal = typeof rec.default === "boolean" || typeof rec.default === "string" || typeof rec.default === "number" && Number.isFinite(rec.default) ? rec.default : void 0;
    let options;
    if (Array.isArray(rec.options)) {
      const cleanOpts = [];
      const seenOpt = /* @__PURE__ */ new Set();
      for (const opt of rec.options) {
        if (!opt || typeof opt !== "object" || Array.isArray(opt)) continue;
        const o = opt;
        const val = typeof o.value === "string" ? o.value : "";
        if (!val || seenOpt.has(val)) continue;
        seenOpt.add(val);
        const optLabel = typeof o.label === "string" && o.label.trim() ? o.label.trim() : val;
        const optDesc = typeof o.description === "string" && o.description.trim() ? o.description.trim() : void 0;
        cleanOpts.push({
          value: val,
          label: optLabel,
          ...optDesc ? { description: optDesc } : {}
        });
      }
      if (cleanOpts.length > 0) options = cleanOpts;
    }
    const min = typeof rec.min === "number" && Number.isFinite(rec.min) ? rec.min : void 0;
    const max = typeof rec.max === "number" && Number.isFinite(rec.max) ? rec.max : void 0;
    const step = typeof rec.step === "number" && Number.isFinite(rec.step) && rec.step > 0 ? rec.step : void 0;
    const pathKind = rec.pathKind === "directory" || rec.pathKind === "file" ? rec.pathKind : void 0;
    const secret = rec.secret === true ? true : void 0;
    seen.add(key);
    fields.push({
      key,
      type,
      label,
      ...description ? { description } : {},
      ...group ? { group } : {},
      ...defaultVal !== void 0 ? { default: defaultVal } : {},
      ...placeholder ? { placeholder } : {},
      ...options ? { options } : {},
      ...min !== void 0 ? { min } : {},
      ...max !== void 0 ? { max } : {},
      ...step !== void 0 ? { step } : {},
      ...pathKind ? { pathKind } : {},
      ...secret ? { secret: true } : {}
    });
  }
  return fields.length > 0 ? fields : void 0;
}
export {
  ALL_APP_CAPABILITIES,
  ALL_HOTKEY_INPUT_SOURCES,
  APP_CENTER_AUTO_VERIFY_STORAGE_KEY,
  APP_CENTER_CALL_TOOL_NAME,
  APP_CENTER_HUB_APP_ID,
  APP_CENTER_MODE_STORAGE_KEY,
  APP_CENTER_ONBOARDING_VERSION_STORAGE_KEY,
  APP_CENTER_SKIP_VERIFY_STORAGE_KEY,
  CURRENT_ONBOARDING_VERSION,
  DEFAULT_ACTION_EXPOSURE,
  DEFAULT_LLM_MAX_CONCURRENCY,
  DEFAULT_PLUGIN_SCOPES,
  HIGH_RISK_CAPABILITIES,
  HOTKEY_RUNNER_APP_ID,
  MAX_LLM_MAX_CONCURRENCY,
  MIN_LLM_MAX_CONCURRENCY,
  PRESET_ORDINARY_ID,
  PRESET_PROFESSIONAL_ID,
  SYSTEM_HOTKEY_APP_ID,
  buildAppSkillName,
  buildDshToolName,
  buildSelfRuntimeToolName,
  deriveHasMainView,
  normalizeAppSettingsSchema,
  normalizeCapabilities,
  normalizeLlmMaxConcurrency,
  normalizePluginScopes,
  normalizeProvidesConfig,
  resolveActionExposure,
  resolveDisplayMode,
  resolveHotkeyScope
};
